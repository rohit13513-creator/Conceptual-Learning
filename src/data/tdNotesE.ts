import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./tdNotesA";

// Topics 32 to 37: Practice Examples (42 to 51), the Competition Corner (examples 52 to 67) (beyond the textbook, from the teacher's notes) and the mind map.

export const TD_E: CTopic[] = [
  {
    id: "tprac", category: "Practice Examples", title: "Practice Examples", heading: "Seven Types of Questions on Mean, Median and Graphs",
    sub: "Each type has its method and examples from easy to hard.",
    blocks: [
      { t: "p", s: "These are the main types of questions on mean, median and graphs, each with its **method** and examples from easy to hard." },
      { t: "h", s: "Type 1: Finding the mean" },
      { t: "note", title: "Method", s: "mean = [sum of the values|number of values]." },
      ex(42, "Find the mean of 12, 15, 18, 21, 24.", ["Sum = 90", "Mean = [90|5]"], "18"),
      ex(43, "Find the mean of the first 10 even numbers.", ["2 + 4 + ... + 20 = 110", "Mean = [110|10]"], "11"),
      { t: "h", s: "Type 2: Finding the median" },
      { t: "note", title: "Method", s: "Arrange the values in order; take the middle value, or the average of the two middle values." },
      ex(44, "Find the median of 9, 3, 7, 5, 11.", ["Ordered: 3, 5, 7, 9, 11"], "7"),
      ex(45, "Find the median of 8, 2, 6, 4, 10, 12.", ["Ordered: 2, 4, 6, 8, 10, 12", "Median = [6 + 8|2]"], "7"),
      { t: "h", s: "Type 3: Finding a missing value" },
      { t: "note", title: "Method", s: "Total = mean × number of values; missing value = total − sum of the known values." },
      ex(46, "The mean of 6, 8, x, 12 is 9. Find x.", ["Total = 4 × 9 = 36", "6 + 8 + 12 = 26"], "x = 10"),
      { t: "h", s: "Type 4: Effect of a change on the mean" },
      { t: "note", title: "Method", s: "Adding k adds k to the mean; multiplying by k multiplies the mean by k." },
      ex(47, "The mean of some numbers is 14. Each is increased by 6. Find the new mean.", ["14 + 6 = 20"], "20"),
      ex(48, "The mean of some numbers is 7. Each is doubled. Find the new mean.", ["2 × 7 = 14"], "14"),
      { t: "h", s: "Type 5: Mean from a frequency table" },
      { t: "note", title: "Method", s: "mean = [Σfx|Σf]." },
      ex(49, "Marks 2, 3, 4, 5 have frequencies 3, 5, 8, 4. Find the mean.", ["Σfx = 6 + 15 + 32 + 20 = 73", "Σf = 20", "Mean = [73|20]"], "3.65"),
      { t: "h", s: "Type 6: Combined mean" },
      { t: "note", title: "Method", s: "Combined mean = [n_{1}m_{1} + n_{2}m_{2}|n_{1} + n_{2}]." },
      ex(50, "Group A: 20 students, mean 50. Group B: 30 students, mean 60. Find the combined mean.", ["[20 × 50 + 30 × 60|20 + 30] = [2800|50]"], "56"),
      { t: "h", s: "Type 7: Reading a line graph" },
      { t: "note", title: "Method", s: "Read the axes first, then the values; a steep rise or fall shows a fast change." },
      ex(51, "A line graph shows temperatures 18°, 22°, 27°, 31°, 29° for Monday to Friday. Find the largest rise between two days and the mean temperature.", ["Rises: 4°, 5°, 4°; largest = 5° (Tuesday to Wednesday)", "Mean = [127|5]"], "largest rise 5° (Tuesday to Wednesday); mean 25.4°"),
    ],
  },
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
      ex(52, "The mean of 5 numbers is 18. If one number is removed, the mean becomes 16. Find the removed number.", ["Sum of 5 numbers = 5 × 18 = 90", "Sum of 4 numbers = 4 × 16 = 64", "Removed number = 90 − 64 = 26"], "26"),
      ex(53, "Class A has 30 students with mean marks 60, and class B has 20 students with mean marks 70. Find the combined mean.", ["Combined mean = (30 × 60 + 20 × 70) ÷ 50", "= (1800 + 1400) ÷ 50 = 3200 ÷ 50 = 64"], "64"),
      { t: "dia", id: "td_combined" },
      ex(54, "The mean of 40 observations is 25. One value 35 was wrongly copied as 53. Find the correct mean.", ["Wrong sum = 40 × 25 = 1000", "Correct sum = 1000 − 53 + 35 = 982", "Correct mean = 982 ÷ 40 = 24.55"], "24.55"),
      ex(55, "The average age of 10 students is 15 years. When the teacher is included, the average becomes 16 years. Find the teacher's age.", ["Sum of the students' ages = 10 × 15 = 150", "Sum with the teacher = 11 × 16 = 176", "Teacher's age = 176 − 150 = 26"], "26 years"),
      ex(56, "A batsman has an average of 40 runs after 10 innings. How many runs must the batsman score in the 11th innings to raise the average to 42?", ["Runs so far = 10 × 40 = 400", "Needed total = 11 × 42 = 462", "Runs needed = 462 − 400 = 62"], "62 runs"),
    ],
  },
  {
    id: "t34", category: "Competition", title: "Competition Corner: Algebra", heading: "Use a Letter",
    sub: "Examples 47 to 50.",
    blocks: [
      ex(57, "The mean of x, x + 3, x + 5, x + 7 and x + 10 is 9. Find x.", ["Sum = 5x + 25", "5x + 25 = 5 × 9 = 45", "5x = 20, so x = 4"], "x = 4"),
      ex(58, "The mean of 10 numbers is 20. Each number is multiplied by 3 and then 5 is added. Find the new mean.", ["New mean = 3 × 20 + 5 = 65"], "65"),
      ex(59, "Find the median of the first 10 prime numbers.", ["2, 3, 5, 7, 11, 13, 17, 19, 23, 29", "Median = average of the 5th and 6th values = (11 + 13) ÷ 2 = 12"], "12"),
      ex(60, "Find the mean, median, mode and range of 3, 5, 5, 6, 7, 7, 7, 8.", ["Mean = 48 ÷ 8 = 6", "Median = (6 + 7) ÷ 2 = 6.5", "Mode = 7, which occurs 3 times", "Range = 8 − 3 = 5"], "Mean 6, median 6.5, mode 7, range 5"),
    ],
  },
  {
    id: "t35", category: "Competition", title: "Competition Corner: Speed and Mix", heading: "Weighted Averages",
    sub: "Examples 51 to 57.",
    blocks: [
      ex(61, "A car goes from A to B at 60 km per hour and returns at 40 km per hour. Find the average speed for the whole trip.", ["Average speed = 2 × 60 × 40 ÷ (60 + 40)", "= 4800 ÷ 100 = 48"], "48 km per hour (not 50)"),
      ex(62, "The mean of a distribution is 20 and the median is 22. Using the empirical relation, estimate the mode.", ["Mode ≈ 3 × median − 2 × mean", "= 3 × 22 − 2 × 20 = 66 − 40 = 26"], "About 26"),
      ex(63, "3 kg of rice costs ₹40 per kg and 2 kg costs ₹50 per kg. Find the average price per kg of the mixture.", ["Total cost = 3 × 40 + 2 × 50 = 220", "Total weight = 5 kg", "Average price = 220 ÷ 5 = 44"], "₹44 per kg"),
      ex(64, "The mean of 11 numbers is 35. The mean of the first 6 is 32 and of the last 6 is 37. Find the 6th number.", ["Sum of all eleven = 11 × 35 = 385", "Sum of the two groups of six = 192 + 222 = 414", "The 6th number is counted twice: 414 − 385 = 29"], "29"),
      ex(65, "The median of 12, 14, 18, x, 25, 30 (in order) is 20. Find x.", ["6 values: median = (18 + x) ÷ 2", "(18 + x) ÷ 2 = 20", "x = 22"], "x = 22"),
      ex(66, "Find the mean of all the odd numbers from 1 to 99.", ["They are evenly spaced", "Mean = (1 + 99) ÷ 2 = 50"], "50"),
      ex(67, "The average of 4 consecutive even numbers is 27. Find the largest of them.", ["Let them be n, n + 2, n + 4, n + 6", "Average = n + 3 = 27, so n = 24", "The numbers are 24, 26, 28, 30"], "30"),
    ],
  },
  {
    id: "t36", category: "Mind map", title: "Mind Map", heading: "The Chapter at a Glance",
    sub: "Revise everything on one page.",
    blocks: [{ t: "mindmap" }],
  },
];
