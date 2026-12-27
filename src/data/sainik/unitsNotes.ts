import type { CTopic } from "../carbonNotesTypes";
import { examples, practice } from "./build";
import { SK_UNITS_EX as X } from "./unitsEx";

export const SK_UNITS: CTopic[] = [
  {
    id: "sku1", category: "Basics", title: "Units and the Metric System", heading: "Measuring the Same Way Everywhere",
    sub: "Why not measure with your hand?",
    blocks: [
      { t: "key", title: "Measurement", s: "Comparing a quantity with a fixed quantity called a **unit**." },
      { t: "p", s: "Body parts such as a handspan, a foot or a cubit differ from person to person, so they are not reliable. **Standard units**, the same everywhere, are used instead." },
      { t: "p", s: "Every measurement has two parts, a number and a unit: in 5 kg, **5** is the number and **kg** is the unit." },
      { t: "key", title: "Metric system", s: "The system of units in which every unit is **10 times** the next smaller unit." },
      { t: "table", head: ["Prefix", "kilo", "hecto", "deca", "Base", "deci", "centi", "milli"], rows: [
        ["Means", "1000", "100", "10", "1", "[1|10]", "[1|100]", "[1|1000]"],
        ["Length", "km", "hm", "dam", "m (metre)", "dm", "cm", "mm"],
        ["Mass", "kg", "hg", "dag", "g (gram)", "dg", "cg", "mg"],
        ["Capacity", "kL", "hL", "daL", "L (litre)", "dL", "cL", "mL"],
      ] },
      { t: "note", title: "Memory trick", s: "**K**ing **H**enry **D**ied **B**y **D**rinking **C**hocolate **M**ilk = kilo, hecto, deca, Base, deci, centi, milli." },
      { t: "h", s: "The conversion ladder" },
      { t: "anim", id: "sk-ladder" },
      { t: "key", title: "Golden rule", s: "Big unit → small unit: **multiply** (by 10 for each step down). Small unit → big unit: **divide** (by 10 for each step up)." },
      ...examples(X, 1, 2),
    ],
  },
  {
    id: "sku2", category: "Measures", title: "Length, Mass and Capacity", heading: "How Long, How Heavy, How Much?",
    sub: "Three things we measure every day.",
    blocks: [
      { t: "h", s: "Length" },
      { t: "eq", lines: ["10 mm = 1 cm     10 cm = 1 dm", "100 cm = 1 m     1000 mm = 1 m", "1000 m = 1 km"] },
      { t: "p", s: "3 km 250 m = 3000 + 250 = 3250 m. 4.5 m = 4.5 × 100 = 450 cm. 2350 m = [2350|1000] = 2.35 km = 2 km 350 m. 75 mm = [75|10] = 7.5 cm." },
      { t: "note", title: "Do not forget the zero", s: "5 m 7 cm = 500 + 7 = **507 cm**, not 570 cm. Write the smaller part with the right number of digits (7 cm → ‘07’)." },
      { t: "h", s: "Mass (weight)" },
      { t: "eq", lines: ["1000 mg = 1 g     1000 g = 1 kg", "100 kg = 1 quintal     1000 kg = 1 tonne", "10 quintals = 1 tonne"] },
      { t: "p", s: "7250 g = 7 kg 250 g = 7.25 kg. 2 kg 50 g = 2000 + 50 = 2050 g. 3.6 quintals = 3.6 × 100 = 360 kg." },
      { t: "p", s: "Grain and sugarcane are measured in quintals, trucks and ships in tonnes, medicines in mg." },
      { t: "h", s: "Capacity and volume" },
      { t: "eq", lines: ["1000 mL = 1 L     1000 L = 1 kL", "1 mL = 1 cm³     1 L = 1000 cm³     1 m³ = 1000 L"] },
      { t: "p", s: "**Capacity** is how much liquid a container can hold. **Volume** is the space an object takes up." },
      { t: "p", s: "A box 10 cm × 10 cm × 10 cm has volume 1000 cm³, so it holds exactly 1 litre. 1 litre of water has a mass of 1 kg." },
    ],
  },
  {
    id: "sku3", category: "Measures", title: "Area Units", heading: "For Area, the Factor Is Squared",
    sub: "1 cm has 10 mm. Then how many mm² are in 1 cm²?",
    blocks: [
      { t: "key", title: "Area units", s: "1 cm = 10 mm, so 1 cm² = 10 × 10 = **100 mm²**." },
      { t: "anim", id: "sk-square" },
      { t: "eq", lines: ["1 cm² = 100 mm²     1 m² = 10,000 cm²", "1 hectare = 10,000 m²", "1 km² = 10,00,000 m² = 100 hectares"] },
      { t: "note", title: "Common trap", s: "1 m = 100 cm, but 1 m² = **10,000 cm²** (not 100 cm²) and 1 m³ = **10,00,000 cm³**." },
    ],
  },
  {
    id: "sku4", category: "Time", title: "Time and the 24-hour Clock", heading: "Time Counts in 60s",
    sub: "Time is not a metric unit.",
    blocks: [
      { t: "table", head: ["", "", ""], rows: [["60 s = 1 min", "60 min = 1 h", "24 h = 1 day"], ["7 days = 1 week", "12 months = 1 year", "365 days = 1 year"], ["366 days = 1 leap year", "10 years = 1 decade", "100 years = 1 century"], ["1000 years = 1 millennium", "3600 s = 1 h", "52 weeks 1 day = 1 year"]] },
      { t: "p", s: "**Hours → minutes:** multiply by 60: 2 h 15 min = 2 × 60 + 15 = 135 min. **Minutes → hours:** divide by 60: 200 min = 3 h 20 min ([200|60] = 3, remainder 20)." },
      { t: "key", title: "Leap year", s: "A year divisible by 4 (2024, 2028). A century year must be divisible by **400**: 2000 was a leap year, 1900 was not. February has 29 days in a leap year." },
      { t: "p", s: "**31 days:** Jan, Mar, May, Jul, Aug, Oct, Dec. **30 days:** Apr, Jun, Sep, Nov. **February:** 28 (29 in a leap year)." },
      { t: "h", s: "12-hour and 24-hour clock" },
      { t: "anim", id: "sk-clock24" },
      { t: "table", head: ["12-hour", "24-hour", "Rule"], rows: [
        ["9:30 a.m.", "09:30", "a.m. times stay the same"],
        ["12:00 midnight", "00:00", "Midnight is 00:00"],
        ["12:45 p.m.", "12:45", "12 noon to 12:59 p.m. stay the same"],
        ["9:30 p.m.", "21:30", "Other p.m. times: add 12 to the hours"],
        ["6:45 p.m.", "18:45", "24-hour → 12-hour: above 12, subtract 12 and write p.m."],
      ] },
      ...examples(X, 3, 4),
    ],
  },
  {
    id: "sku5", category: "Money and speed", title: "Money, Counting and Speed", heading: "Rupees, Dozens and Speed",
    sub: "How many is a gross?",
    blocks: [
      { t: "table", head: ["", "", "", "", ""], rows: [["₹1 = 100 paise", "1 pair = 2", "1 dozen = 12", "1 score = 20", "1 gross = 12 dozen = 144"]] },
      { t: "p", s: "₹7.50 = 750 paise; 5 dozen = 60; 3 gross = 3 × 144 = 432 = 36 dozen." },
      { t: "key", title: "Speed conversion", s: "1 km/h = [1000 m|3600 s] = [5|18] m/s." },
      { t: "ul", items: ["**km/h → m/s:** multiply by [5|18]. 72 km/h = 72 × [5|18] = 20 m/s.", "**m/s → km/h:** multiply by [18|5]. 15 m/s = 15 × [18|5] = 54 km/h."] },
    ],
  },
  {
    id: "sku6", category: "Mixed units", title: "Adding and Comparing", heading: "Adding, Subtracting and Comparing Mixed Units",
    sub: "Carry 1000, 100 or 60, as the units ask.",
    blocks: [
      { t: "key", title: "Mixed units", s: "Write the units in columns and work from the smaller unit. Carry or borrow **1000** for km-m and kg-g, **100** for m-cm and ₹-paise, and **60** for h-min and min-s." },
      ...examples(X, 5, 8),
      { t: "h", s: "Important facts to remember" },
      { t: "ul", items: ["Always change all quantities into the same unit before comparing, adding or ordering.", "1 m² = 10,000 cm², 1 hectare = 10,000 m², 1 m³ = 1000 L.", "1 L of water has a mass of 1 kg, and 1 mL = 1 cm³.", "1 day = 24 × 60 = 1440 minutes = 86,400 seconds; 1 week = 10,080 minutes.", "A century year is a leap year only if it is divisible by 400."] },
    ],
  },
  ...practice("sku", X, 9, 50),
  {
    id: "sku_map", category: "Mind map", title: "Mind Map", heading: "Conversion of Units at a Glance", sub: "The whole topic on one page.",
    blocks: [{ t: "mindmap" }],
  },
  {
    id: "sku_cc", category: "Competition Corner", title: "Calendar and Clock Puzzles", heading: "Competition Corner: Odd Days and Faulty Clocks",
    sub: "Harder questions for a high rank.",
    blocks: [
      { t: "key", title: "Odd days", s: "The days left over after complete weeks. 365 days = 52 weeks + 1 day, so an ordinary year has **1 odd day** and a leap year has **2**." },
      { t: "p", s: "So the same date falls one weekday later after an ordinary year, and two weekdays later when 29 February is crossed." },
      { t: "key", title: "Clocks that gain or lose", s: "A clock that gains x minutes in an hour shows (60 + x) minutes for every 60 real minutes; a losing clock shows (60 − x)." },
      { t: "key", title: "Chains of units", s: "Change one unit at a time and multiply the factors: km/h → m/min is × [1000|60]; L/min → mL/s is × [1000|60]." },
      ...examples(X, 51, 60),
    ],
  },
];
