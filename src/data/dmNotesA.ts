import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 6), We Distribute, Yet Things Multiply.
// Topics 1 to 5: the distributive property, increase in a product, expanding, Figure it Out 1, fast multiplication.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.
// Every text goes through fixAll() in dmNotesAll.ts, which keeps a letter and a digit apart (so that nothing shows as a subscript).

/** a solved example with the number it has in the teacher's notes */
export const exm = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const DM_A: CTopic[] = [
  {
    id: "dm1", category: "Distributive property", title: "The Distributive Property", heading: "Multiplying a Sum Part by Part",
    sub: "a(b + c) = ab + ac and its history.",
    blocks: [
      { t: "ul", items: ["**Distributive property (of multiplication over addition):** multiplying a number by a sum is the same as multiplying it by each part and adding the results.", "a(b + c) means a × (b + c); the × sign is usually skipped before or after brackets, just as in 5a or xy.", "By commutativity, (a + b)c = c(a + b) = ca + cb = ac + bc.", "It also works with subtraction and with more than two terms, e.g. a(b − c + d) = ab − ac + ad.", "It holds for all integers, so every result below is true for negative numbers too."] },
      { t: "eq", lines: ["a(b + c) = ab + ac"] },
      { t: "dia", id: "dm_fig1" },
      { t: "note", title: "Fig. 1", s: "Area pictures of a(b + c) and (a + m)(b + n): the whole rectangle is the sum of its parts." },
      { t: "h", s: "A Pinch of History" },
      { t: "ul", items: ["**Khaṇḍa-guṇanam (multiplication by parts):** Brahmagupta's name for the distributive property, in his Brāhmasphuṭasiddhānta (verse 12.55); it is the first clear statement of the property.", "His verse says: break the multiplier into parts whose sum equals it, multiply the multiplicand by each part, and add the results; this is (a + b)c = ac + bc.", "Earlier, **Euclid** (in geometric form) and **Āryabhaṭa** (in algebraic form) used it without stating it; it was also used in ancient Egypt, Mesopotamia, Greece and China.", "In verse 12.56, Brahmagupta gave fast multiplication methods based on it, called **iṣṭa-guṇana**; Sridharacharya (750 CE) and Bhaskaracharya (Lilavati, 1150 CE) also wrote about them."] },
      { t: "dia", id: "dm_history" },
    ],
  },
  {
    id: "dm2", category: "Increase in a product", title: "Increase in a Product", heading: "How Much Does a Product Change?",
    sub: "One number or both change: the distributive property answers at once.",
    blocks: [
      { t: "p", s: "**Change in a product:** how much a product ab changes when a or b (or both) change. The distributive property gives it at once." },
      { t: "dia", id: "dm_increase" },
      { t: "key", title: "Both numbers increased by 1", s: "(a + 1)(b + 1) = (a + 1)b + (a + 1) × 1 = ab + a + b + 1, so the product increases by **a + b + 1**." },
      exm(1, "For 23 × 27, find the increase in the product when 27 is increased by 1, and when both numbers are increased by 1.", ["23(27 + 1) = 23 × 27 + 23, so the product increases by 23", "(23 + 1)(27 + 1) = (23 + 1) × 27 + (23 + 1) × 1 = 23 × 27 + (27 + 23 + 1)", "So the product increases by 51", "Check: 24 × 28 = 672 and 23 × 27 = 621; 672 − 621 = 51 ✓"], "23 and 51"),
      { t: "qa", title: "Questions 1 to 4", items: [
        ["Consider 23 × 27. By how much does the product increase if (1) 23 is increased by 1 (2) 27 is increased by 1 (3) both are increased by 1? Is there a general pattern?", "(1) 24 × 27 = 23 × 27 + 27: increases by 27. (2) 23 × 28 = 23 × 27 + 23: increases by 23. (3) 24 × 28 = 23 × 27 + 27 + 23 + 1: increases by 51. In general, increasing a by 1 adds b; increasing b by 1 adds a; increasing both adds a + b + 1."],
        ["What would be obtained if (a + 1)(b + 1) is expanded by first taking (b + 1) as a single term?", "(a + 1)(b + 1) = a(b + 1) + 1(b + 1) = ab + a + b + 1, the same result."],
        ["When one number is increased by 1 and the other decreased by 1, will the product always increase? Find 3 examples where the product decreases.", "No. The change is b − a − 1, which is negative when b is not more than a. a = 5, b = 3: 15 becomes 6 × 2 = 12 (decreases by 3). a = 10, b = 10: 100 becomes 11 × 9 = 99 (decreases by 1). a = 7, b = 2: 14 becomes 8 × 1 = 8 (decreases by 6)."],
        ["What happens when a and b are negative integers? Check with a = −5, b = 8 and a = −4, b = −5.", "a = −5, b = 8: ab = −40 and the new product is (−4) × 7 = −28; the change b − a − 1 is 8 + 5 − 1, that is 12 ✓. a = −4, b = −5: ab = 20 and (−3) × (−6) = 18; the change is −5 + 4 − 1, that is −2 ✓. The identities hold for negative integers too."],
      ] },
    ],
  },
  {
    id: "dm3", category: "Identity 1", title: "Identity 1 and Expanding", heading: "Each Term Meets Each Term",
    sub: "Expanding brackets, like terms, examples 2 to 4.",
    blocks: [
      { t: "key", title: "Identity", s: "A statement that two algebraic expressions are equal **for every value** of their letter-numbers, e.g. a(b + 8) = ab + 8a." },
      { t: "key", title: "Identity 1", s: "(a + m)(b + n) = ab + an + mb + mn. **Rule:** multiply each term of the first bracket by each term of the second, and add; the signs follow the rules of integer multiplication." },
      { t: "dia", id: "dm_identity1" },
      { t: "dia", id: "dm_expand" },
      { t: "ul", items: ["(a + u)(b − v) = ab + ub − av − uv.", "(a − u)(b + v) = ab − ub + av − uv.", "(a − u)(b − v) = ab − ub − av + uv.", "**Like terms:** terms having exactly the same letter-numbers (e.g. a^{2}b and 2a^{2}b); only like terms can be added into a single term."] },
      exm(2, "Expand [3a|2](a − b + [1|5]).", ["[3a|2] × a = [3|2]a^{2};  [3a|2] × b = [3|2]ab;  [3a|2] × [1|5] = [3|10]a", "Answer: [3|2]a^{2} − [3|2]ab + [3|10]a", "No two terms are like terms (a^{2}, ab, a), so no further simplification is possible"], "[3|2]a^{2} − [3|2]ab + [3|10]a"),
      exm(3, "Expand (a + b)(a + b).", ["(a + b)a + (a + b)b = a^{2} + ba + ab + b^{2}", "ba and ab are like terms: ba + ab = 2ab", "Answer: a^{2} + 2ab + b^{2}"], "a^{2} + 2ab + b^{2}"),
      exm(4, "Expand (a + b)(a^{2} + 2ab + b^{2}).", ["= (a + b)a^{2} + (a + b) × 2ab + (a + b)b^{2}", "= a^{3} + a^{2}b + 2a^{2}b + 2ab^{2} + ab^{2} + b^{3}", "Add like terms: a^{2}b + 2a^{2}b = 3a^{2}b and 2ab^{2} + ab^{2} = 3ab^{2}"], "a^{3} + 3a^{2}b + 3ab^{2} + b^{3}"),
      { t: "qa", title: "Questions 5 to 7", items: [
        ["Use Identity 1 to find how the product changes when (i) one number is decreased by 2 and the other increased by 3; (ii) both numbers are decreased, one by 3 and the other by 4. Verify without converting subtractions to additions.", "(i) (a − 2)(b + 3) = ab + 3a − 2b − 6: the product changes by 3a − 2b − 6. (ii) (a − 3)(b − 4) = ab − 4a − 3b + 12: the product changes by −4a − 3b + 12. Directly: (a − 2)(b + 3) = (a − 2) × b + (a − 2) × 3 = ab − 2b + 3a − 6 ✓ and (a − 3)(b − 4) = (a − 3) × b − (a − 3) × 4 = ab − 3b − 4a + 12 ✓."],
        ["Can a^{2} and a be added to get a single term?", "No, they are not like terms (a^{2} and a are different letter-numbers)."],
        ["Expand (i) (a − u)(b + v) (ii) (a − u)(b − v).", "(i) ab − ub + av − uv  (ii) ab − ub − av + uv"],
      ] },
    ],
  },
  {
    id: "dm4", category: "Figure it Out 1", title: "Figure it Out: Expand and Find the Pattern", heading: "Questions 8 to 12",
    sub: "The multiplication grid, six expansions and a pattern that never stops.",
    blocks: [
      { t: "dia", id: "dm_grid" },
      { t: "qa", title: "Question 8", items: [["Observe the multiplication grid. If the middle number of a 3 × 3 frame is pq, write the expressions for the other numbers.", "Moving up or down changes p by 1; moving left or right changes q by 1: (p − 1)(q − 1), (p − 1)q, (p − 1)(q + 1) in the top row; p(q − 1), pq, p(q + 1) in the middle; (p + 1)(q − 1), (p + 1)q, (p + 1)(q + 1) at the bottom."]] },
      { t: "qa", title: "Questions 9 to 11", items: [
        ["Expand: (i) (3 + u)(v − 3) (ii) [2|3](15 + 6a) (iii) (10a + b)(10c + d) (iv) (3 − x)(x − 6) (v) (−5a + b)(c + d) (vi) (5 + z)(y + 9)", "(i) 3v − 9 + uv − 3u  (ii) 10 + 4a  (iii) 100ac + 10ad + 10bc + bd  (iv) 3x − 18 − x^{2} + 6x = −x^{2} + 9x − 18  (v) −5ac − 5ad + bc + bd  (vi) 5y + 45 + yz + 9z"],
        ["Find 3 examples where the product of two numbers remains unchanged when one of them is increased by 2 and the other is decreased by 4.", "(a + 2)(b − 4) = ab − 4a + 2b − 8 = ab needs 2b = 4a + 8, that is, b = 2a + 4. Examples: a = 1, b = 6 (6 = 3 × 2); a = 2, b = 8 (16 = 4 × 4); a = 3, b = 10 (30 = 5 × 6)."],
        ["Expand (i) (a + ab − 3b^{2})(4 + b) (ii) (4y + 7)(y + 11z − 3).", "(i) 4a + 4ab − 12b^{2} + ab + ab^{2} − 3b^{3} = 4a + 5ab + ab^{2} − 12b^{2} − 3b^{3}  (ii) 4y^{2} + 44yz − 12y + 7y + 77z − 21 = 4y^{2} + 44yz − 5y + 77z − 21"],
      ] },
      { t: "dia", id: "dm_diffpattern" },
      { t: "qa", title: "Question 12", items: [["Expand (i) (a − b)(a + b) (ii) (a − b)(a^{2} + ab + b^{2}) (iii) (a − b)(a^{3} + a^{2}b + ab^{2} + b^{3}). Is there a pattern? What is the next identity? Check it by expanding.", "(i) a^{2} − b^{2}  (ii) a^{3} − b^{3}  (iii) a^{4} − b^{4} (the middle terms cancel in pairs). Next: (a − b)(a^{4} + a^{3}b + a^{2}b^{2} + ab^{3} + b^{4}) = a^{5} − b^{5}, which expanding confirms."]] },
    ],
  },
  {
    id: "dm5", category: "Fast multiplication", title: "Fast Multiplication", heading: "Multiplying by 11, 101, 1001, 99",
    sub: "Quick methods from the distributive property.",
    blocks: [
      { t: "p", s: "**Fast multiplication:** quick multiplying methods based on the distributive property, e.g. 11 = 10 + 1 and 101 = 100 + 1." },
      { t: "h", s: "Multiplying by 11" },
      { t: "ul", items: ["**Why it works:** dcba × 11 = dcba × 10 + dcba, so each digit of the answer is the sum of two neighbouring digits."] },
      { t: "eq", lines: ["dcba × 11 = d (c + d) (b + c) (a + b) a"] },
      { t: "ol", items: ["**Step 1:** write the units digit as it is.", "**Step 2:** going left, write the sum of each digit and the digit on its right (carry if the sum is 10 or more).", "**Step 3:** write the first digit (plus any carry) at the left end."] },
      { t: "dia", id: "dm_times11" },
      exm(5, "Find 3874 × 11 in one line.", ["Units: 4", "Next: 4 + 7 = 11, write 1, carry 1", "Next: 7 + 8 + 1 = 16, write 6, carry 1", "Next: 8 + 3 + 1 = 12, write 2, carry 1", "Left end: 3 + 1 = 4"], "42614"),
      { t: "h", s: "Multiplying by 101, 1001, 99 and 999" },
      { t: "ul", items: ["**Rule for 101:** dcba × 101 = dcba × 100 + dcba, so each digit is added to the digit two places to its left: d c (b + d) (a + c) b a.", "**Rule for 1001, 10001, …:** the number is added to itself shifted 3, 4, … places, e.g. dcba × 1001 = d c b (a + d) c b a and dcba × 10001 = d c b a d c b a.", "**Rule for 99, 999, …:** 99 = 100 − 1, so multiply by 100 and subtract the number (similarly for 999 = 1000 − 1)."] },
      { t: "dia", id: "dm_times101" },
      { t: "qa", title: "Questions 13 and 14", items: [
        ["Describe a general rule to multiply a number by 11 in one line, and evaluate (i) 94 × 11 (ii) 495 × 11 (iii) 3279 × 11 (iv) 4791256 × 11.", "Rule: keep the last and first digits; in between, write the sums of neighbouring digits, carrying as needed. (i) 9, 9 + 4 = 13, 4 gives 1034. (ii) 4, 4 + 9 = 13, 9 + 5 = 14, 5 gives 5445. (iii) 36069. (iv) 52703816."],
        ["Multiply 3874 by 101 in one line. What is a general rule for 101, 1001, 10001, …? Use it to find (i) 89 × 101 (ii) 949 × 101 (iii) 265831 × 1001 (iv) 1111 × 1001 (v) 9734 × 99 (vi) 23478 × 999.", "3874 × 101 = 387400 + 3874 = 391274. (i) 8900 + 89 = 8989  (ii) 94900 + 949 = 95849  (iii) 265831000 + 265831 = 266096831  (iv) 1111000 + 1111 = 1112111  (v) 973400 − 9734 = 963666  (vi) 23478000 − 23478 = 23454522."],
      ] },
    ],
  },
];
