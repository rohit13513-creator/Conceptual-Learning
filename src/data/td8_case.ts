import type { CompetencyQuestion } from "../types-custom";
import { u } from "./td8Util";

// Class VIII Maths, Tales by Dots and Lines: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three questions of
// 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question: u(question), marks, answer: u(answer), explanation: explanation ? u(explanation) : undefined });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle: u(caseTitle), caseDescription: u(caseDescription), subQuestions, diagram,
});

export const TD8_COMPETENCY: CompetencyQuestion[] = [
  C("The see-saw", "Four children sit on a number line marked on the floor at 10, 10, 11 and 17. Their teacher asks where the line would balance.",
    [q("Where is the balancing point?", "At the mean, 12.", 1), q("Find the total distance of the children on the left of it.", "2 + 2 + 1 = 5", 1), q("Show that the point 11 does not balance them.", "At 11 the left distance is 2 and the right distance is 6, which are unequal.", 2)], "td_balance"),
  C("The new player", "A team of 4 players has heights whose values on a scale are 5, 5, 10 and 24, with mean 11. A new player with value 17 joins.",
    [q("Will the mean rise or fall?", "Rise.", 1), q("What is the new sum?", "61", 1), q("Find the new mean and the rise in the mean.", "61 ÷ 5 = 12.2, a rise of 1.2.", 2)], "td_include"),
  C("The bonus marks", "The marks of 11 students have mean 7.18 (sum 79). The teacher gives every student 10 bonus marks.",
    [q("What is the new mean?", "17.18", 1), q("What is the new sum?", "189", 1), q("If instead every mark is doubled, find the new mean and sum.", "Mean 14.36, sum 158.", 2)], "td_shift"),
  C("The wrestlers", "Coach Balwan recorded 10 weights; their mean is 39.2 kg. The nine readable weights add to 349 kg.",
    [q("What is the total of all ten weights?", "392 kg", 1), q("What is the missing weight?", "43 kg", 1), q("If that wrestler leaves, find the mean of the other nine.", "349 ÷ 9 ≈ 38.78 kg.", 2)]),
  C("The coconut farm", "Venkayya has 15 coconut trees with an average harvest of 25.6 coconuts per tree. One count was written as 3 more than the real number.",
    [q("What total did Venkayya get?", "384", 1), q("What is the correct total?", "381", 1), q("Find the correct average and say by how much the old one was wrong.", "381 ÷ 15 = 25.4; it was 0.2 too high.", 2)]),
  C("The family survey", "A class of 36 students noted the size of their families: sizes 3 to 10 with frequencies 3, 11, 9, 7, 3, 1, 1, 1.",
    [q("Which family size is most common?", "4", 1), q("What is the median family size?", "5", 1), q("Find the mean family size.", "188 ÷ 36 ≈ 5.22.", 2)], "td_family"),
  C("The cycle club", "42 students noted how many times they cycled in a week. Their total number of rides is 193.",
    [q("Find the mean number of rides.", "193 ÷ 42 ≈ 4.6", 1), q("How many students did not ride at all?", "3", 1), q("If each rides once more next week, find the new total and mean.", "235 rides; 235 ÷ 42 ≈ 5.6.", 2)], "td_rides"),
  C("The dart contest", "62 students took part. The table shows how many throws each needed to hit the centre, from 1 to 10.",
    [q("How many students needed exactly 8 throws?", "15", 1), q("What is the median?", "8 throws", 1), q("The total number of throws is 473. Find the mean and compare it with the median.", "473 ÷ 62 ≈ 7.63, a little less than the median 8.", 2)], "td_darts"),
  C("The marks sheet", "Sudhakar keeps marks in a spreadsheet: names in column A, six subjects in columns B to G, and the 22 students in rows 2 to 23.",
    [q("Which cell holds the Maths mark of the student in row 5?", "E5", 1), q("Write the formula for the total of row 3.", "=SUM(B3:G3)", 1), q("Odia marks add to 687. Write the formula for the class average and find it.", "=AVERAGE(B2:B23) = 687 ÷ 22 ≈ 31.23.", 2)], "td_sheet"),
  C("Two states", "A line graph shows the monthly maximum temperature of Kerala and Punjab in 2023.",
    [q("Which state is hotter in January?", "Kerala", 1), q("In which month is Punjab hottest?", "June", 1), q("Which state varies more, and by about how much does it change over the year?", "Punjab: from about 19°C to 38°C, a change of about 19 degrees.", 2)], "td_temp_line"),
  C("The corner shop", "A shop owner notes the average number of visitors and buyers for each day of a week and draws a line graph.",
    [q("Which day has the most visitors?", "Sunday, with 35.", 1), q("How many buyers are there on Wednesday?", "7", 1), q("On Saturday, find the number of visitors who did not buy and the difference between Saturday and Monday buyers.", "22 − 16 = 6; 16 − 10 = 6.", 2)], "td_shop"),
  C("Monsoon watch", "A weather club studies the monthly average rainfall of Kovalam, Udupi and Mumbai.",
    [q("On which coast are these cities?", "The west coast.", 1), q("Which city gets the most rain in July?", "Udupi", 1), q("Which monsoon brings their June to August rain, and which months are dry?", "The south-west monsoon; January to March are almost dry.", 2)], "td_rain_west"),
  C("Rainy days", "The average number of rainy days in a month is given for Mangaluru, Port Blair and Rameswaram and read for New Delhi.",
    [q("Which city has the most rainy days in July?", "Mangaluru", 1), q("In which month does Rameswaram have the most rainy days?", "November", 1), q("New Delhi's rounded values add to 38 and Port Blair's year total is about 126. About how many times as many rainy days does Port Blair have?", "126 ÷ 38 ≈ 3.3 times.", 2)], "td_rain_days"),
  C("Traffic in space", "A graph shows the number of objects launched into space each year from 2012 to 2024 by the world, the USA, China and Russia.",
    [q("About how many objects were launched in 2023?", "About 2900.", 1), q("Which country launched the most in 2024?", "The USA.", 1), q("In 2020 about 1270 and in 2019 about 600 objects were launched. By what number did the count rise, and about how many times did it become?", "670 more; about 2.1 times.", 2)], "td_space"),
  C("The food map", "An infographic gives each state a number from −100 (mostly wheat) to +100 (mostly rice).",
    [q("Which state has the value −93?", "Rajasthan", 1), q("Which state has the value +100?", "Manipur", 1), q("Find the difference between the values of Kerala (+79) and Gujarat (−37), and say what it means.", "79 + 37 = 116: their preferences are far apart, rice in Kerala and wheat in Gujarat.", 2)], "td_preference"),
  C("A Sunday on a strip", "Manoj colours a strip of 48 half hour boxes. On one day it has 21 blue boxes for sleep and 4 yellow boxes for study.",
    [q("How long is one box?", "30 minutes", 1), q("How many hours did Manoj study?", "2 hours", 1), q("Find the hours of sleep and the hours left for everything else.", "Sleep 10.5 hours; 24 − 10.5 = 13.5 hours.", 2)], "td_strips"),
  C("Lamps in homes", "Two graphs show the share of rural and urban homes that used electricity or kerosene for lighting between 1983 and 2023.",
    [q("Which source did most rural homes use in 1983?", "Kerosene.", 1), q("What was the share of electricity in urban homes in 1983?", "About 64%.", 1), q("By about how many percentage points did rural electricity rise from 1983 to 2023?", "From about 15% to 98%: about 83 points.", 2)], "td_lighting"),
  C("Play time", "A graph shows the average daily time that urban and rural young people of different ages spend on hobbies and games.",
    [q("Who spends more time at age 10, urban or rural?", "Rural children.", 1), q("About how long do urban 10 year olds spend?", "About 2 hours.", 1), q("Describe the change with age and say whether every rural 15 year old spends over an hour.", "The time falls steadily with age. No: the graph gives only an average.", 2)], "td_hobbies"),
  C("The height record", "24 students have an average height of 150.2 cm. It is then found that their shoes added 1 cm each. Later two students of 149 cm and 152 cm join.",
    [q("What is the correct average of the 24?", "149.2 cm", 1), q("What is the correct total of the 24 heights?", "3580.8 cm", 1), q("Find the average of the 26 students, if the two new heights are without shoes.", "(3580.8 + 301) ÷ 26 ≈ 149.3 cm.", 2)]),
  C("The moon diary", "Anita notes the times of moonrise and moonset for a month and draws them on one graph.",
    [q("Do the times get earlier or later each day?", "Later.", 1), q("By about how much each day?", "About 50 minutes.", 1), q("How can Anita find the new moon and the full moon on the graph?", "New moon: the moon rises near 6 am and sets near 6 pm (about the 28th). Full moon: it rises near sunset and sets near sunrise (about the 13th).", 2)], "td_moon"),
];
