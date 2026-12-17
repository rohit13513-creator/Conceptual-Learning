import { SceneBuilder, type Scene } from "../components/sceneKit";
import { axes, path } from "./motionDiagrams";
import { box, INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, TEAL, LTEAL, LYELLOW } from "./harmKit";

// Pictures for Class IX "How Forces Affect Motion". Forces are drawn as arrows; graphs are plotted from their own numbers.

const block = (sb: SceneBuilder, x: number, y: number, w: number, h: number, name = "") => {
  sb.rect(x, y, w, h, { rx: 5, fill: LYELLOW, stroke: ORANGE, sw: 2 });
  if (name) sb.text(x + w / 2, y + h / 2 + 5, name, { size: 13 });
};

function net(): Scene {
  const sb = new SceneBuilder(660, 270);
  const row = (y: number, left: number, right: number, note: string) => {
    block(sb, 190, y, 70, 46);
    // positive values point right; an arrow pushing from the left ends on the block's left face
    if (left) { if (left > 0) sb.arrow(190 - Math.abs(left) * 10, y + 23, 188, y + 23, { stroke: BLUE, sw: 3 }); else sb.arrow(188, y + 23, 190 - Math.abs(left) * 10, y + 23, { stroke: RED, sw: 3 }); sb.text(190 - Math.abs(left) * 5, y + 14, `${Math.abs(left)} N`, { size: 12 }); }
    if (right) { if (right > 0) sb.arrow(262, y + 23, 262 + right * 10, y + 23, { stroke: BLUE, sw: 3 }); else sb.arrow(262 + Math.abs(right) * 10, y + 23, 262, y + 23, { stroke: RED, sw: 3 }); sb.text(262 + Math.abs(right) * 5, y + 14, `${Math.abs(right)} N`, { size: 12 }); }
    sb.text(400, y + 28, note, { size: 13.5, anchor: "start" });
  };
  row(24, 10, 6, "same way: 10 + 6 = 16 N to the right");
  row(112, 10, -6, "opposite: 10 − 6 = 4 N to the right");
  row(200, 6, -10, "opposite: 10 − 6 = 4 N to the left");
  return sb.build();
}

function boxForces(): Scene {
  const sb = new SceneBuilder(520, 260);
  sb.line(60, 180, 460, 180, { stroke: GREY, sw: 3 });
  for (let x = 70; x < 460; x += 22) sb.line(x, 181, x - 10, 193, { stroke: GREY });
  block(sb, 210, 100, 100, 80, "box");
  sb.arrow(260, 98, 260, 34, { stroke: GREEN, sw: 3 }); sb.text(274, 48, "normal force", { size: 13, anchor: "start", fill: GREEN });
  sb.arrow(260, 200, 260, 244, { stroke: PURPLE, sw: 3 }); sb.text(274, 236, "weight", { size: 13, anchor: "start", fill: PURPLE });
  sb.arrow(312, 140, 420, 140, { stroke: BLUE, sw: 3 }); sb.text(372, 128, "push", { size: 13, fill: BLUE });
  sb.arrow(208, 164, 120, 164, { stroke: RED, sw: 3 }); sb.text(152, 152, "friction", { size: 13, fill: RED });
  return sb.build();
}

function noNet(): Scene {
  const sb = new SceneBuilder(720, 280);
  const A = axes(sb, 60, 210, 220, 140, 4, 40, 1, 10, "time (s)", "position (m)");
  path(sb, A, [[0, 0], [1, 10], [2, 20], [3, 30], [4, 40]], BLUE);
  path(sb, A, [[0, 20], [4, 20]], RED, false);
  const B = axes(sb, 420, 210, 220, 140, 4, 20, 1, 5, "time (s)", "velocity (m s^{−1})");
  path(sb, B, [[0, 10], [4, 10]], BLUE, false);
  path(sb, B, [[0, 0], [4, 0]], RED, false);
  sb.text(360, 270, "blue: moving with constant velocity      red: at rest", { size: 13 });
  return sb.build();
}

function cart(): Scene {
  const sb = new SceneBuilder(660, 250);
  sb.line(40, 130, 480, 130, { stroke: INK, sw: 3 }); sb.line(60, 130, 60, 220, { stroke: INK, sw: 3 }); sb.line(450, 130, 450, 220, { stroke: INK, sw: 3 });
  block(sb, 110, 66, 110, 44, "cart");
  sb.circle(135, 118, 10, { fill: INK }); sb.circle(195, 118, 10, { fill: INK });
  sb.line(220, 92, 490, 92, { stroke: TEAL, sw: 2 });
  sb.circle(490, 108, 16, { fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.line(506, 108, 506, 170, { stroke: TEAL, sw: 2 });
  sb.poly([[488, 170], [524, 170], [518, 206], [494, 206]], { fill: LORANGE, stroke: ORANGE, close: true });
  sb.arrow(240, 74, 330, 74, { stroke: RED, sw: 2.6 }); sb.text(286, 62, "pull", { size: 13, fill: RED });
  sb.text(468, 62, "pulley", { size: 13 });
  sb.text(540, 192, "falling cup", { size: 13, anchor: "start" });
  return sb.build();
}

function car(): Scene {
  const sb = new SceneBuilder(620, 280);
  const A = axes(sb, 70, 220, 480, 160, 15, 10, 5, 2.5, "time (s)", "velocity (m s^{−1})");
  path(sb, A, [[0, 0], [5, 10], [10, 10], [15, 0]], BLUE);
  return sb.build();
}

function pairs(): Scene {
  const sb = new SceneBuilder(720, 250);
  // walking
  sb.line(30, 190, 210, 190, { stroke: GREY, sw: 3 });
  sb.circle(120, 52, 16, { fill: LORANGE, stroke: ORANGE, sw: 2 }); sb.line(120, 68, 120, 130, { sw: 4 });
  sb.line(120, 130, 96, 188, { sw: 4 }); sb.line(120, 130, 142, 188, { sw: 4 });
  sb.arrow(96, 202, 36, 202, { stroke: RED, sw: 2.6 }); sb.arrow(146, 174, 206, 174, { stroke: GREEN, sw: 2.6 });
  sb.text(120, 232, "walking", { size: 13 });
  // rocket
  sb.poly([[360, 24], [384, 66], [384, 132], [336, 132], [336, 66]], { fill: LBLUE, stroke: BLUE, sw: 2, close: true });
  sb.arrow(312, 130, 312, 56, { stroke: GREEN, sw: 2.6 }); sb.arrow(360, 138, 360, 206, { stroke: RED, sw: 2.6 });
  sb.text(360, 232, "rocket", { size: 13 });
  // canoe
  sb.line(480, 150, 700, 150, { stroke: BLUE, sw: 2 });
  sb.poly([[520, 132], [668, 132], [640, 162], [548, 162]], { fill: LORANGE, stroke: ORANGE, sw: 2, close: true });
  sb.line(590, 92, 556, 186, { sw: 4 });
  sb.arrow(548, 196, 488, 196, { stroke: RED, sw: 2.6 }); sb.arrow(640, 110, 700, 110, { stroke: GREEN, sw: 2.6 });
  sb.text(596, 232, "canoe", { size: 13 });
  sb.text(360, 14, "red: action      green: reaction", { size: 13 });
  return sb.build();
}

function system(): Scene {
  const sb = new SceneBuilder(620, 200);
  sb.line(40, 140, 580, 140, { stroke: GREY, sw: 3 });
  block(sb, 100, 80, 90, 58, "m_{2}");
  block(sb, 330, 80, 90, 58, "m_{1}");
  sb.line(190, 109, 330, 109, { stroke: TEAL, sw: 2.4 });
  sb.arrow(192, 96, 242, 96, { stroke: PURPLE, sw: 2.6 }); sb.arrow(328, 122, 278, 122, { stroke: PURPLE, sw: 2.6 });
  sb.text(216, 84, "T", { size: 14, fill: PURPLE }); sb.text(264, 127, "T", { size: 14, fill: PURPLE });
  sb.arrow(422, 109, 530, 109, { stroke: BLUE, sw: 3 }); sb.text(482, 96, "F", { size: 15, fill: BLUE });
  sb.text(310, 180, "tension T is internal; only F moves the whole system", { size: 13 });
  return sb.build();
}

function mass(): Scene {
  const sb = new SceneBuilder(720, 270);
  const A = axes(sb, 60, 210, 230, 140, 5, 10, 1, 2, "mass (kg)", "acceleration (m s^{−2})");
  path(sb, A, [[1, 10], [2, 5], [5, 2]], RED);
  const B = axes(sb, 430, 210, 230, 140, 5, 15, 1, 5, "mass (kg)", "force (N)");
  path(sb, B, [[1, 10], [2, 10], [5, 10]], BLUE);
  return sb.build();
}

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Forces and", "motion"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Force", ["Push or pull, unit newton", "Balanced and unbalanced"], LBLUE, BLUE],
    [380, 24, "Friction", ["Opposes motion", "Depends on surfaces"], LTEAL, TEAL],
    [740, 24, "First law", ["Rest or constant velocity", "Inertia"], LORANGE, ORANGE],
    [20, 370, "Second law", ["F = ma, weight = mg", "More time, less force"], LPURPLE, PURPLE],
    [380, 370, "Third law", ["Equal and opposite", "On two different objects"], LGREEN, GREEN],
    [740, 370, "Systems", ["Internal and external", "Tension in a string"], LRED, RED],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const FORCES_DIAGRAMS: Record<string, () => Scene> = {
  forces_net: net, forces_box: boxForces, forces_nonet: noNet, forces_cart: cart, forces_car: car, forces_pairs: pairs, forces_system: system, forces_mass: mass, forces_mindmap: mindMap,
};
