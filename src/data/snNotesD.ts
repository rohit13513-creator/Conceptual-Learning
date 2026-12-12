import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./snNotesA";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 3), A Story of Numbers.
// Topics 22 to 26: important differences, practice examples of five types (examples 9 to 23), Competition Corner (examples 24 to 29), mind map.

export const SN_D: CTopic[] = [
  {
    id: "s22", category: "Revision", title: "Important Differences", heading: "Roman, Egyptian, Mesopotamian and Hindu",
    sub: "Each system compared with the Hindu number system.",
    blocks: [
      { t: "h", s: "Roman and Hindu number systems" },
      { t: "table", head: ["Roman number system", "Hindu number system"], rows: [["Value of a symbol is fixed (V is always 5)", "Value depends on place (5 in 50 means 5 tens)"], ["No symbol for zero", "Has 0 as a digit and as a number"], ["Needs new symbols for bigger numbers", "Ten digits write every number"], ["Arithmetic is hard", "Arithmetic is easy"]] },
      { t: "h", s: "Egyptian and Hindu number systems" },
      { t: "table", head: ["Egyptian number system", "Hindu number system"], rows: [["Base 10, but no place value", "Base 10 with place value"], ["A symbol is repeated up to 9 times", "A digit appears once in each place"], ["Needs a new symbol for each power of 10", "No new symbols needed"]] },
      { t: "h", s: "Mesopotamian and Hindu number systems" },
      { t: "table", head: ["Mesopotamian system", "Hindu number system"], rows: [["Base 60", "Base 10"], ["Blank space (later a placeholder in the middle only)", "0 used in every place, including the end"], ["Same numeral could be read in different ways", "No ambiguity"]] },
      { t: "h", s: "The place value systems side by side" },
      { t: "table", head: ["System", "Base", "Zero", "Symbols"], rows: [["Mesopotamian", "60", "placeholder in the middle only", "wedge (1) and corner wedge (10)"], ["Mayan", "almost 20 (1, 20, 360, 7200, …)", "shell", "dot (1) and bar (5)"], ["Chinese rods", "10", "blank space", "zong and heng rods"], ["Hindu", "10", "0 as a digit and a number", "ten digits 0 to 9"]] },
    ],
  },
  {
    id: "s23", category: "Practice", title: "Practice: Roman Numerals and Landmark Numbers", heading: "Types 1 and 2",
    sub: "Examples 9 to 15.",
    blocks: [
      { t: "p", s: "Questions on number systems are mainly of **five types**: (1) Roman numerals, (2) grouping into landmark numbers, (3) changing a number into another base, (4) Mesopotamian and Mayan numerals, (5) arithmetic in another base." },
      { t: "h", s: "Type 1: Roman numerals" },
      { t: "key", title: "Method", s: "Group the number into 1000s, 900s, 500s, 400s, 100s, 90s, 50s, 40s, 10s, 9s, 5s, 4s and 1s. To read a numeral, add the symbols, but **subtract** a smaller symbol written before a bigger one." },
      ex(9, "Write 49 in Roman numerals.", ["49 = 40 + 9 = XL + IX"], "XLIX"),
      ex(10, "Write 1994 in Roman numerals.", ["1994 = 1000 + 900 + 90 + 4 = M + CM + XC + IV"], "MCMXCIV"),
      ex(11, "Find the value of MCMLXXV and CDXLIV.", ["MCMLXXV = 1000 + 900 + 50 + 10 + 10 + 5 = 1975", "CDXLIV = 400 + 40 + 4 = 444"], "1975 and 444"),
      ex(12, "Write 3888 in Roman numerals and count its symbols.", ["3888 = 3000 + 800 + 80 + 8 = MMM + DCCC + LXXX + VIII"], "MMMDCCCLXXXVIII, with 15 symbols for a 4-digit number"),
      { t: "h", s: "Type 2: grouping into landmark numbers" },
      { t: "key", title: "Method", s: "List the landmark numbers (powers of the base), then take as many of the largest one as possible, then the next, and so on." },
      ex(13, "List the landmark numbers of a base-3 system up to 100.", ["Powers of 3: 1, 3, 9, 27, 81", "The next one, 243, is more than 100"], "1, 3, 9, 27, 81"),
      ex(14, "Write 100 in the base-5 system.", ["100 = 25 + 25 + 25 + 25"], "4 hexagons"),
      ex(15, "Write 500 in the base-5 system.", ["500 = 125 + 125 + 125 + 125"], "4 circles"),
    ],
  },
  {
    id: "s24", category: "Practice", title: "Practice: Other Bases, Mesopotamian and Mayan, Arithmetic", heading: "Types 3, 4 and 5",
    sub: "Examples 16 to 23.",
    blocks: [
      { t: "h", s: "Type 3: changing a number into another base" },
      { t: "key", title: "Method", s: "Write the number using the **place values** (powers of the base) from the largest down. Each place gets a digit from 0 to (base − 1). To get the base-10 value back, **multiply each digit by its place value and add**." },
      ex(16, "Write 45 in base 2.", ["Place values: 32, 16, 8, 4, 2, 1", "45 = 32 + 8 + 4 + 1 = (1) × 32 + (0) × 16 + (1) × 8 + (1) × 4 + (0) × 2 + (1) × 1"], "101101"),
      ex(17, "Write 100 in base 8.", ["Place values: 64, 8, 1", "100 = (1) × 64 + (4) × 8 + (4) × 1"], "144"),
      ex(18, "Find the base-10 value of 213 (base 4) and 1101 (base 2).", ["213 (base 4) = (2) × 16 + (1) × 4 + (3) × 1 = 32 + 4 + 3 = 39", "1101 (base 2) = (1) × 8 + (1) × 4 + (0) × 2 + (1) × 1 = 13"], "39 and 13"),
      ex(19, "Write 2024 in base 5.", ["Place values: 625, 125, 25, 5, 1", "2024 = (3) × 625 + (1) × 125 + (0) × 25 + (4) × 5 + (4) × 1", "= 1875 + 125 + 0 + 20 + 4 = 2024"], "31044"),
      { t: "dia", id: "sn_convert" },
      { t: "h", s: "Type 4: Mesopotamian and Mayan numerals" },
      { t: "key", title: "Method", s: "**Mesopotamian:** group into 3600s, 60s and 1s (each count from 1 to 59). **Mayan:** group into 360s, 20s and 1s (each count from 0 to 19), written bottom to top." },
      ex(20, "Write 4000 in the Mesopotamian way.", ["4000 = (1) × 3600 + 400, and 400 = (6) × 60 + 40", "4000 = (1) × 3600 + (6) × 60 + 40"], "groups 1, 6, 40"),
      ex(21, "Write 1000 in the Mayan way.", ["1000 = (2) × 360 + 280, and 280 = (14) × 20 + 0", "Top to bottom: 2 dots; 2 bars and 4 dots; shell"], "groups 2, 14, 0"),
      { t: "h", s: "Type 5: arithmetic in another base" },
      { t: "key", title: "Method", s: "Add place by place. When a place reaches the base, write the **remainder** and **carry 1** to the next place." },
      ex(22, "Add 23 and 14, both in base 5.", ["1s place: 3 + 4 = 7 = (1) × 5 + 2, write 2, carry 1", "5s place: 2 + 1 + 1 = 4", "Check: 13 + 9 = 22, and 42 (base 5) = 20 + 2 = 22"], "42 (base 5)"),
      ex(23, "Add 34 and 25, both in base 6.", ["1s place: 4 + 5 = 9 = (1) × 6 + 3, write 3, carry 1", "6s place: 3 + 2 + 1 = 6 = (1) × 6 + 0, write 0, carry 1", "Check: 22 + 17 = 39, and 103 (base 6) = 36 + 0 + 3 = 39"], "103 (base 6), with the carried 1 in the 36s place"),
    ],
  },
  {
    id: "s25", category: "Competition Corner", title: "Competition Corner", heading: "Digits, Bases and Weights",
    sub: "Three useful results and examples 24 to 29.",
    blocks: [
      { t: "p", s: "Number-base questions often ask about **place values**, the **number of digits**, or the **base itself**." },
      { t: "key", title: "Result 1: smallest and largest k-digit numbers in base b", s: "The smallest k-digit number in base b is b^{k−1}, and the largest is b^{k} − 1. **Why:** 1 followed by (k − 1) zeros is b^{k−1}; the next number after the largest k-digit number is 1 followed by k zeros, b^{k}." },
      { t: "key", title: "Result 2: finding an unknown base", s: "If a numeral in base b equals a given number, write it in expanded form with b and solve. **Why:** ‘23’ in base b means (2) × b + 3." },
      { t: "key", title: "Result 3: weights in powers of 2", s: "Every whole number is a sum of different powers of 2 (its base-2 numeral), so weights of 1, 2, 4, 8, … kg can balance any whole-number load." },
      ex(24, "What are the smallest and the largest 3-digit numbers in base 5 (give their base-10 values)?", ["Given: base 5, 3 digits. Idea: Result 1", "Smallest = 100 (base 5) = 5^{2} = 25", "Largest = 444 (base 5) = 5^{3} − 1 = 124", "Check: 4 × 25 + 4 × 5 + 4 = 124"], "25 and 124"),
      ex(25, "What is the base-10 value of the largest 3-digit number in base 7?", ["Idea: Result 1", "666 (base 7) = 7^{3} − 1 = 343 − 1 = 342", "Check: 6 × 49 + 6 × 7 + 6 = 294 + 42 + 6 = 342"], "342"),
      ex(26, "How many digits does 1000 have in base 2?", ["Idea: find the powers of 2 around 1000", "2^{9} = 512 is not more than 1000, and 1000 is less than 1024 = 2^{10}", "So the highest place is 2^{9}, and the places go from 2^{0} to 2^{9}", "Check: 512 + 256 + 128 + 64 + 32 + 8 = 1000, so 1000 = 1111101000 (base 2)"], "10 digits"),
      ex(27, "If 23 in base b equals 17 in base 10, find b.", ["Idea: Result 2", "(2) × b + 3 = 17, so 2b = 14 and b = 7", "Check: 2 × 7 + 3 = 17, and the digit 3 is less than 7"], "b = 7"),
      ex(28, "Using weights of 1, 2, 4 and 8 kg only once each, how is a 13 kg load balanced?", ["Idea: Result 3; write 13 in base 2", "13 = 8 + 4 + 1 = 1101 (base 2)", "Check: 8 + 4 + 1 = 13; these 4 weights can balance every load from 1 to 15 kg"], "use the 8 kg, 4 kg and 1 kg weights"),
      { t: "dia", id: "sn_weights" },
      ex(29, "Which is bigger: 1000 (base 3) or 222 (base 4)?", ["Idea: change both to base 10", "1000 (base 3) = 3^{3} = 27", "222 (base 4) = 2 × 16 + 2 × 4 + 2 = 42", "Check: 42 − 27 = 15, which is positive"], "222 (base 4) is bigger"),
    ],
  },
  {
    id: "s26", category: "Mind map", title: "Mind Map", heading: "The Whole Chapter",
    sub: "One picture to revise from.",
    blocks: [{ t: "mindmap" }],
  },
];
