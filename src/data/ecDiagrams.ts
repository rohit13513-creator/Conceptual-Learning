import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, PURPLE, LPURPLE, GREY, LGREY, RED, LRED, TEAL, LTEAL, LYELLOW } from "./harmKit";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Science "Nature of Matter: Elements, Compounds and Mixtures" (Curiosity, Chapter 8).
// Names and captions sit below a picture, never over it. Particle positions are fixed numbers, so every picture is the same each time.

const BG = "#f8fafc";
const HCOL = "#38bdf8", HDARK = "#0369a1", OCOL = "#f87171", ODARK = "#b91c1c", CCOL = "#475569", CDARK = "#0f172a", SCOL = "#fde047", SDARK = "#a16207", ICOL = "#94a3b8", IDARK = "#334155";
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

function atom(sb: SceneBuilder, x: number, y: number, r: number, fill: string, stroke: string, label = "") {
  sb.circle(x, y, r, { fill, stroke, sw: 1.6 });
  if (label) sb.text(x, y + 4.5, label, { size: Math.max(10, r * 0.9), fill: INK });
}

// ── classification of matter ──
function classify(): Scene {
  const sb = new SceneBuilder(720, 400, "Fig. 1: classification of matter");
  sb.rect(0, 0, 720, 400, { fill: BG });
  const node = (x: number, y: number, w: number, t: string, fill: string, stroke: string, sub = "") => {
    sb.rect(x - w / 2, y - 22, w, 44, { rx: 10, fill, stroke, sw: 2.2 });
    sb.text(x, y + (sub ? -2 : 5), t, { size: 14.5, fill: INK });
    if (sub) sb.text(x, y + 14, sub, { size: 11.5, fill: GREY });
  };
  node(360, 36, 150, "MATTER", LYELLOW, "#a16207");
  sb.line(360, 58, 360, 78, { stroke: GREY, sw: 2 }); sb.line(190, 78, 530, 78, { stroke: GREY, sw: 2 });
  sb.line(190, 78, 190, 100, { stroke: GREY, sw: 2 }); sb.line(530, 78, 530, 100, { stroke: GREY, sw: 2 });
  node(190, 122, 200, "PURE SUBSTANCES", LBLUE, BLUE, "one kind of particle");
  node(530, 122, 200, "MIXTURES", LORANGE, ORANGE, "two or more substances");
  sb.line(190, 144, 190, 168, { stroke: GREY, sw: 2 }); sb.line(100, 168, 280, 168, { stroke: GREY, sw: 2 });
  sb.line(100, 168, 100, 190, { stroke: GREY, sw: 2 }); sb.line(280, 168, 280, 190, { stroke: GREY, sw: 2 });
  node(100, 212, 150, "ELEMENTS", LGREEN, GREEN); node(280, 212, 150, "COMPOUNDS", LPURPLE, PURPLE);
  sb.line(530, 144, 530, 168, { stroke: GREY, sw: 2 }); sb.line(440, 168, 620, 168, { stroke: GREY, sw: 2 });
  sb.line(440, 168, 440, 190, { stroke: GREY, sw: 2 }); sb.line(620, 168, 620, 190, { stroke: GREY, sw: 2 });
  node(440, 212, 150, "UNIFORM", LTEAL, TEAL); node(620, 212, 150, "NON-UNIFORM", LRED, RED);
  const ex = (x: number, a: string, b: string) => { sb.text(x, 262, a, { size: 12.5, fill: GREY }); sb.text(x, 280, b, { size: 12.5, fill: GREY }); };
  ex(100, "hydrogen, oxygen,", "gold, iron, sulfur"); ex(280, "water, salt, sugar,", "iron sulfide");
  ex(440, "air, sugar solution,", "brass, vinegar"); ex(620, "sand and water,", "sprout salad");
  sb.rect(40, 316, 640, 60, { rx: 12, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
  sb.text(360, 342, "Pure substances cannot be separated by any physical process", { size: 14, fill: INK });
  sb.text(360, 364, "Mixtures can be separated by physical methods", { size: 13, fill: GREY });
  return sb.build();
}

// ── uniform and non-uniform mixtures ──
function mixtypes(): Scene {
  const sb = new SceneBuilder(720, 340, "Fig. 2: a uniform mixture and a non-uniform mixture");
  sb.rect(0, 0, 720, 340, { fill: BG });
  sb.rect(30, 30, 310, 200, { rx: 10, fill: "#ffffff", stroke: TEAL, sw: 2.5 });
  for (let k = 0; k < 44; k++) atom(sb, 52 + rnd(k, 3) * 266, 52 + rnd(k, 8) * 160, 7, k % 3 === 0 ? SCOL : HCOL, k % 3 === 0 ? SDARK : HDARK);
  sb.text(185, 256, "Uniform mixture: sugar in water", { size: 14.5, fill: INK });
  sb.text(185, 278, "evenly spread, same throughout", { size: 13, fill: GREY });
  sb.rect(380, 30, 310, 200, { rx: 10, fill: "#ffffff", stroke: RED, sw: 2.5 });
  for (let k = 0; k < 30; k++) atom(sb, 400 + (k % 10) * 13 + rnd(k, 5) * 6, 160 + Math.floor(k / 10) * 15 + rnd(k, 6) * 5, 6, "#d6b98c", "#78350f");
  for (let k = 0; k < 24; k++) atom(sb, 400 + rnd(k, 11) * 270, 50 + rnd(k, 12) * 80, 7, HCOL, HDARK);
  sb.text(535, 256, "Non-uniform mixture: sand and water", { size: 14.5, fill: INK });
  sb.text(535, 278, "parts seen separately, differ from place to place", { size: 13, fill: GREY });
  sb.text(360, 322, "Both are mixtures: each component keeps its own properties", { size: 14, fill: INK });
  return sb.build();
}

// ── particles in element, compound, mixture ──
function particles(): Scene {
  const sb = new SceneBuilder(720, 400, "Fig. 3: particles in an element, a compound and a mixture");
  sb.rect(0, 0, 720, 400, { fill: BG });
  const x0 = [20, 250, 480];
  x0.forEach((x) => sb.rect(x, 20, 220, 190, { rx: 10, fill: "#ffffff", stroke: "#475569", sw: 2 }));
  // element: oxygen molecules O2
  [[60, 60], [150, 70], [90, 120], [170, 140], [60, 170], [120, 175], [190, 100]].forEach((p, i) => {
    atom(sb, x0[0] + p[0] - 8, p[1] + (i % 2) * 4, 11, OCOL, ODARK); atom(sb, x0[0] + p[0] + 10, p[1] + (i % 2) * 4, 11, OCOL, ODARK);
  });
  // compound: water molecules H2O
  [[70, 60], [160, 70], [80, 125], [170, 135], [60, 175], [140, 180]].forEach((p, i) => {
    const o = x0[1] + p[0], y = p[1];
    atom(sb, o, y, 12, OCOL, ODARK); atom(sb, o - 15, y + 12 - (i % 2) * 2, 8, HCOL, HDARK); atom(sb, o + 15, y + 12 - (i % 2) * 2, 8, HCOL, HDARK);
  });
  // mixture: hydrogen and oxygen molecules lying separately
  [[50, 55, 0], [150, 70, 1], [90, 110, 1], [180, 130, 0], [60, 160, 0], [130, 170, 1], [190, 60, 0]].forEach((p) => {
    if (p[2] === 0) { atom(sb, x0[2] + p[0] - 7, p[1], 8, HCOL, HDARK); atom(sb, x0[2] + p[0] + 7, p[1], 8, HCOL, HDARK); }
    else { atom(sb, x0[2] + p[0] - 9, p[1], 11, OCOL, ODARK); atom(sb, x0[2] + p[0] + 9, p[1], 11, OCOL, ODARK); }
  });
  ["Element (oxygen)", "Compound (water)", "Mixture (hydrogen and oxygen)"].forEach((t, i) => sb.text(x0[i] + 110, 236, t, { size: 14.5, fill: INK }));
  ["only one kind of atom", "different atoms joined in a fixed ratio", "different molecules, just mixed"].forEach((t, i) => sb.text(x0[i] + 110, 258, t, { size: 12.5, fill: GREY }));
  sb.circle(80, 324, 9, { fill: OCOL, stroke: ODARK, sw: 1.6 }); sb.text(96, 329, "oxygen atom", { size: 13, fill: INK, anchor: "start" });
  sb.circle(250, 324, 7, { fill: HCOL, stroke: HDARK, sw: 1.6 }); sb.text(264, 329, "hydrogen atom", { size: 13, fill: INK, anchor: "start" });
  sb.text(360, 372, "In the compound the atoms are joined; in the mixture the molecules are only together", { size: 13.5, fill: GREY });
  return sb.build();
}

// ── air as a mixture ──
function air(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 4: air is a uniform mixture of gases");
  sb.rect(0, 0, 720, 360, { fill: BG });
  sb.rect(40, 24, 350, 270, { rx: 12, fill: "#ffffff", stroke: "#475569", sw: 2.5 });
  const spec: [string, string, number][] = [[HCOL, HDARK, 24], [OCOL, ODARK, 11], [CCOL, CDARK, 3], ["#a78bfa", "#5b21b6", 2], ["#4ade80", "#166534", 3]];
  let k = 0;
  spec.forEach((s, si) => { for (let j = 0; j < s[2]; j++, k++) atom(sb, 62 + rnd(k, 4) * 306, 46 + rnd(k, 9) * 226, si === 0 ? 8 : 7, s[0], s[1]); });
  const lg: [string, string, string][] = [[HCOL, HDARK, "Nitrogen: about 78%, does not burn"], [OCOL, ODARK, "Oxygen: keeps us alive, helps burning"], ["#4ade80", "#166534", "Water vapour: makes droplets when cooled"], [CCOL, CDARK, "Carbon dioxide: lime water milky"], ["#a78bfa", "#5b21b6", "Argon: another gas in air"]];
  lg.forEach((l, i) => { sb.circle(424, 52 + i * 46, 9, { fill: l[0], stroke: l[1], sw: 1.6 }); sb.text(442, 57 + i * 46, l[2], { size: 12, fill: INK, anchor: "start" }); });
  sb.text(215, 322, "Air in a jar: the gases are evenly mixed", { size: 14, fill: INK });
  sb.text(215, 344, "each gas keeps its own properties", { size: 13, fill: GREY });
  return sb.build();
}

// ── lime water and dust ──
function limewater(): Scene {
  const sb = new SceneBuilder(720, 340, "Fig. 5: lime water turns milky in air");
  sb.rect(0, 0, 720, 340, { fill: BG });
  const dish = (x: number, milky: boolean) => {
    sb.ellipse(x, 150, 120, 40, { fill: "#f1f5f9", stroke: "#475569", sw: 2.5 });
    sb.ellipse(x, 142, 108, 32, { fill: milky ? "#f8fafc" : "#dbeafe", stroke: milky ? "#cbd5e1" : "#93c5fd", sw: 1.5 });
    if (milky) for (let k = 0; k < 26; k++) sb.circle(x - 90 + rnd(k, 3) * 180, 132 + rnd(k, 7) * 20, 2.6, { fill: "#cbd5e1" });
  };
  dish(160, false); dish(560, true);
  sb.arrow(300, 140, 420, 140, { stroke: GREY, sw: 3 }); sb.text(360, 120, "a few hours", { size: 13, fill: GREY });
  sb.text(160, 226, "Clear lime water in a petri dish", { size: 14, fill: INK }); sb.text(560, 226, "Lime water turned milky", { size: 14, fill: INK });
  sb.rect(60, 258, 600, 56, { rx: 12, fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.text(360, 282, "Calcium hydroxide + Carbon dioxide gives Calcium carbonate + Water", { size: 14, fill: INK });
  sb.text(360, 302, "Tiny white calcium carbonate particles make the water milky", { size: 12.5, fill: GREY });
  return sb.build();
}

function dust(): Scene {
  const sb = new SceneBuilder(720, 330, "Fig. 6: dust particles settle on a black sheet of paper");
  sb.rect(0, 0, 720, 330, { fill: BG });
  const sheet = (x: number, dusty: boolean) => {
    sb.rect(x, 30, 260, 170, { rx: 6, fill: "#1e293b", stroke: "#0f172a", sw: 2.5 });
    if (dusty) for (let k = 0; k < 60; k++) sb.circle(x + 12 + rnd(k, 3) * 236, 42 + rnd(k, 8) * 146, 1.8 + rnd(k, 5) * 1.4, { fill: "#e2e8f0" });
  };
  sheet(60, false); sheet(400, true);
  sb.text(190, 226, "(a) Clean black sheet", { size: 14, fill: INK }); sb.text(530, 226, "(b) After a few hours near a window", { size: 14, fill: INK });
  sb.arrow(326, 115, 394, 115, { stroke: GREY, sw: 3 });
  sb.text(360, 280, "Dust is suspended in the air. It is a pollutant, not a true part of air.", { size: 14, fill: INK });
  sb.text(360, 304, "Its kind and amount change from place to place and from time to time.", { size: 13, fill: GREY });
  return sb.build();
}

// ── electrolysis of water ──
function electrolysis(): Scene {
  const sb = new SceneBuilder(720, 420, "Fig. 7: passing electricity through water");
  sb.rect(0, 0, 720, 420, { fill: BG });
  sb.rect(190, 150, 340, 190, { rx: 8, fill: "#e0f2fe", stroke: "#475569", sw: 2.5 });
  sb.rect(310, 300, 100, 40, { rx: 4, fill: "#64748b", stroke: "#334155", sw: 2 });
  sb.text(360, 325, "9 V battery", { size: 12.5, fill: "#ffffff" });
  sb.rect(262, 262, 8, 38, { fill: "#94a3b8" }); sb.rect(450, 262, 8, 38, { fill: "#94a3b8" });
  const tube = (x: number, h: number, col: string, dark: string, name: string, vol: string) => {
    sb.rect(x - 24, 40, 48, 240, { rx: 6, fill: "#ffffff", stroke: "#475569", sw: 2.5 });
    sb.rect(x - 22, 42 + (200 - h), 44, 236 - (200 - h), { fill: "#e0f2fe" });
    for (let k = 0; k < 6; k++) sb.circle(x - 10 + (k % 3) * 10, 270 - (k * 11) % 40, 3, { fill: "#ffffff", stroke: "#0369a1", sw: 1 });
    void col; void dark;
    sb.text(x, 22, name, { size: 14, fill: INK });
    sb.text(x, 372, vol, { size: 13, fill: GREY });
  };
  tube(266, 65, HCOL, HDARK, "Hydrogen", "double the volume"); tube(454, 130, OCOL, ODARK, "Oxygen", "half the volume");
  // gas region labels inside tubes
  sb.text(266, 120, "H", { size: 22, fill: HDARK }); sb.text(454, 92, "O", { size: 22, fill: ODARK });
  sb.text(360, 176, "Water with a few", { size: 12, fill: INK }); sb.text(360, 194, "drops of dilute", { size: 12, fill: INK }); sb.text(360, 212, "sulfuric acid", { size: 12, fill: INK });
  sb.text(360, 402, "Water gives hydrogen and oxygen, so water is a compound", { size: 14, fill: INK });
  return sb.build();
}

// ── gas tests ──
function gastests(): Scene {
  const sb = new SceneBuilder(720, 330, "Fig. 8: testing hydrogen and oxygen with a burning candle");
  sb.rect(0, 0, 720, 330, { fill: BG });
  const t = (x: number, name: string, res: string, bright: boolean) => {
    sb.rect(x - 28, 110, 56, 130, { rx: 8, fill: "#ffffff", stroke: "#475569", sw: 2.5 });
    sb.rect(x - 120, 78, 8, 54, { rx: 3, fill: "#fef3c7", stroke: "#a16207", sw: 1.6 });
    sb.circle(x - 116, 62, bright ? 17 : 11, { fill: bright ? "#fef08a" : "#fbbf24", stroke: bright ? "#f59e0b" : "#d97706", sw: 2 });
    sb.arrow(x - 90, 72, x - 40, 100, { stroke: GREY, sw: 2 });
    sb.text(x, 266, name, { size: 15, fill: INK }); sb.text(x, 288, res, { size: 13.5, fill: GREY });
    if (!bright) { sb.text(x + 40, 100, "POP!", { size: 16, fill: RED, anchor: "start" }); }
  };
  t(190, "Hydrogen gas", "burns with a pop sound", false); t(530, "Oxygen gas", "the flame glows brighter", true);
  sb.text(360, 318, "Hydrogen is a fuel, oxygen helps burning, but water puts out fire", { size: 13.5, fill: INK });
  return sb.build();
}

// ── water and salt compounds ──
function waterSalt(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 9: water and common salt are compounds");
  sb.rect(0, 0, 720, 360, { fill: BG });
  sb.rect(30, 24, 320, 230, { rx: 12, fill: "#ffffff", stroke: BLUE, sw: 2.5 });
  atom(sb, 190, 100, 30, OCOL, ODARK, "O"); atom(sb, 134, 158, 20, HCOL, HDARK, "H"); atom(sb, 246, 158, 20, HCOL, HDARK, "H");
  sb.text(190, 222, "H and O in the ratio 2 : 1", { size: 14, fill: INK });
  sb.text(190, 280, "Water: hydrogen + oxygen", { size: 14.5, fill: INK });
  sb.rect(370, 24, 320, 230, { rx: 12, fill: "#ffffff", stroke: PURPLE, sw: 2.5 });
  atom(sb, 480, 124, 34, "#c4b5fd", "#5b21b6", "Na"); atom(sb, 580, 124, 34, "#86efac", "#166534", "Cl");
  sb.line(514, 124, 546, 124, { stroke: INK, sw: 3 });
  sb.text(530, 222, "Na and Cl in the ratio 1 : 1", { size: 14, fill: INK });
  sb.text(530, 280, "Common salt: sodium + chlorine", { size: 14.5, fill: INK });
  sb.text(360, 332, "A compound has a fixed ratio and properties unlike those of its elements", { size: 13.5, fill: GREY });
  return sb.build();
}

// ── heating sugar ──
function sugarHeat(): Scene {
  const sb = new SceneBuilder(720, 380, "Fig. 10: heating sugar in a boiling tube");
  sb.rect(0, 0, 720, 380, { fill: BG });
  sb.rect(200, 70, 150, 40, { rx: 6, fill: "#94a3b8", stroke: "#475569", sw: 2 });
  sb.rect(230, 90, 150, 44, { rx: 10, fill: "#ffffff", stroke: "#475569", sw: 2.5 });
  sb.rect(236, 100, 66, 28, { rx: 5, fill: "#1f2937" });
  [[372, 100], [364, 114], [376, 122]].forEach((d) => sb.circle(d[0], d[1], 3, { fill: "#38bdf8", stroke: "#0369a1", sw: 1 }));
  sb.ellipse(262, 190, 14, 20, { fill: "#fbbf24", stroke: "#b45309", sw: 2 });
  sb.rect(256, 210, 12, 28, { fill: "#cbd5e1", stroke: "#64748b", sw: 1.5 });
  sb.text(120, 150, "Boiling tube", { size: 13, fill: INK }); sb.text(120, 168, "held with a holder", { size: 12, fill: GREY });
  const step = (x: number, col: string, t: string, s: string) => { sb.rect(x, 260, 60, 34, { rx: 6, fill: col, stroke: "#475569", sw: 2 }); sb.text(x + 30, 318, t, { size: 13.5, fill: INK }); sb.text(x + 30, 336, s, { size: 12, fill: GREY }); };
  step(420, "#fff7ed", "Sugar", "white"); step(520, "#a16207", "Heating", "turns brown"); step(620, "#1f2937", "Charring", "turns black");
  sb.arrow(484, 277, 516, 277, { stroke: GREY, sw: 2.5 }); sb.arrow(584, 277, 616, 277, { stroke: GREY, sw: 2.5 });
  sb.text(500, 120, "Water droplets near", { size: 12.5, fill: INK, anchor: "start" }); sb.text(500, 138, "the open end", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(500, 174, "Black carbon is left behind", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(360, 368, "Sugar gives carbon and water, so sugar is a compound of carbon, hydrogen and oxygen", { size: 13, fill: GREY });
  return sb.build();
}

// ── iron and sulfur: mixture and compound ──
function ironSulfur(): Scene {
  const sb = new SceneBuilder(720, 420, "Fig. 11: a mixture and a compound of iron and sulfur");
  sb.rect(0, 0, 720, 420, { fill: BG });
  const dish = (x: number, mix: boolean) => {
    sb.ellipse(x, 130, 130, 56, { fill: "#f1f5f9", stroke: "#475569", sw: 2.5 });
    if (mix) for (let k = 0; k < 40; k++) sb.circle(x - 100 + rnd(k, 3) * 200, 108 + rnd(k, 7) * 44, 4, { fill: k % 2 ? "#fde047" : "#1f2937", stroke: k % 2 ? "#a16207" : "#000000", sw: 0.8 });
    else sb.ellipse(x, 130, 100, 36, { fill: "#1f2937", stroke: "#000000", sw: 1.5 });
  };
  dish(180, true); dish(540, false);
  sb.arrow(330, 128, 400, 128, { stroke: RED, sw: 3.5 }); sb.text(365, 112, "heat", { size: 13, fill: RED });
  sb.text(180, 214, "Sample A: mixture", { size: 14.5, fill: INK }); sb.text(180, 234, "iron and sulfur, black and yellow", { size: 12.5, fill: GREY });
  sb.text(540, 214, "Sample B: iron sulfide", { size: 14.5, fill: INK }); sb.text(540, 234, "one black substance throughout", { size: 12.5, fill: GREY });
  const magnet = (x: number, pulled: boolean) => {
    sb.rect(x - 24, 262, 48, 26, { rx: 4, fill: "#ef4444", stroke: "#7f1d1d", sw: 2 }); sb.rect(x - 24, 262, 24, 26, { rx: 4, fill: "#3b82f6", stroke: "#1e3a8a", sw: 2 });
    if (pulled) for (let k = 0; k < 7; k++) sb.circle(x - 18 + k * 6, 298 + (k % 2) * 4, 2.6, { fill: "#1f2937" });
  };
  magnet(180, true); magnet(540, false);
  sb.text(180, 330, "Magnet pulls the iron filings", { size: 13.5, fill: INK }); sb.text(540, 330, "Magnet has no effect", { size: 13.5, fill: INK });
  sb.text(360, 380, "Iron 5.6 g + Sulfur 3.2 g gives Iron sulfide 8.8 g", { size: 14, fill: INK });
  sb.text(360, 402, "Dilute hydrochloric acid: A gives odourless hydrogen, B gives rotten egg smell gas", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── alloys ──
function alloys(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 12: some alloys and what they are made of");
  sb.rect(0, 0, 720, 360, { fill: BG });
  const row = (y: number, name: string, parts: [string, number, string][]) => {
    sb.text(50, y + 22, name, { size: 14.5, fill: INK, anchor: "start" });
    let x = 210; const total = 460;
    const sum = parts.reduce((a, p) => a + p[1], 0);
    parts.forEach((p) => { const w = (total * p[1]) / sum; sb.rect(x, y, w, 40, { fill: p[2], stroke: "#475569", sw: 1.8 }); sb.text(x + w / 2, y + 25, p[0], { size: 12.5, fill: INK }); x += w; });
  };
  row(30, "Bronze (Kamsya)", [["Copper 4 parts", 4, "#fdba74"], ["Tin 1 part", 1, "#cbd5e1"]]);
  row(100, "Brass", [["Copper", 7, "#fdba74"], ["Zinc", 3, "#bae6fd"]]);
  row(170, "Stainless steel", [["Iron", 4.5, "#e2e8f0"], ["Nickel", 1.5, "#bbf7d0"], ["Chromium", 1.8, "#ddd6fe"], ["C", 0.9, "#9ca3af"]]);
  sb.rect(40, 250, 640, 82, { rx: 12, fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(360, 278, "In 100 g of bronze: 80 g of copper and 20 g of tin", { size: 14.5, fill: INK });
  sb.text(360, 302, "An alloy is a uniform mixture of metals (it may hold a little carbon)", { size: 13, fill: GREY });
  sb.text(360, 322, "C is a small amount of carbon. Brass and steel bars are not to scale", { size: 12, fill: GREY });
  return sb.build();
}

// ── minerals ──
function minerals(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 13: a rock is a mixture of minerals");
  sb.rect(0, 0, 720, 360, { fill: BG });
  sb.poly([[40, 140], [90, 50], [220, 30], [300, 90], [280, 190], [150, 220], [60, 200]], { fill: "#d1d5db", stroke: "#4b5563", sw: 2.5 });
  const cols = ["#f9a8d4", "#a5b4fc", "#fde68a", "#86efac", "#cbd5e1", "#fdba74"];
  for (let k = 0; k < 18; k++) sb.circle(80 + rnd(k, 3) * 190, 70 + rnd(k, 8) * 120, 6 + rnd(k, 5) * 7, { fill: cols[k % 6], stroke: "#475569", sw: 1.2 });
  sb.text(170, 252, "A rock: a mixture of minerals", { size: 14.5, fill: INK });
  sb.text(170, 274, "seen with eyes, a lens or a microscope", { size: 12.5, fill: GREY });
  const lg: [string, string][] = [["#f9a8d4", "Quartz"], ["#a5b4fc", "Calcite"], ["#fde68a", "Mica"], ["#86efac", "Olivine"], ["#cbd5e1", "Pyroxene"], ["#fdba74", "Talc"]];
  lg.forEach((l, i) => { sb.circle(380, 54 + i * 34, 9, { fill: l[0], stroke: "#475569", sw: 1.3 }); sb.text(400, 59 + i * 34, l[1], { size: 13.5, fill: INK, anchor: "start" }); });
  sb.rect(500, 40, 190, 190, { rx: 12, fill: LYELLOW, stroke: "#a16207", sw: 2 });
  sb.text(595, 70, "Native minerals", { size: 14, fill: INK });
  ["Gold, silver, copper", "Sulfur, carbon"].forEach((t, i) => sb.text(595, 100 + i * 24, t, { size: 13, fill: GREY }));
  sb.text(595, 160, "pure elements,", { size: 13, fill: INK }); sb.text(595, 180, "not compounds", { size: 13, fill: INK });
  sb.text(360, 326, "Most minerals are compounds; a few are pure elements", { size: 14, fill: INK });
  return sb.build();
}

// ── Dhokra art ──
function dhokra(): Scene {
  const sb = new SceneBuilder(720, 340, "Fig. 14: making a Dhokra figure");
  sb.rect(0, 0, 720, 340, { fill: BG });
  const steps: [string, string, string][] = [["1. Wax model", "shape the design in beeswax", "#fde68a"], ["2. Clay mould", "cover it with clay", "#d6b98c"], ["3. Hollow space", "clay hardens, wax melts out", "#e5e7eb"], ["4. Molten metal", "fill with brass or bronze", "#fb923c"]];
  steps.forEach((s, i) => {
    const x = 30 + i * 170;
    sb.rect(x, 30, 150, 150, { rx: 12, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
    sb.ellipse(x + 75, 105, 40, 56, { fill: i === 1 ? "#d6b98c" : i === 2 ? "#d6b98c" : s[2], stroke: "#475569", sw: 2 });
    if (i === 1) sb.ellipse(x + 75, 105, 22, 38, { fill: "#fde68a", stroke: "#a16207", sw: 1.5 });
    if (i === 2) sb.ellipse(x + 75, 105, 22, 38, { fill: "#ffffff", stroke: "#a16207", sw: 1.5 });
    if (i === 3) sb.ellipse(x + 75, 105, 22, 38, { fill: "#fb923c", stroke: "#9a3412", sw: 1.5 });
    if (i < 3) sb.arrow(x + 152, 105, x + 168, 105, { stroke: GREY, sw: 2.5 });
    sb.text(x + 75, 210, s[0], { size: 14, fill: INK }); sb.text(x + 75, 232, s[1], { size: 12, fill: GREY });
  });
  sb.text(360, 296, "Dhokra: an old metal craft of Bihar and Odisha, made with the alloys brass or bronze", { size: 13.5, fill: INK });
  return sb.build();
}

function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Matter and mixtures", col: "#7c3aed", tint: "#ede9fe", leaves: ["Components keep properties", "Uniform, non-uniform", "Alloys, air"] },
    { n: "2", t: "Types of mixtures", col: "#2563eb", tint: "#dbeafe", leaves: ["Gas and gas, gas and liquid", "Liquid and liquid, solid and liquid", "Solid and solid, solid and gas"] },
    { n: "3", t: "Pure substances", col: "#0f766e", tint: "#ccfbf1", leaves: ["One kind of particle", "Not separated physically", "Element or compound"] },
    { n: "4", t: "Elements", col: "#c2410c", tint: "#ffedd5", leaves: ["Cannot be broken down", "Atoms and molecules", "Metals, non-metals, metalloids"] },
    { n: "5", t: "Compounds", col: "#15803d", tint: "#dcfce7", leaves: ["Fixed ratio, new properties", "Water, salt, sugar", "Chemical methods only"] },
    { n: "6", t: "Iron and sulfur", col: "#a21caf", tint: "#fae8ff", leaves: ["Sample A mixture", "Sample B iron sulfide", "Magnet and acid tests"] },
    { n: "7", t: "Uses", col: "#0369a1", tint: "#e0f2fe", leaves: ["Medicines, fertilisers", "Alloys: stainless steel", "Graphene aerogel"] },
    { n: "8", t: "Minerals", col: "#b91c1c", tint: "#fee2e2", leaves: ["Fixed composition", "Native minerals", "Dhokra art"] },
  ];
  return mindMapScene("Elements, Compounds and Mixtures: the whole chapter", ["ELEMENTS", "COMPOUNDS", "MIXTURES"], brs, [
    ["Mixture: just mixed", "keeps properties", "physical separation", "#2563eb"],
    ["Compound: joined", "fixed ratio", "new properties", "#15803d"],
    ["Element: one kind", "of atom", "cannot be broken down", "#c2410c"],
  ]);
}

export const EC_DIAGRAMS: Record<string, () => Scene> = {
  ec_classify: classify, ec_mixtypes: mixtypes, ec_particles: particles, ec_air: air, ec_lime: limewater, ec_dust: dust, ec_electro: electrolysis, ec_gastests: gastests,
  ec_watersalt: waterSalt, ec_sugarheat: sugarHeat, ec_ironsulfur: ironSulfur, ec_alloys: alloys, ec_minerals: minerals, ec_dhokra: dhokra, ec_mindmap: mindMap,
};
void [LGREY, GREEN, ICOL, IDARK];
