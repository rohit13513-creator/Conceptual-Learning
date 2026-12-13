import type { CompetencyQuestion } from "../types-custom";
import { ex } from "./dm8Util";

// Class VIII Maths, We Distribute, Yet Things Multiply: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks. Expanded answers are written by the algebra helper in dm8Util.ts.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, answer, marks, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const DM8_COMPETENCY: CompetencyQuestion[] = [
  C("Counting packets", "A shopkeeper packs 23 boxes with 27 pencils each. A new order needs one more pencil in every box.", [
    q("How many pencils were packed before the change?", `${23 * 27}.`, 1),
    q("By how many does the total grow when each box gets one more pencil?", "By 23, because 23(27 + 1) = 23 × 27 + 23.", 1),
    q("The shopkeeper then packs 24 boxes with 28 pencils each. By how much does the total grow compared with 23 boxes of 27? Show it with an identity.", `By ${24 * 28 - 23 * 27}: (a + 1)(b + 1) = ab + a + b + 1 gives an increase of 23 + 27 + 1 = 51.`, 2, `Check: ${24 * 28} − ${23 * 27} = 51.`),
  ], "dm_increase"),
  C("Brahmagupta's verse", "Brahmagupta described the rule of multiplication by parts: break the multiplier into parts whose sum equals it, multiply the multiplicand by each part and add.", [
    q("What name did he give to this rule?", "Khaṇḍa-guṇanam, multiplication by parts.", 1),
    q("Which identity is this?", "(a + b)c = ac + bc, the distributive property.", 1),
    q("Use it to find 7 × 105.", `7 × 105 = 7 × (100 + 5) = 700 + 35 = ${7 * 105}.`, 2),
  ], "dm_history"),
  C("The multiplication grid", "In a 10 by 10 multiplication table, a 3 by 3 frame is drawn with pq in the middle.", [
    q("Write the number just above pq.", "(p − 1)q.", 1),
    q("Write the number at the bottom right corner of the frame.", "(p + 1)(q + 1).", 1),
    q("For p = 4 and q = 6, find the corner (p + 1)(q + 1) − pq and explain it.", `5 × 7 − 24 = ${35 - 24}; it is p + q + 1 = 4 + 6 + 1 = 11.`, 2, "The same increase as when both numbers grow by 1."),
  ], "dm_grid"),
  C("Falling product", "Asha has two numbers a = 10 and b = 3. She increases a by 1 and decreases b by 1.", [
    q("What is the new product?", `${11 * 2}.`, 1),
    q("By how much has the product changed?", `It has decreased by ${30 - 22}.`, 1),
    q("Show the change with the formula b − a − 1 and say when a product like this increases.", "b − a − 1 is 3 − 10 − 1, that is −8. The product increases when b is more than a + 1.", 2),
  ]),
  C("Unchanged product", "Ravi increases one number by 2 and decreases the other by 4 and finds that the product stays the same.", [
    q("Write (a + 2)(b − 4) after expanding.", ex("(a+2)(b-4)") + ".", 1),
    q("What rule must the two numbers follow?", "b = 2a + 4.", 1),
    q("Give two pairs (a, b) and check one.", `(1, 6) and (2, 8). Check: 3 × 2 = 6 = 1 × 6 and 4 × 4 = 16 = 2 × 8.`, 2),
  ]),
  C("Expanding with signs", "Nisha expands (3 − x)(x − 6) and (a − 2)(b + 3).", [
    q("Expand (3 − x)(x − 6).", ex("(3-x)(x-6)") + ".", 1),
    q("Expand (a − 2)(b + 3).", ex("(a-2)(b+3)") + ".", 1),
    q("Nisha writes (a − 3)(b − 4) = ab − 12. Explain her mistake and give the correct expansion.", `She missed the middle terms −4a and −3b. Correct: ${ex("(a-3)(b-4)")}.`, 2),
  ]),
  C("Like terms", "Meena simplifies expressions with several terms.", [
    q("Are 6a^{2}b and 6ab^{2} like terms?", "No, the powers of a and b are different.", 1),
    q("Simplify 2a^{3} + 3a^{3} + 6a^{2}b + 6ab^{2}.", ex("2a^3+3a^3+6a^2b+6ab^2") + ".", 1),
    q("Her friend writes 5w^{2} + 6w = 11w^{2}. What is wrong and what is the correct form?", "5w^{2} and 6w are not like terms, so they cannot be added. The expression stays 5w^{2} + 6w.", 2),
  ]),
  C("A pattern of products", "Tara expands (a − b)(a + b) and (a − b)(a^{2} + ab + b^{2}).", [
    q("Write the first result.", ex("(a-b)(a+b)") + ".", 1),
    q("Write the second result.", ex("(a-b)(a^2+ab+b^2)") + ".", 1),
    q("Predict and write (a − b)(a^{4} + a^{3}b + a^{2}b^{2} + ab^{3} + b^{4}).", ex("(a-b)(a^4+a^3b+a^2b^2+ab^3+b^4)") + ". The middle terms cancel in pairs.", 2),
  ], "dm_diffpattern"),
  C("Multiplying by 11", "Teja uses the shortcut dcba × 11 = d (c + d) (b + c) (a + b) a to multiply 3874 by 11.", [
    q("Write the units digit and the next digit with its carry.", "Units 4; then 7 + 4 = 11, write 1, carry 1.", 1),
    q("Complete the product.", `${3874 * 11}.`, 1),
    q("Use the rule to find 495 × 11 and 3279 × 11.", `${495 * 11} and ${3279 * 11}.`, 2),
  ], "dm_times11"),
  C("Shops and 101", "A bookseller sells books at ₹101 each and a stationer at ₹99 each. A trader needs 3874 books of the first kind and 9734 of the second.", [
    q("Write 3874 × 101 using 100 + 1.", `3874 × 100 + 3874 = ${3874 * 101}.`, 1),
    q("Write 9734 × 99 using 100 − 1.", `973400 − 9734 = ${9734 * 99}.`, 1),
    q("Find the total amount, in rupees, for both orders.", `${3874 * 101} + ${9734 * 99} = ${3874 * 101 + 9734 * 99}.`, 2),
  ], "dm_times101"),
  C("The square carpet", "A square carpet has side 65 units. It is cut into a square of side 60, a square of side 5 and two rectangles.", [
    q("What is the area of the square of side 60?", "3600 sq. units.", 1),
    q("What is the area of each rectangle?", "60 × 5 = 300 sq. units.", 1),
    q("Find the area of the whole carpet and name the identity.", `3600 + 300 + 300 + 25 = ${65 * 65}; Identity 1A, (a + b)^{2} = a^{2} + 2ab + b^{2}.`, 2),
  ], "dm_sq65"),
  C("Squares by identities", "Ishan finds squares of numbers near 100.", [
    q("Write 104 as a sum and square it.", `(100 + 4)^{2} = 10000 + 800 + 16 = ${104 * 104}.`, 1),
    q("Find 99^{2}.", `(100 − 1)^{2} = 10000 − 200 + 1 = ${99 * 99}.`, 1),
    q("Find 55^{2} by writing 55 as 60 − 5 and say why 5^{2} is added back.", `3600 − 300 − 300 + 25 = ${55 * 55}. The small square of side 5 is removed twice, so it is added back once.`, 2),
  ], "dm_sq55"),
  C("Expanding squares", "A teacher asks the class to expand squares of binomials.", [
    q("Expand (6x + 5)^{2}.", ex("(6x+5)^2") + ".", 1),
    q("Expand (−2a + 3)^{2}.", ex("(-2a+3)^2") + ".", 1),
    q("Expand (7y − ⟦3¦4⟧z)^{2} and write the middle term.", `${ex("(7y-3/4z)^2")}. The middle term is −⟦21¦2⟧yz.`, 2),
  ]),
  C("Which is greater?", "Kabir compares (a + b)^{2} with a^{2} + b^{2} and (a − b)^{2} with (b − a)^{2}.", [
    q("Find (a + b)^{2} − (a^{2} + b^{2}).", "2ab.", 1),
    q("When is (a + b)^{2} greater than a^{2} + b^{2}?", "When ab is positive.", 1),
    q("Are (a − b)^{2} and (b − a)^{2} equal? Give a numerical check with a = 7, b = 2.", `Yes; (7 − 2)^{2} = 25 and (2 − 7)^{2} = 25.`, 2),
  ]),
  C("Quick products", "Maya uses (a + b)(a − b) = a^{2} − b^{2} to multiply numbers.", [
    q("Write 98 × 102 as a difference of squares.", "100^{2} − 2^{2}.", 1),
    q("Find 98 × 102.", `${98 * 102}.`, 1),
    q("Find 397 × 403 and 9.9 × 10.1.", `${397 * 403} and ${(9.9 * 10.1).toFixed(2)}.`, 2, "(400 − 3)(400 + 3) = 160000 − 9; (10 − 0.1)(10 + 0.1) = 100 − 0.01."),
  ], "dm_id1c"),
  C("Sridharacharya's squares", "Sridharacharya (750 CE) gave the method a^{2} = (a + b)(a − b) + b^{2}.", [
    q("Which identity is it based on?", "Identity 1C, (a + b)(a − b) = a^{2} − b^{2}.", 1),
    q("Find 31^{2}.", `32 × 30 + 1 = ${31 * 31}.`, 1),
    q("Find 197^{2} and explain how b = 3 was chosen.", `200 × 194 + 9 = ${197 * 197}. b = 3 makes 197 + 3 = 200 a round number.`, 2),
  ], "dm_sridhara"),
  C("Patterns of squares", "Aarav notices that 2(2^{2} + 1^{2}) = 3^{2} + 1^{2} and 2(5^{2} + 3^{2}) = 8^{2} + 2^{2}.", [
    q("Write the identity behind it.", "2(a^{2} + b^{2}) = (a + b)^{2} + (a − b)^{2}.", 1),
    q("Check it for a = 6 and b = 5.", `2(36 + 25) = ${122} and 11^{2} + 1^{2} = ${122}.`, 1),
    q("Does it hold for negative numbers? Try a = −3, b = 1.", "Yes: 2(9 + 1) = 20 and (−2)^{2} + (−4)^{2} = 4 + 16 = 20.", 2),
  ], "dm_patterns"),
  C("Circle pattern", "A pattern of circles has (k + 1)^{2} − 1 circles in Step k.", [
    q("How many circles are there in Step 3?", "15.", 1),
    q("Write the number of circles in Step k in the form k^{2} + 2k.", `(k + 1)^{2} − 1 = ${ex("(k+1)^2-1")}.`, 1),
    q("Find the number of circles in Step 10 and Step 15.", `${10 * 10 + 20} and ${15 * 15 + 30}.`, 2),
  ], "dm_circles"),
  C("Tile frame", "A square frame of tiles surrounds an empty square of side n.", [
    q("How many tiles are there in Step 1?", "8.", 1),
    q("Write the number of tiles in Step n by subtracting squares.", `(n + 2)^{2} − n^{2} = ${ex("(n+2)^2-n^2")}.`, 1),
    q("Show another method and find Step 10.", `Four sides of (n + 1) tiles: 4(n + 1) = 4n + 4; Step 10: ${44} tiles.`, 2),
  ], "dm_tiles"),
  C("A tiny park", "A park in Dhauli has two square plots of area g^{2} each. A path w feet wide surrounds them and lies between them.", [
    q("Write the length and breadth of the park.", "Length 2g + 4w and breadth g + 2w.", 1),
    q("Write the area to be tiled.", `(2g + 4w)(g + 2w) − 2g^{2} = ${ex("(2g+4w)(g+2w)-2g^2")}.`, 1),
    q("Find the area to be tiled for g = 10 and w = 2.", `8 × 2 × 12 = ${8 * 2 * 12} sq. ft.`, 2),
  ], "dm_park"),
];
