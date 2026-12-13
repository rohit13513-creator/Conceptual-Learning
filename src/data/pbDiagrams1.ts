import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY, YELLOW, PINK, LPINK } from "./harmKit";
import { WHITE, chip, dimH, dimV } from "./dmDiagrams";

// Pictures for Class VIII Maths "Proportional Reasoning-2" (Ganita Prakash, Part II, Chapter 8), part 1: idli, maps, ratios with many terms,
// dividing a whole, triangles, pie charts. Fractions are written with the stacked mark.

/** a pie slice from angle a0 to a1 (degrees, clockwise from the top) */
export function slice(sb: SceneBuilder, cx: number, cy: number, r: number, a0: number, a1: number, fill: string, stroke = WHITE, sw = 2) {
  const pts: [number, number][] = [[cx, cy]];
  const n = Math.max(4, Math.ceil((a1 - a0) / 4));
  for (let i = 0; i <= n; i++) { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; pts.push([cx + r * Math.sin(a), cy - r * Math.cos(a)]); }
  sb.poly(pts, { fill, stroke, sw, close: true });
}
/** the point at angle a (degrees, clockwise from the top) at distance d from the centre */
export const at = (cx: number, cy: number, d: number, a: number): [number, number] => [cx + d * Math.sin((a * Math.PI) / 180), cy - d * Math.cos((a * Math.PI) / 180)];
export const PIE = [BLUE, ORANGE, GREEN, PURPLE, RED, TEAL, PINK];

/** a whole pie with the angle written inside each slice (slices over 25 degrees) */
export function pie(sb: SceneBuilder, cx: number, cy: number, r: number, angles: number[], cols = PIE, labels = true) {
  let a = 0;
  angles.forEach((g, i) => {
    slice(sb, cx, cy, r, a, a + g, cols[i % cols.length]);
    if (labels && g >= 50) { const [x, y] = at(cx, cy, r * 0.64, a + g / 2); sb.text(x, y + 5, `${g}°`, { size: 13, fill: WHITE }); }
    a += g;
  });
}

// ───────────── two idli recipes ─────────────
function idli(): Scene {
  const sb = new SceneBuilder(520, 250, "Two idli recipes with the same ratio");
  const row = (y: number, name: string, rice: number, dal: number, k: number) => {
    sb.text(14, y + 22, name, { size: 14, fill: INK, anchor: "start" });
    for (let i = 0; i < rice; i++) sb.rect(112 + i * 30, y + 4, 24, 28, { rx: 4, fill: LORANGE, stroke: ORANGE, sw: 2 });
    for (let i = 0; i < dal; i++) sb.rect(112 + rice * 30 + 16 + i * 30, y + 4, 24, 28, { rx: 4, fill: LGREEN, stroke: GREEN, sw: 2 });
    void k;
  };
  sb.text(260, 20, "each square is one cup", { size: 12.5, fill: GREY, bold: false });
  row(34, "Viswanath", 6, 3, 1);
  sb.text(430, 58, "6 : 3", { size: 17, fill: BLUE });
  row(84, "Puneet", 4, 2, 1);
  sb.text(430, 108, "4 : 2", { size: 17, fill: BLUE });
  chip(sb, 112, 126, 120, 24, "rice (orange)", ORANGE, LORANGE, 12); chip(sb, 244, 126, 130, 24, "urad dal (green)", GREEN, LGREEN, 12);
  sb.rect(40, 164, 440, 76, { rx: 14, fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.text(260, 190, "cross multiplication: 6 × 2 = 12 and 3 × 4 = 12", { size: 14.5, fill: INK });
  sb.text(260, 218, "equal products, so 6 : 3 :: 4 : 2 and the idlis taste alike", { size: 13.5, fill: BLUE });
  return sb.build();
}

// ───────────── what an RF means ─────────────
function rf(): Scene {
  const sb = new SceneBuilder(520, 290, "Meaning of the representative fraction 1 : 60,00,000");
  sb.rect(14, 10, 492, 100, { rx: 14, fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.text(260, 34, "RF 1 : 60,00,000", { size: 17, fill: BLUE });
  sb.line(60, 62, 120, 62, { stroke: ORANGE, sw: 6 }); sb.circle(60, 62, 5, { fill: ORANGE }); sb.circle(120, 62, 5, { fill: ORANGE });
  sb.text(90, 86, "1 cm on the map", { size: 12.5, fill: ORANGE });
  sb.arrow(140, 62, 190, 62, { stroke: GREY, sw: 2.4 }); sb.text(165, 52, "stands for", { size: 11, fill: GREY, bold: false });
  sb.line(210, 62, 480, 62, { stroke: GREEN, sw: 6 }); sb.circle(210, 62, 5, { fill: GREEN }); sb.circle(480, 62, 5, { fill: GREEN });
  sb.text(345, 86, "60,00,000 cm on the ground", { size: 12.5, fill: GREEN });
  sb.text(260, 134, "Change the units step by step", { size: 14, fill: INK });
  const bx: [number, string, string, string][] = [[14, "60,00,000 cm", "on the ground", BLUE], [190, "60,000 m", "divide by 100", ORANGE], [366, "60 km", "divide by 1000", GREEN]];
  bx.forEach(([x, a, b, col], i) => {
    sb.rect(x, 150, 140, 58, { rx: 12, fill: WHITE, stroke: col, sw: 2.2 });
    sb.text(x + 70, 176, a, { size: 15.5, fill: col }); sb.text(x + 70, 197, i ? b : "", { size: 11.5, fill: GREY, bold: false });
    if (i < 2) sb.arrow(x + 144, 179, x + 184, 179, { stroke: GREY, sw: 2.4 });
  });
  sb.text(260, 232, "so on this map 1 cm = 60 km", { size: 15, fill: GREEN });
  sb.text(260, 262, "RF gives the straight-line (geographical) distance, not the road distance", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the same two cities on two maps ─────────────
function scales(): Scene {
  const sb = new SceneBuilder(520, 290, "Bengaluru to Chennai on two maps of different scale");
  const bar = (y: number, rfText: string, cm: number, per: number, col: string, tint: string) => {
    const L = cm * 24;
    sb.rect(10, y, 500, 118, { rx: 14, fill: WHITE, stroke: col, sw: 2 });
    sb.text(260, y + 24, rfText, { size: 14.5, fill: col });
    sb.line(40, y + 56, 40 + L, y + 56, { stroke: col, sw: 6 }); sb.circle(40, y + 56, 6, { fill: col }); sb.circle(40 + L, y + 56, 6, { fill: col });
    sb.text(40, y + 80, "Bengaluru", { size: 12, fill: INK, anchor: "start" }); sb.text(40 + L, y + 80, "Chennai", { size: 12, fill: INK, anchor: L > 150 ? "middle" : "start" });
    chip(sb, 40, y + 90, 440, 22, `${cm} cm × ${per} km per cm = about ${Math.round(cm * per / 10) * 10} km`, col, tint, 12.5);
  };
  bar(8, "RF 1 : 60,00,000 (1 cm = 60 km)", 4.8, 60, BLUE, LBLUE);
  bar(136, "RF 1 : 30,00,000 (1 cm = 30 km)", 9.7, 30, ORANGE, LORANGE);
  sb.text(260, 278, "both maps give about 290 km: the smaller scale gives a longer line", { size: 12.5, fill: GREEN });
  return sb.build();
}

// ───────────── a classroom drawn to scale 1 : 50 ─────────────
function classroom(): Scene {
  const sb = new SceneBuilder(520, 270, "A classroom 8 m by 6 m drawn at scale 1 : 50");
  const k = 0.32;
  const rw = 800 * k * 0.75, rh = 600 * k * 0.75;
  void k;
  sb.rect(70, 50, 190, 142, { rx: 3, fill: LYELLOW, stroke: ORANGE, sw: 2.6 });
  sb.rect(86, 58, 60, 14, { rx: 2, fill: LGREEN, stroke: GREEN, sw: 1.6 });
  sb.rect(150, 100, 30, 18, { rx: 2, fill: LBLUE, stroke: BLUE, sw: 1.6 }); sb.rect(190, 150, 30, 18, { rx: 2, fill: LBLUE, stroke: BLUE, sw: 1.6 }); sb.rect(100, 150, 30, 18, { rx: 2, fill: LBLUE, stroke: BLUE, sw: 1.6 });
  dimH(sb, 70, 260, 38, "800 cm (8 m)", ORANGE, 12.5); dimV(sb, 58, 50, 192, "600 cm", ORANGE, 12.5);
  sb.text(165, 218, "the real room", { size: 13, fill: ORANGE });
  sb.arrow(284, 84, 326, 84, { stroke: GREY, sw: 2.6 }); sb.text(299, 72, "divide by 50", { size: 10.5, fill: GREY, bold: false });
  sb.rect(360, 70, 118, 96, { rx: 3, fill: LYELLOW, stroke: GREEN, sw: 2.6 });
  sb.rect(369, 76, 36, 10, { rx: 2, fill: LGREEN, stroke: GREEN, sw: 1.4 });
  sb.rect(408, 100, 20, 12, { rx: 2, fill: LBLUE, stroke: BLUE, sw: 1.4 }); sb.rect(445, 130, 20, 12, { rx: 2, fill: LBLUE, stroke: BLUE, sw: 1.4 }); sb.rect(378, 130, 20, 12, { rx: 2, fill: LBLUE, stroke: BLUE, sw: 1.4 });
  dimH(sb, 360, 478, 58, "16 cm", GREEN, 12.5); dimV(sb, 340, 70, 166, "12 cm", GREEN, 12.5);
  sb.text(419, 192, "the sketch", { size: 13, fill: GREEN });
  sb.text(260, 250, "every length is divided by 50, so the shape of the room is kept", { size: 13, fill: INK });
  void rw; void rh;
  return sb.build();
}

// ───────────── spice powder and the new ratio ─────────────
function manyTerms(): Scene {
  const sb = new SceneBuilder(520, 270, "Spice powder 8 : 4 : 2 : 1 changed by the factor one half");
  const names = ["Coriander seeds", "Red chillies", "Toor dal", "Fenugreek seeds"];
  const cols = [ORANGE, RED, GREEN, PURPLE], tints = [LORANGE, LRED, LGREEN, LPURPLE];
  const a = [8, 4, 2, 1], b = [4, 2, 1, 0.5];
  sb.text(150, 20, "Viswanath", { size: 13.5, fill: BLUE }); sb.text(390, 20, "Puneet (factor ⟦1¦2⟧)", { size: 13.5, fill: ORANGE });
  names.forEach((n, i) => {
    const y = 36 + i * 54;
    sb.text(14, y + 22, n, { size: 12.5, fill: INK, anchor: "start" });
    sb.rect(14, y + 28, 128 * a[i] / 8 + 2, 16, { rx: 4, fill: tints[i], stroke: cols[i], sw: 2 });
    sb.text(14 + 128 * a[i] / 8 + 10, y + 41, String(a[i]), { size: 13, fill: cols[i], anchor: "start" });
    sb.rect(270, y + 28, 128 * b[i] / 8 * 1 + 2, 16, { rx: 4, fill: tints[i], stroke: cols[i], sw: 2 });
    sb.text(270 + 128 * b[i] / 8 + 10, y + 41, String(b[i]), { size: 13, fill: cols[i], anchor: "start" });
  });
  sb.arrow(228, 150, 262, 150, { stroke: GREY, sw: 2.4 });
  chip(sb, 40, 246, 440, 20, "8 : 4 : 2 : 1 :: 4 : 2 : 1 : 0.5 (every term × ⟦1¦2⟧)", BLUE, LBLUE, 12.5);
  return sb.build();
}

// ───────────── the purple paint ─────────────
function paint(): Scene {
  const sb = new SceneBuilder(520, 260, "Purple paint: red, blue and white in the ratio 2 : 3 : 5");
  const w = 44, x0 = 40;
  const grp: [string, number, string, string, string][] = [["Red", 2, RED, LRED, "4 litres"], ["Blue", 3, BLUE, LBLUE, "6 litres"], ["White", 5, GREY, LGREY, "10 litres"]];
  let x = x0;
  sb.text(260, 20, "10 equal parts; white is 5 parts = 10 litres, so 1 part = 2 litres", { size: 13, fill: INK });
  grp.forEach(([n, k, col, tint, t]) => {
    for (let i = 0; i < k; i++) sb.rect(x + i * w, 36, w, 54, { fill: tint, stroke: col, sw: 2 });
    dimH(sb, x, x + k * w, 112, `${n}: ${k} parts`, col, 12.5);
    chip(sb, x + 4, 124, k * w - 8, 30, t, col, tint, k > 2 ? 12 : 10.5);
    x += k * w;
  });
  sb.rect(40, 170, 440, 74, { rx: 14, fill: LPURPLE, stroke: PURPLE, sw: 2 });
  sb.text(260, 196, "Red : Blue : White :: 2 : 3 : 5 :: 4 : 6 : 10", { size: 14.5, fill: INK });
  sb.text(260, 224, "total volume = 4 + 6 + 10 = 20 litres", { size: 14.5, fill: PURPLE });
  return sb.build();
}

// ───────────── dividing 12 in the ratio 2 : 1 ─────────────
function divide(): Scene {
  const sb = new SceneBuilder(520, 280, "Dividing 12 in the ratio 2 : 1");
  sb.text(260, 20, "ratio 2 : 1 makes 2 + 1 = 3 equal groups", { size: 13.5, fill: INK });
  for (let g = 0; g < 3; g++) {
    const x = 50 + g * 150, col = g < 2 ? BLUE : ORANGE, tint = g < 2 ? LBLUE : LORANGE;
    sb.rect(x, 34, 120, 74, { rx: 10, fill: tint, stroke: col, sw: 2.2 });
    for (let i = 0; i < 4; i++) sb.circle(x + 24 + i * 24, 71, 9, { fill: col });
    sb.text(x + 60, 128, `group ${g + 1}: 4`, { size: 12.5, fill: col });
  }
  sb.text(260, 160, "12 divided by 3 = 4 in each group", { size: 13.5, fill: INK });
  chip(sb, 50, 172, 270, 30, "first part = 2 × 4 = 8", BLUE, LBLUE, 14); chip(sb, 340, 172, 130, 30, "second = 4", ORANGE, LORANGE, 14);
  sb.rect(14, 214, 492, 56, { rx: 12, fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(260, 238, "x in the ratio a : b : c gives x × ⟦a¦sum⟧, x × ⟦b¦sum⟧, x × ⟦c¦sum⟧", { size: 12.5, fill: INK });
  sb.text(260, 258, "sum = a + b + c; the parts always add back to x", { size: 12, fill: GREEN, bold: false });
  return sb.build();
}

// ───────────── triangle with angles 1 : 3 : 5, and similar 3 : 4 : 5 triangles ─────────────
function triangle(): Scene {
  const sb = new SceneBuilder(520, 280, "A triangle with angles 20, 60 and 100 degrees; right triangles with sides 3 : 4 : 5");
  const A: [number, number] = [20, 200], AB = 190, B: [number, number] = [A[0] + AB, A[1]];
  const AC = (AB * Math.sin((60 * Math.PI) / 180)) / Math.sin((100 * Math.PI) / 180);
  const C: [number, number] = [A[0] + AC * Math.cos((20 * Math.PI) / 180), A[1] - AC * Math.sin((20 * Math.PI) / 180)];
  sb.poly([A, B, C], { fill: LPURPLE, stroke: PURPLE, sw: 2.6, close: true });
  sb.text(A[0] - 2, A[1] + 22, "A  20°", { size: 13, fill: BLUE, anchor: "start" }); sb.text(B[0] + 4, B[1] + 22, "B  60°", { size: 13, fill: GREEN, anchor: "end" });
  sb.text(C[0] + 30, C[1] + 16, "C  100°", { size: 13, fill: RED, anchor: "start" });
  sb.text(115, 238, "angles 1 : 3 : 5 of 180°", { size: 12.5, fill: PURPLE });
  const tri = (x: number, k: number, col: string, tint: string, t: string) => {
    const p: [number, number][] = [[x, 200], [x + 4 * k, 200], [x, 200 - 3 * k]];
    sb.poly(p, { fill: tint, stroke: col, sw: 2.4, close: true }); sb.rect(x, 200 - 9, 9, 9, { stroke: col, sw: 1.6 });
    sb.text(x + 2 * k, 222, t, { size: 12, fill: col });
  };
  tri(310, 16, GREEN, LGREEN, "3, 4, 5 cm"); tri(390, 28, ORANGE, LORANGE, "6, 8, 10 cm");
  sb.text(395, 20, "same shape, different size", { size: 12.5, fill: GREY, bold: false });
  sb.text(260, 266, "sides in the ratio 3 : 4 : 5: similar, not congruent", { size: 12.5, fill: INK });
  return sb.build();
}

// ───────────── sides 1 : 3 : 5 cannot form a triangle ─────────────
function nosuch(): Scene {
  const sb = new SceneBuilder(520, 240, "Sides k, 3k and 5k do not make a triangle");
  const u = 54;
  sb.rect(40, 40, 5 * u, 24, { rx: 3, fill: LRED, stroke: RED, sw: 2.2 }); sb.text(40 + 2.5 * u, 56, "5k", { size: 14, fill: RED });
  sb.rect(40, 90, u, 24, { rx: 3, fill: LBLUE, stroke: BLUE, sw: 2.2 }); sb.text(40 + u / 2, 107, "k", { size: 14, fill: BLUE });
  sb.rect(40 + u, 90, 3 * u, 24, { rx: 3, fill: LORANGE, stroke: ORANGE, sw: 2.2 }); sb.text(40 + 2.5 * u, 107, "3k", { size: 14, fill: ORANGE });
  sb.line(40 + 4 * u, 70, 40 + 4 * u, 124, { stroke: GREY, sw: 1.6, dash: "5 4" });
  dimH(sb, 40, 40 + 4 * u, 144, "k + 3k = 4k", GREEN, 13);
  dimH(sb, 40, 40 + 5 * u, 176, "5k", RED, 13);
  sb.text(260, 200, "4k is less than 5k: the short sides cannot reach", { size: 12.5, fill: INK });
  chip(sb, 60, 210, 400, 24, "so no triangle exists with sides in the ratio 1 : 3 : 5", RED, LRED, 12.5);
  return sb.build();
}

// ───────────── pie chart of grades ─────────────
function pie1(): Scene {
  const sb = new SceneBuilder(520, 270, "Pie chart of grades of 40 students");
  pie(sb, 130, 135, 105, [108, 90, 72, 54, 36]);
  const g = ["A", "B", "C", "D", "E"], n = [12, 10, 8, 6, 4], s = ["6", "5", "4", "3", "2"], an = [108, 90, 72, 54, 36];
  sb.text(380, 22, "Grade   students   ratio   angle", { size: 12.5, fill: GREY });
  g.forEach((t, i) => {
    const y = 34 + i * 38;
    sb.rect(256, y, 24, 24, { rx: 5, fill: PIE[i] });
    sb.text(300, y + 18, t, { size: 15, fill: PIE[i], anchor: "start" });
    sb.text(358, y + 18, String(n[i]), { size: 14, fill: INK }); sb.text(418, y + 18, s[i], { size: 14, fill: INK }); sb.text(474, y + 18, `${an[i]}°`, { size: 14, fill: PIE[i] });
  });
  sb.text(380, 234, "angle = ⟦students¦40⟧ × 360°", { size: 12.5, fill: INK });
  sb.text(380, 254, "108 + 90 + 72 + 54 + 36 = 360", { size: 12.5, fill: GREEN });
  return sb.build();
}

// ───────────── steps of constructing the pie chart ─────────────
function pieSteps(): Scene {
  const sb = new SceneBuilder(520, 270, "Six steps of constructing the pie chart");
  const angs = [108, 90, 72, 54, 36];
  const labels = ["circle and radius AB", "108° from AB", "90° more", "72° more", "54° more, 36° is left", "colour and label"];
  const r = 36;
  labels.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = 70 + col * 190, cy = 62 + row * 130;
    sb.circle(cx, cy, r, { fill: i === 5 ? WHITE : LGREY, stroke: INK, sw: 1.8 });
    if (i === 5) { let a = 0; angs.forEach((g, k) => { slice(sb, cx, cy, r, a, a + g, PIE[k]); a += g; }); }
    else {
      sb.line(cx, cy, cx, cy - r, { stroke: INK, sw: 2.2 });
      let a = 0;
      for (let k = 0; k < i; k++) { a += angs[k]; const [x, y] = at(cx, cy, r, a); sb.line(cx, cy, x, y, { stroke: PIE[k], sw: 2.2 }); }
    }
    sb.text(cx, cy + r + 20, `Step ${i + 1}`, { size: 12.5, fill: BLUE }); sb.text(cx, cy + r + 38, t, { size: 11.5, fill: INK, bold: false });
  });
  return sb.build();
}

export const PB_DIAGRAMS_1: Record<string, () => Scene> = {
  pb_idli: idli, pb_rf: rf, pb_scales: scales, pb_class: classroom, pb_manyterms: manyTerms, pb_paint: paint, pb_divide: divide,
  pb_triangle: triangle, pb_nosuch: nosuch, pb_pie1: pie1, pb_piesteps: pieSteps,
};
void [LTEAL, YELLOW, LPINK];
