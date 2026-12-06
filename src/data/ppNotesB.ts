import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./ppNotesA";

// Topics 9 to 16: the other laws, power lines and counting combinations (solved examples 20 to 48).

export const PP_B: CTopic[] = [
  {
    id: "p9", category: "Laws of exponents", title: "Same Exponent: Multiply and Divide", heading: "The Magical Pond",
    sub: "Multiply or divide the bases.",
    blocks: [
      { t: "p", s: "The lotuses in a magical pond double every day and the pond is full on day 30. So it was **half** full on day 29, not on day 15. Starting with 1 lotus, there are 2^{30} when full and 2^{29} when half full." },
      { t: "dia", id: "pp_pond" },
      { t: "p", s: "In another pond the lotuses triple every day. 1 lotus doubles for 4 days (2^{4} = 16), then all are moved to the tripling pond for 4 days:" },
      { t: "eq", lines: ["2^{4} × 3^{4} = (2 × 3)^{4} = 6^{4} = 1296"] },
      { t: "p", s: "Changing the order gives 3^{4} × 2^{4}, which is the same number." },
      { t: "key", title: "Law 3", s: "Same exponent: m^{a} × n^{a} = (mn)^{a}, and [m^{a}|n^{a}] = ([m|n])^{a} when n is not 0." },
      ex(20, "Find the value of 2^{5} × 5^{5}.", ["2^{5} × 5^{5} = (2 × 5)^{5} = 10^{5}"], "1,00,000"),
      ex(21, "Find the value of 4^{3} × 25^{3}.", ["4^{3} × 25^{3} = (4 × 25)^{3} = 100^{3}"], "10,00,000"),
      ex(22, "Find the value of 2^{6} × 5^{4}.", ["The exponents differ, so split 2^{6} = 2^{2} × 2^{4}.", "2^{6} × 5^{4} = 2^{2} × (2^{4} × 5^{4}) = 4 × 10^{4}"], "40,000"),
      ex(23, "Simplify [10^{4}|5^{4}] and write it in exponential form.", ["[10^{4}|5^{4}] = ([10|5])^{4}"], "2^{4} = 16"),
      ex(24, "Find the value of [15^{3}|5^{3}].", ["[15^{3}|5^{3}] = ([15|5])^{3} = 3^{3}"], "27"),
      ex(25, "Find the value of [12^{5} × 2^{5}|8^{5}].", ["12^{5} × 2^{5} = 24^{5}", "[24^{5}|8^{5}] = ([24|8])^{5} = 3^{5}"], "243"),
    ],
  },
  {
    id: "p10", category: "Laws of exponents", title: "Same Base: Divide", heading: "Halving a Line",
    sub: "Subtract the exponents.",
    blocks: [
      { t: "p", s: "A line 16 = 2^{4} units long is halved again and again:" },
      { t: "dia", id: "pp_halving" },
      { t: "ul", items: ["Halved once: [2^{4}|2] = 2^{3} = 8 units.", "Halved twice: [2^{4}|2^{2}] = 2^{2} = 4 units.", "Halved three times: [2^{4}|2^{3}] = 2^{1} = 2 units."] },
      { t: "key", title: "Law 4", s: "To divide powers of the same base, keep the base and **subtract** the exponents: [n^{a}|n^{b}] = n^{a−b}, n ≠ 0." },
      { t: "note", title: "Why n cannot be 0", s: "Every power of 0 is 0, and division by 0 is not possible." },
      ex(26, "Find [2^{100}|2^{25}] in powers of 2.", ["Subtract the exponents: 100 − 25 = 75"], "2^{75}"),
      ex(27, "Find the value of [5^{7}|5^{4}].", ["[5^{7}|5^{4}] = 5^{7−4} = 5^{3}"], "125"),
      ex(28, "Simplify [3^{5} × 3^{4}|3^{6}].", ["3^{5} × 3^{4} = 3^{9}", "[3^{9}|3^{6}] = 3^{3}"], "27"),
      ex(29, "Find the units digit of [2^{224}|4^{32}].", ["4 = 2^{2}, so 4^{32} = 2^{64}", "[2^{224}|2^{64}] = 2^{160}", "Units digits of powers of 2 repeat as 2, 4, 8, 6.", "160 leaves remainder 0 on dividing by 4, so 2^{160} ends like 2^{4} = 16"], "6"),
    ],
  },
  {
    id: "p11", category: "Zero and negative", title: "Zero Exponent", heading: "The Power Zero",
    sub: "Anything (not zero) to the power 0 is 1.",
    blocks: [
      { t: "p", s: "Use the quotient law when both exponents are equal:" },
      { t: "eq", lines: ["2^{0} = 2^{4−4} = [2^{4}|2^{4}] = [16|16] = 1"] },
      { t: "key", title: "Law 5", s: "n^{0} = 1 for every number n that is not 0." },
      ex(30, "Find the values: (i) 7^{0} (ii) (−5)^{0} (iii) 5^{0} + 3^{0}.", ["(i) 7^{0} = 1", "(ii) (−5)^{0} = 1", "(iii) 1 + 1 = 2"], "1, 1 and 2"),
      ex(31, "Find the value of (2^{3})^{0} × 9.", ["(2^{3})^{0} = 8^{0} = 1", "1 × 9 = 9"], "9"),
      ex(32, "Find the value of 3^{0} × 4^{2} − 2^{0}.", ["3^{0} = 1, 4^{2} = 16 and 2^{0} = 1", "1 × 16 − 1"], "15"),
    ],
  },
  {
    id: "p12", category: "Zero and negative", title: "Negative Exponents", heading: "Below Zero",
    sub: "A negative power is one over the positive power.",
    blocks: [
      { t: "p", s: "Halve the line of 2^{4} units five times:" },
      { t: "eq", lines: ["[2^{4}|2^{5}] = [1|2], and 2^{4−5} = 2^{−1}"] },
      { t: "p", s: "So 2^{−1} = [1|2]. Halving ten times gives 2^{−6} = [1|2^{6}] = [1|64] unit." },
      { t: "key", title: "Law 6", s: "n^{−a} = [1|n^{a}] and n^{a} = [1|n^{−a}], for n not 0." },
      { t: "p", s: "For example 10^{−3} = [1|10^{3}] and 7^{−2} = [1|7^{2}]. All the laws hold for **any integers** a and b." },
      ex(33, "Write equivalent forms: (i) 2^{−4} (ii) 10^{−5} (iii) (−7)^{−2} (iv) (−5)^{−3} (v) 10^{−100}.", ["(i) 2^{−4} = [1|2^{4}] = [1|16]", "(ii) 10^{−5} = [1|10^{5}] = [1|1,00,000]", "(iii) (−7)^{−2} = [1|(−7)^{2}] = [1|49]", "(iv) (−5)^{−3} = [1|(−5)^{3}] = −[1|125]", "(v) 10^{−100} = [1|10^{100}]"], "as written above"),
      ex(34, "Simplify in exponential form: (i) 2^{−4} × 2^{7} (ii) 3^{2} × 3^{−5} × 3^{6} (iii) p^{3} × p^{−10} (iv) 2^{4} × (−4)^{−2} (v) 8^{p} × 8^{q}.", ["(i) 2^{−4+7} = 2^{3}", "(ii) 3^{2−5+6} = 3^{3}", "(iii) p^{3−10} = p^{−7}", "(iv) (−4)^{−2} = [1|16] = [1|2^{4}], so the product is 1 = 2^{0}", "(v) 8^{p+q}"], "as worked above"),
      ex(35, "Find the value of ([2|3])^{−2}.", ["([2|3])^{−2} is one over ([2|3])^{2}", "([2|3])^{2} = [4|9], and one over [4|9] is [9|4]"], "[9|4]"),
      ex(36, "Simplify and write in exponential form: (i) 10^{−2} × 10^{−5} (ii) [5^{7}|5^{4}] (iii) [9^{−7}|9^{4}] (iv) (13^{−2})^{−3} (v) m^{5}n^{12}(mn)^{9}.", ["(i) 10^{−2−5} = 10^{−7}", "(ii) 5^{7−4} = 5^{3}", "(iii) 9^{−7−4} = 9^{−11}", "(iv) (−2) × (−3) = 6, so 13^{6}", "(v) m^{5}n^{12} × m^{9}n^{9} = m^{14}n^{21}"], "as worked above"),
    ],
  },
  {
    id: "p13", category: "Laws of exponents", title: "Using Several Laws", heading: "Mixed Examples",
    sub: "Pick the law that fits each step.",
    blocks: [
      ex(37, "Write each number as a product of two or more powers in three ways: (i) 64^{3} (ii) 192^{8} (iii) 32^{−5}.", ["(i) 64^{3} = 2^{18} = 2^{10} × 2^{8} = 4^{5} × 4^{4} = 8^{3} × 8^{3}", "(ii) 192 = 2^{6} × 3, so 192^{8} = 2^{48} × 3^{8} = 2^{40} × 2^{8} × 3^{8} = 2^{40} × 6^{8}", "(iii) 32^{−5} = 2^{−25} = 2^{−10} × 2^{−15} = 2^{−5} × 2^{−20} = 4^{−12} × 2^{−1}"], "these are some of many ways"),
      ex(38, "Which of these are the same number: 2^{4} × 3^{6}, 6^{4} × 3^{2}, 6^{10}, 18^{2} × 6^{2}, 6^{24}?", ["2^{4} × 3^{6} = 16 × 729 = 11,664", "6^{4} × 3^{2} = 2^{4} × 3^{4} × 3^{2} = 11,664", "18^{2} × 6^{2} = 108^{2} = 11,664", "6^{10} and 6^{24} are much larger."], "2^{4} × 3^{6}, 6^{4} × 3^{2} and 18^{2} × 6^{2}"),
      ex(39, "Always true, only sometimes true or never true? (i) Cube numbers are also square numbers. (ii) Fourth powers are also square numbers. (iii) The fifth power of a number is divisible by its cube. (iv) The product of two cube numbers is a cube number. (v) q^{46} is both a 4th power and a 6th power (q prime).", ["(i) Sometimes: 64 = 4^{3} = 8^{2} is a square, but 8 = 2^{3} is not.", "(ii) Always: n^{4} = (n^{2})^{2}", "(iii) Always, for n not 0: [n^{5}|n^{3}] = n^{2}", "(iv) Always: a^{3} × b^{3} = (ab)^{3}", "(v) Never: 46 is divisible by neither 4 nor 6."], "sometimes, always, always, always, never"),
      ex(40, "64 = 8^{2} = 4^{3} is both a square and a cube. Describe all such numbers.", ["A number that is both is a sixth power: n^{6} = (n^{3})^{2} = (n^{2})^{3}", "For example 1^{6} = 1, 2^{6} = 64, 3^{6} = 729, 4^{6} = 4096"], "exactly the sixth powers, and there are infinitely many"),
    ],
  },
  {
    id: "p14", category: "Power lines", title: "Power Lines", heading: "Powers on a Line",
    sub: "Up multiplies, down divides.",
    blocks: [
      { t: "p", s: "A **power line** places the powers of one number in order. Each step up **multiplies** by the base and each step down **divides** by it." },
      { t: "dias", ids: ["pp_line4", "pp_line7"] },
      { t: "ul", items: ["4^{7} is 4^{2} = 16 times 4^{5}, since 16,384 = 16 × 1024.", "4^{2} is 4^{4} = 256 times 4^{−2}, since 2 − (−2) = 4."] },
      ex(41, "Use the power line of 7 to write each as a power of 7: (i) 2401 × 49 (ii) 49^{3} (iii) 343 × 2401 (iv) [16807|49].", ["(i) 7^{4} × 7^{2} = 7^{6}", "(ii) (7^{2})^{3} = 7^{6}", "(iii) 7^{3} × 7^{4} = 7^{7}", "(iv) [7^{5}|7^{2}] = 7^{3}"], "7^{6}, 7^{6}, 7^{7}, 7^{3}"),
      ex(42, "Write as a power of 7: (i) [7|343] (ii) [16807|823543] (iii) 117649 × [1|343] (iv) [1|343] × [1|343].", ["(i) [7^{1}|7^{3}] = 7^{−2}", "(ii) [7^{5}|7^{7}] = 7^{−2}", "(iii) 7^{6} × 7^{−3} = 7^{3}", "(iv) 7^{−3} × 7^{−3} = 7^{−6}"], "7^{−2}, 7^{−2}, 7^{3}, 7^{−6}"),
    ],
  },
  {
    id: "p15", category: "Combinations", title: "Counting Combinations", heading: "How Many Ways?",
    sub: "Multiply the number of choices.",
    blocks: [
      { t: "key", title: "Multiplication principle", s: "If one choice can be made in m ways and a second in n ways, both together can be made in m × n ways. When the same choice repeats, the count becomes a **power**." },
      { t: "p", s: "Estu has 4 dresses and 3 caps. For each cap any of the 4 dresses can be chosen:" },
      { t: "dia", id: "pp_outfits" },
      { t: "h", s: "Passwords on a lock" },
      { t: "p", s: "If a problem is hard, first solve a simpler one." },
      { t: "ul", items: ["2-digit lock: 10 × 10 = 10^{2} = 100 passwords (00 to 99).", "3-digit lock: 10^{3} = 1000 passwords.", "5-digit lock: 10^{5} = 1,00,000 passwords (00000 to 99999)."] },
      { t: "dia", id: "pp_lock" },
      ex(43, "Roxie has 7 dresses, 2 hats and 3 pairs of shoes. In how many ways can she dress up?", ["Ways = 7 × 2 × 3"], "42 ways"),
      ex(44, "A lock has 6 slots, each showing a letter from A to Z. How many passwords are possible?", ["Each slot has 26 choices.", "Passwords = 26^{6}"], "30,89,15,776 passwords"),
      ex(45, "A locker has a 5-character passcode, each character a digit (0 to 9) or a letter (A to Z). How many codes are possible?", ["Each character has 10 + 26 = 36 choices.", "Codes = 36^{5}"], "6,04,66,176 codes"),
    ],
  },
  {
    id: "p16", category: "Combinations", title: "More Counting", heading: "Codes and Numbers",
    sub: "Packets, pincodes and vehicle codes.",
    blocks: [
      ex(46, "A dairy makes 8.5 billion milk packets a year and wants a different digit code (0 to 9) for each. How many digits should the code have?", ["A code with n digits gives 10^{n} codes.", "8.5 billion = 8.5 × 10^{9}", "10^{9} is less than this, but 10^{10} is more."], "10 digits"),
      ex(47, "How many 6-digit codes are possible if the first digit cannot be 0 (as in pincodes)?", ["First digit: 9 choices (1 to 9)", "Each of the other 5 digits: 10 choices", "Codes = 9 × 10^{5}"], "9,00,000 codes"),
      ex(48, "A vehicle code has 3 letters followed by 2 digits. How many codes are possible?", ["Letters: 26^{3} = 17,576 ways", "Digits: 10^{2} = 100 ways", "Codes = 17,576 × 100"], "17,57,600 codes"),
    ],
  },
];
