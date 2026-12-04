import type { AssertionReasonQuestion } from "../types-custom";
import { u } from "./rn10Util";

// Class X Maths, Real Numbers: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside the
// multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true and R false,
// D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion: u(assertion), reason: u(reason), correctOption, explanation: u(explanation) };
};

export const RN10_ASSERTIONS: AssertionReasonQuestion[] = [
  q("21 is a composite number.", "21 has factors other than 1 and itself.", "A", "21 = 3 × 7"),
  q("The numbers 8 and 15 are coprime.", "Their only common factor is 1.", "A", "8 = 2^3 and 15 = 3 × 5."),
  q("The HCF of 4 and 9 is 1.", "4 and 9 are prime numbers.", "C", "A is true; R is false because both are composite."),
  q("2 is a composite number.", "Every composite number has more than two factors.", "D", "A is false because 2 is prime; R is true."),
  q("The prime factorisation of 120 is 2^3 × 3 × 5.", "Every composite number can be written as a product of primes in only one way, apart from the order.", "A", "R is the Fundamental Theorem of Arithmetic."),
  q("The LCM of 12 and 18 is 36.", "The HCF of 12 and 18 is 6.", "B", "Both are true, but the HCF alone does not give the reason."),
  q("The LCM of 7 and 11 is 77.", "The LCM of two coprime numbers is their product.", "A", "R explains A."),
  q("The HCF of 24 and 36 is 72.", "The HCF of two numbers is a factor of each of them.", "D", "A is false: 72 is the LCM and the HCF is 12."),
  q("8^n cannot end with the digit 0 for any natural number n.", "The only prime factor of 8^n is 2.", "A", "A factor 5 is needed for a number to end in 0."),
  q("15^n can end with the digit 0 for some natural number n.", "15^n has 3 and 5 as its only prime factors.", "D", "A is false because the factor 2 is missing; R is true."),
  q("√7 is irrational.", "7 is a prime number.", "A", "The square root of a prime is irrational."),
  q("√25 is irrational.", "25 is not a prime number.", "D", "A is false because √25 = 5; R is true."),
  q("2 + √5 is irrational.", "√5 is irrational and the sum of a rational and an irrational number is irrational.", "A", "R explains A."),
  q("0 × √3 is a rational number.", "The product of any rational number and an irrational number is irrational.", "C", "A is true; R is false because the rational number must be non-zero."),
  q("The sum √2 + (−√2) is rational.", "The sum of two irrational numbers is always irrational.", "C", "A is true as the sum is 0; R is false."),
  q("If 3 divides a^2, then 3 divides a, where a is a positive integer.", "3 is a prime number.", "A", "This is Theorem 1.2 with p = 3."),
  q("If 4 divides a^2, then 4 must divide a.", "36 = 6^2 is divisible by 4.", "D", "A is false because 4 does not divide 6; R is true."),
  q("22/7 is an irrational number.", "π is an irrational number.", "D", "22/7 is a fraction, only close to π."),
  q("The greatest number of columns in which 616 soldiers and a band of 32 can march is 8.", "It is the HCF of 616 and 32.", "A", "616 = 2^3 × 7 × 11 and 32 = 2^5."),
  q("2 × 3 × 5 × 7 × 11 × 13 + 1 is a composite number.", "It is an even number.", "C", "30031 = 59 × 509, so A is true; R is false because it is odd."),
];
