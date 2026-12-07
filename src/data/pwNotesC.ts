import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Pressure, Winds, Storms, and Cyclones. Topics 10 to 16: storms, lightning, safety, cyclones, quick revision.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const PW_C: CTopic[] = [
  {
    id: "pw10", category: "Storms", title: "How a Storm Forms", heading: "From Warm Rising Air to Rain and Strong Winds",
    sub: "Five steps from a hot afternoon to a storm.",
    blocks: [
      { t: "ol", items: [
        "The land gets heated. **Warm, moist air** becomes light and **rises**, making a **low-pressure** area.",
        "Cooler air from nearby **high-pressure** areas rushes in. It also gets heated and rises, and this goes on as a **cycle**.",
        "The rising air **expands and cools**. Its moisture **condenses** (changes from vapour to liquid) into water droplets, forming **clouds**.",
        "The droplets join to form heavier drops, which fall as **rain, hail or snow**.",
        "**Strong winds along with rain** is called a **storm**.",
      ] },
      { t: "anim", id: "storm" },
      { t: "p", s: "Storms are more frequent in **hot, humid, tropical** regions like India." },
      { t: "h", s: "Charges build up in the cloud" },
      { t: "ul", items: [
        "When warm air rises very high, the cold there turns some droplets into **ice particles**.",
        "Strong winds blowing **up and down** rub water droplets and ice particles together. Rubbing produces **static electric charges**.",
        "Light, **positively** charged ice particles move to the **top** of the cloud; heavier, **negatively** charged water droplets stay at the **bottom**.",
        "The negative bottom of the cloud makes the ground, trees and buildings below **positively** charged.",
      ] },
      { t: "qa", items: [
        ["Which two things are important for a thunderstorm to form?", "**Moisture** and **strong winds**."],
        ["Why do clouds form when moist air rises?", "The rising air **expands and cools**, and its water vapour **condenses** into droplets."],
      ] },
    ],
  },
  {
    id: "pw11", category: "Storms", title: "Lightning and Thunder", heading: "The Flash and the Roar",
    sub: "What happens when air can no longer hold the charges apart.",
    blocks: [
      { t: "p", s: "Normally **air is an insulator**: it does not let electricity pass, so it keeps opposite charges apart. When the charges become **very large**, air can no longer stop them and they suddenly jump across." },
      { t: "anim", id: "thunder" },
      { t: "key", title: "Three words to learn", s: "**Lightning:** a bright flash of light produced by a sudden flow of electric charges. **Thunder:** lightning heats the air suddenly, the air expands very fast and makes a loud sound. **Thunderstorm:** a storm with lightning and thunder." },
      { t: "p", s: "Lightning can occur **within a cloud**, **between clouds**, or **between a cloud and the ground**." },
      { t: "note", title: "Think: what if air were a good conductor?", s: "If air and clouds were **good conductors**, charges would keep flowing away slowly. No large charge would build up, so **lightning would not occur**." },
      { t: "h", s: "Local thunderstorms of India" },
      { t: "table", head: ["Name", "Region", "Benefit"], rows: [
        ["Kalboishakhi", "West Bengal, Bihar, Jharkhand", "Come before the monsoon and help kharif crops"],
        ["Bordoisila", "Assam", "Come before the monsoon and help kharif crops"],
        ["Mango showers", "Kerala, Karnataka, Tamil Nadu", "Help mangoes ripen"],
        ["Local thunderstorms", "Karnataka", "Help coffee plants grow"],
      ] },
      { t: "qa", items: [
        ["Why do we hear thunder after lightning?", "Lightning **heats the air suddenly**; the air expands very fast and makes the sound. Light also reaches us faster than sound."],
        ["Name the thunderstorm that helps mangoes ripen.", "**Mango showers.**"],
      ] },
    ],
  },
  {
    id: "pw12", category: "Safety", title: "Safety and Lightning Conductor", heading: "Staying Safe When the Sky Flashes",
    sub: "What to do outside, and the rod that protects a building.",
    blocks: [
      { t: "p", s: "Lightning can start **fires**, damage **buildings** and cause severe burns or death. These precautions protect us." },
      { t: "ul", items: [
        "Stay away from **tall objects** such as trees, poles and towers.",
        "Find a **low, open area** and **crouch down**, with as little contact with the ground as possible. **Do not lie flat.**",
        "Do not use an umbrella with a **metal rod**.",
        "Get **out of water**: ponds, rivers and swimming pools.",
        "Being inside a **car or bus** is comparatively safer.",
      ] },
      { t: "key", title: "Lightning conductor", s: "A **metal rod** fixed along the wall of a building during construction. Its **pointed top** is kept **higher than the highest point** of the building, and its other end is **buried deep in the ground**. It gives the charges an **easy, safe path into the ground**, instead of through the building." },
      { t: "anim", id: "conductor" },
      { t: "qa", items: [
        ["Why is it unsafe to stand under a tall tree during a thunderstorm?", "Lightning is more likely to strike **tall objects**."],
        ["Where is the lower end of a lightning conductor?", "**Buried deep in the ground.**"],
      ] },
    ],
  },
  {
    id: "pw13", category: "Cyclones", title: "How a Cyclone Forms", heading: "A Storm That Starts to Spin",
    sub: "Warm sea, released heat and the turning Earth.",
    blocks: [
      { t: "key", title: "Cyclone", s: "A **cyclone** is a very large, **spinning storm** that forms over **warm ocean waters**. At its centre is an area of **very low pressure**, and high-speed winds whirl around it. Its winds are much faster than those of an ordinary thunderstorm." },
      { t: "note", title: "Two ideas you need", s: "**1.** Warm air rises, leaving a low-pressure area below, and air from high-pressure areas moves in. **2.** Water **takes heat** to become vapour (evaporation), and the vapour **gives that heat back** when it turns into drops (condensation)." },
      { t: "anim", id: "cyclone-form" },
      { t: "ol", items: [
        "**Warm air rises from the sea.** The sun heats the ocean; the warm, moist air above it is light and rises, forming a low-pressure area.",
        "**Clouds form and heat is released.** The rising vapour condenses into drops and gives back its heat. The air gets warmer and rises faster and higher.",
        "**Pressure at the centre drops further** as more and more air rises from there.",
        "**Air rushes in from all sides** towards the centre. It also becomes warm and moist and rises, so the storm keeps growing stronger.",
        "**The air starts spinning.** The rotation of the Earth turns the rushing air, so it whirls around the centre: a cyclone.",
      ] },
      { t: "p", s: "The **fuel of a cyclone is warm, moist air from the ocean**. As long as it stays over warm sea water, it keeps getting this fuel and grows stronger." },
      { t: "note", title: "If the Earth stopped rotating", s: "Warm air would still rise and air would still rush in, so **storms could still form**. But the rushing air would not spin, so **spinning cyclones would not form**." },
      { t: "qa", items: [
        ["Where does the extra heat come from that makes a cyclone stronger?", "From **condensation**: water vapour gives back heat when it turns into drops."],
        ["What makes the air of a cyclone spin?", "The **rotation of the Earth**."],
      ] },
    ],
  },
  {
    id: "pw14", category: "Cyclones", title: "Eye, Weakening and Damage", heading: "Inside a Cyclone, and After It Reaches Land",
    sub: "The calm eye, the violent wall around it and the storm surge.",
    blocks: [
      { t: "anim", id: "cyclone-structure" },
      { t: "table", head: ["Part", "What it is like"], rows: [
        ["Eye", "The centre, with the **lowest pressure**. The wind is **calm** and the sky may be clear."],
        ["Eye wall", "The ring of tall clouds around the eye, with the **strongest winds** and **heaviest rain**."],
        ["Rain bands", "Spiral bands of clouds and rain spreading outward from the eye wall."],
      ] },
      { t: "h", s: "Why a cyclone dies over land" },
      { t: "p", s: "Once a cyclone reaches land, its supply of **warm, moist air is cut off**. It slowly loses strength and dies out. Even while weakening, it can leave damage that takes **months or years** to repair." },
      { t: "anim", id: "cyclone-land" },
      { t: "h", s: "Damage caused by cyclones" },
      { t: "ul", items: [
        "**Very strong winds:** Cyclone **Amphan (2020)** had peak winds of 270 km per hour.",
        "**Storm surge:** winds push sea water to the shore as a wall of water **3 to 12 m high**, flooding coastal and even far-off areas.",
        "**Heavy rain:** rivers overflow and landslides can occur.",
        "**Salty sea water** spoils drinking water and makes farm soil less fertile.",
        "**Blocked roads:** fallen trees and debris stop help from reaching people.",
        "**Power cuts** lasting days, disturbing emergency services and daily life.",
      ] },
      { t: "qa", items: [
        ["Is the weather stormy in the eye of a cyclone?", "**No.** The eye is **calm**; the strongest winds are in the eye wall."],
        ["What is a storm surge?", "A **wall of sea water** pushed to the shore by the winds, causing floods."],
      ] },
    ],
  },
  {
    id: "pw15", category: "Safety", title: "Protection from Cyclones", heading: "Warnings, Shelters and an Emergency Kit",
    sub: "How lives are saved, and three cyclones you should know.",
    blocks: [
      { t: "ol", items: [
        "Follow weather reports, alerts and warnings of the **India Meteorological Department (IMD)**.",
        "**Weather satellites** track cyclones and predict their path; national and international organisations work together.",
        "In cyclone-prone areas, keep an **emergency kit** ready: torch, water, dry food, medicines and documents.",
        "Move quickly to the nearest **cyclone shelter**.",
      ] },
      { t: "table", head: ["Cyclone", "Where", "Damage"], rows: [
        ["Amphan (2020)", "West Bengal and Odisha", "Winds up to 270 km per hour; houses and power lines destroyed, farmland flooded with salt water"],
        ["Fani (2019)", "Odisha", "Houses and trees flattened; long power cuts in Puri and Bhubaneswar"],
        ["Hudhud (2014)", "Andhra Pradesh", "Heavy damage in Visakhapatnam; roads, power and communication cut off"],
      ] },
      { t: "note", title: "What helped, and what more can be done", s: "**Early IMD warnings**, moving lakhs of people to **cyclone shelters** and disaster response teams saved lives. More strong shelters near the coast and **mangrove plantations** to reduce the storm surge would help further." },
      { t: "act", title: "Project: Where do thunderstorms strike most?",
        steps: ["Collect data on thunderstorms in different regions of India from IMD reports or newspapers.", "Compare how often they occur and how strong they are."],
        see: ["**Eastern and north-eastern India** (West Bengal, Odisha, Jharkhand, Bihar, Assam) and **Kerala** get frequent, strong thunderstorms, mostly before the monsoon."],
        why: ["Regions with **strong heating** and **plenty of moisture** get more thunderstorms."] },
      { t: "qa", items: [
        ["Which department monitors cyclones in India?", "The **India Meteorological Department (IMD)**."],
        ["Write three things to keep in an emergency kit.", "Any three of **torch, drinking water, dry food, medicines, documents**."],
      ] },
    ],
  },
  {
    id: "pw16", category: "Revision", title: "Mind Map and Quick Revision", heading: "The Whole Chapter on One Page",
    sub: "Read this once the night before a test.",
    blocks: [
      { t: "mindmap" },
      { t: "table", head: ["Idea", "In simple words"], rows: [
        ["Pressure", "Force per unit area; unit pascal (Pa)"],
        ["Area and pressure", "Smaller area, more pressure"],
        ["Liquid pressure", "More depth, more pressure; acts in all directions"],
        ["Air pressure", "Air presses on everything, in all directions"],
        ["Wind", "Air moves from high to low pressure"],
        ["Fast wind", "Fast-moving air has low pressure"],
        ["Storm", "Strong winds with rain"],
        ["Thunderstorm", "Storm with lightning and thunder"],
        ["Lightning", "Sudden flow of large charges within clouds, between clouds, or between a cloud and the ground"],
        ["Cyclone", "Spinning storm over warm ocean with a calm, low-pressure eye"],
      ] },
    ],
  },
];
