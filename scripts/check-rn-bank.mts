// Checks the Class X "Real Numbers" notes and question bank: counts, marks, diagrams, wording, every written equation, every written
// HCF and LCM, every HCF or LCM asked in a multiple-choice question, every prime factorisation and the solved example numbers.
// Run: npx tsx scripts/check-rn-bank.mts
import { DIAGRAMS } from '../src/data/carbonDiagrams.ts';
import { RN_A } from '../src/data/rnNotesA.ts';
import { RN_B } from '../src/data/rnNotesB.ts';
import { RN_C } from '../src/data/rnNotesC.ts';
import { RN_D } from '../src/data/rnNotesD.ts';
import { RN10_MCQS } from '../src/data/rn10_mcq.ts';
import { RN10_ASSERTIONS } from '../src/data/rn10_ar.ts';
import { RN10_VERY_SHORT, RN10_SHORT } from '../src/data/rn10_short.ts';
import { RN10_LONG } from '../src/data/rn10_long.ts';
import { RN10_COMPETENCY } from '../src/data/rn10_case.ts';
import { RN10_NCERT_SOLVED } from '../src/data/rn10_ncert.ts';
import { RN10_SELF_ASSESSMENT } from '../src/data/rn10_self.ts';

const bad: string[] = [];
const topics = [...RN_A, ...RN_B, ...RN_C, ...RN_D];
const used = new Set<string>();
for (const t of topics) for (const b of t.blocks as any[]) {
  const ids: string[] = b.t === 'dia' ? [b.id] : b.t === 'mindmap' ? ['rn_mindmap'] : [];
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
mcqCheck(RN10_MCQS, 'mcq'); mcqCheck(RN10_SELF_ASSESSMENT, 'self');
dia(RN10_VERY_SHORT, 'vs'); dia(RN10_SHORT, 's'); dia(RN10_LONG, 'long'); dia(RN10_COMPETENCY, 'comp'); dia(RN10_NCERT_SOLVED, 'ncert');
const arCount = (l: any[]) => l.filter((q) => /^Assertion/.test(q.question)).length;
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
RN10_LONG.forEach((q) => { const tot = sum(q.markingScheme); if (Math.abs(tot - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + tot); });
RN10_SHORT.forEach((q) => { const tot = sum(q.keyPoints); if (Math.abs(tot - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
RN10_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
RN10_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112') bad.push('competency ' + c.id + ' marks ' + m); });

// every string, with a label
const all: [string, string][] = [];
const walk = (v: unknown, where: string) => { if (typeof v === 'string') all.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '.' + i)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { all.push([where, k]); walk(x, where); }); };
walk(topics, 'notes'); ([['mcq', RN10_MCQS], ['ar', RN10_ASSERTIONS], ['2m', RN10_VERY_SHORT], ['3m', RN10_SHORT], ['5m', RN10_LONG], ['case', RN10_COMPETENCY], ['ncert', RN10_NCERT_SOLVED], ['self', RN10_SELF_ASSESSMENT]] as [string, any[]][]).forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/—/.test(s)) bad.push(w + ' em dash: ' + s.slice(0, 60));
  if (/\bAI\b/.test(s)) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (!w.startsWith('notes') && /\[[^\]]+\|[^\]]+\]|\*\*|\^|⁠/.test(s)) bad.push(w + ' notes markup left in the bank: ' + s.slice(0, 60));
  // in the notes a letter touching a digit would be drawn as a subscript
  if (w.startsWith('notes') && !/^rn_/.test(s)) { const t = s.replace(/[_^]\{[^}]*\}/g, ' '); const m = t.match(/[A-Za-z)]\d+/); if (m && !/^r\d+$/.test(s)) bad.push(w + ' would show a subscript at "' + m[0] + '": ' + s.slice(0, 70)); }
}

// re-compute the written equations
const SUPS: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
const norm = (s: string) => s.replace(/(HCF|LCM)\s?\([^()]*\)/g, 'F').replace(/(\d),(?=(?:\d\d,)*\d{3}\b)/g, '$1').replace(/⁠/g, '').replace(/=(SUM|AVERAGE)\([A-Z]\d+:[A-Z]\d+\)/g, 'F').replace(/\*\*/g, '').replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g, '(($1)/($2))').replace(/₹/g, '').replace(/(\d),(?=\d{3}\b)/g, '$1')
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
    if (/[a-z]/.test(parts[i + 1].charAt(rm[0].length)) || parts[i + 1].charAt(rm[0].length) === '√') continue;
    if (/[+\-*/√]$/.test(before) || /\*\*$/.test(before)) continue; // the expression starts with a letter or a symbol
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


// ── every "HCF (…) = n" and "LCM (…) = n" ──
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const HCF = (v: number[]) => v.reduce(gcd), LCM = (v: number[]) => v.reduce((a, b) => (a / gcd(a, b)) * b);
const nums = (s: string) => (s.match(/\d+/g) || []).map(Number);
let facts = 0;
for (const [w, s] of all) {
  for (const m of s.replace(/\*\*/g, '').matchAll(/(?<![A-Za-z])(HCF|LCM)\s?\((\d+(?:, ?\d+)+)\)\s*(?:=|is)\s*(\d+)(?![\d.]*\s*[×^²³⁴⁵⁶])/g)) {
    facts++;
    const want = (m[1] === 'HCF' ? HCF : LCM)(nums(m[2]));
    if (want !== Number(m[3])) bad.push(`${w}: ${m[1]}(${m[2]}) is ${want}, written ${m[3]}`);
  }
}
// ── "The HCF of 12 and 18 is" style questions ──
let asked = 0;
for (const [name, list] of [['mcq', RN10_MCQS], ['self', RN10_SELF_ASSESSMENT]] as const) for (const q of list) {
  const m = q.question.match(/^The (HCF|LCM) of (\d+(?:(?:, | and )\d+)+) is$/);
  if (!m) continue;
  asked++;
  const want = (m[1] === 'HCF' ? HCF : LCM)(nums(m[2]));
  const got = nums(q.options[q.correctAnswer])[0];
  if (got !== want) bad.push(`${name} ${q.id}: marked ${got}, computed ${want}  [${q.question}]`);
}
// ── every "N = a product of powers" must be a factorisation into the right number, with primes only ──
const isPrime = (n: number) => n > 1 && Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2).every((d) => n % d);
let primeSets = 0;
for (const [name, list] of [['mcq', RN10_MCQS], ['self', RN10_SELF_ASSESSMENT]] as const) for (const q of list) {
  const m = q.question.match(/^The prime factorisation of (\d+) is$/);
  if (!m) continue;
  primeSets++;
  const parts = q.options[q.correctAnswer].split('×').map((x) => x.trim());
  let value = 1;
  for (const p of parts) {
    const t = p.match(/^(\d+)([²³⁴⁵⁶])?$/);
    if (!t || !isPrime(Number(t[1]))) { bad.push(`${name} ${q.id}: "${p}" is not a prime power`); continue; }
    value *= Number(t[1]) ** (t[2] ? '²³⁴⁵⁶'.indexOf(t[2]) + 2 : 1);
  }
  if (value !== Number(m[1])) bad.push(`${name} ${q.id}: product is ${value}, not ${m[1]}`);
}
// solved example numbers 1 to 112, each once
const numbers = topics.flatMap((t) => (t.blocks as any[]).filter((b) => b.t === 'ex' && /^Solved example/.test(b.title)).map((b) => Number(b.title.split(' ')[2]))).sort((a, b) => a - b);
if (numbers.join() !== Array.from({ length: 112 }, (_, i) => i + 1).join()) bad.push('solved example numbers: ' + numbers.join());
// counts asked for
const want: [string, number, number][] = [['MCQ', RN10_MCQS.length, 100], ['assertion-reason inside MCQ', arCount(RN10_MCQS), 25], ['assertion set', RN10_ASSERTIONS.length, 20], ['2-mark', RN10_VERY_SHORT.length, 40], ['3-mark', RN10_SHORT.length, 20], ['5-mark', RN10_LONG.length, 20], ['case', RN10_COMPETENCY.length, 20], ['self', RN10_SELF_ASSESSMENT.length, 60]];
want.forEach(([n, got, w]) => { if (got !== w) bad.push(n + ': ' + got + ', wanted ' + w); });

console.log('notes topics', topics.length, '| solved examples', numbers.length, '| diagrams used', used.size, 'of', Object.keys(DIAGRAMS).filter((k) => /^rn_/.test(k)).length);
console.log('MCQ', RN10_MCQS.length, '(assertion-reason inside', arCount(RN10_MCQS) + ') | assertion set', RN10_ASSERTIONS.length);
console.log('2-mark', RN10_VERY_SHORT.length, '| 3-mark', RN10_SHORT.length, '| 5-mark', RN10_LONG.length, '| case', RN10_COMPETENCY.length, '| total', RN10_MCQS.length + RN10_VERY_SHORT.length + RN10_SHORT.length + RN10_LONG.length + RN10_COMPETENCY.length);
console.log('solved NCERT', RN10_NCERT_SOLVED.length, '| self assessment', RN10_SELF_ASSESSMENT.length, '(assertion-reason', arCount(RN10_SELF_ASSESSMENT) + ')');
console.log('equations re-computed:', checked, '| HCF/LCM statements:', facts, '| HCF/LCM questions:', asked, '| factorisation questions:', primeSets);
console.log(bad.length ? bad.join('\n') : 'all ok');
