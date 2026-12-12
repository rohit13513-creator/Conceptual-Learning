import type { CompetencyQuestion } from "../types-custom";

// Class VIII Maths, Number Play: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three questions of
// 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, answer, marks, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const NP8_COMPETENCY: CompetencyQuestion[] = [
  C("Tiles in a row", "Meera lays number tiles in a row. She notices that 15 can be made from the tiles 7 and 8, from 4, 5 and 6, and from 1, 2, 3, 4 and 5, and that 7 is made from 3 and 4.", [
    q("What do we call numbers like 4, 5, 6 that follow one after another?", "Consecutive numbers.", 1),
    q("How many ways did Meera find for 15?", "Three ways.", 1),
    q("Why does 15 have more ways than 7, which has only one?", "15 has three odd factors greater than 1 (3, 5 and 15), while 7 has only one (7). The number of ways equals the number of odd factors greater than 1.", 2, "7 = 3 + 4 only."),
  ], "np_consec"),
  C("A number that refuses", "Arjun tries to write the numbers 1 to 20 as sums of two or more consecutive natural numbers. He succeeds for 3, 5, 6, 7, 9, 10, 11, 12 and others, but he cannot do it for 1, 2, 4, 8 and 16.", [
    q("What is special about 1, 2, 4, 8 and 16?", "They are powers of 2.", 1),
    q("Name the next number that Arjun will also fail with.", "32.", 1),
    q("Why does a power of 2 have no such sum?", "The ways to write a number as such a sum match its odd factors greater than 1. A power of 2 has no odd factor greater than 1.", 2),
  ], "np_pow2map"),
  C("Plus and minus", "Isha writes the four consecutive numbers 5, 6, 7, 8 and puts a plus or a minus sign between them in every possible way.", [
    q("How many different expressions can she make?", "8.", 1),
    q("What is the value of 5 + 6 − 7 − 8?", "5 + 6 = 11, 11 − 7 = 4, 4 − 8 = −4.", 1),
    q("She finds that 0, −2 and −4 appear for her numbers. Will they appear for every four consecutive numbers? Show one of them with n.", "Yes. For n, n + 1, n + 2, n + 3: n + (n + 1) − (n + 2) − (n + 3) = −4, n − (n + 1) + (n + 2) − (n + 3) = −2 and n − (n + 1) − (n + 2) + (n + 3) = 0, whatever n is.", 2),
  ], "np_signs_values"),
  C("The token game", "In a game, a positive token is blue and a negative token is red. The number b is shown by b tokens. Changing +b to −b turns every blue token of b into a red one.", [
    q("How many tokens change colour when b = 5?", "5.", 1),
    q("By how much does the total value change?", "By 2b = 10.", 1),
    q("What does this show about the parity of a ± b ± c ± d?", "The change 2b is even, so every sign switch keeps the parity the same and all eight values have the same parity.", 2),
  ], "np_token"),
  C("Even or not?", "A teacher writes these expressions on the board: 2a + 2b, 3g + 5h, 4m + 2n, b^{2}.", [
    q("Which two are always even?", "2a + 2b and 4m + 2n.", 1),
    q("Give values that show 3g + 5h can be odd.", "g = 1, h = 2 gives 3 + 10 = 13, which is odd.", 1),
    q("Is b^{2} always even, never even or sometimes? Explain.", "Sometimes. b = 4 gives 16 (even) and b = 3 gives 9 (odd). It is even exactly when b is even.", 2),
  ]),
  C("Dots in rows of four", "Dev arranges dots in rows of 4. He has 12 dots (all rows full) and another group of 6 dots (one row of 4 and 2 left over). He joins the groups.", [
    q("What is the remainder when 6 is divided by 4?", "2.", 1),
    q("How many dots are left over after joining 12 and 6?", "12 + 6 = 18 = 4 × 4 + 2, so 2 dots are left over.", 1),
    q("What happens if he joins two groups that each have 2 dots left over (for example 6 and 10)?", "6 + 10 = 16 = 4 × 4, so no dots are left over: (4p + 2) + (4q + 2) = 4(p + q + 1).", 2),
  ], "np_fours"),
  C("Always, sometimes or never", "Four students make claims about divisibility: Riya says ‘If 8 divides two numbers, it divides their sum’. Sam says ‘If 7 divides a number, every multiple of 7 divides it’. Tara says ‘An odd number plus an even number is a multiple of 6’.", [
    q("Whose claim is always true?", "Riya's claim: 8a + 8b = 8(a + b).", 1),
    q("Give an example that shows Sam's claim is not always true.", "42 is divisible by 7 and 14 is a multiple of 7, but 28 is a multiple of 7 that does not divide 42.", 1),
    q("Show that Tara's claim is never true.", "An odd number plus an even number is odd, but every multiple of 6 is even, so the sum can never be a multiple of 6.", 2),
  ], "np_stmts"),
  C("Divisible by both", "A class studies the claim ‘A number divisible by both 6 and 4 is divisible by 24’. Neha tests 48 and finds it works. Kabir tests 12.", [
    q("What is the LCM of 6 and 4?", "12.", 1),
    q("Is 12 divisible by 24?", "No.", 1),
    q("Is the claim always, sometimes or never true? Why?", "Sometimes. 48 is divisible by 6, 4 and 24, but 12 is divisible by 6 and 4 and not by 24. Only divisibility by the LCM, 12, is certain.", 2),
  ]),
  C("A string of numbers", "Pooja lists the numbers that are 3 more than a multiple of 5: 3, 8, 13, 18, 23, … She writes the rule 5k + 3.", [
    q("What is the remainder when each of these numbers is divided by 5?", "3.", 1),
    q("Which value of k gives 23 in 5k + 3?", "k = 4.", 1),
    q("Show that 5k − 2 gives the same list. What value of k gives 23?", "5k − 2 for k = 1, 2, 3, 4, 5 is 3, 8, 13, 18, 23; k = 5 gives 23.", 2, "5k − 2 = 5(k − 1) + 3."),
  ], "np_rem_line"),
  C("Two remainders", "A shopkeeper packs mangoes. Packing in 3s leaves 2 over, and packing in 4s also leaves 2 over.", [
    q("Write the first three possible numbers of mangoes.", "2, 14, 26.", 1),
    q("What is the LCM of 3 and 4?", "12.", 1),
    q("Write an expression for all possible numbers and find the number nearest to 100.", "12n + 2. For n = 8 it is 98, and n = 9 gives 110, so 98 is nearest to 100.", 2, "100 − 98 = 2 and 110 − 100 = 10."),
  ], "np_two_rem"),
  C("The pebble riddle", "A girl says: ‘My pebbles in 3s leave 1, in 2s leave 1, in 5s leave 1, in 7s leave none. I have fewer than 100.’", [
    q("What is the LCM of 3, 2 and 5?", "30.", 1),
    q("List the numbers below 100 that leave remainder 1 on division by 3, 2 and 5.", "31, 61 and 91.", 1),
    q("How many pebbles does she have, and why?", "91, because 91 = 7 × 13 is the only one of 31, 61, 91 that is a multiple of 7.", 2),
  ], "np_pebbles"),
  C("Sums and differences of remainders", "When divided by 7, the number 661 leaves remainder 3, and the number 4779 leaves remainder 5.", [
    q("What is the remainder of 4779 + 661 on division by 7?", "5 + 3 = 8 = 7 + 1, so the remainder is 1.", 1),
    q("What is the remainder of 4779 − 661 on division by 7?", "5 − 3 = 2.", 1),
    q("Show the sum result algebraically.", "4779 = 7p + 5 and 661 = 7q + 3, so the sum is 7(p + q) + 8 = 7(p + q + 1) + 1, which leaves remainder 1.", 2),
  ], "np_dots661"),
  C("Last digits at the bank", "A bank clerk checks account numbers quickly. She says 53728 is divisible by 2, by 4 and by 8, but not by 5.", [
    q("Which digit decides divisibility by 2 and by 5?", "The units digit.", 1),
    q("Show that 53728 is divisible by 8.", "The last three digits are 728 = 8 × 91.", 1),
    q("Why does divisibility by 8 depend on the last three digits only?", "1000 = 8 × 125, so every place from the thousands upwards is a multiple of 8 and does not change the remainder.", 2),
  ], "np_last_digits"),
  C("Digit sum at the temple", "A priest has 405 flowers and wants to arrange them in garlands of 9. He adds the digits of 405.", [
    q("What is the digit sum of 405?", "4 + 0 + 5 = 9.", 1),
    q("Can he make garlands of 9 with no flower left over?", "Yes, since 9 divides the digit sum, 405 = 9 × 45.", 1),
    q("What remainder would 427 flowers leave when grouped in 9s? Explain with place values.", "4 hundreds leave 4, 2 tens leave 2 and 7 units leave 7; 4 + 2 + 7 = 13 = 9 + 4, so the remainder is 4.", 2),
  ], "np_nine_427"),
  C("Multiples of nine", "A game asks for multiples of 9 only. Anil wants the multiple of 9 closest to 6000, and Sonia wants the smallest multiple of 9 with no odd digits.", [
    q("What is the digit sum of 6000, and what remainder does 6000 leave on division by 9?", "The digit sum is 6, so the remainder is 6.", 1),
    q("Which multiple of 9 is closest to 6000?", "6003, which is 3 above; 5994 is 6 below.", 1),
    q("What is Sonia's number? Why must its digit sum be 18?", "288. All digits are even, so the digit sum is even, and the digit sum of a multiple of 9 is 9, 18, … so it must be 18.", 2),
  ]),
  C("Alternating on eleven", "A code uses the rule: add the digits in the units, hundreds, … places and subtract the digits in the tens, thousands, … places. If the result is 0 or a multiple of 11, the number is divisible by 11.", [
    q("What does the rule give for 462?", "2 − 6 + 4 = 0.", 1),
    q("Is 462 divisible by 11?", "Yes, 462 = 11 × 42.", 1),
    q("Find the remainder of 320185 on division by 11.", "Excess 5 + 1 + 2 = 8, shortfall 8 + 0 + 3 = 11, so 8 − 11 = −3 which is 3 short of a multiple of 11; the remainder is 8.", 2),
  ], "np_eleven_320185"),
  C("Why 24 is special", "Kiran says: ‘A number divisible by 4 and by 6 is divisible by 24.’ Her teacher shows 24 = 2 × 2 × 2 × 3 with tokens.", [
    q("Which pair of numbers is enough to test divisibility by 24?", "3 and 8.", 1),
    q("Which factors of 24 do 4 and 6 together surely give?", "2 × 2 × 3 = 12.", 1),
    q("Why does Kiran's claim fail for 12?", "12 is divisible by 4 and by 6 but not by 24: 4 and 6 share one factor 2, so one 2 of 24 is missing.", 2),
  ], "np_factor_tokens"),
  C("Digital roots and a check", "Rahul multiplies 4567 × 89 and gets 406463. His teacher shows how to check it using digital roots.", [
    q("What is the digital root of 4567?", "4 + 5 + 6 + 7 = 22, then 2 + 2 = 4.", 1),
    q("What is the digital root of 89?", "8 + 9 = 17, then 1 + 7 = 8.", 1),
    q("Is Rahul's product consistent with the roots?", "Yes. 4 × 8 = 32 has root 5, and 406463 has root 4 + 0 + 6 + 4 + 6 + 3 = 23, then 5. The roots match, so the product passes the check.", 2),
  ], "np_root_steps"),
  C("Roots going round", "Nisha writes the numbers 20 to 31 and the digital root of each. She sees 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4.", [
    q("What is the digital root of 27?", "9.", 1),
    q("What digital root does 32 have?", "5, since 3 + 2 = 5.", 1),
    q("Explain why the roots repeat in a cycle of 9.", "Adding 1 to a number adds 1 to its digital root, and after 9 the root goes back to 1. The root is the remainder on division by 9, with 9 standing for remainder 0.", 2),
  ], "np_cycle9"),
  C("Letters for digits", "A puzzle says BYE × 6 = RAY, where each letter is a different digit.", [
    q("Why must B be 1?", "BYE × 6 has only three digits, and 200 × 6 = 1200 has four, so B = 1.", 1),
    q("Which digit is E and which is Y?", "E = 5 and Y = 0.", 1),
    q("Find the full solution.", "105 × 6 = 630, so B = 1, Y = 0, E = 5, R = 6 and A = 3.", 2),
  ], "np_crypt"),
];
