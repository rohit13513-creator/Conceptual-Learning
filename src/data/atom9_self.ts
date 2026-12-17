import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./atom9Util";
import { selfTo100 } from "./selfTo100";

// Class IX Chemistry, Journey Inside the Atom: self assessment of 100 questions in 60 minutes, 10 of them assertion-reason.
// All are different from the multiple-choice question bank. A diagram is attached only where it does not give the answer away.

const S: QuizQuestion[] = [
  // ── early ideas and Thomson ──
  mc("Who said that matter is made of tiny particles called ‘atomos’?", "Leucippus and Democritus", ["Thomson and Chadwick", "Rutherford and Bohr", "Geiger and Marsden"], "These Greek thinkers used the word atomos, meaning indivisible."),
  mc("According to Dalton, an atom", "cannot be divided", ["has a central nucleus", "has electrons in shells", "is made of protons and neutrons"], "Dalton treated the atom as the smallest, indivisible particle."),
  mc("Thomson discovered the electron while studying", "cathode rays", ["alpha particles", "isotopes", "the gold foil"], "Cathode rays were found to be streams of electrons."),
  mc("A tube used to produce cathode rays contains a gas at", "very low pressure", ["very high pressure", "very high temperature", "atmospheric pressure"], "At very low pressure and high voltage the rays are seen."),
  mc("A beam of cathode rays passes near a negatively charged plate. The beam", "bends away from it", ["bends towards it", "is not affected", "stops at once"], "Cathode rays are negative, and like charges repel."),
  mc("Thomson’s model is compared to a watermelon. The red edible part stands for the", "positive charge", ["electrons", "neutrons", "empty space"], "The seeds are the electrons and the red part is the positive charge."),
  mc("The charge to be spread in a Thomson model atom holding 6 electrons is", "+6", ["−6", "+12", "0"], "The atom is neutral, so the positive charge balances the 6 electrons."),

  // ── gold foil experiment ──
  mc("In the gold foil experiment the thickness of the foil was about", "1000 atoms", ["10 atoms", "10 crore atoms", "1 atom"], "The foil was extremely thin."),
  mc("The particles fired at the gold foil were", "positively charged", ["negatively charged", "neutral", "light waves"], "Alpha particles carry a charge of +2."),
  mc("The lead plate with a slit was used to", "obtain a narrow beam of alpha particles", ["slow the electrons", "produce gold atoms", "make flashes of light"], "Only the particles going through the slit reach the foil."),
  mc("Where did Rutherford expect the alpha particles to go, according to Thomson’s model?", "almost straight through", ["all straight back", "all sideways", "into orbits"], "A spread-out positive charge could hardly deflect heavy particles."),
  mc("Which observation was the most surprising to Rutherford?", "a very few particles came back", ["most particles went straight", "the screen gave flashes", "the foil did not melt"], "He compared it to a shell fired at tissue paper coming back."),
  mc("Out of 1,00,000 alpha particles, the number expected to bounce back is about", "5", ["500", "5000", "50,000"], "About 1 in 20,000, and 1,00,000 ÷ 20,000 = 5."),
  mc("An alpha particle that passes close to a nucleus, but not straight at it, is", "turned away from it", ["pulled into it", "left on its original path", "turned into a proton"], "The two positive charges repel each other."),
  mc("The nucleus was found to be", "small, dense and positively charged", ["large, light and neutral", "small, light and negative", "spread over the whole atom"], "This explains why few particles were strongly deflected."),
  mc("In Rutherford’s model, the electrons", "revolve round the nucleus", ["are stuck inside the nucleus", "are at rest inside a positive sphere", "move out of the atom"], "It is like planets round the Sun."),
  mc("Most of the mass of an atom lies", "in the nucleus", ["in the electrons", "evenly through the atom", "in the empty space"], "The nucleus holds the protons and neutrons."),
  mc("The diameter of a nucleus is about", "10^−15 m", ["10^−10 m", "10^−2 m", "10^15 m"], "It is about one lakh times smaller than the atom."),
  mc("If a nucleus is shown as a ball 1 cm wide, the atom would be about", "1 km wide", ["10 cm wide", "1 m wide", "1000 km wide"], "1 cm × 10^5 = 1000 m = 1 km."),

  // ── stability and Bohr ──
  mc("Rutherford’s atom should be unstable because the revolving electron", "should keep losing energy", ["has no charge", "is heavier than the nucleus", "is repelled by the nucleus"], "It would spiral into the nucleus."),
  mc("Niels Bohr improved the atomic model in", "1913", ["1808", "1897", "1932"], "Dalton 1808, electron 1897, neutron 1932."),
  mc("Another name for Bohr’s fixed orbits is", "stationary states", ["alpha paths", "cathode rays", "nucleons"], "The electron’s energy is constant in them."),
  mc("The shells K, L, M and N correspond to n equal to", "1, 2, 3, 4", ["0, 1, 2, 3", "2, 8, 18, 32", "4, 3, 2, 1"], "K is n = 1."),
  mc("When an electron falls from the M shell to the K shell, it", "gives out energy", ["absorbs energy", "gains a charge", "loses mass completely"], "It moves to a lower energy level."),

  // ── subatomic particles ──
  mc("Which of these has the correct charge and place?", "proton: +1, in the nucleus", ["neutron: +1, in the nucleus", "electron: −1, in the nucleus", "proton: −1, outside the nucleus"], "Protons are positive and in the nucleus."),
  mc("The neutron was difficult to discover mainly because it", "has no charge", ["has no mass", "is outside the atom", "moves in a shell"], "A neutral particle is not deflected by electric or magnetic fields."),
  mc("The mass of a proton is about", "1.673 × 10^−27 kg", ["9.11 × 10^−31 kg", "1.673 × 10^27 kg", "1.602 × 10^−19 kg"], "It is about 1 u."),
  mc("An atom has 8 protons, 8 neutrons and 8 electrons. The number of nucleons is", "16", ["8", "24", "0"], "Nucleons are protons and neutrons: 8 + 8."),

  mc("Which pair of particles has nearly the same mass?", "proton and neutron", ["proton and electron", "neutron and electron", "electron and alpha particle"], "Each of the proton and the neutron has a mass of about 1 u."),

  // ── symbols ──
  mc("The symbol Au stands for", "gold", ["silver", "aluminium", "argon"], "From the Latin name aurum."),
  mc("The Latin name of silver is", "argentum", ["ferrum", "cuprum", "plumbum"], "So its symbol is Ag."),
  mc("The body that approves names and symbols of elements is", "IUPAC", ["CBSE", "ISRO", "UNESCO"], "International Union of Pure and Applied Chemistry."),

  // ── atomic number and mass number ──
  mc("An element has Z = 15 and A = 31. Its number of neutrons is", "16", ["15", "31", "46"], "31 − 15 = 16."),
  mc("⟮56¦26⟯Fe has how many electrons?", "26", ["30", "56", "82"], "Electrons = protons = atomic number."),
  mc("Which has the greatest number of neutrons?", "⟮40¦18⟯Ar", ["⟮40¦20⟯Ca", "⟮39¦19⟯K", "⟮35¦17⟯Cl"], "40 − 18 = 22, which is more than 20, 20 and 18."),
  mc("An atom with 13 electrons and 14 neutrons is written as", "⟮27¦13⟯Al", ["⟮14¦13⟯Al", "⟮27¦14⟯Si", "⟮13¦14⟯Al"], "Z = 13 and A = 13 + 14 = 27."),
  mc("The ion O^{2−} (atomic number 8) has", "8 protons and 10 electrons", ["10 protons and 8 electrons", "8 protons and 6 electrons", "6 protons and 8 electrons"], "It has gained two electrons."),
  mc("An ion has 11 protons and 10 electrons. It is", "Na^{+}", ["Ne", "Na^{−}", "Mg^{2+}"], "11 protons is sodium, and one electron is missing."),
  mc("Which of these does NOT have 18 electrons?", "Ca", ["Ar", "Cl^{−}", "K^{+}"], "A calcium atom has 20 electrons."),

  // ── electronic configuration ──
  mc("The number of electrons that the N shell can hold is", "32", ["18", "8", "16"], "2 × 4^2 = 32."),
  mc("The electronic configuration of silicon (Z = 14) is", "2, 8, 4", ["2, 8, 2, 2", "2, 10, 2", "4, 8, 2"], "K 2, L 8, M 4."),
  mc("The element with configuration 2, 8, 8, 2 is", "calcium", ["argon", "potassium", "magnesium"], "It has 20 electrons."),
  mc("The picture shows an atom of an element Y. The number of valence electrons in it is", "6", ["2", "8", "16"], "The outermost shell of 2, 8, 6 holds 6 electrons.", "at_q_y"),
  mc("The element Y shown in the picture has valency", "2", ["6", "8", "16"], "It needs 8 − 6 = 2 electrons.", "at_q_y"),
  mc("Which two have the same number of valence electrons?", "Li and Na", ["He and Be", "C and N", "O and Ne"], "Both have one electron in the outermost shell."),
  mc("How many shells of a chlorine atom contain electrons?", "3", ["2", "7", "17"], "2, 8, 7 uses K, L and M."),

  // ── valency ──
  mc("The valency of magnesium is", "2", ["12", "6", "1"], "Mg (2, 8, 2) loses 2 electrons."),
  mc("Sodium attains an octet by", "losing one electron", ["gaining seven electrons", "gaining one proton", "sharing four electrons"], "2, 8, 1 becomes 2, 8."),
  mc("Which element usually shares electrons?", "carbon", ["sodium", "neon", "magnesium"], "Carbon has 4 valence electrons."),
  mc("The valency of phosphorus (2, 8, 5) in PH3 is", "3", ["5", "1", "8"], "It combines with 3 hydrogen atoms."),
  mc("The formula of the compound of aluminium (valency 3) with oxygen (valency 2) is", "Al2O3", ["Al3O2", "AlO", "AlO3"], "Exchange the valencies."),
  mc("A helium atom is stable because it has", "a completely filled K shell", ["eight valence electrons", "no electrons", "equal shells"], "K holds at most 2."),

  // ── isotopes, isobars, average mass ──
  mc("The three isotopes of hydrogen differ in the number of", "neutrons", ["protons", "electrons", "shells"], "They have 0, 1 and 2 neutrons."),
  mc("Tritium has", "1 proton and 2 neutrons", ["2 protons and 1 neutron", "3 protons and no neutron", "1 proton and 3 neutrons"], "Its mass number is 3."),
  mc("Atoms of different elements with the same mass number are called", "isobars", ["isotopes", "isotones", "ions"], "For example, argon-40 and calcium-40."),
  mc("⟮23¦11⟯Na and ⟮24¦12⟯Mg are", "isotones", ["isotopes", "isobars", "the same element"], "Both have 12 neutrons."),
  mc("The isotope used as fuel in nuclear reactors is", "uranium-235", ["carbon-12", "cobalt-60", "iodine-131"], "It undergoes fission."),
  mc("Which property is the same for two isotopes of an element?", "chemical behaviour", ["mass of an atom", "density", "number of neutrons"], "Their electrons are arranged alike."),
  mc("A sample of copper has 69% of mass 63 u and 31% of mass 65 u. The average atomic mass is about", "63.6 u", ["64.0 u", "64.4 u", "63.1 u"], "(63 × 69 + 65 × 31) ÷ 100 = 63.62 u."),
  mc("An element has isotopes of mass 20 u and 22 u in equal amounts. Its average atomic mass is", "21 u", ["20 u", "22 u", "42 u"], "(20 × 50 + 22 × 50) ÷ 100 = 21 u."),

  // ── assertion and reason (20) ──
  ar("Dalton’s atomic theory had to be modified.", "Experiments showed that atoms contain smaller particles.", 0, "So atoms are not indivisible."),
  ar("Cathode rays bend towards a positively charged plate.", "They consist of negatively charged particles.", 0, "Opposite charges attract."),
  ar("In Thomson’s model the atom is neutral.", "In it the atom contains neutrons.", 2, "Neutrons were not known to Thomson. The atom is neutral because the two charges are equal."),
  ar("A very thin gold foil was chosen.", "Gold can be beaten into extremely thin sheets.", 0, "Gold is very malleable."),
  ar("A few alpha particles were deflected through large angles.", "The positive charge of an atom is concentrated in a very small space.", 0, "A concentrated charge pushes strongly."),
  ar("The nucleus of an atom is very large.", "Most alpha particles went straight through the foil.", 3, "The nucleus is very small, which is why most particles missed it."),
  ar("Rutherford’s model is called the planetary model.", "Electrons revolve around the nucleus as planets do around the Sun.", 0, "That comparison gave the name."),
  ar("Electrons in Bohr’s shells lose energy continuously.", "Bohr’s shells have fixed energy.", 3, "In a fixed shell an electron does not lose energy."),
  ar("The K shell has the lowest energy.", "It is the shell nearest the nucleus.", 0, "Energy increases outwards."),
  ar("Neutrons are not deflected by electric fields.", "Neutrons carry no charge.", 0, "Only charged particles are pushed by the field."),
  ar("The mass of an atom is nearly equal to the mass of its electrons.", "Electrons occupy most of the volume of an atom.", 3, "The mass is almost all in the nucleus."),
  ar("The symbol of copper is Cu.", "It comes from its Latin name cuprum.", 0, "Several symbols come from Latin names."),
  ar("The atomic number of an element is equal to its mass number.", "Both are written with the symbol of the element.", 3, "Mass number counts protons and neutrons, atomic number only protons."),
  ar("Mg^{2+} has 10 electrons.", "A magnesium atom loses two electrons to form it.", 0, "12 − 2 = 10."),
  ar("The first shell can hold only 2 electrons.", "The largest number of electrons in a shell is 2n^2.", 0, "For n = 1, 2n^2 = 2."),
  ar("Argon does not combine readily with other elements.", "Its valency is zero.", 0, "Its octet is complete."),
  ar("Oxygen has a valency of 6.", "Oxygen has 6 valence electrons.", 3, "Oxygen gains 2 electrons, so its valency is 2."),
  ar("Protium, deuterium and tritium have the same number of neutrons.", "They are isotopes of hydrogen.", 3, "Their neutron numbers are 0, 1 and 2."),
  ar("Isobars have different atomic numbers.", "They are atoms of different elements.", 0, "Different elements have different numbers of protons."),
  ar("The atomic mass of many elements is not a whole number.", "It is the average of the masses of their isotopes in their natural proportion.", 0, "A weighted average is usually not a whole number."),
];

// the helpers number the questions across files, so number this test from 1
// thirty more, so that there are 90 multiple-choice and 10 assertion-reason questions
const MORE: QuizQuestion[] = [
  mc("Cathode rays travel from the", "cathode to the anode", ["anode to the cathode","nucleus to the shell","anode to the gas outside"], "They start at the negative electrode."),
  mc("A nucleus with 11 protons has a charge of", "+11", ["−11","+22","0"], "Each proton carries one unit of positive charge."),
  mc("An alpha particle carries a charge of", "+2", ["−1","+1","0"], "It is a helium nucleus with two protons."),
  mc("Gold was chosen for Rutherford’s foil because it can be", "beaten into a very thin sheet", ["melted very easily","seen through like glass","made radioactive"], "A very thin foil lets alpha particles pass."),
  mc("Thomson’s model could not explain", "the results of the gold foil experiment", ["that atoms are neutral","that atoms contain electrons","that atoms have mass"], "Some alpha particles bounced back."),
  mc("In Bohr’s model, an electron moving in a fixed shell", "does not lose energy", ["falls into the nucleus at once","loses its charge","becomes a proton"], "Each shell has a fixed energy."),
  mc("The shell called K has n equal to", "1", ["2","3","4"], "K is the first shell."),
  mc("Electrons in shells farther from the nucleus have", "more energy", ["less energy","no energy","the same energy as inner ones"], "Energy rises with distance from the nucleus."),
  mc("The largest number of electrons the M shell can hold is", "18", ["8","2","32"], "2n^2 with n = 3 gives 18."),
  mc("The electronic configuration of sodium (atomic number 11) is", "2, 8, 1", ["2, 9","8, 2, 1","2, 8, 2"], "2 in K, 8 in L and 1 in M."),
  mc("The electronic configuration of chlorine (atomic number 17) is", "2, 8, 7", ["2, 7, 8","2, 8, 6, 1","8, 8, 1"], "17 = 2 + 8 + 7."),
  mc("An atom with configuration 2, 8, 5 has how many valence electrons?", "5", ["2","8","15"], "Valence electrons are in the outermost shell."),
  mc("The valency of magnesium (2, 8, 2) is", "2", ["1","6","8"], "It gives away two electrons."),
  mc("The valency of oxygen (2, 6) is", "2", ["6","8","1"], "It needs two electrons."),
  mc("The valency of a noble gas is", "zero", ["one","eight","two"], "Its outer shell is already stable."),
  mc("An atom has mass number 27 and atomic number 13. Its neutrons number", "14", ["13","27","40"], "27 − 13 = 14."),
  mc("A particle with 12 protons and 10 electrons is", "Mg^{2+}", ["Mg","Mg^{2-}","Ne"], "Two electrons fewer than protons."),
  mc("A particle with 17 protons and 18 electrons is", "Cl^{-}", ["Cl^{+}","Cl","Ar"], "One extra electron."),
  mc("How many neutrons does protium have?", "0", ["1","2","3"], "Protium is ⟮1¦1⟯H."),
  mc("The number of isotopes of hydrogen met in this chapter is", "three", ["one","two","five"], "Protium, deuterium and tritium."),
  mc("Which isotope is used to find the age of very old remains?", "carbon-14", ["carbon-12","cobalt-60","uranium-235"], "It decays at a known rate."),
  mc("Which isotope is used in the treatment of cancer?", "cobalt-60", ["carbon-12","hydrogen-1","oxygen-16"], "Its radiation destroys cancer cells."),
  mc("Which isotope is used as fuel in a nuclear reactor?", "uranium-235", ["carbon-14","iodine-131","cobalt-60"], "It releases large energy when it splits."),
  mc("Which isotope helps in the treatment of goitre?", "iodine-131", ["uranium-235","carbon-14","chlorine-35"], "The thyroid gland takes up iodine."),
  mc("⟮40¦18⟯Ar and ⟮40¦20⟯Ca are", "isobars", ["isotopes","isotones","the same element"], "Same mass number, different atomic numbers."),
  mc("The average atomic mass of chlorine is", "35.5 u", ["35 u","37 u","36 u"], "Chlorine-35 and chlorine-37 occur about 3 to 1."),
  mc("An atom is electrically neutral because it has", "equal numbers of protons and electrons", ["no charged particles","only neutrons","equal protons and neutrons"], "The two charges cancel."),
  mc("Which two particles have nearly the same mass?", "proton and neutron", ["proton and electron","neutron and electron","electron and alpha particle"], "Each is about 1 u."),
  mc("The particle with the smallest mass among these is the", "electron", ["proton","neutron","alpha particle"], "It is about ⟦1¦2000⟧ of a proton, and so the lightest."),
  mc("The number of protons in an atom is called its", "atomic number", ["mass number","valency","neutron number"], "It identifies the element."),
];
export const ATOM9_SELF_ASSESSMENT: QuizQuestion[] = selfTo100(S, MORE);
