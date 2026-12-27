import type { QuizQuestion } from "../types-custom";
import { u } from "./tri10Util";

// Helpers for the Class X Maths "Circles" question bank (NCERT Chapter 10).
export { u };

let n = 0;
// where the right option goes: in every run of four questions each position is used once, in an order that changes from
// run to run, so no position is favoured and there is no pattern a student could learn
let m = 0;
const place = () => {
  const k = m++;
  const order = [0, 1, 2, 3];
  let h = Math.imul((k >> 2) + 7, 2654435761) >>> 0;
  for (let i = 3; i > 0; i--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const j = (h >>> 16) % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return order[k % 4];
};
/** a multiple-choice question: the right answer first, then three wrong ones */
export const mc = (question: string, correct: string, wrong: [string, string, string], explanation: string, diagram?: string): QuizQuestion => {
  n++;
  const pos = place();
  const options = [...wrong];
  options.splice(pos, 0, correct);
  return { id: n, question: u(question), options: options.map(u), correctAnswer: pos, explanation: u(explanation), diagram };
};
const AR = ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is NOT the correct explanation of A", "A is true but R is false", "A is false but R is true"];
/** assertion-reason question inside a multiple-choice list; `right` is the index of the correct option (0 to 3) */
export const ar = (assertion: string, reason: string, right: number, explanation: string): QuizQuestion => {
  n++;
  return { id: n, question: u(`Assertion (A): ${assertion}\nReason (R): ${reason}`), options: AR, correctAnswer: right, explanation: u(explanation) };
};
