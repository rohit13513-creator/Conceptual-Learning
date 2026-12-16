import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./sgNotesA";

// Class IX Maths, Predicting What Comes Next: Exploring Sequences and Progressions.
// Topics 9 to 15: geometric progressions and fractals, Exercise 8.3, end-of-topic exercises, important facts, practice, Competition Corner, mind map.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, _{..} is a subscript, [a|b] is a stacked fraction.

export const SG_B: CTopic[] = [
  {
    id: "sg9", category: "GP", title: "Geometric Progressions", heading: "A Constant Ratio",
    sub: "Common ratio, nth term, checking a GP, doubling pattern and the Sierpiński triangle.",
    blocks: [
      { t: "p", s: "**Geometric progression (GP):** a sequence in which each term after the first is got by multiplying the previous term by a fixed number, the **common ratio r**." },
      { t: "dia", id: "sg_gpsquares" },
      { t: "ul", items: ["Doubling squares: 3, 6, 12, 24, 48, 96, ... = 3, 3 × 2, 3 × 2^{2}, 3 × 2^{3}, ..., so t_{n} = 3 × 2^{n−1}.", "Recursive rule: t_{1} = 3, t_{n} = 2t_{n−1}.", "Ratios: [6|3] = [12|6] = [24|12] = 2."] },
      { t: "eq", lines: ["General GP: a, ar, ar^{2}, ar^{3}, ...,    t_{n} = ar^{n−1}"] },
      { t: "ul", items: ["Checking for a GP: 1, 2, 4, 8, 16, ... has r = 2. 1, 3, 9, 27, 81, ... has r = 3. 1, −1, 1, −1, ... has r = −1."] },
      exm(7, "Show that 5, [15|4], [45|16], [135|64], ... is a GP and find t_{n}.", ["[15|4] ÷ 5 = [3|4]; [45|16] ÷ [15|4] = [3|4]; [135|64] ÷ [45|16] = [3|4]", "The common ratio is r = [3|4]", "t_{n} = 5 × ([3|4])^{n−1}"], "A GP with r = [3|4]; t_{n} = 5 × ([3|4])^{n−1}"),
      { t: "ul", items: ["**Q22.** (i) 2, 10, 50, 250, ...: r = 5, t_{n} = 2 × 5^{n−1}. (ii) 4, [8|3], [16|9], [32|27], ...: r = [2|3], t_{n} = 4 × ([2|3])^{n−1}. (iii) 3, −[3|2], [3|4], −[3|8], ...: r = −[1|2], t_{n} = 3 × (−[1|2])^{n−1}. All three are GPs.", "**Q23.** For t_{n} = 3 × 10^{n−1}: t_{1} = 3, t_{n} = 10t_{n−1} (n ≥ 2), giving 3, 30, 300, 3000, ..."] },
      { t: "p", s: "**Fractal:** a shape whose small parts look like the whole at different scales, as in tree branches, cauliflower, snowflakes and coastlines. **Sierpiński triangle:** from an equilateral triangle, join the midpoints of the sides and remove the middle triangle; repeat on every remaining triangle." },
      { t: "dia", id: "sg_sier" },
      { t: "table", head: ["Stage n", "0", "1", "2", "3", "4", "5", "n"], rows: [["Black triangles", "1", "3", "9", "27", "81", "243", "3^{n}"], ["Black area", "1", "0.75", "0.5625", "0.42", "0.32", "0.24", "(0.75)^{n}"]] },
      { t: "ul", items: ["The number of triangles is a GP with r = 3 and t_{n} = 3^{n}; it grows very fast.", "The black area is a GP with r = [3|4] and s_{n} = ([3|4])^{n}; it shrinks closer and closer to 0."] },
      { t: "note", title: "History", s: "Wacław Sierpiński (1882 to 1969), a Polish mathematician, studied this gasket, one of the earliest known fractals." },
    ],
  },
  {
    id: "sg10", category: "Exercise 8.3", title: "Exercise Set 8.3", heading: "Point-wise Answers to Questions 24 to 30",
    sub: "Terms of a GP, a bouncing ball and the Sierpiński carpet.",
    blocks: [
      exm(8, "A ball dropped from 24 ft rises to [3|4] of its previous height each bounce. After which bounce does it stay below [1|6] of 24 ft (4 ft)?", ["Heights: 18, 13.5, 10.125, 7.59, 5.70, 4.27, 3.20 ft (a GP with a = 18 and r = [3|4])", "The 6th bounce gives 4.27 ft, which is still above 4 ft; the 7th gives 3.20 ft"], "After the 7th bounce the ball stays below 4 ft"),
      { t: "dia", id: "sg_bounce" },
      { t: "ul", items: ["**Q24.** r = 2 and t_{8} = 192: t_{12} = t_{8} × 2^{4} = 192 × 16 = 3072.", "**Q25.** 5, 25, 125, ...: r = 5, t_{10} = 5^{10} = 9765625 and t_{n} = 5^{n}.", "**Q26.** t_{1} = 2, t_{n+1} = 3t_{n} − 2 gives 2, 4, 10, 28, 82, 244, 730, so 730 is the 7th term.", "**Q27.** 2 × 3^{n−1} = 4374 gives 3^{n−1} = 2187 = 3^{7}, so n = 8. Explicit rule: t_{n} = 2 × 3^{n−1}; recursive rule: t_{1} = 2, t_{n} = 3t_{n−1}.", "**Q28.** A ball dropped from 80 m rises to 60% each time. (i) After the 5th bounce: 80 × (0.6)^{5} = 6.22 m (6.2208). (ii) The bounce heights are 48, 28.8, 17.28, 10.368, 6.2208 (sum 110.6688), each travelled up and down, so the total distance until it hits the ground the 6th time = 80 + 2 × 110.6688 = 301.34 m.", "**Q29.** 2, 2√2, 4, ...: r = √2, and 2 × (√2)^{n−1} = 128 gives (√2)^{n−1} = 64 = (√2)^{12}, so n = 13."] },
      { t: "dia", id: "sg_carpet" },
      { t: "ul", items: ["**Q30.** Sierpiński carpet: (i) red squares in stages 0 to 3: 1, 8, 64, 512. (ii) Stages 4 and 5: 4096 and 32768. (iii) Explicit rule t_{n} = 8^{n}; recursive rule t_{0} = 1, t_{n} = 8t_{n−1}. (iv) The red area (stage 0 has area 1): 1, [8|9], [64|81], [512|729], ...; s_{n} = ([8|9])^{n} and s_{n} = [8|9] s_{n−1}. The area gets closer and closer to 0."] },
    ],
  },
  {
    id: "sg11", category: "End exercises", title: "End-of-Topic Exercises", heading: "Point-wise Answers to Questions 31 to 45",
    sub: "Terms of an AP and a GP, counting terms, sums of consecutive numbers and special sequences.",
    blocks: [
      { t: "ul", items: ["**Q31.** The 11th term is 38 and the 16th is 73: 5d = 35, d = 7 and a = 38 − 70 = −32. t_{31} = −32 + 30 × 7 = 178.", "**Q32.** t_{3} = 16 and t_{7} − t_{5} = 12: 2d = 12, d = 6 and a = 16 − 12 = 4. The AP is 4, 10, 16, 22, ...", "**Q33.** The three-digit multiples of 7 are 105, 112, ..., 994: n = [994 − 105|7] + 1 = 128.", "**Q34.** The multiples of 4 between 10 and 250 are 12, 16, ..., 248: n = [248 − 12|4] + 1 = 60.", "**Q35.** ar^{4} = 4ar^{2} gives r^{2} = 4, so r = 2 or −2. For r = 2: a(1 + 2) = −4, a = −[4|3], so −[4|3], −[8|3], −[16|3], ... For r = −2: a(1 − 2) = −4, a = 4, so 4, −8, 16, ...", "**Q36.** For k terms from m: k(2m + k − 1) = 200. The ways: 18 + 19 + 20 + 21 + 22 (5 terms) and 9 + 10 + ... + 16 (8 terms).", "**Q37.** Bacteria double every hour, starting from 30: 120 after 2 hours, 480 after 4 hours and 30 × 2^{n} after n hours.", "**Q38.** t_{4} + t_{8} = 24 gives 2a + 10d = 24 and t_{6} + t_{10} = 44 gives 2a + 14d = 44. So d = 5 and a = −13: −13, −8, −3.", "**Q39.** S_{44} = 990 and S_{45} = 1035, so the smallest n for which 1 + 2 + ... + n exceeds 1000 is n = 45."] },
      { t: "ul", items: ["**Q40.** 2, 8, 32, ...: 2 × 4^{n−1} = 131072 gives 4^{n−1} = 65536 = 4^{8}, so n = 9. Explicit rule t_{n} = 2 × 4^{n−1}; recursive rule t_{1} = 2, t_{n} = 4t_{n−1}.", "**Q41.** Three terms of a GP add to [13|12] and multiply to −1. Take [a|r], a, ar: the product a^{3} = −1, so a = −1. Then −[1|r] − 1 − r = [13|12] gives 12r^{2} + 25r + 12 = 0, so r = −[3|4] or −[4|3]. The terms are [4|3], −1, [3|4] (r = −[3|4]) or [3|4], −1, [4|3] (r = −[4|3]).", "**Q42.** The 4th, 10th and 16th terms of a GP are x = ar^{3}, y = ar^{9}, z = ar^{15}. Then y^{2} = a^{2}r^{18} = xz, and [y|x] = [z|y] = r^{6}, so x, y, z are in GP.", "**Q43.** a(1 + r + r^{2}) = 26 and a^{2}(1 + r^{2} + r^{4}) = 364. Using 1 + r^{2} + r^{4} = (1 + r + r^{2})(1 − r + r^{2}) we get a(1 − r + r^{2}) = 14. Solving gives a = 2 and r = 3: 2, 6, 18 (or 18, 6, 2).", "**Q44.** P_{1} = 1, P_{2} = 2, P_{n} = P_{1} + ... + P_{n−1} + 1: 1, 2, 4, 8, 16, 32, 64, 128. A simpler recursive rule is P_{n} = 2P_{n−1} and the explicit rule is P_{n} = 2^{n−1}.", "**Q45.** W_{1} = 1, W_{2} = 2, W_{n} = W_{1} + ... + W_{n−2} + 2: 1, 2, 3, 5, 8, 13, 21, 34. This is the Virahanka-Fibonacci sequence."] },
    ],
  },
  {
    id: "sg12", category: "Facts", title: "Important Facts", heading: "What to Remember",
    sub: "Terms, AP and GP rules, number of terms and the doubling sum.",
    blocks: [
      { t: "ul", items: ["A number is a term only if its position n works out to a natural number.", "An AP has a constant difference; its points (n, t_{n}) lie on a straight line.", "A GP has a constant ratio; its points do not lie on a line.", "Number of terms of an AP = [last − first|d] + 1.", "If x, y, z are in GP, then y^{2} = xz; if they are in AP, then 2y = x + z.", "A GP with 0 < r < 1 shrinks towards 0; with r > 1 it grows very fast.", "Doubling sum: 1 + 2 + 4 + ... + 2^{n−2} + 1 = 2^{n−1}."] },
      { t: "table", head: ["", "AP", "GP"], rows: [["Rule", "Constant difference d", "Constant ratio r"], ["nth term", "t_{n} = a + (n − 1)d", "t_{n} = ar^{n−1}"], ["Recursive", "t_{n} = t_{n−1} + d", "t_{n} = r × t_{n−1}"], ["Growth", "Linear growth or decay", "Repeated multiplication"]] },
      { t: "dia", id: "sg_formulas" },
    ],
  },
  {
    id: "sg13", category: "Practice", title: "Practice Examples", heading: "Six Types of Questions",
    sub: "Terms from a rule, is a number a term, AP from two terms, sum of natural numbers, GP terms, growth and decay.",
    blocks: [
      { t: "h", s: "Type 1: Terms from an explicit rule" },
      { t: "p", s: "**Method:** substitute n = 1, 2, 3, ... in the rule." },
      exm(9, "Find the first four terms of t_{n} = n^{2} + n.", ["n = 1: 1 + 1 = 2", "n = 2: 4 + 2 = 6; n = 3: 12; n = 4: 20"], "2, 6, 12, 20"),
      { t: "h", s: "Type 2: Is a number a term?" },
      { t: "p", s: "**Method:** set t_{n} equal to the number and solve; n must be a natural number." },
      exm(10, "Is 200 a term of 7, 11, 15, ...?", ["7 + 4(n − 1) = 200", "4n = 197, so n = 49.25", "n is not a natural number"], "Not a term"),
      { t: "h", s: "Type 3: AP from two terms" },
      { t: "p", s: "**Method:** subtract the two equations to get d, then find a." },
      exm(11, "The 5th term is 19 and the 9th term is 35. Find the AP.", ["a + 8d = 35 and a + 4d = 19, so 4d = 16 and d = 4", "a = 19 − 16 = 3"], "3, 7, 11, 15, ..."),
      { t: "h", s: "Type 4: Sum of natural numbers" },
      { t: "p", s: "**Method:** S_{n} = [n(n + 1)|2]; a block sum is S_{m} − S_{k}." },
      exm(12, "Find 51 + 52 + ... + 100.", ["S_{100} − S_{50}", "5050 − 1275 = 3775"], "3775"),
      { t: "h", s: "Type 5: GP terms" },
      { t: "p", s: "**Method:** find r = [t_{2}|t_{1}], then use ar^{n−1}." },
      exm(13, "Find the 7th term of 3, 6, 12, ...", ["r = 2", "3 × 2^{6} = 3 × 64"], "192"),
      { t: "h", s: "Type 6: Growth and decay by a ratio" },
      { t: "p", s: "**Method:** multiply by the ratio once for every step." },
      exm(14, "A car worth 6,00,000 loses 20% of its value each year. Find its value after 3 years.", ["r = 0.8", "600000 × 0.8^{3} = 600000 × 0.512"], "3,07,200"),
    ],
  },
  {
    id: "sg14", category: "Competition Corner", title: "Competition Corner", heading: "Exam-Style Problems With Quick Results",
    sub: "Sum of an AP, three numbers in AP, odd numbers, a term from the end, finding k and counting terms of a GP.",
    blocks: [
      { t: "key", title: "Useful results", s: "1) Sum of an AP of n terms = [n|2] (first + last) = [n|2][2a + (n − 1)d]. 2) 1 + 3 + 5 + ... (n terms) = n^{2}. 3) The nth term from the end of an AP with last term l: l − (n − 1)d. 4) Three numbers in AP can be taken as a − d, a, a + d; in GP as [a|r], a, ar." },
      exm(15, "Find the sum of the first 20 terms of 2, 5, 8, ...", ["Given: a = 2, d = 3", "Idea: S_{n} = [n|2][2a + (n − 1)d]", "10 × (4 + 57) = 610", "Check: the last term is 59 and 10 × (2 + 59) = 610"], "610"),
      exm(16, "Three numbers in AP have sum 15 and product 80. Find them.", ["Take a − d, a, a + d: the sum gives 3a = 15, so a = 5", "5(25 − d^{2}) = 80, so d^{2} = 9", "d = 3 gives 2, 5, 8", "Check: 2 × 5 × 8 = 80"], "2, 5, 8"),
      exm(17, "Find the sum of all odd numbers from 1 to 99.", ["Given: there are 50 odd numbers", "Idea: the sum of n odd numbers is n^{2}", "50^{2} = 2500", "Check: 25 × (1 + 99) = 2500"], "2500"),
      exm(18, "Find the 10th term from the end of 4, 9, 14, ..., 254.", ["Given: l = 254, d = 5", "Idea: l − (n − 1)d", "254 − 9 × 5 = 209", "Check: 254 = 4 + 50 × 5, so there are 51 terms; the 42nd term = 4 + 41 × 5 = 209"], "209"),
      exm(19, "If k − 1, 2k + 1, 4k + 1 are in AP, find k.", ["Given: three terms in AP", "Idea: 2 × middle = first + last", "4k + 2 = 5k", "Check: k = 2 gives 1, 5, 9 with d = 4"], "k = 2"),
      exm(20, "How many terms of the GP 1, 2, 4, ... are needed for a sum of 1023?", ["Given: 1 + 2 + ... + 2^{n−1} = 2^{n} − 1", "Idea: doubling pattern", "2^{n} = 1024, so n = 10", "Check: 2^{10} − 1 = 1023"], "10 terms"),
    ],
  },
  {
    id: "sg15", category: "Mind map", title: "Mind Map", heading: "Sequences at a Glance",
    sub: "How sequences, rules, APs, GPs and fractals connect.",
    blocks: [{ t: "mindmap" }],
  },
];
