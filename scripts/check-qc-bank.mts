// Checks Class IX "How Quantities Combine": counts, answer spread, no slash or dash, no "AI", diagrams that exist.
// Run: npx tsx scripts/check-qc-bank.mts
import { QC9_NCERT_SOLVED } from "../src/data/qc9_ncert";
import { QC9_MCQS } from "../src/data/qc9_mcq";
import { QC9_ASSERTION_REASON } from "../src/data/qc9_ar";
import { QC9_VERY_SHORT, QC9_SHORT } from "../src/data/qc9_short";
import { QC9_LONG, QC9_COMPETENCY } from "../src/data/qc9_long";
import { QC9_SELF_ASSESSMENT } from "../src/data/qc9_self";
import { QC_A } from "../src/data/qcNotesA";
import { QC_B } from "../src/data/qcNotesB";
import { QC_C } from "../src/data/qcNotesC";
import { QC_D } from "../src/data/qcNotesD";
import { QC_DIAGRAMS } from "../src/data/qcDiagrams";

let bad = 0;
const fail = (m: string) => { bad++; console.log("PROBLEM:", m); };
const expect = (name: string, got: number, want: number) => { console.log(name.padEnd(26), got); if (got !== want) fail(`${name}: ${got} but expected ${want}`); };
expect("MCQ", QC9_MCQS.length, 50);
expect("Assertion and reason", QC9_ASSERTION_REASON.length, 20);
expect("Two-mark", QC9_VERY_SHORT.length, 30);
expect("Three-mark", QC9_SHORT.length, 30);
expect("Five-mark", QC9_LONG.length, 20);
expect("Competency", QC9_COMPETENCY.length, 20);
expect("Self assessment", QC9_SELF_ASSESSMENT.length, 60);
const topics = [...QC_A, ...QC_B, ...QC_C, ...QC_D];
const examples = topics.flatMap((t) => t.blocks).filter((b) => b.t === "ex") as { title: string }[];
console.log("textbook solved".padEnd(26), QC9_NCERT_SOLVED.length, " note topics", topics.length);
expect("Solved examples in notes", examples.length, 55);
examples.forEach((e, i) => { if (e.title !== `Solved example ${i + 1}`) fail(`example ${i + 1} is titled ${e.title}`); });

const spread = (name: string, qs: { correctAnswer: number }[]) => {
  const c = [0, 0, 0, 0]; qs.forEach((q) => c[q.correctAnswer]++);
  console.log(name.padEnd(26), "right answer at A B C D:", c.join(" "));
};
spread("MCQ", QC9_MCQS); spread("Self assessment", QC9_SELF_ASSESSMENT);

const all: Record<string, unknown> = { QC9_NCERT_SOLVED, QC9_MCQS, QC9_ASSERTION_REASON, QC9_VERY_SHORT, QC9_SHORT, QC9_LONG, QC9_COMPETENCY, QC9_SELF_ASSESSMENT, topics };
for (const [name, set] of Object.entries(all)) {
  const t = JSON.stringify(set);
  if (/\bAI\b/.test(t)) fail(`${name} says AI`);
  if (/[—–]/.test(t)) fail(`${name} has a dash`);
  if (/undefined|NaN/.test(t)) fail(`${name} has undefined or NaN`);
  const slashes = t.match(/\//g);
  if (slashes) fail(`${name} has ${slashes.length} slash(es)`);
  if (name !== "topics" && /_\{|\^\{/.test(t)) fail(`${name} has raw subscript markup`);
}
for (const [name, qs] of Object.entries({ QC9_MCQS, QC9_SELF_ASSESSMENT }) as [string, any[]][]) {
  qs.forEach((q) => {
    if (q.options.length !== 4 || new Set(q.options).size !== 4 || q.options.some((o: string) => !o)) fail(`${name} #${q.id} options`);
    if (!(q.correctAnswer >= 0 && q.correctAnswer < 4)) fail(`${name} #${q.id} correctAnswer`);
    if (!q.explanation || q.explanation.length < 10) fail(`${name} #${q.id} explanation`);
  });
  if (new Set(qs.map((q) => q.question)).size !== qs.length) fail(`${name} repeats a question`);
}
for (const q of QC9_COMPETENCY) {
  if (q.subQuestions.length !== 4) fail(`competency #${q.id} has ${q.subQuestions.length} parts`);
  for (const s of q.subQuestions) if (s.options && (s.correctIndex === undefined || s.options.length !== 4 || new Set(s.options).size !== 4)) fail(`competency #${q.id} option part`);
}
let figs = 0;
const check = (id: string, where: string) => { figs++; if (!QC_DIAGRAMS[id]) fail(`${where}: no diagram ${id}`); };
for (const [name, set] of Object.entries(all)) if (name !== "topics") for (const q of set as any[]) if (q.diagram) check(q.diagram, name);
for (const t of topics) for (const b of t.blocks) { if (b.t === "dia") check(b.id, t.id); if (b.t === "dias") b.ids.forEach((i) => check(i, t.id)); }
console.log("diagrams used".padEnd(26), figs);
console.log(bad ? `${bad} problem(s)` : "all checks pass");
process.exit(bad ? 1 : 0);
