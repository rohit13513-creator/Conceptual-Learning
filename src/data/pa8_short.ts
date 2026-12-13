import type { ShortQuestion } from "../types-custom";
import { sr, fr, rd, cm } from "./ratioUtil";

// Class VIII Maths, Proportional Reasoning-1: 40 two-mark questions and 20 three-mark questions, easiest first.
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question, answer, keyPoints, diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question, answer, keyPoints, diagram });
/** "Write A : B in simplest form" */
const S2 = (x: number, y: number, why?: string) => v(`Write ${x} : ${y} in simplest form.`, `The HCF is ${gcd2(x, y)}, so ${x} : ${y} = ${sr(x, y)}.`, [`HCF ${gcd2(x, y)}: 1 mark`, `Ratio ${sr(x, y)}: 1 mark`]);
const gcd2 = (p: number, q: number): number => (q === 0 ? p : gcd2(q, p % q));
void fr;

export const PA8_VERY_SHORT: ShortQuestion[] = [
  v("What are similar figures?", "Figures that look alike in shape even though their sizes are different.", ["Same shape: 1 mark", "Sizes may differ: 1 mark"], "pa_images"),
  v("What is a factor of change?", "The number by which a quantity is multiplied to get the new quantity.", ["Multiplied: 1 mark", "Gives the new quantity: 1 mark"]),
  v("Image A is 60 mm by 40 mm and image C is 30 mm by 20 mm. By what factor do the width and height change?", "Both change by the factor ⟦1¦2⟧, because 30 = ⟦1¦2⟧ × 60 and 20 = ⟦1¦2⟧ × 40.", ["Width factor ⟦1¦2⟧: 1 mark", "Height factor ⟦1¦2⟧: 1 mark"], "pa_factor"),
  v("Image B is 40 mm by 20 mm and image A is 60 mm by 40 mm. Why does B look distorted?", "The width changes by the factor ⟦2¦3⟧ and the height by ⟦1¦2⟧; the factors are different (only the difference 20 mm is the same).", ["Factors ⟦2¦3⟧ and ⟦1¦2⟧: 1 mark", "Different factors, so distorted: 1 mark"], "pa_factor"),
  v("Define a ratio and name its terms.", "A ratio compares two quantities by division, written a : b. The numbers a and b are its first and second terms.", ["Comparison by division: 1 mark", "Terms a and b: 1 mark"]),
  v("What does the ratio 60 : 40 of width to height tell us?", "For every 60 mm of width there are 40 mm of height.", ["Meaning of a : b: 1 mark", "Applied to 60 : 40: 1 mark"], "pa_ratio"),
  S2(45, 60), S2(72, 96), S2(90, 60),
  v("Write 50 paise : ₹2 in simplest form.", `₹2 = 200 paise, so 50 : 200 = ${sr(50, 200)}.`, ["Same units: 1 mark", `Ratio ${sr(50, 200)}: 1 mark`]),
  v("Write the ratio of 250 g to 1 kg in simplest form.", `1 kg = 1000 g, so 250 : 1000 = ${sr(250, 1000)}.`, ["Same units: 1 mark", `Ratio ${sr(250, 1000)}: 1 mark`]),
  v("When are two ratios said to be in proportion? Write the symbol.", "When they are the same in their simplest forms. The symbol is ::, as in a : b :: c : d.", ["Same simplest forms: 1 mark", "The symbol: 1 mark"]),
  v("In a : b :: c : d, name the extremes and the means.", "The extremes are a and d; the means are b and c.", ["Extremes a and d: 1 mark", "Means b and c: 1 mark"], "pa_cross"),
  v("Is 6 : 15 :: 10 : 25?", "6 × 25 = 150 and 15 × 10 = 150. They are equal, so yes.", ["Cross products: 1 mark", "Yes: 1 mark"]),
  v("Is 9 : 12 :: 15 : 21?", "9 × 21 = 189 and 12 × 15 = 180. They are not equal, so no.", ["Cross products: 1 mark", "No: 1 mark"]),
  v("Find x in 5 : 8 :: x : 40.", "The factor is 40 divided by 8 = 5, so x = 5 × 5 = 25.", ["Factor 5: 1 mark", "x = 25: 1 mark"]),
  v("Find x in 12 : 18 :: 10 : x.", `x = 18 × 10 divided by 12 = ${18 * 10 / 12}.`, ["Cross multiplication: 1 mark", `x = ${18 * 10 / 12}: 1 mark`]),
  v("Find x in 7 : x :: 21 : 36.", `x = 7 × 36 divided by 21 = ${7 * 36 / 21}.`, ["Cross multiplication: 1 mark", `x = ${7 * 36 / 21}: 1 mark`]),
  v("Give three ratios proportional to 4 : 9.", "Multiply both terms by 2, 3 and 4: 8 : 18, 12 : 27 and 16 : 36.", ["Method: 1 mark", "Three ratios: 1 mark"]),
  v("Neelima was 3 years old and her mother 30. Find the ratio of their ages after 9 years.", `After 9 years the ages are 12 and 39, so the ratio is ${sr(12, 39)}.`, ["Ages 12 and 39: 1 mark", `Ratio ${sr(12, 39)}: 1 mark`], "pa_adding"),
  v("Does adding the same number to both terms of a ratio keep it proportional?", "No. Adding changes the ratio; only multiplying or dividing both terms by the same number keeps it.", ["No: 1 mark", "Reason: 1 mark"]),
  v("Regular coffee has decoction and milk in the ratio 15 : 35. Write it in simplest form and say what share of a 50 mL cup is decoction.", `15 : 35 = ${sr(15, 35)}; decoction is 15 out of 50, that is ⟦3¦10⟧.`, [`Simplest form ${sr(15, 35)}: 1 mark`, "Share ⟦3¦10⟧: 1 mark"], "pa_coffee"),
  v("A coffee has decoction : milk = 200 : 400. Is it regular, strong or light?", "The ratio is 1 : 2, so decoction is ⟦1¦3⟧ of the cup, more than ⟦3¦10⟧. It is strong.", ["Share ⟦1¦3⟧: 1 mark", "Strong: 1 mark"], "pa_coffee9"),
  v("In one block of a brick wall there are 9 grey and 6 red bricks. Find the ratio of grey to red.", `9 : 6 = ${sr(9, 6)}.`, ["9 : 6: 1 mark", `Simplest form ${sr(9, 6)}: 1 mark`], "pa_bricks"),
  v("State the Rule of Three (Trairasika).", "A problem in which four quantities are linked proportionally, three are known and the fourth is found.", ["Four quantities linked: 1 mark", "Three known, one found: 1 mark"], "pa_rule3"),
  v("Name the four terms of Āryabhaṭa's rule in the order a, b, c, d.", "Pramāṇa, phala, ichchhā and ichchhāphala.", ["Pramāṇa and phala: 1 mark", "Ichchhā and ichchhāphala: 1 mark"], "pa_rule3"),
  v("Write Āryabhaṭa's formula for the unknown term.", "ichchhāphala = phala × ichchhā divided by pramāṇa, that is d = bc divided by a.", ["Rule in words: 1 mark", "Formula d = ⟦bc¦a⟧: 1 mark"]),
  v("8 pens cost ₹96. Find the cost of 13 pens.", `8 : 96 :: 13 : x, so x = 96 × 13 divided by 8 = ₹${96 * 13 / 8}.`, ["Proportion: 1 mark", `₹${96 * 13 / 8}: 1 mark`]),
  v("A printer prints 45 pages in 3 minutes. How many pages does it print in 20 minutes?", `3 : 45 :: 20 : x, so x = ${45 * 20 / 3}.`, ["Proportion: 1 mark", `${45 * 20 / 3} pages: 1 mark`]),
  v("A map scale is 2 cm : 25 km. Two towns are 7 cm apart on the map. Find the real distance.", `2 : 25 :: 7 : x, so x = ${rd(25 * 7 / 2)} km.`, ["Proportion: 1 mark", `${rd(25 * 7 / 2)} km: 1 mark`]),
  v("Why is 150 : 90 :: 4 : ? a wrong way to write the car problem?", "150 is in minutes but 4 is in hours; both must be in minutes, so the right form is 150 : 90 :: 240 : ?.", ["Different units: 1 mark", "Correct form: 1 mark"], "pa_units"),
  v("Why can 50 : 2 :: 75 : ? not be used for the journey Lucknow to Kanpur?", "When the speed increases the time decreases, so the two quantities do not increase together and the Rule of Three does not apply.", ["Speed up, time down: 1 mark", "Rule of Three fails: 1 mark"], "pa_inverse"),
  v("Share 12 counters in the ratio 3 : 1.", "There are 3 + 1 = 4 groups of 3 counters, so the shares are 9 and 3.", ["4 groups of 3: 1 mark", "Shares 9 and 3: 1 mark"], "pa_groups"),
  v("Divide ₹4,500 into two parts in the ratio 2 : 3.", "Each group is 4500 divided by 5 = ₹900. The parts are ₹1,800 and ₹2,700.", ["Group ₹900: 1 mark", "Parts ₹1,800 and ₹2,700: 1 mark"]),
  v("Acid and water are mixed in the ratio 1 : 5. How much acid is there in 240 mL of the solution?", "Each group is 240 divided by 6 = 40 mL, so the acid is 40 mL (and the water 200 mL).", ["Group 40 mL: 1 mark", "Acid 40 mL: 1 mark"]),
  v("Rice and urad dal are mixed in the ratio 2 : 1. How many cups of each are needed for 6 cups of mixture?", "Each group is 6 divided by 3 = 2 cups, so rice is 4 cups and urad dal is 2 cups.", ["Group 2 cups: 1 mark", "4 cups and 2 cups: 1 mark"]),
  v("Convert 25 °C to Fahrenheit.", "F = ⟦9¦5⟧ × 25 + 32 = 45 + 32 = 77 °F.", ["Formula: 1 mark", "77 °F: 1 mark"], "pa_temp"),
  v("Why are Celsius and Fahrenheit not proportional?", "0 °C is 32 °F, not 0 °F, so the two scales do not change by the same factor; a formula with + 32 is used.", ["0 °C is 32 °F: 1 mark", "Not proportional: 1 mark"], "pa_temp"),
  v("Write the number of square feet in 1 acre and the number of mL in 1 litre.", "1 acre = 43,560 square feet and 1 litre = 1,000 mL.", ["Acre: 1 mark", "Litre: 1 mark"], "pa_conv"),
  v("Find the mean proportional of 4 and 25.", "4 : b :: b : 25 gives b^{2} = 100, so b = 10.", ["b^{2} = 100: 1 mark", "b = 10: 1 mark"]),
];

export const PA8_SHORT: ShortQuestion[] = [
  s("Explain, with images A (60 mm by 40 mm) and C (30 mm by 20 mm), why changing by the same factor keeps the shape.", "The width and height of C are both ⟦1¦2⟧ of those of A. When both change by the same factor the ratio stays 3 : 2, so the shape is kept and the image looks similar.", ["Both factors ⟦1¦2⟧: 1 mark", "Ratio stays 3 : 2: 1 mark", "Shape kept, similar: 1 mark"], "pa_factor"),
  s("Show that images A (60 mm by 40 mm) and D (90 mm by 60 mm) are proportional but A and E (60 mm by 60 mm) are not.", `A : ${sr(60, 40)}, D : ${sr(90, 60)} are the same. E gives ${sr(60, 60)}, which is different.`, ["A and D reduce to 3 : 2: 1 mark", "E reduces to 1 : 1: 1 mark", "So A, D proportional, E not: 1 mark"], "pa_images"),
  s("Find the simplest form of the ratios of images A (60 : 40), B (40 : 20), D (90 : 60) and E (60 : 60).", `A ${sr(60, 40)}, B ${sr(40, 20)}, D ${sr(90, 60)} and E ${sr(60, 60)}.`, [`HCF method: 1 mark`, `A and D give ${sr(60, 40)}: 1 mark`, `B ${sr(40, 20)} and E ${sr(60, 60)}: 1 mark`], "pa_simplest"),
  s("Nitin built a 60 ft wall with 3 bags of cement and Hari a 40 ft wall with 2 bags. Is Hari's wall weaker?", "Length : bags is 60 : 3 = 20 : 1 for Nitin and 40 : 2 = 20 : 1 for Hari. The ratios are proportional, so the walls are equally strong.", ["Ratio 20 : 1 for Nitin: 1 mark", "Ratio 20 : 1 for Hari: 1 mark", "Equally strong: 1 mark"]),
  s("Kesang made 6 glasses of lemonade with 10 spoons of sugar. How many spoons are needed for 18 glasses with the same sweetness?", "6 : 10 :: 18 : ?. The factor is 18 divided by 6 = 3, so sugar = 10 × 3 = 30 spoons.", ["Model 6 : 10 :: 18 : ?: 1 mark", "Factor 3: 1 mark", "30 spoons: 1 mark"], "pa_missing"),
  s("Fill in the missing numbers for ratios proportional to 14 : 21: ___ : 42, 6 : ___, 2 : ___.", "28 : 42 (factor 2), 6 : 9 (factor ⟦3¦7⟧) and 2 : 3 (divide by HCF 7).", ["28 : 42: 1 mark", "6 : 9 with factor ⟦3¦7⟧: 1 mark", "2 : 3: 1 mark"]),
  s("Neelima is 3 and her mother is 30. Find the ratio of their ages now and when Neelima is 12. Does it stay the same?", "Now 3 : 30 = 1 : 10. After 9 years the ages are 12 and 39, so the ratio is 12 : 39 = 4 : 13. It does not stay the same, because adding the same number changes a ratio.", ["Now 1 : 10: 1 mark", "Later 4 : 13: 1 mark", "Not the same: 1 mark"], "pa_adding"),
  s("Why is a coffee with decoction : milk = 20 : 30 stronger and one with 10 : 40 lighter than regular coffee with 15 : 35? Each cup has 50 mL.", "The decoction is 20, 10 and 15 mL out of 50 mL. 20 mL is more than 15 mL so the coffee is stronger; 10 mL is less so it is lighter.", ["Each cup is 50 mL: 1 mark", "20 mL more than 15 mL: 1 mark", "10 mL less than 15 mL: 1 mark"], "pa_coffee"),
  s("Classify 150 : 500 and 24 : 56 as regular, strong or light. Regular is 3 : 7.", `150 : 500 = ${sr(150, 500)}; decoction share ⟦3¦13⟧ is less than ⟦3¦10⟧, so light. 24 : 56 = ${sr(24, 56)} is regular.`, ["Share of 150 : 500 is ⟦3¦13⟧: 1 mark", "Light: 1 mark", "24 : 56 = 3 : 7, regular: 1 mark"], "pa_coffee9"),
  s("Derive the rule ad = bc for a : b :: c : d.", "c = fa and d = fb for the same factor f. So f = ⟦c¦a⟧ and f = ⟦d¦b⟧, giving ⟦c¦a⟧ = ⟦d¦b⟧. Multiplying both sides by ab gives bc = ad.", ["c = fa and d = fb: 1 mark", "⟦c¦a⟧ = ⟦d¦b⟧: 1 mark", "Multiply by ab: bc = ad: 1 mark"], "pa_cross"),
  s("A school cook makes 15 kg of rice for 120 students. How much rice for 80 students?", "120 : 15 :: 80 : ?. The factor is 80 divided by 120 = ⟦2¦3⟧, so the rice is 15 × ⟦2¦3⟧ = 10 kg.", ["Model 120 : 15 :: 80 : ?: 1 mark", "Factor ⟦2¦3⟧: 1 mark", "10 kg: 1 mark"]),
  s("A car covers 90 km in 150 minutes. Find the distance in 4 hours at the same speed.", `4 hours = 240 minutes. 150 : 90 :: 240 : x, so x = 240 × 90 divided by 150 = ${240 * 90 / 150} km.`, ["Same unit 240 minutes: 1 mark", "150 × x = 240 × 90: 1 mark", `${240 * 90 / 150} km: 1 mark`], "pa_units"),
  s("A farmer in Himachal sells 200 g of tea for ₹200 and an estate in Meghalaya sells 1 kg for ₹800. Which tea is more expensive?", "In Himachal, 1 kg (5 times 200 g) costs 5 × ₹200 = ₹1,000, while in Meghalaya 1 kg costs ₹800. So Himachal tea is more expensive.", ["Same weight 1 kg: 1 mark", "₹1,000 against ₹800: 1 mark", "Himachal tea: 1 mark"]),
  s("Puneeth's father takes 2 hours at 50 km per hour. How long will he take at 75 km per hour? Why is 50 : 2 :: 75 : ? wrong?", "The distance is 50 × 2 = 100 km, so the time at 75 km per hour is 100 divided by 75 = ⟦4¦3⟧ hours = 1 hour 20 minutes. The proportion is wrong because more speed means less time.", ["Distance 100 km: 1 mark", "Time 1 hour 20 minutes: 1 mark", "Time falls when speed rises: 1 mark"], "pa_inverse"),
  s("Divide 42 counters in the ratio 4 : 3 by the group method.", "The number of groups is 4 + 3 = 7 and each group is 42 divided by 7 = 6. The shares are 4 × 6 = 24 and 3 × 6 = 18.", ["7 groups: 1 mark", "Group size 6: 1 mark", "Shares 24 and 18: 1 mark"], "pa_groups"),
  s("Prashanti invested ₹75,000 and Bhuvan ₹25,000. Share a profit of ₹4,000 in the ratio of their investments.", "The ratio is 3 : 1, so there are 4 groups of ₹1,000. Prashanti gets ₹3,000 and Bhuvan ₹1,000.", ["Ratio 3 : 1: 1 mark", "Group ₹1,000: 1 mark", "₹3,000 and ₹1,000: 1 mark"]),
  s("A 40 kg mixture has sand and cement in the ratio 3 : 1. How much cement must be added to make the ratio 5 : 2?", "Sand is 30 kg and cement 10 kg. For 5 : 2 with 30 kg of sand, cement = ⟦2¦5⟧ × 30 = 12 kg, so 2 kg must be added.", ["Sand 30 and cement 10: 1 mark", "New cement 12 kg: 1 mark", "Add 2 kg: 1 mark"], "pa_mixture"),
  s("Convert 25 °C to Fahrenheit and 212 °F to Celsius.", "F = ⟦9¦5⟧ × 25 + 32 = 77 °F and C = ⟦5¦9⟧ × (212 − 32) = 100 °C.", ["Both formulas: 1 mark", "77 °F: 1 mark", "100 °C: 1 mark"], "pa_temp"),
  s("Which city is more crowded, Delhi (30 million in 1,484 sq. km) or Mumbai (20 million in 550 sq. km)?", `Delhi has about ${cm(30000000 / 1484)} people per sq. km and Mumbai about ${cm(20000000 / 550)}. Mumbai is more crowded.`, ["People per sq. km: 1 mark", "Both values: 1 mark", "Mumbai: 1 mark"], "pa_crowd"),
  s("A tap fills a 500 mL mug in 15 seconds. How long does it take to fill a 10-litre bucket?", "10 litres = 10,000 mL. 500 : 15 :: 10000 : x, so x = 15 × 10000 divided by 500 = 300 seconds, that is 5 minutes.", ["Same unit 10,000 mL: 1 mark", "500 : 15 :: 10000 : x: 1 mark", "300 seconds = 5 minutes: 1 mark"]),
];
