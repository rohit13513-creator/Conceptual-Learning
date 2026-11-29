import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class VIII Maths, Tales by Dots and Lines (NCERT Ganita Prakash Part II, Chapter 5). Topics 1 to 8: the mean, how it changes, the median.
// Written from the teacher's notes; solved examples 1 to 57 keep the numbers used in those notes.
// In every text: **bold** makes bold, [a|b] is a stacked fraction, _{..} is a subscript. A letter touching a digit becomes a subscript,
// so spreadsheet cell names are passed through cells(), which puts an invisible joiner between them.

/** a solved example with the number it has in the teacher's notes */
export const ex = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });
/** an additional worked example */
export const more = (q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: "One more example", q, steps, ans });
export const cells = (s: string): string => s.replace(/([A-Za-z)])(\d)/g, "$1⁠$2");

export const TD_A: CTopic[] = [
  {
    id: "t1", category: "Mean", title: "Mean and Median: Recall", heading: "Two Measures of the Centre",
    sub: "What the chapter explores, and the mean of two numbers.",
    blocks: [
      { t: "p", s: "Two big ideas are explored in this chapter." },
      { t: "ol", items: [
        "**The balancing act:** a new way of looking at the mean and the median, and how they change when the data changes.",
        "**Visualising data:** line graphs, infographics and activity strips, and how to read them.",
      ] },
      { t: "ul", items: [
        "**Mean (average, arithmetic mean):** the sum of all the values divided by the number of values.",
        "**Median:** the middle value when the data is arranged in order. If the number of values is even, it is the average of the two middle values.",
        "**Dot plot:** a number line on which each value is shown by a dot; repeated values are stacked one above another.",
      ] },
      { t: "eq", lines: ["Mean = [sum of the values|number of values]"] },
      { t: "p", s: "For **two** numbers the mean lies exactly **halfway** between them." },
      { t: "dia", id: "td_two" },
      more("Find the mean and the median of 4, 9, 5, 12, 10.", ["Sum = 4 + 9 + 5 + 12 + 10 = 40", "Mean = 40 ÷ 5 = 8", "In order: 4, 5, 9, 10, 12; the middle value is 9"], "Mean 8, median 9"),
    ],
  },
  {
    id: "t2", category: "Mean", title: "The Mean as a Balancing Point", heading: "Equal Distances on Both Sides",
    sub: "The see-saw idea.",
    blocks: [
      { t: "key", title: "Key idea", s: "The **total distance** of the values on the **left** of the mean equals the total distance of the values on the **right**." },
      { t: "ul", items: [
        "**Simple idea:** if the dots were equal weights on a see-saw, the mean is the point where the see-saw balances.",
        "The mean is **not always** the midpoint of the smallest and the largest values.",
      ] },
      { t: "dia", id: "td_balance" },
      ex(1, "Show that 12 is the balancing point of the data 10, 10, 11, 17. Is it the midpoint of the extremes?",
        ["Mean = (10 + 10 + 11 + 17) ÷ 4 = 48 ÷ 4 = 12", "Distances on the left: 2 + 2 + 1 = 5", "Distance on the right: 17 − 12 = 5", "LHS = RHS, so 12 is the balancing point", "Midpoint of the extremes = (10 + 17) ÷ 2 = 13.5, which is not the mean"], "12 balances the data; the midpoint 13.5 is not the mean"),
    ],
  },
  {
    id: "t3", category: "Mean", title: "Only One Balancing Point", heading: "There Is Just One Centre",
    sub: "What happens at any other point.",
    blocks: [
      { t: "ul", items: [
        "If a point **larger** than the mean is taken, all the distances on the left increase and those on the right decrease, so the balance breaks.",
        "If a point **smaller** than the mean is taken, the left distances decrease and the right distances increase.",
        "So the mean is the **only** balancing point.",
      ] },
      { t: "dia", id: "td_one_centre" },
      more("Check that 6 balances 2, 4, 9 and 9, and that 7 does not.", ["At 6: left 4 + 2 = 6, right 3 + 3 = 6", "At 7: left 5 + 3 = 8, right 2 + 2 = 4"], "6 is the mean; 7 is not a balancing point"),
    ],
  },
  {
    id: "t4", category: "Changing data", title: "Including or Removing a Value", heading: "Which Way Does the Mean Move?",
    sub: "Six rules for the mean.",
    blocks: [
      { t: "table", head: ["Change", "Effect on the mean"], rows: [
        ["Include a value greater than the mean", "Mean increases"], ["Include a value less than the mean", "Mean decreases"], ["Include a value equal to the mean", "Stays the same"],
        ["Remove a value greater than the mean", "Mean decreases"], ["Remove a value less than the mean", "Mean increases"], ["Remove a value equal to the mean", "Stays the same"],
      ] },
      { t: "dia", id: "td_include2" },
      { t: "note", title: "Fair share idea", s: "A newcomer with **more** than the fair share adds extra to the pool, so everyone's share goes up. A newcomer with **less** lowers everyone's share." },
      ex(2, "The data 4, 4, 6, 8, 10, 12, 13, 15, 16, 22 has mean 11. Find the new mean when (i) 20 is included (ii) 5 is included.",
        ["Sum = 11 × 10 = 110", "(i) New mean = (110 + 20) ÷ 11 = 130 ÷ 11 ≈ 11.82, an increase since 20 > 11", "(ii) New mean = (110 + 5) ÷ 11 = 115 ÷ 11 ≈ 10.45, a decrease since 5 < 11"], "(i) about 11.82 (ii) about 10.45"),
      { t: "dia", id: "td_include" },
    ],
  },
  {
    id: "t5", category: "Changing data", title: "Keeping the Mean Unchanged", heading: "New Values That Balance",
    sub: "Include or remove values without moving the mean.",
    blocks: [
      { t: "key", title: "Rule", s: "The mean stays the same if the values included (or removed) **balance each other** about the mean: total distance below = total distance above." },
      ex(3, "The mean of some data is 9. Include (i) 2 values (ii) 2 values below and 1 above the mean (iii) 2 values above and 1 below, without changing the mean.",
        ["(i) Equal distances on both sides: 7 and 11", "(ii) 8 and 7 are 1 + 2 = 3 below; 12 is 3 above", "(iii) 10 and 11 are 1 + 2 = 3 above; 6 is 3 below", "In each case the distances balance"], "(i) 7, 11 (ii) 8, 7, 12 (iii) 10, 11, 6"),
      { t: "dia", id: "td_experiment" },
    ],
  },
  {
    id: "t6", category: "Changing data", title: "Adding to Every Value", heading: "The Whole Plot Slides",
    sub: "Mean plus k, with a proof.",
    blocks: [
      { t: "ul", items: ["**Add k** to every value: the mean **increases by k**.", "**Subtract k** from every value: the mean **decreases by k**.", "The dot plot slides along the line, so the mean keeps the same position relative to the data."] },
      { t: "dia", id: "td_shift" },
      { t: "h", s: "Proof (adding a fixed number)" },
      { t: "ul", items: ["**Given:** n values x_{1}, x_{2}, ..., x_{n} with mean a.", "**To prove:** after adding k to every value, the new mean is a + k."] },
      { t: "ol", items: [
        "New mean = [(x_{1} + k) + (x_{2} + k) + ... + (x_{n} + k)|n]",
        "= [x_{1} + x_{2} + ... + x_{n} + nk|n], because k is added n times.",
        "= [x_{1} + x_{2} + ... + x_{n}|n] + [nk|n]",
        "= a + k, because the first part is the old mean.",
      ] },
      { t: "note", title: "Subtracting", s: "Subtracting k is the same as adding −k, so the new mean is a − k." },
    ],
  },
  {
    id: "t7", category: "Changing data", title: "Multiplying Every Value", heading: "The Mean Is Multiplied Too",
    sub: "Doubling, and a worked example.",
    blocks: [
      { t: "ul", items: ["**Multiply** every value by k: the mean is **multiplied by k**.", "**Divide** every value by k: the mean is **divided by k**."] },
      { t: "dia", id: "td_double" },
      { t: "h", s: "Proof (multiplying by a fixed number)" },
      { t: "ol", items: [
        "New mean = [kx_{1} + kx_{2} + ... + kx_{n}|n]",
        "= [k(x_{1} + x_{2} + ... + x_{n})|n], by the distributive property.",
        "= k × a, because the bracket divided by n is the old mean.",
      ] },
      ex(4, "Find the mean of 8, 3, 10, 13, 4, 6, 7, 7, 8, 8, 5. Then find the mean when (i) 10 is added to every value (ii) 1 is subtracted from every value (iii) every value is doubled.",
        ["Sum = 79 and there are 11 values", "Mean = 79 ÷ 11 ≈ 7.18", "(i) 7.18 + 10 = 17.18", "(ii) 7.18 − 1 = 6.18", "(iii) 2 × 7.18 = 14.36"], "7.18; (i) 17.18 (ii) 6.18 (iii) 14.36"),
    ],
  },
  {
    id: "t8", category: "Median", title: "Tinkering with the Median", heading: "Does the Middle Move?",
    sub: "Including values above or below the median.",
    blocks: [
      { t: "ul", items: [
        "The median has an **equal number** of values below it and above it.",
        "Including a value **greater** than the median: the median **increases or stays the same**.",
        "Including a value **less** than the median: the median **decreases or stays the same**.",
        "It stays the same when the values around the middle are equal.",
      ] },
      { t: "dia", id: "td_median" },
      ex(5, "The data 3, 5, 7, 8, 11, 12, 13 has median 8. Find the median when 11 is included.",
        ["New data: 3, 5, 7, 8, 11, 11, 12, 13 (8 values)", "Median = average of the 4th and 5th values", "= (8 + 11) ÷ 2 = 9.5"], "Median 9.5 (it increased)"),
      { t: "dia", id: "td_median_book" },
    ],
  },
];
