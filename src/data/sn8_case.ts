import type { CompetencyQuestion } from "../types-custom";
import { roman, fromRoman, toBase, fromBase, meso, maya } from "./sn8Util";

// Class VIII Maths, A Story of Numbers: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three questions of
// 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, answer, marks, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const SN8_COMPETENCY: CompetencyQuestion[] = [
  C("A shepherd counts his sheep", "A shepherd keeps one pebble in a bag for every sheep that leaves the pen in the morning. In the evening he removes one pebble for every sheep that returns. This morning 18 sheep left.", [
    q("What is this way of matching sheep with pebbles called?", "A one-to-one mapping.", 1),
    q("How many pebbles are left in the bag if 15 sheep have returned?", "18 − 15 = 3 pebbles.", 1),
    q("What does the leftover count tell the shepherd and what should he do?", "3 sheep have not come back, so he should search for 3 sheep.", 2, "Each pebble still in the bag stands for one sheep that has not returned."),
  ], "sn_mapping"),
  C("Letters as numbers", "Asha uses the letters a, b, c, … , z as number names: a is 1, b is 2 and so on. She wants to name more numbers, so she uses two-letter strings after z, in the order aa, ab, ac, … .", [
    q("What number does the letter m stand for?", "m is the 13th letter, so it stands for 13.", 1),
    q("What number does the string aa stand for?", "27, because z is 26 and aa comes next.", 1),
    q("How many numbers can she name using only one-letter and two-letter strings?", "26 + 26 × 26 = 26 + 676 = 702 numbers.", 2, "There are 26 choices for each of the two letters, so 26 × 26 two-letter strings."),
  ]),
  C("Counting in twos", "In a story, a traveller meets a people who count in twos. They say urapon for 1 and ukasar for 2, and they say ras for anything bigger than 6.", [
    q("Write the name for 5 in their language.", "ukasar-ukasar-urapon.", 1),
    q("How many times does ukasar occur in the name for 6?", "3 times.", 1),
    q("Why can this people not tell 7 sheep from 20 sheep by name?", "Both are called ras, since all numbers above 6 have one name.", 2, "The system has names only up to 6."),
  ], "sn_gumulgal"),
  C("Roman numerals on a clock", "Many old clocks show the hours in Roman numerals: I, II, III, IV, V, VI, VII, VIII, IX, X, XI and XII.", [
    q("Which Roman numeral is at 9?", "IX.", 1),
    q("What is the value of XI + IV in Hindu numerals?", "11 + 4 = 15.", 1),
    q("What is the value of VII, and how is it built from landmark numbers?", "VII = V + I + I = 5 + 1 + 1 = 7.", 2, "V is a landmark number and each I is 1."),
  ]),
  C("Years in Roman numerals", "A monument has the year MCMXLVII carved on it, and a plaque below it has the year MMXXVI.", [
    q("What is the value of MCMXLVII?", `${fromRoman("MCMXLVII")}.`, 1, "1000 + 900 + 40 + 7"),
    q("What is the value of MMXXVI?", `${fromRoman("MMXXVI")}.`, 1, "2000 + 20 + 6"),
    q("How many years are there between the two years?", `${fromRoman("MMXXVI") - fromRoman("MCMXLVII")} years.`, 2, `${fromRoman("MMXXVI")} − ${fromRoman("MCMXLVII")} = ${fromRoman("MMXXVI") - fromRoman("MCMXLVII")}`),
  ], "sn_roman_build"),
  C("A Roman shopkeeper", "A Roman shopkeeper records two sales without using Hindu numerals: CCXXXII coins on Monday and CCCCXIII coins on Tuesday.", [
    q("Which symbol occurs 6 times in total?", "C, since 2 + 4 = 6.", 1),
    q("What does 5 Is make?", "A V.", 1),
    q("Give the total of the two days in Roman numerals and in Hindu numerals.", `${roman(645)}, which is 645.`, 2, "232 + 413 = 645 and 645 = 500 + 100 + 40 + 5."),
  ], "sn_roman_add"),
  C("The Egyptian grain store", "An Egyptian scribe records the grain in a store as 3 lotuses, 4 coils, 0 heels and 7 strokes, written with Egyptian symbols.", [
    q("What number does this stand for?", "3 × 1000 + 4 × 100 + 7 = 3407.", 1),
    q("Which symbols does he not write at all?", "He writes no heel, because there are 0 heels.", 1),
    q("A second store has 2 lotuses and 9 coils. Find the total grain of both stores.", "2 × 1000 + 9 × 100 = 2900. 3407 + 2900 = 6307.", 2, "The total is 6 lotuses, 3 coils and 7 strokes."),
  ], "sn_egy_read"),
  C("Multiplying by ten in Egypt", "A temple receives 2 coils, 3 heels and 5 strokes of loaves every day. The priest wants to know the loaves for 10 days.", [
    q("What is the daily number of loaves?", "2 × 100 + 3 × 10 + 5 = 235.", 1),
    q("How does an Egyptian numeral change when it is multiplied by 10?", "Every symbol is replaced by the symbol of the next landmark number.", 1),
    q("Write the loaves for 10 days in Egyptian symbols.", "2350 loaves: 2 lotuses, 3 coils and 5 heels.", 2, "235 × 10 = 2350."),
  ], "sn_times10"),
  C("A base-5 market", "In an old market the prices are written in a base-5 system with the symbols triangle (1), square (5), hexagon (25) and circle (125). A trader writes the price of a cloth as 1 hexagon, 3 squares and 2 triangles.", [
    q("What is the value of the price?", "25 + 3 × 5 + 2 = 42.", 1),
    q("Write the price of 100 in this system.", "100 = 4 × 25, so 4 hexagons.", 1),
    q("Add the cloth price and a second price of 2 squares and 4 triangles, and write the total in the system.", "The second price is 10 + 4 = 14 and 42 + 14 = 56. Triangles 2 + 4 = 6 = 1 square + 1 triangle; squares 3 + 2 + 1 = 6 = 1 hexagon + 1 square; hexagons 1 + 1 = 2. Total: 2 hexagons, 1 square and 1 triangle.", 2, "Check: 2 × 25 + 5 + 1 = 56."),
  ], "sn_base5_numbers"),
  C("The abacus clerk", "A clerk uses an abacus with lines for 1, 10, 100 and 1000. He puts 3 counters on the 100 line, 2 counters on the 10 line, and 1 counter above the 1 line plus 2 counters on the 1 line.", [
    q("How much does a counter above a line count for?", "5 of that line.", 1),
    q("What number is shown?", "3 × 100 + 2 × 10 + (5 + 2) = 327.", 1),
    q("He adds 75 more. Show the new number and the carrying.", "Ones: 7 + 5 = 12, write 2, add 1 to the tens. Tens: 2 + 7 + 1 = 10, write 0, add 1 to the hundreds. Hundreds: 3 + 1 = 4. The new number is 402.", 2, "327 + 75 = 402."),
  ], "sn_abacus"),
  C("Time and base 60", "Mesopotamian scholars used base 60, and we still count 60 seconds in a minute and 60 minutes in an hour. A task takes 7260 seconds.", [
    q("How many seconds are in one hour?", "60 × 60 = 3600 seconds.", 1),
    q("Write 7260 as groups of 3600s, 60s and 1s.", `7260 = (${meso(7260)[0]}) × 3600 + (${meso(7260)[1]}) × 60 + ${meso(7260)[2]}.`, 1),
    q("What is the time in hours and minutes, and what do you notice about the groups?", "7260 seconds is 2 hours and 1 minute. The groups 2, 1 and 0 are the hours, minutes and seconds.", 2, "The place value groups of a base-60 numeral match the units of time."),
  ], "sn_meso_numbers"),
  C("A clay tablet", "A Mesopotamian student writes the number 7230 on a clay tablet. He writes the groups for 3600 and for 1, but leaves a space for the 60s.", [
    q("What is the value of the first group?", "2 × 3600 = 7200.", 1),
    q("What is the value of the last group?", "30.", 1),
    q("Why is the blank space a problem in this system, and what makes it harder for the number 3600?", "A blank may be missed or read in a different way, so the number can be misread. For 3600 the numeral is a single wedge with blanks after it, which looks like 1.", 2, "There was no placeholder at the end of numbers."),
  ], "sn_meso_blank"),
  C("The Mayan calendar stone", "A Mayan carver shows a number with 2 dots at the top, a shell in the middle and 1 dot at the bottom. The groups stand for 360s, 20s and 1s from the top.", [
    q("What is the value of the top group?", "2 × 360 = 720.", 1),
    q("What does the shell mean?", "Zero, so the 20s place is empty.", 1),
    q("What is the number, and how would the number 1 × 360 + 1 look?", "The number is 720 + 0 + 1 = 721. The number 361 would have 1 dot at the top, a shell and 1 dot at the bottom.", 2, "721 = 2 × 360 + 0 × 20 + 1"),
  ], "sn_maya_numbers"),
  C("Rods on a counting board", "A Chinese merchant arranges rods on a counting board. He uses zong (upright) rods for the ones and heng (flat) rods for the tens. He lays 4 flat rods in the tens place and 3 upright rods in the ones place.", [
    q("Which number does he show?", "4 × 10 + 3 × 1 = 43.", 1),
    q("Why does he alternate upright and flat rods?", "So that neighbouring places are easy to tell apart without a clear gap.", 1),
    q("What would 43 look like with only upright rods, and how can it be misread?", "It is four rods followed by three rods, which is seven upright rods. Without a clear gap, they can be read as 25, 34, 43 or 52, and even as three-digit numbers such as 115.", 2, "Each way of splitting the seven rods into groups of at most five rods gives a different number."),
  ], "sn_rods_numbers"),
  C("The balance in the shop", "A shopkeeper has weights of 1, 2, 4, 8 and 16 kg, one of each. He puts a bag of rice on one pan and weights on the other.", [
    q("What is the heaviest load he can weigh?", "1 + 2 + 4 + 8 + 16 = 31 kg.", 1),
    q("Which weights balance a 23 kg bag?", `23 = 16 + 4 + 2 + 1, which is ${toBase(23, 2)} in base 2. Use 16, 4, 2 and 1 kg.`, 1),
    q("Explain why every whole load from 1 to 31 kg can be balanced.", "Every whole number up to 31 can be written as a sum of different powers of 2, that is, in base 2 with at most five digits.", 2, "Each digit 1 of the base-2 numeral is a weight to be used."),
  ], "sn_weights"),
  C("Switches and binary", "A school has a panel of 5 switches. A switch that is on counts as 1 and off counts as 0. Reading from the left, the switches stand for 16, 8, 4, 2 and 1. The panel shows on, off, on, on, off.", [
    q("Write the panel as a base-2 numeral.", "10110 (base 2).", 1),
    q("What is its value in base 10?", `${fromBase("10110", 2)}, since 16 + 4 + 2 = 22.`, 1),
    q("What is the largest number the panel can show and how many different numbers can it show including 0?", "The largest is 11111 (base 2) = 31. It can show 32 numbers, from 0 to 31.", 2, "2^{5} = 32."),
  ]),
  C("Naming the numerals", "In a school debate, one student says the numbers 0 to 9 are Arabic numerals. Another says they are Hindu numerals. The teacher explains the history.", [
    q("Where did the digits 0 to 9 begin?", "In India, about 2000 years ago.", 1),
    q("Why did Europe call them Arabic numerals?", "Europe learnt them from the Arab world.", 1),
    q("What are the correct names used today and what does ‘Hindu’ mean here?", "Hindu numerals, Indian numerals or Hindu-Arabic numerals. ‘Hindu’ means the land and people the numbers came from, not a religion.", 2),
  ], "sn_names"),
  C("A world with 8 fingers", "Suppose people had only 8 fingers and counted in base 8. The digits would be 0 to 7 and the places would be 1, 8, 64, … . A trader writes his stock as 31 in this system.", [
    q("What are the first three place values in base 8?", "1, 8 and 64.", 1),
    q("What is the value of 31 (base 8) in base 10?", `3 × 8 + 1 = ${fromBase("31", 8)}.`, 1),
    q("Write 25 in base 8, base 5 and base 2.", `25 = ${toBase(25, 8)} (base 8), ${toBase(25, 5)} (base 5) and ${toBase(25, 2)} (base 2).`, 2, "25 = 3 × 8 + 1 = 1 × 25 = 16 + 8 + 1."),
  ], "sn_convert"),
  C("Zero in India", "A history class reads that Aryabhata used the facts 0 + n = n and 0 × n = 0, and that Brahmagupta gave rules for using 0 as a number, including with negative numbers.", [
    q("In which year did Brahmagupta write about zero?", "628 CE.", 1),
    q("Write the two facts about 0 that Aryabhata used.", "0 + any number = that number, and 0 × any number = 0.", 1),
    q("Why is it important that zero is a number and not only a placeholder?", "As a number it can be added, multiplied and used in rules, which laid the base for algebra and modern science and computing.", 2),
  ], "sn_hindu_place"),
  C("Why 3600 and 36 are different", "A student writes the Hindu numeral 36 and the Hindu numeral 3600. A Mesopotamian student writes 36 as 3 corner wedges and 6 wedges, and 3600 as a single wedge in a place followed by two empty places.", [
    q("What does the Hindu numeral 3600 show in place values?", "3 thousands, 6 hundreds, 0 tens and 0 ones.", 1),
    q("What problem does the Mesopotamian student face for 3600?", "The numeral looks like a single wedge, which is also 1 or 60.", 1),
    q("How does the Hindu system avoid this problem?", "It has 0 as a digit, so each empty place is shown by 0, and every place holds exactly one digit.", 2, "That is why the Hindu numeral can be read in only one way."),
  ], "sn_meso_same"),
];
