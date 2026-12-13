import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Proportional Reasoning-2, topics 14 to 16: important differences, practice examples (two parts).

export const PB_C: CTopic[] = [
  {
    id: "pb14", category: "Differences", title: "Important Differences", heading: "Pairs That Are Easy to Mix Up",
    sub: "Direct and inverse; geographical and road distance; two terms and many terms.",
    blocks: [
      { t: "h", s: "Direct proportion and inverse proportion" },
      { t: "table", head: ["Direct proportion", "Inverse proportion"], rows: [
        ["Both quantities increase (or decrease) together", "One increases while the other decreases"],
        ["Quotient is constant: [x|y] = k", "Product is constant: xy = k"],
        ["x changes by factor n, y changes by n", "x changes by factor n, y changes by [1|n]"],
        ["Example: pencils and cost", "Example: speed and time for a fixed distance"],
      ] },
      { t: "h", s: "Geographical distance and road distance" },
      { t: "table", head: ["Geographical distance", "Road distance"], rows: [
        ["Straight-line distance between two places", "Distance along the roads"],
        ["Found from the map using RF", "Usually longer, because roads bend"],
      ] },
      { t: "h", s: "Ratio with two terms and ratio with many terms" },
      { t: "table", head: ["Two terms", "Many terms"], rows: [
        ["Compares two quantities, e.g. 2 : 1", "Compares several quantities, e.g. 8 : 4 : 2 : 1"],
        ["Parts: [a × x|a + b], [b × x|a + b]", "Parts: [a × x|a + b + c + …], [b × x|a + b + c + …] and so on"],
      ] },
      { t: "dia", id: "pb_diff" },
    ],
  },
  {
    id: "pb15", category: "Practice examples (1)", title: "Practice Examples: Types 1 to 4", heading: "Maps, Many Terms, Dividing, Pie Charts",
    sub: "Examples 15 to 22.",
    blocks: [
      { t: "p", s: "**Types of questions:** the main question types on proportional relationships, each with its method and examples." },
      { t: "h", s: "Type 1: Map scale (RF)" },
      { t: "p", s: "**Method:** convert the RF into '1 cm = ___ km', then multiply (or divide) by the map distance." },
      exm(15, "RF 1 : 40,00,000. Map distance 7.5 cm. Actual distance?", ["1 cm = 40 km", "7.5 × 40 = 300 km"], "300 km"),
      exm(16, "RF 1 : 50,000. Actual distance 4 km. Map distance?", ["1 cm = 50,000 cm = 0.5 km", "Map distance = [4|0.5] = 8 cm"], "8 cm"),
      { t: "h", s: "Type 2: Ratios with many terms (one quantity known)" },
      { t: "p", s: "**Method:** find the value of one part from the known quantity, then multiply each term." },
      exm(17, "Flour : sugar : butter = 4 : 2 : 3. With 600 g flour, find sugar and butter.", ["1 part = [600|4] = 150 g", "Sugar = 300 g, butter = 450 g"], "Sugar 300 g and butter 450 g"),
      exm(18, "A : B : C = 5 : 7 : 9 and C = 63. Find A + B.", ["1 part = [63|9] = 7", "A = 35, B = 49, A + B = 84"], "84"),
      { t: "h", s: "Type 3: Dividing a whole in many parts" },
      { t: "p", s: "**Method:** part = whole × [its term|sum of terms]." },
      exm(19, "Divide ₹7,200 in the ratio 1 : 2 : 3 : 4 : 5 : 9.", ["Sum = 24; 1 part = [7200|24] = 300", "Parts: ₹300, ₹600, ₹900, ₹1,200, ₹1,500, ₹2,700"], "₹300, ₹600, ₹900, ₹1,200, ₹1,500 and ₹2,700"),
      exm(20, "The angles of a quadrilateral are in the ratio 2 : 3 : 4 : 6. Find them.", ["Sum of angles = 360°; sum of terms = 2 + 3 + 4 + 6 = 15; one part = [360°|15] = 24°", "Angles: 48°, 72°, 96°, 144°"], "48°, 72°, 96° and 144°"),
      { t: "h", s: "Type 4: Pie chart angles" },
      { t: "p", s: "**Method:** angle = [quantity|total] × 360°; percentages: angle = percent × 3.6°." },
      exm(21, "Expenses: food ₹6,000, rent ₹4,500, travel ₹1,500, savings ₹3,000 (total ₹15,000). Find the angles.", ["Each ₹1,000 = [360°|15] = 24°", "Food 144°, rent 108°, travel 36°, savings 72° (total 360° ✓)"], "144°, 108°, 36° and 72°"),
      exm(22, "A slice of 72° represents 30 students. How many students in all?", ["72° is [72|360] = [1|5] of the total", "Total = 30 × 5 = 150 students"], "150 students"),
      { t: "dia", id: "pb_types1" },
    ],
  },
  {
    id: "pb16", category: "Practice examples (2)", title: "Practice Examples: Types 5 to 8", heading: "Direct or Inverse, Working Together, Mixed",
    sub: "Examples 23 to 32.",
    blocks: [
      { t: "h", s: "Type 5: Direct or inverse?" },
      { t: "p", s: "**Method:** ask whether the second quantity goes up or down when the first goes up." },
      exm(23, "Number of articles and their cost at a fixed price.", ["More articles → more cost", "Direct"], "Direct"),
      exm(24, "Number of people sharing a pizza and the share of each.", ["More people → smaller share", "Inverse"], "Inverse"),
      { t: "h", s: "Type 6: Inverse proportion problems" },
      { t: "p", s: "**Method:** x_{1}y_{1} = x_{2}y_{2}." },
      exm(25, "12 men build a wall in 10 days. How many men will build it in 8 days?", ["12 × 10 = x × 8", "x = [120|8] = 15 men"], "15 men"),
      exm(26, "A journey takes 5 hours at 48 km per hour. Find the speed to finish it in 4 hours.", ["48 × 5 = x × 4", "x = 60 km per hour"], "60 km per hour"),
      exm(27, "Food lasts 30 days for 400 soldiers. After 10 days, 100 soldiers leave. How long will the rest of the food last?", ["Food left = for 400 soldiers for 20 days", "400 × 20 = 300 × x", "x = [8000|300] = 26 [2|3] days"], "26 [2|3] days, about 27 days"),
      { t: "h", s: "Type 7: Working together" },
      { t: "p", s: "**Method:** add the work rates [1|a] + [1|b]; time = [1|combined rate]." },
      exm(28, "A does a job in 6 days, B in 12 days. Together?", ["Rate = [1|6] + [1|12] = [3|12] = [1|4]", "Time = 4 days"], "4 days"),
      exm(29, "Tap A fills a tank in 4 hours; tap B empties it in 6 hours. Both open: time to fill?", ["Each hour tap A fills [1|4] of the tank and tap B empties [1|6], so the net is [1|12] of the tank", "Time = 12 hours"], "12 hours"),
      { t: "h", s: "Type 8: Mixed direct and inverse" },
      { t: "p", s: "**Method:** handle one quantity at a time; for each, decide direct or inverse and multiply by the right factor." },
      exm(30, "6 pumps fill 3 tanks in 8 hours. How long will 4 pumps take to fill 2 tanks?", ["Tanks 3 → 2 (direct): time × [2|3]", "Pumps 6 → 4 (inverse): time × [6|4]", "Time = 8 × [2|3] × [6|4] = 8 hours"], "8 hours"),
      exm(31, "5 printers print 2000 pages in 4 hours. How many pages will 8 printers print in 3 hours?", ["Printers 5 → 8 (direct): pages × [8|5]", "Hours 4 → 3 (direct): pages × [3|4]", "Pages = 2000 × [8|5] × [3|4] = 2400 pages"], "2400 pages"),
      exm(32, "A car covers a distance in 6 hours at 50 km per hour. How fast must it go to cover double the distance in 8 hours?", ["Distance = 50 × 6 = 300 km; double = 600 km", "Speed = [600|8] = 75 km per hour"], "75 km per hour"),
      { t: "dia", id: "pb_types2" },
    ],
  },
];
