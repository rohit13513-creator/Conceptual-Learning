import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { INK, GREY } from "./harmKit";

// Pictures for Class IX Biology "Reproduction: How Life Continues" (NCERT Exploration, Chapter 11): the figures of
// the teacher's notes (public/diagrams/repro9, login-only on the live site) and the mind map.

// [file number, width, height, title as in the notes]
const FIGURES: [number, number, number, string][] = [
  [1, 917, 1079, "Structure of DNA (double helix)"],
  [2, 1200, 346, "Binary fission in amoeba"],
  [3, 669, 303, "Multiple fission"],
  [4, 806, 302, "Budding in hydra"],
  [5, 758, 247, "Budding in yeast"],
  [6, 1200, 591, "Real budding yeast and hydra under a microscope"],
  [7, 484, 630, "Fragmentation in Spirogyra"],
  [8, 1140, 440, "Regeneration in hydra and planaria"],
  [9, 1200, 527, "Spore formation in fungi"],
  [10, 1200, 303, "Natural vegetative propagation by leaf, stem and root"],
  [11, 853, 450, "Growing a plant by cutting"],
  [12, 395, 250, "Layering"],
  [13, 544, 538, "Stock and scion in grafting"],
  [14, 1200, 743, "Steps of grafting"],
  [15, 1200, 445, "Steps of tissue culture"],
  [16, 1200, 610, "Tissue culture in banana farming"],
  [17, 1200, 355, "Eight combinations from three pairs of characters"],
  [18, 612, 196, "Longitudinal section of a flower"],
  [19, 690, 711, "Structure of a pistil"],
  [20, 1178, 660, "Self-pollination and cross-pollination"],
  [21, 1200, 305, "Flowers of tomato, wheat and papaya"],
  [22, 1046, 641, "Fruit set and fruit drop in apple orchards"],
  [23, 615, 728, "Growth of the pollen tube and fertilisation"],
  [24, 520, 223, "Change of ovary into fruit and ovule into seed"],
  [25, 1200, 532, "Hairy seeds dispersed by wind"],
  [26, 334, 512, "P. Maheshwari"],
  [27, 1200, 720, "Life cycle of a butterfly"],
  [28, 1200, 731, "Male reproductive system"],
  [29, 1200, 378, "Structure of a sperm and an egg"],
  [30, 1200, 940, "Female reproductive system"],
  [31, 433, 229, "Fertilisation of an egg by a sperm"],
  [32, 304, 512, "Subhash Mukhopadhyay"],
  [33, 1086, 448, "Main stages of a 28-day menstrual cycle"],
  [34, 1033, 718, "Sex determination in humans"],
  [35, 706, 596, "Baby in the uterus with placenta and umbilical cord"],
  [36, 1200, 688, "Copper-T placed in the uterus"],
  [37, 445, 328, "Stem cutting planted in soil"],
  [38, 639, 700, "A plant grown by layering"],
  [39, 668, 612, "Bread mould seen under a microscope"],
];

const pad = (n: number) => String(n).padStart(2, "0");
const picture = ([n, w, h, title]: [number, number, number, string]) => (): Scene => ({ w, h, items: [{ k: "image", href: `/diagrams/repro9/fig${pad(n)}.webp`, w, h }], caption: `Fig. ${n}: ${title}` });

function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n = 28): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, m = 1 - t;
    out.push([m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]);
  }
  return out;
}
const route = (sb: SceneBuilder, pts: Pt[], stroke: string, sw: number) => sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "), pts, { stroke, sw });

function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Reproduction: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "DNA and variation", col: "#b91c1c", tint: "#fee2e2", leaves: ["DNA carries the instructions", "Copied before a cell divides", "Small changes give variation"] },
    { n: "2", t: "Asexual", col: "#b45309", tint: "#fef3c7", leaves: ["One parent, mitosis, clones", "Fission, budding, fragments", "Regeneration, spores"] },
    { n: "3", t: "Vegetative", col: "#2563eb", tint: "#dbeafe", leaves: ["Natural: leaf, stem, root", "Cutting and layering", "Grafting, tissue culture"] },
    { n: "4", t: "Sexual", col: "#0f766e", tint: "#ccfbf1", leaves: ["Gametes made by meiosis", "46 halves to 23", "Zygote has 46 again"] },
    { n: "5", t: "Flowering plants", col: "#15803d", tint: "#dcfce7", leaves: ["Pollination: self or cross", "Pollen tube, fertilisation", "Ovule to seed, ovary to fruit"] },
    { n: "6", t: "Animals", col: "#7c3aed", tint: "#ede9fe", leaves: ["External fertilisation", "Internal fertilisation", "Larva and metamorphosis"] },
    { n: "7", t: "Humans", col: "#c2410c", tint: "#ffedd5", leaves: ["Puberty and adolescence", "Menstrual cycle, pregnancy", "XX is a girl, XY is a boy"] },
    { n: "8", t: "Health", col: "#a21caf", tint: "#fae8ff", leaves: ["Hygiene and good habits", "STIs: condoms protect", "Methods of contraception"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 12, "LIFE", { size: 30, fill: "#ffffff" }); sb.text(cx, cy + 22, "continues", { size: 19, fill: "#fbbf24" });
  const slots = [110, 300, 490, 680];
  const pw = 232, ph = 44, lw = 272, lh = 32, gap = 9, off = 300;
  brs.forEach((b, i) => {
    const rt = i < 4;
    const my = rt ? slots[i] : slots[7 - i];
    const mx = rt ? cx + off : cx - off;
    const an = Math.atan2(my - cy, mx - cx);
    const sx = cx + Math.cos(an) * 104, sy = cy + Math.sin(an) * 104;
    const ex = rt ? mx - pw / 2 : mx + pw / 2, ey = my;
    const limb = bez([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey]);
    route(sb, limb, b.col, 9);
    route(sb, limb, "#ffffff", 2);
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
    ["Two ways", "asexual: one parent, copies", "sexual: two parents, variation", "#2563eb"],
    ["In a flower", "pollination comes first,", "then fertilisation", "#b45309"],
    ["In humans", "egg and sperm: 23 each,", "zygote: 46 chromosomes", "#7c3aed"],
  ];
  rules.forEach(([a, b2, c2, col], i) => {
    const x = 90 + i * 430;
    sb.rect(x, 820, 400, 100, { rx: 16, fill: "#ffffff", stroke: col, sw: 2.6 });
    sb.rect(x, 820, 400, 34, { rx: 16, fill: col });
    sb.text(x + 200, 843, a, { size: 14.5, fill: "#ffffff" });
    sb.text(x + 200, 878, b2, { size: 13.5, fill: INK }); sb.text(x + 200, 900, c2, { size: 13.5, fill: INK });
  });
  return sb.build();
}

export const REPRO_DIAGRAMS: Record<string, () => Scene> = {
  ...Object.fromEntries(FIGURES.map((f) => [`rp_fig${pad(f[0])}`, picture(f)])),
  rp_mindmap: mindMap,
};
