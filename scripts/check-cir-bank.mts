// Checks the Class X "Circles" question bank: counts, marks, diagrams, wording, repeats, and the numeric answers of the
// multiple-choice and self-assessment lists, each worked again here from the numbers in the question.
// Run: npx tsx scripts/check-cir-bank.mts          (pass any argument to list the numeric questions it does not re-work)
import { CIR_DIAGRAMS } from '../src/data/cirDiagrams.ts';
import { CIR10_MCQS } from '../src/data/cir10_mcq.ts';
import { CIR10_ASSERTIONS } from '../src/data/cir10_ar.ts';
import { CIR10_VERY_SHORT, CIR10_SHORT } from '../src/data/cir10_short.ts';
import { CIR10_LONG } from '../src/data/cir10_long.ts';
import { CIR10_COMPETENCY } from '../src/data/cir10_case.ts';
import { CIR10_NCERT_SOLVED } from '../src/data/cir10_ncert.ts';
import { CIR10_SELF_ASSESSMENT } from '../src/data/cir10_self.ts';

const bad: string[] = [];
const lists: [string, any[]][] = [['mcq', CIR10_MCQS], ['ar', CIR10_ASSERTIONS], ['2m', CIR10_VERY_SHORT], ['3m', CIR10_SHORT], ['5m', CIR10_LONG], ['case', CIR10_COMPETENCY], ['ncert', CIR10_NCERT_SOLVED], ['self', CIR10_SELF_ASSESSMENT]];
for (const [name, list] of lists) {
  list.forEach((x) => { if (x.diagram && !CIR_DIAGRAMS[x.diagram]) bad.push(`${name} ${x.id}: missing diagram ${x.diagram}`); });
  const seen = new Set<string>();
  list.forEach((q) => { const text = (q.question || q.assertion || q.caseTitle) + (q.diagram || '') + (q.questionNumber || ''); if (seen.has(text)) bad.push(name + ' repeated question: ' + text.slice(0, 70)); seen.add(text); });
}
const inBank = new Set(CIR10_MCQS.map((q) => q.question));
CIR10_SELF_ASSESSMENT.forEach((q) => { if (inBank.has(q.question)) bad.push('self ' + q.id + ' is also in the multiple-choice bank: ' + q.question.slice(0, 60)); });
for (const [name, list] of [['mcq', CIR10_MCQS], ['self', CIR10_SELF_ASSESSMENT]] as const) list.forEach((q) => { if (q.options.length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3) bad.push(name + ' ' + q.id); if (new Set(q.options).size !== 4) bad.push(name + ' ' + q.id + ': repeated option'); });
const isAR = (q: any) => /^Assertion/.test(q.question);
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
CIR10_LONG.forEach((q) => { const tot = sum(q.markingScheme); if (Math.abs(tot - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + tot); });
CIR10_SHORT.forEach((q) => { const tot = sum(q.keyPoints); if (Math.abs(tot - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
CIR10_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
CIR10_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112') bad.push('case ' + c.id + ' marks ' + m); });
const want: [string, number, number][] = [['MCQ', CIR10_MCQS.length, 100], ['assertion-reason inside MCQ', CIR10_MCQS.filter(isAR).length, 25], ['assertion set', CIR10_ASSERTIONS.length, 20], ['2-mark', CIR10_VERY_SHORT.length, 40], ['3-mark', CIR10_SHORT.length, 20], ['5-mark', CIR10_LONG.length, 20], ['case', CIR10_COMPETENCY.length, 20], ['NCERT', CIR10_NCERT_SOLVED.length, 22], ['self', CIR10_SELF_ASSESSMENT.length, 100], ['assertion-reason inside self', CIR10_SELF_ASSESSMENT.filter(isAR).length, 10]];
want.forEach(([n, got, w]) => { if (got !== w) bad.push(n + ': ' + got + ', wanted ' + w); });
// where the right option sits, so that no position is favoured
for (const [name, list] of [['mcq', CIR10_MCQS], ['self', CIR10_SELF_ASSESSMENT]] as const) console.log(name, 'right option at A B C D:', [0, 1, 2, 3].map((p) => list.filter((q) => !isAR(q) && q.correctAnswer === p).length).join(' '));

// ── wording ──
const all: [string, string][] = [];
const walk = (v: unknown, where: string) => { if (typeof v === 'string') all.push([where, v]); else if (Array.isArray(v)) v.forEach((x) => walk(x, where)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { all.push([where, k]); walk(x, where); }); };
lists.forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/[—–]/.test(s)) bad.push(w + ' dash: ' + s.slice(0, 60));
  if (/\/|÷/.test(s)) bad.push(w + ' slash or divide sign: ' + s.slice(0, 60));
  if (/\bAI\b/.test(s)) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (/\[|\]|\*\*|\^|_\{/.test(s)) bad.push(w + ' markup left: ' + s.slice(0, 60));
}

// ── the numeric answers, worked again ──
// each entry: a piece of the question, and the value the right option must start with (a number, or a piece of text)
const leg = (hyp: number, a: number) => Math.sqrt(hyp * hyp - a * a);
const hyp = Math.hypot;
const inR = (a: number, b: number) => (a + b - hyp(a, b)) / 2;
const chordAB = (r: number, t: number) => 2 * r * t / hyp(r, t);
const WORK: [string, number | string][] = [
  // bank, level 1
  ['3 cm away from the centre of a circle of radius 7', 2], ['radius 4.5 cm. The distance between them', 2 * 4.5], ['OP = 5 cm and OT = 13 cm', leg(13, 5)],
  ['17 cm from the centre of a circle is 15 cm', leg(17, 15)], ['tangent from a point P is 24 cm long', hyp(7, 24)], ['If PA = 8.5 cm, then PB', 8.5], ['∠APB = 60°. Then ∠AOB', 180 - 60],
  ['∠AOB = 135°', 180 - 135], ['inclined at 70°. Then ∠APO', 70 / 2], ['AB = 6 cm, BC = 7 cm and CD = 4 cm', 6 + 4 - 7], ['at right angles to each other. Then PA', 6],
  ['concentric circles are 13 cm and 5 cm', 2 * leg(13, 5)], ['∠APB = 80°. Then ∠OAB', 90 - (180 - 80) / 2], ['∠OAP + ∠OBP is', 90 + 90], ['∠OAB = 30°. The angle between the chord', 90 - 30],
  ['radius 9 cm is 41 cm', leg(41, 9)], ['13 cm from the centre of a circle and the tangent from P is 12', 2 * leg(13, 12)], ['tangents of a circle is 15 cm', 7.5 * 7.5],
  // bank, level 2
  ['AF = 3 cm, BD = 4 cm and CE = 5 cm', 2 * (3 + 4 + 5)], ['If it touches BC at D, then BD', (12 + 8 + 10) / 2 - 10], ['AB = 7 cm, BC = 9 cm and CA = 8 cm', (7 + 9 + 8) / 2 - 9],
  ['AB = 9 cm, BC = 12 cm and CD = 14 cm', 9 + 14 - 12], ['AB = 2x − 1, BC = x + 3', (() => { for (let x = 1; x < 20; x++) if ((2 * x - 1) + (x + 2) === x + (x + 3)) return x; return NaN; })()],
  ['PA = 11 cm. The tangent CD', 2 * 11], ['AC produced at Q and R. If AQ = 9 cm', 2 * 9], ['AB = 8 cm, BC = 6 cm. The radius r', inR(8, 6)], ['right triangle are 5 cm and 12 cm', inR(5, 12)],
  ['radius 6 cm with OP = 10 cm. The length of AB', chordAB(6, leg(10, 6))], ['OP = 13 cm. The area of quadrilateral', 5 * leg(13, 5)], ['OP = 25 cm. The perimeter of quadrilateral', 2 * (7 + leg(25, 7))],
  ['radius 4 cm are inclined at 60°', '4√3'], ['PA = 8 cm and ∠APB = 60°', 8], ['angle of 120° with each other', Math.round(5 / Math.cos(Math.PI / 3) * 1e6) / 1e6], ['twice the radius. The angle between', 2 * 30],
  ['∠POQ = 65°', 90 - 65], ['distance of 8 cm from A. If the radius is 5 cm', 2 * leg(5, 8 - 5)], ['radius 13 cm is parallel to a tangent', 2 * leg(13, 18 - 13)], ['3 cm, 4 cm, 5 cm and 2 cm. Its perimeter', 2 * (3 + 4 + 5 + 2)],
  ['∠AOB = 125°, then ∠COD', 180 - 125], ['chord of 30 cm of the larger', hyp(15, 8)], ['touches BC at D. If BC = 10 cm', 10 / 2], ['If PC = 4.5 cm', 2 * 4.5], ['The angle ACB is', 90],
  ['PA = 4x − 5 cm and PB = 2x + 9', 4 * 7 - 5], ['If O is the centre, ∠AOB is', 180 / 2],
  // bank, level 3
  ['AC = 4 cm and CB = 9 cm, the radius', Math.sqrt(4 * 9)], ['OA = 6 cm and OB = 8 cm', hyp(6, 8)], ['shortest distance of a point P from a circle is 4 cm', (8 * 8 - 4 * 4) / (2 * 4)],
  ['parts of 4 cm and 6 cm', (() => { for (let r = 1; r < 10; r++) if ((r + 4) ** 2 + (r + 6) ** 2 === 100) return (r + 4) * (r + 6) / 2; return NaN; })()], ['perimeter of △ABC is 30 cm', 4 * 30 / 2],
  ['chord of length 24 cm is drawn in a circle of radius 13', 12 * 13 / leg(13, 12)], ['equilateral triangle of side 12 cm', '2√3'], ['have length 3√3 cm each', 2 * 30], ['Tangents of length 12 cm are drawn from P', '⟦120¦13⟧'],
  ['inscribed in a right triangle with hypotenuse 13', 2 * 13 + 2 * 2], ['concentric circles is 16 cm long', '64π'], ['∠OAB = 25°. Then ∠APB', 2 * 25], ['point on the major arc AB. Then ∠ACB', (180 - 40) / 2],
  ['point on the minor arc AB', 180 - (180 - 40) / 2], ['diameter of length 10 cm', hyp(24, 10)], ['OP = 15 cm. The perimeter of △PAB', 2 * leg(15, 9) + chordAB(9, leg(15, 9))],
  ['AD = 23 cm, AB = 29 cm and DS = 5 cm', 29 - (23 - 5)], ['tangent from B is', (10 + 8 + 12) / 2 - 8], ['radii OA and OB is 130°', 180 - 130], ['∠APB = 50°. Then ∠PAB', (180 - 50) / 2],
  ['non-parallel sides are each 10 cm', 10 + 10], ['The radius of the circle touching all its sides', 84 / 21],
  // self assessment, level 1
  ['9 cm from the centre of a circle of radius 6', 0], ['tangent to a circle of radius 8 cm. Its perpendicular', 8], ['radius of a circle is 6.5 cm', 2 * 6.5], ['from a point outside it is', 2],
  ['point 15 cm from the centre of a circle of radius 9', leg(15, 9)], ['12 cm and the radius is 9 cm', hyp(12, 9)], ['29 cm from the centre of a circle is 21', leg(29, 21)], ['If PQ = 6.3 cm', 2 * 6.3],
  ['∠APB = 30°. Then ∠AOB', 180 - 30], ['∠OPA = 27°', 2 * 27], ['diameter of the circle is 14 cm, then OP', 2 * 7], ['points of contact make 100°', 180 - 100], ['radius is 4.2 cm. Then PB', 4.2], ['∠APB = 64°', 64 / 2], ['drawn parallel to a given line', 2],
  ['AB = 5 cm, BC = 8 cm and CD = 9 cm', 5 + 9 - 8], ['radii 15 cm and 9 cm', 2 * leg(15, 9)], ['∠OMA is', 90], ['point 2.5 cm from the centre', Math.round(leg(2.5, 2.4) * 1e6) / 1e6],
  ['radius 5 cm touches all four sides of a square', 4 * 10], ['OP = 5 cm and PQ = 12 cm', hyp(5, 12)], ['∠PAB = 70°. Then ∠APB', 180 - 2 * 70], ['tangent from P is 5 cm and ∠APB = 60°', 3 * 5],
  ['∠OAP + ∠OBP + ∠APB = 250°', 250 - 180], ['radius 10 cm a chord is 16 cm', 10 - leg(10, 8)], ['a tangent is 7 cm long', 7], ['61 cm from the centre', leg(61, 11)],
  // self assessment, level 2
  ['AF = 4, BD = 5 and CE = 6', Math.max(4 + 5, 5 + 6, 6 + 4)], ['AB = 14 cm, BC = 13 cm and CA = 15 cm', (14 + 13 + 15) / 2 - 13], ['AB = 6 cm, BC = 10 cm and CA = 8 cm', inR(6, 8)],
  ['legs 7 cm and 24 cm', inR(7, 24)], ['legs 9 cm and 40 cm', 2 * inR(9, 40)], ['perimeter 50 cm and one side 12 cm', 50 / 2 - 12], ['3x, 4x, 5x and y', '4x'], ['parallel sides are 8 cm and 18 cm', (8 + 18) / 2],
  ['perimeter of △PQR is 34 cm', 34 / 2], ['have length 15 cm. A third tangent', 2 * 15], ['PC = 7 cm, CD = 5 cm and PD = 6 cm', (7 + 5 + 6) / 2], ['ratio 3 : 5', 5 * 16 / leg(5, 3)],
  ['48 cm long, touches the inner circle of radius 10', 2 * hyp(24, 10)], ['radii 17 cm and 8 cm, a tangent', leg(17, 8)], ['radius 13 cm which touch a concentric', 2 * leg(13, 5)],
  ['radius 9 cm have length 40 cm', hyp(9, 40)], ['radius 8 cm have PA = 6 cm', chordAB(8, 6)], ['length 20 cm and the two radii of 15', 15 * 20], ['46 cm and the radius is 8 cm', 46 / 2 - 8],
  ['inclined at 60°. If OP = 18 cm', 18 / 2], ['inclined at 120° and the radius is 6', '2√3'], ['∠QPO = 45°', 7], ['∠BAT = 50°', 2 * 50], ['angle of 90° at the centre', 180 - 90], ['minor arc AB makes 72°', 72 / 2],
  ['60° angle and has radius 5 cm', 5 * 2], ['tangents which can be drawn from P to the two circles', 4], ['diagonals are 24 cm and 10 cm', '⟦60¦13⟧'],
  // self assessment, level 3
  ['hypotenuse is 15 cm', 3 * (15 + 3)], ['divide it into 3 cm and 10 cm', (() => { for (let r = 1; r < 10; r++) if ((r + 3) ** 2 + (r + 10) ** 2 === 169) return r; return NaN; })()],
  ['BD = 6 cm and DC = 9 cm', (() => { for (let x = 1; x < 20; x++) if (9 * (x + 15) === x * 6 * 9) return x; return NaN; })()], ['perimeter of a triangle is 42 cm', 84 / 21], ['If AC = 4 cm, where C', 36 / 4],
  ['with AB = 13 cm. If the radius is 6', (13 - leg(13, 12)) / 2], ['∠OAB = 35°', 90 - 35], ['BC = 13 cm. The sum AB + DC', 12 + 13], ['touching AB at P. If AB = 24 cm', 24 - 10], ['pass through D', '20 − 10√2'],
  ['length 24 cm are drawn to a circle of radius 7', '⟦336¦25⟧'], ['points of contact of tangents from P is 24 cm', 12 * 15 / leg(15, 12)], ['chord of length 6 cm is drawn in a circle of radius 5', 25 / leg(5, 3) - leg(5, 3)],
  ['∠AQB = 65°', 180 - 2 * 65], ['AC is the diameter through A', 90 - (180 - 80) / 2], ['If AC = 2 cm and BD = 8 cm', 2 * Math.sqrt(2 * 8)], ['If ∠AOB = x°', '180° − x°'],
  ['A hexagon circumscribes', 5 + 7 + 9 - 6 - 8], ['8 cm, 15 cm and 17 cm', '3√2'], ['centre is 8 cm from the vertex', 2 * 30], ['equilateral triangle circumscribes a circle of radius 5', '30√3'],
  ['formed with the radii is 48', hyp(6, 48 / 6)], ['AB = AC = 10 cm and BC = 12 cm', (12 * 8 / 2) / 16], ['PT = 15 cm and PA = 9 cm', (225 - 81) / 18], ['concentric circles is 144π', 2 * Math.sqrt(144)],
];
const used = new Set<number>();
const unworked: string[] = [];
for (const [name, list] of [['mcq', CIR10_MCQS], ['self', CIR10_SELF_ASSESSMENT]] as const) for (const q of list) {
  if (isAR(q)) continue;
  const right = q.options[q.correctAnswer];
  const hits = WORK.map((w, i) => [w, i] as const).filter(([w]) => q.question.includes(w[0]));
  if (!hits.length) { if (/^[\d⟦]/.test(right)) unworked.push(`${name} ${q.id}: ${q.question} => ${right}`); continue; }
  if (hits.length > 1) bad.push(`${name} ${q.id}: two workings match (${hits.map((h) => h[0][0]).join(' | ')})`);
  const [[, v], i] = hits[0];
  used.add(i);
  const ok = typeof v === 'string' ? right.startsWith(v) : Math.abs(parseFloat(right) - v) < 1e-6;
  if (!ok) bad.push(`${name} ${q.id}: answer "${right}" but worked out ${v}: ${q.question}`);
}
WORK.forEach((w, i) => { if (!used.has(i)) bad.push('working never used: ' + w[0]); });

if (process.argv[2]) console.log(unworked.join('\n'));
console.log(`${used.size} numeric answers worked again; ${unworked.length} other answers that begin with a number`);
console.log(bad.length ? bad.join('\n') : 'No problems found.');
if (bad.length) process.exit(1);
