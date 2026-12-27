import type { CBlock, CTopic } from "../carbonNotesTypes";
import type { SkExample } from "./types";

// Turns the solved examples of the notes into blocks of the notes screen.

const block = (e: SkExample): CBlock =>
  e.opts
    ? { t: "ex", title: `Example ${e.n}`, q: e.q, opts: e.opts, steps: e.sol, ans: `(${"abcd"[e.right!]}) ${e.opts[e.right!]}`, hide: true }
    : { t: "ex", title: `Solved example ${e.n}`, q: e.q, steps: e.sol, ans: "" };

/** the examples numbered `from` to `to`, in order */
export const examples = (list: SkExample[], from: number, to: number): CBlock[] => list.filter((e) => e.n >= from && e.n <= to).map(block);

/** one topic for each "Type" of the practice examples numbered `from` to `to` */
export function practice(prefix: string, list: SkExample[], from: number, to: number): CTopic[] {
  const groups: [string, SkExample[]][] = [];
  for (const e of list) {
    if (e.n < from || e.n > to) continue;
    const g = (e.group || "Practice").replace(/^Type \d+: /, "");
    const last = groups[groups.length - 1];
    if (last && last[0] === g) last[1].push(e);
    else groups.push([g, [e]]);
  }
  return groups.map(([g, items], i) => ({
    id: `${prefix}_p${i + 1}`,
    category: "Practice",
    title: g,
    heading: `Practice: ${g}`,
    sub: "Try each question first, then open the solution.",
    blocks: [
      ...(items[0].method ? [{ t: "note", title: "How to solve these", s: items[0].method } as CBlock] : []),
      ...items.map(block),
    ],
  }));
}
