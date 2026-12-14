import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// SELF ASSESSMENT: Class IX Maths, Introduction to Linear Polynomials. 100 questions, 90 minutes, harder as you go:
// level 1 (1 to 30), level 2 (31 to 65), level 3 (66 to 100). These are different from the question bank.
// Values are computed in code, not typed by hand. A fraction is written ⟦top¦bottom⟧.

const g = (a: number, b: number): number => (b ? g(b, a % b) : Math.abs(a));
/** a fraction in lowest terms, written stacked */
const F = (n: number, d = 1): string => { const k = g(n, d) || 1; n /= k; d /= k; if (d < 0) { n = -n; d = -d; } const s = d === 1 ? String(Math.abs(n)) : `⟦${Math.abs(n)}¦${d}⟧`; return n < 0 ? "−" + s : s; };
const ng = (n: number): string => (n < 0 ? "−" + Math.abs(n) : String(n));
/** the text of the line y = a x + b */
const line = (a: number, b: number): string => `y = ${a === 1 ? "" : a === -1 ? "−" : ng(a)}x${b === 0 ? "" : b > 0 ? ` + ${b}` : ` − ${-b}`}`;
/** the value of a x + b at x */
const at = (a: number, b: number, x: number) => a * x + b;
/** the rule from two points (x1, y1), (x2, y2) */
const slope = (x1: number, y1: number, x2: number, y2: number): [number, number] => [y2 - y1, x2 - x1];

const M: QuizQuestion[] = [
  // ═════════ level 1 ═════════
  mc("The degree of 6x^{3} − x + 2 is", "3", ["6", "2", "1"], "The highest power of x is 3."),
  mc("The coefficient of x in 6x^{3} − x + 2 is", "−1", ["1", "6", "0"], "−x means −1 times x."),
  mc("The constant term of 3x^{2} + 5x − 7 is", "−7", ["7", "5", "3"], "It is the term with no x."),
  mc("Which of these is a linear polynomial?", "5 − 4y", ["y^{2} + 5", "7", "y^{3} − 4y"], "ax + b form with a not zero."),
  mc("The value of 3x + 5 at x = 4 is", `${at(3, 5, 4)}`, ["12", "19", "9"], "3 × 4 + 5."),
  mc("The value of 2x − 7 at x = −3 is", `${at(2, -7, -3)}`.replace("-", "−"), ["−1", "1", "−4"], "2 × (−3) − 7."),
  mc("If 5x − 3 = 22, then x equals", "5", ["4", "19", "25"], "5x = 25."),
  mc("In the sequence 5, 8, 11, 14, ..., the common difference is", "3", ["5", "2", "8"], "Each term is 3 more."),
  mc("The nth term of 3, 5, 7, 9, ... is", "2n + 1", ["2n − 1", "n + 2", "3n"], "The difference is 2 and the first term is 3."),
  mc("Priya has ₹50 and saves ₹10 each week. After w weeks she has", "₹(50 + 10w)", ["₹(50 − 10w)", "₹60w", "₹(10 + 50w)"], "A fixed addition each week."),
  mc("A candle of 30 cm burns 2 cm each hour. Its length after t hours is", "(30 − 2t) cm", ["(30 + 2t) cm", "(2 − 30t) cm", "32t cm"], "A fixed fall each hour."),
  mc("Which of these shows linear decay?", "y = 20 − 3t", ["y = 20 + 3t", "y = 3t", "y = 20t"], "The coefficient of t is negative."),
  mc("Which of these shows linear growth?", "y = 8 + 4t", ["y = 8 − 4t", "y = 8 − t", "y = −4t"], "The coefficient of t is positive."),
  mc("The line y = x + 3 cuts the y-axis at", "(0, 3)", ["(3, 0)", "(0, 1)", "(1, 3)"], "b = 3."),
  mc("The slope of y = 5x − 2 is", "5", ["−2", "2", "3"], "The coefficient of x."),
  mc("The y-intercept of y = 5x − 2 is", "−2", ["5", "2", "0"], "The constant term."),
  mc("The point (2, 7) lies on y = 3x + 1 because", "3 × 2 + 1 = 7", ["2 + 7 = 9", "3 + 1 = 4", "7 − 2 = 5"], "The coordinates satisfy the equation."),
  mc("The line y = 4x passes through", "(0, 0)", ["(0, 4)", "(4, 0)", "(1, 1)"], "At x = 0, y = 0."),
  mc("A line with slope 0.5 compared with y = x is", "less steep", ["steeper", "equally steep", "vertical"], "0 < a < 1 is less steep."),
  // ═════════ level 2 ═════════
  mc("The value of 2x^{2} − 3x + 1 at x = 2 is", `${2 * 4 - 6 + 1}`, ["5", "7", "9"], "8 − 6 + 1."),
  mc("The value of x^{3} − 2x at x = −2 is", `${-8 + 4}`.replace("-", "−"), ["−12", "4", "12"], "−8 + 4 = −4."),
  mc("If p(x) = 4x − 9, then p(5) equals", `${at(4, -9, 5)}`, ["29", "−11", "20"], "20 − 9."),
  mc("If p(x) = 3 − 2x, then p(−1) equals", `${at(-2, 3, -1)}`, ["1", "−5", "−1"], "3 + 2."),
  mc("For which x is 3x + 4 equal to 19?", "5", ["7", "6", "15"], "3x = 15."),
  mc("The sum of two numbers is 50 and their difference is 8. The larger number is", "29", ["21", "42", "33"], "x + (x − 8) = 50 gives x = 29."),
  mc("A number added to its double gives 45. The number is", "15", ["30", "22", "9"], "3x = 45."),
  mc("The perimeter of a rectangle is 40 cm and its length is 4 cm more than its width. The width is", "8 cm", ["12 cm", "10 cm", "6 cm"], "2(2w + 4) = 40."),
  mc("A man is 4 times as old as his son. In 6 years the sum of their ages will be 62. The son's age now is", "10 years", ["8 years", "12 years", "14 years"], "(x + 6) + (4x + 6) = 62 gives x = 10."),
  mc("The fare is ₹20 plus ₹12 per km. The fare for 7 km is", `₹${20 + 12 * 7}`, ["₹84", "₹140", "₹94"], "20 + 12 × 7 = 104."),
  mc("The nth term of 7, 11, 15, 19, ... is", "4n + 3", ["4n + 7", "7n − 3", "n + 6"], "The difference is 4; the first term is 7 = 4 + 3."),
  mc("The 20th term of 3, 8, 13, 18, ... is", `${5 * 20 - 2}`, ["103", "93", "95"], "nth term 5n − 2; 100 − 2 = 98."),
  mc("Which term of 7, 11, 15, ... is 107?", "26th", ["25th", "27th", "28th"], "4n + 3 = 107 gives n = 26."),
  mc("The tiles at stage n of a pattern are 3n + 2. At stage 6 there are", `${3 * 6 + 2}`, ["18", "21", "24"], "3 × 6 + 2 = 20."),
  mc("A pattern has 8 matchsticks at stage 1 and each stage adds 5 more. Stage n has", "5n + 3", ["5n + 8", "8n + 5", "5n − 3"], "5 × 1 + 3 = 8."),
  mc("A water tank holds 500 litres and loses 25 litres each hour. After 8 hours it holds", `${500 - 25 * 8} litres`, ["225 litres", "700 litres", "475 litres"], "500 − 200 = 300."),
  mc("A recharge of ₹300 reduces by ₹12 a day. It runs out after", "25 days", ["12 days", "30 days", "36 days"], "300 − 12x = 0 gives x = 25."),
  mc("The bill y = 30x + 120 for x units: the fixed charge is", "₹120", ["₹30", "₹150", "₹3600"], "The constant term."),
  mc("A bill is ₹260 for 4 units and ₹380 for 8 units. The cost per unit is", `₹${(380 - 260) / 4}`, ["₹40", "₹65", "₹60"], "⟦120¦4⟧ = 30."),
  mc("A taxi charges ₹70 for 3 km and ₹130 for 7 km. The rate per km is", `₹${(130 - 70) / 4}`, ["₹10", "₹20", "₹25"], "⟦60¦4⟧ = 15."),
  mc("For the line through (1, 3) and (2, 5), the equation is", line(2, 1), [line(1, 2), line(2, 3), line(3, 0)], "Slope 2 and 3 = 2 + b gives b = 1."),
  mc("The line through (0, 4) and (2, 10) has slope", "3", ["2", "6", "5"], "⟦10 − 4¦2 − 0⟧ = 3."),
  mc("The line y = 2x + 1 meets the x-axis at", "(−⟦1¦2⟧, 0)", ["(⟦1¦2⟧, 0)", "(−2, 0)", "(0, −⟦1¦2⟧)"], "2x + 1 = 0 gives x = −⟦1¦2⟧."),
  mc("The line y = 3x − 6 meets the x-axis at", "(2, 0)", ["(−2, 0)", "(6, 0)", "(0, 2)"], "3x − 6 = 0 gives x = 2."),
  mc("The point (3, k) lies on y = 2x + 5 when k equals", `${at(2, 5, 3)}`, ["8", "6", "10"], "k = 6 + 5 = 11."),
  mc("The lines y = 3x + 2 and y = 3x − 5 are", "parallel", ["perpendicular", "the same line", "meeting at (0, 2)"], "Equal slopes, different intercepts.", "lp_parallel"),
  mc("Which line is steeper?", "y = 5x", ["y = 2x", "y = x", "y = 0.5x"], "A larger positive slope is steeper.", "lp_origin"),
  mc("Which line passes through (1, −4)?", "y = −4x", ["y = 4x", "y = x − 4", "y = −x − 4"], "−4 × 1 = −4."),
  mc("A line y = ax + b with a < 0 and b > 0 cuts the y-axis", "above the origin and falls", ["below the origin and rises", "at the origin", "above the origin and rises"], "b > 0 puts the intercept above the origin."),
  mc("The slope of 3y = 6x + 9 is", "2", ["3", "6", "9"], "y = 2x + 3."),
  mc("The y-intercept of 3y = 6x + 9 is", "3", ["9", "2", "6"], "y = 2x + 3."),
  mc("The slope of y − 4x = 7 is", "4", ["7", "−4", "3"], "y = 4x + 7."),
  mc("A line with slope 2 through (0, 3) is", "y = 2x + 3", ["y = 3x + 2", "y = 2x", "y = 2x − 3"], "b = 3."),
  mc("In y = 15x + 40 the number 15 shows", "the rate of change", ["the start value", "the total", "the intercept"], "It is the change in y for one unit of x."),
  mc("Equating 2x + 3 to 7 gives", "x = 2", ["x = 5", "x = 4", "x = 1"], "2x = 4."),
  mc("The line y = 2x − 3 is linear growth because", "the slope is positive", ["the intercept is negative", "the line is straight", "x is positive"], "A positive slope means growth."),
  // ═════════ level 3 ═════════
  mc("If p(x) = ax + b, p(1) = 7 and p(3) = 15, then a equals", "4", ["8", "2", "7"], "⟦15 − 7¦3 − 1⟧ = 4."),
  mc("If p(x) = ax + b, p(1) = 7 and p(3) = 15, then b equals", "3", ["4", "7", "5"], "7 = 4 + b."),
  mc("If p(x) = 4x + 3, then p(10) equals", `${at(4, 3, 10)}`, ["34", "43", "403"], "40 + 3."),
  mc("If p(2) = 11 and p(6) = 27 for a linear p, then p(10) equals", `${27 + 16}`, ["54", "38", "43.5"], "The slope is 4, so p(10) = 27 + 16 = 43."),
  mc("A linear p has p(0) = 5 and p(4) = 17. Then p(x) is", "3x + 5", ["4x + 5", "3x + 17", "5x + 3"], "The slope is ⟦17 − 5¦4⟧ = 3."),
  mc("For which value of k do (1, 3), (3, 7) and (k, 11) lie on one line?", "5", ["4", "6", "7"], "The line is y = 2x + 1 and 11 = 2k + 1."),
  mc("The area of the triangle formed by y = 2x + 8 and the axes is", "16 square units", ["8 square units", "32 square units", "4 square units"], "Intercepts (−4, 0) and (0, 8): ⟦1¦2⟧ × 4 × 8 = 16."),
  mc("The area of the triangle formed by y = −x + 6 and the axes is", "18 square units", ["36 square units", "6 square units", "12 square units"], "Intercepts 6 and 6: ⟦1¦2⟧ × 6 × 6."),
  mc("The values of x for which 3x − 5 and 7 − x are equal is", "3", ["2", "4", "1"], "4x = 12."),
  mc("The common value of 5x + 2 and 3x + 10 at the point where they are equal is", `${5 * 4 + 2}`, ["14", "26", "18"], "x = 4, value 22."),
  mc("Salil is x years old; his mother is 3 years more than 4 times his age. The sum of ages is 68. Salil is", "13 years", ["12 years", "15 years", "17 years"], "x + 4x + 3 = 68 gives x = 13."),
  mc("A number is 9 more than another. If 4 is added to both, the larger becomes twice the smaller. The smaller number is", "5", ["9", "13", "4"], "x + 13 = 2(x + 4) gives x = 5."),
  mc("A two-digit number plus its reverse is 121 and its digits differ by 1. A number that fits is", "65 or 56", ["49", "78", "87"], "11(a + b) = 121 gives a + b = 11."),
  mc("A train fare is ₹40 for the first 5 km and ₹6 for each extra km. The fare for 12 km is", `₹${40 + 6 * 7}`, ["₹72", "₹112", "₹82"], "40 + 6 × 7 = 82."),
  mc("A candle 24 cm long burns 1.5 cm an hour. It is 6 cm long after", "12 hours", ["9 hours", "16 hours", "18 hours"], "24 − 1.5t = 6 gives t = 12."),
  mc("The value of a phone is v = 12000 − 900t. It is ₹3000 after", "10 years", ["9 years", "12 years", "8 years"], "900t = 9000."),
  mc("The Celsius value of 68 °F using C = ⟦5¦9⟧(F − 32) is", "20", ["36", "55", "100"], "⟦5¦9⟧ × 36 = 20."),
  mc("The Fahrenheit value of 25 °C using F = ⟦9¦5⟧C + 32 is", "77", ["45", "57", "93"], "45 + 32 = 77."),
  mc("The bill is ₹520 for 12 units and ₹760 for 20 units. The fixed charge is", "₹160", ["₹200", "₹30", "₹300"], "a = 30 and b = 520 − 360 = 160."),
  mc("The line through (−2, 5) and (4, −7) has slope", "−2", ["2", "−6", "−⟦1¦2⟧"], "⟦−7 − 5¦4 + 2⟧ = −2."),
  mc("The line through (−2, 5) and (4, −7) cuts the y-axis at", "(0, 1)", ["(0, −1)", "(0, 5)", "(1, 0)"], "y = −2x + 1."),
  mc("The line 5y = 6x − 10 has slope", "⟦6¦5⟧", ["6", "−2", "5"], "y = ⟦6¦5⟧x − 2."),
  mc("The line 3y = 6x − 11 is parallel to", "y = 2x + 9", ["y = 3x + 9", "y = −2x + 9", "y = ⟦1¦2⟧x + 9"], "Both have slope 2."),
  mc("The lines y = 4x + a and y = bx + 9 are the same line when", "a = 9 and b = 4", ["a = 4 and b = 9", "a = 9 and b = 9", "a = b"], "Equal slopes and intercepts."),
  mc("A line through (1, 5) parallel to y = 3x − 1 is", "y = 3x + 2", ["y = 3x + 5", "y = −3x + 8", "y = 5x − 3"], "5 = 3 + b gives b = 2."),
  mc("The lines y = 2x + 3 and y = −x + 6 meet at x equal to", "1", ["3", "0", "2"], "3x = 3."),
  mc("All lines f(x) = ax + a with a > 0 pass through", "(−1, 0)", ["(1, 0)", "(0, 1)", "(0, −1)"], "f(−1) = 0."),
  mc("A line through (3, 9) and the origin has equation", "y = 3x", ["y = x + 6", "y = 9x", "y = 3x + 9"], "Slope ⟦9¦3⟧ = 3, intercept 0."),
  mc("Hexagon pattern: stage 1 has 6 matchsticks and each stage adds 5. The 20th stage has", `${5 * 20 + 1}`, ["100", "106", "120"], "5n + 1 at n = 20."),
  mc("In the hexagon pattern, 5n + 1 = 150 has", "no whole-number solution", ["n = 30", "n = 29", "n = 31"], "5n = 149 is not a multiple of 5."),
  mc("A 600 recharge falls by 24 per day; the balance after x days is zero when x is", "25", ["24", "30", "26"], "600 − 24x = 0."),
  mc("Equation of the line with x-intercept 3 and y-intercept 6 is", "y = −2x + 6", ["y = 2x + 6", "y = 2x − 6", "y = −3x + 6"], "Slope ⟦0 − 6¦3 − 0⟧ = −2."),
  mc("For p(x) = ax + b, p(m) − p(n) equals", "a(m − n)", ["b(m − n)", "a(m + n)", "ab"], "The b cancels."),
  mc("The sum p(x) + q(x) of 2x + 5 and 4x − 1 is", "6x + 4", ["6x + 6", "8x + 4", "2x + 4"], "Add like terms."),
  mc("If p(x) = 2x + 5 and q(x) = 4x − 1, p(x) − q(x) cuts the x-axis at", "(3, 0)", ["(−3, 0)", "(⟦1¦2⟧, 0)", "(0, 6)"], "−2x + 6 = 0 gives x = 3."),
  // ═════════ assertion-reason (10) ═════════
  ar("The degree of 3x^{2} + x is 2.", "The degree is the highest power of the variable.", 0, "The highest power of x is 2."),
  ar("A constant polynomial has degree 0.", "A constant such as 8 can be written as 8x^{0}.", 0, "The power of x is 0."),
  ar("The nth term of 5, 8, 11, ... is 3n + 2.", "The common difference is 3.", 1, "Both are true; the first term is also needed. The difference alone does not give the rule."),
  ar("The line y = −4x + 1 falls from left to right.", "Its y-intercept is 1.", 1, "Both are true; the line falls because the slope is negative, not because of the intercept."),
  ar("The lines y = 2x + 1 and y = 2x + 4 intersect.", "Lines with equal slopes are parallel.", 3, "A is false: parallel lines never meet. R is true."),
  ar("Two points are enough to find y = ax + b.", "Each point gives one equation in a and b.", 0, "Two equations determine a and b."),
  ar("The line y = 2x passes through (3, 6).", "Every line y = ax passes through the origin.", 1, "Both are true; the point lies on the line because 2 × 3 = 6, not because it passes through the origin."),
  ar("y = 30 − 4t represents linear growth.", "The coefficient of t is negative.", 3, "A is false: it shows linear decay. R is true."),
  ar("The x-intercept of y = 3x − 9 is (3, 0).", "At the x-intercept y = 0.", 0, "3x − 9 = 0 gives x = 3."),
  ar("The slope of 2y = 6x + 8 is 6.", "Dividing by 2 gives y = 3x + 4.", 3, "A is false: the slope is 3. R is true."),
];

export const LP9_SELF_ASSESSMENT: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
void F; void slope;
