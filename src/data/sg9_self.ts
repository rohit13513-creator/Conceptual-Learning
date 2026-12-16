import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// SELF ASSESSMENT: Class IX Maths, Predicting What Comes Next: Exploring Sequences and Progressions. 100 questions, 90 minutes, harder
// as you go: level 1 (1 to 30), level 2 (31 to 65), level 3 (66 to 100). These are different from the question bank.
// Values are computed in code, not typed by hand. A fraction is written ⟦top¦bottom⟧.

const s = (n: number): string => String(Math.round(n * 1000) / 1000).replace("-", "−");
const ap = (a: number, d: number, n: number) => a + (n - 1) * d;
const gp = (a: number, r: number, n: number) => a * r ** (n - 1);
const apSum = (a: number, d: number, n: number) => (n * (2 * a + (n - 1) * d)) / 2;
const list = (f: (n: number) => number, k = 4) => Array.from({ length: k }, (_, i) => s(f(i + 1))).join(", ");
const sumN = (n: number) => (n * (n + 1)) / 2;

/** "the nth term of the AP a, a + d, ... is" */
const apTerm = (a: number, d: number, n: number) => {
  const v = ap(a, d, n);
  return mc(`The ${n}th term of the AP ${list((i) => ap(a, d, i), 3)}, ... is`, s(v), [s(v + d), s(v - d), s(a + n * d + 1)], `a + (n − 1)d = ${s(v)}.`);
};
/** which position does a given value of an AP have */
const apPos = (a: number, d: number, n: number) =>
  mc(`In the AP ${list((i) => ap(a, d, i), 3)}, ..., the number ${s(ap(a, d, n))} is the term at position`, `${n}`, [`${n - 1}`, `${n + 1}`, `${n + 2}`], `(${s(ap(a, d, n))} − ${s(a)}) ÷ ${s(d)} + 1 = ${n}.`);
const gpTerm = (a: number, r: number, n: number) => {
  const v = gp(a, r, n);
  return mc(`The ${n}th term of the GP ${list((i) => gp(a, r, i), 3)}, ... is`, s(v), [s(v * r), s(v / r), s(a * r * n)], `ar^{n−1} = ${s(v)}.`);
};

const M: QuizQuestion[] = [
  // ═════════ level 1 ═════════
  mc("The next term of 5, 10, 15, 20 is", "25", ["30", "22", "24"], "Add 5."),
  mc("The next term of 2, 4, 8, 16 is", "32", ["24", "20", "30"], "Multiply by 2."),
  mc("The next term of 81, 27, 9, 3 is", "1", ["0", "⟦1¦3⟧", "2"], "Divide by 3."),
  mc("The next two terms of 3, 7, 11, 15 are", "19, 23", ["18, 21", "19, 22", "20, 25"], "Add 4."),
  mc("The next term of 1, 4, 9, 16, 25 is", "36", ["34", "30", "49"], "6²."),
  apTerm(2, 3, 8),
  apTerm(7, 4, 10),
  apTerm(20, -3, 9),
  apTerm(1, 2, 25),
  gpTerm(1, 2, 8),
  gpTerm(2, 3, 5),
  gpTerm(64, 0.5, 6),
  mc("For tₙ = 4n + 1, t₆ is", `${4 * 6 + 1}`, ["24", "29", "21"], "4 × 6 + 1."),
  mc("For tₙ = 7 − 2n, t₅ is", s(7 - 10), ["3", "17", "−5"], "7 − 10 = −3."),
  mc("For tₙ = n(n − 1), t₇ is", `${7 * 6}`, ["56", "49", "13"], "7 × 6."),
  mc("For tₙ = 2ⁿ + 1, t₄ is", `${16 + 1}`, ["9", "33", "15"], "16 + 1."),
  mc("Which of these is an AP?", "9, 6, 3, 0", ["1, 2, 4, 7", "2, 4, 8, 16", "1, 4, 9, 16"], "The difference is −3 each time."),
  mc("Which of these is a GP?", "5, 15, 45, 135", ["5, 10, 15, 20", "1, 3, 6, 10", "2, 5, 8, 11"], "The ratio is 3."),
  mc("The common difference of 1.5, 3.5, 5.5 is", "2", ["1.5", "3.5", "−2"], "3.5 − 1.5 = 2."),
  mc("The common ratio of 4, 12, 36 is", "3", ["8", "4", "⟦1¦3⟧"], "12 ÷ 4 = 3."),
  mc("The sum 1 + 2 + ... + 15 is", `${sumN(15)}`, ["105", "150", "225"], "⟦15 × 16¦2⟧."),
  // ═════════ level 2 ═════════
  apTerm(3, 7, 18),
  apTerm(100, -6, 15),
  apTerm(-8, 3, 20),
  apPos(4, 5, 21),
  apPos(7, 8, 16),
  apPos(50, -4, 11),
  apPos(-20, 6, 12),
  gpTerm(5, 2, 9),
  gpTerm(2, 5, 6),
  gpTerm(729, 1 / 3, 7),
  gpTerm(1, -2, 8),
  mc("For u₁ = 4 and uₙ = uₙ₋₁ + 6, u₆ is", `${ap(4, 6, 6)}`, ["40", "28", "36"], "4 + 5 × 6."),
  mc("For u₁ = 2 and uₙ = 3uₙ₋₁, u₅ is", `${gp(2, 3, 5)}`, ["486", "54", "30"], "2 × 3⁴."),
  mc("For u₁ = 1 and uₙ = 2uₙ₋₁ + 1, u₅ is", "31", ["15", "63", "29"], "1, 3, 7, 15, 31."),
  mc("For a₁ = 100 and aₙ = aₙ₋₁ ÷ 2, a₄ is", "12.5", ["25", "6.25", "50"], "100, 50, 25, 12.5."),
  mc("For F₁ = 2, F₂ = 3 and Fₙ = Fₙ₋₁ + Fₙ₋₂, F₆ is", "21", ["13", "34", "18"], "2, 3, 5, 8, 13, 21."),
  mc("The nth term of 6, 11, 16, 21, ... is", "5n + 1", ["6n − 1", "n + 5", "5n + 6"], "a = 6, d = 5."),
  mc("The nth term of 30, 26, 22, ... is", "34 − 4n", ["30 − 4n", "4n + 26", "26 + 4n"], "30 − 4(n − 1)."),
  mc("The nth term of 7, 21, 63, ... is", "7 × 3^{n−1}", ["3 × 7^{n−1}", "7 × 3^{n}", "7n × 3"], "a = 7, r = 3."),
  mc("An AP has a = 5 and d = 6. Its 40th term is", `${ap(5, 6, 40)}`, ["245", "240", "233"], "5 + 39 × 6."),
  mc("A GP has a = 6 and r = 2. Its 7th term is", `${gp(6, 2, 7)}`, ["768", "192", "84"], "6 × 2⁶."),
  mc("An AP has t₂ = 9 and t₆ = 25. Its d is", "4", ["16", "5", "3"], "4d = 16."),
  mc("An AP has t₄ = 17 and t₉ = 42. Its first term is", "2", ["5", "7", "12"], "d = 5 and a = 17 − 15."),
  mc("A GP has t₂ = 6 and t₃ = 18. Its first term is", "2", ["3", "1", "12"], "r = 3 and a = 6 ÷ 3."),
  mc("A GP has t₃ = 20 and t₄ = 40. Its first term is", "5", ["10", "4", "2"], "r = 2 and a = 20 ÷ 4."),
  mc("The sum of the first 10 terms of 1, 3, 5, ... is", `${apSum(1, 2, 10)}`, ["55", "19", "121"], "10² = 100."),
  mc("The sum of the first 8 terms of 2, 4, 6, ... is", `${apSum(2, 2, 8)}`, ["64", "36", "80"], "8 × 9."),
  mc("The sum of the first 12 terms of 5, 9, 13, ... is", `${apSum(5, 4, 12)}`, ["312", "336", "54"], "⟦12¦2⟧ × (5 + 49)."),
  mc("21 + 22 + ... + 40 is", `${sumN(40) - sumN(20)}`, ["600", "620", "580"], "S₄₀ − S₂₀."),
  mc("101 + 102 + ... + 200 is", `${sumN(200) - sumN(100)}`, ["15000", "15100", "20100"], "S₂₀₀ − S₁₀₀."),
  mc("The number of two-digit numbers divisible by 5 is", "18", ["19", "17", "20"], "10 to 95 in fives."),
  mc("The number of multiples of 6 between 100 and 200 is", "17", ["16", "18", "15"], "102 to 198."),
  mc("A theatre has 20 seats in row 1 and 2 more in each next row. Row 15 has", `${ap(20, 2, 15)} seats`, ["50 seats", "46 seats", "30 seats"], "20 + 14 × 2."),
  mc("A person saves 100 in week 1 and 50 more each week. In week 12 the saving is", `${ap(100, 50, 12)}`, ["700", "600", "1200"], "100 + 11 × 50."),
  mc("A rumour spreads so that the number who know it triples every hour from 2. After 4 hours it is", `${2 * 3 ** 4}`, ["54", "24", "486"], "2 × 3⁴."),
  mc("A machine worth 80,000 loses half its value each year. After 3 years it is worth", "10,000", ["20,000", "40,000", "26,667"], "80000 × ⟦1¦8⟧."),
  mc("The stage number of 1, 5, 9, ... that first has more than 100 squares is", "26", ["25", "27", "24"], "4n − 3 > 100 gives n > 25.75."),
  // ═════════ level 3 ═════════
  apPos(3, 4, 76),
  mc("Which of these is a term of the AP 7, 12, 17, ...?", `${ap(7, 5, 30)}`, ["153", "150", "154"], "7 + 29 × 5 = 152."),
  mc("How many terms are there in the AP 9, 15, 21, ..., 201?", "33", ["32", "34", "35"], "(201 − 9) ÷ 6 + 1."),
  mc("How many terms are there in the GP 2, 6, 18, ..., 1458?", "7", ["6", "8", "9"], "3^{6} = 729."),
  mc("The 10th term from the end of 3, 8, 13, ..., 253 is", "208", ["203", "213", "198"], "253 − 9 × 5."),
  mc("The sum of the first n terms of an AP is Sₙ = n² + 2n. Its first term is", "3", ["1", "2", "5"], "S₁ = 1 + 2."),
  mc("For Sₙ = n² + 2n, the second term is", "5", ["8", "3", "4"], "S₂ − S₁ = 8 − 3."),
  mc("For Sₙ = 3n² + n, the common difference is", "6", ["3", "4", "2"], "Terms 4, 10, 16."),
  mc("If 2x, x + 10 and 3x + 2 are in AP, then x is", "6", ["4", "8", "10"], "2(x + 10) = 2x + 3x + 2 gives x = 6."),
  mc("If x, x + 3, x + 9 are in GP, then x is", "3", ["6", "2", "9"], "(x + 3)² = x(x + 9)."),
  mc("The three numbers in AP with sum 24 and product 440 are", "5, 8, 11", ["4, 8, 12", "6, 8, 10", "3, 8, 13"], "8(64 − d²) = 440 gives d = 3."),
  mc("Three numbers in GP with product 216 and middle term", "6", ["36", "18", "72"], "a³ = 216."),
  mc("The sum of the first 100 natural numbers minus the sum of the first 50 is", `${sumN(100) - sumN(50)}`, ["5050", "2500", "3825"], "5050 − 1275."),
  mc("The sum of all 3-digit multiples of 100 is", "4500", ["5000", "5500", "4400"], "100 to 900: 9 terms of average 500."),
  mc("The sum of the first 25 odd numbers is", "625", ["650", "600", "325"], "25²."),
  mc("The smallest n with 2^{n} greater than 1000 is", "10", ["9", "11", "8"], "2^{10} = 1024."),
  mc("1 + 2 + 4 + ... + 512 equals", "1023", ["1024", "511", "1025"], "2^{10} − 1."),
  mc("The sum 3 + 6 + 12 + 24 + 48 + 96 is", "189", ["192", "186", "381"], "3 × 63."),
  mc("A ball dropped from 32 m rises to half each time. The height after the 4th bounce is", "2 m", ["4 m", "8 m", "1 m"], "32 × ⟦1¦16⟧."),
  mc("A ball dropped from 16 m rises to half each time. The total distance till it hits the ground the third time is", "40 m", ["36 m", "32 m", "48 m"], "16 + 2 × (8 + 4)."),
  mc("The ratio of the area of the black part of the Sierpiński triangle at stages 3 and 2 is", "⟦3¦4⟧", ["⟦1¦4⟧", "⟦1¦3⟧", "3"], "Each stage keeps ⟦3¦4⟧."),
  mc("At stage 3 of the Sierpiński carpet the red area, out of 1, is", "⟦512¦729⟧", ["⟦64¦81⟧", "⟦8¦9⟧", "⟦1¦729⟧"], "(⟦8¦9⟧)³."),
  mc("The nth term of 2, 6, 12, 20, 30, ... is", "n(n + 1)", ["n² + 2", "2n² − n", "n² + 2n − 1"], "1 × 2, 2 × 3, 3 × 4."),
  mc("The nth term of 0, 3, 8, 15, 24, ... is", "n² − 1", ["n² + 1", "3n − 3", "n(n − 1)"], "1 − 1, 4 − 1, 9 − 1."),
  mc("The differences of 2, 5, 10, 17, 26 are", "3, 5, 7, 9", ["3, 3, 3, 3", "2, 4, 6, 8", "3, 6, 9, 12"], "They are odd numbers."),
  mc("The 100th term of 1, 4, 7, 10, ... is", `${ap(1, 3, 100)}`, ["301", "300", "295"], "1 + 99 × 3."),
  mc("The first negative term of 40, 35, 30, ... is at position", "10", ["9", "11", "8"], "40 − 5(n − 1) < 0 gives n > 9."),
  mc("The first term above 1000 in the GP 5, 10, 20, ... is", "1280", ["640", "2560", "1000"], "5 × 2^{8}."),
  mc("A number is added to each term of an AP. The new sequence is", "an AP with the same d", ["a GP", "not a progression", "an AP with a doubled d"], "Differences do not change."),
  mc("Each term of a GP is multiplied by 2. The new sequence is", "a GP with the same r", ["an AP", "a GP with ratio 2r", "not a progression"], "Ratios do not change."),
  mc("The arithmetic mean of 12 and 28, which makes 12, x, 28 an AP, is", "20", ["16", "24", "40"], "2x = 40."),
  mc("A positive number x that makes 4, x, 25 a GP is", "10", ["14.5", "100", "5"], "x² = 100."),
  // ═════════ assertion-reason ═════════
  ar("The sequence 9, 6, 3, 0 is an AP.", "Its consecutive differences are −3.", 0, "A constant difference."),
  ar("The sequence 5, 15, 45 is a GP.", "Its consecutive ratios are 3.", 0, "A constant ratio."),
  ar("The 40th term of the AP with a = 5 and d = 6 is 239.", "tₙ = a + (n − 1)d.", 0, "5 + 39 × 6 = 239."),
  ar("The sum of the first 25 odd numbers is 625.", "625 is a square number.", 1, "Both are true; the rule n² is the reason."),
  ar("Every sequence is an AP or a GP.", "Triangular numbers are a sequence.", 3, "A is false: triangular numbers are neither. R is true."),
  ar("The GP 48, 24, 12 has ratio 2.", "Each term is half of the one before.", 3, "A is false: r = ⟦1¦2⟧. R is true."),
  ar("The first negative term of 40, 35, 30, ... is −5.", "The AP has d = −5 and the term before it is 0.", 0, "40 − 45 = −5."),
  ar("The number 100 is a term of 2, 5, 8, ...", "For 2, 5, 8 the nth term is 3n − 1.", 3, "A is false: 3n = 101 is not possible. R is true."),
  ar("The 10th term of 1, 4, 7 is 28.", "The common difference is 4.", 2, "A is true: 1 + 9 × 3 = 28. R is false: d = 3."),
  ar("1 + 2 + 4 + 8 equals 15.", "The next term of this GP is 16.", 1, "Both are true; R is not the reason."),
];

export const SG9_SELF_ASSESSMENT: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
