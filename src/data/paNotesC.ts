import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Topics 12 to 16: Figure it Out 3, unit conversions and temperature, Figure it Out 4 (two parts), important differences.

export const PA_C: CTopic[] = [
  {
    id: "pa12", category: "Figure it Out 3", title: "Figure it Out: Sharing and Mixing", heading: "Questions 26 to 30",
    sub: "Dividing amounts and mixing paints, acid, rice and dal.",
    blocks: [
      { t: "qa", title: "Questions 26 to 28", items: [
        ["Divide ₹4,500 into two parts in the ratio 2 : 3.", "Each group = [4500|5] = 900. Parts = 2 × 900 = ₹1,800 and 3 × 900 = ₹2,700."],
        ["Acid and water are mixed in the ratio 1 : 5. How much acid and water is in 240 mL of the solution?", "Each group = [240|6] = 40 mL. Acid = 40 mL, water = 5 × 40 = 200 mL."],
        ["Blue and yellow paints are mixed in the ratio 3 : 5 to make green paint. How much of each is needed for 40 mL? If 20 mL more yellow is added, what is the new ratio?", "Each group = [40|8] = 5 mL. Blue = 15 mL, yellow = 25 mL. New yellow = 25 + 20 = 45 mL. New ratio = 15 : 45 = 1 : 3."],
      ] },
      { t: "qa", title: "Questions 29 and 30", items: [
        ["Rice and urad dal are mixed in the ratio 2 : 1 for soft idlis. How many cups of each are needed for 6 cups of mixture?", "Each group = [6|3] = 2 cups. Rice = 4 cups, urad dal = 2 cups."],
        ["One bucket of orange paint has red and yellow in the ratio 3 : 5. One more bucket of yellow paint is added. What is the new ratio of red to yellow?", "In 1 bucket: red = [3|8] bucket, yellow = [5|8] bucket. New yellow = [5|8] + 1 = [13|8] bucket. Red : yellow = [3|8] : [13|8] = 3 : 13."],
      ] },
    ],
  },
  {
    id: "pa13", category: "Units and temperature", title: "Unit Conversions and Temperature", heading: "Convert Before You Compare",
    sub: "Useful conversions, °C and °F, example 12.",
    blocks: [
      { t: "key", title: "Unit conversion", s: "Changing a measurement from one unit to another without changing its amount; it is needed before comparing ratios." },
      { t: "table", head: ["Quantity", "Conversion"], rows: [["Length", "1 metre = 3.281 feet"], ["Area", "1 square metre = 10.764 square feet"], ["Area", "1 acre = 43,560 square feet"], ["Area", "1 hectare = 10,000 square metres = 2.471 acres"], ["Volume", "1 millilitre (mL) = 1 cubic centimetre (cc)"], ["Volume", "1 litre = 1,000 mL = 1,000 cc"], ["Mass", "1 tonne = 1,000 kg"]] },
      { t: "dia", id: "pa_conv" },
      { t: "h", s: "Temperature" },
      { t: "key", title: "Temperature conversion", s: "Fahrenheit and Celsius are **not proportional** (0 °C = 32 °F), so a formula is used." },
      { t: "eq", lines: ["Fahrenheit = [9|5] × Celsius + 32", "Celsius = [5|9] × (Fahrenheit − 32)"] },
      { t: "dia", id: "pa_temp" },
      exm(12, "Convert 25 °C to Fahrenheit and 212 °F to Celsius.", ["F = [9|5] × 25 + 32 = 45 + 32 = 77 °F", "C = [5|9] × (212 − 32) = [5|9] × 180 = 100 °C"], "77 °F and 100 °C"),
    ],
  },
  {
    id: "pa14", category: "Figure it Out 4 (1)", title: "Figure it Out: Everyday Problems (1)", heading: "Questions 31 to 37",
    sub: "Juice, buses, crowded cities, a crane, Lilavati, ages and gold.",
    blocks: [
      { t: "qa", title: "Questions 31 and 32", items: [
        ["Anagh mixes 600 mL of orange juice with 900 mL of apple juice. Write the ratio of orange juice to apple juice in simplest form.", "600 : 900; HCF = 300. Ratio = 2 : 3."],
        ["Last year 3 buses carried 162 students and teachers, and all buses were full. This year there are 204 students and teachers. How many buses are needed? Will all buses be full?", "One bus holds [162|3] = 54 people. [204|54] is about 3.78, so 4 buses are needed. 4 buses hold 4 × 54 = 216 people; 216 − 204 = 12 seats stay empty. So not all buses will be full."],
      ] },
      { t: "qa", title: "Question 33", items: [["Delhi has area 1,484 sq. km and population about 30 million; Mumbai has area 550 sq. km and population 20 million. Which city is more crowded? Why?", "Compare people per sq. km. Delhi = [30000000|1484] = about 20,216 people per sq. km. Mumbai = [20000000|550] = about 36,364 people per sq. km. Mumbai is more crowded, as more people live in each sq. km."]] },
      { t: "dia", id: "pa_crowd" },
      { t: "qa", title: "Questions 34 to 37", items: [
        ["A crane of height 155 cm has its neck and rest of the body in the ratio 4 : 6. If a person of height h had the same ratio, how tall would the neck be?", "Groups = 4 + 6 = 10. Neck = [4|10] × h. Crane's neck = [4|10] × 155 = 62 cm. For a person of height 150 cm, neck = [4|10] × 150 = 60 cm (a very long neck!)."],
        ["A problem from Lilavati: \"If 2 [1|2] palas of saffron cost [3|7] niskas, O expert businessman! tell me quickly what quantity of saffron can be bought for 9 niskas?\"", "Price : saffron gives [3|7] : 2 [1|2] :: 9 : x, so x = 2 [1|2] × 9 × [7|3] = [105|2] = 52.5 palas."],
        ["Harmain is 1 year old and her brother is 5 years old. What will be Harmain's age when the ratio of her age to her brother's age is 1 : 2?", "After x years: (1 + x) : (5 + x) = 1 : 2. Cross multiplication: 2(1 + x) = 5 + x, so 2 + 2x = 5 + x, x = 3. Harmain will be 4 years old (brother 8; 4 : 8 = 1 : 2)."],
        ["The masses of equal volumes of gold and water are in the ratio 37 : 2. If 1 litre of water has mass 1 kg, what is the mass of 1 litre of gold?", "37 : 2 :: x : 1, so x = [37|2] = 18.5 kg."],
      ] },
    ],
  },
  {
    id: "pa15", category: "Figure it Out 4 (2)", title: "Figure it Out: Everyday Problems (2)", heading: "Questions 38 to 42",
    sub: "Manure, a tap, land, a tractor and the ten rupee coin.",
    blocks: [
      { t: "qa", title: "Questions 38 to 40", items: [
        ["10 tonnes of cow manure are applied to 1 acre of land. How much manure is needed for a plot of 200 ft by 500 ft?", "Area = 200 × 500 = 100,000 sq. ft. 1 acre = 43,560 sq. ft, so 10 : 43560 :: x : 100000. x = [10 × 100000|43560] = about 22.96 tonnes (about 23 tonnes)."],
        ["A tap fills a 500 mL mug in 15 seconds. How long does it take to fill a 10-litre bucket?", "10 litres = 10,000 mL. 500 : 15 :: 10000 : x, so x = [15 × 10000|500] = 300 seconds = 5 minutes."],
        ["One acre of land costs ₹15,00,000. What is the cost of 2,400 square feet of the same land?", "1 acre = 43,560 sq. ft. 43560 : 1500000 :: 2400 : x, so x = [1500000 × 2400|43560] = about ₹82,645."],
      ] },
      { t: "qa", title: "Questions 41 and 42", items: [
        ["A tractor ploughs 4 times faster than a pair of oxen. Oxen take 6 hours for 1 acre. How long for a 20-acre field with oxen, and with a tractor?", "Oxen: 1 : 6 :: 20 : x, so x = 20 × 6 = 120 hours. Tractor takes [1|4] of the time: [6|4] = 1.5 hours per acre. Tractor for 20 acres = 20 × 1.5 = 30 hours."],
        ["The ₹10 coin is cupro-nickel: copper and nickel in the ratio 3 : 1, mass 7.74 g. Copper costs ₹906 per kg and nickel ₹1,341 per kg. Find the cost of these metals in one coin.", "Copper = [3|4] × 7.74 = 5.805 g; nickel = [1|4] × 7.74 = 1.935 g. Cost of copper = [906|1000] × 5.805 = about ₹5.26. Cost of nickel = [1341|1000] × 1.935 = about ₹2.59. Total about ₹7.85, which is less than ₹10."],
      ] },
    ],
  },
  {
    id: "pa16", category: "Important differences", title: "Important Differences", heading: "Side by Side",
    sub: "Ratio and proportion, factor and difference, when the Rule of Three works.",
    blocks: [
      { t: "dia", id: "pa_differences" },
      { t: "h", s: "Ratio and proportion" },
      { t: "table", head: ["Ratio", "Proportion"], rows: [["Compares two quantities", "Compares two ratios"], ["Written a : b", "Written a : b :: c : d"], ["Has 2 terms", "Has 4 terms"]] },
      { t: "h", s: "Changing by a factor and by a difference" },
      { t: "table", head: ["Same factor (multiply or divide)", "Same difference (add or subtract)"], rows: [["Ratio stays proportional", "Ratio changes"], ["Shape of an image stays similar", "Image looks distorted"], ["Example: 60 : 40 to 30 : 20", "Example: 60 : 40 to 40 : 20"]] },
      { t: "h", s: "Rule of Three works and does not work" },
      { t: "table", head: ["Rule of Three works", "Rule of Three does not work"], rows: [["Both quantities increase (or decrease) together by the same factor", "One quantity increases while the other decreases"], ["Example: more glasses, more sugar", "Example: more speed, less time"]] },
    ],
  },
];
