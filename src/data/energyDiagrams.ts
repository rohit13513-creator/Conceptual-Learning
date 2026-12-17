import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { axes, path } from "./motionDiagrams";
import { box, INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, TEAL, LTEAL, LYELLOW } from "./harmKit";

// Pictures for Class IX "Work, Energy and Simple Machines". Graphs are plotted from their own numbers.

const block = (sb: SceneBuilder, x: number, y: number, w: number, h: number, name = "") => {
  sb.rect(x, y, w, h, { rx: 5, fill: LYELLOW, stroke: ORANGE, sw: 2 });
  if (name) sb.text(x + w / 2, y + h / 2 + 5, name, { size: 13 });
};

function area(): Scene {
  const sb = new SceneBuilder(520, 270);
  const A = axes(sb, 70, 210, 380, 140, 5, 40, 1, 10, "displacement (m)", "force (N)");
  sb.rect(A.X(0), A.Y(30), A.X(4) - A.X(0), A.Y(0) - A.Y(30), { fill: LBLUE });
  path(sb, A, [[0, 30], [4, 30]], BLUE);
  sb.line(A.X(4), A.Y(30), A.X(4), A.Y(0), { dash: "5 4", stroke: GREY });
  sb.text(A.X(2), A.Y(14), "work = 30 × 4 = 120 J", { size: 13 });
  return sb.build();
}

function signs(): Scene {
  const sb = new SceneBuilder(720, 200);
  const one = (x: number, title: string, note: string, force: [number, number, number, number], move: [number, number, number, number], col: string) => {
    block(sb, x + 70, 70, 60, 44);
    sb.arrow(x + force[0], force[1], x + force[2], force[3], { stroke: BLUE, sw: 3 });
    sb.arrow(x + move[0], move[1], x + move[2], move[3], { stroke: RED, sw: 3 });
    sb.text(x + 100, 160, title, { size: 14, fill: col, bold: true });
    sb.text(x + 100, 180, note, { size: 12 });
  };
  one(20, "positive work", "both the same way", [132, 92, 196, 92], [70, 134, 160, 134], GREEN);
  one(260, "negative work", "they are opposite", [132, 92, 196, 92], [160, 134, 70, 134], RED);
  one(500, "zero work", "at right angles", [100, 68, 100, 18], [70, 134, 160, 134], PURPLE);
  sb.text(360, 14, "blue: force      red: displacement", { size: 13 });
  return sb.build();
}

function fall(): Scene {
  const sb = new SceneBuilder(560, 300);
  sb.line(70, 250, 250, 250, { stroke: GREY, sw: 3 });
  sb.line(140, 40, 140, 250, { dash: "6 5", stroke: GREY });
  [[40, "top", 1, 0], [145, "half way", 0.5, 0.5], [236, "near the ground", 0, 1]].forEach(([y, name, u, k]) => {
    const yy = y as number;
    sb.circle(140, yy, 12, { fill: ORANGE });
    sb.text(122, yy + 4, name as string, { size: 12, anchor: "end" });
    sb.rect(280, yy - 12, (u as number) * 110 + 1, 11, { fill: LBLUE, stroke: BLUE, sw: 1.2 });
    sb.rect(280, yy + 2, (k as number) * 110 + 1, 11, { fill: LRED, stroke: RED, sw: 1.2 });
    sb.text(404, yy + 5, u === 1 ? "all potential" : k === 1 ? "all kinetic" : "half and half", { size: 12, anchor: "start" });
  });
  sb.text(300, 284, "blue: potential energy      red: kinetic energy", { size: 13 });
  return sb.build();
}

function pendulum(): Scene {
  const sb = new SceneBuilder(560, 270);
  const cx = 280, cy = 30, r = 180;
  const at = (deg: number): Pt => [cx + r * Math.sin((deg * Math.PI) / 180), cy + r * Math.cos((deg * Math.PI) / 180)];
  sb.line(220, cy, 340, cy, { sw: 4 });
  [-40, 0, 40].forEach((d) => { const p = at(d); sb.line(cx, cy, p[0], p[1], { stroke: GREY }); sb.circle(p[0], p[1], 13, { fill: d === 0 ? RED : BLUE }); });
  const l = at(-40), m = at(0), q = at(40);
  sb.line(l[0], l[1], q[0], q[1], { dash: "6 5", stroke: TEAL });
  sb.text(l[0] - 20, l[1] + 4, "P: potential", { size: 13, anchor: "end" });
  sb.text(q[0] + 20, q[1] + 4, "R: potential", { size: 13, anchor: "start" });
  sb.text(m[0], m[1] + 36, "Q: kinetic", { size: 13 });
  return sb.build();
}

function pulley(): Scene {
  const sb = new SceneBuilder(520, 270);
  sb.line(120, 24, 320, 24, { sw: 5 }); sb.line(220, 24, 220, 60, { sw: 3 });
  sb.circle(220, 90, 34, { fill: LBLUE, stroke: BLUE, sw: 3 }); sb.circle(220, 90, 5, { fill: INK });
  sb.line(186, 90, 186, 170, { stroke: TEAL, sw: 2.4 }); sb.line(254, 90, 254, 190, { stroke: TEAL, sw: 2.4 });
  block(sb, 154, 170, 64, 50, "load");
  sb.arrow(254, 191, 254, 242, { stroke: RED, sw: 3.2 });
  sb.text(268, 222, "effort (pull down)", { size: 13, anchor: "start", fill: RED });
  sb.arrow(144, 190, 144, 130, { stroke: GREEN, sw: 3 }); sb.text(132, 164, "load rises", { size: 13, anchor: "end", fill: GREEN });
  sb.text(268, 94, "fixed pulley", { size: 13, anchor: "start" });
  return sb.build();
}

function ramp(): Scene {
  const sb = new SceneBuilder(560, 250);
  const a: Pt = [70, 200], b: Pt = [410, 200], c: Pt = [410, 70];
  sb.poly([a, b, c], { fill: LGREEN, stroke: GREEN, sw: 2.4, close: true });
  const ux = (c[0] - a[0]), uy = (c[1] - a[1]), len = Math.hypot(ux, uy);
  const on = (f: number, lift: number): Pt => [a[0] + ux * f + (uy / len) * lift, a[1] + uy * f - (ux / len) * lift];
  sb.poly([on(0.3, 0), on(0.5, 0), on(0.5, 36), on(0.3, 36)], { fill: LYELLOW, stroke: ORANGE, sw: 2, close: true });
  const p = on(0.52, 18), q = on(0.74, 18);
  sb.arrow(p[0], p[1], q[0], q[1], { stroke: RED, sw: 3 });
  sb.text(q[0] - 24, q[1] - 14, "effort F", { size: 13, fill: RED, anchor: "end" });
  sb.text(430, 140, "height h", { size: 13, anchor: "start" });
  sb.text(280, 176, "length L along the slope", { size: 13 });
  sb.text(240, 230, "mechanical advantage = L ÷ h", { size: 14 });
  return sb.build();
}

function levers(): Scene {
  const sb = new SceneBuilder(720, 210);
  const one = (x: number, name: string, f: number, l: number, e: number) => {
    sb.line(x, 100, x + 180, 100, { sw: 5 });
    sb.poly([[x + f, 104], [x + f - 14, 130], [x + f + 14, 130]], { fill: INK, close: true });
    sb.arrow(x + l, 56, x + l, 96, { stroke: PURPLE, sw: 3 }); sb.text(x + l, 46, "L", { size: 15, fill: PURPLE });
    if (e !== f) { const up = name !== "first class"; if (up) sb.arrow(x + e, 142, x + e, 104, { stroke: RED, sw: 3 }); else sb.arrow(x + e, 56, x + e, 96, { stroke: RED, sw: 3 }); sb.text(x + e, up ? 160 : 46, "E", { size: 15, fill: RED }); }
    sb.text(x + f, 148, "F", { size: 15 });
    sb.text(x + 90, 190, name, { size: 14 });
  };
  one(30, "first class", 90, 14, 166);
  one(270, "second class", 14, 90, 166);
  one(510, "third class", 14, 166, 90);
  return sb.build();
}

function push(): Scene {
  const sb = new SceneBuilder(520, 270);
  const A = axes(sb, 70, 210, 380, 140, 4, 60, 1, 10, "displacement (m)", "force (N)");
  path(sb, A, [[0, 0], [1, 50], [3, 50], [4, 0]], BLUE);
  sb.text(A.X(2), A.Y(22), "area = 150 J", { size: 14 });
  return sb.build();
}

function trackPE(): Scene {
  const sb = new SceneBuilder(560, 290);
  const A = axes(sb, 70, 220, 420, 160, 6, 50, 1, 10, "displacement (m)", "potential energy (J)");
  path(sb, A, [[0, 30], [1, 0], [2, 20], [3, 10], [4, 30], [5, 40]], BLUE);
  ([["O", 0, 30, 14], ["P", 2, 20, 0], ["Q", 4, 30, -14], ["R", 5, 40, 0]] as [string, number, number, number][]).forEach(([n, x, y, dx]) => sb.text(A.X(x) + dx, A.Y(y) - 10, n, { size: 14, fill: RED, bold: true }));
  return sb.build();
}

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Work and", "energy"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Work", ["W = F × s, unit joule", "Positive, negative, zero"], LBLUE, BLUE],
    [380, 24, "Kinetic energy", ["K = ½mv^{2}", "Work-energy theorem"], LTEAL, TEAL],
    [740, 24, "Potential energy", ["U = mgh", "K + U is conserved"], LORANGE, ORANGE],
    [20, 370, "Power", ["P = work ÷ time", "Unit watt, 1 hp = 746 W"], LPURPLE, PURPLE],
    [380, 370, "Pulley and ramp", ["Direction of force", "Less force, more distance"], LGREEN, GREEN],
    [740, 370, "Lever", ["Effort, load, fulcrum", "Three classes"], LRED, RED],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const ENERGY_DIAGRAMS: Record<string, () => Scene> = {
  energy_area: area, energy_signs: signs, energy_fall: fall, energy_pendulum: pendulum, energy_pulley: pulley, energy_ramp: ramp,
  energy_levers: levers, energy_push: push, energy_track: trackPE, energy_mindmap: mindMap,
};
