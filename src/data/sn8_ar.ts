import type { AssertionReasonQuestion } from "../types-custom";

// Class VIII Maths, A Story of Numbers: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside the
// multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true and R false,
// D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const SN8_ASSERTIONS: AssertionReasonQuestion[] = [
  q("Using sticks gives a number system that never ends.", "We can always add one more stick.", "A", "There is no last stick, so the sequence has no end."),
  q("A number system must have a fixed order.", "A collection is counted by matching its objects one to one with the sequence, in order.", "A", "Without a fixed order the matching would not give a number."),
  q("The digits 0 to 9 began in India about 2000 years ago.", "Aryabhata is the author of the Bakhshali manuscript.", "C", "A is true. R is false: the Bakhshali manuscript is from about the 3rd century CE, and Aryabhata lived about 499 CE."),
  q("Al-Khwārizmī helped to make the Indian numerals known in the Arab world.", "The word algorithm is named after Al-Khwārizmī.", "B", "Both are true, but the name of the word algorithm does not explain how he helped to spread the numerals."),
  q("The Egyptian number system is a base-10 system.", "Each Egyptian landmark number is 10 times the one before it.", "A", "That is exactly what a base-10 system means."),
  q("A symbol is repeated at most 9 times in an Egyptian numeral.", "Ten copies of a symbol make one copy of the next landmark number.", "A", "So ten copies are never left standing."),
  q("The Roman system needs new symbols for very large numbers.", "Its landmark numbers I, V, X, L, C, D and M stop at 1000.", "A", "Beyond a few thousand, more and more new symbols or very long rows of M are needed."),
  q("The Gumulgal had no separate name for 7.", "They called every number greater than 6 ras.", "A", "Every number above 6 had the same name, ras."),
  q("Counting only in groups of 5 is clumsy for big numbers.", "1345 would need 269 copies of the symbol for 5.", "A", "1345 ÷ 5 = 269, which is a very long row."),
  q("Adding Roman numerals needs a different regrouping for each symbol.", "5 Is make a V, but 2 Vs make an X.", "A", "The next landmark number is not always the same multiple, so the rule changes with the symbol."),
  q("In the base-5 system of the chapter, the number 0 cannot be written.", "No symbol was given for zero in that system.", "A", "With no symbol, nothing can stand for 0."),
  q("In any base-n system, n^{2} × n^{3} is a landmark number.", "n^{2} × n^{3} = n^{5}.", "A", "n^{5} is a power of n, so it is a landmark number."),
  q("An abacus counter placed above a line counts as 5 of that line.", "A counter on the line counts as 10 of that line.", "C", "A is true. R is false: a counter on the line counts as 1 of that line."),
  q("The Mesopotamian system is a place value system.", "The position of a group decides which power of 60 it stands for.", "A", "That is the meaning of place value."),
  q("In the Mesopotamian system, 1, 60 and 3600 could look the same.", "A blank place was not always clearly shown.", "A", "Without a clear blank, a single wedge could mean any of the three."),
  q("The Mayan system used a shell as a symbol for zero.", "The Mayan system was made independently of Asia.", "B", "Both are true, but being independent does not explain why a shell was chosen."),
  q("Chinese rod numerals form a base-10 place value system.", "Zong rods are used for tens and heng rods for units.", "C", "A is true. R is false: zong rods are used for units, hundreds and so on, and heng rods for tens, thousands and so on."),
  q("Brahmagupta treated 0 as a number and gave rules for using it.", "He wrote the Brāhmasphuṭasiddhānta in 628 CE.", "B", "Both are true. The year of the book does not explain why he could treat 0 as a number."),
  q("The base-2 numeral of a whole number tells which weights of 1, 2, 4, 8, … kg balance it.", "Every whole number is a sum of different powers of 2.", "A", "Each digit 1 in the numeral is one weight to use."),
  q("The Hindu number system has the same ambiguity problem as the Mesopotamian system.", "In the Hindu system each place holds a single digit, and 0 shows an empty place.", "D", "A is false: with one digit per place and a 0 for an empty place, a numeral can be read in only one way. R is true."),
];
