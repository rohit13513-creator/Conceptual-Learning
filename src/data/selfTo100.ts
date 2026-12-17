import type { QuizQuestion } from "../types-custom";

/** Brings an 80-question self assessment (60 multiple-choice, 20 assertion-reason) to 100: 90 multiple-choice and 10 assertion-reason.
    The ten assertion-reason questions kept are taken in turn from each right answer, so one letter does not dominate. */
export const selfTo100 = (old: QuizQuestion[], more: QuizQuestion[]): QuizQuestion[] => {
  const isAR = (q: QuizQuestion) => /^Assertion/.test(q.question);
  const groups = [0, 1, 2, 3].map((o) => old.filter((q) => isAR(q) && q.correctAnswer === o));
  const kept: QuizQuestion[] = [];
  for (let round = 0; kept.length < 10 && round < 20; round++) for (const g of groups) if (g[round] && kept.length < 10) kept.push(g[round]);
  return [...old.filter((q) => !isAR(q)), ...more, ...kept].map((q, i) => ({ ...q, id: i + 1 }));
};
