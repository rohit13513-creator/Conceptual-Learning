import { SceneBuilder } from "../components/sceneKit";
import type { Scene } from "../components/sceneKit";
import { INK, GREY } from "./harmKit";

// The mind map of Class VIII Science "Pressure, Winds, Storms, and Cyclones" (NCERT Chapter 6). The notes use 3D animations
// instead of still pictures; the mind map is the one flat picture of the chapter.

function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Pressure, Winds, Storms, and Cyclones: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Pressure", col: "#b45309", tint: "#fef3c7", leaves: ["Force per unit area", "Unit: pascal (Pa), N per m²", "Smaller area, more pressure"] },
    { n: "2", t: "Pressure in liquids", col: "#2563eb", tint: "#dbeafe", leaves: ["Depends on height of column", "Acts in all directions", "Water tanks and dams"] },
    { n: "3", t: "Pressure of air", col: "#0f766e", tint: "#ccfbf1", leaves: ["Atmosphere presses everywhere", "Rubber sucker sticks", "Inside pressure balances it"] },
    { n: "4", t: "Formation of wind", col: "#15803d", tint: "#dcfce7", leaves: ["High pressure to low pressure", "Sea breeze and land breeze", "Bigger difference, faster wind"] },
    { n: "5", t: "Fast air, low pressure", col: "#c2410c", tint: "#ffedd5", leaves: ["Balloons move together", "Roofs blown away in storms", "Holes in banners and hoardings"] },
    { n: "6", t: "Storms and lightning", col: "#7c3aed", tint: "#ede9fe", leaves: ["Warm moist air rises, clouds form", "Charges: ice at top, drops below", "Lightning flash, thunder sound"] },
    { n: "7", t: "Lightning safety", col: "#b91c1c", tint: "#fee2e2", leaves: ["Keep away from trees and poles", "Crouch low in an open area", "Lightning conductor on buildings"] },
    { n: "8", t: "Cyclones", col: "#a21caf", tint: "#fae8ff", leaves: ["Spinning storm over warm ocean", "Eye, eye wall and rain bands", "Storm surge; IMD warnings"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 8, "PRESSURE", { size: 17, fill: "#ffffff" }); sb.text(cx, cy + 16, "AND CYCLONES", { size: 19, fill: "#e2e8f0" });
  const slots = [110, 300, 490, 680];
  const pw = 232, ph = 44, lw = 272, lh = 32, gap = 9, off = 300;
  const curve4 = (p0: [number, number], p1: [number, number], p2: [number, number], p3: [number, number], col: string, w: number) => {
    const pts: [number, number][] = [];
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
    ["Pressure", "force per unit area; unit pascal (Pa)", "smaller area gives more pressure", "#0f766e"],
    ["Wind", "air moves from high to low pressure", "fast-moving air has low pressure", "#c2410c"],
    ["Cyclone", "spins over warm ocean, calm low-pressure eye", "weakens on land; follow IMD warnings", "#a21caf"],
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

export const PW_DIAGRAMS: Record<string, () => Scene> = { pw_mindmap: mindMap };
