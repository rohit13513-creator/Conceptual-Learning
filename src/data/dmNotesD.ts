import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Topics 15 to 17: practice examples (five types), competition corner, mind map.

export const DM_D: CTopic[] = [
  {
    id: "dm15", category: "Practice examples", title: "Practice Examples", heading: "Five Types of Questions",
    sub: "Examples 10 to 17.",
    blocks: [
      { t: "ol", items: ["Expanding products.", "Squares using identities.", "Products using (a + b)(a − b).", "Fast multiplication by 11, 101, 99.", "Patterns and areas."] },
      { t: "h", s: "Type 1: Expanding products" },
      { t: "p", s: "**Method:** multiply each term of one bracket by each term of the other, then add like terms." },
      exm(10, "Expand (2x + 3)(x − 4).", ["2x^{2} − 8x + 3x − 12", "2x^{2} − 5x − 12"], "2x^{2} − 5x − 12"),
      exm(11, "Expand (a + 2b)(a − 2b + 3).", ["a^{2} − 2ab + 3a + 2ab − 4b^{2} + 6b", "a^{2} + 3a − 4b^{2} + 6b"], "a^{2} + 3a − 4b^{2} + 6b"),
      { t: "h", s: "Type 2: Squares using identities" },
      { t: "p", s: "**Method:** split the number near a round number and use (a + b)^{2} or (a − b)^{2}." },
      exm(12, "Find 103^{2} and 98^{2}.", ["103^{2} = (100 + 3)^{2} = 10000 + 600 + 9 = 10609", "98^{2} = (100 − 2)^{2} = 10000 − 400 + 4 = 9604"], "10609 and 9604"),
      exm(13, "Expand (3x − 2y)^{2}.", ["(3x)^{2} − 2 × 3x × 2y + (2y)^{2}", "9x^{2} − 12xy + 4y^{2}"], "9x^{2} − 12xy + 4y^{2}"),
      { t: "h", s: "Type 3: Products using (a + b)(a − b)" },
      { t: "p", s: "**Method:** write the two numbers as (middle + d) and (middle − d)." },
      exm(14, "Find 52 × 48 and 9.9 × 10.1.", ["52 × 48 = (50 + 2)(50 − 2) = 2500 − 4 = 2496", "9.9 × 10.1 = (10 − 0.1)(10 + 0.1) = 100 − 0.01 = 99.99"], "2496 and 99.99"),
      exm(15, "Find 101^{2} − 99^{2} without squaring.", ["(101 + 99)(101 − 99) = 200 × 2", "= 400"], "400"),
      { t: "h", s: "Type 4: Fast multiplication" },
      { t: "p", s: "**Method:** use 11 = 10 + 1, 101 = 100 + 1 and 99 = 100 − 1." },
      exm(16, "Find 7265 × 11 and 4567 × 99.", ["7265 × 11: 5; 5 + 6 = 11, write 1 carry 1; 6 + 2 + 1 = 9; 2 + 7 = 9; 7. So 79915", "4567 × 99 = 456700 − 4567 = 452133"], "79915 and 452133"),
      { t: "h", s: "Type 5: Patterns and areas" },
      { t: "p", s: "**Method:** count the parts in a few steps, find the rule in terms of the step number, and check by expanding." },
      exm(17, "A frame of width 1 unit is placed around a square of side n. Find the area of the frame.", ["Outer square side = n + 2", "Area = (n + 2)^{2} − n^{2} = 4n + 4", "For n = 5: 4 × 5 + 4 = 24 sq. units"], "4n + 4; for n = 5, 24 sq. units"),
    ],
  },
  {
    id: "dm16", category: "Competition corner", title: "Competition Corner", heading: "Using Identities to Simplify Big Calculations",
    sub: "Three useful results and examples 18 to 21.",
    blocks: [
      { t: "key", title: "Result 1: sum and product give squares", s: "If a + b and ab are known, then a^{2} + b^{2} = (a + b)^{2} − 2ab and (a − b)^{2} = (a + b)^{2} − 4ab." },
      { t: "key", title: "Result 2: difference of squares for big products", s: "Two numbers equally far from a round number: (m + d)(m − d) = m^{2} − d^{2}." },
      { t: "key", title: "Result 3: x + 1 over x", s: "(x + [1|x])^{2} = x^{2} + [1|x^{2}] + 2, so x^{2} + [1|x^{2}] = (x + [1|x])^{2} − 2." },
      exm(18, "If a + b = 10 and ab = 21, find a^{2} + b^{2} and a − b (a greater than b).", ["Idea: Result 1", "a^{2} + b^{2} = 100 − 42 = 58", "(a − b)^{2} = 100 − 84 = 16, so a − b = 4", "Check: a = 7, b = 3: 49 + 9 = 58 ✓"], "58 and 4"),
      exm(19, "If x + [1|x] = 5, find x^{2} + [1|x^{2}].", ["Idea: Result 3", "x^{2} + [1|x^{2}] = 5^{2} − 2", "= 23"], "23"),
      exm(20, "Find the value of 87^{2} − 13^{2}.", ["Idea: difference of squares", "(87 + 13)(87 − 13) = 100 × 74 = 7400", "Check: 7569 − 169 = 7400 ✓"], "7400"),
      exm(21, "Find (2.5)^{2} − (1.5)^{2} and [(7.83)^{2} − (1.17)^{2}|6.66].", ["Idea: difference of squares", "(2.5 + 1.5)(2.5 − 1.5) = 4 × 1 = 4", "(7.83 + 1.17)(7.83 − 1.17) = 9 × 6.66, and dividing by 6.66 gives 9", "Check: 6.25 − 2.25 = 4 ✓"], "4 and 9"),
    ],
  },
  {
    id: "dm17", category: "Mind map", title: "Mind Map", heading: "The Whole Chapter",
    sub: "One picture to revise from.",
    blocks: [{ t: "mindmap" }],
  },
];
