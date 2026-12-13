import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Algebra Play, topics 16 to 19: competition corner (results, worked examples, magic squares and smart tricks) and the mind map.

export const AP_D: CTopic[] = [
  {
    id: "ap16", category: "Competition corner", title: "Competition Corner: Identities and Results", heading: "Results Used Again and Again",
    sub: "Ten identities, useful sums, divisibility facts; examples 39 to 43.",
    blocks: [
      { t: "h", s: "Algebraic identities" },
      { t: "p", s: "**Identity:** an equality that is true for every value of the letter-numbers. These identities are used most often:" },
      { t: "ol", items: ["(a + b)^{2} = a^{2} + 2ab + b^{2}", "(a − b)^{2} = a^{2} − 2ab + b^{2}", "(a + b)(a − b) = a^{2} − b^{2}", "(x + a)(x + b) = x^{2} + (a + b)x + ab", "(a + b + c)^{2} = a^{2} + b^{2} + c^{2} + 2ab + 2bc + 2ca", "(a + b)^{3} = a^{3} + b^{3} + 3ab(a + b)", "(a − b)^{3} = a^{3} − b^{3} − 3ab(a − b)", "a^{3} + b^{3} = (a + b)(a^{2} − ab + b^{2})", "a^{3} − b^{3} = (a − b)(a^{2} + ab + b^{2})", "a^{3} + b^{3} + c^{3} − 3abc = (a + b + c)(a^{2} + b^{2} + c^{2} − ab − bc − ca)"] },
      { t: "dia", id: "ap_identity" },
      { t: "key", title: "A special case", s: "If a + b + c = 0, then a^{3} + b^{3} + c^{3} = 3abc." },
      { t: "h", s: "Useful sums and patterns" },
      { t: "ol", items: ["1 + 2 + 3 + … + n = [n(n + 1)|2]", "1 + 3 + 5 + … (n odd numbers) = n^{2}", "1^{2} + 2^{2} + … + n^{2} = [n(n + 1)(2n + 1)|6]", "1^{3} + 2^{3} + … + n^{3} = ([n(n + 1)|2])^{2}", "Consecutive numbers: n, n + 1, n + 2, …", "Consecutive odd or even numbers: n, n + 2, n + 4, …", "A 2-digit number = 10a + b", "A 3-digit number = 100a + 10b + c"] },
      { t: "h", s: "Divisibility using algebra" },
      { t: "ol", items: ["n^{3} − n = (n − 1) n (n + 1) is a product of 3 consecutive numbers, so it is divisible by 6.", "For odd n, n^{2} − 1 = (n − 1)(n + 1) is a product of two consecutive even numbers, so it is divisible by 8.", "The product of 4 consecutive numbers plus 1 is a perfect square: n(n + 1)(n + 2)(n + 3) + 1 = (n^{2} + 3n + 1)^{2}.", "The sum of 3 consecutive numbers is 3 × the middle number.", "The sum of 5 consecutive numbers is 5 × the middle number.", "aaa (like 777) = 111 × a = 3 × 37 × a."] },
      { t: "h", s: "Competitive examples" },
      exm(39, "Find 998^{2} using an identity.", ["998^{2} = (1000 − 2)^{2}", "= 1000000 − 4000 + 4", "= 996004"], "996004"),
      exm(40, "Find 102 × 98 without multiplying directly.", ["102 × 98 = (100 + 2)(100 − 2)", "= 10000 − 4", "= 9996"], "9996"),
      exm(41, "If a + b = 10 and ab = 21, find a^{2} + b^{2} and a − b (a is more than b).", ["a^{2} + b^{2} = (a + b)^{2} − 2ab = 100 − 42 = 58", "(a − b)^{2} = (a + b)^{2} − 4ab = 100 − 84 = 16", "a − b = 4"], "a^{2} + b^{2} = 58 and a − b = 4"),
      exm(42, "If x + [1|x] = 5, find x^{2} + [1|x^{2}] and x^{4} + [1|x^{4}].", ["x^{2} + [1|x^{2}] = 5^{2} − 2 = 23", "x^{4} + [1|x^{4}] = 23^{2} − 2 = 527"], "23 and 527"),
      exm(43, "If a + b + c = 0, find [a^{3} + b^{3} + c^{3}|abc].", ["When a + b + c = 0, a^{3} + b^{3} + c^{3} = 3abc", "The fraction = [3abc|abc] = 3"], "3"),
    ],
  },
  {
    id: "ap17", category: "Competition corner", title: "Competition Corner: Worked Examples", heading: "Numbers, Ages and Proofs",
    sub: "Consecutive odd numbers, digits, simultaneous equations, ages, proofs; examples 44 to 50.",
    blocks: [
      exm(44, "The sum of three consecutive odd numbers is 75. Find them.", ["Let them be n − 2, n, n + 2", "Sum = 3n = 75, so n = 25"], "23, 25, 27"),
      exm(45, "A 2-digit number's digits add up to 9. When the digits are reversed, the number increases by 27. Find the number.", ["Let the number be 10a + b with a + b = 9", "Reversed − original = 9(b − a) = 27, so b − a = 3", "a + b = 9 and b − a = 3 give b = 6, a = 3"], "36"),
      exm(46, "Solve: 2x + 3y = 13 and 3x − y = 3.", ["Multiply the second equation by 3: 9x − 3y = 9", "Add to the first: 11x = 22, so x = 2", "3(2) − y = 3, so y = 3"], "x = 2, y = 3"),
      exm(47, "A father is 30 years older than his son. In 5 years, he will be 3 times as old as his son. Find their present ages.", ["Let the son be s; father = s + 30", "s + 35 = 3(s + 5)", "s + 35 = 3s + 15, so 2s = 20"], "Son = 10 years, father = 40 years"),
      exm(48, "Show that the difference of the squares of two consecutive numbers equals their sum.", ["(n + 1)^{2} − n^{2} = n^{2} + 2n + 1 − n^{2}", "= 2n + 1", "= n + (n + 1)"], "Difference = sum of the two numbers"),
      exm(49, "Prove that n^{3} − n is divisible by 6 for every whole number n, and check for n = 5.", ["n^{3} − n = n(n^{2} − 1) = (n − 1) × n × (n + 1)", "Among 3 consecutive numbers, one is a multiple of 3 and at least one is even", "So the product is divisible by 2 × 3 = 6", "Check: 5^{3} − 5 = 120 = 6 × 20"], "Divisible by 6; 120 = 6 × 20"),
      exm(50, "Find the sum 1 + 2 + 3 + … + 100 and the sum of the first 20 odd numbers.", ["1 + 2 + … + 100 = [100 × 101|2] = 5050", "First 20 odd numbers: 20^{2} = 400"], "5050 and 400"),
    ],
  },
  {
    id: "ap18", category: "Competition corner", title: "Competition Corner: Magic Squares and Smart Tricks", heading: "Centre of a Magic Square, Quick Calculations",
    sub: "The 3 × 3 magic square, five smart tricks; examples 51 to 57.",
    blocks: [
      { t: "h", s: "Magic squares with algebra" },
      { t: "p", s: "**Magic square:** a square grid in which every row, column and diagonal has the same sum (the magic sum). Every 3 × 3 magic square can be written with centre a, as shown in the picture." },
      { t: "dia", id: "ap_magic" },
      { t: "note", title: "Fig. 11", s: "General 3 × 3 magic square (magic sum = 3a). Each line adds up to 3a, so the magic sum is always 3 × the centre number." },
      { t: "h", s: "Smart tricks" },
      { t: "ol", items: ["**Squaring near 100:** 103^{2} = (100 + 3)^{2} = 10000 + 600 + 9 = 10609.", "**Product of numbers around a centre:** 47 × 53 = (50 − 3)(50 + 3) = 2500 − 9 = 2491.", "**Reciprocal pairs:** if x + [1|x] = k, then x^{2} + [1|x^{2}] = k^{2} − 2.", "**Largest product for a fixed sum:** the product of two numbers with a fixed sum is largest when the numbers are equal, because ab = [(a + b)^{2} − (a − b)^{2}|4].", "**Pyramid tops:** for n rows, the multipliers are row n of Pascal's triangle (for 5 rows: 1, 4, 6, 4, 1)."] },
      { t: "dia", id: "ap_smart" },
      exm(51, "Find the top of a 5-row number pyramid whose bottom row is 1, 2, 3, 4, 5.", ["Multipliers from Pascal's triangle: 1, 4, 6, 4, 1", "Top = 1 × 1 + 4 × 2 + 6 × 3 + 4 × 4 + 1 × 5", "= 1 + 8 + 18 + 16 + 5", "Top = 48"], "48"),
      exm(52, "The centre of a 3 × 3 magic square is 12. Find the magic sum and the sum of all the numbers in the square.", ["Magic sum = 3 × centre = 36", "Sum of all numbers = 3 rows × 36 = 108"], "Magic sum 36; total 108"),
      exm(53, "Two numbers have a sum of 20. Find the largest possible product.", ["The product is largest when the numbers are equal: 10 and 10", "Largest product = 100", "For example 9 × 11 = 99 and 8 × 12 = 96 are smaller"], "100"),
      exm(54, "Factorise: (i) x^{2} + 7x + 12 (ii) 4a^{2} − 9b^{2} (iii) x^{2} − 10x + 25.", ["(i) Two numbers with sum 7 and product 12 are 3 and 4: (x + 3)(x + 4)", "(ii) (2a)^{2} − (3b)^{2} = (2a + 3b)(2a − 3b)", "(iii) x^{2} − 2 × 5 × x + 5^{2} = (x − 5)^{2}"], "(x + 3)(x + 4); (2a + 3b)(2a − 3b); (x − 5)^{2}"),
      exm(55, "A number is doubled and 7 is added. The result is 5 more than 3 times the number. Find the number.", ["Let the number be x", "2x + 7 = 3x + 5", "x = 2"], "2"),
      exm(56, "A purse has ₹5 and ₹10 coins, 25 in all, worth ₹170. How many of each are there?", ["Let the ₹10 coins be t; ₹5 coins = 25 − t", "10t + 5(25 − t) = 170", "5t + 125 = 170, so t = 9"], "9 coins of ₹10 and 16 coins of ₹5"),
      exm(57, "Show that the product of four consecutive numbers plus 1 is a perfect square, using 5 × 6 × 7 × 8.", ["n(n + 3) = n^{2} + 3n and (n + 1)(n + 2) = n^{2} + 3n + 2", "Let m = n^{2} + 3n + 1; the product = (m − 1)(m + 1) = m^{2} − 1", "Product + 1 = m^{2}, a perfect square", "For n = 5: 5 × 6 × 7 × 8 + 1 = 1681 = 41^{2} (m = 25 + 15 + 1 = 41)"], "1681 = 41^{2}"),
    ],
  },
  { id: "ap19", category: "Mind map", title: "Mind Map of the Chapter", heading: "Algebra Play on One Page", sub: "Every idea of the chapter and how they connect.", blocks: [{ t: "mindmap" }] },
];
