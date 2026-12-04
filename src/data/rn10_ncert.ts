import type { NCERTSolvedQuestion } from "../types-custom";
import { u } from "./rn10Util";

// Solved textbook questions: Class X Maths (NCERT), Chapter 1 "Real Numbers". The two theorems that are asked in examinations, the solved
// examples 1 to 7 and Exercises 1.1 and 1.2, in the order of the book.

let n = 0;
const Q = (questionNumber: string, question: string, given: Record<string, string>, formulaUsed: string, derivationSteps: string[], finalAnswer: string, conceptualTip?: string, diagram?: string): NCERTSolvedQuestion => ({
  id: ++n, questionNumber, question: u(question), given: Object.fromEntries(Object.entries(given).map(([k, v]) => [u(k), u(v)])), formulaUsed: u(formulaUsed),
  derivationSteps: derivationSteps.map(u), finalAnswer: u(finalAnswer), conceptualTip: conceptualTip ? u(conceptualTip) : undefined, diagram, grade: "10th",
});

/** the steps of "√p is irrational" for a prime p */
const rootSteps = (p: number): string[] => [
  `Assume, to the contrary, that √${p} is rational.`,
  `Then √${p} = a/b, where a and b are coprime integers and b ≠ 0.`,
  `So b√${p} = a. Squaring both sides, ${p}b^2 = a^2.`,
  `So ${p} divides a^2, and hence ${p} divides a (a prime that divides a^2 also divides a).`,
  `Let a = ${p}c for some integer c. Then ${p}b^2 = ${p * p}c^2, so b^2 = ${p}c^2.`,
  `So ${p} divides b^2, and hence ${p} divides b.`,
  `Thus ${p} is a common factor of a and b. This contradicts the fact that a and b are coprime.`,
  `The contradiction has arisen because of the incorrect assumption that √${p} is rational.`,
];

export const RN10_NCERT_SOLVED: NCERTSolvedQuestion[] = [
  // ───────── section 1.2 ─────────
  Q("Factor tree (Section 1.2)", "Write 32760 as a product of its prime factors using a factor tree.", { "Number": "32760" }, "Fundamental Theorem of Arithmetic",
    ["32760 = 2 × 16380 = 2 × 2 × 8190 = 2 × 2 × 2 × 4095", "4095 = 3 × 1365 = 3 × 3 × 455", "455 = 5 × 91 = 5 × 7 × 13"], "32760 = 2^3 × 3^2 × 5 × 7 × 13", "Keep splitting until every branch ends in a prime.", "rn_tree"),
  Q("Example 1", "Consider the numbers 4^n, where n is a natural number. Check whether there is any value of n for which 4^n ends with the digit zero.", { "Number": "4^n" }, "A number ending in 0 is divisible by 10 = 2 × 5",
    ["If 4^n ended with 0, it would be divisible by 5, so its prime factorisation would contain 5.", "But 4^n = (2^2)^n, so the only prime in its factorisation is 2.", "The uniqueness part of the Fundamental Theorem of Arithmetic says that there are no other primes in it."], "There is no natural number n for which 4^n ends with the digit zero."),
  Q("Example 2", "Find the LCM and HCF of 6 and 20 by the prime factorisation method.", { "Numbers": "6 and 20" }, "HCF: smallest powers of the common primes; LCM: greatest powers of all the primes",
    ["6 = 2 × 3 and 20 = 2^2 × 5", "HCF = 2", "LCM = 2^2 × 3 × 5 = 60"], "HCF = 2, LCM = 60", "Check: 2 × 60 = 120 and 6 × 20 = 120."),
  Q("Example 3", "Find the HCF of 96 and 404 by the prime factorisation method. Hence, find their LCM.", { "Numbers": "96 and 404" }, "HCF × LCM = product of the two numbers",
    ["96 = 2^5 × 3 and 404 = 2^2 × 101", "HCF = 2^2 = 4", "LCM = (96 × 404) ÷ 4 = 9696"], "HCF = 4, LCM = 9696"),
  Q("Example 4", "Find the HCF and LCM of 6, 72 and 120 using the prime factorisation method.", { "Numbers": "6, 72 and 120" }, "HCF: smallest powers of the common primes; LCM: greatest powers of all the primes",
    ["6 = 2 × 3, 72 = 2^3 × 3^2, 120 = 2^3 × 3 × 5", "HCF = 2 × 3 = 6", "LCM = 2^3 × 3^2 × 5 = 360"], "HCF = 6, LCM = 360", "For three numbers the product is not HCF × LCM: 6 × 72 × 120 = 51840 but 6 × 360 = 2160."),
  // ───────── Exercise 1.1 ─────────
  Q("Exercise 1.1, Q1 (i)", "Express 140 as a product of its prime factors.", { "Number": "140" }, "Repeated division by primes",
    ["140 = 2 × 70 = 2 × 2 × 35", "35 = 5 × 7"], "140 = 2^2 × 5 × 7"),
  Q("Exercise 1.1, Q1 (ii)", "Express 156 as a product of its prime factors.", { "Number": "156" }, "Repeated division by primes",
    ["156 = 2 × 78 = 2 × 2 × 39", "39 = 3 × 13"], "156 = 2^2 × 3 × 13"),
  Q("Exercise 1.1, Q1 (iii)", "Express 3825 as a product of its prime factors.", { "Number": "3825" }, "Repeated division by primes",
    ["3825 = 3 × 1275 = 3 × 3 × 425", "425 = 5 × 85 = 5 × 5 × 17"], "3825 = 3^2 × 5^2 × 17"),
  Q("Exercise 1.1, Q1 (iv)", "Express 5005 as a product of its prime factors.", { "Number": "5005" }, "Repeated division by primes",
    ["5005 = 5 × 1001", "1001 = 7 × 143 = 7 × 11 × 13"], "5005 = 5 × 7 × 11 × 13"),
  Q("Exercise 1.1, Q1 (v)", "Express 7429 as a product of its prime factors.", { "Number": "7429" }, "Repeated division by primes",
    ["7429 is not divisible by 2, 3, 5, 7, 11 or 13.", "7429 = 17 × 437", "437 = 19 × 23"], "7429 = 17 × 19 × 23"),
  Q("Exercise 1.1, Q2 (i)", "Find the LCM and HCF of 26 and 91 and verify that LCM × HCF = product of the two numbers.", { "Numbers": "26 and 91" }, "LCM × HCF = product of the two numbers",
    ["26 = 2 × 13 and 91 = 7 × 13", "HCF = 13", "LCM = 2 × 7 × 13 = 182", "LCM × HCF = 182 × 13 = 2366", "Product of the numbers = 26 × 91 = 2366"], "HCF = 13, LCM = 182; verified."),
  Q("Exercise 1.1, Q2 (ii)", "Find the LCM and HCF of 510 and 92 and verify that LCM × HCF = product of the two numbers.", { "Numbers": "510 and 92" }, "LCM × HCF = product of the two numbers",
    ["510 = 2 × 3 × 5 × 17 and 92 = 2^2 × 23", "HCF = 2", "LCM = 2^2 × 3 × 5 × 17 × 23 = 23460", "LCM × HCF = 23460 × 2 = 46920", "Product of the numbers = 510 × 92 = 46920"], "HCF = 2, LCM = 23460; verified."),
  Q("Exercise 1.1, Q2 (iii)", "Find the LCM and HCF of 336 and 54 and verify that LCM × HCF = product of the two numbers.", { "Numbers": "336 and 54" }, "LCM × HCF = product of the two numbers",
    ["336 = 2^4 × 3 × 7 and 54 = 2 × 3^3", "HCF = 2 × 3 = 6", "LCM = 2^4 × 3^3 × 7 = 3024", "LCM × HCF = 3024 × 6 = 18144", "Product of the numbers = 336 × 54 = 18144"], "HCF = 6, LCM = 3024; verified."),
  Q("Exercise 1.1, Q3 (i)", "Find the LCM and HCF of 12, 15 and 21 by applying the prime factorisation method.", { "Numbers": "12, 15 and 21" }, "HCF: smallest powers of the common primes; LCM: greatest powers of all the primes",
    ["12 = 2^2 × 3, 15 = 3 × 5, 21 = 3 × 7", "HCF = 3", "LCM = 2^2 × 3 × 5 × 7 = 420"], "HCF = 3, LCM = 420"),
  Q("Exercise 1.1, Q3 (ii)", "Find the LCM and HCF of 17, 23 and 29 by applying the prime factorisation method.", { "Numbers": "17, 23 and 29" }, "HCF: smallest powers of the common primes; LCM: greatest powers of all the primes",
    ["All three numbers are primes.", "There is no common prime factor, so HCF = 1.", "LCM = 17 × 23 × 29 = 11339"], "HCF = 1, LCM = 11339"),
  Q("Exercise 1.1, Q3 (iii)", "Find the LCM and HCF of 8, 9 and 25 by applying the prime factorisation method.", { "Numbers": "8, 9 and 25" }, "HCF: smallest powers of the common primes; LCM: greatest powers of all the primes",
    ["8 = 2^3, 9 = 3^2, 25 = 5^2", "There is no common prime factor, so HCF = 1.", "LCM = 2^3 × 3^2 × 5^2 = 1800"], "HCF = 1, LCM = 1800"),
  Q("Exercise 1.1, Q4", "Given that HCF (306, 657) = 9, find LCM (306, 657).", { "HCF": "9", "Numbers": "306 and 657" }, "LCM = (product of the numbers) ÷ HCF",
    ["LCM = (306 × 657) ÷ 9", "306 ÷ 9 = 34", "LCM = 34 × 657 = 22338"], "LCM (306, 657) = 22338"),
  Q("Exercise 1.1, Q5", "Check whether 6^n can end with the digit 0 for any natural number n.", { "Number": "6^n" }, "A number ending in 0 is divisible by 2 and by 5",
    ["6^n = (2 × 3)^n = 2^n × 3^n", "The only primes in the factorisation of 6^n are 2 and 3.", "By the uniqueness of prime factorisation, 5 cannot be a factor of 6^n."], "No, 6^n cannot end with the digit 0 for any natural number n."),
  Q("Exercise 1.1, Q6", "Explain why 7 × 11 × 13 + 13 and 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 are composite numbers.", { "First": "7 × 11 × 13 + 13", "Second": "7 × 6 × 5 × 4 × 3 × 2 × 1 + 5" }, "A composite number has a factor other than 1 and itself",
    ["7 × 11 × 13 + 13 = 13 × (7 × 11 + 1) = 13 × 78", "So 13 is a factor of the first number, other than 1 and the number itself.", "7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 = 5 × (7 × 6 × 4 × 3 × 2 × 1 + 1) = 5 × 1009", "So 5 is a factor of the second number, other than 1 and the number itself."], "Both numbers are composite."),
  Q("Exercise 1.1, Q7", "There is a circular path around a sports field. Sonia takes 18 minutes to drive one round of the field, while Ravi takes 12 minutes for the same. Suppose they both start at the same point and at the same time, and go in the same direction. After how many minutes will they meet again at the starting point?", { "Sonia": "18 minutes a round", "Ravi": "12 minutes a round" }, "Time to meet again at the start = LCM of the two times",
    ["18 = 2 × 3^2 and 12 = 2^2 × 3", "LCM = 2^2 × 3^2 = 36"], "They meet again at the starting point after 36 minutes.", "In 36 minutes Sonia completes 2 rounds and Ravi 3 rounds.", "rn_track"),
  // ───────── section 1.3 ─────────
  Q("Theorem 1.2", "Let p be a prime number. If p divides a^2, then p divides a, where a is a positive integer. (The textbook marks this proof as not from the examination point of view.)", { "Given": "p is prime and p divides a^2" }, "Fundamental Theorem of Arithmetic (uniqueness)",
    ["Let a be written as a product of primes, not necessarily different.", "Then a^2 is the product of the same primes, each taken twice.", "p divides a^2, so p is one of the prime factors of a^2.", "By uniqueness, the only primes in a^2 are those of a. So p is one of the prime factors of a."], "Hence p divides a."),
  Q("Theorem 1.3", "Prove that √2 is irrational.", { "To prove": "√2 is irrational" }, "Proof by contradiction",
    rootSteps(2), "Hence, √2 is irrational."),
  Q("Example 5", "Prove that √3 is irrational.", { "To prove": "√3 is irrational" }, "Proof by contradiction",
    rootSteps(3), "Hence, √3 is irrational."),
  Q("Example 6", "Show that 5 − √3 is irrational.", { "Known": "√3 is irrational" }, "Proof by contradiction",
    ["Assume, to the contrary, that 5 − √3 is rational.", "Then 5 − √3 = a/b, where a and b are coprime integers and b ≠ 0.", "So √3 = 5 − a/b = (5b − a)/b.", "Since a and b are integers, (5b − a)/b is rational, so √3 is rational.", "This contradicts the fact that √3 is irrational."], "Hence, 5 − √3 is irrational."),
  Q("Example 7", "Show that 3√2 is irrational.", { "Known": "√2 is irrational" }, "Proof by contradiction",
    ["Assume, to the contrary, that 3√2 is rational.", "Then 3√2 = a/b, where a and b are coprime integers and b ≠ 0.", "So √2 = a/(3b).", "Since 3, a and b are integers, a/(3b) is rational, so √2 is rational.", "This contradicts the fact that √2 is irrational."], "Hence, 3√2 is irrational."),
  // ───────── Exercise 1.2 ─────────
  Q("Exercise 1.2, Q1", "Prove that √5 is irrational.", { "To prove": "√5 is irrational" }, "Proof by contradiction",
    rootSteps(5), "Hence, √5 is irrational."),
  Q("Exercise 1.2, Q2", "Prove that 3 + 2√5 is irrational.", { "Known": "√5 is irrational" }, "Proof by contradiction",
    ["Assume, to the contrary, that 3 + 2√5 is rational.", "Then 3 + 2√5 = a/b, where a and b are coprime integers and b ≠ 0.", "So 2√5 = a/b − 3 = (a − 3b)/b.", "Dividing both sides by 2, √5 = (a − 3b)/(2b).", "Since a and b are integers, (a − 3b)/(2b) is rational, so √5 is rational.", "This contradicts the fact that √5 is irrational."], "Hence, 3 + 2√5 is irrational."),
  Q("Exercise 1.2, Q3 (i)", "Prove that 1/√2 is irrational.", { "Known": "√2 is irrational" }, "Proof by contradiction",
    ["Assume, to the contrary, that 1/√2 is rational.", "Then 1/√2 = a/b, where a and b are coprime integers, neither of them zero.", "Taking the reciprocal of both sides, √2 = b/a.", "Since a and b are integers, b/a is rational, so √2 is rational.", "This contradicts the fact that √2 is irrational."], "Hence, 1/√2 is irrational."),
  Q("Exercise 1.2, Q3 (ii)", "Prove that 7√5 is irrational.", { "Known": "√5 is irrational" }, "Proof by contradiction",
    ["Assume, to the contrary, that 7√5 is rational.", "Then 7√5 = a/b, where a and b are coprime integers and b ≠ 0.", "So √5 = a/(7b).", "Since 7, a and b are integers, a/(7b) is rational, so √5 is rational.", "This contradicts the fact that √5 is irrational."], "Hence, 7√5 is irrational."),
  Q("Exercise 1.2, Q3 (iii)", "Prove that 6 + √2 is irrational.", { "Known": "√2 is irrational" }, "Proof by contradiction",
    ["Assume, to the contrary, that 6 + √2 is rational.", "Then 6 + √2 = a/b, where a and b are coprime integers and b ≠ 0.", "So √2 = a/b − 6 = (a − 6b)/b.", "Since a and b are integers, (a − 6b)/b is rational, so √2 is rational.", "This contradicts the fact that √2 is irrational."], "Hence, 6 + √2 is irrational."),
];
