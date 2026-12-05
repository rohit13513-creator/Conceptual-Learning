import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { box, INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, LGREY, TEAL, LYELLOW } from "./harmKit";

// Pictures for Class IX Chemistry "Journey Inside the Atom" (NCERT Exploration, Chapter 8): the atomic models,
// the gold foil experiment (with moving alpha particles), shells, isotopes and the mind map.

const PROTON = "#dc2626", NEUTRON = "#94a3b8", ELECTRON = "#2563eb", GOLD = "#d4a017", SCREEN = "#2dd4bf", LEAD = "#475569", ALPHA = "#ea580c";

const f1 = (n: number) => Math.round(n * 10) / 10;
const pathOf = (pts: Pt[]) => "M " + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L ");
const lengthOf = (pts: Pt[]) => pts.reduce((t, p, i) => (i ? t + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);

/** a smooth curve through four control points, as a list of points */
function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n = 24): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, m = 1 - t;
    out.push([m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]);
  }
  return out;
}
const route = (sb: SceneBuilder, pts: Pt[], stroke: string, sw = 1.8) => sb.blob(pathOf(pts), pts, { stroke, sw });
/** a small arrowhead at point `at`, pointing the way the path is going there */
function head(sb: SceneBuilder, from: Pt, at: Pt, col: string, s = 8) {
  const L = Math.hypot(at[0] - from[0], at[1] - from[1]) || 1, ux = (at[0] - from[0]) / L, uy = (at[1] - from[1]) / L;
  const bx = at[0] - ux * s, by = at[1] - uy * s;
  sb.poly([at, [bx - uy * s * 0.55, by + ux * s * 0.55], [bx + uy * s * 0.55, by - ux * s * 0.55]], { fill: col, close: true, decor: true });
}
const dot = (sb: SceneBuilder, x: number, y: number, col = ELECTRON, r = 4) => sb.circle(x, y, r, { fill: col });

/** an atom drawn as a nucleus with shells; shells = electrons in K, L, M, N */
function atom(sb: SceneBuilder, cx: number, cy: number, label: string, shells: number[], o: { r0?: number; dr?: number; nr?: number; e?: number; size?: number; nucleus?: string } = {}) {
  const r0 = o.r0 ?? 24, dr = o.dr ?? 14, nr = o.nr ?? 14;
  sb.circle(cx, cy, nr, { fill: o.nucleus ?? "#b91c1c" });
  if (label) sb.text(cx, cy + (o.size ?? 12) * 0.36, label, { size: o.size ?? 12, fill: "#ffffff" });
  shells.forEach((n, k) => {
    const r = r0 + k * dr;
    sb.circle(cx, cy, r, { stroke: "#94a3b8", sw: 1.3 });
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2 + k * 0.35;
      dot(sb, cx + r * Math.cos(a), cy + r * Math.sin(a), ELECTRON, o.e ?? 3.6);
    }
  });
}

/** a nucleus packed with protons (red) and neutrons (grey), mixed evenly */
function cluster(sb: SceneBuilder, cx: number, cy: number, p: number, n: number, r = 6) {
  const total = p + n;
  const kinds: string[] = [];
  let usedP = 0;
  for (let i = 0; i < total; i++) {
    const wantP = Math.round(((i + 1) * p) / total);
    if (wantP > usedP) { kinds.push(PROTON); usedP++; } else kinds.push(NEUTRON);
  }
  kinds.forEach((col, i) => {
    const d = total === 1 ? 0 : r * 1.25 * Math.sqrt(i), a = i * 2.399963;
    sb.circle(cx + d * Math.cos(a), cy + d * Math.sin(a), r, { fill: col });
  });
}

// ── history and early models ──
function timeline(): Scene {
  const sb = new SceneBuilder(560, 560, "How the model of the atom changed");
  const rows: [string, string, string, string, string][] = [
    ["Dalton, 1808", "A solid ball that", "cannot be divided", LGREY, GREY],
    ["Thomson, 1897", "Positive sphere with", "electrons stuck in it", LORANGE, ORANGE],
    ["Rutherford, 1911", "Tiny nucleus,", "mostly empty space", LRED, RED],
    ["Bohr, 1913", "Electrons in fixed", "energy levels", LBLUE, BLUE],
    ["Modern model", "Electrons described", "as an electron cloud", LPURPLE, PURPLE],
  ];
  rows.forEach(([who, a, b, fill, stroke], i) => {
    const y = 12 + i * 110, cy = y + 40;
    if (i === 0) sb.circle(80, cy, 28, { fill: "#64748b" });
    if (i === 1) { sb.circle(80, cy, 32, { fill: "#fdba74" }); [[-14, -10], [10, -16], [16, 8], [-6, 14], [-18, 8], [2, -2]].forEach(([dx, dy]) => dot(sb, 80 + dx, cy + dy)); }
    if (i === 2) { sb.circle(80, cy, 34, { stroke: GREY, sw: 1.2, dash: "3 4" }); sb.circle(80, cy, 6, { fill: PROTON }); dot(sb, 80 + 34, cy); dot(sb, 80 - 24, cy - 24); dot(sb, 80 - 12, cy + 32); }
    if (i === 3) atom(sb, 80, cy, "", [2, 5], { r0: 18, dr: 16, nr: 8 });
    if (i === 4) { [36, 28, 20].forEach((r, k) => sb.circle(80, cy, r, { fill: ["#ede9fe", "#ddd6fe", "#c4b5fd"][k] })); sb.circle(80, cy, 6, { fill: PROTON }); }
    box(sb, 190, y + 4, 350, 72, [who, a + " " + b], { fill, stroke, size: 15 });
    if (i < rows.length - 1) sb.arrow(365, y + 78, 365, y + 112, { stroke: GREY });
  });
  return sb.build();
}

function cathode(): Scene {
  const sb = new SceneBuilder(560, 280, "Cathode ray tube: the rays bend towards the positive plate");
  sb.rect(60, 92, 440, 96, { rx: 44, fill: "none", stroke: "#64748b", sw: 2.2 });
  sb.rect(92, 112, 10, 56, { fill: "#334155" });
  sb.rect(170, 112, 8, 22, { fill: "#334155" });
  sb.rect(170, 146, 8, 22, { fill: "#334155" });
  sb.rect(270, 104, 130, 9, { fill: "#dc2626" });
  sb.rect(270, 167, 130, 9, { fill: "#2563eb" });
  const beam: Pt[] = [[102, 140], [270, 140], ...bez([270, 140], [330, 140], [370, 134], [420, 122]).slice(1), [478, 108]];
  route(sb, beam, "#16a34a", 2.6);
  head(sb, [200, 140], [232, 140], "#16a34a");
  dot(sb, 478, 108, "#facc15", 7);
  [0, 1, 2].forEach((i) => sb.mover(pathOf(beam), { r: 4, fill: "#15803d", dur: 2.4, delay: i * 0.8 }));
  sb.text(86, 68, "Cathode (−)", { size: 13 });
  sb.text(196, 68, "Anode (+)", { size: 13 });
  sb.text(335, 68, "Positive plate", { size: 13, fill: RED });
  sb.text(335, 212, "Negative plate", { size: 13, fill: BLUE });
  sb.text(150, 212, "Cathode rays", { size: 13, fill: GREEN });
  sb.text(486, 74, "Glowing spot", { size: 12.5 });
  sb.text(280, 244, "The rays bend towards the + plate, so they are negatively charged", { size: 13, fill: INK });
  sb.text(280, 266, "These particles are electrons", { size: 13, fill: GREEN });
  return sb.build();
}

function thomson(): Scene {
  const sb = new SceneBuilder(560, 270, "Thomson’s model and the watermelon comparison");
  sb.circle(140, 112, 92, { fill: "#fecaca" });
  [[-52, -38], [8, -60], [54, -28], [-18, -8], [34, 20], [-58, 24], [-8, 48], [56, 52]].forEach(([dx, dy]) => {
    sb.circle(140 + dx, 112 + dy, 10, { fill: ELECTRON });
    sb.text(140 + dx, 112 + dy + 4.5, "−", { size: 14, fill: "#ffffff" });
  });
  [[-30, -34], [24, -22], [-44, 4], [12, 6], [20, 62], [-34, 46]].forEach(([dx, dy]) => sb.text(140 + dx, 112 + dy + 5, "+", { size: 16, fill: "#b91c1c" }));
  sb.text(140, 232, "Positive sphere (+)", { size: 13, fill: RED });
  sb.text(140, 254, "with electrons (−) in it", { size: 13, fill: BLUE });
  sb.circle(420, 112, 92, { fill: "#15803d" });
  sb.circle(420, 112, 82, { fill: "#dcfce7" });
  sb.circle(420, 112, 74, { fill: "#f87171" });
  [[-42, -22], [6, -50], [40, -14], [-14, -4], [26, 22], [-46, 24], [-2, 44], [38, 44]].forEach(([dx, dy]) => sb.ellipse(420 + dx, 112 + dy, 4, 7, { fill: "#1f2937" }));
  sb.text(420, 232, "Red part: positive charge", { size: 13, fill: RED });
  sb.text(420, 254, "Seeds: electrons", { size: 13, fill: INK });
  return sb.build();
}

// ── gold foil experiment ──
function goldSetup(): Scene {
  const sb = new SceneBuilder(660, 420, "Gold foil experiment: the dots show the alpha particles moving");
  const O: Pt = [300, 210], R = 170, FX = 300;
  // circular screen, open on the left where the beam comes in
  const arc: Pt[] = [];
  for (let i = 0; i <= 72; i++) { const a = ((145 - (i / 72) * 290) * Math.PI) / 180; arc.push([O[0] + R * Math.cos(a), O[1] - R * Math.sin(a)]); }
  route(sb, arc, SCREEN, 7);
  // source in a lead box
  sb.rect(22, 146, 70, 128, { rx: 6, fill: LEAD });
  sb.rect(68, 162, 24, 96, { fill: "#ef4444" });
  // lead plate with a slit
  sb.rect(128, 112, 14, 48, { fill: LEAD });
  sb.rect(128, 260, 14, 48, { fill: LEAD });
  // gold foil
  sb.rect(FX - 4, 130, 8, 160, { fill: GOLD });

  const ys = Array.from({ length: 10 }, (_v, i) => 169 + i * 9);
  const toScreen = (from: Pt, deg: number): Pt => {
    const dx = Math.cos((deg * Math.PI) / 180), dy = -Math.sin((deg * Math.PI) / 180);
    const px = from[0] - O[0], py = from[1] - O[1];
    const b = px * dx + py * dy, t = -b + Math.sqrt(b * b - (px * px + py * py - R * R));
    return [from[0] + t * dx, from[1] + t * dy];
  };
  // the angle each of the ten leaves the foil at: 5 straight, 2 small, 2 large, 1 back
  const turn: [number, string][] = [[58, PURPLE], [22, BLUE], [0, ALPHA], [0, ALPHA], [134, RED], [0, ALPHA], [0, ALPHA], [0, ALPHA], [-22, BLUE], [-58, PURPLE]];
  ys.forEach((y, i) => {
    const [deg, col] = turn[i];
    const hit: Pt = [FX, y];
    const end = toScreen(hit, deg);
    const pts: Pt[] = [[92, y], hit, end];
    route(sb, [[92, y], hit], ALPHA, 1.4);
    route(sb, [hit, end], col, i === 4 ? 2.4 : 1.8);
    head(sb, [92, y], [230, y], ALPHA, 7);
    head(sb, hit, [hit[0] + (end[0] - hit[0]) * 0.72, hit[1] + (end[1] - hit[1]) * 0.72], col, 8);
    dot(sb, end[0], end[1], "#facc15", 5.5);
    const dur = f1(lengthOf(pts) / 105);
    sb.mover(pathOf(pts), { r: 4.2, fill: col, dur, delay: f1((i * 0.73) % dur) });
  });

  sb.text(68, 294, "Lead box with", { size: 12.5 });
  sb.text(68, 311, "radioactive source", { size: 12.5 });
  sb.text(122, 332, "Lead plate", { size: 12.5 });
  sb.text(122, 349, "with a slit", { size: 12.5 });
  sb.text(212, 284, "10 α-particles", { size: 12.5, fill: ALPHA });
  sb.text(278, 322, "Thin gold foil", { size: 12.5, fill: "#92400e" });
  sb.text(172, 76, "1 bounces back", { size: 13, fill: RED, anchor: "end" });
  sb.text(392, 24, "2 turn through", { size: 13, fill: PURPLE, anchor: "start" });
  sb.text(392, 42, "large angles", { size: 13, fill: PURPLE, anchor: "start" });
  sb.text(472, 106, "2 turn through", { size: 13, fill: BLUE, anchor: "start" });
  sb.text(472, 123, "small angles", { size: 13, fill: BLUE, anchor: "start" });
  sb.text(486, 206, "5 pass straight", { size: 13, fill: ALPHA, anchor: "start" });
  sb.text(486, 223, "(not turned)", { size: 13, fill: ALPHA, anchor: "start" });
  sb.text(434, 380, "Zinc sulphide screen:", { size: 12.5, fill: TEAL, anchor: "start" });
  sb.text(434, 397, "a flash at every hit", { size: 12.5, fill: TEAL, anchor: "start" });
  return sb.build();
}

function goldFoilInside(): Scene {
  const sb = new SceneBuilder(560, 400, "Inside the foil: only particles that come near a nucleus are turned");
  sb.rect(150, 40, 260, 316, { rx: 10, fill: LYELLOW });
  const nuclei: Pt[] = [];
  [200, 280, 360].forEach((x) => [88, 198, 308].forEach((y) => nuclei.push([x, y])));
  nuclei.forEach(([x, y]) => { sb.circle(x, y, 36, { stroke: "#eab308", sw: 1.1, dash: "4 5" }); sb.circle(x, y, 7, { fill: PROTON }); sb.text(x, y + 4.5, "+", { size: 12, fill: "#ffffff" }); });
  const paths: [Pt[], string][] = [
    [[[40, 48], [530, 48]], ALPHA],
    [[[40, 143], [530, 143]], ALPHA],
    [[[40, 348], [530, 348]], ALPHA],
    // passes close below the middle left nucleus and is turned down
    [[[40, 214], [158, 214], ...bez([158, 214], [188, 214], [204, 219], [236, 230]).slice(1), [520, 330]], PURPLE],
    // heads straight at a nucleus and comes back
    [[[40, 88], [164, 88], ...bez([164, 88], [194, 88], [196, 103], [168, 104]).slice(1), [40, 126]], RED],
  ];
  paths.forEach(([pts, col], i) => {
    route(sb, pts, col, i === 4 ? 2.4 : 1.9);
    head(sb, pts[0], [pts[0][0] + 70, pts[0][1]], col, 9);
    if (i < 3) head(sb, [440, pts[0][1]], [528, pts[0][1]], col, 9);
    else head(sb, pts[pts.length - 2], pts[pts.length - 1], col, 9);
    const dur = f1(lengthOf(pts) / 120);
    sb.mover(pathOf(pts), { r: 5, fill: col, dur, delay: f1((i * 0.9) % dur) });
  });
  sb.text(76, 182, "α-particles", { size: 13, fill: ALPHA });
  sb.text(280, 22, "Gold foil, many atoms thick", { size: 13, fill: "#92400e" });
  sb.text(480, 74, "Pass through", { size: 12.5, fill: ALPHA });
  sb.text(480, 92, "empty space", { size: 12.5, fill: ALPHA });
  sb.text(478, 262, "Turned aside", { size: 12.5, fill: PURPLE });
  sb.text(76, 70, "Bounces back", { size: 12.5, fill: RED });
  return sb.build();
}

function goldAtom(): Scene {
  const sb = new SceneBuilder(580, 356, "What happens to alpha particles near one gold atom");
  const N: Pt = [258, 175];
  sb.circle(N[0], N[1], 108, { stroke: "#94a3b8", sw: 1.4, dash: "6 6" });
  sb.circle(N[0], N[1], 10, { fill: PROTON });
  const mirror = (pts: Pt[]) => pts.map(([x, y]) => [x, 2 * N[1] - y] as Pt);
  const far: Pt[] = [[20, 40], [420, 40]];
  const mid: Pt[] = [[20, 92], [170, 92], ...bez([170, 92], [240, 92], [330, 82], [420, 72]).slice(1)];
  const near: Pt[] = [[20, 138], [160, 138], ...bez([160, 138], [236, 138], [262, 126], [420, 96]).slice(1)];
  const headOn: Pt[] = [[20, 167], [212, 167], ...bez([212, 167], [248, 167], [248, 183], [212, 183]).slice(1), [20, 183]];
  const all: [Pt[], string][] = [[far, ALPHA], [mid, ALPHA], [near, PURPLE], [headOn, RED], [mirror(near), PURPLE], [mirror(mid), ALPHA], [mirror(far), ALPHA]];
  all.forEach(([pts, col], i) => {
    route(sb, pts, col, 2);
    head(sb, [40, pts[0][1]], [92, pts[0][1]], col, 9);
    const dur = f1(lengthOf(pts) / 110);
    sb.mover(pathOf(pts), { r: 5, fill: col, dur, delay: f1((i * 0.55) % dur) });
  });
  head(sb, [150, 183], [112, 183], RED, 9);
  sb.line(272, 175, 372, 175, { stroke: PROTON, sw: 1.2 });
  sb.text(378, 179, "Nucleus (+)", { size: 13, fill: RED, anchor: "start" });
  sb.text(20, 24, "α-particles", { size: 13.5, fill: ALPHA, anchor: "start" });
  sb.text(430, 30, "Far from nucleus:", { size: 12.5, fill: ALPHA, anchor: "start" });
  sb.text(430, 47, "almost straight", { size: 12.5, fill: ALPHA, anchor: "start" });
  sb.text(430, 96, "Close: pushed", { size: 12.5, fill: PURPLE, anchor: "start" });
  sb.text(430, 113, "away, turned", { size: 12.5, fill: PURPLE, anchor: "start" });
  sb.text(20, 201, "Head-on: returns", { size: 12.5, fill: RED, anchor: "start" });
  sb.text(258, 340, "One gold atom (mostly empty space)", { size: 13, fill: GREY });
  return sb.build();
}

function goldExpect(): Scene {
  const sb = new SceneBuilder(560, 300, "What was expected, and what was seen");
  sb.text(140, 22, "Expected (Thomson)", { size: 14, fill: ORANGE });
  sb.text(420, 22, "Seen (Rutherford)", { size: 14, fill: RED });
  sb.circle(140, 150, 80, { fill: "#fed7aa" });
  [[-40, -30], [20, -52], [44, 4], [-10, 30], [-50, 28], [26, 44]].forEach(([dx, dy]) => dot(sb, 140 + dx, 150 + dy));
  [100, 130, 160, 190].forEach((y, i) => {
    sb.arrow(34, y, 252, y, { stroke: ALPHA });
    sb.mover(pathOf([[34, y], [244, y]]), { r: 4.5, fill: ALPHA, dur: 2, delay: i * 0.45 });
  });
  sb.circle(420, 150, 80, { fill: "#f8fafc" });
  sb.circle(420, 150, 9, { fill: PROTON });
  const seen: [Pt[], string][] = [
    [[[314, 94], [532, 94]], ALPHA],
    [[[314, 128], [388, 128], ...bez([388, 128], [420, 128], [440, 112], [468, 78]).slice(1), [486, 56]], PURPLE],
    [[[314, 150], [398, 150], ...bez([398, 150], [416, 150], [414, 162], [396, 164]).slice(1), [314, 176]], RED],
    [[[314, 206], [532, 206]], ALPHA],
  ];
  seen.forEach(([pts, col], i) => {
    route(sb, pts, col, 1.9);
    head(sb, pts[pts.length - 2], pts[pts.length - 1], col, 9);
    const dur = f1(lengthOf(pts) / 110);
    sb.mover(pathOf(pts), { r: 4.5, fill: col, dur, delay: f1((i * 0.5) % dur) });
  });
  sb.text(140, 262, "All pass through,", { size: 13, fill: INK });
  sb.text(140, 280, "hardly turned", { size: 13, fill: INK });
  sb.text(420, 262, "Most pass, some turn,", { size: 13, fill: INK });
  sb.text(420, 280, "very few come back", { size: 13, fill: INK });
  return sb.build();
}

// ── Rutherford and Bohr ──
function planetary(): Scene {
  const sb = new SceneBuilder(460, 300, "Rutherford’s planetary model");
  const cx = 170, cy = 150;
  [58, 104].forEach((r) => sb.circle(cx, cy, r, { stroke: "#94a3b8", sw: 1.4 }));
  sb.circle(cx, cy, 18, { fill: "#b91c1c" });
  sb.text(cx, cy + 6, "+", { size: 18, fill: "#ffffff" });
  const orbit = (r: number) => `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r}`;
  [[58, 0, 3], [58, 1.5, 3], [104, 0, 5.4], [104, 1.8, 5.4], [104, 3.6, 5.4]].forEach(([r, delay, dur]) => sb.mover(orbit(r), { r: 5.5, fill: ELECTRON, dur, delay }));
  sb.line(188, 146, 300, 90, { stroke: RED, sw: 1.2 });
  sb.text(306, 82, "Nucleus: tiny, dense,", { size: 12.5, fill: RED, anchor: "start" });
  sb.text(306, 99, "positively charged", { size: 12.5, fill: RED, anchor: "start" });
  sb.text(306, 152, "Electrons circle it", { size: 12.5, fill: BLUE, anchor: "start" });
  sb.text(306, 169, "like planets", { size: 12.5, fill: BLUE, anchor: "start" });
  sb.text(306, 222, "Most of the atom", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(306, 239, "is empty space", { size: 12.5, fill: INK, anchor: "start" });
  return sb.build();
}

function spiral(): Scene {
  const sb = new SceneBuilder(440, 300, "The problem: a moving electron should lose energy and spiral inwards");
  const cx = 150, cy = 150;
  const pts: Pt[] = [];
  for (let i = 0; i <= 220; i++) { const t = i / 220, a = t * Math.PI * 6, r = 122 - 102 * t; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  route(sb, pts, ELECTRON, 1.6);
  head(sb, pts[198], pts[204], ELECTRON, 9);
  sb.circle(cx, cy, 14, { fill: "#b91c1c" });
  sb.text(cx, cy + 5.5, "+", { size: 16, fill: "#ffffff" });
  sb.mover(pathOf(pts), { r: 6, fill: ELECTRON, dur: 5 });
  sb.text(290, 92, "The electron", { size: 13, anchor: "start" });
  sb.text(290, 110, "keeps turning,", { size: 13, anchor: "start" });
  sb.text(290, 128, "so it accelerates", { size: 13, anchor: "start" });
  sb.text(290, 172, "It should fall into", { size: 13, fill: RED, anchor: "start" });
  sb.text(290, 190, "the nucleus", { size: 13, fill: RED, anchor: "start" });
  sb.text(290, 232, "But real atoms", { size: 13, fill: GREEN, anchor: "start" });
  sb.text(290, 250, "are stable", { size: 13, fill: GREEN, anchor: "start" });
  return sb.build();
}

function shells(): Scene {
  const sb = new SceneBuilder(500, 330, "Bohr’s shells (energy levels)");
  const cx = 160, cy = 165;
  [44, 74, 104, 134].forEach((r) => sb.circle(cx, cy, r, { stroke: BLUE, sw: 1.8 }));
  sb.circle(cx, cy, 24, { fill: "#b91c1c" });
  sb.text(cx, cy + 4, "Nucleus", { size: 10.5, fill: "#ffffff" });
  const names = ["K (n = 1)", "L (n = 2)", "M (n = 3)", "N (n = 4)"];
  [44, 74, 104, 134].forEach((r, i) => {
    const a = (-(58 - i * 3) * Math.PI) / 180, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
    const ty = 116 - i * 30; // outermost shell is labelled highest, so the pointers do not cross
    dot(sb, x, y, BLUE, 5);
    sb.line(x + 3, y - 3, 330, ty - 4, { stroke: "#94a3b8", sw: 1, decor: true });
    sb.text(338, ty, names[i], { size: 13.5, fill: BLUE, anchor: "start" });
  });
  sb.arrow(330, 186, 474, 186, { stroke: RED });
  sb.text(402, 176, "Moving outwards", { size: 12.5, fill: RED });
  sb.text(402, 210, "energy increases", { size: 12.5, fill: RED });
  sb.text(402, 258, "K: nearest,", { size: 12.5, fill: GREEN });
  sb.text(402, 276, "least energy", { size: 12.5, fill: GREEN });
  return sb.build();
}

function lithium(): Scene {
  const sb = new SceneBuilder(500, 280, "A lithium atom: 3 protons, 4 neutrons, 3 electrons");
  const cx = 150, cy = 140;
  [62, 104].forEach((r) => sb.circle(cx, cy, r, { stroke: "#94a3b8", sw: 1.4 }));
  cluster(sb, cx, cy, 3, 4, 8.5);
  dot(sb, cx - 62, cy, ELECTRON, 6); dot(sb, cx + 62, cy, ELECTRON, 6); dot(sb, cx, cy - 104, ELECTRON, 6);
  dot(sb, 300, 70, PROTON, 8); sb.text(316, 75, "Proton (+): 3", { size: 13.5, anchor: "start" });
  dot(sb, 300, 104, NEUTRON, 8); sb.text(316, 109, "Neutron (0): 4", { size: 13.5, anchor: "start" });
  dot(sb, 300, 138, ELECTRON, 6); sb.text(316, 143, "Electron (−): 3", { size: 13.5, anchor: "start" });
  sb.text(300, 188, "Atomic number Z = 3", { size: 13.5, fill: RED, anchor: "start" });
  sb.text(300, 212, "Mass number A = 7", { size: 13.5, fill: BLUE, anchor: "start" });
  sb.text(300, 236, "Nucleons = 3 + 4 = 7", { size: 13.5, fill: INK, anchor: "start" });
  return sb.build();
}

function notation(): Scene {
  const sb = new SceneBuilder(500, 220, "Writing an atom: mass number on top, atomic number below");
  sb.text(250, 140, "Na", { size: 76, anchor: "start" });
  sb.text(246, 100, "23", { size: 30, fill: BLUE, anchor: "end" });
  sb.text(246, 140, "11", { size: 30, fill: RED, anchor: "end" });
  sb.arrow(150, 72, 208, 88, { stroke: BLUE });
  sb.arrow(150, 150, 208, 132, { stroke: RED });
  sb.text(82, 62, "Mass number A", { size: 13.5, fill: BLUE });
  sb.text(82, 80, "(protons + neutrons)", { size: 12, fill: BLUE, bold: false });
  sb.text(82, 160, "Atomic number Z", { size: 13.5, fill: RED });
  sb.text(82, 178, "(protons)", { size: 12, fill: RED, bold: false });
  sb.arrow(412, 114, 364, 114, { stroke: GREY });
  sb.text(446, 112, "Symbol", { size: 13.5 });
  sb.text(446, 130, "of element", { size: 12, bold: false });
  sb.text(250, 206, "Neutrons = A − Z = 23 − 11 = 12", { size: 13.5, fill: GREEN });
  return sb.build();
}

// ── electrons in shells ──
function shellExamples(): Scene {
  const sb = new SceneBuilder(500, 420, "Filling the shells of four atoms");
  const set: [string, string, number[]][] = [["Na", "Sodium: 2, 8, 1", [2, 8, 1]], ["Mg", "Magnesium: 2, 8, 2", [2, 8, 2]], ["O", "Oxygen: 2, 6", [2, 6]], ["Cl", "Chlorine: 2, 8, 7", [2, 8, 7]]];
  set.forEach(([sym, name, sh], i) => {
    const cx = 125 + (i % 2) * 250, cy = 95 + Math.floor(i / 2) * 210;
    atom(sb, cx, cy, sym, sh, { r0: 32, dr: 22, nr: 18, e: 4.4, size: 14 });
    sb.text(cx, cy + 100, name, { size: 13.5 });
  });
  return sb.build();
}

const FIRST20: [string, number[]][] = [["H", [1]], ["He", [2]], ["Li", [2, 1]], ["Be", [2, 2]], ["B", [2, 3]], ["C", [2, 4]], ["N", [2, 5]], ["O", [2, 6]], ["F", [2, 7]], ["Ne", [2, 8]], ["Na", [2, 8, 1]], ["Mg", [2, 8, 2]], ["Al", [2, 8, 3]], ["Si", [2, 8, 4]], ["P", [2, 8, 5]], ["S", [2, 8, 6]], ["Cl", [2, 8, 7]], ["Ar", [2, 8, 8]], ["K", [2, 8, 8, 1]], ["Ca", [2, 8, 8, 2]]];
function first20(): Scene {
  const sb = new SceneBuilder(480, 660, "Electrons in the shells of the first twenty elements");
  FIRST20.forEach(([sym, sh], i) => {
    const cx = 60 + (i % 4) * 120, cy = 60 + Math.floor(i / 4) * 132;
    atom(sb, cx, cy, sym, sh, { r0: 19, dr: 9.5, nr: 12, e: 2.8, size: 11.5 });
    sb.text(cx, cy + 64, `${i + 1}:  ${sh.join(", ")}`, { size: 12 });
  });
  return sb.build();
}

function lettered(caption: string, set: number[][]): Scene {
  const sb = new SceneBuilder(500, 150, caption);
  set.forEach((sh, i) => {
    const cx = 65 + i * 123;
    atom(sb, cx, 66, "", sh, { r0: 22, dr: 17, nr: 8, e: 4 });
    sb.text(cx, 142, `(${"abcd"[i]})`, { size: 13.5 });
  });
  return sb.build();
}
const qFour = () => lettered("Four atoms, (a) to (d)", [[2, 1], [2, 5], [2, 8, 3], [2, 7]]);
const qFourMore = () => lettered("Four atoms, (a) to (d)", [[2, 8, 1], [2, 6], [2, 8, 8], [2, 8, 7]]);
function single(sh: number[], name = "X"): Scene {
  const sb = new SceneBuilder(240, 180, `An atom of element ${name}`);
  atom(sb, 120, 90, name, sh, { r0: 28, dr: 20, nr: 16, e: 4.4, size: 13 });
  return sb.build();
}
const qX = () => single([2, 8, 2]);
const qY = () => single([2, 8, 6], "Y");

// ── isotopes and isobars ──
function nuclide(sb: SceneBuilder, cx: number, cy: number, p: number, n: number, e: number[], r = 6.5) {
  const rs = e.map((_v, k) => 46 + k * 20);
  rs.forEach((rr) => sb.circle(cx, cy, rr, { stroke: "#94a3b8", sw: 1.3 }));
  cluster(sb, cx, cy, p, n, r);
  e.forEach((count, k) => {
    for (let i = 0; i < count; i++) { const a = -Math.PI / 2 + (i / count) * Math.PI * 2 + k * 0.35; dot(sb, cx + rs[k] * Math.cos(a), cy + rs[k] * Math.sin(a), ELECTRON, 4.4); }
  });
}
function hydrogenIsotopes(): Scene {
  const sb = new SceneBuilder(540, 250, "The three isotopes of hydrogen");
  const set: [string, string, number][] = [["Protium  ⟮1¦1⟯H", "1 proton, 0 neutrons", 0], ["Deuterium  ⟮2¦1⟯H", "1 proton, 1 neutron", 1], ["Tritium  ⟮3¦1⟯H", "1 proton, 2 neutrons", 2]];
  set.forEach(([name, line, n], i) => {
    const cx = 90 + i * 180;
    nuclide(sb, cx, 78, 1, n, [1], 8);
    sb.text(cx, 168, name, { size: 17 });
    sb.text(cx, 204, line, { size: 12.5, bold: false });
  });
  sb.text(270, 238, "Same atomic number 1, different mass numbers", { size: 13.5, fill: GREEN });
  return sb.build();
}
function carbonIsotopes(): Scene {
  const sb = new SceneBuilder(540, 292, "Two isotopes of carbon");
  [[6, "⟮12¦6⟯C", "6 protons, 6 neutrons"], [8, "⟮14¦6⟯C", "6 protons, 8 neutrons"]].forEach(([n, name, line], i) => {
    const cx = 135 + i * 270;
    nuclide(sb, cx, 100, 6, n as number, [2, 4], 6);
    sb.text(cx, 204, name as string, { size: 20 });
    sb.text(cx, 242, line as string, { size: 13 });
  });
  sb.text(270, 278, "Both have 6 electrons: their chemical behaviour is the same", { size: 13.5, fill: GREEN });
  return sb.build();
}
function family(): Scene {
  const sb = new SceneBuilder(560, 270, "Isotopes, isobars and isotones");
  const cols: [string, string, string, string, string, string, string][] = [
    ["Isotopes", "Same Z", "Different A", "⟮35¦17⟯Cl", "⟮37¦17⟯Cl", LBLUE, BLUE],
    ["Isobars", "Same A", "Different Z", "⟮40¦18⟯Ar", "⟮40¦20⟯Ca", LORANGE, ORANGE],
    ["Isotones", "Same neutrons", "Different Z", "⟮14¦6⟯C", "⟮16¦8⟯O", LPURPLE, PURPLE],
  ];
  cols.forEach(([t, a, b, x, y, fill, stroke], i) => {
    const px = 10 + i * 185;
    sb.rect(px, 10, 170, 250, { rx: 14, fill, stroke, sw: 2 });
    sb.text(px + 85, 40, t, { size: 17, fill: stroke });
    sb.text(px + 85, 74, a, { size: 13.5 });
    sb.text(px + 85, 96, b, { size: 13.5 });
    sb.text(px + 85, 146, x, { size: 26 });
    sb.text(px + 85, 200, y, { size: 26 });
    sb.text(px + 85, 240, ["18 and 20 neutrons", "22 and 20 neutrons", "8 neutrons each"][i], { size: 12, bold: false });
  });
  return sb.build();
}

// ── mind map ──
function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Journey Inside the Atom: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Early models", col: "#b91c1c", tint: "#fee2e2", leaves: ["Dalton: indivisible atom", "Cathode rays: electrons", "Thomson: plum pudding"] },
    { n: "2", t: "Gold foil", col: "#b45309", tint: "#fef3c7", leaves: ["Most α pass straight", "Few turn or come back", "So: a tiny dense nucleus"] },
    { n: "3", t: "Bohr’s model", col: "#2563eb", tint: "#dbeafe", leaves: ["Fixed shells K, L, M, N", "No energy lost in a shell", "Jump: energy in or out"] },
    { n: "4", t: "Particles", col: "#0f766e", tint: "#ccfbf1", leaves: ["Electron: charge −1", "Proton: charge +1", "Neutron: no charge"] },
    { n: "5", t: "Z, A and symbols", col: "#15803d", tint: "#dcfce7", leaves: ["Z = number of protons", "A = protons + neutrons", "Neutrons = A − Z"] },
    { n: "6", t: "Electrons in shells", col: "#7c3aed", tint: "#ede9fe", leaves: ["A shell holds 2n^{2}", "Outermost: at most 8", "Fill K, then L, then M"] },
    { n: "7", t: "Valency", col: "#c2410c", tint: "#ffedd5", leaves: ["1 to 4 outer: same number", "5 to 7 outer: 8 minus it", "Full shell: valency 0"] },
    { n: "8", t: "Same and different", col: "#a21caf", tint: "#fae8ff", leaves: ["Isotopes: same Z", "Isobars: same A", "Isotones: same neutrons"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 12, "THE ATOM", { size: 26, fill: "#ffffff" }); sb.text(cx, cy + 22, "inside it", { size: 19, fill: "#fbbf24" });
  const slots = [110, 300, 490, 680];
  const pw = 232, ph = 44, lw = 272, lh = 32, gap = 9, off = 300;
  brs.forEach((b, i) => {
    const rt = i < 4;
    const my = rt ? slots[i] : slots[7 - i];
    const mx = rt ? cx + off : cx - off;
    const an = Math.atan2(my - cy, mx - cx);
    const sx = cx + Math.cos(an) * 104, sy = cy + Math.sin(an) * 104;
    const ex = rt ? mx - pw / 2 : mx + pw / 2, ey = my;
    const limb = bez([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], 28);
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
    ["Neutral atom", "electrons = protons = Z", "ion: electrons = Z − charge", "#2563eb"],
    ["Counting neutrons", "neutrons = A − Z", "A is always a whole number", "#b45309"],
    ["Average atomic mass", "each mass × its percentage,", "added, then divided by 100", "#7c3aed"],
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

export const ATOM_DIAGRAMS: Record<string, () => Scene> = {
  at_timeline: timeline,
  at_cathode: cathode,
  at_thomson: thomson,
  at_gold_setup: goldSetup,
  at_gold_atom: goldAtom,
  at_gold_inside: goldFoilInside,
  at_gold_expect: goldExpect,
  at_planetary: planetary,
  at_spiral: spiral,
  at_shells: shells,
  at_lithium: lithium,
  at_notation: notation,
  at_examples: shellExamples,
  at_first20: first20,
  at_q_four: qFour,
  at_q_four2: qFourMore,
  at_q_x: qX,
  at_q_y: qY,
  at_hydrogen: hydrogenIsotopes,
  at_carbon: carbonIsotopes,
  at_family: family,
  at_mindmap: mindMap,
};
