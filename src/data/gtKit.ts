import { SceneBuilder } from "../components/sceneKit";
import type { Pt } from "../components/sceneKit";
import { INK, GREY } from "./harmKit";

// Drawing tools for Class VIII Maths "Exploring Some Geometric Themes": solids made of unit cubes (isometric drawing and the
// front, top and side views), convex solids drawn with dashed hidden edges, and cube nets.

export type V3 = [number, number, number];
export const C30 = Math.sqrt(3) / 2;

// ── solids made of unit cubes ──
// x = length (drawn down to the right), y = depth (away from the viewer, drawn up to the right), z = height.

/** screen position of the point (x, y, z) in an isometric drawing with unit length s */
export const iso = (ox: number, oy: number, s: number) => (x: number, y: number, z: number): Pt => [ox + (x + y) * C30 * s, oy + (x - y) * 0.5 * s - z * s];

/** the box [left, top, right, bottom] covered by the drawing when the origin is at (0, 0) */
export function isoBounds(list: V3[], s: number): [number, number, number, number] {
  const P = iso(0, 0, s);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y, z] of list) for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) {
    const [px, py] = P(x + dx, y + dy, z + dz);
    x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py);
  }
  return [x0, y0, x1, y1];
}

export interface Faces { top: string; front: string; side: string }
export const WOOD: Faces = { top: "#e2e8f0", front: "#94a3b8", side: "#ffffff" };
export const GOLD: Faces = { top: "#e0a458", front: "#fde68a", side: "#c98a36" };
export const MINT: Faces = { top: "#bbf7d0", front: "#4ade80", side: "#86efac" };
export const SKY: Faces = { top: "#dbeafe", front: "#60a5fa", side: "#bfdbfe" };

/** draws the cubes with the centre of the drawing at (cx) and its top at (topY); only faces that can be seen are drawn */
export function cubes(sb: SceneBuilder, list: V3[], cx: number, topY: number, s: number, f: Faces = WOOD, paint?: (face: "top" | "front" | "side", c: V3) => string | undefined) {
  const [x0, y0, x1] = isoBounds(list, s);
  const ox = cx - (x0 + x1) / 2, oy = topY - y0;
  const P = iso(ox, oy, s);
  const has = new Set(list.map((c) => c.join()));
  const there = (x: number, y: number, z: number) => has.has([x, y, z].join());
  // farthest cube first: the viewer looks along (-1, +1, -1)
  for (const c of [...list].sort((a, b) => (a[0] - a[1] + a[2]) - (b[0] - b[1] + b[2]))) {
    const [x, y, z] = c;
    const face = (pts: Pt[], fill: string) => sb.poly(pts, { fill, stroke: INK, sw: 1.4 });
    if (!there(x, y - 1, z)) face([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], paint?.("front", c) ?? f.front);
    if (!there(x + 1, y, z)) face([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], paint?.("side", c) ?? f.side);
    if (!there(x, y, z + 1)) face([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], paint?.("top", c) ?? f.top);
  }
  return P;
}

// ── front, top and side views ──
export type ViewName = "front" | "top" | "side";
export interface View { w: number; h: number; cells: Map<string, number> }
/**
 * The view of a solid made of cubes: which unit squares are seen, and how deep each one lies.
 * front: seen along the depth axis (square (x, z)); top: seen from above (square (x, y), front row at the bottom);
 * side: seen from the right (square (y, z), the front of the solid on the left).
 */
export function view(list: V3[], name: ViewName): View {
  const cells = new Map<string, number>();
  let w = 0, h = 0;
  const minX = Math.min(...list.map((c) => c[0])), minY = Math.min(...list.map((c) => c[1])), minZ = Math.min(...list.map((c) => c[2]));
  for (const [x0, y0, z0] of list) {
    const x = x0 - minX, y = y0 - minY, z = z0 - minZ;
    const [i, j, d] = name === "front" ? [x, z, y] : name === "top" ? [x, y, -z] : [y, z, -x];
    const k = i + "," + j;
    if (!cells.has(k) || d < (cells.get(k) as number)) cells.set(k, d);
    w = Math.max(w, i + 1); h = Math.max(h, j + 1);
  }
  return { w, h, cells };
}
/** the unit edges of a view: the outline, and the lines where the depth changes. "h,i,j" is a level edge, "v,i,j" an upright one */
export function viewEdges(v: View): string[] {
  const out: string[] = [];
  const at = (i: number, j: number) => v.cells.get(i + "," + j);
  for (let i = 0; i <= v.w; i++) for (let j = 0; j < v.h; j++) if (at(i - 1, j) !== at(i, j)) out.push(`v,${i},${j}`);
  for (let i = 0; i < v.w; i++) for (let j = 0; j <= v.h; j++) if (at(i, j - 1) !== at(i, j)) out.push(`h,${i},${j}`);
  return out;
}
/** draws a view with its lower left corner at (x, y) and unit square c */
export function drawView(sb: SceneBuilder, v: View, x: number, y: number, c: number, fill = "#dbeafe", o: { dashed?: string[]; grid?: boolean } = {}) {
  for (const k of v.cells.keys()) {
    const [i, j] = k.split(",").map(Number);
    sb.rect(x + i * c, y - (j + 1) * c, c, c, { fill, stroke: o.grid ? INK : undefined, sw: 1.4 });
  }
  const seg = (e: string, dash?: string) => {
    const [kind, a, b] = e.split(",");
    const i = Number(a), j = Number(b);
    const pts: Pt[] = kind === "v" ? [[x + i * c, y - j * c], [x + i * c, y - (j + 1) * c]] : [[x + i * c, y - j * c], [x + (i + 1) * c, y - j * c]];
    sb.poly(pts, { stroke: INK, sw: dash ? 1.5 : 2, close: false, dash });
  };
  if (!o.grid) for (const e of viewEdges(v)) seg(e);
  for (const e of o.dashed ?? []) seg(e, "5 4");
}

// ── convex solids ──
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** the faces of a convex solid, found from its corners; each face lists its corners in order */
export function hullFaces(v: V3[]): { ids: number[]; normal: V3 }[] {
  const centre: V3 = [0, 1, 2].map((k) => v.reduce((s, p) => s + p[k], 0) / v.length) as V3;
  const seen = new Set<string>();
  const faces: { ids: number[]; normal: V3 }[] = [];
  for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) for (let k = j + 1; k < v.length; k++) {
    let n = cross(sub(v[j], v[i]), sub(v[k], v[i]));
    if (Math.hypot(...n) < 1e-9) continue;
    n = unit(n);
    if (dot(n, sub(v[i], centre)) < 0) n = [-n[0], -n[1], -n[2]];
    const side = v.map((p) => dot(n, sub(p, v[i])));
    if (side.some((d) => d > 1e-6)) continue;
    const ids = side.map((d, t) => (Math.abs(d) <= 1e-6 ? t : -1)).filter((t) => t >= 0);
    const key = ids.join();
    if (seen.has(key)) continue;
    seen.add(key);
    const mid: V3 = [0, 1, 2].map((a) => ids.reduce((s, t) => s + v[t][a], 0) / ids.length) as V3;
    const e1 = unit(sub(v[ids[0]], mid)), e2 = cross(n, e1);
    ids.sort((a, b) => Math.atan2(dot(sub(v[a], mid), e2), dot(sub(v[a], mid), e1)) - Math.atan2(dot(sub(v[b], mid), e2), dot(sub(v[b], mid), e1)));
    faces.push({ ids, normal: n });
  }
  return faces;
}
/**
 * Draws a convex solid seen from slightly above and from one side. Corners use x = right, y = away, z = up.
 * Edges that are hidden behind the solid are dashed.
 */
export function solid(sb: SceneBuilder, verts: V3[], cx: number, cy: number, scale: number, o: { turn?: number; tilt?: number; fills?: string[]; marks?: boolean } = {}) {
  const a = ((o.turn ?? 25) * Math.PI) / 180, t = ((o.tilt ?? 20) * Math.PI) / 180;
  const rot = (p: V3): V3 => {
    const x = p[0] * Math.cos(a) - p[1] * Math.sin(a), y = p[0] * Math.sin(a) + p[1] * Math.cos(a);
    return [x, y * Math.cos(t) - p[2] * Math.sin(t), y * Math.sin(t) + p[2] * Math.cos(t)];
  };
  const r = verts.map(rot);
  const mx = (Math.min(...r.map((p) => p[0])) + Math.max(...r.map((p) => p[0]))) / 2, mz = (Math.min(...r.map((p) => p[2])) + Math.max(...r.map((p) => p[2]))) / 2;
  const P: Pt[] = r.map((p) => [cx + (p[0] - mx) * scale, cy - (p[2] - mz) * scale]);
  const faces = hullFaces(r);
  const fills = o.fills ?? ["#bfdbfe", "#93c5fd", "#dbeafe", "#a5b4fc"];
  const front = faces.filter((f) => f.normal[1] < -1e-6);
  const edges = new Map<string, boolean>(); // edge -> can it be seen
  for (const f of faces) f.ids.forEach((p, i) => {
    const q = f.ids[(i + 1) % f.ids.length], k = Math.min(p, q) + "," + Math.max(p, q);
    edges.set(k, (edges.get(k) ?? false) || f.normal[1] < -1e-6);
  });
  front.forEach((f, i) => sb.poly(f.ids.map((id) => P[id]), { fill: fills[i % fills.length] }));
  for (const [k, seen] of edges) {
    const [p, q] = k.split(",").map(Number);
    sb.poly([P[p], P[q]], { stroke: seen ? INK : GREY, sw: seen ? 1.9 : 1.2, dash: seen ? undefined : "5 4", close: false });
  }
  return { P, faces, edges: edges.size, seen: front.length };
}
export const prismVerts = (n: number, r = 1, h = 2, lean = 0): V3[] => {
  const ring = (z: number, shift: number): V3[] => Array.from({ length: n }, (_, i) => { const th = (i / n) * Math.PI * 2 - Math.PI / 2; return [r * Math.cos(th) + shift, r * Math.sin(th), z]; });
  return [...ring(0, 0), ...ring(h, lean)];
};
export const pyramidVerts = (n: number, r = 1.2, h = 2): V3[] => [...prismVerts(n, r, 0).slice(0, n), [0, 0, h]];
export const boxVerts = (l: number, d: number, h: number): V3[] => [0, l].flatMap((x) => [0, d].flatMap((y) => [0, h].map((z): V3 => [x, y, z])));

// ── nets ──
export type Cell = [number, number];
/** folds a shape of 6 squares and says whether it closes into a cube (every square on a different face) */
export function isCubeNet(cells: Cell[]): boolean {
  if (cells.length !== 6) return false;
  const key = (c: Cell) => c.join();
  const all = new Set(cells.map(key));
  // each square carries the outward direction of its face (n), and the directions "right" (r) and "down" (d) on it
  type F = { n: V3; r: V3; d: V3 };
  const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]];
  const placed = new Map<string, F>([[key(cells[0]), { n: [0, 0, 1], r: [1, 0, 0], d: [0, -1, 0] }]]);
  const queue: Cell[] = [cells[0]];
  while (queue.length) {
    const c = queue.shift() as Cell, f = placed.get(key(c)) as F;
    const moves: [Cell, F][] = [
      [[c[0] + 1, c[1]], { n: f.r, r: neg(f.n), d: f.d }], [[c[0] - 1, c[1]], { n: neg(f.r), r: f.n, d: f.d }],
      [[c[0], c[1] + 1], { n: f.d, r: f.r, d: neg(f.n) }], [[c[0], c[1] - 1], { n: neg(f.d), r: f.r, d: f.n }],
    ];
    for (const [next, g] of moves) if (all.has(key(next)) && !placed.has(key(next))) { placed.set(key(next), g); queue.push(next); }
  }
  return placed.size === 6 && new Set([...placed.values()].map((f) => f.n.join())).size === 6;
}
/** draws a net of squares with its top left corner at (x, y) */
export function squares(sb: SceneBuilder, cells: Cell[], x: number, y: number, c: number, fill: string | ((i: number) => string) = "#bfdbfe") {
  const mx = Math.min(...cells.map((k) => k[0])), my = Math.min(...cells.map((k) => k[1]));
  cells.forEach(([i, j], n) => sb.rect(x + (i - mx) * c, y + (j - my) * c, c, c, { fill: typeof fill === "function" ? fill(n) : fill, stroke: INK, sw: 1.6 }));
}
