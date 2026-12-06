import React from "react";
import { splitFractions, type Seg } from "../utils/fractions";

// Draws study text with every division as a stacked fraction (see utils/fractions.ts).
// `fmt` formats the ordinary pieces (powers, subscripts), for screens that have their own formatting.
type Fmt = (piece: string, key: string) => React.ReactNode;
// a power written as ^{..} is raised (the Class VIII chapter "Power Play" has letters and sums as exponents)
export const powers: Fmt = (piece, key) => (piece.includes("^{")
  ? piece.split(/\^\{([^{}]*)\}/).map((s, i) => (i % 2 ? <sup key={key + "p" + i}>{s}</sup> : s))
  : piece);
const plain: Fmt = powers;

// punctuation and brackets that must not be left alone at the start or end of a line
const AFTER = /^[.,;:!?)\]%°]+/;
const BEFORE = /[(\[]+$/;

function draw(segs: Seg[], fmt: Fmt, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const text = segs.map((x) => (typeof x === "string" ? x : null));
  segs.forEach((x, i) => {
    const k = key + i;
    if (typeof x === "string") {
      const rest = text[i] as string;
      if (rest) out.push(<React.Fragment key={k}>{fmt(rest, k)}</React.Fragment>);
      return;
    }
    let open = "", close = "";
    const prev = text[i - 1], next = text[i + 1];
    if (prev) { const m = BEFORE.exec(prev); if (m) { open = m[0]; text[i - 1] = prev.slice(0, -open.length); const last = out.pop(); if (last !== undefined) out.push(<React.Fragment key={key + (i - 1)}>{fmt(text[i - 1] as string, key + (i - 1))}</React.Fragment>); } }
    if (next) { const m = AFTER.exec(next); if (m) { close = m[0]; text[i + 1] = next.slice(close.length); } }
    const frac = (
      <span key={k + "f"} className="inline-flex flex-col items-center align-middle text-center mx-0.5 my-0.5 leading-tight text-[0.92em] max-w-full">
        <span className="border-b border-current px-1 pb-px self-stretch">{draw(x.n, fmt, k + "n")}</span>
        <span className="px-1 pt-px">{draw(x.d, fmt, k + "d")}</span>
      </span>
    );
    out.push(open || close ? <span key={k} className="whitespace-nowrap">{open}{frac}{close}</span> : <React.Fragment key={k}>{frac}</React.Fragment>);
  });
  return out;
}

// An isotope is written ⟮mass number¦atomic number⟯ just before the symbol, e.g. "⟮24¦12⟯Mg". The mass number is drawn
// directly over the atomic number, a little above the symbol, both close against it.
const NUCLIDE = /⟮([^¦⟯]*)¦([^⟯]*)⟯([A-Za-z]{0,3})/g;
function withNuclides(fmt: Fmt): Fmt {
  return (piece, key) => {
    if (!piece.includes("⟮")) return fmt(piece, key);
    const out: React.ReactNode[] = [];
    let last = 0;
    for (const m of piece.matchAll(NUCLIDE)) {
      if (m.index > last) out.push(<React.Fragment key={key + "a" + m.index}>{fmt(piece.slice(last, m.index), key + "a" + m.index)}</React.Fragment>);
      out.push(
        <span key={key + "n" + m.index} className="whitespace-nowrap">
          <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-end", verticalAlign: "middle", fontSize: "0.64em", lineHeight: 1, marginRight: "0.08em", color: "inherit" }}>
            <span style={{ color: "inherit" }}>{m[1] || " "}</span>
            <span style={{ color: "inherit" }}>{m[2] || " "}</span>
          </span>
          {m[3]}
        </span>,
      );
      last = m.index + m[0].length;
    }
    if (last < piece.length) out.push(<React.Fragment key={key + "z"}>{fmt(piece.slice(last), key + "z")}</React.Fragment>);
    return out;
  };
}

export function mt(text: React.ReactNode, fmt: Fmt = plain): React.ReactNode {
  if (typeof text !== "string") return text;
  const f = withNuclides(fmt);
  if (!text.includes("÷") && !text.includes("⟦")) return f(text, "t");
  return draw(splitFractions(text), f, "f");
}
