import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, RED, BLUE, ORANGE } from "./harmKit";
import { PAL, legend, hStack, vCols, pie } from "./qcKit";

// Pictures for Class IX Maths "How Quantities Combine: Understanding Data" (Ganita Manjari, Part II).
// Values of the redrawn textbook charts that are read off a graph are approximate.

const FAM = ["Family A", "Family B", "Family C"];
const CATS = ["Housing", "Food", "Education", "Transport", "Healthcare", "Recreation"];
const SPEND = [[1940, 1700, 1280, 1200, 1770, 535], [1750, 1546, 1500, 1280, 1210, 0], [950, 1700, 1540, 1400, 1300, 150]];
const SHARE = [[23.0, 20.2, 15.2, 14.2, 21.0, 6.4], [24.0, 21.2, 20.6, 17.6, 16.6, 0], [13.5, 24.1, 21.9, 19.9, 18.5, 2.1]];
const pct = (v: number) => `${Math.round(v)}%`;
const pctAxis = (v: number) => `${v}%`;

// ── averages of groups ──
function badminton(): Scene {
  const sb = new SceneBuilder(480, 230, "11 trainees: the combined average lies nearer the bigger group");
  const X = (v: number) => 30 + ((v - 145) / 25) * 420, yA = 176;
  sb.line(20, yA, 462, yA, { sw: 1.5 });
  for (let v = 145; v <= 170; v += 5) { sb.line(X(v), yA, X(v), yA + 5, { sw: 1.2, decor: true }); sb.text(X(v), yA + 19, String(v), { size: 11.5, bold: false }); }
  for (let i = 0; i < 8; i++) sb.circle(X(165.5), yA - 9 - i * 15, 6, { fill: BLUE });
  for (let i = 0; i < 3; i++) sb.circle(X(149.33), yA - 9 - i * 15, 6, { fill: ORANGE });
  sb.text(X(149.33), 112, "3 juniors", { size: 12, fill: ORANGE });
  sb.text(X(149.33), 126, "average 149.33", { size: 11.5, fill: ORANGE, bold: false });
  sb.text(X(165.5) + 14, 92, "8 seniors", { size: 12, fill: BLUE, anchor: "start" });
  sb.line(X(157.415), 38, X(157.415), yA, { stroke: RED, sw: 1.8, dash: "5 4" });
  sb.line(X(161.09), 38, X(161.09), yA, { stroke: GREEN, sw: 2.4 });
  sb.text(X(157.415) - 5, 30, "157.4 (wrong)", { size: 12.5, fill: RED, anchor: "end" });
  sb.text(X(161.09) + 5, 30, "161.09 (correct)", { size: 12.5, fill: GREEN, anchor: "start" });
  sb.text(240, 214, "Height in cm", { size: 12, fill: GREY });
  return sb.build();
}

function mixing(): Scene {
  const sb = new SceneBuilder(480, 228, "Mixing 500 mL of 10% with 200 mL of 20%");
  const jar = (x: number, w: number, level: number, fill: string) => {
    sb.rect(x + 3, 150 - level, w - 6, level - 2, { fill });
    sb.poly([[x, 40], [x, 150], [x + w, 150], [x + w, 40]], { close: false, sw: 2 });
  };
  jar(24, 100, 74, "#fde68a");
  jar(170, 70, 44, "#fbbf24");
  jar(330, 120, 98, "#fcd34d");
  sb.text(147, 98, "+", { size: 24 });
  sb.arrow(256, 98, 312, 98, { sw: 2 });
  const note = (x: number, a: string, b: string, c: string) => { sb.text(x, 170, a, { size: 13 }); sb.text(x, 188, b, { size: 12, bold: false }); sb.text(x, 206, c, { size: 12, fill: GREY, bold: false }); };
  note(74, "500 mL", "10% jaggery", "50 mL jaggery");
  note(205, "200 mL", "20% jaggery", "40 mL jaggery");
  note(390, "700 mL", "about 12.9%", "90 mL jaggery");
  return sb.build();
}

// ── weighted mean ──
function balance(): Scene {
  const sb = new SceneBuilder(480, 236, "The weighted mean is the balance point");
  const X = (v: number) => 30 + ((v - 58) / 17) * 420, yA = 150;
  sb.line(20, yA, 462, yA, { sw: 3 });
  const pile = (v: number, n: number, fill: string) => {
    for (let i = 0; i < n; i++) sb.rect(X(v) - 11, yA - 20 - i * 19, 22, 17, { rx: 3, fill });
    sb.text(X(v), yA + 20, `${v}%`, { size: 13, fill });
    sb.text(X(v), yA - 20 - (n - 1) * 19 - 8, `weight ${n}`, { size: 12, fill });
  };
  pile(60, 3, BLUE);
  pile(64, 2, ORANGE);
  pile(73, 5, GREEN);
  sb.poly([[X(67.3), yA + 3], [X(67.3) - 14, yA + 30], [X(67.3) + 14, yA + 30]], { fill: RED });
  sb.text(X(67.3), yA + 50, "weighted mean 67.3%", { size: 13, fill: RED });
  sb.text(240, 224, "Rehmat: 60%, 64% and 73% with weights 3, 2 and 5", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

function goldLine(): Scene {
  const sb = new SceneBuilder(480, 150, "Suvarna’s average price after each next purchase (₹ thousand per gram)");
  const X = (v: number) => 20 + (v / 30) * 440, yA = 96;
  sb.line(X(0), yA, X(30), yA, { sw: 1.8 });
  for (let v = 0; v <= 30; v += 5) { sb.line(X(v), yA - 4, X(v), yA + 4, { sw: 1.2, decor: true }); sb.text(X(v), yA + 22, String(v), { size: 11.5, bold: false }); }
  const mark = (v: number, tag: string, val: string, col: string) => {
    sb.circle(X(v), yA, 6, { fill: col });
    sb.text(X(v), 52, tag, { size: 12.5, fill: col });
    sb.text(X(v), 72, val, { size: 12, fill: col, bold: false });
  };
  mark(10.45, "(iv)", "10.45", BLUE);
  mark(12.5, "(iii)", "12.5", ORANGE);
  mark(15, "O, (vi)", "15", RED);
  mark(20, "(v)", "20", GREEN);
  mark(22.5, "(i)", "22.5", "#7c3aed");
  mark(25, "(ii)", "25", "#0891b2");
  sb.text(240, 24, "O is where she starts: 1 g bought at ₹15k", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ── charts of the three families ──
function clusterCat(): Scene {
  const sb = new SceneBuilder(480, 270, "Choice 1: clusters are the categories (rupees)");
  const y = legend(sb, 18, FAM, PAL.slice(0, 3));
  vCols(sb, { left: 46, top: y + 8, width: 426, height: 190, max: 2000, tick: 500, cats: CATS, rows: CATS.map((_, c) => [SPEND[0][c], SPEND[1][c], SPEND[2][c]]), colours: PAL, stacked: false, barW: 18 });
  return sb.build();
}
function clusterFam(): Scene {
  const sb = new SceneBuilder(480, 290, "Choice 2: clusters are the families (rupees)");
  const y = legend(sb, 18, CATS, PAL.slice(0, 6));
  vCols(sb, { left: 46, top: y + 8, width: 426, height: 190, max: 2000, tick: 500, cats: FAM, rows: SPEND, colours: PAL, stacked: false, barW: 20 });
  return sb.build();
}
function stackExp(): Scene {
  const sb = new SceneBuilder(480, 236, "Stacked bar chart of the weekly expenditure (rupees)");
  const y = legend(sb, 18, CATS, PAL.slice(0, 6));
  hStack(sb, { top: y + 2, left: 68, width: 376, max: 10000, tick: 2000, labels: FAM, rows: SPEND, colours: PAL, barH: 30, value: (v) => String(v), end: (r) => String(SPEND[r].reduce((a, b) => a + b, 0)) });
  return sb.build();
}
function pctExp(): Scene {
  const sb = new SceneBuilder(480, 236, "100% stacked bar chart of the same data");
  const y = legend(sb, 18, CATS, PAL.slice(0, 6));
  hStack(sb, { top: y + 2, left: 68, width: 388, max: 100, tick: 25, tickText: pctAxis, labels: FAM, rows: SHARE, colours: PAL, barH: 30, value: pct });
  return sb.build();
}
const pieOf = (r: number) => (): Scene => {
  const sb = new SceneBuilder(280, 262, `${FAM[r]}: shares of ₹${SPEND[r].reduce((a, b) => a + b, 0)}`);
  pie(sb, 140, 86, 78, SHARE[r], PAL, pct);
  legend(sb, 188, CATS.map((c, i) => `${c} ${SHARE[r][i].toFixed(1)}%`), PAL.slice(0, 6), 11.5);
  return sb.build();
};

// ── electricity ──
const ELEC = ["Lighting", "Cooling", "Kitchen appliances", "Other appliances"];
const E = [[360, 300, 120, 220], [220, 800, 460, 520]];
function elecStack(): Scene {
  const sb = new SceneBuilder(480, 176, "Daily electricity use of a house (kWh)");
  const y = legend(sb, 18, ELEC, PAL.slice(0, 4));
  hStack(sb, { top: y, left: 46, width: 384, max: 2000, tick: 500, labels: ["2005", "2025"], rows: E, colours: PAL, barH: 30, value: (v) => String(v), end: (r) => String(E[r].reduce((a, b) => a + b, 0)) });
  return sb.build();
}
function elecPct(): Scene {
  const sb = new SceneBuilder(480, 176, "The same data as a 100% stacked bar chart");
  const y = legend(sb, 18, ELEC, PAL.slice(0, 4));
  hStack(sb, { top: y, left: 46, width: 408, max: 100, tick: 25, tickText: pctAxis, labels: ["2005", "2025"], rows: [[36, 30, 12, 22], [11, 40, 23, 26]], colours: PAL, barH: 30, value: pct });
  return sb.build();
}

// ── gardens ──
const SEASON = ["Summer", "Monsoon", "Winter"];
const SC = ["#d97706", "#0891b2", "#7c3aed"];
function gardenPct(): Scene {
  const sb = new SceneBuilder(480, 160, "Share of flowers that bloomed in each season");
  const y = legend(sb, 18, SEASON, SC);
  hStack(sb, { top: y, left: 62, width: 392, max: 100, tick: 25, tickText: pctAxis, labels: ["Fatima", "Naveen"], rows: [[50, 30, 20], [40, 25, 35]], colours: SC, barH: 30, value: pct });
  return sb.build();
}
const gardenCount = (n: number, rows: number[][]) => (): Scene => {
  const sb = new SceneBuilder(480, 160, `Case ${n}: totals ${rows[0].reduce((a, b) => a + b, 0)} and ${rows[1].reduce((a, b) => a + b, 0)} flowers`);
  const y = legend(sb, 18, SEASON, SC);
  hStack(sb, { top: y, left: 62, width: 380, max: 250, tick: 50, labels: ["Fatima", "Naveen"], rows, colours: SC, barH: 30, value: (v) => String(v), end: (r) => String(rows[r].reduce((a, b) => a + b, 0)) });
  return sb.build();
};

// ── time use ──
const ACT = ["Sleep", "Personal care", "Paid work", "Unpaid work and care", "Learning", "Leisure, social and travel"];
function timeUse(): Scene {
  const sb = new SceneBuilder(480, 392, "A day by age group (National Time Use Survey 2024, rounded)");
  const y = legend(sb, 18, ACT, PAL.slice(0, 6));
  vCols(sb, {
    left: 46, top: y + 10, width: 426, height: 280, max: 100, tick: 25, tickText: pctAxis, stacked: true, barW: 48, colours: PAL, value: pct,
    cats: ["Average\nIndian", "Children\n6 to 14", "Youth\n15 to 24", "Adults\n25 to 59", "Elderly\n60 and up"],
    rows: [[34, 13, 10, 11, 5, 27], [38, 13, 0, 1, 22, 26], [34, 13, 7, 9, 11, 26], [32, 13, 14, 15, 0, 26], [37, 14, 7, 9, 0, 33]],
  });
  return sb.build();
}

// ── IUCN ──
function iucn(): Scene {
  const sb = new SceneBuilder(480, 350, "Animal species on the IUCN Red List, by class (approximate)");
  const names = ["Mammals", "Reptiles", "Birds", "Insects", "Amphibians", "Molluscs", "Fish", "Others"];
  const y = legend(sb, 18, names, PAL);
  const totals = ["7,851", "9,618", "11,212", "12,630", "14,234"];
  vCols(sb, {
    left: 52, top: y + 18, width: 418, height: 250, max: 16000, tick: 4000, stacked: true, barW: 46, colours: PAL, head: (c) => totals[c],
    cats: ["2007", "2010", "2013", "2016", "2019"],
    rows: [[1100, 400, 1200, 600, 1800, 1000, 1300, 451], [1100, 600, 1250, 750, 1900, 1250, 1850, 918], [1150, 850, 1300, 900, 1900, 1950, 2150, 1012], [1150, 1100, 1370, 1300, 2070, 2050, 2400, 1190], [1200, 1400, 1450, 1650, 2200, 2250, 2700, 1384]],
  });
  return sb.build();
}

// ── wickets ──
const FMT = ["Test", "ODI", "T20"];
function wicketsHA(): Scene {
  const sb = new SceneBuilder(480, 160, "(i) Wickets at home and overseas");
  const y = legend(sb, 18, FMT, PAL.slice(0, 3));
  hStack(sb, { top: y, left: 76, width: 360, max: 300, tick: 50, labels: ["Home", "Overseas"], rows: [[62, 100, 32], [172, 49, 71]], colours: PAL, barH: 30, value: (v) => String(v), end: (r) => ["194", "292"][r] });
  return sb.build();
}
function wicketsFmt(): Scene {
  const sb = new SceneBuilder(480, 196, "(ii) Wickets in each format");
  const y = legend(sb, 18, ["Home", "Overseas"], PAL.slice(0, 2));
  hStack(sb, { top: y, left: 50, width: 386, max: 300, tick: 50, labels: FMT, rows: [[62, 172], [100, 49], [32, 71]], colours: PAL, barH: 28, value: (v) => String(v), end: (r) => ["234", "149", "103"][r] });
  return sb.build();
}

// ── smart watch ──
function watch(): Scene {
  const sb = new SceneBuilder(480, 268, "Share of the day in each body state (* guessed rows)");
  const y = legend(sb, 18, ["Lying down", "Sitting", "Standing or moving"], PAL.slice(0, 3));
  hStack(sb, {
    top: y, left: 112, width: 346, max: 100, tick: 25, tickText: pctAxis, colours: PAL, barH: 26, gap: 10,
    labels: ["Pavani (patient)", "Raghu (nurse)", "Zakir (teacher)", "Sahana*", "Julie*"],
    rows: [[83.3, 12.5, 4.2], [29.2, 16.7, 54.1], [33.3, 25, 41.7], [33.3, 33.3, 33.4], [33.3, 41.7, 25]],
    value: (v) => `${v.toFixed(1)}%`,
  });
  return sb.build();
}

// ── space objects ──
function space(): Scene {
  const sb = new SceneBuilder(480, 300, "Objects orbiting Earth, added up by year of launch (approximate)");
  const y = legend(sb, 18, ["Payload objects", "Other objects"], ["#65a30d", "#0d9488"]);
  const payload = [300, 700, 1500, 2200, 2300, 2900, 3200, 4300, 5500, 9800, 17000];
  const total = [1800, 3900, 6900, 9500, 10000, 15000, 16200, 18500, 20000, 25000, 33000];
  vCols(sb, {
    left: 56, top: y + 10, width: 414, height: 220, max: 35000, tick: 5000, stacked: true, barW: 24, colours: ["#65a30d", "#0d9488"],
    cats: ["1970", "1980", "1990", "2000", "2003", "2010", "2015", "2020", "2021", "2023", "2025"],
    rows: total.map((t, i) => [payload[i], t - payload[i]]),
  });
  return sb.build();
}

// ── playgrounds ──
function playground(): Scene {
  const sb = new SceneBuilder(480, 270, "Schools that have a playground (some states from the infographic)");
  const states = ["Punjab", "Maharashtra", "Haryana", "Uttarakhand", "Telangana", "Arunachal Pradesh"];
  const v = [98, 93, 90, 78, 74, 68];
  hStack(sb, { top: 8, left: 140, width: 314, max: 100, tick: 25, tickText: pctAxis, labels: states, rows: v.map((x) => [x]), colours: [GREEN], barH: 26, gap: 10, value: pct });
  return sb.build();
}

// ── plays ──
const STARS = ["5 star", "4 star", "3 star", "2 star", "1 star"];
const STC = ["#2563eb", "#ea580c", "#16a34a", "#dc2626", "#7c3aed"];
function playsPct(): Scene {
  const sb = new SceneBuilder(480, 186, "(i) Share of ratings of three plays");
  const y = legend(sb, 18, STARS, STC);
  hStack(sb, { top: y, left: 58, width: 398, max: 100, tick: 25, tickText: pctAxis, labels: ["Play A", "Play B", "Play C"], rows: [[29, 43, 14, 2, 12], [24, 48, 14, 3, 11], [40, 13, 4, 11, 32]], colours: STC, value: pct });
  return sb.build();
}
function playsCount(): Scene {
  const sb = new SceneBuilder(480, 186, "(ii) Number of ratings of the same plays (approximate)");
  const y = legend(sb, 18, STARS, STC);
  hStack(sb, { top: y, left: 58, width: 366, max: 1000, tick: 250, labels: ["Play A", "Play B", "Play C"], rows: [[61, 90, 29, 4, 26], [222, 444, 130, 27, 102], [152, 50, 15, 42, 121]], colours: STC, value: (v) => String(v), end: (r) => ["210", "925", "380"][r] });
  return sb.build();
}

// ── triathlon ──
function triathlon(): Scene {
  const sb = new SceneBuilder(480, 186, "Stacked bar chart of the triathlon times (hours)");
  const y = legend(sb, 18, ["Swimming", "Cycling", "Running"], PAL.slice(0, 3));
  const hm = [["1:08", "5:00", "3:15"], ["1:05", "5:10", "3:35"], ["1:22", "5:55", "3:50"]];
  const hours = hm.map((r) => r.map((t) => { const [h, m] = t.split(":").map(Number); return h + m / 60; }));
  hStack(sb, { top: y, left: 70, width: 330, max: 12, tick: 2, labels: ["Athlete 1", "Athlete 2", "Athlete 3"], rows: hours, colours: PAL, value: (_v, r, i) => hm[r][i], end: (r) => ["9 h 23 min", "9 h 50 min", "11 h 07 min"][r] });
  return sb.build();
}

// ── disability ──
function disability(): Scene {
  const sb = new SceneBuilder(480, 260, "Disabled persons by age group and type, Census 2011 (approximate)");
  const names = ["Seeing", "Hearing", "Speech", "Movement", "Mental retardation", "Mental illness", "Any other", "Multiple"];
  const y = legend(sb, 18, names, PAL);
  hStack(sb, {
    top: y, left: 68, width: 394, max: 100, tick: 20, tickText: pctAxis, colours: PAL, labels: ["0 to 19", "20 to 39", "40 to 59", "60 and up"],
    rows: [[18, 20, 9, 13, 8, 2, 21, 9], [15, 18, 9, 22, 7, 3, 20, 6], [19, 18, 8, 23, 5, 4, 17, 6], [25, 19, 4, 25, 2, 2, 11, 12]], value: pct,
  });
  return sb.build();
}

// ── the ratio rule ──
function alligation(): Scene {
  const sb = new SceneBuilder(440, 220, "Ratio rule: 20% and 50% mixed to give 30%");
  const cell = (x: number, y: number, t: string, col: string, tint: string) => { sb.rect(x - 38, y - 18, 76, 36, { rx: 10, fill: tint, stroke: col, sw: 2 }); sb.text(x, y + 5, t, { size: 15, fill: col }); };
  sb.line(130, 66, 188, 98, { stroke: GREY }); sb.line(252, 122, 310, 154, { stroke: GREY });
  sb.line(130, 154, 188, 122, { stroke: GREY }); sb.line(252, 98, 310, 66, { stroke: GREY });
  cell(92, 58, "20%", BLUE, "#dbeafe");
  cell(92, 162, "50%", ORANGE, "#ffedd5");
  cell(220, 110, "30%", INK, "#e2e8f0");
  cell(348, 58, "20", BLUE, "#dbeafe");
  cell(348, 162, "10", ORANGE, "#ffedd5");
  sb.text(92, 26, "weaker, stronger", { size: 12, fill: GREY });
  sb.text(348, 26, "differences", { size: 12, fill: GREY });
  sb.text(348, 96, "50 − 30", { size: 12, bold: false });
  sb.text(348, 134, "30 − 20", { size: 12, bold: false });
  sb.text(220, 208, "weaker : stronger = 20 : 10 = 2 : 1", { size: 14, fill: GREEN });
  return sb.build();
}

// ── charts used only in questions ──
function qSales(): Scene {
  const sb = new SceneBuilder(440, 276, "Items sold by a shop in three months");
  const y = legend(sb, 18, ["Pens", "Books", "Bags"], PAL.slice(0, 3));
  vCols(sb, { left: 46, top: y + 20, width: 380, height: 200, max: 100, tick: 20, cats: ["January", "February", "March"], rows: [[20, 30, 10], [25, 25, 30], [30, 40, 30]], colours: PAL, stacked: true, barW: 56, value: (v) => String(v), head: (c) => ["60", "80", "100"][c] });
  return sb.build();
}
function qTravel(): Scene {
  const sb = new SceneBuilder(480, 160, "How students of two schools reach school");
  const y = legend(sb, 18, ["Walk", "Cycle", "Bus"], PAL.slice(0, 3));
  hStack(sb, { top: y, left: 70, width: 386, max: 100, tick: 25, tickText: pctAxis, labels: ["School P", "School Q"], rows: [[40, 25, 35], [20, 30, 50]], colours: PAL, barH: 30, value: pct });
  return sb.build();
}
function qMarks(): Scene {
  const sb = new SceneBuilder(440, 250, "Marks of two students in three subjects");
  const y = legend(sb, 18, ["Meena", "Ravi"], PAL.slice(0, 2));
  vCols(sb, { left: 46, top: y + 8, width: 380, height: 180, max: 100, tick: 20, cats: ["Maths", "Science", "English"], rows: [[70, 80], [85, 65], [60, 75]], colours: PAL, stacked: false, barW: 34 });
  return sb.build();
}

// ── mind map ──
function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "How Quantities Combine: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Average", col: "#b91c1c", tint: "#fee2e2", leaves: ["Sum of values over their number", "Sum = average × number", "One number for the centre"] },
    { n: "2", t: "Joining groups", col: "#b45309", tint: "#fef3c7", leaves: ["Add totals, then divide", "Equal sizes: plain average works", "Unequal sizes: use weights"] },
    { n: "3", t: "Mixtures", col: "#2563eb", tint: "#dbeafe", leaves: ["Concentration: part of the whole", "Add the substance, then divide", "Answer lies between the strengths"] },
    { n: "4", t: "Weighted mean", col: "#0f766e", tint: "#ccfbf1", leaves: ["Value × weight, then add", "Divide by the total weight", "Only the ratio of weights matters"] },
    { n: "5", t: "Cluster bars", col: "#15803d", tint: "#dcfce7", leaves: ["Bars side by side", "Cluster by what you compare", "Easy to read each amount"] },
    { n: "6", t: "Stacked bars", col: "#7c3aed", tint: "#ede9fe", leaves: ["Parts joined end to end", "Full length is the total", "Middle parts harder to read"] },
    { n: "7", t: "100% stacked", col: "#c2410c", tint: "#ffedd5", leaves: ["Every bar is 100%", "Compares shares", "Totals are hidden"] },
    { n: "8", t: "Competition", col: "#a21caf", tint: "#fae8ff", leaves: ["Add, remove or replace a value", "Ratio rule (alligation)", "Speed: total distance and time"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 14, "DATA", { size: 30, fill: "#ffffff" }); sb.text(cx, cy + 22, "combining", { size: 20, fill: "#fbbf24" });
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
    ["Join groups by totals", "never by averaging the averages", "unless the sizes are equal", "#2563eb"],
    ["Weighted mean", "(w_{1}x_{1} + w_{2}x_{2} + …) over", "(w_{1} + w_{2} + …)", "#b45309"],
    ["Pick the chart", "totals: stacked bars", "shares: 100% stacked bars", "#7c3aed"],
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

export const QC_DIAGRAMS: Record<string, () => Scene> = {
  qc_badminton: badminton,
  qc_mix: mixing,
  qc_balance: balance,
  qc_gold: goldLine,
  qc_cluster_cat: clusterCat,
  qc_cluster_fam: clusterFam,
  qc_stack_exp: stackExp,
  qc_pie_a: pieOf(0),
  qc_pie_b: pieOf(1),
  qc_pie_c: pieOf(2),
  qc_pct_exp: pctExp,
  qc_elec_stack: elecStack,
  qc_elec_pct: elecPct,
  qc_garden_pct: gardenPct,
  qc_garden_case1: gardenCount(1, [[105, 63, 42], [48, 30, 42]]),
  qc_garden_case2: gardenCount(2, [[90, 54, 36], [96, 60, 84]]),
  qc_time: timeUse,
  qc_iucn: iucn,
  qc_wk_home: wicketsHA,
  qc_wk_format: wicketsFmt,
  qc_watch: watch,
  qc_space: space,
  qc_playground: playground,
  qc_plays_pct: playsPct,
  qc_plays_count: playsCount,
  qc_tri: triathlon,
  qc_disability: disability,
  qc_allig: alligation,
  qc_q_sales: qSales,
  qc_q_travel: qTravel,
  qc_q_marks: qMarks,
  qc_mindmap: mindMap,
};
