import type { QuizQuestion } from "../types-custom";
import { mc, ar, n, sq, cu, root, croot, pfs, mulBy, divBy, nFactors, lcm } from "./sq8Util";

// Class VIII Maths, A Square and a Cube: 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// Numbers in the answers are worked out here, not typed by hand.

const M: QuizQuestion[] = [
  // ───────── the locker puzzle ─────────
  mc("A locker that is toggled an odd number of times ends up", "open", ["closed", "locked", "broken"], "Open, close, open ... after an odd number of toggles the locker is open.", "sq_locker"),
  mc("The number of times locker n is toggled equals", "the number of factors of n", ["n itself", "the number of digits of n", "the square root of n"], "Person k toggles locker n only when k is a factor of n.", "sq_locker"),
  mc("How many factors does 36 have?", n(9), ["8", "10", "12"], "1, 2, 3, 4, 6, 9, 12, 18, 36. The partner of 6 is 6 itself, so it is counted once.", "sq_pairs36"),
  mc("Locker 12 is toggled", "6 times", ["4 times", "5 times", "12 times"], "The factors of 12 are 1, 2, 3, 4, 6, 12: six factors, so six toggles. It ends closed."),
  mc("Which of these lockers stays open at the end?", n(49), ["48", "50", "51"], "Only a square number has an odd number of factors, and 49 = 7 × 7."),
  mc("How many of the 100 lockers remain open?", n(10), ["9", "50", "100"], "The squares 1, 4, 9, ..., 100 are 10 numbers.", "sq_locker"),
  mc("Lockers toggled exactly twice are numbered by", "prime numbers", ["square numbers", "even numbers", "cube numbers"], "Exactly two factors, 1 and the number itself, means a prime number."),
  // ───────── square numbers and their patterns ─────────
  mc("The area of a square of side 12 cm is", "144 cm^{2}", ["24 cm^{2}", "48 cm^{2}", "122 cm^{2}"], "Area = side × side = 12 × 12 = 144."),
  mc("A number obtained by multiplying a natural number by itself is called a", "perfect square", ["perfect cube", "prime number", "factor"], "For example 49 = 7 × 7.", "sq_squares"),
  mc("The value of 25^{2} is", n(sq(25)), ["50", "525", "225"], "25 × 25 = 625."),
  mc("(2.5)^{2} equals", "6.25", ["5", "4.25", "6.5"], "2.5 × 2.5 = 6.25. It is a square but not a perfect square."),
  mc("Which of these numbers can NOT be a perfect square?", n(1237), ["1225", "1296", "1089"], "1237 ends in 7, and a square never ends in 2, 3, 7 or 8."),
  mc("The units digit of 47^{2} is", n(9), ["7", "4", "1"], "7 × 7 = 49 ends in 9.", "sq_units"),
  mc("Which of these squares ends in 6?", "34^{2}", ["38^{2}", "35^{2}", "33^{2}"], "A square ends in 6 when the number ends in 4 or 6: 34^{2} = 1156.", "sq_units"),
  mc("The number of zeros at the end of 600^{2} is", n(4), ["2", "3", "6"], "600 has 2 zeros, so its square has 2 × 2 = 4: 360000."),
  mc("The square of an odd number is always", "odd", ["even", "a multiple of 4", "a prime number"], "Odd × odd is odd, e.g. 9^{2} = 81."),
  mc("Which of these is a perfect square?", n(1296), ["1297", "1298", "1300"], "1296 = 36 × 36."),
  mc("A number ending in 6 is", "not always a square", ["always a square", "never a square", "always a cube"], "16 and 36 are squares, but 26 is not."),
  // ───────── odd numbers ─────────
  mc("The sum of the first 9 odd numbers is", n(81), ["45", "64", "99"], "The sum of the first n odd numbers is n^{2}: 9^{2} = 81.", "sq_lshape"),
  mc("1 + 3 + 5 + ... + 41 equals", n(sq(21)), ["400", "420", "442"], "41 is the 21st odd number, so the sum is 21^{2} = 441."),
  mc("The 100th odd number is", n(199), ["200", "201", "99"], "The nth odd number is 2n − 1, so 2 × 100 − 1 = 199."),
  mc("Given 35^{2} = 1225, the value of 36^{2} is", n(1296), ["1260", "1226", "1295"], "36^{2} = 35^{2} + the 36th odd number = 1225 + 71 = 1296."),
  mc("Subtracting 1, 3, 5, 7, ... from 49 one after another reaches 0 after", "7 steps", ["6 steps", "8 steps", "9 steps"], "49 = 7^{2}, and 0 is reached after 7 odd numbers."),
  mc("The difference (n + 1)^{2} − n^{2} equals", "2n + 1", ["2n", "n + 1", "2n − 1"], "(n + 1)^{2} − n^{2} = 2n + 1, the next odd number."),
  mc("Given 40^{2} = 1600, the value of 41^{2} is", n(1681), ["1640", "1601", "1680"], "41^{2} = 1600 + the 41st odd number = 1600 + 81 = 1681."),
  // ───────── between squares, triangular numbers ─────────
  mc("How many numbers lie between 12^{2} and 13^{2}?", n(24), ["12", "13", "25"], "There are 2n numbers between n^{2} and (n + 1)^{2}: 2 × 12 = 24.", "sq_between"),
  mc("How many numbers lie between the squares of 99 and 100?", n(198), ["99", "100", "199"], "2 × 99 = 198."),
  mc("The largest perfect square below 500 is", n(484), ["499", "441", "529"], "22^{2} = 484 and 23^{2} = 529."),
  mc("How many perfect squares lie from 101 to 200?", n(4), ["3", "5", "6"], "121, 144, 169 and 196."),
  mc("The triangular number after 15 is", n(21), ["20", "22", "25"], "The triangular numbers go 1, 3, 6, 10, 15, 21, adding 2, 3, 4, 5, 6.", "sq_tri"),
  mc("The sum of the two consecutive triangular numbers 15 and 21 is", "36, which is 6^{2}", ["35", "37", "36, which is 5^{2}"], "Two consecutive triangular numbers always add up to a square: 15 + 21 = 36 = 6^{2}.", "sq_tri"),
  mc("In 6^{2} + 7^{2} + 42^{2} = (__)^{2} the missing number is", n(43), ["42", "44", "49"], "6 × 7 = 42, and the answer is 1 more than it: 43. Check: 36 + 49 + 1764 = 1849 = 43^{2}."),
  // ───────── square roots ─────────
  mc("The square root of 169 is", n(13), ["12", "14", "84"], "13 × 13 = 169."),
  mc("The two integer square roots of 81 are", "+9 and −9", ["+9 only", "+8 and −8", "+81 and −81"], "9^{2} = 81 and (−9)^{2} = 81."),
  mc("√1764 equals", n(root(1764)), ["32", "52", "46"], `1764 = ${pfs(1764)}, so the square root of 1764 is 2 × 3 × 7 = 42.`, "sq_pairs"),
  mc("The smallest number by which 72 must be multiplied to get a perfect square is", n(mulBy(72, 2)), ["3", "4", "6"], `72 = ${pfs(72)}. The 2 has no partner, so multiply by 2 to get 144 = 12^{2}.`),
  mc("The smallest number by which 12 must be multiplied to get a perfect square is", n(mulBy(12, 2)), ["2", "4", "6"], `12 = ${pfs(12)}. The 3 is alone, so multiply by 3 to get 36.`),
  mc("The smallest number by which 180 must be divided to get a perfect square is", n(divBy(180, 2)), ["2", "3", "9"], `180 = ${pfs(180)}. The 5 is alone, so divide by 5 to get 36.`),
  mc("The side of a square of area 576 m^{2} is", "24 m", ["22 m", "26 m", "288 m"], `576 = ${pfs(576)}, so the side is 2^{3} × 3 = 24.`),
  mc("√(2^{2} × 3^{4}) equals", n(18), ["12", "36", "6"], "2 × 3^{2} = 18."),
  mc("The smallest perfect square divisible by both 6 and 8 is", n(144), ["48", "24", "72"], "LCM = 24 = 2^{3} × 3. Multiply by 2 × 3 = 6 to get 144 = 12^{2}."),
  mc("√200 lies between", "14 and 15", ["13 and 14", "15 and 16", "20 and 21"], "14^{2} = 196 and 15^{2} = 225."),
  mc("√1521 equals", n(39), ["37", "41", "49"], "1521 = 3^{2} × 13^{2} = 39^{2}."),
  mc("A number is a perfect square if its prime factors", "can be split into two identical groups", ["are all different", "can be split into three identical groups", "are all even"], "Every prime must appear in pairs.", "sq_pairs"),
  // ───────── cubes ─────────
  mc("The value of 4^{3} is", n(64), ["12", "16", "81"], "4 × 4 × 4 = 64.", "sq_cubes"),
  mc("The value of 15^{3} is", n(cu(15)), ["225", "3225", "3390"], "15 × 15 × 15 = 3375."),
  mc("(−4)^{3} equals", "−64", ["64", "−12", "−16"], "The cube of a negative number is negative: (−4) × (−4) × (−4) = −64."),
  mc("A cube of side 6 cm is made of how many unit cubes?", n(216), ["36", "108", "18"], "6 × 6 × 6 = 216."),
  mc("The units digit of 17^{3} is", n(3), ["7", "9", "1"], "17^{3} = 4913. A number ending in 7 has a cube ending in 3.", "sq_cdigits"),
  mc("The units digit of 28^{3} is", n(2), ["8", "4", "6"], "28^{3} = 21952. A number ending in 8 has a cube ending in 2.", "sq_cdigits"),
  mc("Which of these is a perfect cube?", n(729), ["728", "730", "700"], "729 = 9 × 9 × 9."),
  mc("The cube of an even number is always", "even", ["odd", "a multiple of 3", "a prime number"], "Even × even × even is even, e.g. 6^{3} = 216."),
  mc("The number of zeros at the end of 300^{3} is", n(6), ["2", "3", "9"], "300 has 2 zeros, but 300^{3} = 27000000 has 6, since each cube has 3 times as many zeros."),
  mc("The smallest number that is the sum of two cubes in two different ways is", n(1729), ["1000", "1331", "1728"], "1729 = 1^{3} + 12^{3} = 9^{3} + 10^{3}, the Hardy–Ramanujan number."),
  mc("13 + 15 + 17 + 19 equals", n(64), ["16", "52", "81"], "n^{3} is the sum of n consecutive odd numbers; for n = 4 it is 64.", "sq_cubeodd"),
  mc("The first of the 5 consecutive odd numbers that add up to 5^{3} is", n(21), ["19", "23", "25"], "The first one is n^{2} − n + 1 = 25 − 5 + 1 = 21."),
  // ───────── cube roots ─────────
  mc("The cube root of 1728 is", n(croot(1728)), ["14", "24", "42"], `1728 = ${pfs(1728)} = 2^{3} × 2^{3} × 3^{3}, so the cube root is 2 × 2 × 3 = 12.`),
  mc("The cube root of 3375 is", n(15), ["25", "35", "13"], "3375 = 3^{3} × 5^{3}, so the cube root is 3 × 5 = 15.", "sq_triplets"),
  mc("The cube root of −216 is", "−6", ["6", "−36", "−72"], "(−6)^{3} = −216."),
  mc("The cube root of 0.027 is", "0.3", ["0.03", "0.9", "0.13"], "0.3 × 0.3 × 0.3 = 0.027."),
  mc("The smallest number by which 1323 must be multiplied to get a perfect cube is", n(mulBy(1323, 3)), ["3", "9", "21"], `1323 = ${pfs(1323)}. The 3 forms a triplet but 7 appears only twice, so multiply by 7 to get 9261 = 21^{3}.`),
  mc("The smallest number by which 500 must be multiplied to get a perfect cube is", n(mulBy(500, 3)), ["5", "4", "10"], `500 = ${pfs(500)}. The 5 forms a triplet, but 2 appears only twice, so multiply by 2 to get 1000.`),
  mc("The cube root of 12167 is", n(23), ["21", "27", "17"], "It ends in 7, so the root ends in 3; the left part 12 lies between 2^{3} and 3^{3}, so the tens digit is 2.", "sq_cdigits"),
  mc("The cube root of 32768 is", n(32), ["22", "28", "38"], "It ends in 8, so the root ends in 2; the left part 32 lies between 3^{3} and 4^{3}, so the tens digit is 3."),
  mc("The cube root of 46656 is", n(36), ["26", "46", "16"], `46656 = ${pfs(46656)}, so the cube root is 2^{2} × 3^{2} = 36.`),
  mc("A number is a perfect cube if its prime factors", "can be split into three identical groups", ["can be split into two identical groups", "are all odd", "are all different"], "Every prime must appear in triplets.", "sq_triplets"),
  // ───────── differences, number of factors, history ─────────
  mc("For the squares 1, 4, 9, 16, 25, ... the successive differences become equal after", "2 levels", ["1 level", "3 levels", "never"], "The first level 3, 5, 7, 9 and the second level 2, 2, 2.", "sq_diff"),
  mc("For the cubes 1, 8, 27, 64, ... the third-level difference is", n(6), ["2", "3", "12"], "The levels are 7, 19, 37 ...; 12, 18, 24 ...; then 6, 6, 6.", "sq_diff"),
  mc("The number of factors of 3600 is", n(nFactors(3600)), ["36", "40", "60"], `3600 = ${pfs(3600)}, so (4 + 1)(2 + 1)(2 + 1) = 45.`),
  mc("In ancient Sanskrit works the word varga stood for", "a square", ["a cube", "a root", "a triangle"], "Varga meant a square figure and the square of a number; ghana meant a cube."),
  mc("The word 'root' for square root and cube root comes from the Sanskrit word", "mula", ["pada only", "ghana", "krti"], "Mula (root of a plant, origin) gave varga-mula and ghana-mula, then jidhr in Arabic and radix in Latin."),
  mc("The smallest 4-digit perfect square is", n(1024), ["1000", "1089", "1296"], "31^{2} = 961 has 3 digits, and 32^{2} = 1024."),
  mc("The number of 4-digit perfect cubes is", n(12), ["10", "11", "13"], "10^{3} = 1000 up to 21^{3} = 9261: 21 − 10 + 1 = 12."),
  mc("Which is greater, 67^{2} − 66^{2} or 43^{2} − 42^{2}?", "67^{2} − 66^{2}", ["43^{2} − 42^{2}", "They are equal", "It cannot be said"], "(n + 1)^{2} − n^{2} = 2n + 1, so the first is 133 and the second is 85."),
  mc("The cube root of 8 × 27 is", n(6), ["12", "36", "216"], "8 × 27 = 216 = 6^{3}, so the cube root is 6.")
];

// ───────── assertion-reason, placed through the list ─────────
const A: QuizQuestion[] = [
  ar("A number ending in 3 can never be a perfect square.", "The square of a whole number ends in 0, 1, 4, 5, 6 or 9.", 0, "Squares never end in 2, 3, 7 or 8, so R explains A."),
  ar("The locker numbered 50 is open at the end of the puzzle.", "Only lockers with an odd number of factors are open.", 3, "A is false: 50 has 6 factors (1, 2, 5, 10, 25, 50), so it is closed. R is true."),
  ar("The sum of the first 15 odd numbers is 225.", "The sum of the first n odd numbers is n^{2}.", 0, "15^{2} = 225, and R is the rule that gives A."),
  ar("There are 18 numbers between 9^{2} and 10^{2}.", "There are 2n numbers between n^{2} and (n + 1)^{2}.", 0, "81 and 100 have 82 to 99 between them: 18 numbers, 2 × 9."),
  ar("The number 2500 is a perfect square.", "Every number with an even number of zeros at the end is a perfect square.", 2, "2500 = 50^{2}, so A is true. R is false: 200 has 2 zeros but is not a square."),
  ar("The square of an even number is even.", "The square of an odd number is odd.", 1, "Both are true, but R does not explain A."),
  ar("98 must be multiplied by 2 to make it a perfect square.", "98 = 2 × 7 × 7, so the prime factor 2 has no pair.", 0, "98 × 2 = 196 = 14^{2}. R explains A."),
  ar("The sum of two consecutive triangular numbers is always a square.", "15 + 21 = 36 = 6^{2}.", 1, "Both are true, but one example does not explain why it always happens."),
  ar("144 has an odd number of factors.", "Only square numbers have an odd number of factors.", 0, "144 = 12^{2} has 15 factors. R explains A."),
  ar("√50 is exactly 7.", "7^{2} = 49.", 3, "A is false because 49 ≠ 50, so √50 is a little more than 7. R is true."),
  ar("The cube of any number ending in 5 ends in 5.", "5 × 5 × 5 = 125.", 0, "125 ends in 5 and the units digit of a cube depends only on the units digit of the number."),
  ar("A perfect cube can end with exactly two zeros.", "A number with k zeros at the end has a cube with 3k zeros at the end.", 3, "A is false: a cube has 0, 3, 6, ... zeros. R is true."),
  ar("1000 is a perfect cube.", "1000 = 2^{3} × 5^{3}, so its prime factors form two triplets.", 0, "The cube root is 2 × 5 = 10."),
  ar("The cube of a negative number is negative.", "The cube root of a negative number is positive.", 2, "A is true, e.g. (−3)^{3} = −27. R is false: the cube root of −27 is −3."),
  ar("The cube root of 3375 is 15.", "3375 = 3^{3} × 5^{3}.", 0, "One number from each triplet gives 3 × 5 = 15."),
  ar("64 is both a perfect square and a perfect cube.", "64 = 2^{6}, and 6 is a multiple of both 2 and 3.", 0, "64 = 8^{2} = 4^{3}."),
  ar("3^{3} + 4^{3} + 5^{3} = 6^{3}.", "27 + 64 + 125 = 216.", 0, "27 + 64 + 125 = 216 = 6^{3}."),
  ar("The numbers 6, 8 and 10 form a Pythagorean triplet.", "6^{2} + 8^{2} = 10^{2}.", 0, "36 + 64 = 100, so R explains A."),
  ar("1729 is the smallest number that is the sum of two cubes in two different ways.", "1729 = 1^{3} + 12^{3} = 9^{3} + 10^{3}.", 0, "R shows the two ways, which is the property in A."),
  ar("The units digit of the cube of 12 is 8.", "A number ending in 2 has a cube ending in 8.", 0, "12^{3} = 1728, and 2 × 2 × 2 = 8."),
  ar("The units digit of 23^{2} is 9.", "3 × 3 = 9.", 0, "529 ends in 9, since the units digit of a square depends only on the units digit of the number."),
  ar("The sum 1 + 3 + 5 + 7 + 9 + 11 = 36.", "A square can be grown by adding L-shaped layers of odd numbers of tiles.", 0, "6 odd numbers add up to 6^{2} = 36, and the L-shaped layers explain it."),
  ar("The 20th odd number is 41.", "The nth odd number is 2n − 1.", 3, "A is false: 2 × 20 − 1 = 39. R is true."),
  ar("Every perfect square has exactly two integer square roots.", "(−7)^{2} = 49 as well as 7^{2} = 49.", 0, "R shows both roots of 49."),
  ar("The cube root of 1000000 is 1000.", "1000000 = 10^{6} = (10^{2})^{3}.", 3, "A is false: the cube root of 1000000 is 100. R is true, and it gives (10^{2})^{3}, so the root is 10^{2} = 100.")
];

// 75 plain questions with an assertion-reason one after every third
const out: QuizQuestion[] = [];
let ai = 0;
M.forEach((q, i) => { out.push(q); if ((i + 1) % 3 === 0 && ai < A.length) out.push(A[ai++]); });
while (ai < A.length) out.push(A[ai++]);
void lcm;
export const SQ8_MCQS: QuizQuestion[] = out.map((q, i) => ({ ...q, id: i + 1 }));
