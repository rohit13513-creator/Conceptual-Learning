import type { CTopic } from "../carbonNotesTypes";
import { examples, practice } from "./build";
import { SK_ROMAN_EX as X } from "./romanEx";

export const SK_ROMAN: CTopic[] = [
  {
    id: "skr1", category: "Basics", title: "What Are Roman Numerals?", heading: "Numbers Written With Letters",
    sub: "Where have you seen I, V and X? Look at a clock.",
    blocks: [
      { t: "key", title: "Hindu-Arabic numerals", s: "The digits **0, 1, 2, 3, 4, 5, 6, 7, 8, 9** that we use every day. They follow place value and have a symbol for zero." },
      { t: "key", title: "Roman numerals", s: "A way of writing numbers with **capital letters** of the English alphabet, used by the ancient Romans." },
      { t: "h", s: "How the Roman system is different" },
      { t: "ul", items: ["There is **no place value**: a symbol has the same value wherever it is written.", "There is **no symbol for zero**.", "Negative numbers and fractions **cannot** be written."] },
      { t: "dia", id: "sk_clock" },
      { t: "p", s: "Roman numerals are still seen on clock faces, chapter headings, the opening pages of books, years on buildings, names of kings and queens (Henry VIII) and events (World War II)." },
      { t: "note", title: "The clock that writes IIII", s: "Many clocks show 4 as IIII, only to make the design look balanced. In all written work, **4 = IV**." },
    ],
  },
  {
    id: "skr2", category: "Basics", title: "The Seven Symbols", heading: "Only Seven Letters to Learn",
    sub: "Every Roman numeral is built from these.",
    blocks: [
      { t: "key", title: "Basic symbols", s: "The **seven letters** from which every Roman numeral is built." },
      { t: "table", head: ["Symbol", "I", "V", "X", "L", "C", "D", "M"], rows: [["Value", "1", "5", "10", "50", "100", "500", "1000"]] },
      { t: "note", title: "Memory trick", s: "**I V**alue **X**ylophones **L**ike **C**ows **D**o **M**ilk. The first letters give I, V, X, L, C, D, M from the smallest to the largest." },
      { t: "ul", items: ["The symbols come in families: **I and V**, **X and L**, **C and D**, and **M** alone.", "I, X, C and M are each **10 times** the one before: 1, 10, 100, 1000."] },
    ],
  },
  {
    id: "skr3", category: "Rules", title: "Repeating and Adding", heading: "Rules 1 and 2: Repeat and Add",
    sub: "II is 2. VI is 6.",
    blocks: [
      { t: "key", title: "Rule 1: Repetition", s: "Writing a symbol again **adds its value again**: II = 2, XX = 20, CCC = 300, MM = 2000." },
      { t: "ul", items: ["Only **I, X, C and M** can be repeated, and **at most 3 times** in a row.", "**V, L and D are never repeated**: VV would be 10, which is already X; LL would be C; DD would be M."] },
      { t: "table", head: ["Wrong", "Right"], rows: [["IIII", "IV (4)"], ["XXXX", "XL (40)"], ["VV", "X (10)"], ["LL", "C (100)"], ["CCCC", "CD (400)"]] },
      { t: "key", title: "Rule 2: Addition", s: "A **smaller symbol written after** (to the right of) a larger symbol is **added**." },
      { t: "eq", lines: ["VI = 5 + 1 = 6", "XII = 10 + 2 = 12", "LX = 50 + 10 = 60", "MDC = 1000 + 500 + 100 = 1600", "MDCLXVI = 1000 + 500 + 100 + 50 + 10 + 5 + 1 = 1666"] },
    ],
  },
  {
    id: "skr4", category: "Rules", title: "Subtracting", heading: "Rules 3 and 4: Take Away",
    sub: "Put the small one in front and it is taken away.",
    blocks: [
      { t: "key", title: "Rule 3: Subtraction", s: "A **smaller symbol written before** (to the left of) a larger symbol is **subtracted**. Only **six pairs** are allowed." },
      { t: "anim", id: "sk-beforeafter" },
      { t: "table", head: ["Pair", "IV", "IX", "XL", "XC", "CD", "CM"], rows: [["Working", "5 − 1", "10 − 1", "50 − 10", "100 − 10", "500 − 100", "1000 − 100"], ["Value", "4", "9", "40", "90", "400", "900"]] },
      { t: "ul", items: ["**I** can be subtracted only from V and X.", "**X** can be subtracted only from L and C.", "**C** can be subtracted only from D and M.", "**V, L and D are never subtracted.**", "Only **one** smaller symbol can be subtracted at a time: IIX is wrong; 8 = VIII."] },
      { t: "note", title: "Easy way to remember", s: "I, X and C can be subtracted only from the **next two larger symbols**." },
      { t: "key", title: "Rule 4: A small symbol in the middle", s: "A smaller symbol placed **between two larger symbols** is subtracted from the symbol **after** it." },
      { t: "eq", lines: ["XIV = X + IV = 10 + 4 = 14", "XIX = X + IX = 10 + 9 = 19", "MCM = M + CM = 1000 + 900 = 1900"] },
      { t: "p", s: "LXL is not allowed; 90 is written **XC**." },
    ],
  },
  {
    id: "skr5", category: "Rules", title: "The Bar", heading: "Rule 5: A Line on Top Means Thousands",
    sub: "How do you write very big numbers?",
    blocks: [
      { t: "key", title: "Bar (vinculum)", s: "A horizontal line drawn over a symbol **multiplies its value by 1000**." },
      { t: "table", head: ["With a bar", "V̅", "X̅", "L̅", "C̅", "D̅", "M̅"], rows: [["Value", "5,000", "10,000", "50,000", "1,00,000", "5,00,000", "10,00,000"]] },
      { t: "p", s: "Without the bar, the largest number that can be written is **3999 = MMMCMXCIX** and the smallest is **1 = I**." },
      ...examples(X, 1, 4),
    ],
  },
  {
    id: "skr6", category: "Converting", title: "Changing Between the Two", heading: "Numbers to Roman and Back",
    sub: "Break the number into thousands, hundreds, tens and ones.",
    blocks: [
      { t: "table", head: ["", "1", "2", "3", "4", "5", "6", "7", "8", "9"], rows: [
        ["Ones", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"],
        ["Tens", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"],
        ["Hundreds", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"],
        ["Thousands", "M", "MM", "MMM", "", "", "", "", "", ""],
      ] },
      { t: "note", title: "See the pattern", s: "The tens row is the ones row with I → X, V → L, X → C. The hundreds row uses X → C, L → D, C → M." },
      { t: "h", s: "Watch a number being built" },
      { t: "anim", id: "sk-build" },
      { t: "h", s: "Number to Roman" },
      { t: "ol", items: ["Break the number into thousands, hundreds, tens and ones.", "Write each part from the table above.", "Join the parts from left to right. Never use a shortcut such as IC or IM."] },
      { t: "h", s: "Roman to number" },
      { t: "ol", items: ["Read the symbols from left to right.", "If a symbol is smaller than the one after it, the two make one pair; take its value from the six pairs.", "Otherwise take the value of the symbol itself.", "Add all the parts."] },
      ...examples(X, 5, 11),
    ],
  },
  {
    id: "skr7", category: "Converting", title: "Sums, Comparing and Order", heading: "Calculating With Roman Numerals",
    sub: "First change to ordinary numbers.",
    blocks: [
      { t: "key", title: "Operations", s: "Roman numerals **cannot be added, subtracted, multiplied or divided directly**. Change to ordinary numbers, calculate, then change back." },
      { t: "table", head: ["Question", "Working", "Answer"], rows: [["L + XXV", "50 + 25 = 75", "LXXV"], ["C − XLV", "100 − 45 = 55", "LV"], ["XII × V", "12 × 5 = 60", "LX"], ["[CXX|VI]", "[120|6] = 20", "XX"]] },
      { t: "p", s: "**Comparing:** change all numerals to ordinary numbers first. More symbols does **not** mean a bigger number: VIII has 4 symbols but is 8, while X has 1 symbol and is 10." },
      { t: "p", s: "**Successor** is 1 more and **predecessor** is 1 less. Change, add or subtract 1, and change back." },
      ...examples(X, 12, 14),
    ],
  },
  {
    id: "skr8", category: "Revision", title: "Mistakes and Facts", heading: "Common Mistakes and Important Facts",
    sub: "Read this before every test.",
    blocks: [
      { t: "table", head: ["Number", "Wrong", "Right", "Why"], rows: [
        ["8", "IIX", "VIII", "Only one symbol can be subtracted"],
        ["49", "IL", "XLIX", "I can be subtracted only from V and X"],
        ["95", "VC", "XCV", "V is never subtracted"],
        ["99", "IC", "XCIX", "I cannot be subtracted from C"],
        ["490", "XD", "CDXC", "X can be subtracted only from L and C"],
        ["990", "XM", "CMXC", "X cannot be subtracted from M"],
        ["1999", "MIM", "MCMXCIX", "Write each place value separately"],
      ] },
      { t: "ul", items: [
        "There are **7** basic symbols. **I, X, C, M** can be repeated. **V, L, D** are never repeated or subtracted.",
        "Largest number without a bar: **3999** (MMMCMXCIX).",
        "Most symbols: below 100, **88** = LXXXVIII (8 symbols); below 1000, **888** = DCCCLXXXVIII (12); below 4000, **3888** = MMMDCCCLXXXVIII (15).",
        "A 0 digit is simply left out: 2006 = MMVI, 1050 = ML.",
        "All seven symbols together: MDCLXVI = **1666**.",
      ] },
    ],
  },
  ...practice("skr", X, 15, 63),
  {
    id: "skr_map", category: "Mind map", title: "Mind Map", heading: "Roman Numerals at a Glance", sub: "The whole topic on one page.",
    blocks: [{ t: "mindmap" }],
  },
  {
    id: "skr_cc", category: "Competition Corner", title: "Counting Puzzles", heading: "Competition Corner: Counting Patterns",
    sub: "Harder questions for a high rank.",
    blocks: [
      { t: "key", title: "Symbol count", s: "The symbols in a numeral are the total of those in its ones, tens, hundreds and thousands parts. In each place the digits 1 to 9 need **1, 2, 3, 2, 1, 2, 3, 4, 2** symbols, so **8** (VIII, LXXX, DCCC) always needs the most." },
      { t: "key", title: "A symbol in a range", s: "To count how often a symbol appears from 1 to n, look place by place: **L** appears in every number from 40 to 89, since 40 to 49 use XL and 50 to 89 begin with L." },
      ...examples(X, 64, 75),
    ],
  },
];
