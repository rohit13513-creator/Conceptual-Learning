import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./snNotesA";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 3), A Story of Numbers.
// Topics 9 to 14: the Roman system, the Egyptian system and the idea of a base (solved examples 1 to 6).

export const SN_B: CTopic[] = [
  {
    id: "s9", category: "Roman system", title: "Roman Numerals", heading: "Landmark Numbers",
    sub: "Seven symbols and a rule for writing any number.",
    blocks: [
      { t: "key", title: "Landmark numbers", s: "Numbers that have their own **new basic symbol** in a number system. Other numbers are built from them." },
      { t: "dia", id: "sn_roman_chips" },
      { t: "h", s: "How to change a Hindu numeral into a Roman numeral" },
      { t: "ol", items: ["Take as many of the **largest** landmark number (1000s) as possible.", "From the rest, take as many 500s as possible, then 100s, 50s, 10s, 5s and 1s.", "Write the symbol of each landmark number as many times as it is taken, from largest to smallest."] },
      { t: "ul", items: ["**Subtractive form:** a smaller symbol written before a bigger one is subtracted: IV = 5 − 1 = 4, IX = 9, XL = 50 − 10 = 40, XC = 90, CD = 400, CM = 900.", "This was not always followed. For example, 40 was sometimes written XXXX.", "The Roman system grew out of the ancient Greek system in about the 8th century BCE in Rome, and spread across Europe with the Roman empire.", "It is efficient for **writing** numbers, but **arithmetic is hard**, especially multiplication and division.", "People using it calculated on a tool called the **abacus**, used only by specially trained people."] },
      { t: "dia", id: "sn_roman_build" },
      ex(1, "Write 27 in Roman numerals.", ["27 = 10 + 10 + 5 + 1 + 1"], "XXVII"),
      ex(2, "Write 2367 in Roman numerals.", ["2367 = 1000 + 1000 + 100 + 100 + 100 + 50 + 10 + 5 + 1 + 1"], "MMCCCLXVII"),
      { t: "qa", title: "Question 10. Represent in the Roman system: (i) 1222 (ii) 2999 (iii) 302 (iv) 715", items: [["(i) 1222", "1000 + 100 + 100 + 10 + 10 + 1 + 1 = **MCCXXII**"], ["(ii) 2999", "1000 + 1000 + 900 + 90 + 9 = **MMCMXCIX**"], ["(iii) 302", "100 + 100 + 100 + 1 + 1 = **CCCII**"], ["(iv) 715", "500 + 100 + 100 + 10 + 5 = **DCCXV**"]] },
    ],
  },
  {
    id: "s10", category: "Roman system", title: "Arithmetic with Roman Numerals", heading: "Adding and Multiplying",
    sub: "Why the Roman system is hard to calculate with.",
    blocks: [
      { t: "p", s: "To add without changing to Hindu numerals, **count each symbol** and then **regroup**: 5 Cs make a D, 5 Is make a V, and so on." },
      ex(3, "Add CCXXXII + CCCCXIII without changing them into Hindu numerals.", ["Count each symbol: C = 2 + 4 = 6, X = 3 + 1 = 4, I = 2 + 3 = 5", "6 Cs = D + C, because 5 Cs make a D", "5 Is = V", "Sum = D C XXXX V = DCXXXXV (or DCXLV)", "Check: 232 + 413 = 645 = DCXLV"], "DCXLV"),
      { t: "dia", id: "sn_roman_add" },
      { t: "qa", title: "Question 11. Do it yourself: LXXXVII + LXXVIII", items: [["Count each symbol", "L = 1 + 1 = 2, X = 3 + 2 = 5, V = 1 + 1 = 2, I = 2 + 3 = 5"], ["Regroup", "2 Ls = C, 5 Xs = L, 2 Vs = X, 5 Is = V"], ["Sum", "**CLXV** (87 + 78 = 165)"]] },
      { t: "h", s: "Multiplying in Roman numerals" },
      { t: "ul", items: ["Break each numeral into landmark numbers and multiply **every part of one by every part of the other** (the distributive property). Then add and regroup.", "The product of two landmark numbers is **not always a landmark number** (for example 250), which makes Roman multiplication hard."] },
      { t: "table", head: ["Product", "Value", "Roman numeral"], rows: [["V × L", "250", "CCL"], ["L × D", "25000", "MMMM … M (25 Ms)"], ["V × D", "2500", "MMD"], ["VII × IX", "63", "LXIII"]] },
      { t: "qa", title: "Questions 12 and 13", items: [["Multiply CCXXXI and MDCCCLII.", "CCXXXI = 231 and MDCCCLII = 1852. 231 × 1852 = 427812. In Roman numerals this needs 427 Ms followed by DCCCXII, which shows how clumsy the system is for large products."]] },
    ],
  },
  {
    id: "s11", category: "Roman system", title: "Comparing the Systems", heading: "Why the Hindu System Wins",
    sub: "Questions 14 to 17.",
    blocks: [
      { t: "qa", title: "Questions 14 and 15", items: [["A group of people on a Pacific island use different sequences of number names to count different objects. What could be the cause of this?", "Different kinds of things (people, fish, coconuts, boats) were counted in different situations, so each got its own set of names. Some things were usually counted in pairs or bundles, so their names grew from that grouping, just like ‘pair’ or ‘dozen’ today."], ["How can +, −, × and ÷ be done in the Gumulgal system?", "**Add:** join the names and turn every two urapons into one ukasar. **Subtract:** remove matching words from the bigger name. **Multiply:** write the first name as many times as the second stands for. **Divide:** split the name into equal groups of the second name and count the groups."]] },
      { t: "table", head: ["Question", "Meaning", "Answer"], rows: [["(i) 9 + 7", "ukasar ×4 + urapon, then ukasar ×3 + urapon", "16 = ukasar written 8 times"], ["(ii) 9 − 6", "ukasar ×4 + urapon, take away ukasar ×3", "3 = ukasar-urapon"], ["(iii) 9 × 4", "9 taken 4 times", "36 = ukasar written 18 times"], ["(iv) 16 ÷ 4", "ukasar ×8, in groups of ukasar-ukasar", "4 groups = ukasar-ukasar"]] },
      { t: "key", title: "Question 16. Why is the Hindu system efficient?", s: "It uses only **ten digits** for every number, however large. It is a **place value system with base 10**. It has **0** as a digit. Adding, subtracting, multiplying and dividing are easy." },
      { t: "qa", title: "Question 17", items: [["Refine the number system made earlier.", "Add more landmark numbers so that big numbers need fewer symbols. For example, dot = 1, line = 5, circle = 25, square = 125. Then 160 = 125 + 25 + 5 + 5, one square, one circle and two lines."]] },
    ],
  },
  {
    id: "s12", category: "Idea of a base", title: "The Egyptian System", heading: "Powers of Ten as Symbols",
    sub: "Around 3000 BCE, along the Nile.",
    blocks: [
      { t: "key", title: "Egyptian number system", s: "A written system made by the Egyptians around **3000 BCE**. Its landmark numbers are the **powers of 10**: each landmark number is 10 times the one before it (1, 10, 100, 1000, …). Its symbols go up to 10^{7}, which is one crore." },
      { t: "dia", id: "sn_egy_symbols" },
      { t: "ul", items: ["A number is grouped into landmark numbers starting from the largest, and each symbol is written as many times as needed.", "No symbol is ever written 10 times, because 10 copies make one symbol of the next power of 10."] },
      ex(4, "Write 324 in Egyptian numerals.", ["324 = 100 + 100 + 100 + 10 + 10 + 1 + 1 + 1 + 1", "So it has 3 coils, 2 heels and 4 strokes"], "3 coils, 2 heels, 4 strokes"),
      { t: "dia", id: "sn_egy_read" },
      { t: "qa", title: "Questions 18 and 19", items: [["Represent 10458, 1023, 2660, 784, 1111 and 70707.", "10458 = 10000 + 4 × 100 + 5 × 10 + 8. 1023 = 1000 + 2 × 10 + 3. 2660 = 2 × 1000 + 6 × 100 + 6 × 10. 784 = 7 × 100 + 8 × 10 + 4. 1111 = 1000 + 100 + 10 + 1. 70707 = 7 × 10000 + 7 × 100 + 7."], ["What numbers do these stand for? (i) 2 coils, 7 heels, 6 strokes (ii) 4 lotuses, 3 coils, 2 heels, 2 strokes", "(i) 200 + 70 + 6 = **276**. (ii) 4000 + 300 + 20 + 2 = **4322**."]] },
    ],
  },
  {
    id: "s13", category: "Idea of a base", title: "The Base of a Number System", heading: "Base 10, Base 5 and Any Base",
    sub: "Landmark numbers that are powers of one number.",
    blocks: [
      { t: "key", title: "Base-n number system", s: "A number system whose landmark numbers start with 1 and each next landmark number is **n times** the one before. So the landmark numbers are the powers of n: n^{0} = 1, n, n^{2}, n^{3}, … ." },
      { t: "ul", items: ["The Egyptian system is a **base-10** system. A base-10 system is also called the **decimal number system**.", "**Base-5 system:** landmark numbers 1, 5, 25, 125, 625, 3125 (powers of 5), given new symbols."] },
      { t: "dia", id: "sn_base5_symbols" },
      ex(5, "Express 143 in the base-5 system.", ["The largest landmark number not more than 143 is 5^{3} = 125", "143 = 125 + 5 + 5 + 5 + 1 + 1 + 1"], "1 circle, 3 squares and 3 triangles"),
      { t: "dia", id: "sn_base5_numbers" },
      { t: "qa", title: "Questions 20 to 23", items: [["Can a system be made by grouping 5 collections instead of 10? Can 5 be replaced by any positive integer?", "Yes, 5 works and gives the base-5 system. Any positive integer **greater than 1** can be used. With 1, every landmark number would be 1, which gives only tally marks."], ["Write 15, 50, 137, 293 and 651 in base 5.", "15 = 5 + 5 + 5, 3 squares. 50 = 25 + 25, 2 hexagons. 137 = 125 + 5 + 5 + 1 + 1, 1 circle, 2 squares, 2 triangles. 293 = 125 + 125 + 25 + 5 + 5 + 5 + 1 + 1 + 1, 2 circles, 1 hexagon, 3 squares, 3 triangles. 651 = 625 + 25 + 1, 1 wave, 1 hexagon, 1 triangle."], ["Is there a number that cannot be represented in base 5 above?", "**0** cannot be represented, because there is no symbol for it. Every positive whole number can be written, because it can always be grouped into powers of 5."], ["Landmark numbers of base 7? Of base n?", "Base 7: 7^{0} = 1, 7^{1} = 7, 7^{2} = 49, 7^{3} = 343, 7^{4} = 2401, … . Base n: n^{0} = 1, n, n^{2}, n^{3}, …"]] },
    ],
  },
  {
    id: "s14", category: "Idea of a base", title: "Addition in a Base", heading: "Regrouping, Like Carrying",
    sub: "Count each symbol, then replace n copies by one of the next landmark number.",
    blocks: [
      { t: "key", title: "Addition with a base", s: "**Count each symbol**, and replace every group of n copies of a landmark number by **one** copy of the next landmark number. This is just like ‘carrying’ in the Hindu system, e.g. in 47 + 56 = 103." },
      { t: "note", title: "Why Roman is harder", s: "In the Roman system the next landmark number is not always the same multiple: 5 Is make a V, but 2 Vs make an X." },
      ex(6, "Add the Egyptian numerals for 87 and 78.", ["Total: 15 heels (10s) and 15 strokes (1s)", "10 strokes = 1 heel, so there are now 16 heels and 5 strokes", "10 heels = 1 coil, so there is 1 coil, 6 heels and 5 strokes"], "165"),
      { t: "dia", id: "sn_egy_add" },
      { t: "qa", title: "Questions 24 and 25", items: [["(i) 9 lotuses, 6 coils, 8 strokes + 5 coils, 6 strokes", "9608 + 506. Strokes 8 + 6 = 14 = 1 heel + 4 strokes. Coils 6 + 5 = 11 = 1 lotus + 1 coil. Lotuses 9 + 1 = 10 = 1 finger. Sum = 1 finger, 1 coil, 1 heel, 4 strokes = **10114**."], ["(ii) 1 lotus, 8 heels + 4 heels, 6 strokes", "1080 + 46. Heels 8 + 4 = 12 = 1 coil + 2 heels; strokes 6. Sum = 1 lotus, 1 coil, 2 heels, 6 strokes = **1126**."], ["Add in base 5: (circle, 2 hexagons, square, 2 triangles) + (3 circles, hexagon, 2 squares, 2 triangles)", "Circles 1 + 3 = 4, hexagons 2 + 1 = 3, squares 1 + 2 = 3, triangles 2 + 2 = 4. No symbol reaches 5, so nothing is regrouped. Sum = 4 circles, 3 hexagons, 3 squares, 4 triangles = **594** (182 + 412)."]] },
      { t: "dia", id: "sn_base5_add" },
    ],
  },
];
