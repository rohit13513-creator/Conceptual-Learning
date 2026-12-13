import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, PURPLE, LPURPLE, GREY, RED, LRED, TEAL, LTEAL, LYELLOW } from "./harmKit";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Science "Light: Mirrors and Lenses" (Curiosity, Chapter 10).
// Names and captions sit below a picture, never over it. Positions are fixed numbers, so every picture is the same each time.

const BG = "#f8fafc";
const RAY = "#d97706";
type P = [number, number];
const arcPts = (cx: number, cy: number, r: number, a0: number, a1: number, n = 24): P[] => { const o: P[] = []; for (let k = 0; k <= n; k++) { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; o.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); } return o; };

// one reflected ray of a vertical beam on a circular mirror (centre cx, cy, radius R); concave faces the beam
function bounce(x: number, cx: number, cy: number, R: number, concave: boolean): { hit: P; dir: P } {
  const dx = x - cx; const s = Math.sqrt(Math.max(R * R - dx * dx, 1));
  const hy = concave ? cy + s : cy - s;
  const nx = (cx - x), ny = (cy - hy); const nl = Math.hypot(nx, ny); const n: P = [nx / nl, ny / nl];
  const d: P = [0, 1]; const dot = d[0] * n[0] + d[1] * n[1];
  return { hit: [x, hy], dir: [d[0] - 2 * dot * n[0], d[1] - 2 * dot * n[1]] };
}

function smile(sb: SceneBuilder, x: number, y: number, r: number, inv: boolean, fill = "#fde68a") {
  sb.circle(x, y, r, { fill, stroke: "#92400e", sw: 2 });
  sb.circle(x - r * 0.35, y + (inv ? r * 0.25 : -r * 0.25), r * 0.1, { fill: "#1f2937" }); sb.circle(x + r * 0.35, y + (inv ? r * 0.25 : -r * 0.25), r * 0.1, { fill: "#1f2937" });
  sb.curve([x - r * 0.4, y + (inv ? -r * 0.3 : r * 0.3)], [x, y + (inv ? -r * 0.7 : r * 0.7)], [x + r * 0.4, y + (inv ? -r * 0.3 : r * 0.3)], { stroke: "#7c2d12", sw: 2 });
}

// ── the two sides of a steel spoon ──
function spoon(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 1: the two sides of a shiny steel spoon");
  sb.rect(0, 0, 720, 360, { fill: BG });
  const sp = (x: number, inner: boolean) => {
    sb.rect(x - 8, 170, 16, 110, { rx: 6, fill: "#cbd5e1", stroke: "#475569", sw: 2 });
    sb.ellipse(x, 120, 62, 82, { fill: "#e2e8f0", stroke: "#475569", sw: 4 });
    sb.ellipse(x, 120, 48, 68, { fill: "#f1f5f9", stroke: "#94a3b8", sw: 1.5 });
    smile(sb, x, 120, inner ? 34 : 15, inner, "#fde68a");
  };
  sp(180, true); sp(540, false);
  sb.text(180, 306, "Inner side (curves inwards)", { size: 14, fill: INK }); sb.text(180, 326, "inverted image of the face: concave mirror", { size: 12, fill: GREY });
  sb.text(540, 306, "Outer side (bulges outwards)", { size: 14, fill: INK }); sb.text(540, 326, "erect, smaller image: convex mirror", { size: 12, fill: GREY });
  sb.text(360, 350, "A spoon is a curved mirror, so its images look different from a plane mirror", { size: 12.5, fill: INK });
  return sb.build();
}

// ── concave and convex mirrors ──
function mirrors(): Scene {
  const sb = new SceneBuilder(760, 400, "Fig. 2: concave and convex mirrors (light comes from the right)");
  sb.rect(0, 0, 760, 400, { fill: BG });
  const hatch = (pts: P[], dx: number) => pts.forEach((p, k) => { if (k % 2 === 0) sb.line(p[0], p[1], p[0] - dx, p[1] + 10, { stroke: "#64748b", sw: 1.5 }); });
  // concave: centre of sphere to the right
  // concave mirror drawn at left: arc curving inwards (bulging away from the light)
  const c1: P[] = arcPts(330, 150, 160, 150, 210, 18); // arc on left of centre 330: bulges left
  sb.poly(c1, { stroke: INK, sw: 5, close: false }); hatch(c1, 14);
  sb.circle(330, 150, 4, { fill: RED }); sb.text(330, 140, "C", { size: 12, fill: RED });
  [90, 150, 210].forEach((y) => sb.arrow(300, y, 215, y + (y === 150 ? 0 : 0), { stroke: RAY, sw: 2 }));
  sb.text(200, 300, "Concave mirror", { size: 15, fill: INK }); sb.text(200, 320, "reflecting surface curves inwards", { size: 12, fill: GREY }); sb.text(200, 338, "like the inside of a spoon", { size: 12, fill: GREY });
  // convex mirror: bulges towards the light
  const c2: P[] = arcPts(500, 150, 110, -30, 30, 18);
  sb.poly(c2, { stroke: INK, sw: 5, close: false }); hatch(c2, 14);
  [110, 150, 190].forEach((y) => sb.arrow(700, y, 625, y, { stroke: RAY, sw: 2 }));
  sb.text(560, 300, "Convex mirror", { size: 15, fill: INK }); sb.text(560, 320, "reflecting surface curves outwards", { size: 12, fill: GREY }); sb.text(560, 338, "like the back of a spoon", { size: 12, fill: GREY });
  sb.text(380, 380, "The hatched side is the non-reflecting back of the mirror", { size: 12.5, fill: INK });
  return sb.build();
}

// ── making a spherical mirror ──
function making(): Scene {
  const sb = new SceneBuilder(720, 360, "Fig. 3: the coated side decides the type of mirror");
  sb.rect(0, 0, 720, 360, { fill: BG });
  const piece = (x: number, coatOutside: boolean) => {
    const arc = arcPts(x + 80, 130, 120, 150, 210, 16).map((p): P => [p[0], p[1]]);
    const arc2 = arc.map((p): P => [p[0] + 14, p[1]]);
    sb.poly([...arc, ...arc2.slice().reverse()], { fill: "#bae6fd", stroke: BLUE, sw: 2 });
    sb.poly(coatOutside ? arc : arc2, { stroke: "#475569", sw: 6, close: false });
    sb.arrow(x + 190, 90, x + 120, 90, { stroke: RAY, sw: 2.5 });
    sb.arrow(x + 190, 170, x + 120, 170, { stroke: RAY, sw: 2.5 });
  };
  piece(40, true); piece(390, false);
  sb.text(160, 250, "Coating on the outer (bulging) surface", { size: 13, fill: INK }); sb.text(160, 270, "light reflects from the inner surface", { size: 12, fill: GREY }); sb.text(160, 290, "Concave mirror", { size: 14.5, fill: "#166534" });
  sb.text(520, 250, "Coating on the inner (hollow) surface", { size: 13, fill: INK }); sb.text(520, 270, "light reflects from the outer surface", { size: 12, fill: GREY }); sb.text(520, 290, "Convex mirror", { size: 14.5, fill: "#1d4ed8" });
  sb.text(360, 336, "A flat glass piece is ground and polished into a curve, then coated with a thin shiny layer like aluminium", { size: 12, fill: GREY });
  return sb.build();
}

// ── images formed by different mirrors ──
function images(): Scene {
  const sb = new SceneBuilder(780, 420, "Fig. 4: how the image changes with the type of mirror");
  sb.rect(0, 0, 780, 420, { fill: BG });
  const panel = (x: number, title: string, line1: string, line2: string, kind: "plane" | "ccclose" | "ccfar" | "cx") => {
    sb.rect(x, 16, 180, 290, { rx: 12, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
    const base = 250;
    const mx = kind === "plane" ? x + 70 : kind === "ccclose" ? x + 60 : kind === "ccfar" ? x + 30 : x + 70;
    if (kind === "plane") sb.line(mx, 60, mx, 250, { stroke: INK, sw: 5 });
    else if (kind === "cx") sb.poly(arcPts(mx - 110, 150, 140, -28, 28, 14), { stroke: INK, sw: 5, close: false });
    else sb.poly(arcPts(mx + 140, 150, 140, 152, 208, 14), { stroke: INK, sw: 5, close: false });
    const obj = (ax: number, h: number) => sb.arrow(ax, base, ax, base - h, { stroke: BLUE, sw: 4 });
    if (kind === "plane") { obj(x + 130, 70); sb.arrow(x + 10, base, x + 10, base - 70, { stroke: RED, sw: 4, dash: "5 4" }); }
    if (kind === "cx") { obj(x + 150, 80); sb.arrow(x + 40, base, x + 40, base - 30, { stroke: RED, sw: 4, dash: "5 4" }); }
    if (kind === "ccclose") { obj(x + 120, 50); sb.arrow(x + 15, base, x + 15, base - 100, { stroke: RED, sw: 4, dash: "5 4" }); }
    if (kind === "ccfar") { obj(x + 155, 60); sb.arrow(x + 95, base, x + 95, base + 36, { stroke: RED, sw: 4 }); }
    sb.line(x + 8, base, x + 172, base, { stroke: "#94a3b8", sw: 1.5, dash: "4 4" });
    sb.text(x + 90, 334, title, { size: 13.5, fill: INK }); sb.text(x + 90, 354, line1, { size: 11.5, fill: GREY }); sb.text(x + 90, 372, line2, { size: 11.5, fill: GREY });
  };
  panel(10, "Plane mirror", "always erect, same size", "as far behind as in front", "plane");
  panel(200, "Concave: close", "erect and enlarged", "(behind the mirror)", "ccclose");
  panel(390, "Concave: far", "inverted, in front,", "enlarged then smaller", "ccfar");
  panel(580, "Convex mirror", "always erect and smaller", "gets a bit smaller as it moves away", "cx");
  sb.text(390, 406, "Blue arrow: object.  Red arrow: image (dashed means behind the mirror)", { size: 12, fill: INK });
  return sb.build();
}

// ── incident ray, reflected ray, normal ──
function reflect(): Scene {
  const sb = new SceneBuilder(720, 380, "Fig. 5: reflection of a ray from a plane mirror");
  sb.rect(0, 0, 720, 380, { fill: BG });
  sb.line(120, 260, 600, 260, { stroke: INK, sw: 6 });
  for (let x = 130; x < 600; x += 18) sb.line(x, 260, x - 10, 274, { stroke: "#64748b", sw: 1.5 });
  const O: P = [360, 260];
  sb.line(360, 260, 360, 40, { stroke: GREY, sw: 2, dash: "6 5" });
  sb.arrow(190, 100, 355, 255, { stroke: RAY, sw: 3 });
  sb.arrow(365, 255, 530, 100, { stroke: RAY, sw: 3 });
  sb.poly(arcPts(360, 260, 90, 90, 133, 10), { stroke: BLUE, sw: 2.5, close: false });
  sb.poly(arcPts(360, 260, 90, 47, 90, 10), { stroke: GREEN, sw: 2.5, close: false });
  sb.text(318, 176, "i", { size: 17, fill: BLUE }); sb.text(402, 176, "r", { size: 17, fill: "#166534" });
  sb.text(358, 290, "O", { size: 15, fill: INK }); sb.text(386, 56, "Normal", { size: 13, fill: GREY, anchor: "start" });
  sb.text(160, 88, "Incident ray", { size: 13, fill: "#b45309" }); sb.text(560, 88, "Reflected ray", { size: 13, fill: "#b45309" });
  sb.text(360, 322, "Angle of incidence i = angle of reflection r", { size: 14, fill: INK });
  sb.text(360, 346, "The incident ray, the normal and the reflected ray all lie in the same plane", { size: 12.5, fill: GREY });
  void O;
  return sb.build();
}

// ── parallel beams on plane, concave and convex mirrors ──
function parallel(): Scene {
  const sb = new SceneBuilder(780, 420, "Fig. 6: a parallel beam on a plane, a concave and a convex mirror");
  sb.rect(0, 0, 780, 420, { fill: BG });
  // plane
  sb.rect(10, 14, 240, 300, { rx: 10, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
  sb.line(30, 260, 230, 260, { stroke: INK, sw: 5 });
  [60, 110, 160].forEach((x) => { sb.arrow(x - 40, 90, x, 258, { stroke: RAY, sw: 2.2 }); sb.arrow(x, 258, x + 40, 90, { stroke: RAY, sw: 2.2 }); });
  // concave
  sb.rect(270, 14, 240, 300, { rx: 10, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
  sb.poly(arcPts(390, 40, 220, 245, 295, 20).map((p): P => [p[0], p[1]]), { stroke: INK, sw: 5, close: false });
  [-60, -30, 0, 30, 60].forEach((dx) => { const x = 390 + dx; const b = bounce(x, 390, 40, 220, true); const t = (130 - b.hit[1]) / b.dir[1] * -1; void t; sb.arrow(x, 50, x, b.hit[1] - 2, { stroke: RAY, sw: 2 }); const len = 120; sb.arrow(b.hit[0], b.hit[1], b.hit[0] + b.dir[0] * len, b.hit[1] + b.dir[1] * len, { stroke: RAY, sw: 2 }); });
  sb.circle(390, 150, 4, { fill: RED });
  // convex
  sb.rect(530, 14, 240, 300, { rx: 10, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
  sb.poly(arcPts(650, 450, 220, 65, 115, 20), { stroke: INK, sw: 5, close: false });
  [-60, -30, 0, 30, 60].forEach((dx) => { const x = 650 + dx; const b = bounce(x, 650, 450, 220, false); sb.arrow(x, 50, x, b.hit[1] - 2, { stroke: RAY, sw: 2 }); const len = 90; sb.arrow(b.hit[0], b.hit[1], b.hit[0] + b.dir[0] * len, b.hit[1] + b.dir[1] * len, { stroke: RAY, sw: 2 }); });
  sb.text(130, 344, "Plane mirror", { size: 14.5, fill: INK }); sb.text(130, 364, "stays parallel", { size: 12, fill: GREY });
  sb.text(390, 344, "Concave mirror", { size: 14.5, fill: INK }); sb.text(390, 364, "converges (comes together)", { size: 12, fill: GREY });
  sb.text(650, 344, "Convex mirror", { size: 14.5, fill: INK }); sb.text(650, 364, "diverges (spreads apart)", { size: 12, fill: GREY });
  sb.text(390, 400, "The laws of reflection hold at every point; the normals of a curved surface point in different directions", { size: 12, fill: INK });
  return sb.build();
}

// ── angle relations ──
function angles(): Scene {
  const sb = new SceneBuilder(760, 380, "Fig. 7: useful angle relations for a plane mirror");
  sb.rect(0, 0, 760, 380, { fill: BG });
  sb.line(40, 260, 400, 260, { stroke: INK, sw: 6 });
  sb.line(220, 260, 220, 50, { stroke: GREY, sw: 2, dash: "6 5" });
  sb.arrow(100, 80, 216, 256, { stroke: RAY, sw: 3 }); sb.arrow(224, 256, 340, 80, { stroke: RAY, sw: 3 });
  sb.poly(arcPts(220, 260, 70, 90, 124, 8), { stroke: BLUE, sw: 2.5, close: false }); sb.poly(arcPts(220, 260, 70, 56, 90, 8), { stroke: GREEN, sw: 2.5, close: false });
  sb.text(194, 200, "i", { size: 15, fill: BLUE }); sb.text(250, 200, "r", { size: 15, fill: "#166534" });
  sb.poly(arcPts(220, 260, 110, 124, 180, 10), { stroke: PURPLE, sw: 2.5, close: false });
  sb.text(112, 232, "90 degrees minus i", { size: 11.5, fill: PURPLE });
  const rows: [string, string][] = [["Ray and the mirror", "90 degrees minus i"], ["Between incident and reflected rays", "i + r = 2i"], ["Deviation of the ray", "180 degrees minus 2i"], ["Mirror turned by an angle", "reflected ray turns by twice that angle"], ["Ray along the normal", "i = 0 and r = 0, goes straight back"]];
  rows.forEach((r, k) => { const y = 40 + k * 66; sb.rect(440, y, 300, 56, { rx: 8, fill: "#ffffff", stroke: "#cbd5e1", sw: 1.8 }); sb.text(452, y + 22, r[0], { size: 12, fill: GREY, anchor: "start" }); sb.text(452, y + 44, r[1], { size: 13.5, fill: INK, anchor: "start" }); });
  sb.text(210, 320, "Angle with the mirror = 90 minus the angle with the normal", { size: 11.5, fill: INK });
  return sb.build();
}

// ── image in a plane mirror ──
function planeimage(): Scene {
  const sb = new SceneBuilder(740, 380, "Fig. 8: the image in a plane mirror");
  sb.rect(0, 0, 740, 380, { fill: BG });
  sb.line(370, 30, 370, 250, { stroke: INK, sw: 6 });
  for (let y = 40; y < 250; y += 16) sb.line(370, y, 382, y + 8, { stroke: "#64748b", sw: 1.5 });
  const cand = (x: number, c: string, dash: boolean, flip: boolean) => { sb.rect(x - 8, 150, 16, 60, { rx: 3, fill: dash ? "#fde68a" : "#fbbf24", stroke: "#92400e", sw: 2 }); sb.circle(x + (flip ? 4 : -4), 138, 9, { fill: dash ? "#fecaca" : "#fb923c", stroke: "#b91c1c", sw: 2 }); void c; };
  cand(210, "", false, false); cand(530, "", true, true);
  sb.arrow(210, 232, 366, 232, { stroke: GREY, sw: 2 }); sb.arrow(530, 232, 374, 232, { stroke: GREY, sw: 2 });
  sb.text(290, 224, "d", { size: 14, fill: INK }); sb.text(450, 224, "d", { size: 14, fill: INK });
  sb.text(210, 270, "Object", { size: 14, fill: INK }); sb.text(530, 270, "Image (behind the mirror)", { size: 14, fill: INK });
  const rows = ["Erect", "Same size as the object", "As far behind as the object is in front", "Laterally inverted (left appears right)", "Cannot be caught on a screen"];
  rows.forEach((t, k) => { sb.circle(60, 304 + k * 0, 0, {}); void t; });
  sb.text(370, 316, "Erect, same size, laterally inverted, cannot be caught on a screen", { size: 13, fill: INK });
  sb.text(370, 340, "Mirror moves by x: image moves by 2x.  Person walks at v: image comes towards the person at 2v", { size: 12, fill: GREY });
  sb.text(370, 362, "Smallest mirror for a full-length image: half the person's height", { size: 12, fill: GREY });
  return sb.build();
}

// ── full-length mirror ──
function fullbody(): Scene {
  const sb = new SceneBuilder(740, 380, "A mirror half the height is enough to see the whole body");
  sb.rect(0, 0, 740, 380, { fill: BG });
  sb.line(40, 300, 700, 300, { stroke: "#94a3b8", sw: 2 });
  // person at x=180, floor y=300, head top y=140, eye y=152
  sb.circle(180, 156, 14, { fill: "#fcd9b6", stroke: "#92400e", sw: 2 }); sb.rect(166, 170, 28, 70, { rx: 8, fill: "#3b82f6", stroke: "#1e3a8a", sw: 2 }); sb.line(172, 240, 172, 300, { stroke: "#1e293b", sw: 5 }); sb.line(188, 240, 188, 300, { stroke: "#1e293b", sw: 5 });
  sb.rect(500, 148, 8, 82, { fill: "#94a3b8", stroke: INK, sw: 2 });
  // rays: feet (180,300) -> mirror lower edge (500,230) -> eye (180,152)
  sb.arrow(188, 298, 498, 232, { stroke: RAY, sw: 2 }); sb.arrow(498, 232, 194, 156, { stroke: RAY, sw: 2 });
  sb.arrow(190, 144, 498, 150, { stroke: RAY, sw: 2 }); sb.arrow(498, 150, 194, 154, { stroke: RAY, sw: 2 });
  sb.line(500, 148, 500, 300, { stroke: "#94a3b8", sw: 1.5, dash: "4 4" });
  sb.text(620, 190, "Mirror: half the", { size: 13, fill: INK }); sb.text(620, 210, "person's height", { size: 13, fill: INK });
  sb.text(370, 340, "The lower edge is half the eye height above the floor, and the mirror reaches half-way up to the top of the head", { size: 12, fill: GREY });
  sb.text(370, 362, "Example: a 1.6 m person needs a mirror of 0.8 m", { size: 12.5, fill: INK });
  return sb.build();
}

// ── two inclined mirrors, one ray ──
function inclined(): Scene {
  const sb = new SceneBuilder(740, 400, "Fig. 9: a ray between two mirrors at 60 degrees");
  sb.rect(0, 0, 740, 400, { fill: BG });
  const O: P = [90, 330];
  const L = 300;
  const m2: P = [O[0] + L * 0.5, O[1] - L * 0.866];
  sb.line(O[0], O[1], O[0] + L, O[1], { stroke: INK, sw: 6 }); sb.line(O[0], O[1], m2[0], m2[1], { stroke: INK, sw: 6 });
  sb.text(O[0] + L + 20, O[1] + 6, "M1", { size: 14, fill: INK }); sb.text(m2[0] + 24, m2[1] + 6, "M2", { size: 14, fill: INK });
  sb.text(O[0] + 70, O[1] - 14, "60", { size: 13, fill: PURPLE });
  const a = 170; const A: P = [O[0] + a, O[1]]; const B: P = [O[0] + a * 0.5, O[1] - a * 0.866];
  const P0: P = [A[0] + 120 * 0.5, A[1] - 120 * 0.866];
  sb.arrow(P0[0], P0[1], A[0] + 4, A[1] - 6, { stroke: RAY, sw: 3 }); sb.arrow(A[0], A[1], B[0] + 4, B[1] + 4, { stroke: RAY, sw: 3 }); sb.arrow(B[0], B[1], B[0] + 250, B[1], { stroke: RAY, sw: 3 });
  sb.line(A[0], A[1], A[0], A[1] - 80, { stroke: GREY, sw: 1.5, dash: "5 4" });
  sb.text(A[0] + 84, A[1] - 40, "i1 = 30", { size: 12, fill: BLUE });
  sb.text(B[0] + 60, B[1] + 34, "i2 = 30", { size: 12, fill: BLUE });
  sb.text(560, 80, "i2 = 60 minus 30 = 30", { size: 13.5, fill: INK }); sb.text(560, 104, "i2 = (angle between mirrors) minus i1", { size: 11.5, fill: GREY });
  sb.text(560, 134, "Total turning = 360 minus 2 times the angle", { size: 11.5, fill: GREY }); sb.text(560, 154, "The final ray is parallel to M1", { size: 11.5, fill: GREY });
  sb.text(370, 386, "For mirrors at 90 degrees the ray turns by 180 degrees and goes back parallel to its path", { size: 12, fill: INK });
  return sb.build();
}

// ── periscope, kaleidoscope, corner reflector ──
function multi(): Scene {
  const sb = new SceneBuilder(780, 420, "Fig. 10: uses of multiple reflection");
  sb.rect(0, 0, 780, 420, { fill: BG });
  // periscope
  sb.rect(40, 40, 120, 250, { rx: 6, fill: "#f1f5f9", stroke: "#475569", sw: 2.5 });
  sb.line(55, 100, 145, 60, { stroke: INK, sw: 6 }); sb.line(55, 270, 145, 230, { stroke: INK, sw: 6 });
  sb.arrow(250, 80, 120, 80, { stroke: RAY, sw: 2.5 }); sb.arrow(100, 80, 100, 250, { stroke: RAY, sw: 2.5 }); sb.arrow(100, 250, 20, 250, { stroke: RAY, sw: 2.5 });
  sb.text(110, 322, "Periscope", { size: 14.5, fill: INK }); sb.text(110, 342, "two parallel mirrors at 45", { size: 11.5, fill: GREY }); sb.text(110, 358, "submarines, over walls", { size: 11.5, fill: GREY });
  // kaleidoscope
  const T: P[] = [[420, 80], [540, 280], [300, 280]];
  sb.poly(T, { fill: "#e0f2fe", stroke: BLUE, sw: 4 });
  [[420, 180], [380, 230], [460, 230]].forEach((b, k) => sb.circle(b[0], b[1], 11, { fill: ["#ef4444", "#22c55e", "#f59e0b"][k], stroke: INK, sw: 1.5 }));
  sb.text(420, 322, "Kaleidoscope", { size: 14.5, fill: INK }); sb.text(420, 342, "three mirrors at 60 degrees", { size: 11.5, fill: GREY }); sb.text(420, 358, "repeating patterns", { size: 11.5, fill: GREY });
  // corner reflector
  sb.line(600, 90, 600, 250, { stroke: INK, sw: 6 }); sb.line(600, 250, 760, 250, { stroke: INK, sw: 6 });
  sb.arrow(740, 150, 644, 246, { stroke: RAY, sw: 2.5 }); sb.arrow(640, 250, 604, 214, { stroke: RAY, sw: 2.5 }); sb.arrow(600, 210, 700, 110, { stroke: RAY, sw: 2.5 });
  sb.text(660, 322, "Corner reflector", { size: 14.5, fill: INK }); sb.text(660, 342, "two mirrors at 90 degrees", { size: 11.5, fill: GREY }); sb.text(660, 358, "cycle and Moon reflectors", { size: 11.5, fill: GREY });
  sb.text(390, 402, "Barber's shop mirrors give many images by multiple reflection", { size: 12.5, fill: INK });
  return sb.build();
}

// ── number of images between two mirrors ──
function nimages(): Scene {
  const sb = new SceneBuilder(760, 400, "Fig. 11: two mirrors at 90 degrees form 3 images");
  sb.rect(0, 0, 760, 400, { fill: BG });
  sb.line(340, 40, 340, 220, { stroke: INK, sw: 6 }); sb.line(340, 220, 600, 220, { stroke: INK, sw: 6 });
  sb.line(340, 220, 340, 380, { stroke: GREY, sw: 1.5, dash: "5 4" }); sb.line(340, 220, 80, 220, { stroke: GREY, sw: 1.5, dash: "5 4" });
  const dot = (x: number, y: number, t: string, f: string, d = false) => { sb.circle(x, y, 13, { fill: f, stroke: INK, sw: d ? 1.5 : 2.5, dash: d ? "4 3" : undefined }); sb.text(x, y + 5, t, { size: 12, fill: INK }); };
  dot(460, 130, "O", "#fde68a"); dot(220, 130, "I1", "#fecaca", true); dot(460, 310, "I2", "#fecaca", true); dot(220, 310, "I3", "#fecaca", true);
  sb.text(318, 36, "M1", { size: 13, fill: INK }); sb.text(604, 246, "M2", { size: 13, fill: INK });
  sb.text(380, 12, "", { size: 1, fill: INK });
  sb.text(600, 90, "I1: image in M1", { size: 12.5, fill: INK, anchor: "start" }); sb.text(600, 110, "I2: image in M2", { size: 12.5, fill: INK, anchor: "start" }); sb.text(600, 130, "I3: image in both", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(380, 392, "Number of images n = [360|angle] minus 1, so 90 degrees gives 4 minus 1 = 3", { size: 12.5, fill: INK });
  return sb.build();
}

// ── concentrating sunlight ──
function solar(): Scene {
  const sb = new SceneBuilder(740, 420, "Fig. 12: a concave mirror concentrates sunlight");
  sb.rect(0, 0, 740, 420, { fill: BG });
  sb.circle(120, 60, 30, { fill: "#fde047", stroke: "#a16207", sw: 3 });
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; sb.line(120 + 38 * Math.cos(a), 60 + 38 * Math.sin(a), 120 + 52 * Math.cos(a), 60 + 52 * Math.sin(a), { stroke: "#f59e0b", sw: 2.5 }); }
  sb.text(120, 128, "Sun", { size: 13, fill: INK });
  const cx = 470, cy = 20, R = 240;
  sb.poly(arcPts(cx, cy, R, 255, 285, 20), { stroke: INK, sw: 6, close: false });
  [-55, -28, 0, 28, 55].forEach((dx) => { const x = cx + dx; const b = bounce(x, cx, cy, R, true); sb.arrow(x, 40, x, b.hit[1] - 2, { stroke: RAY, sw: 2 }); const len = (b.dir[1] !== 0 ? (cy + R / 2 - b.hit[1]) / b.dir[1] : 100); sb.arrow(b.hit[0], b.hit[1], b.hit[0] + b.dir[0] * len, b.hit[1] + b.dir[1] * len, { stroke: RAY, sw: 2 }); });
  const fy = cy + R / 2;
  sb.rect(cx - 36, fy - 4, 72, 10, { fill: "#fef3c7", stroke: "#92400e", sw: 2 });
  sb.circle(cx, fy - 8, 5, { fill: "#ef4444" });
  sb.curve([cx - 4, fy - 14], [cx - 12, fy - 28], [cx - 2, fy - 40], { stroke: "#94a3b8", sw: 2.5 }); sb.curve([cx + 4, fy - 14], [cx + 12, fy - 26], [cx + 2, fy - 38], { stroke: "#94a3b8", sw: 2.5 });
  sb.text(cx + 120, fy + 6, "paper starts to smoke", { size: 12.5, fill: INK, anchor: "start" });
  sb.rect(40, 340, 660, 62, { rx: 10, fill: LRED, stroke: RED, sw: 2 });
  sb.text(370, 364, "Safety: only with an adult. Never look at the Sun or its image in the mirror,", { size: 12.5, fill: INK }); sb.text(370, 384, "and never point the bright spot at anyone's face or eyes", { size: 12.5, fill: INK });
  return sb.build();
}

// ── convex and concave lenses ──
function lenses(): Scene {
  const sb = new SceneBuilder(780, 400, "Fig. 13: a convex lens converges and a concave lens diverges a parallel beam");
  sb.rect(0, 0, 780, 400, { fill: BG });
  const lensShape = (x: number, convex: boolean) => {
    const up: P[] = [], dn: P[] = [];
    for (let k = 0; k <= 14; k++) { const t = k / 14; const y = 50 + t * 180; const bulge = convex ? 26 * Math.sin(Math.PI * t) : 26 * (1 - Math.sin(Math.PI * t)) + 4; up.push([x - (convex ? bulge : bulge), y]); dn.push([x + (convex ? bulge : bulge), y]); }
    sb.poly([...up, ...dn.slice().reverse()], { fill: "#bae6fd", stroke: BLUE, sw: 3 });
  };
  sb.rect(10, 14, 370, 300, { rx: 10, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 }); sb.rect(400, 14, 370, 300, { rx: 10, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
  lensShape(150, true);
  [90, 140, 190].forEach((y, k) => { sb.arrow(30, y, 124, y, { stroke: RAY, sw: 2 }); sb.arrow(176, y, 330, 140 + (140 - y) * 0 + (y - 140) * -0.0 + 0, { stroke: RAY, sw: 2 }); void k; });
  sb.circle(330, 140, 4, { fill: RED }); sb.text(330, 124, "F", { size: 12, fill: RED });
  lensShape(560, false);
  [90, 140, 190].forEach((y) => { sb.arrow(410, y, 536, y, { stroke: RAY, sw: 2 }); const dy = (y - 140) * 0.7; sb.arrow(584, y, 740, y + dy * 2.2, { stroke: RAY, sw: 2 }); if (y !== 140) sb.line(584, y, 483, 140, { stroke: "#94a3b8", sw: 1.2, dash: "4 4" }); });
  sb.circle(483, 140, 4, { fill: RED });
  sb.text(150, 344, "Convex lens", { size: 14.5, fill: INK }); sb.text(150, 364, "thicker at the middle, converging lens", { size: 12, fill: GREY });
  sb.text(560, 344, "Concave lens", { size: 14.5, fill: INK }); sb.text(560, 364, "thicker at the edges, diverging lens", { size: 12, fill: GREY });
  sb.text(390, 392, "A thin flat glass plate lets a parallel beam pass straight through", { size: 12, fill: INK });
  return sb.build();
}

// ── pencil in a tumbler of water ──
function tumbler(): Scene {
  const sb = new SceneBuilder(720, 380, "Fig. 14: a pencil behind a tumbler of water");
  sb.rect(0, 0, 720, 380, { fill: BG });
  sb.poly([[170, 60], [310, 60], [296, 280], [184, 280]], { fill: "#f1f5f9", stroke: "#475569", sw: 3 });
  sb.poly([[176, 160], [304, 160], [296, 280], [184, 280]], { fill: "#bae6fd", stroke: "#0369a1", sw: 2 });
  sb.rect(236, 70, 8, 90, { fill: "#f59e0b", stroke: "#92400e", sw: 1.5 });
  sb.rect(232, 160, 16, 110, { fill: "#f59e0b", stroke: "#92400e", sw: 1.5 });
  sb.text(240, 318, "Pencil in the tumbler", { size: 13.5, fill: INK });
  const rows: [string, string][] = [["Above the water", "pencil looks normal"], ["Seen through the water", "looks thicker (enlarged), and may look shifted"], ["Why", "round water: thicker in the middle than edges"], ["So", "the water acts like a convex lens"]];
  rows.forEach((r, k) => { const y = 50 + k * 68; sb.rect(400, y, 300, 58, { rx: 8, fill: "#ffffff", stroke: "#cbd5e1", sw: 1.8 }); sb.text(412, y + 22, r[0], { size: 13, fill: INK, anchor: "start" }); sb.text(412, y + 44, r[1], { size: 11, fill: GREY, anchor: "start" }); });
  sb.text(360, 362, "A water-filled tumbler can behave like a convex lens", { size: 12.5, fill: INK });
  return sb.build();
}

// ── uses of mirrors ──
function uses(): Scene {
  const sb = new SceneBuilder(780, 420, "Uses of concave and convex mirrors");
  sb.rect(0, 0, 780, 420, { fill: BG });
  sb.rect(20, 20, 360, 340, { rx: 12, fill: LGREEN, stroke: GREEN, sw: 2.5 }); sb.rect(400, 20, 360, 340, { rx: 12, fill: LBLUE, stroke: BLUE, sw: 2.5 });
  sb.text(200, 54, "Concave mirrors: gather light or enlarge", { size: 15, fill: "#166534" }); sb.text(580, 54, "Convex mirrors: give a wide view", { size: 15, fill: "#1d4ed8" });
  const a = ["Reflectors of torches and headlights", "Dental mirrors: enlarged view of teeth", "ENT doctors' mirrors for ear, nose, throat", "Main mirrors of reflecting telescopes", "Solar cookers and solar concentrators"];
  const b = ["Side-view mirrors of vehicles", "Road safety mirrors at sharp bends", "Surveillance mirrors in big stores", "", "Always give a smaller, erect image"];
  a.forEach((t, k) => { sb.circle(46, 100 + k * 50, 7, { fill: "#22c55e", stroke: "#166534", sw: 1.5 }); sb.text(62, 105 + k * 50, t, { size: 12.5, fill: INK, anchor: "start" }); });
  b.forEach((t, k) => { if (!t) return; sb.circle(426, 100 + k * 50, 7, { fill: "#3b82f6", stroke: "#1e3a8a", sw: 1.5 }); sb.text(442, 105 + k * 50, t, { size: 12.5, fill: INK, anchor: "start" }); });
  sb.rect(20, 372, 740, 40, { rx: 8, fill: LYELLOW, stroke: "#ca8a04", sw: 2 });
  sb.text(390, 397, "'Objects in mirror are closer than they appear': a convex mirror makes a vehicle look farther away", { size: 12.5, fill: INK });
  return sb.build();
}

function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "Spherical mirrors", col: "#7c3aed", tint: "#ede9fe", leaves: ["Concave: curves inwards", "Convex: curves outwards", "Made by coating"] },
    { n: "2", t: "Images in mirrors", col: "#2563eb", tint: "#dbeafe", leaves: ["Plane: erect, same size", "Concave: changes", "Convex: erect, smaller"] },
    { n: "3", t: "Uses of mirrors", col: "#0f766e", tint: "#ccfbf1", leaves: ["Concave: torch, dentist", "Convex: rear-view", "Solar concentrators"] },
    { n: "4", t: "Laws of reflection", col: "#c2410c", tint: "#ffedd5", leaves: ["i = r", "One plane", "Normal is at 90 degrees"] },
    { n: "5", t: "Angle relations", col: "#15803d", tint: "#dcfce7", leaves: ["90 minus i", "2i between rays", "Deviation 180 minus 2i"] },
    { n: "6", t: "Plane mirror image", col: "#a21caf", tint: "#fae8ff", leaves: ["Same distance behind", "Mirror moves x, image 2x", "Half-height mirror"] },
    { n: "7", t: "Multiple reflection", col: "#0369a1", tint: "#e0f2fe", leaves: ["Turning 360 minus 2 theta", "Images [360|theta] minus 1", "Periscope, kaleidoscope"] },
    { n: "8", t: "Lenses", col: "#b91c1c", tint: "#fee2e2", leaves: ["Convex: converges", "Concave: diverges", "Spectacles, cameras"] },
  ];
  return mindMapScene("Light: Mirrors and Lenses: the whole chapter", ["LIGHT", "MIRRORS", "AND LENSES"], brs, [
    ["Reflection:", "i = r, in one plane", "at every point of any mirror", "#2563eb"],
    ["Converge or diverge:", "concave mirror, convex lens", "converge a parallel beam", "#c2410c"],
    ["Convex mirror:", "wide view, smaller image", "concave: torch, dentist", "#15803d"],
  ]);
}

export const LI_DIAGRAMS: Record<string, () => Scene> = {
  li_spoon: spoon, li_mirrors: mirrors, li_making: making, li_images: images, li_reflect: reflect, li_parallel: parallel, li_angles: angles, li_planeimage: planeimage,
  li_fullbody: fullbody, li_inclined: inclined, li_multi: multi, li_nimages: nimages, li_solar: solar, li_lenses: lenses, li_tumbler: tumbler, li_uses: uses, li_mindmap: mindMap,
};
void [LORANGE, LPURPLE, LTEAL, TEAL, ORANGE, PURPLE];
