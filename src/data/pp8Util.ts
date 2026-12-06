import type { QuizQuestion } from "../types-custom";

// Helpers for the Class VIII Maths "Power Play" question bank (NCERT Ganita Prakash Part I, Chapter 2).
// Powers are written as ^{3} or ^{a+b}; the screens raise them (components/MathText.tsx). The minus sign is "−".
// A fraction is written ⟦top¦bottom⟧ and a division with ÷; both are drawn stacked. Never use a slash.
// Write equations with ×, ÷, −, = so that scripts/check-pp-bank.mts can re-compute them.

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
