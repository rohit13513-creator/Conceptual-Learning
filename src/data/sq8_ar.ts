import type { AssertionReasonQuestion } from "../types-custom";
import { MATHS8SC_ASSERTION_REASON } from "./ar8";

// Class VIII Maths, A Square and a Cube: 20 assertion-reason questions for the separate Assertion section (different from
// the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A,
// C = A true and R false, D = A false and R true.
// Sixteen are the earlier, checked questions (those that repeat one in the multiple-choice list are left out); four are new.

type Opt = "A" | "B" | "C" | "D";
const SUP: Record<string, string> = { "²": "^{2}", "³": "^{3}", "⁴": "^{4}", "⁵": "^{5}", "⁶": "^{6}" };
const tidy = (s: string) => s.replace(/[²³⁴⁵⁶]/g, (c) => SUP[c]).replace(/\(n\+1\)/g, "(n + 1)");
// the old list by position (1 to 21); these are kept
const KEEP = [2, 3, 4, 5, 6, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const old = KEEP.map((i) => MATHS8SC_ASSERTION_REASON[i - 1]);

const mk = (assertion: string, reason: string, correctOption: Opt, explanation: string) => ({ assertion, reason, correctOption, explanation });
const fresh = [
  mk("The number of factors of 100 is odd.", "Only square numbers have an odd number of factors.", "A", "100 = 10^{2} has 9 factors (1, 2, 4, 5, 10, 20, 25, 50, 100), and R is the rule that gives A."),
  mk("The cube root of 5832 is 18.", "5832 = 2^{3} × 3^{6} = 2^{3} × (3^{2})^{3}.", "A", "One number from each triplet gives 2 × 9 = 18. R explains A."),
  mk("1089 is a perfect square.", "1089 ends in 9.", "B", "1089 = 33^{2}, so A is true. R is true too, but ending in 9 does not make a number a square, so it does not explain A."),
  mk("Every perfect cube is also a perfect square.", "8 = 2^{3} is a perfect cube but is not a perfect square.", "D", "A is false, and 8 is a counter-example, so R is true. Only numbers such as 64 are both."),
];
const rows = [...old.map((o) => mk(tidy(o.assertion), tidy(o.reason), o.correctOption, tidy(o.explanation))), ...fresh];
export const SQ8_ASSERTIONS: AssertionReasonQuestion[] = rows.map((r, i) => ({ id: i + 1, ...r }));
