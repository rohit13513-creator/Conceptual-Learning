import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 2), Power Play.
// Topics 1 to 8: paper folding, exponential form and the first two laws (solved examples 1 to 19).
// Taken from the teacher's notes; solved examples keep the numbers used in those notes.
// In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction. The divide sign is not used.

/** a solved example with the number it has in the teacher's notes */
export const ex = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const PP_A: CTopic[] = [
  {
    id: "p1", category: "Paper folding", title: "Folding a Sheet of Paper", heading: "A Sheet to the Moon",
    sub: "Doubling again and again.",
    blocks: [
      { t: "ul", items: ["**Exponential growth** (also called **multiplicative growth**): a quantity is multiplied by the same number again and again.", "A sheet of paper **doubles** in thickness every time it is folded."] },
      { t: "p", s: "Take a sheet 0.001 cm thick. After 1 fold it is 0.002 cm, after 2 folds 0.004 cm, after 3 folds 0.008 cm." },
      { t: "dia", id: "pp_fold_first" },
      { t: "table", head: ["Folds", "Thickness", "Compare it with"], rows: [["10", "1.024 cm", "just above 1 cm"], ["17", "about 131 cm", "a little more than 4 feet"], ["26", "about 671 m", "Burj Khalifa is 830 m tall"], ["30", "about 10.7 km", "the height at which planes fly"], ["46", "about 7,03,687 km", "the Moon is 3,84,400 km away"]] },
      { t: "dia", id: "pp_fold_graph" },
      { t: "key", title: "Wonder", s: "Only 46 folds would take the paper past the Moon. That is the power of multiplying." },
    ],
  },
  {
    id: "p2", category: "Paper folding", title: "Thickness after Each Fold", heading: "Folds 18 to 46",
    sub: "Every 10 folds make it 1024 times thicker.",
    blocks: [
      { t: "table", head: ["Fold", "Thickness", "Fold", "Thickness"], rows: [["18","≈ 262 cm","33","≈ 86 km"],["19","≈ 524 cm","34","≈ 172 km"],["20","≈ 10.5 m","35","≈ 344 km"],["21","≈ 21 m","36","≈ 687 km"],["22","≈ 42 m","37","≈ 1,374 km"],["23","≈ 84 m","38","≈ 2,749 km"],["24","≈ 168 m","39","≈ 5,498 km"],["25","≈ 336 m","40","≈ 10,995 km"],["26","≈ 671 m","41","≈ 21,990 km"],["27","≈ 1.3 km","42","≈ 43,980 km"],["28","≈ 2.7 km","43","≈ 87,961 km"],["29","≈ 5.4 km","44","≈ 1,75,922 km"],["30","≈ 10.7 km","45","≈ 3,51,844 km"],["31","≈ 21.5 km","46","≈ 7,03,687 km"],["32","≈ 43 km","",""]] },
      { t: "p", s: "From **any** fold, 10 more folds make the thickness 2^{10} = 1024 times:" },
      { t: "ul", items: ["Fold 0 to 10: 0.001 cm becomes 1.024 cm.", "Fold 10 to 20: 1.024 cm becomes about 10.49 m.", "Fold 20 to 30: about 10.49 m becomes about 10.74 km.", "Fold 30 to 40: about 10.74 km becomes about 10,995 km."] },
      ex(1, "A sheet is 0.001 cm thick. Find its thickness after 5 folds.", ["Thickness = 0.001 × 2 × 2 × 2 × 2 × 2 = 0.001 × 2^{5}", "= 0.001 × 32"], "0.032 cm"),
      ex(2, "By how many times does the thickness increase after any 3 folds?", ["Each fold doubles the thickness.", "3 folds: 2 × 2 × 2 = 2^{3}"], "it becomes 8 times"),
      ex(3, "The starting thickness of a sheet is v. Which expression gives its thickness after 10 folds: 10v, 10 + v, 2 × 10 × v, 2^{10}, 2^{10}v, 10^{2}v?", ["Each fold multiplies the thickness by 2.", "10 folds multiply it by 2^{10}."], "2^{10}v"),
      ex(4, "A sheet is 0.001 cm thick. After how many folds does its thickness first become more than 1 m?", ["1 m = 100 cm, so 0.001 × 2^{n} must be more than 100.", "So 2^{n} must be more than 1,00,000.", "2^{16} = 65,536 is less than 1,00,000.", "2^{17} = 1,31,072 is more than 1,00,000."], "after 17 folds (about 131 cm)"),
    ],
  },
  {
    id: "p3", category: "Exponential form", title: "Exponential Notation", heading: "Base and Exponent",
    sub: "A short way to write repeated multiplication.",
    blocks: [
      { t: "ul", items: ["**Exponential form:** a short way of writing a number multiplied by itself many times.", "n^{a} means n multiplied by itself a times.", "**Base:** the number that is multiplied. **Exponent (power):** how many times it is multiplied."] },
      { t: "dia", id: "pp_base_exp" },
      { t: "p", s: "5^{4} is read as ‘5 raised to the power 4’, ‘5 to the power 4’, ‘5 power 4’ or ‘the 4th power of 5’. The numbers 5^{1}, 5^{2}, 5^{3}, 5^{4}, … are the **powers of 5**." },
      { t: "table", head: ["Product", "Exponential form", "Read as"], rows: [["n × n", "n^{2}", "n squared"], ["n × n × n", "n^{3}", "n cubed"], ["a × a × a × b × b", "a^{3}b^{2}", "a cubed b squared"], ["a × a × b × b × b × b", "a^{2}b^{4}", "a squared b raised to the power 4"]] },
      { t: "note", title: "Do not mix these up", s: "4 + 4 + 4 = 3 × 4 = 12 (repeated addition), but 4 × 4 × 4 = 4^{3} = 64 (repeated multiplication)." },
    ],
  },
  {
    id: "p4", category: "Exponential form", title: "Negative Bases, Zero and Primes", heading: "Signs and Prime Factors",
    sub: "Even and odd powers, and factorising.",
    blocks: [
      { t: "ul", items: ["An **even** power of a negative number is **positive**: (−2)^{4} = 16.", "An **odd** power of a negative number is **negative**: (−4)^{3} = −64.", "Zero to any counting number is zero: 0^{2} = 0, 0^{5} = 0, 0^{n} = 0."] },
      { t: "p", s: "Any number can be written as a product of powers of its **prime factors**:" },
      { t: "eq", lines: ["32400 = 2^{4} × 3^{4} × 5^{2}"] },
      ex(5, "Express in exponential form: (i) 6 × 6 × 6 × 6 (ii) y × y (iii) b × b × b × b (iv) 5 × 5 × 7 × 7 × 7 (v) 2 × 2 × a × a (vi) a × a × a × c × c × c × c × d.", ["(i) 6^{4} (ii) y^{2} (iii) b^{4}", "(iv) 5^{2} × 7^{3}", "(v) 2^{2} × a^{2}", "(vi) a^{3}c^{4}d"], "as written above"),
      ex(6, "Find the values: (i) (−1)^{5} (ii) (−1)^{56} (iii) (−2)^{4}.", ["(i) Odd power of a negative number: (−1)^{5} = −1", "(ii) Even power: (−1)^{56} = 1", "(iii) (−2) × (−2) × (−2) × (−2) = 16"], "−1, 1 and 16"),
      ex(7, "Write each number as a product of powers of its prime factors: (i) 648 (ii) 405 (iii) 540 (iv) 3600.", ["(i) 648 = 2^{3} × 3^{4}", "(ii) 405 = 3^{4} × 5", "(iii) 540 = 2^{2} × 3^{3} × 5", "(iv) 3600 = 2^{4} × 3^{2} × 5^{2}"], "as written above"),
    ],
  },
  {
    id: "p5", category: "Exponential form", title: "Finding Values and Comparing", heading: "Values of Powers",
    sub: "Watch the signs and the brackets.",
    blocks: [
      ex(8, "Find the values: (i) 2 × 10^{3} (ii) 7^{2} × 2^{3} (iii) 3 × 4^{4} (iv) (−3)^{2} × (−5)^{2} (v) 3^{2} × 10^{4} (vi) (−2)^{5} × (−10)^{6}.", ["(i) 2 × 1000 = 2000", "(ii) 49 × 8 = 392", "(iii) 3 × 256 = 768", "(iv) 9 × 25 = 225", "(v) 9 × 10000 = 90,000", "(vi) (−32) × 10,00,000 = −3,20,00,000"], "as worked above"),
      ex(9, "Which is greater: (i) 4^{3} or 3^{4} (ii) 2^{8} or 8^{2} (iii) 100^{2} or 2^{100}?", ["(i) 4^{3} = 64 and 3^{4} = 81", "(ii) 2^{8} = 256 and 8^{2} = 64", "(iii) 100^{2} = 10,000, while 2^{100} = (2^{10})^{10} = 1024^{10}, which is far larger"], "3^{4}, 2^{8} and 2^{100}"),
      ex(10, "Is (−3)^{4} the same as −3^{4}?", ["(−3)^{4} = (−3) × (−3) × (−3) × (−3) = 81", "−3^{4} means −(3 × 3 × 3 × 3) = −81"], "no: one is 81 and the other is −81"),
    ],
  },
  {
    id: "p6", category: "Laws of exponents", title: "All the Laws at a Glance", heading: "Laws of Exponents",
    sub: "Seven rules, each explained next.",
    blocks: [
      { t: "table", head: ["Law", "Rule"], rows: [["Product of powers, same base", "n^{a} × n^{b} = n^{a+b}"], ["Power of a power", "(n^{a})^{b} = (n^{b})^{a} = n^{a × b}"], ["Product of powers, same exponent", "m^{a} × n^{a} = (mn)^{a}"], ["Quotient of powers, same exponent", "[m^{a}|n^{a}] = ([m|n])^{a}, n ≠ 0"], ["Quotient of powers, same base", "[n^{a}|n^{b}] = n^{a−b}, n ≠ 0"], ["Zero exponent", "n^{0} = 1, n ≠ 0"], ["Negative exponent", "n^{−a} = [1|n^{a}], n ≠ 0"]] },
      { t: "note", title: "Check before using a law", s: "Ask first: are the **bases** the same, or are the **exponents** the same? If neither, write the numbers in primes." },
    ],
  },
  {
    id: "p7", category: "Laws of exponents", title: "Same Base: Multiply", heading: "The Stones that Shine",
    sub: "Add the exponents.",
    blocks: [
      { t: "p", s: "A king gives each of his 3 daughters 3 baskets. Each basket has 3 keys, each key opens 3 rooms, each room has 3 tables, each table has 3 necklaces, and each necklace has 3 diamonds." },
      { t: "dia", id: "pp_stones" },
      { t: "p", s: "The number of diamonds is 3^{7}. Split the seven 3s into four and three:" },
      { t: "eq", lines: ["3^{7} = 3^{4} × 3^{3} = 81 × 27 = 2187"] },
      { t: "key", title: "Law 1", s: "To multiply powers of the **same base**, keep the base and **add** the exponents: n^{a} × n^{b} = n^{a+b}." },
      { t: "p", s: "For example p^{4} × p^{6} = p^{10}. Also 3^{7} = 3^{2} × 3^{5}, because 2 + 5 = 7." },
      ex(11, "Find the value of 2^{9} using the product law.", ["2^{9} = 2^{4} × 2^{5}", "= 16 × 32"], "512"),
      ex(12, "Find the value of 5^{7} using the product law.", ["5^{7} = 5^{3} × 5^{4}", "= 125 × 625"], "78,125"),
      ex(13, "Simplify x^{3} × x^{5} × x^{2}.", ["Add the exponents: 3 + 5 + 2 = 10"], "x^{10}"),
      ex(14, "How many diamonds did each daughter get?", ["Levels below a daughter: baskets, keys, rooms, tables, necklaces, diamonds (6 levels).", "Diamonds for one daughter = 3^{6}", "Check: 3 daughters × 3^{6} = 3^{7}"], "729 diamonds"),
      ex(15, "Find n if 2^{3} × 2^{n} = 2^{10}.", ["2^{3} × 2^{n} = 2^{3+n}", "So 3 + n = 10"], "n = 7"),
    ],
  },
  {
    id: "p8", category: "Laws of exponents", title: "Power of a Power", heading: "Groups of Factors",
    sub: "Multiply the exponents.",
    blocks: [
      { t: "p", s: "4^{6} has six factors. Group them in two ways:" },
      { t: "dia", id: "pp_power_power" },
      { t: "p", s: "Both give 4096. In the same way 2^{10} = (2^{2})^{5} = (2^{5})^{2}." },
      { t: "key", title: "Law 2", s: "To raise a power to a power, keep the base and **multiply** the exponents: (n^{a})^{b} = n^{a × b}." },
      ex(16, "Write each as a power of a power in two ways: (i) 8^{6} (ii) 7^{15} (iii) 9^{14} (iv) 5^{8}.", ["(i) 8^{6} = (8^{2})^{3} = (8^{3})^{2}", "(ii) 7^{15} = (7^{3})^{5} = (7^{5})^{3}", "(iii) 9^{14} = (9^{2})^{7} = (9^{7})^{2}", "(iv) 5^{8} = (5^{2})^{4} = (5^{4})^{2}"], "as written above"),
      ex(17, "Write 8^{6} and 9^{14} as powers of a prime number.", ["8 = 2^{3}, so 8^{6} = (2^{3})^{6}", "9 = 3^{2}, so 9^{14} = (3^{2})^{14}"], "2^{18} and 3^{28}"),
      ex(18, "Simplify (x^{2})^{3} × x^{4}.", ["(x^{2})^{3} = x^{6}", "x^{6} × x^{4} = x^{10}"], "x^{10}"),
      ex(19, "Which is greater: (2^{3})^{2}, or 2 raised to the power 3^{2}?", ["(2^{3})^{2} = 2^{6} = 64", "3^{2} = 9, so the second is 2^{9} = 512"], "2^{9}: where the brackets stand changes the value"),
    ],
  },
];
