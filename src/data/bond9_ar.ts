import { arSet, type ArRow } from "./arHelper";
import { u } from "./atom9Util";

// Class IX Chemistry, Atomic Foundations of Matter: 20 assertion-reason questions for the separate Assertion section
// (different from the 25 inside the multiple-choice list).
// A = both true and R explains A, B = both true but R does not explain A, C = A true and R false, D = A false and R true.

const rows: ArRow[] = [
  ["A compound has properties different from those of its elements.", "In a compound the elements are chemically combined.", "A", "Chemical combination gives a new substance."],
  ["Graphite is a non-metal.", "Graphite conducts electricity.", "B", "Both are true; conduction is an exception, not the reason it is a non-metal."],
  ["Tearing paper does not change its total mass.", "Tearing is a physical change in which no matter is lost.", "A", "Mass stays the same in physical changes."],
  ["Rusted iron weighs more than the iron before rusting.", "Rusting creates new mass.", "C", "Oxygen and water join the iron; no mass is created."],
  ["The total mass of reactants equals the total mass of products.", "Atoms are only rearranged in a chemical reaction.", "A", "No atom is created or destroyed."],
  ["Copper carbonate from any source has the same composition by mass.", "It is a compound.", "A", "Compounds follow the law of constant proportions."],
  ["Sugar and water can be mixed in any ratio.", "A sugar solution follows the law of constant proportions.", "C", "It is a mixture, so the law does not apply."],
  ["Isotopes go against one of Dalton’s postulates.", "Isotopes are atoms of the same element with different masses.", "A", "Dalton said atoms of an element are identical in mass."],
  ["O and O2 mean the same thing.", "O2 is a molecule made of two oxygen atoms.", "D", "O is one atom, while O2 is a molecule."],
  ["A hydrogen molecule has a single bond.", "Two hydrogen atoms share one pair of electrons.", "A", "One shared pair is a single bond."],
  ["Water is a covalent compound.", "Oxygen transfers two electrons to the hydrogen atoms.", "C", "The atoms share electrons."],
  ["Ethene has a double bond between its carbon atoms.", "Two pairs of electrons are shared between the two carbons.", "A", "This completes the octet of each carbon."],
  ["Each chlorine atom in CCl4 has three lone pairs.", "Carbon has four valence electrons.", "B", "Both are true; the lone pairs follow from chlorine having 7 valence electrons."],
  ["NH3 is known as ammonia.", "Some binary compounds are known only by their common names.", "A", "Water is another example."],
  ["A magnesium ion is written Mg^{2+}.", "A magnesium atom loses its two valence electrons.", "A", "It then has 12 protons and 10 electrons."],
  ["Metals usually form anions.", "Atoms with fewer than four valence electrons usually give them away.", "D", "Metals form cations."],
  ["In calcium chloride there are two chloride ions for each calcium ion.", "The total positive and negative charges must balance.", "A", "One 2+ ion needs two ions of charge 1−."],
  ["Al(OH)3 is written with a bracket.", "The bracket shows that there are three hydroxide ions.", "A", "The subscript applies to the whole OH group."],
  ["Camphor dissolves in petrol.", "Camphor is an ionic compound.", "C", "Camphor is a covalent compound."],
  ["Molten sodium chloride conducts electricity.", "Its ions are free to move in the molten state.", "A", "Moving ions carry the current."],
];

export const BOND9_ASSERTIONS = arSet(rows).map((q) => ({ ...q, assertion: u(q.assertion), reason: u(q.reason), explanation: u(q.explanation) }));
