import { PHYSICS9_COMPETENCY } from "./physics9";

// Motion: the physics9 case studies with marks 1, 1 and 2.

export const MOTION9_COMPETENCY = PHYSICS9_COMPETENCY.map((c) => ({ ...c, subQuestions: c.subQuestions.map((x, i) => ({ ...x, marks: i === 2 ? 2 : 1 })) }));
