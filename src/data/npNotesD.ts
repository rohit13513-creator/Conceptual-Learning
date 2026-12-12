import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./npNotesA";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 4), Number Play.
// Topics 17 to 22: mixed questions (two topics), practice examples (two topics), competition corner, mind map.

export const NP_D: CTopic[] = [
  {
    id: "np17", category: "Mixed questions", title: "Mixed Questions: Part 1", heading: "Figure it Out: Questions 47 to 54",
    sub: "Digits, remainders and multiples.",
    blocks: [
      { t: "qa", title: "Questions 47 and 48", items: [["If 31z5 is a multiple of 9, where z is a digit, what is z? Why are there two answers?", "The digit sum 3 + 1 + z + 5 = 9 + z must be a multiple of 9, so z = 0 or 9 (giving 3105 and 3195). There are two answers because a digit can be 0 or 9 and both add a multiple of 9."], ["Snehal takes a number that leaves remainder 8 when divided by 12 and another that is 4 short of a multiple of 12. He claims their sum is always a multiple of 8. Examine this.", "(12n + 8) + (12m − 4) = 12(n + m) + 4. This is a multiple of 8 only sometimes: 8 + 8 = 16 works, but 20 + 8 = 28 does not. So the claim is false (sometimes true)."]] },
      { t: "qa", title: "Questions 49 and 50", items: [["When is the sum of two multiples of 3 a multiple of 6, and when not? Generalise.", "3m + 3n = 3(m + n) is a multiple of 6 when m + n is even. Both odd multiples of 3 (3 + 9 = 12) or both even multiples (6 + 12 = 18) give a multiple of 6. One odd and one even multiple of 3 (3 + 6 = 9) does not."], ["Sreelatha says a multiple of 9 stays a multiple of 9 when its digits are reversed. (i) Is this true for any multiple of 9? (ii) Are other shuffles possible?", "(i) Yes: reversing does not change the digit sum. (ii) Yes, any shuffle works for the same reason; for example, 126 gives 216, 261, 612 and 621."]] },
      { t: "qa", title: "Questions 51 and 52", items: [["If 48a23b is a multiple of 18, list all possible pairs of values for a and b.", "Divisible by 2: b is even. Divisible by 9: 4 + 8 + a + 2 + 3 + b = 17 + a + b is a multiple of 9, so a + b = 1 or 10. Pairs (a, b): (1, 0), (8, 2), (6, 4), (4, 6), (2, 8)."], ["If 3p7q8 is divisible by 44, list all possible pairs of values for p and q.", "Divisible by 4: q8 must be divisible by 4, so q is even. Divisible by 11: (8 + 7 + 3) − (q + p) = 18 − (p + q) must be 0 or a multiple of 11, so p + q = 7 (p + q = 18 is impossible with q even). Pairs (p, q): (7, 0), (5, 2), (3, 4), (1, 6)."]] },
      { t: "qa", title: "Questions 53 and 54", items: [["Find three consecutive numbers such that the first is a multiple of 2, the second a multiple of 3 and the third a multiple of 4. Are there more? How often?", "2, 3, 4 works. The pattern repeats every LCM(2, 3, 4) = 12: 14, 15, 16; 26, 27, 28; … The first number is 12k + 2."], ["Write five multiples of 36 between 45,000 and 47,000.", "A multiple of 36 must be divisible by 4 (last two digits) and by 9 (digit sum). 45000 = 36 × 1250 is itself a multiple of 36, so the next one is 45036; keep adding 36. The five multiples: 45036, 45072, 45108, 45144, 45180."]] },
    ],
  },
  {
    id: "np18", category: "Mixed questions", title: "Mixed Questions: Part 2", heading: "Figure it Out: Questions 55 to 62",
    sub: "Always, sometimes or never; products of consecutive numbers; Venn diagrams.",
    blocks: [
      { t: "qa", title: "Questions 55 and 56", items: [["The middle number of 5 consecutive even numbers is 5p. Express the other four in terms of p.", "5p − 4, 5p − 2, 5p + 2, 5p + 4."], ["Write a 6-digit number divisible by 15 such that when the digits are reversed it is divisible by 6.", "Divisible by 15: it ends in 0 or 5; it must end in 5, since a reversed number cannot start with 0. The reversed number is divisible by 6: its last digit (the first digit of the original) is even, and the digit sum is a multiple of 3. For example, 200025: 200025 = 15 × 13335, and 520002 = 6 × 86667."]] },
      { t: "qa", title: "Question 57", items: [["Deepak claims some multiples of 11 stay multiples of 11 when doubled, but others do not. Is he right?", "If n = 11k, then 2n = 22k = 11 × 2k, which is always a multiple of 11. So the second part is false: **every** multiple of 11 stays a multiple of 11 when doubled."]] },
      { t: "qa", title: "Question 58: always, sometimes or never?", items: [["(i) The product of a multiple of 6 and a multiple of 3 is a multiple of 9.", "**Always:** 6m × 3n = 18mn = 9 × 2mn."], ["(ii) The sum of three consecutive even numbers is divisible by 6.", "**Always:** 2n + (2n + 2) + (2n + 4) = 6n + 6 = 6(n + 1)."], ["(iii) If abcdef is a multiple of 6, then badcef is a multiple of 6.", "**Always:** the digit sum and the units digit f are unchanged."], ["(iv) 8(7b − 3) − 4(11b + 1) is a multiple of 12.", "**Never:** 56b − 24 − 44b − 4 = 12b − 28 = 12(b − 3) + 8, which always leaves remainder 8."]] },
      { t: "qa", title: "Question 59", items: [["Choose any 3 numbers. When is their sum divisible by 3?", "Look at the remainders of the three numbers when divided by 3 (each is 0, 1 or 2). The sum is divisible by 3 when the remainders are all the same (0, 0, 0 or 1, 1, 1 or 2, 2, 2) or all different (0, 1, 2). In general, the sum is divisible by 3 exactly when the sum of the remainders is 0, 3 or 6."]] },
      { t: "dia", id: "np_three_rem" },
      { t: "qa", title: "Question 60", items: [["Is the product of two consecutive integers always a multiple of 2? What about three (multiple of 6)? Four? Five?", "Two: yes, one of them is even. Three: yes, a multiple of 6, since one is even and one is a multiple of 3. Four: always a multiple of 24 (it contains a multiple of 4, another even number and a multiple of 3). Five: always a multiple of 120 (= 1 × 2 × 3 × 4 × 5)."]] },
      { t: "dia", id: "np_consec_product" },
      { t: "qa", title: "Questions 61 and 62", items: [["Solve (i) EF × E = GGG", "GGG = G × 111 = G × 3 × 37, so EF = 37 and E = 3: 37 × 3 = 111 (E = 3, F = 7, G = 1)."], ["(ii) WOW × 5 = MEOW", "575 × 5 = 2875: W = 5, O = 7, M = 2, E = 8."], ["Which Venn diagram shows the multiples of 4, 8 and 32?", "Every multiple of 32 is a multiple of 8, and every multiple of 8 is a multiple of 4. So the circles are nested: 32 inside 8 inside 4."]] },
      { t: "dia", id: "np_venn_nested" },
    ],
  },
  {
    id: "np19", category: "Practice", title: "Practice Examples: Types 1 and 2", heading: "Parity, and Always-Sometimes-Never",
    sub: "Questions in this chapter are mainly of five types.",
    blocks: [
      { t: "ol", items: ["Parity of expressions.", "Always, sometimes or never.", "Remainder problems.", "Missing digits for divisibility.", "Cryptarithms."] },
      { t: "h", s: "Type 1: parity of expressions" },
      { t: "key", title: "Method", s: "Take out a factor 2, or use the parity rules for each part." },
      ex(11, "Is 6x + 10y + 3 even or odd?", ["6x + 10y = 2(3x + 5y) is even", "Even + 3 is odd"], "always odd"),
      ex(12, "Is n^{2} + n always even?", ["n^{2} + n = n(n + 1), the product of two consecutive numbers", "One of them is even"], "always even"),
      { t: "h", s: "Type 2: always, sometimes or never" },
      { t: "key", title: "Method", s: "Write the numbers with letters (multiples as 6a, remainders as 6a + r). If the result always has the factor, it is always true; otherwise find one example and one non-example." },
      ex(13, "The sum of two odd numbers is a multiple of 4. Always, sometimes or never?", ["(2a + 1) + (2b + 1) = 2(a + b + 1)", "3 + 5 = 8 (a multiple of 4); 3 + 3 = 6 (not)"], "sometimes true"),
      ex(14, "The product of two consecutive even numbers is a multiple of 8. Always, sometimes or never?", ["2n × (2n + 2) = 4n(n + 1)", "n(n + 1) is even, so the product is 4 × even = a multiple of 8", "For example, 4 × 6 = 24"], "always true"),
    ],
  },
  {
    id: "np20", category: "Practice", title: "Practice Examples: Types 3, 4 and 5", heading: "Remainders, Missing Digits and Cryptarithms",
    sub: "Examples 15 to 19.",
    blocks: [
      { t: "h", s: "Type 3: remainder problems" },
      { t: "key", title: "Method", s: "Write the number as d × k + r. For several divisors with the same remainder (or the same ‘shortage’), use the **LCM**." },
      ex(15, "Find the smallest number that leaves remainder 1 when divided by 2, 3, 4, 5 and 6.", ["The number minus 1 is a common multiple of 2, 3, 4, 5, 6", "LCM = 60, so the number is 60 + 1", "Check: 61 = 60 + 1"], "61"),
      ex(16, "A number leaves remainder 4 when divided by 9. What remainder does 5 times the number leave?", ["Number = 9k + 4, so 5 times it = 45k + 20 = 9(5k + 2) + 2"], "remainder 2"),
      { t: "h", s: "Type 4: missing digits for divisibility" },
      { t: "key", title: "Method", s: "Split the divisor into parts with no common factor (for example 18 = 2 × 9, 44 = 4 × 11, 72 = 8 × 9) and use each shortcut." },
      ex(17, "Find the digit x if 52x4 is divisible by 9.", ["Digit sum = 5 + 2 + x + 4 = 11 + x", "11 + x = 18, so x = 7", "Check: 5274 = 9 × 586"], "x = 7"),
      ex(18, "Find the digits a and b if a72b is divisible by 72.", ["72 = 8 × 9", "Divisible by 8: 72b must be divisible by 8, so b = 0 or 8", "Divisible by 9: a + 7 + 2 + b is a multiple of 9: b = 0 gives a = 9; b = 8 gives a = 1", "Check: 9720 = 72 × 135 and 1728 = 72 × 24"], "9720 or 1728"),
      { t: "h", s: "Type 5: cryptarithms" },
      { t: "key", title: "Method", s: "Start from the units digit and the size of the answer; use carries and parity to cut down the choices." },
      ex(19, "Solve AB × AB = CAB.", ["B × B must end in B, so B = 0, 1, 5 or 6", "B = 0 or 1 makes the tens digit of the square 0 or 2A, which cannot equal A (A is not 0)", "B = 5: (10A + 5)^{2} ends in 25, so A = 2, and 25 × 25 = 625", "B = 6: the tens digit gives A = 7, but 76 × 76 = 5776 has 4 digits"], "25 × 25 = 625: A = 2, B = 5, C = 6"),
    ],
  },
  {
    id: "np21", category: "Competition Corner", title: "Competition Corner", heading: "Remainders, LCM and Digital Roots Together",
    sub: "Three useful results and examples 20 to 24.",
    blocks: [
      { t: "p", s: "Exam questions combine remainders, LCM and divisibility rules in a few steps." },
      { t: "key", title: "Result 1: remainder of a sum or product", s: "If A leaves remainder r and B leaves remainder s (divisor d), then A + B leaves the remainder of r + s, and A × B leaves the remainder of r × s. **Why:** (dk + r)(dm + s) = d(dkm + ks + rm) + rs." },
      { t: "dia", id: "np_rem_rules" },
      { t: "key", title: "Result 2: same shortage for every divisor", s: "If a number is short of each divisor by the same amount t, it equals (LCM of the divisors) × k − t." },
      { t: "key", title: "Result 3: the remainder by 9 is the digital root", s: "This gives quick checks: the digital root of a product equals the digital root of the product of the digital roots." },
      ex(20, "Find the remainder when 2^{100} is divided by 3.", ["Given: 2 leaves remainder 2 (or −1) when divided by 3. Idea: Result 1", "2^{2} = 4 leaves 1, so 2^{100} = (2^{2})^{50} leaves 1^{50} = 1", "Check: 2^{4} = 16 = 15 + 1 leaves 1 (same pattern)"], "1"),
      ex(21, "What is the smallest number which when divided by 6, 8 and 12 leaves remainder 5, 7 and 11 respectively?", ["Idea: Result 2; each remainder is 1 short of its divisor", "LCM(6, 8, 12) = 24, so the number is 24 − 1 = 23", "Check: 23 = 18 + 5 = 16 + 7 = 12 + 11"], "23"),
      ex(22, "Check 4567 × 89 = 406463 using digital roots.", ["Idea: Result 3", "Root of 4567: 22 gives 4; root of 89: 17 gives 8; 4 × 8 = 32 gives 5", "Root of 406463: 23 gives 5", "The roots match, so the product passes the check"], "the product passes the check"),
      ex(23, "How many 3-digit numbers are divisible by both 6 and 15?", ["Idea: divisible by both means divisible by LCM(6, 15) = 30", "3-digit multiples of 30: from 120 to 990", "Count = [990 − 120|30] + 1 = 29 + 1", "Check: 30 × 4 = 120 and 30 × 33 = 990, and 33 − 4 + 1 = 30"], "30"),
      ex(24, "Find the largest digit x such that 6x52 is divisible by 12.", ["Idea: 12 = 4 × 3; 52 is divisible by 4, so only 3 matters", "Digit sum 6 + x + 5 + 2 = 13 + x must be a multiple of 3", "x = 2, 5 or 8, so the largest is 8", "Check: 6852 = 12 × 571, and 6 + 8 + 5 + 2 = 21"], "x = 8"),
    ],
  },
  {
    id: "np22", category: "Mind map", title: "Mind Map", heading: "The Whole Chapter",
    sub: "One picture to revise from.",
    blocks: [{ t: "mindmap" }],
  },
];
