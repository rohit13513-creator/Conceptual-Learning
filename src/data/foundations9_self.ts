import { FOUNDATIONS9_SELF_ASSESSMENT as OLD } from "./foundations9_practice";
import { mc } from "./atom9Util";
import { spreadOptions } from "./optionSpread";
import type { QuizQuestion } from "../types-custom";

// The first chapter's self assessment: the earlier 80 questions and 20 more. 90 multiple-choice and 10 assertion-reason.

const MORE: QuizQuestion[] = [
  mc("Secondary science asks not only what is known but also:", "how it is known", ["who is the richest scientist", "how to memorise it", "which book is thickest"], "It looks at how knowledge is built."),
  mc("In the textbook, the magnifying glass stands for:", "careful observation", ["direction", "speed", "a unit of length"], "It reminds us to notice patterns."),
  mc("In the textbook, the compass stands for:", "choosing a direction and the right questions", ["careful observation", "drawing circles", "measuring mass"], "Exploration needs direction."),
  mc("A detail deliberately ignored to make a model workable is:", "an assumption", ["a law", "a unit", "a result"], "Assumptions keep the model simple."),
  mc("Which detail can be ignored in a simple model of a six in cricket?", "the colour of the ball", ["the speed of the hit", "the direction of the hit", "the mass of the ball"], "Colour does not affect the path."),
  mc("The speed of light is denoted by c from a Latin word meaning:", "speed", ["light", "colour", "constant temperature"], "The word is celeritas."),
  mc("The symbol usually used for force is:", "F", ["f", "v", "I"], "Force is written F."),
  mc("A statement of a regular pattern observed in nature is:", "a law", ["a guess", "a model", "a unit"], "A law describes the pattern."),
  mc("An explanation of why a pattern occurs, based on evidence, is:", "a theory", ["a law", "a unit", "an estimate"], "A theory explains."),
  mc("The jerk felt when a bus stops suddenly is explained by:", "Newton’s laws of motion", ["the atomic theory", "an eclipse", "scientific notation"], "Laws of motion describe it."),
  mc("A prediction differs from a guess because it is:", "based on evidence and can be tested", ["always correct", "made quickly", "made by an elder"], "It can be checked."),
  mc("A passenger aircraft ran short of fuel because:", "units were mixed up", ["the engine was new", "the flight was at night", "the fuel froze"], "Pounds were used in place of kilograms."),
  mc("About how many minutes are there in a day?", "1440", ["144", "3600", "86400"], "60 × 24 = 1440."),
  mc("A rough estimate of the air a person breathes in a day is:", "10000 litres", ["10 litres", "100 litres", "10 million litres"], "About 20000 breaths of 0.5 litre."),
  mc("A theory that fails a new, precise test should be:", "examined and revised on the evidence", ["kept because it is famous", "rejected on opinion", "hidden"], "Ideas change on evidence."),
  mc("Which branches of science help to explain a pressure cooker?", "physics, chemistry and biology", ["only physics", "only biology", "none"], "Pressure, cooking changes and microbes."),
  mc("Convert 36 km h⁻¹ into m s⁻¹:", "10 m s⁻¹", ["36 m s⁻¹", "100 m s⁻¹", "3.6 m s⁻¹"], "36 × ⟦5¦18⟧ = 10."),
  mc("The SI base unit of amount of substance is the:", "mole", ["kilogram", "candela", "kelvin"], "Its symbol is mol."),
  mc("The prefix milli means:", "10⁻³", ["10³", "10⁻⁶", "10⁶"], "One thousandth."),
  mc("A food claim about an eclipse is best checked by:", "asking what physical change actually happens", ["asking how old the claim is", "counting who believes it", "waiting for the next eclipse without testing"], "Test it with evidence."),
];
// reworded so that no self assessment question repeats one from the bank
const REWORD: Record<string, string> = {
  "A law in science usually describes:": "What does a scientific law generally tell us?",
  "A principle in science is best described as:": "Which of these best describes a scientific principle?",
  "Besides physics, chemistry, biology and earth science, science also naturally connects with:": "Apart from its own branches, science is closely linked with:",
  "Science is best described as:": "Which statement describes science most suitably?",
};
export const FOUNDATIONS9_SELF_ASSESSMENT: QuizQuestion[] = spreadOptions([...OLD.map((q) => ({ ...q, question: REWORD[q.question] ?? q.question })), ...MORE.map((q, i) => ({ ...q, id: OLD.length + i + 1 }))]);
