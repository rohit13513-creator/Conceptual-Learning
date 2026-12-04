import type { ShortQuestion } from "../types-custom";
import { u } from "./rn10Util";

// Class X Maths, Real Numbers: 40 two-mark questions and 20 three-mark questions, in order of difficulty (easiest first).
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });

export const RN10_VERY_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  v("State the Fundamental Theorem of Arithmetic.", "Every composite number can be expressed as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.", ["Every composite number is a product of primes", "The factorisation is unique apart from order"]),
  v("Express 140 as a product of its prime factors.", "140 = 2 × 70 = 2 × 2 × 35, so 140 = 2^2 × 5 × 7.", ["Factorisation steps", "Answer in powers"]),
  v("Express 156 as a product of its prime factors.", "156 = 2 × 78 = 2 × 2 × 39, so 156 = 2^2 × 3 × 13.", ["Factorisation steps", "Answer in powers"]),
  v("Express 3825 as a product of its prime factors.", "3825 = 3 × 3 × 425 and 425 = 5 × 5 × 17, so 3825 = 3^2 × 5^2 × 17.", ["Factorisation steps", "Answer in powers"]),
  v("Express 7429 as a product of its prime factors.", "7429 = 17 × 437 and 437 = 19 × 23, so 7429 = 17 × 19 × 23.", ["First factor 17", "All three primes"]),
  v("Find the HCF and LCM of 6 and 20.", "6 = 2 × 3 and 20 = 2^2 × 5. HCF = 2 and LCM = 2^2 × 3 × 5 = 60.", ["HCF", "LCM"]),
  v("Find the HCF and LCM of 24 and 36.", "24 = 2^3 × 3 and 36 = 2^2 × 3^2. HCF = 12 and LCM = 72.", ["HCF", "LCM"]),
  v("Given HCF (96, 404) = 4, find LCM (96, 404).", "LCM = (96 × 404) ÷ 4 = 9696.", ["Product rule", "Answer 9696"]),
  v("The HCF of two numbers is 16 and their product is 3072. Find their LCM.", "LCM = 3072 ÷ 16 = 192.", ["Product rule", "Answer 192"]),
  v("Find the HCF and LCM of 12, 15 and 21.", "12 = 2^2 × 3, 15 = 3 × 5 and 21 = 3 × 7. HCF = 3 and LCM = 420.", ["HCF", "LCM"]),
  v("Find the HCF and LCM of 8, 9 and 25.", "8 = 2^3, 9 = 3^2, 25 = 5^2. HCF = 1 and LCM = 1800.", ["HCF", "LCM"]),
  v("Find the HCF and LCM of 17, 23 and 29.", "All three are primes, so HCF = 1 and LCM = 17 × 23 × 29 = 11339.", ["HCF", "LCM"]),
  v("Find the HCF and LCM of 336 and 54.", "336 = 2^4 × 3 × 7 and 54 = 2 × 3^3. HCF = 6 and LCM = 3024.", ["HCF", "LCM"]),
  v("Explain why 7 × 11 × 13 + 13 is a composite number.", "7 × 11 × 13 + 13 = 13 × (77 + 1) = 13 × 78. It has the factor 13 besides 1 and itself.", ["Taking 13 common", "Conclusion"]),
  v("Explain why 3 × 5 × 7 + 7 is a composite number.", "3 × 5 × 7 + 7 = 7 × (15 + 1) = 7 × 16. It has the factor 7 besides 1 and itself.", ["Taking 7 common", "Conclusion"]),
  // ── level 2 ──
  v("Check whether 6^n can end with the digit 0 for any natural number n.", "6^n = 2^n × 3^n. A number ending in 0 needs the prime 5, which is not present, so it cannot.", ["Prime factors of 6^n", "No factor 5"]),
  v("Check whether 4^n can end with the digit 0 for any natural number n.", "4^n = (2^2)^n has only the prime 2. Without 5 it cannot end with 0.", ["Prime factors of 4^n", "No factor 5"]),
  v("Write the number of different prime factors of 32760 and name them.", "32760 = 2^3 × 3^2 × 5 × 7 × 13, so there are five: 2, 3, 5, 7 and 13.", ["Factorisation", "Five primes named"], "rn_tree"),
  v("Find the values of x and y in the factor tree shown.", "y = 3 × 35 = 105, and x = 2 × 210 = 420.", ["y = 105", "x = 420"], "rn_q_tree"),
  v("From the Venn diagram of the prime factors of A and B, find HCF (A, B) and LCM (A, B).", "HCF = 3 × 5 = 15 and LCM = 2 × 7 × 3 × 5 × 11 = 2310.", ["HCF = 15", "LCM = 2310"], "rn_q_venn"),
  v("The HCF of two numbers is 9 and their LCM is 360. One number is 45. Find the other.", "Other number = (9 × 360) ÷ 45 = 72.", ["Product rule", "Answer 72"]),
  v("Can two numbers have HCF 18 and LCM 380? Give a reason.", "No. The HCF of two numbers must divide their LCM, and 18 does not divide 380.", ["Answer no", "Reason"]),
  v("If p is a prime number, find the HCF and LCM of p and p^2.", "HCF = p (smallest power) and LCM = p^2 (greatest power).", ["HCF", "LCM"]),
  v("Find the HCF and LCM of 2^3 × 3^2 × 5 and 2^2 × 3^3 × 7.", "HCF = 2^2 × 3^2 = 36. LCM = 2^3 × 3^3 × 5 × 7 = 7560.", ["HCF", "LCM"]),
  v("Two tankers hold 850 litres and 680 litres of oil. Find the greatest capacity of a container that measures both exactly.", "850 = 2 × 5^2 × 17 and 680 = 2^3 × 5 × 17. HCF = 170, so 170 litres.", ["Factorisation", "170 litres"]),
  v("Three bells ring at intervals of 6, 8 and 12 minutes. If they ring together at 9:00 a.m., when will they next ring together?", "LCM (6, 8, 12) = 24, so they next ring together at 9:24 a.m.", ["LCM = 24", "Time 9:24 a.m."]),
  v("Find the greatest number of students among whom 1001 pens and 910 pencils can be shared equally.", "1001 = 7 × 11 × 13 and 910 = 2 × 5 × 7 × 13. HCF = 91 students.", ["Factorisation", "91 students"]),
  v("Find the least number of students who can stand in rows of 9, 12 or 15 with none left over.", "LCM (9, 12, 15) = 2^2 × 3^2 × 5 = 180.", ["Factorisation", "180"]),
  // ── level 3 ──
  v("Find the largest number that divides 70 and 125, leaving remainders 5 and 8 respectively.", "70 − 5 = 65 and 125 − 8 = 117. HCF (65, 117) = 13.", ["Subtract the remainders", "HCF = 13"]),
  v("Find the smallest number which leaves remainder 5 when divided by 12, 15 and 20.", "LCM (12, 15, 20) = 60, so the number is 60 + 5 = 65.", ["LCM = 60", "Number 65"]),
  v("Find the smallest number which, decreased by 3, is divisible by 14, 28, 36 and 45.", "LCM = 1260, so the number is 1260 + 3 = 1263.", ["LCM = 1260", "Number 1263"]),
  v("Find the least number which, divided by 4, 5 and 6, leaves remainders 3, 4 and 5 respectively.", "Each remainder is 1 less than the divisor, so the number is LCM (4, 5, 6) − 1 = 59.", ["Common shortfall of 1", "Number 59"]),
  v("Two numbers are in the ratio 3 : 4 and their LCM is 180. Find them.", "Let them be 3k and 4k. LCM = 12k = 180, so k = 15: the numbers are 45 and 60.", ["k = 15", "Numbers 45 and 60"]),
  v("Is √2 × √8 rational or irrational? Justify.", "√2 × √8 = √16 = 4, which is rational.", ["Value 4", "Rational"]),
  v("Classify (2 + √3)(2 − √3) as rational or irrational and justify.", "It equals 4 − 3 = 1, which is rational.", ["Value 1", "Rational"]),
  v("Give two irrational numbers whose sum is rational and two whose product is rational.", "Sum: (2 + √3) + (2 − √3) = 4. Product: √3 × √12 = 6.", ["Example for the sum", "Example for the product"]),
  v("Is 12^n able to end with the digit 5 for any natural number n? Give a reason.", "No. 12^n is even, while a number ending in 5 is odd.", ["Answer no", "Reason"]),
  v("Find the number of rows of equal length needed to plant 63 rose, 45 marigold and 36 lily plants, one kind in a row, using the fewest rows.", "Plants per row = HCF (63, 45, 36) = 9. Rows = 7 + 5 + 4 = 16.", ["HCF = 9", "16 rows"]),
  v("Find the side of the smallest square made with rectangular tiles of 16 cm by 20 cm, and the number of tiles.", "Side = LCM (16, 20) = 80 cm. Tiles = 5 × 4 = 20.", ["Side 80 cm", "20 tiles"]),
  v("Show that 9 + 6√2 + 2 is an irrational number, given that √2 is irrational.", "It equals 11 + 6√2. 6√2 is irrational (non-zero rational times irrational), and adding 11 keeps it irrational.", ["Simplify to 11 + 6√2", "Reason"]),
];

export const RN10_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  s("Find the HCF and LCM of 26 and 91 and verify that HCF × LCM = product of the numbers.", "26 = 2 × 13 and 91 = 7 × 13. HCF = 13, LCM = 182. 13 × 182 = 2366 = 26 × 91.", ["Factorisation: 1 mark", "HCF and LCM: 1 mark", "Verification: 1 mark"]),
  s("Find the HCF and LCM of 510 and 92 and verify the product rule.", "510 = 2 × 3 × 5 × 17 and 92 = 2^2 × 23. HCF = 2, LCM = 23460. 2 × 23460 = 46920 = 510 × 92.", ["Factorisation: 1 mark", "HCF and LCM: 1 mark", "Verification: 1 mark"]),
  s("Find the HCF and LCM of 6, 72 and 120. Is their product equal to HCF × LCM?", "6 = 2 × 3, 72 = 2^3 × 3^2, 120 = 2^3 × 3 × 5. HCF = 6, LCM = 360. 6 × 360 = 2160, while 6 × 72 × 120 = 51840, so no.", ["Factorisation: 1 mark", "HCF and LCM: 1 mark", "Comparison: 1 mark"]),
  s("Explain why 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 is a composite number.", "Taking 5 common, it is 5 × (1008 + 1) = 5 × 1009. So it has the factor 5 besides 1 and itself.", ["Taking 5 common: 1 mark", "5 × 1009: 1 mark", "Conclusion: 1 mark"]),
  s("Sonia takes 18 minutes and Ravi 12 minutes for one round of a circular path. When will they meet again at the start, and how many rounds will each have made?", "LCM (18, 12) = 36 minutes. Sonia makes 36 ÷ 18 = 2 rounds and Ravi 36 ÷ 12 = 3 rounds.", ["LCM = 36: 1 mark", "Meeting time: 1 mark", "Rounds of each: 1 mark"], "rn_track"),
  s("A fruit seller has 60 apples, 84 oranges and 108 mangoes. They are packed in boxes of equal number, one kind in a box. Find the least number of boxes.", "HCF (60, 84, 108) = 12 fruits in a box. Boxes = 5 + 7 + 9 = 21.", ["HCF = 12: 1 mark", "Boxes of each kind: 1 mark", "Total 21: 1 mark"]),
  // ── level 2 ──
  s("Prove that 3√2 is irrational, given that √2 is irrational.", "Let 3√2 = a/b with a, b coprime and b ≠ 0. Then √2 = a/(3b), a rational number. This contradicts that √2 is irrational. So 3√2 is irrational.", ["Assumption: 1 mark", "√2 = a/(3b): 1 mark", "Contradiction and conclusion: 1 mark"]),
  s("Prove that 5 − √3 is irrational, given that √3 is irrational.", "Let 5 − √3 = a/b with a, b coprime and b ≠ 0. Then √3 = (5b − a)/b, a rational number. This contradicts that √3 is irrational. So 5 − √3 is irrational.", ["Assumption: 1 mark", "√3 = (5b − a)/b: 1 mark", "Contradiction and conclusion: 1 mark"]),
  s("Prove that 1/√2 is irrational, given that √2 is irrational.", "Let 1/√2 = a/b with a, b coprime and non-zero. Then √2 = b/a, a rational number. This contradicts that √2 is irrational.", ["Assumption: 1 mark", "√2 = b/a: 1 mark", "Contradiction and conclusion: 1 mark"]),
  s("Prove that 6 + √2 is irrational, given that √2 is irrational.", "Let 6 + √2 = a/b with a, b coprime and b ≠ 0. Then √2 = (a − 6b)/b, a rational number. This contradicts that √2 is irrational.", ["Assumption: 1 mark", "√2 = (a − 6b)/b: 1 mark", "Contradiction and conclusion: 1 mark"]),
  s("Prove that 7√5 is irrational, given that √5 is irrational.", "Let 7√5 = a/b with a, b coprime and b ≠ 0. Then √5 = a/(7b), a rational number. This contradicts that √5 is irrational.", ["Assumption: 1 mark", "√5 = a/(7b): 1 mark", "Contradiction and conclusion: 1 mark"]),
  s("A room is 15 m 17 cm long and 9 m 2 cm wide. Find the side of the largest square tile that covers it exactly.", "1517 cm = 37 × 41 and 902 cm = 2 × 11 × 41. HCF = 41 cm.", ["Change to cm: 1 mark", "Factorisation: 1 mark", "Side 41 cm: 1 mark"]),
  s("Find the largest number that divides 1251, 9377 and 15628, leaving remainders 1, 2 and 3 respectively.", "Subtracting: 1250 = 2 × 5^4, 9375 = 3 × 5^5, 15625 = 5^6. HCF = 5^4 = 625.", ["Subtract the remainders: 1 mark", "Factorisation: 1 mark", "625: 1 mark"]),
  s("Find the smallest number which, increased by 17, is exactly divisible by both 520 and 468.", "520 = 2^3 × 5 × 13 and 468 = 2^2 × 3^2 × 13. LCM = 4680. The number is 4680 − 17 = 4663.", ["Factorisation: 1 mark", "LCM = 4680: 1 mark", "Number 4663: 1 mark"]),
  // ── level 3 ──
  s("Traffic lights at three crossings change after every 48 s, 72 s and 108 s. If they change together at 7:00 a.m., when will they next change together?", "48 = 2^4 × 3, 72 = 2^3 × 3^2, 108 = 2^2 × 3^3. LCM = 432 s = 7 min 12 s, so at 7:07:12 a.m.", ["Factorisation: 1 mark", "LCM = 432 s: 1 mark", "Time: 1 mark"]),
  s("The HCF and LCM of two numbers are 12 and 72, and their sum is 60. Find the numbers.", "Let them be 12a and 12b with a, b coprime. Then ab = 6 and a + b = 5, so a = 2, b = 3. The numbers are 24 and 36.", ["Form 12a and 12b: 1 mark", "ab = 6 and a + b = 5: 1 mark", "Numbers: 1 mark"]),
  s("Find the greatest 6-digit number exactly divisible by 24, 15 and 36.", "LCM = 360. 999999 leaves remainder 279 on division by 360, so the number is 999999 − 279 = 999720.", ["LCM = 360: 1 mark", "Remainder 279: 1 mark", "999720: 1 mark"]),
  s("Find the smallest number which leaves remainder 3 when divided by 5, 6, 7 or 8, but is exactly divisible by 9.", "LCM = 840, so the number is 840k + 3. k = 1 gives 843 (not divisible by 9); k = 2 gives 1683, which is.", ["LCM and form 840k + 3: 1 mark", "Trying k: 1 mark", "1683: 1 mark"]),
  s("Prove that (2 − √3)/5 is irrational, given that √3 is irrational.", "Let (2 − √3)/5 = a/b with a, b coprime and b ≠ 0. Then √3 = 2 − 5a/b = (2b − 5a)/b, a rational number. This contradicts that √3 is irrational.", ["Assumption: 1 mark", "√3 = (2b − 5a)/b: 1 mark", "Contradiction and conclusion: 1 mark"]),
  s("Prove that √6 is irrational.", "Let √6 = a/b with a, b coprime. Then 6b^2 = a^2, so 2 divides a; put a = 2c to get 3b^2 = 2c^2, so 2 divides b. A common factor 2 contradicts that a and b are coprime.", ["2 divides a: 1 mark", "2 divides b: 1 mark", "Contradiction and conclusion: 1 mark"]),
];
