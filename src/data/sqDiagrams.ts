import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY, YELLOW } from "./harmKit";
import { WHITE, chip } from "./dmDiagrams";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Maths "A Square and a Cube" (Ganita Prakash, Part I, Chapter 1).
// Powers are written ^{..}. Names and captions sit below a picture, never over it.

const SQUARES = new Set([1, 4, 9, 16, 25, 36, 49, 64, 81, 100]);

// ───────────── the 100 lockers ─────────────
function locker(): Scene {
  const sb = new SceneBuilder(520, 300, "The lockers still open at the end are 1, 4, 9, 16, 25, 36, 49, 64, 81 and 100");
  const w = 46, h = 22, x0 = 30, y0 = 12;
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10), c = i % 10, n = i + 1, open = SQUARES.has(n);
    sb.rect(x0 + c * w, y0 + r * h, w - 3, h - 3, { rx: 4, fill: open ? LORANGE : LGREY, stroke: open ? ORANGE : "#cbd5e1", sw: open ? 2 : 1 });
    sb.text(x0 + c * w + (w - 3) / 2, y0 + r * h + 15, String(n), { size: 12.5, fill: open ? INK : GREY, bold: open });
  }
  sb.rect(30, 245, 16, 16, { rx: 3, fill: LORANGE, stroke: ORANGE, sw: 2 }); sb.text(54, 258, "open: an odd number of factors, so a square", { size: 13, fill: INK, anchor: "start", bold: false });
  sb.rect(30, 270, 16, 16, { rx: 3, fill: LGREY, stroke: "#cbd5e1" }); sb.text(54, 283, "closed: an even number of factors", { size: 13, fill: INK, anchor: "start", bold: false });
  return sb.build();
}

// ───────────── factor pairs of 36 ─────────────
function pairs36(): Scene {
  const sb = new SceneBuilder(520, 250, "36 has the factor pairs 1 × 36, 2 × 18, 3 × 12, 4 × 9 and 6 × 6, so 9 factors");
  const rows: [number, number][] = [[1, 36], [2, 18], [3, 12], [4, 9], [6, 6]];
  rows.forEach(([a, b], i) => {
    const y = 12 + i * 38, self = a === b;
    chip(sb, 40, y, 64, 30, String(a), self ? GREEN : BLUE, self ? LGREEN : LBLUE, 16);
    sb.text(122, y + 21, "×", { size: 18, fill: GREY });
    chip(sb, 140, y, 64, 30, String(b), self ? GREEN : BLUE, self ? LGREEN : LBLUE, 16);
    sb.text(222, y + 21, "= 36", { size: 15, fill: GREY, anchor: "start", bold: false });
    sb.text(300, y + 21, self ? "the same partner: counted once" : "two different partners: count 2", { size: 13, fill: self ? GREEN : GREY, anchor: "start", bold: self });
  });
  sb.text(260, 228, "4 pairs × 2 + 1 = 9 factors: an odd number", { size: 15, fill: INK });
  return sb.build();
}

// ───────────── squares drawn to scale ─────────────
function squares(): Scene {
  const sb = new SceneBuilder(520, 214, "Squares of side 1 to 5 and their areas");
  const u = 24, base = 150, cols = [LBLUE, LGREEN, LORANGE, LPURPLE, LTEAL], strokes = [BLUE, GREEN, ORANGE, PURPLE, TEAL];
  let x = 24;
  for (let n = 1; n <= 5; n++) {
    sb.rect(x, base - n * u, n * u, n * u, { fill: cols[n - 1], stroke: strokes[n - 1], sw: 2 });
    for (let k = 1; k < n; k++) { sb.line(x + k * u, base - n * u, x + k * u, base, { stroke: strokes[n - 1], sw: 0.8, decor: true }); sb.line(x, base - k * u, x + n * u, base - k * u, { stroke: strokes[n - 1], sw: 0.8, decor: true }); }
    sb.text(x + (n * u) / 2, base + 20, `${n} × ${n}`, { size: 14, fill: INK });
    sb.text(x + (n * u) / 2, base + 40, `${n}^{2} = ${n * n}`, { size: 14, fill: strokes[n - 1] });
    x += n * u + 26;
  }
  return sb.build();
}

// ───────────── last digits of squares ─────────────
function units(): Scene {
  const sb = new SceneBuilder(520, 200, "The units digit of a square is always 0, 1, 4, 5, 6 or 9");
  const sq = [0, 1, 4, 9, 6, 5, 6, 9, 4, 1];
  sb.text(260, 22, "a number ends in", { size: 14, fill: GREY });
  sq.forEach((_, i) => chip(sb, 12 + i * 50, 32, 42, 32, String(i), BLUE, LBLUE, 16));
  sq.forEach((d, i) => sb.arrow(33 + i * 50, 66, 33 + i * 50, 86, { stroke: GREY, sw: 1.5 }));
  sb.text(260, 108, "its square ends in", { size: 14, fill: GREY });
  sq.forEach((d, i) => chip(sb, 12 + i * 50, 116, 42, 32, String(d), GREEN, LGREEN, 16));
  sb.text(260, 176, "never 2, 3, 7 or 8", { size: 16, fill: RED });
  return sb.build();
}

// ───────────── L-shaped layers ─────────────
function lshape(): Scene {
  const sb = new SceneBuilder(520, 230, "Each new L-shaped layer adds the next odd number of tiles");
  const c = 34, x0 = 24, y0 = 14;
  const fills = [LORANGE, LBLUE, LGREEN, LPURPLE, LYELLOW], strokes = [ORANGE, BLUE, GREEN, PURPLE, YELLOW];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const k = Math.max(i, j);
    sb.rect(x0 + j * c, y0 + i * c, c, c, { fill: fills[k], stroke: strokes[k], sw: 1.4 });
  }
  const rows: [string, number][] = [["1", 0], ["+ 3", 1], ["+ 5", 2], ["+ 7", 3], ["+ 9", 4]];
  rows.forEach(([t, k]) => { sb.rect(224, 20 + k * 34, 26, 24, { rx: 5, fill: fills[k], stroke: strokes[k], sw: 1.6 }); sb.text(262, 38 + k * 34, t + (k === 0 ? "  (1 tile)" : `  (${2 * k + 1} tiles)`), { size: 14, fill: INK, anchor: "start", bold: false }); });
  sb.text(224, 208, "1 + 3 + 5 + 7 + 9 = 25 = 5^{2}", { size: 16, fill: GREEN, anchor: "start" });
  return sb.build();
}

// ───────────── numbers between two squares ─────────────
function between(): Scene {
  const sb = new SceneBuilder(520, 170, "Between 4^{2} = 16 and 5^{2} = 25 there are 8 numbers");
  const x0 = 30, d = 52, y = 70;
  sb.line(x0 - 10, y, x0 + 9 * d + 10, y, { stroke: GREY, sw: 2 });
  for (let n = 16; n <= 25; n++) {
    const x = x0 + (n - 16) * d, sqn = n === 16 || n === 25;
    sb.circle(x, y, sqn ? 11 : 6, { fill: sqn ? LORANGE : LBLUE, stroke: sqn ? ORANGE : BLUE, sw: 2 });
    sb.text(x, y + 34, String(n), { size: sqn ? 17 : 14, fill: sqn ? ORANGE : INK, bold: sqn });
  }
  sb.line(x0 + d, y - 28, x0 + 8 * d, y - 28, { stroke: GREEN, sw: 2, decor: true });
  sb.line(x0 + d, y - 34, x0 + d, y - 22, { stroke: GREEN, sw: 2, decor: true }); sb.line(x0 + 8 * d, y - 34, x0 + 8 * d, y - 22, { stroke: GREEN, sw: 2, decor: true });
  sb.text(x0 + 4.5 * d, y - 40, "8 numbers = 2 × 4", { size: 15, fill: GREEN });
  sb.text(260, 150, "between n^{2} and (n + 1)^{2} there are 2n numbers", { size: 15, fill: INK });
  return sb.build();
}

// ───────────── two triangular numbers make a square ─────────────
function tri(): Scene {
  const sb = new SceneBuilder(520, 230, "A square of dots splits into two consecutive triangular numbers: 6 + 10 = 16");
  const d = 30, x0 = 40, y0 = 24;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const lower = j <= i;
    sb.circle(x0 + j * d, y0 + i * d, 9, { fill: lower ? LBLUE : LORANGE, stroke: lower ? BLUE : ORANGE, sw: 2 });
  }
  sb.line(x0 - 14, y0 - 14, x0 + 3 * d + 14, y0 + 3 * d + 14, { stroke: GREY, sw: 1.5, dash: "5 4", decor: true });
  const lines: [string, string, string][] = [["triangular numbers: 1, 3, 6, 10, 15", GREY, "14"], ["10 dots (blue) + 6 dots (orange)", INK, "15"], ["= 16 = 4^{2}", GREEN, "18"]];
  sb.text(200, 50, "triangular numbers: 1, 3, 6, 10, 15, ...", { size: 14, fill: GREY, anchor: "start", bold: false });
  sb.text(200, 86, "1 + 3 = 4 = 2^{2}", { size: 16, fill: INK, anchor: "start" });
  sb.text(200, 112, "3 + 6 = 9 = 3^{2}", { size: 16, fill: INK, anchor: "start" });
  sb.text(200, 138, "6 + 10 = 16 = 4^{2}", { size: 16, fill: INK, anchor: "start" });
  sb.text(200, 164, "10 + 15 = 25 = 5^{2}", { size: 16, fill: INK, anchor: "start" });
  sb.text(200, 202, "two neighbours always make a square", { size: 15, fill: GREEN, anchor: "start" });
  void lines;
  return sb.build();
}

// ───────────── pairing prime factors of 324 ─────────────
function pairsPrime(): Scene {
  const sb = new SceneBuilder(520, 230, "324 = (2 × 2) × (3 × 3) × (3 × 3), so the square root is 2 × 3 × 3 = 18");
  const f = [2, 2, 3, 3, 3, 3], pairs = [[0, 1, ORANGE, LORANGE], [2, 3, BLUE, LBLUE], [4, 5, GREEN, LGREEN]] as [number, number, string, string][];
  const w = 46, g = 10, x0 = 60;
  sb.text(260, 24, "324 = 2 × 2 × 3 × 3 × 3 × 3", { size: 16, fill: INK });
  pairs.forEach(([a, b, col, tint], k) => {
    const xa = x0 + k * (2 * w + 2 * g + 36);
    sb.rect(xa - 8, 40, 2 * w + g + 16, 58, { rx: 12, fill: tint, stroke: col, sw: 2 });
    chip(sb, xa, 50, w, 38, String(f[a]), col, WHITE, 19); chip(sb, xa + w + g, 50, w, 38, String(f[b]), col, WHITE, 19);
    sb.text(xa + w + g / 2, 118, "a pair", { size: 13, fill: col });
    sb.arrow(xa + w + g / 2, 124, xa + w + g / 2, 146, { stroke: col, sw: 1.8 });
    chip(sb, xa + g / 2 + 4, 150, w, 36, String(f[a]), col, tint, 18);
  });
  sb.text(260, 214, "one from each pair: 2 × 3 × 3 = 18", { size: 16, fill: GREEN });
  return sb.build();
}

// ───────────── cubes of side 1 to 4 ─────────────
function cubeDraw(sb: SceneBuilder, x: number, y: number, n: number, u: number, fill: string, stroke: string) {
  const s = n * u, dx = s * 0.45, dy = s * 0.3;
  sb.poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], { fill, stroke, sw: 2 });
  sb.poly([[x, y], [x + dx, y - dy], [x + s + dx, y - dy], [x + s, y]], { fill: WHITE, stroke, sw: 2 });
  sb.poly([[x + s, y], [x + s + dx, y - dy], [x + s + dx, y + s - dy], [x + s, y + s]], { fill: LGREY, stroke, sw: 2 });
  for (let k = 1; k < n; k++) {
    sb.line(x + k * u, y, x + k * u, y + s, { stroke, sw: 0.8, decor: true }); sb.line(x, y + k * u, x + s, y + k * u, { stroke, sw: 0.8, decor: true });
    sb.line(x + k * u, y, x + k * u + dx, y - dy, { stroke, sw: 0.8, decor: true }); sb.line(x + s + (dx * k) / n, y - (dy * k) / n, x + s + (dx * k) / n, y + s - (dy * k) / n, { stroke, sw: 0.8, decor: true });
  }
}
function cubes(): Scene {
  const sb = new SceneBuilder(520, 230, "Cubes of side 1, 2, 3 and 4 are made of 1, 8, 27 and 64 unit cubes");
  const u = 18, base = 150;
  const cols: [string, string][] = [[LBLUE, BLUE], [LGREEN, GREEN], [LORANGE, ORANGE], [LPURPLE, PURPLE]];
  let x = 20;
  for (let n = 1; n <= 4; n++) {
    cubeDraw(sb, x, base - n * u, n, u, cols[n - 1][0], cols[n - 1][1]);
    sb.text(x + (n * u) / 2 + 8, base + 24, `${n} × ${n} × ${n}`, { size: 14, fill: INK });
    sb.text(x + (n * u) / 2 + 8, base + 46, `${n}^{3} = ${n ** 3}`, { size: 15, fill: cols[n - 1][1] });
    x += n * u + n * u * 0.45 + 36;
  }
  return sb.build();
}

// ───────────── last digits of cubes ─────────────
function cdigits(): Scene {
  const sb = new SceneBuilder(520, 214, "The units digit of a cube can be any digit; 2 and 8 swap, 3 and 7 swap");
  const cu = [0, 1, 8, 7, 4, 5, 6, 3, 2, 9];
  sb.text(260, 22, "a number ends in", { size: 14, fill: GREY });
  cu.forEach((_, i) => chip(sb, 12 + i * 50, 32, 42, 32, String(i), BLUE, LBLUE, 16));
  cu.forEach((_, i) => sb.arrow(33 + i * 50, 66, 33 + i * 50, 86, { stroke: GREY, sw: 1.5 }));
  sb.text(260, 108, "its cube ends in", { size: 14, fill: GREY });
  cu.forEach((d, i) => {
    const swap = i === 2 || i === 3 || i === 7 || i === 8;
    chip(sb, 12 + i * 50, 116, 42, 32, String(d), swap ? ORANGE : GREEN, swap ? LORANGE : LGREEN, 16);
  });
  sb.text(260, 176, "same digit: 0, 1, 4, 5, 6, 9", { size: 14, fill: GREEN });
  sb.text(260, 198, "swapped (orange): 2 and 8, 3 and 7", { size: 14, fill: ORANGE });
  return sb.build();
}

// ───────────── cubes are sums of consecutive odd numbers ─────────────
function cubeOdd(): Scene {
  const sb = new SceneBuilder(520, 230, "Each cube is the sum of that many consecutive odd numbers");
  const groups = [[1], [3, 5], [7, 9, 11], [13, 15, 17, 19], [21, 23, 25, 27, 29]];
  const cols: [string, string][] = [[BLUE, LBLUE], [GREEN, LGREEN], [ORANGE, LORANGE], [PURPLE, LPURPLE], [TEAL, LTEAL]];
  groups.forEach((g, r) => {
    const y = 10 + r * 40;
    g.forEach((v, i) => chip(sb, 20 + i * 52, y, 46, 32, String(v), cols[r][0], cols[r][1], 15));
    sb.text(310, y + 22, `= ${(r + 1) ** 3} = ${r + 1}^{3}`, { size: 16, fill: cols[r][0], anchor: "start" });
  });
  sb.text(20, 222, "first odd number = n^{2} − n + 1", { size: 14, fill: GREY, anchor: "start", bold: false });
  return sb.build();
}

// ───────────── triplets of prime factors ─────────────
function triplets(): Scene {
  const sb = new SceneBuilder(520, 230, "3375 = (3 × 3 × 3) × (5 × 5 × 5), so its cube root is 3 × 5 = 15");
  const f = [3, 3, 3, 5, 5, 5], w = 40, g = 8;
  sb.text(260, 24, "3375 = 3 × 3 × 3 × 5 × 5 × 5", { size: 16, fill: INK });
  [[0, BLUE, LBLUE, 40], [1, ORANGE, LORANGE, 290]].forEach(([k, col, tint, x]) => {
    const xs = x as number, cs = col as string, ts = tint as string;
    sb.rect(xs - 8, 40, 3 * w + 2 * g + 16, 58, { rx: 12, fill: ts, stroke: cs, sw: 2 });
    for (let i = 0; i < 3; i++) chip(sb, xs + i * (w + g), 50, w, 38, String(f[(k as number) * 3 + i]), cs, WHITE, 19);
    sb.text(xs + (3 * w + 2 * g) / 2, 118, "a triplet", { size: 13, fill: cs });
    sb.arrow(xs + (3 * w + 2 * g) / 2, 124, xs + (3 * w + 2 * g) / 2, 146, { stroke: cs, sw: 1.8 });
    chip(sb, xs + (3 * w + 2 * g) / 2 - 20, 150, w, 36, String(f[(k as number) * 3]), cs, ts, 18);
  });
  sb.text(260, 214, "one from each triplet: 3 × 5 = 15", { size: 16, fill: GREEN });
  return sb.build();
}

// ───────────── successive differences ─────────────
function diff(): Scene {
  const sb = new SceneBuilder(520, 330, "Successive differences: squares level off at 2 after two steps, cubes at 6 after three");
  const row = (y: number, vals: number[], x0: number, step: number, col: string, tint: string) => vals.forEach((v, i) => chip(sb, x0 + i * step, y, 44, 28, String(v), col, tint, 14));
  sb.text(20, 22, "Squares", { size: 15, fill: INK, anchor: "start" });
  row(30, [1, 4, 9, 16, 25, 36], 20, 56, BLUE, LBLUE);
  row(66, [3, 5, 7, 9, 11], 48, 56, ORANGE, LORANGE);
  row(102, [2, 2, 2, 2], 76, 56, GREEN, LGREEN);
  sb.text(335, 148, "constant 2 after 2 steps", { size: 13, fill: GREEN, anchor: "start" });
  sb.text(20, 164, "Cubes", { size: 15, fill: INK, anchor: "start" });
  row(172, [1, 8, 27, 64, 125, 216], 20, 56, BLUE, LBLUE);
  row(208, [7, 19, 37, 61, 91], 48, 56, ORANGE, LORANGE);
  row(244, [12, 18, 24, 30], 76, 56, PURPLE, LPURPLE);
  row(280, [6, 6, 6], 104, 56, GREEN, LGREEN);
  sb.text(290, 300, "constant 6 after 3 steps", { size: 13, fill: GREEN, anchor: "start" });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Locker puzzle", col: "#b91c1c", tint: "#fee2e2", leaves: ["Toggles = factors", "Odd factors: open", "Only squares"] },
    { n: "2", t: "Square numbers", col: "#b45309", tint: "#fef3c7", leaves: ["n × n = n^{2}", "Ends 0, 1, 4, 5, 6, 9", "Even zeros at the end"] },
    { n: "3", t: "Odd numbers", col: "#2563eb", tint: "#dbeafe", leaves: ["1 + 3 + ... = n^{2}", "2n between squares", "Subtract to test"] },
    { n: "4", t: "Square roots", col: "#0f766e", tint: "#ccfbf1", leaves: ["Prime pairs", "Estimate between squares", "Two roots, use positive"] },
    { n: "5", t: "Cubic numbers", col: "#15803d", tint: "#dcfce7", leaves: ["n × n × n = n^{3}", "Any last digit", "Zeros in threes"] },
    { n: "6", t: "Cube roots", col: "#7c3aed", tint: "#ede9fe", leaves: ["Prime triplets", "Guess from last digit", "Negative stays negative"] },
    { n: "7", t: "Patterns", col: "#c2410c", tint: "#ffedd5", leaves: ["Triangular numbers", "Cubes are odd sums", "Taxicab 1729"] },
    { n: "8", t: "Competition corner", col: "#a21caf", tint: "#fae8ff", leaves: ["Ends in 5: a(a + 1)25", "Number of factors", "Make squares, cubes"] },
  ];
  return mindMapScene("A Square and a Cube: the whole chapter", ["SQUARES", "AND", "CUBES"], brs, [
    ["Pair the prime factors", "two equal groups for a square", "three for a cube", "#2563eb"],
    ["Use the last digit", "to rule numbers out", "or to guess a root", "#7c3aed"],
    ["Check by multiplying", "square the root again", "or cube it", "#c2410c"],
  ]);
}

export const SQ_DIAGRAMS: Record<string, () => Scene> = {
  sq_locker: locker, sq_pairs36: pairs36, sq_squares: squares, sq_units: units, sq_lshape: lshape, sq_between: between, sq_tri: tri,
  sq_pairs: pairsPrime, sq_cubes: cubes, sq_cdigits: cdigits, sq_cubeodd: cubeOdd, sq_triplets: triplets, sq_diff: diff, sq_mindmap: mindMap,
};
void [PURPLE, LRED, RED, YELLOW, LYELLOW];
