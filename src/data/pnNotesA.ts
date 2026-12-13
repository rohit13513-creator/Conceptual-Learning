import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Particulate Nature of Matter (NCERT Curiosity, Chapter 7). Topics 1 to 9: what matter is made of, the two
// pieces of evidence, the ancient idea of Parmanu, interparticle attraction, solids, liquids, gases and the spaces between particles.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const PN_A: CTopic[] = [
  {
    id: "pn1", category: "Matter and Its Particles", title: "What Is Matter Made Of?", heading: "Matter Is Made of Tiny Particles",
    sub: "Why we can pile up sand but not water.",
    blocks: [
      { t: "p", s: "Pebbles, stones and sand come from **rocks** that break down slowly by **erosion**, the slow wearing away of rocks by water, wind or ice. A river carries the pieces and breaks them into **finer grains of sand and clay**. Can a grain of sand be broken down further?" },
      { t: "key", title: "Matter", s: "Anything that has **mass** and **occupies space**." },
      { t: "key", title: "Constituent particle", s: "The **basic unit** that makes up a larger piece of a substance (a part of the whole)." },
      { t: "ul", items: [
        "Matter is made of a **very large number of extremely small particles**.",
        "They **cannot be seen** even with an ordinary microscope.",
        "The ideas of this chapter explain why stones and sand can be piled up but water cannot, and why water keeps the shape of the container.",
      ] },
      { t: "qa", items: [
        ["What is matter?", "Anything that has **mass** and **occupies space**."],
        ["Can we see the particles of matter with an ordinary microscope?", "No. They are **too small** to be seen even with an ordinary microscope."],
      ] },
    ],
  },
  {
    id: "pn2", category: "Matter and Its Particles", title: "Evidence 1: Breaking Chalk", heading: "How Small Can a Piece of Chalk Be?",
    sub: "Break it, grind it, and look at the powder.",
    blocks: [
      { t: "dia", id: "pn_chalk" },
      { t: "ol", items: [
        "A stick of chalk is **broken** into smaller and smaller pieces and then **ground** into a fine powder.",
        "Each speck is **still chalk**, because grinding is a **physical change**: only the **size** changes.",
        "If grinding could go on, it would stop at units that **cannot be broken further**: the **constituent particles** of chalk.",
      ] },
      { t: "note", title: "Sand and clay", s: "Sand and clay grains broken from rocks by erosion are likewise made of **many such particles**." },
      { t: "qa", items: [
        ["Does chalk change into another substance when ground into powder?", "No. Grinding is a **physical change**: only the **size** of each speck is reduced."],
        ["Where would grinding stop if it could go on?", "At the **constituent particles** of chalk, which cannot be broken further."],
      ] },
    ],
  },
  {
    id: "pn3", category: "Matter and Its Particles", title: "Evidence 2: Dissolving Sugar", heading: "Where Does the Sugar Go?",
    sub: "It cannot be seen, but it can be tasted.",
    blocks: [
      { t: "ol", items: [
        "Sugar **disappears** in water, but the water tastes **sweet**.",
        "If the water is not stirred, the **top layer is not sweet**; after stirring it tastes sweet everywhere.",
        "Sugar **breaks into its constituent particles**, which spread through the water. We cannot see them, but the **taste shows they are present**.",
      ] },
      { t: "key", title: "Interparticle spaces", s: "The **empty spaces between particles**. Sugar particles fit into the spaces between water particles." },
      { t: "dia", id: "pn_sugar" },
      { t: "qa", items: [
        ["Sugar cannot be seen in water. How do we know it is still there?", "The water tastes **sweet**: sugar has broken into **tiny particles** that spread through the water."],
        ["Where do sugar particles go when sugar dissolves?", "Into the **spaces between the water particles**."],
      ] },
    ],
  },
  {
    id: "pn4", category: "Matter and Its Particles", title: "Parmanu, Atoms and Molecules", heading: "An Ancient Indian Idea of Particles",
    sub: "Maharishi Kanad and the Vaisheshika Sutras.",
    blocks: [
      { t: "key", title: "Parmanu", s: "The ancient Indian idea, given by **Maharishi Kanad**, that matter is made of **tiny, indivisible, eternal particles** called **Parmanu** (atom). He wrote this in the **Vaisheshika Sutras**." },
      { t: "h", s: "Atoms and molecules (extra information)" },
      { t: "ul", items: [
        "**Iron** is made of iron atoms and **gold** of gold atoms.",
        "Atoms of **hydrogen, oxygen and sulfur** cannot exist alone. They join to form **molecules**: 2 hydrogen atoms form 1 hydrogen molecule.",
        "A **water molecule** has **2 hydrogen atoms and 1 oxygen atom**.",
      ] },
      { t: "note", title: "Remember", s: "The word particle in **Suspended Particulate Matter (SPM)** means a **dust particle**, which is itself made of a huge number of atoms and molecules." },
      { t: "qa", items: [
        ["Who gave the idea of Parmanu and in which book?", "**Maharishi (Acharya) Kanad**, in the **Vaisheshika Sutras**."],
        ["What is a water molecule made of?", "**Two hydrogen atoms and one oxygen atom.**"],
      ] },
    ],
  },
  {
    id: "pn5", category: "States of Matter", title: "Interparticle Attraction", heading: "The Force That Holds Particles Together",
    sub: "It decides whether a substance is a solid, a liquid or a gas.",
    blocks: [
      { t: "key", title: "Interparticle attraction", s: "The **attractive force** that holds the constituent particles together." },
      { t: "ul", items: [
        "Its strength depends on the **nature of the substance** and on the **distance between particles**.",
        "Even a **slight increase in distance** weakens it greatly.",
        "Its strength decides whether a substance is a **solid, a liquid or a gas**.",
      ] },
      { t: "qa", items: [
        ["What does the strength of interparticle attraction depend on?", "The **nature of the substance** and the **distance between its particles**."],
        ["What happens to the attraction when the particles move a little farther apart?", "It becomes **much weaker**."],
      ] },
    ],
  },
  {
    id: "pn6", category: "States of Matter", title: "Solid State and Melting", heading: "Why Solids Keep Their Shape",
    sub: "Tightly packed, strongly held, only vibrating.",
    blocks: [
      { t: "key", title: "Solid", s: "A state of matter with a **definite shape** and a **definite volume**. Examples: iron nail, rock salt, stone, wood, key, aluminium." },
      { t: "p", s: "Solids behave this way for three causes:" },
      { t: "ol", items: [
        "Particles are **tightly packed**.",
        "**Interparticle attraction is very strong.**",
        "Particles stay in **fixed positions**. They only **vibrate** (move quickly to and fro about one place) and cannot move past each other.",
      ] },
      { t: "h", s: "Melting" },
      { t: "key", title: "Melting point", s: "The **minimum temperature** at which a solid turns into a liquid at atmospheric pressure." },
      { t: "dia", id: "pn_melting" },
      { t: "ol", items: [
        "On heating, the particles **vibrate more strongly**.",
        "The vibrations become so strong that particles **leave their fixed positions**.",
        "The **attraction weakens** and the solid becomes a **liquid**.",
      ] },
      { t: "table", head: ["Material", "Melting point"], rows: [["Ice", "0 °C"], ["Urea", "133 °C"], ["Iron", "1538 °C"]] },
      { t: "note", title: "Remember", s: "Weak attraction gives a **low melting point**; strong attraction gives a **high** one. Particles in a liquid are usually a little **farther apart** than in its solid. **Exception:** in **ice**, the particles are farther apart than in water." },
    ],
  },
  {
    id: "pn7", category: "States of Matter", title: "Liquid State, Boiling and Evaporation", heading: "A Fixed Volume but No Fixed Shape",
    sub: "Water poured into three containers.",
    blocks: [
      { t: "key", title: "Liquid", s: "A state of matter with a **definite volume** but **no fixed shape**." },
      { t: "p", s: "**200 mL of water** poured into three different containers takes the **shape of each container**, but stays **200 mL**. (A dirty container may hold back a few drops on its walls.)" },
      { t: "ol", items: [
        "Particles can **move**, but only within a **limited space**.",
        "Attraction is **slightly weaker than in solids**, but strong enough to keep the particles **close**.",
      ] },
      { t: "p", s: "A finger moves through water easily, and the water **closes back** when the finger is removed. A solid cannot do this." },
      { t: "dia", id: "pn_boilevap" },
      { t: "key", title: "Boiling point", s: "The temperature at which a liquid **boils** and turns into **vapour** at atmospheric pressure." },
      { t: "key", title: "Evaporation", s: "The **slow** change of a liquid into vapour, only at its **surface**, at **any temperature below the boiling point**. For example, spilled water dries up on its own." },
      { t: "table", head: ["Boiling", "Evaporation"], rows: [
        ["At a fixed temperature (boiling point)", "At all temperatures"],
        ["Fast", "Slow"],
        ["Throughout the liquid (bubbles)", "Only at the surface"],
      ] },
    ],
  },
  {
    id: "pn8", category: "States of Matter", title: "Gaseous State", heading: "No Fixed Shape and No Fixed Volume",
    sub: "A gas fills all the space available.",
    blocks: [
      { t: "key", title: "Gas", s: "A state of matter with **no fixed shape** and **no fixed volume**. It **fills all the space available**." },
      { t: "dia", id: "pn_smoke" },
      { t: "ul", items: [
        "**Smoke** trapped in jar A, when opened into jar B, **spreads and fills both jars**. **Iodine vapour** in a closed jar shows the same.",
        "Smoke specks are **hit by invisible gas particles**, so their motion shows that **gas particles are moving**.",
        "Gases behave this way because the particles move **freely in all directions** and the attraction is **negligible**, so small that it can be ignored.",
      ] },
      { t: "key", title: "Fluids", s: "**Liquids and gases**, since both **flow** and have **no fixed shape**." },
      { t: "qa", items: [
        ["Why does smoke fill both jars when the lid is opened?", "Gas particles move **freely in all directions** and the attraction between them is **negligible**."],
        ["What are fluids?", "**Liquids and gases**, because both flow and have no fixed shape."],
      ] },
    ],
  },
  {
    id: "pn9", category: "Spacing and Movement", title: "Interparticle Spacing", heading: "Space Between the Particles of Gases, Liquids and Solids",
    sub: "Syringe, water level and closely packed solids.",
    blocks: [
      { t: "key", title: "Interparticle spacing", s: "The **empty space between the particles** of matter." },
      { t: "h", s: "Spacing in gases" },
      { t: "dia", id: "pn_syringe" },
      { t: "ul", items: [
        "**Air** in a closed syringe (thumb on the end) is easily pushed into a **smaller volume**. Gas particles have **large spaces** between them, which pressure can reduce.",
        "When the push stops, the particles spread and the **plunger moves back**.",
        "**Water** in the syringe hardly gets compressed: liquids are **practically incompressible** (cannot be pressed into a smaller volume).",
      ] },
      { t: "h", s: "Spacing in liquids" },
      { t: "dia", id: "pn_level" },
      { t: "ul", items: [
        "Adding sugar **raises the water level** (A to B). After dissolving, the level **falls a little** (to C).",
        "So the volume of the solution is **less than water plus sugar**: sugar particles fill **spaces between water particles**.",
        "**Sand does not dissolve**; it settles and takes up space, so the volume **rises**.",
      ] },
      { t: "h", s: "Spacing in solids" },
      { t: "p", s: "Solid particles are **very close together** with very little space between them. Small spaces still remain, and these spaces hold **nothing at all, not even air**." },
    ],
  },
];
