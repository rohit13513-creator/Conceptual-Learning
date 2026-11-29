import type { SceneBuilder, Pt } from "../components/sceneKit";
import { INK, GREY, GREEN } from "./harmKit";

// Drawing tools for Class VIII Maths "Tales by Dots and Lines": dot plots (with mean lines and distances) and line graphs.
// Gridlines and tick marks are "decor", so the overlap checker only complains about text that touches axes, data lines or other text.

const FAINT = "#e2e8f0";
export const tidy = (v: number) => String(Math.round(v * 100) / 100).replace("-", "−");

export interface DotPlot {
  x: number; y: number; w: number; min: number; max: number; values: number[];
  extra?: number[];          // new values, drawn in green on top
  label?: number; minor?: number; r?: number; colour?: string;
  line?: number; dashed?: boolean; note?: string; rows?: number; marker?: "dot" | "cross"; size?: number;
}
/** draws a dot plot with its axis at height y and returns the screen position of a value */
export function dotPlot(sb: SceneBuilder, o: DotPlot) {
  const r = o.r ?? 6, X = (v: number) => o.x + ((v - o.min) / (o.max - o.min)) * o.w;
  const all = [...o.values, ...(o.extra ?? [])];
  const count = (v: number) => all.filter((u) => Math.abs(u - v) < 1e-9).length;
  const rows = o.rows ?? Math.max(2, ...all.map(count));
  const H = rows * (2 * r + 2) + 6;
  const label = o.label ?? 1, minor = o.minor ?? label;
  for (let k = 0; o.min + k * minor <= o.max + 1e-9; k++) sb.line(X(o.min + k * minor), o.y, X(o.min + k * minor), o.y - H, { stroke: FAINT, sw: 1, decor: true });
  sb.line(o.x - 6, o.y, o.x + o.w + 6, o.y, { sw: 1.6 });
  for (let k = 0; o.min + k * label <= o.max + 1e-9; k++) {
    const v = o.min + k * label;
    sb.line(X(v), o.y, X(v), o.y + 4, { sw: 1.2, decor: true });
    sb.text(X(v), o.y + 18, tidy(v), { size: o.size ?? 12, bold: false });
  }
  const seen = new Map<number, number>();
  all.forEach((v, i) => {
    const k = Math.round(v * 1000), n = seen.get(k) ?? 0, cx = X(v), cy = o.y - r - 3 - n * (2 * r + 2), col = i >= o.values.length ? GREEN : o.colour ?? "#2563eb";
    seen.set(k, n + 1);
    if (o.marker === "cross") { sb.line(cx - r + 1, cy - r + 1, cx + r - 1, cy + r - 1, { stroke: col, sw: 2.2, decor: true }); sb.line(cx - r + 1, cy + r - 1, cx + r - 1, cy - r + 1, { stroke: col, sw: 2.2, decor: true }); }
    else sb.circle(cx, cy, r, { fill: col });
  });
  if (o.line !== undefined) sb.line(X(o.line), o.y + 3, X(o.line), o.y - H - 4, { sw: 2.4, dash: o.dashed ? "5 4" : undefined });
  if (o.note) sb.text(o.x + o.w + 14, o.y - H / 2 + 5, o.note, { size: 13, anchor: "start" });
  return { X, H };
}
/** the distances of the values from the point c, as arrows stacked above a dot plot (smallest rows lowest) */
export function distances(sb: SceneBuilder, X: (v: number) => number, top: number, c: number, values: number[]) {
  const left = values.filter((v) => v < c).sort((a, b) => b - a), right = values.filter((v) => v > c).sort((a, b) => a - b);
  const n = Math.max(left.length, right.length);
  const arrow = (v: number, y: number) => {
    const a = X(Math.min(v, c)), b = X(Math.max(v, c));
    sb.line(a, y, b, y, { stroke: GREY, sw: 1.3 });
    for (const [tip, dir] of [[a, 1], [b, -1]] as [number, number][]) sb.poly([[tip, y], [tip + 7 * dir, y - 3.5], [tip + 7 * dir, y + 3.5]], { fill: GREY, decor: true });
    // a label that does not fit between the dot and the mean line is written beyond the dot
    const label = tidy(Math.abs(v - c));
    if (b - a < label.length * 8 + 10) sb.text(v < c ? a - 5 : b + 5, y + 4, label, { size: 12, anchor: v < c ? "end" : "start" });
    else sb.text((a + b) / 2, y - 6, label, { size: 12 });
  };
  left.forEach((v, i) => arrow(v, top - i * 22));
  right.forEach((v, i) => arrow(v, top - i * 22));
  if (n) sb.line(X(c), top + 8, X(c), top - (n - 1) * 22 - 16, { sw: 2.4 });
}

// ── line graphs ──
export type Mark = "circle" | "square" | "triangle" | "diamond" | "none";
export interface Series { name: string; values: (number | null)[]; colour: string; mark?: Mark }
export function marker(sb: SceneBuilder, p: Pt, m: Mark, colour: string, r = 4) {
  const [x, y] = p;
  if (m === "circle") sb.circle(x, y, r, { fill: colour });
  else if (m === "square") sb.rect(x - r + 0.5, y - r + 0.5, 2 * r - 1, 2 * r - 1, { fill: colour });
  else if (m === "triangle") sb.poly([[x, y - r - 1], [x + r + 0.5, y + r - 0.5], [x - r - 0.5, y + r - 0.5]], { fill: colour });
  else if (m === "diamond") sb.poly([[x, y - r - 1], [x + r + 1, y], [x, y + r + 1], [x - r - 1, y]], { fill: colour });
}
/** a legend centred at cx */
export function legend(sb: SceneBuilder, cx: number, y: number, items: { name: string; colour: string; mark?: Mark }[], size = 12.5) {
  const widths = items.map((s) => 24 + s.name.length * size * 0.6 + 16);
  let x = cx - widths.reduce((a, b) => a + b, 0) / 2;
  items.forEach((s, i) => { marker(sb, [x + 6, y - 4], s.mark && s.mark !== "none" ? s.mark : "square", s.colour, 5); sb.text(x + 18, y, s.name, { size, anchor: "start", bold: false }); x += widths[i]; });
}
export interface Graph {
  x: number; y: number; w: number; h: number; cats: string[]; series: Series[]; yMin: number; yMax: number; yStep: number;
  every?: number; yText?: (v: number) => string; unit?: string; grid?: boolean; size?: number; smooth?: boolean; first?: number;
}
/** a line graph whose plotting area has its top left corner at (x, y) */
export function graph(sb: SceneBuilder, g: Graph) {
  const X = (i: number) => g.x + ((i + 0.5) * g.w) / g.cats.length;
  const Y = (v: number) => g.y + g.h - ((v - g.yMin) / (g.yMax - g.yMin)) * g.h;
  const size = g.size ?? 12;
  for (let k = 0; g.yMin + k * g.yStep <= g.yMax + 1e-9; k++) {
    const v = g.yMin + k * g.yStep;
    sb.line(g.x, Y(v), g.x + g.w, Y(v), { stroke: FAINT, sw: 1, decor: true });
    sb.text(g.x - 8, Y(v) + 4, g.yText ? g.yText(v) : tidy(v), { size, anchor: "end", bold: false });
  }
  sb.line(g.x, g.y - 4, g.x, g.y + g.h, { sw: 1.6 });
  sb.line(g.x, g.y + g.h, g.x + g.w, g.y + g.h, { sw: 1.6 });
  g.cats.forEach((c, i) => {
    sb.line(X(i), g.y + g.h, X(i), g.y + g.h + 4, { sw: 1.1, decor: true });
    if ((i - (g.first ?? 0)) % (g.every ?? 1) === 0 && c) sb.text(X(i), g.y + g.h + 18, c, { size, bold: false });
  });
  if (g.unit) sb.text(g.x - 8, g.y - 14, g.unit, { size, anchor: "middle", fill: GREY });
  for (const s of g.series) {
    let part: Pt[] = [];
    const flush = () => { if (part.length > 1) sb.poly(part, { stroke: s.colour, sw: 2.4, close: false }); part = []; };
    s.values.forEach((v, i) => { if (v === null) flush(); else part.push([X(i), Y(v)]); });
    flush();
    s.values.forEach((v, i) => { if (v !== null) marker(sb, [X(i), Y(v)], s.mark ?? "circle", s.colour); });
  }
  return { X, Y };
}
export const COL = { blue: "#2563eb", red: "#dc2626", green: "#16a34a", orange: "#ea580c", purple: "#7c3aed", teal: "#0891b2", pink: "#be185d", grey: "#64748b", amber: "#d97706", ink: INK };
