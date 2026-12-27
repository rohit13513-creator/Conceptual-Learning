import type { CTopic } from "../carbonNotesTypes";
import { examples, practice } from "./build";
import { SK_PRIMES_EX as X } from "./primesEx";

export const SK_PRIMES: CTopic[] = [
  {
    id: "skp1", category: "Basics", title: "Factors and Multiples", heading: "What Divides What?",
    sub: "12 sweets can be shared in many ways.",
    blocks: [
      { t: "key", title: "Factor", s: "A number that **divides a given number exactly**, leaving no remainder. Factors of 12: 1, 2, 3, 4, 6, 12." },
      { t: "key", title: "Multiple", s: "A number obtained by **multiplying** a given number by 1, 2, 3, …. Multiples of 4: 4, 8, 12, 16, …." },
      { t: "p", s: "If 3 × 4 = 12, then 3 and 4 are factors of 12, and 12 is a multiple of 3 and of 4." },
      { t: "table", head: ["Factors", "Multiples"], rows: [["1 is a factor of every number", "Every number is a multiple of itself"], ["Every number is a factor of itself", "Smallest multiple = the number itself"], ["A factor is less than or equal to the number", "A multiple is greater than or equal to the number"], ["The number of factors is limited", "The number of multiples is unlimited"]] },
      ...examples(X, 1, 2),
    ],
  },
  {
    id: "skp2", category: "Primes", title: "Prime and Composite", heading: "Prime and Composite Numbers",
    sub: "Can the dots be arranged in a rectangle?",
    blocks: [
      { t: "key", title: "Prime number", s: "A number with **exactly two different factors**, 1 and the number itself: 2, 3, 5, 7, 11, 13, …." },
      { t: "key", title: "Composite number", s: "A number with **more than two factors**: 4 (1, 2, 4), 6, 8, 9, 10, 12, …." },
      { t: "anim", id: "sk-rects" },
      { t: "note", title: "The number 1", s: "It has only one factor, so it is **neither prime nor composite**. Every whole number greater than 1 is either prime or composite." },
      { t: "h", s: "Sieve of Eratosthenes" },
      { t: "p", s: "A method of finding all the primes up to a number by **crossing out multiples**." },
      { t: "anim", id: "sk-sieve" },
      { t: "ol", items: ["Cross out 1.", "Circle 2, then cross out all other multiples of 2.", "Circle 3, then cross out all other multiples of 3.", "Circle 5, then 7, crossing out their multiples each time.", "All the numbers left are prime. For 1 to 100 only primes up to 7 are needed, because 11 × 11 = 121 is more than 100."] },
      { t: "table", head: ["Range", "1-10", "11-20", "21-30", "31-40", "41-50", "51-60", "61-70", "71-80", "81-90", "91-100"], rows: [["Primes", "4", "4", "2", "2", "3", "2", "2", "3", "2", "1"]] },
      { t: "p", s: "From 1 to 50 there are **15** primes, from 51 to 100 there are **10**, so **25** from 1 to 100." },
      { t: "table", head: ["Fact", "Answer"], rows: [["Smallest prime", "2"], ["Smallest composite", "4"], ["Only even prime", "2"], ["Smallest odd composite", "9"], ["Smallest odd prime", "3"], ["Largest 1-digit prime", "7"], ["Smallest 2-digit prime", "11"], ["Largest 2-digit prime", "97"], ["Smallest 3-digit prime", "101"], ["Largest 3-digit prime", "997"]] },
      { t: "ul", items: ["All primes except 2 are odd, but not all odd numbers are prime: 9, 15, 21, 25, 27 are odd composites.", "The sum of two odd primes is always even.", "Every even number greater than 2 that has ever been tested is a sum of two primes: 10 = 3 + 7 = 5 + 5."] },
    ],
  },
  {
    id: "skp3", category: "Primes", title: "Twin Primes and Co-primes", heading: "Pairs With Special Names",
    sub: "Neighbours, and numbers with nothing in common.",
    blocks: [
      { t: "key", title: "Twin primes", s: "Two primes that **differ by 2**. Below 100 there are 8 pairs: (3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43), (59, 61), (71, 73)." },
      { t: "key", title: "Prime triplet", s: "(3, 5, 7) is the only set of three consecutive odd numbers that are all prime." },
      { t: "key", title: "Co-prime numbers", s: "Two numbers whose **only common factor is 1**, such as (8, 15), (4, 9), (7, 10)." },
      { t: "ul", items: ["Co-primes need not be prime: 8 and 15 are both composite but co-prime.", "Any two different primes are co-prime.", "Any two consecutive numbers are co-prime.", "1 is co-prime with every number."] },
    ],
  },
  {
    id: "skp4", category: "Divisibility", title: "Divisibility and Prime Test", heading: "Quick Tests",
    sub: "Is 3654 divisible by 9? Answer without dividing.",
    blocks: [
      { t: "key", title: "Divisibility rule", s: "A quick test that tells whether a number is divisible by another **without doing the full division**." },
      { t: "table", head: ["By", "Rule", "Example"], rows: [
        ["2", "Last digit is 0, 2, 4, 6 or 8", "3458 ✓"],
        ["3", "Sum of digits is divisible by 3", "471 → 4 + 7 + 1 = 12 ✓"],
        ["4", "Number formed by the last two digits is divisible by 4", "3716 → 16 ✓"],
        ["5", "Last digit is 0 or 5", "2345 ✓"],
        ["6", "Divisible by both 2 and 3", "522 ✓"],
        ["8", "Number formed by the last three digits is divisible by 8", "5120 → 120 ✓"],
        ["9", "Sum of digits is divisible by 9", "3654 → 18 ✓"],
        ["10", "Last digit is 0", "7890 ✓"],
        ["11", "Difference between the sums of alternate digits is 0 or a multiple of 11", "2948 → (2 + 4) − (9 + 8) = −11 ✓"],
      ] },
      { t: "h", s: "Testing whether a number is prime" },
      { t: "ol", items: ["Divide the number by the primes 2, 3, 5, 7, 11, 13, … in order.", "Stop when the square of the prime is bigger than the number.", "If none of them divides it exactly, the number is prime."] },
      { t: "table", head: ["Prime", "2", "3", "5", "7", "11", "13", "17", "19"], rows: [["Square", "4", "9", "25", "49", "121", "169", "289", "361"]] },
      { t: "note", title: "These look prime but are not", s: "51 = 3 × 17, 57 = 3 × 19, 87 = 3 × 29, 91 = 7 × 13, 119 = 7 × 17, 133 = 7 × 19, 143 = 11 × 13, 161 = 7 × 23." },
      ...examples(X, 3, 4),
    ],
  },
  {
    id: "skp5", category: "Factorisation", title: "Prime Factorisation", heading: "Breaking a Number Into Primes",
    sub: "Keep dividing by the smallest prime.",
    blocks: [
      { t: "key", title: "Prime factorisation", s: "Writing a number as a **product of prime numbers**. Every composite number has only one prime factorisation (the order does not matter)." },
      { t: "p", s: "**Division method:** keep dividing by the smallest prime that divides exactly, until the quotient is 1." },
      { t: "anim", id: "sk-factor" },
      { t: "eq", lines: ["180 = 2 × 2 × 3 × 3 × 5", "60 = 2 × 2 × 3 × 5", "210 = 2 × 3 × 5 × 7", "72 = 2 × 2 × 2 × 3 × 3"] },
      { t: "p", s: "**Factor tree:** split the number into any two factors and keep splitting until only primes are left." },
      { t: "key", title: "Number of factors", s: "Write the number with powers of primes, **add 1 to each power and multiply**. 72 = 2³ × 3² gives (3 + 1) × (2 + 1) = 12 factors. 36 = 2² × 3² gives 3 × 3 = 9 factors." },
      { t: "h", s: "Even, odd and perfect numbers" },
      { t: "ul", items: ["**Even** numbers are divisible by 2 (0, 2, 4, …); **odd** numbers are not (1, 3, 5, …).", "A **perfect number** equals the sum of its factors other than itself: 6 = 1 + 2 + 3 and 28 = 1 + 2 + 4 + 7 + 14.", "A number with exactly 3 factors is the square of a prime: 4, 9, 25, 49."] },
      { t: "note", title: "Common mistakes", s: "‘1 is prime’ is wrong (it has only one factor). ‘2 is composite because it is even’ is wrong. ‘All odd numbers are prime’ is wrong. ‘Co-primes must be primes’ is wrong." },
    ],
  },
  ...practice("skp", X, 5, 55),
  {
    id: "skp_map", category: "Mind map", title: "Mind Map", heading: "Primes at a Glance", sub: "The whole topic on one page.",
    blocks: [{ t: "mindmap" }],
  },
  {
    id: "skp_cc", category: "Competition Corner", title: "Factor Puzzles", heading: "Competition Corner: Factors, HCF, LCM and Zeros",
    sub: "Harder questions for a high rank.",
    blocks: [
      { t: "key", title: "Why the factor-count rule works", s: "If N = p^{a} × q^{b} (p, q different primes), every factor of N takes some of the p’s (0 to a) and some of the q’s (0 to b). So there are (a + 1) × (b + 1) factors." },
      { t: "p", s: "Factors come in pairs (d and [N|d]), so a number has an **odd** number of factors only when it is a **perfect square**." },
      { t: "key", title: "Primes are 6k ± 1", s: "Every prime greater than 3 is one more or one less than a multiple of 6. The reverse is not always true: 25 = 6 × 4 + 1 is not prime." },
      { t: "key", title: "HCF and LCM from prime factors", s: "**HCF:** multiply the common prime factors, each with its smaller power. **LCM:** multiply all the prime factors, each with its greater power. For two numbers, HCF × LCM = product of the numbers." },
      { t: "key", title: "Zeros at the end of a product", s: "Each 0 at the end comes from one pair 2 × 5. In 1 × 2 × 3 × … × n there are more 2s than 5s, so the number of end zeros = the number of 5s in it." },
      ...examples(X, 56, 65),
    ],
  },
];
