import type { QuizQuestion } from "../types-custom";

// Moves the right option of each plain multiple-choice question to a position that varies with its id, so it cannot be
// guessed by position. Assertion and reason questions keep their fixed option order.
export const spreadOptions = (list: QuizQuestion[]): QuizQuestion[] =>
  list.map((q) => {
    if (/^Assertion/.test(q.question)) return q;
    const target = (q.id * 7 + Math.floor(q.id / 4)) % 4;
    const options = q.options.filter((_o, i) => i !== q.correctAnswer);
    options.splice(target, 0, q.options[q.correctAnswer]);
    return { ...q, options, correctAnswer: target };
  });
