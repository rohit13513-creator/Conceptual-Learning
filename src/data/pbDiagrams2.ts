import { SceneBuilder, type Scene } from "../components/sceneKit";
import type { Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LGREY, LYELLOW } from "./harmKit";
import { WHITE, chip, dimH } from "./dmDiagrams";
import { slice, at, pie, PIE } from "./pbDiagrams1";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Maths "Proportional Reasoning-2", part 2: pie charts, inverse proportion, working together, summary cards, mind map.

// ───────────── two pie charts ─────────────
function pie2(): Scene {
  const sb = new SceneBuilder(520, 310, "Pie charts of seasons and of TV channels");
  pie(sb, 130, 124, 84, [90, 120, 150]);
  pie(sb, 390, 124, 84, [180, 90, 54, 36]);
  const leg = (x: number, names: string[], vals: string[]) => names.forEach((n, i) => {
    const y = 216 + i * 18;
    sb.rect(x, y, 14, 14, { rx: 3, fill: PIE[i] }); sb.text(x + 22, y + 12, `${n}: ${vals[i]}`, { size: 12, fill: INK, anchor: "start" });
  });
  sb.text(130, 20, "Favourite season (360 people)", { size: 12.5, fill: GREY }); sb.text(390, 20, "Favourite TV channel", { size: 12.5, fill: GREY });
  leg(60, ["Summer", "Rainy", "Winter"], ["90°", "120°", "150°"]);
  leg(320, ["Entertainment", "Sports", "News", "Information"], ["50%", "25%", "15%", "10%"]);
  sb.text(130, 302, "each person = 1°", { size: 12, fill: GREEN, bold: false }); sb.text(390, 302, "angle = percent × 3.6°", { size: 12, fill: GREEN, bold: false });
  return sb.build();
}

// ───────────── speed and time table as bars ─────────────
function table(): Scene {
  const sb = new SceneBuilder(520, 300, "Speed and time for Lucknow to Kanpur");
  const modes = ["Walk", "Bicycle", "Motorcycle", "Car"], sp = [5, 15, 30, 60], tm = [18, 6, 3, 1.5];
  const base = 190;
  sb.text(260, 18, "taller speed bar, shorter time bar", { size: 12.5, fill: GREY, bold: false });
  modes.forEach((m, i) => {
    const x = 20 + i * 126;
    sb.rect(x, base - Math.max(sp[i] * 2.4, 4), 38, Math.max(sp[i] * 2.4, 4), { rx: 3, fill: LBLUE, stroke: BLUE, sw: 2 });
    sb.rect(x + 46, base - Math.max(tm[i] * 6.4, 4), 38, Math.max(tm[i] * 6.4, 4), { rx: 3, fill: LORANGE, stroke: ORANGE, sw: 2 });
    sb.text(x + 19, base + 16, String(sp[i]), { size: 13, fill: BLUE }); sb.text(x + 65, base + 16, String(tm[i]), { size: 13, fill: ORANGE });
    sb.text(x + 42, base + 36, m, { size: 13, fill: INK });
    chip(sb, x, base + 46, 84, 24, `${sp[i]} × ${tm[i]} = 90`, GREEN, LGREEN, 11.5);
  });
  chip(sb, 20, 270, 140, 22, "speed (km per hour)", BLUE, LBLUE, 11.5); chip(sb, 172, 270, 130, 22, "time (hours)", ORANGE, LORANGE, 11.5);
  sb.text(410, 285, "product = distance = 90 km", { size: 12.5, fill: GREEN });
  return sb.build();
}

// ───────────── graph of speed against time ─────────────
function graph(): Scene {
  const sb = new SceneBuilder(520, 310, "Graph of speed and time for a fixed distance of 90 km");
  const ox = 60, oy = 262, sx = 6.4, sy = 11;
  sb.arrow(ox, oy, ox + 420, oy, { stroke: INK, sw: 2.2 }); sb.arrow(ox, oy, ox, oy - 250, { stroke: INK, sw: 2.2 });
  sb.text(ox + 410, oy + 36, "speed (km per hour)", { size: 12.5, fill: INK, anchor: "end" }); sb.text(ox + 8, oy - 252, "time (hours)", { size: 12.5, fill: INK, anchor: "start" });
  [10, 30, 50].forEach((v) => { sb.line(ox + v * sx, oy, ox + v * sx, oy + 5, { stroke: INK, sw: 1.4 }); sb.text(ox + v * sx, oy + 18, String(v), { size: 11, fill: GREY, bold: false }); });
  [5, 10, 15, 20].forEach((v) => { sb.line(ox, oy - v * sy, ox - 5, oy - v * sy, { stroke: INK, sw: 1.4 }); sb.text(ox - 10, oy - v * sy + 4, String(v), { size: 11, fill: GREY, bold: false, anchor: "end" }); });
  const pts: Pt[] = [];
  for (let v = 4.5; v <= 64; v += 1.5) pts.push([ox + v * sx, oy - (90 / v) * sy]);
  sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "), pts, { stroke: BLUE, sw: 3 });
  const dots: [number, number, string][] = [[5, 18, "Walk"], [15, 6, "Bicycle"], [30, 3, "Motorcycle"], [60, 1.5, "Car"]];
  dots.forEach(([v, t, n]) => {
    const x = ox + v * sx, y = oy - t * sy;
    sb.line(x, y, x, oy, { stroke: ORANGE, sw: 1.2, dash: "4 4" }); sb.line(x, y, ox, y, { stroke: ORANGE, sw: 1.2, dash: "4 4" });
    sb.circle(x, y, 6, { fill: ORANGE, stroke: WHITE, sw: 2 });
    chip(sb, v === 60 ? x - 84 : x + 12, y - 30, v === 30 ? 100 : 72, 22, n, ORANGE, LORANGE, 11.5);
  });
  sb.text(340, 100, "speed × time = 90", { size: 14, fill: GREEN });
  sb.text(340, 120, "the curve never touches the axes", { size: 11.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── three steps of an inverse proportion problem ─────────────
function steps(): Scene {
  const sb = new SceneBuilder(520, 250, "Three steps for inverse proportion");
  const s: [string, string, string, string][] = [
    ["Step 1", "Check the link", "workers up, days down", BLUE], ["Step 2", "Write the product", "20 × 4 = 10 × y", ORANGE], ["Step 3", "Find the unknown", "y = 8 days", GREEN],
  ];
  s.forEach(([a, b, c, col], i) => {
    const x = 12 + i * 170;
    sb.rect(x, 14, 156, 130, { rx: 14, fill: WHITE, stroke: col, sw: 2.2 });
    sb.rect(x, 14, 156, 32, { rx: 14, fill: col }); sb.text(x + 78, 36, a, { size: 15, fill: WHITE });
    sb.text(x + 78, 76, b, { size: 14, fill: col }); sb.text(x + 78, 108, c, { size: 11, fill: INK });
    if (i < 2) sb.arrow(x + 158, 80, x + 168, 80, { stroke: GREY, sw: 2.2 });
  });
  sb.rect(12, 160, 496, 78, { rx: 14, fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(260, 186, "20 workers take 4 days. How long for 10 workers?", { size: 13, fill: INK });
  sb.text(260, 214, "workers halved, days doubled: 4 × 2 = 8", { size: 14, fill: GREEN });
  return sb.build();
}

// ───────────── Ram and Shyam together ─────────────
function together(): Scene {
  const sb = new SceneBuilder(520, 270, "Ram and Shyam cutting vegetables together");
  const u = 150;
  sb.text(14, 28, "Ram", { size: 14, fill: BLUE, anchor: "start" }); sb.rect(110, 12, u, 26, { rx: 4, fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.text(110 + u + 10, 30, "1 unit in 1 hour", { size: 12.5, fill: BLUE, anchor: "start" });
  sb.text(14, 70, "Shyam", { size: 14, fill: ORANGE, anchor: "start" }); sb.rect(110, 54, (u * 2) / 3, 26, { rx: 4, fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(110 + (u * 2) / 3 + 10, 72, "⟦2¦3⟧ unit in 1 hour", { size: 12.5, fill: ORANGE, anchor: "start" });
  sb.line(14, 96, 506, 96, { stroke: GREY, sw: 1.2, dash: "5 4" });
  sb.text(14, 124, "Together", { size: 14, fill: GREEN, anchor: "start" });
  sb.rect(110, 108, u, 26, { rx: 4, fill: LBLUE, stroke: BLUE, sw: 2 }); sb.rect(110 + u, 108, (u * 2) / 3, 26, { rx: 4, fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(110 + u + (u * 2) / 3 + 10, 126, "⟦5¦3⟧ units in 1 hour", { size: 12.5, fill: GREEN, anchor: "start" });
  sb.rect(40, 152, 440, 106, { rx: 14, fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(260, 178, "more work, more time: direct proportion", { size: 13, fill: INK });
  sb.text(260, 202, "⟦5¦3⟧ : 1 :: 1 : x, so x = ⟦3¦5⟧ hour", { size: 14, fill: INK });
  sb.text(260, 232, "⟦3¦5⟧ × 60 = 36 minutes", { size: 16, fill: GREEN });
  return sb.build();
}

// ───────────── equal-area rectangles for xy = 144 ─────────────
function inv14(): Scene {
  const sb = new SceneBuilder(520, 260, "Rectangles x by y with the same area 144");
  const k = 1.5, dat: [number, number][] = [[16, 9], [12, 12], [3, 48], [36, 4]];
  const cols = [BLUE, ORANGE, GREEN, PURPLE], tints = [LBLUE, LORANGE, LGREEN, LPURPLE];
  sb.text(260, 18, "x and y in inverse proportion: xy = 144 every time", { size: 13, fill: INK });
  let x = 24;
  dat.forEach(([a, b], i) => {
    const w = a * k, h = b * k;
    sb.rect(x, 190 - h, w, h, { rx: 2, fill: tints[i], stroke: cols[i], sw: 2.4 });
    sb.text(x + w / 2, 212, `${a} × ${b}`, { size: 13, fill: cols[i] });
    sb.text(x + w / 2, 232, "= 144", { size: 12, fill: GREY, bold: false });
    x += Math.max(w, 70) + 34;
  });
  sb.text(260, 252, "the shapes change but the area (the product) does not", { size: 12, fill: GREEN });
  return sb.build();
}

// ───────────── sleeping hours in rings ─────────────
function ring(sb: SceneBuilder, cx: number, cy: number, r1: number, r2: number, a0: number, a1: number, fill: string) {
  const pts: [number, number][] = [];
  const n = Math.max(6, Math.ceil((a1 - a0) / 4));
  for (let i = 0; i <= n; i++) pts.push(at(cx, cy, r1, a0 + ((a1 - a0) * i) / n));
  for (let i = n; i >= 0; i--) pts.push(at(cx, cy, r2, a0 + ((a1 - a0) * i) / n));
  sb.poly(pts, { fill, stroke: WHITE, sw: 1.2, close: true });
}
function sleep(): Scene {
  const sb = new SceneBuilder(520, 300, "Average hours of sleep in a day");
  const d: [string, number, string][] = [["Giraffe", 2.5, "2.5"], ["Elephant", 3.5, "3.5"], ["Human", 8, "8"], ["Dog", 10.5, "10.5"], ["Cat", 13, "13"], ["Squirrel", 15, "15"], ["Python", 18, "18"], ["Bat", 20, "20"]];
  d.forEach(([n, h, t], i) => {
    const cx = 65 + (i % 4) * 130, cy = 62 + Math.floor(i / 4) * 128;
    ring(sb, cx, cy, 44, 24, (h / 24) * 360, 360, ORANGE);
    ring(sb, cx, cy, 44, 24, 0, (h / 24) * 360, BLUE);
    sb.text(cx, cy + 5, t, { size: 13, fill: BLUE });
    sb.text(cx, cy + 66, n, { size: 13, fill: INK });
  });
  sb.rect(14, 276, 16, 16, { rx: 4, fill: BLUE }); sb.text(36, 289, "asleep", { size: 12, fill: BLUE, anchor: "start" });
  sb.rect(110, 276, 16, 16, { rx: 4, fill: LORANGE, stroke: ORANGE, sw: 1.4 }); sb.text(132, 289, "awake", { size: 12, fill: ORANGE, anchor: "start" });
  sb.text(330, 289, "share of the 24-hour day = ⟦hours¦24⟧", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── transport pie chart ─────────────
function transport(): Scene {
  const sb = new SceneBuilder(520, 270, "Modes of transport used by children");
  const names = ["Bus", "Walk", "Cycle", "Two-wheeler", "Car"], ang = [120, 90, 60, 60, 30];
  const cols = [BLUE, GREEN, ORANGE, PURPLE, RED];
  let a = 0;
  ang.forEach((g, i) => { slice(sb, 130, 130, 105, a, a + g, cols[i]); if (g >= 50) { const [x, y] = at(130, 130, 68, a + g / 2); sb.text(x, y + 5, `${g}°`, { size: 14, fill: WHITE }); } a += g; });
  names.forEach((n, i) => {
    const y = 20 + i * 34;
    sb.rect(268, y, 22, 22, { rx: 5, fill: cols[i] }); sb.text(298, y + 17, `${n}: ${ang[i]}°`, { size: 14, fill: INK, anchor: "start" });
  });
  sb.rect(262, 196, 246, 66, { rx: 12, fill: LYELLOW, stroke: ORANGE, sw: 1.8 });
  sb.text(385, 220, "car = 360° – 330° = 30°", { size: 13, fill: INK }); sb.text(385, 246, "30° = 18 children, so 360° = 216", { size: 13, fill: ORANGE });
  return sb.build();
}

// ───────────── direct and inverse side by side ─────────────
function diff(): Scene {
  const sb = new SceneBuilder(520, 300, "Direct proportion and inverse proportion");
  const panel = (x: number, title: string, col: string, tint: string, inv: boolean, l1: string, l2: string, l3: string) => {
    sb.rect(x, 8, 246, 284, { rx: 14, fill: WHITE, stroke: col, sw: 2.2 }); sb.rect(x, 8, 246, 32, { rx: 14, fill: col }); sb.text(x + 123, 30, title, { size: 14.5, fill: WHITE });
    const ox = x + 36, oy = 176;
    sb.arrow(ox, oy, ox + 190, oy, { stroke: INK, sw: 2 }); sb.arrow(ox, oy, ox, oy - 120, { stroke: INK, sw: 2 });
    sb.text(ox + 190, oy + 16, "x", { size: 12, fill: INK }); sb.text(ox - 10, oy - 112, "y", { size: 12, fill: INK });
    const pts: Pt[] = [];
    if (inv) for (let t = 0.5; t <= 3.5; t += 0.1) pts.push([ox + t * 48, oy - (60 / t) * 1.9 / 1.0 * 0.5]);
    else for (let t = 0; t <= 3.5; t += 0.25) pts.push([ox + t * 48, oy - t * 30]);
    sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "), pts, { stroke: col, sw: 3.2 });
    chip(sb, x + 14, 204, 218, 26, l1, col, tint, 12); sb.text(x + 123, 252, l2, { size: 12.5, fill: INK }); sb.text(x + 123, 274, l3, { size: 12, fill: GREY, bold: false });
  };
  panel(8, "Direct proportion", GREEN, LGREEN, false, "both go up together: ⟦x¦y⟧ = k", "y changes by the factor n", "pencils and cost");
  panel(266, "Inverse proportion", ORANGE, LORANGE, true, "one up, one down: x y = k", "y changes by the factor ⟦1¦n⟧", "speed and time");
  return sb.build();
}

// ───────────── method cards, types 1 to 4 and 5 to 8 ─────────────
function cards(caption: string, c: [string, string, string, string, string][]): Scene {
  const sb = new SceneBuilder(520, 300, caption);
  c.forEach(([n, a, b, d, col], i) => {
    const y = 8 + i * 73;
    sb.rect(10, y, 500, 65, { rx: 12, fill: WHITE, stroke: col, sw: 2 });
    sb.circle(38, y + 33, 17, { fill: col }); sb.text(38, y + 39, n, { size: 16, fill: WHITE });
    sb.text(66, y + 22, a, { size: 13.5, fill: col, anchor: "start" });
    sb.text(66, y + 42, b, { size: 12.5, fill: INK, bold: false, anchor: "start" }); sb.text(66, y + 58, d, { size: 11.5, fill: GREY, bold: false, anchor: "start" });
  });
  return sb.build();
}
const types1 = () => cards("Methods for types 1 to 4", [
  ["1", "Map scale (RF)", "1 cm = RF number divided by 1,00,000 km; multiply by the map distance", "1 : 40,00,000 gives 1 cm = 40 km", BLUE],
  ["2", "Many terms, one quantity known", "find one part, then multiply each term by it", "600 g flour in 4 : 2 : 3 gives 1 part = 150 g", ORANGE],
  ["3", "Dividing a whole", "part = whole × ⟦its term¦sum of terms⟧", "7,200 in 1 : 2 : 3 : 4 : 5 : 9 gives 300 per part", GREEN],
  ["4", "Pie chart angles", "angle = ⟦quantity¦total⟧ × 360° (or percent × 3.6°)", "72° slice of 30 students: total 150", PURPLE],
]);
const types2 = () => cards("Methods for types 5 to 8", [
  ["5", "Direct or inverse?", "when the first goes up, does the second go up or down?", "articles and cost: direct; people and share: inverse", BLUE],
  ["6", "Inverse proportion", "the product x y stays the same, so first product = second product", "12 men, 10 days: 8 days need 15 men", ORANGE],
  ["7", "Working together", "add the rates ⟦1¦a⟧ + ⟦1¦b⟧; time = ⟦1¦combined rate⟧", "6 days and 12 days together: 4 days", GREEN],
  ["8", "Mixed direct and inverse", "one quantity at a time; multiply by the right factor each time", "6 pumps, 3 tanks, 8 hours: 4 pumps, 2 tanks, 8 hours", PURPLE],
]);

// ───────────── competition results ─────────────
function results(): Scene {
  const sb = new SceneBuilder(520, 270, "Three results for competitions");
  const r: [string, string, string, string, string][] = [
    ["1", "Compound work", "men × days × hours, divided by the work, stays the same", "10 men, 6 hours, 18 days: 15 men, 8 hours need 9 days", BLUE],
    ["2", "Pipes", "filling pipes add, emptying pipes subtract", "time = ⟦1¦net rate⟧", GREEN],
    ["3", "Product constant", "x up by p%: y changes by ⟦100¦100 + p⟧", "speed up 25%: time × ⟦4¦5⟧, down 20%", ORANGE],
  ];
  r.forEach(([n, a, b, c, col], i) => {
    const y = 8 + i * 86;
    sb.rect(10, y, 500, 78, { rx: 12, fill: WHITE, stroke: col, sw: 2 });
    sb.circle(38, y + 39, 17, { fill: col }); sb.text(38, y + 45, n, { size: 16, fill: WHITE });
    sb.text(66, y + 24, a, { size: 14, fill: col, anchor: "start" });
    sb.text(66, y + 47, b, { size: 12.5, fill: INK, bold: false, anchor: "start" }); sb.text(66, y + 67, c, { size: 12, fill: GREY, bold: false, anchor: "start" });
  });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Proportionality", col: "#b91c1c", tint: "#fee2e2", leaves: ["Same factor of change", "a : b :: c : d, a d = b c", "Equal cross products"] },
    { n: "2", t: "Maps and RF", col: "#b45309", tint: "#fef3c7", leaves: ["RF 1 : n, 1 cm = n cm", "1 km = 1,00,000 cm", "Straight-line distance only"] },
    { n: "3", t: "Many-term ratios", col: "#2563eb", tint: "#dbeafe", leaves: ["a : b : c : d", "Same factor for every term", "Simplest form: divide by HCF"] },
    { n: "4", t: "Dividing a whole", col: "#0f766e", tint: "#ccfbf1", leaves: ["Sum of the terms", "Part = x × term, over the sum", "Parts add back to x"] },
    { n: "5", t: "Pie charts", col: "#15803d", tint: "#dcfce7", leaves: ["Angle = ratio × 360°", "Percent × 3.6°", "Angles add to 360°"] },
    { n: "6", t: "Inverse proportion", col: "#7c3aed", tint: "#ede9fe", leaves: ["x y = k, a constant", "One up by n, other by 1 over n", "Speed and time"] },
    { n: "7", t: "Working together", col: "#c2410c", tint: "#ffedd5", leaves: ["Work rate = 1 over time", "Add the rates", "Pipes: subtract emptying"] },
    { n: "8", t: "Mixed problems", col: "#a21caf", tint: "#fae8ff", leaves: ["One quantity at a time", "Decide direct or inverse", "Multiply the factors"] },
  ];
  return mindMapScene("Proportional Reasoning-2: the whole chapter", ["RATIO, PIE", "AND INVERSE", "PROPORTION"], brs, [
    ["Check the link", "direct: both up; inverse: one up, one down", "decide before you calculate", "#2563eb"],
    ["Product or quotient", "direct keeps the quotient, inverse the product", "write the right equation", "#7c3aed"],
    ["Same units", "convert cm, m and km first", "then multiply or divide", "#c2410c"],
  ]);
}

export const PB_DIAGRAMS_2: Record<string, () => Scene> = {
  pb_pie2: pie2, pb_table: table, pb_graph: graph, pb_steps: steps, pb_together: together, pb_inv14: inv14, pb_sleep: sleep, pb_transport: transport,
  pb_diff: diff, pb_types1: types1, pb_types2: types2, pb_results: results, pb_mindmap: mindMap,
};
void [RED, TEAL, LGREY, dimH];
