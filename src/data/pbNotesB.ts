import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Proportional Reasoning-2, topics 7 to 13: pie chart questions, inverse proportion, working together, Figure it Out sets 3 and 4.

export const PB_B: CTopic[] = [
  {
    id: "pb7", category: "Figure it Out 2", title: "Figure it Out: Pie Charts", heading: "Questions 9 to 11",
    sub: "Seasons, TV channels and favourite subjects.",
    blocks: [
      { t: "qa", title: "Questions 9 and 10", items: [
        ["360 people voted for their favourite season: 90 summer, 120 rainy and the rest winter. Draw a pie chart.", "Winter = 360 – 90 – 120 = 150. Since the total is 360, each person = 1°. Summer = 90°, rainy = 120°, winter = 150°."],
        ["Draw a pie chart for favourite TV channel: Entertainment 50%, Sports 25%, News 15%, Information 10%.", "Angle = [percent|100] × 360°. Entertainment = 180°, Sports = 90°, News = 54°, Information = 36°."],
      ] },
      { t: "dia", id: "pb_pie2" },
      { t: "qa", title: "Question 11", items: [["Prepare a pie chart of the favourite subjects of the students of a classroom (Language, Arts Education, Vocational Education, Social Science, Physical Education, Maths, Science).", "Collect the number of students for each subject (one subject per student). For example, with 36 students: 6, 3, 3, 5, 4, 9, 6, so each student = [360°|36] = 10°. Angles: 60°, 30°, 30°, 50°, 40°, 90°, 60° (total 360°); then draw as in the steps above."]] },
      { t: "key", title: "Shortcuts", s: "If the total is 360, each person is 1°. If the total is 36, each person is 10°. If the data is in percent, angle = percent × 3.6°." },
    ],
  },
  {
    id: "pb8", category: "Inverse proportion", title: "Inverse Proportions", heading: "When One Goes Up and the Other Comes Down",
    sub: "Direct proportion, example 10, the Lucknow to Kanpur table and the definition.",
    blocks: [
      { t: "ul", items: ["**Direct proportion:** two quantities are in direct proportion when both change by the same factor in the same direction; their quotient stays the same.", "[x_{1}|y_{1}] = [x_{2}|y_{2}] = [x_{3}|y_{3}] = … = k (a constant)"] },
      exm(10, "5 workers move 4500 bricks in a day. How many workers are needed to move 18000 bricks in a day?", ["More bricks → more workers (direct proportion)", "4500 : 18000 :: 5 : x", "x = [18000 × 5|4500] = 20 workers"], "20 workers"),
      { t: "h", s: "When one increases and the other decreases" },
      { t: "p", s: "Time taken from Lucknow to Kanpur by different modes:" },
      { t: "table", head: ["Mode", "Walk", "Bicycle", "Motorcycle", "Car"], rows: [["Speed (km per hour)", "5", "15", "30", "60"], ["Time (hours)", "18", "6", "3", "1.5"], ["Speed × Time", "90", "90", "90", "90"]] },
      { t: "dia", id: "pb_table" },
      { t: "h", s: "Observations from the table" },
      { t: "ul", items: ["Bicycle is 3 times faster than walking ([15|5] = 3), and the time becomes [1|3] ([6|18] = [1|3], 3 times less).", "Motorcycle is 2 times faster than bicycle, and the time becomes [1|2].", "Car is 4 times faster than bicycle ([60|15] = 4), and the time becomes [1|4] of 6 hours, which is 1.5 hours.", "Speed × time = 90 km (the distance) in every case."] },
      { t: "key", title: "Inverse proportion", s: "Two quantities x and y are in inverse proportion if xy = k, where k is a constant. When one changes by a factor n, the other changes by the inverse factor [1|n]. x_{1}y_{1} = x_{2}y_{2} = k and [x_{1}|x_{2}] = [y_{2}|y_{1}]." },
      { t: "p", s: "**Check with walking and car:** x_{1} = 5, x_{2} = 60, y_{1} = 18, y_{2} = 1.5." },
      { t: "eq", lines: ["[x_{1}|x_{2}] = [5|60], which is about 0.0833", "[y_{2}|y_{1}] = [1.5|18], which is about 0.0833 ✓"] },
      { t: "dia", id: "pb_graph" },
    ],
  },
  {
    id: "pb9", category: "Solving inverse", title: "Solving Inverse Proportion Problems", heading: "x_{1}y_{1} = x_{2}y_{2}",
    sub: "Question 12, the three steps and examples 11 to 13.",
    blocks: [
      { t: "qa", title: "Question 12", items: [["Can the Kanpur problem (3 hours at 30 km per hour; how long at 60 km per hour?) be written as 30 : 60 :: 3 : x? Does the time increase or decrease as speed increases?", "No, the time decreases as the speed increases, so it is not a direct proportion. Using inverse proportion: 30 × 3 = 60 × x, so x = [30 × 3|60] = 1.5 hours."]] },
      { t: "h", s: "Solving inverse proportion problems" },
      { t: "ol", items: ["**Step 1:** check that one quantity increases when the other decreases by the same factor.", "**Step 2:** write x_{1} × y_{1} = x_{2} × y_{2}.", "**Step 3:** find the unknown value."] },
      { t: "dia", id: "pb_steps" },
      exm(11, "20 workers take 4 days to lay a road. How many days will 10 workers take?", ["Fewer workers → more days (inverse)", "20 × 4 = 10 × y_{2}", "y_{2} = [20 × 4|10] = 8 days", "Workers halved, days doubled ✓"], "8 days"),
      exm(12, "2 pumps fill a tank in 18 hours. How long will it take if 2 more pumps of the same kind are added?", ["Pumps = 4; more pumps → less time (inverse)", "2 × 18 = 4 × x", "x = [2 × 18|4] = 9 hours"], "9 hours"),
      exm(13, "A school has food for 80 students for 15 days. If 20 more students join, for how many days will the food last?", ["Students = 100; more students → fewer days", "80 × 15 = 100 × x", "x = [80 × 15|100] = 12 days"], "12 days"),
    ],
  },
  {
    id: "pb10", category: "Working together", title: "Working Together", heading: "Adding the Work Done in One Hour",
    sub: "Work rate and example 14, Ram and Shyam.",
    blocks: [
      { t: "ul", items: ["**Work rate:** the part of a job done in 1 unit of time; a job finished in t hours has work rate [1|t] per hour."] },
      exm(14, "Ram cuts a quantity of vegetables in 1 hour and Shyam takes 1.5 hours. How long will they take together?", ["Ram's work in 1 hour = 1 unit; Shyam's = [1|1.5] = [2|3] unit", "Together in 1 hour = 1 + [2|3] = [5|3] units", "Work and time are directly proportional: [5|3] : 1 :: 1 : x", "[5|3] × x = 1 × 1, so x = [3|5] hour", "Time = [3|5] × 60 = 36 minutes"], "36 minutes"),
      { t: "dia", id: "pb_together" },
      { t: "note", title: "Remember", s: "Work and time for the same workers are in direct proportion; the number of workers and the time for the same work are in inverse proportion." },
    ],
  },
  {
    id: "pb11", category: "Figure it Out 3", title: "Figure it Out: Checking Inverse Proportion", heading: "Questions 13 and 14",
    sub: "Which tables are inverse; filling the empty cells.",
    blocks: [
      { t: "qa", title: "Question 13", items: [["Which of these are in inverse proportion? (i) x: 40, 80, 25, 16; y: 20, 10, 32, 50 (ii) x: 40, 80, 25, 16; y: 20, 10, 12.5, 8 (iii) x: 30, 90, 150, 10; y: 15, 5, 3, 45", "(i) xy = 800, 800, 800, 800, so inverse proportion. (ii) xy = 800, 800, 312.5, 128, so not inverse (here [x|y] = 2, so x and y are in direct proportion). (iii) xy = 450, 450, 450, 450, so inverse proportion."]] },
      { t: "qa", title: "Question 14", items: [["Fill in the empty cells if x and y are in inverse proportion: x: 16, 12, ___, 36; y: 9, ___, 48, ___.", "k = 16 × 9 = 144. x = 12 gives y = [144|12] = 12. y = 48 gives x = [144|48] = 3. x = 36 gives y = [144|36] = 4."]] },
      { t: "table", head: ["x", "16", "12", "3", "36"], rows: [["y", "9", "12", "48", "4"]] },
      { t: "dia", id: "pb_inv14" },
    ],
  },
  {
    id: "pb12", category: "Figure it Out 4", title: "Figure it Out: Direct or Inverse", heading: "Questions 15 to 18",
    sub: "Pairs of quantities, pencils, the water tank and the sleeping hours.",
    blocks: [
      { t: "qa", title: "Questions 15 and 16", items: [
        ["Which pairs are in inverse proportion? (i) taps filling a tank and time taken (ii) painters hired and days to paint a fixed wall (iii) distance a car can travel and petrol in the tank (iv) speed of a cyclist and time for a fixed route (v) length of cloth and price at a fixed rate (vi) number of pages to read and time taken at a fixed reading speed", "Inverse: (i), (ii) and (iv): one increases, the other decreases. Direct: (iii), (v) and (vi): both increase together."],
        ["If 24 pencils cost ₹120, how much will 20 pencils cost?", "Direct proportion: 24 : 120 :: 20 : x. x = [120 × 20|24] = ₹100."],
      ] },
      { t: "qa", title: "Question 17", items: [["A tank has water for 20 families for 6 days. If 10 more families move in, how long will the water last? What assumptions are needed?", "Inverse proportion: 20 × 6 = 30 × x. x = [20 × 6|30] = 4 days. Assumptions: every family uses the same amount of water each day, and no water is added or wasted."]] },
      { t: "qa", title: "Question 18", items: [["Fill in the average hours of sleep in a day for each living being from the charts, choosing from 15, 2.5, 20, 8, 3.5, 13, 10.5, 18.", "The dark part of each ring shows the share of the 24-hour day spent sleeping."]] },
      { t: "table", head: ["Living being", "Sleep (hours)", "Living being", "Sleep (hours)"], rows: [["Giraffe", "2.5", "Cat", "13"], ["Elephant", "3.5", "Squirrel", "15"], ["Human", "8", "Python", "18"], ["Dog", "10.5", "Bat", "20"]] },
      { t: "dia", id: "pb_sleep" },
    ],
  },
  {
    id: "pb13", category: "Figure it Out 5", title: "Figure it Out: Transport Pie Chart and More", heading: "Questions 19 to 26",
    sub: "Modes of transport, painters, tanks, chairs, periods, pumps, machines and a car.",
    blocks: [
      { t: "qa", title: "Question 19", items: [["Study the pie chart of modes of transport: (i) the most common mode? (ii) fraction by car? (iii) if 18 children travel by car, how many took part, and how many use taxis? (iv) which two modes have equal numbers?", "(i) Bus (120°, the largest slice). (ii) Car = 360° – (120° + 90° + 60° + 60°) = 30°, so fraction = [30|360] = [1|12]. (iii) [1|12] of the children = 18, so total = 216 children; taxi is not in the chart, so 0 children use taxis. (iv) Cycle and two-wheeler (60° each, 36 children each)."]] },
      { t: "dia", id: "pb_transport" },
      { t: "qa", title: "Questions 20 to 22", items: [
        ["Three workers paint a fence in 4 days. If one more worker joins, how many days will it take? What assumptions are needed?", "Inverse: 3 × 4 = 4 × x, so x = 3 days. Assumption: all workers work at the same speed every day."],
        ["A pump fills 2 tanks of the same size in 6 hours. How long for 5 such tanks?", "Direct: 2 : 6 :: 5 : x. x = [6 × 5|2] = 15 hours."],
        ["Chairs are in 25 rows of 12. If arranged with 20 chairs in each row, how many rows are there?", "Total chairs = 25 × 12 = 300 (constant). Rows = [300|20] = 15 rows."],
      ] },
      { t: "qa", title: "Questions 23 to 26", items: [
        ["A school has 8 periods of 45 minutes a day. How long is each period with 9 periods a day (same total time)?", "Total = 8 × 45 = 360 minutes. Each period = [360|9] = 40 minutes."],
        ["A small pump fills a tank in 3 hours, and a large pump in 2 hours. How long will both take together?", "Work in 1 hour = [1|3] + [1|2] = [5|6] of the tank. Time = [6|5] hours = 1 hour 12 minutes."],
        ["42 machines make some toys in 63 days. How many machines are needed to make them in 54 days?", "Inverse: 42 × 63 = x × 54. x = [42 × 63|54] = 49 machines."],
        ["A car takes 2 hours at 60 km per hour. How long will it take at 80 km per hour?", "Inverse: 60 × 2 = 80 × x. x = [60 × 2|80] = 1.5 hours (1 hour 30 minutes)."],
      ] },
    ],
  },
];
