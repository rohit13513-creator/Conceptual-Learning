import type { ShortQuestion } from "../types-custom";
import { u } from "./py10Util";

// Class X Maths, Polynomials: 40 two-mark questions and 20 three-mark questions, in order of difficulty (easiest first).
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });

export const PY10_VERY_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  v("Define the degree of a polynomial. Give the degree of 5x^3 − 4x^2 + x.", "The degree of a polynomial is the highest power of the variable in it. The degree of 5x^3 − 4x^2 + x is 3.", ["Definition", "Degree 3"]),
  v("Define a zero of a polynomial. Is 3 a zero of x^2 − 9?", "A real number k is a zero of p(x) if p(k) = 0. p(3) = 9 − 9 = 0, so 3 is a zero.", ["Definition", "p(3) = 0"]),
  v("Find the value of p(x) = x^2 − 3x − 4 at x = 4 and at x = 0.", "p(4) = 16 − 12 − 4 = 0 and p(0) = −4.", ["p(4) = 0", "p(0) = −4"]),
  v("Find the zero of the polynomial 2x + 3.", "2x + 3 = 0, so 2x = −3 and x = −3 ÷ 2.", ["Equating to zero", "x = −3 ÷ 2"]),
  v("Find the zero of the polynomial 3x − 7.", "3x − 7 = 0, so x = 7 ÷ 3.", ["Equating to zero", "x = 7 ÷ 3"]),
  v("Why is 1 ÷ (x − 1) not a polynomial?", "The variable appears in the denominator, so it has a negative power. In a polynomial every power of the variable is a whole number.", ["Variable in the denominator", "Powers must be whole numbers"]),
  v("How many zeroes does the polynomial shown in the graph have? Give a reason.", "It has 2 zeroes, because the graph meets the x-axis at two points.", ["2 zeroes", "Reason"], "py_qtwo"),
  v("The graph of y = p(x) is shown. State the number of zeroes of p(x) with a reason.", "It has no zero, because the graph never meets the x-axis.", ["No zero", "Reason"], "py_qnone"),
  v("Find the zeroes of x^2 − 5x + 6.", "x^2 − 5x + 6 = (x − 2)(x − 3), so the zeroes are 2 and 3.", ["Factorisation", "Zeroes"]),
  v("Find the zeroes of x^2 + 7x + 10.", "x^2 + 7x + 10 = (x + 2)(x + 5), so the zeroes are −2 and −5.", ["Factorisation", "Zeroes"]),
  v("Find the zeroes of x^2 − 3.", "x^2 − 3 = (x − √3)(x + √3), so the zeroes are √3 and −√3.", ["Factorisation", "Zeroes"]),
  v("Find the zeroes of 4u^2 + 8u.", "4u(u + 2) = 0, so the zeroes are 0 and −2.", ["Common factor", "Zeroes"]),
  v("Write the sum and the product of the zeroes of 3x^2 + 5x − 2 without finding them.", "Sum = −b ÷ a = −5 ÷ 3 and product = c ÷ a = −2 ÷ 3.", ["Sum", "Product"]),
  v("Find a quadratic polynomial whose sum of zeroes is −3 and product is 2.", "p(x) = x^2 − (−3)x + 2 = x^2 + 3x + 2.", ["Formula x^2 − Sx + P", "Polynomial"]),
  // ── level 2 ──
  v("Find a quadratic polynomial whose zeroes are 3 and −5.", "S = −2 and P = −15, so p(x) = x^2 + 2x − 15.", ["S and P", "Polynomial"]),
  v("Find a quadratic polynomial whose sum and product of zeroes are 0 and √5.", "p(x) = x^2 − 0 × x + √5 = x^2 + √5.", ["Formula", "Polynomial"]),
  v("Find a quadratic polynomial whose sum and product of zeroes are 4 and 1.", "p(x) = x^2 − 4x + 1.", ["Formula", "Polynomial"]),
  v("Find a quadratic polynomial whose zeroes are 2 + √3 and 2 − √3.", "S = 4 and P = 4 − 3 = 1, so p(x) = x^2 − 4x + 1.", ["S and P", "Polynomial"]),
  v("If one zero of x^2 − kx + 12 is 3, find k.", "p(3) = 0, so 9 − 3k + 12 = 0 and k = 7.", ["p(3) = 0", "k = 7"]),
  v("Find k if the zeroes of 4x^2 − 8x + k are reciprocals of each other.", "αβ = 1, so k ÷ 4 = 1 and k = 4.", ["Product equals 1", "k = 4"]),
  v("Find k if 0 is a zero of x^2 − 4x + (k − 6).", "p(0) = k − 6 = 0, so k = 6.", ["p(0) = 0", "k = 6"]),
  v("Find k if one zero of x^2 + (k − 3)x − 5 is the negative of the other.", "The sum of the zeroes is 0, so k − 3 = 0 and k = 3.", ["Sum is 0", "k = 3"]),
  v("If α and β are the zeroes of x^2 − 5x + 6, find α^2 + β^2.", "α^2 + β^2 = (α + β)^2 − 2αβ = 25 − 12 = 13.", ["Identity", "13"]),
  v("If α and β are the zeroes of x^2 − 5x + 6, find 1 ÷ α + 1 ÷ β.", "(α + β) ÷ αβ = 5 ÷ 6.", ["Common denominator", "5 ÷ 6"]),
  v("If α and β are the zeroes of x^2 + 4x + 3, find α^2β + αβ^2.", "αβ(α + β) = 3 × (−4) = −12.", ["Taking αβ common", "−12"]),
  v("How many zeroes does a parabola opening downwards with highest point (2, −1) have? Why?", "No zero. The highest point is below the x-axis, so the whole graph is below it.", ["No zero", "Reason"]),
  v("Find the axis of symmetry of y = x^2 − 6x + 5.", "x = −b ÷ 2a = 6 ÷ 2 = 3, so the axis is x = 3.", ["Formula", "x = 3"]),
  v("Find the vertex of the parabola y = x^2 − 2x − 3.", "The axis is x = 1 and p(1) = −4, so the vertex is (1, −4).", ["x = 1", "Vertex (1, −4)"]),
  // ── level 3 ──
  v("If α and β are the zeroes of 2x^2 − 7x + 3, find (α − β)^2.", "(α + β)^2 − 4αβ = 49 ÷ 4 − 6 = 25 ÷ 4.", ["Identity", "25 ÷ 4"]),
  v("If α and β are the zeroes of x^2 − 4x + 1, find α^2 + β^2.", "16 − 2 = 14.", ["Sum and product", "14"]),
  v("Find a polynomial whose zeroes are the negatives of the zeroes of x^2 − 5x + 6.", "Put −x in place of x: x^2 + 5x + 6.", ["Replacing x by −x", "Polynomial"]),
  v("Find a polynomial whose zeroes are the reciprocals of the zeroes of 2x^2 − 7x + 3.", "Swap the first and last coefficients: 3x^2 − 7x + 2.", ["Swapping a and c", "Polynomial"]),
  v("Without finding the zeroes, state the signs of the zeroes of x^2 − 9x + 18.", "The product 18 is positive, so both have the same sign. The sum 9 is positive, so both are positive.", ["Same sign from the product", "Positive from the sum"]),
  v("Can x^2 + 4x + 5 be 0 for a real value of x? Give a reason.", "No. x^2 + 4x + 5 = (x + 2)^2 + 1, which is at least 1.", ["No", "Completing the square"]),
  v("Find the value of k for which both zeroes of x^2 − 6x + k are equal.", "Equal zeroes need a perfect square: x^2 − 6x + 9, so k = 9.", ["Perfect square", "k = 9"]),
  v("If the product of the zeroes of ax^2 − 6x − 6 is 4, find a.", "−6 ÷ a = 4, so a = −3 ÷ 2.", ["Product formula", "a = −3 ÷ 2"]),
  v("Find the greatest value of −x^2 + 4x + 1.", "The axis is x = 2 and p(2) = 5, so the greatest value is 5.", ["x = 2", "Value 5"]),
  v("The parabola y = x^2 + bx + 8 has its axis at x = 3. Find b.", "−b ÷ 2 = 3, so b = −6.", ["Axis formula", "b = −6"]),
  v("Find the zeroes of x^2 − (√3 + 1)x + √3.", "(x − √3)(x − 1) = 0, so the zeroes are √3 and 1.", ["Factorisation", "Zeroes"]),
  v("Explain why the graphs of y = x^2 − 3x − 4 and y = 2x^2 − 6x − 8 meet the x-axis at the same points.", "2x^2 − 6x − 8 = 2(x^2 − 3x − 4). Twice a number is 0 only when the number is 0.", ["Second is twice the first", "Same zeroes"]),
];

export const PY10_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  s("Find the zeroes of x^2 − 2x − 8 and verify the relationship between the zeroes and the coefficients.", "(x − 4)(x + 2), so the zeroes are 4 and −2. Sum 2 = −b ÷ a and product −8 = c ÷ a.", ["Zeroes 4 and −2: 1 mark", "Sum verified: 1 mark", "Product verified: 1 mark"]),
  s("Find the zeroes of 4s^2 − 4s + 1 and verify the relations.", "(2s − 1)^2, so both zeroes are 1 ÷ 2. Sum 1 = 4 ÷ 4 and product 1 ÷ 4 = c ÷ a.", ["Zeroes: 1 mark", "Sum verified: 1 mark", "Product verified: 1 mark"]),
  s("Find the zeroes of 6x^2 − 3 − 7x and verify the relations.", "6x^2 − 7x − 3 = (3x + 1)(2x − 3), so the zeroes are −1 ÷ 3 and 3 ÷ 2. Sum 7 ÷ 6 = −b ÷ a and product −1 ÷ 2 = c ÷ a.", ["Standard form and zeroes: 1 mark", "Sum verified: 1 mark", "Product verified: 1 mark"]),
  s("Find the zeroes of t^2 − 15 and verify the relations.", "(t − √15)(t + √15), so the zeroes are √15 and −√15. Sum 0 = −b ÷ a and product −15 = c ÷ a.", ["Zeroes: 1 mark", "Sum verified: 1 mark", "Product verified: 1 mark"]),
  s("Find the zeroes of 3x^2 − x − 4 and verify the relations.", "(3x − 4)(x + 1), so the zeroes are 4 ÷ 3 and −1. Sum 1 ÷ 3 = −b ÷ a and product −4 ÷ 3 = c ÷ a.", ["Zeroes: 1 mark", "Sum verified: 1 mark", "Product verified: 1 mark"]),
  s("Find the zeroes of 2x^2 + x − 6 and verify the relations.", "(2x − 3)(x + 2), so the zeroes are 3 ÷ 2 and −2. Sum −1 ÷ 2 = −b ÷ a and product −3 = c ÷ a.", ["Zeroes: 1 mark", "Sum verified: 1 mark", "Product verified: 1 mark"]),
  s("Find a quadratic polynomial whose sum of zeroes is 1 ÷ 4 and product is −1, with integer coefficients.", "x^2 − x ÷ 4 − 1; multiplying by 4 gives 4x^2 − x − 4.", ["Formula x^2 − Sx + P: 1 mark", "Substitution: 1 mark", "Integer form 4x^2 − x − 4: 1 mark"]),
  s("Find a quadratic polynomial whose sum of zeroes is √2 and product is 1 ÷ 3.", "x^2 − √2x + 1 ÷ 3; multiplying by 3 gives 3x^2 − 3√2x + 1.", ["Formula: 1 mark", "Substitution: 1 mark", "Form 3x^2 − 3√2x + 1: 1 mark"]),
  // ── level 2 ──
  s("If α and β are the zeroes of x^2 − 5x + 6, find α^3 + β^3.", "α + β = 5 and αβ = 6. α^3 + β^3 = (α + β)^3 − 3αβ(α + β) = 125 − 90 = 35.", ["Sum and product: 1 mark", "Identity: 1 mark", "Answer 35: 1 mark"]),
  s("If α, β are the zeroes of x^2 − 6x + 8, find α ÷ β + β ÷ α.", "α + β = 6 and αβ = 8. α^2 + β^2 = 36 − 16 = 20. So α ÷ β + β ÷ α = 20 ÷ 8 = 5 ÷ 2.", ["Sum and product: 1 mark", "α^2 + β^2 = 20: 1 mark", "Answer 5 ÷ 2: 1 mark"]),
  s("If α and β are the zeroes of x^2 − px + 6 and α − β = 1, find p, where p > 0.", "α + β = p and αβ = 6. (α − β)^2 = p^2 − 24 = 1, so p^2 = 25 and p = 5.", ["Sum and product: 1 mark", "Identity: 1 mark", "p = 5: 1 mark"]),
  s("If α and β are the zeroes of x^2 − 8x + k and α^2 + β^2 = 40, find k.", "α + β = 8 and αβ = k. 64 − 2k = 40, so k = 12.", ["Sum and product: 1 mark", "Equation: 1 mark", "k = 12: 1 mark"]),
  s("If one zero of 3x^2 − 8x + 2k + 1 is seven times the other, find k.", "Let the zeroes be α and 7α. 8α = 8 ÷ 3 gives α = 1 ÷ 3. Product 7 ÷ 9 = (2k + 1) ÷ 3, so k = 2 ÷ 3.", ["α = 1 ÷ 3: 1 mark", "Product equation: 1 mark", "k = 2 ÷ 3: 1 mark"]),
  s("If the sum of the zeroes of kx^2 + 2x + 3k equals their product, find k.", "Sum = −2 ÷ k and product = 3. −2 ÷ k = 3 gives k = −2 ÷ 3.", ["Sum and product: 1 mark", "Equation: 1 mark", "k = −2 ÷ 3: 1 mark"]),
  // ── level 3 ──
  s("If α, β are the zeroes of x^2 − 3x + 1, find a quadratic polynomial with zeroes α^2 and β^2.", "α + β = 3 and αβ = 1. New sum 9 − 2 = 7 and new product 1. Polynomial x^2 − 7x + 1.", ["Old sum and product: 1 mark", "New sum and product: 1 mark", "Polynomial: 1 mark"]),
  s("If α, β are the zeroes of 2x^2 + 5x − 3, find the polynomial whose zeroes are α + 2 and β + 2.", "Put x − 2 for x: 2(x − 2)^2 + 5(x − 2) − 3 = 2x^2 − 3x − 5.", ["Replacing x by x − 2: 1 mark", "Expansion: 1 mark", "2x^2 − 3x − 5: 1 mark"]),
  s("If α and β are the zeroes of x^2 + 5x + 5, find 1 ÷ α^2 + 1 ÷ β^2.", "α + β = −5 and αβ = 5. α^2 + β^2 = 25 − 10 = 15. So the value is 15 ÷ 25 = 3 ÷ 5.", ["Sum and product: 1 mark", "α^2 + β^2 = 15: 1 mark", "Answer 3 ÷ 5: 1 mark"]),
  s("The graph of a quadratic polynomial passes through (−2, 0), (0, −6) and (3, 0). Find the polynomial.", "The zeroes are −2 and 3, so p(x) = k(x + 2)(x − 3). p(0) = −6k = −6 gives k = 1. p(x) = x^2 − x − 6.", ["Zeroes from the points: 1 mark", "k = 1: 1 mark", "Polynomial: 1 mark"]),
  s("For p(x) = x^2 − 6x + 13 find the axis, the vertex and the least value. Does p(x) have a zero?", "Axis x = 3, vertex (3, 4), least value 4. It has no zero, as the parabola opens upwards from above the x-axis.", ["Axis: 1 mark", "Vertex and least value: 1 mark", "No zero with reason: 1 mark"]),
  s("If α, β are the zeroes of x^2 − 2x − 15, form a polynomial whose zeroes are 2α and 2β.", "α + β = 2 and αβ = −15. New sum 4 and new product −60. Polynomial x^2 − 4x − 60.", ["Old sum and product: 1 mark", "New sum and product: 1 mark", "Polynomial: 1 mark"]),
];
