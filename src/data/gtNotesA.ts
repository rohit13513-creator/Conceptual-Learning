import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class VIII Maths, Exploring Some Geometric Themes (NCERT Ganita Prakash Part II, Chapter 4). Topics 1 to 5: fractals.
// Written from the teacher's notes; solved examples 1 to 28 keep the numbers used in those notes.
// In every text: **bold** makes bold, [a|b] is a stacked fraction, ^{..} is a power. Do not write a letter touching a digit (it becomes a subscript).

/** a solved example with the number it has in the teacher's notes */
export const ex = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });
/** an additional worked example */
export const more = (q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: "One more example", q, steps, ans });

export const GT_A: CTopic[] = [
  {
    id: "g1", category: "Fractals", title: "What is a Fractal?", heading: "The Same Pattern Again and Again",
    sub: "Two themes of this chapter, and self-similarity.",
    blocks: [
      { t: "p", s: "Two geometric themes are explored in this chapter." },
      { t: "ol", items: [
        "**Fractals:** shapes that repeat the same pattern at smaller and smaller sizes.",
        "**Visualising solids:** ways of seeing, making and drawing 3D objects on flat paper.",
      ] },
      { t: "key", title: "Fractal", s: "A **fractal** is a shape that shows the same (or a similar) pattern again and again, at smaller and smaller scales." },
      { t: "ul", items: [
        "**Self-similarity:** the property of a shape whose small parts look like copies of the whole shape.",
        "**Simple idea:** zoom into a fractal, and the zoomed part looks just like the full picture.",
      ] },
      { t: "h", s: "Fractals in nature" },
      { t: "dia", id: "gt_fern" },
      { t: "ul", items: [
        "A **fern** leaf is made of smaller copies of itself. These have even smaller copies as sub-leaves.",
        "A **tree** shows the same idea: trunk, then limbs, then branches, then branchlets.",
        "Clouds, coastlines, mountains and lightning are also fractal-like.",
      ] },
      more("A branch of a tree splits into 3 smaller branches, and each new branch again splits into 3. How many branches are new after 4 splits?", ["After 1 split: 3", "Every split multiplies the number by 3", "After 4 splits: 3 × 3 × 3 × 3 = 81"], "81 new branches"),
    ],
  },
  {
    id: "g2", category: "Fractals", title: "Sierpinski Carpet", heading: "Remove the Middle Square",
    sub: "Counting squares, holes and area.",
    blocks: [
      { t: "p", s: "The **Sierpinski Carpet** is a fractal discovered by the Polish mathematician Sierpinski. It is made by repeating three steps." },
      { t: "ol", items: ["Take a square.", "Break it into **9** equal smaller squares.", "Remove the **central** square."] },
      { t: "p", s: "The same steps are then repeated on each of the **8** remaining squares." },
      { t: "dia", id: "gt_carpet" },
      { t: "h", s: "Counting squares and holes" },
      { t: "ul", items: [
        "Let R_{n} be the number of squares remaining at step n, and H_{n} the number of holes at step n.",
        "Each remaining square gives 8 remaining squares at the next step, so **R_{n+1} = 8 R_{n}**.",
        "Each remaining square also gives 1 new hole, and old holes stay, so **H_{n+1} = H_{n} + R_{n}**.",
      ] },
      { t: "table", head: ["Step", "Squares remaining", "Holes"], rows: [["0", "1", "0"], ["1", "8", "1"], ["2", "8^{2} = 64", "1 + 8 = 9"], ["3", "8^{3} = 512", "1 + 8 + 64 = 73"], ["n", "8^{n}", "(8^{n} − 1) ÷ 7"]] },
      { t: "note", title: "Area left", s: "Each step keeps 8 of the 9 equal parts, so the area left is **multiplied by [8|9]** every time." },
      ex(1, "Take the starting square to have area 1 sq. unit. Find the area remaining at step n of the Sierpinski Carpet.",
        ["Step 1: area = [8|9]", "Step 2: area = [8|9] × [8|9] = ([8|9])^{2}", "Step n: area = ([8|9])^{n}", "The area keeps getting smaller as n grows"], "([8|9])^{n} sq. unit"),
    ],
  },
  {
    id: "g3", category: "Fractals", title: "Sierpinski Gasket", heading: "Remove the Middle Triangle",
    sub: "The fractal made from an equilateral triangle.",
    blocks: [
      { t: "p", s: "The **Sierpinski Gasket** (or Sierpinski Triangle) is made from an equilateral triangle by repeating three steps." },
      { t: "ol", items: ["Join the **midpoints** of the sides.", "This breaks the triangle into **4 identical** equilateral triangles.", "Remove the **central** triangle."] },
      { t: "p", s: "The same steps are repeated on each of the **3** remaining triangles." },
      { t: "dia", id: "gt_gasket" },
      { t: "h", s: "Why do the midpoints make 4 identical equilateral triangles?" },
      { t: "dia", id: "gt_midpoints" },
      { t: "ul", items: [
        "**Given:** equilateral ΔABC with side a; D, E and F are the midpoints of AB, AC and BC.",
        "**To prove:** ΔADE, ΔDBF, ΔEFC and ΔDEF are identical equilateral triangles.",
      ] },
      { t: "ol", items: [
        "AD = AE = [a|2], because D and E are midpoints of equal sides.",
        "∠A = 60°, the angle of an equilateral triangle.",
        "ΔADE is isosceles with a 60° angle between the equal sides, so its other two angles are (180° − 60°) ÷ 2 = 60° each.",
        "So ΔADE is equilateral and DE = [a|2].",
        "In the same way ΔDBF and ΔEFC are equilateral with sides [a|2], so DF = EF = [a|2].",
        "So ΔDEF has all sides [a|2] and is also equilateral.",
      ] },
      { t: "table", head: ["Step", "Triangles remaining", "Holes"], rows: [["0", "1", "0"], ["1", "3", "1"], ["2", "9", "1 + 3 = 4"], ["3", "27", "1 + 3 + 9 = 13"], ["n", "3^{n}", "(3^{n} − 1) ÷ 2"]] },
      ex(2, "Take the starting triangle to have area 1 sq. unit. Find the area remaining at step n of the Sierpinski Gasket.",
        ["Each step keeps 3 of the 4 equal triangles", "So the area is multiplied by [3|4] at every step", "At step n: ([3|4])^{n}"], "([3|4])^{n} sq. unit"),
    ],
  },
  {
    id: "g4", category: "Fractals", title: "Koch Snowflake", heading: "Every Side Grows a Bump",
    sub: "Sides, side length and perimeter.",
    blocks: [
      { t: "p", s: "The **Koch Snowflake** is a fractal first described by the Swedish mathematician Von Koch in 1904. It starts with an equilateral triangle, and each side is changed in two steps." },
      { t: "ol", items: ["Divide the side into **3 equal parts**.", "Raise an equilateral triangle on the **middle part**, and remove that middle part."] },
      { t: "dia", id: "gt_koch_bump" },
      { t: "dia", id: "gt_koch" },
      { t: "key", title: "At every step", s: "The number of sides becomes **4 times**, and each side becomes **one third** as long." },
      { t: "table", head: ["Step", "Number of sides", "Length of each side", "Perimeter"], rows: [["0", "3", "1", "3"], ["1", "12", "[1|3]", "4"], ["2", "48", "[1|9]", "[16|3]"], ["n", "3 × 4^{n}", "([1|3])^{n}", "3 × ([4|3])^{n}"]] },
      ex(3, "Find the number of sides and the perimeter of the Koch Snowflake shape at step n, if the starting triangle has side 1 unit.",
        ["Sides: 3, 12, 48, ... (multiplied by 4 each time), so sides = 3 × 4^{n}", "Side length: 1, [1|3], [1|9], ..., so each side = ([1|3])^{n}", "Perimeter = 3 × 4^{n} × ([1|3])^{n} = 3 × ([4|3])^{n}", "Since [4|3] is more than 1, the perimeter keeps growing without limit"], "3 × 4^{n} sides, perimeter 3 × ([4|3])^{n} units"),
    ],
  },
  {
    id: "g5", category: "Fractals", title: "Fractals in Art", heading: "Artists Used the Idea Long Ago",
    sub: "Temples, blankets and the prints of Escher.",
    blocks: [
      { t: "p", s: "Fractals have long been used in human-made art." },
      { t: "dia", id: "gt_art" },
      { t: "ol", items: [
        "**Kandariya Mahadev Temple, Khajuraho** (completed around 1025 C.E.): the tall structure is made of smaller copies of itself, which carry even smaller copies.",
        "Fractal-like patterns also appear in temples of **Madurai, Hampi, Rameswaram and Varanasi**.",
        "**Nigerian Fulani wedding blankets** have diamond patterns inside bigger diamond patterns.",
        "**M.C. Escher**, the Dutch artist, drew 'Smaller and Smaller', with the same lizard pattern at smaller and smaller sizes.",
      ] },
      more("In a blanket design, each diamond has 4 smaller diamonds inside it. The design goes 3 levels deep, starting with 1 diamond. How many diamonds are drawn in all?", ["Level 0: 1 diamond", "Level 1: 4 diamonds", "Level 2: 4 × 4 = 16 diamonds", "Level 3: 4 × 16 = 64 diamonds", "Total = 1 + 4 + 16 + 64 = 85"], "85 diamonds"),
    ],
  },
];
