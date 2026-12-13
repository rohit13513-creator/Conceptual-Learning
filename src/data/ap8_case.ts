import type { CompetencyQuestion } from "../types-custom";

// Class VIII Maths, Algebra Play: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, answer, marks, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});
const tb = (m: number, d: number) => 100 * m + 165 + d;
const t3 = (x: number, y: number, z: number) => x + 2 * y + z;
const t4 = (x: number, y: number, z: number, w: number) => x + 3 * y + 3 * z + w;

export const AP8_COMPETENCY: CompetencyQuestion[] = [
  C("Aarav's number trick", "Aarav asks his friend to think of a number, multiply it by 3, add 9, divide by 3 and subtract the number he thought of. He says, 'Your answer is 3.'", [
    q("Taking the number as x, write the expression after adding 9.", "3x + 9.", 1),
    q("Write the expression after dividing by 3.", "x + 3.", 1),
    q("Why is Aarav's answer always 3?", "After subtracting x the expression is x + 3 − x = 3. The starting number cancels out, so the answer does not depend on it.", 2),
  ], "ap_trick"),
  C("Meera's trick for 8", "Meera changes the trick 'think of a number, double it, add a number, divide by two, subtract the number' so that the answer is always 8.", [
    q("What number should be added?", "16.", 1, "To make the answer k, add 2k."),
    q("Write the expression after dividing by two.", "x + 8.", 1),
    q("Check the trick for the starting number 5.", "Double 5 is 10, adding 16 gives 26, half is 13, and 13 − 5 = 8.", 2),
  ], "ap_trick"),
  C("Shubham guesses a date", "Shubham asks Mukta to think of a date and follow these steps: multiply the month by 5, add 6, multiply by 4, add 9, multiply by 5 and add the day. Her final answer is 1390.", [
    q("Write the expression for the final answer using M for the month and D for the day.", "100M + 165 + D.", 1),
    q("What number does Shubham subtract?", "165.", 1),
    q("Find Mukta's date.", "1390 − 165 = 1225, so D = 25 and M = 12. The date is 25 December.", 2),
  ], "ap_datedecode"),
  C("A birthday trick", "Tara follows the date trick for her birthday, 14 November.", [
    q("What are M and D for her birthday?", "M = 11 and D = 14.", 1),
    q("Find the final answer she tells.", `100 × 11 + 165 + 14 = ${tb(11, 14)}.`, 1),
    q("Show how Shubham gets back her date.", `${tb(11, 14)} − 165 = 1114. The last two digits give the day 14 and the rest gives the month 11.`, 2),
  ], "ap_date"),
  C("A pyramid on the board", "A teacher draws a number pyramid with bottom row 6, 2 and another with bottom row 3, 4, 3. Each box is the sum of the two boxes below it.", [
    q("Find the top of the first pyramid.", "6 + 2 = 8.", 1),
    q("Find the top of the second pyramid.", `Row 2 is 7, 7 and the top is ${t3(3, 4, 3)}.`, 1),
    q("A third pyramid has top 10 and 4 in the left box of the second row. Find the other boxes if the bottom row starts with 1.", "Right box of row 2: 10 − 4 = 6. Middle bottom box: 4 − 1 = 3. Right bottom box: 6 − 3 = 3.", 2),
  ], "ap_pyr2"),
  C("Neha's pyramid with a letter", "Neha has a pyramid with top 44, second row a, b and bottom row 9, c, 7.", [
    q("Write a and b in terms of c.", "a = 9 + c and b = c + 7.", 1),
    q("Write the equation for the top.", "(9 + c) + (c + 7) = 44.", 1),
    q("Find c, a and b.", "16 + 2c = 44, so 2c = 28 and c = 14. Then a = 23 and b = 21.", 2),
  ], "ap_pyrx"),
  C("The three-row formula", "A pyramid has the bottom row 5, 12, 9. Raj says the top can be found without drawing the pyramid.", [
    q("Write Raj's formula for the top with bottom row a, b, c.", "a + 2b + c.", 1),
    q("Find the top.", `5 + 24 + 9 = ${t3(5, 12, 9)}.`, 1),
    q("Prove the formula.", "Row 2 is a + b and b + c. The top is (a + b) + (b + c) = a + 2b + c.", 2),
  ], "ap_pyrgen"),
  C("Pascal's triangle and pyramids", "Divya studies four-row pyramids. She learns that the multipliers 1, 3, 3, 1 come from a row of Pascal's triangle (Meru Prastāra).", [
    q("Write the formula for the top of a 4-row pyramid.", "a + 3b + 3c + d.", 1),
    q("Find the top for the bottom row 1, 3, 4, 6.", `1 + 9 + 12 + 6 = ${t4(1, 3, 4, 6)}.`, 1),
    q("Write the multipliers for a 5-row pyramid and find the top for the bottom row 1, 2, 3, 4, 5.", "The multipliers are 1, 4, 6, 4, 1. The top is 1 + 8 + 18 + 16 + 5 = 48.", 2),
  ], "ap_pascal"),
  C("Rohan's Virahāṅka-Fibonacci pyramid", "Rohan writes the numbers 1, 2, 3, 5 of the Virahāṅka-Fibonacci sequence in the bottom row of a four-row pyramid.", [
    q("Write the second row.", "3, 5, 8.", 1),
    q("Find the top.", "The third row is 8, 13 and the top is 21.", 1),
    q("Which number of the sequence is the top for an n-row pyramid built this way? Give the position for 4 rows.", "The (2n − 1)th number. For 4 rows it is the 7th number, which is 21.", 2),
  ], "ap_fib"),
  C("A calendar trick", "Sneha picks a 2 × 2 square of dates on a calendar and says the sum is 48.", [
    q("Write the four dates using a for the top left.", "a, a + 1, a + 7 and a + 8.", 1),
    q("Write the equation for the sum.", "4a + 16 = 48.", 1),
    q("Find the four dates.", "4a = 32, so a = 8. The dates are 8, 9, 15 and 16.", 2),
  ], "ap_cal"),
  C("A 3 × 3 calendar square", "Imran picks a 3 × 3 square of dates and says the sum is 99.", [
    q("What is the sum of a 3 × 3 square in terms of the centre c?", "9c.", 1),
    q("Find the centre date.", "99 divided by 9 = 11.", 1),
    q("Write all nine dates.", "c − 8, c − 7, c − 6, c − 1, c, c + 1, c + 6, c + 7, c + 8 give 3, 4, 5, 10, 11, 12, 17, 18, 19.", 2),
  ], "ap_cal3"),
  C("A number chart", "A chart has the numbers 1 to 100 in 10 columns. A vertical strip of three numbers has the sum 90.", [
    q("Write the three numbers in terms of the middle number n.", "n − 10, n and n + 10.", 1),
    q("Find n.", "3n = 90, so n = 30.", 1),
    q("Write the three numbers and explain why they differ by 10.", "They are 20, 30 and 40. Each row has 10 numbers, so the number below is 10 more.", 2),
  ], "ap_strip"),
  C("The shapes game", "In an algebra grid, a row of three squares adds up to 21 and a row of two circles and a square adds up to 17.", [
    q("Find the value of a square.", "21 divided by 3 = 7.", 1),
    q("Write the equation for the circles.", "● + ● + 7 = 17.", 1),
    q("Find the value of a circle and the sum of the row ● ■ ●.", "2● = 10, so ● = 5. The row sum is 5 + 7 + 5 = 17.", 2),
  ], "ap_grids"),
  C("Two rows of shapes", "In a grid, ■ + ■ + ● = 19 and ● + ● + ■ = 17.", [
    q("What is 3■ + 3●?", "36.", 1),
    q("Find ■ + ●.", "12.", 1),
    q("Find ■ and ●.", "Subtracting: (2■ + ●) − (■ + 2●) = 19 − 17, so ■ − ● = 2. With ■ + ● = 12, ■ = 7 and ● = 5.", 2),
  ], "ap_grids2"),
  C("The largest product contest", "Kabir has to place the digits 4, 7 and 9 in □□ × □ using each digit once to get the largest product.", [
    q("In how many ways can he place the digits?", "6.", 1),
    q("Which digit should be the multiplier?", "The largest digit, 9.", 1),
    q("Find the largest product.", `The other digits in decreasing order give 74 × 9 = ${74 * 9}.`, 2),
  ], "ap_largest"),
  C("Mukta's reverse trick", "Mukta chooses the 2-digit number 63, reverses it, finds the difference and divides by 9.", [
    q("Write the reverse of 63.", "36.", 1),
    q("Find the difference and the quotient.", "63 − 36 = 27 and 27 divided by 9 = 3.", 1),
    q("Show why the difference of ab and ba (a more than b) is divisible by 9.", "ab − ba = (10a + b) − (10b + a) = 9a − 9b = 9 (a − b).", 2),
  ], "ap_div9"),
  C("Cycling the digits", "Anil takes the 3-digit number 614 and adds its cycled numbers 146 and 461.", [
    q("Find the sum.", `614 + 146 + 461 = ${614 + 146 + 461}.`, 1),
    q("Write the sum as 111 times a number.", `${614 + 146 + 461} = 111 × ${6 + 1 + 4}.`, 1),
    q("Show that the sum of abc, bca and cab is always divisible by 37.", "The sum is 111 (a + b + c) and 111 = 3 × 37, so 37 divides it.", 2),
  ], "ap_cycle"),
  C("A number written twice", "Zoya writes 571 twice to get 571571 and divides it by 7, then by 11 and then by 13.", [
    q("Write 571571 as 571 times a number.", "571 × 1001.", 1),
    q("What is 1001 as a product of primes?", "7 × 11 × 13.", 1),
    q("What does Zoya get at the end? Give the numbers after each division.", "After dividing by 7: 81653. After 11: 7423. After 13: 571, her original number.", 2),
  ], "ap_repeat"),
  C("The farm puzzle", "A farm has horses and hens. There are 30 heads and 80 legs altogether.", [
    q("Write the number of hens in terms of the horses h.", "30 − h.", 1),
    q("Write the equation for the legs.", "4h + 2 (30 − h) = 80.", 1),
    q("Find the number of horses and hens.", "2h + 60 = 80, so h = 10. There are 10 horses and 20 hens.", 2),
  ], "ap_steps4"),
  C("The dosa cart", "A dosa cart pays rent of ₹4000 a day and ₹8 for making each dosa. A dosa is sold for ₹40.", [
    q("Write the profit for n dosas.", "Profit = 40n − (4000 + 8n).", 1),
    q("Find the profit if 150 dosas are sold.", "40 × 150 − (4000 + 1200) = 6000 − 5200 = ₹800.", 1),
    q("How many dosas must be sold for a profit of ₹2400?", "32n − 4000 = 2400, so 32n = 6400 and n = 200.", 2),
  ]),
];
