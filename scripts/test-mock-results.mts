// Checks the code that handles Class X mock test results (mockResults.ts) on a made-up result: the marking arithmetic checks, the ranks with ties,
// the top three with a shared rank, and the matching of account names. The real result is private data and is checked when it is published:
//   npx tsx scripts/upload-mock-results.mts <file.json> --check
import { validateMockResult, topThree, findMockRow, percentOf, mockResultView, marksSheet, resultFromSheet, hasAnswerCounts } from "../mockResults.ts";
import type { MockResult, SheetRow } from "../mockResults.ts";
import { getMarks, postMarks, RESULTS_FILE, DRAFT_FILE, BACKUP_FILE } from "../mockMarksAdmin.ts";
import type { MarksStore } from "../mockMarksAdmin.ts";

let bad = 0;
const fail = (m: string) => { bad++; console.log("PROBLEM:", m); };
const row = (rank: number, name: string, correct: number, wrong: number, na: number, penalty = 0, remark: string | null = null, names = [name.toLowerCase()]) => {
  const marks = correct - 0.25 * wrong;
  return { rank, name, names, correct, wrong, notAttempted: na, marks, penalty, finalMarks: marks + penalty, remark };
};
const good: MockResult = { testId: "t", maxMarks: 20, rows: [
  row(1, "Student A", 18, 1, 1, -1, "one answer had no statement", ["student a", "a"]),
  row(2, "Student B", 16, 4, 0), row(2, "Student C", 16, 4, 0), row(4, "Student D", 10, 2, 8), row(5, "Student E", 0, 0, 20),
] };
if (validateMockResult(good, 20).length) fail("a correct result was rejected: " + validateMockResult(good, 20).join("; "));

const broken = (f: (r: MockResult) => void) => { const c: MockResult = JSON.parse(JSON.stringify(good)); f(c); return validateMockResult(c, 20); };
if (!broken((r) => { r.rows[1].marks = 17; }).length) fail("wrong marks were not caught");
if (!broken((r) => { r.rows[1].finalMarks = 14; }).length) fail("wrong final marks were not caught");
if (!broken((r) => { r.rows[3].rank = 3; }).length) fail("a wrong rank was not caught");
if (!broken((r) => { r.rows[4].correct = 1; }).length) fail("counts that do not add up to the maximum were not caught");
if (!broken((r) => { r.rows[0].remark = null; }).length) fail("a penalty without a remark was not caught");
if (!broken((r) => { r.rows[1].penalty = -6; r.rows[1].finalMarks = r.rows[1].marks - 6; }).length) fail("a penalty above 5 was not caught");
if (!broken((r) => { r.rows[4].names = ["student a"]; }).length) fail("a name that belongs to two students was not caught");
if (validateMockResult(good, 25).length === 0) fail("a wrong maximum was not caught");

const top = topThree(good);
if (JSON.stringify(top.map((t) => [t.rank, t.names])) !== JSON.stringify([[1, ["Student A"]], [2, ["Student B", "Student C"]]])) fail("top three with a shared rank 2: " + JSON.stringify(top));
const tie3 = topThree({ ...good, rows: [row(1, "P", 20, 0, 0), row(2, "Q", 19, 0, 1), row(3, "R", 18, 0, 2), row(3, "S", 18, 0, 2), row(5, "T", 1, 0, 19)] });
if (JSON.stringify(tie3.map((t) => [t.rank, t.names])) !== JSON.stringify([[1, ["P"]], [2, ["Q"]], [3, ["R", "S"]]])) fail("top three with a shared rank 3: " + JSON.stringify(tie3));
if (findMockRow(good, "  STUDENT   a ")?.name !== "Student A" || findMockRow(good, "a")?.name !== "Student A") fail("name matching ignores case and spaces and uses the listed names");
if (findMockRow(good, "Student") || findMockRow(good, "Student F") || findMockRow(undefined, "Student A")) fail("name matching must not match a different or missing student");
if (percentOf(67, 75) !== 89.33 || percentOf(24.25, 75) !== 32.33) fail("percentages are rounded to two places");
// a written paper: only final marks, with one student whose marks are awaited
const w = (rank: number, name: string, finalMarks: number) => ({ rank, name, names: [name.toLowerCase()], finalMarks, remark: null });
const written: MockResult = { testId: "w", maxMarks: 80, rows: [w(1, "Student A", 77), w(2, "Student B", 70.5), w(3, "Student C", 8)], awaited: ["student d"] };
if (validateMockResult(written, 80).length) fail("a correct written-paper result was rejected: " + validateMockResult(written, 80).join("; "));
const brokenW = (f: (r: MockResult) => void) => { const c: MockResult = JSON.parse(JSON.stringify(written)); f(c); return validateMockResult(c, 80); };
if (!brokenW((r) => { r.rows[0].finalMarks = 81; }).length) fail("marks above the maximum were not caught");
if (!brokenW((r) => { r.rows[2].finalMarks = -1; }).length) fail("negative marks were not caught");
if (!brokenW((r) => { r.rows[1].correct = 3; }).length) fail("a mix of the two kinds of row was not caught");
if (!brokenW((r) => { r.awaited = ["student a"]; }).length) fail("an awaited student who has marks was not caught");
const classNames = ["Student A", "Student B", "Student C", "Student D", "Student E"];
const asStudent = (name: string) => mockResultView(written, 80, { isAdmin: false, name, classNames: null });
const sb = asStudent("Student B"), sd = asStudent("Student D"), se = asStudent("Student E");
if (!sb.me || !sb.me.attempted || sb.me.finalMarks !== 70.5 || sb.me.percent !== 88.13) fail("a student's own written-paper row: " + JSON.stringify(sb.me));
if (sb.all || sb.notAttempted || sb.awaited || JSON.stringify(sb).includes("Student D")) fail("a student must not receive the other lists");
if (!sd.me || sd.me.attempted || !("awaited" in sd.me) || !sd.me.awaited) fail("an awaited student must not be told the test was not attempted");
if (!se.me || se.me.attempted || ("awaited" in se.me && se.me.awaited)) fail("an absent student is not awaited");
const teacher = mockResultView(written, 80, { isAdmin: true, name: "Teacher", classNames });
if (teacher.me || teacher.all?.length !== 3 || JSON.stringify(teacher.notAttempted) !== '["Student E"]' || JSON.stringify(teacher.awaited) !== '["Student D"]') fail("the teacher's view: " + JSON.stringify([teacher.notAttempted, teacher.awaited]));
// the teacher's marks sheet
const cls = ["student a", "Student  B", "Student C", "Student D", "Student E", "New Joiner"];
const sheet = marksSheet(written, undefined, cls);
const rowOf = (rows: SheetRow[], key: string) => rows.find((x) => x.key === key)!;
if (sheet.length !== 6 || rowOf(sheet, "student a").marks !== 77 || rowOf(sheet, "student b").name !== "Student B") fail("the sheet lists every student with published marks: " + JSON.stringify(sheet));
if (rowOf(sheet, "student d").absent || rowOf(sheet, "student d").marks !== null) fail("an awaited student is blank");
if (!rowOf(sheet, "student e").absent) fail("a student outside a published result shows as absent");
const blankSheet = marksSheet(undefined, undefined, cls);
if (blankSheet.some((x) => x.absent || x.marks !== null) || rowOf(blankSheet, "new joiner").name !== "New Joiner") fail("a new test starts blank");
if (marksSheet(written, undefined, ["Student A"]).filter((x) => !x.onList).length !== 2) fail("published students who left the list are kept");
const draft = [{ key: "student c", marks: 51, absent: false, remark: "checked" }];
if (rowOf(marksSheet(written, draft, cls), "student c").marks !== 51) fail("a saved draft wins over the published marks");
const edited = sheet.map((x) => x.key === "student d" ? { ...x, marks: 55 } : x.key === "student c" ? { ...x, marks: 51, remark: " good " } : x);
const made = resultFromSheet("w", 80, written, edited);
if (made.problems.length) fail("a good sheet was rejected: " + made.problems.join("; "));
if (JSON.stringify(made.result.rows.map((x) => [x.rank, x.name, x.finalMarks])) !== JSON.stringify([[1, "Student A", 77], [2, "Student B", 70.5], [3, "Student D", 55], [4, "Student C", 51]])) fail("ranks from the sheet: " + JSON.stringify(made.result.rows));
if (made.result.rows[3].remark !== "good" || JSON.stringify(made.result.awaited) !== "[]") fail("remark trimmed and nobody awaited: " + JSON.stringify([made.result.rows[3].remark, made.result.awaited]));
if (JSON.stringify(resultFromSheet("w", 80, undefined, blankSheet.map((x) => x.key === "student a" ? { ...x, marks: 0 } : x.key === "student b" ? { ...x, absent: true } : x)).result.awaited?.sort()) !== JSON.stringify(["new joiner", "student c", "student d", "student e"])) fail("blank students are awaited, absent ones are not");
const wrong = (patch: Partial<SheetRow>) => resultFromSheet("w", 80, written, edited.map((x) => x.key === "student a" ? { ...x, ...patch } : x)).problems.length;
if (!wrong({ marks: 81 }) || !wrong({ marks: -2 }) || !wrong({ marks: NaN }) || !wrong({ marks: 3.333 }) || !wrong({ absent: true }) || !wrong({ remark: "x".repeat(301) })) fail("bad entries were not caught");
if (!resultFromSheet("w", 80, undefined, blankSheet).problems.length) fail("an empty sheet must not be published");
if (hasAnswerCounts(written) || !hasAnswerCounts(good) || hasAnswerCounts(undefined)) fail("which results have answer counts");
// saving and publishing, with a pretend storage: what is written, what is kept, and what happens when the storage fails
const files = new Map<string, string>();
let failRead = "", failWrite = "";
const writes: string[] = [];
const store: MarksStore = {
  read: async (n) => { if (n === failRead) throw new Error("storage down"); return files.get(n) ?? null; },
  write: async (n, t) => { if (n === failWrite) throw new Error("storage down"); writes.push(n); files.set(n, t); },
  classNames: async () => ["Student A", "Student B"],
};
const first = JSON.stringify({ "x-bio-1": { testId: "x-bio-1", maxMarks: 75, rows: [row(1, "Student A", 70, 4, 1)] } });
files.set(RESULTS_FILE, first);
const send = (entries: any[], publish: boolean, testId = "x-test-3") => postMarks(store, { testId, entries, publish });
const full = [{ key: "student a", marks: "31", absent: false, remark: "" }, { key: "student b", marks: null, absent: true, remark: "" }];
const saved = await send(full, false);
if (saved.status !== 200 || saved.body.published || files.get(RESULTS_FILE) !== first || JSON.stringify(writes) !== JSON.stringify([DRAFT_FILE])) fail("Save must change only the draft: " + JSON.stringify([saved, writes]));
const opened = await getMarks(store, "x-test-3");
if (opened.body.rows[0].marks !== 31 || !opened.body.draftSavedAt || opened.body.published) fail("the saved draft is shown again: " + JSON.stringify(opened.body));
writes.length = 0;
failRead = RESULTS_FILE;
if ((await send(full, true)).status !== 500 || writes.length || files.get(RESULTS_FILE) !== first) fail("a failed read must write nothing");
failRead = ""; failWrite = BACKUP_FILE;
if ((await send(full, true)).status !== 500 || files.get(RESULTS_FILE) !== first) fail("without a backup nothing is published");
failWrite = ""; writes.length = 0;
const pub = await send(full, true);
const now = JSON.parse(files.get(RESULTS_FILE)!);
if (pub.status !== 200 || pub.body.appeared !== 1 || now["x-test-3"].rows[0].finalMarks !== 31 || JSON.stringify(now["x-bio-1"]) !== JSON.stringify(JSON.parse(first)["x-bio-1"])) fail("publish adds the test and keeps the others: " + JSON.stringify(pub));
if (files.get(BACKUP_FILE) !== first || JSON.parse(files.get(DRAFT_FILE)!)["x-test-3"]) fail("the old version is backed up and the draft cleared");
if ((await send(full, true, "x-bio-1")).status !== 400) fail("a result with answer counts cannot be changed");
if ((await send([{ key: "student a", marks: 41, absent: false, remark: "" }], false)).status !== 400) fail("marks above 40 are refused even for a draft");
if ((await send([{ key: "someone else", marks: 1 }], true)).status !== 409) fail("an unknown student is refused");
if ((await send(full, true, "x-zzz")).status !== 404 || (await send([], true)).status !== 400) fail("unknown test or no entries");
const twins: MarksStore = { ...store, classNames: async () => ["Student A", "student  a"] };
if ((await postMarks(twins, { testId: "x-test-3", entries: full.slice(0, 1), publish: true })).status !== 409) fail("two accounts with one name are refused");
if ((await getMarks({ ...store, classNames: async () => [] }, "x-test-3")).status !== 500) fail("an empty class list is a fault, not an empty class");
console.log(bad ? `${bad} problem(s)` : "all mock result checks pass");
process.exit(bad ? 1 : 0);
