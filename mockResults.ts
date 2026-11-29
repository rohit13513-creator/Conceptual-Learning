// Results of the Class X Mock Test Series: the shape of a result and the functions that check it, match it to a student and pick the top three.
// The results themselves (names and marks of students) are NOT kept in this repository. They sit in one private file, mock-results.json, in the
// "downloads" storage bucket; the server reads it (see /api/mock-tests) and hands each student only the top three and his or her own row, so the
// marks of the other students never reach a browser. To publish or change a result: node scripts/upload-mock-results.mjs <file.json>
// (the file is checked with validateMockResult below before it is uploaded).
//
// A row is matched to a student's account by the name on the account, written in lower case with single spaces. `names` lists every way the
// same student's name is written on the account (for example only the first name).
//
// Two kinds of result. A written paper (Maths) has only the final marks of each student. A paper with negative marking (the Biology test:
// +1 correct, -0.25 wrong, 0 not attempted) also has the counts: marks = correct - 0.25 x wrong; `penalty` is the (negative) deduction for a
// correct answer written with the option letter or the statement missing (1 mark each, at most 5 marks); a letter and a statement that do not
// match are counted wrong; final = marks + penalty. One result is of one kind only.
//
// `awaited` names the students whose marks have not been entered yet. They are told that the result is not available yet, instead of being
// told that they did not attempt the test.

export interface MockResultRow {
  rank: number;                 // as published: two students with the same marks share a rank and the next rank is skipped
  name: string;                 // as shown on the leaderboard
  names: string[];              // lower-case names that identify the student's account
  correct?: number;             // these five are left out for a written paper
  wrong?: number;
  notAttempted?: number;
  marks?: number;
  penalty?: number;             // 0 or negative
  finalMarks: number;
  remark: string | null;        // what went wrong while writing the paper, shown to that student
}

export interface MockResult {
  testId: string;
  maxMarks: number;
  rows: MockResultRow[];
  awaited?: string[];           // lower-case account names of students whose marks are not entered yet
}

/** true when the row has only the final marks (a written paper) */
export const isMarksOnly = (row: Partial<MockResultRow>) =>
  row.correct === undefined && row.wrong === undefined && row.notAttempted === undefined && row.marks === undefined && row.penalty === undefined;

export type MockResults = Record<string, MockResult>;

export const normName = (s: string) => String(s || "").toLowerCase().replace(/\s+/g, " ").trim();
export const percentOf = (marks: number, max: number) => Math.round((marks / max) * 10000) / 100;

/** The result row of the student whose account carries this name, or null if the student is not in the result. */
export function findMockRow(r: MockResult | undefined, accountName: string): MockResultRow | null {
  if (!r) return null;
  const n = normName(accountName);
  return r.rows.find((row) => row.names.includes(n)) || null;
}

/** The students on ranks 1 to 3 (a shared rank lists every student who shares it). Rank 3 is empty when two students share rank 2. */
export function topThree(r: MockResult | undefined): { rank: number; names: string[]; finalMarks: number; percent: number }[] {
  if (!r) return [];
  const out: { rank: number; names: string[]; finalMarks: number; percent: number }[] = [];
  for (const row of r.rows) {
    if (row.rank > 3) continue;
    const g = out.find((x) => x.rank === row.rank);
    if (g) g.names.push(row.name);
    else out.push({ rank: row.rank, names: [row.name], finalMarks: row.finalMarks, percent: percentOf(row.finalMarks, r.maxMarks) });
  }
  return out.sort((a, b) => a.rank - b.rank);
}

/** Everything that can be wrong with a result file; an empty list means it is safe to publish. */
export function validateMockResult(r: MockResult, expectedMaxMarks?: number): string[] {
  const bad: string[] = [];
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
  if (!r || !Array.isArray(r.rows) || r.rows.length === 0) return ["no rows"];
  if (expectedMaxMarks !== undefined && r.maxMarks !== expectedMaxMarks) bad.push(`maxMarks is ${r.maxMarks} but the test has ${expectedMaxMarks}`);
  const sorted = [...r.rows].sort((a, b) => b.finalMarks - a.finalMarks);
  const seen = new Map<string, string>();
  if (new Set(r.rows.map(isMarksOnly)).size > 1) bad.push("some rows have counts and some have only marks");
  for (const row of r.rows) {
    if (isMarksOnly(row)) {
      if (typeof row.finalMarks !== "number" || !(row.finalMarks >= 0 && row.finalMarks <= r.maxMarks)) bad.push(`${row.name}: marks ${row.finalMarks} are outside 0 to ${r.maxMarks}`);
    } else {
      const { correct = NaN, wrong = NaN, notAttempted = NaN, marks = NaN, penalty = NaN } = row;
      if (!near(marks, correct - 0.25 * wrong)) bad.push(`${row.name}: marks ${marks} is not correct - 0.25 x wrong`);
      if (!near(row.finalMarks, marks + penalty)) bad.push(`${row.name}: final ${row.finalMarks} is not marks + penalty`);
      if (correct + wrong + notAttempted !== r.maxMarks) bad.push(`${row.name}: correct + wrong + not attempted is not ${r.maxMarks}`);
      if (!(penalty <= 0 && penalty >= -5)) bad.push(`${row.name}: penalty ${penalty} is outside 0 to -5`);
      if (penalty < 0 && !row.remark) bad.push(`${row.name}: a penalty with no remark`);
    }
    const expectedRank = 1 + sorted.filter((x) => x.finalMarks > row.finalMarks).length;
    if (expectedRank !== row.rank) bad.push(`${row.name}: rank ${row.rank} but the marks give rank ${expectedRank}`);
    if (!row.names.includes(normName(row.name))) bad.push(`${row.name}: names must include the full name`);
    for (const n of row.names) { if (seen.has(n)) bad.push(`name "${n}" belongs to ${seen.get(n)} and ${row.name}`); seen.set(n, row.name); }
  }
  for (const n of r.awaited || []) {
    if (n !== normName(n)) bad.push(`awaited name "${n}" must be in lower case with single spaces`);
    if (seen.has(n)) bad.push(`"${n}" is awaited but already has marks`);
  }
  return bad;
}

// ── The teacher's marks sheet (admin panel: "Enter Mock Test Marks") ──
export interface MarksEntry { key: string; marks: number | null; absent: boolean; remark: string }
export interface SheetRow extends MarksEntry { name: string; onList: boolean }   // onList false: has marks but is no longer a class account
export const MAX_REMARK = 300;

/** an account name as it is shown: single spaces and capital first letters */
export const tidyName = (s: string) => String(s || "").replace(/\s+/g, " ").trim().replace(/(^|\s)([a-z])/g, (_m, a: string, b: string) => a + b.toUpperCase());

/** true when the published result records correct and wrong answers (it cannot be edited as plain marks) */
export const hasAnswerCounts = (r: MockResult | undefined) => !!r && r.rows.some((x) => !isMarksOnly(x));

/**
 * One row for every student of the class, filled from the saved draft if there is one, otherwise from the published result. Published rows of
 * students who are no longer on the list are kept, so publishing again never drops anybody's marks.
 */
export function marksSheet(result: MockResult | undefined, draft: MarksEntry[] | undefined, classNames: string[]): SheetRow[] {
  const rows: SheetRow[] = [];
  const used = new Set<MockResultRow>();
  const saved = new Map((draft || []).map((e) => [e.key, e]));
  const add = (key: string, name: string, onList: boolean, published: MockResultRow | undefined) => {
    const d = saved.get(key);
    const from: Omit<MarksEntry, "key"> = d ? { marks: d.marks, absent: d.absent, remark: d.remark }
      : published ? { marks: published.finalMarks, absent: false, remark: published.remark || "" }
      : { marks: null, absent: !!result && !(result.awaited || []).includes(key), remark: "" };
    rows.push({ key, name, onList, marks: from.marks, absent: from.absent, remark: from.remark });
  };
  for (const full of classNames) {
    const key = normName(full);
    if (!key || rows.some((x) => x.key === key)) continue;
    const published = result?.rows.find((r) => !used.has(r) && r.names.includes(key));
    if (published) used.add(published);
    add(key, published?.name || tidyName(full), true, published);
  }
  for (const r of result?.rows || []) if (!used.has(r)) add(r.names[0], r.name, false, r);
  return rows.sort((a, b) => a.name.localeCompare(b.name));
}

/** What is wrong with the entries themselves (an empty list means they can be saved). */
export function sheetProblems(rows: SheetRow[], maxMarks: number): string[] {
  const bad: string[] = [];
  for (const x of rows) {
    if (x.marks !== null) {
      if (!Number.isFinite(x.marks) || x.marks < 0 || x.marks > maxMarks) bad.push(`${x.name}: marks must be between 0 and ${maxMarks}.`);
      else if (Math.abs(Math.round(x.marks * 100) - x.marks * 100) > 1e-7) bad.push(`${x.name}: use at most two decimal places.`);
      if (x.absent) bad.push(`${x.name}: has marks and is also ticked absent.`);
    }
    if (x.remark.length > MAX_REMARK) bad.push(`${x.name}: the remark is longer than ${MAX_REMARK} letters.`);
  }
  return bad;
}

/** The result to publish from the sheet: ranks worked out, blank students "awaited", absent students left out. */
export function resultFromSheet(testId: string, maxMarks: number, previous: MockResult | undefined, rows: SheetRow[]): { result: MockResult; problems: string[] } {
  const problems = sheetProblems(rows, maxMarks);
  const withMarks = rows.filter((x) => x.marks !== null).sort((a, b) => (b.marks as number) - (a.marks as number) || a.name.localeCompare(b.name));
  const result: MockResult = {
    testId, maxMarks,
    rows: withMarks.map((x) => {
      const before = previous?.rows.find((r) => r.names.includes(x.key));
      return {
        rank: 1 + withMarks.filter((y) => (y.marks as number) > (x.marks as number)).length,
        name: x.name, names: [...new Set([normName(x.name), x.key, ...(before?.names || [])])], finalMarks: x.marks as number, remark: x.remark.trim() || null,
      };
    }),
    awaited: rows.filter((x) => x.onList && x.marks === null && !x.absent).map((x) => x.key),
  };
  if (withMarks.length === 0) problems.push("Enter the marks of at least one student.");
  else if (!problems.length) problems.push(...validateMockResult(result, maxMarks));
  return { result, problems };
}

/**
 * What one viewer may see of a result: the class figures and the top three for everybody; a student also gets only his or her own row;
 * the teacher (`isAdmin`) gets every row, the students whose marks are awaited and the Class X students who did not attempt.
 */
export function mockResultView(r: MockResult, maxMarks: number, viewer: { isAdmin: boolean; name: string; classNames: string[] | null }) {
  const finals = r.rows.map((x) => x.finalMarks);
  const average = finals.reduce((a, b) => a + b, 0) / finals.length;
  const highest = Math.max(...finals);
  const awaited = r.awaited || [];
  const mine = viewer.isAdmin ? null : findMockRow(r, viewer.name);
  const one = (x: MockResultRow) => ({ rank: x.rank, name: x.name, correct: x.correct, wrong: x.wrong, notAttempted: x.notAttempted, marks: x.marks, penalty: x.penalty, finalMarks: x.finalMarks, percent: percentOf(x.finalMarks, maxMarks), remark: x.remark });
  const others = viewer.isAdmin && viewer.classNames ? viewer.classNames.filter((n) => !r.rows.some((x) => x.names.includes(normName(n)))).sort((a, b) => a.localeCompare(b)) : null;
  return {
    maxMarks, appeared: r.rows.length, average: Math.round(average * 100) / 100, averagePercent: percentOf(average, maxMarks),
    highest: { marks: highest, names: r.rows.filter((x) => x.finalMarks === highest).map((x) => x.name) },
    topThree: topThree(r),
    me: viewer.isAdmin ? null : mine ? { attempted: true as const, ...one(mine) } : { attempted: false as const, awaited: awaited.includes(normName(viewer.name)) },
    all: viewer.isAdmin ? r.rows.map(one) : null,
    notAttempted: others ? others.filter((n) => !awaited.includes(normName(n))) : null,
    awaited: others ? others.filter((n) => awaited.includes(normName(n))) : null,
  };
}
