import { SceneBuilder } from "../components/sceneKit";
import type { Scene } from "../components/sceneKit";
import { INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, LYELLOW, box } from "./harmKit";
import { dotPlot, distances, tidy, COL } from "./tdKit";
import * as D from "./tdData";

// Diagrams (part 1: dot plots, tables and grids) for Class VIII Maths "Tales by Dots and Lines" (NCERT Ganita Prakash Part II, Chapter 5).
// Every dot and every mean line is placed from the data. Checked by scripts/check-tales-diagrams.mts.

const txt = (sb: SceneBuilder, x: number, y: number, t: string, size = 14, fill = INK, anchor: "start" | "middle" | "end" = "middle") => sb.text(x, y, t, { size, fill, anchor });
const note = (sb: SceneBuilder, x: number, y: number, t: string, size = 13, fill = INK) => sb.text(x, y, t, { size, fill, bold: false });
const two = (v: number) => tidy(Math.round(v * 100) / 100);

function twoNumbers(): Scene {
  const sb = new SceneBuilder(720, 250, "The mean of two numbers lies exactly halfway between them");
  dotPlot(sb, { x: 70, y: 100, w: 460, min: 0, max: 12, values: [3, 7], line: 5, note: "Mean = 5" });
  dotPlot(sb, { x: 70, y: 200, w: 460, min: 0, max: 12, values: [8, 9], line: 8.5, note: "Mean = 8.5", colour: COL.orange });
  note(sb, 300, 238, "3 and 7 give 5; 8 and 9 give 8.5");
  return sb.build();
}
/** four small dot plots, with or without their means */
function collections(sets: number[][], ranges: [number, number][], names: string[], answers: boolean, caption: string): Scene {
  const sb = new SceneBuilder(720, 300, caption);
  sets.forEach((v, i) => {
    const x = 40 + (i % 2) * 360, y = 105 + Math.floor(i / 2) * 140;
    dotPlot(sb, { x, y, w: 270, min: ranges[i][0], max: ranges[i][1], label: 2, minor: 1, values: v, colour: [COL.teal, COL.orange, COL.green, COL.purple][i], line: answers ? D.mean(v) : undefined, rows: 3 });
    txt(sb, x + 135, y + 40, answers ? `${names[i]}: mean = ${two(D.mean(v))}` : `Collection ${names[i]}`, 13);
  });
  return sb.build();
}
const col1 = (a: boolean) => collections(D.COLLECTIONS_1, [[0, 10], [0, 10], [0, 10], [3, 15]], ["A", "B", "C", "D"], a, "Four collections of 3 values");
const col2 = (a: boolean) => collections(D.COLLECTIONS_2, [[10, 20], [4, 17], [9, 18], [0, 13]], ["E", "F", "G", "H"], a, "Four collections of 4 values");

function balance(): Scene {
  const sb = new SceneBuilder(720, 250, "Distances on the two sides of the mean are equal");
  const a = dotPlot(sb, { x: 45, y: 185, w: 270, min: 9, max: 18, values: [10, 10, 11, 17], colour: COL.green });
  distances(sb, a.X, 120, 12, [10, 10, 11, 17]);
  txt(sb, 180, 232, "LHS = 2 + 2 + 1 = 5, RHS = 5", 13);
  const b = dotPlot(sb, { x: 405, y: 185, w: 285, min: 0, max: 13, values: [1, 5, 7, 9, 11, 12], colour: COL.orange });
  distances(sb, b.X, 130, 7.5, [1, 5, 7, 9, 11, 12]);
  txt(sb, 545, 232, "LHS = RHS = 9.5", 13);
  txt(sb, 180, 28, "Mean = 12", 14); txt(sb, 545, 28, "Mean = 7.5", 14);
  return sb.build();
}
function oneCentre(): Scene {
  const sb = new SceneBuilder(720, 250, "Any other point breaks the balance");
  const a = dotPlot(sb, { x: 45, y: 185, w: 270, min: 9, max: 18, values: [10, 10, 11, 17], colour: COL.green });
  distances(sb, a.X, 120, 12.5, [10, 10, 11, 17]);
  txt(sb, 180, 232, "At 12.5: LHS = 6.5, RHS = 4.5", 13);
  const b = dotPlot(sb, { x: 405, y: 185, w: 270, min: 9, max: 18, values: [10, 10, 11, 17], colour: COL.green });
  distances(sb, b.X, 120, 11, [10, 10, 11, 17]);
  txt(sb, 540, 232, "At 11: LHS = 2, RHS = 6", 13);
  txt(sb, 360, 28, "Only the mean, 12, balances the data", 14);
  return sb.build();
}
function stackPlots(caption: string, plots: { values: number[]; extra?: number[]; line: number; note: string; min: number; max: number; colour?: string; dashed?: boolean }[], label = 2, minor = 1): Scene {
  const rows = Math.max(...plots.map((p) => Math.max(2, ...[...p.values, ...(p.extra ?? [])].map((v, _i, l) => l.filter((u) => u === v).length))));
  const step = rows * 14 + 44;
  const sb = new SceneBuilder(720, plots.length * step + 16, caption);
  plots.forEach((p, i) => dotPlot(sb, { x: 45, y: (i + 1) * step - 20, w: 500, min: p.min, max: p.max, label, minor, values: p.values, extra: p.extra, line: p.line, note: p.note, colour: p.colour, rows, dashed: p.dashed }));
  return sb.build();
}
const include = () => stackPlots("Including a value greater than the mean raises the mean", [
  { values: [5, 5, 10, 24], line: 11, note: "Mean = 11", min: 4, max: 25, colour: COL.orange },
  { values: [5, 5, 10, 24], extra: [17], line: 12.2, note: "Mean = 12.2", min: 4, max: 25, colour: COL.orange },
]);
const include2 = () => stackPlots("Including 20 or 5 in data whose mean is 11 (new value in green)", [
  { values: D.NOTES_11, line: 11, note: "Mean = 11", min: 4, max: 24, colour: COL.red },
  { values: D.NOTES_11, extra: [20], line: D.mean([...D.NOTES_11, 20]), note: "Mean = " + two(D.mean([...D.NOTES_11, 20])), min: 4, max: 24, colour: COL.red },
  { values: D.NOTES_11, extra: [5], line: D.mean([...D.NOTES_11, 5]), note: "Mean = " + two(D.mean([...D.NOTES_11, 5])), min: 4, max: 24, colour: COL.red },
]);
const experiment = () => stackPlots("Two values 2 below the mean and one value 4 above it leave the mean at 9", [
  { values: D.EXPERIMENT, line: 9, note: "Mean = 9", min: 2, max: 16, colour: COL.orange },
  { values: D.EXPERIMENT, extra: [7, 7, 13], line: 9, note: "Mean still 9", min: 2, max: 16, colour: COL.orange },
]);
const shift = () => stackPlots("Adding or subtracting the same number slides the whole dot plot", [
  { values: D.SHIFT, line: D.mean(D.SHIFT), note: "Mean = 7.18", min: 2, max: 14, colour: COL.purple },
  { values: D.SHIFT.map((v) => v + 10), line: D.mean(D.SHIFT) + 10, note: "Each + 10: 17.18", min: 12, max: 24, colour: COL.purple },
  { values: D.SHIFT.map((v) => v - 1), line: D.mean(D.SHIFT) - 1, note: "Each − 1: 6.18", min: 1, max: 13, colour: COL.purple },
], 1);
const double = () => stackPlots("Doubling every value doubles the mean", [
  { values: D.SHIFT, line: D.mean(D.SHIFT), note: "Mean = 7.18", min: 0, max: 28, colour: COL.red },
  { values: D.SHIFT.map((v) => v * 2), line: 2 * D.mean(D.SHIFT), note: "Each × 2: 14.36", min: 0, max: 28, colour: COL.red },
]);
const medianNotes = () => stackPlots("Including 11 moves the median from 8 to 9.5", [
  { values: [3, 5, 7, 8, 11, 12, 13], line: 8, note: "Median = 8", min: 2, max: 14, dashed: true },
  { values: [3, 5, 7, 8, 11, 12, 13], extra: [11], line: 9.5, note: "Median = 9.5", min: 2, max: 14, dashed: true },
], 1);
const medianBook = () => stackPlots("The textbook example: the median moves from 8 to 9.5", [
  { values: [4, 7, 8, 12, 14], line: 8, note: "Median = 8", min: 3, max: 15, dashed: true },
  { values: [4, 7, 8, 12, 14], extra: [11], line: 9.5, note: "Median = 9.5", min: 3, max: 15, dashed: true },
], 2);

function missing(answer: boolean): Scene {
  const v = [4, 7, 8, 8, 9, 9, 9, 9, 9, 11];
  const sb = new SceneBuilder(720, 170, answer ? "The missing value 16 balances the data about the mean 9" : "One dot is missing: the mean must be 9");
  dotPlot(sb, { x: 45, y: 130, w: 520, min: 0, max: 17, label: 2, minor: 1, values: v, extra: answer ? [16] : undefined, line: 9, note: "Mean = 9" });
  return sb.build();
}
function family(): Scene {
  const sb = new SceneBuilder(720, 250, "Family size of 36 students");
  dotPlot(sb, { x: 80, y: 190, w: 470, min: 2, max: 11, values: D.spread(D.FAMILY), r: 6, line: D.mean(D.spread(D.FAMILY)), note: "Mean = 5.22", colour: COL.red });
  note(sb, 315, 232, "Number of family members (each dot is one student)");
  return sb.build();
}
function songs(answers: boolean): Scene {
  const sb = new SceneBuilder(720, 340, "Lengths of songs (minutes) of three albums");
  [D.SONGS_A, D.SONGS_B, D.SONGS_C].forEach((v, i) => {
    const y = 85 + i * 105;
    dotPlot(sb, { x: 60, y, w: 500, min: 0, max: 7.5, label: 0.5, values: v, r: 6, colour: INK, line: answers ? D.mean(v) : undefined, note: answers ? "Mean " + two(D.mean(v)) : undefined, rows: 3 });
    txt(sb, 24, y - 18, "ABC"[i], 17);
  });
  return sb.build();
}
function rides(): Scene {
  const sb = new SceneBuilder(720, 210, "Number of times 42 students rode their cycles in a week");
  dotPlot(sb, { x: 70, y: 160, w: 560, min: 0, max: 10, values: D.spread(D.RIDES), r: 7, colour: COL.teal });
  note(sb, 350, 200, "Number of rides in the week");
  return sb.build();
}
function darts(): Scene {
  const sb = new SceneBuilder(720, 300, "Number of throws needed to hit the bull's eye");
  const base = 240, u = 12;
  for (let k = 0; k <= 15; k += 5) { sb.poly([[80, base - k * u], [660, base - k * u]], { stroke: "#e2e8f0", sw: 1, close: false, decor: true }); sb.text(72, base - k * u + 4, String(k), { size: 12, anchor: "end", bold: false }); }
  D.DARTS.forEach(([t, n], i) => { const x = 95 + i * 57; if (n) sb.rect(x, base - n * u, 34, n * u, { fill: "#60a5fa" }); sb.text(x + 17, base + 18, String(t), { size: 12, bold: false }); sb.text(x + 17, base - n * u - 6, String(n), { size: 12 }); });
  sb.line(80, base, 660, base, { sw: 1.6 });
  note(sb, 370, 282, "Number of throws (height of a column = number of students)");
  txt(sb, 72, 34, "Students", 12, GREY);
  return sb.build();
}
function crosses(): Scene {
  const sb = new SceneBuilder(720, 200, "Is 17 the average of this data?");
  dotPlot(sb, { x: 90, y: 155, w: 520, min: 14, max: 23, values: D.spread(D.CROSSES), r: 7, marker: "cross" });
  return sb.build();
}
function marksSheet(): Scene {
  const sb = new SceneBuilder(720, 330, "A part of Sudhakar's spreadsheet");
  const cols = ["", "A", "B", "C", "D", "E", "F", "G", "H"], widths = [34, 100, 68, 76, 82, 66, 72, 76, 62];
  const heads = ["Name", "Odia", "Telugu", "English", "Maths", "Social", "Science", "Total"];
  let x = 40;
  const left = widths.map((w) => { const l = x; x += w; return l; });
  const cell = (c: number, r: number, t: string, fill: string, bold = false) => { sb.rect(left[c], 20 + r * 30, widths[c], 30, { fill, stroke: "#94a3b8", sw: 1 }); if (t) sb.text(left[c] + widths[c] / 2, 40 + r * 30, t, { size: 13, bold }); };
  cols.forEach((t, c) => cell(c, 0, t, "#e2e8f0", true));
  for (let r = 1; r <= 8; r++) {
    cell(0, r, String(r), "#e2e8f0", true);
    if (r === 1) heads.forEach((t, c) => cell(c + 1, r, t, "#dbeafe", true));
    else { const [name, m] = D.MARKS[r - 2]; cell(1, r, name, LYELLOW); m.forEach((v, c) => cell(c + 2, r, String(v), "#ffffff")); cell(8, r, "", "#fce7f3"); }
  }
  note(sb, 360, 312, "Column letters and row numbers name each cell: Farooq's Maths mark is in cell E5");
  return sb.build();
}
function formulas(): Scene {
  const sb = new SceneBuilder(720, 210, "Formulas in a spreadsheet");
  box(sb, 30, 30, 200, 90, ["B3:G3", "the cells from B3 to G3", "(one row)"], { fill: LBLUE, stroke: BLUE, size: 14 });
  box(sb, 260, 30, 200, 90, ["=SUM(B3:G3)", "adds the values:", "Nagesh's total"], { fill: LGREEN, stroke: GREEN, size: 14 });
  box(sb, 490, 30, 200, 90, ["=AVERAGE(G2:G23)", "mean of the column:", "Science average"], { fill: LORANGE, stroke: ORANGE, size: 14 });
  note(sb, 360, 160, "A formula starts with the sign =");
  note(sb, 360, 186, "A range is written as first cell : last cell");
  return sb.build();
}
function grids(): Scene {
  const sb = new SceneBuilder(720, 260, "Mean grids: every row, column and diagonal has average 10");
  [D.GRID_1, D.GRID_2].forEach((g, k) => {
    const x = 140 + k * 280;
    g.forEach((row, r) => row.forEach((v, c) => { sb.rect(x + c * 56, 30 + r * 56, 56, 56, { fill: "#cffafe", stroke: INK, sw: 1.5 }); sb.text(x + c * 56 + 28, 30 + r * 56 + 35, String(v), { size: 19 }); }));
    txt(sb, x + 84, 225, k ? "(ii) another way" : "(i) one way", 14);
  });
  return sb.build();
}
function weightsLine(): Scene {
  const sb = new SceneBuilder(720, 190, "Three values from the same group: what changes the mean?");
  box(sb, 40, 40, 190, 90, ["One person", "loses 2 kg", "change −2"], { fill: LORANGE, stroke: ORANGE, size: 15 });
  box(sb, 265, 40, 190, 90, ["Two people", "gain 1 kg each", "change +2"], { fill: LGREEN, stroke: GREEN, size: 15 });
  box(sb, 490, 40, 190, 90, ["Total change", "−2 + 1 + 1 = 0", "mean unchanged"], { fill: LBLUE, stroke: BLUE, size: 15 });
  note(sb, 360, 168, "The median may or may not change: it depends on who is in the middle");
  return sb.build();
}
function combined(): Scene {
  const sb = new SceneBuilder(720, 250, "The combined mean lies nearer the bigger group");
  const X = (v: number) => 100 + ((v - 58) / 14) * 520;
  sb.line(90, 150, 630, 150, { sw: 2 });
  for (let v = 58; v <= 72; v += 2) { sb.line(X(v), 150, X(v), 156, { sw: 1.2, decor: true }); sb.text(X(v), 172, String(v), { size: 12, bold: false }); }
  sb.circle(X(60), 126, 22, { fill: "#93c5fd" }); sb.text(X(60), 131, "30", { size: 14 });
  sb.circle(X(70), 130, 18, { fill: "#fdba74" }); sb.text(X(70), 135, "20", { size: 14 });
  sb.poly([[X(64), 186], [X(64) - 14, 208], [X(64) + 14, 208]], { fill: "#16a34a" });
  txt(sb, X(64), 232, "Combined mean 64", 14, GREEN);
  txt(sb, X(60), 88, "Class A: mean 60", 13); txt(sb, X(70), 88, "Class B: mean 70", 13);
  note(sb, 360, 45, "30 students and 20 students: (30 × 60 + 20 × 70) ÷ 50 = 64", 14);
  return sb.build();
}

export const TD_DIAGRAMS_1: Record<string, () => Scene> = {
  td_two: twoNumbers,
  td_col1_ans: () => col1(true),
  td_col2_ans: () => col2(true),
  td_balance: balance,
  td_one_centre: oneCentre,
  td_include: include,
  td_include2: include2,
  td_experiment: experiment,
  td_shift: shift,
  td_double: double,
  td_median: medianNotes,
  td_median_book: medianBook,
  td_missing_q: () => missing(false),
  td_missing: () => missing(true),
  td_family: family,
  td_songs: () => songs(false),
  td_songs_ans: () => songs(true),
  td_rides: rides,
  td_darts: darts,
  td_crosses: crosses,
  td_sheet: marksSheet,
  td_formulas: formulas,
  td_grids: grids,
  td_weights: weightsLine,
  td_combined: combined,
};
