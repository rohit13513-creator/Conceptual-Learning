import type { CompetencyQuestion } from "../types-custom";

// Class IX Maths, The World of Numbers: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks.
// A repeating block of digits is written in brackets: 0.(45) means 0.454545 and so on. A fraction is written ⟦top¦bottom⟧.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, marks, answer, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const WN9_COMPETENCY: CompetencyQuestion[] = [
  C("The herder and the pebbles", "A herder keeps a clay pot. In the morning he puts one pebble in the pot for every cow that goes out to the forest. In the evening he takes out one pebble for every cow that returns. One evening, 3 pebbles are left in the pot after all the returning cows have been counted.", [
    q("What is this way of matching cows with pebbles called?", "One-to-one correspondence.", 1),
    q("How many cows are missing?", "3 cows, one for each pebble left.", 1),
    q("If 48 cows went out in the morning, how many returned? Explain.", "45 cows returned. Each of the 48 cows put one pebble in the pot, and 3 pebbles are left, so 48 − 3 = 45 cows came back.", 2),
  ], "wn_pebbles"),
  C("The Ishango bone", "A museum guide tells students that the Ishango bone, found near the headwaters of the Nile, is about 22 000 years old. One of its columns has groups of 11, 13, 17 and 19 notches.", [
    q("What kind of numbers are 11, 13, 17 and 19?", "Prime numbers.", 1),
    q("Name the next three primes after 19.", "23, 29 and 31.", 1),
    q("Find the total number of notches in the four groups of that column and say whether it is prime.", "11 + 13 + 17 + 19 = 60. 60 is not prime because it has many factors, such as 2, 3 and 5.", 2),
  ], "wn_bone"),
  C("The Lothal merchant", "A merchant in the port city of Lothal exchanges bags of spices for copper ingots. He receives 15 ingots for every 2 bags of spices.", [
    q("How many groups of 2 bags are there in 12 bags?", "6 groups.", 1),
    q("How many ingots does he receive for 12 bags?", "6 × 15 = 90 ingots.", 1),
    q("How many bags must he bring to get 225 ingots? Show the steps.", "225 ÷ 15 = 15 groups of 2 bags, so 15 × 2 = 30 bags.", 2),
  ]),
  C("Zero in a number", "Meena writes the numbers 305 and 35 on the board. She says, 'The only difference between them is an empty place, and the zero holds that place.'", [
    q("What is the role of zero in 305 called?", "A placeholder.", 1),
    q("State Brahmagupta's rule for a × 0.", "Any number multiplied by zero gives zero: a × 0 = 0.", 1),
    q("Explain how Brahmagupta's idea of zero is different from the placeholder used by the Babylonians.", "The Babylonians used a symbol only to show an empty place. Brahmagupta treated zero as a number with rules, such as a + 0 = a and a − a = 0, so it could be used in calculations.", 2),
  ], "wn_zero"),
  C("A cold night in Ladakh", "The noon temperature at a high-altitude desert in Ladakh is 4 degrees Celsius. By midnight it drops by 15 degrees Celsius.", [
    q("Write the change in temperature as an integer.", "−15 degrees Celsius.", 1),
    q("Find the midnight temperature.", "4 + (−15) = −11 degrees Celsius.", 1),
    q("By next noon the temperature rises by 20 degrees from the midnight value. Find it and write the equation.", "(−11) + 20 = 9, so the temperature is 9 degrees Celsius.", 2),
  ], "wn_integers"),
  C("The spice trader's accounts", "A spice trader takes a loan of 850 rupees. The next day he makes a profit of 1200 rupees. The following week he incurs a loss of 450 rupees.", [
    q("Write the loan as an integer.", "−850.", 1),
    q("Write an equation for his final standing.", "(−850) + 1200 + (−450) = −100.", 1),
    q("Is he in debt or does he have a fortune at the end? How much more profit does he need to break even?", "He has a debt of 100 rupees, so he needs 100 rupees more profit to break even.", 2),
  ]),
  C("Brahmagupta's debts", "A teacher explains that if a person has three debts of 4 rupees each, the total is (−4) × 3. Then she asks what happens if somebody takes away three debts of 4 rupees each.", [
    q("Find (−4) × 3.", "−12.", 1),
    q("Find (−4) × (−3).", "12.", 1),
    q("Explain in words why taking away debts makes a person richer.", "A debt is money owed. Removing a debt of 12 leaves the person 12 rupees better off, so a negative multiplied by a negative gives a positive result.", 2),
  ]),
  C("The silk and the kurtas", "A tailor has 15 ⟦3¦4⟧ metres of fine silk. One kurta needs 2 ⟦1¦4⟧ metres of silk.", [
    q("Write both lengths as improper fractions.", "⟦63¦4⟧ metres and ⟦9¦4⟧ metres.", 1),
    q("How many kurtas can he make?", "⟦63¦4⟧ ÷ ⟦9¦4⟧ = 7 kurtas.", 1),
    q("How much silk is left if each kurta needs 2 ⟦1¦2⟧ metres instead? Show the steps.", "⟦63¦4⟧ ÷ ⟦5¦2⟧ = ⟦63¦10⟧ = 6 ⟦3¦10⟧, so 6 kurtas can be made. Silk used = 6 × ⟦5¦2⟧ = 15 m, so ⟦63¦4⟧ − 15 = ⟦3¦4⟧ metre is left.", 2),
  ]),
  C("Rational numbers in a recipe", "Aarav says that ⟦2¦5⟧ + ⟦3¦10⟧ should be ⟦5¦15⟧ because he adds the tops and the bottoms. His sister disagrees.", [
    q("What common denominator should be used?", "10, the LCM of 5 and 10.", 1),
    q("Find the correct sum.", "⟦4¦10⟧ + ⟦3¦10⟧ = ⟦7¦10⟧.", 1),
    q("Show with the values that Aarav's answer is wrong.", "⟦5¦15⟧ = ⟦1¦3⟧, which is less than ⟦2¦5⟧, although adding ⟦3¦10⟧ to ⟦2¦5⟧ must make it greater. The correct sum ⟦7¦10⟧ is greater than ⟦2¦5⟧.", 2),
  ]),
  C("Marking numbers on a number line", "Sara draws a number line from −2 to 3. She wants to mark ⟦3¦4⟧, −⟦3¦4⟧ and ⟦9¦4⟧.", [
    q("Into how many equal parts is each unit interval divided to mark ⟦3¦4⟧?", "4 equal parts.", 1),
    q("Between which two integers does ⟦9¦4⟧ lie?", "Between 2 and 3.", 1),
    q("Find the distance between −⟦3¦4⟧ and ⟦9¦4⟧.", "|⟦9¦4⟧ − (−⟦3¦4⟧)| = ⟦12¦4⟧ = 3.", 2),
  ], "wn_rationals"),
  C("Distance on the number line", "Two friends stand at the points −4 and 3 on a number line drawn on the ground. They want to know how far apart they are.", [
    q("Write the formula for the distance between a and b.", "|a − b|.", 1),
    q("Find their distance.", "|3 − (−4)| = 7.", 1),
    q("One friend now moves to −1. Find the new distance between them.", "|3 − (−1)| = 4, which is 3 less than before.", 2),
  ], "wn_abs"),
  C("Always another number", "Ravi says, 'There is no rational number between 1 and 2 other than a few I can list.' Kavya uses averages to answer him.", [
    q("Find the rational number midway between 1 and 2.", "⟦3¦2⟧.", 1),
    q("Find a rational number between 1 and ⟦3¦2⟧.", "⟦5¦4⟧.", 1),
    q("Explain why Ravi is wrong.", "The average of two rational numbers is a rational number between them. Repeating this gives a new rational number each time, so there are infinitely many between 1 and 2.", 2),
  ], "wn_dense"),
  C("A diagonal that is not a fraction", "A priest builds a square fire altar with side 1 unit. He measures the diagonal and finds that it cannot be written as a ratio of two whole numbers.", [
    q("Write the equation for the diagonal d.", "d^{2} = 1^{2} + 1^{2} = 2.", 1),
    q("What is the value of d?", "√2.", 1),
    q("A second altar has side 2 units. Find its diagonal and say whether it is rational.", "d^{2} = 4 + 4 = 8, so d = √8 = 2√2, which is irrational because it is 2 times an irrational number.", 2),
  ], "wn_diag"),
  C("The proof by contradiction", "In the proof that √2 is irrational, a student assumes √2 = ⟦p¦q⟧ in simplest form and reaches the equation 2q^{2} = p^{2}.", [
    q("What can be said about p^{2}?", "It is even.", 1),
    q("What can be said about p?", "p is even, because the square of an odd number is odd.", 1),
    q("Show how the proof ends in a contradiction.", "Let p = 2k. Then 2q^{2} = 4k^{2}, so q^{2} = 2k^{2} and q is even. So p and q are both even and share the factor 2, but they were taken co-prime. The assumption is false, so √2 is irrational.", 2),
  ]),
  C("Constructing roots", "Nisha draws a number line and wants to mark √2 and √5 with a ruler and a compass.", [
    q("What are the lengths of the two legs for the first triangle?", "Both legs are 1 unit, so OB = √2.", 1),
    q("Which legs give a hypotenuse of √5?", "Legs 2 and 1, since 4 + 1 = 5.", 1),
    q("List the first six hypotenuses of the square root spiral.", "√2, √3, 2, √5, √6, √7.", 2),
  ], "wn_spiral"),
  C("The story of π", "A librarian shows two entries: Āryabhaṭa (499 CE) gave π as ⟦62832¦20000⟧, and Mādhava gave an infinite series for π.", [
    q("Write Āryabhaṭa's value as a decimal.", "⟦62832¦20000⟧ = 3.1416.", 1),
    q("Is π rational or irrational and who proved it?", "π is irrational, proved by Lambert in 1761.", 1),
    q("Find the sum of the first three terms of Mādhava's series 4 × (1 − ⟦1¦3⟧ + ⟦1¦5⟧ + ...) and compare it with π.", "4 × (1 − ⟦1¦3⟧ + ⟦1¦5⟧) = 4 × ⟦13¦15⟧ = ⟦52¦15⟧ = 3.467 (to 3 decimal places), which is more than π = 3.14159... The more terms are added the closer the sum comes.", 2),
  ], "wn_pi"),
  C("Terminating or repeating", "Mohan has the fractions ⟦7¦20⟧, ⟦4¦15⟧ and ⟦13¦250⟧ and wants to know which of them have terminating decimals without dividing.", [
    q("State the rule for a terminating decimal.", "In lowest terms the prime factors of the denominator are only 2s and 5s.", 1),
    q("Which of the three terminate?", "⟦7¦20⟧ and ⟦13¦250⟧.", 1),
    q("Write ⟦7¦20⟧ and ⟦13¦250⟧ as decimals and explain why ⟦4¦15⟧ repeats.", "⟦7¦20⟧ = 0.35 and ⟦13¦250⟧ = 0.052. 15 = 3 × 5 has the prime 3, so ⟦4¦15⟧ = 0.2(6) repeats.", 2),
  ], "wn_predict"),
  C("Repeating decimals to fractions", "Tara wants to convert 0.(45) and 0.1(6) into fractions.", [
    q("By what number should she multiply 0.(45) and why?", "By 100, because two digits repeat.", 1),
    q("Write 0.(45) as a fraction in lowest terms.", "⟦5¦11⟧.", 1),
    q("Convert 0.1(6) into a fraction and show the steps.", "x = 0.1(6): 10x = 1.(6) and 100x = 16.(6). Subtracting, 90x = 15, so x = ⟦15¦90⟧ = ⟦1¦6⟧.", 2),
  ], "wn_convert"),
  C("The cyclic number", "Imran multiplies 142857 by 1, 2, 3, 4, 5 and 6 and notices that the digits only rotate. His teacher says that 142857 is the repeating block of ⟦1¦7⟧.", [
    q("Find 142857 × 5.", "714285.", 1),
    q("What is 142857 × 7?", "999999.", 1),
    q("Explain why ⟦1¦7⟧ has a repeating decimal of 6 digits and not more.", "Dividing by 7 can leave only the non-zero remainders 1, 2, 3, 4, 5 and 6. A remainder must repeat within 6 steps, so the block has at most 6 digits.", 2),
  ], "wn_cyclic"),
  C("Is 0.999... equal to 1?", "Anil says that 0.(9) is slightly less than 1. Sunita says that it is exactly 1 and shows him a short calculation.", [
    q("Let x = 0.(9). Write 10x.", "10x = 9.(9).", 1),
    q("Subtract x from 10x and find x.", "10x − x = 9, so 9x = 9 and x = 1.", 1),
    q("Using the same idea, write 0.(3) + 0.(6) and decide whether it is 1.", "0.(3) = ⟦1¦3⟧ and 0.(6) = ⟦2¦3⟧, and their sum is 1. The digitwise sum is 0.(9), so 0.(9) = 1 again.", 2),
  ]),
];
