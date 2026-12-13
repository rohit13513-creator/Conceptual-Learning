import type { CompetencyQuestion } from "../types-custom";
import { sr, rd, cm } from "./ratioUtil";

// Class VIII Maths, Proportional Reasoning-1: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, answer, marks, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const PA8_COMPETENCY: CompetencyQuestion[] = [
  C("Tiger images", "Five images of one tiger are made. A is 60 mm by 40 mm, B is 40 mm by 20 mm, C is 30 mm by 20 mm, D is 90 mm by 60 mm and E is 60 mm by 60 mm.", [
    q("Which images look similar to A?", "C and D.", 1),
    q("By what factor do the width and height change from A to C?", "Both change by the factor ⟦1¦2⟧.", 1),
    q("Explain why B looks different from A although both its sides are 20 mm less.", "The width changes by the factor ⟦2¦3⟧ and the height by ⟦1¦2⟧. Subtracting the same difference does not give the same factor, so the shape changes.", 2),
  ], "pa_images"),
  C("Ratios of the images", "The width to height ratios of the five tiger images are written in simplest form.", [
    q("What is the simplest form of the ratio of A (60 : 40)?", sr(60, 40) + ".", 1),
    q("What is the simplest form of the ratio of E (60 : 60)?", sr(60, 60) + ".", 1),
    q("Which images are in proportion to A? Give the reason.", "C (30 : 20) and D (90 : 60), because both reduce to 3 : 2, the same as A.", 2),
  ], "pa_simplest"),
  C("A compound wall", "Nitin builds a 60 ft wall with 3 bags of cement and Hari builds a 40 ft wall with 2 bags. Nitin fears that Hari's wall is weaker.", [
    q("Write Nitin's ratio of length to bags in simplest form.", sr(60, 3) + ".", 1),
    q("Write Hari's ratio of length to bags in simplest form.", sr(40, 2) + ".", 1),
    q("Is Nitin right to worry? Explain.", "No. The ratios are the same, so the walls are equally strong.", 2),
  ]),
  C("Lemonade", "Kesang used 10 spoons of sugar for 6 glasses of lemonade. For a celebration she needs 18 glasses with the same sweetness.", [
    q("Write the proportion to be solved.", "6 : 10 :: 18 : ?.", 1),
    q("Find the factor of change.", "18 divided by 6 = 3.", 1),
    q("How many spoons of sugar are needed, and how can she check the answer?", "10 × 3 = 30 spoons. Check: 6 : 10 = 3 : 5 and 18 : 30 = 3 : 5.", 2),
  ], "pa_missing"),
  C("Ages", "When Neelima was 3 years old, her mother was 30 years old.", [
    q("What is the ratio of their ages then, in simplest form?", sr(3, 30) + ".", 1),
    q("What is the ratio when Neelima is 12?", `The mother is 39, so 12 : 39 = ${sr(12, 39)}.`, 1),
    q("Why did the ratio change?", "The same number, 9, was added to both ages. Adding changes a ratio; only multiplying or dividing both terms by the same number keeps it.", 2),
  ], "pa_adding"),
  C("Filter coffee", "Manjunath mixes 15 mL of decoction with 35 mL of milk for regular coffee, 20 mL with 30 mL for strong coffee and 10 mL with 40 mL for light coffee.", [
    q("Write the regular ratio in simplest form.", sr(15, 35) + ".", 1),
    q("What share of a strong cup is decoction?", "⟦2¦5⟧ of the cup.", 1),
    q("Why is the light coffee lighter than the regular one?", "It has only 10 mL of decoction in 50 mL against 15 mL, so its share ⟦1¦5⟧ is less than ⟦3¦10⟧.", 2),
  ], "pa_coffee"),
  C("A coffee shop table", "A shop makes coffee with decoction and milk in these amounts: 300 : 600, 150 : 500 and 24 : 56. Regular coffee is 3 : 7.", [
    q("Which mixture is regular?", "24 : 56, because it reduces to 3 : 7.", 1),
    q("Which mixture is strong?", "300 : 600, because its decoction share ⟦1¦3⟧ is more than ⟦3¦10⟧.", 1),
    q("Is 150 : 500 stronger or lighter than regular? Show the share.", "Lighter: the share of decoction is ⟦3¦13⟧, less than ⟦3¦10⟧.", 2),
  ], "pa_coffee9"),
  C("Brick walls", "Two brick-wall patterns repeat along a long wall. One block of pattern (a) has 9 grey and 6 red bricks. One block of pattern (b) has 16 grey and 12 brown bricks.", [
    q("Find the ratio of grey to red in pattern (a).", sr(9, 6) + ".", 1),
    q("Find the ratio of grey to brown in pattern (b).", sr(16, 12) + ".", 1),
    q("Are the two patterns in proportion? Explain.", "No. 3 : 2 and 4 : 3 are different simplest forms.", 2),
  ], "pa_bricks"),
  C("Mid-day meal", "A school cook makes 15 kg of rice for 120 students. On a rainy day only 80 students come.", [
    q("What is the factor of change in the number of students?", "80 divided by 120 = ⟦2¦3⟧.", 1),
    q("How much rice is needed?", "15 × ⟦2¦3⟧ = 10 kg.", 1),
    q("Show the same answer by cross multiplication.", "120 : 15 :: 80 : x gives 120 × x = 15 × 80, so x = 10 kg.", 2),
  ]),
  C("The Rule of Three", "Āryabhaṭa called problems with four proportional quantities Rule of Three problems. He named the terms pramāṇa, phala, ichchhā and ichchhāphala.", [
    q("Which term is the unknown?", "Ichchhāphala (the yield).", 1),
    q("Write his rule as a formula.", "d = ⟦bc¦a⟧, that is ichchhāphala = phala × ichchhā divided by pramāṇa.", 1),
    q("Use it for 8 pens costing ₹96: find the cost of 13 pens.", `x = 96 × 13 divided by 8 = ₹${96 * 13 / 8}.`, 2),
  ], "pa_rule3"),
  C("A car journey", "A car travels 90 km in 150 minutes. Kavya wants to know the distance in 4 hours at the same speed and writes 150 : 90 :: 4 : ?.", [
    q("What is wrong with her proportion?", "150 is in minutes but 4 is in hours.", 1),
    q("Write the correct proportion.", "150 : 90 :: 240 : x.", 1),
    q("Find the distance.", `x = 240 × 90 divided by 150 = ${240 * 90 / 150} km.`, 2),
  ], "pa_units"),
  C("Two teas", "A farmer in Himachal Pradesh sells 200 g of tea for ₹200. An estate in Meghalaya sells 1 kg for ₹800.", [
    q("Write the Meghalaya weight to price ratio in grams.", "1000 : 800 = 5 : 4.", 1),
    q("What is the price of 1 kg of Himachal tea?", "5 × ₹200 = ₹1,000.", 1),
    q("Are the ratios proportional, and which tea is more expensive?", "No (1 : 1 and 5 : 4). Himachal tea is more expensive, at ₹1,000 for 1 kg against ₹800.", 2),
  ], "pa_units"),
  C("Lucknow to Kanpur", "Puneeth's father rides from Lucknow to Kanpur in 2 hours at 50 km per hour.", [
    q("What is the distance?", "50 × 2 = 100 km.", 1),
    q("Why can 50 : 2 :: 75 : ? not be used?", "When the speed rises, the time falls, so the quantities do not increase together.", 1),
    q("Find the time at 75 km per hour.", "100 divided by 75 = ⟦4¦3⟧ hours = 1 hour 20 minutes.", 2),
  ], "pa_inverse"),
  C("Shampoo prices", "A shampoo is sold as a sachet of 6 mL for ₹2, a small bottle of 180 mL for ₹154, a medium bottle of 340 mL for ₹276 and a large bottle of 1000 mL for ₹540.", [
    q("Find the price per mL of the small bottle.", `About ₹${rd(154 / 180)}.`, 1),
    q("Find the price per mL of the large bottle.", `₹${rd(540 / 1000)}.`, 1),
    q("Is the price proportional to the volume? Give one reason for the difference.", "No. Prices also include packing, transport and the seller's plans.", 2),
  ], "pa_shampoo"),
  C("Counters", "Two partners share counters in a given ratio using groups.", [
    q("How many groups are there when 42 counters are shared in the ratio 4 : 3?", "4 + 3 = 7 groups.", 1),
    q("How many counters are in each group?", "42 divided by 7 = 6.", 1),
    q("Find the two shares and check them.", "4 × 6 = 24 and 3 × 6 = 18; 24 + 18 = 42 and 24 : 18 = 4 : 3.", 2),
  ], "pa_groups"),
  C("Sharing a profit", "Prashanti invested ₹75,000 and Bhuvan invested ₹25,000. They share a profit of ₹4,000 in the ratio of their investments.", [
    q("What is the ratio of investments?", sr(75000, 25000) + ".", 1),
    q("How many equal groups are made?", "3 + 1 = 4.", 1),
    q("Find each share.", "Each group is ₹1,000, so Prashanti gets ₹3,000 and Bhuvan ₹1,000.", 2),
  ]),
  C("A cement mixture", "A 40 kg mixture has sand and cement in the ratio 3 : 1. The builder wants the ratio 5 : 2 without removing any sand.", [
    q("How much sand is there?", "⟦3¦4⟧ × 40 = 30 kg.", 1),
    q("How much cement should there be for 5 : 2?", "⟦2¦5⟧ × 30 = 12 kg.", 1),
    q("How much cement must be added?", "12 − 10 = 2 kg.", 2),
  ], "pa_mixture"),
  C("Temperature", "A thermometer shows 25 °C. The scales Celsius and Fahrenheit are related by F = ⟦9¦5⟧ C + 32.", [
    q("Find 25 °C in Fahrenheit.", "⟦9¦5⟧ × 25 + 32 = 77 °F.", 1),
    q("Find 212 °F in Celsius.", "⟦5¦9⟧ × (212 − 32) = 100 °C.", 1),
    q("Explain why the scales are not proportional.", "0 °C is 32 °F, not 0 °F, so the numbers do not change by the same factor.", 2),
  ], "pa_temp"),
  C("Crowded cities", "Delhi has about 30 million people in 1,484 sq. km and Mumbai about 20 million people in 550 sq. km.", [
    q("Find the people per sq. km in Delhi.", `About ${cm(30000000 / 1484)}.`, 1),
    q("Find the people per sq. km in Mumbai.", `About ${cm(20000000 / 550)}.`, 1),
    q("Which city is more crowded, and why?", "Mumbai, because more people live in each sq. km, although Delhi has more people in all.", 2),
  ], "pa_crowd"),
  C("Saffron from Līlāvatī", "In an old problem from Līlāvatī, 2 ⟦1¦2⟧ palas of saffron cost ⟦3¦7⟧ niskas. A trader wants to know how much saffron 9 niskas will buy.", [
    q("Which two quantities are in proportion?", "The price in niskas and the quantity of saffron in palas.", 1),
    q("Write the proportion to solve.", "⟦3¦7⟧ : 2 ⟦1¦2⟧ :: 9 : x.", 1),
    q("Find the quantity of saffron.", "x = 2 ⟦1¦2⟧ × 9 × ⟦7¦3⟧ = ⟦105¦2⟧ = 52.5 palas.", 2),
  ]),
];
