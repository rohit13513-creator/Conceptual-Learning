import type { CTopic } from "./carbonNotesTypes";
import { NP_A } from "./npNotesA";
import { NP_B } from "./npNotesB";
import { NP_C } from "./npNotesC";
import { NP_D } from "./npNotesD";

// A letter touching a digit is shown as a subscript by the notes screen (fine for H2O, wrong for the digit puzzle A1 + 1B = B0 or 48a23b).
// A hair space between them keeps the text as written. Picture ids and topic ids are left alone.
const SKIP = new Set(["id", "ids", "t"]);
const hs = (s: string) => s.replace(/([A-Za-z])(\d)/g, "$1 $2");
function fix(v: unknown, key = ""): unknown {
  if (typeof v === "string") return SKIP.has(key) ? v : hs(v);
  if (Array.isArray(v)) return v.map((x) => fix(x, key));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, fix(x, k)]));
  return v;
}
export const NP_TOPICS: CTopic[] = fix([...NP_A, ...NP_B, ...NP_C, ...NP_D]) as CTopic[];
