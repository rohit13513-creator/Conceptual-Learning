import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./npNotesA";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 4), Number Play.
// Topics 12 to 16: divisibility by 11, by 6 and 24, digital roots (two topics), digits in disguise.

export const NP_C: CTopic[] = [
  {
    id: "np12", category: "Quick checks", title: "Divisibility by 11", heading: "Alternately 1 More, 1 Less",
    sub: "Excess minus shortfall.",
    blocks: [
      { t: "p", s: "The place values are **alternately 1 more and 1 less** than a multiple of 11." },
      { t: "table", head: ["Place value", "As a multiple of 11", "Position"], rows: [["1", "11 × 0 + 1", "1 more"], ["10", "11 × 1 − 1", "1 less"], ["100", "11 × 9 + 1", "1 more"], ["1000", "11 × 91 − 1", "1 less"], ["10000", "11 × 909 + 1", "1 more"]] },
      { t: "dia", id: "np_eleven_places" },
      { t: "h", s: "Three steps" },
      { t: "ol", items: ["Add the digits in the places that are 1 more (units, hundreds, ten-thousands, …): the **excess**.", "Add the digits in the places that are 1 less (tens, thousands, lakhs, …): the **shortfall**.", "Find (excess) − (shortfall). If it is 0 or a multiple of 11, the number is divisible by 11; otherwise it gives the remainder."] },
      { t: "key", title: "Divisibility rule for 11", s: "A number is divisible by 11 if the difference between the two sums is **0 or a multiple of 11**. **Alternating-sign method:** put + and − signs alternately before the digits, starting with + at the units digit, and evaluate. It is the same method." },
      ex(6, "Check 320185 for divisibility by 11.", ["Excess (units, hundreds, ten-thousands): 5 + 1 + 2 = 8", "Shortfall (tens, thousands, lakhs): 8 + 0 + 3 = 11", "8 − 11 = −3: 3 short of a multiple of 11, that is, 8 more"], "not divisible; remainder 8"),
      { t: "dia", id: "np_eleven_320185" },
      ex(7, "Check 328105 using alternating signs.", ["−3 + 2 − 8 + 1 − 0 + 5 = −3", "−3 means 3 short of a multiple of 11"], "not divisible; remainder 11 − 3 = 8"),
      { t: "qa", title: "Questions 29 and 30", items: [["Since 400 is 4 more than a multiple of 11, 60 is 6 less and 2 is 2 more, is 462 divisible by 11? What is a general method?", "Excess 4 + 2 = 6 and shortfall 6: 6 − 6 = 0, so 462 is divisible by 11 (462 = 11 × 42). General method: (sum of digits in the odd places from the right) − (sum of digits in the even places) must be 0 or a multiple of 11."], ["If this difference is 11 or a multiple of 11, what does it say about the remainder?", "The remainder is 0; the number is divisible by 11."]] },
      { t: "qa", title: "Questions 31 and 32", items: [["Find whether 158, 841, 481, 5529, 90904, 857076 are divisible by 11, and the remainder if not.", "(i) 8 − 5 + 1 = 4: remainder 4. (ii) 1 − 4 + 8 = 5: remainder 5. (iii) 1 − 8 + 4 = −3: remainder 8. (iv) 9 − 2 + 5 − 5 = 7: remainder 7. (v) 4 − 0 + 9 − 0 + 9 = 22: divisible. (vi) 6 − 7 + 0 − 7 + 5 − 8 = −11: divisible."], ["Is the alternating-sign procedure similar to or different from the method just before?", "It is the **same method**: the + digits are the ‘1 more’ places and the − digits are the ‘1 less’ places."]] },
    ],
  },
  {
    id: "np13", category: "Quick checks", title: "Divisibility by 6 and 24", heading: "Splitting the Divisor Into Parts With No Common Factor",
    sub: "Why 3 and 8 test 24, but 4 and 6 do not.",
    blocks: [
      { t: "ul", items: ["**By 6:** a number is divisible by 6 if it is divisible by both **2 and 3** (6 = 2 × 3, with no common factor).", "**By 24:** check divisibility by **3 and by 8** (24 = 3 × 8, with no common factor).", "Checking 4 and 6 is **not enough** for 24, because 4 = 2 × 2 and 6 = 2 × 3 share the factor 2, and their LCM is only 12. For example, 12 is divisible by 4 and 6 but not by 24.", "Shortcuts exist for every number up to 100 and some beyond."] },
      { t: "dia", id: "np_factor_tokens" },
      { t: "dia", id: "np_venn_46" },
      { t: "qa", title: "Questions 33 and 34", items: [["Use the shortcuts for 2 and 3 on 38, 225, 186, 64 and divide each by 6 to verify.", "38: even, digit sum 11, so not divisible by 6 (38 = 6 × 6 + 2). 225: odd, so not divisible (225 = 6 × 37 + 3). 186: even, digit sum 15, so divisible (186 = 6 × 31). 64: even, digit sum 10, so not divisible (64 = 6 × 10 + 4)."], ["Explain using prime factorisation why checking 3 and 8 works for 24, but checking 4 and 6 is not sufficient.", "24 = 2 × 2 × 2 × 3. A number divisible by 8 has 2 × 2 × 2, and by 3 has 3, so it has all of 24. A number divisible by 4 (2 × 2) and by 6 (2 × 3) is sure to have only 2 × 2 × 3 = 12, not the third 2."]] },
      { t: "h", s: "Question 35: the divisibility table" },
      { t: "p", s: "Quick way: use the shortcuts for 2, 3, 5, 9, 10 and 11, and the last 2 or 3 digits for 4 and 8. For 6 you need both 2 and 3." },
      { t: "dia", id: "np_div_grid" },
      { t: "dia", id: "np_div_summary" },
    ],
  },
  {
    id: "np14", category: "Digital roots", title: "Digital Roots", heading: "Adding Digits Again and Again",
    sub: "A single digit that stands for the whole number.",
    blocks: [
      { t: "key", title: "Digital root", s: "The single digit obtained by **adding the digits of a number again and again**. For example, 489710 gives 29, then 11, then **2**." },
      { t: "dia", id: "np_root_steps" },
      { t: "ul", items: ["The digital root is the **remainder when the number is divided by 9**. A digital root of **9** means remainder 0 (a multiple of 9).", "**History:** Aryabhata II (c. 950 CE), in his Mahāsiddhānta, described this method. It was used to **check arithmetic calculations**."] },
      { t: "qa", title: "Question 36", items: [["What property will this digital root have?", "It equals the remainder when the number is divided by 9, with 9 standing for remainder 0."]] },
    ],
  },
  {
    id: "np15", category: "Digital roots", title: "Digital Root Patterns", heading: "Cycles Round a Wheel of Nine",
    sub: "Figure it Out: Questions 37 to 44.",
    blocks: [
      { t: "qa", title: "Question 37", items: [["Between 600 and 700, which numbers have the digital root (i) 5 (ii) 7 (iii) 3?", "(i) 608, 617, 626, 635, 644, 653, 662, 671, 680, 689, 698. (ii) 601, 610, 619, 628, 637, 646, 655, 664, 673, 682, 691. (iii) 606, 615, 624, 633, 642, 651, 660, 669, 678, 687, 696."]] },
      { t: "dia", id: "np_cycle9" },
      { t: "qa", title: "Question 38", items: [["Write the digital roots of any 12 consecutive numbers. What is observed?", "For 20 to 31: 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4. The roots go up by 1 and repeat in a **cycle of 9**: 1, 2, …, 9, 1, 2, …"]] },
      { t: "dia", id: "np_root_wheel" },
      { t: "qa", title: "Question 39", items: [["Find the digital roots of consecutive multiples of (i) 3 (ii) 4 (iii) 6. What are the roots of numbers 1 more than a multiple of 6? Explain the patterns.", "(i) 3, 6, 9, 3, 6, 9, … (ii) 4, 8, 3, 7, 2, 6, 1, 5, 9, 4, … (iii) 6, 3, 9, 6, 3, 9, … Numbers 1 more than a multiple of 6 (7, 13, 19, 25, …) have roots 7, 4, 1, 7, 4, 1, … Adding a number to another adds its digital root (cycling after 9); for example, adding 4 each time moves the root on by 4."]] },
      { t: "qa", title: "Question 40: the riddle", items: [["I am made of digits, each the tiniest odd digit; my digits count, their sum and my root all equal the largest odd single digit. What is my number?", "Every digit is the smallest odd digit, 1; the count of digits, their sum and the root all equal 9, the largest odd single digit. The number is **111111111** (eleven crore eleven lakh eleven thousand one hundred eleven)."]] },
      { t: "qa", title: "Questions 41 to 44", items: [["The digital root of an 8-digit number is 5. What is the digital root of 10 more than that number?", "10 = 9 + 1, so adding 10 adds 1 to the root: **6** (for example, 40000001 has root 5 and 40000011 has root 6)."], ["Write any number and keep adding 11. What are the digital roots of this sequence?", "Starting from 10: 10, 21, 32, 43, 54, 65, 76, 87, 98, 109, … have roots 1, 3, 5, 7, 9, 2, 4, 6, 8, 1, … Since 11 = 9 + 2, each step adds 2 to the root, and all nine roots appear before the pattern repeats."], ["What is the digital root of 9a + 36b + 13?", "9a + 36b + 13 = 9(a + 4b + 1) + 4, which is 4 more than a multiple of 9. The digital root is **4**."], ["Make conjectures about (i) the parity of a number and its digital root (ii) the digital root and the remainder on division by 3 or 9.", "(i) There is no fixed link: 12 (even) has root 3 and 21 (odd) has root 3. (ii) Divided by 9, the remainder is the digital root (0 when the root is 9). Divided by 3: roots 3, 6, 9 give remainder 0; roots 1, 4, 7 give remainder 1; roots 2, 5, 8 give remainder 2."]] },
    ],
  },
  {
    id: "np16", category: "Digits in disguise", title: "Digits in Disguise", heading: "Cryptarithms: Letters Standing for Digits",
    sub: "Solving with place value, carries, size and parity.",
    blocks: [
      { t: "key", title: "Cryptarithm", s: "A sum or product in which **each letter stands for a digit**. Each digit is shown by at most one letter, and the **first digit of a number is never 0**." },
      { t: "p", s: "They are solved using place value, units digits, carrying, the size of the answer and parity." },
      ex(8, "Solve PQ × 8 = RS.", ["A 2-digit number times 8 must stay a 2-digit number, so PQ is at most 12 (13 × 8 = 104)", "10 × 8 = 80 repeats the units digit 0, and 11 has P = Q", "12 × 8 = 96"], "P = 1, Q = 2, R = 9, S = 6"),
      ex(9, "Solve GH × H = 9K, choosing from 11 × 9 = 99, 12 × 8 = 96, 46 × 2 = 92, 24 × 4 = 96, 47 × 2 = 94, 31 × 3 = 93, 16 × 6 = 96.", ["The multiplier must equal the units digit of GH: only 24 × 4 and 16 × 6 fit", "16 × 6 = 96 gives K = 6 = H, which is not allowed", "24 × 4 = 96"], "G = 2, H = 4, K = 6"),
      ex(10, "Solve BYE × 6 = RAY.", ["The product has 3 digits, so B = 1 (200 × 6 = 1200 is too big)", "Y cannot be 7 or more (170 × 6 = 1020), and Y is even (it is the units digit of a multiple of 6)", "E × 6 must end in Y; trying the cases gives E = 5, Y = 0", "105 × 6 = 630"], "B = 1, Y = 0, E = 5, R = 6, A = 3"),
      { t: "dia", id: "np_crypt" },
      { t: "qa", title: "Question 45", items: [["Solve (i) A1 + 1B = B0", "1 + B ends in 0, so B = 9; then A + 1 + 1 (carry) = 9, so A = 7: 71 + 19 = 90."], ["(ii) AB + 37 = 6A", "B + 7 ends in A, and A + 3 (+ carry) = 6; B = 5 and A = 2: 25 + 37 = 62."], ["(iii) ON + ON + ON = PO", "3 × ON = PO; three answers work: 17 × 3 = 51, 24 × 3 = 72, 31 × 3 = 93."], ["(iv) QR + QR + QR = PRR", "3 × R ends in R, so R = 0 or 5. R = 0 would need 3 × Q to end in 0, impossible for Q from 1 to 9, so R = 5. Then 85 × 3 = 255: Q = 8, R = 5, P = 2."]] },
      { t: "qa", title: "Question 46", items: [["(i) UT × 3 = PUT", "50 × 3 = 150: U = 5, T = 0, P = 1."], ["(ii) AB × 5 = BC", "19 × 5 = 95: A = 1, B = 9, C = 5."], ["(iii) L2N × 2 = 2NP", "Two answers: 124 × 2 = 248 (L = 1, N = 4, P = 8) and 125 × 2 = 250 (L = 1, N = 5, P = 0)."], ["(iv) XY × 4 = ZX", "23 × 4 = 92: X = 2, Y = 3, Z = 9."], ["(v) PP × QQ = PRP", "Q = 1 and three answers: 22 × 11 = 242, 33 × 11 = 363, 44 × 11 = 484."], ["(vi) JK × 6 = KKK", "74 × 6 = 444: J = 7, K = 4."]] },
    ],
  },
];
