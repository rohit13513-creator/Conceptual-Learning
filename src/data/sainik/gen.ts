import type { QuizQuestion } from "../../types-custom";
import { u } from "../tri10Util";
import type { SkExample } from "./types";

// Builds the question bank and the self assessment of one topic from three levels: easy, medium and hard.
// Every level is a set of question families. The families take turns, so the same kind does not come in a row.
// A level of the Question Bank is the teacher's own questions first, filled up to 50 from the families. The Self
// Assessment takes the family questions that come next, so it never repeats the bank.

export interface Raw { q: string; a: string; w: string[]; e: string }
export const r = (q: string, a: string | number, w: (string | number)[], e: string): Raw => ({ q, a: String(a), w: w.map(String), e });

export const BANK_PER_LEVEL = 50;
export const SELF_PER_LEVEL = [17, 17, 16];

export const num = (v: number): string => (Math.round(v * 1000) / 1000).toLocaleString("en-IN", { maximumFractionDigits: 3 }).replace(/-/g, "−");

export function turns(families: Raw[][]): Raw[] {
  const out: Raw[] = [];
  const longest = Math.max(...families.map((f) => f.length));
  for (let i = 0; i < longest; i++) for (const f of families) if (f[i]) out.push(f[i]!);
  return out;
}

const hash = (s: string): number => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

export function finish(x: Raw, id: number): QuizQuestion {
  const wrong = [...new Set(x.w)].filter((o) => o !== x.a && o.trim() !== "").slice(0, 3);
  const options = [...wrong];
  const pos = (hash(x.q + x.a) >>> 5) % (wrong.length + 1);
  options.splice(pos, 0, x.a);
  return { id, question: u(x.q), options: options.map(u), correctAnswer: pos, explanation: u(x.e) };
}

export interface TopicSet { bank: QuizQuestion[]; self: QuizQuestion[]; sizes: number[] }

type Own = [Raw[], Raw[], Raw[]];

/** the multiple choice examples of the notes: those before `hardFrom` are shared by the easy and medium levels, the rest are hard */
export function fromNotes(list: SkExample[], hardFrom: number): Own {
  const raw = (e: SkExample) => r(e.q, e.opts![e.right!]!, e.opts!.filter((_o, i) => i !== e.right), e.sol.join(" "));
  const mcq = list.filter((e) => e.opts);
  const plain = mcq.filter((e) => e.n < hardFrom);
  const half = Math.ceil(plain.length / 2);
  return [plain.slice(0, half).map(raw), plain.slice(half).map(raw), mcq.filter((e) => e.n >= hardFrom).map(raw)];
}

const same = (s: string): string => s.replace(/\s+/g, "").toLowerCase();

export function assemble(levels: [Raw[][], Raw[][], Raw[][]], own: Own = [[], [], []]): TopicSet {
  const mine = new Set(own.flat().map((x) => same(x.q)));
  const flat = levels.map((l) => turns(l).filter((x) => !mine.has(same(x.q))));
  let id = 0;
  const bank = flat.flatMap((l, i) => [...own[i]!, ...l.slice(0, BANK_PER_LEVEL - own[i]!.length)]).map((x) => finish(x, ++id));
  id = 0;
  const self = flat.flatMap((l, i) => l.slice(BANK_PER_LEVEL - own[i]!.length).slice(0, SELF_PER_LEVEL[i]!)).map((x) => finish(x, ++id));
  return { bank, self, sizes: flat.map((l, i) => l.length + own[i]!.length) };
}
