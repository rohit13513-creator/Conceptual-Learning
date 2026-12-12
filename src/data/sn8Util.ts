import type { QuizQuestion } from "../types-custom";

// Helpers for the Class VIII Maths "A Story of Numbers" question bank (NCERT Ganita Prakash Part I, Chapter 3).
// Powers are written ^{3}; the screens raise them. Fractions are not needed in this chapter. Never use a slash.
// A numeral in another base is written "1101 (base 2)". Roman numerals are plain capital letters.
// The functions roman(), toBase() and the others below work out answers so that no answer is typed by hand where a program can do it.

let n = 0;
/** a multiple-choice question: the right answer first, then three wrong ones; its position is varied automatically */
export const mc = (question: string, correct: string, wrong: [string, string, string], explanation: string, diagram?: string): QuizQuestion => {
  n++;
  const pos = (n * 3 + 1) % 4;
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
const ROM: [number, string][] = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
/** a number in Roman numerals (with the subtractive form) */
export const roman = (x: number): string => { let s = ""; for (const [v, t] of ROM) while (x >= v) { s += t; x -= v; } return s; };
/** the Roman numeral without any subtractive form (IIII, VIIII, XXXX ...) */
export const romanPlain = (x: number): string => { let s = ""; for (const [v, t] of ROM) { if (t.length > 1) continue; while (x >= v) { s += t; x -= v; } } return s; };
const RV: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
/** the value of a Roman numeral */
export const fromRoman = (s: string): number => { let t = 0; for (let i = 0; i < s.length; i++) { const a = RV[s[i]], b = RV[s[i + 1]] ?? 0; t += a < b ? -a : a; } return t; };
/** the digits of x in base b, as a string (b up to 9) */
export const toBase = (x: number, b: number): string => { if (x === 0) return "0"; let s = ""; while (x > 0) { s = (x % b) + s; x = Math.floor(x / b); } return s; };
/** the value of a numeral written in base b */
export const fromBase = (s: string, b: number): number => [...s].reduce((a, d) => a * b + Number(d), 0);
/** the groups of 3600s, 60s and 1s of a number (Mesopotamian) */
export const meso = (x: number): [number, number, number] => [Math.floor(x / 3600), Math.floor((x % 3600) / 60), x % 60];
/** the groups of 360s, 20s and 1s of a number (Mayan) */
export const maya = (x: number): [number, number, number] => [Math.floor(x / 360), Math.floor((x % 360) / 20), x % 20];
/** "1 × 3600 + 6 × 60 + 40" style text for the non-empty groups, writing a zero group when it lies between two others */
export const groupsText = (g: number[], places: number[]): string => {
  const first = g.findIndex((v) => v > 0);
  return g.slice(first).map((v, i) => (places[first + i] === 1 ? `(${v})` : `(${v}) × ${places[first + i]}`)).join(" + ");
};
