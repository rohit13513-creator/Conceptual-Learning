import { SceneBuilder, type Scene } from "../components/sceneKit";
import { box, INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, TEAL, LTEAL, LYELLOW } from "./harmKit";

// Pictures for Class IX "Exploration: Entering the World of Secondary Science".

function flow(): Scene {
  const sb = new SceneBuilder(720, 220);
  const items: [number, string, string, string][] = [[20, "Observe", LBLUE, BLUE], [200, "Measure", LTEAL, TEAL], [380, "Model", LORANGE, ORANGE], [560, "Test", LGREEN, GREEN]];
  items.forEach(([x, name, fill, stroke], i) => {
    box(sb, x, 50, 130, 56, [name], { fill, stroke, size: 15, bold: [true] });
    if (i < 3) sb.arrow(x + 134, 78, x + 176, 78, { stroke: INK, sw: 2.4 });
  });
  sb.line(625, 106, 625, 160, { stroke: RED, sw: 2.4 }); sb.line(625, 160, 85, 160, { stroke: RED, sw: 2.4 }); sb.arrow(85, 160, 85, 110, { stroke: RED, sw: 2.4 });
  sb.text(355, 190, "revise or discard the idea when a test fails", { size: 13.5, fill: RED });
  return sb.build();
}

function model(): Scene {
  const sb = new SceneBuilder(600, 210);
  sb.rect(40, 80, 170, 50, { rx: 14, fill: LBLUE, stroke: BLUE, sw: 2.4 });
  sb.poly([[76, 80], [100, 52], [160, 52], [184, 80]], { fill: LBLUE, stroke: BLUE, sw: 2.4, close: true });
  sb.circle(84, 134, 17, { fill: "#cbd5e1", stroke: INK, sw: 3 }); sb.circle(168, 134, 17, { fill: "#cbd5e1", stroke: INK, sw: 3 });
  sb.arrow(250, 100, 340, 100, { stroke: INK, sw: 3 }); sb.text(295, 88, "simplify", { size: 13 });
  sb.circle(420, 100, 9, { fill: ORANGE }); sb.arrow(436, 100, 540, 100, { stroke: ORANGE, sw: 2.6 });
  sb.text(125, 186, "real car: full of details", { size: 13.5 });
  sb.text(470, 186, "model: a single point", { size: 13.5 });
  return sb.build();
}

function eclipse(): Scene {
  const sb = new SceneBuilder(640, 220);
  sb.circle(80, 100, 56, { fill: LYELLOW, stroke: ORANGE, sw: 3 }); sb.text(80, 188, "Sun", { size: 13 });
  sb.circle(330, 100, 22, { fill: "#cbd5e1", stroke: GREY, sw: 2.4 }); sb.text(330, 188, "Moon", { size: 13 });
  sb.circle(540, 100, 40, { fill: LBLUE, stroke: BLUE, sw: 3 }); sb.text(540, 188, "Earth", { size: 13 });
  sb.poly([[330, 78], [503, 96], [503, 104], [330, 122]], { fill: "#94a3b8", close: true });
  sb.line(86, 44, 328, 78, { stroke: ORANGE, sw: 1.6, dash: "6 5" }); sb.line(86, 156, 328, 122, { stroke: ORANGE, sw: 1.6, dash: "6 5" });
  sb.text(320, 214, "a solar eclipse is only the Moon’s shadow on the Earth", { size: 13 });
  return sb.build();
}

function mask(): Scene {
  const sb = new SceneBuilder(680, 300);
  box(sb, 265, 118, 150, 60, ["How a mask", "works"], { fill: LYELLOW, size: 14.5, bold: [true, true] });
  const nodes: [number, number, string, string, string, string][] = [
    [20, 20, "Physics", "particle motion, attraction", LBLUE, BLUE], [420, 20, "Chemistry", "polymer fibres", LORANGE, ORANGE],
    [20, 210, "Biology", "size of viruses", LGREEN, GREEN], [420, 210, "Mathematics", "modelling airflow", LPURPLE, PURPLE],
  ];
  nodes.forEach(([x, y, t, s, fill, stroke]) => {
    box(sb, x, y, 240, 66, [t, s], { fill, stroke, size: 13, bold: [true, false] });
    sb.line(x < 200 ? 265 : 415, y < 100 ? 128 : 168, x < 200 ? x + 180 : x + 60, y < 100 ? y + 66 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Exploring", "science"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "How we know", ["Observe, measure", "Test and revise"], LBLUE, BLUE],
    [380, 24, "Models", ["Keep what matters", "Assumptions"], LTEAL, TEAL],
    [740, 24, "Language", ["Terms and symbols", "SI units, equations"], LORANGE, ORANGE],
    [20, 370, "Explaining", ["Law, theory", "Principle"], LPURPLE, PURPLE],
    [380, 370, "Predicting", ["Evidence based", "Estimation"], LGREEN, GREEN],
    [740, 370, "Together", ["Branches of science", "A human activity"], LRED, RED],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const FOUNDATIONS_DIAGRAMS: Record<string, () => Scene> = {
  foundations_flow: flow, foundations_model: model, foundations_eclipse: eclipse, foundations_mask: mask, foundations_mindmap: mindMap,
};
