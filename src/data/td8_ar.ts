import type { AssertionReasonQuestion } from "../types-custom";
import { u } from "./td8Util";

// Class VIII Maths, Tales by Dots and Lines: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside
// the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true and R false,
// D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion: u(assertion), reason: u(reason), correctOption, explanation: u(explanation) };
};

export const TD8_ASSERTIONS: AssertionReasonQuestion[] = [
  q("The mean of 8 and 9 is 8.5.", "The mean of two numbers is halfway between them.", "A", "(8 + 9) ÷ 2 = 8.5"),
  q("The median of 2, 9 and 4 is 9.", "The median is the middle value of the data arranged in order.", "D", "A is false: in order 2, 4, 9 the median is 4. R is true."),
  q("The mean of some data must be one of its values.", "The mean is found by dividing the sum by the number of values.", "D", "A is false: the mean of 3 and 4 is 3.5. R is true."),
  q("The mean is always the midpoint of the smallest and the largest values.", "The mean balances the distances on its two sides.", "D", "A is false: 10, 10, 11, 17 has mean 12, not 13.5. R is true."),
  q("Removing a value greater than the mean lowers the mean.", "The remaining values then share a smaller amount each.", "A", "A large value took more than its share of the total."),
  q("Adding 10 to every value adds 10 to the mean.", "The dot plot slides 10 places to the right as a whole.", "A", "The balancing point slides with the dots."),
  q("Dividing every value by 2 divides the mean by 2.", "The mean of 4 and 8 is 6.", "B", "Both are true, but one example of a mean does not explain the rule."),
  q("Including a value below the median can leave the median unchanged.", "Several values near the middle may be equal.", "A", "With repeated middle values the middle stays the same."),
  q("The median is not much affected by one very large value.", "The median depends on the position of values, not on their size.", "A", "A very large value only counts as one more value above the middle."),
  q("The mean of a frequency table is the mean of its different values.", "Each value occurs as often as its frequency.", "D", "A is false: the frequencies must be used. R is true."),
  q("The median family size of 36 students is found from the 18th and 19th values.", "36 is an even number of values.", "A", "For an even count the two middle values are averaged."),
  q("In a spreadsheet, E5 means column E and row 5.", "Rows are numbered and columns are lettered.", "A", "That is how every cell is named."),
  q("=AVERAGE(B2:B23) adds the marks of 22 students and does nothing else.", "AVERAGE finds the mean of the values in the range.", "D", "A is false: it also divides by the number of values. R is true."),
  q("A line graph can show the temperatures of two states together.", "Lines of different colours and markers can be drawn on the same axes.", "A", "This allows easy comparison."),
  q("The worldwide number of objects launched rose in every year from 2012 to 2024.", "The world line lies above the lines of the three countries shown.", "D", "A is false: it fell in some years. R is true."),
  q("West coast cities in the graphs get their heavy rain in June to August.", "The south-west monsoon reaches the west coast in those months.", "A", "The monsoon explains the peaks."),
  q("The zoomed sleep graph makes the changes look larger.", "Its vertical axis starts at 7 hours instead of 0.", "A", "A shorter scale stretches the differences."),
  q("For 20, 30 and 40 the mean equals the median.", "The mean and the median of any data are always equal.", "C", "A is true (both 30), but R is false."),
  q("The median of 16 values 8, 10, ..., 92 stays 41 when any one more value is included.", "The 8th and 9th values are both 41.", "A", "The new 9th value is still 41."),
  q("A group's mean weight stays the same if one member loses 2 kg and two others gain 1 kg each.", "The median weight must also stay the same.", "C", "A is true because the total is unchanged; R is false, the median may change."),
];
