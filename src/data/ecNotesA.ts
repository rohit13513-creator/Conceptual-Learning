import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Nature of Matter: Elements, Compounds and Mixtures (NCERT Curiosity, Chapter 8). Topics 1 to 9: matter,
// mixtures, alloys, air, types of mixtures, pure substances, elements, and the compounds water, salt and sugar.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const EC_A: CTopic[] = [
  {
    id: "ec1", category: "Matter", title: "What Is Matter?", heading: "Matter and How It Is Classified",
    sub: "The staircase, the air, the water in your bottle.",
    blocks: [
      { t: "key", title: "Matter", s: "Anything that has **mass** and **takes up space**." },
      { t: "ul", items: [
        "Air, water, food, clothes, trees, a ball and a staircase are all **matter**.",
        "Matter is made of **tiny particles**.",
        "Most things around us are **not one single substance**. They are two or more substances **mixed together**.",
      ] },
      { t: "note", title: "What is not matter", s: "**Light, heat and electricity**, and **thoughts and emotions**, have no mass and take up no space, so they are **not matter**." },
      { t: "dia", id: "ec_classify" },
      { t: "qa", items: [
        ["Is air matter?", "Yes. Air has **mass** and **takes up space**."],
        ["Name two things that are not matter.", "**Light** and **heat** (also electricity, thoughts and emotions)."],
      ] },
    ],
  },
  {
    id: "ec2", category: "Mixtures", title: "What Are Mixtures?", heading: "Mixing Substances Without Changing Them",
    sub: "Poha, sprout salad, soups and lemonade.",
    blocks: [
      { t: "key", title: "Mixture", s: "Two or more substances mixed together, where **each substance keeps its own properties**." },
      { t: "ul", items: [
        "The individual substances in a mixture are its **components**.",
        "The components **do not react chemically** with each other.",
        "Examples: **poha**, **sprout salad**, **sugar dissolved in water**, soups and lemonade.",
        "In daily language a component can itself be a mixture (poha, sprout salad). In **science**, every component of a mixture must be a **pure substance**, such as sugar or common salt in water.",
      ] },
      { t: "dia", id: "ec_mixtypes" },
      { t: "table", head: ["Non-uniform mixture", "Uniform mixture"], rows: [
        ["Components can be **seen separately** with the eyes or a magnifying glass", "Components **cannot be seen separately**, even with a microscope"],
        ["Composition **differs** from part to part", "**Same throughout**, evenly distributed"],
        ["Sprout salad, sand and water, oil and water", "Air, sugar solution, vinegar, brass"],
      ] },
      { t: "qa", items: [
        ["What is a mixture?", "Two or more substances mixed together, each **keeping its own properties**, without reacting chemically."],
        ["What are the components of a mixture?", "The **individual substances** that make up the mixture."],
        ["Is sugar dissolved in water uniform or non-uniform?", "**Uniform**, because the sugar and water particles cannot be seen separately."],
      ] },
    ],
  },
  {
    id: "ec3", category: "Mixtures", title: "Alloys", heading: "Uniform Mixtures of Metals",
    sub: "Stainless steel, brass and bronze.",
    blocks: [
      { t: "key", title: "Alloy", s: "A **uniform mixture of metals** (sometimes with a little non-metal such as carbon), so evenly mixed that the parts cannot be seen." },
      { t: "table", head: ["Alloy", "Made of"], rows: [
        ["Stainless steel", "Iron, nickel, chromium and a small amount of carbon"],
        ["Brass", "Copper and zinc"],
        ["Bronze", "Copper and tin"],
      ] },
      { t: "dia", id: "ec_alloys" },
      { t: "p", s: "**Stainless steel** is stronger and lasts longer than pure iron." },
      { t: "note", title: "Our scientific heritage", s: "**Mishraloha** was the ancient Indian name for a mixture of two or more metals whose properties differ from those of the metals in it. Texts such as the **Charaka Samhita**, **Susruta Samhita**, **Rasaratna Samucchaya** and **Rasa Jala Nidhi** mention alloys used as medicine. **Kamsya** (bronze) was made of **copper (Tamra, 4 parts)** and **tin (Vanga, 1 part)** and was used to improve digestion and immunity. So 100 g of Kamsya holds **80 g of copper and 20 g of tin**." },
      { t: "qa", items: [
        ["What is an alloy?", "A **uniform mixture of metals**, so evenly mixed that the parts cannot be seen."],
        ["What is bronze made of?", "**Copper and tin.** The ancient Kamsya had 4 parts of copper to 1 part of tin."],
      ] },
    ],
  },
  {
    id: "ec4", category: "Mixtures", title: "Is Air a Mixture?", heading: "Air: A Uniform Mixture of Gases",
    sub: "Nitrogen, oxygen, argon, carbon dioxide and water vapour.",
    blocks: [
      { t: "key", title: "Air", s: "A **uniform mixture** of mainly **nitrogen, oxygen, argon, carbon dioxide and water vapour**." },
      { t: "dia", id: "ec_air" },
      { t: "ul", items: [
        "**Nitrogen** is about **78%** of air and does not take part in burning.",
        "**Oxygen** is needed by most living beings to stay alive, and it helps in burning.",
        "**Water vapour** turns into tiny droplets when warm air touches a cool surface.",
        "**Carbon dioxide** turns lime water milky.",
      ] },
      { t: "eq", lines: ["Calcium hydroxide + Carbon dioxide → Calcium carbonate + Water"] },
      { t: "dia", id: "ec_lime" },
      { t: "p", s: "Calcium carbonate is made of tiny white particles that **do not dissolve**, and these make the lime water **milky**." },
      { t: "dia", id: "ec_dust" },
      { t: "note", title: "Dust in air", s: "Tiny particles seen shining in a beam of sunlight are **dust**. Dust is **not a true part of air**. It is a **pollutant**, and its kind and amount change from place to place and from time to time." },
      { t: "note", title: "A step further", s: "The major air pollutants are **particulate matter** (dust, soot) and gases such as **carbon monoxide, ozone, nitrogen dioxide and sulfur dioxide**. The **Air Quality Index (AQI)** describes how clean or polluted the air is." },
      { t: "qa", items: [
        ["Why is air a mixture?", "It is made of **several gases** mixed together without a chemical change, and each gas keeps its own properties."],
        ["How does lime water show carbon dioxide in air?", "It turns **milky** because carbon dioxide reacts with calcium hydroxide to form calcium carbonate."],
      ] },
    ],
  },
  {
    id: "ec5", category: "Mixtures", title: "Types of Mixtures and Separation", heading: "Mixtures by the State of Their Components",
    sub: "Gas, liquid and solid, in pairs.",
    blocks: [
      { t: "table", head: ["Mixture type", "Example", "Uniform or non-uniform"], rows: [
        ["Gas and gas", "Air", "Uniform"],
        ["Gas and liquid", "Soda water (aerated water); oxygen dissolved in water", "Uniform"],
        ["Solid and gas", "Carbon particles in air", "Non-uniform"],
        ["Liquid and liquid", "Vinegar (acetic acid in water)", "Uniform"],
        ["Liquid and liquid", "Oil and water", "Non-uniform"],
        ["Solid and liquid", "Seawater", "Uniform"],
        ["Solid and liquid", "Sand and water", "Non-uniform"],
        ["Solid and solid", "Alloys", "Uniform"],
        ["Solid and solid", "Baking powder (baking soda and tartaric acid)", "Non-uniform"],
      ] },
      { t: "note", title: "Separation of mixtures", s: "In daily life we separate a mixture to **get the useful component** and throw away the rest. In **science** we separate a mixture to **obtain pure substances**." },
      { t: "qa", items: [
        ["Give an example of a gas and liquid mixture.", "**Soda water**, or oxygen dissolved in water."],
        ["Why do scientists separate mixtures?", "To obtain **pure substances**."],
      ] },
    ],
  },
  {
    id: "ec6", category: "Pure Substances", title: "What Are Pure Substances?", heading: "Two Meanings of the Word Pure",
    sub: "Pure milk and pure ghee are still mixtures in science.",
    blocks: [
      { t: "key", title: "Pure substance", s: "Matter made of **only one type of particle**. It **cannot be separated into other kinds of matter by any physical process**. All its particles behave in the same way." },
      { t: "table", head: ["Pure in daily use", "Pure in science"], rows: [
        ["Means **unadulterated**: nothing cheap added", "Means **only one substance** is present"],
        ["Milk, ghee and spices sold as pure", "Water, sugar, gold, oxygen"],
        ["A pure product may still be a **mixture**", "Even milk or ghee counts as **impure**"],
      ] },
      { t: "note", title: "Adulteration", s: "Adding **cheaper or poor-quality substances** to a product, to increase its quantity or cut its cost. It lowers the quality and can harm health." },
      { t: "ul", items: [
        "**Milk, packed fruit juice and soil** are **mixtures**.",
        "**Baking soda and sugar** are **pure substances** (compounds).",
        "Pure substances are of **two types: elements and compounds**.",
      ] },
      { t: "qa", items: [
        ["What is a pure substance in science?", "Matter made of **only one type of particle** that cannot be separated by any physical process."],
        ["Is pure milk a pure substance in science?", "No. Milk is made of **more than one substance**, so it is a **mixture**."],
      ] },
    ],
  },
  {
    id: "ec7", category: "Pure Substances", title: "Elements", heading: "The Building Blocks of All Matter",
    sub: "Hydrogen, oxygen, gold, silver, sulfur and carbon.",
    blocks: [
      { t: "key", title: "Element", s: "A pure substance that **cannot be broken down into simpler substances**. Elements are the **building blocks of all matter**." },
      { t: "ul", items: [
        "An element is made of identical particles called **atoms**. The atoms of one element are **different from the atoms of any other element**.",
        "A **molecule** is a stable particle formed when **two or more atoms join**.",
        "The atoms of most elements **cannot exist alone**, so they join to form molecules: **two hydrogen atoms** make one hydrogen molecule and **two oxygen atoms** make one oxygen molecule.",
      ] },
      { t: "dia", id: "ec_particles" },
      { t: "table", head: ["Type", "Examples"], rows: [
        ["Metals", "Gold, silver, magnesium, iron, aluminium"],
        ["Non-metals", "Carbon, sulfur, hydrogen, oxygen"],
        ["Metalloids (between metals and non-metals)", "Silicon, boron"],
      ] },
      { t: "ul", items: [
        "**118** elements are known at present, and most are **solids**.",
        "**11** elements are **gases** at room temperature, all non-metals (oxygen, helium, nitrogen).",
        "Only **2** elements are **liquids** at room temperature: **mercury** (a metal) and **bromine** (a non-metal).",
        "**Gallium and caesium** are solids that melt at about **30 °C (303 K)**.",
        "More than **45 elements** (aluminium, copper, silicon, cobalt, lithium, gold, silver) are used to make a mobile phone.",
      ] },
      { t: "qa", items: [
        ["What is an element?", "A pure substance that **cannot be broken down** into simpler substances."],
        ["Which two elements are liquid at room temperature?", "**Mercury** (a metal) and **bromine** (a non-metal)."],
      ] },
    ],
  },
  {
    id: "ec8", category: "Compounds", title: "Compounds: Water", heading: "Passing Electricity Through Water",
    sub: "Water gives hydrogen and oxygen.",
    blocks: [
      { t: "key", title: "Compound", s: "A pure substance formed when **two or more elements combine chemically in a fixed ratio**. Its properties are **completely different** from those of its elements, and its elements **cannot be separated by physical methods**." },
      { t: "dia", id: "ec_electro" },
      { t: "ol", items: [
        "Fill a beaker two-thirds with water and add a few drops of **dilute sulfuric acid**.",
        "Fill two small test tubes with this water and place them upside down over the two terminals of a **9 V battery** (never a lithium-ion battery).",
        "After 10 to 15 minutes, **gas bubbles** collect in both tubes. One tube holds **double** the gas of the other.",
      ] },
      { t: "eq", lines: ["Water → Hydrogen + Oxygen"] },
      { t: "dia", id: "ec_gastests" },
      { t: "ul", items: [
        "**Hydrogen** burns with a **pop** sound near a burning candle.",
        "**Oxygen** makes the candle flame **glow brighter**.",
        "The gases are **not water vapour**, or they would have condensed back into water.",
        "In water, hydrogen and oxygen atoms are in the ratio **2 : 1**.",
        "Hydrogen is a **fuel**, oxygen **helps burning**, but water **puts out fire**.",
      ] },
      { t: "p", s: "The particles of hydrogen and oxygen in water are so tightly attached that **no physical method** can separate them. Splitting water is a **chemical change**, since new substances form." },
      { t: "qa", items: [
        ["What is a compound?", "A pure substance made when **elements combine chemically in a fixed ratio**, with properties **different** from the elements."],
        ["What is the ratio of hydrogen to oxygen atoms in water?", "**2 : 1**."],
      ] },
    ],
  },
  {
    id: "ec9", category: "Compounds", title: "Compounds: Salt and Sugar", heading: "Common Salt and Sugar Are Compounds",
    sub: "A soft metal and a hazardous gas make table salt.",
    blocks: [
      { t: "dia", id: "ec_watersalt" },
      { t: "p", s: "**Common salt (sodium chloride)** is a compound of **sodium** (a soft metal) and **chlorine** (a hazardous gas) in the ratio **1 : 1**. Yet salt is harmless, adds taste and is needed for life." },
      { t: "ul", items: [
        "Salt can be separated from **salt water** by **evaporation**, a physical process, because salt water is a **mixture**.",
        "But salt itself **cannot be split** into sodium and chlorine by any physical process.",
      ] },
      { t: "h", s: "Heating sugar" },
      { t: "dia", id: "ec_sugarheat" },
      { t: "ul", items: [
        "On heating, sugar turns **brown**, then **black** (it chars).",
        "**Water droplets** form near the open end of the tube, and black **carbon (charcoal)** is left behind.",
        "The water came **from the sugar and not from the air**, because the tube was being heated.",
        "Water has hydrogen and oxygen, so **sugar has carbon, hydrogen and oxygen**. Sugar is a **compound**, not an element.",
      ] },
      { t: "qa", items: [
        ["Is it possible to separate sodium chloride into its elements by a physical process?", "No. Only a **chemical change** can split it."],
        ["What does the heating of sugar show?", "Sugar breaks down into **carbon and water**, so it is a **compound** of carbon, hydrogen and oxygen."],
      ] },
    ],
  },
];
