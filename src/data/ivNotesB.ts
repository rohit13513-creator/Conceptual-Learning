import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, The Invisible Living World: Beyond Our Naked Eye (NCERT Curiosity, Chapter 2). Topics 11 to 21: decomposition and
// manure, biogas, yeast, Lactobacillus, Rhizobium, microalgae, cells of microorganisms, the cell as the unit of life, Important
// Differences and Facts, Activities and the mind map.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const IV_B: CTopic[] = [
  {
    id: "iv11", category: "Microorganisms in Daily Life", title: "Cleaning the Environment", heading: "Decomposition and Manure",
    sub: "Why dead plants do not pile up.",
    blocks: [
      { t: "key", title: "Decomposition", s: "The **breaking down of complex substances** of dead plants, animals and wastes **into simple, nutrient-rich substances** by microorganisms. **Bacteria and fungi in the soil** do this." },
      { t: "dia", id: "iv_manure" },
      { t: "ul", items: [
        "The nutrients go **back to the soil** and help plants grow. Dead animal bodies and animal waste like dung are also decomposed, so microbes **recycle waste and clean the environment**.",
        "**Manure** is a **dark-coloured, nutrient-rich material** formed when microbes decompose plant and animal waste. It **increases the fertility of soil**. Gardeners put dry leaves and plant waste in pits to make natural manure.",
        "Manure forms best at a suitable temperature and moisture. **Mixing dry leaves with kitchen waste adds air** and balances moisture, so microbes make manure faster.",
        "Without microorganisms, **dead plants, animals and waste would pile up**, and nutrients would not return to the soil.",
      ] },
      { t: "qa", items: [
        ["What is manure?", "A **dark, nutrient-rich material** made when microbes decompose plant and animal waste."],
        ["Why are dry leaves mixed with kitchen waste?", "They **add air** and balance moisture, so manure forms faster."],
      ] },
    ],
  },
  {
    id: "iv12", category: "Microorganisms in Daily Life", title: "Biogas", heading: "Fuel from Dung and Plant Waste",
    sub: "A. M. Chakrabarty and oil-eating bacteria.",
    blocks: [
      { t: "key", title: "Biogas", s: "A **fuel gas, mainly methane** (with some carbon dioxide), made by microorganisms from **animal dung and plant waste**." },
      { t: "ul", items: [
        "Many bacteria live where there is **no oxygen**. They decompose plant and animal waste and household wastewater and release the gas mixture.",
        "Biogas is used as fuel for **cooking, heating, making electricity** and even **running vehicles**.",
        "One of India's **oldest biogas plants** was set up in the **late 1850s**.",
      ] },
      { t: "note", title: "Be a scientist: A. M. Chakrabarty", s: "**Ananda Mohan Chakrabarty (1938 to 2020)**, an Indian-American scientist, studied bacteria. In **1971** he made a new type of bacterium that could **break down oil spills**. It received a **patent in 1980**. A **patent** is a legal right that stops others from copying, using or selling an invention without permission. His work showed that **microbes can help solve pollution problems**." },
      { t: "qa", items: [
        ["Which gas is the main part of biogas?", "**Methane**."],
        ["What did Chakrabarty make?", "A **bacterium that breaks down oil spills**."],
      ] },
    ],
  },
  {
    id: "iv13", category: "Microorganisms and Food", title: "Yeast and Fermentation", heading: "Why Dough Rises",
    sub: "Carbon dioxide bubbles and a little alcohol.",
    blocks: [
      { t: "dia", id: "iv_yeast" },
      { t: "ul", items: [
        "**Yeast** is a **unicellular fungus** that grows well in **warm conditions**. Like other organisms, it **respires and breaks down sugar** for energy.",
        "**Carbon dioxide** is released, which forms bubbles and makes the dough **soft, fluffy and larger**. A small amount of **alcohol** is also made, which gives the dough a different smell.",
        "Yeast is used to make **bread, cakes and pastries** (also idlis, dosas and bhaturas). **Sugar** is added as food for the yeast, and **warm water** helps it grow. **Dough without yeast does not rise.**",
      ] },
      { t: "key", title: "Fermentation", s: "The **change of sugar into a gas, alcohol or acid** by microbes." },
      { t: "ol", items: [
        "In a warm sugar solution with yeast, the solution **bubbles and smells of alcohol**.",
        "The carbon dioxide made can **fill a balloon** fixed on the test tube.",
        "Passed into **lime water**, the gas turns it **milky**, which shows it is carbon dioxide.",
        "**Without yeast**, no gas is formed and the lime water stays clear.",
      ] },
      { t: "qa", items: [
        ["What is yeast?", "A **unicellular fungus**."],
        ["How do we test the gas made by yeast?", "It turns **lime water milky**, so it is **carbon dioxide**."],
      ] },
    ],
  },
  {
    id: "iv14", category: "Microorganisms and Food", title: "Lactobacillus and Curd", heading: "Lactic Acid Makes Curd Sour",
    sub: "Why curd does not set in a refrigerator.",
    blocks: [
      { t: "dia", id: "iv_curd" },
      { t: "ul", items: [
        "**Lactobacillus** is a **bacterium** present in curd. It feeds on the **sugar in milk (lactose)**, multiplies and **ferments milk into curd**.",
        "It makes **lactic acid**, which makes curd **sour** (yeast makes alcohol instead).",
        "It grows well in **warm conditions**, so milk sets into curd in a warm place but **not in a refrigerator**.",
        "Curd **left out for a day becomes more sour**, as the bacteria keep making lactic acid.",
        "Lactobacillus and some other bacteria also ferment **idli and dosa batter** and **bhatura dough**. **Fermented soya bean** and **fermented bamboo shoots** are traditional foods in some parts of India.",
      ] },
      { t: "qa", items: [
        ["Which bacterium turns milk into curd?", "**Lactobacillus**."],
        ["Why does curd become more sour when left out for a day?", "The bacteria **keep multiplying and making lactic acid**."],
      ] },
    ],
  },
  {
    id: "iv15", category: "Microorganisms and Food", title: "Rhizobium and Soil Fertility", heading: "Bacteria in Root Nodules",
    sub: "Why bean farmers need no nitrogen fertiliser.",
    blocks: [
      { t: "dia", id: "iv_rhizobium" },
      { t: "key", title: "Rhizobium", s: "A **bacterium** that lives in swollen parts called **root nodules** on the roots of **legumes** (beans, peas and lentils). It **traps nitrogen from the air** and makes it usable for plants." },
      { t: "ul", items: [
        "So legumes grow well **without chemical (nitrogen) fertilisers**.",
        "**Crop rotation** is growing legumes between other crops. It **naturally increases nitrogen** in the soil and keeps it healthy for the next crop.",
        "A wheat farmer needs nitrogen fertiliser, but a **bean farmer may not**, because Rhizobium in the bean roots supplies nitrogen.",
      ] },
      { t: "qa", items: [
        ["Where does Rhizobium live?", "In **root nodules** of **legume** plants."],
        ["Why does a bean farmer need less fertiliser?", "Rhizobium **traps nitrogen from the air** for the plant."],
      ] },
    ],
  },
  {
    id: "iv16", category: "Microorganisms and Food", title: "Microalgae and Spirulina", heading: "Tiny Plant-like Organisms, Half the Earth's Oxygen",
    sub: "A superfood you can grow.",
    blocks: [
      { t: "p", s: "**Microalgae** are microscopic plant-like organisms living in water, soil, air and even on trees. They **make their own food using sunlight**." },
      { t: "dia", id: "iv_algae" },
      { t: "ol", items: [
        "They release oxygen and produce **more than half of the Earth's oxygen**.",
        "They are **food for many water animals**.",
        "Some, like **Spirulina, Chlorella and diatoms**, are used as health supplements and medicines.",
        "They help **clean water**.",
        "They are used to make **biofuel**.",
      ] },
      { t: "p", s: "**Pollution, climate change and habitat destruction** threaten microalgae, so they must be **conserved** to protect the environment and keep the oxygen balance." },
      { t: "h", s: "Spirulina" },
      { t: "ul", items: [
        "Spirulina is called a **superfood**: **more than 60% protein** by weight, little fat and sugar, and a good source of **vitamin B12**. Farming it is a good way to earn a living.",
        "It is grown in six steps: a **clear glass tank** in a bright place away from direct sunlight; cover with a **shade net** or keep at a moderate temperature; fill with **pond water**; add **living Spirulina**; **stir twice a week**; and after **3 to 6 weeks** harvest by **filtering through a fine cloth**.",
      ] },
      { t: "qa", items: [
        ["How much of the Earth's oxygen do microalgae produce?", "**More than half**."],
        ["Why is Spirulina called a superfood?", "It is **rich in protein (over 60%)**, low in fat and sugar and a source of **vitamin B12**."],
      ] },
    ],
  },
  {
    id: "iv17", category: "Cells of Microorganisms", title: "Cells of Microorganisms", heading: "Bacteria Have a Nucleoid, Not a Nucleus",
    sub: "Comparing animal, plant and bacterial cells.",
    blocks: [
      { t: "p", s: "Many microorganisms are made of a **single cell**. Microbes have cells too, but with some differences." },
      { t: "ul", items: [
        "**All microbes**: cells are covered by a **cell membrane**.",
        "**Fungi**: have a **cell wall** but **no chloroplasts**, so they cannot make their own food.",
        "**Bacteria**: have a cell wall but **no well-defined nucleus and no nuclear membrane**.",
        "The **nucleoid** is the region in a bacterial cell where the genetic material lies, **without a covering membrane**. This makes bacteria different from yeast, protozoa, algae, fungi, plants and animals.",
        "Fungi can be **unicellular** (yeast) or **multicellular** (mould).",
      ] },
      { t: "dia", id: "iv_bactcell" },
      { t: "qa", items: [
        ["What is a nucleoid?", "The region in a bacterial cell where the **genetic material lies without a membrane**."],
        ["Why can fungi not make their own food?", "They have **no chloroplasts**."],
      ] },
    ],
  },
  {
    id: "iv18", category: "Cells of Microorganisms", title: "The Cell as the Basic Unit of Life", heading: "All Life Processes Happen in Cells",
    sub: "Not all microbes are helpful.",
    blocks: [
      { t: "ul", items: [
        "The bodies of **all living beings are made of cells**, and **all life processes happen in cells**.",
        "A single cell has **all the parts needed** to carry out life processes. In **unicellular** organisms, **one cell does everything**. In **multicellular** organisms, cells **share the work and cooperate**.",
        "So the **cell is the basic unit of life**.",
        "Not all microbes are helpful: some cause **diseases in plants, animals and humans**.",
      ] },
      { t: "qa", items: [
        ["Why is the cell called the basic unit of life?", "Every living being is made of cells and **all life processes happen in cells**."],
      ] },
    ],
  },
  {
    id: "iv19", category: "Quick Revision", title: "Important Differences", heading: "Pairs That Are Easy to Mix Up",
    sub: "Plant cell and animal cell, yeast and Lactobacillus.",
    blocks: [
      { t: "table", head: ["Plant cell", "Animal cell"], rows: [
        ["Has a **cell wall** outside the cell membrane", "**No cell wall**"],
        ["Has **plastids** such as chloroplasts", "**No plastids**"],
        ["Has **one large vacuole**", "Vacuoles **absent or small**"],
        ["Usually **rectangular**, with a fixed shape", "Usually **round or irregular**"],
        ["Example: onion peel cell", "Example: human cheek cell"],
      ] },
      { t: "table", head: ["Yeast", "Lactobacillus"], rows: [
        ["A **fungus**", "A **bacterium**"],
        ["Breaks down **sugar (from flour)**", "Breaks down **lactose (milk sugar)**"],
        ["Makes **carbon dioxide and alcohol**", "Makes **lactic acid**"],
        ["Used for **bread, cakes, pastries**", "Used for **curd, idli, dosa**"],
      ] },
    ],
  },
  {
    id: "iv20", category: "Quick Revision", title: "Important Facts", heading: "Facts to Remember",
    sub: "Answers to the questions at the end of the chapter.",
    blocks: [
      { t: "ul", items: [
        "**Cell membrane and cytoplasm** are found in plant, animal and bacterial cells. **Chloroplast** is found **only in plant cells**. **Nucleoid** is found **only in bacterial cells**.",
        "**Yeast in sugar solution** produces **carbon dioxide**, which inflates a balloon. The gas turns **lime water milky**. Without yeast, no gas forms and lime water stays clear.",
        "**Bean crops do not need nitrogen fertiliser** because **Rhizobium** in their root nodules fixes nitrogen from the air.",
        "**Kitchen waste mixed with dried leaves** turns into compost faster: dry leaves bring **air** and balance moisture, helping decomposition.",
        "**Bacteria live in every environment** and in the gut; **yeast** makes bread soft; **Rhizobium** lives in the roots of pulse crops.",
        "Microorganisms need a **suitable temperature, air and moisture**. Bread near a sink gets mould faster than bread in a refrigerator.",
        "**Curd left out becomes more sour** because Lactobacillus keeps multiplying and making lactic acid at room temperature.",
        "**Without yeast**, sugar solution does not ferment, so no gas is formed and lime water stays clear.",
      ] },
    ],
  },
  {
    id: "iv21", category: "Activities", title: "Activities", heading: "Nine Activities",
    sub: "Aim, steps, observation and conclusion.",
    blocks: [
      { t: "act", title: "Activity 1: Water-filled flask as a magnifier",
        steps: ["Fill a **round-bottom glass flask** with water and close it with a cork.", "Place it on an open page and look at the letters through it.", "Then look at an ant through a real magnifying glass."],
        see: ["The **letters look larger**, and the ant's body parts are seen clearly."],
        why: ["A **curved, water-filled flask acts like a magnifying glass**."] },
      { t: "act", title: "Activity 2: Onion peel cells (teacher demonstration)",
        steps: ["Wash an onion, cut it and pull out the **thin inner peel** with forceps.", "Keep the peel in a few drops of **safranin for 30 seconds**; rinse with water using a thin brush.", "Place it on a slide, add a drop of **glycerin**, and lower a coverslip slowly with a needle at about **45 degrees** so that no air bubbles are trapped.", "Wipe extra glycerin with blotting paper and observe under a microscope."],
        see: ["**Nearly rectangular cells**, closely packed with no gaps, each with a **cell wall and a nucleus**."],
        why: ["Plants are made of cells, arranged **like bricks in a wall**."] },
      { t: "act", title: "Activity 3: Human cheek cells",
        steps: ["Rinse the mouth and **gently scrape the inside of the cheek** with the blunt end of a clean toothpick.", "Spread the material in a drop of water on a slide.", "Add a drop of **methylene blue**; after one minute add a drop of glycerin.", "Cover with a coverslip, remove extra glycerin and observe."],
        see: ["**Thin, flat, polygon-shaped cells** with a nucleus, cytoplasm and cell membrane, but **no cell wall**."],
        why: ["Animals are made of cells, which **lack a cell wall**."] },
      { t: "act", title: "Activity 4: Pond water and soil suspension",
        steps: ["Put a drop of **pond or stagnant water** on a slide, cover it and observe.", "Stir some moist soil (collected with a **spoon or gloves**) in water and let it settle.", "Put a drop from the top layer on a slide, cover it and observe."],
        see: ["**Amoeba, Paramecium, algae, fungi and bacteria** are seen; many of them move."],
        why: ["Water and soil are **full of tiny living beings** that cannot be seen with the naked eye."] },
      { t: "act", title: "Activity 5: Making manure",
        steps: ["Fill a container halfway with **garden soil**.", "Add **fruit and vegetable peels** and cover them with a layer of soil.", "Leave it for **2 to 3 weeks** and observe."],
        see: ["The peels turn into a **dark-coloured material**."],
        why: ["**Bacteria and fungi in the soil** decompose waste into manure."] },
      { t: "act", title: "Activity 6: Effect of yeast on dough",
        steps: ["Take **200 g of flour with a pinch of sugar** in two bowls, A and B.", "Add a little **yeast powder only to bowl A**.", "Knead both with warm water, cover with a damp cloth and keep in a warm place for **4 to 5 hours**."],
        see: ["Dough in A **rises, becomes fluffy and smells different**; dough in B does not change."],
        why: ["Yeast releases **carbon dioxide (and a little alcohol)**, which makes the dough rise."] },
      { t: "act", title: "Activity 7: Curd formation",
        steps: ["Pour **lukewarm milk** into bowl A and **cold milk** into bowl B.", "Add a spoonful of curd to each and mix.", "Keep A in a **warm place** and B in a **refrigerator** for a few hours or overnight."],
        see: ["Milk in A turns into **sour curd**; milk in B does **not set**, though it may become slightly sour."],
        why: ["**Lactobacillus** turns milk into curd, and it grows well in **warm conditions**."] },
      { t: "act", title: "Activity 8: Gas produced by yeast",
        steps: ["Put sugar solution in two test tubes, A and B; add **yeast only to B**.", "Fix a partly inflated balloon on each and keep them in a warm place for **3 to 4 hours**.", "Without letting the gas escape, transfer the balloon from B onto a test tube with **lime water** and shake."],
        see: ["The balloon on B **swells**; the lime water **turns milky**."],
        why: ["Yeast produces **carbon dioxide gas**."] },
      { t: "act", title: "Activity 9: Conditions for growth of microbes",
        steps: ["Take **four similar bread slices**.", "Keep (A) one moist in a warm place, (B) one moist in a refrigerator, (C) one dry in a warm place, and (D) one moist in a warm place inside an airtight jar.", "Observe after **three days**."],
        see: ["Mould grows **most on A**; little or none on B and C; less on D."],
        why: ["Microbes grow best with **warmth, moisture and air**."] },
    ],
  },
  {
    id: "iv22", category: "Quick Revision", title: "Mind Map and Quick Revision", heading: "The Whole Chapter on One Page",
    sub: "Read this once the night before a test.",
    blocks: [
      { t: "mindmap" },
      { t: "table", head: ["Idea", "In simple words"], rows: [
        ["Lens and microscope", "A lens magnifies; microscopes show a hidden world"],
        ["Hooke, 1665", "First saw cells in cork and named them"],
        ["Cell", "Basic unit of life: membrane, cytoplasm, nucleus"],
        ["Plant cell", "Also has cell wall, chloroplasts and a large vacuole"],
        ["Levels", "Cell, tissue, organ, organ system, organism"],
        ["Microorganisms", "Bacteria, protozoa, fungi and algae; found everywhere"],
        ["Viruses", "Not made of cells; multiply only inside living cells"],
        ["Decomposers", "Bacteria and fungi turn waste into manure"],
        ["Yeast", "Fungus; carbon dioxide makes dough rise"],
        ["Lactobacillus", "Bacterium; lactic acid turns milk into curd"],
        ["Rhizobium", "Lives in legume root nodules; traps nitrogen"],
        ["Microalgae", "Give over half of the Earth's oxygen; Spirulina is a superfood"],
        ["Bacteria", "No well-defined nucleus; they have a nucleoid"],
      ] },
    ],
  },
];
