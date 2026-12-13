import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";
import { sr, fr, rd, ind } from "./ratioUtil";

// Class VIII Maths, Proportional Reasoning-2: 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// Numbers in the answers are worked out here, not typed by hand.

const u = (x: number, unit: string) => `${rd(x)} ${unit}`;

const M: QuizQuestion[] = [
  // ───────── proportionality ─────────
  mc("In a proportional relationship, two related quantities change by", "the same factor", ["the same difference", "different factors", "the same number added"], "Proportional quantities are multiplied by the same factor."),
  mc("The two ratios a : b and c : d are proportional when", "a × d = b × c", ["a + d = b + c", "a × b = c × d", "a − d = b − c"], "Cross multiplication gives equal products."),
  mc("Viswanath uses 6 cups of rice and 3 cups of urad dal. Puneet uses 4 cups of rice and 2 cups of urad dal. The cross products 6 × 2 and 3 × 4 are", "equal (12 and 12)", ["unequal (12 and 18)", "equal (18 and 18)", "unequal (6 and 12)"], "Both products are 12, so the ratios are proportional.", "pb_idli"),
  mc("Is 5 : 10 :: 6 : 12 a proportion?", "Yes, because 5 × 12 = 10 × 6", ["No, because 5 × 12 is not equal to 10 × 6", "No, because 5 is less than 6", "Yes, because 5 and 6 are close"], "Both products are 60."),
  // ───────── maps and RF ─────────
  mc("RF stands for", "Representative Fraction", ["Ratio Factor", "Real Figure", "Rounded Fraction"], "It is the ratio of a map distance to the real distance."),
  mc("In an RF of 1 : 60,00,000, the number 1 stands for", "1 cm on the map", ["1 km on the ground", "1 m on the map", "1 cm on the ground"], "1 cm on the map stands for 60,00,000 cm on the ground.", "pb_rf"),
  mc("On a map with RF 1 : 60,00,000, 1 cm stands for", "60 km", ["6 km", "600 km", "60 m"], "60,00,000 cm = 60,000 m = 60 km.", "pb_rf"),
  mc("The distance found from a map using the RF is the", "geographical (straight-line) distance", ["road distance", "railway distance", "distance by air only for aeroplanes"], "The ruler measures the straight line between two places."),
  mc("On a map with RF 1 : 30,00,000, 1 cm stands for", "30 km", ["3 km", "300 km", "3,000 km"], "30,00,000 cm = 30 km."),
  mc("Bengaluru to Chennai measures 4.8 cm on a map with 1 cm = 60 km. The distance is about", u(4.8 * 60, "km"), ["80 km", "1,440 km", "12.5 km"], "4.8 × 60 = 288, about 290 km.", "pb_scales"),
  mc("Two maps of different scales are used for the same two cities. The geographical distance is", "about the same on both", ["always double on the larger scale", "zero on one", "always different"], "Small differences come only from measuring errors.", "pb_scales"),
  // ───────── RF problems ─────────
  ...[[25, 6.4], [40, 7.5], [20, 9]].map(([k, d]) => mc(`On a map with RF 1 : ${ind(k * 100000)}, two towns are ${d} cm apart. The actual distance is`, u(d * k, "km"), [u(d * k * 10, "km"), u(d + k, "km"), u(d * k / 10, "km")], `1 cm = ${k} km, so ${d} × ${k} = ${rd(d * k)} km.`)),
  mc("Two cities 360 km apart are 4.5 cm apart on a map. The scale is 1 cm =", u(360 / 4.5, "km"), ["8 km", "810 km", "1,620 km"], "360 divided by 4.5 is 80."),
  mc("The RF of a map in which 1 cm stands for 80 km is", "1 : 80,00,000", ["1 : 8,00,000", "1 : 80,000", "1 : 8,00,00,000"], "80 km = 80,00,000 cm."),
  mc("A classroom 8 m by 6 m is drawn to the scale 1 : 50. The 8 m length is drawn as", "16 cm", ["8 cm", "160 cm", "1.6 cm"], "800 cm divided by 50 = 16 cm.", "pb_class"),
  // ───────── ratios with many terms ─────────
  mc("The ratio a : b : c : d means that for every a units of the first quantity there are b units of the second, c of the third and", "d units of the fourth", ["a + b units of the third", "d units of the first", "b + c units of the fourth"], "Every term refers to its own quantity."),
  mc("Viswanath's spice mix has coriander seeds : red chillies : toor dal : fenugreek seeds = 8 : 4 : 2 : 1. For 2 red chillies Puneet needs coriander seeds", "4 spoons", ["2 spoons", "8 spoons", "1 spoon"], "The chilli factor is ⟦1¦2⟧, so coriander = 8 × ⟦1¦2⟧ = 4.", "pb_manyterms"),
  mc("A purple shade needs red : blue : white = 2 : 3 : 5. With 10 litres of white paint, one part is", "2 litres", ["5 litres", "10 litres", "1 litre"], "10 divided by 5 = 2.", "pb_paint"),
  mc("With 10 litres of white paint in red : blue : white = 2 : 3 : 5, the total volume is", "20 litres", ["10 litres", "15 litres", "30 litres"], "4 + 6 + 10 = 20.", "pb_paint"),
  mc("Concrete has cement : sand : gravel = 1 : 1.5 : 3. With 3 bags of cement the mixture has", "16.5 bags", ["5.5 bags", "11 bags", "9 bags"], "3 + 4.5 + 9 = 16.5."),
  mc("The simplest form of 12 : 10 : 8 : 6 : 4 is", "6 : 5 : 4 : 3 : 2", ["12 : 10 : 8 : 6 : 4", "3 : 5 : 4 : 6 : 2", "6 : 5 : 4 : 3 : 1"], "The HCF is 2."),
  // ───────── dividing a whole ─────────
  mc("Dividing 12 in the ratio 2 : 1 gives the parts", "8 and 4", ["6 and 6", "10 and 2", "9 and 3"], "The sum of the terms is 3; one group is 4.", "pb_divide"),
  mc("The first part of x divided in the ratio a : b : c is", "x × a over (a + b + c)", ["x × a", "x over a", "x × a × b × c"], "Part = x × ⟦a¦a + b + c⟧."),
  mc("110 units of concrete are made in the ratio cement : sand : gravel = 1 : 1.5 : 3. The number of sets of 5.5 units is", "20", ["5.5", "110", "55"], "110 divided by 5.5 = 20."),
  mc("Red, blue and white paint in 2 : 3 : 5 make 50 mL of purple paint. The white paint is", "25 mL", ["10 mL", "15 mL", "30 mL"], "50 × ⟦5¦10⟧ = 25."),
  mc("The angles of a triangle are in the ratio 1 : 3 : 5. The largest angle is", "100°", ["60°", "90°", "150°"], "180° × ⟦5¦9⟧ = 100°.", "pb_triangle"),
  mc("A 150-minute cricket session is divided into warm-up : batting : bowling : fielding = 3 : 4 : 3 : 5. The batting time is", "40 minutes", ["30 minutes", "50 minutes", "60 minutes"], "One part = 150 divided by 15 = 10; 4 × 10 = 40."),
  mc("A library has Odiya : Hindi : English books = 3 : 2 : 1 with 288 Odiya books. The number of Hindi books is", "192", ["96", "144", "288"], "One part = 96; 2 × 96 = 192."),
  mc("100 coins of ₹10, ₹5, ₹2 and ₹1 are in the ratio 4 : 3 : 2 : 1 by number. The number of ₹5 coins is", "30", ["40", "20", "10"], "One part = 10; 3 × 10 = 30."),
  mc("A triangle can be drawn with sides in the ratio", "3 : 4 : 5", ["1 : 3 : 5", "1 : 2 : 4", "2 : 3 : 6"], "Only 3 : 4 : 5 satisfies that the sum of two sides exceeds the third.", "pb_triangle"),
  mc("A triangle cannot be drawn with sides in the ratio 1 : 3 : 5 because", "k + 3k is less than 5k", ["the sides are different", "the sum is odd", "5 is a prime number"], "The two short sides cannot reach across the long one.", "pb_nosuch"),
  mc("Triangles with sides in the ratio 3 : 4 : 5 are all", "similar but not all congruent", ["congruent", "equilateral", "isosceles"], "They have the same shape but their sizes may differ."),
  // ───────── pie charts ─────────
  mc("The angle of a slice of a pie chart is", "⟦quantity¦total⟧ × 360°", ["⟦quantity¦total⟧ × 180°", "quantity × 360°", "total × 360°"], "The 360° is divided in the ratio of the quantities."),
  mc("In a pie chart of 40 students with 12 getting grade A, the angle of grade A is", u(12 / 40 * 360, "°").replace(" °", "°"), ["90°", "120°", "72°"], "⟦12¦40⟧ × 360° = 108°.", "pb_pie1"),
  mc("In the grades pie chart (12, 10, 8, 6, 4 students) the angle of grade E is", "36°", ["54°", "72°", "18°"], "⟦4¦40⟧ × 360° = 36°.", "pb_pie1"),
  mc("In a vote of 360 people, 90 liked summer. The angle of the summer slice is", "90°", ["60°", "180°", "45°"], "Each person is 1° because the total is 360.", "pb_pie2"),
  mc("A pie chart shows 25% for sports. Its angle is", "90°", ["25°", "45°", "180°"], "25 × 3.6° = 90°.", "pb_pie2"),
  mc("In a pie chart, entertainment 50%, sports 25%, news 15% and information 10%. The information slice has angle", "36°", ["10°", "54°", "90°"], "10 × 3.6° = 36°.", "pb_pie2"),
  // ───────── inverse proportion ─────────
  mc("If 5 workers move 4500 bricks in a day, the number of workers needed for 18000 bricks in a day is", "20", ["5", "10", "40"], "4500 : 18000 :: 5 : x gives x = 20."),
  mc("As the speed of a vehicle increases, the time taken for the same distance", "decreases", ["increases", "stays the same", "doubles"], "More speed means less time."),
  mc("Speed × time for a fixed distance is", "constant", ["increasing", "decreasing", "zero"], "It is the distance."),
  mc("Two quantities x and y are in inverse proportion if", "xy is a constant", ["x + y is a constant", "⟦x¦y⟧ is a constant", "x − y is a constant"], "xy = k."),
  mc("If x changes by a factor n in an inverse proportion, y changes by the factor", "⟦1¦n⟧", ["n", "n + 1", "n − 1"], "The other quantity changes by the inverse factor."),
  mc("A bicycle is 3 times faster than walking. The time for the same trip becomes", "⟦1¦3⟧ of the walking time", ["3 times the walking time", "the same", "⟦1¦9⟧ of the walking time"], "Speed up 3 times, time down 3 times.", "pb_table"),
  mc("A car (60 km per hour) is 4 times as fast as a bicycle (15 km per hour). For the same distance the ratio of their times, car to bicycle, is", "1 : 4", ["4 : 1", "1 : 1", "16 : 1"], "Times are in the inverse ratio of the speeds."),
  mc("In the Lucknow to Kanpur table, the product of speed and time is", "90 km", ["18 km", "60 km", "30 km"], "5 × 18 = 15 × 6 = 30 × 3 = 60 × 1.5 = 90.", "pb_table"),
  mc("For two pairs (x, y) in inverse proportion, the product of the first pair equals", "the product of the second pair", ["the sum of the second pair", "the quotient of the second pair", "the difference of the second pair"], "Both products equal k."),
  mc("20 workers take 4 days to lay a road. 10 workers take", "8 days", ["2 days", "4 days", "5 days"], "20 × 4 = 10 × y, so y = 8.", "pb_steps"),
  mc("2 pumps fill a tank in 18 hours. 4 pumps fill it in", "9 hours", ["36 hours", "18 hours", "6 hours"], "2 × 18 = 4 × x."),
  mc("A school has food for 80 students for 15 days. With 20 more students the food lasts", "12 days", ["18 days", "20 days", "10 days"], "80 × 15 = 100 × x."),
  mc("If the number of workers is halved, the number of days to finish the same work", "doubles", ["is halved", "stays the same", "becomes four times"], "Inverse proportion."),
  mc("Which pair is in inverse proportion?", "painters hired and days to paint a wall", ["length of cloth and its price", "pencils bought and their cost", "pages of a book and the pages read"], "More painters mean fewer days."),
  mc("Which pair is in direct proportion?", "length of cloth bought and the price at a fixed rate", ["number of taps and time to fill a tank", "speed of a cyclist and time on a fixed route", "painters hired and days needed"], "Doubling the cloth doubles the price."),
  mc("24 pencils cost ₹120. The cost of 20 pencils is", "₹100", ["₹144", "₹96", "₹80"], "₹5 each; 20 × 5 = 100."),
  mc("A tank has water for 20 families for 6 days. With 10 more families the water lasts", "4 days", ["9 days", "3 days", "8 days"], "20 × 6 = 30 × x."),
  mc("For x : 16, 12, 3, 36 and y : 9, 12, 48, 4 the constant product xy is", "144", ["25", "36", "9"], "16 × 9 = 144.", "pb_inv14"),
  mc("A pump fills 2 tanks in 6 hours. 5 such tanks need", "15 hours", ["2.4 hours", "12 hours", "30 hours"], "Direct proportion: 6 × 5 divided by 2."),
  mc("25 rows of 12 chairs are rearranged with 20 chairs in a row. The number of rows is", "15", ["20", "10", "12"], "300 divided by 20."),
  mc("A school has 8 periods of 45 minutes. With 9 periods of equal length the same total time gives each period", "40 minutes", ["50 minutes", "45 minutes", "36 minutes"], "360 divided by 9."),
  mc("42 machines make toys in 63 days. The machines needed for 54 days are", "49", ["36", "54", "63"], "42 × 63 = x × 54."),
  mc("A car takes 2 hours at 60 km per hour. At 80 km per hour it takes", "1.5 hours", ["2.67 hours", "3 hours", "1 hour"], "60 × 2 = 80 × x."),
  // ───────── working together ─────────
  mc("The work rate of a person who finishes a job in t hours is", "⟦1¦t⟧ of the job per hour", ["t jobs per hour", "t² per hour", "⟦t¦2⟧ per hour"], "The part done in one hour."),
  mc("Ram takes 1 hour and Shyam takes 1.5 hours for the same job. Together they do in one hour", "⟦5¦3⟧ units", ["2.5 units", "⟦3¦5⟧ unit", "1 unit"], "1 + ⟦2¦3⟧ = ⟦5¦3⟧.", "pb_together"),
  mc("Ram and Shyam together take", "36 minutes", ["60 minutes", "90 minutes", "45 minutes"], "⟦3¦5⟧ hour = 36 minutes.", "pb_together"),
  mc("A small pump fills a tank in 3 hours and a large pump in 2 hours. Together they take", "1 hour 12 minutes", ["2 hours 30 minutes", "1 hour", "1 hour 30 minutes"], "⟦1¦3⟧ + ⟦1¦2⟧ = ⟦5¦6⟧ per hour, so ⟦6¦5⟧ hours."),
  mc("A does a job in 6 days and B in 12 days. Together they take", "4 days", ["9 days", "3 days", "6 days"], "⟦1¦6⟧ + ⟦1¦12⟧ = ⟦1¦4⟧."),
  mc("Tap A fills a tank in 4 hours and tap B empties it in 6 hours. Both open, the tank fills in", "12 hours", ["10 hours", "2.4 hours", "24 hours"], "⟦1¦4⟧ − ⟦1¦6⟧ = ⟦1¦12⟧."),
  // ───────── mixed ─────────
  mc("12 men build a wall in 10 days. The men needed to build it in 8 days are", "15", ["9.6", "20", "8"], "12 × 10 = x × 8."),
  mc("A journey takes 5 hours at 48 km per hour. To finish it in 4 hours the speed must be", "60 km per hour", ["38.4 km per hour", "52 km per hour", "64 km per hour"], "48 × 5 = x × 4."),
  mc("6 pumps fill 3 tanks in 8 hours. 4 pumps fill 2 tanks in", "8 hours", ["12 hours", "4 hours", "6 hours"], "8 × ⟦2¦3⟧ × ⟦6¦4⟧ = 8."),
  mc("5 printers print 2000 pages in 4 hours. 8 printers print in 3 hours", "2400 pages", ["1500 pages", "3200 pages", "2000 pages"], "2000 × ⟦8¦5⟧ × ⟦3¦4⟧ = 2400."),
  mc("10 men working 6 hours a day finish a job in 18 days. 15 men working 8 hours a day take", "9 days", ["12 days", "6 days", "27 days"], "10 × 18 × 6 = 15 × D × 8."),
  mc("If the speed is increased by 25%, the time for a fixed distance decreases by", "20%", ["25%", "15%", "30%"], "The new time is ⟦4¦5⟧ of the old time."),
];

const A: QuizQuestion[] = [
  ar("RF 1 : 40,00,000 means 1 cm on the map is 40 km on the ground.", "40,00,000 cm is 40 km.", 0, "40,00,000 cm divided by 1,00,000 = 40 km."),
  ar("The distance found from a map using the RF is the straight-line distance.", "Roads bend, so the road distance is usually longer.", 1, "Both are true, but the second does not explain the first: the RF simply compares map and ground lengths."),
  ar("Maps of different scales give about the same distance between two cities.", "The scale changes both the map distance and the number of km per cm.", 0, "4.8 × 60 and 9.7 × 30 are both about 290."),
  ar("In an inverse proportion the product of the two quantities stays the same.", "When one quantity changes by a factor n, the other changes by ⟦1¦n⟧.", 0, "That is why the product is constant."),
  ar("If 5 workers take 12 days, 10 workers take 6 days.", "Workers doubled, days halved, so the product stays 60.", 0, "5 × 12 = 10 × 6."),
  ar("20 workers take 4 days; 10 workers take 8 days.", "Workers halved, days doubled, so the product stays 80.", 0, "20 × 4 = 10 × 8."),
  ar("A purple paint made with red : blue : white = 2 : 3 : 5 and 10 litres of white needs 4 litres of red.", "One part is 2 litres.", 0, "2 × 2 = 4."),
  ar("The sum of the terms of a ratio gives the number of equal groups in dividing a whole.", "Parts are found by multiplying each term by the size of one group.", 0, "12 in 2 : 1 gives groups of 4."),
  ar("A triangle cannot have sides in the ratio 1 : 3 : 5.", "The sum of any two sides of a triangle must be greater than the third side.", 0, "k + 3k is less than 5k."),
  ar("All triangles with sides in the ratio 3 : 4 : 5 are congruent.", "They all have the same angles.", 3, "A is false: they are similar, not congruent. R is true."),
  ar("The angle of a pie chart slice is proportional to the quantity.", "The 360° is divided in the ratio of the quantities.", 0, "Angle = ⟦quantity¦total⟧ × 360°."),
  ar("A 72° slice of a pie chart is ⟦1¦5⟧ of the total.", "72° is ⟦72¦360⟧ of the full circle.", 0, "⟦72¦360⟧ = ⟦1¦5⟧."),
  ar("The angles in the ratio 1 : 3 : 5 of a triangle are 20°, 60° and 100°.", "The sum of the angles of a triangle is 180°.", 0, "180° × ⟦1¦9⟧, ⟦3¦9⟧ and ⟦5¦9⟧."),
  ar("Speed and time for a fixed distance are in inverse proportion.", "Doubling the speed halves the time.", 0, "Speed × time is the distance, a constant."),
  ar("The pairs 'length of cloth and its price' are in direct proportion.", "The price per metre is fixed.", 0, "Doubling the length doubles the price."),
  ar("For two pumps working together, the rates add.", "A pump that fills a tank in t hours fills ⟦1¦t⟧ of the tank each hour.", 0, "⟦1¦3⟧ + ⟦1¦2⟧ = ⟦5¦6⟧."),
  ar("A tap filling a tank in 4 hours and a drain emptying it in 6 hours take 12 hours to fill the tank.", "The rates are subtracted: ⟦1¦4⟧ − ⟦1¦6⟧ = ⟦1¦12⟧.", 0, "Net rate ⟦1¦12⟧ per hour."),
  ar("Ruler distances on a map marked 'not to scale' give only rough values.", "The scale of such a map is not exact.", 0, "That is why the answers are approximate."),
  ar("When speed rises by 25%, the time falls by 25%.", "Speed × time is constant, so the new time is ⟦4¦5⟧ of the old time.", 3, "A is false: the fall is 20%. R is true."),
  ar("The work rate ⟦1¦t⟧ of a person who takes t hours is used for working-together problems.", "Work and time for the same job are in direct proportion for the same workers.", 1, "Both are true but R is not the reason the rate is ⟦1¦t⟧."),
  ar("A pie chart of 36 students gives 10° to each student.", "360° divided by 36 is 10°.", 0, "The angle per student is 10°."),
  ar("The ratio a : b : c : d compares four quantities.", "In a : b :: c : d the two ratios are equal.", 1, "Both are true, but the second statement is about a proportion, not the reason for the first."),
  ar("In 1 : 1.5 : 3 with 3 bags of cement the total is 16.5 bags.", "Every term is multiplied by the factor 3.", 0, "3 + 4.5 + 9 = 16.5."),
  ar("The RF 1 : 25,00,000 and 6.4 cm on a map give an actual distance of 160 km.", "1 cm stands for 25 km on this map.", 0, "6.4 × 25 = 160."),
  ar("A bicycle at 15 km per hour takes ⟦1¦3⟧ of the walking time at 5 km per hour.", "Time is inversely proportional to speed for a fixed distance.", 0, "18 hours becomes 6 hours."),
];

// one assertion-reason question after about every third ordinary question
const out: QuizQuestion[] = [];
let ai = 0;
M.forEach((q, i) => { out.push(q); if ((i + 1) % 3 === 0 && ai < A.length) out.push(A[ai++]); });
while (ai < A.length) out.push(A[ai++]);
export const PB8_MCQS: QuizQuestion[] = out.map((q, i) => ({ ...q, id: i + 1 }));
void [sr, fr];
