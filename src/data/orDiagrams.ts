import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LYELLOW, YELLOW } from "./harmKit";
import { chip } from "./dmDiagrams";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class IX Maths "Orienting Yourself: The Use of Coordinates" (Ganita Manjari, Part I, Chapter 1).
// Names and captions sit below a picture, never over it.

type P = [number, number];
const neg = (n: number) => String(n).replace("-", "−");

/** a coordinate plane: origin at (ox, oy) in the picture, u pixels per unit; returns functions that map (x, y) to picture coordinates */
function plane(sb: SceneBuilder, ox: number, oy: number, u: number, xr: [number, number], yr: [number, number], tick = 1, labels = true) {
  const X = (x: number) => ox + x * u, Y = (y: number) => oy - y * u;
  for (let x = Math.ceil(xr[0]); x <= xr[1]; x += tick) sb.line(X(x), oy - 3, X(x), oy + 3, { stroke: GREY, sw: 1.4 });
  for (let y = Math.ceil(yr[0]); y <= yr[1]; y += tick) sb.line(ox - 3, Y(y), ox + 3, Y(y), { stroke: GREY, sw: 1.4 });
  sb.arrow(X(xr[0]) - 6, oy, X(xr[1]) + 10, oy, { stroke: GREY, sw: 1.6 });
  sb.arrow(ox, Y(yr[0]) + 6, ox, Y(yr[1]) - 10, { stroke: GREY, sw: 1.6 });
  if (labels) {
    for (let x = Math.ceil(xr[0]); x <= xr[1]; x += tick) if (x !== 0) sb.text(X(x), oy + 15, neg(x), { size: 10, fill: GREY, bold: false });
    for (let y = Math.ceil(yr[0]); y <= yr[1]; y += tick) if (y !== 0) sb.text(ox - 8, Y(y) + 4, neg(y), { size: 10, fill: GREY, anchor: "end", bold: false });
  }
  sb.text(X(xr[1]) + 8, oy + 15, "x", { size: 12, fill: GREY });
  sb.text(ox + 10, Y(yr[1]) - 4, "y", { size: 12, fill: GREY });
  return { X, Y };
}
const dot = (sb: SceneBuilder, x: number, y: number, col: string, r = 4.5) => sb.circle(x, y, r, { fill: col, stroke: "#ffffff", sw: 1.4 });

// ───────────── Reiaan's room ─────────────
function room(): Scene {
  const sb = new SceneBuilder(520, 300, "Reiaan's bedroom and bathroom on a grid, 1 unit = 1 ft");
  const ox = 190, oy = 240, u = 22;
  const X = (x: number) => ox + x * u, Y = (y: number) => oy - y * u;
  sb.rect(X(0), Y(9), 12 * u, 9 * u, { fill: LYELLOW, stroke: ORANGE, sw: 2.6 });
  sb.rect(X(-6), Y(9), 6 * u, 9 * u, { fill: LBLUE, stroke: BLUE, sw: 2.6 });
  sb.rect(X(8), Y(9), 3 * u, 2 * u, { fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(X(9.5), Y(8) + 4, "table", { size: 11, fill: GREEN });
  sb.line(X(8), oy, X(11.5), oy, { stroke: "#ffffff", sw: 5 });
  sb.line(X(8), oy, X(11.5), oy, { stroke: RED, sw: 3.4 });
  sb.line(ox, Y(1.5), ox, Y(4), { stroke: "#ffffff", sw: 5 });
  sb.line(ox, Y(1.5), ox, Y(4), { stroke: PURPLE, sw: 3.4 });
  for (const [x, y, n, dx, dy, col] of [[8, 0, "D1 (8, 0)", -4, 20, RED], [11.5, 0, "R1 (11.5, 0)", 4, 20, RED], [0, 1.5, "B1 (0, 1.5)", 8, 4, PURPLE], [0, 4, "B2 (0, 4)", 8, 4, PURPLE]] as [number, number, string, number, number, string][]) {
    dot(sb, X(x), Y(y), col);
    sb.text(X(x) + dx, Y(y) + dy, n, { size: 11, fill: col, anchor: n.startsWith("D1") ? "end" : "start" });
  }
  sb.text(X(6), Y(4.5), "bedroom", { size: 14, fill: ORANGE });
  sb.text(X(-3), Y(6), "bathroom", { size: 13, fill: BLUE });
  dot(sb, ox, oy, INK, 3.5);
  sb.text(ox - 10, oy + 16, "O", { size: 12, fill: INK });
  sb.text(X(8), Y(9) - 8, "(8, 9)", { size: 10, fill: GREEN, bold: false });
  sb.text(X(11), Y(7) + 14, "(11, 7)", { size: 10, fill: GREEN, bold: false });
  sb.text(260, 292, "room door: 11.5 − 8 = 3.5 ft wide; bathroom door: 4 − 1.5 = 2.5 ft wide", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── axes and quadrants ─────────────
function axes(): Scene {
  const sb = new SceneBuilder(520, 270, "The x-axis, the y-axis and the four quadrants with points in each");
  const { X, Y } = plane(sb, 205, 135, 22, [-7, 7], [-5, 5], 1, false);
  sb.text(X(6.2), Y(4.4), "I", { size: 18, fill: GREEN });
  sb.text(X(-6.2), Y(4.4), "II", { size: 18, fill: BLUE });
  sb.text(X(-6.2), Y(-4.6), "III", { size: 18, fill: ORANGE });
  sb.text(X(6.2), Y(-4.6), "IV", { size: 18, fill: PURPLE });
  const pts: [number, number, string, string, number, number][] = [[3, 2, "(3, 2)", GREEN, 8, -4], [-5, 3, "Q (−5, 3)", BLUE, -8, -6], [-4, -1, "(−4, −1)", ORANGE, -8, 16], [3, -3, "S (3, −3)", PURPLE, 8, 14]];
  for (const [x, y, n, col, dx, dy] of pts) { dot(sb, X(x), Y(y), col); sb.text(X(x) + dx, Y(y) + dy, n, { size: 12, fill: col, anchor: dx < 0 ? "end" : "start" }); }
  sb.text(392, 70, "I: (+, +)", { size: 13, fill: GREEN, anchor: "start" });
  sb.text(392, 100, "II: (−, +)", { size: 13, fill: BLUE, anchor: "start" });
  sb.text(392, 130, "III: (−, −)", { size: 13, fill: ORANGE, anchor: "start" });
  sb.text(392, 160, "IV: (+, −)", { size: 13, fill: PURPLE, anchor: "start" });
  sb.text(392, 200, "origin O = (0, 0)", { size: 13, fill: INK, anchor: "start" });
  return sb.build();
}

// ───────────── distance ─────────────
function dist(): Scene {
  const sb = new SceneBuilder(520, 250, "The distance AD from the shifts along the axes: A (3, 4) to D (7, 1)");
  const { X, Y } = plane(sb, 40, 200, 26, [0, 8], [0, 6]);
  sb.poly([[X(3), Y(4)], [X(7), Y(4)], [X(7), Y(1)]], { fill: LBLUE, stroke: BLUE, sw: 2.4, close: true });
  sb.line(X(3), Y(4), X(7), Y(1), { stroke: RED, sw: 3 });
  dot(sb, X(3), Y(4), ORANGE); dot(sb, X(7), Y(1), ORANGE);
  sb.text(X(3) - 6, Y(4) - 8, "A (3, 4)", { size: 12, fill: ORANGE, anchor: "end" });
  sb.text(X(7) + 8, Y(1) + 16, "D (7, 1)", { size: 12, fill: ORANGE, anchor: "start" });
  sb.text(X(5), Y(4) - 8, "4", { size: 13, fill: BLUE });
  sb.text(X(7) + 12, Y(2.5) + 4, "3", { size: 13, fill: BLUE, anchor: "start" });
  sb.text(X(4.1), Y(2.0), "5", { size: 14, fill: RED });
  sb.text(400, 70, "x shift: 7 − 3 = 4", { size: 13, fill: INK });
  sb.text(400, 100, "y shift: 4 − 1 = 3", { size: 13, fill: INK });
  sb.text(400, 140, "AD = √(4² + 3²)", { size: 14, fill: RED });
  sb.text(400, 166, "= √25 = 5", { size: 14, fill: RED });
  return sb.build();
}

// ───────────── reflection ─────────────
function reflect(): Scene {
  const sb = new SceneBuilder(520, 290, "Triangle ADM and its reflection in the y-axis");
  const { X, Y } = plane(sb, 260, 205, 22, [-10, 10], [-2, 7], 2, false);
  const T: P[] = [[3, 4], [7, 1], [9, 6]];
  sb.poly(T.map(([x, y]) => [X(x), Y(y)] as P), { fill: LGREEN, stroke: GREEN, sw: 2.4, close: true });
  sb.poly(T.map(([x, y]) => [X(-x), Y(y)] as P), { fill: LORANGE, stroke: ORANGE, sw: 2.4, close: true });
  const nm = ["A", "D", "M"];
  T.forEach(([x, y], i) => {
    dot(sb, X(x), Y(y), GREEN, 3.6); dot(sb, X(-x), Y(y), ORANGE, 3.6);
    const o: [number, number][] = [[-9, -9], [10, 4], [9, -7]];
    sb.text(X(x) + o[i][0], Y(y) + o[i][1], nm[i], { size: 12, fill: GREEN, anchor: o[i][0] < 0 ? "end" : "start" });
    sb.text(X(-x) - o[i][0], Y(y) + o[i][1], nm[i] + "′", { size: 12, fill: ORANGE, anchor: o[i][0] < 0 ? "start" : "end" });
  });
  sb.text(260, 280, "(x, y) goes to (−x, y): lengths and angles stay the same", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── trisection points ─────────────
function trisect(): Scene {
  const sb = new SceneBuilder(520, 190, "P and Q trisect AB: each step is 4 across and 3 down");
  const xs = [50, 190, 330, 470];
  const labels = ["A (4, 7)", "P (8, 4)", "Q (12, 1)", "B (16, −2)"];
  const cols = [BLUE, GREEN, GREEN, BLUE];
  sb.line(xs[0], 70, xs[3], 70, { stroke: GREY, sw: 3 });
  xs.forEach((x, i) => { dot(sb, x, 70, cols[i], 6); sb.text(x, 48, labels[i], { size: 13, fill: cols[i] }); });
  for (let i = 0; i < 3; i++) sb.text((xs[i] + xs[i + 1]) / 2, 100, "+4 and −3", { size: 12, fill: ORANGE, bold: false });
  sb.text(260, 150, "P is the midpoint of A and Q, and Q is the midpoint of P and B", { size: 12, fill: INK, bold: false });
  sb.text(260, 174, "P = (4 + 4, 7 − 3) and Q = (4 + 8, 7 − 6)", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── circle K ─────────────
function circle(): Scene {
  const sb = new SceneBuilder(520, 300, "Circle K with centre O and radius √65: points on it, inside it and outside it");
  const { X, Y } = plane(sb, 170, 150, 13, [-10, 10], [-10, 10], 5, false);
  const out = (x: number, y: number, d: number): [number, number] => { const r = Math.hypot(x, y); return [(x / r) * d, (-y / r) * d]; };
  const R = Math.sqrt(65) * 13;
  sb.circle(X(0), Y(0), R, { fill: "none", stroke: PURPLE, sw: 2.6 });
  const on: [number, number, string][] = [[1, -8, "A (1, −8)"], [-4, 7, "B (−4, 7)"], [-7, -4, "C (−7, −4)"]];
  for (const [x, y, n] of on) { dot(sb, X(x), Y(y), GREEN); const [dx, dy] = out(x, y, 22); sb.text(X(x) + dx, Y(y) + dy + 4, n, { size: 11, fill: GREEN, anchor: dx < 0 ? "end" : "start" }); }
  dot(sb, X(-5), Y(6), BLUE); sb.text(X(-5) + 8, Y(6) + 18, "D (−5, 6)", { size: 11, fill: BLUE, anchor: "start" });
  dot(sb, X(0), Y(9), RED); sb.text(X(0) + 8, Y(9) - 4, "E (0, 9)", { size: 11, fill: RED, anchor: "start" });
  sb.text(400, 70, "OA² = OB² = OC² = 65", { size: 13, fill: GREEN });
  sb.text(400, 96, "so A, B, C lie on K", { size: 12, fill: GREEN, bold: false });
  sb.text(400, 134, "OD² = 61, inside", { size: 13, fill: BLUE });
  sb.text(400, 170, "OE² = 81, outside", { size: 13, fill: RED });
  sb.text(400, 214, "radius = √65 ≈ 8.06", { size: 13, fill: PURPLE });
  return sb.build();
}

// ───────────── the square ABCD ─────────────
function square(): Scene {
  const sb = new SceneBuilder(520, 250, "A (2, 1), B (−1, 2), C (−2, −1), D (1, −2) form a square");
  const { X, Y } = plane(sb, 150, 125, 34, [-3, 3], [-3, 3], 1, false);
  const V: [number, number, string][] = [[2, 1, "A (2, 1)"], [-1, 2, "B (−1, 2)"], [-2, -1, "C (−2, −1)"], [1, -2, "D (1, −2)"]];
  sb.poly(V.map(([x, y]) => [X(x), Y(y)] as P), { fill: LBLUE, stroke: BLUE, sw: 2.6, close: true });
  sb.line(X(2), Y(1), X(-2), Y(-1), { stroke: RED, sw: 1.6, dash: "5 4" });
  sb.line(X(-1), Y(2), X(1), Y(-2), { stroke: RED, sw: 1.6, dash: "5 4" });
  V.forEach(([x, y, n], i) => { dot(sb, X(x), Y(y), ORANGE); sb.text(X(x) + (x > 0 ? 8 : -8), Y(y) + (i === 3 ? 16 : i === 1 ? -6 : 4), n, { size: 11, fill: ORANGE, anchor: x > 0 ? "start" : "end" }); });
  sb.text(400, 70, "every side = √10", { size: 14, fill: BLUE });
  sb.text(400, 106, "both diagonals = √20", { size: 14, fill: RED });
  sb.text(400, 142, "area = (√10)² = 10", { size: 14, fill: GREEN });
  return sb.build();
}

// ───────────── formulas ─────────────
function formulas(): Scene {
  const sb = new SceneBuilder(520, 250, "The main formulas of the chapter");
  const items: [string, string, string, string][] = [
    ["Distance", "√((x₂ − x₁)² + (y₂ − y₁)²)", BLUE, LBLUE], ["Midpoint", "((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2)", GREEN, LGREEN],
    ["Reflection in y-axis", "(x, y) goes to (−x, y)", ORANGE, LORANGE], ["Reflection in x-axis", "(x, y) goes to (x, −y)", PURPLE, LPURPLE],
    ["Centroid", "average of the three vertices", RED, LRED], ["Section formula", "(mx₂ + nx₁) ÷ (m + n)", BLUE, LBLUE],
    ["Collinear points", "two shorter distances add to the longest", GREEN, LGREEN], ["Triangle area", "half of |x₁(y₂−y₃) + …|", ORANGE, LORANGE],
  ];
  items.forEach(([n, f, col, tint], i) => {
    const x = 10 + (i % 2) * 255, y = 12 + Math.floor(i / 2) * 58;
    sb.rect(x, y, 245, 50, { fill: tint, stroke: col, sw: 2, rx: 8 });
    sb.text(x + 122, y + 20, n, { size: 12, fill: col });
    sb.text(x + 122, y + 40, f, { size: 12, fill: INK, bold: false });
  });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "History", col: "#b45309", tint: "#fef3c7", leaves: ["Sindhu-Sarasvat streets", "Brahmagupta: zero, negatives", "Fermat and Descartes"] },
    { n: "2", t: "A room on a grid", col: "#2563eb", tint: "#dbeafe", leaves: ["Scale drawing", "2-D map of the floor", "Doors and furniture"] },
    { n: "3", t: "Axes and origin", col: "#0f766e", tint: "#ccfbf1", leaves: ["x-axis and y-axis", "Origin (0, 0)", "(x, 0) and (0, y)"] },
    { n: "4", t: "Quadrants", col: "#15803d", tint: "#dcfce7", leaves: ["I (+, +) and II (−, +)", "III (−, −) and IV (+, −)", "(x, y) = (y, x) only if x = y"] },
    { n: "5", t: "Distance", col: "#7c3aed", tint: "#ede9fe", leaves: ["Shift along each axis", "Square, add, square root", "Collinear: sums match"] },
    { n: "6", t: "Midpoint", col: "#c2410c", tint: "#ffedd5", leaves: ["Average of coordinates", "Trisection points", "Parallelogram diagonals"] },
    { n: "7", t: "Reflection", col: "#b91c1c", tint: "#fee2e2", leaves: ["y-axis: (−x, y)", "x-axis: (x, −y)", "Lengths stay the same"] },
    { n: "8", t: "Shapes and circles", col: "#a21caf", tint: "#fae8ff", leaves: ["Right triangle test", "Square: sides and diagonals", "Circle: OA² equal"] },
  ];
  return mindMapScene("Coordinates: the whole chapter", ["COORDINATES", "ORIENTING", "ONE PAGE"], brs, [
    ["Two numbers", "fix any point", "in a plane", "#2563eb"],
    ["Distance", "is the", "Pythagoras theorem", "#7c3aed"],
    ["Midpoint", "is the average", "of the ends", "#c2410c"],
  ]);
}

export const OR_DIAGRAMS: Record<string, () => Scene> = {
  or_room: room, or_axes: axes, or_dist: dist, or_reflect: reflect, or_trisect: trisect, or_circle: circle, or_square: square, or_formulas: formulas, or_mindmap: mindMap,
};
void [LRED, LYELLOW, YELLOW];
