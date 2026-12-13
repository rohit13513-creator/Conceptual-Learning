import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Exploring the Investigative World of Science. Topics 9 to 16: fair test, new questions, curious questions,
// differences, facts, activities and the mind map.

export const INV_B: CTopic[] = [
  {
    id: "inv9", category: "The Puri Investigation", title: "Fair Test", heading: "Change Only One Thing at a Time",
    sub: "How to be sure what caused the result.",
    blocks: [
      { t: "key", title: "Fair test", s: "An experiment in which **only one thing is changed at a time**, while **all other conditions are kept the same**." },
      { t: "p", s: "To study **boiling hot, hot and not very hot** oil, use dough circles of the **same thickness** and drop them **in the same way**. Then any difference in puffing is due to the oil temperature alone." },
      { t: "dia", id: "inv_fair" },
      { t: "note", title: "Keep a record", s: "Keep notes of **everything observed** during the experiment. Did the oil splatter, smell or smoke?" },
      { t: "qa", items: [
        ["Why is a fair test needed?", "If **many things change together**, we cannot tell **which one caused the result**. Changing one thing at a time makes the cause **clear**."],
        ["You want to test the effect of oil temperature on puffing. Which things must stay the same?", "The **flour, thickness and size of the dough** and the **way of dropping** it into the oil."],
      ] },
    ],
  },
  {
    id: "inv10", category: "The Puri Investigation", title: "New Questions", heading: "Every Result Raises More Questions",
    sub: "Systematic investigation never really ends.",
    blocks: [
      { t: "p", s: "After one round of experiments you may think of **more questions**:" },
      { t: "ol", items: [
        "Do puris puff better from **fresh dough** or from **stored dough**?",
        "What happens if a **hole is pricked** in the puri before frying?",
      ] },
      { t: "key", title: "Systematic investigation", s: "Investigating **step by step, in an orderly way**. This is how **all scientific experiments, from the simplest to the most complicated**, are done." },
      { t: "note", title: "A surprise", s: "Even the **puffing of a puri** is **not yet completely understood** by scientists. So whether it is a puri or the shrinking bright part of the Moon after Purnima, let **careful observation** guide you." },
      { t: "qa", items: [
        ["What is systematic investigation?", "Doing an investigation **step by step in an orderly way**."],
        ["Give one new question that follows from the puri investigation.", "Do puris puff better from **fresh dough or stored dough**? Or: what if a **hole is pricked** before frying?"],
      ] },
    ],
  },
  {
    id: "inv11", category: "Curious Questions", title: "Grains of Sand and Stars", heading: "More Sand Grains or More Stars?",
    sub: "Comparing two very large numbers.",
    blocks: [
      { t: "p", s: "All the **beaches and deserts** of the world have about **7.5 × 10^{18}** grains of sand (7.5 billion billion), by rough estimates. The **Milky Way galaxy** has about **100 to 400 billion** (10^{11}) stars." },
      { t: "dia", id: "inv_sand" },
      { t: "table", head: ["Thing counted", "Rough number"], rows: [
        ["Grains of sand on the Earth", "7.5 × 10^{18}"],
        ["Stars in the Milky Way", "about 10^{11}"],
        ["Stars in the whole observable universe", "about 10^{22}"],
      ] },
      { t: "note", title: "The answer", s: "There are **far more grains of sand** on the Earth than stars in the Milky Way. But the stars in the **whole observable universe** (about 10^{22}) **outnumber** the grains of sand." },
      { t: "qa", items: [
        ["Are there more grains of sand on the Earth or stars in the Milky Way?", "**More grains of sand**: about 7.5 × 10^{18} against about 10^{11} stars."],
        ["Does the answer change if we count the whole observable universe?", "Yes. The universe has about **10^{22} stars**, which is **more than the grains of sand**."],
      ] },
    ],
  },
  {
    id: "inv12", category: "Curious Questions", title: "Diversity of Living Things", heading: "Why Has Nature Made So Many Kinds?",
    sub: "Adapting to habitats, and surviving change.",
    blocks: [
      { t: "key", title: "Diversity", s: "The **huge variety of living beings** on the Earth." },
      { t: "p", s: "Nature has a vast variety of plants and animals because living things **adapt to very different habitats** (deserts, oceans, forests, mountains) over **many generations**." },
      { t: "p", s: "**Variety helps life survive:** if conditions change, some kinds of organisms can **still survive and reproduce**." },
      { t: "qa", items: [
        ["Why does nature have such a vast variety of living things?", "Living things **adapt to very different habitats** over many generations."],
        ["How does variety help life survive?", "If conditions change, **some kinds can still survive and reproduce**."],
      ] },
    ],
  },
  {
    id: "inv13", category: "Quick Revision", title: "Important Differences", heading: "Pairs That Are Easy to Mix Up",
    sub: "Learn each pair side by side.",
    blocks: [
      { t: "h", s: "Changed things and measured things" },
      { t: "table", head: ["Things that are changed", "Things that are measured"], rows: [
        ["Chosen by the investigator", "Observed as the result"],
        ["Example: temperature of oil", "Example: puffing of the puri"],
      ] },
      { t: "h", s: "Fair test and unfair test" },
      { t: "table", head: ["Fair test", "Unfair test"], rows: [
        ["Only one thing is changed at a time", "Many things are changed together"],
        ["The cause of the result is clear", "The cause of the result is not clear"],
      ] },
    ],
  },
  {
    id: "inv14", category: "Quick Revision", title: "Important Facts", heading: "Facts to Remember",
    sub: "Five lines for the night before a test.",
    blocks: [
      { t: "ul", items: [
        "Science is a **journey of curiosity, questions, observation and testing**.",
        "In a **fair test**, only **one thing is changed** while all others are kept the same.",
        "Puris puff up best in **very hot oil**; the **oil temperature** is the thing changed and the **puffing** is the thing observed.",
        "Every answer in science leads to **new questions**.",
        "There are far **more grains of sand** on the Earth than stars in the Milky Way, but the **whole observable universe** may have more stars than grains of sand.",
      ] },
    ],
  },
  {
    id: "inv15", category: "Activities", title: "Activities", heading: "Two Activities",
    sub: "Aim, steps, observation and conclusion.",
    blocks: [
      { t: "act", title: "Activity 1: Investigating a puffing puri (under adult supervision)",
        steps: ["Roll dough circles of the **same flour, size and thickness**.", "Heat oil to three levels: **not very hot, hot and boiling hot**.", "Slide one circle into each, **the same way**. Check whether it puffs, the time taken, and any splatter, smell or smoke."],
        see: ["The puri puffs up **quickly in hot oil** and **slowly or not at all** in oil that is not hot enough."],
        why: ["Oil temperature affects puffing. **Changing one thing at a time makes a fair test.**"] },
      { t: "act", title: "Activity 2: A question of my own",
        steps: ["Write down a **question about the world** that arouses your curiosity.", "List **what can be changed** and **what can be observed or measured**.", "Plan a **fair test**, changing only one thing, and **record observations**."],
        see: ["The results **answer the question partly** and **raise new questions**."],
        why: ["**Every question can be a starting point** for scientific investigation."] },
    ],
  },
  {
    id: "inv16", category: "Quick Revision", title: "Mind Map and Quick Revision", heading: "The Whole Chapter on One Page",
    sub: "Read this once the night before a test.",
    blocks: [
      { t: "mindmap" },
      { t: "table", head: ["Idea", "In simple words"], rows: [
        ["Science", "A way of finding out about the world by asking questions, observing and testing"],
        ["Three stages", "Wonder, evolution and investigation"],
        ["Investigation steps", "Ask, design, observe and measure, explain, ask new questions"],
        ["Root and kite", "Root: firm base of knowledge. Kite: curiosity flying high"],
        ["Variable", "Something that can be changed in an experiment"],
        ["Fair test", "Only one thing changed, all others the same"],
        ["Sand and stars", "Sand 7.5 × 10^{18}; Milky Way 10^{11} stars; universe 10^{22} stars"],
        ["Earth", "Right distance from the Sun; atmosphere gives oxygen and blocks harmful rays"],
      ] },
    ],
  },
];
