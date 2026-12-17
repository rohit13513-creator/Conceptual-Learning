// Checks the Class IX "Journey Inside the Atom" notes and question bank: counts, marks, diagrams, wording, every written sum,
// the neutron and configuration answers in the multiple-choice questions, and the solved example numbers.
// Run: npx tsx scripts/check-atom-bank.mts
import { ATOM_DIAGRAMS } from '../src/data/atomDiagrams.ts';
import { ATOM_A } from '../src/data/atomNotesA.ts';
import { ATOM_B } from '../src/data/atomNotesB.ts';
import { ATOM_C } from '../src/data/atomNotesC.ts';
import { ATOM_D } from '../src/data/atomNotesD.ts';
import { ATOM9_MCQS } from '../src/data/atom9_mcq.ts';
import { ATOM9_ASSERTIONS } from '../src/data/atom9_ar.ts';
import { ATOM9_VERY_SHORT, ATOM9_SHORT } from '../src/data/atom9_short.ts';
import { ATOM9_LONG } from '../src/data/atom9_long.ts';
import { ATOM9_COMPETENCY } from '../src/data/atom9_case.ts';
import { ATOM9_NCERT_SOLVED } from '../src/data/atom9_ncert.ts';
import { ATOM9_SELF_ASSESSMENT } from '../src/data/atom9_self.ts';

const bad: string[] = [];
const topics = [...ATOM_A, ...ATOM_B, ...ATOM_C, ...ATOM_D];
const used = new Set<string>();
for (const t of topics) for (const b of t.blocks as any[]) {
  const ids: string[] = b.t === 'dia' ? [b.id] : b.t === 'mindmap' ? ['at_mindmap'] : [];
  ids.forEach((i) => { used.add(i); if (!ATOM_DIAGRAMS[i]) bad.push(t.id + ': missing diagram ' + i); });
}
if (new Set(topics.map((t) => t.id)).size !== topics.length) bad.push('duplicate topic ids');
const dia = (list: any[], name: string) => list.forEach((x) => { if (x.diagram) { used.add(x.diagram); if (!ATOM_DIAGRAMS[x.diagram]) bad.push(`${name} ${x.id}: missing diagram ${x.diagram}`); } });
const mcqCheck = (list: any[], name: string) => {
  list.forEach((q) => { if (q.options.length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3) bad.push(name + ' ' + q.id); if (new Set(q.options).size !== 4) bad.push(name + ' ' + q.id + ': repeated option'); });
  if (new Set(list.map((q) => q.id)).size !== list.length) bad.push('duplicate ids in ' + name);
  const seen = new Set<string>(); list.forEach((q) => { if (seen.has(q.question)) bad.push(name + ' repeated question: ' + q.question.slice(0, 60)); seen.add(q.question); });
  dia(list, name);
};
mcqCheck(ATOM9_MCQS, 'mcq'); mcqCheck(ATOM9_SELF_ASSESSMENT, 'self');
const bank = new Set(ATOM9_MCQS.map((q) => q.question));
ATOM9_SELF_ASSESSMENT.forEach((q) => { if (bank.has(q.question)) bad.push('self question also in the bank: ' + q.question.slice(0, 60)); });
dia(ATOM9_VERY_SHORT, 'vs'); dia(ATOM9_SHORT, 's'); dia(ATOM9_LONG, 'long'); dia(ATOM9_COMPETENCY, 'comp'); dia(ATOM9_NCERT_SOLVED, 'ncert');
const arCount = (l: any[]) => l.filter((q) => /^Assertion/.test(q.question)).length;
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
ATOM9_LONG.forEach((q) => { const tot = sum(q.markingScheme); if (Math.abs(tot - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + tot); });
ATOM9_SHORT.forEach((q) => { const tot = sum(q.keyPoints); if (Math.abs(tot - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
ATOM9_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
ATOM9_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112') bad.push('competency ' + c.id + ' marks ' + m); });

// every string, with a label
const all: [string, string][] = [];
const walk = (v: unknown, where: string) => { if (typeof v === 'string') all.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '.' + i)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { all.push([where, k]); walk(x, where); }); };
walk(topics, 'notes'); ([['mcq', ATOM9_MCQS], ['ar', ATOM9_ASSERTIONS], ['2m', ATOM9_VERY_SHORT], ['3m', ATOM9_SHORT], ['5m', ATOM9_LONG], ['case', ATOM9_COMPETENCY], ['ncert', ATOM9_NCERT_SOLVED], ['self', ATOM9_SELF_ASSESSMENT]] as [string, any[]][]).forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/—/.test(s)) bad.push(w + ' em dash: ' + s.slice(0, 60));
  if (/\bAI\b/.test(s)) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (/\//.test(s) && !/^\/download\//.test(s)) bad.push(w + ' slash: ' + s.slice(0, 70));
  if (!w.startsWith('notes') && /\*\*|\^|\{|\}/.test(s)) bad.push(w + ' markup left in the bank: ' + s.slice(0, 70));
  const open = (s.match(/⟮/g) || []).length, closed = (s.match(/⟯/g) || []).length;
  if (open !== closed || open !== (s.match(/⟮[^¦⟯]*¦[^⟯]*⟯(?=[A-Z])/g) || []).length) bad.push(w + ' broken isotope mark: ' + s.slice(0, 70));
}

// re-compute the written sums
const SUPS: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
const norm = (s: string) => s.replace(/⟮[^⟯]*⟯/g, ' ').replace(/\*\*/g, '').replace(/⟦([^¦⟦⟧]+)¦([^¦⟦⟧]+)⟧/g, '(($1)/($2))').replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g, '(($1)/($2))')
  .replace(/(\d),(?=\d\d,\d{3}\b)/g, '$1').replace(/(\d),(?=\d{3}\b)/g, '$1')
  .replace(/\^\{([^{}]*)\}/g, '^($1)').replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (m) => '^(' + [...m].map((c) => SUPS[c]).join('') + ')').replace(/\^(-?\d+)/g, '^($1)')
  .replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/%\s*of\s+(?=[\d(])/g, '/100*').replace(/\^/g, '**');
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
    if (/[a-z]/.test(parts[i + 1].charAt(rm[0].length))) continue;
    if (/[+\-*/√]$/.test(before)) continue;
    let L = lm[0].trim(), R = rm[0].trim().replace(/[+\-*/(. ]+$/, '');
    if (!/[\d)%]\s*(\*\*|[+\-*/])\s*[\d(]/.test(L) && !/[\d)%]\s*(\*\*|[+\-*/])\s*[\d(]/.test(R)) continue;
    const opens = (x: string) => (x.match(/\(/g) || []).length - (x.match(/\)/g) || []).length;
    while (opens(L) > 0) L = L.replace('(', ''); while (opens(L) < 0) L = L.replace(/\)(?!.*\))/, '');
    while (opens(R) > 0) R = R.replace(/\((?!.*\()/, ''); while (opens(R) < 0) R = R.replace(/\)(?!.*\))/, '');
    const a = value(L), b = value(R);
    if (a === null || b === null) continue;
    checked++;
    const tol = (x: number, y: number) => Math.abs(x - y) <= (approx ? Math.max(0.006, Math.abs(y) * 0.006) : Math.abs(y) * 1e-6);
    const decimals = (R.match(/\.(\d+)%?$/) || [])[1]?.length ?? 0;
    const rounded = decimals >= 2 && Math.abs(a - b) <= 0.0051;
    if (!(tol(a, b) || rounded || (/%/.test(L + R) && (tol(a * 100, b) || tol(a, b * 100))))) bad.push(`${w} sum: "${L}" gives ${a}, written ${R}   [${s.slice(0, 90)}]`);
  }
}

// ── questions that can be re-worked from their own words ──
const pick = (q: any) => q.options[q.correctAnswer] as string;
const config = (z: number) => { const out: number[] = []; let left = z; for (const cap of [2, 8, 8, 2]) { if (!left) break; out.push(Math.min(cap, left)); left -= Math.min(cap, left); } return out.join(', '); };
let reworked = 0;
for (const [name, list] of [['mcq', ATOM9_MCQS], ['self', ATOM9_SELF_ASSESSMENT]] as const) for (const q of list as any[]) {
  let m = q.question.match(/number of neutrons in ⟮(\d+)¦(\d+)⟯/i);
  if (m) { reworked++; if (Number(pick(q)) !== Number(m[1]) - Number(m[2])) bad.push(`${name} ${q.id}: neutrons ${pick(q)}`); }
  m = q.question.match(/configuration of .*?(?:atomic number|Z =) ?(\d+)/);
  if (m) { reworked++; if (pick(q) !== config(Number(m[1]))) bad.push(`${name} ${q.id}: configuration ${pick(q)}, computed ${config(Number(m[1]))}`); }
}

// solved example numbers 1 to 84, each once
const numbers = topics.flatMap((t) => (t.blocks as any[]).filter((b) => b.t === 'ex' && /^Solved example/.test(b.title)).map((b) => Number(b.title.split(' ')[2]))).sort((a, b) => a - b);
if (numbers.join() !== Array.from({ length: 84 }, (_, i) => i + 1).join()) bad.push('solved example numbers: ' + numbers.join());
// textbook questions: 18 "Pause and Ponder" and 15 "Revise, Reflect, Refine"
const ncert = (re: RegExp) => ATOM9_NCERT_SOLVED.filter((q) => re.test(q.questionNumber)).length;
// counts
const want: [string, number, number][] = [['MCQ', ATOM9_MCQS.length, 100], ['assertion-reason inside MCQ', arCount(ATOM9_MCQS), 25], ['assertion set', ATOM9_ASSERTIONS.length, 20], ['2-mark', ATOM9_VERY_SHORT.length, 50], ['3-mark', ATOM9_SHORT.length, 30], ['5-mark', ATOM9_LONG.length, 20], ['case', ATOM9_COMPETENCY.length, 20], ['self', ATOM9_SELF_ASSESSMENT.length, 100], ['self assertion-reason', arCount(ATOM9_SELF_ASSESSMENT), 10], ['Pause and Ponder', ncert(/^Pause and Ponder/), 18], ['Revise, Reflect, Refine', ncert(/^Revise, Reflect/), 15]];
want.forEach(([n, got, w]) => { if (got !== w) bad.push(n + ': ' + got + ', wanted ' + w); });
// where the right option sits, so a student cannot guess by position
for (const [name, list] of [['mcq', ATOM9_MCQS], ['self', ATOM9_SELF_ASSESSMENT]] as const) { const c = [0, 0, 0, 0]; (list as any[]).filter((q) => !/^Assertion/.test(q.question)).forEach((q) => c[q.correctAnswer]++); console.log(name, 'right option positions A B C D:', c.join(' ')); }

console.log('notes topics', topics.length, '| solved examples', numbers.length, '| diagrams used', used.size, 'of', Object.keys(ATOM_DIAGRAMS).length);
console.log('unused diagrams:', Object.keys(ATOM_DIAGRAMS).filter((k) => !used.has(k)).join(' ') || 'none');
console.log('MCQ', ATOM9_MCQS.length, '(assertion-reason inside', arCount(ATOM9_MCQS) + ') | assertion set', ATOM9_ASSERTIONS.length);
console.log('2-mark', ATOM9_VERY_SHORT.length, '| 3-mark', ATOM9_SHORT.length, '| 5-mark', ATOM9_LONG.length, '| case', ATOM9_COMPETENCY.length, '| total', ATOM9_MCQS.length + ATOM9_VERY_SHORT.length + ATOM9_SHORT.length + ATOM9_LONG.length + ATOM9_COMPETENCY.length);
console.log('solved textbook', ATOM9_NCERT_SOLVED.length, '| self assessment', ATOM9_SELF_ASSESSMENT.length, '(assertion-reason', arCount(ATOM9_SELF_ASSESSMENT) + ')');
console.log('sums re-computed:', checked, '| questions re-worked:', reworked);
console.log(bad.length ? bad.join('\n') : 'all ok');
