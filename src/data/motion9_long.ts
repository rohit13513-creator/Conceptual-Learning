import { PHYSICS9_LONG } from "./physics9";

// Motion: the physics9 5-mark questions, marks written after a colon.

export const MOTION9_LONG = PHYSICS9_LONG.map((q) => ({ ...q, markingScheme: q.markingScheme.map((s) => s.replace(/\s*\(([\d.]+) marks?\)\s*$/, (_m, n: string) => `: ${n} ${Number(n) === 1 ? "mark" : "marks"}`)) }));
