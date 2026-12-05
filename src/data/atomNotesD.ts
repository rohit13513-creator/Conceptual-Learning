import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./atomNotesA";

// Class IX Chemistry, Journey Inside the Atom (NCERT Exploration, Chapter 8). Topics 26 to 31: summary, Competition Corner (solved examples 69 to 84, beyond the textbook) and the mind map.
// Taken from the teacher's notes; solved examples keep the numbers used in those notes.
// In every text: **bold** makes bold, ⟦top¦bottom⟧ is a stacked fraction, ⟮A¦Z⟯X writes an isotope, ^{..} and _{..} are powers and subscripts.

export const ATOM_D: CTopic[] = [
  {
    id: "at26", category: "Revision", title: "Summary", heading: "The Chapter on One Page",
    sub: "Everything to remember.",
    blocks: [
      { t: "table", head: ["Idea","Key point"], rows: [["Thomson’s model","Electrons embedded in a sphere of positive charge"],["Rutherford’s model","Mostly empty space, with a tiny, dense, positive nucleus"],["Bohr’s model","Electrons move in fixed energy levels K, L, M, N without losing energy"],["Subatomic particles","Electron (−1), proton (+1), neutron (0)"],["Atomic number Z","Number of protons"],["Mass number A","Protons + neutrons, and neutrons = A − Z"],["Shell capacity","2n^{2}, with at most 8 in the outermost shell"],["Valency","Electrons lost, gained or shared to complete the octet"],["Isotopes","Same Z, different A"],["Isobars","Same A, different Z"],["Average atomic mass","Weighted by the percentage of each isotope"]] },
    ],
  },
  {
    id: "at27", category: "Competition Corner", title: "Competition Corner: Results 1 to 4", heading: "Beyond the Textbook",
    sub: "Useful results for competitive exams.",
    blocks: [
      { t: "ul", items: ["Competitive exams test the same ideas in trickier ways.","Each useful result below is explained first, and then used in fully worked examples."] },
      { t: "h", s: "Useful results explained" },
      { t: "h", s: "Result 1: finding neutrons and electrons" },
      { t: "ul", items: ["The atomic number Z counts protons, and the mass number A counts protons and neutrons together.","So taking away the protons from A leaves only the neutrons."] },
      { t: "eq", lines: ["Number of neutrons = A − Z"] },
      { t: "ul", items: ["A neutral atom has as many electrons as protons.","An ion is formed when an atom loses or gains electrons, while its protons stay the same."] },
      { t: "ol", items: ["A positive ion (e.g. Mg^{2+}) has **lost** electrons, so electrons = Z − charge (12 − 2 = 10).","A negative ion (e.g. O^{2−}) has **gained** electrons, so electrons = Z + size of the charge (8 + 2 = 10)."] },
      { t: "eq", lines: ["Electrons in an ion = Z − (charge on the ion, with its sign)"] },
      { t: "h", s: "Result 2: largest number of electrons in a shell" },
      { t: "ul", items: ["Each shell can hold at most 2n^{2} electrons, where n is the shell number.","This gives K (n = 1) = 2, L (n = 2) = 8, M (n = 3) = 18 and N (n = 4) = 32.","Separately, the outermost shell of any atom never holds more than 8 electrons.","That is why potassium (19 electrons) is 2, 8, 8, 1 and not 2, 8, 9."] },
      { t: "h", s: "Result 3: valency from valence electrons" },
      { t: "ul", items: ["An atom tries to reach a full outer shell of 8 electrons by the shortest route:"] },
      { t: "ol", items: ["With 1, 2 or 3 valence electrons, it is easier to **lose** them, so valency = number of valence electrons.","With 5, 6 or 7 valence electrons, it is easier to **gain** the missing ones, so valency = 8 − valence electrons.","With 4 valence electrons (like carbon), it **shares** them, so valency = 4.","With 8 (or 2 in helium), the shell is already full, so valency = 0."] },
      { t: "ul", items: ["E.g. sulfur (2, 8, 6) needs 2 more electrons, so its valency is 8 − 6 = 2."] },
      { t: "h", s: "Result 4: average atomic mass" },
      { t: "ul", items: ["Natural elements are mixtures of isotopes in fixed proportions.","The average atomic mass gives each isotope a share equal to its percentage in nature:"] },
      { t: "eq", lines: ["Average atomic mass = ⟦m₁ × p₁ + m₂ × p₂ + …¦100⟧"] },
      { t: "ul", items: ["Here m₁, m₂ are the isotope masses and p₁, p₂ their percentages.","The average always lies between the lightest and the heaviest isotope, and closer to the more common one."] },
    ],
  },
  {
    id: "at28", category: "Competition Corner", title: "Competition Corner: Results 5 to 7", heading: "Shortcuts",
    sub: "Percentages, masses, molecules and ions.",
    blocks: [
      { t: "h", s: "Result 5: shortcut for the percentage of an isotope" },
      { t: "ul", items: ["For two isotopes of masses m₁ (lighter) and m₂ (heavier) with average M, let the lighter one be x%.","Then m₁x + m₂(100 − x) = 100M, which rearranges to the shortcut:"] },
      { t: "eq", lines: ["% of lighter isotope = ⟦m₂ − M¦m₂ − m₁⟧ × 100"] },
      { t: "ul", items: ["In words: the closer the average is to an isotope’s mass, the larger that isotope’s share.","E.g. chlorine: ⟦37 − 35.5¦37 − 35⟧ × 100 = ⟦1.5¦2⟧ × 100 = 75% of Cl-35."] },
      { t: "h", s: "Result 6: comparing the masses of particles" },
      { t: "ul", items: ["A proton and a neutron each have a mass of about 1 u.","An electron is about 1836 times lighter than a proton.","So in counting the mass of an atom, only protons and neutrons matter, and electrons are ignored."] },
      { t: "h", s: "Result 7: counting particles in molecules and ions" },
      { t: "ul", items: ["For a molecule or ion, add up the particles of every atom in it:"] },
      { t: "ol", items: ["Count each atom as many times as it appears (H_{2}O has 2 H and 1 O).","Add the protons, neutrons or electrons atom by atom.","For a charged ion, then adjust the electrons for the charge (add for −, subtract for +)."] },
    ],
  },
  {
    id: "at29", category: "Competition Corner", title: "Competition Corner: Particles", heading: "Harder Counting",
    sub: "Solved examples 69 to 76.",
    blocks: [
      ex(69, "An atom has 2 more neutrons than protons, and its mass number is 40. Find Z, the number of neutrons and the element.",
        ["**Given:** A = 40, neutrons = protons + 2", "**Idea:** A = protons + neutrons (Result 1)", "Let protons = p, so neutrons = p + 2", "p + (p + 2) = 40", "2p + 2 = 40, so 2p = 38 and p = 19", "Neutrons = 19 + 2 = 21", "Z = 19 is potassium"], "Z = 19, neutrons = 21, element = potassium (K)"),
      ex(70, "A nucleus has mass number 56, and its neutrons are 4 more than its protons. Find the element.",
        ["**Given:** A = 56, neutrons = protons + 4", "Let protons = p: p + (p + 4) = 56", "2p = 52, so p = 26", "Neutrons = 26 + 4 = 30"], "Z = 26, so the element is iron (Fe), with 30 neutrons"),
      ex(71, "An ion M^{2+} has 18 electrons and mass number 40. Find its protons and neutrons.",
        ["**Given:** charge = +2, electrons = 18, A = 40", "**Idea:** a 2+ ion has lost 2 electrons, so the neutral atom had 2 more (Result 1)", "Electrons in the neutral atom = 18 + 2 = 20", "Protons = electrons of the neutral atom = **20** (calcium)", "Neutrons = A − Z = 40 − 20 = **20**"], "20 protons, 20 neutrons"),
      ex(72, "An anion Y^{3−} has 10 electrons and 7 neutrons. Find Z and A.",
        ["**Given:** charge = 3−, electrons = 10, neutrons = 7", "**Idea:** a 3− ion has gained 3 electrons, so the neutral atom had 3 fewer", "Electrons in the neutral atom = 10 − 3 = 7", "So Z = **7** (nitrogen)", "A = protons + neutrons = 7 + 7 = **14**"], "Z = 7, A = 14"),
      ex(73, "Which atom has the same number of electrons as Na^{+}, and what are such particles called?",
        ["Sodium has Z = 11, so a neutral Na atom has 11 electrons", "Na^{+} has lost 1 electron, so it has 11 − 1 = 10 electrons", "The atom with 10 electrons is neon (Z = 10)", "**Neon**", "Atoms or ions with the same number of electrons are called **isoelectronic**", "Other examples with 10 electrons: Mg^{2+}, Al^{3+}, O^{2−}, F^{−}"], "Neon; such particles are called isoelectronic"),
      ex(74, "Find the total number of electrons in one molecule of H_{2}O.",
        ["**Idea:** add the electrons of every atom (Result 7)", "H_{2}O has 2 hydrogen atoms and 1 oxygen atom", "Each H has 1 electron, and O has 8", "Total = 2 × 1 + 1 × 8"], "10 electrons"),
      ex(75, "Find the total number of protons and neutrons in one molecule of CO_{2} made of ⟮12¦6⟯C and ⟮16¦8⟯O.",
        ["CO_{2} has 1 carbon atom and 2 oxygen atoms", "Carbon: 6 protons and 12 − 6 = 6 neutrons", "Each oxygen: 8 protons and 16 − 8 = 8 neutrons", "Protons = 6 + 2 × 8 = **22**", "Neutrons = 6 + 2 × 8 = **22**", "Check: total mass number = 22 + 22 = 44 = 12 + 2 × 16"], "22 protons and 22 neutrons"),
      ex(76, "Find the number of neutrons in one molecule of heavy water D_{2}O, where D = ⟮2¦1⟯H and O = ⟮16¦8⟯O.",
        ["D (deuterium) is the isotope of hydrogen with 1 proton and 2 − 1 = 1 neutron", "O has 16 − 8 = 8 neutrons", "D_{2}O has 2 D atoms and 1 O atom", "Neutrons = 2 × 1 + 8", "**= 10 neutrons**", "Ordinary water H_{2}O has only 8 neutrons, which is why heavy water is heavier"], "10 neutrons"),
    ],
  },
  {
    id: "at30", category: "Competition Corner", title: "Competition Corner: Shells and Isotopes", heading: "More Challenges",
    sub: "Solved examples 77 to 84.",
    blocks: [
      ex(77, "Find the total number of electrons in the sulfate ion SO_{4}^{2−}.",
        ["SO_{4}^{2−} has 1 sulfur atom and 4 oxygen atoms, with a charge of 2−", "Electrons in the neutral atoms = 16 + 4 × 8 = 48", "The 2− charge means 2 extra electrons", "Total = 48 + 2"], "50 electrons"),
      ex(78, "An element has 3 shells, and its valence shell has 1 electron fewer than an octet. Find the element and its valency.",
        ["3 shells means K and L are full: 2 and 8", "An octet is 8, so the M shell has 8 − 1 = 7 electrons", "Configuration: 2, 8, 7, so Z = 17", "With 7 valence electrons it gains 1 (Result 3)"], "Chlorine (Cl), valency 1"),
      ex(79, "Find the number of electrons in an atom whose K, L and M shells are all completely full by the 2n^{2} rule.",
        ["K: 2 × 1^{2} = 2", "L: 2 × 2^{2} = 8", "M: 2 × 3^{2} = 18", "Total = 2 + 8 + 18"], "28 electrons"),
      ex(80, "Using the shortcut, find the percentage of Br-79 in bromine of average mass 79.9 u (isotopes 79 u and 81 u).",
        ["**Given:** m₁ = 79, m₂ = 81, M = 79.9", "**Formula (Result 5):** % of lighter isotope = ⟦m₂ − M¦m₂ − m₁⟧ × 100", "= ⟦81 − 79.9¦81 − 79⟧ × 100", "= ⟦1.1¦2⟧ × 100", "**= 55% Br-79**, so Br-81 = 100 − 55 = **45%**", "Check: ⟦79 × 55 + 81 × 45¦100⟧ = ⟦7990¦100⟧ = 79.9 u"], "55% Br-79 and 45% Br-81"),
      ex(81, "An element has isotopes of mass 20 u and 22 u, and its average atomic mass is 20.2 u. Find the percentage of each.",
        ["**Given:** m₁ = 20, m₂ = 22, M = 20.2", "% of 20 u isotope = ⟦22 − 20.2¦22 − 20⟧ × 100", "= ⟦1.8¦2⟧ × 100 = 90%", "**20 u isotope: 90%, 22 u isotope: 10%**", "The average 20.2 u is very close to 20 u, so the 20 u isotope is the common one"], "20 u isotope 90%, 22 u isotope 10%"),
      ex(82, "Silicon has isotopes of mass 28 u (92%), 29 u (5%) and 30 u (3%). Find its average atomic mass.",
        ["**Formula (Result 4):** Average = ⟦m₁ × p₁ + m₂ × p₂ + m₃ × p₃¦100⟧", "= ⟦28 × 92 + 29 × 5 + 30 × 3¦100⟧", "= ⟦2576 + 145 + 90¦100⟧ = ⟦2811¦100⟧", "**= 28.11 u**", "The answer is close to 28 because the 28 u isotope makes up 92%"], "28.11 u"),
      ex(83, "In a sample of 1000 chlorine atoms, how many are Cl-37, and what is the total mass of the sample?",
        ["Cl-35 is 75% and Cl-37 is 25%", "Cl-37 atoms = 1000 × ⟦25¦100⟧ = **250**", "Cl-35 atoms = 1000 − 250 = 750", "Total mass = 250 × 37 + 750 × 35 = 9250 + 26,250", "**= 35,500 u**", "Average per atom = ⟦35500¦1000⟧ = 35.5 u, matching the average atomic mass"], "250 atoms of Cl-37; total mass 35,500 u"),
      ex(84, "A tritium atom changes into helium when one of its neutrons changes into a proton. Write the Z and A of the new atom.",
        ["Tritium ⟮3¦1⟯H has 1 proton and 2 neutrons, so A = 3", "One neutron becomes a proton: now 2 protons and 1 neutron", "Z = 2 (helium), and A = 2 + 1 = 3 is unchanged", "**The new atom is ⟮3¦2⟯He (helium-3)**", "Same A but different Z, so ⟮3¦1⟯H and ⟮3¦2⟯He are **isobars**"], "Z = 2, A = 3 (helium-3), an isobar of tritium"),
    ],
  },
  {
    id: "at31", category: "Mind map", title: "Mind Map", heading: "The Atom at a Glance",
    sub: "The whole chapter in one picture.",
    blocks: [
      { t: "mindmap" },
    ],
  },
];
