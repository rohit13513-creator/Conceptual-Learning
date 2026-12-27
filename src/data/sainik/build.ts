import type { CBlock } from "../carbonNotesTypes";
import type { SkExample } from "./types";

// Turns a few solved examples of the notes into blocks of the notes screen. A topic is explained first and its
// examples come at its end; there are no topics made only of examples (the rest are in the Question Bank).

const block = (e: SkExample): CBlock =>
  e.opts
    ? { t: "ex", title: "Example", q: e.q, opts: e.opts, steps: e.sol, ans: `(${"abcd"[e.right!]}) ${e.opts[e.right!]}`, hide: true }
    : { t: "ex", title: "Example", q: e.q, steps: e.sol, ans: "" };

/** the examples with these numbers, in this order */
export const examples = (list: SkExample[], ...numbers: number[]): CBlock[] => numbers.map((n) => block(list.find((e) => e.n === n)!));
