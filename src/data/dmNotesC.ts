import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Topics 11 to 14: many ways one answer, area problems, mixed questions, the park, patterns and Coin Conjoin.

export const DM_C: CTopic[] = [
  {
    id: "dm11", category: "Many ways one answer", title: "Many Ways, One Answer", heading: "Different Expressions for One Pattern",
    sub: "Circle pattern and square tiles, questions 28 and 29.",
    blocks: [
      { t: "p", s: "**Equivalent expressions:** different-looking expressions for the same pattern. When simplified correctly, they always give the same result." },
      { t: "dia", id: "dm_circles" },
      { t: "note", title: "Fig. 4", s: "Circle pattern: Step k has k^{2} + 2k circles. Four ways of seeing Step k: (1) (k + 1)^{2} − 1, a full square with one circle missing. (2) k^{2} + 2 × k, a square of k^{2} with two extra lines of k. (3) k × (k + 1) + k, a rectangle k by (k + 1) plus k more. (4) k × (k + 2), a rectangle k by (k + 2). Each simplifies to k^{2} + 2k, e.g. (k + 1)^{2} − 1 = k^{2} + 2k + 1 − 1 = k^{2} + 2k." },
      { t: "qa", title: "Question 28", items: [["Draw the next figure in the circle pattern. How many circles does it have? How many in Step 10? Write an expression for Step k. Use it to find Step 15.", "Step 4 has 4^{2} + 2 × 4 = 24 circles (see the figure). Step 10: 100 + 20 = 120. Step k: k^{2} + 2k. Step 15: 225 + 30 = 255."]] },
      { t: "dia", id: "dm_tiles" },
      { t: "note", title: "Fig. 5", s: "Square tile frames: Step n has (n + 2)^{2} − n^{2} = 4n + 4 tiles." },
      { t: "qa", title: "Question 29", items: [["How many square tiles are there in each figure? How many in Step 4 and Step 10? Write an expression for Step n. Can more than one method be found?", "Steps 1, 2, 3 have 8, 12, 16 tiles. Method 1: a square of side (n + 2) minus the empty middle square n: (n + 2)^{2} − n^{2}. Method 2: four sides of (n + 1) tiles each: 4(n + 1). Both give 4n + 4: Step 4 has 20 and Step 10 has 44 tiles."]] },
    ],
  },
  {
    id: "dm12", category: "Area problems", title: "Area Problems", heading: "Find the Shaded Area in More Than One Way",
    sub: "Square frame, I-shape and L-shape, questions 30 to 32.",
    blocks: [
      { t: "dia", id: "dm_frame" },
      { t: "qa", title: "Question 30", items: [["Find the area of the interior shaded region in the square frame made of four equal rectangles of sides m and n.", "Tadang: whole square minus four rectangles = (m + n)^{2} − 4mn. Yusuf: the inner square has side n − m, so its area is (n − m)^{2}. Both expand to m^{2} − 2mn + n^{2}, so they are equal."]] },
      { t: "dia", id: "dm_ishape" },
      { t: "qa", title: "Question 31", items: [["Find the area of the region with slanting lines in the I-shaped figure (three equal rectangles x by y). Verify that the three methods agree, and find the area when x = 8 and y = 3.", "Anusha: x^{2} − xy. Vaishnavi: x(x + 2y) − 3xy = x^{2} − xy. Aditya: 2 × x × [x − y|2] = x(x − y) = x^{2} − xy. All three are equal; with x = 8, y = 3: 64 − 24 = 40 sq. units."]] },
      { t: "dia", id: "dm_lfigure" },
      { t: "qa", title: "Question 32", items: [["Write an expression for the area of the dashed region (the hatched rectangle in the L-figure) using more than one method. Find it when p = 6, r = 3.5 and s = 9.", "Method 1: its sides are (s − r) and (p − r), so area = (s − r)(p − r). Method 2: whole rectangle minus the L-shape = ps − [rs + r(p − r)] = ps − rs − rp + r^{2}. Both are equal; (9 − 3.5)(6 − 3.5) = 5.5 × 2.5 = 13.75 sq. units."]] },
    ],
  },
  {
    id: "dm13", category: "Figure it Out 3", title: "Figure it Out: Mixed Questions (1)", heading: "Questions 33 to 38",
    sub: "Products with identities, expansions, the calendar and true or false.",
    blocks: [
      { t: "qa", title: "Questions 33 to 35", items: [
        ["Compute: (i) 46^{2} using Identity 1A (ii) 397 × 403 using Identity 1C (iii) 91^{2} using Identity 1B (iv) 43 × 45 using Identity 1C.", "(i) (40 + 6)^{2} = 1600 + 480 + 36 = 2116  (ii) (400 − 3)(400 + 3) = 160000 − 9 = 159991  (iii) (90 + 1)^{2} using 1A, or (100 − 9)^{2} = 10000 − 1800 + 81 = 8281  (iv) (44 − 1)(44 + 1) = 1936 − 1 = 1935"],
        ["Find: (i) (p − 1)(p + 11) (ii) (3a − 9b)(3a + 9b) (iii) −(2y + 5)(3y + 4) (iv) (6x + 5y)^{2} (v) (2x − [1|2])^{2} (vi) (7p) × (3r) × (p + 2)", "(i) p^{2} + 10p − 11  (ii) 9a^{2} − 81b^{2}  (iii) −6y^{2} − 23y − 20  (iv) 36x^{2} + 60xy + 25y^{2}  (v) 4x^{2} − 2x + [1|4]  (vi) 21p^{2}r + 42pr"],
        ["Identify the expression(s): (i) Two more than a square number: 2 + s, (s + 2)^{2}, s^{2} + 2, s^{2} + 4, 2s^{2}, 2^{2}s. (ii) The sum of the squares of two consecutive numbers: m^{2} + n^{2}, (m + n)^{2}, m^{2} + 1, m^{2} + (m + 1)^{2}, m^{2} + (m − 1)^{2}, (m + (m + 1))^{2}, (2m)^{2} + (2m + 1)^{2}.", "(i) s^{2} + 2.  (ii) m^{2} + (m + 1)^{2} and m^{2} + (m − 1)^{2} (both are squares of two consecutive numbers)."],
      ] },
      { t: "dia", id: "dm_calendar" },
      { t: "qa", title: "Questions 36 to 38", items: [
        ["In any 2 by 2 square of a calendar, find the products along each diagonal (e.g. 4 × 12 = 48, 5 × 11 = 55). What is observed? Explain why.", "The diagonal products always differ by 7. Label the square a, a + 1 (top) and a + 7, a + 8 (bottom). (a + 1)(a + 7) − a(a + 8) = a^{2} + 8a + 7 − a^{2} − 8a = 7."],
        ["Verify which are true: (i) (k + 1)(k + 2) − (k + 3) is always 2. (ii) (2q + 1)(2q − 3) is a multiple of 4. (iii) Squares of even numbers are multiples of 4, and squares of odd numbers are 1 more than multiples of 8. (iv) (6n + 2)^{2} − (4n + 3)^{2} is 5 less than a square number.", "(i) False: it equals k^{2} + 2k − 1 (2 only when k = 1). (ii) False: 4q^{2} − 4q − 3 = 4(q^{2} − q − 1) + 1, always 1 more than a multiple of 4. (iii) True: (2n)^{2} = 4n^{2}; (2n + 1)^{2} = 4n(n + 1) + 1, and n(n + 1) is even, so 4n(n + 1) is a multiple of 8. (iv) False: it equals 20n^{2} − 5, and 20n^{2} is a square only when n = 0."],
        ["A number leaves a remainder of 3 when divided by 7, and another leaves a remainder of 5. What remainders do their sum, difference and product leave when divided by 7?", "Write them as 7a + 3 and 7b + 5. Sum = 7(a + b) + 8 = 7(a + b + 1) + 1: remainder 1. Difference (second − first) = 7(b − a) + 2: remainder 2; (first − second) leaves remainder 5. Product = 49ab + 35a + 21b + 15 = 7(7ab + 5a + 3b + 2) + 1: remainder 1."],
      ] },
    ],
  },
  {
    id: "dm14", category: "Figure it Out 3", title: "Figure it Out: Mixed Questions (2)", heading: "Questions 39 to 43 and a Puzzle",
    sub: "Consecutive numbers, the park, two patterns and Coin Conjoin.",
    blocks: [
      { t: "qa", title: "Questions 39 to 41", items: [
        ["Choose three consecutive numbers, square the middle one and subtract the product of the other two. What pattern is noticed? Write it as an algebraic equation and check it.", "The result is always 1; for example, 5^{2} − 4 × 6 = 1. Identity: n^{2} − (n − 1)(n + 1) = 1; expanding, n^{2} − (n^{2} − 1) = 1 ✓."],
        ["What algebraic expression describes: add any two numbers, then multiply by half of their sum? Prove that the result is half the square of the sum.", "(a + b) × [a + b|2] = [(a + b)^{2}|2], which is half the square of the sum."],
        ["Which is larger, without fully computing? (i) 14 × 26 or 16 × 24 (ii) 25 × 75 or 26 × 74", "(i) 14 × 26 = (16 − 2)(24 + 2) = 16 × 24 + 32 − 48 − 4 = 16 × 24 − 20, so 16 × 24 is larger. (ii) 25 × 75 = (26 − 1)(74 + 1) = 26 × 74 + 26 − 74 − 1 = 26 × 74 − 49, so 26 × 74 is larger."],
      ] },
      { t: "dia", id: "dm_park" },
      { t: "qa", title: "Question 42", items: [["A park plan has two square plots, each of area g^{2} sq. ft., with green cover; the rest is a walking path w ft. wide that needs tiles. Write an expression for the area to be tiled.", "Length of the park = w + g + 2w + g + w = 2g + 4w; breadth = g + 2w. Area to be tiled = (2g + 4w)(g + 2w) − 2g^{2} = 2g^{2} + 8gw + 8w^{2} − 2g^{2} = 8gw + 8w^{2} = 8w(g + w) sq. ft."]] },
      { t: "dia", id: "dm_patternsab" },
      { t: "qa", title: "Question 43", items: [["For each pattern, (i) draw the next figure (ii) find the number of basic units in Step 10 (iii) write an expression for Step y.", "Pattern (a): Step y has y rows of (y + 2) units and two arms of (y + 2) units, so (y + 2)y + 2(y + 2) = (y + 2)^{2}; Steps 1 to 3 give 9, 16, 25; Step 4 has 36; Step 10 has 144. Pattern (b): a square of side (y + 1) plus y units: (y + 1)^{2} + y; Steps 1 to 3 give 5, 11, 19; Step 4 has 29; Step 10 has 131."]] },
      { t: "h", s: "Puzzle: Coin Conjoin" },
      { t: "p", s: "A triangle of coins is turned upside down by moving one coin at a time. 3 coins need 1 move, 6 coins need 2, 10 coins need 3, and 15 coins need 5 moves. In general, the least number of moves for a triangle of T coins is the whole-number part of T divided by 3, that is, rounded down (21 coins need 7 moves)." },
      { t: "dia", id: "dm_coins" },
    ],
  },
];

void exm;
