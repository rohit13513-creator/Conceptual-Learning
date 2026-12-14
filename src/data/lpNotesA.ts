import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class IX Maths (Ganita Manjari, Part I, Chapter 2), Introduction to Linear Polynomials.
// Topics 1 to 7: algebraic expressions, polynomials in one variable, linear polynomials, input-output process, linear patterns,
// linear growth and decay, linear relationships. Taken from the teacher's notes.
// In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

/** a solved example with the number it has in the teacher's notes */
export const exm = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const LP_A: CTopic[] = [
  {
    id: "lp1", category: "Expressions", title: "Algebraic Expressions", heading: "Terms, Variables, Coefficients and Constants",
    sub: "What an algebraic expression is and its parts; examples 1 to 3.",
    blocks: [
      { t: "ul", items: ["**Algebraic expression:** a combination of numbers, variables and operation symbols, such as 4x + 5y + 3.", "**Term:** each part joined by + or −. In 4x + 5y + 3 the terms are 4x, 5y and 3.", "**Variable:** a letter such as x or y that can take different values.", "**Coefficient:** the number multiplying a variable. 4 is the coefficient of x and 5 is the coefficient of y.", "**Constant term:** the term with no variable. In 4x + 5y + 3 it is 3."] },
      { t: "dia", id: "lp_expr" },
      exm(1, "Raju buys x red boxes (4 pens each) and y blue boxes (5 pencils each), and gets 3 extra pens free. Write the total number of pens and pencils.", ["x red boxes have 4x pens", "y blue boxes have 5y pencils"], "Total = 4x + 5y + 3"),
      exm(2, "A garden is l m long and w m wide. Wire fencing along the length costs ₹100 per m, wooden fencing along the width costs ₹80 per m and seeds cost ₹50 per square metre. Find the total cost.", ["Wire fencing = 2l × 100 = 200l", "Wooden fencing = 2w × 80 = 160w", "Seeds = 50 × l × w = 50lw"], "Total cost = ₹(200l + 160w + 50lw)"),
      exm(3, "A wire of length 20 cm is bent to form rectangles. Write an expression for the area.", ["Length + width = 10 cm, so if the length is x cm, the width is (10 − x) cm", "Area = x(10 − x)"], "Area = 10x − x^{2}"),
      { t: "key", title: "Compare the expressions", s: "200l + 160w + 50lw has the terms 200l, 160w and 50lw, the variables l and w and the coefficients 200, 160 and 50. It has a product term 50lw and no constant term. 4x + 5y + 3 has no product term but has the constant 3. 10x − x^{2} has terms 10x and −x^{2}, one variable and coefficients 10 and −1." },
    ],
  },
  {
    id: "lp2", category: "Polynomials", title: "Polynomials in One Variable", heading: "Degree, Coefficients and Names",
    sub: "Univariate polynomials, their degree and the names cubic, quadratic, linear and constant.",
    blocks: [
      { t: "ul", items: ["**Univariate polynomial:** an algebraic expression in one variable and its whole-number powers. It is also called a one-variable polynomial or simply a polynomial.", "**Degree:** the highest power of the variable in a polynomial."] },
      { t: "p", s: "In 5y^{3} + y^{2} + 2y − 1 the coefficient of y^{3} is 5, of y^{2} is 1 and of y is 2. The constant term is −1 and the degree is 3." },
      { t: "table", head: ["Degree", "Name", "Example"], rows: [["3", "Cubic polynomial", "5y^{3} + y^{2} + 2y − 1"], ["2", "Quadratic polynomial", "x^{2} + 5x + 1"], ["1", "Linear polynomial", "3z + 7"], ["0", "Constant polynomial", "8 = 8x^{0}"]] },
      { t: "dia", id: "lp_poly" },
      { t: "key", title: "Missing powers", s: "A missing power has coefficient 0. In 4z^{3} + 5z^{2} − 11 the coefficient of z is 0. A constant such as −9 is a polynomial of degree 0 because −9 = −9x^{0}." },
    ],
  },
  {
    id: "lp3", category: "Linear", title: "Linear Polynomials", heading: "Degree One: ax + b",
    sub: "Key features of linear polynomials; examples 4 to 6.",
    blocks: [
      { t: "ul", items: ["**Linear polynomial:** a polynomial of degree 1, of the form ax + b with a not zero, such as 2x + 3 or 5 − 4y.", "**Linear pattern:** a sequence of numbers in which the difference between consecutive terms is constant.", "Values at successive whole numbers differ by a constant amount.", "Equating a linear polynomial to a constant gives a linear equation, such as 2x + 10 = 64."] },
      exm(4, "The perimeter of a square of side x is 4x. Find the perimeters for sides 1 cm, 1.5 cm, 2 cm, 2.5 cm and 3 cm.", ["Perimeters: 4, 6, 8, 10 and 12 cm", "When the side increases by 0.5 cm, the perimeter increases by 2 cm each time"], "4, 6, 8, 10 and 12 cm"),
      exm(5, "A chess club charges a joining fee of ₹200 plus ₹50 for every match played. Write the amount for m matches and find the matches played for ₹750.", ["Amounts for 1, 2, 3, 4, 5 matches: 250, 300, 350, 400, 450", "Amount for m matches = ₹(200 + 50m)", "200 + 50m = 750, so 50m = 550"], "m = 11 matches"),
      exm(6, "The sum of two numbers is 64. One number is 10 more than the other. Find the numbers.", ["Let the smaller number be x; the larger is x + 10", "x + (x + 10) = 64, so 2x = 54", "x = 27"], "The numbers are 27 and 37"),
    ],
  },
  {
    id: "lp4", category: "Function", title: "Polynomial as an Input-Output Process", heading: "A Machine That Gives One Output for Each Input",
    sub: "Function, linear and quadratic functions, and the area 10x − x² as a process.",
    blocks: [
      { t: "ul", items: ["**Function:** an input-output process in which each input value of x gives exactly one output value of the expression.", "For 2x + 3: input x = 4 gives output 2 × 4 + 3 = 11. Input x = −6 gives output 2 × (−6) + 3 = −9."] },
      { t: "dia", id: "lp_func" },
      { t: "p", s: "**Kinds of functions met so far:** linear function 2x + 3 (degree 1) and quadratic function 10x − x^{2} (degree 2)." },
      { t: "key", title: "The rectangle area as a process", s: "For the area 10x − x^{2} the input is the length x and the output is the area. At x = 6: 10 × 6 − 6^{2} = 60 − 36 = 24 cm²." },
    ],
  },
  {
    id: "lp5", category: "Patterns", title: "Exploring Linear Patterns", heading: "Each Stage Adds the Same Amount",
    sub: "Growing pattern of tiles, the rule 2n − 1 and examples 7 and 8.",
    blocks: [
      { t: "ul", items: ["**Growing pattern:** a sequence of figures in which each stage is formed by adding a fixed number of pieces to the previous stage."] },
      { t: "dia", id: "lp_tiles" },
      { t: "table", head: ["Stage", "1", "2", "3", "4", "5", "6", "7"], rows: [["Tiles", "1", "3", "5", "7", "9", "11", "13"]] },
      { t: "ul", items: ["Each stage adds 2 tiles to the previous stage.", "Number of tiles = one less than twice the stage number: tiles at stage n = 2n − 1, a linear polynomial.", "The constant difference 2 shows a linear relationship between stage and tiles."] },
      { t: "key", title: "Using the rule 2n − 1", s: "The 15th stage has 2 × 15 − 1 = 29 tiles and the 26th has 51 tiles. 2n − 1 = 21 gives n = 11 and 2n − 1 = 47 gives n = 24." },
      exm(7, "Bela has ₹100 pocket money and spends ₹5 every day. After how many days will ₹40 be left?", ["Amount left on day n = ₹(100 − 5n)", "100 − 5n = 40 gives 5n = 60"], "On the 12th day"),
      exm(8, "An auto-rickshaw fare is ₹25 for the first 2 km, and then increases by ₹15 per km. Find the fare for 10 km.", ["Fare for n km (n at least 2) = 25 + 15(n − 2) = 15n − 5", "Fare for 10 km = 25 + 15 × 8"], "₹145"),
      { t: "note", title: "Linear in n", s: "In each of these examples the nth term is a linear expression in n." },
    ],
  },
  {
    id: "lp6", category: "Growth and decay", title: "Linear Growth and Linear Decay", heading: "Increasing or Decreasing by a Fixed Amount",
    sub: "Examples 9 and 10 and a comparison table.",
    blocks: [
      { t: "ul", items: ["**Linear growth:** a linear pattern in which a quantity increases by a constant amount over equal intervals.", "**Linear decay:** a linear pattern in which a quantity decreases by a constant amount over equal intervals."] },
      { t: "dia", id: "lp_growth" },
      exm(9, "The cost of a journey is C(d) = 100 + 60d rupees for d km. Make a table and describe the change.", ["d = 0, 1, 2, 3, 4, 5 gives C = 100, 160, 220, 280, 340, 400", "Cost rises by 60 per km"], "Linear growth"),
      exm(10, "The height of water in a tank is h(t) = 3 − 0.5t metres after t months. Make a table and describe the change.", ["t = 0, 1, 2, 3, 4 gives h = 3, 2.5, 2, 1.5, 1", "Height falls by 0.5 m each month"], "Linear decay"),
      { t: "table", head: ["", "Linear growth", "Linear decay"], rows: [["Change", "Quantity increases by a fixed amount", "Quantity decreases by a fixed amount"], ["Coefficient of the variable", "Positive", "Negative"], ["Example", "C = 100 + 60d", "h = 3 − 0.5t"]] },
    ],
  },
  {
    id: "lp7", category: "Relationship", title: "Linear Relationships", heading: "y = ax + b from Two Values",
    sub: "Finding a and b when two readings are known; example 11.",
    blocks: [
      { t: "ul", items: ["**Linear relationship:** a relationship between two variables x and y that can be written as y = ax + b.", "For the tile pattern, stage x and tiles y are related by y = 2x − 1."] },
      exm(11, "A telecom bill y (₹) depends on data x (GB) as y = ax + b. The bill is ₹350 for 10 GB and ₹550 for 20 GB. Find a and b.", ["350 = 10a + b and 550 = 20a + b", "From the first, b = 350 − 10a", "550 = 20a + 350 − 10a, so 10a = 200 and a = 20", "b = 350 − 200 = 150"], "y = 20x + 150"),
      { t: "key", title: "What a and b mean", s: "In y = 20x + 150, the number 20 is the cost (₹) for each GB of data used and 150 is the fixed monthly fee (₹), paid even when no data is used." },
      { t: "note", title: "Temperature", s: "If ice melts at 0 °C = 32 °F and water boils at 100 °C = 212 °F, then C = a F + b gives a = [5|9] and b = −[160|9], that is C = [5|9](F − 32)." },
    ],
  },
];
