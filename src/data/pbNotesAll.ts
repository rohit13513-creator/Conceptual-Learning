import type { CTopic } from "./carbonNotesTypes";
import { PB_A } from "./pbNotesA";
import { PB_B } from "./pbNotesB";
import { PB_C } from "./pbNotesC";
import { PB_D } from "./pbNotesD";

// A letter touching a digit is shown as a subscript by the notes screen. A hair space between them keeps the text as written.
// Picture ids and topic ids are left alone.
const SKIP = new Set(["id", "ids", "t"]);
const hs = (s: string) => s.replace(/([A-Za-z])(\d)/g, "$1 $2");
function fix(v: unknown, key = ""): unknown {
  if (typeof v === "string") return SKIP.has(key) ? v : hs(v);
  if (Array.isArray(v)) return v.map((x) => fix(x, key));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, fix(x, k)]));
  return v;
}
export const PB_TOPICS: CTopic[] = fix([...PB_A, ...PB_B, ...PB_C, ...PB_D]) as CTopic[];
