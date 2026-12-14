import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// SELF ASSESSMENT: Class IX Maths, Orienting Yourself: The Use of Coordinates. 100 questions, 90 minutes, harder as you go:
// level 1 (1 to 30), level 2 (31 to 65), level 3 (66 to 100). These are different from the question bank.
// Values are computed in code, not typed by hand. A fraction is written ⟦top¦bottom⟧.

type Pt = [number, number];
/** a number rounded to 2 decimal places, written without trailing zeros, with a true minus sign */
const f = (x: number): string => String(Math.round(x * 100) / 100).replace("-", "−");
const P = (p: Pt): string => `(${f(p[0])}, ${f(p[1])})`;
const d2 = (a: Pt, b: Pt) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
/** a distance written exactly: a whole number when the square is a perfect square, else √n */
const D = (a: Pt, b: Pt): string => { const s = d2(a, b); const r = Math.sqrt(s); return Number.isInteger(r) ? `${r}` : `√${s}`; };
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

const M: QuizQuestion[] = [
  // ═════════ level 1 ═════════
  mc("The point (−8, 3) lies in", "Quadrant II", ["Quadrant I", "Quadrant III", "Quadrant IV"], "x is negative and y is positive."),
  mc("The point (6, −9) lies in", "Quadrant IV", ["Quadrant I", "Quadrant II", "Quadrant III"], "x is positive and y is negative."),
  mc("The point (−2, −2) lies in", "Quadrant III", ["Quadrant I", "Quadrant II", "Quadrant IV"], "Both are negative."),
  mc("The point (0, 9) lies on the", "y-axis", ["x-axis", "Quadrant I", "Quadrant II"], "Its x-coordinate is 0."),
  mc("The point (−4, 0) lies on the", "x-axis", ["y-axis", "Quadrant II", "Quadrant III"], "Its y-coordinate is 0."),
  mc("The abscissa of the point (7, −5) is", "7", ["−5", "2", "12"], "The abscissa is the x-coordinate."),
  mc("The ordinate of the point (7, −5) is", "−5", ["7", "2", "5"], "The ordinate is the y-coordinate."),
  mc("The distance of (−6, 4) from the y-axis is", "6", ["4", "−6", "10"], "Distance from the y-axis is |x|."),
  mc("The distance of (−6, 4) from the x-axis is", "4", ["6", "−6", "10"], "Distance from the x-axis is |y|."),
  mc("The point where the x-axis meets the y-axis is called the", "origin", ["quadrant", "abscissa", "ordinate"], "Its coordinates are (0, 0)."),
  mc("The point (3, 8) and the point (8, 3) are", "different points", ["the same point", "both on the x-axis", "both on the y-axis"], "They are the same only when x = y."),
  mc("The distance between (1, 4) and (7, 4) is", "6", ["8", "3", "10"], "Same y: 7 − 1 = 6."),
  mc("The distance between (5, −2) and (5, 6) is", "8", ["4", "11", "2"], "Same x: 6 − (−2) = 8."),
  mc("The distance of (0, −7) from the origin is", "7", ["−7", "49", "0"], "|−7| = 7."),
  mc("The midpoint of (0, 0) and (10, 6) is", P(mid([0, 0], [10, 6])), ["(10, 6)", "(10, 3)", "(3, 5)"], "The averages 5 and 3."),
  mc("The midpoint of (−2, 4) and (2, −4) is", "(0, 0)", ["(2, 4)", "(−2, −4)", "(4, 8)"], "The sums are 0."),
  mc("The reflection of (2, 5) in the x-axis is", "(2, −5)", ["(−2, 5)", "(−2, −5)", "(5, 2)"], "The sign of y changes."),
  mc("The reflection of (2, 5) in the y-axis is", "(−2, 5)", ["(2, −5)", "(−2, −5)", "(5, 2)"], "The sign of x changes."),
  mc("The coordinates of a point on the x-axis, 9 units to the left of the origin, are", "(−9, 0)", ["(9, 0)", "(0, −9)", "(0, 9)"], "Left means negative x."),
  mc("The coordinates of a point on the y-axis, 4 units below the origin, are", "(0, −4)", ["(−4, 0)", "(4, 0)", "(0, 4)"], "Below means negative y."),
  mc("The point whose abscissa is 0 and ordinate is −6 is", "(0, −6)", ["(−6, 0)", "(6, 0)", "(0, 6)"], "(abscissa, ordinate)."),
  mc("The distance between (0, 0) and (6, 8) is", `${D([0, 0], [6, 8])}`, ["14", "48", "100"], "√(36 + 64) = 10."),
  mc("The distance between (0, 0) and (5, 12) is", `${D([0, 0], [5, 12])}`, ["17", "60", "7"], "√169 = 13."),
  mc("The distance between (2, 2) and (5, 6) is", `${D([2, 2], [5, 6])}`, ["7", "12", "√7"], "√(9 + 16) = 5."),
  mc("A door has ends (0, 2) and (0, 5) on a map where 1 unit is 1 foot. Its width is", "3 ft", ["2 ft", "5 ft", "7 ft"], "5 − 2 = 3."),
  mc("In a scale drawing of 1 cm : 1 foot a wall of 15 feet is shown by", "15 cm", ["1.5 cm", "150 cm", "5 cm"], "One centimetre for each foot."),
  // ═════════ level 2 ═════════
  mc("The distance between (−3, −1) and (5, 5) is", `${D([-3, -1], [5, 5])}`, ["14", "8", "100"], "√(64 + 36) = 10."),
  mc("The distance between (2, −3) and (−4, 5) is", `${D([2, -3], [-4, 5])}`, ["14", "√14", "2"], "√(36 + 64) = 10."),
  mc("The distance between (−7, 1) and (−7, −9) is", "10", ["8", "16", "2"], "Same x: |1 − (−9)| = 10."),
  mc("The distance of (−8, −15) from the origin is", `${D([-8, -15], [0, 0])}`, ["23", "7", "17"], "√(64 + 225) = 17."),
  mc("The distance between (1, 2) and (4, 6) is", "5", ["7", "25", "3"], "√(9 + 16)."),
  mc("The distance between (3, 3) and (6, 5) is", `${D([3, 3], [6, 5])}`, ["5", "13", "√5"], "√(9 + 4) = √13."),
  mc("The midpoint of (−7, 3) and (5, −9) is", P(mid([-7, 3], [5, -9])), ["(−1, 6)", "(−6, −1)", "(2, 3)"], "(⟦−7 + 5¦2⟧, ⟦3 − 9¦2⟧)."),
  mc("The midpoint of (0, −8) and (0, 2) is", "(0, −3)", ["(0, 3)", "(0, −5)", "(0, −10)"], "The average of −8 and 2 is −3."),
  mc("M (4, 6) is the midpoint of A (1, 2) and B (x, y). Then B is", "(7, 10)", ["(2.5, 4)", "(5, 8)", "(3, 4)"], "x = 8 − 1, y = 12 − 2."),
  mc("M (0, 0) is the midpoint of S (−6, 8) and T. Then T is", "(6, −8)", ["(−6, −8)", "(6, 8)", "(0, 0)"], "T is the opposite point."),
  mc("The point on the x-axis that is 5 units from the y-axis, to its right, is", "(5, 0)", ["(0, 5)", "(−5, 0)", "(5, 5)"], "y = 0 and x = 5."),
  mc("The vertices of a rectangle are (0, 0), (6, 0), (6, 4) and (0, 4). Its diagonal is", `${D([0, 0], [6, 4])}`, ["10", "52", "√10"], "√(36 + 16) = √52."),
  mc("The perimeter of the triangle with vertices (0, 0), (6, 0) and (0, 8) is", "24", ["14", "48", "20"], "6 + 8 + 10."),
  mc("The reflection of (−3, 7) in the x-axis is", "(−3, −7)", ["(3, 7)", "(3, −7)", "(7, −3)"], "The sign of y changes."),
  mc("The reflection of (−3, 7) in the y-axis is", "(3, 7)", ["(−3, −7)", "(3, −7)", "(7, 3)"], "The sign of x changes."),
  mc("The reflection of the origin in either axis is", "the origin itself", ["(1, 1)", "(−1, −1)", "the x-axis"], "(0, 0) stays at (0, 0)."),
  mc("Triangle ABC is reflected in the x-axis. The image has", "the same side lengths", ["longer sides", "shorter sides", "no sides"], "Reflection keeps lengths."),
  mc("A point P lies on the line through W (4, 0) parallel to the y-axis. Then P has", "x-coordinate 4", ["y-coordinate 4", "x-coordinate 0", "both coordinates 4"], "All points of that line have x = 4."),
  mc("Points on the line y = 3 all have", "ordinate 3", ["abscissa 3", "ordinate 0", "abscissa 0"], "The y-coordinate is 3."),
  mc("A point equidistant from both axes in Quadrant I could be", "(5, 5)", ["(5, 0)", "(0, 5)", "(5, −5)"], "x = y and both positive."),
  mc("Which of these points lies in Quadrant IV?", "(1, −1)", ["(−1, 1)", "(1, 1)", "(−1, −1)"], "(+, −)."),
  mc("The three feet of a rectangular table are (2, 1), (6, 1) and (6, 4). The fourth is", "(2, 4)", ["(4, 2)", "(6, 2)", "(1, 4)"], "Above (2, 1) and level with (6, 4)."),
  mc("For the table above the length and width are", "4 and 3", ["6 and 4", "2 and 1", "5 and 3"], "6 − 2 = 4 and 4 − 1 = 3."),
  mc("A door hinge is at B1 and the door is 2.5 ft wide. The door sweeps", "a quarter circle of radius 2.5 ft", ["a square", "a line of 5 ft", "a circle of radius 5 ft"], "It turns about the hinge."),
  mc("A wheelchair needs a door at least about", "3 ft wide", ["1 ft wide", "6 in wide", "10 ft wide"], "A clear width of about 3 ft."),
  mc("The centre of a room with corners (0, 0), (12, 0), (12, 8) and (0, 8) is", "(6, 4)", ["(12, 8)", "(8, 12)", "(4, 6)"], "The midpoint of opposite corners."),
  mc("A table 4 ft × 2 ft is placed at the centre (6, 4). Its feet are at x = 4 and x = 8, and y =", "3 and 5", ["2 and 4", "0 and 8", "4 and 6"], "4 ± 1."),
  mc("A square has one side along the x-axis from (0, 0) to (5, 0). A vertex above it can be", "(5, 5)", ["(5, 0)", "(0, −5)", "(10, 5)"], "The side is perpendicular and equal."),
  mc("AB and AC are the sides from A (0, 0) to B (4, 0) and C (0, 3). BC is", "5", ["7", "25", "√7"], "√(16 + 9)."),
  // ═════════ level 3 ═════════
  mc("The centroid of a triangle with vertices (0, 0), (9, 0) and (0, 6) is", "(3, 2)", ["(4.5, 3)", "(9, 6)", "(2, 3)"], "The sums 9 and 6 divided by 3."),
  mc("The area of the triangle with vertices (0, 0), (8, 0) and (3, 5) is", "20 square units", ["40 square units", "15 square units", "13 square units"], "⟦1¦2⟧ × 8 × 5."),
  mc("The point on the x-axis equidistant from (1, 3) and (5, 3) is", "(3, 0)", ["(2, 0)", "(4, 0)", "(0, 3)"], "x = 3 is the perpendicular bisector."),
  mc("The point on the y-axis equidistant from (2, 0) and (−2, 0) is", "any point (0, y)", ["only (0, 0)", "(2, 0)", "none"], "The y-axis is the perpendicular bisector."),
  mc("The point on the x-axis equidistant from (0, 5) and (4, 3) is", "(0, 0)", ["(1.5, 0)", "(−1.5, 0)", "(4, 0)"], "x² + 25 = (x − 4)² + 9 gives x = 0; both distances are 5."),
  mc("A, B, C are (2, 3), (5, 7) and (8, 11). They are", "collinear", ["a right triangle", "an equilateral triangle", "a square"], "5 + 5 = 10."),
  mc("A (0, 0), B (2, 0), C (1, √3) form", "an equilateral triangle", ["a right triangle", "a scalene triangle", "a line"], "All sides are 2."),
  mc("A (0, 0), B (4, 0), C (4, 4), D (0, 4) form", "a square", ["a rhombus that is not a square", "a kite", "a trapezium"], "Equal sides and equal diagonals."),
  mc("A (0, 0), B (6, 0), C (8, 3), D (2, 3) form", "a parallelogram", ["a square", "a rectangle", "a trapezium only"], "Opposite sides are equal and parallel."),
  mc("Three corners of a parallelogram are A (0, 0), B (4, 1) and C (5, 4). The fourth corner D is", "(1, 3)", ["(9, 5)", "(4, 4)", "(3, 1)"], "D = A + C − B."),
  mc("The vertices of a triangle are (−2, 1), (4, 1) and (1, 5). It is", "isosceles", ["equilateral", "right-angled", "scalene"], "The two slant sides are 5 each."),
  mc("The points (0, 0), (3, 4) and (6, 8) are", "collinear", ["vertices of a right triangle", "vertices of an equilateral triangle", "a circle"], "5 + 5 = 10."),
  mc("A circle has centre O (0, 0) and passes through (6, 8). Its radius is", "10", ["14", "√14", "48"], "√(36 + 64)."),
  mc("A circle has centre O and passes through (6, 8). The point (10, 0) lies", "on the circle", ["inside", "outside", "at the centre"], "10² = 100 = 6² + 8²."),
  mc("A circle has centre O and radius 10. The point (7, 7) lies", "inside the circle", ["on the circle", "outside the circle", "at the centre"], "49 + 49 = 98 is less than 100."),
  mc("A circle has centre O and radius 10. The point (8, 8) lies", "outside the circle", ["on the circle", "inside the circle", "at the centre"], "128 is more than 100."),
  mc("P and Q trisect AB with A (0, 0) and B (9, 12). P closer to A is", "(3, 4)", ["(4.5, 6)", "(6, 8)", "(9, 12)"], "One third of the shifts."),
  mc("With A (0, 0) and B (9, 12), the point Q (the second trisection point) is", "(6, 8)", ["(3, 4)", "(4.5, 6)", "(7, 9)"], "Two thirds of the shifts."),
  mc("The point dividing A (1, 1) and B (7, 4) in the ratio 1 : 2 is", "(3, 2)", ["(4, 2.5)", "(5, 3)", "(2, 1.5)"], "x = ⟦7 + 2¦3⟧ and y = ⟦4 + 2¦3⟧."),
  mc("The midpoints of the sides of a triangle are (1, 0), (1, 1) and (0, 1). The vertices include", "(0, 0)", ["(2, 2)", "(−1, 1)", "(3, 0)"], "The vertices are (0, 0), (2, 0) and (0, 2)."),
  mc("The distance of (3, 4) from the x-axis plus its distance from the y-axis is", "7", ["5", "12", "1"], "4 + 3 = 7."),
  mc("A square has diagonal ends (0, 0) and (6, 6). Its area is", "36 square units", ["72 square units", "18 square units", "6 square units"], "⟦1¦2⟧ d² = 36."),
  mc("A parallelogram has vertices (0, 0), (8, 0), (12, 6) and (4, 6). Its sides are", "8 and √52", ["8 and 6", "6 and 12", "8 and 12"], "√(16 + 36) = √52."),
  mc("The distance between (a, 0) and (0, b) is", "√(a² + b²)", ["a + b", "a − b", "ab"], "Shifts a and b."),
  mc("The distance between (x, y) and its reflection in the x-axis is", "2|y|", ["2|x|", "|x| + |y|", "0"], "The shift is 2y."),
  mc("The distance between (x, y) and its reflection in the y-axis is", "2|x|", ["2|y|", "|x| + |y|", "0"], "The shift is 2x."),
  mc("The distance between (a, b) and its reflection in the origin (−a, −b) is", "2√(a² + b²)", ["a + b", "√(a² + b²)", "2(a + b)"], "√(4a² + 4b²)."),
  mc("A point P has distance 5 from the origin and its x-coordinate is 3 in Quadrant I. Its y-coordinate is", "4", ["2", "16", "8"], "√(25 − 9)."),
  mc("A point P (k, 4) is 5 units from the origin with k negative. Then k is", "−3", ["3", "−9", "√3"], "k² = 25 − 16."),
  mc("A point on the x-axis is 13 units from (0, 5). One such point is", "(12, 0)", ["(5, 0)", "(13, 0)", "(18, 0)"], "√(144 + 25) = 13."),
  mc("The midpoints of AB and CD coincide for the quadrilateral ABCD. Then ABCD is a", "parallelogram", ["trapezium", "kite", "triangle"], "The diagonals bisect each other."),
  mc("Doubling both coordinates of a point on the plane", "doubles its distance from the origin", ["halves it", "leaves it unchanged", "squares it"], "√(4x² + 4y²) = 2√(x² + y²)."),
  mc("The area of the triangle with vertices (0, 0), (a, 0) and (0, b) is", "⟦ab¦2⟧", ["ab", "a + b", "⟦a + b¦2⟧"], "⟦1¦2⟧ × a × b."),
  mc("The points (1, 2), (3, 6) and (5, 10) are", "collinear", ["the vertices of a right triangle", "the vertices of an equilateral triangle", "on a circle with the origin as centre"], "√20 + √20 = √80."),
  mc("The perimeter of the triangle (0, 0), (3, 0), (3, 4) is", "12", ["7", "10", "14"], "3 + 4 + 5."),
  // ═════════ assertion-reason ═════════
  ar("The point (−5, 4) lies in Quadrant II.", "A point with negative x and positive y lies in Quadrant II.", 0, "That is the sign pattern."),
  ar("The distance between (0, 0) and (5, 12) is 13.", "5² + 12² = 13².", 0, "√(25 + 144) = 13."),
  ar("The midpoint of (2, 6) and (10, −2) is (6, 2).", "The midpoint is the product of the coordinates.", 2, "A is true. R is false: it is the average."),
  ar("The point (6, 2) is the same as (2, 6).", "(x, y) = (y, x) only when x = y.", 3, "A is false. R is true."),
  ar("The reflection of (3, 1) in the y-axis is (−3, 1).", "A reflection in the y-axis changes the sign of the x-coordinate.", 0, "That is the rule."),
  ar("The points (0, 0), (1, 1) and (2, 2) are collinear.", "√2 + √2 = √8.", 0, "The two shorter distances add to the longest."),
  ar("Reflection in the x-axis changes the sides of a triangle.", "Reflection keeps lengths and angles.", 3, "A is false. R is true."),
  ar("The midpoint of a segment lies on the segment.", "The midpoint is the average of its ends.", 1, "Both are true; the average is the way to find it, but it does not say why it lies on the segment."),
  ar("The distance of (6, 8) from the origin is 14.", "The distance formula comes from the Baudhāyana-Pythagoras theorem.", 3, "A is false: the distance is √(36 + 64) = 10. R is true."),
  ar("The area of the triangle with vertices (0, 0), (6, 0) and (0, 4) is 12 square units.", "It is a right triangle with legs 6 and 4.", 0, "⟦1¦2⟧ × 6 × 4 = 12."),
];

export const OR9_SELF_ASSESSMENT: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
