import { SceneBuilder, type Pt } from "../components/sceneKit";

// Drawing helpers for the Class VIII Maths chapter "A Story of Numbers": the number symbols of old civilisations drawn with the scene kit.
// Every helper draws one symbol centred on (cx, cy) and about `s` units tall. All strokes are marked decor so they are not
// counted as lines lying on text; the pictures are checked by eye as well as by scripts/check-sn-diagrams.mts.

const INKC = "#1e293b";
const o = (col: string, sw: number) => ({ stroke: col, sw, decor: true });

// ───────────── Egyptian ─────────────
/** the eight Egyptian symbols, powers 0 to 7 of ten */
export const EGY_NAMES = ["stroke", "heel", "coil", "lotus", "finger", "tadpole", "kneeling man", "sun"];

export function egySymbol(sb: SceneBuilder, p: number, cx: number, cy: number, s: number, col = INKC) {
  const h = s / 2;
  if (p === 0) { // a vertical stroke
    sb.line(cx, cy - h, cx, cy + h, o(col, 3.2));
  } else if (p === 1) { // heel bone: an arch
    const pts: Pt[] = [[cx - h * 0.55, cy + h]];
    pts.push([cx - h * 0.55, cy - h * 0.1]);
    for (let i = 0; i <= 12; i++) { const a = Math.PI + (Math.PI * i) / 12; pts.push([cx + Math.cos(a) * h * 0.55, cy - h * 0.1 + Math.sin(a) * h * 0.75]); }
    pts.push([cx + h * 0.55, cy + h]);
    sb.poly(pts, { ...o(col, 3.2), close: false });
  } else if (p === 2) { // coiled rope: a spiral with a tail
    const pts: Pt[] = [];
    for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 4; const r = 1.5 + (i / 40) * h * 0.55; pts.push([cx - h * 0.1 + Math.cos(a) * r, cy - h * 0.25 + Math.sin(a) * r]); }
    sb.poly(pts, { ...o(col, 2.6), close: false });
    const last = pts[pts.length - 1];
    sb.poly([last, [last[0] + h * 0.08, cy + h * 0.45], [cx - h * 0.2, cy + h]], { ...o(col, 2.6), close: false });
  } else if (p === 3) { // lotus on a stalk: a bent stalk with a bud and a base
    sb.line(cx - h * 0.3, cy + h * 0.55, cx - h * 0.3, cy - h * 0.9, o(col, 2.8));
    sb.line(cx - h * 0.3, cy - h * 0.9, cx + h * 0.35, cy - h * 0.9, o(col, 2.8));
    sb.circle(cx + h * 0.45, cy - h * 0.9, 3, { stroke: col, sw: 2.2 });
    sb.poly([[cx - h * 0.62, cy + h * 0.5], [cx + h * 0.02, cy + h * 0.5], [cx - h * 0.62, cy + h], [cx + h * 0.02, cy + h]], { ...o(col, 2.4), close: true });
  } else if (p === 4) { // finger: a slim bent, slanted shape
    const pts: Pt[] = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push([cx + h * 0.45 - t * h * 0.9 + Math.sin(t * Math.PI) * h * 0.12, cy - h + t * s]); }
    sb.poly(pts, { ...o(col, 5), close: false });
    sb.poly(pts, { ...o("#ffffff", 1.6), close: false });
  } else if (p === 5) { // tadpole: a round head and a wavy tail
    sb.circle(cx + h * 0.05, cy - h * 0.5, h * 0.3, { stroke: col, sw: 2.6 });
    const pts: Pt[] = [[cx - h * 0.1, cy - h * 0.25]];
    for (let i = 1; i <= 14; i++) { const t = i / 14; pts.push([cx - h * 0.1 - t * h * 0.2 + Math.sin(t * Math.PI * 1.5) * h * 0.22, cy - h * 0.25 + t * h * 1.25]); }
    sb.poly(pts, { ...o(col, 2.6), close: false });
  } else if (p === 7) { // the sun: a circle with rays
    sb.circle(cx, cy, h * 0.3, { stroke: col, sw: 2.4 });
    for (let i = 0; i < 8; i++) { const a = (Math.PI / 4) * i; sb.line(cx + Math.cos(a) * h * 0.46, cy + Math.sin(a) * h * 0.46, cx + Math.cos(a) * h * 0.8, cy + Math.sin(a) * h * 0.8, o(col, 2.4)); }
  } else { // kneeling man with raised arms
    sb.circle(cx, cy - h * 0.62, h * 0.2, { stroke: col, sw: 2.4 });
    sb.line(cx, cy - h * 0.4, cx, cy + h * 0.25, o(col, 2.6));
    sb.poly([[cx - h * 0.55, cy - h * 0.95], [cx - h * 0.4, cy - h * 0.2], [cx, cy - h * 0.1], [cx + h * 0.4, cy - h * 0.2], [cx + h * 0.55, cy - h * 0.95]], { ...o(col, 2.4), close: false });
    sb.poly([[cx, cy + h * 0.25], [cx + h * 0.5, cy + h * 0.45], [cx + h * 0.35, cy + h], [cx - h * 0.4, cy + h]], { ...o(col, 2.4), close: false });
  }
}

/** width of the area an Egyptian symbol needs in a row */
export const egyW = (s: number) => s * 0.62;

/** a whole Egyptian numeral from the counts of each power (index = power); symbols of each power are stacked in rows of `per`. Returns its width. */
export function egyNumber(sb: SceneBuilder, counts: number[], x: number, cy: number, s: number, per = 4, col = INKC): number {
  let cur = x;
  for (let p = counts.length - 1; p >= 0; p--) {
    const c = counts[p];
    if (!c) continue;
    const cols = Math.min(per, c), rows = Math.ceil(c / per);
    const cw = egyW(s) * (p === 0 ? 0.55 : 1), rh = s * 0.9;
    for (let i = 0; i < c; i++) {
      const r = Math.floor(i / per), k = i % per;
      egySymbol(sb, p, cur + k * cw + cw / 2, cy - ((rows - 1) * rh) / 2 + r * rh, s * 0.8, col);
    }
    cur += cols * cw + s * 0.22;
  }
  return cur - x - s * 0.22;
}

/** the counts of each power of 10 for a number */
export const egyCounts = (n: number): number[] => { const a: number[] = []; for (let p = 0; p <= 7; p++) { a.push(n % 10); n = Math.floor(n / 10); } return a; };

// ───────────── base-5 landmark shapes ─────────────
export function base5Shape(sb: SceneBuilder, k: number, cx: number, cy: number, r: number, col = INKC) {
  if (k === 0) sb.poly([[cx, cy - r], [cx + r * 0.95, cy + r * 0.75], [cx - r * 0.95, cy + r * 0.75]], o(col, 2));
  else if (k === 1) sb.rect(cx - r * 0.85, cy - r * 0.85, r * 1.7, r * 1.7, { stroke: col, sw: 2 });
  else if (k === 2) { const pts: Pt[] = []; for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i - Math.PI / 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } sb.poly(pts, o(col, 2)); }
  else if (k === 3) sb.circle(cx, cy, r * 0.95, { stroke: col, sw: 2 });
  else if (k === 4) { const pts: Pt[] = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([cx - r + t * 2 * r, cy + Math.sin(t * Math.PI * 2) * r * 0.32]); } sb.poly(pts, { ...o(col, 2.2), close: false }); }
  else { sb.line(cx, cy + r, cx, cy - r, o(col, 2.2)); sb.poly([[cx - r * 0.38, cy - r * 0.45], [cx, cy - r], [cx + r * 0.38, cy - r * 0.45]], { ...o(col, 2.2), close: false }); }
}

// ───────────── Mesopotamian wedges ─────────────
/** a vertical wedge (value 1): a triangular head with a tail */
export function wedge1(sb: SceneBuilder, cx: number, cy: number, s: number, col = INKC) {
  const h = s / 2, w = s * 0.2;
  sb.poly([[cx - w, cy - h], [cx + w, cy - h], [cx, cy - h + s * 0.32]], { fill: col, close: true, decor: true });
  sb.line(cx, cy - h + s * 0.2, cx, cy + h, o(col, 2.4));
}
/** a corner wedge (value 10): a left-pointing chevron */
export function wedge10(sb: SceneBuilder, cx: number, cy: number, s: number, col = INKC) {
  const h = s * 0.34, w = s * 0.34;
  sb.poly([[cx - w, cy], [cx + w * 0.9, cy - h], [cx + w * 0.9, cy - h * 0.55], [cx - w * 0.2, cy], [cx + w * 0.9, cy + h * 0.55], [cx + w * 0.9, cy + h]], { fill: col, close: true, decor: true });
}
/** a group of n wedges of value 1 in rows of 3, centred on (cx, cy); returns the width */
export function wedgeOnes(sb: SceneBuilder, n: number, cx: number, cy: number, s: number, col = INKC): number {
  const per = 3, cols = Math.min(per, n), rows = Math.ceil(n / per), cw = s * 0.62, rh = s * 1.05;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / per), k = i % per;
    const inRow = r === rows - 1 ? n - r * per : per;
    wedge1(sb, cx - ((inRow - 1) * cw) / 2 + k * cw, cy - ((rows - 1) * rh) / 2 + r * rh, s * 0.9, col);
  }
  return cols * cw;
}
/** a group of n corner wedges of value 10 (rows of 3) */
export function wedgeTens(sb: SceneBuilder, n: number, cx: number, cy: number, s: number, col = INKC): number {
  const per = 3, cols = Math.min(per, n), rows = Math.ceil(n / per), cw = s * 0.84, rh = s * 0.9;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / per), k = i % per;
    const inRow = r === rows - 1 ? n - r * per : per;
    wedge10(sb, cx - ((inRow - 1) * cw) / 2 + k * cw, cy - ((rows - 1) * rh) / 2 + r * rh, s * 1.1, col);
  }
  return cols * cw;
}
/** a Mesopotamian digit group 1 to 59: tens above, ones below */
export function mesoDigit(sb: SceneBuilder, v: number, cx: number, cy: number, s: number, col = INKC) {
  const t = Math.floor(v / 10), u = v % 10;
  const tw = t ? Math.min(3, t) * s * 0.84 : 0, th = t ? Math.ceil(t / 3) * s * 0.9 : 0;
  const uw = u ? Math.min(3, u) * s * 0.62 : 0, uh = u ? Math.ceil(u / 3) * s * 1.05 : 0;
  const total = th + uh + (t && u ? s * 0.12 : 0);
  let y = cy - total / 2;
  if (t) { wedgeTens(sb, t, cx, y + th / 2, s, col); y += th + s * 0.12; }
  if (u) wedgeOnes(sb, u, cx, y + uh / 2, s, col);
  return Math.max(tw, uw);
}

// ───────────── Mayan ─────────────
export function mayaDot(sb: SceneBuilder, cx: number, cy: number, r: number, col = INKC) { sb.circle(cx, cy, r, { fill: col }); }
export function mayaBar(sb: SceneBuilder, cx: number, cy: number, w: number, h: number, col = INKC) { sb.rect(cx - w / 2, cy - h / 2, w, h, { rx: h / 2.4, fill: col }); }
export function mayaShell(sb: SceneBuilder, cx: number, cy: number, w: number, col = INKC) {
  const h = w * 0.62;
  sb.ellipse(cx, cy, w / 2, h / 2, { fill: "#ffffff", stroke: col, sw: 2 });
  sb.poly([[cx - w * 0.28, cy - h * 0.05], [cx - w * 0.1, cy + h * 0.14], [cx + w * 0.02, cy - h * 0.14], [cx + w * 0.28, cy + h * 0.1]], { ...o(col, 1.8), close: false });
  sb.line(cx - w * 0.28, cy - h * 0.2, cx + w * 0.28, cy - h * 0.2, o(col, 1.6));
}
/** a Mayan digit 0 to 19: bars below, dots above; returns the height used */
export function mayaDigit(sb: SceneBuilder, v: number, cx: number, cy: number, w: number, col = INKC): number {
  if (v === 0) { mayaShell(sb, cx, cy, w, col); return w * 0.62; }
  const bars = Math.floor(v / 5), dots = v % 5;
  const dr = w * 0.085, dgap = w * 0.24, bh = w * 0.15, bgap = w * 0.19;
  const dotH = dots ? dr * 2 : 0, barH = bars ? bars * bh + (bars - 1) * (bgap - bh) : 0;
  const total = dotH + barH + (dots && bars ? w * 0.1 : 0);
  let y = cy - total / 2;
  if (dots) {
    for (let i = 0; i < dots; i++) mayaDot(sb, cx - ((dots - 1) * dgap) / 2 + i * dgap, y + dr, dr, col);
    y += dotH + (bars ? w * 0.1 : 0);
  }
  for (let i = 0; i < bars; i++) mayaBar(sb, cx, y + bh / 2 + i * bgap, w * 0.74, bh, col);
  return total;
}

// ───────────── Chinese rods ─────────────
/** a rod numeral 1 to 9 in a box about s tall; `vertical` = true draws the zong form, false the heng form */
export function rodDigit(sb: SceneBuilder, v: number, cx: number, cy: number, s: number, vertical: boolean, col = INKC) {
  if (v === 0) return;
  const five = v >= 5, n = five ? (v === 5 ? 0 : v - 5) : v;
  const gap = s * 0.2;
  const w = s * 0.62, h = s * 0.9;
  if (vertical) {
    if (v <= 5) { for (let i = 0; i < v; i++) sb.line(cx - ((v - 1) * gap) / 2 + i * gap, cy - h / 2, cx - ((v - 1) * gap) / 2 + i * gap, cy + h / 2, o(col, 2.6)); return; }
    sb.line(cx - w / 2, cy - h / 2, cx + w / 2, cy - h / 2, o(col, 2.6));
    for (let i = 0; i < n; i++) sb.line(cx - ((n - 1) * gap) / 2 + i * gap, cy - h / 2 + s * 0.12, cx - ((n - 1) * gap) / 2 + i * gap, cy + h / 2, o(col, 2.6));
  } else {
    if (v <= 5) { for (let i = 0; i < v; i++) sb.line(cx - w / 2, cy - ((v - 1) * gap) / 2 + i * gap, cx + w / 2, cy - ((v - 1) * gap) / 2 + i * gap, o(col, 2.6)); return; }
    sb.line(cx, cy - h / 2, cx, cy - h / 2 + s * 0.3, o(col, 2.6));
    for (let i = 0; i < n; i++) sb.line(cx - w / 2, cy - h / 2 + s * 0.3 + i * gap, cx + w / 2, cy - h / 2 + s * 0.3 + i * gap, o(col, 2.6));
  }
}
