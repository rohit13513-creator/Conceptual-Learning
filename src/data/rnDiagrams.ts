import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { box, INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, LGREY } from "./harmKit";

// Pictures for Class X Maths "Real Numbers" (NCERT Chapter 1): the number families, factor trees, HCF and LCM, the proof method and the mind map.

function family(): Scene {
  const sb = new SceneBuilder(560, 372, "How the groups of real numbers fit together");
  box(sb, 215, 12, 130, 38, ["Real numbers"], { fill: LGREY });
  sb.arrow(250, 50, 170, 82, { stroke: GREY }); sb.arrow(310, 50, 400, 82, { stroke: GREY });
  box(sb, 75, 84, 190, 38, ["Rational (p over q)"], { fill: LGREEN, stroke: GREEN });
  box(sb, 330, 84, 180, 38, ["Irrational: √2, π"], { fill: LRED, stroke: RED });
  sb.text(420, 142, "Decimal never ends", { size: 12, fill: RED, bold: false });
  sb.text(420, 158, "and never repeats", { size: 12, fill: RED, bold: false });
  sb.arrow(130, 122, 90, 178, { stroke: GREY }); sb.arrow(210, 122, 275, 178, { stroke: GREY });
  box(sb, 30, 180, 120, 38, ["Integers"], { fill: LGREEN, stroke: GREEN });
  box(sb, 200, 180, 170, 38, ["Fractions: 0.75, −2.5"], { fill: LGREEN, stroke: GREEN });
  sb.text(285, 238, "Decimal ends or repeats", { size: 12, fill: GREEN, bold: false });
  sb.arrow(90, 218, 90, 250, { stroke: GREY });
  box(sb, 20, 252, 140, 38, ["Whole numbers"], { fill: LGREEN, stroke: GREEN });
  sb.arrow(90, 290, 90, 322, { stroke: GREY });
  box(sb, 20, 324, 140, 38, ["Natural numbers"], { fill: LGREEN, stroke: GREEN });
  return sb.build();
}

/** a factor tree that peels one prime at a time; labels[k] = [number at the node, prime split off] */
function peel(sb: SceneBuilder, top: string, rows: [string, string][], x0: number, y0: number) {
  let x = x0, y = y0;
  sb.text(x, y, top, { size: 15 });
  rows.forEach(([prime, rest], i) => {
    const ny = y + 48, lx = x - 40, rx = x + 36;
    sb.line(x - 8, y + 7, lx + 4, ny - 17, { stroke: GREY, sw: 1.4 });
    sb.line(x + 8, y + 7, rx - 4, ny - 17, { stroke: GREY, sw: 1.4 });
    sb.text(lx, ny, prime, { size: 15, fill: RED });
    sb.text(rx, ny, rest, { size: 15, fill: i === rows.length - 1 ? RED : INK });
    x = rx; y = ny;
  });
}
function tree(): Scene {
  const sb = new SceneBuilder(420, 400, "Factor tree of 32760");
  peel(sb, "32760", [["2", "16380"], ["2", "8190"], ["2", "4095"], ["3", "1365"], ["3", "455"], ["5", "91"], ["7", "13"]], 80, 26);
  sb.text(100, 388, "Red numbers are primes", { size: 12.5, fill: RED, bold: false });
  return sb.build();
}
function qTree(): Scene {
  const sb = new SceneBuilder(300, 220, "A factor tree with missing numbers");
  peel(sb, "x", [["2", "210"], ["2", "y"], ["3", "35"], ["5", "7"]], 70, 24);
  return sb.build();
}

function ovals(sb: SceneBuilder, cy: number) {
  sb.ellipse(190, cy, 130, 82, { stroke: BLUE, sw: 2 });
  sb.ellipse(310, cy, 130, 82, { stroke: ORANGE, sw: 2 });
}
function venn(): Scene {
  const sb = new SceneBuilder(500, 290, "HCF and LCM of 72 and 120 from their prime factors");
  sb.text(130, 26, "72 = 2^{3} × 3^{2}", { size: 15, fill: BLUE });
  sb.text(370, 26, "120 = 2^{3} × 3 × 5", { size: 15, fill: ORANGE });
  ovals(sb, 128);
  sb.text(118, 133, "3", { size: 18 }); sb.text(250, 133, "2, 2, 2, 3", { size: 17 }); sb.text(382, 133, "5", { size: 18 });
  sb.text(250, 246, "HCF = common part = 2 × 2 × 2 × 3 = 24", { size: 14, fill: GREEN });
  sb.text(250, 272, "LCM = every factor once = 3 × 24 × 5 = 360", { size: 14, fill: RED });
  return sb.build();
}
function qVenn(): Scene {
  const sb = new SceneBuilder(500, 230, "Prime factors of two numbers A and B");
  sb.text(130, 26, "Number A", { size: 15, fill: BLUE });
  sb.text(370, 26, "Number B", { size: 15, fill: ORANGE });
  ovals(sb, 128);
  sb.text(118, 133, "2, 7", { size: 18 }); sb.text(250, 133, "3, 5", { size: 18 }); sb.text(382, 133, "11", { size: 18 });
  return sb.build();
}

function choose(): Scene {
  const sb = new SceneBuilder(560, 270, "Which one does the question ask for?");
  box(sb, 190, 10, 180, 40, ["Read the question"], { fill: LGREY });
  sb.arrow(240, 50, 150, 88, { stroke: GREY }); sb.arrow(320, 50, 410, 88, { stroke: GREY });
  box(sb, 20, 90, 250, 80, ["Greatest, largest, maximum", "cut into equal pieces", "share equally, equal rows"], { fill: LBLUE, stroke: BLUE, bold: [true, false, false] });
  box(sb, 290, 90, 250, 80, ["Least, smallest, minimum", "together again", "meet again, ring together"], { fill: LORANGE, stroke: ORANGE, bold: [true, false, false] });
  sb.arrow(145, 170, 145, 204, { stroke: BLUE }); sb.arrow(415, 170, 415, 204, { stroke: ORANGE });
  box(sb, 75, 206, 140, 46, ["Find the HCF"], { fill: LBLUE, stroke: BLUE, size: 15 });
  box(sb, 345, 206, 140, 46, ["Find the LCM"], { fill: LORANGE, stroke: ORANGE, size: 15 });
  return sb.build();
}

function tiles(): Scene {
  const sb = new SceneBuilder(560, 290, "Largest tile in a floor (HCF) and smallest square from tiles (LCM)");
  // 18 by 12 floor with 6 by 6 tiles
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) sb.rect(52 + c * 60, 50 + r * 60, 60, 60, { fill: LBLUE, stroke: BLUE, sw: 1.8 });
  sb.text(142, 34, "18 m", { size: 13 }); sb.text(44, 114, "12 m", { size: 13, anchor: "end" });
  sb.text(142, 202, "Largest square tile:", { size: 13, fill: BLUE });
  sb.text(142, 222, "side = HCF(18, 12) = 6 m", { size: 13, fill: BLUE });
  // 12 by 12 square from 6 by 4 tiles
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) sb.rect(360 + c * 72, 40 + r * 48, 72, 48, { fill: LORANGE, stroke: ORANGE, sw: 1.8 });
  sb.text(432, 30, "12 cm", { size: 13 }); sb.text(346, 116, "12 cm", { size: 13, anchor: "end" });
  sb.text(432, 212, "Smallest square from 6 × 4 tiles:", { size: 13, fill: ORANGE });
  sb.text(432, 232, "side = LCM(6, 4) = 12 cm", { size: 13, fill: ORANGE });
  sb.text(280, 272, "Cutting into equal squares needs the HCF; building a square needs the LCM", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

function contra(): Scene {
  const sb = new SceneBuilder(460, 372, "Proof by contradiction, step by step");
  const steps: [string, string, string][] = [
    ["Assume the opposite: the number is rational", LRED, RED],
    ["Write it as a over b, with a and b coprime", LBLUE, BLUE],
    ["Square or rearrange the equation", LBLUE, BLUE],
    ["Reach something impossible", LPURPLE, PURPLE],
    ["So the assumption was wrong", LORANGE, ORANGE],
    ["Hence, the number is irrational", LGREEN, GREEN],
  ];
  steps.forEach(([t, fill, stroke], i) => {
    const y = 10 + i * 62;
    box(sb, 50, y, 360, 38, [t], { fill, stroke });
    if (i < steps.length - 1) sb.arrow(230, y + 38, 230, y + 60, { stroke: GREY });
  });
  return sb.build();
}

function track(): Scene {
  const sb = new SceneBuilder(440, 280, "Two runners on a circular path");
  sb.ellipse(220, 130, 150, 90, { stroke: GREY, sw: 3 });
  sb.circle(220, 220, 7, { fill: GREEN });
  sb.text(220, 250, "Starting point", { size: 13, fill: GREEN });
  sb.text(220, 112, "Sonia: 18 min a round", { size: 13, fill: BLUE });
  sb.text(220, 138, "Ravi: 12 min a round", { size: 13, fill: ORANGE });
  sb.text(220, 164, "Meet again: LCM = 36 min", { size: 13, fill: INK });
  return sb.build();
}

function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Real Numbers: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Number families", col: "#b91c1c", tint: "#fee2e2", leaves: ["Rational: p over q, q ≠ 0", "Irrational: √2, √3, π", "Together: real numbers"] },
    { n: "2", t: "Prime factors", col: "#b45309", tint: "#fef3c7", leaves: ["Factor tree", "Composite = product of primes", "Only one way, order ignored"] },
    { n: "3", t: "HCF and LCM", col: "#2563eb", tint: "#dbeafe", leaves: ["HCF: smallest common powers", "LCM: greatest powers", "HCF × LCM = a × b"] },
    { n: "4", t: "Word problems", col: "#0f766e", tint: "#ccfbf1", leaves: ["Greatest piece or group: HCF", "Together again: LCM", "Remainders: subtract first"] },
    { n: "5", t: "A key theorem", col: "#15803d", tint: "#dcfce7", leaves: ["p is a prime number", "p divides a^{2}", "So p divides a"] },
    { n: "6", t: "Proving", col: "#7c3aed", tint: "#ede9fe", leaves: ["Assume it is rational", "a and b coprime", "Reach a contradiction"] },
    { n: "7", t: "Combinations", col: "#c2410c", tint: "#ffedd5", leaves: ["Rational ± root: irrational", "Rational × root: irrational", "Two roots: either kind"] },
    { n: "8", t: "Competition", col: "#a21caf", tint: "#fae8ff", leaves: ["Euclid’s algorithm", "Terminating: 2s and 5s only", "Factors: (a + 1)(b + 1)"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 14, "REAL", { size: 30, fill: "#ffffff" }); sb.text(cx, cy + 22, "numbers", { size: 20, fill: "#fbbf24" });
  const slots = [110, 300, 490, 680];
  const pw = 232, ph = 44, lw = 272, lh = 32, gap = 9, off = 300;
  const curve4 = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, col: string, w: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 28; i++) { const t = i / 28, m = 1 - t; pts.push([m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]); }
    sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "), pts, { stroke: col, sw: w });
  };
  brs.forEach((b, i) => {
    const rt = i < 4;
    const my = rt ? slots[i] : slots[7 - i];
    const mx = rt ? cx + off : cx - off;
    const an = Math.atan2(my - cy, mx - cx);
    const sx = cx + Math.cos(an) * 104, sy = cy + Math.sin(an) * 104;
    const ex = rt ? mx - pw / 2 : mx + pw / 2, ey = my;
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], b.col, 9);
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], "#ffffff", 2);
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
    ["HCF or LCM", "greatest piece: HCF", "together again: LCM", "#2563eb"],
    ["Product rule", "HCF × LCM = a × b", "true for two numbers only", "#b45309"],
    ["Every proof", "say what is assumed", "and show why it is impossible", "#7c3aed"],
  ];
  rules.forEach(([a, b2, c2, col], i) => {
    const x = 90 + i * 430;
    sb.rect(x, 820, 400, 100, { rx: 16, fill: "#ffffff", stroke: col, sw: 2.6 });
    sb.rect(x, 820, 400, 34, { rx: 16, fill: col });
    sb.text(x + 200, 843, a, { size: 14.5, fill: "#ffffff" });
    sb.text(x + 200, 878, b2, { size: 13.5, fill: INK }); sb.text(x + 200, 900, c2, { size: 12, fill: INK, bold: false });
  });
  return sb.build();
}

export const RN_DIAGRAMS: Record<string, () => Scene> = {
  rn_family: family,
  rn_tree: tree,
  rn_venn: venn,
  rn_choose: choose,
  rn_tiles: tiles,
  rn_contra: contra,
  rn_track: track,
  rn_q_tree: qTree,
  rn_q_venn: qVenn,
  rn_mindmap: mindMap,
};
