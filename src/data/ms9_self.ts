import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// SELF ASSESSMENT: Class IX Maths, Measuring Space: Perimeter and Area. 100 questions, 90 minutes, harder as you go:
// level 1 (1 to 30), level 2 (31 to 65), level 3 (66 to 100). These are different from the question bank.
// Values are computed in code, not typed by hand. A fraction is written ⟦top¦bottom⟧. π = ⟦22¦7⟧ unless stated.

const PI = 22 / 7;
/** a number rounded to 2 decimal places, written without trailing zeros */
const f = (x: number): string => String(Math.round(x * 100) / 100);
const circ = (r: number) => 2 * PI * r;
const area = (r: number) => PI * r * r;
const arcL = (r: number, d: number) => circ(r) * (d / 360);
const sect = (r: number, d: number) => area(r) * (d / 360);
const heron = (a: number, b: number, c: number) => { const s = (a + b + c) / 2; return Math.sqrt(s * (s - a) * (s - b) * (s - c)); };

const M: QuizQuestion[] = [
  // ═════════ level 1 ═════════
  mc("The perimeter of a square of side 15 cm is", `${4 * 15} cm`, ["30 cm", "225 cm", "45 cm"], "4 × 15 = 60."),
  mc("The perimeter of an equilateral triangle of side 11 cm is", `${3 * 11} cm`, ["22 cm", "121 cm", "44 cm"], "3 × 11 = 33."),
  mc("The perimeter of a rectangle 9 cm by 6 cm is", `${2 * (9 + 6)} cm`, ["15 cm", "54 cm", "45 cm"], "2 × (9 + 6) = 30."),
  mc("The circumference of a circle is divided by its diameter to give", "π", ["2π", "r", "⟦1¦π⟧"], "C ÷ D = π."),
  mc("The circumference of a circle of diameter 21 cm is", `${f(PI * 21)} cm`, ["33 cm", "132 cm", "44 cm"], "⟦22¦7⟧ × 21 = 66 cm."),
  mc("The circumference of a circle of radius 14 cm is", `${f(circ(14))} cm`, ["44 cm", "176 cm", "616 cm"], "2 × ⟦22¦7⟧ × 14 = 88."),
  mc("The radius of a circle of circumference 132 cm is", "21 cm", ["42 cm", "14 cm", "66 cm"], "2 × ⟦22¦7⟧ × r = 132 gives r = 21."),
  mc("The area of a rectangle 12 cm by 7 cm is", `${12 * 7} cm²`, ["38 cm²", "19 cm²", "168 cm²"], "12 × 7 = 84."),
  mc("The area of a parallelogram with base 14 cm and height 6 cm is", `${14 * 6} cm²`, ["20 cm²", "42 cm²", "168 cm²"], "14 × 6 = 84."),
  mc("The area of a triangle with base 16 cm and height 9 cm is", `${(16 * 9) / 2} cm²`, ["144 cm²", "25 cm²", "36 cm²"], "⟦1¦2⟧ × 16 × 9 = 72."),
  mc("The area of a circle of radius 21 cm is", `${f(area(21))} cm²`, ["132 cm²", "462 cm²", "2772 cm²"], "⟦22¦7⟧ × 441 = 1386."),
  mc("A quarter circle of radius 14 cm has an arc of", `${f(arcL(14, 90))} cm`, ["88 cm", "44 cm", "11 cm"], "⟦88¦4⟧ = 22."),
  mc("The semi-perimeter of a triangle with sides 6, 8 and 10 cm is", "12 cm", ["24 cm", "8 cm", "10 cm"], "24 ÷ 2 = 12."),
  mc("The area of the triangle with sides 6, 8 and 10 cm is", `${f(heron(6, 8, 10))} cm²`, ["48 cm²", "30 cm²", "40 cm²"], "√(12 × 6 × 4 × 2) = 24."),
  mc("A sector of a circle is bounded by", "an arc and two radii", ["an arc and a chord", "two chords", "a diameter only"], "A segment uses a chord."),
  mc("Rectangles of equal perimeter have the largest area when they are", "squares", ["very long", "very thin", "triangles"], "A square gives the largest area."),
  mc("The area of a trapezium with parallel sides 10 cm and 6 cm and height 5 cm is", `${((10 + 6) * 5) / 2} cm²`, ["80 cm²", "30 cm²", "60 cm²"], "⟦1¦2⟧ × 16 × 5 = 40."),
  mc("The area of a rhombus with diagonals 10 cm and 8 cm is", `${(10 * 8) / 2} cm²`, ["80 cm²", "18 cm²", "20 cm²"], "⟦1¦2⟧ × 10 × 8 = 40."),
  // ═════════ level 2 ═════════
  mc("The perimeter of a sector of radius 21 cm and angle 60° is", `${f(arcL(21, 60) + 42)} cm`, ["22 cm", "64.5 cm", "86 cm"], "Arc 22 + 42 = 64."),
  mc("The arc of a circle of radius 12 cm for an angle 30° (π = 3.14) is", `${f(2 * 3.14 * 12 * (30 / 360))} cm`, ["3.14 cm", "12.56 cm", "37.68 cm"], "2 × 3.14 × 12 × ⟦1¦12⟧ = 6.28."),
  mc("A wheel of radius 35 cm makes how many turns in 330 m?", `${f(33000 / circ(35))}`, ["110", "300", "15"], "One turn 220 cm; 33 000 ÷ 220 = 150."),
  mc("A tyre of diameter 70 cm goes round 500 times. The distance is", `${f((PI * 70 * 500) / 100)} m`, ["220 m", "550 m", "55 m"], "220 cm × 500 = 110 000 cm."),
  mc("Two circles have radii in the ratio 7 : 3. Their circumferences are in the ratio", "7 : 3", ["49 : 9", "3 : 7", "14 : 6π"], "2πr₁ : 2πr₂ = r₁ : r₂."),
  mc("The circumferences of two circles are 88 cm and 44 cm. The ratio of the radii is", "2 : 1", ["4 : 1", "1 : 2", "8 : 4"], "r₁ : r₂ = 88 : 44."),
  mc("Four semicircles of diameter 14 cm are drawn on the sides of a square. The boundary is", `${f(4 * PI * 7)} cm`, ["44 cm", "176 cm", "56 cm"], "4 × π × 7 = 88."),
  mc("A semicircle of radius 14 cm has a perimeter (with diameter) of", `${f(PI * 14 + 28)} cm`, ["44 cm", "58 cm", "88 cm"], "Arc 44 + diameter 28 = 72."),
  mc("Three semicircles of diameter 12 cm have a total arc of", `${f(3 * PI * 6)} cm`, ["37.7 cm", "113.1 cm", "75.4 cm"], "3 × 6π = 18π ≈ 56.57."),
  mc("The area of a triangle with base 18 cm and height 7 cm is", "63 cm²", ["126 cm²", "25 cm²", "31.5 cm²"], "⟦1¦2⟧ × 18 × 7 = 63."),
  mc("P and Q are on side AB of a parallelogram ABCD, so area (PCD) : area (QCD) is", "1 : 1", ["AP : AQ", "2 : 1", "1 : 2"], "Same base CD and height."),
  mc("The area of a triangle ADE with E on the side BC of a rectangle ABCD is", "half the rectangle", ["equal to the rectangle", "a third of the rectangle", "a quarter of the rectangle"], "Base AD and height DC."),
  mc("A median AD is drawn in triangle ABC. Area (ABD) : area (ADC) is", "1 : 1", ["1 : 2", "2 : 1", "AB : AC"], "BD = DC and the same height."),
  mc("The area of an isosceles trapezium with parallel sides 20 and 10 and legs 13 is", "180 cm²", ["150 cm²", "195 cm²", "75 cm²"], "The overhang is 5, the height is 12, and ⟦1¦2⟧ × 30 × 12 = 180."),
  mc("A rectangle has perimeter 50 cm and one side 15 cm. Its area is", `${15 * 10} cm²`, ["375 cm²", "75 cm²", "250 cm²"], "The other side is 10 cm."),
  mc("A rhombus has diagonals in the ratio 1 : 2 and area 64 cm². The shorter diagonal is", `${f(Math.sqrt(64))} cm`, ["16 cm", "32 cm", "4 cm"], "d² = 64 gives d = 8."),
  mc("The area of a triangle with sides 9, 10 and 17 cm is", `${f(heron(9, 10, 17))} cm²`, ["90 cm²", "45 cm²", "72 cm²"], "s = 18 and √(18 × 9 × 8 × 1) = 36."),
  mc("The area of a triangle with sides 15, 20 and 25 cm is", `${f(heron(15, 20, 25))} cm²`, ["300 cm²", "75 cm²", "250 cm²"], "A right triangle: ⟦1¦2⟧ × 15 × 20 = 150."),
  mc("The area of an equilateral triangle with side 8 cm is", "16√3 cm²", ["32√3 cm²", "64√3 cm²", "8√3 cm²"], "⟦√3¦4⟧ × 64 = 16√3."),
  mc("An equilateral triangle has a perimeter of 60 cm. Its area is", "100√3 cm²", ["400√3 cm²", "50√3 cm²", "200√3 cm²"], "Side 20 and ⟦√3¦4⟧ × 400 = 100√3."),
  mc("The sides of a triangle are in the ratio 5 : 12 : 13 and its perimeter is 90 cm. Its area is", "270 cm²", ["540 cm²", "135 cm²", "300 cm²"], "The sides 15, 36, 39 give a right triangle: ⟦1¦2⟧ × 15 × 36 = 270."),
  mc("A cyclic 4-gon with sides 9, 9, 40, 40 has area", `${9 * 40} square units`, ["180 square units", "720 square units", "49 square units"], "A rectangle: √(40 × 40 × 9 × 9) = 360."),
  mc("For a cyclic 4-gon with all four sides 4, the area is", "16 square units", ["8 square units", "32 square units", "4 square units"], "s = 8 and √(4⁴) = 16."),
  mc("The area of a sector of radius 14 cm and angle 90° is", `${f(sect(14, 90))} cm²`, ["308 cm²", "616 cm²", "77 cm²"], "⟦1¦4⟧ × 616 = 154."),
  mc("The area of a sector of radius 21 cm and angle 120° is", `${f(sect(21, 120))} cm²`, ["231 cm²", "693 cm²", "1386 cm²"], "⟦1¦3⟧ × 1386 = 462."),
  mc("A minute hand of length 14 cm sweeps for 30 minutes. The area swept is", `${f(sect(14, 180))} cm²`, ["616 cm²", "154 cm²", "88 cm²"], "A half turn: ⟦1¦2⟧ × 616 = 308."),
  mc("The area of a semicircle of diameter 28 cm is", `${f(area(14) / 2)} cm²`, ["616 cm²", "154 cm²", "44 cm²"], "⟦1¦2⟧ × ⟦22¦7⟧ × 196 = 308."),
  mc("The area of a ring between circles of radii 8 cm and 6 cm (π = 3.14) is", `${f(3.14 * (64 - 36))} cm²`, ["6.28 cm²", "175.84 cm²", "21.98 cm²"], "3.14 × 28 = 87.92."),
  mc("A circle's radius becomes 3 times as long. Its area becomes", "9 times", ["3 times", "6 times", "27 times"], "Area is proportional to r²."),
  mc("A circle's radius is increased by 20%. The area increases by", "44%", ["20%", "40%", "24%"], "(1.2)² = 1.44."),
  mc("A wire 88 cm long is bent into a circle. The area of the circle is", `${f(area(14))} cm²`, ["88 cm²", "308 cm²", "1232 cm²"], "r = 14 and the area is 616."),
  mc("A wire bent into a circle of radius 7 cm is rebent into a square. The side is", `${f(circ(7) / 4)} cm`, ["22 cm", "7 cm", "44 cm"], "44 ÷ 4 = 11."),
  mc("A square has area 144 cm². A circle has the same perimeter. Its circumference is", "48 cm", ["12 cm", "144 cm", "24 cm"], "The side is 12 and the perimeter 48."),
  mc("Scaling the sides of a triangle by 4 gives an area", "16 times as large", ["4 times as large", "8 times as large", "64 times as large"], "Area scales as the square."),
  mc("Squaring a rectangle of sides 8 cm and 2 cm gives a square of side", "4 cm", ["5 cm", "16 cm", "10 cm"], "The area is 16, so the side is 4."),
  mc("A rectangle of sides a and b is squared by Baudhāyana's method. The side of the square is", "√(ab)", ["⟦a + b¦2⟧", "a − b", "ab"], "HP² = ab."),
  // ═════════ level 3 ═════════
  mc("The perimeter of a sector of radius 14 cm and angle 120° is", `${f(arcL(14, 120) + 28)} cm`, ["29.33 cm", "57.33 cm", "88 cm"], "Arc 29.33 + 28 = 57.33."),
  mc("Two circles of radius 3 cm pass through each other's centres. The outer boundary is", "8π cm", ["12π cm", "4π cm", "6π cm"], "⟦8π × 3¦3⟧ = 8π ≈ 25.14 cm."),
  mc("A runner on a track with bends of radius 36.8 m and straights of 84.39 m runs a lap of about", "400 m", ["200 m", "168.78 m", "231.22 m"], "168.78 + 231.22 = 400."),
  mc("The stagger for one bend between lanes 1.22 m apart is π × 1.22 ≈ 3.83 m, so for a 3-bend race it is about", "11.5 m", ["3.83 m", "7.67 m", "15.33 m"], "3 × 3.83 = 11.49."),
  mc("A flower has 8 quarter-circle arcs each of radius 7 cm. The perimeter of the arcs is", `${f(8 * arcL(7, 90))} cm`, ["44 cm", "176 cm", "11 cm"], "8 × 11 = 88."),
  mc("An arc of radius 42 cm turns through 60°. Twelve such arcs have total length", `${f(12 * arcL(42, 60))} cm`, ["44 cm", "264 cm", "1056 cm"], "12 × 44 = 528."),
  mc("A semicircle of diameter 20 cm and two semicircles of diameter 10 cm have arcs of total length", `${f(PI * 20)} cm`, ["40 cm", "125.7 cm", "31.43 cm"], "10π + 5π + 5π = 20π ≈ 62.86."),
  mc("Rectangles of perimeter 60 have largest area", "225 square units", ["200 square units", "900 square units", "450 square units"], "The square 15 × 15 gives 225."),
  mc("The area of a parallelogram with sides 10 cm and 13 cm and height 8 cm on the 13 cm side is", `${13 * 8} cm²`, ["80 cm²", "130 cm²", "184 cm²"], "13 × 8 = 104."),
  mc("A trapezium has parallel sides 30 and 14 and legs 10 each. Its height is", "6 cm", ["8 cm", "10 cm", "4 cm"], "The overhang is 8 and √(100 − 64) = 6."),
  mc("A right triangle with area 30 cm² has one leg 5 cm. Its perimeter is", "30 cm", ["25 cm", "36 cm", "32 cm"], "The other leg is 12 and the hypotenuse is 13."),
  mc("An isosceles triangle has base 24 cm and area 60 cm². Its equal sides are", "13 cm", ["12 cm", "15 cm", "17 cm"], "Height 5 and √(5² + 12²) = 13."),
  mc("The area of the triangle with sides 20, 21 and 29 cm is", `${f(heron(20, 21, 29))} cm²`, ["609 cm²", "420 cm²", "105 cm²"], "It is a right triangle: ⟦1¦2⟧ × 20 × 21 = 210."),
  mc("A triangle has sides 25, 25 and 14 cm. Its area is", `${f(heron(25, 25, 14))} cm²`, ["350 cm²", "336 cm²", "84 cm²"], "The height is √(625 − 49) = 24, so the area is 168."),
  mc("The sides of a triangle are 40, 50 and 60 m in a field. The field's area is about", `${f(heron(40, 50, 60))} m²`, ["1000 m²", "1200 m²", "750 m²"], "s = 75 and √(75 × 35 × 25 × 15) ≈ 992.15."),
  mc("A cyclic 4-gon has sides 6, 8, 6, 8. Its area is", "48 square units", ["96 square units", "24 square units", "14 square units"], "It is a rectangle."),
  mc("An isosceles trapezium has sides 4, 4, 4 and 8 (cyclic). Its area is", "12√3 square units", ["24√3 square units", "18√3 square units", "8√3 square units"], "s = 10 and √(6 × 6 × 6 × 2) = √432 = 12√3 ≈ 20.78."),
  mc("A rectangular field 16 m by 9 m is squared. The side of the square is", "12 m", ["12.5 m", "25 m", "144 m"], "√(16 × 9) = 12."),
  mc("A circle's circumference is 44 cm. A chord subtends 90° at its centre. The area of the minor sector is", `${f(sect(7, 90))} cm²`, ["154 cm²", "77 cm²", "11 cm²"], "r = 7 and ⟦1¦4⟧ × 154 = 38.5."),
  mc("A chord of a circle of radius 14 cm subtends 90°. The minor segment is", "56 cm²", ["98 cm²", "154 cm²", "252 cm²"], "154 − 98 = 56."),
  mc("The major segment for a 90° chord in a circle of radius 14 cm is", `${f(area(14) - 56)} cm²`, ["616 cm²", "56 cm²", "462 cm²"], "616 − 56 = 560."),
  mc("A chord of a circle of radius 10 cm subtends 60°. The minor segment is (π = 3.14, √3 = 1.73)", `${f(3.14 * 100 / 6 - (1.73 / 4) * 100)} cm²`, ["52.33 cm²", "43.25 cm²", "95.58 cm²"], "52.33 − 43.25 = 9.08."),
  mc("In a circle of radius r, a 60° chord cuts off a segment of area", "r²(⟦π¦6⟧ − ⟦√3¦4⟧)", ["r²(⟦π¦6⟧ + ⟦√3¦4⟧)", "r²(⟦π¦3⟧ − ⟦√3¦4⟧)", "⟦πr²¦6⟧"], "Sector minus the equilateral triangle."),
  mc("An equilateral triangle is inscribed in a circle of radius r. The ratio of its area to the circle's is", "⟦3√3¦4π⟧", ["⟦√3¦4π⟧", "⟦3√3¦2π⟧", "⟦2¦π⟧"], "Area ⟦3√3¦4⟧r² over πr²."),
  mc("A square is inscribed in a circle of radius r. The ratio of its area to the circle's is", "⟦2¦π⟧", ["⟦4¦π⟧", "⟦1¦π⟧", "⟦π¦2⟧"], "The area is 2r²."),
  mc("A regular hexagon is inscribed in a circle of radius r. Its area is", "⟦3√3¦2⟧r²", ["6√3r²", "⟦3√3¦4⟧r²", "3r²"], "Six equilateral triangles of side r."),
  mc("The area of the common lens of two circles of radius r passing through each other's centres is", "(⟦2π¦3⟧ − ⟦√3¦2⟧)r²", ["(⟦π¦3⟧ − ⟦√3¦4⟧)r²", "(2π − √3)r²", "⟦πr²¦3⟧"], "Two segments of 120° each."),
  mc("n circles of radius r fit in a row in a rectangle 2nr by 2r. The fraction covered is", "⟦π¦4⟧", ["⟦π¦2⟧", "⟦n¦4⟧", "⟦4¦π⟧"], "nπr² over 4nr²."),
  mc("In the nine-rectangle figure 4L = 5w and the total area is 72. Then L × w equals", "8", ["72", "9", "18"], "9Lw = 72."),
  mc("A concentric ring: a chord BC of length l of the outer circle touches the inner one. The ring area is", "⟦πl²¦4⟧", ["πl²", "⟦πl²¦2⟧", "⟦πl¦4⟧"], "R² − r² = (⟦l¦2⟧)²."),
  mc("Semicircles on the three sides of a right triangle: the semicircle on the hypotenuse equals", "the sum of the other two", ["the difference of the other two", "twice the larger", "half the smaller"], "a² + b² = c² times ⟦π¦8⟧."),
  mc("Inward semicircles on a square of side 2 form a flower. Its perimeter is", "4π", ["2π", "8π", "π"], "Eight quarter circles of radius 1."),
  mc("The area of that four-petalled flower is", `${f(2 * Math.PI - 4)} square units`, ["1.14 square units", "4.56 square units", "6.28 square units"], "2π − 4 ≈ 2.28."),
  mc("If A + C = 12 and B + C = 9 and C = 6, the rectangle area is", `${(12 * 9) / 6} square units`, ["27 square units", "21 square units", "108 square units"], "⟦12 × 9¦6⟧ = 18."),
  mc("A circle of radius 5 cm has a hole of radius 3 cm cut out (π = 3.14). The remaining area is", `${f(3.14 * 16)} cm²`, ["25.12 cm²", "78.5 cm²", "6.28 cm²"], "3.14 × (25 − 9) = 50.24."),
  mc("Doubling the sides of a triangle makes four copies of it fit exactly into the large triangle, so the area is", "4 times", ["2 times", "8 times", "16 times"], "Scale squared."),
  // ═════════ assertion-reason (10) ═════════
  ar("The perimeter of a rectangle with sides 8 and 3 is 22.", "The perimeter is 2(a + b).", 0, "2 × 11 = 22."),
  ar("An outer hexagon of a circle of radius 1 shows π < 2√3.", "Its perimeter 4√3 is greater than the circumference 2π.", 0, "4√3 > 2π gives π < 2√3."),
  ar("Two circles of radius 5 cm and 10 cm have circumferences in the ratio 1 : 2.", "The circumference is proportional to the radius.", 0, "2πr₁ : 2πr₂ = r₁ : r₂."),
  ar("The area of a circle of radius 14 cm is 616 cm².", "The circumference of that circle is 88 cm.", 1, "Both are true; the circumference does not explain the area."),
  ar("An equilateral triangle of side 6 cm has area 9√3 cm².", "Its height is 3√3 cm.", 0, "⟦1¦2⟧ × 6 × 3√3 = 9√3."),
  ar("The area of a rectangle 8 by 5 is 40.", "Heron's formula can be used for a triangle.", 1, "Both are true but unrelated."),
  ar("A median divides the area of a triangle in the ratio 2 : 1.", "A median joins a vertex to the midpoint of the opposite side.", 3, "A is false: it halves the area. R is true."),
  ar("The area of a sector of angle 90° is a fourth of the circle's area.", "The area of a sector is proportional to its angle.", 0, "⟦90¦360⟧ = ⟦1¦4⟧."),
  ar("A circle of circumference 44 cm has diameter 14 cm.", "π = ⟦22¦7⟧ exactly.", 2, "A is true. R is false: π is irrational."),
  ar("Doubling a circle's radius doubles its area.", "The circumference doubles with the radius.", 3, "A is false: the area becomes 4 times. R is true."),
];

export const MS9_SELF_ASSESSMENT: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
void [circ];
