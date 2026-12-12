import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";

// The mind map of Class VIII Maths "A Story of Numbers" (Ganita Prakash, Part I, Chapter 3).
const INK = "#0f172a", GREY = "#64748b";

function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "A Story of Numbers: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Counting", col: "#b91c1c", tint: "#fee2e2", leaves: ["One-to-one mapping", "Sticks, sounds, symbols", "Number system, numerals"] },
    { n: "2", t: "Early systems", col: "#b45309", tint: "#fef3c7", leaves: ["Body parts, tally marks", "Counting in twos", "Grouping in 2, 5, 10, 20"] },
    { n: "3", t: "Roman system", col: "#2563eb", tint: "#dbeafe", leaves: ["I V X L C D M", "IV, IX, XL, XC, CD, CM", "Arithmetic is hard"] },
    { n: "4", t: "Idea of a base", col: "#0f766e", tint: "#ccfbf1", leaves: ["Egyptian: powers of 10", "Base n: 1, n, n^{2}, n^{3}", "n^{a}  ×  n^{b}  =  n^{a+b}"] },
    { n: "5", t: "Arithmetic in a base", col: "#15803d", tint: "#dcfce7", leaves: ["Add: n copies make 1 up", "Multiply by n: next one", "Abacus works in base 10"] },
    { n: "6", t: "Place value", col: "#7c3aed", tint: "#ede9fe", leaves: ["Mesopotamian: base 60", "Mayan: almost base 20", "Chinese rods: base 10"] },
    { n: "7", t: "Hindu system", col: "#c2410c", tint: "#ffedd5", leaves: ["Base 10, digits 0 to 9", "0: digit and number", "Brahmagupta's rules"] },
    { n: "8", t: "Changing the base", col: "#a21caf", tint: "#fae8ff", leaves: ["Use place values", "Digits 0 to base − 1", "Binary weights 1, 2, 4, 8"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 18, "A STORY", { size: 26, fill: "#ffffff" }); sb.text(cx, cy + 22, "OF NUMBERS", { size: 22, fill: "#fbbf24" });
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
    sb.text(mx - pw / 2 + 46, my + 5, b.t, { size: 14, fill: "#ffffff", anchor: "start" });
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
    ["Landmark numbers", "base n: 1, n, n^{2}, n^{3}, …", "the product of two is again one", "#2563eb"],
    ["Place value", "the position of a digit decides", "its value: 5 in 50 is 5 tens", "#7c3aed"],
    ["Zero", "needed as a digit in every place", "and in India also a number", "#c2410c"],
  ];
  rules.forEach(([a, b2, c2, col], i) => {
    const x = 90 + i * 430;
    sb.rect(x, 820, 400, 100, { rx: 16, fill: "#ffffff", stroke: col, sw: 2.6 });
    sb.rect(x, 820, 400, 34, { rx: 16, fill: col });
    sb.text(x + 200, 843, a, { size: 14.5, fill: "#ffffff" });
    sb.text(x + 200, 878, b2, { size: 13.5, fill: INK }); sb.text(x + 200, 900, c2, { size: 12, fill: INK, bold: false });
  });
  return sb.build();
}

export const SN_DIAGRAMS_3: Record<string, () => Scene> = { sn_mindmap: mindMap };
