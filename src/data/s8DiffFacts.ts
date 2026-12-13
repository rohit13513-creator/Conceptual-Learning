import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science: the "Important Differences" and "Important Facts" sections of Rohit's newest notes PDFs, added as one topic to
// the five chapters whose notes screens did not have them yet (Forces, Electricity, Pressure, Solutes, Harmony). Our Home already
// has its own. Each topic goes in just before the chapter's final revision topic (see insertBeforeRevision).
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const insertBeforeRevision = (topics: CTopic[], extra: CTopic[]): CTopic[] => {
  const i = topics.findIndex((t) => t.category === "Revision");
  return i < 0 ? [...topics, ...extra] : [...topics.slice(0, i), ...extra, ...topics.slice(i)];
};

export const DF_FORCES: CTopic[] = [{
  id: "fo_df", category: "Quick Revision", title: "Important Differences and Facts", heading: "Pairs to Tell Apart and Facts to Remember",
  sub: "Contact and non-contact forces, mass and weight, floating and sinking.",
  blocks: [
    { t: "h", s: "Contact and non-contact forces" },
    { t: "table", head: ["Contact forces", "Non-contact forces"], rows: [
      ["Act only when objects touch", "Act from a distance"],
      ["Example: muscular force, friction", "Example: magnetic, electrostatic, gravitational force"],
    ] },
    { t: "h", s: "Mass and weight" },
    { t: "table", head: ["Mass", "Weight"], rows: [
      ["Amount of matter in an object", "Pull of the Earth on the object"],
      ["Same everywhere", "Changes from place to place"],
      ["Measured in kg", "Measured in newton (N)"],
      ["Measured with a beam balance", "Measured with a spring balance"],
    ] },
    { t: "h", s: "Floating and sinking" },
    { t: "table", head: ["Floating object", "Sinking object"], rows: [
      ["Upthrust equals its weight", "Weight is more than the upthrust"],
      ["Less dense than the liquid", "Denser than the liquid"],
    ] },
    { t: "h", s: "Important facts" },
    { t: "ol", items: [
      "**Muscular force**: a child lifting a bag. **Magnetic force**: a compass needle pointing north. **Friction**: a ball stopping on its own. **Gravity**: a fruit falling. **Electrostatic force**: a rubbed balloon attracting hair.",
      "A **force is always needed to change the speed** of an object; friction reduces the speed of a rolling ball.",
      "Charged objects placed close together **do exert a force** on each other.",
      "Two balloons rubbed with wool **repel** each other because they carry the **same kind of charge**.",
      "A coin sinks because it is **denser than water**; a bigger wooden block floats because it is less dense and the **upthrust balances its weight**.",
      "A ball thrown up has **gravity acting downwards all the time**; air resistance acts downwards while it rises and upwards while it falls; at the top only gravity acts.",
      "A **rough** surface (cloth or sand) makes the ball stop earlier; a **smooth** surface (glass) lets it go farther.",
      "People slip on ice or polished floors because **friction there is very small**.",
      "In **non-uniform motion**, a force must be acting on the object.",
      "Weight on the Moon is **about one-sixth** of the weight on the Earth because the Moon's gravity is weaker; the **mass stays the same**.",
    ] },
  ],
}];

export const DF_ELECTRICITY: CTopic[] = [{
  id: "em_df", category: "Quick Revision", title: "Important Differences and Facts", heading: "Pairs to Tell Apart and Facts to Remember",
  sub: "Electromagnet, heating effect and cells.",
  blocks: [
    { t: "h", s: "Electromagnet and permanent magnet" },
    { t: "table", head: ["Electromagnet", "Permanent magnet"], rows: [
      ["Works only while current flows", "Always magnetic"],
      ["Strength can be changed", "Strength is fixed"],
      ["Poles can be reversed", "Poles cannot be reversed"],
    ] },
    { t: "h", s: "Magnetic effect and heating effect" },
    { t: "table", head: ["Magnetic effect", "Heating effect"], rows: [
      ["Current makes a wire behave like a magnet", "Current makes a wire hot"],
      ["Used in electric bells, cranes, motors", "Used in heaters, irons, kettles"],
    ] },
    { t: "h", s: "Voltaic cell and dry cell" },
    { t: "table", head: ["Voltaic cell", "Dry cell"], rows: [
      ["Uses a liquid electrolyte", "Uses a paste electrolyte"],
      ["Less portable", "More portable"],
    ] },
    { t: "h", s: "Important facts" },
    { t: "ol", items: [
      "The solution used in a Voltaic cell is called an **electrolyte**; a current-carrying coil behaves like a magnet.",
      "Dry cells are **more portable** than Voltaic cells.",
      "A coil becomes an electromagnet **only while current flows** through it.",
      "An electromagnet with a battery of **2 cells attracts more paper clips** than with a single cell.",
      "A nichrome wire carrying current becomes **warm and also deflects a compass** placed below it: both effects happen together.",
      "**Nichrome** is used in heating devices because it produces more heat for a given current.",
      "Electric heating is more convenient than burning firewood or charcoal because it gives **no smoke** and is **easy to control**.",
      "**Reversing the battery terminals reverses** the deflection of the compass needle.",
      "An electromagnet left ON for long stops lifting clips because the **cell gets used up**; the warm wire shows energy lost as heat.",
      "A coil **without the iron nail** still deflects a compass, but the deflection is **smaller**.",
    ] },
  ],
}];

export const DF_PRESSURE: CTopic[] = [{
  id: "pw_df", category: "Quick Revision", title: "Important Differences and Facts", heading: "Pairs to Tell Apart and Facts to Remember",
  sub: "Sea and land breeze, thunderstorm and cyclone, force and pressure.",
  blocks: [
    { t: "h", s: "Sea breeze and land breeze" },
    { t: "table", head: ["Sea breeze", "Land breeze"], rows: [
      ["Blows from sea to land", "Blows from land to sea"],
      ["During the day", "During the night"],
      ["Land is hotter than the sea", "Sea is warmer than the land"],
    ] },
    { t: "h", s: "Thunderstorm and cyclone" },
    { t: "table", head: ["Thunderstorm", "Cyclone"], rows: [
      ["Small and short-lived", "Very large and lasts for days"],
      ["Forms over land or sea", "Forms over warm seas"],
      ["Lightning and heavy rain", "Very strong spiralling winds and storm surge"],
    ] },
    { t: "h", s: "Force and pressure" },
    { t: "table", head: ["Force", "Pressure"], rows: [
      ["A push or a pull", "Force acting on a unit area"],
      ["Unit: newton (N)", "Unit: pascal (Pa)"],
    ] },
    { t: "h", s: "Important facts" },
    { t: "ol", items: [
      "Water poured into **connected vessels stands at the same level** in all of them.",
      "A **rubber sucker** sticks to a smooth surface but not to a rough one, as air enters through the gaps.",
      "Placing the **water tank higher** gives more water pressure on the ground floor.",
      "At the same depth, water pressure at the bottom is the same; the vessel with the **larger base has the larger force**.",
      "Air flows from **high pressure to low pressure**; liquids press in all directions; the **eye of a cyclone is calm**; a closed car is safe in a thunderstorm.",
      "A boy standing on sand sinks more than when lying down, because the **same weight acts on a smaller area**.",
      "An elephant of weight 20000 N stands on four feet of 0.25 m^{2} each; the total area is 1 m^{2}, so the pressure is [20000|1] = **20000 Pa**.",
      "If air and clouds were good conductors, **charges could not build up**, so there would be no lightning.",
      "A balloon fixed **lower** on a water bottle bulges more because **pressure increases with depth**.",
      "A storm becomes a cyclone over **warm seas** when the low pressure deepens and winds spiral faster.",
      "On a summer afternoon the **sea breeze** blows towards the land, so trees on the coast bend towards the land.",
      "**Holes in banners** let wind pass through, which reduces the force on them.",
    ] },
  ],
}];

export const DF_SOLUTIONS: CTopic[] = [{
  id: "sl_df", category: "Quick Revision", title: "Important Differences and Facts", heading: "Pairs to Tell Apart and Facts to Remember",
  sub: "Saturated and unsaturated, solution and suspension, mass and volume.",
  blocks: [
    { t: "h", s: "Saturated and unsaturated solutions" },
    { t: "table", head: ["Saturated solution", "Unsaturated solution"], rows: [
      ["No more solute can dissolve", "More solute can dissolve"],
      ["Has the maximum solute at that temperature", "Has less than the maximum solute"],
    ] },
    { t: "h", s: "Solution and suspension" },
    { t: "table", head: ["Solution", "Suspension"], rows: [
      ["Uniform mixture", "Non-uniform mixture"],
      ["Particles cannot be seen", "Particles can be seen and settle down"],
      ["Example: salt in water", "Example: sand in water"],
    ] },
    { t: "h", s: "Mass and volume" },
    { t: "table", head: ["Mass", "Volume"], rows: [
      ["Amount of matter in an object", "Space occupied by an object"],
      ["Measured with a balance", "Measured with a measuring cylinder"],
      ["Unit: g or kg", "Unit: mL, cm^{3} or L"],
    ] },
    { t: "h", s: "Important facts" },
    { t: "ol", items: [
      "**Oxygen dissolves more in cold water** than in hot water.",
      "Sand and water form a **suspension**, not a solution; air is a uniform mixture of gases.",
      "The space occupied by an object is its **volume**; an unsaturated solution has less solute than a saturated one.",
      "**Oil floats on water** because water is denser than oil.",
      "A stone sculpture of 225 g and 90 cm^{3} has density = [225|90] = **2.5 g per cm^{3}**, so it sinks in water.",
      "A 2 L bottle with 500 mL of water can hold **1.5 L more**.",
      "An object of 400 g and 40 cm^{3} has density = [400|40] = **10 g per cm^{3}**.",
      "An **unpeeled orange floats** because its peel holds air pockets; the peeled orange is denser and sinks.",
      "Object A (density 5 g per cm^{3}) is denser than object B (density 4 g per cm^{3}).",
      "**Changing the shape of clay does not change its density** (2 g per cm^{3}).",
    ] },
  ],
}];

export const DF_HARMONY: CTopic[] = [{
  id: "hm_df", category: "Quick Revision", title: "Important Differences and Facts", heading: "Pairs to Tell Apart and Facts to Remember",
  sub: "Producers and consumers, food chain and web, natural and human-made ecosystems.",
  blocks: [
    { t: "h", s: "Producers and consumers" },
    { t: "table", head: ["Producers", "Consumers"], rows: [
      ["Make their own food", "Depend on other organisms for food"],
      ["Example: grass, trees, algae", "Example: deer, tiger, frog"],
    ] },
    { t: "h", s: "Food chain and food web" },
    { t: "table", head: ["Food chain", "Food web"], rows: [
      ["A single path of who eats whom", "Many interconnected food chains"],
      ["Losing one link breaks the chain", "Other paths may remain"],
    ] },
    { t: "h", s: "Natural and human-made ecosystems" },
    { t: "table", head: ["Natural ecosystem", "Human-made ecosystem"], rows: [
      ["Formed by nature", "Made and managed by humans"],
      ["Example: forest, pond, ocean", "Example: crop field, garden, aquarium"],
      ["Many kinds of organisms", "Few chosen kinds of organisms"],
    ] },
    { t: "h", s: "Population and community" },
    { t: "table", head: ["Population", "Community"], rows: [
      ["Organisms of one kind in an area", "Populations of all kinds in an area"],
      ["Example: all deer in a forest", "Example: deer, tigers, trees, insects of a forest"],
    ] },
    { t: "h", s: "Important facts" },
    { t: "ol", items: [
      "A **population is part of a community**, and a community is part of an ecosystem; an ecosystem is not part of a community.",
      "Without **decomposers**, dead plants and animals would pile up and nutrients would not return to the soil, so plants would not grow well.",
      "**Mangrove forests** protect coastal villages by slowing down tsunami waves and strong winds.",
      "In the chain grass, grasshopper, frog, snake: if **frogs disappear**, grasshoppers increase and snakes decrease.",
      "Fewer butterflies may be due to fewer flowering plants and the use of pesticides; growing **nectar and host plants** brings them back.",
      "An ecosystem **cannot have only producers**: without consumers and decomposers, nutrients would not be recycled.",
      "Human-made ecosystems like farms are necessary for food, but they must use **sustainable methods** like manure and crop rotation.",
      "If the **hare population falls**, its predators such as eagles and foxes decrease, and the grass it eats increases.",
    ] },
  ],
}];
