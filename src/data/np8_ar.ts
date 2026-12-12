import type { AssertionReasonQuestion } from "../types-custom";

// Class VIII Maths, Number Play: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside the
// multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true and R false,
// D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const NP8_ASSERTIONS: AssertionReasonQuestion[] = [
  q("10 can be written as a sum of consecutive numbers.", "10 = 1 + 2 + 3 + 4.", "A", "The sum 1 + 2 + 3 + 4 is a sum of consecutive numbers and equals 10."),
  q("8 cannot be written as a sum of two or more consecutive natural numbers.", "8 is a power of 2.", "A", "Powers of 2 have no odd factor greater than 1, so they have no such sum."),
  q("The number 12 = 3 + 4 + 5 can be written as a sum of consecutive numbers.", "12 is a multiple of 4.", "B", "Both are true, but being a multiple of 4 does not give the sum of three consecutive numbers."),
  q("The sum of two odd numbers is odd.", "odd + even = odd.", "D", "A is false (3 + 5 = 8). R is true but it is about an odd number and an even number."),
  q("In a ± b ± c ± d, switching the sign of b changes the value by 2b.", "2b is always even.", "A", "The change is even, so the parity of the value stays the same."),
  q("3g + 5h is not always even.", "g = 1 and h = 2 give 3 + 10 = 13, which is odd.", "A", "One example with an odd value shows the expression is not always even."),
  q("4m + 2q is always even.", "4m + 2q = 2(2m + q).", "A", "The sum has the factor 2."),
  q("The sum of a number of the form 4p and a number of the form 4q + 2 is a multiple of 4.", "The remainders 0 and 2 add up to 2.", "D", "A is false: the sum is 4(p + q) + 2, with remainder 2. R is true."),
  q("If 8 divides two numbers, it divides their difference.", "8a − 8b = 8(a − b).", "A", "The difference has the factor 8."),
  q("A number divisible by both 6 and 4 is divisible by 12.", "6 × 4 = 24, so such a number is divisible by 24.", "C", "A is true because LCM(6, 4) = 12. R is false: the product 24 is not the LCM, and 12 is divisible by 6 and 4 but not by 24."),
  q("Numbers that leave remainder 3 when divided by 5 can be written 5k − 2.", "5k − 2 is 2 less than a multiple of 5, which is 3 more than the multiple before.", "A", "5k − 2 = 5(k − 1) + 3."),
  q("A number divisible by 5 ends in 0 or 5.", "A number is divisible by 5 only if it ends in 5.", "C", "A is true. R is false: 10 and 20 are divisible by 5."),
  q("100 leaves remainder 1 when divided by 9.", "100 = 99 + 1 and 99 is a multiple of 9.", "A", "The remainder is the leftover 1."),
  q("A number is divisible by 9 if its units digit is 9.", "99 is divisible by 9.", "D", "A is false (109 leaves remainder 1). R is true but one example does not prove the rule."),
  q("The digital root of 7309 is 1.", "7309 leaves remainder 1 when divided by 9.", "A", "The digital root equals the remainder on division by 9."),
  q("The digital roots of consecutive numbers repeat in a cycle of 9.", "Adding 1 to a number adds 1 to its digital root, and 9 is followed by 1.", "A", "So the roots go 1, 2, …, 9, 1, 2, …"),
  q("320185 leaves remainder 8 when divided by 11.", "320185 is an odd number.", "B", "Both are true (excess 8, shortfall 11, 8 − 11 = −3, which is 8 more), but being odd does not give the remainder."),
  q("3 and 8 are enough to test divisibility by 24.", "3 and 8 have no common factor and 3 × 8 = 24.", "A", "A number divisible by both is divisible by the LCM 24."),
  q("In BYE × 6 = RAY, the digit Y is 0.", "RAY = 630 is an even number.", "B", "Both are true (105 × 6 = 630), but Y = 0 comes from E = 5, not from RAY being even."),
  q("The product of two consecutive integers is always even.", "Of two consecutive integers one is a multiple of 2.", "A", "A product with an even factor is even."),
];
