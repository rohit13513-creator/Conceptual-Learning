import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LYELLOW } from "./harmKit";
import { chip } from "./dmDiagrams";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class IX Maths "The Mathematics of Maybe: Introduction to Probability" (Ganita Manjari, Part I, Chapter 7).
// Names and captions sit beside or below a picture, never over it.

type P = [number, number];
const edge = (sb: SceneBuilder, a: P, b: P, col: string) => sb.line(a[0], a[1], b[0], b[1], { stroke: col, sw: 1.8 });

// ───────────── probability scale ─────────────
function scale(): Scene {
  const sb = new SceneBuilder(520, 230, "The probability scale from 0 to 1");
  const x = (p: number) => 40 + 440 * p;
  sb.line(40, 110, 480, 110, { stroke: INK, sw: 2.5 });
  const marks: [number, string, string, string][] = [[0, "0", "impossible", RED], [0.25, "0.25", "less likely", ORANGE], [0.5, "0.5", "even chance", PURPLE], [0.75, "0.75", "more likely", BLUE], [1, "1", "certain", GREEN]];
  for (const [p, num, word, col] of marks) {
    sb.circle(x(p), 110, 7, { fill: col, stroke: col, sw: 1 });
    sb.text(x(p), 88, num, { size: 14, fill: INK });
    sb.text(x(p), 138, word, { size: 11, fill: col });
  }
  sb.arrow(150, 170, 370, 170, { stroke: GREY, sw: 2 });
  sb.text(260, 192, "the event becomes more likely", { size: 12, fill: GREY });
  sb.text(260, 40, "Every probability lies from 0 to 1", { size: 13, fill: INK });
  return sb.build();
}

// ───────────── law of large numbers ─────────────
function longrun(): Scene {
  const sb = new SceneBuilder(520, 250, "The share of heads settles near one half as the tosses increase");
  sb.line(50, 30, 50, 200, { stroke: INK, sw: 1.8 });
  sb.line(50, 200, 500, 200, { stroke: INK, sw: 1.8 });
  sb.line(50, 115, 500, 115, { stroke: RED, sw: 1.6, dash: "6 4" });
  sb.text(42, 119, "0.5", { size: 11, fill: RED, anchor: "end" });
  sb.text(42, 36, "1", { size: 11, fill: INK, anchor: "end" });
  sb.text(42, 204, "0", { size: 11, fill: INK, anchor: "end" });
  const v = [1, 0.5, 0.67, 0.75, 0.6, 0.4, 0.45, 0.58, 0.55, 0.47, 0.53, 0.52, 0.48, 0.51, 0.49, 0.505, 0.495, 0.5];
  const pts: P[] = v.map((p, i) => [60 + (i * 430) / (v.length - 1), 200 - 170 * p] as P);
  sb.poly(pts, { close: false, fill: "none", stroke: BLUE, sw: 2.2 });
  sb.text(275, 225, "number of tosses", { size: 12, fill: INK });
  sb.text(275, 20, "share of heads (a sample run)", { size: 12, fill: BLUE });
  return sb.build();
}

// ───────────── tree for two tosses ─────────────
function tree(): Scene {
  const sb = new SceneBuilder(520, 270, "Tree diagram for tossing a fair coin twice");
  const root: P = [40, 135], h: P = [170, 70], t: P = [170, 200];
  const ends: [P, P, string][] = [[h, [300, 40], "HH"], [h, [300, 100], "HT"], [t, [300, 170], "TH"], [t, [300, 230], "TT"]];
  edge(sb, root, [150, h[1]], BLUE); edge(sb, root, [150, t[1]], ORANGE);
  for (const [from, to, name] of ends) { edge(sb, [190, from[1]], [305, to[1]], GREY); chip(sb, 305, to[1] - 15, 60, 30, name[1], name[1] === "H" ? BLUE : ORANGE, name[1] === "H" ? LBLUE : LORANGE, 13); chip(sb, 395, to[1] - 15, 105, 30, `${name} : 0.25`, GREEN, LGREEN, 13); }
  chip(sb, 150, 55, 40, 30, "H", BLUE, LBLUE, 13);
  chip(sb, 150, 185, 40, 30, "T", ORANGE, LORANGE, 13);
  sb.circle(root[0], root[1], 6, { fill: INK, stroke: INK, sw: 1 });
  sb.text(90, 90, "0.5", { size: 12, fill: INK });
  sb.text(90, 190, "0.5", { size: 12, fill: INK });
  sb.text(170, 262, "first toss", { size: 12, fill: GREY });
  sb.text(335, 262, "second toss", { size: 12, fill: GREY });
  sb.text(448, 262, "outcome", { size: 12, fill: GREY });
  return sb.build();
}

// ───────────── tree for two baskets ─────────────
function baskets(): Scene {
  const sb = new SceneBuilder(520, 310, "Tree diagram: one fruit from basket A and one from basket B");
  const root: P = [30, 145];
  const first: [string, number][] = [["apple", 55], ["orange 1", 145], ["orange 2", 235]];
  for (const [name, y] of first) {
    edge(sb, root, [130, y], BLUE);
    edge(sb, [230, y], [310, y - 22], GREY);
    edge(sb, [230, y], [310, y + 22], GREY);
    chip(sb, 130, y - 15, 100, 30, name, ORANGE, LORANGE, 13);
    chip(sb, 310, y - 37, 90, 30, "banana", PURPLE, LPURPLE, 13);
    chip(sb, 310, y + 7, 90, 30, "mango", GREEN, LGREEN, 13);
  }
  sb.circle(root[0], root[1], 6, { fill: INK, stroke: INK, sw: 1 });
  sb.text(180, 295, "basket A: 3 fruits", { size: 12, fill: GREY });
  sb.text(355, 295, "basket B: 2 fruits", { size: 12, fill: GREY });
  sb.text(465, 150, "6 outcomes", { size: 13, fill: INK });
  return sb.build();
}

// ───────────── spinner ─────────────
function spinner(): Scene {
  const sb = new SceneBuilder(520, 270, "A spinner with eight equal sectors numbered 1 to 8");
  const cx = 140, cy = 130, R = 100;
  for (let i = 0; i < 8; i++) {
    const a0 = (i * Math.PI) / 4 - Math.PI / 2, a1 = a0 + Math.PI / 4;
    const arc: P[] = Array.from({ length: 9 }, (_, j) => { const a = a0 + ((a1 - a0) * j) / 8; return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as P; });
    sb.poly([[cx, cy], ...arc], { close: true, fill: i % 2 === 0 ? LBLUE : LORANGE, stroke: BLUE, sw: 1.5 });
    const m = (a0 + a1) / 2;
    sb.text(cx + 68 * Math.cos(m), cy + 68 * Math.sin(m) + 5, String(i + 1), { size: 15, fill: INK });
  }
  sb.arrow(cx, cy, cx + 42, cy - 18, { stroke: RED, sw: 3 });
  sb.circle(cx, cy, 6, { fill: INK, stroke: INK, sw: 1 });
  chip(sb, 280, 50, 220, 34, "P(8) = 1 of 8", BLUE, LBLUE, 13);
  chip(sb, 280, 95, 220, 34, "P(odd) = 4 of 8", ORANGE, LORANGE, 13);
  chip(sb, 280, 140, 220, 34, "P(more than 2) = 6 of 8", GREEN, LGREEN, 13);
  chip(sb, 280, 185, 220, 34, "P(multiple of 3) = 2 of 8", PURPLE, LPURPLE, 13);
  sb.text(260, 255, "All eight sectors are equally likely.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── drawing without replacement ─────────────
function without(): Scene {
  const sb = new SceneBuilder(520, 290, "Tree diagram for 4 red and 5 blue balls drawn without replacement");
  const root: P = [25, 140];
  const br: [string, string, string, number, [string, string, string][]][] = [
    ["red", "4 of 9", RED, 70, [["red", "3 of 8", "RR"], ["blue", "5 of 8", "RB"]]],
    ["blue", "5 of 9", BLUE, 210, [["red", "4 of 8", "BR"], ["blue", "4 of 8", "BB"]]],
  ];
  for (const [name, pr, col, y, next] of br) {
    edge(sb, root, [135, y], col);
    chip(sb, 135, y - 15, 70, 30, name, col, col === RED ? LRED : LBLUE, 13);
    sb.text(72, y < 140 ? 88 : 200, pr, { size: 12, fill: col });
    next.forEach(([n2, p2, out], i) => {
      const y2 = y + (i === 0 ? -38 : 38), c2 = n2 === "red" ? RED : BLUE;
      edge(sb, [205, y], [325, y2], c2);
      sb.text(262, (y + y2) / 2 + (i === 0 ? -16 : 24), p2, { size: 12, fill: c2 });
      chip(sb, 325, y2 - 15, 70, 30, n2, c2, c2 === RED ? LRED : LBLUE, 13);
      chip(sb, 415, y2 - 15, 90, 30, out, PURPLE, LPURPLE, 13);
    });
  }
  sb.circle(root[0], root[1], 6, { fill: INK, stroke: INK, sw: 1 });
  sb.text(260, 282, "The second chances change because one ball is gone.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── circle in a rectangle ─────────────
function target(): Scene {
  const sb = new SceneBuilder(520, 250, "A 3 m by 2 m rectangle with a circle of diameter 1 m inside");
  const u = 80;
  sb.rect(50, 30, 3 * u, 2 * u, { fill: LYELLOW, stroke: ORANGE, sw: 2 });
  sb.circle(50 + 1.5 * u, 30 + u, u / 2, { fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.line(50 + u, 30 + u, 50 + 2 * u, 30 + u, { stroke: RED, sw: 1.6 });
  sb.text(50 + 1.5 * u, 30 + u - 8, "1 m", { size: 12, fill: RED });
  sb.text(170, 212, "3 m", { size: 13, fill: INK });
  sb.text(32, 114, "2 m", { size: 13, fill: INK, anchor: "end" });
  chip(sb, 320, 60, 185, 36, "rectangle = 6 m^{2}", ORANGE, LORANGE, 13);
  chip(sb, 320, 110, 185, 36, "circle = π ÷ 4 m^{2}", BLUE, LBLUE, 13);
  chip(sb, 320, 160, 185, 36, "P = π ÷ 24", GREEN, LGREEN, 13);
  sb.text(260, 240, "Probability by area: favourable area out of the whole area.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── two dice sums ─────────────
function dice(): Scene {
  const sb = new SceneBuilder(520, 320, "The 36 outcomes of two dice, with the sum in each box");
  const x = 100, y = 46, u = 38;
  sb.text(x + 3 * u, 16, "second die", { size: 12, fill: GREY });
  sb.text(46, y + 3 * u, "first die", { size: 12, fill: GREY });
  for (let i = 1; i <= 6; i++) { sb.text(x + (i - 0.5) * u, y - 8, String(i), { size: 13, fill: BLUE }); sb.text(x - 12, y + (i - 0.5) * u + 5, String(i), { size: 13, fill: BLUE }); }
  for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) {
    const s = i + j;
    sb.rect(x + (j - 1) * u, y + (i - 1) * u, u, u, { fill: s === 7 ? LGREEN : i === j ? LORANGE : "#ffffff", stroke: GREY, sw: 1 });
    sb.text(x + (j - 0.5) * u, y + (i - 0.5) * u + 5, String(s), { size: 13, fill: INK });
  }
  chip(sb, 345, 80, 160, 36, "sum 7: 6 boxes", GREEN, LGREEN, 13);
  chip(sb, 345, 130, 160, 36, "doublet: 6 boxes", ORANGE, LORANGE, 13);
  chip(sb, 345, 180, 160, 36, "total: 36 boxes", BLUE, LBLUE, 13);
  sb.text(260, 304, "Each box is one equally likely outcome.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── deck of cards ─────────────
function deck(): Scene {
  const sb = new SceneBuilder(520, 250, "A deck of 52 cards: four suits of 13");
  const rows: [string, string, string][] = [["hearts (red)", RED, LRED], ["diamonds (red)", RED, LRED], ["clubs (black)", INK, "#f1f5f9"], ["spades (black)", INK, "#f1f5f9"]];
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  rows.forEach(([name, col, tint], r) => {
    sb.text(112, 58 + r * 40, name, { size: 12, fill: col, anchor: "end" });
    ranks.forEach((k, i) => chip(sb, 122 + i * 29.5, 40 + r * 40, 27, 30, k, col, k === "K" || r === 0 ? LYELLOW : tint, 11));
  });
  sb.text(260, 220, "King or heart: 4 kings + 13 hearts − 1 counted twice = 16", { size: 13, fill: INK });
  sb.text(260, 22, "52 cards = 4 suits × 13", { size: 13, fill: INK });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "The scale", col: "#b45309", tint: "#fef3c7", leaves: ["0 is impossible", "0.5 even chance", "1 is certain"] },
    { n: "2", t: "Randomness", col: "#2563eb", tint: "#dbeafe", leaves: ["Outcomes known", "Result unknown", "Trials repeat"] },
    { n: "3", t: "Experimental", col: "#0f766e", tint: "#ccfbf1", leaves: ["From data", "Times ÷ trials", "Sampling"] },
    { n: "4", t: "Theoretical", col: "#15803d", tint: "#dcfce7", leaves: ["Equally likely", "Favourable ÷ all", "Fair objects"] },
    { n: "5", t: "Long run", col: "#7c3aed", tint: "#ede9fe", leaves: ["Large Numbers", "No memory", "Gambler's Fallacy"] },
    { n: "6", t: "Sample space", col: "#c2410c", tint: "#ffedd5", leaves: ["All outcomes", "None twice", "Events are subsets"] },
    { n: "7", t: "Tree diagrams", col: "#b91c1c", tint: "#fee2e2", leaves: ["Multiply along", "Add the paths", "Replace or not"] },
    { n: "8", t: "Rules", col: "#a21caf", tint: "#fae8ff", leaves: ["P from 0 to 1", "not E = 1 − P(E)", "All add to 1"] },
  ];
  return mindMapScene("Probability: the whole chapter", ["MATHS OF MAYBE", "PROBABILITY", "ONE PAGE"], brs, [
    ["Impossible", "events have", "probability 0", "#2563eb"],
    ["Certain", "events have", "probability 1", "#7c3aed"],
    ["Coins", "have no", "memory", "#c2410c"],
  ]);
}

export const PM_DIAGRAMS: Record<string, () => Scene> = {
  pm_scale: scale, pm_longrun: longrun, pm_tree: tree, pm_baskets: baskets, pm_spinner: spinner, pm_without: without, pm_target: target, pm_dice: dice, pm_deck: deck, pm_mindmap: mindMap,
};
