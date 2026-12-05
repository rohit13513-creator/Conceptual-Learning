import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./atom9Util";

// Class IX Chemistry, Journey Inside the Atom: 100 multiple-choice questions, 25 of them assertion-reason.
// No slash and no em dash anywhere; isotopes are written ⟮A¦Z⟯X (see atom9Util.ts).

export const ATOM9_MCQS: QuizQuestion[] = [
  // ── early ideas, cathode rays, Thomson ──
  mc("The Indian thinker who called the smallest particle of matter ‘parmanu’ was", "Acharya Kanada", ["Aryabhata", "Homi Bhabha", "C. V. Raman"], "Acharya Kanada said that dividing matter again and again finally gives particles called parmanus."),
  mc("The Greek word ‘atomos’ means", "indivisible", ["very small", "invisible", "positively charged"], "Leucippus and Democritus called the particles atomos, meaning indivisible."),
  mc("The first scientific theory of atoms, based on experiments, was given by", "John Dalton", ["J. J. Thomson", "Niels Bohr", "James Chadwick"], "Dalton proposed his atomic theory in 1808."),
  mc("The first subatomic particle to be discovered was the", "electron", ["proton", "neutron", "nucleus"], "J. J. Thomson discovered the electron in 1897."),
  mc("Cathode rays move", "from the cathode to the anode", ["from the anode to the cathode", "from the cathode to the positive ions only", "in circles inside the tube"], "The rays start at the negative electrode and move towards the positive electrode."),
  mc("Cathode rays are streams of", "negatively charged particles", ["positively charged particles", "neutral particles", "light waves only"], "Their behaviour in electric and magnetic fields showed that they carry negative charge."),
  mc("The nature of cathode rays", "is the same for every cathode metal and every gas", ["changes with the metal of the cathode", "changes with the gas in the tube", "changes with the shape of the tube"], "So the same particles, electrons, are present in the atoms of every element."),
  mc("The charge on one electron is", "−1.602 × 10^−19 C", ["+1.602 × 10^−19 C", "−9.11 × 10^−31 C", "−1.602 × 10^19 C"], "It is taken as −1 for convenience. 9.11 × 10^−31 is its mass in kg."),
  mc("In Thomson’s model, an atom is", "a sphere of positive charge with electrons spread in it", ["a tiny nucleus with electrons moving round it", "a hard ball that cannot be divided", "electrons in fixed energy levels"], "This is the plum pudding, or watermelon, model."),
  mc("In the watermelon picture of Thomson’s model, the seeds stand for the", "electrons", ["positive charge", "protons", "neutrons"], "The red part is the positive charge and the seeds are the electrons."),
  mc("A model atom has positive charge 5 units and negative charge 7 units. It is", "negatively charged", ["neutral", "positively charged", "a nucleus"], "The negative charge exceeds the positive charge by 2 units, so it is not a neutral atom."),

  // ── gold foil experiment ──
  mc("The gold foil experiment was carried out by Geiger and Marsden under", "Ernest Rutherford", ["J. J. Thomson", "Niels Bohr", "John Dalton"], "They tested Thomson’s model in 1911."),
  mc("An alpha particle is the nucleus of", "a helium atom", ["a hydrogen atom", "a gold atom", "a lithium atom"], "It has 2 protons and 2 neutrons."),
  mc("The charge and mass of an alpha particle are", "+2 and about 4 u", ["+1 and about 1 u", "−1 and about 4 u", "+4 and about 2 u"], "2 protons give a charge of +2, and 4 nucleons give a mass of about 4 u."),
  mc("In the gold foil experiment, most alpha particles", "passed straight through", ["bounced straight back", "stopped inside the foil", "turned through large angles"], "Most of the atom is empty space."),
  mc("About how many alpha particles bounced straight back?", "1 in 20,000", ["1 in 2", "1 in 100", "19,999 in 20,000"], "Very few meet a nucleus head-on."),
  mc("The screen around the gold foil was coated with", "zinc sulphide", ["silver bromide", "gold", "lead"], "It gives a flash of light wherever an alpha particle hits."),
  mc("That most alpha particles pass straight through shows that", "most of the atom is empty space", ["the atom is a solid sphere", "alpha particles have no charge", "the nucleus fills the atom"], "A particle that meets nothing heavy keeps its path."),
  mc("The large deflection of a few alpha particles shows that the positive charge is", "packed in a very small region", ["spread evenly through the atom", "carried by the electrons", "absent from the atom"], "Only a concentrated charge can push a heavy fast particle strongly."),
  mc("Which observation led Rutherford to say that the nucleus is very dense?", "very few particles bounced back", ["most particles passed straight", "the screen gave flashes", "the foil was very thin"], "Only a small, heavy, positive centre can send an alpha particle back."),
  mc("An alpha particle moving straight towards a gold nucleus will", "bounce back", ["pass through it", "be attracted and stick to it", "turn into an electron"], "Both are positive, so the strong repulsion sends it back."),
  mc("Gold was used because it can be", "beaten into an extremely thin foil", ["made to attract alpha particles", "heated without melting", "made magnetic"], "A very thin foil lets each particle meet only a few layers of atoms."),
  mc("If a much thicker gold foil is used,", "fewer alpha particles pass straight through", ["more alpha particles pass straight through", "no alpha particle is deflected", "the particles turn into protons"], "Each particle meets more nuclei, and some may be stopped."),
  mc("If negatively charged particles were fired instead of alpha particles, near a nucleus they would", "bend towards it", ["bend away from it", "always bounce straight back", "be unaffected"], "Opposite charges attract."),

  // ── Rutherford’s model, size ──
  mc("Rutherford’s model is also called the", "planetary model", ["plum pudding model", "electron cloud model", "solid sphere model"], "Electrons revolve round the nucleus like planets round the Sun."),
  mc("The diameter of an atom is about", "10^−10 m", ["10^−15 m", "10^−5 m", "10^10 m"], "The nucleus is about 10^−15 m across."),
  mc("The diameter of an atom is how many times the diameter of its nucleus?", "10^5", ["10^25", "10^−5", "10"], "10^−10 ÷ 10^−15 = 10^5."),
  mc("If an atom were 100 m wide, its nucleus would be about", "1 mm wide", ["1 m wide", "10 m wide", "1 km wide"], "100 m ÷ 10^5 = 0.001 m = 1 mm."),
  mc("How many atoms of diameter 10^−10 m placed side by side make 1 mm?", "10^7", ["10^13", "10^−7", "10^3"], "10^−3 ÷ 10^−10 = 10^7."),
  mc("Rutherford’s model could not explain", "the stability of the atom", ["the presence of a nucleus", "the large deflection of alpha particles", "why atoms are mostly empty"], "A revolving electron should lose energy and fall into the nucleus."),
  mc("According to classical ideas, an electron going round a nucleus should", "lose energy and spiral inwards", ["gain energy and fly away", "stop moving at once", "move in a straight line"], "A charged particle that accelerates should lose energy."),
  mc("The proton was discovered and named by", "Rutherford", ["Chadwick", "Thomson", "Bohr"], "He showed that the positive charge of the nucleus comes from protons."),
  mc("A proton is about how many times heavier than an electron?", "1836", ["18", "2", "1,00,000"], "1.673 × 10^−27 kg ÷ 9.11 × 10^−31 kg is about 1836."),

  // ── Bohr ──
  mc("Bohr proposed that electrons move", "in fixed shells of definite energy", ["anywhere around the nucleus", "only inside the nucleus", "in a spiral path into the nucleus"], "These shells are called stationary states or energy levels."),
  mc("The shell nearest the nucleus is the", "K shell", ["L shell", "M shell", "N shell"], "K (n = 1) is nearest and has the least energy."),
  mc("Which of these shells has the highest energy?", "N", ["K", "L", "M"], "Energy increases as we move away from the nucleus."),
  mc("An electron moving in a fixed shell", "does not lose energy", ["loses energy continuously", "gains energy continuously", "must fall into the nucleus"], "This is how Bohr explained the stability of atoms."),
  mc("An electron moves from the K shell to the L shell when it", "absorbs a fixed amount of energy", ["gives out a fixed amount of energy", "loses all its charge", "gains a neutron"], "The L shell has more energy than the K shell."),

  // ── neutron and subatomic particles ──
  mc("The neutron was discovered in 1932 by", "James Chadwick", ["Ernest Rutherford", "J. J. Thomson", "Niels Bohr"], "Chadwick was a student of Rutherford."),
  mc("A neutron has", "no charge and a mass of about 1 u", ["a charge of +1 and a mass of about 1 u", "a charge of −1 and hardly any mass", "no charge and hardly any mass"], "It is nearly as heavy as a proton."),
  mc("Which atom has no neutron in its nucleus?", "protium", ["deuterium", "tritium", "helium-4"], "Protium has only 1 proton in its nucleus."),
  mc("The nucleons of an atom are its", "protons and neutrons", ["protons and electrons", "neutrons and electrons", "electrons only"], "These are the particles present in the nucleus."),
  mc("Which particle is much lighter than the other three?", "electron", ["proton", "neutron", "alpha particle"], "The mass of an electron is about 0.00055 u."),
  mc("1 u is about", "1.66 × 10^−27 kg", ["1.66 × 10^27 kg", "9.11 × 10^−31 kg", "1.602 × 10^−19 kg"], "u is the unified atomic mass unit."),

  // ── symbols ──
  mc("The symbol of sodium is", "Na", ["So", "S", "Sd"], "It comes from the Latin name natrium."),
  mc("The symbol Fe comes from the Latin name of", "iron", ["fluorine", "francium", "lead"], "Ferrum is the Latin name of iron."),
  mc("Which symbol is written correctly?", "Co for cobalt", ["CO for cobalt", "co for cobalt", "cO for cobalt"], "The first letter is a capital and the second is small. CO means carbon monoxide."),
  mc("The symbol of potassium is", "K", ["P", "Po", "Pt"], "It comes from the Latin name kalium."),

  // ── atomic number, mass number ──
  mc("The atomic number of an element is the number of", "protons in its nucleus", ["neutrons in its nucleus", "protons and neutrons together", "shells in its atom"], "It decides the identity of the element."),
  mc("An atom has 17 protons and 20 neutrons. Its mass number is", "37", ["17", "20", "3"], "A = 17 + 20 = 37."),
  mc("The number of neutrons in ⟮27¦13⟯Al is", "14", ["13", "27", "40"], "27 − 13 = 14."),
  mc("In the notation ⟮23¦11⟯Na, the number 23 is the", "mass number", ["atomic number", "number of neutrons", "number of electrons"], "The mass number is written at the top and the atomic number at the bottom."),
  mc("An atom has atomic number 19 and mass number 39. It has", "19 electrons and 20 neutrons", ["20 electrons and 19 neutrons", "39 electrons and 19 neutrons", "19 electrons and 39 neutrons"], "Electrons = Z = 19 and neutrons = 39 − 19 = 20."),
  mc("The number of electrons in Cl^{−} (atomic number 17) is", "18", ["17", "16", "35"], "A charge of 1− means one extra electron."),
  mc("Which of these has 10 electrons?", "Mg^{2+}", ["Mg", "Na", "Cl^{−}"], "Mg has 12 electrons and Mg²⁺ has lost 2 of them."),
  mc("An ion X^{3+} has 10 electrons. The atomic number of X is", "13", ["7", "10", "3"], "The neutral atom had 10 + 3 = 13 electrons."),

  // ── electronic configuration ──
  mc("The largest number of electrons that the M shell can hold is", "18", ["8", "9", "32"], "2n² with n = 3 gives 18."),
  mc("The electronic configuration of the element with atomic number 15 is", "2, 8, 5", ["2, 8, 4, 1", "8, 5, 2", "2, 5, 8"], "K takes 2, L takes 8 and M takes the remaining 5."),
  mc("The configuration of potassium (Z = 19) is", "2, 8, 8, 1", ["2, 8, 9", "2, 8, 7, 2", "2, 8, 1, 8"], "The outermost shell cannot hold more than 8 electrons."),
  mc("The atom shown has atomic number", "12", ["2", "10", "14"], "It has 2 + 8 + 2 = 12 electrons, so 12 protons.", "at_q_x"),
  mc("An atom has configuration 2, 8, 7. Its number of valence electrons is", "7", ["1", "8", "17"], "Valence electrons are those in the outermost shell."),
  mc("An atom has its L shell half filled. It is", "carbon", ["oxygen", "silicon", "beryllium"], "Its configuration is 2, 4."),

  // ── valency ──
  mc("The valency of oxygen is", "2", ["6", "8", "1"], "Oxygen (2, 6) needs 8 − 6 = 2 electrons."),
  mc("Which element has valency zero?", "argon", ["sodium", "chlorine", "carbon"], "Argon (2, 8, 8) already has an octet."),
  mc("The valency of an element with configuration 2, 8, 3 is", "3", ["5", "8", "13"], "It loses its 3 valence electrons."),
  mc("In NH3, the combining capacity of nitrogen is", "3", ["1", "2", "4"], "One nitrogen atom combines with 3 hydrogen atoms."),
  mc("An element X has valency 2. The formula of its chloride is", "XCl2", ["XCl", "X2Cl", "XCl3"], "Each chlorine atom has valency 1."),

  // ── isotopes, isobars, average mass ──
  mc("Isotopes of an element have the same", "number of protons", ["number of neutrons", "mass number", "mass"], "They differ only in the number of neutrons."),
  mc("Which pair are isotopes?", "⟮35¦17⟯Cl and ⟮37¦17⟯Cl", ["⟮40¦18⟯Ar and ⟮40¦20⟯Ca", "⟮14¦6⟯C and ⟮14¦7⟯N", "⟮14¦6⟯C and ⟮16¦8⟯O"], "Isotopes have the same atomic number and different mass numbers."),
  mc("Which pair are isobars?", "⟮40¦18⟯Ar and ⟮40¦20⟯Ca", ["⟮12¦6⟯C and ⟮14¦6⟯C", "⟮1¦1⟯H and ⟮2¦1⟯H", "⟮14¦6⟯C and ⟮16¦8⟯O"], "Isobars have the same mass number but different atomic numbers."),
  mc("⟮14¦6⟯C and ⟮16¦8⟯O are", "isotones", ["isotopes", "isobars", "the same element"], "Each has 8 neutrons."),
  mc("Which isotope is used in carbon dating?", "⟮14¦6⟯C", ["⟮12¦6⟯C", "⟮60¦27⟯Co", "⟮235¦92⟯U"], "Carbon-14 is used to find the age of fossils."),
  mc("The isotope used to treat goitre is", "iodine-131", ["cobalt-60", "uranium-235", "carbon-14"], "Cobalt-60 is used in the treatment of cancer."),
  mc("An element has isotopes of mass 10 u (20%) and 11 u (80%). Its average atomic mass is", "10.8 u", ["10.2 u", "10.5 u", "11.2 u"], "(10 × 20 + 11 × 80) ÷ 100 = 10.8 u."),
  mc("The average atomic mass of chlorine is 35.5 u because", "its two isotopes occur in the ratio 3 : 1", ["each chlorine atom has 18.5 neutrons", "its two isotopes occur equally", "electrons add 0.5 u"], "The weighted average is (35 × 75 + 37 × 25) ÷ 100 = 35.5 u."),

  // ── assertion and reason (25) ──
  ar("Cathode rays show that electrons are present in all atoms.", "The particles in cathode rays are the same whatever the cathode metal or the gas used.", 0, "The same particles come out of every material, so every atom contains them."),
  ar("Thomson’s atom is electrically neutral.", "In it the total positive charge equals the total negative charge.", 0, "Equal and opposite charges cancel."),
  ar("Alpha particles are deflected by electric charges.", "An alpha particle is a neutral particle.", 2, "An alpha particle has a charge of +2."),
  ar("Most alpha particles passed straight through the gold foil.", "Most of the space inside an atom is empty.", 0, "They meet no heavy charge on the way."),
  ar("A few alpha particles bounced back.", "Electrons in the atom push alpha particles backwards.", 2, "Electrons are far too light. The tiny, dense, positive nucleus sends them back."),
  ar("The nucleus of an atom is positively charged.", "Alpha particles, which are positive, are repelled by it.", 0, "Like charges repel, and this is how the charge of the nucleus was understood."),
  ar("Almost all the mass of an atom is in its nucleus.", "Electrons revolve around the nucleus.", 1, "Both are true, but the mass is in the nucleus because protons and neutrons are much heavier than electrons."),
  ar("Rutherford’s model could not explain why atoms are stable.", "A revolving electron should continuously lose energy.", 0, "It should then spiral into the nucleus."),
  ar("In Bohr’s model an atom does not collapse.", "An electron in a fixed shell does not lose energy.", 0, "So it does not spiral inwards."),
  ar("The L shell has more energy than the K shell.", "The L shell can hold more electrons than the K shell.", 1, "Both are true. The energy is higher because the L shell is farther from the nucleus."),
  ar("An electron can stay between the K and L shells.", "Shells are also called energy levels.", 3, "Electrons can be only in the allowed shells, never in between."),
  ar("A helium atom is about four times as heavy as a hydrogen atom.", "A helium nucleus has 4 protons.", 2, "It has 2 protons and 2 neutrons."),
  ar("The mass of an electron is ignored in finding the mass of an atom.", "An electron is about 1836 times lighter than a proton.", 0, "Its share of the mass is very small."),
  ar("An atom is electrically neutral.", "It has equal numbers of protons and neutrons.", 2, "It has equal numbers of protons and electrons."),
  ar("Atomic number is the identity of an element.", "No two elements have the same number of protons.", 0, "Changing the number of protons changes the element."),
  ar("The mass number of an atom is always a whole number.", "It is a count of protons and neutrons.", 0, "Particles are counted in whole numbers."),
  ar("A sodium ion Na^{+} has 10 protons.", "Sodium loses one electron to form Na^{+}.", 3, "It still has 11 protons. Only the electrons become 10."),
  ar("Potassium has the configuration 2, 8, 8, 1.", "The M shell can never hold more than 8 electrons.", 2, "The M shell can hold 18, but when it is the outermost shell it holds at most 8."),
  ar("Neon hardly takes part in chemical reactions.", "Its outermost shell has a complete octet.", 0, "It has no need to lose, gain or share electrons."),
  ar("The valency of chlorine is 7.", "Chlorine has 7 valence electrons.", 3, "It gains 1 electron, so its valency is 1."),
  ar("Isotopes of an element have the same chemical properties.", "They have the same number of electrons and the same configuration.", 0, "Chemical behaviour depends on the electrons."),
  ar("Isotopes have different physical properties.", "Their masses are different.", 0, "Density, melting point and boiling point depend on mass."),
  ar("⟮40¦18⟯Ar and ⟮40¦20⟯Ca have different chemical properties.", "They have different numbers of electrons.", 0, "They are different elements with the same mass number."),
  ar("No single chlorine atom has a mass of 35.5 u.", "35.5 u is the weighted average of two isotopes.", 0, "Each atom is either chlorine-35 or chlorine-37."),
  ar("Deuterium and tritium are isotopes of hydrogen.", "They have the same mass number.", 2, "They have the same atomic number. Their mass numbers are 2 and 3."),
];
