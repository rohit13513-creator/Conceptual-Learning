import { SceneBuilder, type Scene } from "../components/sceneKit";
import { box, LBLUE, BLUE, LTEAL, TEAL, LGREEN, GREEN, LORANGE, ORANGE, LPURPLE, PURPLE, LRED, RED, LYELLOW } from "./harmKit";

// Pictures for Class IX "Patterns in Life: Diversity and Classification". The figures are the ones in the teacher's notes; names are part of each figure, beside the drawing.

const FIGS: [number, number, number, string][] = [
  [1,1400,766,"Life in four habitats: polar region, hot desert, grassland and rainforest"],
  [2,724,802,"Endemic species of India"],
  [3,1187,358,"The four hornbills of Pakke"],
  [4,1400,378,"Classification systems over time"],
  [5,978,481,"The three domains of life"],
  [6,1400,1096,"Five kingdom classification step by step"],
  [7,298,246,"Bacteria of different shapes"],
  [8,477,186,"Common protists"],
  [9,1149,360,"Some common fungi"],
  [10,1400,481,"The five groups of Kingdom Plantae"],
  [11,290,425,"Spirogyra with spiral chloroplasts"],
  [12,856,358,"Bryophytes"],
  [13,795,358,"Fern and a section of its stem"],
  [14,340,427,"Pine cone"],
  [15,324,286,"Gulmohar in flower"],
  [16,1400,882,"Classification of Kingdom Animalia"],
  [17,1068,280,"Sponge, jellyfish, flatworm and roundworm"],
  [18,306,387,"Hydra, with a single opening"],
  [19,1072,275,"Earthworm, crab, snail and starfish"],
  [20,265,562,"Earthworm: segments and body cavity"],
  [21,1400,196,"Levels of classification"],
  [22,1400,1355,"Classification of the tiger and the pea plant"],
  [23,952,327,"The two parts of a scientific name"],
  [24,446,503,"Name board of edible camphor"],
  [25,477,341,"Purple frog"],
  [26,629,452,"Sangai deer on the phumdis of Loktak lake"],
  [27,1400,705,"A forest by day and by night"],
];
const picture = ([n, w, h, title]: [number, number, number, string]) => (): Scene => {
  const no = String(n).padStart(2, "0");
  return { w, h, items: [{ k: "image", href: `/diagrams/div9/fig${no}.webp`, w, h }], caption: title };
};
const FIG_SCENES = Object.fromEntries(FIGS.map((f) => [`diver_fig${String(f[0]).padStart(2, "0")}`, picture(f)]));

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Patterns", "in life"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Biodiversity", ["Species, genes, ecosystems","Hotspots, endemics"], LGREEN, GREEN],
    [380, 24, "Classification", ["Criteria, hierarchy","Binomial names"], LBLUE, BLUE],
    [740, 24, "Monera, Protista, Fungi", ["Prokaryotes, single cells","Absorbers of food"], LPURPLE, PURPLE],
    [20, 370, "Plantae", ["Algae to flowering plants","Water to land"], LTEAL, TEAL],
    [380, 370, "Animalia", ["Eight invertebrate phyla","Chordates"], LORANGE, ORANGE],
    [740, 370, "Fossils and threats", ["History of life","Saving species"], LRED, RED],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const DIVER_DIAGRAMS: Record<string, () => Scene> = { ...FIG_SCENES, diver_mindmap: mindMap };
