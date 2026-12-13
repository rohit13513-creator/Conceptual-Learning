import type { ShortQuestion } from "../types-custom";
import { ex, sh } from "./dm8Util";

// Class VIII Maths, We Distribute, Yet Things Multiply: 40 two-mark questions and 20 three-mark questions, easiest first.
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.
// Expanded answers are written by the algebra helper in dm8Util.ts.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question, answer, keyPoints, diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question, answer, keyPoints, diagram });
/** "Expand X": the question shows the expression, the answer is worked out */
const E = (e: string, marks: 2 | 3, why: string): ShortQuestion => (marks === 2 ? v : s)(`Expand ${sh(e)}.`, `${sh(e)} = ${ex(e)}`, marks === 2 ? [why + ": 1 mark", `Answer ${ex(e)}: 1 mark`] : [why + ": 1 mark", "Adding like terms: 1 mark", `Answer ${ex(e)}: 1 mark`]);

export const DM8_VERY_SHORT: ShortQuestion[] = [
  v("State the distributive property of multiplication over addition.", "a(b + c) = ab + ac: multiplying a number by a sum is the same as multiplying it by each part and adding the results.", ["The identity a(b + c) = ab + ac: 1 mark", "Meaning in words: 1 mark"], "dm_fig1"),
  E("6(x+7)", 2, "6 × x + 6 × 7"),
  E("-4(a-3)", 2, "−4 × a and −4 × (−3)"),
  v("What is khaṇḍa-guṇanam? Who named it?", "It means multiplication by parts and was named by Brahmagupta (Brāhmasphuṭasiddhānta, verse 12.55); it is the distributive property.", ["Multiplication by parts: 1 mark", "Brahmagupta, the distributive property: 1 mark"], "dm_history"),
  v("By how much does 23 × 27 increase when 27 is increased by 1? Which property gives this?", "It increases by 23, because 23(27 + 1) = 23 × 27 + 23 (distributive property).", ["23(27 + 1) = 23 × 27 + 23: 1 mark", "Increase 23: 1 mark"]),
  v("By how much does ab increase when both a and b are increased by 1?", "(a + 1)(b + 1) = ab + a + b + 1, so it increases by a + b + 1.", ["Expansion: 1 mark", "Increase a + b + 1: 1 mark"], "dm_increase"),
  v("Find how the product 23 × 27 changes when both numbers are increased by 1, and check it.", `The increase is 23 + 27 + 1 = ${23 + 27 + 1}. Check: 24 × 28 = ${24 * 28} and 23 × 27 = ${23 * 27}, and ${24 * 28} − ${23 * 27} = ${24 * 28 - 23 * 27}.`, ["Increase a + b + 1 = 51: 1 mark", "Check by direct products: 1 mark"]),
  E("(a-2)(b+3)", 2, "Each term with each term"),
  E("(a-3)(b-4)", 2, "Each term with each term, minus times minus is plus"),
  v("Give one example where the product decreases when one number is increased by 1 and the other is decreased by 1.", "Take a = 5, b = 3: 15 becomes (5 + 1)(3 − 1) = 12, a decrease of 3.", ["A pair of numbers: 1 mark", "Both products and the decrease: 1 mark"]),
  v("Write the change in ab when a is increased by 1 and b is decreased by 1, and say when it is negative.", "(a + 1)(b − 1) = ab + b − a − 1, so the change is b − a − 1. It is negative when b is not more than a.", ["Change b − a − 1: 1 mark", "Negative when b is not more than a: 1 mark"]),
  E("(x+3)(x+5)", 2, "x^{2} + 5x + 3x + 15"),
  E("(2x+3)(x-4)", 2, "2x^{2} − 8x + 3x − 12"),
  E("(3-x)(x-6)", 2, "3x − 18 − x^{2} + 6x"),
  E("(5+z)(y+9)", 2, "5y + 45 + yz + 9z"),
  E("(10a+b)(10c+d)", 2, "Four products"),
  v("What are like terms? Can a^{2} and a be added to give a single term?", "Like terms have exactly the same letter-numbers. a^{2} and a are not like terms, so they cannot be added to give a single term.", ["Definition: 1 mark", "a^{2} and a are unlike: 1 mark"]),
  v(`Expand ${sh("(a-b)(a+b)")} and name the identity.`, `${sh("(a-b)(a+b)")} = ${ex("(a-b)(a+b)")}. It is Identity 1C, the difference of two squares.`, ["Expansion: 1 mark", "Identity 1C: 1 mark"]),
  v("Find 3874 × 11 in one line.", `Units 4; 4 + 7 = 11 (write 1, carry 1); 7 + 8 + 1 = 16 (write 6, carry 1); 8 + 3 + 1 = 12 (write 2, carry 1); 3 + 1 = 4. The answer is ${3874 * 11}.`, ["Adding neighbouring digits with carries: 1 mark", `Answer ${3874 * 11}: 1 mark`], "dm_times11"),
  v("Find 495 × 11 using the one-line method.", `5; 9 + 5 = 14 (write 4, carry 1); 4 + 9 + 1 = 14 (write 4, carry 1); 4 + 1 = 5. The answer is ${495 * 11}.`, ["Method with carries: 1 mark", `Answer ${495 * 11}: 1 mark`]),
  v("Find 89 × 101 using the distributive property.", `89 × 101 = 89 × 100 + 89 = 8900 + 89 = ${89 * 101}.`, ["89 × (100 + 1): 1 mark", `Answer ${89 * 101}: 1 mark`]),
  v("Find 9734 × 99 using the distributive property.", `9734 × 99 = 9734 × 100 − 9734 = 973400 − 9734 = ${9734 * 99}.`, ["9734 × (100 − 1): 1 mark", `Answer ${9734 * 99}: 1 mark`], "dm_times101"),
  v("State Identity 1A and use it to find 104^{2}.", `(a + b)^{2} = a^{2} + 2ab + b^{2}. 104^{2} = (100 + 4)^{2} = 10000 + 800 + 16 = ${104 * 104}.`, ["Identity 1A: 1 mark", `Answer ${104 * 104}: 1 mark`], "dm_id1a"),
  E("(m+3)^2", 2, "Identity 1A"),
  E("(6x+5)^2", 2, "(6x)^{2} + 2 × 6x × 5 + 5^{2}"),
  v("State Identity 1B and use it to find 99^{2}.", `(a − b)^{2} = a^{2} − 2ab + b^{2}. 99^{2} = (100 − 1)^{2} = 10000 − 200 + 1 = ${99 * 99}.`, ["Identity 1B: 1 mark", `Answer ${99 * 99}: 1 mark`], "dm_id1b"),
  E("(b-6)^2", 2, "Identity 1B"),
  E("(-2a+3)^2", 2, "Identity 1B with −2a and 3"),
  v("Find 55^{2} using 60^{2} and 5^{2}.", `55^{2} = (60 − 5)^{2} = 3600 − 300 − 300 + 25 = ${55 * 55}.`, ["Splitting as (60 − 5)^{2}: 1 mark", `Answer ${55 * 55}: 1 mark`], "dm_sq55"),
  v("Which is greater, (a − b)^{2} or (b − a)^{2}? Why?", "They are equal, because b − a = −(a − b) and a number and its negative have the same square.", ["Equal: 1 mark", "Reason: 1 mark"]),
  v("Find 98 × 102 using Identity 1C.", `98 × 102 = (100 − 2)(100 + 2) = 10000 − 4 = ${98 * 102}.`, ["Writing as (100 − 2)(100 + 2): 1 mark", `Answer ${98 * 102}: 1 mark`]),
  v("Find 45 × 55 using Identity 1C.", `45 × 55 = (50 − 5)(50 + 5) = 2500 − 25 = ${45 * 55}.`, ["Writing as (50 − 5)(50 + 5): 1 mark", `Answer ${45 * 55}: 1 mark`]),
  v("Find 101^{2} − 99^{2} without squaring.", `101^{2} − 99^{2} = (101 + 99)(101 − 99) = 200 × 2 = ${101 * 101 - 99 * 99}.`, ["Identity 1C: 1 mark", `Answer ${101 * 101 - 99 * 99}: 1 mark`]),
  v("Express 100 as the difference of two squares.", "100 = 26^{2} − 24^{2} = (26 + 24)(26 − 24) = 50 × 2.", ["Pair 26 and 24: 1 mark", "Check with Identity 1C: 1 mark"]),
  v("Find 31^{2} by Sridharacharya's method.", `31^{2} = (31 + 1)(31 − 1) + 1^{2} = 32 × 30 + 1 = ${31 * 31}.`, ["a^{2} = (a + b)(a − b) + b^{2} with a = 31, b = 1: 1 mark", `Answer ${31 * 31}: 1 mark`], "dm_sridhara"),
  v("Check Pattern 1, 2(a^{2} + b^{2}) = (a + b)^{2} + (a − b)^{2}, for a = 6 and b = 5.", `Left: 2(36 + 25) = ${2 * 61}. Right: 11^{2} + 1^{2} = ${121 + 1}. Both are ${2 * 61}.`, ["Left side: 1 mark", "Right side equal: 1 mark"], "dm_patterns"),
  v("Check Pattern 2, a^{2} − b^{2} = (a + b)(a − b), for a = 9 and b = 1.", `Left: 81 − 1 = ${80}. Right: 10 × 8 = ${80}.`, ["Left side: 1 mark", "Right side equal: 1 mark"]),
  v("How many circles are there in Step k of the circle pattern? Find the number in Step 10.", `Step k has k^{2} + 2k circles. Step 10: 100 + 20 = ${10 * 10 + 20}.`, ["k^{2} + 2k: 1 mark", `Step 10 = ${120}: 1 mark`], "dm_circles"),
  v("How many tiles are there in Step n of the tile frame? Find Step 10.", `Step n has (n + 2)^{2} − n^{2} = 4n + 4 tiles. Step 10: ${4 * 10 + 4}.`, ["4n + 4: 1 mark", "Step 10 = 44: 1 mark"], "dm_tiles"),
  v("In the calendar, find the products along the diagonals of the square 4, 5, 11, 12 and their difference.", `4 × 12 = 48 and 5 × 11 = 55; the difference is ${55 - 48}.`, ["Both products: 1 mark", "Difference 7: 1 mark"], "dm_calendar"),
];

export const DM8_SHORT: ShortQuestion[] = [
  s("Expand ⟦3a¦2⟧(a − b + ⟦1¦5⟧) and say whether the result can be simplified further.", `${sh("3/2a(a-b+1/5)")} = ${ex("3/2a(a-b+1/5)")}. No two terms are like terms, so no further simplification is possible.`, ["Each term multiplied: 1 mark", `Result ${ex("3a/2(a-b+1/5)")}: 1 mark`, "Not like terms: 1 mark"]),
  E("(a+ab-3b^2)(4+b)", 3, "Multiply each term by 4 and by b"),
  E("(4y+7)(y+11z-3)", 3, "Multiply each term by 4y and by 7"),
  s("Expand (a − b)(a^{2} + ab + b^{2}) and (a − b)(a^{3} + a^{2}b + ab^{2} + b^{3}). What is the next identity?", `(a − b)(a^{2} + ab + b^{2}) = ${ex("(a-b)(a^2+ab+b^2)")}, (a − b)(a^{3} + a^{2}b + ab^{2} + b^{3}) = ${ex("(a-b)(a^3+a^2b+ab^2+b^3)")}. Next: (a − b)(a^{4} + a^{3}b + a^{2}b^{2} + ab^{3} + b^{4}) = ${ex("(a-b)(a^4+a^3b+a^2b^2+ab^3+b^4)")}.`, ["First expansion: 1 mark", "Second expansion: 1 mark", "Next identity: 1 mark"], "dm_diffpattern"),
  s("Find two numbers a and b, with a = 1, 2 and 3, such that (a + 2)(b − 4) = ab. Give the rule.", "(a + 2)(b − 4) = ab − 4a + 2b − 8 = ab gives 2b = 4a + 8, so b = 2a + 4. For a = 1, 2, 3: b = 6, 8, 10 (e.g. 3 × 2 = 6 = 1 × 6).", ["Expansion and equation: 1 mark", "Rule b = 2a + 4: 1 mark", "Three pairs: 1 mark"]),
  s("Find how the product ab changes when a is decreased by 2 and b is increased by 3, and check it with a = 10, b = 4.", `(a − 2)(b + 3) = ${ex("(a-2)(b+3)")}. With a = 10, b = 4: 8 × 7 = 56 and ab = 40, a change of 16; the formula gives 30 − 8 − 6 = 16.`, ["Expansion: 1 mark", "Direct change 16: 1 mark", "Formula agrees: 1 mark"]),
  s("Evaluate (i) 4791256 × 11 and (ii) 3279 × 11 by the one-line rule.", `(i) ${4791256 * 11}  (ii) ${3279 * 11}. Each digit is added to its right-hand neighbour, with carries.`, ["Rule: 1 mark", `(i) ${4791256 * 11}: 1 mark`, `(ii) ${3279 * 11}: 1 mark`], "dm_times11"),
  s("Find 265831 × 1001 and 23478 × 999 by the distributive property.", `265831 × 1001 = 265831000 + 265831 = ${265831 * 1001}. 23478 × 999 = 23478000 − 23478 = ${23478 * 999}.`, ["1001 = 1000 + 1: 1 mark", `First product ${265831 * 1001}: 1 mark`, `Second product ${23478 * 999}: 1 mark`], "dm_times101"),
  s("Prove (a + b)^{2} = a^{2} + 2ab + b^{2} by the distributive property and find 65^{2}.", `(a + b)(a + b) = a^{2} + ab + ba + b^{2} = a^{2} + 2ab + b^{2}. 65^{2} = 60^{2} + 2 × 60 × 5 + 5^{2} = 3600 + 600 + 25 = ${65 * 65}.`, ["Expansion: 1 mark", "Adding ab + ba: 1 mark", `65^{2} = ${65 * 65}: 1 mark`], "dm_sq65"),
  s("Expand (3j + 2k)^{2} by the identity and by the distributive property.", `By the identity: (3j)^{2} + 2 × 3j × 2k + (2k)^{2} = ${ex("(3j+2k)^2")}. By distributing: 9j^{2} + 6jk + 6jk + 4k^{2} = ${ex("(3j+2k)^2")}.`, ["Identity method: 1 mark", "Distributive method: 1 mark", "Both agree: 1 mark"]),
  s("Prove (a − b)^{2} = a^{2} − 2ab + b^{2} using geometry or algebra, and find 58^{2}.", `(a − b)(a − b) = a^{2} − ab − ba + b^{2} = a^{2} − 2ab + b^{2}. 58^{2} = (60 − 2)^{2} = 3600 − 240 + 4 = ${58 * 58}.`, ["Expansion: 1 mark", "Simplifying: 1 mark", `58^{2} = ${58 * 58}: 1 mark`], "dm_id1b"),
  s("Expand (7y − ⟦3¦4⟧z)^{2} and (−2a + 3)^{2}.", `(7y − ⟦3¦4⟧z)^{2} = ${ex("(7y-3/4z)^2")}. (−2a + 3)^{2} = ${ex("(-2a+3)^2")}.`, ["Identity 1B: 1 mark", `First ${ex("(7y-3/4z)^2")}: 1 mark`, `Second ${ex("(-2a+3)^2")}: 1 mark`]),
  s("Prove that (a + b)(a − b) = a^{2} − b^{2} and find 397 × 403.", `(a + b)(a − b) = a^{2} − ab + ba − b^{2} = a^{2} − b^{2}. 397 × 403 = (400 − 3)(400 + 3) = 160000 − 9 = ${397 * 403}.`, ["Expansion: 1 mark", "Cancelling −ab + ba: 1 mark", `397 × 403 = ${397 * 403}: 1 mark`], "dm_id1c"),
  s("Find 197^{2} by Sridharacharya's method and explain why the method is true.", `197^{2} = (197 + 3)(197 − 3) + 3^{2} = 200 × 194 + 9 = ${197 * 197}. It is true because (a + b)(a − b) + b^{2} = a^{2} − b^{2} + b^{2} = a^{2}.`, ["Choosing b = 3: 1 mark", `Answer ${197 * 197}: 1 mark`, "Why it is true: 1 mark"], "dm_sridhara"),
  s("Show that 2(a^{2} + b^{2}) = (a + b)^{2} + (a − b)^{2} and use it to write 2(6^{2} + 5^{2}) as a sum of two squares.", `Adding (a + b)^{2} = a^{2} + 2ab + b^{2} and (a − b)^{2} = a^{2} − 2ab + b^{2} cancels the ±2ab terms and gives 2a^{2} + 2b^{2}. 2(36 + 25) = ${2 * 61} = 11^{2} + 1^{2}.`, ["Expanding both squares: 1 mark", "Adding: 1 mark", "Example 122 = 11^{2} + 1^{2}: 1 mark"], "dm_patterns"),
  s("The Step k of a circle pattern is shown as (k + 1)^{2} − 1, k^{2} + 2 × k, k(k + 1) + k and k(k + 2). Show that all four are equal.", `(k + 1)^{2} − 1 = ${ex("(k+1)^2-1")}; k^{2} + 2 × k = ${ex("k^2+2*k")}; k(k + 1) + k = ${ex("k(k+1)+k")}; k(k + 2) = ${ex("k(k+2)")}.`, ["Two expansions: 1 mark", "The other two: 1 mark", "All equal k^{2} + 2k: 1 mark"], "dm_circles"),
  s("A frame of tiles surrounds an n by n hole in a square of side n + 2. Find the number of tiles by two methods.", `Method 1: (n + 2)^{2} − n^{2} = ${ex("(n+2)^2-n^2")}. Method 2: four sides of (n + 1) tiles each: 4(n + 1) = ${ex("4(n+1)")}. Both give 4n + 4.`, ["Method 1: 1 mark", "Method 2: 1 mark", "Both equal: 1 mark"], "dm_tiles"),
  s("Show that the diagonal products of a 2 by 2 square of a calendar differ by 7.", `Label the numbers a, a + 1 (top) and a + 7, a + 8 (bottom). (a + 1)(a + 7) − a(a + 8) = ${ex("(a+1)(a+7)")} − (${ex("a(a+8)")}) = 7.`, ["Labels: 1 mark", "Two products: 1 mark", "Difference 7: 1 mark"], "dm_calendar"),
  s("Show that n^{2} − (n − 1)(n + 1) is always 1 and test it with 5, 6 and 7 as the three numbers.", `n^{2} − (n − 1)(n + 1) = n^{2} − (${ex("(n-1)(n+1)")}) = 1. Test: 36 − 5 × 7 = ${36 - 35}.`, ["Expansion of (n − 1)(n + 1): 1 mark", "Result 1: 1 mark", "Numerical test: 1 mark"]),
  s("A square frame is made of four equal rectangles of sides m and n. Find the area of the inner shaded square by Tadang's and Yusuf's methods and show they agree.", `Tadang: (m + n)^{2} − 4mn = ${ex("(m+n)^2-4mn")}. Yusuf: (n − m)^{2} = ${ex("(n-m)^2")}. Both are the same.`, ["Tadang's expression: 1 mark", "Yusuf's expression: 1 mark", "Both expand to the same: 1 mark"], "dm_frame"),
];
