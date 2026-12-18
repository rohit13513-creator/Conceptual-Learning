import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./pyNotesA";

// Class X Maths, Polynomials: notes part 2 (zeroes and coefficients, building polynomials, reading the parabola, cubics).

export const PY_B: CTopic[] = [
  {
    id: "py7", category: "Factorising", title: "Splitting the Middle Term", heading: "Splitting the Middle Term",
    sub: "The quickest way to find the zeroes.",
    blocks: [
      { t: "key", title: "Method", s: "To factorise ax^{2} + bx + c, write bx as the **sum of two terms whose product is ac x^{2}**." },
      { t: "p", s: "For p(x) = 2x^{2} − 8x + 6, split −8x into two terms whose product is 12x^{2}:" },
      { t: "eq", lines: ["2x^{2} − 8x + 6 = 2x^{2} − 6x − 2x + 6", "= 2x(x − 3) − 2(x − 3)", "= 2(x − 1)(x − 3)"] },
      { t: "p", s: "So the zeroes are **1 and 3**." },
      { t: "h", s: "See it with tiles" },
      { t: "p", s: "x^{2} + 7x + 10 = x^{2} + 5x + 2x + 10 = (x + 5)(x + 2). The tiles show why this works." },
      { t: "anim", id: "py-tiles" },
    ],
  },
  {
    id: "py8", category: "Zeroes and coefficients", title: "Sum and Product of Zeroes", heading: "Zeroes and Coefficients of a Quadratic",
    sub: "The zeroes are hidden inside a, b and c.",
    blocks: [
      { t: "p", s: "For p(x) = 2x^{2} − 8x + 6 the zeroes are 1 and 3. Look at their sum and product:" },
      { t: "eq", lines: ["Sum = 1 + 3 = 4 = [−(−8)|2] = ⟦−(Coefficient of x)¦Coefficient of x^{2}⟧", "Product = 1 × 3 = 3 = [6|2] = ⟦Constant term¦Coefficient of x^{2}⟧"] },
      { t: "p", s: "For p(x) = 3x^{2} + 5x − 2 = (3x − 1)(x + 2), the zeroes are [1|3] and −2:" },
      { t: "eq", lines: ["Sum = [1|3] + (−2) = −[5|3]", "Product = [1|3] × (−2) = −[2|3]"] },
      { t: "h", s: "Result 1" },
      { t: "key", title: "If α and β are the zeroes of ax^{2} + bx + c (a ≠ 0)", s: "**α + β = −b ÷ a** and **αβ = c ÷ a**." },
      { t: "h", s: "Proof" },
      { t: "ol", items: ["α and β are zeroes, so (x − α) and (x − β) are factors of p(x).", "Hence ax^{2} + bx + c = k(x − α)(x − β) for some constant k.", "k(x − α)(x − β) = kx^{2} − k(α + β)x + kαβ.", "Comparing the coefficients: a = k, b = −k(α + β), c = kαβ.", "So **α + β = −b ÷ a** and **αβ = c ÷ a**."] },
      { t: "note", title: "Greek letters", s: "α is read alpha, β beta and γ gamma." },
      ex(2, "Find the zeroes of x^{2} + 7x + 10 and verify the relationship between the zeroes and the coefficients.", ["x^{2} + 7x + 10 = (x + 2)(x + 5), so the zeroes are −2 and −5.", "Sum = −2 + (−5) = −7 = [−7|1], which is −b ÷ a.", "Product = (−2)(−5) = 10 = [10|1], which is c ÷ a."], "Zeroes −2 and −5"),
      ex(3, "Find the zeroes of x^{2} − 3 and verify the relationship between the zeroes and the coefficients.", ["x^{2} − 3 = (x − √3)(x + √3)", "Sum = √3 − √3 = 0, and the coefficient of x is 0.", "Product = (√3)(−√3) = −3 = [−3|1], which is c ÷ a."], "Zeroes √3 and −√3"),
      ex(17, "Find the zeroes of 2x^{2} + x − 6 and verify the relations.", ["2x^{2} + 4x − 3x − 6 = (2x − 3)(x + 2)", "Zeroes: [3|2] and −2", "Sum = [3|2] − 2 = −[1|2], which is −b ÷ a.", "Product = [3|2] × (−2) = −3 = [−6|2], which is c ÷ a."], "Zeroes [3|2] and −2"),
    ],
  },
  {
    id: "py9", category: "Building polynomials", title: "Polynomial from Its Zeroes", heading: "A Quadratic from the Sum and Product",
    sub: "Work backwards from the zeroes to the polynomial.",
    blocks: [
      { t: "p", s: "A quadratic polynomial whose zeroes are α and β is k(x − α)(x − β), k ≠ 0. Expanding:" },
      { t: "eq", lines: ["k(x − α)(x − β) = k[x^{2} − (α + β)x + αβ]"] },
      { t: "key", title: "If the sum of zeroes is S and the product is P", s: "**p(x) = k(x^{2} − Sx + P)**" },
      { t: "p", s: "Any non-zero value of k gives a polynomial with the same zeroes. k is usually chosen to remove fractions." },
      ex(4, "Find a quadratic polynomial, the sum and product of whose zeroes are −3 and 2.", ["S = −3 and P = 2", "p(x) = k(x^{2} + 3x + 2)", "Take k = 1."], "x^{2} + 3x + 2"),
      ex(18, "Find a quadratic polynomial with zeroes 3 and −5.", ["S = 3 + (−5) = −2", "P = 3 × (−5) = −15"], "x^{2} + 2x − 15"),
      ex(19, "Find a quadratic polynomial with zeroes 2 + √3 and 2 − √3.", ["S = 4", "P = 4 − 3 = 1"], "x^{2} − 4x + 1"),
    ],
  },
  {
    id: "py10", category: "Reading the parabola", title: "Axis of Symmetry and Vertex", heading: "The Axis and the Turning Point",
    sub: "Where the parabola folds onto itself.",
    blocks: [
      { t: "key", title: "Axis of symmetry", s: "The vertical line **x = −b ÷ 2a**. The parabola is its own mirror image in this line." },
      { t: "anim", id: "py-mirror" },
      { t: "h", s: "Why x = −b ÷ 2a" },
      { t: "p", s: "Let h = −b ÷ 2a, that is, 2ah + b = 0. For any number t:" },
      { t: "eq", lines: ["p(h + t) − p(h − t) = a[(h + t)^{2} − (h − t)^{2}] + b[(h + t) − (h − t)]", "= a(4ht) + b(2t)", "= 2t(2ah + b) = 0"] },
      { t: "p", s: "So p(h + t) = p(h − t): points at equal distances on the two sides of x = h are at the same height." },
      { t: "p", s: "When there are two zeroes α and β, the axis passes through their midpoint: (α + β) ÷ 2 = −b ÷ 2a, which agrees with α + β = −b ÷ a." },
      { t: "key", title: "Vertex", s: "The **turning point** of the parabola. It lies on the axis, at x = −b ÷ 2a. For a > 0 its height is the **least value** of p(x); for a < 0 it is the **greatest value**." },
      { t: "dia", id: "py_symmetry" },
      ex(9, "For p(x) = x^{2} − 6x + 13, find the axis of symmetry, the vertex and the least value of p(x).", ["a = 1, b = −6, so the axis is x = [6|2] = 3.", "p(3) = 9 − 18 + 13 = 4, so the vertex is (3, 4).", "a > 0, so the least value is 4, at x = 3.", "The vertex is above the x-axis and the parabola opens upwards, so p(x) has no zero."], "Axis x = 3, vertex (3, 4), least value 4"),
      ex(38, "Find the greatest value of p(x) = −x^{2} + 4x + 1.", ["The axis is x = [−4|−2] = 2.", "p(2) = −4 + 8 + 1 = 5", "a < 0, so this is the greatest value."], "5"),
      ex(39, "The parabola y = x^{2} + bx + 8 has its axis of symmetry at x = 3. Find b and the zeroes.", ["[−b|2] = 3, so b = −6.", "x^{2} − 6x + 8 = (x − 2)(x − 4)", "The zeroes 2 and 4 are each 1 unit from the axis."], "b = −6, zeroes 2 and 4"),
    ],
  },
  {
    id: "py11", category: "Reading the parabola", title: "Signs of a, b and c", heading: "Reading the Signs from the Graph",
    sub: "Three quick clues: the opening, the y-axis cut and the axis.",
    blocks: [
      { t: "table", head: ["Look at", "What it tells"], rows: [
        ["The opening", "upwards: a > 0; downwards: a < 0"],
        ["The cut on the y-axis", "at x = 0, y = c: above the origin c > 0, below it c < 0"],
        ["The axis x = −b ÷ 2a", "right of the y-axis: a and b have opposite signs; left: same signs; on the y-axis: b = 0"],
      ] },
      { t: "dia", id: "py_signs" },
      ex(10, "The graph of y = ax^{2} + bx + c opens downwards, cuts the y-axis below the origin, and its vertex lies to the left of the y-axis. Find the signs of a, b and c.", ["Opens downwards, so a < 0.", "Cuts the y-axis below the origin, so c < 0.", "Vertex on the left: −b ÷ 2a < 0, so b ÷ 2a > 0. As a < 0, b < 0.", "Check: y = −x^{2} − 2x − 2 opens down, cuts the y-axis at −2 and has axis x = −1."], "a < 0, b < 0, c < 0"),
    ],
  },
  {
    id: "py12", category: "Cubic polynomials", title: "Zeroes and Coefficients of a Cubic", heading: "Three Zeroes, Three Relations",
    sub: "The same idea for degree 3.",
    blocks: [
      { t: "note", title: "For the exam", s: "NCERT marks the cubic verification question as **not from the examination point of view**. It is useful for competitions." },
      { t: "key", title: "If α, β, γ are the zeroes of ax^{3} + bx^{2} + cx + d (a ≠ 0)", s: "**α + β + γ = −b ÷ a**, **αβ + βγ + γα = c ÷ a** and **αβγ = −d ÷ a**." },
      { t: "h", s: "Proof" },
      { t: "ol", items: ["ax^{3} + bx^{2} + cx + d = a(x − α)(x − β)(x − γ)", "= ax^{3} − a(α + β + γ)x^{2} + a(αβ + βγ + γα)x − aαβγ", "Comparing: b = −a(α + β + γ), c = a(αβ + βγ + γα), d = −aαβγ."] },
      { t: "p", s: "**For example:** for p(x) = 2x^{3} − 5x^{2} − 14x + 8 the zeroes are 4, −2 and [1|2]." },
      { t: "eq", lines: ["Sum = 4 + (−2) + [1|2] = [5|2]", "Sum of products two at a time = 4(−2) + (−2)([1|2]) + [1|2](4) = −7", "Product = 4 × (−2) × [1|2] = −4"] },
      { t: "p", s: "A cubic polynomial with zeroes α, β, γ is k[x^{3} − (α + β + γ)x^{2} + (αβ + βγ + γα)x − αβγ], k ≠ 0." },
      ex(5, "Verify that 3, −1, −[1|3] are the zeroes of p(x) = 3x^{3} − 5x^{2} − 11x − 3, and verify the relationship between the zeroes and the coefficients.", ["a = 3, b = −5, c = −11, d = −3", "p(3) = 81 − 45 − 33 − 3 = 0 and p(−1) = −3 − 5 + 11 − 3 = 0", "p(−[1|3]) = −[1|9] − [5|9] + [11|3] − 3 = 0", "Sum = 3 − 1 − [1|3] = [5|3], which is −b ÷ a.", "αβ + βγ + γα = −3 + [1|3] − 1 = −[11|3], which is c ÷ a.", "Product = 3 × (−1) × (−[1|3]) = 1, which is −d ÷ a."], "All three relations hold"),
      ex(24, "Find the sum, the sum of products two at a time, and the product of the zeroes of 2x^{3} − 3x^{2} + 4x − 5.", ["Sum = −b ÷ a = [3|2]", "αβ + βγ + γα = c ÷ a = [4|2] = 2", "Product = −d ÷ a = [5|2]"], "[3|2], 2 and [5|2]"),
      ex(25, "Find a cubic polynomial whose zeroes have sum 2, sum of products two at a time −7 and product −14.", ["k[x^{3} − 2x^{2} + (−7)x − (−14)]", "Take k = 1."], "x^{3} − 2x^{2} − 7x + 14"),
      ex(26, "Find a cubic polynomial whose zeroes are 1, 2 and −3.", ["Sum = 1 + 2 − 3 = 0", "Sum of products two at a time = 2 − 6 − 3 = −7", "Product = −6"], "x^{3} − 7x + 6"),
    ],
  },
];
