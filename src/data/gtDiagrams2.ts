import { SceneBuilder } from "../components/sceneKit";
import type { Scene, Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, RED, LYELLOW, box } from "./harmKit";
import { cubes, drawView, view, solid, boxVerts, pyramidVerts, squares, iso, isoBounds, C30, WOOD, GOLD, MINT, SKY } from "./gtKit";
import type { V3, View, ViewName, Cell, Faces } from "./gtKit";
import * as S from "./gtShapes";

// Diagrams (part 2: shortest paths, projections and views, isometric drawing, competition corner, mind map) for Class VIII Maths
// "Exploring Some Geometric Themes". Views are computed from the cubes. Checked by scripts/check-geo-diagrams.mts.

const txt = (sb: SceneBuilder, x: number, y: number, t: string, size = 14, fill = INK, anchor: "start" | "middle" | "end" = "middle") => sb.text(x, y, t, { size, fill, anchor });
const note = (sb: SceneBuilder, x: number, y: number, t: string, size = 12.5, fill = GREY) => sb.text(x, y, t, { size, fill, bold: false });
const FACE = "#bbf7d0", FACE2 = "#86efac", FACE3 = "#dcfce7";
const NAMES: Record<ViewName, string> = { front: "Front view", top: "Top view", side: "Side view" };

/** the small square that marks a right angle at v, pointing towards p and q */
function right(sb: SceneBuilder, v: Pt, p: Pt, q: Pt, s = 11) {
  const unit = (a: Pt): Pt => { const dx = a[0] - v[0], dy = a[1] - v[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  const u = unit(p), w = unit(q);
  sb.poly([[v[0] + u[0] * s, v[1] + u[1] * s], [v[0] + (u[0] + w[0]) * s, v[1] + (u[1] + w[1]) * s], [v[0] + w[0] * s, v[1] + w[1] * s]], { stroke: INK, sw: 1.3, close: false, decor: true });
}
const dim = (sb: SceneBuilder, a: Pt, b: Pt) => {
  sb.line(a[0], a[1], b[0], b[1], { stroke: GREY, sw: 1.3 });
  for (const [tip, from] of [[a, b], [b, a]] as [Pt, Pt][]) {
    const dx = tip[0] - from[0], dy = tip[1] - from[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, bx = tip[0] - ux * 8, by = tip[1] - uy * 8;
    sb.poly([tip, [bx - uy * 4, by + ux * 4], [bx + uy * 4, by - ux * 4]], { fill: GREY, close: true, decor: true });
  }
};

// ── the ant and the laddu ──
const laddu = (sb: SceneBuilder, p: Pt, r = 9) => { sb.circle(p[0], p[1], r, { fill: "#facc15" }); sb.circle(p[0] - r * 0.3, p[1] - r * 0.3, r * 0.22, { fill: "#fef9c3" }); };
const ant = (sb: SceneBuilder, p: Pt) => {
  for (const [dx, r] of [[-7, 3.4], [-1, 2.6], [5, 3]] as [number, number][]) sb.circle(p[0] + dx, p[1], r, { fill: INK });
  for (const dx of [-6, -1, 4]) { sb.line(p[0] + dx, p[1], p[0] + dx - 3, p[1] + 7, { sw: 1.1, decor: true }); sb.line(p[0] + dx, p[1], p[0] + dx + 3, p[1] - 7, { sw: 1.1, decor: true }); }
};
/** a cuboid drawn from the front, a little above and from the right; P gives the screen point of (length, depth, height) */
function cuboid(sb: SceneBuilder, x: number, y: number, l: number, d: number, h: number, u: number, k = 0.5) {
  const P = (a: number, b: number, c: number): Pt => [x + a * u + b * u * k, y - c * u - b * u * k * 0.75];
  const f = (pts: Pt[], fill: string) => sb.poly(pts, { fill, stroke: INK, sw: 1.7 });
  f([P(0, 0, h), P(l, 0, h), P(l, d, h), P(0, d, h)], FACE3);
  f([P(l, 0, 0), P(l, d, 0), P(l, d, h), P(l, 0, h)], FACE2);
  f([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], FACE);
  return P;
}
function antCases(): Scene {
  const sb = new SceneBuilder(720, 260, "An ant and a laddu on a cuboid");
  const A = cuboid(sb, 55, 190, 8, 4, 4, 24);
  laddu(sb, A(4, 2, 4)); ant(sb, A(8, 2, 2));
  const B = cuboid(sb, 415, 190, 8, 4, 4, 24);
  laddu(sb, B(4, 0, 4)); ant(sb, B(8, 2, 2));
  txt(sb, 175, 225, "(a) Laddu at the centre of the top face"); txt(sb, 535, 225, "(b) Laddu at the centre of a top edge");
  note(sb, 360, 248, "The ant is at the centre of the side face and may walk only on the surface");
  return sb.build();
}
/** a net of an l by w by h cuboid: four rectangles in a column (back, top, front, base) and the two ends beside the top */
function crossNet(sb: SceneBuilder, x: number, y: number, l: number, w: number, h: number, u: number) {
  const o = (fill: string) => ({ fill, stroke: INK, sw: 1.6 });
  sb.rect(x, y, l * u, h * u, o(FACE)); sb.rect(x, y + h * u, l * u, w * u, o(FACE3)); sb.rect(x, y + (h + w) * u, l * u, h * u, o(FACE)); sb.rect(x, y + (2 * h + w) * u, l * u, w * u, o(FACE3));
  sb.rect(x - h * u, y + h * u, h * u, w * u, o(FACE2)); sb.rect(x + l * u, y + h * u, h * u, w * u, o(FACE2));
}
function antNets(): Scene {
  const sb = new SceneBuilder(720, 400, "The shortest path is a straight line on a suitable net");
  const u = 20;
  crossNet(sb, 110, 40, 8, 4, 4, u);
  const a: Pt = [110 + 4 * u, 40 + 6 * u], b: Pt = [110 + 10 * u, 40 + 6 * u];
  sb.line(a[0], a[1], b[0], b[1], { stroke: RED, sw: 3 }); laddu(sb, a); ant(sb, b);
  crossNet(sb, 440, 40, 8, 4, 4, u);
  const c: Pt = [440 + 4 * u, 40 + 8 * u], d: Pt = [440 + 10 * u, 40 + 6 * u], e: Pt = [440 + 8 * u, 40 + 8 * u];
  sb.poly([c, e, d], { stroke: BLUE, sw: 3, close: false }); sb.line(c[0], c[1], d[0], d[1], { stroke: RED, sw: 3 }); laddu(sb, c); ant(sb, d);
  txt(sb, 190, 372, "(a) Straight on the net: shortest"); txt(sb, 520, 372, "(b) Red is straight, blue is bent");
  return sb.build();
}
function ant8(): Scene {
  const sb = new SceneBuilder(720, 280, "A cuboid 8 cm long, 4 cm wide and 4 cm high");
  const P = cuboid(sb, 190, 215, 8, 4, 4, 34);
  const L = P(6, 0, 0), A = P(8, 2, 2);
  laddu(sb, L); ant(sb, A);
  dim(sb, [P(6, 0, 0)[0], 240], [P(8, 0, 0)[0], 240]); txt(sb, P(7, 0, 0)[0], 262, "2 cm", 13.5);
  txt(sb, P(3, 0, 0)[0], 262, "8 cm", 13.5); txt(sb, 180, 155, "4 cm", 13.5, INK, "end"); txt(sb, 195, 68, "4 cm", 13.5, INK, "end");
  sb.line(A[0] + 12, A[1], 548, A[1], { stroke: GREY, sw: 1 }); txt(sb, 554, A[1] + 5, "Ant: centre of face", 13, INK, "start");
  sb.line(L[0] - 10, L[1] - 6, L[0] - 60, L[1] - 40, { stroke: GREY, sw: 1 }); txt(sb, L[0] - 66, L[1] - 44, "Laddu", 13, INK, "end");
  return sb.build();
}
function ant8Nets(): Scene {
  const sb = new SceneBuilder(720, 400, "Choosing the right unfolding");
  const u = 20;
  crossNet(sb, 110, 30, 8, 4, 4, u);
  const a: Pt = [110 + 6 * u, 30 + 12 * u], b: Pt = [110 + 10 * u, 30 + 6 * u];
  sb.line(a[0], a[1], b[0], b[1], { stroke: BLUE, sw: 3, dash: "7 5" }); laddu(sb, a); ant(sb, b);
  // the right end now hangs from the front face
  const X = 430, Y = 30, o = (fill: string) => ({ fill, stroke: INK, sw: 1.6 });
  [0, 1, 2, 3].forEach((i) => sb.rect(X, Y + i * 4 * u, 8 * u, 4 * u, o(i % 2 ? FACE3 : FACE)));
  sb.rect(X - 4 * u, Y + 4 * u, 4 * u, 4 * u, o(FACE2)); sb.rect(X + 8 * u, Y + 8 * u, 4 * u, 4 * u, o(FACE2));
  const c: Pt = [X + 6 * u, Y + 12 * u], d: Pt = [X + 10 * u, Y + 10 * u];
  sb.line(c[0], c[1], d[0], d[1], { stroke: RED, sw: 3 }); laddu(sb, c); ant(sb, d);
  txt(sb, 190, 374, "The line leaves the net: no path", 13.5); txt(sb, 510, 374, "Better unfolding: length √20 cm", 13.5);
  return sb.build();
}
function ant30(): Scene {
  const sb = new SceneBuilder(720, 300, "A box 30 cm by 12 cm by 12 cm");
  const end = (x: number, ly: number, ax: boolean) => {
    sb.rect(x, 80, 120, 120, { fill: FACE, stroke: INK, sw: 1.7 });
    sb.line(x + 60, 80, x + 60, 200, { stroke: GREY, sw: 1, dash: "5 4" });
    if (ax) ant(sb, [x + 60, ly]); else laddu(sb, [x + 60, ly]);
  };
  end(60, 190, false); end(540, 90, true);
  const P = cuboid(sb, 250, 190, 7.5, 3, 3, 26, 0.55);
  ant(sb, P(7.5, 1.5, 2.75));
  txt(sb, 120, 62, "Left end", 13.5); txt(sb, 600, 62, "Right end", 13.5);
  txt(sb, 120, 225, "12 cm", 13); txt(sb, 600, 225, "12 cm", 13); txt(sb, P(3.75, 0, 0)[0], 215, "30 cm", 13);
  note(sb, 120, 250, "Laddu 1 cm above the bottom"); note(sb, 600, 250, "Ant 1 cm below the top");
  note(sb, 360, 280, "The laddu and the ant are on the middle lines of the two opposite end faces");
  return sb.build();
}
function ant30Nets(): Scene {
  const sb = new SceneBuilder(720, 400, "Two unfoldings: 42 cm and 40 cm");
  const u = 5.6, o = (fill: string) => ({ fill, stroke: INK, sw: 1.5 });
  const strip = (X: number, Y: number, leftAt: number) => {
    [0, 1, 2, 3].forEach((i) => sb.rect(X, Y + i * 12 * u, 30 * u, 12 * u, o(i % 2 ? FACE3 : FACE)));
    sb.rect(X - 12 * u, Y + leftAt * 12 * u, 12 * u, 12 * u, o(FACE2)); sb.rect(X + 30 * u, Y, 12 * u, 12 * u, o(FACE2));
  };
  strip(110, 40, 0);
  const a: Pt = [110 - 11 * u, 40 + 6 * u], b: Pt = [110 + 31 * u, 40 + 6 * u];
  sb.line(a[0], a[1], b[0], b[1], { stroke: BLUE, sw: 3 }); laddu(sb, a, 6); ant(sb, b);
  txt(sb, 110 + 15 * u, 30, "42 cm", 15, BLUE);
  const X = 450, Y = 40;
  strip(X, Y, 2);
  const s: Pt = [X - 1 * u, Y + 30 * u], t: Pt = [X + 31 * u, Y + 6 * u], k: Pt = [t[0], s[1]];
  sb.line(s[0], s[1], k[0], k[1], { stroke: GREY, sw: 2, dash: "6 4" }); sb.line(k[0], k[1], t[0], t[1], { stroke: GREY, sw: 2, dash: "6 4" });
  sb.line(s[0], s[1], t[0], t[1], { stroke: RED, sw: 3 }); right(sb, k, s, t); laddu(sb, s, 6); ant(sb, t);
  txt(sb, X + 14 * u, s[1] + 20, "32 cm", 14); txt(sb, k[0] + 12, Y + 19 * u, "24 cm", 14, INK, "start"); txt(sb, X + 9 * u, Y + 16 * u, "40 cm", 15, RED);
  txt(sb, 180, 355, "Over one long face: 42 cm", 13.5); txt(sb, 540, 355, "Across five faces: 40 cm", 13.5);
  note(sb, 360, 385, "The path that crosses more faces is shorter here");
  return sb.build();
}

// ── projections ──
function projPoint(): Scene {
  const sb = new SceneBuilder(720, 290, "The projection of a point on a plane");
  sb.poly([[210, 70], [350, 30], [350, 220], [210, 260]], { fill: LBLUE, stroke: INK, sw: 1.8 });
  const O: Pt = [285, 145], P: Pt = [520, 145], X: Pt = [315, 90];
  sb.line(O[0], O[1], P[0], P[1], { sw: 2, dash: "7 5" }); sb.line(O[0], O[1], X[0], X[1], { sw: 1.8 });
  right(sb, O, P, X, 13);
  sb.circle(P[0], P[1], 5, { fill: RED }); sb.circle(O[0], O[1], 4.5, { fill: BLUE });
  txt(sb, 536, 150, "P", 16, RED, "start"); txt(sb, 266, 165, "O", 16, BLUE); txt(sb, 328, 82, "X", 15); txt(sb, 232, 245, "M", 15);
  box(sb, 460, 185, 240, 76, ["OP is perpendicular to M", "O is the projection of P"], { fill: LYELLOW, stroke: ORANGE, size: 14 });
  return sb.build();
}
function projLine(): Scene {
  const sb = new SceneBuilder(720, 300, "The projection of a line");
  const plane = (x: number) => sb.poly([[x, 90], [x + 110, 40], [x + 110, 200], [x, 250]], { fill: LBLUE, stroke: INK, sw: 1.8 });
  const show = (a: Pt, b: Pt, c: Pt, d: Pt) => {
    sb.line(a[0], a[1], c[0], c[1], { stroke: GREY, sw: 1.4, dash: "5 4" }); sb.line(b[0], b[1], d[0], d[1], { stroke: GREY, sw: 1.4, dash: "5 4" });
    sb.line(a[0], a[1], b[0], b[1], { stroke: RED, sw: 3.5 }); sb.line(c[0], c[1], d[0], d[1], { stroke: BLUE, sw: 3.5 });
  };
  plane(70); show([230, 180], [290, 150], [105, 180], [165, 150]);
  plane(430); show([560, 200], [680, 118], [465, 200], [535, 168]);
  txt(sb, 190, 275, "Line parallel to the plane", 14); note(sb, 190, 293, "projection has the same length");
  txt(sb, 540, 275, "Line tilted to the plane", 14); note(sb, 540, 293, "projection is shorter");
  txt(sb, 345, 90, "Red: the line", 13.5, RED); txt(sb, 345, 112, "Blue: its projection", 13.5, BLUE);
  return sb.build();
}
function projProof(): Scene {
  const sb = new SceneBuilder(720, 300, "A projection is never longer than the line");
  sb.poly([[90, 90], [250, 25], [250, 220], [90, 285]], { fill: LBLUE, stroke: INK, sw: 1.8 });
  const D: Pt = [135, 205], C: Pt = [205, 135], A: Pt = [330, 205], B: Pt = [455, 190], E: Pt = [400, 135];
  sb.line(D[0], D[1], C[0], C[1], { stroke: BLUE, sw: 3.5 });
  sb.line(A[0], A[1], D[0], D[1], { stroke: GREY, sw: 1.4, dash: "5 4" }); sb.line(B[0], B[1], C[0], C[1], { stroke: GREY, sw: 1.4, dash: "5 4" });
  sb.line(A[0], A[1], E[0], E[1], { stroke: BLUE, sw: 2.6, dash: "8 5" }); sb.line(A[0], A[1], B[0], B[1], { stroke: RED, sw: 3.5 });
  right(sb, D, C, A); right(sb, C, D, B); right(sb, E, A, B);
  txt(sb, 120, 222, "D"); txt(sb, 208, 122, "C"); txt(sb, 322, 228, "A"); txt(sb, 472, 196, "B"); txt(sb, 408, 125, "E");
  txt(sb, 156, 160, "p", 17, BLUE); txt(sb, 350, 158, "p", 17, BLUE); txt(sb, 398, 224, "l", 17, RED);
  box(sb, 505, 60, 200, 128, ["AE ⊥ BC", "AECD is a rectangle", "so AE = DC = p", "Triangle AEB is right", "angled at E, so l ≥ p"], { fill: LYELLOW, stroke: ORANGE, size: 14 });
  return sb.build();
}
function projSolids(): Scene {
  const sb = new SceneBuilder(720, 300, "Projections of a cube and a cone on a wall");
  const wall = (x: number) => sb.poly([[x, 85], [x + 120, 30], [x + 120, 220], [x, 275]], { fill: LBLUE, stroke: INK, sw: 1.8 });
  wall(40);
  const P = cuboid(sb, 240, 215, 1.6, 1.6, 1.6, 40);
  const f = [[62, 130], [100, 112], [100, 164], [62, 182]] as Pt[];
  sb.poly(f, { fill: "#93c5fd", stroke: INK, sw: 1.8 });
  [P(0, 0, 1.6), P(0, 0, 0)].forEach((p, i) => sb.line(p[0], p[1], f[i ? 3 : 0][0], f[i ? 3 : 0][1], { stroke: GREY, sw: 1.2, dash: "5 4" }));
  wall(410);
  sb.poly([[620, 100], [662, 220], [578, 220]], { fill: "#fde68a" }); sb.ellipse(620, 220, 42, 11, { fill: "#fbbf24", stroke: INK });
  sb.line(620, 100, 578, 220, { sw: 1.7 }); sb.line(620, 100, 662, 220, { sw: 1.7 });
  const t: Pt[] = [[470, 105], [498, 195], [442, 208]];
  sb.poly(t, { fill: "#93c5fd", stroke: INK, sw: 1.8 });
  sb.line(620, 100, 470, 105, { stroke: GREY, sw: 1.2, dash: "5 4" }); sb.line(578, 220, 442, 208, { stroke: GREY, sw: 1.2, dash: "5 4" });
  txt(sb, 200, 285, "Cube: a square"); txt(sb, 580, 285, "Cone: a triangle");
  return sb.build();
}
function projSame(): Scene {
  const sb = new SceneBuilder(720, 290, "Different objects can have the same projection");
  const wall = (x: number) => sb.poly([[x, 75], [x + 110, 30], [x + 110, 205], [x, 250]], { fill: LBLUE, stroke: INK, sw: 1.8 });
  wall(40);
  sb.line(70, 150, 120, 130, { stroke: BLUE, sw: 4 });
  for (const [x, y] of [[190, 120], [235, 150], [270, 185]] as Pt[]) { sb.line(x, y + 20, x + 50, y, { stroke: RED, sw: 3.5 }); }
  sb.line(120, 130, 240, 120, { stroke: GREY, sw: 1.2, dash: "5 4" }); sb.line(70, 150, 190, 140, { stroke: GREY, sw: 1.2, dash: "5 4" });
  wall(400);
  sb.poly([[425, 120], [475, 100], [475, 160], [425, 180]], { fill: "#93c5fd", stroke: INK, sw: 1.8 });
  cuboid(sb, 560, 210, 1, 1.2, 1.2, 36); cuboid(sb, 620, 175, 1, 1.2, 1.2, 36);
  sb.line(475, 100, 560, 130, { stroke: GREY, sw: 1.2, dash: "5 4" }); sb.line(425, 180, 560, 208, { stroke: GREY, sw: 1.2, dash: "5 4" });
  txt(sb, 190, 272, "Lines at different places"); txt(sb, 560, 272, "Short and long cuboids");
  return sb.build();
}
function threePlanes(): Scene {
  const sb = new SceneBuilder(720, 360, "Front view, top view and side view");
  const shape: V3[] = [[0, 0, 0], [1, 0, 0], [1, 0, 1]];
  cubes(sb, shape, 140, 90, 46, GOLD);
  txt(sb, 140, 250, "The solid");
  const c = 40;
  drawView(sb, view(shape, "front"), 330, 160, c, "#fde68a");
  drawView(sb, view(shape, "top"), 330, 290, c, "#e0a458");
  drawView(sb, view(shape, "side"), 530, 160, c, "#c98a36");
  txt(sb, 370, 60, "Front view"); note(sb, 370, 182, "on the vertical plane");
  txt(sb, 370, 230, "Top view"); note(sb, 370, 312, "on the horizontal plane");
  txt(sb, 550, 60, "Side view"); note(sb, 550, 182, "on the side plane");
  note(sb, 360, 345, "Three planes at right angles to each other give three views of the same object");
  return sb.build();
}
function viewsLines(): Scene {
  const sb = new SceneBuilder(720, 340, "Three views of three line segments");
  const cols = [90, 300, 510], rows = [55, 140, 225];
  ["Front view", "Top view", "Side view"].forEach((t, i) => txt(sb, cols[i] + 65, 35, t));
  const lines: Pt[][][] = [
    [[[20, 30], [110, 30]], [[20, 30], [110, 30]], [[30, 30], [34, 30]]],
    [[[20, 30], [110, 30]], [[20, 22], [110, 45]], [[30, 30], [53, 30]]],
    [[[20, 30], [110, 30]], [[20, 12], [110, 55]], [[30, 30], [73, 30]]],
  ];
  rows.forEach((y, r) => cols.forEach((x, k) => { sb.rect(x, y, 130, 66, { stroke: INK, sw: 1.4 }); const [a, b] = lines[r][k]; sb.line(x + a[0], y + a[1], x + b[0], y + b[1], { stroke: BLUE, sw: 3 }); }));
  ["(1)", "(2)", "(3)"].forEach((t, r) => txt(sb, 55, rows[r] + 38, t));
  note(sb, 360, 320, "In (1) the line points straight at the side plane, so its side view is only a dot");
  return sb.build();
}
function viewsSolids(): Scene {
  const sb = new SceneBuilder(720, 590, "Views of solids standing upright");
  ["Solid", "Front view", "Top view", "Side view"].forEach((t, i) => txt(sb, [95, 285, 455, 625][i], 30, t));
  const g = ["#93c5fd", "#bfdbfe", "#dbeafe", "#a5b4fc"], f = { fill: "#fde68a", stroke: INK, sw: 1.8 };
  const row = (i: number) => 95 + i * 105;
  solid(sb, boxVerts(1, 1, 1), 95, row(0), 48, { fills: g });
  sb.rect(255, row(0) - 28, 56, 56, f); sb.rect(427, row(0) - 28, 56, 56, f); sb.rect(597, row(0) - 28, 56, 56, f);
  sb.rect(65, row(1) - 30, 60, 60, { fill: "#93c5fd" }); sb.ellipse(95, row(1) + 30, 30, 9, { fill: "#93c5fd", stroke: INK }); sb.ellipse(95, row(1) - 30, 30, 9, { fill: "#bfdbfe", stroke: INK }); sb.line(65, row(1) - 30, 65, row(1) + 30); sb.line(125, row(1) - 30, 125, row(1) + 30);
  sb.rect(258, row(1) - 33, 50, 66, f); sb.circle(455, row(1), 27, f); sb.rect(600, row(1) - 33, 50, 66, f);
  sb.poly([[95, row(2) - 38], [128, row(2) + 28], [62, row(2) + 28]], { fill: "#93c5fd" }); sb.ellipse(95, row(2) + 28, 33, 9, { fill: "#bfdbfe", stroke: INK }); sb.line(95, row(2) - 38, 62, row(2) + 28); sb.line(95, row(2) - 38, 128, row(2) + 28);
  sb.poly([[283, row(2) - 34], [316, row(2) + 32], [250, row(2) + 32]], f); sb.circle(455, row(2), 33, f); sb.circle(455, row(2), 3, { fill: INK }); sb.poly([[625, row(2) - 34], [658, row(2) + 32], [592, row(2) + 32]], f);
  // a triangular prism lying on a rectangular face, its triangle facing the side
  solid(sb, [[0, 0, 0], [2, 0, 0], [0, 1.2, 0], [2, 1.2, 0], [0, 0.6, 1], [2, 0.6, 1]], 95, row(3), 44, { fills: g, turn: 30 });
  sb.rect(238, row(3) - 24, 90, 48, f); sb.line(238, row(3), 328, row(3), { stroke: "#fde68a", sw: 0.1, decor: true });
  sb.rect(410, row(3) - 28, 90, 56, f); sb.line(410, row(3), 500, row(3), { sw: 1.8 });
  sb.poly([[625, row(3) - 26], [655, row(3) + 24], [595, row(3) + 24]], f);
  solid(sb, pyramidVerts(4, 1, 1.5), 95, row(4), 42, { fills: g, turn: 30 });
  sb.poly([[283, row(4) - 34], [316, row(4) + 32], [250, row(4) + 32]], f);
  sb.rect(425, row(4) - 30, 60, 60, f); sb.line(425, row(4) - 30, 485, row(4) + 30, { sw: 1.6 }); sb.line(485, row(4) - 30, 425, row(4) + 30, { sw: 1.6 });
  sb.poly([[625, row(4) - 34], [658, row(4) + 32], [592, row(4) + 32]], f);
  ["Cube", "Cylinder", "Cone", "Lying prism", "Square pyramid"].forEach((t, i) => note(sb, 95, row(i) + 55, t, 13, INK));
  return sb.build();
}
function shadow(): Scene {
  const sb = new SceneBuilder(720, 300, "A torch casts a shadow on a wall");
  sb.rect(60, 125, 70, 40, { fill: "#475569" }); sb.poly([[130, 118], [155, 105], [155, 185], [130, 172]], { fill: "#94a3b8" });
  sb.poly([[155, 120], [620, 40], [620, 250], [155, 170]], { fill: "#fef9c3" });
  sb.rect(330, 118, 26, 54, { fill: "#ea580c" });
  sb.rect(620, 25, 22, 245, { fill: "#cbd5e1", stroke: INK });
  sb.rect(622, 92, 18, 106, { fill: "#1e293b" });
  txt(sb, 105, 215, "Torch"); txt(sb, 343, 215, "Object"); txt(sb, 625, 292, "Shadow on the wall", 13.5);
  note(sb, 360, 262, "Move the torch closer to the object and the shadow grows");
  return sb.build();
}

// ── cubes and their views ──
/** the front, top and side views of a solid, side by side, centred under (cx) with their baseline at y */
function threeViews(sb: SceneBuilder, list: V3[], x: number, y: number, c: number, gap: number, fill = "#dbeafe") {
  let X = x;
  for (const n of ["front", "top", "side"] as ViewName[]) {
    const v = view(list, n), w = Math.max(v.w * c, 78);
    drawView(sb, v, X + (w - v.w * c) / 2, y, c, fill);
    txt(sb, X + w / 2, y + 24, NAMES[n], 13);
    X += w + gap;
  }
  return X - gap;
}
const widthOf = (list: V3[], c: number, gap: number) => (["front", "top", "side"] as ViewName[]).reduce((s, n) => s + Math.max(view(list, n).w * c, 78), 0) + 2 * gap;
function withViews(list: V3[], caption: string, label: string, f: Faces = WOOD, extra?: string): Scene {
  const s = 30, c = 28, gap = 34;
  const [, y0, , y1] = isoBounds(list, s);
  const hIso = y1 - y0, hView = Math.max(...(["front", "top", "side"] as ViewName[]).map((n) => view(list, n).h)) * c;
  const H = Math.max(hIso, hView) + 110;
  const sb = new SceneBuilder(720, H, caption);
  const wv = widthOf(list, c, gap);
  const [a0, , a1] = isoBounds(list, s);
  const wIso = a1 - a0;
  const x = (720 - wIso - 60 - wv) / 2;
  cubes(sb, list, x + wIso / 2, 24 + (H - 80 - hIso) / 2, s, f);
  txt(sb, x + wIso / 2, H - 32, label, 13.5);
  threeViews(sb, list, x + wIso + 60, H - 56, c, gap);
  if (extra) note(sb, 360, H - 8, extra);
  return sb.build();
}
function combos(): Scene {
  const sb = new SceneBuilder(720, 490, "Six combinations of identical cubes");
  S.COMBOS.forEach((list, i) => {
    const cx = 125 + (i % 3) * 235, [, y0, , y1] = isoBounds(list, 30);
    cubes(sb, list, cx, 14 + Math.floor(i / 3) * 230 + (182 - (y1 - y0)) / 2, 30, WOOD);
    txt(sb, cx, 220 + Math.floor(i / 3) * 230, `Solid ${i + 1}`);
  });
  note(sb, 360, 478, "The shaded faces are the front faces");
  return sb.build();
}
function q3(): Scene {
  const sb = new SceneBuilder(720, 360, "Which solid has these three views?");
  let x = 80;
  S.Q3_VIEWS.forEach((g) => { const v = view(S.Q3_SOLID, g.name); drawView(sb, v, x, 120, 30); txt(sb, x + (v.w * 30) / 2, 145, NAMES[g.name], 13.5); x += v.w * 30 + 70; });
  cubes(sb, S.Q3_SOLID, 330, 172, 30, WOOD);
  box(sb, 520, 210, 180, 90, ["This solid fits all", "three views: it is", "option (ii)"], { fill: LGREEN, stroke: GREEN, size: 14, bold: [false, false, true] });
  return sb.build();
}
/** the given views of question 4 (with its dashed hidden edges) and a solid that has them */
function q4(i: number): Scene {
  const c = 30, sb = new SceneBuilder(720, 380, "Views given in the question and a solid that has them");
  let x = 90;
  S.Q4_VIEWS[i].forEach((g) => { const v = view(S.Q4_SOLIDS[i], g.name); drawView(sb, v, x, 120, c, "#dbeafe", { dashed: g.dashed }); txt(sb, x + (v.w * c) / 2, 145, NAMES[g.name], 13.5); x += v.w * c + 80; });
  const [, y0, , y1] = isoBounds(S.Q4_SOLIDS[i], 32);
  cubes(sb, S.Q4_SOLIDS[i], 300, 170 + (180 - (y1 - y0)) / 2, 32, SKY);
  box(sb, 480, 230, 200, 56, [`A solid made of`, `${S.Q4_SOLIDS[i].length} unit cubes`], { fill: LYELLOW, stroke: ORANGE, size: 14 });
  return sb.build();
}
function viewAnswer(i: number): Scene {
  return withViews(S.COMBOS[i], `Solid ${i + 1} and its three views`, `Solid ${i + 1}`, WOOD, "Lines inside a view show where the depth changes");
}
function letterC(): Scene { return withViews(S.LETTER_C, "Eight cubes forming the letter C", "8 cubes", GOLD, "From the side it is one column of 4, from the top one row of 3"); }
function letterSolid(list: V3[], caption: string, names: [ViewName, string][]): Scene {
  const sb = new SceneBuilder(720, 340, caption);
  cubes(sb, list, 150, 70, 28, GOLD);
  txt(sb, 150, 312, `${list.length} cubes`);
  let x = 330;
  for (const [n, label] of names) {
    const v = view(list, n), c = 24;
    const flip = n === "side" && label.includes("left");
    const shown: View = flip ? { w: v.w, h: v.h, cells: new Map([...v.cells].map(([k, d]) => { const [a, b] = k.split(",").map(Number); return [`${v.w - 1 - a},${b}`, d]; })) } : v;
    drawView(sb, shown, x, 190, c, "#7dd3fc", { grid: true });
    txt(sb, x + (v.w * c) / 2, 215, label, 13);
    x += v.w * c + 34;
  }
  return sb.build();
}
const letterCA = () => letterSolid(S.SOLID_CA, "C from the front and A from the top", [["front", "Front: C"], ["top", "Top: A"]]);
const letterCAF = () => letterSolid(S.SOLID_CAF, "C from the front, A from the top, F from the side", [["front", "Front: C"], ["top", "Top: A"], ["side", "From the left: F"]]);
const letterLT = () => letterSolid(S.SOLID_LT, "L from the front and T from the top", [["front", "Front: L"], ["top", "Top: T"]]);

// ── projections of a cube in different positions ──
export function hull2(pts: Pt[]): Pt[] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: Pt[]) => { const h: Pt[] = []; for (const q of list) { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], q) <= 1e-6) h.pop(); h.push(q); } return h.slice(0, -1); };
  return [...half(p), ...half([...p].reverse())];
}
/** the outline of a cube of side 1 seen along the direction d */
export function cubeOutline(d: V3, s: number, cx: number, cy: number): Pt[] {
  const len = Math.hypot(...d), n: V3 = [d[0] / len, d[1] / len, d[2] / len];
  const up: V3 = Math.abs(n[2]) > 0.99 ? [0, 1, 0] : [0, 0, 1];
  const a: V3 = [n[1] * up[2] - n[2] * up[1], n[2] * up[0] - n[0] * up[2], n[0] * up[1] - n[1] * up[0]];
  const al = Math.hypot(...a), u: V3 = [a[0] / al, a[1] / al, a[2] / al];
  const v: V3 = [u[1] * n[2] - u[2] * n[1], u[2] * n[0] - u[0] * n[2], u[0] * n[1] - u[1] * n[0]];
  const pts: Pt[] = boxVerts(1, 1, 1).map((q) => { const w: V3 = [q[0] - 0.5, q[1] - 0.5, q[2] - 0.5]; return [cx + s * (w[0] * u[0] + w[1] * u[1] + w[2] * u[2]), cy - s * (w[0] * v[0] + w[1] * v[1] + w[2] * v[2])]; });
  return hull2(pts);
}
function cubeShadows(): Scene {
  const sb = new SceneBuilder(720, 250, "Shapes that the projection of a cube can take");
  const dirs: V3[] = [[0, 1, 0], [0.55, 1, 0], [0.45, 1, 0.3], [1, 1, 1]];
  dirs.forEach((d, i) => sb.poly(cubeOutline(d, 82, 95 + i * 178, 105), { fill: ["#93c5fd", "#fde68a", "#bbf7d0", "#ddd6fe"][i], stroke: INK, sw: 2 }));
  [["Square", "face parallel to plane"], ["Rectangle", "turned about an edge"], ["Hexagon", "turned in a general way"], ["Regular hexagon", "balanced on a corner"]].forEach(([a, b], i) => { txt(sb, 95 + i * 178, 205, a); note(sb, 95 + i * 178, 228, b); });
  return sb.build();
}

// ── isometric drawing ──
function isoCube(): Scene {
  const sb = new SceneBuilder(720, 290, "The isometric projection of a cube is a regular hexagon");
  const hex = (cx: number, glass: boolean) => {
    const cy = 120, r = 90, p: Pt[] = [0, 1, 2, 3, 4, 5].map((i) => { const a = -Math.PI / 2 + (i * Math.PI) / 3; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
    sb.poly(p, { fill: "#dbeafe", stroke: INK, sw: 2.2 });
    [1, 3, 5].forEach((i) => sb.poly([[cx, cy], p[i]], { stroke: INK, sw: 2.2, close: false }));
    [0, 2, 4].forEach((i) => sb.poly([[cx, cy], p[i]], { stroke: glass ? INK : GREY, sw: glass ? 2.2 : 1.5, dash: glass ? undefined : "6 4", close: false }));
  };
  hex(200, false); hex(520, true);
  txt(sb, 200, 245, "Cube balanced on a corner"); note(sb, 200, 268, "dashed edges are hidden");
  txt(sb, 520, 245, "Glass cube: all edges seen"); note(sb, 520, 268, "all 12 edges look equally long");
  return sb.build();
}
/** a patch of isometric grid paper inside the rectangle */
function isoPaper(sb: SceneBuilder, x: number, y: number, w: number, h: number, s: number) {
  const dx = s * C30, faint = { stroke: "#cbd5e1", sw: 1, decor: true };
  for (let i = 0; i * dx <= w + 0.1; i++) sb.line(x + i * dx, y, x + i * dx, y + h, faint);
  const slope = 0.5 / C30;
  for (const sg of [1, -1]) {
    for (let k = -Math.ceil((w * slope) / s) - 1; k * s <= h + w * slope + s; k++) {
      const y0 = y + k * s + (sg < 0 ? 0 : 0);
      const at = (px: number) => y0 + (sg > 0 ? (px - x) : (x + w - px)) * slope;
      const clip = (yy: number) => (sg > 0 ? x + (yy - y0) / slope : x + w - (yy - y0) / slope);
      let a = x, b = x + w;
      const lo = Math.min(clip(y), clip(y + h)), hi = Math.max(clip(y), clip(y + h));
      a = Math.max(a, lo); b = Math.min(b, hi);
      if (b - a > 1) sb.line(a, at(a), b, at(b), faint);
    }
  }
}
function isoGrid(): Scene {
  const sb = new SceneBuilder(720, 320, "Isometric grid paper and its three directions");
  isoPaper(sb, 40, 30, 330, 250, 30);
  const O: Pt = [540, 160];
  sb.arrow(O[0], O[1], O[0], O[1] - 100, { sw: 3 });
  sb.arrow(O[0], O[1], O[0] - 100 * C30, O[1] + 50, { sw: 3 });
  sb.arrow(O[0], O[1], O[0] + 100 * C30, O[1] + 50, { sw: 3 });
  txt(sb, 540, 45, "height  |", 16); txt(sb, 438, 238, "depth  /", 16); txt(sb, 648, 238, "length  \\", 16);
  note(sb, 540, 280, "Each direction of the solid has its own grid direction");
  return sb.build();
}
function isoCubesOnGrid(): Scene {
  const sb = new SceneBuilder(720, 300, "A 1 by 1 by 1 cube and a 2 by 2 by 2 cube");
  const s = 34;
  isoPaper(sb, 40, 25, 640, 220, s);
  const block = (n: number) => Array.from({ length: n * n * n }, (_, i): V3 => [i % n, Math.floor(i / n) % n, Math.floor(i / (n * n))]);
  cubes(sb, block(1), 160, 100, s, { top: "#ffffff", front: "#ffffff", side: "#ffffff" });
  cubes(sb, block(2), 360, 70, s, { top: "#ffffff", front: "#ffffff", side: "#ffffff" });
  cubes(sb, block(2), 560, 70, s, { top: "#475569", front: "#cbd5e1", side: "#ffffff" });
  txt(sb, 160, 275, "1 × 1 × 1"); txt(sb, 360, 275, "2 × 2 × 2"); txt(sb, 560, 275, "2 × 2 × 2 shaded");
  return sb.build();
}
const FOUR: Cell[][] = [[[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 2]], [[0, 0], [0, 1], [1, 1], [1, 2]], [[0, 0], [1, 0], [2, 0], [1, 1]]];
function tetris(): Scene {
  const sb = new SceneBuilder(720, 200, "The five Tetris shapes: four squares joined along sides");
  const cols = ["#fb7185", "#fde047", "#67e8f9", "#a3e635", "#f472b6"], at = [30, 195, 335, 450, 580];
  FOUR.forEach((c, i) => { squares(sb, c, at[i], 40, 34, cols[i]); });
  ["(i)", "(ii)", "(iii)", "(iv)", "(v)"].forEach((t, i) => txt(sb, [98, 229, 369, 484, 631][i], 175, t));
  return sb.build();
}
function rows(): Scene {
  const sb = new SceneBuilder(720, 300, "A row of four cubes along the three directions");
  const along = (k: 0 | 1 | 2): V3[] => [0, 1, 2, 3].map((i) => { const p: V3 = [0, 0, 0]; p[k] = i; return p; });
  const f = { top: "#e2e8f0", front: "#94a3b8", side: "#ffffff" };
  [along(0), along(1), along(2)].forEach((list, i) => { const [, y0, , y1] = isoBounds(list, 34); cubes(sb, list, 125 + i * 235, 30 + (200 - (y1 - y0)) / 2, 34, f); });
  txt(sb, 125, 265, "Along the length  \\"); txt(sb, 360, 265, "Along the depth  /"); txt(sb, 595, 265, "Along the height  |");
  return sb.build();
}
function tetracubes(): Scene {
  const sb = new SceneBuilder(720, 400, "The eight ways of gluing four cubes");
  S.TETRACUBES.forEach((t, i) => {
    const cx = 95 + (i % 4) * 177, row = Math.floor(i / 4), [, y0, , y1] = isoBounds(t.cubes, 28);
    cubes(sb, t.cubes, cx, 25 + row * 190 + (115 - (y1 - y0)) / 2, 28, i < 5 ? MINT : GOLD);
    txt(sb, cx, 165 + row * 190, t.name, 13.5);
  });
  note(sb, 360, 392, "Green: the 5 flat shapes. Gold: the 3 shapes that cannot lie flat");
  return sb.build();
}
function threeFigures(): Scene {
  const sb = new SceneBuilder(720, 300, "Three figures to draw on an isometric grid");
  [S.ISO_L, S.ISO_T, S.ISO_STAIRS].forEach((list, i) => { const [, y0, , y1] = isoBounds(list, 36); cubes(sb, list, 120 + i * 238, 25 + (215 - (y1 - y0)) / 2, 36, { top: "#e2e8f0", front: "#cbd5e1", side: "#ffffff" }); });
  txt(sb, 120, 275, "L shape: 5 cubes"); txt(sb, 358, 275, "T shape: 4 cubes"); txt(sb, 596, 275, "Staircase: 18 cubes");
  return sb.build();
}
function impossible(): Scene {
  const sb = new SceneBuilder(720, 360, "The impossible triangle");
  const n = 4, s = 30;
  // three straight bars: along the length, then back towards the front, then upwards; the far end lands on the starting cube
  const path: V3[] = [...Array.from({ length: n + 1 }, (_, i): V3 => [i, 0, 0]), ...Array.from({ length: n }, (_, i): V3 => [n, -(i + 1), 0]), ...Array.from({ length: n - 1 }, (_, i): V3 => [n, -n, i + 1])];
  const [x0, y0, x1] = isoBounds([...path, [n, -n, n]], s);
  const ox = 220 - (x0 + x1) / 2, oy = 45 - y0;
  const P = iso(ox, oy, s);
  const face = (pts: Pt[], fill: string) => sb.poly(pts, { fill, stroke: INK, sw: 1.4 });
  const draw = ([x, y, z]: V3, which: string[] = ["front", "side", "top"]) => {
    if (which.includes("front")) face([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], "#64748b");
    if (which.includes("side")) face([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], "#1e293b");
    if (which.includes("top")) face([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], "#e2e8f0");
  };
  // the last cube is drawn without its top, so that the bar it "meets" shows through there and the corner looks joined
  path.forEach((c, i) => draw(c, i === path.length - 1 ? ["front", "side"] : undefined));
  draw([0, 0, 0], ["front", "top"]);
  box(sb, 440, 100, 250, 130, ["It looks like a closed", "triangle, but the two ends", "are really far apart.", "A drawing loses depth,", "so the eye joins them"], { fill: LYELLOW, stroke: ORANGE, size: 14, bold: [true, true, false, false, false] });
  return sb.build();
}

// ── competition corner ──
function painted(): Scene {
  const sb = new SceneBuilder(720, 300, "A painted cube cut into 27 small cubes");
  const list: V3[] = Array.from({ length: 27 }, (_, i) => [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9)]);
  cubes(sb, list, 190, 28, 40, { top: "#fcd34d", front: "#34d399", side: "#fb7185" });
  box(sb, 400, 50, 290, 190, ["Cut n × n × n small cubes", "3 faces painted: 8", "2 faces painted: 12(n − 2)", "1 face painted: 6(n − 2)^{2}", "No face painted: (n − 2)^{3}", "Here n = 3: 8, 12, 6, 1"], { fill: LBLUE, stroke: BLUE, size: 15, bold: [true, false, false, false, false, true] });
  return sb.build();
}
function die(): Scene {
  const sb = new SceneBuilder(720, 280, "Opposite faces of a die in a net");
  const cross: Cell[] = [[1, 0], [1, 1], [0, 2], [1, 2], [2, 2], [1, 3]];
  const num = [1, 2, 3, 6, 4, 5], col = ["#fca5a5", "#93c5fd", "#86efac", "#fca5a5", "#86efac", "#93c5fd"];
  squares(sb, cross, 120, 30, 54, (i) => col[i]);
  cross.forEach(([i, j], k) => txt(sb, 147 + i * 54, 64 + j * 54, String(num[k]), 22));
  box(sb, 380, 70, 300, 130, ["Opposite faces add to 7", "1 and 6", "2 and 5", "3 and 4", "They never share an edge in the net"], { fill: LYELLOW, stroke: ORANGE, size: 15, bold: [true, false, false, false, false] });
  return sb.build();
}
function cornerPath(): Scene {
  const sb = new SceneBuilder(720, 290, "The shortest path between opposite corners of a cube");
  const u = 60;
  const P = cuboid(sb, 70, 220, 2, 2, 2, u, 0.55);
  sb.poly([P(0, 0, 0), P(2, 0, 1), P(2, 2, 2)], { stroke: RED, sw: 3, close: false });
  txt(sb, P(0, 0, 0)[0] - 12, P(0, 0, 0)[1] + 14, "A", 16); txt(sb, P(2, 2, 2)[0] + 14, P(2, 2, 2)[1] - 4, "B", 16);
  sb.rect(390, 80, 130, 130, { fill: FACE, stroke: INK, sw: 1.7 }); sb.rect(520, 80, 130, 130, { fill: FACE2, stroke: INK, sw: 1.7 });
  sb.line(390, 210, 650, 80, { stroke: RED, sw: 3 }); txt(sb, 376, 226, "A", 16); txt(sb, 664, 76, "B", 16);
  txt(sb, 455, 235, "2 m", 13.5); txt(sb, 585, 235, "2 m", 13.5); txt(sb, 372, 150, "2 m", 13.5, INK, "end");
  txt(sb, 150, 270, "Cube of side 2 m"); txt(sb, 520, 270, "Unfolded: length √20 m");
  return sb.build();
}

// ── mind map ──
function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Exploring Some Geometric Themes: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Fractals", col: "#a21caf", tint: "#fae8ff", leaves: ["Carpet: 8^{n} squares", "Triangle: 3^{n} pieces", "Koch: 3 × 4^{n} sides"] },
    { n: "2", t: "Solids", col: "#b45309", tint: "#fef3c7", leaves: ["Prism: n + 2, 3n, 2n", "Pyramid: n + 1, 2n, n + 1", "Profiles change with view"] },
    { n: "3", t: "Nets", col: "#2563eb", tint: "#dbeafe", leaves: ["Cube: 11 nets", "Tetrahedron: 2 nets", "Cone: a sector"] },
    { n: "4", t: "Shortest path", col: "#b91c1c", tint: "#fee2e2", leaves: ["Unfold into a net", "Draw a straight line", "Try every unfolding"] },
    { n: "5", t: "Projections", col: "#0f766e", tint: "#ccfbf1", leaves: ["Perpendicular to a plane", "Never longer than the line", "Parallel stays parallel"] },
    { n: "6", t: "Three views", col: "#15803d", tint: "#dcfce7", leaves: ["Front, top and side", "Shadows in sunlight", "One view is not enough"] },
    { n: "7", t: "Isometric", col: "#c2410c", tint: "#ffedd5", leaves: ["All edges look equal", "Cube looks a hexagon", "Impossible figures"] },
    { n: "8", t: "Competition", col: "#7c3aed", tint: "#ede9fe", leaves: ["F + V − E = 2", "Painted cube counts", "Dice: opposites add to 7"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 14, "GEOMETRY", { size: 24, fill: "#ffffff" }); sb.text(cx, cy + 22, "themes", { size: 18, fill: "#fbbf24" });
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
    ["Fractals", "the same pattern again", "at smaller and smaller sizes", "#a21caf"],
    ["Surfaces", "a path on a solid", "is a straight line on a net", "#b91c1c"],
    ["Drawings", "one picture loses depth", "so use three views", "#0f766e"],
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

export const GT_DIAGRAMS_2: Record<string, () => Scene> = {
  gt_ant_cases: antCases,
  gt_ant_nets: antNets,
  gt_ant8: ant8,
  gt_ant8_nets: ant8Nets,
  gt_ant30: ant30,
  gt_ant30_nets: ant30Nets,
  gt_proj_point: projPoint,
  gt_proj_line: projLine,
  gt_proj_proof: projProof,
  gt_proj_solids: projSolids,
  gt_proj_same: projSame,
  gt_three_planes: threePlanes,
  gt_views_lines: viewsLines,
  gt_views_solids: viewsSolids,
  gt_shadow: shadow,
  gt_combos: combos,
  gt_combo1: () => viewAnswer(0),
  gt_combo2: () => viewAnswer(1),
  gt_combo3: () => viewAnswer(2),
  gt_combo4: () => viewAnswer(3),
  gt_combo5: () => viewAnswer(4),
  gt_combo6: () => viewAnswer(5),
  gt_q3: q3,
  gt_q4a: () => q4(0),
  gt_q4b: () => q4(1),
  gt_q4c: () => q4(2),
  gt_letter_c: letterC,
  gt_letter_ca: letterCA,
  gt_letter_caf: letterCAF,
  gt_letter_lt: letterLT,
  gt_cube_shadows: cubeShadows,
  gt_iso_cube: isoCube,
  gt_iso_grid: isoGrid,
  gt_iso_cubes: isoCubesOnGrid,
  gt_tetris: tetris,
  gt_rows: rows,
  gt_tetracubes: tetracubes,
  gt_three_figs: threeFigures,
  gt_impossible: impossible,
  gt_painted: painted,
  gt_die: die,
  gt_corner_path: cornerPath,
  gt_mindmap: mindMap,
};
