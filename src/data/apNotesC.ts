import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Algebra Play, topics 11 to 15: divisibility tricks, repeating numbers, word puzzles, odd numbers and Karim's genie, summary of results.

export const AP_C: CTopic[] = [
  {
    id: "ap11", category: "Divisibility tricks", title: "Decoding Divisibility Tricks: Reverse", heading: "Reverse and Subtract, Reverse and Add",
    sub: "Why the difference is divisible by 9 and the sum by 11; examples 25 and 26.",
    blocks: [
      { t: "ul", items: ["A 2-digit number with tens digit a and units digit b is written ab, and its value is 10a + b.", "Its reverse ba has the value 10b + a.", "A 3-digit number abc has the value 100a + 10b + c."] },
      { t: "dia", id: "ap_digits" },
      { t: "h", s: "Reverse and subtract: always divisible by 9" },
      { t: "p", s: "Mukta's trick: choose a 2-digit number with different digits, reverse it, find the difference and divide by 9. There is never a remainder." },
      { t: "dia", id: "ap_div9" },
      { t: "ul", items: ["**Given:** a 2-digit number ab with b more than a, and its reverse ba.", "**To prove:** ba − ab is divisible by 9."] },
      { t: "ol", items: ["ba − ab = (10b + a) − (10a + b) (place value).", "= 10b − b − 10a + a (removing brackets).", "= 9b − 9a (collecting like terms).", "= 9 (b − a) (taking 9 common)."] },
      { t: "ul", items: ["**Result:** the difference is a multiple of 9.", "If a is more than b, then ab − ba = 9 (a − b), again a multiple of 9.", "The **quotient** (the result of a division) on dividing by 9 is the difference of the two digits."] },
      exm(25, "Take 47. Reverse, subtract and divide by 9. What is the quotient?", ["Reverse: 74", "74 − 47 = 27", "27 divided by 9 = 3", "Quotient 3 = 7 − 4, the difference of the digits"], "Quotient 3, the difference of the digits"),
      { t: "h", s: "Reverse and add: always divisible by 11" },
      { t: "p", s: "Examples: 31 + 13 = 44, 28 + 82 = 110, 12 + 21 = 33. All these sums are multiples of 11." },
      exm(26, "Show that ab + ba is always divisible by 11.", ["ab + ba = (10a + b) + (10b + a)", "= 11a + 11b", "= 11 (a + b)", "Always divisible by 11; the quotient is the sum of the digits"], "ab + ba = 11 (a + b)"),
    ],
  },
  {
    id: "ap12", category: "Divisibility tricks", title: "Decoding Divisibility Tricks: Cycling and Repeating", heading: "Three Digits Cycled, Three Digits Repeated",
    sub: "abc + bca + cab, and abcabc divided by 7, 11 and 13; examples 27 and 28.",
    blocks: [
      { t: "h", s: "Cycling three digits: divisible by 37 and by 3" },
      exm(27, "For a 3-digit number abc, show that abc + bca + cab is divisible by 37 and by 3.", ["abc = 100a + 10b + c, bca = 100b + 10c + a, cab = 100c + 10a + b", "Sum = 111a + 111b + 111c = 111 (a + b + c)", "111 = 3 × 37", "Sum = 3 × 37 × (a + b + c), so it is divisible by both 37 and 3"], "The sum is 111 (a + b + c) = 3 × 37 × (a + b + c)"),
      { t: "dia", id: "ap_cycle" },
      { t: "h", s: "Repeating a 3-digit number" },
      exm(28, "Write a 3-digit number twice to get abcabc. Divide it by 7, then by 11, then by 13. What is left, and why?", ["abcabc = abc × 1000 + abc = abc × 1001", "1001 = 7 × 11 × 13", "Dividing by 7, 11 and 13 removes the factor 1001", "The original number abc is left", "For example 254254 divided by 7 = 36322, divided by 11 = 3302, divided by 13 = 254"], "The original number abc is left"),
      { t: "dia", id: "ap_repeat" },
      { t: "note", title: "Why 1001", s: "Writing abc twice moves the first abc three places to the left, which multiplies it by 1000. So abcabc = abc × 1000 + abc = abc × 1001." },
    ],
  },
  {
    id: "ap13", category: "Word puzzles", title: "Solving Puzzles with Algebra", heading: "Four Steps for Every Word Puzzle",
    sub: "Flowers and ponds, horses and hens, ages, cows and a dosa cart; examples 29 to 34.",
    blocks: [
      { t: "p", s: "Word puzzles are solved in four steps:" },
      { t: "ol", items: ["Choose a letter-number for the unknown quantity.", "Write the other quantities in terms of it.", "Form an equation from the given condition.", "Solve and check the answer in the original puzzle."] },
      { t: "dia", id: "ap_steps4" },
      exm(29, "A person dips his flowers in a magic pond that doubles them, then places some in shrine 1. He repeats this at ponds 2 and 3, placing an equal number in each shrine, and none are left. How many flowers did he start with, and how many did he place in each shrine?", ["Let him start with x flowers and place k in each shrine", "After shrine 1: 2x − k", "After shrine 2: 2(2x − k) − k = 4x − 3k", "At pond 3: 2(4x − 3k) = k, so 8x − 6k = k, that is 8x = 7k", "Smallest whole numbers: x = 7, k = 8", "Check: 7, then 14 − 8 = 6, then 12 − 8 = 4, then 8 − 8 = 0 ✓"], "He started with 7 flowers and placed 8 in each shrine"),
      { t: "dia", id: "ap_flowers" },
      exm(30, "A farm has horses and hens with 55 heads and 150 legs. How many of each are there?", ["Let the horses be h; then hens = 55 − h", "Legs: 4h + 2(55 − h) = 150", "4h + 110 − 2h = 150", "2h = 40, so h = 20"], "20 horses and 35 hens"),
      exm(31, "Solve the horses and hens puzzle without letter-numbers.", ["If all 55 animals were hens: 55 × 2 = 110 legs", "Extra legs = 150 − 110 = 40", "Each horse has 2 more legs than a hen, so horses = 40 divided by 2 = 20"], "20 horses, 35 hens"),
      exm(32, "A mother is 5 times her daughter's age. In 6 years she will be 3 times her daughter's age. How old is the daughter now?", ["Let the daughter be d years; mother = 5d", "In 6 years: 5d + 6 = 3(d + 6)", "5d + 6 = 3d + 18", "2d = 12"], "The daughter is 6 years old (the mother is 30)"),
      exm(33, "Naina has twice as many cows as Gauri. If Naina gives 3 cows to Gauri, they have equal numbers. How many cows does each have?", ["Let Gauri have g cows; Naina has 2g", "2g − 3 = g + 3", "g = 6"], "Gauri has 6 cows and Naina has 12"),
      exm(34, "A dosa cart costs ₹5000 rent per day and ₹10 per dosa. (i) To sell 100 dosas a day with a profit of ₹2000, what should the price be? (ii) If the price is ₹50, how many dosas give a profit of ₹2000?", ["Profit = income − (rent + cost of dosas)", "(i) Let the price be p. The cost is 5000 + 100 × 10 = 6000, so 100p minus 6000 = 2000", "100p = 8000, so p = ₹80", "(ii) Let n dosas be sold: 50n − (5000 + 10n) = 2000", "40n = 7000, so n = 175 dosas"], "(i) ₹80 (ii) 175 dosas"),
    ],
  },
  {
    id: "ap14", category: "Patterns and the genie", title: "Odd Numbers and Karim's Genie", heading: "The Fraction One Third and a Doubling Puzzle",
    sub: "Sum of odd numbers, why every fraction is one third; examples 35 to 38.",
    blocks: [
      { t: "h", s: "Odd numbers and the fraction one third" },
      { t: "p", s: "The sum of the first n odd numbers is n^{2}, for example 1 + 3 + 5 = 9 = 3^{2}." },
      { t: "dia", id: "ap_oddsum" },
      exm(35, "Evaluate [1|3], [1 + 3|5 + 7], [1 + 3 + 5|7 + 9 + 11]. What pattern appears, and what explains it?", ["[1|3] = [1|3]; [4|12] = [1|3]; [9|27] = [1|3]", "Every fraction equals [1|3]", "Numerator = first n odd numbers = n^{2}", "Numerator + denominator = first 2n odd numbers = (2n)^{2} = 4n^{2}", "Denominator = 4n^{2} − n^{2} = 3n^{2}", "Fraction = n^{2} divided by 3n^{2} = [1|3]"], "Every such fraction equals [1|3]"),
      { t: "h", s: "Karim and the Genie" },
      { t: "p", s: "Each time Karim goes around the tree, his coins double, and then he pays the genie 8 coins. After the third round, his doubled coins were exactly 8, so he was left with nothing." },
      exm(36, "(i) How many coins did Karim have at first?", ["Let him start with x coins", "Round 1: 2x − 8", "Round 2: 2(2x − 8) − 8 = 4x − 24", "Round 3 (before paying): 2(4x − 24) = 8x − 48", "8x − 48 = 8, so 8x = 56", "x = 7 coins", "Check: 7, then 14 − 8 = 6, then 12 − 8 = 4, then 8 − 8 = 0 ✓"], "7 coins"),
      { t: "dia", id: "ap_genie" },
      exm(37, "(ii) For what cost per round should Karim agree, if he wants his coins to increase?", ["With x coins and cost c per round, after one round he has 2x − c", "His coins increase if 2x − c is more than x, that is c is less than x", "The cost per round must be less than the coins he has at the start (for 7 coins, at most 6)"], "The cost must be less than the starting coins"),
      exm(38, "(iii) The genie knows Karim's coins. How should it set the cost so that it takes all the coins in 3 rounds?", ["Start: x coins; after 3 rounds: 8x − 4c − 2c − c = 8x − 7c", "All coins taken: 8x − 7c = 0", "c = [8x|7] (for x = 7, c = 8)", "For all coins in 1 round, c = 2x; in 2 rounds, c = [4x|3]"], "c = [8x|7]"),
      { t: "note", title: "Remember", s: "Algebra is very useful in modelling and understanding numerical scenarios, and it is an indispensable tool in justifying mathematical statements." },
    ],
  },
  {
    id: "ap15", category: "Summary", title: "Summary of Results", heading: "Idea and the Algebra Behind It",
    sub: "Every trick of the chapter and the algebra that explains it.",
    blocks: [
      { t: "table", head: ["Idea", "Algebra behind it"], rows: [["'Think of a number'", "The starting number x cancels out"], ["Date trick", "Answer − 165 = 100M + D"], ["3-row pyramid", "Top = a + 2b + c"], ["4-row pyramid", "Top = a + 3b + 3c + d"], ["2 × 2 calendar grid", "Sum = 4a + 16"], ["Largest □□ × □", "Largest digit as multiplier, others decreasing"], ["ab − ba", "9 (a − b)"], ["ab + ba", "11 (a + b)"], ["abc + bca + cab", "111 (a + b + c) = 3 × 37 × (a + b + c)"], ["abcabc", "abc × 1001 = abc × 7 × 11 × 13"], ["1 + 3 + 5 + … (n terms)", "n^{2}"]] },
      { t: "dia", id: "ap_summary" },
      { t: "ul", items: ["We applied algebra to analyse 'Think of a Number' tricks, number pyramids, grids, ways of forming numbers using given digits to maximise certain products, divisibility tricks, and various other problems.", "Algebra occurs in almost all areas of mathematics, science and beyond."] },
    ],
  },
];
