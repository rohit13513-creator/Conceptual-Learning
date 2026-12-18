import type { CBlock, CTopic } from "./carbonNotesTypes";

// Class X Maths, Chapter 2 "Polynomials": notes from NCERT and the teacher's notes, part 1 (polynomials, zeroes, graphs).
// ^{..} is a power, [a|b] and ÷ are drawn as stacked fractions. Solved example numbers follow the teacher's notes.

export const ex = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const PY_A: CTopic[] = [
  {
    id: "py1", category: "Polynomial basics", title: "Polynomials and Degree", heading: "Polynomials and Their Degree",
    sub: "What a polynomial is, and how it gets its name.",
    blocks: [
      { t: "key", title: "Polynomial", s: "An algebraic expression in which **every power of the variable is a whole number**." },
      { t: "p", s: "**For example:** 4x + 2 and 5x^{3} − 4x^{2} + x − √2 are polynomials." },
      { t: "h", s: "Terms and coefficients" },
      { t: "p", s: "In 5x^{3} − 4x^{2} + x − √2 the **terms** are 5x^{3}, −4x^{2}, x and −√2. The **coefficient** of x^{3} is 5, of x^{2} is −4 and of x is 1. The **constant term** is −√2." },
      { t: "key", title: "Degree of a polynomial", s: "The **highest power** of the variable in the polynomial." },
      { t: "table", head: ["Polynomial", "Degree"], rows: [["4x + 2", "1"], ["2y^{2} − 3y + 4", "2"], ["5x^{3} − 4x^{2} + x − √2", "3"], ["7u^{6} − [3|2] u^{4} + 4u^{2} + u − 8", "6"]] },
      { t: "h", s: "These are not polynomials" },
      { t: "p", s: "1 ÷ (x − 1), √x + 2 and 1 ÷ (x^{2} + 2x + 3) are **not** polynomials, because x appears with a negative or fractional power." },
      { t: "key", title: "Constant polynomial and zero polynomial", s: "A **constant polynomial** has only a constant term, such as 5; its degree is 0. The constant polynomial 0 is the **zero polynomial**; its degree is **not defined**." },
      { t: "h", s: "Names by degree" },
      { t: "table", head: ["Name", "Degree", "General form", "Examples"], rows: [
        ["Linear", "1", "ax + b, a ≠ 0", "2x − 3, √3x + 5, x − 1, 3z + 4"],
        ["Quadratic", "2", "ax^{2} + bx + c, a ≠ 0", "2x^{2} + 3x − [2|5], y^{2} − 2, 2 − x^{2} + √3x"],
        ["Cubic", "3", "ax^{3} + bx^{2} + cx + d, a ≠ 0", "2 − x^{3}, x^{3}, √2x^{3}, 3x^{3} − 2x^{2} + x − 1"],
      ] },
      { t: "note", title: "A word to remember", s: "**Quadratic** comes from **quadrate**, which means square." },
      { t: "p", s: "2x + 5 − x^{2} and x^{3} + 1 are **not** linear, because their degree is more than 1." },
    ],
  },
  {
    id: "py2", category: "Value and zero", title: "Value and Zero", heading: "Value of a Polynomial and Its Zeroes",
    sub: "Put a number in place of x, and see when you get 0.",
    blocks: [
      { t: "key", title: "Value of p(x) at x = k", s: "The number obtained by **putting k in place of x**. It is written p(k)." },
      { t: "p", s: "Take p(x) = x^{2} − 3x − 4." },
      { t: "eq", lines: ["p(2) = 2^{2} − 3 × 2 − 4 = −6", "p(0) = −4", "p(−1) = (−1)^{2} − 3 × (−1) − 4 = 0", "p(4) = 4^{2} − 3 × 4 − 4 = 0"] },
      { t: "key", title: "Zero of a polynomial", s: "A real number k is a **zero** of p(x) if **p(k) = 0**." },
      { t: "p", s: "So −1 and 4 are the zeroes of x^{2} − 3x − 4. Watch the point below: its height above or below the x-axis is the value p(x)." },
      { t: "anim", id: "py-walk" },
      { t: "h", s: "Zero of a linear polynomial" },
      { t: "p", s: "If k is the zero of ax + b, then ak + b = 0. So" },
      { t: "eq", lines: ["k = −b ÷ a = ⟦−(Constant term)¦Coefficient of x⟧"] },
      { t: "p", s: "**For example:** the zero of 2x + 3 is −[3|2]." },
      { t: "key", title: "Zero and factor", s: "If k is a zero of p(x), then **(x − k) is a factor** of p(x). If (x − k) is a factor, then p(k) = 0." },
      { t: "p", s: "**For example:** x^{2} − 3x − 4 = (x + 1)(x − 4), and the zeroes are −1 and 4." },
      ex(14, "Is x = 2 a zero of p(x) = x^{2} − 5x + 6?", ["p(2) = 4 − 10 + 6 = 0"], "Yes, 2 is a zero"),
      ex(15, "Find the zero of 3x − 7.", ["3x − 7 = 0", "3x = 7"], "x = [7|3]"),
    ],
  },
  {
    id: "py3", category: "Graphs", title: "Graph of a Linear Polynomial", heading: "Geometrical Meaning of a Zero: the Straight Line",
    sub: "A zero is the place where the graph meets the x-axis.",
    blocks: [
      { t: "key", title: "Graph of a linear polynomial", s: "The graph of y = ax + b is a **straight line** that meets the x-axis at **exactly one point**, (−b ÷ a, 0)." },
      { t: "p", s: "Points on the graph of y = 2x + 3:" },
      { t: "table", head: ["x", "−2", "2"], rows: [["y = 2x + 3", "−1", "7"]] },
      { t: "dia", id: "py_linear" },
      { t: "p", s: "The line cuts the x-axis midway between x = −2 and x = −1, at (−[3|2], 0). So **the zero of 2x + 3 is the x-coordinate of the point where its graph meets the x-axis**." },
    ],
  },
  {
    id: "py4", category: "Graphs", title: "Parabola and Its Zeroes", heading: "Zeroes of a Quadratic Polynomial",
    sub: "Two, one or no zeroes, seen on the graph.",
    blocks: [
      { t: "key", title: "Parabola", s: "The curve that is the graph of y = ax^{2} + bx + c (a ≠ 0). It opens **upwards when a > 0** and **downwards when a < 0**." },
      { t: "p", s: "Values of y = x^{2} − 3x − 4:" },
      { t: "table", head: ["x", "−2", "−1", "0", "1", "2", "3", "4", "5"], rows: [["y", "6", "0", "−4", "−6", "−6", "−4", "0", "6"]] },
      { t: "dia", id: "py_quad" },
      { t: "p", s: "The graph meets the x-axis at x = −1 and x = 4, which are exactly the zeroes of x^{2} − 3x − 4." },
      { t: "key", title: "Rule", s: "The zeroes of ax^{2} + bx + c are the **x-coordinates of the points where the parabola meets the x-axis**." },
      { t: "h", s: "Three cases are possible" },
      { t: "ul", items: ["**Case 1:** the graph **cuts** the x-axis at two distinct points: two distinct zeroes.", "**Case 2:** the graph **touches** the x-axis at exactly one point: two equal zeroes.", "**Case 3:** the graph lies completely above or completely below the x-axis: no zero."] },
      { t: "anim", id: "py-cases" },
      { t: "dia", id: "py_cases" },
      { t: "p", s: "So a polynomial of degree 2 has **at most two zeroes**." },
      { t: "h", s: "Same zeroes for k × p(x)" },
      { t: "p", s: "The graphs of y = p(x), y = [1|2] p(x) and y = −p(x) are different, but all of them meet the x-axis at the same points, because k × p(x) = 0 exactly when p(x) = 0 (k ≠ 0)." },
      { t: "anim", id: "py-kp" },
      ex(16, "A parabola opening downwards has its highest point at (2, −1). How many zeroes does the polynomial have?", ["The highest point is below the x-axis.", "So the whole graph lies below the x-axis."], "No zero"),
    ],
  },
  {
    id: "py5", category: "Graphs", title: "Cubic Graphs and Degree n", heading: "Zeroes of a Cubic Polynomial",
    sub: "A polynomial of degree n has at most n zeroes.",
    blocks: [
      { t: "p", s: "Values of y = x^{3} − 4x:" },
      { t: "table", head: ["x", "−2", "−1", "0", "1", "2"], rows: [["y = x^{3} − 4x", "0", "3", "0", "−3", "0"]] },
      { t: "dia", id: "py_cubics" },
      { t: "ul", items: ["y = x^{3} − 4x = x(x − 2)(x + 2) meets the x-axis at −2, 0 and 2: **three zeroes**.", "y = x^{3} meets the x-axis only at 0: **one zero**.", "y = x^{3} − x^{2} = x^{2}(x − 1) meets the x-axis at 0 and 1: **two zeroes**."] },
      { t: "anim", id: "py-cubic" },
      { t: "key", title: "Remark", s: "The graph of a polynomial of degree n meets the x-axis at most at n points. So a polynomial of degree n has **at most n zeroes**." },
      { t: "note", title: "For the exam", s: "Graphs of quadratic and cubic polynomials are drawn only to understand zeroes. Plotting them is not asked." },
    ],
  },
  {
    id: "py6", category: "Graph questions", title: "Counting Zeroes on a Graph", heading: "How Many Zeroes Does the Graph Show?",
    sub: "Count the points where the graph meets or touches the x-axis.",
    blocks: [
      { t: "note", title: "Method", s: "Count the points where the graph **meets or touches the x-axis**. The y-axis does not matter." },
      { t: "p", s: "**Solved example 1:** each graph below is of y = p(x), where p(x) is a polynomial. Find the number of zeroes of p(x)." },
      { t: "dia", id: "py_ex1" },
      { t: "table", head: ["Graph", "What it does", "Zeroes"], rows: [["(i)", "meets the x-axis at one point", "1"], ["(ii)", "meets it at two points", "2"], ["(iii)", "cuts it at three points", "3"], ["(iv)", "the straight line meets it once", "1"], ["(v)", "the parabola only touches it", "1"], ["(vi)", "cuts it at four points", "4"]] },
      { t: "p", s: "**Question:** find the number of zeroes of p(x) for each graph below." },
      { t: "dia", id: "py_q1" },
      { t: "qa", title: "Answers", items: [["Graph (i)", "A line parallel to the x-axis never meets it: no zero."], ["Graph (ii)", "Meets the x-axis at one point: 1 zero."], ["Graph (iii)", "Cuts the x-axis at three points: 3 zeroes."], ["Graph (iv)", "Meets the x-axis at two points: 2 zeroes."], ["Graph (v)", "Cuts the x-axis at four points: 4 zeroes."], ["Graph (vi)", "Cuts the x-axis at three points: 3 zeroes."]] },
    ],
  },
];
