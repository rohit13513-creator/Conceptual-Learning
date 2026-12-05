import { arSet } from "./arHelper";

// 20 assertion and reason questions: Class IX Maths, How Quantities Combine: Understanding Data. No slash is used.

export const QC9_ASSERTION_REASON = arSet([
  ["The combined average of two groups of different sizes is not, in general, the simple average of the two averages.", "The simple average of the averages gives both groups the same importance.", "A", "R explains A."],
  ["If two groups have the same number of values, the average of their averages equals the combined average.", "The average of the averages of any two groups equals the combined average.", "C", "A is true. R is false: it fails for groups of different sizes."],
  ["The combined average of 30 students averaging 72 and 25 students averaging 76 is nearer to 72.", "The group of 30 students is larger than the group of 25.", "A", "The mean moves towards the value with the larger weight."],
  ["If all weights are doubled, the weighted mean is doubled.", "Doubling the weights multiplies both the top and the bottom of the weighted mean by 2.", "D", "A is false: the mean does not change. R is true."],
  ["Adding 1 to every weight can change the weighted mean.", "Adding the same number to every weight never changes the ratio of the weights.", "C", "A is true. R is false: weights 1 and 3 become 2 and 4, a different ratio."],
  ["A weighted mean of 60, 64 and 73 can be 75.", "A weighted mean lies between the smallest and the largest value.", "D", "75 is larger than 73, so A is false. R is true."],
  ["Mixing a 10% solution and a 20% solution in equal quantities gives a 15% solution.", "For equal quantities the concentration of the mixture is the simple average.", "A", "R explains A."],
  ["Mixing 500 mL of 10% and 200 mL of 20% drink gives less than 15%.", "The larger quantity comes from the weaker drink.", "A", "The mean is pulled towards the part with more quantity."],
  ["Dead Sea water and groundwater can be mixed to get the salinity of purified water.", "A mixture lies between the concentrations of the liquids mixed.", "D", "Both liquids are saltier than purified water, so A is false. R is true."],
  ["Adding pure water to a spiced drink lowers its concentration.", "Adding pure water reduces the amount of spice in the drink.", "C", "A is true. R is false: the amount of spice stays the same while the total grows."],
  ["Stacked bar charts are useful for comparing totals.", "In a stacked bar only the first piece starts at zero.", "B", "Both are true. Totals are easy because the full length shows them, which R does not say."],
  ["It is harder to compare middle pieces in a stacked bar chart than in a cluster chart.", "Middle pieces of stacked bars do not start from a common base.", "A", "R explains A."],
  ["A 100% stacked bar chart can be used to compare the actual number of flowers in two gardens.", "Every bar of a 100% stacked bar chart has the same length.", "D", "A is false because the totals are hidden. R is true."],
  ["A stacked bar chart can be changed into a 100% stacked bar chart.", "A stacked bar chart gives the value of every part and the total of every bar.", "A", "R explains A."],
  ["A 100% stacked bar chart alone cannot be changed back into a stacked bar chart.", "Many different totals give the same percentages.", "A", "R explains A."],
  ["A stacked chart of how 24 hours are spent by different age groups is also a 100% stacked chart.", "The share of a day spent on an activity can also be shown in a pie chart.", "B", "Both are true. The reason A holds is that every bar has the same total of 24 hours."],
  ["In a cluster column chart the clusters may be either the categories or the families.", "The choice depends on which comparison we want to make easy.", "B", "Both are true. R tells how to choose, not why both arrangements are possible."],
  ["A percentage of schools with playgrounds does not tell which state has the most schools with playgrounds.", "A percentage of schools with playgrounds can never be more than 100.", "B", "Both are true. A holds because the number of schools in each state is not given, which R does not say."],
  ["The average speed for equal distances at 40 km per h and 60 km per h is 50 km per h.", "More time is spent travelling at the lower speed.", "D", "The average is 48 km per h, so A is false. R is true."],
  ["If a new value equal to the old average is included, the average does not change.", "The total increases by the old average and the number of values increases by 1.", "A", "(nA + A) ÷ (n + 1) = A, so R explains A."],
]);
