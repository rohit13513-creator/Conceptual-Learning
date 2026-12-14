import type { CompetencyQuestion } from "../types-custom";

// Class IX Maths, Exploring Algebraic Identities: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks. A fraction is written ⟦top¦bottom⟧.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, marks, answer, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const AI9_COMPETENCY: CompetencyQuestion[] = [
  C("Squares in a row", "Meera takes three consecutive square numbers 1, 4 and 9. She adds the smallest and the largest and subtracts twice the middle one. She repeats this with 25, 36 and 49.", [
    q("What does Meera get for 1, 4, 9?", "(1 + 9) − 2 × 4 = 10 − 8 = 2.", 1),
    q("What does she get for 25, 36, 49?", "(25 + 49) − 2 × 36 = 74 − 72 = 2.", 1),
    q("Prove that the result is always 2 for the squares of n − 1, n and n + 1.", "(n − 1)^{2} + (n + 1)^{2} = n^{2} − 2n + 1 + n^{2} + 2n + 1 = 2n^{2} + 2. Subtracting 2n^{2} leaves 2 for every n.", 2),
  ], "ai_squares"),
  C("Squaring in the head", "Arjun finds 43^{2} by writing 43 as 40 + 3. His sister Isha finds 29^{2} by writing 29 as 30 − 1.", [
    q("Which identity does Arjun use?", "(a + b)^{2} = a^{2} + 2ab + b^{2}.", 1),
    q("What is 43^{2}?", "1600 + 240 + 9 = 1849.", 1),
    q("Find 29^{2} and say which identity Isha uses.", "She uses (a − b)^{2} = a^{2} − 2ab + b^{2}, so 29^{2} = 900 − 60 + 1 = 841.", 2),
  ]),
  C("A square tile floor", "A hall has a square floor of side (a + b) metres. The floor is covered with one square of side a, one square of side b and two equal rectangles of sides a and b.", [
    q("What is the area of the whole floor?", "(a + b)^{2} square metres.", 1),
    q("What is the area of each rectangle?", "ab square metres.", 1),
    q("Show that the parts add up to (a + b)^{2}.", "a^{2} + b^{2} + ab + ab = a^{2} + 2ab + b^{2} = (a + b)^{2}.", 2),
  ], "ai_sq1"),
  C("Identity or equation?", "Sana writes two statements: x^{2} − 1 = 24, and (a + b)^{2} = a^{2} + 2ab + b^{2}. Her teacher asks her to test each with the numbers 5 and 3.", [
    q("Is x^{2} − 1 = 24 true for x = 5?", "Yes, 25 − 1 = 24.", 1),
    q("Is x^{2} − 1 = 24 true for x = 3?", "No, 9 − 1 = 8 is not 24.", 1),
    q("Which statement is an identity? Give a reason.", "(a + b)^{2} = a^{2} + 2ab + b^{2}, because it is true for every value of a and b, while x^{2} − 1 = 24 is true only for x = 5 or x = −5.", 2),
  ]),
  C("A path around a garden", "A square garden has side 40 m. A path of width s m is made all around it, outside the garden.", [
    q("What is the side of the outer square?", "(40 + 2s) m.", 1),
    q("What is the area of the garden?", "40 × 40 = 1600 m².", 1),
    q("Find the area of the path.", "(40 + 2s)^{2} − 40^{2} = 1600 + 160s + 4s^{2} − 1600 = 160s + 4s^{2} m².", 2),
  ]),
  C("Perfect squares", "Neha wants to factorise 36x^{2} + 12x + 1 and 50p^{2} + 60pq + 18q^{2}. She remembers that she must first look for a common factor.", [
    q("Does 36x^{2} + 12x + 1 have a common factor?", "No, there is no common factor other than 1.", 1),
    q("Factorise 36x^{2} + 12x + 1.", "(6x + 1)^{2}.", 1),
    q("Factorise 50p^{2} + 60pq + 18q^{2} completely.", "2(25p^{2} + 30pq + 9q^{2}) = 2(5p + 3q)^{2}.", 2),
  ]),
  C("Squares ending in 5", "Ravi notices that 35^{2} = 1225, 65^{2} = 4225 and 85^{2} = 7225. He wants a quick rule.", [
    q("What do all the squares end with?", "25.", 1),
    q("What is 105^{2}?", "110 × 100 + 25 = 11025.", 1),
    q("Use a^{2} = (a + b)(a − b) + b^{2} to find 55^{2} and state the rule.", "55^{2} = 60 × 50 + 25 = 3025. Multiply the number before 5 by its successor and write 25 after it.", 2),
  ], "ai_diff"),
  C("Śrīdharācārya's method", "Śrīdharācārya (750 CE) gave the form a^{2} = (a + b)(a − b) + b^{2} to square numbers quickly. A class uses it to square 55 and 98.", [
    q("What is b when 55 is squared with a rounding to 60?", "b = 5, since 55 + 5 = 60 and 55 − 5 = 50.", 1),
    q("Find 55^{2}.", "60 × 50 + 25 = 3025.", 1),
    q("Find 98^{2} with b = 2.", "98^{2} = (98 + 2)(98 − 2) + 2^{2} = 100 × 96 + 4 = 9604.", 2),
  ], "ai_diff"),
  C("Algebra tiles", "Saira has one x by x square tile, 7 strips of x by 1 and 12 unit squares. She arranges them into a rectangle.", [
    q("What are the sides of the rectangle?", "x + 3 and x + 4.", 1),
    q("What is its area as an expression?", "x^{2} + 7x + 12.", 1),
    q("Why can she not use 2 strips on one side and 5 on the other?", "Then the unit tiles would need a 2 by 5 array of 10 tiles, but she has 12. Only 3 and 4 give 3 × 4 = 12.", 2),
  ], "ai_tiles"),
  C("A rectangular hall", "The area of a rectangular hall is x^{2} + 8x + 15 square metres. A plan shows one x by x square, 8 strips and 15 unit squares.", [
    q("Which two numbers add to 8 and multiply to 15?", "3 and 5.", 1),
    q("Factorise x^{2} + 8x + 15.", "(x + 3)(x + 5).", 1),
    q("If x = 7, find the length and breadth of the hall.", "Length = x + 5 = 12 m and breadth = x + 3 = 10 m.", 2),
  ]),
  C("A new pool", "A rectangular pool has breadth 4 m less than its length and an area of 96 m². Let the length be x metres.", [
    q("Write its breadth in terms of x.", "x − 4 metres.", 1),
    q("Form the equation for the area.", "x(x − 4) = 96, that is x^{2} − 4x − 96 = 0.", 1),
    q("Find the length and breadth.", "(x − 12)(x + 8) = 0 gives x = 12, since a length cannot be −8. Length 12 m and breadth 8 m.", 2),
  ], "ai_pool"),
  C("Cutting a cube", "A solid wooden cube has edge (a + b). It is cut into a smaller cube of edge a, a smaller cube of edge b and six cuboids.", [
    q("What is the volume of the whole cube?", "(a + b)^{3}.", 1),
    q("How many cuboids are of size a by a by b?", "Three.", 1),
    q("Write the expansion of (a + b)^{3} from the pieces.", "a^{3} + 3a^{2}b + 3ab^{2} + b^{3}: one cube a^{3}, three cuboids a^{2}b, three cuboids ab^{2} and one cube b^{3}.", 2),
  ], "ai_cube"),
  C("Cube of edge p + 2q", "A sculptor makes a cube whose volume is p^{3} + 6p^{2}q + 12pq^{2} + 8q^{3} cubic units.", [
    q("Which identity does the volume match?", "(a + b)^{3} = a^{3} + 3a^{2}b + 3ab^{2} + b^{3}.", 1),
    q("What are a and b?", "a = p and b = 2q.", 1),
    q("Find the edge of the cube and its volume when p = 3 and q = 1.", "The edge is p + 2q = 5, so the volume is 5^{3} = 125 cubic units.", 2),
  ]),
  C("Big cubes by identity", "Kabir wants 99^{3} and 101^{3} without multiplying three times. He uses (100 − 1)^{3} and (100 + 1)^{3}.", [
    q("Which expansion does he use for 99^{3}?", "(a − b)^{3} = a^{3} − 3a^{2}b + 3ab^{2} − b^{3}.", 1),
    q("Find 99^{3}.", "1000000 − 30000 + 300 − 1 = 970299.", 1),
    q("Find 101^{3}.", "1000000 + 30000 + 300 + 1 = 1030301.", 2),
  ]),
  C("Sum and difference of cubes", "Tara learns that x^{3} − y^{3} = (x − y)(x^{2} + xy + y^{2}) and x^{3} + y^{3} = (x + y)(x^{2} − xy + y^{2}). She tests them with x = 3 and y = 2.", [
    q("What is 3^{3} − 2^{3}?", "27 − 8 = 19.", 1),
    q("Check it with the first identity.", "(3 − 2)(9 + 6 + 4) = 1 × 19 = 19.", 1),
    q("Check 3^{3} + 2^{3} with the second identity.", "27 + 8 = 35 and (3 + 2)(9 − 6 + 4) = 5 × 7 = 35.", 2),
  ], "ai_cubes2"),
  C("Three numbers with sum zero", "Dev has three numbers −12, 7 and 5. He wants the sum of their cubes without cubing each one.", [
    q("What is the sum of the three numbers?", "−12 + 7 + 5 = 0.", 1),
    q("Which result does he use?", "If x + y + z = 0 then x^{3} + y^{3} + z^{3} = 3xyz.", 1),
    q("Find the sum of the cubes and check it.", "3 × (−12) × 7 × 5 = −1260. Check: −1728 + 343 + 125 = −1260.", 2),
  ]),
  C("Sum and product known", "Priya knows that a + b = 7 and ab = 10. She wants a^{2} + b^{2} and a^{3} + b^{3} without finding a and b.", [
    q("Which expression gives a^{2} + b^{2}?", "(a + b)^{2} − 2ab.", 1),
    q("Find a^{2} + b^{2}.", "49 − 20 = 29.", 1),
    q("Find a^{3} + b^{3} using (a + b)^{3} − 3ab(a + b).", "343 − 3 × 10 × 7 = 343 − 210 = 133.", 2),
  ]),
  C("Reciprocal puzzle", "Aman is told that x + ⟦1¦x⟧ = 4 and asked to find x^{2} + ⟦1¦x^{2}⟧.", [
    q("What must he square?", "x + ⟦1¦x⟧.", 1),
    q("What is (x + ⟦1¦x⟧)^{2}?", "16, and it equals x^{2} + 2 + ⟦1¦x^{2}⟧.", 1),
    q("Find x^{2} + ⟦1¦x^{2}⟧.", "16 − 2 = 14.", 2),
  ]),
  C("Simplifying a ratio", "A designer writes the ratio of two areas as ⟦x^{2} − 7x + 12¦5(x^{2} + x − 20)⟧ and wants its simplest form.", [
    q("Factorise the numerator.", "(x − 3)(x − 4).", 1),
    q("Factorise x^{2} + x − 20.", "(x − 4)(x + 5).", 1),
    q("Simplify the ratio and say for which x it is not defined.", "⟦x − 3¦5(x + 5)⟧ after cancelling x − 4. The original ratio is not defined for x = 4 and x = −5.", 2),
  ]),
  C("A number divisible by 6", "Mira wants to show that n^{3} − n is divisible by 6 for every natural number n. She tests n = 4 and n = 7.", [
    q("What is 4^{3} − 4?", "64 − 4 = 60, which is 6 × 10.", 1),
    q("Factorise n^{3} − n.", "(n − 1)n(n + 1).", 1),
    q("Explain why this is divisible by 6.", "It is a product of three consecutive numbers. One of them is even and one is a multiple of 3, so 2 × 3 = 6 divides the product.", 2),
  ]),
];
