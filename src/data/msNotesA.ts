import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class IX Maths (Ganita Manjari, Part II, Chapter 6), Measuring Space: Perimeter and Area.
// Topics 1 to 6: perimeter of shapes, the number pi, arc length and the 400 m track, problems on perimeter, area of a rectangle,
// parallelogram and triangle, Heron's formula. Taken from the teacher's notes.
// In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

/** a solved example with the number it has in the teacher's notes */
export const exm = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const MS_A: CTopic[] = [
  {
    id: "ms1", category: "Perimeter", title: "Perimeter of a Shape", heading: "The Distance Once Round the Border",
    sub: "Perimeter of a square, an equilateral triangle and a rectangle; the stagger on a race track.",
    blocks: [
      { t: "p", s: "**Perimeter:** the total length around the border of a shape." },
      { t: "p", s: "**For example:** picture a tiny insect walking once round the edge of a shape, without turning back, till it reaches the point where it started. The distance it has walked is the perimeter." },
      { t: "p", s: "**Stagger:** the distance between the starting points of adjacent lanes on a race track." },
      { t: "p", s: "**For example:** in a race, the runners in the outer lanes start ahead because their bends are longer." },
      { t: "table", head: ["Shape", "Perimeter", "Note"], rows: [["Square of side a", "4a", "ratio of perimeter to side is always 4 : 1"], ["Equilateral triangle of side a", "3a", "ratio is always 3 : 1"], ["Rectangle of sides a and b", "2(a + b)", "the square is the case a = b"]] },
      { t: "dia", id: "ms_perim" },
      { t: "key", title: "Remember", s: "Only the outer border is counted. Dotted lines inside a figure are not part of its perimeter." },
    ],
  },
  {
    id: "ms2", category: "Circle", title: "Perimeter of a Circle: the C/D Ratio", heading: "The Fixed Number π",
    sub: "Circumference, the home measurement of π, its history and why it is irrational.",
    blocks: [
      { t: "ul", items: ["**Circumference:** the perimeter of a circle.", "**π (pi):** the fixed ratio of the circumference C of any circle to its diameter D. So π = [C|D].", "**Home measurement:** wrap a thin thread 20 times round a reel of diameter D. If the thread length is L, then [L|20D] gives π, a value between 3.1 and 3.2."] },
      { t: "dia", id: "ms_pi" },
      { t: "p", s: "**History of π:** important steps over four thousand years." },
      { t: "table", head: ["Who and when", "What they found"], rows: [["Mesopotamia, c. 1900 BCE", "The circle is longer than the inscribed hexagon, so π is more than 3; used 3 + [1|8] = 3.125"], ["Archimedes, 250 BCE", "Trapped π between inscribed and outer polygons up to 96 sides: 3[10|71] < π < 3[1|7]"], ["Ptolemy, 150 CE", "π ≈ 3.14167"], ["Zu Chongzhi, 480 CE", "π ≈ [355|113] ≈ 3.1415929, the best value for over 800 years"], ["Āryabhaṭa, 499 CE", "π = [62832|20000] = 3.1416, called āsanna (approximate)"], ["Brahmagupta, 628 CE", "√10 ≈ 3.1622, chosen for ease of calculation"], ["Mādhava of Saṅgamagrāma", "First exact formula, an infinite series: π = 4(1 − [1|3] + [1|5] − [1|7] + ...); π to 11 decimal places"], ["Later", "Nīlakaṇṭha (c. 1500), Machin (1706), Ramanujan (1914), Chudnovsky brothers (1988); the symbol π by William Jones (1706), made popular by Euler"]] },
      { t: "key", title: "Q1. The two hexagons show 3 < π < 2√3", s: "Inscribed hexagon: six sides of length 1 (equilateral triangles), perimeter 6, which is less than the circumference 2π, so π > 3. Outer hexagon: each side is [2|√3] (by the Baudhāyana-Pythagoras theorem), perimeter = 4√3, which is more than 2π, so π < 2√3 ≈ 3.46." },
      { t: "dia", id: "ms_hex" },
      { t: "ul", items: ["**π is irrational:** it cannot be written as [a|b] with integers a and b (b not 0). Lambert proved this in 1761.", "No fraction equals π: [22|7] and [355|113] are only close to it.", "Its digits never end and show no repeating pattern: 3.141592...", "Memory aid: the line \"How I wish I could recollect pi\" gives 3.141592 by the number of letters in each word.", "Pi Day is 14 March (3.14); Pi Approximation Day is 22 July ([22|7])."] },
      { t: "p", s: "**Basic circle results:** circumference = πd = 2πr. A semicircle (half-turn symmetry) has an arc of 2πr × [1|2] = πr. A quarter circle (quarter-turn symmetry) has an arc of 2πr × [1|4] = [πr|2]." },
    ],
  },
  {
    id: "ms3", category: "Arc", title: "Length of an Arc", heading: "A Part of the Circumference",
    sub: "Arc length formula, the 400 m athletics track and the stagger (questions 2 and 3).",
    blocks: [
      { t: "ul", items: ["**Arc length:** an arc that subtends θ° at the centre has length l = 2πr × [θ|360].", "**Sector:** the region bounded by an arc and the two radii to its ends.", "**Segment:** the region bounded by an arc and its chord."] },
      { t: "dia", id: "ms_arc" },
      { t: "p", s: "**A 400 m athletics track:** two straights of 84.39 m each and two semicircular bends. The distance run in the first lane (0.3 m from the inner border) uses radius 36.8 m." },
      { t: "ul", items: ["Two straights: 2 × 84.39 = 168.78 m.", "Two semicircles of radius 36.8 m make one circle: 2 × 3.1416 × 36.8 = 231.22 m.", "Total = 168.78 + 231.22 = 400 m."] },
      { t: "dia", id: "ms_track" },
      { t: "key", title: "Q2. Stagger between lanes", s: "The difference in radius between lanes 1 and 2 is the lane width 1.22 m. The extra length for one lap (two bends make one full circle) is 2π × 1.22 ≈ 7.67 m; for one bend it is π × 1.22 ≈ 3.83 m. The radius grows by 1.22 m again, so the same stagger is needed between every pair of adjacent lanes." },
      { t: "key", title: "Q3. A 200 m track", s: "The stagger per bend is π × (lane width). It does not depend on the size of the bend. On a 200 m track the same race runs through more bends, so the total stagger is larger, not smaller (a 400 m race has 4 bends, about 15.33 m)." },
    ],
  },
  {
    id: "ms4", category: "Problems", title: "Problems on Perimeter", heading: "Circles Through Each Other's Centres and Semicircle Paths",
    sub: "Examples 1 and 2 and the main results of Exercise Set 6.1.",
    blocks: [
      exm(1, "Two circles of radius r pass through each other's centres A and B. Find the perimeter of the outer boundary.", ["AB = AC = BC = r, so triangle ABC is equilateral and angle CAB = 60°", "Angle CAD = 120°, so the inner arc of each circle is [1|3] of it", "Each outer arc is [2|3] of a circle of circumference 2πr", "Outer boundary = 2 × [2|3] × 2πr"], "[8πr|3]"),
      exm(2, "Path a is a semicircle on PQ; path b + c + d is made of three semicircles whose diameters fill PQ. Which path is longer?", ["Lengths: πa and π(b + c + d), using radii", "PQ = 2a = 2b + 2c + 2d, so a = b + c + d"], "The two paths are equal"),
      { t: "dia", id: "ms_semi" },
      { t: "ul", items: ["**Exercise Set 6.1** uses π = [22|7] unless stated otherwise.", "Circle of perimeter 44 cm: 2 × [22|7] × r = 44, so r = 7 cm.", "Arc for r = 3.5 cm and 60°: 2 × [22|7] × 3.5 × [60|360] ≈ 3.67 cm. For r = 6.3 m and 120°: 13.2 m.", "Sector of radius 14 cm and angle 75°: arc ≈ 18.33 cm, perimeter = 18.33 + 14 + 14 = 46.33 cm.", "Car tyre of diameter 56 cm: one revolution is [22|7] × 56 = 176 cm; in 10 km it turns 1 000 000 ÷ 176 ≈ 5682 times.", "**Ratio of perimeters of two circles equals the ratio of their radii:** 2πr₁ : 2πr₂ = r₁ : r₂, so a ratio 5 : 4 gives radii in the ratio 5 : 4."] },
      { t: "note", title: "Composite shapes", s: "Add only the outer boundary pieces. A semicircle on a side of a square adds an arc πr and removes nothing from the perimeter count of the inner side, because the inner side is not on the boundary." },
    ],
  },
  {
    id: "ms5", category: "Area", title: "Area of a Rectangle, Parallelogram and Triangle", heading: "Base Times Height",
    sub: "Area as unit squares, rectangle, parallelogram, triangle and the median (questions 12 to 14).",
    blocks: [
      { t: "ul", items: ["**Area:** the amount of space occupied by a flat region, measured in unit squares (1 unit × 1 unit = 1 square unit).", "**Rectangle** a × b: area ab; a square of side a has area a^{2}.", "**Parallelogram:** base × height = bh. Cut a right triangle from one end and fix it at the other to get a rectangle. A thin parallelogram can be sheared step by step into a less slanted one of the same area.", "**Triangle:** two copies fit together into a parallelogram, so area = [1|2]bh."] },
      { t: "dia", id: "ms_areas" },
      { t: "key", title: "Q12. Can the sides alone fix a parallelogram's area?", s: "No. Keeping the sides fixed and changing the angle between them changes the height. So the area changes; the sides alone do not fix it." },
      { t: "p", s: "**Median:** the segment joining a vertex of a triangle to the midpoint of the opposite side. **Theorem:** a median divides a triangle into two triangles of equal area, since BD = DC and both have the same height h." },
      { t: "dia", id: "ms_median" },
      { t: "key", title: "Q13. Rectangles of perimeter 40", s: "There are infinitely many: sides a and 20 − a for any 0 < a < 20. The largest area is the square 10 × 10 = 100 square units. There is no smallest: the area a(20 − a) gets as close to 0 as desired but never reaches it." },
      { t: "key", title: "Q14. Equal-area polygons", s: "Any two polygons of equal area can be cut into pieces that rearrange from one to the other (for example a square and a rectangle, or two triangles)." },
    ],
  },
  {
    id: "ms6", category: "Heron", title: "Heron's Formula", heading: "Area from the Three Sides",
    sub: "Semi-perimeter, the formula and examples 3 to 5.",
    blocks: [
      { t: "key", title: "Heron's formula", s: "For a triangle with sides a, b, c and semi-perimeter s = [a + b + c|2], Area = √(s(s − a)(s − b)(s − c))." },
      exm(3, "Check Heron's formula for an equilateral triangle of side a.", ["s = [3a|2]", "Area = √([3a|2] × [a|2] × [a|2] × [a|2]) = [√3|4]a^{2}", "Using height [√3|2]a gives [1|2] × a × [√3|2]a, the same"], "[√3|4]a^{2}"),
      exm(4, "Check it for an isosceles triangle with equal sides a and base 2b.", ["s = a + b", "Area = √((a + b) × b × b × (a − b)) = b√(a^{2} − b^{2})", "Height √(a^{2} − b^{2}) gives [1|2] × 2b × √(a^{2} − b^{2}), the same"], "b√(a^{2} − b^{2})"),
      exm(5, "Find the area of the 3-4-5 triangle.", ["s = 6", "Area = √(6 × 3 × 2 × 1) = √36 = 6", "Right angle (3^{2} + 4^{2} = 5^{2}): [1|2] × 3 × 4 = 6, the same"], "6 square units"),
      { t: "ul", items: ["Two more formulas using circles (R = circumradius, r = inradius): Area = [abc|4R] and Area = rs.", "A triangle with sides 8 cm and 11 cm and perimeter 32 cm has third side 13 cm and s = 16: Area = √(16 × 8 × 5 × 3) = √1920 = 8√30 ≈ 43.82 cm².", "Sides in the ratio 3 : 5 : 7 and perimeter 300 m: sides 60, 100, 140 m, s = 150, Area = √(150 × 90 × 50 × 10) = 1500√3 ≈ 2598 m²."] },
    ],
  },
];
