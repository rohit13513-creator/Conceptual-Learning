import type { ShortQuestion } from "../types-custom";

// Class VIII Maths, Algebra Play: 40 two-mark questions and 20 three-mark questions, easiest first.
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question, answer, keyPoints, diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question, answer, keyPoints, diagram });

const MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** the final answer of the date trick */
const tb = (m: number, d: number) => ((m * 5 + 6) * 4 + 9) * 5 + d;
const t3 = (x: number, y: number, z: number) => x + 2 * y + z;
const t4 = (x: number, y: number, z: number, w: number) => x + 3 * y + 3 * z + w;
const rev = (x: number) => Number(String(x).split("").reverse().join(""));
/** reading a date from the final answer of the date trick */
const DATE = (m: number, d: number) =>
  v(`In the date trick, Mukta's final answer is ${tb(m, d)}. Find the date she thought of.`, `${tb(m, d)} − 165 = ${100 * m + d}. The last two digits give the day D = ${d} and the rest gives the month M = ${m}: ${d} ${MN[m - 1]}.`, [`Subtract 165 to get ${100 * m + d}: 1 mark`, `Day ${d}, month ${m}, that is ${d} ${MN[m - 1]}: 1 mark`], "ap_datedecode");
/** the final answer of the date trick for a given date */
const FWD = (m: number, d: number) =>
  v(`Find the final answer of the date trick for ${d} ${MN[m - 1]}.`, `M = ${m}, D = ${d}. The answer is 100M + 165 + D = ${100 * m} + 165 + ${d} = ${tb(m, d)}.`, [`Expression 100M + 165 + D: 1 mark`, `Answer ${tb(m, d)}: 1 mark`], "ap_date");
/** a 2 x 2 calendar sum */
const CAL = (sum: number) => {
  const x = (sum - 16) / 4;
  return v(`The sum of a 2 × 2 grid on a calendar is ${sum}. Find the four dates.`, `4a + 16 = ${sum}, so 4a = ${sum - 16} and a = ${x}. The dates are ${x}, ${x + 1}, ${x + 7} and ${x + 8}.`, [`4a + 16 = ${sum} gives a = ${x}: 1 mark`, `Dates ${x}, ${x + 1}, ${x + 7}, ${x + 8}: 1 mark`], "ap_cal");
};
/** the largest product of three digits, largest digit as the multiplier */
const LP = (p: number, q: number, r: number) => {
  const [x, y, z] = [p, q, r].sort((m, n) => m - n);
  return v(`Fill the digits ${p}, ${q} and ${r} in □□ × □ to get the largest product.`, `The largest digit ${z} is the multiplier and the other two digits are in decreasing order: ${y}${x} × ${z} = ${(10 * y + x) * z}.`, [`Largest digit ${z} as multiplier: 1 mark`, `${y}${x} × ${z} = ${(10 * y + x) * z}: 1 mark`]);
};

export const AP8_VERY_SHORT: ShortQuestion[] = [
  v("What is a letter-number? Give an example.", "A letter that stands for any number or for an unknown number, such as x in the expression 2x + 4.", ["Letter standing for a number: 1 mark", "Example such as x: 1 mark"], "ap_tool"),
  v("Write 'double a number and add four' as an algebraic expression.", "Let the number be x. Doubling gives 2x and adding four gives 2x + 4.", ["Number as x, double 2x: 1 mark", "Add four: 2x + 4: 1 mark"]),
  v("Name the three jobs of algebra in puzzles.", "Explaining why a trick works, solving a puzzle by forming an equation, and inventing new tricks and puzzles.", ["Explaining and solving: 1 mark", "Inventing: 1 mark"], "ap_tool"),
  v("Show that the trick 'x, double, add 4, divide by 2, subtract x' always gives 2.", "x becomes 2x, then 2x + 4, then x + 2, and x + 2 − x = 2. The x cancels out.", ["Steps 2x, 2x + 4, x + 2: 1 mark", "x + 2 − x = 2: 1 mark"], "ap_trick"),
  v("In the trick of the previous question, what must be added in step 3 to make the answer 7?", "To make the answer k, add 2k. For 7, add 14: (2x + 14) divided by 2 = x + 7, and subtracting x leaves 7.", ["Add 2k, so 14: 1 mark", "(2x + 14) divided by 2 minus x = 7: 1 mark"]),
  FWD(8, 15), FWD(7, 4),
  DATE(8, 15), DATE(10, 2), DATE(11, 14),
  v("Why is 165 subtracted from the final answer in the date trick?", "The steps give 100M + 165 + D, so subtracting 165 leaves 100M + D, from which the month and the day can be read.", ["Answer is 100M + 165 + D: 1 mark", "Subtracting 165 leaves 100M + D: 1 mark"], "ap_date"),
  v("A date trick: take the month M, multiply by 2, add 1, multiply by 50, add the day D. What number is subtracted from the final answer?", "2M, then 2M + 1, then 100M + 50, then 100M + 50 + D. So 50 is subtracted.", ["Expression 100M + 50 + D: 1 mark", "Subtract 50: 1 mark"]),
  v(`Find the top of the pyramid with bottom row 7, 9.`, "The top is the sum of the two boxes below: 7 + 9 = 16.", ["Rule: sum of two boxes: 1 mark", "Top 16: 1 mark"], "ap_pyr1"),
  v(`A pyramid has bottom row 6, 9, 5. Find its top.`, `The top is a + 2b + c = 6 + 18 + 5 = ${t3(6, 9, 5)}.`, ["Formula a + 2b + c: 1 mark", `Top ${t3(6, 9, 5)}: 1 mark`], "ap_pyrgen"),
  v(`A pyramid has bottom row 2, 5, 4, 7. Find its top.`, `The top is a + 3b + 3c + d = 2 + 15 + 12 + 7 = ${t4(2, 5, 4, 7)}.`, ["Formula a + 3b + 3c + d: 1 mark", `Top ${t4(2, 5, 4, 7)}: 1 mark`], "ap_pyrgen"),
  v("A pyramid has top 20 and 8 in the left box of the second row. Find the right box of the second row.", "Each box is the sum of the two below it, so the right box is 20 − 8 = 12.", ["Subtract the known box: 1 mark", "Right box 12: 1 mark"], "ap_pyr2"),
  v("A pyramid has top 36, second row a, b and bottom row 10, c, 8. Find c.", "a = 10 + c and b = c + 8, and a + b = 36, so 18 + 2c = 36, 2c = 18 and c = 9.", ["(10 + c) + (c + 8) = 36: 1 mark", "c = 9: 1 mark"], "ap_pyrx"),
  v("Write the multipliers for the top of a 6-row pyramid.", "They are the 6th row of Pascal's triangle: 1, 5, 10, 10, 5, 1.", ["Pascal's triangle row: 1 mark", "1, 5, 10, 10, 5, 1: 1 mark"], "ap_pascal"),
  v("Find the top of the 3-row pyramid built on the Virahāṅka-Fibonacci numbers 2, 3, 5.", `Top = a + 2b + c = 2 + 6 + 5 = ${t3(2, 3, 5)}. (The second row is 5, 8 and the top is 13.)`, ["Formula or rows: 1 mark", `Top ${t3(2, 3, 5)}: 1 mark`], "ap_fib"),
  CAL(60), CAL(44),
  v("The sum of a 3 × 3 square on a calendar is 144. Find the centre date and the dates in the middle row.", "The sum is 9c, so c = 144 divided by 9 = 16. The middle row is 15, 16, 17.", ["c = 144 divided by 9 = 16: 1 mark", "Middle row 15, 16, 17: 1 mark"], "ap_cal3"),
  v("A vertical strip of 3 numbers on a 10-column chart has the sum 105. Find the numbers.", "The numbers are n − 10, n and n + 10 with sum 3n = 105, so n = 35. The numbers are 25, 35 and 45.", ["3n = 105, so n = 35: 1 mark", "25, 35 and 45: 1 mark"], "ap_strip"),
  v("In an algebra grid a row of three squares adds up to 36 and a row ● ● ■ adds up to 30. Find the squares and the circles.", "3 squares = 36 gives ■ = 12. Then ● + ● + 12 = 30, so 2 circles = 18 and ● = 9.", ["■ = 12: 1 mark", "● = 9: 1 mark"], "ap_grids"),
  LP(2, 4, 7), LP(1, 6, 8),
  v("Reverse 83, subtract the smaller number from the larger and divide by 9. What is the quotient and how is it related to the digits?", `${83 - rev(83)} divided by 9 = ${(83 - rev(83)) / 9}. The quotient is the difference of the digits, 8 − 3.`, [`83 − 38 = 45 and 45 divided by 9 = 5: 1 mark`, "Equals 8 − 3, the difference of the digits: 1 mark"], "ap_div9"),
  v("Reverse 56 and add it to 56. Show that the sum is a multiple of 11.", `56 + 65 = ${56 + rev(56)} = 11 × ${(56 + rev(56)) / 11}. The quotient 11 is the sum of the digits 5 + 6.`, [`56 + 65 = 121: 1 mark`, "121 = 11 × 11: 1 mark"]),
  v("Find 482 + 824 + 248 and show that it is divisible by 37.", `The sum is ${482 + 824 + 248} = 111 × ${4 + 8 + 2} = 3 × 37 × ${4 + 8 + 2}, so it is divisible by 37.`, [`Sum ${482 + 824 + 248}: 1 mark`, "111 × 14 and 111 = 3 × 37: 1 mark"], "ap_cycle"),
  v("Write 372 twice to get 372372. Show that dividing by 7, 11 and 13 in turn gives 372.", "372372 = 372 × 1000 + 372 = 372 × 1001 and 1001 = 7 × 11 × 13, so dividing by 7, 11 and 13 leaves 372.", ["372372 = 372 × 1001: 1 mark", "1001 = 7 × 11 × 13: 1 mark"], "ap_repeat"),
  v("A farm has 40 heads of horses and hens and 100 legs. How many horses are there?", "Let the horses be h. Then 4h + 2 (40 − h) = 100, 2h = 20 and h = 10. There are 10 horses and 30 hens.", ["4h + 2 (40 − h) = 100: 1 mark", "10 horses: 1 mark"]),
  v("A father is 4 times as old as his son. In 5 years he will be 3 times as old. Find the son's age now.", "4s + 5 = 3 (s + 5) = 3s + 15, so s = 10. The son is 10 years old and the father is 40.", ["4s + 5 = 3 (s + 5): 1 mark", "s = 10: 1 mark"]),
  v("A number is tripled and 5 is added. The result is 12 more than twice the number. Find the number.", "3x + 5 = 2x + 12, so x = 7.", ["3x + 5 = 2x + 12: 1 mark", "x = 7: 1 mark"]),
  v("A purse has 20 coins of ₹10 and ₹5 worth ₹150. How many ₹10 coins are there?", "Let the ₹10 coins be t. Then 10t + 5 (20 − t) = 150, 5t = 50 and t = 10. There are 10 coins of each kind.", ["10t + 5 (20 − t) = 150: 1 mark", "t = 10: 1 mark"]),
  v("A dosa cart has rent ₹5000 a day and ₹10 per dosa. What is the profit on 100 dosas sold at ₹70 each?", "Income = 100 × 70 = ₹7000. Cost = 5000 + 100 × 10 = ₹6000. Profit = ₹1000.", ["Income ₹7000 and cost ₹6000: 1 mark", "Profit ₹1000: 1 mark"]),
  v("Find the sum of the first 15 odd numbers.", `The sum of the first n odd numbers is n^{2}, so the sum is 15^{2} = ${15 * 15}.`, ["Sum of n odd numbers is n^{2}: 1 mark", `${15 * 15}: 1 mark`], "ap_oddsum"),
  v("Find 99^{2} using an identity.", `99^{2} = (100 − 1)^{2} = 10000 − 200 + 1 = ${99 * 99}.`, ["(100 − 1)^{2} = 10000 − 200 + 1: 1 mark", `${99 * 99}: 1 mark`]),
  v("If a + b = 8 and ab = 15, find a^{2} + b^{2}.", "a^{2} + b^{2} = (a + b)^{2} − 2ab = 64 − 30 = 34.", ["(a + b)^{2} − 2ab: 1 mark", "34: 1 mark"]),
  v("The centre of a 3 × 3 magic square is 7. Find the magic sum and the sum of all nine numbers.", "The magic sum is 3 × 7 = 21 and the sum of all nine numbers is 3 × 21 = 63.", ["Magic sum 21: 1 mark", "Total 63: 1 mark"], "ap_magic"),
  v("Find the largest product of two numbers whose sum is 30.", "The product is largest when the numbers are equal: 15 and 15, so the largest product is 225.", ["Equal numbers 15 and 15: 1 mark", "225: 1 mark"]),
];

export const AP8_SHORT: ShortQuestion[] = [
  s("Using x for the starting number, show the steps of the trick 'think of a number, double it, add 4, divide by 2, subtract the number' and the answer.", "The steps give x, 2x, 2x + 4, x + 2, and x + 2 − x = 2. The answer is always 2.", ["Expressions 2x and 2x + 4: 1 mark", "x + 2 after dividing by 2: 1 mark", "x + 2 − x = 2, the x cancels: 1 mark"], "ap_trick"),
  s("Make a trick with the steps multiply by 4, add 12, divide by 4, subtract the number, add 6. Show that the answer is always 9.", "x, then 4x, then 4x + 12, then x + 3, then x + 3 − x = 3, then 3 + 6 = 9.", ["4x + 12 divided by 4 = x + 3: 1 mark", "Subtract x to get 3: 1 mark", "Add 6 to get 9: 1 mark"]),
  s("Show that the steps of the date trick (× 5, + 6, × 4, + 9, × 5, + D) give 100M + 165 + D.", "5M, then 5M + 6, then 4 (5M + 6) = 20M + 24, then 20M + 33, then 5 (20M + 33) = 100M + 165, then 100M + 165 + D.", ["20M + 24 and 20M + 33: 1 mark", "5 (20M + 33) = 100M + 165: 1 mark", "Adding D gives 100M + 165 + D: 1 mark"], "ap_date"),
  s(`Mukta's final answer in the date trick is ${tb(10, 24)}. Find the date and explain how you read it.`, `${tb(10, 24)} − 165 = ${1000 + 24} = 100M + D. D is at most 31, so it takes the last two digits: D = 24 and M = 10. The date is 24 October.`, ["Subtract 165: 1 mark", "Last two digits give D = 24: 1 mark", "M = 10, 24 October: 1 mark"], "ap_datedecode"),
  s("A pyramid has top 70, second row a, b and bottom row 8, c, 12. Find c, a and b.", "a = 8 + c and b = c + 12, and a + b = 70. So 20 + 2c = 70, 2c = 50 and c = 25. Then a = 33 and b = 37.", ["(8 + c) + (c + 12) = 70: 1 mark", "c = 25: 1 mark", "a = 33 and b = 37: 1 mark"], "ap_pyrx"),
  s("Prove that the top of a 3-row pyramid with bottom row a, b, c is a + 2b + c.", "Row 2 is a + b and b + c. The top is their sum: (a + b) + (b + c) = a + 2b + c.", ["Row 2 = a + b and b + c: 1 mark", "Top = (a + b) + (b + c): 1 mark", "Adding like terms: a + 2b + c: 1 mark"], "ap_pyrgen"),
  s(`Find the top of the 4-row pyramid with bottom row 3, 6, 5, 2 using a formula.`, `The top is a + 3b + 3c + d = 3 + 18 + 15 + 2 = ${t4(3, 6, 5, 2)}.`, ["Formula a + 3b + 3c + d: 1 mark", "3 + 18 + 15 + 2: 1 mark", `Top ${t4(3, 6, 5, 2)}: 1 mark`], "ap_pyrgen"),
  s("Write the first four Virahāṅka-Fibonacci numbers 2, 3, 5, 8 in the bottom row of a 4-row pyramid and find the top.", "The rows are 2, 3, 5, 8; then 5, 8, 13; then 13, 21; then 34. The top is 34, also a + 3b + 3c + d = 2 + 9 + 15 + 8 = 34.", ["Second row 5, 8, 13: 1 mark", "Third row 13, 21: 1 mark", "Top 34: 1 mark"], "ap_fib"),
  s("The sum of a 2 × 2 grid on a calendar is 68. Find the four dates and say how the sum was written.", "Let the top left date be a. The sum is 4a + 16 = 68, so 4a = 52 and a = 13. The dates are 13, 14, 20 and 21.", ["Sum 4a + 16: 1 mark", "a = 13: 1 mark", "Dates 13, 14, 20, 21: 1 mark"], "ap_cal"),
  s("The sum of a 3 × 3 grid on a calendar is 189. Find the nine dates.", "The sum is 9c, so c = 21. The dates are c − 8, c − 7, c − 6, c − 1, c, c + 1, c + 6, c + 7, c + 8 = 13, 14, 15, 20, 21, 22, 27, 28, 29.", ["Sum 9c, so c = 21: 1 mark", "Dates in terms of c: 1 mark", "13, 14, 15, 20, 21, 22, 27, 28, 29: 1 mark"], "ap_cal3"),
  s("In an algebra grid ■ + ■ + ● = 25 and ● + ● + ■ = 26. Find ■ and ●.", "Adding the rows: 3■ + 3● = 51, so ■ + ● = 17. Subtracting: (2■ + ●) − (■ + 2●) = 25 − 26, so ■ − ● = −1. Then ■ = 8 and ● = 9.", ["Adding gives ■ + ● = 17: 1 mark", "Subtracting gives ■ − ● = −1: 1 mark", "■ = 8 and ● = 9: 1 mark"], "ap_grids2"),
  s("Find the largest product using the digits 2, 5 and 8 in □□ × □ and give the reason.", "The largest digit 8 is the multiplier and the other two are in decreasing order: 52 × 8 = 416. This beats 82 × 5 = 410 and 85 × 2 = 170.", ["Largest digit 8 as multiplier: 1 mark", "52 × 8 = 416: 1 mark", "Compare with 82 × 5 = 410: 1 mark"], "ap_largest"),
  s("Show that ab + ba is always divisible by 11, and use it for 64.", "ab + ba = (10a + b) + (10b + a) = 11a + 11b = 11 (a + b). For 64: 64 + 46 = 110 = 11 × 10 and 6 + 4 = 10.", ["Place value expansion: 1 mark", "11 (a + b): 1 mark", "Check with 64 + 46 = 110: 1 mark"]),
  s("Show that 235 + 352 + 523 is divisible by 37 and by 3.", `The sum is ${235 + 352 + 523} = 111 × ${2 + 3 + 5}. Since 111 = 3 × 37, the sum is divisible by 37 and by 3.`, [`Sum ${235 + 352 + 523}: 1 mark`, `111 × ${2 + 3 + 5}: 1 mark`, "111 = 3 × 37: 1 mark"], "ap_cycle"),
  s("Show that 456456 divided by 7, then by 11, then by 13 leaves 456.", "456456 = 456 × 1001 = 456 × 7 × 11 × 13. Dividing by 7 gives 65208, then by 11 gives 5928, then by 13 gives 456.", ["456456 = 456 × 1001: 1 mark", "1001 = 7 × 11 × 13: 1 mark", "65208, 5928, 456: 1 mark"], "ap_repeat"),
  s("A farm has 60 heads of horses and hens and 160 legs. Find the number of each, using letter-numbers.", "Let the horses be h and the hens 60 − h. Then 4h + 2 (60 − h) = 160, 2h = 40 and h = 20. There are 20 horses and 40 hens.", ["Hens 60 − h: 1 mark", "4h + 2 (60 − h) = 160: 1 mark", "20 horses and 40 hens: 1 mark"]),
  s("A father is 7 times as old as his son. In 5 years he will be 4 times as old. Find their ages.", "7s + 5 = 4 (s + 5) = 4s + 20, so 3s = 15 and s = 5. The son is 5 and the father is 35.", ["7s + 5 = 4 (s + 5): 1 mark", "s = 5: 1 mark", "Father 35: 1 mark"]),
  s("A dosa cart has rent ₹5000 a day and ₹10 per dosa. At ₹60 a dosa, how many dosas give a profit of ₹3000?", "Profit = 60n − (5000 + 10n) = 3000, so 50n = 8000 and n = 160 dosas.", ["Profit = income − cost: 1 mark", "50n = 8000: 1 mark", "160 dosas: 1 mark"]),
  s("Karim has 14 coins and the genie asks for 16 coins each round. Show that Karim is left with nothing after 3 rounds.", "14 doubles to 28, minus 16 is 12; 12 doubles to 24, minus 16 is 8; 8 doubles to 16, minus 16 is 0. In general c = 8x divided by 7 = 16 for x = 14.", ["After round 1: 12 coins: 1 mark", "After round 2: 8 coins: 1 mark", "After round 3: 0 coins: 1 mark"], "ap_genie"),
  s("Evaluate ⟦1 + 3 + 5 + 7¦9 + 11 + 13 + 15⟧ and explain why it is ⟦1¦3⟧.", "The numerator is 4^{2} = 16 and the denominator is 8^{2} − 4^{2} = 48, so the fraction is ⟦16¦48⟧ = ⟦1¦3⟧. In general it is n^{2} divided by 3n^{2}.", ["Numerator 16: 1 mark", "Denominator 48: 1 mark", "Fraction ⟦1¦3⟧: 1 mark"], "ap_oddsum"),
];
void [tb];
