import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./rnNotesA";

// Class X Maths, Real Numbers (NCERT Chapter 1). Topics 33 to 38: summary, Competition Corner (solved examples 96 to 112, beyond the textbook) and the mind map.
// Taken from the teacher's notes; solved examples keep the numbers used in those notes.
// In every text: **bold** makes bold, [a|b] is a stacked fraction, ^{..} and _{..} are powers and subscripts.

export const RN_D: CTopic[] = [
  {
    id: "r33", category: "Revision", title: "Summary", heading: "The Chapter on One Page",
    sub: "Everything to remember.",
    blocks: [
      { t: "table", head: ["Idea","Key point"], rows: [["Fundamental Theorem of Arithmetic","Every composite number is a product of primes in exactly one way (order ignored)"],["HCF","Product of the smallest powers of the common prime factors"],["LCM","Product of the greatest powers of all the prime factors"],["Two numbers","HCF × LCM = product of the numbers"],["Prime dividing a square","If a prime p divides a^{2}, then p divides a"],["Irrational numbers","√p is irrational for every prime p (proof by contradiction)"],["Combining numbers","Rational ± irrational and non-zero rational × irrational are irrational"]] },
    ],
  },
  {
    id: "r34", category: "Competition Corner", title: "Competition Corner: Results", heading: "Beyond the Textbook",
    sub: "Useful results for competitive exams.",
    blocks: [
      { t: "h", s: "Useful results" },
      { t: "p", s: "These results are often used in competitive exams:" },
      { t: "ol", items: ["**Euclid’s division lemma:** for positive integers a and b, there are unique integers q and r with a = bq + r and 0 ≤ r < b.","**Euclid’s division algorithm:** HCF(a, b) = HCF(b, r), repeated until the remainder is 0.","**Terminating decimals:** a fraction [p|q] in lowest terms has a terminating decimal form exactly when q = 2^{m} × 5^{n}.","**Number of factors:** if n = p^{a} × q^{b} × r^{c}, where p, q and r are different primes, then n has (a + 1)(b + 1)(c + 1) factors.","**Trailing zeros:** the number of zeros at the end of a number = the smaller of the powers of 2 and 5 in it.","**HCF divides LCM:** the HCF of two numbers always divides their LCM."] },
    ],
  },
  {
    id: "r35", category: "Competition Corner", title: "Competition Corner: Euclid and Decimals", heading: "Euclid and Decimals",
    sub: "Solved examples 96 to 99.",
    blocks: [
      ex(96, "Use Euclid’s division algorithm to find HCF(135, 225).",
        ["225 = 135 × 1 + 90", "135 = 90 × 1 + 45", "90 = 45 × 2 + 0"], "HCF = 45"),
      ex(97, "Use Euclid’s division algorithm to find HCF(867, 255).",
        ["867 = 255 × 3 + 102", "255 = 102 × 2 + 51", "102 = 51 × 2 + 0"], "HCF = 51"),
      ex(98, "Without dividing, state whether the decimal form terminates: (i) [13|3125] (ii) [17|8] (iii) [64|455] (iv) [6|15].",
        ["(i) 3125 = 5^{5}: **terminates** (0.00416)", "(ii) 8 = 2^{3}: **terminates** (2.125)", "(iii) 455 = 5 × 7 × 13: **does not terminate**", "(iv) [6|15] = [2|5] in lowest terms: **terminates** (0.4)", "Always reduce the fraction to lowest terms first"], "(i), (ii) and (iv) terminate; (iii) does not"),
      ex(99, "After how many decimal places does [13|125] terminate?",
        ["125 = 5^{3}", "[13|125] = (13 × 2^{3}) ÷ (5^{3} × 2^{3}) = [104|1000]"], "0.104, so it ends after 3 places"),
    ],
  },
  {
    id: "r36", category: "Competition Corner", title: "Competition Corner: Factors, Zeros, Proofs", heading: "Counting and Proving",
    sub: "Solved examples 100 to 105.",
    blocks: [
      ex(100, "Find the number of factors of 72.",
        ["72 = 2^{3} × 3^{2}", "Number of factors = (3 + 1)(2 + 1)", "**= 12 factors**", "Check: 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72"], "12 factors"),
      ex(101, "How many zeros are there at the end of 2^{5} × 5^{3} × 7?",
        ["Each 10 needs one 2 and one 5", "There are only three 5s", "**3 zeros**", "Check: 2^{5} × 5^{3} × 7 = 28,000"], "3 zeros"),
      ex(102, "The HCF of two numbers is 23 and their LCM is 1449. One number is 161. Find the other.",
        ["Other number = (23 × 1449) ÷ 161", "= 33,327 ÷ 161"], "207"),
      ex(103, "Show that the square of any odd integer is of the form 8m + 1.",
        ["An odd integer is 2k + 1", "(2k + 1)^{2} = 4k^{2} + 4k + 1 = 4k(k + 1) + 1", "k(k + 1) is a product of two consecutive integers, so it is even, say 2m"], "(2k + 1)^{2} = 4 × 2m + 1 = 8m + 1"),
      ex(104, "Show that n^{2} − n is divisible by 2 for every positive integer n.",
        ["n^{2} − n = n(n − 1)", "n − 1 and n are consecutive, so one of them is even"], "So n(n − 1) is always divisible by 2"),
      ex(105, "Given that √5 is irrational, prove that 2 − 3√5 is irrational.",
        ["Assume, to the contrary, that 2 − 3√5 is rational.", "Then 2 − 3√5 = [a|b], where a and b are coprime integers and b ≠ 0.", "Rearranging: 3√5 = 2 − [a|b] = [2b − a|b].", "Dividing both sides by 3: √5 = [2b − a|3b].", "Since a and b are integers, [2b − a|3b] is a rational number.", "So √5 is rational.", "But this contradicts the fact that √5 is irrational.", "This contradiction has arisen because of the incorrect assumption that 2 − 3√5 is rational."], "Hence, 2 − 3√5 is irrational."),
    ],
  },
  {
    id: "r37", category: "Competition Corner", title: "Competition Corner: HCF and LCM Extras", heading: "More Challenges",
    sub: "Solved examples 106 to 112.",
    blocks: [
      ex(106, "Find the HCF of 2^{3} × 3^{2} × 5 and 2^{2} × 3^{3} × 7, and their LCM.",
        ["HCF = smallest powers of common primes = 2^{2} × 3^{2} = **36**", "LCM = greatest powers of all primes = 2^{3} × 3^{3} × 5 × 7 = **7560**"], "HCF = 36, LCM = 7560"),
      ex(107, "If p is a prime, find the HCF and LCM of p and p^{2}.",
        ["p = p^{1} and p^{2} = p^{2}", "HCF = smallest power = **p**", "LCM = greatest power = **p^{2}**"], "HCF = p, LCM = p^{2}"),
      ex(108, "Find the HCF of 6, 72 and 120 using the three-number HCF formula.",
        ["LCM(6, 72) = 72, LCM(72, 120) = 360, LCM(6, 120) = 120, and LCM(6, 72, 120) = 360", "HCF = (6 × 72 × 120 × 360) ÷ (72 × 360 × 120)"], "6"),
      ex(109, "Is 3 × 5 × 7 + 7 prime or composite? What about 2 × 3 × 5 + 1?",
        ["3 × 5 × 7 + 7 = 7 × (15 + 1) = 7 × 16 = 112: **composite**", "2 × 3 × 5 + 1 = 31, which has no factor other than 1 and itself: **prime**", "Adding 1 to a product of primes does not always give a prime, e.g. 2 × 3 × 5 × 7 × 11 × 13 + 1 = 30,031 = 59 × 509"], "3 × 5 × 7 + 7 is composite; 2 × 3 × 5 + 1 is prime"),
      ex(110, "Find the smallest number that is divisible by every number from 1 to 10.",
        ["LCM(1, 2, …, 10) uses the greatest powers of the primes up to 10", "= 2^{3} × 3^{2} × 5 × 7"], "2520"),
      ex(111, "Three traffic lights change after 48 s, 72 s and 108 s. If they change together at 7:00 a.m., when will they next change together?",
        ["48 = 2^{4} × 3, 72 = 2^{3} × 3^{2}, 108 = 2^{2} × 3^{3}", "LCM = 2^{4} × 3^{3} = 432 s", "432 s = 7 min 12 s"], "Next together at 7:07:12 a.m."),
      ex(112, "Find the number of factors of 360 and the sum of the powers in its prime factorisation.",
        ["360 = 2^{3} × 3^{2} × 5", "Number of factors = (3 + 1)(2 + 1)(1 + 1) = **24**", "Sum of the powers = 3 + 2 + 1 = **6**"], "24 factors; sum of the powers = 6"),
    ],
  },
  {
    id: "r38", category: "Mind map", title: "Mind Map", heading: "Real Numbers at a Glance",
    sub: "The whole chapter in one picture.",
    blocks: [
      { t: "mindmap" },
    ],
  },
];
