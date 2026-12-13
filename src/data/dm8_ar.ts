import type { AssertionReasonQuestion } from "../types-custom";

// Class VIII Maths, We Distribute, Yet Things Multiply: 20 assertion-reason questions for the separate Assertion section (different from
// the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A,
// C = A true and R false, D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const DM8_ASSERTIONS: AssertionReasonQuestion[] = [
  q("5(x + 4) = 5x + 20.", "Multiplication is distributive over addition.", "A", "5 × x + 5 × 4 = 5x + 20."),
  q("(a + b)c = ac + bc.", "(a + b)c = c(a + b) by commutativity.", "A", "By commutativity and then distributivity, (a + b)c = c(a + b) = ca + cb = ac + bc."),
  q("The product 23 × 27 increases by 23 when 27 is increased by 1.", "23 is a prime number.", "B", "Both are true, but the reason is 23(27 + 1) = 23 × 27 + 23."),
  q("(a + 1)(b + 1) = ab + 1.", "(a + 1)(b + 1) = ab + a + b + 1.", "D", "A is false: the terms a and b are missed. R is true."),
  q("(a + m)(b + n) = ab + an + mb + mn.", "Each term of the first bracket is multiplied with each term of the second bracket.", "A", "This is Identity 1, the rule for expanding."),
  q("a^{2} and a are like terms.", "Like terms have exactly the same letter-numbers.", "D", "A is false: a^{2} and a are different letter-numbers. R is true."),
  q("The expression 3a^{2} − 3ab + 3a cannot be simplified further.", "No two of its terms are like terms.", "A", "a^{2}, ab and a are different letter-numbers."),
  q("(a − b)(a + b) = a^{2} − b^{2}.", "(a − b)(a + b) = a^{2} + 2ab − b^{2}.", "C", "A is true. R is false: the middle terms −ab and +ab cancel."),
  q("(a − b)(a^{2} + ab + b^{2}) = a^{3} − b^{3}.", "(a − b)(a + b) = a^{2} − b^{2} is the first of the same pattern.", "A", "The pattern a^{n} − b^{n} continues with the middle terms cancelling in pairs."),
  q("In 3874 × 11, the units digit of the answer is 4.", "dcba × 11 = d (c + d) (b + c) (a + b) a, which ends with the digit a.", "A", "The units digit is copied as it is: 4."),
  q("23478 × 999 = 23478000 − 23478.", "999 = 1000 − 1.", "A", "23478 × (1000 − 1)."),
  q("(a + b)^{2} = a^{2} + b^{2} + 2ab.", "The square of side (a + b) has two squares and two rectangles.", "A", "The two rectangles are each of area ab."),
  q("(5 + 3)^{2} is 64 and 5^{2} + 3^{2} is 34, so (a + b)^{2} is not a^{2} + b^{2}.", "(a + b)^{2} − (a^{2} + b^{2}) = 2ab, which is 30 here.", "A", "64 − 34 = 30 = 2 × 5 × 3."),
  q("(a − b)^{2} = a^{2} − 2ab + b^{2}.", "(a − b)^{2} = (a + (−b))^{2} and Identity 1A gives a^{2} + 2a(−b) + b^{2}.", "A", "Replacing b by −b in Identity 1A."),
  q("(a − b)^{2} = a^{2} − b^{2}.", "(a − b)^{2} = a^{2} − 2ab + b^{2}.", "D", "A is false (for a = 5, b = 3: 4 is not 16). R is true."),
  q("99^{2} = 9801.", "99^{2} = (100 − 1)^{2} = 100^{2} − 2 × 100 × 1 + 1^{2}.", "A", "10000 − 200 + 1 = 9801."),
  q("2(a^{2} + b^{2}) = (a + b)^{2} + (a − b)^{2}.", "(a + b)^{2} = a^{2} + 2ab + b^{2} and (a − b)^{2} = a^{2} − 2ab + b^{2}.", "A", "Adding them cancels the ±2ab terms."),
  q("The expression (6n + 2)^{2} − (4n + 3)^{2} is 5 less than a square number.", "It equals 20n^{2} − 5.", "D", "A is false: 20n^{2} is a square only when n = 0. R is true."),
  q("In a calendar, the products along the two diagonals of a 2 by 2 square are 48 and 55.", "The diagonal products of such a square always differ by 7.", "B", "Both are true, but R does not explain the two values; it explains why their difference is always 7."),
  q("A triangle of 15 coins can be turned upside down in 5 moves.", "The least number of moves for T coins is T divided by 3, rounded down.", "A", "15 divided by 3 is 5."),
];
