// Checks the Class VIII "Exploring Some Geometric Themes" notes and question bank: counts, marks, diagrams, wording, every written
// equation, and the cube, view and net puzzles of the textbook. Run: npx tsx scripts/check-geo-bank.mts
import { DIAGRAMS } from '../src/data/carbonDiagrams.ts';
import { GT_A } from '../src/data/gtNotesA.ts';
import { GT_B } from '../src/data/gtNotesB.ts';
import { GT_C } from '../src/data/gtNotesC.ts';
import { GT_D } from '../src/data/gtNotesD.ts';
import { GT_E } from '../src/data/gtNotesE.ts';
import { GT8_MCQS } from '../src/data/gt8_mcq.ts';
import { GT8_ASSERTIONS } from '../src/data/gt8_ar.ts';
import { GT8_VERY_SHORT, GT8_SHORT } from '../src/data/gt8_short.ts';
import { GT8_LONG } from '../src/data/gt8_long.ts';
import { GT8_COMPETENCY } from '../src/data/gt8_case.ts';
import { GT8_NCERT_SOLVED } from '../src/data/gt8_ncert.ts';
import { GT8_SELF_ASSESSMENT } from '../src/data/gt8_self.ts';
import { view, viewEdges, isCubeNet } from '../src/data/gtKit.ts';
import type { V3 } from '../src/data/gtKit.ts';
import * as S from '../src/data/gtShapes.ts';
import { SIX_SHAPES, ELEVEN } from '../src/data/gtDiagrams.ts';

const bad: string[] = [];
const topics = [...GT_A, ...GT_B, ...GT_C, ...GT_D, ...GT_E];
const used = new Set<string>();
for (const t of topics) for (const b of t.blocks as any[]) {
  const ids: string[] = b.t === 'dia' ? [b.id] : b.t === 'mindmap' ? ['gt_mindmap'] : [];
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
mcqCheck(GT8_MCQS, 'mcq'); mcqCheck(GT8_SELF_ASSESSMENT, 'self');
dia(GT8_VERY_SHORT, 'vs'); dia(GT8_SHORT, 's'); dia(GT8_LONG, 'long'); dia(GT8_COMPETENCY, 'comp'); dia(GT8_NCERT_SOLVED, 'ncert');
const arCount = (l: any[]) => l.filter((q) => /^Assertion/.test(q.question)).length;
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
GT8_LONG.forEach((q) => { const tot = sum(q.markingScheme); if (Math.abs(tot - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + tot); });
GT8_SHORT.forEach((q) => { const tot = sum(q.keyPoints); if (Math.abs(tot - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
GT8_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
GT8_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112') bad.push('competency ' + c.id + ' marks ' + m); });

// every string, with a label
const all: [string, string][] = [];
const walk = (v: unknown, where: string) => { if (typeof v === 'string') all.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '.' + i)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { all.push([where, k]); walk(x, where); }); };
walk(topics, 'notes'); ([['mcq', GT8_MCQS], ['ar', GT8_ASSERTIONS], ['2m', GT8_VERY_SHORT], ['3m', GT8_SHORT], ['5m', GT8_LONG], ['case', GT8_COMPETENCY], ['ncert', GT8_NCERT_SOLVED], ['self', GT8_SELF_ASSESSMENT]] as [string, any[]][]).forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/—/.test(s)) bad.push(w + ' em dash: ' + s.slice(0, 60));
  if (/\bAI\b/.test(s)) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (!w.startsWith('notes') && /\[[^\]]+\|[^\]]+\]|\*\*|\^/.test(s)) bad.push(w + ' notes markup left in the bank: ' + s.slice(0, 60));
}

// re-compute the written equations
const SUPS: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
const norm = (s: string) => s.replace(/\*\*/g, '').replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g, '(($1)/($2))').replace(/₹/g, '').replace(/(\d),(?=\d{2,3}\b)/g, '$1').replace(/(\d),(?=\d{2,3}\b)/g, '$1')
  .replace(/\^\{?(\d+)\}?/g, '^$1').replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m) => '^' + [...m].map((c) => SUPS[c]).join('')).replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/%\s*of\s+(?=[\d(])/g, '/100*').replace(/\^/g, '**');
// square roots are replaced by their value (with * 1 so that the equation is still compared)
const roots = (s: string) => { let x = s; for (let i = 0; i < 4; i++) x = x.replace(/(\d)?√\(([\d.+\-*/ ]+)\)/g, (m, k, e) => { try { const v = Math.sqrt(Function('return (' + e + ')')()); return (k ? k + '*' : '') + '(' + v + '*1)'; } catch { return m; } }).replace(/(\d)?√(\d+(?:\.\d+)?)/g, (_m, k, n) => (k ? k + '*' : '') + '(' + Math.sqrt(Number(n)) + '*1)'); return x; };
const value = (e: string): number | null => { try { if (/\d\s+\d/.test(e)) return null; const v = Function('"use strict";return (' + e.replace(/%/g, '') + ')')(); return typeof v === 'number' && Number.isFinite(v) ? v : null; } catch { return null; } };
let checked = 0;
for (const [w, s] of all) {
  const parts = roots(norm(s)).split(/(=|≈)/);
  for (let i = 1; i < parts.length; i += 2) {
    const approx = parts[i] === '≈';
    const lm = parts[i - 1].match(/[\d(][\d.+\-*/() %]*\s*$/);
    const rm = parts[i + 1].match(/^\s*-?[\d(][\d.+\-*/() %]*/);
    if (!lm || !rm) continue;
    const before = parts[i - 1].slice(0, lm.index).trimEnd();
    if (/[+\-*/]$/.test(before) || /\*\*$/.test(before)) continue; // the expression starts with a letter or a symbol
    let L = lm[0].trim(), R = rm[0].trim().replace(/[+\-*/(. ]+$/, '');
    if (!/[\d)%]\s*(\*\*|[+\-*/])\s*[\d(]/.test(L) && !/[\d)%]\s*(\*\*|[+\-*/])\s*[\d(]/.test(R)) continue;
    // a power such as (1.05)**4 is split by the pattern, so rebuild it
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


// ── the puzzles: views of the cube solids, the letters, the four-cube shapes and the cube nets ──
const insideLines = (list: V3[], name: 'front' | 'top' | 'side') => {
  const v = view(list, name);
  const at = (i: number, j: number) => v.cells.get(i + ',' + j);
  return viewEdges(v).filter((e) => { const [k, a, b] = e.split(','); const i = Number(a), j = Number(b); return k === 'v' ? at(i - 1, j) !== undefined && at(i, j) !== undefined : at(i, j - 1) !== undefined && at(i, j) !== undefined; });
};
const set = (l: string[]) => [...l].sort().join(' ');
const givens: [string, V3[], S.Given[]][] = [['Q3', S.Q3_SOLID, S.Q3_VIEWS], ...S.Q4_SOLIDS.map((c, i) => ['Q4 set ' + (i + 1), c, S.Q4_VIEWS[i]] as [string, V3[], S.Given[]])];
for (const [name, solid, views] of givens) for (const g of views) {
  const v = view(solid, g.name);
  if (set([...v.cells.keys()]) !== set(g.cells.map((c) => c.join()))) bad.push(name + ' ' + g.name + ' view: squares differ: ' + [...v.cells.keys()].join(' '));
  if (set(insideLines(solid, g.name)) !== set(g.lines)) bad.push(name + ' ' + g.name + ' view: lines differ: ' + insideLines(solid, g.name).join(' '));
}
const squaresOf = (l: V3[], n: 'front' | 'top' | 'side') => set([...view(l, n).cells.keys()]);
const cellsOf = (c: [number, number][]) => set(c.map((x) => x.join()));
const want = (what: string, a: string, b: string) => { if (a !== b) bad.push('letters: ' + what + ' view is wrong'); };
want('C front', squaresOf(S.LETTER_C, 'front'), cellsOf([[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3]]));
for (const [n, l] of [['CA', S.SOLID_CA], ['CAF', S.SOLID_CAF]] as const) { want(n + ' front', squaresOf(l, 'front'), cellsOf(S.C_WIDE)); want(n + ' top', squaresOf(l, 'top'), cellsOf(S.LETTER_A)); }
want('CAF side', squaresOf(S.SOLID_CAF, 'side'), cellsOf(S.F_WIDE));
want('LT front', squaresOf(S.SOLID_LT, 'front'), cellsOf(S.FRONT_L)); want('LT top', squaresOf(S.SOLID_LT, 'top'), cellsOf(S.TOP_T));
const cubeCounts: [string, number, number][] = [['solid 1', S.COMBOS[0].length, 3], ['solid 2', S.COMBOS[1].length, 4], ['solid 3', S.COMBOS[2].length, 4], ['solid 4', S.COMBOS[3].length, 14], ['solid 5', S.COMBOS[4].length, 4], ['solid 6', S.COMBOS[5].length, 13], ['C+A', S.SOLID_CA.length, 32], ['C+A+F', S.SOLID_CAF.length, 21], ['L+T', S.SOLID_LT.length, 7], ['Q4a', S.Q4_SOLIDS[0].length, 9], ['Q4b', S.Q4_SOLIDS[1].length, 7], ['Q4c', S.Q4_SOLIDS[2].length, 8], ['stairs', S.ISO_STAIRS.length, 18]];
for (const [n, got, exp] of cubeCounts) if (got !== exp) bad.push(n + ' has ' + got + ' cubes, the text says ' + exp);
// the eight four-cube shapes: joined along faces and no two the same after turning
const shapeKey = (c: V3[]): string => {
  const rx = (p: V3): V3 => [p[0], -p[2], p[1]], ry = (p: V3): V3 => [p[2], p[1], -p[0]], rz = (p: V3): V3 => [-p[1], p[0], p[2]];
  const key = (l: V3[]) => { const m = [0, 1, 2].map((k) => Math.min(...l.map((p) => p[k]))); return l.map((p) => p.map((x, k) => x - m[k]).join()).sort().join(';'); };
  const all: V3[][] = [c]; const keys = new Set<string>([key(c)]);
  for (let i = 0; i < all.length; i++) for (const r of [rx, ry, rz]) { const next = all[i].map(r); if (!keys.has(key(next))) { keys.add(key(next)); all.push(next); } }
  return [...keys].sort()[0];
};
const kinds = new Set(S.TETRACUBES.map((t) => shapeKey(t.cubes)));
if (kinds.size !== 8) bad.push('four-cube shapes: only ' + kinds.size + ' different ones');
for (const t of S.TETRACUBES) {
  const joined = new Set([0]);
  for (let r = 0; r < 4; r++) t.cubes.forEach((p, i) => { if (t.cubes.some((c, j) => joined.has(j) && Math.abs(p[0] - c[0]) + Math.abs(p[1] - c[1]) + Math.abs(p[2] - c[2]) === 1)) joined.add(i); });
  if (joined.size !== 4) bad.push(t.name + ' is not joined along faces');
}
const six = SIX_SHAPES.map(isCubeNet).join();
if (six !== 'false,true,true,true,false,true') bad.push('six shapes: nets are ' + six);
if (!ELEVEN.every(isCubeNet)) bad.push('a shape among the 11 is not a net');
const netKind = (c: [number, number][]) => { const forms: string[] = []; for (let f = 0; f < 8; f++) { const m = c.map(([x, y]) => { let a = f & 1 ? -x : x, b = f & 2 ? -y : y; if (f & 4) [a, b] = [b, a]; return [a, b]; }); const mx = Math.min(...m.map((p) => p[0])), my = Math.min(...m.map((p) => p[1])); forms.push(m.map((p) => (p[0] - mx) + ':' + (p[1] - my)).sort().join()); } return forms.sort()[0]; };
if (new Set(ELEVEN.map(netKind)).size !== 11) bad.push('the 11 nets are not all different');
// solved example numbers 1 to 28, each once
const numbers = topics.flatMap((t) => (t.blocks as any[]).filter((b) => b.t === 'ex' && /^Solved example/.test(b.title)).map((b) => Number(b.title.split(' ')[2]))).sort((a, b) => a - b);
if (numbers.join() !== Array.from({ length: 28 }, (_, i) => i + 1).join()) bad.push('solved example numbers: ' + numbers.join());

console.log('notes topics', topics.length, '| solved examples', topics.reduce((a, t) => a + t.blocks.filter((b: any) => b.t === 'ex').length, 0), '| diagrams used', used.size, 'of', Object.keys(DIAGRAMS).filter((k) => /^gt_/.test(k)).length);
console.log('MCQ', GT8_MCQS.length, '(assertion-reason inside', arCount(GT8_MCQS) + ') | assertion set', GT8_ASSERTIONS.length);
console.log('2-mark', GT8_VERY_SHORT.length, '| 3-mark', GT8_SHORT.length, '| 5-mark', GT8_LONG.length, '| case', GT8_COMPETENCY.length, '| total', GT8_MCQS.length + GT8_VERY_SHORT.length + GT8_SHORT.length + GT8_LONG.length + GT8_COMPETENCY.length);
console.log('solved NCERT', GT8_NCERT_SOLVED.length, '| self assessment', GT8_SELF_ASSESSMENT.length, '(assertion-reason', arCount(GT8_SELF_ASSESSMENT) + ')');
console.log('equations re-computed:', checked);
console.log(bad.length ? bad.join('\n') : 'all ok');
