import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LYELLOW } from "./harmKit";
import { chip } from "./dmDiagrams";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class IX Maths "Math of Space: Surface Area and Volume" (Ganita Manjari, Part II, Chapter 14).
// Names and captions sit beside or below a picture, never over it.

type P = [number, number];
const face = (sb: SceneBuilder, pts: P[], fill: string, stroke: string, sw = 1.8) => sb.poly(pts, { close: true, fill, stroke, sw });
const ell = (sb: SceneBuilder, cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string) => sb.ellipse(cx, cy, rx, ry, { fill, stroke, sw: 1.8 });
/** points along half an ellipse; from 0 to pi is the lower (front) half */
const arcPts = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 24): P[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as P; });

// ───────────── cuboid and its net ─────────────
function cuboid(): Scene {
  const sb = new SceneBuilder(520, 270, "A cuboid of length l, width w and height h, and its net of six rectangles");
  face(sb, [[30, 90], [150, 90], [150, 170], [30, 170]], LBLUE, BLUE);
  face(sb, [[30, 90], [70, 55], [190, 55], [150, 90]], LGREEN, BLUE);
  face(sb, [[150, 90], [190, 55], [190, 135], [150, 170]], LORANGE, BLUE);
  sb.text(90, 188, "l", { size: 13, fill: INK });
  sb.text(182, 165, "w", { size: 13, fill: INK });
  sb.text(18, 134, "h", { size: 13, fill: INK });
  const x = 250, y = 50, l = 90, w = 36, h = 56;
  const r = (dx: number, dy: number, a: number, b: number, fill: string, t: string) => { sb.rect(x + dx, y + dy, a, b, { fill, stroke: BLUE, sw: 1.6 }); sb.text(x + dx + a / 2, y + dy + b / 2 + 4, t, { size: 11, fill: INK }); };
  r(w, 0, l, w, LGREEN, "lw");
  r(0, w, w, h, LORANGE, "wh");
  r(w, w, l, h, LBLUE, "lh");
  r(w + l, w, w, h, LORANGE, "wh");
  r(w + l + w, w, l, h, LBLUE, "lh");
  r(w, w + h, l, w, LGREEN, "lw");
  sb.text(110, 222, "cuboid", { size: 12, fill: BLUE });
  sb.text(375, 222, "its net: two each of lw, wh and lh", { size: 12, fill: BLUE });
  sb.text(260, 256, "Total surface area = 2(lw + wh + hl); volume = lwh", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── painted cube of side 5 ─────────────
function painted(): Scene {
  const sb = new SceneBuilder(520, 270, "A painted cube of side 5 cm cut into cubes of side 1 cm");
  const u = 26, x = 40, y = 70, dx = 13, dy = -9;
  const kind = (i: number, j: number) => ((i === 0 || i === 4) && (j === 0 || j === 4) ? LRED : i === 0 || i === 4 || j === 0 || j === 4 ? LYELLOW : LGREEN);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) face(sb, [[x + i * u, y + j * u], [x + (i + 1) * u, y + j * u], [x + (i + 1) * u, y + (j + 1) * u], [x + i * u, y + (j + 1) * u]], kind(i, j), ORANGE, 1.4);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    face(sb, [[x + i * u + j * dx, y + j * dy], [x + (i + 1) * u + j * dx, y + j * dy], [x + (i + 1) * u + (j + 1) * dx, y + (j + 1) * dy], [x + i * u + (j + 1) * dx, y + (j + 1) * dy]], kind(i, j), ORANGE, 1.2);
    face(sb, [[x + 5 * u + i * dx, y + j * u + i * dy], [x + 5 * u + (i + 1) * dx, y + j * u + (i + 1) * dy], [x + 5 * u + (i + 1) * dx, y + (j + 1) * u + (i + 1) * dy], [x + 5 * u + i * dx, y + (j + 1) * u + i * dy]], kind(i, j), ORANGE, 1.2);
  }
  chip(sb, 290, 30, 215, 34, "3 faces painted: 8 corners", RED, LRED, 12);
  chip(sb, 290, 74, 215, 34, "2 faces painted: 36 edge cubes", ORANGE, LYELLOW, 12);
  chip(sb, 290, 118, 215, 34, "1 face painted: 54 cubes", GREEN, LGREEN, 12);
  chip(sb, 290, 162, 215, 34, "no paint: 27 inside", BLUE, LBLUE, 12);
  sb.text(260, 248, "8 + 36 + 54 + 27 = 125 small cubes", { size: 13, fill: INK });
  return sb.build();
}

// ───────────── cylinder and its curved surface ─────────────
function cylinder(): Scene {
  const sb = new SceneBuilder(520, 260, "The curved surface of a cylinder opens into a rectangle");
  const cx = 90, top = 55, bot = 175, rx = 50, ry = 14;
  sb.rect(cx - rx, top, rx * 2, bot - top, { fill: LBLUE, stroke: LBLUE, sw: 0.5 });
  ell(sb, cx, bot, rx, ry, LBLUE, BLUE);
  sb.rect(cx - rx + 1, bot - 16, rx * 2 - 2, 16, { fill: LBLUE, stroke: LBLUE, sw: 0.5 });
  sb.line(cx - rx, top, cx - rx, bot, { stroke: BLUE, sw: 1.8 });
  sb.line(cx + rx, top, cx + rx, bot, { stroke: BLUE, sw: 1.8 });
  ell(sb, cx, top, rx, ry, LGREEN, BLUE);
  sb.line(cx, top, cx + rx, top, { stroke: RED, sw: 1.6 });
  sb.text(cx + rx / 2, top - 20, "r", { size: 13, fill: RED });
  sb.text(cx - rx - 14, (top + bot) / 2, "h", { size: 13, fill: INK });
  sb.arrow(165, 115, 220, 115, { stroke: GREY, sw: 2 });
  sb.rect(240, 55, 250, 120, { fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(365, 120, "curved surface", { size: 13, fill: INK });
  sb.text(365, 195, "length = 2πr", { size: 13, fill: ORANGE });
  sb.text(505, 120, "h", { size: 13, fill: INK });
  sb.text(260, 240, "Curved surface area = 2πr × h; volume = base area × height = πr^{2}h", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── cone and its sector ─────────────
function cone(): Scene {
  const sb = new SceneBuilder(520, 265, "A cone and its curved surface unrolled into a sector");
  const cx = 100, apex = 40, base = 175, rx = 62, ry = 14;
  face(sb, [[cx, apex], [cx + rx, base], ...arcPts(cx, base, rx, ry, 0, Math.PI), [cx - rx, base]], LBLUE, BLUE);
  sb.poly(arcPts(cx, base, rx, ry, Math.PI, 2 * Math.PI), { close: false, fill: "none", stroke: BLUE, sw: 1.4, dash: "5 4" });
  sb.line(cx, apex, cx, base, { stroke: GREY, sw: 1.4, dash: "4 4" });
  sb.line(cx, base, cx + rx, base, { stroke: RED, sw: 1.6 });
  sb.text(cx - 14, 130, "h", { size: 13, fill: INK });
  sb.text(cx + rx / 2, base + 30, "r", { size: 13, fill: RED });
  sb.text(cx + 46, 100, "l", { size: 13, fill: GREEN });
  sb.arrow(190, 115, 240, 115, { stroke: GREY, sw: 2 });
  const ox = 370, oy = 50, R = 135;
  const a0 = Math.PI * 0.22, a1 = Math.PI * 0.78;
  const arc: P[] = Array.from({ length: 25 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / 24; return [ox + R * Math.cos(a), oy + R * Math.sin(a)] as P; });
  face(sb, [[ox, oy], ...arc], LORANGE, ORANGE, 2);
  sb.text(ox + 62, 90, "l", { size: 13, fill: GREEN });
  sb.text(ox, 205, "arc = 2πr", { size: 13, fill: ORANGE });
  sb.text(260, 246, "l^{2} = h^{2} + r^{2}; curved surface area = πrl; volume = one third of πr^{2}h", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── half filled cone ─────────────
function halfcup(): Scene {
  const sb = new SceneBuilder(520, 240, "A conical cup filled to half its depth holds one eighth of its volume");
  const cx = 130, top = 40, tip = 190, rx = 70, ry = 12;
  face(sb, [[cx - rx, top], [cx + rx, top], [cx, tip]], "#ffffff", BLUE);
  const mid = (top + tip) / 2;
  face(sb, [[cx - rx / 2, mid], [cx + rx / 2, mid], [cx, tip]], LBLUE, BLUE);
  ell(sb, cx, top, rx, ry, "none", BLUE);
  ell(sb, cx, mid, rx / 2, ry / 2, LBLUE, BLUE);
  sb.text(cx - 62, mid + 4, "half depth", { size: 11, fill: GREY, anchor: "end" });
  chip(sb, 260, 50, 240, 36, "height of water = half", BLUE, LBLUE, 13);
  chip(sb, 260, 100, 240, 36, "radius of water = half", GREEN, LGREEN, 13);
  chip(sb, 260, 150, 240, 36, "volume = 1 of 8 equal parts", ORANGE, LORANGE, 13);
  sb.text(260, 225, "Half × half × half = one eighth", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── square pyramid ─────────────
function pyramid(): Scene {
  const sb = new SceneBuilder(520, 240, "A square pyramid with its apex and height");
  const A: P = [60, 170], B: P = [190, 170], C: P = [240, 130], D: P = [110, 130], V: P = [150, 35], O: P = [150, 150];
  face(sb, [A, B, V], LORANGE, ORANGE);
  face(sb, [B, C, V], LYELLOW, ORANGE);
  for (const [p, q] of [[A, D], [D, C], [D, V]] as [P, P][]) sb.line(p[0], p[1], q[0], q[1], { stroke: GREY, sw: 1.3, dash: "5 4" });
  sb.line(V[0], V[1], O[0], O[1], { stroke: RED, sw: 1.6, dash: "4 3" });
  sb.text(150, 24, "apex", { size: 12, fill: INK });
  sb.text(125, 190, "square base", { size: 12, fill: INK });
  chip(sb, 280, 55, 225, 36, "height: apex to base", RED, LRED, 13);
  chip(sb, 280, 110, 225, 36, "volume = base × height ÷ 3", ORANGE, LORANGE, 13);
  sb.text(260, 225, "Every point of the flat base is joined to one apex.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── sphere in a cylinder ─────────────
function sphere(): Scene {
  const sb = new SceneBuilder(520, 270, "A sphere fitted tightly inside a cylinder of radius r and height 2r");
  const cx = 110, cy = 120, r = 70;
  sb.rect(cx - r, cy - r, 2 * r, 2 * r, { fill: "none", stroke: GREY, sw: 1.8 });
  sb.circle(cx, cy, r, { fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.poly(arcPts(cx, cy, r, 18, 0, Math.PI), { close: false, fill: "none", stroke: BLUE, sw: 1.4 });
  sb.line(cx, cy, cx + r, cy, { stroke: RED, sw: 1.8 });
  sb.text(cx + r / 2, cy - 8, "r", { size: 13, fill: RED });
  sb.text(cx + r + 16, cy + 30, "2r", { size: 13, fill: INK });
  chip(sb, 250, 45, 255, 36, "sphere area = 4πr^{2}", BLUE, LBLUE, 13);
  chip(sb, 250, 95, 255, 36, "cylinder curved area = 4πr^{2}", GREEN, LGREEN, 12);
  chip(sb, 250, 145, 255, 36, "sphere volume: 2 of 3 parts", ORANGE, LORANGE, 13);
  sb.text(260, 250, "The sphere and the curved surface of the cylinder have equal area.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── formulas ─────────────
function formulas(): Scene {
  const sb = new SceneBuilder(520, 260, "Surface areas and volumes of the solids");
  const rows: [string, string, string, string][] = [
    ["Cuboid: 2(lw + wh + hl)", "Cuboid: lwh", BLUE, LBLUE],
    ["Cube: 6a^{2}", "Cube: a^{3}", GREEN, LGREEN],
    ["Cylinder: 2πr(h + r)", "Cylinder: πr^{2}h", ORANGE, LORANGE],
    ["Cone: πr(l + r)", "Cone: πr^{2}h ÷ 3", RED, LRED],
    ["Sphere: 4πr^{2}", "Sphere: 4πr^{3} ÷ 3", PURPLE, LPURPLE],
  ];
  sb.text(132, 16, "Total surface area", { size: 13, fill: INK });
  sb.text(388, 16, "Volume", { size: 13, fill: INK });
  rows.forEach(([a, b, col, tint], i) => { chip(sb, 10, 30 + i * 45, 245, 36, a, col, tint, 13); chip(sb, 265, 30 + i * 45, 245, 36, b, col, tint, 13); });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Cuboid and cube", col: "#b45309", tint: "#fef3c7", leaves: ["TSA 2(lw + wh + hl)", "Volume lwh", "Cube: 6a^{2} and a^{3}"] },
    { n: "2", t: "Cylinder", col: "#2563eb", tint: "#dbeafe", leaves: ["CSA 2πrh", "TSA 2πr(h + r)", "Volume πr^{2}h"] },
    { n: "3", t: "Cone", col: "#0f766e", tint: "#ccfbf1", leaves: ["l^{2} = h^{2} + r^{2}", "CSA πrl", "Volume: a third"] },
    { n: "4", t: "Pyramid", col: "#15803d", tint: "#dcfce7", leaves: ["Flat base and apex", "Volume: a third", "of base × height"] },
    { n: "5", t: "Sphere", col: "#7c3aed", tint: "#ede9fe", leaves: ["Area 4πr^{2}", "Volume 4πr^{3} ÷ 3", "Archimedes"] },
    { n: "6", t: "Hemisphere", col: "#c2410c", tint: "#ffedd5", leaves: ["CSA 2πr^{2}", "TSA 3πr^{2}", "Volume 2πr^{3} ÷ 3"] },
    { n: "7", t: "Changing size", col: "#b91c1c", tint: "#fee2e2", leaves: ["Lengths × k", "Areas × k^{2}", "Volumes × k^{3}"] },
    { n: "8", t: "Daily life", col: "#a21caf", tint: "#fae8ff", leaves: ["Melting keeps volume", "Guesstimates", "State assumptions"] },
  ];
  return mindMapScene("Surface area and volume: the whole chapter", ["MATH OF SPACE", "AREA AND VOLUME", "ONE PAGE"], brs, [
    ["Surface area", "is measured in", "square units", "#2563eb"],
    ["Volume", "is measured in", "cubic units", "#7c3aed"],
    ["Recasting", "keeps the", "volume same", "#c2410c"],
  ]);
}

export const SV_DIAGRAMS: Record<string, () => Scene> = {
  sv_cuboid: cuboid, sv_painted: painted, sv_cylinder: cylinder, sv_cone: cone, sv_halfcup: halfcup, sv_pyramid: pyramid, sv_sphere: sphere, sv_formulas: formulas, sv_mindmap: mindMap,
};
