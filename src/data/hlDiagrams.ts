import { SceneBuilder, type Scene } from "../components/sceneKit";
import { INK, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, PURPLE, LPURPLE, GREY, RED, LRED, TEAL, LTEAL, LYELLOW } from "./harmKit";
import { mindMapScene, type Branch } from "./paDiagrams2";

// Pictures for Class VIII Science "Health: The Ultimate Treasure" (Curiosity, Chapter 3).
// Names and captions sit below a picture, never over it. Positions are fixed numbers, so every picture is the same each time.

const BG = "#f8fafc";
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

function person(sb: SceneBuilder, x: number, y: number, s: number, skin = "#fcd9b6", shirt = BLUE) {
  sb.circle(x, y - 22 * s, 9 * s, { fill: skin, stroke: "#92400e", sw: 1.4 });
  sb.rect(x - 9 * s, y - 12 * s, 18 * s, 26 * s, { rx: 5 * s, fill: shirt, stroke: "#1e293b", sw: 1.4 });
  sb.line(x - 4 * s, y + 14 * s, x - 4 * s, y + 32 * s, { stroke: "#1e293b", sw: 3 * s }); sb.line(x + 4 * s, y + 14 * s, x + 4 * s, y + 32 * s, { stroke: "#1e293b", sw: 3 * s });
}

// ── three aspects of health ──
function triangle(): Scene {
  const sb = new SceneBuilder(720, 380, "Fig. 1: three aspects of health");
  sb.rect(0, 0, 720, 380, { fill: BG });
  const box = (x: number, y: number, t: string, a: string, b: string, fill: string, stroke: string) => { sb.rect(x - 110, y - 36, 220, 72, { rx: 12, fill, stroke, sw: 2.5 }); sb.text(x, y - 8, t, { size: 16, fill: INK }); sb.text(x, y + 12, a, { size: 12, fill: GREY }); sb.text(x, y + 28, b, { size: 12, fill: GREY }); };
  sb.line(240, 100, 322, 160, { stroke: GREY, sw: 2.5 }); sb.line(480, 100, 398, 160, { stroke: GREY, sw: 2.5 }); sb.line(360, 242, 360, 264, { stroke: GREY, sw: 2.5 });
  box(130, 70, "Physical health", "body works well,", "efficient in tasks", "#bfdbfe", BLUE); box(590, 70, "Mental health", "positive mind,", "copes with problems", "#bbf7d0", GREEN); box(360, 300, "Social health", "gets along with", "friends and society", "#fed7aa", ORANGE);
  sb.circle(360, 190, 52, { fill: "#fef08a", stroke: "#a16207", sw: 3 }); sb.text(360, 186, "HEALTH", { size: 15, fill: INK }); sb.text(360, 206, "(WHO)", { size: 12, fill: GREY });
  sb.text(360, 372, "Complete physical, mental and social well-being, not merely the absence of disease", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── good and harmful habits ──
function habits(): Scene {
  const sb = new SceneBuilder(720, 400, "Fig. 2: habits that keep us healthy and habits that harm");
  sb.rect(0, 0, 720, 400, { fill: BG });
  sb.rect(30, 20, 320, 310, { rx: 12, fill: LGREEN, stroke: GREEN, sw: 2.5 }); sb.rect(370, 20, 320, 310, { rx: 12, fill: LRED, stroke: RED, sw: 2.5 });
  sb.text(190, 50, "Good habits", { size: 17, fill: "#166534" }); sb.text(530, 50, "Harmful habits", { size: 17, fill: "#991b1b" });
  const good = ["Balanced diet: fruits, vegetables, grains", "Outdoor play, walking, cycling", "Enough sleep", "Yoga, pranayama, time to relax", "Personal hygiene", "Say NO to tobacco and drugs"];
  const bad = ["Junk food and fast food every day", "Too much time on screens", "Sleeping late, too little sleep", "Skipping meals, even breakfast", "Tobacco, alcohol, addictive drugs", "Staying dirty and indoors all day"];
  good.forEach((t, i) => { sb.circle(60, 90 + i * 40, 10, { fill: "#22c55e", stroke: "#166534", sw: 1.6 }); sb.line(55, 90 + i * 40, 59, 94 + i * 40, { stroke: "#ffffff", sw: 2.5 }); sb.line(59, 94 + i * 40, 66, 85 + i * 40, { stroke: "#ffffff", sw: 2.5 }); sb.text(80, 95 + i * 40, t, { size: 12.5, fill: INK, anchor: "start" }); });
  bad.forEach((t, i) => { sb.circle(400, 90 + i * 40, 10, { fill: "#ef4444", stroke: "#991b1b", sw: 1.6 }); sb.line(395, 85 + i * 40, 405, 95 + i * 40, { stroke: "#ffffff", sw: 2.5 }); sb.line(405, 85 + i * 40, 395, 95 + i * 40, { stroke: "#ffffff", sw: 2.5 }); sb.text(420, 95 + i * 40, t, { size: 12.5, fill: INK, anchor: "start" }); });
  sb.text(360, 366, "Our health depends on our lifestyle (how we live) and our environment (our surroundings)", { size: 13, fill: INK });
  return sb.build();
}

// ── two playgrounds ──
function playgrounds(): Scene {
  const sb = new SceneBuilder(720, 380, "Fig. 3: a clean playground and a dirty playground");
  sb.rect(0, 0, 720, 380, { fill: BG });
  sb.rect(30, 24, 320, 240, { rx: 10, fill: "#dcfce7", stroke: GREEN, sw: 2.5 }); sb.rect(370, 24, 320, 240, { rx: 10, fill: "#e7e5e4", stroke: "#78716c", sw: 2.5 });
  sb.circle(80, 80, 30, { fill: "#fde047", stroke: "#a16207", sw: 2 });
  [[160, 110], [230, 120], [300, 100]].forEach((t) => { sb.rect(t[0] - 4, t[1], 8, 36, { fill: "#92400e" }); sb.circle(t[0], t[1] - 6, 22, { fill: "#4ade80", stroke: "#166534", sw: 2 }); });
  person(sb, 110, 205, 1, "#fcd9b6", "#3b82f6"); person(sb, 250, 205, 1, "#fcd9b6", "#ef4444");
  sb.circle(190, 232, 12, { fill: "#ffffff", stroke: "#475569", sw: 2 });
  [[420, 80], [520, 70], [630, 90]].forEach((c) => sb.rect(c[0], c[1], 60, 20, { rx: 8, fill: "#a8a29e" }));
  for (let k = 0; k < 14; k++) sb.rect(400 + rnd(k, 3) * 260, 190 + rnd(k, 8) * 60, 14 + rnd(k, 5) * 8, 10, { rx: 3, fill: ["#94a3b8", "#f87171", "#fbbf24"][k % 3], stroke: "#475569", sw: 1 });
  sb.ellipse(560, 240, 70, 14, { fill: "#a5b4a0", stroke: "#4d7c0f", sw: 1.5 });
  for (let k = 0; k < 8; k++) { sb.circle(430 + rnd(k, 4) * 230, 140 + rnd(k, 9) * 40, 3.5, { fill: "#1f2937" }); }
  sb.text(190, 292, "Clean, well-kept, safe to play", { size: 14, fill: INK }); sb.text(530, 292, "Garbage, stagnant water, flies and mosquitoes", { size: 13, fill: INK });
  sb.text(360, 340, "People living in dirty, polluted places may fall sick more often", { size: 14, fill: INK });
  return sb.build();
}

// ── how communicable diseases spread ──
function spread(): Scene {
  const sb = new SceneBuilder(720, 420, "Fig. 4: common ways in which communicable diseases spread");
  sb.rect(0, 0, 720, 420, { fill: BG });
  sb.circle(360, 190, 54, { fill: LRED, stroke: RED, sw: 2.5 }); sb.text(360, 186, "Infected", { size: 14, fill: INK }); sb.text(360, 204, "person", { size: 14, fill: INK });
  const items: [number, number, string, string, string][] = [
    [110, 70, "By air", "coughing, sneezing", BLUE], [610, 70, "Direct contact", "shaking hands", PURPLE],
    [110, 310, "By food and water", "contaminated", TEAL], [610, 310, "Indirect contact", "towels, handkerchiefs", ORANGE], [360, 360, "By insects (vectors)", "mosquitoes, houseflies", GREEN],
  ];
  items.forEach((it) => {
    sb.rect(it[0] - 90, it[1] - 28, 180, 56, { rx: 10, fill: "#ffffff", stroke: it[4], sw: 2.5 });
    sb.text(it[0], it[1] - 4, it[2], { size: 14, fill: INK }); sb.text(it[0], it[1] + 16, it[3], { size: 12, fill: GREY });
    const dx = it[0] - 360, dy = it[1] - 190, d = Math.hypot(dx, dy);
    sb.arrow(360 + (dx / d) * 56, 190 + (dy / d) * 56, it[0] - (dx / d) * (it[1] > 300 && Math.abs(dx) < 50 ? 30 : 94), it[1] - (dy / d) * 32, { stroke: it[4], sw: 2.5 });
  });
  sb.text(360, 410, "A healthy person catches the pathogen by any of these routes", { size: 13, fill: GREY });
  return sb.build();
}

// ── classification of diseases ──
function diseases(): Scene {
  const sb = new SceneBuilder(720, 420, "Fig. 5: types of diseases");
  sb.rect(0, 0, 720, 420, { fill: BG });
  const node = (x: number, y: number, w: number, t: string, fill: string, stroke: string) => { sb.rect(x - w / 2, y - 22, w, 44, { rx: 10, fill, stroke, sw: 2.2 }); sb.text(x, y + 5, t, { size: 14.5, fill: INK }); };
  node(360, 36, 170, "DISEASES", LYELLOW, "#a16207");
  sb.line(360, 58, 360, 78, { stroke: GREY, sw: 2 }); sb.line(180, 78, 540, 78, { stroke: GREY, sw: 2 }); sb.line(180, 78, 180, 98, { stroke: GREY, sw: 2 }); sb.line(540, 78, 540, 98, { stroke: GREY, sw: 2 });
  node(180, 120, 330, "COMMUNICABLE (by pathogens)", LRED, RED); node(540, 120, 330, "NON-COMMUNICABLE (NCDs)", LBLUE, BLUE);
  const col = (x: number, lines: string[], c: string) => lines.forEach((t, i) => { sb.circle(x - 130, 190 + i * 34, 5, { fill: c }); sb.text(x - 116, 195 + i * 34, t, { size: 13, fill: INK, anchor: "start" }); });
  col(180, ["Spread from person to person", "Typhoid, dengue, flu, chickenpox", "Prevented by hygiene, vaccines", "Caused by bacteria, viruses, worms"], RED);
  col(540, ["Do not spread to others", "Cancer, diabetes, asthma, heart disease", "Linked to lifestyle and environment", "Deficiency diseases: scurvy, anaemia"], BLUE);
  sb.rect(40, 348, 640, 56, { rx: 12, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
  sb.text(360, 372, "Most deaths in India today are caused by NCDs", { size: 14, fill: INK });
  sb.text(360, 392, "Processed food, less exercise and longer lives", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── immune response: first and second exposure ──
function immune(): Scene {
  const sb = new SceneBuilder(720, 420, "Fig. 6: immune response on the first and second exposure to the same pathogen");
  sb.rect(0, 0, 720, 420, { fill: BG });
  sb.rect(70, 30, 600, 290, { rx: 6, fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
  sb.line(90, 300, 650, 300, { stroke: INK, sw: 2.5 }); sb.line(90, 300, 90, 50, { stroke: INK, sw: 2.5 });
  sb.text(380, 342, "Time", { size: 13.5, fill: INK }); sb.text(38, 175, "Response", { size: 11.5, fill: INK });
  const bump = (x0: number, x1: number, peakX: number, h: number, sk: number) => { const pts: [number, number][] = []; for (let x = x0; x <= x1; x += 6) { const z = (x - peakX) / ((x < peakX ? peakX - x0 : x1 - peakX) / 2.6); pts.push([x, 296 - h * Math.exp(-z * z * sk)]); } return pts; };
  sb.poly(bump(110, 340, 230, 36, 1), { stroke: ORANGE, sw: 4, close: false });
  sb.poly(bump(380, 640, 440, 190, 1), { stroke: RED, sw: 4, close: false });
  sb.arrow(150, 134, 190, 276, { stroke: ORANGE, sw: 2 }); sb.arrow(420, 70, 412, 120, { stroke: RED, sw: 2 });
  sb.text(160, 100, "First exposure:", { size: 13, fill: "#9a3412" }); sb.text(160, 118, "slow and weak", { size: 13, fill: "#9a3412" });
  sb.text(500, 70, "Second exposure:", { size: 13, fill: "#991b1b" }); sb.text(500, 88, "fast and strong", { size: 13, fill: "#991b1b" });
  sb.text(360, 380, "The body remembers the pathogen, so the next response is much stronger", { size: 14, fill: INK });
  sb.text(360, 402, "A vaccine gives the immune system this practice before the real germ arrives", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── how vaccines are made ──
function vaccine(): Scene {
  const sb = new SceneBuilder(720, 380, "Fig. 7: three ways in which vaccines are made");
  sb.rect(0, 0, 720, 380, { fill: BG });
  const x0 = [20, 250, 480];
  const heads = ["Weakened or dead germ", "Harmless part of the germ", "Instructions for our cells"];
  const subs = ["whole pathogen made safe", "inactive piece of the germ", "cells make a harmless part"];
  x0.forEach((x, i) => {
    sb.rect(x, 20, 220, 210, { rx: 12, fill: "#ffffff", stroke: [BLUE, GREEN, PURPLE][i], sw: 2.5 });
    if (i === 0) { sb.circle(x + 110, 105, 38, { fill: "#fca5a5", stroke: RED, sw: 2.5 }); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; sb.line(x + 110 + Math.cos(a) * 38, 105 + Math.sin(a) * 38, x + 110 + Math.cos(a) * 52, 105 + Math.sin(a) * 52, { stroke: RED, sw: 2.5 }); } }
    if (i === 1) { sb.rect(x + 80, 70, 60, 70, { rx: 8, fill: "#bbf7d0", stroke: GREEN, sw: 2.5 }); sb.line(x + 70, 100, x + 80, 100, { stroke: GREEN, sw: 3 }); sb.line(x + 140, 100, x + 150, 100, { stroke: GREEN, sw: 3 }); }
    if (i === 2) { sb.rect(x + 50, 75, 120, 60, { rx: 8, fill: "#ede9fe", stroke: PURPLE, sw: 2.5 }); for (let k = 0; k < 5; k++) sb.circle(x + 72 + k * 18, 105, 6, { fill: "#a78bfa", stroke: "#5b21b6", sw: 1.3 }); }
    sb.text(x + 110, 190, heads[i], { size: 14, fill: INK }); sb.text(x + 110, 212, subs[i], { size: 12, fill: GREY });
  });
  sb.rect(40, 260, 640, 100, { rx: 12, fill: LTEAL, stroke: TEAL, sw: 2 });
  sb.text(360, 288, "The immune system learns to recognise and attack the germ, giving acquired immunity", { size: 13.5, fill: INK });
  sb.text(360, 312, "Vaccines prevent disease; they do not treat it once someone is already sick", { size: 13, fill: GREY });
  sb.text(360, 336, "Example: a tetanus shot has an inactivated bacterial toxin", { size: 13, fill: GREY });
  return sb.build();
}

// ── Jenner and smallpox ──
function jenner(): Scene {
  const sb = new SceneBuilder(720, 420, "Fig. 8: how Edward Jenner worked and how smallpox was eradicated");
  sb.rect(0, 0, 720, 420, { fill: BG });
  const steps: [string, string[], string][] = [["1. Observation", ["Milkmaids with cowpox", "did not catch", "smallpox"], BLUE], ["2. Hypothesis", ["Something in cowpox", "blisters protects", "from smallpox"], PURPLE], ["3. Experiment", ["Cowpox material put", "into a boy, who did", "not get smallpox"], ORANGE], ["4. Application", ["Mass vaccination", "protected people", "everywhere"], GREEN]];
  steps.forEach((s, i) => {
    const x = 20 + i * 175;
    sb.rect(x, 20, 160, 150, { rx: 12, fill: "#ffffff", stroke: s[2], sw: 2.5 });
    sb.circle(x + 80, 56, 20, { fill: s[2] }); sb.text(x + 80, 62, String(i + 1), { size: 18, fill: "#ffffff" });
    sb.text(x + 80, 96, s[0].slice(3), { size: 14, fill: INK });
    s[1].forEach((l, j) => sb.text(x + 80, 120 + j * 16, l, { size: 11.5, fill: GREY }));
    if (i < 3) sb.arrow(x + 162, 95, x + 173, 95, { stroke: GREY, sw: 2.5 });
  });
  sb.line(60, 280, 660, 280, { stroke: INK, sw: 3 });
  const marks: [number, string, string][] = [[100, "1796", "Jenner's first vaccine"], [330, "1965", "Vaccine campaign begins"], [600, "1979", "Smallpox eradicated"]];
  marks.forEach((m) => { sb.circle(m[0], 280, 9, { fill: "#fde047", stroke: "#a16207", sw: 2 }); sb.text(m[0], 256, m[1], { size: 15, fill: INK }); sb.text(m[0], 312, m[2], { size: 12.5, fill: GREY }); });
  sb.text(360, 372, "In India, an old method called variolation was used by people known as teekedaars", { size: 13, fill: GREY });
  sb.text(360, 394, "Variolation: material from a smallpox sore was scratched into the skin", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── antibiotic resistance ──
function resistance(): Scene {
  const sb = new SceneBuilder(720, 420, "Fig. 9: how bacteria become resistant to antibiotics");
  sb.rect(0, 0, 720, 420, { fill: BG });
  const boxes: [number, string[]][] = [[20, ["Antibiotics taken when", "not needed, or the", "course is incomplete"]], [260, ["Antibiotics kill most", "bacteria, and the good", "bacteria too"]], [500, ["A few resistant bacteria", "survive, multiply and", "take over"]]];
  boxes.forEach((b, i) => {
    sb.rect(b[0], 20, 200, 220, { rx: 12, fill: "#ffffff", stroke: [ORANGE, BLUE, RED][i], sw: 2.5 });
    for (let k = 0; k < 18; k++) {
      const resistant = (i === 2 ? k % 2 === 0 : k === 3);
      const dead = i === 1 && !resistant;
      if (i === 0) sb.circle(b[0] + 30 + (k % 6) * 28, 50 + Math.floor(k / 6) * 32, 9, { fill: k === 3 ? "#f87171" : "#86efac", stroke: k === 3 ? "#991b1b" : "#166534", sw: 1.5 });
      else if (i === 1) sb.circle(b[0] + 30 + (k % 6) * 28, 50 + Math.floor(k / 6) * 32, 9, { fill: dead ? "#e2e8f0" : "#f87171", stroke: dead ? "#94a3b8" : "#991b1b", sw: 1.5 });
      else sb.circle(b[0] + 30 + (k % 6) * 28, 50 + Math.floor(k / 6) * 32, 9, { fill: "#f87171", stroke: "#991b1b", sw: 1.5 });
    }
    b[1].forEach((l, j) => sb.text(b[0] + 100, 156 + j * 18, l, { size: 12.5, fill: INK }));
    if (i < 2) sb.arrow(b[0] + 224, 130, b[0] + 258, 130, { stroke: GREY, sw: 3 });
  });
  sb.circle(60, 268, 9, { fill: "#86efac", stroke: "#166534", sw: 1.5 }); sb.text(76, 273, "ordinary bacteria", { size: 12.5, fill: INK, anchor: "start" });
  sb.circle(250, 268, 9, { fill: "#e2e8f0", stroke: "#94a3b8", sw: 1.5 }); sb.text(266, 273, "killed by the antibiotic", { size: 12.5, fill: INK, anchor: "start" });
  sb.circle(470, 268, 9, { fill: "#f87171", stroke: "#991b1b", sw: 1.5 }); sb.text(486, 273, "resistant bacteria", { size: 12.5, fill: INK, anchor: "start" });
  sb.rect(40, 340, 640, 64, { rx: 12, fill: LYELLOW, stroke: "#a16207", sw: 2 });
  sb.text(360, 366, "Take antibiotics only on a doctor's advice, in the right dose, for the full course", { size: 13, fill: INK });
  sb.text(360, 388, "Antibiotics work only against bacteria, not against viruses or protozoa", { size: 12.5, fill: GREY });
  return sb.build();
}

// ── dengue bar graph ──
function dengue(): Scene {
  const sb = new SceneBuilder(720, 420, "Fig. 10: dengue cases reported in a hospital in one year");
  sb.rect(0, 0, 720, 420, { fill: BG });
  const data = [10, 12, 15, 18, 22, 40, 65, 65, 65, 30, 30, 20];
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  sb.rect(70, 30, 620, 300, { fill: "#ffffff", stroke: "#cbd5e1", sw: 2 });
  for (let v = 0; v <= 70; v += 10) { const y = 320 - (v / 70) * 280; sb.line(64, y, 70, y, { stroke: GREY, sw: 1.5 }); sb.text(54, y + 4, String(v), { size: 11.5, fill: GREY, anchor: "end" }); }
  data.forEach((d, i) => {
    const x = 88 + i * 50, h = (d / 70) * 280;
    sb.rect(x, 320 - h, 34, h, { fill: d >= 65 ? "#ef4444" : d <= 10 ? "#22c55e" : "#60a5fa", stroke: "#1e293b", sw: 1.2 });
    sb.text(x + 17, 314 - h, String(d), { size: 11.5, fill: INK }); sb.text(x + 17, 348, mon[i], { size: 12, fill: INK });
  });
  sb.text(380, 372, "Month", { size: 13, fill: INK }); sb.text(22, 180, "Cases", { size: 12.5, fill: INK });
  sb.text(380, 396, "Highest in July, August and September (monsoon): stagnant water lets mosquitoes breed", { size: 12, fill: GREY });
  return sb.build();
}

function mindMap(): Scene {
  const brs: Branch[] = [
    { n: "1", t: "What is health?", col: "#7c3aed", tint: "#ede9fe", leaves: ["Physical, mental, social", "WHO definition", "Ayurveda: balance"] },
    { n: "2", t: "Staying healthy", col: "#2563eb", tint: "#dbeafe", leaves: ["Healthy lifestyle", "Clean environment", "Social and mental health"] },
    { n: "3", t: "Signs and symptoms", col: "#0f766e", tint: "#ccfbf1", leaves: ["Symptom: felt", "Sign: seen or measured", "Help the doctor"] },
    { n: "4", t: "Diseases", col: "#c2410c", tint: "#ffedd5", leaves: ["Pathogens", "Communicable", "Non-communicable"] },
    { n: "5", t: "Spread and prevention", col: "#15803d", tint: "#dcfce7", leaves: ["Air, water, food, insects", "Vectors and parasites", "Simple precautions"] },
    { n: "6", t: "NCDs", col: "#a21caf", tint: "#fae8ff", leaves: ["Deficiency, chronic", "Obesity, diabetes, BP", "Kamal Ranadive"] },
    { n: "7", t: "Immunity and vaccines", col: "#0369a1", tint: "#e0f2fe", leaves: ["Immune system", "Vaccines prevent", "Jenner, Bhan"] },
    { n: "8", t: "Treatment", col: "#b91c1c", tint: "#fee2e2", leaves: ["Antibiotics: bacteria", "Penicillin, resistance", "Ayurveda, rehabilitation"] },
  ];
  return mindMapScene("Health: The Ultimate Treasure: the whole chapter", ["HEALTH", "THE ULTIMATE", "TREASURE"], brs, [
    ["Prevention is", "better than cure", "healthy habits, vaccines", "#2563eb"],
    ["Pathogens cause", "communicable disease", "spread, then prevent", "#c2410c"],
    ["Antibiotics only", "for bacteria", "doctor's advice, full course", "#15803d"],
  ]);
}

export const HL_DIAGRAMS: Record<string, () => Scene> = {
  hl_triangle: triangle, hl_habits: habits, hl_playgrounds: playgrounds, hl_spread: spread, hl_diseases: diseases, hl_immune: immune, hl_vaccine: vaccine,
  hl_jenner: jenner, hl_resistance: resistance, hl_dengue: dengue, hl_mindmap: mindMap,
};
void [LBLUE, LORANGE, LPURPLE, LTEAL];
