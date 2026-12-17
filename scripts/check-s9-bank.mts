// Checks a Class IX Science chapter of the newest pattern: counts, marks, diagrams, wording, every written sum, leftover formula marks.
// Run: npx tsx scripts/check-s9-bank.mts <prefix>     (mix = Exploring Mixtures and their Separation)
import { readdirSync } from "node:fs";

const p = process.argv[2], P = (p || "").toUpperCase();
const load = async (file: string, name: string): Promise<any> => { const m: any = await import("../src/data/" + file + ".ts"); if (!(name in m)) throw new Error(file + " has no " + name); return m[name]; };
const DIAGRAMS: Record<string, () => any> = await load(p + "Diagrams", P + "_DIAGRAMS");
const topics: any[] = [];
for (const f of readdirSync("src/data").filter((x) => new RegExp("^" + p + "Notes[A-Z].ts$").test(x)).sort()) topics.push(...(await load(f.replace(".ts", ""), P + "_" + f.slice(-4, -3))));
const MCQS = await load(p + "9_mcq", P + "9_MCQS"), AR_SET = await load(p + "9_ar", P + "9_ASSERTIONS");
const VS = await load(p + "9_short", P + "9_VERY_SHORT"), SH = await load(p + "9_short", P + "9_SHORT");
const LONG = await load(p + "9_long", P + "9_LONG"), CASE = await load(p + "9_case", P + "9_COMPETENCY");
const NCERT = await load(p + "9_ncert", P + "9_NCERT_SOLVED"), SELF = await load(p + "9_self", P + "9_SELF_ASSESSMENT");

const bad: string[] = [];
const used = new Set<string>();
for (const t of topics) for (const b of t.blocks as any[]) {
  const ids: string[] = b.t === "dia" ? [b.id] : b.t === "dias" ? b.ids : b.t === "mindmap" ? [p === "mix" ? "mx_mindmap" : p + "_mindmap"] : [];
  ids.forEach((i) => { used.add(i); if (!DIAGRAMS[i]) bad.push(t.id + ": missing diagram " + i); });
}
if (new Set(topics.map((t) => t.id)).size !== topics.length) bad.push('duplicate topic ids');
const dia = (list: any[], name: string) => list.forEach((x) => { if (x.diagram) { used.add(x.diagram); if (!DIAGRAMS[x.diagram]) bad.push(`${name} ${x.id}: missing diagram ${x.diagram}`); } });
const mcqCheck = (list: any[], name: string) => {
  list.forEach((q) => { if (q.options.length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3) bad.push(name + ' ' + q.id); if (new Set(q.options).size !== 4) bad.push(name + ' ' + q.id + ': repeated option'); });
  if (new Set(list.map((q) => q.id)).size !== list.length) bad.push('duplicate ids in ' + name);
  const seen = new Set<string>(); list.forEach((q) => { if (seen.has(q.question)) bad.push(name + ' repeated question: ' + q.question.slice(0, 60)); seen.add(q.question); });
  dia(list, name);
};
mcqCheck(MCQS, 'mcq'); mcqCheck(SELF, 'self');
const bank = new Set(MCQS.map((q) => q.question));
SELF.forEach((q) => { if (bank.has(q.question)) bad.push('self question also in the bank: ' + q.question.slice(0, 60)); });
dia(VS, 'vs'); dia(SH, 's'); dia(LONG, 'long'); dia(CASE, 'comp'); dia(NCERT, 'ncert');
const arCount = (l: any[]) => l.filter((q) => /^Assertion/.test(q.question)).length;
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
LONG.forEach((q) => { const tot = sum(q.markingScheme); if (Math.abs(tot - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + tot); });
SH.forEach((q) => { const tot = sum(q.keyPoints); if (Math.abs(tot - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + tot); });
VS.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
CASE.forEach((c) => { const m = c.subQuestions.map((x) => x.marks).join(''); if (m !== '112' && m !== '1111') bad.push('competency ' + c.id + ' marks ' + m); });


// every string, with a label
const all: [string, string][] = [];
const walk = (v: unknown, where: string) => { if (typeof v === 'string') all.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '.' + i)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { all.push([where, k]); walk(x, where); }); };
walk(topics, 'notes'); ([['mcq', MCQS], ['ar', AR_SET], ['2m', VS], ['3m', SH], ['5m', LONG], ['case', CASE], ['ncert', NCERT], ['self', SELF]] as [string, any[]][]).forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/—/.test(s.replace(/(?<=[A-Z][a-z]?[₀-₉]?)—(?=\s?[A-Z])/g, " "))) bad.push(w + " em dash: " + s.slice(0, 60));
  if (/\bAI\b/.test(s)) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (/\//.test(s.replace(/\b[mvw]\/[mvw]\b/g, "")) && !/^\/download\//.test(s)) bad.push(w + ' slash: ' + s.slice(0, 70));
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
  .replace(/½/g, '(1/2)').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/%\s*of\s+(?=[\d(])/g, '/100*').replace(/\^/g, '**');
const value = (e: string): number | null => { try { if (/\d\s+\d/.test(e)) return null; const v = Function('"use strict";return (' + e.replace(/%/g, '') + ')')(); return typeof v === 'number' && Number.isFinite(v) ? v : null; } catch { return null; } };
let checked = 0;
for (const [w, s] of all) {
  const parts = norm(s).split(/(=|≈)/);
  for (let i = 1; i < parts.length; i += 2) {
    const approx = parts[i] === '≈';
    const lm = parts[i - 1].match(/[\d(][\d.+\-*/() %]*\s*$/);
    const rm = parts[i + 1].match(/^\s*-?[\d(][\d.+\-*/() %]*/);
    if (!lm || !rm) continue;
    if (/[A-Za-z_]$/.test(parts[i - 1].slice(0, lm.index))) continue; // the digits of a symbol such as s1
    const before = parts[i - 1].slice(0, lm.index).trimEnd();
    if (/[a-z]/.test(parts[i + 1].charAt(rm[0].length))) continue;
    if (/[+\-*/]\s*$/.test(rm[0]) && /[A-Z]/.test(parts[i + 1].charAt(rm[0].length))) continue; // "= 30 × L" has an unknown in it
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

// counts
const want: [string, number, number][] = [["MCQ", MCQS.length, 100], ["assertion-reason inside MCQ", arCount(MCQS), 25], ["assertion set", AR_SET.length, 20], ["2-mark", VS.length, 40], ["3-mark", SH.length, 20], ["5-mark", LONG.length, 20], ["case", CASE.length, 20], ["self", SELF.length, 100], ["self assertion-reason", arCount(SELF), 10]];
want.forEach(([n, got, w]) => { const exact = n === "MCQ" || n.startsWith("assertion-reason inside") || n.startsWith("self"); if (exact ? got !== w : got < w) bad.push(n + ": " + got + ", wanted " + w); });
// where the right option sits, so a student cannot guess by position
for (const [name, list] of [['mcq', MCQS], ['self', SELF]] as const) { const c = [0, 0, 0, 0]; (list as any[]).filter((q) => !/^Assertion/.test(q.question)).forEach((q) => c[q.correctAnswer]++); console.log(name, 'right option positions A B C D:', c.join(' ')); }

console.log('notes topics', topics.length, '| diagrams used', used.size, 'of', Object.keys(DIAGRAMS).length);
console.log('unused diagrams:', Object.keys(DIAGRAMS).filter((k) => !used.has(k)).join(' ') || 'none');
console.log("MCQ", MCQS.length, "(assertion-reason inside", arCount(MCQS) + ") | assertion set", AR_SET.length, "| AR set answers A B C D:", ["A", "B", "C", "D"].map((o) => AR_SET.filter((q: any) => q.correctOption === o).length).join(" "));
const inside = [0, 0, 0, 0]; MCQS.filter((q: any) => /^Assertion/.test(q.question)).forEach((q: any) => inside[q.correctAnswer]++); console.log("inside MCQ assertion-reason A B C D:", inside.join(" "));
console.log('2-mark', VS.length, '| 3-mark', SH.length, '| 5-mark', LONG.length, '| case', CASE.length, '| total', MCQS.length + VS.length + SH.length + LONG.length + CASE.length);
console.log('solved textbook', NCERT.length, '| self assessment', SELF.length, '(assertion-reason', arCount(SELF) + ')');
console.log('sums re-computed:', checked);
console.log(bad.length ? bad.join('\n') : 'all ok');
