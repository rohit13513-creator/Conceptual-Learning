import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, YELLOW, BROWN, LBROWN, PINK, LPINK } from "./harmKit";
import { wedge10, egySymbol, egyNumber, egyCounts, EGY_NAMES, base5Shape, mesoDigit, wedge1, mayaDigit, mayaDot, mayaBar, mayaShell, rodDigit } from "./snSymbols";

// Pictures for Class VIII Maths "A Story of Numbers", part 2: the Egyptian system, bases, the abacus, Mesopotamian, Mayan and Chinese numerals.

const SOFT = "#f8fafc";
const DARK = "#1e293b";
const BASE5_NAMES = ["triangle", "square", "hexagon", "circle", "wave", "arrow"];
const BASE5_VALUES = [1, 5, 25, 125, 625, 3125];

// ───────────── Egyptian symbols ─────────────
function egySymbols(): Scene {
  const sb = new SceneBuilder(520, 300, "The Egyptian symbols are the powers of 10, from 10^{0} to 10^{7}");
  const vals = ["1", "10", "100", "1,000", "10,000", "1,00,000", "10,00,000", "1,00,00,000"];
  const cols = [GREEN, BLUE, ORANGE, PURPLE, TEAL, PINK, RED, "#b45309"];
  const tints = [LGREEN, LBLUE, LORANGE, LPURPLE, LTEAL, LPINK, LRED, "#fef3c7"];
  for (let i = 0; i < 8; i++) {
    const row = i < 4 ? 0 : 1;
    const k = i % 4;
    const x = 10 + k * 125, y = 10 + row * 148;
    sb.rect(x, y, 116, 138, { rx: 14, fill: tints[i], stroke: cols[i], sw: 2.2 });
    egySymbol(sb, i, x + 58, y + 46, 62, DARK);
    sb.text(x + 58, y + 98, EGY_NAMES[i], { size: 13.5, fill: cols[i] });
    sb.text(x + 58, y + 120, `10^{${i}}  =  ${vals[i]}`, { size: 11, fill: INK, bold: false });
  }
  return sb.build();
}

// ───────────── reading Egyptian numerals ─────────────
function egyRead(): Scene {
  const sb = new SceneBuilder(520, 372, "Reading Egyptian numerals: add the value of every symbol");
  const items: [number, string][] = [[324, "3 coils, 2 heels, 4 strokes"], [276, "2 coils, 7 heels, 6 strokes"], [4322, "4 lotuses, 3 coils, 2 heels, 2 strokes"]];
  const eq: string[] = ["300 + 20 + 4 = 324", "200 + 70 + 6 = 276", "4000 + 300 + 20 + 2 = 4322"];
  items.forEach(([n, words], i) => {
    const y = 8 + i * 120;
    sb.rect(10, y, 500, 112, { rx: 12, fill: SOFT, stroke: "#cbd5e1", sw: 1.4 });
    sb.text(26, y + 50, String(n), { size: 20, fill: INK, anchor: "start" });
    egyNumber(sb, egyCounts(n), 108, y + 44, 44, 4, DARK);
    sb.text(108, y + 102, words, { size: 11.5, fill: GREY, anchor: "start", bold: false });
    sb.text(500, y + 22, eq[i], { size: 13, fill: ORANGE, anchor: "end" });
  });
  return sb.build();
}

// ───────────── adding Egyptian numerals: 87 + 78 ─────────────
function egyAdd(): Scene {
  const sb = new SceneBuilder(520, 482, "87 + 78 in Egyptian numerals: regroup 10 into 1");
  const row = (y: number, label: string, counts: number[], per: number, note?: string, ht = 76) => {
    sb.rect(10, y, 500, ht, { rx: 12, fill: SOFT, stroke: "#cbd5e1", sw: 1.4 });
    sb.text(24, y + ht / 2 + 6, label, { size: 15, fill: INK, anchor: "start" });
    egyNumber(sb, counts, 118, y + ht / 2, 36, per, DARK);
    if (note) sb.text(340, y + ht / 2 + 5, note, { size: 12.5, fill: ORANGE, anchor: "start" });
  };
  row(6, "87", [7, 8], 5, "8 heels, 7 strokes");
  row(88, "+ 78", [8, 7], 5, "7 heels, 8 strokes");
  row(170, "Total", [15, 15], 5, "15 heels, 15 strokes", 120);
  sb.text(26, 314, "10 strokes make 1 heel; 10 heels make 1 coil", { size: 13, fill: GREEN, anchor: "start" });
  row(326, "Regroup", [5, 6, 1], 5, "1 coil, 6 heels, 5 strokes", 80);
  sb.rect(10, 418, 500, 56, { rx: 12, fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(260, 453, "100 + 60 + 5 = 165", { size: 20, fill: ORANGE });
  return sb.build();
}

// ───────────── multiplying by 10 and 10^2 ─────────────
function times10(): Scene {
  const sb = new SceneBuilder(520, 360, "Multiplying a landmark number moves it up the ladder of symbols");
  sb.text(260, 20, "× 10: each symbol moves one step up", { size: 14, fill: BLUE });
  for (let i = 1; i <= 6; i++) {
    const cx = 42 + (i - 1) * 87;
    egySymbol(sb, i, cx, 62, 46, DARK);
    sb.text(cx, 104, `10^{${i}}`, { size: 12.5, fill: GREY });
    sb.text(cx, 122, EGY_NAMES[i], { size: 10.5, fill: INK, bold: false });
    if (i < 6) { sb.arrow(cx + 24, 62, cx + 63, 62, { stroke: BLUE, sw: 2 }); sb.text(cx + 43, 52, "× 10", { size: 10.5, fill: BLUE }); }
  }
  sb.line(20, 148, 500, 148, { stroke: "#e2e8f0", sw: 1.6, decor: true });
  sb.text(260, 174, "× 10^{2}: each symbol moves two steps up", { size: 14, fill: ORANGE });
  const pairs: [number, number][] = [[1, 3], [2, 4], [3, 5], [4, 6]];
  pairs.forEach(([a, b], i) => {
    const x = 14 + i * 126;
    egySymbol(sb, a, x + 20, 226, 46, DARK);
    sb.arrow(x + 40, 226, x + 72, 226, { stroke: ORANGE, sw: 2 });
    sb.text(x + 56, 214, "× 10^{2}", { size: 10.5, fill: ORANGE });
    egySymbol(sb, b, x + 92, 226, 46, DARK);
    sb.text(x + 20, 270, EGY_NAMES[a], { size: 10.5, fill: INK, bold: false });
    sb.text(x + 92, 270, EGY_NAMES[b], { size: 10.5, fill: INK, bold: false });
    sb.text(x + 56, 292, `10^{${a}}  ×  10^{2}  =  10^{${b}}`, { size: 11, fill: GREY });
  });
  sb.text(260, 336, "10^{a}  ×  10^{b}  =  10^{a+b}: the product of landmark numbers is a landmark number", { size: 12, fill: GREEN, bold: false });
  return sb.build();
}

// ───────────── base-5 symbols and numbers ─────────────
function base5Symbols(): Scene {
  const sb = new SceneBuilder(520, 190, "The landmark numbers of base 5 are powers of 5");
  const cols = [GREEN, BLUE, ORANGE, PURPLE, TEAL, RED];
  const tints = [LGREEN, LBLUE, LORANGE, LPURPLE, LTEAL, LRED];
  for (let i = 0; i < 6; i++) {
    const x = 8 + i * 85;
    sb.rect(x, 8, 78, 174, { rx: 12, fill: tints[i], stroke: cols[i], sw: 2.2 });
    sb.text(x + 39, 34, String(BASE5_VALUES[i]), { size: 17, fill: cols[i] });
    sb.text(x + 39, 52, `5^{${i}}`, { size: 12, fill: GREY });
    base5Shape(sb, i, x + 39, 100, 22, DARK);
    sb.text(x + 39, 160, BASE5_NAMES[i], { size: 12.5, fill: cols[i] });
  }
  return sb.build();
}

function b5Counts(n: number): number[] { const a: number[] = []; for (let p = 0; p < 6; p++) { a.push(n % 5); n = Math.floor(n / 5); } return a; }
function b5Number(sb: SceneBuilder, n: number, x: number, cy: number, r: number): number {
  const c = b5Counts(n);
  let cur = x;
  for (let p = 5; p >= 0; p--) {
    for (let i = 0; i < c[p]; i++) { base5Shape(sb, p, cur + r, cy, r * 0.82, DARK); cur += r * 2.25; }
    if (c[p]) cur += r * 0.7;
  }
  return cur - x;
}

function base5Numbers(): Scene {
  const sb = new SceneBuilder(520, 400, "Numbers written in the base-5 system");
  const rows: [number, string][] = [[15, "3 × 5"], [50, "2 × 25"], [137, "125 + 2 × 5 + 2 × 1"], [143, "125 + 3 × 5 + 3 × 1"], [293, "2 × 125 + 25 + 3 × 5 + 3 × 1"], [651, "625 + 25 + 1"]];
  rows.forEach(([n, t], i) => {
    const y = 8 + i * 64;
    sb.rect(8, y, 504, 58, { rx: 12, fill: i % 2 ? "#ffffff" : SOFT, stroke: "#cbd5e1", sw: 1.4 });
    sb.text(22, y + 36, String(n), { size: 17, fill: INK, anchor: "start" });
    b5Number(sb, n, 74, y + 29, 11);
    sb.text(502, y + 34, t, { size: 11, fill: GREY, anchor: "end", bold: false });
  });
  return sb.build();
}

function base5Add(): Scene {
  const sb = new SceneBuilder(520, 330, "Adding in base 5: count each symbol; groups of 5 would move up");
  const row = (y: number, label: string, n: number, note: string, col = INK) => {
    sb.rect(8, y, 504, 64, { rx: 12, fill: SOFT, stroke: "#cbd5e1", sw: 1.4 });
    sb.text(22, y + 38, label, { size: 15, fill: col, anchor: "start" });
    b5Number(sb, n, 98, y + 32, 12);
  };
  row(8, "182", 182, "1, 2, 1, 2");
  row(78, "+ 412", 412, "3, 1, 2, 2");
  row(148, "Total", 594, "4, 3, 3, 4");
  sb.text(260, 242, "Circles 1 + 3 = 4,  hexagons 2 + 1 = 3,  squares 1 + 2 = 3,  triangles 2 + 2 = 4", { size: 12, fill: INK, bold: false });
  sb.text(260, 266, "No symbol reaches 5, so nothing moves to the next landmark number", { size: 12, fill: GREEN, bold: false });
  sb.rect(150, 282, 220, 40, { rx: 12, fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(260, 308, "182 + 412 = 594", { size: 17, fill: ORANGE });
  return sb.build();
}

// ───────────── base 4 ─────────────
function base4(): Scene {
  const sb = new SceneBuilder(520, 420, "Numbers 1 to 16 in a base-4 system (triangle = 1, square = 4, circle = 16)");
  const shape = (k: number, x: number, y: number) => base5Shape(sb, k === 0 ? 0 : k === 1 ? 1 : 3, x, y, 6.5, DARK);
  for (let n = 1; n <= 16; n++) {
    const r = Math.floor((n - 1) / 4), c = (n - 1) % 4;
    const x = 8 + c * 126, y = 8 + r * 98;
    sb.rect(x, y, 120, 90, { rx: 12, fill: [LGREEN, LBLUE, LORANGE, LPURPLE][c], stroke: [GREEN, BLUE, ORANGE, PURPLE][c], sw: 2 });
    sb.text(x + 18, y + 24, String(n), { size: 17, fill: INK });
    const sq = Math.floor((n % 16) / 4), tri = n % 4, circ = n === 16 ? 1 : 0;
    const seq: number[] = [];
    for (let i = 0; i < circ; i++) seq.push(2);
    for (let i = 0; i < (n === 16 ? 0 : sq); i++) seq.push(1);
    for (let i = 0; i < (n === 16 ? 0 : tri); i++) seq.push(0);
    seq.forEach((k, i) => shape(k === 2 ? 3 : k, x + 18 + (i % 6) * 17, y + 52 + Math.floor(i / 6) * 0));
    sb.text(x + 60, y + 80, `${sq ? sq + (sq === 1 ? " square" : " squares") : ""}${sq && tri ? ", " : ""}${tri ? tri + (tri === 1 ? " triangle" : " triangles") : ""}${n === 16 ? "1 circle" : ""}`, { size: 9.5, fill: GREY, bold: false });
  }
  return sb.build();
}

// ───────────── abacus ─────────────
function abacusRows(sb: SceneBuilder, digits: number[], x0: number, x1: number, y0: number, gap: number, side: "left" | "right" | "all", labels = true) {
  const names = ["1000", "100", "10", "1"];
  digits.forEach((d, i) => {
    const y = y0 + i * gap;
    sb.line(x0, y, x1, y, { stroke: "#6b4423", sw: 3, decor: true });
    if (labels) sb.text(x1 + 12, y + 5, names[i], { size: 14, fill: INK, anchor: "start" });
    const blue = d >= 5 ? 1 : 0, reds = d % 5;
    const cw = 30;
    const start = x0 + 14;
    for (let k = 0; k < reds; k++) sb.circle(start + k * cw, y, 12, { fill: "#dc2626", stroke: "#7f1d1d", sw: 1.6 });
    if (blue) sb.circle(start, y - 27, 12, { fill: "#2563eb", stroke: "#1e3a8a", sw: 1.6 });
  });
}

function abacus(): Scene {
  const sb = new SceneBuilder(520, 330, "3426 on an abacus");
  abacusRows(sb, [3, 4, 2, 6], 60, 400, 60, 62, "all");
  [3, 4, 2, 6].forEach((d, i) => sb.text(30, 65 + i * 62, String(d), { size: 18, fill: DARK }));
  sb.line(230, 26, 230, 276, { stroke: "#94a3b8", sw: 1.6, dash: "6 5", decor: true });
  sb.circle(120, 304, 9, { fill: "#dc2626", stroke: "#7f1d1d", sw: 1.4 }); sb.text(136, 309, "= 1 of that line", { size: 12, fill: INK, anchor: "start", bold: false });
  sb.circle(290, 304, 9, { fill: "#2563eb", stroke: "#1e3a8a", sw: 1.4 }); sb.text(306, 309, "= 5 of that line", { size: 12, fill: INK, anchor: "start", bold: false });
  return sb.build();
}

function abacusSum(): Scene {
  const sb = new SceneBuilder(520, 430, "2907 + 43 on an abacus");
  sb.text(150, 22, "2907", { size: 16, fill: BLUE }); sb.text(358, 22, "+ 43", { size: 16, fill: ORANGE });
  const top = 66, gap = 56;
  const left = [2, 9, 0, 7], right = [0, 0, 4, 3];
  abacusRows(sb, left, 24, 258, top, gap, "left", false);
  abacusRows(sb, right, 280, 452, top, gap, "right", true);
  sb.line(268, 34, 268, top + 3 * gap + 20, { stroke: "#94a3b8", sw: 1.6, dash: "6 5", decor: true });
  sb.text(260, 286, "Ones: 7 + 3 = 10. Remove 10 ones and add 1 counter to the tens line.", { size: 12, fill: GREEN, bold: false });
  sb.arrow(260, 306, 260, 326, { stroke: GREEN, sw: 2.4 });
  sb.text(26, 346, "Sum", { size: 15, fill: INK, anchor: "start" });
  [2, 9, 5, 0].forEach((d, i) => {
    const y = 342 + i * 0; void y;
  });
  // the answer is drawn as digits in a row of place boxes
  const names = ["1000", "100", "10", "1"], dig = [2, 9, 5, 0];
  dig.forEach((d, i) => {
    const x = 120 + i * 92;
    sb.rect(x, 356, 80, 62, { rx: 10, fill: i === 2 ? LORANGE : "#ffffff", stroke: i === 2 ? ORANGE : "#cbd5e1", sw: 2 });
    sb.text(x + 40, 372, names[i], { size: 11, fill: GREY });
    sb.text(x + 40, 408, String(d), { size: 26, fill: i === 2 ? ORANGE : INK });
  });
  return sb.build();
}

// ───────────── Mesopotamian ─────────────
function mesoSymbols(): Scene {
  const sb = new SceneBuilder(520, 330, "Two symbols, a wedge for 1 and a corner wedge for 10, make every number from 1 to 59");
  const row1 = [1, 2, 3, 4, 5, 6, 7, 8, 9], row2 = [10, 11, 12, 20, 30, 40, 50, 59];
  row1.forEach((v, i) => {
    const cx = 36 + i * 56;
    sb.text(cx, 24, String(v), { size: 14, fill: BLUE });
    mesoDigit(sb, v, cx, 84, 26, DARK);
  });
  sb.line(16, 142, 504, 142, { stroke: "#e2e8f0", sw: 1.6, decor: true });
  row2.forEach((v, i) => {
    const cx = 36 + i * 63;
    sb.text(cx, 168, String(v), { size: 14, fill: ORANGE });
    mesoDigit(sb, v, cx, 252, 26, DARK);
  });
  return sb.build();
}

function mesoNumbers(): Scene {
  const sb = new SceneBuilder(520, 300, "Compact Mesopotamian form: only the count of each power of 60 is written");
  const panel = (y: number, h: number, title: string, groups: number[], places: string[]) => {
    sb.rect(10, y, 500, h, { rx: 12, fill: SOFT, stroke: "#cbd5e1", sw: 1.4 });
    sb.text(26, y + 30, title, { size: 15, fill: INK, anchor: "start" });
    groups.forEach((g, i) => {
      const cx = 200 + i * 105;
      mesoDigit(sb, g, cx, y + h / 2 - 8, 26, DARK);
      sb.text(cx, y + h - 12, places[i], { size: 12, fill: GREY });
    });
  };
  panel(8, 124, "640", [10, 40], ["× 60", "× 1"]);
  panel(140, 154, "7530", [2, 5, 30], ["× 3600", "× 60", "× 1"]);
  return sb.build();
}

function mesoBlank(): Scene {
  const sb = new SceneBuilder(520, 380, "A dashed box shows a blank place");
  const rows: [string, number[], string[], string][] = [
    ["63", [1, 3], ["× 60", "× 1"], "1 × 60 + 3"],
    ["132", [2, 12], ["× 60", "× 1"], "2 × 60 + 12"],
    ["200", [3, 20], ["× 60", "× 1"], "3 × 60 + 20"],
    ["60", [1, 0], ["× 60", "× 1 (blank)"], "1 × 60 + 0"],
    ["3605", [1, 0, 5], ["× 3600", "× 60 (blank)", "× 1"], "1 × 3600 + 0 × 60 + 5"],
  ];
  rows.forEach(([lab, g, pl, eq], r) => {
    const y = 6 + r * 74;
    sb.rect(8, y, 504, 68, { rx: 10, fill: r % 2 ? "#ffffff" : SOFT, stroke: "#e2e8f0", sw: 1.2 });
    sb.text(24, y + 40, lab, { size: 17, fill: INK, anchor: "start" });
    g.forEach((v, i) => {
      const cx = 120 + i * 96;
      if (v === 0) sb.rect(cx - 18, y + 8, 36, 40, { rx: 6, stroke: GREY, sw: 1.6, dash: "4 4" });
      else mesoDigit(sb, v, cx, y + 28, 20, DARK);
      sb.text(cx, y + 62, pl[i], { size: 10, fill: GREY, bold: false });
    });
    sb.text(502, y + 38, eq, { size: 11.5, fill: ORANGE, anchor: "end" });
  });
  return sb.build();
}

function mesoSame(): Scene {
  const sb = new SceneBuilder(520, 270, "Without a clear blank, the same picture can mean different numbers");
  sb.rect(10, 8, 500, 118, { rx: 12, fill: LRED, stroke: RED, sw: 2 });
  wedge1(sb, 90, 66, 60, DARK);
  sb.text(150, 50, "1,  60  or  3600", { size: 20, fill: RED, anchor: "start" });
  sb.text(150, 76, "one wedge can mean 1, or 1 × 60,", { size: 12.5, fill: INK, anchor: "start", bold: false });
  sb.text(150, 96, "or 1 × 3600: the place is not shown", { size: 12.5, fill: INK, anchor: "start", bold: false });
  sb.rect(10, 138, 500, 124, { rx: 12, fill: LORANGE, stroke: ORANGE, sw: 2 });
  wedge10(sb, 52, 200, 40, DARK); wedge1(sb, 84, 200, 36, DARK); wedge1(sb, 108, 200, 36, DARK);
  sb.text(150, 168, "12,  602  or  36002", { size: 17, fill: ORANGE, anchor: "start" });
  sb.text(150, 192, "10 and 2 together: 10 + 2 = 12", { size: 12.5, fill: INK, anchor: "start", bold: false });
  sb.text(150, 212, "10 and 2 in two places: 10 × 60 + 2 = 602", { size: 12.5, fill: INK, anchor: "start", bold: false });
  sb.text(150, 232, "10, a blank, then 2: 10 × 3600 + 2 = 36002", { size: 12.5, fill: INK, anchor: "start", bold: false });
  return sb.build();
}

// ───────────── Mayan ─────────────
function mayaSymbols(): Scene {
  const sb = new SceneBuilder(520, 360, "Mayan symbols and the numeral for 1660");
  [[0, "0 (shell)"], [1, "1 (dot)"], [5, "5 (bar)"], [13, "13"], [19, "19"]].forEach(([v, lab], i) => {
    const cx = 56 + i * 102;
    sb.rect(cx - 44, 8, 88, 118, { rx: 12, fill: SOFT, stroke: "#cbd5e1", sw: 1.6 });
    mayaDigit(sb, v as number, cx, 58, 62, DARK);
    sb.text(cx, 114, lab as string, { size: 12, fill: GREY });
  });
  sb.text(260, 158, "1660 = 4 × 360 + 11 × 20 + 0 × 1", { size: 15, fill: INK });
  const rows: [number, string, string][] = [[4, "× 360", "4"], [11, "× 20", "11"], [0, "× 1", "0"]];
  rows.forEach(([v, pl, val], i) => {
    const y = 176 + i * 58;
    sb.rect(150, y, 130, 52, { rx: 10, fill: "#ffffff", stroke: "#94a3b8", sw: 1.8 });
    mayaDigit(sb, v, 215, y + 26, 56, DARK);
    sb.text(130, y + 31, pl, { size: 13, fill: GREY, anchor: "end" });
    sb.text(300, y + 31, `means ${val}`, { size: 13, fill: ORANGE, anchor: "start" });
  });
  return sb.build();
}

function mayaNumbers(): Scene {
  const sb = new SceneBuilder(520, 330, "Mayan numerals: the bottom group has the 1s, the next the 20s, the top the 360s");
  const rows = ["× 360", "× 20", "× 1"], ry = [60, 136, 212];
  rows.forEach((t, i) => { sb.text(14, ry[i] + 5, t, { size: 12.5, fill: GREY, anchor: "start" }); sb.line(70, ry[i] + 38, 506, ry[i] + 38, { stroke: "#e2e8f0", sw: 1.4, decor: true }); });
  const nums: [number, number[]][] = [[77, [-1, 3, 17]], [100, [-1, 5, 0]], [361, [1, 0, 1]], [721, [2, 0, 1]]];
  nums.forEach(([n, g], c) => {
    const cx = 130 + c * 112;
    g.forEach((v, i) => { if (v >= 0) mayaDigit(sb, v, cx, ry[i] + 8, 58, DARK); });
    sb.text(cx, 296, String(n), { size: 17, fill: ORANGE });
  });
  return sb.build();
}

// ───────────── Chinese rods ─────────────
function rods(): Scene {
  const sb = new SceneBuilder(520, 300, "Chinese rod numerals for 1 to 9");
  for (let v = 1; v <= 9; v++) {
    const cx = 100 + (v - 1) * 46;
    sb.text(cx, 24, String(v), { size: 15, fill: BLUE });
    rodDigit(sb, v, cx, 86, 44, true, DARK);
    rodDigit(sb, v, cx, 196, 44, false, DARK);
  }
  sb.text(46, 92, "Zong", { size: 14, fill: GREEN }); sb.text(46, 202, "Heng", { size: 14, fill: ORANGE });
  sb.text(260, 266, "Zong rods stand upright and heng rods lie flat", { size: 12.5, fill: GREY, bold: false });
  sb.text(260, 286, "For 6 to 9, one rod across the others stands for 5", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

function rodsNumbers(): Scene {
  const sb = new SceneBuilder(520, 340, "Chinese rod numerals alternate zong and heng so that neighbouring places are easy to tell apart");
  sb.text(20, 26, "2634", { size: 18, fill: INK, anchor: "start" });
  const forms: [number, boolean, string][] = [[2, false, "× 10^{3}"], [6, true, "× 10^{2}"], [3, false, "× 10"], [4, true, "× 1"]];
  forms.forEach(([v, vert, pl], i) => {
    const cx = 180 + i * 90;
    rodDigit(sb, v, cx, 58, 50, vert, DARK);
    sb.text(cx, 100, pl, { size: 12, fill: GREY });
    sb.text(cx, 118, vert ? "zong" : "heng", { size: 11, fill: vert ? GREEN : ORANGE, bold: false });
  });
  sb.line(16, 138, 504, 138, { stroke: "#e2e8f0", sw: 1.6, decor: true });
  sb.text(20, 172, "41", { size: 18, fill: INK, anchor: "start" });
  sb.text(20, 196, "zong only", { size: 11.5, fill: GREY, anchor: "start", bold: false });
  rodDigit(sb, 4, 200, 176, 50, true, DARK); rodDigit(sb, 1, 225, 176, 50, true, DARK);
  sb.text(380, 168, "no clear gap: it could be", { size: 11.5, fill: RED, bold: false });
  sb.text(380, 186, "read as 5, 14, 23, 32 ...", { size: 11.5, fill: RED, bold: false });
  sb.text(20, 262, "41", { size: 18, fill: INK, anchor: "start" });
  sb.text(20, 286, "zong and heng", { size: 11.5, fill: GREY, anchor: "start", bold: false });
  rodDigit(sb, 4, 200, 266, 50, false, DARK); rodDigit(sb, 1, 236, 266, 50, true, DARK);
  sb.text(380, 262, "heng 4 then zong 1:", { size: 11.5, fill: GREEN, bold: false });
  sb.text(380, 280, "the places are clear", { size: 11.5, fill: GREEN, bold: false });
  return sb.build();
}

// ───────────── Hindu place value ─────────────
function hinduPlace(): Scene {
  const sb = new SceneBuilder(520, 330, "In the Hindu system the place of a digit decides its value");
  sb.text(260, 24, "375 = (3) × 10^{2}  + (7) × 10 + (5) × 1", { size: 16, fill: INK });
  const cols: [string, string, string, string, string][] = [["hundreds", "10^{2}", "3", "300", BLUE], ["tens", "10", "7", "70", ORANGE], ["ones", "1", "5", "5", GREEN]];
  cols.forEach(([nm, pw, d, val, col], i) => {
    const x = 60 + i * 150;
    sb.rect(x, 44, 120, 150, { rx: 14, fill: [LBLUE, LORANGE, LGREEN][i], stroke: col, sw: 2.4 });
    sb.text(x + 60, 70, nm, { size: 14, fill: col });
    sb.text(x + 60, 90, pw, { size: 12, fill: GREY });
    sb.text(x + 60, 144, d, { size: 52, fill: col });
    sb.text(x + 60, 180, `value ${val}`, { size: 13, fill: INK });
  });
  sb.line(20, 214, 500, 214, { stroke: "#e2e8f0", sw: 1.6, decor: true });
  sb.text(260, 238, "The same digit 5 has different values in different places", { size: 13.5, fill: INK });
  [["5", "5 ones"], ["50", "5 tens"], ["500", "5 hundreds"]].forEach(([n, w], i) => {
    const x = 90 + i * 150;
    sb.rect(x - 50, 256, 100, 64, { rx: 12, fill: "#ffffff", stroke: [GREEN, ORANGE, BLUE][i], sw: 2.2 });
    sb.text(x, 285, n, { size: 22, fill: [GREEN, ORANGE, BLUE][i] });
    sb.text(x, 308, w, { size: 12, fill: GREY, bold: false });
  });
  return sb.build();
}

// ───────────── five steps in the story of number representation ─────────────
function evolution(): Scene {
  const sb = new SceneBuilder(520, 400, "The main ideas in number representation, in order");
  const steps: [string, string, string, string, string][] = [
    ["1", "Count in groups of one size", "ukasar-ukasar-urapon", GREEN, LGREEN],
    ["2", "Landmark numbers", "I  V  X  L  C  D  M", BLUE, LBLUE],
    ["3", "A base: powers of a number", "1, 10, 10^{2}, 10^{3}, …", ORANGE, LORANGE],
    ["4", "Place value: position shows the landmark", "375 = 3 hundreds + 7 tens + 5 ones", PURPLE, LPURPLE],
    ["5", "Zero as a digit and as a number", "0", RED, LRED],
  ];
  steps.forEach(([n, t, ex, col, tint], i) => {
    const x = 10 + i * 18, y = 8 + i * 76, w = 500 - i * 18 - 6;
    sb.rect(x, y, w, 66, { rx: 14, fill: tint, stroke: col, sw: 2.2 });
    sb.circle(x + 30, y + 33, 18, { fill: col });
    sb.text(x + 30, y + 40, n, { size: 20, fill: "#ffffff" });
    sb.text(x + 62, y + 28, t, { size: 14, fill: col, anchor: "start" });
    sb.text(x + 62, y + 50, ex, { size: 12.5, fill: INK, anchor: "start", bold: false });
  });
  return sb.build();
}

// ───────────── changing the base ─────────────
function convert(): Scene {
  const sb = new SceneBuilder(520, 420, "Write the number with place values, then read the digits");
  const panel = (y: number, h: number, title: string, places: number[], digits: number[], res: string, col: string, tint: string) => {
    sb.rect(8, y, 504, h, { rx: 14, fill: tint, stroke: col, sw: 2 });
    sb.text(24, y + 26, title, { size: 15, fill: col, anchor: "start" });
    const w = 52, gap = 6, x0 = 24;
    places.forEach((p, i) => {
      const x = x0 + i * (w + gap);
      sb.rect(x, y + 40, w, 66, { rx: 8, fill: "#ffffff", stroke: col, sw: 1.8 });
      sb.text(x + w / 2, y + 62, String(p), { size: 13, fill: GREY });
      sb.text(x + w / 2, y + 96, String(digits[i]), { size: 28, fill: INK });
    });
    sb.text(502, y + 78, res, { size: 15, fill: col, anchor: "end" });
  };
  panel(8, 118, "45 = 32 + 8 + 4 + 1", [32, 16, 8, 4, 2, 1], [1, 0, 1, 1, 0, 1], "101101 (base 2)", BLUE, LBLUE);
  panel(134, 118, "100 = 64 + 4 × 8 + 4", [64, 8, 1], [1, 4, 4], "144 (base 8)", GREEN, LGREEN);
  panel(260, 150, "2024 = 3 × 625 + 125 + 4 × 5 + 4", [625, 125, 25, 5, 1], [3, 1, 0, 4, 4], "31044 (base 5)", ORANGE, LORANGE);
  return sb.build();
}

// ───────────── weights in powers of 2 ─────────────
function weights(): Scene {
  const sb = new SceneBuilder(520, 336, "Weights of 1, 2, 4 and 8 kg can balance any load from 1 to 15 kg");
  const cy = 90;
  sb.poly([[260, cy + 10], [240, cy + 160], [280, cy + 160]], { fill: "#cbd5e1", stroke: GREY, sw: 2 });
  sb.line(110, cy, 410, cy, { stroke: DARK, sw: 5, decor: true });
  sb.circle(260, cy, 8, { fill: GREY });
  // left pan: the load
  const pan = (bx: number) => {
    sb.line(bx, cy, bx - 58, cy + 36, { stroke: GREY, sw: 1.8, decor: true }); sb.line(bx, cy, bx + 58, cy + 36, { stroke: GREY, sw: 1.8, decor: true });
    sb.line(bx - 58, cy + 36, bx - 58, cy + 92, { stroke: GREY, sw: 1.8, decor: true }); sb.line(bx + 58, cy + 36, bx + 58, cy + 92, { stroke: GREY, sw: 1.8, decor: true });
    sb.rect(bx - 66, cy + 92, 132, 8, { rx: 4, fill: DARK });
  };
  pan(110); pan(410);
  sb.rect(80, cy + 42, 60, 50, { rx: 6, fill: LORANGE, stroke: ORANGE, sw: 2.4 });
  sb.text(110, cy + 74, "13 kg", { size: 14, fill: ORANGE });
  [[8, 40, BLUE, LBLUE], [4, 32, GREEN, LGREEN], [1, 26, PURPLE, LPURPLE]].forEach(([v, s, col, tint], i) => {
    const sz = s as number, x = [358, 402, 438][i];
    sb.rect(x, cy + 92 - sz, sz, sz, { rx: 4, fill: tint as string, stroke: col as string, sw: 2 });
    sb.text(x + sz / 2, cy + 92 - sz / 2 + 4, `${v}`, { size: 12, fill: col as string });
  });
  sb.text(260, 20, "Balanced", { size: 14, fill: GREEN });
  sb.text(260, 272, "13 = 8 + 4 + 1 = 1101 in base 2", { size: 15, fill: INK });
  sb.text(260, 296, "Use the 8 kg, 4 kg and 1 kg weights; the 2 kg weight is not used", { size: 12.5, fill: GREY, bold: false });
  sb.text(260, 320, "Each weight is used once or not at all: that is a base-2 numeral", { size: 12.5, fill: GREEN, bold: false });
  return sb.build();
}

export const SN_DIAGRAMS_2: Record<string, () => Scene> = {
  sn_egy_symbols: egySymbols,
  sn_egy_read: egyRead,
  sn_egy_add: egyAdd,
  sn_times10: times10,
  sn_base5_symbols: base5Symbols,
  sn_base5_numbers: base5Numbers,
  sn_base5_add: base5Add,
  sn_base4: base4,
  sn_abacus: abacus,
  sn_abacus_sum: abacusSum,
  sn_meso_symbols: mesoSymbols,
  sn_meso_numbers: mesoNumbers,
  sn_meso_blank: mesoBlank,
  sn_meso_same: mesoSame,
  sn_maya_symbols: mayaSymbols,
  sn_maya_numbers: mayaNumbers,
  sn_rods: rods,
  sn_rods_numbers: rodsNumbers,
  sn_hindu_place: hinduPlace,
  sn_evolution: evolution,
  sn_convert: convert,
  sn_weights: weights,
};
