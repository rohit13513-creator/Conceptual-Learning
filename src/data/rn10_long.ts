import type { LongQuestion } from "../types-custom";
import { u } from "./rn10Util";

// Class X Maths, Real Numbers: 20 five-mark questions with parts, easiest first. Every marking scheme adds up to 5.

let a = 0;
const L = (question: string, markingScheme: string[], answerParts: [string, string][], diagram?: string): LongQuestion => ({
  id: ++a, question: u(question), markingScheme: markingScheme.map(u), answerParts: answerParts.map(([part, text]) => ({ part: u(part), text: u(text) })), diagram,
});

/** a full "√p is irrational" answer for a prime p */
const root = (p: number): LongQuestion => L(`(a) State the theorem about a prime p that divides a^2. (b) Using it, prove that √${p} is irrational.`,
  ["(a) Statement: 1 mark", "(b) Assumption with coprime a and b: 1 mark", `(b) ${p} divides a: 1 mark`, `(b) ${p} divides b: 1 mark`, "(b) Contradiction and conclusion: 1 mark"],
  [["(a)", "If p is a prime and p divides a^2, then p divides a, where a is a positive integer."],
    ["(b)", `Let √${p} = a/b with a, b coprime and b ≠ 0. Then ${p}b^2 = a^2, so ${p} divides a. Put a = ${p}c: ${p}b^2 = ${p * p}c^2, so b^2 = ${p}c^2 and ${p} divides b. A common factor ${p} contradicts that a and b are coprime. Hence √${p} is irrational.`]]);

export const RN10_LONG: LongQuestion[] = [
  L("(a) State the Fundamental Theorem of Arithmetic. (b) Write 32760 as a product of primes with a factor tree. (c) How many different primes occur?",
    ["(a) Statement: 1 mark", "(b) Factor tree: 2 marks", "(b) Product of powers: 1 mark", "(c) Number of primes: 1 mark"],
    [["(a)", "Every composite number can be expressed as a product of primes, uniquely apart from the order of the factors."], ["(b)", "32760 = 2 × 16380 = 2 × 2 × 8190 = 2 × 2 × 2 × 4095, and 4095 = 3 × 3 × 5 × 7 × 13. So 32760 = 2^3 × 3^2 × 5 × 7 × 13."], ["(c)", "Five: 2, 3, 5, 7 and 13."]], "rn_tree"),
  L("(a) Find the HCF and LCM of 336 and 54 by prime factorisation. (b) Verify that HCF × LCM = product of the two numbers.",
    ["(a) Factorisation: 1 mark", "(a) HCF: 1 mark", "(a) LCM: 1 mark", "(b) Verification: 2 marks"],
    [["(a)", "336 = 2^4 × 3 × 7 and 54 = 2 × 3^3. HCF = 2 × 3 = 6. LCM = 2^4 × 3^3 × 7 = 3024."], ["(b)", "6 × 3024 = 18144 and 336 × 54 = 18144. Verified."]]),
  L("For the numbers 6, 72 and 120: (a) find the HCF and LCM, (b) show that their product is not HCF × LCM.",
    ["(a) Factorisation: 1 mark", "(a) HCF: 1 mark", "(a) LCM: 1 mark", "(b) Both values: 1 mark", "(b) Conclusion: 1 mark"],
    [["(a)", "6 = 2 × 3, 72 = 2^3 × 3^2, 120 = 2^3 × 3 × 5. HCF = 6 and LCM = 360."], ["(b)", "6 × 72 × 120 = 51840, while 6 × 360 = 2160. So the two-number rule does not hold for three numbers."]]),
  L("(a) Explain why 4^n can never end with the digit 0. (b) Explain why 7 × 11 × 13 + 13 is composite. (c) Can 12^n end with 0 or 5?",
    ["(a) Explanation: 2 marks", "(b) Explanation: 2 marks", "(c) Answer with reason: 1 mark"],
    [["(a)", "4^n = (2^2)^n, so 2 is its only prime factor. A number ending in 0 needs 5 also, so it is not possible."], ["(b)", "7 × 11 × 13 + 13 = 13 × (77 + 1) = 13 × 78, so it has a factor other than 1 and itself."], ["(c)", "Neither: it has no factor 5, and it is even."]]),
  root(2),
  root(3),
  root(5),
  L("Given that √5 is irrational, (a) prove that 3 + 2√5 is irrational. (b) State whether 3 + 2√5 + (3 − 2√5) is rational.",
    ["(a) Assumption: 1 mark", "(a) Isolating √5: 2 marks", "(a) Contradiction and conclusion: 1 mark", "(b) Answer: 1 mark"],
    [["(a)", "Let 3 + 2√5 = a/b with a, b coprime and b ≠ 0. Then 2√5 = (a − 3b)/b and √5 = (a − 3b)/(2b), which is rational. This contradicts that √5 is irrational. Hence 3 + 2√5 is irrational."], ["(b)", "The sum is 6, which is rational."]]),
  L("Two ropes are 24 m and 36 m long, and three planks are 42 m, 49 m and 63 m long. (a) Find the longest equal pieces for the ropes. (b) Find the longest equal pieces for the planks and the number of pieces.",
    ["(a) HCF of the ropes: 2 marks", "(b) HCF of the planks: 1.5 marks", "(b) Number of pieces: 1.5 marks"],
    [["(a)", "HCF (24, 36) = 12, so each piece is 12 m."], ["(b)", "HCF (42, 49, 63) = 7 m. Pieces = 6 + 7 + 9 = 22."]]),
  L("A rectangular field is 90 m by 120 m. Poles are fixed along its boundary at equal and greatest possible distances, with a pole at every corner. (a) Find the distance. (b) Find the number of poles. (c) Why is the HCF used?",
    ["(a) Distance: 2 marks", "(b) Perimeter: 1 mark", "(b) Poles: 1 mark", "(c) Reason: 1 mark"],
    [["(a)", "HCF (90, 120) = 30 m."], ["(b)", "Perimeter = 420 m, so poles = 420 ÷ 30 = 14."], ["(c)", "The gap must divide both sides exactly and be as large as possible."]]),
  L("A floor is 18 m 72 cm long and 13 m 20 cm wide. (a) Find the side of the largest square tile that covers it exactly. (b) Find the number of tiles.",
    ["(a) Change to cm: 1 mark", "(a) HCF: 2 marks", "(b) Tiles along each side: 1 mark", "(b) Total: 1 mark"],
    [["(a)", "1872 cm and 1320 cm. HCF = 24 cm."], ["(b)", "1872 ÷ 24 = 78 and 1320 ÷ 24 = 55, so 78 × 55 = 4290 tiles."]]),
  L("(a) Find the side of the largest identical cubes cut from a block 60 cm × 48 cm × 36 cm and their number. (b) Find the side of the smallest cube built from bricks of 12 cm × 8 cm × 6 cm and the number of bricks.",
    ["(a) Side: 1.5 marks", "(a) Number of cubes: 1 mark", "(b) Side: 1.5 marks", "(b) Number of bricks: 1 mark"],
    [["(a)", "HCF (60, 48, 36) = 12 cm. Cubes = 5 × 4 × 3 = 60."], ["(b)", "LCM (12, 8, 6) = 24 cm. Bricks = 2 × 3 × 4 = 24."]], "rn_tiles"),
  L("Three people walk with steps of 40 cm, 42 cm and 45 cm. (a) Find the least distance each should walk so that all cover it in complete steps. (b) How many steps does each take?",
    ["(a) Factorisation: 1 mark", "(a) LCM: 2 marks", "(b) Steps: 2 marks"],
    [["(a)", "40 = 2^3 × 5, 42 = 2 × 3 × 7, 45 = 3^2 × 5. LCM = 2520 cm = 25.2 m."], ["(b)", "2520 ÷ 40 = 63, 2520 ÷ 42 = 60 and 2520 ÷ 45 = 56 steps."]]),
  L("Six bells toll at intervals of 2, 4, 6, 8, 10 and 12 seconds and start together. (a) After how long do they toll together again? (b) How many times do they toll together in 30 minutes?",
    ["(a) LCM: 2 marks", "(b) 30 minutes in seconds: 1 mark", "(b) Count including the start: 2 marks"],
    [["(a)", "LCM = 120 s, that is, after 2 minutes."], ["(b)", "1800 ÷ 120 = 15, and adding the first toll gives 16 times."]]),
  L("(a) Find the greatest number that divides 1305, 4665 and 6905 leaving the same remainder in each case. (b) Find that remainder.",
    ["(a) Differences: 2 marks", "(a) HCF: 2 marks", "(b) Remainder: 1 mark"],
    [["(a)", "Differences: 3360, 2240 and 5600. HCF = 1120."], ["(b)", "1305 − 1120 = 185."]]),
  L("The sum of two numbers is 216 and their HCF is 27. (a) Write the numbers in terms of coprime numbers. (b) Find all possible pairs. (c) Find the LCM of each pair.",
    ["(a) Form: 1 mark", "(b) Coprime pairs: 2 marks", "(c) LCMs: 2 marks"],
    [["(a)", "27a and 27b, with a and b coprime and a + b = 8."], ["(b)", "(a, b) = (1, 7) or (3, 5), giving 27 and 189, or 81 and 135."], ["(c)", "189 and 405."]]),
  L("A group of students can stand in rows of 6, 8 or 10 with none left over. (a) Find the least such number. (b) Find the least such number that is also a perfect square.",
    ["(a) LCM: 2 marks", "(b) Odd powers identified: 1 mark", "(b) Multiplier: 1 mark", "(b) Answer: 1 mark"],
    [["(a)", "LCM = 2^3 × 3 × 5 = 120."], ["(b)", "2, 3 and 5 have odd powers, so multiply by 30: 120 × 30 = 3600 = 60^2."]]),
  L("Given that √2 is irrational, (a) prove that √2 + √3 is irrational. (b) Give an example of two irrationals whose sum is rational.",
    ["(a) Assumption: 1 mark", "(a) Squaring: 1 mark", "(a) √2 made rational: 1 mark", "(a) Conclusion: 1 mark", "(b) Example: 1 mark"],
    [["(a)", "Let √2 + √3 = r, a non-zero rational. Then 3 = (r − √2)^2 = r^2 − 2r√2 + 2, so √2 = (r^2 − 1)/(2r), which is rational. This is a contradiction, so √2 + √3 is irrational."], ["(b)", "2 + √3 and 2 − √3, whose sum is 4."]]),
  L("Eggs in a basket leave 1 over when counted in 2s, 3s, 4s, 5s or 6s, but none over when counted in 7s. (a) Write the form of the number. (b) Find the least number of eggs.",
    ["(a) LCM: 1 mark", "(a) Form 60k + 1: 1 mark", "(b) Testing values of k: 2 marks", "(b) Answer: 1 mark"],
    [["(a)", "LCM (2, 3, 4, 5, 6) = 60, so the number is 60k + 1."], ["(b)", "k = 1 to 4 give 61, 121, 181 and 241, none divisible by 7. k = 5 gives 301 = 7 × 43."]]),
  L("(a) Prove that if a prime p divides a^2, then p divides a. (b) Give an example to show that this need not hold if p is not a prime.",
    ["(a) Prime factorisation of a: 1 mark", "(a) Factorisation of a^2: 1 mark", "(a) Use of uniqueness: 1 mark", "(a) Conclusion: 1 mark", "(b) Example: 1 mark"],
    [["(a)", "Write a as a product of primes. Then a^2 is the product of the same primes, each twice. By uniqueness, these are the only primes in a^2. So if p divides a^2, p is one of the primes of a, and p divides a."], ["(b)", "4 divides 36 = 6^2, but 4 does not divide 6."]]),
];
