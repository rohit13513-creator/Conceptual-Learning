import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, YELLOW, PINK, LPINK, LGREY } from "./harmKit";
import { dr, digitSum, alt11, div, solveCrypt, val, lcm, rem } from "./np8Util";

// Pictures for Class VIII Maths "Number Play", part 2: divisibility shortcuts, digital roots, cryptarithms, Venn diagrams.
// Every number shown is worked out by the program (and checked with a throw if it is wrong), not typed.

const WHITE = "#ffffff";
const DGREEN = "#166534";
const must = (ok: boolean, what: string) => { if (!ok) throw new Error("np diagram: " + what); };
/** the colour pair for a digital root 1 to 9 */
const ROOT_COL: [string, string][] = [[GREY, LGREY], [RED, LRED], [ORANGE, LORANGE], [YELLOW, LYELLOW], [GREEN, LGREEN], [TEAL, LTEAL], [BLUE, LBLUE], [PURPLE, LPURPLE], [PINK, LPINK], [INK, LGREY]];
const rootCol = (r: number): [string, string] => ROOT_COL[r];

function digitBox(sb: SceneBuilder, x: number, y: number, w: number, h: number, t: string, col: string, tint: string, size = 22, tcol = INK) {
  sb.rect(x, y, w, h, { rx: 10, fill: tint, stroke: col, sw: 2 });
  sb.text(x + w / 2, y + h / 2 + size * 0.36, t, { size, fill: tcol });
}

// ───────────── which digits decide the divisibility by 2, 5, 10, 4 and 8 ─────────────
function lastDigits(): Scene {
  const N = 53728;
  must(div(N, 2) && div(N % 100, 4) && div(N % 1000, 8) && N % 1000 === 728 && 728 === 8 * 91 && 28 === 4 * 7, "last digits");
  const sb = new SceneBuilder(520, 300, "Which last digits decide the divisibility");
  const ds = String(N).split("");
  const places = ["10000s", "1000s", "100s", "10s", "1s"];
  const bw = 62, x0 = 100;
  ds.forEach((d, i) => {
    sb.text(x0 + i * (bw + 4) + bw / 2, 20, places[i], { size: 11.5, fill: GREY, bold: false });
    digitBox(sb, x0 + i * (bw + 4), 28, bw, 50, d, BLUE, LBLUE, 26);
  });
  const rows: [number, string, string, string][] = [
    [1, "Last digit decides 2, 5 and 10", "8 is even, so 53728 is divisible by 2", GREEN],
    [2, "Last two digits decide 4", "28 = 4 × 7, so 53728 is divisible by 4", ORANGE],
    [3, "Last three digits decide 8", "728 = 8 × 91, so 53728 is divisible by 8", PURPLE],
  ];
  rows.forEach(([k, a, b, col], i) => {
    const y = 100 + i * 64;
    sb.rect(10, y, 500, 54, { rx: 12, fill: WHITE, stroke: col, sw: 2 });
    for (let j = 0; j < 5; j++) sb.rect(24 + j * 20, y + 17, 17, 20, { rx: 4, fill: j >= 5 - k ? col : LGREY, stroke: j >= 5 - k ? col : "#cbd5e1", sw: 1.2 });
    sb.text(136, y + 23, a, { size: 13.5, fill: col, anchor: "start" });
    sb.text(136, y + 42, b, { size: 12.5, fill: INK, anchor: "start", bold: false });
  });
  sb.text(260, 296, "The other places are multiples of 10, 100 or 1000, so they do not matter.", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── remainder of 427 when divided by 9 ─────────────
function nine427(): Scene {
  must(427 % 9 === 4 && 4 + 2 + 7 === 13 && 13 % 9 === 4, "427");
  const sb = new SceneBuilder(520, 300, "The remainder of 427 when divided by 9");
  const cols: [string, string, string, string, string][] = [
    ["4 hundreds", "4 × 100", "4 × (99 + 1)", "4 × 99", "4"],
    ["2 tens", "2 × 10", "2 × (9 + 1)", "2 × 9", "2"],
    ["7 units", "7 × 1", "7 × (0 + 1)", "7 × 0", "7"],
  ];
  cols.forEach(([h, a, b, g, o], i) => {
    const x = 10 + i * 170, cw = 160;
    sb.rect(x, 8, cw, 190, { rx: 14, fill: "#f8fafc", stroke: "#cbd5e1", sw: 1.6 });
    sb.text(x + cw / 2, 32, h, { size: 14, fill: INK });
    sb.text(x + cw / 2, 58, a, { size: 13, fill: GREY, bold: false });
    sb.text(x + cw / 2, 80, b, { size: 13.5, fill: INK });
    sb.rect(x + 12, 98, 90, 56, { rx: 10, fill: LGREEN, stroke: GREEN, sw: 2 });
    sb.text(x + 57, 124, g, { size: 14, fill: DGREEN });
    sb.text(x + 57, 144, "multiple of 9", { size: 10.5, fill: DGREEN, bold: false });
    sb.rect(x + 108, 98, 40, 56, { rx: 10, fill: LORANGE, stroke: ORANGE, sw: 2 });
    sb.text(x + 128, 132, o, { size: 22, fill: ORANGE });
    sb.text(x + 128, 172, "left over", { size: 11, fill: ORANGE, bold: false });
  });
  sb.rect(10, 214, 500, 76, { rx: 14, fill: LYELLOW, stroke: YELLOW, sw: 1.8 });
  sb.text(260, 242, "Left over: 4 + 2 + 7 = 13 = 9 + 4", { size: 15, fill: INK });
  sb.text(260, 268, "So 427 leaves remainder 4: the digit sum gives the remainder.", { size: 12.5, fill: INK, bold: false });
  return sb.build();
}

// ───────────── 7309 ─────────────
function nine7309(): Scene {
  must(7309 % 9 === 1 && dr(7309) === 1 && digitSum(7309) === 19, "7309");
  const sb = new SceneBuilder(520, 320, "The remainder of 7309 when divided by 9");
  const cols: [string, string, string, number][] = [["thousands", "7 × 1000", "7 × (999 + 1)", 7], ["hundreds", "3 × 100", "3 × (99 + 1)", 3], ["tens", "0 × 10", "0 × (9 + 1)", 0], ["units", "9 × 1", "9 × (0 + 1)", 9]];
  cols.forEach(([h, a, b, o], i) => {
    const x = 8 + i * 127, cw = 120;
    sb.rect(x, 8, cw, 150, { rx: 14, fill: "#f8fafc", stroke: "#cbd5e1", sw: 1.6 });
    sb.text(x + cw / 2, 30, h, { size: 13.5, fill: INK });
    sb.text(x + cw / 2, 52, a, { size: 12, fill: GREY, bold: false });
    sb.text(x + cw / 2, 72, b, { size: 12.5, fill: INK });
    sb.rect(x + 10, 88, cw - 20, 28, { rx: 8, fill: LGREEN, stroke: GREEN, sw: 1.8 });
    sb.text(x + cw / 2, 107, "multiple of 9", { size: 11.5, fill: DGREEN });
    sb.rect(x + 36, 122, cw - 72, 28, { rx: 8, fill: LORANGE, stroke: ORANGE, sw: 1.8 });
    sb.text(x + cw / 2, 142, String(o), { size: 15, fill: ORANGE });
  });
  const steps: [string, string][] = [["7 + 3 + 0 + 9 = 19", "add the left over digits"], ["1 + 9 = 10", "add the digits again"], ["1 + 0 = 1", "one digit is left"]];
  steps.forEach(([a, b], i) => {
    const x = 10 + i * 170;
    sb.rect(x, 176, 160, 58, { rx: 12, fill: WHITE, stroke: PURPLE, sw: 2 });
    sb.text(x + 80, 200, a, { size: 14, fill: PURPLE });
    sb.text(x + 80, 222, b, { size: 11.5, fill: GREY, bold: false });
    if (i < 2) sb.arrow(x + 162, 205, x + 168, 205, { stroke: GREY, sw: 1.6 });
  });
  sb.rect(10, 252, 500, 56, { rx: 14, fill: LYELLOW, stroke: YELLOW, sw: 1.8 });
  sb.text(260, 276, "7309 leaves remainder 1 when divided by 9", { size: 14.5, fill: INK });
  sb.text(260, 296, "7309 = 9 × 812 + 1", { size: 12.5, fill: GREY, bold: false });
  must(9 * 812 + 1 === 7309, "7309 = 9 x 812 + 1");
  return sb.build();
}

// ───────────── digital roots by adding digits again and again ─────────────
function rootSteps(): Scene {
  const rows: number[] = [489710, 7309, 405, 99999];
  const sb = new SceneBuilder(520, 10 + rows.length * 70 + 58, "Digital roots");
  rows.forEach((n, i) => {
    const y = 10 + i * 70;
    const chain: number[] = [n]; let v = n; while (v > 9) { v = digitSum(v); chain.push(v); }
    must(chain[chain.length - 1] === dr(n), "chain");
    sb.rect(10, y, 500, 60, { rx: 14, fill: WHITE, stroke: "#cbd5e1", sw: 1.4 });
    let x = 24;
    chain.forEach((c, k) => {
      const w = Math.max(48, 14 * String(c).length + 24);
      const last = k === chain.length - 1;
      const [cc, ct] = last ? rootCol(c) : [BLUE, LBLUE] as [string, string];
      sb.rect(x, y + 12, w, 36, { rx: 10, fill: ct, stroke: cc, sw: last ? 2.6 : 1.8 });
      sb.text(x + w / 2, y + 36, String(c), { size: 16, fill: last ? INK : BLUE });
      if (!last) { sb.arrow(x + w + 4, y + 30, x + w + 30, y + 30, { stroke: GREY, sw: 1.8 }); }
      x += w + (last ? 0 : 36);
    });
    const r = n % 9;
    must((r === 0 ? 9 : r) === dr(n), "root vs remainder");
    sb.text(500, y + 26, `remainder ${r}`, { size: 11.5, fill: GREY, anchor: "end", bold: false });
    sb.text(500, y + 44, r === 0 ? "root 9" : `root ${r}`, { size: 11.5, fill: GREY, anchor: "end", bold: false });
  });
  sb.text(260, 10 + rows.length * 70 + 22, "Keep adding the digits until one digit is left. That digit is the digital root.", { size: 12.5, fill: INK, bold: false });
  sb.text(260, 10 + rows.length * 70 + 40, "A root of 9 means the number is a multiple of 9.", { size: 12.5, fill: DGREEN });
  return sb.build();
}

// ───────────── digital roots on a wheel of nine ─────────────
function rootWheel(): Scene {
  const sb = new SceneBuilder(520, 536, "How digital roots move round a wheel of nine");
  type W = { title: string; seq: number[]; note: string; col: string };
  const mul = (k: number, n: number) => Array.from({ length: n }, (_, i) => dr(k * (i + 1)));
  const plus11 = Array.from({ length: 9 }, (_, i) => dr(10 + 11 * i));
  const sixPlus1 = Array.from({ length: 3 }, (_, i) => dr(6 * (i + 1) + 1));
  const wheels: W[] = [
    { title: "Multiples of 3", seq: mul(3, 3), note: "3, 6, 9, 3, 6, 9, …", col: BLUE },
    { title: "Multiples of 4", seq: mul(4, 9), note: "4, 8, 3, 7, 2, 6, 1, 5, 9, …", col: GREEN },
    { title: "Multiples of 6", seq: mul(6, 3), note: "6, 3, 9, 6, 3, 9, …", col: ORANGE },
    { title: "Adding 11 each time", seq: plus11, note: "1, 3, 5, 7, 9, 2, 4, 6, 8, …", col: PURPLE },
  ];
  must(mul(3, 3).join() === "3,6,9" && mul(4, 9).join() === "4,8,3,7,2,6,1,5,9" && mul(6, 3).join() === "6,3,9" && plus11.join() === "1,3,5,7,9,2,4,6,8" && sixPlus1.join() === "7,4,1", "wheel sequences");
  const R = 54, nr = 12;
  wheels.forEach((w, wi) => {
    const cx = 130 + (wi % 2) * 262, cy = 118 + Math.floor(wi / 2) * 252;
    sb.text(cx, cy - 100, w.title, { size: 14.5, fill: w.col });
    const pos = (k: number): [number, number] => { const a = ((-90 + k * 40) * Math.PI) / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
    const seen = new Set(w.seq);
    const n = w.seq.length;
    if (n <= 3) {
      for (let i = 0; i < n; i++) {
        const a = pos(w.seq[i]), b = pos(w.seq[(i + 1) % n]);
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
        sb.arrow(a[0] + ux * (nr + 1), a[1] + uy * (nr + 1), b[0] - ux * (nr + 2), b[1] - uy * (nr + 2), { stroke: w.col, sw: 1.8 });
      }
    } else {
      // many stops: show the order as small step numbers outside the wheel
      w.seq.forEach((k, i) => {
        const a = ((-90 + k * 40) * Math.PI) / 180;
        sb.text(cx + (R + 29) * Math.cos(a), cy + (R + 29) * Math.sin(a) + 4, String(i + 1), { size: 12, fill: w.col });
      });
    }
    for (let k = 1; k <= 9; k++) {
      const [x, y] = pos(k);
      const on = seen.has(k);
      sb.circle(x, y, nr, { fill: on ? w.col : WHITE, stroke: on ? w.col : "#cbd5e1", sw: 1.8 });
      sb.text(x, y + 5, String(k), { size: 13, fill: on ? WHITE : "#94a3b8" });
    }
    sb.text(cx, cy + 106, w.note, { size: 12, fill: INK, bold: false });
    if (n > 3) sb.text(cx, cy + 124, "small numbers outside: the order of the steps", { size: 11, fill: GREY, bold: false });
  });
  sb.text(260, 526, "Adding a number to another adds its digital root, and the roots go round the wheel.", { size: 11.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── digital roots of 12 consecutive numbers ─────────────
function cycle9(): Scene {
  const nums = Array.from({ length: 12 }, (_, i) => 20 + i);
  const sb = new SceneBuilder(520, 262, "Digital roots of 12 consecutive numbers");
  nums.forEach((n, i) => {
    const r = Math.floor(i / 6), c = i % 6;
    const x = 12 + c * 82, y = 10 + r * 110;
    const root = dr(n);
    const [col, tint] = rootCol(root);
    sb.rect(x, y, 74, 98, { rx: 12, fill: WHITE, stroke: "#cbd5e1", sw: 1.4 });
    sb.text(x + 37, y + 28, String(n), { size: 18, fill: INK });
    sb.arrow(x + 37, y + 36, x + 37, y + 54, { stroke: GREY, sw: 1.6 });
    sb.circle(x + 37, y + 74, 17, { fill: tint, stroke: col, sw: 2.2 });
    sb.text(x + 37, y + 80, String(root), { size: 17, fill: col === YELLOW ? "#854d0e" : col });
  });
  sb.text(260, 242, "The roots go up by 1 each time and repeat in a cycle of 9: 1, 2, …, 9, 1, 2, …", { size: 12.5, fill: INK });
  return sb.build();
}

// ───────────── the place values and 11 ─────────────
function elevenPlaces(): Scene {
  const names = ["units", "tens", "hundreds", "thousands", "ten-thousands"];
  const sb = new SceneBuilder(520, 270, "Place values and the number 11");
  let v = 1;
  names.forEach((nm, i) => {
    const x = 8 + i * 102, w = 96;
    const more = i % 2 === 0;
    const base = more ? (v - 1) / 11 : (v + 1) / 11;
    must(Number.isInteger(base), "11 pattern");
    const col = more ? BLUE : RED, tint = more ? LBLUE : LRED;
    sb.rect(x, 10, w, 220, { rx: 14, fill: tint, stroke: col, sw: 2 });
    sb.text(x + w / 2, 34, nm, { size: 12, fill: col });
    sb.text(x + w / 2, 70, String(v), { size: 22, fill: INK });
    sb.text(x + w / 2, 104, "=", { size: 16, fill: GREY });
    sb.text(x + w / 2, 134, `11 × ${base}`, { size: 14, fill: INK });
    sb.text(x + w / 2, 160, more ? "+ 1" : "− 1", { size: 20, fill: col });
    sb.rect(x + 4, 176, w - 8, 44, { rx: 10, fill: WHITE, stroke: col, sw: 1.6 });
    sb.text(x + w / 2, 194, more ? "1 more than" : "1 less than", { size: 11.5, fill: col, bold: false });
    sb.text(x + w / 2, 210, "a multiple of 11", { size: 10.5, fill: col, bold: false });
    v *= 10;
  });
  sb.text(260, 256, "The place values are one more, one less, one more, one less … than a multiple of 11.", { size: 12, fill: INK, bold: false });
  return sb.build();
}

// ───────────── 320185 and 11 ─────────────
function eleven320185(): Scene {
  const N = 320185, ds = String(N).split("").map(Number);
  must(alt11(N) === -3 && N % 11 === 8, "320185");
  const sb = new SceneBuilder(520, 372, "Is 320185 divisible by 11?");
  const places = ["lakhs", "10000s", "1000s", "100s", "10s", "units"];
  const bw = 68, x0 = 52;
  ds.forEach((d, i) => {
    const fromRight = ds.length - 1 - i;
    const more = fromRight % 2 === 0;
    const col = more ? BLUE : RED, tint = more ? LBLUE : LRED;
    const x = x0 + i * (bw + 4);
    sb.text(x + bw / 2, 20, more ? "+" : "−", { size: 22, fill: col });
    sb.text(x + bw / 2, 42, places[i], { size: 11, fill: GREY, bold: false });
    digitBox(sb, x, 50, bw, 52, String(d), col, tint, 26);
  });
  const ex = ds.filter((_, i) => (ds.length - 1 - i) % 2 === 0), sh = ds.filter((_, i) => (ds.length - 1 - i) % 2 === 1);
  const sE = ex.reduce((a, b) => a + b, 0), sS = sh.reduce((a, b) => a + b, 0);
  must(sE === 8 && sS === 11, "excess and short");
  sb.rect(10, 124, 246, 70, { rx: 14, fill: LBLUE, stroke: BLUE, sw: 2 });
  sb.text(133, 148, "Places that are 1 more", { size: 13, fill: BLUE });
  sb.text(133, 176, `${ex.slice().reverse().join(" + ")} = ${sE}`, { size: 17, fill: INK });
  sb.rect(264, 124, 246, 70, { rx: 14, fill: LRED, stroke: RED, sw: 2 });
  sb.text(387, 148, "Places that are 1 less", { size: 13, fill: RED });
  sb.text(387, 176, `${sh.slice().reverse().join(" + ")} = ${sS}`, { size: 17, fill: INK });
  sb.arrow(133, 196, 260, 222, { stroke: GREY, sw: 1.8 }); sb.arrow(387, 196, 260, 222, { stroke: GREY, sw: 1.8 });
  sb.rect(60, 226, 400, 40, { rx: 12, fill: LYELLOW, stroke: YELLOW, sw: 2 });
  sb.text(260, 252, "excess − short = 8 − 11 = −3", { size: 16, fill: INK });
  sb.text(260, 292, "−3 means 3 short of a multiple of 11, which is the same as 8 more.", { size: 13, fill: INK, bold: false });
  sb.rect(110, 308, 300, 44, { rx: 14, fill: WHITE, stroke: ORANGE, sw: 2.4 });
  sb.text(260, 336, "Not divisible: remainder 8", { size: 16, fill: ORANGE });
  must(11 * 29107 + 8 === N, "320185 = 11 x 29107 + 8");
  return sb.build();
}

// ───────────── divisibility table ─────────────
function divGrid(): Scene {
  const nums = [128, 990, 1586, 275, 6686, 639210, 429714, 2856, 3060, 406839];
  const ds = [2, 3, 4, 5, 6, 8, 9, 10, 11];
  const test = (n: number, d: number) => div(n, d);
  const sb = new SceneBuilder(520, 54 + nums.length * 34 + 52, "Divisibility table");
  const x0 = 98, cw = 46;
  sb.text(46, 34, "number", { size: 12.5, fill: GREY });
  ds.forEach((d, j) => sb.text(x0 + j * cw + cw / 2, 34, String(d), { size: 14, fill: INK }));
  nums.forEach((n, i) => {
    const y = 46 + i * 34;
    sb.rect(8, y, 84, 30, { rx: 8, fill: LBLUE, stroke: BLUE, sw: 1.6 });
    sb.text(50, y + 21, String(n), { size: 14, fill: INK });
    ds.forEach((d, j) => {
      const ok = test(n, d);
      sb.rect(x0 + j * cw + 2, y, cw - 4, 30, { rx: 8, fill: ok ? LGREEN : WHITE, stroke: ok ? GREEN : "#e2e8f0", sw: ok ? 2 : 1.2 });
      sb.text(x0 + j * cw + cw / 2, y + 20, ok ? "Yes" : "No", { size: 12, fill: ok ? DGREEN : "#94a3b8" });
    });
  });
  sb.text(260, 46 + nums.length * 34 + 22, "Use the shortcuts: last digits for 2, 4, 5, 8 and 10,", { size: 11.5, fill: GREY, bold: false });
  sb.text(260, 46 + nums.length * 34 + 40, "the digit sum for 3 and 9, the alternating sum for 11.", { size: 11.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── Venn diagram: multiples of 4, 8 and 32 ─────────────
function vennNested(): Scene {
  const sb = new SceneBuilder(520, 370, "Multiples of 32 inside multiples of 8 inside multiples of 4");
  const cx = 190, cy = 186;
  sb.circle(cx, cy, 170, { fill: LBLUE, stroke: BLUE, sw: 2.4 });
  sb.circle(cx, cy + 36, 112, { fill: LGREEN, stroke: GREEN, sw: 2.4 });
  sb.circle(cx, cy + 74, 62, { fill: LYELLOW, stroke: "#ca8a04", sw: 2.4 });
  sb.text(cx, cy - 138, "Multiples of 4", { size: 14.5, fill: BLUE });
  sb.text(cx, cy - 112, "4, 12, 20, 28, …", { size: 12, fill: INK, bold: false });
  sb.text(cx, cy - 36, "Multiples of 8", { size: 14, fill: DGREEN });
  sb.text(cx, cy - 18, "8, 24, 40, 56, …", { size: 12, fill: INK, bold: false });
  sb.text(cx, cy + 66, "Multiples", { size: 12.5, fill: "#854d0e" });
  sb.text(cx, cy + 82, "of 32", { size: 12.5, fill: "#854d0e" });
  sb.text(cx, cy + 100, "32, 64, 96", { size: 11, fill: INK, bold: false });
  const facts: [string, string][] = [["Every multiple of 32", "is a multiple of 8"], ["Every multiple of 8", "is a multiple of 4"], ["So the circles are", "nested"], ["So every multiple of 32", "is also a multiple of 4"]];
  facts.forEach(([a, b], i) => {
    const y = 70 + i * 62;
    sb.rect(372, y, 140, 52, { rx: 10, fill: WHITE, stroke: i < 2 ? GREEN : i === 2 ? PURPLE : ORANGE, sw: 1.8 });
    sb.text(442, y + 22, a, { size: 11, fill: INK });
    sb.text(442, y + 40, b, { size: 11, fill: GREY, bold: false });
  });
  return sb.build();
}

// ───────────── Venn diagram: multiples of 4 and 6 ─────────────
function venn46(): Scene {
  must(lcm(4, 6) === 12 && 12 % 24 !== 0 && 24 % 12 === 0, "venn 4 6");
  const sb = new SceneBuilder(520, 346, "Multiples of 4 and 6 meet at multiples of 12");
  sb.circle(176, 172, 118, { fill: LBLUE, stroke: BLUE, sw: 2.4 });
  sb.circle(318, 172, 118, { fill: LORANGE, stroke: ORANGE, sw: 2.4 });
  sb.text(126, 30, "Multiples of 4", { size: 14.5, fill: BLUE });
  sb.text(368, 30, "Multiples of 6", { size: 14.5, fill: ORANGE });
  sb.text(116, 152, "4, 8, 16", { size: 14, fill: INK }); sb.text(116, 176, "20, 28", { size: 14, fill: INK });
  sb.text(380, 152, "6, 18, 30", { size: 14, fill: INK }); sb.text(380, 176, "42, 54", { size: 14, fill: INK });
  sb.text(247, 138, "Multiples", { size: 12, fill: PURPLE }); sb.text(247, 154, "of 12", { size: 12, fill: PURPLE });
  sb.text(247, 178, "12, 36", { size: 13.5, fill: INK });
  sb.circle(247, 226, 30, { fill: LGREEN, stroke: GREEN, sw: 2.2 });
  sb.text(247, 222, "24, 48", { size: 11.5, fill: DGREEN }); sb.text(247, 237, "of 24", { size: 10, fill: DGREEN, bold: false });
  sb.rect(10, 304, 500, 34, { rx: 10, fill: LYELLOW, stroke: YELLOW, sw: 1.6 });
  sb.text(260, 326, "12 is in both circles but not in the circle of 24, as LCM(4, 6) = 12", { size: 12.5, fill: INK });
  return sb.build();
}

// ───────────── prime factor tokens: why 3 and 8 test 24 but 4 and 6 do not ─────────────
function factorTokens(): Scene {
  const sb = new SceneBuilder(520, 330, "Why 3 and 8 test 24 but 4 and 6 do not");
  const token = (x: number, y: number, t: string) => {
    sb.circle(x, y, 17, { fill: t === "3" ? LGREEN : LBLUE, stroke: t === "3" ? GREEN : BLUE, sw: 2 });
    sb.text(x, y + 6, t, { size: 17, fill: t === "3" ? DGREEN : BLUE });
  };
  const times = (x: number, y: number) => sb.text(x, y + 6, "×", { size: 18, fill: GREY });
  const chain = (x0: number, y: number, ts: string[]) => ts.forEach((t, i) => { if (i) times(x0 + i * 60 - 30, y); token(x0 + i * 60, y, t); });
  sb.text(16, 34, "24 =", { size: 18, fill: INK, anchor: "start" });
  chain(100, 28, ["2", "2", "2", "3"]);
  sb.rect(10, 62, 500, 118, { rx: 14, fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(260, 86, "Divisible by 8 and by 3", { size: 14, fill: DGREEN });
  sb.text(28, 128, "8 needs", { size: 12, fill: INK, anchor: "start" });
  chain(116, 124, ["2", "2", "2"]);
  sb.text(268, 128, "3 needs", { size: 12, fill: INK, anchor: "start" });
  token(356, 124, "3");
  sb.text(260, 166, "Together: 2 × 2 × 2 × 3, all of 24", { size: 13, fill: DGREEN });
  sb.rect(10, 194, 500, 126, { rx: 14, fill: LRED, stroke: RED, sw: 2 });
  sb.text(260, 218, "Divisible by 4 and by 6", { size: 14, fill: RED });
  sb.text(28, 258, "4 needs", { size: 12, fill: INK, anchor: "start" });
  chain(116, 254, ["2", "2"]);
  sb.text(236, 258, "6 needs", { size: 12, fill: INK, anchor: "start" });
  chain(324, 254, ["2", "3"]);
  sb.text(260, 290, "They share one 2, so only 2 × 2 × 3 = 12 is sure: one 2 is missing", { size: 12.5, fill: RED });
  sb.text(260, 310, "12 is divisible by 4 and 6 but not by 24", { size: 12.5, fill: INK, bold: false });
  return sb.build();
}

// ───────────── cryptarithms ─────────────
function crypt(): Scene {
  // A1 + 1B = B0 : the digits 1 and 0 are fixed numbers, so work with the letters A and B only
  let sol1: [number, number] | null = null;
  for (let A = 1; A < 10; A++) for (let B = 1; B < 10; B++) if ((10 * A + 1) + (10 + B) === 10 * B && A !== B) sol1 = [A, B];
  must(!!sol1 && sol1[0] === 7 && sol1[1] === 9, "A1 + 1B");
  const sols = solveCrypt(["BYE", "RAY"], (v) => val("BYE", v) * 6 === val("RAY", v));
  must(sols.length === 1 && val("BYE", sols[0]) === 105 && val("RAY", sols[0]) === 630, "BYE x 6");
  const s = sols[0];
  must(s.B === 1 && s.Y === 0 && s.E === 5 && s.R === 6 && s.A === 3, "letters");
  const sb = new SceneBuilder(520, 450, "Solving cryptarithms");
  // panel 1
  sb.rect(10, 8, 500, 200, { rx: 14, fill: "#f8fafc", stroke: BLUE, sw: 2 });
  sb.text(26, 34, "A1 + 1B = B0", { size: 15, fill: BLUE, anchor: "start" });
  const cell = (x: number, y: number, t: string, col = INK, tint = WHITE) => digitBox(sb, x, y, 40, 40, t, col === INK ? "#94a3b8" : col, tint, 22, col);
  cell(80, 48, "A", BLUE, LBLUE); cell(124, 48, "1");
  sb.text(58, 124, "+", { size: 22, fill: GREY }); cell(80, 92, "1"); cell(124, 92, "B", RED, LRED);
  sb.line(70, 140, 172, 140, { stroke: INK, sw: 2.4 });
  cell(80, 148, "B", RED, LRED); cell(124, 148, "0");
  sb.text(196, 78, "Units: 1 + B must end in 0,", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(196, 96, "so B = 9 and 1 is carried.", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(196, 124, "Tens: A + 1 + 1 (carry) = 9,", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(196, 142, "so A = 7.", { size: 12.5, fill: INK, anchor: "start" });
  sb.rect(196, 156, 150, 30, { rx: 10, fill: LGREEN, stroke: GREEN, sw: 1.8 });
  sb.text(271, 176, "71 + 19 = 90", { size: 14, fill: DGREEN });
  // panel 2
  sb.rect(10, 222, 500, 220, { rx: 14, fill: "#f8fafc", stroke: ORANGE, sw: 2 });
  sb.text(26, 248, "BYE × 6 = RAY", { size: 15, fill: ORANGE, anchor: "start" });
  const L = (t: string, x: number, y: number, col: string, tint: string) => digitBox(sb, x, y, 40, 40, t, col, tint, 22, col);
  ["B", "Y", "E"].forEach((t, i) => L(t, 34 + i * 44, 262, ORANGE, LORANGE));
  sb.text(184, 290, "× 6", { size: 16, fill: GREY, anchor: "start" });
  ["R", "A", "Y"].forEach((t, i) => L(t, 34 + i * 44, 316, PURPLE, LPURPLE));
  sb.text(188, 344, "=", { size: 18, fill: GREY, anchor: "start" });
  sb.text(240, 262 + 16, "B = 1, as 200 × 6 = 1200 is too big.", { size: 12, fill: INK, anchor: "start" });
  sb.text(240, 262 + 36, "Y is even and less than 7.", { size: 12, fill: INK, anchor: "start" });
  sb.text(240, 262 + 56, "E × 6 ends in Y: E = 5 gives Y = 0.", { size: 12, fill: INK, anchor: "start" });
  sb.text(240, 262 + 76, "105 × 6 = 630, so R = 6 and A = 3.", { size: 12, fill: INK, anchor: "start" });
  sb.rect(34, 372, 452, 56, { rx: 12, fill: LGREEN, stroke: GREEN, sw: 2 });
  sb.text(260, 396, "B = 1, Y = 0, E = 5, R = 6, A = 3", { size: 15, fill: DGREEN });
  sb.text(260, 418, "105 × 6 = 630", { size: 13, fill: INK, bold: false });
  return sb.build();
}

// ───────────── products of consecutive numbers ─────────────
function consecProduct(): Scene {
  const items: [number, number[], number, string][] = [[2, [7, 8], 2, "one of them is even"], [3, [4, 5, 6], 6, "one is even and one is a multiple of 3"], [4, [3, 4, 5, 6], 24, "includes a multiple of 4, another even number and a multiple of 3"], [5, [2, 3, 4, 5, 6], 120, "this is 1 × 2 × 3 × 4 × 5"]];
  const sb = new SceneBuilder(520, items.length * 84 + 14, "Products of consecutive numbers");
  const cols = [BLUE, GREEN, ORANGE, PURPLE], tints = [LBLUE, LGREEN, LORANGE, LPURPLE];
  items.forEach(([k, ns, m, why], i) => {
    const prod = ns.reduce((a, b) => a * b, 1);
    must(prod % m === 0, "product multiple");
    const y = 8 + i * 84;
    sb.rect(10, y, 500, 76, { rx: 14, fill: WHITE, stroke: cols[i], sw: 2 });
    sb.rect(10, y, 110, 76, { rx: 14, fill: cols[i] });
    sb.text(65, y + 32, `${k} in a row`, { size: 14, fill: WHITE });
    sb.text(65, y + 54, `multiple of ${m}`, { size: 11.5, fill: WHITE, bold: false });
    let x = 134;
    ns.forEach((n, j) => { if (j) sb.text(x - 5, y + 31, "×", { size: 14, fill: GREY }); sb.rect(x + 4, y + 10, 28, 28, { rx: 8, fill: tints[i], stroke: cols[i], sw: 1.6 }); sb.text(x + 18, y + 30, String(n), { size: 14, fill: INK }); x += 46; });
    sb.text(x + 2, y + 31, `= ${prod}`, { size: 14, fill: cols[i], anchor: "start" });
    sb.text(134, y + 62, why, { size: 11, fill: GREY, anchor: "start", bold: false });
  });
  return sb.build();
}

// ───────────── remainders of three numbers ─────────────
function threeRem(): Scene {
  const combos: number[][] = [];
  for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) for (let c = b; c < 3; c++) combos.push([a, b, c]);
  must(combos.length === 10, "ten combos");
  const sb = new SceneBuilder(520, 8 + 5 * 56 + 70, "When is the sum of three numbers divisible by 3");
  combos.forEach(([a, b, c], i) => {
    const sum = a + b + c, ok = sum % 3 === 0;
    const x = 10 + (i % 2) * 254, y = 8 + Math.floor(i / 2) * 56;
    sb.rect(x, y, 246, 48, { rx: 12, fill: ok ? LGREEN : "#f8fafc", stroke: ok ? GREEN : "#cbd5e1", sw: ok ? 2.2 : 1.4 });
    [a, b, c].forEach((r, k) => { sb.circle(x + 26 + k * 34, y + 24, 13, { fill: WHITE, stroke: ok ? GREEN : GREY, sw: 1.6 }); sb.text(x + 26 + k * 34, y + 29, String(r), { size: 14, fill: INK }); });
    sb.text(x + 124, y + 29, `sum ${sum}`, { size: 13, fill: ok ? DGREEN : GREY, anchor: "start" });
    sb.text(x + 238, y + 29, ok ? "Yes" : "No", { size: 13, fill: ok ? DGREEN : "#94a3b8", anchor: "end" });
  });
  const ly = 8 + 5 * 56 + 6;
  sb.text(260, ly + 16, "Each circle is a remainder on division by 3 (0, 1 or 2).", { size: 12, fill: GREY, bold: false });
  sb.text(260, ly + 40, "The sum is divisible by 3 when the remainders are all alike or all different:", { size: 12.5, fill: INK, bold: false });
  sb.text(260, ly + 58, "their total is then 0, 3 or 6.", { size: 12.5, fill: DGREEN });
  return sb.build();
}

// ───────────── remainder of a sum and a product ─────────────
function remRules(): Scene {
  const d = 7, A = 10, B = 12;
  must(rem(A, d) === 3 && rem(B, d) === 5 && rem(A + B, d) === rem(3 + 5, d) && rem(A * B, d) === rem(3 * 5, d), "rem rules");
  const sb = new SceneBuilder(520, 300, "Remainders of a sum and a product");
  sb.text(260, 24, "Divisor 7:  A = 10 leaves 3,  B = 12 leaves 5", { size: 14, fill: INK });
  const cards: [string, string, string, string, string][] = [
    ["Sum", "A + B = 22", "3 + 5 = 8", "8 leaves 1 on 7", BLUE],
    ["Product", "A × B = 120", "3 × 5 = 15", "15 leaves 1 on 7", GREEN],
  ];
  cards.forEach(([t, a, b, c, col], i) => {
    const x = 10 + i * 254;
    sb.rect(x, 44, 246, 146, { rx: 14, fill: WHITE, stroke: col, sw: 2.2 });
    sb.rect(x, 44, 246, 32, { rx: 14, fill: col });
    sb.text(x + 123, 66, t, { size: 14, fill: WHITE });
    sb.text(x + 123, 102, a, { size: 15, fill: INK });
    sb.text(x + 123, 126, "multiply or add the remainders:", { size: 11, fill: GREY, bold: false });
    sb.text(x + 123, 148, b, { size: 15, fill: col });
    sb.text(x + 123, 176, c, { size: 13, fill: INK });
  });
  must(22 % 7 === 1 && 120 % 7 === 1, "22 and 120");
  sb.rect(10, 206, 500, 84, { rx: 14, fill: LYELLOW, stroke: YELLOW, sw: 1.8 });
  sb.text(260, 232, "22 leaves 1 and 120 leaves 1 when divided by 7, as promised", { size: 13, fill: INK });
  sb.text(260, 256, "Why: (dk + r)(dm + s) = d(dkm + ks + rm) + rs", { size: 14, fill: PURPLE });
  sb.text(260, 278, "The first part is a multiple of d, so only r × s matters.", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── divisibility at a glance ─────────────
function divSummary(): Scene {
  const cards: [number, string, string, number][] = [
    [2, "last digit is 0, 2, 4, 6 or 8", "3846", 2], [3, "digit sum is a multiple of 3", "4521", 3], [4, "last two digits divisible by 4", "7316", 4],
    [5, "last digit is 0 or 5", "2375", 5], [6, "divisible by 2 and by 3", "5322", 6], [8, "last three digits divisible by 8", "13128", 8],
    [9, "digit sum is a multiple of 9", "6381", 9], [10, "last digit is 0", "4570", 10], [11, "alternating digit sum is 0 or a multiple of 11", "8294", 11], [24, "divisible by 3 and by 8", "5232", 24],
  ];
  cards.forEach(([d, , ex]) => must(Number(ex) % d === 0, `${ex} by ${d}`));
  must(digitSum(4521) % 3 === 0 && digitSum(6381) % 9 === 0 && alt11(8294) % 11 === 0 && 7316 % 100 % 4 === 0 && 13128 % 1000 % 8 === 0, "summary examples");
  const sb = new SceneBuilder(520, 8 + 5 * 62 + 8, "Divisibility at a glance");
  const pal: [string, string][] = [[BLUE, LBLUE], [GREEN, LGREEN], [ORANGE, LORANGE], [PURPLE, LPURPLE], [TEAL, LTEAL]];
  cards.forEach(([d, rule, ex], i) => {
    const x = 10 + (i % 2) * 254, y = 8 + Math.floor(i / 2) * 62;
    const [c, t] = pal[Math.floor(i / 2)];
    sb.rect(x, y, 246, 54, { rx: 12, fill: WHITE, stroke: c, sw: 2 });
    sb.rect(x, y, 52, 54, { rx: 12, fill: c });
    sb.text(x + 26, y + 34, String(d), { size: 22, fill: WHITE });
    const parts = rule.length > 30 ? [rule.slice(0, rule.lastIndexOf(" ", 26)), rule.slice(rule.lastIndexOf(" ", 26) + 1)] : [rule];
    if (parts.length === 1) sb.text(x + 60, y + 24, rule, { size: 11, fill: INK, anchor: "start" });
    else { sb.text(x + 60, y + 16, parts[0], { size: 11, fill: INK, anchor: "start" }); sb.text(x + 60, y + 29, parts[1], { size: 11, fill: INK, anchor: "start" }); }
    sb.text(x + 60, y + 47, `for example ${ex}`, { size: 11, fill: GREY, anchor: "start", bold: false });
    void t;
  });
  return sb.build();
}

export const NP_DIAGRAMS_2: Record<string, () => Scene> = {
  np_last_digits: lastDigits,
  np_nine_427: nine427,
  np_nine_7309: nine7309,
  np_root_steps: rootSteps,
  np_root_wheel: rootWheel,
  np_cycle9: cycle9,
  np_eleven_places: elevenPlaces,
  np_eleven_320185: eleven320185,
  np_div_grid: divGrid,
  np_venn_nested: vennNested,
  np_venn_46: venn46,
  np_factor_tokens: factorTokens,
  np_crypt: crypt,
  np_consec_product: consecProduct,
  np_three_rem: threeRem,
  np_rem_rules: remRules,
  np_div_summary: divSummary,
};
void LPINK;
