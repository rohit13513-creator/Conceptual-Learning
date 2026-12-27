import { SceneBuilder, type Scene, type Pt } from "../../components/sceneKit";
import { mindMapScene } from "../paDiagrams2";

// Still figures and mind maps for the Sainik School / RMS maths notes. Angles are given in degrees measured
// anticlockwise from the right, and every figure is drawn to those angles.

const INK = "#0f172a", BLUE = "#2563eb", RED = "#dc2626", GREEN = "#15803d", ORANGE = "#ea580c", PURPLE = "#7c3aed", TEAL = "#0f766e", PINK = "#be185d", BROWN = "#a16207";
const at = (cx: number, cy: number, r: number, deg: number): Pt => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];

function ray(sb: SceneBuilder, cx: number, cy: number, r: number, deg: number) {
  const p = at(cx, cy, r, deg);
  sb.line(cx, cy, p[0], p[1], { stroke: INK, sw: 2.6 });
}
/** the arc of the angle from a to b, with its size written outside the arc */
function angle(sb: SceneBuilder, cx: number, cy: number, r: number, a: number, b: number, col: string, word: string, out = 26) {
  sb.poly(Array.from({ length: 25 }, (_x, i) => at(cx, cy, r, a + ((b - a) * i) / 24)), { stroke: col, sw: 2.6, close: false });
  const t = at(cx, cy, r + out, (a + b) / 2);
  sb.text(t[0], t[1] + 5, word, { size: 16, fill: col });
}

const clock = (): Scene => {
  const sb = new SceneBuilder(360, 360, "A clock face with Roman numerals");
  sb.circle(180, 180, 166, { fill: "#f8fafc", stroke: INK, sw: 4 });
  ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"].forEach((s, i) => {
    const p = at(180, 180, 132, 90 - 30 * i);
    sb.text(p[0], p[1] + 7, s, { size: 21, fill: INK });
  });
  const h = at(180, 180, 62, 150), m = at(180, 180, 92, 30);
  sb.line(180, 180, h[0], h[1], { stroke: INK, sw: 7 });
  sb.line(180, 180, m[0], m[1], { stroke: RED, sw: 4 });
  sb.circle(180, 180, 8, { fill: INK });
  return sb.build();
};

const angleParts = (): Scene => {
  const sb = new SceneBuilder(440, 260, "Angle AOB: two arms and a vertex");
  ray(sb, 90, 200, 270, 0); ray(sb, 90, 200, 210, 50);
  angle(sb, 90, 200, 52, 0, 50, ORANGE, "angle", 34);
  const a = at(90, 200, 270, 0), b = at(90, 200, 210, 50);
  sb.circle(90, 200, 5, { fill: RED });
  sb.text(72, 224, "O", { size: 18, fill: INK }); sb.text(a[0] + 18, a[1] + 6, "A", { size: 18, fill: INK }); sb.text(b[0] + 14, b[1] - 6, "B", { size: 18, fill: INK });
  sb.text(70, 188, "vertex", { size: 14, fill: RED, anchor: "end" });
  sb.text(250, 228, "arm OA", { size: 14, fill: BLUE });
  sb.text(122, 92, "arm OB", { size: 14, fill: BLUE, anchor: "end" });
  return sb.build();
};

const complementary = (): Scene => {
  const sb = new SceneBuilder(280, 240, "Complementary: 35° + 55° = 90°");
  ray(sb, 60, 190, 180, 0); ray(sb, 60, 190, 150, 90); ray(sb, 60, 190, 180, 35);
  angle(sb, 60, 190, 52, 0, 35, BLUE, "35°", 30);
  angle(sb, 60, 190, 40, 35, 90, RED, "55°", 30);
  return sb.build();
};
const linear = (): Scene => {
  const sb = new SceneBuilder(300, 200, "Linear pair: 115° + 65° = 180°");
  sb.line(20, 150, 280, 150, { stroke: INK, sw: 2.6 });
  ray(sb, 150, 150, 120, 65);
  angle(sb, 150, 150, 40, 0, 65, BLUE, "65°", 28);
  angle(sb, 150, 150, 30, 65, 180, RED, "115°", 30);
  return sb.build();
};
const vertical = (): Scene => {
  const sb = new SceneBuilder(280, 220, "Vertically opposite angles are equal");
  [35, 145, 215, 325].forEach((d) => ray(sb, 140, 110, 120, d));
  angle(sb, 140, 110, 36, 145, 215, BLUE, "x", 20);
  angle(sb, 140, 110, 36, -35, 35, BLUE, "x", 20);
  angle(sb, 140, 110, 28, 35, 145, RED, "y", 20);
  angle(sb, 140, 110, 28, 215, 325, RED, "y", 20);
  return sb.build();
};
const aroundPoint = (): Scene => {
  const sb = new SceneBuilder(280, 260, "Angles around a point add up to 360°");
  [0, 90, 210, 285].forEach((d) => ray(sb, 140, 130, 118, d));
  angle(sb, 140, 130, 30, 0, 90, BLUE, "90°", 26);
  angle(sb, 140, 130, 38, 90, 210, RED, "120°", 30);
  angle(sb, 140, 130, 30, 210, 285, GREEN, "75°", 30);
  angle(sb, 140, 130, 38, 285, 360, ORANGE, "75°", 28);
  return sb.build();
};

const TINTS: [string, string][] = [[BLUE, "#dbeafe"], [RED, "#fee2e2"], [GREEN, "#dcfce7"], [PURPLE, "#f3e8ff"], [ORANGE, "#ffedd5"], [TEAL, "#ccfbf1"], [BROWN, "#fef9c3"], [PINK, "#fce7f3"]];
const map = (title: string, centre: string, brs: [string, string[]][], rules: [string, string, string][]) => (): Scene =>
  mindMapScene(`Mind map: ${title}`, ["Sainik and RMS", "Maths", centre], brs.map(([t, leaves], i) => ({ n: String(i + 1), t, col: TINTS[i]![0], tint: TINTS[i]![1], leaves })),
    rules.map(([a, b, c], i) => [a, b, c, TINTS[[2, 4, 3][i]!]![0]]));

export const SK_DIAGRAMS: Record<string, () => Scene> = {
  sk_clock: clock, sk_angle: angleParts, sk_comp: complementary, sk_linear: linear, sk_vert: vertical, sk_point: aroundPoint,
  sk_map_roman: map("Roman Numerals", "Roman", [
    ["Seven symbols", ["I = 1, V = 5, X = 10", "L = 50, C = 100", "D = 500, M = 1000"]],
    ["Repeat", ["only I, X, C, M", "at most 3 times", "V, L, D never"]],
    ["Add", ["small after big", "VI = 6", "LX = 60"]],
    ["Subtract", ["IV, IX, XL", "XC, CD, CM", "only one at a time"]],
    ["Bar", ["multiplies by 1000", "V with bar = 5000", "largest without: 3999"]],
    ["Converting", ["expanded form", "ready reckoner", "join left to right"]],
    ["No symbol for", ["zero", "negative numbers", "fractions"]],
    ["Most symbols", ["88 needs 8", "888 needs 12", "3888 needs 15"]],
  ], [["Never write", "IC, IL, XM, IIX", "and VV"], ["Sums", "change, calculate", "change back"], ["Middle symbol", "XIV = 10 + 4", "MCM = 1900"]]),
  sk_map_temp: map("Temperature", "Temperature", [
    ["Heat and temperature", ["hot to cold", "touch is not reliable", "heat is energy"]],
    ["Thermometers", ["clinical: 35 to 42 °C", "lab: −10 to 110 °C", "digital: no mercury"]],
    ["Fixed points", ["ice 0 °C = 32 °F", "steam 100 °C = 212 °F", "body 37 °C = 98.6 °F"]],
    ["°C to °F", ["multiply by 9", "divide by 5", "add 32"]],
    ["°F to °C", ["subtract 32", "multiply by 5", "divide by 9"]],
    ["Kelvin", ["K = C + 273", "no degree sign", "0 K is absolute zero"]],
    ["Change", ["1 °C = 1.8 °F", "no 32 is added", "rise add, fall subtract"]],
    ["Average and range", ["sum ÷ number", "highest − lowest", "same unit first"]],
  ], [["Same reading", "−40 °C", "= −40 °F"], ["Clinical kink", "stops mercury", "falling back"], ["Very cold places", "use alcohol", "not mercury"]]),
  sk_map_units: map("Conversion of Units", "Units", [
    ["Metric ladder", ["kilo hecto deca", "base: m, g, L", "deci centi milli"]],
    ["Golden rule", ["big to small: multiply", "small to big: divide", "10 for each step"]],
    ["Length and mass", ["1 km = 1000 m", "1 kg = 1000 g", "1 tonne = 1000 kg"]],
    ["Capacity", ["1 L = 1000 mL", "1 mL = 1 cm³", "1 m³ = 1000 L"]],
    ["Area", ["1 cm² = 100 mm²", "1 m² = 10,000 cm²", "1 hectare = 10,000 m²"]],
    ["Time", ["60 s = 1 min", "60 min = 1 h", "carry at 60"]],
    ["Counting", ["dozen = 12", "score = 20", "gross = 144"]],
    ["Speed", ["km/h × 5/18 = m/s", "m/s × 18/5 = km/h", "72 km/h = 20 m/s"]],
  ], [["Leap year", "divisible by 4", "century: by 400"], ["24-hour clock", "p.m.: add 12", "midnight 00:00"], ["Compare", "same unit first", "then order"]]),
  sk_map_angles: map("Types of Angles", "Angles", [
    ["Parts", ["two arms", "one vertex", "middle letter = vertex"]],
    ["Small kinds", ["zero 0°", "acute below 90°", "right 90°"]],
    ["Big kinds", ["obtuse 90° to 180°", "straight 180°", "reflex above 180°"]],
    ["Turns", ["¼ turn = 90°", "½ turn = 180°", "full turn = 360°"]],
    ["Pairs", ["complement: 90°", "supplement: 180°", "opposite: equal"]],
    ["Shapes", ["triangle 180°", "quadrilateral 360°", "polygon (n − 2) × 180°"]],
    ["Clock", ["minute hand 6°", "hour hand ½°", "| 30H − 5.5M |"]],
    ["Mirror time", ["adds to 12:00", "3:20 shows 8:40", "use 11:60"]],
  ], [["Linear pair", "on a straight line", "sum 180°"], ["Reflex", "360° minus", "the angle"], ["Around a point", "all angles", "add to 360°"]]),
  sk_map_primes: map("Prime and Composite Numbers", "Primes", [
    ["Factors", ["divide exactly", "limited in number", "1 divides all"]],
    ["Multiples", ["× 1, 2, 3, …", "unlimited", "smallest is itself"]],
    ["Prime", ["exactly 2 factors", "2 is the only even one", "25 up to 100"]],
    ["Composite", ["more than 2 factors", "smallest is 4", "1 is neither"]],
    ["Special pairs", ["twin: differ by 2", "co-prime: HCF 1", "(3, 5, 7) triplet"]],
    ["Divisibility", ["3 and 9: digit sum", "4: last two digits", "11: alternate sums"]],
    ["Factorisation", ["smallest prime first", "only one answer", "72 = 2³ × 3²"]],
    ["Count factors", ["add 1 to each power", "multiply", "72 has 12"]],
  ], [["Prime test", "try primes till", "square is bigger"], ["HCF × LCM", "= product of", "the two numbers"], ["End zeros", "count the", "number of 5s"]]),
};
