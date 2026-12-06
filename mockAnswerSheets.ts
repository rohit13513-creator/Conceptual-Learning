import type { MockTest } from "./mockTests.js";

// Students' answer sheets for the mock tests. A student photographs the written answers (or picks a PDF); the browser turns
// them into a PDF and uploads it, and the teacher opens it from the Mock Test Series to see where each student is weak.
// Nothing here reads or marks a sheet, and no outside service is called: it is only stored.
//
// Where a sheet lives (the private "homework" storage bucket):  mock-answers/<test id>/<student reference>/part-<n>-of-<m>.pdf
// A very long sheet is cut into several parts so that each upload stays under the size one request may carry.

export const MAX_SHEET_PART_BYTES = 4 * 1024 * 1024; // what the server accepts for one part
export const MAX_SHEET_PARTS = 8;

export const sheetFolder = (testId: string, ref: string) => `mock-answers/${testId}/${ref}`;
export const sheetPartName = (n: number, m: number) => `part-${n}-of-${m}.pdf`;

export function parseSheetPart(name: string): { n: number; m: number } | null {
  const hit = /^part-(\d{1,2})-of-(\d{1,2})\.pdf$/.exec(name);
  if (!hit) return null;
  const n = Number(hit[1]), m = Number(hit[2]);
  return n >= 1 && m >= 1 && n <= m && m <= MAX_SHEET_PARTS ? { n, m } : null;
}

export interface SheetFile { name: string; created_at?: string | null; metadata?: { size?: number } | null }
export interface SheetStatus { uploaded: boolean; parts: number; at: string | null; bytes: number; partial: boolean }

// A sheet counts as uploaded only when every part of it is there; a student whose upload broke halfway is shown "incomplete".
export function sheetStatus(files: SheetFile[]): SheetStatus {
  const parsed = files.map((f) => ({ f, p: parseSheetPart(f.name) })).filter((x): x is { f: SheetFile; p: { n: number; m: number } } => !!x.p);
  if (parsed.length === 0) return { uploaded: false, parts: 0, at: null, bytes: 0, partial: false };
  const m = Math.max(...parsed.map((x) => x.p.m));
  const mine = parsed.filter((x) => x.p.m === m);
  const have = new Set(mine.map((x) => x.p.n));
  const complete = have.size === m && Array.from({ length: m }, (_, i) => i + 1).every((n) => have.has(n));
  const times = mine.map((x) => x.f.created_at || "").filter(Boolean).sort();
  return { uploaded: complete, parts: m, at: times.length ? times[times.length - 1] : null, bytes: mine.reduce((s, x) => s + (x.f.metadata?.size || 0), 0), partial: !complete };
}

// The sheet can be uploaded once the test is over (India time); a test with no start time is over once its day has come.
export function mockTestIsOver(t: Pick<MockTest, "date" | "startTime" | "durationMinutes">, now = Date.now()): boolean {
  if (t.startTime) return now >= new Date(`${t.date}T${t.startTime}:00+05:30`).getTime() + (t.durationMinutes ?? 0) * 60000;
  const today = new Date(now + 5.5 * 3600_000).toISOString().slice(0, 10);
  return t.date <= today;
}
