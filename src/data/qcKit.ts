import { SceneBuilder, textWidth, type Pt } from "../components/sceneKit";

// Chart drawing tools for Class IX Maths "How Quantities Combine: Understanding Data":
// stacked bars, stacked and cluster columns, pies and legends.
// Gridlines are decor polylines, so the overlap checker only complains about text that touches axes or other text.

const FAINT = "#e2e8f0";
export const PAL = ["#2563eb", "#ea580c", "#16a34a", "#dc2626", "#7c3aed", "#0891b2", "#a16207", "#be185d"];
const gridLine = (sb: SceneBuilder, a: Pt, b: Pt) => sb.poly([a, b], { stroke: FAINT, sw: 1, close: false, decor: true });

/** a legend centred in the picture, wrapped into rows; returns the y position below it */
export function legend(sb: SceneBuilder, y: number, names: string[], colours: string[], size = 12): number {
  const widths = names.map((n) => 17 + textWidth(n, size, false) + 16);
  const rows: number[][] = [[]];
  let used = 0;
  widths.forEach((w, i) => {
    if (used + w > sb.w - 12 && rows[rows.length - 1].length) { rows.push([]); used = 0; }
    rows[rows.length - 1].push(i);
    used += w;
  });
  rows.forEach((row, r) => {
    let x = (sb.w - row.reduce((a, i) => a + widths[i], 0)) / 2 + 8;
    for (const i of row) {
      sb.rect(x, y + r * 19 - 10, 11, 11, { fill: colours[i] });
      sb.text(x + 16, y + r * 19, names[i], { size, anchor: "start", bold: false });
      x += widths[i];
    }
  });
  return y + rows.length * 19;
}

export interface HStack {
  top: number; left: number; width: number; max: number; tick: number;
  labels: string[]; rows: number[][]; colours: string[]; barH?: number; gap?: number;
  tickText?: (v: number) => string;
  value?: (v: number, row: number, part: number) => string; // text written inside a piece, if it fits
  end?: (row: number) => string;                              // text written after the whole bar
}
/** horizontal stacked bars; returns the height of the number axis */
export function hStack(sb: SceneBuilder, o: HStack): number {
  const barH = o.barH ?? 26, gap = o.gap ?? 12;
  const yA = o.top + o.labels.length * (barH + gap) + 4;
  const X = (v: number) => o.left + (v / o.max) * o.width;
  for (let v = o.tick; v <= o.max + 1e-9; v += o.tick) gridLine(sb, [X(v), o.top], [X(v), yA]);
  sb.line(o.left, o.top, o.left, yA, { sw: 1.4 });
  sb.line(o.left, yA, o.left + o.width, yA, { sw: 1.4 });
  for (let v = 0; v <= o.max + 1e-9; v += o.tick) sb.text(X(v), yA + 16, o.tickText ? o.tickText(v) : String(v), { size: 11.5, bold: false });
  o.labels.forEach((label, r) => {
    const y = o.top + r * (barH + gap) + gap;
    sb.text(o.left - 8, y + barH / 2 + 4, label, { size: 12, anchor: "end" });
    let sum = 0;
    o.rows[r].forEach((v, i) => {
      const x = X(sum), w = (v / o.max) * o.width;
      sum += v;
      if (w <= 0) return;
      sb.rect(x, y, w, barH, { fill: o.colours[i] });
      const t = o.value ? o.value(v, r, i) : "";
      if (t && textWidth(t, 11) + 6 <= w) sb.text(x + w / 2, y + barH / 2 + 4, t, { size: 11, fill: "#ffffff" });
    });
    const e = o.end?.(r);
    if (e) sb.text(X(sum) + 6, y + barH / 2 + 4, e, { size: 11.5, anchor: "start" });
  });
  return yA;
}

export interface VCols {
  left: number; top: number; width: number; height: number; max: number; tick: number;
  cats: string[]; rows: number[][]; colours: string[]; stacked: boolean; barW: number; // rows[category][series]
  tickText?: (v: number) => string;
  value?: (v: number, cat: number, part: number) => string;
  head?: (cat: number) => string; // text above a stacked column
}
/** upright columns, either side by side (cluster) or one on another (stacked); returns the height of the axis */
export function vCols(sb: SceneBuilder, o: VCols): number {
  const yA = o.top + o.height;
  const Y = (v: number) => yA - (v / o.max) * o.height;
  for (let v = 0; v <= o.max + 1e-9; v += o.tick) {
    if (v > 0) gridLine(sb, [o.left, Y(v)], [o.left + o.width, Y(v)]);
    sb.text(o.left - 6, Y(v) + 4, o.tickText ? o.tickText(v) : String(v), { size: 11, anchor: "end", bold: false });
  }
  sb.line(o.left, o.top - 4, o.left, yA, { sw: 1.4 });
  sb.line(o.left, yA, o.left + o.width, yA, { sw: 1.4 });
  const slot = o.width / o.cats.length;
  o.cats.forEach((cat, c) => {
    const cx = o.left + (c + 0.5) * slot;
    cat.split("\n").forEach((part, j) => sb.text(cx, yA + 16 + j * 14, part, { size: 11.5 }));
    let sum = 0;
    o.rows[c].forEach((v, i) => {
      const x = o.stacked ? cx - o.barW / 2 : cx - (o.rows[c].length * o.barW) / 2 + i * o.barW;
      const yTop = o.stacked ? Y(sum + v) : Y(v);
      const h = (v / o.max) * o.height;
      sum += v;
      if (h <= 0) return;
      sb.rect(x, yTop, o.stacked ? o.barW : o.barW - 1, h - (o.stacked ? 0 : 1), { fill: o.colours[i] });
      const t = o.value ? o.value(v, c, i) : "";
      if (t && h >= 15 && textWidth(t, 11) + 4 <= o.barW) sb.text(x + o.barW / 2, yTop + h / 2 + 4, t, { size: 11, fill: "#ffffff" });
    });
    const head = o.head?.(c);
    if (head) sb.text(cx, Y(sum) - 6, head, { size: 11.5 });
  });
  return yA;
}

/** a pie chart starting at the top and going clockwise; large slices carry their per cent */
export function pie(sb: SceneBuilder, cx: number, cy: number, r: number, values: number[], colours: string[], label?: (v: number, i: number) => string) {
  const total = values.reduce((a, b) => a + b, 0);
  let a0 = -Math.PI / 2;
  const labels: [number, number, string][] = [];
  values.forEach((v, i) => {
    if (v <= 0) return;
    const a1 = a0 + (v / total) * Math.PI * 2;
    const pts: Pt[] = [[cx, cy]];
    const steps = Math.max(2, Math.ceil((a1 - a0) / 0.08));
    for (let k = 0; k <= steps; k++) { const a = a0 + ((a1 - a0) * k) / steps; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    sb.poly(pts, { fill: colours[i], stroke: "#ffffff", sw: 1.4, decor: true });
    const mid = (a0 + a1) / 2;
    if (label && v / total >= 0.12) labels.push([cx + 0.66 * r * Math.cos(mid), cy + 0.66 * r * Math.sin(mid) + 4, label(v, i)]);
    a0 = a1;
  });
  for (const [x, y, t] of labels) sb.text(x, y, t, { size: 11, fill: "#ffffff" });
}
