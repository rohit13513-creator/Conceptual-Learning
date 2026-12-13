import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, PURPLE, LPURPLE, GREY, RED, LRED, TEAL, LTEAL, LYELLOW } from "./harmKit";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Science "The Invisible Living World: Beyond Our Naked Eye" (Curiosity, Chapter 2).
// Names and captions sit below a picture, never over it. Positions are fixed numbers, so every picture is the same each time.

const BG = "#f8fafc";
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

// ── lens and magnifying ──
function magnify(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 1: a lens and a water-filled flask make small things look bigger");
  sb.rect(0, 0, 720, 360, { fill: BG });
  // lens, thick in the middle and thin at the edges, like a lentil seed
  { const up: [number, number][] = [], dn: [number, number][] = []; for (let k = 0; k <= 16; k++) { const x = 60 + k * 7.5, d = 62 * Math.sin((Math.PI * k) / 16); up.push([x, 130 - d]); dn.unshift([x, 130 + d]); } sb.poly([...up, ...dn], { fill: "#bae6fd", stroke: BLUE, sw: 3 }); }
  sb.line(30, 130, 210, 130, { stroke: GREY, sw: 1.5, dash: "5 5" });
  sb.text(120, 232, "Lens", { size: 15, fill: INK }); sb.text(120, 252, "thick in the middle,", { size: 12, fill: GREY }); sb.text(120, 270, "thin at the edges", { size: 12, fill: GREY });
  // water flask
  sb.circle(360, 140, 62, { fill: "#dbeafe", stroke: BLUE, sw: 3 });
  sb.rect(346, 56, 28, 24, { fill: "#dbeafe", stroke: BLUE, sw: 3 }); sb.rect(342, 46, 36, 10, { rx: 3, fill: "#a16207", stroke: "#713f12", sw: 1.5 });
  sb.text(360, 148, "ABC", { size: 30, fill: INK });
  sb.text(360, 232, "Round flask of water", { size: 15, fill: INK }); sb.text(360, 252, "letters look larger", { size: 12, fill: GREY }); sb.text(360, 270, "when seen through it", { size: 12, fill: GREY });
  // ant
  const ant = (x: number, y: number, s: number) => { sb.circle(x - 22 * s, y, 8 * s, { fill: "#7c2d12", stroke: "#431407", sw: 1.5 }); sb.circle(x, y, 11 * s, { fill: "#9a3412", stroke: "#431407", sw: 1.5 }); sb.ellipse(x + 26 * s, y, 15 * s, 11 * s, { fill: "#7c2d12", stroke: "#431407", sw: 1.5 });
    [-8, 0, 8].forEach((d) => { sb.line(x + d * s, y + 8 * s, x + (d - 5) * s, y + 24 * s, { stroke: "#431407", sw: 2 * s }); sb.line(x + d * s, y - 8 * s, x + (d - 5) * s, y - 24 * s, { stroke: "#431407", sw: 2 * s }); }); };
  sb.circle(600, 140, 62, { fill: "#fef9c3", stroke: ORANGE, sw: 3 }); sb.line(646, 186, 690, 232, { stroke: "#78350f", sw: 8 });
  ant(600, 140, 1.15);
  sb.text(600, 232, "Magnifying glass", { size: 15, fill: INK }); sb.text(600, 252, "body parts of an ant", { size: 12, fill: GREY }); sb.text(600, 270, "are seen clearly", { size: 12, fill: GREY });
  sb.text(360, 336, "Better lenses led to the microscope, which opened up a hidden world of tiny living beings", { size: 13, fill: INK });
  return sb.build();
}

// ── how much do microscopes magnify ──
function scales(): Scene {
  const sb = new SceneBuilder(720, 340, "Fig. 2: how much different microscopes magnify (about)");
  sb.rect(0, 0, 720, 340, { fill: BG });
  const rows: [string, string, number, string, string][] = [
    ["Robert Hooke's microscope (1665)", "200 to 300 times", 120, "#93c5fd", BLUE],
    ["School (light) microscope", "100 to 400 times", 150, "#86efac", GREEN],
    ["Electron microscope", "10,00,000 times", 460, "#fdba74", ORANGE],
  ];
  rows.forEach((r, i) => {
    const y = 50 + i * 80;
    sb.text(30, y - 8, r[0], { size: 14, fill: INK, anchor: "start" });
    sb.rect(30, y + 4, r[2], 28, { rx: 6, fill: r[3], stroke: r[4], sw: 2.5 });
    sb.text(30 + r[2] + 12, y + 24, r[1], { size: 14, fill: INK, anchor: "start" });
  });
  sb.text(360, 296, "The bars are not to scale. An electron microscope shows even the tiny parts inside a cell", { size: 12.5, fill: GREY });
  sb.text(360, 320, "A foldable paper microscope is cheap and brings the tiny world to many people", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── Hooke and the cork ──
function hooke(): Scene {
  const sb = new SceneBuilder(720, 380, "Fig. 3: cork cells drawn by Robert Hooke in 1665");
  sb.rect(0, 0, 720, 380, { fill: BG });
  sb.rect(40, 30, 300, 250, { rx: 12, fill: "#fef3c7", stroke: "#a16207", sw: 3 });
  for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) { const x = 66 + c * 34, y = 56 + r * 38 + (c % 2) * 6; sb.rect(x, y, 28, 32, { rx: 3, fill: "#fffbeb", stroke: "#b45309", sw: 1.5 }); }
  sb.text(190, 310, "Cork slice: many small, empty rooms", { size: 13.5, fill: INK }); sb.text(190, 330, "like a honeycomb. Hooke called each space a cell", { size: 12.5, fill: GREY });
  // two scientists
  sb.rect(390, 30, 290, 112, { rx: 12, fill: LBLUE, stroke: BLUE, sw: 2.5 });
  sb.text(535, 62, "Robert Hooke", { size: 16, fill: INK }); sb.text(535, 86, "1665: first saw cells in cork", { size: 12.5, fill: GREY }); sb.text(535, 106, "Book: Micrographia (drawings)", { size: 12.5, fill: GREY }); sb.text(535, 126, "First use of the word 'cell'", { size: 12.5, fill: GREY });
  sb.rect(390, 168, 290, 112, { rx: 12, fill: LGREEN, stroke: GREEN, sw: 2.5 });
  sb.text(535, 200, "Antonie van Leeuwenhoek", { size: 16, fill: INK }); sb.text(535, 224, "Dutch scientist, 1660s", { size: 12.5, fill: GREY }); sb.text(535, 244, "Better lenses: saw bacteria", { size: 12.5, fill: GREY }); sb.text(535, 264, "and blood cells. Father of Microbiology", { size: 12.5, fill: GREY });
  sb.text(360, 362, "A cell is the basic structural and functional unit of life", { size: 13.5, fill: INK });
  return sb.build();
}

// ── onion peel and cheek cells ──
function tissue(): Scene {
  const sb = new SceneBuilder(720, 400, "Fig. 4: plant cells (onion peel) and animal cells (human cheek)");
  sb.rect(0, 0, 720, 400, { fill: BG });
  sb.rect(30, 24, 310, 260, { rx: 12, fill: "#fdf2f8", stroke: "#be185d", sw: 2.5 });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const x = 52 + c * 70, y = 44 + r * 46; sb.rect(x, y, 66, 42, { fill: "#fbcfe8", stroke: "#9d174d", sw: 2.2 }); sb.circle(x + 33, y + 21, 7, { fill: "#a21caf", stroke: "#701a75", sw: 1.4 }); }
  sb.text(185, 312, "Onion peel: nearly rectangular cells,", { size: 13, fill: INK }); sb.text(185, 332, "closely packed like bricks in a wall", { size: 12.5, fill: GREY }); sb.text(185, 352, "cell wall and nucleus (stain: safranin)", { size: 12.5, fill: GREY });
  sb.rect(380, 24, 310, 260, { rx: 12, fill: "#eff6ff", stroke: BLUE, sw: 2.5 });
  const spots: [number, number, number][] = [[430, 70, 0], [520, 62, 1], [610, 80, 2], [455, 140, 3], [560, 135, 4], [645, 150, 5], [430, 215, 6], [525, 210, 7], [615, 225, 8]];
  spots.forEach((s) => { const a = 26 + rnd(s[2], 2) * 6, b = 20 + rnd(s[2], 3) * 6; sb.poly([[s[0] - a, s[1]], [s[0] - a / 2, s[1] - b], [s[0] + a / 2, s[1] - b + 2], [s[0] + a, s[1] + 3], [s[0] + a / 2, s[1] + b], [s[0] - a / 2, s[1] + b - 2]], { fill: "#bfdbfe", stroke: "#1d4ed8", sw: 2 }); sb.circle(s[0], s[1], 7, { fill: "#2563eb", stroke: "#1e3a8a", sw: 1.4 }); });
  sb.text(535, 312, "Cheek cells: thin, flat, many-sided,", { size: 13, fill: INK }); sb.text(535, 332, "no cell wall", { size: 12.5, fill: GREY }); sb.text(535, 352, "(stain: methylene blue)", { size: 12.5, fill: GREY });
  sb.text(360, 386, "A stain makes cells easy to see. Glycerin stops them from drying", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── parts of animal and plant cell ──
function cellparts(): Scene {
  const sb = new SceneBuilder(760, 430, "Fig. 5: an animal cell and a plant cell");
  sb.rect(0, 0, 760, 430, { fill: BG });
  // animal cell
  sb.ellipse(180, 170, 120, 100, { fill: "#fef3c7", stroke: "#b45309", sw: 4 });
  sb.ellipse(180, 170, 110, 90, { fill: "#fde68a", stroke: "#f59e0b", sw: 1.5 });
  sb.circle(180, 170, 32, { fill: "#a78bfa", stroke: "#5b21b6", sw: 3 }); sb.circle(188, 176, 9, { fill: "#6d28d9" });
  [[110, 130], [240, 120], [250, 215], [115, 220]].forEach((m) => sb.ellipse(m[0], m[1], 14, 8, { fill: "#fb923c", stroke: "#9a3412", sw: 1.5 }));
  sb.text(180, 300, "Animal cell", { size: 16, fill: INK });
  // plant cell
  sb.rect(430, 60, 300, 220, { rx: 12, fill: "#bbf7d0", stroke: "#166534", sw: 6 });
  sb.rect(442, 72, 276, 196, { rx: 8, fill: "#ecfccb", stroke: "#65a30d", sw: 2 });
  sb.rect(470, 110, 90, 130, { rx: 20, fill: "#bae6fd", stroke: "#0369a1", sw: 2 });
  sb.circle(640, 120, 26, { fill: "#a78bfa", stroke: "#5b21b6", sw: 3 }); sb.circle(646, 126, 7, { fill: "#6d28d9" });
  [[600, 195], [670, 215], [610, 235]].forEach((m) => sb.ellipse(m[0], m[1], 18, 9, { fill: "#22c55e", stroke: "#14532d", sw: 1.6 }));
  sb.text(580, 300, "Plant cell", { size: 16, fill: INK });
  // labels below with a key
  const key: [string, string][] = [["#6d28d9", "Nucleus: controls the cell"], ["#fde68a", "Cytoplasm: jelly where life processes happen"], ["#b45309", "Cell membrane: thin outer covering"], ["#fb923c", "Mitochondria (both cells)"], ["#166534", "Cell wall (plant only): gives strength"], ["#22c55e", "Chloroplasts (plant only): photosynthesis"], ["#bae6fd", "Large vacuole (plant): stores water and wastes"]];
  key.forEach((k, i) => { const x = i < 4 ? 40 : 420, y = 332 + (i % 4) * 24; sb.circle(x, y - 4, 7, { fill: k[0], stroke: "#334155", sw: 1.2 }); sb.text(x + 16, y, k[1], { size: 12.5, fill: INK, anchor: "start" }); });
  return sb.build();
}

// ── shapes of cells ──
function shapes(): Scene {
  const sb = new SceneBuilder(760, 360, "Fig. 6: cells have different shapes to suit their jobs");
  sb.rect(0, 0, 760, 360, { fill: BG });
  const box = (x: number) => sb.rect(x, 20, 170, 190, { rx: 12, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
  [20, 205, 390, 575].forEach(box);
  // cheek cell
  sb.poly([[50, 115], [70, 85], [135, 80], [165, 110], [140, 145], [75, 148]], { fill: "#bfdbfe", stroke: "#1d4ed8", sw: 2.5 }); sb.circle(108, 114, 10, { fill: "#2563eb" });
  // nerve cell
  sb.circle(290, 115, 18, { fill: "#fbcfe8", stroke: "#9d174d", sw: 2.5 });
  sb.line(272, 108, 235, 80, { stroke: "#9d174d", sw: 3 }); sb.line(272, 122, 235, 150, { stroke: "#9d174d", sw: 3 }); sb.line(235, 80, 222, 66, { stroke: "#9d174d", sw: 2 }); sb.line(235, 80, 222, 90, { stroke: "#9d174d", sw: 2 });
  sb.line(308, 115, 365, 115, { stroke: "#9d174d", sw: 3 });
  // muscle cell
  sb.poly([[420, 115], [480, 85], [545, 115], [480, 145]], { fill: "#fecaca", stroke: "#b91c1c", sw: 2.5 }); sb.circle(480, 115, 9, { fill: "#991b1b" });
  // plant tube
  sb.rect(630, 50, 40, 140, { rx: 6, fill: "#bbf7d0", stroke: "#166534", sw: 2.5 }); sb.line(630, 105, 670, 105, { stroke: "#166534", sw: 1.5, dash: "3 3" }); sb.line(630, 145, 670, 145, { stroke: "#166534", sw: 1.5, dash: "3 3" });
  const lab = (x: number, a: string, b: string, c: string) => { sb.text(x, 238, a, { size: 14.5, fill: INK }); sb.text(x, 258, b, { size: 12, fill: GREY }); sb.text(x, 276, c, { size: 12, fill: GREY }); };
  lab(105, "Cheek cell", "thin and flat", "forms a protective lining");
  lab(290, "Nerve cell", "long, with branches", "carries messages quickly");
  lab(475, "Muscle cell", "spindle-shaped, flexible", "contracts and relaxes");
  lab(660, "Plant tube cells", "long tubes", "carry water in the plant");
  sb.text(380, 332, "The shape and structure of a cell are suited to the job it does", { size: 13.5, fill: INK });
  return sb.build();
}

// ── levels of organisation ──
function levels(): Scene {
  const sb = new SceneBuilder(780, 330, "Fig. 7: levels of organisation of a living being");
  sb.rect(0, 0, 780, 330, { fill: BG });
  const L: [string, string[], string, string][] = [["Cell", ["the basic unit", "of life"], "#bfdbfe", BLUE], ["Tissue", ["similar cells", "doing the same job"], "#bbf7d0", GREEN], ["Organ", ["different tissues", "e.g. the stomach"], "#fef08a", "#a16207"], ["Organ system", ["organs together", "e.g. digestive system"], "#fed7aa", ORANGE], ["Organism", ["all organ systems:", "a complete being"], "#e9d5ff", PURPLE]];
  L.forEach((l, i) => {
    const x = 20 + i * 150;
    sb.rect(x, 80, 130, 100, { rx: 12, fill: l[2], stroke: l[3], sw: 3 });
    sb.text(x + 65, 118, l[0], { size: 15, fill: INK });
    sb.circle(x + 65, 150, i === 0 ? 8 : 5 + i * 2, { fill: "#ffffff", stroke: l[3], sw: 2 });
    if (i < 4) sb.arrow(x + 132, 130, x + 148, 130, { stroke: GREY, sw: 3 });
    sb.text(x + 65, 208, l[1][0], { size: 11.5, fill: GREY }); sb.text(x + 65, 224, l[1][1], { size: 11.5, fill: GREY });
  });
  sb.text(390, 40, "Cell  to  Tissue  to  Organ  to  Organ system  to  Organism", { size: 15, fill: INK });
  sb.text(390, 290, "Unicellular: one cell does every job (bacteria, Amoeba, Paramecium, yeast)", { size: 12.5, fill: INK });
  sb.text(390, 312, "Multicellular: many cells share the work (plants, animals, humans, mould)", { size: 12.5, fill: INK });
  return sb.build();
}

// ── the ostrich egg ──
function ostrich(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 8: the yolk of an ostrich egg is the largest single cell");
  sb.rect(0, 0, 720, 360, { fill: BG });
  sb.ellipse(170, 150, 110, 130, { fill: "#fef3c7", stroke: "#a16207", sw: 6 });
  sb.ellipse(170, 150, 98, 118, { fill: "#fffbeb", stroke: "#fde68a", sw: 2 });
  sb.circle(170, 150, 62, { fill: "#fbbf24", stroke: "#b45309", sw: 3 });
  sb.circle(176, 156, 7, { fill: "#92400e" });
  sb.text(170, 312, "Ostrich egg (cut open)", { size: 14, fill: INK });
  const rows: [string, string, string][] = [["#fbbf24", "Yolk = one single cell", "130 to 170 mm across, the largest cell"], ["#fffbeb", "White liquid", "food for the growing cell, not part of the cell"], ["#fef3c7", "Shell", "protection, not part of the cell"]];
  rows.forEach((r, i) => { const y = 80 + i * 74; sb.rect(340, y - 24, 350, 62, { rx: 10, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 }); sb.circle(368, y + 7, 12, { fill: r[0], stroke: "#a16207", sw: 2 }); sb.text(392, y + 2, r[1], { size: 14.5, fill: INK, anchor: "start" }); sb.text(392, y + 24, r[2], { size: 11.5, fill: GREY, anchor: "start" }); });
  sb.text(360, 340, "A multicellular organism begins as one cell, the egg, which divides again and again", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── pond water ──
function pond(): Scene {
  const sb = new SceneBuilder(740, 400, "Fig. 9: tiny living beings in a drop of pond water");
  sb.rect(0, 0, 740, 400, { fill: BG });
  sb.circle(190, 160, 140, { fill: "#cffafe", stroke: "#0e7490", sw: 5 });
  // amoeba
  sb.poly([[100, 130], [128, 100], [160, 110], [175, 135], [160, 165], [125, 175], [102, 160]], { fill: "#fef9c3", stroke: "#a16207", sw: 2.5, close: true }); sb.circle(138, 138, 10, { fill: "#a16207" });
  // paramecium
  sb.ellipse(240, 110, 40, 16, { fill: "#fde68a", stroke: "#b45309", sw: 2.5 });
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; sb.line(240 + 40 * Math.cos(a), 110 + 16 * Math.sin(a), 240 + 48 * Math.cos(a), 110 + 22 * Math.sin(a), { stroke: "#b45309", sw: 1.5 }); }
  // algae
  [[225, 210], [150, 225], [285, 175]].forEach((a, i) => { sb.circle(a[0], a[1], 14, { fill: "#4ade80", stroke: "#166534", sw: 2.5 }); sb.curve([a[0] + 12, a[1] + 8], [a[0] + 26, a[1] + 14 + i * 2], [a[0] + 36, a[1] + 4], { stroke: "#166534", sw: 1.8 }); });
  sb.text(190, 334, "A drop seen under a microscope", { size: 13, fill: GREY });
  const rows: [string, string, string, string][] = [["Amoeba", "Protozoa", "one cell, no fixed shape,", "keeps changing shape and moving"], ["Paramecium", "Protozoa", "one cell, moves with tiny", "hair-like structures"], ["Algae", "Algae", "one cell, green pigment,", "moves with whip-like structures"]];
  rows.forEach((r, i) => { const y = 70 + i * 92; sb.rect(380, y - 30, 340, 80, { rx: 10, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 }); sb.text(396, y - 6, r[0] + "  (" + r[1] + ")", { size: 14.5, fill: INK, anchor: "start" }); sb.text(396, y + 14, r[2], { size: 12, fill: GREY, anchor: "start" }); sb.text(396, y + 32, r[3], { size: 12, fill: GREY, anchor: "start" }); });
  sb.text(370, 380, "Microorganisms live in water, soil, air, on plants and inside our bodies", { size: 12.5, fill: INK });
  return sb.build();
}

// ── soil microbes and the shapes of bacteria ──
function soil(): Scene {
  const sb = new SceneBuilder(760, 400, "Fig. 10: microorganisms in soil, and the shapes of bacteria");
  sb.rect(0, 0, 760, 400, { fill: BG });
  sb.circle(170, 150, 130, { fill: "#fef3c7", stroke: "#92400e", sw: 5 });
  // bread mould: branched threads with round sacs
  sb.line(90, 120, 150, 90, { stroke: "#57534e", sw: 2.5 }); sb.line(90, 120, 150, 140, { stroke: "#57534e", sw: 2.5 }); sb.circle(155, 88, 9, { fill: "#d6d3d1", stroke: "#44403c", sw: 2 }); sb.circle(155, 142, 9, { fill: "#d6d3d1", stroke: "#44403c", sw: 2 });
  // mould: brush-like
  sb.line(200, 190, 240, 140, { stroke: "#0f766e", sw: 2.5 }); [-12, -4, 4, 12].forEach((d) => sb.line(240, 140, 240 + d * 2, 120, { stroke: "#0f766e", sw: 2 }));
  // algae
  sb.circle(120, 215, 13, { fill: "#4ade80", stroke: "#166534", sw: 2.5 }); sb.circle(255, 215, 11, { fill: "#4ade80", stroke: "#166534", sw: 2.5 });
  // bacteria
  sb.ellipse(180, 200, 16, 6, { fill: "#fca5a5", stroke: "#991b1b", sw: 2 }); sb.circle(190, 160, 6, { fill: "#fca5a5", stroke: "#991b1b", sw: 2 }); sb.circle(205, 165, 6, { fill: "#fca5a5", stroke: "#991b1b", sw: 2 });
  sb.text(170, 304, "Soil suspension, top layer", { size: 13.5, fill: INK });
  const k: [string, string, string][] = [["Bread mould (fungus)", "branched threads, no chlorophyll,", "round sac-like parts"], ["Mould (fungus)", "branched threads, no chlorophyll,", "brush-like parts"], ["Algae", "round, green because of", "chlorophyll"], ["Bacteria", "round, comma, spiral or rod-shaped", ""]];
  k.forEach((r, i) => { const y = 34 + i * 56; sb.rect(340, y, 410, 48, { rx: 8, fill: "#ffffff", stroke: "#cbd5e1", sw: 1.8 }); sb.text(354, y + 20, r[0], { size: 13, fill: INK, anchor: "start" }); sb.text(354, y + 38, r[1] + (r[2] ? " " + r[2] : ""), { size: 11, fill: GREY, anchor: "start" }); });
  // bacteria shapes
  sb.text(545, 280, "Shapes of bacteria", { size: 14, fill: INK });
  sb.circle(395, 320, 14, { fill: "#fca5a5", stroke: "#991b1b", sw: 2.5 }); sb.text(395, 358, "round", { size: 12, fill: GREY });
  sb.curve([480, 330], [496, 296], [514, 330], { stroke: "#991b1b", sw: 7 }); sb.text(497, 358, "comma", { size: 12, fill: GREY });
  sb.poly([[575, 330], [585, 310], [595, 330], [605, 310], [615, 330], [625, 310]], { stroke: "#991b1b", sw: 5, close: false }); sb.text(600, 358, "spiral", { size: 12, fill: GREY });
  sb.rect(670, 308, 60, 22, { rx: 11, fill: "#fca5a5", stroke: "#991b1b", sw: 2.5 }); sb.text(700, 358, "rod", { size: 12, fill: GREY });
  sb.text(170, 340, "Collect soil with a spoon or gloves, never bare hands", { size: 11.5, fill: GREY });
  return sb.build();
}

// ── virus ──
function virus(): Scene {
  const sb = new SceneBuilder(720, 340, "Fig. 12: a virus is not made of cells");
  sb.rect(0, 0, 720, 340, { fill: BG });
  const vir = (x: number, y: number, s: number) => { sb.poly([[x - 20 * s, y - 12 * s], [x, y - 24 * s], [x + 20 * s, y - 12 * s], [x + 20 * s, y + 12 * s], [x, y + 24 * s], [x - 20 * s, y + 12 * s]], { fill: "#fda4af", stroke: "#9f1239", sw: 2.5 }); sb.rect(x - 4 * s, y + 24 * s, 8 * s, 26 * s, { fill: "#fda4af", stroke: "#9f1239", sw: 2 }); [-14, 0, 14].forEach((d) => sb.line(x + d * s, y + 50 * s, x + d * 1.7 * s, y + 64 * s, { stroke: "#9f1239", sw: 2 })); };
  vir(110, 120, 1.6);
  sb.text(110, 280, "A virus particle", { size: 15, fill: INK }); sb.text(110, 300, "acellular: not made of cells", { size: 12, fill: GREY });
  sb.arrow(210, 130, 320, 130, { stroke: GREY, sw: 3 });
  sb.text(265, 112, "enters", { size: 12.5, fill: GREY });
  sb.ellipse(450, 140, 110, 90, { fill: "#fef3c7", stroke: "#b45309", sw: 4 });
  sb.circle(450, 140, 26, { fill: "#a78bfa", stroke: "#5b21b6", sw: 3 });
  [[400, 100], [500, 110], [480, 185], [410, 180]].forEach((p) => vir(p[0], p[1], 0.5));
  sb.text(450, 280, "A living cell: plant, animal or bacterium", { size: 14, fill: INK }); sb.text(450, 300, "the virus multiplies only inside it", { size: 12, fill: GREY });
  sb.text(360, 330, "Viruses may cause diseases, so they are different from other microorganisms", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── decomposition and manure ──
function manure(): Scene {
  const sb = new SceneBuilder(760, 380, "Fig. 14: microbes turn waste into manure");
  sb.rect(0, 0, 760, 380, { fill: BG });
  sb.rect(30, 40, 250, 200, { rx: 6, fill: "#fef3c7", stroke: "#92400e", sw: 3 });
  sb.rect(30, 40, 250, 36, { fill: "#a16207" }); sb.rect(30, 76, 250, 44, { fill: "#4ade80", stroke: "#166534", sw: 1.5 }); sb.rect(30, 120, 250, 40, { fill: "#a16207" }); sb.rect(30, 160, 250, 80, { fill: "#78350f" });
  sb.text(155, 100, "Peels and dry leaves", { size: 12, fill: INK });
  for (let k = 0; k < 10; k++) { sb.circle(46 + rnd(k, 4) * 218, 180 + rnd(k, 5) * 44, 3.5, { fill: "#fde68a" }); }
  sb.text(155, 140, "Soil covers the waste", { size: 12, fill: "#fef3c7" });
  sb.text(155, 262, "Bacteria and fungi in the soil", { size: 13, fill: INK }); sb.text(155, 282, "break the waste down", { size: 12, fill: GREY });
  sb.arrow(290, 140, 460, 140, { stroke: GREY, sw: 3 }); sb.text(375, 120, "2 to 3 weeks", { size: 12.5, fill: GREY });
  sb.rect(470, 90, 260, 100, { rx: 10, fill: "#57534e", stroke: "#1c1917", sw: 3 });
  for (let k = 0; k < 18; k++) sb.circle(490 + rnd(k, 6) * 220, 105 + rnd(k, 7) * 70, 5, { fill: "#292524" });
  sb.text(600, 226, "Manure: dark, nutrient-rich", { size: 14, fill: INK }); sb.text(600, 246, "makes the soil more fertile", { size: 12, fill: GREY });
  sb.rect(30, 310, 700, 50, { rx: 10, fill: LYELLOW, stroke: "#ca8a04", sw: 2 });
  sb.text(380, 332, "Mixing dry leaves with kitchen waste adds air and balances moisture, so manure forms faster", { size: 12.5, fill: INK });
  sb.text(380, 350, "Without microbes, dead plants, animals and waste would pile up", { size: 12, fill: GREY });
  return sb.build();
}

// ── yeast and dough, gas test ──
function yeast(): Scene {
  const sb = new SceneBuilder(780, 400, "Fig. 16 and 17: yeast makes dough rise and gives carbon dioxide");
  sb.rect(0, 0, 780, 400, { fill: BG });
  // bowls
  const bowl = (x: number, up: boolean, label: string, sub: string) => {
    sb.poly([[x - 70, 150], [x + 70, 150], [x + 50, 200], [x - 50, 200]], { fill: "#e2e8f0", stroke: "#475569", sw: 2.5 });
    sb.ellipse(x, up ? 128 : 144, up ? 62 : 56, up ? 36 : 14, { fill: "#fef3c7", stroke: "#b45309", sw: 2.5 });
    if (up) [[-20, 124], [10, 116], [24, 130]].forEach((b) => sb.circle(x + b[0], b[1], 4, { fill: "#fffbeb", stroke: "#b45309", sw: 1 }));
    sb.text(x, 228, label, { size: 14, fill: INK }); sb.text(x, 248, sub, { size: 11.5, fill: GREY });
  };
  bowl(110, true, "A: with yeast", "dough rises, fluffy"); bowl(290, false, "B: without yeast", "dough does not rise");
  // gas test
  sb.rect(480, 120, 36, 120, { rx: 6, fill: "#fef9c3", stroke: "#475569", sw: 2.5 }); sb.rect(484, 170, 28, 66, { fill: "#fde68a" });
  sb.text(498, 262, "Warm sugar", { size: 12, fill: INK }); sb.text(498, 278, "solution + yeast", { size: 12, fill: INK });
  sb.ellipse(498, 96, 32, 36, { fill: "#fecaca", stroke: "#b91c1c", sw: 2.5 });
  sb.arrow(540, 110, 620, 110, { stroke: GREY, sw: 3 }); sb.text(580, 92, "gas passed", { size: 11.5, fill: GREY });
  sb.rect(630, 120, 40, 120, { rx: 6, fill: "#f1f5f9", stroke: "#475569", sw: 2.5 }); sb.rect(634, 170, 32, 66, { fill: "#f8fafc" });
  sb.circle(650, 200, 4, { fill: "#cbd5e1" }); sb.circle(645, 215, 3, { fill: "#cbd5e1" }); sb.circle(656, 222, 3, { fill: "#cbd5e1" });
  sb.text(650, 262, "Lime water turns", { size: 12, fill: INK }); sb.text(650, 278, "milky: carbon dioxide", { size: 12, fill: INK });
  sb.rect(30, 312, 720, 62, { rx: 10, fill: LYELLOW, stroke: "#ca8a04", sw: 2 });
  sb.text(390, 336, "Yeast (a unicellular fungus) breaks down sugar: this is fermentation", { size: 13, fill: INK });
  sb.text(390, 358, "It gives carbon dioxide (bubbles, soft dough) and a little alcohol (smell)", { size: 12, fill: GREY });
  return sb.build();
}

// ── curd ──
function curd(): Scene {
  const sb = new SceneBuilder(740, 360, "Fig. 18: Lactobacillus turns milk into curd");
  sb.rect(0, 0, 740, 360, { fill: BG });
  const cup = (x: number, fill: string, label: string, sub: string, edge: string) => { sb.poly([[x - 50, 80], [x + 50, 80], [x + 38, 170], [x - 38, 170]], { fill, stroke: edge, sw: 3 }); sb.text(x, 206, label, { size: 14, fill: INK }); sb.text(x, 226, sub, { size: 11.5, fill: GREY }); };
  cup(110, "#ffffff", "Milk + a spoon of curd", "contains Lactobacillus", "#475569");
  sb.arrow(180, 125, 250, 125, { stroke: GREY, sw: 3 }); sb.text(215, 108, "warm place", { size: 11.5, fill: GREY });
  cup(320, "#fef9c3", "Curd (sour)", "Lactobacillus makes lactic acid", "#a16207");
  sb.rect(470, 70, 240, 130, { rx: 10, fill: "#e0f2fe", stroke: "#0369a1", sw: 2.5 });
  sb.text(590, 96, "Refrigerator", { size: 14, fill: INK });
  sb.poly([[565, 112], [615, 112], [608, 160], [572, 160]], { fill: "#ffffff", stroke: "#475569", sw: 2.5 });
  sb.text(590, 184, "milk does not set: too cold", { size: 11.5, fill: GREY });
  sb.rect(30, 262, 680, 78, { rx: 10, fill: LYELLOW, stroke: "#ca8a04", sw: 2 });
  sb.text(370, 286, "Lactobacillus (a bacterium) feeds on milk sugar (lactose) and makes lactic acid", { size: 12.5, fill: INK });
  sb.text(370, 306, "Curd left out for a day gets more sour: the bacteria keep multiplying", { size: 12, fill: GREY });
  sb.text(370, 326, "Yeast makes alcohol, Lactobacillus makes lactic acid", { size: 12, fill: GREY });
  return sb.build();
}

// ── Rhizobium and root nodules ──
function rhizobium(): Scene {
  const sb = new SceneBuilder(740, 380, "Fig. 19: Rhizobium in root nodules of a legume plant");
  sb.rect(0, 0, 740, 380, { fill: BG });
  sb.rect(20, 40, 360, 20, { fill: "#bae6fd" }); sb.text(200, 56, "nitrogen gas in the air", { size: 12, fill: "#075985" });
  sb.rect(20, 160, 360, 160, { fill: "#a16207" });
  sb.line(200, 160, 200, 80, { stroke: "#15803d", sw: 6 }); sb.ellipse(160, 96, 40, 14, { fill: "#4ade80", stroke: "#166534", sw: 2 }); sb.ellipse(245, 112, 40, 14, { fill: "#4ade80", stroke: "#166534", sw: 2 });
  sb.line(200, 160, 120, 250, { stroke: "#fde68a", sw: 4 }); sb.line(200, 160, 280, 250, { stroke: "#fde68a", sw: 4 }); sb.line(200, 160, 200, 290, { stroke: "#fde68a", sw: 4 });
  [[150, 205], [124, 246], [250, 205], [278, 246], [200, 240]].forEach((n) => sb.circle(n[0], n[1], 9, { fill: "#fb923c", stroke: "#9a3412", sw: 2 }));
  sb.arrow(330, 60, 330, 205, { stroke: "#075985", sw: 3 });
  sb.text(200, 346, "Legume plant: beans, peas, lentils", { size: 13, fill: INK });
  const rows: [string, string][] = [["Root nodules", "swollen parts on the roots of legumes"], ["Rhizobium", "bacterium that lives in them and traps nitrogen from the air"], ["Result", "legumes grow well without nitrogen fertiliser"], ["Crop rotation", "growing legumes between other crops adds nitrogen to the soil"]];
  rows.forEach((r, i) => { const y = 50 + i * 78; sb.rect(410, y, 310, 66, { rx: 10, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 }); sb.text(424, y + 26, r[0], { size: 14, fill: INK, anchor: "start" }); const w = r[1].split(" "); let a = "", b = ""; w.forEach((t) => { if ((a + " " + t).trim().length <= 40) a = (a + " " + t).trim(); else b = (b + " " + t).trim(); }); sb.text(424, y + 44, a, { size: 11, fill: GREY, anchor: "start" }); sb.text(424, y + 58, b, { size: 11, fill: GREY, anchor: "start" }); });
  return sb.build();
}

// ── uses of microorganisms ──
function uses(): Scene {
  const sb = new SceneBuilder(760, 400, "Microorganisms in daily life");
  sb.rect(0, 0, 760, 400, { fill: BG });
  sb.circle(380, 175, 66, { fill: "#fef08a", stroke: "#a16207", sw: 3 }); sb.text(380, 170, "Useful", { size: 16, fill: INK }); sb.text(380, 190, "microbes", { size: 16, fill: INK });
  const spokes: [number, number, string, string, string, string][] = [
    [120, 60, "Clean the environment", "decompose waste into manure", "#bbf7d0", GREEN],
    [380, 40, "Make biogas", "mainly methane, from dung", "#fed7aa", ORANGE],
    [640, 60, "Make food", "bread, idli, curd", "#bfdbfe", BLUE],
    [130, 280, "Soil fertility", "Rhizobium traps nitrogen", "#e9d5ff", PURPLE],
    [630, 280, "Microalgae", "oxygen, food, biofuel", "#99f6e4", TEAL],
  ];
  spokes.forEach((s) => { const x = s[0], y = s[1]; sb.rect(x - 100, y - 28, 200, 58, { rx: 10, fill: s[4], stroke: s[5], sw: 2.5 }); sb.text(x, y - 6, s[2], { size: 13.5, fill: INK }); sb.text(x, y + 14, s[3], { size: 11.5, fill: GREY }); });
  [[220, 90, 330, 140], [380, 70, 380, 109], [540, 90, 430, 140], [220, 255, 330, 205], [540, 255, 430, 205]].forEach((l) => sb.line(l[0], l[1], l[2], l[3], { stroke: GREY, sw: 2 }));
  sb.rect(30, 340, 700, 44, { rx: 10, fill: LRED, stroke: RED, sw: 2 });
  sb.text(380, 366, "Harmful roles too: food spoilage, and diseases in plants, animals and humans", { size: 13, fill: INK });
  return sb.build();
}

// ── bacterial cell and comparison of cells ──
function bactcell(): Scene {
  const sb = new SceneBuilder(760, 430, "Fig. 20 and 21: a bacterial cell, and cell parts compared");
  sb.rect(0, 0, 760, 430, { fill: BG });
  sb.rect(30, 50, 220, 110, { rx: 55, fill: "#fecaca", stroke: "#991b1b", sw: 6 });
  sb.rect(40, 60, 200, 90, { rx: 45, fill: "#fee2e2", stroke: "#dc2626", sw: 2 });
  sb.poly([[90, 105], [110, 85], [140, 125], [170, 90], [195, 120]], { stroke: "#7c3aed", sw: 4, close: false });
  sb.text(140, 190, "Bacterial cell", { size: 14.5, fill: INK }); sb.text(140, 210, "no nucleus: the genetic material", { size: 11.5, fill: GREY }); sb.text(140, 226, "lies in a region called the nucleoid", { size: 11.5, fill: GREY });
  sb.text(140, 252, "(violet thread)", { size: 11.5, fill: "#6d28d9" });
  // table
  const cols = ["Animal cell", "Plant cell", "Bacterial cell"]; const rowsT: [string, string[]][] = [
    ["Cell membrane", ["Yes", "Yes", "Yes"]], ["Cytoplasm", ["Yes", "Yes", "Yes"]], ["Nucleus", ["Yes", "Yes", "No (nucleoid)"]], ["Cell wall", ["No", "Yes", "Yes"]], ["Chloroplast", ["No", "Yes", "No"]], ["Large vacuole", ["No", "Yes", "No"]]];
  sb.rect(290, 30, 450, 40, { fill: "#e2e8f0", stroke: "#94a3b8", sw: 1.5 });
  sb.text(330, 56, "Part", { size: 13, fill: INK, anchor: "start" });
  cols.forEach((c, i) => sb.text(500 + i * 90, 56, c, { size: 11.5, fill: INK }));
  rowsT.forEach((r, i) => { const y = 70 + i * 42; sb.rect(290, y, 450, 42, { fill: i % 2 ? "#f1f5f9" : "#ffffff", stroke: "#cbd5e1", sw: 1.2 }); sb.text(300, y + 26, r[0], { size: 12.5, fill: INK, anchor: "start" });
    r[1].forEach((v, j) => sb.text(500 + j * 90, y + 26, v, { size: 12.5, fill: v.startsWith("No") ? "#b91c1c" : "#15803d" })); });
  sb.text(380, 354, "All cells have a cell membrane and cytoplasm", { size: 13, fill: INK });
  sb.text(380, 376, "Fungi have a cell wall but no chloroplasts, so they cannot make their own food", { size: 12, fill: GREY });
  sb.text(380, 398, "Bacteria differ from yeast, protozoa, algae, fungi, plants and animals in having no real nucleus", { size: 12, fill: GREY });
  return sb.build();
}

// ── microalgae and spirulina ──
function algae(): Scene {
  const sb = new SceneBuilder(740, 380, "Microalgae: tiny plant-like organisms with a big job");
  sb.rect(0, 0, 740, 380, { fill: BG });
  sb.rect(30, 40, 200, 200, { rx: 8, fill: "#bbf7d0", stroke: "#166534", sw: 3 });
  for (let k = 0; k < 24; k++) sb.circle(46 + rnd(k, 1) * 168, 56 + rnd(k, 2) * 168, 4, { fill: "#16a34a" });
  sb.text(130, 264, "Spirulina tank", { size: 14, fill: INK }); sb.text(130, 284, "clear glass tank, bright place,", { size: 11.5, fill: GREY }); sb.text(130, 300, "pond water, stirred twice a week", { size: 11.5, fill: GREY });
  sb.text(130, 322, "Harvest after 3 to 6 weeks with fine cloth", { size: 11.5, fill: GREY });
  const rows: [string, string][] = [["1", "release oxygen: more than half of the Earth's oxygen"], ["2", "food for many water animals"], ["3", "Spirulina, Chlorella, diatoms: supplements, medicines"], ["4", "help clean water"], ["5", "used to make biofuel"]];
  rows.forEach((r, i) => { const y = 44 + i * 52; sb.rect(270, y, 450, 42, { rx: 8, fill: "#ffffff", stroke: "#cbd5e1", sw: 1.8 }); sb.circle(294, y + 21, 13, { fill: TEAL, stroke: "#134e4a", sw: 1.5 }); sb.text(294, y + 26, r[0], { size: 13, fill: "#ffffff" }); sb.text(316, y + 26, r[1], { size: 12.5, fill: INK, anchor: "start" }); });
  sb.rect(270, 314, 450, 52, { rx: 10, fill: LYELLOW, stroke: "#ca8a04", sw: 2 });
  sb.text(495, 336, "Spirulina: a superfood, over 60% protein, vitamin B12", { size: 12, fill: INK });
  sb.text(495, 354, "Pollution and habitat loss threaten microalgae, so we must conserve them", { size: 11.5, fill: GREY });
  return sb.build();
}

function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Seeing the invisible", col: "#7c3aed", tint: "#ede9fe", leaves: ["Lens, microscope", "Hooke: cell, 1665", "Leeuwenhoek"] },
    { n: "2", t: "The cell", col: "#2563eb", tint: "#dbeafe", leaves: ["Membrane, cytoplasm", "Nucleus", "Cell wall, plastids"] },
    { n: "3", t: "Shapes of cells", col: "#0f766e", tint: "#ccfbf1", leaves: ["Shape suits the job", "Nerve, muscle, cheek", "Plant tube cells"] },
    { n: "4", t: "Levels", col: "#c2410c", tint: "#ffedd5", leaves: ["Cell to tissue to organ", "Organ system, organism", "Unicellular, multicellular"] },
    { n: "5", t: "Microorganisms", col: "#15803d", tint: "#dcfce7", leaves: ["Bacteria, protozoa", "Fungi, algae", "Viruses: acellular"] },
    { n: "6", t: "Daily life", col: "#a21caf", tint: "#fae8ff", leaves: ["Spoilage, preservatives", "Decomposers, manure", "Biogas, Chakrabarty"] },
    { n: "7", t: "Food and soil", col: "#0369a1", tint: "#e0f2fe", leaves: ["Yeast: dough, CO2", "Lactobacillus: curd", "Rhizobium: nitrogen"] },
    { n: "8", t: "Microbe cells", col: "#b91c1c", tint: "#fee2e2", leaves: ["Bacteria: nucleoid", "Fungi: cell wall", "Microalgae, Spirulina"] },
  ];
  return mindMapScene("The Invisible Living World: the whole chapter", ["THE INVISIBLE", "LIVING", "WORLD"], brs, [
    ["The cell is", "the basic unit of life", "all living beings have cells", "#2563eb"],
    ["Microbes are", "everywhere, helpful and harmful", "seen only with a microscope", "#c2410c"],
    ["Bacteria have", "a nucleoid, not a nucleus", "viruses are not cells at all", "#15803d"],
  ]);
}

export const IV_DIAGRAMS: Record<string, () => Scene> = {
  iv_magnify: magnify, iv_scales: scales, iv_hooke: hooke, iv_tissue: tissue, iv_cellparts: cellparts, iv_shapes: shapes, iv_levels: levels, iv_ostrich: ostrich,
  iv_pond: pond, iv_soil: soil, iv_virus: virus, iv_manure: manure, iv_yeast: yeast, iv_curd: curd, iv_rhizobium: rhizobium, iv_uses: uses, iv_bactcell: bactcell,
  iv_algae: algae, iv_mindmap: mindMap,
};
void [LORANGE, LPURPLE, LTEAL, LBLUE, LGREEN, LRED, PURPLE];
