import { SceneBuilder, type Scene } from "../components/sceneKit";
import { box, LBLUE, BLUE, LTEAL, TEAL, LGREEN, GREEN, LORANGE, ORANGE, LPURPLE, PURPLE, LRED, RED, LYELLOW } from "./harmKit";

// Pictures for Class IX "Tissues in Action" (NCERT Exploration, Chapter 3). The figures are the ones in the teacher's notes; names are part of each figure, beside the drawing.

const FIGS: [number, number, number, string][] = [
  [1,523,597,"Where the meristems lie in a plant"],
  [2,844,1178,"Growth of onion roots, and of a teak tree"],
  [3,1240,351,"The three simple permanent tissues"],
  [4,570,376,"Where the tissues lie in a dicot stem"],
  [5,309,194,"Cork cells below the epidermis"],
  [6,1115,569,"Parts of xylem and phloem"],
  [7,1235,540,"The four parts of xylem"],
  [8,1400,868,"A section of phloem"],
  [9,930,602,"Epithelial tissues"],
  [10,1400,473,"Areolar tissue"],
  [11,771,379,"Adipose tissue"],
  [12,1260,1417,"Tendon and ligament at the elbow"],
  [13,899,839,"A cross section of compact bone"],
  [14,812,275,"Cartilage"],
  [15,634,495,"White blood cells and platelets"],
  [16,394,665,"Skeletal, smooth and cardiac muscle"],
  [17,1136,276,"Structure of a neuron"],
  [18,1400,404,"Two neurons and the synapse between them"],
  [19,1132,380,"Three kinds of joints"],
];
const picture = ([n, w, h, title]: [number, number, number, string]) => (): Scene => {
  const no = String(n).padStart(2, "0");
  return { w, h, items: [{ k: "image", href: `/diagrams/tis9/fig${no}.webp`, w, h }], caption: title };
};

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Tissues in","action"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Meristems", ["Apical, lateral","Intercalary"], LGREEN, GREEN],
    [380, 24, "Simple and protective", ["Parenchyma and others","Epidermis, cork"], LTEAL, TEAL],
    [740, 24, "Conducting", ["Xylem: water","Phloem: food"], LBLUE, BLUE],
    [20, 370, "Epithelial, connective", ["Lining and cover","Blood, bone, tendon"], LORANGE, ORANGE],
    [380, 370, "Muscle and nerve", ["Three muscles","Neuron, synapse"], LPURPLE, PURPLE],
    [740, 370, "Skeleton", ["Joints","Movement"], LRED, RED],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const TISSUE_DIAGRAMS: Record<string, () => Scene> = {
  ...Object.fromEntries(FIGS.map((f) => [`tissue_fig${String(f[0]).padStart(2, "0")}`, picture(f)])),
  tissue_mindmap: mindMap,
};
