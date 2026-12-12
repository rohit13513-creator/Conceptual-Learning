import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, YELLOW, BROWN, LBROWN, PINK, LPINK } from "./harmKit";

// Pictures for Class VIII Maths "A Story of Numbers" (Ganita Prakash, Part I, Chapter 3): the story of counting, early systems and the Roman system.
// (The pictures of the Egyptian, base, Mesopotamian, Mayan, Chinese and Hindu systems are in snDiagrams2.ts.)
// Text in a picture uses ^{..} for powers only; fractions are not used here.

const SOFT = "#f8fafc";

/** the colour pair (dark, light) used for a Roman symbol */
export const ROMAN_COL: Record<string, [string, string]> = {
  I: [GREEN, LGREEN], V: [BLUE, LBLUE], X: [ORANGE, LORANGE], L: [PURPLE, LPURPLE], C: [TEAL, LTEAL], D: [PINK, LPINK], M: [RED, LRED],
};

/** a row of tiles, one per character of a Roman numeral; returns the width used */
export function romanTiles(sb: SceneBuilder, str: string, x: number, y: number, tw = 26, th = 32, gap = 4, size = 15): number {
  let cx = x;
  for (const ch of str) {
    const [d, l] = ROMAN_COL[ch] ?? [INK, SOFT];
    sb.rect(cx, y, tw, th, { rx: 6, fill: l, stroke: d, sw: 1.8 });
    sb.text(cx + tw / 2, y + th / 2 + size * 0.36, ch, { size, fill: d });
    cx += tw + gap;
  }
  return cx - x - gap;
}

// ───────────── the long journey of the Hindu numerals ─────────────
function journey(): Scene {
  const rows: [string, string[], string][] = [
    ["Stone Age", ["People count food, animals", "and days with sticks and notches"], GREY],
    ["About 2000 years ago", ["The digits 0 to 9 begin", "in India"], GREEN],
    ["c. 3rd century CE", ["Bakhshali manuscript: first writing", "with ten digits, 0 is a dot"], TEAL],
    ["c. 499 CE", ["Aryabhata explains the system", "of 10 symbols fully"], BLUE],
    ["About 800 CE", ["The numerals reach", "the Arab world"], PURPLE],
    ["c. 825 and c. 830", ["Al-Khwārizmī and Al-Kindi write", "books on the Hindu numerals"], PINK],
    ["About 1100 CE", ["They reach Europe", "and parts of Africa"], ORANGE],
    ["About 1200", ["Fibonacci urges Europe", "to adopt them"], RED],
    ["By the 17th century", ["Fully adopted in Europe;", "Roman numerals are given up"], "#15803d"],
  ];
  const rh = 60, top = 24, h = top + rows.length * rh + 6;
  const sb = new SceneBuilder(520, h, "How the Hindu numerals travelled across the world");
  const lx = 200;
  sb.line(lx, top - 8, lx, top + (rows.length - 1) * rh + 10, { stroke: "#cbd5e1", sw: 4, decor: true });
  rows.forEach(([d, lines, col], i) => {
    const y = top + i * rh + 10;
    sb.circle(lx, y, 10, { fill: col, stroke: "#ffffff", sw: 3 });
    sb.text(lx - 22, y + 5, d, { size: 13, fill: col, anchor: "end" });
    sb.text(lx + 24, y - 3, lines[0], { size: 12.5, fill: INK, anchor: "start", bold: false });
    sb.text(lx + 24, y + 14, lines[1], { size: 12.5, fill: INK, anchor: "start", bold: false });
  });
  return sb.build();
}

// ───────────── names of the numerals ─────────────
function names(): Scene {
  const sb = new SceneBuilder(520, 290, "Who called the numerals what");
  sb.rect(160, 12, 200, 44, { rx: 14, fill: LGREEN, stroke: GREEN, sw: 2.4 });
  sb.text(260, 40, "Born in India", { size: 16, fill: "#166534" });
  const cols: [string, string, string, string, string][] = [
    ["Arab scholars", "Al-Khwārizmī, Al-Kindi", "Hindu numerals", LBLUE, BLUE],
    ["Europeans", "learnt them from the Arabs", "Arabic numerals", LORANGE, ORANGE],
    ["Today", "used in most books", "Hindu, Indian or Hindu-Arabic", LPURPLE, PURPLE],
  ];
  cols.forEach(([who, sub, name, tint, col], i) => {
    const cx = 90 + i * 170;
    sb.arrow(260, 58, cx, 96, { stroke: col, sw: 2.2 });
    sb.rect(cx - 78, 98, 156, 54, { rx: 12, fill: tint, stroke: col, sw: 2 });
    sb.text(cx, 120, who, { size: 14, fill: col });
    sb.text(cx, 140, sub, { size: 10.5, fill: INK, bold: false });
    sb.arrow(cx, 154, cx, 182, { stroke: col, sw: 2.2 });
    sb.rect(cx - 78, 184, 156, 48, { rx: 12, fill: "#ffffff", stroke: col, sw: 2.4 });
    const parts = name.split(" or ");
    if (parts.length > 1) { sb.text(cx, 204, "Hindu, Indian or", { size: 12.5, fill: col }); sb.text(cx, 222, "Hindu-Arabic", { size: 12.5, fill: col }); }
    else sb.text(cx, 213, name, { size: 14, fill: col });
  });
  sb.text(260, 252, "The name Arabic numerals is a mistake that is now being corrected.", { size: 12, fill: RED });
  sb.text(260, 272, "Here Hindu means the land and people, not a religion.", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── cows and sticks: one-to-one mapping ─────────────
function cow(sb: SceneBuilder, x: number, y: number, col: string) {
  sb.rect(x - 16, y - 8, 32, 16, { rx: 7, fill: "#ffffff", stroke: col, sw: 2 });
  sb.circle(x + 19, y - 7, 6.5, { fill: "#ffffff", stroke: col, sw: 2 });
  sb.circle(x - 6, y - 2, 3.2, { fill: col });
  sb.circle(x + 5, y + 1, 2.6, { fill: col });
  [-11, -4, 6, 13].forEach((dx) => sb.line(x + dx, y + 8, x + dx, y + 15, { stroke: col, sw: 2, decor: true }));
  sb.line(x - 16, y - 4, x - 21, y + 3, { stroke: col, sw: 1.8, decor: true });
}

function mapping(): Scene {
  const sb = new SceneBuilder(500, 322, "Matching sticks one to one answers the herder's questions");
  const gap = 52, x0 = 56;
  sb.text(250, 18, "Your herd: 5 cows", { size: 13.5, fill: BLUE });
  for (let i = 0; i < 5; i++) { const x = x0 + i * gap; cow(sb, x, 50, BLUE); sb.line(x, 84, x, 112, { stroke: BLUE, sw: 4, decor: true }); }
  sb.text(250, 302, "Neighbour's herd: 8 cows", { size: 13.5, fill: ORANGE });
  for (let i = 0; i < 8; i++) { const x = x0 + i * gap; cow(sb, x, 262, i < 5 ? ORANGE : RED); sb.line(x, 194, x, 222, { stroke: i < 5 ? ORANGE : RED, sw: 4, decor: true }); }
  for (let i = 0; i < 5; i++) sb.line(x0 + i * gap, 116, x0 + i * gap, 191, { stroke: GREEN, sw: 2, dash: "4 4", decor: true });
  sb.text(388, 136, "each stick has exactly", { size: 12, fill: GREEN, bold: false });
  sb.text(388, 152, "one partner", { size: 12, fill: GREEN, bold: false });
  sb.text(x0 + 6.5 * gap, 172, "3 left over =", { size: 13, fill: RED });
  sb.text(x0 + 6.5 * gap, 188, "3 more cows", { size: 13, fill: RED });
  return sb.build();
}

// ───────────── the three methods of counting ─────────────
function methods(): Scene {
  const sb = new SceneBuilder(510, 290, "Three ways to count");
  const cards: [string, string, string[], string, string][] = [
    ["Method 1", "Using objects", ["Never ends, but", "needs a stick for", "every object"], GREEN, LGREEN],
    ["Method 2", "Using sounds", ["Convenient, but it", "ends at the last", "letter: 26 in English"], BLUE, LBLUE],
    ["Method 3", "Using symbols", ["Roman system: needs", "new symbols for", "bigger numbers"], ORANGE, LORANGE],
  ];
  cards.forEach(([t1, t2, foot, col, tint], i) => {
    const x = 10 + i * 167, w = 157;
    sb.rect(x, 10, w, 270, { rx: 14, fill: tint, stroke: col, sw: 2.4 });
    sb.rect(x, 10, w, 46, { rx: 14, fill: col });
    sb.text(x + w / 2, 30, t1, { size: 14, fill: "#ffffff" });
    sb.text(x + w / 2, 48, t2, { size: 12, fill: "#ffffff", bold: false });
    if (i === 0) {
      [1, 2, 3, 4, 5].forEach((n, r) => { for (let k = 0; k < n; k++) sb.line(x + 30 + k * 14, 70 + r * 26, x + 30 + k * 14, 90 + r * 26, { stroke: GREEN, sw: 3, decor: true }); });
      sb.text(x + w / 2, 224, "…", { size: 20, fill: GREEN });
    } else if (i === 1) {
      ["1 = a", "2 = b", "3 = c", "4 = d"].forEach((t, r) => sb.text(x + w / 2, 86 + r * 26, t, { size: 14, fill: BLUE }));
      sb.text(x + w / 2, 200, "…", { size: 18, fill: BLUE });
      sb.text(x + w / 2, 222, "26 = z", { size: 14, fill: RED });
    } else {
      ["1 = I", "2 = II", "4 = IV", "5 = V", "10 = X"].forEach((t, r) => sb.text(x + w / 2, 86 + r * 24, t, { size: 14, fill: ORANGE }));
      sb.text(x + w / 2, 206, "…", { size: 18, fill: ORANGE });
      sb.text(x + w / 2, 226, "20 = XX", { size: 14, fill: ORANGE });
    }
    foot.forEach((t, k) => sb.text(x + w / 2, 242 + k * 14.5, t, { size: 10.5, fill: INK, bold: false }));
  });
  return sb.build();
}

// ───────────── counting in twos: the Gumulgal names ─────────────
function gumulgal(): Scene {
  const sb = new SceneBuilder(500, 336, "Gumulgal number names are built from ukasar (2) and urapon (1)");
  sb.rect(14, 10, 472, 34, { rx: 10, fill: SOFT, stroke: "#cbd5e1", sw: 1.4 });
  sb.rect(40, 20, 34, 14, { rx: 7, fill: LBLUE, stroke: BLUE, sw: 1.6 }); sb.circle(50, 27, 3.8, { fill: BLUE }); sb.circle(64, 27, 3.8, { fill: BLUE });
  sb.text(84, 31, "ukasar = 2", { size: 12.5, fill: BLUE, anchor: "start" });
  sb.circle(210, 27, 4.4, { fill: ORANGE });
  sb.text(224, 31, "urapon = 1", { size: 12.5, fill: ORANGE, anchor: "start" });
  const names = ["urapon", "ukasar", "ukasar-urapon", "ukasar-ukasar", "ukasar-ukasar-urapon", "ukasar-ukasar-ukasar"];
  names.forEach((nm, i) => {
    const n = i + 1, y = 76 + i * 43;
    sb.circle(34, y, 15, { fill: i % 2 ? LBLUE : LPURPLE, stroke: i % 2 ? BLUE : PURPLE, sw: 1.8 });
    sb.text(34, y + 5, String(n), { size: 15, fill: INK });
    const pairs = Math.floor(n / 2), single = n % 2;
    let x = 66;
    for (let p = 0; p < pairs; p++) { sb.rect(x, y - 8, 34, 16, { rx: 8, fill: LBLUE, stroke: BLUE, sw: 1.6 }); sb.circle(x + 10, y, 3.8, { fill: BLUE }); sb.circle(x + 24, y, 3.8, { fill: BLUE }); x += 40; }
    if (single) sb.circle(x + 6, y, 4.4, { fill: ORANGE });
    sb.text(210, y + 5, nm, { size: 13.5, fill: INK, anchor: "start" });
  });
  sb.text(250, 326, "Any number above 6 was just called ras", { size: 12.5, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── how many can we see at a glance ─────────────
function glance(): Scene {
  const sb = new SceneBuilder(510, 330, "Most people see up to 4 objects at a glance");
  const pat: Record<number, [number, number][]> = {
    2: [[0.3, 0.35], [0.7, 0.65]],
    3: [[0.25, 0.3], [0.7, 0.4], [0.45, 0.75]],
    4: [[0.28, 0.28], [0.72, 0.3], [0.3, 0.72], [0.7, 0.7]],
    6: [[0.2, 0.25], [0.5, 0.18], [0.8, 0.3], [0.25, 0.7], [0.55, 0.8], [0.8, 0.65]],
    8: [[0.18, 0.2], [0.42, 0.14], [0.7, 0.22], [0.85, 0.45], [0.2, 0.5], [0.5, 0.52], [0.3, 0.82], [0.72, 0.8]],
  };
  [[2, true], [3, true], [4, true], [6, false], [8, false]].forEach(([n, easy], i) => {
    const x = 14 + i * 98, y = 14, s = 84;
    const col = easy ? GREEN : RED;
    sb.rect(x, y, s, s, { rx: 10, fill: easy ? LGREEN : LRED, stroke: col, sw: 2 });
    pat[n as number].forEach(([px, py]) => sb.circle(x + px * s, y + py * s, 6.5, { fill: col }));
    sb.text(x + s / 2, y + s + 20, easy ? "seen at once" : "needs counting", { size: 11.5, fill: col });
  });
  sb.line(20, 150, 490, 150, { stroke: "#e2e8f0", sw: 1.6, decor: true });
  sb.text(255, 176, "That is why tally marks are grouped in fives", { size: 13.5, fill: INK });
  [0, 1, 2].forEach((g) => {
    const x = 70 + g * 120, y0 = 200, y1 = 250;
    const cnt = g < 2 ? 4 : 3;
    for (let k = 0; k < cnt; k++) sb.line(x + k * 14, y0, x + k * 14, y1, { stroke: BLUE, sw: 3.4, decor: true });
    if (g < 2) sb.line(x - 8, y1 - 8, x + 3 * 14 + 8, y0 + 8, { stroke: BLUE, sw: 3.4, decor: true });
    sb.text(x + (cnt - 1) * 7, 276, g < 2 ? "5" : "3", { size: 14, fill: BLUE });
  });
  sb.text(430, 232, "5 + 5 + 3 = 13", { size: 14, fill: ORANGE });
  sb.text(255, 312, "Grouping is faster than counting one by one", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── the Lebombo bone ─────────────
function bone(): Scene {
  const sb = new SceneBuilder(500, 210, "The Lebombo bone (a simple drawing): 29 notches");
  sb.circle(48, 92, 20, { fill: LBROWN, stroke: BROWN, sw: 2.2 }); sb.circle(48, 124, 20, { fill: LBROWN, stroke: BROWN, sw: 2.2 });
  sb.circle(452, 92, 20, { fill: LBROWN, stroke: BROWN, sw: 2.2 }); sb.circle(452, 124, 20, { fill: LBROWN, stroke: BROWN, sw: 2.2 });
  sb.rect(44, 88, 412, 40, { rx: 6, fill: LBROWN, stroke: BROWN, sw: 2.2 });
  sb.rect(46, 90, 28, 36, { fill: LBROWN }); sb.rect(426, 90, 28, 36, { fill: LBROWN });
  for (let i = 0; i < 29; i++) { const x = 78 + i * ((422 - 78) / 28); sb.line(x, 94, x, 122, { stroke: BROWN, sw: 2.2, decor: true }); }
  sb.line(78, 66, 422, 66, { stroke: GREEN, sw: 2, decor: true });
  sb.line(78, 60, 78, 72, { stroke: GREEN, sw: 2, decor: true }); sb.line(422, 60, 422, 72, { stroke: GREEN, sw: 2, decor: true });
  sb.text(250, 52, "29 notches, one for each thing counted", { size: 13.5, fill: GREEN });
  sb.text(250, 170, "Found in South Africa, about 44,000 years old", { size: 13, fill: INK });
  sb.text(250, 192, "Maybe a tally stick or a lunar calendar", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── Roman landmark numbers ─────────────
function romanChips(): Scene {
  const sb = new SceneBuilder(520, 250, "Landmark numbers of the Roman system");
  const syms: [string, number][] = [["I", 1], ["V", 5], ["X", 10], ["L", 50], ["C", 100], ["D", 500], ["M", 1000]];
  syms.forEach(([s, v], i) => {
    const x = 16 + i * 71;
    const [d, l] = ROMAN_COL[s];
    sb.rect(x, 14, 62, 62, { rx: 14, fill: l, stroke: d, sw: 2.4 });
    sb.text(x + 31, 56, s, { size: 34, fill: d });
    sb.text(x + 31, 98, String(v), { size: 15, fill: d });
  });
  sb.line(20, 116, 500, 116, { stroke: "#e2e8f0", sw: 1.6, decor: true });
  sb.text(260, 140, "A smaller symbol before a bigger one is subtracted", { size: 13.5, fill: INK });
  const subs: [string, string][] = [["IV", "5 − 1 = 4"], ["IX", "10 − 1 = 9"], ["XL", "50 − 10 = 40"], ["XC", "100 − 10 = 90"], ["CD", "500 − 100 = 400"], ["CM", "1000 − 100 = 900"]];
  subs.forEach(([s, t], i) => {
    const col = i % 2 ? PURPLE : TEAL;
    const x = 16 + (i % 3) * 168, y = 156 + Math.floor(i / 3) * 46;
    sb.rect(x, y, 158, 38, { rx: 10, fill: "#ffffff", stroke: col, sw: 2 });
    sb.text(x + 24, y + 25, s, { size: 18, fill: col });
    sb.text(x + 48, y + 24, t, { size: 11, fill: INK, anchor: "start", bold: false });
  });
  return sb.build();
}

// ───────────── building Roman numerals ─────────────
function romanBuild(): Scene {
  const sb = new SceneBuilder(520, 330, "Breaking a number into landmark numbers");
  const panel = (y: number, title: string, parts: [string, string][], result: string) => {
    sb.rect(10, y, 500, 142, { rx: 14, fill: SOFT, stroke: "#cbd5e1", sw: 1.6 });
    sb.text(26, y + 26, title, { size: 15, fill: INK, anchor: "start" });
    let x = 26;
    parts.forEach(([sym, val]) => {
      const w = sym.length * 28 + 8;
      const widthUsed = romanTiles(sb, sym, x, y + 40, 26, 34, 2, 16);
      sb.text(x + widthUsed / 2, y + 92, val, { size: 11.5, fill: GREY });
      x += w + 10;
    });
    sb.text(26, y + 126, "So the numeral is", { size: 13, fill: INK, anchor: "start", bold: false });
    romanTiles(sb, result, 150, y + 104, 18, 26, 2, 13);
  };
  panel(8, "2367 = 2000 + 300 + 60 + 7", [["MM", "2000"], ["CCC", "300"], ["LX", "60"], ["VII", "7"]], "MMCCCLXVII");
  panel(166, "1994 = 1000 + 900 + 90 + 4", [["M", "1000"], ["CM", "900"], ["XC", "90"], ["IV", "4"]], "MCMXCIV");
  return sb.build();
}

// ───────────── adding in Roman numerals ─────────────
function romanAdd(): Scene {
  const sb = new SceneBuilder(520, 330, "CCXXXII + CCCCXIII: count the symbols, then regroup");
  sb.text(20, 34, "232", { size: 14, fill: GREY, anchor: "start" });
  romanTiles(sb, "CCXXXII", 70, 14, 26, 32, 3, 15);
  sb.text(20, 82, "+ 413", { size: 14, fill: GREY, anchor: "start" });
  romanTiles(sb, "CCCCXIII", 70, 62, 26, 32, 3, 15);
  sb.line(20, 106, 500, 106, { stroke: "#cbd5e1", sw: 1.6, decor: true });
  sb.text(20, 130, "Count each symbol", { size: 13.5, fill: INK, anchor: "start" });
  const cnt: [string, string][] = [["C", "2 + 4 = 6"], ["X", "3 + 1 = 4"], ["I", "2 + 3 = 5"]];
  cnt.forEach(([s, t], i) => {
    const x = 20 + i * 166;
    romanTiles(sb, s, x, 142, 26, 32, 3, 15);
    sb.text(x + 36, 164, t, { size: 14, fill: INK, anchor: "start" });
  });
  sb.text(20, 204, "Regroup", { size: 13.5, fill: INK, anchor: "start" });
  sb.text(20, 232, "5 Cs", { size: 14, fill: TEAL, anchor: "start" }); sb.arrow(62, 227, 100, 227, { stroke: GREY, sw: 2 }); romanTiles(sb, "D", 108, 212, 26, 32, 3, 15);
  sb.text(150, 232, "so 6 Cs = D + C", { size: 13, fill: INK, anchor: "start", bold: false });
  sb.text(20, 270, "5 Is", { size: 14, fill: GREEN, anchor: "start" }); sb.arrow(62, 265, 100, 265, { stroke: GREY, sw: 2 }); romanTiles(sb, "V", 108, 250, 26, 32, 3, 15);
  sb.text(150, 270, "so 5 Is = V", { size: 13, fill: INK, anchor: "start", bold: false });
  sb.text(20, 312, "Sum", { size: 14, fill: INK, anchor: "start" });
  romanTiles(sb, "DCXLV", 70, 292, 26, 32, 3, 15);
  sb.text(220, 313, "= 645", { size: 14, fill: ORANGE, anchor: "start" });
  return sb.build();
}

export const SN_DIAGRAMS_1: Record<string, () => Scene> = {
  sn_journey: journey,
  sn_names: names,
  sn_mapping: mapping,
  sn_methods: methods,
  sn_gumulgal: gumulgal,
  sn_glance: glance,
  sn_bone: bone,
  sn_roman_chips: romanChips,
  sn_roman_build: romanBuild,
  sn_roman_add: romanAdd,
};
