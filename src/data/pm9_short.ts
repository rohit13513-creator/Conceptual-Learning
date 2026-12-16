import type { ShortQuestion } from "../types-custom";

// Class IX Maths, The Mathematics of Maybe: 40 two-mark questions and 20 three-mark questions, easiest first. A two-mark answer has two
// steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking. A fraction is written ⟦top¦bottom⟧.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question, answer, keyPoints, diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question, answer, keyPoints, diagram });

export const PM9_VERY_SHORT: ShortQuestion[] = [
  v("What is probability? Give its range.", "It is a measure of how likely an event is, on a scale from 0 (impossible) to 1 (certain).", ["Meaning: 1 mark", "Range: 1 mark"], "pm_scale"),
  v("What is a random experiment? Give one example.", "An action that can be repeated whose result cannot be told in advance, such as tossing a coin.", ["Meaning: 1 mark", "Example: 1 mark"]),
  v("What is subjective probability? Give an example.", "A personal judgement from the evidence, such as saying rain is unlikely because the sun is shining.", ["Meaning: 1 mark", "Example: 1 mark"]),
  v("Why is a coin toss a fair way to start a match?", "Neither captain can control the result, and each has the same chance ⟦1¦2⟧.", ["No control: 1 mark", "Equal chance: 1 mark"]),
  v("Why is rain treated as a random event?", "It depends on temperature, humidity, wind and pressure and is very sensitive to them, so it cannot be predicted with certainty.", ["Many factors: 1 mark", "Cannot predict: 1 mark"]),
  v("Rank: the next Monday comes after Sunday; snow in Mumbai in July.", "The first is certain (1) and the second impossible (0).", ["Certain: 1 mark", "Impossible: 1 mark"]),
  v("What does a probability of 0.5 mean? Give an example.", "An even chance, such as heads on a fair coin.", ["Even chance: 1 mark", "Example: 1 mark"]),
  v("Define outcome and sample space.", "An outcome is a single result; the sample space is the set of all possible outcomes.", ["Outcome: 1 mark", "Sample space: 1 mark"]),
  v("Write the formulas for experimental and theoretical probability.", "Experimental = ⟦times the event happened¦total trials⟧; theoretical = ⟦favourable outcomes¦possible outcomes⟧.", ["Experimental: 1 mark", "Theoretical: 1 mark"]),
  v("A die is rolled 50 times and shows 4 eight times. Find the experimental probability of 4.", "⟦8¦50⟧ = 0.16.", ["Fraction: 1 mark", "0.16: 1 mark"]),
  v("Find P(B) for a letter picked from PROBABILITY.", "2 Bs in 11 letters, so ⟦2¦11⟧ ≈ 0.182.", ["Counts: 1 mark", "Probability: 1 mark"]),
  v("In 80 tosses there are 36 tails. Find P(heads).", "Heads = 44, so ⟦44¦80⟧ = 0.55.", ["44 heads: 1 mark", "0.55: 1 mark"]),
  v("Of 50 students, 20 like mango. Estimate the mangoes for 1500 students.", "P = 0.4, so 0.4 × 1500 = 600.", ["P = 0.4: 1 mark", "600: 1 mark"]),
  v("What is sampling? When is the estimate better?", "Collecting data from part of a group to estimate for the whole; a larger, representative sample is better.", ["Sampling: 1 mark", "Better sample: 1 mark"]),
  v("State the Law of Large Numbers.", "As the number of trials grows, the experimental probability gets closer to the theoretical probability.", ["More trials: 1 mark", "Gets closer: 1 mark"], "pm_longrun"),
  v("What is the Gambler's Fallacy?", "The mistaken belief that after many heads a tail is due; a coin has no memory.", ["Belief: 1 mark", "Why wrong: 1 mark"]),
  v("What is a fair coin?", "A symmetrical coin with nothing making it land more often on one side.", ["Symmetry: 1 mark", "No bias: 1 mark"]),
  v("In a sample of 30 sweets, 8 are green. Find P(green).", "⟦8¦30⟧ = ⟦4¦15⟧ ≈ 0.27.", ["Fraction: 1 mark", "Value: 1 mark"]),
  v("A die rolled 12 times shows 3 three times. Find the experimental and theoretical probability of 3.", "Experimental ⟦1¦4⟧ and theoretical ⟦1¦6⟧.", ["Experimental: 1 mark", "Theoretical: 1 mark"]),
  v("A paper cup is tossed 100 times: bottom 22, top 13, side 65. Write the three probabilities.", "0.22, 0.13 and 0.65.", ["Bottom and top: 1 mark", "Side: 1 mark"]),
  v("State two rules for a sample space.", "It must include every possible outcome and no outcome is listed twice.", ["All included: 1 mark", "No repeats: 1 mark"]),
  v("Write the sample space for tossing two coins and its size.", "{HH, HT, TH, TT} and n(S) = 4.", ["Set: 1 mark", "Size: 1 mark"]),
  v("What is an event? Give the event 'at least one head' for two coins.", "A subset of the sample space; {HH, HT, TH}.", ["Meaning: 1 mark", "Event: 1 mark"]),
  v("How many outcomes come from a die and a coin together? List two.", "6 × 2 = 12, such as 1H and 1T.", ["12: 1 mark", "Two outcomes: 1 mark"]),
  v("A box has 5 green and 7 red balls. Write P(green) and P(red).", "⟦5¦12⟧ and ⟦7¦12⟧.", ["P(green): 1 mark", "P(red): 1 mark"]),
  v("What is a tree diagram?", "A branching picture listing every outcome of a multi-step experiment; each path is one outcome.", ["Branching picture: 1 mark", "Each path: 1 mark"], "pm_tree"),
  v("Two coins are tossed. Find P(HH) and P(one head and one tail).", "⟦1¦4⟧ and ⟦1¦2⟧.", ["P(HH): 1 mark", "Other: 1 mark"]),
  v("Basket A has 1 apple and 2 oranges; B has 1 banana and 1 mango. Find n(S) and P(apple and banana).", "n(S) = 6 and the probability is ⟦1¦6⟧.", ["n(S): 1 mark", "Probability: 1 mark"], "pm_baskets"),
  v("Fill in: the probability of an impossible event and of a certain event.", "0 and 1.", ["0: 1 mark", "1: 1 mark"]),
  v("Of 50 students 15 like football. State the frequency and relative frequency.", "Frequency 15 and relative frequency 0.3.", ["Frequency: 1 mark", "Relative frequency: 1 mark"]),
  v("Is a car starting or not equally likely? Why?", "No. A working car usually starts, so the two outcomes are not equally likely.", ["No: 1 mark", "Reason: 1 mark"]),
  v("A die is rolled. Find P(a number greater than 4).", "Outcomes {5, 6}: ⟦2¦6⟧ = ⟦1¦3⟧.", ["Outcomes: 1 mark", "Probability: 1 mark"]),
  v("How many outfits come from 2 shirts and 3 pants? Name one.", "6 outfits, such as red shirt with jeans.", ["6: 1 mark", "Example: 1 mark"]),
  v("PEACE cards: find P(P, E or C) and P(not E).", "⟦4¦5⟧ and ⟦3¦5⟧.", ["First: 1 mark", "Second: 1 mark"]),
  v("On a spinner numbered 1 to 8, find P(odd) and P(multiple of 3).", "⟦1¦2⟧ and ⟦1¦4⟧.", ["P(odd): 1 mark", "P(multiple of 3): 1 mark"], "pm_spinner"),
  v("For two dice, write an event of probability 0 and one of probability 1.", "Sum 13 has probability 0; sum between 2 and 12 has probability 1.", ["Probability 0: 1 mark", "Probability 1: 1 mark"]),
  v("P(rain) = 0.35. Find P(no rain) and state the rule.", "1 − 0.35 = 0.65; P(not E) = 1 − P(E).", ["0.65: 1 mark", "Rule: 1 mark"]),
  v("Which list is the sample space for the number of heads in three coins: {1, 2, 3} or {0, 1, 2, 3}?", "{0, 1, 2, 3}, because 0 heads is possible.", ["Choice: 1 mark", "Reason: 1 mark"]),
  v("A bag has x red and 6 blue balls with P(red) = ⟦1¦3⟧. Find x.", "⟦x¦x + 6⟧ = ⟦1¦3⟧ gives 3x = x + 6, x = 3.", ["Equation: 1 mark", "x = 3: 1 mark"]),
  v("A die dropped on a rectangle of 6 m² lands inside a circle of area π ÷ 4 m². Find the probability.", "⟦π¦4⟧ ÷ 6 = ⟦π¦24⟧ ≈ 0.131.", ["Ratio of areas: 1 mark", "Value: 1 mark"], "pm_target"),
];

export const PM9_SHORT: ShortQuestion[] = [
  s("Explain the difference between experimental and theoretical probability.", "Experimental uses data from trials and changes with the number of trials; theoretical uses equally likely outcomes and is fixed; the two get close over many trials.", ["Experimental: 1 mark", "Theoretical: 1 mark", "Long run: 1 mark"]),
  s("A sample of 30 sweets has 10 red, 8 green, 7 yellow and 5 blue. Find P(green), P(blue) and the yellow sweets in 600.", "⟦8¦30⟧, ⟦5¦30⟧ and ⟦7¦30⟧ × 600 = 140.", ["P(green): 1 mark", "P(blue): 1 mark", "140: 1 mark"]),
  s("Of 40 students, 14 prefer Science, 11 Arts, 9 Sports, 6 Debate. Find P(Arts), P(Debate) and the Sports supporters among 800.", "0.275, 0.15 and ⟦9¦40⟧ × 800 = 180.", ["P(Arts): 1 mark", "P(Debate): 1 mark", "180: 1 mark"]),
  s("A die rolled 12 times shows 3 three times. Give the experimental and theoretical probability of 3 and explain the difference.", "⟦1¦4⟧ and ⟦1¦6⟧; 12 trials are too few, and more trials bring them closer.", ["Two values: 1 mark", "Few trials: 1 mark", "Long run: 1 mark"]),
  s("Write the sample spaces for: a die and a coin; an integer between −5 and +5; snacks Samosa, Pakora, Bhaji with drinks Chai, Lassi (give only the size).", "Die and coin: 1H to 6H and 1T to 6T. Integers: −4 to 4. Snacks and drinks: 6 pairs.", ["Die and coin: 1 mark", "Integers: 1 mark", "6 pairs: 1 mark"]),
  s("A box has 3 red, 4 black and 2 green pens; a pen is picked with replacement twice. Find P(same colour).", "(⟦3¦9⟧)² + (⟦4¦9⟧)² + (⟦2¦9⟧)² = ⟦29¦81⟧.", ["Three products: 1 mark", "Adding: 1 mark", "⟦29¦81⟧: 1 mark"]),
  s("A fair coin is tossed twice. Draw the tree in words and find P(at least one head).", "First branch H or T, each splitting again: HH, HT, TH, TT. At least one head: 3 of 4.", ["Tree: 1 mark", "Sample space: 1 mark", "⟦3¦4⟧: 1 mark"], "pm_tree"),
  s("Two coins, 10 cards numbered 1 to 10, and a die: find P(at least one head), P(even card) and P(die greater than 4).", "⟦3¦4⟧, ⟦1¦2⟧ and ⟦1¦3⟧.", ["P(head): 1 mark", "P(card): 1 mark", "P(die): 1 mark"]),
  s("A bag has 3 red, 2 blue and 1 green ball. Find P(red), P(not red) and check that they add to 1.", "⟦1¦2⟧, ⟦1¦2⟧ and the sum is 1.", ["P(red): 1 mark", "P(not red): 1 mark", "Sum: 1 mark"]),
  s("1000 tyres: less than 4000 km 20, 4001 to 9000 210, 9001 to 14000 325, more 445. Find the three probabilities: under 4000, between 4000 and 14000, over 14000.", "0.02, 0.535 and 0.445.", ["0.02: 1 mark", "0.535: 1 mark", "0.445: 1 mark"]),
  s("A spinner numbered 1 to 8: find P(8), P(greater than 2) and P(less than 9).", "⟦1¦8⟧, ⟦3¦4⟧ and 1.", ["P(8): 1 mark", "P(greater than 2): 1 mark", "1: 1 mark"], "pm_spinner"),
  s("4 red and 5 blue balls are drawn one after another without replacement. Find P(red then blue) and P(two blue).", "⟦4¦9⟧ × ⟦5¦8⟧ = ⟦5¦18⟧ and ⟦5¦9⟧ × ⟦4¦8⟧ = ⟦5¦18⟧.", ["Tree probabilities: 1 mark", "First: 1 mark", "Second: 1 mark"], "pm_without"),
  s("Two dice: find P(the sum is a prime number greater than 5).", "Sum 7 has 6 ways and sum 11 has 2 ways, so ⟦8¦36⟧ = ⟦2¦9⟧.", ["Primes 7 and 11: 1 mark", "8 ways: 1 mark", "⟦2¦9⟧: 1 mark"], "pm_dice"),
  s("4 red, 3 green and 2 blue balls; two are drawn without replacement. Find P(different colours).", "Same colour: (12 + 6 + 2) ÷ 72 = ⟦5¦18⟧; different = ⟦13¦18⟧.", ["Same colour: 1 mark", "Complement: 1 mark", "⟦13¦18⟧: 1 mark"]),
  s("Three coins: find P(first is heads and exactly two heads).", "Sample space has 8 outcomes; HHT and HTH are favourable: ⟦1¦4⟧.", ["8 outcomes: 1 mark", "Favourable: 1 mark", "⟦1¦4⟧: 1 mark"]),
  s("A 4-digit number is formed with 1, 2, 3, 4 without repetition. Find P(it is even).", "24 numbers; even if the last digit is 2 or 4: 12; probability ⟦1¦2⟧.", ["24: 1 mark", "12: 1 mark", "⟦1¦2⟧: 1 mark"]),
  s("A student guesses 3 questions with 4 options each. Find P(exactly 2 correct).", "3 ways to choose the wrong one, each ⟦1¦4⟧ × ⟦1¦4⟧ × ⟦3¦4⟧: total ⟦9¦64⟧.", ["One way: 1 mark", "3 ways: 1 mark", "⟦9¦64⟧: 1 mark"]),
  s("Balls 1 to 4, two drawn. Give the sample space sizes with and without replacement and explain the difference.", "16 with replacement and 12 without, because the same number cannot repeat.", ["16: 1 mark", "12: 1 mark", "Reason: 1 mark"]),
  s("A number is chosen from 1 to 50. Find P(multiple of 3 or 5).", "16 multiples of 3, 10 of 5 and 3 of 15: 16 + 10 − 3 = 23, so ⟦23¦50⟧.", ["Counts: 1 mark", "Overlap: 1 mark", "⟦23¦50⟧: 1 mark"]),
  s("A die is rolled twice. Find P(the second number is greater than the first).", "36 outcomes, 6 equal; the other 30 split equally: 15, so ⟦5¦12⟧.", ["6 equal: 1 mark", "15: 1 mark", "⟦5¦12⟧: 1 mark"]),
];
