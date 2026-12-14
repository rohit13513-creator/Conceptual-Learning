import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LYELLOW, YELLOW } from "./harmKit";
import { chip } from "./dmDiagrams";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class IX Maths "Measuring Space: Perimeter and Area" (Ganita Manjari, Part II, Chapter 6).
// Names and captions sit below a picture, never over it.

type P = [number, number];
/** points on an arc of a circle, angles in degrees measured anticlockwise on the screen */
const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n = 40): P[] => {
  const out: P[] = [];
  for (let i = 0; i <= n; i++) { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; out.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); }
  return out;
};

// ───────────── perimeters of simple shapes ─────────────
function perim(): Scene {
  const sb = new SceneBuilder(520, 210, "Perimeter of a square, an equilateral triangle and a rectangle");
  sb.rect(30, 30, 90, 90, { fill: LBLUE, stroke: BLUE, sw: 2.6 });
  sb.text(75, 142, "a", { size: 13, fill: BLUE });
  sb.text(75, 168, "Square: 4a", { size: 14, fill: BLUE });
  sb.poly([[200, 120], [290, 120], [245, 42]], { fill: LGREEN, stroke: GREEN, sw: 2.6, close: true });
  sb.text(245, 142, "a", { size: 13, fill: GREEN });
  sb.text(245, 168, "Triangle: 3a", { size: 14, fill: GREEN });
  sb.rect(350, 50, 140, 70, { fill: LORANGE, stroke: ORANGE, sw: 2.6 });
  sb.text(420, 142, "a", { size: 13, fill: ORANGE });
  sb.text(342, 90, "b", { size: 13, fill: ORANGE, anchor: "end" });
  sb.text(420, 168, "Rectangle: 2(a + b)", { size: 14, fill: ORANGE });
  sb.text(260, 198, "Perimeter is the distance once round the border", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── C and D ─────────────
function pi(): Scene {
  const sb = new SceneBuilder(520, 210, "The circumference of a circle is about 3.14 diameters");
  const r = 36, cx = 70, cy = 70;
  sb.circle(cx, cy, r, { fill: LPURPLE, stroke: PURPLE, sw: 2.6 });
  sb.line(cx - r, cy, cx + r, cy, { stroke: RED, sw: 2.4 });
  sb.text(cx, cy - 8, "D", { size: 14, fill: RED });
  sb.text(cx, 128, "circle of diameter D", { size: 12, fill: INK, bold: false });
  const D = 2 * r, x0 = 160, y0 = 70;
  for (let i = 0; i < 3; i++) {
    sb.rect(x0 + i * D, y0 - 12, D, 24, { fill: i % 2 ? LBLUE : LGREEN, stroke: i % 2 ? BLUE : GREEN, sw: 2 });
    sb.text(x0 + i * D + D / 2, y0 + 5, "D", { size: 13, fill: INK });
  }
  sb.rect(x0 + 3 * D, y0 - 12, 0.14 * D, 24, { fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(x0 + 3 * D + 40, y0 + 5, "0.14 D", { size: 12, fill: ORANGE, anchor: "start" });
  sb.text(x0 + 1.6 * D, 128, "the circumference laid straight: 3.14 D", { size: 12, fill: INK, bold: false });
  chip(sb, 150, 152, 220, 38, "C ÷ D = π ≈ 3.14", PURPLE, LPURPLE, 18);
  return sb.build();
}

// ───────────── the two hexagons ─────────────
function hex(): Scene {
  const sb = new SceneBuilder(520, 270, "Hexagons inside and outside a circle of radius 1");
  const cx = 150, cy = 120, R = 70;
  const inner = arc(cx, cy, R, 0, 360, 6).slice(0, 6);
  const outerR = (R * 2) / Math.sqrt(3);
  const outer = arc(cx, cy, outerR, 30, 390, 6).slice(0, 6);
  sb.poly(outer, { fill: LORANGE, stroke: ORANGE, sw: 2.4, close: true });
  sb.circle(cx, cy, R, { fill: "#ffffff", stroke: PURPLE, sw: 2.4 });
  sb.poly(inner, { fill: LGREEN, stroke: GREEN, sw: 2.4, close: true });
  sb.line(cx, cy, inner[0][0], inner[0][1], { stroke: GREY, sw: 1.4, dash: "4 3" });
  sb.text(cx + 38, cy - 5, "1", { size: 12, fill: GREY });
  sb.text(cx, 234, "inner hexagon, circle, outer hexagon", { size: 12, fill: INK, bold: false });
  sb.text(380, 70, "inside: perimeter 6", { size: 14, fill: GREEN });
  sb.text(380, 94, "which is less than 2π", { size: 12, fill: GREEN, bold: false });
  sb.text(380, 130, "outside: perimeter 4√3", { size: 14, fill: ORANGE });
  sb.text(380, 154, "which is more than 2π", { size: 12, fill: ORANGE, bold: false });
  chip(sb, 290, 184, 180, 36, "3 < π < 2√3 ≈ 3.46", PURPLE, LPURPLE, 15);
  return sb.build();
}

// ───────────── arc, sector, segment ─────────────
function arcPic(): Scene {
  const sb = new SceneBuilder(520, 230, "An arc, a sector and a segment of a circle");
  const cx = 130, cy = 100, r = 74;
  sb.circle(cx, cy, r, { fill: "#ffffff", stroke: GREY, sw: 1.6 });
  const a = arc(cx, cy, r, 20, 110, 30);
  sb.poly([[cx, cy], ...a], { fill: LORANGE, stroke: ORANGE, sw: 2.2, close: true });
  sb.poly(a, { stroke: RED, sw: 4.2, close: false });
  sb.line(a[0][0], a[0][1], a[a.length - 1][0], a[a.length - 1][1], { stroke: BLUE, sw: 2.2 });
  sb.circle(cx, cy, 3.5, { fill: INK, stroke: "#ffffff", sw: 1 });
  sb.text(cx - 10, cy + 16, "O", { size: 12, fill: INK });
  sb.text(cx + 8, cy - 30, "θ", { size: 15, fill: PURPLE });
  sb.text(130, 210, "arc (red), sector (orange), chord (blue)", { size: 12, fill: INK, bold: false });
  sb.text(380, 50, "Arc length", { size: 14, fill: RED });
  sb.text(380, 74, "l = 2πr × θ ÷ 360", { size: 15, fill: INK });
  sb.text(380, 120, "Sector area", { size: 14, fill: ORANGE });
  sb.text(380, 144, "πr² × θ ÷ 360", { size: 15, fill: INK });
  sb.text(380, 190, "Segment = sector − triangle", { size: 13, fill: BLUE });
  return sb.build();
}

// ───────────── the 400 m track ─────────────
function track(): Scene {
  const sb = new SceneBuilder(520, 240, "A 400 m athletics track with two straights and two semicircular bends");
  const cx1 = 150, cx2 = 370, cy = 105;
  const lanes: [number, string][] = [[60, RED], [72, ORANGE], [84, GREEN]];
  lanes.forEach(([r, col]) => {
    const top = arc(cx2, cy, r, 90, -90, 30), bot = arc(cx1, cy, r, 270, 90, 30);
    sb.poly([...top, ...bot], { stroke: col, sw: 2.6, close: true });
  });
  sb.text((cx1 + cx2) / 2, cy + 4, "84.39 m", { size: 13, fill: INK });
  sb.line(cx2, cy, cx2 + 60, cy, { stroke: GREY, sw: 1.4, dash: "4 3" });
  sb.text(cx2 + 30, cy - 6, "36.5", { size: 11, fill: GREY, bold: false });
  sb.text(260, 214, "inner radius 36.5 m, lane width 1.22 m, each straight 84.39 m", { size: 12, fill: INK, bold: false });
  sb.text(260, 234, "two bends make one full circle, so the stagger is 2π × 1.22 ≈ 7.67 m", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── semicircle paths ─────────────
function semi(): Scene {
  const sb = new SceneBuilder(520, 300, "One big semicircle against three small semicircles on the same diameter");
  const x0 = 110, W = 300, y = 165;
  sb.poly(arc(x0 + W / 2, y, W / 2, 180, 0, 50), { stroke: BLUE, sw: 3.2, close: false });
  sb.text(x0 + W / 2, 70, "path a", { size: 14, fill: BLUE });
  const parts: [number, string][] = [[100, RED], [125, GREEN], [75, ORANGE]];
  let x = x0;
  parts.forEach(([d, col], i) => {
    const pts = arc(x + d / 2, y, d / 2, 180, 360, 30);
    sb.poly(pts, { stroke: col, sw: 3.2, close: false });
    sb.text(x + d / 2, y + d / 2 + 22, ["b", "c", "d"][i], { size: 14, fill: col });
    x += d;
  });
  sb.line(x0, y, x0 + W, y, { stroke: GREY, sw: 1.4, dash: "4 3" });
  sb.text(x0 - 10, y + 4, "P", { size: 13, fill: INK, anchor: "end" });
  sb.text(x0 + W + 10, y + 4, "Q", { size: 13, fill: INK, anchor: "start" });
  sb.text(260, 286, "2a = 2b + 2c + 2d, so π a = π(b + c + d): the two paths are equal", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── rectangle, parallelogram, triangle ─────────────
function areas(): Scene {
  const sb = new SceneBuilder(520, 220, "Areas of a rectangle, a parallelogram and a triangle");
  sb.rect(20, 50, 130, 70, { fill: LBLUE, stroke: BLUE, sw: 2.4 });
  sb.text(85, 142, "Rectangle", { size: 14, fill: BLUE });
  sb.text(85, 164, "area = a × b", { size: 13, fill: INK, bold: false });
  sb.poly([[200, 120], [310, 120], [335, 50], [225, 50]], { fill: LGREEN, stroke: GREEN, sw: 2.4, close: true });
  sb.line(225, 50, 225, 120, { stroke: GREY, sw: 1.4, dash: "4 3" });
  sb.text(231, 90, "h", { size: 12, fill: GREY, anchor: "start" });
  sb.text(260, 142, "Parallelogram", { size: 14, fill: GREEN });
  sb.text(260, 164, "area = b × h", { size: 13, fill: INK, bold: false });
  sb.poly([[375, 120], [490, 120], [440, 50]], { fill: LORANGE, stroke: ORANGE, sw: 2.4, close: true });
  sb.line(440, 50, 440, 120, { stroke: GREY, sw: 1.4, dash: "4 3" });
  sb.text(432, 90, "h", { size: 12, fill: GREY, anchor: "end" });
  sb.text(432, 142, "Triangle", { size: 14, fill: ORANGE });
  sb.text(432, 164, "area = half of b × h", { size: 13, fill: INK, bold: false });
  sb.text(260, 204, "a triangle is half of a parallelogram of the same base and height", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── median ─────────────
function median(): Scene {
  const sb = new SceneBuilder(520, 230, "A median divides a triangle into two triangles of equal area");
  const A: P = [250, 30], B: P = [120, 150], C: P = [400, 150], Dm: P = [260, 150];
  sb.poly([A, B, Dm], { fill: LGREEN, stroke: GREEN, sw: 2.2, close: true });
  sb.poly([A, Dm, C], { fill: LORANGE, stroke: ORANGE, sw: 2.2, close: true });
  sb.line(A[0], A[1], A[0], 150, { stroke: GREY, sw: 1.4, dash: "4 3" });
  sb.text(A[0] - 10, 96, "h", { size: 12, fill: GREY, anchor: "end" });
  sb.text(A[0], 20, "A", { size: 13, fill: INK });
  sb.text(B[0] - 10, 156, "B", { size: 13, fill: INK, anchor: "end" });
  sb.text(C[0] + 10, 156, "C", { size: 13, fill: INK, anchor: "start" });
  sb.text(Dm[0], 170, "D (midpoint of BC)", { size: 12, fill: INK });
  sb.text(260, 206, "BD = DC and the same height h, so area (ABD) = area (ADC)", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── cyclic quadrilateral ─────────────
function cyclic(): Scene {
  const sb = new SceneBuilder(520, 230, "A cyclic 4-gon has all four vertices on one circle");
  const cx = 130, cy = 105, r = 80;
  sb.circle(cx, cy, r, { fill: "#ffffff", stroke: PURPLE, sw: 2 });
  const pts: P[] = [arc(cx, cy, r, 110, 110, 1)[0], arc(cx, cy, r, 205, 205, 1)[0], arc(cx, cy, r, 320, 320, 1)[0], arc(cx, cy, r, 40, 40, 1)[0]];
  sb.poly(pts, { fill: LBLUE, stroke: BLUE, sw: 2.6, close: true });
  pts.forEach((p) => sb.circle(p[0], p[1], 4, { fill: BLUE, stroke: "#ffffff", sw: 1 }));
  sb.text(130, 214, "sides a, b, c, d on a circle", { size: 12, fill: INK, bold: false });
  sb.text(360, 50, "s = (a + b + c + d) ÷ 2", { size: 14, fill: INK });
  chip(sb, 250, 70, 250, 44, "√((s−a)(s−b)(s−c)(s−d))", BLUE, LBLUE, 15);
  sb.text(375, 148, "put d = 0: Heron's formula", { size: 13, fill: GREEN });
  sb.text(375, 172, "rectangle: area = ab", { size: 13, fill: ORANGE });
  return sb.build();
}

// ───────────── squaring a rectangle ─────────────
function squaring(): Scene {
  const sb = new SceneBuilder(520, 200, "A rectangle and a square of the same area");
  sb.rect(30, 70, 200, 50, { fill: LBLUE, stroke: BLUE, sw: 2.6 });
  sb.text(130, 62, "a", { size: 13, fill: BLUE });
  sb.text(22, 100, "b", { size: 13, fill: BLUE, anchor: "end" });
  sb.text(130, 148, "rectangle: area ab", { size: 13, fill: BLUE });
  sb.arrow(250, 95, 310, 95, { stroke: GREY, sw: 2.4 });
  sb.text(280, 82, "same area", { size: 12, fill: GREY, bold: false });
  sb.rect(335, 45, 100, 100, { fill: LGREEN, stroke: GREEN, sw: 2.6 });
  sb.text(385, 38, "side √(ab)", { size: 13, fill: GREEN });
  sb.text(385, 166, "square: area ab", { size: 13, fill: GREEN });
  sb.text(260, 192, "HP² = ([a+b]÷2)² − ([a−b]÷2)² = ab", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── same base, same height ─────────────
function eqarea(): Scene {
  const sb = new SceneBuilder(520, 210, "Triangles on the same base between the same parallel lines have equal area");
  sb.line(30, 40, 490, 40, { stroke: GREY, sw: 1.6, dash: "6 4" });
  sb.line(30, 140, 490, 140, { stroke: GREY, sw: 1.6, dash: "6 4" });
  const C: P = [180, 140], D: P = [340, 140], Pp: P = [120, 40], Q: P = [390, 40];
  sb.poly([C, D, Pp], { fill: LGREEN, stroke: GREEN, sw: 2.2, close: true });
  sb.poly([C, D, Q], { fill: LORANGE, stroke: ORANGE, sw: 2.2, close: true });
  sb.text(Pp[0], 30, "P", { size: 13, fill: GREEN });
  sb.text(Q[0], 30, "Q", { size: 13, fill: ORANGE });
  sb.text(C[0] - 6, 158, "C", { size: 13, fill: INK, anchor: "end" });
  sb.text(D[0] + 6, 158, "D", { size: 13, fill: INK, anchor: "start" });
  sb.text(260, 190, "same base CD, same height: area (PCD) = area (QCD)", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── slices of a circle ─────────────
function slices(): Scene {
  const sb = new SceneBuilder(520, 230, "Slices of a circle rearranged into a near-parallelogram");
  const cx = 80, cy = 80, r = 52;
  sb.circle(cx, cy, r, { fill: LPURPLE, stroke: PURPLE, sw: 2.2 });
  for (let i = 0; i < 8; i++) { const p = arc(cx, cy, r, i * 45, i * 45, 1)[0]; sb.line(cx, cy, p[0], p[1], { stroke: PURPLE, sw: 1.4 }); }
  const n = 8, w = 36, h = 80, x0 = 170, yb = 130;
  for (let i = 0; i < n; i++) {
    const up = i % 2 === 0;
    const bx = x0 + (i * w) / 2 + (up ? 0 : 0);
    const pts: P[] = up ? [[bx, yb], [bx + w, yb], [bx + w / 2, yb - h]] : [[bx, yb - h], [bx + w, yb - h], [bx + w / 2, yb]];
    sb.poly(pts, { fill: up ? LGREEN : LORANGE, stroke: up ? GREEN : ORANGE, sw: 1.8, close: true });
  }
  sb.text(80, 160, "cut into slices", { size: 12, fill: INK, bold: false });
  sb.text(330, 156, "height r", { size: 12, fill: GREY, bold: false });
  sb.text(330, 176, "base about πr (half the circumference)", { size: 12, fill: GREY, bold: false });
  chip(sb, 150, 190, 240, 34, "area = πr × r = πr²", PURPLE, LPURPLE, 16);
  return sb.build();
}

// ───────────── sector and segment ─────────────
function sector(): Scene {
  const sb = new SceneBuilder(520, 230, "The segment is the sector minus the triangle");
  const cx = 110, cy = 130, r = 80;
  const a = arc(cx, cy, r, 45, 135, 30);
  sb.poly([[cx, cy], ...a], { fill: LBLUE, stroke: BLUE, sw: 2.2, close: true });
  sb.poly(a, { fill: LORANGE, stroke: ORANGE, sw: 2.2, close: true });
  sb.circle(cx, cy, 3.5, { fill: INK, stroke: "#ffffff", sw: 1 });
  sb.text(cx, cy + 18, "O", { size: 12, fill: INK });
  sb.text(110, 200, "orange: segment, blue: triangle OAB", { size: 12, fill: INK, bold: false });
  sb.text(360, 50, "90° chord, r = 14 cm", { size: 14, fill: INK });
  sb.text(360, 86, "sector = 154 cm²", { size: 14, fill: BLUE });
  sb.text(360, 112, "triangle = 98 cm²", { size: 14, fill: BLUE });
  sb.text(360, 148, "segment = 154 − 98", { size: 14, fill: ORANGE });
  sb.text(360, 172, "= 56 cm²", { size: 15, fill: ORANGE });
  return sb.build();
}

// ───────────── formulas at a glance ─────────────
function formulas(): Scene {
  const sb = new SceneBuilder(520, 250, "The main formulas of the chapter");
  const items: [string, string, string, string][] = [
    ["Circumference", "2πr", BLUE, LBLUE], ["Arc length", "2πr × θ ÷ 360", GREEN, LGREEN], ["Area of circle", "πr²", ORANGE, LORANGE],
    ["Area of sector", "πr² × θ ÷ 360", PURPLE, LPURPLE], ["Triangle", "half base × height", RED, LRED], ["Trapezium", "half (a + b) h", BLUE, LBLUE],
    ["Heron", "√(s(s−a)(s−b)(s−c))", GREEN, LGREEN], ["Brahmagupta", "√((s−a)(s−b)(s−c)(s−d))", ORANGE, LORANGE],
  ];
  items.forEach(([n, f, col, tint], i) => {
    const x = 10 + (i % 2) * 255, y = 12 + Math.floor(i / 2) * 58;
    sb.rect(x, y, 245, 50, { fill: tint, stroke: col, sw: 2, rx: 8 });
    sb.text(x + 122, y + 20, n, { size: 12, fill: col });
    sb.text(x + 122, y + 40, f, { size: 13, fill: INK, bold: false });
  });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Perimeter", col: "#b45309", tint: "#fef3c7", leaves: ["Square 4a, triangle 3a", "Rectangle 2(a + b)", "Only the outer border"] },
    { n: "2", t: "The number π", col: "#2563eb", tint: "#dbeafe", leaves: ["C ÷ D is fixed", "Irrational: no fraction", "3 < π < 2√3"] },
    { n: "3", t: "Arc and track", col: "#0f766e", tint: "#ccfbf1", leaves: ["l = 2πr × θ ÷ 360", "400 m track", "Stagger from lane width"] },
    { n: "4", t: "Basic areas", col: "#15803d", tint: "#dcfce7", leaves: ["Rectangle ab", "Parallelogram bh", "Triangle half bh"] },
    { n: "5", t: "Equal areas", col: "#7c3aed", tint: "#ede9fe", leaves: ["Common base and height", "Median halves area", "Square has most area"] },
    { n: "6", t: "Heron", col: "#c2410c", tint: "#ffedd5", leaves: ["s is half the perimeter", "√(s(s−a)(s−b)(s−c))", "Check on 3-4-5"] },
    { n: "7", t: "Brahmagupta", col: "#b91c1c", tint: "#fee2e2", leaves: ["Cyclic 4-gon", "d = 0 gives Heron", "Rectangle gives ab"] },
    { n: "8", t: "Area of circle", col: "#a21caf", tint: "#fae8ff", leaves: ["πr² from slices", "Sector = πr² × θ ÷ 360", "Segment = sector − triangle"] },
  ];
  return mindMapScene("Measuring Space: the whole chapter", ["PERIMETER", "AND AREA", "ONE PAGE"], brs, [
    ["Border", "gives the perimeter,", "region gives the area", "#2563eb"],
    ["Common base", "and equal heights", "give equal areas", "#7c3aed"],
    ["Segment", "is a sector", "minus a triangle", "#c2410c"],
  ]);
}

export const MS_DIAGRAMS: Record<string, () => Scene> = {
  ms_perim: perim, ms_pi: pi, ms_hex: hex, ms_arc: arcPic, ms_track: track, ms_semi: semi, ms_areas: areas, ms_median: median,
  ms_cyclic: cyclic, ms_squaring: squaring, ms_eqarea: eqarea, ms_slices: slices, ms_sector: sector, ms_formulas: formulas, ms_mindmap: mindMap,
};
void [LRED, LYELLOW, YELLOW];
