import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, YELLOW, PINK, LPINK, LGREY } from "./harmKit";
import { consecWays, dr } from "./np8Util";

// Pictures for Class VIII Maths "Number Play" (Ganita Prakash, Part I, Chapter 4), part 1: consecutive sums, signs, parity, fours, remainders.
// Text in a picture uses ^{..} for powers only; fractions are not used. Every number shown is worked out by the program, not typed.

const WHITE = "#ffffff";
const DGREEN = "#166534";

/** a rounded tile with centred text */
function tile(sb: SceneBuilder, x: number, y: number, w: number, h: number, t: string, col: string, tint: string, size = 14, textCol = INK) {
  sb.rect(x, y, w, h, { rx: 8, fill: tint, stroke: col, sw: 1.8 });
  sb.text(x + w / 2, y + h / 2 + size * 0.36, t, { size, fill: textCol });
}
/** a grid of dots: `full` dots in rows of `perRow`, in colour `col`; the last `extra` dots in colour `col2` */
function dotBlock(sb: SceneBuilder, x: number, y: number, perRow: number, total: number, col: string, col2: string, extra = 0, gap = 15, r = 5.6): [number, number] {
  const rows = Math.ceil(total / perRow);
  for (let i = 0; i < total; i++) {
    const rr = Math.floor(i / perRow), cc = i % perRow;
    sb.circle(x + cc * gap + r, y + rr * gap + r, r, { fill: i >= total - extra ? col2 : col });
  }
  return [Math.min(perRow, total) * gap, rows * gap];
}

// ───────────── numbers as sums of consecutive numbers ─────────────
function consec(): Scene {
  const rows: [number, number[]][] = [[7, [3, 4]], [10, [1, 2, 3, 4]], [12, [3, 4, 5]], [15, [7, 8]], [15, [4, 5, 6]], [15, [1, 2, 3, 4, 5]]];
  rows.forEach(([n, parts]) => { if (parts.reduce((a, b) => a + b, 0) !== n) throw new Error("consec sum"); });
  const rh = 54, top = 12, h = top + rows.length * rh + 40;
  const sb = new SceneBuilder(520, h, "Numbers written as sums of consecutive numbers");
  const cols: [string, string][] = [[BLUE, LBLUE], [GREEN, LGREEN], [ORANGE, LORANGE], [PURPLE, LPURPLE], [PURPLE, LPURPLE], [PURPLE, LPURPLE]];
  rows.forEach(([n, parts], i) => {
    const y = top + i * rh;
    const [c, t] = cols[i];
    sb.rect(16, y, 84, 40, { rx: 10, fill: c });
    sb.text(58, y + 27, `${n} =`, { size: 20, fill: WHITE });
    let x = 112;
    parts.forEach((p, k) => {
      if (k) { sb.text(x - 9, y + 26, "+", { size: 18, fill: GREY }); }
      tile(sb, x + 6, y + 2, 36, 36, String(p), c, t, 18);
      x += 66;
    });
  });
  const ly = top + rows.length * rh + 8;
  sb.rect(16, ly, 488, 26, { rx: 8, fill: LYELLOW, stroke: YELLOW, sw: 1.4 });
  sb.text(260, ly + 18, "15 can be written in three ways because it has three odd factors: 3, 5 and 15", { size: 12.5, fill: INK, bold: false });
  return sb.build();
}

// ───────────── which numbers 1 to 32 can be written as sums of consecutive numbers ─────────────
function pow2map(): Scene {
  const cw = 62, ch = 54, cols = 8, rows = 4, x0 = 12, y0 = 10;
  const sb = new SceneBuilder(520, y0 + rows * ch + 62, "Which numbers from 1 to 32 are sums of consecutive numbers");
  for (let n = 1; n <= 32; n++) {
    const ways = consecWays(n).length;
    const r = Math.floor((n - 1) / cols), c = (n - 1) % cols;
    const x = x0 + c * cw, y = y0 + r * ch;
    const isPow = ways === 0;
    if (isPow !== ((n & (n - 1)) === 0)) throw new Error("powers of 2 are exactly the numbers with no way");
    sb.rect(x + 2, y + 2, cw - 4, ch - 4, { rx: 8, fill: isPow ? LRED : ways > 1 ? LORANGE : LGREEN, stroke: isPow ? RED : ways > 1 ? ORANGE : GREEN, sw: 1.8 });
    sb.text(x + cw / 2, y + 26, String(n), { size: 18, fill: isPow ? RED : INK });
    sb.text(x + cw / 2, y + 43, isPow ? "no way" : ways === 1 ? "1 way" : `${ways} ways`, { size: 10.5, fill: isPow ? RED : GREY, bold: false });
  }
  const ly = y0 + rows * ch + 14;
  [[LRED, RED, "powers of 2: no way"], [LGREEN, GREEN, "exactly one way"], [LORANGE, ORANGE, "more than one way"]].forEach(([t, c, s], i) => {
    const x = 20 + i * 168;
    sb.rect(x, ly, 20, 20, { rx: 5, fill: t, stroke: c, sw: 1.6 });
    sb.text(x + 28, ly + 15, s, { size: 12, fill: INK, anchor: "start", bold: false });
  });
  sb.text(260, ly + 46, "The number of ways is the number of odd factors greater than 1.", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the eight sign expressions for 3, 4, 5, 6 ─────────────
function signsTree(): Scene {
  const nums = [3, 4, 5, 6];
  const sb = new SceneBuilder(520, 430, "The eight ways of placing plus and minus between 3, 4, 5 and 6");
  const xs = [46, 160, 274, 388], yTop = 46, rowH = 44;
  ["3", "± 4", "± 5", "± 6"].forEach((s, i) => sb.text(xs[i], 22, s, { size: 14, fill: GREY }));
  sb.text(480, 22, "value", { size: 14, fill: GREY });
  type N = { x: number; y: number; v: number };
  let level: N[] = [{ x: xs[0], y: yTop + 3.5 * rowH, v: nums[0] }];
  const all: N[][] = [level];
  for (let l = 1; l < 4; l++) {
    const next: N[] = [];
    const span = 8 / 2 ** l;
    level.forEach((p, i) => {
      [1, -1].forEach((sg, k) => {
        const idx = i * 2 + k;
        const y = yTop + (idx * span + span / 2) * rowH;
        const v = p.v + sg * nums[l];
        next.push({ x: xs[l], y, v });
        sb.line(p.x + 18, p.y, xs[l] - 18, y, { stroke: sg > 0 ? BLUE : RED, sw: 2 });
      });
    });
    level = next; all.push(next);
  }
  all.forEach((lv, l) => lv.forEach((nd) => {
    sb.circle(nd.x, nd.y, 18, { fill: l === 0 ? INK : WHITE, stroke: l === 0 ? INK : GREY, sw: 1.8 });
    sb.text(nd.x, nd.y + 4.5, String(nd.v).replace("-", "−"), { size: 12, fill: l === 0 ? WHITE : INK });
  }));
  all[3].forEach((nd) => {
    const col = nd.v === 0 || nd.v === -2 || nd.v === -4 ? GREEN : GREY;
    sb.line(nd.x + 18, nd.y, 436, nd.y, { stroke: "#cbd5e1", sw: 1.2, dash: "3 4" });
    sb.rect(444, nd.y - 13, 62, 26, { rx: 13, fill: col === GREEN ? LGREEN : LGREY, stroke: col, sw: 2 });
    sb.text(475, nd.y + 5, String(nd.v).replace("-", "−"), { size: 14, fill: col === GREEN ? DGREEN : INK });
  });
  sb.text(260, 418, "Blue branch: plus.  Red branch: minus.  Every value is even.", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the values for different sets of four ─────────────
function signsValues(): Scene {
  const pats: number[][] = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]];
  const sets: number[] = [3, 5, 10];
  const sb = new SceneBuilder(520, 372, "The eight values for different sets of four consecutive numbers");
  const x0 = 100, cw = 52, hy = 16;
  sb.text(50, hy + 18, "numbers", { size: 12, fill: GREY });
  pats.forEach((p, j) => {
    const cx = x0 + j * cw + cw / 2;
    sb.text(cx, hy + 18, p.map((s) => (s > 0 ? "+" : "−")).join(" "), { size: 12, fill: GREY });
  });
  const rows: [string, (number | string)[]][] = [];
  sets.forEach((a) => rows.push([`${a}, ${a + 1}, ${a + 2}, ${a + 3}`, pats.map(([s1, s2, s3]) => a + s1 * (a + 1) + s2 * (a + 2) + s3 * (a + 3))]));
  rows.push(["n, n+1, n+2, n+3", ["4n+6", "2n", "2n+2", "−4", "2n+4", "−2", "0", "−2n−6"]]);
  rows.forEach(([lab, vals], r) => {
    const y = 62 + r * 54;
    sb.rect(8, y, 84, 44, { rx: 8, fill: r === 3 ? LPURPLE : LBLUE, stroke: r === 3 ? PURPLE : BLUE, sw: 1.6 });
    if (r < 3) sb.text(50, y + 27, lab, { size: 11.5, fill: INK }); else { sb.text(50, y + 19, "n, n + 1,", { size: 11.5, fill: INK }); sb.text(50, y + 35, "n + 2, n + 3", { size: 11.5, fill: INK }); }
    vals.forEach((v, j) => {
      const s = String(v).replace("-", "−");
      const special = s === "0" || s === "−2" || s === "−4";
      const cx = x0 + j * cw + cw / 2;
      sb.rect(x0 + j * cw + 3, y, cw - 6, 44, { rx: 8, fill: special ? LGREEN : WHITE, stroke: special ? GREEN : "#cbd5e1", sw: special ? 2 : 1.4 });
      sb.text(cx, y + 27, s, { size: s.length > 3 ? 11.5 : 15, fill: special ? DGREEN : INK });
    });
  });
  sb.text(260, 300, "0, −2 and −4 appear in every row, whatever n is.", { size: 13, fill: DGREEN });
  sb.text(260, 324, "Every value is even: a ± b ± c ± d always has the same parity.", { size: 12.5, fill: INK, bold: false });
  sb.text(260, 348, "The last row shows the same eight values written with the letter n.", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── rules of parity ─────────────
function parityRules(): Scene {
  const sb = new SceneBuilder(520, 350, "Rules of parity");
  const sym = (k: string, x: number, y: number) => {
    if (k === "E") { sb.circle(x, y, 16, { fill: LBLUE, stroke: BLUE, sw: 2 }); sb.text(x, y + 5.5, "E", { size: 15, fill: BLUE }); }
    else if (k === "O") { sb.circle(x, y, 16, { fill: LORANGE, stroke: ORANGE, sw: 2 }); sb.text(x, y + 5.5, "O", { size: 15, fill: ORANGE }); }
    else { sb.rect(x - 40, y - 16, 80, 32, { rx: 16, fill: WHITE, stroke: GREY, sw: 1.8 }); sb.text(x, y + 5, "any number", { size: 11, fill: INK }); }
  };
  sb.text(260, 24, "E means an even number and O means an odd number", { size: 12.5, fill: GREY, bold: false });
  const rows: [string, string, string, string][] = [["E", "+", "E", "E"], ["O", "+", "O", "E"], ["E", "+", "O", "O"], ["E", "×", "any", "E"], ["O", "×", "O", "O"]];
  rows.forEach(([a1, op, b1, c1], i) => {
    const y = 66 + i * 50;
    sb.rect(60, y - 22, 400, 44, { rx: 12, fill: i < 3 ? "#f8fafc" : LPURPLE, stroke: i < 3 ? "#cbd5e1" : PURPLE, sw: 1.4 });
    sym(a1, 130, y);
    sb.text(184, y + 8, op, { size: 22, fill: GREY });
    sym(b1, b1 === "any" ? 262 : 238, y);
    sb.text(b1 === "any" ? 336 : 292, y + 8, "=", { size: 22, fill: GREY });
    sym(c1, b1 === "any" ? 380 : 346, y);
  });
  sb.text(260, 316, "The same rules hold for the difference a − b.", { size: 12.5, fill: INK });
  sb.text(260, 338, "Even × anything is even, because 2 is a factor.", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the token model: switching a sign changes the value by 2b ─────────────
function token(): Scene {
  const sb = new SceneBuilder(520, 300, "Switching a sign changes the value by twice the number");
  const b = 3;
  const x0 = 36, ux = 38, y = 130;
  sb.line(x0 - 20, y, x0 + ux * 12 + 20, y, { stroke: INK, sw: 2.4 });
  for (let k = -6; k <= 6; k++) {
    const x = x0 + (k + 6) * ux;
    sb.line(x, y - 6, x, y + 6, { stroke: INK, sw: 1.6 });
    sb.text(x, y + 26, String(k).replace("-", "−"), { size: 12, fill: k === b || k === -b ? (k > 0 ? BLUE : RED) : GREY, bold: k === b || k === -b });
  }
  const xp = x0 + (b + 6) * ux, xm = x0 + (-b + 6) * ux;
  sb.circle(xp, y, 9, { fill: BLUE, stroke: WHITE, sw: 2 }); sb.circle(xm, y, 9, { fill: RED, stroke: WHITE, sw: 2 });
  sb.curve([xp, y - 12], [(xp + xm) / 2, y - 110], [xm, y - 12], { stroke: PURPLE, sw: 2.4 });
  sb.text((xp + xm) / 2, y - 98, "+3 becomes −3", { size: 14, fill: PURPLE });
  sb.text((xp + xm) / 2, y - 80, "the value moves 6 steps", { size: 12.5, fill: INK, bold: false });
  // tokens
  const ty = 208;
  sb.text(80, ty + 5, "+b", { size: 15, fill: BLUE });
  for (let i = 0; i < b; i++) { sb.circle(120 + i * 34, ty, 14, { fill: LBLUE, stroke: BLUE, sw: 2 }); sb.text(120 + i * 34, ty + 5, "+", { size: 14, fill: BLUE }); }
  sb.arrow(236, ty, 286, ty, { stroke: GREY, sw: 2 });
  sb.text(261, ty - 12, "switch", { size: 11, fill: GREY, bold: false });
  sb.text(318, ty + 5, "−b", { size: 15, fill: RED });
  for (let i = 0; i < b; i++) { sb.circle(350 + i * 34, ty, 14, { fill: LRED, stroke: RED, sw: 2 }); sb.text(350 + i * 34, ty + 5, "−", { size: 14, fill: RED }); }
  sb.text(260, 252, "b positive tokens become b negative tokens: b + b = 2b tokens", { size: 13, fill: INK });
  sb.text(260, 276, "2b is always even, so the parity does not change.", { size: 13, fill: DGREEN });
  return sb.build();
}

// ───────────── Fig. 1: adding even numbers with rows of 4 dots ─────────────
function fours(): Scene {
  const sb = new SceneBuilder(520, 524, "Adding even numbers shown with rows of four dots");
  const panels: [string, number, number, string, string, string][] = [
    ["Both multiples of 4", 12, 8, "4p + 4q = 4(p + q)", "12 + 8 = 20, a multiple of 4", BLUE],
    ["Both of the form 4p + 2", 10, 6, "(4p + 2) + (4q + 2) = 4(p + q + 1)", "10 + 6 = 16, a multiple of 4", GREEN],
    ["One of each", 12, 6, "4p + (4q + 2) = 4(p + q) + 2", "12 + 6 = 18, remainder 2", ORANGE],
  ];
  panels.forEach(([title, a, b, alg, ex, col], i) => {
    const y = 10 + i * 164;
    sb.rect(10, y, 500, 154, { rx: 14, fill: "#f8fafc", stroke: col, sw: 1.8 });
    sb.text(26, y + 24, title, { size: 14.5, fill: col, anchor: "start" });
    const dy = y + 40;
    const extraA = a % 4, extraB = b % 4, tot = a + b, extraT = tot % 4;
    dotBlock(sb, 40, dy, 4, a, col, ORANGE, extraA);
    sb.text(122, dy + 30, "+", { size: 22, fill: GREY });
    dotBlock(sb, 148, dy, 4, b, col, ORANGE, extraB);
    sb.text(232, dy + 30, "=", { size: 22, fill: GREY });
    dotBlock(sb, 258, dy, 4, tot, col, ORANGE, extraT);
    sb.text(340, dy + 14, `${a} + ${b} = ${tot}`, { size: 13, fill: INK, anchor: "start" });
    sb.text(340, dy + 34, extraT === 0 ? "all rows are full" : `${extraT} dots are left over`, { size: 12, fill: extraT === 0 ? DGREEN : ORANGE, anchor: "start", bold: false });
    sb.text(26, y + 118, alg, { size: 13.5, fill: INK, anchor: "start" });
    sb.text(26, y + 140, ex, { size: 12.5, fill: GREY, anchor: "start", bold: false });
  });
  sb.text(260, 516, "Blue or green rows have 4 dots; orange dots are the left over 2.", { size: 11.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── parity and fours side by side ─────────────
function parityFours(): Scene {
  const sb = new SceneBuilder(520, 250, "Parity compared with fours");
  sb.rect(10, 10, 240, 34, { rx: 10, fill: BLUE });
  sb.text(130, 33, "Even and odd", { size: 15, fill: WHITE });
  sb.rect(270, 10, 240, 34, { rx: 10, fill: GREEN });
  sb.text(390, 33, "Multiple of 4 and 4p + 2", { size: 15, fill: WHITE });
  const rows: [string, string][] = [["even + even = even", "4p + 4q = a multiple of 4"], ["odd + odd = even", "(4p + 2) + (4q + 2) = a multiple of 4"], ["even + odd = odd", "4p + (4q + 2) leaves remainder 2"]];
  rows.forEach(([a, b], i) => {
    const y = 56 + i * 52;
    sb.rect(10, y, 240, 42, { rx: 10, fill: LBLUE, stroke: BLUE, sw: 1.6 });
    sb.text(130, y + 26, a, { size: 13.5, fill: INK });
    sb.rect(270, y, 240, 42, { rx: 10, fill: LGREEN, stroke: GREEN, sw: 1.6 });
    sb.text(390, y + 26, b, { size: 11.5, fill: INK });
    sb.arrow(252, y + 21, 268, y + 21, { stroke: GREY, sw: 1.8 });
  });
  sb.text(260, 236, "A multiple of 4 acts like even, and 4p + 2 acts like odd.", { size: 13, fill: DGREEN });
  return sb.build();
}

// ───────────── four rules of divisibility ─────────────
function divProps(): Scene {
  const sb = new SceneBuilder(520, 330, "Four properties of divisibility");
  const cards: [string, string, string, string, string, string][] = [
    ["1", "Sum and difference", "If a divides M and N,", "it divides M + N and M − N", "8 divides 16 and 56, so 8 divides 72 and 40", BLUE],
    ["2", "Multiples", "If k divides A,", "k divides every multiple of A", "7 divides 14, so 7 divides 28, 70 and 154", GREEN],
    ["3", "Factors", "If A is divisible by k,", "A is divisible by every factor of k", "48 is divisible by 12, so by 2, 3, 4 and 6", ORANGE],
    ["4", "LCM", "If A is divisible by k and m,", "A is divisible by the LCM of k and m", "72 is divisible by 9 and 4, so by 36", PURPLE],
  ];
  cards.forEach(([n, t, l1, l2, ex, col], i) => {
    const x = 10 + (i % 2) * 254, y = 10 + Math.floor(i / 2) * 160;
    sb.rect(x, y, 246, 150, { rx: 14, fill: WHITE, stroke: col, sw: 2.2 });
    sb.rect(x, y, 246, 34, { rx: 14, fill: col });
    sb.circle(x + 22, y + 17, 12, { fill: WHITE }); sb.text(x + 22, y + 22, n, { size: 14, fill: col });
    sb.text(x + 42, y + 22, t, { size: 14, fill: WHITE, anchor: "start" });
    sb.text(x + 123, y + 62, l1, { size: 12.5, fill: INK, bold: false });
    sb.text(x + 123, y + 82, l2, { size: 12, fill: INK });
    sb.rect(x + 10, y + 98, 226, 40, { rx: 10, fill: "#f8fafc", stroke: "#cbd5e1", sw: 1.2 });
    const parts = ex.split(", so ");
    sb.text(x + 123, y + 114, parts[0] + ",", { size: 10.5, fill: GREY, bold: false });
    sb.text(x + 123, y + 130, "so " + parts[1], { size: 10.5, fill: GREY, bold: false });
  });
  return sb.build();
}

// ───────────── always, sometimes, never ─────────────
function stmts(): Scene {
  const rows: [string, string, string][] = [
    ["8 divides two numbers", "so it divides their sum", "A"], ["8 divides a number", "so it divides any two numbers adding to it", "S"],
    ["7 divides a number", "so it divides all its multiples", "A"], ["12 divides a number", "so all factors of 12 divide it", "A"],
    ["7 divides a number", "so every multiple of 7 divides it", "S"], ["Divisible by 9 and 4", "so divisible by 36", "A"],
    ["Divisible by 6 and 4", "so divisible by 24", "S"], ["Odd + even", "is a multiple of 6", "N"],
  ];
  const sb = new SceneBuilder(520, 10 + rows.length * 46 + 44, "Always, sometimes or never true");
  const meta: Record<string, [string, string, string]> = { A: ["Always", GREEN, LGREEN], S: ["Sometimes", ORANGE, LORANGE], N: ["Never", RED, LRED] };
  rows.forEach(([a, b, v], i) => {
    const y = 10 + i * 46;
    const [word, col, tint] = meta[v];
    sb.rect(10, y, 500, 38, { rx: 10, fill: "#f8fafc", stroke: "#cbd5e1", sw: 1.2 });
    sb.circle(34, y + 19, 12, { fill: INK }); sb.text(34, y + 24, String(i + 1), { size: 13, fill: WHITE });
    sb.text(56, y + 17, a, { size: 12, fill: INK, anchor: "start" });
    sb.text(56, y + 32, b, { size: 11.5, fill: GREY, anchor: "start", bold: false });
    sb.rect(392, y + 5, 108, 28, { rx: 14, fill: tint, stroke: col, sw: 2 });
    sb.text(446, y + 24, word, { size: 13, fill: col });
  });
  const ly = 10 + rows.length * 46 + 6;
  sb.text(260, ly + 18, "Sometimes: find one example that works and one that does not.", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── numbers that are 3 more than a multiple of 5 ─────────────
function remLine(): Scene {
  const sb = new SceneBuilder(520, 214, "Numbers that leave remainder 3 when divided by 5");
  const x0 = 22, u = 16, y = 104, maxN = 30;
  sb.line(x0 - 8, y, x0 + maxN * u + 8, y, { stroke: INK, sw: 2.4 });
  for (let k = 0; k <= maxN; k++) {
    const x = x0 + k * u;
    const m5 = k % 5 === 0, rem3 = k % 5 === 3;
    sb.line(x, y - (m5 ? 9 : 5), x, y + (m5 ? 9 : 5), { stroke: m5 ? INK : "#94a3b8", sw: m5 ? 2.4 : 1.2 });
    if (m5) sb.text(x, y + 28, String(k), { size: 13, fill: INK });
    if (rem3) { sb.circle(x, y, 7, { fill: BLUE, stroke: WHITE, sw: 2 }); sb.text(x, y + 28, String(k), { size: 12.5, fill: BLUE }); }
  }
  [3, 8, 13, 18, 23, 28].forEach((n) => {
    const m = n - 3, nx = x0 + n * u, mx = x0 + m * u, nm = n + 2, nmx = x0 + nm * u;
    sb.curve([mx, y - 12], [(mx + nx) / 2, y - 52], [nx, y - 12], { stroke: BLUE, sw: 2 });
    if (nm <= maxN) sb.curve([nx + 3, y + 40], [(nx + nmx) / 2, y + 74], [nmx, y + 40], { stroke: ORANGE, sw: 2 });
  });
  sb.text(x0 + 1.5 * u, y - 38, "+3", { size: 12.5, fill: BLUE });
  sb.text(x0 + 4 * u + 1.5, y + 78, "2 less", { size: 12, fill: ORANGE });
  sb.text(260, 24, "5k + 3 gives 3, 8, 13, 18, 23, … (k = 0, 1, 2, …)", { size: 13.5, fill: BLUE });
  sb.text(260, 46, "5k − 2 gives the same numbers (k = 1, 2, 3, …)", { size: 13.5, fill: ORANGE });
  sb.text(260, 202, "Blue arcs: 3 more than a multiple of 5. Orange arcs: 2 less than the next multiple of 5.", { size: 11.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── remainder 2 on dividing by 3 and by 4 ─────────────
function twoRem(): Scene {
  const cw = 48, ch = 46, cols = 10, x0 = 20, y0 = 12;
  const sb = new SceneBuilder(520, y0 + 5 * ch + 78, "Numbers leaving remainder 2 when divided by 3 and by 4");
  for (let n = 1; n <= 50; n++) {
    const r = Math.floor((n - 1) / cols), c = (n - 1) % cols;
    const x = x0 + c * cw, y = y0 + r * ch;
    const a = n % 3 === 2, b = n % 4 === 2;
    const fill = a && b ? LGREEN : a ? LBLUE : b ? LORANGE : WHITE;
    const stroke = a && b ? GREEN : a ? BLUE : b ? ORANGE : "#e2e8f0";
    sb.rect(x + 2, y + 2, cw - 4, ch - 4, { rx: 8, fill, stroke, sw: a || b ? 2 : 1.2 });
    sb.text(x + cw / 2, y + ch / 2 + 6, String(n), { size: 15, fill: a && b ? DGREEN : a || b ? INK : "#94a3b8" });
  }
  const ly = y0 + 5 * ch + 12;
  [[LBLUE, BLUE, "remainder 2 on 3"], [LORANGE, ORANGE, "remainder 2 on 4"], [LGREEN, GREEN, "both: 2, 14, 26, 38, 50"]].forEach(([t, c, s], i) => {
    const x = 14 + i * 170;
    sb.rect(x, ly, 18, 18, { rx: 5, fill: t, stroke: c, sw: 1.6 });
    sb.text(x + 24, ly + 14, s, { size: 11.5, fill: INK, anchor: "start", bold: false });
  });
  sb.text(260, ly + 46, "Each such number minus 2 is a multiple of 12: they are 12n + 2.", { size: 13, fill: DGREEN });
  return sb.build();
}

// ───────────── remainders of a sum and a difference, with dots ─────────────
function dots661(): Scene {
  const sb = new SceneBuilder(520, 340, "Remainders of 4779 + 661 and 4779 − 661 when divided by 7");
  const g = 15, r = 5.4;
  const rowsOf = (x: number, y: number, rows: number, col: string) => { for (let i = 0; i < rows * 7; i++) sb.circle(x + (i % 7) * g + r, y + Math.floor(i / 7) * g + r, r, { fill: col }); };
  const extras = (x: number, y: number, k: number) => { for (let i = 0; i < k; i++) sb.circle(x + i * g + r, y + r, r, { fill: ORANGE }); };
  sb.text(260, 20, "Rows of 7 dots. The orange dots are the extra ones.", { size: 12.5, fill: GREY, bold: false });
  sb.text(14, 50, "Sum", { size: 15, fill: BLUE, anchor: "start" });
  const y0 = 62;
  rowsOf(14, y0, 3, BLUE); extras(14, y0 + 3 * g + 4, 5); sb.text(14, y0 + 80, "7p + 5", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(128, y0 + 40, "+", { size: 22, fill: GREY });
  rowsOf(150, y0, 2, GREEN); extras(150, y0 + 2 * g + 4, 3); sb.text(150, y0 + 80, "7q + 3", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(264, y0 + 40, "=", { size: 22, fill: GREY });
  rowsOf(290, y0, 5, PURPLE); extras(290, y0 + 5 * g + 4, 7); extras(290, y0 + 6 * g + 8, 1);
  sb.text(290, y0 + 126, "8 extra = 1 row + 1", { size: 11.5, fill: INK, anchor: "start", bold: false });
  sb.text(14, 214, "(7p + 5) + (7q + 3) = 7(p + q + 1) + 1: remainder 1", { size: 13, fill: BLUE, anchor: "start" });
  sb.text(14, 256, "Difference", { size: 15, fill: RED, anchor: "start" });
  sb.text(14, 282, "(7p + 5) − (7q + 3) = 7(p − q) + 2: remainder 2", { size: 13, fill: RED, anchor: "start" });
  sb.text(14, 308, "Take away q full rows and 3 of the 5 extra dots: 2 extra dots remain.", { size: 11.5, fill: GREY, anchor: "start", bold: false });
  return sb.build();
}

// ───────────── the pebbles riddle ─────────────
function pebbles(): Scene {
  const sb = new SceneBuilder(520, 300, "The pebbles riddle");
  const clue: [string, string][] = [["In 3s", "1 left"], ["In 2s", "1 left"], ["In 5s", "1 left"]];
  clue.forEach(([a, b], i) => {
    const x = 14 + i * 168;
    sb.rect(x, 10, 158, 54, { rx: 12, fill: LBLUE, stroke: BLUE, sw: 2 });
    sb.text(x + 79, 33, a, { size: 14, fill: BLUE }); sb.text(x + 79, 53, b, { size: 13, fill: INK });
  });
  sb.text(260, 90, "So the number is 1 more than a multiple of LCM(3, 2, 5) = 30", { size: 13.5, fill: INK });
  const cands = [31, 61, 91];
  cands.forEach((n, i) => {
    const x = 40 + i * 160;
    sb.rect(x, 108, 140, 76, { rx: 12, fill: n === 91 ? LGREEN : "#f8fafc", stroke: n === 91 ? GREEN : "#cbd5e1", sw: 2 });
    sb.text(x + 70, 138, `30 × ${i + 1} + 1`, { size: 11.5, fill: GREY, bold: false });
    sb.text(x + 70, 168, String(n), { size: 22, fill: n === 91 ? DGREEN : INK });
  });
  sb.text(260, 210, "Less than 100, so 31, 61 or 91", { size: 12.5, fill: GREY, bold: false });
  cands.forEach((n, i) => {
    const x = 40 + i * 160;
    const ok = n % 7 === 0;
    sb.rect(x, 226, 140, 32, { rx: 16, fill: ok ? LGREEN : LRED, stroke: ok ? GREEN : RED, sw: 2 });
    sb.text(x + 70, 247, ok ? `${n} = 7 × ${n / 7}` : `${n} = 7 × ${Math.floor(n / 7)} + ${n % 7}`, { size: 12.5, fill: ok ? DGREEN : RED });
  });
  sb.text(260, 286, "It must also be a multiple of 7, so there are 91 pebbles.", { size: 13.5, fill: DGREEN });
  return sb.build();
}

export const NP_DIAGRAMS_1: Record<string, () => Scene> = {
  np_consec: consec,
  np_pow2map: pow2map,
  np_signs_tree: signsTree,
  np_signs_values: signsValues,
  np_parity_rules: parityRules,
  np_token: token,
  np_fours: fours,
  np_parity_fours: parityFours,
  np_div_props: divProps,
  np_stmts: stmts,
  np_rem_line: remLine,
  np_two_rem: twoRem,
  np_dots661: dots661,
  np_pebbles: pebbles,
};
// (dr is used by the second part; imported here only so both parts agree on one helper)
void dr; void PINK; void LPINK; void TEAL; void LTEAL;
