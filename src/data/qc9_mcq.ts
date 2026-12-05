import type { QuizQuestion } from "../types-custom";

// 50 multiple-choice questions: Class IX Maths, How Quantities Combine: Understanding Data
// (the assertion and reason questions are in qc9_ar.ts).
// Each question is written with the right answer first and is then placed at the position listed in POSITION,
// so the right answers are spread evenly over the four options. A slash is not used.

const POSITION = [
  2, 0, 3, 1, 1, 3, 0, 2, 3, 1, 2, 0, 0, 2, 1, 3, 2, 3, 0, 1, 1, 0, 3, 2, 3,
  2, 1, 0, 0, 1, 2, 3, 2, 0, 1, 3, 1, 2, 0, 3, 0, 3, 2, 1, 2, 0, 1, 3, 1, 2,
];

let n = 0;
const m = (question: string, right: string, wrong: string[], explanation: string, diagram?: string): QuizQuestion => {
  const at = POSITION[n];
  const options = [...wrong];
  options.splice(at, 0, right);
  return { id: ++n, question, options, correctAnswer: at, explanation, diagram };
};

export const QC9_MCQS: QuizQuestion[] = [
  // ── Averages and joining groups ──
  m("The average of 5 numbers is 12. Their sum is", "60", ["17", "12", "2.4"], "Sum = average × number = 12 × 5 = 60."),
  m("The average of 4, 8, 15 and 21 is", "12", ["11.5", "13", "48"], "(4 + 8 + 15 + 21) ÷ 4 = 48 ÷ 4 = 12."),
  m("Section A has 10 students averaging 50 marks and Section B has 30 students averaging 70. The combined average is", "65", ["60", "55", "68"], "(10 × 50 + 30 × 70) ÷ 40 = 2600 ÷ 40 = 65."),
  m("The simple average of two group averages always gives the combined average when", "the two groups have the same size", ["the two averages are different", "one group is much bigger", "all values are whole numbers"], "With equal sizes each average stands for the same number of values."),
  m("A class has 20 boys with average mass 40 kg and 20 girls with average mass 36 kg. The average mass of the class is", "38 kg", ["37 kg", "39 kg", "76 kg"], "The groups are equal, so (40 + 36) ÷ 2 = 38 kg."),
  m("The average of 6 numbers is 10. A seventh number 24 is included. The new average is", "12", ["17", "11", "14"], "(6 × 10 + 24) ÷ 7 = 84 ÷ 7 = 12."),
  m("n values have average a and m values have average b. The average of all of them is", "(an + bm) ÷ (n + m)", ["(a + b) ÷ 2", "(am + bn) ÷ (n + m)", "(a + b) ÷ (n + m)"], "Total of both groups divided by the total number of values."),
  m("The average of 8 numbers is 15. One number, 22, is removed. The average of the rest is", "14", ["13", "15", "16"], "(8 × 15 − 22) ÷ 7 = 98 ÷ 7 = 14."),
  // ── Mixtures ──
  m("300 mL of 20% sugar solution is mixed with 100 mL of 40% sugar solution. The concentration of the mixture is", "25%", ["30%", "35%", "20%"], "(60 + 40) ÷ 400 = 25%."),
  m("2 L of 10% acid is mixed with 3 L of 20% acid. The mixture has", "16% acid", ["15% acid", "30% acid", "14% acid"], "(0.2 + 0.6) ÷ 5 = 0.16."),
  m("Solutions of 10% and 30% salt are mixed in some quantities. The mixture can never have", "35% salt", ["12% salt", "20% salt", "29% salt"], "A mixture always lies between the concentrations mixed."),
  m("How much water must be added to 5 L of a 12% salt solution to make it 6%?", "5 L", ["2.5 L", "6 L", "10 L"], "Salt = 0.6 L. 0.6 ÷ 0.06 = 10 L in all, so add 5 L."),
  m("Equal quantities of 8% and 14% jaggery drinks are mixed. The concentration is", "11%", ["22%", "10%", "12%"], "Equal quantities: the simple average of 8 and 14."),
  m("From 400 g of a 5% salt solution, 100 g of water is boiled away. The concentration becomes about", "6.67%", ["5%", "3.75%", "7.5%"], "Salt = 20 g in 300 g: 20 ÷ 300 ≈ 6.67%."),
  m("200 g of an alloy with 60% copper is melted with 300 g of an alloy with 40% copper. The new alloy has", "48% copper", ["50% copper", "52% copper", "45% copper"], "(120 + 120) ÷ 500 = 48%."),
  // ── Weighted mean ──
  m("The weighted mean of 10, 20, 30 with weights 1, 2, 3 is about", "23.33", ["20", "16.67", "25"], "(10 + 40 + 90) ÷ 6 = 140 ÷ 6."),
  m("If all the weights are equal, the weighted mean is the same as the", "ordinary average", ["largest value", "smallest value", "sum of the values"], "The common weight cancels."),
  m("All the weights of a weighted mean are tripled. The weighted mean", "does not change", ["becomes three times", "increases by 3", "becomes one third"], "3 cancels from the top and the bottom."),
  m("A weighted mean always lies", "between the smallest and the largest value", ["above the largest value", "below the smallest value", "exactly midway between them"], "It is pulled towards the values with more weight but never beyond them."),
  m("Marks of 70 (weight 2) and 90 (weight 3) give a weighted mean of", "82", ["80", "78", "84"], "(140 + 270) ÷ 5 = 82."),
  m("Food, service and ambience are rated 4, 5 and 3 with weights 2 : 1 : 2. The overall rating is", "3.8", ["4", "4.2", "3.6"], "(8 + 5 + 6) ÷ 5 = 3.8."),
  m("The values 5 and 15 have weighted mean 12.5. The ratio of their weights is", "1 : 3", ["3 : 1", "1 : 2", "5 : 15"], "(5w₁ + 15w₂) = 12.5(w₁ + w₂) gives w₂ = 3w₁."),
  m("Brahmagupta used the weighted mean to find the", "mean depth of an irregular pit", ["average age of a family", "speed of a planet", "profit of a shop"], "Depths were weighted by the lengths over which they occur."),
  m("10 g of 18 karat gold is melted with 5 g of 24 karat gold. The purity is", "20 karat", ["21 karat", "19 karat", "22 karat"], "(180 + 120) ÷ 15 = 20."),
  m("Meera has 1 g of gold bought at ₹15 thousand and buys 3 g more at ₹23 thousand per gram. Her average price per gram is", "₹21 thousand", ["₹19 thousand", "₹20 thousand", "₹23 thousand"], "(15 + 69) ÷ 4 = 21."),
  m("A person holding shares at an average price of ₹80 buys more at ₹80 each. The average price", "stays ₹80", ["rises", "falls", "doubles"], "The new value equals the old average."),
  // ── Charts ──
  m("To compare the families within one category most easily, a cluster column chart should have the clusters as", "categories", ["families", "totals", "percentages"], "Then the three families stand side by side for each category."),
  m("In a stacked bar chart the full length of one bar shows the", "total", ["largest part", "average", "percentage of the first part"], "The parts are joined end to end."),
  m("In a 100% stacked bar chart every bar", "has the same length", ["starts at a different point", "shows the actual total", "has the same pieces"], "Each bar is taken as 100%."),
  m("Which of these cannot be read from a 100% stacked bar chart alone?", "the actual total of each bar", ["the share of each part", "the largest part of a bar", "which bar has the larger share of a part"], "The totals are lost when everything is changed to per cent."),
  m("The main difficulty with a stacked bar chart is that", "middle pieces do not start from a common base", ["totals cannot be seen", "only two parts can be shown", "it needs percentages"], "Only the first piece of each bar starts at 0."),
  m("A 100% stacked bar chart is often easier than several pie charts because", "lengths are easier to compare than angles", ["it shows totals", "it uses fewer numbers", "it has no colours"], "Comparing angles in different pies is hard."),
  m("From the chart, the total number of items sold in February is", "80", ["25", "55", "100"], "25 pens + 25 books + 30 bags = 80.", "qc_q_sales"),
  m("From the chart, the most books were sold in", "March", ["January", "February", "all months equally"], "Books: 30, 25 and 40.", "qc_q_sales"),
  m("From the chart, the share of bags in the March sales is", "30%", ["10%", "40%", "50%"], "30 out of 100.", "qc_q_sales"),
  m("From the chart, the average number of items sold per month is", "80", ["60", "75", "90"], "(60 + 80 + 100) ÷ 3 = 80.", "qc_q_sales"),
  m("Which statement can be inferred from this chart?", "In School P more students walk than cycle", ["More students walk in School P than in School Q", "School Q has more students than School P", "Equal numbers use the bus in both schools"], "Only shares within the same school can be turned into a comparison of numbers.", "qc_q_travel"),
  m("From the chart, if School Q has 600 students, the number who come by bus is", "300", ["210", "180", "350"], "50% of 600 = 300.", "qc_q_travel"),
  m("From the chart, who has the higher average over the three subjects?", "Ravi", ["Meena", "both are equal", "it cannot be found"], "Ravi: 220 ÷ 3. Meena: 215 ÷ 3.", "qc_q_marks"),
  m("From the chart, the family with the largest total expenditure is", "Family A", ["Family B", "Family C", "all are equal"], "Its bar is the longest (₹8425).", "qc_stack_exp"),
  m("From the chart, the family that spends the smallest share on housing is", "Family C", ["Family A", "Family B", "all the same"], "About 13.5% against 23% and 24%.", "qc_pct_exp"),
  m("From the chart, the share of cooling in the electricity use changed from 2005 to 2025 as", "30% to 40%", ["40% to 30%", "36% to 11%", "12% to 23%"], "Read the cooling piece of both bars.", "qc_elec_pct"),
  m("Units used for cooling were 300 in 2005 and 800 in 2025. The 2025 use is about", "2.7 times the 2005 use", ["1.3 times the 2005 use", "5 times the 2005 use", "0.4 times the 2005 use"], "800 ÷ 300 ≈ 2.7. The share rose only from 30% to 40% because the total also doubled."),
  m("A stacked bar chart of how 24 hours are spent by four age groups is", "both a stacked and a 100% stacked bar chart", ["only a pie chart", "only a cluster chart", "neither kind"], "Every bar has the same real total, 24 hours."),
  m("In a time use chart sleep takes 25% of the day. The number of hours is", "6", ["4", "8", "25"], "25% of 24 = 6."),
  m("A stacked bar has total 180 and one piece of 45. In the 100% chart that piece is", "25%", ["45%", "18%", "40%"], "45 ÷ 180 × 100 = 25%."),
  m("A part is 25% of a total. In a pie chart its angle is", "90°", ["25°", "45°", "100°"], "25% of 360° = 90°."),
  m("To decide who won a triathlon from the three segment times, the better chart is the", "stacked bar chart", ["100% stacked bar chart", "pie chart for each athlete", "chart of swimming times only"], "The total time decides the winner."),
  // ── Competition style ──
  m("A car covers a distance at 30 km per h and returns at 60 km per h. Its average speed for the whole trip is", "40 km per h", ["45 km per h", "50 km per h", "35 km per h"], "2 × 30 × 60 ÷ (30 + 60) = 40."),
  m("In what ratio must tea at ₹30 per 100 g be mixed with tea at ₹50 per 100 g to get a blend costing ₹36?", "7 : 3", ["3 : 7", "5 : 3", "1 : 1"], "cheaper : dearer = (50 − 36) : (36 − 30) = 14 : 6 = 7 : 3."),
];
