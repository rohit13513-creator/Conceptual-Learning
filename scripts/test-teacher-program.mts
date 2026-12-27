// End-to-end check of the partner teacher programme against an in-memory database, so nothing real is touched.
//   npx tsx scripts/test-teacher-program.mts            run the checks
//   npx tsx scripts/test-teacher-program.mts --serve    keep a local copy of the site running on port 3456 for looking at it
import express from "express";
import crypto from "node:crypto";
import sharp from "sharp";
import { registerTeacherRoutes, judgeSheets } from "../teacherProgram.js";
import { score, allProblems } from "../teacherShared.js";

const rows: any[] = [];
const files = new Map<string, Buffer>();
const mails: { to: string; subject: string; text: string }[] = [];
let tableThere = true;
let reading: any = null;
let readerFails = false;

function query(op: "select" | "insert" | "update" | "delete", payload?: any) {
  const filters: ((r: any) => boolean)[] = [];
  let single = false;
  const run = () => {
    if (!tableThere) return { data: null, error: { message: "no table" } };
    let hit = rows.filter((r) => filters.every((f) => f(r)));
    if (op === "insert") {
      const row = { id: crypto.randomUUID(), created_at: new Date().toISOString(), notified_at: null, decided_at: null, ...structuredClone(payload) };
      rows.push(row); hit = [row];
    }
    if (op === "update") hit.forEach((r) => Object.assign(r, structuredClone(payload)));
    if (op === "delete") hit.forEach((r) => rows.splice(rows.indexOf(r), 1));
    const copy = structuredClone(hit);
    return { data: single ? copy[0] || null : copy, error: null };
  };
  const q: any = {
    select: () => q, order: () => q, limit: () => q,
    eq: (k: string, v: any) => { filters.push((r) => r[k] === v); return q; },
    lt: (k: string, v: any) => { filters.push((r) => r[k] != null && r[k] < v); return q; },
    single: () => { single = true; return q; }, maybeSingle: () => { single = true; return q; },
    then: (ok: any, bad: any) => Promise.resolve(run()).then(ok, bad),
  };
  return q;
}
const supabase = {
  from: () => ({ select: () => query("select"), insert: (p: any) => query("insert", p), update: (p: any) => query("update", p), delete: () => query("delete") }),
  storage: {
    from: () => ({
      upload: async (p: string, b: Buffer) => { files.set(p, b); return { error: null }; },
      remove: async (ps: string[]) => { ps.forEach((p) => files.delete(p)); return { error: null }; },
      download: async (p: string) => files.has(p) ? { data: new Blob([new Uint8Array(files.get(p)!)]), error: null } : { data: null, error: { message: "missing" } },
      createSignedUrl: async (p: string) => ({ data: { signedUrl: `/fake-file/${p}` } }),
      list: async (folder: string) => ({ data: [...new Set([...files.keys()].filter((k) => k.startsWith(`${folder}/`)).map((k) => k.slice(folder.length + 1).split("/")[0]!))].map((name) => ({ name })) }),
    }),
  },
};

export function makeApp(port: number) {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.get(/^\/fake-file\/(.+)$/, (req, res) => { const p = (req.params as any)[0]; files.has(p) ? res.type(p.endsWith(".pdf") ? "pdf" : "jpg").send(files.get(p)) : res.status(404).end(); });
  const daily = registerTeacherRoutes(app, {
    supabase, secret: "test-secret", rateLimited: () => false,
    checkAdmin: (req, res) => { if (req.headers.authorization === "Bearer admin") return true; res.status(401).json({ error: "no" }); return false; },
    sendEmail: async (to, subject, text) => { mails.push({ to, subject, text }); return true; },
    adminEmails: ["admin@example.test"],
    readWithTool: async () => { if (readerFails) throw new Error("reader down"); return reading; },
    appUrl: () => `http://localhost:${port}`,
  });
  return { app, daily };
}

const form = {
  fullName: "Test Teacher Sharma", dob: "1992-04-05", gender: "Female", mobile: "9876543210", whatsapp: "9876543210", nativePlace: "Ajmer", nativeState: "Rajasthan",
  address: "12 Test Road", city: "Jaipur", state: "Rajasthan", pincode: "302001",
  x_board: "CBSE", x_school: "A School", x_year: "2008", x_percent: "88",
  xii_board: "CBSE", xii_stream: "Science", xii_school: "A School", xii_year: "2010", xii_percent: "82",
  grad_degree: "B.Sc", grad_subject: "Maths", grad_university: "A University", grad_year: "2013", grad_percent: "76", pg_degree: "M.Sc", pg_subject: "Maths", pg_university: "A University", pg_year: "2015", pg_percent: "70",
  courses: ["B.Ed", "CTET"], experience: "3 to 5 years", jobs: [{ place: "B School", type: "School", role: "Maths 9-10", from: "2018", to: "" }], currentWork: "Teaching",
  subjects: { maths: ["Classes 6-8", "Classes 9-10"], sainik: ["Maths and Reasoning"] }, mode: "Both online and offline", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], slots: ["Evening"], offlineArea: "Vaishali Nagar",
  equipment: ["Laptop or computer", "Good internet connection"], language: "Hindi and English", fee: "8000", feeUnit: "per month", start: "Immediately",
  about: "I have taught Maths to classes 9 and 10 for four years and I like explaining every idea with examples from daily life.", demoLink: "", showOnWebsite: true, declaration: true,
};
const sheet = (label: string, percentage: number, name = "TEST TEACHER SHARMA") => ({ label, isMarksheet: true, readable: true, nameOnDocument: name, percentage, obtained: -1, maximum: -1, cgpa: -1, looksEdited: false, note: "" });
const goodReading = () => ({ documents: [sheet("m10", 88), sheet("m12", 82), sheet("grad", 76), sheet("pg", 70)] });

async function run() {
  const port = 3457;
  const { app, daily } = makeApp(port);
  const server = app.listen(port);
  const base = `http://localhost:${port}`;
  let failed = 0, passed = 0;
  const check = (name: string, ok: boolean, extra = "") => { if (ok) passed++; else { failed++; console.log("FAIL:", name, extra); } };
  const post = async (path: string, body: any, token?: string) => { const r = await fetch(base + path, { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) }); return { status: r.status, data: await r.json().catch(() => ({})) }; };
  const jpg = await sharp({ create: { width: 300, height: 400, channels: 3, background: "#88aacc" } }).jpeg().toBuffer();
  const send = async (kind: string, fields: Record<string, string>, buf: Buffer = jpg, token?: string) => {
    const fd = new FormData(); fd.append("kind", kind); for (const [k, v] of Object.entries(fields)) fd.append(k, v); fd.append("file", new Blob([new Uint8Array(buf)]), "x.jpg");
    const r = await fetch(`${base}/api/teachers/file`, { method: "POST", body: fd, headers: token ? { Authorization: `Bearer ${token}` } : {} });
    return { status: r.status, data: await r.json().catch(() => ({})) };
  };
  const decide = async (link: string, fields: Record<string, string | string[]>) => {
    const body = new URLSearchParams({ token: new URL(link).searchParams.get("token")! });
    for (const [k, v] of Object.entries(fields)) for (const x of [v].flat()) body.append(k, x);
    const r = await fetch(`${base}/api/teachers/review`, { method: "POST", body });
    return { status: r.status, html: await r.text() };
  };
  const newDraft = async () => (await post("/api/teachers/draft", {})).data.draft as string;
  const fillFiles = async (draft: string) => { for (const k of ["photo", "m10", "m12", "grad", "pg", "cv"]) await send(k, { draft }, k === "cv" ? Buffer.from("%PDF-1.4 test") : jpg); };
  const list = async () => (await (await fetch(`${base}/api/admin/teachers`, { headers: { Authorization: "Bearer admin" } })).json()).applications as any[];

  // rules
  check("complete form has nothing missing", allProblems(form as any, { photo: 1, m10: 1, m12: 1, grad: 1, pg: 1, cv: 1 }).length === 0, allProblems(form as any, { photo: 1, m10: 1, m12: 1, grad: 1, pg: 1, cv: 1 }).join());
  check("empty form is refused", allProblems({}, {}).length > 20);
  check("strong teacher is green", score(form as any).tick === "green", String(score(form as any).total));
  check("weak teacher is red", score({ experience: "No experience yet", grad_percent: "45", x_percent: "45", mode: "Online" } as any).tick === "red");
  check("demo video only adds marks", score({ ...form, demoLink: "https://youtu.be/x" } as any).total === score(form as any).total + 5);
  check("matching sheets raise nothing", judgeSheets(form as any, ["m10", "m12", "grad", "pg"], goodReading()).length === 0);
  check("wrong percentage is flagged", judgeSheets(form as any, ["m10"], { documents: [sheet("m10", 61)] }).length === 1);
  check("other person's sheet is flagged", judgeSheets(form as any, ["m10"], { documents: [sheet("m10", 88, "RAVI KUMAR")] }).length === 1);
  check("marks out of total are compared", judgeSheets(form as any, ["m10"], { documents: [{ ...sheet("m10", -1), obtained: 440, maximum: 500 }] }).length === 0);

  // not switched on
  tableThere = false;
  check("closed without the table", (await (await fetch(`${base}/api/teachers/open`)).json()).open === false);
  check("draft refused without the table", (await post("/api/teachers/draft", {})).status === 503);
  tableThere = true;

  // apply
  const draft = await newDraft();
  check("file needs a real draft", (await send("photo", { draft: "nonsense" })).status === 403);
  check("photo cannot be a PDF", (await send("photo", { draft }, Buffer.from("%PDF-1.4"))).status === 400);
  check("junk file refused", (await send("m10", { draft }, Buffer.from("hello"))).status === 400);
  check("too large file refused", (await send("m10", { draft }, Buffer.alloc(5 * 1024 * 1024))).status === 400);
  check("ID cannot be sent with a draft", (await send("id", { draft })).status === 401);
  const early = await post("/api/teachers/apply", { draft, email: "t@example.test", password: "password123", form });
  check("apply without files is refused", early.status === 400 && /marksheet/.test(early.data.error), early.data.error);
  await fillFiles(draft);
  reading = goodReading();
  check("short password refused", (await post("/api/teachers/apply", { draft, email: "t@example.test", password: "123", form })).status === 400);
  const ok = await post("/api/teachers/apply", { draft, email: "T@Example.test", password: "password123", form });
  check("application accepted", ok.status === 200, JSON.stringify(ok.data));
  check("password is not stored as typed", rows[0]?.password_hash !== "password123" && rows[0]?.password_hash.startsWith("$2"));
  check("green one is e-mailed at once", mails.length === 1 && /New teacher application/.test(mails[0]!.subject) && /GREEN/.test(mails[0]!.text), mails[0]?.text);
  check("same e-mail cannot apply twice", (await post("/api/teachers/apply", { draft, email: "t@example.test", password: "password123", form })).status === 409);

  // the applicant's login
  check("wrong password refused", (await post("/api/teachers/login", { email: "t@example.test", password: "nope" })).status === 401);
  const login = await post("/api/teachers/login", { email: "t@example.test", password: "password123" });
  check("login shows step 1 waiting", login.data.application?.status === "stage1_pending");
  const token = login.data.token as string;
  check("ID step is shut before step 1 approval", (await send("id", {}, jpg, token)).status === 403 && (await post("/api/teachers/id", {}, token)).status === 403);
  const { verifyToken } = await import("../sessionToken.js");
  check("applicant login is not a student login", verifyToken(token, "test-secret") === null);
  check("admin list needs the admin", (await fetch(`${base}/api/admin/teachers`)).status === 401);

  // step 1 approval
  let link = (await list())[0].link as string;
  const view = await (await fetch(link)).text();
  check("review page shows the details", view.includes("Test Teacher Sharma") && view.includes("Approve step 1") && view.includes("9876543210"));
  check("a changed link is refused", (await fetch(link + "x")).status === 403);
  check("cannot give final approval in step 1", (await decide(link, { action: "approve" })).status === 409);
  check("step 1 approved", /Step 1 is approved/.test((await decide(link, { action: "approve1" })).html) && rows[0].status === "stage1_approved");
  check("teacher is told", mails.at(-1)!.to === "t@example.test");

  // step 2
  const idForm = { idType: "Aadhaar (masked copy)", references: [{ name: "A", phone: "9000000001", relation: "Principal" }, { name: "B", phone: "9000000002", relation: "Colleague" }], promises: ["I agree to police verification if asked.", "I will not contact students privately outside the Conceptual Learning platform.", "I will not take Conceptual Learning students for private tuition.", "I will follow the child safety rules of Conceptual Learning."] };
  check("ID proof is required", (await post("/api/teachers/id", idForm, token)).status === 400);
  check("ID copy uploads", (await send("id", {}, jpg, token)).status === 200);
  check("all promises are required", (await post("/api/teachers/id", { ...idForm, promises: idForm.promises.slice(1) }, token)).status === 400);
  check("ID step accepted", (await post("/api/teachers/id", idForm, token)).status === 200 && rows[0].status === "id_pending");
  check("admin is told about the ID", /ID proof received/.test(mails.at(-1)!.subject));
  await decide(link, { action: "redo", note: "Full number is visible." });
  check("ask again deletes the copy", rows[0].status === "stage1_approved" && !rows[0].files.id && ![...files.keys()].some((k) => k.endsWith("/id.jpg")));
  await send("id", {}, jpg, token); await post("/api/teachers/id", idForm, token);
  await decide(link, { action: "approve", subject: ["maths|Classes 9-10", "hindi|Classes 1-5"], job: "check_copies" });
  check("approved with only what was applied for and ticked", rows[0].status === "approved" && rows[0].permissions.subjects.join() === "maths|Classes 9-10" && rows[0].permissions.jobs.join() === "check_copies", JSON.stringify(rows[0].permissions));

  // flags, a reader that is down, and the daily list
  const d2 = await newDraft(); await fillFiles(d2); reading = { documents: [sheet("m10", 55), sheet("m12", 82), sheet("grad", 76), sheet("pg", 70)] };
  const before = mails.length;
  await post("/api/teachers/apply", { draft: d2, email: "two@example.test", password: "password123", form });
  check("a doubtful green one becomes blue and is sent at once with the problem", rows[1].tick === "blue" && mails.length === before + 1 && /to check/.test(mails.at(-1)!.subject) && /the page shows about 55/.test(mails.at(-1)!.text));
  const d3 = await newDraft(); await fillFiles(d3); readerFails = true;
  await post("/api/teachers/apply", { draft: d3, email: "three@example.test", password: "password123", form });
  check("application survives a reader failure and is sent for a look", rows.length === 3 && rows[2].doc_check.ran === false && /could not be checked/.test(mails.at(-1)!.text));
  const d4 = await newDraft(); await fillFiles(d4); readerFails = false; reading = goodReading();
  const quiet = mails.length;
  await post("/api/teachers/apply", { draft: d4, email: "four@example.test", password: "password123", form: { ...form, fullName: "Test Teacher Waiting", experience: "No experience yet", jobs: [], courses: [] } });
  check("an ordinary clean one waits for the daily list", rows.length === 4 && rows[3].tick !== "green" && mails.length === quiet, rows[3]?.tick);
  const stale = `${Date.now() - 6 * 24 * 3600_000}-abc`; files.set(`drafts/${stale}/photo.jpg`, jpg);
  await daily();
  check("daily list is sent once", /waiting/.test(mails.at(-1)!.subject) && mails.at(-1)!.text.includes("Test Teacher Waiting"));
  const count = mails.length; await daily();
  check("and not sent again", mails.length === count);
  check("abandoned files are removed", !files.has(`drafts/${stale}/photo.jpg`) && files.has(rows[0].files.photo));

  // reject and delete
  link = (await list()).find((r) => r.id === rows[1].id).link;
  await decide(link, { action: "reject" });
  check("rejected and told", rows[1].status === "rejected" && mails.at(-1)!.to === "two@example.test");
  rows[1].decided_at = new Date(Date.now() - 91 * 24 * 3600_000).toISOString();
  const photo = rows[1].files.photo;
  await list();
  check("rejected ones are deleted after 90 days", rows.length === 3 && !files.has(photo));
  const chosen = (await list())[0];
  link = chosen.link;
  const gone = chosen.id;
  await decide(link, { action: "delete" });
  check("delete removes the row and files", rows.length === 2 && !rows.some((r) => r.id === gone));

  server.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}

if (process.argv.includes("--serve")) {
  // a local copy of the real pages with the pretend database behind them
  const port = 3456;
  const { app } = makeApp(port);
  const { createServer } = await import("vite");
  const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "spa" });
  app.get("/test-mails", (_req, res) => res.json(mails.map((m) => ({ to: m.to, subject: m.subject }))));
  app.get("/test-links", async (_req, res) => res.json((await (await fetch(`http://localhost:${port}/api/admin/teachers`, { headers: { Authorization: "Bearer admin" } })).json())));
  reading = { documents: [sheet("m10", 88), sheet("m12", 71), sheet("grad", 76)] };
  app.use(vite.middlewares);
  app.listen(port, () => console.log(`test site on http://localhost:${port}/teachers`));
} else {
  await run();
}
