import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { box, INK, GREY, LGREY, GREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, TEAL, LTEAL, BROWN, YELLOW, LYELLOW } from "./harmKit";

// Pictures for Class IX Chemistry "Exploring Mixtures and their Separation" (NCERT Exploration, Chapter 5).
// Names sit beside the apparatus, joined by a short line, never over it.

const WATER = "#bae6fd", GLASS = "#475569";

/** a name with a short leader line that stops before the words */
function tag(sb: SceneBuilder, x: number, y: number, words: string, tx: number, ty: number, anchor: "start" | "end" = "start") {
  sb.line(x, y, anchor === "start" ? tx - 6 : tx + 6, ty - 4, { stroke: GREY, sw: 1.1 });
  sb.text(tx, ty, words, { anchor, size: 12 });
}
/** an open beaker with liquid up to `level` (measured from the bottom) */
function beaker(sb: SceneBuilder, x: number, y: number, w: number, h: number, level: number, liquid = WATER) {
  sb.rect(x + 2, y + h - level, w - 4, level - 2, { fill: liquid });
  sb.line(x, y, x, y + h, { stroke: GLASS, sw: 2 }); sb.line(x, y + h, x + w, y + h, { stroke: GLASS, sw: 2 }); sb.line(x + w, y + h, x + w, y, { stroke: GLASS, sw: 2 });
}
function flame(sb: SceneBuilder, x: number, y: number) {
  sb.blob(`M ${x - 9} ${y + 22} Q ${x - 14} ${y + 8} ${x} ${y - 4} Q ${x + 14} ${y + 8} ${x + 9} ${y + 22} Z`, [[x, y - 4], [x + 9, y + 22], [x - 9, y + 22]], { fill: ORANGE });
  sb.circle(x, y + 15, 5, { fill: YELLOW });
}

function sizes(): Scene {
  const sb = new SceneBuilder(560, 190);
  box(sb, 20, 30, 150, 62, ["Solution", "below 1 nm"], { fill: LBLUE });
  box(sb, 205, 30, 150, 62, ["Colloid", "1 nm to 1000 nm"], { fill: LYELLOW });
  box(sb, 390, 30, 150, 62, ["Suspension", "above 1000 nm"], { fill: LORANGE });
  [[95, 3], [280, 6], [465, 11]].forEach(([x, r]) => [-24, 0, 24].forEach((d) => sb.circle(x + d, 114, r, { fill: BROWN })));
  sb.arrow(30, 148, 530, 148, { stroke: INK });
  sb.text(280, 170, "particles get bigger", { size: 12.5, fill: GREY });
  return sb.build();
}

function curves(): Scene {
  const sb = new SceneBuilder(560, 360);
  const X = (t: number) => 70 + (t - 10) * 5.2, Y = (s: number) => 300 - s * 1.55;
  sb.line(70, 300, 448, 300); sb.line(70, 300, 70, 28);
  [10, 20, 30, 40, 50, 60, 70, 80].forEach((t) => { sb.line(X(t), 300, X(t), 305); sb.text(X(t), 320, String(t), { size: 11 }); });
  [0, 40, 80, 120, 160].forEach((s) => { sb.line(65, Y(s), 70, Y(s)); sb.text(58, Y(s) + 4, String(s), { size: 11, anchor: "end" }); });
  sb.text(260, 345, "Temperature (°C)", { size: 12 });
  sb.text(16, 14, "Solubility (g per 100 g of water)", { size: 12, anchor: "start" });
  const T = [10, 20, 30, 40, 60, 80];
  const plot = (v: number[], col: string) => {
    const pts: Pt[] = T.map((t, i) => [X(t), Y(v[i])]);
    for (let i = 0; i + 1 < pts.length; i++) sb.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], { stroke: col, sw: 2.2, decor: true });
    pts.forEach((p) => sb.circle(p[0], p[1], 3.4, { fill: col }));
  };
  plot([21, 32, 45, 62, 106, 167], RED); plot([36, 36, 36.3, 36.5, 37, 37], BLUE); plot([35, 35, 37.4, 40, 46, 54], GREEN); plot([24, 37, 41, 41, 55, 66], PURPLE);
  const key: [string, string][] = [["Potassium nitrate", RED], ["Ammonium chloride", PURPLE], ["Potassium chloride", GREEN], ["Sodium chloride", BLUE]];
  key.forEach(([n, c], i) => { sb.rect(98, 40 + i * 20, 12, 12, { fill: c }); sb.text(116, 50 + i * 20, n, { size: 11.5, anchor: "start" }); });
  return sb.build();
}

function crystal(): Scene {
  const sb = new SceneBuilder(620, 190);
  // 1 heat
  beaker(sb, 30, 40, 70, 68, 44); sb.line(72, 26, 62, 90, { stroke: GLASS, sw: 2 }); sb.line(22, 114, 108, 114, { stroke: GLASS, sw: 3 }); flame(sb, 65, 122);
  // 2 filter
  sb.poly([[185, 30], [255, 30], [224, 68], [216, 68]], { fill: LBLUE, stroke: GLASS, sw: 2 });
  sb.line(220, 68, 220, 92, { stroke: GLASS, sw: 3 }); beaker(sb, 190, 84, 60, 56, 26);
  // 3 cool
  beaker(sb, 338, 54, 74, 86, 52); sb.ellipse(375, 50, 44, 6, { fill: LGREY, stroke: GLASS, sw: 1.6 });
  [350, 364, 380, 396].forEach((x) => sb.poly([[x - 6, 137], [x, 126], [x + 6, 137]], { fill: BLUE }));
  // 4 dry
  sb.ellipse(540, 122, 46, 11, { fill: LGREY, stroke: GLASS, sw: 1.6 });
  [516, 532, 548, 564].forEach((x, i) => sb.poly([[x - 7, 122], [x, 106 - (i % 2) * 6], [x + 7, 122]], { fill: BLUE }));
  [130, 285, 455].forEach((x) => sb.arrow(x, 90, x + 30, 90, { stroke: GREY }));
  [["Heat to make a", "saturated solution"], ["Filter the", "hot solution"], ["Cool slowly,", "do not disturb"], ["Filter and dry", "the crystals"]].forEach((l, i) => {
    const x = [66, 220, 375, 540][i];
    sb.text(x, 164, `${i + 1}. ${l[0]}`, { size: 11.5 }); sb.text(x, 180, l[1], { size: 11.5 });
  });
  return sb.build();
}

function distil(): Scene {
  const sb = new SceneBuilder(620, 340);
  // flask with mixture over a burner
  sb.circle(190, 208, 46, { fill: LGREY, stroke: GLASS, sw: 2 });
  sb.blob("M 148 224 Q 190 262 232 224 Z", [[148, 224], [190, 254], [232, 224]], { fill: WATER });
  sb.rect(180, 112, 20, 52, { fill: LGREY, stroke: GLASS, sw: 2 });
  sb.line(134, 262, 246, 262, { stroke: INK, sw: 4 }); flame(sb, 190, 272);
  // thermometer
  sb.rect(187, 60, 6, 70, { fill: "#fecaca" }); sb.circle(190, 134, 5, { fill: RED });
  // condenser with water jacket, sloping down
  sb.poly([[200, 128], [236, 124], [410, 214], [398, 236], [224, 146], [200, 140]], { fill: LBLUE, stroke: GLASS, sw: 1.8 });
  sb.line(206, 134, 414, 242, { stroke: TEAL, sw: 4 });
  // receiver
  sb.poly([[428, 248], [452, 248], [478, 304], [402, 304]], { fill: LGREY, stroke: GLASS, sw: 2 });
  sb.poly([[417, 274], [463, 274], [478, 304], [402, 304]], { fill: WATER, close: true, decor: true });
  sb.line(414, 242, 440, 252, { stroke: TEAL, sw: 4 });
  // water pipes
  sb.arrow(384, 262, 384, 230, { stroke: BLUE }); sb.text(372, 282, "water in", { size: 12, fill: BLUE, anchor: "end" });
  sb.arrow(248, 130, 248, 96, { stroke: BLUE }); sb.text(248, 86, "water out", { size: 12, fill: BLUE });
  tag(sb, 187, 66, "Thermometer", 130, 52, "end");
  tag(sb, 146, 196, "Distillation flask", 118, 180, "end");
  tag(sb, 172, 236, "Acetone and water", 120, 232, "end");
  tag(sb, 140, 264, "Wire gauze", 112, 280, "end");
  tag(sb, 180, 292, "Burner", 120, 316, "end");
  tag(sb, 334, 186, "Water condenser", 392, 140);
  tag(sb, 468, 290, "Acetone (distillate)", 492, 268);
  return sb.build();
}

function chrom(): Scene {
  const sb = new SceneBuilder(600, 270);
  const jar = (x: number) => { beaker(sb, x, 40, 90, 180, 24); sb.rect(x + 30, 30, 30, 184, { fill: "#ffffff", stroke: GREY, sw: 1.4 }); sb.line(x + 30, 178, x + 60, 178, { stroke: GREY, sw: 1.4, dash: "4 3" }); };
  jar(170); sb.circle(215, 178, 5, { fill: INK });
  jar(380); sb.circle(425, 74, 6, { fill: ORANGE }); sb.circle(425, 108, 6, { fill: BLUE }); sb.circle(425, 142, 6, { fill: PURPLE });
  sb.arrow(290, 130, 350, 130, { stroke: GREY });
  tag(sb, 210, 178, "Ink spot", 146, 160, "end");
  tag(sb, 188, 178, "Pencil line", 146, 186, "end");
  tag(sb, 182, 210, "Water, below the spot", 158, 236, "end");
  tag(sb, 432, 108, "Dyes separate", 500, 108);
  sb.text(215, 258, "At the start", { size: 12.5 }); sb.text(425, 258, "After some time", { size: 12.5 });
  return sb.build();
}

function funnel(): Scene {
  const sb = new SceneBuilder(480, 330);
  sb.rect(226, 20, 28, 20, { fill: "#94a3b8" });
  const outline: Pt[] = [[228, 40], [252, 40], [300, 100], [292, 150], [248, 200], [232, 200], [188, 150], [180, 100]];
  sb.poly(outline, { fill: LGREY, stroke: GLASS, sw: 2 });
  sb.poly([[182, 104], [298, 104], [292, 150], [188, 150]], { fill: "#fde047", close: true, decor: true });
  sb.poly([[188, 150], [292, 150], [248, 200], [232, 200]], { fill: "#7dd3fc", close: true, decor: true });
  sb.rect(235, 200, 10, 30, { fill: LGREY, stroke: GLASS, sw: 1.4 });
  sb.rect(220, 230, 40, 10, { fill: RED });
  sb.rect(236, 240, 8, 26, { fill: LGREY, stroke: GLASS, sw: 1.4 });
  beaker(sb, 210, 272, 60, 46, 18);
  tag(sb, 254, 26, "Glass stopper", 330, 30);
  tag(sb, 280, 122, "Mustard oil (upper layer)", 320, 118);
  tag(sb, 262, 172, "Water (lower layer)", 320, 180);
  tag(sb, 262, 235, "Stopcock", 320, 240);
  tag(sb, 214, 296, "Water collected", 150, 296, "end");
  return sb.build();
}

function sublime(): Scene {
  const sb = new SceneBuilder(560, 310);
  sb.circle(250, 36, 12, { fill: "#f8fafc", stroke: GREY, sw: 1.4 });
  sb.rect(242, 46, 16, 46, { fill: LGREY, stroke: GLASS, sw: 1.8 });
  sb.poly([[242, 92], [258, 92], [320, 200], [180, 200]], { fill: LGREY, stroke: GLASS, sw: 2 });
  [[236, 122], [262, 116], [224, 146], [276, 148], [210, 172], [292, 170]].forEach(([x, y]) => sb.circle(x, y, 4, { fill: "#cbd5e1" }));
  sb.poly([[160, 200], [340, 200], [314, 232], [186, 232]], { fill: "#e2e8f0", stroke: GLASS, sw: 2 });
  [206, 226, 246, 266, 286].forEach((x, i) => { sb.circle(x, 220, 6, { fill: i % 2 ? "#ffffff" : BROWN, stroke: i % 2 ? GREY : undefined, sw: 1 }); });
  sb.line(140, 240, 360, 240, { stroke: INK, sw: 4 }); flame(sb, 250, 252);
  tag(sb, 262, 34, "Cotton plug", 320, 30);
  tag(sb, 280, 134, "Camphor deposits (deposition)", 310, 100);
  tag(sb, 296, 184, "Inverted glass funnel", 350, 170);
  tag(sb, 322, 222, "China dish: camphor + sand", 358, 222);
  tag(sb, 150, 240, "Wire gauze", 112, 222, "end");
  tag(sb, 242, 266, "Burner", 180, 276, "end");
  return sb.build();
}

function blood(): Scene {
  const sb = new SceneBuilder(560, 280);
  const tube = (x: number) => { sb.line(x, 40, x, 206, { stroke: GLASS, sw: 2 }); sb.line(x + 50, 40, x + 50, 206, { stroke: GLASS, sw: 2 }); sb.curve([x, 206], [x + 25, 244], [x + 50, 206], { stroke: GLASS, sw: 2 }); };
  sb.rect(92, 62, 46, 144, { fill: "#b91c1c" }); tube(90);
  sb.rect(282, 62, 46, 82, { fill: "#fde68a" }); sb.rect(282, 144, 46, 10, { fill: "#f1f5f9" }); sb.rect(282, 154, 46, 52, { fill: "#991b1b" }); tube(280);
  sb.arrow(170, 130, 250, 130, { stroke: GREY }); sb.text(210, 118, "spin fast", { size: 12, fill: GREY });
  tag(sb, 318, 96, "Plasma", 366, 90);
  tag(sb, 318, 149, "White cells and platelets", 366, 142);
  tag(sb, 318, 184, "Red blood cells", 366, 192);
  sb.text(115, 264, "Blood before", { size: 12.5 }); sb.text(305, 264, "After centrifugation", { size: 12.5 });
  return sb.build();
}

function tyndall(): Scene {
  const sb = new SceneBuilder(600, 230);
  const specks = (x: number, r: number, col: string) => [[14, 62], [40, 80], [70, 58], [92, 92], [28, 108], [62, 116], [86, 130], [20, 140], [50, 146], [74, 100]].forEach(([dx, dy]) => sb.circle(x + dx, 30 + dy, r, { fill: col }));
  [70, 250, 430].forEach((x) => beaker(sb, x, 50, 110, 130, 106, x === 430 ? "#f1f5f9" : "#e0f2fe"));
  specks(250, 3.6, BROWN); specks(430, 2.2, "#94a3b8");
  // the beam: seen only outside the first beaker, and right through the other two
  [[30, 70], [180, 250], [360, 430]].forEach(([a, b]) => sb.arrow(a, 112, b - 4, 112, { stroke: RED, sw: 2.4 }));
  sb.line(250, 112, 360, 112, { stroke: RED, sw: 6, decor: true }); sb.line(430, 112, 540, 112, { stroke: RED, sw: 6, decor: true });
  sb.text(125, 34, "beam not seen", { size: 12, fill: BLUE }); sb.text(305, 34, "beam seen", { size: 12, fill: RED }); sb.text(485, 34, "beam seen", { size: 12, fill: RED });
  sb.text(125, 204, "Salt solution", { size: 12.5 }); sb.text(305, 204, "Chalk in water", { size: 12.5 }); sb.text(485, 204, "Milk in water", { size: 12.5 });
  sb.text(125, 221, "(solution)", { size: 11.5, fill: GREY }); sb.text(305, 221, "(suspension)", { size: 11.5, fill: GREY }); sb.text(485, 221, "(colloid)", { size: 11.5, fill: GREY });
  return sb.build();
}

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Mixtures and", "their separation"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Kinds", ["Homogeneous, heterogeneous", "Solution, colloid, suspension"], LBLUE, BLUE],
    [380, 24, "Concentration", ["% m/m, % m/v, % v/v", "Solubility and curves"], LTEAL, TEAL],
    [740, 24, "Homogeneous", ["Crystallization, distillation", "Fractional, chromatography"], LPURPLE, PURPLE],
    [20, 370, "Heterogeneous", ["Separating funnel, sublimation", "Centrifugation, coagulation"], LORANGE, ORANGE],
    [380, 370, "Colloids", ["Dispersed phase and medium", "Emulsions, Tyndall effect"], LRED, RED],
    [740, 370, "Daily life", ["Blood, sewage, salt pans", "Alloys cannot be separated"], LGREY, GREY],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const MIX_DIAGRAMS: Record<string, () => Scene> = {
  mx_sizes: sizes, mx_curves: curves, mx_crystal: crystal, mx_distil: distil, mx_chrom: chrom,
  mx_funnel: funnel, mx_sublime: sublime, mx_blood: blood, mx_tyndall: tyndall, mx_mindmap: mindMap,
};
