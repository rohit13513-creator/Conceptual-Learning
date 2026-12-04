// Rohit's rule for all study material: a division is shown as a stacked fraction, never with the divide sign.
// splitFractions() turns "R = ρ l ÷ A" into ["R = ", { n: ["ρ l"], d: ["A"] }]. The screens draw it with <MathText>.
//
// How the two sides are found:
//   right side (denominator): the one number, letter, word or bracket that follows the sign;
//   left side (numerator): the one before it, plus whatever is joined to it by × (a × b ÷ c) or written
//   beside it as a product or a quantity with its unit (I R ÷ 2, 10 mL ÷ 10). One outer bracket is dropped.
// Where a side is a phrase of several words, write it as ⟦change in velocity¦time taken⟧ in the data.
// Checked over all the data by scripts/check-fractions.mts.

export type Frac = { n: Seg[]; d: Seg[] };
export type Seg = string | Frac;

type Node =
  | { k: "atom"; s: string }
  | { k: "space"; s: string }
  | { k: "op"; s: string }
  | { k: "group"; open: string; close: string; kids: Node[] }
  | { k: "frac"; n: Node[]; d: Node[] };

const OPEN: Record<string, string> = { "(": ")", "[": "]", "⟦": "⟧", "{": "}" };
const CLOSE = new Set(Object.values(OPEN));
const OPS = new Set(["=", "≈", "≠", "≃", "≅", "≡", "<", ">", "≤", "≥", "+", "−", "–", "—", "±", "∓", "→", "←", "↔", "⇒", "⇔", "∝", "×", "÷", "·", "∴", "∵", "|", "¦", '"', "“", "”", "*", "…"]);
// words that never belong to a mathematical side
const STOP = new Set(("a an and are as at be by do for from get gets give gives got has have he if in into is it its no not now of on or out so " +
  "that the then this to up use uses we with is. per find take put add each both here when where which since because hence thus also " +
  "than plus minus times divide divided multiply sign signs symbol using only first next last").split(" "));
const UNITS = new Set(["m", "cm", "mm", "km", "s", "ms", "h", "min", "g", "kg", "mg", "L", "mL", "ml", "N", "J", "kJ", "W", "kW", "V", "A", "mA", "C", "Ω", "Pa", "Hz", "K", "mol", "T", "°C", "units", "rupees", "paise", "hour", "hours", "minutes", "seconds", "days"]);
// HCF (6, 72) and the like are one quantity even with a space before the bracket
const NAMED = new Set(["HCF", "LCM", "gcd", "lcm", "hcf"]);
// a power, index or degree sign written right after a bracket belongs to it
const isTail = (x?: Node) => !!x && x.k === "atom" && /^([\^_]|[²³⁴⁵ⁿ₀₁₂₃₄°%′])/.test(x.s);

function tokenize(s: string): Node[] {
  const out: Node[] = [];
  let i = 0;
  let atom = "";
  const flush = () => { if (atom) { out.push({ k: "atom", s: atom }); atom = ""; } };
  while (i < s.length) {
    const c = s[i];
    // a sub or superscript written as _{...} or ^{...} belongs to the letter before it
    if ((c === "_" || c === "^") && s[i + 1] === "{") {
      const end = s.indexOf("}", i + 2);
      if (end > 0) { atom += s.slice(i, end + 1); i = end + 1; continue; }
    }
    // ^-1, ^−7 and ^(n) stay with their base
    if (c === "^" && (s[i + 1] === "-" || s[i + 1] === "−")) { atom += s.slice(i, i + 2); i += 2; continue; }
    if (c === " " || c === "\n" || c === "\t" || c === " " || c === " ") {
      flush();
      let j = i;
      while (j < s.length && /\s/.test(s[j])) j++;
      out.push({ k: "space", s: s.slice(i, j) });
      i = j;
      continue;
    }
    if (c === "*" && s[i + 1] === "*") { flush(); out.push({ k: "op", s: "**" }); i += 2; continue; }
    if (c in OPEN || CLOSE.has(c)) { flush(); out.push({ k: "op", s: c }); i++; continue; }
    if (OPS.has(c)) { flush(); out.push({ k: "op", s: c }); i++; continue; }
    // full stop, comma and friends end a side, unless they sit inside a number (2.5 and 9,99,720)
    if (".,;:?!".includes(c)) {
      const inNumber = (c === "." || c === ",") && /[0-9]/.test(s[i - 1] || "") && /[0-9]/.test(s[i + 1] || "");
      if (!inNumber) { flush(); out.push({ k: "op", s: c }); i++; continue; }
    }
    atom += c;
    i++;
  }
  flush();
  return out;
}

// brackets become groups; a bracket without its partner stays an ordinary sign
function tree(tokens: Node[]): Node[] {
  const stack: { open: string; kids: Node[] }[] = [{ open: "", kids: [] }];
  for (const t of tokens) {
    const top = () => stack[stack.length - 1];
    if (t.k === "op" && t.s in OPEN) { stack.push({ open: t.s, kids: [] }); continue; }
    if (t.k === "op" && CLOSE.has(t.s)) {
      if (stack.length > 1 && OPEN[top().open] === t.s) {
        const g = stack.pop()!;
        top().kids.push({ k: "group", open: g.open, close: t.s, kids: g.kids });
      } else top().kids.push(t);
      continue;
    }
    top().kids.push(t);
  }
  while (stack.length > 1) {
    const g = stack.pop()!;
    stack[stack.length - 1].kids.push({ k: "op", s: g.open }, ...g.kids);
  }
  return stack[0].kids;
}

const isFactor = (x?: Node) => !!x && (x.k === "atom" || x.k === "group" || x.k === "frac");
const bare = (x: Node) => (x.k === "atom" ? x.s.replace(/[_^]\{[^}]*\}/g, "").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ₀₁₂₃₄₅₆₇₈₉]/g, "") : "");
const isNumber = (x: Node) => x.k === "atom" && /^[₹$]?[0-9][0-9,.]*[°%]?(π)?$/.test(bare(x));
// a letter such as R, x, ρ, R1, AB, 2a, πr: short enough to be a symbol and not an ordinary word
const isSymbol = (x: Node) => {
  if (x.k !== "atom") return false;
  const b = bare(x);
  if (STOP.has(b.toLowerCase()) && b !== "A" && b !== "I") return false;
  return /^[0-9]*[A-Za-zΑ-ωΔ]{1,2}[0-9′']*[°]?$/.test(b) || /^[0-9]*[√π]/.test(b) || b === "";
};
const canBeSide = (x?: Node) => isFactor(x) && !(x!.k === "atom" && STOP.has(x!.s.toLowerCase()) && x!.s !== "a" && x!.s !== "A" && x!.s !== "I");

// does the thing on the left join the numerator that starts with `first`, with only a space between them?
function joins(left: Node, first: Node): boolean {
  if (first.k === "atom") {
    const b = bare(first);
    if (UNITS.has(b) && isNumber(left)) return true; // 10 mL
    if (!isSymbol(first)) return false;
    return isNumber(left) || isSymbol(left) || left.k === "frac"; // I R, ρ l, 2π r
  }
  // (i), (b) and (2) in front are list labels, not part of the sum
  const label = (g: Node) => g.k === "group" && g.kids.length === 1 && g.kids[0].k === "atom" && /^([ivx]+|[a-h]|[0-9])$/.test(g.kids[0].s);
  if (first.k === "group") return (left.k === "group" && !label(left)) || (left.k === "atom" && isSymbol(left));
  return false;
}

// takes the factor that ends at index i (a bracket together with the letter written against it, as in 7(x + 1) or 2√(...))
function factorStart(list: Node[], i: number): number {
  let j = i;
  for (;;) {
    if (isTail(list[j]) && j > 0 && isFactor(list[j - 1])) j--;
    else if (list[j].k === "group" && j > 0 && (list[j - 1].k === "atom" || list[j - 1].k === "group") && !STOP.has((list[j - 1] as any).s?.toLowerCase?.() ?? "")) j--;
    else if (list[j].k === "group" && j > 1 && list[j - 1].k === "space" && list[j - 2].k === "atom" && NAMED.has((list[j - 2] as any).s)) j -= 2;
    else return j;
  }
}

function convert(list: Node[]): Node[] {
  const nodes = list.map((x) => (x.k === "group" ? { ...x, kids: convert(x.kids) } : x));
  // ⟦top¦bottom⟧ written by hand
  for (let i = 0; i < nodes.length; i++) {
    const g = nodes[i];
    if (g.k === "group" && g.open === "⟦") {
      const bar = g.kids.findIndex((x) => x.k === "op" && x.s === "¦");
      if (bar >= 0) nodes[i] = { k: "frac", n: g.kids.slice(0, bar), d: g.kids.slice(bar + 1) };
    }
  }
  for (let at = 0; at < nodes.length; at++) {
    const x = nodes[at];
    if (x.k !== "op" || x.s !== "÷") continue;

    // right side
    let r = at + 1;
    if (nodes[r]?.k === "space") r++;
    const sign: Node[] = [];
    if (nodes[r]?.k === "op" && ((nodes[r] as any).s === "−" || (nodes[r] as any).s === "-")) { sign.push(nodes[r]); r++; }
    if (!canBeSide(nodes[r])) continue;
    let rEnd = r;
    while (nodes[rEnd].k !== "frac" && ((nodes[rEnd + 1]?.k === "group" && (nodes[rEnd + 1] as any).open !== "⟦") || (nodes[rEnd].k === "group" && isTail(nodes[rEnd + 1])))) rEnd++;
    if (nodes[r].k === "atom" && NAMED.has((nodes[r] as any).s) && nodes[rEnd + 1]?.k === "space" && nodes[rEnd + 2]?.k === "group") rEnd += 2;

    // left side
    let l = at - 1;
    if (nodes[l]?.k === "space") l--;
    if (!canBeSide(nodes[l])) continue;
    l = factorStart(nodes, l);
    for (;;) {
      let p = l - 1;
      const spaced = nodes[p]?.k === "space";
      if (spaced) p--;
      const prev = nodes[p];
      if (!prev) break;
      if (prev.k === "op" && (prev.s === "×" || prev.s === "·")) {
        let q = p - 1;
        if (nodes[q]?.k === "space") q--;
        if (!canBeSide(nodes[q])) break;
        l = factorStart(nodes, q);
        continue;
      }
      if (spaced && isFactor(prev) && joins(prev, nodes[l])) { l = factorStart(nodes, p); continue; }
      break;
    }

    const trimEnd = at - (nodes[at - 1]?.k === "space" ? 1 : 0);
    const unwrap = (side: Node[]) => (side.length === 1 && side[0].k === "group" && (side[0] as any).open === "(" ? (side[0] as any).kids as Node[] : side);
    const frac: Node = { k: "frac", n: unwrap(nodes.slice(l, trimEnd)), d: [...sign, ...unwrap(nodes.slice(r, rEnd + 1))] };
    nodes.splice(l, rEnd + 1 - l, frac);
    at = l;
  }
  return nodes;
}

function flatten(nodes: Node[], out: Seg[] = []): Seg[] {
  const push = (s: string) => { if (!s) return; if (typeof out[out.length - 1] === "string") out[out.length - 1] += s; else out.push(s); };
  for (const x of nodes) {
    if (x.k === "frac") out.push({ n: flatten(x.n), d: flatten(x.d) });
    else if (x.k === "group") { push(x.open); flatten(x.kids, out); push(x.close); }
    else push(x.s);
  }
  return out;
}

export function splitFractions(s: string): Seg[] {
  if (!s.includes("÷") && !s.includes("⟦")) return [s];
  return flatten(convert(tree(tokenize(s))));
}
