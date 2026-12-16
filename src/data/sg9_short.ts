import type { ShortQuestion } from "../types-custom";

// Class IX Maths, Predicting What Comes Next: 40 two-mark questions and 20 three-mark questions, easiest first.
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.
// A fraction is written ⟦top¦bottom⟧.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question, answer, keyPoints, diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question, answer, keyPoints, diagram });

export const SG9_VERY_SHORT: ShortQuestion[] = [
  v("What is a sequence? What is a term?", "A sequence is an ordered list of numbers. Each number in the list is a term of the sequence.", ["Sequence: 1 mark", "Term: 1 mark"]),
  v("Differentiate between a finite and an infinite sequence, with one example of each.", "A finite sequence has a last term, such as 6, 12, 24, 48, 96. An infinite sequence goes on for ever, such as 1, 2, 3, ...", ["Finite with example: 1 mark", "Infinite with example: 1 mark"]),
  v("Write the next three odd numbers after 11 and the next three triangular numbers after 21.", "Odd numbers: 13, 15, 17. Triangular numbers: 28, 36, 45.", ["Odd numbers: 1 mark", "Triangular numbers: 1 mark"], "sg_tri"),
  v("What is a triangular number? Show that 15 is triangular.", "A triangular number is the sum of the natural numbers up to its position. 15 = 1 + 2 + 3 + 4 + 5.", ["Meaning: 1 mark", "15 as a sum: 1 mark"]),
  v("Show that 16 is the sum of the first four odd numbers.", "1 + 3 + 5 + 7 = 16 = 4², so 16 is a square number.", ["Sum: 1 mark", "16 = 4²: 1 mark"]),
  v("What do t₄ and t₇ stand for? Find t₄ for the odd numbers.", "t₄ and t₇ are the terms in the 4th and 7th positions. For the odd numbers t₄ = 7.", ["Meaning: 1 mark", "t₄ = 7: 1 mark"]),
  v("What is an explicit rule? Write one for the odd numbers.", "A formula for tₙ in terms of the position n. For the odd numbers tₙ = 2n − 1.", ["Meaning: 1 mark", "2n − 1: 1 mark"]),
  v("For uₙ = 2n − 1 find the 108th term.", "u₁₀₈ = 2 × 108 − 1 = 215.", ["Substitution: 1 mark", "215: 1 mark"]),
  v("For uₙ = 2n − 1 find the position of 137.", "2n − 1 = 137 gives 2n = 138, so n = 69. It is the 69th term.", ["Equation: 1 mark", "n = 69: 1 mark"]),
  v("For sₙ = 5n − 2 find the first four terms.", "Put n = 1, 2, 3, 4: 3, 8, 13, 18.", ["Method: 1 mark", "3, 8, 13, 18: 1 mark"]),
  v("Is 471 a term of sₙ = 5n − 2? Give a reason.", "5n − 2 = 471 gives n = 94.6. Since n is not a natural number, 471 is not a term.", ["n = 94.6: 1 mark", "Not a term with reason: 1 mark"]),
  v("For tₙ = 3n − 7 find t₁ and t₁₈.", "t₁ = 3 − 7 = −4 and t₁₈ = 54 − 7 = 47.", ["t₁ = −4: 1 mark", "t₁₈ = 47: 1 mark"]),
  v("What is a recursive rule? Write one for 1, 4, 7, 10, ...", "A rule that gives each term from earlier terms, with the starting term. t₁ = 1 and tₙ = tₙ₋₁ + 3.", ["Meaning: 1 mark", "Rule with t₁: 1 mark"]),
  v("For u₁ = 1, uₙ = 2uₙ₋₁ + 3, find u₂ and u₃.", "u₂ = 2 × 1 + 3 = 5 and u₃ = 2 × 5 + 3 = 13.", ["u₂ = 5: 1 mark", "u₃ = 13: 1 mark"]),
  v("Write the next two terms of the Virahanka-Fibonacci sequence 1, 2, 3, 5, 8, 13 and state its rule.", "Next terms 21 and 34. Each term is the sum of the two before it: Vₙ = Vₙ₋₁ + Vₙ₋₂.", ["21 and 34: 1 mark", "Rule: 1 mark"]),
  v("What is an arithmetic progression? Give an example.", "A sequence in which the difference between consecutive terms is constant, such as 2, 5, 8, 11 with d = 3.", ["Meaning: 1 mark", "Example: 1 mark"]),
  v("Find the common difference of 11, 7, 3, −1 and say whether the AP increases or decreases.", "d = 7 − 11 = −4, so the AP decreases.", ["d = −4: 1 mark", "Decreasing: 1 mark"]),
  v("Is 1, 4, 9, 16 an AP? Why?", "No. The differences are 3, 5, 7, which are not constant.", ["Differences: 1 mark", "Conclusion: 1 mark"]),
  v("Find the 10th term of 5n − 3 and the 15th term.", "t₁₀ = 47 and t₁₅ = 72.", ["t₁₀ = 47: 1 mark", "t₁₅ = 72: 1 mark"]),
  v("Which term of tₙ = 5n − 3 is 607?", "5n − 3 = 607 gives 5n = 610, so n = 122.", ["Equation: 1 mark", "n = 122: 1 mark"]),
  v("Write the nth term of 2, 5, 8, 11, ...", "a = 2, d = 3, so tₙ = 2 + (n − 1)3 = 3n − 1.", ["a and d: 1 mark", "3n − 1: 1 mark"]),
  v("Find the 10th term of the AP 3, 8, 13, 18, ...", "a = 3, d = 5, t₁₀ = 3 + 9 × 5 = 48.", ["a and d: 1 mark", "48: 1 mark"]),
  v("Why do the points (n, tₙ) of an AP lie on a straight line?", "Each step of n raises tₙ by the same amount d, so the points climb evenly.", ["Equal steps: 1 mark", "Straight line: 1 mark"], "sg_line"),
  v("A taxi charges 200 for booking and 40 per km. Write tₙ for n km and find the fare for 10 km.", "tₙ = 200 + 40n. For n = 10 the fare is 600.", ["tₙ: 1 mark", "600: 1 mark"]),
  v("State the formula for the sum of the first n natural numbers and find S₂₀.", "Sₙ = ⟦n(n + 1)¦2⟧. S₂₀ = ⟦20 × 21¦2⟧ = 210.", ["Formula: 1 mark", "210: 1 mark"], "sg_reversal"),
  v("Find S₅₀.", "S₅₀ = ⟦50 × 51¦2⟧ = 1275.", ["Substitution: 1 mark", "1275: 1 mark"]),
  v("Find the 10th triangular number.", "t₁₀ = ⟦10 × 11¦2⟧ = 55.", ["Formula: 1 mark", "55: 1 mark"]),
  v("A child puts 1, 2, 3, ..., 25 marbles in rows. How many marbles in all?", "S₂₅ = ⟦25 × 26¦2⟧ = 325 marbles.", ["Formula: 1 mark", "325: 1 mark"]),
  v("What is a geometric progression? Give an example.", "A sequence in which each term after the first is got by multiplying the previous one by a fixed number r, such as 3, 6, 12, 24 with r = 2.", ["Meaning: 1 mark", "Example: 1 mark"]),
  v("Find the common ratio of 2, 10, 50, 250 and its next term.", "r = 10 ÷ 2 = 5 and the next term is 1250.", ["r = 5: 1 mark", "1250: 1 mark"]),
  v("Write the nth term of 3, 30, 300, 3000, ...", "a = 3, r = 10, so tₙ = 3 × 10^{n−1}.", ["a and r: 1 mark", "Rule: 1 mark"]),
  v("Is 1, −1, 1, −1, ... a GP? Find r.", "Yes. Each term is −1 times the one before, so r = −1.", ["Yes with reason: 1 mark", "r = −1: 1 mark"]),
  v("Find the 7th term of 3, 6, 12, ...", "r = 2, so t₇ = 3 × 2⁶ = 192.", ["r = 2: 1 mark", "192: 1 mark"]),
  v("How many black triangles are there at stage 3 of the Sierpiński triangle, and why is it a GP?", "27 triangles. The number is multiplied by 3 at every stage, 1, 3, 9, 27.", ["27: 1 mark", "Ratio 3: 1 mark"], "sg_sier"),
  v("What happens to the black area of the Sierpiński triangle as the stages increase?", "It is multiplied by ⟦3¦4⟧ each time, so it gets closer and closer to 0.", ["Ratio ⟦3¦4⟧: 1 mark", "Tends to 0: 1 mark"]),
  v("A ball is dropped from 80 m and rises to 60% each time. Find the heights after the first two bounces.", "80 × 0.6 = 48 m and 48 × 0.6 = 28.8 m.", ["48 m: 1 mark", "28.8 m: 1 mark"], "sg_bounce"),
  v("If x, y, z are in AP, write the relation between them and use it to find the middle term of 7, y, 19.", "2y = x + z, so 2y = 7 + 19 = 26 and y = 13.", ["Relation: 1 mark", "y = 13: 1 mark"]),
  v("If x, y, z are in GP, write the relation and find y for 2, y, 18 (positive).", "y² = xz = 36, so y = 6.", ["Relation: 1 mark", "y = 6: 1 mark"]),
  v("Find the sum of all the 2-digit multiples of 3.", "There are 30 terms; sum = ⟦30¦2⟧ × (12 + 99) = 1665.", ["Number of terms: 1 mark", "1665: 1 mark"]),
  v("A car of value 6,00,000 loses 20% each year. Find its value after 3 years.", "600000 × (0.8)^{3} = 600000 × 0.512 = 3,07,200.", ["Ratio 0.8: 1 mark", "3,07,200: 1 mark"]),
];

export const SG9_SHORT: ShortQuestion[] = [
  s("Describe the pattern in the natural, odd, triangular and square number sequences.", "Natural numbers add 1 each time; odd numbers add 2; triangular numbers add 2, 3, 4, ... in turn; the nth square number is n².", ["Natural and odd: 1 mark", "Triangular: 1 mark", "Square: 1 mark"]),
  s("For 1, 4, 7, 10, 13, ... find the next three terms and the first five running sums.", "Next terms 16, 19, 22. Running sums: 1, 5, 12, 22, 35.", ["Next terms: 1 mark", "First three sums: 1 mark", "Last two sums: 1 mark"]),
  s("For tₙ = 3n − 7, find which term is 332 and whether 557 is a term.", "3n − 7 = 332 gives n = 113. 3n − 7 = 557 gives 3n = 564 and n = 188, a natural number, so 557 is the 188th term.", ["n = 113: 1 mark", "n = 188: 1 mark", "Conclusion: 1 mark"]),
  s("Find the first five terms of tₙ = n² − 2n + 3.", "t₁ = 2, t₂ = 3, t₃ = 6, t₄ = 11 and t₅ = 18.", ["t₁, t₂: 1 mark", "t₃, t₄: 1 mark", "t₅: 1 mark"]),
  s("A sequence has t₁ = −5 and tₙ₊₁ = tₙ + 3. Write five terms and check whether 52 is a term.", "−5, −2, 1, 4, 7. The explicit rule is 3n − 8. 3n − 8 = 52 gives n = 20, so 52 is the 20th term.", ["Five terms: 1 mark", "Explicit rule: 1 mark", "52 is the 20th term: 1 mark"]),
  s("Let T₁ = 1, T₂ = 2, T₃ = 4 and Tₙ = Tₙ₋₁ + Tₙ₋₂ + Tₙ₋₃. Find T₄, T₅ and T₆.", "T₄ = 7, T₅ = 13 and T₆ = 24.", ["T₄ = 7: 1 mark", "T₅ = 13: 1 mark", "T₆ = 24: 1 mark"]),
  s("Show that −5, −1, 3, 7, ... is an AP and write its explicit and recursive rules.", "The differences are all 4, so it is an AP. tₙ = 4n − 9; recursive: t₁ = −5, tₙ = tₙ₋₁ + 4.", ["Differences 4: 1 mark", "Explicit: 1 mark", "Recursive: 1 mark"]),
  s("Find the nth term of the AP ⟦1¦2⟧, ⟦5¦2⟧, ⟦9¦2⟧, ... and its 8th term.", "a = ⟦1¦2⟧, d = 2, so tₙ = 2n − ⟦3¦2⟧. t₈ = 16 − ⟦3¦2⟧ = ⟦29¦2⟧.", ["a and d: 1 mark", "Rule: 1 mark", "t₈: 1 mark"]),
  s("The growing pattern of squares is 1, 5, 9, 13. Find tₙ and the number of squares at stage 20.", "a = 1, d = 4: tₙ = 4n − 3. Stage 20 has 4 × 20 − 3 = 77 squares.", ["a and d: 1 mark", "tₙ: 1 mark", "77: 1 mark"], "sg_squares"),
  s("Find the sum 25 + 26 + 27 + ... + 58.", "It is S₅₈ − S₂₄ = 1711 − 300 = 1411.", ["Block sum idea: 1 mark", "S₅₈ and S₂₄: 1 mark", "1411: 1 mark"]),
  s("Find the 10th, 17th and 80th triangular numbers.", "Using ⟦n(n + 1)¦2⟧: 55, 153 and 3240.", ["55: 1 mark", "153: 1 mark", "3240: 1 mark"]),
  s("An AP has 50 terms, its 3rd term is 12 and its last term is 106. Find a, d and the 29th term.", "a + 2d = 12 and a + 49d = 106 give d = 2 and a = 8. So t₂₉ = 8 + 28 × 2 = 64.", ["Two equations: 1 mark", "a = 8, d = 2: 1 mark", "t₂₉ = 64: 1 mark"]),
  s("How many three-digit numbers are divisible by 7?", "They are 105, 112, ..., 994, an AP with d = 7. n = ⟦994 − 105¦7⟧ + 1 = 128.", ["First and last: 1 mark", "Formula: 1 mark", "128: 1 mark"]),
  s("Check whether 4, ⟦8¦3⟧, ⟦16¦9⟧ is a GP and write tₙ.", "⟦8¦3⟧ ÷ 4 = ⟦2¦3⟧ and ⟦16¦9⟧ ÷ ⟦8¦3⟧ = ⟦2¦3⟧. So it is a GP and tₙ = 4 × (⟦2¦3⟧)^{n−1}.", ["Ratios: 1 mark", "Conclusion: 1 mark", "tₙ: 1 mark"]),
  s("A GP has r = 2 and t₈ = 192. Find t₁₂ and the first term.", "t₁₂ = 192 × 2⁴ = 3072 and a × 2⁷ = 192 gives a = 1.5.", ["t₁₂ = 3072: 1 mark", "Equation for a: 1 mark", "a = 1.5: 1 mark"]),
  s("Which term of 2, 6, 18, ... is 4374? Write the explicit and recursive rules.", "2 × 3^{n−1} = 4374 gives 3^{n−1} = 2187, so n = 8. tₙ = 2 × 3^{n−1}; t₁ = 2, tₙ = 3tₙ₋₁.", ["n = 8: 1 mark", "Explicit: 1 mark", "Recursive: 1 mark"]),
  s("A ball falls from 24 ft and rises to ⟦3¦4⟧ of its previous height each time. After which bounce is it below 4 ft?", "Heights: 18, 13.5, 10.125, 7.59, 5.70, 4.27, 3.20 ft. The 7th bounce is the first below 4 ft.", ["Ratio and heights: 1 mark", "6th bounce 4.27: 1 mark", "7th bounce: 1 mark"], "sg_bounce"),
  s("For the Sierpiński carpet, how many red squares are there at stages 2 and 4, and what is the rule?", "Stage 2 has 64 and stage 4 has 4096. The rule is tₙ = 8^{n} with t₀ = 1.", ["Stage 2: 1 mark", "Stage 4: 1 mark", "Rule: 1 mark"], "sg_carpet"),
  s("The sum of the 4th and 8th terms of an AP is 24 and of the 6th and 10th is 44. Find a and d.", "2a + 10d = 24 and 2a + 14d = 44 give 4d = 20, so d = 5 and a = −13.", ["Equations: 1 mark", "d = 5: 1 mark", "a = −13: 1 mark"]),
  s("Find three numbers in AP with sum 15 and product 80.", "Take a − d, a, a + d: 3a = 15, a = 5. Then 5(25 − d²) = 80, d² = 9. The numbers are 2, 5, 8.", ["a = 5: 1 mark", "d = 3: 1 mark", "2, 5, 8: 1 mark"]),
];
