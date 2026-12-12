import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./npNotesA";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 4), Number Play.
// Topics 6 to 11: always, sometimes or never; what remains; remainder puzzles; quick checks for 10, 5, 2, 4, 8, 9 and 3.

export const NP_B: CTopic[] = [
  {
    id: "np6", category: "Divisibility", title: "Always, Sometimes or Never", heading: "Four Rules About Divisibility",
    sub: "Proving a statement with algebra, or breaking it with one example.",
    blocks: [
      { t: "ul", items: ["**Always true:** true for every case, proved by algebra.", "**Sometimes true:** true for some cases and false for others, shown by one example and one non-example (a counterexample).", "**Never true:** false for every case."] },
      { t: "dia", id: "np_div_props" },
      { t: "key", title: "Properties of divisibility", s: "1) If a divides M and a divides N, then a divides M + N and M − N. 2) If A is divisible by k, then all multiples of A are divisible by k. 3) If A is divisible by k, then A is divisible by all the factors of k. 4) If A is divisible by k and by m, then A is divisible by the **LCM** of k and m." },
      { t: "h", s: "Eight statements examined" },
      { t: "dia", id: "np_stmts" },
      { t: "table", head: ["Statement", "Result and reasoning"], rows: [["1. If 8 divides two numbers, it divides their sum", "**Always:** 8a + 8b = 8(a + b); also the difference, 8a − 8b = 8(a − b)"], ["2. If 8 divides a number, it divides any two numbers adding up to it", "**Sometimes:** 72 = 48 + 24 (both multiples of 8), but 72 = 50 + 22 (neither is)"], ["3. If 7 divides a number, it divides all its multiples", "**Always:** (7j) × m = 7(jm)"], ["4. If 12 divides a number, all factors of 12 divide it", "**Always:** 12m = 2 × 6 × m = 3 × 4 × m"], ["5. If 7 divides a number, every multiple of 7 divides it", "**Sometimes:** 42 is divisible by 14 but not by 28"], ["6. Divisible by 9 and 4 means divisible by 36", "**Always:** LCM(9, 4) = 36"], ["7. Divisible by 6 and 4 means divisible by 24", "**Sometimes:** 12 is divisible by 6 and 4 but not by 24, as LCM(6, 4) = 12"], ["8. Odd + even is a multiple of 6", "**Never:** odd + even is odd, but every multiple of 6 is even"]] },
      ex(3, "Show by algebra that statement 8 is never true.", ["Suppose (2n) + (2m + 1) = 6j", "Then 2(n + m) = 6j − 1", "The left side is even and the right side is odd, which is impossible"], "so it is never true"),
      { t: "qa", title: "Questions 8 to 10", items: [["Statement 1 is always true. Is it also true with subtraction?", "Yes. 8a − 8b = 8(a − b), so the difference of two multiples of 8 is also a multiple of 8; for example, 56 − 16 = 40 = 8 × 5."], ["Examine: (6) divisible by both 9 and 4 means divisible by 36. (7) divisible by both 6 and 4 means divisible by 24.", "(6) **Always true:** 9 and 4 have no common factor, so LCM(9, 4) = 36; for example, 72 and 108. (7) **Sometimes true:** LCM(6, 4) = 12, not 24; 48 is divisible by 24, but 12 and 36 are not."], ["Can an even number and an odd number be written as 2n and 2n + 1 (using the same letter)?", "No. 2n and 2n + 1 are consecutive numbers, so this covers only pairs like 4 and 5. To cover any even and any odd number, use different letters: 2n and 2m + 1."]] },
    ],
  },
  {
    id: "np7", category: "Remainders", title: "What Remains", heading: "Numbers of the Form d × k + r",
    sub: "Describing every number with a given remainder.",
    blocks: [
      { t: "key", title: "Remainder form", s: "Numbers that leave remainder r when divided by d are **r more than a multiple of d**, so they have the form **d × k + r**." },
      ex(4, "Which numbers leave a remainder of 3 when divided by 5, and which of these expressions describe all of them: 3k + 5, 3k − 5, [3k|5], 5k + 3, 5k − 2, 5k − 3?", ["Such numbers are 3, 8, 13, 18, 23, … (3 more than a multiple of 5)", "5k + 3 (k = 0, 1, 2, …) gives 3, 8, 13, 18, 23", "5k − 2 (k = 1, 2, 3, …) also gives 3, 8, 13, 18, 23, as these numbers are 2 less than a multiple of 5", "3k + 5, 3k − 5 and [3k|5] do not; 5k − 3 gives 2, 7, 12, … (remainder 2)"], "5k + 3 and 5k − 2"),
      { t: "dia", id: "np_rem_line" },
      { t: "qa", title: "Question 11", items: [["Are there other expressions that generate numbers that are 3 more than a multiple of 5?", "Yes, for example 5k + 8 (k = −1, 0, 1, …), 5k − 7 (k = 2, 3, …) and 5k + 13. Any expression 5k + (3 + a multiple of 5) works."]] },
    ],
  },
  {
    id: "np8", category: "Remainders", title: "Remainder Puzzles", heading: "Figure it Out: Questions 12 to 19",
    sub: "Consecutive numbers, same remainders, pebbles and dots.",
    blocks: [
      { t: "qa", title: "Questions 12 and 13", items: [["The sum of four consecutive numbers is 34. What are they?", "Take them as n, n + 1, n + 2, n + 3. Then 4n + 6 = 34, so 4n = 28 and n = 7. The numbers are 7, 8, 9 and 10 (7 + 8 + 9 + 10 = 34)."], ["Suppose p is the greatest of five consecutive numbers. Describe the other four in terms of p.", "p − 1, p − 2, p − 3 and p − 4."]] },
      { t: "qa", title: "Question 14: always, sometimes or never?", items: [["(i) The sum of two even numbers is a multiple of 3.", "**Sometimes:** 2 + 4 = 6 is a multiple of 3, but 2 + 6 = 8 is not. 2a + 2b = 2(a + b) is a multiple of 3 only when a + b is."], ["(ii) If a number is not divisible by 18, then it is also not divisible by 9.", "**Sometimes:** 30 is divisible by neither, but 27 is not divisible by 18 yet is divisible by 9."], ["(iii) If two numbers are not divisible by 6, their sum is not divisible by 6.", "**Sometimes:** 9 + 11 = 20 is not divisible by 6, but 8 + 10 = 18 is."], ["(iv) The sum of a multiple of 6 and a multiple of 9 is a multiple of 3.", "**Always:** 6x + 9y = 3(2x + 3y)."], ["(v) The sum of a multiple of 6 and a multiple of 3 is a multiple of 9.", "**Sometimes:** 18 + 9 = 27 is a multiple of 9, but 12 + 9 = 21 is not. 6x + 3y = 3(2x + y) is a multiple of 9 only when 2x + y is a multiple of 3."]] },
      { t: "qa", title: "Question 15", items: [["Find a few numbers that leave a remainder of 2 when divided by 3 and a remainder of 2 when divided by 4. Write an expression for all of them.", "Such a number minus 2 is a multiple of both 3 and 4, that is, of LCM(3, 4) = 12. The numbers are 2, 14, 26, 38, 50, … and the expression is 12n + 2 (n = 0, 1, 2, …)."]] },
      { t: "dia", id: "np_two_rem" },
      { t: "h", s: "Question 16: the pebbles riddle" },
      { t: "p", s: "Groups of 3 leave 1; pairs leave 1; groups of 5 leave 1; groups of 7 leave none; fewer than 100 pebbles. How many?" },
      { t: "dia", id: "np_pebbles" },
      { t: "qa", title: "Question 16", items: [["How many pebbles are there?", "The remainder is 1 when divided by 3, 2 and 5, so the number is 1 more than a multiple of LCM(3, 2, 5) = 30: 31, 61, 91 (below 100). It must also be a multiple of 7: only 91 = 7 × 13. So there are **91 pebbles**."]] },
      { t: "qa", title: "Question 17", items: [["Tathagat says that any three numbers which leave remainder 2 when divided by 6 add up to a multiple of 6. Is he right?", "(6a + 2) + (6b + 2) + (6c + 2) = 6(a + b + c) + 6 = 6(a + b + c + 1). Yes, the claim is true; for example, 2 + 8 + 14 = 24."]] },
      { t: "dia", id: "np_dots661" },
      { t: "qa", title: "Question 18", items: [["When divided by 7, 661 leaves a remainder of 3 and 4779 leaves a remainder of 5. Without calculating, what remainders do 4779 + 661 and 4779 − 661 leave when divided by 7?", "Write 4779 = 7p + 5 and 661 = 7q + 3. **Sum:** 7(p + q) + 8 = 7(p + q + 1) + 1, remainder **1**. **Difference:** 7(p − q) + 2, remainder **2**. Visually: rows of 7 dots with 5 extra and rows of 7 with 3 extra; together the 8 extra dots make one more full row with 1 left over; taking away removes 3 of the 5 extra dots, leaving 2."]] },
      { t: "qa", title: "Question 19", items: [["Find a number that leaves remainder 2 when divided by 3, remainder 3 when divided by 4 and remainder 4 when divided by 5. What is the smallest such number, and why?", "Each remainder is 1 less than the divisor, so the number is 1 less than a common multiple of 3, 4 and 5. LCM(3, 4, 5) = 60, so the smallest number is 60 − 1 = **59**; others are 119, 179, … It is the smallest because 60 is the smallest common multiple of 3, 4 and 5."]] },
    ],
  },
  {
    id: "np9", category: "Quick checks", title: "Checking by 10, 5, 2, 4 and 8", heading: "Only the Last Digits Matter",
    sub: "Why the shortcuts work.",
    blocks: [
      { t: "p", s: "A number …dcba (a = units, b = tens, c = hundreds, d = thousands) equals … + 1000d + 100c + 10b + a. For example, in 4075: d = 4, c = 0, b = 7, a = 5." },
      { t: "dia", id: "np_last_digits" },
      { t: "table", head: ["Divisor", "Why", "Test"], rows: [["10, 5 and 2", "10b + 100c + … is always a multiple of 10 (so of 5 and 2)", "only the units digit a decides: a = 0 for 10; a = 0 or 5 for 5; a = 0, 2, 4, 6, 8 for 2"], ["4", "100c, 1000d, … are multiples of 4 (100 = 4 × 25)", "the last two digits (10b + a) are divisible by 4"], ["8", "1000d, … are multiples of 8 (1000 = 8 × 125)", "the last three digits are divisible by 8"]] },
      { t: "qa", title: "Question 20", items: [["Explain using algebra why the shortcuts for 5, 2, 4 and 8 work.", "The number is … + 1000d + 100c + 10b + a. The parts 10b, 100c, 1000d are multiples of 10, hence of 5 and 2, so divisibility by 5 or 2 depends only on a. The parts 100c, 1000d, … are multiples of 4, so divisibility by 4 depends only on 10b + a (the last two digits). The parts 1000d, 10000e, … are multiples of 8, so divisibility by 8 depends only on 100c + 10b + a (the last three digits)."]] },
    ],
  },
  {
    id: "np10", category: "Quick checks", title: "Divisibility by 9", heading: "The Digit Sum Decides",
    sub: "Every place value is 1 more than a multiple of 9.",
    blocks: [
      { t: "key", title: "Divisibility rule for 9", s: "A number is divisible by 9 if and only if the **sum of its digits** is divisible by 9." },
      { t: "ul", items: ["Every place value is **1 more than a multiple of 9:** 1 = 0 + 1, 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, …", "So each digit leaves as remainder the digit itself, and the **sum of the digits leaves the same remainder as the number**.", "Adding the digits again and again till one digit is left gives the remainder (9 means remainder 0).", "Any number made of only 0s and 9s is divisible by 9, but the units digit alone cannot test 9 (99 is divisible, 109 is not)."] },
      { t: "dia", id: "np_nine_427" },
      ex(5, "Find the remainder when 7309 is divided by 9.", ["7309 = 7 × (999 + 1) + 3 × (99 + 1) + 0 × (9 + 1) + 9 × 1", "= (7 × 999 + 3 × 99 + 0 × 9) + (7 + 3 + 0 + 9)", "The first bracket is a multiple of 9; 7 + 3 + 0 + 9 = 19, then 1 + 9 = 10, then 1 + 0 = 1"], "remainder 1"),
      { t: "dia", id: "np_nine_7309" },
      { t: "qa", title: "Questions 21 and 22", items: [["Without calculating, which of 999, 909, 900, 90, 990 are divisible by 9? Is 10 divisible by 9, and if not, what is the remainder? What do the remainders of multiples of 10 and 100 show?", "All five are divisible by 9, since each digit is 0 or 9. 10 = 9 + 1, so the remainder is 1. For multiples of 10 the remainder equals the number of tens (e.g. 30 leaves 3); for multiples of 100 it equals the number of hundreds (e.g. 400 leaves 4), till the count reaches 9."], ["Using this, find the remainder when 427 is divided by 9.", "4 hundreds leave 4, 2 tens leave 2, and 7 units leave 7: 4 + 2 + 7 = 13 = 9 + 4. The remainder is **4**."]] },
      { t: "qa", title: "Question 23", items: [["Which statements are correct? (i) If a number is divisible by 9, the sum of its digits is divisible by 9. (ii) If the sum of the digits is divisible by 9, the number is divisible by 9. (iii) If a number is not divisible by 9, the sum of its digits is not divisible by 9. (iv) If the sum of the digits is not divisible by 9, the number is not divisible by 9.", "All four are correct, because a number and the sum of its digits always leave the same remainder when divided by 9."]] },
      { t: "qa", title: "Questions 24 to 27", items: [["Which of 123, 405, 8888, 93547, 358095 are divisible by 9?", "Digit sums: 123 gives 6, 405 gives 9, 8888 gives 32, 93547 gives 28, 358095 gives 30. Only **405** is divisible by 9."], ["Find the smallest multiple of 9 with no odd digits.", "Even digits give an even digit sum, so the digit sum must be 18 (9 is odd). The smallest number of even digits with sum 18 is formed from 2, 8, 8: **288** (= 9 × 32)."], ["Find the multiple of 9 closest to 6000.", "The digit sum of 6000 is 6, so 6000 = (multiple of 9) + 6. 5994 is 6 below and 6003 is 3 above, so the closest is **6003**."], ["How many multiples of 9 are there between 4300 and 4400?", "4300 leaves remainder 7 (digit sum 7), so the first multiple is 4302; 4400 leaves 8, so the last is 4392. Count = [4392 − 4302|9] + 1 = 10 + 1 = **11**."]] },
    ],
  },
  {
    id: "np11", category: "Quick checks", title: "Divisibility by 3", heading: "Same Idea, Smaller Number",
    sub: "Every power of 10 is 1 more than a multiple of 3.",
    blocks: [
      { t: "key", title: "Divisibility rule for 3", s: "A number is divisible by 3 if the **sum of its digits** is divisible by 3. A number and its digit sum leave the **same remainder** when divided by 3." },
      { t: "ul", items: ["Every multiple of 9 is a multiple of 3, but **not the other way round** (15, 33, 87)."] },
      { t: "qa", title: "Question 28", items: [["Explore the remainders when powers of 10 are divided by 3. Explain why this method works.", "10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1: each power of 10 is 1 more than a multiple of 3 (as 9, 99, 999 are multiples of 3). So a number leaves the same remainder as its digit sum when divided by 3."]] },
    ],
  },
];
