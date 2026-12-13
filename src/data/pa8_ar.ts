import type { AssertionReasonQuestion } from "../types-custom";

// Class VIII Maths, Proportional Reasoning-1: 20 assertion-reason questions for the separate Assertion section (different from
// the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A,
// C = A true and R false, D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const PA8_ASSERTIONS: AssertionReasonQuestion[] = [
  q("Image C (30 mm by 20 mm) looks similar to image A (60 mm by 40 mm).", "Both the width and the height of C are ⟦1¦2⟧ of those of A.", "A", "The same factor ⟦1¦2⟧ keeps the shape."),
  q("The ratio 3 : 2 is the simplest form of 60 : 40.", "The HCF of 60 and 40 is 20.", "A", "Dividing both terms by 20 gives 3 : 2."),
  q("Image E (60 mm by 60 mm) is not similar to image A (60 mm by 40 mm).", "The ratios 1 : 1 and 3 : 2 are different.", "A", "Different simplest forms mean no proportion."),
  q("The ratio 60 : 40 is the same as 40 : 60.", "A ratio a : b means a units for every b units.", "D", "A is false: order matters. R is true."),
  q("6 : 10 :: 18 : 30.", "6 × 3 = 18 and 10 × 3 = 30.", "A", "Both terms are multiplied by the same factor 3."),
  q("The ratio 12 : 39 is proportional to 3 : 30.", "Adding the same number to both terms of a ratio changes the ratio.", "D", "A is false (4 : 13 against 1 : 10). R is true."),
  q("Neelima's age to her mother's age is 3 : 30 now and 12 : 39 after 9 years.", "Adding the same number to both terms changes the ratio.", "A", "1 : 10 changes to 4 : 13."),
  q("A coffee with 20 mL decoction in 50 mL is stronger than the regular one with 15 mL decoction in 50 mL.", "The decoction share ⟦2¦5⟧ is more than ⟦3¦10⟧.", "A", "More decoction in the same total means stronger."),
  q("The mixtures 24 : 56 and 15 : 35 taste equally strong.", "Regular coffee uses 15 mL of decoction.", "B", "Both are true, but the reason is that both ratios reduce to 3 : 7."),
  q("In a : b :: c : d, ad = bc.", "The product of the extremes equals the product of the means.", "A", "That is cross multiplication."),
  q("In 150 : 90 :: 4 : x, x is found by 150 × x = 4 × 90.", "Both time terms must be in the same unit.", "D", "A is false: 150 is in minutes and 4 in hours. R is true."),
  q("A car at 90 km in 150 minutes covers 144 km in 4 hours.", "4 hours = 240 minutes and 90 × 240 divided by 150 = 144.", "A", "Same units are used."),
  q("At double the speed, the time for a fixed distance is halved.", "The Rule of Three works for speed and time.", "C", "A is true. R is false: speed and time move in opposite directions."),
  q("The Rule of Three can be used for pens and their price.", "Both increase together by the same factor.", "A", "More pens, more cost, in proportion."),
  q("42 counters shared in the ratio 4 : 3 give 24 and 18.", "42 is a multiple of 7.", "B", "Both are true, but the reason is that there are 7 groups of 6, so 4 × 6 = 24 and 3 × 6 = 18."),
  q("The ratio of ₹75,000 to ₹25,000 is 3 : 1.", "The HCF of 75000 and 25000 is 25000.", "A", "Dividing both by 25000."),
  q("A 40 kg mixture of sand and cement in the ratio 3 : 1 has 30 kg of sand.", "The cement is 10 kg.", "B", "Both are true, but the reason is that sand is ⟦3¦4⟧ of the mixture and ⟦3¦4⟧ × 40 = 30."),
  q("To change the ratio from 3 : 1 to 5 : 2 with 30 kg of sand, 2 kg of cement is added.", "The new cement is 12 kg and there was 10 kg.", "A", "12 − 10 = 2."),
  q("The price of 1 mL of shampoo is the same for every bottle size.", "Prices include packing, transport and the seller's plans.", "D", "A is false (₹0.33, ₹0.86, ₹0.81, ₹0.54). R is true."),
  q("Mumbai (20 million in 550 sq. km) is more crowded than Delhi (30 million in 1,484 sq. km).", "Mumbai has more people than Delhi.", "C", "A is true (about 36,364 against 20,216 per sq. km). R is false: Delhi has more people."),
];
