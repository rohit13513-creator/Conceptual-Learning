import React from "react";
import { createPortal } from "react-dom";
import { mt } from "./MathText";
import { Scene, Item, parseMarkup } from "./sceneKit";

// Draws a Scene (see sceneKit.ts). Every figure sits on a white card so it reads well in light and dark themes.

// a label with a division in it: SVG text cannot stack, so it is laid out as page text centred on the same line
const FracTxt: React.FC<{ it: Extract<Item, { k: "text" }> }> = ({ it }) => {
  const w = 900, h = it.size * 3.2;
  const x = it.anchor === "middle" ? it.x - w / 2 : it.anchor === "end" ? it.x - w : it.x;
  return (
    <foreignObject x={x} y={it.y - it.size * 0.35 - h / 2} width={w} height={h} style={{ overflow: "visible", pointerEvents: "none" }}>
      <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: it.anchor === "middle" ? "center" : it.anchor === "end" ? "flex-end" : "flex-start", whiteSpace: "nowrap", lineHeight: 1.05, fontSize: it.size, fontWeight: it.bold ? 700 : 500, fontStyle: it.italic ? "italic" : undefined, fontFamily: "Inter, Arial, sans-serif", color: it.fill }}>
        <span style={{ color: it.fill }}>{mt(it.t, (piece, at) => parseMarkup(piece).map((g, i) => (g.kind === "sub" ? <sub key={at + i}>{g.s}</sub> : g.kind === "sup" ? <sup key={at + i}>{g.s}</sup> : <React.Fragment key={at + i}>{g.s}</React.Fragment>)))}</span>
      </div>
    </foreignObject>
  );
};

const Txt: React.FC<{ it: Extract<Item, { k: "text" }> }> = ({ it }) => {
  if (it.t.includes("÷") || it.t.includes("⟦") || it.t.includes("⟮")) return <FracTxt it={it} />;
  const segs = parseMarkup(it.t);
  const kids: React.ReactNode[] = [];
  let shift = 0;
  segs.forEach((g, i) => {
    const want = g.kind === "sub" ? it.size * 0.28 : g.kind === "sup" ? -it.size * 0.42 : 0;
    kids.push(<tspan key={i} dy={want - shift} fontSize={g.kind === "n" ? undefined : it.size * 0.7}>{g.s}</tspan>);
    shift = want;
  });
  return <text x={it.x} y={it.y} fontSize={it.size} fontWeight={it.bold ? 700 : 500} fill={it.fill} textAnchor={it.anchor} fontStyle={it.italic ? "italic" : undefined} fontFamily="Inter, Arial, sans-serif">{kids}</text>;
};

// A picture from the teacher's notes. Its labels are small on a phone, so a tap opens it large; there it can be
// scrolled sideways and up and down.
const PictureFigure: React.FC<{ it: Extract<Item, { k: "image" }>; caption?: string }> = ({ it, caption }) => {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  // wide pictures may use the whole text column; tall ones are narrowed so that they are not taller than the screen
  const width = Math.round(Math.min(760, it.w, (520 * it.w) / it.h)) + 18;
  return (
    <figure className="m-0 inline-block bg-white rounded-xl border border-slate-200 p-2" style={{ maxWidth: Math.max(width, 260), width: "100%" }}>
      <button type="button" onClick={() => setOpen(true)} className="block w-full cursor-zoom-in" aria-label={`Open the picture large: ${caption || "Diagram"}`}>
        <img src={it.href} alt={caption || "Diagram"} width={it.w} height={it.h} loading="lazy" className="block mx-auto h-auto" style={{ width: "100%", maxWidth: width - 18 }} />
      </button>
      {caption && <figcaption className="text-center text-[12.5px] font-bold mt-1" style={{ color: "#475569" }}>{caption}</figcaption>}
      <p className="text-center text-[11px] font-semibold md:hidden" style={{ color: "#64748b" }}>Tap the picture to enlarge</p>
      {open && createPortal(
        <div className="fixed inset-0 z-[1000] bg-black/90 overflow-auto" onClick={() => setOpen(false)} role="dialog" aria-label={caption || "Diagram"}>
          <button type="button" onClick={() => setOpen(false)} className="fixed top-3 right-3 px-4 py-2 rounded-lg bg-white text-slate-900 text-sm font-black cursor-pointer shadow-lg">Close</button>
          <div className="min-h-full w-max min-w-full flex items-center justify-center p-3 pt-16">
            <img src={it.href} alt={caption || "Diagram"} onClick={(e) => e.stopPropagation()} className="block h-auto bg-white rounded-lg p-2" style={{ width: `min(${Math.max(it.w, 340)}px, max(720px, 94vw))`, maxWidth: "none" }} />
          </div>
        </div>,
        document.body,
      )}
    </figure>
  );
};

export const SceneFigure: React.FC<{ scene: Scene; max?: number }> = ({ scene, max = 460 }) => {
  const picture = scene.items.find((i): i is Extract<Item, { k: "image" }> => i.k === "image");
  if (picture) return <PictureFigure it={picture} caption={scene.caption} />;
  return (
  <figure className="m-0 inline-block bg-white rounded-xl border border-slate-200 p-2" style={{ maxWidth: Math.min(max, scene.w * 1.25 + 18), width: "100%" }}>
    <svg viewBox={`0 0 ${scene.w} ${scene.h}`} width="100%" style={{ display: "block", background: "#ffffff" }} role="img" aria-label={scene.caption || "Diagram"}>
      {scene.items.map((it, i) => {
        switch (it.k) {
          case "line": return <line key={i} x1={it.x1} y1={it.y1} x2={it.x2} y2={it.y2} stroke={it.stroke} strokeWidth={it.sw} strokeDasharray={it.dash} strokeLinecap="round" />;
          case "rect": return <rect key={i} x={it.x} y={it.y} width={it.w} height={it.h} rx={it.rx} fill={it.fill} stroke={it.stroke} strokeWidth={it.sw} strokeDasharray={it.dash} />;
          case "circle": return <circle key={i} cx={it.cx} cy={it.cy} r={it.r} fill={it.fill} stroke={it.stroke} strokeWidth={it.sw} strokeDasharray={it.dash} />;
          case "ellipse": return <ellipse key={i} cx={it.cx} cy={it.cy} rx={it.rx} ry={it.ry} fill={it.fill} stroke={it.stroke} strokeWidth={it.sw} />;
          case "poly": return it.close === false
            ? <polyline key={i} points={it.pts.map((p) => p.join(",")).join(" ")} fill={it.fill} stroke={it.stroke} strokeWidth={it.sw} strokeDasharray={it.dash} strokeLinejoin="round" />
            : <polygon key={i} points={it.pts.map((p) => p.join(",")).join(" ")} fill={it.fill} stroke={it.stroke} strokeWidth={it.sw} strokeDasharray={it.dash} strokeLinejoin="round" />;
          case "path": return <path key={i} d={it.d} fill={it.fill} stroke={it.stroke} strokeWidth={it.sw} strokeDasharray={it.dash} strokeLinecap="round" />;
          case "text": return <Txt key={i} it={it} />;
          case "image": return null;
          case "mover": return <circle key={i} r={it.r} fill={it.fill} stroke="#ffffff" strokeWidth={1}><animateMotion dur={`${it.dur}s`} begin={`-${it.delay}s`} repeatCount="indefinite" path={it.d} /></circle>;
        }
      })}
    </svg>
    {scene.caption && <figcaption className="text-center text-[12.5px] font-bold mt-1" style={{ color: "#475569" }}>{mt(scene.caption)}</figcaption>}
  </figure>
  );
};
