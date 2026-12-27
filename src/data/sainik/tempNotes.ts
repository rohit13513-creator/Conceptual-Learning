import type { CTopic } from "../carbonNotesTypes";
import { examples, practice } from "./build";
import { SK_TEMP_EX as X } from "./tempEx";

export const SK_TEMP: CTopic[] = [
  {
    id: "skt1", category: "Basics", title: "Temperature and Heat", heading: "How Hot, How Cold?",
    sub: "Why does ice feel cold to your hand?",
    blocks: [
      { t: "key", title: "Temperature", s: "A measure of **how hot or how cold** a body is." },
      { t: "key", title: "Heat", s: "A form of **energy** that always flows **from a hotter body to a colder body**, until both are at the same temperature." },
      { t: "anim", id: "sk-heat" },
      { t: "p", s: "When you touch ice, heat flows from your hand to the ice, so the ice feels cold. When you touch a hot cup, heat flows from the cup to your hand." },
      { t: "note", title: "Touch is not reliable", s: "Keep one hand in cold water and the other in hot water. Then put both in lukewarm water. It feels **warm to the first hand and cold to the second**." },
    ],
  },
  {
    id: "skt2", category: "Thermometer", title: "The Thermometer", heading: "The Instrument That Measures Temperature",
    sub: "A liquid that rises when heated.",
    blocks: [
      { t: "key", title: "Thermometer", s: "The **instrument used to measure temperature**." },
      { t: "p", s: "A liquid thermometer is a thin glass tube with a bulb at one end, filled with **mercury or coloured alcohol**. When the bulb is heated, the liquid expands and rises; when it cools, the liquid contracts and falls." },
      { t: "note", title: "Mercury or alcohol?", s: "Mercury freezes at about −39 °C, so **alcohol thermometers** are used in very cold places. Mercury is poisonous, so **digital thermometers** are now widely used." },
      { t: "table", head: ["Type", "Range", "Key points"], rows: [
        ["Clinical thermometer", "35 °C to 42 °C (94 °F to 108 °F)", "Measures body temperature. A **kink** near the bulb stops the mercury from falling back, so it is jerked before use."],
        ["Laboratory thermometer", "−10 °C to 110 °C", "Measures liquids and other objects. No kink; it must stay in the liquid while reading."],
        ["Maximum-minimum thermometer", "", "Records the highest and lowest temperatures of the day; used in weather reports."],
        ["Digital thermometer", "", "Shows the reading as numbers; no mercury, so it is safe."],
      ] },
      { t: "h", s: "Precautions" },
      { t: "ul", items: ["Hold it by the top, not by the bulb.", "Read it with the eye level with the top of the liquid.", "Wash a clinical thermometer with an antiseptic before and after use.", "Never use a clinical thermometer for hot water; it can break."] },
    ],
  },
  {
    id: "skt3", category: "Scales", title: "The Three Scales", heading: "Celsius, Fahrenheit and Kelvin",
    sub: "Three ways to number the same hotness.",
    blocks: [
      { t: "key", title: "Temperature scale", s: "A set of numbers fixed between two points: the **melting point of ice** and the **boiling point of water**." },
      { t: "anim", id: "sk-scales" },
      { t: "table", head: ["Fixed point", "Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)"], rows: [
        ["Water freezes (ice melts)", "0 °C", "32 °F", "273 K"],
        ["Normal human body", "37 °C", "98.6 °F", "310 K"],
        ["Water boils", "100 °C", "212 °F", "373 K"],
        ["Parts between freezing and boiling", "100", "180", "100"],
      ] },
      { t: "ul", items: ["**Celsius** (also called centigrade) is used in daily life in India; named after Anders Celsius.", "**Fahrenheit** is used for body temperature on some thermometers; named after Daniel Gabriel Fahrenheit.", "**Kelvin** is the SI unit of temperature, written as K **without** the degree sign; named after Lord Kelvin.", "**Absolute zero:** 0 K = −273 °C, the lowest possible temperature. A Kelvin reading is never negative."] },
    ],
  },
  {
    id: "skt4", category: "Conversion", title: "Changing the Scale", heading: "Conversion Formulas",
    sub: "Multiply, divide and add 32.",
    blocks: [
      { t: "key", title: "Key relation", s: "100 Celsius parts = 180 Fahrenheit parts = 100 Kelvin parts, so 1 Celsius part = [9|5] Fahrenheit parts." },
      { t: "eq", lines: ["[C|5] = [F − 32|9] = [K − 273|5]"] },
      { t: "table", head: ["Convert", "Formula", "Steps"], rows: [
        ["°C → °F", "F = C × [9|5] + 32", "Multiply by 9, divide by 5, then add 32"],
        ["°F → °C", "C = (F − 32) × [5|9]", "Subtract 32 first, then multiply by 5 and divide by 9"],
        ["°C → K", "K = C + 273", "Add 273"],
        ["K → °C", "C = K − 273", "Subtract 273"],
        ["°F → K", "Change to °C, then add 273", "Two steps"],
      ] },
      ...examples(X, 1, 5),
    ],
  },
  {
    id: "skt5", category: "Conversion", title: "Change and Below Zero", heading: "Rise, Fall and Minus Temperatures",
    sub: "A rise is added. A fall is subtracted.",
    blocks: [
      { t: "key", title: "Change in temperature", s: "A rise or fall is a **difference of two readings**, so the 32 and the 273 are **not** added." },
      { t: "ul", items: ["A change of 1 °C = a change of [9|5] °F (1.8 °F) = a change of 1 K.", "A rise of 10 °C = a rise of 18 °F; a fall of 9 °F = a fall of 5 °C."] },
      { t: "note", title: "Common trap", s: "“The temperature rose by 10 °C. By how many °F did it rise?” The answer is **18 °F, not 50 °F**. ‘+ 32’ is used only for a reading, never for a change." },
      { t: "key", title: "Negative temperature", s: "A temperature **colder than 0 °C**, written with a minus sign. −5 °C is read ‘minus 5 degrees Celsius’ or ‘5 degrees below zero’." },
      { t: "p", s: "The lower the number, the colder it is: −10 °C < −3 °C < 0 °C < 4 °C." },
      { t: "anim", id: "sk-numberline" },
      { t: "ul", items: ["**Rise** → move up (add): from −4 °C, a rise of 10 °C gives −4 + 10 = 6 °C.", "**Fall** → move down (subtract): from 3 °C, a fall of 8 °C gives 3 − 8 = −5 °C.", "**Difference** between a reading above zero and one below zero: add the two numbers. Between 8 °C and −3 °C it is 8 + 3 = 11 °C."] },
    ],
  },
  {
    id: "skt6", category: "Average", title: "Average and Range", heading: "Average and Range of Temperature",
    sub: "What was the week like?",
    blocks: [
      { t: "key", title: "Average temperature", s: "The **sum of all the readings divided by the number of readings**." },
      { t: "eq", lines: ["Average = [Sum of all the temperatures|Number of readings]"] },
      { t: "key", title: "Range", s: "**Highest temperature − lowest temperature.**" },
      ...examples(X, 6, 7),
      { t: "h", s: "Important facts to remember" },
      { t: "ul", items: ["Normal body temperature: 37 °C = 98.6 °F = 310 K; a higher reading means fever.", "Ice melts at 0 °C; water boils at 100 °C (at sea level).", "Celsius and Fahrenheit readings are equal at −40.", "Kelvin = Celsius + 273.", "Room temperature is about 25 °C.", "To compare readings in different units, first change all of them to the same unit."] },
    ],
  },
  ...practice("skt", X, 8, 54),
  {
    id: "skt_map", category: "Mind map", title: "Mind Map", heading: "Temperature at a Glance", sub: "The whole topic on one page.",
    blocks: [{ t: "mindmap" }],
  },
  {
    id: "skt_cc", category: "Competition Corner", title: "Harder Questions", heading: "Competition Corner: Faulty and New Scales",
    sub: "Harder questions for a high rank.",
    blocks: [
      { t: "key", title: "Any scale at all", s: "On every correct thermometer the reading divides the gap between freezing and boiling in the same ratio:" },
      { t: "eq", lines: ["[C − 0|100 − 0] = [X − L|U − L]", "L = its reading in melting ice, U = its reading in boiling water"] },
      { t: "p", s: "On the **Réaumur** scale ice melts at 0 and water boils at 80, so [R|4] = [C|5]." },
      ...examples(X, 55, 67),
    ],
  },
];
