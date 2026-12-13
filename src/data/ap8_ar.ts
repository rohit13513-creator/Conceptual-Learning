import type { AssertionReasonQuestion } from "../types-custom";

// Class VIII Maths, Algebra Play: 20 assertion-reason questions for the separate Assertion section (different from
// the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A,
// C = A true and R false, D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const AP8_ASSERTIONS: AssertionReasonQuestion[] = [
  q("Algebra can explain why a 'Think of a Number' trick always works.", "A letter-number stands for every possible starting number.", "A", "Following x through the steps covers every starting number at once."),
  q("The trick 'x, multiply by 3, add 12, divide by 3, add 6, subtract x' always ends with 10.", "Three x plus 12, divided by 3, is x + 4, and x + 4 + 6 − x = 10.", "A", "The x cancels in the last step."),
  q("In the date trick, 31 December gives the final answer 1396.", "100 × 12 + 165 + 31 = 1396.", "A", "The final answer is 100M + 165 + D."),
  q("The final answer 296 in the date trick means 31 January.", "296 − 165 = 131, so the month is 1 and the day is 31.", "A", "The last two digits give the day and the digit before them the month."),
  q("The final answer 291 in the date trick means 26 January.", "The number to subtract from the final answer is 100.", "C", "The number to subtract is 165, not 100: 291 − 165 = 126."),
  q("In a number pyramid each box is the sum of the two boxes below it.", "A pyramid with bottom row 6, 2 has the top 8.", "B", "Both are true, but the example only shows the rule once; it does not explain why the rule holds."),
  q("A pyramid with top 60 and bottom row 12, c, 8 has c = 20.", "(12 + c) + (c + 8) = 60.", "A", "The two boxes of the second row add to 60, which gives 2c = 40."),
  q("The top of a 3-row pyramid with bottom row a, b, c is a + 2b + c.", "The middle box of the bottom row is used in both boxes of the row above it.", "A", "That is why b is counted twice."),
  q("The top of the pyramid with bottom row 4, 13, 8 is 38.", "The top of a 3-row pyramid is a + b + c.", "C", "The correct formula is a + 2b + c, which gives 4 + 26 + 8 = 38."),
  q("A 4-row pyramid with bottom row 1, 2, 3, 5 has the top 21.", "With the first n Virahāṅka-Fibonacci numbers in an n-row pyramid, the top is the (2n − 1)th number.", "A", "For n = 4 the top is the 7th number, which is 21."),
  q("The sum of the dates in a 2 × 2 calendar square can be 40.", "4a + 16 = 40 gives a = 6.", "A", "The square starts at 6: 6, 7, 13, 14."),
  q("The sum of the dates in a 2 × 2 calendar square can be 42.", "4a + 16 = 42 gives a = 6.5, which is not a date.", "D", "The assertion is false: 42 is not a possible sum, as the sum is a multiple of 4. The reason is true."),
  q("The sum of a 3 × 3 calendar square is 117, so its centre date is 13.", "The sum of a 3 × 3 calendar square is 9 times the centre date.", "A", "117 divided by 9 = 13."),
  q("In the algebra grid with rows ● ◆ ◆ = 18 and ◆ ● ● = 15, ● = 4 and ◆ = 7.", "Adding the rows gives 3● + 3◆ = 33, so ● + ◆ = 11, and (● + ◆) + ◆ = 18.", "A", "So ◆ = 7 and ● = 4."),
  q("There are 6 ways to place three different digits in □□ × □.", "The largest product comes when the multiplier is the largest digit.", "B", "Both are true, but the second does not explain the count 3 × 2 × 1 = 6."),
  q("The sum of a 2-digit number and its reverse is always a multiple of 11.", "ab + ba = 11 (a + b).", "A", "Both digits appear with 10 + 1 = 11."),
  q("For any 3-digit number abc, the sum abc + bca + cab is divisible by 37.", "The sum is 111 (a + b + c), and 111 = 3 × 37.", "A", "So 37 is a factor of the sum."),
  q("When a 2-digit number is reversed, subtracted and divided by 9, the quotient is the sum of the digits.", "ba − ab = 9 (b − a).", "D", "The assertion is false: the quotient is the difference of the digits."),
  q("Karim started with 7 coins.", "The genie took 8 coins in each of three rounds.", "B", "Both are true, but 7 comes from 8x − 48 = 8, not from the coins paid alone."),
  q("The sum of the first 20 odd numbers is 400.", "The sum of the first n odd numbers is n^{2}.", "A", "20^{2} = 400."),
];
