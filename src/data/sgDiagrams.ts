import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, LGREEN, LBLUE, LORANGE, LPURPLE, LYELLOW } from "./harmKit";
import { chip } from "./dmDiagrams";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class IX Maths "Predicting What Comes Next: Exploring Sequences and Progressions" (Ganita Manjari, Part I, Chapter 8).
// Names and captions sit below a picture, never over it.

type P = [number, number];
const dot = (sb: SceneBuilder, x: number, y: number, col: string, r = 4.5) => sb.circle(x, y, r, { fill: col, stroke: "#ffffff", sw: 1 });

// ───────────── triangular and square numbers ─────────────
function tri(): Scene {
  const sb = new SceneBuilder(520, 290, "Triangular numbers 1, 3, 6, 10, 15 and square numbers 1, 4, 9, 16, 25 as dots");
  const u = 14;
  let x = 24;
  for (let n = 1; n <= 5; n++) {
    for (let row = 1; row <= n; row++) for (let i = 0; i < row; i++) dot(sb, x + i * u + ((n - row) * u) / 2, 40 + (row - 1) * u + (5 - n) * u, BLUE, 5);
    sb.text(x + ((n - 1) * u) / 2, 126, String((n * (n + 1)) / 2), { size: 13, fill: BLUE });
    x += n * u + 38;
  }
  sb.text(470, 70, "triangular", { size: 12, fill: BLUE });
  x = 24;
  const cols = [GREEN, ORANGE, PURPLE, RED, INK];
  for (let n = 1; n <= 5; n++) {
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) dot(sb, x + c * u, 228 - r * u, cols[Math.max(r, c)], 5);
    sb.text(x + ((n - 1) * u) / 2, 250, String(n * n), { size: 13, fill: GREEN });
    x += n * u + 38;
  }
  sb.text(470, 200, "square", { size: 12, fill: GREEN });
  sb.text(260, 280, "Each new L-shaped layer of a square is the next odd number.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── growing pattern of squares: 1, 5, 9, 13 ─────────────
function squares(): Scene {
  const sb = new SceneBuilder(520, 220, "A growing pattern of squares: 1, 5, 9, 13");
  const s = 16, cx = [50, 145, 265, 420], cy = 90;
  for (let k = 0; k < 4; k++) {
    const sq = (dx: number, dy: number, col: string) => sb.rect(cx[k] + dx * s - s / 2, cy + dy * s - s / 2, s, s, { fill: col, stroke: BLUE, sw: 1.4 });
    sq(0, 0, LORANGE);
    for (let i = 1; i <= k; i++) for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) sq(dx * i, dy * i, LBLUE);
    sb.text(cx[k], 165, `Stage ${k + 1}`, { size: 12, fill: INK });
    sb.text(cx[k], 182, String(4 * (k + 1) - 3), { size: 14, fill: BLUE });
  }
  sb.text(260, 208, "4 squares are added at the corners each time: t_{n} = 4n − 3", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── AP on a line, GP on a curve ─────────────
function line(): Scene {
  const sb = new SceneBuilder(520, 270, "Points of an AP lie on a straight line; points of a GP do not");
  const panel = (ox: number, title: string, vals: number[], col: string, straight: boolean) => {
    const oy = 200, ux = 34, uy = 9;
    sb.arrow(ox, oy, ox + 205, oy, { stroke: GREY, sw: 1.6 });
    sb.arrow(ox, oy, ox, 30, { stroke: GREY, sw: 1.6 });
    const pts: P[] = vals.map((v, i) => [ox + (i + 1) * ux, oy - v * uy]);
    sb.poly(pts, { close: false, fill: "none", stroke: col, sw: 1.6, dash: straight ? undefined : "4 4" });
    pts.forEach((p) => dot(sb, p[0], p[1], col));
    vals.forEach((_v, i) => sb.text(ox + (i + 1) * ux, oy + 16, String(i + 1), { size: 10, fill: GREY, bold: false }));
    sb.text(ox + 105, 238, title, { size: 13, fill: col });
    sb.text(ox + 214, oy + 4, "n", { size: 12, fill: GREY });
    sb.text(ox - 8, 36, "t_{n}", { size: 12, fill: GREY, anchor: "end" });
  };
  panel(40, "AP: 2, 5, 8, 11, 14", [2, 5, 8, 11, 14], GREEN, true);
  panel(295, "GP: 1, 2, 4, 8, 16", [1, 2, 4, 8, 16], ORANGE, false);
  sb.text(260, 262, "An AP grows by equal steps; a GP grows by equal ratios.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── the reversal method ─────────────
function reversal(): Scene {
  const sb = new SceneBuilder(520, 250, "Two copies of 1 + 2 + ... + 6 make a rectangle of 6 by 7 dots");
  const u = 24, x0 = 150, y0 = 26;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) dot(sb, x0 + c * u, y0 + r * u, c <= r ? BLUE : ORANGE, 7);
  sb.text(70, 90, "6 rows", { size: 12, fill: INK });
  sb.text(x0 + 3 * u, y0 + 6 * u + 2, "7 in each row", { size: 12, fill: INK });
  sb.text(420, 70, "1 + 2 + ... + 6", { size: 12, fill: BLUE });
  sb.text(420, 110, "and again", { size: 12, fill: ORANGE });
  sb.text(260, 215, "2 × (1 + 2 + ... + 6) = 6 × 7", { size: 14, fill: INK });
  sb.text(260, 238, "so 1 + 2 + ... + 6 = 21", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── doubling squares: 3, 6, 12, 24 ─────────────
function gpSquares(): Scene {
  const sb = new SceneBuilder(520, 200, "A doubling pattern of squares: 3, 6, 12, 24");
  const s = 13;
  const shapes: [number, number, number][] = [[3, 1, 30], [3, 2, 105], [6, 2, 195], [6, 4, 320]];
  shapes.forEach(([c, r, x], k) => {
    for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) sb.rect(x + i * s, 110 - (j + 1) * s, s, s, { fill: LGREEN, stroke: GREEN, sw: 1.4 });
    sb.text(x + (c * s) / 2, 134, `Stage ${k + 1}`, { size: 12, fill: INK });
    sb.text(x + (c * s) / 2, 152, String(c * r), { size: 14, fill: GREEN });
  });
  sb.text(260, 186, "Each stage is twice the one before: t_{n} = 3 × 2^{n−1}", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── Sierpiński triangle ─────────────
function sier(): Scene {
  const sb = new SceneBuilder(520, 210, "Stages 0 to 3 of the Sierpiński triangle");
  const draw = (a: P, b: P, c: P, n: number) => {
    if (n === 0) { sb.poly([a, b, c], { close: true, fill: INK, stroke: INK, sw: 0.6 }); return; }
    const m = (p: P, q: P): P => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    draw(a, m(a, b), m(a, c), n - 1);
    draw(m(a, b), b, m(b, c), n - 1);
    draw(m(a, c), m(b, c), c, n - 1);
  };
  for (let n = 0; n < 4; n++) {
    const x = 15 + n * 128;
    draw([x, 140], [x + 108, 140], [x + 54, 46], n);
    sb.text(x + 54, 162, `Stage ${n}`, { size: 12, fill: INK });
    sb.text(x + 54, 179, `${3 ** n} black`, { size: 12, fill: PURPLE });
  }
  sb.text(260, 202, "Number of black triangles: 1, 3, 9, 27. Black area: 1, 0.75, 0.5625, 0.42.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── bouncing ball ─────────────
function bounce(): Scene {
  const sb = new SceneBuilder(520, 270, "A ball dropped from 24 ft rises to three quarters of the earlier height each time");
  const base = 215, k = 7;
  const hs = [24, 18, 13.5, 10.13, 7.59, 5.7, 4.27, 3.2];
  sb.line(20, base, 500, base, { stroke: GREY, sw: 2 });
  hs.forEach((h, i) => {
    const x = 45 + i * 62;
    sb.line(x, base, x, base - h * k, { stroke: i === 7 ? RED : BLUE, sw: 2, dash: "4 4" });
    dot(sb, x, base - h * k, i === 7 ? RED : BLUE, 7);
    sb.text(x, base + 17, String(h), { size: 11, fill: i === 7 ? RED : BLUE });
  });
  sb.line(20, base - 4 * k, 500, base - 4 * k, { stroke: ORANGE, sw: 1.4, dash: "6 4" });
  sb.text(505, base - 4 * k - 5, "4 ft", { size: 11, fill: ORANGE });
  sb.text(260, 252, "start 24 ft, then the height after each bounce, in feet", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── Sierpiński carpet ─────────────
function carpet(): Scene {
  const sb = new SceneBuilder(520, 205, "Stages 0, 1 and 2 of the Sierpiński carpet");
  const draw = (x: number, y: number, s: number, n: number) => {
    if (n === 0) { sb.rect(x, y, s, s, { fill: RED, stroke: "#ffffff", sw: 0.5 }); return; }
    const t = s / 3;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (!(i === 1 && j === 1)) draw(x + i * t, y + j * t, t, n - 1);
  };
  [0, 1, 2].forEach((n) => {
    const x = 50 + n * 165;
    draw(x, 20, 108, n);
    sb.text(x + 54, 148, `Stage ${n}`, { size: 12, fill: INK });
    sb.text(x + 54, 166, `${8 ** n} red`, { size: 12, fill: RED });
  });
  sb.text(260, 196, "Red squares: 1, 8, 64. Red area: 1, 8 of 9 parts, 64 of 81 parts.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── formulas ─────────────
function formulas(): Scene {
  const sb = new SceneBuilder(520, 250, "The formulas for sequences, APs and GPs");
  chip(sb, 10, 16, 245, 44, "AP: t_{n} = a + (n − 1)d", BLUE, LBLUE, 13);
  chip(sb, 265, 16, 245, 44, "GP: t_{n} = ar^{n−1}", GREEN, LGREEN, 13);
  chip(sb, 10, 74, 245, 44, "AP: add d each time", BLUE, LBLUE, 13);
  chip(sb, 265, 74, 245, 44, "GP: multiply by r each time", GREEN, LGREEN, 13);
  chip(sb, 10, 132, 245, 44, "S_{n} = n(n + 1) ÷ 2", ORANGE, LYELLOW, 13);
  chip(sb, 265, 132, 245, 44, "Terms of an AP: (l − a) ÷ d + 1", ORANGE, LORANGE, 12);
  chip(sb, 10, 190, 245, 44, "AP: 2y = x + z", PURPLE, LPURPLE, 13);
  chip(sb, 265, 190, 245, 44, "GP: y^{2} = xz", PURPLE, LPURPLE, 13);
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Sequences", col: "#b45309", tint: "#fef3c7", leaves: ["Ordered list of numbers", "Triangular and square", "Finite or infinite"] },
    { n: "2", t: "Explicit rule", col: "#2563eb", tint: "#dbeafe", leaves: ["t_{n} from the position n", "Find any term at once", "Is a number a term?"] },
    { n: "3", t: "Recursive rule", col: "#0f766e", tint: "#ccfbf1", leaves: ["From earlier terms", "Needs starting terms", "Virahanka-Fibonacci"] },
    { n: "4", t: "AP", col: "#15803d", tint: "#dcfce7", leaves: ["Constant difference d", "t_{n} = a + (n − 1)d", "Points on a line"] },
    { n: "5", t: "Sum", col: "#7c3aed", tint: "#ede9fe", leaves: ["Write it backwards too", "S_{n} = n(n + 1) ÷ 2", "Triangular numbers"] },
    { n: "6", t: "GP", col: "#c2410c", tint: "#ffedd5", leaves: ["Constant ratio r", "t_{n} = ar^{n−1}", "Grows or shrinks fast"] },
    { n: "7", t: "Fractals", col: "#b91c1c", tint: "#fee2e2", leaves: ["Sierpiński triangle", "Sierpiński carpet", "Area goes to 0"] },
    { n: "8", t: "Quick results", col: "#a21caf", tint: "#fae8ff", leaves: ["AP sum: n ÷ 2 (first + last)", "Odd numbers sum: n^{2}", "1 + 2 + 4 ... = 2^{n} − 1"] },
  ];
  return mindMapScene("Sequences: the whole chapter", ["SEQUENCES", "AP AND GP", "ONE PAGE"], brs, [
    ["AP", "has a constant", "difference", "#2563eb"],
    ["GP", "has a constant", "ratio", "#7c3aed"],
    ["A term", "needs n to be a", "natural number", "#c2410c"],
  ]);
}

export const SG_DIAGRAMS: Record<string, () => Scene> = {
  sg_tri: tri, sg_squares: squares, sg_line: line, sg_reversal: reversal, sg_gpsquares: gpSquares, sg_sier: sier, sg_bounce: bounce, sg_carpet: carpet, sg_formulas: formulas, sg_mindmap: mindMap,
};
