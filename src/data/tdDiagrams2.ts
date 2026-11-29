import { SceneBuilder } from "../components/sceneKit";
import type { Scene, Pt } from "../components/sceneKit";
import { INK, GREY, GREEN, LGREEN, BLUE, LBLUE, box } from "./harmKit";
import { graph, legend, tidy, COL } from "./tdKit";
import type { Series, Mark } from "./tdKit";
import * as D from "./tdData";

// Diagrams (part 2: line graphs, an infographic, activity strips and the mind map) for Class VIII Maths "Tales by Dots and Lines".
// Values read from the printed graphs are approximate. Checked by scripts/check-tales-diagrams.mts.

const txt = (sb: SceneBuilder, x: number, y: number, t: string, size = 14, fill = INK, anchor: "start" | "middle" | "end" = "middle") => sb.text(x, y, t, { size, fill, anchor });
const note = (sb: SceneBuilder, x: number, y: number, t: string, size = 12.5, fill = GREY) => sb.text(x, y, t, { size, fill, bold: false });
const series = (names: string[], values: (number | null)[][], colours: string[], marks: Mark[]): Series[] => names.map((name, i) => ({ name, values: values[i], colour: colours[i], mark: marks[i] }));
const clock = (v: number) => `${String(v).padStart(2, "0")}:00`;

function tempColumns(): Scene {
  const sb = new SceneBuilder(720, 340, "Monthly maximum temperature, 2023 (column graph)");
  const base = 290, u = 5.6, x0 = 70;
  for (let v = 0; v <= 40; v += 10) { sb.line(x0, base - v * u, 690, base - v * u, { stroke: "#e2e8f0", sw: 1, decor: true }); sb.text(x0 - 8, base - v * u + 4, String(v), { size: 12, anchor: "end", bold: false }); }
  D.MONTHS.forEach((m, i) => { const x = x0 + 8 + i * 51; sb.rect(x, base - D.KERALA[i] * u, 17, D.KERALA[i] * u, { fill: COL.blue }); sb.rect(x + 19, base - D.PUNJAB[i] * u, 17, D.PUNJAB[i] * u, { fill: COL.red }); sb.text(x + 18, base + 18, m, { size: 12, bold: false }); });
  sb.line(x0, base, 690, base, { sw: 1.6 });
  txt(sb, 52, 40, "°C", 13, GREY);
  legend(sb, 390, 28, [{ name: "Kerala", colour: COL.blue }, { name: "Punjab", colour: COL.red }]);
  return sb.build();
}
function tempLine(): Scene {
  const sb = new SceneBuilder(720, 340, "The same data as a line graph");
  graph(sb, { x: 70, y: 55, w: 620, h: 235, cats: D.MONTHS, yMin: 0, yMax: 40, yStep: 10, unit: "°C", series: series(["Kerala", "Punjab"], [D.KERALA, D.PUNJAB], [COL.blue, COL.red], ["circle", "square"]) });
  legend(sb, 390, 28, [{ name: "Kerala", colour: COL.blue, mark: "circle" }, { name: "Punjab", colour: COL.red, mark: "square" }]);
  return sb.build();
}
function twoSteps(): Scene {
  const sb = new SceneBuilder(720, 220, "Reading a graph in two steps");
  box(sb, 40, 40, 290, 130, ["Step 1: identify what is given", "the title", "what each axis shows", "the scale and the units", "what each line stands for"], { fill: LBLUE, stroke: BLUE, size: 15 });
  sb.arrow(345, 105, 375, 105, { stroke: GREY });
  box(sb, 390, 40, 290, 130, ["Step 2: infer and interpret", "rising, falling or flat", "highest and lowest points", "compare the lines", "write a conclusion"], { fill: LGREEN, stroke: GREEN, size: 15 });
  note(sb, 360, 205, "Also ask how the data was collected: it shows the limits of the graph", 13, INK);
  return sb.build();
}
function spaceGraph(): Scene {
  const sb = new SceneBuilder(720, 360, "Annual number of objects launched into space");
  graph(sb, { x: 70, y: 55, w: 620, h: 250, cats: D.YEARS.map(String), every: 2, yMin: 0, yMax: 3000, yStep: 500, series: series(["World", "United States", "China", "Russia"], [D.WORLD, D.USA, D.CHINA, D.RUSSIA], [COL.green, COL.blue, COL.grey, COL.red], ["circle", "circle", "circle", "circle"]) });
  legend(sb, 380, 28, [{ name: "World", colour: COL.green, mark: "circle" }, { name: "United States", colour: COL.blue, mark: "circle" }, { name: "China", colour: COL.grey, mark: "circle" }, { name: "Russia", colour: COL.red, mark: "circle" }]);
  note(sb, 380, 348, "Values read from the graph; source in the textbook: UN Office for Outer Space Affairs");
  return sb.build();
}
function rain(data: [string, number[]][], colours: string[], caption: string): Scene {
  const sb = new SceneBuilder(720, 360, caption);
  const marks: Mark[] = ["circle", "triangle", "square"];
  graph(sb, { x: 70, y: 60, w: 620, h: 250, cats: D.MONTHS, yMin: 0, yMax: 900, yStep: 100, unit: "mm", series: series(data.map((d) => d[0]), data.map((d) => d[1]), colours, marks) });
  legend(sb, 390, 28, data.map((d, i) => ({ name: d[0], colour: colours[i], mark: marks[i] })));
  note(sb, 380, 350, "Monthly average rainfall (values read from the graph)");
  return sb.build();
}
function shop(): Scene {
  const sb = new SceneBuilder(720, 340, "Average customers visiting a shop and purchasing");
  graph(sb, { x: 70, y: 55, w: 620, h: 240, cats: D.DAYS, yMin: 0, yMax: 40, yStep: 5, series: series(["Visiting", "Purchasing"], [D.VISITING, D.PURCHASING], [COL.blue, COL.red], ["circle", "square"]) });
  legend(sb, 380, 28, [{ name: "Visiting", colour: COL.blue, mark: "circle" }, { name: "Purchasing", colour: COL.red, mark: "square" }]);
  note(sb, 380, 332, "Day of the week against average number of customers");
  return sb.build();
}
const round = (v: number[]) => v.map((x) => Math.round(x));
function rainDays(all: boolean): Scene {
  const sb = new SceneBuilder(720, 350, all ? "Average number of rainy days in each month (rounded)" : "Average rainy days in New Delhi");
  const names = all ? ["Mangaluru", "Port Blair", "Rameswaram", "New Delhi"] : ["New Delhi"];
  const values = all ? [round(D.MANGALURU), round(D.PORT_BLAIR), round(D.RAMESWARAM), D.NEW_DELHI] : [D.NEW_DELHI];
  const colours = all ? [COL.blue, COL.green, COL.orange, COL.purple] : [COL.blue];
  const marks: Mark[] = all ? ["circle", "square", "triangle", "diamond"] : ["circle"];
  graph(sb, { x: 70, y: 60, w: 620, h: 245, cats: D.MONTHS, yMin: 0, yMax: 30, yStep: 5, unit: "days", series: series(names, values, colours, marks) });
  legend(sb, 390, 28, names.map((name, i) => ({ name, colour: colours[i], mark: marks[i] })));
  return sb.build();
}
function births(): Scene {
  const sb = new SceneBuilder(720, 340, "Live births in India in each month");
  const cats = D.BIRTHS.map((_, i) => { const m = (i + 3) % 12, y = 2017 + Math.floor((i + 3) / 12); return m === 6 || m === 0 ? `${D.MONTHS[m]} ${y}` : ""; });
  graph(sb, { x: 70, y: 40, w: 630, h: 250, cats, yMin: 0.5, yMax: 2.25, yStep: 0.25, yText: (v) => (Math.abs(v * 2 - Math.round(v * 2)) < 1e-9 ? v + "M" : ""), series: series(["Births"], [D.BIRTHS], [COL.orange], ["circle"]) });
  note(sb, 385, 332, "April 2017 to March 2020, in millions (values read from the graph)");
  return sb.build();
}
function preference(): Scene {
  const rows = D.PREFERENCE.length, rh = 19, H = 80 + rows * rh + 36;
  const sb = new SceneBuilder(720, H, "Wheat or rice: preference of the states, from −100 (wheat) to +100 (rice)");
  const zero = 430, u = 2.05, top = 70;
  txt(sb, zero - 110, 34, "Prefer wheat", 14, "#b45309"); txt(sb, zero + 110, 34, "Prefer rice", 14, "#6b21a8");
  D.PREFERENCE.forEach(([name, v], i) => {
    const y = top + i * rh;
    sb.text(150, y + 12, name, { size: 12, anchor: "end", bold: false });
    const len = Math.abs(v) * u, x = v >= 0 ? zero : zero - len;
    sb.rect(x, y + 2, Math.max(len, 1.5), rh - 5, { fill: v >= 50 ? "#7e22ce" : v >= 0 ? "#c084fc" : v > -50 ? "#fcd34d" : "#f59e0b" });
    sb.text(v >= 0 ? zero + len + 6 : zero - len - 6, y + 13, (v > 0 ? "+" : "") + tidy(v), { size: 12, anchor: v >= 0 ? "start" : "end" });
  });
  sb.line(zero, top - 6, zero, top + rows * rh + 4, { sw: 1.6 });
  note(sb, 360, H - 12, "National value +13.48 (data of 2011 to 2012). Karnataka's value is hidden in the textbook map");
  return sb.build();
}
const ACT: Record<D.Act, [string, string]> = { sleep: ["#a5e0f5", "Sleeping"], ready: ["#a78bda", "Getting ready, exercise"], study: ["#fde87a", "Classes and study"], eat: ["#4ecb80", "Eating"], travel: ["#6b7280", "Travelling"], free: ["#fb8a63", "Friends, hobbies, family"] };
function strips(): Scene {
  const sb = new SceneBuilder(720, 560, "Manoj's three activity strips (each box is half an hour)");
  const top = 55, bh = 9.5;
  D.STRIPS.forEach((runs, s) => {
    const x = 90 + s * 120;
    let k = 0;
    for (const [act, n] of runs) for (let i = 0; i < n; i++, k++) sb.rect(x, top + k * bh, 62, bh, { fill: ACT[act][0], stroke: "#64748b", sw: 0.6 });
    for (let h = 0; h <= 24; h += 4) sb.text(x - 8, top + h * 2 * bh + 4, String(h), { size: 12, anchor: "end", bold: false });
    txt(sb, x + 31, 34, `Strip ${s + 1}`, 14);
  });
  (Object.keys(ACT) as D.Act[]).forEach((a, i) => { sb.rect(470, 130 + i * 44, 26, 22, { fill: ACT[a][0], stroke: "#64748b", sw: 1 }); sb.text(506, 146 + i * 44, ACT[a][1], { size: 13.5, anchor: "start" }); });
  note(sb, 360, 540, "Numbers are hours from midnight");
  return sb.build();
}
function sleep(): Scene {
  const sb = new SceneBuilder(720, 340, "Night sleep across ages: the same data on two vertical scales");
  const panel = (x: number, yMin: number, yMax: number, step: number, title: string) => {
    const w = 270, y = 55, h = 230;
    const Y = (v: number) => y + h - ((v - yMin) / (yMax - yMin)) * h, X = (a: number) => x + ((a - 5) / 75) * w;
    for (let v = yMin; v <= yMax + 1e-9; v += step) { sb.line(x, Y(v), x + w, Y(v), { stroke: "#e2e8f0", sw: 1, decor: true }); sb.text(x - 8, Y(v) + 4, tidy(v), { size: 12, anchor: "end", bold: false }); }
    sb.line(x, y - 4, x, y + h, { sw: 1.6 }); sb.line(x, y + h, x + w, y + h, { sw: 1.6 });
    for (let a = 10; a <= 70; a += 20) { sb.line(X(a), y + h, X(a), y + h + 4, { sw: 1.1, decor: true }); sb.text(X(a), y + h + 18, String(a), { size: 12, bold: false }); }
    sb.poly(D.SLEEP.map(([a, v]): Pt => [X(a), Y(v)]), { stroke: COL.blue, sw: 3, close: false });
    txt(sb, x + w / 2, 28, title, 14);
  };
  panel(70, 0, 12, 2, "Scale from 0 hours");
  panel(420, 7, 12, 1, "Zoomed: scale from 7 hours");
  note(sb, 360, 328, "Age in years (horizontal) against hours of sleep (vertical)");
  return sb.build();
}
function salt(names: string[], colours: string[], caption: string): Scene {
  const sb = new SceneBuilder(720, 350, caption);
  const marks: Mark[] = ["circle", "square", "triangle"];
  const values = names.map((n) => round(D.SALT.find((s) => s[0] === n)![1]));
  graph(sb, { x: 70, y: 60, w: 620, h: 245, cats: D.SALT_YEARS.map(String), yMin: 0, yMax: 35, yStep: 5, unit: "₹", series: series(names, values, colours, marks) });
  legend(sb, 390, 28, names.map((name, i) => ({ name, colour: colours[i], mark: marks[i] })));
  return sb.build();
}
const saltThree = () => salt(["Mizoram", "Uttar Pradesh", "West Bengal"], [COL.blue, COL.red, COL.green], "Price of iodised salt in January (rounded to whole rupees)");
const saltPair = () => salt(["Gujarat", "Uttar Pradesh"], [COL.orange, COL.red], "Salt price in Gujarat and Uttar Pradesh (rounded)");
function lighting(): Scene {
  const sb = new SceneBuilder(720, 340, "Main source of energy for lighting in homes");
  const panel = (x: number, e: number[], k: number[], title: string) => {
    const w = 270, y = 60, h = 215, Y = (v: number) => y + h - (v / 100) * h, X = (year: number) => x + 8 + ((year - 1983) / 40) * (w - 16);
    for (let v = 0; v <= 100; v += 20) { sb.line(x, Y(v), x + w, Y(v), { stroke: "#e2e8f0", sw: 1, decor: true }); sb.text(x - 8, Y(v) + 4, v + "%", { size: 12, anchor: "end", bold: false }); }
    sb.line(x, y + h, x + w, y + h, { sw: 1.6 });
    for (const year of [1983, 1992, 2002, 2012, 2023]) { sb.line(X(year), y + h, X(year), y + h + 4, { sw: 1.1, decor: true }); sb.text(X(year), y + h + 18, String(year), { size: 12, bold: false }); }
    sb.poly(D.LIGHT_YEARS.map((year, i): Pt => [X(year), Y(e[i])]), { stroke: "#1e3a5f", sw: 3, close: false });
    sb.poly(D.LIGHT_YEARS.map((year, i): Pt => [X(year), Y(k[i])]), { stroke: "#f59e0b", sw: 3, close: false });
    txt(sb, x + w / 2, 45, title, 14);
  };
  panel(70, D.RURAL_ELEC, D.RURAL_KERO, "Rural homes");
  panel(420, D.URBAN_ELEC, D.URBAN_KERO, "Urban homes");
  legend(sb, 380, 22, [{ name: "Electricity", colour: "#1e3a5f" }, { name: "Kerosene", colour: "#f59e0b" }]);
  note(sb, 360, 328, "Share of households (values read from the graph)");
  return sb.build();
}
function hobbies(): Scene {
  const sb = new SceneBuilder(720, 340, "Average daily time spent on hobbies and games");
  const x = 80, y = 55, w = 590, h = 235, X = (a: number) => x + ((a - 5) / 20) * w, Y = (v: number) => y + h - (v / 3) * h;
  for (let v = 0; v <= 3; v += 0.5) { sb.line(x, Y(v), x + w, Y(v), { stroke: "#e2e8f0", sw: 1, decor: true }); sb.text(x - 8, Y(v) + 4, tidy(v) + " h", { size: 12, anchor: "end", bold: false }); }
  sb.line(x, y - 4, x, y + h, { sw: 1.6 }); sb.line(x, y + h, x + w, y + h, { sw: 1.6 });
  for (let a = 6; a <= 24; a += 2) { sb.line(X(a), y + h, X(a), y + h + 4, { sw: 1.1, decor: true }); sb.text(X(a), y + h + 18, String(a), { size: 12, bold: false }); }
  sb.poly(D.AGES.map((a, i): Pt => [X(a), Y(D.HOB_URBAN[i])]), { stroke: COL.blue, sw: 3, close: false });
  sb.poly(D.AGES.map((a, i): Pt => [X(a), Y(D.HOB_RURAL[i])]), { stroke: COL.orange, sw: 3, close: false });
  legend(sb, 380, 28, [{ name: "Urban", colour: COL.blue }, { name: "Rural", colour: COL.orange }]);
  note(sb, 375, 332, "Age in years");
  return sb.build();
}
function sunTimes(): Scene {
  const sb = new SceneBuilder(720, 380, "Sunrise (lower lines) and sunset (upper lines) at four places");
  const panel = (x: number, pair: number[], colours: string[]) => {
    const w = 290, y = 65, h = 270;
    graph(sb, { x, y, w, h, cats: D.MONTHS.map((m) => m[0]), yMin: 4, yMax: 20, yStep: 2, yText: (v) => (v % 4 === 0 ? clock(v) : ""), series: pair.flatMap((p, i) => [{ name: D.SUN[p].name, values: D.SUN[p].rise, colour: colours[i], mark: "triangle" as Mark }, { name: D.SUN[p].name, values: D.SUN[p].set, colour: colours[i], mark: "triangle" as Mark }]) });
    legend(sb, x + w / 2, 35, pair.map((p, i) => ({ name: D.SUN[p].name, colour: colours[i], mark: "triangle" as Mark })));
  };
  panel(60, [0, 1], [COL.blue, COL.amber]);
  panel(415, [2, 3], [COL.teal, COL.red]);
  note(sb, 360, 372, "Months January to December (times read from the graphs)");
  return sb.build();
}
function moon(): Scene {
  const sb = new SceneBuilder(720, 380, "Moonrise and moonset over a month");
  graph(sb, { x: 75, y: 55, w: 620, h: 270, cats: D.MOONRISE.map((_, i) => String(i + 1)), every: 2, yMin: 0, yMax: 24, yStep: 3, yText: (v) => (v % 6 === 0 ? clock(v === 24 ? 0 : v) : ""), series: series(["Moonrise", "Moonset"], [D.MOONRISE, D.MOONSET], [COL.amber, COL.blue], ["diamond", "square"]) });
  legend(sb, 385, 28, [{ name: "Moonrise", colour: COL.amber, mark: "diamond" }, { name: "Moonset", colour: COL.blue, mark: "square" }]);
  note(sb, 385, 368, "Date of the month");
  return sb.build();
}
function lineParts(): Scene {
  const sb = new SceneBuilder(720, 290, "A steeper segment means a faster change");
  const g = graph(sb, { x: 80, y: 45, w: 560, h: 190, cats: ["Mon", "Tue", "Wed", "Thu", "Fri"], yMin: 0, yMax: 50, yStep: 10, series: [{ name: "Value", values: [5, 10, 40, 40, 25], colour: COL.blue }] });
  txt(sb, g.X(0) + 75, g.Y(24), "slow rise", 13); txt(sb, g.X(1) + 5, g.Y(36), "fast rise", 13, COL.green, "end");
  txt(sb, (g.X(2) + g.X(3)) / 2, g.Y(44), "no change", 13); txt(sb, g.X(4), g.Y(34), "fall", 13, COL.red);
  note(sb, 360, 275, "Points are joined by straight segments, usually along a time axis");
  return sb.build();
}

// ── mind map ──
function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Tales by Dots and Lines: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "Mean", col: "#b91c1c", tint: "#fee2e2", leaves: ["Sum ÷ number of values", "Balancing point of the dots", "Sum = mean × number"] },
    { n: "2", t: "Changing data", col: "#b45309", tint: "#fef3c7", leaves: ["Above the mean: it rises", "Add k: mean + k", "Multiply by k: mean × k"] },
    { n: "3", t: "Median", col: "#2563eb", tint: "#dbeafe", leaves: ["Middle value in order", "Even count: average of two", "Big values may not move it"] },
    { n: "4", t: "Frequencies", col: "#0f766e", tint: "#ccfbf1", leaves: ["Σ fx ÷ Σ f", "Cumulative frequency", "Locate the middle position"] },
    { n: "5", t: "Spreadsheets", col: "#15803d", tint: "#dcfce7", leaves: ["Cell: column and row", "=SUM(first:last)", "=AVERAGE(first:last)"] },
    { n: "6", t: "Line graphs", col: "#7c3aed", tint: "#ede9fe", leaves: ["Change over time", "Steeper: faster change", "Identify, then interpret"] },
    { n: "7", t: "Infographics", col: "#c2410c", tint: "#ffedd5", leaves: ["Colour scales on maps", "Activity strips", "Check the axis scale"] },
    { n: "8", t: "Competition", col: "#a21caf", tint: "#fae8ff", leaves: ["Combined mean", "Mode and range", "Average speed 2ab ÷ (a + b)"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 14, "DATA", { size: 30, fill: "#ffffff" }); sb.text(cx, cy + 22, "dots and lines", { size: 16, fill: "#fbbf24" });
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
    ["Mean", "distances on both sides", "of the mean are equal", "#b91c1c"],
    ["Median", "put the values in order", "before taking the middle", "#2563eb"],
    ["Graphs", "read title, axes and scale", "before drawing conclusions", "#7c3aed"],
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

export const TD_DIAGRAMS_2: Record<string, () => Scene> = {
  td_temp_col: tempColumns,
  td_temp_line: tempLine,
  td_two_steps: twoSteps,
  td_line_parts: lineParts,
  td_space: spaceGraph,
  td_rain_west: () => rain(D.RAIN_WEST, [COL.blue, COL.red, COL.amber], "Rainfall in three cities of the west coast"),
  td_rain_east: () => rain(D.RAIN_EAST, [COL.teal, COL.purple, COL.pink], "Rainfall in three cities of the east coast"),
  td_shop: shop,
  td_delhi: () => rainDays(false),
  td_rain_days: () => rainDays(true),
  td_births: births,
  td_preference: preference,
  td_strips: strips,
  td_sleep: sleep,
  td_salt: saltThree,
  td_salt_two: saltPair,
  td_lighting: lighting,
  td_hobbies: hobbies,
  td_sun: sunTimes,
  td_moon: moon,
  td_mindmap: mindMap,
};
