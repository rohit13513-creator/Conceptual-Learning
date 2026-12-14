import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class IX Maths (Ganita Manjari, Part I, Chapter 4), Exploring Algebraic Identities.
// Topics 1 to 9: identity and equation, (a + b)^2, factorising squares, (a − b)^2, (a + b + c)^2, a^2 − b^2, algebra tiles,
// (x + a)(x + b), splitting the middle term. Taken from the teacher's notes.
// In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

/** a solved example with the number it has in the teacher's notes */
export const exm = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const AI_A: CTopic[] = [
  {
    id: "ai1", category: "Identities", title: "A Pattern in Squares", heading: "Identity or Equation?",
    sub: "What an algebraic identity is, and a pattern that is always 2.",
    blocks: [
      { t: "ul", items: ["**Algebraic identity:** an equation that is true for all values of the variables in it, such as (a + b)^{2} = a^{2} + 2ab + b^{2}.", "**Equation:** a statement of equality that need not be true for all values. For example x^{2} − 1 = 24 is true only for x = 5 or x = −5."] },
      exm(1, "Take three consecutive square numbers. Add the smallest and the largest, and subtract twice the middle one. What do you notice?", ["Take 1, 4, 9: (1 + 9) − 2 × 4 = 2", "Take 25, 36, 49: (25 + 49) − 2 × 36 = 74 − 72 = 2", "The result is always 2; the proof comes later with (a − b)^{2}"], "Always 2"),
      { t: "dia", id: "ai_squares" },
      { t: "key", title: "A similar pattern with four consecutive squares", s: "For 1, 4, 9, 16: 16 − 9 − 4 + 1 = 4. For 4, 9, 16, 25: 25 − 16 − 9 + 4 = 4. In general (n + 3)^{2} − (n + 2)^{2} − (n + 1)^{2} + n^{2} = 4 for every n. Proof: n^{2} + 6n + 9 − n^{2} − 4n − 4 − n^{2} − 2n − 1 + n^{2} = 4." },
    ],
  },
  {
    id: "ai2", category: "Identity 1", title: "Identity 1: (a + b)²", heading: "The Square of a Sum",
    sub: "The area model, the proof, negative and rational values, and using it to expand and to find squares.",
    blocks: [
      { t: "ul", items: ["**Identity 1:** (a + b)^{2} = a^{2} + 2ab + b^{2}.", "**Area model:** a square of side (a + b) splits into a square a^{2}, a square b^{2} and two rectangles ab."] },
      { t: "dia", id: "ai_sq1" },
      { t: "eq", lines: ["(a + b)^{2} = a(a + b) + b(a + b) = a^{2} + ab + ba + b^{2} = a^{2} + 2ab + b^{2}"] },
      { t: "p", s: "The identity also holds for negative numbers and fractions. For a = −2 and b = −3: (a + b)^{2} = 25 and a^{2} + 2ab + b^{2} = 4 + 12 + 9 = 25." },
      { t: "h", s: "Comparing (a + b)^{2} and a^{2} + b^{2}" },
      { t: "p", s: "The two differ by the term 2ab: (a + b)^{2} = a^{2} + b^{2} + 2ab. For a = 10 and b = 2, (a + b)^{2} = 144 but a^{2} + b^{2} = 104." },
      { t: "table", head: ["Condition on a and b", "Result"], rows: [["(a + b)^{2} < a^{2} + b^{2}", "when 2ab < 0, that is a and b have opposite signs"], ["(a + b)^{2} > a^{2} + b^{2}", "when 2ab > 0, that is a and b have the same sign (both non-zero)"], ["(a + b)^{2} = a^{2} + b^{2}", "when ab = 0, that is a = 0 or b = 0"]] },
      { t: "h", s: "Using the identity" },
      exm(2, "Expand (5x + 2y)^{2}.", ["a = 5x and b = 2y", "(5x)^{2} + 2(5x)(2y) + (2y)^{2}"], "25x^{2} + 20xy + 4y^{2}"),
      exm(3, "Find 43^{2}.", ["43 = 40 + 3", "40^{2} + 2 × 40 × 3 + 3^{2} = 1600 + 240 + 9"], "1849"),
    ],
  },
  {
    id: "ai3", category: "Factorising", title: "Factorising with (a + b)²", heading: "From a Trinomial Back to a Square",
    sub: "Steps to recognise a perfect square and examples 4 to 6.",
    blocks: [
      { t: "ul", items: ["**Factorisation:** writing an expression as a product of simpler expressions, called its factors."] },
      { t: "h", s: "Steps to factorise with a^{2} + 2ab + b^{2}" },
      { t: "ol", items: ["Take out any common factor of all the terms.", "Write the first and last terms as squares: a^{2} and b^{2}.", "Check that the middle term equals 2ab.", "Write the result as (a + b)^{2}."] },
      exm(4, "Factorise x^{2} + 4x + 4.", ["x^{2} = (x)^{2} and 4 = 2^{2}", "4x = 2(x)(2)"], "(x + 2)^{2}"),
      exm(5, "Factorise 36x^{2} + 12x + 1.", ["36x^{2} = (6x)^{2} and 1 = 1^{2}", "12x = 2(6x)(1)"], "(6x + 1)^{2}"),
      exm(6, "Factorise 50p^{2} + 60pq + 18q^{2}.", ["Common factor 2: 2(25p^{2} + 30pq + 9q^{2})", "25p^{2} + 30pq + 9q^{2} = (5p)^{2} + 2(5p)(3q) + (3q)^{2}"], "2(5p + 3q)^{2}"),
    ],
  },
  {
    id: "ai4", category: "Identity 2", title: "Identity 2: (a − b)²", heading: "The Square of a Difference",
    sub: "Obtained by replacing b with −b; the proof of the three-squares pattern; example 7.",
    blocks: [
      { t: "ul", items: ["**Identity 2:** (a − b)^{2} = a^{2} − 2ab + b^{2}. It is obtained by replacing b with −b in (a + b)^{2}."] },
      { t: "dia", id: "ai_sq2" },
      { t: "eq", lines: ["(a − b)^{2} = a^{2} − ab − b(a − b) = a^{2} − 2ab + b^{2}"] },
      { t: "key", title: "Proof of the three-squares pattern", s: "Three consecutive numbers are n − 1, n and n + 1. (n − 1)^{2} + (n + 1)^{2} = n^{2} − 2n + 1 + n^{2} + 2n + 1 = 2n^{2} + 2. Subtracting 2n^{2} leaves 2 every time." },
      exm(7, "Find 29^{2}.", ["29 = 30 − 1", "30^{2} − 2 × 30 × 1 + 1^{2} = 900 − 60 + 1"], "841"),
    ],
  },
  {
    id: "ai5", category: "Identity 3", title: "Identity 3: (a + b + c)²", heading: "The Square of Three Terms",
    sub: "Replace (b + c) by d; the picture; example 8.",
    blocks: [
      { t: "p", s: "Replace (b + c) by d in (a + d)^{2} = a^{2} + 2ad + d^{2} and expand." },
      { t: "eq", lines: ["(a + b + c)^{2} = a^{2} + b^{2} + c^{2} + 2ab + 2bc + 2ca"] },
      { t: "dia", id: "ai_sq3" },
      exm(8, "Find 119^{2}.", ["119 = 100 + 10 + 9", "100^{2} + 10^{2} + 9^{2} + 2(100)(10) + 2(10)(9) + 2(9)(100)", "10000 + 100 + 81 + 2000 + 180 + 1800"], "14161"),
      { t: "key", title: "Not an identity", s: "(a + b − c)^{2} + (a − b + c)^{2} + (a − b − c)^{2} = 2a^{2} + 2b^{2} + 2c^{2} is not an identity. The left side is 3a^{2} + 3b^{2} + 3c^{2} − 2ab − 2bc − 2ca. Test a = b = c = 1: the left side is 3 but the right side is 6." },
      { t: "key", title: "Sum of four squares", s: "(a + b + c)^{2} + (a + b − c)^{2} + (a − b + c)^{2} + (a − b − c)^{2} = (2a)^{2} + (2b)^{2} + (2c)^{2}. All the product terms cancel when the four expansions are added." },
    ],
  },
  {
    id: "ai6", category: "Identity 4", title: "Identity 4: a² − b²", heading: "Difference of Two Squares",
    sub: "Śrīdharācārya's form a² = (a + b)(a − b) + b² and the squares of numbers ending in 5.",
    blocks: [
      { t: "eq", lines: ["a^{2} − b^{2} = (a + b)(a − b)"] },
      { t: "ul", items: ["**Śrīdharācārya's form (750 CE):** a^{2} = (a + b)(a − b) + b^{2}, used to square numbers quickly."] },
      { t: "dia", id: "ai_diff" },
      exm(9, "Find 55^{2}.", ["Take a = 55 and b = 5", "(55 + 5)(55 − 5) + 5^{2} = 60 × 50 + 25"], "3025"),
      { t: "key", title: "Squares of numbers ending in 5", s: "35^{2} = 40 × 30 + 25 = 1225, 65^{2} = 70 × 60 + 25 = 4225, 85^{2} = 90 × 80 + 25 = 7225 and 105^{2} = 110 × 100 + 25 = 11025. Pattern: multiply the number before the 5 by its successor and write 25 after it (8 × 9 = 72 gives 7225)." },
    ],
  },
  {
    id: "ai7", category: "Algebra tiles", title: "Factorising with Algebra Tiles", heading: "Rectangles Whose Sides Are the Factors",
    sub: "x²-tiles, x-tiles and unit tiles; why 7x must be split as 3x and 4x.",
    blocks: [
      { t: "ul", items: ["**Algebra tiles:** an x^{2}-tile (square of side x), x-tiles (x by 1) and unit tiles (1 by 1) arranged into a rectangle whose sides are the factors."] },
      { t: "dia", id: "ai_tiles" },
      { t: "ul", items: ["One x^{2}-tile, 7 x-tiles (3 at the side, 4 below) and 12 unit tiles in a 3 by 4 array.", "The rectangle has sides x + 3 and x + 4, so x^{2} + 7x + 12 = (x + 3)(x + 4)."] },
      { t: "key", title: "Why only 3x and 4x?", s: "If 7x is split as 2x + 5x, the unit tiles would need a 2 by 5 array, which has 10 tiles, not 12. So no rectangle can be formed; only 3x + 4x works, because 3 × 4 = 12." },
      { t: "h", s: "Identity 5: (x + a)(x + b)" },
      { t: "eq", lines: ["(x + a)(x + b) = x^{2} + (a + b)x + ab", "(px + a)(qx + b) = pqx^{2} + (pb + qa)x + ab"] },
      { t: "p", s: "Check: (2x + 3)(3x + 1) = 6x^{2} + (2 + 9)x + 3 = 6x^{2} + 11x + 3. The tiles of (x + 2)(x + 3) are one x^{2}-tile, 5 x-tiles and 6 unit tiles: x^{2} + 5x + 6." },
    ],
  },
  {
    id: "ai8", category: "Factorising", title: "Splitting the Middle Term", heading: "Two Numbers with a Given Sum and Product",
    sub: "x² + px + q = (x + a)(x + b) when a + b = p and ab = q; examples 10 to 12.",
    blocks: [
      { t: "ul", items: ["**Splitting the middle term:** to factorise x^{2} + px + q, find a and b with a + b = p and ab = q; then x^{2} + px + q = (x + a)(x + b)."] },
      { t: "dia", id: "ai_split" },
      exm(10, "Factorise x^{2} + 7x + 12.", ["a + b = 7 and ab = 12", "a = 3 and b = 4"], "(x + 3)(x + 4)"),
      exm(11, "Factorise x^{2} + 11x + 30.", ["Factor pairs of 30: (2, 15), (3, 10), (5, 6)", "Only 5 + 6 = 11"], "(x + 5)(x + 6)"),
      exm(12, "Factorise x^{2} − 5x + 6.", ["a + b = −5 and ab = 6", "a = −2 and b = −3"], "(x − 2)(x − 3)"),
      { t: "note", title: "For ax^{2} + bx + c", s: "Find two numbers with product ac and sum b, split the middle term with them and take common factors in pairs." },
    ],
  },
  {
    id: "ai9", category: "Cubes", title: "Cubes of a Binomial", heading: "(a + b)^{3} and (a − b)^{3}",
    sub: "Identities 6 and 7, the cube model and examples 13 and 14.",
    blocks: [
      { t: "eq", lines: ["(a + b)^{3} = a^{3} + 3a^{2}b + 3ab^{2} + b^{3}", "(a − b)^{3} = a^{3} − 3a^{2}b + 3ab^{2} − b^{3}"] },
      { t: "dia", id: "ai_cube" },
      { t: "ul", items: ["**Cube model:** a cube of edge (a + b) splits into two cubes (a^{3} and b^{3}) and six cuboids: three of size a × a × b and three of size a × b × b.", "In (a − b)^{3} the signs of the four terms alternate: +, −, +, −."] },
      exm(13, "Find the side of a cube of volume p^{3} + 6p^{2}q + 12pq^{2} + 8q^{3}.", ["(p)^{3} + 3(p)^{2}(2q) + 3(p)(2q)^{2} + (2q)^{3}", "This is (p + 2q)^{3}"], "Side = p + 2q units"),
      exm(14, "Write 8n^{3} − 60n^{2}m + 150nm^{2} − 125m^{3} as (a − b)^{3}.", ["(2n)^{3} − 3(2n)^{2}(5m) + 3(2n)(5m)^{2} − (5m)^{3}", "a = 2n and b = 5m"], "(2n − 5m)^{3}"),
    ],
  },
];
