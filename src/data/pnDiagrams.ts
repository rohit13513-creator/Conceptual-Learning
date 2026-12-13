import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, PURPLE, LPURPLE, GREY, LGREY, RED, LRED, TEAL, LTEAL, LYELLOW } from "./harmKit";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Science "Particulate Nature of Matter" (Curiosity, Chapter 7).
// Names and captions sit below a picture, never over it. Particle positions are fixed numbers, so every picture is the same each time.

const BG = "#f8fafc";
const WATER = "#38bdf8", WDARK = "#0369a1", SUGAR = "#f59e0b", SDARK = "#b45309", PINKP = "#c026d3";

/** deterministic pseudo-random number 0..1 */
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

/** a box of particles: solid = a tight grid, liquid = a loose pile that fills the lower part, gas = few particles spread everywhere */
function box(sb: SceneBuilder, x: number, y: number, w: number, h: number, mode: "solid" | "liquid" | "gas", col = WATER, dark = WDARK, r = 7, jit = 0) {
  sb.rect(x, y, w, h, { rx: 6, fill: "#ffffff", stroke: "#475569", sw: 2 });
  if (mode === "solid") {
    const step = r * 2 + 1, nx = Math.floor((w - 12) / step), ny = Math.floor((h - 12) / step);
    const ox = x + (w - nx * step) / 2 + r, oy = y + (h - ny * step) / 2 + r;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) sb.circle(ox + i * step + (rnd(i + j * 11, 6) - 0.5) * jit, oy + j * step + (rnd(i * 5 + j, 9) - 0.5) * jit, r, { fill: col, stroke: dark, sw: 1.2 });
  } else if (mode === "liquid") {
    const step = r * 2 + 4, nx = Math.floor((w - 12) / step), ny = Math.floor((h * 0.7) / step);
    const ox = x + (w - nx * step) / 2 + r, oy = y + h - 8 - r;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) sb.circle(ox + i * step + (rnd(i + j * 7, 2) - 0.5) * 4 + (j % 2) * 3, oy - j * step + (rnd(i * 3 + j, 5) - 0.5) * 3, r, { fill: col, stroke: dark, sw: 1.2 });
  } else {
    const n = Math.max(6, Math.round((w * h) / 2600));
    for (let k = 0; k < n; k++) sb.circle(x + r + 6 + rnd(k, 3) * (w - 2 * r - 12), y + r + 6 + rnd(k, 8) * (h - 2 * r - 12), r, { fill: col, stroke: dark, sw: 1.2 });
  }
}

// ── breaking chalk ──
function chalk(): Scene {
  const sb = new SceneBuilder(720, 330, "Fig. 1: breaking and grinding chalk");
  sb.rect(0, 0, 720, 330, { fill: BG });
  const xs = [20, 190, 360, 530];
  const caps = ["A stick of chalk", "Broken in two", "Small pieces", "Fine powder"];
  xs.forEach((x, i) => {
    sb.rect(x, 20, 160, 200, { rx: 14, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
    sb.text(x + 80, 252, caps[i], { size: 14, fill: INK });
    if (i === 0) sb.rect(x + 30, 100, 100, 30, { rx: 6, fill: "#f1f5f9", stroke: "#64748b", sw: 2 });
    if (i === 1) { sb.rect(x + 14, 80, 62, 28, { rx: 5, fill: "#f1f5f9", stroke: "#64748b", sw: 2 }); sb.rect(x + 86, 120, 62, 28, { rx: 5, fill: "#f1f5f9", stroke: "#64748b", sw: 2 }); }
    if (i === 2) for (let k = 0; k < 8; k++) sb.rect(x + 18 + (k % 4) * 34, 60 + Math.floor(k / 4) * 60 + (k % 3) * 8, 26, 16 + (k % 2) * 6, { rx: 3, fill: "#f1f5f9", stroke: "#64748b", sw: 1.6 });
    if (i === 3) for (let k = 0; k < 64; k++) sb.circle(x + 14 + rnd(k, 9) * 132, 40 + rnd(k, 4) * 160, 2.6, { fill: "#cbd5e1", stroke: "#64748b", sw: 0.8 });
    if (i < 3) sb.arrow(x + 162, 120, x + 188, 120, { stroke: GREY, sw: 3 });
  });
  sb.text(360, 298, "Each tiny speck is still chalk: matter is made of very small particles", { size: 14, fill: GREY });
  return sb.build();
}

// ── sugar dissolving at particle level ──
function sugar(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 2: sugar particles go into the spaces between water particles");
  sb.rect(0, 0, 720, 360, { fill: BG });
  // before
  sb.rect(40, 30, 260, 230, { rx: 8, fill: "#ffffff", stroke: "#475569", sw: 2 });
  const step = 22;
  for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) sb.circle(60 + i * 24 + (j % 2) * 4, 238 - j * step, 9, { fill: WATER, stroke: WDARK, sw: 1.2 });
  for (let k = 0; k < 3; k++) sb.rect(120 + k * 44, 36 + (k % 2) * 6, 28, 18, { rx: 3, fill: SUGAR, stroke: SDARK, sw: 1.5 });
  sb.text(170, 292, "Water with a sugar crystal on top", { size: 13.5, fill: INK });
  sb.arrow(306, 150, 410, 150, { stroke: GREY, sw: 3 }); sb.text(358, 134, "stir", { size: 13, fill: GREY });
  // after
  sb.rect(420, 30, 260, 230, { rx: 8, fill: "#ffffff", stroke: "#475569", sw: 2 });
  for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) {
    sb.circle(440 + i * 24 + (j % 2) * 4, 238 - j * step, 9, { fill: WATER, stroke: WDARK, sw: 1.2 });
    if ((i + j * 3) % 4 === 1 && j < 7 && i < 9) sb.circle(440 + i * 24 + 14 + (j % 2) * 4, 238 - j * step - 11, 4.5, { fill: SUGAR, stroke: SDARK, sw: 1 });
  }
  sb.text(550, 292, "Sugar particles fit between water particles", { size: 13.5, fill: INK });
  sb.circle(60, 330, 8, { fill: WATER, stroke: WDARK, sw: 1.2 }); sb.text(74, 335, "water particle", { size: 13, fill: INK, anchor: "start" });
  sb.circle(250, 330, 5, { fill: SUGAR, stroke: SDARK, sw: 1 }); sb.text(262, 335, "sugar particle", { size: 13, fill: INK, anchor: "start" });
  return sb.build();
}

// ── water level before and after sugar ──
function level(): Scene {
  const sb = new SceneBuilder(720, 360, "Water level when sugar is added and when it has dissolved");
  sb.rect(0, 0, 720, 360, { fill: BG });
  const x0 = [50, 280, 510];
  const lev = [150, 134, 144];
  const lbl = ["Water only", "Sugar added", "Sugar dissolved"];
  const note = ["level A", "level B (rises)", "level C (falls a little)"];
  x0.forEach((x, i) => {
    sb.rect(x, 60, 160, 200, { rx: 6, fill: "#ffffff", stroke: "#475569", sw: 2.5 });
    sb.rect(x + 2, lev[i], 156, 258 - lev[i], { fill: i === 1 ? "#7dd3fc" : "#bae6fd" });
    if (i === 1) { for (let k = 0; k < 6; k++) sb.rect(x + 40 + (k % 3) * 32, 236 - Math.floor(k / 3) * 14, 22, 12, { rx: 2, fill: SUGAR, stroke: SDARK, sw: 1.2 }); }
    sb.line(x - 16, lev[i], x, lev[i], { stroke: RED, sw: 2.5 });
    sb.text(x + 80, 290, lbl[i], { size: 14, fill: INK });
    sb.text(x + 80, 312, note[i], { size: 13, fill: RED });
  });
  sb.arrow(214, 160, 270, 160, { stroke: GREY, sw: 3 }); sb.arrow(444, 160, 500, 160, { stroke: GREY, sw: 3 });
  sb.text(360, 344, "The final volume is less than water plus sugar", { size: 13.5, fill: GREY });
  return sb.build();
}

// ── three states ──
function states(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 6: particles in the three states of matter");
  sb.rect(0, 0, 720, 360, { fill: BG });
  const x0 = [20, 250, 480];
  const modes: ("solid" | "liquid" | "gas")[] = ["solid", "liquid", "gas"];
  const names = ["Solid", "Liquid", "Gas"], l1 = ["Closely packed", "A little loose", "Free to move"], l2 = ["Only vibrate", "Move in limited space", "Move everywhere"];
  const cols = [[BLUE, "#1e3a8a"], [WATER, WDARK], ["#fb923c", "#9a3412"]];
  modes.forEach((m, i) => {
    box(sb, x0[i], 20, 220, 200, m, cols[i][0], cols[i][1], 9);
    sb.text(x0[i] + 110, 248, names[i], { size: 17, fill: INK });
    sb.text(x0[i] + 110, 272, l1[i], { size: 13.5, fill: GREY }); sb.text(x0[i] + 110, 294, l2[i], { size: 13.5, fill: GREY });
  });
  sb.text(360, 336, "Spacing: minimum, a little more, maximum", { size: 14, fill: INK });
  return sb.build();
}

// ── melting ──
function melting(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 3: particles during the melting of a solid");
  sb.rect(0, 0, 720, 360, { fill: BG });
  const x0 = [20, 250, 480];
  box(sb, x0[0], 20, 220, 170, "solid", BLUE, "#1e3a8a", 9);
  // a strongly vibrating solid: same grid with small arrows
  box(sb, x0[1], 20, 220, 170, "solid", "#818cf8", "#3730a3", 9, 4.5);
  box(sb, x0[2], 20, 220, 170, "liquid", WATER, WDARK, 9);
  ["Step 1: particles vibrate", "Step 2: they leave their places", "Step 3: it is a liquid"].forEach((t, i) => sb.text(x0[i] + 110, 214, t, { size: 13.5, fill: INK }));
  ["on heating", "when vibration is strong", "attraction weaker"].forEach((t, i) => sb.text(x0[i] + 110, 236, t, { size: 13, fill: GREY }));
  sb.arrow(242, 105, 250, 105, { stroke: GREY, sw: 3 }); sb.arrow(472, 105, 480, 105, { stroke: GREY, sw: 3 });
  sb.rect(40, 262, 640, 56, { rx: 12, fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(360, 286, "Melting points: ice 0 °C, urea 133 °C, iron 1538 °C", { size: 14.5, fill: INK });
  sb.text(360, 308, "Weak attraction gives a low melting point; strong attraction gives a high one", { size: 13, fill: GREY });
  return sb.build();
}

// ── smoke in two jars ──
function smoke(): Scene {
  const sb = new SceneBuilder(720, 340, "Fig. 4: smoke spreads to fill both jars");
  sb.rect(0, 0, 720, 340, { fill: BG });
  // before
  sb.rect(40, 40, 120, 150, { rx: 8, fill: "#ffffff", stroke: "#475569", sw: 2.5 }); sb.rect(190, 40, 120, 150, { rx: 8, fill: "#ffffff", stroke: "#475569", sw: 2.5 });
  for (let k = 0; k < 26; k++) sb.circle(52 + rnd(k, 6) * 96, 52 + rnd(k, 1) * 126, 4, { fill: "#94a3b8" });
  sb.text(100, 218, "Jar A (smoke)", { size: 13.5, fill: INK }); sb.text(250, 218, "Jar B (empty)", { size: 13.5, fill: INK });
  sb.arrow(318, 115, 400, 115, { stroke: GREY, sw: 3 }); sb.text(359, 98, "open the lid", { size: 13, fill: GREY });
  // after
  sb.rect(410, 40, 120, 150, { rx: 8, fill: "#ffffff", stroke: "#475569", sw: 2.5 }); sb.rect(560, 40, 120, 150, { rx: 8, fill: "#ffffff", stroke: "#475569", sw: 2.5 });
  for (let k = 0; k < 30; k++) { const jar = k % 2; sb.circle(422 + jar * 150 + rnd(k, 6) * 96, 52 + rnd(k, 2) * 126, 4, { fill: "#94a3b8" }); }
  sb.text(470, 218, "Jar A", { size: 13.5, fill: INK }); sb.text(620, 218, "Jar B", { size: 13.5, fill: INK });
  sb.text(360, 270, "Gas particles move freely in all directions and fill all the space", { size: 14, fill: INK });
  sb.text(360, 296, "Hit by invisible gas particles, the smoke specks show the motion", { size: 13, fill: GREY });
  return sb.build();
}

// ── syringe ──
function syringe(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 5: compressing air and water in a syringe");
  sb.rect(0, 0, 720, 360, { fill: BG });
  const draw = (x: number, p: number, mode: "gas" | "liquid", col: string, dark: string, title: string, sub: string) => {
    sb.rect(x, 80, 150, 70, { rx: 4, fill: "#ffffff", stroke: "#475569", sw: 2.5 });
    sb.rect(x + p, 84, 10, 62, { fill: "#64748b" }); sb.line(x + p, 115, x - 28, 115, { stroke: "#64748b", sw: 6 });
    sb.rect(x - 40, 98, 12, 34, { rx: 4, fill: "#64748b" });
    const w = 150 - p - 10;
    if (mode === "gas") {
      const n = 7;
      for (let k = 0; k < n; k++) sb.circle(x + p + 16 + rnd(k, 4) * Math.max(4, w - 26), 94 + rnd(k, 7) * 42, 5.5, { fill: col, stroke: dark, sw: 1 });
    } else {
      for (let k = 0; k < 12; k++) sb.circle(x + p + 16 + (k % 6) * 19, 98 + Math.floor(k / 6) * 24 + (k % 2) * 4, 8, { fill: col, stroke: dark, sw: 1 });
    }
    sb.text(x + 75, 190, title, { size: 14, fill: INK }); sb.text(x + 75, 212, sub, { size: 13, fill: GREY });
  };
  draw(60, 8, "gas", "#fb923c", "#9a3412", "Air in the syringe", "particles far apart");
  draw(300, 90, "gas", "#fb923c", "#9a3412", "Air pushed in", "spaces are reduced");
  draw(540, 8, "liquid", WATER, WDARK, "Water: hardly moves", "almost incompressible");
  sb.rect(40, 250, 640, 56, { rx: 12, fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.text(360, 274, "Gas particles have large spaces between them, so air is easily compressed", { size: 14, fill: INK });
  sb.text(360, 296, "In water the particles are almost touching, so water is hard to compress", { size: 13, fill: GREY });
  return sb.build();
}

// ── potassium permanganate ──
function kmno(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 7: potassium permanganate spreading in hot, room-temperature and cold water");
  sb.rect(0, 0, 720, 360, { fill: BG });
  const x0 = [30, 260, 490];
  const names = ["Hot water", "Room temperature", "Ice-cold water"], spread = [1, 0.62, 0.3], tag = ["fastest", "slower", "slowest"];
  x0.forEach((x, i) => {
    sb.rect(x, 40, 200, 190, { rx: 8, fill: "#e0f2fe", stroke: "#475569", sw: 2.5 });
    const w = 184 * spread[i];
    [[1, "#f5d0fe"], [0.7, "#e879f9"], [0.4, "#c026d3"]].forEach((c) => sb.ellipse(x + 100, 176, (w / 2) * (c[0] as number), 52 * (0.45 + 0.55 * (c[0] as number)), { fill: c[1] as string }));
    sb.circle(x + 100, 220, 7, { fill: "#4a044e", stroke: "#2e1065", sw: 1.5 });
    sb.text(x + 100, 262, names[i], { size: 14.5, fill: INK }); sb.text(x + 100, 284, "Colour spreads " + tag[i], { size: 13, fill: GREY });
  });
  sb.text(360, 332, "Heating makes particles move faster", { size: 14, fill: INK });
  return sb.build();
}

// ── fragrance in a room ──
function fragrance(): Scene {
  const sb = new SceneBuilder(720, 340, "Fig. 8: fragrance of an incense stick spreading through a room");
  sb.rect(0, 0, 720, 340, { fill: BG });
  sb.rect(40, 30, 640, 220, { rx: 10, fill: "#fefce8", stroke: "#475569", sw: 2.5 });
  sb.line(76, 224, 76, 190, { stroke: "#78350f", sw: 5 }); sb.circle(76, 186, 4, { fill: RED });
  for (let k = 0; k < 40; k++) { const t = k / 40; sb.circle(90 + rnd(k, 3) * 570 * (0.25 + t * 0.75) , 50 + rnd(k, 9) * 180, 3.5 + (1 - t) * 1.5, { fill: PINKP }); }
  [[120, 170, 250, 120], [120, 170, 250, 200], [300, 130, 460, 90], [300, 200, 470, 210]].forEach((a) => sb.arrow(a[0], a[1], a[2], a[3], { stroke: GREY, sw: 2, dash: "5 4" }));
  sb.text(76, 270, "Incense stick", { size: 13.5, fill: INK }); sb.text(560, 270, "Smell reaches the far corner", { size: 13.5, fill: INK });
  sb.text(360, 310, "Moving air particles hit the fragrance particles and carry them across the room", { size: 13.5, fill: GREY });
  return sb.build();
}

// ── soap and oil ──
function soap(): Scene {
  const sb = new SceneBuilder(720, 340, "How soap lifts an oil stain from a cloth");
  sb.rect(0, 0, 720, 340, { fill: BG });
  sb.rect(40, 30, 640, 220, { rx: 12, fill: "#e0f2fe", stroke: BLUE, sw: 2 });
  sb.ellipse(360, 150, 62, 44, { fill: "#fde047", stroke: "#a16207", sw: 2.5 });
  sb.text(360, 156, "Oil", { size: 15, fill: "#713f12" });
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2, cx = 360 + Math.cos(a) * 62, cy = 150 + Math.sin(a) * 44, ox = 360 + Math.cos(a) * 108, oy = 150 + Math.sin(a) * 80;
    sb.line(cx, cy, ox, oy, { stroke: "#7c3aed", sw: 2.5 }); sb.circle(ox, oy, 5.5, { fill: "#7c3aed" });
  }
  sb.text(150, 100, "One end of each soap", { size: 13.5, fill: INK }); sb.text(150, 120, "particle holds the oil", { size: 13.5, fill: INK });
  sb.text(570, 100, "The other end mixes", { size: 13.5, fill: INK }); sb.text(570, 120, "with the water", { size: 13.5, fill: INK });
  sb.text(360, 286, "The oil is lifted away from the cloth, so the stain is washed out", { size: 14, fill: INK });
  return sb.build();
}

// ── thermal energy decides the state ──
function energy(): Scene {
  const sb = new SceneBuilder(720, 380, "Fig. 9: ice melting into water and boiling into vapour");
  sb.rect(0, 0, 720, 380, { fill: BG });
  const x0 = [20, 250, 480], modes: ("solid" | "liquid" | "gas")[] = ["solid", "liquid", "gas"];
  const cols = [[BLUE, "#1e3a8a"], [WATER, WDARK], ["#fb923c", "#9a3412"]];
  modes.forEach((m, i) => { box(sb, x0[i], 20, 220, 150, m, cols[i][0], cols[i][1], 8); sb.text(x0[i] + 110, 196, ["Ice (solid)", "Water (liquid)", "Vapour (gas)"][i], { size: 15.5, fill: INK }); });
  sb.arrow(242, 95, 250, 95, { stroke: RED, sw: 3 }); sb.arrow(472, 95, 480, 95, { stroke: RED, sw: 3 });
  sb.text(246, 232, "melting point", { size: 13, fill: RED }); sb.text(476, 232, "boiling point", { size: 13, fill: RED });
  sb.rect(40, 258, 640, 90, { rx: 12, fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.text(360, 284, "More thermal energy: more movement, more distance between particles", { size: 14, fill: INK });
  sb.text(360, 308, "Solid: energy low, particles only vibrate. Liquid: energy overcomes some attraction.", { size: 13, fill: GREY });
  sb.text(360, 330, "Gas: enough energy to overcome attraction and move freely everywhere.", { size: 13, fill: GREY });
  return sb.build();
}

// ── boiling and evaporation ──
function boilEvap(): Scene {
  const sb = new SceneBuilder(720, 360, "Boiling and evaporation compared");
  sb.rect(0, 0, 720, 360, { fill: BG });
  sb.rect(40, 30, 300, 220, { rx: 12, fill: LRED, stroke: RED, sw: 2.5 }); sb.rect(380, 30, 300, 220, { rx: 12, fill: LBLUE, stroke: BLUE, sw: 2.5 });
  sb.text(190, 58, "BOILING", { size: 17, fill: RED }); sb.text(530, 58, "EVAPORATION", { size: 17, fill: BLUE });
  sb.rect(70, 110, 240, 110, { rx: 8, fill: "#bae6fd", stroke: "#475569", sw: 2 }); sb.rect(410, 130, 240, 90, { rx: 8, fill: "#bae6fd", stroke: "#475569", sw: 2 });
  [[110, 190, 11], [160, 170, 9], [210, 195, 12], [250, 160, 10], [130, 140, 8], [280, 200, 9], [190, 135, 8]].forEach((b) => sb.circle(b[0], b[1], b[2], { fill: "#ffffff", stroke: "#0369a1", sw: 1.6 }));
  [[110, 96], [180, 90], [250, 96]].forEach((a) => sb.arrow(a[0], 108, a[0], a[1] - 8, { stroke: RED, sw: 2.5 }));
  [[450, 114], [530, 110], [610, 114]].forEach((a) => sb.arrow(a[0], 128, a[0], a[1] - 10, { stroke: BLUE, sw: 2 }));
  sb.text(190, 270, "At the boiling point only", { size: 13.5, fill: INK }); sb.text(190, 290, "Fast, in the whole liquid (bubbles)", { size: 13.5, fill: INK });
  sb.text(530, 270, "At any temperature", { size: 13.5, fill: INK }); sb.text(530, 290, "Slow, only at the surface", { size: 13.5, fill: INK });
  sb.text(360, 336, "Both change a liquid into a vapour", { size: 14, fill: GREY });
  return sb.build();
}

// ── candle with three states of wax ──
function candle(): Scene {
  const sb = new SceneBuilder(720, 380, "Fig. 10: a candle just put out shows solid, liquid and gaseous wax");
  sb.rect(0, 0, 720, 380, { fill: BG });
  sb.rect(110, 120, 80, 150, { rx: 6, fill: "#fef3c7", stroke: "#a16207", sw: 2.5 });
  sb.rect(110, 120, 80, 26, { rx: 6, fill: "#fde68a", stroke: "#a16207", sw: 2 });
  sb.line(150, 120, 150, 98, { stroke: INK, sw: 3 });
  [[150, 70, 7], [160, 46, 11], [144, 22, 14]].forEach((s) => sb.circle(s[0], s[1], s[2], { fill: "#cbd5e1", stroke: "#94a3b8", sw: 1.5 }));
  sb.text(150, 296, "Candle just put out", { size: 14, fill: INK });
  const lab: [string, string, string, string][] = [["Gas: wax vapour in the smoke", "gas", "#fb923c", "#9a3412"], ["Liquid: melted wax near the wick", "liquid", WATER, WDARK], ["Solid: hard wax at the bottom", "solid", BLUE, "#1e3a8a"]];
  lab.forEach((l, i) => {
    const y = 20 + i * 112;
    box(sb, 300, y, 130, 90, l[1] as "solid" | "liquid" | "gas", l[2], l[3], 7);
    sb.text(444, y + 50, l[0], { size: 13.5, fill: INK, anchor: "start" });
  });
  sb.line(190, 40, 300, 62, { stroke: GREY, sw: 1.6, dash: "5 4" }); sb.line(190, 122, 300, 172, { stroke: GREY, sw: 1.6, dash: "5 4" }); sb.line(190, 250, 300, 282, { stroke: GREY, sw: 1.6, dash: "5 4" });
  sb.text(360, 350, "The same wax can be a solid, a liquid and a gas", { size: 14, fill: GREY });
  return sb.build();
}

// ── particles in different materials ──
function materials(): Scene {
  const sb = new SceneBuilder(720, 350, "Fig. 11: particles in aluminium foil, glycerin and methane gas");
  sb.rect(0, 0, 720, 350, { fill: BG });
  const x0 = [20, 250, 480];
  box(sb, x0[0], 20, 220, 190, "solid", "#cbd5e1", "#475569", 9);
  box(sb, x0[1], 20, 220, 190, "liquid", "#a78bfa", "#5b21b6", 9);
  box(sb, x0[2], 20, 220, 190, "gas", "#fb923c", "#9a3412", 9);
  ["Aluminium foil (solid)", "Glycerin (liquid)", "Methane (gas)"].forEach((t, i) => sb.text(x0[i] + 110, 238, t, { size: 15, fill: INK }));
  ["closely packed, fixed places", "a little loose, limited space", "far apart, free to move"].forEach((t, i) => sb.text(x0[i] + 110, 262, t, { size: 13, fill: GREY }));
  sb.text(360, 322, "The state decides how the particles are arranged", { size: 14, fill: INK });
  return sb.build();
}

function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "What matter is made of", col: "#7c3aed", tint: "#ede9fe", leaves: ["Tiny particles", "Chalk and sugar evidence", "Parmanu: Maharishi Kanad"] },
    { n: "2", t: "Interparticle attraction", col: "#2563eb", tint: "#dbeafe", leaves: ["Holds particles together", "Depends on substance", "Decides the state"] },
    { n: "3", t: "Solids", col: "#0f766e", tint: "#ccfbf1", leaves: ["Fixed shape and volume", "Tight, only vibrate", "Melting point"] },
    { n: "4", t: "Liquids", col: "#c2410c", tint: "#ffedd5", leaves: ["Fixed volume, no shape", "Move in limited space", "Boiling, evaporation"] },
    { n: "5", t: "Gases", col: "#15803d", tint: "#dcfce7", leaves: ["No shape, no volume", "Move freely everywhere", "Negligible attraction"] },
    { n: "6", t: "Interparticle spacing", col: "#a21caf", tint: "#fae8ff", leaves: ["Gas: large, compressible", "Liquid: little spaces", "Solid: very small spaces"] },
    { n: "7", t: "Movement", col: "#0369a1", tint: "#e0f2fe", leaves: ["Diffusion in liquids, gases", "Faster when heated", "Soap lifts oil"] },
    { n: "8", t: "Thermal energy", col: "#b91c1c", tint: "#fee2e2", leaves: ["Decides the distance", "Melting, boiling", "Decides the state"] },
  ];
  return mindMapScene("Particulate Nature of Matter: the whole chapter", ["PARTICULATE", "NATURE OF", "MATTER"], brs, [
    ["Stronger attraction", "closer particles", "more rigid state", "#2563eb"],
    ["More thermal energy", "faster particles", "solid, liquid, gas", "#c2410c"],
    ["Gas spreads, liquid flows", "solid keeps shape", "all from particles", "#15803d"],
  ]);
}

export const PN_DIAGRAMS: Record<string, () => Scene> = {
  pn_chalk: chalk, pn_sugar: sugar, pn_level: level, pn_states: states, pn_melting: melting, pn_smoke: smoke, pn_syringe: syringe, pn_kmno: kmno,
  pn_fragrance: fragrance, pn_soap: soap, pn_energy: energy, pn_boilevap: boilEvap, pn_candle: candle, pn_materials: materials, pn_mindmap: mindMap,
};
void [GREEN, LGREEN, PURPLE, LPURPLE, LGREY, TEAL, LTEAL, LYELLOW, ORANGE];
