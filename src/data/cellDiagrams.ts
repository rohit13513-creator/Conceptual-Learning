import { SceneBuilder, type Scene } from "../components/sceneKit";
import { box, LBLUE, BLUE, LTEAL, TEAL, LGREEN, GREEN, LORANGE, ORANGE, LPURPLE, PURPLE, LRED, RED, LYELLOW } from "./harmKit";

// Pictures for Class IX "Cell: The Building Block of Life" (NCERT Exploration, Chapter 2). The figures are the ones in the teacher's notes; names are part of each figure, beside the drawing.

const FIGS: [number, number, number, string][] = [
  [1,751,350,"Amoeba, a unicellular organism"],
  [2,1258,427,"A cell in three kinds of solution"],
  [3,1129,228,"The fluid mosaic model of the cell membrane"],
  [4,959,431,"Rhoeo leaf peel cells in water and in sugar solution"],
  [5,734,961,"Bacterial, plant and animal cells"],
  [6,439,365,"A plant cell in detail"],
  [7,774,842,"Nucleus, mitochondrion and chloroplast"],
  [8,564,330,"Golgi apparatus"],
  [10,720,406,"Structure of a mitochondrion"],
  [11,619,459,"Types of plastids"],
  [12,1249,511,"Mitosis and meiosis"],
  [13,609,386,"The two divisions of meiosis"],
];
const picture = ([n, w, h, title]: [number, number, number, string]) => (): Scene => {
  const no = String(n).padStart(2, "0");
  return { w, h, items: [{ k: "image", href: `/diagrams/cell9/fig${no}.webp`, w, h }], caption: title };
};

// the path of a protein, top to bottom, so it can be read on a phone
function proteinPath(): Scene {
  const sb = new SceneBuilder(420, 430);
  const steps: [string, string, string][] = [["Ribosomes on the rough ER make proteins", LBLUE, BLUE], ["The ER carries them", LTEAL, TEAL], ["The Golgi apparatus changes and packs them", LPURPLE, PURPLE], ["Vesicles carry them", LORANGE, ORANGE], ["Cell membrane: sent out or used", LRED, RED]];
  steps.forEach(([text, fill, stroke], i) => {
    const y = 10 + i * 88;
    box(sb, 40, y, 340, 50, [text], { fill, stroke, size: 13 });
    if (i < steps.length - 1) sb.arrow(210, y + 54, 210, y + 84, { stroke });
  });
  return sb.build();
}

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["The cell","unit of life"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Study", ["Microscopes, resolution","Cell theory"], LBLUE, BLUE],
    [380, 24, "Boundary", ["Membrane, osmosis","Cell wall"], LORANGE, ORANGE],
    [740, 24, "Cell types", ["Prokaryotic","Eukaryotic"], LPURPLE, PURPLE],
    [20, 370, "Organelles", ["Nucleus, ER, Golgi","Mitochondria, plastids"], LTEAL, TEAL],
    [380, 370, "Division", ["Mitosis: growth, repair","Meiosis: gametes"], LGREEN, GREEN],
    [740, 370, "Cell life", ["Contact inhibition","Cell death, cancer"], LRED, RED],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const CELL_DIAGRAMS: Record<string, () => Scene> = {
  ...Object.fromEntries(FIGS.map((f) => [`cell_fig${String(f[0]).padStart(2, "0")}`, picture(f)])),
  cell_path: proteinPath,
  cell_mindmap: mindMap,
};
