import React from "react";
import { splitFractions, type Seg } from "../utils/fractions";

// Draws study text with every division as a stacked fraction (see utils/fractions.ts).
// `fmt` formats the ordinary pieces (powers, subscripts), for screens that have their own formatting.
type Fmt = (piece: string, key: string) => React.ReactNode;
const plain: Fmt = (piece) => piece;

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

export function mt(text: React.ReactNode, fmt: Fmt = plain): React.ReactNode {
  if (typeof text !== "string") return text;
  if (!text.includes("÷") && !text.includes("⟦")) return fmt(text, "t");
  return draw(splitFractions(text), fmt, "f");
}
