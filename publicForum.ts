// The public side of Learners Adda: pages that anybody (and search engines) can read at /forum, and the sitemap that lists them.
// Only posts the teacher has APPROVED are shown. A visitor never receives an e-mail address. Each writer is shown by name with an icon (the
// teacher's decision, 29 November 2026): students by a coloured circle with their initials, never by photo; a teacher account by its profile
// photo if it has one. Names cannot be tapped: no profile can be opened from these pages. E-mail addresses and phone numbers typed inside a
// post are removed. Everything written by users is escaped before it is put into a page.
// The server (server.ts) reads the database and calls these functions. Checked by scripts/test-public-forum.mts.

export const SITE = "https://www.conceptuallearning.online";
const BRAND = "Conceptual Learning Online";

export interface ThreadRow { id: string; title: string; body: string; author_email: string; author_name: string; image_url?: string | null; status: string; created_at: string }
export interface ReplyRow extends Omit<ThreadRow, "title"> { thread_id: string }
export interface Writer { author: string; isTeacher: boolean; photo: string | null }   // photo: an address on this site, teachers only
export interface PublicReply extends Writer { body: string; fromAsker: boolean; createdAt: string; imageUrl: string | null }
export interface PublicThread extends Writer { id: string; topic: string; question: string; details: string; createdAt: string; imageUrl: string | null; path: string; answers: PublicReply[]; followUps: PublicReply[] }
export type PhotoOf = (email: string) => string | null;

/** the name as it is shown: the account name with capital first letters; a teacher account without its "(Admin)" note */
export function publicName(fullName: string, isTeacher: boolean): string {
  const name = String(fullName || "").replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
  if (!/^[\p{L}][\p{L}\p{M} '.-]{0,59}$/u.test(name)) return isTeacher ? BRAND : "A student"; // not a name: digits, addresses, symbols
  return name.replace(/(^|\s)(\p{Ll})/gu, (_m, a: string, b: string) => a + b.toUpperCase());
}
export const initials = (name: string) => name.split(/\s+/).filter(Boolean).filter((_p, i, all) => i === 0 || i === all.length - 1).map((p) => p[0].toUpperCase()).join("") || "?";
const AVATAR_COLOURS = ["#22d3ee", "#34d399", "#fbbf24", "#f472b6", "#a78bfa", "#fb923c", "#60a5fa", "#f87171"];
const colourOf = (name: string) => AVATAR_COLOURS[[...name].reduce((n, c) => (n * 31 + c.codePointAt(0)!) % 9973, 7) % AVATAR_COLOURS.length];

/** removes e-mail addresses and phone numbers that somebody typed into a post */
export function redact(text: string): string {
  return String(text || "")
    .replace(/[A-Za-z0-9._%+-]+\s*@\s*[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[removed]")
    .replace(/(?<![\d.])(?:\+?\d{1,3}[\s-]?)?(?:\d[\s-]?){9}\d(?![\d.])/g, "[removed]");
}
const clean = (s: string) => redact(String(s || "").replace(/\r\n?/g, "\n").trim());
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
export const cut = (s: string, n: number) => { const t = oneLine(s); if (t.length <= n) return t; const c = t.slice(0, n - 1); return (c.lastIndexOf(" ") > n * 0.6 ? c.slice(0, c.lastIndexOf(" ")) : c).replace(/[\s,;:.]+$/, "") + "…"; };
/** the readable end of a question's address: whole words only, at most about 70 letters */
export function slugify(s: string): string {
  const all = oneLine(s).toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/['’"“”]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (all.length <= 70) return all || "question";
  const head = all.slice(0, 71);
  return (head.lastIndexOf("-") > 30 ? head.slice(0, head.lastIndexOf("-")) : all.slice(0, 70)) || "question";
}
const safeImage = (u: string | null | undefined) => (u && /^https:\/\/[a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\/forum\/[A-Za-z0-9._\-/%]+$/i.test(u) ? u : null);

/** the approved posts as the public may see them, newest first */
export function toPublicThreads(threads: ThreadRow[], replies: ReplyRow[], isTeacher: (email: string) => boolean, photoOf: PhotoOf = () => null): PublicThread[] {
  const writer = (p: { author_email: string; author_name: string }): Writer => {
    const teacher = isTeacher(p.author_email);
    return { author: publicName(p.author_name, teacher), isTeacher: teacher, photo: teacher ? photoOf(p.author_email) : null };
  };
  const byThread = new Map<string, ReplyRow[]>(); // grouped once, so that thousands of posts stay quick
  for (const r of replies) if (r.status === "approved") { const list = byThread.get(r.thread_id); if (list) list.push(r); else byThread.set(r.thread_id, [r]); }
  return threads.filter((t) => t.status === "approved").sort((a, b) => b.created_at.localeCompare(a.created_at)).map((t) => {
    const title = clean(t.title), body = clean(t.body);
    // a title of one or two words ("Biology") is the subject; the real question is then in the text below it
    const titleIsTopic = title.split(/\s+/).length <= 2 && body.length > title.length;
    const question = titleIsTopic ? body : title;
    const details = titleIsTopic || body.length < 15 || oneLine(body) === oneLine(title) ? "" : body;
    const mine = (byThread.get(t.id) || []).sort((a, b) => a.created_at.localeCompare(b.created_at)).map((r): PublicReply => {
      const by = writer(r);
      return { body: clean(r.body), ...by, fromAsker: !by.isTeacher && r.author_email === t.author_email, createdAt: r.created_at, imageUrl: safeImage(r.image_url) };
    });
    return {
      id: t.id, topic: titleIsTopic ? title : "", question, details, ...writer(t), createdAt: t.created_at,
      imageUrl: safeImage(t.image_url), path: `/forum/${t.id}/${slugify(question)}`, answers: mine.filter((r) => !r.fromAsker), followUps: mine.filter((r) => r.fromAsker),
    };
  });
}

// ── pages ──
export const esc = (s: string) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const paragraphs = (s: string) => s.split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
const date = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
const jsonLd = (data: unknown) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026")}</script>`;

const CSS = `:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#060b14;color:#e2e8f0;font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:#22d3ee}header,main,footer{max-width:760px;margin:0 auto;padding:16px}
header{display:flex;align-items:center;gap:12px;flex-wrap:wrap;border-bottom:1px solid #1e293b}header img{width:44px;height:44px;border-radius:12px}
header a.brand{color:#fff;font-weight:800;text-decoration:none;font-size:18px;margin-right:auto}
.btn{display:inline-block;background:#22d3ee;color:#020617;font-weight:800;text-decoration:none;border-radius:10px;padding:9px 16px;font-size:14px}
h1{color:#fff;font-size:24px;line-height:1.35;margin:12px 0}h2{color:#fff;font-size:18px;margin:28px 0 8px}
.card{background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:14px 16px;margin:12px 0;overflow-wrap:anywhere}.card p{margin:8px 0}
.card h2{margin:0 0 4px;font-size:17px}.card h2 a{color:#fff;text-decoration:none}.card h2 a:hover{color:#22d3ee}
.meta{color:#94a3b8;font-size:13px}.tag{display:inline-block;border:1px solid #155e75;color:#67e8f9;border-radius:999px;padding:1px 10px;font-size:12px;font-weight:700}
.teacher{border-color:#155e75}img.post{max-width:100%;height:auto;border-radius:10px;margin-top:8px}
.join{text-align:center;background:linear-gradient(135deg,#083344,#0f172a);border:1px solid #155e75;border-radius:16px;padding:20px;margin:28px 0}
.pages{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:18px 0}
.by{display:flex;align-items:center;gap:10px;margin:8px 0}.by b{color:#fff;font-size:14px}.by .tag{margin-left:6px}
.av{width:38px;height:38px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:#020617;object-fit:cover}
footer{color:#94a3b8;font-size:13px;border-top:1px solid #1e293b;text-align:center}`;

function page(o: { title: string; description: string; path: string; body: string; ld?: unknown; noindex?: boolean }): string {
  const url = SITE + o.path;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title><meta name="description" content="${esc(o.description)}">
${o.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${BRAND}"><meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.description)}"><meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${SITE}/icon-192.png">
<meta name="twitter:card" content="summary"><link rel="icon" href="/favicon.ico?v=2" sizes="any"><link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2"><meta name="theme-color" content="#060b14">
<style>${CSS}</style>${o.ld ? jsonLd(o.ld) : ""}</head>
<body><header><img src="/favicon.svg" alt=""><a class="brand" href="/">${BRAND}</a><a href="/forum">Forum</a><a class="btn" href="/">Join or log in</a></header>
<main>${o.body}
<div class="join"><h2 style="margin-top:0">Have a question of your own?</h2><p>Join ${BRAND} for concept-first Maths and Science learning for Class VIII, IX and X: notes, question banks, simulators, homework feedback and Learners Adda.</p><a class="btn" href="/">Join ${BRAND}</a></div></main>
<footer>&copy; ${new Date().getFullYear()} ${BRAND} · <a href="/">www.conceptuallearning.online</a></footer></body></html>`;
}

/** the writer's icon, name and a line below it; plain text, so that no profile can be opened */
const byline = (w: Writer, line: string) => `<div class="by">${w.photo ? `<img class="av" src="${esc(w.photo)}" alt="" loading="lazy">` : `<span class="av" style="background:${colourOf(w.author)}" aria-hidden="true">${esc(initials(w.author))}</span>`}<div><b>${esc(w.author)}</b>${w.isTeacher ? '<span class="tag">Teacher</span>' : ""}<div class="meta">${line}</div></div></div>`;

const answerCard = (a: PublicReply, i: number) => `<div class="card${a.isTeacher ? " teacher" : ""}" id="answer-${i + 1}">${byline(a, date(a.createdAt))}${paragraphs(a.body)}${a.imageUrl ? `<img class="post" src="${esc(a.imageUrl)}" alt="Picture with the answer" loading="lazy">` : ""}</div>`;

const listPath = (n: number) => (n <= 1 ? "/forum" : `/forum?page=${n}`);

/** one page of the list of questions; `pages` is how many such pages there are */
export function listPage(threads: PublicThread[], pageNo = 1, pages = 1, perPage = PER_PAGE): string {
  const more = pageNo > 1 ? ` (page ${pageNo})` : "";
  const nav = pages > 1 ? `<nav class="pages" aria-label="More pages">${pageNo > 1 ? `<a rel="prev" href="${listPath(pageNo - 1)}">&larr; Newer questions</a>` : "<span></span>"}<span class="meta">Page ${pageNo} of ${pages}</span>${pageNo < pages ? `<a rel="next" href="${listPath(pageNo + 1)}">Older questions &rarr;</a>` : "<span></span>"}</nav>` : "";
  const cards = threads.map((t) => `<div class="card"><h2><a href="${esc(t.path)}">${esc(cut(t.question, 160))}</a></h2>${byline(t, `Asked on ${date(t.createdAt)} · ${t.answers.length} ${t.answers.length === 1 ? "answer" : "answers"}`)}${t.topic ? `<span class="tag">${esc(t.topic)}</span>` : ""}${t.answers[0] ? `<p>${esc(cut(t.answers[0].body, 170))}</p>` : ""}</div>`).join("");
  return page({
    title: `Learners Adda Forum: Maths and Science questions with answers${more} | ${BRAND}`,
    description: `Questions asked by school students in Maths and Science, answered by the teacher at Conceptual Learning Online. Read the answers or join to ask your own.${more}`,
    path: listPath(pageNo),
    body: `<h1>Learners Adda Forum${more}</h1><p class="meta">Maths and Science doubts asked by students, with answers from the teacher.</p>${cards || '<div class="card">The first questions will appear here soon.</div>'}${nav}`,
    ld: { "@context": "https://schema.org", "@type": "ItemList", itemListElement: threads.map((t, i) => ({ "@type": "ListItem", position: (pageNo - 1) * perPage + i + 1, url: SITE + t.path, name: cut(t.question, 160) })) },
  });
}

export function questionPage(t: PublicThread, others: PublicThread[]): string {
  const url = SITE + t.path;
  const answer = (a: PublicReply, i: number) => ({ "@type": "Answer", text: a.body, datePublished: a.createdAt, url: `${url}#answer-${i + 1}`, author: { "@type": a.author === BRAND ? "Organization" : "Person", name: a.author } });
  const best = t.answers.findIndex((a) => a.isTeacher);
  const rest = t.answers.map((a, i) => [a, i] as const).filter(([, i]) => i !== best);
  const first = t.answers[best >= 0 ? best : 0];
  const more = others.filter((o) => o.id !== t.id).slice(0, 6);
  return page({
    title: `${cut(t.question, 70)} | ${BRAND}`,
    description: cut(first ? `Answer: ${first.body}` : `${t.question} ${t.details}`, 158),
    path: t.path,
    body: `<article><h1>${esc(t.question)}</h1>${t.topic ? `<span class="tag">${esc(t.topic)}</span>` : ""}${byline(t, `Asked on ${date(t.createdAt)}`)}
${t.details || t.imageUrl ? `<div class="card">${t.details ? paragraphs(t.details) : ""}${t.imageUrl ? `<img class="post" src="${esc(t.imageUrl)}" alt="Picture with the question" loading="lazy">` : ""}</div>` : ""}
<h2>${t.answers.length ? (t.answers.length === 1 ? "Answer" : `${t.answers.length} answers`) : "Awaiting an answer"}</h2>${t.answers.map(answerCard).join("")}
${t.followUps.length ? `<h2>Follow-up by ${esc(t.author)}</h2>${t.followUps.map((r) => `<div class="card">${byline(r, date(r.createdAt))}${paragraphs(r.body)}</div>`).join("")}` : ""}</article>
${more.length ? `<h2>More questions</h2><div class="card"><ul>${more.map((o) => `<li><a href="${esc(o.path)}">${esc(cut(o.question, 120))}</a></li>`).join("")}</ul></div>` : ""}`,
    ld: {
      "@context": "https://schema.org", "@type": "QAPage",
      mainEntity: {
        "@type": "Question", name: t.question, text: t.details ? `${t.question}\n${t.details}` : t.question, answerCount: t.answers.length, datePublished: t.createdAt, author: { "@type": "Person", name: t.author },
        ...(best >= 0 ? { acceptedAnswer: answer(t.answers[best], best) } : {}),
        ...(rest.length ? { suggestedAnswer: rest.map(([a, i]) => answer(a, i)) } : {}),
      },
    },
  });
}

export const missingPage = () => page({ title: `Question not found | ${BRAND}`, description: "This question is not available.", path: "/forum", noindex: true, body: '<h1>This question is not available</h1><p><a href="/forum">Go to the forum</a></p>' });
export const busyPage = () => page({ title: `Please try again | ${BRAND}`, description: "The questions could not be loaded just now.", path: "/forum", noindex: true, body: '<h1>The questions could not be loaded just now</h1><p>Please try again in a few minutes.</p>' });

// ── answering a request, for any number of questions ──
export const PER_PAGE = 25;          // questions on one page of the list
export const SITEMAP_MAX = 49000;    // a site map may hold 50,000 addresses
const BATCH = 1000;                  // the database never returns more rows than this at one time
const ID_GROUP = 100;                // questions named in one request for replies

/** Where the posts come from (server.ts gives the database; the tests give made-up rows). Only APPROVED posts. */
export interface ForumSource {
  countThreads(): Promise<number>;
  threads(from: number, count: number): Promise<ThreadRow[]>;                                        // newest first
  thread(id: string): Promise<ThreadRow | null>;
  replies(threadIds: string[] | null, from: number, count: number): Promise<ReplyRow[]>;             // null: of every question
}
/** asks again and again until nothing more comes, so that no row is left behind */
export async function everyRow<T>(get: (from: number, count: number) => Promise<T[]>, most = 200000): Promise<T[]> {
  const all: T[] = [];
  while (all.length < most) {
    const rows = await get(all.length, BATCH);
    if (!rows.length) break;
    all.push(...rows);
  }
  return all;
}
async function repliesOf(source: ForumSource, ids: string[]): Promise<ReplyRow[]> {
  const all: ReplyRow[] = [];
  for (let i = 0; i < ids.length; i += ID_GROUP) all.push(...(await everyRow((from, count) => source.replies(ids.slice(i, i + ID_GROUP), from, count))));
  return all;
}

export interface PageReply { status: number; body: string; location?: string }
const QUESTION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** /forum, /forum?page=N, /forum/<id> and /forum/<id>/<words> */
export async function forumResponse(source: ForumSource, isTeacher: (email: string) => boolean, ask: { id?: string; slug?: string; page?: unknown }, perPage = PER_PAGE, photoOf?: PhotoOf): Promise<PageReply> {
  const missing: PageReply = { status: 404, body: missingPage() };
  if (!ask.id) {
    if (ask.page !== undefined && !/^[1-9]\d{0,5}$/.test(String(ask.page))) return missing;
    if (String(ask.page) === "1") return { status: 301, body: "Moved", location: "/forum" };
    const pageNo = ask.page === undefined ? 1 : Number(ask.page);
    const pages = Math.max(1, Math.ceil((await source.countThreads()) / perPage));
    if (pageNo > pages) return missing;
    const rows = await source.threads((pageNo - 1) * perPage, perPage);
    return { status: 200, body: listPage(toPublicThreads(rows, await repliesOf(source, rows.map((t) => t.id)), isTeacher, photoOf), pageNo, pages, perPage) };
  }
  if (!QUESTION_ID.test(ask.id)) return missing;
  const row = await source.thread(ask.id);
  if (!row || row.status !== "approved") return missing;
  const thread = toPublicThreads([row], await repliesOf(source, [row.id]), isTeacher, photoOf)[0];
  if (`/forum/${ask.id}/${ask.slug || ""}` !== thread.path) return { status: 301, body: "Moved", location: thread.path };
  return { status: 200, body: questionPage(thread, toPublicThreads(await source.threads(0, 7), [], isTeacher)) };
}

export async function sitemapResponse(source: ForumSource, isTeacher: (email: string) => boolean): Promise<PageReply> {
  const rows = await everyRow((from, count) => source.threads(from, count), SITEMAP_MAX);
  const replies = await everyRow((from, count) => source.replies(null, from, count));
  return { status: 200, body: sitemapXml(toPublicThreads(rows.slice(0, SITEMAP_MAX), replies, isTeacher)) };
}

// The public syllabus pages (src/data/syllabus), listed so search engines find each one.
export const SYLLABUS_PATHS: string[] = [
  "/syllabus",
  ...[6, 7, 8, 9, 10, 11, 12].map((c) => `/syllabus/class-${c}/cbse`),
  "/syllabus/sainik-school/class-6",
  "/syllabus/sainik-school/class-9",
  "/syllabus/rms/class-6",
  "/syllabus/rms/class-9",
  ...["sof-imo", "sof-nso"].flatMap((e) => [6, 7, 8, 9, 10, 11, 12].map((c) => `/syllabus/${e}/class-${c}`)),
  "/syllabus/ioqm",
  "/syllabus/jee-main",
  "/syllabus/neet-ug",
  "/syllabus/bitsat",
  "/syllabus/cuet-ug",
  "/syllabus/clat",
  "/syllabus/nda",
  "/syllabus/rmo-inmo",
  "/syllabus/nse-ino",
];

export function sitemapXml(threads: PublicThread[]): string {
  const latest = (t: PublicThread) => [t.createdAt, ...t.answers.map((a) => a.createdAt), ...t.followUps.map((a) => a.createdAt)].sort().pop() as string;
  const url = (path: string, priority: string, lastmod?: string) => `  <url>\n    <loc>${esc(SITE + path)}</loc>${lastmod ? `\n    <lastmod>${new Date(lastmod).toISOString().slice(0, 10)}</lastmod>` : ""}\n    <priority>${priority}</priority>\n  </url>`;
  const newest = threads.map(latest).reduce<string | undefined>((a, b) => (a === undefined || b > a ? b : a), undefined);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[url("/", "1.0"), url("/forum", "0.9", newest), ...SYLLABUS_PATHS.map((p) => url(p, "0.8")),...threads.map((t) => url(t.path, "0.7", latest(t)))].join("\n")}\n</urlset>\n`;
}
