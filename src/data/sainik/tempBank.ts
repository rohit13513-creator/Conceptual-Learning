import { assemble, fromNotes, num, r, type Raw } from "./gen";
import { SK_TEMP_EX } from "./tempEx";

const F = (c: number) => (c * 9) / 5 + 32;
const C = (f: number) => ((f - 32) * 5) / 9;
const deg = (v: number, s = "°C") => `${num(v)} ${s}`;

const cToF = (cs: number[], q = (c: string) => `${c} = ? °F`): Raw[] => cs.map((c) => r(q(deg(c)), deg(F(c), "°F"), [deg((c * 9) / 5, "°F"), deg(c + 32, "°F"), deg(F(c) + 10, "°F"), deg((c * 5) / 9 + 32, "°F"), deg(F(c) - 18, "°F")], `F = ${num(c)} × [9|5] + 32 = ${num((c * 9) / 5)} + 32 = ${num(F(c))} °F.`));
const fToC = (cs: number[], q = (f: string) => `${f} = ? °C`): Raw[] => cs.map((c) => { const f = F(c); return r(q(deg(f, "°F")), deg(c), [deg(c + 5), deg(c - 5), deg(Math.round(f - 32)), deg(c + 10), deg(c + 2)], `C = (${num(f)} − 32) × [5|9] = ${num(f - 32)} × [5|9] = ${num(c)} °C.`); });
const cToK = (cs: number[]): Raw[] => cs.map((c) => r(`${deg(c)} in kelvin is:`, `${num(c + 273)} K`, [`${num(c - 273)} K`, `${num(c + 173)} K`, `${num(c + 373)} K`, `${num(c + 263)} K`], `K = ${num(c)} + 273 = ${num(c + 273)} K.`));
const kToC = (ks: number[]): Raw[] => ks.map((k) => r(`${num(k)} K = ? °C`, deg(k - 273), [deg(k + 273), deg(k - 173), deg(k - 263), deg(273 - k)], `C = ${num(k)} − 273 = ${num(k - 273)} °C.`));
const rise = (list: [number, number][]): Raw[] => list.map(([a, d]) => r(`The temperature was ${deg(a)}. It rose by ${deg(d)}. What is it now?`, deg(a + d), [deg(a - d), deg(-a + d), deg(a + d + 2), deg(-(a + d)), deg(d - a + 1)], `Rise means add: ${num(a)} + ${d} = ${num(a + d)} °C.`));
const fall = (list: [number, number][]): Raw[] => list.map(([a, d]) => r(`The temperature was ${deg(a)}. It fell by ${deg(d)}. What is it now?`, deg(a - d), [deg(a + d), deg(d - a), deg(a - d + 2), deg(a - d - 2), deg(-(a + d))], `Fall means subtract: ${num(a)} − ${d} = ${num(a - d)} °C.`));
const gap = (list: [number, number][]): Raw[] => list.map(([hi, lo]) => r(`What is the difference between ${deg(hi)} and ${deg(lo)}?`, deg(hi - lo), [deg(Math.abs(hi + lo)), deg(hi - lo + 2), deg(hi - lo - 1), deg(Math.abs(Math.abs(hi) - Math.abs(lo)) || 1), deg(hi - lo + 10)], `${num(hi)} − (${num(lo)}) = ${num(hi - lo)} °C.`));
const coldest = (sets: number[][], hot = false): Raw[] => sets.map((s) => { const best = hot ? Math.max(...s) : Math.min(...s); return r(`Which is the ${hot ? "hottest" : "coldest"} temperature: ${s.map((v) => deg(v)).join(", ")}?`, deg(best), s.map((v) => deg(v)), `The higher the number, the hotter it is. The ${hot ? "hottest" : "coldest"} is ${deg(best)}.`); });
const average = (sets: number[][]): Raw[] => sets.map((s) => { const total = s.reduce((a, b) => a + b, 0), m = total / s.length; return r(`The temperatures on ${s.length} days were ${s.map(num).join(", ")} °C. The average was:`, deg(m), [deg(m + 1), deg(m - 1), deg(m + 2), deg(Math.max(...s) - Math.min(...s)), deg(-m)], `Average = [${num(total)}|${s.length}] = ${num(m)} °C.`); });
const range = (sets: number[][]): Raw[] => sets.map((s) => { const hi = Math.max(...s), lo = Math.min(...s); return r(`The readings in a week were ${s.map(num).join(", ")} °C. The range is:`, deg(hi - lo), [deg(hi), deg(lo), deg(hi - lo + 1), deg(hi - lo - 2), deg(Math.abs(hi + lo))], `Range = highest − lowest = ${num(hi)} − (${num(lo)}) = ${num(hi - lo)} °C.`); });
const changeF = (ds: number[]): Raw[] => ds.map((d) => r(`The temperature rose by ${d} °C. By how many °F did it rise?`, deg((d * 9) / 5, "°F"), [deg(F(d), "°F"), deg(d, "°F"), deg(d + 32, "°F"), deg((d * 9) / 5 + 9, "°F")], `A change does not use + 32: ${d} × [9|5] = ${num((d * 9) / 5)} °F.`));
const changeC = (ds: number[]): Raw[] => ds.map((d) => r(`The temperature fell by ${(d * 9) / 5} °F. This is a fall of how many °C?`, deg(d), [deg(Math.round(C((d * 9) / 5))), deg(d + 5), deg((d * 9) / 5), deg(d * 2)], `A change does not use 32: ${(d * 9) / 5} × [5|9] = ${d} °C.`));
const hourly = (list: [number, number, number][]): Raw[] => list.map(([start, perHour, hours]) => r(`At 6 a.m. it was ${deg(start)}. It rose by ${deg(perHour)} every hour. What was it after ${hours} hours?`, deg(start + perHour * hours), [deg(start + perHour), deg(perHour * hours), deg(start - perHour * hours), deg(start + perHour * hours + 2)], `Rise = ${perHour} × ${hours} = ${perHour * hours} °C; ${num(start)} + ${perHour * hours} = ${num(start + perHour * hours)} °C.`));
const fever = (fs: number[]): Raw[] => fs.map((c) => r(`A child’s temperature is ${deg(F(c), "°F")}. What is it in °C?`, deg(c), [deg(c + 1), deg(c - 1), deg(c + 2), deg(F(c) - 32)], `(${num(F(c))} − 32) × [5|9] = ${num(c)} °C.`));
const mixK = (cs: number[]): Raw[] => cs.map((c) => r(`A liquid is at ${num(c + 273)} K. Its temperature in °F is:`, deg(F(c), "°F"), [deg(F(c + 273), "°F"), deg((c * 9) / 5, "°F"), deg(c, "°F"), deg(F(c) + 18, "°F")], `${num(c + 273)} − 273 = ${c} °C; ${c} × [9|5] + 32 = ${num(F(c))} °F.`));
const scale = (list: [number, number, number][]): Raw[] => list.map(([lo, hi, c]) => { const x = lo + ((hi - lo) * c) / 100; return r(`On a new scale X, ice melts at ${lo} °X and water boils at ${hi} °X. What is ${c} °C on this scale?`, `${num(x)} °X`, [`${num(x - lo)} °X`, `${num(x + lo)} °X`, `${num(c + lo + 1)} °X`, `${num(((hi - lo) * c) / 100 + hi - lo)} °X`, `${num(x + 10)} °X`], `[X − ${lo}|${hi - lo}] = [${c}|100], so X = ${lo} + ${num(((hi - lo) * c) / 100)} = ${num(x)} °X.`); });

const facts1: Raw[] = [
  r("The instrument used to measure temperature is the:", "thermometer", ["barometer", "speedometer", "odometer"], "A barometer measures air pressure; a thermometer measures temperature."),
  r("The normal temperature of the human body is:", "37 °C", ["100 °C", "32 °C", "98.6 °C"], "37 °C, which is the same as 98.6 °F."),
  r("Water boils at:", "100 °C", ["212 °C", "0 °C", "37 °C"], "100 °C = 212 °F = 373 K."),
  r("Ice melts at:", "0 °C", ["32 °C", "100 °C", "273 °C"], "0 °C = 32 °F = 273 K."),
  r("On the Fahrenheit scale water freezes at:", "32 °F", ["0 °F", "212 °F", "100 °F"], "The freezing point is 32 °F."),
  r("On the Fahrenheit scale water boils at:", "212 °F", ["100 °F", "180 °F", "373 °F"], "The boiling point is 212 °F."),
  r("Heat always flows from:", "a hotter body to a colder body", ["a colder body to a hotter body", "a heavier body to a lighter body", "a bigger body to a smaller body"], "Heat goes from the higher temperature to the lower one."),
  r("Which liquid is commonly used in a thermometer?", "Mercury", ["Water", "Oil", "Milk"], "Mercury or coloured alcohol expands evenly when heated."),
  r("The kelvin unit is written as:", "K", ["°K", "°C", "KL"], "Kelvin is written without the degree sign."),
];
const facts2: Raw[] = [
  r("The range of a clinical thermometer is:", "35 °C to 42 °C", ["−10 °C to 110 °C", "0 °C to 100 °C", "32 °C to 212 °C"], "Body temperature stays between these two."),
  r("The range of a laboratory thermometer is:", "−10 °C to 110 °C", ["35 °C to 42 °C", "0 °C to 50 °C", "100 °C to 200 °C"], "It is made for liquids and other objects."),
  r("Why does a clinical thermometer have a kink?", "To stop mercury from falling back on its own", ["To make mercury rise faster", "To measure very hot water", "To make it look nice"], "The kink holds the reading until it is noted."),
  r("Which thermometer is used in very cold places?", "Alcohol thermometer", ["Mercury thermometer", "Clinical thermometer", "Water thermometer"], "Mercury freezes at about −39 °C."),
  r("Which scale is the SI scale of temperature?", "Kelvin", ["Celsius", "Fahrenheit", "Centigrade"], "The SI unit of temperature is the kelvin."),
  r("The lowest possible temperature, absolute zero, is:", "0 K", ["0 °C", "0 °F", "100 K"], "0 K = −273 °C."),
  r("Another name for the Celsius scale is:", "centigrade", ["kelvin", "Fahrenheit", "metric"], "It has 100 parts between freezing and boiling."),
  r("How many equal parts lie between freezing and boiling on the Fahrenheit scale?", 180, [100, 212, 32], "212 − 32 = 180."),
  r("Which thermometer records the highest and lowest temperature of a day?", "Maximum-minimum thermometer", ["Clinical thermometer", "Laboratory thermometer", "Digital clock"], "It is used in weather reports."),
];
const facts3: Raw[] = [
  r("At which temperature are the Celsius and Fahrenheit readings the same?", "−40°", ["40°", "−32°", "0°"], "C = [9C|5] + 32 gives C = −40."),
  r("At what Celsius temperature is the Fahrenheit reading double the Celsius reading?", "160 °C", ["320 °C", "80 °C", "40 °C"], "2C = [9C|5] + 32, so [C|5] = 32 and C = 160."),
  r("At what temperature is the Fahrenheit reading 5 times the Celsius reading?", "10 °C", ["20 °C", "8 °C", "16 °C"], "5C = [9C|5] + 32 gives C = 10."),
  r("Which is the hottest?", "40 °C", ["310 K", "35 °C", "100 °F"], "310 K = 37 °C and 100 °F is about 37.8 °C."),
  r("Which is the colder of 20 °F and −5 °C?", "20 °F", ["−5 °C", "Both are equal", "They cannot be compared"], "20 °F is about −6.7 °C."),
  r("Which is the hottest?", "120 °F", ["320 K", "45 °C", "Body temperature"], "320 K = 47 °C and 120 °F is about 48.9 °C."),
];
const span = (from: number, step: number, k: number) => Array.from({ length: k }, (_x, i) => from + step * i);

export const SK_TEMP_SET = assemble([
  // easy
  [facts1, cToK([0, 27, 100, 37, 17, 57, 7, 77, 87, -73, 47, 67, 97, -23, -13]), kToC([273, 373, 300, 310, 290, 350, 283, 323, 263, 250, 303, 313, 333]),
    rise([[5, 7], [18, 6], [25, 9], [12, 15], [30, 8], [3, 4], [21, 11], [16, 7], [14, 5], [27, 3], [9, 13], [33, 4]]), fall([[20, 8], [35, 12], [15, 9], [28, 5], [40, 17], [9, 6], [24, 10], [32, 14], [18, 7], [42, 9], [11, 8], [26, 13]]),
    coldest([[12, 8, 25, 19], [30, 41, 27, 33], [6, 16, 2, 9], [45, 38, 51, 47]]), coldest([[22, 35, 29, 18], [7, 3, 11, 5], [64, 46, 40, 60], [13, 31, 23, 32]], true), cToF([0, 100, 10, 20, 30])],
  // medium
  [facts2, cToF([5, 15, 25, 35, 40, 45, 50, 60, 70, 80, 55, 90, 65, 75, 85, 95]), fToC([0, 10, 15, 20, 25, 30, 35, 40, 50, 60, 70, 80, 45, 55, 65, 75, 90]),
    average([[30, 32, 34, 28], [22, 26, 24], [15, 18, 21, 22, 19], [40, 38, 39, 43], [12, 9, 15], [27, 29, 31, 33], [34, 36, 33, 35, 37, 38, 32], [20, 30, 25, 29]]),
    rise([[-4, 10], [-8, 5], [-2, 9], [-12, 20], [-6, 6], [-15, 7], [-9, 4], [-3, 8]]), fall([[3, 8], [0, 6], [5, 12], [-2, 9], [7, 15], [-10, 4]]),
    coldest([[-5, 0, -9, 4], [-12, -2, -7, -1], [8, -8, 0, -3]]), range([[31, 35, 29, 38, 33, 30, 36], [14, 9, 18, 11, 16, 8, 13], [42, 39, 45, 41, 44, 38, 40]])],
  // hard
  [facts3, gap([[8, -3], [5, -12], [0, -9], [-2, -11], [15, -15], [24, -6], [-4, -20], [37, -40], [12, -7], [3, -18], [-5, -16]]),
    changeF([10, 5, 15, 20, 25, 35, 30, 40, 45]), changeC([5, 10, 15, 25, 30, 40, 35, 45]),
    average([[-6, -3, -8, 0, -3], [-4, -2, 0, 2, 4], [-10, -8, -12, -6], [5, -5, 3, -7, -1], [-1, -9, -5]]),
    range([[-6, -2, 4, 1, -9, 0, 3], [-15, -11, -18, -9, -13], [2, -4, 6, -1, 3]]),
    hourly([[-2, 3, 4], [-8, 2, 6], [4, 3, 5], [-5, 4, 3], [-12, 5, 4]]), mixK(span(27, 10, 6)), fever([38, 39, 40, 41, 36]),
    scale([[20, 220, 40], [10, 110, 60], [5, 95, 50], [20, 170, 80], [0, 80, 25], [30, 230, 75]]), cToF([-10, -20, -40, -5, -15], (c) => `A freezer is at ${c}. In °F this is:`)],
], fromNotes(SK_TEMP_EX, 55));
