import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Nature of Matter: Elements, Compounds and Mixtures (NCERT Curiosity, Chapter 8). Topics 10 to 18: iron and sulfur,
// uses, minerals, Dhokra art, Important Differences, Important Facts, Activities, ideas to discuss and the mind map.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const EC_B: CTopic[] = [
  {
    id: "ec10", category: "Compounds", title: "Iron and Sulfur: Mixture and Compound", heading: "Sample A and Sample B",
    sub: "Same two elements, two very different substances.",
    blocks: [
      { t: "ol", items: [
        "Mix **5.6 g of iron filings** and **3.2 g of sulfur powder** on a watch glass. This is **Sample A**.",
        "Heat half of Sample A in a china dish, stirring, until a **black mass** forms. Cool it and grind it. This is **Sample B**.",
        "Compare colour and texture, move a **magnet** over each, and add **dilute hydrochloric acid** to each.",
      ] },
      { t: "eq", lines: ["Iron + Sulfur → Iron sulfide (on heating)"] },
      { t: "dia", id: "ec_ironsulfur" },
      { t: "p", s: "A **fixed ratio**: **5.6 g of iron** combines with **3.2 g of sulfur** to give **8.8 g of iron sulfide**." },
      { t: "table", head: ["Sample A (mixture)", "Sample B (compound)"], rows: [
        ["Black and yellow particles seen **separately**", "Same black colour and texture **throughout**"],
        ["Iron filings are **pulled by a magnet**", "**Not pulled** by a magnet"],
        ["Iron and sulfur **can be separated**", "Iron and sulfur **cannot be separated**"],
        ["Gas with acid: **hydrogen**, no smell, burns with a pop", "Gas with acid: **hydrogen sulfide**, smells like **rotten eggs**"],
      ] },
      { t: "eq", lines: ["Iron + Dilute hydrochloric acid → Iron chloride + Hydrogen", "Iron sulfide + Dilute hydrochloric acid → Iron chloride + Hydrogen sulfide"] },
      { t: "ul", items: [
        "In Sample A, sulfur does **not react** with the acid. It stays as a **yellow solid** at the bottom.",
        "The magnet has no effect on Sample B because the iron is **no longer free**. It has become part of a **new substance**.",
        "Never smell a gas directly. **Waft** it gently towards your nose.",
      ] },
      { t: "qa", items: [
        ["What new substance forms when iron and sulfur are heated?", "**Iron sulfide**, a black compound with properties different from iron and sulfur."],
        ["Why does a magnet not attract Sample B?", "The iron is **chemically combined** in iron sulfide, so it is no longer free iron."],
      ] },
    ],
  },
  {
    id: "ec11", category: "Uses", title: "Uses of Elements, Compounds and Mixtures", heading: "All Around Us, and the Key to Innovation",
    sub: "From bridges to vaccines.",
    blocks: [
      { t: "ul", items: [
        "**Air** (a mixture) is breathed by living beings.",
        "**Water** (a compound) is essential for life.",
        "**Iron and aluminium** (elements) are used to build bridges, buildings and vehicles.",
        "Chemists study how elements combine into compounds to make **life-saving medicines, vaccines and fertilisers**.",
        "Material scientists design **alloys** such as stainless steel, which is stronger and more durable than pure iron.",
        "**Wood, steel and concrete**, used as building materials, are all **mixtures**.",
      ] },
      { t: "note", title: "A step further: graphene aerogel", s: "A 'wonder' material made from **carbon**, said to be the **lightest material on Earth**. Even blades of grass can hold it up. It is highly **porous** (full of tiny holes), so it soaks up a lot and may be used to **clean oil spills** on sea and land. It is also useful for **energy-saving devices** and coatings for buildings." },
      { t: "qa", items: [
        ["Name a use of an alloy.", "**Stainless steel** is stronger and more durable than pure iron, so it is used for utensils and building."],
        ["Why may graphene aerogel clean oil spills?", "It is **highly porous**, so it has a **high absorbing capacity**."],
      ] },
    ],
  },
  {
    id: "ec12", category: "Minerals", title: "Minerals", heading: "Natural Solids with a Fixed Composition",
    sub: "Quartz, calcite, mica, pyroxene and olivine.",
    blocks: [
      { t: "key", title: "Mineral", s: "A **natural solid substance** found on the Earth, with a **fixed chemical composition**." },
      { t: "dia", id: "ec_minerals" },
      { t: "ul", items: [
        "Most minerals are **compounds**; a few are **pure elements**.",
        "Most rocks are **mixtures of minerals**, seen with the eyes, a magnifying glass or a microscope.",
        "**Native minerals** are pure elements, not compounds: **gold, silver, copper** (metals) and **sulfur, carbon** (non-metals).",
        "**Cement** is made from calcite, quartz, alumina and iron oxide. **Talcum powder** is made from the mineral **talc**. Many metals are obtained from minerals.",
      ] },
      { t: "qa", items: [
        ["What is a native mineral?", "A mineral that is a **pure element**, not a compound, such as gold or sulfur."],
        ["How is gold both a mineral and a metal?", "It is found naturally as a solid with a fixed composition (a **mineral**) and it is an element with metallic properties (a **metal**)."],
      ] },
    ],
  },
  {
    id: "ec13", category: "Uses", title: "Dhokra Art", heading: "Metals in Indian Art",
    sub: "A craft of Bihar and Odisha.",
    blocks: [
      { t: "p", s: "**Dhokra** is an old metal craft of **Bihar and Odisha** that makes figures of animals, people and nature, showing tribal creativity and tradition." },
      { t: "dia", id: "ec_dhokra" },
      { t: "ol", items: [
        "Shape the design in **beeswax**.",
        "Cover the wax model with **clay** to make a mould.",
        "Let the clay harden, then **melt the wax out**, leaving a hollow space.",
        "Fill the space with **molten brass or bronze**. These alloys make the figure strong and give it a shiny golden colour.",
      ] },
      { t: "qa", items: [
        ["Which alloys are used in Dhokra art?", "**Brass or bronze.**"],
      ] },
    ],
  },
  {
    id: "ec14", category: "Quick Revision", title: "Important Differences", heading: "Pairs That Are Easy to Mix Up",
    sub: "Mixture and compound, element and compound.",
    blocks: [
      { t: "table", head: ["Mixture", "Compound"], rows: [
        ["Components are **just mixed**, not chemically joined", "Elements are **chemically combined**"],
        ["Components in **any ratio**", "Elements in a **fixed ratio**"],
        ["Components **keep their properties**", "Properties are **new and different**"],
        ["Separated by **physical methods**", "Split only by **chemical methods**"],
        ["**Uniform or non-uniform**", "Always the **same throughout**"],
        ["Air, iron and sulfur (Sample A)", "Water, iron sulfide (Sample B)"],
      ] },
      { t: "table", head: ["Element", "Compound"], rows: [
        ["Made of **only one kind of atom**", "Made of **two or more kinds of atoms**"],
        ["Cannot be broken into simpler substances", "Can be broken into its elements by **chemical methods**"],
        ["Hydrogen, iron, gold", "Water, salt, sugar"],
      ] },
      { t: "table", head: ["Uniform mixture", "Non-uniform mixture"], rows: [
        ["Components cannot be seen separately", "Components can be seen separately"],
        ["Same throughout", "Composition differs from part to part"],
        ["Air, vinegar, brass", "Sand and water, oil and water"],
      ] },
    ],
  },
  {
    id: "ec15", category: "Quick Revision", title: "Important Facts", heading: "Facts to Remember",
    sub: "Answers to the questions at the end of the chapter.",
    blocks: [
      { t: "ul", items: [
        "In A + B → C, if A and B cannot be broken down, **A and B are elements** and **C is a compound** with a fixed composition.",
        "'Air is a mixture' and 'a mixture forms when substances mix without any chemical change': **both true, and the reason explains the assertion**.",
        "Water differs from its elements: **hydrogen burns** and **oxygen helps burning**, but **water puts out fire**; hydrogen and oxygen are gases, but water is a **liquid** at room temperature.",
        "**Carbon dioxide, iron, oxygen and sugar** are all **pure substances**. Water and air are **not elements**. **Air and brass** are **uniform** mixtures, and minerals are mostly compounds, not mixtures.",
        "**Iron + moist air → iron oxide:** iron is an element, moist air a mixture, iron oxide a compound.",
        "**Magnesium + oxygen → magnesium oxide:** magnesium and oxygen are elements, magnesium oxide is a compound.",
      ] },
      { t: "table", head: ["Group", "Substances"], rows: [
        ["Elements", "Aluminium, gold, oxygen, nitrogen, sulfur, hydrogen"],
        ["Compounds", "Carbon dioxide, magnesium oxide, rust, iron sulfide, glucose, water, sodium chloride, baking soda"],
        ["Mixtures", "Sand, seawater, muddy water, air, fruit juice"],
      ] },
      { t: "ul", items: [
        "All the **elements and compounds** above are **pure substances**.",
        "A substance **cannot be both an element and a compound**: an element cannot be broken down, but a compound can always be split into its elements.",
        "If **water were a mixture** of hydrogen and oxygen, it would catch fire easily, could explode, could not put out fires and could not be drunk.",
        "**Iron filings in dilute hydrochloric acid:** Gas A is **hydrogen**. Iron + Dilute hydrochloric acid → Iron chloride + Hydrogen.",
        "Compounds made only of **non-metals**: **water** (drinking, cleaning), **carbon dioxide** (plants make food, fire extinguishers, soda water) and **sugar** (food, sweets).",
      ] },
    ],
  },
  {
    id: "ec16", category: "Activities", title: "Activities", heading: "Five Activities",
    sub: "Aim, steps, observation and conclusion.",
    blocks: [
      { t: "act", title: "Activity 1: Carbon dioxide in air",
        steps: ["Fill a glass tumbler **half with water** and slowly add a little **calcium oxide** (quick lime). It reacts strongly and gives out heat, so handle with care.", "Stir to make **lime water** and **filter** it.", "Leave the colourless lime water in a **petri dish** for a few hours, stirring now and then."],
        see: ["The lime water turns **milky**."],
        why: ["Carbon dioxide in air reacts with lime water to form white **calcium carbonate**, so **air contains carbon dioxide**."] },
      { t: "act", title: "Activity 2: Dust in air",
        steps: ["Take a clean **black sheet of paper** free of dust.", "Leave it near an **open window** or in a garden for a few hours.", "Look at it with a **magnifying glass**."],
        see: ["Tiny particles **settle on the sheet**."],
        why: ["**Dust particles** are suspended in air. They are **pollutants**, not a true part of air."] },
      { t: "act", title: "Activity 3: Passing electricity through water (by the teacher)",
        steps: ["Add a few drops of **dilute sulfuric acid** to water and fill two small test tubes with it.", "Place a **9 V battery** in the beaker and turn the water-filled tubes upside down over its two terminals.", "Wait **10 to 15 minutes**, then test each gas with a burning candle at a safe distance."],
        see: ["Bubbles form at both terminals; one tube collects **double** the gas. One gas burns with a **pop** (hydrogen), the other makes the flame **brighter** (oxygen)."],
        why: ["Water is a **compound** of the elements **hydrogen and oxygen**."] },
      { t: "act", title: "Activity 4: Heating sugar (with a teacher)",
        steps: ["Put a teaspoon of **sugar** in a boiling tube.", "Heat it **gently** over a spirit lamp, holding the tube with a holder.", "Scoop the black residue onto a watch glass."],
        see: ["Sugar turns **brown**, then **black**; **water droplets** appear near the open end; **charcoal (carbon)** is left."],
        why: ["Sugar breaks down into carbon and water, so it is a **compound** of carbon, hydrogen and oxygen."] },
      { t: "act", title: "Activity 5: Mixture and compound of iron and sulfur (demonstration)",
        steps: ["Mix **5.6 g iron filings** and **3.2 g sulfur powder** (Sample A). Do it in a well-ventilated place and do not inhale the gases.", "Heat half of it in a china dish until a **black mass** forms; cool and grind it (Sample B).", "Compare colour and texture, test both with a **magnet**, and add **dilute hydrochloric acid** to a little of each, wafting the gas gently."],
        see: ["Sample A: black and yellow particles, **iron pulled by the magnet**, odourless gas. Sample B: **uniform black**, **no pull**, **rotten egg smell** gas."],
        why: ["Sample A is a **mixture** whose components keep their properties; Sample B (iron sulfide) is a **new compound** with new properties."] },
    ],
  },
  {
    id: "ec17", category: "Quick Revision", title: "Think, Discuss and Design", heading: "Discover, Design and Debate",
    sub: "Ideas from the end of the chapter.",
    blocks: [
      { t: "ul", items: [
        "Make **comic strips** from real-life examples to show the difference between elements, compounds and mixtures.",
        "Search for the **discovery** of elements such as phosphorus and sodium, the compound **penicillin**, and mixtures such as brass, bronze and stainless steel.",
        "**Read labels** on detergents or snacks and list the mixtures and compounds they contain.",
        "**Role play:** a group acts as an element, a compound or a mixture and debates which is the most important.",
      ] },
      { t: "note", title: "Think about it", s: "Which entities in the opening picture are **matter** and which are not? Light, heat, electricity, thoughts and emotions are important parts of our world, but they are **not made of matter**." },
    ],
  },
  {
    id: "ec18", category: "Quick Revision", title: "Mind Map and Quick Revision", heading: "The Whole Chapter on One Page",
    sub: "Read this once the night before a test.",
    blocks: [
      { t: "mindmap" },
      { t: "table", head: ["Idea", "In simple words"], rows: [
        ["Mixture", "Two or more substances mixed; each keeps its properties; physical separation"],
        ["Uniform and non-uniform", "Cannot or can be seen separately"],
        ["Alloy", "Uniform mixture of metals, such as brass, bronze, stainless steel"],
        ["Air", "Uniform mixture of nitrogen, oxygen, argon, carbon dioxide, water vapour"],
        ["Pure substance", "Only one type of particle: an element or a compound"],
        ["Element", "Cannot be broken down; made of identical atoms"],
        ["Compound", "Elements chemically combined in a fixed ratio; new properties"],
        ["Water", "Hydrogen and oxygen in the ratio 2 : 1"],
        ["Iron sulfide", "Compound formed on heating the mixture of iron and sulfur"],
        ["Mineral", "Natural solid with a fixed composition; native minerals are elements"],
      ] },
    ],
  },
];
