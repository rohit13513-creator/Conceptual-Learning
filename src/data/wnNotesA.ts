import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class IX Maths (Ganita Manjari, Part I, Chapter 3), The World of Numbers.
// Topics 1 to 9: counting, bones, zero, integers, rational numbers, the number line, density, irrational numbers, constructions.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.
// A repeating block of digits is written in brackets: 0.(45) means 0.454545 and so on.

/** a solved example with the number it has in the teacher's notes */
export const exm = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const WN_A: CTopic[] = [
  {
    id: "wn1", category: "History of numbers", title: "The Need to Count", heading: "Pebbles in a Pot",
    sub: "One-to-one correspondence and the natural numbers.",
    blocks: [
      { t: "ul", items: ["**One-to-one correspondence:** matching each object of one group with exactly one object of another group, such as one pebble for each cow.", "**Natural numbers (ℕ):** the counting numbers 1, 2, 3, 4, ..., which began with the human need to keep count.", "Mathematics did not begin with equations in a classroom; it began with the need to keep count of things that matter."] },
      { t: "h", s: "Counting cows along the Saraswati river" },
      { t: "ol", items: ["A herder has cattle that go out to the forest every morning.", "For every cow that leaves, one pebble is placed in a clay pot.", "For every cow that returns in the evening, one pebble is taken out.", "If the pot is empty at the end of the day, every cow is home. If pebbles remain, that many cows are missing."] },
      { t: "dia", id: "wn_pebbles" },
      { t: "note", title: "Why this is important", s: "The pebbles and the cows are matched one to one. Nothing is counted in words at all, yet the herder knows exactly whether the herd is complete." },
    ],
  },
  {
    id: "wn2", category: "History of numbers", title: "Bones that Count", heading: "A History Written in Bone",
    sub: "Tally marks, the Lebombo bone, the Ishango bone and numbers in ancient India.",
    blocks: [
      { t: "ul", items: ["**Tally marks:** notches cut on bone or wood, each notch standing for one object.", "**Lebombo bone** (South Africa and Swaziland, about 35,000 years old): 29 evenly cut notches, probably a record of the phases of the Moon.", "**Ishango bone** (near the headwaters of the Nile, Democratic Republic of Congo, about 20,000 BCE): three columns of notches in groups. One column has the groups 11, 13, 17 and 19, which are the prime numbers between 10 and 20."] },
      { t: "dia", id: "wn_bone" },
      { t: "h", s: "The Indian context: trade and astronomy" },
      { t: "ul", items: ["**Indus Valley (Lothal, Harappa):** standard weights and measures were used for trade, including trade with Mesopotamia. Trade needs larger numbers.", "**Vedas:** names were given to all powers of 10 up to 10^{12}. The Rigveda used powers of 10, which prepared the ground for the number system based on powers of 10 that grew in India.", "**Astronomy:** keeping the calendar and the positions of the planets needed still larger numbers and exact calculation."] },
      { t: "key", title: "Remember", s: "Numbers began as tallies and grew with trade and astronomy. India's gift is the place-value system based on ten." },
    ],
  },
  {
    id: "wn3", category: "Zero", title: "The Revolution of Śūnya", heading: "When Nothing Became Something",
    sub: "Placeholder zero, the idea of śūnyatā, the Bakhshali Manuscript and Brahmagupta's rules.",
    blocks: [
      { t: "ul", items: ["**Placeholder:** a symbol showing an empty place in a number. Babylonians and Mayans used one, but not as a number for calculation.", "**Śūnya:** the Sanskrit word for zero. **Śūnyatā** means emptiness or nothingness.", "For thousands of years the number line began at 1. Having five apples and giving all five away left a void with no number to describe it."] },
      { t: "h", s: "From philosophy to mathematics" },
      { t: "ul", items: ["Śūnyatā was the goal of yoga and meditation in the Upanishads and in Buddhist works, before the 7th century BCE.", "Patanjali (Yoga Sutras, about the 3rd century BCE) linked śūnyatā to control over mind, body and senses.", "The idea spread to architecture, literature and linguistics, and then to mathematics through Āryabhaṭa and Brahmagupta."] },
      { t: "ul", items: ["**Bakhshali Manuscript:** an early-centuries-CE manuscript that uses a bold dot (bindu) for zero.", "**Zero (Brahmagupta, 628 CE):** the result of subtracting a number from itself, a − a = 0, given in the Brāhmasphuṭasiddhānta."] },
      { t: "h", s: "Brahmagupta's rules for zero" },
      { t: "table", head: ["Rule", "Meaning"], rows: [["a + 0 = a", "adding zero leaves a number unchanged"], ["a − 0 = a", "subtracting zero leaves a number unchanged"], ["a × 0 = 0", "any number multiplied by zero gives zero"]] },
      { t: "dia", id: "wn_zero" },
    ],
  },
  {
    id: "wn4", category: "Integers", title: "Integers", heading: "Fortunes and Debts",
    sub: "Dhana, Ṛṇa and Brahmagupta's rules for adding and multiplying integers.",
    blocks: [
      { t: "ul", items: ["**Integers (ℤ):** the natural numbers, their negatives and zero: ..., −2, −1, 0, 1, 2, ... ℤ comes from the German word Zahlen (numbers).", "If 5 − 5 = 0, what is 3 − 5? Brahmagupta answered with commerce and life.", "**Fortunes (Dhana):** positive numbers, standing for wealth.", "**Debts (Ṛṇa):** negative numbers, standing for debts."] },
      { t: "dia", id: "wn_integers" },
      { t: "h", s: "The arithmetic of integers" },
      { t: "p", s: "Brahmagupta's rules, used exactly as he wrote them over 1300 years ago:" },
      { t: "table", head: ["Rule", "Example"], rows: [["Fortune + fortune = fortune", "5 + 4 = 9"], ["Debt + debt = debt", "(−5) + (−4) = −9"], ["Fortune − zero = fortune; debt − zero = debt", "7 − 0 = 7 and −6 − 0 = −6"], ["Debt × fortune = debt", "(−3) × 4 = −12"], ["Debt × debt = fortune", "(−3) × (−4) = 12"]] },
      { t: "key", title: "Why is a negative times a negative positive?", s: "A debt of 3 is −3. Taking away (a minus sign) four such debts removes 12 of debt, so the person becomes 12 richer: (−3) × (−4) = +12." },
      { t: "key", title: "Subtracting a negative", s: "Removing a debt of 5 is the same as gaining 5, so 10 − (−5) = 10 + 5 = 15." },
    ],
  },
  {
    id: "wn5", category: "Rational numbers", title: "Fractions and Rational Numbers", heading: "Filling the Spaces",
    sub: "Fractions, negative fractions, rational numbers and Brahmagupta's laws.",
    blocks: [
      { t: "ul", items: ["**Fraction:** a number that stands for a part of a whole.", "**Negative fraction:** the additive inverse of a positive fraction, for example −[1|5] for [1|5]. The minus sign can sit with the numerator or the denominator: −[1|5] = [−1|5] = [1|−5].", "**Rational number (ℚ):** any number that can be written as [p|q], where p and q are integers and q ≠ 0. ℚ stands for quotient."] },
      { t: "key", title: "Why q ≠ 0?", s: "Division by zero has no meaning: no number multiplied by 0 gives a non-zero p. So [p|0] has no value." },
      { t: "h", s: "Important observations" },
      { t: "ul", items: ["Every integer is rational: 5 = [5|1] and −10 = [−10|1]. So ℚ includes the natural numbers, whole numbers and integers.", "A rational number has many equal forms: [1|2] = [2|4] = [3|6] = [10|20]. These are equivalent fractions.", "Common factors can be divided out: [12|18] = [2|3] (dividing by 6).", "On the number line [p|q] is taken in lowest form, with p and q co-prime. The point [1|2] stands for [1|2], [2|4], [3|6], and so on."] },
      { t: "h", s: "Brahmagupta's laws for rational numbers" },
      { t: "ol", items: ["**Equality:** [a|b] = [c|d] when ad = bc.", "**Addition and subtraction:** with a common denominator b, [a|b] + [c|b] = [a + c|b] and [a|b] − [c|b] = [a − c|b].", "**Multiplication:** [a|b] × [c|d] = [ac|bd] (b ≠ 0, d ≠ 0).", "**Division:** [a|b] ÷ [c|d] = [a|b] × [d|c] = [ad|bc] (b, c, d ≠ 0).", "**Commutative and distributive laws:** p + q = q + p, pq = qp and p(q + r) = pq + pr for rational p, q, r.", "**Closure:** the sum, difference and product of two rational numbers is rational; the quotient is rational when the divisor is not zero."] },
      { t: "dia", id: "wn_laws" },
      { t: "key", title: "Making denominators equal", s: "Take the LCM of the denominators. Multiply the numerator and denominator of each fraction by a suitable number so that the LCM becomes the denominator. Example: [1|2] + [1|3] = [3|6] + [2|6] = [5|6]." },
    ],
  },
  {
    id: "wn6", category: "Rational numbers", title: "Rational Numbers on the Number Line", heading: "Marking and Measuring Distance",
    sub: "Marking [p|q], absolute value and the distance between two numbers.",
    blocks: [
      { t: "ul", items: ["**Origin:** the point marked 0 on a number line. Integers lie at equal distances to its right (positive) and left (negative).", "Unlike integers, rational numbers may lie between two integers."] },
      { t: "h", s: "Steps to mark [p|q] on the number line" },
      { t: "ol", items: ["Divide each unit interval into q equal parts.", "From 0, move p parts to the right if the number is positive, or to the left if it is negative."] },
      { t: "dia", id: "wn_rationals" },
      { t: "ul", items: ["[3|4]: divide 0 to 1 into 4 parts and move 3 parts right.", "[9|4] = 2 [1|4]: divide 2 to 3 into 4 parts and move 1 part right of 2.", "−[3|4] lies between −1 and 0: divide 0 to −1 into 4 parts and move 3 parts left."] },
      exm(1, "Mark [8|5] and −[7|4] on a number line.", ["[8|5] = 1 [3|5]: divide 1 to 2 into 5 parts and move 3 parts right of 1", "−[7|4] = −1 [3|4]: divide −1 to −2 into 4 parts and move 3 parts left of −1"], "Both points are marked as described"),
      { t: "h", s: "Absolute value" },
      { t: "ul", items: ["**Absolute value |x|:** the distance of x from 0 on the number line; it is never negative.", "|[3|5]| = [3|5] and |−[3|5]| = [3|5]; |0| = 0.", "**Distance between a and b = |a − b|.** Between −4 and 3 it is |3 − (−4)| = 7."] },
      { t: "dia", id: "wn_abs" },
    ],
  },
  {
    id: "wn7", category: "Rational numbers", title: "Density of Rational Numbers", heading: "Always Another One in Between",
    sub: "Between any two rational numbers there are infinitely many more; the average method.",
    blocks: [
      { t: "ul", items: ["**Density:** between any two rational numbers there is always another rational number, so there are infinitely many between any two.", "It feels as though rational numbers must fill the number line completely, leaving no gaps. Do they? The next topics show that they do not."] },
      { t: "h", s: "Average method" },
      { t: "p", s: "For two rational numbers a and b, the average [a + b|2] is rational and lies exactly midway between a and b." },
      { t: "eq", lines: ["a < [a + b|2] < b"] },
      { t: "dia", id: "wn_dense" },
      { t: "p", s: "Between 1 and [3|2]: [1|2] × (1 + [3|2]) = [1|2] × [5|2] = [5|4]. Repeating the method between the new point and the old ones gives more and more rational numbers." },
      { t: "h", s: "Another method" },
      { t: "ul", items: ["Write both numbers with a large common denominator and pick numerators in between: [1|3] = [10|30] and [1|2] = [15|30] have [11|30], [12|30], [13|30] and [14|30] between them.", "The numbers a + [b − a|n] for n = 2, 3, 4, ... also lie between a and b.", "For a = [p|q] and b = [r|s] with positive q and s, the number [p + r|q + s] also lies between them."] },
    ],
  },
  {
    id: "wn8", category: "Irrational numbers", title: "Irrational Numbers", heading: "Lengths That Are Not Fractions",
    sub: "The discovery of √2 and the proof by contradiction.",
    blocks: [
      { t: "ul", items: ["**Irrational number:** a number on the number line that cannot be written as a ratio of integers.", "**Baudhāyana's Śulbasūtra** (about 800 BCE), a manual for building fire altars, met lengths that were not fractions.", "A square of side 1 has a diagonal d with d^{2} = 1^{2} + 1^{2} = 2, so d = √2. The ancient Greeks met the same problem a few centuries later."] },
      { t: "dia", id: "wn_diag" },
      { t: "h", s: "Proof that √2 is irrational" },
      { t: "ul", items: ["**Proof by contradiction:** assume the opposite of the statement and show that it leads to an impossible result. Hippasus (c. 400 BCE) used it for √2."] },
      { t: "ol", items: ["**Assumption:** √2 = [p|q] in simplest form (p and q co-prime, q ≠ 0).", "**Squaring:** 2 = [p^{2}|q^{2}], so 2q^{2} = p^{2}.", "p^{2} is even, so p is even. Let p = 2k.", "Then 2q^{2} = 4k^{2}, so q^{2} = 2k^{2}.", "q^{2} is even, so q is even.", "**Contradiction:** p and q share the factor 2, but they were co-prime.", "So the assumption is false: √2 is irrational."] },
      { t: "key", title: "Other square roots", s: "The same method proves that √3, √5, √7 and √10 are irrational. For √3 use the prime 3, for √5 the prime 5, for √7 the prime 7, and for √10 the primes 2 or 5 that divide 10." },
    ],
  },
  {
    id: "wn9", category: "Irrational numbers", title: "Constructing Irrational Lengths", heading: "√2 on the Number Line and the Square Root Spiral",
    sub: "Marking √2, √3, √5 and √n with a compass.",
    blocks: [
      { t: "h", s: "Steps to mark √2 on the number line" },
      { t: "ol", items: ["Take OA = 1 unit on the number line and draw a perpendicular at A.", "Mark B on it with AB = 1 unit. Then OB = √(1 + 1) = √2.", "With centre O and radius OB, draw an arc cutting the number line at P. P stands for √2."] },
      { t: "dia", id: "wn_sqrt2" },
      { t: "ul", items: ["**√3:** at the point √2 draw a perpendicular of 1 unit; the hypotenuse is √(2 + 1) = √3.","**√5:** take legs 2 and 1; the hypotenuse is √(4 + 1) = √5.", "**√n for any positive integer n:** repeat the step; from a segment of length √(n − 1) draw a perpendicular of 1 unit and the hypotenuse is √n."] },
      { t: "h", s: "The square root spiral" },
      { t: "p", s: "Each new right triangle has one leg equal to the previous hypotenuse and the other leg equal to 1. The hypotenuses are √2, √3, 2, √5, √6, √7, √8, 3, √10, ..." },
      { t: "dia", id: "wn_spiral" },
    ],
  },
];
