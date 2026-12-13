import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// A Square and a Cube, topics 9 to 16: cubic numbers, patterns in cubes, taxicab numbers, cubes and odd numbers, cube roots,
// guessing cube roots, successive differences with true or false, history and the Square Pairs puzzle, and the summary table.

export const SQ_B: CTopic[] = [
  {
    id: "sq9", category: "Cubic numbers", title: "Cubic Numbers", heading: "Cubes Made of Unit Cubes",
    sub: "Perfect cubes, the cubes of the first 20 numbers, and cubes of fractions and negative numbers.",
    blocks: [
      { t: "ul", items: [
        "**Cube (solid):** a solid whose edges are all equal and meet at right angles.",
        "A cube of side 2 cm is made of 2 × 2 × 2 = 8 unit cubes, and a cube of side 3 cm of 3 × 3 × 3 = 27 unit cubes.",
        "A cube of side 4 has 4 layers of 4 × 4 = 16 unit cubes, i.e. **64** unit cubes.",
      ] },
      { t: "dia", id: "sq_cubes" },
      { t: "ul", items: [
        "**Perfect cube (cube number):** a number obtained by multiplying a number by itself three times, e.g. 1, 8, 27, 64, 125. We write n × n × n = n^{3} (read as 'n cubed').",
        "Numbers from 9 to 26 are not cubes, because 2^{3} = 8 and 3^{3} = 27.",
        "Fractions, decimals and negative numbers can also be cubed, e.g. ([2|3])^{3} = [8|27], (13.08)^{3} = 2237.810112 and (−6)^{3} = −216.",
        "The cube of a **negative** number is **negative**.",
      ] },
      { t: "h", s: "Cubes of the first 20 natural numbers" },
      { t: "table", head: ["n", "n^{3}", "n", "n^{3}", "n", "n^{3}", "n", "n^{3}"], rows: [
        ["1", "1", "6", "216", "11", "1331", "16", "4096"], ["2", "8", "7", "343", "12", "1728", "17", "4913"], ["3", "27", "8", "512", "13", "2197", "18", "5832"],
        ["4", "64", "9", "729", "14", "2744", "19", "6859"], ["5", "125", "10", "1000", "15", "3375", "20", "8000"],
      ] },
    ],
  },
  {
    id: "sq10", category: "Patterns in cubes", title: "Patterns in Cubes", heading: "Units Digits, Parity and Zeros of Cubes",
    sub: "Six patterns; how cubes differ from squares; example 24.",
    blocks: [
      { t: "ol", items: [
        "**Units digit:** a cube can end in **any** digit 0 to 9.",
        "**Matching digits:** numbers ending in 0, 1, 4, 5, 6, 9 have cubes ending in the **same** digit.",
        "**Swapping digits:** ending 2 gives a cube ending 8, and ending 8 gives 2.",
        "**Swapping digits:** ending 3 gives a cube ending 7, and ending 7 gives 3.",
        "**Parity:** the cube of an even number is even, and the cube of an odd number is odd.",
        "**Zeros:** a cube has 0, 3, 6, ... zeros at the end (a multiple of 3).",
      ] },
      { t: "dia", id: "sq_cdigits" },
      { t: "table", head: ["Units digit of number", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], rows: [["Units digit of cube", "0", "1", "8", "7", "4", "5", "6", "3", "2", "9"]] },
      { t: "ul", items: [
        "There are 2 one-digit cubes (1, 8), 2 two-digit cubes (27, 64) and 5 three-digit cubes (125 to 729).",
        "There are 3 one-digit squares, 6 two-digit squares and 22 three-digit squares. Cubes grow much faster than squares, so they are spread farther apart.",
      ] },
      exm(24, "Can a cube end with exactly two zeros?", ["A number with k zeros at the end has a cube with 3k zeros at the end", "So a cube has 0, 3, 6, ... zeros"], "No, a cube can never end with exactly two zeros"),
    ],
  },
  {
    id: "sq11", category: "Taxicab numbers", title: "Taxicab Numbers", heading: "The Hardy and Ramanujan Number 1729",
    sub: "A number that is a sum of two cubes in two ways; example 25.",
    blocks: [
      { t: "p", s: "G. H. Hardy once rode in a taxi numbered 1729 and called it a dull number. **Srinivasa Ramanujan** replied that it is the **smallest number that can be written as the sum of two cubes in two different ways**." },
      { t: "eq", lines: ["1729 = 1^{3} + 12^{3} = 9^{3} + 10^{3}"] },
      { t: "key", title: "Taxicab number", s: "A **taxicab number** is a number that is the sum of two cubes in two different ways. 1729 is also called the Hardy–Ramanujan number." },
      exm(25, "Write the next two taxicab numbers, 4104 and 13832, as sums of two cubes in two ways.", ["4104 = 2^{3} + 16^{3} = 8 + 4096", "4104 = 9^{3} + 15^{3} = 729 + 3375", "13832 = 2^{3} + 24^{3} = 8 + 13824", "13832 = 18^{3} + 20^{3} = 5832 + 8000"], "Both are sums of two cubes in two different ways"),
    ],
  },
  {
    id: "sq12", category: "Cubes and odd numbers", title: "Cubes and Consecutive Odd Numbers", heading: "n^{3} Is the Sum of n Odd Numbers",
    sub: "A table of odd-number sums that give cubes; example 26.",
    blocks: [
      { t: "dia", id: "sq_cubeodd" },
      { t: "table", head: ["Odd numbers", "Sum"], rows: [
        ["1", "1 = 1^{3}"], ["3 + 5", "8 = 2^{3}"], ["7 + 9 + 11", "27 = 3^{3}"], ["13 + 15 + 17 + 19", "64 = 4^{3}"],
        ["21 + 23 + 25 + 27 + 29", "125 = 5^{3}"], ["31 + 33 + 35 + 37 + 39 + 41", "216 = 6^{3}"],
      ] },
      { t: "key", title: "Rule", s: "n^{3} is the sum of **n consecutive odd numbers**. The first of them is **n^{2} − n + 1**, e.g. for n = 4 it is 16 − 4 + 1 = 13." },
      exm(26, "Find 91 + 93 + 95 + 97 + 99 + 101 + 103 + 105 + 107 + 109 without adding.", ["There are 10 numbers", "For n = 10, the first odd number is 10^{2} − 10 + 1 = 91, which matches"], "Sum = 10^{3} = 1000"),
    ],
  },
  {
    id: "sq13", category: "Cube roots", title: "Cube Roots", heading: "Undoing a Cube",
    sub: "Cube root, the prime factor method with triplets; examples 27 to 31.",
    blocks: [
      { t: "ul", items: [
        "**Cube root:** if y = x^{3}, then x is the cube root of y. E.g. 2^{3} = 8, so the cube root of 8 is 2. Similarly the cube root of 27 is 3 and of 1000 is 10.",
        "A number has only **one** real cube root.",
        "The cube root of a **negative** number is negative, e.g. the cube root of −216 is −6.",
      ] },
      { t: "key", title: "Prime factorisation rule", s: "A number is a perfect cube if its prime factors can be **split into three identical groups** (every prime appears in **triplets**). The product of **one group** is the cube root." },
      { t: "p", s: "In the cube of a number, each prime factor of the number appears **three** times." },
      { t: "table", head: ["Number", "Its cube"], rows: [["4 = 2 × 2", "64 = 2^{3} × 2^{3}"], ["6 = 2 × 3", "216 = 2^{3} × 3^{3}"], ["15 = 3 × 5", "3375 = 3^{3} × 5^{3}"], ["12 = 2 × 2 × 3", "1728 = 2^{3} × 2^{3} × 3^{3}"]] },
      { t: "dia", id: "sq_triplets" },
      exm(27, "Is 3375 a perfect cube? Find the cube root of 3375.", ["3375 = 3 × 3 × 3 × 5 × 5 × 5", "Triplets: (3 × 3 × 3) × (5 × 5 × 5)", "One from each triplet: 3 × 5 = 15"], "Yes; the cube root of 3375 is 15"),
      exm(28, "Is 500 a perfect cube?", ["500 = 2 × 2 × 5 × 5 × 5", "5 forms a triplet, but 2 appears only twice"], "500 is not a perfect cube"),
      exm(29, "Find the cube roots of (i) 64 (ii) 512 (iii) 729.", ["(i) 64 = 2^{6} = (2^{2})^{3}, so the cube root is 4", "(ii) 512 = 2^{9} = (2^{3})^{3}, so the cube root is 8", "(iii) 729 = 3^{6} = (3^{2})^{3}, so the cube root is 9"], "(i) 4 (ii) 8 (iii) 9"),
      exm(30, "Find the cube roots of 27000 and 10648.", ["27000 = 2^{3} × 3^{3} × 5^{3}, so the cube root is 2 × 3 × 5 = 30", "10648 = 2^{3} × 11^{3}, so the cube root is 2 × 11 = 22"], "30 and 22"),
      exm(31, "By what number must 1323 be multiplied to make it a perfect cube?", ["1323 = 3 × 3 × 3 × 7 × 7", "3 forms a triplet, but 7 appears only twice", "Multiply by 7: 1323 × 7 = 9261 = 21^{3}"], "Multiply by 7"),
    ],
  },
  {
    id: "sq14", category: "Guessing cube roots", title: "Guessing Cube Roots of Perfect Cubes", heading: "Three Steps Without Factorising",
    sub: "Units digit, split off three digits, find the tens digit; example 32.",
    blocks: [
      { t: "p", s: "**Guessing a cube root** means finding the cube root of a perfect cube from its units digit and its leading digits. For a perfect cube of up to 6 digits, the cube root has at most 2 digits and can be found in three steps:" },
      { t: "ol", items: [
        "**Units digit of the root:** read it from the units digit of the cube, using the table of units digits.",
        "**Split:** remove the last three digits of the cube and look at the number left.",
        "**Tens digit of the root:** the largest number whose cube is less than or equal to the number left.",
      ] },
      exm(32, "Guess the cube roots of 1331, 4913, 12167 and 32768 (all perfect cubes).", ["1331: ends in 1, so the root ends in 1; left part 1, and 1^{3} = 1; root 11", "4913: ends in 3, so the root ends in 7; left part 4, and 1^{3} ≤ 4 < 2^{3}; root 17", "12167: ends in 7, so the root ends in 3; left part 12, and 2^{3} ≤ 12 < 3^{3}; root 23", "32768: ends in 8, so the root ends in 2; left part 32, and 3^{3} ≤ 32 < 4^{3}; root 32"], "The cube roots are 11, 17, 23 and 32"),
    ],
  },
  {
    id: "sq15", category: "Successive differences", title: "Successive Differences and True or False", heading: "Squares Level Off at Two, Cubes at Three",
    sub: "Differences of differences; checking statements; examples 33 and 34.",
    blocks: [
      { t: "p", s: "**Successive differences** are the differences between neighbouring terms of a sequence, then the differences of those differences, and so on." },
      { t: "dia", id: "sq_diff" },
      { t: "ul", items: [
        "For **squares**, the differences become equal after **two** levels (the constant difference is 2).",
        "For **cubes**, the differences become equal after **three** levels, and the constant difference is **6**.",
      ] },
      exm(33, "State true or false: (i) The cube of any odd number is even. (ii) No perfect cube ends with 8. (iii) The cube of a 2-digit number may be a 3-digit number. (iv) The cube of a 2-digit number may have seven or more digits. (v) Cube numbers have an odd number of factors.", ["(i) False: odd × odd × odd is odd, e.g. 3^{3} = 27", "(ii) False: 2^{3} = 8 and 12^{3} = 1728 end in 8", "(iii) False: the smallest 2-digit number gives 10^{3} = 1000, which has 4 digits", "(iv) False: the largest 2-digit number gives 99^{3} = 970299, which has only 6 digits", "(v) False: 8 has 4 factors (1, 2, 4, 8); only cubes that are also squares, like 64, have an odd number"], "All five statements are false"),
      exm(34, "Which is the greatest: (i) 67^{3} − 66^{3} (ii) 43^{3} − 42^{3} (iii) 67^{2} − 66^{2} (iv) 43^{2} − 42^{2}?", ["Difference of consecutive squares: (n + 1)^{2} − n^{2} = 2n + 1", "(iii) 67^{2} − 66^{2} = 133 and (iv) 43^{2} − 42^{2} = 85", "Difference of consecutive cubes: (n + 1)^{3} − n^{3} = 3n^{2} + 3n + 1, which is much larger and grows with n", "(i) 67^{3} − 66^{3} = 3 × 66^{2} + 3 × 66 + 1 = 13267, and (ii) 43^{3} − 42^{3} = 5419"], "(i) 67^{3} − 66^{3} is the greatest"),
    ],
  },
  {
    id: "sq16", category: "History and puzzle", title: "History of Squares and Cubes, and Square Pairs", heading: "Varga, Ghana and a Puzzle",
    sub: "Babylonian tablets, Sanskrit words for square and cube; the Square Pairs puzzle; example 35.",
    blocks: [
      { t: "ul", items: [
        "The **Babylonians** made the first known lists of squares and cubes on clay tablets around 1700 BCE, for land measurement and building design.",
        "In ancient Sanskrit works, **varga** meant both a square figure and the square of a number. **Ghana** meant both a solid cube and a number multiplied by itself three times. The fourth power was called **varga-varga**.",
        "**Aryabhata** (499 CE) wrote that a square figure of four equal sides and the number for its area are called varga.",
        "The word **mula** (root of a plant, origin) was used for roots: **varga-mula** (square root) and **ghana-mula** (cube root). This idea passed into Arabic (jidhr) and Latin (radix), which is why the English word 'root' is used.",
        "**Brahmagupta** (628 CE) used the word **pada** for root. He wrote that the pada (root) of a krti (square) is that of which it is a square.",
      ] },
      { t: "h", s: "Puzzle: Square Pairs" },
      { t: "p", s: "A **square pair** is two numbers whose sum is a perfect square. Numbers can be arranged so that every two neighbours add up to a square, e.g. 3, 6, 10, 15, 1 (3 + 6 = 9, 6 + 10 = 16, 10 + 15 = 25, 15 + 1 = 16)." },
      exm(35, "Arrange the numbers 1 to 17 in a row so that every pair of neighbours adds up to a square.", ["The possible sums are 4, 9, 16 and 25", "16 can pair only with 9 (sum 25), and 17 only with 8 (sum 25), so 16 and 17 must be at the two ends", "16, 9, 7, 2, 14, 11, 5, 4, 12, 13, 3, 6, 10, 15, 1, 8, 17", "This is the only way (apart from writing it backwards), because the two ends are fixed and each step is forced"], "16, 9, 7, 2, 14, 11, 5, 4, 12, 13, 3, 6, 10, 15, 1, 8, 17"),
    ],
  },
  {
    id: "sq17", category: "Summary", title: "Summary", heading: "The Key Results in One Table",
    sub: "Squares, cubes and their tests side by side.",
    blocks: [
      { t: "table", head: ["Idea", "Key result"], rows: [
        ["Square number", "n × n = n^{2}; only squares have an odd number of factors"],
        ["Units digit of a square", "0, 1, 4, 5, 6 or 9 (never 2, 3, 7, 8)"],
        ["Zeros at the end of a square", "Always an even number"],
        ["Sum of first n odd numbers", "n^{2}"],
        ["Numbers between n^{2} and (n + 1)^{2}", "2n"],
        ["Two consecutive triangular numbers", "Add up to a square"],
        ["Perfect square test", "Prime factors split into two identical groups"],
        ["Cube number", "n × n × n = n^{3}"],
        ["Units digit of a cube", "Any digit 0 to 9"],
        ["Perfect cube test", "Prime factors split into three identical groups"],
        ["Taxicab number 1729", "1^{3} + 12^{3} = 9^{3} + 10^{3}"],
      ] },
    ],
  },
];
