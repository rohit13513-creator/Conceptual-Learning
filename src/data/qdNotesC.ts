import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Class VIII Maths, Quadrilaterals. Topics 12 to 16: the summary, Practice Examples (33 to 43), the Competition Corner (useful results, worked
// examples 44 to 66) and the mind map.

export const QD_C: CTopic[] = [
  {
    id: "qd12", category: "Summary", title: "Summary", heading: "The Key Results in One Table",
    sub: "Every type of quadrilateral and its main result.",
    blocks: [
      { t: "table", head: ["Idea", "Key result"], rows: [
        ["Angle sum of a quadrilateral", "360° (also true for concave ones)"],
        ["Rectangle", "All angles 90°; diagonals equal and bisect each other"],
        ["Square", "All angles 90°, all sides equal; diagonals equal, bisect at 90° and bisect the angles"],
        ["Parallelogram", "Opposite sides parallel and equal; opposite angles equal; adjacent angles add to 180°; diagonals bisect each other"],
        ["Rhombus", "All sides equal; diagonals bisect each other at 90° and bisect the angles"],
        ["Kite", "AB = BC, CD = DA; diagonal BD is the perpendicular bisector of AC"],
        ["Trapezium", "At least one pair of parallel sides; co-interior angles add to 180°"],
        ["Isosceles trapezium", "Non-parallel sides equal; base angles equal"],
      ] },
    ],
  },
  {
    id: "qd13", category: "Practice Examples", title: "Practice Examples", heading: "Six Types of Questions on Quadrilaterals",
    sub: "Each type has its method and examples from easy to hard; examples 33 to 43.",
    blocks: [
      { t: "p", s: "These are the main types of questions on quadrilaterals, each with its **method** and examples from easy to hard." },
      { t: "h", s: "Type 1: Finding a missing angle" },
      { t: "p", s: "**Method:** the four angles of a quadrilateral add up to 360°." },
      exm(33, "Three angles of a quadrilateral are 85°, 95° and 110°. Find the fourth.", ["85° + 95° + 110° = 290°", "Fourth angle = 360° − 290°"], "70°"),
      exm(34, "The angles of a quadrilateral are x, x + 10°, x + 20° and x + 30°. Find them.", ["4x + 60° = 360°", "x = 75°"], "75°, 85°, 95°, 105°"),
      { t: "h", s: "Type 2: Angles and sides of a parallelogram" },
      { t: "p", s: "**Method:** opposite angles and opposite sides are equal; adjacent angles add up to 180°." },
      exm(35, "One angle of a parallelogram is 65°. Find the others.", ["Opposite angle = 65°", "Adjacent angles = 180° − 65° = 115°"], "65°, 115°, 65°, 115°"),
      exm(36, "The sides of a parallelogram are in the ratio 3 : 2 and its perimeter is 40 cm. Find the sides.", ["2(3k + 2k) = 40", "k = 4"], "12 cm and 8 cm"),
      { t: "h", s: "Type 3: Diagonals of a rhombus" },
      { t: "p", s: "**Method:** the diagonals bisect each other at 90°, so side^{2} = (half of d₁)^{2} + (half of d₂)^{2}." },
      exm(37, "The diagonals of a rhombus are 24 cm and 10 cm. Find its side.", ["Halves: 12 cm and 5 cm", "Side = the square root of (144 + 25) = the square root of 169"], "13 cm"),
      { t: "h", s: "Type 4: Diagonals of a rectangle and a square" },
      { t: "p", s: "**Method:** the diagonals are equal and bisect each other; diagonal of a square = side × √2." },
      exm(38, "The diagonals of a rectangle meet at O with OA = 6.5 cm. Find the diagonals.", ["Each diagonal = 2 × 6.5"], "13 cm"),
      exm(39, "A square has diagonal 8√2 cm. Find its side.", ["Side = [8√2|√2]"], "8 cm"),
      { t: "h", s: "Type 5: Naming a quadrilateral from its properties" },
      { t: "p", s: "**Method:** match the properties of the sides, angles and diagonals with each type." },
      exm(40, "The diagonals of a quadrilateral are equal and bisect each other at 90°. Name it.", ["Equal and bisecting diagonals give a rectangle", "Meeting at 90° makes it a square"], "Square"),
      exm(41, "A quadrilateral has all sides equal but no right angle. Name it.", ["All sides equal gives a rhombus"], "Rhombus (not a square)"),
      { t: "h", s: "Type 6: Angles of polygons" },
      { t: "p", s: "**Method:** angle sum = (n − 2) × 180°; each exterior angle of a regular polygon = [360°|n]." },
      exm(42, "Find each interior angle of a regular hexagon.", ["Angle sum = 4 × 180° = 720°", "Each angle = [720°|6]"], "120°"),
      exm(43, "Each exterior angle of a regular polygon is 30°. How many sides does it have?", ["n = [360°|30°]"], "12 sides"),
    ],
  },
  {
    id: "qd14", category: "Competition Corner", title: "Competition Corner: Useful Results", heading: "Ten Results for Competitive Exams",
    sub: "Polygon angles, diagonals, rhombus and square formulas, the midpoint figure; examples 44 to 55.",
    blocks: [
      { t: "p", s: "These results are often used in competitive exams." },
      { t: "table", head: ["Result", "Statement"], rows: [
        ["1. Angle sum of a polygon", "A polygon with n sides has angle sum (n − 2) × 180°"],
        ["2. Regular polygon", "Each interior angle = (n − 2) × [180°|n]"],
        ["3. Exterior angles", "The exterior angles of any convex polygon add up to 360°"],
        ["4. Diagonals of a polygon", "A polygon with n sides has [n(n − 3)|2] diagonals"],
        ["5. Rhombus side", "side = the square root of ([d₁|2])^{2} + ([d₂|2])^{2}, where d₁ and d₂ are the diagonals"],
        ["6. Rhombus area", "area = d₁ × [d₂|2]"],
        ["7. Square diagonal", "diagonal = side × √2, and area = [diagonal^{2}|2]"],
        ["8. Rectangle diagonal", "diagonal = the square root of (length^{2} + breadth^{2})"],
        ["9. Midpoint figure", "Joining the midpoints of the sides of any quadrilateral gives a parallelogram"],
        ["10. Angle bisectors", "The bisectors of two adjacent angles of a parallelogram meet at 90°"],
      ] },
      { t: "h", s: "Competition worked examples" },
      exm(44, "Find the angle sum of a pentagon, a hexagon and an octagon.", [
        "Given: polygons with 5, 6 and 8 sides. Idea: angle sum of an n-sided polygon = (n − 2) × 180°",
        "Pentagon: (5 − 2) × 180° = 540°",
        "Hexagon: (6 − 2) × 180° = 720°",
        "Octagon: (8 − 2) × 180° = 1080°",
      ], "540°, 720° and 1080°"),
      exm(45, "Each exterior angle of a regular polygon is 24°. How many sides does it have? Find each interior angle.", [
        "Given: exterior angle 24°. Idea: the exterior angles of a polygon add up to 360°",
        "Number of sides = [360°|24°] = 15",
        "Each interior angle = 180° − 24° = 156°",
        "Check: 15 × 24° = 360°",
      ], "15 sides; each interior angle 156°"),
      exm(46, "The angles of a quadrilateral are in the ratio 3 : 5 : 9 : 13. Find them.", [
        "Given: ratio 3 : 5 : 9 : 13. Idea: the angles of a quadrilateral add up to 360°",
        "Let the angles be 3k, 5k, 9k, 13k, so 30k = 360° and k = 12°",
        "Check: 36 + 60 + 108 + 156 = 360",
      ], "36°, 60°, 108°, 156°"),
      exm(47, "Two adjacent angles of a parallelogram are in the ratio 2 : 3. Find all its angles.", [
        "Given: adjacent angles in the ratio 2 : 3. Idea: adjacent angles of a parallelogram add up to 180°",
        "2k + 3k = 180°, so k = 36°, and the adjacent angles are 72° and 108°",
        "Check: 72° + 108° = 180°",
      ], "72°, 108°, 72°, 108°"),
      exm(48, "One angle of a parallelogram is 24° less than twice its adjacent angle. Find the angles.", [
        "Given: one angle = 2 × adjacent angle − 24°. Idea: adjacent angles of a parallelogram add up to 180°",
        "Let the adjacent angle be x, so the other is 2x − 24°. Then x + 2x − 24° = 180°, so 3x = 204° and x = 68°",
        "Check: 2 × 68° − 24° = 112°",
      ], "68°, 112°, 68°, 112°"),
      exm(49, "In parallelogram ABCD, ∠DAB = 75° and ∠DBC = 60°. Find ∠ADB, ∠ABD and ∠CDB.", [
        "Given: ∠DAB = 75°, ∠DBC = 60°. Idea: alternate angles between parallel sides are equal",
        "∠ADB = ∠DBC = 60° (alternate angles, AD ∥ BC)",
        "In △ABD, ∠ABD = 180° − 75° − 60° = 45°",
        "∠CDB = ∠ABD = 45° (alternate angles, AB ∥ DC)",
      ], "∠ADB = 60°, ∠ABD = 45°, ∠CDB = 45°"),
      exm(50, "The diagonals of a rhombus are 16 cm and 12 cm. Find its side, perimeter and area.", [
        "Given: diagonals 16 cm and 12 cm. Idea: the diagonals of a rhombus bisect each other at 90°",
        "Half-diagonals are 8 cm and 6 cm, meeting at 90°. Side = the square root of (8^{2} + 6^{2}) = the square root of 100 = 10 cm",
        "Perimeter = 4 × 10 = 40 cm",
        "Area = 16 × [12|2] = 96 cm^{2}. Check: [1|2] × 16 × 12 = 96",
      ], "Side 10 cm, perimeter 40 cm, area 96 cm^{2}"),
      exm(51, "A rhombus has side 6 cm and one angle 60°. Find its shorter diagonal.", [
        "Given: side 6 cm, angle 60°. Idea: a triangle with two equal sides and a 60° angle is equilateral",
        "The shorter diagonal joins the ends of the two sides around the 60° angle",
        "This makes a triangle with two 6 cm sides and a 60° angle between them, which is equilateral",
      ], "Shorter diagonal = 6 cm"),
      exm(52, "Find the diagonal of a square of side 7 cm, and the side of a square with diagonal 10 cm.", [
        "Given: side 7 cm; diagonal 10 cm. Idea: diagonal of a square = side × √2",
        "Diagonal = 7√2, about 7 × 1.414 = 9.9 cm",
        "Side = [10|√2] = 5√2, about 7.07 cm",
        "Check: area = [10^{2}|2] = 50 cm^{2}, and (5√2)^{2} = 50 cm^{2}",
      ], "Diagonal about 9.9 cm; side about 7.07 cm"),
      exm(53, "In rectangle ABCD, the diagonals meet at O. If OA = 3x + 1 and OB = 2x + 4, find x and the length of each diagonal.", [
        "Given: OA = 3x + 1, OB = 2x + 4. Idea: half-diagonals of a rectangle are equal",
        "Diagonals of a rectangle are equal and bisect each other, so OA = OB. 3x + 1 = 2x + 4, so x = 3",
        "OA = 10, so diagonal AC = 2 × 10 = 20",
        "Check: OB = 2(3) + 4 = 10 = OA",
      ], "x = 3, each diagonal = 20 units"),
      exm(54, "A rectangle is 8 cm long and 6 cm wide. Find the length of each diagonal and the distance from a corner to the point where the diagonals meet.", [
        "Given: 8 cm by 6 cm. Idea: diagonal^{2} = length^{2} + width^{2}, and the diagonals bisect each other",
        "Diagonal = the square root of (8^{2} + 6^{2}) = the square root of 100 = 10 cm",
        "The diagonals bisect each other, so the distance = [10|2] = 5 cm",
        "Check: 6^{2} + 8^{2} = 100 = 10^{2}",
      ], "Diagonal 10 cm; distance 5 cm"),
      exm(55, "In kite ABCD with AB = BC and CD = DA, ∠B = 70° and ∠D = 50°. Find ∠A and ∠C.", [
        "Given: ∠B = 70°, ∠D = 50°. Idea: in a kite, the angles between unequal sides are equal",
        "∠A = ∠C (△ABD ≅ △CBD), so 2∠A = 360° − 70° − 50° = 240°",
        "Check: 120° + 70° + 120° + 50° = 360°",
      ], "∠A = ∠C = 120°"),
    ],
  },
  {
    id: "qd15", category: "Competition Corner", title: "Competition Corner: More Worked Examples", heading: "Harder Problems on Quadrilaterals",
    sub: "Isosceles trapezium, the midpoint figure, counting squares, a square with an equilateral triangle; examples 56 to 66.",
    blocks: [
      exm(56, "An isosceles trapezium has one base angle of 65°. Find all its angles.", [
        "Given: base angle 65°. Idea: base angles of an isosceles trapezium are equal",
        "The other base angle = 65°. Each angle on the other parallel side = 180° − 65° = 115°",
        "Check: 65° + 115° = 180°",
      ], "65°, 65°, 115°, 115°"),
      exm(57, "The diagonals of a quadrilateral are 10 cm and 8 cm. Find the perimeter of the figure formed by joining the midpoints of its sides.", [
        "Given: diagonals 10 cm and 8 cm. Idea: the midpoint figure is a parallelogram with sides half the diagonals",
        "Each side of the midpoint figure is half of the diagonal parallel to it. Two sides are [10|2] = 5 cm and two sides are [8|2] = 4 cm",
        "Perimeter = 5 + 4 + 5 + 4",
      ], "18 cm (the sum of the diagonals)"),
      exm(58, "In parallelogram ABCD, the bisectors of ∠A and ∠B meet at P. Find ∠APB.", [
        "Given: bisectors of ∠A and ∠B. Idea: adjacent angles of a parallelogram add up to 180°",
        "∠A + ∠B = 180°, so ∠PAB + ∠PBA = [180°|2] = 90°",
        "In △APB, ∠APB = 180° − 90°",
      ], "∠APB = 90°"),
      exm(59, "A concave quadrilateral (arrowhead) has three angles of 25°, 30° and 25°. Find its reflex angle and the angle outside it at the same vertex.", [
        "Given: angles 25°, 30°, 25°. Idea: the four angles of any quadrilateral add up to 360°",
        "Reflex angle = 360° − (25° + 30° + 25°) = 280°",
        "Angle outside = 360° − 280° = 80°",
        "Shortcut: the outside angle = the sum of the other three angles. Check: 25 + 30 + 25 = 80",
      ], "Reflex angle 280°; angle outside 80°"),
      exm(60, "How many diagonals does an octagon have?", [
        "Given: octagon (n = 8). Idea: number of diagonals = [n(n − 3)|2]",
        "Number of diagonals = [8 × 5|2] = 8 × [5|2] = 20",
        "Check for a quadrilateral: [4 × 1|2] = 2 diagonals",
      ], "20 diagonals"),
      exm(61, "How many squares of all sizes are there on a 4 × 4 grid of small squares?", [
        "Given: 4 × 4 grid. Idea: count squares of each size separately",
        "1 × 1 squares: 16. 2 × 2 squares: 9. 3 × 3 squares: 4. 4 × 4 squares: 1",
        "Total = 16 + 9 + 4 + 1",
      ], "30 squares"),
      exm(62, "The angles of quadrilateral ABCD, in order, are ∠A = x, ∠B = 2x, ∠C = 3x and ∠D = 4x. Find them and show that ABCD is a trapezium.", [
        "Given: angles x, 2x, 3x, 4x. Idea: angle sum = 360°; co-interior angles adding to 180° show parallel sides",
        "x + 2x + 3x + 4x = 360°, so 10x = 360° and x = 36°. Angles: 36°, 72°, 108°, 144°",
        "∠A + ∠D = 36° + 144° = 180°. These are co-interior angles with transversal AD, so AB ∥ DC",
      ], "36°, 72°, 108°, 144°; ABCD is a trapezium"),
      exm(63, "Each interior angle of a regular polygon is 140°. How many sides does it have?", [
        "Given: interior angle 140°. Idea: exterior angle = 180° − interior angle",
        "Each exterior angle = 180° − 140° = 40°. Exterior angles add up to 360°",
        "Number of sides = [360°|40°] = 9",
        "Check: 9 × 140° = 1260° = 7 × 180°",
      ], "9 sides"),
      exm(64, "The perimeter of a parallelogram is 50 cm and one side is 5 cm longer than the other. Find the sides.", [
        "Given: perimeter 50 cm, sides differ by 5 cm. Idea: opposite sides of a parallelogram are equal",
        "Two adjacent sides add up to [50|2] = 25 cm, so x + (x + 5) = 25 and 2x = 20, so x = 10",
        "Check: 2(10 + 15) = 50",
      ], "10 cm, 15 cm, 10 cm, 15 cm"),
      exm(65, "In rhombus ABCD, ∠ABD = 40°. Find all the angles of the rhombus.", [
        "Given: ∠ABD = 40°. Idea: a diagonal of a rhombus bisects its angles",
        "The diagonal BD bisects ∠B, so ∠B = 2 × 40° = 80°, and ∠D = ∠B = 80° (opposite angles)",
        "∠A = 180° − 80° = 100° (adjacent angles), and ∠C = ∠A = 100°",
        "Check: 100° + 80° = 180°",
      ], "100°, 80°, 100°, 80°"),
      exm(66, "ABCD is a square, and an equilateral triangle ABP is drawn inside it on side AB. Find ∠PDC.", [
        "Given: square ABCD with equilateral △ABP inside. Idea: AP = AD makes △ADP isosceles",
        "AP = AB = AD, so △ADP is isosceles, and ∠DAP = 90° − 60° = 30°",
        "∠ADP = ∠APD = [(180° − 30°)|2] = 75°",
        "∠PDC = 90° − 75°",
      ], "∠PDC = 15°"),
    ],
  },
  {
    id: "qd16", category: "Mind map", title: "Mind Map", heading: "The Whole Chapter on One Page",
    sub: "Parts, rectangle, square, parallelogram, rhombus, kite, trapezium, relations, competition corner.",
    blocks: [{ t: "mindmap" }],
  },
];
