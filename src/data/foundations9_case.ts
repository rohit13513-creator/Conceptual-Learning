import { FOUNDATIONS9_COMPETENCY as CASES } from "./foundations9_long";

// Exploration: the case studies with their marks shown (four parts carry 1 mark each, three parts carry 1, 1 and 2).
export const FOUNDATIONS9_COMPETENCY = CASES.map((c) => ({ ...c, subQuestions: c.subQuestions.map((x, i) => ({ ...x, marks: c.subQuestions.length === 3 && i === 2 ? 2 : 1 })) }));
