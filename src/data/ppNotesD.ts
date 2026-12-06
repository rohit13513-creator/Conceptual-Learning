import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./ppNotesA";

// Topics 28 to 33: Competition Corner (solved examples 77 to 103), summary and the mind map.

export const PP_D: CTopic[] = [
  {
    id: "p28", category: "Competition Corner", title: "Useful Results", heading: "Results for Exams",
    sub: "Seven shortcuts worth knowing.",
    blocks: [
      { t: "ol", items: ["**Equal powers:** if a^{m} = a^{n} (a not 0, 1 or −1), then m = n.", "**Units digits:** powers of 2, 3, 7 and 8 repeat their units digit every 4 powers.", "Powers of 4 and 9 repeat every 2 powers.", "Powers of 0, 1, 5 and 6 always end in the same digit.", "**Adding equal powers:** 2^{n} + 2^{n} = 2^{n+1} and 3^{n} + 3^{n} + 3^{n} = 3^{n+1}.", "**Number of digits:** x × 10^{y} in standard form (y at least 0) has y + 1 digits.", "**Comparing powers:** make the exponents equal, or the bases equal."] },
      { t: "dia", id: "pp_units" },
      { t: "note", title: "Finding a units digit", s: "Divide the exponent by 4. Remainder 1, 2 or 3 picks that place in the cycle; remainder 0 picks the 4th place." },
    ],
  },
  {
    id: "p29", category: "Competition Corner", title: "Worked Examples: Set 1", heading: "Units Digits and Equations",
    sub: "Match the bases.",
    blocks: [
      ex(77, "Find the units digit of 7^{100}.", ["Units digits of powers of 7: 7, 9, 3, 1, then repeat.", "100 leaves remainder 0 on dividing by 4, so 7^{100} ends like 7^{4}."], "1"),
      ex(78, "Find the units digit of 3^{2026}.", ["Units digits of powers of 3: 3, 9, 7, 1, then repeat.", "2026 leaves remainder 2, so 3^{2026} ends like 3^{2}."], "9"),
      ex(79, "Solve 2^{x+1} = 64.", ["64 = 2^{6}", "x + 1 = 6"], "x = 5"),
      ex(80, "Solve 3^{2x−1} = 243.", ["243 = 3^{5}", "2x − 1 = 5, so 2x = 6"], "x = 3"),
      ex(81, "Solve 5^{x} = [1|125].", ["[1|125] = [1|5^{3}] = 5^{−3}"], "x = −3"),
      ex(82, "Solve 4^{x} = 8^{x−1}.", ["4^{x} = (2^{2})^{x} = 2^{2x}", "8^{x−1} = (2^{3})^{x−1} = 2^{3x−3}", "2x = 3x − 3"], "x = 3"),
      ex(83, "Find n if 9^{n} = 27^{4}.", ["9^{n} = 3^{2n} and 27^{4} = 3^{12}", "2n = 12"], "n = 6"),
      ex(84, "Which is greater: 2^{300} or 3^{200}?", ["2^{300} = (2^{3})^{100} = 8^{100}", "3^{200} = (3^{2})^{100} = 9^{100}"], "3^{200}"),
      ex(85, "Which is greater: 2^{100} or 5^{40}?", ["2^{100} = (2^{5})^{20} = 32^{20}", "5^{40} = (5^{2})^{20} = 25^{20}"], "2^{100}"),
    ],
  },
  {
    id: "p30", category: "Competition Corner", title: "Worked Examples: Set 2", heading: "Simplify and Count Digits",
    sub: "Write everything in primes.",
    blocks: [
      ex(86, "Simplify [2^{5} × 8^{3}|16^{2}].", ["8^{3} = 2^{9} and 16^{2} = 2^{8}", "2^{5+9−8} = 2^{6}"], "64"),
      ex(87, "Find the value of (−1)^{99} + (−1)^{100} + (−1)^{101}.", ["(−1)^{99} = −1, (−1)^{100} = 1, (−1)^{101} = −1", "−1 + 1 − 1"], "−1"),
      ex(88, "Find the value of 2^{10} + 2^{10}.", ["2^{10} + 2^{10} = 2 × 2^{10} = 2^{11}"], "2048"),
      ex(89, "Find the value of ([1|2])^{−3} + ([1|3])^{−2}.", ["([1|2])^{−3} = 2^{3} = 8", "([1|3])^{−2} = 3^{2} = 9"], "17"),
      ex(90, "Find x if ([3|4])^{3} × ([3|4])^{−6} = ([3|4])^{2x−1}.", ["Left side = ([3|4])^{3−6} = ([3|4])^{−3}", "2x − 1 = −3, so 2x = −2"], "x = −1"),
      ex(91, "If 2^{a} = 32 and 3^{b} = 81, find a^{b} + b^{a}.", ["2^{a} = 2^{5}, so a = 5", "3^{b} = 3^{4}, so b = 4", "5^{4} + 4^{5} = 625 + 1024"], "1649"),
      ex(92, "How many digits does 4^{10} × 5^{20} have?", ["4^{10} = 2^{20}", "2^{20} × 5^{20} = 10^{20}"], "21 digits"),
      ex(93, "How many digits does 2^{10} × 5^{12} have?", ["2^{10} × 5^{12} = (2^{10} × 5^{10}) × 5^{2}", "= 25 × 10^{10} = 2.5 × 10^{11}"], "12 digits"),
      ex(94, "Find the smallest counting number n for which 2^{n} is more than 1000.", ["2^{9} = 512 is less than 1000.", "2^{10} = 1024 is more than 1000."], "n = 10"),
    ],
  },
  {
    id: "p31", category: "Competition Corner", title: "Worked Examples: Set 3", heading: "Mixed Challenge",
    sub: "Standard form and trickier sums.",
    blocks: [
      ex(95, "Find (6 × 10^{8}) × (5 × 10^{−3}) in standard form.", ["(6 × 5) × 10^{8−3} = 30 × 10^{5}", "30 = 3 × 10^{1}"], "3 × 10^{6}"),
      ex(96, "Light travels 3 × 10^{8} m every second and takes 500 seconds to reach the Earth from the Sun. Find the distance.", ["Distance = 3 × 10^{8} × 500", "= 15 × 10^{10}"], "1.5 × 10^{11} m"),
      ex(97, "A bacterium splits into 2 every 20 minutes. Starting with one, how many are there after 4 hours?", ["4 hours = 240 minutes = 12 periods of 20 minutes", "Bacteria = 2^{12}"], "4096"),
      ex(98, "Find the units digit of 8^{43}.", ["Units digits of powers of 8: 8, 4, 2, 6, then repeat.", "43 leaves remainder 3, so 8^{43} ends like 8^{3} = 512"], "2"),
      ex(99, "Find the units digit of 2^{50} + 3^{50}.", ["50 leaves remainder 2.", "2^{50} ends like 2^{2} = 4 and 3^{50} ends like 3^{2} = 9", "4 + 9 = 13"], "3"),
      ex(100, "Find m if [5^{m}|5^{−3}] = 5^{5}.", ["[5^{m}|5^{−3}] = 5^{m+3}", "m + 3 = 5"], "m = 2"),
      ex(101, "Find x if 2^{x} + 2^{x} + 2^{x} + 2^{x} = 2^{10}.", ["The left side is 4 × 2^{x} = 2^{x+2}", "x + 2 = 10"], "x = 8"),
      ex(102, "Simplify [3^{−5} × 10^{−5} × 125|5^{−7} × 6^{−5}].", ["10^{−5} = 2^{−5} × 5^{−5}, 125 = 5^{3} and 6^{−5} = 2^{−5} × 3^{−5}", "The powers of 2 and of 3 cancel.", "What is left: 5^{−5+3−(−7)} = 5^{5}"], "3125"),
      ex(103, "Find the value of (2^{−1} + 3^{−1} + 4^{−1})^{0}.", ["The bracket is [13|12], which is not zero.", "Any non-zero number to the power 0 is 1."], "1"),
    ],
  },
  {
    id: "p32", category: "Revision", title: "Summary and Check Yourself", heading: "Revision",
    sub: "Everything on one page.",
    blocks: [
      { t: "table", head: ["Idea", "Key result"], rows: [["Exponential form", "n^{a} = n × n × … × n (a times)"], ["Product law", "n^{a} × n^{b} = n^{a+b}"], ["Power of a power", "(n^{a})^{b} = n^{ab}"], ["Same exponent", "m^{a} × n^{a} = (mn)^{a}"], ["Quotient law", "[n^{a}|n^{b}] = n^{a−b}, n ≠ 0"], ["Zero and negative", "n^{0} = 1 and n^{−a} = [1|n^{a}], n ≠ 0"], ["Scientific notation", "x × 10^{y}, x at least 1 and less than 10"], ["Growth", "Linear growth adds, exponential growth multiplies"]] },
      { t: "qa", items: [["Is 2^{3} × 2^{4} equal to 2^{12}?", "No. Add the exponents: 2^{7}."], ["Is 3^{2} + 3^{2} equal to 3^{4}?", "No. It is 2 × 3^{2} = 18."], ["Is 5^{0} equal to 0?", "No. It is 1."], ["Is 2^{−3} a negative number?", "No. It is [1|8], which is positive."], ["Is 45 × 10^{3} in standard form?", "No. Write it as 4.5 × 10^{4}."]] },
    ],
  },
  {
    id: "p33", category: "Mind map", title: "Mind Map", heading: "The Whole Chapter",
    sub: "One picture to revise from.",
    blocks: [{ t: "mindmap" }],
  },
];
