import type { AssertionReasonQuestion } from "../types-custom";

// Class IX Maths, Predicting What Comes Next: 20 assertion-reason questions for the separate Assertion section (different from the
// 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A,
// C = A true and R false, D = A false and R true. A fraction is written ⟦top¦bottom⟧.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const SG9_ASSERTIONS: AssertionReasonQuestion[] = [
  q("The next term of 1, 3, 6, 10, 15 is 21.", "The sixth triangular number is 1 + 2 + 3 + 4 + 5 + 6.", "A", "That sum is 21."),
  q("The next odd number after 13 is 14.", "Odd numbers differ by 2.", "D", "A is false: it is 15. R is true."),
  q("The sequence 6, 12, 24, 48, 96 is infinite.", "It has a last term.", "D", "A is false: a sequence with a last term is finite. R is true."),
  q("The 53rd odd number is 105.", "All odd numbers are natural numbers.", "B", "Both are true; 105 comes from 2n − 1 with n = 53."),
  q("The sequence 3, 6, 30, 870 comes from sₙ = sₙ₋₁(sₙ₋₁ − 1).", "A recursive rule uses earlier terms.", "B", "Both are true; R does not check the particular terms 3 × 2, 6 × 5, 30 × 29."),
  q("332 is the 113th term of 3n − 7.", "3n − 7 = 332 gives n = 113.", "A", "3 × 113 = 339 and 339 − 7 = 332."),
  q("The common difference of 11, 7, 3, −1 is 4.", "The difference is found by subtracting a term from the next one.", "D", "A is false: d = 7 − 11 = −4. R is true."),
  q("The nth term of 2, 5, 8, 11 is 3n − 1.", "The first term is 2 and the common difference is 3.", "A", "2 + (n − 1)3 = 3n − 1."),
  q("The 35th term of 21, 18, 15, ... is −81.", "This AP has common difference −3.", "A", "21 − 34 × 3 = −81."),
  q("0 is not a term of 21, 18, 15, ...", "The common difference of this AP is −3.", "D", "A is false: 21 − 7 × 3 = 0, so 0 is the 8th term. R is true."),
  q("1 + 2 + ... + 100 is 5050.", "Sₙ = n(n + 1).", "C", "A is true. R is false: Sₙ = ⟦n(n + 1)¦2⟧."),
  q("The 2-digit multiples of 3 add to 1665.", "1665 is a multiple of 3.", "B", "Both are true; the sum is ⟦30¦2⟧ × (12 + 99), not a result of R."),
  q("A salary of 5,00,000 rising by 20,000 a year reaches 7,00,000 after 10 increments.", "The salaries form an AP with d = 20,000.", "A", "500000 + 10 × 20000 = 700000."),
  q("The nth term of the GP 2, 10, 50 is 2 × 5^{n}.", "The common ratio is 5.", "D", "A is false: it is 2 × 5^{n−1}. R is true."),
  q("The ratio of the GP 4, ⟦8¦3⟧, ⟦16¦9⟧ is ⟦2¦3⟧.", "The terms of this GP get larger.", "C", "A is true. R is false: the terms get smaller."),
  q("128 is the 13th term of 2, 2√2, 4, ...", "The ratio of this GP is √2.", "A", "2 × (√2)^{12} = 2 × 64 = 128."),
  q("The black area of the Sierpiński triangle gets closer to 0.", "At each stage only ⟦3¦4⟧ of the black area is kept.", "A", "(⟦3¦4⟧)^{n} becomes very small."),
  q("The number of red squares in the Sierpiński carpet at stage 4 is 4096.", "The carpet has 9 small squares at each step and all are kept.", "C", "A is true: 8^{4} = 4096. R is false: the centre square is removed, so 8 are kept."),
  q("If the 4th, 10th and 16th terms of a GP are x, y, z, then y is the average of x and z.", "These positions are equally spaced.", "D", "A is false: y² = xz, so x, y, z are in GP. R is true."),
  q("The sum of the first 20 terms of 2, 5, 8, ... is 620.", "The sum of an AP of n terms is ⟦n¦2⟧ (first + last).", "D", "A is false: the last term is 59 and 10 × 61 = 610. R is true."),
];
