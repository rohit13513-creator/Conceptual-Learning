import { assemble, fromNotes, num, r, type Raw } from "./gen";
import { SK_UNITS_EX } from "./unitsEx";

const q = (v: number, unit: string) => `${num(v)} ${unit}`;
/** "3 km = ? m": big to small multiplies */
const down = (values: number[], from: string, to: string, k: number): Raw[] => values.map((v) => r(`${q(v, from)} = ? ${to}`, q(v * k, to), [q(v * k * 10, to), q((v * k) / 10, to), q(v / k, to), q(v + k, to), q(v * k * 100, to)], `Big unit to small unit, so multiply: ${num(v)} × ${num(k)} = ${num(v * k)} ${to}.`));
/** "4500 mg = ? g": small to big divides */
const up = (values: number[], from: string, to: string, k: number): Raw[] => values.map((v) => r(`${q(v, from)} = ? ${to}`, q(v / k, to), [q((v / k) * 10, to), q(v / k / 10, to), q(v * k, to), q(v / k / 100, to), q((v / k) * 100, to)], `Small unit to big unit, so divide: [${num(v)}|${num(k)}] = ${num(v / k)} ${to}.`));
const mixed = (list: [number, number][], big: string, small: string, k: number): Raw[] => list.map(([a, b]) => { const t = a * k + b; return r(`${a} ${big} ${b} ${small} = ? ${small}`, q(t, small), [q(a * (k / 10) + b, small), q(a * k * 10 + b, small), Number(`${a}${b}`) === t ? q(t + 10, small) : q(Number(`${a}${b}`), small), q(t + k, small), q(a + b, small)], `${a} × ${num(k)} + ${b} = ${num(t)} ${small}.`); });
const split = (list: number[], big: string, small: string, k: number): Raw[] => list.map((t) => { const a = Math.floor(t / k), b = t % k; const say = (x: number, y: number) => `${x} ${big} ${y} ${small}`; return r(`${q(t, small)} = ?`, say(a, b), [say(b % 100, a), say(a + 1, b), say(a, Math.floor(b / 10)), say(Math.floor(t / 100), t % 100), say(a * 10, b)], `${num(t)} ÷ ${num(k)} gives ${a} and remainder ${b}, so it is ${say(a, b)}.`); });
const add = (list: [number, number, number, number][], big: string, small: string, k: number): Raw[] => list.map(([a, b, c, d]) => { const t = (a + c) * k + b + d, say = (x: number) => `${Math.floor(x / k)} ${big} ${x % k} ${small}`; return r(`Add ${a} ${big} ${b} ${small} and ${c} ${big} ${d} ${small}.`, say(t), [`${a + c} ${big} ${b + d} ${small}`, say(t + k), say(t - k), say(t + 10)], `${small}: ${b} + ${d} = ${b + d}; carry 1 ${big} when it reaches ${num(k)}. Total ${say(t)}.`); });
const sub = (list: [number, number, number, number][], big: string, small: string, k: number): Raw[] => list.map(([a, b, c, d]) => { const t = a * k + b - (c * k + d), say = (x: number) => `${Math.floor(x / k)} ${big} ${x % k} ${small}`; return r(`Subtract ${c} ${big} ${d} ${small} from ${a} ${big} ${b} ${small}.`, say(t), [`${a - c} ${big} ${Math.abs(b - d)} ${small}`, say(t + k), say(t - 10), say(t + 100)], `Borrow 1 ${big} = ${num(k)} ${small}: ${num(a * k + b)} − ${num(c * k + d)} = ${num(t)} ${small} = ${say(t)}.`); });
const clock = (list: [number, number][]): Raw[] => list.map(([h, m]) => { const two = (x: number) => String(x).padStart(2, "0"), twelve = `${h % 12 || 12}:${two(m)} ${h < 12 ? "a.m." : "p.m."}`, full = `${two(h)}:${two(m)}`; return r(`${twelve} in the 24-hour clock is:`, full, [`${two(h % 12)}:${two(m)}`, `${two((h + 12) % 24)}:${two(m)}`, `${two((h + 1) % 24)}:${two(m)}`, `${two((h + 2) % 24)}:${two(m)}`], h < 12 ? "a.m. times stay the same." : h === 12 ? "12 noon to 12:59 p.m. stay the same." : `After noon add 12: ${h % 12} + 12 = ${h}.`); });
const clock12 = (list: [number, number][]): Raw[] => list.map(([h, m]) => { const two = (x: number) => String(x).padStart(2, "0"), say = (x: number, p: string) => `${x % 12 || 12}:${two(m)} ${p}`; return r(`${two(h)}:${two(m)} hours is the same as:`, say(h, "p.m."), [say(h, "a.m."), say(h - 10, "p.m."), say(h - 1, "p.m."), say(h + 1, "p.m.")], `Above 12, subtract 12 and write p.m.: ${h} − 12 = ${h - 12}.`); });
const lasting = (list: [number, number, number, number][]): Raw[] => list.map(([h1, m1, h2, m2]) => { const d = h2 * 60 + m2 - (h1 * 60 + m1), say = (x: number) => `${Math.floor(x / 60)} h ${x % 60} min`, t = (h: number, m: number) => `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "a.m." : "p.m."}`; return r(`A train leaves at ${t(h1, m1)} and reaches at ${t(h2, m2)}. How long is the journey?`, say(d), [say(d + 60), say(d - 60), say(d + 40), say(d - 20), say(d + 20)], `From ${t(h1, m1)} to ${t(h2, m2)} is ${d} minutes = ${say(d)}.`); });
const speed = (kmh: number[]): Raw[] => kmh.map((v) => r(`${v} km/h = ? m/s`, q((v * 5) / 18, "m/s"), [q((v * 18) / 5, "m/s"), q((v * 5) / 18 + 5, "m/s"), q(v / 2, "m/s"), q((v * 5) / 18 - 2, "m/s")], `${v} × [5|18] = ${num((v * 5) / 18)} m/s.`));
const speed2 = (ms: number[]): Raw[] => ms.map((v) => r(`${v} m/s = ? km/h`, q((v * 18) / 5, "km/h"), [q((v * 5) / 18, "km/h"), q((v * 18) / 5 + 6, "km/h"), q(v * 6, "km/h"), q((v * 18) / 5 - 9, "km/h")], `${v} × [18|5] = ${num((v * 18) / 5)} km/h.`));
const share = (list: [string, number, string, number, string, string][]): Raw[] => list.map(([thing, big, bu, small, su, noun]) => { const k = bu === "m" ? 100 : 1000, n = (big * k) / small; return r(`${thing} of ${big} ${bu} is ${noun} of ${small} ${su} each. How many are made?`, num(n), [num(n * 10), num(n / 10), num(n + 5), num(n - 4)], `${big} ${bu} = ${num(big * k)} ${su}; [${num(big * k)}|${small}] = ${num(n)}.`); });
const floor = (list: [number, number, number][]): Raw[] => list.map(([a, b, s]) => { const n = (a * 100 * b * 100) / (s * s); return r(`How many square tiles of side ${s} cm cover a floor ${a} m by ${b} m?`, num(n), [num(n / 10), num(n * 10), num((a * b * 100) / s), num(n + 20)], `Floor = ${a * 100} × ${b * 100} cm²; one tile = ${s} × ${s} cm²; [${num(a * 100 * b * 100)}|${num(s * s)}] = ${num(n)}.`); });
const longest = (sets: [string, number][][]): Raw[] => sets.map((s) => { const best = [...s].sort((a, b) => b[1] - a[1])[0]!; return r(`Which is the greatest: ${s.map((x) => x[0]).join(", ")}?`, best[0], s.map((x) => x[0]), `Change all to the same unit: ${s.map((x) => `${x[0]} = ${num(x[1])}`).join("; ")}.`); });

const facts1: Raw[] = [
  r("Which is the base unit of length?", "metre", ["gram", "litre", "kilometre"], "The base units are metre, gram and litre."),
  r("The prefix kilo means:", "1000", ["100", "10", "[1|1000]"], "1 km = 1000 m."),
  r("The prefix centi means:", "[1|100]", ["100", "[1|10]", "[1|1000]"], "100 cm = 1 m."),
  r("The prefix milli means:", "[1|1000]", ["1000", "[1|100]", "[1|10]"], "1000 mm = 1 m."),
  r("How many are there in a dozen?", 12, [10, 20, 144], "1 dozen = 12."),
  r("How many are there in a score?", 20, [12, 10, 144], "1 score = 20."),
  r("How many are there in a gross?", 144, [12, 100, 120], "1 gross = 12 dozen = 144."),
  r("Which unit is used to weigh medicines?", "milligram", ["quintal", "tonne", "kilogram"], "Very small masses are measured in mg."),
  r("Which unit would you use to weigh a loaded truck?", "tonne", ["milligram", "gram", "millilitre"], "1 tonne = 1000 kg."),
];
const facts2: Raw[] = [
  r("1 quintal = ?", "100 kg", ["10 kg", "1000 kg", "1 kg"], "100 kg = 1 quintal."),
  r("1 tonne = ?", "10 quintals", ["100 quintals", "1 quintal", "1000 quintals"], "1 tonne = 1000 kg = 10 quintals."),
  r("1 cm³ is the same as:", "1 mL", ["1 L", "10 mL", "1 kL"], "They measure the same space."),
  r("1 m³ of water = ?", "1000 L", ["100 L", "10 L", "10,000 L"], "1 m³ = 1000 L."),
  r("How many days are there in a leap year?", 366, [365, 364, 367], "February has 29 days."),
  r("Which of these is a leap year?", "2024", ["1900", "2023", "2100"], "2024 is divisible by 4. A century year must be divisible by 400."),
  r("Which century year was a leap year?", "2000", ["1900", "1800", "1700"], "2000 is divisible by 400."),
  r("How many years make a millennium?", 1000, [100, 10, 10000], "1000 years = 1 millennium."),
  r("Which month has 30 days?", "September", ["August", "October", "December"], "April, June, September and November have 30 days."),
];
const facts3: Raw[] = [
  r("How many seconds are there in one day?", "86,400", ["8,640", "1,440", "36,000"], "24 × 60 × 60 = 86,400."),
  r("How many minutes are there in one week?", "10,080", ["1,440", "7,200", "1,008"], "7 × 24 × 60 = 10,080."),
  r("1 m² = ? cm²", "10,000", ["100", "1,000", "10,00,000"], "100 × 100 = 10,000."),
  r("1 m³ = ? cm³", "10,00,000", ["10,000", "1,000", "100"], "100 × 100 × 100 = 10,00,000."),
  r("1 hectare = ? m²", "10,000", ["1,000", "100", "1,00,000"], "A square of side 100 m."),
  r("1 km² = ? hectares", 100, [10, 1000, 10000], "1 km² = 10,00,000 m² = 100 hectares."),
  r("A year begins on Monday and is not a leap year. On which day does the next year begin?", "Tuesday", ["Monday", "Wednesday", "Sunday"], "365 days = 52 weeks and 1 odd day."),
  r("A leap year begins on Monday. On which day does the next year begin?", "Wednesday", ["Tuesday", "Thursday", "Monday"], "366 days = 52 weeks and 2 odd days."),
  r("How many leap years are there from 1901 to 2000, both included?", 25, [24, 26, 23], "1904, 1908, …, 2000."),
];

export const SK_UNITS_SET = assemble([
  // easy
  [facts1, down([3, 5, 8, 12, 25, 7, 9, 14, 30], "km", "m", 1000), down([4, 6, 9, 15, 32, 11, 8, 21, 50], "m", "cm", 100), down([2, 7, 9, 14, 45, 21, 3, 16, 33], "cm", "mm", 10),
    down([2, 6, 8, 13, 40, 17, 5, 11, 22], "kg", "g", 1000), down([3, 5, 7, 16, 50, 19, 4, 12, 25], "L", "mL", 1000), up([500, 800, 1200, 300, 900, 1500, 2000, 600, 4500], "cm", "m", 100), down([2, 3, 5, 8, 10, 4, 6, 9, 12], "h", "min", 60)],
  // medium
  [facts2, up([4500, 2500, 750, 6200, 1250], "mg", "g", 1000), up([2350, 4800, 650, 7050, 1200], "m", "km", 1000), up([75, 138, 260, 405, 9], "mm", "cm", 10),
    mixed([[3, 250], [5, 40], [7, 5], [2, 500], [9, 75]], "km", "m", 1000), mixed([[5, 7], [4, 45], [8, 9], [12, 60], [3, 5]], "m", "cm", 100),
    mixed([[2, 15], [3, 40], [1, 55], [4, 5], [5, 25]], "h", "min", 60), split([7250, 3080, 9005, 5600, 4125], "kg", "g", 1000), split([200, 135, 310, 505, 95], "h", "min", 60),
    clock([[9, 30], [21, 30], [18, 45], [12, 45], [15, 10], [23, 5]]), clock12([[13, 20], [17, 0], [20, 15], [22, 50]]),
    add([[3, 750, 2, 480], [5, 600, 1, 700], [4, 350, 3, 900]], "kg", "g", 1000), down([1.5, 2.5, 3.6, 4.2, 0.8], "kg", "g", 1000)],
  // hard
  [facts3, sub([[5, 200, 2, 750], [8, 100, 3, 600], [10, 0, 4, 375], [6, 250, 1, 800], [9, 150, 5, 400], [7, 50, 2, 900], [12, 300, 6, 700]], "km", "m", 1000), add([[2, 45, 1, 30], [3, 50, 2, 25], [1, 55, 4, 40]], "h", "min", 60),
    lasting([[8, 40, 14, 10], [6, 55, 11, 20], [10, 30, 16, 5], [7, 45, 13, 15], [9, 50, 17, 35], [5, 25, 9, 5], [11, 40, 15, 20], [13, 15, 18, 0]]),
    speed([72, 54, 36, 90, 108, 18, 126, 144, 45]), speed2([15, 20, 25, 30, 35, 40, 45, 50]),
    share([["A rope", 15, "m", 75, "cm", "cut into pieces"], ["A bag of rice", 25, "kg", 625, "g", "packed into packets"], ["A can of juice", 6, "L", 250, "mL", "poured into glasses"], ["A ribbon", 36, "m", 45, "cm", "cut into pieces"], ["A sack of sugar", 40, "kg", 800, "g", "packed into packets"], ["A drum of oil", 90, "L", 750, "mL", "poured into bottles"]]),
    floor([[5, 4, 25], [6, 5, 50], [8, 6, 40], [3, 3, 20], [10, 8, 50], [4, 3, 10], [12, 9, 30]]),
    longest([[["1.2 km", 1200], ["1150 m", 1150], ["1,25,000 cm", 1250], ["990 m", 990]], [["2.5 kg", 2500], ["2450 g", 2450], ["26,00,000 mg", 2600], ["2,300 g", 2300]], [["3 L", 3000], ["3050 mL", 3050], ["0.0029 kL", 2900], ["2,850 mL", 2850]], [["90 min", 90], ["1 h 45 min", 105], ["5,900 s", 98.333], ["80 min", 80]], [["4.05 m", 405], ["450 cm", 450], ["4,200 mm", 420], ["3.9 m", 390]]]),
    down([3, 7, 12, 25, 40], "km", "cm", 100000), up([2500000, 4000000, 750000, 1200000], "mg", "kg", 1000000)],
], fromNotes(SK_UNITS_EX, 51));
