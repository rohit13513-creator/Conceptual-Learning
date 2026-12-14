import type { AssertionReasonQuestion } from "../types-custom";

// Class IX Maths, Introduction to Linear Polynomials: 20 assertion-reason questions for the separate Assertion section
// (different from the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not
// explain A, C = A true and R false, D = A false and R true. A fraction is written ⟦top¦bottom⟧.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const LP9_ASSERTIONS: AssertionReasonQuestion[] = [
  q("In 3x + 7 the coefficient of x is 3.", "The coefficient is the number that multiplies the variable.", "A", "3 multiplies x."),
  q("The expression 200l + 160w + 50lw has no constant term.", "The expression has three terms.", "B", "Both are true; it has no constant term because every term contains a variable, not because there are three terms."),
  q("A polynomial of degree 2 is called quadratic.", "Its highest power of the variable is 2.", "A", "x^{2} + 5x + 1 is an example."),
  q("The degree of 7x^{4} − 2x + 3 is 3.", "The degree is the highest power of x.", "D", "A is false: the highest power is 4, so the degree is 4. R is true."),
  q("The constant polynomial 8 has degree 0.", "8 can be written as 8x^{0}.", "A", "The power of x is 0."),
  q("p(x) = 3x + 2 is a linear polynomial.", "Linear polynomials have the form ax^{2} + b.", "C", "A is true. R is false: linear polynomials have the form ax + b."),
  q("The values of 2x + 3 at x = 0, 1, 2, 3 are 3, 5, 7, 9.", "The values of a linear polynomial at successive whole numbers differ by a constant.", "A", "The difference is 2 each time."),
  q("The nth term of 4, 7, 10, 13, ... is 3n + 1.", "Each term is 3 more than the previous term.", "B", "Both are true. The first term and the common difference together give 3n + 1; the difference alone does not."),
  q("The fare of an auto-rickshaw is a quadratic polynomial in the distance.", "The fare rises by the same amount for every extra km after the first 2 km.", "D", "A is false: a constant rise per km makes it linear, 15n − 5. R is true."),
  q("The relation h = 3 − 0.5t represents linear growth.", "The coefficient of t is −0.5.", "D", "A is false: it is linear decay. R is true."),
  q("C = 100 + 60d shows linear growth.", "The coefficient of d is positive.", "A", "Cost rises by 60 per km."),
  q("The graph of y = 2x + 1 passes through (3, 7).", "2 × 3 + 1 = 7.", "A", "The point satisfies the equation."),
  q("Every line y = ax passes through the origin.", "The line y = ax has slope a.", "B", "Both are true; the line passes through the origin because y = 0 when x = 0, not because of its slope."),
  q("The line y = −2x rises from left to right.", "The slope of y = −2x is −2.", "D", "A is false: a negative slope means the line falls. R is true."),
  q("The lines y = 3x − 1 and y = 3x + 4 are parallel.", "They have the same y-intercept.", "C", "A is true because the slopes are equal. R is false: the intercepts −1 and 4 are different."),
  q("y = ax + a with a > 0 passes through (1, 0) for every such a.", "Putting x = −1 gives y = −a + a = 0.", "D", "A is false: at x = 1 the value is 2a, not 0. R is true; the line passes through (−1, 0)."),
  q("The line y = 3x + 6 cuts the x-axis at (−2, 0).", "A line y = ax + b cuts the x-axis at (⟦b¦a⟧, 0).", "C", "A is true since 3x + 6 = 0 gives x = −2. R is false: the x-intercept is (−⟦b¦a⟧, 0)."),
  q("Three points (1, 3), (3, 7) and (5, 12) are collinear.", "Collinear points have equal slopes between pairs.", "D", "A is false: the slopes are 2 and ⟦5¦2⟧. R is true."),
  q("Three points (1, 3), (3, 7) and (5, 11) are collinear.", "The slope between (1, 3) and (3, 7) is 2 and between (3, 7) and (5, 11) is 2.", "A", "Equal slopes mean the points lie on one line."),
  q("If p(2) = 7 and p(5) = 16 for a linear p, then the slope is 9.", "The slope is the change in p divided by the change in x.", "D", "A is false: the slope is ⟦16 − 7¦5 − 2⟧ = 3. R is true."),
];
