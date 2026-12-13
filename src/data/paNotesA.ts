import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Class VIII Maths (Ganita Prakash, Part II, Chapter 7), Proportional Reasoning-1.
// Topics 1 to 6: similar images, ratios, simplest form and proportion, checking and missing terms, adding a number, filter coffee.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

export const PA_A: CTopic[] = [
  {
    id: "pa1", category: "Similar images", title: "Observing Similarity in Change", heading: "Same Factor, Same Shape",
    sub: "Why some images look alike and others look distorted.",
    blocks: [
      { t: "ul", items: ["**Similar figures (images):** figures that look alike in shape even though their sizes are different.", "Five images of the same tiger are made in different sizes. Their measurements are in the table."] },
      { t: "table", head: ["Image", "Width (mm)", "Height (mm)", "Looks"], rows: [["A", "60", "40", "normal"], ["B", "40", "20", "elongated"], ["C", "30", "20", "normal"], ["D", "90", "60", "normal"], ["E", "60", "60", "compressed and fatter"]] },
      { t: "dia", id: "pa_images" },
      { t: "h", s: "Changing by the same factor" },
      { t: "key", title: "Factor of change", s: "The number by which a quantity is multiplied to get the new quantity." },
      { t: "ul", items: ["**Images A and C:** width of C is 30 = [1|2] × 60 and height of C is 20 = [1|2] × 40. Both changed by the same factor, so C looks similar to A.", "**Images A and B:** width and height of B are both 20 mm less than A (the same difference by subtraction). But the height of B is half of A and the width is not half of A. The factors are not the same, so B looks different (distorted)."] },
      { t: "dia", id: "pa_factor" },
      { t: "key", title: "Proportional change", s: "When two measurements (like width and height) change by the **same factor** through multiplication, the change is called proportional." },
      { t: "note", title: "Remember", s: "The same difference (subtraction) does not keep the shape; the same factor (multiplication) keeps the shape." },
      { t: "qa", title: "Questions 1 to 4", items: [
        ["Which images look similar and which ones look different?", "Images A, C and D look similar. Images B and E look different: B looks elongated and E looks compressed and fatter."],
        ["Do images B and E look like the other three images? Why?", "No. E is a square (60 × 60) while A, C and D are rectangles with width 1.5 times the height. B is a rectangle, but its width is 2 times its height, so the tiger looks stretched."],
        ["What makes images A, C and D appear similar, and B and E different?", "In A, C and D the width and height change by the same factor. In B and E the width and height do not change by the same factor."],
        ["By what factors do the width and height of image D change as compared to image A? Are the factors the same?", "Width: 90 = [3|2] × 60, so the factor is [3|2]. Height: 60 = [3|2] × 40, so the factor is [3|2]. Yes, both factors are the same, [3|2]."],
      ] },
    ],
  },
  {
    id: "pa2", category: "Ratios", title: "Ratios", heading: "Comparing by Division",
    sub: "Terms of a ratio and what a : b means.",
    blocks: [
      { t: "ul", items: ["**Ratio:** a comparison of two quantities by division, written a : b and read \"a is to b\".", "**Terms of a ratio:** the two numbers a and b in a : b; a is the first term and b is the second term.", "**Meaning of a : b:** for every 'a' units of the first quantity, there are 'b' units of the second quantity."] },
      { t: "dia", id: "pa_ratio" },
      { t: "table", head: ["Image", "Ratio (width : height)", "Meaning"], rows: [["A", "60 : 40", "for every 60 mm of width, 40 mm of height"], ["C", "30 : 20", "for every 30 mm of width, 20 mm of height"], ["D", "90 : 60", "for every 90 mm of width, 60 mm of height"]] },
      { t: "ul", items: ["The ratios of A, C and D are proportional because their terms change by the same factor.", "60 : 40, multiplied by [1|2] in both terms, gives 30 : 20 (the ratio of C).", "60 : 40, multiplied by [3|2] in both terms, gives 90 : 60 (the ratio of D)."] },
      { t: "note", title: "Order matters", s: "The order of the terms matters: width : height = 60 : 40, but height : width = 40 : 60." },
      { t: "qa", title: "Question 5", items: [["By what factor should the ratio 60 : 40 (image A) be multiplied to get 90 : 60 (image D)?", "Factor = 90 divided by 60 = [3|2]. Check: 40 × [3|2] = 60, so the factor is [3|2] for both terms."]] },
    ],
  },
  {
    id: "pa3", category: "Simplest form", title: "Simplest Form and Proportion", heading: "Dividing by the HCF",
    sub: "Reducing ratios, the symbol ::, extremes and means.",
    blocks: [
      { t: "key", title: "Simplest form of a ratio", s: "The ratio obtained by dividing both terms by their HCF, so that the terms have no common factor other than 1." },
      { t: "ol", items: ["**Step 1:** find the HCF of the two terms.", "**Step 2:** divide both terms by the HCF.", "**Step 3:** write the new terms as the ratio."] },
      { t: "dia", id: "pa_simplest" },
      exm(1, "Write the ratios of images A, B, D and E in simplest form.", ["A: HCF of 60 and 40 is 20; [60|20] : [40|20] = 3 : 2", "D: HCF of 90 and 60 is 30; [90|30] : [60|30] = 3 : 2", "B: 40 : 20 = 2 : 1", "E: 60 : 60 = 1 : 1", "A and D both give 3 : 2, so they are proportional; B and E are not"], "A 3 : 2, D 3 : 2, B 2 : 1, E 1 : 1"),
      { t: "h", s: "Proportion" },
      { t: "key", title: "Proportion", s: "When two ratios are the same in their simplest forms, the ratios are said to be **in proportion**, or **proportional**." },
      { t: "ul", items: ["**Symbol '::':** a : b :: c : d means the ratios a : b and c : d are proportional; it is read \"a is to b as c is to d\".", "60 : 40 :: 30 : 20 and 60 : 40 :: 90 : 60.", "**Extremes and means:** in a : b :: c : d, a and d are the extremes (outer terms), and b and c are the means (middle terms)."] },
    ],
  },
  {
    id: "pa4", category: "Problem solving", title: "Problem Solving with Proportional Reasoning", heading: "Checking and Finding a Missing Term",
    sub: "Two kinds of problems, examples 2 to 5.",
    blocks: [
      { t: "ul", items: ["**Proportional reasoning:** solving a problem by comparing ratios and keeping them proportional, that is, changing all related quantities by the same factor.", "Two main types of problems are solved: checking whether two ratios are proportional, and finding a missing term so that two ratios are proportional."] },
      { t: "h", s: "Checking proportionality" },
      { t: "ol", items: ["**Step 1:** reduce each ratio to its simplest form.", "**Step 2:** compare the simplest forms.", "**Step 3:** same simplest forms: proportional; different: not proportional."] },
      exm(2, "Are the ratios 3 : 4 and 72 : 96 proportional?", ["3 : 4 is already in its simplest form", "HCF of 72 and 96 is 24; [72|24] : [96|24] = 3 : 4", "Both simplest forms are 3 : 4, so they are proportional"], "Yes, they are proportional"),
      exm(3, "Nitin built a 60 ft wall with 3 bags of cement. Hari built a 40 ft wall with 2 bags. Nitin worried that Hari's wall is weaker because she used less cement. Is Nitin correct?", ["Compare length of wall : bags of cement", "Nitin: 60 : 3 = 20 : 1", "Hari: 40 : 2 = 20 : 1", "The ratios are proportional, so both walls are equally strong"], "No, Nitin should not worry"),
      { t: "h", s: "Finding the missing term" },
      { t: "ol", items: ["**Step 1:** find the factor of change between the known pair of terms (new term divided by old term).", "**Step 2:** multiply the other term by the same factor.", "**Step 3:** write the proportion and check."] },
      { t: "dia", id: "pa_missing" },
      exm(4, "Kesang made 6 glasses of lemonade with 10 spoons of sugar. She has to make 18 glasses with the same sweetness. How many spoons of sugar should she add?", ["Model: 6 : 10 :: 18 : ?", "Factor of change = [18|6] = 3", "10 × 3 = 30", "6 : 10 :: 18 : 30"], "30 spoons of sugar"),
      exm(5, "Fill in the missing numbers for ratios proportional to 14 : 21: ___ : 42, 6 : ___, 2 : ___.", ["___ : 42: factor = [42|21] = 2, first term = 14 × 2 = 28; ratio 28 : 42", "6 : ___: factor = [6|14] = [3|7] (a fraction), second term = 21 × [3|7] = 9; ratio 6 : 9", "2 : ___: divide 14 and 21 by their HCF 7; ratio 2 : 3"], "28 : 42, 6 : 9 and 2 : 3"),
      { t: "note", title: "The factor can be a fraction", s: "The factor of change need not be a whole number; it can be a fraction such as [3|7]." },
    ],
  },
  {
    id: "pa5", category: "Adding a number", title: "Adding the Same Number", heading: "Why Adding Breaks the Ratio",
    sub: "Example 6 and questions 6 and 7.",
    blocks: [
      exm(6, "When Neelima was 3 years old, her mother's age was 10 times her age. Find the ratio of their ages then and when Neelima is 12 years old. Does it stay the same?", ["At 3 years: mother is 30; ratio 3 : 30 = 1 : 10", "After 9 years: Neelima 12, mother 39; ratio 12 : 39 = 4 : 13", "1 : 10 and 4 : 13 are different, so the ratio does not remain the same"], "No: 1 : 10 becomes 4 : 13"),
      { t: "dia", id: "pa_adding" },
      { t: "key", title: "Add or multiply?", s: "Adding (or subtracting) the same number to both terms **changes** the ratio; only multiplying (or dividing) both terms by the same number keeps it proportional." },
      { t: "qa", title: "Questions 6 and 7", items: [
        ["Is the teacher-to-student ratio of another school proportional to 5 : 170 (5 teachers, 170 students)?", "5 : 170 = 1 : 34 in simplest form. Count the teachers and students of the other school and reduce that ratio. For example, 12 teachers and 408 students give 12 : 408 = 1 : 34, which is proportional. But 20 teachers and 600 students give 1 : 30, which is not proportional."],
        ["Measure the width and height of a blackboard to the nearest cm. Draw a rectangle with width and height proportional to it. Do the rectangles of different students look the same?", "For example, a blackboard of 240 cm by 120 cm has ratio 2 : 1. A rectangle of 8 cm by 4 cm or 6 cm by 3 cm keeps the ratio 2 : 1. All such rectangles have different sizes but the same shape, so they look similar."],
      ] },
    ],
  },
  {
    id: "pa6", category: "Mixtures", title: "Ratios in Mixtures: Filter Coffee", heading: "Strong, Regular and Light",
    sub: "Strength of a mixture and questions 8 and 9.",
    blocks: [
      { t: "key", title: "Strength of a mixture", s: "How much of the main ingredient is present compared to the whole; a bigger share of decoction makes coffee stronger." },
      { t: "p", s: "Manjunath's ratios of coffee decoction to milk (every cup has 50 mL in all):" },
      { t: "table", head: ["Coffee", "Decoction : Milk", "Simplest form", "Decoction out of total"], rows: [["Regular", "15 : 35", "3 : 7", "15 out of 50 = [3|10]"], ["Strong", "20 : 30", "2 : 3", "20 out of 50 = [2|5]"], ["Light", "10 : 40", "1 : 4", "10 out of 50 = [1|5]"]] },
      { t: "dia", id: "pa_coffee" },
      { t: "qa", title: "Question 8", items: [["Why is the 20 : 30 coffee stronger and the 10 : 40 coffee lighter than regular coffee?", "Each cup has 50 mL in all. Strong coffee has 20 mL decoction, more than the 15 mL in regular coffee. Light coffee has only 10 mL decoction, less than 15 mL."]] },
      { t: "p", s: "**Question 9:** write whether the coffee is regular, strong or light for each mixture of decoction and milk: 300 : 600, 150 : 500, 200 : 400, 24 : 56, 100 : 300. Regular has 3 parts decoction out of 10 parts (3 : 7), so compare the share of decoction in each." },
      { t: "table", head: ["Decoction (mL)", "Milk (mL)", "Simplest form", "Share of decoction", "Type"], rows: [["300", "600", "1 : 2", "[1|3] (more than [3|10])", "Strong"], ["150", "500", "3 : 10", "[3|13] (less)", "Light"], ["200", "400", "1 : 2", "[1|3] (more)", "Strong"], ["24", "56", "3 : 7", "[3|10] (equal)", "Regular"], ["100", "300", "1 : 3", "[1|4] (less)", "Light"]] },
      { t: "dia", id: "pa_coffee9" },
    ],
  },
];
