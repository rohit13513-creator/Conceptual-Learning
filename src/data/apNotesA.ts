import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Class VIII Maths (Ganita Prakash, Part II, Chapter 6), Algebra Play.
// Topics 1 to 5: algebra as a tool, 'Think of a Number' tricks, the date trick, number pyramids, pyramids with letter-numbers.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

export const AP_A: CTopic[] = [
  {
    id: "ap1", category: "Algebra as a tool", title: "Algebra as a Tool", heading: "Letters That Stand for Numbers",
    sub: "Letter-numbers, expressions, and the three jobs of algebra in puzzles.",
    blocks: [
      { t: "ul", items: ["**Algebra:** the branch of mathematics that uses letters (letter-numbers) such as x, a, M to stand for numbers.", "**Letter-number (variable):** a letter that stands for any number, or for an unknown number.", "**Algebraic expression:** a combination of numbers and letter-numbers joined by +, −, × and division, for example 2x + 4.", "**Simple idea:** a letter-number is like an empty box that can hold any number.", "Working with the box instead of one particular number shows what happens for every number at once.", "This is why algebra can explain why a trick or puzzle always works."] },
      { t: "dia", id: "ap_tool" },
      { t: "h", s: "Three jobs of algebra in puzzles" },
      { t: "ol", items: ["**Explaining:** it shows why a trick always gives the same answer.", "**Solving:** it turns a puzzle into an equation that can be solved.", "**Inventing:** it helps to design new tricks and puzzles."] },
      { t: "note", title: "In this chapter", s: "We look at 'Think of a Number' tricks, a date trick, number pyramids, grids, the largest product, divisibility tricks and word puzzles, and explain each one with algebra." },
    ],
  },
  {
    id: "ap2", category: "Think of a number", title: "'Think of a Number' Tricks", heading: "The Starting Number Cancels Out",
    sub: "A trick that always gives 2, and how to change or lengthen it; examples 1 and 2.",
    blocks: [
      { t: "ul", items: ["**'Think of a Number' trick:** a game in which a person thinks of a number, follows some steps, and the answer is guessed without knowing the number.", "The trick works because the steps are chosen so that the starting number cancels out, or can be recovered at the end."] },
      { t: "h", s: "A trick that always gives 2" },
      { t: "ol", items: ["Think of a number.", "Double it.", "Add four.", "Divide by two.", "Subtract the original number."] },
      { t: "p", s: "Whatever number is chosen, the answer is always 2. Algebra shows why, by taking the number as x." },
      { t: "table", head: ["Step", "Expression"], rows: [["Think of a number", "x"], ["Double it", "2x"], ["Add four", "2x + 4"], ["Divide by two", "x + 2"], ["Subtract the original number", "x + 2 − x = 2"]] },
      { t: "dia", id: "ap_trick" },
      { t: "p", s: "The x disappears in the last step, so the answer does not depend on the starting number." },
      exm(1, "How can the trick be changed so that the final answer is always 3? And 5?", ["After 'divide by two', the expression is x + (half of the number added)", "For the answer 3, half of the number added must be 3, so add 6 instead of 4: (2x + 6) divided by 2, minus x, is 3", "For the answer 5, add 10 instead of 4: (2x + 10) divided by 2, minus x, is 5", "Check with x = 7: (14 + 6) divided by 2 = 10 and 10 − 7 = 3 ✓"], "Add 6 for the answer 3; add 10 for the answer 5"),
      { t: "key", title: "Rule", s: "To make the answer k, add 2k in the third step: (2x + 2k) divided by 2 gives x + k, and subtracting x leaves k." },
      exm(2, "Make a longer trick that always ends with the same value.", ["Think of a number: x", "Multiply by 3: 3x", "Add 12: 3x + 12", "Divide by 3: x + 4", "Add 6: x + 10", "Subtract the original number: x + 10 − x", "The answer is always 10"], "Always 10"),
    ],
  },
  {
    id: "ap3", category: "The date trick", title: "The Date Trick", heading: "Finding a Secret Date",
    sub: "Six steps that hide a date; why subtracting 165 reveals it; examples 3 to 6.",
    blocks: [
      { t: "p", s: "**The date trick:** Shubham asks Mukta to think of a date and follow six steps. From her final answer, he finds the date. Let the month be M and the day be D." },
      { t: "dia", id: "ap_date" },
      { t: "note", title: "Fig. 1", s: "The steps of the date trick in algebra: multiply by 5, add 6, multiply by 4, add 9, multiply by 5, add the day." },
      { t: "h", s: "Why the date trick works" },
      { t: "ul", items: ["**Given:** month M (1 to 12) and day D (1 to 31) go through the steps × 5, + 6, × 4, + 9, × 5, + D.", "**To prove:** final answer − 165 = 100M + D, which shows the month and the day."] },
      { t: "ol", items: ["Multiply M by 5: 5M.", "Add 6: 5M + 6.", "Multiply by 4: 4 × (5M + 6) = 20M + 24 (distributive property).", "Add 9: 20M + 33.", "Multiply by 5: 5 × (20M + 33) = 100M + 165 (distributive property).", "Add the day: 100M + 165 + D.", "Subtract 165: 100M + D."] },
      { t: "ul", items: ["**Result:** D is at most 31, so it fills only the last 2 digits.", "The digits before them give M."] },
      { t: "key", title: "Rule of the date trick", s: "Subtract 165 from the answer. Then the last two digits are the day, and the rest is the month." },
      exm(3, "Mukta's final answer is 291. Find her date.", ["291 − 165 = 126 = 100M + D", "Last two digits: D = 26; the rest: M = 1", "Date = 26 January (Republic Day)"], "26 January"),
      exm(4, "Mukta's final answer is 1390. Find her date.", ["1390 − 165 = 1225", "D = 25, M = 12", "Date = 25 December"], "25 December"),
      exm(5, "Find the dates if the final answers are (i) 1269 (ii) 394 (iii) 296.", ["(i) 1269 − 165 = 1104, so M = 11, D = 04: 4 November", "(ii) 394 − 165 = 229, so M = 2, D = 29: 29 February (in a leap year)", "(iii) 296 − 165 = 131, so M = 1, D = 31: 31 January"], "4 November, 29 February and 31 January"),
      { t: "dia", id: "ap_datedecode" },
      { t: "h", s: "Changing the steps" },
      { t: "ul", items: ["The steps can be changed, as long as the month ends up multiplied by 100.", "Only the number to subtract changes."] },
      exm(6, "Design a new date trick and find the number to subtract.", ["Steps: month M, × 4, + 3, × 25, + day D", "4M, then 4M + 3, then 100M + 75, then 100M + 75 + D", "Subtract 75 from the answer; the last two digits give the day and the rest gives the month", "Check with 26 January: M = 1 gives 4, 7, 175, and 175 + 26 = 201; 201 − 75 = 126 ✓"], "Subtract 75"),
      { t: "act", title: "Try the trick with a friend", steps: ["Ask a friend to choose their birthday as the date.", "Ask them to follow the six steps and tell you only the final answer.", "Subtract 165 and read off the day and the month."], see: ["You name their birthday without being told."], why: ["The steps turn the date into 100M + D + 165, and subtracting 165 leaves 100M + D."] },
    ],
  },
  {
    id: "ap4", category: "Number pyramids", title: "Number Pyramids", heading: "Each Box Is the Sum of the Two Below",
    sub: "The rule of a pyramid, filling upwards and downwards; example 7.",
    blocks: [
      { t: "ul", items: ["**Number pyramid:** an arrangement of numbers in rows, in which each number is the sum of the two numbers directly below it."] },
      { t: "dia", id: "ap_pyr1" },
      { t: "note", title: "Fig. 2", s: "A number pyramid: 1 + 9 = 10, 9 + 4 = 13, 10 + 13 = 23." },
      { t: "h", s: "Filling a pyramid" },
      { t: "p", s: "Pyramids can be filled in two ways:" },
      { t: "ol", items: ["**Upwards:** add the two numbers below each box.", "**Downwards:** subtract the known number from the number above it (for example 10 − 4 = 6)."] },
      { t: "dia", id: "ap_pyr1b" },
      { t: "note", title: "Fig. 3", s: "Pyramids filled upwards: the bottom row 6, 2 gives 8; the bottom row 3, 4, 3 gives 7, 7 and 14; the bottom row 5, 4, 5, 0 gives 9, 9, 5, then 18, 14, then 32." },
      exm(7, "Fill the pyramid with top 10, second row 4 and ?, and bottom row 1, ?, ?.", ["Right box of row 2: 10 − 4 = 6", "Middle box of the bottom row: 4 − 1 = 3", "Right box of the bottom row: 6 − 3 = 3", "Bottom row: 1, 3, 3; second row: 4, 6; top: 10"], "Bottom row 1, 3, 3 and second row 4, 6"),
      { t: "dia", id: "ap_pyr2" },
    ],
  },
  {
    id: "ap5", category: "Pyramids with letters", title: "Pyramids with Letter-numbers", heading: "When No Box Can Be Filled Directly",
    sub: "Using a letter for an unknown box; examples 8 to 11.",
    blocks: [
      { t: "ul", items: ["Sometimes no box can be filled directly.", "Then a letter-number is used for an unknown box, and an equation is formed."] },
      { t: "dia", id: "ap_pyrx" },
      { t: "note", title: "Fig. 4", s: "Filling a pyramid downwards and with letter-numbers: the equations are a + b = 60, 12 + c = a and c + 8 = b." },
      exm(8, "A pyramid has top 60 and bottom row 12, c, 8; the second row is a, b. Fill it.", ["From the rule: a + b = 60, 12 + c = a, c + 8 = b", "So (12 + c) + (c + 8) = 60", "20 + 2c = 60", "2c = 40, so c = 20", "a = 12 + 20 = 32, b = 20 + 8 = 28"], "Second row 32, 28; bottom row 12, 20, 8"),
      exm(9, "Fill the pyramid with top 50, second row ?, 22 and bottom row 4, x, 6, y.", ["Row 3: 4 + x, x + 6, 6 + y", "Row 2 right: (x + 6) + (6 + y) = 22, so x + y = 10", "Row 2 left: (4 + x) + (x + 6) = 50 − 22 = 28, so 2x = 18 and x = 9", "y = 10 − 9 = 1"], "Bottom row 4, 9, 6, 1; row 3: 13, 15, 7; row 2: 28, 22"),
      exm(10, "Fill the pyramid with second row 40, ?, third row ?, ?, 9 and bottom row 5, x, 7, y.", ["Third row right: 7 + y = 9, so y = 2", "Second row left: (5 + x) + (x + 7) = 40, so 2x = 28 and x = 14", "Third row: 19, 21, 9; second row: 40, 30", "Top = 40 + 30 = 70"], "Bottom row 5, 14, 7, 2; top = 70"),
      exm(11, "Fill the pyramid with top 35, third row ?, ?, 7 and bottom row 3, 5, x, y.", ["Third row: 8, 5 + x, x + y; and x + y = 7", "Second row: 13 + x and (5 + x) + (x + y) = 5 + 2x + y = 12 + x", "Top: (13 + x) + (12 + x) = 35, so 2x = 10 and x = 5", "y = 7 − 5 = 2"], "Bottom row 3, 5, 5, 2; third row 8, 10, 7; second row 18, 17"),
      { t: "dia", id: "ap_pyr3" },
      { t: "note", title: "Fig. 5", s: "The three completed pyramids of examples 9, 10 and 11." },
    ],
  },
];
