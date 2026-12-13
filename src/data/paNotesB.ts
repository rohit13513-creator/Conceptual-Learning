import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Topics 7 to 11: Figure it Out 1, the Rule of Three, same units and when it fails, Figure it Out 2, sharing in a ratio.

export const PA_B: CTopic[] = [
  {
    id: "pa7", category: "Figure it Out 1", title: "Figure it Out: Proportions and Similar Shapes", heading: "Questions 10 to 16",
    sub: "True statements, equivalent ratios, similar rectangles, bricks and a human figure.",
    blocks: [
      { t: "qa", title: "Questions 10 to 12", items: [
        ["Circle the true statements of proportion: (i) 4 : 7 :: 12 : 21 (ii) 8 : 3 :: 24 : 6 (iii) 7 : 12 :: 12 : 7 (iv) 21 : 6 :: 35 : 10 (v) 12 : 18 :: 28 : 12 (vi) 24 : 8 :: 9 : 3", "(i) 12 : 21 = 4 : 7: true. (ii) 24 : 6 = 4 : 1, not 8 : 3: false. (iii) 7 : 12 and 12 : 7 are different: false. (iv) 21 : 6 = 7 : 2 and 35 : 10 = 7 : 2: true. (v) 12 : 18 = 2 : 3 but 28 : 12 = 7 : 3: false. (vi) 24 : 8 = 3 : 1 and 9 : 3 = 3 : 1: true. True statements: (i), (iv) and (vi)."],
        ["Give 3 ratios that are proportional to 4 : 9.", "Multiply both terms by 2, 3 and 4: 8 : 18, 12 : 27, 16 : 36 (many more are possible)."],
        ["Fill in the missing numbers for ratios proportional to 18 : 24: 3 : ___, 12 : ___, 20 : ___, 27 : ___.", "18 : 24 = 3 : 4, so the second term is always [4|3] times the first term: 3 : 4, 12 : 16, 20 : [80|3] (that is 26 [2|3]), 27 : 36."],
      ] },
      { t: "dia", id: "pa_rectangles" },
      { t: "qa", title: "Questions 13 and 14", items: [
        ["Which of the rectangles A, B, C, D and E are similar to each other? Verify by measuring.", "Measured (longer side : shorter side): A is about 50 : 16, B about 50 : 33, C about 143 : 57, D about 110 : 36, E about 49 : 19. A and D are both about 3 : 1, so A and D are similar. C and E are both about 5 : 2, so C and E are similar. B is about 3 : 2 and is not similar to any other. A turned (tilted) rectangle is still similar if its side ratio is the same."],
        ["Draw a smaller and a bigger rectangle with the same width to height ratio as a given rectangle. Do all drawings of different students look the same? Are the different ones wrong?", "The given rectangle is about 3.5 cm by 2.1 cm, that is, about 5 : 3. A smaller one: 2.5 cm by 1.5 cm; a bigger one: 5 cm by 3 cm. Drawings of different students have different sizes, but they are not wrong if the ratio is 5 : 3. All of them have the same shape."],
      ] },
      { t: "dia", id: "pa_bricks" },
      { t: "qa", title: "Questions 15 and 16", items: [
        ["Find the ratio of grey bricks to coloured bricks in the brick-wall patterns (a) and (b), in simplest form.", "(a) In one repeating block: grey = 2 + 3 + 4 = 9, coloured (red) = 3 + 2 + 1 = 6; ratio 9 : 6 = 3 : 2. (b) In one repeating block: grey = 16, coloured (brown) = 12; ratio 16 : 12 = 4 : 3."],
        ["Measure the head, torso, arms and legs of a friend and write head : torso, torso : arms, torso : legs. Draw a figure with the same ratios. Does it look more realistic if the ratios are proportional?", "For example, head 22 cm, torso 55 cm, arms 66 cm, legs 88 cm give head : torso = 2 : 5, torso : arms = 5 : 6, torso : legs = 5 : 8. A drawing with head 2 cm, torso 5 cm, arms 6 cm and legs 8 cm keeps these ratios. Yes, it looks realistic, because every part is changed by the same factor, just like images A, C and D."],
      ] },
    ],
  },
  {
    id: "pa8", category: "Rule of Three", title: "Trairasika: The Rule of Three", heading: "Four Quantities, Three Known",
    sub: "Example 7, cross multiplication and its history.",
    blocks: [
      { t: "key", title: "Rule of Three (Trairasika)", s: "A problem in which four quantities are linked proportionally, three of them are known, and the fourth unknown quantity has to be found." },
      exm(7, "A school cook makes 15 kg of rice for 120 students. On a rainy day only 80 students came. How much rice should be made so that food is not wasted?", ["Model: 120 : 15 :: 80 : ?", "Factor of change = [80|120] = [2|3]", "Rice = 15 × [2|3] = 10"], "10 kg of rice"),
      { t: "h", s: "Cross multiplication" },
      { t: "key", title: "Cross multiplication", s: "In a : b :: c : d, the product of the extremes equals the product of the means, that is, **ad = bc**." },
      { t: "p", s: "**Derivation of ad = bc:** for a : b :: c : d, both c and d are multiples of a and b by the same factor f." },
      { t: "eq", lines: ["c = fa ...(1) and d = fb ...(2)", "From (1) and (2): f = [c|a] and f = [d|b], so [c|a] = [d|b]", "Multiplying both sides by ab gives bc = ad", "a : b :: c : d gives ad = bc, so d = [bc|a]"] },
      { t: "dia", id: "pa_cross" },
      { t: "note", title: "Remember", s: "Two ratios are proportional if their terms are equal when cross multiplied. The fourth unknown quantity can be found through cross multiplication." },
      { t: "h", s: "History of the Rule of Three" },
      { t: "ul", items: ["**Āryabhaṭa** (499 CE) and others in ancient India called proportion problems Rule of Three problems.", "**Pramāṇa** (measure): the first known quantity, 'a'. **Phala** (fruit): the result of the pramāṇa, 'b'.", "**Ichchhā** (requisition): the new given quantity, 'c'. **Ichchhāphala** (yield): the unknown result, 'd'.", "Āryabhaṭa's rule: multiply the phala by the ichchhā and divide the product by the pramāṇa."] },
      { t: "eq", lines: ["pramāṇa : phala :: ichchhā : ichchhāphala", "ichchhāphala = [phala × ichchhā|pramāṇa]"] },
      { t: "dia", id: "pa_rule3" },
    ],
  },
  {
    id: "pa9", category: "Units and when it fails", title: "Same Units and When the Rule Fails", heading: "Units, Prices and Speed",
    sub: "Examples 8 and 9, questions 17 to 19.",
    blocks: [
      { t: "key", title: "Same units rule", s: "Terms that are compared must be in the same unit (minutes with minutes, grams with grams) before forming a proportion." },
      exm(8, "A car travels 90 km in 150 minutes. At the same speed, what distance will it cover in 4 hours?", ["4 hours = 240 minutes (same unit as 150 minutes)", "Model: 150 : 90 :: 240 : x", "Cross multiplication: 150 × x = 240 × 90", "x = [240 × 90|150] = 144", "Another way: in 30 minutes the car covers 18 km; 240 minutes is 8 such parts, so 8 × 18 = 144 km"], "144 km"),
      { t: "dia", id: "pa_units" },
      { t: "qa", title: "Question 17", items: [["Is 150 : 90 :: 4 : ? the right way to write the car problem?", "No, 150 is in minutes but 4 is in hours. Both must be in minutes, so the right form is 150 : 90 :: 240 : ?."]] },
      exm(9, "A farmer in Himachal Pradesh sells a 200 g packet of tea for ₹200. An estate in Meghalaya sells a 1 kg packet for ₹800. Are the weight-to-price ratios proportional? Which tea is more expensive?", ["Himachal: 200 : 200 = 1 : 1", "Meghalaya: 1 kg = 1000 g, so 1000 : 800 = 5 : 4 (not 1 : 800, as the units must match)", "1 : 1 and 5 : 4 are different, so not proportional", "Price of 1 kg in Himachal: 200 g is [1|5] of 1 kg, so [1|5] × x = 200, x = ₹1000", "Meghalaya 1 kg = ₹800, so Himachal tea is more expensive"], "Not proportional; Himachal tea is more expensive"),
      { t: "h", s: "When the Rule of Three does not apply" },
      { t: "key", title: "Rule of Three condition", s: "It works only when both quantities increase together by the same factor (or decrease together)." },
      { t: "qa", title: "Question 18", items: [["Puneeth's father reached Kanpur from Lucknow in 2 hours at 50 km/h. How long will it take at 75 km/h? Can it be written as 50 : 2 :: 75 : ___?", "No. When the speed increases, the time decreases, so the proportion 50 : 2 :: 75 : ___ is wrong. Distance = 50 × 2 = 100 km. Time at 75 km/h = [100|75] = [4|3] hours = 1 hour 20 minutes, which is less time."]] },
      { t: "dia", id: "pa_inverse" },
      { t: "h", s: "Prices and quantities" },
      { t: "qa", title: "Question 19", items: [["Shampoo prices: sachet 6 mL for ₹2, small 180 mL for ₹154, medium 340 mL for ₹276, large 1000 mL for ₹540. Is the volume proportional to the price? Why not?", "Volume ratio sachet : small = 6 : 180 = 1 : 30, but price ratio = 2 : 154 = 1 : 77, so they are not proportional. Price per mL: sachet about ₹0.33, small about ₹0.86, medium about ₹0.81, large ₹0.54. Prices also include packing, transport and the seller's plans, so they are not always proportional to the volume. Large bottles use less plastic per mL, so they reduce the ecological footprint; sachets create more waste."]] },
      { t: "dia", id: "pa_shampoo" },
    ],
  },
  {
    id: "pa10", category: "Figure it Out 2", title: "Figure it Out: The Earth and the House", heading: "Questions 20 and 21",
    sub: "Distance in a week and bricks for a house.",
    blocks: [
      { t: "qa", title: "Question 20", items: [["The Earth travels about 940 million km around the Sun in a year. How many km will it travel in a week?", "1 year is about 52 weeks. 940000000 : 52 :: x : 1, so x = [940000000|52] = about 18076923 km (about 18 million km)."]] },
      { t: "dia", id: "pa_house" },
      { t: "qa", title: "Question 21", items: [["A mason builds a house in the shape shown, with outer walls and one inner wall. A 10 ft wall needs about 1450 bricks. How many bricks are needed? (All walls have the same height and thickness.)", "Total length of walls = 12 + 12 + 12 + 15 + 9 + 15 + 9 + 9 + 9 + 6 = 108 ft. 10 : 1450 :: 108 : x, so x = [1450 × 108|10] = 15660 bricks."]] },
    ],
  },
  {
    id: "pa11", category: "Sharing in a ratio", title: "Sharing, but Not Equally!", heading: "Dividing in a Ratio",
    sub: "Group method, the general rule, examples 10 and 11.",
    blocks: [
      { t: "key", title: "Dividing in a ratio", s: "Sharing a whole into parts so that the parts are in a given ratio, not necessarily equal." },
      { t: "qa", title: "Questions 22 to 24", items: [
        ["12 counters are shared equally between two partners. What is the ratio?", "Each gets 6, so 6 : 6 = 1 : 1."],
        ["If one partner gets 5 of the 12 counters, how many does the other get? What is the ratio?", "The other partner gets 12 − 5 = 7. Ratio = 5 : 7."],
        ["How are 12 counters shared in the ratio 3 : 1?", "Take 3 and 1 in each round: after round 1, 8 are left; after round 2, 4 are left; after round 3, none are left. So the shares are 9 and 3."],
      ] },
      { t: "h", s: "Group method" },
      { t: "key", title: "Group method", s: "The whole is split into equal groups; the number of groups is the **sum of the terms** of the ratio." },
      { t: "dia", id: "pa_groups" },
      { t: "qa", title: "Question 25", items: [["How are 42 counters shared in the ratio 4 : 3? What is the size of each group?", "Number of groups = 4 + 3 = 7. Size of each group = [42|7] = 6. Shares = 4 × 6 = 24 and 3 × 6 = 18."]] },
      { t: "h", s: "General rule" },
      { t: "ol", items: ["**Step 1:** split x into m + n equal groups.", "**Step 2:** size of each group = [x|m + n].", "**Step 3:** first part = m × [x|m + n] and second part = n × [x|m + n]."] },
      { t: "dia", id: "pa_general" },
      exm(10, "Prashanti invested ₹75,000 and Bhuvan invested ₹25,000. The profit of ₹4,000 is shared in the ratio of their investments. Find each share.", ["Ratio = 75000 : 25000 = 3 : 1", "Groups = 3 + 1 = 4; each group = [4000|4] = ₹1000", "Prashanti = 3 × 1000 = ₹3,000; Bhuvan = 1 × 1000 = ₹1,000"], "₹3,000 and ₹1,000"),
      exm(11, "A 40 kg mixture has sand and cement in the ratio 3 : 1. How much cement should be added to make the ratio 5 : 2?", ["Sand = [3|4] × 40 = 30 kg; cement = [1|4] × 40 = 10 kg", "Sand stays 30 kg; new ratio 5 : 2 :: 30 : ?", "Cement needed = [2|5] × 30 = 12 kg", "Cement to be added = 12 − 10 = 2 kg"], "2 kg of cement"),
      { t: "dia", id: "pa_mixture" },
    ],
  },
];
