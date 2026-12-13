import type { CompetencyQuestion } from "../types-custom";
import { rd } from "./ratioUtil";

// Class VIII Maths, Proportional Reasoning-2: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, answer, marks, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const PB8_COMPETENCY: CompetencyQuestion[] = [
  C("Idli batter", "Viswanath makes idli batter with 6 cups of rice and 3 cups of urad dal. Puneet uses 4 cups of rice and 2 cups of urad dal.", [
    q("Write the two ratios of rice to urad dal.", "6 : 3 and 4 : 2.", 1),
    q("What are the two cross products?", "6 × 2 = 12 and 3 × 4 = 12.", 1),
    q("Will the idlis taste the same? Give a reason.", "Yes, likely. The cross products are equal, so the ratios are proportional (both are 2 : 1).", 2),
  ], "pb_idli"),
  C("A map of South India", "A map of South India has the RF 1 : 60,00,000. Bengaluru and Chennai are 4.8 cm apart on it.", [
    q("How many kilometres does 1 cm stand for?", "60,00,000 cm = 60 km, so 1 cm = 60 km.", 1),
    q("Find the geographical distance from Bengaluru to Chennai.", `4.8 × 60 = ${rd(4.8 * 60)}, about 290 km.`, 1),
    q("Is the road distance equal, shorter or longer than this? Why?", "It is usually longer, because roads bend while the RF gives the straight-line distance.", 2),
  ], "pb_scales"),
  C("Two maps of one route", "On a map with RF 1 : 30,00,000 two cities are 9.7 cm apart. On a map with RF 1 : 60,00,000 the same cities are 4.8 cm apart.", [
    q("Find the actual distance from the first map.", `1 cm = 30 km, so 9.7 × 30 = ${rd(9.7 * 30)}, about 290 km.`, 1),
    q("Find the actual distance from the second map.", `1 cm = 60 km, so 4.8 × 60 = ${rd(4.8 * 60)}, about 290 km.`, 1),
    q("Why are the two answers about equal although the map distances differ?", "The scale is different too: when 1 cm stands for half as many km, the same route is drawn twice as long. Small differences come from measuring errors.", 2),
  ], "pb_scales"),
  C("A hiking trail", "A trail map has RF 1 : 50,000. Two huts are 8 cm apart on the map.", [
    q("How many km does 1 cm stand for?", "50,000 cm = 0.5 km.", 1),
    q("Find the actual distance between the huts.", "8 × 0.5 = 4 km.", 1),
    q("A trail of 6 km is how long on this map?", "6 divided by 0.5 = 12 cm.", 2),
  ]),
  C("Classroom plan", "A classroom is 8 m by 6 m. Students draw a plan to the scale 1 : 50, marking the desk, blackboard, fans and lights.", [
    q("Convert 8 m and 6 m into centimetres.", "800 cm and 600 cm.", 1),
    q("Find the length and width of the plan.", "800 divided by 50 = 16 cm and 600 divided by 50 = 12 cm.", 1),
    q("Why does the plan have the same shape as the room?", "Every length is reduced by the same factor, 50.", 2),
  ], "pb_class"),
  C("Spice mix", "Viswanath's spice powder uses coriander seeds : red chillies : toor dal : fenugreek seeds = 8 : 4 : 2 : 1. Puneet has only 2 red chillies.", [
    q("By what factor must each term be changed?", "4 chillies to 2, so the factor is ⟦1¦2⟧.", 1),
    q("How much coriander seeds does he use?", "8 × ⟦1¦2⟧ = 4 spoons.", 1),
    q("Write the new ratio and say how it relates to the first.", "4 : 2 : 1 : 0.5, and 8 : 4 : 2 : 1 :: 4 : 2 : 1 : 0.5 because every term is multiplied by ⟦1¦2⟧.", 2),
  ], "pb_manyterms"),
  C("Purple paint", "A shade of purple needs red : blue : white = 2 : 3 : 5. Yasmin has 10 litres of white paint.", [
    q("How many litres is one part?", "5 parts = 10 litres, so 1 part = 2 litres.", 1),
    q("How much red and blue paint does she add?", "Red 2 × 2 = 4 litres and blue 3 × 2 = 6 litres.", 1),
    q("What is the total volume? How much would she get from 50 mL in all?", "4 + 6 + 10 = 20 litres. For 50 mL: red 10 mL, blue 15 mL and white 25 mL.", 2),
  ], "pb_paint"),
  C("Concrete for a pillar", "Concrete for pillars has cement : sand : gravel = 1 : 1.5 : 3. A builder has 3 bags of cement.", [
    q("By what factor is each term multiplied?", "Factor 3, as 1 bag becomes 3 bags.", 1),
    q("How many bags of sand and gravel are needed?", "Sand 1.5 × 3 = 4.5 bags and gravel 3 × 3 = 9 bags.", 1),
    q("How many units of each are needed for 110 units of concrete?", "One set is 5.5 units, so 20 sets: cement 20, sand 30 and gravel 60 units.", 2),
  ]),
  C("A triangle with angles 1 : 3 : 5", "Anil draws a triangle whose angles are in the ratio 1 : 3 : 5.", [
    q("What is the sum of the angles of a triangle?", "180°.", 1),
    q("Find the largest angle.", "180° × ⟦5¦9⟧ = 100°.", 1),
    q("Find the other two angles and say what kind of triangle it is.", "180° × ⟦1¦9⟧ = 20° and 180° × ⟦3¦9⟧ = 60°. It is obtuse-angled because 100° is more than 90°.", 2),
  ], "pb_triangle"),
  C("Sides of triangles", "A student tries to draw triangles with sides in the ratios 3 : 4 : 5 and 1 : 3 : 5.", [
    q("Can a triangle with sides 3 cm, 4 cm and 5 cm be drawn?", "Yes, since 3 + 4 is more than 5.", 1),
    q("Can a triangle with sides in the ratio 1 : 3 : 5 be drawn?", "No.", 1),
    q("Explain your answer for 1 : 3 : 5, and say whether all 3 : 4 : 5 triangles are congruent.", "k + 3k = 4k is less than 5k, so the two short sides cannot meet. Triangles with sides 3 : 4 : 5 are similar but not congruent, as their sizes differ.", 2),
  ], "pb_nosuch"),
  C("Cricket practice", "A 150-minute cricket session has warm-up and cool-down : batting : bowling : fielding = 3 : 4 : 3 : 5.", [
    q("Find the sum of the terms.", "3 + 4 + 3 + 5 = 15.", 1),
    q("How long is one part?", "150 divided by 15 = 10 minutes.", 1),
    q("Find the time for each activity and check the total.", "Warm-up 30, batting 40, bowling 30 and fielding 50 minutes; 30 + 40 + 30 + 50 = 150.", 2),
  ]),
  C("School library", "A library has Odiya : Hindi : English books = 3 : 2 : 1. It has 288 Odiya books.", [
    q("How many books make one part?", "3 parts = 288, so 1 part = 96.", 1),
    q("How many Hindi books are there?", "2 × 96 = 192.", 1),
    q("How many books are there in all?", "288 + 192 + 96 = 576 books.", 2),
  ]),
  C("A box of coins", "There are 100 coins of ₹10, ₹5, ₹2 and ₹1 in the ratio 4 : 3 : 2 : 1 by number.", [
    q("How many coins make one part?", "100 divided by 10 = 10 coins.", 1),
    q("How many coins of each kind are there?", "40 of ₹10, 30 of ₹5, 20 of ₹2 and 10 of ₹1.", 1),
    q("How much money is there?", "400 + 150 + 40 + 10 = ₹600.", 2),
  ]),
  C("Grades of a class", "In a class of 40 students, the grades A, B, C, D and E are earned by 12, 10, 8, 6 and 4 students.", [
    q("Write the ratio in simplest form.", "6 : 5 : 4 : 3 : 2.", 1),
    q("Find the angle for grade A in a pie chart.", "⟦12¦40⟧ × 360° = 108°.", 1),
    q("Find the angles of the other four grades and check the total.", "90°, 72°, 54° and 36°; 108 + 90 + 72 + 54 + 36 = 360.", 2),
  ], "pb_pie1"),
  C("Favourite season", "360 people voted for their favourite season: 90 liked summer, 120 liked the rainy season and the rest liked winter.", [
    q("How many liked winter?", "360 − 90 − 120 = 150.", 1),
    q("How many degrees does each person get in the pie chart?", "360° divided by 360 = 1°.", 1),
    q("Give the angles of the three slices.", "Summer 90°, rainy 120° and winter 150°.", 2),
  ], "pb_pie2"),
  C("Monthly expenses", "A family spends food ₹6,000, rent ₹4,500, travel ₹1,500 and savings ₹3,000 in a month.", [
    q("What is the total?", "₹15,000.", 1),
    q("What angle stands for each ₹1,000?", "360° divided by 15 = 24°.", 1),
    q("Find the four angles.", "Food 144°, rent 108°, travel 36° and savings 72°.", 2),
  ]),
  C("School transport", "A pie chart of the modes of transport has bus 120°, walk 90°, cycle 60° and two-wheeler 60°. The remaining slice is cars.", [
    q("Find the angle of the car slice.", "360° − 330° = 30°.", 1),
    q("What fraction of the children come by car?", "⟦30¦360⟧ = ⟦1¦12⟧.", 1),
    q("If 18 children come by car, how many children took part, and how many came by bus?", "⟦1¦12⟧ of the children is 18, so 216 children. Bus is 120°, ⟦1¦3⟧ of 216 = 72 children.", 2),
  ], "pb_transport"),
  C("Lucknow to Kanpur", "Puneeth's father rode from Lucknow to Kanpur in 3 hours at 30 km per hour. By car at 60 km per hour he wonders how long it would take.", [
    q("What is the distance?", "30 × 3 = 90 km.", 1),
    q("Is 30 : 60 :: 3 : x correct? Why?", "No, because more speed means less time; it is an inverse proportion.", 1),
    q("Find the time by car.", "30 × 3 = 60 × x, so x = 1.5 hours.", 2),
  ], "pb_table"),
  C("Laying a road", "20 workers take 4 days to lay a road. A contractor then uses only 10 workers.", [
    q("What is constant in this problem?", "The product of the number of workers and the days, 80, is constant.", 1),
    q("How many days do 10 workers take?", "20 × 4 = 10 × y, so y = 8 days.", 1),
    q("How many days would 16 workers take?", "80 divided by 16 = 5 days.", 2),
  ], "pb_steps"),
  C("Ram and Shyam", "Ram cuts a quantity of vegetables in 1 hour and Shyam takes 1.5 hours.", [
    q("How much work does each do in one hour?", "Ram 1 unit and Shyam ⟦2¦3⟧ unit.", 1),
    q("How much work do they do together in one hour?", "1 + ⟦2¦3⟧ = ⟦5¦3⟧ units.", 1),
    q("How long will they take together?", "⟦5¦3⟧ : 1 :: 1 : x gives x = ⟦3¦5⟧ hour = 36 minutes.", 2),
  ], "pb_together"),
];
