import type { QuizQuestion } from "../types-custom";

// Self Assessment: Class IX Maths, How Quantities Combine: Understanding Data. 60 multiple-choice questions in 60 minutes:
// averages, combining groups, mixtures, the weighted mean, cluster, stacked and 100% stacked charts, chart reading,
// competition style sums and 10 assertion and reason questions. A slash is not used.
// Each ordinary question is written with the right answer first and placed at the position in POSITION.

const POSITION = [
  1, 3, 0, 2, 2, 0, 3, 1, 3, 1, 2, 0, 0, 2, 1, 3, 2, 0, 3, 1, 1, 3, 0, 2, 3,
  1, 2, 0, 0, 2, 3, 1, 2, 3, 0, 1, 1, 0, 3, 2, 0, 1, 2, 3, 3, 2, 1, 0, 2, 3,
];

let n = 0;
let k = 0;
const q = (question: string, right: string, wrong: string[], explanation: string, diagram?: string): QuizQuestion => {
  const at = POSITION[k++];
  const options = [...wrong];
  options.splice(at, 0, right);
  return { id: ++n, question, options, correctAnswer: at, explanation, diagram };
};
const AR = ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is NOT the correct explanation of A", "A is true but R is false", "A is false but R is true"];
const ar = (question: string, correct: number, explanation: string): QuizQuestion => ({ id: ++n, question, options: AR, correctAnswer: correct, explanation });

export const QC9_SELF_ASSESSMENT: QuizQuestion[] = [
  // ── Averages and groups ──
  q("The average of 12 values is 7.5. Their sum is", "90", ["84", "19.5", "96"], "12 × 7.5 = 90."),
  q("The average of five numbers is 24. Four of them are 20, 22, 26 and 30. The fifth is", "22", ["24", "20", "26"], "120 − 98 = 22."),
  q("Group X has 15 values averaging 20 and group Y has 5 values averaging 40. The combined average is", "25", ["30", "35", "28"], "(300 + 200) ÷ 20 = 25."),
  q("Which student’s reasoning is correct for groups of sizes 40 and 10?", "Add the two totals and divide by 50", ["Add the two averages and divide by 2", "Take the bigger average", "Divide the sum of the averages by 50"], "Totals divided by the total number of values."),
  q("The combined average of two groups with averages 60 and 80 is 65. Which group is bigger?", "the group averaging 60", ["the group averaging 80", "both are equal", "it cannot be decided"], "The mean is nearer to the value with more weight."),
  q("The average of 10 numbers is 23. If each number is increased by 4, the new average is", "27", ["23", "63", "27.4"], "The total rises by 40, so the average rises by 4."),
  q("The average of 11 players’ ages is 25. One aged 30 is replaced by one aged 19. The new average is", "24", ["26", "23", "25"], "25 + (19 − 30) ÷ 11 = 24."),
  q("After 7 tests Isha averages 71. What must she score in the 8th to average 73?", "87", ["73", "75", "89"], "8 × 73 − 7 × 71 = 584 − 497 = 87."),
  q("The average rainfall per day was 2 mm for 10 days and 7 mm for 15 days. The average for the 25 days is", "5 mm", ["4.5 mm", "9 mm", "4 mm"], "(20 + 105) ÷ 25 = 5."),
  // ── Mixtures ──
  q("In 600 g of a 7% salt solution the mass of salt is", "42 g", ["7 g", "4.2 g", "70 g"], "7% of 600 g."),
  q("100 mL of 30% and 400 mL of 5% solutions are mixed. The concentration is", "10%", ["17.5%", "35%", "12%"], "(30 + 20) ÷ 500 = 10%."),
  q("Two liquids of 18% and 26% strength are mixed. Which strength is possible?", "23%", ["16%", "28%", "44%"], "It must lie between 18% and 26%."),
  q("How much water must be added to 8 L of 15% solution to get a 10% solution?", "4 L", ["12 L", "5 L", "2 L"], "Salt 1.2 L = 10% of 12 L."),
  q("A 200 g solution has 8% sugar. 50 g of sugar is added. The new concentration is", "26.4%", ["33%", "29%", "25%"], "Sugar 66 g in 250 g = 26.4%."),
  q("Equal amounts of three juices with 10%, 15% and 29% pulp are mixed. The pulp content is", "18%", ["15%", "54%", "17%"], "Equal amounts: (10 + 15 + 29) ÷ 3 = 18."),
  q("x kg of 30% alloy and 20 kg of 55% alloy give a 40% alloy. Then x is", "30", ["20", "25", "40"], "0.3x + 11 = 0.4(x + 20), so x = 30."),
  // ── Weighted mean ──
  q("The weighted mean of 6 and 12 with weights 5 and 1 is", "7", ["9", "11", "8"], "(30 + 12) ÷ 6 = 7."),
  q("Weights 4, 6, 10 give the same weighted mean as the weights", "2, 3, 5", ["5, 7, 11", "1, 2, 3", "10, 6, 4"], "Only the ratio of the weights matters."),
  q("Marks 50, 60, 80 are combined in the ratio 1 : 1 : 2. The result is", "67.5", ["63.33", "70", "65"], "(50 + 60 + 160) ÷ 4 = 67.5."),
  q("Which expression gives the percentage for 18 out of 20 and 30 out of 50 with equal weights?", "(90 + 60) ÷ 2", ["(18 + 30) ÷ 2", "(18 + 30) ÷ 100 × 2", "(18 + 30) ÷ 70 × 2"], "Change each to a percentage first: 90 and 60."),
  q("Values 2, 4, 9 have weights 3, 2, 1. The weighted mean is", "23 ÷ 6, about 3.83", ["5", "about 6.2", "about 4.5"], "(6 + 8 + 9) ÷ 6 = 23 ÷ 6."),
  q("The weight on the largest value is increased while the others stay. The weighted mean", "increases", ["decreases", "stays the same", "becomes the largest value"], "The mean moves towards the value that gains weight."),
  q("A weighted mean of 12 and 20 is 18. The weights are in the ratio", "1 : 3", ["3 : 1", "1 : 1", "2 : 3"], "20 is nearer: (12 × 1 + 20 × 3) ÷ 4 = 18."),
  q("A pool has 10 m of depth 2 m and 30 m of depth 4 m along its length. The mean depth is", "3.5 m", ["3 m", "6 m", "2.5 m"], "(20 + 120) ÷ 40 = 3.5."),
  q("9 g of gold at 12 varṇa is melted with 3 g at 16 varṇa. The purity is", "13 varṇa", ["14 varṇa", "15 varṇa", "12.5 varṇa"], "(108 + 48) ÷ 12 = 13."),
  // ── Charts ──
  q("Which chart shows each part and the total for each of several families?", "stacked bar chart", ["100% stacked bar chart", "pie chart", "a list of percentages"], "The full length gives the total and the pieces give the parts."),
  q("Which chart is best to compare the share spent on food by families with very different incomes?", "100% stacked bar chart", ["stacked bar chart", "table of totals", "chart of incomes only"], "Shares are compared on bars of equal length."),
  q("In which chart are bars placed side by side?", "cluster column chart", ["stacked column chart", "100% stacked chart", "pie chart"], "Side by side bars form clusters."),
  q("In a stacked bar, a piece runs from 40 to 95 on the axis. Its value is", "55", ["95", "40", "135"], "95 − 40 = 55."),
  q("A bar of total 250 has pieces 50, 125 and 75. In a 100% chart the pieces are", "20%, 50%, 30%", ["50%, 125%, 75%", "25%, 50%, 25%", "20%, 55%, 25%"], "Each divided by 250."),
  q("Two bars in a 100% chart each show 40% for sports. Which is true?", "The numbers for sports may be different", ["The numbers for sports are equal", "The totals are equal", "Sports is the largest part in both"], "The totals behind the bars may differ."),
  q("From the chart, the total of all items sold in the three months is", "240", ["200", "100", "220"], "60 + 80 + 100.", "qc_q_sales"),
  q("From the chart, the month with the highest share of bags is", "February", ["January", "March", "all equal"], "10 of 60, 30 of 80 and 30 of 100.", "qc_q_sales"),
  q("From the chart, books as a share of all items sold in January are", "50%", ["30%", "33%", "60%"], "30 books out of 60 items.", "qc_q_sales"),
  q("If School P has 400 students, how many use a cycle or a bus?", "240", ["160", "100", "140"], "25% + 35% = 60% of 400.", "qc_q_travel"),
  q("Which cannot be found from this chart alone?", "how many students School Q has", ["the share that walks in School P", "the most used way in School Q", "whether more in P cycle than walk"], "A 100% chart has no totals.", "qc_q_travel"),
  q("From the chart, the sum of Ravi’s marks is", "220", ["215", "230", "200"], "80 + 65 + 75.", "qc_q_marks"),
  q("From the chart, the family that spends most on healthcare is", "Family A", ["Family B", "Family C", "B and C equally"], "Family A spends ₹1770 on healthcare.", "qc_cluster_cat"),
  q("From the chart, about what share of wickets taken overseas came from Tests?", "59%", ["32%", "45%", "74%"], "172 of 292 ≈ 59%.", "qc_wk_home"),
  q("From the chart, the approximate number of species on the list rose from 2007 to 2016 by about", "4,800", ["12,600", "2,800", "7,800"], "12,630 − 7,851 = 4,779.", "qc_iucn"),
  q("From the chart, in 2025 the share of kitchen appliances in electricity use was", "23%", ["12%", "26%", "46%"], "Read the piece for kitchen appliances in the 2025 bar.", "qc_elec_pct"),
  // ── Competition style ──
  q("A man walks to a place at 4 km per h and returns at 6 km per h. His average speed is", "4.8 km per h", ["5 km per h", "5.2 km per h", "2.4 km per h"], "2 × 4 × 6 ÷ 10 = 4.8."),
  q("Rice at ₹36 and ₹48 per kg is mixed to cost ₹40 per kg. The ratio cheaper : dearer is", "2 : 1", ["1 : 2", "3 : 4", "4 : 3"], "(48 − 40) : (40 − 36) = 8 : 4."),
  q("The average of 5 consecutive even numbers is 30. The largest is", "34", ["32", "36", "38"], "They are 26, 28, 30, 32, 34."),
  q("The average of 30 students’ marks is 52. The average of the 20 who passed is 60. The average of the rest is", "36", ["44", "40", "48"], "(1560 − 1200) ÷ 10 = 36."),
  q("The average of 6 numbers is 15. The average of the first four is 12. The average of the other two is", "21", ["18", "27", "13.5"], "(90 − 48) ÷ 2 = 21."),
  q("Milk and water in a can are in the ratio 4 : 1. In a second can they are 2 : 3. Equal amounts are mixed. Milk is", "60%", ["50%", "80%", "40%"], "(80% + 40%) ÷ 2 = 60%."),
  q("A trader mixes 6 kg at ₹50 per kg and 4 kg at ₹75 per kg and sells at ₹72 per kg. His profit per kg is", "₹12", ["₹22", "₹9.50", "₹60"], "Cost = (300 + 300) ÷ 10 = ₹60."),
  q("Adding which value to 8, 10, 12 leaves the average unchanged?", "10", ["0", "30", "4"], "A new value equal to the old average keeps it."),
  q("If every value and every weight in a weighted mean is doubled, the weighted mean", "doubles", ["stays the same", "becomes four times", "becomes half"], "Doubling the weights does nothing; doubling the values doubles the mean."),
  // ── Assertion and reason ──
  ar("A: The combined average of two groups lies between the two group averages. R: The combined average is a weighted mean of the group averages with positive weights.", 0, "R explains A."),
  ar("A: Averaging two averages is always wrong. R: Groups may have different sizes.", 3, "A is false, since it is right when the sizes are equal. R is true."),
  ar("A: Tripling all weights leaves the weighted mean unchanged. R: The common factor cancels from the numerator and the denominator.", 0, "R explains A."),
  ar("A: Adding water to a salt solution does not change the amount of salt. R: Adding water raises the concentration of salt.", 2, "A is true. R is false: the concentration falls."),
  ar("A: Mixing 12% and 20% solutions cannot give 25%. R: A mixture of two solutions always has strength exactly midway between them.", 2, "A is true. R is false: it is midway only for equal quantities."),
  ar("A: A stacked bar chart shows totals. R: A cluster column chart places bars side by side.", 1, "Both are true, but R does not explain A."),
  ar("A: A 100% stacked bar chart does not show actual totals. R: Every bar in it is drawn with the same length.", 0, "R explains A."),
  ar("A: A larger percentage always means a larger number. R: A percentage compares a part with its own total.", 3, "A is false when the totals differ. R is true."),
  ar("A: Time use by age group can be drawn as a stacked chart which is also a 100% chart. R: Each age group’s day totals 24 hours.", 0, "R explains A."),
  ar("A: Average speed for equal distances is less than the simple average of two different speeds. R: A pie chart divides a full angle in proportion to the parts.", 1, "Both are true, but R has nothing to do with A."),
];
