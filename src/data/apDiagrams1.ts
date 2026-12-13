import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY, YELLOW } from "./harmKit";
import { WHITE, chip } from "./dmDiagrams";

// Pictures for Class VIII Maths "Algebra Play" (Ganita Prakash, Part II, Chapter 6), part 1: letter-numbers, tricks, the date trick, number pyramids.
// Powers are written ^{..} and fractions with the stacked mark.

export type BoxStyle = { fill: string; stroke: string; col?: string };
/** a pyramid of boxes: rows[0] is the top, each row has one box more; an empty text is drawn as a grey question mark */
export function pyr(sb: SceneBuilder, cx: number, y: number, rows: string[][], w: number, h: number, style?: (i: number, j: number, t: string) => BoxStyle, size = 14) {
  rows.forEach((row, i) => row.forEach((t, j) => {
    const x = cx - ((i + 1) * w) / 2 + j * w;
    const s = style ? style(i, j, t) : { fill: LBLUE, stroke: BLUE };
    sb.rect(x, y + i * h, w, h, { fill: s.fill, stroke: s.stroke, sw: 2 });
    if (t === "") sb.text(x + w / 2, y + i * h + h / 2 + size * 0.36, "?", { size, fill: GREY });
    else sb.text(x + w / 2, y + i * h + h / 2 + size * 0.36, t, { size, fill: s.col ?? INK });
  }));
}
/** a row of chips joined by arrows; each arrow has a short label above it */
export function chipRow(sb: SceneBuilder, x0: number, y: number, items: { t: string; col: string; tint: string }[], ops: string[], w: number, gap: number, h = 34, size = 15) {
  items.forEach((it, i) => {
    const x = x0 + i * (w + gap);
    chip(sb, x, y, w, h, it.t, it.col, it.tint, size);
    if (i < items.length - 1) {
      sb.arrow(x + w + 3, y + h / 2, x + w + gap - 3, y + h / 2, { stroke: GREY, sw: 1.8 });
      if (ops[i]) sb.text(x + w + gap / 2, y + h / 2 - 7, ops[i], { size: 12, fill: GREY });
    }
  });
}
const FOUND: BoxStyle = { fill: LORANGE, stroke: ORANGE };
const GIVEN: BoxStyle = { fill: LBLUE, stroke: BLUE };

// ───────────── a letter-number is an empty box ─────────────
function tool(): Scene {
  const sb = new SceneBuilder(520, 214, "A letter-number is an empty box that can hold any number");
  sb.rect(212, 18, 96, 56, { rx: 10, fill: LYELLOW, stroke: YELLOW, sw: 3 });
  sb.text(260, 56, "x", { size: 30, fill: INK });
  [["x = 3", 40], ["x = 7", 210], ["x = 12", 380]].forEach(([t, x]) => {
    chip(sb, x as number, 100, 100, 30, t as string, BLUE, LBLUE, 14);
    sb.arrow(260, 76, (x as number) + 50, 98, { stroke: GREY });
  });
  const jobs: [string, string, string, string][] = [["EXPLAIN", "why a trick always works", GREEN, LGREEN], ["SOLVE", "form and solve it", ORANGE, LORANGE], ["INVENT", "design new tricks", PURPLE, LPURPLE]];
  jobs.forEach(([a, b, c, d], i) => {
    const x = 12 + i * 170;
    sb.rect(x, 150, 160, 52, { rx: 9, fill: d, stroke: c, sw: 1.8 });
    sb.text(x + 80, 172, a, { size: 14, fill: c });
    sb.text(x + 80, 191, b, { size: 11.5, fill: INK, bold: false });
  });
  return sb.build();
}

// ───────────── the trick that always gives 2 ─────────────
function trick(): Scene {
  const sb = new SceneBuilder(520, 160, "The trick that always gives 2");
  const names = ["Think of a number", "Double it", "Add four", "Divide by two", "Subtract the number"];
  const exps = ["x", "2x", "2x + 4", "x + 2", "2"];
  names.forEach((n, i) => {
    const x = 8 + i * 102;
    sb.text(x + 44, 22, n.split(" ").slice(0, 2).join(" "), { size: 11.5, fill: GREY, bold: false });
    if (n.split(" ").length > 2) sb.text(x + 44, 36, n.split(" ").slice(2).join(" "), { size: 11.5, fill: GREY, bold: false });
    const last = i === 4;
    chip(sb, x, 46, 88, 40, exps[i], last ? GREEN : BLUE, last ? LGREEN : LBLUE, 17);
    if (i < 4) sb.arrow(x + 90, 66, x + 100, 66, { stroke: GREY });
  });
  sb.text(260, 118, "x + 2 − x = 2", { size: 16, fill: INK });
  sb.text(260, 144, "The x cancels out, so the answer is always 2", { size: 13, fill: GREEN });
  return sb.build();
}

// ───────────── the date trick in algebra ─────────────
function date(): Scene {
  const sb = new SceneBuilder(520, 214, "The steps of the date trick in algebra");
  const w = 98, g = 38, col = (c: number) => 8 + c * (w + g);
  const top = ["M", "5M", "5M + 6", "20M + 24"], topOps = ["× 5", "+ 6", "× 4"];
  top.forEach((t, c) => { chip(sb, col(c), 20, w, 36, t, BLUE, LBLUE, 15); if (c < 3) { sb.arrow(col(c) + w + 2, 38, col(c) + w + g - 2, 38, { stroke: GREY }); sb.text(col(c) + w + g / 2, 30, topOps[c], { size: 11.5, fill: GREY }); } });
  sb.arrow(col(3) + w / 2, 58, col(3) + w / 2, 94, { stroke: GREY });
  sb.text(col(3) + w / 2 + 8, 80, "+ 9", { size: 12, fill: GREY, anchor: "start" });
  const bot = ["100M + D", "100M + 165 + D", "100M + 165", "20M + 33"], botOps = ["− 165", "+ D", "× 5"];
  bot.forEach((t, c) => {
    const first = c === 0;
    chip(sb, col(c), 98, w, 36, t, first ? GREEN : ORANGE, first ? LGREEN : LORANGE, first ? 14 : c === 1 ? 11.5 : 12.5);
    if (c < 3) { sb.arrow(col(c + 1) - 2, 116, col(c) + w + 2, 116, { stroke: GREY }); sb.text(col(c) + w + g / 2, 108, botOps[c], { size: 11.5, fill: GREY }); }
  });
  sb.text(260, 168, "Subtract 165: the answer is 100M + D", { size: 14, fill: GREEN });
  sb.text(260, 192, "Last two digits are the day D, the digits before them are the month M", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── reading a date back ─────────────
function dateDecode(): Scene {
  const sb = new SceneBuilder(520, 130, "Finding the date from the final answer");
  const row = (y: number, ans: number, M: number, D: number, name: string) => {
    const diff = ans - 165;
    chip(sb, 10, y, 72, 34, String(ans), BLUE, LBLUE, 15);
    sb.arrow(86, y + 17, 120, y + 17, { stroke: GREY }); sb.text(103, y + 8, "− 165", { size: 11.5, fill: GREY });
    chip(sb, 124, y, 72, 34, String(diff), ORANGE, LORANGE, 15);
    sb.arrow(200, y + 17, 234, y + 17, { stroke: GREY }); sb.text(217, y + 8, "split", { size: 11.5, fill: GREY });
    chip(sb, 238, y, 40, 34, String(M), PURPLE, LPURPLE, 15); chip(sb, 278, y, 40, 34, String(D).padStart(2, "0"), TEAL, LTEAL, 15);
    sb.arrow(322, y + 17, 354, y + 17, { stroke: GREY });
    chip(sb, 358, y, 150, 34, name, GREEN, LGREEN, 13.5);
  };
  row(30, 291, 1, 26, "26 January");
  row(80, 1390, 12, 25, "25 December");
  sb.text(258, 24, "month", { size: 11.5, fill: PURPLE }); sb.text(298, 24, "day", { size: 11.5, fill: TEAL });
  return sb.build();
}

// ───────────── a number pyramid ─────────────
function pyr1(): Scene {
  const sb = new SceneBuilder(520, 176, "A number pyramid: each number is the sum of the two below it");
  pyr(sb, 130, 16, [["23"], ["10", "13"], ["1", "9", "4"]], 56, 40, (i, j) => (i === 2 ? GIVEN : FOUND), 17);
  ["1 + 9 = 10", "9 + 4 = 13", "10 + 13 = 23"].forEach((t, i) => chip(sb, 290, 18 + i * 46, 150, 34, t, GREEN, LGREEN, 15));
  sb.text(365, 168, "each box = the two boxes below it", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── pyramids filled upwards ─────────────
function pyr1b(): Scene {
  const sb = new SceneBuilder(520, 198, "Pyramids filled upwards");
  const st = (n: number) => (i: number) => (i === n - 1 ? GIVEN : FOUND);
  pyr(sb, 62, 36, [["8"], ["6", "2"]], 44, 36, (i) => st(2)(i), 16);
  pyr(sb, 190, 36, [["14"], ["7", "7"], ["3", "4", "3"]], 44, 36, (i) => st(3)(i), 16);
  pyr(sb, 400, 36, [["32"], ["18", "14"], ["9", "9", "5"], ["5", "4", "5", "0"]], 44, 36, (i) => st(4)(i), 16);
  sb.text(62, 24, "2 rows", { size: 12, fill: GREY }); sb.text(190, 24, "3 rows", { size: 12, fill: GREY }); sb.text(400, 24, "4 rows", { size: 12, fill: GREY });
  return sb.build();
}

// ───────────── filling downwards ─────────────
function pyr2(): Scene {
  const sb = new SceneBuilder(520, 190, "Filling a pyramid downwards");
  pyr(sb, 130, 14, [["10"], ["4", "6"], ["1", "3", "3"]], 56, 44, (i, j) => (i === 0 || (i === 1 && j === 0) || (i === 2 && j === 0) ? GIVEN : FOUND), 18);
  const steps: [string, string][] = [["10 − 4 = 6", "right of row 2"], ["4 − 1 = 3", "middle of bottom row"], ["6 − 3 = 3", "right of bottom row"]];
  steps.forEach(([a, b], i) => {
    chip(sb, 270, 14 + i * 50, 120, 36, a, ORANGE, LORANGE, 15);
    sb.text(398, 38 + i * 50, b, { size: 11.5, fill: GREY, bold: false, anchor: "start" });
  });
  sb.text(130, 174, "blue: given, orange: found", { size: 11.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── a pyramid with letters ─────────────
function pyrx(): Scene {
  const sb = new SceneBuilder(520, 206, "Filling a pyramid with letter-numbers");
  pyr(sb, 92, 40, [["60"], ["a", "b"], ["12", "c", "8"]], 44, 40, (i, j, t) => (/^[abc]$/.test(t) ? FOUND : GIVEN), 16);
  sb.text(92, 28, "unknown boxes a, b, c", { size: 12, fill: GREY });
  ["a + b = 60", "12 + c = a", "c + 8 = b", "20 + 2c = 60", "c = 20"].forEach((t, i) => sb.text(176, 54 + i * 28, t, { size: 14, fill: i === 4 ? GREEN : INK, anchor: "start" }));
  sb.arrow(300, 100, 338, 100, { stroke: GREY, sw: 2.2 });
  pyr(sb, 420, 40, [["60"], ["32", "28"], ["12", "20", "8"]], 44, 40, (i, j) => (i === 0 || (i === 2 && j !== 1) ? GIVEN : FOUND), 16);
  sb.text(420, 28, "a = 32, b = 28", { size: 12, fill: GREY });
  return sb.build();
}

// ───────────── the three completed pyramids ─────────────
function pyr3(): Scene {
  const sb = new SceneBuilder(520, 214, "Three completed pyramids");
  const mk = (cx: number, rows: string[][], given: string[], name: string) => {
    sb.text(cx, 20, name, { size: 12.5, fill: GREY });
    pyr(sb, cx, 30, rows, 38, 32, (i, j) => (given.includes(`${i},${j}`) ? GIVEN : FOUND), 14);
  };
  mk(88, [["50"], ["28", "22"], ["13", "15", "7"], ["4", "9", "6", "1"]], ["0,0", "1,1", "3,0", "3,2"], "Example 9");
  mk(260, [["70"], ["40", "30"], ["19", "21", "9"], ["5", "14", "7", "2"]], ["1,0", "2,2", "3,0", "3,2"], "Example 10");
  mk(432, [["35"], ["18", "17"], ["8", "10", "7"], ["3", "5", "5", "2"]], ["0,0", "2,2", "3,0", "3,1"], "Example 11");
  sb.text(260, 190, "blue: given in the question, orange: found", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── general pyramids ─────────────
function pyrgen(): Scene {
  const sb = new SceneBuilder(520, 330, "The top of a pyramid from its bottom row");
  const bs: BoxStyle = { fill: LBLUE, stroke: BLUE }, ts: BoxStyle = { fill: LGREEN, stroke: GREEN };
  sb.text(90, 20, "2 rows", { size: 12.5, fill: GREY });
  pyr(sb, 90, 28, [["a + b"], ["a", "b"]], 70, 32, (i) => (i === 0 ? ts : bs), 13);
  sb.text(340, 20, "3 rows", { size: 12.5, fill: GREY });
  pyr(sb, 340, 28, [["a + 2b + c"], ["a + b", "b + c"], ["a", "b", "c"]], 100, 32, (i) => (i === 0 ? ts : bs), 13);
  sb.text(260, 150, "4 rows", { size: 12.5, fill: GREY });
  pyr(sb, 260, 158, [["a + 3b + 3c + d"], ["a + 2b + c", "b + 2c + d"], ["a + b", "b + c", "c + d"], ["a", "b", "c", "d"]], 112, 34, (i) => (i === 0 ? ts : bs), 13);
  return sb.build();
}

// ───────────── Pascal's triangle ─────────────
function pascal(): Scene {
  const sb = new SceneBuilder(520, 240, "Pascal's triangle (Meru Prastara)");
  const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1]];
  rows.forEach((r, i) => r.forEach((v, j) => {
    const x = 160 + (j - (r.length - 1) / 2) * 44, y = 22 + i * 34;
    sb.circle(x, y, 15, { fill: i >= 1 ? LORANGE : LGREY, stroke: i >= 1 ? ORANGE : GREY, sw: 1.8 });
    sb.text(x, y + 5, String(v), { size: v >= 10 ? 12 : 14, fill: INK });
  }));
  rows.forEach((r, i) => { if (i >= 1) chip(sb, 330, 8 + i * 34, 178, 28, `${i + 1} rows: ${r.join(", ")}`, TEAL, LTEAL, 12.5); });
  sb.text(160, 232, "each number is the sum of the two above it", { size: 11.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── a pyramid of Virahanka-Fibonacci numbers ─────────────
function fib(): Scene {
  const sb = new SceneBuilder(520, 244, "A pyramid built on Virahanka-Fibonacci numbers");
  pyr(sb, 120, 14, [["21"], ["8", "13"], ["3", "5", "8"], ["1", "2", "3", "5"]], 44, 34, (i) => (i === 3 ? GIVEN : FOUND), 15);
  sb.text(316, 40, "4 rows: the top is", { size: 13, fill: INK, anchor: "start" }); sb.text(316, 58, "the 7th number", { size: 13, fill: GREEN, anchor: "start" });
  sb.text(316, 86, "n rows: the top is the", { size: 13, fill: INK, anchor: "start" });
  sb.text(316, 106, "(2n − 1)th number", { size: 13, fill: GREEN, anchor: "start" });
  sb.text(316, 132, "every box is in the sequence", { size: 12, fill: GREY, bold: false, anchor: "start" });
  [1, 2, 3, 5, 8, 13, 21].forEach((v, i) => {
    const x = 40 + i * 64;
    chip(sb, x, 168, 52, 30, String(v), PURPLE, LPURPLE, 15);
    sb.text(x + 26, 216, `${["1st", "2nd", "3rd", "4th", "5th", "6th", "7th"][i]}`, { size: 11.5, fill: GREY });
    if (i < 6) sb.arrow(x + 54, 183, x + 62, 183, { stroke: GREY });
  });
  return sb.build();
}

export const AP_DIAGRAMS_1: Record<string, () => Scene> = {
  ap_tool: tool, ap_trick: trick, ap_date: date, ap_datedecode: dateDecode, ap_pyr1: pyr1, ap_pyr1b: pyr1b, ap_pyr2: pyr2, ap_pyrx: pyrx, ap_pyr3: pyr3,
  ap_pyrgen: pyrgen, ap_pascal: pascal, ap_fib: fib,
};
void [WHITE, RED, LRED, LTEAL, TEAL, YELLOW];
