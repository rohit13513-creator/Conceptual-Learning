import type { CTopic } from "./carbonNotesTypes";

// Class IX Science, Exploration: Entering the World of Secondary Science (NCERT Exploration, Chapter 1).
// Topics 1 to 6: science as exploration, models, the language of science, units, laws and predictions.

export const FOUNDATIONS_A: CTopic[] = [
  {
    id: "fs1", category: "Exploration", title: "Science as Exploration", heading: "Not Only What, but How",
    sub: "How scientific knowledge is built.",
    blocks: [
      { t: "p", s: "Secondary science asks not only **what** is known but also **how** it is known." },
      { t: "dia", id: "foundations_flow" },
      { t: "ul", items: ["Observations lead to measurements.", "Patterns are expressed using symbols and equations.", "Models are built to represent complex systems.", "Ideas are tested, often revised and sometimes discarded."] },
      { t: "table", head: ["Symbol framing the page numbers", "What it stands for"], rows: [["Magnifying glass", "Careful observation: noticing patterns and details that might be missed"], ["Compass", "Direction: choosing models, asking the right questions and knowing the limits of ideas"]] },
      { t: "p", s: "Exploration in science is not aimless wandering. It is making sense of the world with care and purpose." },
    ],
  },
  {
    id: "fs2", category: "Models", title: "Models in Science", heading: "Keeping Only What Matters",
    sub: "Models and assumptions.",
    blocks: [
      { t: "ul", items: ["**Model:** a simplified way of looking at a real system that keeps only what is most important for a given question.", "**Assumption:** a detail deliberately ignored or simplified to make a model workable."] },
      { t: "dia", id: "foundations_model" },
      { t: "table", head: ["Branch", "A model used"], rows: [["Physics", "A moving car shown as a single point"], ["Chemistry", "Atoms and molecules drawn as spheres and bonds"], ["Biology", "Cells shown as diagrams with key parts highlighted"], ["Earth science", "The Earth treated as a smooth sphere of layers"]] },
      { t: "p", s: "Air resistance is left out to study gravity on a falling object. Single cells are left out to study the heart as a pump. Such choices are not mistakes; they are made on purpose." },
      { t: "ex", title: "Example 1", q: "A cricket ball is hit for a six. Which details should a simple model keep and which can it ignore?", steps: ["The question is: will the ball cross the boundary without touching the ground?", "Keep: mass of the ball, speed and direction of the hit", "Ignore: brand of the bat, colour of the ball, grass on the field", "Small effects, ignored at first: air resistance, spin and the seam"], ans: "Keep what changes the answer and ignore the rest." },
      { t: "note", title: "Meghnad Saha and the stars", s: "The Indian physicist **Meghnad Saha** did not model every atom or movement inside a star. He treated the matter as a hot gas and looked only at temperature, pressure and how atoms form ions. This showed that the colour of a star is closely linked to its temperature." },
    ],
  },
  {
    id: "fs3", category: "Language", title: "The Language of Science", heading: "Words, Symbols and Equations",
    sub: "Why science needs a shared language.",
    blocks: [
      { t: "ul", items: ["**Scientific term:** a word with a precise meaning in science, such as force, work, cell or reaction.", "**Equation:** a compact statement of how certain quantities are related."] },
      { t: "p", s: "A shared language lets scientists across the world say what they mean clearly and compare their results. Terms, symbols and units are agreed internationally." },
      { t: "table", head: ["Quantity", "Symbol"], rows: [["Mass", "m"], ["Velocity", "v"], ["Force", "F"], ["Electric current", "I"], ["Speed of light", "c"]] },
      { t: "p", s: "The symbol c comes from the Latin word **celeritas**, meaning speed. The speed of light is fixed at exactly 299792458 m s^{−1}." },
      { t: "h", s: "Using mathematics well" },
      { t: "ol", items: ["Understand the situation first.", "Identify the quantities that matter.", "Use mathematical relationships to reason carefully about them."] },
      { t: "p", s: "Mathematics tells where a moving object will be later, how fast a chemical reaction goes, how a population grows and how energy changes in a system." },
    ],
  },
  {
    id: "fs4", category: "Units", title: "Standard Units", heading: "The Same Everywhere",
    sub: "Why a kilogram means the same in every market.",
    blocks: [
      { t: "ul", items: ["**Standard (SI) unit:** a unit fixed by international agreement."] },
      { t: "p", s: "A kilogram of rice is the same amount in every market, scientific results can be compared across the world, and trade stays fair." },
      { t: "note", title: "The aircraft that ran out of fuel", s: "A passenger flight needed 22300 kg of fuel, but the ground crew used the density of fuel in pounds per litre instead of kilograms per litre. The aircraft was about 15000 litres short and had to glide to an emergency landing. No one was hurt." },
    ],
  },
  {
    id: "fs5", category: "Laws and theories", title: "Laws, Theories and Principles", heading: "Three Words, Three Meanings",
    sub: "A theory is not a guess.",
    blocks: [
      { t: "ul", items: ["**Law:** a statement of a regular pattern observed in nature, in words or as a mathematical relation.", "**Theory:** an explanation of why a pattern occurs, based on evidence gathered over time.", "**Principle:** a broad idea that helps to make sense of a situation."] },
      { t: "table", head: ["Term", "Example"], rows: [["Law", "Newton’s laws of motion explain the jerk when a bus stops suddenly"], ["Theory", "The atomic theory explains how molecules are formed"], ["Principle", "Conservation of energy applies when we climb stairs"]] },
      { t: "p", s: "A scientific theory is based on careful testing, and it stays open to improvement when new evidence appears." },
    ],
  },
  {
    id: "fs6", category: "Prediction", title: "Prediction in Science", heading: "Reasoned Expectations",
    sub: "Predicting, checking and correcting.",
    blocks: [
      { t: "ul", items: ["**Scientific prediction:** an expectation of what will happen under new conditions, based on evidence and careful thinking."] },
      { t: "p", s: "Ideas of motion tell how far a kicked football will travel. Chemistry tells how much carbon dioxide a reaction will give. Biology tells how breathing changes while running." },
      { t: "p", s: "If a prediction matches observation, confidence in the science grows. If it does not, scientists re-examine their assumptions, models or measurements." },
      { t: "ex", title: "Example 2", q: "Varsha says it will rain this afternoon because the clouds look dark. What questions would make this prediction testable?", steps: ["Ask about measurable evidence and past patterns, not yes or no questions", "What was the sky like the last time it rained?", "What is the humidity today? Was it above 80% the last time it rained?", "What are the wind speed and direction, and is the temperature falling?"], ans: "Questions about measured data turn a guess into a prediction." },
      { t: "note", title: "Why weather forecasts go wrong", s: "Weather depends on temperature, pressure, humidity and wind. Tiny differences grow with time, so forecasts are reliable for hours or a few days but less certain further ahead." },
    ],
  },
];
