import { arSet, type ArRow } from "./arHelper";
import { u } from "./atom9Util";

// Class IX Chemistry, Journey Inside the Atom: 20 assertion-reason questions for the separate Assertion section
// (different from the 25 inside the multiple-choice list).
// A = both true and R explains A, B = both true but R does not explain A, C = A true and R false, D = A false and R true.

const rows: ArRow[] = [
  ["Dalton’s idea that atoms are indivisible had to be changed.", "Atoms were found to contain still smaller particles.", "A", "Electrons, protons and neutrons are parts of atoms."],
  ["Cathode rays travel from the cathode to the anode.", "They are made of negatively charged particles.", "A", "Negative particles leave the negative electrode and are pulled towards the positive one."],
  ["Thomson’s model could not explain the results of the gold foil experiment.", "A positive charge spread through the whole atom is too weak at any point to turn an alpha particle back.", "A", "Large deflections need the charge to be concentrated."],
  ["A very thin gold foil was used in the experiment.", "Gold atoms have no electrons.", "C", "A gold atom has 79 electrons. A thin foil is used so that each particle meets only a few layers of atoms."],
  ["Alpha particles are much heavier than electrons.", "Electrons can turn an alpha particle straight back.", "C", "Because alpha particles are so heavy, electrons hardly affect their path."],
  ["The nucleus is extremely small compared with the atom.", "Only a very few alpha particles came back.", "A", "A small target is rarely hit head-on."],
  ["Electrons do not fly away from an atom.", "The positive nucleus attracts the negative electrons.", "A", "Opposite charges attract."],
  ["In Rutherford’s model most of the atom is empty space.", "The nucleus holds almost all the mass of the atom.", "B", "Both are true, but they are two separate conclusions from the experiment."],
  ["An electron gives out energy when it moves from the M shell to the L shell.", "The M shell has more energy than the L shell.", "A", "The difference in energy is given out."],
  ["A neutron is deflected by a charged plate.", "A neutron has no charge.", "D", "Having no charge, it is not deflected."],
  ["Heavy atoms have more neutrons than protons.", "Neutrons help to hold the nucleus together against the repulsion of protons.", "A", "Neutrons space out the protons and add to the nuclear force."],
  ["The atomic number of an atom changes when it forms an ion.", "An ion is formed by the loss or gain of electrons.", "D", "The number of protons, which is the atomic number, does not change."],
  ["⟮23¦11⟯Na has 12 neutrons.", "The number of neutrons is the mass number minus the atomic number.", "A", "23 − 11 = 12."],
  ["The L shell can hold at most 8 electrons.", "The largest number of electrons in a shell is 2n².", "A", "For n = 2, 2 × 2² = 8."],
  ["Helium has valency 0.", "Its outermost shell has 8 electrons.", "C", "Helium has only 2 electrons, which completely fill the K shell."],
  ["Carbon has valency 4.", "It has 4 valence electrons which it shares.", "A", "Sharing 4 electrons completes its octet."],
  ["Sodium and chlorine combine in the ratio 1 : 1.", "Each of them has a valency of 1.", "A", "So the formula is NaCl."],
  ["⟮1¦1⟯H, ⟮2¦1⟯H and ⟮3¦1⟯H each have one electron.", "Isotopes have the same atomic number.", "A", "A neutral atom has as many electrons as protons."],
  ["Isobars have the same chemical properties.", "Isobars have the same mass number.", "D", "Isobars are different elements, so their chemical properties differ."],
  ["Uranium-235 is useful in nuclear reactors.", "Cobalt-60 is used in the treatment of cancer.", "B", "Both are true uses of isotopes, but one does not explain the other."],
];

export const ATOM9_ASSERTIONS = arSet(rows.map(([a, r, o, e]) => [u(a), u(r), o, u(e)] as ArRow));
