import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY, YELLOW, BROWN, LBROWN } from "./harmKit";
import { chip } from "./dmDiagrams";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class IX Maths "The World of Numbers" (Ganita Manjari, Part I, Chapter 3).
// Powers are written ^{..} and fractions with the stacked mark. Names and captions sit below a picture, never over it.

/** a number line from value v0 at x0 to v1 at x1 with a tick and a label at every whole number */
function line(sb: SceneBuilder, x0: number, x1: number, y: number, v0: number, v1: number, o: { step?: number; label?: (v: number) => string; arrows?: boolean } = {}) {
  const sc = (v: number) => x0 + ((v - v0) / (v1 - v0)) * (x1 - x0);
  sb.arrow(x0 - 16, y, x1 + 16, y, { stroke: INK, sw: 2 });
  sb.arrow(x1 + 16, y, x0 - 16, y, { stroke: INK, sw: 2 });
  const step = o.step ?? 1;
  for (let v = v0; v <= v1 + 1e-9; v += step) {
    sb.line(sc(v), y - 5, sc(v), y + 5, { stroke: INK, sw: 1.6 });
    sb.text(sc(v), y + 22, o.label ? o.label(v) : String(v), { size: 12.5, fill: INK, bold: false });
  }
  return sc;
}
const dot = (sb: SceneBuilder, x: number, y: number, col: string, r = 5.5) => sb.circle(x, y, r, { fill: col, stroke: INK, sw: 1.2 });

// ───────────── pebbles and cows ─────────────
function pebbles(): Scene {
  const sb = new SceneBuilder(520, 214, "One pebble for each cow: the herder knows if the herd is complete");
  sb.text(260, 20, "MORNING: 5 cows go out, 5 pebbles go into the pot", { size: 13, fill: BLUE });
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 60;
    sb.ellipse(x, 62, 20, 13, { fill: LORANGE, stroke: ORANGE });
    sb.text(x, 66, "cow", { size: 11, fill: BROWN, bold: false });
    sb.arrow(x, 78, x, 108, { stroke: GREY });
    dot(sb, x, 118, GREY, 7);
  }
  sb.rect(370, 40, 120, 100, { rx: 14, fill: LBROWN, stroke: BROWN, sw: 2.5 });
  sb.text(430, 164, "clay pot", { size: 12, fill: BROWN });
  sb.text(430, 96, "5 pebbles", { size: 14, fill: INK });
  sb.text(260, 196, "EVENING: 4 cows return, 4 pebbles come out, 1 pebble is left, so 1 cow is missing", { size: 12, fill: RED });
  return sb.build();
}

// ───────────── Ishango bone ─────────────
function bone(): Scene {
  const sb = new SceneBuilder(520, 236, "The Ishango bone: one column has the groups 11, 13, 17 and 19");
  sb.rect(14, 14, 492, 148, { rx: 40, fill: LBROWN, stroke: BROWN, sw: 3 });
  const cols = [[3, 6, 4, 8, 10, 5, 5, 7], [11, 13, 17, 19], [21, 19, 11, 9]];
  cols.forEach((c, r) => {
    let x = 44;
    const y = 44 + r * 46;
    c.forEach((n) => {
      for (let i = 0; i < n; i++) sb.line(x + i * 4.4, y, x + i * 4.4, y + 24, { stroke: BROWN, sw: 1.8 });
      x += n * 4.4 + 12;
    });
  });
  sb.rect(40, 86, 440, 40, { fill: "none", stroke: GREEN, sw: 2.2, dash: "6 4", rx: 6 });
  sb.text(260, 188, "Middle column: groups of 11, 13, 17 and 19 notches", { size: 13, fill: GREEN });
  sb.text(260, 208, "These are the prime numbers between 10 and 20", { size: 12.5, fill: GREY, bold: false });
  sb.text(260, 227, "Next primes: 23, 29, 31", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── zero ─────────────
function zero(): Scene {
  const sb = new SceneBuilder(520, 214, "Zero as a placeholder and as a number");
  sb.text(130, 22, "PLACEHOLDER", { size: 13, fill: ORANGE });
  ["3", "0", "5"].forEach((t, i) => { sb.rect(50 + i * 40, 36, 36, 44, { fill: i === 1 ? LORANGE : LBLUE, stroke: i === 1 ? ORANGE : BLUE, sw: 2 }); sb.text(68 + i * 40, 67, t, { size: 24, fill: INK }); });
  ["3", " ", "5"].forEach((t, i) => { sb.rect(50 + i * 40, 100, 36, 44, { fill: i === 1 ? "#ffffff" : LBLUE, stroke: i === 1 ? GREY : BLUE, sw: 2, dash: i === 1 ? "4 3" : undefined }); sb.text(68 + i * 40, 131, t, { size: 24, fill: INK }); });
  sb.text(130, 164, "305 and 35 differ only by the empty place", { size: 12, fill: GREY, bold: false });
  sb.text(390, 22, "A NUMBER (Brahmagupta, 628 CE)", { size: 13, fill: GREEN });
  [["a + 0 = a", GREEN, LGREEN], ["a − 0 = a", BLUE, LBLUE], ["a × 0 = 0", PURPLE, LPURPLE], ["a − a = 0", ORANGE, LORANGE]].forEach(([t, c, d], i) => chip(sb, 300, 36 + i * 38, 180, 30, t as string, c as string, d as string, 15));
  sb.text(260, 204, "The Bakhshali Manuscript wrote zero as a bold dot (bindu)", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── integers ─────────────
function integers(): Scene {
  const sb = new SceneBuilder(520, 158, "Integers on the number line: debts to the left, fortunes to the right");
  const sc = line(sb, 50, 470, 70, -5, 5, { label: (v) => (v < 0 ? `−${-v}` : String(v)) });
  for (let v = -5; v <= 5; v++) dot(sb, sc(v), 70, v < 0 ? RED : v > 0 ? GREEN : ORANGE, 5);
  sb.text(sc(-2.5), 28, "Ṛṇa (debts)", { size: 13, fill: RED });
  sb.text(sc(2.5), 28, "Dhana (fortunes)", { size: 13, fill: GREEN });
  sb.text(sc(0), 50, "Śūnya", { size: 12.5, fill: ORANGE });
  sb.text(260, 124, "(−3) × 4 = −12    (−3) × (−4) = 12", { size: 14, fill: INK });
  sb.text(260, 146, "A debt taken away makes a person richer", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── Brahmagupta's laws ─────────────
function laws(): Scene {
  const rows: [string, string, string, string][] = [
    ["Equal", "⟦a¦b⟧ = ⟦c¦d⟧ when ad = bc", BLUE, LBLUE],
    ["Add and subtract", "⟦a¦b⟧ ± ⟦c¦b⟧ = ⟦a ± c¦b⟧", GREEN, LGREEN],
    ["Multiply", "⟦a¦b⟧ × ⟦c¦d⟧ = ⟦ac¦bd⟧", ORANGE, LORANGE],
    ["Divide", "⟦a¦b⟧ ÷ ⟦c¦d⟧ = ⟦ad¦bc⟧", PURPLE, LPURPLE],
    ["Distribute", "p(q + r) = pq + pr", TEAL, LTEAL],
  ];
  const sb = new SceneBuilder(520, 14 + rows.length * 50, "Brahmagupta's laws for rational numbers");
  rows.forEach(([a, b, c, d], i) => {
    const y = 8 + i * 50;
    chip(sb, 8, y, 150, 40, a, c, d, 14);
    sb.text(176, y + 27, b, { size: 15, fill: INK, anchor: "start", bold: false });
  });
  return sb.build();
}

// ───────────── marking rational numbers ─────────────
function rationals(): Scene {
  const sb = new SceneBuilder(520, 200, "Some rational numbers on the number line");
  const sc = line(sb, 40, 480, 80, -2, 3, { label: (v) => (v < 0 ? `−${-v}` : String(v)) });
  // quarters between 0 and 1
  for (let k = 1; k < 4; k++) sb.line(sc(k / 4), 74, sc(k / 4), 86, { stroke: GREY, sw: 1.2 });
  const pts: [number, string, string, number][] = [[-0.75, "−⟦3¦4⟧", RED, 40], [0.5, "⟦1¦2⟧", BLUE, 40], [0.75, "⟦3¦4⟧", GREEN, 40], [2.25, "⟦9¦4⟧", PURPLE, 40]];
  pts.forEach(([v, t, c, dy], i) => { dot(sb, sc(v), 80, c, 6); sb.line(sc(v), 74, sc(v), 56, { stroke: c, sw: 1.4 }); sb.text(sc(v) + (i === 1 ? -22 : i === 2 ? 22 : 0), 44, t, { size: 14, fill: c }); void dy; });
  sb.text(260, 130, "To mark ⟦3¦4⟧: divide 0 to 1 into 4 equal parts, move 3 parts right", { size: 12.5, fill: INK, bold: false });
  sb.text(260, 152, "To mark −⟦3¦4⟧: the same parts, moved 3 parts left of 0", { size: 12.5, fill: INK, bold: false });
  sb.text(260, 174, "⟦9¦4⟧ = 2 ⟦1¦4⟧ lies between 2 and 3", { size: 12.5, fill: INK, bold: false });
  return sb.build();
}

// ───────────── absolute value ─────────────
function abs(): Scene {
  const sb = new SceneBuilder(520, 172, "The distance between a and b is |a − b|");
  const sc = line(sb, 40, 480, 64, -5, 4, { label: (v) => (v < 0 ? `−${-v}` : String(v)) });
  dot(sb, sc(-4), 64, RED, 6); dot(sb, sc(3), 64, GREEN, 6);
  sb.text(sc(-4), 40, "a", { size: 15, fill: RED }); sb.text(sc(3), 40, "b", { size: 15, fill: GREEN });
  sb.line(sc(-4), 110, sc(3), 110, { stroke: BLUE, sw: 2.4 });
  sb.line(sc(-4), 104, sc(-4), 116, { stroke: BLUE, sw: 2 }); sb.line(sc(3), 104, sc(3), 116, { stroke: BLUE, sw: 2 });
  sb.text((sc(-4) + sc(3)) / 2, 134, "|a − b| = |3 − (−4)| = 7", { size: 14, fill: BLUE });
  sb.text(260, 158, "|x| is the distance of x from 0, so it is never negative", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── density ─────────────
function dense(): Scene {
  const sb = new SceneBuilder(520, 190, "The average of two rational numbers lies between them");
  const sc = line(sb, 50, 470, 70, 1, 2, { step: 0.25, label: (v) => (v === 1 ? "1" : v === 2 ? "2" : v === 1.25 ? "⟦5¦4⟧" : v === 1.5 ? "⟦3¦2⟧" : "⟦7¦4⟧") });
  dot(sb, sc(1), 70, RED, 6); dot(sb, sc(2), 70, RED, 6); dot(sb, sc(1.5), 70, GREEN, 6); dot(sb, sc(1.25), 70, BLUE, 6); dot(sb, sc(1.75), 70, BLUE, 6);
  sb.text(260, 22, "Between 1 and 2: the average is ⟦1 + 2¦2⟧ = ⟦3¦2⟧", { size: 13, fill: GREEN });
  sb.text(260, 118, "Between 1 and ⟦3¦2⟧: ⟦5¦4⟧.   Between ⟦3¦2⟧ and 2: ⟦7¦4⟧.", { size: 13, fill: BLUE });
  sb.text(260, 146, "Keep averaging: there is no end, so there are infinitely many", { size: 12.5, fill: INK, bold: false });
  sb.text(260, 170, "rational numbers between any two rational numbers", { size: 12.5, fill: INK, bold: false });
  return sb.build();
}

// ───────────── the diagonal of the unit square ─────────────
function diag(): Scene {
  const sb = new SceneBuilder(520, 214, "The diagonal of a square of side 1 is √2");
  const x0 = 150, y0 = 24, s = 130;
  sb.rect(x0, y0, s, s, { fill: LBLUE, stroke: BLUE, sw: 2.5 });
  sb.line(x0, y0 + s, x0 + s, y0, { stroke: RED, sw: 3 });
  sb.text(x0 + s / 2, y0 + s + 22, "1", { size: 15, fill: BLUE }); sb.text(x0 - 14, y0 + s / 2 + 5, "1", { size: 15, fill: BLUE });
  sb.text(x0 + s + 40, y0 + 40, "d = √2", { size: 16, fill: RED });
  sb.text(380, 100, "d^{2} = 1^{2} + 1^{2} = 2", { size: 14, fill: INK });
  sb.text(380, 124, "d is not a fraction", { size: 13, fill: GREY, bold: false });
  sb.text(260, 200, "Baudhāyana met such lengths about 800 BCE", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── √2 on the number line ─────────────
function sqrt2(): Scene {
  const sb = new SceneBuilder(520, 214, "Marking √2 on the number line with a compass");
  const sc = line(sb, 60, 440, 150, -1, 3, { label: (v) => (v < 0 ? `−${-v}` : String(v)) });
  const O = sc(0), A = sc(1), P = sc(Math.SQRT2);
  sb.line(A, 150, A, 150 - (A - O), { stroke: BLUE, sw: 2.4 });
  sb.line(O, 150, A, 150 - (A - O), { stroke: RED, sw: 2.8 });
  // arc from B to P centred at O, radius √2 units
  const R = P - O, bx = A, by = 150 - (A - O);
  const a0 = Math.atan2(150 - by, bx - O);
  const pts: Pt[] = [];
  for (let i = 0; i <= 3; i++) { const a = a0 * (1 - i / 3); pts.push([O + R * Math.cos(a), 150 - R * Math.sin(a)]); }
  sb.curve(pts[0], [(pts[1][0] + pts[2][0]) / 2, (pts[1][1] + pts[2][1]) / 2 - 1], pts[3], { stroke: GREEN, sw: 2.2, dash: "5 4" });
  dot(sb, P, 150, GREEN, 6); dot(sb, O, 150, INK, 4); dot(sb, A, 150, BLUE, 4);
  sb.text(O - 12, 140, "O", { size: 13, fill: INK }); sb.text(A + 12, 174 - 6 + 18, "A", { size: 13, fill: BLUE });
  sb.text(A + 14, 150 - (A - O) - 4, "B", { size: 13, fill: BLUE });
  sb.text(P + 4, 134, "P", { size: 13, fill: GREEN });
  sb.text(260, 16, "OA = AB = 1, so OB = √2; the arc with centre O and radius OB cuts the line at P", { size: 12, fill: INK, bold: false });
  sb.text(260, 206, "P stands for √2", { size: 13, fill: GREEN });
  return sb.build();
}

// ───────────── square root spiral ─────────────
function spiral(): Scene {
  const sb = new SceneBuilder(520, 350, "The square root spiral: legs of 1, hypotenuses √2, √3, 2, √5, ...");
  const S = 44, ox = 240, oy = 160;
  let p: Pt = [1, 0];
  const pts: Pt[] = [[0, 0], p];
  for (let k = 1; k <= 10; k++) {
    const r = Math.hypot(p[0], p[1]);
    const nx = -p[1] / r, ny = p[0] / r; // unit vector perpendicular, anticlockwise
    p = [p[0] + nx, p[1] + ny];
    pts.push(p);
  }
  const X = (q: Pt) => ox + q[0] * S, Y = (q: Pt) => oy - q[1] * S;
  for (let i = 1; i < pts.length; i++) {
    sb.line(X([0, 0]), Y([0, 0]), X(pts[i]), Y(pts[i]), { stroke: i % 2 ? BLUE : PURPLE, sw: 1.8 });
    if (i > 1) sb.line(X(pts[i - 1]), Y(pts[i - 1]), X(pts[i]), Y(pts[i]), { stroke: ORANGE, sw: 1.8 });
  }
  // labels sit outside the spiral, beyond each end point
  const nm = (k: number) => (Math.sqrt(k) % 1 === 0 ? String(Math.sqrt(k)) : "√" + k);
  for (let i = 1; i < pts.length; i++) {
    const q = pts[i], r = Math.hypot(q[0], q[1]);
    sb.text(X(q) + (q[0] / r) * 20, Y(q) - (q[1] / r) * 14 + 4, nm(i), { size: 11.5, fill: INK, bold: false });
  }
  sb.text(260, 340, "Each new triangle has legs: the last hypotenuse and 1", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── pi and Madhava ─────────────
function pi(): Scene {
  const sb = new SceneBuilder(520, 226, "π is the circumference divided by the diameter; Mādhava's series comes closer and closer");
  sb.circle(84, 76, 52, { fill: LBLUE, stroke: BLUE, sw: 2.5 });
  sb.line(32, 76, 136, 76, { stroke: RED, sw: 2.4 });
  sb.text(84, 100, "d", { size: 14, fill: RED });
  sb.text(84, 156, "circumference C", { size: 12.5, fill: BLUE });
  sb.text(84, 176, "π = ⟦C¦d⟧ = 3.14159...", { size: 13, fill: INK });
  sb.text(330, 22, "Mādhava: π = 4 × (1 − ⟦1¦3⟧ + ⟦1¦5⟧ − ⟦1¦7⟧ + ...)", { size: 12.5, fill: PURPLE });
  const rows: [string, string][] = [["1 term", "4"], ["2 terms", "2.667"], ["3 terms", "3.467"], ["4 terms", "2.895"], ["5 terms", "3.340"], ["many terms", "3.14159..."]];
  rows.forEach(([a, b], i) => { const y = 38 + i * 26; chip(sb, 214, y, 112, 22, a, GREY, LGREY, 12); sb.text(340, y + 16, b, { size: 14, fill: i === 5 ? GREEN : INK, anchor: "start" }); });
  sb.text(260, 214, "Āryabhaṭa (499 CE) gave 3.1416 as an approximation (āsanna)", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the number family ─────────────
function family(): Scene {
  const sb = new SceneBuilder(520, 252, "The number family: N inside Z inside Q inside R, with the irrational numbers beside Q");
  sb.rect(10, 10, 500, 200, { rx: 14, fill: LYELLOW, stroke: YELLOW, sw: 2.5 });
  sb.text(470, 34, "ℝ", { size: 20, fill: BROWN });
  sb.rect(24, 24, 290, 172, { rx: 12, fill: LBLUE, stroke: BLUE, sw: 2.2 });
  sb.text(290, 48, "ℚ", { size: 18, fill: BLUE });
  sb.rect(40, 62, 200, 120, { rx: 10, fill: LGREEN, stroke: GREEN, sw: 2.2 });
  sb.text(218, 84, "ℤ", { size: 18, fill: GREEN });
  sb.rect(56, 100, 110, 66, { rx: 8, fill: LORANGE, stroke: ORANGE, sw: 2.2 });
  sb.text(111, 122, "ℕ", { size: 18, fill: ORANGE }); sb.text(111, 146, "1, 2, 3, ...", { size: 12, fill: INK, bold: false });
  sb.text(150, 176, "0, −1, −2", { size: 11.5, fill: INK, bold: false });
  sb.text(277, 118, "⟦3¦4⟧", { size: 12, fill: INK, bold: false }); sb.text(277, 150, "−⟦2¦5⟧", { size: 12, fill: INK, bold: false });
  sb.rect(330, 60, 166, 120, { rx: 12, fill: LRED, stroke: RED, sw: 2.2 });
  sb.text(413, 90, "Irrational", { size: 15, fill: RED });
  sb.text(413, 118, "√2, √3, π", { size: 13, fill: INK, bold: false });
  sb.text(413, 142, "decimals never end", { size: 12, fill: INK, bold: false });
  sb.text(413, 162, "and never repeat", { size: 12, fill: INK, bold: false });
  sb.text(260, 236, "Imaginary numbers (i^{2} = −1) are outside the real number line", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── predicting the type of decimal ─────────────
function predict(): Scene {
  const sb = new SceneBuilder(520, 262, "Terminating or repeating? Look at the prime factors of the denominator");
  chip(sb, 150, 10, 220, 34, "⟦p¦q⟧ in lowest terms", BLUE, LBLUE, 15);
  sb.arrow(260, 46, 260, 66, { stroke: GREY });
  chip(sb, 150, 68, 220, 34, "Factorise the denominator q", PURPLE, LPURPLE, 14);
  sb.arrow(210, 104, 120, 124, { stroke: GREY }); sb.arrow(310, 104, 400, 124, { stroke: GREY });
  chip(sb, 20, 126, 200, 50, "only 2s and 5s", GREEN, LGREEN, 14); sb.text(120, 196, "TERMINATING", { size: 14, fill: GREEN });
  chip(sb, 300, 126, 200, 50, "any other prime", ORANGE, LORANGE, 14); sb.text(400, 196, "REPEATING", { size: 14, fill: ORANGE });
  sb.text(120, 218, "⟦3¦20⟧: 20 = 2^{2} × 5, so 0.15", { size: 12.5, fill: INK, bold: false });
  sb.text(120, 238, "⟦7¦8⟧: 8 = 2^{3}, so 0.875", { size: 12.5, fill: INK, bold: false });
  sb.text(400, 218, "⟦1¦7⟧: 7, so 0.(142857)", { size: 12.5, fill: INK, bold: false });
  sb.text(400, 238, "⟦4¦15⟧: 15 = 3 × 5, so 0.2(6)", { size: 12.5, fill: INK, bold: false });
  return sb.build();
}

// ───────────── converting repeating decimals ─────────────
function convert(): Scene {
  const sb = new SceneBuilder(520, 214, "Two ways to turn a repeating decimal into a fraction");
  chip(sb, 10, 8, 240, 30, "Pure repeating: 0.(45)", BLUE, LBLUE, 14);
  ["x = 0.(45)", "100x = 45.(45)", "100x − x = 45", "99x = 45", "x = ⟦45¦99⟧ = ⟦5¦11⟧"].forEach((t, i) => sb.text(130, 66 + i * 28, t, { size: 14, fill: i === 4 ? GREEN : INK, bold: i === 4 }));
  chip(sb, 270, 8, 240, 30, "General repeating: 0.1(6)", ORANGE, LORANGE, 14);
  ["x = 0.1(6)", "10x = 1.(6)", "100x = 16.(6)", "100x − 10x = 15, so 90x = 15", "x = ⟦15¦90⟧ = ⟦1¦6⟧"].forEach((t, i) => sb.text(390, 66 + i * 28, t, { size: 14, fill: i === 4 ? GREEN : INK, bold: i === 4 }));
  sb.text(260, 206, "Shift the decimal so that the repeating tails line up, then subtract", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the cyclic number 142857 ─────────────
function cyclic(): Scene {
  const sb = new SceneBuilder(520, 240, "142857 is a cyclic number: its multiples are rotations of its own digits");
  const cx = 130, cy = 112, r = 66;
  const ds = ["1", "4", "2", "8", "5", "7"];
  ds.forEach((d, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    sb.circle(cx + r * Math.cos(a), cy + r * Math.sin(a), 17, { fill: i % 2 ? LBLUE : LORANGE, stroke: i % 2 ? BLUE : ORANGE, sw: 2 });
    sb.text(cx + r * Math.cos(a), cy + r * Math.sin(a) + 6, d, { size: 18, fill: INK });
  });
  sb.text(cx, cy + 6, "⟦1¦7⟧", { size: 14, fill: PURPLE });
  const rows = ["× 1 = 142857", "× 2 = 285714", "× 3 = 428571", "× 4 = 571428", "× 5 = 714285", "× 6 = 857142"];
  rows.forEach((t, i) => sb.text(250, 52 + i * 28, `142857 ${t}`, { size: 14, fill: INK, anchor: "start", bold: false }));
  sb.text(260, 230, "The same six digits go round in a circle; 142857 × 7 = 999999", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "History of numbers", col: "#b45309", tint: "#fef3c7", leaves: ["One-to-one matching", "Lebombo and Ishango bones", "Vedic powers of 10"] },
    { n: "2", t: "Zero", col: "#b91c1c", tint: "#fee2e2", leaves: ["Śūnya and śūnyatā", "Bakhshali bindu", "Brahmagupta: a + 0, a × 0"] },
    { n: "3", t: "Integers", col: "#2563eb", tint: "#dbeafe", leaves: ["Dhana and Ṛṇa", "Debt × debt = fortune", "Subtract a negative: add"] },
    { n: "4", t: "Rational numbers", col: "#0f766e", tint: "#ccfbf1", leaves: ["⟦p¦q⟧ with q not 0", "Brahmagupta's laws", "Dense: average method"] },
    { n: "5", t: "Number line", col: "#15803d", tint: "#dcfce7", leaves: ["Divide unit into q parts", "|x| is distance from 0", "Distance |a − b|"] },
    { n: "6", t: "Irrational numbers", col: "#7c3aed", tint: "#ede9fe", leaves: ["√2 by contradiction", "Spiral of root lengths", "π and Mādhava's series"] },
    { n: "7", t: "Decimals", col: "#c2410c", tint: "#ffedd5", leaves: ["Terminate: 2s and 5s only", "Repeat: 100x − x method", "0.(9) = 1; 142857"] },
    { n: "8", t: "Competition corner", col: "#a21caf", tint: "#fae8ff", leaves: ["0.(ab) = ab over 99", "Rationalising surds", "Surd sums and products"] },
  ];
  return mindMapScene("The World of Numbers: the whole chapter", ["THE WORLD", "OF", "NUMBERS"], brs, [
    ["N, Z, Q, R", "grow in stages to", "fill the number line", "#2563eb"],
    ["Assume the opposite", "and reach a clash", "to prove irrational", "#7c3aed"],
    ["Check with long", "division to test", "a decimal answer", "#c2410c"],
  ]);
}

export const WN_DIAGRAMS: Record<string, () => Scene> = {
  wn_pebbles: pebbles, wn_bone: bone, wn_zero: zero, wn_integers: integers, wn_laws: laws, wn_rationals: rationals, wn_abs: abs, wn_dense: dense,
  wn_diag: diag, wn_sqrt2: sqrt2, wn_spiral: spiral, wn_pi: pi, wn_family: family, wn_predict: predict, wn_convert: convert, wn_cyclic: cyclic,
  wn_mindmap: mindMap,
};
void [TEAL, LTEAL, LGREY, LGREEN];
