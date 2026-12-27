// Checks the Class X "Triangles" question bank: counts, marks, diagrams, wording, repeats, and the numeric answers of the
// multiple-choice and self-assessment lists, each worked again here from the numbers in the question.
// Run: npx tsx scripts/check-tri-bank.mts          (pass any argument to list the numeric questions it does not re-work)
import { TRI_DIAGRAMS } from '../src/data/triDiagrams.ts';
import { TRI10_MCQS } from '../src/data/tri10_mcq.ts';
import { TRI10_ASSERTIONS } from '../src/data/tri10_ar.ts';
import { TRI10_VERY_SHORT, TRI10_SHORT } from '../src/data/tri10_short.ts';
import { TRI10_LONG } from '../src/data/tri10_long.ts';
import { TRI10_COMPETENCY } from '../src/data/tri10_case.ts';
import { TRI10_NCERT_SOLVED } from '../src/data/tri10_ncert.ts';
import { TRI10_SELF_ASSESSMENT } from '../src/data/tri10_self.ts';

const bad: string[] = [];
const lists: [string, any[]][] = [['mcq', TRI10_MCQS], ['ar', TRI10_ASSERTIONS], ['2m', TRI10_VERY_SHORT], ['3m', TRI10_SHORT], ['5m', TRI10_LONG], ['case', TRI10_COMPETENCY], ['ncert', TRI10_NCERT_SOLVED], ['self', TRI10_SELF_ASSESSMENT]];
for (const [name, list] of lists) {
  list.forEach((x) => { if (x.diagram && !TRI_DIAGRAMS[x.diagram]) bad.push(`${name} ${x.id}: missing diagram ${x.diagram}`); });
  const seen = new Set<string>();
  list.forEach((q) => { const text = (q.question || q.assertion || q.caseTitle) + (q.diagram || '') + (q.questionNumber || ''); if (seen.has(text)) bad.push(name + ' repeated question: ' + text.slice(0, 70)); seen.add(text); });
}
const inBank = new Set(TRI10_MCQS.map((q) => q.question));
TRI10_SELF_ASSESSMENT.forEach((q) => { if (inBank.has(q.question)) bad.push('self ' + q.id + ' is also in the multiple-choice bank: ' + q.question.slice(0, 60)); });
for (const [name, list] of [['mcq', TRI10_MCQS], ['self', TRI10_SELF_ASSESSMENT]] as const) list.forEach((q) => { if (q.options.length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3) bad.push(name + ' ' + q.id); if (new Set(q.options).size !== 4) bad.push(name + ' ' + q.id + ': repeated option'); });
const isAR = (q: any) => /^Assertion/.test(q.question);
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
TRI10_LONG.forEach((q) => { const tot = sum(q.markingScheme); if (Math.abs(tot - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + tot); });
TRI10_SHORT.forEach((q) => { const tot = sum(q.keyPoints); if (Math.abs(tot - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
TRI10_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
TRI10_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112') bad.push('case ' + c.id + ' marks ' + m); });
const want: [string, number, number][] = [['MCQ', TRI10_MCQS.length, 100], ['assertion-reason inside MCQ', TRI10_MCQS.filter(isAR).length, 25], ['assertion set', TRI10_ASSERTIONS.length, 20], ['2-mark', TRI10_VERY_SHORT.length, 40], ['3-mark', TRI10_SHORT.length, 20], ['5-mark', TRI10_LONG.length, 20], ['case', TRI10_COMPETENCY.length, 20], ['NCERT', TRI10_NCERT_SOLVED.length, 37], ['self', TRI10_SELF_ASSESSMENT.length, 100], ['assertion-reason inside self', TRI10_SELF_ASSESSMENT.filter(isAR).length, 10]];
want.forEach(([n, got, w]) => { if (got !== w) bad.push(n + ': ' + got + ', wanted ' + w); });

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
// each entry: a piece of the question, and the value the right option must start with (a number, or "a : b")
const tri = (a: number, b: number) => 180 - a - b;
const WORK: [string, number | string][] = [
  // bank
  ['AD = 2 cm, DB = 3 cm and AE = 4 cm', 4 * 3 / 2], ['AD = 1.5 cm, DB = 3 cm and AE = 1 cm', 3 * 1 / 1.5], ['AD = 4 cm, AB = 12 cm and AE = 5 cm', 5 * 12 / 4],
  ['∠A = 47° and ∠B = 83°', tri(47, 83)], ['AD = x, DB = x − 2', (() => { for (let x = 3; x < 20; x++) if (x * (x - 1) === (x - 2) * (x + 2)) return x; return NaN; })()],
  ['AD = 3 cm, DB = 2 cm and DE = 6 cm', 6 * 5 / 3], ['AB = 6, BC = 8 and PQ = 9', 8 * 9 / 6], ['AB = 4 cm, DE = 6 cm and the perimeter', 18 * 6 / 4],
  ['A pole 6 m high casts', 6 * 28 / 4], ['A 1.5 m boy casts', 1.5 * 24 / 2], ['∠BOC = 125°', 180 - 70 - (180 - 125)], ['AB = 4 cm, AO = 3 cm and OC = 4.5 cm', 4 * 4.5 / 3],
  ['AB = 2 CD. If OC = 3 cm', 3 * 2], ['PS = 3 cm, SQ = 6 cm and QR = 12 cm', 12 * 3 / 9], ['∠A = 80°, ∠B = 60°', tri(80, 60)], ['AC = 5.6 cm, then AE is', 5.6 * 3 / 8],
  ['4.8 m from a 3.6 m lamp-post', 4.8 * 0.9 / (3.6 - 0.9)], ['If AC = 9 cm, then AE is', 9 / 2], ['third side is 11 cm', 11 / 2], ['stick 1.2 m long', 1.2 * 6 / 0.8], ['25 cm and 15 cm', 9 * 15 / 25],
  ['AD = 4 cm and DC = 9 cm, then BD is', Math.sqrt(4 * 9)], ['CD = 4 cm and CB = 9 cm', Math.sqrt(4 * 9)], ['AE = 4, ED = 6 and BC = 15', 15 * 4 / 10], ['AE = x, ED = x − 3', (() => { for (let x = 3.5; x < 30; x += 0.5) if (Math.abs(x * x - (x + 5) * (x - 3)) < 1e-9) return x; return NaN; })()],
  ['Poles of heights 6 m and 12 m', 6 * 12 / 18], ['AD = 6, DB = 9, AE = 8 and EC = 12', '2 : 5'], ['A boy 1.5 m tall sees', 1.5 * 24 / 2], ['BC = 20 m and CD = 10 m', 12 * 20 / 10],
  ['5, 12 and 13', 13 * 90 / 30], ['AD = 4 and DC = 9. Then AB', 4 * 13], ['AB = 10, PQ = 15 and CM = 8', 8 * 15 / 10], ['AD : DB = 2 : 3. If BC = 20 cm', 20 * 2 / 5],
  ['AE = 4, AP = 5 and CP = 10', 4 * 10 / 5], ['perimeter of △ABC is 36 cm', 36 / 3], ['ratio of the perimeters of △APQ', '1 : 2'], ['AO = 2x, OC = 3x and BO = 8 cm', 8 * 3 / 2],
  ['AD = 60 cm. DE is', 100 * 60 / 150], ['rises 6 m for every 100 m', 6 * 250 / 100], ['shortest side is 12', (8 + 10 + 12) * 12 / 8],
  // self assessment
  ['sides of a square are 4 cm and of another 10 cm', '5 : 2'], ['AD = 3 cm, DB = 6 cm and AE = 2 cm', 2 * 6 / 3], ['AD = 2 cm, DB = 4 cm and EC = 6 cm', 6 * 2 / 4], ['AD = 5 cm, AB = 15 cm and AC = 12 cm', 12 * 5 / 15],
  ['DB = 7.2 cm, AE = 1.8 cm', 7.2 * 1.8 / 5.4], ['∠A = 65° and ∠B = 45°', tri(65, 45)], ['AB = 2 cm, PQ = 6 cm and BC = 3 cm', 9], ['ratio 4 : 7. Their perimeters', '4 : 7'], ['BC = 14 cm. DE is', 7],
  ['A map is drawn', 3.5 * 5], ['AD = 4x − 3, DB = 3x − 1', (() => { for (const x of [1, 2, 3, 4]) if ((4 * x - 3) * (5 * x - 3) === (3 * x - 1) * (8 * x - 7)) return x; return NaN; })()],
  ['AD = x + 1, DB = x − 1', (() => { for (let x = 2; x < 20; x++) if ((x + 1) * x === (x + 3) * (x - 1)) return x; return NaN; })()], ['AD : DB = 3 : 4 and AC = 21 cm', 21 * 3 / 7], ['AD = 2 cm, DB = 3 cm and BC = 15 cm', 15 * 2 / 5],
  ['AB = 5, BC = 6, CA = 7 and EF = 9', 5 * 9 / 6], ['perimeters 30 cm and 45 cm', 8 * 45 / 30], ['A tree casts a 10 m shadow', 2 * 10 / 2.5], ['A tower 30 m high casts', 1.6 * 45 / 30], ['AO = 4, OC = 6 and BO = 5', 5 * 6 / 4], ['AB = 9 and CD = 6', '3 : 2'],
  ['PS = 2 cm, SQ = 3 cm and ST = 4 cm', 4 * 5 / 2], ['lamp 4.8 m high and a boy 1.6 m', 6 * 1.6 / (4.8 - 1.6)], ['casts a 1 m shadow when he is how far', 4.5 * 1 / 1.5 - 1], ['3, 5, 6 and 8', 3 * 20 / 8], ['AD = 6 cm and AB = 9 cm', '2 : 1'],
  ['medians of similar triangles are 8 cm and 12 cm', '2 : 3'], ['BC = 8 cm, EF = 12 cm', 6 * 12 / 8], ['BC = 13 cm. DE is', 6.5], ['A 12 m ladder', 9 * 4 / 12], ['OD = 3, OB = 4.5 and DC = 4', 4 * 4.5 / 3], ['A 5 cm line in a photograph', 7.5 * 8 / 5],
  ['AD = 2 cm and DC = 8 cm', Math.sqrt(16)], ['AC = 25 cm and AD = 9 cm', Math.sqrt(9 * 25)], ['BC = 8 cm and AC = 16 cm', 64 / 16], ['CA = 8 cm and CB = 16 cm', 64 / 16], ['AB = 8, AC = 12 and BD = 4', 4 * 12 / 8], ['AB = 5, AC = 7 and BC = 6', 6 * 5 / 12],
  ['cross 6 m above the ground. One pole is 10 m', 6 * 10 / (10 - 6)], ['Parallel sides of a trapezium are 7 cm and 13 cm', 10], ['AE : ED = 2 : 3 and BF = 8', 8 * 5 / 2], ['smaller is 48 cm', 48 * 9 / 4], ['81 cm² and 49 cm²', '9 : 7'], ['one quarter of the area', '1 : 1'],
  ['His eyes are 1.6 m high', 1.6 * 45 / 4], ['BC = 30 m and CD = 15 m', 20 * 30 / 15], ['1.5 m per second', 6 * 1.2 / (4.8 - 1.2)], ['BC : QR = 3 : 4. If RN = 12 cm', 12 * 3 / 4], ['AD = 2, DB = 3 and BC = 10', 10 * 2 / 5], ['perimeter of △ADE is 8 cm', 8 * 3],
  ['perimeters 36 cm and 48 cm', 16 * 36 / 48], ['BD = 3 cm and DC = 12 cm', Math.sqrt(36)], ['legs 3 cm and 6 cm', 3 * 6 / 9], ['AD : DB = 2 : 1, then OE : OB', '2 : 3'], ['BE cuts AC at F. Then AF : FC', '1 : 2'], ['Then AF : AC is', '1 : 3'],
];
const used = new Set<number>();
const unworked: string[] = [];
for (const [name, list] of [['mcq', TRI10_MCQS], ['self', TRI10_SELF_ASSESSMENT]] as const) for (const q of list) {
  if (isAR(q)) continue;
  const right = q.options[q.correctAnswer];
  const hits = WORK.map((w, i) => [w, i] as const).filter(([w]) => q.question.includes(w[0]));
  if (!hits.length) { if (/^[\d⟦]/.test(right)) unworked.push(`${name} ${q.id}: ${q.question} => ${right}`); continue; }
  if (hits.length > 1) bad.push(`${name} ${q.id}: two workings match`);
  const [[, v], i] = hits[0];
  used.add(i);
  const ok = typeof v === 'string' ? right.startsWith(v) : Math.abs(parseFloat(right) - v) < 1e-9;
  if (!ok) bad.push(`${name} ${q.id}: answer "${right}" but worked out ${v}: ${q.question}`);
}
WORK.forEach((w, i) => { if (!used.has(i)) bad.push('working never used: ' + w[0]); });

if (process.argv[2]) console.log(unworked.join('\n'));
console.log(`${used.size} numeric answers worked again; ${unworked.length} other answers that begin with a number`);
console.log(bad.length ? bad.join('\n') : 'No problems found.');
if (bad.length) process.exit(1);
