import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./atom9Util";

// Class IX Chemistry, Atomic Foundations of Matter: self assessment of 80 questions in 50 minutes, 20 of them assertion-reason.
// All are different from the multiple-choice question bank. A diagram is attached only where it does not give the answer away.

const S: QuizQuestion[] = [
  // ── elements and compounds ──
  mc("Which is true of an element?", "It cannot be broken into simpler substances chemically", ["It always conducts electricity", "It has two kinds of atoms", "It can be separated by filtration"], "An element has only one kind of atom."),
  mc("Which of these is a non-metal?", "Phosphorus", ["Boron", "Aluminium", "Silicon"], "Boron and silicon are metalloids and aluminium is a metal."),
  mc("Which pair has one element and one compound?", "Iron and water", ["Water and salt", "Copper and silver", "Air and salt solution"], "Iron is an element; water is a compound."),
  mc("The gas that supports burning and is part of water is", "oxygen", ["hydrogen", "nitrogen", "carbon dioxide"], "Water is made of hydrogen and oxygen."),
  // ── conservation of mass ──
  mc("Which change keeps the total mass the same?", "Both physical and chemical changes", ["Only physical changes", "Only chemical changes", "Neither kind of change"], "Mass is conserved in both."),
  mc("When ice melts, 50 g of ice gives", "50 g of water", ["45 g of water", "55 g of water", "no fixed mass of water"], "Melting does not change mass."),
  mc("7 g of iron reacts with 4 g of sulfur with nothing left over. The mass of iron sulfide is", "11 g", ["3 g", "7 g", "28 g"], "7 g + 4 g = 11 g."),
  mc("25 g of a substance breaks up into 14 g of a solid and a gas. The mass of the gas is", "11 g", ["14 g", "25 g", "39 g"], "25 g − 14 g = 11 g."),
  mc("Before using a digital balance for the activity, the tare button is pressed to", "set the reading to zero", ["switch off the balance", "heat the beaker", "dry the sample"], "The beaker’s own mass is then not counted."),
  mc("In Activity 9.2, the reading in the open flask is lower because the substance that left was", "carbon dioxide", ["vinegar", "baking soda", "oxygen"], "The gas escapes."),
  mc("Which reaction can be tested for conservation of mass in an open flask?", "Barium chloride solution with sodium sulfate solution", ["Vinegar with baking soda", "Zinc with dilute hydrochloric acid", "Burning of a candle"], "No gas is formed."),
  // ── constant proportions ──
  mc("The mass of hydrogen obtained from 72 g of water is", "8 g", ["9 g", "64 g", "36 g"], "72 g × 1 ÷ 9 = 8 g."),
  mc("The mass of water formed from 3 g of hydrogen and enough oxygen is", "27 g", ["24 g", "11 g", "19 g"], "Oxygen used is 24 g, so water is 27 g."),
  mc("Calcium oxide has calcium and oxygen in the ratio 5 : 2 by mass. Oxygen in 28 g of it is", "8 g", ["20 g", "5.6 g", "14 g"], "28 g × 2 ÷ 7 = 8 g."),
  mc("A compound has 75% carbon and 25% hydrogen by mass. Carbon in 16 g of it is", "12 g", ["4 g", "8 g", "15 g"], "75% of 16 g is 12 g."),
  mc("Two samples of an oxide have metal to oxygen masses of 6 g : 4 g and 9 g : 6 g. This shows", "constant proportions", ["conservation of energy", "two different compounds", "that it is a mixture"], "Both ratios are 3 : 2."),
  mc("6 g of carbon is burnt with 16 g of oxygen. The mass of carbon dioxide formed is", "22 g", ["16 g", "44 g", "10 g"], "C : O = 3 : 8 = 6 : 16, so all is used."),
  // ── Dalton and molecules ──
  mc("Which law is explained by the idea that a compound has a fixed number and kind of atoms?", "Law of constant proportions", ["Law of gravitation", "Law of reflection", "Law of inertia"], "A fixed number of atoms of fixed mass gives a fixed ratio."),
  mc("A molecule is", "electrically neutral", ["always positive", "always negative", "always made of one atom"], "It has equal numbers of protons and electrons."),
  mc("Which of these has two atoms in its molecule?", "Chlorine", ["Neon", "Water", "Ammonia"], "Chlorine is Cl2."),
  mc("The number of atoms in one molecule of NH3 is", "4", ["1", "3", "2"], "One nitrogen and three hydrogen atoms."),
  mc("5 N2 stands for", "five molecules of nitrogen", ["five atoms of nitrogen", "one molecule of five atoms", "two molecules of nitrogen"], "The number in front counts molecules."),
  // ── covalent bonding ──
  mc("Atoms that share electrons are usually", "non-metals", ["metals only", "noble gases", "ions"], "Non-metals tend to share or gain electrons."),
  mc("The number of electrons shared in a double bond is", "4", ["2", "6", "8"], "Two pairs."),
  mc("Which molecule has a triple bond?", "N2", ["Cl2", "O2", "H2"], "Nitrogen needs three electrons."),
  mc("The number of covalent bonds that carbon forms in methane is", "4", ["1", "2", "3"], "Carbon needs four electrons."),
  mc("The number of single bonds in a molecule of ethene, C2H4, is", "4", ["1", "2", "5"], "Four C–H bonds; the C=C bond is double."),
  mc("In a hydrogen molecule each atom gets the configuration of", "helium", ["neon", "argon", "lithium"], "Two electrons in the K shell."),
  mc("The total number of lone pairs in a Cl2 molecule is", "6", ["3", "2", "0"], "Three on each chlorine atom."),
  mc("How many lone pairs does carbon have in carbon dioxide?", "0", ["1", "2", "4"], "All four electrons are used in bonds."),
  mc("In hydrogen peroxide, H2O2, the two oxygen atoms are joined by a", "single bond", ["double bond", "triple bond", "ionic bond"], "The structure is H–O–O–H."),
  // ── names ──
  mc("The name of CCl4 is", "carbon tetrachloride", ["carbon chloride", "monocarbon chloride", "carbon pentachloride"], "Tetra means four."),
  mc("The formula of dinitrogen pentoxide is", "N2O5", ["NO2", "N5O2", "N2O4"], "Di is two and pent is five."),
  mc("In the name of a covalent compound, the second element ends in", "-ide", ["-ate", "-ium", "-ous"], "As in oxide, sulfide and chloride."),
  // ── ions ──
  mc("An atom with 20 protons that has lost 2 electrons has", "18 electrons and charge 2+", ["22 electrons and charge 2−", "20 electrons and no charge", "18 electrons and charge 2−"], "This is Ca^{2+}."),
  mc("Which ion has the same number of electrons as neon?", "O^{2−}", ["Cl^{−}", "K^{+}", "Li^{+}"], "8 + 2 = 10 electrons."),
  mc("Which element would form an ion with charge 3+?", "Aluminium", ["Nitrogen", "Magnesium", "Sodium"], "Aluminium is 2, 8, 3."),
  mc("In magnesium chloride, the ions are present in the ratio", "1 Mg^{2+} to 2 Cl^{−}", ["1 Mg^{2+} to 1 Cl^{−}", "2 Mg^{2+} to 1 Cl^{−}", "2 Mg^{2+} to 3 Cl^{−}"], "Charges must balance."),
  // ── formulae ──
  mc("The formula of potassium carbonate is", "K2CO3", ["KCO3", "K(CO3)2", "K3CO"], "Carbonate has charge 2−."),
  mc("The formula of calcium phosphate is", "Ca3(PO4)2", ["CaPO4", "Ca2(PO4)3", "Ca3PO4"], "Cross over 2 and 3."),
  mc("The formula of ammonium carbonate is", "(NH4)2CO3", ["NH4CO3", "NH4(CO3)2", "(NH3)2CO3"], "Two ammonium ions balance one carbonate ion."),
  mc("The name of FeSO4 is", "ferrous sulfate", ["ferric sulfate", "iron sulfide", "ferrous sulfite"], "Iron has charge 2+ here."),
  mc("A metal M has valency 2. The formula of its nitrate is", "M(NO3)2", ["MNO3", "M2NO3", "M(NO3)3"], "Two nitrate ions are needed."),
  mc("The valency of the phosphate ion is", "3", ["1", "2", "4"], "It is written PO4^{3−}."),
  mc("The formula of magnesium sulfide is", "MgS", ["Mg2S", "MgS2", "Mg2S3"], "Both have valency 2, so the ratio is 1 : 1."),
  mc("The ion NH4^{+} is made of", "one nitrogen and four hydrogen atoms", ["four nitrogen and one hydrogen atom", "one nitrogen and one hydrogen atom", "one nitrogen and three hydrogen atoms"], "It is a polyatomic cation."),
  // ── properties ──
  mc("Which compound is likely to have the highest melting point?", "Magnesium oxide", ["Camphor", "Sugar", "Naphthalene"], "It is ionic with strongly attracting ions."),
  mc("Which solution will NOT light the bulb?", "Sugar solution", ["Common salt solution", "Copper sulfate solution", "Potassium chloride solution"], "Sugar gives no ions."),
  mc("The solid that dissolves in petrol is", "camphor", ["sodium chloride", "copper sulfate", "calcium chloride"], "Camphor is covalent."),
  // ── masses ──
  mc("The molecular mass of O2 (O = 16 u) is", "32 u", ["16 u", "8 u", "48 u"], "16 × 2 = 32 u."),
  mc("The molecular mass of SO2 (S = 32 u, O = 16 u) is", "64 u", ["48 u", "80 u", "32 u"], "32 + 32 = 64 u."),
  mc("The formula unit mass of NaOH (Na = 23, O = 16, H = 1) is", "40 u", ["39 u", "56 u", "24 u"], "23 + 16 + 1 = 40 u."),
  mc("The formula unit mass of K2SO4 (K = 39, S = 32, O = 16) is", "174 u", ["135 u", "158 u", "103 u"], "78 + 32 + 64 = 174 u."),
  mc("The percentage by mass of oxygen in water is about", "88.9%", ["11.1%", "50%", "66.7%"], "16 parts out of 18."),
  mc("Which has the greatest molecular mass?", "CO2", ["H2O", "NH3", "CH4"], "44 u, against 18 u, 17 u and 16 u."),
  mc("In cinnabar, the element with the larger mass percentage is", "mercury", ["sulfur", "oxygen", "copper"], "About 86% is mercury."),
  mc("Raja Ramanna is known for work in India’s", "nuclear energy programme", ["space telescope programme", "green revolution", "railway programme"], "He is often called the father of the Indian Nuclear Programme."),
  mc("A crystal lattice shows ions as", "points or dots in a pattern", ["moving freely", "molecules in pairs", "a single large atom"], "It helps us see the arrangement."),
  mc("The correct way to write aluminium hydroxide is", "Al(OH)3", ["AlOH3", "Al3OH", "(Al)3OH"], "The bracket shows three hydroxide ions."),
  mc("Which element exists as separate atoms at room temperature?", "Argon", ["Nitrogen", "Fluorine", "Hydrogen"], "Argon has a complete octet."),

  // ── assertion and reason ──
  ar("Copper sulfide has a fixed composition.", "It is a compound of copper and sulfur.", 0, "Compounds have fixed ratios by mass."),
  ar("The mass of a sealed bottle does not change when the food inside spoils.", "A sealed bottle is a closed system.", 0, "Nothing enters or leaves."),
  ar("A piece of burnt paper leaves ash that weighs less than the paper.", "Gases formed on burning escape into the air.", 0, "Their mass is not weighed."),
  ar("Salt dissolving in water is a chemical change.", "The mass stays the same when salt dissolves.", 3, "Dissolving is a physical change, though the mass does stay the same."),
  ar("Lavoisier proposed the law of conservation of mass.", "Proust studied the composition of copper carbonate.", 1, "Both are true, but they are about different laws."),
  ar("Water from a borewell has hydrogen and oxygen in the ratio 2 : 1 by mass.", "Water has two hydrogen atoms and one oxygen atom.", 3, "The ratio by number is 2 : 1, but by mass it is 1 : 8."),
  ar("Dalton’s theory could not explain isotopes.", "Dalton said that all atoms of an element have the same mass.", 0, "Isotopes differ in mass."),
  ar("A water molecule is electrically neutral.", "It has equal numbers of protons and electrons.", 0, "Each has 10."),
  ar("A fluorine molecule has a double bond.", "Fluorine has seven valence electrons.", 3, "It needs one electron, so the bond is single."),
  ar("Ethyne has a triple bond.", "Each of its carbon atoms shares three pairs with the other carbon.", 0, "The fourth electron bonds with hydrogen."),
  ar("Hydrogen sulfide is not called dihydrogen sulfide.", "No prefix is used before hydrogen in a name.", 0, "This is a naming rule."),
  ar("An anion has more electrons than protons.", "It is formed when an atom gains electrons.", 0, "The extra electrons give the negative charge."),
  ar("A potassium ion is stable.", "It has the electronic configuration 2, 8, 8.", 0, "Its outermost shell has an octet."),
  ar("Chlorine forms the ion Cl^{7+} easily.", "Chlorine has seven valence electrons.", 3, "It is much easier to gain one electron, giving Cl^{−}."),
  ar("The formula of calcium oxide is Ca2O2.", "The valency of calcium and of oxygen is 2.", 3, "The ratio is simplified to CaO."),
  ar("Naphthalene does not conduct electricity.", "Naphthalene has no free ions.", 0, "It is a covalent compound."),
  ar("Electrodes must not be touched while connected to a battery.", "There is a risk of electric shock.", 0, "A safety rule."),
  ar("The molecular mass of methane is more than that of water.", "Methane has more atoms in its molecule than water.", 3, "Methane is 16 u and water 18 u, though methane has more atoms."),
  ar("Sodium chloride is represented by the formula unit NaCl.", "NaCl is the simplest ratio of ions in the crystal.", 0, "The ratio is 1 : 1."),
  ar("A compound can be formed only when atoms share electrons.", "Atoms combine to become stable.", 3, "Atoms may also transfer electrons."),
];

export const BOND9_SELF_ASSESSMENT: QuizQuestion[] = S.map((q, i) => ({ ...q, id: i + 1 }));
