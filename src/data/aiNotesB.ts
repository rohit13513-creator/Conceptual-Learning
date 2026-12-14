import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./aiNotesA";

// Class IX Maths (Ganita Manjari, Part I, Chapter 4), Exploring Algebraic Identities.
// Topics 10 to 17: sum and difference of cubes, x^3 + y^3 + z^3 − 3xyz, rational expressions, applications, important facts,
// practice examples, Competition Corner and the mind map. Taken from the teacher's notes.
// In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

export const AI_B: CTopic[] = [
  {
    id: "ai10", category: "Cubes", title: "Sum and Difference of Cubes", heading: "Identities 8 and 9",
    sub: "x³ − y³ and x³ + y³ as products, and the factor x − y of xⁿ − yⁿ.",
    blocks: [
      { t: "eq", lines: ["x^{3} − y^{3} = (x − y)(x^{2} + xy + y^{2})", "x^{3} + y^{3} = (x + y)(x^{2} − xy + y^{2})"] },
      { t: "dia", id: "ai_cubes2" },
      { t: "key", title: "x − y divides x^{n} − y^{n}", s: "x^{4} − y^{4} = (x^{2} − y^{2})(x^{2} + y^{2}) = (x − y)(x + y)(x^{2} + y^{2}). x^{5} − y^{5} = (x − y)(x^{4} + x^{3}y + x^{2}y^{2} + xy^{3} + y^{4}). So x − y is a factor of both." },
    ],
  },
  {
    id: "ai11", category: "Identity 10", title: "x³ + y³ + z³ − 3xyz", heading: "A Factorisation with Three Letters",
    sub: "Identity 10, the case x + y + z = 0 and example 15.",
    blocks: [
      { t: "eq", lines: ["x^{3} + y^{3} + z^{3} − 3xyz = (x + y + z)(x^{2} + y^{2} + z^{2} − xy − yz − zx)"] },
      { t: "key", title: "A special case", s: "If x + y + z = 0, then x^{3} + y^{3} + z^{3} = 3xyz." },
      exm(15, "Three numbers have sum 10, product 25 and sum of squares 38. Find the sum of their cubes.", ["(x + y + z)^{2} = 100 = 38 + 2(xy + yz + zx), so xy + yz + zx = 31", "x^{3} + y^{3} + z^{3} − 3xyz = 10 × (38 − 31) = 70", "x^{3} + y^{3} + z^{3} = 70 + 3 × 25 = 70 + 75"], "145"),
    ],
  },
  {
    id: "ai12", category: "Rational expressions", title: "Simplifying Rational Expressions", heading: "Cancel Only Common Factors",
    sub: "A fraction of polynomials is simplified by cancelling common non-zero factors; example 16.",
    blocks: [
      { t: "ul", items: ["**Rational expression:** a fraction whose numerator and denominator are polynomials. It is simplified by cancelling common non-zero factors.", "Always factorise first. Only factors can be cancelled, never terms."] },
      exm(16, "Simplify [x^{2} − 7x + 12|5(x^{2} + x − 20)].", ["Numerator: (x − 3)(x − 4)", "Denominator: 5(x^{2} + x − 20) = 5(x − 4)(x + 5)", "Cancel (x − 4), where x is not 4"], "[x − 3|5(x + 5)]"),
      { t: "key", title: "Using a square", s: "[(6s − t)^{2}|(t + 8s)(t − 6s)]: the numerator is (6s − t)^{2} = (t − 6s)^{2}, so after cancelling t − 6s the result is [t − 6s|t + 8s]." },
    ],
  },
  {
    id: "ai13", category: "Applications", title: "Applications of Factorisation", heading: "Tiles and a Pool",
    sub: "Finding the sides of rectangles; examples 17 and 18.",
    blocks: [
      exm(17, "Saira arranges one x by x square, 8 strips of x by 1 and 15 unit squares into a rectangle. Find its length and breadth.", ["Area = x^{2} + 8x + 15", "a + b = 8 and ab = 15, so a = 3 and b = 5"], "Length = x + 5 and breadth = x + 3"),
      exm(18, "A rectangular pool has a breadth 4 m less than its length and an area of 96 m². Find its sides.", ["x(x − 4) = 96, so x^{2} − 4x − 96 = 0", "(x − 12)(x + 8) = 0, so x = 12 (the length cannot be −8)"], "Length 12 m and breadth 8 m"),
      { t: "dia", id: "ai_pool" },
    ],
  },
  {
    id: "ai14", category: "Revision", title: "Important Facts and Identities", heading: "Facts to Remember and Identities at a Glance",
    sub: "Results from the questions and a table of all the identities.",
    blocks: [
      { t: "ul", items: ["(a + b)^{2} is greater than a^{2} + b^{2} when ab > 0, and smaller when ab < 0.", "Every square of a number ending in 5 ends in 25.", "x − y is a factor of x^{n} − y^{n}.", "If x + y + z = 0, then x^{3} + y^{3} + z^{3} = 3xyz.", "The product of three consecutive integers is divisible by 6.", "A rational expression can be simplified only after factorising; only common factors are cancelled."] },
      { t: "table", head: ["Identity", "Expansion"], rows: [["(x + y)^{2}", "x^{2} + 2xy + y^{2}"], ["(x − y)^{2}", "x^{2} − 2xy + y^{2}"], ["(x + y + z)^{2}", "x^{2} + y^{2} + z^{2} + 2xy + 2yz + 2zx"], ["(x + y)(x − y)", "x^{2} − y^{2}"], ["(x + a)(x + b)", "x^{2} + (a + b)x + ab"], ["(ax + b)(cx + d)", "acx^{2} + (ad + bc)x + bd"], ["(x + y)^{3}", "x^{3} + 3x^{2}y + 3xy^{2} + y^{3}"], ["(x − y)^{3}", "x^{3} − 3x^{2}y + 3xy^{2} − y^{3}"], ["x^{3} − y^{3}", "(x − y)(x^{2} + xy + y^{2})"], ["x^{3} + y^{3}", "(x + y)(x^{2} − xy + y^{2})"], ["x^{3} + y^{3} + z^{3} − 3xyz", "(x + y + z)(x^{2} + y^{2} + z^{2} − xy − yz − zx)"]] },
    ],
  },
  {
    id: "ai15", category: "Practice", title: "Practice Examples", heading: "Six Types of Questions",
    sub: "Expanding, squares of numbers, perfect squares, splitting, cubes and conditions; examples 19 to 24.",
    blocks: [
      { t: "h", s: "Type 1: Expanding with identities" },
      { t: "p", s: "**Method:** identify a and b (and c), then substitute in the identity." },
      exm(19, "Expand (2x − 3y)^{3}.", ["a = 2x and b = 3y", "(2x)^{3} − 3(2x)^{2}(3y) + 3(2x)(3y)^{2} − (3y)^{3}", "8x^{3} − 3(4x^{2})(3y) + 3(2x)(9y^{2}) − 27y^{3}"], "8x^{3} − 36x^{2}y + 54xy^{2} − 27y^{3}"),
      { t: "h", s: "Type 2: Squares and products of numbers" },
      { t: "p", s: "**Method:** write the number near a round number, then use (a ± b)^{2} or (a + b)(a − b)." },
      exm(20, "Find 998^{2} and 103 × 97.", ["998^{2} = (1000 − 2)^{2} = 1000000 − 4000 + 4 = 996004", "103 × 97 = (100 + 3)(100 − 3) = 10000 − 9"], "996004 and 9991"),
      { t: "h", s: "Type 3: Factorising perfect squares" },
      { t: "p", s: "**Method:** check that the first and last terms are squares and the middle term is twice their product." },
      exm(21, "Factorise 25x^{2} − 40xy + 16y^{2}.", ["(5x)^{2} − 2(5x)(4y) + (4y)^{2}"], "(5x − 4y)^{2}"),
      { t: "h", s: "Type 4: Splitting the middle term" },
      { t: "p", s: "**Method:** for ax^{2} + bx + c, find two numbers with product ac and sum b." },
      exm(22, "Factorise 6x^{2} − 5x − 6.", ["ac = −36, and −9 + 4 = −5", "6x^{2} − 9x + 4x − 6 = 3x(2x − 3) + 2(2x − 3)"], "(2x − 3)(3x + 2)"),
      { t: "h", s: "Type 5: Sum and difference of cubes" },
      { t: "p", s: "**Method:** write both terms as cubes, then use a^{3} ± b^{3}." },
      exm(23, "Factorise 8a^{3} + 27b^{3}.", ["(2a)^{3} + (3b)^{3}", "(2a + 3b)((2a)^{2} − (2a)(3b) + (3b)^{2})"], "(2a + 3b)(4a^{2} − 6ab + 9b^{2})"),
      { t: "h", s: "Type 6: Values from given conditions" },
      { t: "p", s: "**Method:** link the given sums and products through an identity." },
      exm(24, "If x + [1|x] = 4, find x^{2} + [1|x^{2}].", ["(x + [1|x])^{2} = x^{2} + 2 + [1|x^{2}]", "16 = x^{2} + 2 + [1|x^{2}], so x^{2} + [1|x^{2}] = 16 − 2"], "14"),
    ],
  },
  {
    id: "ai16", category: "Competition Corner", title: "Competition Corner", heading: "Quick Results for Exam-Style Problems",
    sub: "Useful results and examples 25 to 30.",
    blocks: [
      { t: "h", s: "Useful results" },
      { t: "ol", items: ["a^{2} + b^{2} = (a + b)^{2} − 2ab and (a − b)^{2} = (a + b)^{2} − 4ab.", "a^{3} + b^{3} = (a + b)^{3} − 3ab(a + b).", "x^{2} + [1|x^{2}] = (x + [1|x])^{2} − 2 and x^{3} + [1|x^{3}] = (x + [1|x])^{3} − 3(x + [1|x]).", "If a + b + c = 0, then a^{3} + b^{3} + c^{3} = 3abc."] },
      exm(25, "If a + b = 7 and ab = 10, find a^{3} + b^{3}.", ["Given: sum and product", "Idea: a^{3} + b^{3} = (a + b)^{3} − 3ab(a + b)", "343 − 3 × 10 × 7 = 343 − 210", "Check: a = 5 and b = 2 give 125 + 8 = 133"], "133"),
      exm(26, "If x + [1|x] = 3, find x^{3} + [1|x^{3}].", ["Given: x + [1|x] = 3", "Idea: cube the result: 27 − 3 × 3", "Check: (x + [1|x])(x^{2} − 1 + [1|x^{2}]) = 3 × (7 − 1) = 18"], "18"),
      exm(27, "Find (−12)^{3} + 7^{3} + 5^{3} without cubing.", ["Given: −12 + 7 + 5 = 0", "Idea: a + b + c = 0 gives 3abc", "3 × (−12) × 7 × 5 = −1260", "Check: −1728 + 343 + 125 = −1260"], "−1260"),
      exm(28, "Find the value of [0.75^{3} + 0.25^{3}|0.75^{2} − 0.75 × 0.25 + 0.25^{2}].", ["Given: the form [a^{3} + b^{3}|a^{2} − ab + b^{2}]", "Idea: it equals a + b", "0.75 + 0.25 = 1", "Check: 0.421875 + 0.015625 = 0.4375 and 0.5625 − 0.1875 + 0.0625 = 0.4375, and their ratio is 1"], "1"),
      exm(29, "If a − b = 3 and ab = 10, find a^{2} + b^{2}.", ["Given: difference and product", "Idea: a^{2} + b^{2} = (a − b)^{2} + 2ab", "9 + 20 = 29", "Check: a = 5 and b = 2 give 25 + 4 = 29"], "29"),
      exm(30, "Is 2^{6} − 1 divisible by 7 and by 9?", ["Given: 2^{6} − 1 = (2^{3})^{2} − 1", "Idea: a^{2} − b^{2}", "(8 − 1)(8 + 1) = 7 × 9", "Check: 64 − 1 = 63 = 7 × 9"], "Yes, it is divisible by both"),
    ],
  },
  {
    id: "ai17", category: "Mind map", title: "Mind Map", heading: "Algebraic Identities on One Page",
    sub: "The whole chapter as a map.",
    blocks: [{ t: "mindmap" }],
  },
];
