import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./tdNotesA";

// Topics 32 to 36: the Competition Corner (beyond the textbook, from the teacher's notes) and the mind map.

export const TD_E: CTopic[] = [
  {
    id: "t32", category: "Competition", title: "Competition Corner: Key Formulas", heading: "Results Used Most Often",
    sub: "For competitive exams.",
    blocks: [
      { t: "table", head: ["Idea", "Formula or rule"], rows: [
        ["Mean", "Σx ÷ n, so Σx = n × mean (Σ means 'sum of')"], ["Mean with frequencies", "Σfx ÷ Σf"],
        ["Combined mean of two groups", "(n_{1}m_{1} + n_{2}m_{2}) ÷ (n_{1} + n_{2})"], ["Corrected mean", "(old sum − wrong value + correct value) ÷ n"],
        ["Median, n odd", "The ((n + 1) ÷ 2)th value in order"], ["Median, n even", "Average of the (n ÷ 2)th and (n ÷ 2 + 1)th values"],
        ["Mode", "The value that occurs most often"], ["Range", "Largest value − smallest value"],
        ["Mean of evenly spaced numbers", "(first + last) ÷ 2"], ["Mean of the first n natural numbers", "(n + 1) ÷ 2"],
        ["Average speed, equal distances at speeds a and b", "2ab ÷ (a + b), not (a + b) ÷ 2"],
      ] },
      { t: "ul", items: [
        "**Empirical relation:** for moderately skewed data, Mode ≈ 3 × Median − 2 × Mean.",
        "If every value x becomes ax + b (with a > 0), the new mean is a × (old mean) + b and the new median is a × (old median) + b.",
        "Adding or subtracting a number does **not** change the range. Multiplying every value by k (k > 0) multiplies the range by k.",
      ] },
    ],
  },
  {
    id: "t33", category: "Competition", title: "Competition Corner: Totals", heading: "Work with Sums",
    sub: "Examples 42 to 46.",
    blocks: [
      ex(42, "The mean of 5 numbers is 18. If one number is removed, the mean becomes 16. Find the removed number.", ["Sum of 5 numbers = 5 × 18 = 90", "Sum of 4 numbers = 4 × 16 = 64", "Removed number = 90 − 64 = 26"], "26"),
      ex(43, "Class A has 30 students with mean marks 60, and class B has 20 students with mean marks 70. Find the combined mean.", ["Combined mean = (30 × 60 + 20 × 70) ÷ 50", "= (1800 + 1400) ÷ 50 = 3200 ÷ 50 = 64"], "64"),
      { t: "dia", id: "td_combined" },
      ex(44, "The mean of 40 observations is 25. One value 35 was wrongly copied as 53. Find the correct mean.", ["Wrong sum = 40 × 25 = 1000", "Correct sum = 1000 − 53 + 35 = 982", "Correct mean = 982 ÷ 40 = 24.55"], "24.55"),
      ex(45, "The average age of 10 students is 15 years. When the teacher is included, the average becomes 16 years. Find the teacher's age.", ["Sum of the students' ages = 10 × 15 = 150", "Sum with the teacher = 11 × 16 = 176", "Teacher's age = 176 − 150 = 26"], "26 years"),
      ex(46, "A batsman has an average of 40 runs after 10 innings. How many runs must the batsman score in the 11th innings to raise the average to 42?", ["Runs so far = 10 × 40 = 400", "Needed total = 11 × 42 = 462", "Runs needed = 462 − 400 = 62"], "62 runs"),
    ],
  },
  {
    id: "t34", category: "Competition", title: "Competition Corner: Algebra", heading: "Use a Letter",
    sub: "Examples 47 to 50.",
    blocks: [
      ex(47, "The mean of x, x + 3, x + 5, x + 7 and x + 10 is 9. Find x.", ["Sum = 5x + 25", "5x + 25 = 5 × 9 = 45", "5x = 20, so x = 4"], "x = 4"),
      ex(48, "The mean of 10 numbers is 20. Each number is multiplied by 3 and then 5 is added. Find the new mean.", ["New mean = 3 × 20 + 5 = 65"], "65"),
      ex(49, "Find the median of the first 10 prime numbers.", ["2, 3, 5, 7, 11, 13, 17, 19, 23, 29", "Median = average of the 5th and 6th values = (11 + 13) ÷ 2 = 12"], "12"),
      ex(50, "Find the mean, median, mode and range of 3, 5, 5, 6, 7, 7, 7, 8.", ["Mean = 48 ÷ 8 = 6", "Median = (6 + 7) ÷ 2 = 6.5", "Mode = 7, which occurs 3 times", "Range = 8 − 3 = 5"], "Mean 6, median 6.5, mode 7, range 5"),
    ],
  },
  {
    id: "t35", category: "Competition", title: "Competition Corner: Speed and Mix", heading: "Weighted Averages",
    sub: "Examples 51 to 57.",
    blocks: [
      ex(51, "A car goes from A to B at 60 km per hour and returns at 40 km per hour. Find the average speed for the whole trip.", ["Average speed = 2 × 60 × 40 ÷ (60 + 40)", "= 4800 ÷ 100 = 48"], "48 km per hour (not 50)"),
      ex(52, "The mean of a distribution is 20 and the median is 22. Using the empirical relation, estimate the mode.", ["Mode ≈ 3 × median − 2 × mean", "= 3 × 22 − 2 × 20 = 66 − 40 = 26"], "About 26"),
      ex(53, "3 kg of rice costs ₹40 per kg and 2 kg costs ₹50 per kg. Find the average price per kg of the mixture.", ["Total cost = 3 × 40 + 2 × 50 = 220", "Total weight = 5 kg", "Average price = 220 ÷ 5 = 44"], "₹44 per kg"),
      ex(54, "The mean of 11 numbers is 35. The mean of the first 6 is 32 and of the last 6 is 37. Find the 6th number.", ["Sum of all eleven = 11 × 35 = 385", "Sum of the two groups of six = 192 + 222 = 414", "The 6th number is counted twice: 414 − 385 = 29"], "29"),
      ex(55, "The median of 12, 14, 18, x, 25, 30 (in order) is 20. Find x.", ["6 values: median = (18 + x) ÷ 2", "(18 + x) ÷ 2 = 20", "x = 22"], "x = 22"),
      ex(56, "Find the mean of all the odd numbers from 1 to 99.", ["They are evenly spaced", "Mean = (1 + 99) ÷ 2 = 50"], "50"),
      ex(57, "The average of 4 consecutive even numbers is 27. Find the largest of them.", ["Let them be n, n + 2, n + 4, n + 6", "Average = n + 3 = 27, so n = 24", "The numbers are 24, 26, 28, 30"], "30"),
    ],
  },
  {
    id: "t36", category: "Mind map", title: "Mind Map", heading: "The Chapter at a Glance",
    sub: "Revise everything on one page.",
    blocks: [{ t: "mindmap" }],
  },
];
