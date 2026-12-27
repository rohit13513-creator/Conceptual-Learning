import { SceneBuilder, textWidth, type Scene, type Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE } from "./harmKit";
import { mindMapScene } from "./paDiagrams2";

// Figures for Class X Maths "Triangles" (NCERT Chapter 6). Points are given as they are drawn (y downwards).
// A vertex name is pushed away from the middle of its own figure unless a direction is given.

type Dir = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
const DIR: Record<Dir, [number, number]> = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [0.75, -0.75], nw: [-0.75, -0.75], se: [0.75, 0.75], sw: [-0.75, 0.75] };

interface Fig {
  p: Record<string, Pt>;
  /** segments as "A B"; a third word sets the look: red, green, blue, grey, dash, dashred, dashgreen */
  s: string[];
  dir?: Record<string, Dir | Pt>; // a direction, or an exact offset of the name from its point
  /** angle marks "A B C n": angle at B between BA and BC, with n arcs, and an optional word beside it */
  ang?: [string, number?, string?][];
  right?: string[]; // "A B C": a right angle at B
  side?: [string, string, ("out" | "in")?][]; // "A B", "3 cm"
  noName?: string[];
}

const LOOK: Record<string, { stroke: string; dash?: string; sw?: number }> = {
  "": { stroke: INK, sw: 2 }, red: { stroke: RED, sw: 2.4 }, green: { stroke: GREEN, sw: 2.4 }, blue: { stroke: BLUE, sw: 2.4 },
  grey: { stroke: GREY, sw: 1.6 }, dash: { stroke: GREY, sw: 1.6, dash: "6 5" }, dashred: { stroke: RED, sw: 2, dash: "6 5" }, dashgreen: { stroke: GREEN, sw: 2, dash: "6 5" },
};
const unit = (a: Pt, b: Pt): [number, number] => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };

function draw(sb: SceneBuilder, f: Fig, ox = 0, oy = 0) {
  const P: Record<string, Pt> = {};
  Object.entries(f.p).forEach(([k, [x, y]]) => { P[k] = [x + ox, y + oy]; });
  const all = Object.values(P);
  const c: Pt = [all.reduce((s, q) => s + q[0], 0) / all.length, all.reduce((s, q) => s + q[1], 0) / all.length];
  for (const seg of f.s) {
    const [a, b, look = ""] = seg.split(" ");
    const l = LOOK[look] ?? LOOK[""];
    sb.line(P[a][0], P[a][1], P[b][0], P[b][1], { stroke: l.stroke, sw: l.sw, dash: l.dash });
  }
  for (const [spec, n = 1, word] of f.ang ?? []) {
    const [a, v, b] = spec.split(" ");
    const t1 = Math.atan2(P[a][1] - P[v][1], P[a][0] - P[v][0]);
    let d = Math.atan2(P[b][1] - P[v][1], P[b][0] - P[v][0]) - t1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    for (let k = 0; k < n; k++) {
      const r = 15 + k * 4;
      const pts: Pt[] = [];
      for (let i = 0; i <= 14; i++) { const t = t1 + (d * i) / 14; pts.push([P[v][0] + r * Math.cos(t), P[v][1] + r * Math.sin(t)]); }
      sb.poly(pts, { stroke: ORANGE, sw: 1.6, close: false, decor: true });
    }
    if (word) {
      const mid = t1 + d / 2, r = 15 + n * 4 + (Math.abs(d) < 0.9 ? 25 : 12);
      sb.text(P[v][0] + r * Math.cos(mid), P[v][1] + r * Math.sin(mid) + 4, word, { size: 11, fill: ORANGE });
    }
  }
  for (const spec of f.right ?? []) {
    const [a, v, b] = spec.split(" ");
    const u = unit(P[v], P[a]), w = unit(P[v], P[b]), k = 9;
    sb.poly([[P[v][0] + u[0] * k, P[v][1] + u[1] * k], [P[v][0] + (u[0] + w[0]) * k, P[v][1] + (u[1] + w[1]) * k], [P[v][0] + w[0] * k, P[v][1] + w[1] * k]], { stroke: INK, sw: 1.3, close: false, decor: true });
  }
  for (const [spec, word, where = "out"] of f.side ?? []) {
    const [a, b] = spec.split(" ");
    const m: Pt = [(P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2];
    const u = unit(P[a], P[b]);
    let n: [number, number] = [-u[1], u[0]];
    if ((n[0] * (m[0] - c[0]) + n[1] * (m[1] - c[1]) < 0) === (where === "out")) n = [-n[0], -n[1]];
    const off = Math.abs(n[0]) * (textWidth(word, 12) / 2) + Math.abs(n[1]) * 7 + 6;
    sb.text(m[0] + n[0] * off, m[1] + n[1] * off + 4, word, { size: 12, fill: BLUE });
  }
  for (const [k, q] of Object.entries(P)) {
    if (f.noName?.includes(k)) continue;
    sb.circle(q[0], q[1], 3, { fill: INK });
    const own = f.dir?.[k];
    const d = typeof own === "string" ? DIR[own] : unit(c, q);
    const off: Pt = Array.isArray(own) ? own : [d[0] * 14, d[1] * 14];
    sb.text(q[0] + off[0], q[1] + off[1] + 5, k.replace("1", "₁").replace("2", "₂"), { size: 14, fill: INK });
  }
}

/** one scene holding one or more figures, with words underneath */
function scene(title: string, w: number, h: number, figs: Fig[], words: [number, number, string, string?, number?][] = []): Scene {
  const sb = new SceneBuilder(w, h, title);
  figs.forEach((f) => draw(sb, f));
  words.forEach(([x, y, t, c, size]) => sb.text(x, y, t, { size: size ?? 14, fill: c ?? INK }));
  return sb.build();
}
const tri = (names: string, a: Pt, b: Pt, c: Pt, extra: Partial<Fig> = {}): Fig => {
  const [x, y, z] = names.split(" ");
  return { p: { [x]: a, [y]: b, [z]: c }, s: [`${x} ${y}`, `${y} ${z}`, `${z} ${x}`], ...extra };
};
/** the point that divides a to b in the ratio m : n */
const at = (a: Pt, b: Pt, m: number, n: number): Pt => [a[0] + ((b[0] - a[0]) * m) / (m + n), a[1] + ((b[1] - a[1]) * m) / (m + n)];
const mid = (a: Pt, b: Pt): Pt => at(a, b, 1, 1);
/** the foot of the perpendicular from p to the line ab */
const foot = (p: Pt, a: Pt, b: Pt): Pt => { const u = unit(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t]; };
/** where lines ab and cd cross */
const cross = (a: Pt, b: Pt, c: Pt, d: Pt): Pt => { const x = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]); const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / x; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };

// ── similar figures ──
const figures = (): Scene => {
  const sb = new SceneBuilder(600, 170, "Figures of the same shape in different sizes");
  [[40, 26], [110, 38], [205, 50]].forEach(([x, r]) => sb.circle(x, 68, r, { stroke: GREEN, sw: 2.4 }));
  sb.rect(280, 70, 34, 34, { stroke: ORANGE, sw: 2.4 }); sb.rect(330, 46, 58, 58, { stroke: ORANGE, sw: 2.4 });
  sb.poly([[412, 104], [456, 104], [434, 66]], { stroke: BLUE, sw: 2.4 }); sb.poly([[474, 104], [574, 104], [524, 17]], { stroke: BLUE, sw: 2.4 });
  sb.text(115, 150, "Circles", { size: 14 }); sb.text(334, 150, "Squares", { size: 14 }); sb.text(493, 150, "Equilateral triangles", { size: 14 });
  return sb.build();
};
const quads = (): Scene => {
  const q = (names: string, o: Pt, k: number): Fig => {
    const base: Pt[] = [[0, 90], [90, 90], [110, 30], [24, 18]];
    const n = names.split(" "), p: Record<string, Pt> = {};
    base.forEach((v, i) => { p[n[i]] = [o[0] + v[0] * k, o[1] + (v[1] - 90) * k]; });
    return { p, s: n.map((v, i) => `${v} ${n[(i + 1) % 4]}`) };
  };
  return scene("Similar quadrilaterals ABCD and PQRS", 520, 210, [q("A B C D", [40, 160], 1), q("P Q R S", [260, 170], 1.7)], [[260, 204, "Same angles, and every side of PQRS is 1.7 times the matching side", GREEN, 13]]);
};
const notSimilar = (): Scene => {
  const sb = new SceneBuilder(600, 170, "When only one of the two conditions holds");
  sb.rect(30, 20, 76, 76, { stroke: INK, sw: 2.4 }); sb.rect(134, 20, 136, 76, { stroke: ORANGE, sw: 2.4 });
  sb.rect(340, 20, 76, 76, { stroke: INK, sw: 2.4 });
  sb.poly([[438, 96], [514, 96], [552, 30.2], [476, 30.2]], { stroke: ORANGE, sw: 2.4 });
  sb.text(150, 126, "Angles equal,"); sb.text(150, 146, "sides not proportional", { fill: RED });
  sb.text(446, 126, "Sides proportional,"); sb.text(446, 146, "angles not equal", { fill: RED });
  return sb.build();
};
const rhombusSquare = (): Scene => scene("Rhombus PQRS and square ABCD", 440, 220, [
  { p: { P: [40, 160], Q: [128, 160], R: [163, 80], S: [75, 80] }, s: ["P Q", "Q R", "R S", "S P"], side: [["P Q", "1.5 cm"], ["R S", "1.5 cm"], ["S P", "1.5 cm"], ["Q R", "1.5 cm"]] },
  { p: { A: [250, 185], B: [380, 185], C: [380, 55], D: [250, 55] }, s: ["A B", "B C", "C D", "D A"], side: [["A B", "3 cm"], ["B C", "3 cm"], ["C D", "3 cm"], ["D A", "3 cm"]] },
]);

// ── Thales ──
const A: Pt = [190, 30], B: Pt = [50, 250], C: Pt = [350, 250];
const D = at(A, B, 2, 3), E = at(A, C, 2, 3);
const base = (extra: string[] = [], more: Record<string, Pt> = {}, rest: Partial<Fig> = {}): Fig => ({ p: { A, B, C, D, E, ...more }, s: ["A B", "B C", "C A", ...extra], dir: { D: "w", E: "e", A: "n", B: "sw", C: "se" }, ...rest });
const bpt = (): Scene => scene("DE is parallel to BC", 400, 290, [base(["D E red", "B E dash", "C D dash", "D M green", "E N green"], { M: foot(D, A, C), N: foot(E, A, B) }, { right: ["D M C", "E N B"], dir: { D: "w", E: "e", A: "n", B: "sw", C: "se", M: "ne", N: "nw" } })]);
const converse = (): Scene => scene("DE divides AB and AC in the same ratio", 400, 290, [{ p: { A, B, C, D, E: at(A, C, 11, 9), "E1": E }, s: ["A B", "B C", "C A", "D E", "D E1 dashred"], dir: { D: "w", E: "ne", "E1": [20, -9], A: "n", B: "sw", C: "se" } }]);
const ex1 = (): Scene => scene("DE is parallel to BC", 400, 290, [base(["D E red"])]);
const trapezium = (): Scene => {
  const a: Pt = [110, 40], b: Pt = [280, 40], c: Pt = [360, 210], d: Pt = [60, 210];
  const e = at(a, d, 1, 1.2), f = at(b, c, 1, 1.2), g = cross(a, c, e, f);
  return scene("Trapezium ABCD with EF parallel to AB", 420, 245, [{ p: { A: a, B: b, C: c, D: d, E: e, F: f, G: g }, s: ["A B", "B C", "C D", "D A", "E F red", "A C dash"], dir: { E: "w", F: "e", G: "ne" } }]);
};
const pst = (): Scene => {
  const p: Pt = [190, 30], q: Pt = [60, 250], r: Pt = [350, 250], s = at(p, q, 1, 1.2), t = at(p, r, 1, 1.2);
  return scene("Triangle PQR with S on PQ and T on PR", 400, 290, [{ p: { P: p, Q: q, R: r, S: s, T: t }, s: ["P Q", "Q R", "R P", "S T red"], dir: { P: "n", Q: "sw", R: "se", S: "w", T: "e" } }]);
};
const q4 = (): Scene => {
  const a: Pt = [130, 30], b: Pt = [50, 240], c: Pt = [210, 240], a2: Pt = [460, 40], b2: Pt = [270, 160], c2: Pt = [500, 250];
  return scene("DE is parallel to BC in both triangles", 540, 300, [
    { p: { A: a, B: b, C: c, D: at(a, b, 1, 2), E: at(a, c, 1, 2) }, s: ["A B", "B C", "C A", "D E red"], dir: { D: "w", E: "e", A: "n", B: "sw", C: "se" }, side: [["A D", "1.5 cm"], ["D B", "3 cm"], ["A E", "1 cm"]] },
    { p: { A: a2, B: b2, C: c2, D: at(a2, b2, 1, 3), E: at(a2, c2, 1, 3) }, s: ["A B", "B C", "C A", "D E red"], dir: { D: "nw", E: "e", A: "n", B: "w", C: "s" }, side: [["D B", "7.2 cm"], ["A E", "1.8 cm"], ["E C", "5.4 cm"]] },
  ], [[130, 290, "(i)"], [380, 290, "(ii)"]]);
};
const q6 = (): Scene => {
  const a: Pt = [40, 130], b: Pt = [290, 30], c: Pt = [380, 115], d: Pt = [300, 230];
  const l = at(a, c, 1.2, 1);
  return scene("LM is parallel to CB and LN is parallel to CD", 420, 265, [{ p: { A: a, B: b, C: c, D: d, L: l, M: at(a, b, 1.2, 1), N: at(a, d, 1.2, 1) }, s: ["A B", "B C", "C D", "D A", "A C", "L M red", "L N red"], dir: { L: [2, -15], M: "nw", N: "sw", A: "w", C: "e" } }]);
};
const q7 = (): Scene => {
  const a: Pt = [210, 30], b: Pt = [50, 220], c: Pt = [370, 220], d = at(b, a, 3, 2), e = at(b, c, 3, 2), f = at(b, e, 3, 2);
  return scene("DE is parallel to AC and DF is parallel to AE", 420, 260, [{ p: { A: a, B: b, C: c, D: d, E: e, F: f }, s: ["A B", "B C", "C A", "A E", "D E red", "D F green"], dir: { D: "nw", E: "s", F: "s", A: "n", B: "sw", C: "se" } }]);
};
const q8 = (): Scene => {
  const p: Pt = [210, 30], q: Pt = [50, 260], r: Pt = [370, 260], o: Pt = [216, 190], d = at(p, o, 1, 1.2);
  return scene("DE is parallel to OQ and DF is parallel to OR", 420, 300, [{ p: { P: p, Q: q, R: r, O: o, D: d, E: at(p, q, 1, 1.2), F: at(p, r, 1, 1.2) }, s: ["P Q", "Q R", "R P", "P O grey", "O Q", "O R", "D E red", "D F red", "E F dashgreen"], dir: { O: "s", D: "ne", E: "w", F: "e", P: "n", Q: "sw", R: "se" } }]);
};
const q9 = (): Scene => {
  const p: Pt = [210, 30], q: Pt = [60, 230], r: Pt = [380, 250], o: Pt = [214, 185];
  return scene("AB is parallel to PQ and AC is parallel to PR", 430, 290, [{ p: { P: p, Q: q, R: r, O: o, A: at(o, p, 1, 1), B: at(o, q, 1, 1), C: at(o, r, 1, 1) }, s: ["P Q", "Q R", "R P", "O P grey", "O Q grey", "O R grey", "A B red", "B C red", "C A red"], dir: { P: "n", Q: "w", R: "se", O: [0, 16], A: "ne", B: "nw", C: "ne" } }]);
};
const TA: Pt = [50, 210], TB: Pt = [350, 210], TC: Pt = [280, 50], TD: Pt = [120, 50];
const TO = cross(TA, TC, TB, TD);
const diag = (extra: "none" | "ef" | "oe"): Scene => {
  const e = cross(TA, TD, TO, [TO[0] + 100, TO[1]]), f = cross(TB, TC, TO, [TO[0] + 100, TO[1]]);
  const more: Record<string, Pt> = extra === "ef" ? { E: e, F: f } : extra === "oe" ? { E: e } : {};
  const segs = extra === "ef" ? ["E F dashred"] : extra === "oe" ? ["E O dashred"] : [];
  return scene("Trapezium ABCD with its diagonals meeting at O", 400, 250, [{ p: { A: TA, B: TB, C: TC, D: TD, O: TO, ...more }, s: ["A B", "B C", "C D", "D A", "A C grey", "B D grey", ...segs], dir: { O: [0, 22], E: "w", F: "e", A: "sw", B: "se", C: "ne", D: "nw" } }]);
};

// ── the criteria ──
const pair = (title: string, marks: "aaa" | "sss" | "sas"): Scene => {
  const d: Pt = [380, 30], e: Pt = [280, 240], f: Pt = [520, 240];
  const a: Pt = [120, 100], k = 0.65;
  const b: Pt = [a[0] + (e[0] - d[0]) * k, a[1] + (e[1] - d[1]) * k], c: Pt = [a[0] + (f[0] - d[0]) * k, a[1] + (f[1] - d[1]) * k];
  const p = at(d, e, 13, 7), q = at(d, f, 13, 7);
  return scene(title, 560, 270, [
    tri("A B C", a, b, c, { ang: marks === "aaa" ? [["B A C", 1], ["A B C", 2], ["A C B", 3]] : marks === "sas" ? [["B A C", 1]] : [] }),
    { p: { D: d, E: e, F: f, P: p, Q: q }, s: ["D E", "E F", "F D", "P Q dashred"], dir: { P: "w", Q: "e", D: "n", E: "sw", F: "se" }, ang: marks === "aaa" ? [["E D F", 1], ["D E F", 2], ["D F E", 3]] : marks === "sas" ? [["E D F", 1]] : [] },
  ]);
};
const ex4 = (): Scene => {
  const o: Pt = [200, 130], p: Pt = [90, 70], q: Pt = [105, 205], s: Pt = [o[0] + (o[0] - p[0]) * 1.5, o[1] + (o[1] - p[1]) * 1.5], r: Pt = [o[0] + (o[0] - q[0]) * 1.5, o[1] + (o[1] - q[1]) * 1.5];
  return scene("PQ is parallel to RS", 420, 260, [{ p: { P: p, Q: q, R: r, S: s, O: o }, s: ["P Q", "Q R", "R S", "S P"], dir: { O: "s", P: "nw", Q: "sw", R: "ne", S: "se" } }]);
};
const ex5 = (): Scene => scene("Triangles ABC and PQR with their measures", 560, 250, [
  tri("A B C", [100, 90], [56, 180], [186, 180], { side: [["A B", "3.8"], ["B C", "6"], ["C A", "3√3"]], ang: [["B A C", 1, "80°"], ["A B C", 1, "60°"]] }),
  tri("R Q P", [440, 34], [530, 205], [260, 205], { side: [["R Q", "7.6"], ["Q P", "12"], ["P R", "6√3"]] }),
]);
const ex6 = (): Scene => {
  const o: Pt = [160, 140], a: Pt = [90, 90], d: Pt = [105, 205];
  const b: Pt = [o[0] + (o[0] - a[0]) * 1.8, o[1] + (o[1] - a[1]) * 1.8], c: Pt = [o[0] + (o[0] - d[0]) * 1.8, o[1] + (o[1] - d[1]) * 1.8];
  return scene("AB and CD cross at O", 420, 270, [{ p: { A: a, B: b, C: c, D: d, O: o }, s: ["A B", "C D", "A D", "B C"], dir: { O: [-2, -20], A: "nw", B: "se", C: "ne", D: "sw" } }]);
};
const lamp = (): Scene => {
  const sb = new SceneBuilder(480, 270, "Lamp-post AB, girl CD and her shadow DE");
  draw(sb, { p: { A: [60, 30], B: [60, 210], C: [330, 165], D: [330, 210], E: [420, 210] }, s: ["A B", "B E grey", "C D green", "A E dashred"], right: ["A B E", "C D B"], dir: { A: "nw", B: "sw", C: "ne", D: "s", E: "se" }, side: [] });
  sb.text(35, 125, "3.6 m", { size: 12, fill: BLUE }); sb.text(357, 199, "0.9 m", { size: 12, fill: BLUE });
  sb.text(195, 236, "4.8 m", { size: 12, fill: BLUE }); sb.text(375, 236, "x m", { size: 12, fill: BLUE });
  return sb.build();
};
const medians = (title: string, l1: [string, string, string, string], l2: [string, string, string, string]): Scene => {
  const a: Pt = [120, 90], b: Pt = [40, 200], c: Pt = [210, 200], p: Pt = [380, 40], q: Pt = [280, 210], r: Pt = [520, 210];
  const one = (n: [string, string, string, string], x: Pt, y: Pt, z: Pt): Fig => ({ p: { [n[0]]: x, [n[1]]: y, [n[2]]: z, [n[3]]: mid(y, z) }, s: [`${n[0]} ${n[1]}`, `${n[1]} ${n[2]}`, `${n[2]} ${n[0]}`, `${n[0]} ${n[3]} red`], dir: { [n[3]]: "s" } });
  return scene(title, 560, 250, [one(l1, a, b, c), one(l2, p, q, r)]);
};
const ex8 = (): Scene => {
  const a: Pt = [130, 60], b: Pt = [50, 190], c: Pt = [220, 150], p: Pt = [500, 40], q: Pt = [290, 40], r: Pt = [420, 240];
  return scene("CM and RN are medians", 540, 275, [
    { p: { A: a, B: b, C: c, M: mid(a, b) }, s: ["A B", "B C", "C A", "C M red"], dir: { M: "w" } },
    { p: { P: p, Q: q, R: r, N: mid(p, q) }, s: ["P Q", "Q R", "R P", "R N red"], dir: { N: "n" } },
  ]);
};

// ── Exercise: six pairs ──
const six = (): Scene => {
  const sb = new SceneBuilder(620, 640, "Six pairs of triangles");
  const put = (names: string, p: [Pt, Pt, Pt], extra: Partial<Fig>) => draw(sb, tri(names, p[0], p[1], p[2], extra));
  put("A B C", [[52, 58], [30, 150], [140, 150]], { ang: [["B A C", 1, "60°"], ["A B C", 1, "80°"], ["B C A", 1, "40°"]] });
  put("P Q R", [[228, 30], [204, 150], [318, 150]], { ang: [["Q P R", 1, "60°"], ["P Q R", 1, "80°"], ["Q R P", 1, "40°"]] });
  put("A B C", [[368, 70], [356, 150], [436, 150]], { side: [["A B", "2"], ["B C", "2.5"], ["C A", "3"]] });
  put("P Q R", [[570, 30], [486, 150], [598, 150]], { side: [["P Q", "6"], ["Q R", "4"], ["R P", "5"]] });
  put("L M P", [[52, 232], [30, 320], [100, 320]], { side: [["L M", "2.7"], ["M P", "2"], ["P L", "3"]] });
  put("D E F", [[176, 200], [156, 320], [290, 320]], { side: [["D E", "4"], ["E F", "5"], ["F D", "6"]] });
  put("M N L", [[362, 225], [340, 285], [460, 305]], { ang: [["N M L", 1, "70°"]], side: [["M N", "2.5"], ["M L", "5"]] });
  put("P Q R", [[540, 200], [498, 320], [600, 320]], { ang: [["P Q R", 1, "70°"]], side: [["P Q", "5"], ["Q R", "10"]] });
  put("A B C", [[78, 434], [22, 490], [116, 490]], { ang: [["B A C", 1, "80°"]], side: [["A B", "2.5"], ["B C", "3"]] });
  put("D E F", [[254, 368], [164, 490], [294, 490]], { ang: [["E F D", 1, "80°"]], side: [["D F", "5"], ["E F", "6"]] });
  put("D E F", [[366, 400], [352, 480], [450, 480]], { ang: [["E D F", 1, "70°"], ["D E F", 1, "80°"]] });
  put("P Q R", [[516, 390], [498, 480], [598, 480]], { ang: [["P Q R", 1, "80°"], ["Q R P", 1, "30°"]] });
  [[140, 180, "(i)"], [478, 180, "(ii)"], [160, 352, "(iii)"], [465, 352, "(iv)"], [160, 525, "(v)"], [465, 525, "(vi)"]].forEach(([x, y, t]) => sb.text(x as number, y as number, t as string, { size: 14 }));
  sb.text(310, 565, "Are the two triangles in each pair similar?", { size: 14, fill: PURPLE });
  return { ...sb.build(), h: 585 };
};
const q15 = (): Scene => {
  const d: Pt = [150, 50], c: Pt = [240, 50], o = [214, 118] as Pt;
  const a: Pt = cross(c, o, [0, 220], [400, 220]), b: Pt = cross(d, o, [0, 220], [400, 220]);
  const sb = new SceneBuilder(420, 260, "Triangle ODC is similar to triangle OBA");
  draw(sb, { p: { A: a, B: b, C: c, D: d, O: o }, s: ["A C", "D B"], dir: { O: "w", A: "s", B: "s", C: "n", D: "n" }, ang: [["O D C", 1, "70°"], ["B O C", 1, "125°"]] });
  sb.line(60, 50, 360, 50, { stroke: INK, sw: 2 }); sb.line(60, 220, 360, 220, { stroke: INK, sw: 2 });
  return sb.build();
};
const q17 = (): Scene => {
  const q: Pt = [40, 200], r: Pt = [330, 200], p: Pt = [185, 90], t = at(q, p, 6, -1), s = at(q, r, 5, 1);
  return scene("T is on QP produced and S is on QR", 380, 240, [{ p: { Q: q, R: r, P: p, T: t, S: s }, s: ["Q T", "Q R", "P R", "P S", "T R"], dir: { Q: "w", R: "e", P: "nw", T: "n", S: "s" }, ang: [["R Q P", 1, "1"], ["P R Q", 1, "2"]] }]);
};
const q18 = (): Scene => {
  const p: Pt = [130, 30], q: Pt = [70, 220], r: Pt = [350, 220], t: Pt = at(q, r, 1, 1), s = at(r, p, 1, 2.1);
  return scene("S is on PR and T is on QR, with angle P = angle RTS", 400, 260, [{ p: { P: p, Q: q, R: r, S: s, T: t }, s: ["P Q", "Q R", "R P", "S T red"], dir: { P: "n", Q: "sw", R: "se", S: "ne", T: "s" }, ang: [["Q P R", 1], ["R T S", 1]] }]);
};
const q19 = (): Scene => {
  const a: Pt = [200, 30], b: Pt = [70, 240], c: Pt = [330, 240], d = at(a, b, 1, 1), e = at(a, c, 1, 1);
  return scene("Triangle ABE is congruent to triangle ACD", 400, 280, [{ p: { A: a, B: b, C: c, D: d, E: e }, s: ["A B", "B C", "C A", "B E", "C D", "D E red"], dir: { A: "n", B: "sw", C: "se", D: "w", E: "e" } }]);
};
const q20 = (): Scene => {
  const a: Pt = [50, 230], b: Pt = [350, 230], c: Pt = [190, 30], e = foot(c, a, b), d = foot(a, b, c), p = cross(a, d, c, e);
  return scene("Altitudes AD and CE meet at P", 400, 270, [{ p: { A: a, B: b, C: c, D: d, E: e, P: p }, s: ["A B", "B C", "C A", "A D red", "C E red"], right: ["C E B", "A D B"], dir: { A: "sw", B: "se", C: "n", D: "ne", E: "s", P: [-13, -8] } }]);
};
const q21 = (): Scene => {
  const a: Pt = [50, 230], b: Pt = [260, 230], c: Pt = [330, 110], d: Pt = [120, 110], e = at(a, d, 1.6, -0.6), f = cross(b, e, c, d);
  return scene("E is on AD produced, and BE cuts CD at F", 390, 270, [{ p: { A: a, B: b, C: c, D: d, E: e, F: f }, s: ["A B", "B C", "C D", "D A", "D E dash", "B E red"], dir: { A: "sw", B: "se", C: "e", D: "w", E: "n", F: "ne" } }]);
};
const q22 = (): Scene => {
  const a: Pt = [40, 200], b: Pt = [230, 200], c: Pt = [230, 40], p: Pt = [310, 200], m = foot(p, a, c);
  return scene("Right triangles ABC and AMP", 360, 240, [{ p: { A: a, B: b, C: c, P: p, M: m }, s: ["A P", "B C", "A C", "M P red"], right: ["A B C", "A M P"], dir: { A: "w", B: "s", C: "n", P: "e", M: "nw" } }]);
};
const q23 = (): Scene => {
  const one = (n: string[], x: Pt, y: Pt, z: Pt): Fig => {
    const ca = Math.hypot(x[0] - z[0], x[1] - z[1]), cb = Math.hypot(y[0] - z[0], y[1] - z[1]);
    return { p: { [n[0]]: x, [n[1]]: y, [n[2]]: z, [n[3]]: at(x, y, ca, cb) }, s: [`${n[0]} ${n[1]}`, `${n[1]} ${n[2]}`, `${n[2]} ${n[0]}`, `${n[2]} ${n[3]} red`], dir: { [n[3]]: "w" } };
  };
  return scene("CD and GH are bisectors of angle C and angle G", 560, 250, [one(["A", "B", "C", "D"], [90, 80], [60, 200], [220, 200]), one(["F", "E", "G", "H"], [340, 32], [298, 204], [522, 204])]);
};
const q24 = (): Scene => {
  const a: Pt = [230, 30], b: Pt = [160, 210], c: Pt = [300, 210], d = mid(b, c), e: Pt = [60, 210], f = foot(e, a, c);
  return scene("AD is perpendicular to BC and EF is perpendicular to AC", 360, 250, [{ p: { A: a, B: b, C: c, D: d, E: e, F: f }, s: ["A B", "A C", "B C", "A D", "E B dash", "E F red"], right: ["A D C", "E F C"], dir: { A: "n", B: "s", C: "s", D: "s", E: "w", F: "ne" } }]);
};
const q26 = (): Scene => {
  const b: Pt = [50, 210], c: Pt = [350, 210], a: Pt = [140, 40];
  const ca2 = (a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2, d: Pt = [c[0] - ca2 / (c[0] - b[0]), 210];
  return scene("D is on BC with angle ADC equal to angle BAC", 400, 250, [{ p: { A: a, B: b, C: c, D: d }, s: ["A B", "B C", "C A", "A D red"], dir: { A: "n", B: "sw", C: "se", D: "s" }, ang: [["B A C", 1], ["A D C", 1]] }]);
};
const q27 = (): Scene => {
  const one = (n: string[], x: Pt, y: Pt, z: Pt): Fig => {
    const m = mid(y, z), ext: Pt = [2 * m[0] - x[0], 2 * m[1] - x[1]];
    return { p: { [n[0]]: x, [n[1]]: y, [n[2]]: z, [n[3]]: m, [n[4]]: ext }, s: [`${n[0]} ${n[1]}`, `${n[1]} ${n[2]}`, `${n[2]} ${n[0]}`, `${n[0]} ${n[4]} red`, `${n[4]} ${n[2]} dashgreen`], dir: { [n[3]]: [-17, -10], [n[4]]: "s", [n[0]]: "n", [n[1]]: "w", [n[2]]: "e" } };
  };
  return scene("AD is produced to E and PM to N", 560, 330, [one(["A", "B", "C", "D", "E"], [110, 80], [50, 170], [210, 170]), one(["P", "Q", "R", "M", "N"], [370, 35], [282, 170], [516, 170])]);
};
const shadows = (): Scene => {
  const sb = new SceneBuilder(500, 260, "A pole and a tower with their shadows at the same time");
  sb.line(60, 110, 60, 200, { stroke: INK, sw: 6 }); sb.line(60, 200, 130, 200, { stroke: GREY, sw: 3 }); sb.line(60, 110, 120, 200, { stroke: ORANGE, sw: 1.8, dash: "6 5" });
  sb.line(250, 40, 250, 200, { stroke: INK, sw: 8 }); sb.line(250, 200, 456, 200, { stroke: GREY, sw: 3 }); sb.line(250, 40, 356.7, 200, { stroke: ORANGE, sw: 1.8, dash: "6 5" });
  sb.text(34, 160, "6 m", { size: 13, fill: BLUE }); sb.text(92, 224, "4 m", { size: 13, fill: BLUE });
  sb.text(224, 125, "h m", { size: 13, fill: BLUE }); sb.text(305, 224, "28 m", { size: 13, fill: BLUE });
  sb.text(94, 250, "Pole"); sb.text(305, 250, "Tower");
  return sb.build();
};

// ── Competition Corner ──
const bisector = (): Scene => {
  const a: Pt = [150, 30], b: Pt = [50, 220], c: Pt = [360, 220];
  const ab = Math.hypot(a[0] - b[0], a[1] - b[1]), ac = Math.hypot(a[0] - c[0], a[1] - c[1]);
  return scene("AD bisects angle A", 400, 260, [{ p: { A: a, B: b, C: c, D: at(b, c, ab, ac) }, s: ["A B", "B C", "C A", "A D red"], dir: { A: "n", B: "sw", C: "se", D: "s" }, ang: [["B A D", 1], ["D A C", 1]] }]);
};
const altitude = (): Scene => {
  const a: Pt = [50, 200], c: Pt = [370, 200], d: Pt = [160, 200], b: Pt = [160, 200 - Math.sqrt(110 * 210)];
  return scene("In a right triangle, BD is the altitude on the hypotenuse", 420, 240, [{ p: { A: a, B: b, C: c, D: d }, s: ["A B", "B C", "C A", "B D red"], right: ["A B C", "B D C"], dir: { A: "sw", B: "n", C: "se", D: "s" } }]);
};
const poles = (): Scene => {
  const a: Pt = [80, 210], b: Pt = [360, 210], p: Pt = [80, 130], q: Pt = [360, 50], x = cross(a, q, b, p);
  const sb = new SceneBuilder(440, 260, "Two poles and the two crossing lines");
  sb.line(a[0], a[1], p[0], p[1], { stroke: INK, sw: 5 }); sb.line(b[0], b[1], q[0], q[1], { stroke: INK, sw: 5 }); sb.line(a[0], a[1], b[0], b[1], { stroke: GREY, sw: 3 });
  sb.line(a[0], a[1], q[0], q[1], { stroke: BLUE, sw: 1.8 }); sb.line(b[0], b[1], p[0], p[1], { stroke: BLUE, sw: 1.8 });
  sb.line(x[0], x[1], x[0], 210, { stroke: RED, sw: 2.2, dash: "6 5" }); sb.circle(x[0], x[1], 4, { fill: RED });
  sb.text(56, 176, "a", { size: 15, fill: BLUE }); sb.text(384, 136, "b", { size: 15, fill: BLUE }); sb.text(x[0] + 16, 196, "h", { size: 15, fill: RED });
  sb.text(220, 244, "Lines join each top to the other foot", { size: 14, fill: PURPLE });
  return sb.build();
};
const midline = (): Scene => {
  const a: Pt = [60, 200], b: Pt = [360, 200], c: Pt = [280, 50], d: Pt = [120, 50];
  return scene("EF joins the mid-points of the non-parallel sides", 420, 240, [{ p: { A: a, B: b, C: c, D: d, E: mid(a, d), F: mid(b, c) }, s: ["A B", "B C", "C D", "D A", "E F red"], dir: { E: "w", F: "e", A: "sw", B: "se", C: "ne", D: "nw" } }]);
};

// ── figures used by the question bank ──
const deFig = (title: string, m: number, n: number, side: Fig["side"]): Scene => scene(title, 420, 290, [{ p: { A, B, C, D: at(A, B, m, n), E: at(A, C, m, n) }, s: ["A B", "B C", "C A", "D E red"], dir: { D: "w", E: "e", A: "n", B: "sw", C: "se" }, side }]);
const tqBpt = (): Scene => deFig("DE is parallel to BC", 2, 3, [["A D", "2 cm"], ["D B", "3 cm"], ["A E", "4 cm"], ["E C", "?"]]);
const tqBptX = (): Scene => deFig("DE is parallel to BC", 2, 1, [["A D", "x"], ["D B", "x − 2"], ["A E", "x + 2"], ["E C", "x − 1"]]);
const tqDe = (): Scene => deFig("DE is parallel to BC", 3, 2, [["A D", "3 cm"], ["D B", "2 cm"], ["D E", "6 cm"], ["B C", "?"]]);
const tqRight = (): Scene => {
  const a: Pt = [50, 200], c: Pt = [375, 200], d = at(a, c, 4, 9), b: Pt = [d[0], 200 - Math.sqrt((d[0] - a[0]) * (c[0] - d[0]))];
  return scene("BD is perpendicular to AC in a right triangle", 430, 245, [{ p: { A: a, B: b, C: c, D: d }, s: ["A B", "B C", "C A", "B D red"], right: ["A B C", "B D C"], dir: { A: "sw", B: "n", C: "se", D: "s" }, side: [["A D", "4 cm"], ["D C", "9 cm"]] }]);
};
const tqTrap = (): Scene => {
  const a: Pt = [130, 50], b: Pt = [250, 50], c: Pt = [300, 230], d: Pt = [120, 230];
  return scene("AB is parallel to DC and the diagonals meet at O", 420, 265, [{ p: { A: a, B: b, C: c, D: d, O: cross(a, c, b, d) }, s: ["A B", "B C", "C D", "D A", "A C blue", "B D green"], dir: { O: [-18, 0], A: "nw", B: "ne", C: "se", D: "sw" }, side: [["A B", "4 cm"], ["D C", "?"]] }]);
};
const tqMirror = (): Scene => {
  const sb = new SceneBuilder(520, 270, "A boy sees the top of a building in a mirror on the ground");
  sb.line(30, 210, 490, 210, { stroke: GREY, sw: 3 });
  sb.line(70, 150, 70, 210, { stroke: GREEN, sw: 6 }); sb.line(430, 45, 430, 210, { stroke: INK, sw: 12 });
  sb.line(70, 150, 116, 210, { stroke: ORANGE, sw: 1.8, dash: "6 5" }); sb.line(116, 210, 430, 45, { stroke: ORANGE, sw: 1.8, dash: "6 5" });
  sb.rect(104, 208, 24, 7, { fill: BLUE });
  sb.text(38, 186, "1.5 m", { size: 13, fill: BLUE }); sb.text(466, 130, "h m", { size: 13, fill: BLUE });
  sb.text(93, 236, "2 m", { size: 13, fill: BLUE }); sb.text(273, 236, "24 m", { size: 13, fill: BLUE });
  sb.text(70, 136, "Boy"); sb.text(116, 258, "Mirror"); sb.text(430, 30, "Building");
  return sb.build();
};
const tqRiver = (): Scene => {
  const sb = new SceneBuilder(460, 300, "Finding the width of a river without crossing it");
  sb.rect(30, 60, 400, 90, { fill: "#dbeafe", stroke: "#dbeafe" });
  draw(sb, { p: { A: [80, 40], B: [80, 180], C: [260, 180], D: [350, 180], E: [350, 250] }, s: ["A B red", "B D", "D E green", "A E dash"], right: ["A B C", "C D E"], dir: { A: "nw", B: "sw", C: "s", D: "ne", E: "se" }, side: [] });
  sb.text(56, 112, "?", { size: 16, fill: RED }); sb.text(170, 202, "20 m", { size: 13, fill: BLUE }); sb.text(305, 164, "10 m", { size: 13, fill: BLUE }); sb.text(388, 220, "12 m", { size: 13, fill: BLUE });
  sb.text(230, 110, "River", { size: 14, fill: BLUE }); sb.text(200, 290, "A is a tree on the far bank", { size: 13, fill: PURPLE });
  return sb.build();
};

const mindMap = (): Scene => mindMapScene("Mind map: Triangles", ["Class X Maths", "Chapter 6", "Triangles"], [
  { n: "1", t: "Similar figures", col: BLUE, tint: "#dbeafe", leaves: ["all circles are similar", "all squares are similar", "congruent means similar too"] },
  { n: "2", t: "Similar polygons", col: RED, tint: "#fee2e2", leaves: ["corresponding angles equal", "sides in the same ratio", "the ratio is the scale factor"] },
  { n: "3", t: "Thales theorem", col: GREEN, tint: "#dcfce7", leaves: ["AD : DB = AE : EC", "AD : AB = AE : AC", "proved with areas"] },
  { n: "4", t: "Converse of BPT", col: PURPLE, tint: "#f3e8ff", leaves: ["AD : DB = AE : EC", "then DE is parallel to BC", "mid-point line is parallel"] },
  { n: "5", t: "Similarity criteria", col: ORANGE, tint: "#ffedd5", leaves: ["AAA or AA", "SSS: all sides proportional", "SAS: angle between the sides"] },
  { n: "6", t: "Order of letters", col: "#0f766e", tint: "#ccfbf1", leaves: ["ABC ~ DEF means A to D", "B to E and C to F", "write ratios in that order"] },
  { n: "7", t: "Matching ratios", col: "#a16207", tint: "#fef9c3", leaves: ["medians", "altitudes", "angle bisectors"] },
  { n: "8", t: "Uses", col: "#be185d", tint: "#fce7f3", leaves: ["shadows and heights", "lamp-post problems", "maps and blueprints"] },
], [
  ["Thales theorem", "DE parallel to BC gives", "AD : DB = AE : EC", GREEN],
  ["AA criterion", "two equal angles are enough", "to make triangles similar", ORANGE],
  ["SAS criterion", "the equal angle must lie", "between the two sides", PURPLE],
]);

export const TRI_DIAGRAMS: Record<string, () => Scene> = {
  tr_figures: figures, tr_quads: quads, tr_notsimilar: notSimilar, tr_rhombus: rhombusSquare,
  tr_bpt: bpt, tr_converse: converse, tr_ex1: ex1, tr_trapezium: trapezium, tr_pst: pst, tr_q4: q4, tr_q6: q6, tr_q7: q7, tr_q8: q8, tr_q9: q9,
  tr_q12: () => diag("ef"), tr_q13: () => diag("oe"),
  tr_aaa: () => pair("Angle A = angle D, angle B = angle E, angle C = angle F", "aaa"), tr_sss: () => pair("Sides of ABC are proportional to sides of DEF", "sss"), tr_sas: () => pair("Angle A = angle D, with the sides around them proportional", "sas"),
  tr_ex4: ex4, tr_ex5: ex5, tr_ex6: ex6, tr_lamp: lamp, tr_ex8: ex8,
  tr_six: six, tr_q15: q15, tr_q16: () => diag("none"), tr_q17: q17, tr_q18: q18, tr_q19: q19, tr_q20: q20, tr_q21: q21, tr_q22: q22, tr_q23: q23, tr_q24: q24,
  tr_q25: () => medians("Medians AD and PM", ["A", "B", "C", "D"], ["P", "Q", "R", "M"]), tr_q26: q26, tr_q27: q27, tr_shadows: shadows,
  tr_bisector: bisector, tr_altitude: altitude, tr_poles: poles, tr_midline: midline, tr_mindmap: mindMap,
  tq_bpt: tqBpt, tq_bptx: tqBptX, tq_de: tqDe, tq_right: tqRight, tq_trap: tqTrap, tq_mirror: tqMirror, tq_river: tqRiver,
};
