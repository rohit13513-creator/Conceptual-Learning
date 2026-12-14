import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// SELF ASSESSMENT: Class IX Maths, The World of Numbers. 100 questions, 90 minutes, harder as you go:
// level 1 (1 to 30), level 2 (31 to 65), level 3 (66 to 100). These are different from the question bank.
// Fractions and decimals are worked out here, not typed by hand. A repeating block is written in brackets: 0.(45) means 0.454545.

const g = (a: number, b: number): number => (b ? g(b, a % b) : Math.abs(a));
/** a fraction in lowest terms, written stacked */
const F = (n: number, d = 1): string => { const k = g(n, d) || 1; n /= k; d /= k; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : `⟦${n}¦${d}⟧`; };
/** the fraction value of the decimal i.nonrep(rep) */
const rv = (i: number, nonrep: string, rep: string): [number, number] => {
  const a = Number(nonrep + rep || "0"), b = Number(nonrep || "0");
  const den = 10 ** nonrep.length * (10 ** rep.length - 1);
  return [i * den + (a - b), den];
};
const RF = (i: number, nonrep: string, rep: string) => { const [n, d] = rv(i, nonrep, rep); return F(n, d); };
const RD = (i: number, nonrep: string, rep: string) => `${i}.${nonrep}(${rep})`;

const S: QuizQuestion[] = [
  // ───────────── LEVEL 1 ─────────────
  mc("Which of these is a natural number?", "17", ["−17", "⟦1¦17⟧", "√17"], "Natural numbers are the counting numbers 1, 2, 3, ..."),
  mc("In a number like 4006, zero is used as", "a placeholder", ["a fraction", "an irrational number", "a prime"], "It keeps the empty places."),
  mc("Brahmagupta's work in which zero is explained is the", "Brāhmasphuṭasiddhānta", ["Śulbasūtra", "Rigveda", "Yoga Sutras"], "It was written in 628 CE."),
  mc("In Brahmagupta's rules a fortune minus zero is", "a fortune", ["zero", "a debt", "undefined"], "7 − 0 = 7."),
  mc("A debt minus zero is", "a debt", ["a fortune", "zero", "undefined"], "−6 − 0 = −6."),
  mc("The value of (−9) + (−6) is", String(-15), ["15", "−3", "3"], "A debt plus a debt is a debt: 9 + 6 = 15."),
  mc("The value of (−6) × (−5) is", String(30), ["−30", "−11", "11"], "A debt times a debt is a fortune."),
  mc("The value of (−7) × 3 is", String(-21), ["21", "−4", "10"], "A debt times a fortune is a debt."),
  mc("Which of these is an integer but not a natural number?", "0", ["5", "100", "⟦3¦1⟧ = 3"], "Zero and negatives are integers but not natural numbers."),
  mc("The rational number ⟦6¦8⟧ in lowest terms is", F(6, 8), ["⟦6¦4⟧", "⟦3¦8⟧", "⟦2¦3⟧"], "Divide the top and the bottom by 2."),
  mc("The sum ⟦1¦4⟧ + ⟦1¦4⟧ is", F(2, 4), ["⟦2¦8⟧", "⟦1¦16⟧", "1"], "Adding the tops over the same bottom gives ⟦2¦4⟧ = ⟦1¦2⟧."),
  mc("The product ⟦3¦5⟧ × ⟦5¦3⟧ is", "1", ["⟦9¦25⟧", "⟦15¦8⟧", "0"], "The two fractions are reciprocals."),
  ar("The number 0 is a natural number.", "The natural numbers are the counting numbers 1, 2, 3, ...", 3, "A is false: counting starts at 1, so 0 is not a natural number."),
  mc("Which fraction is equal to ⟦2¦5⟧?", F(4, 10), ["⟦5¦2⟧", "⟦2¦10⟧", "⟦4¦5⟧"], "Multiply the top and bottom by 2."),
  mc("The decimal 0.5 as a fraction in lowest terms is", F(5, 10), ["⟦5¦100⟧", "⟦1¦5⟧", "⟦5¦1⟧"], "⟦5¦10⟧ = ⟦1¦2⟧."),
  mc("A number that cannot be written as ⟦p¦q⟧ with integers p and q is called", "irrational", ["rational", "a natural number", "a whole number"], "That is the definition."),
  mc("Which one is an irrational number?", "π", ["0.75", "⟦22¦7⟧", "−4"], "π cannot be written exactly as a fraction."),
  ar("The number √16 is rational.", "√16 = 4 = ⟦4¦1⟧.", 0, "4 is an integer, so it is rational."),
  // ───────────── LEVEL 2 ─────────────
  mc("In a debt and fortune account, a person has a debt of 120 rupees and earns 75 rupees. The new standing is", "−45 rupees", ["45 rupees", "−195 rupees", "195 rupees"], "−120 + 75 = −45."),
  mc("The value of (−4) × (−3) × (−2) is", String(-24), ["24", "−9", "9"], "Two negatives make a positive; with the third negative the result is −24."),
  mc("The value of (−48) ÷ (−6) is", String(8), ["−8", "−42", "42"], "A negative divided by a negative is positive."),
  mc("The sum ⟦3¦4⟧ + ⟦5¦6⟧ is", F(9 + 10, 12), ["⟦8¦10⟧", "⟦15¦24⟧", "⟦8¦24⟧"], "The LCM is 12: ⟦9¦12⟧ + ⟦10¦12⟧."),
  mc("The difference ⟦7¦8⟧ − ⟦5¦12⟧ is", F(21 - 10, 24), ["⟦2¦4⟧", "⟦2¦−4⟧", "⟦12¦20⟧"], "The LCM is 24: ⟦21¦24⟧ − ⟦10¦24⟧."),
  mc("The product ⟦4¦9⟧ × ⟦3¦8⟧ is", F(12, 72), ["⟦7¦17⟧", "⟦12¦17⟧", "⟦32¦27⟧"], "⟦12¦72⟧ = ⟦1¦6⟧."),
  mc("The quotient ⟦5¦6⟧ ÷ ⟦10¦9⟧ is", F(5 * 9, 6 * 10), ["⟦50¦54⟧", "⟦2¦3⟧", "⟦25¦27⟧"], "⟦5¦6⟧ × ⟦9¦10⟧ = ⟦45¦60⟧ = ⟦3¦4⟧."),
  mc("A rope of length 18 ⟦1¦2⟧ m is cut into pieces of ⟦5¦2⟧ m each, as many full pieces as possible. The number of full pieces is", "7", ["8", "9", "6"], "⟦37¦2⟧ ÷ ⟦5¦2⟧ = ⟦37¦5⟧ = 7.4, so 7 full pieces can be cut."),
  mc("Which point on the number line is exactly midway between −⟦1¦2⟧ and ⟦3¦2⟧?", "⟦1¦2⟧", ["0", "1", "−1"], "The average is ⟦1¦2⟧ × (−⟦1¦2⟧ + ⟦3¦2⟧) = ⟦1¦2⟧."),
  mc("Between which two consecutive integers does −⟦17¦5⟧ lie?", "−4 and −3", ["−3 and −2", "−2 and −1", "3 and 4"], "−⟦17¦5⟧ = −3.4."),
  mc("The distance between −⟦5¦2⟧ and ⟦7¦2⟧ on the number line is", "6", ["1", "⟦1¦2⟧", "3"], "|⟦7¦2⟧ + ⟦5¦2⟧| = 6."),
  mc("A rational number between ⟦2¦7⟧ and ⟦3¦7⟧ is", F(5, 14), ["⟦1¦7⟧", "⟦4¦7⟧", "⟦6¦7⟧"], "The average ⟦1¦2⟧ × ⟦5¦7⟧ = ⟦5¦14⟧."),
  mc("The number of rational numbers between 0.1 and 0.2 is", "infinite", ["9", "10", "none"], "Rational numbers are dense."),
  mc("The decimal expansion of ⟦9¦16⟧ is", String(9 / 16), ["0.(5625)", "0.9(16)", "0.916"], "16 = 2^{4}, so it terminates: 9 ÷ 16 = 0.5625."),
  mc("Which fraction has a repeating decimal?", "⟦5¦12⟧", ["⟦5¦16⟧", "⟦5¦8⟧", "⟦5¦20⟧"], "12 = 2^{2} × 3 has the prime 3."),
  mc("The decimal 0.(7) as a fraction is", RF(0, "", "7"), ["⟦7¦10⟧", "⟦7¦100⟧", "⟦7¦90⟧"], "Let x = 0.(7); 10x − x = 7 gives x = ⟦7¦9⟧."),
  mc(`${RD(0, "", "27")} as a fraction in lowest terms is`, RF(0, "", "27"), ["⟦27¦100⟧", "⟦27¦10⟧", "⟦9¦100⟧"], "100x − x = 27, so x = ⟦27¦99⟧ = ⟦3¦11⟧."),
  mc(`${RD(0, "8", "3")} as a fraction in lowest terms is`, RF(0, "8", "3"), ["⟦83¦99⟧", "⟦83¦100⟧", "⟦8¦9⟧"], "One non-repeating and one repeating digit: ⟦83 − 8¦90⟧ = ⟦75¦90⟧ = ⟦5¦6⟧."),
  mc(`${RD(1, "", "6")} as a fraction in lowest terms is`, RF(1, "", "6"), ["⟦16¦10⟧", "⟦16¦99⟧", "⟦8¦5⟧"], "1 + ⟦6¦9⟧ = 1 ⟦2¦3⟧ = ⟦5¦3⟧."),
  mc(`${RD(2, "1", "8")} as a fraction in lowest terms is`, RF(2, "1", "8"), ["⟦218¦99⟧", "⟦218¦100⟧", "⟦21¦10⟧"], "2.1(8) = 2 + ⟦18 − 1¦90⟧ = 2 + ⟦17¦90⟧ = ⟦197¦90⟧."),
  mc("The square root of 2 is", "irrational", ["rational", "an integer", "terminating"], "It is not a ratio of integers."),
  mc("Which of the following is irrational?", "√20", ["√25", "√36", "√49"], "20 is not a perfect square."),
  mc("The length of the diagonal of a square of side 3 units is", "3√2 units", ["6 units", "√3 units", "9 units"], "d^{2} = 9 + 9 = 18, so d = 3√2."),
  mc("A right triangle has legs 3 and 4. Its hypotenuse is", "5", ["7", "√7", "12"], "9 + 16 = 25."),
  mc("In the square root spiral, the hypotenuse of the triangle with legs √3 and 1 is", "2", ["√3", "√4 + 1", "4"], "3 + 1 = 4, so the hypotenuse is 2."),
  ar("√3 is irrational.", "If 3 divides p^{2}, then 3 divides p, and this leads to p and q having a common factor 3.", 0, "That is the contradiction used in the proof."),
  mc("Mādhava's series for π has terms that are", "alternately added and subtracted", ["all added", "all subtracted", "all equal"], "π = 4 × (1 − ⟦1¦3⟧ + ⟦1¦5⟧ − ...)."),
  mc("Which statement about π is correct?", "It is irrational and has a decimal expansion that never ends or repeats", ["It is exactly ⟦22¦7⟧", "It is exactly 3.14", "It is rational"], "⟦22¦7⟧ and 3.14 are only approximations."),
  mc("The decimal 0.(142857) is the expansion of", "⟦1¦7⟧", ["⟦1¦14⟧", "⟦1¦9⟧", "⟦142857¦100⟧"], "1 divided by 7."),
  mc("142857 × 4 equals", String(142857 * 4), ["571482", "428571", "857142"], "The digits rotate."),
  ar("Between any two rational numbers there are infinitely many rational numbers.", "The average of two rational numbers lies between them, and the averaging can go on for ever.", 0, "Each average gives a new rational number."),
  mc("Which statement is true?", "Every integer is a rational number", ["Every rational number is an integer", "Every irrational number is an integer", "Every natural number is irrational"], "n = ⟦n¦1⟧."),
  mc("Which number is a real number but not rational?", "√5", ["⟦5¦3⟧", "−5", "0.5"], "√5 is irrational."),
  // ───────────── LEVEL 3 ─────────────
  mc(`${RD(0, "36", "45")} as a fraction in lowest terms is`, RF(0, "36", "45"), ["⟦3645¦9999⟧", "⟦3645¦10000⟧", "⟦81¦99⟧"], "100x = 36.(45) and 10000x = 3645.(45); 9900x = 3609."),
  mc(`${RD(3, "", "142857")} as a fraction in lowest terms is`, RF(3, "", "142857"), ["⟦3142857¦999999⟧", "⟦22¦7⟧ + 1", "⟦31¦10⟧"], "3 + ⟦1¦7⟧ = ⟦22¦7⟧."),
  mc(`The sum ${RD(0, "", "4")} + ${RD(0, "", "5")} is`, "1", ["⟦9¦99⟧", "⟦9¦10⟧", "⟦9¦100⟧"], "⟦4¦9⟧ + ⟦5¦9⟧ = 1."),
  mc("The sum 0.(36) + 0.(63) equals", "1", ["⟦99¦100⟧", "⟦9¦10⟧", "⟦3¦11⟧"], "⟦4¦11⟧ + ⟦7¦11⟧ = 1."),
  mc("The number of decimal places in ⟦11¦640⟧ is", "7", ["3", "6", "9"], "640 = 2^{7} × 5; multiply by 5^{6}: ⟦11 × 15625¦10^{7}⟧ = 0.0171875."),
  mc("The number of decimal places in ⟦3¦1250⟧ is", "4", ["3", "5", "6"], "1250 = 2 × 5^{4}; the larger power is 4: 0.0024."),
  mc("The fraction ⟦7¦2^{3} × 5^{2} × 3⟧ has a decimal that", "repeats", ["terminates after 3 places", "terminates after 5 places", "is irrational"], "The factor 3 in the denominator makes it repeat."),
  mc("For which value of n does ⟦1¦n⟧ terminate?", "n = 40", ["n = 21", "n = 30", "n = 33"], "40 = 2^{3} × 5; the others have the factor 3."),
  mc("The length of the repeating block of ⟦1¦17⟧ is", "16", ["6", "8", "17"], "⟦1¦17⟧ = 0.(0588235294117647)."),
  mc("The simplest form of ⟦1¦√3 + √2⟧ is", "√3 − √2", ["√3 + √2", "⟦√3 − √2¦5⟧", "1"], "Multiply by √3 − √2: the denominator becomes 3 − 2 = 1."),
  mc("The simplest form of ⟦2¦√7 − √5⟧ is", "√7 + √5", ["√7 − √5", "⟦√7 + √5¦2⟧", "2"], "The denominator becomes (7 − 5) = 2, which cancels the 2 on the top."),
  mc("(√5 + √3)^{2} equals", "8 + 2√15", ["8", "5 + 3 = 8 only", "2√15"], "5 + 3 + 2√15."),
  mc("(√7 + 2)(√7 − 2) equals", "3", ["5", "9", "√7"], "7 − 4 = 3."),
  mc("√2 × √8 equals", "4", ["√10", "16", "2√2"], "√16 = 4."),
  mc("√18 ÷ √2 equals", "3", ["9", "√16", "√9 + √2"], "√9 = 3."),
  mc("Which of these is rational?", "(2 + √3)(2 − √3)", ["2 + √3", "2√3", "⟦1¦√3⟧"], "4 − 3 = 1."),
  mc("The sum of a rational number and an irrational number is", "irrational", ["rational", "an integer", "zero"], "If the sum were rational, the irrational number would be a difference of rationals."),
  mc("If a = 2 + √3, then a + ⟦1¦a⟧ equals", "4", ["2 + √3", "2√3", "7"], "⟦1¦2 + √3⟧ = 2 − √3, so the sum is 4."),
  mc("A rational number whose decimal expansion terminates after 3 places in lowest form has a denominator that divides", "10^{3}", ["10^{4}", "3 × 10^{3}", "7"], "Its decimal is ⟦p¦10^{3}⟧ before reduction."),
  mc("How many rational numbers can be found between ⟦1¦5⟧ and ⟦1¦4⟧ of the form ⟦k¦100⟧?", "4", ["5", "3", "0"], "⟦20¦100⟧ and ⟦25¦100⟧: k = 21, 22, 23, 24."),
  mc("The smallest positive integer n so that ⟦1¦n⟧ has a 2-digit repeating block is", "11", ["3", "7", "9"], "⟦1¦11⟧ = 0.(09)."),
  mc("The product ⟦1¦2⟧ × ⟦2¦3⟧ × ⟦3¦4⟧ × ⟦4¦5⟧ equals", F(1, 5), ["⟦1¦4⟧", "⟦4¦5⟧", "⟦1¦2⟧"], "The middle numbers cancel, leaving ⟦1¦5⟧."),
  mc("If ⟦x¦9⟧ + ⟦x¦6⟧ = 5, then x equals", "18", ["9", "6", "15"], "⟦2x + 3x¦18⟧ = 5 gives 5x = 90, so x = 18."),
  ar("The decimal 0.(9) is not equal to 1.", "A terminating decimal also has a form with repeating 9s, so some decimal forms are not unique.", 3, "A is false: 0.(9) = 1 exactly. R is a true statement."),
  mc("Which statement is false?", "The sum of two irrational numbers is always irrational", ["The sum of two rational numbers is rational", "The product of two rational numbers is rational", "The reciprocal of a non-zero rational number is rational"], "√2 + (−√2) = 0 is rational."),
  mc("Which of the following is NOT closed under division by non-zero numbers?", "the integers", ["the rational numbers", "the non-zero rational numbers", "the non-zero real numbers"], "1 ÷ 2 is not an integer."),
  mc("The decimal 0.1010010001... (the number of zeros grows by one each time) is", "irrational", ["rational with a block 10", "rational with a block 100", "terminating"], "No block repeats."),
  mc("The sum 0.(142857) + 0.(857142) equals", "1", ["⟦999999¦1000000⟧", "⟦2¦7⟧", "⟦6¦49⟧"], "⟦1¦7⟧ + ⟦6¦7⟧ = 1."),
  mc("A rational number ⟦p¦q⟧ in lowest terms has a terminating decimal. Which can q be?", "125", ["21", "66", "1001"], "125 = 5^{3} has only the prime 5."),
  mc("The smallest natural number n for which ⟦n¦2^{2} × 3 × 5⟧ terminates is", "3", ["1", "2", "5"], "n must cancel the factor 3."),
  ar("The number 2√2 is irrational.", "The product of a non-zero rational number and an irrational number is irrational.", 0, "2 is rational and √2 is irrational."),
  mc("The decimal 0.(009) as a fraction in lowest terms is", RF(0, "", "009"), ["⟦9¦1000⟧", "⟦9¦100⟧", "⟦1¦9⟧"], "⟦9¦999⟧ = ⟦1¦111⟧."),
  mc("If 0.(ab) = ⟦7¦33⟧ then the two-digit number ab is", "21", ["7", "33", "12"], "⟦7¦33⟧ = ⟦21¦99⟧."),
  mc(`${RD(0, "", "1")} + ${RD(0, "", "2")} + ${RD(0, "", "3")} as a fraction is`, F(6, 9), ["⟦6¦99⟧", "⟦6¦10⟧", "⟦1¦6⟧"], "⟦1¦9⟧ + ⟦2¦9⟧ + ⟦3¦9⟧ = ⟦6¦9⟧ = ⟦2¦3⟧."),
  mc("A square has an area of 50 square units. Its side is", "5√2 units", ["25 units", "10 units", "√25 units"], "√50 = 5√2, an irrational number."),
  mc("The perimeter of a square of side √8 + √2 is", "12√2", ["6√2", "10√2", "4√10"], "Side = 2√2 + √2 = 3√2; perimeter 4 × 3√2 = 12√2."),
  mc("The area of a rectangle with sides (3 + √2) and (3 − √2) is", "7", ["9", "5", "3 + √2"], "9 − 2 = 7."),
  mc("The value of ⟦1¦1 + √2⟧ + ⟦1¦√2 + √3⟧ + ⟦1¦√3 + 2⟧ is", "1", ["√2", "3", "2√3"], "Each term rationalises to a difference: (√2 − 1) + (√3 − √2) + (2 − √3) = 1."),
  mc("If x = ⟦1¦√3 − √2⟧, then x − ⟦1¦x⟧ equals", "2√2", ["2", "√3", "0"], "x = √3 + √2 and ⟦1¦x⟧ = √3 − √2, so x − ⟦1¦x⟧ = 2√2."),
  mc("The repeating decimal 2.(285714) is equal to", F(16, 7), ["⟦2285714¦999999⟧", "⟦285714¦1000000⟧", "⟦22¦7⟧ + 2"], "2 + ⟦285714¦999999⟧ = 2 + ⟦2¦7⟧ = ⟦16¦7⟧."),
  mc("How many integers lie strictly between √50 and √200?", "7", ["6", "8", "10"], "7.07 to 14.14: the integers are 8, 9, 10, 11, 12, 13, 14, which is 7."),
  mc("The value of √(6 + √(6 + √(6 + ...))) (the root goes on for ever) is", "3", ["6", "2", "√6"], "x^{2} = 6 + x gives x = 3."),
  mc("For two different rational numbers a and b, which expression is always a rational number between them?", "⟦a + b¦2⟧", ["√(ab)", "a × b", "a − b"], "The average of two rationals is rational and lies between them."),
  ar("⟦1¦8⟧ has a terminating decimal.", "0.125 has 3 decimal places.", 1, "Both are true; the reason is that 8 has only the prime factor 2."),
  ar("π is an irrational number.", "π = ⟦22¦7⟧ exactly.", 2, "⟦22¦7⟧ is only an approximation, so R is false."),
  ar("0.(45) = ⟦5¦11⟧.", "In 0.(45) only the digit 4 repeats.", 2, "Both digits 4 and 5 repeat, so R is false; A is true."),
  ar("√2 + √3 is an irrational number.", "√2 and √3 are irrational numbers.", 1, "Both are true, but the sum of two irrational numbers can be rational (√2 + (−√2) = 0), so R does not explain A."),
  mc("The number of irrational numbers between 1 and 2 is", "infinite", ["0", "1", "100"], "For example 1 + ⟦√2¦n⟧ for n = 4, 5, 6, ..."),
  mc("A rational number lies between √2 and √3. It is", "1.5", ["1.8", "1.4", "1.9"], "√2 = 1.414... and √3 = 1.732..., and 1.5 lies between them while 1.4, 1.8 and 1.9 do not."),
];

export const WN9_SELF_ASSESSMENT: QuizQuestion[] = S.map((q, i) => ({ ...q, id: i + 1 }));
