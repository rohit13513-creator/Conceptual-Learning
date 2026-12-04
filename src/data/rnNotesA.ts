import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class X Maths, Real Numbers (NCERT Chapter 1). Topics 1 to 10: the number families, the Fundamental Theorem of Arithmetic, HCF and LCM (solved examples 1 to 21).
// Taken from the teacher's notes; solved examples keep the numbers used in those notes.
// In every text: **bold** makes bold, [a|b] is a stacked fraction, ^{..} and _{..} are powers and subscripts.

/** a solved example with the number it has in the teacher's notes */
export const ex = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const RN_A: CTopic[] = [
  {
    id: "r1", category: "Numbers", title: "The Family of Real Numbers", heading: "Real Numbers",
    sub: "Natural, whole, integer, rational and irrational numbers.",
    blocks: [
      { t: "ul", items: ["**Real numbers:** all the numbers that can be shown on a number line, both rational and irrational.","Real numbers are built up from smaller groups of numbers:"] },
      { t: "table", head: ["Group","Meaning","Examples"], rows: [["Natural numbers","Counting numbers","1, 2, 3, …"],["Whole numbers","Natural numbers and 0","0, 1, 2, 3, …"],["Integers","Whole numbers and their negatives","…, −2, −1, 0, 1, 2, …"],["Rational numbers","Numbers of the form [p|q], where p and q are integers and q ≠ 0","[3|4], −5, 0.25, 0.333…"],["Irrational numbers","Numbers that cannot be written as [p|q]","√2, √3, π, 0.1011011101111…"]] },
      { t: "dia", id: "rn_family" },
    ],
  },
  {
    id: "r2", category: "Numbers", title: "Words Used Often", heading: "Prime, Composite, Coprime",
    sub: "Four words that appear again and again.",
    blocks: [
      { t: "p", s: "Four words appear again and again:" },
      { t: "ol", items: ["**Prime number:** a natural number greater than 1 with exactly two factors, 1 and itself, e.g. 2, 3, 5, 7, 11.","**Composite number:** a natural number greater than 1 with more than two factors, e.g. 4, 6, 9, 15.","**Coprime numbers:** two numbers whose only common factor is 1, e.g. 8 and 15.","**Factorisation:** writing a number as a product of its factors."] },
      { t: "p", s: "1 is neither prime nor composite." },
      { t: "p", s: "2 is the only even prime number." },
    ],
  },
  {
    id: "r3", category: "Prime factorisation", title: "Building Numbers from Primes", heading: "The Factor Tree",
    sub: "Section 1.2: can every composite number be broken into primes?",
    blocks: [
      { t: "ul", items: ["Primes can be multiplied in many ways to build numbers.","E.g. 7 × 11 × 23 = 1771 and 2^{3} × 3 × 7^{3} = 8232.","There are infinitely many primes, so infinitely many numbers can be built this way.","The reverse question is: can **every** composite number be broken into primes?","Factorising many numbers suggests that the answer is yes."] },
      { t: "h", s: "Factorising with a factor tree" },
      { t: "p", s: "A factor tree splits a number again and again until only primes remain." },
      { t: "dia", id: "rn_tree" },
      { t: "p", s: "So 32760 = 2 × 2 × 2 × 3 × 3 × 5 × 7 × 13 = 2^{3} × 3^{2} × 5 × 7 × 13." },
      { t: "p", s: "In the same way, 123456789 = 3^{2} × 3607 × 3803, where 3607 and 3803 are primes." },
    ],
  },
  {
    id: "r4", category: "Prime factorisation", title: "Fundamental Theorem of Arithmetic", heading: "Every Number in One Way",
    sub: "The statement, what it promises, and its history.",
    blocks: [
      { t: "key", title: "Fundamental Theorem of Arithmetic", s: "every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur." },
      { t: "p", s: "The theorem makes two promises:" },
      { t: "ol", items: ["**Existence:** every composite number can be written as a product of primes.","**Uniqueness:** there is only one such product, if the order of the primes is ignored."] },
      { t: "p", s: "E.g. 2 × 3 × 5 × 7 and 3 × 5 × 7 × 2 count as the same factorisation of 210." },
      { t: "p", s: "When the primes are written in ascending order, the factorisation is fixed completely." },
      { t: "eq", lines: ["x = p_{1} × p_{2} × … × p_{n}","where p_{1} ≤ p_{2} ≤ … ≤ p_{n} are primes"] },
      { t: "h", s: "History of the Fundamental Theorem of Arithmetic" },
      { t: "p", s: "An equivalent form of the theorem appears as Proposition 14 in Book IX of Euclid’s Elements." },
      { t: "p", s: "The first correct proof was given by **Carl Friedrich Gauss** (1777–1855) in his Disquisitiones Arithmeticae." },
      { t: "p", s: "Gauss is called the ‘Prince of Mathematicians’." },
      { t: "p", s: "He is counted among the three greatest mathematicians of all time, along with Archimedes and Newton." },
    ],
  },
  {
    id: "r5", category: "Prime factorisation", title: "Writing as a Product of Primes", heading: "Prime Factorisation",
    sub: "Solved examples 1 to 5.",
    blocks: [
      ex(1, "Express 140 as a product of its prime factors.",
        ["140 = 2 × 70 = 2 × 2 × 35 = 2 × 2 × 5 × 7"], "140 = 2^{2} × 5 × 7"),
      ex(2, "Express 156 as a product of its prime factors.",
        ["156 = 2 × 78 = 2 × 2 × 39 = 2 × 2 × 3 × 13"], "156 = 2^{2} × 3 × 13"),
      ex(3, "Express 3825 as a product of its prime factors.",
        ["3825 = 3 × 1275 = 3 × 3 × 425", "425 = 5 × 85 = 5 × 5 × 17"], "3825 = 3^{2} × 5^{2} × 17"),
      ex(4, "Express 5005 as a product of its prime factors.",
        ["5005 = 5 × 1001", "1001 = 7 × 143 = 7 × 11 × 13"], "5005 = 5 × 7 × 11 × 13"),
      ex(5, "Express 7429 as a product of its prime factors.",
        ["7429 is not divisible by 2, 3, 5, 7, 11 or 13", "7429 = 17 × 437", "437 = 19 × 23"], "7429 = 17 × 19 × 23"),
    ],
  },
  {
    id: "r6", category: "Prime factorisation", title: "Can a Power End in 0 or 5?", heading: "Using the Uniqueness",
    sub: "Solved examples 6, 7 and 10.",
    blocks: [
      ex(6, "Check whether 4^{n} can end with the digit 0 for any natural number n.",
        ["A number ending in 0 is divisible by 10 = 2 × 5, so its prime factors must include 5", "4^{n} = (2^{2})^{n} = 2^{2n}, so its only prime factor is 2", "By the uniqueness of prime factorisation, 4^{n} has no other prime factor"], "So 4^{n} can never end with the digit 0"),
      ex(7, "Check whether 6^{n} can end with the digit 0 for any natural number n.",
        ["6^{n} = (2 × 3)^{n} = 2^{n} × 3^{n}", "Its prime factors are only 2 and 3, and 5 is missing"], "So 6^{n} can never end with the digit 0"),
    ],
  },
  {
    id: "r7", category: "Prime factorisation", title: "Why Is It Composite?", heading: "Finding a Hidden Factor",
    sub: "Solved examples 8 and 9.",
    blocks: [
      ex(8, "Explain why 7 × 11 × 13 + 13 is a composite number.",
        ["7 × 11 × 13 + 13 = 13 × (7 × 11 + 1)", "= 13 × 78 = 1014", "It has factors 13 and 78 besides 1 and itself"], "So it is composite"),
      ex(9, "Explain why 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 is a composite number.",
        ["7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 = 5 × (7 × 6 × 4 × 3 × 2 × 1 + 1)", "= 5 × (1008 + 1) = 5 × 1009 = 5045", "It has 5 as a factor besides 1 and itself"], "So it is composite"),
      ex(10, "Can 12^{n} end with the digit 0 or the digit 5 for any natural number n?",
        ["12^{n} = 2^{2n} × 3^{n}", "It has no factor 5, so it cannot end with 0", "It is even, so it cannot end with 5 (numbers ending in 5 are odd)"], "No, 12^{n} ends with neither 0 nor 5"),
    ],
  },
  {
    id: "r8", category: "HCF and LCM", title: "HCF and LCM: the Method", heading: "Smallest and Greatest Powers",
    sub: "The two rules, the product rule and three numbers.",
    blocks: [
      { t: "ul", items: ["**HCF (Highest Common Factor):** the greatest number that divides each of the given numbers.","**LCM (Lowest Common Multiple):** the smallest number that is a multiple of each of the given numbers.","Prime factorisation gives both quickly:"] },
      { t: "ol", items: ["**HCF** = product of the **smallest** power of each **common** prime factor.","**LCM** = product of the **greatest** power of **each** prime factor that appears."] },
      { t: "dia", id: "rn_venn" },
      { t: "h", s: "Product of HCF and LCM" },
      { t: "p", s: "For any two positive integers a and b:" },
      { t: "eq", lines: ["HCF(a, b) × LCM(a, b) = a × b"] },
      { t: "p", s: "This result helps to find the LCM once the HCF is known, and the other way round." },
      { t: "p", s: "It does **not** hold for three numbers." },
      { t: "p", s: "E.g. for 6, 72 and 120: 6 × 72 × 120 = 51,840, but HCF × LCM = 6 × 360 = 2160." },
      { t: "h", s: "Formulas for three numbers" },
      { t: "p", s: "For three positive integers p, q and r, two results do hold:" },
      { t: "eq", lines: ["LCM(p, q, r) =","[p × q × r × HCF(p, q, r)|HCF(p, q) × HCF(q, r) × HCF(p, r)]"] },
      { t: "eq", lines: ["HCF(p, q, r) =","[p × q × r × LCM(p, q, r)|LCM(p, q) × LCM(q, r) × LCM(p, r)]"] },
    ],
  },
  {
    id: "r9", category: "HCF and LCM", title: "HCF and LCM of Two Numbers", heading: "Two Numbers",
    sub: "Solved examples 11 to 15.",
    blocks: [
      ex(11, "Find the HCF and LCM of 6 and 20.",
        ["6 = 2 × 3 and 20 = 2^{2} × 5", "HCF = smallest power of the common prime 2 = 2^{1} = **2**", "LCM = 2^{2} × 3 × 5 = **60**", "Check: 2 × 60 = 120 = 6 × 20"], "HCF = 2, LCM = 60"),
      ex(12, "Find the HCF and LCM of 26 and 91, and verify that HCF × LCM = product of the numbers.",
        ["26 = 2 × 13 and 91 = 7 × 13", "HCF = **13**", "LCM = 2 × 7 × 13 = **182**", "HCF × LCM = 13 × 182 = 2366, and 26 × 91 = 2366, so it is verified"], "HCF = 13, LCM = 182"),
      ex(13, "Find the HCF and LCM of 510 and 92, and verify the product rule.",
        ["510 = 2 × 3 × 5 × 17 and 92 = 2^{2} × 23", "HCF = **2**", "LCM = 2^{2} × 3 × 5 × 17 × 23 = **23,460**", "HCF × LCM = 2 × 23,460 = 46,920, and 510 × 92 = 46,920, so it is verified"], "HCF = 2, LCM = 23,460"),
      ex(14, "Find the HCF and LCM of 336 and 54, and verify the product rule.",
        ["336 = 2^{4} × 3 × 7 and 54 = 2 × 3^{3}", "HCF = 2 × 3 = **6**", "LCM = 2^{4} × 3^{3} × 7 = **3024**", "HCF × LCM = 6 × 3024 = 18,144, and 336 × 54 = 18,144, so it is verified"], "HCF = 6, LCM = 3024"),
      ex(15, "Find the HCF of 96 and 404, and hence their LCM.",
        ["96 = 2^{5} × 3 and 404 = 2^{2} × 101", "HCF = 2^{2} = **4**", "LCM = (96 × 404) ÷ 4"], "LCM = 9696"),
    ],
  },
  {
    id: "r10", category: "HCF and LCM", title: "Three Numbers and Reverse Questions", heading: "Three Numbers, and Working Backwards",
    sub: "Solved examples 16 to 21.",
    blocks: [
      ex(16, "Find the HCF and LCM of 6, 72 and 120.",
        ["6 = 2 × 3, 72 = 2^{3} × 3^{2}, 120 = 2^{3} × 3 × 5", "HCF = 2^{1} × 3^{1} = **6**", "LCM = 2^{3} × 3^{2} × 5 = **360**"], "HCF = 6, LCM = 360"),
      ex(17, "Find the HCF and LCM of (i) 12, 15 and 21 (ii) 17, 23 and 29 (iii) 8, 9 and 25.",
        ["(i) 12 = 2^{2} × 3, 15 = 3 × 5, 21 = 3 × 7: **HCF = 3**, **LCM = 2^{2} × 3 × 5 × 7 = 420**", "(ii) All three are primes: **HCF = 1**, **LCM = 17 × 23 × 29 = 11,339**", "(iii) 8 = 2^{3}, 9 = 3^{2}, 25 = 5^{2} have no common prime: **HCF = 1**, **LCM = 2^{3} × 3^{2} × 5^{2} = 1800**"], "(i) HCF 3, LCM 420 (ii) HCF 1, LCM 11,339 (iii) HCF 1, LCM 1800"),
      ex(18, "Given that HCF(306, 657) = 9, find LCM(306, 657).",
        ["LCM = (306 × 657) ÷ HCF", "= 2,01,042 ÷ 9"], "LCM = 22,338"),
      ex(19, "The HCF of two numbers is 9 and their LCM is 360. One number is 45. Find the other.",
        ["Other number = (HCF × LCM) ÷ 45", "= (9 × 360) ÷ 45"], "72"),
      ex(20, "Can two numbers have HCF 18 and LCM 380?",
        ["The HCF always divides the LCM", "380 ÷ 18 is not a whole number"], "No, such numbers cannot exist"),
      ex(21, "Verify the three-number LCM formula for 12, 15 and 21.",
        ["HCF(12, 15) = 3, HCF(15, 21) = 3, HCF(12, 21) = 3, and HCF(12, 15, 21) = 3", "LCM = (12 × 15 × 21 × 3) ÷ (3 × 3 × 3)", "= 11,340 ÷ 27", "**= 420**, which matches the LCM found earlier"], "LCM = 420, which matches"),
    ],
  },
];
