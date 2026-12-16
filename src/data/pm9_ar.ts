import type { AssertionReasonQuestion } from "../types-custom";

// Class IX Maths, The Mathematics of Maybe: 20 assertion-reason questions for the separate Assertion section (different from the 25
// inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true
// and R false, D = A false and R true. A fraction is written ⟦top¦bottom⟧.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const PM9_ASSERTIONS: AssertionReasonQuestion[] = [
  q("Probability is a measurement.", "Length and area are also measurements.", "B", "Both are true; the second does not explain the first."),
  q("A probability can be −0.5.", "A probability lies from 0 to 1.", "D", "A is false. R is true."),
  q("Getting 7 on an ordinary die has probability 0.", "The faces of the die are numbered 1 to 6.", "A", "7 is not on the die."),
  q("The outcome of one coin toss cannot be predicted.", "Heads and tails are both possible and the toss is random.", "A", "R explains A."),
  q("The sample space of a die is {1, 2, 3, 4, 5, 6}.", "A sample space may list an outcome twice.", "C", "A is true. R is false."),
  q("The probability of an odd number on a die is ⟦1¦3⟧.", "A die has three odd numbers among six faces.", "D", "A is false: it is ⟦1¦2⟧. R is true."),
  q("For a die, P(a number less than 7) is 0.", "Every face shows a number less than 7.", "D", "A is false: it is 1, a certain event. R is true."),
  q("The event 'a yellow fruit' from {Apple, Banana, Orange} is {Banana}.", "An event is a subset of the sample space.", "B", "Both are true; R does not say why the fruit is yellow."),
  q("20 of 50 students like mango, so P(mango) is 0.4.", "This is a relative frequency from collected data.", "A", "20 ÷ 50."),
  q("From a sample of 30 sweets with 7 yellow, a bag of 600 is estimated to hold 70 yellow sweets.", "An estimate scales the sample probability to the population.", "D", "A is false: it is 140. R is true."),
  q("Snakes and Ladders comes from an old Indian dice game.", "A fair die has six equally likely faces.", "B", "Both true but unrelated."),
  q("After many heads, a tail becomes more likely.", "A coin has no memory.", "D", "A is false. R is true."),
  q("The experimental probability from 12 rolls may differ from ⟦1¦6⟧.", "Twelve trials are too few to settle.", "A", "Law of Large Numbers."),
  q("A paper cup lands on its bottom, top or side with probability ⟦1¦3⟧ each.", "These outcomes need not be equally likely.", "D", "A is false. R is true."),
  q("Two coins tossed have 4 outcomes.", "A tree diagram shows the 4 paths.", "A", "R shows the count."),
  q("The probability of the same pen colour twice is ⟦29¦81⟧ with replacement.", "The colours have equal numbers of pens.", "C", "A is true: (9 + 16 + 4) ÷ 81. R is false: 3, 4 and 2."),
  q("Drawing two blue balls from 4 red and 5 blue without replacement has probability ⟦5¦18⟧.", "The second draw is from 8 balls.", "A", "⟦5¦9⟧ × ⟦4¦8⟧."),
  q("The sample space for the number of heads in three coins is {1, 2, 3}.", "Every possible count must be listed once.", "D", "A is false: 0 is missing. R is true."),
  q("P(not E) = 1 − P(E).", "E and 'not E' together make the whole sample space.", "A", "R explains A."),
  q("In two dice, sum 7 has probability ⟦1¦6⟧.", "There are 11 possible sums, so each has probability ⟦1¦11⟧.", "C", "A is true. R is false: the sums are not equally likely."),
];
