// Checks the Investigative World notes: every picture id exists, no slash or dash in the text, no "AI", self assessment does not repeat the 100.
// Run: npx tsx scripts/check-inv8-notes.mts
import { INV_A } from '../src/data/invNotesA.ts';
import { INV_B } from '../src/data/invNotesB.ts';
import { DIAGRAMS } from '../src/data/carbonDiagrams.ts';
import { INV8_MCQS } from '../src/data/inv8_mcq.ts';
import { INV8_SELF_ASSESSMENT } from '../src/data/inv8_self.ts';
const bad: string[] = [];
const topics = [...INV_A, ...INV_B];
const walk = (v: unknown, w: string) => {
  if (typeof v === 'string') {
    if (/—/.test(v)) bad.push(w + ' em dash: ' + v.slice(0, 60));
    if (/\bAI\b/.test(v)) bad.push(w + ' "AI": ' + v.slice(0, 60));
    if (/ \/ |\w\/\w/.test(v)) bad.push(w + ' slash: ' + v.slice(0, 70));
  } else if (Array.isArray(v)) v.forEach((x) => walk(x, w));
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (k !== 'id' || typeof x !== 'string') walk(x, w); });
};
let dias = 0;
for (const t of topics) {
  walk(t, t.id);
  for (const b of t.blocks as any[]) { if (b.t === 'dia') { dias++; if (!(DIAGRAMS as any)[b.id]) bad.push(t.id + ' missing picture ' + b.id); } if (b.t === 'dias') b.ids.forEach((i: string) => { dias++; if (!(DIAGRAMS as any)[i]) bad.push(t.id + ' missing picture ' + i); }); }
}
if (!(DIAGRAMS as any)['inv_mindmap']) bad.push('missing inv_mindmap');
const mq = new Set(INV8_MCQS.map((q) => q.question));
INV8_SELF_ASSESSMENT.forEach((q, i) => { if (mq.has(q.question)) bad.push('self ' + (i + 1) + ' repeats a bank question: ' + q.question.slice(0, 60)); });
console.log('topics', topics.length, '| pictures used', dias);
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
console.log('inv8 notes OK');
