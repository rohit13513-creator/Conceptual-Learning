import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// Class IX Maths, Orienting Yourself: The Use of Coordinates. 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// A fraction is written ⟦top¦bottom⟧. Distances, midpoints and the like are worked out in code, not typed by hand.

const ng = (n: number): string => String(Math.round(n * 100) / 100).replace("-", "−");
/** a point written (x, y) */
const P = (x: number, y: number): string => `(${ng(x)}, ${ng(y)})`;
const dist2 = (a: [number, number], b: [number, number]) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
const mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

const M: QuizQuestion[] = [
  // ───────── axes, origin, quadrants ─────────
  mc("The coordinates of the origin are", "(0, 0)", ["(1, 1)", "(0, 1)", "(1, 0)"], "The axes meet at the origin, where both distances are zero.", "or_axes"),
  mc("The horizontal number line of the coordinate plane is called the", "x-axis", ["y-axis", "origin", "quadrant"], "The x-axis is horizontal and the y-axis vertical.", "or_axes"),
  mc("A point on the x-axis has the form", "(x, 0)", ["(0, y)", "(x, x)", "(0, 0) only"], "Its distance from the x-axis is 0, so y = 0."),
  mc("A point on the y-axis has the form", "(0, y)", ["(x, 0)", "(y, y)", "(x, x)"], "Its distance from the y-axis is 0, so x = 0."),
  mc("The point (−4, 7) lies in", "Quadrant II", ["Quadrant I", "Quadrant III", "Quadrant IV"], "x is negative and y is positive.", "or_axes"),
  mc("The point (5, −2) lies in", "Quadrant IV", ["Quadrant I", "Quadrant II", "Quadrant III"], "x is positive and y is negative.", "or_axes"),
  mc("The point (−6, −1) lies in", "Quadrant III", ["Quadrant I", "Quadrant II", "Quadrant IV"], "Both coordinates are negative.", "or_axes"),
  mc("The point (0, −3) lies on the", "y-axis", ["x-axis", "Quadrant III", "Quadrant IV"], "Its x-coordinate is 0."),
  mc("In Quadrant III the signs of the coordinates are", "(−, −)", ["(+, +)", "(−, +)", "(+, −)"], "Left of the y-axis and below the x-axis."),
  mc("In Quadrant IV the signs of the coordinates are", "(+, −)", ["(+, +)", "(−, +)", "(−, −)"], "Right of the y-axis and below the x-axis."),
  mc("The x-coordinate of a point is also called its", "abscissa", ["ordinate", "origin", "quadrant"], "The distance from the y-axis, measured along the x-axis."),
  mc("The y-coordinate of a point is also called its", "ordinate", ["abscissa", "origin", "axis"], "The distance from the x-axis, measured along the y-axis."),
  mc("The x-coordinate of a point is its perpendicular distance from the", "y-axis", ["x-axis", "origin only", "nearest quadrant"], "It is measured along the x-axis."),
  mc("The points (2, 5) and (5, 2) are", "different points", ["the same point", "both in Quadrant II", "on the y-axis"], "(x, y) = (y, x) only when x = y."),
  mc("The point (3, 3) and the point obtained by interchanging its coordinates are", "the same point", ["different points", "mirror images in the x-axis", "never on the same line"], "Here x = y."),
  mc("Every point on the y-axis has x-coordinate", "0", ["1", "equal to y", "negative"], "The distance from the y-axis is zero."),
  mc("A point on the line through W (−5, y) parallel to the y-axis always has x-coordinate", "−5", ["5", "0", "y"], "All points on that line have the same x."),
  mc("The point S (3, −5) and the point Q (−5, 3) lie in the quadrants", "IV and II", ["II and IV", "I and III", "III and I"], "S is (+, −) and Q is (−, +)."),
  // ───────── history ─────────
  mc("The idea that a point of a plane is fixed by two numbers was shown by", "Fermat and Descartes", ["Archimedes and Euclid", "Aryabhata and Euler", "Gauss and Newton"], "In 1636 and 1637."),
  mc("The origin (zero) and negative axes come from the work of", "Brahmagupta", ["Fermat", "Descartes", "Al-Bīrūnī"], "He treated zero and negative numbers as numbers."),
  mc("The Sindhu-Sarasvat city streets were laid in North-South and East-West directions about", "10 m apart", ["1 m apart", "100 m apart", "1 km apart"], "A merchant could count units from the city centre."),
  mc("The central (zero) longitude was marked at", "Ujjayinī", ["Greenwich", "Mathura", "Rome"], "It was marked in the early Siddhāntas."),
  // ───────── Reiaan's room ─────────
  mc("In Shalini's scale drawing of Reiaan's room, 1 cm stands for", "1 foot", ["1 metre", "10 feet", "1 inch"], "The scale was 1 cm : 1 foot.", "or_room"),
  mc("A floor map shows only the floor, so it is a", "two-dimensional map", ["three-dimensional map", "map of heights", "photograph"], "Heights cannot be shown on it."),
  mc("The door D1R1 has D1 at 8 on the x-axis. D1 is", "(8, 0)", ["(0, 8)", "(8, 8)", "(0, 0)"], "D1 is on the x-axis.", "or_room"),
  mc("D1 is at (8, 0) and R1 at (11.5, 0). The width of the door is", `${ng(11.5 - 8)} ft`, ["19.5 ft", "11.5 ft", "8 ft"], "11.5 − 8 = 3.5.", "or_room"),
  mc("The bathroom door runs from B1 (0, 1.5) to B2 (0, 4). Its width is", `${ng(4 - 1.5)} ft`, ["5.5 ft", "4 ft", "1.5 ft"], "4 − 1.5 = 2.5.", "or_room"),
  mc("The bathroom door (2.5 ft) compared with the room door (3.5 ft) is", "narrower", ["wider", "equal", "taller"], "2.5 is less than 3.5."),
  mc("Three feet of a rectangular table are at (8, 9), (11, 9) and (11, 7). The fourth foot is at", "(8, 7)", ["(11, 11)", "(7, 8)", "(8, 11)"], "It is below (8, 9) and level with (11, 7)."),
  mc("For that table the length (along x) is", "3 ft", ["2 ft", "9 ft", "5 ft"], "11 − 8 = 3."),
  mc("For that table the width (along y) is", "2 ft", ["3 ft", "7 ft", "4 ft"], "9 − 7 = 2."),
  mc("The bathroom has corners O (0, 0), F (0, 9), R (−6, 9) and P (−6, 0). It measures", "6 ft by 9 ft", ["9 ft by 9 ft", "6 ft by 6 ft", "3 ft by 9 ft"], "6 ft along x and 9 ft along y."),
  mc("The dining room has P (−6, 0) and A (12, 0) as the ends of its length. The length is", `${12 - -6} ft`, ["6 ft", "12 ft", "9 ft"], "12 − (−6) = 18."),
  mc("The centre of the dining room with corners (−6, 0), (12, 0), (12, −15) and (−6, −15) is", "(3, −7.5)", ["(6, −15)", "(3, 7.5)", "(−3, −7.5)"], "The averages of the coordinates."),
  mc("A wheelchair needs a door of about", "3 ft", ["1 ft", "6 ft", "10 ft"], "A clear width of at least about 3 ft."),
  // ───────── distance ─────────
  mc("The distance between (2, 5) and (9, 5) is", "7", ["14", "5", "√7"], "Same y-coordinate: |9 − 2| = 7."),
  mc("The distance between (4, −1) and (4, 6) is", "7", ["5", "10", "√7"], "Same x-coordinate: |6 − (−1)| = 7."),
  mc("The distance of (3, 4) from the origin is", `${Math.sqrt(dist2([3, 4], [0, 0]))}`, ["7", "12", "25"], "√(9 + 16) = 5."),
  mc("The distance of (−5, 12) from the origin is", `${Math.sqrt(dist2([-5, 12], [0, 0]))}`, ["7", "17", "169"], "√(25 + 144) = 13."),
  mc("The distance between (2, 3) and (8, 11) is", `${Math.sqrt(dist2([2, 3], [8, 11]))}`, ["14", "8", "100"], "√(36 + 64) = 10."),
  mc("The distance between A (3, 4) and D (7, 1) is", `${Math.sqrt(dist2([3, 4], [7, 1]))}`, ["7", "√7", "25"], "√(16 + 9) = 5.", "or_dist"),
  mc("The distance between D (7, 1) and M (9, 6) is", "√29", ["√13", "7", "29"], "√(4 + 25) = √29.", "or_dist"),
  mc("The distance between M (9, 6) and A (3, 4) is", "√40", ["√10", "8", "40"], "√(36 + 4) = √40.", "or_dist"),
  mc("The distance between (x, 2) and (1, −2) is 5. A value of x is", "4", ["3", "5", "6"], "(x − 1)² + 16 = 25 gives x = 4 or −2."),
  mc("The distance between (−3, 0) and (6, 0) is", "9", ["3", "√117", "6"], "Both on the x-axis: 6 − (−3) = 9."),
  mc("The distance between (1, 1) and (4, 5) is", `${Math.sqrt(dist2([1, 1], [4, 5]))}`, ["7", "√7", "3"], "√(9 + 16) = 5."),
  mc("The sides of the triangle with vertices (0, 0), (3, 0) and (0, 4) are", "3, 4 and 5", ["3, 4 and 7", "3, 4 and 6", "3, 3 and 4"], "The hypotenuse is √(9 + 16) = 5."),
  mc("The perimeter of the triangle with vertices (0, 4), (0, 0) and (3, 0) is", "12", ["7", "14", "10"], "4 + 3 + 5 = 12."),
  mc("A square has vertices (1, 2), (4, 2), (4, 5) and (1, 5). Each diagonal is", "√18", ["√9", "6", "3"], "√(9 + 9) = √18.", "or_square"),
  // ───────── midpoint and division ─────────
  mc("The midpoint of (−4, 6) and (8, −2) is", `${P(...mid([-4, 6], [8, -2]))}`, ["(4, 4)", "(−2, −2)", "(6, 4)"], "(⟦−4 + 8¦2⟧, ⟦6 − 2¦2⟧)."),
  mc("The midpoint of (2, 3) and (4, 5) is", `${P(...mid([2, 3], [4, 5]))}`, ["(6, 8)", "(1, 1)", "(2, 2)"], "The averages 3 and 4."),
  mc("M (−7, 1) is the midpoint of A (3, −4) and B (x, y). Then x is", "−17", ["−2", "17", "−10"], "⟦3 + x¦2⟧ = −7 gives x = −17."),
  mc("M (−7, 1) is the midpoint of A (3, −4) and B (x, y). Then y is", "6", ["−2", "−6", "3"], "⟦−4 + y¦2⟧ = 1 gives y = 6."),
  mc("(1, 3) is the midpoint of (−2, 5) and (a, b). Then a is", "4", ["−1", "2", "−4"], "⟦−2 + a¦2⟧ = 1."),
  mc("A and B are (4, 7) and (16, −2). The point P that is ⟦1¦3⟧ of the way from A to B is", "(8, 4)", ["(10, 5)", "(8, 3)", "(6, 5)"], "(4 + 4, 7 − 3)."),
  mc("A and B are (4, 7) and (16, −2). The point Q that is ⟦2¦3⟧ of the way from A to B is", "(12, 1)", ["(12, 2)", "(10, 2)", "(14, 0)"], "(4 + 8, 7 − 6).", "or_trisect"),
  mc("The point dividing A (2, 5) and B (8, −1) in the ratio 1 : 2 is", "(4, 3)", ["(6, 1)", "(5, 2)", "(4, 1)"], "x = ⟦8 + 4¦3⟧ and y = ⟦−1 + 10¦3⟧."),
  mc("The centroid of a triangle with vertices (1, 2), (5, −4) and (−3, 8) is", "(1, 2)", ["(3, 6)", "(3, 2)", "(1, 6)"], "The sums 3 and 6 divided by 3."),
  mc("Three vertices of a parallelogram ABCD are A (1, 2), B (4, 3) and C (6, 6). The fourth vertex D is", "(3, 5)", ["(5, 3)", "(9, 7)", "(3, 4)"], "Midpoint of AC is (3.5, 4), so D = (7 − 4, 8 − 3)."),
  // ───────── reflection ─────────
  mc("The reflection of (4, −3) in the x-axis is", "(4, 3)", ["(−4, −3)", "(−4, 3)", "(3, 4)"], "The sign of y changes."),
  mc("The reflection of (4, −3) in the y-axis is", "(−4, −3)", ["(4, 3)", "(−4, 3)", "(3, −4)"], "The sign of x changes."),
  mc("The reflection of A (3, 4) in the y-axis is", "(−3, 4)", ["(3, −4)", "(−3, −4)", "(4, 3)"], "(x, y) goes to (−x, y).", "or_reflect"),
  mc("When a triangle is reflected in an axis, its side lengths", "stay the same", ["double", "become zero", "change sign"], "Reflection keeps lengths and angles.", "or_reflect"),
  // ───────── shapes and collinear ─────────
  mc("Points A, B, C are collinear when the sum of the two shorter distances", "equals the longest distance", ["is less than the longest", "is more than the longest", "is zero"], "They lie on one straight line."),
  mc("M (−3, −4), A (0, 0) and G (6, 8) are", "collinear", ["not collinear", "the vertices of a right triangle", "the vertices of a square"], "MA = 5, AG = 10, MG = 15 and 5 + 10 = 15."),
  mc("The points (1, 1), (3, 5) and (4, 7) are", "collinear", ["not collinear", "the vertices of an isosceles triangle", "on a circle with centre the origin"], "√20 + √5 = √45."),
  mc("Points A (1, −8), B (−4, 7) and C (−7, −4) are all at squared distance 65 from the origin. They lie on", "a circle", ["a line", "an axis", "a parabola"], "The radius is √65.", "or_circle"),
  mc("D (−5, 6) has OD² = 61 and the circle K has radius² 65. D lies", "inside K", ["on K", "outside K", "on the axis"], "61 is less than 65.", "or_circle"),
  mc("E (0, 9) has OE² = 81 and the circle K has radius² 65. E lies", "outside K", ["on K", "inside K", "at the centre"], "81 is more than 65.", "or_circle"),
  mc("A quadrilateral with all four sides equal and both diagonals equal is a", "square", ["rhombus that is not a square", "kite", "trapezium"], "Equal sides and equal diagonals give a square.", "or_square"),
  mc("The point on the x-axis equidistant from (2, −5) and (−2, 9) is", "(−7, 0)", ["(7, 0)", "(0, −7)", "(−5, 0)"], "(x − 2)² + 25 = (x + 2)² + 81 gives x = −7."),
  mc("The area of the triangle with vertices (1, 1), (4, 1) and (2, 5) is", "6 square units", ["12 square units", "3 square units", "10 square units"], "Base 3 and height 4: ⟦1¦2⟧ × 3 × 4."),
  mc("(k, 3), (2, 1) and (4, 5) are collinear when k is", "3", ["2", "4", "1"], "k(1 − 5) + 2(5 − 3) + 4(3 − 1) = 0 gives k = 3."),
  mc("The midpoints of the sides of a triangle are D (5, 1), E (6, 5), F (0, 3). If D, E, F are the midpoints of BC, CA, AB, the vertex A is", "(1, 7)", ["(11, 3)", "(−1, −1)", "(3, 3)"], "A = E + F − D."),
  mc("A square has vertices A (2, 1), B (−1, 2), C (−2, −1) and D (1, −2). Its area is", "10 square units", ["20 square units", "√10 square units", "5 square units"], "Each side is √10, so the area is 10.", "or_square"),
  // ───────── assertion-reason ─────────
  ar("The origin has coordinates (0, 0).", "The y-axis is the vertical number line.", 1, "Both are true; the vertical axis does not explain the coordinates of the origin."),
  ar("The point (−3, 5) lies in Quadrant II.", "The point (3, 5) lies in Quadrant I.", 1, "Both are true; the second does not explain the first."),
  ar("Every point of the x-axis has y-coordinate 0.", "The y-coordinate is the perpendicular distance from the y-axis.", 2, "A is true. R is false: the y-coordinate is the distance from the x-axis."),
  ar("The point (2, 5) is different from the point (5, 2).", "(x, y) = (y, x) only when x = y.", 0, "The coordinates are not equal pairwise."),
  ar("The distance of (6, 8) from the origin is 14.", "The distance formula uses the Baudhāyana-Pythagoras theorem.", 3, "A is false: √(36 + 64) = 10. R is true."),
  ar("The midpoint of (2, 4) and (6, 8) is (4, 6).", "The coordinates of the midpoint are the sums of the coordinates of the ends.", 2, "A is true. R is false: they are the averages."),
  ar("Reflection in the y-axis changes the sign of the x-coordinate.", "Reflection in the y-axis flips the figure left to right.", 0, "The image of (x, y) is (−x, y)."),
  ar("A, B, C are collinear if AB + BC = AC.", "Then B lies on the segment AC.", 0, "That is the test for collinear points."),
  ar("A square has equal sides and equal diagonals.", "A rhombus also has equal sides and equal diagonals.", 2, "A is true. R is false: a rhombus that is not a square has unequal diagonals."),
  ar("The area of a triangle is 0 for collinear points.", "Three collinear points do not enclose any region.", 0, "No triangle is formed."),
  ar("The distance between (1, 2) and (1, 9) is 7.", "The distance formula uses squares of the shifts.", 1, "Both are true; the distance is 7 because the points have the same x-coordinate."),
  ar("(x, y) and (y, x) are the same point.", "Two points are the same only when both coordinates are equal.", 3, "A is false: only when x = y. R is true."),
  ar("The distance between two points can be negative.", "The distance formula involves a square root of a sum of squares.", 3, "A is false: the root of a sum of squares is never negative. R is true."),
  ar("The midpoint of (0, 0) and (0, −10) is (0, −5).", "The midpoint is the average of the coordinates.", 0, "(0, −5)."),
  ar("The points (2, 1), (−1, 2), (−2, −1) and (1, −2) form a square.", "All four sides are √10 and both diagonals are √20.", 0, "Equal sides and equal diagonals."),
  ar("A point on the x-axis has the form (0, y).", "The x-axis is the horizontal number line.", 3, "A is false: it has the form (x, 0). R is true."),
  ar("If M is the midpoint of ST, then M lies on the line ST.", "M is the average of S and T.", 1, "Both are true; lying on the line is true for any point between them, the average is the reason for the exact position."),
  ar("Without negative numbers all points of a plane could not be located.", "Points to the left of or below the origin need negative coordinates.", 0, "Only Quadrant I could be named."),
  ar("(−3, −4), (0, 0) and (6, 8) lie on a line through the origin.", "The slope from the origin to each of them is ⟦4¦3⟧.", 0, "Both ratios y ÷ x equal ⟦4¦3⟧."),
  ar("The point (4, 4) lies in Quadrant I.", "Its distance from the origin is 4.", 1, "Both are true; the distance is not the reason for the quadrant."),
  ar("The reflection of (a, b) in the x-axis is (a, −b).", "A reflection changes the distance of a point from the origin.", 2, "A is true. R is false: the distance from the origin stays the same."),
  ar("The distance between (0, 0) and (5, 12) is 13.", "√(25 + 144) = 17.", 2, "A is true. R is false: √169 = 13."),
  ar("The centroid of a triangle is the average of its three vertices.", "The diagonals of a parallelogram bisect each other.", 1, "Both are true but unrelated."),
  ar("A point P (x, 0) equidistant from two points can be found by equating PA² and PB².", "Equal distances have equal squares.", 0, "That removes the square roots."),
  ar("Doubling both coordinates of a point doubles its distance from the origin.", "The distance from the origin is √(x² + y²).", 0, "√(4x² + 4y²) = 2√(x² + y²)."),
];

export const OR9_MCQS: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
