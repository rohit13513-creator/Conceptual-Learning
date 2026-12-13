import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LYELLOW, LGREY, PINK, LPINK } from "./harmKit";
import { WHITE, dimH, dimV, chip } from "./dmDiagrams";

// Pictures for Class VIII Maths "We Distribute, Yet Things Multiply", part 2: squares of sums and differences, difference of squares.

function box(sb: SceneBuilder, x: number, y: number, w: number, h: number, fill: string, stroke: string, t?: string, size = 18, tc = INK) {
  sb.rect(x, y, w, h, { fill, stroke, sw: 2 });
  if (t) sb.text(x + w / 2, y + h / 2 + size * 0.36, t, { size, fill: tc });
}

// ───────────── Fig. 2: 65 squared ─────────────
function sq65(): Scene {
  if (60 * 60 + 2 * 60 * 5 + 25 !== 4225) throw new Error("65");
  const sb = new SceneBuilder(520, 330, "65 squared as 60 squared, two rectangles and 5 squared");
  const k = 4, x0 = 44, y0 = 40, A = 60 * k, B = 5 * k;
  box(sb, x0, y0, A, A, LBLUE, BLUE, "60^{2}", 22, BLUE);
  box(sb, x0 + A, y0, B, A, LGREEN, GREEN); box(sb, x0, y0 + A, A, B, LORANGE, ORANGE); box(sb, x0 + A, y0 + A, B, B, LPURPLE, PURPLE);
  dimH(sb, x0, x0 + A, y0 - 8, "60", BLUE, 14); dimH(sb, x0 + A, x0 + A + B, y0 - 8, "5", PURPLE, 14);
  dimV(sb, x0 - 6, y0, y0 + A, "60", BLUE, 14); dimV(sb, x0 - 6, y0 + A, y0 + A + B, "5", PURPLE, 14);
  const rx = 330;
  chip(sb, rx, 50, 170, 34, "60^{2} = 3600", BLUE, LBLUE, 15);
  chip(sb, rx, 94, 170, 34, "60 × 5 = 300", GREEN, LGREEN, 15);
  chip(sb, rx, 138, 170, 34, "5 × 60 = 300", ORANGE, LORANGE, 15);
  chip(sb, rx, 182, 170, 34, "5^{2} = 25", PURPLE, LPURPLE, 15);
  sb.rect(rx, 228, 170, 40, { rx: 10, fill: INK }); sb.text(rx + 85, 255, "total 4225", { size: 17, fill: WHITE });
  sb.text(260, 322, "65^{2} = 60^{2} + 2 × (60 × 5) + 5^{2}", { size: 14, fill: INK });
  return sb.build();
}

// ───────────── 55 squared inside 60 squared ─────────────
function sq55(): Scene {
  if (3600 - 300 - 300 + 25 !== 3025) throw new Error("55");
  const sb = new SceneBuilder(520, 330, "55 squared from 60 squared");
  const k = 4, x0 = 44, y0 = 40, A = 60 * k, B = 5 * k;
  box(sb, x0, y0, A - B, A - B, LGREEN, GREEN, "55^{2}", 22, GREEN);
  box(sb, x0 + A - B, y0, B, A - B, LORANGE, ORANGE); box(sb, x0, y0 + A - B, A - B, B, LRED, RED); box(sb, x0 + A - B, y0 + A - B, B, B, LPURPLE, PURPLE);
  dimH(sb, x0, x0 + A - B, y0 - 8, "55", GREEN, 14); dimH(sb, x0 + A - B, x0 + A, y0 - 8, "5", ORANGE, 14);
  dimV(sb, x0 - 6, y0, y0 + A - B, "55", GREEN, 14); dimV(sb, x0 - 6, y0 + A - B, y0 + A, "5", RED, 14);
  const rx = 330;
  chip(sb, rx, 44, 176, 32, "start: 60^{2} = 3600", BLUE, LBLUE, 14);
  chip(sb, rx, 84, 176, 32, "− 60 × 5 = 300", ORANGE, LORANGE, 14);
  chip(sb, rx, 124, 176, 32, "− 5 × 60 = 300", RED, LRED, 14);
  chip(sb, rx, 164, 176, 32, "+ 5^{2} = 25 (put back)", PURPLE, LPURPLE, 13);
  sb.rect(rx, 208, 176, 40, { rx: 10, fill: INK }); sb.text(rx + 88, 235, "55^{2} = 3025", { size: 16, fill: WHITE });
  sb.text(rx + 88, 270, "the small square was", { size: 12, fill: GREY, bold: false }); sb.text(rx + 88, 286, "taken away twice", { size: 12, fill: GREY, bold: false });
  sb.text(260, 322, "(60 − 5)^{2} = 60^{2} − 60 × 5 − 5 × 60 + 5^{2}", { size: 14, fill: INK });
  return sb.build();
}

// ───────────── Identity 1A, (a + b) squared ─────────────
function id1a(): Scene {
  const sb = new SceneBuilder(520, 330, "Identity 1A: (a + b) squared");
  const a = 150, b = 80, x0 = 60, y0 = 44;
  box(sb, x0, y0, a, a, LBLUE, BLUE, "a^{2}", 24, BLUE); box(sb, x0 + a, y0, b, a, LGREEN, GREEN, "ab", 20, GREEN);
  box(sb, x0, y0 + a, a, b, LORANGE, ORANGE, "ab", 20, ORANGE); box(sb, x0 + a, y0 + a, b, b, LPURPLE, PURPLE, "b^{2}", 20, PURPLE);
  dimH(sb, x0, x0 + a, y0 - 8, "a", BLUE, 15); dimH(sb, x0 + a, x0 + a + b, y0 - 8, "b", PURPLE, 15);
  dimV(sb, x0 - 6, y0, y0 + a, "a", BLUE, 15); dimV(sb, x0 - 6, y0 + a, y0 + a + b, "b", PURPLE, 15);
  const rx = 330;
  [["a^{2}", BLUE, LBLUE], ["+ ab", GREEN, LGREEN], ["+ ab", ORANGE, LORANGE], ["+ b^{2}", PURPLE, LPURPLE]].forEach(([t, c, tt], i) => chip(sb, rx, 70 + i * 42, 150, 34, t, c, tt, 17));
  sb.rect(rx, 246, 150, 40, { rx: 10, fill: INK }); sb.text(rx + 75, 273, "a^{2} + 2ab + b^{2}", { size: 15, fill: WHITE });
  sb.text(260, 322, "(a + b)^{2} = a^{2} + 2ab + b^{2}", { size: 16, fill: INK });
  return sb.build();
}

// ───────────── Identity 1B, (a − b) squared ─────────────
function id1b(): Scene {
  const sb = new SceneBuilder(520, 330, "Identity 1B: (a - b) squared");
  const a = 230, b = 70, x0 = 56, y0 = 44;
  box(sb, x0, y0, a - b, a - b, LGREEN, GREEN, "(a − b)^{2}", 19, GREEN);
  box(sb, x0 + a - b, y0, b, a - b, LORANGE, ORANGE, "ab", 17, ORANGE); box(sb, x0, y0 + a - b, a - b, b, LRED, RED, "ab", 17, RED);
  box(sb, x0 + a - b, y0 + a - b, b, b, LPURPLE, PURPLE, "b^{2}", 17, PURPLE);
  dimH(sb, x0, x0 + a, y0 - 8, "a", BLUE, 15);
  dimV(sb, x0 - 6, y0, y0 + a, "a", BLUE, 15);
  const rx = 316;
  chip(sb, rx, 58, 188, 34, "start: a^{2}", BLUE, LBLUE, 16);
  chip(sb, rx, 100, 188, 34, "− ab (right strip)", ORANGE, LORANGE, 14);
  chip(sb, rx, 142, 188, 34, "− ab (bottom strip)", RED, LRED, 14);
  chip(sb, rx, 184, 188, 34, "+ b^{2} (taken twice)", PURPLE, LPURPLE, 14);
  sb.rect(rx, 232, 188, 40, { rx: 10, fill: INK }); sb.text(rx + 94, 259, "a^{2} − 2ab + b^{2}", { size: 15, fill: WHITE });
  sb.text(260, 322, "(a − b)^{2} = a^{2} − 2ab + b^{2}", { size: 16, fill: INK });
  return sb.build();
}

// ───────────── Identity 1C: the L-shape becomes a rectangle ─────────────
function id1c(): Scene {
  const sb = new SceneBuilder(520, 330, "Identity 1C: the difference of two squares");
  const a = 130, b = 50, x0 = 24, y0 = 56;
  // square a with the corner b removed (top right)
  box(sb, x0, y0 + b, a, a - b, LBLUE, BLUE, "", 14);
  box(sb, x0, y0, a - b, b, LORANGE, ORANGE, "A", 18, ORANGE);
  sb.rect(x0 + a - b, y0, b, b, { fill: WHITE, stroke: GREY, sw: 1.6, dash: "5 4" });
  sb.text(x0 + a - b / 2, y0 + b / 2 + 5, "b^{2}", { size: 14, fill: GREY });
  sb.text(x0 + a / 2, y0 + b + (a - b) / 2 + 6, "a^{2} − b^{2}", { size: 15, fill: BLUE });
  dimH(sb, x0, x0 + a, y0 - 10, "a", INK, 15); dimV(sb, x0 - 6, y0, y0 + a, "a", INK, 15);
  sb.text(x0 + a / 2, y0 + a + 28, "square a, corner b removed", { size: 12, fill: GREY, bold: false });
  sb.text(x0 + a + 24, y0 + a / 2 + 6, "→", { size: 26, fill: INK });
  // rectangle (a + b) by (a - b)
  const rx = 216, ry = y0 + b;
  box(sb, rx, ry, a, a - b, LBLUE, BLUE, "", 14); box(sb, rx + a, ry, b, a - b, LORANGE, ORANGE, "A", 18, ORANGE);
  sb.text(rx + a / 2, ry + (a - b) / 2 + 6, "a(a − b)", { size: 14, fill: BLUE });
  dimH(sb, rx, rx + a + b, ry - 10, "a + b", INK, 15); dimV(sb, rx - 6, ry, ry + a - b, "a − b", INK, 14);
  sb.text(rx + (a + b) / 2, y0 + a + 28, "piece A moved to the side", { size: 12, fill: GREY, bold: false });
  sb.rect(40, 262, 440, 48, { rx: 14, fill: INK });
  sb.text(260, 293, "(a + b)(a − b) = a^{2} − b^{2}", { size: 19, fill: WHITE });
  return sb.build();
}

// ───────────── Sridharacharya's method ─────────────
function sridhara(): Scene {
  if (32 * 30 + 1 !== 961 || 200 * 194 + 9 !== 38809) throw new Error("sridhara");
  const sb = new SceneBuilder(520, 290, "Sridharacharya's method for squares");
  sb.rect(20, 8, 480, 52, { rx: 14, fill: LPURPLE, stroke: PURPLE, sw: 2 });
  sb.text(260, 41, "a^{2} = (a + b)(a − b) + b^{2}", { size: 21, fill: PURPLE });
  sb.text(260, 82, "choose b so that a + b or a − b is a round number", { size: 13, fill: GREY, bold: false });
  sb.rect(20, 100, 480, 84, { rx: 9, fill: LBLUE, stroke: BLUE, sw: 1.8 });
  sb.text(260, 124, "31^{2}: a = 31, b = 1", { size: 14, fill: BLUE });
  sb.text(260, 150, "= (31 + 1)(31 − 1) + 1^{2} = 32 × 30 + 1", { size: 15, fill: INK });
  sb.text(260, 174, "= 961", { size: 17, fill: BLUE });
  sb.rect(20, 196, 480, 84, { rx: 9, fill: LGREEN, stroke: GREEN, sw: 1.8 });
  sb.text(260, 220, "197^{2}: a = 197, b = 3", { size: 14, fill: GREEN });
  sb.text(260, 246, "= (197 + 3)(197 − 3) + 3^{2} = 200 × 194 + 9", { size: 15, fill: INK });
  sb.text(260, 270, "= 38809", { size: 17, fill: GREEN });
  return sb.build();
}

// ───────────── Patterns 1 and 2 ─────────────
function patterns(): Scene {
  const p1: [number, number][] = [[2, 1], [6, 5], [5, 3]];
  const p2: [number, number][] = [[9, 1], [7, 2], [10, 4]];
  const sb = new SceneBuilder(520, 330, "Patterns 1 and 2");
  sb.rect(10, 8, 500, 40, { rx: 12, fill: BLUE });
  sb.text(260, 34, "Pattern 1:  2(a^{2} + b^{2}) = (a + b)^{2} + (a − b)^{2}", { size: 15, fill: WHITE });
  p1.forEach(([a, b], i) => {
    const l = 2 * (a * a + b * b), r = (a + b) ** 2 + (a - b) ** 2;
    if (l !== r) throw new Error("p1");
    chip(sb, 40, 58 + i * 44, 440, 36, `2(${a}^{2} + ${b}^{2}) = ${a + b}^{2} + ${a - b}^{2}`, BLUE, LBLUE, 14); sb.text(470, 82 + i * 44, `= ${l}`, { size: 12, fill: GREY, anchor: "end", bold: false });
  });
  sb.rect(10, 196, 500, 40, { rx: 12, fill: ORANGE });
  sb.text(260, 222, "Pattern 2:  a^{2} − b^{2} = (a + b)(a − b)", { size: 15, fill: WHITE });
  p2.forEach(([a, b], i) => {
    const l = a * a - b * b, r = (a + b) * (a - b);
    if (l !== r) throw new Error("p2");
    chip(sb, 40, 246 + i * 26, 440, 22, `${a} × ${a} − ${b} × ${b} = ${a + b} × ${a - b}`, ORANGE, LORANGE, 12.5); sb.text(470, 262 + i * 26, `= ${l}`, { size: 11.5, fill: GREY, anchor: "end", bold: false });
  });
  return sb.build();
}

// ───────────── (a + b) squared is not a squared plus b squared ─────────────
function important(): Scene {
  const sb = new SceneBuilder(520, 330, "Important differences");
  const c = 28;
  // left: 5 x 5 split 2 + 3
  const lx = 30, ly = 50;
  box(sb, lx, ly, 2 * c, 2 * c, LBLUE, BLUE, "4", 18, BLUE); box(sb, lx + 2 * c, ly, 3 * c, 2 * c, LGREEN, GREEN, "6", 18, GREEN);
  box(sb, lx, ly + 2 * c, 2 * c, 3 * c, LORANGE, ORANGE, "6", 18, ORANGE); box(sb, lx + 2 * c, ly + 2 * c, 3 * c, 3 * c, LPURPLE, PURPLE, "9", 20, PURPLE);
  sb.text(lx + 2.5 * c, 30, "(2 + 3)^{2} = 25", { size: 14, fill: INK });
  sb.text(lx + 2.5 * c, ly + 5 * c + 22, "2^{2} + 3^{2} = 4 + 9 = 13", { size: 13, fill: INK });
  sb.text(lx + 2.5 * c, ly + 5 * c + 42, "the two 6s (= 2ab) are the extra", { size: 11.5, fill: GREY, bold: false });
  // right: 5 x 5 with 3 x 3 removed
  const rx = 290, ry = 50;
  box(sb, rx, ry, 5 * c, 5 * c, LRED, RED); box(sb, rx, ry, 3 * c, 3 * c, LGREY, GREY, "9", 20, GREY);
  box(sb, rx + 3 * c, ry + 3 * c, 2 * c, 2 * c, LGREEN, GREEN, "4", 18, GREEN);
  sb.text(rx + 2.5 * c, 30, "5^{2} − 3^{2} = 16", { size: 14, fill: INK });
  sb.text(rx + 4 * c, ry + 1.5 * c + 6, "16 left", { size: 14, fill: RED });
  sb.text(rx + 2.5 * c, ry + 5 * c + 22, "(5 − 3)^{2} = 4, the small corner", { size: 13, fill: INK });
  sb.text(rx + 2.5 * c, ry + 5 * c + 42, "(a − b)^{2} is never negative", { size: 11.5, fill: GREY, bold: false });
  sb.rect(20, 270, 480, 46, { rx: 12, fill: LYELLOW, stroke: ORANGE, sw: 1.8 });
  sb.text(260, 287, "(a + b)^{2} = a^{2} + 2ab + b^{2}  and  a^{2} − b^{2} = (a + b)(a − b)", { size: 12.5, fill: INK });
  sb.text(260, 306, "(a − b)^{2} = a^{2} − 2ab + b^{2}: three different things", { size: 12.5, fill: INK });
  return sb.build();
}

export const DM_DIAGRAMS_2: Record<string, () => Scene> = {
  dm_sq65: sq65, dm_sq55: sq55, dm_id1a: id1a, dm_id1b: id1b, dm_id1c: id1c, dm_sridhara: sridhara, dm_patterns: patterns, dm_important: important,
};
void LORANGE; void LRED; void PINK; void LPINK; void LGREEN;
