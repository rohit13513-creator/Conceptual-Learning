import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY, PINK, LPINK } from "./harmKit";
import { WHITE, chip, dimH, dimV } from "./dmDiagrams";

// Pictures for Class VIII Maths "Proportional Reasoning-1", part 2: units, when the Rule of Three fails, the house plan,
// sharing in a ratio, mixtures, conversions, temperature, comparisons and the mind map.

// ───────────── same units ─────────────
function units(): Scene {
  const sb = new SceneBuilder(520, 270, "The car problem: use the same unit");
  sb.rect(10, 10, 500, 62, { rx: 12, fill: LRED, stroke: RED, sw: 2 });
  sb.text(260, 34, "150 : 90 :: 4 : ?", { size: 18, fill: RED });
  sb.text(260, 58, "150 is in minutes but 4 is in hours: wrong", { size: 12.5, fill: INK, bold: false });
  sb.rect(10, 84, 500, 62, { rx: 12, fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(260, 108, "150 : 90 :: 240 : x", { size: 18, fill: GREEN });
  sb.text(260, 132, "4 hours = 4 × 60 = 240 minutes: right", { size: 12.5, fill: INK, bold: false });
  chip(sb, 10, 160, 244, 38, "150 × x = 240 × 90", BLUE, LBLUE, 15); chip(sb, 266, 160, 244, 38, "x = ⟦240 × 90¦150⟧ = 144 km", PURPLE, LPURPLE, 15);
  sb.text(260, 226, "another way: 30 minutes cover 18 km", { size: 13, fill: INK });
  sb.text(260, 250, "240 minutes is 8 such parts, so 8 × 18 = 144 km", { size: 13, fill: INK });
  return sb.build();
}

// ───────────── when the Rule of Three works and when it does not ─────────────
function inverse(): Scene {
  const sb = new SceneBuilder(520, 290, "Both quantities up together, or one up and one down");
  const panel = (x0: number, title: string, col: string, tint: string, l1: string, l2: string, l3: string, l4: string, verdict: string) => {
    sb.rect(x0, 8, 246, 274, { rx: 14, fill: WHITE, stroke: col, sw: 2.2 }); sb.rect(x0, 8, 246, 34, { rx: 14, fill: col });
    sb.text(x0 + 123, 31, title, { size: 14, fill: WHITE });
    chip(sb, x0 + 16, 60, 214, 34, l1, col, tint, 13.5); chip(sb, x0 + 16, 108, 214, 34, l2, col, tint, 13.5);
    sb.text(x0 + 123, 172, l3, { size: 14, fill: INK }); sb.text(x0 + 123, 198, l4, { size: 13, fill: col });
    chip(sb, x0 + 16, 226, 214, 36, verdict, col, tint, 13.5);
  };
  panel(8, "Rule of Three works", GREEN, LGREEN, "6 glasses → 18 glasses", "10 spoons → 30 spoons", "both are multiplied by 3", "they go up together", "6 : 10 :: 18 : 30");
  panel(266, "Rule of Three fails", RED, LRED, "speed 50 → 75 km/h", "time 2 h → 1 h 20 min", "speed goes up, time goes down", "50 : 2 :: 75 : ? is wrong", "time = ⟦100¦75⟧ hours");
  return sb.build();
}

// ───────────── plan of the mason's house ─────────────
function house(): Scene {
  const sb = new SceneBuilder(520, 372, "Plan of the house: the walls add up to 108 feet");
  const k = 14, x0 = 56, y0 = 36;
  const wl = 9 * k, wr = 15 * k, hh = 12 * k;
  sb.rect(x0, y0, wl, hh, { fill: LBLUE, stroke: BLUE, sw: 3 });
  sb.rect(x0 + wl, y0, wr, hh, { fill: LGREEN, stroke: GREEN, sw: 3 });
  sb.rect(x0 + wl, y0 + hh, 6 * k, 9 * k, { fill: LORANGE, stroke: ORANGE, sw: 3 });
  sb.text(x0 + wl / 2, y0 + hh / 2 + 5, "room 1", { size: 14, fill: BLUE });
  sb.text(x0 + wl + wr / 2, y0 + hh / 2 + 5, "room 2", { size: 14, fill: GREEN });
  sb.text(x0 + wl + 3 * k, y0 + hh + 4.5 * k + 5, "room 3", { size: 13, fill: ORANGE });
  dimV(sb, x0 - 8, y0, y0 + hh, "12 ft", INK, 13);
  dimH(sb, x0, x0 + wl, y0 + hh + 20, "9 ft", BLUE, 13);
  dimH(sb, x0 + wl, x0 + wl + wr, y0 - 6, "15 ft", GREEN, 13);
  dimV(sb, x0 + wl + 6 * k + 52, y0 + hh, y0 + hh + 9 * k, "9 ft", ORANGE, 13);
  dimH(sb, x0 + wl, x0 + wl + 6 * k, y0 + hh + 9 * k + 24, "6 ft", ORANGE, 13);
  sb.text(452, 100, "12 + 12 + 12", { size: 12.5, fill: INK, bold: false }); sb.text(452, 120, "+ 15 + 9 + 15", { size: 12.5, fill: INK, bold: false });
  sb.text(452, 140, "+ 9 + 9 + 9 + 6", { size: 12.5, fill: INK, bold: false });
  chip(sb, 400, 152, 108, 30, "= 108 ft", PURPLE, LPURPLE, 15);
  sb.text(452, 214, "10 ft : 1450 bricks", { size: 12.5, fill: INK, bold: false });
  chip(sb, 380, 226, 134, 34, "10 : 1450 :: 108 : x", ORANGE, LORANGE, 12.5);
  chip(sb, 380, 270, 134, 34, "x = 15660 bricks", GREEN, LGREEN, 13.5);
  return sb.build();
}

// ───────────── the group method ─────────────
function groups(): Scene {
  const sb = new SceneBuilder(520, 300, "Group method: the number of groups is the sum of the terms");
  const row = (y: number, title: string, n1: number, n2: number, size: number, c1: string, t1: string, c2: string, t2: string, note: string) => {
    sb.text(260, y, title, { size: 14, fill: INK });
    const tot = n1 + n2, w = 56, gap = 8, x0 = (520 - (tot * w + (tot - 1) * gap)) / 2;
    for (let i = 0; i < tot; i++) {
      const first = i < n1;
      sb.rect(x0 + i * (w + gap), y + 12, w, 42, { rx: 10, fill: first ? t1 : t2, stroke: first ? c1 : c2, sw: 2.2 });
      sb.text(x0 + i * (w + gap) + w / 2, y + 40, String(size), { size: 17, fill: first ? c1 : c2 });
    }
    sb.text(260, y + 76, note, { size: 13, fill: INK, bold: false });
  };
  row(24, "12 shared in the ratio 3 : 1", 3, 1, 3, BLUE, LBLUE, ORANGE, LORANGE, "4 groups of 3: shares 3 × 3 = 9 and 1 × 3 = 3");
  row(150, "42 shared in the ratio 4 : 3", 4, 3, 6, BLUE, LBLUE, ORANGE, LORANGE, "7 groups of 6: shares 4 × 6 = 24 and 3 × 6 = 18");
  return sb.build();
}

// ───────────── general rule for dividing in a ratio ─────────────
function general(): Scene {
  const sb = new SceneBuilder(520, 270, "Dividing a quantity x in the ratio m : n");
  const steps: [string, string, string][] = [["Step 1", "Split x into", "m + n equal groups"], ["Step 2", "Size of each group", "⟦x¦m + n⟧"], ["Step 3", "First part m × group", "second part n × group"]];
  const cols = [BLUE, GREEN, ORANGE];
  steps.forEach(([a, b, c], i) => {
    const x = 12 + i * 170;
    sb.rect(x, 10, 160, 112, { rx: 14, fill: WHITE, stroke: cols[i], sw: 2.2 }); sb.rect(x, 10, 160, 30, { rx: 14, fill: cols[i] }); sb.text(x + 80, 31, a, { size: 14, fill: WHITE });
    sb.text(x + 80, 66, b, { size: 12.5, fill: INK }); sb.text(x + 80, 100, c, { size: i === 2 ? 12 : 15, fill: cols[i] });
  });
  const x0 = 40, w = 440, m = 3, n = 2, g = w / (m + n);
  sb.rect(x0, 150, g * m, 40, { rx: 8, fill: LBLUE, stroke: BLUE, sw: 2.2 }); sb.rect(x0 + g * m, 150, g * n, 40, { rx: 8, fill: LORANGE, stroke: ORANGE, sw: 2.2 });
  sb.text(x0 + (g * m) / 2, 176, "m = 3 groups", { size: 14, fill: BLUE }); sb.text(x0 + g * m + (g * n) / 2, 176, "n = 2 groups", { size: 14, fill: ORANGE });
  sb.text(260, 214, "example: x = 50 and ratio 3 : 2 gives 5 groups of 10", { size: 13, fill: INK });
  sb.text(260, 240, "parts 3 × 10 = 30 and 2 × 10 = 20, and 30 : 20 :: 3 : 2", { size: 13, fill: INK });
  return sb.build();
}

// ───────────── changing a mixture (Example 11) ─────────────
function mixture(): Scene {
  const sb = new SceneBuilder(520, 290, "Changing a mixture: 40 kg of sand and cement");
  const bar = (y: number, label: string, sand: number, cem: number, add: number, note: string) => {
    sb.text(14, y - 6, label, { size: 13, fill: INK, anchor: "start" });
    const s = 7;
    sb.rect(14, y, sand * s, 38, { rx: 6, fill: LORANGE, stroke: ORANGE, sw: 2.2 });
    sb.rect(14 + sand * s, y, cem * s, 38, { rx: 6, fill: LBLUE, stroke: BLUE, sw: 2.2 });
    if (add) sb.rect(14 + (sand + cem) * s, y, add * s, 38, { rx: 6, fill: LGREEN, stroke: GREEN, sw: 2.2, dash: "5 3" });
    sb.text(14 + (sand * s) / 2, y + 25, `sand ${sand}`, { size: 13, fill: ORANGE });
    sb.text(14 + sand * s + (cem * s) / 2, y + 25, `cement ${cem}`, { size: 12.5, fill: BLUE });
    if (add) sb.text(14 + (sand + cem) * s + (add * s) / 2, y + 25, `+${add}`, { size: 13, fill: GREEN });
    sb.text(14, y + 58, note, { size: 12.5, fill: GREY, bold: false, anchor: "start" });
  };
  bar(34, "At first: 3 : 1", 30, 10, 0, "40 kg = 4 groups of 10 kg");
  bar(130, "Wanted: 5 : 2 with the same sand", 30, 12, 0, "30 : ? :: 5 : 2, so cement = ⟦2¦5⟧ × 30 = 12 kg");
  chip(sb, 14, 214, 492, 34, "cement to add = 12 − 10 = 2 kg", GREEN, LGREEN, 15);
  sb.text(260, 270, "the part that is not changed (sand) is the key", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── unit conversions ─────────────
function conv(): Scene {
  const sb = new SceneBuilder(520, 270, "Useful conversions");
  const rows: [string, string, string][] = [
    ["Length", "1 metre = 3.281 feet", BLUE], ["Area", "1 square metre = 10.764 square feet", GREEN], ["Area", "1 acre = 43,560 square feet", ORANGE],
    ["Area", "1 hectare = 10,000 sq. m = 2.471 acres", PURPLE], ["Volume", "1 mL = 1 cc and 1 litre = 1,000 mL", TEAL], ["Mass", "1 tonne = 1,000 kg", RED],
  ];
  const tint: Record<string, string> = { [BLUE]: LBLUE, [GREEN]: LGREEN, [ORANGE]: LORANGE, [PURPLE]: LPURPLE, [TEAL]: LTEAL, [RED]: LRED };
  rows.forEach(([a, b, col], i) => {
    const y = 8 + i * 42;
    sb.rect(10, y, 96, 34, { rx: 10, fill: col }); sb.text(58, y + 22, a, { size: 14, fill: WHITE });
    sb.rect(112, y, 398, 34, { rx: 10, fill: tint[col], stroke: col, sw: 1.8 }); sb.text(311, y + 22, b, { size: 14, fill: INK });
  });
  return sb.build();
}

// ───────────── temperature is not proportional ─────────────
function temp(): Scene {
  const sb = new SceneBuilder(520, 300, "Celsius and Fahrenheit are not proportional");
  const x0 = 70, y0 = 250, w = 280, h = 200;
  const X = (c: number) => x0 + (c / 100) * w, Y = (f: number) => y0 - (f / 220) * h;
  sb.line(x0, y0, x0 + w + 10, y0, { stroke: INK, sw: 2 }); sb.line(x0, y0, x0, y0 - h - 10, { stroke: INK, sw: 2 });
  [0, 25, 50, 75, 100].forEach((c) => { sb.line(X(c), y0, X(c), y0 + 5, { stroke: INK, sw: 1.5 }); sb.text(X(c), y0 + 20, String(c), { size: 11.5, fill: GREY, bold: false }); });
  [0, 50, 100, 150, 200].forEach((f) => { sb.line(x0 - 5, Y(f), x0, Y(f), { stroke: INK, sw: 1.5 }); sb.text(x0 - 9, Y(f) + 4, String(f), { size: 11.5, fill: GREY, bold: false, anchor: "end" }); });
  sb.text(x0 + w / 2, y0 + 40, "Celsius (°C)", { size: 12.5, fill: INK });
  sb.text(32, y0 - h / 2 - 16, "°F", { size: 12.5, fill: INK });
  sb.line(X(0), Y(0), X(100), Y(212), { stroke: GREY, sw: 2, dash: "6 5" });
  sb.line(X(0), Y(32), X(100), Y(212), { stroke: RED, sw: 3.4 });
  ([[0, 32], [25, 77], [100, 212]] as [number, number][]).forEach(([c, f]) => { sb.circle(X(c), Y(f), 5.5, { fill: RED, stroke: WHITE, sw: 1.5 }); });
  sb.rect(368, 8, 146, 112, { rx: 12, fill: LRED, stroke: RED, sw: 2 });
  sb.text(441, 46, "F = ⟦9¦5⟧ C + 32", { size: 12.5, fill: RED }); sb.text(441, 88, "C = ⟦5¦9⟧ (F − 32)", { size: 12.5, fill: RED });
  sb.rect(368, 128, 146, 86, { rx: 12, fill: WHITE, stroke: RED, sw: 1.8 });
  sb.text(441, 150, "red line (points)", { size: 12, fill: RED }); sb.text(441, 172, "0 °C  =  32 °F", { size: 12, fill: INK, bold: false }); sb.text(441, 190, "25 °C  =  77 °F", { size: 12, fill: INK, bold: false }); sb.text(441, 208, "100 °C  =  212 °F", { size: 12, fill: INK, bold: false });
  sb.rect(368, 222, 146, 74, { rx: 12, fill: LGREY, stroke: GREY, sw: 1.6 });
  sb.text(441, 244, "dashed line:", { size: 12, fill: GREY }); sb.text(441, 263, "a proportional line", { size: 12, fill: GREY, bold: false }); sb.text(441, 281, "would start at 0", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── Delhi and Mumbai (Q33) ─────────────
function crowd(): Scene {
  const sb = new SceneBuilder(520, 230, "People in each square kilometre");
  const data: [string, string, number, string, string][] = [["Delhi", "30 million in 1,484 sq. km", 20216, BLUE, LBLUE], ["Mumbai", "20 million in 550 sq. km", 36364, RED, LRED]];
  data.forEach(([n, d, v, col, tint], i) => {
    const y = 40 + i * 78, W = (v / 36364) * 330;
    sb.text(14, y + 14, n, { size: 15, fill: col, anchor: "start" }); sb.text(14, y + 34, d, { size: 11.5, fill: GREY, bold: false, anchor: "start" });
    sb.rect(176, y, W, 38, { rx: 8, fill: tint, stroke: col, sw: 2.4 });
    sb.text(176 + W / 2, y + 25, `about ${v.toLocaleString("en-US")}`, { size: 14, fill: col });
  });
  sb.text(260, 20, "number of people ÷ area, in people per sq. km".replace("÷", "divided by"), { size: 12.5, fill: GREY, bold: false });
  chip(sb, 100, 186, 320, 32, "Mumbai is more crowded", RED, LRED, 14.5);
  return sb.build();
}

// ───────────── shampoo: price for every mL ─────────────
function shampoo(): Scene {
  const sb = new SceneBuilder(520, 290, "Shampoo: price for every mL");
  const data: [string, string, number, string][] = [["Sachet", "6 mL for ₹2", 2 / 6, "0.33"], ["Small", "180 mL for ₹154", 154 / 180, "0.86"], ["Medium", "340 mL for ₹276", 276 / 340, "0.81"], ["Large", "1000 mL for ₹540", 0.54, "0.54"]];
  sb.text(260, 20, "price in rupees for 1 mL", { size: 12.5, fill: GREY, bold: false });
  data.forEach(([n, d, v, lab], i) => {
    const y = 34 + i * 54, W = (v / 0.9) * 270;
    const col = [ORANGE, RED, PURPLE, GREEN][i], tint = [LORANGE, LRED, LPURPLE, LGREEN][i];
    sb.text(14, y + 16, n, { size: 14.5, fill: col, anchor: "start" }); sb.text(14, y + 34, d, { size: 11.5, fill: GREY, bold: false, anchor: "start" });
    sb.rect(160, y, W, 38, { rx: 8, fill: tint, stroke: col, sw: 2.4 });
    sb.text(160 + W + 8, y + 25, "₹ " + lab, { size: 14, fill: col, anchor: "start" });
  });
  sb.text(260, 266, "volume and price are not proportional: bigger bottles cost less for every mL", { size: 12.5, fill: INK });
  return sb.build();
}

// ───────────── important differences ─────────────
function differences(): Scene {
  const sb = new SceneBuilder(520, 330, "Important differences");
  const tab = (y: number, title: string, c1: string, c2: string, rows: [string, string][], col1: string, col2: string) => {
    sb.rect(10, y, 246, 28, { rx: 8, fill: col1 }); sb.text(133, y + 19, c1, { size: 13.5, fill: WHITE });
    sb.rect(264, y, 246, 28, { rx: 8, fill: col2 }); sb.text(387, y + 19, c2, { size: 13.5, fill: WHITE });
    rows.forEach(([a, b], i) => {
      const yy = y + 34 + i * 30;
      sb.rect(10, yy, 246, 26, { rx: 6, fill: LGREY, stroke: col1, sw: 1.2 }); sb.text(133, yy + 18, a, { size: 12, fill: INK });
      sb.rect(264, yy, 246, 26, { rx: 6, fill: LGREY, stroke: col2, sw: 1.2 }); sb.text(387, yy + 18, b, { size: 12, fill: INK });
    });
    sb.text(260, y - 8, title, { size: 13.5, fill: INK });
  };
  tab(24, "Ratio and proportion", "Ratio", "Proportion", [["compares two quantities", "compares two ratios"], ["written a : b", "written a : b :: c : d"], ["has 2 terms", "has 4 terms"]], BLUE, GREEN);
  tab(176, "Same factor and same difference", "Same factor (multiply)", "Same difference (subtract)", [["ratio stays proportional", "ratio changes"], ["image stays similar", "image looks distorted"], ["60 : 40 to 30 : 20", "60 : 40 to 40 : 20"]], GREEN, RED);
  return sb.build();
}

// ───────────── competition results ─────────────
function compete(): Scene {
  const sb = new SceneBuilder(520, 300, "Four quick results");
  const r: [string, string, string, string, string][] = [
    ["1", "Combining ratios", "a : b = p : q and b : c = r : s", "a : b : c = pr : qr : qs", BLUE], ["2", "Mean proportional", "a : b :: b : c", "b^{2} = a c", GREEN],
    ["3", "Third and fourth proportional", "d = ⟦b c¦a⟧ and c = ⟦b^{2}¦a⟧", "(d in a : b :: c : d; c in a : b :: b : c)", ORANGE], ["4", "Increase in a ratio", "x increased in the ratio p : q", "new value = x × ⟦q¦p⟧", PURPLE],
  ];
  r.forEach(([n, a, b, c, col], i) => {
    const y = 8 + i * 72;
    sb.rect(10, y, 500, 64, { rx: 12, fill: WHITE, stroke: col, sw: 2 });
    sb.circle(38, y + 32, 17, { fill: col }); sb.text(38, y + 38, n, { size: 16, fill: WHITE });
    sb.text(66, y + 20, a, { size: 13.5, fill: col, anchor: "start" });
    sb.text(66, y + 40, b, { size: 12.5, fill: INK, bold: false, anchor: "start" }); sb.text(66, y + 58, c, { size: 12, fill: GREY, bold: false, anchor: "start" });
  });
  return sb.build();
}

// ───────────── mind map ─────────────
export type Branch = { n: string; t: string; col: string; tint: string; leaves: string[] };
export function mindMapScene(caption: string, centre: [string, string, string], brs: Branch[], rules: [string, string, string, string][]): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, caption);
  const cx = W / 2, cy = 440;
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 22, centre[0], { size: 17, fill: "#ffffff" }); sb.text(cx, cy + 4, centre[1], { size: 15, fill: "#fbbf24" }); sb.text(cx, cy + 28, centre[2], { size: 17, fill: "#ffffff" });
  const slots = [110, 300, 490, 680];
  const pw = 232, ph = 44, lw = 272, lh = 32, gap = 9, off = 300;
  const curve4 = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, col: string, w: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 28; i++) { const t = i / 28, m = 1 - t; pts.push([m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]); }
    sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "), pts, { stroke: col, sw: w });
  };
  brs.forEach((b, i) => {
    const rt = i < 4;
    const my = rt ? slots[i] : slots[7 - i];
    const mx = rt ? cx + off : cx - off;
    const an = Math.atan2(my - cy, mx - cx);
    const sx = cx + Math.cos(an) * 104, sy = cy + Math.sin(an) * 104;
    const ex = rt ? mx - pw / 2 : mx + pw / 2, ey = my;
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], b.col, 9);
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], "#ffffff", 2);
    sb.rect(mx - pw / 2, my - ph / 2, pw, ph, { rx: 22, fill: b.col, stroke: "#ffffff", sw: 3 });
    sb.circle(mx - pw / 2 + 24, my, 15, { fill: "#ffffff" }); sb.text(mx - pw / 2 + 24, my + 5.5, b.n, { size: 16, fill: b.col });
    sb.text(mx - pw / 2 + 46, my + 5, b.t, { size: b.t.length > 20 ? 12 : 14, fill: "#ffffff", anchor: "start" });
    const total = b.leaves.length * lh + (b.leaves.length - 1) * gap;
    const lx = rt ? mx + pw / 2 + 26 : mx - pw / 2 - 26 - lw;
    const ly0 = my - total / 2;
    b.leaves.forEach((t, k) => {
      const y = ly0 + k * (lh + gap);
      const sxm = rt ? mx + pw / 2 : mx - pw / 2;
      sb.line(sxm, my, rt ? lx : lx + lw, y + lh / 2, { stroke: b.col, sw: 1.8 });
      sb.rect(lx, y, lw, lh, { rx: 16, fill: b.tint, stroke: b.col, sw: 1.8 });
      sb.text(lx + lw / 2, y + lh / 2 + 4.5, t, { size: 12.5, fill: INK });
    });
  });
  sb.text(cx, 800, "THREE THINGS TO REMEMBER", { size: 14, fill: GREY });
  rules.forEach(([a, b2, c2, col], i) => {
    const x = 90 + i * 430;
    sb.rect(x, 820, 400, 100, { rx: 16, fill: "#ffffff", stroke: col, sw: 2.6 });
    sb.rect(x, 820, 400, 34, { rx: 16, fill: col });
    sb.text(x + 200, 843, a, { size: 14.5, fill: "#ffffff" });
    sb.text(x + 200, 878, b2, { size: 13, fill: INK }); sb.text(x + 200, 900, c2, { size: 12, fill: INK, bold: false });
  });
  return sb.build();
}

function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Similar by a factor", col: "#b91c1c", tint: "#fee2e2", leaves: ["Same factor keeps the shape", "Same difference distorts it", "Both terms × the same number"] },
    { n: "2", t: "Ratio", col: "#b45309", tint: "#fef3c7", leaves: ["a : b compares by division", "Order of terms matters", "Simplest form: divide by HCF"] },
    { n: "3", t: "Proportion", col: "#2563eb", tint: "#dbeafe", leaves: ["Same simplest forms", "a : b :: c : d", "Extremes a, d; means b, c"] },
    { n: "4", t: "Rule of Three", col: "#0f766e", tint: "#ccfbf1", leaves: ["Pramāṇa, phala, ichchhā", "ad = bc, so d = bc divided by a", "Use the same units"] },
    { n: "5", t: "When it does not apply", col: "#15803d", tint: "#dcfce7", leaves: ["One goes up, the other down", "Speed and time", "Workers and days"] },
    { n: "6", t: "Dividing in a ratio", col: "#7c3aed", tint: "#ede9fe", leaves: ["Groups = m + n", "Group size = x ÷ (m + n)".replace("÷", "divided by"), "Parts: m × group, n × group"] },
    { n: "7", t: "Mixtures", col: "#c2410c", tint: "#ffedd5", leaves: ["Strength = share of main part", "Keep the unchanged part", "Find the new part, then add"] },
    { n: "8", t: "Units and prices", col: "#a21caf", tint: "#fae8ff", leaves: ["Convert to one unit first", "°C and °F are not proportional", "Compare the price of 1 unit"] },
  ];
  return mindMapScene("Proportional Reasoning-1: the whole chapter", ["RATIO AND", "PROPORTION", "REASONING"], brs, [
    ["Multiply, do not add", "the same factor for every term", "keeps the ratio and the shape", "#2563eb"],
    ["Cross multiply", "a : b :: c : d gives a d = b c", "use it to find the missing term", "#7c3aed"],
    ["Check the quantities", "same units; both up together", "otherwise the Rule of Three fails", "#c2410c"],
  ]);
}

export const PA_DIAGRAMS_2: Record<string, () => Scene> = {
  pa_units: units, pa_inverse: inverse, pa_house: house, pa_groups: groups, pa_general: general, pa_mixture: mixture, pa_conv: conv, pa_temp: temp,
  pa_crowd: crowd, pa_shampoo: shampoo, pa_differences: differences, pa_compete: compete, pa_mindmap: mindMap,
};
void [LYELLOW, PINK, LPINK, TEAL];
