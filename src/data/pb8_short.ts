import type { ShortQuestion } from "../types-custom";
import { sr, fr, rd, cm, ind, gcd } from "./ratioUtil";

// Class VIII Maths, Proportional Reasoning-2: 40 two-mark questions and 20 three-mark questions, easiest first.
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question, answer, keyPoints, diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question, answer, keyPoints, diagram });

/** a map problem: RF 1 : k lakh-style, d cm on the map, actual distance in km */
const MAP = (km: number, d: number) =>
  v(`On a map with RF 1 : ${ind(km * 100000)}, two towns are ${d} cm apart. Find the actual distance.`, `1 cm stands for ${ind(km * 100000)} cm = ${km} km, so the distance is ${d} × ${km} = ${rd(d * km)} km.`, [`1 cm = ${km} km: 1 mark`, `${rd(d * km)} km: 1 mark`]);
/** divide a whole in a ratio of three terms */
const DIV3 = (x: number, p: number, q2: number, r: number, unit: string) => {
  const t = p + q2 + r;
  return v(`Divide ${x} ${unit} in the ratio ${p} : ${q2} : ${r}.`, `The sum of the terms is ${t}, so one part is ${x} divided by ${t} = ${rd(x / t)}. The shares are ${rd(p * x / t)}, ${rd(q2 * x / t)} and ${rd(r * x / t)} ${unit}.`, [`Sum ${t} and one part ${rd(x / t)}: 1 mark`, `Shares ${rd(p * x / t)}, ${rd(q2 * x / t)}, ${rd(r * x / t)}: 1 mark`]);
};
/** an inverse proportion problem with two numbers */
const INV = (what: string, a1: number, b1: number, a2: number, ask: string, unit: string) =>
  v(`${what}`, `The two quantities are in inverse proportion, so ${a1} × ${b1} = ${a2} × x, which gives x = ${rd((a1 * b1) / a2)} ${unit}.`, [`${a1} × ${b1} = ${a2} × x: 1 mark`, `${ask} = ${rd((a1 * b1) / a2)} ${unit}: 1 mark`]);

export const PB8_VERY_SHORT: ShortQuestion[] = [
  v("What is a proportional relationship?", "A relationship in which two or more related quantities change by the same factor.", ["Related quantities: 1 mark", "Same factor of change: 1 mark"]),
  v("What is the Representative Fraction (RF) of a map?", "It is the ratio of a distance on the map to the corresponding actual distance on the ground, usually written in the lower right corner of a map.", ["Map distance to ground distance: 1 mark", "Written in the corner of the map: 1 mark"], "pb_rf"),
  v("What does the RF 1 : 60,00,000 mean?", "1 cm on the map stands for 60,00,000 cm on the ground, which is 60 km. It gives the straight-line distance, not the road distance.", ["1 cm stands for 60,00,000 cm: 1 mark", "That is 60 km, a straight-line distance: 1 mark"], "pb_rf"),
  v("Convert 60,00,000 cm to kilometres.", "60,00,000 cm divided by 100 = 60,000 m, and 60,000 m divided by 1000 = 60 km.", ["To metres 60,000: 1 mark", "To kilometres 60: 1 mark"], "pb_rf"),
  MAP(25, 6.4), MAP(40, 7.5), MAP(20, 9),
  v("Two cities 360 km apart are 4.5 cm apart on a map. Find the RF.", "360 km = 3,60,00,000 cm. The RF is 4.5 : 3,60,00,000 = 1 : 80,00,000.", ["360 km = 3,60,00,000 cm: 1 mark", "RF = 1 : 80,00,000: 1 mark"]),
  v("A room 8 m by 6 m is drawn to the scale 1 : 50. What are the sides of the drawing?", "800 cm divided by 50 = 16 cm and 600 cm divided by 50 = 12 cm.", ["Convert 8 m = 800 cm and 6 m = 600 cm: 1 mark", "16 cm by 12 cm: 1 mark"], "pb_class"),
  v("Why do ruler readings on a map marked 'not to scale' give only rough distances?", "Because the scale of such a map is not exact, so equal lengths on the map do not stand for equal distances.", ["Scale not exact: 1 mark", "Only rough values: 1 mark"]),
  v("Write two differences between geographical distance and road distance.", "Geographical distance is the straight-line distance found from the map using the RF; road distance is along the roads and is usually longer because roads bend.", ["Straight line against along roads: 1 mark", "Road distance usually longer: 1 mark"]),
  v("What does the ratio 8 : 4 : 2 : 1 of coriander seeds : red chillies : toor dal : fenugreek seeds mean?", "For every 8 units of coriander seeds there are 4 units of red chillies, 2 of toor dal and 1 of fenugreek seeds.", ["Reads term by term: 1 mark", "Each term for its own ingredient: 1 mark"], "pb_manyterms"),
  v("Puneet has only 2 red chillies. By what factor does he change Viswanath's mix 8 : 4 : 2 : 1, and how much coriander does he use?", "The chillies change from 4 to 2, so the factor is ⟦1¦2⟧. Coriander = 8 × ⟦1¦2⟧ = 4 spoons.", ["Factor ⟦1¦2⟧: 1 mark", "Coriander 4 spoons: 1 mark"], "pb_manyterms"),
  v("Write 12 : 10 : 8 : 6 : 4 in simplest form.", "The HCF is 2, so the ratio is 6 : 5 : 4 : 3 : 2.", ["HCF 2: 1 mark", "6 : 5 : 4 : 3 : 2: 1 mark"]),
  v("Write 18 : 24 : 30 in simplest form.", `The HCF is ${gcd(gcd(18, 24), 30)}, so the ratio is ${18 / 6} : ${24 / 6} : ${30 / 6}.`, ["HCF 6: 1 mark", "3 : 4 : 5: 1 mark"]),
  v("Divide 12 in the ratio 2 : 1.", "The sum of the terms is 3, so one group is 12 divided by 3 = 4. The parts are 2 × 4 = 8 and 1 × 4 = 4.", ["3 groups of 4: 1 mark", "8 and 4: 1 mark"], "pb_divide"),
  DIV3(60, 2, 3, 5, "litres"), DIV3(90, 1, 2, 6, "rupees"),
  v("The angles of a triangle are in the ratio 2 : 3 : 4. Find the angles.", `The sum of the terms is 9 and the angles add up to 180°, so one part is 20°. The angles are ${2 * 20}°, ${3 * 20}° and ${4 * 20}°.`, ["Sum 9 and one part 20°: 1 mark", "40°, 60° and 80°: 1 mark"]),
  v("The angles of a quadrilateral are in the ratio 2 : 3 : 4 : 6. Find them.", "The sum of the terms is 15 and the angles add up to 360°, so one part is 24°. The angles are 48°, 72°, 96° and 144°.", ["One part 24°: 1 mark", "The four angles: 1 mark"]),
  v("Write the formula for the angle of a slice of a pie chart.", "Angle of a slice = ⟦quantity¦total⟧ × 360°. For percentages, angle = percent × 3.6°.", ["Quantity over total times 360°: 1 mark", "Percent × 3.6°: 1 mark"], "pb_pie1"),
  v("A pie chart shows 15% for News. Find the angle of the slice.", "Angle = 15 × 3.6° = 54°.", ["Use percent × 3.6°: 1 mark", "54°: 1 mark"]),
  v("In a class of 200 students, 25 like cricket. What angle does cricket get in a pie chart?", "Angle = ⟦25¦200⟧ × 360° = 45°.", ["⟦25¦200⟧ × 360°: 1 mark", "45°: 1 mark"]),
  v("360 people took part in a vote. What angle does each person get in a pie chart, and what angle do 90 people get?", "Each person gets 360° divided by 360 = 1°, so 90 people get 90°.", ["1° per person: 1 mark", "90°: 1 mark"], "pb_pie2"),
  v("A slice of 72° represents 30 students. How many students are there in all?", "72° is ⟦72¦360⟧ = ⟦1¦5⟧ of the circle, so the total is 30 × 5 = 150 students.", ["72° is ⟦1¦5⟧ of 360°: 1 mark", "Total 150: 1 mark"]),
  v("When are two quantities in inverse proportion?", "When their product xy is a constant: if one changes by a factor n, the other changes by the factor ⟦1¦n⟧.", ["xy = k: 1 mark", "Other changes by ⟦1¦n⟧: 1 mark"]),
  v("Are x : 40, 80, 25, 16 and y : 20, 10, 32, 50 in inverse proportion?", "The products are 40 × 20 = 800, 80 × 10 = 800, 25 × 32 = 800 and 16 × 50 = 800. They are equal, so the quantities are in inverse proportion.", ["Products 800 each: 1 mark", "So inverse proportion: 1 mark"]),
  v("x and y are in inverse proportion with x = 16 when y = 9. Find y when x = 12.", "The constant is 16 × 9 = 144, so y = 144 divided by 12 = 12.", ["k = 144: 1 mark", "y = 12: 1 mark"], "pb_inv14"),
  v("A bicycle is 3 times faster than walking. By what factor does the time change for the same distance?", "The time becomes ⟦1¦3⟧ of the walking time, the inverse of the speed factor 3 (18 hours become 6 hours).", ["Speed factor 3: 1 mark", "Time factor ⟦1¦3⟧: 1 mark"], "pb_table"),
  v("5 workers move 4500 bricks in a day. How many workers are needed to move 18000 bricks in a day?", "More bricks need more workers, so it is a direct proportion: 4500 : 18000 :: 5 : x, which gives x = ⟦18000 × 5¦4500⟧ = 20.", ["Direct proportion: 1 mark", "20 workers: 1 mark"]),
  INV("20 workers take 4 days to lay a road. How many days will 10 workers take?", 20, 4, 10, "x", "days"),
  v("Is the number of painters hired and the days needed to paint a wall of fixed size a direct or an inverse proportion? Give a reason.", "Inverse proportion, because more painters finish the wall in fewer days and their product stays the same.", ["Inverse proportion: 1 mark", "Reason: 1 mark"]),
  v("Is the number of pages of a book and the time to read them at a fixed speed a direct or an inverse proportion? Give a reason.", "Direct proportion, because more pages take more time at the same speed and the quotient stays the same.", ["Direct proportion: 1 mark", "Reason: 1 mark"]),
  v("A person finishes a job in 5 hours. What is the work rate per hour?", "The work rate is ⟦1¦5⟧ of the job per hour.", ["Whole job is 1 unit: 1 mark", "⟦1¦5⟧ per hour: 1 mark"]),
  v("A does a job in 6 days and B in 12 days. What part of the job do they do in one day together?", "⟦1¦6⟧ + ⟦1¦12⟧ = ⟦3¦12⟧ = ⟦1¦4⟧ of the job.", ["Add the rates: 1 mark", "⟦1¦4⟧ of the job: 1 mark"]),
  v("Three workers paint a fence in 4 days. How long will 4 workers take, and what assumption is needed?", "3 × 4 = 4 × x gives x = 3 days. We assume all workers work at the same speed every day.", ["x = 3 days: 1 mark", "Same speed assumption: 1 mark"]),
  v("If 24 pencils cost ₹120, what will 20 pencils cost?", "Direct proportion: 24 : 120 :: 20 : x, so x = ⟦120 × 20¦24⟧ = ₹100.", ["Direct proportion: 1 mark", "₹100: 1 mark"]),
  v("A school has 8 periods of 45 minutes a day. How long is each period with 9 periods a day if the total time stays the same?", "The total is 8 × 45 = 360 minutes, so each period is 360 divided by 9 = 40 minutes.", ["Total 360 minutes: 1 mark", "40 minutes: 1 mark"]),
  INV("12 men build a wall in 10 days. How many men will build it in 8 days?", 12, 10, 8, "x", "men"),
  v("A bus covers 120 km in 3 hours. At the same speed, how long will it take to cover 200 km?", "Distance and time are in direct proportion: 120 : 3 :: 200 : x, so x = ⟦3 × 200¦120⟧ = 5 hours.", ["Direct proportion: 1 mark", "5 hours: 1 mark"]),
];

export const PB8_SHORT: ShortQuestion[] = [
  s("Puneet has 2 red chillies and wants the same taste as Viswanath's powder 8 : 4 : 2 : 1. How much of the other ingredients should he use?", "The chillies change from 4 to 2, so the factor is ⟦1¦2⟧. Coriander = 8 × ⟦1¦2⟧ = 4 spoons, toor dal = 2 × ⟦1¦2⟧ = 1 spoon and fenugreek = 1 × ⟦1¦2⟧ = 0.5 spoon.", ["Factor ⟦1¦2⟧: 1 mark", "Coriander 4 and toor dal 1: 1 mark", "Fenugreek 0.5: 1 mark"], "pb_manyterms"),
  s("A purple shade needs red : blue : white = 2 : 3 : 5. Yasmin has 10 litres of white. Find the red and blue paint and the total volume.", "White = 5 parts = 10 litres, so 1 part = 2 litres. Red = 4 litres, blue = 6 litres and the total is 4 + 6 + 10 = 20 litres.", ["1 part = 2 litres: 1 mark", "Red 4 and blue 6 litres: 1 mark", "Total 20 litres: 1 mark"], "pb_paint"),
  s("110 units of concrete are needed with cement : sand : gravel = 1 : 1.5 : 3. How many units of each are needed?", "One set is 1 + 1.5 + 3 = 5.5 units, so there are 110 divided by 5.5 = 20 sets. Cement 20, sand 30 and gravel 60 units.", ["Set = 5.5 units: 1 mark", "20 sets: 1 mark", "20, 30 and 60 units: 1 mark"]),
  s("Construct a triangle with angles in the ratio 1 : 3 : 5. Find the angles and say how to draw it.", "The sum of the terms is 9 and the angles add up to 180°, so the angles are 20°, 60° and 100°. Draw AB, make 20° at A and 60° at B; the arms meet at C.", ["Sum of terms 9: 1 mark", "20°, 60° and 100°: 1 mark", "Draw AB with 20° at A and 60° at B: 1 mark"], "pb_triangle"),
  s("A cricket session of 150 minutes has warm-up and cool-down : batting : bowling : fielding = 3 : 4 : 3 : 5. Find the time for each.", "The sum of the terms is 15, so one part is 10 minutes. Warm-up 30, batting 40, bowling 30 and fielding 50 minutes; 30 + 40 + 30 + 50 = 150.", ["Sum 15, one part 10: 1 mark", "30, 40, 30 and 50 minutes: 1 mark", "Check total 150: 1 mark"]),
  s("A library has Odiya : Hindi : English books = 3 : 2 : 1 with 288 Odiya books. Find the Hindi and English books.", "3 parts = 288, so 1 part = 96. Hindi = 2 × 96 = 192 and English = 96.", ["1 part = 96: 1 mark", "Hindi 192: 1 mark", "English 96: 1 mark"]),
  s("100 coins of ₹10, ₹5, ₹2 and ₹1 are in the ratio 4 : 3 : 2 : 1 by number. How much money is there?", "One part is 10 coins, so there are 40, 30, 20 and 10 coins. The money is 400 + 150 + 40 + 10 = ₹600.", ["One part 10 coins: 1 mark", "40, 30, 20 and 10 coins: 1 mark", "Total ₹600: 1 mark"]),
  s("Divide ₹7,200 in the ratio 1 : 2 : 3 : 4 : 5 : 9.", "The sum is 24, so one part is ₹300. The parts are ₹300, ₹600, ₹900, ₹1,200, ₹1,500 and ₹2,700.", ["Sum 24: 1 mark", "One part ₹300: 1 mark", "All six parts: 1 mark"]),
  s("In a class of 40 students the grades A, B, C, D and E are earned by 12, 10, 8, 6 and 4 students. Find the angles of the pie chart.", "In simplest form 6 : 5 : 4 : 3 : 2 with sum 20, so one part is 360° divided by 20 = 18°. The angles are 108°, 90°, 72°, 54° and 36°.", ["Simplest ratio and sum 20: 1 mark", "One part 18°: 1 mark", "The five angles: 1 mark"], "pb_pie1"),
  s("Expenses are food ₹6,000, rent ₹4,500, travel ₹1,500 and savings ₹3,000. Find the angles of a pie chart.", "The total is ₹15,000, so each ₹1,000 is 360° divided by 15 = 24°. Food 144°, rent 108°, travel 36° and savings 72°.", ["Total ₹15,000: 1 mark", "₹1,000 = 24°: 1 mark", "The four angles: 1 mark"]),
  s("Can a triangle be constructed with sides in the ratio 1 : 3 : 5? Why or why not?", "Take sides k, 3k and 5k. k + 3k = 4k, which is less than 5k. The sum of any two sides of a triangle must be greater than the third, so no such triangle exists.", ["Sides k, 3k and 5k: 1 mark", "k + 3k is less than 5k: 1 mark", "Triangle inequality fails: 1 mark"], "pb_nosuch"),
  s("Will all triangles with sides in the ratio 3 : 4 : 5 be congruent? Why or why not?", "No. For example 3, 4, 5 cm and 6, 8, 10 cm have different sizes. They have the same angles, so they are similar, and each is right-angled because 3^{2} + 4^{2} = 5^{2}.", ["Not congruent, sizes differ: 1 mark", "Similar: 1 mark", "Right-angled as 9 + 16 = 25: 1 mark"]),
  s("Check which of these are in inverse proportion: (ii) x : 40, 80, 25, 16 with y : 20, 10, 12.5, 8 and (iii) x : 30, 90, 150, 10 with y : 15, 5, 3, 45.", "(ii) The products are 800, 800, 312.5 and 128, not equal, so it is not inverse (here ⟦x¦y⟧ = 2, direct). (iii) The products are 450, 450, 450 and 450, so it is inverse.", ["(ii) products unequal: 1 mark", "(ii) direct, not inverse: 1 mark", "(iii) inverse, product 450: 1 mark"]),
  s("A school has food for 80 students for 15 days. If 20 more students join, for how many days will the food last?", "More students means fewer days, so it is inverse. 80 × 15 = 100 × x, so x = ⟦1200¦100⟧ = 12 days.", ["Inverse proportion: 1 mark", "80 × 15 = 100 × x: 1 mark", "12 days: 1 mark"]),
  s("Ram cuts the vegetables in 1 hour and Shyam takes 1.5 hours. How long will they take together?", "Ram does 1 unit and Shyam ⟦2¦3⟧ unit in one hour, so together ⟦5¦3⟧ units. ⟦5¦3⟧ : 1 :: 1 : x gives x = ⟦3¦5⟧ hour = 36 minutes.", ["Rates 1 and ⟦2¦3⟧: 1 mark", "Together ⟦5¦3⟧ per hour: 1 mark", "36 minutes: 1 mark"], "pb_together"),
  s("A small pump fills a tank in 3 hours and a large pump in 2 hours. How long will both take together?", "In one hour they fill ⟦1¦3⟧ + ⟦1¦2⟧ = ⟦5¦6⟧ of the tank, so the time is ⟦6¦5⟧ hours = 1 hour 12 minutes.", ["Rates ⟦1¦3⟧ and ⟦1¦2⟧: 1 mark", "Sum ⟦5¦6⟧: 1 mark", "1 hour 12 minutes: 1 mark"]),
  s("Tap A fills a tank in 4 hours and tap B empties it in 6 hours. With both open, how long will the tank take to fill?", "The net rate is ⟦1¦4⟧ − ⟦1¦6⟧ = ⟦1¦12⟧ per hour, so the tank fills in 12 hours.", ["Rates ⟦1¦4⟧ and ⟦1¦6⟧: 1 mark", "Subtract the emptying rate: 1 mark", "12 hours: 1 mark"]),
  s("6 pumps fill 3 tanks in 8 hours. How long will 4 pumps take to fill 2 tanks?", "Tanks 3 to 2 (direct) multiply the time by ⟦2¦3⟧. Pumps 6 to 4 (inverse) multiply it by ⟦6¦4⟧. Time = 8 × ⟦2¦3⟧ × ⟦6¦4⟧ = 8 hours.", ["Tanks factor ⟦2¦3⟧: 1 mark", "Pumps factor ⟦6¦4⟧: 1 mark", "8 hours: 1 mark"]),
  s("5 printers print 2000 pages in 4 hours. How many pages will 8 printers print in 3 hours?", "Printers 5 to 8 (direct) give a factor ⟦8¦5⟧ and hours 4 to 3 (direct) give ⟦3¦4⟧. Pages = 2000 × ⟦8¦5⟧ × ⟦3¦4⟧ = 2400.", ["Printers factor ⟦8¦5⟧: 1 mark", "Hours factor ⟦3¦4⟧: 1 mark", "2400 pages: 1 mark"]),
  s("If the speed of a vehicle is increased by 25%, by what percent does the time for a fixed distance decrease?", "Speed × time is constant, so the new time is ⟦100¦125⟧ = ⟦4¦5⟧ of the old time. The decrease is ⟦1¦5⟧, which is 20%.", ["Speed × time constant: 1 mark", "New time ⟦4¦5⟧ of old: 1 mark", "Decrease 20%: 1 mark"]),
];
void [sr, fr, cm];
