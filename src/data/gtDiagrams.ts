import { SceneBuilder } from "../components/sceneKit";
import type { Scene, Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, RED, LYELLOW, box } from "./harmKit";
import { cubes, solid, prismVerts, pyramidVerts, boxVerts, squares, isCubeNet, GOLD } from "./gtKit";
import type { V3, Cell } from "./gtKit";

// Diagrams (part 1: fractals, profiles, solids and nets) for Class VIII Maths "Exploring Some Geometric Themes" (NCERT Ganita Prakash
// Part II, Chapter 4). Fractals, solids and nets are computed, not drawn by eye. Checked by scripts/check-geo-diagrams.mts.

const MAG = "#c0268f", KOCH = "#16a34a";
const txt = (sb: SceneBuilder, x: number, y: number, t: string, size = 14, fill = INK, anchor: "start" | "middle" | "end" = "middle") => sb.text(x, y, t, { size, fill, anchor });
const note = (sb: SceneBuilder, x: number, y: number, t: string, size = 12.5, fill = GREY) => sb.text(x, y, t, { size, fill, bold: false });

// ── fractals ──
export function carpet(sb: SceneBuilder, x: number, y: number, s: number, n: number) {
  sb.rect(x, y, s, s, { fill: MAG });
  const holes = (hx: number, hy: number, hs: number, k: number) => {
    if (k === 0) return;
    const t = hs / 3;
    sb.rect(hx + t, hy + t, t, t, { fill: "#ffffff" });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== 1 || j !== 1) holes(hx + i * t, hy + j * t, t, k - 1);
  };
  holes(x, y, s, n);
}
/** the Sierpinski triangle after n steps; (x, y) is the lower left corner */
export function gasket(sb: SceneBuilder, x: number, y: number, s: number, n: number) {
  const draw = (ax: number, ay: number, a: number, k: number) => {
    if (k === 0) { sb.poly([[ax, ay], [ax + a, ay], [ax + a / 2, ay - (a * Math.sqrt(3)) / 2]], { fill: MAG }); return; }
    draw(ax, ay, a / 2, k - 1); draw(ax + a / 2, ay, a / 2, k - 1); draw(ax + a / 4, ay - (a * Math.sqrt(3)) / 4, a / 2, k - 1);
  };
  draw(x, y, s, n);
}
/** the corners of the Koch snowflake after n steps, centred at (cx, cy) with starting side s */
export function kochPoints(cx: number, cy: number, s: number, n: number): Pt[] {
  const R = s / Math.sqrt(3);
  let pts: Pt[] = [0, 1, 2].map((i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  for (let k = 0; k < n; k++) {
    const next: Pt[] = [];
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length], dx = (q[0] - p[0]) / 3, dy = (q[1] - p[1]) / 3;
      const a: Pt = [p[0] + dx, p[1] + dy], b: Pt = [p[0] + 2 * dx, p[1] + 2 * dy];
      const turn = -Math.PI / 3; // outwards for corners that go clockwise on the screen
      const tip: Pt = [a[0] + dx * Math.cos(turn) - dy * Math.sin(turn), a[1] + dx * Math.sin(turn) + dy * Math.cos(turn)];
      next.push(p, a, tip, b);
    });
    pts = next;
  }
  return pts;
}
function fern(): Scene {
  const sb = new SceneBuilder(720, 380, "A fern: every leaf is a small copy of the whole");
  const leaf = (x: number, y: number, ang: number, len: number, fill: string) => {
    const c = Math.cos(ang), sn = Math.sin(ang), w = len * 0.22;
    const at = (t: number, o: number): Pt => [x + c * len * t - sn * o, y + sn * len * t + c * o];
    sb.poly([at(0, 0), at(0.35, w), at(0.7, w * 0.75), at(1, 0), at(0.7, -w * 0.75), at(0.35, -w)], { fill });
  };
  // a stem that carries leaflets on both sides; at the top level every leaflet is itself such a stem
  const frond = (x: number, y: number, ang: number, len: number, level: number) => {
    const n = level === 2 ? 13 : 9;
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1.2), bx = x + Math.cos(ang) * len * t, by = y + Math.sin(ang) * len * t;
      const l = len * (level === 2 ? 0.37 : 0.27) * (1 - t * 0.82);
      for (const side of [-1, 1]) {
        if (level === 2) frond(bx, by, ang + side * 1.12, l, 1);
        else leaf(bx, by, ang + side * 0.95, l, i % 2 ? "#15803d" : "#16a34a");
      }
    }
    leaf(x + Math.cos(ang) * len * 0.9, y + Math.sin(ang) * len * 0.9, ang, len * 0.12, "#15803d");
    sb.line(x, y, x + Math.cos(ang) * len * 0.93, y + Math.sin(ang) * len * 0.93, { stroke: "#14532d", sw: level === 2 ? 3 : 1.2, decor: true });
  };
  frond(245, 362, -Math.PI / 2, 345, 2);
  box(sb, 450, 110, 240, 92, ["The whole frond", "is made of small fronds,", "and each small frond", "of still smaller leaflets"], { fill: LGREEN, stroke: GREEN, size: 14 });
  note(sb, 570, 240, "This is called self-similarity", 14, INK);
  return sb.build();
}
function carpetSteps(): Scene {
  const sb = new SceneBuilder(720, 240, "Steps leading to the Sierpinski Carpet");
  [0, 1, 2, 3].forEach((n) => { carpet(sb, 28 + n * 175, 30, 138, n); txt(sb, 97 + n * 175, 194, "Step " + n); note(sb, 97 + n * 175, 216, `${8 ** n} square${n ? "s" : ""}, ${(8 ** n - 1) / 7} hole${n === 1 ? "" : "s"}`); });
  return sb.build();
}
function gasketSteps(): Scene {
  const sb = new SceneBuilder(720, 240, "Steps leading to the Sierpinski Triangle");
  [0, 1, 2, 3].forEach((n) => { gasket(sb, 22 + n * 175, 165, 150, n); txt(sb, 97 + n * 175, 194, "Step " + n); note(sb, 97 + n * 175, 216, `${3 ** n} triangle${n ? "s" : ""}, ${(3 ** n - 1) / 2} hole${n === 1 ? "" : "s"}`); });
  return sb.build();
}
function midpoints(): Scene {
  const sb = new SceneBuilder(720, 320, "Joining the midpoints of an equilateral triangle");
  const s = 240, h = (s * Math.sqrt(3)) / 2;
  const A: Pt = [240, 40], B: Pt = [240 - s / 2, 40 + h], C: Pt = [240 + s / 2, 40 + h];
  const m = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const D = m(A, B), E = m(A, C), F = m(B, C);
  sb.poly([A, B, C], { fill: "#ffffff", stroke: INK, sw: 2 });
  sb.poly([D, E, F], { fill: "#fde68a", stroke: INK, sw: 2 });
  txt(sb, A[0], A[1] - 10, "A"); txt(sb, B[0] - 14, B[1] + 6, "B"); txt(sb, C[0] + 14, C[1] + 6, "C");
  txt(sb, D[0] - 16, D[1] + 4, "D"); txt(sb, E[0] + 16, E[1] + 4, "E"); txt(sb, F[0], F[1] + 22, "F");
  box(sb, 440, 80, 250, 120, ["D, E and F are midpoints", "Each corner triangle has", "two sides of a/2 with", "60° between them,", "so all 4 are equilateral"], { fill: LYELLOW, stroke: ORANGE, size: 14 });
  return sb.build();
}
function kochBump(): Scene {
  const sb = new SceneBuilder(720, 190, "One side becomes a bump of four parts");
  sb.line(80, 120, 290, 120, { sw: 3 });
  [150, 220].forEach((x) => sb.line(x, 112, x, 128, { sw: 2 }));
  txt(sb, 185, 156, "One side, cut into 3 equal parts", 13.5);
  sb.arrow(330, 105, 395, 105, { stroke: GREY });
  const t = (70 * Math.sqrt(3)) / 2;
  sb.poly([[430, 120], [500, 120], [535, 120 - t], [570, 120], [640, 120]], { stroke: KOCH, sw: 3.5, close: false });
  txt(sb, 535, 156, "4 parts, each one third as long", 13.5);
  note(sb, 360, 28, "Raise an equilateral triangle on the middle part and remove the middle part");
  return sb.build();
}
function kochSteps(): Scene {
  const sb = new SceneBuilder(720, 250, "Steps leading to the Koch Snowflake");
  [0, 1, 2, 3].forEach((n) => { sb.poly(kochPoints(92 + n * 178, 106, 132, n), { fill: KOCH }); txt(sb, 92 + n * 178, 205, "Step " + n); note(sb, 92 + n * 178, 227, `${3 * 4 ** n} sides`); });
  return sb.build();
}
function art(): Scene {
  const sb = new SceneBuilder(720, 340, "Fractal patterns in art");
  // a temple tower made of smaller towers
  const tower = (cx: number, base: number, w: number, h: number, k: number) => {
    sb.poly([[cx - w / 2, base], [cx - w * 0.36, base - h * 0.55], [cx - w * 0.14, base - h * 0.92], [cx, base - h], [cx + w * 0.14, base - h * 0.92], [cx + w * 0.36, base - h * 0.55], [cx + w / 2, base]], { fill: k % 2 ? "#d6a46c" : "#a16207", stroke: "#78350f", sw: 1.2 });
    if (k === 0) return;
    tower(cx - w * 0.3, base, w * 0.4, h * 0.55, k - 1); tower(cx + w * 0.3, base, w * 0.4, h * 0.55, k - 1); tower(cx, base, w * 0.4, h * 0.68, k - 1);
  };
  tower(125, 270, 170, 230, 2);
  // diamonds inside diamonds
  const diamond = (cx: number, cy: number, r: number, k: number) => {
    sb.poly([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], { fill: k % 2 ? "#fde68a" : "#7f1d1d", stroke: "#451a03", sw: 1.2 });
    if (k > 0) for (const [dx, dy] of [[0, -0.5], [0.5, 0], [0, 0.5], [-0.5, 0]] as [number, number][]) diamond(cx + dx * r, cy + dy * r, r * 0.42, k - 1);
  };
  diamond(360, 160, 105, 2);
  // shapes that get smaller and smaller towards the centre
  for (let k = 0; k < 9; k++) {
    const r = 108 * 0.76 ** k, turn = (k * Math.PI) / 8;
    for (let i = 0; i < 8; i++) {
      const a = turn + (i * Math.PI) / 4, b = a + Math.PI / 4, m = a + Math.PI / 8;
      sb.poly([[595 + r * Math.cos(a), 160 + r * Math.sin(a)], [595 + r * Math.cos(b), 160 + r * Math.sin(b)], [595 + r * 0.76 * Math.cos(m), 160 + r * 0.76 * Math.sin(m)]], { fill: (i + k) % 2 ? "#15803d" : "#111827" });
    }
  }
  txt(sb, 125, 300, "Temple tower", 14); note(sb, 125, 322, "small copies of the tower");
  txt(sb, 360, 300, "Blanket design", 14); note(sb, 360, 322, "diamonds inside diamonds");
  txt(sb, 595, 300, "Smaller and smaller", 14); note(sb, 595, 322, "the idea used by M.C. Escher");
  return sb.build();
}

// ── cutting corners ──
function cuts(): Scene {
  const sb = new SceneBuilder(720, 270, "Shapes left after cutting the corners");
  const dash = (pts: Pt[]) => sb.poly(pts, { stroke: GREY, sw: 1.5, dash: "6 4" });
  dash([[50, 40], [210, 40], [210, 200], [50, 200]]);
  sb.poly([[130, 40], [210, 120], [130, 200], [50, 120]], { fill: "#93c5fd", stroke: INK, sw: 2 });
  const s = 190, h = (s * Math.sqrt(3)) / 2, T: Pt = [360, 35], L: Pt = [360 - s / 2, 35 + h], R: Pt = [360 + s / 2, 35 + h];
  const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  dash([T, R, L]);
  sb.poly([lerp(T, R, 1 / 3), lerp(T, R, 2 / 3), lerp(R, L, 1 / 3), lerp(R, L, 2 / 3), lerp(L, T, 1 / 3), lerp(L, T, 2 / 3)], { fill: "#fde68a", stroke: INK, sw: 2 });
  const x = 510, y = 40, w = 160, t = w / 3;
  dash([[x, y], [x + w, y], [x + w, y + w], [x, y + w]]);
  sb.poly([[x + t, y], [x + 2 * t, y], [x + w, y + t], [x + w, y + 2 * t], [x + 2 * t, y + w], [x + t, y + w], [x, y + 2 * t], [x, y + t]], { fill: "#bbf7d0", stroke: INK, sw: 2 });
  txt(sb, 130, 232, "Smaller square", 14); note(sb, 130, 254, "cuts at the midpoints");
  txt(sb, 360, 232, "Regular hexagon", 14); note(sb, 360, 254, "cuts at one third");
  txt(sb, 590, 232, "Octagon", 14); note(sb, 590, 254, "cuts at one third");
  return sb.build();
}

// ── profiles ──
function profiles(): Scene {
  const sb = new SceneBuilder(720, 380, "Two profiles of the same solid");
  const names = ["Cylinder", "Cone", "Triangular prism", "Bucket shape", "Pentagonal prism"];
  const cols = ["#93c5fd", "#fde68a", "#bbf7d0", "#fca5a5", "#ddd6fe"];
  names.forEach((n, i) => {
    const cx = 80 + i * 140, f = cols[i], o = { fill: f, stroke: INK, sw: 1.8 };
    // upper picture: seen from one direction
    if (i === 0) sb.rect(cx - 30, 50, 60, 80, o);
    if (i === 1) sb.poly([[cx, 48], [cx + 40, 130], [cx - 40, 130]], o);
    if (i === 2) sb.rect(cx - 45, 70, 90, 55, o);
    if (i === 3) sb.poly([[cx - 44, 55], [cx + 44, 55], [cx + 28, 128], [cx - 28, 128]], o);
    if (i === 4) sb.poly([0, 1, 2, 3, 4].map((k): Pt => [cx + 44 * Math.cos(-Math.PI / 2 + (k * 2 * Math.PI) / 5), 92 + 44 * Math.sin(-Math.PI / 2 + (k * 2 * Math.PI) / 5)]), o);
    // lower picture: seen from another direction
    if (i === 0 || i === 3) sb.circle(cx, 225, i === 0 ? 30 : 40, o);
    if (i === 1) sb.circle(cx, 225, 40, o);
    if (i === 2) sb.poly([[cx, 185], [cx + 38, 260], [cx - 38, 260]], o);
    if (i === 4) sb.rect(cx - 40, 195, 80, 60, o);
    txt(sb, cx, 300, n, 13);
  });
  note(sb, 360, 24, "Top row: one viewpoint. Middle row: another viewpoint");
  note(sb, 360, 346, "Often more than one solid can give the same pair of profiles");
  return sb.build();
}

// ── solids ──
function solids(): Scene {
  const sb = new SceneBuilder(720, 420, "Solids that can be made from flat sheets");
  const g = ["#4ade80", "#22c55e", "#bbf7d0"];
  solid(sb, boxVerts(1.5, 1.2, 2), 120, 100, 52, { fills: g });
  solid(sb, [[0, 0, 0], [1.7, 0, 0], [0, 1.1, 0], [1.7, 1.1, 0], [0.9, 0, 1.4], [0.9, 1.1, 1.4], [2.6, 0, 1.4], [2.6, 1.1, 1.4]], 360, 100, 56, { fills: g });
  // cylinder
  sb.rect(558, 55, 84, 100, { fill: "#4ade80" });
  sb.ellipse(600, 155, 42, 13, { fill: "#4ade80", stroke: INK });
  sb.ellipse(600, 55, 42, 13, { fill: "#16a34a", stroke: INK });
  sb.line(558, 55, 558, 155, { sw: 1.8 }); sb.line(642, 55, 642, 155, { sw: 1.8 });
  // cone
  sb.ellipse(120, 325, 52, 14, { fill: "#16a34a", stroke: INK });
  sb.poly([[120, 232], [172, 325], [150, 336], [120, 339], [90, 336], [68, 325]], { fill: "#4ade80" });
  sb.line(120, 232, 68, 325, { sw: 1.8 }); sb.line(120, 232, 172, 325, { sw: 1.8 });
  sb.curve([68, 325], [120, 352], [172, 325], { sw: 1.8 });
  solid(sb, prismVerts(3, 0.9, 2), 360, 285, 52, { fills: g, turn: 10 });
  solid(sb, pyramidVerts(3, 1.2, 1.9), 600, 290, 55, { fills: g, turn: 15 });
  [["Cuboid", 120, 195], ["Parallelepiped", 360, 195], ["Cylinder", 600, 195], ["Cone", 120, 395], ["Triangular prism", 360, 395], ["Triangular pyramid", 600, 395]].forEach(([t, x, y]) => txt(sb, x as number, y as number, t as string));
  return sb.build();
}
function faceEdgeVertex(): Scene {
  const sb = new SceneBuilder(720, 330, "Faces, edges and vertices");
  const a = solid(sb, boxVerts(2, 2, 2), 190, 150, 65, {});
  const b = solid(sb, [[0, 0, 0], [2, 0, 0], [1, 1.73, 0], [1, 0.58, 1.8]], 520, 155, 82, { turn: 10 });
  for (const r of [a, b]) for (const p of r.P) sb.circle(p[0], p[1], 4, { fill: RED });
  note(sb, 190, 285, "Cube: 6 faces, 12 edges, 8 vertices", 14, INK);
  note(sb, 520, 285, "Tetrahedron: 4 faces, 6 edges, 4 vertices", 14, INK);
  note(sb, 360, 314, "Red dots are vertices. Dashed lines are edges hidden behind the solid");
  return sb.build();
}
function prisms(): Scene {
  const sb = new SceneBuilder(720, 260, "Triangular, pentagonal and hexagonal prisms");
  const f = ["#fca5a5", "#ef4444", "#fed7aa", "#f87171"];
  solid(sb, prismVerts(3, 1, 2), 120, 115, 60, { fills: f, turn: 12 });
  solid(sb, prismVerts(5, 1, 2, 0.5), 360, 115, 60, { fills: f });
  solid(sb, prismVerts(6, 1, 1.4), 600, 115, 60, { fills: f, turn: 15 });
  txt(sb, 120, 232, "Triangular prism"); txt(sb, 360, 232, "Pentagonal prism (slant)"); txt(sb, 600, 232, "Hexagonal prism");
  return sb.build();
}
function pyramids(): Scene {
  const sb = new SceneBuilder(720, 260, "Triangular, square and hexagonal pyramids");
  const f = ["#7dd3fc", "#38bdf8", "#bae6fd", "#0ea5e9"];
  solid(sb, pyramidVerts(3, 1.2, 2), 120, 115, 62, { fills: f, turn: 15 });
  solid(sb, pyramidVerts(4, 1.2, 2), 360, 115, 62, { fills: f, turn: 20 });
  solid(sb, pyramidVerts(6, 1.2, 2), 600, 115, 62, { fills: f, turn: 12 });
  txt(sb, 120, 232, "Triangular pyramid"); txt(sb, 360, 232, "Square pyramid"); txt(sb, 600, 232, "Hexagonal pyramid");
  return sb.build();
}

// ── nets of a cube ──
/** a standard cross net with opposite faces in the same colour */
export const CROSS: Cell[] = [[1, 0], [1, 1], [0, 2], [1, 2], [2, 2], [1, 3]];
function cubeFold(): Scene {
  const sb = new SceneBuilder(720, 290, "A cube from its net");
  squares(sb, CROSS, 70, 30, 48, (i) => ["#fca5a5", "#93c5fd", "#86efac", "#fca5a5", "#86efac", "#93c5fd"][i]);
  sb.arrow(270, 126, 360, 126, { stroke: GREY });
  txt(sb, 315, 110, "fold", 14);
  cubes(sb, [[0, 0, 0]], 500, 40, 90, { top: "#fca5a5", front: "#93c5fd", side: "#86efac" });
  txt(sb, 142, 252, "Net"); txt(sb, 500, 252, "Cube");
  note(sb, 360, 278, "Faces with the same colour are opposite: they never share an edge in the net");
  return sb.build();
}
/** the six shapes of the textbook question "which are nets of a cube?" */
export const SIX_SHAPES: Cell[][] = [
  [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [4, 1]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]],
  [[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [1, 2]], [[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]],
];
function sixShapes(): Scene {
  const sb = new SceneBuilder(720, 340, "Which of these shapes are nets of a cube?");
  const at: Pt[] = [[40, 50], [275, 50], [525, 30], [55, 200], [290, 200], [525, 200]];
  SIX_SHAPES.forEach((c, i) => squares(sb, c, at[i][0], at[i][1], 32));
  ["(i)", "(ii)", "(iii)", "(iv)", "(v)", "(vi)"].forEach((t, i) => txt(sb, 120 + (i % 3) * 240, i < 3 ? 170 : 322, t, 15));
  return sb.build();
}
/** the 11 nets of a cube */
export const ELEVEN: Cell[][] = (() => {
  const row = (y: number, from: number, to: number): Cell[] => Array.from({ length: to - from + 1 }, (_, i) => [from + i, y] as Cell);
  const out: Cell[][] = [];
  for (const [a, b] of [[0, 0], [0, 1], [0, 2], [0, 3], [1, 1], [1, 2]]) out.push([[a, 0], ...row(1, 0, 3), [b, 2]]);
  for (const b of [1, 2, 3]) out.push([...row(0, 0, 1), ...row(1, 1, 3), [b, 2]]);
  out.push([...row(0, 0, 1), ...row(1, 1, 2), ...row(2, 2, 3)]);
  out.push([...row(0, 0, 2), ...row(1, 2, 4)]);
  return out;
})();
function elevenNets(): Scene {
  const sb = new SceneBuilder(720, 520, "All 11 nets of a cube");
  const col = ["#bfdbfe", "#fed7aa", "#bbf7d0", "#ddd6fe"];
  ELEVEN.forEach((cells, i) => {
    if (!isCubeNet(cells)) throw new Error("shape " + i + " is not a cube net");
    const x = 22 + (i % 4) * 178, y = 20 + Math.floor(i / 4) * 160;
    squares(sb, cells, x + 6, y + 8, 26, col[i < 6 ? 0 : i < 9 ? 1 : i === 9 ? 2 : 3]);
    txt(sb, x + 70, y + 122, `${i + 1}`, 14);
  });
  box(sb, 566, 346, 140, 130, ["1 to 6: 1-4-1", "7 to 9: 2-3-1", "10: 2-2-2", "11: 3-3"], { fill: LYELLOW, stroke: ORANGE, size: 14, bold: [true, true, true, true] });
  return sb.build();
}
// ── nets of a cuboid ──
/** a cross-shaped net of an l by w by h box: top, base, front, back, left, right */
function boxNet(sb: SceneBuilder, x: number, y: number, l: number, w: number, h: number, u: number) {
  const L = l * u, W = w * u, H = h * u, o = (fill: string) => ({ fill, stroke: INK, sw: 1.7 });
  sb.rect(x + H, y, L, W, o("#fde68a"));              // top
  sb.rect(x + H, y + W, L, H, o("#93c5fd"));          // back
  sb.rect(x + H, y + W + H, L, W, o("#fde68a"));      // base
  sb.rect(x + H, y + 2 * W + H, L, H, o("#93c5fd"));  // front
  sb.rect(x, y + W + H, H, W, o("#bbf7d0"));          // left
  sb.rect(x + H + L, y + W + H, H, W, o("#bbf7d0"));  // right
}
function cuboidNets(): Scene {
  const sb = new SceneBuilder(720, 370, "Nets of two cuboids");
  const u = 24;
  boxNet(sb, 90, 55, 5, 3, 1, u);
  txt(sb, 174, 264, "5 cm", 13); txt(sb, 80, 168, "3 cm", 13, INK, "end"); txt(sb, 126, 285, "(i) 5 cm, 3 cm, 1 cm");
  boxNet(sb, 420, 20, 6, 3, 2, u);
  txt(sb, 540, 282, "6 cm", 13); txt(sb, 412, 152, "3 cm", 13, INK, "end"); txt(sb, 540, 312, "(ii) 6 cm, 3 cm, 2 cm");
  note(sb, 360, 348, "A cuboid net has three pairs of equal rectangles. Opposite faces have the same colour");
  return sb.build();
}
// ── nets of other solids ──
const tri = (sb: SceneBuilder, x: number, y: number, s: number, up: boolean, fill = "#fde68a") => sb.poly(up ? [[x, y], [x + s, y], [x + s / 2, y - (s * Math.sqrt(3)) / 2]] : [[x, y - (s * Math.sqrt(3)) / 2], [x + s, y - (s * Math.sqrt(3)) / 2], [x + s / 2, y]], { fill, stroke: INK, sw: 1.6 });
function tetraShapes(): Scene {
  const sb = new SceneBuilder(720, 290, "Which shapes are nets of a regular tetrahedron?");
  const s = 56, h = (s * Math.sqrt(3)) / 2;
  // (1) a big triangle
  tri(sb, 40, 150, s, true); tri(sb, 40 + s, 150, s, true); tri(sb, 40 + s / 2, 150 - h, s, true); tri(sb, 40 + s / 2, 150, s, false);
  // (2) four triangles round one corner
  tri(sb, 190, 130, s, true); tri(sb, 190 + s / 2, 130, s, false); tri(sb, 190 + s, 130, s, true); tri(sb, 190, 130 + h, s, false);
  // (3) a straight strip
  tri(sb, 360, 130, s, true); tri(sb, 360 + s / 2, 130, s, false); tri(sb, 360 + s, 130, s, true); tri(sb, 360 + 1.5 * s, 130, s, false);
  // (4) five triangles
  tri(sb, 535, 130, s, true); tri(sb, 535 + s / 2, 130, s, false); tri(sb, 535 + s, 130, s, true); tri(sb, 535 + 1.5 * s, 130, s, false); tri(sb, 535, 130 + h, s, false);
  ["(1) net", "(2) not a net", "(3) net", "(4) not a net"].forEach((t, i) => txt(sb, [96, 246, 430, 612][i], 215, t, 14, i % 2 ? RED : GREEN));
  note(sb, 360, 256, "A regular tetrahedron has only 2 nets: shapes (1) and (3)");
  return sb.build();
}
function otherNets(): Scene {
  const sb = new SceneBuilder(720, 340, "Nets of a tetrahedron, a square pyramid and a triangular prism");
  const s = 66, h = (s * Math.sqrt(3)) / 2;
  tri(sb, 50, 200, s, true); tri(sb, 50 + s, 200, s, true); tri(sb, 50 + s / 2, 200 - h, s, true); tri(sb, 50 + s / 2, 200, s, false);
  // square pyramid
  const x = 310, y = 130, a = 80, t = 66, f = { fill: "#fde68a", stroke: INK, sw: 1.6 };
  sb.rect(x, y, a, a, { fill: "#93c5fd", stroke: INK, sw: 1.6 });
  sb.poly([[x, y], [x + a, y], [x + a / 2, y - t]], f); sb.poly([[x + a, y], [x + a, y + a], [x + a + t, y + a / 2]], f);
  sb.poly([[x + a, y + a], [x, y + a], [x + a / 2, y + a + t]], f); sb.poly([[x, y + a], [x, y], [x - t, y + a / 2]], f);
  // triangular prism
  const X = 510, Y = 120, w = 60, L = 95;
  [0, 1, 2].forEach((i) => sb.rect(X + i * w, Y, w, L, { fill: "#93c5fd", stroke: INK, sw: 1.6 }));
  sb.poly([[X + w, Y], [X + 2 * w, Y], [X + 1.5 * w, Y - (w * Math.sqrt(3)) / 2]], f);
  sb.poly([[X + w, Y + L], [X + 2 * w, Y + L], [X + 1.5 * w, Y + L + (w * Math.sqrt(3)) / 2]], f);
  txt(sb, 116, 316, "Regular tetrahedron"); txt(sb, 350, 316, "Square pyramid"); txt(sb, 600, 316, "Triangular prism");
  return sb.build();
}
function cylinderNet(): Scene {
  const sb = new SceneBuilder(720, 320, "Net of a cylinder");
  sb.ellipse(130, 90, 55, 16, { fill: "#bfdbfe", stroke: INK }); sb.ellipse(130, 220, 55, 16, { fill: "#bfdbfe", stroke: INK });
  sb.line(75, 90, 75, 220, { sw: 1.8 }); sb.line(185, 90, 185, 220, { sw: 1.8 });
  txt(sb, 200, 160, "h", 17, RED, "start"); txt(sb, 130, 270, "Cylinder");
  sb.arrow(235, 155, 305, 155, { stroke: GREY });
  sb.rect(340, 115, 345, 90, { fill: "#fed7aa", stroke: INK, sw: 1.8 });
  sb.circle(512, 71, 44, { fill: "#bfdbfe", stroke: INK }); sb.circle(512, 249, 44, { fill: "#bfdbfe", stroke: INK });
  sb.circle(512, 71, 2.5, { fill: INK }); sb.line(512, 71, 556, 71, { sw: 1.4 }); txt(sb, 534, 63, "r", 15, RED);
  txt(sb, 420, 100, "length = 2πr", 14, BLUE); txt(sb, 698, 165, "h", 17, RED, "start"); txt(sb, 640, 250, "Net");
  return sb.build();
}
function coneNet(): Scene {
  const sb = new SceneBuilder(720, 300, "A cone slit open becomes a sector of a circle");
  const cx = 190, cy = 140, r = 105;
  const pts: Pt[] = [[cx, cy]];
  for (let i = 0; i <= 40; i++) { const a = ((150 + (240 * i) / 40) * Math.PI) / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  sb.poly(pts, { fill: "#fde68a", stroke: INK, sw: 1.8 });
  sb.circle(cx, cy, 4, { fill: INK }); txt(sb, cx, cy - 12, "O");
  txt(sb, 142, 198, "l", 17, RED);
  sb.arrow(325, 140, 420, 140, { stroke: GREY }); txt(sb, 372, 126, "roll up", 13.5);
  sb.poly([[540, 50], [612, 200], [468, 200]], { fill: "#fde68a" });
  sb.ellipse(540, 200, 72, 18, { fill: "#fbbf24", stroke: INK });
  sb.line(540, 50, 468, 200, { sw: 1.8 }); sb.line(540, 50, 612, 200, { sw: 1.8 });
  txt(sb, 540, 38, "O"); txt(sb, 592, 118, "l", 17, RED, "start");
  txt(sb, 190, 275, "Sector (net of the curved surface)"); txt(sb, 540, 250, "Cone");
  return sb.build();
}
function octaDodeca(): Scene {
  const sb = new SceneBuilder(720, 350, "Octahedron, one of its nets, and a dodecahedron");
  solid(sb, [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], 120, 140, 85, { fills: ["#4ade80", "#fb923c", "#16a34a", "#c084fc"], turn: 18, tilt: 16 });
  const s = 54, h = (s * Math.sqrt(3)) / 2, x = 260, y = 165;
  [0, 1, 2].forEach((i) => { tri(sb, x + i * s, y, s, true, "#bbf7d0"); tri(sb, x + i * s + s / 2, y, s, false, "#bbf7d0"); });
  tri(sb, x + 1.5 * s, y - h, s, true, "#bbf7d0"); tri(sb, x + s, y + h, s, false, "#bbf7d0");
  const g = (1 + Math.sqrt(5)) / 2, k = 1 / g;
  const d: V3[] = [];
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) d.push([a, b, c]);
  for (const a of [-1, 1]) for (const b of [-1, 1]) d.push([0, a * k, b * g], [a * k, b * g, 0], [a * g, 0, b * k]);
  solid(sb, d, 600, 140, 58, { fills: ["#86efac", "#fca5a5", "#c4b5fd", "#fcd34d"], turn: 14, tilt: 24 });
  txt(sb, 120, 295, "Octahedron"); txt(sb, 355, 295, "A net of the octahedron"); txt(sb, 600, 295, "Dodecahedron");
  note(sb, 120, 320, "8 faces, 12 edges, 6 vertices"); note(sb, 355, 320, "11 different nets"); note(sb, 600, 320, "12 pentagon faces, 43,380 nets");
  return sb.build();
}
function stack(): Scene {
  const sb = new SceneBuilder(720, 300, "A stack of identical cubes");
  const list: V3[] = [];
  for (let z = 0; z < 4; z++) for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if (x + (3 - y) <= 3 - z) list.push([x, y, z]);
  if (list.length !== 20) throw new Error("the stack must have 20 cubes");
  cubes(sb, list, 230, 40, 38, GOLD);
  box(sb, 440, 70, 230, 150, ["Count layer by layer", "Top layer: 1 cube", "Second layer: 3 cubes", "Third layer: 6 cubes", "Bottom layer: 10 cubes", "Total: 20 cubes"], { fill: LBLUE, stroke: BLUE, size: 14, bold: [true, false, false, false, false, true] });
  return sb.build();
}

export const GT_DIAGRAMS_1: Record<string, () => Scene> = {
  gt_fern: fern,
  gt_carpet: carpetSteps,
  gt_gasket: gasketSteps,
  gt_midpoints: midpoints,
  gt_koch_bump: kochBump,
  gt_koch: kochSteps,
  gt_art: art,
  gt_cuts: cuts,
  gt_profiles: profiles,
  gt_solids: solids,
  gt_fev: faceEdgeVertex,
  gt_prisms: prisms,
  gt_pyramids: pyramids,
  gt_cube_fold: cubeFold,
  gt_six_shapes: sixShapes,
  gt_eleven: elevenNets,
  gt_cuboid_nets: cuboidNets,
  gt_tetra_shapes: tetraShapes,
  gt_other_nets: otherNets,
  gt_cylinder_net: cylinderNet,
  gt_cone_net: coneNet,
  gt_octa: octaDodeca,
  gt_stack: stack,
};
