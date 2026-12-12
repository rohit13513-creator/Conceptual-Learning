import type { QuizQuestion } from "../types-custom";

// Helpers for the Class VIII Maths "Number Play" question bank (NCERT Ganita Prakash Part I, Chapter 4).
// Powers are written ^{3}; the screens raise them. Never use a slash or an em dash. Fractions are not needed in this chapter.
// The functions below work out answers (digital roots, remainders, divisibility, cryptarithms) so that no answer is typed by hand
// where a program can do it.

let n = 0;
/** a multiple-choice question: the right answer first, then three wrong ones; its position is varied automatically */
export const mc = (question: string, correct: string, wrong: [string, string, string], explanation: string, diagram?: string): QuizQuestion => {
  n++;
  const pos = (n * 3 + 2) % 4;
  const options = [...wrong];
  options.splice(pos, 0, correct);
  return { id: n, question, options, correctAnswer: pos, explanation, diagram };
};
const AR = ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is NOT the correct explanation of A", "A is true but R is false", "A is false but R is true"];
/** assertion-reason question inside a multiple-choice list; `right` is the index of the correct option (0 to 3) */
export const ar = (assertion: string, reason: string, right: number, explanation: string): QuizQuestion => {
  n++;
  return { id: n, question: `Assertion (A): ${assertion}\nReason (R): ${reason}`, options: AR, correctAnswer: right, explanation };
};

// ───────── number helpers ─────────
export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const lcm = (a: number, b: number): number => Math.abs(a * b) / gcd(a, b);
export const lcmAll = (xs: number[]): number => xs.reduce((a, b) => lcm(a, b), 1);
/** the remainder, always from 0 to d - 1 (also for negative numbers) */
export const rem = (a: number, d: number): number => ((a % d) + d) % d;
export const digits = (x: number): number[] => String(Math.abs(x)).split("").map(Number);
export const digitSum = (x: number): number => digits(x).reduce((a, b) => a + b, 0);
/** digital root: add the digits again and again till one digit is left (a multiple of 9 gives 9; 0 gives 0) */
export const dr = (x: number): number => { let v = Math.abs(x); while (v > 9) v = digitSum(v); return v; };
/** the chain of digit sums, for example 489710 gives [489710, 29, 11, 2] */
export const drChain = (x: number): number[] => { const c = [x]; let v = x; while (v > 9) { v = digitSum(v); c.push(v); } return c; };
/** the divisibility-by-11 difference: (sum of digits in the 1st, 3rd, 5th ... places from the right) minus (sum in the 2nd, 4th ... places) */
export const alt11 = (x: number): number => digits(x).reverse().reduce((a, d, i) => a + (i % 2 === 0 ? d : -d), 0);
export const div = (x: number, d: number): boolean => x % d === 0;
/** the numbers from lo to hi (inclusive) that satisfy a test */
export const where = (lo: number, hi: number, test: (x: number) => boolean): number[] => { const o: number[] = []; for (let x = lo; x <= hi; x++) if (test(x)) o.push(x); return o; };
/** all the ways to write x as a sum of two or more consecutive natural numbers, as [first, last] */
export const consecWays = (x: number): [number, number][] => {
  const o: [number, number][] = [];
  for (let a = 1; a < x; a++) { let s = 0; for (let b = a; s < x; b++) { s += b; if (s === x && b > a) o.push([a, b]); } }
  return o;
};
/** "a, b and c" */
export const list = (xs: (number | string)[]): string => (xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1]);
/** a number with the digits written out with a letter replaced; used to solve cryptarithms by trying every digit */
export function solveCrypt(words: string[], test: (v: Record<string, number>) => boolean, noZeroFirst = true): Record<string, number>[] {
  const letters = [...new Set(words.join("").split(""))];
  const firsts = new Set(words.map((w) => w[0]));
  const out: Record<string, number>[] = [];
  const used = new Array(10).fill(false);
  const cur: Record<string, number> = {};
  const go = (i: number) => {
    if (i === letters.length) { if (test(cur)) out.push({ ...cur }); return; }
    for (let d = 0; d < 10; d++) {
      if (used[d] || (noZeroFirst && d === 0 && firsts.has(letters[i]))) continue;
      used[d] = true; cur[letters[i]] = d; go(i + 1); used[d] = false;
    }
  };
  go(0);
  return out;
}
/** the number a word stands for under an assignment */
export const val = (w: string, v: Record<string, number>): number => Number(w.split("").map((c) => (/[0-9]/.test(c) ? c : v[c])).join(""));
