import type { AssertionReasonQuestion } from "../types-custom";
import { u } from "./py10Util";

// Class X Maths, Polynomials: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside the
// multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true and R false,
// D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion: u(assertion), reason: u(reason), correctOption, explanation: u(explanation) };
};

export const PY10_ASSERTIONS: AssertionReasonQuestion[] = [
  q("x^3 + 5x + 6 is a quadratic polynomial.", "A quadratic polynomial has degree 2.", "D", "The highest power is 3, so it is a cubic polynomial."),
  q("The degree of the polynomial 7 is 0.", "A non-zero constant polynomial can be written as 7x^0.", "A", "The highest power of x is 0."),
  q("x + 1 ÷ x is a polynomial.", "A polynomial has only whole number powers of the variable.", "D", "1 ÷ x has power −1, so A is false."),
  q("The zero of 4x − 12 is 3.", "4x − 12 is a linear polynomial.", "B", "Both are true, but the zero comes from solving 4x − 12 = 0."),
  q("The graph of y = x^2 − 4 meets the x-axis at (2, 0) and (−2, 0).", "The zeroes of x^2 − 4 are 2 and −2.", "A", "The graph meets the x-axis at the zeroes."),
  q("A quadratic polynomial may have no zero.", "Its parabola may lie completely above or below the x-axis.", "A", "Then it is never 0."),
  q("The sum of the zeroes of 2x^2 − 6x + 1 is 3.", "The product of the zeroes of 2x^2 − 6x + 1 is 1 ÷ 2.", "B", "Both are true, but the product does not explain the sum."),
  q("The product of the zeroes of x^2 − 7x + 12 is 7.", "The product of the zeroes of ax^2 + bx + c is c ÷ a.", "D", "The product is 12, so A is false."),
  q("A quadratic polynomial with zeroes 4 and −4 is x^2 − 16.", "A quadratic with zeroes α and β is x^2 − (α + β)x + αβ.", "A", "α + β = 0 and αβ = −16."),
  q("There is only one quadratic polynomial with zeroes 2 and 3.", "k(x^2 − 5x + 6) has zeroes 2 and 3 for every k ≠ 0.", "D", "There are infinitely many, so A is false."),
  q("The zeroes of x^2 + 6x + 9 are −3 and −3.", "A perfect square quadratic has two different zeroes.", "C", "(x + 3)^2 = 0 gives equal zeroes, so R is false."),
  q("The graph of y = −x^2 + 1 opens downwards.", "The coefficient of x^2 in it is positive.", "C", "The coefficient is −1, so R is false."),
  q("The graph of y = x^2 + 2x + 3 cuts the y-axis at (0, 3).", "The sum of its zeroes is −2.", "B", "A is true because p(0) = 3; R does not explain it."),
  q("If α and β are the zeroes of x^2 − 3x + 2, then α^2 + β^2 = 9.", "α^2 + β^2 = (α + β)^2 − 2αβ.", "D", "α^2 + β^2 = 9 − 4 = 5, so A is false."),
  q("The zeroes of x^2 − 5x + 6 are reciprocals of each other.", "Two zeroes are reciprocals of each other when their product is 1.", "D", "The product is 6, so A is false."),
  q("The zeroes of x^2 − 25 are equal in size and opposite in sign.", "The product of the zeroes of x^2 − 25 is positive.", "C", "The zeroes are 5 and −5, whose product is −25."),
  q("If p(2) = 0, then (x − 2) is a factor of p(x).", "If k is a zero of p(x), then (x − k) is a factor of p(x).", "A", "2 is a zero."),
  q("The polynomial x^2 − 2x + 5 has the least value 4.", "Its axis of symmetry is x = 1.", "A", "The least value is p(1) = 1 − 2 + 5 = 4, at the axis."),
  q("The graph of a cubic polynomial can meet the x-axis at 4 points.", "A cubic polynomial has at most 3 zeroes.", "D", "A is false."),
  q("For k = 1 the zeroes of x^2 − 2x + k are equal.", "x^2 − 2x + 1 = (x − 1)^2.", "A", "Both zeroes are 1."),
];
