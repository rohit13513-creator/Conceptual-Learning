import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, LBLUE, LORANGE, LGREEN, LPURPLE, LRED } from "./harmKit";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Graphs for Class X Maths "Polynomials" (NCERT Chapter 2). Every curve is worked out from its polynomial, so the places
// where it meets the x-axis are true. Powers are written ^{..}. Words sit outside the graph area, never over a curve.

type Fn = (x: number) => number;
interface Box { x: number; y: number; w: number; h: number }
interface Plane { X: (x: number) => number; Y: (y: number) => number }

/** axes (and, when asked, a light grid with numbers) inside a box */
function axes(sb: SceneBuilder, b: Box, xr: [number, number], yr: [number, number], numbers = false, step = 1): Plane {
  const X = (x: number) => b.x + ((x - xr[0]) / (xr[1] - xr[0])) * b.w;
  const Y = (y: number) => b.y + b.h - ((y - yr[0]) / (yr[1] - yr[0])) * b.h;
  if (numbers) {
    for (let x = Math.ceil(xr[0]); x <= xr[1]; x += 1) sb.line(X(x), b.y, X(x), b.y + b.h, { stroke: "#e2e8f0", sw: 1, decor: true });
    for (let y = Math.ceil(yr[0]); y <= yr[1]; y += step) sb.line(b.x, Y(y), b.x + b.w, Y(y), { stroke: "#e2e8f0", sw: 1, decor: true });
  }
  sb.arrow(b.x - 4, Y(0), b.x + b.w + 8, Y(0), { stroke: GREY, sw: 1.5 });
  sb.arrow(X(0), b.y + b.h + 4, X(0), b.y - 8, { stroke: GREY, sw: 1.5 });
  sb.text(b.x + b.w + 16, Y(0) + 4, "x", { size: 12, fill: GREY });
  sb.text(X(0) + 15, b.y - 6, "y", { size: 12, fill: GREY });
  if (numbers) {
    // numbers are written outside the plotting box, so that no curve can ever run through them
    for (let x = Math.ceil(xr[0]); x <= xr[1]; x += 1) sb.text(X(x), b.y + b.h + 18, String(x).replace("-", "−"), { size: 10, fill: GREY, bold: false });
    for (let y = Math.ceil(yr[0]); y <= yr[1]; y += step) sb.text(b.x - 9, Y(y) + 4, String(y).replace("-", "−"), { size: 10, fill: GREY, anchor: "end", bold: false });
  }
  return { X, Y };
}

/** the curve y = f(x), cut off where it leaves the box */
function curve(sb: SceneBuilder, pl: Plane, f: Fn, xr: [number, number], yr: [number, number], color: string, sw = 2.6) {
  let run: Pt[] = [];
  const flush = () => { if (run.length > 1) sb.poly(run, { stroke: color, sw, close: false }); run = []; };
  const N = 260;
  let prev: [number, number] | null = null;
  for (let i = 0; i <= N; i++) {
    const x = xr[0] + ((xr[1] - xr[0]) * i) / N, y = f(x);
    const inside = y >= yr[0] && y <= yr[1];
    if (inside) {
      if (prev && !run.length) { const edge = prev[1] > yr[1] ? yr[1] : yr[0]; const t = (edge - prev[1]) / (y - prev[1]); run.push([pl.X(prev[0] + (x - prev[0]) * t), pl.Y(edge)]); }
      run.push([pl.X(x), pl.Y(y)]);
    } else if (run.length && prev) {
      const edge = y > yr[1] ? yr[1] : yr[0]; const t = (edge - prev[1]) / (y - prev[1]);
      run.push([pl.X(prev[0] + (x - prev[0]) * t), pl.Y(edge)]); flush();
    }
    prev = [x, y];
  }
  flush();
}
const dot = (sb: SceneBuilder, pl: Plane, x: number, y: number, color = GREEN, r = 4.5) => sb.circle(pl.X(x), pl.Y(y), r, { fill: color, stroke: "#ffffff", sw: 1.4 });

/** one big graph with numbers, its dots, and a line or two of words underneath */
function single(title: string, xr: [number, number], yr: [number, number], f: Fn, dots: [number, number, string?][], words: [string, string][], step = 1): Scene {
  const h = 330;
  const sb = new SceneBuilder(560, h + 70 + words.length * 22, title);
  const pl = axes(sb, { x: 60, y: 24, w: 450, h }, xr, yr, true, step);
  curve(sb, pl, f, xr, yr, BLUE);
  dots.forEach(([x, y, c]) => dot(sb, pl, x, y, c ?? GREEN));
  words.forEach(([t, c], i) => sb.text(280, h + 72 + i * 22, t, { size: 14, fill: c }));
  return sb.build();
}

/** several small graphs side by side, each with a name underneath */
interface Small { f: Fn; name: string; dots?: number[]; color?: string; xr?: [number, number]; yr?: [number, number] }
function grid(title: string, list: Small[], cols: number, names = true): Scene {
  const cw = 200, ch = 178;
  const rows = Math.ceil(list.length / cols);
  const sb = new SceneBuilder(cw * cols + 10, ch * rows + 8, title);
  list.forEach((g, i) => {
    const ox = 10 + (i % cols) * cw, oy = 16 + Math.floor(i / cols) * ch;
    const xr = g.xr ?? [-4, 4], yr = g.yr ?? [-4, 4];
    const pl = axes(sb, { x: ox, y: oy, w: 160, h: 130 }, xr, yr);
    curve(sb, pl, g.f, xr, yr, g.color ?? BLUE, 2.3);
    (g.dots ?? []).forEach((x) => dot(sb, pl, x, 0, GREEN, 4));
    if (names) sb.text(ox + 80, oy + 148, g.name, { size: 13, fill: INK });
  });
  return sb.build();
}

const linear = () => single("Graph of y = 2x + 3", [-4, 3], [-4, 8], (x) => 2 * x + 3,
  [[-2, -1, RED], [2, 7, RED], [-1.5, 0]],
  [["Red dots: (−2, −1) and (2, 7)", RED], ["Green dot: the line meets the x-axis at x = −1.5, the zero of 2x + 3", GREEN]]);

const quad = () => single("Graph of y = x^{2} − 3x − 4", [-3, 6], [-7, 7], (x) => x * x - 3 * x - 4,
  [[-1, 0], [4, 0], [-2, 6, BLUE], [0, -4, BLUE], [1, -6, BLUE], [2, -6, BLUE], [3, -4, BLUE], [5, 6, BLUE]],
  [["The parabola meets the x-axis at x = −1 and x = 4", GREEN], ["So the zeroes of x^{2} − 3x − 4 are −1 and 4", INK]]);

const cases = () => grid("The three cases: upper row a > 0, lower row a < 0", [
  { f: (x) => 0.5 * x * x - 2, name: "two distinct zeroes", dots: [-2, 2] },
  { f: (x) => 0.45 * x * x, name: "two equal zeroes", dots: [0] },
  { f: (x) => 0.45 * x * x + 1.5, name: "no zero" },
  { f: (x) => -0.5 * x * x + 2, name: "two distinct zeroes", dots: [-2, 2], color: RED },
  { f: (x) => -0.45 * x * x, name: "two equal zeroes", dots: [0], color: RED },
  { f: (x) => -0.45 * x * x - 1.5, name: "no zero", color: RED },
], 3);

const cubics = () => grid("Three cubic graphs: three, one and two zeroes", [
  { f: (x) => x * x * x - 4 * x, name: "y = x^{3} − 4x : 3 zeroes", dots: [-2, 0, 2], xr: [-3, 3] },
  { f: (x) => x * x * x, name: "y = x^{3} : 1 zero", dots: [0], xr: [-3, 3] },
  { f: (x) => x * x * x - x * x, name: "y = x^{3} − x^{2} : 2 zeroes", dots: [0, 1], xr: [-2, 2.4] },
], 3);

// the six graphs of NCERT Example 1
const example1 = () => grid("Graphs of y = p(x) for Example 1", [
  { f: (x) => 0.16 * (x + 3.2) * ((x - 1) * (x - 1) + 1.1) + 0.0, name: "(i)" },
  { f: (x) => -0.6 * (x + 2) * (x - 2), name: "(ii)" },
  { f: (x) => 0.22 * x * (x - 3) * (x + 3), name: "(iii)" },
  { f: (x) => 0.8 * x + 0.6, name: "(iv)" },
  { f: (x) => 0.55 * x * x, name: "(v)" },
  { f: (x) => 0.11 * (x * x - 1.6) * (x * x - 8.4), name: "(vi)" },
], 3);

// the six graphs of NCERT Exercise 2.1
const exercise21 = () => grid("Graphs of y = p(x) for Exercise 2.1, Question 1", [
  { f: () => 2.4, name: "(i)" },
  { f: (x) => 0.12 * (x - 0.4) ** 3 + 0.35 * (x - 0.4) - 0.4, name: "(ii)" },
  { f: (x) => -0.22 * x * (x - 3) * (x + 3), name: "(iii)" },
  { f: (x) => 0.07 * (x * x - 6.5) * (x * x - 2) - 1.6 + 0.0 * x, name: "(iv)" },
  { f: (x) => -0.13 * (x * x - 1.4) * (x * x - 8), name: "(v)" },
  { f: (x) => 0.16 * (x + 3) * (x + 0.3) * (x - 2.6), name: "(vi)" },
], 3);

const symmetry = (): Scene => {
  const sb = new SceneBuilder(560, 478, "Axis, vertex and zeroes of y = x^{2} − 2x − 3");
  const xr: [number, number] = [-3, 5], yr: [number, number] = [-5, 5];
  const pl = axes(sb, { x: 60, y: 24, w: 450, h: 330 }, xr, yr, true);
  sb.line(pl.X(1), pl.Y(-5), pl.X(1), pl.Y(5), { stroke: PURPLE, sw: 1.8, dash: "6 5" });
  curve(sb, pl, (x) => x * x - 2 * x - 3, xr, yr, BLUE);
  dot(sb, pl, -1, 0); dot(sb, pl, 3, 0); dot(sb, pl, 1, -4, RED); dot(sb, pl, 0, -3, ORANGE);
  sb.text(280, 396, "Dashed line: the axis of symmetry, x = 1", { size: 14, fill: PURPLE });
  sb.text(280, 418, "Green: zeroes −1 and 3, each 2 units from the axis", { size: 14, fill: GREEN });
  sb.text(280, 440, "Red: vertex (1, −4), the least value is −4", { size: 14, fill: RED });
  sb.text(280, 462, "Orange: the graph cuts the y-axis at (0, −3), so c = −3", { size: 14, fill: "#c2410c" });
  return sb.build();
};

const signs = (): Scene => {
  const sb = new SceneBuilder(810, 216, "Signs of a, b and c from the graph");
  const list: [Fn, number, string, string][] = [
    [(x) => 0.55 * (x - 1.4) ** 2 - 2.6, 1.4, "a > 0, b < 0, c < 0", BLUE],
    [(x) => 0.55 * (x + 1.4) ** 2 - 0.4, -1.4, "a > 0, b > 0, c > 0", BLUE],
    [(x) => -0.55 * (x - 1.4) ** 2 + 2.8, 1.4, "a < 0, b > 0, c > 0", RED],
    [(x) => -0.55 * (x + 1.4) ** 2 - 0.6, -1.4, "a < 0, b < 0, c < 0", RED],
  ];
  list.forEach(([f, axis, name, color], i) => {
    const ox = 10 + i * 200;
    const pl = axes(sb, { x: ox, y: 16, w: 160, h: 150 }, [-4, 4], [-4, 4]);
    sb.line(pl.X(axis), pl.Y(-4), pl.X(axis), pl.Y(4), { stroke: GREY, sw: 1.3, dash: "5 4" });
    curve(sb, pl, f, [-4, 4], [-4, 4], color, 2.3);
    dot(sb, pl, 0, f(0), INK, 3.8);
    sb.text(ox + 80, 192, name, { size: 13, fill: color });
  });
  sb.text(405, 212, "Dashed line: the axis of symmetry. Dot: where the graph cuts the y-axis.", { size: 12, fill: GREY, bold: false });
  return sb.build();
};

const ends = () => grid("The two ends of graphs of degree 2, 3, 4 and 5 (a > 0)", [
  { f: (x) => 0.5 * x * x - 2, name: "degree 2: both ends up", dots: [-2, 2] },
  { f: (x) => 0.22 * x * (x - 3) * (x + 3), name: "degree 3: opposite ends", dots: [-3, 0, 3] },
  { f: (x) => 0.11 * (x * x - 1.6) * (x * x - 8.4), name: "degree 4: both ends up", dots: [-Math.sqrt(8.4), -Math.sqrt(1.6), Math.sqrt(1.6), Math.sqrt(8.4)] },
  { f: (x) => 0.05 * x * (x * x - 2) * (x * x - 9), name: "degree 5: opposite ends", dots: [-3, -Math.SQRT2, 0, Math.SQRT2, 3] },
], 4);

const biquad = () => grid("A biquadratic graph can meet the x-axis at 4, 2 or no points", [
  { f: (x) => 0.11 * (x * x - 1.6) * (x * x - 8.4), name: "4 real roots", dots: [-Math.sqrt(8.4), -Math.sqrt(1.6), Math.sqrt(1.6), Math.sqrt(8.4)] },
  { f: (x) => 0.08 * (x * x - 7) * (x * x + 3), name: "2 real roots", dots: [-Math.sqrt(7), Math.sqrt(7)] },
  { f: (x) => 0.04 * x * x * x * x + 1, name: "no real root" },
], 3);

// ───────────── pictures used by the question bank ─────────────
const qTwo = () => grid("Graph of y = p(x)", [{ f: (x) => 0.55 * (x + 2) * (x - 3), name: "", xr: [-4, 5], yr: [-4, 4] }], 1, false);
const qTouch = () => grid("Graph of y = p(x)", [{ f: (x) => 0.45 * (x - 1) ** 2, name: "" }], 1, false);
const qNone = () => grid("Graph of y = p(x)", [{ f: (x) => -0.4 * x * x - 1.2, name: "" }], 1, false);
const qThree = () => grid("Graph of y = p(x)", [{ f: (x) => 0.22 * (x + 3) * (x - 0.5) * (x - 3), name: "" }], 1, false);
const qFour = () => grid("Graph of y = p(x)", [{ f: (x) => -0.12 * (x * x - 1.5) * (x * x - 8), name: "" }], 1, false);
/** the arch of a fountain: y = −x^2 + 4x, the jet leaves the ground at x = 0 and lands at x = 4 */
const fountain = () => single("Path of the water: y = −x^{2} + 4x", [-1, 5], [-1, 5], (x) => -x * x + 4 * x, [[0, 0], [4, 0], [2, 4, RED]], [["Distances are in metres", GREY]]);
/** a parabola through three marked points, for case studies */
const bridge = () => single("The arch of the bridge", [-4, 4], [-2, 10], (x) => 9 - x * x, [[-3, 0], [3, 0], [0, 9, RED]], [["Distances are in metres", GREY]], 2);
const valley = () => single("Graph of y = p(x)", [-2, 6], [-5, 6], (x) => x * x - 4 * x, [[0, 0], [4, 0], [2, -4, RED]], [["The zeroes and the lowest point are marked", GREY]]);

// ───────────── mind map ─────────────
const MAP: Branch[] = [
  { n: '1', t: 'Basics', col: BLUE, tint: LBLUE, leaves: ['Degree: the highest power', 'Linear 1, quadratic 2, cubic 3', 'k is a zero when p(k) = 0'] },
  { n: '2', t: 'Graphs', col: GREEN, tint: LGREEN, leaves: ['Zeroes: where it meets the x-axis', 'Degree n: at most n zeroes', 'Parabola opens up if a > 0'] },
  { n: '3', t: 'Sum and product', col: ORANGE, tint: LORANGE, leaves: ['α + β = −b ÷ a', 'αβ = c ÷ a', 'k(x^{2} − Sx + P)'] },
  { n: '4', t: 'The parabola', col: PURPLE, tint: LPURPLE, leaves: ['Axis: x = −b ÷ 2a', 'Vertex: least or greatest value', 'c: where it cuts the y-axis'] },
  { n: '5', t: 'α and β', col: RED, tint: LRED, leaves: ['α^{2} + β^{2} = S^{2} − 2P', '(α − β)^{2} = S^{2} − 4P', 'α^{3} + β^{3} = S^{3} − 3PS'] },
  { n: '6', t: 'Special zeroes', col: BLUE, tint: LBLUE, leaves: ['Reciprocals: c = a', 'Equal and opposite: b = 0', 'One zero is 0: c = 0'] },
  { n: '7', t: 'New zeroes', col: GREEN, tint: LGREEN, leaves: ['−α, −β: put −x for x', '1 ÷ α, 1 ÷ β: swap a and c', 'α + h, β + h: put x − h'] },
  { n: '8', t: 'Cubic', col: ORANGE, tint: LORANGE, leaves: ['α + β + γ = −b ÷ a', 'αβ + βγ + γα = c ÷ a', 'αβγ = −d ÷ a'] },
];
const mindMap = (): Scene => mindMapScene('Mind map: Polynomials', ['Class X Maths', 'Chapter 2', 'Polynomials'], MAP, [
  ['Zeroes on a graph', 'the x-values where the graph', 'meets the x-axis', GREEN],
  ['Sum of zeroes', '−b ÷ a', 'watch the minus sign', ORANGE],
  ['Product of zeroes', 'c ÷ a', 'no minus sign here', PURPLE],
]);

export const PY_DIAGRAMS: Record<string, () => Scene> = {
  py_linear: linear, py_quad: quad, py_cases: cases, py_cubics: cubics, py_ex1: example1, py_q1: exercise21,
  py_symmetry: symmetry, py_signs: signs, py_ends: ends, py_biquad: biquad,
  py_qtwo: qTwo, py_qtouch: qTouch, py_qnone: qNone, py_qthree: qThree, py_qfour: qFour,
  py_fountain: fountain, py_bridge: bridge, py_valley: valley, py_mindmap: mindMap,
};
