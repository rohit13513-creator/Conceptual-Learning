import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE, PURPLE, TEAL, LGREEN, LBLUE, LORANGE, LRED, LPURPLE, LTEAL, LYELLOW, YELLOW, LGREY } from "./harmKit";
import { chip } from "./dmDiagrams";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class IX Maths "Exploring Algebraic Identities" (Ganita Manjari, Part I, Chapter 4).
// Powers are written ^{..} and fractions with the stacked mark. Names and captions sit below a picture, never over it.

/** a labelled box; the label is inside the box (boxes here are large enough to hold it) */
const box = (sb: SceneBuilder, x: number, y: number, w: number, h: number, fill: string, stroke: string, t: string, size = 15) => {
  sb.rect(x, y, w, h, { fill, stroke, sw: 2 });
  if (t) sb.text(x + w / 2, y + h / 2 + size * 0.36, t, { size, fill: INK });
};

// ───────────── three consecutive squares ─────────────
function squares(): Scene {
  const sb = new SceneBuilder(520, 224, "Three consecutive squares: smallest plus largest minus twice the middle is always 2");
  const sets = [[1, 2, 3], [5, 6, 7]];
  sets.forEach((s, k) => {
    const x0 = 20 + k * 260;
    let x = x0;
    s.forEach((n, i) => {
      const side = n * 11 + (k ? 0 : 10);
      sb.rect(x, 90 - side, side, side, { fill: [LBLUE, LGREEN, LORANGE][i], stroke: [BLUE, GREEN, ORANGE][i], sw: 2 });
      sb.text(x + side / 2, 112, `${n}^{2} = ${n * n}`, { size: 12, fill: INK });
      x += side + 18;
    });
    sb.text(x0 + 110, 140, `(${s[0] ** 2} + ${s[2] ** 2}) − 2 × ${s[1] ** 2}`, { size: 14, fill: INK });
    sb.text(x0 + 110, 164, `= ${s[0] ** 2 + s[2] ** 2} − ${2 * s[1] ** 2} = 2`, { size: 15, fill: GREEN });
  });
  sb.text(260, 208, "(n − 1)^{2} + (n + 1)^{2} − 2n^{2} = 2 for every n", { size: 13, fill: PURPLE });
  return sb.build();
}

// ───────────── (a + b)^2 ─────────────
function sq1(): Scene {
  const sb = new SceneBuilder(520, 262, "A square of side a + b is a^{2} + ab + ab + b^{2}");
  const A = 120, B = 70, x0 = 110, y0 = 20;
  box(sb, x0, y0, A, A, LBLUE, BLUE, "a^{2}", 22);
  box(sb, x0 + A, y0, B, A, LORANGE, ORANGE, "ab", 18);
  box(sb, x0, y0 + A, A, B, LORANGE, ORANGE, "ab", 18);
  box(sb, x0 + A, y0 + A, B, B, LGREEN, GREEN, "b^{2}", 18);
  sb.text(x0 + A / 2, y0 - 6, "a", { size: 15, fill: BLUE }); sb.text(x0 + A + B / 2, y0 - 6, "b", { size: 15, fill: GREEN });
  sb.text(x0 - 14, y0 + A / 2 + 5, "a", { size: 15, fill: BLUE }); sb.text(x0 - 14, y0 + A + B / 2 + 5, "b", { size: 15, fill: GREEN });
  sb.text(400, 90, "(a + b)^{2}", { size: 17, fill: INK });
  sb.text(400, 116, "= a^{2} + 2ab + b^{2}", { size: 15, fill: GREEN });
  sb.text(260, 252, "The whole square is the sum of its four parts", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── (a - b)^2 ─────────────
function sq2(): Scene {
  const sb = new SceneBuilder(520, 262, "A square of side a with two strips of width b removed leaves (a − b)^{2}");
  const A = 190, B = 60, x0 = 110, y0 = 20;
  box(sb, x0, y0, A - B, A - B, LGREEN, GREEN, "(a − b)^{2}", 15);
  box(sb, x0 + A - B, y0, B, A - B, LRED, RED, "", 14);
  box(sb, x0, y0 + A - B, A - B, B, LRED, RED, "", 14);
  box(sb, x0 + A - B, y0 + A - B, B, B, LYELLOW, YELLOW, "b^{2}", 14);
  sb.text(x0 + (A - B) / 2, y0 - 6, "a − b", { size: 14, fill: GREEN }); sb.text(x0 + A - B / 2, y0 - 6, "b", { size: 14, fill: RED });
  sb.text(x0 - 22, y0 + (A - B) / 2 + 5, "a − b", { size: 14, fill: GREEN }); sb.text(x0 - 12, y0 + A - B / 2 + 5, "b", { size: 14, fill: RED });
  sb.text(430, 70, "(a − b)^{2}", { size: 16, fill: INK });
  sb.text(430, 96, "= a^{2} − 2ab + b^{2}", { size: 14, fill: GREEN });
  sb.text(430, 124, "each red strip is", { size: 12, fill: RED, bold: false });
  sb.text(430, 142, "b(a − b) and the", { size: 12, fill: INK, bold: false });
  sb.text(430, 160, "yellow corner is b^{2},", { size: 12, fill: INK, bold: false });
  sb.text(430, 178, "so take all three from a^{2}", { size: 12, fill: INK, bold: false });
  sb.text(260, 252, "a^{2} − 2b(a − b) − b^{2} = a^{2} − 2ab + b^{2}", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── (a + b + c)^2 ─────────────
function sq3(): Scene {
  const sb = new SceneBuilder(520, 270, "A square of side a + b + c has nine parts: a^{2}, b^{2}, c^{2} and six rectangles");
  const w = [100, 70, 50], x0 = 100, y0 = 22;
  const names = ["a", "b", "c"], cols = [[LBLUE, BLUE], [LGREEN, GREEN], [LORANGE, ORANGE]];
  let y = y0;
  for (let i = 0; i < 3; i++) {
    let x = x0;
    for (let j = 0; j < 3; j++) {
      const sq = i === j;
      const t = sq ? `${names[i]}^{2}` : names[Math.min(i, j)] + names[Math.max(i, j)];
      box(sb, x, y, w[j], w[i], sq ? cols[i][0] : LPURPLE, sq ? cols[i][1] : PURPLE, t, 15);
      x += w[j];
    }
    y += w[i];
  }
  let x = x0;
  names.forEach((n, j) => { sb.text(x + w[j] / 2, y0 - 6, n, { size: 14, fill: cols[j][1] }); x += w[j]; });
  let yy = y0; names.forEach((n, i) => { sb.text(x0 - 14, yy + w[i] / 2 + 5, n, { size: 14, fill: cols[i][1] }); yy += w[i]; });
  sb.text(400, 100, "(a + b + c)^{2}", { size: 16, fill: INK });
  sb.text(400, 126, "= a^{2} + b^{2} + c^{2}", { size: 14, fill: GREEN });
  sb.text(400, 148, "+ 2ab + 2bc + 2ca", { size: 14, fill: PURPLE });
  sb.text(260, 262, "Each of ab, bc and ca appears twice", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── a^2 = (a + b)(a - b) + b^2 ─────────────
function diff(): Scene {
  const sb = new SceneBuilder(520, 200, "Śrīdharācārya: a^{2} = (a + b)(a − b) + b^{2}, shown for a = 5 and b = 1");
  const u = 22;
  box(sb, 20, 20, 5 * u, 5 * u, LBLUE, BLUE, "a^{2}", 16);
  sb.text(20 + 2.5 * u, 150, "square of side 5", { size: 12, fill: BLUE, bold: false });
  sb.text(20 + 5 * u + 30, 80, "=", { size: 22, fill: INK });
  box(sb, 210, 24, 6 * u, 4 * u, LGREEN, GREEN, "(a + b)(a − b)", 14);
  sb.text(210 + 3 * u, 150, "6 by 4 = 24", { size: 12, fill: GREEN, bold: false });
  sb.text(210 + 6 * u + 22, 80, "+", { size: 22, fill: INK });
  box(sb, 400, 30, u, u, LORANGE, ORANGE, "", 14);
  sb.text(400 + u / 2, 150, "1 by 1 = 1", { size: 12, fill: ORANGE, bold: false });
  sb.text(260, 185, "25 = 24 + 1", { size: 14, fill: PURPLE });
  return sb.build();
}

// ───────────── algebra tiles ─────────────
function tiles(): Scene {
  const sb = new SceneBuilder(520, 262, "Algebra tiles: x^{2} + 7x + 12 = (x + 3)(x + 4)");
  const X = 80, u = 20, x0 = 60, y0 = 24;
  box(sb, x0, y0, X, X, LBLUE, BLUE, "x^{2}", 18);
  for (let i = 0; i < 4; i++) box(sb, x0 + X + i * u, y0, u, X, LGREEN, GREEN, i === 0 ? "x" : "", 11);
  for (let j = 0; j < 3; j++) box(sb, x0, y0 + X + j * u, X, u, LGREEN, GREEN, j === 0 ? "x" : "", 11);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) sb.rect(x0 + X + i * u, y0 + X + j * u, u, u, { fill: LORANGE, stroke: ORANGE, sw: 1.6 });
  sb.text(x0 + (X + 4 * u) / 2, y0 - 8, "x + 4", { size: 14, fill: INK });
  sb.text(x0 - 30, y0 + (X + 3 * u) / 2 + 5, "x + 3", { size: 14, fill: INK });
  sb.text(370, 60, "1 tile x^{2}", { size: 14, fill: BLUE }); sb.text(370, 86, "7 tiles x (3 + 4)", { size: 14, fill: GREEN }); sb.text(370, 112, "12 unit tiles (3 by 4)", { size: 14, fill: ORANGE });
  sb.text(370, 150, "x^{2} + 7x + 12", { size: 16, fill: INK }); sb.text(370, 176, "= (x + 3)(x + 4)", { size: 16, fill: GREEN });
  sb.text(260, 250, "The sides of the rectangle are the factors", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── splitting the middle term ─────────────
function split(): Scene {
  const sb = new SceneBuilder(520, 214, "Splitting the middle term: find a and b with a + b = p and ab = q");
  chip(sb, 130, 8, 260, 34, "x^{2} + px + q = (x + a)(x + b)", PURPLE, LPURPLE, 15);
  const rows: [string, string, string, string][] = [
    ["x^{2} + 7x + 12", "3 + 4 = 7 and 3 × 4 = 12", "(x + 3)(x + 4)", BLUE],
    ["x^{2} + 11x + 30", "5 + 6 = 11 and 5 × 6 = 30", "(x + 5)(x + 6)", GREEN],
    ["x^{2} − 5x + 6", "(−2) + (−3) = −5 and (−2)(−3) = 6", "(x − 2)(x − 3)", ORANGE],
  ];
  rows.forEach(([a, b, c, col], i) => {
    const y = 58 + i * 48;
    sb.text(14, y + 16, a, { size: 14, fill: col, anchor: "start" });
    sb.text(150, y + 16, b, { size: 12.5, fill: INK, anchor: "start", bold: false });
    sb.text(506, y + 16, c, { size: 14, fill: col, anchor: "end" });
  });
  sb.text(260, 206, "Split p into a and b; the product of the parts must equal q", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── a cube of edge a + b ─────────────
function cube(): Scene {
  const sb = new SceneBuilder(520, 268, "A cube of edge a + b: two cubes and six cuboids");
  /** an oblique box: front face w by h, depth d going up and right */
  const ob = (x: number, y: number, w: number, h: number, d: number, fill: string, stroke: string, t: string) => {
    sb.poly([[x, y], [x + d, y - d], [x + w + d, y - d], [x + w, y]], { fill: "#ffffff", stroke, sw: 1.6 });
    sb.poly([[x + w, y], [x + w + d, y - d], [x + w + d, y + h - d], [x + w, y + h]], { fill: "#e2e8f0", stroke, sw: 1.6 });
    sb.rect(x, y, w, h, { fill, stroke, sw: 2 });
    sb.text(x + w / 2, y + h / 2 + 5, t, { size: 14, fill: INK });
  };
  const A = 46, B = 28;
  ob(20, 70, A, A, 22, LBLUE, BLUE, "a^{3}");
  sb.text(20 + A / 2, 138, "1 cube a^{3}", { size: 12, fill: BLUE, bold: false });
  ob(150, 70, A, B, 22, LORANGE, ORANGE, "a^{2}b");
  sb.text(150 + A / 2, 138, "3 cuboids a^{2}b", { size: 12, fill: ORANGE, bold: false });
  ob(280, 70, B, A, 22, LORANGE, ORANGE, "ab^{2}");
  sb.text(280 + B / 2 + 10, 138, "3 cuboids ab^{2}", { size: 12, fill: ORANGE, bold: false });
  ob(410, 70, B, B, 22, LGREEN, GREEN, "b^{3}");
  sb.text(410 + B / 2 + 10, 138, "1 cube b^{3}", { size: 12, fill: GREEN, bold: false });
  sb.text(260, 190, "(a + b)^{3} = a^{3} + 3a^{2}b + 3ab^{2} + b^{3}", { size: 16, fill: INK });
  sb.text(260, 216, "(a − b)^{3} = a^{3} − 3a^{2}b + 3ab^{2} − b^{3}", { size: 14, fill: PURPLE });
  sb.text(260, 250, "In (a − b)^{3} the signs alternate: plus, minus, plus, minus", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ───────────── sum and difference of cubes ─────────────
function cubes2(): Scene {
  const sb = new SceneBuilder(520, 150, "Sum and difference of cubes, and the second factor");
  chip(sb, 10, 10, 240, 40, "x^{3} − y^{3}", BLUE, LBLUE, 16);
  sb.text(130, 76, "= (x − y)(x^{2} + xy + y^{2})", { size: 13, fill: INK });
  chip(sb, 270, 10, 240, 40, "x^{3} + y^{3}", GREEN, LGREEN, 16);
  sb.text(390, 76, "= (x + y)(x^{2} − xy + y^{2})", { size: 13, fill: INK });
  sb.text(260, 112, "The second factor never splits further with real numbers", { size: 12.5, fill: GREY, bold: false });
  sb.text(260, 134, "x^{3} + y^{3} + z^{3} − 3xyz = (x + y + z)(x^{2} + y^{2} + z^{2} − xy − yz − zx)", { size: 12, fill: PURPLE, bold: false });
  return sb.build();
}

// ───────────── the pool ─────────────
function pool(): Scene {
  const sb = new SceneBuilder(520, 214, "The pool: length 12 m, breadth 8 m, area 96 m²");
  box(sb, 90, 30, 240, 160, LBLUE, BLUE, "area = 96 m²", 18);
  sb.text(210, 22, "length x = 12 m", { size: 14, fill: BLUE });
  sb.text(80, 114, "x − 4", { size: 14, fill: GREEN, anchor: "end" });
  sb.text(430, 70, "x(x − 4) = 96", { size: 15, fill: INK });
  sb.text(430, 98, "x^{2} − 4x − 96 = 0", { size: 15, fill: INK });
  sb.text(430, 126, "(x − 12)(x + 8) = 0", { size: 15, fill: GREEN });
  sb.text(430, 154, "x = 12 (not −8)", { size: 14, fill: ORANGE });
  return sb.build();
}

// ───────────── mind map ─────────────
function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Identity or equation", col: "#b45309", tint: "#fef3c7", leaves: ["True for all values", "Equation: some values", "Three squares give 2"] },
    { n: "2", t: "Squares", col: "#2563eb", tint: "#dbeafe", leaves: ["(a + b)² = a² + 2ab + b²", "(a − b)² = a² − 2ab + b²", "Area pictures"] },
    { n: "3", t: "Three letters", col: "#0f766e", tint: "#ccfbf1", leaves: ["(a + b + c)² has six terms", "Sum of four squares", "Not every guess is an identity"] },
    { n: "4", t: "Difference of squares", col: "#15803d", tint: "#dcfce7", leaves: ["a² − b² = (a + b)(a − b)", "Squares ending in 5", "Quick products"] },
    { n: "5", t: "Factorising", col: "#7c3aed", tint: "#ede9fe", leaves: ["Common factor first", "Algebra tiles", "Split the middle term"] },
    { n: "6", t: "Cubes", col: "#c2410c", tint: "#ffedd5", leaves: ["(a ± b)³ with alternating signs", "x³ ± y³ factors", "x − y divides xⁿ − yⁿ"] },
    { n: "7", t: "Three-letter cubes", col: "#b91c1c", tint: "#fee2e2", leaves: ["x³ + y³ + z³ − 3xyz", "If sum is 0, cubes add to 3xyz", "Sum of cubes from sums"] },
    { n: "8", t: "Rational expressions", col: "#a21caf", tint: "#fae8ff", leaves: ["Factorise first", "Cancel common factors", "Pools and tiles"] },
  ];
  return mindMapScene("Exploring Algebraic Identities: the whole chapter", ["ALGEBRAIC", "IDENTITIES", "ONE PAGE"], brs, [
    ["Test an identity", "with numbers such as", "a = b = c = 1", "#2563eb"],
    ["Look for squares", "and cubes inside", "the expression", "#7c3aed"],
    ["Common factor", "first, then split", "the middle term", "#c2410c"],
  ]);
}

export const AI_DIAGRAMS: Record<string, () => Scene> = {
  ai_squares: squares, ai_sq1: sq1, ai_sq2: sq2, ai_sq3: sq3, ai_diff: diff, ai_tiles: tiles, ai_split: split, ai_cube: cube,
  ai_cubes2: cubes2, ai_pool: pool, ai_mindmap: mindMap,
};
void [TEAL, LTEAL, LGREY, ORANGE, PURPLE];
