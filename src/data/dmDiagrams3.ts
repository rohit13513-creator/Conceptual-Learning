import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY, PINK, LPINK } from "./harmKit";
import { WHITE, dimH, dimV, chip } from "./dmDiagrams";

// Pictures for Class VIII Maths "We Distribute, Yet Things Multiply", part 3: patterns, area problems, calendar, park, coins.

function sqr(sb: SceneBuilder, x: number, y: number, s: number, fill: string, stroke: string) { sb.rect(x, y, s, s, { fill, stroke, sw: 1.4 }); }

// ───────────── circle pattern: Steps 1 to 4 ─────────────
function circles(): Scene {
  const sb = new SceneBuilder(520, 330, "The circle pattern: Step k has k squared plus 2k circles");
  const r = 9, g = 21;
  const xs = [14, 86, 180, 302];
  const counts: number[] = [];
  for (let k = 1; k <= 4; k++) {
    const x0 = xs[k - 1], y0 = 54, n = k + 1;
    let cnt = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const cx = x0 + j * g + r + 2, cy = y0 + i * g + r + 2;
      if (i === n - 1 && j === n - 1) { sb.circle(cx, cy, r, { fill: WHITE, stroke: GREY, sw: 1.4, dash: "3 3" }); continue; }
      sb.circle(cx, cy, r, { fill: k === 1 ? BLUE : k === 2 ? GREEN : k === 3 ? ORANGE : PURPLE }); cnt++;
    }
    counts.push(cnt);
    if (cnt !== k * k + 2 * k) throw new Error("circles");
    sb.text(x0 + (n * g) / 2 + 2, 30, `Step ${k}`, { size: 14, fill: INK });
    sb.text(x0 + (n * g) / 2 + 2, y0 + n * g + 24, `${cnt}`, { size: 17, fill: INK });
  }
  sb.text(430, 100, "Step k", { size: 14, fill: INK }); sb.text(450, 140, "k^{2} + 2k", { size: 17, fill: RED }); sb.text(450, 166, "circles", { size: 12.5, fill: GREY, bold: false });
  const m: [string, string, string, string][] = [
    ["(k + 1)^{2} − 1", "a full square, one missing", BLUE, LBLUE], ["k^{2} + 2 × k", "k^{2} and two lines of k", GREEN, LGREEN],
    ["k(k + 1) + k", "rectangle k by (k + 1), k more", ORANGE, LORANGE], ["k(k + 2)", "rectangle k by (k + 2)", PURPLE, LPURPLE],
  ];
  m.forEach(([a, b, col, tint], i) => {
    const x = 14 + (i % 2) * 252, y = 204 + Math.floor(i / 2) * 60;
    sb.rect(x, y, 240, 52, { rx: 10, fill: tint, stroke: col, sw: 1.8 });
    sb.text(x + 120, y + 22, a, { size: 15, fill: col }); sb.text(x + 120, y + 42, b, { size: 11.5, fill: INK, bold: false });
  });
  void counts;
  return sb.build();
}

// ───────────── square tile frames ─────────────
function tiles(): Scene {
  const sb = new SceneBuilder(520, 310, "Square tile frames: Step n has (n + 2) squared minus n squared tiles");
  const t = 22;
  let x = 22;
  [1, 2, 3].forEach((n) => {
    const s = n + 2, y0 = 40;
    let cnt = 0;
    for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) {
      const hole = i > 0 && i < s - 1 && j > 0 && j < s - 1;
      if (hole) continue;
      sqr(sb, x + j * t, y0 + i * t, t, LPINK, PINK); cnt++;
    }
    if (cnt !== (n + 2) ** 2 - n * n || cnt !== 4 * n + 4) throw new Error("tiles");
    sb.text(x + (s * t) / 2, 26, `Step ${n}`, { size: 14, fill: INK });
    sb.text(x + (s * t) / 2, y0 + s * t + 20, `${cnt} tiles`, { size: 14, fill: PINK });
    sb.text(x + (s * t) / 2, y0 + s * t + 40, `${s}^{2} − ${n}^{2}`, { size: 13, fill: INK });
    x += s * t + 34;
  });
  sb.rect(20, 222, 235, 76, { rx: 12, fill: LBLUE, stroke: BLUE, sw: 1.8 });
  sb.text(137, 248, "Method 1", { size: 13, fill: BLUE }); sb.text(137, 272, "(n + 2)^{2} − n^{2}", { size: 16, fill: INK }); sb.text(137, 290, "big square minus the hole", { size: 11.5, fill: GREY, bold: false });
  sb.rect(265, 222, 235, 76, { rx: 12, fill: LGREEN, stroke: GREEN, sw: 1.8 });
  sb.text(382, 248, "Method 2", { size: 13, fill: GREEN }); sb.text(382, 272, "4(n + 1)", { size: 16, fill: INK }); sb.text(382, 290, "four sides of n + 1 tiles", { size: 11.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── square frame with an inner square ─────────────
function frame(): Scene {
  const sb = new SceneBuilder(520, 320, "The shaded square inside four rectangles");
  const m = 40, n = 130, S = m + n, x0 = 40, y0 = 36;
  sb.rect(x0, y0, S, S, { fill: LYELLOW, stroke: GREY, sw: 1.6 });
  sb.rect(x0, y0, n, m, { fill: LPINK, stroke: PINK, sw: 2 }); sb.rect(x0 + n, y0, m, n, { fill: LPINK, stroke: PINK, sw: 2 });
  sb.rect(x0 + m, y0 + n, n, m, { fill: LPINK, stroke: PINK, sw: 2 }); sb.rect(x0, y0 + m, m, n, { fill: LPINK, stroke: PINK, sw: 2 });
  sb.rect(x0 + m, y0 + m, n - m, n - m, { fill: "#fde68a", stroke: ORANGE, sw: 2.2 });
  sb.text(x0 + (m + n) / 2, y0 + (m + n) / 2 + 6, "n − m", { size: 14, fill: ORANGE });
  dimH(sb, x0, x0 + m, y0 - 8, "m", PINK, 14); dimH(sb, x0 + m, x0 + n, y0 - 8, "n − m", ORANGE, 12);
  dimV(sb, x0 - 6, y0, y0 + n, "n", PINK, 14);
  sb.rect(270, 40, 230, 54, { rx: 9, fill: LBLUE, stroke: BLUE, sw: 1.8 });
  sb.text(385, 62, "Tadang: whole minus four", { size: 12.5, fill: BLUE }); sb.text(385, 84, "(m + n)^{2} − 4mn", { size: 16, fill: INK });
  sb.rect(270, 106, 230, 54, { rx: 9, fill: LGREEN, stroke: GREEN, sw: 1.8 });
  sb.text(385, 128, "Yusuf: the inner square", { size: 12.5, fill: GREEN }); sb.text(385, 150, "(n − m)^{2}", { size: 16, fill: INK });
  sb.rect(270, 178, 230, 46, { rx: 12, fill: INK });
  sb.text(385, 207, "both = m^{2} − 2mn + n^{2}", { size: 14.5, fill: WHITE });
  sb.text(260, 296, "all four rectangles are the same size", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the I-shape ─────────────
function ishape(): Scene {
  const sb = new SceneBuilder(520, 330, "The I-shaped figure");
  const W = 130, h = 26, wi = h, x0 = 40, y0 = 36, top = y0 + h;
  sb.rect(x0, y0, W, h, { fill: "#fde68a", stroke: ORANGE, sw: 2 });
  sb.rect(x0, top + W, W, h, { fill: "#fde68a", stroke: ORANGE, sw: 2 });
  sb.rect(x0 + (W - wi) / 2, top, wi, W, { fill: "#fde68a", stroke: ORANGE, sw: 2 });
  sb.rect(x0, top, (W - wi) / 2, W, { fill: LBLUE, stroke: BLUE, sw: 1.6 });
  sb.rect(x0 + (W + wi) / 2, top, (W - wi) / 2, W, { fill: LBLUE, stroke: BLUE, sw: 1.6 });
  dimH(sb, x0, x0 + W, y0 - 8, "x", INK, 14); dimV(sb, x0 - 6, top, top + W, "x", INK, 14);
  sb.text(x0 + W + 12, y0 + h / 2 + 5, "y", { size: 14, fill: ORANGE, anchor: "start" });
  const rx = 250;
  const rows: [string, string, string, string][] = [
    ["Anusha", "x^{2} − xy", BLUE, LBLUE], ["Vaishnavi", "x(x + 2y) − 3xy", GREEN, LGREEN], ["Aditya", "2 × x × ⟦x − y¦2⟧ = x(x − y)", ORANGE, LORANGE],
  ];
  rows.forEach(([a, b, col, tint], i) => {
    sb.rect(rx, 40 + i * 62, 250, 54, { rx: 10, fill: tint, stroke: col, sw: 1.8 });
    sb.text(rx + 125, 62 + i * 62, a, { size: 12.5, fill: col }); sb.text(rx + 125, 84 + i * 62, b, { size: 14, fill: INK });
  });
  sb.rect(rx, 230, 250, 44, { rx: 12, fill: INK });
  sb.text(rx + 125, 258, "x = 8, y = 3: 64 − 24 = 40", { size: 15, fill: WHITE });
  sb.text(105, 262, "shaded: the two blue pieces", { size: 12, fill: BLUE, bold: false });
  sb.text(105, 282, "the three yellow ones are equal", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the L-figure ─────────────
function lfigure(): Scene {
  if ((9 - 3.5) * (6 - 3.5) !== 13.75) throw new Error("L");
  const sb = new SceneBuilder(520, 310, "The L-shaped figure and the hatched rectangle");
  const s = 200, p = 150, r = 50, x0 = 50, y0 = 30;
  sb.rect(x0, y0, s, p, { fill: WHITE, stroke: GREY, sw: 1.2, dash: "5 4" });
  sb.rect(x0 + s - r, y0, r, p, { fill: LPINK, stroke: PINK, sw: 2 });
  sb.rect(x0, y0 + p - r, s, r, { fill: LPINK, stroke: PINK, sw: 2 });
  sb.rect(x0, y0, s - r, p - r, { fill: LYELLOW, stroke: ORANGE, sw: 2, dash: "6 4" });
  sb.text(x0 + (s - r) / 2, y0 + (p - r) / 2 + 5, "(s − r)(p − r)", { size: 13.5, fill: ORANGE });
  dimH(sb, x0 + s - r, x0 + s, y0 - 8, "r", PINK, 14); dimH(sb, x0, x0 + s, y0 + p + 20, "s", INK, 14);
  dimV(sb, x0 - 6, y0 + p - r, y0 + p, "r", PINK, 14); dimV(sb, x0 + s + 18, y0, y0 + p, "", INK, 14);
  sb.text(x0 + s + 34, y0 + p / 2 + 5, "p", { size: 14, fill: INK, anchor: "start" });
  const rx = 316;
  sb.rect(rx, 38, 190, 56, { rx: 10, fill: LBLUE, stroke: BLUE, sw: 1.8 });
  sb.text(rx + 95, 60, "Method 1: its own sides", { size: 12, fill: BLUE }); sb.text(rx + 95, 82, "(s − r)(p − r)", { size: 15, fill: INK });
  sb.rect(rx, 104, 190, 74, { rx: 10, fill: LGREEN, stroke: GREEN, sw: 1.8 });
  sb.text(rx + 95, 126, "Method 2: whole − L", { size: 12, fill: GREEN }); sb.text(rx + 95, 148, "ps − [rs + r(p − r)]", { size: 13, fill: INK }); sb.text(rx + 95, 168, "= ps − rs − rp + r^{2}", { size: 13, fill: INK });
  sb.rect(rx, 190, 190, 44, { rx: 12, fill: INK });
  sb.text(rx + 95, 218, "5.5 × 2.5 = 13.75", { size: 15, fill: WHITE });
  sb.text(rx + 95, 254, "p = 6, r = 3.5, s = 9", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the calendar ─────────────
function calendar(): Scene {
  const sb = new SceneBuilder(520, 330, "A 2 by 2 square in a calendar");
  const days = ["Su", "M", "Tu", "W", "Th", "F", "Sa"];
  const cw = 40, ch = 32, x0 = 18, y0 = 40;
  days.forEach((d, i) => sb.text(x0 + i * cw + cw / 2, 30, d, { size: 12.5, fill: GREY }));
  // February: 1 is a Saturday here (as in the book's figure), numbers 1 to 28
  const first = 6;
  for (let d = 1; d <= 28; d++) {
    const pos = first + d - 1, c = pos % 7, rw = Math.floor(pos / 7);
    const sel = [4, 5, 11, 12].includes(d);
    sb.rect(x0 + c * cw + 2, y0 + rw * ch + 2, cw - 4, ch - 4, { rx: 6, fill: sel ? (d === 4 || d === 12 ? LORANGE : LBLUE) : LGREY, stroke: sel ? (d === 4 || d === 12 ? ORANGE : BLUE) : "#cbd5e1", sw: sel ? 2 : 1 });
    sb.text(x0 + c * cw + cw / 2, y0 + rw * ch + ch / 2 + 5, String(d), { size: 13, fill: INK });
  }
  const rx = 316;
  sb.rect(rx, 36, 190, 62, { rx: 10, fill: LORANGE, stroke: ORANGE, sw: 1.8 });
  sb.text(rx + 95, 58, "4 × 12 = 48", { size: 15, fill: ORANGE }); sb.text(rx + 95, 82, "one diagonal", { size: 12, fill: GREY, bold: false });
  sb.rect(rx, 106, 190, 62, { rx: 10, fill: LBLUE, stroke: BLUE, sw: 1.8 });
  sb.text(rx + 95, 128, "5 × 11 = 55", { size: 15, fill: BLUE }); sb.text(rx + 95, 152, "the other diagonal", { size: 12, fill: GREY, bold: false });
  sb.rect(rx, 178, 190, 48, { rx: 12, fill: INK });
  sb.text(rx + 95, 208, "difference = 7", { size: 16, fill: WHITE });
  sb.rect(20, 262, 480, 52, { rx: 12, fill: LYELLOW, stroke: ORANGE, sw: 1.8 });
  sb.text(260, 284, "top: a and a + 1;  bottom: a + 7 and a + 8", { size: 13, fill: INK });
  sb.text(260, 304, "(a + 1)(a + 7) − a(a + 8) = a^{2} + 8a + 7 − a^{2} − 8a = 7", { size: 12.5, fill: INK });
  return sb.build();
}

// ───────────── the park ─────────────
function park(): Scene {
  const sb = new SceneBuilder(520, 310, "The tiny park in Dhauli");
  const w = 30, g = 80, x0 = 90, y0 = 40, L = 2 * g + 4 * w, B = g + 2 * w;
  sb.rect(x0, y0, L, B, { fill: "#fde68a", stroke: ORANGE, sw: 2 });
  sb.rect(x0 + w, y0 + w, g, g, { fill: LGREEN, stroke: GREEN, sw: 2 }); sb.rect(x0 + 3 * w + g, y0 + w, g, g, { fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(x0 + w + g / 2, y0 + w + g / 2 + 4, "g^{2}", { size: 17, fill: GREEN }); sb.text(x0 + 3 * w + g * 1.5, y0 + w + g / 2 + 4, "g^{2}", { size: 17, fill: GREEN });
  dimH(sb, x0, x0 + L, y0 - 8, "2g + 4w", INK, 14); dimV(sb, x0 - 6, y0, y0 + B, "g + 2w", INK, 13);
  sb.text(x0 + L / 2, y0 + B + 22, "the yellow path is w wide", { size: 12, fill: GREY, bold: false });
  const rx = 40;
  sb.rect(rx, 214, 440, 78, { rx: 14, fill: LBLUE, stroke: BLUE, sw: 1.8 });
  sb.text(260, 238, "area to tile = whole park − the two squares", { size: 13, fill: BLUE });
  sb.text(260, 262, "(2g + 4w)(g + 2w) − 2g^{2} = 8gw + 8w^{2}", { size: 15, fill: INK });
  sb.text(260, 284, "= 8w(g + w)", { size: 16, fill: BLUE });
  return sb.build();
}

// ───────────── the two patterns of Q43 ─────────────
function patternsAB(): Scene {
  const sb = new SceneBuilder(520, 380, "Two square patterns");
  const t = 12;
  // (a): Step y = block (y+2) wide, y tall, with arms of y+2 above on the right and below on the left
  sb.text(14, 24, "(a)  (y + 2)^{2}", { size: 14, fill: ORANGE, anchor: "start" });
  let x = 20; const tot: number[] = [];
  [1, 2, 3].forEach((y) => {
    const W = y + 2, top = 62, H = y + 2 + y + 2; // columns total height = arm + block + arm
    let cnt = 0;
    const cell = (i: number, j: number) => { sqr(sb, x + j * t, top + i * t, t, "#fde68a", ORANGE); cnt++; };
    // arm above (right column), rows 0..W-1
    for (let i = 0; i < W; i++) cell(i, W - 1);
    // block rows W..W+y-1
    for (let i = W; i < W + y; i++) for (let j = 0; j < W; j++) cell(i, j);
    // arm below (left column)
    for (let i = W + y; i < W + y + W; i++) cell(i, 0);
    // the block (y rows) already includes the top-right and left cells of the arms' joins, so remove double counting
    tot.push(cnt);
    void H;
    sb.text(x + (W * t) / 2, top - 8, `Step ${y}`, { size: 11.5, fill: INK });
    sb.text(x + (W * t) / 2, top + (2 * W + y) * t + 16, `${(y + 2) ** 2}`, { size: 13, fill: ORANGE });
    x += W * t + 16;
  });
  // (b): square (y+1) + y extra cells in the left column below
  sb.text(280, 24, "(b)  (y + 1)^{2} + y", { size: 14, fill: BLUE, anchor: "start" });
  x = 286;
  [1, 2, 3].forEach((y) => {
    const S = y + 1, top = 62;
    for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) sqr(sb, x + j * t, top + i * t, t, LBLUE, BLUE);
    for (let i = 0; i < y; i++) sqr(sb, x, top + (S + i) * t, t, "#bfdbfe", BLUE);
    sb.text(x + (S * t) / 2, top - 8, `Step ${y}`, { size: 11.5, fill: INK });
    sb.text(x + (S * t) / 2, top + (S + y) * t + 16, `${(y + 1) ** 2 + y}`, { size: 13, fill: BLUE });
    x += S * t + 16;
  });
  sb.text(260, 330, "Step 10:  (10 + 2)^{2} = 144   and   (10 + 1)^{2} + 10 = 131", { size: 13, fill: INK });
  sb.text(260, 356, "Step 4:  6^{2} = 36   and   5^{2} + 4 = 29", { size: 13, fill: GREY });
  void tot; void TEAL; void LTEAL; void LRED; void LPURPLE; void RED; void PURPLE; void GREEN; void LGREEN; void PINK;
  return sb.build();
}

// ───────────── Coin Conjoin ─────────────
function coins(): Scene {
  const sb = new SceneBuilder(520, 456, "Coin Conjoin: turning a triangle of coins upside down");
  const r = 11;
  const tri = (cx: number, top: number, rows: number, col: string, up: boolean) => {
    for (let i = 0; i < rows; i++) { const row = up ? i : rows - 1 - i; for (let j = 0; j <= row; j++) sb.circle(cx + (j - row / 2) * (2 * r + 3), top + i * (2 * r + 2), r, { fill: col }); }
  };
  const T = [3, 6, 10, 15, 21];
  const rowsOf = [2, 3, 4, 5, 6];
  const mv = T.map((t) => Math.floor(t / 3));
  if (mv.join() !== "1,2,3,5,7") throw new Error("coins");
  
  T.forEach((t, k) => {
    const rows = rowsOf[k];
    if (t !== (rows * (rows + 1)) / 2) throw new Error("tri");
    const col = [BLUE, GREEN, ORANGE, PURPLE, RED][k];
    const cx = [90, 210, 350, 140, 340][k];
    const top = k < 3 ? 36 : 196;
    tri(cx, top, rows, col, true);
    sb.text(cx, top + rows * 24 + 14, `${t} coins`, { size: 13, fill: INK });
    sb.text(cx, top + rows * 24 + 34, `${mv[k]} move${mv[k] > 1 ? "s" : ""}`, { size: 14, fill: col });
  });
  sb.rect(20, 384, 480, 64, { rx: 14, fill: LYELLOW, stroke: ORANGE, sw: 1.8 });
  sb.text(260, 408, "least moves for T coins = T divided by 3, rounded down", { size: 14.5, fill: INK });
  sb.text(260, 434, "21 coins: 21 divided by 3 = 7 moves", { size: 14.5, fill: ORANGE });
  return sb.build();
}

// ───────────── the mind map ─────────────
function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "We Distribute, Yet Things Multiply: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Distributive property", col: "#b91c1c", tint: "#fee2e2", leaves: ["a(b + c) = ab + ac", "Works for − and many terms", "Khaṇḍa-guṇanam, Brahmagupta"] },
    { n: "2", t: "Increase in a product", col: "#b45309", tint: "#fef3c7", leaves: ["b + 1 adds a", "Both + 1 adds a + b + 1", "(a + m)(b + n): an + bm + mn"] },
    { n: "3", t: "Identity 1 and expanding", col: "#2563eb", tint: "#dbeafe", leaves: ["Each term meets each term", "Add only like terms", "(a − b)(…) = a^{n} − b^{n}"] },
    { n: "4", t: "Fast multiplication", col: "#0f766e", tint: "#ccfbf1", leaves: ["× 11: add neighbour digits", "× 101, × 1001: shift and add", "× 99 = × 100 − the number"] },
    { n: "5", t: "Square of a sum", col: "#15803d", tint: "#dcfce7", leaves: ["(a + b)^{2} = a^{2} + 2ab + b^{2}", "Area: 2 squares, 2 rectangles", "65^{2} = 60^{2} + 600 + 5^{2}"] },
    { n: "6", t: "Square of a difference", col: "#7c3aed", tint: "#ede9fe", leaves: ["(a − b)^{2} = a^{2} − 2ab + b^{2}", "b^{2} is removed twice, add once", "(a − b)^{2} = (b − a)^{2}"] },
    { n: "7", t: "Difference of squares", col: "#c2410c", tint: "#ffedd5", leaves: ["(a + b)(a − b) = a^{2} − b^{2}", "98 × 102 = 100^{2} − 2^{2}", "Sridhara: a^{2} = (a + b)(a − b) + b^{2}"] },
    { n: "8", t: "Patterns and areas", col: "#a21caf", tint: "#fae8ff", leaves: ["Many ways, one answer", "Circles: k^{2} + 2k", "Tiles: (n + 2)^{2} − n^{2}"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 22, "DISTRIBUTE", { size: 17, fill: "#ffffff" }); sb.text(cx, cy + 4, "AND", { size: 15, fill: "#fbbf24" }); sb.text(cx, cy + 28, "MULTIPLY", { size: 17, fill: "#ffffff" });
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
  const rules: [string, string, string, string][] = [
    ["Multiply every term", "each term of one bracket meets", "each term of the other; add like terms", "#2563eb"],
    ["Three identities", "(a + b)^{2},  (a − b)^{2},  (a + b)(a − b)", "come straight from the distributive property", "#7c3aed"],
    ["Many ways, one answer", "different looking expressions for", "one pattern simplify to the same result", "#c2410c"],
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

export const DM_DIAGRAMS_3: Record<string, () => Scene> = {
  dm_circles: circles, dm_tiles: tiles, dm_frame: frame, dm_ishape: ishape, dm_lfigure: lfigure, dm_calendar: calendar, dm_park: park,
  dm_patternsab: patternsAB, dm_coins: coins, dm_mindmap: mindMap,
};
void LORANGE;
