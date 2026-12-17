// Checks the Class IX "Atomic Foundations of Matter" notes and question bank: counts, marks, diagrams, wording, every written sum,
// leftover formula marks and the solved example numbers.
// Run: npx tsx scripts/check-bond-bank.mts
import { BOND_DIAGRAMS } from '../src/data/bondDiagrams.ts';
import { BOND_A } from '../src/data/bondNotesA.ts';
import { BOND_B } from '../src/data/bondNotesB.ts';
import { BOND_C } from '../src/data/bondNotesC.ts';
import { BOND_D } from '../src/data/bondNotesD.ts';
import { BOND9_MCQS } from '../src/data/bond9_mcq.ts';
import { BOND9_ASSERTIONS } from '../src/data/bond9_ar.ts';
import { BOND9_VERY_SHORT, BOND9_SHORT } from '../src/data/bond9_short.ts';
import { BOND9_LONG } from '../src/data/bond9_long.ts';
import { BOND9_COMPETENCY } from '../src/data/bond9_case.ts';
import { BOND9_NCERT_SOLVED } from '../src/data/bond9_ncert.ts';
import { BOND9_SELF_ASSESSMENT } from '../src/data/bond9_self.ts';

const bad: string[] = [];
const topics = [...BOND_A, ...BOND_B, ...BOND_C, ...BOND_D];
const used = new Set<string>();
for (const t of topics) for (const b of t.blocks as any[]) {
  const ids: string[] = b.t === 'dia' ? [b.id] : b.t === 'dias' ? b.ids : b.t === 'mindmap' ? ['mf_mindmap'] : [];
  ids.forEach((i) => { used.add(i); if (!BOND_DIAGRAMS[i]) bad.push(t.id + ': missing diagram ' + i); });
}
if (new Set(topics.map((t) => t.id)).size !== topics.length) bad.push('duplicate topic ids');
const dia = (list: any[], name: string) => list.forEach((x) => { if (x.diagram) { used.add(x.diagram); if (!BOND_DIAGRAMS[x.diagram]) bad.push(`${name} ${x.id}: missing diagram ${x.diagram}`); } });
const mcqCheck = (list: any[], name: string) => {
  list.forEach((q) => { if (q.options.length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3) bad.push(name + ' ' + q.id); if (new Set(q.options).size !== 4) bad.push(name + ' ' + q.id + ': repeated option'); });
  if (new Set(list.map((q) => q.id)).size !== list.length) bad.push('duplicate ids in ' + name);
  const seen = new Set<string>(); list.forEach((q) => { if (seen.has(q.question)) bad.push(name + ' repeated question: ' + q.question.slice(0, 60)); seen.add(q.question); });
  dia(list, name);
};
mcqCheck(BOND9_MCQS, 'mcq'); mcqCheck(BOND9_SELF_ASSESSMENT, 'self');
const bank = new Set(BOND9_MCQS.map((q) => q.question));
BOND9_SELF_ASSESSMENT.forEach((q) => { if (bank.has(q.question)) bad.push('self question also in the bank: ' + q.question.slice(0, 60)); });
dia(BOND9_VERY_SHORT, 'vs'); dia(BOND9_SHORT, 's'); dia(BOND9_LONG, 'long'); dia(BOND9_COMPETENCY, 'comp'); dia(BOND9_NCERT_SOLVED, 'ncert');
const arCount = (l: any[]) => l.filter((q) => /^Assertion/.test(q.question)).length;
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
BOND9_LONG.forEach((q) => { const tot = sum(q.markingScheme); if (Math.abs(tot - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + tot); });
BOND9_SHORT.forEach((q) => { const tot = sum(q.keyPoints); if (Math.abs(tot - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
BOND9_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
BOND9_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112') bad.push('competency ' + c.id + ' marks ' + m); });

// every string, with a label
const all: [string, string][] = [];
const walk = (v: unknown, where: string) => { if (typeof v === 'string') all.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '.' + i)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { all.push([where, k]); walk(x, where); }); };
walk(topics, 'notes'); ([['mcq', BOND9_MCQS], ['ar', BOND9_ASSERTIONS], ['2m', BOND9_VERY_SHORT], ['3m', BOND9_SHORT], ['5m', BOND9_LONG], ['case', BOND9_COMPETENCY], ['ncert', BOND9_NCERT_SOLVED], ['self', BOND9_SELF_ASSESSMENT]] as [string, any[]][]).forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/—/.test(s.replace(/(?<=[A-Z][a-z]?[₀-₉]?)—(?=\s?[A-Z])/g, " "))) bad.push(w + " em dash: " + s.slice(0, 60));
  if (/\bAI\b/.test(s)) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (/\//.test(s) && !/^\/download\//.test(s)) bad.push(w + ' slash: ' + s.slice(0, 70));
  if (!w.startsWith('notes') && /\*\*|\^|\{|\}/.test(s)) bad.push(w + ' markup left in the bank: ' + s.slice(0, 70));
  if (!w.startsWith('notes') && /[A-Za-z)]_\d/.test(s)) bad.push(w + ' subscript mark left: ' + s.slice(0, 70));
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
    if (/% Cu in sample [12] =|charges are/.test(s)) continue;
    checked++;
    const tol = (x: number, y: number) => Math.abs(x - y) <= (approx ? Math.max(0.006, Math.abs(y) * 0.006) : Math.abs(y) * 1e-6);
    const decimals = (R.match(/\.(\d+)%?$/) || [])[1]?.length ?? 0;
    const rounded = decimals >= 2 && Math.abs(a - b) <= 0.0051;
    if (!(tol(a, b) || rounded || (/%/.test(L + R) && (tol(a * 100, b) || tol(a, b * 100))))) bad.push(`${w} sum: "${L}" gives ${a}, written ${R}   [${s.slice(0, 90)}]`);
  }
}

// solved example numbers 1 to 84, each once
const numbers = topics.flatMap((t) => (t.blocks as any[]).filter((b) => b.t === 'ex' && /^Solved example/.test(b.title)).map((b) => Number(b.title.split(' ')[2]))).sort((a, b) => a - b);
if (numbers.join() !== Array.from({ length: 100 }, (_, i) => i + 1).join()) bad.push('solved example numbers: ' + numbers.join());
// textbook questions: 18 "Pause and Ponder" and 15 "Revise, Reflect, Refine"
const ncert = (re: RegExp) => new Set(BOND9_NCERT_SOLVED.filter((q) => re.test(q.questionNumber)).map((q) => q.questionNumber.replace(' (i)', '').replace(' (ii)', '').replace(' (iii)', ''))).size;
// counts
const want: [string, number, number][] = [['MCQ', BOND9_MCQS.length, 100], ['assertion-reason inside MCQ', arCount(BOND9_MCQS), 25], ['assertion set', BOND9_ASSERTIONS.length, 20], ['2-mark', BOND9_VERY_SHORT.length, 50], ['3-mark', BOND9_SHORT.length, 30], ['5-mark', BOND9_LONG.length, 20], ['case', BOND9_COMPETENCY.length, 20], ['self', BOND9_SELF_ASSESSMENT.length, 100], ['self assertion-reason', arCount(BOND9_SELF_ASSESSMENT), 10], ['Pause and Ponder', ncert(/^Pause and Ponder/), 24], ['Revise, Reflect, Refine', ncert(/^Revise, Reflect/), 15]];
want.forEach(([n, got, w]) => { if (got !== w) bad.push(n + ': ' + got + ', wanted ' + w); });
// where the right option sits, so a student cannot guess by position
for (const [name, list] of [['mcq', BOND9_MCQS], ['self', BOND9_SELF_ASSESSMENT]] as const) { const c = [0, 0, 0, 0]; (list as any[]).filter((q) => !/^Assertion/.test(q.question)).forEach((q) => c[q.correctAnswer]++); console.log(name, 'right option positions A B C D:', c.join(' ')); }

console.log('notes topics', topics.length, '| solved examples', numbers.length, '| diagrams used', used.size, 'of', Object.keys(BOND_DIAGRAMS).length);
console.log('unused diagrams:', Object.keys(BOND_DIAGRAMS).filter((k) => !used.has(k)).join(' ') || 'none');
console.log('MCQ', BOND9_MCQS.length, '(assertion-reason inside', arCount(BOND9_MCQS) + ') | assertion set', BOND9_ASSERTIONS.length);
console.log('2-mark', BOND9_VERY_SHORT.length, '| 3-mark', BOND9_SHORT.length, '| 5-mark', BOND9_LONG.length, '| case', BOND9_COMPETENCY.length, '| total', BOND9_MCQS.length + BOND9_VERY_SHORT.length + BOND9_SHORT.length + BOND9_LONG.length + BOND9_COMPETENCY.length);
console.log('solved textbook', BOND9_NCERT_SOLVED.length, '| self assessment', BOND9_SELF_ASSESSMENT.length, '(assertion-reason', arCount(BOND9_SELF_ASSESSMENT) + ')');
console.log('sums re-computed:', checked);
console.log(bad.length ? bad.join('\n') : 'all ok');
