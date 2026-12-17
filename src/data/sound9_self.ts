import { SOUND9_SELF_ASSESSMENT as OLD } from "./sound9_practice";
import { SOUND9_SELF_MORE } from "./sound9_self_more";
import { spreadOptions } from "./optionSpread";
import type { QuizQuestion } from "../types-custom";

// The Sound Waves self assessment of 100 questions (90 multiple-choice and 10 assertion-reason).
// reworded so that no self assessment question repeats one from the bank
const REWORD: Record<string, string> = {
  "Sound is produced by:": "What kind of objects produce sound?",
  "The object that produces sound is called the:": "A vibrating object that gives out sound is known as the:",
  "A microphone changes:": "Which energy change takes place in a microphone?",
  "A sound wave has a time period of 0.02 s. Its frequency is:": "If one oscillation of a sound wave takes 0.02 s, its frequency is:",
};
export const SOUND9_SELF_ASSESSMENT: QuizQuestion[] = spreadOptions([...OLD, ...SOUND9_SELF_MORE].map((q) => ({ ...q, question: REWORD[q.question] ?? q.question })));
