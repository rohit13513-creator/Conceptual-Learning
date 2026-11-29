import type { CTopic } from "./carbonNotesTypes";
import { ex, more, cells } from "./tdNotesA";
import { MARKS, SUBJECTS } from "./tdData";

// Topics 9 to 17: finding unknown values, frequencies, spreadsheets and more problems on mean and median.

export const TD_B: CTopic[] = [
  {
    id: "t9", category: "Unknown", title: "Finding the Unknown", heading: "From the Mean to the Total",
    sub: "A smudged weight and a wrong count.",
    blocks: [
      { t: "p", s: "If the mean and the number of values are known, the **total** is known." },
      { t: "eq", lines: ["Sum = mean × number of values"] },
      ex(6, "Coach Balwan noted the weights (kg) of 10 wrestlers: 42, 40, 39, 33, 48, 38, 42, 35, 32 and one smudged value. The mean is 39.2 kg. Find the missing weight.",
        ["Let the missing weight be w kg", "(42 + 40 + 39 + 33 + 48 + 38 + 42 + 35 + 32 + w) ÷ 10 = 39.2", "349 + w = 392", "w = 43"], "43 kg"),
      ex(7, "Venkayya's 15 coconut trees gave an average of 25.6 coconuts per tree. One tree's count was written 3 more than the actual. Find the correct average.",
        ["Total written = 25.6 × 15 = 384", "Correct total = 384 − 3 = 381", "Correct average = 381 ÷ 15 = 25.4"], "25.4 coconuts per tree"),
    ],
  },
  {
    id: "t10", category: "Unknown", title: "Missing Dot and Unknown Number", heading: "Balance or Add Up",
    sub: "Examples 8 to 11.",
    blocks: [
      { t: "dia", id: "td_missing_q" },
      ex(8, "A dot plot shows the values 4, 7, 8, 8, 9, 9, 9, 9, 9, 11 and the mean 9, but one dot is missing. Find the missing value.",
        ["Distances below 9: 5 + 2 + 1 + 1 = 9", "Distance above 9: 11 − 9 = 2", "The missing value must add 9 − 2 = 7 on the right", "Missing value = 9 + 7 = 16", "Check: sum = 83 + 16 = 99, and 99 ÷ 11 = 9"], "16"),
      { t: "dia", id: "td_missing" },
      ex(9, "The mean of 8, 13, 10, 4, 5, 20, y, 10 is 10.375. Find y.", ["Sum = 10.375 × 8 = 83", "8 + 13 + 10 + 4 + 5 + 20 + 10 = 70", "70 + y = 83, so y = 13"], "y = 13"),
      ex(10, "The mean of 15 values is 134. Find their sum.", ["Sum = mean × number of values", "= 134 × 15 = 2010"], "2010"),
      ex(11, "24 students had an average height of 150.2 cm measured with shoes on. The shoes add 1 cm. Should all be measured again? What is the correct average?",
        ["(i) No need to measure again: every height is 1 cm too much", "Subtracting 1 from every value subtracts 1 from the mean", "(ii) Correct average = 150.2 − 1 = 149.2 cm"], "149.2 cm"),
    ],
  },
  {
    id: "t11", category: "Frequencies", title: "Mean with Frequencies", heading: "When Values Repeat",
    sub: "The family size of a class.",
    blocks: [
      { t: "key", title: "Frequency", s: "The **frequency** of a value is the number of times it occurs in the data." },
      { t: "eq", lines: ["Mean = [sum of (value × frequency)|sum of frequencies]"] },
      { t: "note", title: "Common mistake", s: "Adding only the different values, (3 + 4 + ... + 10) ÷ 8 = 6.5, ignores the frequencies." },
      { t: "table", head: ["Family size", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Frequency", "3", "11", "9", "7", "3", "1", "1", "1"]] },
      { t: "dia", id: "td_family" },
      ex(12, "Find the mean family size of the class from the table.",
        ["Sum = (3 × 3) + (4 × 11) + (5 × 9) + (6 × 7) + (7 × 3) + (8 × 1) + (9 × 1) + (10 × 1)", "= 9 + 44 + 45 + 42 + 21 + 8 + 9 + 10 = 188", "Number of students = 3 + 11 + 9 + 7 + 3 + 1 + 1 + 1 = 36", "Mean = 188 ÷ 36 ≈ 5.22"], "About 5.22"),
    ],
  },
  {
    id: "t12", category: "Frequencies", title: "Median from a Frequency Table", heading: "Count Up to the Middle",
    sub: "Cumulative frequency.",
    blocks: [
      { t: "p", s: "Add the frequencies one after another (**cumulative frequency**) until the middle position is reached." },
      { t: "table", head: ["Value", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Frequency", "3", "11", "9", "7", "3", "1", "1", "1"], ["Cumulative", "3", "14", "23", "30", "33", "34", "35", "36"]] },
      ex(13, "Find the median family size from the same table.",
        ["36 values, so the median is the average of the 18th and 19th values", "Cumulative frequencies: 3, then 14, then 23", "Positions 15 to 23 are all 5, so the 18th and 19th values are 5"], "Median 5"),
    ],
  },
  {
    id: "t13", category: "Spreadsheets", title: "Spreadsheets and Cells", heading: "Rows, Columns and Cells",
    sub: "Sudhakar's marks sheet.",
    blocks: [
      { t: "ul", items: [
        "**Spreadsheet:** a computer application like a digital notebook, made of rows and columns of small boxes called **cells**.",
        "Columns are labelled A, B, C, ... and rows are labelled 1, 2, 3, ...",
        cells("A cell is named by its column and row, for example E5. A cell can hold text, a number or a formula."),
        "Examples are Microsoft Excel, Google Sheets and LibreOffice Calc.",
        "In Sudhakar's sheet, column A has the names and columns B to G have the marks. Row 1 has the headings and rows 2 to 23 the 22 students.",
      ] },
      { t: "dia", id: "td_sheet" },
      { t: "table", head: ["Row", "Name", ...SUBJECTS], rows: MARKS.map(([name, m], i) => [String(i + 2), name, ...m.map(String)]) },
      ex(14, cells("Answer from the marks table: (i) Which cell has Farooq's Maths marks? (ii) What is in cell B7? (iii) In which subjects did Ashwin score more than 30?"),
        [cells("(i) Maths is column E and Farooq is in row 5: cell E5 (42 marks)"), cells("(ii) Column B is Odia and row 7 is Gowri: Gowri's Odia marks, 27"), "(iii) Ashwin: Odia 29, Telugu 31, English 33, Maths 34, Social Science 30, Science 28", "30 is not more than 30"], cells("(i) E5 (ii) 27 (iii) Telugu, English and Maths")),
    ],
  },
  {
    id: "t14", category: "Spreadsheets", title: "Formulas: SUM and AVERAGE", heading: "Let the Computer Add",
    sub: "Ranges and formulas.",
    blocks: [
      { t: "ul", items: [
        cells("**Range:** a block of cells written as Start:End. B3:G3 is Nagesh's marks in all subjects, and D2:D6 is the English marks of the first five students."),
        "**=SUM(range)** adds all the values in the range.",
        "**=AVERAGE(range)** finds the mean of the values in the range.",
        cells("=SUM(B3:G3) gives Nagesh's total, and =AVERAGE(B7:D7) gives Gowri's average in Odia, Telugu and English."),
      ] },
      { t: "dia", id: "td_formulas" },
      ex(15, "Write the formula for the class average in Science. Is the class average in Odia more than in Telugu?",
        [cells("Science marks are in G2 to G23: =AVERAGE(G2:G23)"), cells("Odia: =AVERAGE(B2:B23) = 687 ÷ 22 ≈ 31.23"), cells("Telugu: =AVERAGE(C2:C23) = 739 ÷ 22 ≈ 33.59")], cells("=AVERAGE(G2:G23). No, the Odia average is less than the Telugu average")),
      { t: "table", head: ["Subject", "Formula", "Class average"], rows: [["Odia", "B", "31.23"], ["Telugu", "C", "33.59"], ["English", "D", "32.64"], ["Maths", "E", "34.14"], ["Social Science", "F", "31.36"], ["Science", "G", "33.14"]].map(([s, c, a]) => [s, cells(`=AVERAGE(${c}2:${c}23)`), a]) },
      { t: "p", s: cells("A student's total is found with a formula like =SUM(B2:G2) in column H, copied down for every row. Ratna's total is 200, Aishwarya's 273 (the highest) and Shravan's 102 (the lowest).") },
    ],
  },
  {
    id: "t15", category: "Practice", title: "Number Lists and Song Plots", heading: "Means Without Heavy Work",
    sub: "Examples 16 and 17.",
    blocks: [
      ex(16, "Find the mean of (i) the first 50 natural numbers (ii) the first 50 odd numbers (iii) the first 50 multiples of 4. What pattern appears?",
        ["(i) Sum = 50 × 51 ÷ 2 = 1275, mean = 1275 ÷ 50 = 25.5", "(ii) Sum of the first 50 odd numbers = 50 × 50 = 2500, mean = 50", "(iii) These are 4 times 1, 2, ..., 50, so the mean = 4 × 25.5 = 102", "For evenly spaced numbers, mean = (first + last) ÷ 2"], "25.5, 50 and 102"),
      { t: "dia", id: "td_songs" },
      ex(17, "The dot plots A, B and C show song lengths in minutes. Which one has a mean of 5.57 minutes?",
        ["In B and C all values are 5 or less, so their means cannot be more than 5", "So the answer is A, whose values are all 5 or more", "Check: A = 5, 5, 5.25, 5.5, 5.75, 6, 6.5; sum = 39", "39 ÷ 7 ≈ 5.57"], "Album A"),
    ],
  },
  {
    id: "t16", category: "Practice", title: "Median Puzzles", heading: "Include, Remove and Decide",
    sub: "Examples 18 to 20.",
    blocks: [
      ex(18, "Find the median of 8, 10, 19, 23, 26, 34, 40, 41, 41, 48, 51, 55, 70, 84, 91, 92. Then find (i) one value (ii) two values that can be included, and (iii) one value that can be removed, without changing the median.",
        ["16 values: median = average of the 8th and 9th = (41 + 41) ÷ 2 = 41", "(i) With 17 values the median is the 9th, which stays 41 for any value", "(ii) With 18 values the median stays 41 if one value is 41 or less and the other is 41 or more, for example 10 and 90", "(iii) With 15 values the median is the 8th, which stays 41 whichever value is removed"], "Median 41; (i) any value (ii) one on each side (iii) any value"),
      ex(19, "Say whether each statement is always, sometimes or never true: (i) Removing a value less than the median decreases the median. (ii) Including a value less than the mean decreases the mean. (iii) Including any 4 values does not affect the median. (iv) Including 4 values less than the median increases the median.",
        ["(i) Never: removing a smaller value can only raise the median or keep it (1, 2, 3 becomes 2, 3 with median 2.5)", "(ii) Always: a value below the mean pulls the balancing point down", "(iii) Sometimes: 2 values below and 2 above keep it; 4 large values raise it", "(iv) Never: smaller values can only lower the median or keep it"], "(i) never (ii) always (iii) sometimes (iv) never"),
      ex(20, "Which of 10, 25, 40, 100, 29, 47, 30 could be p, if the median of 12, 47, 8, 73, 18, 35, 39, 8, 29, 25, p is 29?",
        ["Without p, in order: 8, 8, 12, 18, 25, 29, 35, 39, 47, 73", "With p there are 11 values, so the median is the 6th", "If p < 29, the 6th value is 25 or p, not 29", "If p ≥ 29, the 6th value is 29"], "40, 100, 29, 47 or 30 (not 10 or 25)"),
    ],
  },
  {
    id: "t17", category: "Practice", title: "Cycle Rides and Darts", heading: "Big Data from Small Tables",
    sub: "Examples 21 and 22.",
    blocks: [
      { t: "table", head: ["Rides", "0", "1", "2", "3", "4", "5", "6", "7", "8", "10"], rows: [["Students", "3", "1", "4", "7", "7", "5", "4", "6", "3", "2"]] },
      { t: "dia", id: "td_rides" },
      ex(21, "Find (i) the mean (ii) the median number of rides of the 42 students. (iii) Which statements are valid: (a) everyone cycled at least once (b) almost everyone cycled a few times (c) some students cycled more than once on some days (d) exactly 5 students cycled more than once on some days? (e) If everyone rides once more next week, find the new mean and median.",
        ["(i) Sum = 0 + 1 + 8 + 21 + 28 + 25 + 24 + 42 + 24 + 20 = 193; mean = 193 ÷ 42 ≈ 4.6", "(ii) Median = average of the 21st and 22nd values; the count reaches 15 at 3 rides and 22 at 4 rides, so the median is 4", "(a) Not valid: 3 students rode 0 times", "(b) Valid: 39 of the 42 rode at least once, most of them 2 to 7 times", "(c) Valid: 5 students rode 8 or 10 times, more than the 7 days of a week", "(d) Not valid: at least these 5 did, but others may also have ridden twice on one day", "(e) Every value + 1: mean ≈ 5.6 and median 5"], "Mean about 4.6, median 4; (b) and (c) are valid; new mean 5.6, median 5"),
      { t: "table", head: ["Throws", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Students", "1", "0", "0", "1", "4", "9", "12", "15", "10", "10"]] },
      { t: "dia", id: "td_darts" },
      ex(22, "Describe the dart throwing data using its minimum, maximum, mean and median.",
        ["Number of students = 62", "Sum = 1 + 4 + 20 + 54 + 84 + 120 + 90 + 100 = 473", "Minimum 1, maximum 10", "Mean = 473 ÷ 62 ≈ 7.63 throws", "Median = average of the 31st and 32nd values; the count is 27 up to 7 throws and 42 up to 8, so the median is 8"], "Min 1, max 10, mean about 7.63, median 8: most students needed many throws"),
      more("Find the mode of the dart data.", ["The mode is the value that occurs most often", "8 throws occurs 15 times"], "Mode 8"),
    ],
  },
];
