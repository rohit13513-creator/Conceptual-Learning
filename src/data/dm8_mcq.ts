import type { QuizQuestion } from "../types-custom";
import { mc, mx, ar, sh, val } from "./dm8Util";

// Class VIII Maths, We Distribute, Yet Things Multiply: 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// Every expanded answer is worked out by the helpers in dm8Util.ts (expressions are read, multiplied out and written by the program).

const n = (x: number) => String(x);

const M: QuizQuestion[] = [
  // ───────── distributive property ─────────
  mc("Which statement is the distributive property of multiplication over addition?", "a(b + c) = ab + ac", ["a(b + c) = ab + c", "a + bc = (a + b)(a + c)", "a(b + c) = a + bc"], "Multiplying a number by a sum is the same as multiplying it by each part and adding the results."),
  mx(`Expand ${sh("7(x+5)")}.`, "@7(x+5)", ["@7x+5", "@x+35", "@12x"], "7(x + 5) = 7x + 7 × 5 = 7x + 35."),
  mc("23 × 27 + 23 is the same as", "23 × 28", ["24 × 27", "24 × 28", "23 × 26"], "23(27 + 1) = 23 × 27 + 23, so it equals 23 × 28."),
  mc("a(b − c + d) is equal to", "ab − ac + ad", ["ab − c + d", "ab − ac − ad", "ab + ac + ad"], "The distributive property works for subtraction and for more than two terms."),
  mc("Who first stated the distributive property clearly, in verse 12.55 of the Brāhmasphuṭasiddhānta?", "Brahmagupta", ["Euclid", "Āryabhaṭa", "Bhaskaracharya"], "Brahmagupta called it khaṇḍa-guṇanam. Euclid and Āryabhaṭa used it without stating it."),
  // ───────── increase in a product ─────────
  mc("In the product ab, the number b is increased by 1. The product increases by", "a", ["b", "ab", "a + b"], "a(b + 1) = ab + a."),
  mc("In the product ab, both a and b are increased by 1. The product increases by", "a + b + 1", ["a + b", "ab + 1", "2ab"], "(a + 1)(b + 1) = ab + a + b + 1."),
  mc("By how much does 23 × 27 increase when both numbers are increased by 1 (24 × 28)?", n(24 * 28 - 23 * 27), ["50", "49", "54"], "a + b + 1 = 23 + 27 + 1 = 51. Check: 672 − 621 = 51."),
  mc("When a is increased by 1 and b is decreased by 1, the product ab changes by", "b − a − 1", ["a − b − 1", "a + b − 1", "b − a + 1"], "(a + 1)(b − 1) = ab − a + b − 1."),
  mc("For a = 10 and b = 3, what happens to ab when a is increased by 1 and b is decreased by 1?", `it decreases by ${30 - 11 * 2}`, ["it increases by 8", "it decreases by 7", "it stays the same"], "(10 + 1)(3 − 1) = 22 and 10 × 3 = 30; the change b − a − 1 is 3 − 10 − 1, that is −8."),
  mc("If a is increased by m and b by n, the product ab increases by", "an + bm + mn", ["mn", "am + bn", "a + b + m + n"], "(a + m)(b + n) = ab + an + mb + mn."),
  mx(`Expand ${sh("(a-2)(b+3)")}.`, "@(a-2)(b+3)", ["@ab-3a+2b-6", "@ab+3a-2b+6", "@ab+3a+2b-6"], "ab + 3a − 2b − 6."),
  mx(`Expand ${sh("(a-3)(b-4)")}.`, "@(a-3)(b-4)", ["@ab-4a-3b-12", "@ab+4a+3b+12", "@ab-4a+3b+12"], "ab − 4a − 3b + 12: the last term is (−3)(−4) = +12."),
  mc("(a + 2)(b − 4) = ab holds when", "b = 2a + 4", ["b = 2a − 4", "b = a + 2", "b = 4a + 2"], "ab − 4a + 2b − 8 = ab gives 2b = 4a + 8."),
  mc("For a = −5 and b = 8, by how much does the product change when a is increased by 1 and b decreased by 1?", n((-4) * 7 - (-5) * 8), ["−12", "14", "2"], "(−4) × 7 = −28 and (−5) × 8 = −40, so it increases by 12 (b − a − 1 is 8 + 5 − 1)."),
  // ───────── expanding ─────────
  mx(`Expand ${sh("(x+3)(x+5)")}.`, "@(x+3)(x+5)", ["@x^2+8", "@x^2+15x+8", "@x^2+8x+8"], "x^{2} + 5x + 3x + 15 = x^{2} + 8x + 15."),
  mx(`Expand ${sh("(2x+3)(x-4)")}.`, "@(2x+3)(x-4)", ["@2x^2+5x-12", "@2x^2-8x-12", "@2x^2-11x-12"], "2x^{2} − 8x + 3x − 12 = 2x^{2} − 5x − 12."),
  mx(`Expand ${sh("(3-x)(x-6)")}.`, "@(3-x)(x-6)", ["@x^2-9x+18", "@-x^2-9x-18", "@-x^2+3x-18"], "3x − 18 − x^{2} + 6x = −x^{2} + 9x − 18."),
  mx(`Expand ${sh("(a+ab-3b^2)(4+b)")}.`, "@(a+ab-3b^2)(4+b)", ["@4a+4ab-12b^2+ab^2-3b^3", "@4a+5ab+ab^2-12b^2+3b^3", "@4a+5ab-12b^2-3b^3"], "4a + 4ab − 12b^{2} + ab + ab^{2} − 3b^{3} = 4a + 5ab + ab^{2} − 12b^{2} − 3b^{3}."),
  mx(`Expand ${sh("(4y+7)(y+11z-3)")}.`, "@(4y+7)(y+11z-3)", ["@4y^2+44yz-12y+77z-21", "@4y^2+44yz-19y+77z-21", "@4y^2+44yz-5y+77z+21"], "4y^{2} + 44yz − 12y + 7y + 77z − 21 = 4y^{2} + 44yz − 5y + 77z − 21."),
  mx(`Expand ${sh("2/3(15+6a)")}.`, "@2/3(15+6a)", ["@10+6a", "@15+4a", "@10a+4"], "⟦2¦3⟧ × 15 = 10 and ⟦2¦3⟧ × 6a = 4a."),
  mc("Which two terms are like terms?", "3a^{2}b and −5a^{2}b", ["a^{2}b and ab^{2}", "5w^{2} and 6w", "2ab and 2a"], "Like terms have exactly the same letter-numbers with the same powers."),
  mx(`Expand ${sh("(a+b)(a^2+2ab+b^2)")}.`, "@(a+b)(a^2+2ab+b^2)", ["@a^3+2a^2b+2ab^2+b^3", "@a^3+a^2b+ab^2+b^3", "@a^3+3a^2b+3ab^2+3b^3"], "a^{3} + 3a^{2}b + 3ab^{2} + b^{3}: a^{2}b + 2a^{2}b = 3a^{2}b and 2ab^{2} + ab^{2} = 3ab^{2}."),
  mx(`Expand ${sh("(a-b)(a^3+a^2b+ab^2+b^3)")}.`, "@(a-b)(a^3+a^2b+ab^2+b^3)", ["@a^4+b^4", "@a^3-b^3", "@a^4-2a^2b^2+b^4"], "All the middle terms cancel in pairs, leaving a^{4} − b^{4}."),
  mc("Following the pattern (a − b)(a + b) = a^{2} − b^{2} and (a − b)(a^{2} + ab + b^{2}) = a^{3} − b^{3}, the product (a − b)(a^{4} + a^{3}b + a^{2}b^{2} + ab^{3} + b^{4}) is", "a^{5} − b^{5}", ["a^{4} − b^{4}", "a^{5} + b^{5}", "a^{6} − b^{6}"], "The middle terms cancel in pairs."),
  mx(`Expand ${sh("(-5a+b)(c+d)")}.`, "@(-5a+b)(c+d)", ["@5ac+5ad+bc+bd", "@-5ac-5ad-bc-bd", "@-5ac+5ad+bc+bd"], "−5ac − 5ad + bc + bd."),
  mx(`Expand ${sh("(10a+b)(10c+d)")}.`, "@(10a+b)(10c+d)", ["@100ac+bd", "@100ac+10ad+10bc+b", "@10ac+10ad+10bc+bd"], "100ac + 10ad + 10bc + bd."),
  // ───────── mind the mistake ─────────
  mx(`Expand ${sh("-3p(-5p+2q)")}.`, "@-3p(-5p+2q)", ["@15p^2+6pq", "@-8p^2-pq", "@15p-6pq"], "−3p × (−5p) = 15p^{2} and −3p × 2q = −6pq."),
  mx(`Simplify ${sh("2(x-1)+3(x+4)")}.`, "@2(x-1)+3(x+4)", ["@5x+3", "@5x-10", "@6x+10"], "2x − 2 + 3x + 12 = 5x + 10."),
  mx(`Expand ${sh("(5m+6n)^2")}.`, "@(5m+6n)^2", ["@25m^2+36n^2", "@25m^2+30mn+36n^2", "@5m^2+60mn+6n^2"], "The middle term 2 × 5m × 6n = 60mn must not be missed."),
  mc("5w^{2} + 6w equals", "5w^{2} + 6w (it cannot be simplified)", ["11w^{2}", "11w^{3}", "30w^{3}"], "5w^{2} and 6w are not like terms, so they cannot be added into one term."),
  mx(`Simplify ${sh("y+2(y+2)")}.`, "@y+2(y+2)", ["@y^2+4y+4", "@3y+2", "@2y+4"], "y + 2y + 4 = 3y + 4. It is not (y + 2)^{2}."),
  mx(`Simplify ${sh("2a^3+3a^3+6a^2b+6ab^2")}.`, "@2a^3+3a^3+6a^2b+6ab^2", ["@5a^3+12a^2b^2", "@5a^6+6a^2b+6ab^2", "@11a^3b^3"], "5a^{3} + 6a^{2}b + 6ab^{2}: only 2a^{3} and 3a^{3} are like terms."),
  // ───────── fast multiplication ─────────
  mc("3874 × 11 =", n(3874 * 11), ["42514", "41614", "42624"], "38740 + 3874 = 42614; the digits are 3, 3 + 8 + carry, … in one line."),
  mc("495 × 11 =", n(495 * 11), ["5345", "5455", "5435"], "5, 9 + 5 = 14, 4 + 9 + 1 = 14, 4 + 1 gives 5445."),
  mc("3279 × 11 =", n(3279 * 11), ["35969", "36169", "36079"], "32790 + 3279 = 36069."),
  mc("4791256 × 11 =", n(4791256 * 11), ["52703716", "52713816", "52603816"], "47912560 + 4791256 = 52703816."),
  mc("3874 × 101 =", n(3874 * 101), ["391174", "391374", "390274"], "387400 + 3874 = 391274."),
  mc("949 × 101 =", n(949 * 101), ["95749", "96849", "94949"], "94900 + 949 = 95849."),
  mc("265831 × 1001 =", n(265831 * 1001), ["266096821", "265831831", "266096731"], "265831000 + 265831 = 266096831."),
  mc("9734 × 99 =", n(9734 * 99), ["963566", "963766", "973466"], "973400 − 9734 = 963666."),
  mc("23478 × 999 =", n(23478 * 999), ["23454532", "23454422", "23478999"], "23478000 − 23478 = 23454522."),
  mc("Which is the quick way to multiply a number by 99?", "multiply by 100 and subtract the number", ["multiply by 100 and add the number", "multiply by 90 and add 9", "multiply by 11 twice"], "99 = 100 − 1."),
  // ───────── square of a sum ─────────
  mc("(a + b)^{2} equals", "a^{2} + 2ab + b^{2}", ["a^{2} + b^{2}", "a^{2} + ab + b^{2}", "a^{2} + 2ab − b^{2}"], "Identity 1A."),
  mc("65^{2} =", n(65 * 65), ["4125", "4325", "3625"], "60^{2} + 2 × 60 × 5 + 5^{2} = 3600 + 600 + 25 = 4225."),
  mc("104^{2} =", n(104 * 104), ["10416", "10916", "10616"], "(100 + 4)^{2} = 10000 + 800 + 16 = 10816."),
  mx(`Expand ${sh("(6x+5)^2")}.`, "@(6x+5)^2", ["@36x^2+25", "@36x^2+30x+25", "@12x^2+60x+25"], "(6x)^{2} + 2 × 6x × 5 + 5^{2} = 36x^{2} + 60x + 25."),
  mx(`Expand ${sh("(3j+2k)^2")}.`, "@(3j+2k)^2", ["@9j^2+4k^2", "@9j^2+6jk+4k^2", "@3j^2+12jk+2k^2"], "9j^{2} + 12jk + 4k^{2}."),
  mx(`Expand ${sh("(m+3)^2")}.`, "@(m+3)^2", ["@m^2+9", "@m^2+3m+9", "@m^2+6m+6"], "m^{2} + 6m + 9."),
  mc("(a + b)^{2} − (a^{2} + b^{2}) is equal to", "2ab", ["ab", "0", "a^{2} − b^{2}"], "The extra part of the square of a sum is 2ab."),
  mc("A square of side 65 is cut into a square of side 60, a square of side 5 and two rectangles. The area of each rectangle is", "300", ["325", "60", "3600"], "60 × 5 = 300."),
  // ───────── square of a difference ─────────
  mc("(a − b)^{2} equals", "a^{2} − 2ab + b^{2}", ["a^{2} − b^{2}", "a^{2} − 2ab − b^{2}", "a^{2} + 2ab + b^{2}"], "Identity 1B."),
  mc("55^{2} = (60 − 5)^{2} =", n(55 * 55), ["3125", "3225", "2925"], "3600 − 300 − 300 + 25 = 3025."),
  mc("99^{2} =", n(99 * 99), ["9899", "9901", "9701"], "(100 − 1)^{2} = 10000 − 200 + 1 = 9801."),
  mx(`Expand ${sh("(b-6)^2")}.`, "@(b-6)^2", ["@b^2-36", "@b^2-12b-36", "@b^2-6b+36"], "b^{2} − 12b + 36."),
  mx(`Expand ${sh("(-2a+3)^2")}.`, "@(-2a+3)^2", ["@4a^2+9", "@4a^2+12a+9", "@-4a^2-12a+9"], "4a^{2} − 12a + 9."),
  mx(`Expand ${sh("(7y-3/4z)^2")}.`, "@(7y-3/4z)^2", ["@49y^2+21/2yz+9/16z^2", "@49y^2-21yz+9/16z^2", "@49y^2-21/2yz-9/16z^2"], "49y^{2} − ⟦21¦2⟧yz + ⟦9¦16⟧z^{2}."),
  mc("Which is greater, (a − b)^{2} or (b − a)^{2}?", "they are equal", ["(a − b)^{2}", "(b − a)^{2}", "it depends on a and b"], "b − a = −(a − b), and a number and its negative have the same square."),
  // ───────── difference of squares ─────────
  mc("(a + b)(a − b) equals", "a^{2} − b^{2}", ["a^{2} + b^{2}", "a^{2} − 2ab + b^{2}", "(a − b)^{2}"], "Identity 1C: the middle terms −ab and +ab cancel."),
  mc("98 × 102 =", n(98 * 102), ["9896", "10096", "9986"], "(100 − 2)(100 + 2) = 10000 − 4 = 9996."),
  mc("45 × 55 =", n(45 * 55), ["2425", "2575", "2375"], "(50 − 5)(50 + 5) = 2500 − 25 = 2475."),
  mc("397 × 403 =", n(397 * 403), ["159981", "160009", "159891"], "(400 − 3)(400 + 3) = 160000 − 9 = 159991."),
  mc("101^{2} − 99^{2} =", n(101 * 101 - 99 * 99), ["2", "200", "4000"], "(101 + 99)(101 − 99) = 200 × 2 = 400."),
  mc("87^{2} − 13^{2} =", n(87 * 87 - 13 * 13), ["7500", "7300", "7600"], "(87 + 13)(87 − 13) = 100 × 74 = 7400."),
  mc("Using Sridharacharya's method, 31^{2} is found as", "32 × 30 + 1", ["32 × 30 − 1", "31 × 30 + 1", "32 × 32 − 1"], "a^{2} = (a + b)(a − b) + b^{2} with a = 31, b = 1: 32 × 30 + 1 = 961."),
  mc("Using a^{2} = (a + b)(a − b) + b^{2}, 197^{2} =", n(200 * 194 + 9), ["38809 + 90", "38709", "39409"], "200 × 194 + 3^{2} = 38800 + 9 = 38809."),
  mc("100 can be written as the difference of two squares in the form", "26^{2} − 24^{2}", ["26^{2} − 25^{2}", "25^{2} − 24^{2}", "27^{2} − 24^{2}"], "(26 + 24)(26 − 24) = 50 × 2 = 100."),
  // ───────── patterns and areas ─────────
  mc("Step k of the circle pattern (a square with one circle missing) has", "k^{2} + 2k circles", ["k^{2} + k circles", "(k + 1)^{2} circles", "2k^{2} circles"], "(k + 1)^{2} − 1 = k^{2} + 2k."),
  mc("The number of circles in Step 10 of the circle pattern is", n(10 * 10 + 20), ["110", "100", "121"], "10^{2} + 2 × 10 = 120."),
  mc("The number of tiles in Step n of the tile frame (a hole of n by n inside a square of side n + 2) is", "4n + 4", ["4n", "n^{2} + 4", "2n + 4"], "(n + 2)^{2} − n^{2} = 4n + 4."),
  mc("The number of tiles in Step 10 of the tile frame is", n(4 * 10 + 4), ["40", "48", "100"], "4 × 10 + 4 = 44."),
  mc("The area of the hatched rectangle in the L-figure with p = 6, r = 3.5 and s = 9 is", "13.75 sq. units", ["19.25 sq. units", "11.25 sq. units", "54 sq. units"], "(9 − 3.5)(6 − 3.5) = 5.5 × 2.5 = 13.75."),
  mc("In the I-shaped figure, the shaded area is x^{2} − xy. For x = 8 and y = 3 it is", n(64 - 24), ["52", "88", "30"], "64 − 24 = 40."),
  mc("The diagonal products of any 2 by 2 square of a calendar differ by", "7", ["1", "8", "14"], "(a + 1)(a + 7) − a(a + 8) = 7."),
  mc("n^{2} − (n − 1)(n + 1) equals", "1", ["−1", "0", "2n"], "n^{2} − (n^{2} − 1) = 1."),
];

const A: QuizQuestion[] = [
  ar("23 × 28 = 23 × 27 + 23.", "23 × 27 = 621.", 1, "Both are true (23 × 28 = 644 = 621 + 23), but R does not explain A. The reason is a(b + 1) = ab + a."),
  ar("(a + 1)(b + 1) = ab + a + b + 1.", "Each term of the first bracket is multiplied with each term of the second.", 0, "This is the rule for expanding, which gives the four products ab, a, b and 1."),
  ar("When a is increased by 1 and b is decreased by 1, the product ab always increases.", "The change in the product is b − a − 1.", 3, "A is false: for a = 5, b = 3 the product falls from 15 to 12. R is true."),
  ar("5w^{2} + 6w = 11w^{2}.", "5w^{2} and 6w are not like terms.", 3, "A is false: unlike terms cannot be added. R is true."),
  ar("(a − b)(a + b) = a^{2} − b^{2}.", "The middle terms −ab and +ab cancel.", 0, "Expanding gives a^{2} + ab − ab − b^{2}."),
  ar("(a − b)(a^{3} + a^{2}b + ab^{2} + b^{3}) = a^{4} − b^{4}.", "The expansion also has a b^{4} term that stays.", 2, "A is true. R is false: the middle terms cancel in pairs and the product has only a^{4} − b^{4}."),
  ar("3874 × 11 = 42614.", "Each middle digit of the product is the sum of two neighbouring digits of 3874, with carries.", 0, "38740 + 3874 = 42614, and the digit sums with carries give the same."),
  ar("9734 × 99 = 973400 − 9734.", "99 = 100 − 1.", 0, "9734 × (100 − 1) = 973400 − 9734 = 963666."),
  ar("To multiply by 101, each digit is added to the digit two places to its left.", "101 is a prime number.", 1, "Both are true, but the reason is 101 = 100 + 1."),
  ar("(a + b)^{2} = a^{2} + b^{2}.", "(a + b)^{2} = a^{2} + 2ab + b^{2}.", 3, "A is false (for a = 2, b = 3: 25 is not 13). R is true."),
  ar("(a + b)^{2} is always greater than a^{2} + b^{2}.", "(a + b)^{2} − (a^{2} + b^{2}) = 2ab.", 3, "A is false: if ab is negative or zero, it is smaller or equal. R is true."),
  ar("65^{2} = 4225.", "65^{2} = 60^{2} + 2 × 60 × 5 + 5^{2}.", 0, "3600 + 600 + 25 = 4225, using Identity 1A."),
  ar("(a − b)^{2} = a^{2} − 2ab + b^{2}.", "In the area picture the corner b^{2} is removed twice, so it is added back once.", 0, "Two strips ab are removed from a^{2}, and b^{2} is added back."),
  ar("(a − b)^{2} and (b − a)^{2} are equal.", "b − a = −(a − b), and a number and its negative have the same square.", 0, "Both expand to a^{2} − 2ab + b^{2}."),
  ar("(a − b)^{2} can be negative.", "The square of a number is never negative.", 3, "A is false and R is true."),
  ar("98 × 102 = 9996.", "98 + 102 = 200.", 1, "Both are true, but the reason is 98 × 102 = (100 − 2)(100 + 2) = 100^{2} − 2^{2}."),
  ar("a^{2} − b^{2} = (a + b)(a − b).", "a^{2} − b^{2} is always positive.", 2, "A is true. R is false: for a = 2, b = 3 it is −5."),
  ar("31^{2} = 32 × 30 + 1.", "a^{2} = (a + b)(a − b) + b^{2} (Sridharacharya's method).", 0, "With a = 31, b = 1: 32 × 30 + 1 = 961."),
  ar("2(a^{2} + b^{2}) = (a + b)^{2} + (a − b)^{2}.", "Adding Identities 1A and 1B cancels the ±2ab terms.", 0, "(a^{2} + 2ab + b^{2}) + (a^{2} − 2ab + b^{2}) = 2a^{2} + 2b^{2}."),
  ar("2(a^{2} + b^{2}) = (a + b)^{2} + (a − b)^{2} holds for negative integers too.", "The identities come from the distributive property, which holds for negative numbers.", 0, "For example 2((−3)^{2} + 1^{2}) = 20 = (−2)^{2} + (−4)^{2}."),
  ar("Step k of the circle pattern has k^{2} + 2k circles.", "(k + 1)^{2} − 1 = k^{2} + 2k.", 0, "One way to see it is a full square of (k + 1)^{2} circles with one missing."),
  ar("Step n of the tile frame has 4n + 4 tiles.", "(n + 2)^{2} − n^{2} = 4n + 4.", 0, "The big square minus the empty middle square."),
  ar("The diagonal products of a 2 by 2 square in a calendar always differ by 7.", "A week has 7 days.", 1, "Both are true, but the reason is (a + 1)(a + 7) − a(a + 8) = 7."),
  ar("n^{2} − (n − 1)(n + 1) is always 1.", "(n − 1)(n + 1) = n^{2} + 1.", 2, "A is true. R is false: (n − 1)(n + 1) = n^{2} − 1."),
  ar("(2q + 1)(2q − 3) is a multiple of 4.", "It equals 4q^{2} − 4q − 3.", 3, "A is false: it is always 1 more than a multiple of 4. R is true."),
];

// one assertion-reason question after about every third ordinary question
const out: QuizQuestion[] = [];
let ai = 0;
M.forEach((q, i) => { out.push(q); if ((i + 1) % 3 === 0 && ai < A.length) out.push(A[ai++]); });
while (ai < A.length) out.push(A[ai++]);
export const DM8_MCQS: QuizQuestion[] = out.map((q, i) => ({ ...q, id: i + 1 }));
void val;
