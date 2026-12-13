import type { AssertionReasonQuestion } from "../types-custom";

// Class VIII Maths, Proportional Reasoning-2: 20 assertion-reason questions for the separate Assertion section (different from
// the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A,
// C = A true and R false, D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const PB8_ASSERTIONS: AssertionReasonQuestion[] = [
  q("6 : 3 and 4 : 2 are proportional ratios.", "The cross products 6 × 2 and 3 × 4 are equal.", "A", "Both are 12, which is the test for proportion."),
  q("The ratios 5 : 7 and 10 : 15 are proportional.", "Proportional ratios have equal cross products.", "D", "A is false: 5 × 15 = 75 but 7 × 10 = 70. R is true."),
  q("On a map with RF 1 : 60,00,000, 1 cm stands for 60 km.", "The RF is usually written in the lower right corner of a map.", "B", "Both are true, but the position of the RF does not explain the 60 km."),
  q("The RF of a map gives the road distance between two places.", "An RF is the ratio of a map length to the ground length.", "D", "A is false: it gives the straight-line distance. R is true."),
  q("Two maps of different scales give about the same geographical distance between two cities.", "The map distance changes by the same factor by which the scale changes.", "A", "4.8 cm at 60 km per cm and 9.7 cm at 30 km per cm both give about 290 km."),
  q("A room 8 m by 6 m is drawn as 16 cm by 12 cm at the scale 1 : 50.", "All lengths are divided by the same number 50.", "A", "800 divided by 50 = 16 and 600 divided by 50 = 12."),
  q("The ratio 8 : 4 : 2 : 1 can be written as 4 : 2 : 1 : 0.5 for half the quantity.", "Every term of a many-term ratio is multiplied by the same factor.", "A", "The factor is ⟦1¦2⟧."),
  q("In the ratio red : blue : white = 2 : 3 : 5 with 10 litres of white, the total paint is 20 litres.", "The blue paint is 6 litres.", "B", "Both are true; the blue amount is only a part of the total, not the reason for it."),
  q("To divide 12 in the ratio 2 : 1 we make 3 equal groups.", "The groups are the sum of the terms 2 + 1.", "A", "Each group has 4, so the parts are 8 and 4."),
  q("The angles of a triangle in the ratio 1 : 3 : 5 are 20°, 60° and 100°.", "The angles of a triangle add up to 360°.", "C", "A is true. R is false: they add up to 180°."),
  q("A triangle with sides 4 cm, 8 cm and 14 cm cannot be drawn.", "The sum of any two sides of a triangle must be greater than the third.", "A", "4 + 8 = 12 is less than 14."),
  q("The angle of the 'grade A' slice for 12 students out of 40 is 108°.", "The angle of a slice is ⟦quantity¦total⟧ × 360°.", "A", "⟦12¦40⟧ × 360° = 108°."),
  q("In a pie chart, 25% of the whole corresponds to 90°.", "A pie chart has 100 degrees in total.", "C", "A is true. R is false: a pie chart has 360°."),
  q("If the speed doubles, the time for a fixed distance halves.", "A cyclist is faster than a walker.", "B", "Both are true, but the second is not the reason for the first."),
  q("Pencils bought and their cost at a fixed price are in inverse proportion.", "The cost of pencils at a fixed price grows with their number.", "D", "A is false: they are in direct proportion. R is true."),
  q("20 workers take 4 days. 10 workers take 8 days.", "In an inverse proportion the product of the first pair equals the product of the second pair.", "A", "20 × 4 = 10 × 8."),
  q("Ram takes 1 hour and Shyam 1.5 hours; together they take 36 minutes.", "Together they do ⟦5¦3⟧ units of work in one hour.", "A", "1 unit takes ⟦3¦5⟧ hour = 36 minutes."),
  q("A tap filling a tank in 4 hours and a drain emptying it in 6 hours fill the tank in 12 hours together.", "The rates of a tap and a drain are added.", "C", "A is true (⟦1¦4⟧ − ⟦1¦6⟧ = ⟦1¦12⟧). R is false: the draining rate is subtracted."),
  q("A speed increase of 25% makes the time for a fixed distance fall by 20%.", "The new time is ⟦4¦5⟧ of the old time.", "A", "1 − ⟦4¦5⟧ = ⟦1¦5⟧, which is 20%."),
  q("10 men working 6 hours a day take 18 days. 15 men working 8 hours a day take 9 days.", "Men × hours × days stays the same for the same work.", "A", "10 × 6 × 18 = 15 × 8 × 9."),
];
