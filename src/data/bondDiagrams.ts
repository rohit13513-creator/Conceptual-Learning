import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { lewis, LEWIS, type LAtom } from "../components/chemLewis";
import { box, INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, LGREY, TEAL, LTEAL } from "./harmKit";

// Pictures for Class IX Chemistry "Atomic Foundations of Matter" (NCERT Exploration, Chapter 9): the balance
// activities, electrons shared between shells, electron dot structures, ion formation, the sodium chloride
// crystal, the criss-cross method, the conductivity set-up and the mind map.

const NAVY = "#1e3a5f", CROSS = "#c0392b", NA = "#7c3aed", CL = "#15803d";

const dot = (sb: SceneBuilder, x: number, y: number, r = 4.2, col = NAVY) => sb.circle(x, y, r, { fill: col });
const cross = (sb: SceneBuilder, x: number, y: number, s = 4, col = CROSS) => {
  sb.line(x - s, y - s, x + s, y + s, { stroke: col, sw: 2.2, decor: true });
  sb.line(x - s, y + s, x + s, y - s, { stroke: col, sw: 2.2, decor: true });
};
const mark = (sb: SceneBuilder, x: number, y: number, kind: "o" | "x") => (kind === "o" ? dot(sb, x, y) : cross(sb, x, y));

// ── balance activities ──
function balance(sb: SceneBuilder, x: number, y: number, w: number, reading: string) {
  sb.rect(x, y, w, 6, { fill: "#94a3b8" });
  sb.rect(x - 6, y + 6, w + 12, 36, { rx: 6, fill: "#cbd5e1", stroke: "#475569", sw: 1.6 });
  sb.rect(x + w / 2 - 62, y + 12, 124, 24, { rx: 3, fill: "#1e293b" });
  sb.text(x + w / 2, y + 29, reading, { size: 12.5, fill: "#4ade80" });
}
/** a conical flask standing on y; level = height of the liquid */
function flask(sb: SceneBuilder, cx: number, y: number, o: { liquid?: string; level?: number; precipitate?: boolean } = {}) {
  const level = o.level ?? 34;
  if (o.liquid) {
    const half = (h: number) => 46 - (h / 78) * 33;
    sb.poly([[cx - 44, y - 2], [cx + 44, y - 2], [cx + half(level), y - level], [cx - half(level), y - level]], { fill: o.liquid, close: true, decor: true });
  }
  if (o.precipitate) for (let i = 0; i < 18; i++) sb.circle(cx - 32 + (i % 6) * 13, y - 7 - Math.floor(i / 6) * 7, 2.6, { fill: "#ffffff", stroke: GREY, sw: 0.8 });
  sb.poly([[cx - 13, y - 118], [cx - 13, y - 78], [cx - 46, y], [cx + 46, y], [cx + 13, y - 78], [cx + 13, y - 118]], { stroke: INK, sw: 2.2, close: false });
}

function salt(): Scene {
  const sb = new SceneBuilder(500, 220, "A solution forms: the reading does not change");
  const beaker = (cx: number, dissolved: boolean) => {
    sb.rect(cx - 45, 62, 90, 78, { fill: dissolved ? "#dbeafe" : "#e0f2fe" });
    if (!dissolved) sb.poly([[cx - 24, 138], [cx - 8, 124], [cx + 6, 130], [cx + 24, 138]], { fill: "#ffffff", stroke: GREY, sw: 1.2 });
    sb.poly([[cx - 46, 40], [cx - 46, 140], [cx + 46, 140], [cx + 46, 40]], { stroke: INK, sw: 2.2, close: false });
  };
  beaker(125, false); beaker(375, true);
  balance(sb, 55, 140, 140, "same reading"); balance(sb, 305, 140, 140, "same reading");
  sb.arrow(205, 95, 295, 95, { stroke: ORANGE });
  sb.text(250, 82, "swirl", { size: 13, fill: ORANGE });
  sb.text(125, 205, "Water and undissolved salt", { size: 13 });
  sb.text(375, 205, "Salt solution", { size: 13 });
  return sb.build();
}

function flasks(): Scene {
  const sb = new SceneBuilder(520, 300, "Open flask: the gas escapes. Closed flask with a balloon: the mass stays the same");
  // open
  [-14, 0, 14].forEach((d) => sb.arrow(125 + d * 0.5, 82, 125 + d * 1.5, 38, { stroke: GREY, sw: 1.8 }));
  sb.text(125, 24, "CO_{2} escapes", { size: 14, fill: GREY });
  flask(sb, 125, 215, { liquid: "#fde68a" });
  sb.ellipse(218, 189, 32, 25, { fill: "#fecaca", stroke: CROSS, sw: 1.6 });
  sb.text(218, 186, "empty", { size: 11 }); sb.text(218, 199, "balloon", { size: 11 });
  balance(sb, 55, 215, 190, "mass drops");
  sb.text(150, 280, "Set-up 1: open flask", { size: 13.5 });
  // closed
  sb.circle(395, 58, 42, { fill: "#fecaca", stroke: CROSS, sw: 1.8 });
  sb.text(395, 54, "CO_{2}", { size: 13 }); sb.text(395, 72, "trapped", { size: 12 });
  flask(sb, 395, 215, { liquid: "#fde68a" });
  balance(sb, 325, 215, 140, "no change");
  sb.text(395, 280, "Set-up 2: balloon on the mouth", { size: 13.5 });
  return sb.build();
}

function twoFlasks(): Scene {
  const sb = new SceneBuilder(560, 230, "Sodium sulfate and barium chloride: the same reading before and after mixing");
  flask(sb, 70, 150, { liquid: "#e0f2fe" }); flask(sb, 190, 150, { liquid: "#e0f2fe" });
  sb.text(70, 22, "A", { size: 14 }); sb.text(190, 22, "B", { size: 14 });
  balance(sb, 20, 150, 220, "same reading");
  sb.arrow(250, 90, 310, 90, { stroke: ORANGE }); sb.text(280, 76, "mix", { size: 13, fill: ORANGE });
  flask(sb, 370, 150, { liquid: "#e0f2fe", level: 50, precipitate: true }); flask(sb, 490, 150);
  sb.text(370, 22, "A", { size: 14 }); sb.text(490, 22, "B", { size: 14 });
  balance(sb, 320, 150, 220, "same reading");
  sb.text(130, 215, "Before: two clear solutions", { size: 13 });
  sb.text(430, 215, "After: white precipitate in A", { size: 13 });
  return sb.build();
}

// ── electrons shared between the outer shells ──
interface SAtom { el: string; x: number; y: number; m: "o" | "x"; lone?: number[] }
const R = 52, D = 76;
function shells(atoms: SAtom[], bonds: [number, number, number][], caption: string, minW = 260): Scene {
  const xs = atoms.map((a) => a.x * D), ys = atoms.map((a) => a.y * D);
  const pad = R + 12;
  const minX = Math.min(...xs) - pad, maxX = Math.max(...xs) + pad, minY = Math.min(...ys) - pad, maxY = Math.max(...ys) + pad;
  const w = Math.max(maxX - minX, minW), h = maxY - minY;
  const ox = (w - (maxX - minX)) / 2 - minX, oy = -minY;
  const sb = new SceneBuilder(w, h, caption);
  const P: Pt[] = atoms.map((a) => [a.x * D + ox, a.y * D + oy]);
  atoms.forEach((a, i) => sb.circle(P[i][0], P[i][1], R, { stroke: INK, sw: 1.8 }));
  atoms.forEach((a, i) => sb.text(P[i][0], P[i][1] + 6, a.el, { size: 18, fill: a.m === "o" ? NAVY : CROSS }));
  bonds.forEach(([ia, ib, order]) => {
    const [x1, y1] = P[ia], [x2, y2] = P[ib];
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const offs = order === 1 ? [0] : order === 2 ? [-8, 8] : [-15, 0, 15];
    offs.forEach((o) => {
      mark(sb, mx + nx * o - ux * 6, my + ny * o - uy * 6, atoms[ia].m);
      mark(sb, mx + nx * o + ux * 6, my + ny * o + uy * 6, atoms[ib].m);
    });
  });
  atoms.forEach((a, i) => (a.lone ?? []).forEach((deg) => {
    const t = (deg * Math.PI) / 180, vx = Math.cos(t), vy = -Math.sin(t);
    const cx = P[i][0] + vx * R, cy = P[i][1] + vy * R;
    mark(sb, cx - vy * 6.5, cy + vx * 6.5, a.m);
    mark(sb, cx + vy * 6.5, cy - vx * 6.5, a.m);
  }));
  return sb.build();
}
const d = (el: string, x: number, y: number, lone: number[] = []): SAtom => ({ el, x, y, m: "o", lone });
const c = (el: string, x: number, y: number, lone: number[] = []): SAtom => ({ el, x, y, m: "x", lone });
const pairMol = (el: string, order: number, lone: number[], loneB: number[], caption: string) => () => shells([d(el, 0, 0, lone), c(el, 1, 0, loneB)], [[0, 1, order]], caption);

const h2 = pairMol("H", 1, [], [], "H₂: H—H (single bond)");
const cl2 = pairMol("Cl", 1, [90, 180, 270], [90, 0, 270], "Cl₂: Cl—Cl (single bond)");
const f2 = pairMol("F", 1, [90, 180, 270], [90, 0, 270], "F₂: F—F (single bond)");
const o2 = pairMol("O", 2, [90, 270], [90, 270], "O₂: O=O (double bond)");
const n2 = pairMol("N", 3, [90], [90], "N₂: N≡N (triple bond)");
const hcl = () => shells([c("H", 0, 0), d("Cl", 1, 0, [90, 0, 270])], [[0, 1, 1]], "HCl: H—Cl");
const bent = (el: string, caption: string) => () => shells([d(el, 0, 0, [55, 125]), c("H", -0.85, 0.65), c("H", 0.85, 0.65)], [[0, 1, 1], [0, 2, 1]], caption);
const h2o = bent("O", "H₂O: two O—H single bonds");
const h2s = bent("S", "H₂S: two S—H single bonds");
const nh3 = () => shells([d("N", 0, 0, [90]), c("H", -1, 0), c("H", 1, 0), c("H", 0, 1)], [[0, 1, 1], [0, 2, 1], [0, 3, 1]], "NH₃: three N—H single bonds");
const co2 = () => shells([d("C", 0, 0), c("O", -1, 0, [90, 270]), c("O", 1, 0, [90, 270])], [[0, 1, 2], [0, 2, 2]], "CO₂: O=C=O");

// ── Lewis symbols of the first 18 elements ──
function lewis18(): Scene {
  const sb = new SceneBuilder(560, 218, "Lewis symbols of the first 18 elements");
  const cell = (col: number, row: number, z: number, el: string, v: number) => {
    const x = 8 + col * 68, y = 8 + row * 70;
    sb.rect(x, y, 62, 64, { rx: 6, fill: LBLUE, stroke: NAVY, sw: 1.4 });
    sb.text(x + 6, y + 13, String(z), { size: 9.5, fill: GREY, anchor: "start" });
    const cx = x + 31, cy = y + 36;
    sb.text(cx, cy + 6, el, { size: 16 });
    // one electron on each of the four sides first (top, right, bottom, left), then pair them
    const count = [0, 0, 0, 0];
    if (el === "He") count[0] = 2; else for (let i = 0; i < v; i++) count[i % 4]++;
    const at: [number, number][] = [[0, -18], [20, 0], [0, 18], [-20, 0]];
    count.forEach((n, side) => {
      const [dx, dy] = at[side], across = side % 2 === 0;
      const offs = n === 2 ? [-4.2, 4.2] : n === 1 ? [0] : [];
      offs.forEach((o) => dot(sb, cx + dx + (across ? o : 0), cy + dy + (across ? 0 : o), 2.8));
    });
  };
  cell(0, 0, 1, "H", 1); cell(7, 0, 2, "He", 2);
  ["Li", "Be", "B", "C", "N", "O", "F", "Ne"].forEach((e, i) => cell(i, 1, 3 + i, e, i + 1));
  ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"].forEach((e, i) => cell(i, 2, 11 + i, e, i + 1));
  return sb.build();
}

// ── electron dot structures of molecules ──
const o_ = (el: string, x: number, y: number, lone = ""): LAtom => ({ el, x, y, m: "o", lone });
const x_ = (el: string, x: number, y: number, lone = ""): LAtom => ({ el, x, y, m: "x", lone });
const ccl4 = () => lewis([x_("C", 0, 0), o_("Cl", 0, -1, "ulr"), o_("Cl", 0, 1, "dlr"), o_("Cl", -1, 0, "uld"), o_("Cl", 1, 0, "urd")], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], "Carbon tetrachloride, CCl₄", 260);
const hf = () => lewis([x_("H", 0, 0), o_("F", 1, 0, "urd")], [[0, 1, 1]], "Hydrogen fluoride, HF", 220);
const ph3 = () => lewis([x_("P", 0, 0, "u"), o_("H", -1, 0), o_("H", 1, 0), o_("H", 0, 1)], [[0, 1, 1], [0, 2, 1], [0, 3, 1]], "Phosphine, PH₃", 240);
const of2 = () => lewis([x_("O", 0, 0, "ud"), o_("F", -1, 0, "uld"), o_("F", 1, 0, "urd")], [[0, 1, 1], [0, 2, 1]], "Oxygen difluoride, OF₂", 260);
const h2o2 = () => lewis([x_("O", 0, 0, "ud"), x_("O", 1, 0, "ud"), o_("H", -1, 0), o_("H", 2, 0)], [[0, 1, 1, "oo"], [0, 2, 1], [1, 3, 1]], "Hydrogen peroxide, H₂O₂", 280);
const hcn = () => lewis([x_("C", 0, 0), o_("N", 1, 0, "r"), o_("H", -1, 0)], [[0, 1, 3], [0, 2, 1]], "Hydrogen cyanide, HCN", 240);

// ── ions ──
function rings(sb: SceneBuilder, cx: number, cy: number, label: string, counts: number[], o: { crossLast?: boolean; r0?: number; dr?: number } = {}) {
  const r0 = o.r0 ?? 24, dr = o.dr ?? 15;
  sb.circle(cx, cy, 13, { fill: "#475569" });
  sb.text(cx, cy + 4, label, { size: label.length > 2 ? 9.5 : 11, fill: "#ffffff" });
  counts.forEach((n, k) => {
    const r = r0 + k * dr;
    sb.circle(cx, cy, r, { stroke: "#64748b", sw: 1.3 });
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2 + k * 0.3;
      const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      if (o.crossLast && k === counts.length - 1 && i === 0) cross(sb, x, y, 3.8); else dot(sb, x, y, 3.4);
    }
  });
}
function brackets(sb: SceneBuilder, x0: number, y0: number, x1: number, y1: number, charge: string) {
  sb.poly([[x0 + 8, y0], [x0, y0], [x0, y1], [x0 + 8, y1]], { stroke: INK, sw: 2, close: false });
  sb.poly([[x1 - 8, y0], [x1, y0], [x1, y1], [x1 - 8, y1]], { stroke: INK, sw: 2, close: false });
  sb.text(x1 + 6, y0 + 8, charge, { size: 15, anchor: "start" });
}
function naIon(): Scene {
  const sb = new SceneBuilder(500, 180, "Sodium loses one electron and becomes Na⁺");
  rings(sb, 80, 80, "Na", [2, 8, 1]);
  sb.arrow(146, 80, 238, 80, { stroke: CROSS }); sb.text(192, 66, "loses 1 e^{−}", { size: 13, fill: CROSS });
  rings(sb, 320, 80, "Na", [2, 8]);
  brackets(sb, 264, 28, 376, 132, "+");
  sb.text(430, 86, "+  e^{−}", { size: 17 });
  sb.text(80, 164, "Sodium atom (2, 8, 1)", { size: 12.5 });
  sb.text(320, 164, "Sodium ion (2, 8)", { size: 12.5 });
  return sb.build();
}
function clIon(): Scene {
  const sb = new SceneBuilder(460, 180, "Chlorine gains one electron and becomes Cl⁻");
  rings(sb, 80, 80, "Cl", [2, 8, 7]);
  sb.arrow(146, 80, 262, 80, { stroke: GREEN }); sb.text(204, 66, "gains 1 e^{−}", { size: 13, fill: GREEN });
  rings(sb, 350, 80, "Cl", [2, 8, 8], { crossLast: true });
  brackets(sb, 282, 12, 418, 148, "−");
  sb.text(80, 172, "Chlorine atom (2, 8, 7)", { size: 12.5 });
  sb.text(350, 172, "Chloride ion (2, 8, 8)", { size: 12.5 });
  return sb.build();
}
function nacl(): Scene {
  const sb = new SceneBuilder(560, 170, "One electron moves from sodium to chlorine, and the two ions attract");
  sb.circle(60, 74, 34, { stroke: INK, sw: 1.8 }); sb.text(60, 80, "Na", { size: 17, fill: NAVY });
  sb.circle(190, 74, 34, { stroke: INK, sw: 1.8 }); sb.text(190, 80, "Cl", { size: 17, fill: CROSS });
  for (let i = 1; i < 8; i++) { const a = Math.PI + (i / 8) * Math.PI * 2; cross(sb, 190 + 34 * Math.cos(a), 74 + 34 * Math.sin(a), 3.6); }
  sb.curve([94, 62], [125, 14], [156, 62], { stroke: ORANGE, dash: "4 4" });
  sb.mover("M 94 74 Q 125 10 156 74", { r: 5, fill: NAVY, dur: 2.6 });
  sb.text(125, 20, "electron moves", { size: 12.5, fill: ORANGE });
  sb.arrow(236, 74, 280, 74, { stroke: GREY });
  box(sb, 290, 52, 62, 44, ["Na^{+}"], { fill: LPURPLE, stroke: NA, size: 17 });
  box(sb, 362, 52, 62, 44, ["Cl^{−}"], { fill: LGREEN, stroke: CL, size: 17 });
  sb.arrow(434, 74, 468, 74, { stroke: GREY });
  box(sb, 478, 52, 70, 44, ["NaCl"], { fill: LGREY, stroke: INK, size: 17 });
  sb.text(357, 128, "held by electrostatic attraction", { size: 12.5 });
  sb.text(357, 148, "(the ionic bond)", { size: 12.5 });
  return sb.build();
}
function lattice(): Scene {
  const sb = new SceneBuilder(380, 372, "Crystal lattice of sodium chloride");
  const P = (i: number, j: number, k: number): Pt => [70 + i * 88 + k * 36, 254 - j * 80 - k * 32];
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) {
    sb.line(...P(0, a, b), ...P(2, a, b), { stroke: "#94a3b8", sw: 1.4, decor: true });
    sb.line(...P(a, 0, b), ...P(a, 2, b), { stroke: "#94a3b8", sw: 1.4, decor: true });
    sb.line(...P(a, b, 0), ...P(a, b, 2), { stroke: "#94a3b8", sw: 1.4, decor: true });
  }
  for (let k = 2; k >= 0; k--) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
    const na = (i + j + k) % 2 === 1;
    sb.circle(...P(i, j, k), na ? 10 : 15, { fill: na ? NA : CL, stroke: INK, sw: 1 });
  }
  sb.circle(90, 328, 9, { fill: NA }); sb.text(106, 333, "Na^{+}", { size: 14, anchor: "start" });
  sb.circle(220, 328, 13, { fill: CL }); sb.text(242, 333, "Cl^{−}", { size: 14, anchor: "start" });
  sb.text(190, 362, "Each ion has six neighbours of the other kind", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── Lewis symbols for ionic compounds ──
type Marks = { u?: string; r?: string; d?: string; l?: string };
function symbol(sb: SceneBuilder, x: number, y: number, el: string, m: Marks = {}) {
  sb.text(x, y + 7, el, { size: 20 });
  const at = { u: [0, -22], r: [24, 0], d: [0, 22], l: [-24, 0] } as const;
  (Object.keys(m) as (keyof Marks)[]).forEach((side) => {
    const [dx, dy] = at[side], across = side === "u" || side === "d";
    const s = m[side] ?? "";
    [...s].forEach((k, i) => {
      const o = s.length === 2 ? (i ? 5.5 : -5.5) : 0;
      if (k === "x") cross(sb, x + dx + (across ? o : 0), y + dy + (across ? 0 : o), 3.6);
      else dot(sb, x + dx + (across ? o : 0), y + dy + (across ? 0 : o), 3.2);
    });
  });
}
const CL7: Marks = { u: "oo", r: "oo", d: "oo", l: "o" };
const CL8: Marks = { u: "oo", r: "oo", d: "oo", l: "xo" };
const O6: Marks = { u: "oo", r: "oo", d: "o", l: "o" };
const O8: Marks = { u: "oo", r: "oo", d: "oo", l: "xx" };
function ionic(o: { metal: string; metalMarks: Marks; metals?: number; non: string; nonMarks: Marks; nonFull: Marks; nons?: number; q1: string; q2: string; caption: string }): Scene {
  const sb = new SceneBuilder(520, 108, o.caption);
  const y = 54;
  if (o.metals) sb.text(24, y + 7, String(o.metals), { size: 20 });
  symbol(sb, 62, y, o.metal, o.metalMarks);
  sb.text(112, y + 7, "+", { size: 20 });
  if (o.nons) sb.text(142, y + 7, String(o.nons), { size: 20 });
  symbol(sb, 184, y, o.non, o.nonMarks);
  sb.arrow(228, y, 268, y);
  if (o.metals) sb.text(284, y + 7, String(o.metals), { size: 20 });
  sb.text(330, y + 7, o.metal, { size: 20 });
  brackets(sb, 302, 16, 358, 92, o.q1);
  if (o.nons) sb.text(400, y + 7, String(o.nons), { size: 20 });
  symbol(sb, 450, y, o.non, o.nonFull);
  brackets(sb, 415, 16, 485, 92, o.q2);
  return sb.build();
}
const iNaCl = () => ionic({ metal: "Na", metalMarks: { u: "x" }, non: "Cl", nonMarks: CL7, nonFull: CL8, q1: "+", q2: "−", caption: "Sodium chloride, NaCl" });
const iMgO = () => ionic({ metal: "Mg", metalMarks: { u: "x", r: "x" }, non: "O", nonMarks: O6, nonFull: O8, q1: "2+", q2: "2−", caption: "Magnesium oxide, MgO" });
const iCaCl2 = () => ionic({ metal: "Ca", metalMarks: { u: "x", r: "x" }, non: "Cl", nonMarks: CL7, nonFull: CL8, nons: 2, q1: "2+", q2: "−", caption: "Calcium chloride, CaCl₂" });
const iNa2O = () => ionic({ metal: "Na", metalMarks: { u: "x" }, metals: 2, non: "O", nonMarks: O6, nonFull: O8, q1: "+", q2: "2−", caption: "Sodium oxide, Na₂O" });

// ── criss-cross method ──
function crissCross(): Scene {
  const sb = new SceneBuilder(560, 220, "Cross over the valencies to write the formula");
  const items: [string, string, string, string, string, string][] = [
    ["H", "Cl", "1", "1", "HCl", TEAL], ["H", "S", "1", "2", "H_{2}S", BLUE], ["C", "Cl", "4", "1", "CCl_{4}", PURPLE], ["Al", "O", "3", "2", "Al_{2}O_{3}", ORANGE],
  ];
  items.forEach(([a, b, va, vb, f, col], i) => {
    const cx = 72 + i * 138;
    sb.rect(cx - 62, 6, 124, 208, { rx: 10, stroke: col, sw: 1.8 });
    sb.text(cx - 30, 36, a, { size: 18 }); sb.text(cx + 30, 36, b, { size: 18 });
    sb.text(cx - 30, 70, va, { size: 17, fill: col }); sb.text(cx + 30, 70, vb, { size: 17, fill: col });
    sb.arrow(cx - 28, 82, cx + 28, 140, { stroke: col }); sb.arrow(cx + 28, 82, cx - 28, 140, { stroke: col });
    sb.text(cx - 30, 160, a, { size: 15, fill: GREY }); sb.text(cx + 30, 160, b, { size: 15, fill: GREY });
    sb.text(cx, 198, f, { size: 20, fill: col });
  });
  return sb.build();
}

// ── conductivity ──
function conduct(): Scene {
  const sb = new SceneBuilder(460, 260, "Testing whether a solution conducts electricity");
  sb.rect(162, 132, 136, 84, { fill: "#dbeafe" });
  sb.poly([[160, 100], [160, 218], [300, 218], [300, 100]], { stroke: INK, sw: 2.2, close: false });
  sb.rect(146, 90, 168, 10, { fill: "#d6a462" });
  sb.rect(196, 60, 10, 140, { fill: "#475569" }); sb.rect(256, 60, 10, 140, { fill: "#475569" });
  sb.rect(46, 106, 50, 62, { rx: 5, fill: "#facc15", stroke: INK, sw: 1.6 }); sb.text(71, 142, "9 V", { size: 14 });
  sb.circle(388, 62, 22, { fill: "#fef3c7", stroke: INK, sw: 1.8 });
  sb.poly([[71, 106], [71, 32], [201, 32], [201, 60]], { stroke: INK, sw: 1.6, close: false });
  sb.poly([[261, 60], [261, 32], [388, 32], [388, 40]], { stroke: INK, sw: 1.6, close: false });
  sb.poly([[388, 84], [388, 244], [71, 244], [71, 168]], { stroke: INK, sw: 1.6, close: false });
  sb.text(80, 188, "battery", { size: 12.5, anchor: "start" });
  sb.text(418, 67, "bulb", { size: 12.5, anchor: "start" });
  sb.text(344, 122, "cardboard", { size: 12.5 });
  sb.text(231, 20, "electrodes", { size: 12.5 });
  sb.text(231, 168, "sample", { size: 12.5 });
  return sb.build();
}

// ── which one is the chloride ion? ──
const CONFIGS: [string, number[]][] = [["(i)", [2, 7, 8]], ["(ii)", [2, 8, 8]], ["(iii)", [2, 8, 9]], ["(iv)", [2, 8, 7]]];
function chloride(showNumbers: boolean): Scene {
  const sb = new SceneBuilder(560, 160, "Which diagram shows a chloride ion?");
  CONFIGS.forEach(([n, cfg], i) => {
    const cx = 72 + i * 138;
    rings(sb, cx, 68, "17+", cfg, { r0: 22, dr: 14 });
    sb.text(cx, 150, showNumbers ? `${n}  ${cfg.join(", ")}` : n, { size: 13 });
  });
  return sb.build();
}

// ── mind map ──
function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n = 28): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, m = 1 - t;
    out.push([m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]);
  }
  return out;
}
const route = (sb: SceneBuilder, pts: Pt[], stroke: string, sw: number) => sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "), pts, { stroke, sw });

function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Atomic Foundations of Matter: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Elements, compounds", col: "#b91c1c", tint: "#fee2e2", leaves: ["Element: one kind of atom", "Compound: fixed mass ratio", "Compound: new properties"] },
    { n: "2", t: "Two laws", col: "#b45309", tint: "#fef3c7", leaves: ["Mass is conserved (Lavoisier)", "Constant proportions (Proust)", "Water: H : O = 1 : 8"] },
    { n: "3", t: "Dalton’s theory", col: "#2563eb", tint: "#dbeafe", leaves: ["Matter is made of atoms", "Atoms only rearrange", "Small whole number ratios"] },
    { n: "4", t: "Covalent bond", col: "#0f766e", tint: "#ccfbf1", leaves: ["Electrons are shared", "Single, double, triple", "H_{2}, O_{2}, N_{2}, H_{2}O, CH_{4}"] },
    { n: "5", t: "Ionic bond", col: "#15803d", tint: "#dcfce7", leaves: ["Electrons are transferred", "Cation (+) and anion (−)", "Ions form a crystal"] },
    { n: "6", t: "Names and formulae", col: "#7c3aed", tint: "#ede9fe", leaves: ["Covalent: mono, di, tri", "Ionic: cation, then anion", "Cross over the valencies"] },
    { n: "7", t: "Properties", col: "#c2410c", tint: "#ffedd5", leaves: ["Ionic: dissolves in water", "Conducts if ions can move", "Covalent: no ions"] },
    { n: "8", t: "Masses", col: "#a21caf", tint: "#fae8ff", leaves: ["Molecular mass: H_{2}O is 18 u", "Formula unit mass: NaCl", "Add all the atomic masses"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 12, "MATTER", { size: 26, fill: "#ffffff" }); sb.text(cx, cy + 22, "atoms joined", { size: 19, fill: "#fbbf24" });
  const slots = [110, 300, 490, 680];
  const pw = 232, ph = 44, lw = 272, lh = 32, gap = 9, off = 300;
  brs.forEach((b, i) => {
    const rt = i < 4;
    const my = rt ? slots[i] : slots[7 - i];
    const mx = rt ? cx + off : cx - off;
    const an = Math.atan2(my - cy, mx - cx);
    const sx = cx + Math.cos(an) * 104, sy = cy + Math.sin(an) * 104;
    const ex = rt ? mx - pw / 2 : mx + pw / 2, ey = my;
    const limb = bez([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey]);
    route(sb, limb, b.col, 9);
    route(sb, limb, "#ffffff", 2);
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
    ["Conservation of mass", "mass of reactants", "= mass of products", "#2563eb"],
    ["Writing a formula", "cross over the valencies,", "then simplify", "#b45309"],
    ["Formula mass", "each atomic mass × its number,", "all added together", "#7c3aed"],
  ];
  rules.forEach(([a, b2, c2, col], i) => {
    const x = 90 + i * 430;
    sb.rect(x, 820, 400, 100, { rx: 16, fill: "#ffffff", stroke: col, sw: 2.6 });
    sb.rect(x, 820, 400, 34, { rx: 16, fill: col });
    sb.text(x + 200, 843, a, { size: 14.5, fill: "#ffffff" });
    sb.text(x + 200, 878, b2, { size: 13.5, fill: INK }); sb.text(x + 200, 900, c2, { size: 13.5, fill: INK });
  });
  return sb.build();
}

export const BOND_DIAGRAMS: Record<string, () => Scene> = {
  mf_salt: salt,
  mf_flasks: flasks,
  mf_twoflasks: twoFlasks,
  mf_h2: h2,
  mf_cl2: cl2,
  mf_o2: o2,
  mf_hcl: hcl,
  mf_h2o: h2o,
  mf_n2: n2,
  mf_f2: f2,
  mf_co2: co2,
  mf_h2s: h2s,
  mf_nh3: nh3,
  mf_lewis18: lewis18,
  mf_l_ch4: LEWIS.CH4,
  mf_l_ccl4: ccl4,
  mf_l_hf: hf,
  mf_l_ph3: ph3,
  mf_l_of2: of2,
  mf_l_ch3cl: LEWIS.CH3Cl,
  mf_l_h2o2: h2o2,
  mf_l_c2h4: LEWIS.C2H4,
  mf_l_c2h2: LEWIS.C2H2,
  mf_l_hcn: hcn,
  mf_naion: naIon,
  mf_clion: clIon,
  mf_nacl: nacl,
  mf_lattice: lattice,
  mf_i_nacl: iNaCl,
  mf_i_mgo: iMgO,
  mf_i_cacl2: iCaCl2,
  mf_i_na2o: iNa2O,
  mf_criss: crissCross,
  mf_conduct: conduct,
  mf_chloride4: () => chloride(true),
  mf_q_chloride4: () => chloride(false), // the same four atoms without their numbers, for the textbook question
  mf_mindmap: mindMap,
};
