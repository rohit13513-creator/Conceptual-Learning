import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { box, sun, tree, grass, fish, INK, GREY, LGREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, TEAL, LTEAL, BROWN, LBROWN, YELLOW, LYELLOW } from "./harmKit";

// Pictures for Class IX "Earth as a System: Energy, Matter and Life" (NCERT Exploration, Chapter 13).
// Names sit beside or below the drawing, never over it.

function spheres(): Scene {
  const sb = new SceneBuilder(620, 360);
  const nodes: [number, number, string, string, string, string][] = [
    [225, 14, "Atmosphere", "air", LBLUE, BLUE],
    [440, 126, "Hydrosphere", "liquid water", LTEAL, TEAL],
    [370, 278, "Cryosphere", "ice and snow", LGREY, GREY],
    [80, 278, "Geosphere", "rocks and soil", LBROWN, BROWN],
    [10, 126, "Biosphere", "living things", LGREEN, GREEN],
  ];
  const c: Pt[] = nodes.map(([x, y]) => [x + 85, y + 29]);
  // every sphere is joined to every other; the boxes are drawn after, so the lines end at their edges
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
    const [ax, ay] = c[i], [bx, by] = c[j], dx = bx - ax, dy = by - ay;
    // the share of the line that lies inside either end box
    const t = Math.min(dx ? 89 / Math.abs(dx) : 1, dy ? 33 / Math.abs(dy) : 1);
    sb.line(ax + dx * t, ay + dy * t, bx - dx * t, by - dy * t, { stroke: "#cbd5e1", sw: 1.6, decor: true });
  }
  nodes.forEach(([x, y, a, b, fill, stroke]) => box(sb, x, y, 170, 58, [a, b], { fill, stroke }));
  return sb.build();
}

function spectrum(): Scene {
  const sb = new SceneBuilder(700, 190);
  const bands: [number, string, string][] = [[94, "Gamma rays", "#ede9fe"], [94, "X-rays", "#ddd6fe"], [94, "UV", "#c4b5fd"], [94, "Visible", "#fde047"], [94, "Infrared", "#fdba74"], [94, "Microwaves", "#fca5a5"], [94, "Radio waves", "#fecaca"]];
  let x = 21;
  bands.forEach(([w, name, col]) => { sb.rect(x, 62, w, 44, { fill: col, stroke: "#475569", sw: 1 }); sb.text(x + w / 2, 89, name, { size: 12 }); x += w; });
  sb.arrow(660, 40, 40, 40, { stroke: INK });
  sb.text(350, 26, "higher frequency, shorter wavelength, more energy", { size: 12.5 });
  sb.line(209, 118, 491, 118, { stroke: RED, sw: 2 }); sb.line(209, 112, 209, 124, { stroke: RED, sw: 2 }); sb.line(491, 112, 491, 124, { stroke: RED, sw: 2 });
  sb.text(350, 146, "about 99% of the Sun’s energy (UV, visible and infrared)", { size: 12.5, fill: RED });
  return sb.build();
}

function albedo(): Scene {
  const sb = new SceneBuilder(660, 300);
  const X = (a: number) => 160 + a * 400;
  sb.line(160, 30, 160, 232); sb.line(160, 232, 565, 232);
  [0, 0.2, 0.4, 0.6, 0.8, 1].forEach((a) => { sb.line(X(a), 232, X(a), 237); sb.text(X(a), 254, a.toFixed(1), { size: 12 }); });
  const rows: [string, number, number, string][] = [["Snow", 0.8, 0.9, "#93c5fd"], ["Ice", 0.5, 0.7, "#60a5fa"], ["Crushed rock", 0.25, 0.3, "#a8a29e"]];
  rows.forEach(([n, lo, hi, col], i) => {
    const y = 56 + i * 58;
    sb.text(150, y + 15, n, { size: 13, anchor: "end" });
    sb.rect(X(lo), y, X(hi) - X(lo), 22, { fill: col });
    sb.text(X(hi) + 10, y + 15, `${lo.toFixed(2)} to ${hi.toFixed(2)}`, { size: 12, anchor: "start" });
  });
  sb.text(360, 282, "Albedo (fraction of sunlight reflected)", { size: 12.5 });
  return sb.build();
}

function latitude(): Scene {
  const sb = new SceneBuilder(600, 300);
  const cx = 380, cy = 150, r = 112;
  sb.circle(cx, cy, r, { fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.line(cx - r, cy, cx + r, cy, { stroke: GREY, dash: "5 4" });
  // two beams of equal width: one falls near the equator, one near the pole
  const edge = (y: number) => cx - Math.sqrt(r * r - (y - cy) * (y - cy));
  [138, 150, 162].forEach((y) => sb.arrow(70, y, edge(y) - 3, y, { stroke: ORANGE }));
  [46, 58, 70].forEach((y) => sb.arrow(70, y, edge(y) - 3, y, { stroke: ORANGE }));
  const arc = (y0: number, y1: number) => { const pts: Pt[] = []; for (let i = 0; i <= 12; i++) { const y = y0 + ((y1 - y0) * i) / 12; pts.push([edge(y), y]); } for (let i = 0; i < 12; i++) sb.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], { stroke: RED, sw: 6, decor: true }); };
  arc(138, 162); arc(46, 70);
  sb.text(150, 16, "near a pole: the beam", { size: 12, fill: BLUE });
  sb.text(150, 34, "spreads over a larger area", { size: 12, fill: BLUE });
  sb.text(150, 190, "near the equator: the beam", { size: 12, fill: RED });
  sb.text(150, 208, "falls on a smaller area", { size: 12, fill: RED });
  sb.text(510, 154, "Equator", { size: 12.5, anchor: "start" });
  sb.text(380, 284, "The same sunlight heats the two places unequally", { size: 12.5 });
  return sb.build();
}

function layers(): Scene {
  const sb = new SceneBuilder(620, 320);
  const Y = (km: number) => 280 - km * 2.3;
  const band = (lo: number, hi: number, col: string) => sb.rect(110, Y(hi), 140, Y(lo) - Y(hi), { fill: col, stroke: "#475569", sw: 1 });
  band(0, 12, LBLUE); band(12, 50, LGREEN); band(50, 85, LYELLOW); band(85, 110, LRED);
  sb.line(96, 280, 96, Y(110));
  [0, 12, 50, 85].forEach((k) => { sb.line(91, Y(k), 96, Y(k)); sb.text(86, Y(k) + 4, `${k} km`, { size: 11.5, anchor: "end" }); });
  const side = (km: number, a: string, b: string) => { sb.line(250, Y(km), 268, Y(km), { stroke: GREY }); sb.text(274, Y(km) - 3, a, { size: 12.5, anchor: "start" }); sb.text(274, Y(km) + 14, b, { size: 11.5, anchor: "start", bold: false }); };
  side(98, "Thermosphere and exosphere", "outer space starts at about 100 km");
  side(67, "Mesosphere", "small role in the climate at the surface");
  side(31, "Stratosphere", "ozone layer; temperature rises with height");
  side(6, "Troposphere", "all weather; temperature falls with height");
  return sb.build();
}

function breeze(): Scene {
  const sb = new SceneBuilder(660, 270);
  const scene = (ox: number, day: boolean) => {
    const rock = day ? "#fde68a" : "#bfdbfe";
    sb.poly([[ox + 8, 200], [ox + 82, 80], [ox + 156, 200]], { fill: rock, stroke: BROWN, sw: 1.8 });
    sb.poly([[ox + 140, 200], [ox + 214, 80], [ox + 288, 200]], { fill: rock, stroke: BROWN, sw: 1.8 });
    const col = day ? RED : BLUE;
    if (day) { sb.arrow(ox + 140, 166, ox + 101, 99, { stroke: col, sw: 2.4 }); sb.arrow(ox + 156, 166, ox + 195, 99, { stroke: col, sw: 2.4 }); sun(sb, ox + 148, 62, 14); }
    else { sb.arrow(ox + 101, 99, ox + 140, 166, { stroke: col, sw: 2.4 }); sb.arrow(ox + 195, 99, ox + 156, 166, { stroke: col, sw: 2.4 }); sb.circle(ox + 148, 58, 13, { fill: "#cbd5e1" }); sb.circle(ox + 154, 53, 11, { fill: "#ffffff" }); }
    sb.text(ox + 148, 22, day ? "Valley breeze (day)" : "Mountain breeze (night)", { size: 13.5 });
    sb.text(ox + 148, 228, day ? "warm air rises along the slopes;" : "cool, dense air flows down", { size: 12 });
    sb.text(ox + 148, 246, day ? "valley air moves up" : "into the valley", { size: 12 });
  };
  scene(20, true); scene(350, false);
  return sb.build();
}

function belts(): Scene {
  const sb = new SceneBuilder(640, 420);
  const cx = 250, cy = 210, r = 180;
  sb.circle(cx, cy, r, { fill: "#eff6ff", stroke: BLUE, sw: 2 });
  const at = (lat: number) => cy - r * Math.sin((lat * Math.PI) / 180);
  const half = (lat: number) => r * Math.cos((lat * Math.PI) / 180);
  [60, 30, 0, -30, -60].forEach((lat) => sb.line(cx - half(lat), at(lat), cx + half(lat), at(lat), { stroke: lat === 0 || Math.abs(lat) === 60 ? RED : BLUE, sw: 1.6, dash: "6 4" }));
  const names: [number, string, string][] = [[90, "Polar high (90° N)", BLUE], [60, "Sub-polar low (60° N)", RED], [30, "Sub-tropical high (30° N)", BLUE], [0, "Equatorial low (0°)", RED], [-30, "Sub-tropical high (30° S)", BLUE], [-60, "Sub-polar low (60° S)", RED], [-90, "Polar high (90° S)", BLUE]];
  names.forEach(([lat, n, col]) => { const x = cx + half(lat); sb.line(x, at(lat), 452, at(lat), { stroke: GREY, sw: 1 }); sb.text(458, at(lat) + 4, n, { size: 12.5, fill: col, anchor: "start" }); });
  // surface winds: from highs to lows, turned right in the north and left in the south
  const wind = (x1: number, y1: number, x2: number, y2: number) => sb.arrow(x1, y1, x2, y2, { stroke: INK, sw: 2.2 });
  wind(270, at(27), 232, at(5)); wind(270, at(-27), 232, at(-5));
  wind(228, at(34), 266, at(55)); wind(228, at(-34), 266, at(-55));
  wind(262, at(78), 236, at(64)); wind(262, at(-78), 236, at(-64));
  return sb.build();
}

function water(): Scene {
  const sb = new SceneBuilder(660, 330);
  sun(sb, 610, 46, 18);
  // cloud
  [[300, 62, 24], [330, 50, 30], [364, 62, 24], [332, 70, 26]].forEach(([x, y, r]) => sb.circle(x, y, r, { fill: "#cbd5e1" }));
  // mountain and snow, land, sea
  sb.poly([[20, 250], [110, 108], [200, 250]], { fill: LBROWN, stroke: BROWN, sw: 1.8 });
  sb.poly([[84, 149], [110, 108], [136, 149]], { fill: "#ffffff", stroke: GREY, sw: 1.2 });
  sb.rect(20, 250, 640, 40, { fill: LBROWN });
  sb.rect(420, 226, 240, 64, { fill: "#7dd3fc" });
  tree(sb, 390, 250, 1.1); fish(sb, 560, 262, ORANGE);
  // rain
  [190, 210, 230].forEach((x) => sb.line(x + 62, 98, x + 46, 128, { stroke: BLUE, sw: 2 }));
  sb.arrow(520, 214, 420, 96, { stroke: BLUE, sw: 2.2 });
  sb.arrow(386, 196, 350, 104, { stroke: GREEN, sw: 2.2 });
  sb.arrow(176, 232, 350, 244, { stroke: TEAL, sw: 2.2 });
  sb.arrow(232, 262, 232, 308, { stroke: PURPLE, sw: 2.2 });
  sb.text(505, 140, "evaporation", { size: 12.5, fill: BLUE, anchor: "start" });
  sb.text(430, 46, "condensation", { size: 12.5, anchor: "start" });
  sb.text(212, 88, "precipitation", { size: 12.5, fill: BLUE, anchor: "end" });
  sb.text(358, 156, "transpiration", { size: 12.5, fill: GREEN, anchor: "end" });
  sb.text(276, 224, "run-off", { size: 12.5, fill: TEAL });
  sb.text(246, 320, "infiltration into groundwater", { size: 12.5, fill: PURPLE, anchor: "start" });
  sb.text(560, 310, "ocean", { size: 12.5 });
  return sb.build();
}

function carbon(): Scene {
  const sb = new SceneBuilder(700, 340);
  box(sb, 265, 14, 190, 46, ["CO_{2} in the air"], { fill: LBLUE, stroke: BLUE });
  box(sb, 20, 140, 130, 52, ["Plants"], { fill: LGREEN, stroke: GREEN });
  box(sb, 215, 140, 130, 52, ["Animals"], { fill: LORANGE, stroke: ORANGE });
  box(sb, 530, 140, 150, 52, ["Ocean: CO_{2},", "plankton, shells"], { fill: LTEAL, stroke: TEAL, size: 12 });
  box(sb, 115, 274, 150, 52, ["Dead remains,", "decomposers"], { fill: LBROWN, stroke: BROWN, size: 12.5 });
  box(sb, 400, 274, 160, 52, ["Coal, oil, gas"], { fill: LGREY, stroke: GREY, size: 12.5 });
  sb.arrow(272, 60, 100, 136, { stroke: GREEN }); sb.text(160, 84, "photosynthesis", { size: 12, fill: GREEN, anchor: "end" });
  sb.arrow(280, 140, 320, 64, { stroke: RED }); sb.text(308, 112, "respiration", { size: 12, fill: RED, anchor: "start" });
  sb.arrow(150, 166, 211, 166, { stroke: INK }); sb.text(182, 156, "food", { size: 11.5 });
  sb.arrow(90, 192, 160, 270, { stroke: BROWN }); sb.arrow(265, 192, 220, 270, { stroke: BROWN });
  sb.arrow(265, 300, 396, 300, { stroke: GREY }); sb.text(330, 318, "millions of years", { size: 11.5, fill: GREY });
  sb.arrow(470, 274, 400, 64, { stroke: RED }); sb.text(430, 232, "burning", { size: 12, fill: RED, anchor: "end" });
  sb.arrow(455, 46, 590, 136, { stroke: TEAL }); sb.arrow(548, 136, 447, 64, { stroke: TEAL }); sb.text(566, 78, "exchange", { size: 12, fill: TEAL, anchor: "start" });
  return sb.build();
}

function keeling(): Scene {
  const sb = new SceneBuilder(560, 320);
  const X = (yr: number) => 90 + (yr - 1960) * 6.4, Y = (p: number) => 260 - (p - 300) * 1.7;
  sb.line(90, 260, 520, 260); sb.line(90, 260, 90, 36);
  [1960, 1975, 1990, 2005, 2020].forEach((yr) => { sb.line(X(yr), 260, X(yr), 265); sb.text(X(yr), 282, String(yr), { size: 11.5 }); });
  [300, 340, 380, 420].forEach((p) => { sb.line(85, Y(p), 90, Y(p)); sb.text(80, Y(p) + 4, String(p), { size: 11.5, anchor: "end" }); });
  const base: [number, number][] = [[1960, 315], [1970, 325], [1980, 338], [1990, 354], [2000, 369], [2010, 389], [2020, 414], [2025, 424]];
  const val = (yr: number) => { let i = 0; while (i < base.length - 2 && yr > base[i + 1][0]) i++; const [a, va] = base[i], [b, vb] = base[i + 1]; return va + ((vb - va) * (yr - a)) / (b - a); };
  let prev: Pt | null = null;
  for (let k = 0; k <= 260; k++) { const yr = 1960 + (65 * k) / 260; const p: Pt = [X(yr), Y(val(yr) + 3 * Math.sin((k / 260) * 65 * Math.PI * 2 * 0.5))]; if (prev) sb.line(prev[0], prev[1], p[0], p[1], { stroke: RED, sw: 1.8, decor: true }); prev = p; }
  sb.text(300, 306, "Year", { size: 12.5 });
  sb.text(14, 20, "CO_{2} in the air (ppm)", { size: 12.5, anchor: "start" });
  return sb.build();
}

function nitrogen(): Scene {
  const sb = new SceneBuilder(700, 350);
  box(sb, 255, 14, 190, 46, ["N_{2} in the air"], { fill: LBLUE, stroke: BLUE });
  box(sb, 20, 144, 150, 50, ["Ammonia"], { fill: LYELLOW, stroke: ORANGE });
  box(sb, 530, 144, 150, 50, ["Plants, animals"], { fill: LGREEN, stroke: GREEN, size: 12.5 });
  box(sb, 110, 284, 150, 50, ["Nitrite"], { fill: LPURPLE, stroke: PURPLE });
  box(sb, 440, 284, 150, 50, ["Nitrate"], { fill: LORANGE, stroke: BROWN });
  sb.arrow(280, 60, 110, 140, { stroke: GREEN }); sb.text(170, 82, "fixation", { size: 12, fill: GREEN, anchor: "end" });
  sb.arrow(60, 194, 150, 280, { stroke: PURPLE }); sb.text(84, 248, "nitrification", { size: 12, fill: PURPLE, anchor: "end" });
  sb.arrow(260, 309, 436, 309, { stroke: PURPLE }); sb.text(350, 300, "nitrification", { size: 12, fill: PURPLE });
  sb.arrow(545, 284, 610, 198, { stroke: GREEN }); sb.text(590, 252, "assimilation", { size: 12, fill: GREEN, anchor: "start" });
  sb.arrow(526, 169, 174, 169, { stroke: BROWN }); sb.text(296, 159, "ammonification (decomposers)", { size: 12, fill: BROWN });
  sb.arrow(480, 284, 368, 64, { stroke: RED }); sb.text(440, 112, "denitrification", { size: 12, fill: RED, anchor: "start" });
  return sb.build();
}

function oxygen(): Scene {
  const sb = new SceneBuilder(640, 270);
  box(sb, 225, 16, 190, 46, ["O_{2} in the air"], { fill: LBLUE, stroke: BLUE });
  box(sb, 20, 176, 170, 52, ["Animals and plants", "respiring"], { fill: LORANGE, stroke: ORANGE, size: 12.5 });
  box(sb, 235, 176, 170, 52, ["Burning of fuels"], { fill: LRED, stroke: RED, size: 12.5 });
  box(sb, 450, 176, 170, 52, ["Green plants in", "sunlight"], { fill: LGREEN, stroke: GREEN, size: 12.5 });
  sb.arrow(250, 62, 90, 172, { stroke: ORANGE }); sb.arrow(320, 62, 320, 172, { stroke: RED }); sb.arrow(540, 172, 390, 62, { stroke: GREEN });
  sb.text(160, 104, "O_{2} used", { size: 12, fill: ORANGE, anchor: "end" });
  sb.text(330, 122, "O_{2} used", { size: 12, fill: RED, anchor: "start" });
  sb.text(480, 104, "O_{2} given out", { size: 12, fill: GREEN, anchor: "start" });
  sb.text(320, 256, "Respiration and burning give out CO_{2}, which plants take in", { size: 12.5 });
  return sb.build();
}

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Earth as", "a system"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Spheres", ["Geo, hydro, cryo", "Atmosphere, biosphere"], LBLUE, BLUE],
    [380, 24, "Sun’s energy", ["EM waves, insolation", "Albedo, latitude"], LORANGE, ORANGE],
    [740, 24, "Atmosphere", ["Troposphere, stratosphere", "Ozone, greenhouse effect"], LPURPLE, PURPLE],
    [20, 370, "Movement", ["Local and planetary winds", "Ocean currents, gyres"], LTEAL, TEAL],
    [380, 370, "Cycles", ["Water, carbon", "Nitrogen, oxygen"], LGREEN, GREEN],
    [740, 370, "Human impact", ["Warming, acidification", "Eutrophication, smog"], LRED, RED],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const EARTH_DIAGRAMS: Record<string, () => Scene> = {
  earth_spheres: spheres, earth_spectrum: spectrum, earth_albedo: albedo, earth_latitude: latitude, earth_layers: layers,
  earth_breeze: breeze, earth_belts: belts, earth_water: water, earth_carbon: carbon, earth_keeling: keeling,
  earth_nitrogen: nitrogen, earth_oxygen: oxygen, earth_mindmap: mindMap,
};
