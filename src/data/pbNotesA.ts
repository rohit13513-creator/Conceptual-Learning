import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Class VIII Maths (Ganita Prakash, Part II, Chapter 8), Proportional Reasoning-2.
// Topics 1 to 6: proportionality, maps, ratios with many terms, dividing in a ratio, Figure it Out 1, the pie chart.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

export const PB_A: CTopic[] = [
  {
    id: "pb1", category: "Proportionality", title: "Proportionality", heading: "Changing by the Same Factor",
    sub: "Proportional relationships and example 1.",
    blocks: [
      { t: "ul", items: ["**Proportional relationship:** a relationship in which two or more related quantities change by the same factor.", "**Ratio a : b:** for every a units of the first quantity, there are b units of the second quantity.", "**Proportional ratios:** two ratios a : b and c : d are proportional (a : b :: c : d) if a × d = b × c, or [a|b] = [c|d]."] },
      exm(1, "Viswanath made idlis with 6 cups of rice and 3 cups of urad dal; Puneet used 4 cups of rice and 2 cups of urad dal. Would their idlis taste the same (if cooked in the same way)?", ["Ratios: 6 : 3 and 4 : 2", "Cross multiplication: 6 × 2 = 12 and 3 × 4 = 12", "The products are equal, so the ratios are proportional", "The idlis are likely to taste the same (if all other ingredients are proportional too)"], "Yes, the idlis are likely to taste the same"),
      { t: "dia", id: "pb_idli" },
    ],
  },
  {
    id: "pb2", category: "Ratios in maps", title: "Ratios in Maps", heading: "The Representative Fraction",
    sub: "RF, finding actual distances, examples 2 and 3 and a classroom map.",
    blocks: [
      { t: "ul", items: ["**Representative Fraction (RF):** the ratio between a distance on the map and the corresponding actual distance on the ground, usually written in the lower right corner of a map.", "**Meaning of RF 1 : 60,00,000:** 1 cm on the map stands for 60,00,000 cm on the ground.", "It gives the **geographical distance** (straight-line distance), not the road distance.", "**Scale conversion:** 1 km = 1000 m = 1,00,000 cm."] },
      { t: "dia", id: "pb_rf" },
      { t: "qa", title: "Question 1", items: [["Convert 60,00,000 cm to kilometres.", "60,00,000 cm = [60,00,000|100] m = 60,000 m. 60,000 m = [60000|1000] km = 60 km. So on this map, 1 cm = 60 km."]] },
      { t: "h", s: "Actual distance from a map" },
      { t: "ol", items: ["**Step 1:** measure the distance between the two places on the map with a ruler (in cm).", "**Step 2:** convert the RF into '1 cm = ___ km'.", "**Step 3:** multiply the map distance by this number."] },
      { t: "qa", title: "Questions 2 and 3", items: [
        ["Using the map of South India (RF 1 : 60,00,000), find the geographical distance between Bengaluru and Chennai, and between Mangaluru and Chennai.", "On a map drawn to this scale, Bengaluru–Chennai measures about 4.8 cm: distance = 4.8 × 60 = about 290 km. Mangaluru–Chennai measures about 9.7 cm: distance = 9.7 × 60 = about 580 km. The given map is marked 'not to scale', so ruler readings on it give only rough values."],
        ["Do maps with different scales give the same geographical distance between the same two cities?", "Yes, approximately. On a map with RF 1 : 30,00,000 (1 cm = 30 km), Bengaluru–Chennai measures about 9.7 cm, and 9.7 × 30 = about 290 km again. Small differences come from measuring errors."],
      ] },
      { t: "dia", id: "pb_scales" },
      exm(2, "On a map with RF 1 : 25,00,000, two towns are 6.4 cm apart. Find the actual distance.", ["1 cm = 25,00,000 cm = 25 km", "Distance = 6.4 × 25 = 160 km"], "160 km"),
      exm(3, "Two cities 360 km apart are shown 4.5 cm apart on a map. Find the RF.", ["4.5 cm stands for 360 km = 3,60,00,000 cm", "RF = 4.5 : 3,60,00,000 = 1 : [3,60,00,000|4.5]", "RF = 1 : 80,00,000"], "RF = 1 : 80,00,000"),
      { t: "act", title: "Map of a classroom", steps: ["Measure the length and width of the room and the positions of the teacher's desk, blackboard, fans and lights.", "Divide each length by 50 (scale 1 : 50).", "Draw the sketch with symbols."], see: ["A room 8 m by 6 m (800 cm by 600 cm) becomes a 16 cm by 12 cm drawing."], why: ["All lengths are reduced by the same factor, so the sketch has the same shape as the room."] },
      { t: "dia", id: "pb_class" },
    ],
  },
  {
    id: "pb3", category: "Many terms", title: "Ratios with More than 2 Terms", heading: "a : b : c : d",
    sub: "Spice powder, paint and concrete; examples 4 to 6.",
    blocks: [
      { t: "ul", items: ["**Ratio with many terms:** a ratio such as a : b : c : d, which means for every a units of the first quantity, there are b units of the second, c units of the third and d units of the fourth.", "Viswanath's spice mix powder (coriander seeds : red chillies : toor dal : fenugreek seeds) is **8 : 4 : 2 : 1**.", "**Rule for many terms:** every term must change by the same factor to keep the proportional relationship."] },
      exm(4, "Puneet has only 2 red chillies and wants the same taste as Viswanath's powder (8 : 4 : 2 : 1). How much of the other ingredients should he use?", ["Chillies change from 4 to 2, so the factor is [2|4] = [1|2]", "Coriander = 8 × [1|2] = 4 spoons; toor dal = 2 × [1|2] = 1 spoon; fenugreek = 1 × [1|2] = 0.5 spoon", "New ratio 4 : 2 : 1 : 0.5", "8 : 4 : 2 : 1 :: 4 : 2 : 1 : 0.5"], "4 spoons, 1 spoon and 0.5 spoon"),
      { t: "dia", id: "pb_manyterms" },
      { t: "key", title: "Proportional ratios with many terms", s: "a : b : c : d :: p : q : r : s when [a|p] = [b|q] = [c|r] = [d|s]." },
      exm(5, "A shade of purple needs Red : Blue : White :: 2 : 3 : 5. Yasmin has 10 litres of white paint. How much red and blue paint should she add? What is the total volume?", ["White = 5 parts = 10 litres, so 1 part = [10|5] = 2 litres", "Red = 2 × 2 = 4 litres; Blue = 3 × 2 = 6 litres", "Total = 4 + 6 + 10 = 20 litres"], "Red 4 litres, blue 6 litres; total 20 litres"),
      { t: "dia", id: "pb_paint" },
      exm(6, "Cement concrete for pillars, beams and roofs has cement : sand : gravel :: 1 : 1.5 : 3. With 3 bags of cement, how many bags of concrete mixture can be made?", ["Factor = 3 (1 bag → 3 bags)", "cement : sand : gravel = 3 : 4.5 : 9", "Total = 3 + 4.5 + 9 = 16.5 bags"], "16.5 bags"),
      { t: "note", title: "Simplest form", s: "A ratio with many terms can be reduced to simplest form by dividing all terms by their HCF, e.g. 12 : 10 : 8 : 6 : 4 = 6 : 5 : 4 : 3 : 2 (HCF 2)." },
    ],
  },
  {
    id: "pb4", category: "Dividing a whole", title: "Dividing a Whole in a Given Ratio", heading: "Parts of a Quantity",
    sub: "The general rule and examples 7 to 9, with a triangle of angles 1 : 3 : 5.",
    blocks: [
      { t: "ul", items: ["**Dividing in a ratio:** splitting a whole into parts whose sizes are in a given ratio.", "For two terms (12 in the ratio 2 : 1): sum of terms = 2 + 1 = 3; size of one part = [12|3] = 4; parts = 2 × 4 = 8 and 1 × 4 = 4, so 12 gives 8 : 4."] },
      { t: "key", title: "General rule", s: "A quantity x divided in the ratio a : b : c : … gives the parts [a × x|a + b + c + …], [b × x|a + b + c + …], [c × x|a + b + c + …] and so on." },
      { t: "dia", id: "pb_divide" },
      exm(7, "110 units of concrete are needed with cement : sand : gravel = 1 : 1.5 : 3. How many units of each are needed?", ["One set = 1 + 1.5 + 3 = 5.5 units", "Number of sets = [110|5.5] = 20", "Cement = 1 × 20 = 20 units; sand = 1.5 × 20 = 30 units; gravel = 3 × 20 = 60 units"], "Cement 20, sand 30 and gravel 60 units"),
      exm(8, "Red, blue and white paint are mixed in the ratio 2 : 3 : 5 to make 50 mL of purple paint. Find each amount.", ["Sum of terms = 2 + 3 + 5 = 10", "Red = 50 × [2|10] = 10 mL", "Blue = 50 × [3|10] = 15 mL", "White = 50 × [5|10] = 25 mL"], "Red 10 mL, blue 15 mL, white 25 mL"),
      exm(9, "Construct a triangle with angles in the ratio 1 : 3 : 5.", ["Sum of angles of a triangle = 180°; sum of terms = 9", "A = 180° × [1|9] = 20°", "B = 180° × [3|9] = 60°", "C = 180° × [5|9] = 100°", "Draw AB, make 20° at A and 60° at B; the arms meet at C, where the angle is 100°"], "20°, 60° and 100°"),
      { t: "dia", id: "pb_triangle" },
    ],
  },
  {
    id: "pb5", category: "Figure it Out 1", title: "Figure it Out: Many Terms and Triangles", heading: "Questions 4 to 8",
    sub: "Cricket, library, coins and triangles with sides in a ratio.",
    blocks: [
      { t: "qa", title: "Questions 4 to 6", items: [
        ["A cricket session of 150 minutes has warm-up/cool-down : batting : bowling : fielding :: 3 : 4 : 3 : 5. How much time is spent on each activity?", "Sum of terms = 15; one part = [150|15] = 10 minutes. Warm-up/cool-down = 30 min, batting = 40 min, bowling = 30 min, fielding = 50 min. Check: 30 + 40 + 30 + 50 = 150 ✓."],
        ["A library has Odiya : Hindi : English books :: 3 : 2 : 1, with 288 Odiya books. How many Hindi and English books does it have?", "3 parts = 288, so 1 part = [288|3] = 96. Hindi = 2 × 96 = 192; English = 1 × 96 = 96."],
        ["100 coins are in the ratio ₹10 : ₹5 : ₹2 : ₹1 :: 4 : 3 : 2 : 1 (by number). How much money is there?", "One part = [100|10] = 10 coins. Coins: 40 of ₹10, 30 of ₹5, 20 of ₹2, 10 of ₹1. Money = 400 + 150 + 40 + 10 = ₹600."],
      ] },
      { t: "qa", title: "Questions 7 and 8", items: [
        ["Construct a triangle with side lengths in the ratio 3 : 4 : 5. Will all such triangles be congruent? Why or why not?", "For example, sides 3 cm, 4 cm, 5 cm or 6 cm, 8 cm, 10 cm. No, they are not all congruent, because their sizes are different. They all have the same shape (the same angles), so they are similar; each one is a right-angled triangle, as 3^{2} + 4^{2} = 5^{2}."],
        ["Can a triangle be constructed with side lengths in the ratio 1 : 3 : 5? Why or why not?", "Take sides k, 3k and 5k. k + 3k = 4k, which is less than 5k. The sum of any two sides of a triangle must be greater than the third side, so no such triangle exists."],
      ] },
      { t: "dia", id: "pb_nosuch" },
    ],
  },
  {
    id: "pb6", category: "Pie chart", title: "A Slice of the Pie", heading: "Angles in the Ratio of the Quantities",
    sub: "Pie chart, grades of 40 students and how to construct one.",
    blocks: [
      { t: "ul", items: ["**Pie chart:** a circle divided into slices (sectors) to show the proportions of different parts of a whole.", "**Angle of a slice:** it is proportional to the quantity, so the total angle 360° is divided in the ratio of the quantities."] },
      { t: "eq", lines: ["Angle of a slice = [quantity|total] × 360°"] },
      { t: "p", s: "**Grades of 40 students:**" },
      { t: "table", head: ["Grade", "A", "B", "C", "D", "E"], rows: [["Students", "12", "10", "8", "6", "4"], ["Simplest ratio", "6", "5", "4", "3", "2"], ["Angle", "108°", "90°", "72°", "54°", "36°"]] },
      { t: "ul", items: ["12 : 10 : 8 : 6 : 4 = 6 : 5 : 4 : 3 : 2 (HCF 2); sum of terms = 20.", "Grade A = [6|20] × 360° = 6 × 18 = 108°.", "Grade B = 5 × 18 = 90°; C = 4 × 18 = 72°; D = 3 × 18 = 54°; E = 2 × 18 = 36°.", "Check: 108 + 90 + 72 + 54 + 36 = 360 ✓."] },
      { t: "dia", id: "pb_pie1" },
      { t: "h", s: "Construction of a pie chart" },
      { t: "ol", items: ["**Step 1:** draw a circle with centre A and mark a radius AB.", "**Step 2:** measure 108° from AB at A (anti-clockwise) and draw radius AC.", "**Step 3:** measure 90° from AC and draw AD.", "**Step 4:** measure 72° from AD and draw AE.", "**Step 5:** similarly, measure 54° and draw AF; the remaining angle is 36°.", "**Step 6:** colour and label each slice."] },
      { t: "dia", id: "pb_piesteps" },
    ],
  },
];
