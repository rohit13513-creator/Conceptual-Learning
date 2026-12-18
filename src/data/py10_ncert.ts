import type { NCERTSolvedQuestion } from "../types-custom";
import { u } from "./py10Util";

// Solved textbook questions: Class X Maths (NCERT), Chapter 2 "Polynomials". The solved examples 1 to 5 and Exercises 2.1 and 2.2, in the
// order of the book. Example 5 (a cubic) is marked in the book as not for the examination.

let n = 0;
const Q = (questionNumber: string, question: string, given: Record<string, string>, formulaUsed: string, derivationSteps: string[], finalAnswer: string, conceptualTip?: string, diagram?: string): NCERTSolvedQuestion => ({
  id: ++n, questionNumber, question: u(question), given: Object.fromEntries(Object.entries(given).map(([k, v]) => [u(k), u(v)])), formulaUsed: u(formulaUsed),
  derivationSteps: derivationSteps.map(u), finalAnswer: u(finalAnswer), conceptualTip: conceptualTip ? u(conceptualTip) : undefined, diagram, grade: "10th",
});

const REL = "Sum of zeroes = −b ÷ a; product of zeroes = c ÷ a";
const COUNT = "The number of zeroes is the number of points where the graph meets the x-axis";

/** one part of Exercise 2.1: count the zeroes of one graph */
const graphPart = (roman: string, reason: string, count: string): NCERTSolvedQuestion => Q(`Exercise 2.1, Q1 ${roman}`, `The graphs of y = p(x) are given for some polynomials p(x). Find the number of zeroes of p(x) for graph ${roman}.`, { "Graph": `graph ${roman}` }, COUNT, [`Look only at the x-axis. ${reason}`], count, undefined, "py_q1");

export const PY10_NCERT_SOLVED: NCERTSolvedQuestion[] = [
  // ───────── section 2.2 ─────────
  Q("Example 1", "Each of the six graphs is of y = p(x), where p(x) is a polynomial. For each graph, find the number of zeroes of p(x).", { "Graphs": "(i) to (vi)" }, COUNT,
    ["(i) The graph meets the x-axis at one point: 1 zero.", "(ii) It meets the x-axis at two points: 2 zeroes.", "(iii) It meets the x-axis at three points: 3 zeroes.", "(iv) The line meets the x-axis at one point: 1 zero.", "(v) The parabola touches the x-axis at one point: 1 zero.", "(vi) It meets the x-axis at four points: 4 zeroes."], "1, 2, 3, 1, 1 and 4 zeroes", "The y-axis plays no part in counting zeroes.", "py_ex1"),
  graphPart("(i)", "The graph is a line parallel to the x-axis and never meets it.", "No zero"),
  graphPart("(ii)", "The graph meets the x-axis at one point.", "1 zero"),
  graphPart("(iii)", "The graph meets the x-axis at three points.", "3 zeroes"),
  graphPart("(iv)", "The graph meets the x-axis at two points.", "2 zeroes"),
  graphPart("(v)", "The graph meets the x-axis at four points.", "4 zeroes"),
  graphPart("(vi)", "The graph meets the x-axis at three points.", "3 zeroes"),
  // ───────── section 2.3 ─────────
  Q("Example 2", "Find the zeroes of the quadratic polynomial x^2 + 7x + 10, and verify the relationship between the zeroes and the coefficients.", { "Polynomial": "x^2 + 7x + 10" }, REL,
    ["x^2 + 7x + 10 = (x + 2)(x + 5)", "The value is 0 when x = −2 or x = −5.", "Sum = −2 + (−5) = −7 = −b ÷ a", "Product = (−2)(−5) = 10 = c ÷ a"], "Zeroes −2 and −5; both relations hold"),
  Q("Example 3", "Find the zeroes of the polynomial x^2 − 3 and verify the relationship between the zeroes and the coefficients.", { "Polynomial": "x^2 − 3" }, "a^2 − b^2 = (a − b)(a + b)",
    ["x^2 − 3 = (x − √3)(x + √3)", "So the zeroes are √3 and −√3.", "Sum = √3 − √3 = 0 = −b ÷ a, since b = 0.", "Product = (√3)(−√3) = −3 = c ÷ a"], "Zeroes √3 and −√3"),
  Q("Example 4", "Find a quadratic polynomial, the sum and product of whose zeroes are −3 and 2, respectively.", { "Sum of zeroes": "−3", "Product of zeroes": "2" }, "k(x^2 − Sx + P)",
    ["α + β = −3 = −b ÷ a and αβ = 2 = c ÷ a", "If a = 1, then b = 3 and c = 2."], "x^2 + 3x + 2", "Any non-zero multiple of it also works."),
  Q("Example 5 (not for the examination)", "Verify that 3, −1, −1 ÷ 3 are the zeroes of the cubic polynomial p(x) = 3x^3 − 5x^2 − 11x − 3, and then verify the relationship between the zeroes and the coefficients.", { "a, b, c, d": "3, −5, −11, −3" }, "α + β + γ = −b ÷ a; αβ + βγ + γα = c ÷ a; αβγ = −d ÷ a",
    ["p(3) = 81 − 45 − 33 − 3 = 0", "p(−1) = −3 − 5 + 11 − 3 = 0", "p(−1 ÷ 3) = −1 ÷ 9 − 5 ÷ 9 + 11 ÷ 3 − 3 = 0", "Sum = 3 − 1 − 1 ÷ 3 = 5 ÷ 3 = −b ÷ a", "αβ + βγ + γα = −3 + 1 ÷ 3 − 1 = −11 ÷ 3 = c ÷ a", "Product = 3 × (−1) × (−1 ÷ 3) = 1 = −d ÷ a"], "All three relations are verified"),
  // ───────── Exercise 2.2, question 1 ─────────
  Q("Exercise 2.2, Q1 (i)", "Find the zeroes of x^2 − 2x − 8 and verify the relationship between the zeroes and the coefficients.", { "Polynomial": "x^2 − 2x − 8" }, REL,
    ["x^2 − 4x + 2x − 8 = (x − 4)(x + 2)", "Zeroes: 4 and −2", "Sum = 2 = −(−2) ÷ 1", "Product = −8 = −8 ÷ 1"], "4 and −2"),
  Q("Exercise 2.2, Q1 (ii)", "Find the zeroes of 4s^2 − 4s + 1 and verify the relationship between the zeroes and the coefficients.", { "Polynomial": "4s^2 − 4s + 1" }, REL,
    ["4s^2 − 4s + 1 = (2s − 1)^2", "Zeroes: 1 ÷ 2 and 1 ÷ 2", "Sum = 1 = −(−4) ÷ 4", "Product = 1 ÷ 4 = c ÷ a"], "1 ÷ 2 and 1 ÷ 2"),
  Q("Exercise 2.2, Q1 (iii)", "Find the zeroes of 6x^2 − 3 − 7x and verify the relationship between the zeroes and the coefficients.", { "Polynomial": "6x^2 − 7x − 3" }, REL,
    ["First write it as 6x^2 − 7x − 3.", "6x^2 − 9x + 2x − 3 = (3x + 1)(2x − 3)", "Zeroes: −1 ÷ 3 and 3 ÷ 2", "Sum = 7 ÷ 6 = −(−7) ÷ 6", "Product = −1 ÷ 2 = −3 ÷ 6"], "−1 ÷ 3 and 3 ÷ 2"),
  Q("Exercise 2.2, Q1 (iv)", "Find the zeroes of 4u^2 + 8u and verify the relationship between the zeroes and the coefficients.", { "Polynomial": "4u^2 + 8u" }, REL,
    ["4u^2 + 8u = 4u(u + 2)", "Zeroes: 0 and −2", "Sum = −2 = −8 ÷ 4", "Product = 0 = 0 ÷ 4"], "0 and −2"),
  Q("Exercise 2.2, Q1 (v)", "Find the zeroes of t^2 − 15 and verify the relationship between the zeroes and the coefficients.", { "Polynomial": "t^2 − 15" }, REL,
    ["t^2 − 15 = (t − √15)(t + √15)", "Zeroes: √15 and −√15", "Sum = 0 = −0 ÷ 1", "Product = −15 = −15 ÷ 1"], "√15 and −√15"),
  Q("Exercise 2.2, Q1 (vi)", "Find the zeroes of 3x^2 − x − 4 and verify the relationship between the zeroes and the coefficients.", { "Polynomial": "3x^2 − x − 4" }, REL,
    ["3x^2 − 4x + 3x − 4 = (3x − 4)(x + 1)", "Zeroes: 4 ÷ 3 and −1", "Sum = 1 ÷ 3 = −(−1) ÷ 3", "Product = −4 ÷ 3 = c ÷ a"], "4 ÷ 3 and −1"),
  // ───────── Exercise 2.2, question 2 ─────────
  Q("Exercise 2.2, Q2 (i)", "Find a quadratic polynomial whose sum and product of zeroes are 1 ÷ 4 and −1.", { "Sum": "1 ÷ 4", "Product": "−1" }, "k(x^2 − Sx + P)",
    ["x^2 − x ÷ 4 − 1", "Take k = 4 to remove the fraction."], "4x^2 − x − 4"),
  Q("Exercise 2.2, Q2 (ii)", "Find a quadratic polynomial whose sum and product of zeroes are √2 and 1 ÷ 3.", { "Sum": "√2", "Product": "1 ÷ 3" }, "k(x^2 − Sx + P)",
    ["x^2 − √2x + 1 ÷ 3", "Take k = 3."], "3x^2 − 3√2x + 1"),
  Q("Exercise 2.2, Q2 (iii)", "Find a quadratic polynomial whose sum and product of zeroes are 0 and √5.", { "Sum": "0", "Product": "√5" }, "k(x^2 − Sx + P)",
    ["x^2 − 0 × x + √5"], "x^2 + √5"),
  Q("Exercise 2.2, Q2 (iv)", "Find a quadratic polynomial whose sum and product of zeroes are 1 and 1.", { "Sum": "1", "Product": "1" }, "k(x^2 − Sx + P)",
    ["x^2 − 1 × x + 1"], "x^2 − x + 1"),
  Q("Exercise 2.2, Q2 (v)", "Find a quadratic polynomial whose sum and product of zeroes are −1 ÷ 4 and 1 ÷ 4.", { "Sum": "−1 ÷ 4", "Product": "1 ÷ 4" }, "k(x^2 − Sx + P)",
    ["x^2 + x ÷ 4 + 1 ÷ 4", "Take k = 4."], "4x^2 + x + 1"),
  Q("Exercise 2.2, Q2 (vi)", "Find a quadratic polynomial whose sum and product of zeroes are 4 and 1.", { "Sum": "4", "Product": "1" }, "k(x^2 − Sx + P)",
    ["x^2 − 4x + 1"], "x^2 − 4x + 1"),
];
