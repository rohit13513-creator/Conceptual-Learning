import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";
import { sr, rt, fr, rd, fourth, gcd } from "./ratioUtil";

// Class VIII Maths, Proportional Reasoning-1: 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// Numbers in the answers are worked out by the helpers in ratioUtil.ts.

const n = (x: number) => String(x);

const M: QuizQuestion[] = [
  // ───────── similar images, factor of change ─────────
  mc("Figures that look alike in shape although their sizes are different are called", "similar figures", ["congruent figures", "equal figures", "symmetric figures"], "Similar figures keep the same shape; only the size changes."),
  mc("The factor of change is the number by which a quantity is", "multiplied to get the new quantity", ["added to get the new quantity", "subtracted to get the new quantity", "squared to get the new quantity"], "A factor works through multiplication."),
  mc("The width of image C is 30 mm and that of image A is 60 mm. The factor of change of the width is", fr(30, 60), ["2", "30", "⟦1¦3⟧"], "30 = ⟦1¦2⟧ × 60.", "pa_factor"),
  mc("Two images look similar when their width and height change by", "the same factor", ["the same difference", "different factors", "the same number added"], "Multiplying both by the same factor keeps the shape.", "pa_factor"),
  mc("Image B is 20 mm less than image A in both width and height. B looks", "distorted", ["exactly similar to A", "twice as big", "the same as A"], "The factors are not the same, so the shape changes.", "pa_factor"),
  mc("Image A is 60 mm by 40 mm and image D is 90 mm by 60 mm. The factor of change of the width is", fr(90, 60), ["⟦2¦3⟧", "30", "2"], "90 divided by 60 is ⟦3¦2⟧.", "pa_images"),
  mc("A square image of 60 mm by 60 mm has width to height ratio", "1 : 1", ["3 : 2", "2 : 1", "60 : 1"], "The two sides are equal.", "pa_images"),
  // ───────── ratios and simplest form ─────────
  mc("A ratio compares two quantities by", "division", ["addition", "subtraction", "squaring"], "A ratio a : b is a comparison by division."),
  mc("The ratio 7 : 4 and the ratio 4 : 7 are", "different, because the order matters", ["the same", "equal when simplified", "both equal to 1 : 1"], "Order matters in a ratio."),
  mc("The ratio of width to height of image A is 60 : 40. This means that for every 60 mm of width there are", "40 mm of height", ["60 mm of height", "100 mm of height", "20 mm of height"], "In a : b, for every a units of the first there are b units of the second.", "pa_ratio"),
  mc("The simplest form of 45 : 60 is", sr(45, 60), ["9 : 12", "5 : 6", "15 : 20"], "HCF is 15; 45 divided by 15 = 3 and 60 divided by 15 = 4."),
  mc("The simplest form of 90 : 60 is", sr(90, 60), ["9 : 6", "30 : 20", "1 : 2"], "HCF is 30.", "pa_simplest"),
  mc("The simplest form of 50 paise : ₹2 is", sr(50, 200), ["25 : 1", "1 : 2", "50 : 2"], "₹2 = 200 paise, so 50 : 200 = 1 : 4."),
  mc("The ratio of 250 g to 1 kg in simplest form is", sr(250, 1000), ["250 : 1", "1 : 40", "25 : 1"], "1 kg = 1000 g, so 250 : 1000 = 1 : 4."),
  mc("Two ratios are in proportion when", "they are the same in their simplest forms", ["their first terms are equal", "their sum is the same", "their difference is the same"], "That is the definition of proportion."),
  mc("a : b :: c : d is read as", "a is to b as c is to d", ["a plus b equals c plus d", "a times b is c times d", "a is to d as b is to c"], "The symbol :: shows two equal ratios."),
  mc("In a : b :: c : d, the extremes are", "a and d", ["a and b", "b and c", "c and d"], "The outer terms are the extremes."),
  mc("In a : b :: c : d, the means are", "b and c", ["a and d", "a and c", "b and d"], "The middle terms are the means."),
  mc("Which is a true statement of proportion?", "4 : 7 :: 12 : 21", ["8 : 3 :: 24 : 6", "7 : 12 :: 12 : 7", "12 : 18 :: 28 : 12"], "12 : 21 = 4 : 7, while the others fail.", "pa_simplest"),
  mc("Are 3 : 4 and 72 : 96 proportional?", "Yes, both are 3 : 4 in simplest form", ["No, 72 is much larger", "No, 96 is not a multiple of 3", "Cannot be said"], "72 : 96 has HCF 24 and reduces to 3 : 4."),
  mc("Nitin used 3 bags for a 60 ft wall and Hari used 2 bags for a 40 ft wall. The ratio of length to bags is", "20 : 1 for both", ["20 : 1 for Nitin only", "3 : 2 for both", "different for each"], "60 : 3 = 20 : 1 and 40 : 2 = 20 : 1.", "pa_missing"),
  // ───────── missing terms ─────────
  mc("In 6 : 10 :: 18 : ?, the factor of change is", n(18 / 6), ["12", "4", "⟦1¦3⟧"], "18 divided by 6 is 3.", "pa_missing"),
  mc("The missing number in 6 : 10 :: 18 : ? is", n(10 * 3), ["28", "18", "60"], "10 × 3 = 30.", "pa_missing"),
  mc("The missing number in 5 : 8 :: ? : 40 is", n(5 * 5), ["32", "45", "8"], "Factor 40 divided by 8 is 5, so 5 × 5 = 25."),
  mc("The missing number in 12 : 18 :: 10 : ? is", n(fourth(12, 18, 10)), ["20", "16", "14"], "12 : 18 = 2 : 3, so 10 : 15."),
  mc("The missing number in 7 : ? :: 21 : 36 is", n(7 * 36 / 21), ["15", "24", "14"], "7 : x with 21 : 36 reduces to 7 : 12, so x = 12."),
  mc("Three ratios proportional to 4 : 9 are", "8 : 18, 12 : 27, 16 : 36", ["8 : 13, 12 : 17, 16 : 21", "5 : 10, 6 : 11, 7 : 12", "4 : 18, 4 : 27, 4 : 36"], "Multiply both terms by 2, 3 and 4."),
  mc("For ratios proportional to 18 : 24, the ratio 27 : ? has second term", n(27 * 24 / 18), ["32", "30", "42"], "18 : 24 = 3 : 4, so 27 : 36."),
  mc("Neelima is 3 years and her mother 30 years. After 9 years the ratio of their ages is", sr(12, 39), ["1 : 10", "3 : 10", "12 : 30"], "Ages 12 and 39 give 4 : 13.", "pa_adding"),
  mc("Adding the same number to both terms of a ratio", "changes the ratio", ["keeps the ratio", "doubles the ratio", "makes it 1 : 1"], "Only multiplying or dividing keeps it.", "pa_adding"),
  // ───────── mixtures ─────────
  mc("Regular coffee has decoction and milk in the ratio 15 : 35. In simplest form this is", sr(15, 35), ["15 : 7", "5 : 7", "1 : 3"], "HCF 5 gives 3 : 7.", "pa_coffee"),
  mc("A 50 mL strong coffee has 20 mL decoction. The decoction is what share of the cup?", fr(20, 50), ["⟦3¦10⟧", "⟦1¦5⟧", "⟦2¦3⟧"], "20 out of 50 is ⟦2¦5⟧.", "pa_coffee"),
  mc("A coffee with decoction : milk = 24 : 56 is", "regular", ["strong", "light", "milk only"], "24 : 56 = 3 : 7, the same as regular.", "pa_coffee9"),
  mc("A coffee with decoction : milk = 300 : 600 is", "strong", ["regular", "light", "none of these"], "The decoction share is ⟦1¦3⟧, more than ⟦3¦10⟧.", "pa_coffee9"),
  mc("A coffee with decoction : milk = 100 : 300 is", "light", ["regular", "strong", "none of these"], "The decoction share is ⟦1¦4⟧, less than ⟦3¦10⟧.", "pa_coffee9"),
  mc("The strength of a mixture depends on", "the share of the main ingredient in the whole", ["the colour of the mixture", "the total volume only", "the price only"], "A bigger share of decoction makes coffee stronger."),
  // ───────── Figure it Out 1 ─────────
  mc("Rectangles with the same ratio of sides have", "the same shape", ["the same size", "the same area", "the same perimeter"], "Similar rectangles may differ in size.", "pa_rectangles"),
  mc("A rectangle of 240 cm by 120 cm has ratio", sr(240, 120), ["240 : 1", "1 : 2", "12 : 24"], "240 : 120 = 2 : 1."),
  mc("In one brick wall block there are 9 grey and 6 red bricks. The ratio of grey to red in simplest form is", sr(9, 6), ["9 : 6", "2 : 3", "1 : 1"], "HCF 3 gives 3 : 2.", "pa_bricks"),
  mc("In one block there are 16 grey and 12 brown bricks. The ratio is", sr(16, 12), ["16 : 12", "3 : 4", "2 : 1"], "HCF 4 gives 4 : 3.", "pa_bricks"),
  mc("A drawing of a person looks realistic when the body parts", "are in the same ratios as the real person", ["are all equal", "are all as long as possible", "are drawn at random"], "Every part is changed by the same factor."),
  // ───────── Rule of Three ─────────
  mc("In the Rule of Three, how many quantities are known and how many are to be found?", "three known, one unknown", ["one known, three unknown", "two known, two unknown", "four known"], "Four quantities are linked; the fourth is found.", "pa_rule3"),
  mc("In a : b :: c : d, cross multiplication gives", "ad = bc", ["ab = cd", "ac = bd", "a + d = b + c"], "Product of extremes equals product of means.", "pa_cross"),
  mc("In a : b :: c : d, the unknown d equals", "⟦bc¦a⟧", ["⟦ac¦b⟧", "⟦ab¦c⟧", "⟦ad¦bc⟧"], "From ad = bc.", "pa_cross"),
  mc("In Āryabhaṭa's rule, the first known quantity 'a' is called", "pramāṇa", ["phala", "ichchhā", "ichchhāphala"], "Pramāṇa means measure.", "pa_rule3"),
  mc("In Āryabhaṭa's rule, the unknown result is called", "ichchhāphala", ["pramāṇa", "phala", "ichchhā"], "Ichchhāphala means yield.", "pa_rule3"),
  mc("A cook makes 15 kg rice for 120 students. For 80 students the rice needed is", n(15 * 80 / 120), ["12 kg", "8 kg", "22.5 kg"], "Factor ⟦2¦3⟧: 15 × ⟦2¦3⟧ = 10.", "pa_cross"),
  mc("8 pens cost ₹96. The cost of 13 pens is", "₹" + 96 * 13 / 8, ["₹104", "₹144", "₹208"], "96 × 13 divided by 8 = 156."),
  mc("A printer prints 45 pages in 3 minutes. In 20 minutes it prints", n(45 * 20 / 3), ["150", "900", "60"], "45 × 20 divided by 3 = 300."),
  mc("A map scale is 2 cm : 25 km. 7 cm on the map is", rd(25 * 7 / 2) + " km", ["35 km", "175 km", "14 km"], "25 × 7 divided by 2 = 87.5."),
  mc("A car uses 6 litres of petrol for 75 km. For 250 km it needs", n(6 * 250 / 75) + " litres", ["25 litres", "18 litres", "15 litres"], "6 × 250 divided by 75 = 20."),
  mc("A car covers 90 km in 150 minutes. In 4 hours it covers", n(90 * 240 / 150) + " km", ["60 km", "216 km", "360 km"], "4 hours = 240 minutes; 90 × 240 divided by 150 = 144.", "pa_units"),
  mc("In 150 : 90 :: 4 : ? the mistake is", "the units of time differ", ["the numbers are too big", "the ratio is not simplified", "there is no mistake"], "150 is in minutes but 4 is in hours.", "pa_units"),
  mc("200 g of tea costs ₹200 and 1 kg of tea costs ₹800. The ratios weight : price are", "not proportional", ["proportional", "equal to 1 : 1 for both", "equal to 1 : 4 for both"], "1 : 1 and 5 : 4 are different.", "pa_units"),
  mc("The Rule of Three works when both quantities", "increase together by the same factor", ["move in opposite directions", "are in different units", "are not related"], "Or decrease together by the same factor.", "pa_inverse"),
  mc("Which problem cannot be solved by the Rule of Three directly?", "Speed and time for a fixed distance", ["Glasses of lemonade and sugar", "Pens and their cost", "Pages printed and minutes"], "More speed means less time.", "pa_inverse"),
  mc("A journey takes 2 hours at 50 km per hour. At 75 km per hour it takes", "1 hour 20 minutes", ["3 hours", "1 hour 30 minutes", "2 hours 30 minutes"], "Distance 100 km; 100 divided by 75 = ⟦4¦3⟧ hours.", "pa_inverse"),
  mc("The price per mL of a shampoo is about ₹0.86 for the small bottle (180 mL for ₹154) and ₹0.54 for the large bottle (1000 mL for ₹540). So the large bottle is", "cheaper for every mL", ["costlier for every mL", "the same for every mL", "not comparable"], "A lower price per mL means a cheaper bottle; the price is not proportional to the volume.", "pa_shampoo"),
  // ───────── sharing in a ratio ─────────
  mc("12 counters are shared in the ratio 3 : 1. The shares are", "9 and 3", ["6 and 6", "8 and 4", "10 and 2"], "4 groups of 3 counters.", "pa_groups"),
  mc("42 counters are shared in the ratio 4 : 3. The size of each group is", n(42 / 7), ["4", "10", "7"], "4 + 3 = 7 groups; 42 divided by 7 = 6.", "pa_groups"),
  mc("42 counters are shared in the ratio 4 : 3. The shares are", "24 and 18", ["28 and 14", "21 and 21", "30 and 12"], "4 × 6 and 3 × 6.", "pa_groups"),
  mc("To divide x in the ratio m : n, the number of equal groups is", "m + n", ["m × n", "m − n", "x"], "The sum of the terms.", "pa_general"),
  mc("₹4,500 is divided in the ratio 2 : 3. The larger part is", "₹" + 3 * 900, ["₹1,800", "₹2,250", "₹3,000"], "Each group is ₹900."),
  mc("Prashanti invested ₹75,000 and Bhuvan ₹25,000. The ratio of investments is", sr(75000, 25000), ["75 : 25", "1 : 3", "2 : 1"], "HCF 25000 gives 3 : 1."),
  mc("A profit of ₹4,000 is shared in the ratio 3 : 1. The smaller share is", "₹1,000", ["₹3,000", "₹2,000", "₹1,500"], "Each group is ₹1,000."),
  mc("Acid and water are mixed in the ratio 1 : 5. In 240 mL of solution the acid is", n(240 / 6) + " mL", ["48 mL", "60 mL", "200 mL"], "Each group is 40 mL."),
  mc("Blue and yellow paint are mixed in the ratio 3 : 5 to make 40 mL. The yellow paint is", n(5 * 5) + " mL", ["15 mL", "20 mL", "30 mL"], "Each group is 5 mL, so yellow is 5 × 5 = 25.", "pa_general"),
  mc("40 kg of sand and cement are in the ratio 3 : 1. The cement is", "10 kg", ["30 kg", "13 kg", "20 kg"], "⟦1¦4⟧ of 40.", "pa_mixture"),
  // ───────── units and conversion ─────────
  mc("1 acre equals", "43,560 square feet", ["10,000 square metres", "1,000 square feet", "4,356 square feet"], "A standard conversion.", "pa_conv"),
  mc("Fahrenheit and Celsius are not proportional because", "0 °C is 32 °F, not 0 °F", ["they use different words", "water boils at 100 °C", "the scales have no numbers"], "A proportional pair would both be 0 together.", "pa_temp"),
  mc("25 °C is equal to", "77 °F", ["57 °F", "45 °F", "97 °F"], "⟦9¦5⟧ × 25 + 32 = 77.", "pa_temp"),
  mc("212 °F is equal to", "100 °C", ["180 °C", "212 °C", "32 °C"], "⟦5¦9⟧ × (212 − 32) = 100.", "pa_temp"),
  mc("A tap fills 500 mL in 15 seconds. A 10-litre bucket takes", "5 minutes", ["2 minutes", "10 minutes", "50 seconds"], "10,000 mL needs 20 × 15 = 300 seconds.", "pa_units"),
  mc("Which city is more crowded: Delhi (30 million in 1,484 sq. km) or Mumbai (20 million in 550 sq. km)?", "Mumbai", ["Delhi", "both are equal", "cannot be told"], "Mumbai has about 36,364 people per sq. km, Delhi about 20,216.", "pa_crowd"),
  mc("Harmain is 1 year old and her brother 5. When will her age to his be 1 : 2?", "After 3 years", ["After 2 years", "After 4 years", "After 5 years"], "(1 + x) : (5 + x) = 1 : 2 gives x = 3."),
];

const A: QuizQuestion[] = [
  ar("Images with the same width and height ratio look similar.", "Their width and height change by the same factor.", 0, "Same factor means same ratio and same shape."),
  ar("Reducing both width and height by 20 mm keeps the shape of an image.", "The same difference keeps the ratio.", 3, "A and R are false: the same difference changes the ratio."),
  ar("The ratios 60 : 40 and 90 : 60 are proportional.", "Both reduce to 3 : 2.", 0, "Same simplest form."),
  ar("The ratio 7 : 4 is the same as 4 : 7.", "A ratio compares quantities by division.", 3, "A is false: order matters. R is true."),
  ar("In 6 : 10 :: 18 : x, x = 30.", "Both terms are multiplied by the same factor 3.", 0, "10 × 3 = 30."),
  ar("The factor of change must always be a whole number.", "It can be a fraction such as ⟦3¦7⟧.", 3, "A is false and R is true."),
  ar("Adding 9 years to both ages keeps the ratio 1 : 10.", "Adding the same number changes the ratio.", 3, "A is false (the ratio becomes 4 : 13). R is true."),
  ar("A coffee with decoction : milk = 20 : 30 is stronger than one with 15 : 35.", "It has a bigger share of decoction in the same 50 mL.", 0, "20 out of 50 against 15 out of 50."),
  ar("The Rule of Three says ad = bc for a : b :: c : d.", "The product of the extremes equals the product of the means.", 0, "That is cross multiplication."),
  ar("150 : 90 :: 4 : x can be solved directly.", "Terms compared must be in the same unit.", 3, "A is false: 150 minutes and 4 hours differ. R is true."),
  ar("Speed and time for a fixed distance can be solved by the Rule of Three directly.", "When speed increases, time decreases.", 3, "A is false and R is true."),
  ar("The sachet, small bottle and large bottle prices of a shampoo are proportional to volume.", "Prices include packing and transport.", 3, "A is false (₹0.33, ₹0.86, ₹0.54 per mL). R is true."),
  ar("12 counters shared in the ratio 3 : 1 give 9 and 3.", "The number of groups is 3 + 1 = 4.", 0, "Each group has 3 counters."),
  ar("To divide ₹4,500 in the ratio 2 : 3 we make 5 groups.", "The number of groups is the sum of the terms of the ratio.", 0, "2 + 3 = 5, each group ₹900."),
  ar("Celsius and Fahrenheit readings are proportional.", "0 °C equals 32 °F.", 3, "A is false and R is true."),
  ar("1 kg of tea from Himachal at ₹1,000 is more expensive than Meghalaya's at ₹800.", "200 g costs ₹200, so 1 kg costs 5 times ₹200.", 0, "The price of 1 kg is compared at the same weight."),
  ar("Mumbai is more crowded than Delhi.", "Mumbai has more people in every sq. km.", 0, "About 36,364 against 20,216 per sq. km."),
  ar("When the sand is kept the same in a mixture, the new cement is found from the new ratio.", "The part that does not change is the key to the new ratio.", 0, "30 kg sand with 5 : 2 gives 12 kg cement."),
  ar("If a : b :: c : d then ad = bc.", "c = fa and d = fb for the same factor f.", 0, "Both terms are multiplied by f."),
  ar("The ratio 5 : 170 is 1 : 34 in simplest form.", "The HCF of 5 and 170 is 5.", 0, "5 divided by 5 = 1 and 170 divided by 5 = 34."),
  ar("The units of the two terms of a ratio can be different when forming a proportion.", "Cross multiplication works with any units.", 3, "A and R are false."),
  ar("A tractor that ploughs 4 times faster takes ⟦1¦4⟧ of the time.", "More speed means less time for the same work.", 0, "6 hours divided by 4 = 1.5 hours per acre."),
  ar("In a : b :: c : d, a and d are the means.", "The middle terms of a proportion are the means.", 3, "A is false: a and d are the extremes. R is true."),
  ar("Simplest form of a ratio is found by dividing both terms by their HCF.", "The HCF is the largest common factor.", 0, "Then no common factor remains."),
  ar("The ratio of 1 kg to 250 g is 1 : 250.", "Units must be the same before forming a ratio.", 3, "A is false: it is 4 : 1. R is true."),
];

// one assertion-reason question after about every third ordinary question
const out: QuizQuestion[] = [];
let ai = 0;
M.forEach((q, i) => { out.push(q); if ((i + 1) % 3 === 0 && ai < A.length) out.push(A[ai++]); });
while (ai < A.length) out.push(A[ai++]);
export const PA8_MCQS: QuizQuestion[] = out.map((q, i) => ({ ...q, id: i + 1 }));
void rt;
