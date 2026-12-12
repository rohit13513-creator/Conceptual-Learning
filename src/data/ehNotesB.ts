import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Our Home: Earth, a Unique Life Sustaining Planet (NCERT Curiosity, Chapter 13). Topics 7 to 12: the magnetic
// field, the four parts of the Earth system, water, soil and living beings, balance in nature, genes and the two kinds of reproduction.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const EH_B: CTopic[] = [
  {
    id: "eh7", category: "Conditions for Life", title: "The Magnetic Field of the Earth", heading: "A Shield Against Harmful Particles",
    sub: "A giant magnet that keeps the air and the ozone layer safe.",
    blocks: [
      { t: "p", s: "In Grade 6 you learnt that a **freely hanging magnet always settles in a fixed direction**. This is because the **Earth itself behaves like a giant magnet**. In Chapter 4 you saw that the region around a magnet where its effect is felt is its **magnetic field**." },
      { t: "key", title: "Earth's magnetic field", s: "The region around the Earth where its **magnetic effect is felt**. It is believed to come from the **movement of molten (melted) iron in the Earth's core**." },
      { t: "h", s: "Particles from space" },
      { t: "table", head: ["Particles", "Where they come from"], rows: [
        ["**Cosmic rays**: tiny, high-energy particles", "From **far across the universe**"],
        ["**Solar wind**: high-energy particles", "From the **Sun**"],
      ] },
      { t: "p", s: "These particles can be harmful. They can **damage the atmosphere**, **reduce the ozone layer** and let in **more harmful UV rays**, which can affect life on the Earth." },
      { t: "anim", id: "magnetic-shield" },
      { t: "key", title: "The shield", s: "The Earth's magnetic field acts like a **protective shield**. It **pushes many of these harmful particles away**, keeping the **atmosphere, and so life, safe**." },
      { t: "h", s: "What if the magnetic field disappeared?" },
      { t: "ol", items: [
        "**Solar wind and cosmic rays** would reach the Earth and **damage the atmosphere**.",
        "The **ozone layer would become thin**.",
        "**More UV rays** would reach the ground and **harm living cells**.",
        "**Life on the Earth would be in danger.**",
      ] },
      { t: "p", s: "So the Earth's unique **position** (which allows liquid water), its **size**, its **atmosphere** and its **magnetic field** together make it a planet where life can **emerge and thrive**." },
      { t: "qa", items: [
        ["Why does a freely hanging magnet settle in a fixed direction?", "Because the **Earth behaves like a giant magnet**."],
        ["How is the Earth's magnetic field believed to be produced?", "By the movement of **molten iron in the Earth's core**."],
        ["What are cosmic rays and solar wind?", "**Cosmic rays** come from **far across the universe**. **Solar wind** is made of high-energy particles from the **Sun**."],
        ["How does the magnetic field help life?", "It **pushes away the harmful particles**, so the atmosphere and the ozone layer stay safe."],
      ] },
    ],
  },
  {
    id: "eh8", category: "How Life Is Sustained", title: "The Earth System: Air and Sunlight", heading: "Four Parts, One Working System",
    sub: "Atmosphere, hydrosphere, geosphere and biosphere.",
    blocks: [
      { t: "p", s: "The Earth has the right conditions for life, but it is the **beautiful connections between living and non-living things** that help life thrive. In Grades 6 and 7 you learnt about the key natural resources: **air, water, sunlight, soil and minerals**. Now we see how they work together." },
      { t: "key", title: "Sustaining life", s: "Keeping life going through the **links between living things and non-living things** such as air, water, sunlight, soil and minerals." },
      { t: "dia", id: "eh_spheres" },
      { t: "table", head: ["Part", "Name", "Meaning"], rows: [
        ["1", "**Atmosphere**", "The **air** around the Earth"],
        ["2", "**Hydrosphere**", "All the **water** on the Earth"],
        ["3", "**Geosphere**", "The **solid part** of the Earth: rocks, soil and minerals"],
        ["4", "**Biosphere**", "All **living beings** with the places where they live"],
      ] },
      { t: "h", s: "Atmosphere: air and sunlight" },
      { t: "ul", items: [
        "The atmosphere contains **oxygen**, which humans, animals and plants use for **respiration**.",
        "In the presence of **sunlight**, plants take **carbon dioxide from the air** and **water from the soil** to make food by **photosynthesis**. This **releases oxygen**, which is needed for respiration.",
        "**Radiation from the Sun heats the Earth.** Part of this heat is trapped by the **mild greenhouse effect**, which keeps the temperature just high enough for water to stay liquid. **Without an atmosphere** the Earth would lose heat to space and become too cold.",
        "**Moving air** shapes **weather and rainfall**, which affect **farming, water supply and life on land**.",
      ] },
      { t: "eq", lines: ["Carbon dioxide + water, in sunlight  →  food + oxygen", "Photosynthesis gives oxygen. Respiration uses oxygen and gives carbon dioxide back."] },
      { t: "qa", items: [
        ["Name the four parts of the Earth system.", "**Atmosphere, hydrosphere, geosphere and biosphere.**"],
        ["How does the atmosphere help living beings?", "It gives **oxygen for respiration** and **carbon dioxide for photosynthesis**, and its greenhouse effect keeps the Earth warm."],
        ["What would happen to the Earth's temperature without an atmosphere?", "The Earth would **lose heat to space and become too cold**."],
        ["How does moving air affect life?", "It shapes the **weather and rainfall**, which affect **farming, water supply and life on land**."],
      ] },
    ],
  },
  {
    id: "eh9", category: "How Life Is Sustained", title: "The Hydrosphere: Water", heading: "Water for Plants, Animals and Rain",
    sub: "About 70 per cent of the Earth's surface, and home to millions of life forms.",
    blocks: [
      { t: "key", title: "Hydrosphere", s: "**All the water on the Earth**: in **ponds, lakes, rivers, springs, seas, oceans and groundwater**. It covers about **70 per cent** of the Earth's surface." },
      { t: "h", s: "How water supports life" },
      { t: "ol", items: [
        "Water is a **good solvent** (Chapter 7): it dissolves many substances.",
        "In **plants**, it **carries nutrients from the soil to the leaves** (Grade 7).",
        "In **animals**, it **controls body temperature, helps digestion and keeps the body hydrated**.",
        "It is **home to millions of life forms**, from **tiny plankton to giant whales**. Many are still being discovered.",
        "**Fresh water** is needed to **grow crops** and to support people around the world.",
      ] },
      { t: "h", s: "Water on the move" },
      { t: "ul", items: [
        "**Water vapour** in the air forms **clouds** and brings **rain or snow**. This **refills rivers, lakes and groundwater**.",
        "The **amount of rainfall** decides which **plants and animals** can live in a place.",
        "Although much of the Earth is covered by water, **we still know little about what lives deep in the oceans**.",
      ] },
      { t: "qa", items: [
        ["What is the hydrosphere?", "**All the water on the Earth**: ponds, lakes, rivers, springs, seas, oceans and groundwater. It covers about **70 per cent** of the surface."],
        ["Give two ways in which water helps animals.", "It **controls body temperature** and **helps digestion**. It also keeps the body **hydrated**."],
        ["How does rain refill the water bodies?", "**Water vapour forms clouds** that bring **rain or snow**, which **refills rivers, lakes and groundwater**."],
        ["Why does rainfall decide the kind of life in a place?", "The **amount of rainfall** decides which **plants and animals** can live there."],
      ] },
    ],
  },
  {
    id: "eh10", category: "How Life Is Sustained", title: "Soil, Living Beings and Balance", heading: "The Geosphere, the Biosphere and Balance in Nature",
    sub: "Rocks that make soil, life that returns nutrients, and why one small change matters.",
    blocks: [
      { t: "h", s: "Geosphere: soil, rocks and minerals" },
      { t: "key", title: "Geosphere", s: "The **solid parts of the Earth**: **rocks, soils and minerals**. The crust may seem hard and lifeless, but it provides almost **everything life needs**." },
      { t: "ul", items: [
        "It gives us **salt, coal, oil and metals** like **iron and copper**.",
        "**Soil** is rich in nutrients like **nitrogen and potassium** that plants need. These come from the **slow breakdown of rocks** and the **remains of plants and animals**.",
      ] },
      { t: "key", title: "Geodiversity", s: "The **variety of landforms, rocks and soils** on the Earth, together with the **processes that shape and change them**. It creates **different habitats** where different kinds of life can thrive. The non-living parts, such as soil, rocks and water, are **not just a background**: they help shape the story of life." },
      { t: "h", s: "Biosphere: plants, animals and microorganisms" },
      { t: "key", title: "Biosphere", s: "**All living beings** (trees, shrubs, herbs, animals, insects and tiny organisms) **along with the places where they live**: land, water and air." },
      { t: "table", head: ["Group", "Role in nature"], rows: [
        ["**Plants**", "Make **food by photosynthesis**"],
        ["**Animals**", "Eat **plants or other animals**"],
        ["**Decomposers**", "Break down **dead matter** and **return nutrients to the soil**"],
      ] },
      { t: "h", s: "The importance of balance" },
      { t: "key", title: "Balance in nature", s: "The state in which **land, air, water and living things support one another**, keeping the Earth habitable. The Earth is like a **giant teamwork project** between nature, weather and life." },
      { t: "ul", items: [
        "**Even a small change in one part** can affect the others. **Cutting down a forest** can change **rainfall, soil, air quality and the animals** that live there.",
        "Life survives **not because of just one thing, but because everything works together** in balance.",
        "So **clean air, water, soil and all forms of life must be protected**.",
      ] },
      { t: "qa", items: [
        ["Where do the nutrients of the soil come from?", "From the **slow breakdown of rocks** and the **remains of plants and animals**."],
        ["What is geodiversity? Give an example.", "The **variety of landforms, rocks and soils** with the processes that shape them. **Mountains, valleys and deserts** are an example."],
        ["What do decomposers do?", "They **break down dead matter** and **return nutrients to the soil**."],
        ["Give an example to show that nature is in balance.", "**Cutting a forest** can change **rainfall, soil, air quality and the animals** that live there."],
      ] },
    ],
  },
  {
    id: "eh11", category: "Continuity of Life", title: "Reproduction and Genes", heading: "What Keeps Life from Disappearing?",
    sub: "Instruction manuals in every cell, and how the same process gives both likeness and variety.",
    blocks: [
      { t: "key", title: "Reproduction", s: "The process by which living beings **produce young ones of their own kind**. If plants and animals did not reproduce, **life would slowly disappear**. Reproduction keeps each kind going: the **continuity of life**." },
      { t: "h", s: "Genes: the instruction manual" },
      { t: "p", s: "A cow has calves and a cat has kittens because parents **pass on instructions** to their young about how to develop from a **single cell**." },
      { t: "key", title: "Genes (genetic material)", s: "The **instructions stored inside every cell** of a living being. Think of them as a **detailed instruction manual**. Some instructions tell the cell how to make **blood**, others how to form **bones, muscles or skin**. So a calf grows into a cow and a kitten into a cat." },
      { t: "h", s: "Similarity and variation" },
      { t: "ul", items: [
        "**Variation** means **small differences between individuals of the same kind**, for example in colour or height.",
        "Reproduction passes on the instructions, but it also **allows small changes** in them.",
        "Some changes **help a living being survive better**. Over time **camels developed humps** to store fat for life in deserts. Some **bacteria have become resistant to antibiotics**.",
        "Over many generations such changes can lead to **new features, or even completely new kinds** of living beings.",
      ] },
      { t: "dia", id: "eh_repro" },
      { t: "table", head: ["", "Asexual reproduction", "Sexual reproduction"], rows: [
        ["Parents", "**One** parent", "**Two** parents (male and female)"],
        ["Gametes", "**None** involved", "Gametes **join** (fertilisation)"],
        ["The young", "**Exact copies** of the parent", "**Similar but not identical** to the parents"],
        ["Variation", "**Little**", "**Variation**; new features can appear"],
        ["Examples", "Potato, hydra, amoeba", "Flowering plants, fish, birds, humans"],
      ] },
      { t: "qa", items: [
        ["Why is reproduction necessary?", "Without it **life would slowly disappear**. It keeps each kind of living being going."],
        ["What are genes?", "**Instructions stored inside every cell** that tell the body how to develop from a single cell, like an **instruction manual**."],
        ["What is variation? Give an example of a useful variation.", "**Small differences between individuals of the same kind.** **Camels developed humps** to store fat and survive in deserts."],
        ["Name the two types of reproduction.", "**Asexual** reproduction and **sexual** reproduction."],
      ] },
    ],
  },
  {
    id: "eh12", category: "Continuity of Life", title: "Asexual Reproduction", heading: "One Parent, Exact Copies",
    sub: "Growing new plants from a leaf, stem or root, and simple animals that bud or regrow.",
    blocks: [
      { t: "key", title: "Asexual reproduction", s: "Reproduction by a **single parent**, in which the young ones are **exact copies of the parent** (they have the **same instructions** inside the cell)." },
      { t: "key", title: "Vegetative propagation", s: "Growing **new plants from a part of a plant**, such as a **leaf, stem or root**, planted in soil." },
      { t: "table", head: ["Plant", "New plant grows from"], rows: [
        ["**Money plant**", "A **stem cutting**"],
        ["**Potato**", "The **'eyes'** of the tuber"],
        ["**Ginger**", "A piece of the **underground stem**"],
        ["**Bamboo and sugarcane**", "**Stem pieces** (their seeds are rarely seen)"],
        ["**Bryophyllum**", "**Buds on the edge of its leaves**"],
      ] },
      { t: "act", title: "Activity 13.3: Vegetative propagation",
        steps: ["Take a **stem cutting of a money plant**, the **'eyes' of a sprouted potato** and a **piece of ginger**.", "Plant each **separately in moist soil**, **not too deep**. The money plant cutting can be kept in a **glass of water**, which makes it easy to observe.", "Give them **water, air and sunlight**.", "Watch them **every day** and note the days taken for **roots, stems and the first new leaf** to appear."],
        see: ["**Roots, shoots and new leaves** appear from the plant parts after some days."],
        why: ["**New plants can grow from parts of a plant without seeds**: vegetative propagation."] },
      { t: "h", s: "Ever heard of... simple organisms" },
      { t: "ul", items: [
        "**Bacteria and amoeba:** one cell **divides into two identical individuals**.",
        "**Algae:** regrow from **small cut pieces**.",
        "**Hydra:** grows **small buds** on its body, which **break off and grow into new individuals**.",
        "**Planaria** (a flatworm): regrows into a full animal from a **small piece**. Scientists study it to understand **regeneration**, the regrowing of lost parts.",
      ] },
      { t: "qa", items: [
        ["What is vegetative propagation? Give five examples.", "Growing a new plant from a **leaf, stem or root**. **Money plant, potato, ginger, bamboo or sugarcane and bryophyllum.**"],
        ["How does hydra reproduce?", "It grows **small buds** on its body, which **break off and grow into new individuals**."],
        ["Why are the young ones in asexual reproduction exact copies?", "There is **only one parent**, so they get **the same instructions** inside the cell."],
        ["How do bamboo and sugarcane grow into new plants, though their seeds are rarely seen?", "From **stem pieces**, by vegetative propagation."],
      ] },
    ],
  },
];
