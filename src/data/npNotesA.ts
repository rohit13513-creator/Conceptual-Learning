import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 4), Number Play.
// Topics 1 to 5: sums of consecutive numbers, signs between four numbers, parity, breaking even, pairs to make fours.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power. The divide sign is not used.
// A letter touching a digit would be turned into a subscript (A1 would show as A with a small 1), so every text goes through fixAll()
// in npNotesAll.ts, which puts a hair space between them (in digit puzzles such as A 1 + 1 B = B 0).

/** a solved example with the number it has in the teacher's notes */
export const ex = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const NP_A: CTopic[] = [
  {
    id: "np1", category: "Consecutive sums", title: "Sums of Consecutive Numbers", heading: "Numbers That Follow One After Another",
    sub: "Which numbers are a sum of numbers in a row?",
    blocks: [
      { t: "ul", items: ["**Consecutive numbers:** numbers that follow one after another without a gap, e.g. 3, 4, 5, 6."] },
      { t: "dia", id: "np_consec" },
      { t: "ul", items: ["**Some numbers as sums of consecutive numbers:** 7 = 3 + 4; 10 = 1 + 2 + 3 + 4; 12 = 3 + 4 + 5.", "15 can be written **three ways:** 15 = 7 + 8 = 4 + 5 + 6 = 1 + 2 + 3 + 4 + 5.", "**Every odd number** is a sum of two consecutive numbers: 2n + 1 = n + (n + 1)."] },
      { t: "key", title: "Which numbers can be written this way?", s: "The **powers of 2** (1, 2, 4, 8, 16, 32, …) cannot be written as a sum of two or more consecutive natural numbers. **All other numbers can.** A number can be written in **more than one way** when it has more than one odd factor greater than 1: 15 has odd factors 3, 5 and 15, so it has three ways." },
      { t: "dia", id: "np_pow2map" },
      { t: "qa", title: "Question 1", items: [["Can every natural number be written as a sum of consecutive numbers? Which numbers can be written in more than one way?", "No. The powers of 2 (1, 2, 4, 8, 16, …) cannot be written as a sum of two or more consecutive numbers. Numbers with more than one odd factor greater than 1 have more than one way, e.g. 9 = 4 + 5 = 2 + 3 + 4 and 15 = 7 + 8 = 4 + 5 + 6 = 1 + 2 + 3 + 4 + 5."], ["Can all even numbers be written as a sum of consecutive numbers?", "No. 6 = 1 + 2 + 3 and 10 = 1 + 2 + 3 + 4 work, but 8 and 16 do not."], ["Can 0 be written as a sum of consecutive numbers?", "Yes, if negative numbers are allowed: 0 = (−1) + 0 + 1 = (−2) + (−1) + 0 + 1 + 2."]] },
    ],
  },
  {
    id: "np2", category: "Consecutive sums", title: "Signs Between Four Numbers", heading: "Plus or Minus: Eight Expressions",
    sub: "A pattern that holds for any four consecutive numbers.",
    blocks: [
      { t: "p", s: "Put **+** or **−** between four numbers a, b, c, d. Each of the 3 gaps has 2 choices, so there are 2 × 2 × 2 = **8 expressions** of the form a ± b ± c ± d." },
      { t: "dia", id: "np_signs_tree" },
      { t: "table", head: ["Expression", "Value", "Expression", "Value"], rows: [["3 + 4 + 5 + 6", "18", "3 − 4 + 5 + 6", "10"], ["3 + 4 + 5 − 6", "6", "3 − 4 + 5 − 6", "−2"], ["3 + 4 − 5 + 6", "8", "3 − 4 − 5 + 6", "0"], ["3 + 4 − 5 − 6", "−4", "3 − 4 − 5 − 6", "−12"]] },
      { t: "p", s: "For any four consecutive numbers n, n + 1, n + 2, n + 3, the eight values are 4n + 6, 2n, 2n + 2, 2n + 4, −2n − 6, −4, −2 and 0." },
      { t: "dia", id: "np_signs_values" },
      { t: "key", title: "The pattern", s: "The values **0, −2 and −4** appear for every set of four consecutive numbers, and **every value is even**." },
      { t: "qa", title: "Question 2", items: [["Take any 4 consecutive numbers, place + and − signs in between in the 8 different ways and evaluate. Do the patterns occur whichever 4 numbers are chosen? Is there a way to find out by reasoning?", "For 5, 6, 7, 8 the values are 26, 10, 12, −4, 14, −2, 0, −16. For 10, 11, 12, 13 they are 46, 20, 22, −4, 24, −2, 0, −26. Every value is even, and 0, −2 and −4 always appear. Reasoning with n, n + 1, n + 2, n + 3: n − (n + 1) − (n + 2) + (n + 3) = 0; n − (n + 1) + (n + 2) − (n + 3) = −2; n + (n + 1) − (n + 2) − (n + 3) = −4, whatever n is."]] },
    ],
  },
  {
    id: "np3", category: "Parity", title: "Parity", heading: "Odd or Even, and Why It Stays",
    sub: "Three ways to see that switching a sign never changes the parity.",
    blocks: [
      { t: "ul", items: ["**Parity:** whether a number is even or odd. Negative numbers with a factor 2 (−2, −4, −6, …) are also even."] },
      { t: "dia", id: "np_parity_rules" },
      { t: "key", title: "Rules of parity", s: "odd ± odd = **even**; even ± even = **even**; odd ± even = **odd**." },
      { t: "p", s: "All the expressions a ± b ± c ± d have the **same parity**, for any four numbers. This can be shown in three ways:" },
      { t: "ol", items: ["**Switching a sign:** changing +b to −b changes the value by (a + b − c − d) − (a − b − c − d) = 2b, an even number. Two numbers that differ by an even number have the same parity. Changing −c to +c changes the value by 2c, also even.", "**Parity rules:** a + b and a − b have the same parity, so a ± b ± c and then a ± b ± c ± d all have the same parity.", "**Token model:** changing the sign of b turns b positive tokens into b negative tokens, so the total changes by b + b = 2b tokens, an even number."] },
      { t: "dia", id: "np_token" },
      { t: "note", title: "Any number of numbers", s: "This is true for any number of numbers, not only four, since each sign switch changes the value by an even amount." },
      { t: "qa", title: "Questions 3 and 4", items: [["Replace any negative sign in a + b − c − d with a positive sign and find the difference between the two numbers. What can be concluded?", "Changing −c to +c: (a + b + c − d) − (a + b − c − d) = 2c, an even number. So switching any sign keeps the parity the same, and all 8 expressions have the same parity."], ["Is the phenomenon of all the expressions having the same parity limited to taking 4 numbers?", "No. For any number of numbers, every sign switch changes the value by twice a number, which is even, so all the expressions have the same parity."]] },
    ],
  },
  {
    id: "np4", category: "Parity", title: "Breaking Even", heading: "Is the Expression Always Even?",
    sub: "Testing algebraic expressions with parity rules.",
    blocks: [
      { t: "key", title: "Even expression", s: "An expression whose value is **even for every integer value** of its letters. It can be written as 2 × (something)." },
      { t: "p", s: "**Testing an expression:** for each letter, think of even and odd values and use the parity rules (even × anything = even; odd × odd = odd)." },
      ex(1, "Show that 4m + 2q is always even.", ["4m and 2q are both even for any integers m and q, so their sum is even", "Also 4m + 2q = 2(2m + q), so 2 is a factor", "For example, m = 4, q = −9: 4 × 4 + 2 × (−9) = −2, which is even"], "always even"),
      ex(2, "Is x^{2} + 2 always even?", ["x^{2} is even when x is even, and odd when x is odd", "x = 6: 36 + 2 = 38 (even); x = 3: 9 + 2 = 11 (odd)"], "not always even"),
      { t: "qa", title: "Questions 5 to 7", items: [["Without computing, which of these are even: 43 + 37, 672 − 348, 4 × 347 × 3, 708 − 477, 809 + 214, 119 × 303, 5^{133}, 543 − 479?", "**Even:** 43 + 37 (odd + odd), 672 − 348 (even − even), 4 × 347 × 3 (has the factor 4), 543 − 479 (odd − odd). **Odd:** 708 − 477 (even − odd), 809 + 214 (odd + even), 119 × 303 (odd × odd), 5^{133} (a product of odd numbers)."], ["Which of 2a + 2b, 3g + 5h, 4m + 2n, 2u − 4v, 13k − 5k, 6m − 3n, b^{2}, x + 1, 4k × 3j, 2 + 2 give an even number for any integer values? Give examples and non-examples.", "**Always even:** 2a + 2b = 2(a + b); 4m + 2n = 2(2m + n); 2u − 4v = 2(u − 2v); 13k − 5k = 8k; 4k × 3j = 12kj; 2 + 2 = 4. **Sometimes even:** 3g + 5h (g = 1, h = 1 gives 8, even; g = 1, h = 2 gives 13, odd); 6m − 3n (n = 2 gives 6m − 6, even; m = 1, n = 1 gives 3, odd); b^{2} (b = 4 gives 16, even; b = 3 gives 9, odd); x + 1 (x = 3 gives 4, even; x = 2 gives 3, odd)."], ["Write a few algebraic expressions which always give an even number.", "2n, 6a + 4b, 10k − 2, 2(x + y), n(n + 1), n^{2} + n."]] },
    ],
  },
  {
    id: "np5", category: "Parity", title: "Pairs to Make Fours", heading: "Multiples of 4 and the Rest",
    sub: "A second parity: remainders on division by 4.",
    blocks: [
      { t: "ul", items: ["There are two kinds of even numbers: **multiples of 4** (form 4p, remainder 0 when divided by 4) and even numbers that are **not** multiples of 4 (form 4p + 2, remainder 2)."] },
      { t: "p", s: "The sum of two even numbers falls in three cases:" },
      { t: "table", head: ["Case", "Algebra", "Result", "Example"], rows: [["Both multiples of 4", "4p + 4q = 4(p + q)", "multiple of 4", "12 + 16 = 28"], ["Both of the form 4p + 2", "(4p + 2) + (4q + 2) = 4(p + q + 1)", "multiple of 4, as 2 + 2 = 4", "2 + 6 = 8; 22 + 6 = 28"], ["One of each", "4p + (4q + 2) = 4(p + q) + 2", "not a multiple of 4: remainder 2", "12 + 6 = 18"]] },
      { t: "dia", id: "np_fours" },
      { t: "key", title: "Just like parity", s: "A **multiple of 4** acts like an **even** number and **4p + 2** acts like an **odd** number: two of the same kind give a multiple of 4, two of different kinds give a remainder of 2." },
      { t: "dia", id: "np_parity_fours" },
    ],
  },
];
