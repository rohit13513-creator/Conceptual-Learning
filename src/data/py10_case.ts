import type { CompetencyQuestion } from "../types-custom";
import { u } from "./py10Util";

// Class X Maths, Polynomials: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three questions of 1, 1 and 2
// marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question: u(question), marks, answer: u(answer), explanation: explanation ? u(explanation) : undefined });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle: u(caseTitle), caseDescription: u(caseDescription), subQuestions, diagram,
});

export const PY10_COMPETENCY: CompetencyQuestion[] = [
  C("The fountain", "A jet of water in a park follows the path y = −x^2 + 4x, where x and y are in metres. The ground is the x-axis.",
    [q("What shape is the path?", "A parabola opening downwards.", 1), q("At what distance does the water land?", "4 m, since the zeroes are 0 and 4.", 1), q("Find the greatest height of the water.", "The axis is x = 2 and the height there is −4 + 8 = 4 m.", 2)], "py_fountain"),
  C("The bridge arch", "The arch of a small bridge is drawn as the graph of y = 9 − x^2, with x and y in metres.",
    [q("How many zeroes does the polynomial have?", "2", 1), q("How wide is the arch at the ground?", "6 m, from x = −3 to x = 3.", 1), q("Find the sum and product of the zeroes and the height of the arch.", "Sum 0, product −9, height 9 m.", 2)], "py_bridge"),
  C("Reading a graph", "A student is given the graph of a quadratic polynomial and has to find the polynomial.",
    [q("Write the zeroes.", "0 and 4.", 1), q("Write the axis of symmetry.", "x = 2.", 1), q("Find the polynomial.", "k x (x − 4) with p(2) = −4 gives k = 1, so p(x) = x^2 − 4x.", 2)], "py_valley"),
  C("The garden plot", "The area of a rectangular garden is x^2 + 7x + 10 square metres, where x is a positive length.",
    [q("Factorise the area.", "(x + 5)(x + 2)", 1), q("What can the length and breadth be?", "x + 5 and x + 2 metres.", 1), q("If x = 5, find the length, breadth and area.", "10 m, 7 m and 70 square metres.", 2)]),
  C("The number puzzle", "A teacher says: the two zeroes of a quadratic polynomial add to 5 and multiply to 6.",
    [q("Write the polynomial.", "x^2 − 5x + 6", 1), q("Find the zeroes.", "2 and 3.", 1), q("Find the sum of the squares of the zeroes.", "25 − 12 = 13", 2)]),
  C("Ball in the air", "The height of a ball t seconds after it is thrown is h(t) = 20t − 5t^2 metres.",
    [q("What is the degree of h(t)?", "2", 1), q("When does the ball reach the ground again?", "After 4 seconds, since 5t(4 − t) = 0.", 1), q("Find the greatest height reached.", "At t = 2 the height is 40 − 20 = 20 m.", 2)]),
  C("The poster design", "A designer draws the graph of p(x) = x^2 − 2x − 3 on a poster.",
    [q("Where does it cut the y-axis?", "At (0, −3).", 1), q("Find the zeroes.", "3 and −1.", 1), q("Find the vertex and say whether it is the highest or lowest point.", "(1, −4), the lowest point.", 2)], "py_symmetry"),
  C("Profit of a shop", "The profit of a shop, in thousands of rupees, is p(x) = −x^2 + 6x − 5, where x is the number of hundreds of items sold.",
    [q("Find the zeroes of p(x).", "1 and 5.", 1), q("What does a zero mean here?", "No profit and no loss at that sale.", 1), q("For which sale is the profit greatest, and how much is it?", "x = 3, that is 300 items; profit 4 thousand rupees.", 2)]),
  C("Two friends", "Riya says the zeroes of x^2 − 3 are √3 and −√3. Kabir says it has no zero because 3 is not a square.",
    [q("Who is right?", "Riya.", 1), q("Find the sum of the zeroes.", "0", 1), q("Verify the product with the coefficients.", "(√3)(−√3) = −3 = c ÷ a.", 2)]),
  C("The swing of a rope", "A skipping rope forms a curve given by y = x^2 − 4x + 3 near its lowest part.",
    [q("Find the zeroes.", "1 and 3.", 1), q("Write the axis of symmetry.", "x = 2.", 1), q("Find the lowest value of y.", "4 − 8 + 3 = −1", 2)]),
  C("Making new polynomials", "α and β are the zeroes of x^2 − 4x + 3. A class forms new polynomials from them.",
    [q("Find α + β and αβ.", "4 and 3.", 1), q("Write the polynomial with zeroes −α and −β.", "x^2 + 4x + 3", 1), q("Write the polynomial with zeroes α + 3 and β + 3.", "(x − 3)^2 − 4(x − 3) + 3 = x^2 − 10x + 24.", 2)]),
  C("Finding the missing number", "In x^2 − kx + 12 one zero is known to be 3.",
    [q("Which equation gives k?", "p(3) = 0, that is 21 − 3k = 0.", 1), q("Find k.", "7", 1), q("Find the other zero and verify the sum.", "4, and 3 + 4 = 7 = k.", 2)]),
  C("Four hills", "A drawing of a hilly road looks like the graph of a polynomial.",
    [q("How many times does the graph meet the x-axis?", "4", 1), q("How many zeroes does the polynomial have?", "4", 1), q("What is the least possible degree, and why?", "4, because a polynomial of degree n has at most n zeroes.", 2)], "py_qfour"),
  C("The touching curve", "The graph of a quadratic polynomial is shown.",
    [q("How many different zeroes does it have?", "1", 1), q("What is this case called?", "Two equal zeroes.", 1), q("If the zero is 1 and the polynomial is x^2 + bx + c, find b and c.", "(x − 1)^2 = x^2 − 2x + 1, so b = −2 and c = 1.", 2)], "py_qtouch"),
  C("Reciprocal pair", "The zeroes of 4x^2 − 17x + 4 are two numbers which are reciprocals of each other.",
    [q("Find the product of the zeroes.", "1", 1), q("Find the zeroes.", "4 and 1 ÷ 4.", 1), q("Find the sum and verify it with the coefficients.", "4 + 1 ÷ 4 = 17 ÷ 4 = −b ÷ a.", 2)]),
  C("Signs from a sketch", "A sketch shows a parabola opening downwards which cuts the y-axis below the origin and has its vertex left of the y-axis.",
    [q("What is the sign of a?", "Negative.", 1), q("What is the sign of c?", "Negative.", 1), q("Find the sign of b with a reason.", "−b ÷ 2a < 0 with a < 0 gives b < 0.", 2)]),
  C("Ticket sales", "The number of extra visitors on day x of a fair is modelled by v(x) = x^2 − 10x + 21 for days 1 to 10.",
    [q("On which days is v(x) = 0?", "Days 3 and 7.", 1), q("On which day is v(x) the least?", "Day 5.", 1), q("Find that least value and explain its sign.", "25 − 50 + 21 = −4, that is, 4 fewer visitors than usual.", 2)]),
  C("The difference of zeroes", "α and β are the zeroes of x^2 − px + 6 with α − β = 1 and p > 0.",
    [q("Write α + β and αβ.", "p and 6.", 1), q("Which identity links them with α − β?", "(α − β)^2 = (α + β)^2 − 4αβ", 1), q("Find p and the zeroes.", "p = 5 and the zeroes are 3 and 2.", 2)]),
  C("One zero seven times the other", "In 3x^2 − 8x + 2k + 1 one zero is seven times the other.",
    [q("Write the sum of the zeroes from the coefficients.", "8 ÷ 3", 1), q("Find the smaller zero.", "1 ÷ 3", 1), q("Find k.", "7 ÷ 9 = (2k + 1) ÷ 3 gives k = 2 ÷ 3.", 2)]),
  C("Squares of the zeroes", "α and β are the zeroes of x^2 + 5x + 5.",
    [q("Find α + β and αβ.", "−5 and 5.", 1), q("Find α^2 + β^2.", "25 − 10 = 15", 1), q("Find a polynomial with zeroes α^2 and β^2.", "Sum 15 and product 25: x^2 − 15x + 25.", 2)]),
];
