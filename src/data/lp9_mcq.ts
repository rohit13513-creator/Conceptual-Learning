import type { QuizQuestion } from "../types-custom";
import { mc, mx, ar } from "./dm8Util";

// Class IX Maths, Introduction to Linear Polynomials: 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// A fraction is written ⟦top¦bottom⟧. Slopes and intercepts are worked out in code, not typed by hand where they are computed.

const neg = (n: number): string => String(n).replace("-", "−");
/** the value of a x + b at x */
const lin = (a: number, b: number, x: number) => a * x + b;

const M: QuizQuestion[] = [
  // ───────── expressions ─────────
  mc("In 4x + 5y + 3, the number 4 is called the", "coefficient of x", ["constant term", "variable", "degree"], "The coefficient is the number multiplying a variable.", "lp_expr"),
  mc("The variables in 200l + 160w + 50lw are", "l and w", ["200 and 160", "50", "lw only"], "The letters l and w stand for the length and the width."),
  mc("Raju buys x red boxes of 4 pens each and gets 3 extra pens. The number of pens is", "4x + 3", ["x + 7", "4(x + 3)", "x + 4 + 3"], "x boxes of 4 pens have 4x pens, plus 3 more."),
  mc("A wire of length 20 cm is bent into a rectangle of length x cm. The width is", "(10 − x) cm", ["(20 − x) cm", "(x − 10) cm", "20x cm"], "Length + width is half the wire, 10 cm."),
  mc("The expression 10x − x^{2} has how many variables?", "1", ["2", "3", "0"], "Only x appears."),
  mc("The coefficients of 10x − x^{2} are", "10 and −1", ["10 and 1", "x and x^{2}", "10 and 2"], "−x^{2} has the coefficient −1."),
  // ───────── polynomials ─────────
  mc("The degree of 5y^{3} + y^{2} + 2y − 1 is", "3", ["5", "2", "4"], "The highest power of y is 3.", "lp_poly"),
  mc("A polynomial of degree 2 is called", "quadratic", ["linear", "cubic", "constant"], "For example x^{2} + 5x + 1.", "lp_poly"),
  mc("The degree of the constant −9 is", "0", ["1", "−9", "9"], "−9 = −9x^{0}, so the degree is 0."),
  mc("The degree of 2x^{2} − 5x + 3 is", "2", ["1", "3", "5"], "The highest power of x is 2."),
  mc("The coefficient of x^{2} in x^{4} − 3x^{3} + 6x^{2} − 2x + 7 is", "6", ["−3", "4", "2"], "The term is 6x^{2}."),
  mc("The coefficient of x^{3} in x^{4} − 3x^{3} + 6x^{2} − 2x + 7 is", "−3", ["3", "6", "1"], "The term is −3x^{3}."),
  mc("The coefficient of z in 4z^{3} + 5z^{2} − 11 is", "0", ["−11", "4", "5"], "There is no z term, so its coefficient is 0."),
  mc("The constant term of 9x^{3} + 5x^{2} − 8x − 10 is", "−10", ["10", "−8", "9"], "It is the term without x."),
  // ───────── value of a polynomial ─────────
  mc("The value of 5x − 3 at x = 2 is", `${lin(5, -3, 2)}`, ["−3", "13", "2"], "5 × 2 − 3 = 7."),
  mc("The value of 7s^{2} − 4s + 6 at s = 0 is", "6", ["0", "−6", "9"], "Only the constant term remains."),
  mc("The value of 7s^{2} − 4s + 6 at s = −3 is", `${7 * 9 + 12 + 6}`, ["57", "45", "33"], "7 × 9 + 12 + 6 = 81."),
  mc("The value of 7s^{2} − 4s + 6 at s = 4 is", `${7 * 16 - 16 + 6}`, ["118", "90", "54"], "112 − 16 + 6 = 102."),
  mc("If p(x) = 3x^{2} − 4x + 1, then p(−2) is", `${3 * 4 + 8 + 1}`, ["5", "−19", "9"], "3 × 4 + 8 + 1 = 21."),
  mc("The value of 5x^{2} − 3x + 7 at x = 1 is", "9", ["15", "−1", "7"], "5 − 3 + 7 = 9."),
  mc("The value of 4t^{3} − t^{2} + 6 at t = a is", "4a^{3} − a^{2} + 6", ["4a − a + 6", "3a^{3} + 6", "4a^{3} − a^{2}"], "Replace t by a everywhere."),
  // ───────── linear equations from words ─────────
  mc("The sum of two numbers is 64. One is 10 more than the other. The smaller is", "27", ["37", "32", "22"], "x + (x + 10) = 64 gives x = 27."),
  mc("The chess club charges ₹200 plus ₹50 per match. For ₹750 the matches played are", "11", ["10", "12", "15"], "200 + 50m = 750 gives m = 11."),
  mc("A chess club charges ₹200 plus ₹50 per match. The amount for 5 matches is", "₹450", ["₹250", "₹500", "₹550"], "200 + 50 × 5 = 450."),
  mc("Salil's mother is three times as old as Salil. In 5 years their ages add up to 70. Salil's age now is", "15 years", ["10 years", "20 years", "12 years"], "(x + 5) + (3x + 5) = 70 gives x = 15."),
  mc("The difference of two positive integers is 63 and their ratio is 2 : 5. The larger is", "105", ["42", "63", "126"], "5x − 2x = 63 gives x = 21."),
  mc("Ruby has 3 times as many ₹2 coins as ₹5 coins and ₹88 in all. The number of ₹5 coins is", "8", ["24", "11", "16"], "5x + 6x = 88 gives x = 8."),
  mc("A fence of 300 feet is cut so that the longer piece is 4 times the shorter. The shorter piece is", "60 feet", ["75 feet", "100 feet", "240 feet"], "x + 4x = 300."),
  mc("The length of a rectangle is 3 more than twice its width and the perimeter is 24 cm. The width is", "3 cm", ["4 cm", "6 cm", "9 cm"], "2(3w + 3) = 24 gives w = 3."),
  mc("A positive number is 5 times another. When 21 is added to both, one becomes twice the other. The smaller number is", "7", ["5", "21", "35"], "5x + 21 = 2(x + 21) gives x = 7."),
  mc("The digits of a two-digit number differ by 3 and the number plus its reverse is 143. The larger number is", "85", ["58", "74", "96"], "11(a + b) = 143 gives a + b = 13 and a − b = 3."),
  mc("A number multiplied by ⟦5¦2⟧ and added to ⟦2¦3⟧ gives −⟦7¦12⟧. The number is", "−⟦1¦2⟧", ["⟦1¦2⟧", "−⟦5¦4⟧", "−2"], "⟦5¦2⟧x = −⟦15¦12⟧, so x = −⟦1¦2⟧."),
  // ───────── patterns ─────────
  mc("In a linear pattern the difference between consecutive terms is", "constant", ["doubled each time", "zero always", "negative always"], "That is what makes it linear."),
  mc("The number of tiles at stage n of the tile pattern 1, 3, 5, 7, ... is", "2n − 1", ["2n + 1", "n + 2", "n^{2}"], "Each stage adds 2 tiles starting from 1.", "lp_tiles"),
  mc("The 15th stage of the tile pattern has", `${2 * 15 - 1} tiles`, ["30 tiles", "31 tiles", "27 tiles"], "2 × 15 − 1 = 29.", "lp_tiles"),
  mc("The stage with 21 tiles is", "stage 11", ["stage 10", "stage 12", "stage 21"], "2n − 1 = 21 gives n = 11.", "lp_tiles"),
  mc("Bela has ₹100 and spends ₹5 a day. The amount left on day n is", "₹(100 − 5n)", ["₹(100 + 5n)", "₹(5 − 100n)", "₹95n"], "Each day reduces the amount by 5."),
  mc("Bela spends ₹5 a day from ₹100. She has ₹40 left on day", "12", ["8", "10", "20"], "100 − 5n = 40 gives n = 12."),
  mc("An auto-rickshaw fare for n km (n at least 2) is 25 + 15(n − 2), which simplifies to", "15n − 5", ["15n + 25", "15n − 30", "10n + 5"], "25 + 15n − 30 = 15n − 5."),
  mc("The auto-rickshaw fare for 10 km is", `₹${15 * 10 - 5}`, ["₹150", "₹155", "₹175"], "15 × 10 − 5 = 145."),
  mc("The nth term of 4, 7, 10, 13, ... is", "3n + 1", ["3n + 4", "4n − 1", "n + 3"], "The difference is 3 and the first term is 4."),
  // ───────── growth and decay ─────────
  mc("Linear growth means the quantity", "increases by a fixed amount in equal intervals", ["doubles every time", "stays the same", "decreases by a fixed amount"], "For example C = 100 + 60d.", "lp_growth"),
  mc("Linear decay means the quantity", "decreases by a fixed amount in equal intervals", ["increases by a fixed amount", "halves every time", "never changes"], "For example h = 3 − 0.5t.", "lp_growth"),
  mc("In a linear decay y = b − at, the coefficient of t is", "negative", ["positive", "zero", "undefined"], "The quantity falls as t grows."),
  mc("The cost C(d) = 100 + 60d for d = 15 km is", `₹${100 + 60 * 15}`, ["₹900", "₹960", "₹1060"], "100 + 900 = 1000."),
  mc("The water height h(t) = 3 − 0.5t at t = 5 months is", "0.5 m", ["2.5 m", "5.5 m", "1 m"], "3 − 2.5 = 0.5.", "lp_growth"),
  mc("A plant 1.75 ft tall grows 0.5 ft a month. After 7 months its height is", "5.25 ft", ["3.5 ft", "5 ft", "4.75 ft"], "1.75 + 3.5 = 5.25."),
  mc("A ₹10 000 phone loses ₹800 a year. After 3 years it is worth", "₹7600", ["₹8400", "₹9200", "₹2400"], "10000 − 2400 = 7600."),
  mc("A recharge of ₹600 reduces by ₹15 a day. The balance runs out after", "40 days", ["15 days", "45 days", "600 days"], "600 − 15x = 0 gives x = 40."),
  // ───────── y = ax + b ─────────
  mc("In y = ax + b, the number a is the", "slope", ["y-intercept", "x-intercept", "degree"], "It tells how steep the line is."),
  mc("The bill y = 20x + 150: the number 150 means", "the fixed monthly fee", ["the cost per GB", "the number of GB", "the total bill"], "It is paid even when no data is used."),
  mc("A bill is ₹350 for 10 GB and ₹550 for 20 GB. The cost per GB is", "₹20", ["₹15", "₹35", "₹200"], "a = ⟦550 − 350¦20 − 10⟧ = 20."),
  mc("A bill is ₹400 for 10 modules and ₹500 for 14 modules. The cost per module is", "₹25", ["₹20", "₹40", "₹100"], "a = ⟦100¦4⟧ = 25."),
  mc("In y = 25x + 150, the fixed fee b is", "150", ["25", "400", "10"], "400 = 250 + 150."),
  mc("The Celsius and Fahrenheit relation C = a F + b with a = ⟦5¦9⟧ gives C at F = 212 as", "100", ["212", "0", "32"], "⟦5¦9⟧ × 180 = 100."),
  mc("Two readings of y = ax + b are enough because", "they give two equations in a and b", ["a is always 1", "b is always 0", "the line is curved"], "Two equations in two unknowns can be solved."),
  // ───────── graphs ─────────
  mc("Two points are enough to draw a", "straight line", ["circle", "parabola", "unique curve"], "A line is fixed by two points.", "lp_graph1"),
  mc("The line y = 2x + 1 passes through", "(0, 1)", ["(1, 0)", "(0, 2)", "(2, 0)"], "Put x = 0 to get y = 1.", "lp_graph1"),
  mc("The point (3, 7) lies on y = 2x + 1 because", "2 × 3 + 1 = 7", ["3 + 7 = 10", "7 − 3 = 4", "2 × 7 + 1 = 15"], "Its coordinates satisfy the equation.", "lp_graph1"),
  mc("The point (7, 15) lies on", "y = 2x + 1", ["y = 2x + 7", "y = x + 8 − 1", "y = 3x"], "2 × 7 + 1 = 15."),
  mc("Every line y = ax passes through", "the origin", ["(0, 1)", "(1, 0)", "(a, 0)"], "At x = 0 we get y = 0.", "lp_origin"),
  mc("The points (−1, −3), (0, 0), (1, 3), (3, 9), (4, 12) lie on", "y = 3x", ["y = x + 3", "y = 3x + 1", "y = 3 − x"], "Each y is three times its x."),
  mc("The points (−3, 6), (−2, 4), (0, 0), (1, −2) lie on", "y = −2x", ["y = 2x", "y = −2x + 1", "y = x − 2"], "Each y is −2 times its x."),
  mc("The line y = 3x is steeper than y = x because", "its slope is larger", ["its intercept is larger", "it passes through (0, 1)", "it is shorter"], "A larger positive a gives a steeper line.", "lp_origin"),
  mc("A line with a negative slope", "falls from left to right", ["rises from left to right", "is horizontal", "is vertical"], "It shows linear decay.", "lp_origin"),
  mc("The line y = −3x + 1 cuts the y-axis at", "(0, 1)", ["(0, −3)", "(1, 0)", "(−3, 0)"], "b = 1."),
  mc("The lines y = 3x + 1 and y = −3x + 1 are", "equally steep and meet on the y-axis", ["parallel", "perpendicular", "identical"], "Both have the y-intercept 1 and slopes 3 and −3."),
  mc("The lines y = 2x + 5 and y = 2x − 1 are", "parallel", ["perpendicular", "the same line", "crossing at the origin"], "Equal slopes and different intercepts.", "lp_parallel"),
  mc("The slope of 2y = 4x + 7 is", "2", ["4", "7", "⟦7¦2⟧"], "y = 2x + ⟦7¦2⟧."),
  mc("The line y = ax + a with a > 0 always passes through", "(−1, 0)", ["(0, −1)", "(1, 0)", "(0, 0)"], "At x = −1 we get −a + a = 0."),
  mc("The line y = 2x + 6 cuts the x-axis at", "(−3, 0)", ["(3, 0)", "(0, 6)", "(−6, 0)"], "2x + 6 = 0 gives x = −3."),
  mc("The area of the triangle formed by y = 2x + 6 and the axes is", "9 square units", ["18 square units", "6 square units", "12 square units"], "⟦1¦2⟧ × 3 × 6 = 9."),
  mc("If p(x) = ax + b, p(2) = 7 and p(5) = 16, then a equals", "3", ["9", "2", "7"], "3a = 9."),
  mc("If p(x) = 3x + 1, then p(10) is", "31", ["13", "30", "301"], "3 × 10 + 1."),
  mc("Three points are collinear when", "the slopes between pairs are equal", ["their x-coordinates are equal", "their y-coordinates are equal", "they are all positive"], "Equal slopes mean a single line."),
  // ───────── assertion-reason (25) ─────────
  ar("4x + 5y + 3 is an algebraic expression.", "It combines numbers, variables and operation symbols.", 0, "That is the definition of an algebraic expression."),
  ar("The constant term of 4x + 5y + 3 is 3.", "The expression 4x + 5y + 3 has three terms.", 1, "Both are true; the constant is 3 because it is the term with no variable, not because there are three terms."),
  ar("The degree of 2x^{2} − 5x + 3 is 2.", "The degree is the sum of the coefficients.", 2, "A is true. R is false: the degree is the highest power of the variable, not the sum of coefficients."),
  ar("The constant polynomial −9 has degree 0.", "−9 can be written as −9x^{0}.", 0, "The power of x is 0."),
  ar("In 4z^{3} + 5z^{2} − 11 the coefficient of z is 0.", "There is no term in z^{2}.", 2, "A is true because there is no z term. R is false: the term 5z^{2} is present."),
  ar("x^{2} + 5x + 1 is a linear polynomial.", "Its degree is 2.", 3, "A is false because degree 2 means quadratic, not linear. R is true."),
  ar("3z + 7 is a polynomial of degree 1.", "Linear polynomials have the form ax + b with a not zero.", 0, "3z + 7 fits the form."),
  ar("The value of 5x − 3 at x = 2 is 7.", "The coefficient of x in 5x − 3 is 5.", 1, "Both are true; the value is found by substituting 2 for x, which gives 7."),
  ar("A linear pattern has a constant difference between consecutive terms.", "The pattern 1, 3, 5, 7 differs by 2 each time.", 1, "Both are true; the example shows the idea but is only one instance, not the explanation."),
  ar("The nth term of 1, 3, 5, 7, ... is 2n − 1.", "The difference is 2 and the first term is 1.", 0, "Difference × n plus (first term − difference) = 2n − 1."),
  ar("Linear growth has a positive coefficient of the variable.", "The quantity increases by a fixed amount in equal intervals.", 0, "A positive a means the quantity rises by a each time."),
  ar("The relation h = 3 − 0.5t shows linear growth.", "The coefficient of t is negative.", 3, "A is false: it shows linear decay. R is true."),
  ar("Two points are enough to find a and b in y = ax + b.", "Each point gives one equation in a and b.", 0, "Two equations in two unknowns."),
  ar("The graph of y = 2x + 1 is a straight line.", "Two points are enough to draw it.", 1, "Both are true; the graph is a line because the equation is linear, and two points then fix it."),
  ar("The point (7, 15) lies on y = 2x + 1.", "A point lies on a line when its coordinates satisfy the equation.", 0, "2 × 7 + 1 = 15."),
  ar("Every line y = ax passes through the origin.", "The value of y is 1 when x = 0.", 2, "A is true. R is false: at x = 0 the product ax is 0, so y = 0."),
  ar("The line y = 3x is steeper than y = x.", "The slope of y = 3x is larger than the slope of y = x.", 0, "Larger a means steeper."),
  ar("The lines y = 3x + 1 and y = 3x − 2 are parallel.", "They have the same y-intercept.", 2, "A is true (equal slopes). R is false: the intercepts 1 and −2 are different."),
  ar("The slope of 4y = 8x + 3 is 2.", "Dividing by 4 gives y = 2x + 3.", 2, "A is true. R is false: dividing 3 by 4 gives ⟦3¦4⟧, so y = 2x + ⟦3¦4⟧."),
  ar("The line y = 2x + 5 cuts the y-axis at (0, 5).", "The slope of y = 2x + 5 is 2.", 1, "Both are true; the intercept comes from putting x = 0, not from the slope."),
  ar("The lines y = 2x + 3 and y = 2x + 7 meet at one point.", "Lines with equal slopes are parallel.", 3, "A is false: parallel lines never meet. R is true."),
  ar("y = −3x + 4 falls from left to right.", "Its y-intercept is 4.", 1, "Both are true; the line falls because the slope is negative, not because of the intercept."),
  ar("The line y = 2x + 6 cuts the x-axis at (−3, 0).", "The x-intercept of y = ax + b is −⟦b¦a⟧.", 0, "−⟦6¦2⟧ = −3."),
  ar("The points (1, 3), (3, 7) and (7, 15) lie on one line.", "The slope between each pair of them is 2.", 0, "⟦7 − 3¦3 − 1⟧ = 2 and ⟦15 − 7¦7 − 3⟧ = 2."),
  ar("If x + y = 5 then the graph of y = 5 − x has a positive slope.", "The coefficient of x in y = 5 − x is −1.", 3, "A is false: the slope is −1. R is true."),
];

export const LP9_MCQS: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
void mx; void neg;
