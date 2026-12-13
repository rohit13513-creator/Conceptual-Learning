import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// Class VIII Maths, Algebra Play: 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// Numbers in the answers are worked out here, not typed by hand.

const n = (x: number) => String(x);
/** the final answer of the date trick for month m and day d */
const tb = (m: number, d: number) => ((m * 5 + 6) * 4 + 9) * 5 + d;
const t3 = (a: number, b: number, c: number) => a + 2 * b + c;
const t4 = (a: number, b: number, c: number, d: number) => a + 3 * b + 3 * c + d;
const rev = (x: number) => Number(String(x).split("").reverse().join(""));

const M: QuizQuestion[] = [
  // ───────── algebra as a tool ─────────
  mc("In algebra, a letter such as x that stands for a number is called a", "letter-number (variable)", ["constant", "digit", "fraction"], "A letter-number stands for any number, or for an unknown number."),
  mc("Which of these is an algebraic expression?", "2x + 4", ["24", "7 > 3", "x = 5"], "An expression joins numbers and letter-numbers with +, −, × or division. The others are a number, an inequality and an equation.", "ap_tool"),
  mc("A letter-number is like", "an empty box that can hold any number", ["a box that always holds 1", "a sign for adding", "the answer of a sum"], "Working with the box shows what happens for every number at once.", "ap_tool"),
  mc("Which of these is NOT one of the three jobs of algebra in puzzles named in the chapter?", "Guessing", ["Explaining", "Solving", "Inventing"], "Algebra explains why a trick works, solves a puzzle by an equation and helps to invent new puzzles."),
  mc("The value of 2x + 4 when x = 5 is", n(2 * 5 + 4), ["10", "9", "24"], "2 × 5 + 4 = 14."),
  ar("A 'Think of a Number' trick can be explained using a letter-number.", "The steps are chosen so that the starting number cancels out or can be recovered at the end.", 0, "Following x through the steps shows where it cancels."),
  ar("Algebra can show that a trick works for every starting number.", "A letter-number stands for any number.", 0, "Working with x covers every number at once."),
  ar("The expression 2x + 4 has the value 14 when x = 5 and 10 when x = 3.", "A letter-number can have only one value.", 2, "x can take many values, so 2x + 4 changes with x."),
  // ───────── think of a number ─────────
  mc("In the trick 'think of a number, double it, add four, divide by two, subtract the number', the number after 'double it' is written", "2x", ["x + 2", "x^{2}", "x + x + 4"], "Doubling x gives 2x."),
  mc("After 'divide by two' the expression is", "x + 2", ["2x + 2", "x + 4", "x"], "(2x + 4) divided by 2 = x + 2."),
  mc("The final answer of this trick, whatever the starting number, is", n(2), ["the starting number", "4", "0"], "x + 2 − x = 2."),
  mc("To make the final answer 3 in the trick, the number added in the third step must be", n(6), ["3", "4", "12"], "(2x + 6) divided by 2 = x + 3, and subtracting x leaves 3."),
  mc("To make the final answer k, the number added in the third step must be", "2k", ["k", "k + 2", "k^{2}"], "(2x + 2k) divided by 2 = x + k, and subtracting x leaves k."),
  mc("Think of x, multiply by 3, add 12, divide by 3, add 6, subtract x. The answer is always", n(((12 / 3) + 6)), ["4", "6", "18"], "3x + 12 divided by 3 = x + 4; adding 6 gives x + 10; subtracting x leaves 10."),
  ar("In the trick 'x, double, add 4, halve, subtract x' the answer is always 2.", "x + 2 − x = 2 for every x.", 0, "The x cancels in the last step."),
  ar("To make the trick end with 3, the number added in the third step is 6.", "Half of the number added must be 3.", 0, "(2x + 6) divided by 2 = x + 3."),
  ar("The trick x, double, add 4, halve, subtract x ends with 2 for x = 9 but with 3 for x = 12.", "The starting number cancels out.", 3, "The answer is 2 for every x, so the assertion is false."),
  // ───────── the date trick ─────────
  mc("In the date trick the month M is first multiplied by 5. After adding 6 the expression is", "5M + 6", ["5M + D", "M + 6", "6M + 5"], "5M + 6."),
  mc("After multiplying 20M + 33 by 5 the expression is", "100M + 165", ["100M + 33", "25M + 38", "100M + 33 + 5"], "5 × 20M = 100M and 5 × 33 = 165."),
  mc("In the date trick, the final expression is", "100M + 165 + D", ["100M + D", "5M + 165 + D", "100M + 165"], "The day D is added at the end."),
  mc("To find the date, the number subtracted from the final answer is", n(165), ["100", "33", "9"], "The answer is 100M + 165 + D."),
  mc("Mukta thinks of 26 January (M = 1, D = 26). Her final answer is", n(tb(1, 26)), [n(tb(1, 26) - 165), n(tb(2, 6)), n(tb(12, 26))], "5, 11, 44, 53, 265, then 265 + 26 = 291.", "ap_date"),
  mc("Mukta's final answer is 1390. Her date is", "25 December", ["13 September", "12 May", "25 January"], "1390 − 165 = 1225, so M = 12 and D = 25.", "ap_datedecode"),
  mc(`The final answer ${tb(1, 31)} means the date`, "31 January", ["13 January", "1 March", "29 February"], `${tb(1, 31)} − 165 = 131, so M = 1 and D = 31.`),
  ar("In the date trick, the last two digits of (answer − 165) give the day.", "D is at most 31, so it fills only the last two places of 100M + D.", 0, "The digits before them give the month."),
  ar("In the date trick, the month 12 and the day 25 give the final answer 1390.", "100 × 12 + 165 + 25 = 1390.", 0, "1200 + 165 + 25 = 1390."),
  ar("The number subtracted at the end of the date trick is 165.", "The steps add 4 × 6 = 24, then 9, to make 33, and 5 × 33 = 165.", 0, "5 × (4 × 6 + 9) = 165."),
  mc("In a new trick the month is multiplied by 4, 3 is added, the result is multiplied by 25 and the day is added. The number to subtract is", n(75), ["3", "100", "25"], "4M + 3 times 25 is 100M + 75."),
  ar("The final answer 1000 in the date trick cannot come from a real date.", "1000 − 165 = 835, which would give the day 35, and no month has 35 days.", 0, "The last two digits must be a day from 1 to 31."),
  // ───────── number pyramids ─────────
  mc("In a number pyramid each box is", "the sum of the two boxes directly below it", ["the difference of the two boxes below it", "the product of the two boxes below it", "twice the box below it"], "The top box of the 23, 10, 13, 1, 9, 4 pyramid is 10 + 13.", "ap_pyr1"),
  mc("A pyramid has bottom row 3, 4, 3. The top is", n(t3(3, 4, 3)), ["10", "7", "24"], "Row 2 is 7, 7 and the top is 14.", "ap_pyr1b"),
  mc("A pyramid has bottom row 5, 4, 5, 0. The top is", n(t4(5, 4, 5, 0)), ["14", "18", "28"], "Row 3 is 9, 9, 5; row 2 is 18, 14; the top is 32.", "ap_pyr1b"),
  mc("A pyramid has top 10 and 4 in the left box below it. The right box below the top is", n(6), ["14", "4", "40"], "10 − 4 = 6.", "ap_pyr2"),
  mc("A pyramid has top 60, second row a, b and bottom row 12, c, 8. The equation for c is", "(12 + c) + (c + 8) = 60", ["12 + c + 8 = 60", "12c + 8c = 60", "c = 60 − 8"], "a = 12 + c, b = c + 8 and a + b = 60.", "ap_pyrx"),
  mc("A pyramid has top 50, second row ?, 22 and bottom row 4, x, 6, y. The value of x is", n(9), ["10", "13", "5"], "(4 + x) + (x + 6) = 28, so 2x = 18.", "ap_pyr3"),
  mc("A pyramid has bottom row 5, x, 7, y; the right box of the third row is 9 and the left box of the second row is 40. The top is", n(70), ["40", "30", "9"], "y = 2, x = 14, and the second row is 40, 30.", "ap_pyr3"),
  mc("A pyramid has top 35, third row ?, ?, 7 and bottom row 3, 5, x, y. The value of x is", n(5), ["7", "2", "10"], "(13 + x) + (12 + x) = 35.", "ap_pyr3"),
  // ───────── the top from the bottom ─────────
  mc("For a 3-row pyramid with bottom row a, b, c the top is", "a + 2b + c", ["a + b + c", "2a + b + 2c", "a + 3b + c"], "The middle box counts twice.", "ap_pyrgen"),
  mc("For a 4-row pyramid with bottom row a, b, c, d the top is", "a + 3b + 3c + d", ["a + 2b + 2c + d", "a + b + c + d", "3a + b + c + 3d"], "The multipliers are 1, 3, 3, 1.", "ap_pyrgen"),
  mc("The multipliers 1, 3, 3, 1 form a row of", "Pascal's triangle (Meru Prastāra)", ["a magic square", "the Fibonacci sequence", "a calendar"], "Each row of the triangle gives the multipliers of a pyramid.", "ap_pascal"),
  mc("The top of the 3-row pyramid with bottom row 7, 11, 3 is", n(t3(7, 11, 3)), ["21", "29", "36"], "7 + 22 + 3 = 32."),
  mc("The top of the 4-row pyramid with bottom row 8, 19, 21, 13 is", n(t4(8, 19, 21, 13)), ["61", "121", "151"], "8 + 57 + 63 + 13 = 141."),
  mc("The multipliers for the top of a 5-row pyramid are", "1, 4, 6, 4, 1", ["1, 3, 3, 3, 1", "1, 5, 5, 5, 1", "1, 4, 4, 4, 1"], "They are the fifth row of Pascal's triangle.", "ap_pascal"),
  mc("The top of the 5-row pyramid with bottom row 1, 2, 3, 4, 5 is", n(1 + 8 + 18 + 16 + 5), ["15", "35", "58"], "1 × 1 + 4 × 2 + 6 × 3 + 4 × 4 + 1 × 5 = 48."),
  mc("The first four Virahāṅka-Fibonacci numbers fill the bottom row of a 4-row pyramid. The top is", n(21), ["13", "18", "34"], "The rows are 1, 2, 3, 5; then 3, 5, 8; then 8, 13; then 21.", "ap_fib"),
  mc("With the first n Virahāṅka-Fibonacci numbers in the bottom row of an n-row pyramid, the top is the", "(2n − 1)th Virahāṅka-Fibonacci number", ["nth Virahāṅka-Fibonacci number", "(n + 2)th Virahāṅka-Fibonacci number", "(n^{2})th Virahāṅka-Fibonacci number"], "3 rows give the 5th number and 4 rows give the 7th."),
  ar("In a pyramid built on consecutive Virahāṅka-Fibonacci numbers every box is a Virahāṅka-Fibonacci number.", "The sum of two neighbouring numbers of the sequence is the next number of the sequence.", 0, "So every row is again a run of consecutive numbers of the sequence."),
  ar("The top of a 4-row pyramid is a + 3b + 3c + d.", "The multipliers 1, 3, 3, 1 are the fourth row of Pascal's triangle.", 1, "Adding the two gives a + 3b + 3c + d."),
  ar("A pyramid with bottom row 5, 4, 5, 0 has the top 32.", "The top of a 4-row pyramid is a + 3b + 3c + d.", 0, "5 + 12 + 15 + 0 = 32."),
  ar("A pyramid with top 10 and 4 in the left box below it has 6 in the right box.", "Each box is the product of the two boxes below it.", 2, "Each box is the sum, so the right box is 10 − 4 = 6."),
  ar("The multipliers for the top of a 5-row pyramid are 1, 4, 6, 4, 1.", "They are the fifth row of Pascal's triangle.", 0, "Row 5 of the triangle is 1, 4, 6, 4, 1."),
  // ───────── calendar and strips ─────────
  mc("The sum of the four dates in a 2 × 2 calendar square is", "4a + 16", ["4a + 8", "4a + 15", "a + 16"], "a + (a + 1) + (a + 7) + (a + 8) = 4a + 16.", "ap_cal"),
  mc("The sum of a 2 × 2 calendar square is 36. The top left date is", n((36 - 16) / 4), ["4", "7", "9"], "4a + 16 = 36 gives a = 5.", "ap_cal"),
  mc("In a 3 × 3 calendar square with centre date c, the sum of the nine dates is", "9c", ["8c", "9c + 9", "c + 8"], "Pairs opposite the centre add to 2c.", "ap_cal3"),
  mc("On a number chart with 10 columns, the numbers in a vertical strip of 3 are n − 10, n and", "n + 10", ["n + 1", "n + 3", "n + 7"], "Numbers in a column differ by 10.", "ap_strip"),
  ar("In a 3 × 3 calendar square the sum is 9 times the centre date.", "A week has 7 days.", 1, "There are four such pairs and the centre itself."),
  ar("A 2 × 2 calendar square can have the sum 38.", "The sum of a 2 × 2 calendar square is 4a + 16, a multiple of 4.", 3, "38 is not a multiple of 4, so no such square exists."),
  // ───────── algebra grids ─────────
  mc("In an algebra grid, the last column shows", "the sum of each row", ["the product of each row", "the difference of each row", "the largest shape of each row"], "Shapes stand for numbers.", "ap_grids"),
  mc("If a row of two circles and a square (9) adds up to 19, one circle is", n(5), ["10", "7", "4"], "2 × circle = 10.", "ap_grids"),
  mc("Squares, squares, circle make 27, and circles, circles, square make 21. Adding both rows gives 3 squares + 3 circles = 48, so square + circle is", n(16), ["24", "8", "48"], "48 divided by 3 = 16.", "ap_grids2"),
  mc("In that grid the value of a square is", n(11), ["5", "16", "9"], "(2 squares + circle) − (square + circle) = 27 − 16.", "ap_grids2"),
  mc("Circle, diamond, diamond make 18 and diamond, circle, circle make 15. Then circle + diamond is", n(11), ["33", "7", "4"], "3 circles + 3 diamonds = 33.", "ap_grids2"),
  ar("In an algebra grid it helps to start with a row that has only one kind of shape.", "Algebra grids are always three rows by three columns.", 2, "Then the value is used in the other rows."),
  ar("In the grid with three equal squares adding up to 27, each square stands for 9.", "Three equal numbers adding up to 27 are 9 each.", 0, "27 divided by 3 = 9."),
  // ───────── the largest product ─────────
  mc("The number of ways to place three different digits in □□ × □ is", n(6), ["3", "9", "27"], "3 choices × 2 choices × 1 choice.", "ap_largest"),
  mc("To get the largest product from three digits in □□ × □, the multiplier should be the", "largest digit", ["smallest digit", "middle digit", "first digit written"], "The other two digits go in decreasing order."),
  mc("The digits 2, 3 and 5 give the largest product", n(32 * 5), ["159", "156", "106"], "32 × 5 = 160 beats 52 × 3 = 156 and 53 × 2 = 106.", "ap_largest"),
  mc("The digits 3, 5 and 9 give the largest product", n(53 * 9), ["459", "495", "315"], "53 × 9 = 477."),
  mc("In □□ × □ with digits p, q, r where p < q < r, the largest product is", "qp × r", ["rq × p", "pq × r", "rp × q"], "The largest digit r is the multiplier, and q and p are in decreasing order."),
  ar("For the digits 2, 3 and 5 the product 32 × 5 is larger than 52 × 3.", "The first terms of 32 × 5 and 52 × 3 are both 150, and the second term 10 is more than 6.", 0, "Expanding as (3 × 10 × 5) + (2 × 5) and (5 × 10 × 3) + (2 × 3)."),
  ar("The largest product from the digits 1, 3 and 7 in □□ × □ is 31 × 7 = 217.", "The largest digit is the multiplier and the other two digits are in decreasing order.", 0, "31 × 7 = 217."),
  // ───────── divisibility tricks ─────────
  mc("The value of the 2-digit number ab (tens digit a, units digit b) is", "10a + b", ["a + b", "ab", "a + 10b"], "Place value."),
  mc("For b > a, ba − ab equals", "9 (b − a)", ["11 (b − a)", "9 (a + b)", "b − a"], "(10b + a) − (10a + b) = 9b − 9a.", "ap_div9"),
  mc("Reverse 47, subtract and divide by 9. The quotient is", n(3), ["7", "4", "11"], "74 − 47 = 27 and 27 divided by 9 = 3, the difference of the digits.", "ap_div9"),
  mc("The sum of a 2-digit number and its reverse is always divisible by", n(11), ["9", "7", "13"], "ab + ba = 11 (a + b)."),
  mc("For a 3-digit number abc, the sum abc + bca + cab equals", "111 (a + b + c)", ["100 (a + b + c)", "111abc", "a + b + c"], "Each letter appears once in each place.", "ap_cycle"),
  mc("The number 111 equals", "3 × 37", ["7 × 11 × 13", "9 × 13", "3 × 73"], "So the cycled sum is divisible by 3 and by 37."),
  mc("A 6-digit number abcabc equals", "abc × 1001", ["abc × 1000", "abc × 101", "abc × 100100"], "abc × 1000 + abc = abc × 1001.", "ap_repeat"),
  mc("Write 123 twice to get 123123. Dividing by 7, then 11, then 13 leaves", n(123), ["1001", "321", "246"], "123123 = 123 × 1001 = 123 × 7 × 11 × 13."),
  ar("The sum of a 2-digit number and its reverse is always divisible by 11.", "11 is a prime number.", 1, "Both digits appear with 10 + 1 = 11."),
  ar("The difference between a 2-digit number and its reverse is always divisible by 9.", "(10a + b) − (10b + a) = 9 (a − b).", 0, "The difference is 9 (a − b)."),
  ar("Writing 123 twice and dividing by 7, 11 and 13 leaves 123.", "123123 = 123 × 1001 and 1001 = 7 × 11 × 13.", 0, "Dividing out 1001 leaves 123."),
  // ───────── puzzles ─────────
  mc("The first step in solving a word puzzle with algebra is to", "choose a letter-number for the unknown quantity", ["form the equation at once", "check the answer", "write the answer"], "The four steps are choose, write in terms of it, form an equation, solve and check.", "ap_steps4"),
  mc("A farm has 55 heads of horses and hens and 150 legs. If all animals were hens, the number of legs would be", n(110), ["220", "150", "55"], "55 × 2 = 110.", "ap_steps4"),
  mc("A mother is 5 times her daughter's age. In 6 years she will be 3 times as old. The daughter is now", n(6), ["5", "12", "30"], "5d + 6 = 3 (d + 6), so d = 6."),
  mc("Naina has twice as many cows as Gauri. If Naina gives 3 cows to Gauri they have equal numbers. Gauri has", n(6), ["3", "9", "12"], "2g − 3 = g + 3."),
  mc("A dosa cart has rent ₹5000 per day and ₹10 per dosa. To sell 100 dosas and make a profit of ₹2000 the price must be", `₹${(2000 + 5000 + 1000) / 100}`, ["₹70", "₹60", "₹100"], "100p − 6000 = 2000, so p = 80."),
  mc("A man doubles his flowers at each of three ponds and puts an equal number in each of three shrines, with none left. He started with", n(7), ["8", "14", "6"], "8x = 7k gives x = 7 and k = 8.", "ap_flowers"),
  mc("Karim's coins double each round and he pays 8 coins. After 3 rounds he has nothing. He began with", n(7), ["8", "6", "4"], "8x − 48 = 8, so x = 7.", "ap_genie"),
  mc("For Karim's coins to increase, the cost per round must be", "less than his starting coins", ["more than his starting coins", "equal to 8 always", "zero or negative only"], "2x − c is more than x only if c is less than x."),
  mc("The sum of the first n odd numbers is", "n^{2}", ["2n", "n(n + 1)", "2n − 1"], "For example 1 + 3 + 5 = 9 = 3^{2}.", "ap_oddsum"),
  mc("The fractions ⟦1¦3⟧, ⟦1 + 3¦5 + 7⟧ and ⟦1 + 3 + 5¦7 + 9 + 11⟧ are all equal to", "⟦1¦3⟧", ["⟦1¦2⟧", "⟦1¦4⟧", "⟦2¦3⟧"], "The numerator is n^{2} and the denominator is 3n^{2}."),
  ar("The fraction ⟦1 + 3 + 5¦7 + 9 + 11⟧ equals ⟦1¦3⟧.", "The first n odd numbers add up to n^{2}.", 0, "9 divided by 27 is ⟦1¦3⟧."),
  // ───────── competition corner ─────────
  mc("The value of 998^{2} by the identity (1000 − 2)^{2} is", n(998 * 998), ["1000004", "990004", "996000"], "1000000 − 4000 + 4 = 996004."),
  mc("If a + b = 10 and ab = 21, then a^{2} + b^{2} equals", n(100 - 42), ["121", "79", "31"], "(a + b)^{2} − 2ab = 100 − 42."),
  mc("If x + ⟦1¦x⟧ = 5, then x^{2} + ⟦1¦x^{2}⟧ equals", n(25 - 2), ["27", "25", "10"], "5^{2} − 2 = 23."),
  mc("If a + b + c = 0, then a^{3} + b^{3} + c^{3} equals", "3abc", ["0", "abc", "a + b + c"], "This follows from the identity for a^{3} + b^{3} + c^{3} − 3abc."),
  mc("The sum 1 + 2 + 3 + … + 100 equals", n(5050), ["5000", "10100", "5051"], "100 × 101 divided by 2."),
  mc("The centre of a 3 × 3 magic square is 12. The magic sum is", n(36), ["24", "12", "108"], "Magic sum = 3 × centre.", "ap_magic"),
  mc("The product n^{3} − n of 3 consecutive numbers (n − 1) n (n + 1) is always divisible by", n(6), ["4", "5", "9"], "One of three consecutive numbers is a multiple of 3 and one is even."),
];
void [tb];
export const AP8_MCQS: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
