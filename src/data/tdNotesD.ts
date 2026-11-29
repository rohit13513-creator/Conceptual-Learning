import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./tdNotesA";

// Topics 26 to 31: further problems (examples 29 to 41) and the summary.

export const TD_D: CTopic[] = [
  {
    id: "t26", category: "Further", title: "Mean Grids and Making Data", heading: "Build Data to Order",
    sub: "Examples 29 and 30.",
    blocks: [
      ex(29, "Fill a 3 × 3 grid with 9 different numbers so that the average along every row, column and diagonal is 10. Can it be done in another way?",
        ["An average of 10 for 3 numbers means each line must add up to 30", "(i) Rows 7, 14, 9; then 12, 10, 8; then 11, 6, 13", "(ii) Rows 6, 15, 9; then 13, 10, 7; then 11, 5, 14 also work", "The centre must be 10, since the magic sum is 3 times the centre"], "Yes, in more than one way"),
      { t: "dia", id: "td_grids" },
      ex(30, "Give two examples each of: (i) 3 numbers with mean 8 (ii) 4 numbers with median 15.5 (iii) 5 numbers with mean 13.6 (iv) 6 numbers with mean = median (v) 6 numbers with mean greater than median.",
        ["(i) The sum must be 24: 7, 8, 9 and 2, 10, 12", "(ii) The middle two add up to 31: 10, 15, 16, 20 and 1, 14, 17, 30", "(iii) The sum must be 68: 10, 12, 14, 15, 17 and 13, 13, 14, 14, 14", "(iv) 1, 2, 3, 4, 5, 6 (both 3.5) and 10, 10, 10, 10, 10, 10 (both 10)", "(v) 1, 2, 3, 4, 5, 15 (mean 5, median 3.5) and 2, 2, 2, 2, 2, 20 (mean 5, median 2)"], "Many answers are possible"),
    ],
  },
  {
    id: "t27", category: "Further", title: "Salt Prices and Blanks", heading: "Tables, Graphs and Puzzles",
    sub: "Examples 31 and 32.",
    blocks: [
      { t: "table", head: ["Year", "A and N", "Assam", "Gujarat", "Mizoram", "UP", "West Bengal"], rows: [
        ["2016", "16", "6", "16.5", "20", "16.15", "9.47"], ["2017", "12", "12", "14.75", "20", "16.97", "11.65"], ["2018", "12", "12", "14.75", "22", "16.18", "11.63"], ["2019", "12", "12", "14.75", "22", "18.24", "11.43"], ["2020", "13.88", "12", "13", "20", "18.96", "11.11"],
        ["2021", "18.22", "15", "14.45", "22", "20.63", "12.79"], ["2022", "18.73", "14", "14.28", "25", "21.3", "16.14"], ["2023", "20.63", "12.02", "14.54", "27.65", "25.39", "18.43"], ["2024", "19.73", "13.72", "14.8", "29.03", "26.9", "21.66"], ["2025", "20.99", "12.35", "19.2", "29.8", "24.81", "23.99"],
      ] },
      { t: "p", s: "Retail price (₹) of iodised salt in January. A and N stands for Andaman and Nicobar Islands; UP for Uttar Pradesh." },
      { t: "dia", id: "td_salt" },
      ex(31, "From the iodised salt price table: (i) compare Gujarat and Uttar Pradesh (ii) in which state did the price increase the most from 2016 to 2025?",
        ["(i) Gujarat stayed nearly flat (₹13 to ₹16.5) till 2024 and rose to ₹19.2 in 2025", "Uttar Pradesh rose almost steadily from ₹16.15 to ₹26.9 in 2024, then fell to ₹24.81", "(ii) Increases: A and N 4.99, Assam 6.35, Gujarat 2.70, Mizoram 9.80, UP 8.66, West Bengal 14.52"], "West Bengal: ₹9.47 to ₹23.99, a rise of ₹14.52"),
      { t: "dia", id: "td_salt_two" },
      ex(32, "Fill the blanks so that the median of 5, 21, 14, __, __, __ is 13. How many possibilities exist with counting numbers?",
        ["6 values: the 3rd and 4th values in order must add up to 26", "Example: 1, 12, 30 gives 1, 5, 12, 14, 21, 30 with median (12 + 14) ÷ 2 = 13", "Here the last blank can be any number 14 or more"], "Infinitely many possibilities"),
    ],
  },
  {
    id: "t28", category: "Further", title: "Lighting, Blanks and Hobbies", heading: "Valid or Not?",
    sub: "Examples 33 to 35.",
    blocks: [
      { t: "dia", id: "td_lighting" },
      ex(33, "Which statements are valid? (i) In 1983 most rural homes used kerosene and most urban homes used electricity. (ii) Kerosene use fell in both rural and urban areas. (iii) In 2000, 10% of urban homes used electricity. (iv) In 2023 there were no power cuts.",
        ["(i) Valid: rural kerosene about 83%, urban electricity about 64%", "(ii) Valid: both kerosene lines fall to almost 0% by 2023", "(iii) Not valid: about 90% used electricity; about 10% used kerosene", "(iv) Not valid: the graph says nothing about power cuts"], "(i) and (ii) are valid"),
      ex(34, "Fill the blanks so that the mean of 3, 11, __, __, 15, 6 is 6.5. How many possibilities exist with counting numbers?",
        ["The sum must be 6.5 × 6 = 39", "Known values: 3 + 11 + 15 + 6 = 35", "The two blanks add up to 4: (1, 3), (2, 2), (3, 1)"], "3 possibilities (2 if the order does not matter)"),
      { t: "dia", id: "td_hobbies" },
      ex(35, "From the hobbies graph: (i) time spent by 10 year old urban children (ii) the age at which rural children spend 1.5 hours (iii) are these correct: (a) 15 year olds spend twice as much as 10 year olds (b) all rural 15 year olds spend at least 1 hour?",
        ["(i) About 2 hours a day", "(ii) The rural line is at 1.5 hours at about 14 years", "(iii) (a) Not correct: it is about half, not twice", "(b) Not correct: the graph shows only the average; some children may spend less than 1 hour"], "(i) about 2 hours (ii) 14 years (iii) neither is correct"),
    ],
  },
  {
    id: "t29", category: "Further", title: "Even Numbers, Sun and Heights", heading: "Prove It or Read It",
    sub: "Examples 36 to 38.",
    blocks: [
      ex(36, "Is each statement true? (i) The average of two even numbers is even. (ii) The average of any two multiples of 5 is a multiple of 5. (iii) The average of any 5 multiples of 5 is a multiple of 5.",
        ["(i) (2m + 2n) ÷ 2 = m + n, which is even only if m + n is even: 2 and 4 give 3", "(ii) (5m + 5n) ÷ 2 need not even be a whole number: 5 and 10 give 7.5", "(iii) (5a + 5b + 5c + 5d + 5e) ÷ 5 = a + b + c + d + e, a whole number but not always a multiple of 5: 5, 5, 5, 5, 10 give 6"], "All three are false"),
      { t: "dia", id: "td_sun" },
      ex(37, "From the sunrise and sunset graphs: (i) where does the sun rise earliest in January, and what is the day length there? (ii) Which place has the longest day of the year?",
        ["(i) Kibithu (Arunachal Pradesh, the eastern end of India), at about 6:00 am", "Sunset there is about 4:30 pm, so the day length is about 10.5 hours", "(ii) Srinagar: in June the sun rises about 5:20 am and sets about 7:40 pm, about 14 hours 20 minutes", "Kibithu in the far east sees the sun about 2 hours earlier than Ghuar Moti in the far west, as all use the same clock time"], "(i) Kibithu, about 10.5 hours (ii) Srinagar"),
      ex(38, "Two students join Sudhakar's class (24 students, average 150.2 cm). (i) Which is correct: (a) the average will increase (b) it remains the same (c) only the new heights need measuring (d) everyone must be measured again? (ii) The new heights are 149 cm and 152 cm. What happens to the average? (iii) What about the median?",
        ["(i) (c): the old total 24 × 150.2 is known, so only the two new heights are needed", "(ii) The new pair has average 150.5, more than 150.2", "New average = (3604.8 + 301) ÷ 26 ≈ 150.22, a slight increase", "(iii) Not enough information: it depends on where 149 and 152 fall among the old middle heights"], "(c); the average increases slightly; the median cannot be decided"),
    ],
  },
  {
    id: "t30", category: "Further", title: "Moon, Dot Plot and Weights", heading: "Look, Balance and Think",
    sub: "Examples 39 to 41.",
    blocks: [
      { t: "dia", id: "td_moon" },
      ex(39, "From the moon graph, find the dates of amavasya (new moon) and purnima (full moon). What pattern appears?",
        ["New moon: the moon rises and sets with the sun (about 6 am and 6 pm): around the 28th", "Full moon: the moon rises around sunset and sets around sunrise: around the 13th", "Moonrise and moonset get later by roughly 50 minutes every day", "The two dates are about 15 days apart"], "New moon about the 28th, full moon about the 13th"),
      { t: "dia", id: "td_crosses" },
      ex(40, "Is 17 the average of the data in the dot plot: 14 (2 times), 15 (2), 16 (3), 17 (5), 18 (4), 19 (4), 20 (3), 21 (1), 23 (1)?",
        ["Balance check about 17: left distances = 2 × 3 + 2 × 2 + 3 × 1 = 13", "Right distances = 4 × 1 + 4 × 2 + 3 × 3 + 1 × 4 + 1 × 6 = 31", "The right side is heavier, so the mean is more than 17", "Mean = 443 ÷ 25 = 17.72"], "No, the mean is 17.72"),
      ex(41, "Last month a group's mean weight was 65.3 kg and median 67 kg. This month one person lost 2 kg and two gained 1 kg each. What can be said about the mean and median?",
        ["Total change = −2 + 1 + 1 = 0", "The mean stays 65.3 kg", "The median cannot be decided: it depends on whose weights changed and how the order changed"], "Mean unchanged; median cannot be decided"),
      { t: "dia", id: "td_weights" },
    ],
  },
  {
    id: "t31", category: "Further", title: "Summary of Results", heading: "The Whole Chapter in One Table",
    sub: "Revise before the competition corner.",
    blocks: [
      { t: "table", head: ["Idea", "Key result"], rows: [
        ["Mean as balance", "Total distance on the left = total distance on the right"], ["Value above or below the mean included", "Mean increases or decreases"],
        ["Add k to every value", "Mean increases by k"], ["Multiply every value by k", "Mean is multiplied by k"], ["Value above or below the median included", "Median moves that way, or stays"],
        ["Sum of data", "Mean × number of values"], ["Mean with frequencies", "Sum of (value × frequency) ÷ sum of frequencies"], ["Spreadsheet formulas", "=SUM(range), =AVERAGE(range)"], ["Line graph", "Best to show change over time"],
      ] },
    ],
  },
];
