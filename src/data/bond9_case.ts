import type { CompetencyQuestion } from "../types-custom";
import { u } from "./atom9Util";

// Class IX Chemistry, Atomic Foundations of Matter: 20 competency-based case studies of the CBSE pattern. A paragraph (or table) is
// followed by three questions of 1, 1 and 2 marks, so each case study carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question: u(question), marks, answer: u(answer), explanation: explanation ? u(explanation) : undefined });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle: u(caseTitle), caseDescription: u(caseDescription), subQuestions, diagram,
});

export const BOND9_COMPETENCY: CompetencyQuestion[] = [
  C("Four samples on the table", "A teacher keeps copper wire, sulfur powder, a silicon piece and common salt on the table and asks the class to sort them.",
    [q("Which sample is a compound?", "Common salt (sodium chloride).", 1), q("Which sample is a metalloid?", "Silicon.", 1), q("How would you tell copper from sulfur by two physical properties?", "Copper is shiny and conducts electricity; sulfur is dull and does not conduct.", 2)]),
  C("The torn paper and the salt water", "Ravi weighs a sheet of paper, tears it into many pieces and weighs all of them. He then weighs water and salt, dissolves the salt and weighs again.",
    [q("What kind of changes are these?", "Physical changes.", 1), q("How do the readings compare before and after?", "They are the same in both cases.", 1), q("What would happen to the reading if one small piece of paper fell off the balance? Does the law fail?", "The reading would be less. The law does not fail, because that mass was simply not weighed.", 2)]),
  C("The fizzing flask", "Meena adds baking soda to lemon juice in an open flask kept on a balance. The mixture fizzes and the reading falls from 125.0 g to 124.2 g.",
    [q("Which gas is given out?", "Carbon dioxide.", 1), q("What mass of gas left the flask?", "125.0 − 124.2 = 0.8 g.", 1), q("Suggest a change in the experiment so that the reading does not fall, and explain.", "Tie a balloon holding the baking soda over the mouth of the flask; the gas is trapped, so all products are weighed.", 2)]),
  C("A white solid appears", "10 mL of sodium sulfate solution and 10 mL of barium chloride solution are weighed in two flasks. They are mixed and a white solid appears. The total reading is 152.4 g before mixing.",
    [q("Name the white solid.", "Barium sulfate.", 1), q("What is the total reading after mixing?", "152.4 g.", 1), q("Why is it safe to do this reaction in an open flask?", "No gas is formed, so nothing escapes and the mass stays the same.", 2)]),
  C("The burning candle", "A candle weighing 20 g is lit in an open room. After some time it weighs 12 g, and a student says that 8 g of matter has been destroyed.",
    [q("Name two substances formed when wax burns.", "Carbon dioxide and water vapour.", 1), q("Where did the lost mass go?", "Into the gases that mixed with the air.", 1), q("Is the student right? Which law should the student use, and how could it be checked?", "No. Mass is conserved; burning the candle in a closed vessel with air would show no change in total mass.", 2)]),
  C("Water from three places", "Pure water was obtained from a river, a well and melted snow. Each sample of 36 g was decomposed.",
    [q("What mass of hydrogen comes from each sample?", "4 g.", 1), q("What mass of oxygen comes from each sample?", "32 g.", 1), q("State the law shown and explain why the source does not matter.", "Law of constant proportions: water is one compound, with hydrogen and oxygen always in the ratio 1 : 8 by mass.", 2)]),
  C("Magnesium ribbon", "A student burns magnesium ribbon in a crucible. The table shows: trial 1, magnesium 1.2 g, oxide 2.0 g; trial 2, magnesium 2.4 g, oxide 4.0 g.",
    [q("How much oxygen was used in trial 1?", "2.0 − 1.2 = 0.8 g.", 1), q("Find the ratio of magnesium to oxygen by mass.", "1.2 : 0.8 = 3 : 2.", 1), q("Do the two trials support the law of constant proportions? Show why.", "Yes. In trial 2 oxygen is 1.6 g and 2.4 : 1.6 = 3 : 2, the same ratio.", 2)]),
  C("Too much oxygen", "In a closed vessel, 3 g of carbon is burnt with 10 g of oxygen. Carbon dioxide has C : O = 3 : 8 by mass.",
    [q("Which reactant is left over?", "Oxygen.", 1), q("What mass of carbon dioxide forms?", "3 + 8 = 11 g.", 1), q("Find the mass left over and check conservation of mass.", "Oxygen left = 10 − 8 = 2 g. 11 g + 2 g = 13 g = 3 g + 10 g.", 2)]),
  C("Dalton in the classroom", "A class builds models with coloured beads. Each colour stands for one kind of atom. To show a reaction, they only rearrange the beads and never add or remove any.",
    [q("Which postulate is shown by not adding or removing beads?", "Atoms are neither created nor destroyed in a chemical reaction.", 1), q("Which law does this explain?", "Conservation of mass.", 1), q("Name two things that beads of one colour should share, and one later discovery that changes this.", "Same mass and chemical properties; isotopes show that atoms of one element can differ in mass.", 2)]),
  C("Sharing to be stable", "Atoms X and Y each have seven valence electrons. Atom Z has two shells, with one electron in the first shell and no more electrons.",
    [q("How many electrons does X need to become stable?", "One.", 1), q("What kind of bond forms between X and Y?", "A single covalent bond.", 1), q("Is the description of Z possible? Explain.", "No. The K shell must hold two electrons before the next shell is filled.", 2, "A second shell cannot start while the K shell has only one electron.")]),
  C("The gases of air", "Air is mostly nitrogen and oxygen. Nitrogen is far less reactive than oxygen.",
    [q("How many shared pairs are there in N2?", "Three.", 1), q("How many shared pairs are there in O2?", "Two.", 1), q("Use the bonds to explain why nitrogen reacts less easily.", "The triple bond holds the nitrogen atoms more strongly than the double bond holds the oxygen atoms, so it is harder to break.", 2)]),
  C("A fuel in the kitchen", "The gas used in many homes and vehicles contains methane, CH4.",
    [q("What kind of compound is methane?", "A covalent compound.", 1), q("How many electrons are shared in one molecule?", "8.", 1), q("Describe how carbon and hydrogen each become stable.", "Carbon gets 8 electrons by sharing four pairs; each hydrogen gets 2 by sharing one pair.", 2)]),
  C("Reading labels", "A chemist finds bottles labelled SO2, SO3, N2O5 and PCl3.",
    [q("Name SO2.", "Sulfur dioxide.", 1), q("Name N2O5.", "Dinitrogen pentoxide.", 1), q("Why do SO2 and SO3 need prefixes while sodium chloride does not?", "Two non-metals can combine in more than one ratio, so the number of atoms must be shown; the formula of an ionic compound follows from the charges.", 2)]),
  C("Salt in the sea", "Common salt is obtained from sea water. In its crystals the ions are arranged in a repeating pattern.",
    [q("Which ion in the salt is positive?", "The sodium ion, Na^{+}.", 1), q("How many chloride ions surround each sodium ion?", "Six.", 1), q("Why do we speak of the formula unit mass of salt, and what is its value (Na = 23 u, Cl = 35.5 u)?", "Salt has no separate molecules; the formula unit mass is 23 + 35.5 = 58.5 u.", 2)]),
  C("Two white powders", "Two white solids P and Q are tested. P dissolves in water and the solution lights a bulb. Q dissolves in water but the bulb does not light.",
    [q("Which solid is ionic?", "P.", 1), q("Which of the two could be sugar?", "Q.", 1), q("Explain the difference in the bulb.", "P gives ions that can move and carry current; Q dissolves as neutral molecules.", 2)]),
  C("Testing conductivity", "The set-up in the figure is used. Solid copper sulfate is tested first and then its solution in water.",
    [q("Does the bulb glow with the dry solid?", "No.", 1), q("Does the bulb glow with the solution?", "Yes.", 1), q("Give the reason for both observations.", "In the solid the ions are fixed; in water they are free to move.", 2)], "mf_conduct"),
  C("Cleaning the machine", "A mechanic cleans grease from parts using petrol, not water. A stain of common salt on the same bench is washed away with water.",
    [q("Is grease likely to be made of ionic or covalent compounds?", "Covalent.", 1), q("Why does water remove the salt?", "Salt is ionic and dissolves in water.", 1), q("State the safety care needed with petrol and the reason.", "Keep it away from flames, because it catches fire easily.", 2)]),
  C("Bones and shells", "Chalk, marble and egg shells are mainly calcium carbonate.",
    [q("Write the formula of calcium carbonate.", "CaCO3.", 1), q("Name the polyatomic ion in it.", "The carbonate ion, CO3^{2−}.", 1), q("Find its formula unit mass and the percentage of calcium (Ca = 40, C = 12, O = 16).", "100 u; calcium 40%.", 2)]),
  C("A fertiliser bag", "A farmer compares ammonium nitrate, NH4NO3, with ammonium sulfate, (NH4)2SO4. (H = 1, N = 14, O = 16, S = 32)",
    [q("Find the formula unit mass of ammonium nitrate.", "80 u.", 1), q("Find the formula unit mass of ammonium sulfate.", "132 u.", 1), q("Which has the greater percentage of nitrogen? Show the working.", "Ammonium nitrate: ⟦28¦80⟧ × 100 = 35%, while ammonium sulfate has ⟦28¦132⟧ × 100 ≈ 21.2%.", 2)]),
  C("The unknown metal", "A metal M forms an oxide with the formula M2O3. M has three electrons in its third shell.",
    [q("What is the valency of M?", "3.", 1), q("Write the formula of its chloride.", "MCl3.", 1), q("Identify M and write how it forms its ion.", "M is aluminium (2, 8, 3); it loses three electrons to form M^{3+}.", 2)]),
];
