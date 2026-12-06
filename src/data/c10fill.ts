import type { QuizQuestion, ShortQuestion, LongQuestion, CompetencyQuestion } from "../types-custom";

// Helpers for the extra Class X questions added to Chemical Reactions, Light and Control and Coordination.
// kit(first, fix) numbers the new questions after the existing ones; fix() is applied to every text (chemistry passes a
// function that turns formula digits into subscripts, the other chapters pass nothing).
// Do not write a slash inside question text: the screens show it as a stacked fraction.

const AR_OPTIONS = ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is NOT the correct explanation of A", "A is true but R is false", "A is false but R is true"];

export const SUB = "₀₁₂₃₄₅₆₇₈₉";
export const subscripts = (s: string): string => s.replace(/([A-Za-z\)])(\d+)/g, (_m, a: string, d: string) => a + d.replace(/\d/g, (x) => SUB[Number(x)]));

export function kit(first: number, fix: (s: string) => string = (s) => s) {
  let n = first - 1;
  return {
    /** a multiple-choice question: the right answer first, then three wrong ones; its position is varied automatically */
    mc: (question: string, correct: string, wrong: [string, string, string], explanation: string): QuizQuestion => {
      n++;
      const pos = (n * 3 + 1) % 4;
      const options = [...wrong];
      options.splice(pos, 0, correct);
      return { id: n, question: fix(question), options: options.map(fix), correctAnswer: pos, explanation: fix(explanation) };
    },
    /** assertion-reason question; `right` is the index of the correct option (0 to 3) */
    ar: (assertion: string, reason: string, right: number, explanation: string): QuizQuestion => {
      n++;
      return { id: n, question: fix(`Assertion (A): ${assertion}\nReason (R): ${reason}`), options: AR_OPTIONS, correctAnswer: right, explanation: fix(explanation) };
    },
    /** a two-mark or three-mark question: the answer and its key points (each point carries its marks) */
    sa: (question: string, answer: string, keyPoints: string[]): ShortQuestion => {
      n++;
      return { id: n, question: fix(question), answer: fix(answer), keyPoints: keyPoints.map(fix) };
    },
    /** a five-mark question: marking scheme lines (adding to 5) and the answer in parts */
    la: (question: string, markingScheme: string[], answerParts: [string, string][]): LongQuestion => {
      n++;
      return { id: n, question: fix(question), markingScheme: markingScheme.map(fix), answerParts: answerParts.map(([part, text]) => ({ part: fix(part), text: fix(text) })) };
    },
    /** a case study: three parts worth 1 + 1 + 2 marks; the first part is multiple choice (right answer first) */
    cs: (caseTitle: string, caseDescription: string, p1: { q: string; correct: string; wrong: [string, string, string]; why: string }, p2: { q: string; a: string; why: string }, p3: { q: string; a: string; why: string }): CompetencyQuestion => {
      n++;
      const pos = (n * 3 + 1) % 4;
      const options = [...p1.wrong];
      options.splice(pos, 0, p1.correct);
      return {
        id: n,
        caseTitle: fix(caseTitle),
        caseDescription: fix(caseDescription),
        subQuestions: [
          { question: fix(p1.q), marks: 1, options: options.map(fix), correctIndex: pos, answer: fix(p1.correct), explanation: fix(p1.why) },
          { question: fix(p2.q), marks: 1, answer: fix(p2.a), explanation: fix(p2.why) },
          { question: fix(p3.q), marks: 2, answer: fix(p3.a), explanation: fix(p3.why) },
        ],
      };
    },
  };
}
