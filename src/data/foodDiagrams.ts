import { SceneBuilder, type Scene } from "../components/sceneKit";
import { box, INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, TEAL, LTEAL, LYELLOW } from "./harmKit";

// Pictures for Class IX "Improvement in Food Resources".

function activities(): Scene {
  const sb = new SceneBuilder(760, 220);
  box(sb, 255, 16, 250, 50, ["Improving crop yields"], { fill: LYELLOW, size: 15, bold: [true] });
  const items: [number, string, string, string, string][] = [
    [20, "Variety improvement", "choosing seed", LGREEN, GREEN],
    [270, "Production management", "nutrients, water, pattern", LBLUE, BLUE],
    [520, "Protection management", "weeds, pests, storage", LORANGE, ORANGE],
  ];
  items.forEach(([x, t, s, fill, stroke]) => {
    box(sb, x, 130, 220, 70, [t, s], { fill, stroke, size: 13, bold: [true, false] });
    sb.line(380, 66, x + 110, 130, { stroke, sw: 2 });
  });
  return sb.build();
}

function cropping(): Scene {
  const sb = new SceneBuilder(720, 240);
  const field = (x: number, name: string) => { sb.rect(x, 30, 200, 150, { fill: "#fef3c7", stroke: ORANGE, sw: 2 }); sb.text(x + 100, 212, name, { size: 13.5 }); };
  const wheat = (x: number, y: number) => sb.circle(x, y, 6, { fill: GREEN });
  const gram = (x: number, y: number) => sb.circle(x, y, 6, { fill: PURPLE });
  field(20, "mixed cropping");
  [[45, 55], [90, 48], [140, 66], [190, 52], [65, 95], [118, 104], [172, 92], [48, 138], [100, 152], [150, 134], [198, 150]].forEach(([x, y], i) => (i % 2 ? gram : wheat)(x, y));
  field(260, "inter-cropping");
  for (let c = 0; c < 6; c++) for (let r = 0; r < 4; r++) (c % 2 ? gram : wheat)(284 + c * 30, 58 + r * 32);
  field(500, "crop rotation");
  for (let c = 0; c < 6; c++) for (let r = 0; r < 2; r++) wheat(524 + c * 30, 52 + r * 24);
  sb.arrow(600, 96, 600, 118, { stroke: INK, sw: 2.4 }); sb.text(624, 112, "next season", { size: 12, anchor: "start" });
  for (let c = 0; c < 6; c++) for (let r = 0; r < 2; r++) gram(524 + c * 30, 136 + r * 24);
  sb.text(360, 16, "green and purple dots are two different crops", { size: 13 });
  return sb.build();
}

function storage(): Scene {
  const sb = new SceneBuilder(680, 230);
  box(sb, 255, 90, 170, 56, ["Stored grain", "is damaged by"], { fill: LYELLOW, size: 14, bold: [true, false] });
  box(sb, 20, 30, 190, 72, ["Living factors", "insects, rodents, fungi,", "mites, bacteria"], { fill: LRED, stroke: RED, size: 12.5, bold: [true, false, false] });
  box(sb, 470, 30, 190, 72, ["Non living factors", "wrong moisture,", "wrong temperature"], { fill: LBLUE, stroke: BLUE, size: 12.5, bold: [true, false, false] });
  sb.arrow(212, 70, 252, 100, { stroke: RED, sw: 2.6 }); sb.arrow(468, 70, 428, 100, { stroke: BLUE, sw: 2.6 });
  box(sb, 160, 168, 360, 46, ["Prevention: clean, dry, airy, protected stores"], { fill: LGREEN, stroke: GREEN, size: 13, bold: [true] });
  sb.arrow(340, 148, 340, 166, { stroke: GREEN, sw: 2.6 });
  return sb.build();
}

function pond(): Scene {
  const sb = new SceneBuilder(660, 320);
  sb.rect(20, 50, 620, 240, { fill: "#e0f2fe" }); sb.line(20, 50, 640, 50, { stroke: BLUE, sw: 3 });
  sb.rect(20, 290, 620, 16, { fill: "#d6b98c" });
  for (const x of [560, 585, 610]) { sb.line(x, 290, x - 8, 210, { stroke: GREEN, sw: 4 }); sb.line(x, 290, x + 10, 232, { stroke: GREEN, sw: 4 }); }
  const fish = (x: number, y: number, fill: string, stroke: string, name: string) => {
    sb.circle(x, y, 17, { fill, stroke, sw: 2.4 });
    sb.poly([[x + 16, y], [x + 36, y - 14], [x + 36, y + 14]], { fill, stroke, sw: 2, close: true });
    sb.circle(x - 7, y - 4, 2.4, { fill: INK });
    sb.text(x + 46, y + 5, name, { size: 13, anchor: "start" });
  };
  fish(80, 88, LORANGE, ORANGE, "Catla: surface");
  fish(230, 168, LPURPLE, PURPLE, "Rohu: middle");
  fish(70, 254, LRED, RED, "Mrigal: bottom");
  fish(260, 254, LYELLOW, ORANGE, "Common carp: bottom");
  fish(400, 122, LGREEN, GREEN, "Grass carp: weeds");
  sb.text(330, 30, "each feeds in its own place, so they do not compete", { size: 13.5 });
  return sb.build();
}

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Food", "resources"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Better seed", ["Hybridisation", "Genetic modification"], LGREEN, GREEN],
    [380, 24, "Nutrients and water", ["Manure, fertiliser", "Irrigation"], LBLUE, BLUE],
    [740, 24, "Cropping", ["Mixed, inter-cropping", "Rotation"], LORANGE, ORANGE],
    [20, 370, "Protection", ["Weeds, pests, diseases", "Storage"], LRED, RED],
    [380, 370, "Livestock", ["Cattle and poultry", "Breeds and feed"], LPURPLE, PURPLE],
    [740, 370, "Water and hives", ["Fisheries", "Bee keeping"], LTEAL, TEAL],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const FOOD_DIAGRAMS: Record<string, () => Scene> = {
  food_activities: activities, food_cropping: cropping, food_storage: storage, food_pond: pond, food_mindmap: mindMap,
};
