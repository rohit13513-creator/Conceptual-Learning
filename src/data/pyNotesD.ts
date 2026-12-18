import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./pyNotesA";

// Class X Maths, Polynomials: notes part 4 (the teacher's Competition Corner, and the revision page). These go beyond the
// textbook, so they stay out of the question bank.

export const PY_D: CTopic[] = [
  {
    id: "pyc1", category: "Competition Corner", title: "Equations and Their Roots", heading: "Competition Corner: Roots of Equations",
    sub: "How many real roots can an equation have?",
    blocks: [
      { t: "note", title: "Competition Corner", s: "These ideas go a step beyond the textbook. First be sure of the textbook sections." },
      { t: "key", title: "Root of an equation", s: "A **value of x that satisfies p(x) = 0**." },
      { t: "p", s: "The roots of the equation p(x) = 0 are exactly the zeroes of the polynomial p(x)." },
      { t: "key", title: "Fundamental fact", s: "An equation of degree n has **exactly n roots**, when repeated roots are counted again and non-real (complex) roots are included. At most n of them are real." },
      { t: "p", s: "Non-real roots of an equation with real coefficients always come in pairs. So an equation of **odd degree** always has at least one real root, and an equation of **even degree** may have no real root at all." },
      { t: "table", head: ["Degree", "Name", "Total roots", "Real roots possible", "Least real roots"], rows: [["3", "cubic", "3", "1 or 3", "1"], ["4", "biquadratic", "4", "0, 2 or 4", "0"], ["5", "quintic", "5", "1, 3 or 5", "1"], ["6", "sextic", "6", "0, 2, 4 or 6", "0"], ["7", "septic", "7", "1, 3, 5 or 7", "1"]] },
      { t: "p", s: "Here a repeated root is counted as many times as it occurs: x^{3} − x^{2} = 0 has the real roots 0, 0 and 1." },
      { t: "h", s: "The two ends of the graph" },
      { t: "p", s: "For a > 0 the graph of an even degree polynomial goes up at both ends. An odd degree graph goes down on the left and up on the right, so it **must cross the x-axis**." },
      { t: "dia", id: "py_ends" },
    ],
  },
  {
    id: "pyc2", category: "Competition Corner", title: "Cubic and Higher Degree", heading: "Competition Corner: Relations Among the Roots",
    sub: "The pattern of signs continues for every degree.",
    blocks: [
      { t: "p", s: "For ax^{3} + bx^{2} + cx + d = 0 with roots α, β, γ, write Σα = α + β + γ and Σαβ = αβ + βγ + γα." },
      { t: "table", head: ["Expression", "In terms of Σα, Σαβ, αβγ", "How it comes"], rows: [
        ["α^{2} + β^{2} + γ^{2}", "(Σα)^{2} − 2Σαβ", "square of (α + β + γ)"],
        ["1 ÷ α + 1 ÷ β + 1 ÷ γ", "Σαβ ÷ αβγ", "common denominator αβγ"],
        ["1 ÷ αβ + 1 ÷ βγ + 1 ÷ γα", "Σα ÷ αβγ", "common denominator αβγ"],
        ["α^{3} + β^{3} + γ^{3}", "(Σα)^{3} − 3 Σα Σαβ + 3αβγ", "identity for α^{3} + β^{3} + γ^{3} − 3αβγ"],
      ] },
      { t: "ul", items: ["**Roots in A.P.:** take a − d, a, a + d. Then Σα = 3a gives the middle root at once.", "**Roots in G.P.:** take a ÷ r, a, ar. Then αβγ = a^{3} gives the middle root at once.", "**One root known:** if k is a root, (x − k) is a factor. Dividing leaves a quadratic, which gives the other two."] },
      { t: "h", s: "Biquadratic equations" },
      { t: "p", s: "**ax^{4} + bx^{3} + cx^{2} + dx + e = 0** (a ≠ 0), with roots α, β, γ, δ:" },
      { t: "eq", lines: ["Σα = −b ÷ a", "Σαβ (six pairs) = c ÷ a", "Σαβγ (four triples) = −d ÷ a", "αβγδ = e ÷ a"] },
      { t: "dia", id: "py_biquad" },
      { t: "key", title: "Only even powers", s: "ax^{4} + cx^{2} + e = 0 becomes a quadratic in y = x^{2}: ay^{2} + cy + e = 0. Each positive value of y gives two roots x = ±√y." },
      { t: "h", s: "Any degree n" },
      { t: "p", s: "For a_{0}x^{n} + a_{1}x^{n−1} + a_{2}x^{n−2} + ... + a_{n} = 0 the signs alternate −, +, −, + and so on:" },
      { t: "eq", lines: ["Sum of roots = −a_{1} ÷ a_{0}", "Sum of products two at a time = a_{2} ÷ a_{0}", "Sum of products three at a time = −a_{3} ÷ a_{0}", "Product of all roots = (−1)^{n} a_{n} ÷ a_{0}"] },
    ],
  },
  {
    id: "pyc3", category: "Competition Corner", title: "Four Powerful Tools", heading: "Competition Corner: Rational Roots, Signs, Symmetry and Power Sums",
    sub: "Shortcuts that save a lot of trial and error.",
    blocks: [
      { t: "key", title: "Rational root test", s: "If an equation with integer coefficients has a rational root p ÷ q in lowest terms, then **p divides the constant term** and **q divides the leading coefficient**." },
      { t: "p", s: "**Why:** put x = p ÷ q and multiply by q^{n}. Every term except the last has the factor p, so p divides the last term; as p and q have no common factor, p divides the constant term. In the same way q divides the leading coefficient." },
      { t: "key", title: "Descartes' rule of signs", s: "The number of **positive** real roots of p(x) = 0 is at most the number of **sign changes** in its coefficients, and is less than that number by an even number. For negative roots, count the changes in p(−x)." },
      { t: "p", s: "**For example:** p(x) = x^{3} − 3x^{2} + 4 has signs +, −, +: two changes, so 2 or 0 positive roots. p(−x) = −x^{3} − 3x^{2} + 4 has one change, so exactly 1 negative root." },
      { t: "key", title: "Reciprocal equation", s: "An equation whose coefficients **read the same from both ends**. If α is a root, then 1 ÷ α is also a root." },
      { t: "p", s: "For degree 4, divide by x^{2} and put y = x + 1 ÷ x. Since x^{2} + 1 ÷ x^{2} = y^{2} − 2, the equation becomes a quadratic in y." },
      { t: "key", title: "Power sums (Newton's sums)", s: "With S_{k} = α^{k} + β^{k} for the roots of ax^{2} + bx + c = 0: **aS_{k} + bS_{k−1} + cS_{k−2} = 0**. Start from S_{0} = 2 and S_{1} = −b ÷ a." },
    ],
  },
  {
    id: "pyc4", category: "Competition Corner", title: "Competition Examples", heading: "Competition Corner: Solved Problems",
    sub: "Twelve worked problems, each with a check.",
    blocks: [
      ex(47, "If α, β, γ are the roots of x^{3} − 6x^{2} + 11x − 6 = 0, find α^{2} + β^{2} + γ^{2} and 1 ÷ α + 1 ÷ β + 1 ÷ γ.", ["Σα = 6, Σαβ = 11, αβγ = 6", "α^{2} + β^{2} + γ^{2} = 36 − 22 = 14", "1 ÷ α + 1 ÷ β + 1 ÷ γ = [11|6]", "Check: the roots are 1, 2, 3 and 1 + 4 + 9 = 14."], "14 and [11|6]"),
      ex(48, "Solve x^{3} − 7x^{2} + 14x − 8 = 0, given that its roots are in G.P.", ["Take the roots a ÷ r, a, ar.", "Product = a^{3} = 8, so a = 2.", "x^{3} − 7x^{2} + 14x − 8 = (x − 2)(x^{2} − 5x + 4) = (x − 2)(x − 1)(x − 4)"], "1, 2, 4"),
      ex(49, "The roots of x^{3} − 3x^{2} + x + 1 = 0 are in A.P. Find them.", ["Take the roots a − d, a, a + d.", "Sum = 3a = 3, so a = 1.", "Product (1 − d)(1)(1 + d) = −1, so 1 − d^{2} = −1 and d = ±√2."], "1 − √2, 1, 1 + √2"),
      ex(50, "For x^{4} − 10x^{3} + 35x^{2} − 50x + 24 = 0, write all four relations among the roots and check them with the roots 1, 2, 3, 4.", ["Σα = 10, Σαβ = 35, Σαβγ = 50, αβγδ = 24", "1 + 2 + 3 + 4 = 10", "Σαβ = 2 + 3 + 4 + 6 + 8 + 12 = 35", "Σαβγ = 6 + 8 + 12 + 24 = 50"], "All four relations hold"),
      ex(51, "Solve x^{4} − 13x^{2} + 36 = 0.", ["Only even powers, so put y = x^{2}.", "y^{2} − 13y + 36 = 0, so (y − 4)(y − 9) = 0.", "y = 4 or 9"], "x = ±2, ±3"),
      ex(52, "Two roots of x^{4} − 2x^{3} − 4x^{2} + 4x + 4 = 0 are √2 and −√2. Find the other two.", ["(x − √2)(x + √2) = x^{2} − 2 is a factor.", "x^{4} − 2x^{3} − 4x^{2} + 4x + 4 = (x^{2} − 2)(x^{2} − 2x − 2)", "x^{2} − 2x − 2 = 0 gives (x − 1)^{2} = 3."], "1 ± √3"),
      ex(53, "Form the biquadratic equation whose roots are 1, −1, 2 and −2.", ["(x − 1)(x + 1)(x − 2)(x + 2) = 0", "(x^{2} − 1)(x^{2} − 4) = 0"], "x^{4} − 5x^{2} + 4 = 0"),
      ex(54, "Find the sum and the product of the roots of 2x^{5} − 3x^{4} + x^{2} − 7x + 6 = 0, and the least number of real roots it can have.", ["a_{0} = 2, a_{1} = −3, a_{5} = 6", "Sum = −a_{1} ÷ a_{0} = [3|2]", "Product = −a_{5} ÷ a_{0} = −3", "The degree is odd, so the graph must cross the x-axis at least once."], "Sum [3|2], product −3, at least 1 real root"),
      ex(55, "Find all the roots of 2x^{3} − x^{2} − 5x − 2 = 0.", ["Possible rational roots: ±1, ±2, ±[1|2]", "x = 2 gives 16 − 4 − 10 − 2 = 0, so (x − 2) is a factor.", "2x^{3} − x^{2} − 5x − 2 = (x − 2)(2x + 1)(x + 1)"], "2, −[1|2], −1"),
      ex(56, "Using Descartes' rule, find the possible numbers of positive and negative roots of x^{3} − 3x^{2} + 4 = 0, and check by solving.", ["p(x) has signs +, −, +: 2 or 0 positive roots.", "p(−x) has signs −, −, +: 1 negative root.", "Check: x^{3} − 3x^{2} + 4 = (x + 1)(x − 2)^{2}, so the roots are −1, 2, 2."], "2 or 0 positive, exactly 1 negative"),
      ex(57, "Solve x^{4} − 5x^{3} + 8x^{2} − 5x + 1 = 0.", ["The coefficients read the same from both ends.", "Divide by x^{2} and put y = x + 1 ÷ x: (y^{2} − 2) − 5y + 8 = 0.", "y^{2} − 5y + 6 = 0, so y = 2 or 3.", "y = 2 gives x = 1, 1. y = 3 gives x^{2} − 3x + 1 = 0."], "1, 1, (3 ± √5) ÷ 2"),
      ex(58, "If α, β are the roots of x^{2} − x − 1 = 0, find α^{5} + β^{5} without finding α and β.", ["S_{k} = S_{k−1} + S_{k−2}", "S_{0} = 2, S_{1} = 1, S_{2} = 3, S_{3} = 4, S_{4} = 7, S_{5} = 11"], "11"),
    ],
  },
  {
    id: "pyrev", category: "Revision", title: "Mind Map and Formulas", heading: "Revision: The Whole Chapter",
    sub: "The mind map and every formula in one place.",
    blocks: [
      { t: "mindmap" },
      { t: "table", head: ["Item", "Formula or fact"], rows: [
        ["Zero of ax + b", "x = −b ÷ a"], ["Maximum zeroes", "degree n: at most n zeroes"], ["Quadratic: sum and product", "α + β = −b ÷ a, αβ = c ÷ a"], ["Quadratic from zeroes", "k[x^{2} − (α + β)x + αβ]"],
        ["α^{2} + β^{2}", "(α + β)^{2} − 2αβ"], ["(α − β)^{2}", "(α + β)^{2} − 4αβ"], ["α^{3} + β^{3}", "(α + β)^{3} − 3αβ(α + β)"], ["1 ÷ α + 1 ÷ β", "(α + β) ÷ αβ"],
        ["Axis and vertex", "x = −b ÷ 2a; vertex value p(−b ÷ 2a)"], ["Reciprocal zeroes", "cx^{2} + bx + a"], ["Cubic relations", "Σα = −b ÷ a, Σαβ = c ÷ a, αβγ = −d ÷ a"],
        ["Special zeroes", "reciprocals: c = a; equal and opposite: b = 0; one zero 0: c = 0"],
      ] },
    ],
  },
];
