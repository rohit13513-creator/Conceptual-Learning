import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class IX Maths (Ganita Manjari, Part II), How Quantities Combine: Understanding Data.
// Topics 1 to 6: average, average of averages and mixtures (solved examples 1 to 17).
// Taken from the teacher's notes; solved examples keep the numbers used in those notes.
// In every text: **bold** makes bold, [a|b] is a stacked fraction. The divide sign is not used.

/** a solved example with the number it has in the teacher's notes */
export const ex = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const QC_A: CTopic[] = [
  {
    id: "q1", category: "Average", title: "What an Average Tells", heading: "Average (Arithmetic Mean)",
    sub: "One number for the centre of the data.",
    blocks: [
      { t: "ul", items: ["**Average (arithmetic mean):** the sum of all the values divided by the number of values.", "It gives the **centre** of the data in one number."] },
      { t: "eq", lines: ["Average = [Sum of all the values|Number of values]"] },
      { t: "p", s: "So the sum of all the values can always be found back from the average:" },
      { t: "eq", lines: ["**Sum = Average × Number of values**"] },
      { t: "key", title: "Quick example", s: "5 numbers with average 12 have a total of 5 × 12 = 60." },
      { t: "note", title: "Use this in every sum of this chapter", s: "Whenever groups are joined, a value is added or a value is removed, first turn each average back into a **total**." },
    ],
  },
  {
    id: "q2", category: "Combining groups", title: "Average of Averages", heading: "Joining Two Groups",
    sub: "Why we cannot always average the averages.",
    blocks: [
      { t: "p", s: "Data often comes in separate groups (collections), each with its own average. Combining these averages needs care." },
      { t: "ol", items: ["**Simple average of the averages:** add the group averages and divide by the number of groups.", "**Total sum method:** find the total of all values in all groups and divide by the total number of values."] },
      { t: "key", title: "Remember", s: "The **total sum method is always correct**. The simple average of averages gives every group equal importance, even when one group is much bigger." },
      ex(1, "A badminton academy has 8 seniors with heights (in cm) 165, 169, 164, 167, 170, 159, 164, 166 (average 165.5) and 3 juniors with heights 146, 149, 153 (average 149.33). Find the average height of the whole group.",
        ["Method 1 (wrong): [165.5 + 149.33|2] = 157.415 cm", "Method 2 (correct): [sum of all 11 heights|11] = [1772|11] ≈ 161.09 cm", "Method 1 treats both groups equally, but there are 8 seniors and only 3 juniors.", "Shortcut: sum of the seniors’ heights = 165.5 × 8 = 1324, and of the juniors’ = 149.33 × 3 ≈ 448.", "Average = [1324 + 448|8 + 3] = [1772|11] ≈ 161.09 cm"],
        "about 161.09 cm. It is closer to 165.5 because there are more seniors."),
      { t: "dia", id: "qc_badminton" },
      { t: "h", s: "The general formula" },
      { t: "p", s: "Let Collection 1 have n values with average a, and Collection 2 have m values with average b. Then the sum of Collection 1 is an and the sum of Collection 2 is bm." },
      { t: "eq", lines: ["Combined average = [an + bm|n + m]"] },
      { t: "p", s: "For three collections with averages a, b, c and sizes p, q, r:" },
      { t: "eq", lines: ["Combined average = [ap + bq + cr|p + q + r]"] },
    ],
  },
  {
    id: "q3", category: "Combining groups", title: "When the Simple Average Works", heading: "Equal and Unequal Groups",
    sub: "Equal sizes make life easy. Unequal sizes need weights.",
    blocks: [
      { t: "p", s: "If all the collections have the same size p, then:" },
      { t: "eq", lines: ["[ap + bp + cp|p + p + p] = [(a + b + c)p|3p] = [a + b + c|3]"] },
      { t: "key", title: "Rule", s: "For **equal sized** groups, adding the averages and dividing by the number of groups gives the correct answer. For groups of **different** sizes it does not." },
      ex(2, "Jaspreet cycled for 5 days each week. Her weekly averages (in minutes) were 12.8 in Week 1, 15.8 in Week 2 and 18 in Week 3. Find her mean cycling time per weekday over the 3 weeks.",
        ["Method 1: [12.8 + 15.8 + 18|3] = [46.6|3] ≈ 15.53 minutes", "Method 2: [12.8 × 5 + 15.8 × 5 + 18 × 5|5 + 5 + 5] = [64 + 79 + 90|15] ≈ 15.53 minutes", "Both agree because every week has the same number of days (5)."],
        "about 15.53 minutes per weekday"),
      ex(3, "Section A has 30 students with an average test score of 72, and Section B has 25 students with an average of 76. What is the combined average of both sections?",
        ["Sum for A = 72 × 30 = 2160, and sum for B = 76 × 25 = 1900", "Combined average = [2160 + 1900|30 + 25] = [4060|55] ≈ 73.82", "Check: the answer lies between 72 and 76, a little closer to 72, since Section A is bigger."],
        "about 73.82"),
      ex(4, "The average rainfall per day in May, June and July at a place is 3.5 mm, 10 mm and 8.7 mm respectively. Write an expression for their combined average.",
        ["The months have different numbers of days: May 31, June 30, July 31. So the days are the weights.", "Combined average = [3.5 × 31 + 10 × 30 + 8.7 × 31|31 + 30 + 31]", "= [108.5 + 300 + 269.7|92] = [678.2|92] ≈ 7.37"],
        "about 7.37 mm per day"),
    ],
  },
  {
    id: "q4", category: "Combining groups", title: "Adding to a Group", heading: "New Values Join the Data",
    sub: "Totals first, then the new average.",
    blocks: [
      ex(5, "A white stork’s average daily distance over 20 days is 44.5 km. On the 21st day it flew 55 km. Find the average over 21 days (guess first).",
        ["Guess: 55 is above 44.5, so the average rises a little, but only a little, as one day counts for 1 out of 21.", "Total over 20 days = 44.5 × 20 = 890 km", "Average over 21 days = [890 + 55|21] = [945|21] = 45"],
        "45 km per day"),
      ex(6, "In a T⁠20 match, a team scored 6 runs in the first over, making the run rate 6. (i) In the second over they scored 12 runs. What is the run rate now? (ii) After 19 overs the run rate was 6. What is the run rate after 20 overs if they made 12 runs in the last over?",
        ["Run rate is the average number of runs per over = [total runs|number of overs].", "(i) Run rate = [6 + 12|2] = 9", "(ii) Runs in 19 overs = 6 × 19 = 114", "Run rate = [114 + 12|20] = [126|20] = 6.3", "The same 12 runs raised the rate by 3 after 2 overs, but only by 0.3 after 20 overs."],
        "(i) 9  (ii) 6.3"),
      ex(7, "Five friends listed shuttlecock prices (₹), N for nylon and F for feather. Yusuf: 40(N), 105(N), 383(F), 108(N), 165(F), 116(F); Srikanth: 194(N), 85(N), 93(N), 121(N); Kashvi: 49(N), 297(F), 105(N), 275(F), 40(N); Prasanna: 124(N), 333(F), 182(N), 258(F); Gracy: 220(F), 458(F), 129(F), 183(N). (i) If their individual averages are a_{y}, a_{s}, a_{k}, a_{p}, a_{g}, write the combined average. (ii) If a_{n} and a_{f} are the average prices of nylon and feather shuttlecocks, write the average price of a shuttlecock. Is it equal to the answer in (i)?",
        ["Number of prices: Yusuf 6, Srikanth 4, Kashvi 5, Prasanna 4, Gracy 4; total 23.", "(i) Combined average = [6a_{y} + 4a_{s} + 5a_{k} + 4a_{p} + 4a_{g}|23]", "Number of nylon prices = 13 and of feather prices = 10.", "(ii) Average = [13a_{n} + 10a_{f}|23]", "Both are the total of all 23 prices divided by 23, so they are equal: [4063|23] ≈ ₹176.65", "Caution: [a_{n} + a_{f}|2] ≈ [109.92 + 263.40|2] ≈ ₹186.66 is wrong, as the groups have different sizes."],
        "yes, the two are equal, about ₹176.65"),
      ex(8, "Shreyas holds 25 shares of a company at an average price of ₹150, and Vaishnavi holds 5 shares at an average price of ₹150. (i) Shreyas buys 10 more shares at ₹30 each. Find his new average price per share. (ii) Vaishnavi buys some shares at ₹30 each and her new average price is ₹70. How many shares did she buy?",
        ["(i) Total cost = 25 × 150 + 10 × 30 = 3750 + 300 = ₹4050", "Average = [4050|35] ≈ ₹115.71", "(ii) Let her buy x shares: [5 × 150 + 30x|5 + x] = 70", "750 + 30x = 350 + 70x, so 400 = 40x and x = 10", "Check: [750 + 300|15] = 70"],
        "(i) about ₹115.71  (ii) 10 shares"),
    ],
  },
  {
    id: "q5", category: "Mixtures", title: "Concentration of a Mixture", heading: "Mixtures",
    sub: "Each part counts according to its quantity.",
    blocks: [
      { t: "ul", items: ["**Concentration:** the fraction (or percentage) of a mixture that is a particular substance."] },
      { t: "eq", lines: ["Concentration = [quantity of substance|quantity of mixture]"] },
      { t: "p", s: "When two or more mixtures are combined, the new concentration is found in two steps:" },
      { t: "ol", items: ["Find the quantity of the substance in each part (quantity of the part × its concentration) and add them.", "Divide this total by the total quantity of all the parts."] },
      { t: "key", title: "Check your answer", s: "The final concentration always lies **between** the smallest and the largest concentrations mixed. It is closer to the concentration of the part that has the **larger quantity**." },
      ex(9, "Two glasses with equal quantities of lemonade have 10% and 20% jaggery. Find the concentration of jaggery when they are mixed.",
        ["Let each glass have y units of lemonade.", "Jaggery = 0.1y + 0.2y = 0.3y", "Concentration = [0.3y|y + y] = [0.3y|2y] = 0.15"],
        "15%, exactly midway, as the quantities are equal"),
      ex(10, "A bowl of 500 mL lemonade has 10% jaggery and a glass of 200 mL lemonade has 20% jaggery. Find the concentration of jaggery in the mixture.",
        ["Estimate: more lemonade comes from the 10% bowl, so the answer is below 15%.", "Jaggery = 500 × 0.1 + 200 × 0.2 = 50 + 40 = 90 mL", "Concentration = [90|700] ≈ 0.129"],
        "about 12.9% (nearly 13%), closer to 10% as expected"),
      { t: "dia", id: "qc_mix" },
      ex(11, "Brass is an alloy of copper and zinc. Batch A weighs 200 kg and is 70% copper. Batch B weighs 120 kg and is 50% copper. Batch C is 45% copper. All three together make an alloy that is 55% copper. Find the weight of Batch C.",
        ["Let Batch C weigh y kg.", "0.55 = [200 × 0.7 + 120 × 0.5 + 0.45y|200 + 120 + y]", "0.55(320 + y) = 200 + 0.45y", "176 + 0.55y = 200 + 0.45y, so 0.1y = 24 and y = 240", "Check: copper = 140 + 60 + 108 = 308 kg out of 560 kg, and [308|560] = 0.55"],
        "240 kg"),
    ],
  },
  {
    id: "q6", category: "Mixtures", title: "More Mixture Sums", heading: "Fertiliser, Kashayam, Salt Water",
    sub: "Adding water, mixing three parts and checking what is possible.",
    blocks: [
      ex(12, "A farmer mixes three equal quantities of fertilisers containing [1|10], [9|50] and [3|60] nitrogen. What fraction of the mixture is nitrogen?",
        ["The quantities are equal, so the simple average works.", "[1|10] = 0.1, [9|50] = 0.18 and [3|60] = 0.05", "Fraction = [0.1 + 0.18 + 0.05|3] = [0.33|3] = 0.11"],
        "[11|100] of the mixture is nitrogen"),
      ex(13, "Find the concentration of spice mix when (i) 100 mL of kashayam (kadha) with 5% spice, 200 mL with 10% and 300 mL with 15% are combined (ii) 300 mL with 5%, 200 mL with 10% and 100 mL with 15% are combined.",
        ["(i) Spice = 100 × 0.05 + 200 × 0.1 + 300 × 0.15 = 5 + 20 + 45 = 70 mL", "Concentration = [70|600] ≈ 11.67%", "(ii) Spice = 300 × 0.05 + 200 × 0.1 + 100 × 0.15 = 15 + 20 + 15 = 50 mL", "Concentration = [50|600] ≈ 8.33%", "The same three strengths give a stronger mixture when the larger quantity is the stronger one."],
        "(i) about 11.67%  (ii) about 8.33%"),
      ex(14, "A 600 mL solution with 5% salt is mixed with a 300 mL solution with 8% sugar. Find the concentrations of salt and sugar in the mixture. Options: (i) Salt 5%, Sugar 8% (ii) Salt 13%, Sugar 3% (iii) Salt 6%, Sugar 6% (iv) Salt 5.55%, Sugar 8.88% (v) Salt 3.33%, Sugar 2.67% (vi) Salt 4.1%, Sugar 7.08%.",
        ["Total mixture = 600 + 300 = 900 mL", "Salt = 600 × 0.05 = 30 mL, so salt concentration = [30|900] ≈ 3.33%", "Sugar = 300 × 0.08 = 24 mL, so sugar concentration = [24|900] ≈ 2.67%", "Each substance is diluted by the other solution, so both concentrations fall."],
        "option (v): salt 3.33%, sugar 2.67%"),
      ex(15, "At a panipuri stall, 10 litres of pani has 8% spice. How much plain water should be added to bring the spice level down to [3|4] of the original?",
        ["Spice present = 10 × 0.08 = 0.8 litre. It does not change when water is added.", "Target concentration = [3|4] × 8% = 6%", "Let w litres of water be added: [0.8|10 + w] = 0.06", "10 + w = [0.8|0.06] ≈ 13.33, so w ≈ 3.33"],
        "about 3.33 litres of water (that is, [10|3] litres)"),
      ex(16, "A stationery shop made ₹8000 selling books, of which 30% is profit, and ₹1000 selling book covers, of which 50% is profit. Find the percentage profit on total sales.",
        ["Profit = 8000 × 0.3 + 1000 × 0.5 = 2400 + 500 = ₹2900", "Percentage profit = [2900|9000] × 100 ≈ 32.22%", "It is much closer to 30% because book sales are larger."],
        "about 32.22%"),
      ex(17, "Dorjee has 1 litre of Dead Sea water (salinity ≈ 34%). Other salinities: other seas ≈ 3.5%, groundwater ≈ 0.01%, purified drinking water ≈ 0.001%. (i) Find the salinity (the amount of salt dissolved in water) when 1 litre of Dead Sea water is mixed with 2 litres of purified water. (ii) Can Dead Sea water and purified water be mixed to get the salinity of groundwater? If yes, how much purified water is needed for 1 litre of Dead Sea water? (iii) Can Dead Sea water and groundwater be mixed to get the salinity of purified water?",
        ["(i) Salinity = [1 × 34 + 2 × 0.001|1 + 2] = [34.002|3] ≈ 11.33%", "(ii) Yes, since 0.01% lies between 0.001% and 34%. Let w litres of purified water be added: [34 + 0.001w|1 + w] = 0.01", "34 + 0.001w = 0.01 + 0.01w, so 33.99 = 0.009w and w ≈ 3777 litres", "(iii) No. A mixture always lies between the concentrations mixed. Both 34% and 0.01% are higher than 0.001%, so the mixture can never fall to 0.001%."],
        "(i) about 11.33%  (ii) yes, about 3777 litres  (iii) not possible"),
    ],
  },
];
