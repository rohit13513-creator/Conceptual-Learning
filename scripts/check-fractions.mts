// Runs the fraction rule over every study text in src/data and reports any divide sign it could not turn into a
// fraction. With --dump <file> it also writes every converted text, for reading through.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { splitFractions, type Seg } from "../src/utils/fractions";

const dataDir = path.resolve("src/data");
const show = (segs: Seg[]): string => segs.map((x) => (typeof x === "string" ? x : `⟨${show(x.n)}|${show(x.d)}⟩`)).join("");
const left = (segs: Seg[]): boolean => segs.some((x) => (typeof x === "string" ? x.includes("÷") : left(x.n) || left(x.d)));

const seen = new Set<unknown>();
const texts = new Map<string, string>(); // text -> where it was found
function walk(v: unknown, where: string) {
  if (typeof v === "string") { if (v.includes("÷") && !texts.has(v)) texts.set(v, where); return; }
  if (!v || typeof v !== "object" || seen.has(v)) return;
  seen.add(v);
  for (const [k, x] of Object.entries(v as Record<string, unknown>)) walk(x, where + "." + k);
}

const failed: string[] = [];
for (const f of fs.readdirSync(dataDir).filter((n) => n.endsWith(".ts"))) {
  try {
    const mod = await import(pathToFileURL(path.join(dataDir, f)).href);
    for (const [name, value] of Object.entries(mod)) walk(value, f.replace(/\.ts$/, "") + ":" + name);
  } catch (e: any) { failed.push(f + ": " + e.message.slice(0, 80)); }
}
// diagram drawings are functions: call them and read their labels
const { DIAGRAMS } = await import("../src/data/carbonDiagrams");
for (const [id, make] of Object.entries(DIAGRAMS)) walk((make as () => unknown)(), "diagram:" + id);

const rows = [...texts].map(([s, where]) => ({ s, where, out: splitFractions(s) }));
const unconverted = rows.filter((r) => left(r.out));
const dump = process.argv.indexOf("--dump");
if (dump > 0) fs.writeFileSync(process.argv[dump + 1], rows.map((r) => `${r.where} :: ${show(r.out).replace(/\n/g, "⏎")}`).join("\n"));
console.log(`texts with a divide sign ${rows.length} | still showing one ${unconverted.length} | files that could not load ${failed.length}`);
for (const f of failed) console.log("  load:", f);
for (const r of unconverted) console.log("  left:", r.where, "::", show(r.out).replace(/\n/g, "⏎").slice(0, 160));
