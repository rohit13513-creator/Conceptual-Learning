import type { AssertionReasonQuestion } from "../types-custom";

// Class IX Maths, The World of Numbers: 20 assertion-reason questions for the separate Assertion section (different from
// the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A,
// C = A true and R false, D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const WN9_ASSERTIONS: AssertionReasonQuestion[] = [
  q("The Ishango bone suggests that early people knew about prime numbers.", "One column of the bone has groups of 11, 13, 17 and 19 notches.", "A", "Those four numbers are the primes between 10 and 20."),
  q("Zero was needed as a number, not only as a placeholder.", "Brahmagupta gave rules such as a + 0 = a and a × 0 = 0 for zero.", "A", "Rules for calculation turn a symbol into a number."),
  q("The product (−7) × (−6) is 42.", "A debt taken away from a person makes the person richer.", "A", "Debt times debt is a fortune: 7 × 6 = 42."),
  q("The sum of a fortune and a debt of equal size is zero.", "Dhana stands for positive numbers and Ṛṇa for negative numbers.", "B", "Both are true, but the meaning of the words does not explain why the sum is zero: 5 + (−5) = 0."),
  q("The integers are closed under subtraction.", "The quotient of two integers is always an integer.", "C", "A is true, for example 5 − 8 = −3, but 1 ÷ 2 is not an integer, so R is false."),
  q("The quotient ⟦3¦5⟧ ÷ 0 is a rational number.", "Division by zero has no meaning.", "D", "A is false: no rational number is the result of dividing by zero, and R is the reason."),
  q("The rational number ⟦12¦18⟧ is marked at the same point as ⟦2¦3⟧ on the number line.", "Both ⟦12¦18⟧ and ⟦2¦3⟧ are positive and less than 1.", "B", "Both are true, but the reason is that dividing 12 and 18 by 6 gives ⟦2¦3⟧."),
  q("Between any two rational numbers there is always another rational number.", "The average of two rational numbers is a rational number lying between them.", "A", "The average ⟦a + b¦2⟧ lies midway."),
  q("The distance between ⟦1¦2⟧ and −⟦1¦2⟧ on the number line is 0.", "The distance between a and b is |a − b|.", "D", "A is false: the distance is |⟦1¦2⟧ + ⟦1¦2⟧| = 1."),
  q("√2 can be marked on the number line with a ruler and a compass.", "√2 is an irrational number.", "B", "Both are true, but the marking works because a right triangle with both legs 1 has hypotenuse √2."),
  q("The same proof by contradiction works for √4.", "If 2 divides p^{2}, then 2 divides p.", "D", "A is false because √4 = 2 is rational, so the proof must fail at some step; R is a true statement."),
  q("√9 is irrational.", "9 is not a perfect cube.", "D", "A is false because √9 = 3, but R is true: 9 is not a perfect cube."),
  q("The decimal expansion of ⟦3¦16⟧ repeats.", "The only prime factor of 16 is 2.", "D", "A is false: ⟦3¦16⟧ = 0.1875, which terminates because only the prime 2 occurs."),
  q("⟦1¦12⟧ has a terminating decimal.", "12 = 2^{2} × 3.", "D", "A is false: the factor 3 makes the decimal repeat, and R is a true statement about 12."),
  q("The decimal 0.(5) equals ⟦5¦9⟧.", "Multiplying 0.(5) by 10 and subtracting gives 9x = 5.", "A", "One digit repeats, so multiply by 10."),
  q("0.(9) is a little less than 1.", "A terminating decimal can also be written with repeating nines.", "D", "A is false: 0.(9) is exactly 1, and R is a true statement about non-unique decimals."),
  q("The number 1.2(3) can be written as ⟦37¦30⟧.", "For 1.2(3) the denominator is 99.", "C", "The denominator is 90 (one repeating digit and one non-repeating digit): ⟦111¦90⟧ = ⟦37¦30⟧."),
  q("If a, b are rational and non-zero, then a + b is always rational.", "√2 + √2 is a rational number.", "C", "A is true by closure, but √2 + √2 = 2√2 is irrational, so R is false."),
  q("The square root spiral has hypotenuses √2, √3, 2, √5, ...", "Every new triangle has one leg 1 and the other leg equal to the previous hypotenuse.", "A", "Pythagoras gives √(k + 1) from legs √k and 1."),
  q("Real numbers include both rational and irrational numbers.", "The real numbers are the rational and irrational numbers taken together.", "A", "That is the definition of ℝ."),
];
