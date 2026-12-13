import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY, BROWN, LBROWN } from "./harmKit";
import { WHITE, chip } from "./dmDiagrams";

// Pictures for Class VIII Maths "Proportional Reasoning-1" (Ganita Prakash, Part II, Chapter 7), part 1: similar images, ratios,
// simplest form, missing terms, mixtures, rectangles, the Rule of Three. Ratios use "a : b"; fractions are written with the stacked mark.

// ───────────── the five tiger images, drawn to scale ─────────────
function images(): Scene {
  const sb = new SceneBuilder(520, 250, "Images A to E: width and height in mm");
  const k = 1.4, base = 120;
  const d: [string, number, number, string, string, string, string][] = [
    ["A", 60, 40, "similar", GREEN, LGREEN, "3 : 2"], ["B", 40, 20, "stretched", RED, LRED, "2 : 1"], ["C", 30, 20, "similar", GREEN, LGREEN, "3 : 2"],
    ["D", 90, 60, "similar", GREEN, LGREEN, "3 : 2"], ["E", 60, 60, "squashed", RED, LRED, "1 : 1"],
  ];
  let x = 18;
  d.forEach(([n, w, h, v, col, tint, r]) => {
    const W = w * k, H = h * k;
    sb.rect(x, base - H, W, H, { rx: 3, fill: tint, stroke: col, sw: 2.6 });
    sb.text(x + W / 2, base - H / 2 + 7, n, { size: 20, fill: col });
    sb.text(x + W / 2, base + 22, `${w} × ${h}`, { size: 12.5, fill: INK, bold: false });
    sb.text(x + W / 2, base + 42, r, { size: 14, fill: col });
    chip(sb, x + W / 2 - 36, base + 54, 72, 26, v, col, tint, 12);
    x += W + 22;
  });
  sb.text(260, 20, "width × height in mm, and the ratio in simplest form", { size: 12.5, fill: GREY, bold: false });
  sb.text(260, 232, "A, C and D share the ratio 3 : 2, so they look alike", { size: 13.5, fill: GREEN });
  return sb.build();
}

// ───────────── same factor and same difference ─────────────
function factor(): Scene {
  const sb = new SceneBuilder(520, 290, "Changing by the same factor and by the same difference");
  const panel = (x0: number, title: string, col: string, tint: string, w2: number, h2: number, aw: string, ah: string, verdict: string, sub: string) => {
    sb.rect(x0, 8, 246, 274, { rx: 14, fill: WHITE, stroke: col, sw: 2.2 });
    sb.rect(x0, 8, 246, 32, { rx: 14, fill: col }); sb.text(x0 + 123, 30, title, { size: 14, fill: WHITE });
    sb.rect(x0 + 18, 70, 72, 48, { rx: 3, fill: LBLUE, stroke: BLUE, sw: 2.2 }); sb.text(x0 + 54, 100, "A", { size: 18, fill: BLUE });
    sb.text(x0 + 54, 138, "60 × 40", { size: 12.5, fill: INK, bold: false });
    sb.arrow(x0 + 100, 94, x0 + 134, 94, { stroke: col, sw: 2.6 });
    sb.rect(x0 + 146, 118 - h2, w2, h2, { rx: 3, fill: tint, stroke: col, sw: 2.2 });
    sb.text(x0 + 146 + w2 / 2, 118 - h2 / 2 + 6, "new", { size: 13, fill: col });
    sb.text(x0 + 146 + w2 / 2, 138, `${Math.round(w2 / 1.2)} × ${Math.round(h2 / 1.2)}`, { size: 12.5, fill: INK, bold: false });
    sb.text(x0 + 123, 172, aw, { size: 13.5, fill: INK }); sb.text(x0 + 123, 198, ah, { size: 13.5, fill: INK });
    chip(sb, x0 + 18, 216, 210, 28, verdict, col, tint, 12.5);
    sb.text(x0 + 123, 266, sub, { size: 12, fill: GREY, bold: false });
  };
  panel(8, "Same factor (multiply)", GREEN, LGREEN, 36, 24, "width: 60 × ⟦1¦2⟧ = 30", "height: 40 × ⟦1¦2⟧ = 20", "factor ⟦1¦2⟧ for both: similar", "shape is kept");
  panel(266, "Same difference (subtract)", RED, LRED, 48, 24, "width 60 to 40: factor ⟦2¦3⟧", "height 40 to 20: factor ⟦1¦2⟧", "factors differ: distorted", "shape is lost");
  return sb.build();
}

// ───────────── what a ratio says ─────────────
function ratio(): Scene {
  const sb = new SceneBuilder(520, 270, "Terms and meaning of a ratio");
  sb.rect(150, 10, 220, 64, { rx: 16, fill: LBLUE, stroke: BLUE, sw: 2.4 });
  sb.text(260, 54, "a : b", { size: 32, fill: BLUE });
  sb.text(260, 96, "read: a is to b", { size: 13, fill: GREY, bold: false });
  chip(sb, 40, 108, 190, 30, "first term a", BLUE, LBLUE, 13); chip(sb, 290, 108, 190, 30, "second term b", ORANGE, LORANGE, 13);
  sb.text(260, 162, "for every a units of the first quantity, there are b units of the second", { size: 12.5, fill: INK, bold: false });
  const rows: [string, string, string, string, string][] = [
    ["A", "60 : 40", "for every 60 mm of width, 40 mm of height", "×⟦1¦2⟧ → 30 : 20 (C)", GREEN], ["D", "90 : 60", "for every 90 mm of width, 60 mm of height", "×⟦3¦2⟧ → 90 : 60 (from A)", PURPLE],
  ];
  void rows;
  sb.rect(14, 172, 492, 96, { rx: 12, fill: LGREY, stroke: GREY, sw: 1.4 });
  sb.text(110, 198, "60 : 40", { size: 15, fill: INK });
  sb.arrow(150, 192, 200, 192, { stroke: GREEN, sw: 2.4 }); sb.text(175, 212, "× ⟦1¦2⟧", { size: 11.5, fill: GREEN });
  sb.text(330, 198, "30 : 20", { size: 15, fill: GREEN });
  sb.text(420, 198, "image C", { size: 12.5, fill: GREY, bold: false });
  sb.text(110, 236, "60 : 40", { size: 15, fill: INK });
  sb.arrow(150, 230, 200, 230, { stroke: PURPLE, sw: 2.4 }); sb.text(175, 250, "× ⟦3¦2⟧", { size: 11.5, fill: PURPLE });
  sb.text(330, 236, "90 : 60", { size: 15, fill: PURPLE });
  sb.text(420, 236, "image D", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── simplest form in three steps ─────────────
function simplest(): Scene {
  const sb = new SceneBuilder(520, 250, "Simplest form of a ratio");
  const steps: [string, string, string, string][] = [
    ["Step 1", "Find the HCF", "HCF of 60 and 40 is 20", BLUE], ["Step 2", "Divide both terms", "60 by 20 and 40 by 20", GREEN], ["Step 3", "Write the ratio", "3 : 2", ORANGE],
  ];
  steps.forEach(([a, b, c, col], i) => {
    const x = 12 + i * 170;
    sb.rect(x, 10, 160, 104, { rx: 14, fill: WHITE, stroke: col, sw: 2.2 });
    sb.rect(x, 10, 160, 30, { rx: 14, fill: col }); sb.text(x + 80, 31, a, { size: 14, fill: WHITE });
    sb.text(x + 80, 66, b, { size: 13.5, fill: INK }); sb.text(x + 80, 92, c, { size: 12, fill: col, bold: false });
    if (i < 2) sb.arrow(x + 162, 62, x + 170, 62, { stroke: GREY, sw: 2 });
  });
  const rows: [string, string, string, string][] = [["A", "60 : 40", "3 : 2", GREEN], ["D", "90 : 60", "3 : 2", GREEN], ["B", "40 : 20", "2 : 1", RED], ["E", "60 : 60", "1 : 1", RED]];
  rows.forEach(([n, a, b, col], i) => {
    const x = 20 + i * 124;
    sb.rect(x, 134, 112, 74, { rx: 12, fill: col === GREEN ? LGREEN : LRED, stroke: col, sw: 2 });
    sb.text(x + 56, 156, "image " + n, { size: 12.5, fill: GREY, bold: false });
    sb.text(x + 56, 180, a, { size: 14, fill: INK }); sb.text(x + 56, 201, "→ " + b, { size: 15, fill: col });
  });
  sb.text(260, 232, "same simplest form, so A and D are in proportion; B and E are not", { size: 13, fill: INK });
  return sb.build();
}

// ───────────── finding a missing term ─────────────
function missing(): Scene {
  const sb = new SceneBuilder(520, 250, "Finding a missing term: 6 : 10 :: 18 : ?");
  const xs = [60, 150, 300, 390];
  const labs = ["6", "10", "18", "?"];
  xs.forEach((x, i) => { sb.rect(x - 34, 70, 68, 50, { rx: 12, fill: i === 3 ? LORANGE : LBLUE, stroke: i === 3 ? ORANGE : BLUE, sw: 2.4 }); sb.text(x, 104, labs[i], { size: 24, fill: i === 3 ? ORANGE : BLUE }); });
  sb.text(105, 98, ":", { size: 26, fill: INK }); sb.text(345, 98, ":", { size: 26, fill: INK }); sb.text(225, 100, "::", { size: 26, fill: INK });
  sb.text(260, 24, "glasses : spoons of sugar", { size: 13, fill: GREY, bold: false });
  sb.arrow(60, 60, 290, 60, { stroke: GREEN, sw: 2.6 }); sb.text(176, 50, "factor = 18 divided by 6 = 3", { size: 12.5, fill: GREEN });
  sb.arrow(150, 132, 380, 132, { stroke: GREEN, sw: 2.6 }); sb.text(266, 156, "10 × 3 = 30", { size: 13.5, fill: GREEN });
  chip(sb, 100, 184, 320, 32, "6 : 10 :: 18 : 30, so 30 spoons of sugar", ORANGE, LORANGE, 14);
  sb.text(260, 240, "both terms change by the same factor", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── adding the same number breaks proportion ─────────────
function adding(): Scene {
  const sb = new SceneBuilder(520, 290, "Adding the same number does not keep proportion");
  sb.rect(10, 8, 500, 56, { rx: 12, fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.text(260, 30, "Neelima at 3 years, her mother 30 years", { size: 13.5, fill: INK });
  sb.text(260, 52, "ratio 3 : 30 = 1 : 10", { size: 15, fill: BLUE });
  sb.rect(10, 76, 244, 204, { rx: 14, fill: WHITE, stroke: RED, sw: 2.2 }); sb.rect(10, 76, 244, 30, { rx: 14, fill: RED });
  sb.text(132, 97, "Add 9 years to both", { size: 13.5, fill: WHITE });
  sb.text(132, 138, "3 + 9 = 12", { size: 15, fill: INK }); sb.text(132, 164, "30 + 9 = 39", { size: 15, fill: INK });
  sb.text(132, 198, "12 : 39 = 4 : 13", { size: 16, fill: RED });
  chip(sb, 30, 224, 204, 28, "not 1 : 10, ratio changed", RED, LRED, 12.5);
  sb.rect(266, 76, 244, 204, { rx: 14, fill: WHITE, stroke: GREEN, sw: 2.2 }); sb.rect(266, 76, 244, 30, { rx: 14, fill: GREEN });
  sb.text(388, 97, "Multiply both by 4", { size: 13.5, fill: WHITE });
  sb.text(388, 138, "3 × 4 = 12", { size: 15, fill: INK }); sb.text(388, 164, "30 × 4 = 120", { size: 15, fill: INK });
  sb.text(388, 198, "12 : 120 = 1 : 10", { size: 16, fill: GREEN });
  chip(sb, 286, 224, 204, 28, "same ratio, in proportion", GREEN, LGREEN, 12.5);
  return sb.build();
}

// ───────────── filter coffee cups ─────────────
function coffee(): Scene {
  const sb = new SceneBuilder(520, 300, "Filter coffee: decoction and milk in a 50 mL cup");
  const cups: [string, number, number, string, string, string][] = [["Regular", 15, 35, "3 : 7", "3 out of 10", BLUE], ["Strong", 20, 30, "2 : 3", "2 out of 5", RED], ["Light", 10, 40, "1 : 4", "1 out of 5", GREEN]];
  cups.forEach(([n, d, m, r, sh, col], i) => {
    const x = 36 + i * 168, top = 50, H = 130, w = 74;
    const hd = (H * d) / 50, hm = H - hd;
    sb.rect(x, top, w, hm, { fill: "#fff7ed", stroke: GREY, sw: 2 });
    sb.rect(x, top + hm, w, hd, { fill: "#92400e", stroke: GREY, sw: 2 });
    sb.rect(x, top, w, H, { stroke: INK, sw: 2.6 });
    sb.text(x + w + 38, top + hm / 2 + 4, `milk ${m}`, { size: 12, fill: INK, bold: false });
    sb.text(x + w + 38, top + hm + hd / 2 + 4, `coffee ${d}`, { size: 12, fill: BROWN, bold: false });
    sb.text(x + w / 2, 30, n, { size: 15, fill: col });
    sb.text(x + w / 2, 202, r, { size: 16, fill: col });
    sb.text(x + w / 2, 224, sh, { size: 12.5, fill: INK, bold: false });
    chip(sb, x - 6, 238, w + 12, 26, d === 15 ? "as usual" : d > 15 ? "stronger" : "lighter", col, col === BLUE ? LBLUE : col === RED ? LRED : LGREEN, 12.5);
  });
  sb.text(260, 288, "every cup holds 50 mL; more decoction in the 50 mL means stronger coffee", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── Q9: share of decoction for five mixtures ─────────────
function coffee9(): Scene {
  const sb = new SceneBuilder(520, 300, "Is each coffee regular, strong or light?");
  const data: [number, number, string, string][] = [[300, 600, "1 : 2", "Strong"], [150, 500, "3 : 10", "Light"], [200, 400, "1 : 2", "Strong"], [24, 56, "3 : 7", "Regular"], [100, 300, "1 : 3", "Light"]];
  const x0 = 100, bw = 290, y0 = 38, rh = 44;
  sb.text(260, 20, "decoction as a share of the whole mixture", { size: 13, fill: GREY, bold: false });
  data.forEach(([d, m, r, ty], i) => {
    const y = y0 + i * rh, share = d / (d + m);
    const col = ty === "Strong" ? RED : ty === "Light" ? GREEN : BLUE, tint = ty === "Strong" ? LRED : ty === "Light" ? LGREEN : LBLUE;
    sb.text(10, y + 22, `${d} : ${m}`, { size: 12.5, fill: INK, anchor: "start" });
    sb.rect(x0, y + 4, bw, 28, { rx: 6, fill: LGREY, stroke: GREY, sw: 1.2 });
    sb.rect(x0, y + 4, bw * share, 28, { rx: 6, fill: tint, stroke: col, sw: 2 });
    sb.text(x0 + bw * share / 2, y + 23, r, { size: 12, fill: col });
    sb.text(x0 + bw + 8, y + 23, ty, { size: 12, fill: col, anchor: "start" });
  });
  const gx = x0 + bw * 0.3;
  sb.line(gx, y0 - 4, gx, y0 + 5 * rh, { stroke: INK, sw: 2, dash: "5 4" });
  sb.rect(gx - 80, y0 + 5 * rh + 4, 160, 26, { rx: 8, fill: LYELLOW, stroke: INK, sw: 1.4 });
  sb.text(gx, y0 + 5 * rh + 22, "regular: 3 out of 10", { size: 11.5, fill: INK });
  return sb.build();
}

// ───────────── Q15: bricks in one repeating block ─────────────
function bricks(): Scene {
  const sb = new SceneBuilder(520, 232, "Grey bricks and coloured bricks in one repeating block");
  const block = (x0: number, y0: number, cols: number, rows: number, coloured: number, col: string, tint: string, label: string, ratio: string, simp: string) => {
    const c = 34;
    // colour a fixed number of cells in a spread pattern
    const cellsList: [number, number][] = [];
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) cellsList.push([k, r]);
    const pick = new Set<number>();
    const step = cellsList.length / coloured;
    for (let i = 0; i < coloured; i++) pick.add(Math.floor(i * step + step / 2));
    cellsList.forEach(([k, r], i) => {
      const hot = pick.has(i);
      sb.rect(x0 + k * c + (r % 2 ? 14 : 0), y0 + r * 22, c - 3, 19, { fill: hot ? tint : "#cbd5e1", stroke: hot ? col : GREY, sw: 1.2 });
    });
    sb.text(x0 + (cols * c) / 2, y0 - 14, label, { size: 13.5, fill: col });
    sb.text(x0 + (cols * c) / 2, y0 + rows * 22 + 24, ratio, { size: 12.5, fill: INK, bold: false });
    chip(sb, x0 + (cols * c) / 2 - 60, y0 + rows * 22 + 38, 120, 26, simp, col, tint === "#ef4444" ? LRED : LORANGE, 13);
  };
  block(14, 50, 5, 3, 6, RED, "#ef4444", "(a) one block", "9 grey : 6 red", "3 : 2");
  block(270, 50, 7, 4, 12, BROWN, "#d97706", "(b) one block", "16 grey : 12 brown", "4 : 3");
  sb.text(260, 214, "count the bricks of each colour in one repeating block, then simplify", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── Q13: similar rectangles ─────────────
function rectangles(): Scene {
  const sb = new SceneBuilder(520, 270, "Rectangles A to E sorted by their ratio");
  const grp: [string, string, string, string, [string, number, number][]][] = [
    ["about 3 : 1", GREEN, LGREEN, "similar", [["A", 50, 16], ["D", 110, 36]]],
    ["about 5 : 2", BLUE, LBLUE, "similar", [["C", 143, 57], ["E", 49, 19]]],
    ["about 3 : 2", ORANGE, LORANGE, "alone", [["B", 50, 33]]],
  ];
  const s = 0.62;
  grp.forEach(([r, col, tint, tag, rects], g) => {
    const x0 = 10 + g * 172;
    sb.rect(x0, 10, 162, 250, { rx: 14, fill: WHITE, stroke: col, sw: 2.2 }); sb.rect(x0, 10, 162, 30, { rx: 14, fill: col });
    sb.text(x0 + 81, 31, r, { size: 13.5, fill: WHITE });
    let y = 66;
    rects.forEach(([n, w, h]) => {
      const W = w * s * (g === 1 && n === "C" ? 0.78 : 1) * (n === "D" ? 0.9 : 1), H = h * s * (g === 1 && n === "C" ? 0.78 : 1) * (n === "D" ? 0.9 : 1);
      sb.rect(x0 + 81 - W / 2, y, W, H, { rx: 2, fill: tint, stroke: col, sw: 2.2 });
      sb.text(x0 + 81, y - 6, n, { size: 14, fill: col });
      sb.text(x0 + 81, y + H + 15, `${w} : ${h}`, { size: 11.5, fill: INK, bold: false });
      y += H + 40;
    });
    chip(sb, x0 + 31, 224, 100, 26, tag, col, tint, 12.5);
  });
  return sb.build();
}

// ───────────── the Rule of Three ─────────────
function rule3(): Scene {
  const sb = new SceneBuilder(520, 300, "Trairasika: the Rule of Three");
  const names: [string, string, string, string][] = [["a", "pramāṇa", "the measure", BLUE], ["b", "phala", "the fruit", GREEN], ["c", "ichchhā", "the requisition", ORANGE], ["d", "ichchhāphala", "the yield", PURPLE]];
  const xs = [10, 138, 266, 394];
  names.forEach(([l, n, m, col], i) => {
    const x = xs[i];
    sb.rect(x, 52, 100, 160, { rx: 14, fill: WHITE, stroke: col, sw: 2.2 }); sb.rect(x, 52, 100, 56, { rx: 14, fill: col });
    sb.text(x + 50, 92, l, { size: 28, fill: WHITE });
    sb.text(x + 50, 138, n, { size: n.length > 9 ? 12.5 : 14.5, fill: col });
    sb.text(x + 50, 162, m, { size: 11.5, fill: INK, bold: false });
  });
  sb.text(124, 86, ":", { size: 24, fill: INK }); sb.text(252, 86, "::", { size: 24, fill: INK }); sb.text(380, 86, ":", { size: 24, fill: INK });
  sb.text(260, 28, "a : b :: c : d", { size: 20, fill: INK });
  chip(sb, 40, 228, 440, 52, "ichchhāphala = ⟦phala × ichchhā¦pramāṇa⟧", PURPLE, LPURPLE, 16);
  return sb.build();
}

// ───────────── cross multiplication ─────────────
function cross(): Scene {
  const sb = new SceneBuilder(520, 262, "Cross multiplication: ad = bc");
  const xs = [70, 190, 330, 450], l = ["a", "b", "c", "d"], cols = [BLUE, GREEN, GREEN, BLUE];
  xs.forEach((x, i) => { sb.rect(x - 32, 40, 64, 48, { rx: 12, fill: cols[i] === BLUE ? LBLUE : LGREEN, stroke: cols[i], sw: 2.4 }); sb.text(x, 74, l[i], { size: 24, fill: cols[i] }); });
  sb.text(130, 70, ":", { size: 26, fill: INK }); sb.text(260, 72, "::", { size: 26, fill: INK }); sb.text(390, 70, ":", { size: 26, fill: INK });
  sb.poly([[70, 40], [70, 30], [450, 30], [450, 40]], { stroke: BLUE, sw: 2.6, close: false });
  sb.text(260, 20, "extremes: a and d", { size: 13, fill: BLUE });
  sb.poly([[190, 88], [190, 100], [330, 100], [330, 88]], { stroke: GREEN, sw: 2.6, close: false });
  sb.text(260, 120, "means: b and c", { size: 13, fill: GREEN });
  chip(sb, 30, 142, 220, 36, "a × d = b × c", ORANGE, LORANGE, 17); chip(sb, 270, 142, 220, 36, "d = ⟦b × c¦a⟧", PURPLE, LPURPLE, 17);
  sb.text(260, 214, "c = f a  and  d = f b  (same factor f)", { size: 13.5, fill: INK });
  sb.text(260, 242, "so ⟦c¦a⟧ = ⟦d¦b⟧ and, multiplying by ab, bc = ad", { size: 13.5, fill: INK });
  return sb.build();
}

export const PA_DIAGRAMS_1: Record<string, () => Scene> = {
  pa_images: images, pa_factor: factor, pa_ratio: ratio, pa_simplest: simplest, pa_missing: missing, pa_adding: adding,
  pa_coffee: coffee, pa_coffee9: coffee9, pa_bricks: bricks, pa_rectangles: rectangles, pa_rule3: rule3, pa_cross: cross,
};
void [TEAL, LTEAL, LBROWN];
