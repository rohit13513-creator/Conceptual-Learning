import type { AssertionReasonQuestion } from "../types-custom";

// Class IX Maths, Exploring Algebraic Identities: 20 assertion-reason questions for the separate Assertion section
// (different from the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not
// explain A, C = A true and R false, D = A false and R true. A fraction is written ⟦top¦bottom⟧.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const AI9_ASSERTIONS: AssertionReasonQuestion[] = [
  q("x^{2} + 2x + 1 = 0 is an identity.", "It is true when x = −1.", "D", "A is false: it holds only for x = −1. R is true, but one value does not make an identity."),
  q("(a + b)^{2} = a^{2} + 2ab + b^{2} for every pair of numbers a and b.", "The identity is proved using the distributive property.", "A", "a(a + b) + b(a + b) = a^{2} + 2ab + b^{2} with no condition on a and b."),
  q("The value of 51^{2} is 2601.", "51^{2} = 50^{2} + 1^{2}.", "C", "A is true. R is false: 51^{2} = 2500 + 100 + 1, because the middle term 2ab = 100 is missing from R."),
  q("(a + b)^{2} is smaller than a^{2} + b^{2} when a = 3 and b = −2.", "In that case 2ab is negative.", "A", "2ab = −12 < 0, so (a + b)^{2} = 1 is smaller than a^{2} + b^{2} = 13."),
  q("49 is the square of 7.", "The factorisation of x^{2} − 49 is (x + 7)(x − 7).", "B", "Both are true, but the factorisation is a separate fact; it does not explain why 49 is the square of 7."),
  q("x^{2} + 6x + 9 = (x + 3)^{2}.", "6x = 2(x)(3) and 9 = 3^{2}.", "A", "The middle term is twice the product of x and 3."),
  q("x^{2} + 6x + 8 is a perfect square.", "Its first term is a perfect square.", "D", "A is false: 2(x)(√8) is not 6x. R is true, but the last term is not a square."),
  q("The square of 85 is 7225.", "85^{2} = 90 × 80 + 5.", "C", "A is true. R is false because 90 × 80 + 25 = 7225."),
  q("(a − b)^{2} = a^{2} − b^{2}.", "(a − b)^{2} = a^{2} − 2ab + b^{2}.", "D", "A is false because of the term −2ab + b^{2}. R is true."),
  q("(a + b + c)^{2} has six terms when expanded.", "Three of them are the squares of a, b and c and three are twice the products of pairs.", "A", "a^{2}, b^{2}, c^{2}, 2ab, 2bc and 2ca."),
  q("(x + 3)(x + 4) = x^{2} + 12.", "The algebra tiles of (x + 3)(x + 4) are 1 square tile, 7 strips and 12 unit tiles.", "D", "A is false: (x + 3)(x + 4) = x^{2} + 7x + 12. R is true."),
  q("x^{2} + 8x + 15 = (x + 3)(x + 5).", "15 is an odd number.", "B", "Both are true, but the factors come from the sum 8 and the product 15, not from 15 being odd."),
  q("x^{2} − 5x + 6 = (x − 2)(x − 3).", "The numbers 2 and 3 are both prime.", "B", "Both are true. The factors come from the sum −5 and the product 6, not from primality."),
  q("(a − b)^{3} = a^{3} − b^{3}.", "(a − b)^{3} = a^{3} − 3a^{2}b + 3ab^{2} − b^{3}.", "D", "A is false because of the two middle terms. R is true."),
  q("x^{3} − y^{3} = (x − y)(x^{2} − xy + y^{2}).", "x^{3} + y^{3} = (x + y)(x^{2} − xy + y^{2}).", "D", "A is false: x^{3} − y^{3} = (x − y)(x^{2} + xy + y^{2}). R is true but is for the sum."),
  q("The side of a cube of volume 8x^{3} + 12x^{2} + 6x + 1 is 2x + 1.", "(2x + 1)^{3} = 8x^{3} + 12x^{2} + 6x + 1.", "A", "(2x)^{3} + 3(2x)^{2}(1) + 3(2x)(1)^{2} + 1^{3}."),
  q("If a + b + c = 0, then a^{3} + b^{3} + c^{3} = 3abc.", "a^{3} + b^{3} + c^{3} − 3abc = (a + b + c)(a^{2} + b^{2} + c^{2} − ab − bc − ca).", "A", "The first factor is zero."),
  q("n^{3} − n is divisible by 6 for every natural number n.", "n^{3} − n = n(n − 1)(n + 1) is a product of two consecutive numbers.", "C", "A is true. R is false because it is a product of three consecutive numbers."),
  q("⟦x^{2} − 16¦x + 4⟧ = x − 4 for every value of x.", "x^{2} − 16 = (x + 4)(x − 4).", "D", "A is false: the expression is not defined for x = −4, so it equals x − 4 only when x is not −4. R is true."),
  q("(x + y)^{2} − (x − y)^{2} = 4xy.", "(x^{2} + 2xy + y^{2}) − (x^{2} − 2xy + y^{2}) = 4xy.", "A", "The squares cancel and the cross terms add up to 4xy."),
];
