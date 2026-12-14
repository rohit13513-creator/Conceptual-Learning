import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LYELLOW, YELLOW } from "./harmKit";
import { chip } from "./dmDiagrams";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class IX Maths "Introduction to Linear Polynomials" (Ganita Manjari, Part I, Chapter 2).
// Powers are written ^{..}. Names and captions sit below a picture, never over it.

/** a coordinate plane: origin at (ox, oy) in the picture, u pixels per unit; returns a function that maps (x, y) to picture coordinates */
function plane(sb: SceneBuilder, ox: number, oy: number, u: number, xr: [number, number], yr: [number, number], tick = 1) {
  const X = (x: number) => ox + x * u, Y = (y: number) => oy - y * u;
  for (let x = Math.ceil(xr[0]); x <= xr[1]; x += tick) sb.line(X(x), oy - 3, X(x), oy + 3, { stroke: GREY, sw: 1.4 });
  for (let y = Math.ceil(yr[0]); y <= yr[1]; y += tick) sb.line(ox - 3, Y(y), ox + 3, Y(y), { stroke: GREY, sw: 1.4 });
  sb.arrow(X(xr[0]) - 6, oy, X(xr[1]) + 10, oy, { stroke: GREY, sw: 1.6 });
  sb.arrow(ox, Y(yr[0]) + 6, ox, Y(yr[1]) - 10, { stroke: GREY, sw: 1.6 });
  for (let x = Math.ceil(xr[0]); x <= xr[1]; x += tick) if (x !== 0) sb.text(X(x), oy + 14, String(x).replace("-", "−"), { size: 10, fill: GREY, bold: false });
  for (let y = Math.ceil(yr[0]); y <= yr[1]; y += tick) if (y !== 0) sb.text(ox - 8, Y(y) + 4, String(y).replace("-", "−"), { size: 10, fill: GREY, anchor: "end", bold: false });
  sb.text(X(xr[1]) + 8, oy + 14, "x", { size: 12, fill: GREY });
  sb.text(ox + 10, Y(yr[1]) - 4, "y", { size: 12, fill: GREY });
  return { X, Y };
}

// ───────────── parts of an expression ─────────────
function expr(): Scene {
  const sb = new SceneBuilder(520, 190, "The parts of the expression 4x + 5y + 3");
  chip(sb, 150, 8, 220, 40, "4x + 5y + 3", PURPLE, LPURPLE, 20);
  const rows: [string, string, string][] = [
    ["Terms", "4x, 5y and 3", BLUE], ["Variables", "x and y", GREEN], ["Coefficients", "4 (of x) and 5 (of y)", ORANGE], ["Constant term", "3", RED],
  ];
  rows.forEach(([a, b, col], i) => {
    sb.text(130, 76 + i * 28, a, { size: 14, fill: col, anchor: "end" });
    sb.text(144, 76 + i * 28, b, { size: 14, fill: INK, anchor: "start", bold: false });
  });
  return sb.build();
}

// ───────────── degree names ─────────────
function poly(): Scene {
  const sb = new SceneBuilder(520, 180, "Polynomials are named by their degree");
  const items: [string, string, string, string, string][] = [
    ["3", "Cubic", "5y^{3} + y^{2} + 2y − 1", PURPLE, LPURPLE], ["2", "Quadratic", "x^{2} + 5x + 1", BLUE, LBLUE],
    ["1", "Linear", "3z + 7", GREEN, LGREEN], ["0", "Constant", "8 = 8x^{0}", ORANGE, LORANGE],
  ];
  items.forEach(([d, n, e, col, tint], i) => {
    const x = 10 + i * 128;
    chip(sb, x, 10, 118, 36, `degree ${d}`, col, tint, 14);
    sb.text(x + 59, 74, n, { size: 14, fill: col });
    sb.text(x + 59, 100, e, { size: 12, fill: INK, bold: false });
  });
  sb.text(260, 150, "The degree is the highest power of the variable", { size: 13, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── input-output process ─────────────
function func(): Scene {
  const sb = new SceneBuilder(520, 214, "The process 2x + 3 gives one output for each input");
  const rows: [number, string][] = [[4, "11"], [-6, "−9"]];
  sb.rect(190, 20, 140, 60, { fill: LPURPLE, stroke: PURPLE, sw: 2.4, rx: 10 });
  sb.text(260, 56, "2x + 3", { size: 22, fill: PURPLE });
  sb.text(260, 98, "the process", { size: 12, fill: PURPLE, bold: false });
  rows.forEach(([x, y], i) => {
    const yy = 130 + i * 40;
    chip(sb, 30, yy - 16, 110, 32, `input x = ${String(x).replace("-", "−")}`, BLUE, LBLUE, 13);
    sb.arrow(146, yy, 220, yy, { stroke: GREY, sw: 2 });
    sb.text(260, yy + 5, `2 × ${x < 0 ? "(−6)" : "4"} + 3`, { size: 13, fill: INK, bold: false });
    sb.arrow(300, yy, 374, yy, { stroke: GREY, sw: 2 });
    chip(sb, 380, yy - 16, 110, 32, `output ${y}`, GREEN, LGREEN, 13);
  });
  return sb.build();
}

// ───────────── tiles pattern ─────────────
function tiles(): Scene {
  const sb = new SceneBuilder(520, 214, "A growing pattern of square tiles: stage n has 2n − 1 tiles");
  const s = 16;
  let x = 24;
  for (let n = 1; n <= 4; n++) {
    const cnt = 2 * n - 1;
    // an L-shaped stage: a row of n and a column of n − 1 above its left end
    for (let i = 0; i < n; i++) sb.rect(x + i * s, 100, s, s, { fill: LGREEN, stroke: GREEN, sw: 1.8 });
    for (let j = 1; j < n; j++) sb.rect(x, 100 - j * s, s, s, { fill: LORANGE, stroke: ORANGE, sw: 1.8 });
    sb.text(x + (n * s) / 2, 140, `stage ${n}`, { size: 12, fill: INK });
    sb.text(x + (n * s) / 2, 158, `${cnt} tiles`, { size: 12, fill: BLUE, bold: false });
    x += n * s + 54;
  }
  sb.text(260, 194, "Each stage adds 2 tiles, so the rule is 2n − 1", { size: 13, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── growth and decay ─────────────
function growth(): Scene {
  const sb = new SceneBuilder(520, 240, "Linear growth rises by a fixed amount, linear decay falls by a fixed amount");
  const gx = 20, gy = 200, w = 220, h = 140;
  sb.text(gx + w / 2, 24, "Growth: C = 100 + 60d", { size: 14, fill: GREEN });
  sb.text(gx + w / 2 + 250, 24, "Decay: h = 3 − 0.5t", { size: 14, fill: RED });
  for (const [x0, up] of [[gx, true], [gx + 250, false]] as const) {
    sb.arrow(x0, gy, x0 + w, gy, { stroke: GREY, sw: 1.6 });
    sb.arrow(x0, gy, x0, gy - h, { stroke: GREY, sw: 1.6 });
    for (let i = 0; i < 6; i++) {
      const px = x0 + 20 + i * 36, py = up ? gy - 20 - i * 20 : gy - 110 + i * 16;
      sb.circle(px, py, 4.5, { fill: up ? GREEN : RED, stroke: "#ffffff", sw: 1 });
      if (i < 5) sb.line(px, py, px + 36, up ? py - 20 : py + 16, { stroke: up ? GREEN : RED, sw: 2 });
    }
  }
  sb.text(gx + w / 2, 224, "100, 160, 220, 280, 340, 400", { size: 12, fill: INK, bold: false });
  sb.text(gx + w / 2 + 250, 224, "3, 2.5, 2, 1.5, 1", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── graph of y = 2x + 1 ─────────────
function graph1(): Scene {
  const sb = new SceneBuilder(520, 270, "The line y = 2x + 1 through A (0, 1) and B (3, 7)");
  const { X, Y } = plane(sb, 120, 220, 24, [-4, 4], [-1, 8]);
  sb.line(X(-1), Y(-1), X(3.4), Y(7.8), { stroke: BLUE, sw: 2.6 });
  for (const [x, y, n, dx, dy] of [[0, 1, "A (0, 1)", 8, 4], [3, 7, "B (3, 7)", 10, 0]] as const) {
    sb.circle(X(x), Y(y), 5, { fill: ORANGE, stroke: "#ffffff", sw: 1.5 });
    sb.text(X(x) + dx, Y(y) + dy, n, { size: 12, fill: ORANGE, anchor: "start" });
  }
  sb.text(400, 60, "y = 2x + 1", { size: 16, fill: BLUE });
  sb.text(400, 100, "x = 0 gives y = 1", { size: 13, fill: INK, bold: false });
  sb.text(400, 124, "x = 3 gives y = 7", { size: 13, fill: INK, bold: false });
  sb.text(400, 160, "(7, 15) lies on it:", { size: 13, fill: GREEN });
  sb.text(400, 182, "2 × 7 + 1 = 15", { size: 13, fill: GREEN, bold: false });
  return sb.build();
}

// ───────────── lines through the origin ─────────────
function origin(): Scene {
  const sb = new SceneBuilder(520, 290, "Lines y = ax through the origin: the larger the slope, the steeper the line");
  const { X, Y } = plane(sb, 190, 150, 22, [-6, 6], [-6, 6], 2);
  const L: [number, string, string][] = [[3, "y = 3x", RED], [1, "y = x", GREEN], [0.5, "y = 0.5x", BLUE], [-1, "y = −x", ORANGE], [-2, "y = −2x", PURPLE]];
  L.forEach(([a, n, col]) => {
    const x2 = Math.min(6, 6 / Math.max(1, Math.abs(a)));
    sb.line(X(-x2), Y(-a * x2), X(x2), Y(a * x2), { stroke: col, sw: 2.4 });
  });
  sb.text(X(2.1) + 6, Y(6.4), "y = 3x", { size: 12, fill: RED, anchor: "start" });
  sb.text(X(6) + 6, Y(5.8), "y = x", { size: 12, fill: GREEN, anchor: "start" });
  sb.text(X(6) + 6, Y(2.8), "y = 0.5x", { size: 12, fill: BLUE, anchor: "start" });
  sb.text(X(-6) - 6, Y(5.8), "y = −x", { size: 12, fill: ORANGE, anchor: "end" });
  sb.text(X(-3) - 6, Y(6.3), "y = −2x", { size: 12, fill: PURPLE, anchor: "end" });
  sb.text(445, 70, "a > 0: rises", { size: 13, fill: GREEN });
  sb.text(445, 94, "(growth)", { size: 12, fill: GREEN, bold: false });
  sb.text(445, 130, "a < 0: falls", { size: 13, fill: RED });
  sb.text(445, 154, "(decay)", { size: 12, fill: RED, bold: false });
  return sb.build();
}

// ───────────── slope and intercept ─────────────
function parallel(): Scene {
  const sb = new SceneBuilder(520, 270, "Parallel lines with slope 2 and different y-intercepts");
  const { X, Y } = plane(sb, 150, 160, 22, [-5, 5], [-4, 6], 1);
  const lines: [number, string, string][] = [[-1, "y = 2x − 1", BLUE], [1, "y = 2x + 1", GREEN], [3, "y = 2x + 3", RED]];
  lines.forEach(([b, n, col]) => {
    sb.line(X(-1.5), Y(-3 + b), X(1.5), Y(3 + b), { stroke: col, sw: 2.4 });
    sb.circle(X(0), Y(b), 4.5, { fill: col, stroke: "#ffffff", sw: 1.2 });
    sb.text(X(1.6), Y(3 + b) + 4, n, { size: 12, fill: col, anchor: "start" });
  });
  sb.text(430, 60, "same slope 2", { size: 14, fill: INK });
  sb.text(430, 84, "different b", { size: 14, fill: INK });
  sb.text(430, 120, "the lines are", { size: 13, fill: PURPLE, bold: false });
  sb.text(430, 140, "parallel", { size: 13, fill: PURPLE });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Expressions", col: "#b45309", tint: "#fef3c7", leaves: ["Terms and coefficients", "Variable and constant", "Product terms"] },
    { n: "2", t: "Polynomials", col: "#2563eb", tint: "#dbeafe", leaves: ["Degree is highest power", "Cubic, quadratic, linear", "Missing power: coefficient 0"] },
    { n: "3", t: "Linear polynomial", col: "#0f766e", tint: "#ccfbf1", leaves: ["Form ax + b", "Constant difference", "Input-output process"] },
    { n: "4", t: "Patterns", col: "#15803d", tint: "#dcfce7", leaves: ["nth term linear in n", "Tiles: 2n − 1", "Fare, balance, savings"] },
    { n: "5", t: "Growth and decay", col: "#7c3aed", tint: "#ede9fe", leaves: ["Growth: a positive", "Decay: a negative", "Tables of values"] },
    { n: "6", t: "y = ax + b", col: "#c2410c", tint: "#ffedd5", leaves: ["Two readings give a, b", "a: rate of change", "b: fixed amount"] },
    { n: "7", t: "Graphs", col: "#b91c1c", tint: "#fee2e2", leaves: ["Two points draw the line", "y = ax through origin", "Slope and y-intercept"] },
    { n: "8", t: "Parallel lines", col: "#a21caf", tint: "#fae8ff", leaves: ["Same slope, different b", "Make y the subject", "Collinear points"] },
  ];
  return mindMapScene("Linear Polynomials: the whole chapter", ["LINEAR", "POLYNOMIALS", "ONE PAGE"], brs, [
    ["Name the degree", "before you name", "the polynomial", "#2563eb"],
    ["Two points", "are enough to find", "a and b", "#7c3aed"],
    ["Equal slopes", "mean parallel", "lines", "#c2410c"],
  ]);
}

export const LP_DIAGRAMS: Record<string, () => Scene> = {
  lp_expr: expr, lp_poly: poly, lp_func: func, lp_tiles: tiles, lp_growth: growth, lp_graph1: graph1, lp_origin: origin, lp_parallel: parallel, lp_mindmap: mindMap,
};
void [LRED, LYELLOW, YELLOW];
