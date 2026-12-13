import type { NCERTSolvedQuestion } from "../types-custom";

// Solved textbook questions: Class VIII Science (Curiosity), Chapter 1 "Exploring the Investigative World of Science" (NCERT 2026-27 reprint).
// This chapter has no end-of-chapter exercise. It has the opening "Probe and ponder" questions and the questions asked inside the puri
// investigation, which are answered here. No slash is written in any text.

let n = 0;
const Q = (questionNumber: string, question: string, given: Record<string, string>, formulaUsed: string, derivationSteps: string[], finalAnswer: string, conceptualTip?: string): NCERTSolvedQuestion => ({
  id: ++n, questionNumber, question, given, formulaUsed, derivationSteps, finalAnswer, conceptualTip, grade: "8th",
});

export const INV8_NCERT_SOLVED: NCERTSolvedQuestion[] = [
  // ── Probe and ponder ──
  Q("Probe and ponder (1)", "Why is one side of a puri thinner than the other?",
    { "Observation": "a puri puffs up in hot oil and one side is thinner" }, "Investigate by asking what may change the puffing",
    ["Think of the things that may change the way a puri puffs: the thickness and size of the dough, the flour, the oil temperature and the way of dropping it.", "Plan a fair test that changes one of these things at a time and observe whether the puri puffs, how long it takes and which side is thin.", "The book says that even this everyday observation is not completely understood by scientists, so it is a question to investigate rather than a fact to learn."],
    "It is an open question for investigation: we can test the things that change the puffing, one at a time. Scientists have not completely understood it yet.",
    "This question is used to show how a scientist thinks."),
  Q("Probe and ponder (2)", "Are there more grains of sand on all the beaches and deserts of the world, or more stars in our galaxy?",
    { "Grains of sand": "about 7.5 × 10^{18}", "Stars in the Milky Way": "about 100 to 400 billion, that is about 10^{11}" }, "Compare the two numbers",
    ["The sand grains are about 7.5 × 10^{18}, which is 7.5 billion billion.", "The stars in the Milky Way are about 10^{11}, which is 100 billion.", "10^{18} is 10^{7} times 10^{11}, so the sand is far greater."],
    "There are more grains of sand on the Earth than stars in the Milky Way.",
    "The whole observable universe has about 10^{22} stars, which is more than the sand."),
  Q("Probe and ponder (3)", "Why has nature created such a vast variety of plants and animals?",
    { "Observation": "diversity in shapes of leaves and kinds of insects" }, "Adaptation to habitats over many generations",
    ["Living things live in very different habitats, such as deserts, oceans, forests and mountains.", "Over many generations they adapt to the place where they live, so many kinds arise.", "If conditions change, some kinds can still survive and reproduce, so variety helps life to go on."],
    "Living things adapt to very different habitats over many generations, and this variety helps life survive when conditions change.",
    "The book leaves this as a question to think about."),
  Q("Probe and ponder (4)", "Is there a question that makes you curious about the world? Write it.",
    { "Idea": "any curious question about the world" }, "A question can be the start of an investigation",
    ["Think of something you have noticed, such as why dough rises or why the Moon changes shape.", "Write it as a clear, focused question that can be tested.", "List what can be changed and what can be observed or measured, as in the puri investigation."],
    "Any focused, testable question of your own, for example: does warm water make dough rise faster than cold water?",
    "This is an open question and every learner writes a different one."),
  // ── The puri investigation ──
  Q("In-text (1)", "What are the different things that may change the way a puri puffs up when fried?",
    { "Experiment": "frying puris" }, "Things that can be changed (controlled)",
    ["The thickness of the rolled dough.", "The size of the rolled dough.", "The type of flour, such as atta or maida.", "The temperature of the hot oil, and the way of dropping the dough into the oil: vertically, at an angle or sliding it slowly."],
    "Thickness and size of the dough, type of flour, oil temperature and the way of dropping the dough can all be changed.",
    "Things we can control are called variables."),
  Q("In-text (2)", "What can we observe or measure to see whether these changes made any difference?",
    { "Experiment": "frying puris" }, "Things that can be observed or measured",
    ["Whether the puri puffs up, a yes or no answer.", "The time taken to puff up, measured in seconds.", "Whether a very thick layer of dough still gives a thin side.", "Everything seen and sensed: did the oil splatter, smell or smoke?"],
    "We can observe whether it puffs, measure the time to puff, check the thickness of the sides, and note splatter, smell and smoke.",
    "Some results are yes or no and some are numbers."),
  Q("In-text (3)", "How can you test the effect of boiling hot, hot and not very hot oil on the puri?",
    { "Oil": "boiling hot, hot, not very hot" }, "A fair test: change one thing at a time",
    ["Take three circles of dough of the same thickness and the same flour.", "Drop them into the three oils in the same way.", "Observe each one for puffing and the time taken, and note smell, smoke or splatter."],
    "Use dough circles of the same thickness and drop them in the same way so that only the oil temperature is changed.",
    "Change only one thing at a time and keep the other conditions the same."),
  Q("In-text (4)", "Why should we change only one thing at a time in an experiment?",
    { "Idea": "fair test" }, "A fair test",
    ["If we change many things together, we cannot tell which one made the difference.", "If only the oil temperature is changed, any difference in puffing is due to the oil temperature.", "So the result is clear and can be trusted."],
    "Changing only one thing makes the cause of the result clear, so the test is fair.",
    "A test that changes many things at once is an unfair test."),
  Q("In-text (5)", "What are some new questions you may think of after doing one round of experiments on puris?",
    { "Idea": "new questions" }, "Every result raises new questions",
    ["Do puris puff better when made fresh or from stored dough?", "What happens if a hole is pricked in the puri before frying?", "Other questions follow, and this is how a systematic investigation continues."],
    "Do puris puff better from fresh dough or stored dough? What happens if a hole is pricked in the puri before frying?",
    "A good investigation gives rise to more questions."),
  Q("In-text (6)", "Is the puffing of a puri completely understood by scientists?",
    { "Statement in the chapter": "even this simple observation is not completely understood" }, "Science keeps evolving",
    ["The book says that even the puffing of a puri is not really completely understood by scientists today.", "So science is still evolving: every answer opens new questions."],
    "No. Even the puffing of a puri is not completely understood by scientists today.",
    "This shows that wonder and investigation never stop."),
  Q("In-text (7)", "How does the chapter explain the meaning of the root and the kite?",
    { "Symbols": "root and kite on the pages" }, "Root: foundation of knowledge. Kite: curiosity",
    ["The root, at the bottom of the left-hand pages, stands for the deep, solid foundation of knowledge that keeps us connected to our environment, traditions and heritage.", "The kite, in the top corner of the right-hand pages, stands for curiosity soaring in the sky.", "Together they invite us to stay grounded in real observations while our ideas soar to new horizons."],
    "The root stands for a firm base of knowledge and the kite for curiosity flying high. Investigation works best when both are balanced.",
    "Careful observation and creative thinking go together."),
];
