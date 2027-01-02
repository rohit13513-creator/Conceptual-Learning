// The teacher's marks sheet for the mock tests (admin panel: "Enter Mock Test Marks"), used by the two /api/admin/mock-marks routes.
// "Save" keeps the entries in a private draft file; only "Publish" changes what students see. The version of the results being replaced is
// kept in a backup file. The storage is passed in, so that all of this is tested without the live site (scripts/test-mock-results.mts).
import { MOCK_TESTS } from "./mockTests.js";
import type { MockClass } from "./mockTests.js";
import { marksSheet, sheetProblems, resultFromSheet, hasAnswerCounts, normName, tidyName } from "./mockResults.js";
import type { MockResults, MarksEntry } from "./mockResults.js";

export const RESULTS_FILE = "mock-results.json";
export const DRAFT_FILE = "mock-marks-draft.json";
export const BACKUP_FILE = "mock-results.backup.json";

export interface MarksStore {
  /** the text of a private file, or null when the file does not exist. It must THROW on any other failure. */
  read(name: string): Promise<string | null>;
  write(name: string, text: string): Promise<void>;
  /** the names on the approved accounts of the students of one class */
  classNames(classLabel: MockClass): Promise<string[]>;
}
export interface Reply { status: number; body: any }
type Drafts = Record<string, { savedAt: string; entries: MarksEntry[] }>;

export const marksTests = () => MOCK_TESTS.filter((t) => t.maxMarks)
  .map((t) => ({ id: t.id, classLabel: t.classLabel, number: t.number, title: `Class ${t.classLabel} ${t.title}`, date: t.date, maxMarks: t.maxMarks as number }));

async function load(store: MarksStore, testId: string, classLabel: MockClass) {
  const resultsText = await store.read(RESULTS_FILE);
  const results: MockResults = resultsText ? JSON.parse(resultsText) : {};
  const draftText = await store.read(DRAFT_FILE);
  const drafts: Drafts = draftText ? JSON.parse(draftText) : {};
  const classNames = await store.classNames(classLabel);
  if (!classNames.length) throw new Error("the class list came back empty");
  const result = results[testId];
  const rows = marksSheet(result, drafts[testId]?.entries, classNames);
  const keys = classNames.map(normName);
  const sameName = [...new Set(keys.filter((k, i) => keys.indexOf(k) !== i))].map(tidyName);
  return { resultsText, results, drafts, result, rows, sameName };
}

export async function getMarks(store: MarksStore, testId: string): Promise<Reply> {
  if (!testId) return { status: 200, body: { tests: marksTests() } };
  const test = marksTests().find((t) => t.id === testId);
  if (!test) return { status: 404, body: { error: "That test was not found." } };
  try {
    const s = await load(store, testId, test.classLabel);
    return { status: 200, body: { test, rows: s.rows, published: !!s.result, readOnly: hasAnswerCounts(s.result), draftSavedAt: s.drafts[testId]?.savedAt || null, sameName: s.sameName } };
  } catch (e: any) {
    console.error("Marks sheet could not be read:", e?.message);
    return { status: 500, body: { error: "The marks could not be loaded. Please try again." } };
  }
}

export async function postMarks(store: MarksStore, input: any): Promise<Reply> {
  const { testId, entries, publish } = input || {};
  const test = marksTests().find((t) => t.id === String(testId || ""));
  if (!test) return { status: 404, body: { error: "That test was not found." } };
  if (!Array.isArray(entries) || entries.length === 0 || entries.length > 1000) return { status: 400, body: { error: "No marks were received." } };
  const refuse = (status: number, error: string): Reply => ({ status, body: { error } });
  try {
    const s = await load(store, test.id, test.classLabel);
    if (hasAnswerCounts(s.result)) return refuse(400, "This result records correct and wrong answers, so it cannot be changed here.");
    if (s.sameName.length) return refuse(409, `Two student accounts have the same name (${s.sameName.join(", ")}). Change one name first, so that each gets the right marks.`);
    const byKey = new Map<string, any>(entries.map((e: any) => [String(e?.key || ""), e]));
    if ([...byKey.keys()].some((k) => !s.rows.some((r) => r.key === k))) return refuse(409, "The student list has changed. Please press Reload and enter the changes again.");
    const rows = s.rows.map((r) => {
      const e = byKey.get(r.key);
      if (!e) return r;
      return { ...r, marks: e.marks === null || e.marks === undefined || e.marks === "" ? null : Number(e.marks), absent: e.absent === true, remark: String(e.remark || "").trim() };
    });
    const made = resultFromSheet(test.id, test.maxMarks, s.result, rows);
    const problems = publish === true ? made.problems : sheetProblems(rows, test.maxMarks);
    if (problems.length) return refuse(400, problems.slice(0, 6).join(" "));
    const kept: MarksEntry[] = rows.map((r) => ({ key: r.key, marks: r.marks, absent: r.absent, remark: r.remark }));
    const savedAt = new Date().toISOString();
    await store.write(DRAFT_FILE, JSON.stringify({ ...s.drafts, [test.id]: { savedAt, entries: kept } }));
    if (publish !== true) return { status: 200, body: { success: true, published: false, draftSavedAt: savedAt } };
    if (s.resultsText) await store.write(BACKUP_FILE, s.resultsText);
    await store.write(RESULTS_FILE, JSON.stringify({ ...s.results, [test.id]: made.result }));
    const { [test.id]: _done, ...others } = s.drafts;
    await store.write(DRAFT_FILE, JSON.stringify(others)).catch((e) => console.warn("Draft not cleared:", e?.message));
    return { status: 200, body: { success: true, published: true, appeared: made.result.rows.length } };
  } catch (e: any) {
    console.error("Marks could not be saved:", e?.message);
    return refuse(500, "The marks could not be saved. Please try again, then check the result.");
  }
}
