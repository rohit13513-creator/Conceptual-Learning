import type { LongQuestion } from "../types-custom";
import { u } from "./py10Util";

// Class X Maths, Polynomials: 20 five-mark questions with parts, easiest first. Every marking scheme adds up to 5.

let a = 0;
const L = (question: string, markingScheme: string[], answerParts: [string, string][], diagram?: string): LongQuestion => ({
  id: ++a, question: u(question), markingScheme: markingScheme.map(u), answerParts: answerParts.map(([part, text]) => ({ part: u(part), text: u(text) })), diagram,
});

/** find the zeroes of a quadratic, verify both relations, then one more step */
const full = (poly: string, factors: string, zeroes: string, sum: string, product: string, extra: string, extraAnswer: string): LongQuestion => L(
  `(a) Find the zeroes of ${poly}. (b) Verify the relationship between the zeroes and the coefficients. (c) ${extra}`,
  ["(a) Factorisation: 1 mark", "(a) Zeroes: 1 mark", "(b) Sum verified: 1 mark", "(b) Product verified: 1 mark", "(c) Correct answer: 1 mark"],
  [["(a)", `${poly} = ${factors}, so the zeroes are ${zeroes}.`], ["(b)", `Sum of zeroes = ${sum} = −b ÷ a. Product of zeroes = ${product} = c ÷ a.`], ["(c)", extraAnswer]]);

export const PY10_LONG: LongQuestion[] = [
  full("x^2 − 2x − 8", "(x − 4)(x + 2)", "4 and −2", "2", "−8", "Find α^2 + β^2.", "α^2 + β^2 = 4 + 16 = 20."),
  full("x^2 + 7x + 10", "(x + 2)(x + 5)", "−2 and −5", "−7", "10", "Write the polynomial whose zeroes are 2 and 5.", "x^2 − 7x + 10."),
  full("3x^2 − x − 4", "(3x − 4)(x + 1)", "4 ÷ 3 and −1", "1 ÷ 3", "−4 ÷ 3", "Find (α + 1)(β + 1).", "αβ + (α + β) + 1 = −4 ÷ 3 + 1 ÷ 3 + 1 = 0."),
  full("6x^2 − 7x − 3", "(2x − 3)(3x + 1)", "3 ÷ 2 and −1 ÷ 3", "7 ÷ 6", "−1 ÷ 2", "Find 1 ÷ α + 1 ÷ β.", "(α + β) ÷ αβ = −7 ÷ 3."),
  L("(a) Define a zero of a polynomial. (b) For p(x) = x^2 − 3x − 4, find p(−1), p(0) and p(4). (c) Which of these numbers are zeroes of p(x)? (d) Where does the graph of y = p(x) meet the x-axis?",
    ["(a) Definition: 1 mark", "(b) Three values: 2 marks", "(c) Zeroes: 1 mark", "(d) Points: 1 mark"],
    [["(a)", "A real number k is a zero of p(x) if p(k) = 0."], ["(b)", "p(−1) = 0, p(0) = −4, p(4) = 0."], ["(c)", "−1 and 4."], ["(d)", "At (−1, 0) and (4, 0)."]], "py_quad"),
  L("Study the graph of y = 2x + 3. (a) Where does it meet the x-axis? (b) What is the zero of 2x + 3? (c) How many zeroes does a linear polynomial have? Why?",
    ["(a) Point: 1 mark", "(b) Solving 2x + 3 = 0: 2 marks", "(c) Number: 1 mark", "(c) Reason: 1 mark"],
    [["(a)", "At (−3 ÷ 2, 0)."], ["(b)", "2x + 3 = 0 gives x = −3 ÷ 2."], ["(c)", "Exactly one, because its graph is a straight line which cuts the x-axis once."]], "py_linear"),
  L("(a) Find a quadratic polynomial whose sum of zeroes is −3 and product is 2. (b) Find its zeroes. (c) Verify the sum and product.",
    ["(a) Formula and polynomial: 2 marks", "(b) Zeroes: 2 marks", "(c) Verification: 1 mark"],
    [["(a)", "x^2 − (−3)x + 2 = x^2 + 3x + 2."], ["(b)", "(x + 1)(x + 2) = 0, so the zeroes are −1 and −2."], ["(c)", "Sum −3 and product 2, as given."]]),
  L("α and β are the zeroes of x^2 − 5x + 6. Without using the zeroes themselves find (a) α^2 + β^2 (b) α^3 + β^3 (c) 1 ÷ α + 1 ÷ β.",
    ["Sum and product: 1 mark", "(a) 13: 1 mark", "(b) Identity: 1 mark", "(b) 35: 1 mark", "(c) 5 ÷ 6: 1 mark"],
    [["Given", "α + β = 5 and αβ = 6."], ["(a)", "25 − 12 = 13."], ["(b)", "(α + β)^3 − 3αβ(α + β) = 125 − 90 = 35."], ["(c)", "(α + β) ÷ αβ = 5 ÷ 6."]]),
  L("α and β are the zeroes of 2x^2 − 7x + 3. Find (a) α + β and αβ (b) (α − β)^2 (c) α − β, if α > β. (d) Check by factorising.",
    ["(a) Sum and product: 1 mark", "(b) Identity: 1 mark", "(b) Value: 1 mark", "(c) α − β: 1 mark", "(d) Check: 1 mark"],
    [["(a)", "α + β = 7 ÷ 2 and αβ = 3 ÷ 2."], ["(b)", "(α + β)^2 − 4αβ = 49 ÷ 4 − 6 = 25 ÷ 4."], ["(c)", "α − β = 5 ÷ 2."], ["(d)", "(2x − 1)(x − 3), so α = 3, β = 1 ÷ 2 and α − β = 5 ÷ 2."]]),
  L("The zeroes of x^2 − 8x + k satisfy α^2 + β^2 = 40. (a) Find k. (b) Find the zeroes. (c) Verify the condition.",
    ["(a) Sum and product: 1 mark", "(a) k = 12: 2 marks", "(b) Zeroes: 1 mark", "(c) Verification: 1 mark"],
    [["(a)", "α + β = 8 and αβ = k. 64 − 2k = 40, so k = 12."], ["(b)", "x^2 − 8x + 12 = (x − 2)(x − 6), so the zeroes are 2 and 6."], ["(c)", "4 + 36 = 40."]]),
  L("α and β are the zeroes of x^2 − 3x + 1. (a) Find α + β and αβ. (b) Find a quadratic polynomial with zeroes α^2 and β^2. (c) Find a quadratic polynomial with zeroes 2α and 2β.",
    ["(a) Sum and product: 1 mark", "(b) New sum and product: 1 mark", "(b) Polynomial: 1 mark", "(c) New sum and product: 1 mark", "(c) Polynomial: 1 mark"],
    [["(a)", "3 and 1."], ["(b)", "Sum 9 − 2 = 7 and product 1: x^2 − 7x + 1."], ["(c)", "Sum 6 and product 4: x^2 − 6x + 4."]]),
  L("α and β are the zeroes of 2x^2 + 5x − 3. Form the polynomials whose zeroes are (a) α + 2 and β + 2 (b) 1 ÷ α and 1 ÷ β (c) −α and −β.",
    ["(a) Replacement: 1 mark", "(a) Polynomial: 2 marks", "(b) Polynomial: 1 mark", "(c) Polynomial: 1 mark"],
    [["(a)", "2(x − 2)^2 + 5(x − 2) − 3 = 2x^2 − 3x − 5."], ["(b)", "Swap a and c: −3x^2 + 5x + 2."], ["(c)", "Put −x: 2x^2 − 5x − 3."]]),
  L("For the parabola y = x^2 − 2x − 3 find (a) the zeroes (b) the axis of symmetry (c) the vertex (d) the point where it cuts the y-axis.",
    ["(a) Zeroes: 2 marks", "(b) Axis: 1 mark", "(c) Vertex: 1 mark", "(d) Point: 1 mark"],
    [["(a)", "(x − 3)(x + 1) = 0, so the zeroes are 3 and −1."], ["(b)", "x = 1."], ["(c)", "(1, −4)."], ["(d)", "(0, −3)."]], "py_symmetry"),
  L("(a) For p(x) = x^2 − 6x + 13 find the axis and the vertex. (b) Is the vertex a highest or a lowest point? Give the reason. (c) How many zeroes has p(x)? Justify.",
    ["(a) Axis: 1 mark", "(a) Vertex: 1 mark", "(b) Lowest with reason: 1 mark", "(c) No zero: 1 mark", "(c) Justification: 1 mark"],
    [["(a)", "Axis x = 3 and vertex (3, 4)."], ["(b)", "Lowest, because a = 1 is positive and the parabola opens upwards."], ["(c)", "None, as the lowest value 4 is above 0."]]),
  L("The graph of a quadratic polynomial touches the x-axis at (1, 0) and passes through (0, 2). (a) What can you say about its zeroes? (b) Find the polynomial. (c) Verify the sum and product of the zeroes.",
    ["(a) Equal zeroes: 1 mark", "(b) Form k(x − 1)^2: 1 mark", "(b) k = 2: 1 mark", "(b) Polynomial: 1 mark", "(c) Verification: 1 mark"],
    [["(a)", "Both zeroes are 1."], ["(b)", "p(x) = k(x − 1)^2 and p(0) = k = 2, so p(x) = 2x^2 − 4x + 2."], ["(c)", "Sum 2 = 4 ÷ 2 and product 1 = 2 ÷ 2."]]),
  L("If one zero of 3x^2 − 8x + 2k + 1 is seven times the other, (a) find both zeroes (b) find k (c) write the polynomial.",
    ["(a) Sum equation: 1 mark", "(a) Zeroes: 1 mark", "(b) Product equation: 1 mark", "(b) k: 1 mark", "(c) Polynomial: 1 mark"],
    [["(a)", "α + 7α = 8 ÷ 3, so α = 1 ÷ 3. The zeroes are 1 ÷ 3 and 7 ÷ 3."], ["(b)", "Product 7 ÷ 9 = (2k + 1) ÷ 3, so k = 2 ÷ 3."], ["(c)", "3x^2 − 8x + 7 ÷ 3."]]),
  L("Find k in each case: (a) the zeroes of (k + 2)x^2 − 7x + 5k are reciprocals (b) one zero of x^2 + (k − 3)x − 5 is the negative of the other (c) 0 is a zero of x^2 − 4x + (k − 6).",
    ["(a) Condition: 1 mark", "(a) k = 1 ÷ 2: 1 mark", "(b) Condition: 1 mark", "(b) k = 3: 1 mark", "(c) k = 6: 1 mark"],
    [["(a)", "c = a, so 5k = k + 2 and k = 1 ÷ 2."], ["(b)", "Sum 0, so k − 3 = 0 and k = 3."], ["(c)", "Constant term 0, so k = 6."]]),
  L("α and β are the zeroes of x^2 − 2x − 15. (a) Find α + β and αβ. (b) Find a quadratic polynomial with zeroes 2α and 2β. (c) Find the zeroes of the new polynomial and check them.",
    ["(a) Sum and product: 1 mark", "(b) New sum and product: 1 mark", "(b) Polynomial: 1 mark", "(c) New zeroes: 1 mark", "(c) Check: 1 mark"],
    [["(a)", "α + β = 2 and αβ = −15."], ["(b)", "New sum 4 and new product −60, so x^2 − 4x − 60."], ["(c)", "(x − 10)(x + 6) = 0 gives 10 and −6, which are twice the old zeroes 5 and −3."]]),
  L("Prove that if α and β are the zeroes of ax^2 + bx + c (a ≠ 0), then α + β = −b ÷ a and αβ = c ÷ a.",
    ["Factor form: 1 mark", "Expansion: 1 mark", "Comparing coefficients: 1 mark", "Sum: 1 mark", "Product: 1 mark"],
    [["Factor form", "(x − α) and (x − β) are factors, so ax^2 + bx + c = k(x − α)(x − β)."], ["Expansion", "k(x − α)(x − β) = kx^2 − k(α + β)x + kαβ."], ["Comparing", "a = k, b = −k(α + β), c = kαβ."], ["Result", "α + β = −b ÷ a and αβ = c ÷ a."]]),
  L("The graph of y = p(x) is shown. (a) How many zeroes does p(x) have? (b) What is the least degree it can have? (c) Give a reason for your answer to (b). (d) Can a quadratic have this graph?",
    ["(a) Four zeroes: 1 mark", "(b) Degree 4: 1 mark", "(c) Reason: 2 marks", "(d) No, with reason: 1 mark"],
    [["(a)", "4 zeroes."], ["(b)", "4."], ["(c)", "A polynomial of degree n has at most n zeroes, so four zeroes need degree at least 4."], ["(d)", "No, a quadratic has at most 2 zeroes."]], "py_qfour"),
];
