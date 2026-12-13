import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Topics 6 to 10: square of a sum, square of a difference, difference of squares and patterns, Figure it Out 2, mind the mistake.

export const DM_B: CTopic[] = [
  {
    id: "dm6", category: "Square of a sum", title: "Square of a Sum", heading: "Identity 1A: (a + b) Squared",
    sub: "Area picture, examples 6 and 7, questions 15 to 18.",
    blocks: [
      { t: "key", title: "Identity 1A", s: "(a + b)^{2} = a^{2} + 2ab + b^{2}. The square of a sum is a^{2} + b^{2} plus **twice** the product ab." },
      { t: "dia", id: "dm_id1a" },
      { t: "p", s: "A square of side (a + b) splits into a square a^{2}, a square b^{2} and two rectangles each of area ab." },
      { t: "dia", id: "dm_sq65" },
      { t: "note", title: "Fig. 2", s: "65^{2} = 60^{2} + 2 × (60 × 5) + 5^{2} = 4225" },
      exm(6, "Find 65^{2} using 60^{2} and 5^{2}.", ["65^{2} = (60 + 5)^{2} = 60^{2} + 2 × 60 × 5 + 5^{2}", "= 3600 + 600 + 25"], "4225"),
      exm(7, "Expand (6x + 5)^{2} by the identity and by the distributive property.", ["Identity: (6x)^{2} + 2 × 6x × 5 + 5^{2} = 36x^{2} + 60x + 25", "Distributive property: (6x + 5)(6x + 5) = 36x^{2} + 30x + 30x + 25 = 36x^{2} + 60x + 25", "If the rule is forgotten, multiplying term by term always works"], "36x^{2} + 60x + 25"),
      { t: "qa", title: "Questions 15 to 18", items: [
        ["Can 65^{2} be found by writing it as (30 + 35)^{2} or (52 + 13)^{2}? Check.", "Yes: 30^{2} + 2 × 30 × 35 + 35^{2} = 900 + 2100 + 1225 = 4225, and 52^{2} + 2 × 52 × 13 + 13^{2} = 2704 + 1352 + 169 = 4225. Any split gives the same answer."],
        ["If a and b are any two integers, is (a + b)^{2} always greater than a^{2} + b^{2}? If not, when is it greater?", "No. (a + b)^{2} − (a^{2} + b^{2}) = 2ab. It is greater when ab is positive (both of the same sign), equal when a or b is 0, and smaller when ab is negative (for example a = 3, b = −2: 1 is less than 13)."],
        ["Use Identity 1A to find 104^{2} and 37^{2}.", "104^{2} = (100 + 4)^{2} = 10000 + 800 + 16 = 10816. 37^{2} = (30 + 7)^{2} = 900 + 420 + 49 = 1369."],
        ["Use Identity 1A to write (i) (m + 3)^{2} (ii) (6 + p)^{2}. Also expand (3j + 2k)^{2} by the identity and by the distributive property.", "(i) m^{2} + 6m + 9  (ii) 36 + 12p + p^{2}. (3j + 2k)^{2} = 9j^{2} + 12jk + 4k^{2} by both methods."],
      ] },
    ],
  },
  {
    id: "dm7", category: "Square of a difference", title: "Square of a Difference", heading: "Identity 1B: (a − b) Squared",
    sub: "Taking strips away, example 8, questions 19 to 21.",
    blocks: [
      { t: "key", title: "Identity 1B", s: "(a − b)^{2} = a^{2} − 2ab + b^{2}. It also follows from Identity 1A by writing (a − b)^{2} = (a + (−b))^{2}." },
      { t: "dia", id: "dm_id1b" },
      { t: "p", s: "In the area picture, two a × b strips are removed from a^{2}, which removes b^{2} **twice**, so b^{2} is added back once." },
      { t: "dia", id: "dm_sq55" },
      exm(8, "Find 55^{2} using 60^{2} and 5^{2}.", ["55^{2} = (60 − 5)^{2} = 60^{2} − 60 × 5 − 5 × 60 + 5^{2}", "= 3600 − 300 − 300 + 25"], "3025"),
      { t: "qa", title: "Questions 19 to 21", items: [
        ["Find the general expansion of (a − b)^{2} using geometry, as was done for 55^{2}.", "From a square of side a, remove two strips of a × b; the corner b^{2} is removed twice, so add it back once: a^{2} − 2ab + b^{2}."],
        ["Use Identity 1B to find (a) 99^{2} (b) 58^{2}.", "(a) (100 − 1)^{2} = 10000 − 200 + 1 = 9801  (b) (60 − 2)^{2} = 3600 − 240 + 4 = 3364"],
        ["Expand using both Identity 1B and the distributive property: (i) (b − 6)^{2} (ii) (−2a + 3)^{2} (iii) (7y − [3|4]z)^{2}", "(i) b^{2} − 12b + 36  (ii) 4a^{2} − 12a + 9  (iii) 49y^{2} − [21|2]yz + [9|16]z^{2}"],
      ] },
    ],
  },
  {
    id: "dm8", category: "Difference of squares", title: "Difference of Squares and Patterns", heading: "Identity 1C and Sridharacharya's Method",
    sub: "(a + b)(a − b), two patterns, questions 22 and 23.",
    blocks: [
      { t: "key", title: "Identity 1C", s: "(a + b)(a − b) = a^{2} − b^{2}. The product of the sum and the difference of two numbers equals the difference of their squares." },
      { t: "p", s: "**Geometric proof:** from a square a^{2}, cut away a square b^{2}; the L-shaped piece left can be cut and rearranged into a rectangle of sides (a + b) and (a − b)." },
      { t: "dia", id: "dm_id1c" },
      { t: "h", s: "Sridharacharya's method for squares" },
      { t: "ul", items: ["**Sridharacharya's method (750 CE):** a^{2} = (a + b)(a − b) + b^{2}; choose b so that (a + b) or (a − b) is a round number.", "It is true because (a + b)(a − b) + b^{2} = a^{2} − b^{2} + b^{2} = a^{2}."] },
      exm(9, "Find 31^{2} and 197^{2} by Sridharacharya's method.", ["31^{2} = (31 + 1)(31 − 1) + 1^{2} = 32 × 30 + 1 = 961", "197^{2} = (197 + 3)(197 − 3) + 3^{2} = 200 × 194 + 9 = 38809"], "961 and 38809"),
      { t: "dia", id: "dm_sridhara" },
      { t: "h", s: "Patterns explained by identities" },
      { t: "ul", items: ["**Pattern 1:** twice the sum of two squares is a sum of two squares: 2(a^{2} + b^{2}) = (a + b)^{2} + (a − b)^{2}. For example, 2(2^{2} + 1^{2}) = 3^{2} + 1^{2}, 2(6^{2} + 5^{2}) = 11^{2} + 1^{2}, 2(5^{2} + 3^{2}) = 8^{2} + 2^{2}. It follows by adding Identities 1A and 1B: the ±2ab terms cancel.", "**Pattern 2:** a^{2} − b^{2} = (a + b)(a − b), e.g. 9 × 9 − 1 × 1 = 10 × 8 and 7 × 7 − 2 × 2 = 9 × 5."] },
      { t: "dia", id: "dm_patterns" },
      { t: "qa", title: "Questions 22 and 23", items: [
        ["Take a pair of natural numbers. Can twice the sum of their squares be written as a sum of two squares?", "Yes, always: 2(a^{2} + b^{2}) = (a + b)^{2} + (a − b)^{2}; for example, 2(4^{2} + 1^{2}) = 34 = 5^{2} + 3^{2}."],
        ["Use Identity 1C to calculate 98 × 102 and 45 × 55. Show (a + b)(a − b) = a^{2} − b^{2} geometrically.", "98 × 102 = (100 − 2)(100 + 2) = 10000 − 4 = 9996. 45 × 55 = (50 − 5)(50 + 5) = 2500 − 25 = 2475. Geometrically: the piece A of the picture above is moved to form a rectangle (a + b) by (a − b)."],
      ] },
    ],
  },
  {
    id: "dm9", category: "Figure it Out 2", title: "Figure it Out: Squares and Patterns", heading: "Questions 24 to 27",
    sub: "Which is greater, difference of squares, big squares, do the patterns always hold?",
    blocks: [
      { t: "qa", title: "Questions 24 to 27", items: [
        ["Which is greater: (a − b)^{2} or (b − a)^{2}? Justify.", "They are equal: b − a = −(a − b), and a number and its negative have the same square; both expand to a^{2} − 2ab + b^{2}."],
        ["Express 100 as the difference of two squares.", "100 = 26^{2} − 24^{2} = (26 + 24)(26 − 24) = 50 × 2; also 100 = 10^{2} − 0^{2}."],
        ["Find 406^{2}, 72^{2}, 145^{2}, 1097^{2} and 124^{2} using the identities.", "406^{2} = (400 + 6)^{2} = 160000 + 4800 + 36 = 164836. 72^{2} = (70 + 2)^{2} = 4900 + 280 + 4 = 5184. 145^{2} = (150 − 5)^{2} = 22500 − 1500 + 25 = 21025. 1097^{2} = (1100 − 3)^{2} = 1210000 − 6600 + 9 = 1203409. 124^{2} = (120 + 4)^{2} = 14400 + 960 + 16 = 15376."],
        ["Do Patterns 1 and 2 hold only for counting numbers? Do they hold for negative integers and fractions?", "They hold for all numbers, because the identities come from the distributive property, which is true for negative numbers and fractions too. For example, 2((−3)^{2} + 1^{2}) = 20 = (−2)^{2} + (−4)^{2}, and ([1|2])^{2} − ([1|4])^{2} = [3|4] × [1|4] = [3|16]."],
      ] },
      { t: "dia", id: "dm_important" },
      { t: "p", s: "**Important differences:** (a + b)^{2} has the middle term 2ab, a^{2} + b^{2} has none: (2 + 3)^{2} = 25 but 2^{2} + 3^{2} = 13. (a − b)^{2} is never negative, but a^{2} − b^{2} can be negative: (5 − 3)^{2} = 4 but 5^{2} − 3^{2} = 16." },
    ],
  },
  {
    id: "dm10", category: "Mind the mistake", title: "Mind the Mistake, Mend the Mistake", heading: "Spot the Error, Write It Right",
    sub: "Twelve expansions, checked one by one.",
    blocks: [
      { t: "p", s: "**Common mistakes:** errors made while expanding and simplifying. Check each one, explain what went wrong, then write the correct result." },
      { t: "table", head: ["Given work", "Mistake", "Correct result"], rows: [
        ["1. −3p(−5p + 2q) = −3p + 5p − 2q = p − 2q", "−3p was not multiplied with each term", "15p^{2} − 6pq"],
        ["2. 2(x − 1) + 3(x + 4) = 2x − 1 + 3x + 4 = 5x + 3", "Only the first term inside each bracket was multiplied", "2x − 2 + 3x + 12 = 5x + 10"],
        ["3. y + 2(y + 2) = (y + 2)^{2} = y^{2} + 4y + 4", "y + 2(y + 2) is not (y + 2)^{2}", "y + 2y + 4 = 3y + 4"],
        ["4. (5m + 6n)^{2} = 25m^{2} + 36n^{2}", "The middle term 2ab was missed", "25m^{2} + 60mn + 36n^{2}"],
        ["5. (−q + 2)^{2} = q^{2} − 4q + 4", "No mistake", "q^{2} − 4q + 4"],
        ["6. 3a(2b × 3c) = 6ab × 9ac = 54a^{2}bc", "3a was multiplied with both factors of a product", "3a × 6bc = 18abc"],
        ["7. [1|2](10s − 6) + 3 = 5s − 3 + 3 = 5s", "No mistake", "5s"],
        ["8. 5w^{2} + 6w = 11w^{2}", "5w^{2} and 6w are not like terms", "5w^{2} + 6w (cannot be simplified)"],
        ["9. 2a^{3} + 3a^{3} + 6a^{2}b + 6ab^{2} = 5a^{3} + 12a^{2}b^{2}", "Unlike terms 6a^{2}b and 6ab^{2} were added", "5a^{3} + 6a^{2}b + 6ab^{2}"],
        ["10. (x + 2)(x + 5) = x^{2} + 7x + 10", "No mistake", "x^{2} + 7x + 10"],
        ["11. (a + 2)(b + 4) = ab + 8", "The middle terms 4a and 2b were missed", "ab + 4a + 2b + 8"],
        ["12. ab^{2} + a^{2}b + a^{2}b^{2} = ab(a + b + ab)", "No mistake", "ab(b + a + ab)"],
      ] },
    ],
  },
];
