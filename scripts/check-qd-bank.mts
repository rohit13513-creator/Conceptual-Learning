// Checks the Class VIII "Quadrilaterals" notes and question bank: counts, marks, diagrams, wording and every written numeric equation
// (powers written ^{..}, fractions written [a|b] or ⟦a¦b⟧).
// Run: npx tsx scripts/check-sq-bank.mts
import { DIAGRAMS } from '../src/data/carbonDiagrams.ts';
import { QD_TOPICS } from '../src/data/qdNotesAll.ts';
import { QD8_MCQS } from '../src/data/qd8_mcq.ts';
import { QD8_ASSERTIONS } from '../src/data/qd8_ar.ts';
import { QD8_VERY_SHORT, QD8_SHORT } from '../src/data/qd8_short.ts';
import { QD8_LONG } from '../src/data/qd8_long.ts';
import { QD8_COMPETENCY } from '../src/data/qd8_case.ts';
import { QD8_NCERT_SOLVED } from '../src/data/qd8_ncert.ts';
import { QD8_SELF_ASSESSMENT } from '../src/data/qd8_self.ts';

const bad: string[] = [];
const topics = QD_TOPICS;
const used = new Set<string>();
const need = (id: string, where: string) => { used.add(id); if (!DIAGRAMS[id]) bad.push(where + ': missing diagram ' + id); };
for (const t of topics) for (const b of t.blocks as any[]) {
  if (b.t === 'dia') need(b.id, t.id);
  if (b.t === 'dias') b.ids.forEach((i: string) => need(i, t.id));
  if (b.t === 'mindmap') need('qd_mindmap', t.id);
}
if (new Set(topics.map((t) => t.id)).size !== topics.length) bad.push('duplicate topic ids');
const banks: [string, any[]][] = [['mcq', QD8_MCQS], ['ar', QD8_ASSERTIONS], ['2m', QD8_VERY_SHORT], ['3m', QD8_SHORT], ['5m', QD8_LONG], ['case', QD8_COMPETENCY], ['ncert', QD8_NCERT_SOLVED], ['self', QD8_SELF_ASSESSMENT]];
for (const [name, list] of banks) {
  list.forEach((x) => { if (x.diagram) need(x.diagram, `${name} ${x.id}`); });
  if (new Set(list.map((x) => x.id)).size !== list.length) bad.push('duplicate ids in ' + name);
}
const seen = new Map<string, string>();
for (const [name, list] of [['mcq', QD8_MCQS], ['self', QD8_SELF_ASSESSMENT]] as const) list.forEach((q) => {
  if (q.options.length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3) bad.push(name + ' ' + q.id);
  if (new Set(q.options).size !== 4) bad.push(name + ' ' + q.id + ': repeated option');
  const key = q.question;
  if (seen.has(key)) bad.push(`${name} ${q.id} repeats ${seen.get(key)}: ${key.slice(0, 60)}`);
  seen.set(key, `${name} ${q.id}`);
});
const arCount = (l: any[]) => l.filter((q) => /^Assertion/.test(q.question)).length;
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
QD8_LONG.forEach((q) => { const tot = sum(q.markingScheme); if (tot !== 5) bad.push('long ' + q.id + ' marks add to ' + tot); });
QD8_SHORT.forEach((q) => { const tot = sum(q.keyPoints); if (tot !== 3) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
QD8_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2 || sum(q.keyPoints) !== 2) bad.push('2-mark ' + q.id); });
QD8_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112') bad.push('case ' + c.id + ' marks ' + m); });
const want = (what: string, got: number, n: number) => { if (got !== n) bad.push(`${what}: ${got}, wanted ${n}`); };
want('mcq', QD8_MCQS.length, 100); want('assertion inside mcq', arCount(QD8_MCQS), 25); want('assertion set', QD8_ASSERTIONS.length, 20);
want('2-mark', QD8_VERY_SHORT.length, 40); want('3-mark', QD8_SHORT.length, 20); want('5-mark', QD8_LONG.length, 20);
want('case', QD8_COMPETENCY.length, 20); want('self', QD8_SELF_ASSESSMENT.length, 100);

// every string, with a label
const all: [string, string][] = [];
const walk = (v: unknown, where: string) => { if (typeof v === 'string') all.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '.' + i)); else if (v && typeof v === 'object' && (v as any).t === 'eq') all.push([where + ' eq', (v as any).lines.join(' ')]); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!['id', 'ids', 't', 'diagram'].includes(k)) { all.push([where, k]); walk(x, where); } }); };
topics.forEach((t) => walk(t, 'notes ' + t.id));
banks.forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/—/.test(s)) bad.push(w + ' em dash: ' + s.slice(0, 60));
  if (/\bAI\b/.test(s.replace(/(side|on|to) AI\b/g, ''))) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (!w.startsWith('notes') && /\[[^\]]+\|[^\]]+\]|\*\*|_\{/.test(s)) bad.push(w + ' notes markup in the bank: ' + s.slice(0, 60));
  if (!w.startsWith('notes') && /\//.test(s)) bad.push(w + ' slash: ' + s.slice(0, 60));
  if (/\^(?!\{[^{}]*(\^\{[^{}]*\})?[^{}]*\})/.test(s)) bad.push(w + ' power not written ^{..}: ' + s.slice(0, 70));
  if (!w.startsWith('notes') && /\^\{[^{}]*\^/.test(s) && !/Tremendous|tower/.test(s)) bad.push(w + ' power inside a power will not draw: ' + s.slice(0, 70));
  // in the notes a letter or bracket touching a digit would be drawn as a subscript
  if (w.startsWith('notes')) { const t = s.replace(/[_^]\{[^{}]*\}/g, ' '); const m = t.match(/[A-Za-z)]\d+/); if (m) bad.push(w + ' would show a subscript at "' + m[0] + '": ' + s.slice(0, 70)); }
}

// re-compute the written equations
const norm = (s: string) => {
  let t = s.replace(/\*\*/g, '').replace(/₹/g, '').replace(/(?<=\d),(?=\d{2,3}(?!\d))/g, '').replace(/−/g, '-');
  for (let i = 0; i < 3; i++) t = t.replace(/\^\{(-?\d+)\}/g, '^($1)');
  t = t.replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g, '(($1)/($2))').replace(/⟦([^⟦⟧¦]+)¦([^⟦⟧¦]+)⟧/g, '(($1)/($2))');
  return t.replace(/×/g, '*').replace(/÷/g, '/').replace(/\^\{[^{}]*\}/g, 'X').replace(/\^/g, '**');
};
const value = (e: string): number | null => { try { if (/\d\s+\d/.test(e)) return null; const v = Function('"use strict";return (' + e + ')')(); return typeof v === 'number' && Number.isFinite(v) ? v : null; } catch { return null; } };
let checked = 0;
for (const [w, s] of all) {
  const parts = norm(s.replace(/\(base \d+\)\s*(?==)/g, 'B').replace(/(?<==\s*)\d+\s*\(base \d+\)/g, 'B').replace(/\d+\s*\(base \d+\)/g, 'B')).split(/(=|≈)/);
  for (let i = 1; i < parts.length; i += 2) {
    const approx = parts[i] === '≈';
    const lm = parts[i - 1].match(/[\d(\-][\d.+\-*/() ]*\s*$/);
    const rm = parts[i + 1].match(/^\s*-?[\d(][\d.+\-*/() ]*/);
    if (!lm || !rm) continue;
    const before = parts[i - 1].slice(0, lm.index).trimEnd();
    if (/[+\-*/X]$/.test(before)) continue; // the expression starts with a letter or a symbol
    if (/:$/.test(before) || /\b(of|by)$/.test(before)) continue; // a ratio a : b = c : d, or words before the sign
    if (/^\s*:/.test(parts[i + 1].slice(rm![0].length))) continue; // a ratio follows
    const after = parts[i + 1].slice(rm[0].length);
    if (/^\s*[A-Za-z]/.test(after) && !/^\s+(cm|m|km|kg)\b/.test(after)) continue; // "= 5 lotuses"
    if (/^s*(crore|lakh|thousand|million|billion)/.test(after)) continue; // "10^{7} = 1 crore"
    if (/^[X]/.test(after) || /[*/+\-]\s*$/.test(rm[0]) && /^[A-Za-wyzX]/.test(after)) continue;
    let L = lm[0].trim(), R = rm[0].trim().replace(/[+\-*/(. ]+$/, '');
    if (!/[\d)]\s*(\*\*|[+\-*/])\s*[\d(\-]/.test(L) && !/[\d)]\s*(\*\*|[+\-*/])\s*[\d(\-]/.test(R)) continue;
    const opens = (x: string) => (x.match(/\(/g) || []).length - (x.match(/\)/g) || []).length;
    while (opens(L) > 0) L = L.replace('(', ''); while (opens(L) < 0) L = L.replace(/\)(?!.*\))/, '');
    while (opens(R) > 0) R = R.replace(/\((?!.*\()/, ''); while (opens(R) < 0) R = R.replace(/\)(?!.*\))/, '');
    const a = value(L), b = value(R);
    if (a === null || b === null) continue;
    checked++;
    const ok = Math.abs(a - b) <= Math.abs(b) * (approx ? 0.006 : 1e-9) + (approx ? 0.006 : 1e-12);
    if (!ok) bad.push(`${w} equation: "${L}" gives ${a}, written ${R}   [${s.slice(0, 100)}]`);
  }
}


// solved example numbers 1 to 66, each once
const numbers = topics.flatMap((t) => (t.blocks as any[]).filter((b) => b.t === 'ex' && /^Solved example/.test(b.title)).map((b) => Number(b.title.split(' ')[2]))).sort((a, b) => a - b);
if (numbers.join() !== Array.from({ length: 66 }, (_, i) => i + 1).join()) bad.push('solved example numbers: ' + numbers.join());

console.log('notes topics', topics.length, '| solved examples', numbers.length, '| diagrams used', used.size, 'of', Object.keys(DIAGRAMS).filter((k) => /^qd_/.test(k)).length);
console.log('MCQ', QD8_MCQS.length, '(assertion-reason inside', arCount(QD8_MCQS) + ') | assertion set', QD8_ASSERTIONS.length);
console.log('2-mark', QD8_VERY_SHORT.length, '| 3-mark', QD8_SHORT.length, '| 5-mark', QD8_LONG.length, '| case', QD8_COMPETENCY.length, '| total', QD8_MCQS.length + QD8_VERY_SHORT.length + QD8_SHORT.length + QD8_LONG.length + QD8_COMPETENCY.length);
console.log('solved textbook', QD8_NCERT_SOLVED.length, '| self assessment', QD8_SELF_ASSESSMENT.length, '(assertion-reason', arCount(QD8_SELF_ASSESSMENT) + ')');
console.log('equations re-computed:', checked);
console.log(bad.length ? bad.join('\n') : 'all ok');
