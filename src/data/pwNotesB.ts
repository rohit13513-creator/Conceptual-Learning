import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Pressure, Winds, Storms, and Cyclones. Topics 6 to 9: air pressure, winds, fast-moving air.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const PW_B: CTopic[] = [
  {
    id: "pw6", category: "Air pressure", title: "Air Exerts Pressure", heading: "The Blanket of Air Around Us Is Pushing",
    sub: "A paper plate, a balloon and a rubber sucker.",
    blocks: [
      { t: "p", s: "The envelope (blanket) of air around the Earth is called the **atmosphere**. It contains **nitrogen, oxygen, argon, carbon dioxide** and small amounts of other gases, and extends **many kilometres** above the Earth." },
      { t: "key", title: "Atmospheric pressure", s: "The pressure exerted by the air around us is called **atmospheric pressure**. Air presses on **all objects**, and in **all directions**." },
      { t: "act", title: "Activity 6.3: Lifting a paper plate",
        steps: ["Fix a stick to an upside-down paper plate and keep it on a flat table.", "Cover it with a chart paper **folded twice**, with a hole for the stick, and lift it.", "Now cover it with an identical **unfolded** chart paper and lift it again."],
        see: ["Lifting is **harder with the unfolded sheet**."],
        why: ["The weight of the paper is the same. The **bigger sheet has more air pushing down on it**.", "So air exerts a force that grows with the area: **air exerts pressure**."] },
      { t: "p", s: "When you blow air into a **balloon**, the air inside pushes its walls **in all directions**, so the balloon swells evenly." },
      { t: "anim", id: "air-all-directions" },
      { t: "act", title: "Activity 6.4: The rubber sucker",
        steps: ["Press a good rubber sucker firmly on a **smooth** surface.", "Try to pull it off. Repeat on a **rough** surface."],
        see: ["On the smooth surface it **sticks firmly** and is hard to pull off.", "On the rough surface it **does not stick**."],
        why: ["Pressing pushes out most of the air inside, so the **pressure inside falls**. The **higher outside air pressure** holds the sucker.", "On a rough surface air **leaks in** through the gaps, and the pressure inside becomes equal to the pressure outside."] },
      { t: "anim", id: "sucker" },
      { t: "qa", items: [
        ["Why does a sucker stick to a smooth wall?", "The air pressure **outside** is higher than the reduced pressure **inside** the sucker."],
        ["Why does a balloon swell in all directions?", "The air inside exerts pressure on its walls **in all directions**."],
      ] },
    ],
  },
  {
    id: "pw7", category: "Air pressure", title: "How Big Is Air Pressure?", heading: "Why Are We Not Crushed?",
    sub: "A weight of 225 kg on a square you can cover with your hands.",
    blocks: [
      { t: "p", s: "The air above an area of only **15 cm × 15 cm** presses on it with a force of about **2250 N**. That is equal to the weight of a **225 kg** object." },
      { t: "key", title: "Why we are not crushed", s: "The **pressure inside our body is equal to the atmospheric pressure**, so the push from outside is **balanced**. The inside pressure comes from the movement of **fluids and gases** in the tissues and organs of the body." },
      { t: "h", s: "Practical units of air pressure" },
      { t: "table", head: ["Unit", "Symbol", "Equal to"], rows: [["millibar", "mb", "100 Pa"], ["hectopascal", "hPa", "100 Pa"]] },
      { t: "ex", title: "Worked example", q: "The weather report says that the air pressure is 1000 hPa. How many pascals is this?",
        steps: ["1 hPa = 100 Pa.", "1000 hPa = 1000 × 100 Pa."], ans: "**100000 Pa**" },
      { t: "qa", items: [
        ["Name two practical units of air pressure.", "**Millibar (mb)** and **hectopascal (hPa)**. Each is equal to 100 Pa."],
        ["The air presses on us with a large force. Why do we not feel crushed?", "The pressure **inside** our body is equal to the atmospheric pressure and balances it."],
      ] },
    ],
  },
  {
    id: "pw8", category: "Wind", title: "How Wind Forms", heading: "Air Moves from High Pressure to Low Pressure",
    sub: "Two balloons and a straw, the sea breeze and the land breeze.",
    blocks: [
      { t: "key", title: "Wind and its rule", s: "**Wind is moving air.** Air always moves from a region of **high pressure** to a region of **low pressure**." },
      { t: "p", s: "Air rushes out of an open balloon, and a punctured cycle tube goes flat. In both cases the air moves **from high pressure to low pressure**, like people leaving a crowded room." },
      { t: "act", title: "Activity 6.5: Two balloons and a straw",
        steps: ["Fix one end of a straw into an **empty** balloon.", "Inflate a second balloon, hold its mouth, and fix the other end of the straw into it without letting air leak.", "Let go and watch both balloons."],
        see: ["The inflated balloon **shrinks** and the empty one **grows**, until both are almost the same size."],
        why: ["Air flows from **high pressure** to **low pressure**. The flow stops when the **pressures become equal**."] },
      { t: "anim", id: "balloon-straw" },
      { t: "p", s: "The **bigger the pressure difference, the faster the air moves**. That is why winds are strong on some days and calm on others." },
      { t: "h", s: "Sea breeze and land breeze" },
      { t: "p", s: "Land and sea **heat and cool at different rates**, and this makes the air pressure over them different." },
      { t: "anim", id: "breeze" },
      { t: "table", head: ["", "Sea breeze", "Land breeze"], rows: [
        ["When", "In the **day**", "At **night**"],
        ["Which is warmer", "The **land** (it heats faster)", "The **sea** (water stays warm)"],
        ["Low pressure forms over", "The land", "The sea"],
        ["Wind blows", "From **sea to land**", "From **land to sea**"],
      ] },
      { t: "note", title: "Trees on the coast", s: "On a summer afternoon, trees near the sea **bend towards the land**, because the sea breeze blows from the sea. So the side towards which the trees lean is the **land**." },
      { t: "qa", items: [
        ["Why does the flow of air between the two balloons stop?", "The **pressure in both balloons becomes equal**."],
        ["Why does a sea breeze blow during the day?", "Land heats faster, warm air over it rises and leaves **low pressure**; cooler air from the **high pressure** over the sea moves in."],
      ] },
    ],
  },
  {
    id: "pw9", category: "Wind", title: "Fast Air, Low Pressure", heading: "High-Speed Winds Lower the Air Pressure",
    sub: "Why roofs fly off in a storm, and why banners have holes.",
    blocks: [
      { t: "act", title: "Activity 6.6: Blowing between two balloons",
        steps: ["Hang two inflated balloons from a stick, **6 to 10 cm** apart.", "Blow air into the gap between them. Then blow harder."],
        see: ["The balloons **move towards each other**, faster when you blow harder."],
        why: ["The fast air between them has **low pressure**. The **higher pressure outside** pushes the balloons together."] },
      { t: "anim", id: "fast-air" },
      { t: "key", title: "Rule", s: "**Fast-moving air has lower pressure.**" },
      { t: "act", title: "Try it: Blow over a paper strip",
        steps: ["Hold a paper strip, 18 cm long and 2 cm wide, between your thumb and forefinger so that it hangs freely.", "Blow over the top of the strip."],
        see: ["The strip **rises**."],
        why: ["The fast air **above** the strip has low pressure, and the higher pressure **below** lifts it."] },
      { t: "h", s: "Roofs blown away in storms" },
      { t: "ol", items: [
        "A strong wind blows **fast over the roof**.",
        "Fast wind means **low pressure above** the roof.",
        "The pressure **under the roof**, inside the house, stays **higher**.",
        "If the difference is large and the roof is weak, the roof is **lifted and blown away**.",
      ] },
      { t: "anim", id: "roof-wind" },
      { t: "note", title: "Safety tip, and banners", s: "In a storm with high-speed winds, it is safer to **keep doors and windows open**: the wind also passes through the house, so the pressure difference becomes small. For the same reason **holes are made in banners and hoardings**, so that the wind passes through and they are not torn or blown away." },
      { t: "qa", items: [
        ["Why do two hanging balloons come closer when you blow between them?", "The fast air between them has **low pressure**, and the **higher pressure outside** pushes them together."],
        ["Why are holes made in hoardings?", "Wind passes through the holes, which **reduces the pressure difference** and the force on the hoarding."],
      ] },
    ],
  },
];
