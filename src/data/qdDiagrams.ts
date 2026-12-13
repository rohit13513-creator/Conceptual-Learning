import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY } from "./harmKit";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Maths "Quadrilaterals" (Ganita Prakash, Part I). Names and captions sit below a picture, never over it.
// Every figure is drawn from real coordinates, so lengths, ticks and angle marks agree with the text.

type Pt = [number, number];
const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const mul = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];
const len = (a: Pt) => Math.hypot(a[0], a[1]);
const unit = (a: Pt): Pt => mul(a, 1 / (len(a) || 1));
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const cen = (ps: Pt[]): Pt => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
const rad = (d: number) => (d * Math.PI) / 180;

// vertex name placed just outside the figure
function vl(sb: SceneBuilder, p: Pt, c: Pt, t: string, d = 15) {
  const q = add(p, mul(unit(sub(p, c)), d));
  sb.text(q[0], q[1] + 5, t, { size: 15, fill: INK, bold: true });
}
// equal-side ticks
function tick(sb: SceneBuilder, a: Pt, b: Pt, n = 1, col = RED) {
  const m = mid(a, b), u = unit(sub(b, a)), v: Pt = [-u[1], u[0]];
  for (let k = 0; k < n; k++) {
    const c = add(m, mul(u, (k - (n - 1) / 2) * 5));
    sb.line(c[0] - v[0] * 5, c[1] - v[1] * 5, c[0] + v[0] * 5, c[1] + v[1] * 5, { stroke: col, sw: 2 });
  }
}
// parallel-side arrow head at the middle of a side
function par(sb: SceneBuilder, a: Pt, b: Pt, col = BLUE, n = 1) {
  const m = mid(a, b), u = unit(sub(b, a)), v: Pt = [-u[1], u[0]];
  for (let k = 0; k < n; k++) {
    const c = add(m, mul(u, (k - (n - 1) / 2) * 7));
    sb.poly([add(sub(c, mul(u, 5)), mul(v, 5)), add(c, mul(u, 2)), sub(sub(c, mul(u, 5)), mul(v, 5))], { close: false, stroke: col, sw: 2 });
  }
}
// right angle marker at v between directions to a and b
function ra(sb: SceneBuilder, v: Pt, a: Pt, b: Pt, s = 10, col = GREEN) {
  const ua = unit(sub(a, v)), ub = unit(sub(b, v));
  sb.poly([add(v, mul(ua, s)), add(add(v, mul(ua, s)), mul(ub, s)), add(v, mul(ub, s))], { close: false, stroke: col, sw: 1.8 });
}
// angle arc at v from direction a to direction b, with a label outside the arc
function arc(sb: SceneBuilder, v: Pt, a: Pt, b: Pt, r: number, col: string, label = "", ld = 12, fs = 12.5) {
  const a1 = Math.atan2(a[1] - v[1], a[0] - v[0]), a2 = Math.atan2(b[1] - v[1], b[0] - v[0]);
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
  const pts: Pt[] = [];
  for (let i = 0; i <= 10; i++) { const t = a1 + (d * i) / 10; pts.push([v[0] + r * Math.cos(t), v[1] + r * Math.sin(t)]); }
  sb.poly(pts, { close: false, stroke: col, sw: 2 });
  if (label) { const t = a1 + d / 2; sb.text(v[0] + (r + ld) * Math.cos(t), v[1] + (r + ld) * Math.sin(t) + 4.5, label, { size: fs, fill: col, bold: true }); }
}
const quad = (sb: SceneBuilder, ps: Pt[], fill = LBLUE, stroke = BLUE, sw = 2.4) => sb.poly(ps, { fill, stroke, sw });
const dash = (sb: SceneBuilder, a: Pt, b: Pt, col = GREY) => sb.line(a[0], a[1], b[0], b[1], { stroke: col, sw: 1.8, dash: "5 4" });
const cap = (sb: SceneBuilder, x: number, y: number, t: string, col = INK, size = 13.5) => sb.text(x, y, t, { size, fill: col, anchor: "start", bold: false });

// ───────────── Fig. 1: quadrilaterals and figures that are not ─────────────
function notQuad(): Scene {
  const sb = new SceneBuilder(520, 215, "Two quadrilaterals and two figures that are not quadrilaterals");
  const ps1: Pt[] = [[24, 120], [100, 130], [116, 40], [38, 30]];
  quad(sb, ps1); sb.text(66, 160, "quadrilateral", { size: 12.5, fill: GREEN, bold: true });
  const ps2: Pt[] = [[150, 30], [250, 130], [150, 90], [170, 135]]; // not used (arrowhead below)
  void ps2;
  const arrow: Pt[] = [[160, 30], [240, 120], [165, 70], [145, 120]];
  sb.poly(arrow, { fill: LORANGE, stroke: ORANGE, sw: 2.4 }); sb.text(195, 160, "concave quadrilateral", { size: 12.5, fill: GREEN, bold: true });
  // open figure: four segments with a gap
  const o: Pt[] = [[285, 120], [365, 125], [375, 35], [300, 30], [285, 60]];
  sb.poly(o, { close: false, fill: "none", stroke: RED, sw: 2.4 });
  sb.text(330, 160, "open: a gap", { size: 12.5, fill: RED, bold: true });
  // one curved side
  sb.poly([[410, 125], [492, 125], [492, 40]], { close: false, fill: "none", stroke: RED, sw: 2.4 });
  sb.curve([492, 40], [425, 20], [410, 125], { stroke: RED, sw: 2.4 });
  sb.text(452, 160, "a side is curved", { size: 12.5, fill: RED, bold: true });
  sb.text(260, 198, "also not a quadrilateral: any figure with more or fewer than four sides", { size: 13, fill: GREY });
  return sb.build();
}

// ───────────── parts of a quadrilateral ─────────────
function parts(): Scene {
  const sb = new SceneBuilder(520, 240, "Quadrilateral ABCD with its vertices, sides, angles and diagonals");
  const A: Pt = [50, 195], B: Pt = [235, 205], C: Pt = [275, 45], D: Pt = [85, 30];
  quad(sb, [A, B, C, D], LBLUE, BLUE);
  dash(sb, A, C, ORANGE); dash(sb, B, D, PURPLE);
  const c = cen([A, B, C, D]);
  vl(sb, A, c, "A"); vl(sb, B, c, "B"); vl(sb, C, c, "C"); vl(sb, D, c, "D");
  arc(sb, A, B, D, 20, GREEN);
  cap(sb, 330, 50, "vertices: A, B, C, D", INK);
  cap(sb, 330, 82, "sides: AB, BC, CD, DA", BLUE);
  cap(sb, 330, 114, "angles: A, B, C, D", GREEN);
  cap(sb, 330, 146, "diagonals: AC and BD", ORANGE);
  cap(sb, 330, 178, "adjacent sides: AB, BC", GREY);
  cap(sb, 330, 210, "opposite sides: AB, CD", GREY);
  return sb.build();
}

// ───────────── concave quadrilateral ─────────────
function concave(): Scene {
  const sb = new SceneBuilder(520, 240, "Concave quadrilateral ABCD with a reflex angle at D");
  const A: Pt = [60, 25], B: Pt = [250, 115], C: Pt = [60, 205], D: Pt = [130, 115];
  quad(sb, [A, B, C, D], LORANGE, ORANGE);
  dash(sb, B, D, PURPLE);
  const c: Pt = [140, 115];
  vl(sb, A, c, "A"); vl(sb, B, c, "B", 14); vl(sb, C, c, "C");
  sb.text(104, 120, "D", { size: 15, fill: INK, bold: true });
  cap(sb, 300, 70, "reflex angle at D", ORANGE);
  cap(sb, 300, 100, "(more than 180°)", GREY);
  cap(sb, 300, 140, "BD lies inside the figure", PURPLE);
  cap(sb, 300, 170, "and cuts it into two triangles", PURPLE);
  return sb.build();
}

// ───────────── angle sum: SOME and its diagonal SM ─────────────
function angleSum(): Scene {
  const sb = new SceneBuilder(520, 250, "Diagonal SM splits quadrilateral SOME into two triangles, so the angles add up to 360 degrees");
  const S: Pt = [50, 70], O: Pt = [110, 205], M: Pt = [290, 170], E: Pt = [245, 35];
  quad(sb, [S, O, M, E], LBLUE, BLUE); dash(sb, S, M, PURPLE);
  const c = cen([S, O, M, E]);
  vl(sb, S, c, "S"); vl(sb, O, c, "O"); vl(sb, M, c, "M"); vl(sb, E, c, "E");
  arc(sb, S, M, E, 30, GREEN, "1", 10); arc(sb, S, O, M, 36, ORANGE, "4", 10);
  arc(sb, M, E, S, 36, GREEN, "3", 13); arc(sb, M, S, O, 28, ORANGE, "6", 9);
  arc(sb, E, S, M, 26, GREEN, "2", 9); arc(sb, O, M, S, 26, ORANGE, "5", 13);
  cap(sb, 340, 70, "△SEM: 1 + 2 + 3 = 180°", GREEN);
  cap(sb, 340, 105, "△SOM: 4 + 5 + 6 = 180°", ORANGE);
  cap(sb, 340, 150, "all six angles add to 360°", INK);
  cap(sb, 340, 180, "and they make the four", GREY); cap(sb, 340, 202, "angles S, O, M, E", GREY);
  return sb.build();
}

// ───────────── rectangle with its diagonals ─────────────
function rect(): Scene {
  const sb = new SceneBuilder(520, 235, "Rectangle ABCD whose diagonals AC and BD are equal and bisect each other at O");
  const A: Pt = [60, 40], B: Pt = [60, 190], C: Pt = [300, 190], D: Pt = [300, 40], O: Pt = [180, 115];
  quad(sb, [A, B, C, D], LBLUE, BLUE);
  sb.line(A[0], A[1], C[0], C[1], { stroke: ORANGE, sw: 2.2 }); sb.line(B[0], B[1], D[0], D[1], { stroke: ORANGE, sw: 2.2 });
  tick(sb, A, O, 1, GREEN); tick(sb, O, C, 1, GREEN); tick(sb, B, O, 2, PURPLE); tick(sb, O, D, 2, PURPLE);
  const c = O;
  vl(sb, A, c, "A"); vl(sb, B, c, "B"); vl(sb, C, c, "C"); vl(sb, D, c, "D");
  ra(sb, A, B, D); ra(sb, B, A, C); ra(sb, C, B, D); ra(sb, D, A, C);
  cap(sb, 350, 70, "AC = BD", ORANGE); cap(sb, 350, 105, "OA = OC, OB = OD", GREEN); cap(sb, 350, 140, "all four angles 90°", GREEN);
  sb.text(180, 103, "O", { size: 14, fill: INK, bold: true });
  return sb.build();
}

// ───────────── equal diagonals that bisect each other at any angle ─────────────
function equalDiag(): Scene {
  const sb = new SceneBuilder(520, 256, "Two equal diagonals bisecting each other at angle x always give a rectangle");
  const O: Pt = [170, 130], R = 90, u: Pt = [Math.cos(rad(15)), Math.sin(rad(15))], v: Pt = [Math.cos(rad(75)), Math.sin(rad(75))];
  const A = sub(O, mul(u, R)), C = add(O, mul(u, R)), B = sub(O, mul(v, R)), D = add(O, mul(v, R));
  quad(sb, [A, B, C, D], LGREEN, GREEN);
  sb.line(A[0], A[1], C[0], C[1], { stroke: ORANGE, sw: 2.2 }); sb.line(B[0], B[1], D[0], D[1], { stroke: ORANGE, sw: 2.2 });
  tick(sb, A, O, 1, PURPLE); tick(sb, O, C, 1, PURPLE); tick(sb, B, O, 1, PURPLE); tick(sb, O, D, 1, PURPLE);
  vl(sb, A, O, "A"); vl(sb, B, O, "B"); vl(sb, C, O, "C"); vl(sb, D, O, "D");
  arc(sb, O, A, B, 20, RED, "x", 10, 13);
  cap(sb, 330, 70, "AC = BD", ORANGE); cap(sb, 330, 102, "OA = OB = OC = OD", PURPLE);
  cap(sb, 330, 142, "any angle x works:", INK); cap(sb, 330, 168, "ABCD is a rectangle", GREEN);
  return sb.build();
}

// ───────────── Examples 6 and 7: rectangles with a marked angle ─────────────
function rects67(): Scene {
  const sb = new SceneBuilder(520, 235, "Rectangle ABCD with angle BAC 30 degrees and rectangle PQRS with angle QOR 110 degrees");
  // (i) ABCD: A bottom-left, B bottom-right, C top-right, D top-left
  const A: Pt = [30, 175], B: Pt = [220, 175], C: Pt = [220, 65], D: Pt = [30, 65];
  quad(sb, [A, B, C, D], LBLUE, BLUE); sb.line(A[0], A[1], C[0], C[1], { stroke: ORANGE, sw: 2 }); sb.line(B[0], B[1], D[0], D[1], { stroke: ORANGE, sw: 2 });
  const o1 = mid(A, C);
  vl(sb, A, o1, "A"); vl(sb, B, o1, "B"); vl(sb, C, o1, "C"); vl(sb, D, o1, "D");
  arc(sb, A, B, C, 44, RED);
  sb.text(125, 214, "(i)  ∠BAC = 30°", { size: 13, fill: GREY });
  // (ii) PQRS: P bottom-left, Q bottom-right, R top-right, S top-left
  const P: Pt = [330, 190], Q: Pt = [420, 190], R: Pt = [420, 50], S: Pt = [330, 50];
  quad(sb, [P, Q, R, S], LGREEN, GREEN); sb.line(P[0], P[1], R[0], R[1], { stroke: ORANGE, sw: 2 }); sb.line(Q[0], Q[1], S[0], S[1], { stroke: ORANGE, sw: 2 });
  const o2 = mid(P, R);
  vl(sb, P, o2, "P"); vl(sb, Q, o2, "Q"); vl(sb, R, o2, "R"); vl(sb, S, o2, "S");
  sb.text(o2[0] - 14, o2[1] + 5, "O", { size: 13, fill: INK, bold: true });
  arc(sb, o2, Q, R, 20, RED);
  sb.text(375, 224, "(ii)  ∠QOR = 110°", { size: 13, fill: GREY });
  return sb.build();
}

// ───────────── Example 11: PAIR and RODS ─────────────
function pairRods(): Scene {
  const sb = new SceneBuilder(520, 300, "PAIR and RODS are two rectangles, with O on side AI and angle IRO 30 degrees");
  const x0 = 110;
  const P: Pt = [x0, 70], A: Pt = [x0 + 200, 70], I: Pt = [x0 + 200, 240], R: Pt = [x0, 240];
  const w = 200, rise = w * Math.tan(rad(30));
  const O: Pt = [I[0], I[1] - rise];
  const d = unit(sub(O, R)), perp: Pt = [d[1], -d[0]], L = 80;
  const S = add(R, mul(perp, L)), D = add(O, mul(perp, L));
  quad(sb, [P, A, I, R], LBLUE, BLUE);
  quad(sb, [R, O, D, S], LORANGE, ORANGE);
  sb.poly([R, I, O], { close: true, fill: "none", stroke: GREY, sw: 1.2, dash: "4 3" });
  sb.text(P[0] - 14, P[1] - 2, "P", { size: 15, fill: INK, bold: true }); sb.text(A[0] + 14, A[1] - 2, "A", { size: 15, fill: INK, bold: true });
  sb.text(I[0] + 14, I[1] + 16, "I", { size: 15, fill: INK, bold: true }); sb.text(R[0] - 14, R[1] + 16, "R", { size: 15, fill: INK, bold: true });
  sb.text(O[0] + 16, O[1] + 4, "O", { size: 15, fill: INK, bold: true });
  sb.text(D[0] + 4, D[1] - 8, "D", { size: 15, fill: INK, bold: true }); sb.text(S[0] - 14, S[1] - 4, "S", { size: 15, fill: INK, bold: true });
  arc(sb, R, I, O, 52, RED, "30°", 22, 12.5);
  return sb.build();
}

// ───────────── square with its diagonals ─────────────
function square(): Scene {
  const sb = new SceneBuilder(520, 240, "Square ABCD: the diagonals meet at 90 degrees and cut each corner into 45 and 45 degrees");
  const A: Pt = [60, 30], B: Pt = [60, 200], C: Pt = [230, 200], D: Pt = [230, 30], O: Pt = [145, 115];
  quad(sb, [A, B, C, D], LYELLOW, ORANGE);
  sb.line(A[0], A[1], C[0], C[1], { stroke: BLUE, sw: 2.2 }); sb.line(B[0], B[1], D[0], D[1], { stroke: BLUE, sw: 2.2 });
  tick(sb, A, B, 1, RED); tick(sb, B, C, 1, RED); tick(sb, C, D, 1, RED); tick(sb, D, A, 1, RED);
  vl(sb, A, O, "A"); vl(sb, B, O, "B"); vl(sb, C, O, "C"); vl(sb, D, O, "D");
  ra(sb, O, A, D, 11, GREEN);
  arc(sb, A, D, O, 40, PURPLE);
  cap(sb, 290, 60, "all sides equal", RED); cap(sb, 290, 95, "all angles 90°", GREEN);
  cap(sb, 290, 130, "diagonals equal, meet at 90°", BLUE); cap(sb, 290, 165, "diagonals cut corners in 45°", PURPLE);
  return sb.build();
}

// ───────────── midpoints of a square ─────────────
function midSquare(): Scene {
  const sb = new SceneBuilder(520, 235, "U, X, W and V are the midpoints of the sides of square CASE, and UXWV is again a square");
  const C: Pt = [60, 25], A: Pt = [60, 205], S: Pt = [240, 205], E: Pt = [240, 25];
  quad(sb, [C, A, S, E], LBLUE, BLUE);
  const U = mid(C, A), X = mid(A, S), W = mid(S, E), V = mid(E, C);
  sb.poly([U, X, W, V], { fill: LORANGE, stroke: ORANGE, sw: 2.4 });
  tick(sb, U, X, 1, RED); tick(sb, X, W, 1, RED); tick(sb, W, V, 1, RED); tick(sb, V, U, 1, RED);
  const o: Pt = [150, 115];
  vl(sb, C, o, "C"); vl(sb, A, o, "A"); vl(sb, S, o, "S"); vl(sb, E, o, "E");
  vl(sb, U, o, "U", 14); vl(sb, X, o, "X", 14); vl(sb, W, o, "W", 14); vl(sb, V, o, "V", 14);
  cap(sb, 300, 70, "four corner triangles are", INK); cap(sb, 300, 94, "right angled and congruent", INK);
  cap(sb, 300, 130, "so UV = UX = XW = WV", RED); cap(sb, 300, 165, "and every angle is 90°", GREEN);
  return sb.build();
}

// ───────────── parallelogram with sides 4 cm and 5 cm ─────────────
function para(): Scene {
  const sb = new SceneBuilder(520, 225, "Parallelogram ABCD with sides 4 cm and 5 cm and angles 30 and 150 degrees");
  const A: Pt = [40, 180], B: Pt = [168, 180], u: Pt = [160 * Math.cos(rad(30)), -160 * Math.sin(rad(30))];
  const D = add(A, u), C = add(B, u);
  quad(sb, [A, B, C, D], LBLUE, BLUE);
  par(sb, A, B, GREEN); par(sb, D, C, GREEN, 1); par(sb, A, D, PURPLE, 2); par(sb, B, C, PURPLE, 2);
  const c = cen([A, B, C, D]);
  vl(sb, A, c, "A"); vl(sb, B, c, "B"); vl(sb, C, c, "C"); vl(sb, D, c, "D");
  arc(sb, A, B, D, 32, RED, "30°", 15, 12); arc(sb, B, A, C, 26, ORANGE, "150°", 17, 12);
  sb.text(104, 206, "4 cm", { size: 13, fill: GREEN, bold: true });
  sb.text(64, 118, "5 cm", { size: 13, fill: PURPLE, bold: true });
  cap(sb, 345, 55, "opposite sides parallel", INK, 12.5); cap(sb, 345, 85, "opposite sides equal", INK, 12.5);
  cap(sb, 345, 120, "opposite angles equal", INK, 12.5); cap(sb, 345, 150, "adjacent angles add to 180°", INK, 12.5);
  return sb.build();
}

// ───────────── parallelogram EASY with diagonals ─────────────
function paraDiag(): Scene {
  const sb = new SceneBuilder(520, 235, "Parallelogram EASY whose diagonals AY and ES bisect each other at O");
  const E: Pt = [60, 40], A: Pt = [250, 40], S: Pt = [320, 190], Y: Pt = [130, 190], O = mid(E, S);
  quad(sb, [E, A, S, Y], LGREEN, GREEN);
  sb.line(A[0], A[1], Y[0], Y[1], { stroke: ORANGE, sw: 2.2 }); sb.line(E[0], E[1], S[0], S[1], { stroke: ORANGE, sw: 2.2 });
  par(sb, E, A, BLUE); par(sb, Y, S, BLUE); par(sb, E, Y, PURPLE, 2); par(sb, A, S, PURPLE, 2);
  tick(sb, A, O, 1, RED); tick(sb, O, Y, 1, RED); tick(sb, E, O, 2, RED); tick(sb, O, S, 2, RED);
  vl(sb, E, O, "E"); vl(sb, A, O, "A"); vl(sb, S, O, "S"); vl(sb, Y, O, "Y");
  sb.text(O[0] + 17, O[1] - 1, "O", { size: 14, fill: INK, bold: true });
  cap(sb, 360, 80, "OA = OY", RED); cap(sb, 360, 110, "OE = OS", RED); cap(sb, 360, 150, "diagonals need not", GREY); cap(sb, 360, 172, "be equal", GREY);
  return sb.build();
}

// ───────────── rhombus with ∠A = 50° ─────────────
function rhombus(): Scene {
  const sb = new SceneBuilder(520, 235, "Rhombus ABCD with angle A 50 degrees: diagonal BD makes four equal angles of 65 degrees");
  const s = 150, h = rad(25);
  const A: Pt = [45, 118], C: Pt = [45 + 2 * s * Math.cos(h), 118], B: Pt = [45 + s * Math.cos(h), 118 - s * Math.sin(h)], D: Pt = [45 + s * Math.cos(h), 118 + s * Math.sin(h)];
  quad(sb, [A, B, C, D], LORANGE, ORANGE);
  const O = mid(A, C);
  dash(sb, B, D, PURPLE); dash(sb, A, C, GREY);
  tick(sb, A, B, 1, RED); tick(sb, B, C, 1, RED); tick(sb, C, D, 1, RED); tick(sb, D, A, 1, RED);
  vl(sb, A, O, "A"); vl(sb, B, O, "B", 13); vl(sb, C, O, "C"); vl(sb, D, O, "D", 13);
  arc(sb, A, B, D, 30, GREEN); sb.text(112, 106, "50°", { size: 12, fill: GREEN, bold: true });
  arc(sb, B, A, D, 26, PURPLE, "", 0); arc(sb, B, D, C, 26, PURPLE, "", 0);
  arc(sb, D, A, B, 26, PURPLE, "", 0); arc(sb, D, B, C, 26, PURPLE, "", 0);
  sb.text(O[0] - 12, O[1] + 17, "O", { size: 13, fill: INK, bold: true });
  ra(sb, O, B, C, 9, GREEN);
  cap(sb, 360, 70, "all sides equal", RED); cap(sb, 360, 105, "diagonals meet at 90°", GREEN); cap(sb, 360, 140, "four angles at B and D", PURPLE); cap(sb, 360, 162, "are 65° each", PURPLE);
  return sb.build();
}

// ───────────── kite ─────────────
function kite(): Scene {
  const sb = new SceneBuilder(520, 240, "Kite ABCD with AB equal to BC and CD equal to DA: diagonal BD is the perpendicular bisector of AC");
  const O: Pt = [135, 70], A: Pt = [70, 70], C: Pt = [200, 70], B: Pt = [135, 22], D: Pt = [135, 205];
  quad(sb, [A, B, C, D], LTEAL, TEAL);
  sb.line(B[0], B[1], D[0], D[1], { stroke: PURPLE, sw: 2 }); dash(sb, A, C, ORANGE);
  tick(sb, A, B, 1, RED); tick(sb, B, C, 1, RED); tick(sb, C, D, 2, RED); tick(sb, D, A, 2, RED);
  tick(sb, A, O, 1, GREEN); tick(sb, O, C, 1, GREEN);
  ra(sb, O, A, B, 9, GREEN);
  vl(sb, A, [135, 110], "A"); vl(sb, B, [135, 110], "B"); vl(sb, C, [135, 110], "C"); vl(sb, D, [135, 110], "D");
  sb.text(150, 88, "O", { size: 13, fill: INK, bold: true });
  cap(sb, 300, 60, "AB = BC and CD = DA", RED); cap(sb, 300, 95, "BD cuts AC in two", GREEN); cap(sb, 300, 117, "equal parts at 90°", GREEN);
  cap(sb, 300, 155, "BD bisects angles B and D", PURPLE);
  return sb.build();
}

// ───────────── trapezium and isosceles trapezium ─────────────
function trap(): Scene {
  const sb = new SceneBuilder(520, 225, "A trapezium PQRS and an isosceles trapezium UVWX");
  const P: Pt = [35, 170], Q: Pt = [200, 170], R: Pt = [150, 55], S: Pt = [75, 55];
  quad(sb, [P, Q, R, S], LBLUE, BLUE); par(sb, P, Q, GREEN); par(sb, S, R, GREEN);
  const c1 = cen([P, Q, R, S]);
  vl(sb, P, c1, "P"); vl(sb, Q, c1, "Q"); vl(sb, R, c1, "R"); vl(sb, S, c1, "S");
  sb.text(118, 205, "one pair of parallel sides", { size: 12.5, fill: GREEN, bold: true });
  const U: Pt = [290, 170], V: Pt = [460, 170], W: Pt = [415, 55], X: Pt = [335, 55];
  quad(sb, [U, V, W, X], LORANGE, ORANGE); par(sb, U, V, GREEN); par(sb, X, W, GREEN); tick(sb, U, X, 1, RED); tick(sb, V, W, 1, RED);
  const c2 = cen([U, V, W, X]);
  vl(sb, U, c2, "U"); vl(sb, V, c2, "V"); vl(sb, W, c2, "W"); vl(sb, X, c2, "X");
  arc(sb, U, V, X, 28, PURPLE, "", 0); arc(sb, V, U, W, 28, PURPLE, "", 0);
  sb.text(375, 205, "equal slanting sides, equal base angles", { size: 12.5, fill: ORANGE, bold: true });
  return sb.build();
}

// ───────────── Venn diagram of the types ─────────────
function venn(): Scene {
  const sb = new SceneBuilder(520, 300, "Venn diagram: a square is inside both the rectangle and the rhombus; both lie inside the parallelogram; a rhombus is also a kite");
  sb.rect(4, 4, 392, 276, { rx: 22, fill: "none", stroke: GREY, sw: 1.6, dash: "6 4" });
  sb.text(76, 26, "Trapezium", { size: 13.5, fill: GREY, bold: true });
  sb.ellipse(200, 152, 186, 118, { fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.text(190, 54, "Parallelogram", { size: 14, fill: BLUE, bold: true });
  sb.ellipse(332, 152, 164, 100, { fill: "none", stroke: TEAL, sw: 2.4 });
  sb.text(455, 152, "Kite", { size: 14, fill: TEAL, bold: true });
  sb.ellipse(126, 152, 104, 66, { fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(88, 156, "Rectangle", { size: 13.5, fill: GREEN, bold: true });
  sb.ellipse(274, 152, 104, 66, { fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(312, 156, "Rhombus", { size: 13.5, fill: ORANGE, bold: true });
  sb.text(200, 156, "Square", { size: 11.5, fill: RED, bold: true });
  sb.text(260, 292, "a kite that is also a parallelogram is a rhombus", { size: 12.5, fill: GREY });
  return sb.build();
}

// ───────────── joining two triangles ─────────────
function join(): Scene {
  const sb = new SceneBuilder(520, 240, "Two equal triangles joined along a common side make a rhombus, a kite or a parallelogram");
  // rhombus from two equilateral triangles
  const h = 86.6;
  const rP: Pt = [90, 40], rQ: Pt = [90, 140], rR: Pt = [90 + h, 90], rL: Pt = [90 - h, 90];
  sb.poly([rP, rR, rQ], { fill: LBLUE, stroke: BLUE, sw: 2.2 }); sb.poly([rP, rL, rQ], { fill: LORANGE, stroke: ORANGE, sw: 2.2 });
  sb.text(90, 178, "two equilateral", { size: 12.5, fill: INK, bold: true }); sb.text(90, 196, "triangles: a rhombus", { size: 12.5, fill: INK, bold: true });
  // kite: mirror join
  const kP: Pt = [280, 40], kQ: Pt = [280, 140], kR: Pt = [350, 85], kL: Pt = [210, 85];
  sb.poly([kP, kR, kQ], { fill: LBLUE, stroke: BLUE, sw: 2.2 }); sb.poly([kP, kL, kQ], { fill: LORANGE, stroke: ORANGE, sw: 2.2 });
  sb.text(280, 178, "mirror join:", { size: 12.5, fill: INK, bold: true }); sb.text(280, 196, "a kite", { size: 12.5, fill: INK, bold: true });
  // parallelogram: turned join
  const pP: Pt = [440, 40], pQ: Pt = [440, 140], pR: Pt = [490, 85], pL: Pt = [390, 95];
  sb.poly([pP, pR, pQ], { fill: LBLUE, stroke: BLUE, sw: 2.2 }); sb.poly([pP, pL, pQ], { fill: LORANGE, stroke: ORANGE, sw: 2.2 });
  sb.text(445, 178, "turned join:", { size: 12.5, fill: INK, bold: true }); sb.text(445, 196, "a parallelogram", { size: 12.5, fill: INK, bold: true });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Parts and angle sum", col: "#b91c1c", tint: "#fee2e2", leaves: ["Convex and concave", "Angle sum 360°", "Split by a diagonal"] },
    { n: "2", t: "Rectangle", col: "#b45309", tint: "#fef3c7", leaves: ["All angles 90°", "Diagonals equal", "Diagonals bisect"] },
    { n: "3", t: "Square", col: "#2563eb", tint: "#dbeafe", leaves: ["Rectangle and rhombus", "Diagonals meet at 90°", "Corners cut in 45°"] },
    { n: "4", t: "Parallelogram", col: "#0f766e", tint: "#ccfbf1", leaves: ["Opposite sides equal", "Opposite angles equal", "Diagonals bisect"] },
    { n: "5", t: "Rhombus", col: "#15803d", tint: "#dcfce7", leaves: ["All sides equal", "Diagonals at 90°", "Diagonals bisect angles"] },
    { n: "6", t: "Kite and trapezium", col: "#7c3aed", tint: "#ede9fe", leaves: ["Kite: two equal pairs", "Trapezium: a parallel pair", "Isosceles: equal base angles"] },
    { n: "7", t: "How types relate", col: "#c2410c", tint: "#ffedd5", leaves: ["Venn diagram", "Square is in all", "Joining two triangles"] },
    { n: "8", t: "Competition corner", col: "#a21caf", tint: "#fae8ff", leaves: ["Polygon angle sum", "Exterior angles 360°", "Midpoint figure"] },
  ];
  return mindMapScene("Quadrilaterals: the whole chapter", ["FOUR-SIDED", "FIGURES", "QUADRILATERALS"], brs, [
    ["Look at the diagonals", "equal, bisecting, at 90°", "they name the figure", "#2563eb"],
    ["Co-interior angles", "add to 180°", "when the lines are parallel", "#7c3aed"],
    ["Check the angle sum", "four angles make 360°", "every time", "#c2410c"],
  ]);
}

export const QD_DIAGRAMS: Record<string, () => Scene> = {
  qd_notquad: notQuad, qd_parts: parts, qd_concave: concave, qd_anglesum: angleSum, qd_rect: rect, qd_equaldiag: equalDiag,
  qd_rects67: rects67, qd_pairrods: pairRods, qd_square: square, qd_midsquare: midSquare, qd_para: para, qd_paradiag: paraDiag,
  qd_rhombus: rhombus, qd_kite: kite, qd_trap: trap, qd_venn: venn, qd_join: join, qd_mindmap: mindMap,
};
void [GREY, LRED, LPURPLE, LGREY, PURPLE];
