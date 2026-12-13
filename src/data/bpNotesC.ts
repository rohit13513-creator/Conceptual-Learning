import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./bpNotesA";

// Class VIII Maths, The Baudhāyana-Pythagoras Theorem. Topics 18 to 26: Practice Examples, then the Competition Corner (square root spiral, triple formulas, acute and
// obtuse tests, area results, distances and box diagonals, classic puzzles and practice). A step beyond the textbook. Same writing rules.

export const BP_C: CTopic[] = [
  {
    id: "rprac", category: "Practice Examples", title: "Practice Examples", heading: "Six Types of Questions on the Theorem",
    sub: "Each type has its method and examples from easy to hard.",
    blocks: [
      { t: "p", s: "These are the main types of questions on the Baudhāyana-Pythagoras theorem, each with its **method** and examples from easy to hard." },
      { t: "h", s: "Type 1: Finding the hypotenuse" },
      { t: "note", title: "Method", s: "c = √(a^{2} + b^{2})." },
      ex("The legs of a right triangle are 9 cm and 12 cm. Find the hypotenuse.", ["c^{2} = 81 + 144 = 225"], "c = 15 cm"),
      ex("The legs are 8 cm and 15 cm. Find the hypotenuse.", ["c^{2} = 64 + 225 = 289"], "c = 17 cm"),
      { t: "h", s: "Type 2: Finding a leg" },
      { t: "note", title: "Method", s: "a = √(c^{2} − b^{2})." },
      ex("The hypotenuse is 25 cm and one leg is 7 cm. Find the other leg.", ["a^{2} = 625 − 49 = 576"], "a = 24 cm"),
      ex("The hypotenuse is 13 cm and one leg is 5 cm. Find the other leg.", ["a^{2} = 169 − 25 = 144"], "a = 12 cm"),
      { t: "h", s: "Type 3: Is it a right triangle?" },
      { t: "note", title: "Method", s: "Check whether (largest side)^{2} equals the sum of the squares of the other two sides." },
      ex("Do 7, 24, 25 form a right triangle?", ["7^{2} + 24^{2} = 49 + 576 = 625", "25^{2} = 625"], "Yes"),
      ex("Do 6, 9, 11 form a right triangle?", ["6^{2} + 9^{2} = 36 + 81 = 117", "11^{2} = 121"], "No"),
      { t: "h", s: "Type 4: Doubling and halving a square" },
      { t: "note", title: "Method", s: "The doubled square has side a√2; the halved square has side [a|√2]." },
      ex("A square has side 5 cm. Find the side of the square with double the area, and of the square with half the area.", ["Double: 5√2 ≈ 7.07 cm", "Half: [5|√2] ≈ 3.54 cm"], "7.07 cm and 3.54 cm"),
      { t: "h", s: "Type 5: Making triples" },
      { t: "note", title: "Method", s: "An odd m gives (m, [m^{2} − 1|2], [m^{2} + 1|2]); multiplying a triple by k gives another triple." },
      ex("Make a triple starting with 9.", ["[81 − 1|2] = 40 and [81 + 1|2] = 41", "Check: 81 + 1600 = 1681 = 41^{2}"], "(9, 40, 41)"),
      ex("Make a triple from (5, 12, 13) with smallest number 10.", ["Multiply by 2"], "(10, 24, 26)"),
      { t: "h", s: "Type 6: Real-life problems" },
      { t: "note", title: "Method", s: "Draw the right triangle, mark the known sides, then use the theorem." },
      ex("A 13 m ladder leans on a wall with its foot 5 m from the wall. How high does it reach?", ["h^{2} = 169 − 25 = 144"], "h = 12 m"),
    ],
  },
  {
    id: "rcomp", category: "Competition Corner", title: "Useful Results and Worked Examples", heading: "Competition Corner: Results Often Used in Exams",
    sub: "Five results, then ten worked examples, each with a check.",
    blocks: [
      { t: "ol", items: [
        "**Diagonal of a rectangle** l × b = √(l^{2} + b^{2}); diagonal of a square of side a = a√2.",
        "**Height of an equilateral triangle** of side a = [a√3|2].",
        "**Rhombus:** side^{2} = ([d_{1}|2])^{2} + ([d_{2}|2])^{2}.",
        "**Common triples:** (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29) and their multiples.",
        "**Right angle test:** if c^{2} = a^{2} + b^{2}, the angle opposite c is 90°.",
      ] },
      ex("Find the diagonal of a rectangle 15 cm × 8 cm.", ["Idea: diagonal = √(l^{2} + b^{2})", "√(225 + 64) = √289", "Check: (8, 15, 17) is a known triple"], "17 cm"),
      ex("An isosceles right triangle has hypotenuse 10 cm. Find each equal side and the area.", ["Idea: c = a√2", "a = [10|√2] = 5√2 ≈ 7.07 cm", "Area = [1|2] × a × a = 25 cm^{2}", "Check: 50 + 50 = 100 = 10^{2}"], "each equal side 5√2 cm (about 7.07 cm), area 25 cm^{2}"),
      ex("A 25 m ladder reaches a window 24 m high. Its foot is then moved 8 m further from the wall. How far down does the top slide?", ["The ladder, the wall and the ground make a right triangle", "First foot distance = √(625 − 576) = 7 m; new distance = 15 m", "New height = √(625 − 225) = 20 m", "Check: 15^{2} + 20^{2} = 625"], "the top slides 4 m"),
      ex("The diagonals of a rhombus are 30 cm and 16 cm. Find its side.", ["The diagonals bisect each other at 90°", "Side = √(15^{2} + 8^{2}) = √289", "Check: 225 + 64 = 289"], "17 cm"),
      ex("Two poles 6 m and 11 m high stand 12 m apart. Find the distance between their tops.", ["Height difference 5 m, gap 12 m: the tops form a right triangle with legs 12 and 5", "√(144 + 25) = √169", "Check: (5, 12, 13) is a known triple"], "13 m"),
      ex("Is the triangle with sides 20 cm, 21 cm and 29 cm right-angled? If so, which angle is 90°?", ["Right angle test", "20^{2} + 21^{2} = 400 + 441 = 841 = 29^{2}"], "Yes; the angle opposite the 29 cm side is 90°"),
      ex("Find a primitive triple whose smallest number is 11.", ["m = 11 (odd)", "[121 − 1|2] = 60 and [121 + 1|2] = 61", "Check: 121 + 3600 = 3721 = 61^{2}"], "(11, 60, 61)"),
      ex("A lotus stem stands 1 unit above the water. When bent by the wind, its tip touches the water 3 units away. Find the depth of the water.", ["Depth d, stem d + 1, and 3 form a right triangle", "(d + 1)^{2} = d^{2} + 9, so 2d + 1 = 9", "Check: 4^{2} + 3^{2} = 25 = 5^{2}"], "depth 4 units (stem 5 units)"),
      ex("The diagonal of a square is 12√2 cm. Find its side and area.", ["Idea: diagonal = side × √2", "Side = 12 cm", "Check: 144 + 144 = 288"], "side 12 cm, area 144 cm^{2}"),
      ex("Find the height of an equilateral triangle of side 10 cm.", ["The height cuts the base into two halves of 5 cm", "h = √(100 − 25) = √75 = 5√3 ≈ 8.66 cm", "Check: 75 + 25 = 100"], "5√3 cm, about 8.66 cm"),
    ],
  },
  {
    id: "q1", category: "Competition Corner", title: "The Square Root Spiral", heading: "Competition Corner: Drawing √2, √3, √4 and More",
    sub: "Right triangles one after another.",
    blocks: [
      { t: "note", title: "Competition Corner", s: "These ideas go a step beyond the textbook. They are favourites in Olympiads and scholarship tests. First be sure of the textbook topics, then try these." },
      { t: "dia", id: "bp_spiral" },
      { t: "ol", items: [
        "Start with a right triangle whose two shorter sides are 1 and 1. Its hypotenuse is √2.",
        "On that hypotenuse draw a new right triangle with the other side 1. Its hypotenuse is √(2 + 1) = **√3**.",
        "Repeat: the hypotenuses are **√4 = 2, √5, √6, √7, √8, ...**",
      ] },
      { t: "key", title: "Rule", s: "The hypotenuse of the k-th triangle of the spiral is **√(k + 1)**." },
      ex("How many triangles of the spiral are needed to get a hypotenuse of length 5?", ["√(k + 1) = 5, so k + 1 = 25"], "24 triangles"),
      ex("Show how to get √10 with one right triangle.", ["10 = 9 + 1 = 3^{2} + 1^{2}", "Take shorter sides 3 and 1."], "The hypotenuse is √10"),
    ],
  },
  {
    id: "q2", category: "Competition Corner", title: "A Formula for All Primitive Triples", heading: "Competition Corner: Euclid's Formula",
    sub: "Two numbers give a whole triple.",
    blocks: [
      { t: "eq", lines: ["a = m^{2} − n^{2},  b = 2mn,  c = m^{2} + n^{2}   (m greater than n)"] },
      { t: "p", s: "Check: (m^{2} − n^{2})^{2} + (2mn)^{2} = (m^{2} + n^{2})^{2}. The triple is **primitive** when m and n have no common factor and **one of them is even and the other odd**." },
      { t: "table", head: ["m", "n", "Triple"], rows: [["2", "1", "(3, 4, 5)"], ["3", "2", "(5, 12, 13)"], ["4", "1", "(15, 8, 17)"], ["4", "3", "(7, 24, 25)"], ["5", "2", "(21, 20, 29)"], ["6", "1", "(35, 12, 37)"]] },
      { t: "key", title: "Nice facts about every triple", s: "In every Baudhāyana triple at least one of the **shorter sides is divisible by 3**, at least one is divisible by **4**, and at least one of the **three sides is divisible by 5**. So the product a × b × c is always divisible by **60**." },
      ex("Use m = 5, n = 4 to find a triple.", ["a = 25 − 16 = 9", "b = 2 × 5 × 4 = 40", "c = 25 + 16 = 41"], "(9, 40, 41)"),
      ex("One leg of a primitive triple is 20. Find a triple with m = 5 and n = 2.", ["b = 2 × 5 × 2 = 20", "a = 25 − 4 = 21 and c = 25 + 4 = 29"], "(20, 21, 29)"),
    ],
  },
  {
    id: "q3", category: "Competition Corner", title: "Acute, Right or Obtuse?", heading: "Competition Corner: Reading a Triangle from Its Sides",
    sub: "Compare the square of the longest side.",
    blocks: [
      { t: "table", head: ["If c is the longest side and", "the triangle is"], rows: [["c^{2} = a^{2} + b^{2}", "**right** angled"], ["c^{2} is more than a^{2} + b^{2}", "**obtuse** angled"], ["c^{2} is less than a^{2} + b^{2}", "**acute** angled"]] },
      ex("Classify the triangles with sides (i) 5, 6, 9 (ii) 6, 7, 8 (iii) 9, 12, 15.", ["(i) 81 and 25 + 36 = 61: obtuse", "(ii) 64 and 36 + 49 = 85: acute", "(iii) 225 and 81 + 144 = 225: right"], "obtuse, acute, right"),
      ex("For which whole numbers x is the triangle with sides 3, 4, x obtuse with x the longest side?", ["x^{2} more than 25 means x is at least 6.", "A triangle needs x less than 3 + 4 = 7."], "x = 6"),
    ],
  },
  {
    id: "q4", category: "Competition Corner", title: "Area Results Worth Knowing", heading: "Competition Corner: Shortcuts for Areas",
    sub: "Equilateral triangles, altitudes and circles.",
    blocks: [
      { t: "table", head: ["Result", "Formula"], rows: [
        ["Height of an equilateral triangle of side a", "[√3|2] a"], ["Area of an equilateral triangle", "[√3|4] a^{2}"], ["Altitude to the hypotenuse", "h = [ab|c]"], ["Median to the hypotenuse", "[c|2]"], ["Radius of the circle inside a right triangle", "r = [a + b − c|2]"],
        ["Semicircles on the sides", "area on c = sum of the areas on a and b"],
      ] },
      ex("Find the area of an equilateral triangle of side 10.", ["[√3|4] × 100 = 25√3"], "25√3 ≈ 43.30"),
      ex("The legs of a right triangle are 6 and 8. Find the altitude to the hypotenuse.", ["c = 10", "h = [6 × 8|10] = 4.8"], "4.8"),
      ex("Find the radius of the circle that touches the three sides of a 5, 12, 13 triangle.", ["r = [5 + 12 − 13|2] = 2"], "2"),
    ],
  },
  {
    id: "q5", category: "Competition Corner", title: "Distances and the Diagonal of a Box", heading: "Competition Corner: From a Flat Figure to a Solid",
    sub: "The distance formula and 3-D diagonals.",
    blocks: [
      { t: "eq", lines: ["Distance between (x1, y1) and (x2, y2) = √((x2 − x1)^{2} + (y2 − y1)^{2})", "Diagonal of a box: d = √(l^{2} + b^{2} + h^{2})", "Diagonal of a cube of side a: a√3"] },
      { t: "dia", id: "bp_cuboid" },
      ex("Find the distance between (−2, 3) and (4, −5).", ["Differences: 6 and 8", "d = √(36 + 64)"], "10"),
      ex("What is the longest rod that fits in a box 3 m by 4 m by 12 m?", ["d^{2} = 9 + 16 + 144 = 169"], "13 m"),
      ex("The diagonal of a cube is 6√3. Find its volume.", ["a√3 = 6√3, so a = 6", "Volume = 6 × 6 × 6"], "216 cubic units"),
    ],
  },
  {
    id: "q6", category: "Competition Corner", title: "Classic Puzzles", heading: "Competition Corner: Trees, Ladders and Ants",
    sub: "Popular problems with a twist.",
    blocks: [
      ex("A 15 m tree breaks, and its top touches the ground 9 m from its foot, still joined to the trunk. At what height did it break?", ["Let the standing part be x; the broken part is 15 − x.", "x^{2} + 81 = (15 − x)^{2} = 225 − 30x + x^{2}", "30x = 144"], "4.8 m"),
      ex("A 25 m ladder has its foot 7 m from a wall. The top slides down 4 m. How far does the foot move?", ["First height: √(625 − 49) = 24", "New height 20, new foot distance √(625 − 400) = 15", "Moved 15 − 7 = 8"], "8 m"),
      ex("An ant walks on the surface of a cube of edge 10 cm from one corner to the opposite corner. Find the shortest path.", ["Open two faces into one rectangle 20 by 10.", "Path = √(400 + 100) = √500"], "10√5 ≈ 22.36 cm"),
      ex("Two boats start together; one goes 15 km north and the other 8 km east. How far apart are they?", ["d^{2} = 225 + 64 = 289"], "17 km"),
    ],
  },
  {
    id: "q7", category: "Competition Corner", title: "Practice: Challenge Questions", heading: "Competition Corner: Practise Like a Champion",
    sub: "Ten sharp questions with answers, and the common traps.",
    blocks: [
      { t: "qa", title: "Challenge yourself", items: [
        ["The sides of a right triangle are three consecutive whole numbers. Find them.", "(x − 1)^{2} + x^{2} = (x + 1)^{2} gives x = 4: **3, 4, 5**."],
        ["The area of a square drawn on the diagonal of a square is 98 cm^{2}. Find the side of the first square.", "First area = 49 cm^{2}, side **7 cm**."],
        ["A right triangle has legs 20 and 21. Find its perimeter.", "c = √(400 + 441) = 29, perimeter **70**."],
        ["The hypotenuse of a right triangle is 25 and one leg is 7. Find the area.", "Other leg 24, area = [1|2] × 7 × 24 = **84**."],
        ["The diagonals of a rhombus are 10 and 24. Find its perimeter.", "Side 13, perimeter **52**."],
        ["The perimeter of an isosceles right triangle is 10 + 5√2 cm. Find its equal sides.", "2a + a√2 = 10 + 5√2, so **a = 5 cm**."],
        ["Which whole number is closest to √50?", "7^{2} = 49 and 8^{2} = 64, so **7**."],
        ["Can 13 be written as the sum of two squares? So can a square of area 13 be drawn on a dot grid?", "13 = 4 + 9 = 2^{2} + 3^{2}: **yes**."],
        ["A square and an equilateral triangle both have side 6. Which has the larger area?", "36 against 9√3 ≈ 15.6: the **square**."],
        ["A rectangle has diagonal 17 and one side 8. Find its area.", "Other side 15, area **120**."],
      ] },
      { t: "table", head: ["Common trap", "The truth"], rows: [
        ["Doubling the side doubles the area", "It makes the area **4 times**"], ["c^{2} = a^{2} + b^{2} works in any triangle", "Only in a **right** triangle with c the hypotenuse"], ["√(a^{2} + b^{2}) = a + b", "No: √(9 + 16) = 5, not 7"], ["The hypotenuse can be any side", "It is always **opposite the right angle** and the longest"], ["√2 = 1.414", "That is only an approximation"],
      ] },
    ],
  },
];
