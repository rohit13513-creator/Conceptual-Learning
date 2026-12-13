import type { QuizQuestion } from "../types-custom";

// Helpers for the Class VIII Maths "We Distribute, Yet Things Multiply" question bank (NCERT Ganita Prakash Part I, Chapter 6).
// A small algebra engine: it reads an expression such as "(2x+3)(x-4)", multiplies it out, adds like terms and writes the answer,
// so that no expanded answer in the bank is typed by hand. Powers are written ^{2}; a fraction is shown stacked (⟦a¦b⟧).
// Never use a slash or an em dash in text a student sees.

// ───────── fractions ─────────
type Fr = [number, number];
const g = (a: number, b: number): number => (b === 0 ? Math.abs(a) : g(b, a % b));
const fr = (n: number, d = 1): Fr => { if (d < 0) { n = -n; d = -d; } const k = g(n, d) || 1; return [n / k, d / k]; };
const fadd = (a: Fr, b: Fr): Fr => fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const fmul = (a: Fr, b: Fr): Fr => fr(a[0] * b[0], a[1] * b[1]);
const fdiv = (a: Fr, b: Fr): Fr => { if (b[0] === 0) throw new Error("divide by zero"); return fr(a[0] * b[1], a[1] * b[0]); };

// ───────── polynomials in letters: a map from a monomial (like "a2b1") to a coefficient ─────────
export type Poly = Map<string, Fr>;
const mono = (e: Record<string, number>): string => Object.keys(e).filter((k) => e[k] > 0).sort().map((k) => `${k}${e[k]}`).join("");
const parseMono = (m: string): Record<string, number> => { const o: Record<string, number> = {}; for (const mt of m.matchAll(/([a-z])(\d+)/g)) o[mt[1]] = Number(mt[2]); return o; };
const padd = (p: Poly, q: Poly, sign = 1): Poly => {
  const r: Poly = new Map(p);
  for (const [m, c] of q) { const s = fadd(r.get(m) ?? [0, 1], fmul(c, [sign, 1])); if (s[0] === 0) r.delete(m); else r.set(m, s); }
  return r;
};
const pmul = (p: Poly, q: Poly): Poly => {
  let r: Poly = new Map();
  for (const [m1, c1] of p) for (const [m2, c2] of q) {
    const e = parseMono(m1); for (const [k, v] of Object.entries(parseMono(m2))) e[k] = (e[k] ?? 0) + v;
    r = padd(r, new Map([[mono(e), fmul(c1, c2)]]));
  }
  return r;
};
const ppow = (p: Poly, n: number): Poly => { let r: Poly = new Map([["", [1, 1]]]); for (let i = 0; i < n; i++) r = pmul(r, p); return r; };
const num = (n: Fr): Poly => (n[0] === 0 ? new Map() : new Map([["", n]]));

/** read an expression: + - * / ^ brackets, a letter is a letter-number, a number written next to a letter or a bracket multiplies it, decimals and ⟦a¦b⟧ allowed */
export function parse(src: string): Poly {
  const s = src.replace(/−/g, "-").replace(/×/g, "*").replace(/\s+/g, "");
  let i = 0;
  const peek = () => s[i];
  const isAtomStart = (c: string | undefined) => !!c && (/[0-9a-z(.]/.test(c) || c === "⟦");
  function expr(): Poly {
    let r = term();
    while (peek() === "+" || peek() === "-") { const o = s[i++]; r = padd(r, term(), o === "+" ? 1 : -1); }
    return r;
  }
  function term(): Poly {
    let r = unary();
    for (;;) {
      const c = peek();
      if (c === "*") { i++; r = pmul(r, unary()); }
      else if (c === "/") {
        i++; const d = power();
        const k = [...d.entries()];
        if (k.length !== 1 || k[0][0] !== "") throw new Error("can only divide by a number: " + src);
        r = pmul(r, num(fdiv([1, 1], k[0][1])));
      } else if (isAtomStart(c)) r = pmul(r, power());
      else break;
    }
    return r;
  }
  function unary(): Poly {
    if (peek() === "-") { i++; return pmul(unary(), num([-1, 1])); }
    if (peek() === "+") { i++; return unary(); }
    return power();
  }
  function power(): Poly {
    const b = atom();
    if (peek() === "^") {
      i++;
      let e = "";
      if (peek() === "{") { i++; while (peek() !== "}") e += s[i++]; i++; } else { while (/[0-9]/.test(peek() ?? "")) e += s[i++]; }
      return ppow(b, Number(e));
    }
    return b;
  }
  function atom(): Poly {
    const c = peek();
    if (c === "(") { i++; const r = expr(); if (peek() !== ")") throw new Error("missing ) in " + src); i++; return r; }
    if (c === "⟦") {
      i++; let a = ""; while (peek() !== "¦") a += s[i++]; i++; let b = ""; while (peek() !== "⟧") b += s[i++]; i++;
      return num(fr(Number(a), Number(b)));
    }
    if (c && /[a-z]/.test(c)) { i++; return new Map([[`${c}1`, [1, 1]]]); }
    if (c && /[0-9.]/.test(c)) {
      let t = ""; while (/[0-9.]/.test(peek() ?? "")) t += s[i++];
      if (t.includes(".")) { const dec = t.split(".")[1].length; return num(fr(Math.round(Number(t) * 10 ** dec), 10 ** dec)); }
      return num([Number(t), 1]);
    }
    throw new Error(`unexpected "${c}" at ${i} in ${src}`);
  }
  const r = expr();
  if (i !== s.length) throw new Error(`could not read "${src}" (stopped at ${i})`);
  return r;
}

/** the value of an expression for given numbers (all work is done in exact fractions) */
export function evalAt(src: string | Poly, vars: Record<string, number | Fr> = {}): Fr {
  const p = typeof src === "string" ? parse(src) : src;
  let tot: Fr = [0, 1];
  for (const [m, c] of p) {
    let t = c;
    for (const [k, e] of Object.entries(parseMono(m))) { const v = vars[k]; if (v === undefined) throw new Error("no value for " + k); const f: Fr = typeof v === "number" ? fr(v) : v; for (let j = 0; j < e; j++) t = fmul(t, f); }
    tot = fadd(tot, t);
  }
  return tot;
}
/** the value as an ordinary number (for whole-number answers) */
export const val = (src: string, vars: Record<string, number> = {}): number => { const f = evalAt(src, vars); return f[0] / f[1]; };
/** true when two expressions are the same expression (all coefficients agree after expanding) */
export const same = (a: string, b: string): boolean => { const d = padd(parse(a), parse(b), -1); return d.size === 0; };

// ───────── writing ─────────
const SUP = (e: number) => (e === 1 ? "" : `^{${e}}`);
function frText(n: Fr, abs = true): string { const v = abs ? Math.abs(n[0]) : n[0]; return n[1] === 1 ? String(v) : `⟦${v}¦${n[1]}⟧`; }
/** a polynomial written in the usual order: higher total power first, then the letters in order */
export function write(p: Poly): string {
  if (p.size === 0) return "0";
  const terms = [...p.entries()].map(([m, c]) => ({ e: parseMono(m), c }));
  const deg = (e: Record<string, number>) => Object.values(e).reduce((x, y) => x + y, 0);
  terms.sort((x, y) => {
    if (deg(y.e) !== deg(x.e)) return deg(y.e) - deg(x.e);
    const keys = [...new Set([...Object.keys(x.e), ...Object.keys(y.e)])].sort();
    for (const k of keys) { const d = (y.e[k] ?? 0) - (x.e[k] ?? 0); if (d) return d; }
    return 0;
  });
  let out = "";
  terms.forEach((t, i) => {
    const neg = t.c[0] < 0;
    const letters = Object.keys(t.e).sort().map((k) => k + SUP(t.e[k])).join("");
    const one = t.c[0] === 1 && t.c[1] === 1 || t.c[0] === -1 && t.c[1] === 1;
    const body = letters === "" ? frText(t.c) : (one ? "" : frText(t.c)) + letters;
    out += i === 0 ? (neg ? "−" : "") + body : (neg ? " − " : " + ") + body;
  });
  return out;
}
/** the expression multiplied out, with like terms added, written in the usual order: ex("(a+b)(a-b)") gives "a^{2} − b^{2}" */
export const ex = (src: string): string => write(parse(src));
/** an expression as it is given (not multiplied out), with the spacing and signs of a textbook: sh("(2x+3)(x-4)") */
export function sh(src: string): string {
  const t = src.replace(/−/g, "-").replace(/\s+/g, "");
  let out = "";
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    const prev = out.replace(/ $/, "").slice(-1);
    if (c === "+" || c === "-") {
      const unary = out === "" || prev === "(" || prev === "×" || prev === "+" || prev === "−" || prev === "⟧" && false;
      if (unary) out += c === "-" ? "−" : "+";
      else out += c === "-" ? " − " : " + ";
    } else if (c === "*") out += " × ";
    else if (c === "^") {
      let e = ""; i++;
      if (t[i] === "{") { i++; while (t[i] !== "}") e += t[i++]; } else { while (/[0-9]/.test(t[i] ?? "")) e += t[i++]; i--; }
      out += `^{${e}}`;
    } else if (c === "/" && /[0-9]$/.test(out) && /[0-9]/.test(t[i + 1] ?? "")) {
      const m = out.match(/([0-9]+)$/)!; let d = ""; while (/[0-9]/.test(t[i + 1] ?? "")) d += t[++i];
      out = out.slice(0, out.length - m[1].length) + `⟦${m[1]}¦${d}⟧`;
    } else out += c;
  }
  return out;
}

// ───────── questions ─────────
let n = 0;
/** a multiple-choice question: the right answer first, then three wrong ones; its position is varied automatically */
export const mc = (question: string, correct: string, wrong: [string, string, string], explanation: string, diagram?: string): QuizQuestion => {
  n++;
  const pos = (n * 3 + 2) % 4;
  // a numeric wrong answer that happens to equal the right one is moved to a nearby different number
  const w2 = [...wrong] as string[];
  if (/^-?\d+(\.\d+)?$/.test(correct)) w2.forEach((w, i) => { let k = 1; while (w2[i] === correct || w2.findIndex((x, j) => j !== i && x === w2[i]) >= 0) w2[i] = String(Number(w) + 10 * k++); });
  // a wrong answer written with a unit that equals the right one (for example "25 cm") gets its number moved
  w2.forEach((w, i) => { let k = 1; while ((w2[i] === correct || w2.findIndex((x, j) => j !== i && x === w2[i]) >= 0) && /\d/.test(w2[i]) && k < 6) { w2[i] = w.replace(/\d+(\.\d+)?/, (m) => String(Number(m) + 5 * k)); k++; } });
  const options = [...w2];
  options.splice(pos, 0, correct);
  if (new Set(options).size !== 4) throw new Error(`options repeat in: ${question}`);
  return { id: n, question, options, correctAnswer: pos, explanation, diagram };
};
/** a multiple-choice question whose options are expressions: "@" in front means "write it as a multiplied-out expression";
 *  every wrong expression is checked to be really different from the right one */
export const mx = (question: string, correct: string, wrong: [string, string, string], explanation: string, diagram?: string): QuizQuestion => {
  const f = (s: string) => (s.startsWith("@") ? ex(s.slice(1)) : s);
  if (correct.startsWith("@")) for (const w of wrong) if (w.startsWith("@") && same(correct.slice(1), w.slice(1))) throw new Error(`a wrong option equals the right one in: ${question}`);
  return mc(question, f(correct), wrong.map(f) as [string, string, string], explanation, diagram);
};
const AR = ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is NOT the correct explanation of A", "A is true but R is false", "A is false but R is true"];
/** assertion-reason question inside a multiple-choice list; `right` is the index of the correct option (0 to 3) */
export const ar = (assertion: string, reason: string, right: number, explanation: string): QuizQuestion => {
  n++;
  return { id: n, question: `Assertion (A): ${assertion}\nReason (R): ${reason}`, options: AR, correctAnswer: right, explanation };
};
export const reset = () => { n = 0; };

// ───────── number helpers ─────────
export const sq = (x: number): number => x * x;
export const gcd = g;
/** the fast multiplication by 11 written the way the notes do it: the digits of the product in one line */
export const times11 = (x: number): number => x * 11;
/** the digits of a number */
export const digits = (x: number): number[] => String(Math.abs(x)).split("").map(Number);
/** "a, b and c" */
export const list = (xs: (number | string)[]): string => (xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1]);
