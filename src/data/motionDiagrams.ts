import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { box, INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, TEAL, LTEAL, LYELLOW, LGREY } from "./harmKit";

// Pictures for Class IX "Describing Motion Around Us". Graphs are plotted from their own numbers.

interface Axes { X: (t: number) => number; Y: (v: number) => number }
/** axes with ticks and names; the names sit outside the plotting area */
export function axes(sb: SceneBuilder, ox: number, oy: number, w: number, h: number, tMax: number, vMax: number, tStep: number, vStep: number, tName: string, vName: string): Axes {
  const X = (t: number) => ox + (t / tMax) * w, Y = (v: number) => oy - (v / vMax) * h;
  sb.line(ox, oy, ox + w + 8, oy); sb.line(ox, oy, ox, oy - h - 8);
  for (let t = 0; t <= tMax + 1e-9; t += tStep) { sb.line(X(t), oy, X(t), oy + 4); sb.text(X(t), oy + 18, String(t), { size: 11 }); }
  for (let v = vStep; v <= vMax + 1e-9; v += vStep) { sb.line(ox - 4, Y(v), ox, Y(v)); sb.text(ox - 8, Y(v) + 4, String(v), { size: 11, anchor: "end" }); }
  sb.text(ox + w / 2, oy + 36, tName, { size: 12 });
  sb.text(ox - 40, oy - h - 20, vName, { size: 12, anchor: "start" });
  return { X, Y };
}
export function path(sb: SceneBuilder, A: Axes, pts: [number, number][], col: string, dots = true) {
  const p: Pt[] = pts.map(([t, v]) => [A.X(t), A.Y(v)]);
  for (let i = 0; i + 1 < p.length; i++) sb.line(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], { stroke: col, sw: 2.4, decor: true });
  if (dots) p.forEach((q) => sb.circle(q[0], q[1], 3.4, { fill: col }));
}

function track(): Scene {
  const sb = new SceneBuilder(690, 190);
  const X = (m: number) => 60 + m * 5;
  sb.line(X(0), 100, X(108), 100, { stroke: GREY, sw: 2 });
  [0, 20, 40, 60, 80, 100].forEach((m) => { sb.line(X(m), 95, X(m), 105); sb.text(X(m), 122, `${m} m`, { size: 11 }); });
  [[0, "O (start)"], [40, "B (16 s)"], [100, "A (10 s)"]].forEach(([m, n]) => { sb.circle(X(m as number), 100, 5, { fill: RED }); sb.text(X(m as number), 144, n as string, { size: 12 }); });
  sb.arrow(X(0), 56, X(100), 56, { stroke: BLUE, sw: 2.4 }); sb.text(X(50), 46, "O to A: 100 m", { size: 12, fill: BLUE });
  sb.arrow(X(100), 76, X(40), 76, { stroke: ORANGE, sw: 2.4 }); sb.text(X(102), 80, "A to B: 60 m", { size: 12, fill: ORANGE, anchor: "start" });
  sb.text(320, 176, "distance travelled = 160 m, displacement = 40 m", { size: 13 });
  return sb.build();
}

function accel(): Scene {
  const sb = new SceneBuilder(600, 190);
  const car = (x: number, y: number) => { sb.rect(x, y, 90, 26, { rx: 6, fill: LBLUE, stroke: BLUE, sw: 1.6 }); sb.rect(x + 20, y - 16, 44, 16, { rx: 4, fill: LBLUE, stroke: BLUE, sw: 1.6 }); sb.circle(x + 20, y + 30, 8, { fill: INK }); sb.circle(x + 70, y + 30, 8, { fill: INK }); };
  const row = (y: number, name: string, forward: boolean) => {
    car(40, y);
    sb.arrow(146, y + 6, 286, y + 6, { stroke: GREEN, sw: 2.6 }); sb.text(216, y - 4, "velocity", { size: 12, fill: GREEN });
    if (forward) sb.arrow(146, y + 30, 236, y + 30, { stroke: RED, sw: 2.6 });
    else sb.arrow(236, y + 30, 146, y + 30, { stroke: RED, sw: 2.6 });
    sb.text(190, y + 48, "acceleration", { size: 12, fill: RED });
    sb.text(330, y + 18, name, { size: 13, anchor: "start" });
  };
  row(36, "speeding up: same direction", true);
  row(126, "slowing down: opposite direction", false);
  return sb.build();
}

function pt(): Scene {
  const sb = new SceneBuilder(660, 290);
  const A = axes(sb, 60, 220, 220, 160, 6, 120, 1, 20, "time (s)", "position (m)");
  path(sb, A, [0, 1, 2, 3, 4, 5, 6].map((t) => [t, 20 * t] as [number, number]), BLUE);
  const B = axes(sb, 390, 220, 220, 160, 12, 36, 2, 6, "time (s)", "position (m)");
  path(sb, B, [0, 2, 4, 6, 8, 10, 12].map((t) => [t, (t * t) / 4] as [number, number]), RED);
  sb.text(170, 280, "straight line: constant velocity", { size: 12.5, fill: BLUE });
  sb.text(500, 280, "curve: velocity is increasing", { size: 12.5, fill: RED });
  return sb.build();
}

function vt(): Scene {
  const sb = new SceneBuilder(720, 260);
  const one = (ox: number, pts: [number, number][], col: string, name: string) => {
    const A = axes(sb, ox, 190, 150, 120, 4, 20, 1, 5, "time (s)", "velocity (m s^{−1})");
    path(sb, A, pts, col);
    sb.text(ox + 75, 250, name, { size: 12, fill: col });
  };
  one(56, [[0, 10], [1, 10], [2, 10], [3, 10], [4, 10]], BLUE, "constant velocity");
  one(296, [[0, 4], [1, 8], [2, 12], [3, 16], [4, 20]], GREEN, "constant acceleration");
  one(536, [[0, 20], [1, 15], [2, 10], [3, 5], [4, 0]], RED, "constant deceleration");
  return sb.build();
}

function derive(): Scene {
  const sb = new SceneBuilder(630, 300);
  const ox = 110, oy = 240, T = 440, U = 190, V = 70;
  sb.rect(ox, U, T - ox, oy - U, { fill: "#dbeafe" });
  sb.poly([[ox, U], [T, V], [T, U]], { fill: "#dcfce7", stroke: undefined, close: true, decor: true });
  sb.line(ox, oy, 480, oy); sb.line(ox, oy, ox, 30);
  sb.line(ox, U, T, V, { stroke: RED, sw: 2.6 });
  sb.line(ox, U, T, U, { stroke: GREY, dash: "5 4" }); sb.line(T, oy, T, V, { stroke: GREY, dash: "5 4" });
  sb.circle(ox, U, 4, { fill: INK }); sb.circle(T, V, 4, { fill: INK });
  sb.text(ox - 10, U + 4, "u", { size: 14, anchor: "end" }); sb.text(ox - 10, V + 4, "v", { size: 14, anchor: "end" }); sb.line(ox - 4, V, ox, V);
  sb.text(T, oy + 18, "t", { size: 14 }); sb.text(ox - 8, oy + 18, "0", { size: 12 });
  sb.text(280, 278, "time", { size: 12.5 }); sb.text(70, 22, "velocity", { size: 12.5, anchor: "start" });
  sb.text(T + 14, (U + oy) / 2 + 4, "rectangle: u × t", { size: 12, fill: BLUE, anchor: "start" });
  sb.text(T + 14, (U + V) / 2 + 4, "triangle: ½ × at × t", { size: 12, fill: GREEN, anchor: "start" });
  return sb.build();
}

function circle(): Scene {
  const sb = new SceneBuilder(660, 230);
  const poly = (cx: number, n: number, name: string) => {
    const pts: Pt[] = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + Math.PI / n; return [cx + 66 * Math.cos(a), 100 + 66 * Math.sin(a)]; });
    sb.poly(pts, { stroke: BLUE, sw: 2.4, close: true });
    sb.text(cx, 200, name, { size: 12.5 });
  };
  poly(90, 4, "4 turns"); poly(260, 6, "6 turns");
  sb.circle(470, 100, 66, { stroke: BLUE, sw: 2.4 });
  sb.text(470, 200, "circle: turning all the time", { size: 12.5 });
  sb.circle(470, 34, 6, { fill: ORANGE }); sb.arrow(478, 34, 560, 34, { stroke: RED, sw: 2.4 });
  sb.circle(536, 100, 6, { fill: ORANGE }); sb.arrow(536, 108, 536, 172, { stroke: RED, sw: 2.4 });
  sb.text(566, 30, "velocity", { size: 12, fill: RED, anchor: "start" });
  sb.text(546, 146, "along the tangent", { size: 12, fill: RED, anchor: "start" });
  return sb.build();
}

function cyclist(): Scene {
  const sb = new SceneBuilder(600, 300);
  const A = axes(sb, 70, 240, 480, 180, 120, 4, 20, 1, "time (s)", "velocity (m s^{−1})");
  path(sb, A, [[0, 0], [20, 3], [100, 3], [120, 2]], BLUE);
  return sb.build();
}

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Describing", "motion"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Position", ["Reference point, sign", "Rest and motion"], LBLUE, BLUE],
    [380, 24, "Distance and speed", ["Distance, displacement", "Average speed, velocity"], LTEAL, TEAL],
    [740, 24, "Acceleration", ["Change in velocity", "Positive and negative"], LORANGE, ORANGE],
    [20, 370, "Graphs", ["Position-time: slope", "Velocity-time: slope, area"], LPURPLE, PURPLE],
    [380, 370, "Equations", ["v = u + at", "s = ut + ½at^{2} and more"], LGREEN, GREEN],
    [740, 370, "Circular motion", ["Tangent, direction changes", "Accelerated at constant speed"], LRED, RED],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const MOTION_DIAGRAMS: Record<string, () => Scene> = {
  motion_track: track, motion_accel: accel, motion_pt: pt, motion_vt: vt, motion_derive: derive, motion_circle: circle, motion_cyclist: cyclist, motion_mindmap: mindMap,
};
