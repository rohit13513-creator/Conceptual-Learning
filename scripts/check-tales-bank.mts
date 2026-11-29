// Checks the Class VIII "Tales by Dots and Lines" notes and question bank: counts, marks, diagrams, wording, every written equation, the
// means and medians asked about in multiple-choice questions, and the facts taken from the textbook's tables.
// Run: npx tsx scripts/check-tales-bank.mts
import { DIAGRAMS } from '../src/data/carbonDiagrams.ts';
import { TD_A } from '../src/data/tdNotesA.ts';
import { TD_B } from '../src/data/tdNotesB.ts';
import { TD_C } from '../src/data/tdNotesC.ts';
import { TD_D } from '../src/data/tdNotesD.ts';
import { TD_E } from '../src/data/tdNotesE.ts';
import { TD8_MCQS } from '../src/data/td8_mcq.ts';
import { TD8_ASSERTIONS } from '../src/data/td8_ar.ts';
import { TD8_VERY_SHORT, TD8_SHORT } from '../src/data/td8_short.ts';
import { TD8_LONG } from '../src/data/td8_long.ts';
import { TD8_COMPETENCY } from '../src/data/td8_case.ts';
import { TD8_NCERT_SOLVED } from '../src/data/td8_ncert.ts';
import { TD8_SELF_ASSESSMENT } from '../src/data/td8_self.ts';
import * as D from '../src/data/tdData.ts';

const bad: string[] = [];
const topics = [...TD_A, ...TD_B, ...TD_C, ...TD_D, ...TD_E];
const used = new Set<string>();
for (const t of topics) for (const b of t.blocks as any[]) {
  const ids: string[] = b.t === 'dia' ? [b.id] : b.t === 'mindmap' ? ['td_mindmap'] : [];
  ids.forEach((i) => { used.add(i); if (!DIAGRAMS[i]) bad.push(t.id + ': missing diagram ' + i); });
}
if (new Set(topics.map((t) => t.id)).size !== topics.length) bad.push('duplicate topic ids');
const dia = (list: any[], name: string) => list.forEach((x) => { if (x.diagram) { used.add(x.diagram); if (!DIAGRAMS[x.diagram]) bad.push(`${name} ${x.id}: missing diagram ${x.diagram}`); } });
const mcqCheck = (list: any[], name: string) => {
  list.forEach((q) => { if (q.options.length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3) bad.push(name + ' ' + q.id); if (new Set(q.options).size !== 4 && !/^Assertion/.test(q.question)) bad.push(name + ' ' + q.id + ': repeated option'); });
  if (new Set(list.map((q) => q.id)).size !== list.length) bad.push('duplicate ids in ' + name);
  const seen = new Set<string>(); list.forEach((q) => { if (seen.has(q.question)) bad.push(name + ' repeated question: ' + q.question.slice(0, 60)); seen.add(q.question); });
  dia(list, name);
};
mcqCheck(TD8_MCQS, 'mcq'); mcqCheck(TD8_SELF_ASSESSMENT, 'self');
dia(TD8_VERY_SHORT, 'vs'); dia(TD8_SHORT, 's'); dia(TD8_LONG, 'long'); dia(TD8_COMPETENCY, 'comp'); dia(TD8_NCERT_SOLVED, 'ncert');
const arCount = (l: any[]) => l.filter((q) => /^Assertion/.test(q.question)).length;
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
TD8_LONG.forEach((q) => { const tot = sum(q.markingScheme); if (Math.abs(tot - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + tot); });
TD8_SHORT.forEach((q) => { const tot = sum(q.keyPoints); if (Math.abs(tot - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
TD8_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
TD8_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112') bad.push('competency ' + c.id + ' marks ' + m); });

// every string, with a label
const all: [string, string][] = [];
const walk = (v: unknown, where: string) => { if (typeof v === 'string') all.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '.' + i)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { all.push([where, k]); walk(x, where); }); };
walk(topics, 'notes'); ([['mcq', TD8_MCQS], ['ar', TD8_ASSERTIONS], ['2m', TD8_VERY_SHORT], ['3m', TD8_SHORT], ['5m', TD8_LONG], ['case', TD8_COMPETENCY], ['ncert', TD8_NCERT_SOLVED], ['self', TD8_SELF_ASSESSMENT]] as [string, any[]][]).forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/—/.test(s)) bad.push(w + ' em dash: ' + s.slice(0, 60));
  if (/\bAI\b/.test(s)) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (!w.startsWith('notes') && /\[[^\]]+\|[^\]]+\]|\*\*|\^|⁠/.test(s)) bad.push(w + ' notes markup left in the bank: ' + s.slice(0, 60));
  // in the notes a letter touching a digit would be drawn as a subscript
  if (w.startsWith('notes') && !/^td_/.test(s)) { const t = s.replace(/[_^]\{[^}]*\}/g, ' '); const m = t.match(/[A-Za-z)]\d+/); if (m && !/^t\d+$/.test(s)) bad.push(w + ' would show a subscript at "' + m[0] + '": ' + s.slice(0, 70)); }
}

// re-compute the written equations
const SUPS: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
const norm = (s: string) => s.replace(/⁠/g, '').replace(/=(SUM|AVERAGE)\([A-Z]\d+:[A-Z]\d+\)/g, 'F').replace(/\*\*/g, '').replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g, '(($1)/($2))').replace(/₹/g, '').replace(/(\d),(?=\d{3}\b)/g, '$1')
  .replace(/\^\{?(\d+)\}?/g, '^$1').replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m) => '^' + [...m].map((c) => SUPS[c]).join('')).replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/%\s*of\s+(?=[\d(])/g, '/100*').replace(/\^/g, '**');
const value = (e: string): number | null => { try { if (/\d\s+\d/.test(e)) return null; const v = Function('"use strict";return (' + e.replace(/%/g, '') + ')')(); return typeof v === 'number' && Number.isFinite(v) ? v : null; } catch { return null; } };
let checked = 0;
for (const [w, s] of all) {
  const parts = norm(s).split(/(=|≈)/);
  for (let i = 1; i < parts.length; i += 2) {
    const approx = parts[i] === '≈';
    const lm = parts[i - 1].match(/[\d(][\d.+\-*/() %]*\s*$/);
    const rm = parts[i + 1].match(/^\s*-?[\d(][\d.+\-*/() %]*/);
    if (!lm || !rm) continue;
    const before = parts[i - 1].slice(0, lm.index).trimEnd();
    if (/[+\-*/]$/.test(before) || /\*\*$/.test(before)) continue; // the expression starts with a letter or a symbol
    let L = lm[0].trim(), R = rm[0].trim().replace(/[+\-*/(. ]+$/, '');
    if (!/[\d)%]\s*(\*\*|[+\-*/])\s*[\d(]/.test(L) && !/[\d)%]\s*(\*\*|[+\-*/])\s*[\d(]/.test(R)) continue;
    const opens = (x: string) => (x.match(/\(/g) || []).length - (x.match(/\)/g) || []).length;
    while (opens(L) > 0) L = L.replace('(', ''); while (opens(L) < 0) L = L.replace(/\)(?!.*\))/, '');
    while (opens(R) > 0) R = R.replace(/\((?!.*\()/, ''); while (opens(R) < 0) R = R.replace(/\)(?!.*\))/, '');
    const a = value(L), b = value(R);
    if (a === null || b === null) continue;
    checked++;
    const tol = (x: number, y: number) => Math.abs(x - y) <= (approx ? Math.max(0.006, Math.abs(y) * 0.006) : Math.max(1e-6, Math.abs(y) * 1e-6));
    const pc = /%/.test(L + R);
    const decimals = (R.match(/\.(\d+)%?$/) || [])[1]?.length ?? 0;
    const rounded = decimals >= 2 && Math.abs(a - b) <= 0.0051;
    if (!(tol(a, b) || rounded || (pc && (tol(a * 100, b) || tol(a, b * 100))))) bad.push(`${w} equation: "${L}" gives ${a}, written ${R}   [${s.slice(0, 90)}]`);
  }
}

// ── "the mean (median, mode, range) of <list> is": the marked option must be the computed value ──
const nums = (s: string) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const LIST = '-?\\d+(?:\\.\\d+)?(?:, -?\\d+(?:\\.\\d+)?)*(?: and -?\\d+(?:\\.\\d+)?)?';
const mode = (v: number[]) => [...v].sort((x, y) => v.filter((z) => z === y).length - v.filter((z) => z === x).length)[0];
const stats: Record<string, (v: number[]) => number> = { mean: D.mean, median: D.median, mode, range: (v) => Math.max(...v) - Math.min(...v) };
let listed = 0;
for (const [name, list] of [['mcq', TD8_MCQS], ['self', TD8_SELF_ASSESSMENT]] as const) for (const q of list) {
  let m = q.question.match(new RegExp(`^The (mean|median|mode|range) of (${LIST}) is$`));
  let want: number | null = m ? stats[m[1]](nums(m[2])) : null;
  if (!m) {
    const f = q.question.match(new RegExp(`values (${LIST}) have frequencies (${LIST})\\. The (mean|median) is`));
    if (f) { const vals = nums(f[1]), freq = nums(f[2]); want = stats[f[3]](D.spread(vals.map((x, i) => [x, freq[i]] as [number, number]))); }
  }
  if (want === null) continue;
  listed++;
  const got = nums(q.options[q.correctAnswer])[0];
  if (Math.abs(got - want) > 0.006) bad.push(`${name} ${q.id}: marked ${got}, computed ${want}  [${q.question}]`);
}

// ── facts from the tables and plots ──
const near = (what: string, got: number, want: number, tol = 0.006) => { if (!(Math.abs(got - want) <= tol)) bad.push(`${what}: computed ${got}, the text says ${want}`); };
near('notes data mean', D.mean(D.NOTES_11), 11); near('shift sum', D.sum(D.SHIFT), 79); near('experiment mean', D.mean(D.EXPERIMENT), 9);
[7, 6, 5, 10].forEach((m, i) => near('collection ' + 'ABCD'[i], D.mean(D.COLLECTIONS_1[i]), m));
[15, 10.5, 12, 7.5].forEach((m, i) => near('collection ' + 'EFGH'[i], D.mean(D.COLLECTIONS_2[i]), m));
const table = (name: string, t: [number, number][], total: number, count: number, med: number) => { const v = D.spread(t); near(name + ' total', D.sum(v), total); near(name + ' count', v.length, count); near(name + ' median', D.median(v), med); };
table('family', D.FAMILY, 188, 36, 5); table('rides', D.RIDES, 193, 42, 4); table('darts', D.DARTS, 473, 62, 8); table('crosses', D.CROSSES, 443, 25, 18);
near('song A', D.mean(D.SONGS_A), 5.57); near('song B', D.mean(D.SONGS_B), 2.41); near('song C', D.mean(D.SONGS_C), 3.91);
[687, 739, 718, 751, 690, 729].forEach((t, k) => near(D.SUBJECTS[k] + ' total', D.sum(D.subjectMarks(k)), t));
[31.23, 33.59, 32.64, 34.14, 31.36, 33.14].forEach((t, k) => near(D.SUBJECTS[k] + ' average', D.mean(D.subjectMarks(k)), t));
const totals = D.MARKS.map(([name, m]) => [name, D.sum(m)] as const);
near('number of students', D.MARKS.length, 22);
near('Ratna', totals[0][1], 200); near('Nagesh', totals[1][1], 250);
const top = [...totals].sort((a, b) => b[1] - a[1]);
if (top[0].join() !== 'Aishwarya,273') bad.push('highest total is ' + top[0].join());
if (top[top.length - 1].join() !== 'Shravan,102') bad.push('lowest total is ' + top[top.length - 1].join());
D.STRIPS.forEach((_, i) => { near('strip ' + (i + 1) + ' boxes', D.sum(D.STRIPS[i].map((r) => r[1])), 48); near('strip ' + (i + 1) + ' sleep boxes', D.boxesOf(i, 'sleep'), 21); });
near('strip 1 study', D.boxesOf(0, 'study'), 4); near('strip 2 study', D.boxesOf(1, 'study'), 14);
const r = (v: number[]) => v.map((x) => Math.round(x));
near('rainy days Port Blair', D.sum(D.PORT_BLAIR), 126, 0.5); near('rainy days Mangaluru', D.sum(D.MANGALURU), 112, 0.5); near('rainy days Rameswaram', D.sum(D.RAMESWARAM), 42, 0.5); near('rainy days New Delhi', D.sum(D.NEW_DELHI), 38);
if (r(D.MANGALURU).join() !== '0,0,0,2,6,24,28,25,14,9,4,1' || r(D.PORT_BLAIR).join() !== '2,1,1,3,16,19,17,19,17,14,11,5' || r(D.RAMESWARAM).join() !== '3,1,2,3,3,0,1,1,2,8,10,8') bad.push('rounded rainy days differ from the text');
const rise = (n: string) => { const v = D.SALT.find((s) => s[0] === n)![1]; return v[v.length - 1] - v[0]; };
([['Andaman and Nicobar', 4.99], ['Assam', 6.35], ['Gujarat', 2.7], ['Mizoram', 9.8], ['Uttar Pradesh', 8.66], ['West Bengal', 14.52]] as const).forEach(([n, v]) => near('salt rise ' + n, rise(n), v));
near('births points', D.BIRTHS.length, 36);
for (const g of [D.GRID_1, D.GRID_2]) {
  const lines = [...g, ...[0, 1, 2].map((c) => g.map((row) => row[c])), [g[0][0], g[1][1], g[2][2]], [g[0][2], g[1][1], g[2][0]]];
  if (lines.some((l) => D.sum(l) !== 30) || new Set(g.flat()).size !== 9) bad.push('a mean grid is wrong');
}
const shares = D.VISITING.map((v, i) => D.PURCHASING[i] / v);
if (D.DAYS[shares.indexOf(Math.max(...shares))] !== 'Thu') bad.push('largest share of buyers is not Thursday');
// solved example numbers 1 to 57, each once
const numbers = topics.flatMap((t) => (t.blocks as any[]).filter((b) => b.t === 'ex' && /^Solved example/.test(b.title)).map((b) => Number(b.title.split(' ')[2]))).sort((a, b) => a - b);
if (numbers.join() !== Array.from({ length: 57 }, (_, i) => i + 1).join()) bad.push('solved example numbers: ' + numbers.join());

console.log('notes topics', topics.length, '| solved examples', topics.reduce((a, t) => a + t.blocks.filter((b: any) => b.t === 'ex').length, 0), '| diagrams used', used.size, 'of', Object.keys(DIAGRAMS).filter((k) => /^td_/.test(k)).length);
console.log('MCQ', TD8_MCQS.length, '(assertion-reason inside', arCount(TD8_MCQS) + ') | assertion set', TD8_ASSERTIONS.length);
console.log('2-mark', TD8_VERY_SHORT.length, '| 3-mark', TD8_SHORT.length, '| 5-mark', TD8_LONG.length, '| case', TD8_COMPETENCY.length, '| total', TD8_MCQS.length + TD8_VERY_SHORT.length + TD8_SHORT.length + TD8_LONG.length + TD8_COMPETENCY.length);
console.log('solved NCERT', TD8_NCERT_SOLVED.length, '| self assessment', TD8_SELF_ASSESSMENT.length, '(assertion-reason', arCount(TD8_SELF_ASSESSMENT) + ')');
console.log('equations re-computed:', checked, '| mean/median questions re-computed:', listed);
console.log(bad.length ? bad.join('\n') : 'all ok');
