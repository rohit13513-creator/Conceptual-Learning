import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class IX Maths (Ganita Manjari, Part I, Chapter 8), Predicting What Comes Next: Exploring Sequences and Progressions.
// Topics 1 to 8: sequences, notation, explicit and recursive rules, Exercise 8.1, arithmetic progressions, sum of natural numbers, Exercise 8.2.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, _{..} is a subscript, [a|b] is a stacked fraction.

/** a solved example with the number it has in the teacher's notes */
export const exm = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const SG_A: CTopic[] = [
  {
    id: "sg1", category: "Sequences", title: "Introduction to Sequences", heading: "An Ordered List of Numbers",
    sub: "Terms, familiar sequences, infinite and finite sequences, triangular and square numbers.",
    blocks: [
      { t: "p", s: "**Sequence:** an ordered list of numbers; each number is a **term** of the sequence." },
      { t: "table", head: ["Familiar sequence", "Terms", "Pattern", "Next terms"], rows: [["Natural numbers", "1, 2, 3, 4, 5, 6, ...", "add 1", "7, 8, 9"], ["Odd numbers", "1, 3, 5, 7, 9, 11, ...", "add 2", "13, 15, 17"], ["Triangular numbers", "1, 3, 6, 10, 15, 21, ...", "add 2, 3, 4, 5, ... in turn", "28, 36, 45"], ["Square numbers", "1, 4, 9, 16, 25, 36, ...", "n × n", "49, 64, 81"]] },
      { t: "ul", items: ["**Infinite sequence:** continues for ever (shown by ...), such as the natural numbers.", "**Finite sequence:** has a last term, such as 6, 12, 24, 48, 96."] },
      { t: "p", s: "**Triangular number:** the sum of the natural numbers up to that position; 15 = 1 + 2 + 3 + 4 + 5. **Square number:** the sum of the odd numbers up to that position; 16 = 1 + 3 + 5 + 7." },
      { t: "dia", id: "sg_tri" },
      { t: "key", title: "Q1. Pattern and the next terms", s: "Natural: add 1, then 7, 8, 9. Odd: add 2, then 13, 15, 17. Triangular: add 2, 3, 4, 5 in turn, then 28, 36, 45. Square: n × n, then 49, 64, 81." },
    ],
  },
  {
    id: "sg2", category: "Notation", title: "Notation of a Sequence", heading: "The Symbol t_{n}",
    sub: "Position and term, other letters for other sequences, and terms that are fractions or negative.",
    blocks: [
      { t: "ul", items: ["**Notation t_{n}:** t_{1} is the first term, t_{2} the second, and t_{n} the term in position n.", "Other letters (s_{n}, u_{n}) name other sequences.", "Odd numbers: t_{1} = 1, t_{2} = 3, t_{4} = 7. Triangular numbers: t_{5} = 15, t_{6} = 21, t_{7} = 28, t_{8} = 36.", "Terms may be fractions or negative, as in 1, [1|2], [1|3], [1|4], ... or −7, −3, 1, 5, 9, ...; the position n is always a natural number."] },
      exm(1, "Find the next four terms of 1, 4, 7, 10, 13, ... and the first 10 sums of its terms.", ["Add 3 each time: 16, 19, 22, 25", "Running sums: 1, 1 + 4 = 5, 5 + 7 = 12, 12 + 10 = 22, 35, 51, 70, 92, 117, 145"], "Next terms 16, 19, 22, 25; sums 1, 5, 12, 22, 35, 51, 70, 92, 117, 145"),
    ],
  },
  {
    id: "sg3", category: "Explicit rule", title: "Explicit Rule for a Sequence", heading: "A Formula for t_{n}",
    sub: "Finding any term directly and testing whether a number is a term.",
    blocks: [
      { t: "p", s: "**Explicit rule:** a formula for t_{n} in terms of the position n, so that any term can be found directly." },
      exm(2, "Use u_{n} = 2n − 1 for the odd numbers: find the 53rd, 108th and 1170th terms, and the position of 137.", ["u_{53} = 2 × 53 − 1 = 105", "u_{108} = 215 and u_{1170} = 2339", "2n − 1 = 137 gives n = 69"], "105, 215, 2339; 137 is the 69th term"),
      exm(3, "For s_{n} = 5n − 2, find the first 6 terms, s_{100}, s_{1000}, and check 308 and 471.", ["First 6 terms: 3, 8, 13, 18, 23, 28; s_{100} = 498 and s_{1000} = 4998", "5n − 2 = 308 gives n = 62: the 62nd term", "5n − 2 = 471 gives n = 94.6, not a natural number: not a term"], "308 is the 62nd term; 471 is not a term"),
      { t: "key", title: "Rule for testing a term", s: "A number is a term only if solving for n gives a natural number, because n counts positions." },
      { t: "ul", items: ["**Q2.** The nth square number is t_{n} = n^{2}. The prime numbers 2, 3, 5, 7, 11, ... show no simple rule for the next prime.", "**Q3.** For t_{n} = 3n − 7: (i) t_{1} = −4, t_{2} = −1, t_{3} = 2, t_{12} = 29, t_{18} = 47, t_{50} = 143. (ii) 3n − 7 = 332 gives 3n = 339 and n = 113. (iii) 3n − 7 = 557 gives 3n = 564 and n = 188, a natural number: yes, 557 is the 188th term."] },
    ],
  },
  {
    id: "sg4", category: "Recursive rule", title: "Recursive Rule for a Sequence", heading: "Each Term From the Earlier Ones",
    sub: "Starting terms, recursive rules and the Virahanka-Fibonacci sequence.",
    blocks: [
      { t: "p", s: "**Recursive rule:** a rule that gives each term from earlier terms, together with the starting term(s). For 1, 4, 7, 10, ...: t_{1} = 1, t_{n} = t_{n−1} + 3 (n ≥ 2)." },
      exm(4, "Find the first four terms of u_{1} = 1, u_{n} = 2u_{n−1} + 3, and check whether 133 is a term.", ["u_{2} = 2 × 1 + 3 = 5, u_{3} = 13, u_{4} = 29", "Next terms: 61, 125, 253", "133 falls between 125 and 253, so it is skipped"], "1, 5, 13, 29; 133 is not a term"),
      exm(5, "Find the first four terms of s_{1} = 3, s_{n} = s_{n−1}(s_{n−1} − 1).", ["s_{2} = 3 × 2 = 6", "s_{3} = 6 × 5 = 30", "s_{4} = 30 × 29 = 870"], "3, 6, 30, 870"),
      { t: "key", title: "Virahanka-Fibonacci sequence", s: "V_{1} = 1, V_{2} = 2, V_{n} = V_{n−1} + V_{n−2}: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, ..." },
      { t: "note", title: "History", s: "Virahanka (7th century CE) found this sequence in Prakrit poetry and metre (Vṛttajātisamuccaya). Gopāla (c. 1135) and Hemachandra (c. 1150) studied it further; Fibonacci (c. 1200) came later." },
    ],
  },
  {
    id: "sg5", category: "Exercise 8.1", title: "Exercise Set 8.1", heading: "Point-wise Answers to Questions 4 to 9",
    sub: "Terms from an explicit rule, position of a term and recursive rules.",
    blocks: [
      { t: "ul", items: ["**Q4.** First five terms: (i) t_{n} = 3n − 4: −1, 2, 5, 8, 11. (ii) t_{n} = 2 − 5n: −3, −8, −13, −18, −23. (iii) t_{n} = n^{2} − 2n + 3: 2, 3, 6, 11, 18.", "**Q5.** For t_{n} = 5n − 3: t_{10} = 47 and t_{15} = 72.", "**Q6.** 5n − 3 = 97 gives n = 20: yes, the 20th term. 5n − 3 = 172 gives n = 35: yes, the 35th term.", "**Q7.** 5n − 3 = 607 gives 5n = 610, so n = 122.", "**Q8.** t_{1} = −5, t_{n+1} = t_{n} + 3 gives −5, −2, 1, 4, 7 and t_{n} = 3n − 8. 3n − 8 = 52 gives n = 20: yes, 52 is the 20th term.", "**Q9.** T_{1} = 1, T_{2} = 2, T_{3} = 4, T_{n} = T_{n−1} + T_{n−2} + T_{n−3}: T_{4} = 7, T_{5} = 13, T_{6} = 24, T_{7} = 44, T_{8} = 81."] },
    ],
  },
  {
    id: "sg6", category: "AP", title: "Arithmetic Progressions", heading: "A Constant Difference",
    sub: "Common difference, nth term, recursive rule, points on a line and a taxi fare.",
    blocks: [
      { t: "p", s: "**Arithmetic progression (AP):** a sequence in which the difference between consecutive terms is constant; this constant is the **common difference d**." },
      { t: "dia", id: "sg_squares" },
      { t: "ul", items: ["The squares of the growing pattern: 1, 1 + 1 × 4, 1 + 2 × 4, 1 + 3 × 4, ..., so t_{n} = 1 + (n − 1) × 4 = 4n − 3. Stage 20 has 4 × 20 − 3 = 77 squares.", "**General AP:** a, a + d, a + 2d, ..., a + (n − 1)d, with first term a."] },
      { t: "eq", lines: ["t_{n} = a + (n − 1)d"] },
      { t: "p", s: "**Recursive rule of an AP:** t_{1} = a, t_{n} = t_{n−1} + d (n ≥ 2). Examples: 1, 4, 7, 10, ... has a = 1 and d = 3; 11, 7, 3, −1, −5, ... has a = 11 and d = −4 (a decreasing AP)." },
      { t: "ul", items: ["**Q10.** APs: natural numbers (d = 1), odd numbers (d = 2), 1, 4, 7, ... (d = 3), −7, −3, 1, ... (d = 4). Not APs: triangular, square, primes, 6, 12, 24, ..., 1, [1|2], [1|3], ... (the differences are not constant)."] },
      { t: "dia", id: "sg_line" },
      { t: "p", s: "**Visualising an AP:** the points (n, t_{n}) of an AP lie on a straight line; the points of a GP do not." },
      { t: "ul", items: ["**Q11.** (i) 2, 5, 8, 11, ...: d = 3, t_{n} = 3n − 1 and t_{n} = t_{n−1} + 3. (ii) −5, −1, 3, 7, ...: d = 4, t_{n} = 4n − 9 and t_{n} = t_{n−1} + 4. The points (n, t_{n}) of each lie on a straight line.", "**Q12.** (i) [1|2], [5|2], [9|2], [13|2], ...: a = [1|2], d = 2, so t_{n} = 2n − [3|2]. (ii) 1.5, 3.5, 5.5, 7.5, ...: a = 1.5, d = 2, so t_{n} = 2n − 0.5."] },
      exm(6, "A taxi charges 200 for booking plus 40 per km. Find the fare sequence and the fare for 10 km.", ["Fares: 240, 280, 320, ...: an AP with a = 240 and d = 40", "t_{n} = 200 + 40n", "10 km: 200 + 400 = 600"], "t_{n} = 200 + 40n; the fare for 10 km is 600"),
    ],
  },
  {
    id: "sg7", category: "Sum", title: "Sum of the First n Natural Numbers", heading: "The Reversal Method",
    sub: "Adding forwards and backwards, the formula for S_{n} and triangular numbers.",
    blocks: [
      { t: "p", s: "**Reversal method:** write the sum forwards and backwards and add; each pair gives the same total. For 1 to 10: S = 1 + 2 + ... + 10 and S = 10 + 9 + ... + 1. Each pair adds to 11, so 2S = 10 × 11 and S = 55." },
      { t: "dia", id: "sg_reversal" },
      { t: "eq", lines: ["S_{n} = 1 + 2 + ... + n = [n(n + 1)|2]"] },
      { t: "note", title: "History", s: "Āryabhaṭa's Āryabhaṭīya (Gaṇitapāda, Verse 19) gives the sum as the average of the first and last terms multiplied by the number of terms." },
      { t: "ul", items: ["**Q13.** S_{20} = 210, S_{50} = 1275, S_{1000} = 500500. 25 + 26 + ... + 58 = S_{58} − S_{24} = 1711 − 300 = 1411.", "**Q14.** The nth triangular number is t_{n} = [n(n + 1)|2]: the 10th is 55, the 17th is 153 and the 80th is 3240."] },
    ],
  },
  {
    id: "sg8", category: "Exercise 8.2", title: "Exercise Set 8.2", heading: "Point-wise Answers to Questions 15 to 21",
    sub: "Terms, number of terms, sums and real-life APs.",
    blocks: [
      { t: "ul", items: ["**Q15.** 3, 8, 13, 18, ...: a = 3, d = 5. t_{10} = 3 + 9 × 5 = 48 and t_{26} = 3 + 25 × 5 = 128.", "**Q16.** 21, 18, 15, ...: 21 − 3(n − 1) = −81 gives n − 1 = 34, so −81 is the 35th term. 21 − 3(n − 1) = 0 gives n = 8: yes, 0 is the 8th term.", "**Q17.** 11, 8, 5, 2, ...: t_{n} = 14 − 3n; the recursive rule is t_{1} = 11, t_{n} = t_{n−1} − 3.", "**Q18.** a + 2d = 12 and a + 49d = 106 give 47d = 94, so d = 2 and a = 8. Then t_{29} = 8 + 28 × 2 = 64.", "**Q19.** The 2-digit multiples of 3 are 12, 15, ..., 99: n = [99 − 12|3] + 1 = 30. Their sum = [30|2] × (12 + 99) = 1665.", "**Q20.** 500000 + 20000k = 700000 gives k = 10. After 10 increments, that is, in the 11th year, the salary reaches 7,00,000.", "**Q21.** Marbles in rows of 1, 2, 3, ..., 25: S_{25} = [25 × 26|2] = 325 marbles."] },
    ],
  },
];
