import type { ShortQuestion } from "../types-custom";
import { u } from "./td8Util";

// Class VIII Maths, Tales by Dots and Lines: 40 two-mark questions and 20 three-mark questions, in order of difficulty (easiest first).
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });

export const TD8_VERY_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  v("Define the mean and the median of a set of data.", "The mean is the sum of all the values divided by the number of values. The median is the middle value when the data is arranged in order.", ["Mean", "Median"]),
  v("Find the mean and the median of 5, 9, 4, 8 and 14.", "Mean = (5 + 9 + 4 + 8 + 14) ÷ 5 = 8. In order: 4, 5, 8, 9, 14, so the median is 8.", ["Mean 8", "Median 8"]),
  v("Find the mean of 2, 4 and 9 and check the distances on its two sides.", "Mean = 15 ÷ 3 = 5. Left distances 3 + 1 = 4; right distance 9 − 5 = 4.", ["Mean 5", "Both sides 4"]),
  v("What is a dot plot? How are repeated values shown?", "A dot plot is a number line on which each value is shown by a dot. Repeated values are stacked one above another.", ["Meaning", "Stacking"]),
  v("A value larger than the mean is included in some data. What happens to the mean, and why?", "The mean increases, so that the distances on the two sides balance again.", ["Increases", "Balance"]),
  v("When does including or removing one value leave the mean unchanged?", "When that value is equal to the mean, because it adds no distance on either side.", ["Value equal to the mean", "Reason"]),
  v("The mean of 12 values is 7. Every value is multiplied by 4. Find the new mean and the new sum.", "New mean = 4 × 7 = 28. New sum = 28 × 12 = 336.", ["Mean 28", "Sum 336"]),
  v("The mean of data is 23. What is the new mean if 8 is subtracted from every value?", "The mean also falls by 8: 23 − 8 = 15.", ["Rule", "15"]),
  v("What is meant by frequency? Write the formula for the mean of a frequency table.", "Frequency is the number of times a value occurs. Mean = ⟦sum of (value × frequency)¦sum of frequencies⟧.", ["Meaning", "Formula"]),
  v("What is a cell in a spreadsheet? How is it named?", "A cell is one small box of the sheet. It is named by its column letter and row number, such as E5.", ["Small box", "Column and row"]),
  v("Write the formulas for the total and for the average of the cells from B3 to G3.", "Total: =SUM(B3:G3). Average: =AVERAGE(B3:G3).", ["SUM formula", "AVERAGE formula"]),
  v("What is a line graph? What is it mainly used for?", "A graph in which data points are joined by straight line segments. It is mainly used to show change over time.", ["Meaning", "Change over time"]),
  v("Write the two steps used to read a graph.", "Step 1: identify what is given (title, axes, scale, lines). Step 2: infer and interpret (trends, highest and lowest points, comparison).", ["Identify", "Interpret"], "td_two_steps"),
  v("What is an infographic? Give one example from the chapter.", "A picture that presents data clearly and attractively. Example: the wheat versus rice map of the states.", ["Meaning", "Example"]),
  // ── level 2 ──
  v("The data 4, 4, 6, 8, 10, 12, 13, 15, 16, 22 has mean 11. Find the new mean when 33 is included.", "New mean = (110 + 33) ÷ 11 = 13.", ["Sum 143", "Mean 13"]),
  v("The mean of 6 numbers is 15. The number 27 is removed. Find the new mean.", "Old sum = 90. New mean = (90 − 27) ÷ 5 = 12.6.", ["Sum 90", "Mean 12.6"]),
  v("The data has mean 20. Two values are to be included without changing the mean. One of them is 13. Find the other.", "13 is 7 below the mean, so the other value must be 7 above: 27.", ["7 below", "27"]),
  v("The mean of 7, 12, 15, k and 21 is 14. Find k.", "Sum = 70, so k = 70 − 55 = 15.", ["Sum 70", "k = 15"]),
  v("The mean marks of 25 students is 32. Find the total marks. If one more student with 58 marks joins, find the new mean.", "Total = 800. New mean = (800 + 58) ÷ 26 = 33.", ["Total 800", "New mean 33"]),
  v("Find the median of 41, 12, 36, 29, 17 and 50.", "In order: 12, 17, 29, 36, 41, 50. Median = (29 + 36) ÷ 2 = 32.5.", ["Ordering", "32.5"]),
  v("The data 3, 5, 7, 8, 11, 12, 13 has median 8. Find the median after 4 is included.", "New data: 3, 4, 5, 7, 8, 11, 12, 13. Median = (7 + 8) ÷ 2 = 7.5.", ["Ordering", "7.5"]),
  v("Find the mean of the frequency table: values 10, 20, 30 with frequencies 5, 3, 2.", "Sum = 50 + 60 + 60 = 170. Mean = 170 ÷ 10 = 17.", ["Sum 170", "Mean 17"]),
  v("The values 2, 4, 6, 8 have frequencies 4, 7, 5, 3. Find the median.", "19 values, so the median is the 10th. Cumulative counts 4, 11: the 10th value is 4.", ["Position 10th", "Median 4"]),
  v("Ratna's marks 25, 39, 29, 36, 34, 37 are in the cells B2 to G2. What do =SUM(B2:G2) and =AVERAGE(B2:D2) give?", "SUM gives 200. The average of B2 to D2 is (25 + 39 + 29) ÷ 3 = 31.", ["200", "31"], "td_sheet"),
  v("From the temperature graph, write the highest value for Punjab and the lowest value for Kerala with their months.", "Punjab: about 38°C in June. Kerala: about 29°C in July.", ["Punjab", "Kerala"], "td_temp_line"),
  v("From the shop graph, on which day is the gap between visitors and buyers the largest, and what is it?", "On Tuesday: 19 − 8 = 11 customers.", ["Tuesday", "11"], "td_shop"),
  v("Which rainfall graph city peaks in October to December, and which monsoon brings that rain?", "Rameswaram, from the north-east monsoon.", ["Rameswaram", "North-east monsoon"], "td_rain_east"),
  v("Name the two states with the strongest preference for wheat and give their values.", "Rajasthan (−93) and Haryana (−81).", ["Rajasthan", "Haryana"], "td_preference"),
  // ── level 3 ──
  v("The mean of 20 observations is 18. Later it is found that 24 was recorded as 42. Find the correct mean.", "Correct sum = 360 − 42 + 24 = 342. Mean = 342 ÷ 20 = 17.1.", ["Correct sum 342", "17.1"]),
  v("The mean of 8 numbers is 25. When a ninth number is included the mean is 28. Find the ninth number.", "Sums: 200 and 252. Ninth number = 252 − 200 = 52.", ["Both sums", "52"]),
  v("Find the mean of the first 20 multiples of 5.", "These are 5 times 1 to 20. Mean = 5 × 10.5 = 52.5.", ["Mean of 1 to 20", "52.5"]),
  v("The mean of 12 boys is 45 kg and that of 8 girls is 40 kg. Find the mean weight of all 20.", "Total = 540 + 320 = 860. Mean = 860 ÷ 20 = 43 kg.", ["Total 860", "43 kg"]),
  v("The median of 7, 10, 12, p, 20, 25 written in order is 14. Find p.", "(12 + p) ÷ 2 = 14, so p = 16.", ["Equation", "p = 16"]),
  v("Is it possible for 5 numbers to have mean 10 and all be less than 10? Explain.", "No. The sum must be 50, but five numbers each less than 10 add to less than 50.", ["No", "Reason with sum"]),
  v("A dot plot has the values 3, 5, 5, 6 and one hidden value. The mean is 6. Find the hidden value.", "Sum = 30, so the value is 30 − 19 = 11.", ["Sum 30", "11"]),
  v("Why can the average of two multiples of 5 fail to be a multiple of 5? Give an example.", "The sum of the two multiples need not be a multiple of 10. For 5 and 10 the average is 7.5.", ["Reason", "Example"]),
  v("Why does a line graph that starts its vertical scale at 7 look different from one that starts at 0?", "The same differences are spread over more height, so changes look bigger. The numbers themselves are the same.", ["Stretching", "Same data"], "td_sleep"),
  v("A strip shows 14 yellow boxes and 21 blue boxes. How many hours were spent on study and on sleep?", "Study: 14 ÷ 2 = 7 hours. Sleep: 21 ÷ 2 = 10.5 hours.", ["7 hours", "10.5 hours"], "td_strips"),
  v("From the births graph, in which months of a year are births highest and lowest?", "Highest around August to October (about 2 million) and lowest around April (about 1.5 million).", ["Highest", "Lowest"], "td_births"),
  v("From the moon graph, how can you recognise the day of the full moon?", "On that day the moon rises around sunset and sets around sunrise, about the 13th of the month shown.", ["Rises at sunset", "About the 13th"], "td_moon"),
];

export const TD8_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  s("Show that 7.5 balances the data 1, 5, 7, 9, 11, 12.", "Mean = 45 ÷ 6 = 7.5. Left distances 6.5 + 2.5 + 0.5 = 9.5. Right distances 1.5 + 3.5 + 4.5 = 9.5.", ["Mean 7.5: 1 mark", "Left 9.5: 1 mark", "Right 9.5: 1 mark"], "td_balance"),
  s("The data 5, 5, 10, 24 has mean 11. Include 17 and find the new mean. Explain the change.", "Sum = 44 + 17 = 61, new mean = 61 ÷ 5 = 12.2. It rose because 17 is greater than 11.", ["New sum 61: 1 mark", "Mean 12.2: 1 mark", "Reason: 1 mark"], "td_include"),
  s("The mean of 9 is to be kept while 3 new values are included: two below and one above. Give one example and check it.", "Take 7, 7 and 13. Below: 2 + 2 = 4. Above: 4. Both sides gain equally, so the mean stays 9.", ["Values: 1 mark", "Distances: 1 mark", "Conclusion: 1 mark"], "td_experiment"),
  s("Find the mean of 8, 3, 10, 13, 4, 6, 7, 7, 8, 8, 5, and then the mean when every value is increased by 10 and when every value is doubled.", "Mean = 79 ÷ 11 ≈ 7.18. Increased by 10: about 17.18. Doubled: about 14.36.", ["First mean: 1 mark", "Plus 10: 1 mark", "Doubled: 1 mark"], "td_shift"),
  s("Coach Balwan noted the weights 42, 40, 39, 33, 48, 38, 42, 35, 32 and one smudged weight. The mean is 39.2 kg. Find the missing weight.", "Sum of all = 39.2 × 10 = 392. Sum of the nine = 349. Missing weight = 43 kg.", ["Total 392: 1 mark", "Sum 349: 1 mark", "43 kg: 1 mark"]),
  s("15 coconut trees averaged 25.6 coconuts. One count was 3 too many. Find the correct average.", "Total = 25.6 × 15 = 384. Correct total = 381. Average = 381 ÷ 15 = 25.4.", ["Total 384: 1 mark", "Correct total 381: 1 mark", "25.4: 1 mark"]),
  // ── level 2 ──
  s("Find the mean family size: sizes 3 to 10 with frequencies 3, 11, 9, 7, 3, 1, 1, 1.", "Sum = 9 + 44 + 45 + 42 + 21 + 8 + 9 + 10 = 188. Students = 36. Mean = 188 ÷ 36 ≈ 5.22.", ["Sum 188: 1 mark", "Count 36: 1 mark", "Mean 5.22: 1 mark"], "td_family"),
  s("Find the mean, median and mode of the dart data: throws 1 to 10 with students 1, 0, 0, 1, 4, 9, 12, 15, 10, 10.", "Mean = 473 ÷ 62 ≈ 7.63. The 31st and 32nd values are 8, so median = 8. Mode = 8.", ["Mean: 1 mark", "Median: 1 mark", "Mode: 1 mark"], "td_darts"),
  s("For the 42 cycle riders (rides 0 to 8 and 10 with students 3, 1, 4, 7, 7, 5, 4, 6, 3, 2) find the mean and the median.", "Sum of rides = 193, so mean = 193 ÷ 42 ≈ 4.6. The 21st and 22nd values are 4, so the median is 4.", ["Sum 193: 1 mark", "Mean 4.6: 1 mark", "Median 4: 1 mark"], "td_rides"),
  s("Say with reasons whether each is always, sometimes or never true: (i) including a value above the mean raises the mean (ii) including 2 values keeps the median (iii) removing a value above the median raises the median.", "(i) Always, as the balance moves up. (ii) Sometimes: it depends on the values. (iii) Never: removing a large value can only lower the median or keep it.", ["(i): 1 mark", "(ii): 1 mark", "(iii): 1 mark"]),
  s("Odia marks of 22 students add to 687 and Telugu marks to 739. Write the formulas for the two class averages and find them.", "=AVERAGE(B2:B23) = 687 ÷ 22 ≈ 31.23 and =AVERAGE(C2:C23) = 739 ÷ 22 ≈ 33.59.", ["Formulas: 1 mark", "Odia 31.23: 1 mark", "Telugu 33.59: 1 mark"]),
  s("Write three observations from the temperature graph of Kerala and Punjab.", "Punjab rises from about 19°C in January to about 38°C in June. Kerala stays between about 29°C and 33°C. Punjab is hotter than Kerala from April to October.", ["Punjab trend: 1 mark", "Kerala trend: 1 mark", "Comparison: 1 mark"], "td_temp_line"),
  s("From the rainfall graphs, name the coast with more rain, the peak month of Udupi and the peak month of Puri.", "The west coast gets more rain. Udupi peaks in July. Puri also peaks in July, with much less rain.", ["West coast: 1 mark", "Udupi July: 1 mark", "Puri July: 1 mark"], "td_rain_west"),
  s("Using the space graph, check whether China and Russia together launched about 400 objects in 2024 and whether the world count rose every year.", "China about 290 and Russia about 120 give about 410, so about 400 is correct. The world count did not rise every year: it fell from 2023 to 2024.", ["Sum: 1 mark", "Valid: 1 mark", "Second statement not valid: 1 mark"], "td_space"),
  // ── level 3 ──
  s("The mean of 11 numbers is 35, of the first 6 is 32 and of the last 6 is 37. Find the 6th number.", "Total = 385. First six = 192, last six = 222. 6th number = 192 + 222 − 385 = 29.", ["Totals: 1 mark", "Sum 414: 1 mark", "29: 1 mark"]),
  s("A class of 24 students has average height 150.2 cm. Two students of 149 cm and 152 cm join. Find the new average and say what can be said about the median.", "Total = 3604.8 + 301 = 3905.8. New average = 3905.8 ÷ 26 ≈ 150.22 cm. The median cannot be decided from this information.", ["Total: 1 mark", "Average 150.22: 1 mark", "Median undecided: 1 mark"]),
  s("Prove that when k is added to every value, the mean increases by k.", "New mean = (x1 + k + x2 + k + ... + xn + k) ÷ n = (x1 + x2 + ... + xn) ÷ n + nk ÷ n = old mean + k.", ["New sum: 1 mark", "Splitting: 1 mark", "Result: 1 mark"]),
  s("Find all pairs of counting numbers for the blanks so that the mean of 3, 11, __, __, 15, 6 is 6.5.", "Sum must be 39 and the known values add to 35, so the blanks add to 4: (1, 3), (2, 2) and (3, 1).", ["Sum 39: 1 mark", "Blanks add to 4: 1 mark", "Pairs: 1 mark"]),
  s("Find the price rise of iodised salt from 2016 to 2025 in Mizoram, Uttar Pradesh and West Bengal and name the largest.", "Mizoram 29.8 − 20 = 9.8, Uttar Pradesh 24.81 − 16.15 = 8.66, West Bengal 23.99 − 9.47 = 14.52. West Bengal rose the most.", ["Two rises: 1 mark", "Third rise: 1 mark", "Largest: 1 mark"], "td_salt"),
  s("Check whether 17 is the mean of: 14 (2), 15 (2), 16 (3), 17 (5), 18 (4), 19 (4), 20 (3), 21 (1), 23 (1) using distances.", "Left distances about 17: 6 + 4 + 3 = 13. Right distances: 4 + 8 + 9 + 4 + 6 = 31. They are unequal, so 17 is not the mean; the mean is higher (17.72).", ["Left 13: 1 mark", "Right 31: 1 mark", "Conclusion: 1 mark"], "td_crosses"),
];
