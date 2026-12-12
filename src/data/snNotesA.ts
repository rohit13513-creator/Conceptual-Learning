import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class VIII Maths (Ganita Prakash, Part I, Chapter 3), A Story of Numbers.
// Topics 1 to 8: where our numerals came from, the mechanism of counting, early ways of counting, the idea of grouping.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction. The divide sign is not used.

/** a solved example with the number it has in the teacher's notes */
export const ex = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const SN_A: CTopic[] = [
  {
    id: "s1", category: "Origin", title: "History of the Hindu Numerals", heading: "Where Our Numbers Came From",
    sub: "From the Stone Age to every corner of the world.",
    blocks: [
      { t: "ul", items: ["**Need for counting:** even in the Stone Age, people counted their food, their animals, goods in trade and offerings in rituals.", "They also kept track of days, to know and predict the new moon, the full moon and the start of a season.", "Their numbers were **not** written the way numbers are written today."] },
      { t: "h", s: "Origin in India" },
      { t: "ul", items: ["**Indian number names:** ancient texts like the Yajurveda Samhita gave names to numbers based on powers of 10, much as they are said today."] },
      { t: "table", head: ["Name", "Number"], rows: [["eka", "one"], ["dasha", "ten"], ["shata", "hundred"], ["sahasra", "thousand"], ["āyuta", "ten thousand"], ["and so on", "up to 10^{12} and beyond"]] },
      { t: "ul", items: ["The **digits 0 to 9** also started and developed in India, about 2000 years ago."] },
      { t: "key", title: "Two landmarks", s: "**Bakhshali manuscript** (c. 3rd century CE): the first known writing of numbers with ten digits, including 0 (written as a dot). **Aryabhata** (c. 499 CE): the first mathematician to fully explain the Indian system of 10 symbols and to do long scientific calculations with it." },
      { t: "h", s: "Spread of the Indian numerals" },
      { t: "dia", id: "sn_journey" },
      { t: "table", head: ["Time", "Event"], rows: [["About 800 CE", "Reached the Arab world"], ["c. 825", "Al-Khwārizmī (after whom the word ‘algorithm’ is named) wrote On the Calculation with Hindu Numerals"], ["c. 830", "Al-Kindi wrote On the Use of the Hindu Numerals"], ["About 1100 CE", "Reached Europe and parts of Africa"], ["About 1200", "Italian mathematician Fibonacci urged Europe to adopt them"], ["By the 17th century", "Fully adopted in Europe (Roman numerals were slowly given up)"]] },
      { t: "note", title: "Laplace's praise", s: "The French mathematician **Pierre-Simon Laplace** (1749 to 1827) praised the Indian idea of writing every number with ten symbols, each having a place value and an absolute value. It made calculation easy." },
    ],
  },
  {
    id: "s2", category: "Origin", title: "Names of the Numerals", heading: "Hindu, Arabic or Hindu-Arabic?",
    sub: "Why one set of digits has had three names.",
    blocks: [
      { t: "dia", id: "sn_names" },
      { t: "ul", items: ["**Hindu numerals:** the name used by Arab scholars like Al-Khwārizmī and Al-Kindi.", "**Arabic numerals:** the name used in Europe, because Europe learnt them from the Arab world. This name is a mistake that is now being corrected.", "**Correct names in use today:** ‘Hindu numerals’, ‘Indian numerals’ and the in-between name ‘Hindu-Arabic numerals’.", "Here ‘Hindu’ means the **land and people** the numbers came from, not a religion.", "The shapes of the digits 0 to 9 changed slowly over time (the book shows this in Fig. 1 on its page 50)."] },
    ],
  },
  {
    id: "s3", category: "Counting", title: "The Mechanism of Counting", heading: "The Herder and the Sticks",
    sub: "One-to-one mapping.",
    blocks: [
      { t: "ul", items: ["**Counting:** finding the number of objects in a collection.", "A Stone Age herder with cows has to answer three questions **without number names or written numbers**:"] },
      { t: "ol", items: ["Have all the cows come back safely after grazing?", "Are there fewer cows than the neighbour has?", "If fewer, how many more are needed to match the neighbour?"] },
      { t: "key", title: "One-to-one mapping", s: "Matching each object with **exactly one** item (a stick, a sound or a symbol), so that no two objects are matched with the same item." },
      { t: "h", s: "Method 1: using objects" },
      { t: "ul", items: ["Keep **one stick (or pebble) for each cow**.", "The final bundle of sticks shows the number of cows. Matching cows with sticks shows if any cow is missing.", "Numbers are shown as |, ||, |||, ||||, ||||| and so on."] },
      { t: "note", title: "Good and bad", s: "It never ends, but it is not convenient: a big collection needs a huge number of sticks." },
      { t: "dia", id: "sn_mapping" },
      { t: "qa", title: "Question 1. How can such sticks answer the other two questions?", items: [["Fewer cows than the neighbour?", "Pair each stick of the herder with one of the neighbour's sticks. If the herder's sticks run out first, the herder has fewer cows."], ["How many more are needed?", "The neighbour's sticks left without a partner show how many more cows are needed."]] },
    ],
  },
  {
    id: "s4", category: "Counting", title: "Three Methods of Counting", heading: "Objects, Sounds and Symbols",
    sub: "Each method has a limit.",
    blocks: [
      { t: "dia", id: "sn_methods" },
      { t: "h", s: "Method 2: using sounds or names" },
      { t: "ul", items: ["Match each object with a **letter of a language**, in the letter order: 1 = a, 2 = b, 3 = c, … , 26 = z.", "It is convenient for counting, but it **ends**: English letters can count only up to 26 objects."] },
      { t: "h", s: "Method 3: using written symbols" },
      { t: "ul", items: ["Use written symbols in a fixed order: I, II, III, IV, V, VI, VII, VIII, IX, X, XI, … , XX.", "This is the **Roman number system**, used in Europe before the Hindu number system.", "It cannot write very large numbers without more and more new symbols."] },
      { t: "qa", title: "Questions 2 and 3", items: [["How many numbers can be shown with the sounds of the letters of a language?", "As many numbers as there are letters, in their fixed order. English can show only 1 to 26; a language with more letters can go further, but it still stops at its last letter."], ["Can Method 3 be extended to bigger numbers? How?", "Yes: give new symbols to bigger numbers and repeat them, for example L = 50, C = 100, D = 500, M = 1000. So 70 = LXX and 300 = CCC."]] },
    ],
  },
  {
    id: "s5", category: "Counting", title: "Number System and Numerals", heading: "A Standard Sequence",
    sub: "What a number system is, and the challenge it must meet.",
    blocks: [
      { t: "key", title: "Number system", s: "A standard sequence of objects, names or written symbols that has a **fixed order**. A collection is counted by a one-to-one mapping between its objects and the number system, in order." },
      { t: "ul", items: ["**The challenge:** to make an **unending** number system that is **easy to count with**.", "**Numerals:** the symbols of a written number system, e.g. 0, 1, 5, 36, 193 in the Hindu number system.", "Written numerals always came along with number names for smaller numbers. The Chinese used all three forms (objects, names and symbols)."] },
      { t: "qa", title: "Questions 4 to 6 (Math Talk and Try This)", items: [["With sticks only, how can two collections be added, subtracted, multiplied and divided?", "**Add:** put both bundles together. **Subtract:** match the smaller bundle one-to-one with the bigger and remove the matched sticks; what is left is the difference. **Multiply:** for every stick of the second bundle, make one copy of the first bundle, then put all copies together. **Divide:** share the sticks one by one into as many groups as the second bundle has sticks; one group is the quotient and sticks that cannot be shared equally are the remainder."], ["How can the letter system be extended to all numbers?", "After z (26) use two-letter strings in order: aa (27), ab (28), … , az (52), ba (53), … , zz (702). Then three-letter strings: aaa, aab and so on. Since strings can be as long as we like, every number gets a name."], ["Try making a new number system.", "One way: a dot for 1, a line for 5 and a circle for 25. Then 38 = 25 + 5 + 5 + 1 + 1 + 1, one circle, two lines and three dots."]] },
    ],
  },
  {
    id: "s6", category: "Early systems", title: "Body Parts and Tally Marks", heading: "Hands, Bones and Notches",
    sub: "Two of the oldest ways to count.",
    blocks: [
      { t: "ul", items: ["**Early number systems:** the ways people counted and wrote numbers before the Hindu number system spread.", "They are listed in the order of the **main ideas**, not in the order of time."] },
      { t: "h", s: "Use of body parts" },
      { t: "ul", items: ["**Counting with body parts:** using fingers and other body parts, in a fixed order, as the number system.", "A group of people in **Papua New Guinea** still counts this way, pointing to fingers, wrist, arm, shoulder, ear, eye, nose and so on."] },
      { t: "h", s: "Tally marks" },
      { t: "ul", items: ["**Tally marks:** notches (marks cut on a surface like a bone or a cave wall), one for each object counted.", "It is like counting with sticks, but marks are made instead of adding sticks."] },
      { t: "dia", id: "sn_bone" },
      { t: "table", head: ["Bone", "Where", "Age", "What it shows"], rows: [["Lebombo bone", "South Africa", "about 44,000 years", "29 notches; one of the oldest mathematical artefacts, maybe a tally stick or a lunar calendar"], ["Ishango bone", "Democratic Republic of Congo", "20,000 to 35,000 years", "notches in columns, maybe a calendar"]] },
    ],
  },
  {
    id: "s7", category: "Early systems", title: "Counting in Twos", heading: "The Gumulgal Number Names",
    sub: "Three groups far apart count the same way.",
    blocks: [
      { t: "ul", items: ["**Counting in twos:** forming number names by grouping in 2s: 3 = 2 + 1, 4 = 2 + 2, 5 = 2 + 2 + 1, 6 = 2 + 2 + 2.", "The **Gumulgal** of Australia used **urapon** (1) and **ukasar** (2), and called any number greater than 6 **ras**."] },
      { t: "dia", id: "sn_gumulgal" },
      { t: "table", head: ["Number", "Gumulgal (Australia)", "Bakairi (South America)", "Bushmen (South Africa)"], rows: [["1", "urapon", "tokale", "xa"], ["2", "ukasar", "ahage", "t’oa"], ["3", "ukasar-urapon", "ahage tokale (or ahawao)", "’quo"], ["4", "ukasar-ukasar", "ahage ahage", "t’oa-t’oa"], ["5", "ukasar-ukasar-urapon", "ahage ahage tokale", "t’oa-t’oa-t’a"], ["6", "ukasar-ukasar-ukasar", "ahage ahage ahage", "t’oa-t’oa-t’oa"]] },
      { t: "note", title: "A puzzle for historians", s: "There is no sign of contact between these three groups. One theory is that they had **common ancestors** who used this system." },
      { t: "qa", title: "Question 7", items: [["How are the names of the other Gumulgal numbers formed?", "Each name is made of ukasar (2) and urapon (1): 5 = ukasar-ukasar-urapon (2 + 2 + 1) and 6 = ukasar-ukasar-ukasar (2 + 2 + 2)."]] },
    ],
  },
  {
    id: "s8", category: "Early systems", title: "The Idea of Grouping", heading: "How Many Can We See at a Glance?",
    sub: "Why people grouped their tally marks.",
    blocks: [
      { t: "ul", items: ["**Grouping:** counting in groups of a fixed size and using a word or symbol for the group to show bigger numbers.", "Common group sizes in number systems are **2, 5, 10 and 20**. The Roman system counts in 5s (V).", "Grouping is **more efficient** than tally marks.", "Counting in groups of only **one size** is still clumsy for large numbers."] },
      { t: "dia", id: "sn_glance" },
      { t: "ul", items: ["Most people cannot see **5 or more** objects at a glance without counting. This may be why tally marks were grouped in 5s."] },
      { t: "qa", title: "Questions 8 and 9", items: [["Up to what group size can the objects be seen immediately, without counting?", "Most people see up to **4** objects at a glance. Groups of 5 or more need counting."], ["What are the difficulties of counting only in groups of one size? Show 1345 in a system that counts only by 5s.", "Large numbers need a very long row of the same group symbol, which is hard to write and read. 1345 = 269 × 5, so it needs 269 copies of the symbol for 5."]] },
    ],
  },
];
