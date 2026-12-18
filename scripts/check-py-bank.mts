// Checks the Class X "Polynomials" notes and question bank: counts, marks, diagrams, wording, every written identity, and the
// answers re-worked from the polynomials themselves (zeroes, sum and product, values, vertex, new polynomials, unknown k).
// Run: npx tsx scripts/check-py-bank.mts
import { PY_DIAGRAMS } from '../src/data/pyDiagrams.ts';
import { PY_A } from '../src/data/pyNotesA.ts';
import { PY_B } from '../src/data/pyNotesB.ts';
import { PY_C } from '../src/data/pyNotesC.ts';
import { PY_D } from '../src/data/pyNotesD.ts';
import { PY10_MCQS } from '../src/data/py10_mcq.ts';
import { PY10_ASSERTIONS } from '../src/data/py10_ar.ts';
import { PY10_VERY_SHORT, PY10_SHORT } from '../src/data/py10_short.ts';
import { PY10_LONG } from '../src/data/py10_long.ts';
import { PY10_COMPETENCY } from '../src/data/py10_case.ts';
import { PY10_NCERT_SOLVED } from '../src/data/py10_ncert.ts';
import { PY10_SELF_ASSESSMENT } from '../src/data/py10_self.ts';

const bad: string[] = [];
const topics = [...PY_A, ...PY_B, ...PY_C, ...PY_D];

// ── diagrams, ids, counts, marks ──
const used = new Set<string>();
for (const t of topics) for (const b of t.blocks as any[]) {
  const ids: string[] = b.t === 'dia' ? [b.id] : b.t === 'mindmap' ? ['py_mindmap'] : [];
  ids.forEach((i) => { used.add(i); if (!PY_DIAGRAMS[i]) bad.push(t.id + ': missing diagram ' + i); });
}
if (new Set(topics.map((t) => t.id)).size !== topics.length) bad.push('duplicate topic ids');
const lists: [string, any[]][] = [['mcq', PY10_MCQS], ['ar', PY10_ASSERTIONS], ['2m', PY10_VERY_SHORT], ['3m', PY10_SHORT], ['5m', PY10_LONG], ['case', PY10_COMPETENCY], ['ncert', PY10_NCERT_SOLVED], ['self', PY10_SELF_ASSESSMENT]];
for (const [name, list] of lists) {
  list.forEach((x) => { if (x.diagram) { used.add(x.diagram); if (!PY_DIAGRAMS[x.diagram]) bad.push(`${name} ${x.id}: missing diagram ${x.diagram}`); } });
  if (new Set(list.map((q) => q.id)).size !== list.length) bad.push('duplicate ids in ' + name);
  const seen = new Set<string>();
  list.forEach((q) => { const text = (q.question || q.assertion || q.caseTitle) + (q.diagram || ''); if (seen.has(text)) bad.push(name + ' repeated question: ' + text.slice(0, 60)); seen.add(text); });
}
for (const [name, list] of [['mcq', PY10_MCQS], ['self', PY10_SELF_ASSESSMENT]] as const) list.forEach((q) => { if (q.options.length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3) bad.push(name + ' ' + q.id); if (new Set(q.options).size !== 4) bad.push(name + ' ' + q.id + ': repeated option'); });
const isAR = (q: any) => /^Assertion/.test(q.question);
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
PY10_LONG.forEach((q) => { const tot = sum(q.markingScheme); if (Math.abs(tot - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + tot); });
PY10_SHORT.forEach((q) => { const tot = sum(q.keyPoints); if (Math.abs(tot - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
PY10_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
PY10_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112') bad.push('case ' + c.id + ' marks ' + m); });
const want: [string, number, number][] = [['MCQ', PY10_MCQS.length, 100], ['assertion-reason inside MCQ', PY10_MCQS.filter(isAR).length, 25], ['assertion set', PY10_ASSERTIONS.length, 20], ['2-mark', PY10_VERY_SHORT.length, 40], ['3-mark', PY10_SHORT.length, 20], ['5-mark', PY10_LONG.length, 20], ['case', PY10_COMPETENCY.length, 20], ['self', PY10_SELF_ASSESSMENT.length, 100], ['assertion-reason inside self', PY10_SELF_ASSESSMENT.filter(isAR).length, 10]];
want.forEach(([n, got, w]) => { if (got !== w) bad.push(n + ': ' + got + ', wanted ' + w); });
const numbers = topics.flatMap((t) => (t.blocks as any[]).filter((b) => b.t === 'ex').map((b) => Number(b.title.split(' ')[2]))).sort((a, b) => a - b);
const inText = [1]; // solved example 1 is the six graphs, written as a paragraph
const all58 = [...numbers, ...inText].sort((a, b) => a - b);
if (all58.join() !== Array.from({ length: 58 }, (_, i) => i + 1).join()) bad.push('solved example numbers: ' + all58.join());

// ── wording ──
const all: [string, string][] = [];
const walk = (v: unknown, where: string) => { if (typeof v === 'string') all.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '.' + i)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { all.push([where, k]); walk(x, where); }); };
walk(topics, 'notes'); lists.forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/[—–]/.test(s)) bad.push(w + ' dash: ' + s.slice(0, 60));
  if (/\//.test(s)) bad.push(w + ' slash: ' + s.slice(0, 60));
  if (/\bAI\b/.test(s)) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (!w.startsWith('notes') && /\[[^\]]+\|[^\]]+\]|\*\*|\^|_\{/.test(s)) bad.push(w + ' notes markup left in the bank: ' + s.slice(0, 60));
  if (w.startsWith('notes') && !/^py[-_]/.test(s)) { const t = s.replace(/[_^]\{[^}]*\}/g, ' '); const m = t.match(/[A-Za-z)]\d+/); if (m && !/^pyc?\d*$/.test(s)) bad.push(w + ' would show a subscript at "' + m[0] + '": ' + s.slice(0, 70)); }
}

// ── a small reader of expressions such as 2x² − 3x + √5, (x + 4)(x − 2) or 3 ÷ 2 ──
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
type Env = Record<string, number>;
function compile(src: string): ((env: Env) => number) | null {
  const s = src.replace(/\*\*/g, '').replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g, '(($1)÷($2))').replace(/\^\{?(\d+)\}?/g, (_m, d) => [...d].map((c) => SUP[Number(c)]).join('')).replace(/\s+/g, '');
  let i = 0;
  const peek = () => s[i];
  type F = (e: Env) => number;
  const expr = (): F | null => {
    let left = term(); if (!left) return null;
    while (peek() === '+' || peek() === '−') { const op = s[i++]; const r = term(); if (!r) return null; const a: F = left; left = op === '+' ? (e) => a(e) + r(e) : (e) => a(e) - r(e); }
    return left;
  };
  const term = (): F | null => {
    let left = product(); if (!left) return null;
    while (peek() === '×' || peek() === '÷') { const op = s[i++]; const r = product(); if (!r) return null; const a: F = left; left = op === '×' ? (e) => a(e) * r(e) : (e) => a(e) / r(e); }
    return left;
  };
  // things written side by side are multiplied: 2x, αβ, x(x − 1)
  const product = (): F | null => {
    if (peek() === '−') { i++; const r = product(); return r ? (e) => -r(e) : null; }
    let left = power(); if (!left) return null;
    while (i < s.length && /[0-9a-zα-ω(√]/.test(s[i])) { const r = power(); if (!r) return null; const a: F = left; left = (e) => a(e) * r(e); }
    return left;
  };
  const power = (): F | null => {
    const base = atom(); if (!base) return null;
    let p = '';
    while (i < s.length && SUP.includes(s[i])) p += SUP.indexOf(s[i++]);
    return p ? (e) => base(e) ** Number(p) : base;
  };
  const atom = (): F | null => {
    const c = peek();
    if (c === undefined) return null;
    if (c === '(') { i++; const inner = expr(); if (!inner || s[i] !== ')') return null; i++; return inner; }
    if (c === '√') { i++; const r = atom(); return r ? (e) => Math.sqrt(r(e)) : null; }
    const m = /^\d+(\.\d+)?/.exec(s.slice(i));
    if (m) { i += m[0].length; const v = Number(m[0]); return () => v; }
    if (/[a-zα-ω]/.test(c)) { i++; return (e) => (c in e ? e[c] : NaN); }
    return null;
  };
  const f = expr();
  return f && i === s.length ? f : null;
}
const val = (src: string, env: Env = {}) => { const f = compile(src); return f ? f(env) : NaN; };
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const variable = (poly: string) => { const letters = [...new Set(poly.replace(/[^a-z]/g, '').split(''))].filter((c) => c !== 'k'); return letters.length === 1 ? letters[0] : null; };

/** a, b, c of a quadratic (with k given, if it has one) */
function quad(poly: string, k?: number): [number, number, number] | null {
  const v = variable(poly); if (!v) return null;
  const f = compile(poly); if (!f) return null;
  const at = (x: number) => f({ [v]: x, ...(k === undefined ? {} : { k }) });
  const c = at(0), a = (at(1) + at(-1)) / 2 - c, b = (at(1) - at(-1)) / 2;
  if (!Number.isFinite(a + b + c) || !near(at(3), 9 * a + 3 * b + c)) return null;
  return [a, b, c];
}
const zerosOf = (poly: string, list: string[]) => {
  const v = variable(poly), f = compile(poly);
  if (!v || !f) return null;
  return list.every((z) => Math.abs(f({ [v]: val(z) })) < 1e-7);
};
const splitZeros = (s: string) => s.split(/, and |, | and /).map((x) => x.trim()).filter(Boolean);

// ── every identity written with one variable must hold ──
let identities = 0;
for (const [w, s] of all) {
  for (const sentence of s.replace(/\*\*/g, '').split(/(?<=[a-z]\.)\s|[;:,?]\s|\. /)) {
    const parts = sentence.replace(/\.$/, '').split('=').map((x) => x.trim());
    for (let i = 0; i + 1 < parts.length; i++) {
      const [L, R] = [parts[i], parts[i + 1]];
      const lv = variable(L), rv = variable(R);
      if (!lv || lv !== rv || /k/.test(L + R) || L === lv || R === lv) continue;
      const f = compile(L), g = compile(R);
      if (!f || !g) continue;
      identities++;
      for (const x of [0.37, 1.91, -2.6]) if (!near(f({ [lv]: x }), g({ [lv]: x }))) { bad.push(`${w} identity is wrong: "${L}" = "${R}"`); break; }
    }
  }
}

// ── answers of the choice questions, re-worked ──
let reworked = 0;
const left: string[] = [];
const say = (name: string, q: any, ok: boolean | null) => {
  if (ok === null) return false;
  reworked++;
  if (!ok) bad.push(`${name} ${q.id}: marked answer "${q.options[q.correctAnswer]}" fails  [${q.question}]`);
  return true;
};
const realRoots = (poly: string): [number, number] | null => { const c = quad(poly); if (!c) return null; const [a, b, cc] = c; const D = b * b - 4 * a * cc; if (D < -1e-9) return null; const r = Math.sqrt(Math.max(0, D)); return [(-b + r) / (2 * a), (-b - r) / (2 * a)]; };
for (const [name, list] of [['mcq', PY10_MCQS], ['self', PY10_SELF_ASSESSMENT]] as const) for (const q of list) {
  if (isAR(q)) continue;
  const t = q.question, A = q.options[q.correctAnswer];
  let m: RegExpMatchArray | null, done = false;
  if ((m = t.match(/^The zeroe?s? of (?:the linear polynomial )?(.+?) (?:is|are)$/)) && variable(m[1]) && !/ and of /.test(m[1])) done = say(name, q, zerosOf(m[1], splitZeros(A)));
  else if ((m = t.match(/^The value of p\(x\) = (.+) at x = (\S+) is$/))) done = say(name, q, near(val(A), val(m[1], { x: val(m[2]) })));
  else if ((m = t.match(/^The (sum|product) of the zeroes of (.+) is$/))) { const c = quad(m[2]); done = say(name, q, c ? near(val(A), m[1] === 'sum' ? -c[1] / c[0] : c[2] / c[0]) : null); }
  else if ((m = t.match(/quadratic polynomial (?:with|whose zeroes have) sum(?: of zeroes)? (\S+(?: ÷ \S+)?) and product (\S+(?: ÷ \S+)?) is$/))) { const c = quad(A); done = say(name, q, c ? near(-c[1] / c[0], val(m[1])) && near(c[2] / c[0], val(m[2])) : null); }
  else if ((m = t.match(/quadratic polynomial (?:whose|with) zeroes (?:are )?(.+? and .+?) is$/))) done = say(name, q, zerosOf(A, splitZeros(m[1])));
  else if ((m = t.match(/^(?:If )?α(?: and |, )β (?:are|be) the zeroes of (.+?), then (?:the value of )?(.+?) is$/i)) || (m = t.match(/^If α(?: and |, )β are the zeroes of (.+?), then (?:the value of )?(.+?) is$/))) {
    const r = realRoots(m[1]); done = say(name, q, r ? near(val(A), val(m[2], { α: Math.max(...r), β: Math.min(...r) })) : null);
  } else if ((m = t.match(/^If α(?: and |, )β are the zeroes of (.+?),(?: the| a) (?:quadratic )?polynomial with zeroes (.+?) and (.+?) is$/))) {
    const r = realRoots(m[1]), v = variable(A), f = compile(A);
    done = say(name, q, r && v && f ? [m[2], m[3]].every((z) => Math.abs(f({ [v]: val(z, { α: r[0], β: r[1] }) })) < 1e-6) : null);
  } else if ((m = t.match(/polynomial (?:whose zeroes are|with zeroes(?: the)?) (?:the )?(negatives|reciprocals) of (?:the zeroes|those) of (.+?) is$/))) {
    const r = realRoots(m[2]), v = variable(A), f = compile(A);
    done = say(name, q, r && v && f ? r.every((z) => Math.abs(f({ [v]: m![1] === 'negatives' ? -z : 1 / z })) < 1e-7) : null);
  } else if ((m = t.match(/polynomial whose zeroes are (\d+ more than|double) the zeroes of (.+?) is$/))) {
    const r = realRoots(m[2]), v = variable(A), f = compile(A);
    done = say(name, q, r && v && f ? r.every((z) => Math.abs(f({ [v]: m![1] === 'double' ? 2 * z : z + parseInt(m![1]) })) < 1e-7) : null);
  } else if ((m = t.match(/^If (\S+) is a zero of (.+?), then k is$/))) { const v = variable(m[2]); done = say(name, q, v ? Math.abs(val(m[2], { [v]: val(m[1]), k: val(A) })) < 1e-7 : null); }
  else if ((m = t.match(/^If the (sum|product) of the zeroes of (.+?) is (\S+), then k is$/))) { const c = quad(m[2], val(A)); done = say(name, q, c ? near(m[1] === 'sum' ? -c[1] / c[0] : c[2] / c[0], val(m[3])) : null); }
  else if ((m = t.match(/^If the zeroes of (.+?) are reciprocals of each other, then k is$/))) { const c = quad(m[1], val(A)); done = say(name, q, c ? near(c[0], c[2]) : null); }
  else if ((m = t.match(/^The (least|greatest) value of (?:p\(x\) = )?(.+?) is$/))) { const c = quad(m[2]); done = say(name, q, c ? near(val(A), c[2] - (c[1] * c[1]) / (4 * c[0])) && (c[0] > 0) === (m[1] === 'least') : null); }
  else if ((m = t.match(/^The axis of symmetry of y = (.+?) is$/))) { const c = quad(m[1]); done = say(name, q, c ? near(val(A.replace('x = ', '')), -c[1] / (2 * c[0])) : null); }
  else if ((m = t.match(/^The vertex of y = (.+?) is$/))) { const c = quad(m[1]); const p = A.replace(/[()]/g, '').split(', ').map((x) => val(x)); done = say(name, q, c ? near(p[0], -c[1] / (2 * c[0])) && near(p[1], c[2] - (c[1] * c[1]) / (4 * c[0])) : null); }
  else if ((m = t.match(/^The graph of y = (.+?) cuts the y-axis at$/))) { const p = A.replace(/[()]/g, '').split(', ').map((x) => val(x)); done = say(name, q, p[0] === 0 && near(p[1], val(m[1], { x: 0 }))); }
  if (!done) left.push(`${name} ${q.id}`);
}

// ── written answers that list zeroes of a named polynomial ──
let written = 0;
const zeroClaim = (where: string, question: string, answer: string) => {
  const m = question.match(/[Ff]ind the zeroes of (?:the (?:quadratic )?polynomial )?(.+?)(?:\.|,? and verify|\?|$)/);
  if (!m) return;
  const poly = m[1].replace(/[_^]\{(\d)\}/g, (_x, d) => SUP[Number(d)]).replace(/\^(\d)/g, (_x, d) => SUP[Number(d)]);
  const z = answer.match(/(?:zeroes (?:are |: )?|Zeroes:? )([^.;]+?)(?:\.|;|$| Sum)/);
  const list = splitZeros(z ? z[1] : answer.split(';')[0]);
  const ok = zerosOf(poly, list);
  if (ok === null || list.some((x) => !compile(x))) return;
  written++;
  if (!ok) bad.push(`${where}: "${list.join(', ')}" are not the zeroes of ${poly}`);
};
PY10_VERY_SHORT.forEach((q) => zeroClaim('2m ' + q.id, q.question, q.answer));
PY10_SHORT.forEach((q) => zeroClaim('3m ' + q.id, q.question, q.answer));
PY10_NCERT_SOLVED.forEach((q) => zeroClaim('ncert ' + q.id, q.question, q.finalAnswer));
topics.forEach((t) => (t.blocks as any[]).filter((b) => b.t === 'ex').forEach((b) => zeroClaim(b.title, b.q, b.ans)));

const count = (list: any[], key: string) => [0, 1, 2, 3].map((i) => list.filter((q) => isAR(q) && q.correctAnswer === i).length).join(' ') + ' ' + key;
console.log('notes topics', topics.length, '| solved examples', all58.length, '| diagrams used', used.size, 'of', Object.keys(PY_DIAGRAMS).length);
console.log('MCQ', PY10_MCQS.length, '| assertion set', PY10_ASSERTIONS.length, ['A', 'B', 'C', 'D'].map((c) => PY10_ASSERTIONS.filter((q) => q.correctOption === c).length).join(' '));
console.log('answers A B C D inside', count(PY10_MCQS, 'mcq'), '|', count(PY10_SELF_ASSESSMENT, 'self'));
console.log('2-mark', PY10_VERY_SHORT.length, '| 3-mark', PY10_SHORT.length, '| 5-mark', PY10_LONG.length, '| case', PY10_COMPETENCY.length, '| solved NCERT', PY10_NCERT_SOLVED.length, '| self', PY10_SELF_ASSESSMENT.length);
console.log('identities checked', identities, '| choice answers re-worked', reworked, '(not this kind:', left.length + ') | written zeroes checked', written);
if (process.argv[2]) console.log(left.map((l) => { const [n, id] = l.split(" "); const q = (n === "mcq" ? PY10_MCQS : PY10_SELF_ASSESSMENT).find((x) => x.id === Number(id))!; return `${l}: ${q.question} => ${q.options[q.correctAnswer]}`; }).join("\n"));
console.log(bad.length ? bad.join('\n') : 'all ok');
