import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Particulate Nature of Matter. Topics 10 to 18: movement of particles, thermal energy, the comparison table,
// important differences and facts, activities and the mind map.

export const PN_B: CTopic[] = [
  {
    id: "pn10", category: "Spacing and Movement", title: "Movement of Particles", heading: "Particles of Matter Are Always Moving",
    sub: "They move least in solids and most in gases.",
    blocks: [
      { t: "dia", id: "pn_states" },
      { t: "key", title: "Movement of particles", s: "The particles of matter are **always moving**. They move **least in solids** and **most in gases**." },
      { t: "key", title: "Diffusion", s: "The **spreading of particles**. Particles are always moving, so **one substance spreads into another**." },
      { t: "h", s: "In liquids" },
      { t: "dia", id: "pn_kmno" },
      { t: "ul", items: [
        "A grain of **potassium permanganate** in water gives **pink streaks**; soon all the water turns **uniformly pink**.",
        "Moving water particles **pull its particles out of the grain** and spread them by hitting them.",
        "In **insoluble** substances like sand, the particles are held **too strongly** to be pulled out.",
      ] },
      { t: "note", title: "Effect of temperature", s: "The colour spreads **fastest in hot water**, **slower at room temperature** and **slowest in ice-cold water**. So **heating makes particles move faster**." },
      { t: "qa", items: [
        ["What is diffusion?", "The **spreading of particles**: because particles are always moving, one substance spreads into another."],
        ["Why does the pink colour spread fastest in hot water?", "**Heating makes particles move faster.**"],
      ] },
    ],
  },
  {
    id: "pn11", category: "Spacing and Movement", title: "Movement in Gases and Soap", heading: "Fragrance, Perfume and Soap",
    sub: "How smells travel and how soap cleans.",
    blocks: [
      { t: "dia", id: "pn_fragrance" },
      { t: "ul", items: [
        "In gases the particles move **very fast in all directions** and fill the whole container.",
        "The **fragrance of an incense stick** lit in one corner soon reaches the **whole room**. Moving air particles hit the fragrance particles and spread them.",
        "The **smell of perfume** reaches a person the same way.",
      ] },
      { t: "h", s: "Soap and oil stains" },
      { t: "dia", id: "pn_soap" },
      { t: "p", s: "**Soap particles surround the oil** on cloth. **One end** of a soap particle holds the oil; the **other end mixes with water**, lifting the oil away. So the stain is washed away." },
      { t: "qa", items: [
        ["Why does the fragrance of an incense stick reach every corner of the room?", "**Gas particles move very fast in all directions.** Moving air particles hit the fragrance particles and spread them."],
        ["How does soap remove an oil stain?", "One end of a soap particle **holds the oil** and the other end **mixes with water**, so the oil is **lifted away**."],
      ] },
    ],
  },
  {
    id: "pn12", category: "Thermal Energy", title: "Thermal Energy Decides the State", heading: "From Ice to Water to Vapour",
    sub: "Heat energy sets the distance, the attraction and the state.",
    blocks: [
      { t: "key", title: "Thermal energy", s: "The **heat energy that particles have**. It decides the **distance between particles**, which decides the **attraction**, and so the **state of matter**." },
      { t: "dia", id: "pn_energy" },
      { t: "ol", items: [
        "**Solid:** low thermal energy; particles close, strong attraction, only **vibrate**.",
        "**Liquid:** at the melting point the energy **overcomes the attraction**; particles move a little apart and move **within limits**.",
        "**Gas:** particles have enough energy to **overcome the attraction** and move **freely everywhere**.",
      ] },
      { t: "qa", items: [
        ["What decides the state of matter?", "**Thermal energy**: it decides the distance between particles, which decides the attraction."],
        ["What happens to ice when it is heated at its melting point?", "The energy **overcomes the attraction**; the particles move a little apart and the ice becomes **water**."],
      ] },
    ],
  },
  {
    id: "pn13", category: "Thermal Energy", title: "Comparison of the Three States", heading: "Solids, Liquids and Gases Side by Side",
    sub: "A table to learn by heart.",
    blocks: [
      { t: "table", head: ["Property", "Solid", "Liquid", "Gas"], rows: [
        ["Shape", "Fixed", "Not fixed", "Not fixed"],
        ["Volume", "Fixed", "Fixed", "Not fixed"],
        ["Interparticle spacing", "Minimum", "A little more", "Maximum"],
        ["Packing", "Closely packed", "A little loose", "Free"],
        ["Interparticle attraction", "Maximum", "Slightly weaker", "Negligible"],
        ["Movement", "Only vibrations", "Within limited space", "In all available space"],
        ["Compressibility", "Almost none", "Almost none", "High"],
      ] },
      { t: "dia", id: "pn_materials" },
    ],
  },
  {
    id: "pn14", category: "Quick Revision", title: "Important Differences", heading: "Pairs That Are Easy to Mix Up",
    sub: "Learn each pair side by side.",
    blocks: [
      { t: "h", s: "Solids and liquids" },
      { t: "table", head: ["Solids", "Liquids"], rows: [
        ["Fixed shape and fixed volume", "No fixed shape but fixed volume"],
        ["Particles very close", "Particles slightly farther apart"],
        ["Particles only vibrate in place", "Particles move within the liquid"],
      ] },
      { t: "h", s: "Liquids and gases" },
      { t: "table", head: ["Liquids", "Gases"], rows: [
        ["Fixed volume", "No fixed volume"],
        ["Hard to compress", "Easy to compress"],
        ["Strong attraction between particles", "Very weak attraction between particles"],
      ] },
      { t: "h", s: "Boiling and evaporation" },
      { t: "table", head: ["Boiling", "Evaporation"], rows: [
        ["Happens at a fixed temperature", "Happens at any temperature"],
        ["Takes place in the whole liquid", "Takes place only at the surface"],
        ["Fast process", "Slow process"],
      ] },
    ],
  },
  {
    id: "pn15", category: "Quick Revision", title: "Important Facts", heading: "Facts to Remember",
    sub: "Short answers to the questions of the chapter.",
    blocks: [
      { t: "ul", items: [
        "**Solids and liquids:** particles are closely packed in solids and move past each other in liquids.",
        "**Melting ice:** a solid changing to a liquid, with a **decrease in interparticle attraction**.",
        "**Heating camphor:** its fragrance reaches all corners because **particles spread**. It does not turn energy into smell.",
        "**A chair without its particles:** nothing would remain, as the chair is made **only of its particles**.",
        "**Gases mix easily, solids do not:** gas particles move freely with large spaces; solid particles are fixed and closely packed.",
        "**Spilled milk and the tumbler:** milk is a liquid, so it flows and spreads; the glass is a solid with fixed particles, so it keeps its shape.",
        "**Salty sea water:** salt breaks into particles that fill the spaces between water particles, so it is **tasted but not seen**.",
        "**Rice and rice flour:** they are solids; each grain keeps its own shape and volume, but small grains slide over each other and fill the jar.",
        "**Candle just put out:** hard wax at the bottom is solid, melted wax near the wick is liquid, and the rising smoke carries wax vapour (gas).",
      ] },
      { t: "dia", id: "pn_candle" },
    ],
  },
  {
    id: "pn16", category: "Activities", title: "Activities", heading: "Five Activities",
    sub: "Aim, steps, observation and conclusion.",
    blocks: [
      { t: "act", title: "Activity 1: Breaking chalk",
        steps: ["Break a piece of chalk into **two pieces**.", "Keep **breaking** the pieces into smaller pieces.", "**Crush** the smallest piece into powder."],
        see: ["Each smaller piece is **still chalk**, and the powder has **very tiny grains**."],
        why: ["Matter is made of **very small particles**."] },
      { t: "act", title: "Activity 2: Dissolving sugar",
        steps: ["Take water in a glass and **mark its level**.", "Add a spoonful of sugar and **stir**.", "Check the **water level** and taste a drop (only if the teacher allows)."],
        see: ["The sugar **disappears**, the level **barely rises**, and the water tastes **sweet**."],
        why: ["Sugar particles fit into the **spaces between water particles**."] },
      { t: "act", title: "Activity 3: Compressing air in a syringe",
        steps: ["Pull the plunger of a syringe **without a needle** fully out.", "Close the open end with a **thumb**.", "Push the plunger slowly; **repeat with water** in the syringe."],
        see: ["The plunger moves in **easily with air**, but **hardly moves with water**."],
        why: ["Gas particles have **large spaces** between them; liquid particles do not."] },
      { t: "act", title: "Activity 4: Potassium permanganate in water",
        steps: ["Put a few grains of **potassium permanganate** in a glass of water.", "Leave it **undisturbed** and watch."],
        see: ["The **purple colour slowly spreads** through the whole water."],
        why: ["The particles of water and potassium permanganate **keep moving and mix**."] },
      { t: "act", title: "Activity 5: Smell of an incense stick",
        steps: ["Light an **incense stick** in one corner of a room (with an adult).", "Wait for a few minutes in **another corner**."],
        see: ["The **fragrance is noticed far away** from the stick."],
        why: ["Gas particles **move quickly** and spread in **all directions**."] },
    ],
  },
  {
    id: "pn17", category: "Quick Revision", title: "Think Like a Scientist and A Step Further", heading: "Discover, Design and Debate",
    sub: "Ideas from the end of the chapter.",
    blocks: [
      { t: "ul", items: [
        "Fix a **balloon over the neck of a bottle** and put the bottle in hot water. The air particles move faster and spread out, so the balloon **swells**.",
        "Make **models** of particles of solids, liquids and gases with clay balls or beads, showing the **spacing**.",
        "**Role play:** act as the particles of a solid, a liquid and a gas at different temperatures.",
        "**Debate:** gases spread and fill all the available space. Is this property of gases **beneficial or harmful**?",
      ] },
      { t: "note", title: "A step further", s: "The tiny particles that make up all matter are **atoms and molecules**. Iron is made of iron atoms and gold of gold atoms. Two hydrogen atoms combine to form a **hydrogen molecule**; a **water molecule** has two hydrogen atoms and one oxygen atom." },
    ],
  },
  {
    id: "pn18", category: "Quick Revision", title: "Mind Map and Quick Revision", heading: "The Whole Chapter on One Page",
    sub: "Read this once the night before a test.",
    blocks: [
      { t: "mindmap" },
      { t: "table", head: ["Idea", "In simple words"], rows: [
        ["Matter", "Anything that has mass and occupies space; made of tiny particles"],
        ["Evidence", "Breaking chalk, sugar disappearing in water, smoke and syringe"],
        ["Interparticle attraction", "Force that holds particles together; strongest in solids"],
        ["Solid", "Fixed shape and volume; particles tightly packed, only vibrate"],
        ["Liquid", "Fixed volume, no shape; particles move in a limited space"],
        ["Gas", "No shape, no volume; particles move freely, attraction negligible"],
        ["Diffusion", "Spreading of one substance into another; faster on heating"],
        ["Boiling and evaporation", "Boiling: fixed temperature, whole liquid. Evaporation: any temperature, surface only"],
        ["Thermal energy", "Decides the distance between particles and therefore the state"],
      ] },
    ],
  },
];
