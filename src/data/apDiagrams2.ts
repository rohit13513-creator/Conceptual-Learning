import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, LGREY, YELLOW } from "./harmKit";
import { WHITE, chip, dimH, dimV } from "./dmDiagrams";
import { chipRow } from "./apDiagrams1";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Maths "Algebra Play", part 2: calendar grids, algebra grids, the largest product, divisibility tricks, puzzles,
// identities, magic squares, summary cards and the mind map.

// ───────────── a 2 x 2 grid on a calendar ─────────────
function cal(): Scene {
  const sb = new SceneBuilder(520, 262, "A 2 x 2 grid on the calendar for August 2025");
  const x0 = 12, y0 = 40, cw = 34, ch = 26;
  sb.rect(x0, y0 - 24, 7 * cw, 24, { fill: PURPLE, stroke: PURPLE });
  ["S", "M", "T", "W", "T", "F", "S"].forEach((d, i) => sb.text(x0 + i * cw + cw / 2, y0 - 7, d, { size: 12, fill: WHITE }));
  const weeks: (number | "")[][] = [["", "", "", "", "", 1, 2], [3, 4, 5, 6, 7, 8, 9], [10, 11, 12, 13, 14, 15, 16], [17, 18, 19, 20, 21, 22, 23], [24, 25, 26, 27, 28, 29, 30], [31, "", "", "", "", "", ""]];
  weeks.forEach((w, r) => w.forEach((v, c) => {
    const hit = (r === 1 || r === 2) && (c === 3 || c === 4);
    sb.rect(x0 + c * cw, y0 + r * ch, cw, ch, { fill: hit ? LORANGE : LGREY, stroke: hit ? ORANGE : "#cbd5e1", sw: hit ? 2 : 1 });
    if (v !== "") sb.text(x0 + c * cw + cw / 2, y0 + r * ch + 18, String(v), { size: 12.5, fill: INK });
  }));
  sb.text(x0 + 3.5 * cw, y0 + 6 * ch + 18, "6 + 7 + 13 + 14 = 40", { size: 13, fill: ORANGE });
  const gx = 296, gy = 26;
  [["a", "a + 1"], ["a + 7", "a + 8"]].forEach((r, i) => r.forEach((t, j) => chip(sb, gx + j * 100, gy + i * 44, 96, 38, t, BLUE, LBLUE, 15)));
  sb.text(gx + 98, gy + 112, "sum = 4a + 16", { size: 16, fill: GREEN });
  sb.text(gx + 98, gy + 140, "a = (sum − 16) divided by 4", { size: 12, fill: GREY, bold: false });
  sb.text(gx + 98, gy + 168, "for 40: a = 6", { size: 13, fill: INK });
  return sb.build();
}

// ───────────── a 3 x 3 grid with the centre date ─────────────
function cal3(): Scene {
  const sb = new SceneBuilder(520, 208, "A 3 x 3 grid with centre date c");
  const t = [["c − 8", "c − 7", "c − 6"], ["c − 1", "c", "c + 1"], ["c + 6", "c + 7", "c + 8"]];
  t.forEach((r, i) => r.forEach((v, j) => chip(sb, 16 + j * 84, 20 + i * 46, 78, 38, v, i === 1 && j === 1 ? GREEN : BLUE, i === 1 && j === 1 ? LGREEN : LBLUE, 15)));
  ["(c − 8) + (c + 8) = 2c", "(c − 7) + (c + 7) = 2c", "(c − 6) + (c + 6) = 2c", "(c − 1) + (c + 1) = 2c"].forEach((s, i) => sb.text(284, 36 + i * 24, s, { size: 12.5, fill: INK, anchor: "start" }));
  sb.text(284, 142, "four pairs and the centre c", { size: 12, fill: GREY, bold: false, anchor: "start" });
  chip(sb, 284, 150, 160, 32, "sum = 9c", GREEN, LGREEN, 16); sb.text(284, 200, "centre = sum divided by 9", { size: 12.5, fill: INK, anchor: "start" });
  return sb.build();
}

// ───────────── a strip on a 10-column chart ─────────────
function strip(): Scene {
  const sb = new SceneBuilder(520, 196, "A vertical strip of three numbers on a 10-column chart");
  const cw = 30, chh = 26, x0 = 12, y0 = 20;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) {
    const v = r * 10 + c + 1, hit = c === 4 && r >= 1 && r <= 3;
    sb.rect(x0 + c * cw, y0 + r * chh, cw, chh, { fill: hit ? LORANGE : LGREY, stroke: hit ? ORANGE : "#cbd5e1", sw: hit ? 2 : 1 });
    sb.text(x0 + c * cw + cw / 2, y0 + r * chh + 18, String(v), { size: 11.5, fill: INK });
  }
  [["n − 10", "15"], ["n", "25"], ["n + 10", "35"]].forEach(([a, b], i) => {
    chip(sb, 338, 20 + i * 40, 80, 32, a, BLUE, LBLUE, 14);
    sb.text(430, 41 + i * 40, `= ${b}`, { size: 14, fill: ORANGE, anchor: "start" });
  });
  sb.text(338, 160, "sum = 3n = 75, so n = 25", { size: 13.5, fill: GREEN, anchor: "start" });
  return sb.build();
}

// ───────────── algebra grids ─────────────
type Shape = "S" | "C" | "D";
const SH: Record<Shape, [string, string]> = { S: [BLUE, LBLUE], C: [RED, LRED], D: [PURPLE, LPURPLE] };
function shape(sb: SceneBuilder, k: Shape, cx: number, cy: number, label?: string) {
  const [col] = SH[k];
  if (k === "S") sb.rect(cx - 10, cy - 10, 20, 20, { fill: col });
  else if (k === "C") sb.circle(cx, cy, 11, { fill: col });
  else sb.poly([[cx, cy - 13], [cx + 12, cy], [cx, cy + 13], [cx - 12, cy]], { fill: col });
  if (label) sb.text(cx, cy + 5, label, { size: 12, fill: WHITE });
}
/** a grid of shapes with a sum column (and optionally a bottom row of column sums) */
function sgrid(sb: SceneBuilder, x: number, y: number, rows: Shape[][], sums: string[], vals?: Record<Shape, number>, colSums?: string[]) {
  const cw = 34, chh = 32, n = rows[0].length;
  const all = colSums ? rows.length + 1 : rows.length;
  rows.forEach((r, i) => {
    r.forEach((k, j) => { sb.rect(x + j * cw, y + i * chh, cw, chh, { fill: WHITE, stroke: "#94a3b8" }); shape(sb, k, x + j * cw + cw / 2, y + i * chh + chh / 2, vals ? String(vals[k]) : undefined); });
    sb.rect(x + n * cw, y + i * chh, cw + 10, chh, { fill: LYELLOW, stroke: "#94a3b8" });
    sb.text(x + n * cw + (cw + 10) / 2, y + i * chh + 21, sums[i], { size: 13, fill: sums[i] === "?" ? GREY : INK });
  });
  if (colSums) {
    colSums.forEach((s, j) => { sb.rect(x + j * cw, y + rows.length * chh, cw, chh, { fill: LGREEN, stroke: "#94a3b8" }); sb.text(x + j * cw + cw / 2, y + rows.length * chh + 21, s, { size: 13, fill: INK }); });
  }
  void all;
}
function grids(): Scene {
  const sb = new SceneBuilder(520, 176, "Algebra grids (a), (b) and (c)");
  sb.text(80, 20, "(a)", { size: 14, fill: GREY }); sb.text(260, 20, "(b)", { size: 14, fill: GREY }); sb.text(440, 20, "(c)", { size: 14, fill: GREY });
  sgrid(sb, 12, 32, [["S", "S", "S"], ["C", "C", "S"]], ["27", "19"]);
  sgrid(sb, 192, 32, [["S", "S", "C"], ["C", "C", "S"], ["C", "S", "C"]], ["27", "21", "?"]);
  sgrid(sb, 372, 32, [["C", "D", "D"], ["D", "C", "C"], ["D", "C", "C"]], ["18", "15", "?"]);
  sb.text(260, 164, "Shapes stand for numbers; the last column is the sum of the row", { size: 12, fill: GREY, bold: false });
  return sb.build();
}
function grids2(): Scene {
  const sb = new SceneBuilder(520, 200, "The completed algebra grids with their column sums");
  sb.text(80, 18, "(a): ■ = 9, ● = 5", { size: 12.5, fill: GREY }); sb.text(260, 18, "(b): ■ = 11, ● = 5", { size: 12.5, fill: GREY }); sb.text(440, 18, "(c): ● = 4, ◆ = 7", { size: 12.5, fill: GREY });
  sgrid(sb, 12, 30, [["S", "S", "S"], ["C", "C", "S"]], ["27", "19"], { S: 9, C: 5, D: 0 }, ["14", "14", "18"]);
  sgrid(sb, 192, 30, [["S", "S", "C"], ["C", "C", "S"], ["C", "S", "C"]], ["27", "21", "21"], { S: 11, C: 5, D: 0 }, ["21", "27", "21"]);
  sgrid(sb, 372, 30, [["C", "D", "D"], ["D", "C", "C"], ["D", "C", "C"]], ["18", "15", "15"], { S: 0, C: 4, D: 7 }, ["18", "15", "15"]);
  sb.text(260, 178, "green: column sums;  yellow: row sums", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the largest product ─────────────
function largest(): Scene {
  const sb = new SceneBuilder(520, 232, "The six products of the digits 2, 3 and 5");
  const groups: [number, [number, number]][] = [[2, [35, 53]], [3, [25, 52]], [5, [23, 32]]];
  groups.forEach(([m, pair], g) => {
    const x = 12 + g * 170;
    sb.text(x + 78, 20, `multiplier ${m}`, { size: 13, fill: GREY });
    pair.forEach((p, i) => {
      const prod = p * m, win = prod === 160;
      chip(sb, x, 32 + i * 46, 156, 36, `${p} × ${m} = ${prod}`, win ? GREEN : BLUE, win ? LGREEN : LBLUE, 15);
    });
  });
  sb.text(260, 142, "in each pair, the larger number being multiplied wins", { size: 12.5, fill: GREY, bold: false });
  chip(sb, 100, 156, 320, 30, "Largest: 32 × 5 = 160", GREEN, LGREEN, 16);
  sb.text(260, 210, "rule: largest digit as the multiplier, the other two in decreasing order", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── place value of two and three digit numbers ─────────────
function digits(): Scene {
  const sb = new SceneBuilder(520, 196, "Place value of two-digit and three-digit numbers");
  const row = (y: number, ds: string[], names: string[], val: string, col: string, tint: string) => {
    ds.forEach((d, i) => { chip(sb, 16 + i * 52, y, 46, 34, d, col, tint, 18); sb.text(16 + i * 52 + 23, y + 48, names[i], { size: 11, fill: GREY, bold: false }); });
    sb.text(210, y + 23, val, { size: 16, fill: INK, anchor: "start" });
  };
  row(12, ["a", "b"], ["tens", "units"], "ab = 10a + b", BLUE, LBLUE);
  row(76, ["b", "a"], ["tens", "units"], "ba = 10b + a  (the reverse)", ORANGE, LORANGE);
  row(140, ["a", "b", "c"], ["hundreds", "tens", "units"], "abc = 100a + 10b + c", PURPLE, LPURPLE);
  return sb.build();
}

// ───────────── reverse, subtract, divide by 9 ─────────────
function div9(): Scene {
  const sb = new SceneBuilder(520, 176, "Reverse the digits, subtract and divide by 9");
  chipRow(sb, 12, 20, [{ t: "47", col: BLUE, tint: LBLUE }, { t: "74", col: BLUE, tint: LBLUE }, { t: "27", col: ORANGE, tint: LORANGE }, { t: "3", col: GREEN, tint: LGREEN }], ["reverse", "74 − 47", "divide by 9"], 60, 82, 38, 17);
  chip(sb, 40, 86, 440, 36, "(10b + a) − (10a + b) = 9b − 9a = 9 (b − a)", GREEN, LGREEN, 15);
  sb.text(260, 146, "a multiple of 9, so no remainder; the quotient is b − a = 7 − 4 = 3", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── cycling three digits ─────────────
function cycle(): Scene {
  const sb = new SceneBuilder(520, 214, "abc + bca + cab");
  [["abc", "100a + 10b + c", BLUE, LBLUE], ["bca", "100b + 10c + a", ORANGE, LORANGE], ["cab", "100c + 10a + b", PURPLE, LPURPLE]].forEach(([n, v, c, t], i) => {
    chip(sb, 16, 14 + i * 44, 70, 34, n as string, c as string, t as string, 16);
    sb.text(100, 37 + i * 44, `= ${v}`, { size: 15, fill: INK, anchor: "start" });
  });
  sb.line(16, 150, 330, 150, { stroke: GREY, sw: 1.6 });
  sb.text(16, 174, "Sum = 111a + 111b + 111c = 111 (a + b + c)", { size: 15, fill: INK, anchor: "start" });
  chip(sb, 16, 184, 330, 26, "111 = 3 × 37, so it is divisible by 3 and by 37", GREEN, LGREEN, 13);
  return sb.build();
}

// ───────────── a number written twice ─────────────
function repeat(): Scene {
  const sb = new SceneBuilder(520, 186, "abcabc is abc times 1001");
  sb.text(260, 24, "abcabc = abc × 1000 + abc = abc × 1001 = abc × 7 × 11 × 13", { size: 14.5, fill: INK });
  chipRow(sb, 10, 50, [{ t: "254254", col: BLUE, tint: LBLUE }, { t: "36322", col: ORANGE, tint: LORANGE }, { t: "3302", col: PURPLE, tint: LPURPLE }, { t: "254", col: GREEN, tint: LGREEN }], ["by 7", "by 11", "by 13"], 74, 68, 38, 15);
  sb.text(260, 126, "dividing by 7, 11 and 13 removes the factor 1001", { size: 13, fill: INK });
  sb.text(260, 150, "the number you started with, abc, comes back", { size: 13, fill: GREEN });
  return sb.build();
}

// ───────────── four steps of a word puzzle ─────────────
function steps4(): Scene {
  const sb = new SceneBuilder(520, 108, "Four steps to solve a word puzzle");
  const t: [string, string][] = [["Choose a", "letter-number"], ["Write the others", "in terms of it"], ["Form an", "equation"], ["Solve and", "check"]];
  const cols = [BLUE, ORANGE, PURPLE, GREEN], tints = [LBLUE, LORANGE, LPURPLE, LGREEN];
  t.forEach(([a, b], i) => {
    const x = 8 + i * 130;
    sb.rect(x, 14, 116, 66, { rx: 10, fill: tints[i], stroke: cols[i], sw: 2 });
    sb.circle(x + 16, 30, 11, { fill: cols[i] }); sb.text(x + 16, 35, String(i + 1), { size: 13, fill: WHITE });
    sb.text(x + 58, 56, a, { size: 12.5, fill: INK }); sb.text(x + 58, 72, b, { size: 12.5, fill: INK });
    if (i < 3) sb.arrow(x + 118, 47, x + 128, 47, { stroke: GREY });
  });
  return sb.build();
}

// ───────────── doubling and paying: flowers and Karim ─────────────
function doubling(sb: SceneBuilder, y: number, doubleName: string, payName: string) {
  const v = [7, 14, 6, 12, 4, 8, 0];
  const ops = ["× 2", "− 8", "× 2", "− 8", "× 2", "− 8"];
  const names = [`${doubleName} 1`, `${payName} 1`, `${doubleName} 2`, `${payName} 2`, `${doubleName} 3`, `${payName} 3`];
  chipRow(sb, 6, y, v.map((x, i) => ({ t: String(x), col: i === 6 ? GREEN : i % 2 === 0 ? BLUE : ORANGE, tint: i === 6 ? LGREEN : i % 2 === 0 ? LBLUE : LORANGE })), ops, 42, 34, 34, 16);
  names.forEach((n, i) => sb.text(6 + i * 76 + 42 + 17, y + 56, n, { size: 10.5, fill: GREY, bold: false }));
}
function flowers(): Scene {
  const sb = new SceneBuilder(520, 140, "7 flowers through three ponds and three shrines");
  doubling(sb, 22, "pond", "shrine");
  sb.text(260, 100, "x = 7 flowers, 8 flowers in each shrine, none left", { size: 13.5, fill: GREEN });
  sb.text(260, 122, "8x = 7k gives the smallest whole numbers x = 7, k = 8", { size: 12, fill: GREY, bold: false });
  return sb.build();
}
function genie(): Scene {
  const sb = new SceneBuilder(520, 208, "Karim's coins round the tree");
  doubling(sb, 20, "double", "pay");
  chipRow(sb, 12, 98, [{ t: "x", col: BLUE, tint: LBLUE }, { t: "2x − 8", col: ORANGE, tint: LORANGE }, { t: "4x − 24", col: ORANGE, tint: LORANGE }, { t: "8x − 48", col: PURPLE, tint: LPURPLE }], ["round 1", "round 2", "round 3"], 82, 56, 34, 14);
  chip(sb, 100, 154, 320, 34, "8x − 48 = 8, so x = 7 coins", GREEN, LGREEN, 16);
  return sb.build();
}

// ───────────── the sum of the first n odd numbers ─────────────
function oddsum(): Scene {
  const sb = new SceneBuilder(520, 190, "The first n odd numbers add up to n squared");
  const cs = [[BLUE, LBLUE], [ORANGE, LORANGE], [GREEN, LGREEN], [PURPLE, LPURPLE]];
  const c = 34;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = Math.max(i, j); sb.rect(20 + j * c, 16 + i * c, c, c, { fill: cs[k][1], stroke: cs[k][0], sw: 1.8 }); }
  ["1 = 1^{2}", "1 + 3 = 4 = 2^{2}", "1 + 3 + 5 = 9 = 3^{2}", "1 + 3 + 5 + 7 = 16 = 4^{2}"].forEach((t, i) => sb.text(190, 40 + i * 32, t, { size: 14.5, fill: cs[i][0], anchor: "start" }));
  sb.text(190, 172, "n odd numbers add up to n^{2}", { size: 14, fill: GREEN, anchor: "start" });
  return sb.build();
}

// ───────────── summary cards ─────────────
function summary(): Scene {
  const rows: [string, string][] = [["'Think of a number'", "the starting number x cancels out"], ["Date trick", "answer − 165 = 100M + D"], ["3-row pyramid", "top = a + 2b + c"], ["4-row pyramid", "top = a + 3b + 3c + d"], ["2 × 2 calendar grid", "sum = 4a + 16"], ["Largest product", "largest digit is the multiplier"], ["ab − ba", "9 (a − b)"], ["ab + ba", "11 (a + b)"], ["abc + bca + cab", "111 (a + b + c) = 3 × 37 × (a + b + c)"], ["abcabc", "abc × 1001 = abc × 7 × 11 × 13"], ["1 + 3 + 5 + … (n terms)", "n^{2}"]];
  const sb = new SceneBuilder(520, 30 + rows.length * 26, "Summary of the results of the chapter");
  sb.rect(8, 6, 504, 22, { fill: PURPLE, stroke: PURPLE });
  sb.text(20, 22, "Idea", { size: 13, fill: WHITE, anchor: "start" }); sb.text(220, 22, "Algebra behind it", { size: 13, fill: WHITE, anchor: "start" });
  rows.forEach(([a, b], i) => {
    const y = 32 + i * 26;
    sb.rect(8, y, 504, 24, { fill: i % 2 ? LGREY : LPURPLE, stroke: "#cbd5e1", sw: 1 });
    sb.text(20, y + 17, a, { size: 12.5, fill: INK, anchor: "start" }); sb.text(220, y + 17, b, { size: 12.5, fill: INK, anchor: "start", bold: false });
  });
  return sb.build();
}

// ───────────── the square of a sum as an area ─────────────
function identity(): Scene {
  const sb = new SceneBuilder(520, 236, "(a + b) squared as an area");
  const A = 110, B = 66, x0 = 40, y0 = 34;
  sb.rect(x0, y0, A, A, { fill: LBLUE, stroke: BLUE, sw: 2 }); sb.rect(x0 + A, y0, B, A, { fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.rect(x0, y0 + A, A, B, { fill: LORANGE, stroke: ORANGE, sw: 2 }); sb.rect(x0 + A, y0 + A, B, B, { fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(x0 + A / 2, y0 + A / 2 + 6, "a^{2}", { size: 18, fill: BLUE }); sb.text(x0 + A + B / 2, y0 + A / 2 + 6, "ab", { size: 16, fill: ORANGE });
  sb.text(x0 + A / 2, y0 + A + B / 2 + 6, "ab", { size: 16, fill: ORANGE }); sb.text(x0 + A + B / 2, y0 + A + B / 2 + 5, "b^{2}", { size: 15, fill: GREEN });
  dimH(sb, x0, x0 + A, y0 - 8, "a", BLUE, 14); dimH(sb, x0 + A, x0 + A + B, y0 - 8, "b", GREEN, 14);
  dimV(sb, x0 - 6, y0, y0 + A, "a", BLUE, 14); dimV(sb, x0 - 6, y0 + A, y0 + A + B, "b", GREEN, 14);
  ["(a + b)^{2} = a^{2} + 2ab + b^{2}", "(a − b)^{2} = a^{2} − 2ab + b^{2}", "(a + b)(a − b) = a^{2} − b^{2}"].forEach((t, i) => chip(sb, 252, 44 + i * 50, 256, 38, t, i === 0 ? BLUE : TEAL, i === 0 ? LBLUE : LTEAL, 14));
  sb.text(380, 216, "the whole square is the sum of its four parts", { size: 11.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the 3 x 3 magic square ─────────────
function magic(): Scene {
  const sb = new SceneBuilder(520, 214, "A 3 x 3 magic square with centre a");
  const t = [["a + b", "a − b − c", "a + c"], ["a − b + c", "a", "a + b − c"], ["a − c", "a + b + c", "a − b"]];
  t.forEach((r, i) => r.forEach((v, j) => chip(sb, 8 + j * 106, 14 + i * 46, 100, 40, v, i === 1 && j === 1 ? GREEN : BLUE, i === 1 && j === 1 ? LGREEN : LBLUE, 13.5)));
  sb.text(160, 168, "every row, column and diagonal adds up to 3a", { size: 12.5, fill: INK });
  sb.text(160, 190, "so the magic sum is 3 × the centre", { size: 12.5, fill: GREEN });
  const n = [[6, 1, 8], [7, 5, 3], [2, 9, 4]];
  sb.text(430, 20, "a = 5, b = 1, c = 3", { size: 12.5, fill: GREY });
  n.forEach((r, i) => r.forEach((v, j) => chip(sb, 366 + j * 46, 30 + i * 40, 42, 34, String(v), i === 1 && j === 1 ? GREEN : ORANGE, i === 1 && j === 1 ? LGREEN : LORANGE, 16)));
  sb.text(430, 168, "each line: 15 = 3 × 5", { size: 13, fill: INK });
  return sb.build();
}

// ───────────── smart tricks ─────────────
function smart(): Scene {
  const rows: [string, string][] = [["Squaring near 100", "103^{2} = (100 + 3)^{2} = 10609"], ["Around a centre", "47 × 53 = (50 − 3)(50 + 3) = 2491"], ["Reciprocal pairs", "x + ⟦1¦x⟧ = k gives x^{2} + ⟦1¦x^{2}⟧ = k^{2} − 2"], ["Largest product", "fixed sum: equal numbers win (10 and 10 give 100)"], ["Pyramid tops", "5 rows: multipliers 1, 4, 6, 4, 1"]];
  const sb = new SceneBuilder(520, 14 + rows.length * 46, "Five smart tricks");
  const cols = [BLUE, ORANGE, PURPLE, GREEN, TEAL], tints = [LBLUE, LORANGE, LPURPLE, LGREEN, LTEAL];
  rows.forEach(([a, b], i) => {
    const y = 10 + i * 46;
    chip(sb, 8, y, 150, 38, a, cols[i], tints[i], 13);
    sb.text(170, y + 24, b, { size: 13, fill: INK, anchor: "start", bold: false });
  });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Algebra as a tool", col: "#b91c1c", tint: "#fee2e2", leaves: ["Letter-numbers", "Explain, solve, invent", "x is an empty box"] },
    { n: "2", t: "Tricks and dates", col: "#b45309", tint: "#fef3c7", leaves: ["x cancels out", "Answer − 165 = 100M + D", "Change steps, change number"] },
    { n: "3", t: "Number pyramids", col: "#2563eb", tint: "#dbeafe", leaves: ["Box = sum of two below", "Top = a + 2b + c", "Pascal's triangle"] },
    { n: "4", t: "Grids", col: "#0f766e", tint: "#ccfbf1", leaves: ["2 × 2: sum = 4a + 16", "3 × 3: sum = 9c", "Shapes: add the rows"] },
    { n: "5", t: "Largest product", col: "#15803d", tint: "#dcfce7", leaves: ["Largest digit multiplies", "Others decreasing", "Compare by expanding"] },
    { n: "6", t: "Divisibility tricks", col: "#7c3aed", tint: "#ede9fe", leaves: ["ab − ba = 9 (a − b)", "ab + ba = 11 (a + b)", "abcabc = abc × 1001"] },
    { n: "7", t: "Word puzzles", col: "#c2410c", tint: "#ffedd5", leaves: ["Choose a letter", "Form an equation", "Solve and check"] },
    { n: "8", t: "Competition corner", col: "#a21caf", tint: "#fae8ff", leaves: ["Ten identities", "Sums of n numbers", "Magic squares: 3a"] },
  ];
  return mindMapScene("Algebra Play: the whole chapter", ["ALGEBRA", "PLAY", "ONE PAGE"], brs, [
    ["Let a letter stand", "for the unknown number", "then work with it", "#2563eb"],
    ["Expand and collect", "like terms to see", "what cancels", "#7c3aed"],
    ["Check with numbers", "put a real number in", "to test the result", "#c2410c"],
  ]);
}

export const AP_DIAGRAMS_2: Record<string, () => Scene> = {
  ap_cal: cal, ap_cal3: cal3, ap_strip: strip, ap_grids: grids, ap_grids2: grids2, ap_largest: largest, ap_digits: digits, ap_div9: div9, ap_cycle: cycle,
  ap_repeat: repeat, ap_steps4: steps4, ap_flowers: flowers, ap_genie: genie, ap_oddsum: oddsum, ap_summary: summary, ap_identity: identity, ap_magic: magic,
  ap_smart: smart, ap_mindmap: mindMap,
};
void [LYELLOW, YELLOW, LTEAL, GREY];
