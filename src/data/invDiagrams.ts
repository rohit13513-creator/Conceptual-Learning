import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, PURPLE, LPURPLE, GREY, LGREY, RED, LRED, TEAL, LTEAL, LYELLOW } from "./harmKit";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Science "Exploring the Investigative World of Science" (Curiosity, Chapter 1).
// Names and captions sit below a picture, never over it. Every picture is drawn from real coordinates.

type Pt = [number, number];
const BG = "#f8fafc";

// ── the five steps of a scientific investigation ──
function steps(): Scene {
  const sb = new SceneBuilder(720, 330, "Fig. 1: the five steps of a scientific investigation");
  sb.rect(0, 0, 720, 330, { fill: BG });
  const cols = [BLUE, PURPLE, ORANGE, GREEN, RED], tints = [LBLUE, LPURPLE, LORANGE, LGREEN, LRED];
  const t1 = ["Ask a", "Design a", "Observe", "Explain", "Ask new"], t2 = ["focused", "simple", "carefully", "clearly what", "questions"], t3 = ["question", "experiment", "and measure", "is seen", "from results"];
  for (let i = 0; i < 5; i++) {
    const x = 20 + i * 138;
    sb.rect(x, 40, 124, 150, { rx: 16, fill: tints[i], stroke: cols[i], sw: 2.5 });
    sb.circle(x + 62, 66, 20, { fill: cols[i], stroke: "#ffffff", sw: 3 }); sb.text(x + 62, 73, String(i + 1), { size: 20, fill: "#ffffff" });
    sb.text(x + 62, 120, t1[i], { size: 15, fill: INK }); sb.text(x + 62, 143, t2[i], { size: 15, fill: INK }); sb.text(x + 62, 166, t3[i], { size: 15, fill: INK });
    if (i < 4) sb.arrow(x + 126, 115, x + 136, 115, { stroke: GREY, sw: 3 });
  }
  sb.curve([638, 192], [360, 262], [82, 192], { stroke: RED, sw: 3, dash: "7 5" });
  sb.text(360, 262, "New questions begin the next investigation", { size: 14, fill: RED });
  sb.text(360, 304, "Investigation is a loop: every answer leads to a new question", { size: 14, fill: GREY });
  return sb.build();
}

// ── root and kite ──
function rootKite(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 2: root (foundation of knowledge) and kite (curiosity)");
  sb.rect(0, 0, 720, 360, { fill: BG });
  sb.rect(0, 0, 720, 190, { fill: "#e0f2fe" }); sb.rect(0, 190, 720, 170, { fill: "#fde8c8" });
  sb.line(0, 190, 720, 190, { stroke: "#92400e", sw: 3 });
  // kite, with its string held near the tree
  sb.poly([[540, 24], [592, 78], [540, 138], [488, 78]], { fill: ORANGE, stroke: "#9a3412", sw: 2.5 });
  sb.line(540, 24, 540, 138, { stroke: "#9a3412", sw: 1.5 }); sb.line(488, 78, 592, 78, { stroke: "#9a3412", sw: 1.5 });
  sb.curve([540, 138], [520, 168], [532, 178], { stroke: "#facc15", sw: 3 });
  sb.curve([532, 178], [330, 150], [226, 138], { stroke: GREY, sw: 2 });
  // cloud
  sb.ellipse(380, 50, 56, 20, { fill: "#ffffff" }); sb.ellipse(348, 60, 36, 15, { fill: "#ffffff" }); sb.ellipse(416, 62, 38, 15, { fill: "#ffffff" });
  // tree above the ground and its roots below
  sb.rect(170 - 16, 150, 32, 40, { fill: "#16a34a", stroke: "#166534", sw: 2 });
  sb.ellipse(170, 120, 56, 42, { fill: "#4ade80", stroke: "#166534", sw: 2 });
  const segs: [number, number, number, number][] = [[170, 190, 170, 250], [170, 250, 170, 304], [170, 206, 128, 244], [128, 244, 100, 300], [170, 206, 212, 244], [212, 244, 240, 300], [150, 270, 128, 304], [190, 270, 212, 304]];
  segs.forEach((s) => sb.line(s[0], s[1], s[2], s[3], { stroke: "#78350f", sw: 5 }));
  sb.text(170, 350, "ROOT: firm base of knowledge", { size: 14, fill: "#78350f" });
  sb.text(540, 350, "KITE: curiosity flying high", { size: 14, fill: "#78350f" });
  return sb.build();
}

// ── classification of materials ──
function classify(): Scene {
  const sb = new SceneBuilder(720, 340, "Fig. 3: classification of materials");
  sb.rect(0, 0, 720, 340, { fill: BG });
  const cols = [BLUE, GREEN, ORANGE], tints = [LBLUE, LGREEN, LORANGE];
  const names = ["Elements", "Compounds", "Mixtures"], l2 = ["pure substances", "two or more elements bonded", "can be separated physically"];
  for (let i = 0; i < 3; i++) {
    const x = 20 + i * 232;
    sb.rect(x, 20, 216, 240, { rx: 16, fill: tints[i], stroke: cols[i], sw: 2.5 });
    sb.text(x + 108, 52, names[i], { size: 18, fill: cols[i] });
    sb.rect(x + 28, 70, 160, 110, { rx: 12, fill: "#ffffff", stroke: cols[i], sw: 1.5 });
    if (i === 0) { [[70, 100], [110, 96], [150, 104], [90, 142], [130, 144], [170, 138]].forEach((p) => sb.circle(x + p[0] - 20, p[1] + 18, 15, { fill: BLUE, stroke: "#1e3a8a", sw: 1.5 })); }
    if (i === 1) { [[78, 100], [118, 130], [158, 100]].forEach((p, k) => { sb.circle(x + p[0] - 20, p[1] + 18, 16, { fill: k === 1 ? RED : GREEN, stroke: INK, sw: 1.5 }); }); sb.line(x + 80, 135, x + 100, 160, { stroke: INK, sw: 2.5 }); sb.line(x + 140, 135, x + 118, 160, { stroke: INK, sw: 2.5 }); }
    if (i === 2) { [[64, 100, BLUE], [100, 140, ORANGE], [134, 100, BLUE], [164, 140, ORANGE], [92, 112, ORANGE], [150, 122, BLUE]].forEach((p) => sb.circle(x + (p[0] as number) - 20, (p[1] as number) + 18, 13, { fill: p[2] as string, stroke: INK, sw: 1.2 })); }
    sb.text(x + 108, 208, l2[i], { size: i === 0 ? 14 : 12.5, fill: INK });
    sb.text(x + 108, 232, ["Example: iron, oxygen", "Example: water, salt", "Example: air, sea water"][i], { size: 13, fill: GREY });
  }
  sb.text(360, 306, "Materials are classified by what they are made of", { size: 15, fill: INK });
  return sb.build();
}

// ── ecosystems ──
function eco(): Scene {
  const sb = new SceneBuilder(720, 340, "Fig. 5: (a) pond ecosystem (b) forest ecosystem");
  sb.rect(0, 0, 720, 340, { fill: BG });
  // pond
  sb.rect(20, 20, 330, 250, { rx: 14, fill: "#e0f2fe", stroke: BLUE, sw: 2 });
  sb.circle(318, 56, 20, { fill: "#fbbf24", stroke: "#b45309", sw: 2 });
  sb.rect(20, 120, 330, 150, { fill: "#7dd3fc" }); sb.rect(20, 250, 330, 20, { fill: "#a16207" });
  sb.ellipse(110, 128, 34, 9, { fill: "#16a34a" }); sb.ellipse(220, 130, 30, 8, { fill: "#16a34a" });
  sb.ellipse(150, 190, 30, 13, { fill: ORANGE, stroke: "#9a3412", sw: 1.5 }); sb.poly([[180, 190], [200, 176], [200, 204]], { fill: ORANGE, stroke: "#9a3412", sw: 1.5 });
  sb.circle(138, 187, 2.5, { fill: INK });
  sb.ellipse(260, 220, 22, 10, { fill: "#a3e635", stroke: "#3f6212", sw: 1.5 });
  [[50, 230, 44], [70, 226, 36], [300, 232, 38]].forEach((p) => sb.line(p[0], 250, p[0], p[2] + 160 > 250 ? 196 : 190, { stroke: "#15803d", sw: 3 }));
  sb.text(185, 296, "(a) Pond ecosystem", { size: 14, fill: INK });
  // forest
  sb.rect(370, 20, 330, 250, { rx: 14, fill: "#dcfce7", stroke: GREEN, sw: 2 });
  sb.circle(668, 56, 20, { fill: "#fbbf24", stroke: "#b45309", sw: 2 });
  sb.rect(370, 220, 330, 50, { fill: "#a16207" });
  [[430, 150], [520, 130], [610, 154]].forEach((p) => { sb.rect(p[0] - 9, p[1] + 20, 18, 50 + (220 - p[1] - 70), { fill: "#78350f" }); sb.circle(p[0], p[1] - 8, 40, { fill: "#16a34a", stroke: "#14532d", sw: 2 }); sb.circle(p[0] - 22, p[1] + 14, 28, { fill: "#22c55e" }); sb.circle(p[0] + 22, p[1] + 14, 28, { fill: "#22c55e" }); });
  sb.ellipse(470, 238, 24, 13, { fill: "#d97706", stroke: "#78350f", sw: 1.5 }); sb.circle(496, 228, 8, { fill: "#d97706", stroke: "#78350f", sw: 1.5 });
  sb.text(535, 296, "(b) Forest ecosystem", { size: 14, fill: INK });
  sb.text(360, 326, "Living beings and their surroundings depend on each other", { size: 14, fill: GREY });
  return sb.build();
}

// ── the puri: what is changed, what is observed ──
function puri(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 6: a puri puffing up in hot oil; what can be changed and what can be observed");
  sb.rect(0, 0, 720, 360, { fill: BG });
  // pan with a puffed puri
  sb.rect(20, 40, 250, 150, { rx: 14, fill: "#fef3c7", stroke: "#b45309", sw: 2 });
  sb.rect(40, 130, 210, 44, { rx: 10, fill: "#f59e0b", stroke: "#b45309", sw: 2 });
  sb.ellipse(145, 112, 58, 34, { fill: "#fcd34d", stroke: "#b45309", sw: 2.5 });
  sb.curve([100, 100], [145, 76], [190, 100], { stroke: "#b45309", sw: 2 });
  [60, 100, 190, 230].forEach((x, i) => sb.circle(x, 152 - (i % 2) * 6, 5, { fill: "#fde68a", stroke: "#b45309", sw: 1 }));
  sb.text(145, 222, "A puri puffs up in hot oil", { size: 14, fill: INK });
  // changed
  sb.rect(300, 30, 400, 150, { rx: 14, fill: LBLUE, stroke: BLUE, sw: 2.5 });
  sb.text(500, 58, "Things we can CHANGE (control)", { size: 15, fill: BLUE });
  ["Thickness and size of the dough", "Type of flour: atta, maida", "Temperature of the oil", "Way of dropping the dough in"].forEach((t, i) => sb.text(500, 90 + i * 26, t, { size: 13.5, fill: INK }));
  sb.arrow(500, 184, 500, 214, { stroke: GREY, sw: 3 });
  sb.rect(300, 218, 400, 112, { rx: 14, fill: LGREEN, stroke: GREEN, sw: 2.5 });
  sb.text(500, 246, "Things we can OBSERVE or MEASURE", { size: 15, fill: "#166534" });
  ["Does it puff up? (yes or no)", "Time taken to puff (seconds)", "Splatter, smell, smoke"].forEach((t, i) => sb.text(500, 274 + i * 22, t, { size: 13.5, fill: INK }));
  sb.text(145, 258, "Change one thing,", { size: 14, fill: RED }); sb.text(145, 282, "observe the result", { size: 14, fill: RED });
  return sb.build();
}

// ── fair test ──
function fair(): Scene {
  const sb = new SceneBuilder(720, 380, "A fair test changes only one thing; an unfair test changes many things at once");
  sb.rect(0, 0, 720, 380, { fill: BG });
  sb.rect(20, 20, 330, 290, { rx: 14, fill: LGREEN, stroke: GREEN, sw: 2.5 }); sb.rect(370, 20, 330, 290, { rx: 14, fill: LRED, stroke: RED, sw: 2.5 });
  sb.text(185, 50, "FAIR TEST", { size: 18, fill: "#166534" }); sb.text(535, 50, "UNFAIR TEST", { size: 18, fill: RED });
  const oil = ["not very hot", "hot", "boiling hot"], shade = ["#fde68a", "#fbbf24", "#f59e0b"];
  oil.forEach((t, i) => { const x = 40 + i * 104; sb.rect(x, 80, 90, 70, { rx: 8, fill: shade[i], stroke: "#b45309", sw: 2 }); sb.circle(x + 45, 112, 22, { fill: "#fef3c7", stroke: "#b45309", sw: 1.5 }); sb.text(x + 45, 172, t, { size: 12.5, fill: INK }); });
  sb.text(185, 204, "Same dough, same thickness,", { size: 13.5, fill: INK }); sb.text(185, 226, "dropped the same way.", { size: 13.5, fill: INK });
  sb.text(185, 256, "Only the oil temperature changes.", { size: 13.5, fill: "#166534" }); sb.text(185, 284, "The cause of the result is clear.", { size: 14, fill: "#166534" });
  const sz = [26, 18, 32];
  oil.forEach((t, i) => { const x = 390 + i * 104; sb.rect(x, 80, 90, 70, { rx: 8, fill: shade[2 - i], stroke: "#b45309", sw: 2 }); sb.circle(x + 45, 112, sz[i], { fill: i === 1 ? "#d6d3d1" : "#fef3c7", stroke: "#b45309", sw: 1.5 }); sb.text(x + 45, 172, ["thick, big", "thin, small", "maida, big"][i], { size: 12.5, fill: INK }); });
  sb.text(535, 204, "Different oil, dough size,", { size: 13.5, fill: INK }); sb.text(535, 226, "flour and way of dropping.", { size: 13.5, fill: INK });
  sb.text(535, 256, "Many things change together.", { size: 13.5, fill: RED }); sb.text(535, 284, "The cause is NOT clear.", { size: 14, fill: RED });
  sb.text(360, 350, "Keep every condition the same except the one thing you are testing", { size: 14, fill: INK });
  return sb.build();
}

// ── sand and stars on a powers-of-ten scale ──
function sandStars(): Scene {
  const sb = new SceneBuilder(720, 380, "Grains of sand and stars compared with powers of ten");
  sb.rect(0, 0, 720, 380, { fill: BG });
  const rows: [string, number, string, string, string][] = [
    ["Stars in the Milky Way", 11, "10^{11}", LBLUE, BLUE],
    ["Grains of sand on all beaches and deserts", 18, "7.5 × 10^{18}", LORANGE, ORANGE],
    ["Stars in the whole observable universe", 22, "10^{22}", LPURPLE, PURPLE],
  ];
  const x0 = 40, sc = 580 / 22;
  rows.forEach((r, i) => {
    const y = 60 + i * 86;
    sb.rect(x0, y, 580, 36, { rx: 6, fill: "#ffffff", stroke: "#cbd5e1", sw: 1 });
    sb.rect(x0, y, r[1] * sc, 36, { rx: 6, fill: r[4], stroke: INK, sw: 1.5 });
    sb.text(x0, y - 8, r[0], { size: 14, fill: INK, anchor: "start" });
    sb.text(x0 + 596, y + 24, r[2], { size: 14, fill: r[4], anchor: "start" });
  });
  sb.text(360, 336, "A longer bar means a bigger number: sand beats the Milky Way's stars,", { size: 13.5, fill: GREY });
  sb.text(360, 358, "but the whole universe has more stars than there are grains of sand", { size: 13.5, fill: GREY });
  return sb.build();
}

// ── the journey of topics ──
function journey(): Scene {
  const sb = new SceneBuilder(720, 420, "The journey of the year: from tiny microbes to planet-wide challenges");
  sb.rect(0, 0, 720, 420, { fill: BG });
  const names = ["Microorganisms", "Health", "Electric current", "Force", "Pressure", "Particles of matter", "Elements, compounds, mixtures", "Solutions", "Light", "Moon and calendars", "Ecosystems", "Earth and climate"];
  const cols = [GREEN, TEAL, ORANGE, RED, PURPLE, BLUE, "#0369a1", "#0f766e", "#ca8a04", "#7c3aed", "#15803d", "#b91c1c"];
  for (let i = 0; i < 12; i++) {
    const row = Math.floor(i / 4), c = i % 4, rev = row % 2 === 1;
    const col = rev ? 3 - c : c;
    const x = 20 + col * 174, y = 24 + row * 124;
    sb.rect(x, y, 160, 84, { rx: 14, fill: "#ffffff", stroke: cols[i], sw: 3 });
    sb.circle(x + 22, y + 22, 15, { fill: cols[i] }); sb.text(x + 22, y + 28, String(i + 1), { size: 15, fill: "#ffffff" });
    if (i === 6) { sb.text(x + 88, y + 52, "Elements, compounds", { size: 12, fill: INK }); sb.text(x + 88, y + 70, "and mixtures", { size: 12, fill: INK }); }
    else sb.text(x + 86, y + 62, names[i], { size: 13.5, fill: INK });
    if (i % 4 !== 3) { const nx = rev ? x - 14 : x + 160; sb.arrow(rev ? x : x + 160, y + 42, rev ? x - 12 : x + 172, y + 42, { stroke: GREY, sw: 2.5 }); void nx; }
    else if (i < 11) sb.arrow(x + 80, y + 86, x + 80, y + 120, { stroke: GREY, sw: 2.5 });
  }
  sb.text(360, 408, "Small things first, then forces, matter, light, the Moon, life and the Earth", { size: 13.5, fill: GREY });
  return sb.build();
}

function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Science as investigation", col: "#7c3aed", tint: "#ede9fe", leaves: ["Wonder, evolution, investigation", "Ask, design, observe, explain", "Every learner is an investigator"] },
    { n: "2", t: "Root and kite", col: "#2563eb", tint: "#dbeafe", leaves: ["Root: firm knowledge", "Kite: curiosity flies high", "Balance both"] },
    { n: "3", t: "Topics on the journey", col: "#0f766e", tint: "#ccfbf1", leaves: ["Microbes, health, current", "Force, pressure, particles", "Light, Moon, ecosystems, Earth"] },
    { n: "4", t: "The puri investigation", col: "#c2410c", tint: "#ffedd5", leaves: ["Things we can change", "Things we can observe", "Splatter, smell, smoke"] },
    { n: "5", t: "Fair test", col: "#15803d", tint: "#dcfce7", leaves: ["Change only one thing", "Keep all else the same", "Keep a record of notes"] },
    { n: "6", t: "New questions", col: "#a21caf", tint: "#fae8ff", leaves: ["Fresh or stored dough?", "Prick a hole before frying?", "Systematic investigation"] },
    { n: "7", t: "Curious questions", col: "#0369a1", tint: "#e0f2fe", leaves: ["Sand 7.5 × 10^{18} grains", "Milky Way 10^{11} stars", "Universe 10^{22} stars"] },
    { n: "8", t: "Diversity of life", col: "#b91c1c", tint: "#fee2e2", leaves: ["Adapt to habitats", "Variety helps survival", "Deserts, oceans, forests"] },
  ];
  return mindMapScene("Exploring the Investigative World of Science: the whole chapter", ["INVESTIGATIVE", "WORLD OF", "SCIENCE"], brs, [
    ["Ask a focused question", "design a simple test", "observe and explain", "#2563eb"],
    ["Change one thing", "keep the rest same", "that is a fair test", "#15803d"],
    ["Every answer", "opens new questions", "science never stops", "#c2410c"],
  ]);
}

export const INV_DIAGRAMS: Record<string, () => Scene> = {
  inv_steps: steps, inv_rootkite: rootKite, inv_classify: classify, inv_eco: eco, inv_puri: puri, inv_fair: fair, inv_sand: sandStars, inv_journey: journey, inv_mindmap: mindMap,
};
void [LGREY, LTEAL, LYELLOW];
