import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./orNotesA";

// Class IX Maths, Orienting Yourself: The Use of Coordinates. Topics 8 to 13: the end exercises, Important Facts, Practice (examples 3 to 12),
// Competition Corner (examples 13 to 19) and the mind map.

export const OR_B: CTopic[] = [
  {
    id: "or8", category: "End exercises", title: "End-of-Topic Exercises", heading: "Point-wise Answers to Questions 15 to 30",
    sub: "Axes, parallel lines, collinear points, midpoints, trisection, circles, square and a city grid.",
    blocks: [
      { t: "ul", items: ["**Q15.** The axes meet at the origin, (0, 0).", "**Q16.** Every point on the line through W (x = −5) parallel to the y-axis is H = (−5, y). H lies in Quadrant II if y is positive, in Quadrant III if y is negative, and on the x-axis if y = 0.", "**Q17.** R (3, 0), A (0, −2), M (−5, −2), P (−5, 2). AM is horizontal (y = −2) and MP is vertical (x = −5), so AM ⊥ MP. AM is parallel to the x-axis and MP to the y-axis. M (−5, −2) and P (−5, 2) are mirror images in the x-axis.", "**Q18.** Z (5, −6): one choice is I (0, −6), Z (5, −6), N (5, 0) with the right angle at Z. IZ = 5, ZN = 6 and IN = √(25 + 36) = √61 units. Other triangles are also correct.", "**Q19.** Without negative numbers only points in Quadrant I and on the positive axes could be named, so not all points of the plane could be located."] },
      { t: "key", title: "Q20 and Q21. Checking collinear points without plotting", s: "Three points are collinear if the sum of the two shorter distances equals the longest distance. M (−3, −4), A (0, 0), G (6, 8): MA = 5, AG = 10, MG = 15 and 5 + 10 = 15, so they are collinear. R (−5, −1), B (−2, −5), C (4, −12): RB = 5, BC = √85 ≈ 9.22, RC = √202 ≈ 14.21 and 5 + 9.22 = 14.22 is not 14.21, so they are not collinear (they are very nearly on a line)." },
      { t: "ul", items: ["**Q22.** A right-angled isosceles triangle with the origin as a vertex: O (0, 0), (4, 0), (0, 4). An isosceles triangle with one vertex in Quadrant III and one in Quadrant IV: O (0, 0), (−3, −4), (3, −4), both equal sides 5 units."] },
      { t: "table", head: ["S", "M", "T", "Midpoint?", "Reason"], rows: [["(−3, 0)", "(0, 0)", "(3, 0)", "Yes", "Averages of the coordinates give (0, 0)"], ["(2, 3)", "(3, 4)", "(4, 5)", "Yes", "Averages give (3, 4)"], ["(0, 0)", "(0, 5)", "(0, −10)", "No", "The midpoint is (0, −5)"], ["(−8, 7)", "(0, −2)", "(6, −3)", "No", "The midpoint is (−1, 2)"]] },
      { t: "key", title: "Q23. The connection", s: "M = ([x₁ + x₂|2], [y₁ + y₂|2]): the coordinates of the midpoint are the averages of the coordinates of the ends." },
      { t: "ul", items: ["**Q24.** M (−7, 1) is the midpoint of A (3, −4) and B (x, y): [3 + x|2] = −7 gives x = −17 and [−4 + y|2] = 1 gives y = 6, so B = (−17, 6).", "**Q25.** P and Q trisect AB with A (4, 7) and B (16, −2). P is [1|3] of the way from A: P = (4 + 4, 7 − 3) = (8, 4). Q is [2|3] of the way: Q = (4 + 8, 7 − 6) = (12, 1). Check: P is the midpoint of A and Q, and Q is the midpoint of P and B."] },
      { t: "dia", id: "or_trisect" },
      { t: "dia", id: "or_circle" },
      { t: "ul", items: ["**Q26.** OA² = 1 + 64 = 65, OB² = 16 + 49 = 65 and OC² = 49 + 16 = 65 for A (1, −8), B (−4, 7), C (−7, −4); all are equal, so they lie on circle K with radius √65 ≈ 8.06. OD² = 25 + 36 = 61 for D (−5, 6), which is less than 65, so D is inside K. OE² = 81 for E (0, 9), which is more than 65, so E is outside K.", "**Q27.** The midpoints of the sides of a triangle are D (5, 1), E (6, 5), F (0, 3). Then A = E + F − D = (1, 7), B = D + F − E = (−1, −1) and C = D + E − F = (11, 3). Check: the midpoints of BC, CA and AB are (5, 1), (6, 5) and (0, 3).", "**Q28.** A city with 10 streets in each direction, 200 m apart, drawn with 1 cm = 200 m. Number the streets 1 to 10; each name fixes one crossing, so only one intersection is (4, 3) and only one is (3, 4), and they are different crossings.", "**Q29.** On an 800 × 600 pixel screen, circle A (radius 80, centre (100, 150)) spans x from 20 to 180 and y from 70 to 230; circle B (radius 100, centre (250, 230)) spans x from 150 to 350 and y from 130 to 330. Nothing is outside the screen. AB = √(150^{2} + 80^{2}) = √28900 = 170, and the sum of the radii is 180, which is more than 170, so the circles intersect."] },
      { t: "dia", id: "or_square" },
      { t: "key", title: "Q30. Is ABCD a square?", s: "A (2, 1), B (−1, 2), C (−2, −1), D (1, −2): AB = BC = CD = DA = √(9 + 1) = √10 and the diagonals AC = BD = √(16 + 4) = √20. Equal sides and equal diagonals make it a square. Area = (√10)^{2} = 10 square units." },
    ],
  },
  {
    id: "or9", category: "Facts", title: "Important Facts", heading: "Key Facts of Coordinates",
    sub: "Origin, axes, signs in the quadrants, distance and midpoint.",
    blocks: [
      { t: "ul", items: ["The coordinates of the origin are (0, 0).", "A point on the x-axis is (x, 0); a point on the y-axis is (0, y).", "Signs: (+, +) in Quadrant I, (−, +) in Quadrant II, (−, −) in Quadrant III, (+, −) in Quadrant IV.", "(x, y) = (y, x) only when x = y.", "Distance between (x₁, y₁) and (x₂, y₂) = √((x₂ − x₁)^{2} + (y₂ − y₁)^{2}).", "Midpoint of (x₁, y₁) and (x₂, y₂) = ([x₁ + x₂|2], [y₁ + y₂|2])."] },
      { t: "dia", id: "or_formulas" },
    ],
  },
  {
    id: "or10", category: "Practice", title: "Practice Examples", heading: "Six Types of Questions",
    sub: "Examples 3 to 12 with the method for each type.",
    blocks: [
      { t: "p", s: "**Type 1, quadrant of a point.** Method: look at the signs of x and y." },
      exm(3, "Name the quadrant or axis of (−4, 7), (5, −2), (0, −3) and (−6, −1).", ["(−4, 7): x negative, y positive", "(5, −2): x positive, y negative", "(0, −3): x is 0", "(−6, −1): both negative"], "Quadrant II, Quadrant IV, y-axis, Quadrant III"),
      { t: "p", s: "**Type 2, distance between two points.** Method: d = √((x₂ − x₁)^{2} + (y₂ − y₁)^{2})." },
      exm(4, "Find the distance between (2, 3) and (8, 11).", ["Shifts 6 and 8", "√(6^{2} + 8^{2}) = √100"], "10 units"),
      exm(5, "Find the distance of (−5, 12) from the origin.", ["√(25 + 144) = √169"], "13 units"),
      exm(6, "Find x if the distance between (x, 2) and (1, −2) is 5.", ["(x − 1)^{2} + 16 = 25", "(x − 1)^{2} = 9, so x − 1 = ±3"], "x = 4 or x = −2"),
      { t: "p", s: "**Type 3, midpoint.** Method: M = ([x₁ + x₂|2], [y₁ + y₂|2])." },
      exm(7, "Find the midpoint of (−4, 6) and (8, −2).", ["([−4 + 8|2], [6 − 2|2])"], "(2, 2)"),
      exm(8, "(1, 3) is the midpoint of (−2, 5) and (a, b). Find a and b.", ["[−2 + a|2] = 1, so a = 4", "[5 + b|2] = 3, so b = 1"], "(a, b) = (4, 1)"),
      { t: "p", s: "**Type 4, collinear points.** Method: check whether the sum of the two smaller distances equals the largest distance." },
      exm(9, "Are (1, 1), (3, 5) and (4, 7) collinear?", ["The distances are √20 = 2√5, √5 and √45 = 3√5", "2√5 + √5 = 3√5"], "Yes, collinear"),
      { t: "p", s: "**Type 5, type of triangle or quadrilateral.** Method: find all sides (and diagonals); compare them and test the right angle with the Baudhāyana-Pythagoras theorem." },
      exm(10, "Show that (0, 0), (3, 0) and (0, 4) form a right triangle.", ["The sides are 3, 4 and 5", "3^{2} + 4^{2} = 5^{2}"], "A right triangle with the right angle at the origin"),
      exm(11, "Is (1, 2), (4, 2), (4, 5), (1, 5) a square?", ["All sides = 3", "Diagonals = √18 each"], "Yes, a square of area 9"),
      { t: "p", s: "**Type 6, reflection.** Method: reflection in the y-axis changes the sign of x; in the x-axis it changes the sign of y." },
      exm(12, "Reflect (4, −3) in the x-axis and in the y-axis.", ["In the x-axis: (4, 3)", "In the y-axis: (−4, −3)"], "(4, 3) and (−4, −3)"),
    ],
  },
  {
    id: "or11", category: "Competition", title: "Competition Corner", heading: "Quick Results for Exam-Style Problems",
    sub: "Useful results and examples 13 to 19.",
    blocks: [
      { t: "ul", items: ["A point dividing (x₁, y₁) and (x₂, y₂) in the ratio m : n is ([mx₂ + nx₁|m + n], [my₂ + ny₁|m + n]).", "The centroid of a triangle is ([x₁ + x₂ + x₃|3], [y₁ + y₂ + y₃|3]).", "Area of a triangle = [1|2] |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|; the area is 0 for collinear points.", "The diagonals of a parallelogram bisect each other, so their midpoints coincide."] },
      exm(13, "Find the point dividing A (2, 5) and B (8, −1) in the ratio 1 : 2.", ["m = 1, n = 2 (section formula)", "x = [1 × 8 + 2 × 2|3] = 4", "y = [1 × (−1) + 2 × 5|3] = 3", "Check: AP = √(4 + 4) and PB = √(16 + 16), so the ratio is 1 : 2"], "(4, 3)"),
      exm(14, "Find the centroid of the triangle with vertices (1, 2), (5, −4) and (−3, 8).", ["Centroid = average of the vertices", "([1 + 5 − 3|3], [2 − 4 + 8|3])"], "(1, 2)"),
      exm(15, "Find the area of the triangle with vertices (1, 1), (4, 1) and (2, 5).", ["The base lies on y = 1 from x = 1 to x = 4, so the base is 3", "Height = 5 − 1 = 4", "Area = [1|2] × 3 × 4", "Check: [1|2]|1(1 − 5) + 4(5 − 1) + 2(1 − 1)| = [1|2] × 12 = 6"], "6 square units"),
      exm(16, "Find k if (k, 3), (2, 1) and (4, 5) are collinear.", ["The area of the triangle is 0", "k(1 − 5) + 2(5 − 3) + 4(3 − 1) = 0, so −4k + 12 = 0", "Check: (3, 3) is the midpoint of (2, 1) and (4, 5)"], "k = 3"),
      exm(17, "Three vertices of parallelogram ABCD are A (1, 2), B (4, 3) and C (6, 6). Find D.", ["The diagonals AC and BD have the same midpoint", "Midpoint of AC = (3.5, 4)", "D = (7 − 4, 8 − 3)", "Check: the midpoint of BD = (3.5, 4)"], "D = (3, 5)"),
      exm(18, "Find the point on the x-axis equidistant from (2, −5) and (−2, 9).", ["P (x, 0) with PA² = PB²", "(x − 2)^{2} + 25 = (x + 2)^{2} + 81, so −8x = 56", "Check: 81 + 25 = 106 and 25 + 81 = 106"], "P = (−7, 0)"),
      exm(19, "Find the perimeter of the triangle with vertices (0, 4), (0, 0) and (3, 0).", ["The legs lie on the axes: 4 and 3", "Hypotenuse = √(9 + 16) = 5", "Check: (3, 4, 5) triple"], "12 units"),
    ],
  },
  {
    id: "or12", category: "Mind map", title: "Mind Map", heading: "Coordinates at a Glance",
    sub: "How axes, quadrants, distance, midpoint and reflection connect.",
    blocks: [{ t: "mindmap" }],
  },
];
