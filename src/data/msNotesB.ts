import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./msNotesA";

// Class IX Maths, Measuring Space: Perimeter and Area. Topics 7 to 14: Brahmagupta's formula, squaring a rectangle, equal-area reasoning,
// area of a circle, sector and segment, Important Facts, Practice (examples 6 to 11), Competition Corner (examples 12 to 17) and the mind map.

export const MS_B: CTopic[] = [
  {
    id: "ms7", category: "Brahmagupta", title: "Brahmagupta's Formula", heading: "Area of a Cyclic 4-gon",
    sub: "Cyclic quadrilateral, the formula, its checks and how it generalises Heron's formula.",
    blocks: [
      { t: "ul", items: ["**Cyclic 4-gon:** a quadrilateral whose four vertices lie on one circle.", "The sides alone do not fix the area of a 4-gon: rhombuses of side 3 can have area 9, 8.01 or 5.41. A cyclic 4-gon is different, because its sides do fix its area."] },
      { t: "key", title: "Brahmagupta's formula (628 CE)", s: "For a cyclic 4-gon with sides a, b, c, d and s = [a + b + c + d|2], Area = √((s − a)(s − b)(s − c)(s − d))." },
      { t: "ul", items: ["**Rectangle** a × b: s = a + b and Area = √(b × a × b × a) = ab. It checks.", "**Isosceles trapezium** (parallel sides 2a and 2b, legs c): Area = (a + b)√(c^{2} − (b − a)^{2}), which matches [1|2] × (sum of parallel sides) × height.", "**Putting d = 0** turns the 4-gon into a triangle and gives Heron's formula. Brahmagupta's formula is the generalisation of Heron's formula.", "**Particular case:** a result got from a general one by adding a condition. The square is a particular case of the rectangle, and (a + b)^{2} is the case c = 0 of (a + b + c)^{2}."] },
      { t: "dia", id: "ms_cyclic" },
    ],
  },
  {
    id: "ms8", category: "Squaring", title: "Squaring a Rectangle (Baudhāyana)", heading: "A Square of the Same Area",
    sub: "Squaring a shape, the four steps and why they work; squaring a triangle (question 15).",
    blocks: [
      { t: "p", s: "**Squaring a shape:** constructing a square equal in area to the shape. Steps for a rectangle ABCD with AD = a and AB = b (a > b):" },
      { t: "ol", items: ["Mark E on AD with AE = AB, and let F be the midpoint of ED. Then AF = [a + b|2].", "Draw the square AFGH with H on AB produced.", "With centre H and radius HG, draw an arc cutting BC at K.", "Through K draw a line parallel to AH meeting GH at P. The square on HP has area ab."] },
      { t: "dia", id: "ms_squaring" },
      { t: "key", title: "Why it works", s: "HK = HG = [a + b|2] and BH = [a − b|2]. By the Baudhāyana-Pythagoras theorem HP^{2} = HK^{2} − BH^{2} = ([a + b|2])^{2} − ([a − b|2])^{2} = ab." },
      { t: "key", title: "Q15. Squaring a triangle", s: "First make a rectangle of equal area: base equal to the triangle's base and height equal to half its height. Then square this rectangle by Baudhāyana's method." },
    ],
  },
  {
    id: "ms9", category: "Equal areas", title: "Reasoning with Equal Areas", heading: "Common Base, Equal Heights",
    sub: "Main results of Exercise Set 6.2.",
    blocks: [
      { t: "ul", items: ["**Common base and equal height:** two triangles on the same base between the same parallel lines have equal areas.", "Rectangle ABCD with DC = 10 cm and BC = 8 cm, E on BC: triangle ADE has base AD = 8 cm and height 10 cm, so area = [1|2] × 8 × 10 = 40 cm² (half the rectangle).", "Trapezium with parallel sides 40 cm and 20 cm and equal legs 26 cm: each overhang is [40 − 20|2] = 10 cm and height = √(26^{2} − 10^{2}) = 24 cm, so area = [1|2] × 60 × 24 = 720 cm².", "Rhombus with one diagonal twice the other and area 128 cm²: [1|2] × d × 2d = 128, so d^{2} = 128 and d = 8√2 ≈ 11.31 cm.", "Parallelogram ABCD with P and Q on AB: area (PCD) : area (QCD) = 1 : 1, since both have base CD and the same height.", "O on diagonal PR of parallelogram PQRS: area (PSO) = area (PQO), because PR is a median of triangle PQS.", "**Midpoint 4-gon:** joining the midpoints of the sides of a 4-gon gives a parallelogram with half its area.", "D the midpoint of BC and P any point on median AD: area (ABP) = area (ACP).", "P inside square ABCD: area (PAB + PCD) : area (PBC + PDA) = 1 : 1, since each pair is half the square.", "D the midpoint of AB, CQ parallel to PD: area (BPQ) = [1|2] area (ABC)."] },
      { t: "dia", id: "ms_eqarea" },
      { t: "note", title: "Scale idea", s: "For a fixed shape the ratio (perimeter)^{2} : area stays the same at every size: 16 : 1 for squares and 36 : √3 for equilateral triangles." },
    ],
  },
  {
    id: "ms10", category: "Circle area", title: "Area of a Circle", heading: "Sectors and Segments",
    sub: "History of the area of a circle, πr², sector, segment and the results of Exercise Set 6.3.",
    blocks: [
      { t: "ul", items: ["**Egyptians (1500 BCE) and the Baudhāyana Śulbasūtra (800 BCE):** A ≈ ([8|9]d)^{2}.", "**Archimedes (250 BCE):** A = [1|2] × circumference × radius = πr², using regular polygons (area = [1|2] × perimeter × inradius).", "**Nīlakaṇṭha Somayājī (c. 1500):** cut the circle into thin slices and rearrange them.", "The slices form a near-parallelogram of base πr and height r, so Area of circle = πr × r = πr^{2}."] },
      { t: "dia", id: "ms_slices" },
      { t: "key", title: "Sector and segment", s: "Area of sector = πr^{2} × [θ|360]. Segment area = sector area − area of the triangle formed by the chord and the two radii." },
      { t: "dia", id: "ms_sector" },
      { t: "ul", items: ["Sector of radius 7 cm and angle 60°: [22|7] × 49 × [1|6] ≈ 25.67 cm².", "Quadrant of a circle of circumference 44 cm: r = 7 cm, area = [1|4] × [22|7] × 49 = 38.5 cm².", "Minute hand of 7 cm for 10 minutes (60°): about 25.67 cm².", "Chord of a circle of radius 10 cm subtending 90° (π = 3.14): minor sector 78.5 cm², major sector 235.5 cm².", "Chord of radius 15 cm subtending 60°: sector 117.75 cm², equilateral triangle [√3|4] × 225 = 97.3125 cm², minor segment 20.44 cm², major segment 706.5 − 20.4375 = 686.06 cm².", "Two wipers of 28 cm each sweeping 120°: one wiper [1|3] × [22|7] × 784, two wipers about 1642.67 cm².", "Minor segment for a 60° chord in a circle of radius r: r^{2}([π|6] − [√3|4]).", "Inscribed shapes as fractions of the circle: equilateral triangle [3√3|4π] ≈ 0.413, square [2|π] ≈ 0.637, regular hexagon [3√3|2π] ≈ 0.827."] },
    ],
  },
  {
    id: "ms11", category: "Facts", title: "Important Facts", heading: "Facts and Formulas at a Glance",
    sub: "The facts that come from the questions of the chapter.",
    blocks: [
      { t: "ul", items: ["The ratio of perimeters of two circles equals the ratio of their radii.", "The stagger depends only on lane width and the number of bends, not on the track size.", "Equal bases and equal heights give equal triangle areas; a median halves the area.", "Among rectangles of fixed perimeter the square has the largest area.", "Rectangles with the same area and perimeter are congruent.", "Scaling lengths by k multiplies area by k^{2}.", "Circles fitted in a row cover [π|4] of their rectangle.", "A triangle is the case d = 0 of a cyclic 4-gon (Heron from Brahmagupta)."] },
      { t: "table", head: ["Formula", "Result"], rows: [["Circumference", "2πr = πd"], ["Arc length", "2πr × [θ|360]"], ["Area of a circle", "πr^{2}"], ["Area of a sector", "πr^{2} × [θ|360]"], ["Triangle", "[1|2] × base × height"], ["Heron", "√(s(s − a)(s − b)(s − c))"], ["Brahmagupta (cyclic 4-gon)", "√((s − a)(s − b)(s − c)(s − d))"], ["Trapezium", "[1|2](a + b)h"], ["Rhombus or kite", "[1|2]d₁d₂"]] },
      { t: "dia", id: "ms_formulas" },
    ],
  },
  {
    id: "ms12", category: "Practice", title: "Practice Examples", heading: "Six Types of Questions",
    sub: "Examples 6 to 11 with the method for each type.",
    blocks: [
      { t: "p", s: "**Type 1, circumference and arc length.** Method: use 2πr for the full circle, and multiply by [θ|360] for an arc." },
      exm(6, "Find the perimeter of a sector of radius 21 cm and angle 120°.", ["Arc = 2 × [22|7] × 21 × [1|3] = 44 cm", "Perimeter = arc + two radii = 44 + 42"], "86 cm"),
      { t: "p", s: "**Type 2, composite perimeters.** Method: add only the outer boundary pieces; dotted inner lines are not counted." },
      exm(7, "A square of side 14 cm has a semicircle on each side, outward. Find the perimeter.", ["4 semicircles of radius 7 cm", "4 × π × 7 = 4 × [22|7] × 7"], "88 cm"),
      { t: "p", s: "**Type 3, Heron's formula.** Method: find s first, then the four factors, then the square root." },
      exm(8, "Find the area of a triangle with sides 13, 14, 15 cm.", ["s = [13 + 14 + 15|2] = 21", "Area = √(21 × 8 × 7 × 6) = √7056"], "84 cm²"),
      { t: "p", s: "**Type 4, sector and segment areas.** Method: segment = sector − triangle." },
      exm(9, "Find the minor segment for a 90° chord in a circle of radius 14 cm.", ["Sector = [1|4] × [22|7] × 196 = 154", "Triangle = [1|2] × 14 × 14 = 98", "Segment = 154 − 98"], "56 cm²"),
      { t: "p", s: "**Type 5, revolutions of a wheel.** Method: revolutions = [distance|circumference] (in the same unit)." },
      exm(10, "How many turns does a wheel of radius 35 cm make in 1.1 km?", ["Circumference = 2 × [22|7] × 35 = 220 cm", "1.1 km = 110 000 cm", "Turns = [110000|220]"], "500 turns"),
      { t: "p", s: "**Type 6, equal-area reasoning.** Method: look for a common base and equal heights (parallel lines or medians)." },
      exm(11, "In parallelogram ABCD, P is any point on CD. Compare area (APB) with the parallelogram.", ["Triangle APB and the parallelogram have the same base AB", "They have the same height, the distance between AB and CD", "A triangle is half of a parallelogram of the same base and height"], "area (APB) = [1|2] area (ABCD)"),
    ],
  },
  {
    id: "ms13", category: "Competition", title: "Competition Corner", heading: "Quick Results for Exam-Style Problems",
    sub: "Useful results and examples 12 to 17.",
    blocks: [
      { t: "ul", items: ["Equilateral triangle of side a: area [√3|4]a^{2}, height [√3|2]a.", "Distance covered in one revolution = circumference. A minute hand turns 6° per minute.", "If the radius grows k times, the circumference grows k times and the area grows k^{2} times.", "Ring between circles of radii R and r: π(R + r)(R − r)."] },
      exm(12, "The radius of a circle increases by 10%. Find the percentage increase in area.", ["r becomes 1.1r", "Area is proportional to r^{2}, so it becomes (1.1)^{2} = 1.21 times", "Check: r = 10 gives 100π and then 121π"], "21% increase"),
      exm(13, "A wire bent into a square of area 121 cm² is rebent into a circle. Find the area of the circle.", ["Side 11 cm, so the wire is 44 cm", "2πr = 44 gives r = 7", "Area = [22|7] × 49", "Check: 2 × [22|7] × 7 = 44"], "154 cm²"),
      exm(14, "Find the area of a ring between circles of radii 10 cm and 4 cm (π = 3.14).", ["R = 10, r = 4", "π(R + r)(R − r) = 3.14 × 14 × 6", "Check: 314 − 50.24 = 263.76"], "263.76 cm²"),
      exm(15, "An equilateral triangle has perimeter 36 cm. Find its area.", ["Side 12 cm", "Area = [√3|4] × 144 = 36√3", "Check by Heron: √(18 × 6 × 6 × 6) = 36√3"], "36√3 ≈ 62.35 cm²"),
      exm(16, "A cyclic 4-gon has sides 5, 5, 12, 12. Find its area.", ["s = 17", "Brahmagupta: √(12 × 12 × 5 × 5) = 60", "Check: two right triangles 5-12-13 give 2 × 30 = 60"], "60 square units"),
      exm(17, "How far does the tip of a 14 cm minute hand move in 15 minutes?", ["15 minutes = 90°", "Arc = 2πr × [1|4] = 2 × [22|7] × 14 × [1|4]", "Check: full turn 88 cm, quarter 22 cm"], "22 cm"),
    ],
  },
  {
    id: "ms14", category: "Mind map", title: "Mind Map", heading: "Measuring Space at a Glance",
    sub: "How perimeter, π, arcs, areas, Heron and Brahmagupta connect.",
    blocks: [{ t: "mindmap" }],
  },
];
