import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// Class IX Maths, Measuring Space: Perimeter and Area. 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// A fraction is written ⟦top¦bottom⟧. Numbers that need arithmetic are worked out in code, with π = ⟦22¦7⟧ unless stated.

const PI = 22 / 7;
/** a number rounded to 2 decimal places, written without trailing zeros */
const f = (x: number): string => String(Math.round(x * 100) / 100);
const arcLen = (r: number, deg: number) => 2 * PI * r * (deg / 360);
const sector = (r: number, deg: number) => PI * r * r * (deg / 360);
const heron = (a: number, b: number, c: number) => { const s = (a + b + c) / 2; return Math.sqrt(s * (s - a) * (s - b) * (s - c)); };

const M: QuizQuestion[] = [
  // ───────── perimeter ─────────
  mc("The perimeter of a square of side 9 cm is", "36 cm", ["18 cm", "81 cm", "27 cm"], "4 × 9 = 36.", "ms_perim"),
  mc("The perimeter of an equilateral triangle of side 7 cm is", "21 cm", ["14 cm", "49 cm", "28 cm"], "3 × 7 = 21.", "ms_perim"),
  mc("The perimeter of a rectangle of sides 12 cm and 5 cm is", "34 cm", ["17 cm", "60 cm", "24 cm"], "2 × (12 + 5) = 34.", "ms_perim"),
  mc("The ratio of the perimeter of a square to its side is", "4 : 1", ["3 : 1", "2 : 1", "1 : 4"], "Perimeter 4a and side a give 4 : 1."),
  mc("The ratio of the perimeter of an equilateral triangle to its side is", "3 : 1", ["4 : 1", "2 : 1", "6 : 1"], "Perimeter 3a and side a give 3 : 1."),
  mc("The stagger on a race track is", "the distance between the starting points of adjacent lanes", ["the length of one bend", "the width of a lane", "the length of the whole track"], "Runners in outer lanes must start ahead to run the same distance."),
  mc("Runners in outer lanes start ahead because", "their bends are longer", ["they run faster", "the straights are longer", "the lanes are narrower"], "A bend of larger radius is longer."),
  // ───────── the number π ─────────
  mc("The number π is the ratio of", "circumference to diameter", ["radius to diameter", "circumference to radius", "area to diameter"], "π = C ÷ D for every circle.", "ms_pi"),
  mc("A home measurement of π with a thread gives a value between", "3.1 and 3.2", ["3.2 and 3.3", "2.9 and 3.0", "3.5 and 3.6"], "π is about 3.14."),
  mc("A thread wrapped 20 times round a reel of diameter 5 cm is 314 cm long. The value of π found is", "3.14", ["6.28", "15.7", "62.8"], "314 ÷ (20 × 5) = 3.14."),
  mc("Archimedes trapped π between inscribed and outer polygons of up to", "96 sides", ["6 sides", "12 sides", "360 sides"], "He used polygons up to 96 sides."),
  mc("The number π is", "irrational", ["a whole number", "a terminating decimal", "equal to ⟦22¦7⟧"], "It cannot be written as ⟦a¦b⟧ with integers a and b.", "ms_pi"),
  mc("Which of ⟦22¦7⟧, 3.14 and ⟦355¦113⟧ is exactly π?", "none of them", ["only ⟦22¦7⟧", "only 3.14", "only ⟦355¦113⟧"], "They are all close approximations; π is irrational."),
  mc("Pi Day is celebrated on", "14 March", ["22 July", "3 January", "14 April"], "3.14 gives 14 March."),
  mc("The value ⟦355¦113⟧ of Zu Chongzhi was the best for over", "800 years", ["100 years", "50 years", "2000 years"], "It stayed the best value for over 800 years."),
  mc("The first exact formula for π, an infinite series, was given by", "Mādhava of Saṅgamagrāma", ["Archimedes", "Ptolemy", "Euler"], "It is the series 4(1 − ⟦1¦3⟧ + ⟦1¦5⟧ − ...)."),
  mc("The symbol π was introduced by William Jones in", "1706", ["250 BCE", "628 CE", "1914"], "Euler made it popular."),
  mc("An inscribed hexagon in a circle of radius 1 has perimeter 6, so", "π > 3", ["π < 3", "π = 3", "π > 4"], "The circumference 2π is more than the hexagon's perimeter 6.", "ms_hex"),
  mc("An outer hexagon round a circle of radius 1 has perimeter 4√3, so π is less than", "2√3", ["3", "4√3", "6"], "2π is less than 4√3, so π < 2√3 ≈ 3.46.", "ms_hex"),
  // ───────── circumference and arcs ─────────
  mc("The circumference of a circle of radius 7 cm is", `${f(2 * PI * 7)} cm`, ["22 cm", "154 cm", "49 cm"], "2 × ⟦22¦7⟧ × 7 = 44."),
  mc("The circumference of a circle of diameter 14 cm is", `${f(PI * 14)} cm`, ["88 cm", "154 cm", "22 cm"], "π × 14 = 44."),
  mc("The circumference of a circle is 88 cm. Its radius is", "14 cm", ["7 cm", "28 cm", "44 cm"], "2 × ⟦22¦7⟧ × r = 88 gives r = 14."),
  mc("The length of a semicircular arc of radius r is", "πr", ["2πr", "πr^{2}", "⟦πr¦2⟧"], "Half of 2πr."),
  mc("The length of a quarter-circle arc of radius r is", "⟦πr¦2⟧", ["πr", "2πr", "⟦πr^{2}¦4⟧"], "A quarter of 2πr."),
  mc("The arc length for r = 21 cm and θ = 60° is", `${f(arcLen(21, 60))} cm`, ["44 cm", "11 cm", "66 cm"], "2 × ⟦22¦7⟧ × 21 × ⟦1¦6⟧ = 22."),
  mc("The arc length for r = 6.3 m and θ = 120° is", `${f(arcLen(6.3, 120))} m`, ["26.4 m", "6.6 m", "39.6 m"], "2 × ⟦22¦7⟧ × 6.3 × ⟦1¦3⟧ = 13.2.", "ms_arc"),
  mc("The perimeter of a sector of radius 7 cm and angle 90° is", `${f(arcLen(7, 90) + 14)} cm`, ["11 cm", "36 cm", "44 cm"], "Arc 11 + two radii 14 = 25.", "ms_arc"),
  mc("The perimeter of a semicircle of radius 7 cm, including its diameter, is", `${f(PI * 7 + 14)} cm`, ["22 cm", "44 cm", "58 cm"], "Arc 22 + diameter 14 = 36."),
  mc("A wheel of diameter 70 cm moves forward in one turn by", `${f(PI * 70)} cm`, ["110 cm", "440 cm", "70 cm"], "π × 70 = 220."),
  mc("A wheel of radius 14 cm covers 8.8 m in", "10 turns", ["5 turns", "20 turns", "100 turns"], "One turn is 88 cm and 880 ÷ 88 = 10."),
  mc("The ratio of the radii of two circles is 3 : 2. The ratio of their perimeters is", "3 : 2", ["9 : 4", "2 : 3", "6 : 4π"], "Perimeters 2πr₁ : 2πr₂ = r₁ : r₂."),
  mc("If the radius of a circle is doubled, its circumference", "doubles", ["becomes four times", "stays the same", "becomes half"], "C = 2πr is proportional to r."),
  // ───────── the track ─────────
  mc("The two straights of a 400 m track are 84.39 m each. Together they are", "168.78 m", ["84.39 m", "337.56 m", "231.22 m"], "2 × 84.39 = 168.78.", "ms_track"),
  mc("On the 400 m track the lane width is 1.22 m. The extra length for one full lap in the next lane out is about", "7.67 m", ["1.22 m", "3.83 m", "15.33 m"], "Two bends make one circle: 2π × 1.22 ≈ 7.67.", "ms_track"),
  mc("The stagger for one bend between adjacent lanes of width 1.22 m is about", "3.83 m", ["7.67 m", "1.22 m", "2.44 m"], "π × 1.22 ≈ 3.83.", "ms_track"),
  mc("The same 400 m race run on a 200 m track needs a total stagger that is", "larger", ["smaller", "the same", "zero"], "The race passes through more bends."),
  // ───────── composite shapes ─────────
  mc("A square of side 14 cm has a semicircle drawn outward on each side. The outer boundary is", `${f(4 * PI * 7)} cm`, ["44 cm", "112 cm", "176 cm"], "4 semicircles of radius 7: 4 × 22 = 88.", "ms_semi"),
  mc("Four semicircles are drawn on the four sides of a square of side 10 cm. The boundary of the shape is", `${f(4 * PI * 5)} cm`, ["31.43 cm", "125.71 cm", "40 cm"], "4 × π × 5 = 62.86."),
  mc("Two circles of radius r pass through each other's centres. The outer boundary of the two together is", "⟦8πr¦3⟧", ["4πr", "2πr", "⟦4πr¦3⟧"], "Each outer arc is ⟦2¦3⟧ of a circle: 2 × ⟦2¦3⟧ × 2πr.", "ms_semi"),
  mc("A semicircle on PQ is compared with three semicircles whose diameters fill PQ. The two paths are", "equal in length", ["unequal; the big one is longer", "unequal; the three are longer", "impossible to compare"], "πa = π(b + c + d) because a = b + c + d.", "ms_semi"),
  // ───────── areas ─────────
  mc("The area of a parallelogram of base 12 cm and height 5 cm is", "60 cm²", ["17 cm²", "30 cm²", "120 cm²"], "Base × height = 60.", "ms_areas"),
  mc("The area of a triangle of base 10 cm and height 8 cm is", "40 cm²", ["80 cm²", "18 cm²", "20 cm²"], "⟦1¦2⟧ × 10 × 8 = 40.", "ms_areas"),
  mc("A triangle is half of a parallelogram when they have the same", "base and height", ["perimeter", "angles", "sides"], "Two copies of the triangle make the parallelogram.", "ms_areas"),
  mc("If the sides of a parallelogram are fixed and the angle between them changes, its area", "changes", ["stays the same", "becomes double", "is zero"], "The height changes with the angle."),
  mc("A median of a triangle divides it into two triangles of", "equal area", ["equal perimeter", "equal angles", "different areas"], "Equal bases and the same height.", "ms_median"),
  mc("Among all rectangles of perimeter 40 units, the one with the largest area is the", "10 × 10 square", ["15 × 5 rectangle", "12 × 8 rectangle", "19 × 1 rectangle"], "The square gives 100, the others give 75, 96 and 19."),
  mc("Rectangles of perimeter 40 units have no", "smallest area", ["largest area", "square member", "integer member"], "The area a(20 − a) gets close to 0 but never reaches it."),
  mc("In a rectangle ABCD with DC = 10 cm and BC = 8 cm, E lies on BC. The area of triangle ADE is", "40 cm²", ["80 cm²", "18 cm²", "20 cm²"], "Half the rectangle: ⟦1¦2⟧ × 8 × 10."),
  mc("If the sides of a figure are made 3 times as long, its area becomes", "9 times", ["3 times", "6 times", "27 times"], "Area grows as the square of the scale."),
  mc("P and Q lie on side AB of parallelogram ABCD. The ratio area (PCD) : area (QCD) is", "1 : 1", ["1 : 2", "2 : 1", "AP : AQ"], "Same base CD and same height.", "ms_eqarea"),
  mc("A trapezium has parallel sides 40 cm and 20 cm and equal legs of 26 cm. Its height is", "24 cm", ["26 cm", "10 cm", "20 cm"], "√(26² − 10²) = 24."),
  mc("The area of that trapezium (parallel sides 40 and 20, legs 26) is", "720 cm²", ["1440 cm²", "480 cm²", "624 cm²"], "⟦1¦2⟧ × 60 × 24 = 720."),
  // ───────── Heron's formula ─────────
  mc("The semi-perimeter of a triangle with sides 13, 14, 15 cm is", "21 cm", ["42 cm", "14 cm", "15 cm"], "42 ÷ 2 = 21."),
  mc("The area of the triangle with sides 13, 14, 15 cm is", `${f(heron(13, 14, 15))} cm²`, ["168 cm²", "42 cm²", "91 cm²"], "√(21 × 8 × 7 × 6) = 84."),
  mc("The area of a right triangle with sides 3, 4, 5 by Heron's formula is", `${f(heron(3, 4, 5))} square units`, ["12 square units", "30 square units", "60 square units"], "√(6 × 3 × 2 × 1) = 6."),
  mc("The area of the triangle with sides 7, 24, 25 cm is", `${f(heron(7, 24, 25))} cm²`, ["168 cm²", "42 cm²", "525 cm²"], "√(28 × 21 × 4 × 3) = 84."),
  mc("The area of the triangle with sides 5, 12, 13 cm is", `${f(heron(5, 12, 13))} cm²`, ["60 cm²", "15 cm²", "65 cm²"], "√(15 × 10 × 3 × 2) = 30."),
  mc("The area of the triangle with sides 17, 25, 26 cm is", `${f(heron(17, 25, 26))} cm²`, ["221 cm²", "408 cm²", "102 cm²"], "s = 34 and √(34 × 17 × 9 × 8) = 204."),
  mc("An equilateral triangle of side 12 cm has area", "36√3 cm²", ["72√3 cm²", "144 cm²", "18√3 cm²"], "⟦√3¦4⟧ × 144 = 36√3."),
  mc("An isosceles triangle has equal sides 15 cm and perimeter 40 cm. Its area is", "50√2 cm²", ["100√2 cm²", "75 cm²", "50 cm²"], "The base is 10 cm and the height is √200 = 10√2."),
  mc("The sides of a triangle are in the ratio 3 : 5 : 7 and its perimeter is 300 m. Its longest side is", "140 m", ["100 m", "60 m", "150 m"], "The sides are 60, 100 and 140 m."),
  // ───────── Brahmagupta ─────────
  mc("Brahmagupta's formula gives the area of a", "cyclic 4-gon", ["any 4-gon", "triangle only", "circle"], "A 4-gon whose four vertices lie on a circle.", "ms_cyclic"),
  mc("A cyclic 4-gon has sides 5, 5, 12, 12. Its area is", "60 square units", ["120 square units", "30 square units", "85 square units"], "s = 17 and √(12 × 12 × 5 × 5) = 60.", "ms_cyclic"),
  mc("Brahmagupta's formula on a rectangle 6 × 8 gives", "48", ["14", "24", "96"], "s = 14 and √(8 × 6 × 8 × 6) = 48.", "ms_cyclic"),
  mc("Putting d = 0 in Brahmagupta's formula gives the formula of", "Heron", ["Archimedes", "Baudhāyana", "Zu Chongzhi"], "The 4-gon becomes a triangle.", "ms_cyclic"),
  // ───────── area of a circle ─────────
  mc("The area of a circle of radius 7 cm is", `${f(PI * 49)} cm²`, ["44 cm²", "49 cm²", "308 cm²"], "⟦22¦7⟧ × 49 = 154."),
  mc("The area of a circle of radius 14 cm is", `${f(PI * 196)} cm²`, ["88 cm²", "308 cm²", "1232 cm²"], "⟦22¦7⟧ × 196 = 616.", "ms_slices"),
  mc("The area of a sector of radius 7 cm and angle 60° is", `${f(sector(7, 60))} cm²`, ["154 cm²", "44 cm²", "77 cm²"], "⟦154¦6⟧ ≈ 25.67.", "ms_sector"),
  mc("The area of a quadrant of a circle of circumference 44 cm is", `${f(sector(7, 90))} cm²`, ["154 cm²", "77 cm²", "11 cm²"], "r = 7 and ⟦1¦4⟧ × 154 = 38.5."),
  mc("The segment of a circle is", "sector minus triangle", ["sector plus triangle", "twice the sector", "triangle minus sector"], "Segment = sector − triangle formed by the chord and the radii.", "ms_sector"),
  mc("A 90° chord in a circle of radius 14 cm cuts off a minor segment of area", `${f(sector(14, 90) - 98)} cm²`, ["154 cm²", "98 cm²", "252 cm²"], "154 − 98 = 56.", "ms_sector"),
  mc("The radius of a circle increases by 10%. The area increases by", "21%", ["10%", "20%", "11%"], "(1.1)² = 1.21."),
  mc("A wire bent into a square of area 121 cm² is rebent into a circle. The circle's area is", `${f(PI * 49)} cm²`, ["121 cm²", "308 cm²", "88 cm²"], "The wire is 44 cm, so r = 7."),
  mc("A ring lies between circles of radii 10 cm and 4 cm (π = 3.14). Its area is", "263.76 cm²", ["314 cm²", "50.24 cm²", "87.92 cm²"], "3.14 × 14 × 6 = 263.76."),
  mc("A minute hand of length 14 cm moves for 15 minutes. Its tip moves", `${f(arcLen(14, 90))} cm`, ["88 cm", "44 cm", "11 cm"], "15 minutes is 90° and the arc is 22 cm."),
  // ───────── assertion-reason ─────────
  ar("The perimeter of a square of side a is 4a.", "A square has three equal sides.", 2, "A is true. R is false: a square has four equal sides."),
  ar("The ratio of the perimeter of a circle to its diameter is the same for all circles.", "The ratio C ÷ D is the number π.", 0, "The fixed ratio is π."),
  ar("π is an irrational number.", "π cannot be written as ⟦a¦b⟧ with integers a and b.", 0, "That is the meaning of irrational."),
  ar("The inscribed hexagon shows π > 3.", "The perimeter of the hexagon, 6, is less than the circumference 2π.", 0, "6 < 2π gives π > 3."),
  ar("Runners in outer lanes start ahead.", "The bends of outer lanes are shorter.", 2, "A is true. R is false: outer bends are longer, which is why the stagger is needed."),
  ar("An arc of a circle of radius r subtending θ° has length 2πr × ⟦θ¦360⟧.", "The arc is the fraction ⟦θ¦360⟧ of the circumference.", 0, "The arc is that part of 2πr."),
  ar("Two triangles on the same base between the same parallel lines have equal areas.", "Their heights are equal.", 0, "Same base and same height."),
  ar("A median of a triangle divides it into two triangles of equal area.", "The two triangles have equal bases and the same height.", 0, "BD = DC and the same height h."),
  ar("The area of a circle of radius r is πr^{2}.", "The slices of a circle rearranged form a figure of base πr and height r.", 0, "πr × r = πr²."),
  ar("Heron's formula follows from Brahmagupta's formula.", "Putting d = 0 in Brahmagupta's formula makes the 4-gon a triangle.", 0, "A triangle is the case d = 0."),
  ar("The perimeter of a circle of radius 7 cm is 44 cm.", "The area of that circle is 154 cm².", 1, "Both are true but the area does not explain the perimeter."),
  ar("The area of a triangle of base 10 cm and height 8 cm is 40 cm².", "Heron's formula can also give the area of a triangle.", 1, "Both are true; Heron's formula does not explain the half base times height value."),
  ar("The 3-4-5 triangle has area 6.", "3^{2} + 4^{2} = 5^{2}.", 1, "Both are true; the right angle lets us use ⟦1¦2⟧ × 3 × 4, but the equation itself does not give 6."),
  ar("A square has the largest area among rectangles of perimeter 40.", "Rectangles of perimeter 40 are infinite in number.", 1, "Both are true; the second does not explain the first."),
  ar("The area of a quadrant of a circle of radius 7 cm is 38.5 cm².", "The circumference of that circle is 44 cm.", 1, "Both are true but the circumference does not explain the quadrant's area."),
  ar("The sides of a parallelogram fix its area.", "Its area is base × height.", 3, "A is false: the angle changes the height. R is true."),
  ar("The value of π is exactly ⟦22¦7⟧.", "⟦22¦7⟧ is close to π.", 3, "A is false: π is irrational. R is true."),
  ar("The stagger on a 200 m track is smaller than on a 400 m track for the same race.", "The stagger per bend depends only on the lane width.", 3, "A is false: the same race passes through more bends. R is true."),
  ar("An outer hexagon of a circle of radius 1 gives π > 3.46.", "The perimeter of the outer hexagon is 4√3.", 3, "A is false: it shows π < 2√3 ≈ 3.46. R is true."),
  ar("The area of a triangle with sides 3, 4, 5 is 12.", "Heron's formula needs the semi-perimeter s.", 2, "A is false: the area is 6. R is true, so this is a trap."),
  ar("A segment of a circle is the sector plus the triangle.", "A sector is bounded by an arc and two radii.", 2, "A is false: it is sector minus triangle. R is true."),
  ar("Doubling the radius of a circle doubles its area.", "The circumference doubles when the radius doubles.", 2, "A is false: the area becomes four times. R is true."),
  ar("If the sides of a figure are scaled by 3, its area becomes 9 times.", "Area is measured in square units.", 1, "Both are true; the units are not the reason for the 9 times."),
  ar("Two rectangles with the same area and the same perimeter are congruent.", "Their sides x and y satisfy the same sum and product, so they are the two roots of one quadratic equation.", 0, "Both rectangles have the same sides."),
  ar("The area of a cyclic 4-gon with sides 5, 5, 12, 12 is 60.", "It is made of two right triangles 5-12-13 that give 2 × 30.", 0, "The check agrees with Brahmagupta's formula."),
];

export const MS9_MCQS: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
