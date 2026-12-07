import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Pressure, Winds, Storms, and Cyclones (NCERT Chapter 6). Topics 1 to 5: pressure, solved sums, liquids.
// The chapter uses silent 3D animations ({ t: "anim" }) in place of still pictures.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const PW_A: CTopic[] = [
  {
    id: "pw1", category: "Pressure", title: "What Is Pressure?", heading: "Pressure: the Same Push, a Different Effect",
    sub: "Why a bag with narrow straps hurts your shoulders.",
    blocks: [
      { t: "p", s: "The wind pushes things: leaves fly up, trees sway, doors slam, windows rattle and clothes flutter. The **force of the wind creates wind pressure**, which causes these effects. This chapter links **force and pressure**, and uses them to explain winds, thunderstorms and cyclones." },
      { t: "note", title: "Probe and ponder: think about these", s: "Why are **winds stronger on some days** than on others? Why are **water tanks placed at a height**? Can **air pressure really crush us**? What causes storms and cyclones? If the **Earth stopped rotating**, would cyclones still form?" },
      { t: "p", s: "**Megha and her brother Pawan** carry bags of the same weight to a picnic. Pawan's bag hurts his shoulders and Megha's does not. The difference is in the straps: Pawan's bag has **narrow straps** and Megha's has **broad straps**. The same weight acts on a **smaller area** with narrow straps and on a **larger area** with broad straps." },
      { t: "key", title: "Pressure", s: "**Pressure is the force acting on a unit area of a surface**, that is, force per unit area. Here we take only the forces that act **perpendicular** (straight on) to the surface." },
      { t: "eq", lines: ["Pressure = [Force|Area]"] },
      { t: "p", s: "The **SI unit of force is newton** and that of area is **square metre**. So the SI unit of pressure is **newton per square metre**, [N|m^{2}], also called **pascal (Pa)**. 1 Pa = 1 [N|m^{2}]." },
      { t: "anim", id: "pressure-area" },
      { t: "key", title: "Pressure depends on area", s: "For the **same force**: a **smaller area gives more pressure**, and a **bigger area gives less pressure**." },
      { t: "qa", items: [
        ["Define pressure and write its SI unit.", "**Force per unit area.** SI unit: **pascal (Pa)**, which is newton per square metre."],
        ["Two bags weigh the same. Why is the one with broad straps more comfortable?", "The weight is spread over a **larger area** of the shoulders, so the **pressure is less**."],
      ] },
    ],
  },
  {
    id: "pw2", category: "Pressure", title: "Pressure in Daily Life", heading: "Making the Area Bigger or Smaller on Purpose",
    sub: "Buckets, head loads, sand, nails and knives.",
    blocks: [
      { t: "h", s: "Area made bigger, to reduce pressure" },
      { t: "ul", items: [
        "**School bag with broad straps:** the weight spreads over a larger area of the shoulders.",
        "**Bucket with a broad handle:** easier to lift than one with a narrow handle.",
        "**Round cloth under a head load:** people carrying pots or baskets on their heads spread the weight with it.",
        "**Lying on loose sand:** a boy lying down sinks less than when standing, as his weight is spread over a bigger area.",
      ] },
      { t: "h", s: "Area made smaller, to increase pressure" },
      { t: "ul", items: [
        "**Nail:** it is driven in by its **pointed end**, not its head. The tiny tip gives a huge pressure.",
        "**Knife:** an apple is cut easily with the **sharp edge**, not the blunt edge.",
      ] },
      { t: "act", title: "Activity: Pressure and area in daily tasks (with an adult)",
        steps: ["Try to drive an iron nail into wood, first by its head and then by its pointed end.", "Try to cut an apple, first with the blunt edge and then with the sharp edge of a knife."],
        see: ["The **pointed end** and the **sharp edge** do the job easily."],
        why: ["A **smaller area** under the same force gives **more pressure**, so the task becomes easier."] },
      { t: "qa", items: [
        ["Why is a nail driven in with its pointed end?", "The tip has a **very small area**, so the same hit gives a **very large pressure**."],
        ["Why do people place a round cloth under a pot carried on the head?", "It **increases the area** on which the weight acts, so the **pressure on the head decreases**."],
      ] },
    ],
  },
  {
    id: "pw3", category: "Pressure", title: "Solved Sums on Pressure", heading: "Six Solved Examples",
    sub: "Pressure, force and area: find any one from the other two.",
    blocks: [
      { t: "eq", lines: ["Pressure = [Force|Area]", "Force = Pressure × Area", "Area = [Force|Pressure]"] },
      { t: "ex", title: "Example 1", q: "A force of 100 N is applied on a cardboard of area 2 m^{2}. Find the pressure.",
        steps: ["Given: force = 100 N, area = 2 m^{2}.", "Pressure = [Force|Area] = [100|2]"], ans: "**50 Pa**" },
      { t: "ex", title: "Example 2", q: "A pressure of 400 Pa acts on an area of 0.2 m^{2}. Find the force.",
        steps: ["Given: pressure = 400 Pa, area = 0.2 m^{2}.", "Force = Pressure × Area = 400 × 0.2"], ans: "**80 N**" },
      { t: "ex", title: "Example 3", q: "A box of weight 600 N rests on a floor. Find the pressure when its base area is (a) 3 m^{2} and (b) 0.5 m^{2}.",
        steps: ["(a) Pressure = [600|3] = 200 Pa", "(b) Pressure = [600|0.5] = 1200 Pa"], ans: "**200 Pa and 1200 Pa.** The smaller base gives **6 times** more pressure." },
      { t: "ex", title: "Example 4", q: "An elephant of weight 20000 N stands on four feet. Each foot covers 0.25 m^{2}. Find the pressure on the ground.",
        steps: ["Total area = 4 × 0.25 = 1 m^{2}.", "Pressure = [20000|1]"], ans: "**20000 Pa**" },
      { t: "ex", title: "Example 5", q: "A boy lies on loose sand and then stands on it. In which case does he sink more, and why?",
        steps: ["His weight (the force) is the same in both cases.", "Standing, it acts only on the small area of his feet, so the pressure is large.", "Lying down, it is spread over a big area, so the pressure is small."], ans: "He sinks more when **standing**." },
      { t: "ex", title: "Example 6", q: "Boat A has a base area of 7 m^{2} and carries 5 persons. Boat B has a base area of 3.5 m^{2} and carries 3 persons. Each person weighs 700 N. Which boat has more pressure on its base, and by how much?",
        steps: ["Boat A: force = 5 × 700 = 3500 N; pressure = [3500|7] = 500 Pa.", "Boat B: force = 3 × 700 = 2100 N; pressure = [2100|3.5] = 600 Pa."], ans: "**Boat B**, by 600 − 500 = **100 Pa**." },
    ],
  },
  {
    id: "pw4", category: "Liquid pressure", title: "Liquids and Height", heading: "Do Liquids Exert Pressure?",
    sub: "Why water tanks are always placed high up.",
    blocks: [
      { t: "p", s: "**Liquids also exert pressure**, because of the **weight of the liquid column** above a point." },
      { t: "act", title: "Activity 6.1: Two pipes and two balloons",
        steps: ["Take two transparent pipes of the same length (about 25 cm) but of **different widths**.", "Fix a good rubber balloon at the bottom of each pipe and clamp the pipes on a stand.", "Fill both with water to the **same level**. Then pour more water into one pipe, a little at a time."],
        see: ["At equal heights, **both balloons bulge equally**, although the wide pipe holds more water.", "As the water column gets taller, the **bulge increases**."],
        why: ["The bulge is caused by the **pressure of the water column**, not by the total weight of water.", "So liquid pressure depends on the **height of the column**, not on the amount of liquid."] },
      { t: "anim", id: "liquid-height" },
      { t: "key", title: "Rule", s: "The pressure of a liquid depends on the **height (depth)** of its column: **more height, more pressure**. It does **not** depend on the width or shape of the vessel. In simple words, the **deeper** the point, the more water presses down on it." },
      { t: "h", s: "Overhead water tanks" },
      { t: "ul", items: [
        "Tanks are placed **at a height** so that the water column above the taps is tall. This gives **high pressure** and a strong flow.",
        "A tap on a **lower floor** gets a **stronger stream** than a tap on an upper floor, as the height of water above it is more.",
        "For more pressure on the ground floor, place the tank **higher**. A bigger tank at the same height does not help.",
      ] },
      { t: "h", s: "Connected vessels and different bases" },
      { t: "ul", items: [
        "In **connected vessels** of different shapes, water stands at the **same level** in all of them, because it flows until the pressure at the bottom is equal everywhere.",
        "Two vessels A and B filled to the **same height** have **equal pressure** at the bottom (P_{A} = P_{B}).",
        "But Force = Pressure × Area, so the vessel with the **bigger base** (say B) has a **bigger force** on its bottom (F_{A} < F_{B}).",
      ] },
      { t: "qa", items: [
        ["You live on the second floor and your friend on the first floor. The tank is on the roof. Who gets a stronger stream?", "Your **friend on the first floor**, because the water column above that tap is **taller**."],
        ["Does a wider pipe give more pressure at the bottom for the same height of water?", "**No.** Pressure depends only on the **height** of the column."],
      ] },
    ],
  },
  {
    id: "pw5", category: "Liquid pressure", title: "Sideways Pressure and Dams", heading: "Liquids Press in All Directions",
    sub: "A bottle with holes, a leaking pipe and the wall of a dam.",
    blocks: [
      { t: "act", title: "Activity 6.2: Holes in a plastic bottle",
        steps: ["Make four small holes at the **same height** near the bottom of a plastic bottle.", "Seal them with tape and fill the bottle with water.", "Remove the tape from all the holes at the same time."],
        see: ["Water **comes out of all the holes**, and equally far."],
        why: ["Liquids exert pressure on the **sides** of a container too. At the same depth the pressure is the same in all directions."] },
      { t: "anim", id: "liquid-sides" },
      { t: "key", title: "Liquids press everywhere", s: "Liquids exert pressure **in all directions**: down on the bottom and **sideways** on the walls. This is why water spurts like a fountain from holes and leaking joints in water pipes." },
      { t: "h", s: "Why a dam is broad at the bottom" },
      { t: "p", s: "Water presses **sideways** on the wall of a dam, and this pressure is **greatest near the bottom**, where the water is deepest. So the **base of a dam is made much broader than its top**, to support the dam and to withstand this huge pressure." },
      { t: "anim", id: "dam" },
      { t: "qa", items: [
        ["Balloons are fixed on two sides of a bottle at the same height. What happens when water is poured in?", "**Both bulge, and equally**, because the pressure at the same depth is the same in all directions."],
        ["Why is the base of a dam broader than its top?", "Sideways water pressure is **greatest at the bottom**, and a broad base can withstand it."],
      ] },
    ],
  },
];
