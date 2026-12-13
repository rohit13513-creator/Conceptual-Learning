import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Algebra Play, topics 6 to 10: the top of a pyramid, Virahāṅka-Fibonacci pyramids, calendar magic, algebra grids, the largest product.

export const AP_B: CTopic[] = [
  {
    id: "ap6", category: "Top of a pyramid", title: "The Top from the Bottom Row", heading: "A Formula for the Top",
    sub: "Pyramids with 2, 3 and 4 rows, a proof, Pascal's triangle; examples 12 and 13.",
    blocks: [
      { t: "p", s: "Writing letter-numbers in the bottom row gives a formula for the top." },
      { t: "dia", id: "ap_pyrgen" },
      { t: "note", title: "Fig. 6", s: "General pyramids with 2, 3 and 4 rows." },
      { t: "key", title: "Top of a pyramid", s: "2 rows: top = a + b.  3 rows: top = a + 2b + c.  4 rows: top = a + 3b + 3c + d." },
      { t: "h", s: "Proof (4 rows)" },
      { t: "ul", items: ["**Given:** bottom row a, b, c, d.", "**To prove:** top = a + 3b + 3c + d."] },
      { t: "ol", items: ["Row 3 = a + b, b + c, c + d (each box = sum of two below).", "Row 2 = (a + b) + (b + c) = a + 2b + c, and (b + c) + (c + d) = b + 2c + d (same rule).", "Top = (a + 2b + c) + (b + 2c + d) (same rule).", "= a + 3b + 3c + d (adding like terms)."] },
      { t: "ul", items: ["**Result:** top = a + 3b + 3c + d.", "The multipliers 1, 2, 1 and 1, 3, 3, 1 are the rows of **Pascal's triangle** (also called **Meru Prastāra** in Piṅgala's work)."] },
      { t: "dia", id: "ap_pascal" },
      { t: "note", title: "Fig. 7", s: "Pascal's triangle (Meru Prastāra): each number is the sum of the two above it, and each row gives the multipliers for the top of a pyramid." },
      exm(12, "Find the top of the 3-row pyramids with bottom rows (i) 4, 13, 8 (ii) 7, 11, 3 (iii) 10, 14, 25.", ["Top = a + 2b + c", "(i) 4 + 26 + 8 = 38", "(ii) 7 + 22 + 3 = 32", "(iii) 10 + 28 + 25 = 63"], "38, 32 and 63"),
      exm(13, "Find the top of the 4-row pyramids with bottom rows (i) 8, 19, 21, 13 (ii) 7, 18, 19, 6 (iii) 9, 7, 5, 11.", ["Top = a + 3b + 3c + d", "(i) 8 + 57 + 63 + 13 = 141", "(ii) 7 + 54 + 57 + 6 = 124", "(iii) 9 + 21 + 15 + 11 = 56"], "141, 124 and 56"),
    ],
  },
  {
    id: "ap7", category: "Virahāṅka-Fibonacci", title: "Pyramids with Virahāṅka-Fibonacci Numbers", heading: "Every Box Is in the Sequence",
    sub: "Pyramids built on 1, 2, 3, 5, 8, …; examples 14 and 15.",
    blocks: [
      { t: "ul", items: ["**Virahāṅka-Fibonacci sequence:** 1, 2, 3, 5, 8, 13, 21, 34, …, where each number is the sum of the two numbers before it.", "Adding two neighbouring numbers of the sequence always gives the next number of the sequence.", "So a pyramid built on consecutive Virahāṅka-Fibonacci numbers has only Virahāṅka-Fibonacci numbers in it."] },
      exm(14, "Write the first three Virahāṅka-Fibonacci numbers in the bottom row of a 3-row pyramid. What numbers appear?", ["Bottom row: 1, 2, 3", "Row 2: 1 + 2 = 3, 2 + 3 = 5", "Top: 3 + 5 = 8", "All the numbers (1, 2, 3, 5, 8) are Virahāṅka-Fibonacci numbers; top = 8"], "Top 8; all numbers are in the sequence"),
      { t: "dia", id: "ap_fib" },
      exm(15, "What happens with the first four Virahāṅka-Fibonacci numbers in a 4-row pyramid, and with the first 29 in a 29-row pyramid?", ["4 rows: 1, 2, 3, 5, then 3, 5, 8, then 8, 13, then 21", "Each row is again a run of consecutive Virahāṅka-Fibonacci numbers, shifted two places ahead", "So with n rows, the top is the (2n − 1)th Virahāṅka-Fibonacci number", "4 rows: 7th number = 21; 29 rows: the 57th Virahāṅka-Fibonacci number", "All the numbers in such a pyramid are Virahāṅka-Fibonacci numbers"], "Top 21 for 4 rows; the 57th number for 29 rows"),
      { t: "note", title: "Pattern", s: "With n rows built on the first n numbers, the top is the (2n − 1)th number of the sequence: 3 rows give the 5th (8), 4 rows give the 7th (21)." },
    ],
  },
  {
    id: "ap8", category: "Calendar magic", title: "Fun with Grids: Calendar Magic", heading: "Finding Dates from a Sum",
    sub: "A 2 × 2 grid, a 3 × 3 grid and a strip on a number chart; examples 16 to 18.",
    blocks: [
      { t: "p", s: "A friend picks a 2 × 2 square of dates on a calendar page and tells only the sum. If the top left date is a, the date to its right is a + 1, and the dates below are a + 7 and a + 8 (a week has 7 days)." },
      { t: "dia", id: "ap_cal" },
      { t: "note", title: "Fig. 8", s: "A 2 × 2 grid on a calendar (August 2025): 6 + 7 + 13 + 14 = 40." },
      { t: "key", title: "2 × 2 grid", s: "Sum = a + (a + 1) + (a + 7) + (a + 8) = 4a + 16, so a = [sum − 16|4], and then all four dates are known." },
      exm(16, "The sum of a 2 × 2 calendar grid is 36. Find the four dates.", ["4a + 16 = 36", "4a = 20 (subtracting 16 from both sides)", "a = 5 (dividing both sides by 4)", "Dates: 5, 6, 12, 13"], "5, 6, 12 and 13"),
      exm(17, "Make a calendar trick with a 3 × 3 grid.", ["Let the centre date be c", "The 9 dates are c − 8, c − 7, c − 6, c − 1, c, c + 1, c + 6, c + 7, c + 8", "The pairs cancel, so the sum = 9c", "Trick: divide the sum by 9 to get the centre date; the other dates follow"], "Sum = 9c, so the centre is the sum divided by 9"),
      { t: "dia", id: "ap_cal3" },
      exm(18, "On a 10-column number chart, a vertical strip of 3 numbers has sum 75. Find the numbers.", ["Numbers in a column differ by 10: n − 10, n, n + 10", "Sum = 3n = 75, so n = 25", "Numbers: 15, 25, 35"], "15, 25 and 35"),
      { t: "dia", id: "ap_strip" },
      { t: "act", title: "Create your own calendar trick", steps: ["Choose a grid of a different size or shape, for example a row of 3 dates or an L shape.", "Write each date in terms of one letter-number.", "Add them to get a formula for the sum."], see: ["A row of 3 dates a, a + 1, a + 2 has sum 3a + 3."], why: ["Once the sum formula is known, solving the equation gives the dates."] },
    ],
  },
  {
    id: "ap9", category: "Algebra grids", title: "Algebra Grids", heading: "Shapes Stand for Numbers",
    sub: "Finding the value of each shape from row sums; examples 19 to 21.",
    blocks: [
      { t: "ul", items: ["**Algebra grid:** a grid in which shapes stand for numbers and the last column shows the sum of each row.", "Start with a row that has only one kind of shape.", "Then use that value in the other rows."] },
      { t: "dia", id: "ap_grids" },
      { t: "note", title: "Fig. 9", s: "Algebra grids (a), (b) and (c)." },
      exm(19, "In grid (a), ■ + ■ + ■ = 27 and ● + ● + ■ = 19. Find ■ and ●.", ["3 × ■ = 27, so ■ = 9", "● + ● + 9 = 19", "2 × ● = 10", "■ = 9, ● = 5"], "■ = 9 and ● = 5"),
      exm(20, "In grid (b), ■ + ■ + ● = 27 and ● + ● + ■ = 21. Find the shapes and the empty sums.", ["Adding both rows: 3■ + 3● = 48, so ■ + ● = 16", "Subtracting: (2■ + ●) − (■ + ●) = 27 − 16, so ■ = 11", "● = 16 − 11 = 5", "Row 3 (● ■ ●) = 5 + 11 + 5 = 21"], "■ = 11 and ● = 5"),
      exm(21, "In grid (c), ● + ◆ + ◆ = 18 and ◆ + ● + ● = 15. Find the shapes and the empty sums.", ["Adding: 3● + 3◆ = 33, so ● + ◆ = 11", "From row 1: (● + ◆) + ◆ = 18, so ◆ = 7", "● = 11 − 7 = 4", "Row 3 (◆ ● ●) = 7 + 4 + 4 = 15"], "● = 4 and ◆ = 7"),
      { t: "dia", id: "ap_grids2" },
      { t: "note", title: "Fig. 10", s: "Completed grids with the column sums." },
    ],
  },
  {
    id: "ap10", category: "The largest product", title: "The Largest Product", heading: "Placing Three Digits",
    sub: "Which arrangement of three digits in the boxes gives the largest product; examples 22 to 24.",
    blocks: [
      { t: "ul", items: ["Three different digits are placed in □□ × □ (a 2-digit number times a 1-digit number), using each digit once.", "There are 6 ways to place 3 digits: 3 choices for the first box × 2 for the second × 1 for the third."] },
      exm(22, "Fill the digits 2, 3 and 5 in □□ × □ to get the largest product.", ["The six options: 23 × 5, 25 × 3, 32 × 5, 35 × 2, 52 × 3, 53 × 2", "In each pair with the same multiplier, the larger multiplicand (the number being multiplied) wins: 53 × 2, 52 × 3, 32 × 5", "52 × 3 is more than 53 × 2, so compare 52 × 3 and 32 × 5", "32 × 5 = (3 × 10 × 5) + (2 × 5) and 52 × 3 = (5 × 10 × 3) + (2 × 3)", "First terms are equal (150); 10 is more than 6", "Largest product = 32 × 5 = 160"], "Largest product = 32 × 5 = 160"),
      { t: "dia", id: "ap_largest" },
      { t: "h", s: "Proof of the general rule" },
      { t: "ul", items: ["**Given:** three digits p < q < r.", "**To prove:** the largest product is qp × r (largest digit as multiplier, the other two in decreasing order)."] },
      { t: "ol", items: ["The six products, grouped in pairs by multiplier: (qr × p, rq × p), (pr × q, rp × q), (pq × r, qp × r).", "In each pair, the multiplicand with the larger tens digit is larger, leaving rq × p, rp × q, qp × r.", "rp × q − rq × p = (10r + p)q − (10r + q)p = 10r(q − p), which is more than 0, so rp × q is more than rq × p (expanding, and q is more than p).", "Expand: qp × r = (10 × q × r) + (p × r) (place value).", "Expand: rp × q = (10 × r × q) + (p × q) (place value).", "First terms are equal, and p × r is more than p × q because r is more than q."] },
      { t: "key", title: "Rule", s: "Put the largest digit as the multiplier, and the other two in decreasing order as the 2-digit number." },
      exm(23, "Fill the digits 1, 3 and 7 in □□ × □ to make the largest product.", ["Largest digit 7 as multiplier; others in decreasing order: 31", "31 × 7 = 217"], "31 × 7 = 217"),
      exm(24, "Fill the digits 3, 5 and 9 in □□ × □ to make the largest product.", ["Largest digit 9 as multiplier; others in decreasing order: 53", "53 × 9 = 477"], "53 × 9 = 477"),
    ],
  },
];
