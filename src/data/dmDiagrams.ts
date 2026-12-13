import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY, PINK, LPINK } from "./harmKit";

// Pictures for Class VIII Maths "We Distribute, Yet Things Multiply" (Ganita Prakash, Part I, Chapter 6), part 1:
// the distributive property, increase in a product, fast multiplication, history. Powers are written ^{..}.

export const WHITE = "#ffffff";

/** a rectangle made of unit cells, with faint grid lines */
export function cells(sb: SceneBuilder, x: number, y: number, cols: number, rows: number, cell: number, fill: string, stroke: string) {
  sb.rect(x, y, cols * cell, rows * cell, { fill, stroke, sw: 2 });
}
/** a label above a horizontal span, with end ticks */
export function dimH(sb: SceneBuilder, x1: number, x2: number, y: number, t: string, col: string, size = 14) {
  sb.line(x1 + 1, y, x2 - 1, y, { stroke: col, sw: 1.6, decor: true });
  sb.line(x1 + 1, y - 4, x1 + 1, y + 4, { stroke: col, sw: 1.6, decor: true });
  sb.line(x2 - 1, y - 4, x2 - 1, y + 4, { stroke: col, sw: 1.6, decor: true });
  sb.text((x1 + x2) / 2, y - 7, t, { size, fill: col });
}
/** a label left of a vertical span, with end ticks */
export function dimV(sb: SceneBuilder, x: number, y1: number, y2: number, t: string, col: string, size = 14) {
  sb.line(x, y1 + 1, x, y2 - 1, { stroke: col, sw: 1.6, decor: true });
  sb.line(x - 4, y1 + 1, x + 4, y1 + 1, { stroke: col, sw: 1.6, decor: true });
  sb.line(x - 4, y2 - 1, x + 4, y2 - 1, { stroke: col, sw: 1.6, decor: true });
  sb.text(x - 8, (y1 + y2) / 2 + size * 0.36, t, { size, fill: col, anchor: "end" });
}
export function chip(sb: SceneBuilder, x: number, y: number, w: number, h: number, t: string, col: string, tint: string, size = 14, textCol = INK) {
  sb.rect(x, y, w, h, { rx: 9, fill: tint, stroke: col, sw: 1.8 });
  sb.text(x + w / 2, y + h / 2 + size * 0.36, t, { size, fill: textCol });
}

// ───────────── Fig. 1: area pictures of a(b + c) and (a + m)(b + n) ─────────────
function fig1(): Scene {
  const sb = new SceneBuilder(520, 270, "Area pictures of a(b + c) and (a + m)(b + n)");
  const c = 24;
  // left: a(b + c)
  const lx = 34, ly = 64;
  cells(sb, lx, ly, 5, 4, c, LBLUE, BLUE); cells(sb, lx + 5 * c, ly, 3, 4, c, LORANGE, ORANGE);
  dimH(sb, lx, lx + 5 * c, ly - 12, "b columns", BLUE, 12); dimH(sb, lx + 5 * c, lx + 8 * c, ly - 12, "c columns", ORANGE, 12);
  dimV(sb, lx - 6, ly, ly + 4 * c, "a", INK, 15);
  sb.text(lx + 2.5 * c, ly + 2 * c + 6, "ab", { size: 20, fill: BLUE }); sb.text(lx + 6.5 * c, ly + 2 * c + 6, "ac", { size: 20, fill: ORANGE });
  // right: (a + m)(b + n)
  const rx = 292, ry = 52;
  cells(sb, rx, ry, 4, 3, c, LBLUE, BLUE); cells(sb, rx + 4 * c, ry, 2, 3, c, LGREEN, GREEN);
  cells(sb, rx, ry + 3 * c, 4, 2, c, LORANGE, ORANGE); cells(sb, rx + 4 * c, ry + 3 * c, 2, 2, c, LPURPLE, PURPLE);
  dimH(sb, rx, rx + 4 * c, ry - 8, "b", BLUE, 14); dimH(sb, rx + 4 * c, rx + 6 * c, ry - 8, "n", GREEN, 14);
  dimV(sb, rx - 6, ry, ry + 3 * c, "a", INK, 14); dimV(sb, rx - 6, ry + 3 * c, ry + 5 * c, "m", INK, 14);
  sb.text(rx + 2 * c, ry + 1.5 * c + 7, "ab", { size: 18, fill: BLUE }); sb.text(rx + 5 * c, ry + 1.5 * c + 7, "an", { size: 18, fill: GREEN });
  sb.text(rx + 2 * c, ry + 4 * c + 7, "mb", { size: 18, fill: ORANGE }); sb.text(rx + 5 * c, ry + 4 * c + 7, "mn", { size: 18, fill: PURPLE });
  sb.text(260, 196, "a(b + c) = ab + ac", { size: 16, fill: BLUE });
  sb.text(260, 228, "(a + m)(b + n) = ab + an + mb + mn", { size: 16, fill: PURPLE });
  sb.text(260, 254, "every part of one bracket meets every part of the other", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── increase in a product: the four main cases ─────────────
function increaseTable(): Scene {
  const rows: [string, string, string, string][] = [
    ["b increased by 1", "a(b + 1)", "= ab + a", "increases by a"],
    ["a and b both up by 1", "(a + 1)(b + 1)", "= ab + a + b + 1", "increases by a + b + 1"],
    ["a up by 1, b down by 1", "(a + 1)(b − 1)", "= ab + b − a − 1", "changes by b − a − 1"],
    ["a up by m, b up by n", "(a + m)(b + n)", "= ab + an + mb + mn", "increases by an + bm + mn"],
  ];
  const rh = 62, top = 40, h = top + rows.length * rh + 14;
  const sb = new SceneBuilder(520, h, "Increase in a product");
  const cx = [12, 168, 330], cw = [150, 156, 178];
  ["Change", "New product", "Change in product"].forEach((t, i) => { sb.rect(cx[i], 6, cw[i], 28, { rx: 8, fill: INK }); sb.text(cx[i] + cw[i] / 2, 25, t, { size: 13, fill: WHITE }); });
  const cols: [string, string][] = [[BLUE, LBLUE], [GREEN, LGREEN], [ORANGE, LORANGE], [PURPLE, LPURPLE]];
  rows.forEach(([a, b, c2, d], i) => {
    const y = top + i * rh, [col, tint] = cols[i];
    sb.rect(cx[0], y, cw[0], rh - 8, { rx: 9, fill: tint, stroke: col, sw: 1.8 }); sb.text(cx[0] + cw[0] / 2, y + 30, a, { size: 12.5, fill: INK });
    sb.rect(cx[1], y, cw[1], rh - 8, { rx: 9, fill: WHITE, stroke: col, sw: 1.8 });
    sb.text(cx[1] + cw[1] / 2, y + 22, b, { size: 13.5, fill: INK }); sb.text(cx[1] + cw[1] / 2, y + 42, c2, { size: 12.5, fill: col });
    sb.rect(cx[2], y, cw[2], rh - 8, { rx: 9, fill: col }); sb.text(cx[2] + cw[2] / 2, y + 30, d, { size: 13, fill: WHITE });
  });
  return sb.build();
}

// ───────────── Identity 1: the four regions ─────────────
function identity1(): Scene {
  const sb = new SceneBuilder(520, 290, "Identity 1: (a + m)(b + n)");
  const c = 28, x0 = 60, y0 = 44;
  cells(sb, x0, y0, 6, 5, c, LBLUE, BLUE); cells(sb, x0 + 6 * c, y0, 3, 5, c, LGREEN, GREEN);
  cells(sb, x0, y0 + 5 * c, 6, 3, c, LORANGE, ORANGE); cells(sb, x0 + 6 * c, y0 + 5 * c, 3, 3, c, LPURPLE, PURPLE);
  dimH(sb, x0, x0 + 6 * c, y0 - 8, "b", BLUE, 15); dimH(sb, x0 + 6 * c, x0 + 9 * c, y0 - 8, "n", GREEN, 15);
  dimV(sb, x0 - 6, y0, y0 + 5 * c, "a", INK, 15); dimV(sb, x0 - 6, y0 + 5 * c, y0 + 8 * c, "m", INK, 15);
  sb.text(x0 + 3 * c, y0 + 2.5 * c + 8, "ab", { size: 24, fill: BLUE }); sb.text(x0 + 7.5 * c, y0 + 2.5 * c + 8, "an", { size: 22, fill: GREEN });
  sb.text(x0 + 3 * c, y0 + 6.5 * c + 8, "mb", { size: 22, fill: ORANGE }); sb.text(x0 + 7.5 * c, y0 + 6.5 * c + 8, "mn", { size: 22, fill: PURPLE });
  const rx = 330;
  sb.text(rx + 80, 80, "(a + m)(b + n)", { size: 17, fill: INK });
  [["ab", BLUE, LBLUE], ["+ an", GREEN, LGREEN], ["+ mb", ORANGE, LORANGE], ["+ mn", PURPLE, LPURPLE]].forEach(([t, col, tint], i) => chip(sb, rx, 100 + i * 38, 160, 30, t, col, tint, 16));
  sb.text(rx + 80, 280, "4 products, each term with each", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── each term meets each term ─────────────
function expandArrows(): Scene {
  const sb = new SceneBuilder(520, 270, "Each term meets each term");
  chip(sb, 60, 10, 160, 34, "(a + b)", BLUE, LBLUE, 18); chip(sb, 300, 10, 160, 34, "(c + d)", ORANGE, LORANGE, 18);
  sb.text(260, 33, "×", { size: 22, fill: INK });
  const pr: [string, string, string, string][] = [["a × c", "ac", BLUE, LBLUE], ["a × d", "ad", GREEN, LGREEN], ["b × c", "bc", ORANGE, LORANGE], ["b × d", "bd", PURPLE, LPURPLE]];
  pr.forEach(([t, r, col, tint], i) => {
    const x = 30 + (i % 2) * 245, y = 70 + Math.floor(i / 2) * 62;
    sb.rect(x, y, 220, 50, { rx: 12, fill: tint, stroke: col, sw: 2 });
    sb.text(x + 60, y + 31, t, { size: 17, fill: INK }); sb.text(x + 108, y + 31, "→", { size: 18, fill: col }); sb.text(x + 160, y + 31, r, { size: 21, fill: col });
  });
  sb.rect(40, 204, 440, 46, { rx: 14, fill: INK });
  sb.text(260, 234, "= ac + ad + bc + bd", { size: 21, fill: WHITE });
  return sb.build();
}

// ───────────── multiplication grid and the 3 × 3 frame ─────────────
function multGrid(): Scene {
  const sb = new SceneBuilder(520, 420, "The 3 by 3 frame in the multiplication grid");
  const cw = 52, ch = 32, x0 = 124, y0 = 30;
  const cs = [4, 5, 6, 7, 8], rs = [2, 3, 4, 5, 6];
  sb.text(x0 - cw / 2, y0 + ch / 2 + 5, "×", { size: 16, fill: GREY });
  cs.forEach((c, i) => sb.text(x0 + i * cw + cw / 2, y0 + ch / 2 + 5, String(c), { size: 15, fill: GREY }));
  rs.forEach((r, j) => {
    sb.text(x0 - cw / 2, y0 + (j + 1) * ch + ch / 2 + 5, String(r), { size: 15, fill: GREY });
    cs.forEach((c, i) => {
      const inFrame = i >= 1 && i <= 3 && j >= 1 && j <= 3, mid = i === 2 && j === 2;
      const fill = mid ? ORANGE : inFrame ? LBLUE : LGREY;
      sb.rect(x0 + i * cw + 2, y0 + (j + 1) * ch + 2, cw - 4, ch - 4, { rx: 6, fill, stroke: inFrame ? BLUE : "#cbd5e1", sw: inFrame ? 1.8 : 1 });
      sb.text(x0 + i * cw + cw / 2, y0 + (j + 1) * ch + ch / 2 + 5, String(r * c), { size: 15, fill: mid ? WHITE : INK });
    });
  });
  sb.text(260, 236, "the middle number 4 × 6 = 24 is pq, with p = 4 and q = 6", { size: 12.5, fill: GREY, bold: false });
  const ex = ["(p − 1)(q − 1)", "(p − 1)q", "(p − 1)(q + 1)", "p(q − 1)", "pq", "p(q + 1)", "(p + 1)(q − 1)", "(p + 1)q", "(p + 1)(q + 1)"];
  const w = 148, h = 40, gx = 32, y1 = 256;
  ex.forEach((t, k) => {
    const x = gx + (k % 3) * (w + 6), y = y1 + Math.floor(k / 3) * (h + 6);
    const mid = k === 4;
    chip(sb, x, y, w, h, t, mid ? ORANGE : BLUE, mid ? ORANGE : LBLUE, 14, mid ? WHITE : INK);
  });
  return sb.build();
}

// ───────────── multiplying by 11 ─────────────
function times11(): Scene {
  const sb = new SceneBuilder(520, 330, "3874 times 11 in one line");
  const x0 = 110, w = 58, top = [3, 8, 7, 4, 0], bot = [null, 3, 8, 7, 4], res = [4, 2, 6, 1, 4];
  const carry = [0, 1, 1, 1, 0];
  if (Number("38740") + 3874 !== 42614) throw new Error("times11");
  sb.text(260, 22, "3874 × 11 = 3874 × 10 + 3874", { size: 16, fill: INK });
  const carryAbove = [0, 1, 1, 1, 0];
  carryAbove.forEach((cv, i) => { if (cv) sb.text(x0 + i * w + w / 2, 62, "1", { size: 14, fill: RED }); });
  sb.text(60, 62, "carry", { size: 12.5, fill: RED, bold: false });
  top.forEach((d, i) => chip(sb, x0 + i * w + 3, 72, w - 6, 40, String(d), BLUE, LBLUE, 22));
  bot.forEach((d, i) => { if (d !== null) chip(sb, x0 + i * w + 3, 122, w - 6, 40, String(d), GREEN, LGREEN, 22); });
  sb.text(70, 100, "3874 × 10", { size: 12.5, fill: BLUE, bold: false }); sb.text(58, 150, "+ 3874", { size: 12.5, fill: GREEN, bold: false });
  sb.line(x0, 172, x0 + 5 * w, 172, { stroke: INK, sw: 2.4 });
  res.forEach((d, i) => chip(sb, x0 + i * w + 3, 182, w - 6, 44, String(d), ORANGE, ORANGE, 24, WHITE));
  const sums = ["3 + 1 = 4", "8 + 3 + 1 = 12", "7 + 8 + 1 = 16", "4 + 7 = 11", "0 + 4 = 4"];
  sums.forEach((t, i) => sb.text(x0 + i * w + w / 2, 250 + (i % 2) * 18, t, { size: 11.5, fill: GREY, bold: false }));
  sb.rect(70, 284, 380, 36, { rx: 10, fill: LYELLOW, stroke: ORANGE, sw: 1.8 });
  sb.text(260, 308, "dcba × 11 = d (c + d)(b + c)(a + b) a", { size: 16, fill: INK });
  void carry;
  return sb.build();
}

// ───────────── multiplying by 101, 1001 and 99 ─────────────
function times101(): Scene {
  const sb = new SceneBuilder(520, 372, "Multiplying by 101, 1001 and 99");
  const w = 66, x0 = 62;
  sb.text(260, 22, "dcba × 101 = dcba × 100 + dcba", { size: 15, fill: INK });
  ["d", "c", "b", "a", "0", "0"].forEach((t, i) => chip(sb, x0 + i * w + 3, 34, w - 6, 34, t, BLUE, LBLUE, 18));
  ["", "", "d", "c", "b", "a"].forEach((t, i) => { if (t) chip(sb, x0 + i * w + 3, 74, w - 6, 34, t, GREEN, LGREEN, 18); });
  sb.line(x0, 116, x0 + 6 * w, 116, { stroke: INK, sw: 2.4 });
  ["d", "c", "b + d", "a + c", "b", "a"].forEach((t, i) => chip(sb, x0 + i * w + 3, 124, w - 6, 36, t, ORANGE, ORANGE, 15, WHITE));
  sb.text(260, 190, "3874 × 101 = 387400 + 3874 = 391274", { size: 15, fill: BLUE });
  sb.rect(30, 208, 460, 2, { fill: "#e2e8f0" });
  sb.text(260, 236, "1001, 10001: add the number to itself, moved 3, 4 places", { size: 13, fill: INK });
  sb.text(260, 262, "265831 × 1001 = 265831000 + 265831 = 266096831", { size: 14, fill: GREEN });
  sb.rect(30, 280, 460, 2, { fill: "#e2e8f0" });
  sb.text(260, 308, "99 = 100 − 1 and 999 = 1000 − 1: subtract", { size: 13, fill: INK });
  sb.text(260, 334, "9734 × 99 = 973400 − 9734 = 963666", { size: 14, fill: ORANGE });
  sb.text(260, 358, "23478 × 999 = 23478000 − 23478 = 23454522", { size: 14, fill: PURPLE });
  if (265831 * 1001 !== 266096831 || 9734 * 99 !== 963666 || 23478 * 999 !== 23454522 || 3874 * 101 !== 391274) throw new Error("times101");
  return sb.build();
}

// ───────────── history ─────────────
function history(): Scene {
  const sb = new SceneBuilder(520, 330, "History of the distributive property");
  sb.line(30, 150, 490, 150, { stroke: GREY, sw: 4 });
  const pts: [number, string, string, string, string, string, boolean][] = [
    [62, "Euclid", "used it in", "geometric form", BLUE, LBLUE, true],
    [150, "Āryabhaṭa", "used it in", "algebraic form", GREEN, LGREEN, false],
    [262, "Brahmagupta", "628 CE", "khaṇḍa-guṇanam", RED, LRED, true],
    [372, "Sridharacharya", "750 CE", "squares by 1C", PURPLE, LPURPLE, false],
    [468, "Bhaskaracharya", "1150 CE", "Lilavati", ORANGE, LORANGE, true],
  ];
  pts.forEach(([x, nm, l1, l2, col, tint, up]) => {
    sb.circle(x, 150, 11, { fill: col, stroke: WHITE, sw: 3 });
    const y = up ? 40 : 190;
    sb.line(x, up ? y + 74 : y, x, up ? 139 : y, { stroke: col, sw: 1.8, decor: true });
    sb.line(x, up ? 139 : 161, x, up ? 139 : 190, { stroke: col, sw: 1.8, decor: true });
    sb.rect(x - 52, y, 104, 74, { rx: 10, fill: tint, stroke: col, sw: 1.8 });
    sb.text(x, y + 22, nm, { size: nm.length > 12 ? 10.5 : 12.5, fill: INK }); sb.text(x, y + 44, l1, { size: 12, fill: col }); sb.text(x, y + 62, l2, { size: 11, fill: GREY, bold: false });
  });
  sb.text(260, 300, "verse 12.55: khaṇḍa-guṇanam, the first clear statement", { size: 12.5, fill: INK });
  sb.text(260, 320, "verse 12.56: iṣṭa-guṇana, fast multiplication", { size: 12.5, fill: INK });
  return sb.build();
}

// ───────────── the pattern (a − b)(…) ─────────────
function diffPattern(): Scene {
  const rows: [string, string, string, string][] = [
    ["(a − b)(a + b)", "a^{2} − b^{2}", BLUE, LBLUE],
    ["(a − b)(a^{2} + ab + b^{2})", "a^{3} − b^{3}", GREEN, LGREEN],
    ["(a − b)(a^{3} + a^{2}b + ab^{2} + b^{3})", "a^{4} − b^{4}", ORANGE, LORANGE],
    ["(a − b)(a^{4} + a^{3}b + a^{2}b^{2} + ab^{3} + b^{4})", "a^{5} − b^{5}", PURPLE, LPURPLE],
  ];
  const sb = new SceneBuilder(520, 4 * 68 + 40, "The pattern a to the n minus b to the n");
  rows.forEach(([l, r, col, tint], i) => {
    const y = 8 + i * 68;
    sb.rect(12, y, 496, 58, { rx: 12, fill: tint, stroke: col, sw: 2 });
    sb.text(260, y + 24, l, { size: l.length > 40 ? 12.5 : 14, fill: INK });
    sb.text(260, y + 47, "= " + r, { size: 17, fill: col });
  });
  sb.text(260, 4 * 68 + 28, "the middle terms cancel in pairs; the next one is the last row", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

export const DM_DIAGRAMS_1: Record<string, () => Scene> = {
  dm_fig1: fig1, dm_increase: increaseTable, dm_identity1: identity1, dm_expand: expandArrows, dm_grid: multGrid,
  dm_times11: times11, dm_times101: times101, dm_history: history, dm_diffpattern: diffPattern,
};
void TEAL; void LTEAL; void PINK; void LPINK; void LYELLOW;
