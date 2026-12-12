import { SceneBuilder } from "../components/sceneKit";
import type { Scene, Pt } from "../components/sceneKit";
import { INK, GREY } from "./harmKit";

// Pictures for Class VIII Science "Our Home: Earth, a Unique Life Sustaining Planet" (NCERT Chapter 13): the layers of the Earth,
// the planets, the habitable zone, the four conditions for life, the four parts of the Earth system, the two kinds of reproduction,
// the flower, global warming, the global agreements and the mind map. The three animations (greenhouse effect, the air held by
// gravity, the magnetic shield) are in src/components/anim/scenesE.ts; these are the flat pictures.

const SKYB = "#e0f2fe", SUN = "#f59e0b";

function sunDisc(sb: SceneBuilder, x: number, y: number, r: number) {
  sb.circle(x, y, r + 7, { fill: "#fef3c7" }); sb.circle(x, y, r, { fill: SUN, stroke: "#b45309", sw: 2 });
}
function earthDisc(sb: SceneBuilder, x: number, y: number, r: number) {
  sb.circle(x, y, r, { fill: "#38bdf8", stroke: "#0369a1", sw: 2 });
  sb.poly([[x - r * 0.5, y - r * 0.2], [x - r * 0.1, y - r * 0.6], [x + r * 0.2, y - r * 0.3], [x - r * 0.1, y + r * 0.1], [x - r * 0.4, y + r * 0.35]], { fill: "#22c55e", decor: true });
  sb.poly([[x + r * 0.3, y + r * 0.2], [x + r * 0.6, y + r * 0.05], [x + r * 0.55, y + r * 0.5], [x + r * 0.3, y + r * 0.6]], { fill: "#22c55e", decor: true });
}
/** a box with a coloured header band and lines of text under it */
function card(sb: SceneBuilder, x: number, y: number, w: number, h: number, head: string, col: string, tint: string, lines: string[], size = 12.5) {
  sb.rect(x, y, w, h, { rx: 14, fill: tint, stroke: col, sw: 2.2 });
  sb.rect(x, y, w, 32, { rx: 14, fill: col });
  sb.text(x + w / 2, y + 22, head, { size: 14, fill: "#ffffff" });
  lines.forEach((t, i) => sb.text(x + w / 2, y + 56 + i * 21, t, { size, fill: INK, bold: false }));
}
/** a ring sector (annular sector) round (cx, cy) from radius r1 to r2 between angles a0 and a1 (degrees, 0 = right, up positive) */
function ringSector(sb: SceneBuilder, cx: number, cy: number, r1: number, r2: number, a0: number, a1: number, fill: string) {
  const pts: Pt[] = [];
  const P = (r: number, a: number): Pt => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
  for (let i = 0; i <= 14; i++) pts.push(P(r2, a0 + ((a1 - a0) * i) / 14));
  for (let i = 14; i >= 0; i--) pts.push(P(r1, a0 + ((a1 - a0) * i) / 14));
  sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L ") + " Z", pts, { fill });
}

// ── the layers of the Earth and the apple ──
function layers(): Scene {
  const sb = new SceneBuilder(720, 400, "The layers of the Earth, and the crust as thin as the skin of an apple");
  sb.rect(0, 0, 720, 400, { fill: "#f8fafc" });
  // the apple
  sb.text(120, 36, "If the Earth were an apple", { size: 14, fill: INK });
  sb.circle(120, 150, 80, { fill: "#fca5a5" });
  sb.circle(120, 150, 70, { fill: "#fef3c7", stroke: "#dc2626", sw: 6 });
  sb.circle(120, 150, 70, { stroke: "#dc2626", sw: 6 });
  sb.line(120, 74, 128, 52, { stroke: "#78350f", sw: 4 });
  sb.poly([[130, 60], [158, 48], [152, 68]], { fill: "#22c55e", decor: true });
  sb.text(120, 268, "the crust would be as thin", { size: 13, fill: INK, bold: false });
  sb.text(120, 288, "as the skin of the apple", { size: 13, fill: INK, bold: false });
  sb.arrow(40, 220, 66, 176, { stroke: "#dc2626", sw: 2.4 });
  sb.text(48, 240, "skin = crust", { size: 12.5, fill: "#b91c1c" });
  // the Earth cut open
  const cx = 390, cy = 205;
  sb.text(cx, 36, "The layers of the Earth, outside to inside", { size: 14, fill: INK });
  const lay: [number, string, string][] = [[150, "#8b5e3c", "Crust"], [138, "#f59e0b", "Upper mantle"], [104, "#ea580c", "Lower mantle"], [68, "#facc15", "Outer core"], [34, "#fde68a", "Inner core"]];
  lay.forEach(([r, c]) => sb.circle(cx, cy, r, { fill: c, stroke: "#ffffff", sw: 1.4 }));
  sb.rect(190, 366, 400, 28, { rx: 14, fill: "#ffffff", stroke: "#cbd5e1", sw: 1.4 });
  sb.text(390, 385, "Only the thin outer crust has life; the rest lies below", { size: 12, fill: INK, bold: false });
  const tx = 590;
  [["1  Crust", "#8b5e3c", 76], ["2  Upper mantle", "#d97706", 136], ["3  Lower mantle", "#c2410c", 196], ["4  Outer core", "#a16207", 256], ["5  Inner core", "#a16207", 316]].forEach(([t, c, y]) => {
    sb.circle(tx - 22, (y as number) - 5, 9, { fill: c as string }); sb.text(tx - 8, y as number, (t as string).slice(3), { size: 12.5, fill: INK, anchor: "start" });
  });
  sb.line(cx + 150 * 0.7, cy - 150 * 0.7, tx - 31, 71, { stroke: "#8b5e3c", sw: 1.6 });
  sb.line(cx + 120 * 0.8, cy - 120 * 0.55, tx - 31, 131, { stroke: "#d97706", sw: 1.6 });
  sb.line(cx + 86, cy - 10, tx - 31, 191, { stroke: "#c2410c", sw: 1.6 });
  sb.line(cx + 52, cy + 10, tx - 31, 251, { stroke: "#a16207", sw: 1.6 });
  sb.line(cx + 20, cy + 14, tx - 31, 311, { stroke: "#a16207", sw: 1.6 });
  return sb.build();
}

// ── the planets ──
function planets(): Scene {
  const sb = new SceneBuilder(720, 476, "The eight planets with their temperature, size and atmosphere");
  sb.rect(0, 0, 720, 476, { fill: "#0f172a" });
  const P: [string, number, string, string, string, string, string][] = [
    ["Mercury", 8, "#9ca3af", "170", "0.38", "No", "rocky"],
    ["Venus", 13, "#fbbf24", "450", "0.95", "Yes, thick CO₂", "rocky"],
    ["Earth", 13, "#38bdf8", "15", "1", "Yes", "rocky"],
    ["Mars", 10, "#ef4444", "−65", "0.53", "Yes, very thin", "rocky"],
    ["Jupiter", 34, "#fb923c", "−110", "11", "Yes", "gas"],
    ["Saturn", 28, "#fde68a", "−140", "9", "Yes", "gas"],
    ["Uranus", 20, "#67e8f9", "−195", "4", "Yes", "gas"],
    ["Neptune", 20, "#6366f1", "−200", "4", "Yes", "gas"],
  ];
  const colW = 86, x0 = 360 - colW * 4 + colW / 2;
  sb.text(360, 28, "The Sun's planets in order of distance (sizes drawn roughly, not to scale)", { size: 14, fill: "#e2e8f0" });
  P.forEach(([n, r, c, t, rad, atm, kind], i) => {
    const x = x0 + i * colW, y = 120;
    sb.circle(x, y, r, { fill: c, stroke: "#ffffff", sw: 1.2 });
    if (n === "Saturn") sb.ellipse(x, y, r * 1.6, r * 0.3, { fill: "none", stroke: "#fde68a", sw: 2.4 });
    sb.text(x, 196, n, { size: 14, fill: "#ffffff" });
    void kind;
  });
  // the table of facts
  const rows: [string, string[]][] = [["Average temperature (°C)", P.map((p) => p[3])], ["Radius (Earth = 1)", P.map((p) => p[4])], ["Atmosphere", P.map((p) => p[5])]];
  rows.forEach(([name, vals], ri) => {
    const y = 226 + ri * 58;
    sb.rect(8, y, 704, 50, { rx: 10, fill: ri % 2 ? "#1e293b" : "#172554" });
    sb.text(18, y + 14, name, { size: 11, fill: "#93c5fd", anchor: "start" });
    vals.forEach((v, i) => {
      const hot = ri === 0 && v === "450";
      const size = v.length > 10 ? 10.5 : 14;
      if (v.startsWith("Yes, ")) { sb.text(x0 + i * colW, y + 28, "Yes,", { size: 12, fill: "#ffffff" }); sb.text(x0 + i * colW, y + 44, v.slice(5), { size: 11, fill: "#ffffff", bold: false }); }
      else sb.text(x0 + i * colW, y + 36, v, { size, fill: hot ? "#fca5a5" : "#ffffff" });
    });
  });
  // the two groups
  sb.rect(x0 - 40, 436, colW * 4 - 6, 28, { rx: 14, fill: "#92400e" });
  sb.text(x0 - 40 + (colW * 4 - 6) / 2, 455, "Rocky planets: small, made of rock", { size: 13, fill: "#ffffff" });
  sb.rect(x0 + colW * 4 - 40 + 2, 436, colW * 4 - 6, 28, { rx: 14, fill: "#1d4ed8" });
  sb.text(x0 + colW * 4 - 40 + 2 + (colW * 4 - 6) / 2, 455, "Gas giants: large, mostly gases", { size: 13, fill: "#ffffff" });
  sb.text(360, 420, "Venus is hotter than Mercury because its thick air of carbon dioxide traps heat", { size: 12, fill: "#fca5a5", bold: false });
  return sb.build();
}

// ── the habitable zone ──
function zone(): Scene {
  const sb = new SceneBuilder(720, 360, "The habitable zone: too hot, just right and too cold for liquid water");
  sb.rect(0, 0, 720, 360, { fill: "#f8fafc" });
  const cx = 64, cy = 170;
  ringSector(sb, cx, cy, 175, 700, -42, 42, "#bfdbfe");
  ringSector(sb, cx, cy, 108, 175, -42, 42, "#bbf7d0");
  ringSector(sb, cx, cy, 36, 108, -42, 42, "#fecaca");
  sunDisc(sb, cx, cy, 30);
  sb.text(cx, cy + 56, "Sun", { size: 13, fill: "#b45309" });
  const au = 150;
  const pl: [string, number, string, string][] = [["Mercury", 0.39, "#9ca3af", "6"], ["Venus", 0.72, "#fbbf24", "8"], ["Earth", 1, "#2563eb", "9"], ["Mars", 1.52, "#dc2626", "7"]];
  pl.forEach(([n, d, c, r]) => {
    const x = cx + d * au; sb.circle(x, cy, Number(r), { fill: c, stroke: "#ffffff", sw: 1.4 });
    sb.text(x, cy + 34 + (n === "Venus" ? 18 : 0), n, { size: 12.5, fill: INK });
  });
  sb.text(cx + 0.55 * au + 30, 66, "Too hot", { size: 15, fill: "#b91c1c" });
  sb.text(cx + 0.55 * au + 30, 86, "water boils away", { size: 12, fill: "#b91c1c", bold: false });
  sb.text(cx + 1.28 * au + 10, 66, "Just right", { size: 15, fill: "#15803d" });
  sb.text(cx + 1.28 * au + 10, 86, "liquid water", { size: 12, fill: "#15803d", bold: false });
  sb.text(cx + 2.6 * au, 66, "Too cold", { size: 15, fill: "#1d4ed8" });
  sb.text(cx + 2.6 * au, 86, "water freezes", { size: 12, fill: "#1d4ed8", bold: false });
  sb.text(cx + 1.52 * au, cy - 24, "at the edge", { size: 12, fill: GREY, bold: false });
  sb.rect(60, 292, 600, 54, { rx: 14, fill: "#ffffff", stroke: "#cbd5e1", sw: 1.6 });
  sb.text(360, 316, "Habitable zone (Goldilocks zone): the range of distances from a star", { size: 13, fill: INK });
  sb.text(360, 336, "over which water stays liquid. The Earth is in it. (Not to scale.)", { size: 12.5, fill: GREY, bold: false });
  void SKYB;
  return sb.build();
}

// ── the four conditions that make the Earth habitable ──
function conditions(): Scene {
  const sb = new SceneBuilder(720, 430, "Four conditions that make the Earth habitable");
  sb.rect(0, 0, 720, 430, { fill: "#f8fafc" });
  earthDisc(sb, 360, 215, 44);
  const W = 300, H = 150;
  card(sb, 20, 16, W, H, "1  Right distance", "#d97706", "#fef3c7", ["In the habitable zone", "Water stays liquid", "Not too hot, not too cold", "Orbit nearly circular: steady heat"]);
  card(sb, 400, 16, W, H, "2  Right size", "#2563eb", "#dbeafe", ["Gravity is just enough", "Holds the air (atmosphere)", "Not so strong that bones", "would be crushed"]);
  card(sb, 20, 264, W, H, "3  Air and ozone layer", "#15803d", "#dcfce7", ["Oxygen for breathing", "Ozone layer blocks harmful", "ultraviolet (UV) rays", "Greenhouse effect keeps warm"]);
  card(sb, 400, 264, W, H, "4  Magnetic field", "#7c3aed", "#ede9fe", ["The Earth is a giant magnet", "Molten iron in the core", "Pushes away solar wind and", "cosmic rays: a shield"]);
  sb.arrow(322, 140, 340, 178, { stroke: "#d97706", sw: 2.6 }); sb.arrow(398, 140, 380, 178, { stroke: "#2563eb", sw: 2.6 });
  sb.arrow(322, 292, 340, 252, { stroke: "#15803d", sw: 2.6 }); sb.arrow(398, 292, 380, 252, { stroke: "#7c3aed", sw: 2.6 });
  return sb.build();
}

// ── the four parts of the Earth system ──
function spheres(): Scene {
  const sb = new SceneBuilder(720, 500, "The four parts of the Earth system: atmosphere, hydrosphere, geosphere and biosphere");
  sb.rect(0, 0, 720, 500, { fill: "#f8fafc" });
  const W = 306, H = 160;
  card(sb, 18, 14, W, H, "Atmosphere (air)", "#0284c7", "#e0f2fe", ["Oxygen for respiration", "Carbon dioxide for photosynthesis", "Weather, wind and rainfall", "Greenhouse effect keeps it warm"]);
  card(sb, 396, 14, W, H, "Hydrosphere (water)", "#2563eb", "#dbeafe", ["Oceans, rivers, lakes, ponds, ice", "About 70% of the surface", "A good solvent; carries nutrients", "Clouds bring rain and snow"]);
  card(sb, 18, 296, W, H, "Geosphere (solid Earth)", "#92400e", "#fef3c7", ["Rocks, soil and minerals", "Salt, coal, oil, iron, copper", "Soil has nitrogen, potassium", "Geodiversity: many habitats"]);
  card(sb, 396, 296, W, H, "Biosphere (living beings)", "#15803d", "#dcfce7", ["Plants make food", "Animals eat plants or animals", "Decomposers return nutrients", "Land, water and air"]);
  sb.circle(360, 235, 58, { fill: "#0f172a" }); sb.circle(360, 235, 64, { stroke: "#334155", sw: 3 });
  sb.text(360, 230, "Life on", { size: 15, fill: "#ffffff" }); sb.text(360, 252, "Earth", { size: 15, fill: "#ffffff" });
  sb.arrow(324, 160, 342, 188, { stroke: "#0284c7", sw: 3 }); sb.arrow(396, 160, 378, 188, { stroke: "#2563eb", sw: 3 });
  sb.arrow(324, 310, 342, 282, { stroke: "#92400e", sw: 3 }); sb.arrow(396, 310, 378, 282, { stroke: "#15803d", sw: 3 });
  sb.text(360, 488, "All four parts are linked, so damage to one part affects the others", { size: 13, fill: INK });
  return sb.build();
}

// ── asexual and sexual reproduction ──
function repro(): Scene {
  const sb = new SceneBuilder(720, 470, "Asexual reproduction with one parent and sexual reproduction with two parents");
  sb.rect(0, 0, 720, 470, { fill: "#f8fafc" });
  const L = "#15803d", R = "#7c3aed";
  sb.rect(14, 14, 340, 442, { rx: 16, fill: "#f0fdf4", stroke: L, sw: 2.4 }); sb.rect(14, 14, 340, 36, { rx: 16, fill: L });
  sb.text(184, 38, "Asexual reproduction", { size: 15, fill: "#ffffff" });
  sb.rect(366, 14, 340, 442, { rx: 16, fill: "#faf5ff", stroke: R, sw: 2.4 }); sb.rect(366, 14, 340, 36, { rx: 16, fill: R });
  sb.text(536, 38, "Sexual reproduction", { size: 15, fill: "#ffffff" });
  // left: one parent, two identical young
  sb.circle(184, 112, 32, { fill: "#86efac", stroke: L, sw: 2.4 }); sb.circle(184, 112, 9, { fill: "#15803d" });
  sb.text(184, 166, "One parent", { size: 13, fill: INK });
  sb.arrow(166, 176, 120, 214, { stroke: L, sw: 2.6 }); sb.arrow(202, 176, 248, 214, { stroke: L, sw: 2.6 });
  [[110, 244], [258, 244]].forEach(([x, y]) => { sb.circle(x, y, 26, { fill: "#86efac", stroke: L, sw: 2.4 }); sb.circle(x, y, 7, { fill: "#15803d" }); });
  sb.text(184, 304, "Young ones are exact copies", { size: 13, fill: INK });
  [["No gametes, no fertilisation", 336], ["Little variation", 358], ["Examples: potato, hydra, amoeba,", 380], ["money plant, bryophyllum", 400]].forEach(([t, y], i) => sb.text(184, y as number, t as string, { size: 12.5, fill: i < 2 ? INK : GREY, bold: false }));
  sb.text(184, 436, "one cell divides in two (bacteria, amoeba)", { size: 12, fill: GREY, bold: false });
  // right: two parents, gametes, zygote, young
  sb.circle(450, 100, 28, { fill: "#93c5fd", stroke: "#1d4ed8", sw: 2.4 }); sb.text(450, 150, "Male parent", { size: 12.5, fill: INK });
  sb.circle(622, 100, 28, { fill: "#f9a8d4", stroke: "#be185d", sw: 2.4 }); sb.text(622, 150, "Female parent", { size: 12.5, fill: INK });
  sb.arrow(452, 160, 468, 192, { stroke: "#1d4ed8", sw: 2.4 }); sb.arrow(620, 160, 604, 192, { stroke: "#be185d", sw: 2.4 });
  sb.circle(468, 206, 13, { fill: "#93c5fd", stroke: "#1d4ed8", sw: 2 }); sb.circle(604, 206, 13, { fill: "#f9a8d4", stroke: "#be185d", sw: 2 });
  sb.text(468, 236, "Male gamete", { size: 11.5, fill: INK }); sb.text(604, 236, "Female gamete", { size: 11.5, fill: INK });
  sb.text(536, 202, "half the", { size: 11.5, fill: GREY, bold: false }); sb.text(536, 217, "instructions", { size: 11.5, fill: GREY, bold: false });
  sb.arrow(480, 262, 524, 294, { stroke: R, sw: 2.4 }); sb.arrow(592, 262, 548, 294, { stroke: R, sw: 2.4 });
  sb.circle(536, 316, 22, { fill: "#c4b5fd", stroke: R, sw: 2.4 }); sb.text(536, 358, "Zygote", { size: 13, fill: INK });
  sb.text(536, 376, "gametes join: fertilisation", { size: 12, fill: GREY, bold: false });
  sb.text(536, 404, "Young are similar, not identical", { size: 12.5, fill: INK, bold: false });
  sb.text(536, 424, "Variation: new features appear", { size: 12.5, fill: INK, bold: false });
  sb.text(536, 444, "Examples: flowers, fish, birds, humans", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ── a flower and fertilisation ──
function flower(): Scene {
  const sb = new SceneBuilder(720, 430, "A flower, pollination and fertilisation");
  sb.rect(0, 0, 720, 430, { fill: "#f8fafc" });
  sb.text(180, 28, "(a) Parts of a flower", { size: 14, fill: INK });
  sb.line(180, 150, 180, 206, { stroke: "#16a34a", sw: 7 });
  sb.poly([[180, 206], [130, 192], [138, 180], [180, 196]], { fill: "#22c55e", decor: true });
  sb.poly([[170, 140], [112, 52], [96, 72], [100, 118], [140, 160]], { fill: "#fda4af", stroke: "#e11d48", sw: 1.6 });
  sb.poly([[190, 140], [248, 52], [264, 72], [260, 118], [220, 160]], { fill: "#fda4af", stroke: "#e11d48", sw: 1.6 });
  sb.line(180, 140, 180, 82, { stroke: "#22c55e", sw: 4 }); sb.circle(180, 78, 6, { fill: "#16a34a" });
  sb.line(166, 142, 140, 88, { stroke: "#ca8a04", sw: 3 }); sb.ellipse(138, 82, 7, 12, { fill: "#facc15", stroke: "#a16207", sw: 1.4 });
  sb.line(194, 142, 220, 88, { stroke: "#ca8a04", sw: 3 }); sb.ellipse(222, 82, 7, 12, { fill: "#facc15", stroke: "#a16207", sw: 1.4 });
  sb.ellipse(180, 148, 22, 17, { fill: "#bbf7d0", stroke: "#16a34a", sw: 2 });
  sb.circle(172, 148, 5, { fill: "#fde047", stroke: "#a16207", sw: 1.4 }); sb.circle(188, 148, 5, { fill: "#fde047", stroke: "#a16207", sw: 1.4 });
  sb.rect(300, 62, 118, 48, { rx: 10, fill: "#fefce8", stroke: "#ca8a04", sw: 1.6 });
  sb.text(359, 82, "Anther", { size: 12.5, fill: INK }); sb.text(359, 100, "makes pollen", { size: 11.5, fill: GREY, bold: false });
  sb.line(300, 86, 232, 84, { stroke: "#ca8a04", sw: 1.6 });
  sb.rect(300, 132, 118, 48, { rx: 10, fill: "#f0fdf4", stroke: "#16a34a", sw: 1.6 });
  sb.text(359, 152, "Ovules", { size: 12.5, fill: INK }); sb.text(359, 170, "inside the ovary", { size: 11.5, fill: GREY, bold: false });
  sb.line(300, 156, 204, 150, { stroke: "#16a34a", sw: 1.6 });
  sb.text(500, 28, "(b) Fertilisation", { size: 14, fill: INK, anchor: "start" });
  [[528, 72], [514, 102], [536, 132]].forEach(([x, y]) => { sb.ellipse(x, y, 9, 6, { fill: "#93c5fd", stroke: "#1d4ed8", sw: 1.4 }); sb.line(x - 9, y, x - 26, y + 4, { stroke: "#1d4ed8", sw: 1.6 }); });
  sb.text(520, 160, "Sperm cells", { size: 12, fill: INK });
  sb.circle(640, 100, 32, { fill: "#fecaca", stroke: "#dc2626", sw: 2 }); sb.circle(640, 100, 10, { fill: "#dc2626" });
  sb.text(640, 152, "Egg cell", { size: 12, fill: INK });
  // a chain of steps
  sb.text(360, 226, "From flower to seed and fruit", { size: 14, fill: INK });
  const steps: [string, string, string][] = [["Pollination", "pollen carried by wind, insects, animals", "#d97706"], ["Fertilisation", "male and female gametes join", "#2563eb"], ["Zygote", "becomes the seed", "#7c3aed"], ["Fruit", "ovary becomes the fruit around the seed", "#15803d"], ["Germination", "seed grows roots and shoots", "#0f766e"]];
  steps.forEach(([t, d, c], i) => {
    const x = 12 + i * 142;
    sb.rect(x, 246, 130, 66, { rx: 12, fill: "#ffffff", stroke: c, sw: 2.2 }); sb.rect(x, 246, 130, 26, { rx: 12, fill: c });
    sb.text(x + 65, 264, t, { size: 13, fill: "#ffffff" });
    const w = d.split(" ");
    const mid = Math.ceil(w.length / 2);
    sb.text(x + 65, 292, w.slice(0, mid).join(" "), { size: 10.5, fill: INK, bold: false }); sb.text(x + 65, 306, w.slice(mid).join(" "), { size: 10.5, fill: INK, bold: false });
    if (i < 4) sb.arrow(x + 131, 279, x + 140, 279, { stroke: GREY, sw: 2 });
  });
  sb.rect(110, 340, 500, 70, { rx: 14, fill: "#fefce8", stroke: "#ca8a04", sw: 1.6 });
  sb.text(360, 364, "A bird eats the fruit and drops the seed far away", { size: 13, fill: INK });
  sb.text(360, 384, "That is how a banyan seed can sprout in a crack of a wall after the rains", { size: 12, fill: GREY, bold: false });
  sb.text(360, 402, "Gametes carry only half the instructions, so the amount does not double", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ── how global warming happens ──
function warming(): Scene {
  const sb = new SceneBuilder(720, 460, "How burning fossil fuels causes global warming and what it leads to");
  sb.rect(0, 0, 720, 460, { fill: "#f8fafc" });
  const chain: [string, string, string][] = [
    ["1  Burn fossil fuels", "coal and oil release carbon dioxide and methane", "#b45309"],
    ["2  Extra carbon in the air", "locked underground for millions of years", "#c2410c"],
    ["3  Plants, trees and plankton", "cannot absorb it fast enough", "#15803d"],
    ["4  More heat is trapped", "greenhouse effect gets stronger: global warming", "#b91c1c"],
  ];
  chain.forEach(([t, d, c], i) => {
    const x = 14 + i * 177;
    sb.rect(x, 18, 165, 118, { rx: 14, fill: "#ffffff", stroke: c, sw: 2.4 }); sb.rect(x, 18, 165, 40, { rx: 14, fill: c });
    const tt = t.split("  ");
    sb.text(x + 82, 44, tt[0] + "  " + (tt[1].length > 22 ? tt[1].slice(0, 22) : tt[1]), { size: 11.5, fill: "#ffffff" });
    const w = d.split(" "); const mid = Math.ceil(w.length / 2);
    sb.text(x + 82, 92, w.slice(0, mid).join(" "), { size: 11.5, fill: INK, bold: false }); sb.text(x + 82, 110, w.slice(mid).join(" "), { size: 11.5, fill: INK, bold: false });
    if (i < 3) sb.arrow(x + 166, 77, x + 176, 77, { stroke: GREY, sw: 2.4 });
  });
  sb.arrow(360, 140, 360, 176, { stroke: "#b91c1c", sw: 3 });
  sb.text(360, 196, "Effects of even a small rise in temperature", { size: 15, fill: INK });
  const eff: [string, string, string, string][] = [
    ["Ice caps melt", "sea level rises", "coastal cities may flood", "#0284c7"],
    ["Extreme weather", "heat waves, floods,", "droughts, storms", "#7c3aed"],
    ["Species vanish", "many plants and animals", "disappear", "#15803d"],
    ["Harm to people", "crops, water supply and", "health suffer", "#b45309"],
  ];
  eff.forEach(([t, a, b, c], i) => {
    const x = 14 + i * 177;
    sb.rect(x, 214, 165, 112, { rx: 14, fill: "#ffffff", stroke: c, sw: 2.2 }); sb.rect(x, 214, 165, 34, { rx: 14, fill: c });
    sb.text(x + 82, 237, t, { size: 13, fill: "#ffffff" });
    sb.text(x + 82, 278, a, { size: 11.5, fill: INK, bold: false }); sb.text(x + 82, 298, b, { size: 11.5, fill: INK, bold: false });
  });
  sb.rect(14, 346, 692, 100, { rx: 14, fill: "#ecfdf5", stroke: "#15803d", sw: 2 });
  sb.text(360, 372, "Past changes were natural and very slow, over thousands of years.", { size: 13, fill: INK });
  sb.text(360, 394, "Today's warming is fast and is caused by people burning fossil fuels.", { size: 13, fill: INK });
  sb.text(360, 420, "So it is not true that warming is nothing new.", { size: 13, fill: "#15803d" });
  return sb.build();
}

// ── global agreements ──
function timeline(): Scene {
  const sb = new SceneBuilder(720, 380, "Global agreements to protect the environment, 1987 to 2015");
  sb.rect(0, 0, 720, 380, { fill: "#f8fafc" });
  sb.line(40, 120, 680, 120, { stroke: "#94a3b8", sw: 5 });
  const ev: [string, string, string, string[], string][] = [
    ["1987", "Montreal Protocol", "#0284c7", ["Cut harmful chemicals", "like CFCs", "Ozone layer is", "slowly recovering"], "#e0f2fe"],
    ["1992", "Earth Summit", "#15803d", ["Started world efforts", "on climate change", "and biodiversity"], "#dcfce7"],
    ["2005", "Kyoto Protocol", "#d97706", ["Countries agreed to", "cut greenhouse gas", "emissions"], "#fef3c7"],
    ["2015", "Paris Agreement", "#b91c1c", ["Goal: keep warming", "below 1.5 °C", "Not on track as of 2025"], "#fee2e2"],
  ];
  ev.forEach(([y, n, c, lines, tint], i) => {
    const x = 100 + i * 173;
    sb.circle(x, 120, 17, { fill: c, stroke: "#ffffff", sw: 3 });
    sb.text(x, 66, y, { size: 20, fill: c });
    sb.line(x, 137, x, 168, { stroke: c, sw: 2.4 });
    sb.rect(x - 80, 168, 160, 168, { rx: 14, fill: tint, stroke: c, sw: 2.2 }); sb.rect(x - 80, 168, 160, 40, { rx: 14, fill: c });
    sb.text(x, 194, n, { size: 14, fill: "#ffffff" });
    lines.forEach((t, k) => sb.text(x, 238 + k * 22, t, { size: 12.5, fill: INK, bold: false }));
  });
  sb.text(360, 364, "As of 2025 the world is not on track to meet the Paris goal: much more action is needed", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ── mind map ──
function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Our Home: Earth, a Unique Life Sustaining Planet: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "A unique planet", col: "#0369a1", tint: "#e0f2fe", leaves: ["Only known planet with life", "Crust as thin as apple skin", "Air, water, soil, gravity, rocks"] },
    { n: "2", t: "Planets and greenhouse", col: "#c2410c", tint: "#ffedd5", leaves: ["4 rocky, 4 gas giant planets", "Venus hottest: CO2 traps heat", "Greenhouse effect keeps Earth warm"] },
    { n: "3", t: "Conditions for life", col: "#15803d", tint: "#dcfce7", leaves: ["Right distance: habitable zone", "Right size: holds the air", "Ozone layer and magnetic field"] },
    { n: "4", t: "Mars and Mangalyaan", col: "#b91c1c", tint: "#fee2e2", leaves: ["Edge of the habitable zone", "Thin air, no proof of life yet", "Mangalyaan: ISRO, 2013"] },
    { n: "5", t: "The Earth system", col: "#2563eb", tint: "#dbeafe", leaves: ["Atmosphere, hydrosphere", "Geosphere, biosphere", "Balance in nature"] },
    { n: "6", t: "Continuity of life", col: "#7c3aed", tint: "#ede9fe", leaves: ["Genes: instructions in cells", "Asexual: one parent, copies", "Sexual: gametes, variation"] },
    { n: "7", t: "Threats to life", col: "#a21caf", tint: "#fae8ff", leaves: ["Climate change, biodiversity", "loss and pollution", "Triple planetary crisis"] },
    { n: "8", t: "Protecting the Earth", col: "#0f766e", tint: "#ccfbf1", leaves: ["Montreal 1987 to Paris 2015", "Renewable energy, save water", "Reuse, repair, recycle"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 8, "OUR HOME", { size: 17, fill: "#ffffff" }); sb.text(cx, cy + 16, "PLANET EARTH", { size: 17, fill: "#e2e8f0" });
  const slots = [110, 300, 490, 680];
  const pw = 232, ph = 44, lw = 272, lh = 32, gap = 9, off = 300;
  const curve4 = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, col: string, w: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 28; i++) { const t = i / 28, m = 1 - t; pts.push([m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]); }
    sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "), pts, { stroke: col, sw: w });
  };
  brs.forEach((b, i) => {
    const right = i < 4;
    const my = right ? slots[i] : slots[7 - i];
    const mx = right ? cx + off : cx - off;
    const a = Math.atan2(my - cy, mx - cx);
    const sx = cx + Math.cos(a) * 104, sy = cy + Math.sin(a) * 104;
    const ex = right ? mx - pw / 2 : mx + pw / 2, ey = my;
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], b.col, 9);
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], "#ffffff", 2);
    sb.rect(mx - pw / 2, my - ph / 2, pw, ph, { rx: 22, fill: b.col, stroke: "#ffffff", sw: 3 });
    sb.circle(mx - pw / 2 + 24, my, 15, { fill: "#ffffff" }); sb.text(mx - pw / 2 + 24, my + 5.5, b.n, { size: 16, fill: b.col });
    sb.text(mx - pw / 2 + 46, my + 5, b.t, { size: 13, fill: "#ffffff", anchor: "start" });
    const total = b.leaves.length * lh + (b.leaves.length - 1) * gap;
    const lx = right ? mx + pw / 2 + 26 : mx - pw / 2 - 26 - lw;
    const ly0 = my - total / 2;
    b.leaves.forEach((t, k) => {
      const y = ly0 + k * (lh + gap);
      const sxm = right ? mx + pw / 2 : mx - pw / 2;
      sb.line(sxm, my, right ? lx : lx + lw, y + lh / 2, { stroke: b.col, sw: 1.8 });
      sb.rect(lx, y, lw, lh, { rx: 16, fill: b.tint, stroke: b.col, sw: 1.8 });
      sb.text(lx + lw / 2, y + lh / 2 + 4.5, t, { size: 12, fill: INK });
    });
  });
  sb.text(cx, 800, "THREE KEY IDEAS", { size: 14, fill: GREY });
  const rules: [string, string, string, string][] = [
    ["Habitable", "right distance, size, air and magnet", "so water stays liquid and life is safe", "#15803d"],
    ["Connected", "air, water, rocks and living beings", "work together as one system in balance", "#2563eb"],
    ["Threatened", "climate change, lost species, pollution", "everyone must protect the Earth", "#b91c1c"],
  ];
  rules.forEach(([a, b2, c2, col], i) => {
    const x = 90 + i * 430;
    sb.rect(x, 820, 400, 100, { rx: 16, fill: "#ffffff", stroke: col, sw: 2.6 });
    sb.rect(x, 820, 400, 34, { rx: 16, fill: col });
    sb.text(x + 200, 843, a, { size: 14.5, fill: "#ffffff" });
    sb.text(x + 200, 878, b2, { size: 13, fill: INK }); sb.text(x + 200, 900, c2, { size: 12, fill: INK, bold: false });
  });
  return sb.build();
}

export const EH_DIAGRAMS: Record<string, () => Scene> = {
  eh_layers: layers, eh_planets: planets, eh_zone: zone, eh_conditions: conditions, eh_spheres: spheres,
  eh_repro: repro, eh_flower: flower, eh_warming: warming, eh_timeline: timeline, eh_mindmap: mindMap,
};
