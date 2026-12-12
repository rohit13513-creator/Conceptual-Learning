import type { QuizQuestion } from "../types-custom";
import { mc, ar, rem, dr, digitSum, alt11, where, consecWays, lcmAll, div } from "./np8Util";

// Class VIII Maths, Number Play: 100 multiple-choice questions (75 ordinary and 25 assertion-reason). They get harder as you go:
// level 1 (1 to 36) basics, level 2 (37 to 71) applications, level 3 (72 to 100) challenging.
// Many answers are worked out by the helpers in np8Util.ts (remainders, digit sums, digital roots, divisibility), not typed by hand.

const ways = (x: number) => consecWays(x).length;
const mult9 = where(4301, 4399, (x) => div(x, 9));
const pairs18 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((a) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((b) => div(Number(`48${a}23${b}`), 18)).map((b) => [a, b]));
const pairs44 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((p) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((q) => div(Number(`3${p}7${q}8`), 44)).map((q) => [p, q]));
const x6x52 = where(0, 9, (x) => div(Number(`6${x}52`), 12));
const a72b = where(1000, 9999, (x) => /^\d72\d$/.test(String(x)) && div(x, 72));
const m11 = where(100, 200, (x) => div(x, 11)).length;
const three6_15 = where(100, 999, (x) => div(x, lcmAll([6, 15]))).length;

export const NP8_MCQS: QuizQuestion[] = [
  // ───────────── LEVEL 1: basics ─────────────
  mc("Which of these numbers cannot be written as a sum of two or more consecutive natural numbers?", "32", ["30", "28", "36"], "32 is a power of 2, so it cannot be written this way. 30 = 6 + 7 + 8 + 9, 28 = 1 + 2 + 3 + 4 + 5 + 6 + 7 and 36 = 11 + 12 + 13 can.", "np_pow2map"),
  mc("In how many ways can 15 be written as a sum of two or more consecutive natural numbers?", String(ways(15)), ["2", "4", "1"], "15 = 7 + 8 = 4 + 5 + 6 = 1 + 2 + 3 + 4 + 5. It has three odd factors greater than 1: 3, 5 and 15.", "np_consec"),
  mc("Every odd number 2n + 1 can be written as a sum of two consecutive numbers, namely", "n + (n + 1)", ["n + (n + 2)", "2n + 2n", "(n + 1) + (n + 2)"], "n + (n + 1) = 2n + 1."),
  mc("Which of these is a sum of consecutive numbers?", "10 = 1 + 2 + 3 + 4", ["8 = 3 + 5", "16 = 7 + 9", "12 = 5 + 7"], "Consecutive numbers follow one after another without a gap; 3 + 5, 7 + 9 and 5 + 7 skip a number."),
  mc("If a plus sign or a minus sign is put between four numbers a, b, c, d in every possible way, how many expressions a ± b ± c ± d are there?", "8", ["4", "6", "16"], "There are 3 gaps and 2 choices in each: 2 × 2 × 2 = 8.", "np_signs_tree"),
  mc("What is the value of 3 + 4 − 5 − 6?", "−4", ["−2", "0", "8"], "3 + 4 = 7, then 7 − 5 = 2, then 2 − 6 = −4."),
  mc("odd − odd is always", "even", ["odd", "sometimes odd and sometimes even", "neither"], "Examples: 9 − 3 = 6 and 11 − 5 = 6; the difference of two odd numbers is even.", "np_parity_rules"),
  mc("Which expression is even for every integer value of m and q?", "4m + 2q", ["3m + 5q", "m^{2} + 2", "m + q"], "4m + 2q = 2(2m + q), so 2 is a factor."),
  ar("Changing a plus sign to a minus sign in a ± b ± c ± d keeps the parity of the value.", "Changing the sign of b changes the value by 2b, which is even.", 0, "Two numbers that differ by an even number have the same parity, so the parity is unchanged.", ),
  mc("Which of these numbers has the form 4p + 2?", "6", ["8", "12", "16"], "6 = 4 + 2. The others are multiples of 4."),
  mc("The sum of two multiples of 4 is", "a multiple of 4", ["of the form 4p + 2", "odd", "of the form 4p + 1"], "4p + 4q = 4(p + q).", "np_fours"),
  mc("When 12 + 6 = 18 is divided by 4, the remainder is", "2", ["0", "1", "3"], "18 = 4 × 4 + 2. A multiple of 4 plus a number of the form 4q + 2 leaves remainder 2."),
  mc("‘If 8 divides two numbers, it divides their sum.’ This statement is", "always true", ["sometimes true", "never true", "true only for even numbers"], "8a + 8b = 8(a + b).", "np_stmts"),
  mc("‘The sum of an odd number and an even number is a multiple of 6.’ This statement is", "never true", ["always true", "sometimes true", "true only for small numbers"], "An odd number plus an even number is odd, but every multiple of 6 is even.", "np_stmts"),
  mc("‘If 7 divides a number, then every multiple of 7 divides it.’ This statement is", "sometimes true", ["always true", "never true", "true only for odd numbers"], "42 is divisible by 14, but not by 28.", "np_stmts"),
  ar("A number divisible by both 6 and 4 need not be divisible by 24.", "LCM(6, 4) = 12 and not 24.", 0, "12 is divisible by 6 and 4 but not by 24; only the LCM is certain."),
  mc("Which expression describes all numbers that leave remainder 3 when divided by 5?", "5k + 3", ["3k + 5", "5k − 3", "3k"], "These numbers are 3, 8, 13, 18, … and each is 3 more than a multiple of 5.", "np_rem_line"),
  mc("Another expression for the numbers that leave remainder 3 when divided by 5 is", "5k − 2", ["5k − 3", "5k + 2", "3k − 5"], "5k − 2 gives 3, 8, 13, … for k = 1, 2, 3, …", "np_rem_line"),
  mc("When 661 is divided by 7, the remainder is", String(rem(661, 7)), ["5", "4", "2"], `661 = 7 × ${Math.floor(661 / 7)} + ${rem(661, 7)}.`),
  mc("A number is divisible by 5 if its last digit is", "0 or 5", ["5 only", "0, 2, 4, 6 or 8", "0 only"], "10b + 100c + … is a multiple of 10, so only the units digit matters.", "np_last_digits"),
  mc("A number is divisible by 4 if the number formed by its", "last two digits is divisible by 4", ["last digit is divisible by 4", "last three digits is divisible by 4", "digit sum is divisible by 4"], "100 = 4 × 25, so 100c, 1000d, … are multiples of 4.", "np_last_digits"),
  mc("A number is divisible by 8 if the number formed by its", "last three digits is divisible by 8", ["last two digits is divisible by 8", "last digit is divisible by 8", "digit sum is divisible by 8"], "1000 = 8 × 125, so 1000d, 10000e, … are multiples of 8.", "np_last_digits"),
  mc("A number is divisible by 9 if", "the sum of its digits is divisible by 9", ["its last digit is 9", "its last two digits are divisible by 9", "it is divisible by 3"], "Every place value is 1 more than a multiple of 9, so a number and its digit sum leave the same remainder.", "np_nine_427"),
  mc("Which of these numbers is divisible by 9?", "405", ["123", "8888", "93547"], `Digit sums: ${[123, 405, 8888, 93547].map((x) => `${x} gives ${digitSum(x)}`).join(", ")}. Only 405 gives a multiple of 9.`),
  mc("The remainder when 427 is divided by 9 is", String(rem(427, 9)), ["3", "2", "13"], "4 + 2 + 7 = 13 = 9 + 4, so the remainder is 4.", "np_nine_427"),
  mc("Each place value 1, 10, 100, 1000, … is", "1 more than a multiple of 9", ["a multiple of 9", "1 less than a multiple of 9", "9 more than a multiple of 9"], "1 = 0 + 1, 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1."),
  mc("The digital root of 489710 is", String(dr(489710)), ["1", "29", "11"], "489710 gives 29, then 11, then 2.", "np_root_steps"),
  mc("The digital root of any multiple of 9 is", "9", ["0", "1", "3"], "The digital root is the remainder on division by 9, with 9 written for remainder 0."),
  ar("A number is divisible by 3 if the sum of its digits is divisible by 3, so 123456 is divisible by 3.", `The digit sum of 123456 is ${digitSum(123456)}, which is divisible by 3.`, 0, "The reason applies the rule to 123456 and so explains the assertion."),
  mc("The place value 10 is how far from a multiple of 11?", "1 less than a multiple of 11", ["1 more than a multiple of 11", "10 more than a multiple of 11", "a multiple of 11"], "10 = 11 − 1. The place values go 1 more, 1 less, 1 more, 1 less, …", "np_eleven_places"),
  mc("Which of these numbers is divisible by 11?", "462", ["458", "461", "465"], `Alternating sums (units digit first): ${[462, 458, 461, 465].map((x) => `${x} gives ${alt11(x)}`).join(", ")}. Only 462 gives 0.`),
  mc("A number is divisible by 6 if it is divisible by", "both 2 and 3", ["both 2 and 4", "both 3 and 9", "either 2 or 3"], "6 = 2 × 3 and 2 and 3 have no common factor."),
  mc("To check divisibility by 24 we test divisibility by", "3 and 8", ["4 and 6", "2 and 12", "6 and 4"], "24 = 3 × 8 and 3 and 8 have no common factor. 4 and 6 share the factor 2.", "np_factor_tokens"),
  ar("A number divisible by both 9 and 4 is divisible by 36.", "9 and 4 have no common factor, so LCM(9, 4) = 36.", 0, "A number divisible by two numbers is divisible by their LCM."),
  mc("In a cryptarithm, the first digit of a number", "is never 0", ["is always 1", "can be any letter or 0", "is always the largest digit"], "Each letter stands for one digit, a digit is shown by at most one letter, and a number does not begin with 0.", "np_crypt"),

  ar("Every odd number is a sum of two consecutive numbers.", "2n + 1 = n + (n + 1).", 0, "For example 9 = 4 + 5 and 15 = 7 + 8."),

  // ───────────── LEVEL 2: applications ─────────────
  mc("In how many ways can 45 be written as a sum of two or more consecutive natural numbers?", String(ways(45)), ["3", "4", "6"], "45 has odd factors greater than 1: 3, 5, 9, 15 and 45, so there are 5 ways.", "np_pow2map"),
  mc("Among the eight values of a ± b ± c ± d for 3, 4, 5, 6, the smallest is", "−12", ["−4", "0", "−6"], "3 − 4 − 5 − 6 = −12.", "np_signs_values"),
  mc("The sum of four consecutive numbers is 34. The smallest of them is", "7", ["8", "6", "9"], "n + (n + 1) + (n + 2) + (n + 3) = 4n + 6 = 34, so n = 7."),
  mc("Which expression is always even for every integer n?", "n^{2} + n", ["n^{2} + 1", "n + 3", "2n + 1"], "n^{2} + n = n(n + 1), a product of two consecutive numbers, and one of them is even."),
  mc("6x + 10y + 3 is", "always odd", ["always even", "sometimes odd, sometimes even", "a multiple of 6"], "6x + 10y = 2(3x + 5y) is even, and even + 3 is odd."),
  mc("‘The sum of two odd numbers is a multiple of 4.’ This statement is", "sometimes true", ["always true", "never true", "true only when both are equal"], "3 + 5 = 8 is a multiple of 4, but 3 + 3 = 6 is not."),
  mc("‘The product of two consecutive even numbers is a multiple of 8.’ This statement is", "always true", ["sometimes true", "never true", "true only for numbers above 10"], "2n × (2n + 2) = 4n(n + 1), and n(n + 1) is even, so the product is a multiple of 8."),
  ar("n(n + 1) is always even.", "Of two consecutive numbers, one is even.", 0, "A product with an even factor is even."),
  mc("All numbers that leave remainder 2 when divided by 3 and remainder 2 when divided by 4 have the form", "12n + 2", ["7n + 2", "12n + 3", "6n + 2"], "Subtracting 2 gives a multiple of both 3 and 4, that is of LCM(3, 4) = 12.", "np_two_rem"),
  mc("The smallest number that leaves remainder 1 when divided by 2, 3, 4, 5 and 6 is", String(lcmAll([2, 3, 4, 5, 6]) + 1), ["31", "121", "13"], "The number minus 1 is a common multiple, and LCM(2, 3, 4, 5, 6) = 60."),
  mc("The smallest number that leaves remainders 2, 3 and 4 when divided by 3, 4 and 5 respectively is", String(lcmAll([3, 4, 5]) - 1), ["61", "119", "57"], "Each remainder is 1 less than the divisor, so the number is 1 less than LCM(3, 4, 5) = 60."),
  mc("4779 leaves remainder 5 and 661 leaves remainder 3 when divided by 7. The remainder of 4779 + 661 is", String(rem(4779 + 661, 7)), ["8", "2", "3"], "5 + 3 = 8 = 7 + 1, so the remainder is 1.", "np_dots661"),
  mc("With the same numbers, the remainder of 4779 − 661 when divided by 7 is", String(rem(4779 - 661, 7)), ["8", "1", "3"], "5 − 3 = 2.", "np_dots661"),
  ar("(7p + 5) + (7q + 3) leaves remainder 1 when divided by 7.", "5 + 3 = 8 = 7 + 1.", 0, "The two extra parts make 8, which is one full 7 and 1 over."),
  mc("A pebble heap leaves 1 when grouped in 3s, 2s and 5s, and is a multiple of 7, with fewer than 100 pebbles. The number of pebbles is", "91", ["31", "61", "7"], "It is 1 more than a multiple of LCM(3, 2, 5) = 30, so 31, 61 or 91; only 91 = 7 × 13 is a multiple of 7.", "np_pebbles"),
  mc("If 31z5 is a multiple of 9, where z is a digit, then z can be", "0 or 9", ["only 9", "only 0", "4 or 5"], "3 + 1 + z + 5 = 9 + z must be a multiple of 9, so z = 0 or 9."),
  mc("The remainder when 7309 is divided by 9 is", String(rem(7309, 9)), ["19", "9", "0"], "7 + 3 + 0 + 9 = 19, then 1 + 9 = 10, then 1 + 0 = 1.", "np_nine_7309"),
  mc("The number of multiples of 9 between 4300 and 4400 is", String(mult9.length), ["10", "12", "9"], `The first is ${mult9[0]} and the last is ${mult9[mult9.length - 1]}: (4392 − 4302) ÷ 9 + 1 = 11.`),
  mc("The smallest multiple of 9 with no odd digit is", "288", ["198", "468", "882"], "Even digits give an even digit sum, so it must be 18; the smallest number from even digits with sum 18 is 288."),
  mc("The multiple of 9 closest to 6000 is", "6003", ["5994", "6012", "6000"], "6000 leaves 6 on division by 9; 5994 is 6 below and 6003 is 3 above."),
  ar("A number and the sum of its digits leave the same remainder when divided by 9.", "Every power of 10 is 1 more than a multiple of 9.", 0, "So each digit's place contributes the digit itself to the remainder."),
  mc("The remainder when 320185 is divided by 11 is", String(rem(320185, 11)), ["3", "11", "0"], "Excess 5 + 1 + 2 = 8, shortfall 8 + 0 + 3 = 11, and 8 − 11 = −3, which is 3 short of a multiple of 11, that is 8 more.", "np_eleven_320185"),
  mc("Using the alternating sum, which of these numbers is divisible by 11?", "90904", ["5529", "841", "158"], `Alternating sums: ${[90904, 5529, 841, 158].map((x) => `${x} gives ${alt11(x)}`).join(", ")}.`),
  ar("A number divisible by 24 must be divisible by both 3 and 8.", "3 and 8 are factors of 24.", 0, "Every factor of 24 divides every multiple of 24."),
  mc("The digital root of 9a + 36b + 13 is", "4", ["13", "9", "1"], "9a + 36b + 13 = 9(a + 4b + 1) + 4."),
  mc("The digital root of 40000001 is 5. The digital root of 40000011 is", String(dr(40000011)), ["5", "4", "15"], "Adding 10 = 9 + 1 adds 1 to the root."),
  mc("The digital roots of 4, 8, 12, 16, … (multiples of 4) begin 4, 8, 3, 7, and the next is", String(dr(20)), ["1", "5", "6"], "20 gives 2 + 0 = 2.", "np_root_wheel"),
  mc("In BYE × 6 = RAY, the digit E is", "5", ["4", "6", "0"], "105 × 6 = 630, so B = 1, Y = 0, E = 5, R = 6, A = 3.", "np_crypt"),
  mc("In A1 + 1B = B0, the digit A is", "7", ["9", "1", "8"], "71 + 19 = 90.", "np_crypt"),
  ar("The product of four consecutive numbers is always a multiple of 24.", "It contains a multiple of 4, another even number and a multiple of 3.", 0, "4 × 2 × 3 = 24 and these factors come from different numbers in the row."),
  mc("If 48a23b is a multiple of 18, the number of possible pairs (a, b) is", String(pairs18.length), ["4", "3", "6"], "b is even and a + b = 1 or 10: (1, 0), (8, 2), (6, 4), (4, 6), (2, 8)."),
  ar("The sum of two even numbers is always a multiple of 4.", "4p + (4q + 2) leaves remainder 2 on division by 4.", 3, "A is false (2 + 4 = 6). R is true and shows an even sum that is not a multiple of 4."),
  ar("Putting signs in a ± b ± c ± d can give an odd value for some a, b, c, d.", "Each sign switch changes the value by an even number.", 3, "A is false. R is true, so every value has the parity of a + b + c + d."),
  ar("128 is divisible by 8.", "A number is divisible by 8 if its last digit is 8.", 2, "128 = 8 × 16 is true. R is false: the test uses the last three digits."),
  ar("The number 91 is a multiple of 7.", "91 leaves remainder 1 when divided by 3, 2 and 5.", 1, "Both are true (91 = 7 × 13, and 91 = 30 × 3 + 1), but R does not explain why 91 is a multiple of 7."),
  ar("The number 10 is divisible by 9.", "10 = 9 + 1.", 3, "A is false: 10 leaves remainder 1. R is true."),

  // ───────────── LEVEL 3: challenging ─────────────
  mc("The smallest number which leaves remainders 5, 7 and 11 when divided by 6, 8 and 12 respectively is", String(lcmAll([6, 8, 12]) - 1), ["47", "29", "35"], "Each remainder is 1 short of its divisor. LCM(6, 8, 12) is 24, so the number is 24 − 1 = 23."),
  mc("The remainder when 2^{100} is divided by 3 is", "1", ["2", "0", "100"], "2^{2} = 4 leaves 1, so 2^{100} = (2^{2})^{50} leaves 1^{50} = 1."),
  mc("How many 3-digit numbers are divisible by both 6 and 15?", String(three6_15), ["29", "33", "60"], "Divisible by both means divisible by LCM(6, 15) = 30: from 120 to 990, so (990 − 120) ÷ 30 + 1 = 30."),
  mc("The largest digit x for which 6x52 is divisible by 12 is", String(Math.max(...x6x52)), ["5", "2", "9"], "52 is divisible by 4, so only the digit sum 13 + x being a multiple of 3 matters: x = 2, 5 or 8."),
  ar("The digital root of a product equals the digital root of the product of the digital roots.", "The remainder of a product on division by 9 is the remainder of the product of the remainders.", 0, "The digital root is the remainder on division by 9, so the same rule applies."),
  mc("The digits a and b for which a72b is divisible by 72 give the numbers", a72b.join(" and "), ["9720 only", "1728 only", "9728 and 1720"], "72 = 8 × 9. 72b is divisible by 8 for b = 0 or 8, and the digit sum gives a = 9 or a = 1."),
  mc("If 3p7q8 is divisible by 44, the number of possible pairs (p, q) is", String(pairs44.length), ["2", "5", "3"], "q is even and p + q = 7: (7, 0), (5, 2), (3, 4), (1, 6)."),
  mc("Using digital roots, the digital root of 4567 × 89 is", String(dr(dr(4567) * dr(89))), ["4", "8", "2"], "The roots are 4 and 8, and 4 × 8 = 32 gives 5. The product 406463 also has root 5."),
  mc("The smallest multiple of 36 greater than 45000 is", "45036", ["45024", "45012", "45072"], "45000 = 36 × 1250 is itself a multiple of 36, so the next is 45000 + 36 = 45036."),
  ar("45000 is 24 more than a multiple of 36.", "45000 = 36 × 1250.", 3, "A is false: 45000 is itself a multiple of 36, and R is true."),
  mc("Which of these 6-digit numbers is divisible by 15, and is divisible by 6 when its digits are reversed?", "200025", ["300025", "200045", "100015"], "200025 = 15 × 13335, and reversed it is 520002 = 6 × 86667."),
  mc("Three consecutive numbers whose first is a multiple of 2, second a multiple of 3 and third a multiple of 4 are 2, 3, 4. The next such triple is", "14, 15, 16", ["6, 7, 8", "8, 9, 10", "10, 11, 12"], "The pattern repeats every LCM(2, 3, 4) = 12."),
  ar("Every multiple of 11 is still a multiple of 11 when doubled.", "If n = 11k, then 2n = 11 × 2k.", 0, "The doubled number has the factor 11."),
  mc("The sum of three numbers is divisible by 3 exactly when their remainders on division by 3 are", "all the same or all different", ["all the same", "all different", "all 0 or 1"], "The remainders 0, 0, 0; 1, 1, 1; 2, 2, 2 and 0, 1, 2 give totals 0, 3, 6.", "np_three_rem"),
  mc("The product of any five consecutive integers is always a multiple of", "120", ["60", "24", "720"], "It contains 1 × 2 × 3 × 4 × 5 = 120 as a factor.", "np_consec_product"),
  mc("Which Venn diagram shows the multiples of 4, of 8 and of 32?", "three nested circles, 32 inside 8 inside 4", ["three circles with 4 inside 8 inside 32", "three separate circles", "two overlapping circles and one apart"], "Every multiple of 32 is a multiple of 8, and every multiple of 8 is a multiple of 4.", "np_venn_nested"),
  mc("Add a number that leaves remainder 8 when divided by 12 to a number that is 4 short of a multiple of 12. The sum leaves remainder", "4 on division by 12", ["0 on division by 12", "8 on division by 12", "12 on division by 8"], "(12n + 8) + (12m − 4) = 12(n + m) + 4."),
  mc("The expression 8(7b − 3) − 4(11b + 1) always leaves remainder, on division by 12,", "8", ["0", "4", "2"], "56b − 24 − 44b − 4 = 12b − 28 = 12(b − 3) + 8."),
  mc("How many multiples of 11 lie between 100 and 200?", String(m11), ["8", "10", "11"], "The first is 110 and the last is 198: (198 − 110) ÷ 11 + 1 = 9."),
  mc("A number leaves remainder 4 when divided by 9. Five times the number leaves remainder", String(rem(5 * 4, 9)), ["4", "20", "5"], "9k + 4 times 5 is 45k + 20 = 9(5k + 2) + 2."),
  ar("Reversing the digits of a multiple of 9 gives a multiple of 9.", "Reversing does not change the sum of the digits.", 0, "A number is a multiple of 9 exactly when its digit sum is."),
  ar("22 = 10 + 12 leaves remainder 1 when divided by 7.", "10 leaves 3 and 12 leaves 5 on division by 7, and 3 + 5 = 8 leaves 1.", 0, "The remainder of a sum is the remainder of the sum of the remainders."),
  ar("2^{100} leaves remainder 1 when divided by 3.", "2^{2} = 4 leaves remainder 1 when divided by 3.", 0, "2^{100} = (2^{2})^{50} leaves 1^{50} = 1."),
  ar("Numbers with the same digital root have the same parity.", "12 and 21 both have digital root 3.", 3, "A is false: 12 is even and 21 is odd. R is true."),
  mc("Which of these numbers is divisible by 24?", "5232", ["5236", "5238", "5250"], `5232 = 24 × ${5232 / 24}. The others fail: 5236 has digit sum 16, 5238 has last three digits 238 not divisible by 8, 5250 has last three digits 250 not divisible by 8.`),
  ar("‘If 8 divides a number, it divides any two numbers adding up to it’ is sometimes true.", "72 = 48 + 24, but 72 = 50 + 22.", 0, "The first split has both parts multiples of 8, the second does not."),
  ar("Powers of 2 cannot be written as a sum of two or more consecutive natural numbers.", "A power of 2 has no odd factor greater than 1.", 0, "The ways to write a number correspond to its odd factors greater than 1."),
  ar("A number with digital root 9 is divisible by 9.", "The digital root is the remainder on division by 9, with 9 written for remainder 0.", 0, "Digital root 9 means remainder 0."),
];

void ar; void mc;
