import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./lpNotesA";

// Class IX Maths (Ganita Manjari, Part I, Chapter 2), Introduction to Linear Polynomials.
// Topics 8 to 14: graph of a linear equation, lines through the origin, slope and y-intercept, important facts, practice examples,
// Competition Corner and the mind map. Taken from the teacher's notes.
// In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

export const LP_B: CTopic[] = [
  {
    id: "lp8", category: "Graphs", title: "Visualising Linear Relationships", heading: "Two Points Make a Straight Line",
    sub: "Plotting y = 2x + 1 and checking whether a point lies on a line.",
    blocks: [
      { t: "ul", items: ["**Graph of a linear equation:** the straight line formed by all points (x, y) that satisfy y = ax + b."] },
      { t: "h", s: "Steps to plot y = 2x + 1" },
      { t: "ol", items: ["Take x = 0: y = 1, giving A (0, 1).", "Take x = 3: y = 7, giving B (3, 7).", "Plot A and B, join them and extend the line both ways."] },
      { t: "dia", id: "lp_graph1" },
      { t: "key", title: "A point on the line", s: "A point lies on a line only if its coordinates satisfy the equation of the line. (7, 15) lies on y = 2x + 1 because 2 × 7 + 1 = 15." },
      { t: "table", head: ["x", "1", "2", "5", "7", "9", "12", "20"], rows: [["y = 2x + 1", "3", "5", "11", "15", "19", "25", "41"]] },
    ],
  },
  {
    id: "lp9", category: "Graphs", title: "Lines Through the Origin", heading: "y = ax and Its Slope",
    sub: "Examples 12 and 13 and what the number a tells about the line.",
    blocks: [
      exm(12, "Plot (−1, −3), (0, 0), (1, 3), (3, 9) and (4, 12) and guess the equation of the line.", ["All five points lie on one line", "Each y-coordinate is three times the x-coordinate"], "y = 3x"),
      exm(13, "Plot (−3, 6), (−2, 4), (0, 0), (1, −2), (2, −4) and (3, −6) and guess the equation of the line.", ["Each y-coordinate is −2 times the x-coordinate"], "y = −2x"),
      { t: "ul", items: ["**Slope:** the number a in y = ax. It tells how steep the line is."] },
      { t: "dia", id: "lp_origin" },
      { t: "h", s: "Observations from the graphs of y = ax" },
      { t: "ul", items: ["Every line y = ax passes through the origin (0, 0).", "y = x is equally inclined to both axes.", "When a > 1 the line is steeper than y = x; when 0 < a < 1 it is less steep than y = x.", "For y = −ax (a > 0) the line falls from left to right; a larger a again gives a steeper line.", "A positive slope shows linear growth; a negative slope shows linear decay."] },
      { t: "key", title: "y = 3x + 1 and y = −3x + 1", s: "Both cut the y-axis at (0, 1) and are equally steep. y = 3x + 1 has slope 3 and rises from left to right (growth). y = −3x + 1 has slope −3 and falls from left to right (decay)." },
    ],
  },
  {
    id: "lp10", category: "Graphs", title: "Slope and y-intercept", heading: "The Roles of a and b in y = ax + b",
    sub: "Parallel lines and lines that cut the y-axis at different points.",
    blocks: [
      { t: "ul", items: ["**y-intercept:** the number b in y = ax + b. The line cuts the y-axis at (0, b)."] },
      { t: "dia", id: "lp_parallel" },
      { t: "ul", items: ["y = 2x + 5 cuts the y-axis at A (0, 5); y = x + 3 at B (0, 3); y = 3x − 2 at C (0, −2).", "A negative b means the line cuts the y-axis below the origin."] },
      { t: "h", s: "Roles of a and b in y = ax + b" },
      { t: "ul", items: ["a is the slope and b is the y-intercept.", "Changing a with b fixed changes the slope; the y-intercept stays the same.", "Changing b with a fixed shifts the line; the new line is parallel to the old one.", "Lines with the same slope a but different b are parallel."] },
      { t: "table", head: ["Equation", "Slope", "y-intercept"], rows: [["y = −3x + 4", "−3", "4"], ["2y = 4x + 7", "2", "[7|2]"], ["5y = 6x − 10", "[6|5]", "−2"], ["3y = 6x − 11", "2", "−[11|3]"]] },
      { t: "key", title: "Which are parallel?", s: "2y = 4x + 7 and 3y = 6x − 11 both have slope 2, so they are parallel." },
    ],
  },
  {
    id: "lp11", category: "Revision", title: "Important Facts", heading: "Facts to Remember",
    sub: "Results from the questions above.",
    blocks: [
      { t: "ul", items: ["A constant such as −9 is a polynomial of degree 0.", "A missing power has coefficient 0; in 4z^{3} + 5z^{2} − 11 the coefficient of z is 0.", "The difference of successive values of a linear polynomial at whole numbers is constant.", "In y = ax + b, a is the change in y for a unit change in x, and b is the starting (fixed) value.", "Two points are enough to find a and b, and to draw a line.", "Equal slopes mean parallel lines; the line y = ax + a always passes through (−1, 0)."] },
      { t: "table", head: ["Idea", "Rule"], rows: [["nth term of a linear pattern", "(first term − difference) + difference × n"], ["Slope from two points", "[y₂ − y₁|x₂ − x₁]"], ["x-intercept of y = ax + b", "−[b|a]"], ["Linear growth", "a > 0"], ["Linear decay", "a < 0"]] },
    ],
  },
  {
    id: "lp12", category: "Practice", title: "Practice Examples", heading: "Six Types of Questions",
    sub: "Degree, value of a polynomial, word problems, patterns, y = ax + b and parallel lines; examples 14 to 19.",
    blocks: [
      { t: "h", s: "Type 1: Degree and coefficients" },
      { t: "p", s: "**Method:** write the terms in descending powers; the highest power is the degree." },
      exm(14, "Find the degree and the coefficient of x in 3 − 2x + 7x^{4}.", ["Highest power 4, so the degree is 4", "The term −2x gives the coefficient −2"], "Degree 4 and coefficient −2"),
      { t: "h", s: "Type 2: Value of a polynomial" },
      { t: "p", s: "**Method:** substitute the value in every place of the variable and simplify." },
      exm(15, "Find p(−2) for p(x) = 3x^{2} − 4x + 1.", ["3 × 4 + 8 + 1"], "p(−2) = 21"),
      { t: "h", s: "Type 3: Word problem to linear equation" },
      { t: "p", s: "**Method:** take the unknown as x, write the condition as an equation, solve and check." },
      exm(16, "The perimeter of a rectangle is 50 cm and its length is 5 cm more than its width. Find the sides.", ["2(w + w + 5) = 50", "4w = 40, so w = 10"], "10 cm and 15 cm"),
      { t: "h", s: "Type 4: Rule for a linear pattern" },
      { t: "p", s: "**Method:** nth term = (first term − difference) + difference × n." },
      exm(17, "Find the nth term of 4, 7, 10, 13, ... and the 20th term.", ["Difference 3, first term 4", "nth term = 3n + 1"], "20th term = 61"),
      { t: "h", s: "Type 5: Finding y = ax + b from two values" },
      { t: "p", s: "**Method:** a = [y₂ − y₁|x₂ − x₁]; then b = y − ax." },
      exm(18, "A taxi charges ₹170 for 5 km and ₹290 for 11 km. Find the fare rule.", ["a = [290 − 170|11 − 5] = 20", "b = 170 − 100 = 70"], "y = 20x + 70"),
      { t: "h", s: "Type 6: Slope, intercept and parallel lines" },
      { t: "p", s: "**Method:** make y the subject; the coefficient of x is the slope and the constant is the y-intercept." },
      exm(19, "Are 4y = 8x + 3 and y − 2x = 5 parallel?", ["y = 2x + [3|4] has slope 2", "y = 2x + 5 has slope 2"], "Equal slopes, so they are parallel"),
    ],
  },
  {
    id: "lp13", category: "Competition Corner", title: "Competition Corner", heading: "Quick Results for Exam-Style Problems",
    sub: "Useful results and examples 20 to 25.",
    blocks: [
      { t: "h", s: "Useful results" },
      { t: "ol", items: ["The line through (x₁, y₁) and (x₂, y₂) has slope [y₂ − y₁|x₂ − x₁].", "y = ax + b cuts the x-axis at (−[b|a], 0) and the y-axis at (0, b).", "Three points are collinear when the slopes between pairs are equal.", "If p(x) = ax + b, then p(m) − p(n) = a(m − n)."] },
      exm(20, "If p(x) = ax + b, p(2) = 7 and p(5) = 16, find p(10).", ["Given: two values", "Idea: p(5) − p(2) = 3a, so 3a = 9 and a = 3", "b = 7 − 6 = 1", "Check: 3 × 2 + 1 = 7"], "p(10) = 31"),
      exm(21, "Find k if (1, 3), (3, 7) and (k, 15) lie on one line.", ["Given: three points", "Idea: equal slopes; slope = [7 − 3|3 − 1] = 2 and the line is y = 2x + 1", "15 = 2k + 1 gives k = 7", "Check: slope from (3, 7) to (7, 15) = [8|4] = 2"], "k = 7"),
      exm(22, "Find the area of the triangle formed by y = 2x + 6 and the axes.", ["Given: line y = 2x + 6", "Idea: intercepts give the legs; the x-axis at (−3, 0) and the y-axis at (0, 6)", "Area = [1|2] × 3 × 6", "Check: both points satisfy the equation"], "9 square units"),
      exm(23, "A candle 24 cm long burns 1.5 cm per hour. When will it be 6 cm long?", ["Given: h = 24 − 1.5t", "Idea: linear decay; 24 − 1.5t = 6, so 1.5t = 18", "Check: 24 − 18 = 6"], "After 12 hours"),
      exm(24, "Find the value of x at which 3x − 5 and 7 − x are equal, and the common value.", ["Given: two linear polynomials", "Idea: equate them; 3x − 5 = 7 − x gives 4x = 12", "x = 3 and the value is 3 × 3 − 5 = 4", "Check: 7 − 3 = 4"], "x = 3 and the value 4"),
      exm(25, "Which term of the pattern 7, 11, 15, ... is 107?", ["Given: difference 4", "Idea: nth term = 4n + 3", "4n + 3 = 107 gives 4n = 104", "Check: 4 × 26 + 3 = 107"], "The 26th term"),
    ],
  },
  {
    id: "lp14", category: "Mind map", title: "Mind Map", heading: "Linear Polynomials on One Page",
    sub: "The whole chapter as a map.",
    blocks: [{ t: "mindmap" }],
  },
];
