import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE } from "./harmKit";
import { mindMapScene } from "./paDiagrams2";

// Figures for Class X Maths "Circles" (NCERT Chapter 10). Every point of contact is worked out from the circle, so a
// tangent really touches, a right angle really is 90° and lengths that are equal in the theory are equal in the picture.
// Angles are in degrees, measured anticlockwise from the right-hand side.

const RAD = Math.PI / 180;
export const on = (o: Pt, r: number, deg: number): Pt => [o[0] + r * Math.cos(deg * RAD), o[1] - r * Math.sin(deg * RAD)];
const dirOf = (a: Pt, b: Pt) => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
/** the two points of contact of the tangents from p, the upper (or left-turning) one first */
const touch = (o: Pt, r: number, p: Pt): [Pt, Pt] => { const t = dirOf(o, p), a = Math.acos(r / dist(o, p)) / RAD; return [on(o, r, t + a), on(o, r, t - a)]; };
/** where the tangents at contact angles a and b meet */
const corner = (o: Pt, r: number, a: number, b: number): Pt => on(o, r / Math.cos(((b - a) / 2) * RAD), (a + b) / 2);

const ring = (sb: SceneBuilder, o: Pt, r: number, stroke = INK, sw = 2) => sb.circle(o[0], o[1], r, { stroke, sw });
const seg = (sb: SceneBuilder, a: Pt, b: Pt, stroke = INK, sw = 2, dash?: string) => sb.line(a[0], a[1], b[0], b[1], { stroke, sw, dash });
/** a dot with its name set `by` away in the direction `deg` */
const pt = (sb: SceneBuilder, p: Pt, name: string, deg: number, by = 15, color = INK) => {
  sb.circle(p[0], p[1], 3.2, { fill: color });
  if (name) sb.text(p[0] + by * Math.cos(deg * RAD), p[1] - by * Math.sin(deg * RAD) + 5, name, { size: 14, fill: color });
};
const word = (sb: SceneBuilder, x: number, y: number, t: string, fill = INK, size = 13) => sb.text(x, y, t, { size, fill });
/** the small square of a right angle at v, between the directions to a and b */
const right = (sb: SceneBuilder, v: Pt, a: Pt, b: Pt, k = 9) => {
  const u = (p: Pt): Pt => { const l = dist(v, p) || 1; return [(p[0] - v[0]) / l, (p[1] - v[1]) / l]; };
  const x = u(a), y = u(b);
  sb.poly([[v[0] + x[0] * k, v[1] + x[1] * k], [v[0] + (x[0] + y[0]) * k, v[1] + (x[1] + y[1]) * k], [v[0] + y[0] * k, v[1] + y[1] * k]], { stroke: INK, sw: 1.3, close: false, decor: true });
};
const arc = (sb: SceneBuilder, v: Pt, a: Pt, b: Pt, r = 18, color = ORANGE) => {
  const s = dirOf(v, a);
  let d = dirOf(v, b) - s;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  sb.poly(Array.from({ length: 15 }, (_x, i) => on(v, r, s + (d * i) / 14)), { stroke: color, sw: 1.7, close: false, decor: true });
};
/**
 * Contact angles of the circle for a polygon whose tangent lengths from the corners A, B, C (, D) are x, so that the
 * picture is drawn to scale. `first` is the angle of the point of contact on side AB.
 */
const contacts = (x: number[], first: number): number[] => {
  let lo = 0.01, hi = 1000;
  for (let i = 0; i < 80; i++) { const r = (lo + hi) / 2, total = x.reduce((s, v) => s + Math.atan(v / r), 0) / RAD; if (total > 180) lo = r; else hi = r; }
  const out = [first];
  for (let i = 1; i < x.length; i++) out.push(out[i - 1] + (2 * Math.atan(x[i] / lo)) / RAD);
  return out;
};
/** the point at distance s from p towards q */
const along = (p: Pt, q: Pt, s: number): Pt => { const l = dist(p, q) || 1; return [p[0] + ((q[0] - p[0]) * s) / l, p[1] + ((q[1] - p[1]) * s) / l]; };
const make = (w: number, h: number, title: string, f: (sb: SceneBuilder) => void): (() => Scene) => () => { const sb = new SceneBuilder(w, h, title); f(sb); return sb.build(); };

// ── notes ──
const three = make(640, 250, "A line and a circle: no common point, two common points, one common point", (sb) => {
  const panel = (x: number, y: number) => { const o: Pt = [x, 140]; ring(sb, o, 62); seg(sb, [x - 92, y], [x + 92, y], RED, 2.4); return o; };
  panel(110, 50); pt(sb, [34, 50], "", 0); word(sb, 26, 40, "P"); word(sb, 194, 40, "Q");
  const b = panel(320, 108), h = Math.sqrt(62 * 62 - 32 * 32);
  pt(sb, [b[0] - h, 108], "A", 135, 17); pt(sb, [b[0] + h, 108], "B", 45, 17);
  panel(530, 78); pt(sb, [530, 78], "A", 90, 16);
  word(sb, 110, 230, "non-intersecting line"); word(sb, 320, 230, "secant"); word(sb, 530, 230, "tangent");
});
const wire = make(420, 320, "A wire turning about the point P of a circle", (sb) => {
  const o: Pt = [210, 135], r = 100, p = on(o, r, 270);
  ring(sb, o, r);
  for (const [a, name] of [[55, "Q₁"], [32, "Q₂"], [132, "Q₃"]] as const) {
    const q = on(o, r, 2 * a - 90);
    seg(sb, along(p, q, -34), along(p, q, dist(p, q) + 30), GREY, 1.6);
    pt(sb, q, name, 2 * a - 90 + (a > 90 ? 14 : -14), 20);
  }
  seg(sb, [50, p[1]], [370, p[1]], RED, 2.6);
  pt(sb, p, "", 0); word(sb, p[0], p[1] + 44, "P");
  word(sb, 34, p[1] + 5, "A'"); word(sb, 386, p[1] + 5, "B'");
  word(sb, 210, 310, "Only one position meets the circle at P alone", PURPLE);
});
const parallel = make(440, 280, "Lines parallel to a secant PQ: two of them are tangents", (sb) => {
  const o: Pt = [220, 130], r = 92;
  ring(sb, o, r);
  seg(sb, [70, 104], [370, 104], BLUE, 2.6); word(sb, 56, 109, "P", BLUE); word(sb, 384, 109, "Q", BLUE);
  for (const y of [66, 140, 178]) seg(sb, [70, y], [370, y], GREY, 1.4);
  for (const y of [38, 222]) seg(sb, [70, y], [370, y], RED, 2.6);
  pt(sb, on(o, r, 90), "", 0); pt(sb, on(o, r, 270), "", 0);
  word(sb, 404, 43, "tangent", RED); word(sb, 404, 227, "tangent", RED);
  word(sb, 220, 265, "The tangents parallel to PQ are exactly two", PURPLE);
});
const th1 = make(420, 270, "The radius OP is perpendicular to the tangent XY", (sb) => {
  const o: Pt = [200, 110], r = 100, p = on(o, r, 270), q: Pt = [318, 210];
  ring(sb, o, r); seg(sb, [55, 210], [365, 210], RED, 2.6);
  seg(sb, o, p, BLUE, 2.4); seg(sb, o, q, GREY, 1.6, "6 5"); right(sb, p, o, [260, 210]);
  pt(sb, o, "O", 90); pt(sb, p, "", 0); word(sb, p[0], 232, "P"); pt(sb, q, "", 0); word(sb, q[0], 232, "Q");
  word(sb, 40, 215, "X"); word(sb, 380, 215, "Y");
});
const fromPoints = make(640, 250, "Tangents through a point inside, on and outside a circle", (sb) => {
  const a: Pt = [100, 110];
  ring(sb, a, 62); const p: Pt = [116, 100];
  for (const d of [20, 80, 140]) {
    const ux = Math.cos(d * RAD), uy = -Math.sin(d * RAD), dx = p[0] - a[0], dy = p[1] - a[1], k = dx * ux + dy * uy, root = Math.sqrt(k * k - (dx * dx + dy * dy - 62 * 62));
    seg(sb, [p[0] + ux * (-k - root - 14), p[1] + uy * (-k - root - 14)], [p[0] + ux * (-k + root + 14), p[1] + uy * (-k + root + 14)], GREY, 1.4);
  }
  sb.circle(p[0], p[1], 4, { fill: RED }); word(sb, 141, 110, "P", RED);
  const b: Pt = [300, 110]; ring(sb, b, 62); seg(sb, [222, 48], [378, 48], RED, 2.4); pt(sb, [300, 48], "P", 90, 14, RED);
  const c: Pt = [480, 110], e: Pt = [604, 110]; ring(sb, c, 62);
  const [t1, t2] = touch(c, 62, e);
  seg(sb, e, along(e, t1, dist(e, t1) + 26), RED, 2.4); seg(sb, e, along(e, t2, dist(e, t2) + 26), RED, 2.4);
  pt(sb, t1, "T₁", 90, 17); pt(sb, t2, "T₂", 270, 19); pt(sb, e, "P", 0, 16, RED);
  word(sb, 100, 225, "inside: no tangent"); word(sb, 300, 225, "on the circle: one"); word(sb, 510, 225, "outside: two");
});
const theorem2 = (title: string, names: [string, string, string], extra?: (sb: SceneBuilder, o: Pt, a: Pt, b: Pt, p: Pt) => void) => make(420, 280, title, (sb) => {
  const o: Pt = [150, 140], r = 100, p: Pt = [370, 140], [a, b] = touch(o, r, p);
  ring(sb, o, r); seg(sb, p, a, RED, 2.4); seg(sb, p, b, RED, 2.4); seg(sb, o, a, BLUE, 2.2); seg(sb, o, b, BLUE, 2.2);
  right(sb, a, o, p); right(sb, b, o, p);
  extra?.(sb, o, a, b, p);
  pt(sb, o, names[1], 180); pt(sb, p, names[0], 0); pt(sb, a, names[2][0], 70, 17); pt(sb, b, names[2][1], 290, 19);
});
const th2 = theorem2("Tangents PQ and PR from the external point P", ["P", "O", "QR"], (sb, o, _a, _b, p) => seg(sb, o, p, GREY, 1.6, "6 5"));
const ex2 = theorem2("Tangents TP and TQ and the chord PQ", ["T", "O", "PQ"], (sb, _o, a, b) => seg(sb, a, b, GREEN, 2.2));
const concentric = (chordNames: [string, string, string], big: number, small: number, words?: [string, string]) => make(360, 330, "A chord of the larger circle touching the smaller circle", (sb) => {
  const o: Pt = [180, 160], k = 140 / big, R = 140, r = small * k, p = on(o, r, 270), h = Math.sqrt(R * R - r * r);
  const a: Pt = [o[0] - h, p[1]], b: Pt = [o[0] + h, p[1]];
  ring(sb, o, R); ring(sb, o, r, GREEN); seg(sb, a, b, RED, 2.4); seg(sb, o, p, BLUE, 2.2); right(sb, p, o, b);
  pt(sb, o, "O", 90); pt(sb, p, "", 0); word(sb, p[0], p[1] + 22, chordNames[1]); pt(sb, a, chordNames[0], 200, 18); pt(sb, b, chordNames[2], 340, 18);
  if (words) { seg(sb, o, b, GREY, 1.6, "6 5"); word(sb, o[0] - 24, (o[1] + p[1]) / 2, words[0], BLUE); word(sb, o[0] + (b[0] - o[0]) * 0.68 + 23, o[1] + (b[1] - o[1]) * 0.68 - 13, words[1], BLUE); }
});
const ex3 = make(440, 300, "A chord PQ of length 8 cm and the tangents at its ends meeting at T", (sb) => {
  const o: Pt = [150, 150], r = 110, p = on(o, r, 53.13), q = on(o, r, -53.13), m = mid(p, q), t: Pt = [o[0] + (r * 5) / 3, o[1]];
  ring(sb, o, r); seg(sb, o, p, BLUE, 2.2); seg(sb, p, q, GREEN, 2.4); seg(sb, p, t, RED, 2.4); seg(sb, q, t, RED, 2.4); seg(sb, o, t, GREY, 1.6, "6 5"); right(sb, m, p, o);
  pt(sb, o, "O", 180); pt(sb, p, "P", 75, 17); pt(sb, q, "Q", 285, 19); pt(sb, m, "", 0); word(sb, m[0] - 14, m[1] - 10, "R"); pt(sb, t, "T", 0);
  word(sb, 154, 100, "5 cm", BLUE);
});
const quadBase = (sb: SceneBuilder, o: Pt, r: number, at: number[], names: string, contacts: string) => {
  const v = at.map((a, i) => corner(o, r, i ? at[i - 1] : at[at.length - 1] - 360, a));
  const c = at.map((a) => on(o, r, a));
  ring(sb, o, r);
  v.forEach((p, i) => seg(sb, p, v[(i + 1) % v.length], INK, 2.2));
  v.forEach((p, i) => pt(sb, p, names[i], dirOf(o, p), 16));
  c.forEach((p, i) => pt(sb, p, contacts[i], dirOf(o, p) + 180, 17, GREY));
  return { v, c };
};
// contact angles listed going round from the side AB
const quad = make(400, 340, "A quadrilateral ABCD drawn round a circle", (sb) => { quadBase(sb, [200, 170], 100, [190, 278, 368, 462], "ABCD", "PQRS"); });
const incircle = make(440, 320, "A circle inside triangle ABC touching its sides at D, E and F", (sb) => { quadBase(sb, [220, 190], 92, [145, 270, 392], "ABC", "FDE"); });
const common = make(520, 300, "A direct common tangent of two circles", (sb) => {
  const o1: Pt = [150, 170], o2: Pt = [390, 170], R = 100, r = 45, a = Math.acos((R - r) / 240) / RAD, t1 = on(o1, R, a), t2 = on(o2, r, a), m = along(o1, t1, R - r);
  ring(sb, o1, R); ring(sb, o2, r); seg(sb, along(t1, t2, -40), along(t1, t2, dist(t1, t2) + 40), RED, 2.4);
  seg(sb, o1, t1, BLUE, 2); seg(sb, o2, t2, BLUE, 2); seg(sb, o1, o2, INK, 1.8); seg(sb, m, o2, GREEN, 2, "6 5"); right(sb, m, o1, o2);
  pt(sb, o1, "O", 200); pt(sb, o2, "O'", 340, 19); pt(sb, t1, "T", a + 20, 17); pt(sb, t2, "T'", a + 25, 19); pt(sb, m, "M", 180, 17);
  word(sb, 260, 290, "O'M is parallel and equal to TT'", PURPLE);
});
const alternate = make(380, 320, "The angle between a tangent and a chord, and the angle in the other segment", (sb) => {
  const o: Pt = [190, 140], r = 110, a = on(o, r, 270), b = on(o, r, 340), c = on(o, r, 110);
  ring(sb, o, r); seg(sb, [50, a[1]], [340, a[1]], RED, 2.4); seg(sb, a, b, GREEN, 2.2); seg(sb, a, c, BLUE, 2); seg(sb, c, b, BLUE, 2);
  arc(sb, a, b, [340, a[1]], 30); arc(sb, c, a, b, 24);
  pt(sb, a, "", 0); word(sb, a[0], a[1] + 24, "A"); pt(sb, b, "B", 340, 17); pt(sb, c, "C", 110, 17); word(sb, 356, a[1] + 5, "T");
});
const rightIn = (sides?: [string, string, string]) => make(440, 320, "A circle inside a right triangle", (sb) => {
  const b: Pt = [90, 260], c: Pt = [410, 260], a: Pt = [90, 20], r = (240 + 320 - 400) / 2, o: Pt = [90 + r, 260 - r];
  const d: Pt = [o[0], 260], e: Pt = [90, o[1]], f = along(a, c, 240 - r);
  ring(sb, o, r, GREEN); seg(sb, a, b); seg(sb, b, c); seg(sb, c, a); seg(sb, o, d, BLUE, 2); seg(sb, o, e, BLUE, 2); right(sb, b, a, c, 12);
  pt(sb, o, "O", 45); pt(sb, d, "", 0); pt(sb, e, "", 0); pt(sb, f, "", 0);
  pt(sb, a, "A", 90); pt(sb, b, "B", 225, 17); pt(sb, c, "C", 0);
  word(sb, o[0] + 12, (o[1] + d[1]) / 2 + 4, "r", BLUE, 14);
  if (sides) { word(sb, 52, 140, sides[0], BLUE); word(sb, 250, 284, sides[1], BLUE); word(sb, 280, 124, sides[2], BLUE); }
});

// ── the textbook exercises ──
const tangentRight = (title: string, names: [string, string, string], words: [string, string, string], deg = 90) => make(400, 280, title, (sb) => {
  const o: Pt = [130, 160], r = 90, p = on(o, r, deg), q: Pt = [o[0] + 216 * Math.cos((deg - 65.4) * RAD), o[1] - 216 * Math.sin((deg - 65.4) * RAD)];
  ring(sb, o, r); seg(sb, o, p, BLUE, 2.2); seg(sb, p, q, RED, 2.4); seg(sb, o, q, GREY, 1.6, "6 5"); right(sb, p, o, q);
  pt(sb, o, names[0], 225, 17); pt(sb, p, names[1], deg, 16); pt(sb, q, names[2], 0, 15);
  if (words[0]) word(sb, o[0] - 28, (o[1] + p[1]) / 2, words[0], BLUE);
  if (words[1]) word(sb, (p[0] + q[0]) / 2 + 14, (p[1] + q[1]) / 2 - 12, words[1], RED);
  if (words[2]) word(sb, (o[0] + q[0]) / 2 + 16, (o[1] + q[1]) / 2 + 22, words[2], GREY);
});
const q4 = make(420, 260, "A tangent and a secant parallel to a given line l", (sb) => {
  const o: Pt = [200, 130], r = 80;
  ring(sb, o, r); seg(sb, [60, 30], [360, 30], GREY, 2); seg(sb, [60, 100], [360, 100], BLUE, 2.2); seg(sb, [60, 210], [360, 210], RED, 2.4);
  pt(sb, o, "O", 270, 15); pt(sb, [200, 210], "T", 270, 16);
  word(sb, 376, 35, "l"); word(sb, 388, 105, "secant", BLUE); word(sb, 392, 215, "tangent", RED);
});
/** tangents from an external point, with the angle at the centre or between the tangents written */
const angleFig = (title: string, names: [string, string, string], between: number, words: { p?: string; o?: string }, join = true) => make(440, 280, title, (sb) => {
  const o: Pt = [140, 140], r = 96, d = r / Math.sin((between / 2) * RAD), p: Pt = [o[0] + Math.min(d, 250), 140];
  const [a, b] = touch(o, r, p);
  ring(sb, o, r); seg(sb, p, a, RED, 2.4); seg(sb, p, b, RED, 2.4); seg(sb, o, a, BLUE, 2.2); seg(sb, o, b, BLUE, 2.2); right(sb, a, o, p); right(sb, b, o, p);
  if (join) seg(sb, o, p, GREY, 1.6, "6 5");
  if (words.o) { arc(sb, o, a, b, 20); word(sb, o[0] + 42, o[1] - 12, words.o, ORANGE, 12); }
  if (words.p) { arc(sb, p, a, b, 30); word(sb, p[0] - Math.max(40, 20 / Math.tan((between / 2) * RAD) + 14), p[1] - 8, words.p, ORANGE, 12); }
  pt(sb, o, names[0], 180); pt(sb, p, names[1], 0); pt(sb, a, names[2][0], 70, 17); pt(sb, b, names[2][1], 290, 19);
});
const diameterTangents = make(380, 290, "Tangents at the two ends of a diameter AB", (sb) => {
  const o: Pt = [190, 140], r = 96, a = on(o, r, 90), b = on(o, r, 270);
  ring(sb, o, r); seg(sb, [50, a[1]], [330, a[1]], RED, 2.4); seg(sb, [50, b[1]], [330, b[1]], RED, 2.4); seg(sb, a, b, BLUE, 2.2);
  right(sb, a, o, [300, a[1]]); right(sb, b, o, [300, b[1]]);
  pt(sb, o, "O", 180); pt(sb, a, "", 0); word(sb, a[0], a[1] - 9, "A"); pt(sb, b, "", 0); word(sb, b[0], b[1] + 22, "B");
  word(sb, 34, a[1] + 5, "P"); word(sb, 346, a[1] + 5, "Q"); word(sb, 34, b[1] + 5, "R"); word(sb, 346, b[1] + 5, "S");
});
const perp = make(360, 290, "The perpendicular to the tangent AB at P", (sb) => {
  const o: Pt = [180, 130], r = 90, p = on(o, r, 270);
  ring(sb, o, r); seg(sb, [50, p[1]], [310, p[1]], RED, 2.4); seg(sb, [180, 15], p, GREEN, 2, "7 5"); right(sb, p, [180, 15], [310, p[1]]);
  pt(sb, o, "O", 0); pt(sb, p, "", 0); word(sb, p[0], p[1] + 22, "P"); word(sb, 36, p[1] + 5, "A"); word(sb, 324, p[1] + 5, "B");
});
const fig1013 = make(460, 290, "Two parallel tangents and a third tangent AB touching at C", (sb) => {
  const o: Pt = [200, 145], r = 96, c = on(o, r, -20), a = corner(o, r, -20, 90), b = corner(o, r, -90, -20), p = on(o, r, 90), q = on(o, r, 270);
  ring(sb, o, r); seg(sb, [60, p[1]], [390, p[1]], INK, 2.2); seg(sb, [60, q[1]], [390, q[1]], INK, 2.2); seg(sb, a, b, RED, 2.4);
  seg(sb, o, a, GREEN, 1.8); seg(sb, o, b, GREEN, 1.8); seg(sb, o, c, GREY, 1.6, "6 5");
  pt(sb, o, "O", 180); pt(sb, c, "C", -20, 17); pt(sb, p, "", 0); word(sb, p[0], p[1] - 9, "P"); pt(sb, q, "", 0); word(sb, q[0], q[1] + 22, "Q");
  pt(sb, a, "", 0); word(sb, a[0], a[1] - 9, "A"); pt(sb, b, "", 0); word(sb, b[0], b[1] + 22, "B");
  word(sb, 44, p[1] + 5, "X"); word(sb, 406, p[1] + 5, "Y"); word(sb, 44, q[1] + 5, "X'"); word(sb, 406, q[1] + 5, "Y'");
});
// a parallelogram round a circle: opposite contact points are exactly opposite
const rhombus = make(440, 362, "A parallelogram drawn round a circle", (sb) => { quadBase(sb, [220, 181], 88, [215, 325, 395, 505], "ABCD", "PQRS"); });
const fig1014 = make(440, 370, "A circle of radius 4 cm inside triangle ABC, with BD = 8 cm and DC = 6 cm", (sb) => {
  const k = 22, b: Pt = [60, 310], c: Pt = [b[0] + 14 * k, 310], d: Pt = [b[0] + 8 * k, 310], o: Pt = [d[0], 310 - 4 * k];
  const { v } = { v: [corner(o, 4 * k, 22.62, 143.13), b, c] };
  ring(sb, o, 4 * k, GREEN); seg(sb, v[0], b); seg(sb, b, c); seg(sb, c, v[0]); seg(sb, o, d, GREY, 1.6, "6 5");
  const e = on(o, 4 * k, 22.62), f = on(o, 4 * k, 143.13);
  pt(sb, o, "O", 45); pt(sb, v[0], "A", 90); pt(sb, b, "B", 205, 17); pt(sb, c, "C", 335, 17); pt(sb, d, "", 0); word(sb, d[0], 330, "D"); pt(sb, e, "E", 25, 17); pt(sb, f, "F", 150, 17);
  word(sb, (b[0] + d[0]) / 2, 340, "8 cm", BLUE); word(sb, (d[0] + c[0]) / 2, 340, "6 cm", BLUE); word(sb, o[0] + 30, 310 - 2 * k + 4, "4 cm", BLUE);
});
const opposite = make(400, 340, "A quadrilateral round a circle with O joined to the corners", (sb) => {
  const o: Pt = [200, 170], r = 96, at = [190, 278, 368, 462];
  const { v } = quadBase(sb, o, r, at, "ABCD", "PQRS");
  v.forEach((p) => seg(sb, o, p, GREEN, 1.6));
  pt(sb, o, "", 0); word(sb, o[0] - 3, o[1] - 12, "O");
});

// ── figures used by the question bank ──
const qLen = tangentRight("A tangent from an external point T", ["O", "P", "T"], ["5 cm", "?", "13 cm"], 90);
const qAngle = angleFig("Tangents PA and PB with angle APB equal to 60 degrees", ["O", "P", "AB"], 60, { p: "60°", o: "?" }, false);
const qQuad = make(420, 380, "A quadrilateral round a circle with three sides known", (sb) => {
  const { v } = quadBase(sb, [210, 180], 72, contacts([2, 4, 3, 1], 190), "ABCD", "    ");
  const o: Pt = [210, 180];
  ([["6 cm", 0, 1], ["7 cm", 1, 2], ["4 cm", 2, 3], ["?", 3, 0]] as const).forEach(([t, i, j]) => { const m = mid(v[i], v[j]), q = along(o, m, dist(o, m) + 26); word(sb, q[0], q[1] + 4, t, BLUE); });
});
const qPerimeter = make(500, 300, "Two tangents from P and a third tangent CD between them", (sb) => {
  const o: Pt = [130, 150], r = 90, p: Pt = [420, 150], [a, b] = touch(o, r, p), e = on(o, r, 0);
  const c = corner(o, r, 0, dirOf(o, a)), d = corner(o, r, dirOf(o, b), 0);
  ring(sb, o, r); seg(sb, p, a, INK, 2.2); seg(sb, p, b, INK, 2.2); seg(sb, c, d, RED, 2.4);
  pt(sb, o, "O", 180); pt(sb, p, "P", 0); pt(sb, a, "A", 80, 17); pt(sb, b, "B", 280, 19); pt(sb, c, "C", 60, 17); pt(sb, d, "D", 300, 19); pt(sb, e, "E", 180, 16);
});
const qTwoCircles = make(480, 300, "Two circles touching at C with a common tangent AB", (sb) => {
  const r1 = 100, r2 = 50, o1: Pt = [150, 240 - r1], o2: Pt = [150 + 2 * Math.sqrt(r1 * r2), 240 - r2];
  const c = along(o1, o2, r1), a: Pt = [o1[0], 240], b: Pt = [o2[0], 240], m = mid(a, b);
  ring(sb, o1, r1); ring(sb, o2, r2); seg(sb, [60, 240], [420, 240], RED, 2.4); seg(sb, m, along(m, c, dist(m, c) + 46), GREEN, 2.2);
  seg(sb, a, c, BLUE, 1.8); seg(sb, b, c, BLUE, 1.8);
  pt(sb, a, "", 0); word(sb, a[0], 264, "A"); pt(sb, b, "", 0); word(sb, b[0], 264, "B"); pt(sb, m, "", 0); word(sb, m[0], 264, "P"); pt(sb, c, "C", 150, 17);
});
const qParallel = make(420, 300, "A tangent XAY and a chord CD parallel to it", (sb) => {
  const o: Pt = [210, 140], r = 100, a = on(o, r, 270), c: Pt = [o[0] - 80, o[1] - 60], d: Pt = [o[0] + 80, o[1] - 60];
  ring(sb, o, r); seg(sb, [60, a[1]], [360, a[1]], RED, 2.4); seg(sb, c, d, BLUE, 2.2);
  pt(sb, o, "O", 0); pt(sb, a, "", 0); word(sb, a[0], a[1] + 22, "A"); pt(sb, c, "C", 150, 17); pt(sb, d, "D", 30, 17);
  word(sb, 44, a[1] + 5, "X"); word(sb, 376, a[1] + 5, "Y");
});
const qChordTangent = make(400, 290, "A tangent at A and a chord AB with angle OAB equal to 30 degrees", (sb) => {
  const o: Pt = [200, 120], r = 100, a = on(o, r, 270), b = on(o, r, 30);
  ring(sb, o, r); seg(sb, [50, a[1]], [350, a[1]], RED, 2.4); seg(sb, a, b, GREEN, 2.2); seg(sb, o, a, BLUE, 2.2); seg(sb, o, b, BLUE, 2.2);
  arc(sb, a, o, b, 30); word(sb, a[0] + 16, a[1] - 58, "30°", ORANGE, 12);
  pt(sb, o, "O", 135); pt(sb, a, "", 0); word(sb, a[0], a[1] + 22, "A"); pt(sb, b, "B", 30, 17); word(sb, 366, a[1] + 5, "T");
});
const qThreeSides = make(440, 320, "A circle inside triangle ABC with the tangent lengths marked", (sb) => {
  const { v, c } = quadBase(sb, [205, 185], 75, contacts([3, 4, 5], 148.4), "ABC", "FDE");
  const o: Pt = [205, 185];
  const put = (i: number, j: number, t: string) => { const m = mid(v[i], c[j]), q = along(o, m, dist(o, m) + 34); word(sb, q[0], q[1] + 4, t, BLUE); };
  put(0, 0, "3 cm"); put(1, 1, "4 cm"); put(2, 2, "5 cm");
});

const mindMap = (): Scene => mindMapScene("Mind map: Circles", ["Class X Maths", "Chapter 10", "Circles"], [
  { n: "1", t: "Line and circle", col: BLUE, tint: "#dbeafe", leaves: ["no common point", "secant: two points", "tangent: one point"] },
  { n: "2", t: "Tangent", col: RED, tint: "#fee2e2", leaves: ["touches at one point", "one at each point of circle", "two parallel to a secant"] },
  { n: "3", t: "Theorem 1", col: GREEN, tint: "#dcfce7", leaves: ["radius meets tangent at 90°", "OP is the shortest distance", "normal passes through O"] },
  { n: "4", t: "Number of tangents", col: PURPLE, tint: "#f3e8ff", leaves: ["inside point: none", "point on circle: one", "outside point: two"] },
  { n: "5", t: "Theorem 2", col: ORANGE, tint: "#ffedd5", leaves: ["PA = PB", "OP bisects angle APB", "proved by RHS"] },
  { n: "6", t: "Angles", col: "#0f766e", tint: "#ccfbf1", leaves: ["angle APB + angle AOB", "is 180°", "angle APB = 2 angle OAB"] },
  { n: "7", t: "Shapes round a circle", col: "#a16207", tint: "#fef9c3", leaves: ["AB + CD = AD + BC", "parallelogram: rhombus", "tangent lengths s − a"] },
  { n: "8", t: "Concentric circles", col: "#be185d", tint: "#fce7f3", leaves: ["chord touches inner circle", "it is bisected there", "use Pythagoras"] },
], [
  ["Theorem 1", "the tangent is at 90°", "to the radius at contact", GREEN],
  ["Theorem 2", "tangents from one outside", "point are equal", ORANGE],
  ["Right triangle", "distance² = radius²", "+ tangent length²", PURPLE],
]);

export const CIR_DIAGRAMS: Record<string, () => Scene> = {
  ci_three: three, ci_wire: wire, ci_parallel: parallel, ci_th1: th1, ci_points: fromPoints, ci_th2: th2,
  ci_conc: concentric(["A", "P", "B"], 5, 3.4), ci_ex2: ex2, ci_ex3: ex3, ci_quad: quad, ci_incircle: incircle,
  ci_common: common, ci_alternate: alternate, ci_inradius: rightIn(), ci_mindmap: mindMap,
  ci_q3: tangentRight("Tangent PQ with radius 5 cm and OQ 12 cm", ["O", "P", "Q"], ["5 cm", "?", "12 cm"]),
  ci_q4: q4,
  ci_q110: angleFig("Tangents TP and TQ with angle POQ equal to 110 degrees", ["O", "T", "PQ"], 70, { o: "110°", p: "?" }, false),
  ci_q80: angleFig("Tangents PA and PB inclined at 80 degrees", ["O", "P", "AB"], 80, { p: "80°" }),
  ci_diam: diameterTangents, ci_perp: perp, ci_conc53: concentric(["A", "P", "B"], 5, 3, ["3 cm", "5 cm"]),
  ci_fig1013: fig1013, ci_suppl: angleFig("The angle between the tangents and the angle at the centre", ["O", "P", "AB"], 58, {}), ci_rhombus: rhombus,
  ci_fig1014: fig1014, ci_opposite: opposite,
  cq_len: qLen, cq_angle: qAngle, cq_quad: qQuad, cq_perimeter: qPerimeter, cq_two: qTwoCircles, cq_parallel: qParallel,
  cq_chord: qChordTangent, cq_tri: qThreeSides, cq_right: rightIn(["8 cm", "6 cm", "10 cm"]), cq_conc: concentric(["A", "P", "B"], 13, 5, ["5 cm", "13 cm"]),
};
