import { PHYSICS9_VERY_SHORT, PHYSICS9_SHORT } from "./physics9";

// Motion: the physics9 questions with the marks split shown: 2-mark as two points of 1 mark, 3-mark points adding to 3.

export const MOTION9_VERY_SHORT = PHYSICS9_VERY_SHORT.map((q) => {
  const [first, ...rest] = q.keyPoints;
  return { ...q, keyPoints: [`${first}: 1 mark`, `${rest.join("; ")}: 1 mark`] };
});

export const MOTION9_SHORT = PHYSICS9_SHORT.map((q) => {
  const k = q.keyPoints;
  const points = k.length >= 3 ? [k[0], k[1], k.slice(2).join("; ")].map((p) => `${p}: 1 mark`) : k.length === 2 ? [`${k[0]}: 2 marks`, `${k[1]}: 1 mark`] : [`${k[0]}: 3 marks`];
  return { ...q, keyPoints: points };
});
