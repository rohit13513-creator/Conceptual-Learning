import type { CTopic } from "./carbonNotesTypes";

// Class IX Science, Exploration. Topics 7 onwards: limits of ideas, estimation, branches of science, differences,
// facts, activities, competition corner and the mind map.

export const FOUNDATIONS_B: CTopic[] = [
  {
    id: "fs7", category: "Limits", title: "Limits and Viral Claims", heading: "Open to Correction",
    sub: "Testing a claim about eclipses.",
    blocks: [
      { t: "ul", items: ["Even successful theories may fail under new conditions or more precise measurements.", "Ideas are rejected only on evidence, not on opinion or belief.", "No scientific theory is final or beyond question.", "Being open to correction by nature is the greatest strength of science."] },
      { t: "h", s: "Checking a viral claim" },
      { t: "p", s: "The claim: food should not be eaten during an eclipse because it becomes harmful." },
      { t: "dia", id: "foundations_eclipse" },
      { t: "ul", items: ["An eclipse is a play of shadows. What physical change actually happens?", "Does the temperature change much?", "Does food spoil when it is kept in a shadow?"] },
      { t: "p", s: "No physical, chemical or biological mechanism supports the claim." },
    ],
  },
  {
    id: "fs8", category: "Estimation", title: "Estimation", heading: "Is the Answer Reasonable?",
    sub: "Breaths in a day and rice for a month.",
    blocks: [
      { t: "ul", items: ["**Estimation:** finding a rough but reasonable value to judge whether an answer makes sense."] },
      { t: "ol", items: ["Understand the situation.", "Identify the quantities that matter.", "Make a rough estimate and check whether the answer is reasonable."] },
      { t: "p", s: "Estimation builds intuition and confidence and helps to catch errors." },
      { t: "ex", title: "Example 3", q: "Estimate how many litres of air a person breathes in one day.", steps: ["At rest: 12 to 15 breaths a minute; a day has 60 × 24 = 1440 minutes", "Breaths in a day ≈ 20000", "4 to 5 breaths fill a 2 litre balloon, so one breath ≈ 0.5 litre", "Air breathed ≈ 20000 × 0.5"], ans: "About 10000 litres a day. Filling 3 balloons a minute gives 8640 litres, which is close." },
      { t: "ex", title: "Example 4", q: "Estimate the rice needed for a family of four for a month, if all calories come from rice.", steps: ["An adult needs about 2000 to 2500 kcal a day; 100 g of uncooked rice gives about 350 kcal", "One adult needs about 600 to 700 g a day", "Family of four: about 2.5 kg a day"], ans: "About 75 kg a month. 100 g is clearly too little and a few tonnes far too much." },
    ],
  },
  {
    id: "fs9", category: "Branches", title: "Branches of Science Work Together", heading: "Nature Has No Boundaries",
    sub: "One face mask, four subjects.",
    blocks: [
      { t: "p", s: "Physics, chemistry, biology and earth science are divisions that only help to organise knowledge." },
      { t: "p", s: "Climate change, new medicines and sustainable technologies need several branches together." },
      { t: "dia", id: "foundations_mask" },
      { t: "p", s: "Science is a human activity shaped by curiosity, creativity, collaboration and careful questioning, built over time by people across cultures. Scientific thinking helps us to understand technology and judge information, whatever career we choose." },
    ],
  },
  {
    id: "fs10", category: "Differences", title: "Important Differences", heading: "Side by Side",
    sub: "Pairs that are often confused.",
    blocks: [
      { t: "table", head: ["Law", "Theory", "Principle"], rows: [["Describes a regular pattern", "Explains why the pattern occurs", "A broad idea applied to situations"], ["Newton’s laws of motion", "Atomic theory", "Conservation of energy"]] },
      { t: "table", head: ["Scientific prediction", "Guess"], rows: [["Based on evidence and reasoning", "Based on feeling"], ["Can be tested and checked", "Usually not testable"], ["Is corrected when wrong", "Nothing is learnt when wrong"]] },
      { t: "table", head: ["Model", "Real system"], rows: [["Keeps only the important features", "Full of complex details"], ["Simple enough to answer a question", "Hard to study completely"], ["The car as a point", "A moving car"]] },
      { t: "table", head: ["Approximate value", "Exact value"], rows: [["Enough to judge if an answer is reasonable", "Needed where small errors matter"], ["Air breathed in a day", "Medicine dose, aircraft fuel"]] },
    ],
  },
  {
    id: "fs11", category: "Important facts", title: "Important Facts", heading: "Points That Get Asked",
    sub: "Facts drawn from the textbook questions.",
    blocks: [
      { t: "ul", items: ["A prediction based on evidence and past patterns is scientific; one based only on feeling is guesswork.", "Measured data, past patterns and checking the result afterwards improve a prediction.", "An estimate is enough for the time to walk to school; medicine doses and aircraft fuel need exact values.", "A pressure cooker uses physics (pressure and boiling point), chemistry (changes in food) and biology (killing of microbes).", "A traffic jam near a school links physics, mathematics and earth science (air pollution).", "In a simple model of cycling home, keep distance and average speed; ignore the colour of the bicycle.", "A theory can change when new evidence appears; this makes science reliable, not weak."] },
    ],
  },
  {
    id: "fs12", category: "Activities", title: "Activities", heading: "Try and See",
    sub: "Modelling, testing and connecting.",
    blocks: [
      { t: "act", title: "Activity 1: modelling the ride home", steps: ["List every detail of a bicycle ride from school to home.", "Mark the details that affect the time and those that do not."], see: ["Distance, average speed and waiting at signals matter; the colour of the bicycle and clothes do not."], why: ["Leaving out unimportant details keeps the model simple and still gives a useful answer."] },
      { t: "act", title: "Activity 2: testing a prediction", steps: ["For a week, record the sky, temperature, humidity and rain each afternoon.", "Compare rainy and dry days."], see: ["Rainy days usually show higher humidity and a fall in temperature before the rain."], why: ["Measured evidence and past patterns turn a guess into a scientific prediction."] },
      { t: "act", title: "Activity 3: connecting the branches", steps: ["Choose an object such as a pressure cooker, or a problem such as a traffic jam.", "Sketch it and list ideas from each branch of science."], see: ["Every real object or problem needs ideas from more than one branch."], why: ["The branches only organise knowledge; nature has no boundaries."] },
    ],
  },
  {
    id: "fs13", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "SI units, prefixes and quick calculations.",
    blocks: [
      { t: "table", head: ["Quantity", "SI base unit", "Symbol"], rows: [["Length", "metre", "m"], ["Mass", "kilogram", "kg"], ["Time", "second", "s"], ["Electric current", "ampere", "A"], ["Temperature", "kelvin", "K"], ["Amount of substance", "mole", "mol"], ["Luminous intensity", "candela", "cd"]] },
      { t: "table", head: ["Prefix", "Symbol", "Value"], rows: [["kilo", "k", "10^{3}"], ["mega", "M", "10^{6}"], ["centi", "c", "10^{−2}"], ["milli", "m", "10^{−3}"], ["micro", "μ", "10^{−6}"], ["nano", "n", "10^{−9}"]] },
      { t: "ex", title: "Example 5", q: "Convert 72 km h^{−1} into m s^{−1}.", steps: ["1 km h^{−1} = ⟦1000¦3600⟧ m s^{−1} = ⟦5¦18⟧ m s^{−1}", "72 × ⟦5¦18⟧"], ans: "20 m s^{−1}" },
      { t: "ex", title: "Example 6", q: "Light travels at 3 × 10^{8} m s^{−1}. How long does it take from the Sun to the Earth, 1.5 × 10^{11} m away?", steps: ["time = ⟦distance¦speed⟧ = ⟦1.5 × 10^{11}¦3 × 10^{8}⟧"], ans: "500 s, about 8.3 minutes" },
      { t: "ex", title: "Example 7", q: "Estimate the number of heartbeats in a year at 72 beats a minute.", steps: ["Minutes in a year = 60 × 24 × 365 = 525600", "72 × 525600"], ans: "About 3.8 × 10^{7} beats" },
      { t: "ex", title: "Example 8", q: "1 pound is about 0.45 kg. A crew takes the density of fuel as 1.77 kg per litre when it is really 1.77 pounds per litre. What is the true value?", steps: ["1.77 × 0.45"], ans: "About 0.8 kg per litre, so the mass is overestimated by more than two times and only about half the fuel is loaded." },
      { t: "ex", title: "Example 9", q: "Light travels 3 × 10^{8} m in 1 s. How far does it travel in 1 minute?", steps: ["distance = speed × time = 3 × 10^{8} × 60"], ans: "1.8 × 10^{10} m" },
      { t: "ex", title: "Example 10", q: "A pencil is measured three times as 14.2 cm, 14.4 cm and 14.3 cm. Find the average length.", steps: ["average = ⟦14.2 + 14.4 + 14.3¦3⟧"], ans: "14.3 cm" },
    ],
  },
  {
    id: "fs13b", category: "Competition", title: "Competition Corner: Testing Ideas", heading: "Beyond the Textbook",
    sub: "Words used in olympiad and scholarship questions.",
    blocks: [
      { t: "ul", items: ["**Hypothesis:** a suggested explanation that can be tested.", "**Control group:** the group in an experiment that does not receive the change being tested.", "**Independent variable:** the quantity the experimenter changes.", "**Dependent variable:** the quantity measured as the result.", "**Accuracy:** how close a measurement is to the true value.", "**Precision:** how close repeated readings are to one another."] },
      { t: "p", s: "The usual steps are: observe, ask a question, make a hypothesis, experiment, analyse the results and draw a conclusion. With more fertiliser on some plants, the amount of fertiliser is the independent variable and the plant height is the dependent variable." },
      { t: "ul", items: ["**Peer review:** checking of scientific work by other experts before it is accepted.", "**Falsifiability:** the property of an idea that some possible observation could prove it wrong.", "**Occam’s razor:** the rule of preferring the simplest explanation that fits all the evidence.", "**Paradigm shift:** a major change in the basic way scientists understand something.", "**Correlation:** two things changing together."] },
      { t: "p", s: "Correlation does not prove that one causes the other: ice cream sales and drowning both rise in summer because of the hot weather. A result is trusted more when others can repeat it." },
      { t: "h", s: "Big and small numbers" },
      { t: "ul", items: ["**Scientific notation:** writing a number as a value from 1 up to 10 multiplied by a power of ten.", "**Order of magnitude:** the power of ten nearest to the size of a number."] },
      { t: "p", s: "45000000 = 4.5 × 10^{7} and 0.00032 = 3.2 × 10^{−4}. Order of magnitude helps to compare sizes quickly. Dimensional analysis checks that the units on both sides of an equation match." },
    ],
  },
  {
    id: "fs14", category: "Revision", title: "Mind Map and Quick Check", heading: "The Chapter at a Glance",
    sub: "One picture of the whole chapter, then a few quick questions.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["What is a model?", "A simplified way of looking at a real system that keeps only what matters for the question."], ["How does a theory differ from a law?", "A law describes a pattern; a theory explains why it occurs."], ["Why do we use SI units?", "So that a measurement means the same everywhere."], ["When is an estimate useful?", "To check whether an answer is reasonable."]] },
    ],
  },
];
