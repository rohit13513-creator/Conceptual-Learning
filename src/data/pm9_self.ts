import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// SELF ASSESSMENT: Class IX Maths, The Mathematics of Maybe. 100 questions, 90 minutes, harder as you go: level 1 (1 to 30), level 2
// (31 to 65), level 3 (66 to 100). These are different from the question bank. Values are computed in code, not typed by hand.
// A fraction is written ⟦top¦bottom⟧.

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const fr = (p: number, q: number): string => {
  if (p === 0) return "0";
  const g = gcd(p, q), a = p / g, b = q / g;
  return b === 1 ? String(a) : `⟦${a}¦${b}⟧`;
};
/** probability of p favourable out of q; the three wrong choices are picked so that none equals the answer or another */
const pr = (question: string, p: number, q: number, expl?: string) => {
  const right = fr(p, q);
  const pool = [fr(q - p, q), fr(p, q + p), fr(p + 1, q), fr(p, q + 1), fr(p + 2, q), fr(1, q), fr(1, 2), fr(1, 3), fr(2, 3), fr(1, 4), fr(3, 4), fr(1, 5)];
  const wrong: string[] = [];
  for (const w of pool) if (w !== right && w !== "0" && !wrong.includes(w) && wrong.length < 3) wrong.push(w);
  return mc(question, right, wrong as [string, string, string], expl ?? `${p} favourable out of ${q}, which is ${right}.`);
};
const bag = (r: number, b: number, what: "red" | "blue") => pr(`A bag has ${r} red and ${b} blue marbles. One is drawn at random. P(${what}) is`, what === "red" ? r : b, r + b);
const freq = (k: number, n: number, what: string) => {
  const v = String(Math.round((k / n) * 1000) / 1000);
  return mc(`In ${n} trials, ${what} happened ${k} times. Its experimental probability is`, v, [String(Math.round((1 - k / n) * 1000) / 1000 + 0.001), String(k), fr(n, k)], `${k} ÷ ${n} = ${v}.`);
};
const est = (k: number, n: number, pop: number, thing: string) => {
  const v = (k / n) * pop;
  return mc(`In a sample of ${n}, ${k} are ${thing}. About how many in ${pop} are ${thing}?`, String(v), [String(v + pop / n), String(pop - v), String(k * 10)], `${k} ÷ ${n} × ${pop} = ${v}.`);
};
const die = (label: string, count: number) => pr(`A fair die is rolled once. P(${label}) is`, count, 6);
const cardNums = (n: number, label: string, count: number) => pr(`Cards numbered 1 to ${n} are shuffled and one is drawn. P(${label}) is`, count, n);
const word = (w: string, letter: string) => {
  const c = [...w].filter((x) => x === letter).length;
  return pr(`A letter is picked at random from the word ${w}. P(${letter}) is`, c, w.length);
};
const dice = (label: string, test: (a: number, b: number) => boolean) => {
  let c = 0;
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (test(a, b)) c++;
  return pr(`Two dice are thrown. P(${label}) is`, c, 36);
};

const M: QuizQuestion[] = [
  // ═════════ level 1 ═════════
  bag(3, 5, "red"), bag(7, 3, "red"), bag(4, 9, "blue"), die("an odd number", 3),
  die("a prime number", 3), die("a multiple of 3", 2), die("a number at least 5", 2), die("a number less than 6", 5),
  word("MATHEMATICS", "M"), word("BANANA", "A"), word("STATISTICS", "S"), word("SURFACE", "F"),
  cardNums(20, "a multiple of 4", 5), cardNums(20, "a prime number", 8), cardNums(25, "a perfect square", 5), cardNums(30, "a multiple of 7", 4), cardNums(15, "a number above 10", 5),
  freq(12, 40, "a head"), freq(18, 60, "a six"), freq(45, 75, "rain"), 
  est(3, 25, 500, "left handed"), est(6, 40, 1000, "faulty"), est(12, 30, 750, "girls"),
  pr("A day of the week is picked at random. P(it starts with the letter S) is", 2, 7),
  pr("A month is picked at random. P(its name starts with J) is", 3, 12),
  pr("A vowel is picked at random from the English alphabet letters. P(it is a vowel) is", 5, 26, "5 vowels out of 26 letters."),
  // ═════════ level 2 ═════════
  dice("the sum is 5", (a, b) => a + b === 5), dice("the sum is 9", (a, b) => a + b === 9), dice("the sum is at least 10", (a, b) => a + b >= 10), dice("the sum is at most 4", (a, b) => a + b <= 4), dice("both numbers are even", (a, b) => a % 2 === 0 && b % 2 === 0),
  dice("the two numbers differ by 1", (a, b) => Math.abs(a - b) === 1), dice("the product is 12", (a, b) => a * b === 12), dice("the sum is even", (a, b) => (a + b) % 2 === 0), dice("at least one die shows 6", (a, b) => a === 6 || b === 6), dice("no die shows 6", (a, b) => a !== 6 && b !== 6),
  dice("the first number is smaller than the second", (a, b) => a < b), dice("the sum is a multiple of 3", (a, b) => (a + b) % 3 === 0),
  pr("A card is drawn from 52. P(a red card) is", 26, 52), pr("A card is drawn from 52. P(a spade) is", 13, 52), pr("A card is drawn from 52. P(an ace) is", 4, 52), pr("A card is drawn from 52. P(a face card) is", 12, 52), pr("A card is drawn from 52. P(a black king) is", 2, 52), pr("A card is drawn from 52. P(not a heart) is", 39, 52), pr("A card is drawn from 52. P(a red face card) is", 6, 52), pr("A card is drawn from 52. P(a spade or an ace) is", 16, 52),
  pr("Three coins are tossed. P(exactly one head) is", 3, 8), pr("Three coins are tossed. P(at most one head) is", 4, 8), pr("Three coins are tossed. P(all the same) is", 2, 8), pr("Four coins are tossed. P(all heads) is", 1, 16), pr("Four coins are tossed. P(exactly two heads) is", 6, 16),
  pr("A family has two children, each equally likely a boy or a girl. P(one boy and one girl) is", 2, 4), pr("A family has three children. P(all girls) is", 1, 8),
  pr("A two-digit number is chosen at random. P(it is a multiple of 10) is", 9, 90), pr("A two-digit number is chosen at random. P(both digits are equal) is", 9, 90, "11, 22 to 99: 9 numbers out of 90."),
  pr("A two-digit number is chosen at random. P(it is greater than 75) is", 24, 90),
  pr("A number from 1 to 100 is chosen. P(it is a perfect cube) is", 4, 100, "1, 8, 27 and 64."),
  pr("A number from 1 to 100 is chosen. P(it is divisible by 6 or 8) is", 24, 100, "16 multiples of 6 plus 12 of 8 minus 4 of 24."),
  pr("A spinner has 12 equal sectors numbered 1 to 12. P(a factor of 12) is", 6, 12),
  pr("A box has 6 red, 8 green and 10 blue pens. P(not green) is", 16, 24),
  // ═════════ level 3 ═════════
  pr("A bag has 5 red and 3 green balls. Two are drawn with replacement. P(both red) is", 25, 64),
  pr("A bag has 5 red and 3 green balls. Two are drawn without replacement. P(both red) is", 20, 56),
  pr("A bag has 5 red and 3 green balls. Two are drawn without replacement. P(both green) is", 6, 56),
  pr("A bag has 5 red and 3 green balls. Two are drawn without replacement. P(one of each) is", 30, 56),
  pr("A bag has 5 red and 3 green balls. Two are drawn with replacement. P(one of each) is", 30, 64),
  pr("A box has 4 good and 2 bad bulbs; two are taken without replacement. P(both good) is", 12, 30),
  pr("A box has 4 good and 2 bad bulbs; two are taken without replacement. P(at least one bad) is", 18, 30),
  pr("A coin is tossed and a die is rolled. P(a head and a number above 4) is", 2, 12),
  pr("A coin is tossed and a die is rolled. P(a tail or a six) is", 7, 12),
  pr("A coin and a card from 1 to 5: P(a head and an even card) is", 2, 10),
  pr("Two letters are chosen one after another from A, B, C without repetition. P(A comes first) is", 2, 6),
  pr("A 2-digit number is made with the digits 1, 2, 3 without repetition. P(it is even) is", 2, 6),
  pr("A 3-digit number is made with the digits 1, 2, 3 without repetition. P(it is greater than 200) is", 4, 6),
  pr("Three friends sit in a row in random order. P(a particular one is in the middle) is", 2, 6),
  pr("Two persons each pick a day of the week at random. P(they pick the same day) is", 7, 49),
  pr("A die is rolled twice. P(the second number is smaller than the first) is", 15, 36),
  pr("A die is rolled twice. P(the two numbers are different) is", 30, 36),
  pr("Two cards are drawn with replacement from 4 numbered 1 to 4. P(their sum is 5) is", 4, 16),
  pr("Two cards are drawn without replacement from 4 numbered 1 to 4. P(their sum is 5) is", 4, 12),
  pr("A point is picked at random inside a square of side 2 m. P(it lies in one quarter) is", 1, 4),
  mc("P(E) = 0.28. P(not E) is", "0.72", ["0.28", "1.28", "0.82"], "1 − 0.28."),
  mc("The probability of winning is ⟦3¦11⟧. The probability of not winning is", "⟦8¦11⟧", ["⟦3¦11⟧", "⟦11¦8⟧", "⟦3¦8⟧"], "1 − ⟦3¦11⟧."),
  mc("P(A) = 0.2, P(B) = 0.5, P(C) is the only other outcome. P(C) is", "0.3", ["0.7", "0.1", "0.35"], "They add to 1."),
  mc("A bag has 20 balls and P(red) = 0.35. The number of red balls is", "7", ["35", "13", "5"], "0.35 × 20."),
  mc("A bag has some red balls and 12 others, and P(red) = ⟦1¦4⟧. The number of red balls is", "4", ["3", "6", "8"], "4x = x + 12."),
  mc("A box of 24 has P(defective) = ⟦1¦8⟧. The good ones number", "21", ["3", "16", "18"], "24 − 3."),
  mc("P(it rains on Monday) = 0.4. From this alone, how many of 30 similar days will likely be rainy?", "about 12", ["exactly 12", "about 4", "about 20"], "An estimate, not a certainty."),
  mc("A coin shows heads 30 times in 40 tosses. Then you should conclude", "the coin may be biased, so test more", ["the next toss must be tails", "P(tail) is now 1", "the coin is surely fair"], "Few trials, so test more."),
  mc("Which cannot be the probability of an event?", "⟦7¦5⟧", ["⟦5¦7⟧", "0.01", "99%"], "It is more than 1."),
  mc("Events A and 'not A' have equal probability. P(A) is", "0.5", ["0", "1", "0.25"], "2P(A) = 1."),
  // ═════════ assertion-reason ═════════
  ar("The probability of a sure event is 100%.", "100% equals 1.", 0, "R explains A."),
  ar("A number picked from 1 to 9 is even with probability ⟦4¦9⟧.", "The even numbers are 2, 4, 6 and 8.", 0, "4 of 9."),
  ar("P(getting a total of 1 with two dice) is ⟦1¦36⟧.", "The smallest total with two dice is 2.", 3, "A is false: it is 0. R is true."),
  ar("A spinner half red and half blue gives P(red) = ⟦1¦2⟧.", "A spinner is a random device.", 1, "Both true; the value comes from the equal areas."),
  ar("In a class of 40, P(a student picked is a boy) = 0.55 means 22 boys.", "0.55 × 40 = 22.", 0, "R explains A."),
  ar("The probability of drawing a king is ⟦1¦13⟧.", "A deck has 13 suits of 4 cards.", 2, "A is true. R is false: 4 suits of 13."),
  ar("Picking the same outcome many times in a row is impossible.", "Each trial of a fair die is independent.", 3, "A is false. R is true."),
  ar("P(at least one six in two throws) is ⟦11¦36⟧.", "It equals 1 − P(no six twice) = 1 − ⟦25¦36⟧.", 0, "R explains A."),
  ar("With replacement, two draws of the same ball are possible.", "The first ball is put back before the second draw.", 0, "R explains A."),
  ar("The sample space of a match can be {Win, Lose, Draw}.", "Its sample size is 2.", 2, "A is true. R is false: it is 3."),
];

export const PM9_SELF_ASSESSMENT: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
