import type { QuizQuestion } from "../types-custom";
import { mc, ar, rem, dr, digitSum, alt11, where, consecWays, lcmAll, solveCrypt, val } from "./np8Util";

// SELF ASSESSMENT: Class VIII Maths, Number Play. 100 questions, 90 minutes, harder as you go:
// level 1 (1 to 30), level 2 (31 to 65), level 3 (66 to 100). These are different from the question bank.
// Answers are worked out by the helpers in np8Util.ts wherever a program can do it.

const ways = (x: number) => consecWays(x).length;
const pairs45 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((a) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((b) => Number(`2${a}35${b}`) % 45 === 0).map((b) => [a, b]));
const pairs6 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((a) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((b) => Number(`5${a}3${b}`) % 6 === 0).map((b) => [a, b]));
const ab5 = solveCrypt(["AB", "BC"], (v) => val("AB", v) * 5 === val("BC", v));
const on3 = solveCrypt(["ON", "PO"], (v) => val("ON", v) * 3 === val("PO", v));
const wow = solveCrypt(["WOW", "MEOW"], (v) => val("WOW", v) * 5 === val("MEOW", v));
const ut3 = solveCrypt(["UT", "PUT"], (v) => val("UT", v) * 3 === val("PUT", v));

export const NP8_SELF_ASSESSMENT: QuizQuestion[] = [
  // ───────────── LEVEL 1 ─────────────
  mc("Which of these numbers has no way of being written as a sum of consecutive natural numbers?", "64", ["48", "50", "54"], "64 is a power of 2. 48 = 15 + 16 + 17, 50 = 8 + 9 + 10 + 11 + 12 and 54 = 17 + 18 + 19.", "np_pow2map"),
  mc("In how many ways can 9 be written as a sum of two or more consecutive natural numbers?", String(ways(9)), ["1", "3", "4"], "9 = 4 + 5 = 2 + 3 + 4. The odd factors greater than 1 are 3 and 9."),
  mc("How many expressions a ± b ± c ± d ± e are there when five numbers have plus or minus signs between them?", "16", ["8", "10", "32"], "There are 4 gaps with 2 choices each: 2 × 2 × 2 × 2 = 16."),
  mc("What is the value of 6 − 7 + 8 − 9?", "−2", ["0", "2", "−4"], "6 − 7 = −1, then −1 + 8 = 7, then 7 − 9 = −2."),
  mc("even − odd is always", "odd", ["even", "zero", "sometimes even"], "For example 10 − 3 = 7.", "np_parity_rules"),
  mc("Which expression gives an even number for every integer k?", "10k − 2", ["10k + 1", "3k + 3", "k^{2} + 1"], "10k − 2 = 2(5k − 1)."),
  mc("Which of these is of the form 4p + 2?", "14", ["16", "20", "24"], "14 = 4 × 3 + 2. The others are multiples of 4."),
  mc("Two numbers each leave remainder 2 when divided by 4. Their sum leaves remainder", "0", ["1", "2", "3"], "(4p + 2) + (4q + 2) = 4(p + q + 1).", "np_fours"),
  mc("‘If 6 divides a number, it divides every multiple of that number.’ This is", "always true", ["sometimes true", "never true", "true only for even multiples"], "6a × m = 6(am)."),
  mc("‘If 9 divides two numbers, it divides their difference.’ This is", "always true", ["sometimes true", "never true", "true only for the sum"], "9a − 9b = 9(a − b)."),
  mc("‘If 5 divides a number, then every multiple of 5 divides it.’ This is", "sometimes true", ["always true", "never true", "true only for odd numbers"], "30 is divisible by 15, but not by 20."),
  mc("All numbers that leave remainder 4 when divided by 7 have the form", "7k + 4", ["4k + 7", "7k − 4", "4k"], "They are 4, 11, 18, 25, …"),
  mc("When 1000 is divided by 7, the remainder is", String(rem(1000, 7)), ["1", "3", "5"], `1000 = 7 × ${Math.floor(1000 / 7)} + ${rem(1000, 7)}.`),
  mc("A number is divisible by 10 if its last digit is", "0", ["5", "0 or 5", "0 or 2"], "Every part except the units digit is a multiple of 10."),
  mc("Which of these numbers is divisible by 4?", "1316", ["1318", "1322", "1334"], "The last two digits 16 = 4 × 4. 18, 22 and 34 are not multiples of 4."),
  mc("Which of these numbers is divisible by 8?", "7104", ["7102", "7106", "7110"], "The last three digits 104 = 8 × 13. 102, 106 and 110 are not multiples of 8."),
  mc("Which of these numbers is divisible by 3?", "8754", ["8752", "8756", "8758"], `Digit sums: ${[8754, 8752, 8756, 8758].map((x) => `${x} gives ${digitSum(x)}`).join(", ")}.`),
  mc("Which of these numbers is a multiple of 9?", "7821", ["7822", "7824", "7825"], `The digit sum of 7821 is ${digitSum(7821)}.`),
  mc("The remainder when 1234 is divided by 9 is", String(rem(1234, 9)), ["0", "4", "10"], "1 + 2 + 3 + 4 = 10, then 1 + 0 = 1."),
  mc("The digital root of 5678 is", String(dr(5678)), ["26", "7", "5"], "5 + 6 + 7 + 8 = 26, then 2 + 6 = 8.", "np_root_steps"),
  mc("The digital root of 18 is", "9", ["8", "1", "0"], "1 + 8 = 9."),
  ar("5412 is divisible by 3.", `The digit sum of 5412 is ${digitSum(5412)}, which is divisible by 3.`, 0, "The reason uses the digit sum rule for 3."),
  mc("100 is how far from a multiple of 11?", "1 more than a multiple of 11", ["1 less than a multiple of 11", "10 more than a multiple of 11", "a multiple of 11"], "100 = 99 + 1 = 11 × 9 + 1."),
  mc("Which of these numbers is a multiple of 11?", "1573", ["1572", "1574", "1575"], `Alternating sums: ${[1573, 1572, 1574, 1575].map((x) => `${x} gives ${alt11(x)}`).join(", ")}.`),
  mc("Which of these numbers is divisible by 6?", "7218", ["7216", "7219", "7221"], "7218 is even and 7 + 2 + 1 + 8 = 18 is a multiple of 3."),
  mc("To test divisibility by 12 we can check divisibility by", "3 and 4", ["2 and 6", "4 and 6", "3 and 6"], "3 and 4 have no common factor and 3 × 4 = 12."),
  mc("In a cryptarithm, a digit may be shown by", "at most one letter", ["any number of letters", "exactly two letters", "no letter"], "Different letters stand for different digits."),
  ar("1573 is divisible by 11.", "The alternating sum 3 − 7 + 5 − 1 is 0.", 0, "A difference of 0 means divisibility by 11."),
  mc("The sum of two consecutive numbers is always", "odd", ["even", "a multiple of 3", "a multiple of 4"], "n + (n + 1) = 2n + 1."),

  // ───────────── LEVEL 2 ─────────────
  mc("In how many ways can 28 be written as a sum of two or more consecutive natural numbers?", String(ways(28)), ["0", "2", "3"], "28 = 1 + 2 + 3 + 4 + 5 + 6 + 7 only. Its only odd factor greater than 1 is 7."),
  mc("In how many ways can 21 be written as a sum of two or more consecutive natural numbers?", String(ways(21)), ["1", "2", "4"], "21 = 10 + 11 = 6 + 7 + 8 = 1 + 2 + 3 + 4 + 5 + 6. Odd factors greater than 1: 3, 7, 21."),
  mc("The sum of five consecutive numbers is 45. The middle number is", "9", ["8", "10", "5"], "The numbers are 7, 8, 9, 10, 11 and their sum is 5 × 9."),
  mc("Among the eight values of a ± b ± c ± d for 7, 8, 9, 10, the smallest is", String(7 - 8 - 9 - 10), ["−4", "−12", "−2"], "7 − 8 − 9 − 10 = −20."),
  mc("The sum of four consecutive numbers is 50. The greatest of them is", "14", ["11", "12", "13"], "4n + 6 = 50, so n = 11 and the numbers are 11, 12, 13, 14."),
  mc("If p is the smallest of five consecutive numbers, the greatest is", "p + 4", ["p + 5", "p − 4", "p + 3"], "The numbers are p, p + 1, p + 2, p + 3, p + 4."),
  mc("‘The sum of two even numbers is a multiple of 4.’ This is", "sometimes true", ["always true", "never true", "true only for multiples of 8"], "12 + 16 = 28 works, but 2 + 4 = 6 does not."),
  mc("‘The product of three consecutive numbers is a multiple of 6.’ This is", "always true", ["sometimes true", "never true", "true only for even numbers"], "One of the numbers is even and one is a multiple of 3."),
  mc("‘If 36 divides a number, then 9 and 4 divide it.’ This is", "always true", ["sometimes true", "never true", "true only for even numbers"], "9 and 4 are factors of 36."),
  mc("‘If a number is divisible by both 10 and 15, then it is divisible by 150.’ This is", "sometimes true", ["always true", "never true", "true for every number"], "LCM(10, 15) = 30. 150 works, but 30 does not."),
  ar("A number divisible by both 8 and 3 is divisible by 24.", "8 and 3 have no common factor.", 0, "Then the LCM is 8 × 3 = 24."),
  mc("All numbers that leave remainder 3 when divided by 4 and also when divided by 6 have the form", "12n + 3", ["10n + 3", "24n + 3", "6n + 3"], "The number minus 3 is a multiple of LCM(4, 6) = 12."),
  mc("The smallest number that leaves remainder 2 when divided by 4, 6 and 8 is", String(lcmAll([4, 6, 8]) + 2), ["14", "50", "10"], "It is 2 more than LCM(4, 6, 8) = 24."),
  mc("The smallest number that leaves remainders 1, 2 and 3 when divided by 2, 3 and 4 is", String(lcmAll([2, 3, 4]) - 1), ["13", "23", "5"], "Each remainder is 1 less than its divisor. LCM(2, 3, 4) is 12, so the number is 12 − 1 = 11."),
  mc("The remainder when 2^{51} is divided by 3 is", "2", ["1", "0", "51"], "2^{51} = 2 × (2^{2})^{25}, and (2^{2})^{25} leaves 1, so the remainder is 2 × 1 = 2."),
  mc("A number leaves remainder 3 when divided by 7. Five times it leaves remainder", String(rem(5 * 3, 7)), ["3", "15", "5"], "5 × 3 = 15 = 14 + 1."),
  mc("One number leaves remainder 6 and another leaves remainder 5 when divided by 8. Their sum leaves remainder", String(rem(6 + 5, 8)), ["11", "1", "5"], "6 + 5 = 11 = 8 + 3."),
  ar("(8p + 6) − (8q + 5) leaves remainder 1 when divided by 8.", "6 − 5 = 1.", 0, "The difference is 8(p − q) + 1."),
  mc("The smallest multiple of 9 greater than 5000 is", String(5000 + (9 - rem(5000, 9))), ["5001", "5003", "5009"], `5000 leaves remainder ${rem(5000, 9)} on division by 9, so add ${9 - rem(5000, 9)}.`),
  mc("How many multiples of 9 are there between 1000 and 1100?", String(where(1001, 1099, (x) => x % 9 === 0).length), ["9", "10", "12"], "The first is 1008 and the last is 1098: (1098 − 1008) ÷ 9 + 1 = 11."),
  mc("If 4a56 is divisible by 9, where a is a digit, then a is", "3", ["2", "5", "9"], "4 + a + 5 + 6 = 15 + a must be 18, so a = 3."),
  mc("How many multiples of 11 lie between 200 and 300?", String(where(201, 299, (x) => x % 11 === 0).length), ["8", "10", "11"], "The first is 209 and the last is 297: (297 − 209) ÷ 11 + 1 = 9."),
  mc("The remainder when 8765 is divided by 9 is", String(rem(8765, 9)), ["26", "7", "0"], "8 + 7 + 6 + 5 = 26, then 2 + 6 = 8."),
  mc("The remainder when 63927 is divided by 11 is", String(rem(63927, 11)), ["17", "5", "0"], "Alternating sum 7 − 2 + 9 − 3 + 6 = 17, and 17 = 11 + 6."),
  mc("Which of these five-digit numbers is divisible by 11?", "80542", ["80541", "80543", "80552"], `Alternating sum of 80542: 2 − 4 + 5 − 0 + 8 = ${alt11(80542)}.`),
  ar("The numbers 12 and 21 have the same digital root.", "Both leave remainder 3 when divided by 9.", 0, "12 = 9 + 3 and 21 = 18 + 3."),
  mc("The digital root of 9a + 27b + 5 is", "5", ["9", "14", "0"], "9a + 27b + 5 = 9(a + 3b) + 5."),
  mc("The digital roots of 5, 10, 15, 20 are", [5, 10, 15, 20].map(dr).join(", "), ["5, 0, 5, 0", "5, 10, 15, 20", "5, 1, 5, 1"], "10 gives 1, 15 gives 6 and 20 gives 2."),
  mc("A number has digital root 7. The digital root of that number plus 20 is", "9", ["7", "27", "2"], "20 = 18 + 2, so the root goes up by 2."),
  mc("The digital root of 888888 is", String(dr(888888)), ["48", "12", "9"], "The digit sum is 48, then 12, then 3."),
  mc("In UT × 3 = PUT, the digit T is", String(ut3[0].T), ["5", "1", "3"], "50 × 3 = 150, so U = 5, T = 0, P = 1."),
  mc("How many solutions does ON + ON + ON = PO have?", String(on3.length), ["1", "2", "4"], "3 × ON = PO: 17 × 3 = 51, 24 × 3 = 72, 31 × 3 = 93."),
  ar("A number divisible by both 15 and 18 is divisible by 90.", "LCM(15, 18) = 90.", 0, "A common multiple of two numbers is a multiple of their LCM."),
  ar("The sum 2 + 8 + 14 is divisible by 6.", "Each of 2, 8, 14 leaves remainder 2 when divided by 6, and 2 + 2 + 2 = 6.", 0, "The leftover remainders add up to a full 6."),

  // ───────────── LEVEL 3 ─────────────
  mc("The smallest number that leaves remainders 3, 4 and 5 when divided by 5, 6 and 7 respectively is", String(lcmAll([5, 6, 7]) - 2), ["209", "212", "103"], "Each remainder is 2 less than the divisor. LCM(5, 6, 7) is 210, so the number is 210 − 2 = 208."),
  mc("How many numbers between 100 and 500 are divisible by both 8 and 12?", String(where(101, 499, (x) => x % 24 === 0).length), ["15", "17", "33"], "They are the multiples of LCM(8, 12) = 24 from 120 to 480: (480 − 120) ÷ 24 + 1 = 16."),
  mc("The remainder when 2^{60} is divided by 7 is", "1", ["2", "4", "0"], "2^{3} = 8 leaves 1, so 2^{60} = (2^{3})^{20} leaves 1."),
  mc("The remainder when 17 × 23 is divided by 5 is", String(rem(17 * 23, 5)), ["6", "2", "3"], "17 leaves 2 and 23 leaves 3, and 2 × 3 = 6 leaves 1."),
  mc("The remainder when 100 × 101 is divided by 7 is", String(rem(100 * 101, 7)), ["2", "3", "0"], "100 leaves 2 and 101 leaves 3, and 2 × 3 = 6."),
  ar("A number that leaves remainder 3 on division by 8, multiplied by 3, leaves remainder 1 on division by 8.", "3 × 3 = 9 leaves remainder 1 on division by 8.", 0, "(8k + 3) × 3 = 8(3k + 1) + 1."),
  mc("The number of pairs of digits (a, b) for which 2a35b is divisible by 45 is", String(pairs45.length), ["1", "3", "4"], "Divisible by 5: b = 0 or 5. Divisible by 9: 10 + a + b is 18, so (8, 0) and (3, 5)."),
  mc("The smallest number divisible by each of 2, 3, 4, 5, 6, 8, 9 and 10 is", String(lcmAll([2, 3, 4, 5, 6, 8, 9, 10])), ["120", "720", "180"], "Take the highest power of each prime: 2^{3} × 3^{2} × 5 = 360."),
  mc("The number of pairs of digits (a, b) for which 5a3b is divisible by 6 is", String(pairs6.length), ["10", "12", "14"], "b is even, and 5 + a + 3 + b = 8 + a + b must be a multiple of 3."),
  mc("The largest 4-digit number divisible by 11 is", "9999", ["9998", "9990", "9988"], "9999 = 11 × 909."),
  mc("The smallest 4-digit number divisible by 9 is", "1008", ["1000", "1002", "1011"], "1008 has digit sum 9."),
  mc("How many 2-digit numbers have digital root 4?", String(where(10, 99, (x) => dr(x) === 4).length), ["9", "11", "8"], "They are 13, 22, 31, …, 94 in steps of 9."),
  mc("The digital root of 12345678 is", String(dr(12345678)), ["36", "8", "1"], "The digit sum is 36, then 9."),
  mc("Which of these multiplications fails the digital root check?", "214 times 35 gives 7491", ["214 times 35 gives 7490", "3426 times 57 gives 195282", "124 times 25 gives 3100"], "The roots of 214 and 35 are 7 and 8, and 7 × 8 = 56 has root 2. 7491 has root 3, so it is wrong; 7490 has root 2."),
  mc("In AB × 5 = BC, the digit C is", String(ab5[0].C), ["1", "9", "0"], "19 × 5 = 95, so A = 1, B = 9, C = 5."),
  mc("In WOW × 5 = MEOW, the digit O is", String(wow[0].O), ["5", "2", "8"], "575 × 5 = 2875."),
  ar("No number leaves remainder 2 when divided by 6 and remainder 3 when divided by 9.", "Such a number would leave remainder 2 and also remainder 0 when divided by 3.", 0, "6k + 2 leaves 2 on division by 3 but 9m + 3 leaves 0, so they can never be equal."),
  mc("How many numbers from 1 to 100 leave remainder 2 when divided by 3 and also when divided by 4?", String(where(1, 100, (x) => x % 3 === 2 && x % 4 === 2).length), ["8", "10", "25"], "They are 12n + 2: 2, 14, 26, …, 98."),
  mc("The sum of any three consecutive multiples of 5 is always a multiple of", "15", ["25", "10", "30"], "5n + 5(n + 1) + 5(n + 2) = 15(n + 1)."),
  mc("n^{2} + n + 2 is always", "even", ["odd", "a multiple of 4", "a multiple of 3"], "n^{2} + n = n(n + 1) is even and 2 is even."),
  mc("The product of any 6 consecutive integers is always a multiple of", "720", ["120", "360", "1440"], "It contains 6 × 5 × 4 × 3 × 2 × 1 = 720 as a factor."),
  ar("The product of any 6 consecutive integers is a multiple of 720.", "720 = 1 × 2 × 3 × 4 × 5 × 6.", 0, "The product of r consecutive integers is a multiple of r factorial."),
  mc("The multiples of 6 and the multiples of 9 overlap in the multiples of", "18", ["54", "36", "12"], "LCM(6, 9) = 18."),
  mc("The digital roots of 11, 22, 33, 44 are", [11, 22, 33, 44].map(dr).join(", "), ["1, 2, 3, 4", "2, 4, 5, 8", "11, 22, 33, 44"], "Each step adds 11 = 9 + 2, so the root goes up by 2."),
  mc("The remainder when 4779 × 661 is divided by 7 is", String(rem(4779 * 661, 7)), ["15", "8", "3"], "4779 leaves 5 and 661 leaves 3, and 5 × 3 = 15 = 14 + 1."),
  mc("A number leaves remainder 5 when divided by 12. Its square leaves remainder, on division by 12,", String(rem(25, 12)), ["25", "5", "0"], "5 × 5 = 25 = 24 + 1."),
  mc("The sum of the numbers 1 to 9 has the digital root", "9", ["45", "5", "4"], "1 + 2 + … + 9 = 45, then 4 + 5 = 9."),
  ar("The digital root of 99 is 9.", "99 is a multiple of 9.", 0, "A multiple of 9 has digital root 9."),
  mc("How many 3-digit multiples of 7 are also divisible by 11?", String(where(100, 999, (x) => x % 77 === 0).length), ["10", "12", "13"], "They are the multiples of 77 from 154 to 924."),
  mc("Which of these numbers is divisible by 36?", "4608", ["4602", "4616", "4630"], "4608 has last two digits 08 (divisible by 4) and digit sum 18 (divisible by 9)."),
  ar("A number divisible by both 12 and 18 is divisible by 36.", "LCM(12, 18) = 36.", 0, "A number divisible by two numbers is divisible by their LCM."),
  mc("One number leaves remainder 2 and another leaves remainder 3 when divided by 5. Their product leaves remainder", String(rem(2 * 3, 5)), ["6", "2", "0"], "2 × 3 = 6 = 5 + 1."),
  mc("The largest 3-digit number leaving remainder 5 when divided by 9 is", "995", ["999", "994", "996"], "999 = 9 × 111, so the largest such number is 999 − 9 + 5 = 995."),
  ar("A number with digital root 3 is divisible by 9.", "A number with digital root 9 is divisible by 9.", 3, "A is false: a number with root 3 leaves remainder 3 on division by 9. R is true."),
  ar("123456 is divisible by 4.", "A number is divisible by 4 if its last digit is even.", 2, "A is true: 56 = 4 × 14. R is false: the test uses the last two digits."),
  ar("91 leaves remainder 0 when divided by 13.", "91 leaves remainder 1 when divided by 2.", 1, "Both are true (91 = 13 × 7), but R does not explain A."),
  mc("How many 3-digit numbers are divisible by 7?", String(where(100, 999, (x) => x % 7 === 0).length), ["127", "129", "130"], "From 105 to 994: (994 − 105) ÷ 7 + 1 = 128."),
];

void ways; void rem;
