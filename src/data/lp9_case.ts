import type { CompetencyQuestion } from "../types-custom";

// Class IX Maths, Introduction to Linear Polynomials: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks. A fraction is written ⟦top¦bottom⟧.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, marks, answer, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const LP9_COMPETENCY: CompetencyQuestion[] = [
  C("Pens and pencils", "Raju buys x red boxes with 4 pens in each and y blue boxes with 5 pencils in each. The shopkeeper gives him 3 extra pens free.", [
    q("How many pens are there in the red boxes?", "4x pens.", 1),
    q("Write the total number of pens and pencils.", "4x + 5y + 3.", 1),
    q("Name the terms, coefficients and constant term of this expression.", "The terms are 4x, 5y and 3; the coefficients are 4 and 5; the constant term is 3.", 2),
  ], "lp_expr"),
  C("Fencing a garden", "A garden is l metres long and w metres wide. Wire fencing along the length costs ₹100 per metre. Wooden fencing along the width costs ₹80 per metre. Seeds cost ₹50 per square metre.", [
    q("Find the cost of the wire fencing.", "2l × 100 = ₹200l.", 1),
    q("Find the cost of the seeds.", "50 × l × w = ₹50lw.", 1),
    q("Write the total cost and find it for l = 10 and w = 6.", "Total = 200l + 160w + 50lw = 2000 + 960 + 3000 = ₹5960.", 2),
  ]),
  C("A wire bent into a rectangle", "A wire of length 20 cm is bent into a rectangle. Let the length be x cm.", [
    q("What is the width in terms of x?", "(10 − x) cm.", 1),
    q("Write the area as an expression in x.", "x(10 − x) = 10x − x^{2} cm².", 1),
    q("Find the area for x = 6 and say how many variables the expression has.", "At x = 6 the area is 60 − 36 = 24 cm². The expression has one variable, x.", 2),
  ]),
  C("Degrees of polynomials", "Anika writes four expressions: 5y^{3} + y^{2} + 2y − 1, x^{2} + 5x + 1, 3z + 7 and 8.", [
    q("What is the degree of 5y^{3} + y^{2} + 2y − 1?", "3.", 1),
    q("What is the name of the polynomial x^{2} + 5x + 1?", "Quadratic polynomial, because its degree is 2.", 1),
    q("What are the degree and name of 8 and of 3z + 7?", "8 = 8x^{0} has degree 0 and is a constant polynomial; 3z + 7 has degree 1 and is a linear polynomial.", 2),
  ], "lp_poly"),
  C("Reading a polynomial", "Imran studies the polynomial x^{4} − 3x^{3} + 6x^{2} − 2x + 7.", [
    q("What is the coefficient of x^{3}?", "−3.", 1),
    q("What is the constant term?", "7.", 1),
    q("What is its degree, and what is the value of the polynomial at x = 1?", "The degree is 4. At x = 1: 1 − 3 + 6 − 2 + 7 = 9.", 2),
  ]),
  C("A process with 2x + 3", "A teacher draws a machine that takes an input x and gives the output 2x + 3.", [
    q("What is the output for the input 4?", "2 × 4 + 3 = 11.", 1),
    q("What is the output for the input −6?", "2 × (−6) + 3 = −9.", 1),
    q("For which input is the output 0, and what name does such a process have?", "2x + 3 = 0 gives x = −⟦3¦2⟧. It is a linear function, because the polynomial has degree 1.", 2),
  ], "lp_func"),
  C("The chess club", "A chess club charges a joining fee of ₹200 and ₹50 for every match played.", [
    q("What is the amount for 3 matches?", "200 + 150 = ₹350.", 1),
    q("Write the amount for m matches.", "₹(200 + 50m).", 1),
    q("How many matches were played if the amount is ₹750? Show the working.", "200 + 50m = 750 gives 50m = 550, so m = 11 matches.", 2),
  ]),
  C("Two numbers", "The sum of two numbers is 64 and one number is 10 more than the other.", [
    q("If the smaller number is x, what is the larger?", "x + 10.", 1),
    q("Form the equation.", "x + (x + 10) = 64.", 1),
    q("Find the two numbers and check them.", "2x = 54 gives x = 27, so the numbers are 27 and 37; check 27 + 37 = 64 and 37 − 27 = 10.", 2),
  ]),
  C("Ages of a mother and son", "Salil's mother is three times as old as Salil. After 5 years their ages together will be 70 years.", [
    q("If Salil is x years old, what is his mother's age?", "3x years.", 1),
    q("Write the equation for the ages after 5 years.", "(x + 5) + (3x + 5) = 70.", 1),
    q("Find their present ages.", "4x + 10 = 70 gives x = 15, so Salil is 15 years and his mother 45 years old.", 2),
  ]),
  C("The tile pattern", "Tiles are laid in stages: 1, 3, 5, 7, 9 and so on for stages 1, 2, 3, 4, 5.", [
    q("How many tiles are added at each stage?", "2 tiles.", 1),
    q("What is the rule for the number of tiles at stage n?", "2n − 1.", 1),
    q("How many tiles are there at stage 26, and at which stage are there 47 tiles?", "At stage 26 there are 2 × 26 − 1 = 51 tiles. 2n − 1 = 47 gives n = 24, so stage 24.", 2),
  ], "lp_tiles"),
  C("Pocket money", "Bela has ₹100 pocket money and spends ₹5 every day.", [
    q("How much is left after 3 days?", "100 − 15 = ₹85.", 1),
    q("Write the amount left after n days.", "₹(100 − 5n).", 1),
    q("When will ₹40 be left, and when will she have no money?", "100 − 5n = 40 gives n = 12, the 12th day; 100 − 5n = 0 gives n = 20, the 20th day.", 2),
  ]),
  C("An auto-rickshaw fare", "An auto-rickshaw fare is ₹25 for the first 2 km. After that it increases by ₹15 for every extra km.", [
    q("What is the fare for 3 km?", "25 + 15 = ₹40.", 1),
    q("Write the fare rule for n km, where n is at least 2.", "25 + 15(n − 2) = 15n − 5.", 1),
    q("Find the fare for 10 km and the distance for a fare of ₹130.", "15 × 10 − 5 = ₹145. 15n − 5 = 130 gives n = 9 km.", 2),
  ]),
  C("A journey and a tank", "The cost of a journey is C(d) = 100 + 60d rupees for d km. The height of water in a tank is h(t) = 3 − 0.5t metres after t months.", [
    q("What is the cost for 5 km?", "100 + 300 = ₹400.", 1),
    q("Which of the two shows linear growth?", "C(d), because the coefficient 60 is positive.", 1),
    q("What is the height after 5 months, and what does the answer mean?", "h(5) = 3 − 2.5 = 0.5 m; the water has fallen to half a metre, showing linear decay.", 2),
  ], "lp_growth"),
  C("Growth of a plant", "A plant is 1.75 ft tall and grows 0.5 ft every month.", [
    q("What is its height after 2 months?", "1.75 + 1 = 2.75 ft.", 1),
    q("Write h in terms of t.", "h = 1.75 + 0.5t.", 1),
    q("After how many months will the plant be 6.25 ft tall? Say what kind of change it is.", "1.75 + 0.5t = 6.25 gives t = 9 months. It is linear growth because the height rises by 0.5 ft each month.", 2),
  ]),
  C("A phone loses value", "A mobile phone bought for ₹10 000 loses ₹800 of its value every year.", [
    q("What is its value after 1 year?", "₹9200.", 1),
    q("Write the value v after t years.", "v = 10000 − 800t.", 1),
    q("After how many years is the value ₹3600?", "10000 − 800t = 3600 gives 800t = 6400, so t = 8 years.", 2),
  ]),
  C("A telecom bill", "A telecom bill y rupees depends on the data x GB used as y = ax + b. The bill is ₹350 for 10 GB and ₹550 for 20 GB.", [
    q("Write the two equations.", "350 = 10a + b and 550 = 20a + b.", 1),
    q("Find a.", "Subtracting gives 10a = 200, so a = 20.", 1),
    q("Find b, write the rule and say what each number means.", "b = 350 − 200 = 150, so y = 20x + 150. The 20 is the cost per GB and 150 is the fixed monthly fee.", 2),
  ]),
  C("Temperature scales", "Celsius and Fahrenheit are related by C = aF + b. Ice melts at 0 °C = 32 °F and water boils at 100 °C = 212 °F.", [
    q("Write the two equations.", "0 = 32a + b and 100 = 212a + b.", 1),
    q("Find a.", "Subtracting gives 180a = 100, so a = ⟦5¦9⟧.", 1),
    q("Find b and the Celsius value of 77 °F.", "b = −⟦160¦9⟧, so C = ⟦5¦9⟧(F − 32). At F = 77: ⟦5¦9⟧ × 45 = 25 °C.", 2),
  ]),
  C("Plotting y = 2x + 1", "Divya plots y = 2x + 1. She takes x = 0 and x = 3 as two points and then adds more points to check.", [
    q("What are the two points?", "A (0, 1) and B (3, 7).", 1),
    q("What is y when x = 5?", "11.", 1),
    q("Does (7, 15) lie on the line? What shape is the graph?", "Yes, because 2 × 7 + 1 = 15. The graph is a straight line, since the equation is linear.", 2),
  ], "lp_graph1"),
  C("Lines through the origin", "Kabir plots the points (−1, −3), (0, 0), (1, 3), (3, 9) and (4, 12), and then the points (−2, 4), (0, 0), (1, −2), (3, −6).", [
    q("What equation do the first points satisfy?", "y = 3x.", 1),
    q("What equation do the second points satisfy?", "y = −2x.", 1),
    q("State the slope of each line and what each slope says about growth or decay.", "The first slope is 3, a positive slope, showing linear growth. The second slope is −2, a negative slope, showing linear decay.", 2),
  ], "lp_origin"),
  C("Parallel lines", "Three lines are y = 2x − 1, y = 2x + 1 and y = 2x + 5. A fourth line is y = 3x + 1.", [
    q("What is the common slope of the first three lines?", "2.", 1),
    q("Where does y = 2x + 5 cut the y-axis?", "At (0, 5).", 1),
    q("Are the first three lines parallel? Compare them with y = 3x + 1.", "Yes, equal slopes with different y-intercepts make them parallel. The fourth line has slope 3, so it is steeper and not parallel to them.", 2),
  ], "lp_parallel"),
];
