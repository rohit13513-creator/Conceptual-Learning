import type { CTopic } from "./carbonNotesTypes";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 3), A Story of Numbers.
// Topics 15 to 21: multiplication in a base, the abacus, and the place value systems of Mesopotamia, the Maya, China and India.

export const SN_C: CTopic[] = [
  {
    id: "s15", category: "Idea of a base", title: "Multiplication in a Base", heading: "Landmark Times Landmark",
    sub: "In a system with a base, the product of two landmark numbers is a landmark number.",
    blocks: [
      { t: "key", title: "Product of landmark numbers", s: "In a system with a base, the product of any two landmark numbers is **another landmark number**, since 10^{a} × 10^{b} = 10^{a+b}. Multiplying by 10 raises the power by 1, giving the **next** landmark number." },
      { t: "ul", items: ["Bigger numbers are multiplied using the **distributive property**: (a + b + c) × n = an + bn + cn.", "For example, 200 × 10 = (100 + 100) × 10 = 1000 + 1000 = 2000.", "In the Roman system the product of landmark numbers is often **not** a landmark number, so multiplication is hard.", "So a system with a base is efficient both for **writing** numbers and for **arithmetic**. The Hindu number system is built on this idea."] },
      { t: "dia", id: "sn_times10" },
      { t: "table", head: ["Question 27", "Working", "Answer"], rows: [["(i) heel × tadpole", "10 × 10^{5} = 10^{6}", "kneeling man"], ["(ii) coil × lotus", "10^{2} × 10^{3} = 10^{5}", "tadpole"], ["(iii) lotus × lotus", "10^{3} × 10^{3} = 10^{6}", "kneeling man"], ["(iv) finger × kneeling man", "10^{4} × 10^{6} = 10^{10}", "no Egyptian symbol"]] },
      { t: "qa", title: "Questions 26 and 28 to 31", items: [["What is any landmark number multiplied by 10? By 10^{2}?", "× 10 gives the **next** landmark number: 10 × 10 = 10^{2} (coil), 10^{2} × 10 = 10^{3} (lotus), 10^{3} × 10 = 10^{4} (finger), 10^{4} × 10 = 10^{5} (tadpole). × 10^{2} moves **two steps** up: 10^{3} (lotus), 10^{4} (finger), 10^{5} (tadpole), 10^{6} (kneeling man)."], ["Does the property hold in base 5? In any base?", "Yes: 5^{a} × 5^{b} = 5^{a+b}, which is again a landmark number. Yes, for any base n: n^{a} × n^{b} = n^{a+b}."], ["What is the product of a number and 10 in the Egyptian system?", "Each symbol of the number changes into the symbol of the next landmark number."], ["(i) (5 coils, 2 heels, 2 strokes) × 10 (ii) (1 lotus, 1 heel) × 10", "(i) 522 × 10 = 5 lotuses, 2 coils, 2 heels = **5220**. (ii) 1010 × 10 = 1 finger, 1 coil = **10100**."], ["A simple rule to multiply by 10?", "Replace every symbol by the symbol of the **next** landmark number (stroke becomes heel, heel becomes coil, coil becomes lotus, and so on)."]] },
    ],
  },
  {
    id: "s16", category: "Idea of a base", title: "The Abacus and a Base-4 System", heading: "Counters on Lines",
    sub: "A decimal counting board, and what the Egyptian system could not do.",
    blocks: [
      { t: "key", title: "Abacus", s: "A counting board with lines, used from about the **11th century**, even by people using Roman numerals. It works on the **decimal** system." },
      { t: "ul", items: ["Starting from the line for 1, each line stands for the next power of 10.", "For each power of 10, as many counters are put on its line as it occurs in the number.", "A counter **above** a line counts as **5** of that line."] },
      { t: "dia", id: "sn_abacus" },
      { t: "qa", title: "Question 32. How can the abacus add 2907 + 43?", items: [["Method", "Put the two numbers on either side of the middle line and bring the counters of each line together. Ones: 7 + 3 = 10 counters; remove them and add 1 counter to the tens line. Tens: 0 + 4 + 1 = 5; hundreds: 9; thousands: 2. Sum = **2950**. Whenever a line gets 10 counters, remove them and add 1 counter to the next line."]] },
      { t: "dia", id: "sn_abacus_sum" },
      { t: "h", s: "Shortcoming of the Egyptian system" },
      { t: "ul", items: ["The Egyptian system works well up to about a crore (10^{7}), but larger numbers need **new symbols** for higher and higher powers of 10, without end."] },
      { t: "qa", title: "Questions 33 to 35", items: [["Can an Egyptian numeral have one symbol 10 or more times? Why not?", "No. Ten copies of any symbol make the next landmark number, so they are always replaced by one symbol of the next power of 10."], ["Create a base-4 system and represent 1 to 16.", "Landmark numbers: 1 (triangle), 4 (square), 16 (circle). 1, 2, 3 are 1, 2, 3 triangles; 4 is a square; 5, 6, 7 are a square with 1, 2, 3 triangles; 8 is 2 squares; 12 is 3 squares; 16 is a circle."], ["A simple rule to multiply by 5 in the base-5 system?", "Replace each symbol by the symbol of the **next** landmark number: triangle → square → hexagon → circle → wave → arrow."]] },
      { t: "dia", id: "sn_base4" },
    ],
  },
  {
    id: "s17", category: "Place value", title: "The Mesopotamian System", heading: "Base 60 on Clay",
    sub: "A place value system four thousand years old.",
    blocks: [
      { t: "ul", items: ["**Sexagesimal system:** a **base-60** system used in ancient Mesopotamia (also called the Babylonian number system).", "**Mesopotamia:** a region in western Asia, mostly present-day Iraq, where a civilisation flourished about 4000 years ago.", "Its landmark numbers are 1, 60, 60^{2} = 3600, 60^{3} = 216000, … .", "Its effect is still seen in time: 1 hour = 60 minutes, 1 minute = 60 seconds."] },
      { t: "note", title: "Why 60?", s: "Possible reasons: a link with natural periods (a lunar month of about 30 days); ease of writing fractions; and their earlier landmark numbers 1, 10, 60, 600, 3600, 36000 being reduced to just the powers of 60." },
      { t: "p", s: "Two symbols were used: a **wedge for 1** and a **corner wedge for 10**. With them, every number from 1 to 59 is written." },
      { t: "dia", id: "sn_meso_symbols" },
      { t: "key", title: "Rule of 60", s: "No power of 60 can appear 60 or more times; 60 of them are grouped into the next power of 60. For example, (1) × 3600 + (70) × 60 + 2 = (2) × 3600 + (10) × 60 + 2." },
      { t: "h", s: "Compact form" },
      { t: "ul", items: ["Write only the **count of each power of 60** (from 1 to 59) side by side, and drop the symbols for the powers.", "The rightmost group shows the number of 1s, the next group to the left the number of 60s, the next the number of 3600s, and so on.", "A **blank space** was left when a power of 60 did not occur.", "Some scholars think they reached this idea by accident, as their earlier symbols for 1 and 60 looked alike."] },
      { t: "ex", title: "Solved example 7", q: "Represent 640 and 7530 in the Mesopotamian system.", steps: ["640 = (10) × 60 + 40: one corner wedge for the 60s, then four corner wedges for the 1s", "7530 = (2) × 3600 + (5) × 60 + 30: 2 wedges, 5 wedges, 3 corner wedges"], ans: "640: groups 10 and 40. 7530: groups 2, 5 and 30." },
      { t: "dia", id: "sn_meso_numbers" },
      { t: "key", title: "Place value system", s: "A number system with a base in which the **position** of a symbol decides which landmark number it stands for. It needs only a few symbols for all numbers, however large. This is the highest point in the evolution of number systems." },
      { t: "h", s: "Defects of the Mesopotamian system" },
      { t: "ul", items: ["**Ambiguity:** the same numeral could be read in more than one way.", "Spacing between groups was not uniform, so the place of each group was unclear.", "Later Mesopotamians used a **placeholder** symbol (two slanted wedges) for a blank space, like the 0 of today.", "But it was used only in the middle of numbers, not at the end, so 3600 still looked like 1."] },
      { t: "dia", id: "sn_meso_same" },
      { t: "key", title: "Zero as a placeholder", s: "Zero, the symbol for ‘nothing’, is necessary in a place value system to write numbers without confusion." },
      { t: "qa", title: "Questions 36 to 38", items: [["How would they write 20? 50? 100?", "20 = two corner wedges; 50 = five corner wedges. 100 = (1) × 60 + 40 = one wedge in the 60s place and four corner wedges in the 1s place."], ["Represent 63, 132, 200, 60 and 3605.", "63 = (1) × 60 + 3. 132 = (2) × 60 + 12. 200 = (3) × 60 + 20. 60 = (1) × 60 + 0, so the 1s place is blank. 3605 = (1) × 3600 + (0) × 60 + 5, so the 60s place is blank."], ["What is the representation of 3600?", "3600 = (1) × 60^{2}, a single wedge followed by two blank places. Without clear blanks it looks exactly like 1 and 60, which causes confusion."]] },
      { t: "dia", id: "sn_meso_blank" },
    ],
  },
  {
    id: "s18", category: "Place value", title: "The Mayan System", heading: "Dots, Bars and a Shell",
    sub: "A place value system made on the other side of the world.",
    blocks: [
      { t: "key", title: "Mayan number system", s: "A place value system of the Mayan civilisation of Central America (3rd to 10th centuries CE), made **independently of Asia**, with a **shell-shaped placeholder for zero**." },
      { t: "ul", items: ["Its landmark numbers are 1, 20, 20 × 18 = **360**, 20^{2} × 18 = 7200, 20^{3} × 18 = 144000. So it is **almost** a base-20 system.", "The third landmark number is 360 and not 400, perhaps because of their calendar.", "A **dot** stands for 1 and a **bar** for 5; together they show 1 to 19.", "Symbols are written **one below the other**: the lowest group shows the 1s, the group above the 20s, then the 360s, and so on.", "As it is not a true base-20 system, it lacks the easy arithmetic of a system with a base.", "Some European languages still use base 20 in their number names."] },
      { t: "dia", id: "sn_maya_symbols" },
      { t: "qa", title: "Question 39. Represent 77, 100, 361 and 721 in the Mayan system", items: [["(i) 77", "(3) × 20 + (17) × 1: 3 dots above; 3 bars and 2 dots below"], ["(ii) 100", "(5) × 20 + (0) × 1: 1 bar above; shell below"], ["(iii) 361", "(1) × 360 + (0) × 20 + (1) × 1: dot, shell, dot"], ["(iv) 721", "(2) × 360 + (0) × 20 + (1) × 1: 2 dots, shell, dot"]] },
      { t: "dia", id: "sn_maya_numbers" },
    ],
  },
  {
    id: "s19", category: "Place value", title: "Chinese Rod Numerals", heading: "Zong and Heng",
    sub: "Rods that alternate between upright and flat.",
    blocks: [
      { t: "key", title: "Rod numerals", s: "The Chinese number system of rods, used for calculation from at least the **3rd century CE** till the 17th century. It is a **decimal (base-10) place value system**." },
      { t: "ul", items: ["The Chinese also had a separate written system for recording quantities.", "**Zongs:** vertical forms, used for units, hundreds, ten-thousands, … .", "**Hengs:** horizontal forms, used for tens, thousands, hundred-thousands, … .", "A blank space showed a skipped place. It was easier to spot than in the Mesopotamian system, as the symbols are of similar size.", "With a symbol for zero, it would have been a fully developed place value system, very close to the Hindu system."] },
      { t: "dia", id: "sn_rods" },
      { t: "ex", title: "Solved example 8", q: "Read the rod numeral for 2634.", steps: ["2 (heng) in the 10^{3} place, 6 (zong) in the 10^{2} place, 3 (heng) in the 10 place, 4 (zong) in the 1s place", "(2) × 10^{3} + (6) × 10^{2} + (3) × 10 + (4) × 1 = 2634"], ans: "2634" },
      { t: "dia", id: "sn_rods_numbers" },
      { t: "qa", title: "Question 40", items: [["Why did the Chinese probably alternate between zong and heng? If only zongs were used, how would 41 be written? Could it be read in another way?", "Alternating forms make neighbouring places easy to tell apart, even without clear spaces. With zongs only, 41 = |||| | (four rods, then one rod). Without a clear space, the five rods could be read as 5, 14, 23, 32, 41, 113, 122, 212, and so on."]] },
    ],
  },
  {
    id: "s20", category: "Hindu system", title: "The Hindu Number System and Zero", heading: "The Highest Point",
    sub: "Base 10, place value, and zero as a number.",
    blocks: [
      { t: "key", title: "Hindu number system", s: "A **base-10 place value system** with ten digits 0, 1, 2, … , 9. For example, 375 = (3) × 10^{2} + (7) × 10 + (5) × 1. It has had a symbol for 0 **at least since 200 BCE**." },
      { t: "dia", id: "sn_hindu_place" },
      { t: "ul", items: ["Because 0 is a digit and each place has a single digit, there is **no ambiguity** in reading or writing numbers. So it is used all over the world."] },
      { t: "h", s: "Zero as a number" },
      { t: "ul", items: ["In Indian mathematics, 0 was not just a placeholder but a **number in its own right**.", "**Aryabhata** (Āryabhaṭīya, 499 CE) used its properties: 0 + any number = that number, and 0 × any number = 0.", "**Brahmagupta** (Brāhmasphuṭasiddhānta, 628 CE) set out the rules for using 0 as a number, along with negative numbers.", "**Ring:** a set of numbers closed under addition, subtraction and multiplication (any two numbers in the set give another number in the set). Brahmagupta's numbers form one.", "These ideas laid the base of algebra and analysis, and of modern science, technology, computing, accounting and surveying."] },
      { t: "h", s: "Evolution of ideas in number representation" },
      { t: "dia", id: "sn_evolution" },
      { t: "note", title: "Who used place value?", s: "Place value systems were used by the **Mesopotamian (Babylonian), Mayan, Chinese and Indian** civilisations, at different times." },
    ],
  },
  {
    id: "s21", category: "Hindu system", title: "Think About It", heading: "Questions 41 to 43",
    sub: "Base 2 with ukasar and urapon, daily life, and an 8-fingered world.",
    blocks: [
      { t: "p", s: "**Question 41. Form a base-2 place value system using ‘ukasar’ and ‘urapon’ as the digits.** Take urapon (ur) = 0 and ukasar (uk) = 1. The places stand for 1, 2, 4, 8, … . In the Gumulgal system the names simply add up 2s and 1s, so they get longer and longer. In the base-2 place value system the **position** of each word gives its value, so names stay short." },
      { t: "table", head: ["Number", "Base-2 place value (ur = 0, uk = 1)", "Gumulgal"], rows: [["1", "uk", "urapon"], ["2", "uk ur", "ukasar"], ["3", "uk uk", "ukasar-urapon"], ["4", "uk ur ur", "ukasar-ukasar"], ["5", "uk ur uk", "ukasar-ukasar-urapon"], ["6", "uk uk ur", "ukasar-ukasar-ukasar"], ["7", "uk uk uk", "ukasar three times, then urapon"], ["8", "uk ur ur ur", "ukasar four times"]] },
      { t: "qa", title: "Questions 42 and 43", items: [["Where in daily life, and in which professions, do the Hindu numerals and 0 play an important role? How might life have been different without them?", "**Daily life:** money, prices, phone numbers, dates, time, measurements and marks. **Professions:** banking and accounting, engineering, science, computing (computers use only 0 and 1), surveying and shopkeeping. Without them, calculation would be slow and clumsy, and modern science, technology and computers would hardly be possible."], ["If humans had only 8 fingers, how would numbers be written? Write 25 in base 8, base 5 and base 2.", "In base 8 only the digits 0 to 7 would be used, with places 1, 8, 64, … ; in base 5 only 0 to 4, with places 1, 5, 25, … . **25 in base 8:** (3) × 8 + (1) × 1 = **31**. **25 in base 5:** (1) × 25 + (0) × 5 + (0) × 1 = **100**. **25 in base 2:** 16 + 8 + 1 = (1) × 16 + (1) × 8 + (0) × 4 + (0) × 2 + (1) × 1, so the digits are **11001**."]] },
    ],
  },
];
