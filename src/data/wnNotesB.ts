import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./wnNotesA";

// Class IX Maths (Ganita Manjari, Part I, Chapter 3), The World of Numbers.
// Topics 10 to 18: pi, real numbers and decimals, converting decimals to fractions, cyclic numbers, the number family,
// important facts, practice examples, Competition Corner and the mind map.
// A repeating block of digits is written in brackets: 0.(45) means 0.454545 and so on.

export const WN_B: CTopic[] = [
  {
    id: "wn10", category: "Irrational numbers", title: "The Story of π", heading: "Āryabhaṭa, Mādhava and an Infinite Series",
    sub: "π is irrational; Āryabhaṭa's approximation and Mādhava's exact series.",
    blocks: [
      { t: "ul", items: ["**π:** the ratio of the circumference of a circle to its diameter. It is irrational (proved by Lambert in 1761), so no fraction can give it exactly.", "**Āryabhaṭa (499 CE):** gave [62832|20000] = 3.1416 and called it āsanna (approximation).", "**Mādhava of Saṅgamagrāma (14th century):** founded the Kerala School and gave an exact infinite series for π."] },
      { t: "eq", lines: ["π = 4 × (1 − [1|3] + [1|5] − [1|7] + ...)"] },
      { t: "dia", id: "wn_pi" },
      { t: "note", title: "Adding infinitely many terms", s: "Adding an infinite series means finding the value that the sums come closer and closer to as more terms are added." },
    ],
  },
  {
    id: "wn11", category: "Real numbers", title: "Real Numbers and Decimals", heading: "Terminating and Repeating Decimals",
    sub: "Rational decimals, why some repeat and how to predict the type without dividing.",
    blocks: [
      { t: "ul", items: ["**Real numbers (ℝ):** all rational and irrational numbers together; they fill the number line without gaps.", "The easiest way to tell a rational number from an irrational number is to look at its decimal expansion."] },
      { t: "dia", id: "wn_family" },
      { t: "h", s: "Rational decimals" },
      { t: "p", s: "The decimal expansion of a rational number is of one of two kinds. In this chapter a repeating block of digits is written in brackets." },
      { t: "ul", items: ["**Terminating decimal:** the division leaves remainder 0 and stops: [3|8] = 0.375.", "**Repeating decimal:** the remainders never become 0 and a block of digits repeats: [5|11] = 0.4545... = 0.(45)."] },
      { t: "h", s: "Why some decimals repeat (dividing by 7)" },
      { t: "p", s: "When we divide by 7 the only possible remainders are 1, 2, 3, 4, 5, 6 (0 never comes, or the division would stop). Within 6 steps a remainder must come again, and from then on the division loops." },
      { t: "h", s: "Predicting the type without dividing" },
      { t: "key", title: "Rule", s: "A rational number [p|q] in lowest terms has a terminating decimal exactly when the prime factors of q are only 2s and 5s (only 2, only 5, or both)." },
      { t: "eq", lines: ["[3|20] = [3|2^{2} × 5] = [3 × 5|2^{2} × 5 × 5] = [15|100] = 0.15"] },
      { t: "p", s: "Multiplying by a suitable number turns the denominator into a power of 10." },
      { t: "dia", id: "wn_predict" },
    ],
  },
  {
    id: "wn12", category: "Real numbers", title: "Converting Decimals to p over q", heading: "Terminating, Pure Repeating and General Repeating",
    sub: "The three cases with examples 2 to 7.",
    blocks: [
      { t: "p", s: "**Three cases:** terminating decimals, pure repeating decimals (the block begins right after the decimal point) and general repeating decimals (some digits do not repeat, then a block repeats)." },
      exm(2, "Convert 0.35 into [p|q].", ["0.35 = [35|100]", "Divide the top and the bottom by 5"], "[7|20]"),
      exm(3, "Convert 0.(6) into [p|q].", ["Let x = 0.(6); one digit repeats, so 10x = 6.(6)", "10x − x = 6, so 9x = 6", "x = [6|9] = [2|3]"], "[2|3]"),
      exm(4, "Convert 0.(45) into [p|q].", ["Let x = 0.(45); two digits repeat, so 100x = 45.(45)", "100x − x = 45, so 99x = 45", "x = [45|99] = [5|11]"], "[5|11]"),
      exm(5, "Convert 0.1(6) into [p|q].", ["Let x = 0.1(6); one non-repeating digit, so 10x = 1.(6)", "One repeating digit, so 100x = 16.(6)", "100x − 10x = 15, so 90x = 15", "x = [15|90] = [1|6]"], "[1|6]"),
      exm(6, "Convert 2.35(7) into [p|q].", ["'35' does not repeat; '7' repeats", "100x = 235.(7)", "1000x = 2357.(7)", "1000x − 100x = 2122, so 900x = 2122", "x = [2122|900] = [1061|450]"], "[1061|450]"),
      exm(7, "Convert 2.45(37) into [p|q].", ["'45' does not repeat; '37' repeats", "100x = 245.(37)", "10000x = 24537.(37)", "10000x − 100x = 24292, so 9900x = 24292", "x = [24292|9900] = [6073|2475]"], "[6073|2475]"),
      { t: "h", s: "Summary of conversion" },
      { t: "table", head: ["Decimal type", "Steps to follow"], rows: [["Pure repeating", "Let x = the decimal; multiply by 10^{n} (n = number of repeating digits); subtract the original equation and solve for x."], ["General repeating", "Let x = the decimal; multiply by 10^{m} (m = non-repeating digits), then by 10^{n} (n = repeating digits); subtract the two equations and solve for x."]] },
      { t: "dia", id: "wn_convert" },
    ],
  },
  {
    id: "wn13", category: "Real numbers", title: "Cyclic and Irrational Decimals", heading: "Patterns That Repeat and Digits That Never Do",
    sub: "Cyclic numbers, irrational decimals and why 0.(9) = 1.",
    blocks: [
      { t: "h", s: "Cyclic numbers" },
      { t: "p", s: "A **cyclic number** is a number whose multiples by 1, 2, 3, ... are rotations of its own digits. 142857, the repeating block of [1|7] = 0.(142857), is one." },
      { t: "table", head: ["Product", "Result", "Product", "Result"], rows: [["142857 × 1", "142857", "142857 × 4", "571428"], ["142857 × 2", "285714", "142857 × 5", "714285"], ["142857 × 3", "428571", "142857 × 6", "857142"]] },
      { t: "dia", id: "wn_cyclic" },
      { t: "h", s: "Irrational decimals" },
      { t: "ul", items: ["**Irrational decimal:** a decimal expansion that never ends and never repeats.", "Examples: √2 = 1.4142135623730950488... and π = 3.1415926535897932384...", "The decimal 1.01001000100001... never ends and its blocks of zeros keep growing, so it never repeats: it is irrational."] },
      { t: "h", s: "Non-unique decimals" },
      { t: "p", s: "Every terminating decimal also has a second form with repeating 9s: 1 = 1.000... = 0.(9) and 0.5 = 0.4(9). So 0.(9) = 1 exactly, although many guess that it is a little less than 1." },
      { t: "key", title: "Proof that 0.(9) = 1", s: "Let x = 0.(9). Then 10x = 9.(9), so 10x − x = 9, 9x = 9 and x = 1." },
    ],
  },
  {
    id: "wn14", category: "Number family", title: "The Number Family", heading: "From Counting to the Real Line",
    sub: "How the number system grew in stages.",
    blocks: [
      { t: "ul", items: ["**Natural numbers ℕ:** {1, 2, 3, ...}; contained in the integers.", "**Integers ℤ:** {..., −2, −1, 0, 1, 2, ...}; contained in the rational numbers.", "**Rational numbers ℚ:** all [p|q] with q ≠ 0; decimals terminate (0.135) or repeat (0.(142857)).", "**Irrational numbers:** not fractions; decimals neither terminate nor repeat (√2, π, √10).", "**Real numbers ℝ:** rational and irrational numbers together, the whole number line.", "**Imaginary numbers:** numbers built on i, with i^{2} = −1; no real number squares to −1, so they are not on the real number line."] },
      { t: "dia", id: "wn_family" },
      { t: "key", title: "Why can −1 not have a real square root?", s: "1 × 1 = 1 and (−1) × (−1) = 1. The square of every real number is 0 or positive, so no real number squared gives −1." },
    ],
  },
  {
    id: "wn15", category: "Revision", title: "Important Facts", heading: "Facts to Remember",
    sub: "The results that come out of the questions of the chapter.",
    blocks: [
      { t: "ul", items: ["Natural numbers are not closed under subtraction; integers are.", "Subtracting a negative number is the same as adding its positive value.", "Rational numbers are closed under +, − and ×, and under division by a non-zero number.", "[p|q] in lowest terms terminates only when q has no prime factors other than 2 and 5.", "0.(9) = 1: a decimal form need not be unique.", "√n is irrational whenever n is not a perfect square, such as √2, √3, √5, √12.", "The square of a real number is never negative.", "Between any two rational numbers there are infinitely many rational numbers."] },
    ],
  },
  {
    id: "wn16", category: "Practice", title: "Practice Examples", heading: "Six Types of Questions",
    sub: "Operations, numbers between, terminating or repeating, conversion, irrationality and distance; examples 8 to 13.",
    blocks: [
      { t: "h", s: "Type 1: Operations on rational numbers" },
      { t: "p", s: "**Method:** make denominators equal for + and −; multiply across for ×; multiply by the reciprocal for division." },
      exm(8, "Simplify −[2|3] + [5|6] − [1|4].", ["LCM of 3, 6, 4 is 12", "−[8|12] + [10|12] − [3|12]", "[−8 + 10 − 3|12]"], "−[1|12]"),
      { t: "h", s: "Type 2: Rational numbers between two numbers" },
      { t: "p", s: "**Method:** write both with a common, large enough denominator and choose numerators in between." },
      exm(9, "Find 4 rational numbers between [1|3] and [1|2].", ["[1|3] = [10|30] and [1|2] = [15|30]", "Choose numerators 11, 12, 13, 14"], "[11|30], [12|30], [13|30], [14|30]"),
      { t: "h", s: "Type 3: Terminating or repeating" },
      { t: "p", s: "**Method:** reduce to lowest terms and factorise the denominator." },
      exm(10, "Decide whether [7|8] terminates.", ["[7|8] is in lowest terms and 8 = 2^{3}", "Only 2 is a factor of the denominator, so it terminates", "[7|8] = [7 × 125|1000] = 0.875"], "Terminating: 0.875"),
      { t: "h", s: "Type 4: Repeating decimal to [p|q]" },
      { t: "p", s: "**Method:** numerator = (all digits) − (non-repeating digits); denominator = one 9 for each repeating digit followed by one 0 for each non-repeating digit." },
      exm(11, "Convert 0.4(7) into [p|q].", ["All digits 47, non-repeating digit 4: numerator 47 − 4 = 43", "One repeating digit and one non-repeating digit: denominator 90"], "[43|90]"),
      { t: "h", s: "Type 5: Proving irrationality" },
      { t: "p", s: "**Method:** assume √n = [p|q] (co-prime), square, show that a prime divides both p and q, and reach a contradiction." },
      exm(12, "Show that 2 + √3 is irrational.", ["Suppose 2 + √3 = r, a rational number", "Then √3 = r − 2 is rational", "This contradicts the fact that √3 is irrational"], "2 + √3 is irrational"),
      { t: "h", s: "Type 6: Absolute value and distance" },
      { t: "p", s: "**Method:** the distance between a and b is |a − b|." },
      exm(13, "Find the distance between −[3|4] and [5|4].", ["|[5|4] − (−[3|4])| = |[5|4] + [3|4]| = |[8|4]|"], "2"),
    ],
  },
  {
    id: "wn17", category: "Competition Corner", title: "Competition Corner", heading: "Quick Results for Exam-Style Problems",
    sub: "Useful results and examples 14 to 19.",
    blocks: [
      { t: "h", s: "Useful results" },
      { t: "ol", items: ["0.(ab) = [ab|99] and 0.a(b) = [ab − a|90], where ab is the two-digit number.", "A non-zero rational times an irrational is irrational; a rational plus an irrational is irrational.", "√a × √b = √(ab) and (√a + √b)(√a − √b) = a − b.", "[1|√a − √b] = [√a + √b|a − b] (rationalising the denominator)."] },
      exm(14, "Find 0.(3) + 0.(4) as a fraction.", ["Given: two pure repeating decimals", "Idea: 0.(a) = [a|9]", "[3|9] + [4|9] = [7|9]", "Check: 0.333... + 0.444... = 0.777..."], "[7|9]"),
      exm(15, "Rationalise [1|√5 − √3].", ["Given: a surd in the denominator", "Idea: multiply by √5 + √3 on the top and the bottom", "(√5 − √3)(√5 + √3) = 5 − 3 = 2", "Check: (5 − 3) = 2 as used"], "[√5 + √3|2]"),
      exm(16, "Find the number of decimal places in [7|160].", ["Given: 160 = 2^{5} × 5", "Idea: make 10^{5} by multiplying by 5^{4} on the top and the bottom", "[7 × 625|100000] = [4375|100000] = 0.04375", "Check: 0.04375 × 160 = 7"], "5 decimal places"),
      exm(17, "Find the smallest n with n > 7 for which [1|n] has a repeating block of 6 digits.", ["Given: n > 7", "Idea: test [1|9], [1|11], [1|13]", "[1|9] = 0.(1) has 1 digit; [1|11] = 0.(09) has 2 digits; [1|13] = 0.(076923) has 6 digits", "Check: 999999 = 13 × 76923"], "n = 13"),
      exm(18, "Is (3 + √2)(3 − √2) rational?", ["Given: conjugate surds", "Idea: (a + b)(a − b) = a^{2} − b^{2}", "9 − 2 = 7", "Check: 9 − 3√2 + 3√2 − 2 = 7"], "Yes, it is rational (7)"),
      exm(19, "Find p + q if 0.1(2) = [p|q] in lowest terms.", ["Given: one non-repeating and one repeating digit", "Idea: x = [12 − 1|90] = [11|90] (lowest terms)", "p + q = 11 + 90 = 101", "Check: [11|90] = 0.1222..."], "101"),
    ],
  },
  {
    id: "wn18", category: "Mind map", title: "Mind Map", heading: "The World of Numbers on One Page",
    sub: "The whole chapter as a map.",
    blocks: [{ t: "mindmap" }],
  },
];
