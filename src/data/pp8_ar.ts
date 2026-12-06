import type { AssertionReasonQuestion } from "../types-custom";

// Class VIII Maths, Power Play: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside the
// multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true and R false,
// D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const PP8_ASSERTIONS: AssertionReasonQuestion[] = [
  q("2^{6} is equal to 64.", "2^{6} is the product of six 2s.", "A", "2 × 2 × 2 × 2 × 2 × 2 = 64"),
  q("5^{2} is equal to 10.", "5^{2} means 5 multiplied by 5.", "D", "5^{2} = 25, so the assertion is false and the reason is true."),
  q("(−5)^{3} is negative.", "A negative number raised to an odd power is negative.", "A", "(−5)^{3} = −125"),
  q("7^{1} is equal to 7.", "Any number to the power 1 is the number itself.", "A", "There is only one factor."),
  q("10^{4} is equal to 10,000.", "10^{4} is 10 added 4 times.", "C", "The reason is false: 10 is multiplied 4 times, not added."),
  q("3^{4} × 3^{2} is equal to 3^{6}.", "To multiply powers of the same base, the exponents are added.", "A", "4 + 2 = 6"),
  q("5^{3} × 2^{3} is equal to 1000.", "1000 is a power of 10.", "B", "Both are true. The assertion is explained by (5 × 2)^{3} = 10^{3}, not by the reason."),
  q("(4^{3})^{2} is equal to 4^{5}.", "(n^{a})^{b} = n^{ab}.", "D", "(4^{3})^{2} = 4^{6}, so the assertion is false."),
  q("2^{0} + 3^{0} is equal to 2.", "Any non-zero number to the power 0 is 1.", "A", "1 + 1 = 2"),
  q("4^{−1} is equal to 0.25.", "n^{−1} = ⟦1¦n⟧ when n is not 0.", "A", "⟦1¦4⟧ = 0.25"),
  q("The standard form of 3,00,000 is 3 × 10^{5}.", "In standard form the first number is at least 1 and less than 10.", "B", "Both are true. The exponent is 5 because the decimal point moves 5 places."),
  q("After 2 more folds, the paper is 4 times as thick as before.", "Each fold doubles the thickness.", "A", "2 × 2 = 4"),
  q("A 4-digit lock has 40 possible passwords.", "Each of the 4 places has 10 choices.", "D", "The number of passwords is 10^{4} = 10000."),
  q("3^{10} ÷ 3^{4} is equal to 3^{6}.", "To divide powers of the same base, the exponents are subtracted.", "A", "10 − 4 = 6"),
  q("0^{3} is equal to 0.", "0^{0} is equal to 1.", "C", "A is true. 0^{0} is not defined by the rule, which needs a non-zero base."),
  q("2^{50} is the square of 2^{25}.", "(2^{25})^{2} = 2^{50}.", "A", "25 × 2 = 50"),
  q("The units digit of 6^{40} is 6.", "Every power of a number ending in 6 also ends in 6.", "A", "6 × 6 = 36 ends in 6 again."),
  q("8.2 × 10^{9} is greater than 9.8 × 10^{8}.", "In standard form, the number with the larger exponent is larger.", "A", "9 is more than 8."),
  q("64 is both a square and a cube.", "64 = 2^{6}, and 6 is a multiple of both 2 and 3.", "A", "64 = 8^{2} = 4^{3}"),
  q("q^{46} is a 4th power, where q is a prime.", "46 is not a multiple of 4.", "D", "The assertion is false for the very reason that 46 is not a multiple of 4."),
];
