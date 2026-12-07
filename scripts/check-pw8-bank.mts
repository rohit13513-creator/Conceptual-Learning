// Checks the Class VIII Pressure, Winds, Storms and Cyclones question bank: counts, ids, marks, wording.
// Run: npx tsx scripts/check-pw8-bank.mts
import { PW8_MCQS } from '../src/data/pw8_mcq.ts';
import { PW8_VERY_SHORT, PW8_SHORT, PW8_LONG } from '../src/data/pw8_short.ts';
import { PW8_COMPETENCY, PW8_ASSERTIONS } from '../src/data/pw8_case.ts';
import { PW8_NCERT_SOLVED } from '../src/data/pw8_ncert.ts';
import { PW8_SELF_ASSESSMENT } from '../src/data/pw8_self.ts';

const bad: string[] = [];
const want = (name: string, got: number, n: number) => { if (got !== n) bad.push(`${name}: ${got}, wanted ${n}`); };
const arIn = (l: any[]) => l.filter((q) => /^Assertion/.test(q.question)).length;
want('mcq', PW8_MCQS.length, 100); want('mcq assertion-reason inside', arIn(PW8_MCQS), 25);
want('2 marks', PW8_VERY_SHORT.length, 40); want('3 marks', PW8_SHORT.length, 20); want('5 marks', PW8_LONG.length, 20);
want('case', PW8_COMPETENCY.length, 20); want('AR set', PW8_ASSERTIONS.length, 20); want('self', PW8_SELF_ASSESSMENT.length, 100);
console.log('ncert solved', PW8_NCERT_SOLVED.length, '| self assertion-reason inside', arIn(PW8_SELF_ASSESSMENT));

const mcqCheck = (list: any[], name: string) => {
  list.forEach((q) => { if (q.options.length !== 4 || q.correctAnswer < 0 || q.correctAnswer > 3) bad.push(name + ' ' + q.id + ' options'); if (new Set(q.options).size !== 4 && !/^Assertion/.test(q.question)) bad.push(name + ' ' + q.id + ': repeated option'); });
  if (new Set(list.map((q) => q.id)).size !== list.length) bad.push('duplicate ids in ' + name);
  const seen = new Set<string>(); list.forEach((q) => { if (seen.has(q.question)) bad.push(name + ' repeated question: ' + q.question.slice(0, 60)); seen.add(q.question); });
  const pos = [0, 0, 0, 0]; list.forEach((q) => pos[q.correctAnswer]++); console.log(name, 'correct positions', pos.join(' '));
};
mcqCheck(PW8_MCQS, 'mcq'); mcqCheck(PW8_SELF_ASSESSMENT, 'self');
const sum = (schemes: string[]) => schemes.reduce((a, s) => a + parseFloat((s.match(/:\s*([\d.]+) marks?/) || [])[1] || 'NaN'), 0);
PW8_LONG.forEach((q) => { const t = sum(q.markingScheme); if (Math.abs(t - 5) > 1e-9) bad.push('long ' + q.id + ' marks add to ' + t); });
PW8_SHORT.forEach((q) => { const t = sum(q.keyPoints); if (Math.abs(t - 3) > 1e-9) bad.push('3-mark ' + q.id + ' marks add to ' + t); });
PW8_VERY_SHORT.forEach((q) => { if (q.keyPoints.length !== 2) bad.push('2-mark ' + q.id + ' has ' + q.keyPoints.length + ' key points'); });
PW8_COMPETENCY.forEach((c) => { const m = c.subQuestions.map((x: any) => x.marks).join(''); if (m !== '112') bad.push('competency ' + c.id + ' marks ' + m); });
const optCount: Record<string, number> = {}; PW8_ASSERTIONS.forEach((q) => { optCount[q.correctOption] = (optCount[q.correctOption] || 0) + 1; }); console.log('AR set answers', JSON.stringify(optCount));

const all: [string, string][] = [];
const walk = (v: unknown, w: string) => { if (typeof v === 'string') all.push([w, v]); else if (Array.isArray(v)) v.forEach((x) => walk(x, w)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { all.push([w, k]); walk(x, w); }); };
([['mcq', PW8_MCQS], ['ar', PW8_ASSERTIONS], ['2m', PW8_VERY_SHORT], ['3m', PW8_SHORT], ['5m', PW8_LONG], ['case', PW8_COMPETENCY], ['ncert', PW8_NCERT_SOLVED], ['self', PW8_SELF_ASSESSMENT]] as [string, any[]][]).forEach(([n, l]) => l.forEach((x) => walk(x, n + ' ' + x.id)));
for (const [w, s] of all) {
  if (/—/.test(s)) bad.push(w + ' em dash: ' + s.slice(0, 60));
  if (/\bAI\b/.test(s)) bad.push(w + ' "AI": ' + s.slice(0, 60));
  if (/ \/ |\w\/\w/.test(s) && !/https?:/.test(s)) bad.push(w + ' slash: ' + s.slice(0, 70));
}
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
console.log('pw8 bank OK');
