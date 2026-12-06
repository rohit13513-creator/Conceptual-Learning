import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE } from "./harmKit";

// Pictures for Class VIII Maths "Power Play" (Ganita Prakash, Part I, Chapter 2). Powers are written as ^{..}.

const PURPLE = "#7c3aed", TEAL = "#0f766e";

// ── paper folding ──
function foldFirst(): Scene {
  const sb = new SceneBuilder(480, 262, "Every fold doubles the thickness");
  const base = 206, unit = 2.5;
  sb.line(30, base, 462, base, { sw: 1.6 });
  for (let n = 0; n <= 6; n++) {
    const x = 50 + n * 60, layers = 2 ** n, h = Math.max(3, layers * unit);
    sb.rect(x, base - h, 36, h, { fill: n % 2 ? BLUE : "#60a5fa" });
    sb.text(x + 18, base - h - 8, `${(0.001 * layers).toFixed(3)} cm`, { size: 10.5 });
    sb.text(x + 18, base + 17, String(n), { size: 12.5 });
    sb.text(x + 18, base + 33, n === 0 ? "1 layer" : `2^{${n}} layers`, { size: 10.5, bold: false, fill: GREY });
  }
  sb.text(240, 256, "Number of folds", { size: 12, fill: GREY });
  return sb.build();
}

function foldGraph(): Scene {
  const sb = new SceneBuilder(500, 330, "Thickness of a 0.001 cm sheet (each grid line is 1000 times the one below)");
  const L = 78, R = 478, T = 20, B = 270;
  const X = (f: number) => L + (f / 48) * (R - L);
  const Y = (cm: number) => B - ((Math.log10(cm) + 3) / 14) * (B - T);
  const levels: [number, string][] = [[0.001, "0.001 cm"], [1, "1 cm"], [1000, "10 m"], [1e6, "10 km"], [1e9, "10,000 km"]];
  for (const [v, t] of levels) { sb.line(L, Y(v), R, Y(v), { stroke: "#e2e8f0", sw: 1, decor: true }); sb.text(L - 6, Y(v) + 4, t, { size: 10.5, anchor: "end", bold: false }); }
  sb.line(L, T, L, B, { sw: 1.6 }); sb.line(L, B, R, B, { sw: 1.6 });
  for (let f = 0; f <= 40; f += 10) { sb.line(X(f), B, X(f), B + 5, { sw: 1.2, decor: true }); sb.text(X(f), B + 19, String(f), { size: 11, bold: false }); }
  const pts: Pt[] = [];
  for (let f = 0; f <= 46; f += 2) pts.push([X(f), Y(0.001 * 2 ** f)]);
  sb.poly(pts, { close: false, stroke: BLUE, sw: 2.4, decor: true });
  const mark = (f: number, label: string, col: string, dx: number, dy: number, anchor: "start" | "end") => {
    const x = X(f), y = Y(0.001 * 2 ** f);
    sb.circle(x, y, 4.5, { fill: col });
    sb.text(x + dx, y + dy, label, { size: 11, fill: col, anchor });
  };
  mark(10, "10 folds: about 1 cm", GREEN, 8, 15, "start");
  mark(26, "26 folds: about 671 m", ORANGE, 8, 17, "start");
  mark(30, "30 folds: 10.7 km", PURPLE, -9, -5, "end");
  mark(46, "46 folds: past the Moon", RED, -10, -3, "end");
  sb.text((L + R) / 2, B + 40, "Number of folds", { size: 12, fill: GREY });
  return sb.build();
}

function baseExp(): Scene {
  const sb = new SceneBuilder(440, 170, "The two parts of an exponential form");
  sb.text(80, 98, "5", { size: 62, fill: BLUE });
  sb.text(114, 62, "4", { size: 32, fill: RED });
  sb.text(160, 90, "=", { size: 30 });
  sb.text(250, 90, "5 × 5 × 5 × 5", { size: 22 });
  sb.text(374, 90, "= 625", { size: 22 });
  sb.arrow(176, 30, 126, 50, { stroke: RED });
  sb.text(182, 32, "exponent (power): how many times", { size: 12.5, fill: RED, anchor: "start" });
  sb.arrow(80, 134, 80, 110, { stroke: BLUE });
  sb.text(60, 152, "base: the number multiplied", { size: 12.5, fill: BLUE, anchor: "start" });
  return sb.build();
}

// ── stones that shine ──
function stones(): Scene {
  const sb = new SceneBuilder(500, 250, "The stones that shine: every level multiplies by 3");
  sb.circle(160, 30, 11, { fill: RED });
  const d = [60, 160, 260];
  for (const x of d) {
    sb.line(160, 41, x, 81, { stroke: GREY, sw: 1.4, decor: true });
    sb.circle(x, 90, 9, { fill: ORANGE });
    for (const k of [-30, 0, 30]) { sb.line(x, 99, x + k, 143, { stroke: GREY, sw: 1.2, decor: true }); sb.circle(x + k, 150, 7, { fill: TEAL }); }
  }
  const rows: [number, string, string][] = [[34, "King: 1", INK], [94, "Daughters: 3 = 3^{1}", ORANGE], [154, "Baskets: 9 = 3^{2}", TEAL]];
  for (const [y, t, c] of rows) sb.text(320, y, t, { size: 13, fill: c, anchor: "start" });
  sb.text(250, 190, "Keys 3^{3} = 27,  Rooms 3^{4} = 81,  Tables 3^{5} = 243", { size: 13 });
  sb.text(250, 214, "Necklaces 3^{6} = 729,  Diamonds 3^{7} = 2187", { size: 13, fill: BLUE });
  sb.text(250, 238, "3^{7} = 3^{4} × 3^{3} = 81 × 27", { size: 13.5, fill: RED });
  return sb.build();
}

function powerOfPower(): Scene {
  const sb = new SceneBuilder(480, 210, "Six factors of 4, grouped in two ways");
  const row = (y: number, size: number, col: string, label: string) => {
    for (let i = 0; i < 6; i++) { const x = 40 + i * 44 + Math.floor(i / size) * 14; sb.rect(x, y, 34, 34, { rx: 6, fill: "#e0f2fe", stroke: col }); sb.text(x + 17, y + 23, "4", { size: 17 }); }
    for (let g = 0; g < 6 / size; g++) { const x = 40 + g * (size * 44 + 14) - 6; sb.rect(x, y - 6, size * 44 + 2, 46, { rx: 10, stroke: col, sw: 2 }); }
    sb.text(240, y + 64, label, { size: 14, fill: col });
  };
  row(20, 3, BLUE, "two groups of three:  4^{3} × 4^{3} = (4^{3})^{2}");
  row(118, 2, RED, "three groups of two:  4^{2} × 4^{2} × 4^{2} = (4^{2})^{3}");
  return sb.build();
}

function pond(): Scene {
  const sb = new SceneBuilder(480, 190, "The lotuses double every day");
  const draw = (cx: number, part: number, day: string, text: string) => {
    sb.circle(cx, 82, 62, { fill: "#bfdbfe", stroke: BLUE, sw: 2 });
    if (part >= 1) sb.circle(cx, 82, 55, { fill: "#f472b6" });
    else {
      const pts: Pt[] = [[cx, 82]];
      for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + (i / 24) * part * 2 * Math.PI; pts.push([cx + 55 * Math.cos(a), 82 + 55 * Math.sin(a)]); }
      sb.poly(pts, { fill: "#f472b6" });
    }
    sb.text(cx, 164, day, { size: 14 });
    sb.text(cx, 182, text, { size: 12.5, fill: GREY, bold: false });
  };
  draw(80, 0.25, "Day 28", "a quarter covered");
  draw(240, 0.5, "Day 29", "half covered");
  draw(400, 1, "Day 30", "fully covered");
  return sb.build();
}

// ── halving a line ──
function halving(): Scene {
  const sb = new SceneBuilder(480, 262, "Halving a line again and again");
  const rows: [string, number][] = [["2^{4} = 16 units", 16], ["2^{3} = 8 units", 8], ["2^{2} = 4 units", 4], ["2^{1} = 2 units", 2], ["2^{0} = 1 unit", 1], ["2^{−1} = half unit", 0.5]];
  rows.forEach(([t, v], i) => {
    const y = 26 + i * 40;
    sb.rect(28, y, v * 17, 18, { fill: i === 5 ? ORANGE : i === 4 ? GREEN : BLUE });
    sb.text(320, y + 14, t, { size: 14, anchor: "start" });
  });
  return sb.build();
}

// ── power lines ──
function powerLine(base: number, from: number, to: number, caption: string): () => Scene {
  return () => {
    const n = to - from + 1;
    const sb = new SceneBuilder(280, n * 30 + 24, caption);
    sb.line(120, 8, 120, n * 30 + 12, { sw: 2 });
    for (let e = to, i = 0; e >= from; e--, i++) {
      const y = 22 + i * 30;
      sb.line(112, y, 128, y, { sw: 2 });
      sb.text(104, y + 5, `${base}^{${e < 0 ? "−" + -e : e}}`, { size: 15, anchor: "end", fill: BLUE });
      const v = base ** Math.abs(e);
      const s = v.toLocaleString("en-IN");
      sb.text(138, y + 5, e < 0 ? `1 over ${s}` : s, { size: 14, anchor: "start" });
    }
    return sb.build();
  };
}

// ── combinations ──
function outfits(): Scene {
  const sb = new SceneBuilder(480, 168, "Every cap goes with every dress");
  const cols = [RED, GREEN, PURPLE];
  for (let c = 0; c < 3; c++) {
    const cx = 84 + c * 156;
    sb.text(cx, 20, `Cap ${c + 1}`, { size: 14, fill: cols[c] });
    for (let d = 0; d < 4; d++) {
      const x = cx - 62 + d * 32;
      sb.line(cx, 28, x + 13, 70, { stroke: GREY, sw: 1.3, decor: true });
      sb.rect(x, 72, 26, 36, { rx: 4, fill: cols[c] });
      sb.text(x + 13, 124, `D${d + 1}`, { size: 11.5 });
    }
  }
  sb.text(240, 154, "3 caps × 4 dresses = 12 outfits", { size: 14.5, fill: BLUE });
  return sb.build();
}

function lock(): Scene {
  const sb = new SceneBuilder(480, 150, "A 5-digit lock: 10 choices in every slot");
  for (let i = 0; i < 5; i++) {
    const x = 36 + i * 86;
    sb.rect(x, 30, 62, 62, { rx: 10, fill: "#fef3c7", stroke: ORANGE, sw: 2 });
    sb.text(x + 31, 69, "0 to 9", { size: 13 });
    sb.text(x + 31, 20, "10", { size: 14, fill: BLUE });
    if (i < 4) sb.text(x + 74, 66, "×", { size: 18 });
  }
  sb.text(240, 128, "10 × 10 × 10 × 10 × 10 = 10^{5} = 1,00,000 passwords", { size: 14, fill: RED });
  return sb.build();
}

// ── powers of ten ──
function placeValue(): Scene {
  const sb = new SceneBuilder(480, 150, "561.903 in powers of 10");
  const digits = ["5", "6", "1", "9", "0", "3"], pw = ["2", "1", "0", "−1", "−2", "−3"];
  digits.forEach((d, i) => {
    const x = 30 + i * 70 + (i > 2 ? 14 : 0);
    sb.rect(x, 18, 56, 56, { rx: 8, fill: i < 3 ? "#dbeafe" : "#dcfce7" });
    sb.text(x + 28, 56, d, { size: 28 });
    sb.text(x + 28, 104, `10^{${pw[i]}}`, { size: 16, fill: i < 3 ? BLUE : GREEN });
  });
  sb.circle(240, 66, 5, { fill: INK });
  sb.text(135, 134, "whole number part", { size: 12.5, fill: BLUE });
  sb.text(359, 134, "decimal part", { size: 12.5, fill: GREEN });
  return sb.build();
}

function standardForm(): Scene {
  const sb = new SceneBuilder(440, 172, "Moving the point: 5900 becomes 5.9 × 10^{3}");
  const xs = [90, 130, 170, 210];
  ["5", "9", "0", "0"].forEach((d, i) => sb.text(xs[i], 80, d, { size: 36 }));
  sb.circle(232, 80, 4, { fill: RED });
  for (let k = 0; k < 3; k++) {
    const a = 232 - k * 40, b = 232 - (k + 1) * 40;
    sb.curve([a, 94], [(a + b) / 2, 122], [b + 2, 94], { stroke: RED, sw: 1.8 });
    sb.text((a + b) / 2, 128, String(k + 1), { size: 13, fill: RED });
  }
  sb.circle(112, 80, 4, { fill: GREEN });
  sb.text(340, 76, "= 5.9 × 10^{3}", { size: 22, fill: BLUE });
  sb.text(220, 158, "3 places to the left, so the exponent is +3", { size: 13 });
  sb.text(220, 28, "first non-zero digit, then the point", { size: 12.5, fill: GREEN });
  return sb.build();
}

function planets(): Scene {
  const sb = new SceneBuilder(480, 140, "Distances from the Sun, drawn to scale");
  const X = (d: number) => 44 + (d / 1.4335e12) * 386;
  sb.line(X(0), 66, X(1.4335e12), 66, { sw: 2 });
  sb.circle(X(0), 66, 13, { fill: ORANGE });
  sb.circle(X(1.496e11), 66, 7, { fill: BLUE });
  sb.circle(X(1.4335e12), 66, 11, { fill: PURPLE });
  sb.text(X(0), 36, "Sun", { size: 13.5, fill: ORANGE });
  sb.text(X(1.496e11) + 6, 36, "Earth", { size: 13.5, fill: BLUE });
  sb.text(X(1.4335e12), 36, "Saturn", { size: 13.5, fill: PURPLE });
  sb.text(X(1.496e11), 102, "1.496 × 10^{11} m", { size: 12.5 });
  sb.text(X(1.4335e12) - 20, 102, "1.4335 × 10^{12} m", { size: 12.5 });
  sb.text(240, 128, "The Earth is only about a tenth of the way", { size: 12, fill: GREY });
  return sb.build();
}

function ladder(): Scene {
  const sb = new SceneBuilder(480, 190, "A ladder to the Moon with a step every 20 cm");
  sb.circle(52, 88, 38, { fill: "#3b82f6" });
  sb.text(52, 148, "Earth", { size: 13 });
  sb.circle(436, 88, 18, { fill: "#cbd5e1" });
  sb.text(436, 128, "Moon", { size: 13 });
  sb.line(90, 72, 272, 72, { sw: 2 }); sb.line(90, 104, 272, 104, { sw: 2 });
  for (let x = 110; x <= 260; x += 30) sb.line(x, 72, x, 104, { sw: 1.6 });
  for (let x = 292; x <= 400; x += 18) sb.circle(x, 88, 2, { fill: INK });
  sb.arrow(155, 56, 140, 56); sb.arrow(155, 56, 170, 56);
  sb.text(155, 42, "20 cm", { size: 12.5, fill: RED });
  sb.arrow(240, 166, 92, 166); sb.arrow(240, 166, 418, 166);
  sb.text(255, 157, "3,84,400 km", { size: 12.5 });
  sb.text(255, 22, "1,92,20,00,000 steps (but only 46 paper folds)", { size: 13, fill: BLUE });
  return sb.build();
}

function growth(): Scene {
  const sb = new SceneBuilder(480, 292, "Adding 20 each step against doubling each step");
  const L = 56, R = 456, T = 36, B = 242;
  const X = (n: number) => L + (n / 12) * (R - L), Y = (v: number) => B - (v / 4200) * (B - T);
  for (let v = 0; v <= 4000; v += 1000) { sb.line(L, Y(v), R, Y(v), { stroke: "#e2e8f0", sw: 1, decor: true }); sb.text(L - 6, Y(v) + 4, v.toLocaleString("en-IN"), { size: 10.5, anchor: "end", bold: false }); }
  sb.line(L, T, L, B, { sw: 1.6 }); sb.line(L, B, R, B, { sw: 1.6 });
  for (let n = 0; n <= 12; n += 2) sb.text(X(n), B + 18, String(n), { size: 11, bold: false });
  const lin: Pt[] = [], exp: Pt[] = [];
  for (let n = 0; n <= 12; n++) { lin.push([X(n), Y(20 * n)]); exp.push([X(n), Y(2 ** n)]); }
  sb.poly(lin, { close: false, stroke: GREEN, sw: 2.4, decor: true });
  sb.poly(exp, { close: false, stroke: RED, sw: 2.4, decor: true });
  sb.text(70, 18, "green: linear (20, 40, 60, …)", { size: 12, fill: GREEN, anchor: "start" });
  sb.text(456, 18, "red: doubling (1, 2, 4, …)", { size: 12, fill: RED, anchor: "end" });
  sb.text(396, Y(4096) + 26, "4096", { size: 12, fill: RED, anchor: "end" });
  sb.text(456, Y(240) - 10, "240", { size: 12, fill: GREEN, anchor: "end" });
  sb.text((L + R) / 2, B + 40, "Step number", { size: 12, fill: GREY });
  return sb.build();
}

function ladderOfTen(caption: string, rows: [string, string][], col: string, tint: string): () => Scene {
  return () => {
    const sb = new SceneBuilder(460, rows.length * 34 + 16, caption);
    rows.forEach(([p, t], i) => {
      const y = 10 + i * 34;
      sb.rect(16, y, 84, 28, { rx: 8, fill: col });
      sb.text(58, y + 19, p, { size: 15, fill: "#ffffff" });
      sb.rect(108, y, 336, 28, { rx: 8, fill: tint });
      sb.text(120, y + 19, t, { size: 12.5, anchor: "start" });
    });
    return sb.build();
  };
}

function names(): Scene {
  const sb = new SceneBuilder(480, 224, "Indian names go up in hundreds, international names in thousands");
  const ind: [string, string][] = [["Lakh", "5"], ["Crore", "7"], ["Arab", "9"], ["Kharab", "11"], ["Neel", "13"]];
  const intl: [string, string][] = [["Million", "6"], ["Billion", "9"], ["Trillion", "12"], ["Quadrillion", "15"]];
  const chain = (y: number, list: [string, string][], w: number, fill: string, step: string, col: string) => {
    const gap = (460 - list.length * w) / (list.length - 1);
    list.forEach(([n, p], i) => {
      const x = 10 + i * (w + gap);
      sb.rect(x, y, w, 48, { rx: 10, fill, stroke: col });
      sb.text(x + w / 2, y + 20, n, { size: 13 });
      sb.text(x + w / 2, y + 40, `10^{${p}}`, { size: 13, fill: col });
      if (i < list.length - 1) sb.arrow(x + w + 2, y + 24, x + w + gap - 2, y + 24, { stroke: col });
    });
    sb.text(240, y + 70, step, { size: 12.5, fill: col });
  };
  chain(18, ind, 70, "#fef3c7", "each step: × 100", "#b45309");
  chain(128, intl, 92, "#dbeafe", "each step: × 1000", "#1d4ed8");
  return sb.build();
}

function unitCycles(): Scene {
  const sb = new SceneBuilder(480, 190, "Units digits of powers repeat every 4 steps");
  const sets: [string, string[], string][] = [["Powers of 2", ["2", "4", "8", "6"], BLUE], ["Powers of 3", ["3", "9", "7", "1"], GREEN], ["Powers of 7", ["7", "9", "3", "1"], PURPLE], ["Powers of 8", ["8", "4", "2", "6"], RED]];
  sets.forEach(([t, d, col], i) => {
    const cx = 60 + i * 120, cy = 90, r = 40;
    sb.poly(Array.from({ length: 33 }, (_, k): Pt => [cx + r * Math.cos(k * Math.PI / 16), cy + r * Math.sin(k * Math.PI / 16)]), { stroke: col, sw: 2, dash: "4 4", decor: true });
    const at: Pt[] = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
    at.forEach(([x, y], k) => { sb.circle(x, y, 13, { fill: col }); sb.text(x, y + 5, d[k], { size: 14, fill: "#ffffff" }); });
    sb.text(cx, 168, t, { size: 13, fill: col });
  });
  sb.text(240, 22, "start at the top and go round clockwise", { size: 12, fill: GREY });
  return sb.build();
}

// ── mind map ──
function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Power Play: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Paper folding", col: "#b91c1c", tint: "#fee2e2", leaves: ["Thickness doubles every fold", "10 folds: 1024 times", "46 folds: past the Moon"] },
    { n: "2", t: "Exponential form", col: "#b45309", tint: "#fef3c7", leaves: ["n^{a}: n multiplied a times", "Base and exponent", "(−2)^{4} = 16, (−2)^{3} = −8"] },
    { n: "3", t: "Laws of exponents", col: "#2563eb", tint: "#dbeafe", leaves: ["n^{a} × n^{b} = n^{a+b}", "(n^{a})^{b} = n^{ab}", "m^{a} × n^{a} = (mn)^{a}"] },
    { n: "4", t: "Zero and negative", col: "#0f766e", tint: "#ccfbf1", leaves: ["n^{0} = 1, n not 0", "n^{−a} is 1 over n^{a}", "Power lines show both"] },
    { n: "5", t: "Combinations", col: "#15803d", tint: "#dcfce7", leaves: ["m ways and n ways: m × n", "5-digit lock: 10^{5}", "6 letters: 26^{6}"] },
    { n: "6", t: "Standard form", col: "#7c3aed", tint: "#ede9fe", leaves: ["x × 10^{y}, x from 1 to below 10", "Exponent tells the size", "Small numbers: negative y"] },
    { n: "7", t: "Growth", col: "#c2410c", tint: "#ffedd5", leaves: ["Linear: add each step", "Exponential: multiply", "Multiplying wins in the end"] },
    { n: "8", t: "Large numbers", col: "#a21caf", tint: "#fae8ff", leaves: ["Guess, then estimate", "Lakh 10^{5}, crore 10^{7}", "Googol 10^{100}"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 12, "POWER", { size: 30, fill: "#ffffff" }); sb.text(cx, cy + 26, "PLAY", { size: 28, fill: "#fbbf24" });
  const slots = [110, 300, 490, 680];
  const pw = 232, ph = 44, lw = 272, lh = 32, gap = 9, off = 300;
  const curve4 = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, col: string, w: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 28; i++) { const t = i / 28, m = 1 - t; pts.push([m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]); }
    sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "), pts, { stroke: col, sw: w });
  };
  brs.forEach((b, i) => {
    const rt = i < 4;
    const my = rt ? slots[i] : slots[7 - i];
    const mx = rt ? cx + off : cx - off;
    const an = Math.atan2(my - cy, mx - cx);
    const sx = cx + Math.cos(an) * 104, sy = cy + Math.sin(an) * 104;
    const ex = rt ? mx - pw / 2 : mx + pw / 2, ey = my;
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], b.col, 9);
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], "#ffffff", 2);
    sb.rect(mx - pw / 2, my - ph / 2, pw, ph, { rx: 22, fill: b.col, stroke: "#ffffff", sw: 3 });
    sb.circle(mx - pw / 2 + 24, my, 15, { fill: "#ffffff" }); sb.text(mx - pw / 2 + 24, my + 5.5, b.n, { size: 16, fill: b.col });
    sb.text(mx - pw / 2 + 46, my + 5, b.t, { size: 14, fill: "#ffffff", anchor: "start" });
    const total = b.leaves.length * lh + (b.leaves.length - 1) * gap;
    const lx = rt ? mx + pw / 2 + 26 : mx - pw / 2 - 26 - lw;
    const ly0 = my - total / 2;
    b.leaves.forEach((t, k) => {
      const y = ly0 + k * (lh + gap);
      const sxm = rt ? mx + pw / 2 : mx - pw / 2;
      sb.line(sxm, my, rt ? lx : lx + lw, y + lh / 2, { stroke: b.col, sw: 1.8 });
      sb.rect(lx, y, lw, lh, { rx: 16, fill: b.tint, stroke: b.col, sw: 1.8 });
      sb.text(lx + lw / 2, y + lh / 2 + 4.5, t, { size: 12.5, fill: INK });
    });
  });
  sb.text(cx, 800, "THREE THINGS TO REMEMBER", { size: 14, fill: GREY });
  const rules: [string, string, string, string][] = [
    ["Same base", "multiply: add exponents", "divide: subtract exponents", "#2563eb"],
    ["Adding is different", "2^{10} + 2^{10} = 2 × 2^{10} = 2^{11}", "exponents are never just added", "#b45309"],
    ["Brackets matter", "(−3)^{4} = 81", "−3^{4} = −81", "#7c3aed"],
  ];
  rules.forEach(([a, b2, c2, col], i) => {
    const x = 90 + i * 430;
    sb.rect(x, 820, 400, 100, { rx: 16, fill: "#ffffff", stroke: col, sw: 2.6 });
    sb.rect(x, 820, 400, 34, { rx: 16, fill: col });
    sb.text(x + 200, 843, a, { size: 14.5, fill: "#ffffff" });
    sb.text(x + 200, 878, b2, { size: 13.5, fill: INK }); sb.text(x + 200, 900, c2, { size: 12, fill: INK, bold: false });
  });
  return sb.build();
}

export const PP_DIAGRAMS: Record<string, () => Scene> = {
  pp_fold_first: foldFirst,
  pp_fold_graph: foldGraph,
  pp_base_exp: baseExp,
  pp_stones: stones,
  pp_power_power: powerOfPower,
  pp_pond: pond,
  pp_halving: halving,
  pp_line4: powerLine(4, -2, 8, "Power line for 4"),
  pp_line7: powerLine(7, -4, 7, "Power line for 7"),
  pp_outfits: outfits,
  pp_lock: lock,
  pp_place: placeValue,
  pp_standard: standardForm,
  pp_planets: planets,
  pp_ladder: ladder,
  pp_growth: growth,
  pp_living: ladderOfTen("Living things in powers of 10", [["10^{0}", "2 northern white rhinos"], ["10^{2}", "242 kakapo birds"], ["10^{5}", "about 4 lakh African elephants"], ["10^{9}", "8.2 billion human beings"], ["10^{12}", "about 3 trillion trees"], ["10^{14}", "about 110 trillion mosquitoes"], ["10^{16}", "about 20 quadrillion ants"]], GREEN, "#dcfce7"),
  pp_time: ladderOfTen("Time in powers of 10 seconds", [["10^{0} s", "1 second"], ["10^{2} s", "about 1.6 minutes"], ["10^{4} s", "about 2.7 hours"], ["10^{6} s", "about 11.57 days"], ["10^{7} s", "about 3.8 months"], ["10^{9} s", "about 31.7 years"], ["10^{11} s", "about 3,170 years"], ["10^{17} s", "about 3.17 billion years"]], BLUE, "#dbeafe"),
  pp_names: names,
  pp_units: unitCycles,
  pp_mindmap: mindMap,
};
