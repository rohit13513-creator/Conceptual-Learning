import { assemble, fromNotes, num, r, type Raw } from "./gen";
import { SK_ANGLES_EX } from "./anglesEx";

const d = (v: number) => `${num(v)}°`;
const kind = (v: number) => (v === 0 ? "Zero angle" : v < 90 ? "Acute angle" : v === 90 ? "Right angle" : v < 180 ? "Obtuse angle" : v === 180 ? "Straight angle" : v < 360 ? "Reflex angle" : "Complete angle");
const KINDS = ["Acute angle", "Obtuse angle", "Reflex angle", "Right angle", "Straight angle"];
const name = (vs: number[]): Raw[] => vs.map((v) => r(`An angle of ${d(v)} is called:`, kind(v), KINDS.filter((k) => k !== kind(v)).sort((a, b) => ((a.length * v) % 7) - ((b.length * v) % 7)), `${d(v)} is ${v > 0 && v < 90 ? "less than 90°" : v > 90 && v < 180 ? "between 90° and 180°" : v > 180 && v < 360 ? "between 180° and 360°" : "exactly " + d(v)}, so it is a ${kind(v).toLowerCase()}.`));
const comp = (vs: number[]): Raw[] => vs.map((v) => r(`The complement of ${d(v)} is:`, d(90 - v), [d(180 - v), d(90 + v), d(100 - v), d(360 - v), d(80 - v)], `Complement = 90° − ${d(v)} = ${d(90 - v)}.`));
const supp = (vs: number[]): Raw[] => vs.map((v) => r(`The supplement of ${d(v)} is:`, d(180 - v), [d(Math.abs(90 - v)), d(360 - v), d(170 - v), d(180 + v), d(190 - v)], `Supplement = 180° − ${d(v)} = ${d(180 - v)}.`));
const reflex = (vs: number[]): Raw[] => vs.map((v) => r(`The reflex angle of ${d(v)} is:`, d(360 - v), [d(180 - v), d(180 + v), d(350 - v), d(370 - v)], `Reflex angle = 360° − ${d(v)} = ${d(360 - v)}.`));
const linear = (vs: number[]): Raw[] => vs.map((v) => r(`Two angles form a linear pair. One of them is ${d(v)}. The other is:`, d(180 - v), [d(v), d(Math.abs(90 - v)), d(360 - v), d(190 - v)], `A linear pair adds up to 180°: 180° − ${d(v)} = ${d(180 - v)}.`));
const opposite = (vs: number[]): Raw[] => vs.map((v) => r(`Two lines cross. One angle is ${d(v)}. The angle vertically opposite to it is:`, d(v), [d(180 - v), d(Math.abs(90 - v)), d(360 - v), d(2 * v)], "Vertically opposite angles are equal."));
const point = (list: number[][]): Raw[] => list.map((s) => { const x = 360 - s.reduce((a, b) => a + b, 0); return r(`Angles around a point are ${s.map(d).join(", ")} and x. Find x.`, d(x), [d(x + 10), d(x - 10), d(Math.abs(180 - s[0]! - s[1]!) || 40), d(x + 20)], `All of them add to 360°: x = 360° − ${d(360 - x)} = ${d(x)}.`); });
const tri = (list: [number, number][]): Raw[] => list.map(([a, b]) => r(`Two angles of a triangle are ${d(a)} and ${d(b)}. The third angle is:`, d(180 - a - b), [d(360 - a - b), d(180 - a), d(190 - a - b), d(170 - a - b), d(a + b)], `180° − ${d(a)} − ${d(b)} = ${d(180 - a - b)}.`));
const quad = (list: [number, number, number][]): Raw[] => list.map(([a, b, c]) => r(`Three angles of a quadrilateral are ${d(a)}, ${d(b)} and ${d(c)}. The fourth is:`, d(360 - a - b - c), [d(Math.abs(360 - a - b - c - 180) || 45), d(370 - a - b - c), d(350 - a - b - c), d(380 - a - b - c)], `360° − (${d(a)} + ${d(b)} + ${d(c)}) = ${d(360 - a - b - c)}.`));
const ratio = (list: [number, number, number][]): Raw[] => list.map(([a, b, total]) => { const one = total / (a + b); const what = total === 90 ? "complementary" : "supplementary"; const say = (x: number, y: number) => `${d(x)} and ${d(y)}`; return r(`Two ${what} angles are in the ratio ${a} : ${b}. They are:`, say(a * one, b * one), [say(a * one + 6, b * one - 6), say(a * one - 6, b * one + 6), say(a * 10, b * 10), say(a * one + 10, b * one - 10)], `Total parts = ${a + b}; one part = [${total}°|${a + b}] = ${d(one)}. So ${say(a * one, b * one)}.`); });
const clockGap = (hs: number[]): Raw[] => hs.map((h) => { const raw = 30 * h, v = raw > 180 ? 360 - raw : raw; return r(`The smaller angle between the hands of a clock at ${h}:00 is:`, d(v), [d(h * 6), d(v + 30), d(Math.abs(v - 30)), d(360 - v), d(v + 15)], `There are ${v / 30} hour gaps: ${v / 30} × 30° = ${d(v)}.`); });
const clockAt = (list: [number, number][]): Raw[] => list.map(([h, m]) => { const raw = Math.abs(30 * h - 5.5 * m), v = raw > 180 ? 360 - raw : raw; return r(`The smaller angle between the hands at ${h}:${String(m).padStart(2, "0")} is:`, d(v), [d(Math.abs(30 * h - 6 * m) % 360), d(v + 15), d(Math.abs(v - 15)), d(v + 7.5), d(360 - v)], `| 30 × ${h} − 5.5 × ${m} | = ${d(raw)}${raw > 180 ? `, and 360° − ${d(raw)} = ${d(v)}` : ""}.`); });
const minute = (ms: number[]): Raw[] => ms.map((m) => r(`Through what angle does the minute hand turn in ${m} minutes?`, d(6 * m), [d(m), d(30 * m), d(6 * m + 30), d(m / 2)], `The minute hand turns 6° per minute: ${m} × 6° = ${d(6 * m)}.`));
const hourHand = (hs: number[]): Raw[] => hs.map((h) => r(`Through what angle does the hour hand turn in ${h} hours?`, d(30 * h), [d(6 * h), d(360 * h), d(30 * h + 30), d(15 * h)], `The hour hand turns 30° per hour: ${h} × 30° = ${d(30 * h)}.`));
const DIRS = ["North", "East", "South", "West"];
const turn = (list: [number, number, boolean][]): Raw[] => list.map(([from, q, cw]) => { const to = DIRS[(((from + (cw ? q : -q)) % 4) + 4) % 4]!; return r(`Ravi faces ${DIRS[from]} and turns ${q * 90}° ${cw ? "clockwise" : "anticlockwise"}. Which way does Ravi face now?`, to, DIRS.filter((x) => x !== to), `${q} quarter turn${q > 1 ? "s" : ""} ${cw ? "clockwise" : "anticlockwise"} from ${DIRS[from]} gives ${to}.`); });
const rightAngles = (ns: number[]): Raw[] => ns.map((n) => r(`How many degrees are there in ${n} right angles?`, d(90 * n), [d(180 * n), d(45 * n), d(90 * n + 90), d(100 * n)], `${n} × 90° = ${d(90 * n)}.`));
const solve = (list: [string, number, string][]): Raw[] => list.map(([q, v, e]) => r(q, d(v), [d(v + 10), d(v - 10), d(180 - v), d(Math.abs(90 - v) || 30), d(v + 20)], e));
const times = (ks: number[]): Raw[] => ks.map((k) => { const x = (180 * k) / (k + 1); return r(`An angle is ${k} times its supplement. The angle is:`, d(x), [d(180 - x), d((90 * k) / (k + 1)), d(x + 9), d(x - 15)], `x = ${k} × (180° − x), so ${k + 1}x = ${180 * k}° and x = ${d(x)}.`); });
const more = (ds: number[], total: number): Raw[] => ds.map((k) => { const x = (total + k) / 2; return r(`Two ${total === 90 ? "complementary" : "supplementary"} angles differ by ${d(k)}. The larger angle is:`, d(x), [d(total - x), d(total - k), d(x + k / 2), d(x - 5)], `Larger = [${total}° + ${k}°|2] = ${d(x)}.`); });
const poly = (ns: number[]): Raw[] => ns.map((n) => r(`The sum of the angles of a polygon with ${n} sides is:`, d((n - 2) * 180), [d(n * 180), d((n - 1) * 180), d(360), d((n - 3) * 180), d(n * 90)], `(${n} − 2) × 180° = ${d((n - 2) * 180)}.`));
const regular = (ns: number[]): Raw[] => ns.map((n) => { const v = ((n - 2) * 180) / n; return r(`Each angle of a regular polygon with ${n} sides is:`, d(v), [d(360 / n), d((n - 2) * 180), d(v + 15), d(v - 12)], `[(${n} − 2) × 180°|${n}] = ${d(v)}.`); });
const sides = (ns: number[]): Raw[] => ns.map((n) => r(`Each exterior angle of a regular polygon is ${d(360 / n)}. The number of sides is:`, n, [n + 1, n - 1, n + 2, n * 2], `Exterior angles add to 360°: [360°|${num(360 / n)}°] = ${n}.`));
const rays = (ns: number[]): Raw[] => ns.map((n) => { const v = (n * (n - 1)) / 2; return r(`${n} rays start from one point on one side of a line. How many angles do the pairs of rays form?`, v, [n, n - 1, v + n, v - 1], `[${n} × ${n - 1}|2] = ${v}.`); });
const mirror = (list: [number, number][]): Raw[] => list.map(([h, m]) => { const t = 720 - (h * 60 + m), say = (x: number) => `${Math.floor(x / 60) % 12 || 12}:${String(x % 60).padStart(2, "0")}`; return r(`A clock seen in a mirror shows ${say(h * 60 + m)}. The real time is:`, say(t), [say(t + 60), say(t - 60), say(t + 30), say(h * 60 + m)], `12:00 − ${say(h * 60 + m)} = ${say(t)}.`); });

const facts1: Raw[] = [
  r("The common point of the two arms of an angle is called the:", "vertex", ["arm", "ray", "degree"], "The two rays start from the vertex."),
  r("The unit used to measure angles is the:", "degree", ["metre", "gram", "litre"], "One complete turn = 360°."),
  r("The instrument used to measure an angle is the:", "protractor", ["compass box", "divider", "thermometer"], "A protractor measures and draws angles."),
  r("In ∠AOB the vertex is:", "O", ["A", "B", "AB"], "The middle letter is always the vertex."),
  r("How many degrees are there in one complete turn?", "360°", ["180°", "90°", "100°"], "A full turn is 360°."),
  r("The corner of a page is:", "a right angle", ["an acute angle", "an obtuse angle", "a reflex angle"], "It is exactly 90°."),
  r("If the arms of an angle are made longer, the angle:", "stays the same", ["becomes bigger", "becomes smaller", "becomes a right angle"], "The size depends only on the turning."),
];
const facts2: Raw[] = [
  r("Vertically opposite angles are always:", "equal", ["complementary", "supplementary", "reflex"], "They are formed when two lines cross."),
  r("Two complementary angles add up to:", "90°", ["180°", "360°", "45°"], "Complementary: corner, 90°."),
  r("Two supplementary angles add up to:", "180°", ["90°", "360°", "270°"], "Supplementary: straight line, 180°."),
  r("Which angle cannot have a complement?", "120°", ["20°", "45°", "89°"], "Only angles less than 90° have a complement."),
  r("A triangle can have at most how many obtuse angles?", 1, [0, 2, 3], "Two obtuse angles would be more than 180°."),
  r("Each angle of a rectangle is:", "90°", ["60°", "180°", "120°"], "All four are right angles."),
  r("A triangle with one angle of 90° is:", "right-angled", ["acute-angled", "obtuse-angled", "equilateral"], "It has one right angle."),
];
const facts3: Raw[] = [
  r("How many times are the hands of a clock at right angles in 24 hours?", 44, [24, 48, 22], "Twice in most hours, 44 times in all."),
  r("How many times do the hands of a clock overlap in 24 hours?", 22, [24, 12, 44], "11 times in every 12 hours."),
  r("The bisectors of the two angles of a linear pair meet at:", "90°", ["180°", "45°", "60°"], "Half of 180° is 90°."),
  r("How many degrees does the minute hand gain on the hour hand every minute?", "5.5°", ["6°", "0.5°", "30°"], "6° − ½° = 5.5°."),
  r("An angle is equal to its complement. The angle is:", "45°", ["30°", "60°", "90°"], "x = 90° − x."),
  r("An angle is equal to its supplement. The angle is:", "90°", ["45°", "180°", "60°"], "x = 180° − x."),
];

export const SK_ANGLES_SET = assemble([
  // easy
  [facts1, name([35, 90, 120, 180, 210, 75, 145, 300, 15, 95, 270, 60, 45, 105, 225, 5]), rightAngles([2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), comp([30, 45, 60, 20, 75, 10, 50, 84, 25, 72, 5]), supp([60, 90, 110, 45, 125, 30, 150, 75, 20, 135, 165]),
    turn([[0, 1, true], [0, 2, true], [1, 1, true], [2, 1, true], [3, 1, true], [0, 1, false], [1, 2, true], [2, 1, false]]), clockGap([1, 3, 4, 6, 2])],
  // medium
  [facts2, reflex([75, 40, 120, 90, 165, 25, 110, 63, 15, 135]), linear([65, 108, 47, 139, 92, 56, 73, 121]), opposite([54, 117, 38, 143, 72, 29, 98]),
    tri([[50, 60], [90, 35], [45, 75], [100, 30], [62, 58], [27, 84], [70, 70]]), quad([[90, 90, 75], [80, 100, 70], [120, 60, 110], [95, 85, 105], [72, 108, 90]]),
    point([[90, 120, 75], [100, 80, 130], [150, 60, 90], [45, 135, 110]]), clockGap([5, 7, 8, 9, 10, 11]), minute([10, 15, 25, 35, 40, 50]), hourHand([2, 3, 5, 7]),
    turn([[0, 3, true], [3, 2, false], [1, 3, false], [2, 3, true], [3, 3, true]])],
  // hard
  [facts3, ratio([[2, 3, 90], [4, 5, 180], [1, 5, 90], [7, 11, 180], [3, 6, 90], [5, 7, 180]]), times([2, 3, 4, 5, 8]), more([10, 20, 40], 90), more([30, 50, 80], 180),
    solve([["An angle is 30° more than its complement. The angle is:", 60, "x = (90° − x) + 30°, so 2x = 120°."], ["An angle is 40° less than its supplement. The angle is:", 70, "x = (180° − x) − 40°, so 2x = 140°."], ["An angle is half of its complement. The angle is:", 30, "x = [90° − x|2], so 3x = 90°."], ["The supplement of an angle is three times its complement. The angle is:", 45, "180° − x = 3 × (90° − x), so 2x = 90°."], ["The reflex angle of x is 5 times x. Find x.", 60, "360° − x = 5x, so x = 60°."]]),
    clockAt([[2, 30], [9, 15], [3, 20], [7, 40], [4, 10], [11, 20], [5, 24], [8, 30], [1, 20], [10, 10]]), poly([5, 6, 8, 10, 12, 7, 9]), regular([5, 6, 8, 9, 10, 12]), sides([5, 6, 8, 9, 10, 12]),
    rays([4, 5, 6, 7, 8]), mirror([[4, 35], [3, 20], [8, 10], [1, 45], [10, 50], [6, 15]])],
], fromNotes(SK_ANGLES_EX, 58));
