import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./pmNotesA";

// Class IX Maths, The Mathematics of Maybe.
// Topics 7 to 12: end-of-topic exercises, important facts, practice examples, Competition Corner and mind map. Taken from the
// teacher's notes.

export const PM_B: CTopic[] = [
  {
    id: "pm7", category: "End exercises", title: "End-of-Topic Exercises, Part 1", heading: "Point-wise Answers to Questions 15 to 23",
    sub: "Fill in the blanks, equally likely outcomes, cards, candies, tyres, letters and a spinner.",
    blocks: [
      { t: "ul", items: ["**Q15.** (i) Impossible event: 0. (ii) Set of all outcomes: sample space. (iii) Certain event: 1. (iv) Heads on a fair coin: [1|2].", "**Q16.** 15 of 50 students like football: the number 15 is the frequency and the relative frequency is [15|50] = 0.3.", "**Q17.** Equally likely? (i) A car starts or not: no, a working car usually starts. (ii) Fair coin: yes. (iii) Fair die: yes. (iv) 3 red and 7 blue marbles: no, P(red) = 0.3 and P(blue) = 0.7. (v) Boy or girl: nearly but not exactly; birth data show slightly more boys.", "**Q18.** (i) Two coins, at least one head: [3|4]. (ii) Cards 1 to 10, an even card: [5|10] = [1|2]. (iii) Die greater than 4: {5, 6}, [2|6] = [1|3]. (iv) Not red from 3 red, 2 blue, 1 green: [3|6] = [1|2]. (v) Three coins, exactly two heads {HHT, HTH, THH}: [3|8].", "**Q19.** 3 candies (strawberry, lemon, mint): P(strawberry) = [1|3].", "**Q20.** 2 shirts and 3 pants give 2 × 3 = 6 outfits (table below)."] },
      { t: "table", head: ["Shirt", "Jeans", "Khakis", "Shorts"], rows: [["Red", "Red, Jeans", "Red, Khakis", "Red, Shorts"], ["Blue", "Blue, Jeans", "Blue, Khakis", "Blue, Shorts"]] },
      { t: "ul", items: ["**Q21.** 1000 tyres: under 4000 km 20, 4001 to 9000 km 210, 9001 to 14000 km 325, over 14000 km 445. (i) [20|1000] = 0.02. (ii) [535|1000] = 0.535. (iii) [445|1000] = 0.445.", "**Q22.** Cards spell PEACE. (i) P(P, E or C) = [4|5] (P, E, E, C). (ii) P(not E) = [3|5] (P, A, C).", "**Q23.** A spinner with 8 equally likely numbers: (i) 8: [1|8]. (ii) Odd: [4|8] = [1|2]. (iii) Greater than 2: [6|8] = [3|4]. (iv) Less than 9: 1 (certain). (v) A multiple of 3, {3, 6}: [2|8] = [1|4]."] },
      { t: "dia", id: "pm_spinner" },
    ],
  },
  {
    id: "pm8", category: "End exercises", title: "End-of-Topic Exercises, Part 2", heading: "Point-wise Answers to Questions 24 to 30",
    sub: "Drawing without replacement, dice, balls, numbers, guessing and a point in a circle.",
    blocks: [
      { t: "dia", id: "pm_without" },
      { t: "ul", items: ["**Q24.** 4 red and 5 blue balls; one is drawn and kept aside, then another. (i) Red then blue: [4|9] × [5|8] = [5|18]. (ii) Two blue: [5|9] × [4|8] = [5|18].", "**Q25.** Two dice. Probability 0: 'the sum is 13'. Probability 1: 'the sum is between 2 and 12'."] },
      { t: "ul", items: ["**Q26(i).** Two dice, sum a prime greater than 5: sum 7 (6 ways) or 11 (2 ways): [8|36] = [2|9].", "**Q26(ii).** 4 red, 3 green, 2 blue, two balls without replacement: same colour [20|72] = [5|18], so different colours = [13|18].", "**Q26(iii).** Three coins, first is heads and exactly two heads: {HHT, HTH}, [2|8] = [1|4].", "**Q26(iv).** A 4-digit number from 1, 2, 3, 4 without repetition is even: 24 numbers, last digit 2 or 4 gives 12, so [12|24] = [1|2].", "**Q26(v).** Guessing 3 questions with 4 options, exactly 2 right: 3 ways to choose the wrong one: 3 × [1|4] × [1|4] × [3|4] = [9|64].", "**Q27.** Balls 1 to 4, two drawn. (i) With replacement: all pairs from (1, 1) to (4, 4). (ii) Without: only pairs with different numbers. (iii) Sizes 16 and 12.", "**Q28.** A coin and a card numbered 1 to 6: {H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6}, 12 elements.", "**Q29.** Three coins, the number of heads recorded: {0, 1, 2, 3} is the sample space. {1, 2, 3} misses 0, {0, 1, 2} misses 3 and {0, 1, 2, 3, 4} includes 4, which cannot happen.", "**Q30.** A die dropped at random on a 3 m × 2 m rectangle with a circle of diameter 1 m: P = [area of circle|area of rectangle] = [π|4] ÷ 6 = [π|24] ≈ 0.131."] },
      { t: "dia", id: "pm_target" },
    ],
  },
  {
    id: "pm9", category: "Facts", title: "Important Facts", heading: "What to Remember",
    sub: "Limits, complement, sample spaces, trees and independence.",
    blocks: [
      { t: "ul", items: ["0 ≤ P(E) ≤ 1 for every event E.", "P(not E) = 1 − P(E).", "The probabilities of all outcomes of a sample space add up to 1.", "Equally likely outcomes need a fair, symmetrical situation.", "Past results do not change the probability of the next independent trial.", "For two steps, multiply the probabilities along a branch of the tree.", "Without replacement, the second probabilities change.", "A sample space must list every outcome once and nothing impossible."] },
      { t: "dia", id: "pm_dice" },
    ],
  },
  {
    id: "pm10", category: "Practice", title: "Practice Examples", heading: "Six Types of Questions",
    sub: "Single objects, experiments, estimates, two dice, complements and trees.",
    blocks: [
      { t: "h", s: "Type 1: Single coin, die or card" },
      { t: "p", s: "**Method:** count the favourable outcomes and divide by all possible outcomes." },
      exm(7, "Find the probability of a prime number on a die.", ["Primes {2, 3, 5}", "P = [3|6]"], "[1|2]"),
      { t: "h", s: "Type 2: Experimental probability" },
      { t: "p", s: "**Method:** [times the event happened|total trials]." },
      exm(8, "A coin tossed 80 times gives 36 tails. Find P(heads).", ["Heads = 80 − 36 = 44", "P = [44|80]"], "0.55"),
      { t: "h", s: "Type 3: Estimating from a sample" },
      { t: "p", s: "**Method:** probability from the sample × size of the population." },
      exm(9, "In a sample of 50 bulbs, 2 are faulty. Estimate the faulty bulbs in 2000.", ["Estimate = [2|50] × 2000"], "80 bulbs"),
      { t: "h", s: "Type 4: Two coins or two dice" },
      { t: "p", s: "**Method:** list the full sample space (4 for two coins, 36 for two dice) and count." },
      exm(10, "Two dice are rolled. Find P(doublet).", ["Doublets (1, 1) to (6, 6): 6", "P = [6|36]"], "[1|6]"),
      { t: "h", s: "Type 5: Complement" },
      { t: "p", s: "**Method:** P(not E) = 1 − P(E)." },
      exm(11, "P(rain) = 0.35. Find P(no rain).", ["1 − 0.35"], "0.65"),
      { t: "h", s: "Type 6: Tree diagrams" },
      { t: "p", s: "**Method:** multiply along a path, then add the paths that give the event." },
      exm(12, "Two cards are drawn with replacement from 3 red and 2 black. Find P(one of each colour).", ["RB: [3|5] × [2|5] = [6|25]", "BR: [2|5] × [3|5] = [6|25]", "Total = [6|25] + [6|25]"], "[12|25]"),
    ],
  },
  {
    id: "pm11", category: "Competition Corner", title: "Competition Corner", heading: "Exam-Style Problems With Quick Results",
    sub: "At least one, cards, dice sums, unknown balls, overlaps and symmetry.",
    blocks: [
      { t: "key", title: "Useful results", s: "1) n coins give 2^{n} outcomes; two dice give 36 outcomes. 2) P(at least one) = 1 − P(none). 3) A standard deck has 52 cards: 4 suits of 13, 26 red, 12 face cards. 4) Among sums of two dice, 7 is the most likely (6 ways)." },
      { t: "dia", id: "pm_deck" },
      exm(13, "Three coins are tossed. Find P(at least one head).", ["Given: 8 outcomes", "Idea: complement of TTT", "1 − [1|8]", "Check: 7 of the 8 outcomes have a head"], "[7|8]"),
      exm(14, "A card is drawn from a deck of 52. Find P(a king or a heart).", ["Given: 4 kings, 13 hearts", "Idea: do not count the king of hearts twice", "4 + 13 − 1 = 16, so P = [16|52]", "Check: 13 hearts + 3 other kings = 16"], "[4|13]"),
      exm(15, "Two dice are thrown. Find P(sum = 7).", ["Given: 36 outcomes", "Idea: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)", "P = [6|36]", "Check: 7 has the most ways of all sums"], "[1|6]"),
      exm(16, "A bag has x red and 6 blue balls and P(red) = [1|3]. Find x.", ["Given: [x|x + 6] = [1|3]", "Idea: cross multiply, 3x = x + 6", "x = 3", "Check: [3|9] = [1|3]"], "3"),
      exm(17, "A number is chosen from 1 to 50. Find P(it is a multiple of 3 or 5).", ["Given: 16 multiples of 3, 10 of 5 and 3 of 15", "Idea: add and remove the overlap", "16 + 10 − 3 = 23", "Check: the overlap is counted once"], "[23|50]"),
      exm(18, "A die is rolled twice. Find P(the second number is greater than the first).", ["Given: 36 outcomes, 6 equal pairs", "Idea: by symmetry the other 30 split equally: 15", "P = [15|36]", "Check: 1 + 2 + 3 + 4 + 5 = 15"], "[5|12]"),
    ],
  },
  {
    id: "pm12", category: "Mind map", title: "Mind Map", heading: "Probability at a Glance",
    sub: "How chance, sample spaces, trees and the rules connect.",
    blocks: [{ t: "mindmap" }],
  },
];
