import { assemble, fromNotes, r, type Raw } from "./gen";
import { SK_ROMAN_EX } from "./romanEx";

const TABLE: [number, string][] = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
export const toRoman = (n: number): string => { let s = "", left = n; for (const [v, k] of TABLE) while (left >= v) { s += k; left -= v; } return s; };
const long = (n: number): string => { let s = "", left = n; for (const [v, k] of TABLE.filter(([, k]) => k.length === 1)) while (left >= v) { s += k; left -= v; } return s; };
const parts = (n: number) => [Math.floor(n / 1000) * 1000, Math.floor((n % 1000) / 100) * 100, Math.floor((n % 100) / 10) * 10, n % 10].filter((x) => x > 0);
const split = (n: number) => parts(n).map((p) => `${toRoman(p)} (${p})`).join(" + ");
const unsigned = (s: string) => [...s].reduce((t, c) => t + ({ I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 } as Record<string, number>)[c]!, 0);

const toR = (ns: number[], q = (n: number) => `Write ${n} in Roman numerals.`): Raw[] =>
  ns.map((n) => r(q(n), toRoman(n), [long(n), toRoman(n + 10), toRoman(n + 1), toRoman(Math.max(1, n - 1)), toRoman(n + 5), toRoman(n + 100)], `${n} = ${split(n)} = ${toRoman(n)}.`));
const toN = (ns: number[], q = (s: string) => `The value of ${s} is:`): Raw[] =>
  ns.map((n) => r(q(toRoman(n)), n, [unsigned(toRoman(n)), n + 10, n + 1, n - 1, n + 2, n - 10].filter((x) => x > 0), `${toRoman(n)} = ${split(n)} = ${n}.`));
const sum = (pairs: [number, number][]): Raw[] => pairs.map(([a, b]) => r(`${toRoman(a)} + ${toRoman(b)} = ?`, toRoman(a + b), [toRoman(a + b + 10), toRoman(a + b - 1), toRoman(a + b + 1), toRoman(Math.abs(a - b) || 2), long(a + b)], `${a} + ${b} = ${a + b} = ${toRoman(a + b)}.`));
const diff = (pairs: [number, number][]): Raw[] => pairs.map(([a, b]) => r(`${toRoman(a)} − ${toRoman(b)} = ?`, toRoman(a - b), [toRoman(a - b + 10), toRoman(a - b + 1), toRoman(a + b), toRoman(a - b + 2), long(a - b)], `${a} − ${b} = ${a - b} = ${toRoman(a - b)}.`));
const times = (pairs: [number, number][]): Raw[] => pairs.map(([a, b]) => r(`${toRoman(a)} × ${toRoman(b)} = ?`, toRoman(a * b), [toRoman(a * b + 10), toRoman(a + b), toRoman(a * b - 1), toRoman(a * b + 5), long(a * b)], `${a} × ${b} = ${a * b} = ${toRoman(a * b)}.`));
const after = (ns: number[]): Raw[] => ns.map((n) => r(`The number just after ${toRoman(n)} is:`, toRoman(n + 1), [toRoman(n - 1), toRoman(n + 2), toRoman(n + 10), long(n + 1)], `${toRoman(n)} = ${n}; ${n} + 1 = ${n + 1} = ${toRoman(n + 1)}.`));
const before = (ns: number[]): Raw[] => ns.map((n) => r(`The number just before ${toRoman(n)} is:`, toRoman(n - 1), [toRoman(n + 1), toRoman(n - 2), toRoman(n - 10), long(n - 1)], `${toRoman(n)} = ${n}; ${n} − 1 = ${n - 1} = ${toRoman(n - 1)}.`));
const order = (sets: number[][]): Raw[] => sets.map((s) => {
  const up = [...s].sort((a, b) => a - b), say = (l: number[]) => l.map(toRoman).join(", ");
  return r(`Arrange in ascending order: ${say(s)}`, say(up), [say([...up].reverse()), say([up[1]!, up[0]!, up[2]!, up[3]!]), say([up[0]!, up[2]!, up[1]!, up[3]!]), say([up[0]!, up[1]!, up[3]!, up[2]!])], `The values are ${s.join(", ")}. Smallest to biggest: ${up.join(", ")}.`);
});
const greatest = (sets: number[][], small = false): Raw[] => sets.map((s) => {
  const best = small ? Math.min(...s) : Math.max(...s);
  return r(`Which is the ${small ? "smallest" : "greatest"}: ${s.map(toRoman).join(", ")}?`, toRoman(best), s.map(toRoman), `The values are ${s.join(", ")}, so the ${small ? "smallest" : "greatest"} is ${toRoman(best)} (${best}).`);
});
const count = (ns: number[]): Raw[] => ns.map((n) => { const L = toRoman(n).length; return r(`How many symbols are used to write ${n} in Roman numerals?`, L, [L + 1, L - 1, L + 2, L + 3].filter((x) => x > 0), `${n} = ${toRoman(n)}, which has ${L} symbol${L === 1 ? "" : "s"}.`); });
const year = (ys: number[]): Raw[] => ys.map((y) => r(`A building has ${toRoman(y)} written on it. In which year was it built?`, y, [y + 10, y - 10, y + 100, y - 2, unsigned(toRoman(y))], `${toRoman(y)} = ${split(y)} = ${y}.`));
const age = (ys: [string, number, number][]): Raw[] => ys.map(([name, born, now]) => r(`${name} was born in ${toRoman(born)}. How old will ${name} be in ${toRoman(now)}?`, toRoman(now - born), [toRoman(now - born + 1), toRoman(now - born - 1), toRoman(now - born + 10), toRoman(now - born + 2)], `${now} − ${born} = ${now - born} = ${toRoman(now - born)}.`));
const missing = (pairs: [number, number][]): Raw[] => pairs.map(([a, c]) => r(`${toRoman(a)} + ____ = ${toRoman(c)}. The missing numeral is:`, toRoman(c - a), [toRoman(c - a + 10), toRoman(c - a - 1), toRoman(c - a + 1), toRoman(c + a)], `${c} − ${a} = ${c - a} = ${toRoman(c - a)}.`));
const bracket = (list: [number, number, number][]): Raw[] => list.map(([a, b, c]) => r(`(${toRoman(a)} − ${toRoman(b)}) × ${toRoman(c)} = ?`, toRoman((a - b) * c), [toRoman((a + b) * c), toRoman((a - b) + c), toRoman((a - b) * c + 10), toRoman((a - b) * c - 10)], `(${a} − ${b}) × ${c} = ${(a - b) * c} = ${toRoman((a - b) * c)}.`));
const sticks = (ns: number[]): Raw[] => ns.map((n) => {
  const s = toRoman(n), one = (s.match(/I/g) || []).length, two = s.length - one, t = one + 2 * two;
  return r(`With matchsticks, I needs 1 stick while V, X and L need 2 sticks each. How many sticks make ${s}?`, t, [t + 1, t - 1, s.length, t + 2], `${one} stick${one === 1 ? "" : "s"} for the I’s and ${two} × 2 for the other letters: ${t}.`);
});

const SYM: [string, number][] = [["I", 1], ["V", 5], ["X", 10], ["L", 50], ["C", 100], ["D", 500], ["M", 1000]];
const symbols: Raw[] = SYM.flatMap(([s, v]) => [r(`The Roman symbol ${s} stands for:`, v, [v * 10, v * 5, v === 1 ? 2 : v / 5 === Math.floor(v / 5) ? v / 5 : v * 2, v * 2], `${s} = ${v}.`), r(`Which Roman symbol stands for ${v}?`, s, SYM.map(([x]) => x).filter((x) => x !== s).sort((a, b) => (a.charCodeAt(0) + v) % 7 - (b.charCodeAt(0) + v) % 7), `${v} is written ${s}.`)]);
const facts1: Raw[] = [
  r("How many basic symbols are used in the Roman system?", 7, [5, 10, 9], "The seven symbols are I, V, X, L, C, D and M."),
  r("Which number cannot be written in Roman numerals?", 0, [1, 100, 1000], "The Roman system has no symbol for zero."),
  r("Which symbol can never be repeated?", "V", ["I", "X", "C"], "V, L and D are never repeated; VV would be 10, which is already X."),
  r("How many times in a row can a symbol be repeated at most?", 3, [2, 4, 5], "I, X, C and M can come at most 3 times in a row."),
  r("A smaller symbol written after a bigger one is:", "added", ["subtracted", "multiplied", "ignored"], "For example VI = 5 + 1 = 6."),
  r("A smaller symbol written before a bigger one is:", "subtracted", ["added", "multiplied", "ignored"], "For example IV = 5 − 1 = 4."),
  r("On many clocks 4 is shown as IIII. In written work 4 is:", "IV", ["IIII", "VI", "IIV"], "A symbol is not repeated four times; 4 = IV."),
];
const facts2: Raw[] = [
  r("From which symbols can I be subtracted?", "V and X", ["X and L", "L and C", "C and D"], "I is written only before V and X."),
  r("From which symbols can X be subtracted?", "L and C", ["V and X", "C and D", "D and M"], "X is written only before L and C."),
  r("From which symbols can C be subtracted?", "D and M", ["L and C", "V and X", "X and L"], "C is written only before D and M."),
  r("Which symbols are never subtracted?", "V, L and D", ["I, X and C", "I, V and X", "C, D and M"], "V, L and D are never written before a bigger symbol."),
  r("A bar over a symbol multiplies its value by:", "1000", ["100", "10", "10,000"], "The bar (vinculum) means thousands."),
  r("The largest number that can be written without a bar is:", "3999", ["9999", "4000", "3000"], "MMMCMXCIX = 3999."),
  r("Which of these is the correct way to write 49?", "XLIX", ["IL", "XXXXIX", "XLVIIII"], "49 = XL + IX. I cannot be subtracted from L."),
  r("Which of these is the correct way to write 99?", "XCIX", ["IC", "LXXXXIX", "XCVIIII"], "99 = XC + IX. I cannot be subtracted from C."),
  r("Which of these is the correct way to write 990?", "CMXC", ["XM", "CMLXXXX", "DCCCCXC"], "990 = CM + XC."),
  r("Which of these is the correct way to write 1999?", "MCMXCIX", ["MIM", "MCMIC", "MDCCCCXCIX"], "Each place value is written separately: M + CM + XC + IX."),
  r("Which of these is NOT a correct numeral?", "IC", ["XL", "XC", "CD"], "I can be subtracted only from V and X."),
  r("Which of these is NOT a correct numeral?", "VX", ["IX", "XV", "XXV"], "V is never subtracted; 5 is simply V."),
];
const facts3: Raw[] = [
  r("Using each of X, V and I exactly once, the smallest number that can be written is:", "XIV", ["VIX", "IVX", "XVI"], "The correct numerals are XIV = 14 and XVI = 16. The smaller one is XIV."),
  r("Using I, V and X once each, how many correct numerals can be made?", 2, [3, 4, 6], "Only XIV and XVI follow the rules."),
  r("Using V and I once each, how many correct numerals can be made?", 2, [1, 3, 0], "VI = 6 and IV = 4."),
  r("Which number below 100 needs the most Roman symbols?", "88", ["38", "89", "99"], "88 = LXXXVIII has 8 symbols."),
  r("The smallest number that needs exactly 5 Roman symbols is:", 18, [8, 13, 23], "XVIII has 5 symbols; VIII and XIII have 4."),
  r("How many numbers from 1 to 100 contain the symbol L?", 50, [40, 45, 51], "40 to 49 use XL and 50 to 89 begin with L: 10 + 40 = 50."),
  r("The difference between the largest and smallest numbers written with exactly 3 symbols is:", 2997, [2999, 1997, 3997], "Smallest III = 3 and largest MMM = 3000."),
];

const span = (from: number, step: number, k: number) => Array.from({ length: k }, (_x, i) => from + step * i);

export const SK_ROMAN_SET = assemble([
  // easy
  [symbols, toR([3, 7, 12, 14, 19, 21, 24, 29, 33, 36, 39, 8, 16, 27, 31, 38]), toN([4, 6, 9, 11, 15, 18, 22, 25, 28, 34, 37, 13, 17, 23, 26, 32]), facts1,
    after([5, 8, 13, 18, 23, 28, 33, 39]), before([10, 15, 20, 25, 30, 35, 40, 50])],
  // medium
  [toR([44, 49, 66, 78, 94, 99, 148, 249, 365, 399, 444, 76]), toN([46, 59, 74, 89, 95, 164, 290, 349, 476, 499, 68, 130]), facts2,
    sum([[50, 25], [30, 14], [45, 45], [60, 19], [100, 49], [24, 26], [90, 18], [70, 75]]), diff([[100, 45], [90, 24], [50, 6], [75, 36], [200, 80], [40, 11], [66, 19], [100, 1]]),
    order([[90, 60, 110, 40], [19, 21, 9, 11], [55, 45, 65, 35], [400, 600, 90, 110], [14, 16, 4, 6], [99, 101, 49, 51]]),
    greatest([[440, 460, 390, 490], [99, 89, 101, 90], [1100, 900, 1090, 1010], [45, 55, 40, 50]]), greatest([[140, 160, 114, 141], [90, 110, 89, 91]], true), count([38, 48, 57, 63, 72, 87])],
  // hard
  [toR([888, 999, 1499, 1650, 1984, 2026, 2444, 2999, 3888, 1776], (n) => `${n.toLocaleString("en-IN")} is written in Roman numerals as:`),
    toN([944, 1110, 1666, 1949, 2049, 2760, 3333, 3999, 1299, 2894]), year([1857, 1947, 1950, 1969, 1887, 2001, 1984, 1600]),
    age([["Mihir", 2015, 2026], ["Anaya", 2012, 2030], ["Kabir", 2016, 2028], ["Meera", 1998, 2024], ["Arjun", 2009, 2027], ["Isha", 2017, 2031]]),
    missing([[40, 100], [25, 90], [19, 50], [99, 200], [64, 150], [45, 120]]), bracket([[90, 40, 5], [100, 80, 4], [50, 35, 6], [60, 44, 10], [200, 150, 9], [30, 6, 5]]),
    times([[15, 6], [25, 4], [12, 12], [20, 19], [45, 8], [50, 30]]), facts3, sticks([38, 27, 62, 84, 19, 56]), count([888, 1999, 2026, 3888, 444, 1110]),
    greatest([[1990, 1890, 1980, 1909], [2949, 2994, 2499, 2944]]), order([[1666, 1599, 1699, 1606], [949, 999, 909, 994]]), sum(span(0, 1, 4).map((i) => [450 + 125 * i, 350 + 60 * i] as [number, number]))],
], fromNotes(SK_ROMAN_EX, 64));
