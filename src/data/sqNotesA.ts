import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 1), A Square and a Cube.
// Topics 1 to 7: the locker puzzle, square numbers, patterns in squares, odd numbers, gaps between squares, triangular numbers, square roots, estimating.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction. A cube root is written in words.

export const SQ_A: CTopic[] = [
  {
    id: "sq1", category: "The locker puzzle", title: "The Locker Puzzle", heading: "Which Lockers Stay Open?",
    sub: "100 people, 100 lockers, factor pairs and why only squares stay open; examples 1 and 2.",
    blocks: [
      { t: "p", s: "Queen Ratnamanjuri's will holds a puzzle with **100 lockers and 100 people**. Person 1 opens every locker. Person 2 **toggles** (switches to the opposite state, open to closed or closed to open) every 2nd locker, person 3 toggles every 3rd locker, and so on up to person 100. At the end, some lockers remain open." },
      { t: "dia", id: "sq_locker" },
      { t: "h", s: "How many times is a locker toggled?" },
      { t: "ul", items: [
        "**Toggle count:** the number of times a locker is opened or closed. Locker n is toggled once by every person whose number is a **factor** of n, so the toggle count is the **number of factors** of n.",
        "**Odd number of toggles:** the locker ends up **open**. **Even number of toggles:** it ends up **closed**.",
        "E.g. locker 6 has factors 1, 2, 3, 6, so it is toggled 4 times (open, close, open, close) and ends closed.",
      ] },
      { t: "h", s: "Factor pairs" },
      { t: "ul", items: [
        "**Factor pair (partner factors):** two factors whose product is the number, e.g. 1 × 6 and 2 × 3 for 6.",
        "Factors usually come in pairs, so most numbers have an **even** number of factors.",
        "In a number like 36, one pair is 6 × 6, where both partners are the same. That factor is counted only once, so 36 has an **odd** number of factors (1, 2, 3, 4, 6, 9, 12, 18, 36: nine factors).",
      ] },
      { t: "dia", id: "sq_pairs36" },
      { t: "key", title: "Square number", s: "A **square number** is a number that is a number multiplied by itself, e.g. 1 = 1 × 1, 4 = 2 × 2, 9 = 3 × 3. **Only square numbers have an odd number of factors.**" },
      exm(1, "Which lockers remain open at the end?", ["Open lockers have an odd number of factors", "Only squares have an odd number of factors"], "Lockers 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 (10 lockers)"),
      exm(2, "The passcode is made of the first five locker numbers toggled exactly twice. Find it.", ["A locker toggled exactly twice has exactly 2 factors: 1 and itself", "Such numbers are the prime numbers"], "Passcode: 2-3-5-7-11"),
    ],
  },
  {
    id: "sq2", category: "Square numbers", title: "Square Numbers", heading: "Squares, Areas and Perfect Squares",
    sub: "Why 1, 4, 9, 16 are called squares, and the squares of the first 30 numbers.",
    blocks: [
      { t: "ul", items: [
        "**Square number:** the product of a number with itself, n × n = n^{2} (read as 'n squared'), which is also the **area of a square of side n**.",
        "The area of a square of side n units is n × n square units. This is why 1, 4, 9, 16, ... are called squares.",
        "**Perfect square:** the square of a natural number, e.g. 1, 4, 9, 16, 25, ...",
        "Fractions and decimals can also be squared, e.g. ([3|2])^{2} = [9|4] and (2.5)^{2} = 6.25. These are squares, but **not perfect squares**.",
      ] },
      { t: "dia", id: "sq_squares" },
      { t: "h", s: "Squares of the first 30 natural numbers" },
      { t: "table", head: ["n", "n^{2}", "n", "n^{2}", "n", "n^{2}"], rows: [
        ["1", "1", "11", "121", "21", "441"], ["2", "4", "12", "144", "22", "484"], ["3", "9", "13", "169", "23", "529"],
        ["4", "16", "14", "196", "24", "576"], ["5", "25", "15", "225", "25", "625"], ["6", "36", "16", "256", "26", "676"],
        ["7", "49", "17", "289", "27", "729"], ["8", "64", "18", "324", "28", "784"], ["9", "81", "19", "361", "29", "841"],
        ["10", "100", "20", "400", "30", "900"],
      ] },
      { t: "qa", items: [
        ["What is a perfect square?", "The square of a **natural number**, e.g. 49 = 7 × 7."],
        ["Is 6.25 a perfect square?", "It is the square of 2.5, so it is a square, but 2.5 is not a natural number, so it is **not** a perfect square."],
      ] },
    ],
  },
  {
    id: "sq3", category: "Patterns in squares", title: "Patterns in Perfect Squares", heading: "Units Digits, Zeros and Parity",
    sub: "Five patterns every perfect square follows; examples 3 to 6.",
    blocks: [
      { t: "ol", items: [
        "**Units digit:** a square always ends in 0, 1, 4, 5, 6 or 9.",
        "**Not a square:** a number ending in 2, 3, 7 or 8 is never a square.",
        "**Zeros at the end:** a square always has an **even** number of zeros at the end.",
        "**Parity:** the square of an even number is even, and the square of an odd number is odd.",
        "**Gap:** there are 2n numbers between n^{2} and (n + 1)^{2}.",
      ] },
      { t: "dia", id: "sq_units" },
      { t: "p", s: "The units digit of a square depends only on the units digit of the number." },
      { t: "table", head: ["Units digit of the number", "0", "1 or 9", "2 or 8", "3 or 7", "4 or 6", "5"], rows: [["Units digit of its square", "0", "1", "4", "9", "6", "5"]] },
      { t: "note", title: "Careful", s: "A number ending in 0, 1, 4, 5, 6 or 9 is **not always** a square. E.g. 16 and 36 are squares, but 26 is not. So the units digit can only tell when a number is **not** a square." },
      { t: "key", title: "Zeros", s: "A number with k zeros at the end has a square with **2k** zeros at the end. E.g. 40^{2} = 1600 (one zero becomes two), 700^{2} = 490000 (two zeros become four)." },
      exm(3, "Which of 38^{2}, 34^{2}, 46^{2}, 56^{2}, 74^{2}, 82^{2} have 6 in the units place?", ["A square ends in 6 when the number ends in 4 or 6", "34, 46, 56, 74 end in 4 or 6", "38 and 82 end in 8 or 2, so their squares end in 4"], "34^{2}, 46^{2}, 56^{2}, 74^{2} (e.g. 34^{2} = 1156, 74^{2} = 5476)"),
      exm(4, "A number has 3 zeros at the end. How many zeros does its square have at the end?", ["Each zero is doubled in the square"], "6 zeros, e.g. 2000^{2} = 4000000"),
      exm(5, "Which of 2032, 2048, 1027, 1089 are not perfect squares?", ["2032 ends in 2: not a square", "2048 ends in 8: not a square", "1027 ends in 7: not a square", "1089 = 3^{2} × 11^{2} = 33^{2}, so it is a square"], "Not perfect squares: 2032, 2048, 1027"),
      exm(6, "Which of 64^{2}, 108^{2}, 292^{2}, 36^{2} have last digit 4?", ["Squares ending in 4 come from numbers ending in 2 or 8", "108 ends in 8, and 292 ends in 2", "64 and 36 end in 4 and 6, so their squares end in 6"], "108^{2} and 292^{2}"),
    ],
  },
  {
    id: "sq4", category: "Squares and odd numbers", title: "Squares and Odd Numbers", heading: "The Sum of the First n Odd Numbers",
    sub: "L-shaped layers, a test for perfect squares, finding the next square; examples 7 to 10.",
    blocks: [
      { t: "p", s: "The differences between consecutive squares are the odd numbers: 4 − 1 = 3, 9 − 4 = 5, 16 − 9 = 7, ... So adding consecutive odd numbers starting from 1 gives the squares." },
      { t: "eq", lines: ["1 + 3 + 5 + ... + (2n − 1) = n^{2}"] },
      { t: "dia", id: "sq_lshape" },
      { t: "ul", items: [
        "**Simple idea:** to grow an n × n square into an (n + 1) × (n + 1) square, add an L-shaped layer of n + n + 1 = 2n + 1 tiles, which is an odd number.",
        "The **nth odd number** is 2n − 1, e.g. the 36th odd number is 71.",
        "Such a picture is a **visual proof**: it explains the result without words.",
      ] },
      { t: "key", title: "Test for a perfect square", s: "Subtract 1, 3, 5, 7, ... one after another. If **0 is reached** after n steps, the number is n^{2}. If 0 is skipped (a negative number appears), the number is **not** a perfect square." },
      exm(7, "Show that 25 is a perfect square by subtracting odd numbers.", ["25 − 1 = 24, 24 − 3 = 21, 21 − 5 = 16, 16 − 7 = 9, 9 − 9 = 0", "0 is reached in 5 steps"], "25 = 5^{2}"),
      exm(8, "Is 38 a perfect square? Use successive odd numbers.", ["38 − 1 = 37, 37 − 3 = 34, 34 − 5 = 29, 29 − 7 = 22, 22 − 9 = 13, 13 − 11 = 2", "Next, 2 − 13 = −11, so 0 is skipped"], "38 is not a perfect square"),
      exm(9, "Given 35^{2} = 1225, find 36^{2}.", ["36^{2} = 35^{2} + the 36th odd number", "36th odd number = 2 × 36 − 1 = 71", "36^{2} = 1225 + 71"], "36^{2} = 1296"),
      exm(10, "Given 125^{2} = 15625, find 126^{2}. Which option is right: 15625 + 126, + 262, + 253, + 251, + 512?", ["126^{2} = 125^{2} + the 126th odd number", "126th odd number = 2 × 126 − 1 = 251", "126^{2} = 15625 + 251 = 15876"], "126^{2} = 15876, option (iv) 15625 + 251"),
    ],
  },
  {
    id: "sq5", category: "Between squares", title: "Numbers Between Squares", heading: "The Gap Between n^{2} and (n + 1)^{2}",
    sub: "2n numbers lie in the gap; how squares thin out; examples 11 and 12.",
    blocks: [
      { t: "ul", items: [
        "**Gap between squares:** the count of natural numbers lying strictly between n^{2} and (n + 1)^{2}.",
        "Between n^{2} and (n + 1)^{2}, there are (n + 1)^{2} − n^{2} − 1 = **2n** numbers.",
        "E.g. between 4^{2} = 16 and 5^{2} = 25 there are 8 numbers (17 to 24).",
      ] },
      { t: "dia", id: "sq_between" },
      exm(11, "How many numbers lie between the squares of (i) 16 and 17 (ii) 99 and 100?", ["Numbers between n^{2} and (n + 1)^{2} = 2n", "(i) 2 × 16 = 32 (between 256 and 289)", "(ii) 2 × 99 = 198 (between 9801 and 10000)"], "(i) 32 (ii) 198"),
      exm(12, "How many squares lie in each block of 100 up to 1000? What is the largest square below 1000?", ["1 to 100: 10 squares", "101 to 200: 4 (121, 144, 169, 196)", "201 to 300: 3 and 301 to 400: 3", "401 to 500, 501 to 600, 601 to 700, 701 to 800, 801 to 900: 2 each", "901 to 1000: 1 (961)", "The blocks hold fewer squares as the squares spread out"], "Largest square below 1000 = 961 = 31^{2}"),
    ],
  },
  {
    id: "sq6", category: "Triangular numbers", title: "Triangular Numbers and a Pattern of Squares", heading: "Two Triangles Make a Square",
    sub: "Consecutive triangular numbers, and one rule that fits many lines; example 13.",
    blocks: [
      { t: "p", s: "**Triangular numbers:** 1, 3, 6, 10, 15, ... the numbers of dots that form triangles." },
      { t: "key", title: "Key fact", s: "The sum of two **consecutive** triangular numbers is a square. E.g. 1 + 3 = 4 = 2^{2}, 3 + 6 = 9 = 3^{2}, 6 + 10 = 16 = 4^{2}, 10 + 15 = 25 = 5^{2}." },
      { t: "dia", id: "sq_tri" },
      { t: "h", s: "A pattern of squares" },
      { t: "p", s: "A pattern of squares is a set of number sentences, such as 1^{2} = 1, 11^{2} = 121, 111^{2} = 12321, that follow one rule. These lines follow one rule:" },
      { t: "eq", lines: ["n^{2} + (n + 1)^{2} + [n(n + 1)]^{2} = [n(n + 1) + 1]^{2}"] },
      exm(13, "Fill in: 4^{2} + 5^{2} + 20^{2} = (__)^{2} and 9^{2} + 10^{2} + (__)^{2} = (__)^{2}.", ["The third number is n × (n + 1), and the answer is 1 more than it", "4 × 5 = 20, so 4^{2} + 5^{2} + 20^{2} = 21^{2} (16 + 25 + 400 = 441)", "9 × 10 = 90, so 9^{2} + 10^{2} + 90^{2} = 91^{2} (81 + 100 + 8100 = 8281)"], "21 and (90, 91)"),
    ],
  },
  {
    id: "sq7", category: "Square roots", title: "Square Roots", heading: "Undoing a Square",
    sub: "Square root, four tests for a perfect square, the prime factor method; examples 14 to 19.",
    blocks: [
      { t: "ul", items: [
        "**Square root:** if y = x^{2}, then x is a square root of y. E.g. a square of area 49 cm^{2} has side 7 cm, so 7 is the square root of 49.",
        "Every perfect square has **two** integer square roots, one positive and one negative. E.g. 8^{2} = 64 and (−8)^{2} = 64, so the square roots of 64 are +8 and −8.",
        "The symbol **√** stands for the square root. Here only the **positive** square root is used, e.g. √64 = 8.",
        "Squaring and taking the square root **undo** each other.",
      ] },
      { t: "h", s: "Four methods to test for a perfect square" },
      { t: "ol", items: [
        "**Units digit:** rules out numbers ending in 2, 3, 7, 8 or an odd number of zeros.",
        "**Listing squares:** square 20, 21, 22, ... until the number is reached or passed.",
        "**Subtracting odd numbers:** count how many odd numbers bring it to 0.",
        "**Prime factorisation:** the quickest method for large numbers.",
      ] },
      { t: "key", title: "Prime factorisation rule", s: "A number is a perfect square if its prime factors can be **split into two identical groups** (every prime appears in pairs). The product of **one group** is the square root." },
      { t: "dia", id: "sq_pairs" },
      exm(14, "Is 324 a perfect square? If yes, find √324.", ["324 = 2 × 2 × 3 × 3 × 3 × 3", "Pairs: (2 × 2) × (3 × 3) × (3 × 3)", "One from each pair: 2 × 3 × 3 = 18"], "324 = 18^{2}, so √324 = 18"),
      exm(15, "Is 156 a perfect square?", ["156 = 2 × 2 × 3 × 13", "3 and 13 have no partners"], "156 is not a perfect square"),
      exm(16, "Find whether 1156 and 2800 are perfect squares.", ["1156 = 2 × 2 × 17 × 17, all in pairs, so 1156 = (2 × 17)^{2} = 34^{2}", "2800 = 2 × 2 × 2 × 2 × 5 × 5 × 7", "7 has no partner"], "1156 is a perfect square (34^{2}); 2800 is not"),
      exm(17, "Find the side of a square whose area is 441 m^{2}.", ["441 = 3 × 3 × 7 × 7", "The square root of 441 is 3 × 7"], "Side = 21 m"),
      exm(18, "Find the smallest number by which 9408 must be multiplied to get a perfect square. Find the square root of the product.", ["9408 = 2 × 2 × 2 × 2 × 2 × 2 × 3 × 7 × 7", "2 and 7 are in pairs, but 3 is alone", "Multiply by 3: 9408 × 3 = 28224", "The square root of 28224 is 2 × 2 × 2 × 3 × 7 = 168"], "Multiply by 3; the square root is 168"),
      exm(19, "Find the smallest square number divisible by each of 4, 9 and 10.", ["LCM of 4, 9, 10 = 180 = 2 × 2 × 3 × 3 × 5", "5 is alone, so multiply by 5", "180 × 5 = 900"], "Smallest square = 900 = 30^{2}"),
    ],
  },
  {
    id: "sq8", category: "Estimating roots", title: "Estimating Square Roots", heading: "Placing a Root Between Two Squares",
    sub: "Bracket, use the units digit, halve the gap; examples 20 to 23.",
    blocks: [
      { t: "p", s: "**Estimating a square root** means finding it by locating the number between two known perfect squares. For a large perfect square, the root can be found in three steps:" },
      { t: "ol", items: [
        "**Bracket it:** find the two tens it lies between, using 10^{2}, 20^{2}, 30^{2}, ...",
        "**Use the units digit:** it tells the possible last digits of the root.",
        "**Halve the gap:** compare with the square of the number ending in 5 in that range.",
      ] },
      exm(20, "Find √1936.", ["1600 = 40^{2} and 2500 = 50^{2}, so 40 < √1936 < 50", "1936 ends in 6, so the root ends in 4 or 6: 44 or 46", "45^{2} = (40 + 5)^{2} = 1600 + 400 + 25 = 2025", "2025 > 1936, so the root is less than 45"], "√1936 = 44 (check: 44^{2} = 1936)"),
      exm(21, "Estimate √250 to the nearest whole number.", ["15^{2} = 225 and 16^{2} = 256, so 15 < √250 < 16", "250 is 6 away from 256 and 25 away from 225"], "√250 is about 16, a little less than 16"),
      exm(22, "Akhil's square cloth has area 125 cm^{2}. Can a square handkerchief of side 15 cm be cut from it? What is the largest whole-number side possible?", ["15^{2} = 225 > 125, so a 15 cm handkerchief is not possible", "11^{2} = 121 ≤ 125 < 144 = 12^{2}"], "No; the largest side is 11 cm"),
      exm(23, "Count the tiny squares in the picture and write the prime factorisation of the count.", ["The picture has 9 rows and 9 columns of blocks, so 81 blocks", "Each block (straight or tilted) has 5 × 5 = 25 tiny squares", "Total = 81 × 25 = 2025", "2025 = 3 × 3 × 3 × 3 × 5 × 5"], "2025 tiny squares; 2025 = 3^{4} × 5^{2} (which is 45^{2})"),
    ],
  },
];
