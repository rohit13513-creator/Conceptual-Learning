import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// SELF ASSESSMENT: Class IX Maths, Math of Space: Surface Area and Volume. 100 questions, 90 minutes, harder as you go:
// level 1 (1 to 30), level 2 (31 to 65), level 3 (66 to 100). These are different from the question bank.
// Values are computed in code, not typed by hand. A fraction is written ⟦top¦bottom⟧. π = ⟦22¦7⟧.

const PI = 22 / 7;
const s = (x: number): string => String(Math.round(x * 100) / 100);
const num = (question: string, v: number, unit: string, wrong: number[], expl: string) => mc(question, `${s(v)}${unit}`, wrong.map((w) => `${s(w)}${unit}`) as [string, string, string], expl);

const cubeV = (a: number) => num(`A cube has side ${a} cm. Its volume is`, a ** 3, " cm³", [a ** 2, 6 * a * a, 3 * a], `${a} × ${a} × ${a}.`);
const cubeSA = (a: number) => num(`The total surface area of a cube with side ${a} cm is`, 6 * a * a, " cm²", [4 * a * a, a ** 3 + 1, 12 * a], `6 × ${a}².`);
const boxV = (l: number, w: number, h: number) => num(`A box measures ${l} cm by ${w} cm by ${h} cm. Its volume is`, l * w * h, " cm³", [2 * (l * w + w * h + h * l), l * w + h, l + w + h], "length × width × height.");
const boxSA = (l: number, w: number, h: number) => num(`A closed box measures ${l} cm by ${w} cm by ${h} cm. Its total surface area is`, 2 * (l * w + w * h + h * l), " cm²", [l * w * h, l * w + w * h + h * l, 2 * (l + w) * h], "2(lw + wh + hl).");
const walls = (l: number, w: number, h: number) => num(`A room is ${l} m long, ${w} m wide and ${h} m high. The area of its four walls is`, 2 * (l + w) * h, " m²", [l * w * h, 2 * (l * w + w * h + h * l), (l + w) * h], "2(l + w)h.");
const cylC = (r: number, h: number) => num(`The curved surface of a cylinder with radius ${r} cm and height ${h} cm is`, 2 * PI * r * h, " cm²", [PI * r * h, PI * r * r * h, 2 * PI * r * (h + r)], "2πrh.");
const cylT = (r: number, h: number) => num(`The total surface area of a closed cylinder with radius ${r} cm and height ${h} cm is`, 2 * PI * r * (h + r), " cm²", [2 * PI * r * h, PI * r * (2 * h + r), PI * r * (h + r)], "2πr(h + r).");
const cylVol = (r: number, h: number) => num(`A cylindrical can has radius ${r} cm and height ${h} cm. It holds`, PI * r * r * h, " cm³", [2 * PI * r * h, (PI * r * r * h) / 3, PI * r * h], "πr²h.");
const coneL = (r: number, h: number, l: number) => num(`A cone has radius ${r} cm and height ${h} cm. Its slant height is`, l, " cm", [r + h, h - r, l + 2], `√(${r}² + ${h}²).`);
const coneC = (r: number, l: number) => num(`A cone has radius ${r} cm and slant height ${l} cm. Its curved surface is`, PI * r * l, " cm²", [2 * PI * r * l, PI * r * (l + r), PI * r * r], "πrl.");
const coneT = (r: number, l: number) => num(`The total surface area of a cone with radius ${r} cm and slant height ${l} cm is`, PI * r * (l + r), " cm²", [PI * r * l, 2 * PI * r * (l + r), PI * r * r * l], "πr(l + r).");
const coneVol = (r: number, h: number) => num(`The volume of a cone with radius ${r} cm and height ${h} cm is`, (PI * r * r * h) / 3, " cm³", [PI * r * r * h, (PI * r * r * h) / 2, (PI * r * h) / 3], "⟦1¦3⟧πr²h.");
const sphereA = (r: number) => num(`The surface area of a ball of radius ${r} cm is`, 4 * PI * r * r, " cm²", [2 * PI * r * r, 3 * PI * r * r, PI * r * r], "4πr².");
const sphereVol = (r: number) => num(`The volume of a ball of radius ${r} cm is`, (4 * PI * r ** 3) / 3, " cm³", [(2 * PI * r ** 3) / 3, 4 * PI * r * r, PI * r ** 3], "⟦4¦3⟧πr³.");
const hemiT = (r: number) => num(`The total surface area of a solid hemisphere of radius ${r} cm is`, 3 * PI * r * r, " cm²", [2 * PI * r * r, 4 * PI * r * r, PI * r * r], "3πr².");
const hemiC = (r: number) => num(`A hemispherical dome of radius ${r} m has a curved surface of`, 2 * PI * r * r, " m²", [3 * PI * r * r, 4 * PI * r * r, PI * r * r], "2πr².");
const pyr = (base: number, h: number) => num(`A pyramid has a base area of ${base} cm² and height ${h} cm. Its volume is`, (base * h) / 3, " cm³", [base * h, (base * h) / 2, base + h], "⟦1¦3⟧ × base area × height.");
const melt = (R: number, r: number) => num(`A metal ball of radius ${R} cm is recast into balls of radius ${r} cm. The number of small balls is`, (R / r) ** 3, "", [(R / r) ** 2, R / r, 4 * (R / r) + 1], `(${R} ÷ ${r})³.`);

const M: QuizQuestion[] = [
  // ═════════ level 1 ═════════
  cubeV(3), cubeSA(2), cubeV(7),  
  boxV(5, 4, 3), boxSA(5, 4, 3), boxSA(10, 6, 2), walls(5, 4, 3),
  cylC(7, 4), cylC(14, 5), cylVol(7, 2), cylT(7, 3),
  coneL(3, 4, 5), coneL(5, 12, 13), coneC(7, 5), 
  coneT(7, 13), sphereA(14), sphereA(3.5), sphereVol(42), hemiT(7),
  hemiC(14), pyr(48, 10), pyr(90, 7), melt(9, 3),
  // ═════════ level 2 ═════════
  cylC(3.5, 40), cylVol(3.5, 16), cylT(14, 6), cylVol(21, 5), coneVol(7, 24),
  coneVol(21, 10), coneL(7, 24, 25), coneT(21, 29), 
  sphereVol(10.5), sphereA(10.5), hemiT(10.5), pyr(144, 8), melt(12, 2),
  num("A cube has total surface area 294 cm². Its volume is", 7 ** 3, " cm³", [49, 294, 216], "6a² = 294 gives a = 7."),
  num("A cube has volume 729 cm³. Its total surface area is", 6 * 81, " cm²", [81, 729, 324], "a = 9."),
  num("A cuboid has volume 600 cm³, length 12 cm and width 10 cm. Its height is", 600 / 120, " cm", [60, 50, 22], "600 ÷ 120."),
  num("A cylinder has volume 1540 cm³ and radius 7 cm. Its height is", 1540 / (PI * 49), " cm", [22, 35, 5], "h = V ÷ πr²."),
  num("A cylinder has curved surface 176 cm² and height 7 cm. Its radius is", 176 / (2 * PI * 7), " cm", [8, 7, 2], "r = CSA ÷ 2πh."),
  num("A cone has volume 462 cm³ and radius 7 cm. Its height is", (3 * 462) / (PI * 49), " cm", [3, 18, 12], "h = 3V ÷ πr²."),
  num("A ball has surface area 1386 cm². Its radius is", Math.sqrt(1386 / (4 * PI)), " cm", [21, 14, 7], "4πr² = 1386."),
  num("A solid hemisphere has total surface area 462 cm². Its radius is", Math.sqrt(462 / (3 * PI)), " cm", [14, 3.5, 21], "3πr² = 462."),
  num("A tank 5 m × 4 m × 3 m holds, in litres,", 5 * 4 * 3 * 1000, " L", [60, 600, 6000], "1 m³ = 1000 L."),
  num("A cylindrical drum of radius 35 cm and height 100 cm holds, in litres,", (PI * 35 * 35 * 100) / 1000, " L", [38.5, 3850, 110], "Change cm³ to litres."),
  num("The number of bricks 25 cm × 10 cm × 8 cm in a wall of volume 4 m³ is", 4000000 / 2000, "", [200, 20000, 500], "4 m³ = 40,00,000 cm³."),
  num("A cylinder of radius 7 cm, open at the top, is 10 cm tall. Its outer area is", 2 * PI * 7 * 10 + PI * 49, " cm²", [2 * PI * 7 * 17, 2 * PI * 7 * 10, PI * 49 * 10], "2πrh + πr²."),
  num("The cost of painting the curved surface of a pillar of radius 0.7 m and height 5 m at 50 per m² is", 2 * PI * 0.7 * 5 * 50, "", [220, 550, 2200], "2πrh = 22 m²."),
  num("A roller of radius 35 cm and length 1 m levels an area in one turn of", (2 * PI * 35 * 100) / 10000, " m²", [22, 0.22, 3.85], "One turn covers the curved surface."),
  num("A cone and a cylinder have equal radius and height. The cylinder holds 270 cm³. The cone holds", 270 / 3, " cm³", [135, 810, 270], "One third."),
  num("Water from 3 full conical cups fills a cylinder of the same base and height. From 12 cups you can fill", 12 / 3, " cylinders", [3, 12, 36], "3 cups make 1 cylinder."),
  num("The percentage increase in the volume of a cube when its side rises by 20% is", (1.2 ** 3 - 1) * 100, "%", [60, 44, 20], "1.2³ = 1.728."),
  num("The percentage increase in the area of a sphere when its radius rises by 50% is", (1.5 ** 2 - 1) * 100, "%", [50, 100, 225], "1.5² = 2.25."),
  num("The percentage decrease in the volume of a ball when its radius falls by 10% is", (1 - 0.9 ** 3) * 100, "%", [10, 30, 19], "0.9³ = 0.729."),
  // ═════════ level 3 ═════════
  mc("The radius of a cylinder is doubled and the height halved. The volume", "doubles", ["is unchanged", "halves", "becomes 4 times"], "4 × ½ = 2."),
  mc("The radius of a cone is halved and its height doubled. The volume", "halves", ["is unchanged", "doubles", "becomes a quarter"], "¼ × 2 = ½."),
  mc("Two cubes have surface areas in the ratio 4 : 9. Their volumes are in the ratio", "8 : 27", ["4 : 9", "2 : 3", "16 : 81"], "Sides 2 : 3."),
  mc("Two balls have volumes in the ratio 64 : 27. Their surface areas are in the ratio", "16 : 9", ["4 : 3", "64 : 27", "8 : 3"], "Radii 4 : 3."),
  mc("A sphere and a cube have the same surface area. Which has the larger volume?", "the sphere", ["the cube", "both are equal", "it depends on the units"], "The sphere encloses the most."),
  mc("A sphere, a cylinder of height 2r and a cone of height 2r share the radius r. Their volumes are in the ratio", "2 : 3 : 1", ["1 : 2 : 3", "4 : 3 : 2", "3 : 2 : 1"], "⟦4¦3⟧ : 2 : ⟦2¦3⟧."),
  mc("A cylinder and a sphere have radius r. The curved surfaces are equal when the height of the cylinder is", "2r", ["r", "4r", "⟦r¦2⟧"], "2πrh = 4πr²."),
  mc("A cone and a hemisphere have the same base radius r and equal volumes. The height of the cone is", "2r", ["r", "3r", "⟦r¦2⟧"], "⟦1¦3⟧πr²h = ⟦2¦3⟧πr³."),
  mc("A cylinder and a cone have equal volumes and equal radii. The height of the cone is", "3 times that of the cylinder", ["one third of it", "equal to it", "twice it"], "⟦1¦3⟧H = h."),
  mc("A solid hemisphere of radius r is cut from a solid sphere. The total area of the two halves exceeds the sphere's area by", "2πr²", ["πr²", "4πr²", "nothing"], "Two new flat circles."),
  num("A sphere of radius 3 cm is melted into a cylinder of radius 2 cm. The height of the cylinder is", ((4 / 3) * 27) / 4, " cm", [27, 6, 12], "⟦4¦3⟧π × 27 = π × 4 × h."),
  num("A cylinder of radius 6 cm and height 8 cm is melted into cones of radius 2 cm and height 3 cm. The number of cones is", (36 * 8) / ((4 * 3) / 3), "", [24, 48, 216], "Divide the volumes."),
  num("A cuboid 22 cm × 14 cm × 9 cm is melted into coins of radius 1.4 cm and thickness 0.2 cm. The number of coins is", (22 * 14 * 9) / (PI * 1.96 * 0.2), "", [225, 2250 * 3, 450], "Volume ÷ volume of one coin."),
  num("Water flows into a tank 2 m × 1.5 m × 1 m at 50 litres a minute. It fills in", 3000 / 50, " minutes", [30, 6, 600], "3000 litres."),
  num("A well of radius 1.4 m and depth 10 m is dug. The earth removed is", PI * 1.4 * 1.4 * 10, " m³", [88, 6.16, 616], "πr²h."),
  num("The earth from that well (61.6 m³) spread on a field 22 m × 14 m raises it by", 61.6 / 308, " m", [2, 0.02, 5], "Height = volume ÷ area."),
  num("A hollow cylinder has outer radius 8 cm, inner radius 6 cm and height 7 cm. Its volume of material is", PI * (64 - 36) * 7, " cm³", [PI * 4 * 7, PI * 100 * 7, PI * 28], "πh(R² − r²)."),
  num("The diagonal of a cuboid 3 cm × 4 cm × 12 cm is", 13, " cm", [19, 12, 5], "√(9 + 16 + 144)."),
  num("The diagonal of a cuboid 2 cm × 3 cm × 6 cm is", 7, " cm", [11, 6, 5], "√(4 + 9 + 36)."),
  mc("The diagonal of a cube of side 5 cm is", "5√3 cm", ["5√2 cm", "15 cm", "10 cm"], "a√3."),
  num("A 6 cm painted cube is cut into 1 cm cubes. The number with exactly two painted faces is", 12 * 4, "", [24, 64, 8], "12 × (6 − 2)."),
  num("A 6 cm painted cube is cut into 1 cm cubes. The number with exactly one painted face is", 6 * 16, "", [48, 36, 64], "6 × (6 − 2)²."),
  num("The number of 1 cm cubes with no paint in a painted 7 cm cube is", 125, "", [343, 150, 216], "(7 − 2)³."),
  mc("Cutting a cube into 27 equal small cubes makes the total surface area", "3 times", ["27 times", "9 times", "unchanged"], "Side becomes a third."),
  num("A sphere of radius 6 cm is dropped into a cylinder of radius 8 cm with water. The water rises by", ((4 / 3) * 216) / 64, " cm", [6, 12, 3], "⟦4¦3⟧π × 216 = π × 64 × x."),
  num("Spheres of radius 1 cm dropped into a cylinder of radius 4 cm raise the water by 1 cm. Their number is", 16 / (4 / 3), "", [16, 4, 48], "16π ÷ ⟦4¦3⟧π."),
  num("A cone of radius 7 cm and height 9 cm is fully filled and emptied into a cylinder of radius 7 cm. The water stands at", 9 / 3, " cm", [9, 27, 4.5], "One third of the height."),
  mc("A sector of radius 10 cm folded into a cone with base circumference 12π cm gives a height of", "8 cm", ["10 cm", "6 cm", "4 cm"], "r = 6 and l = 10."),
  mc("Which needs the least material for a closed container of 1000 cm³?", "a sphere", ["a cube", "a cylinder", "a long thin cuboid"], "Least area for a given volume."),
  mc("A square-based pyramid has its base side doubled and height halved. The volume", "doubles", ["is unchanged", "halves", "becomes 4 times"], "4 × ½ = 2."),
  num("A square pyramid of base side 12 m and height 8 m has slant height (apex to the middle of a base edge)", 10, " m", [20, 4, 14], "√(8² + 6²)."),
  num("The four triangular faces of a square pyramid with base side 12 m and slant height 10 m have total area", 4 * 0.5 * 12 * 10, " m²", [480, 120, 384], "4 × ½ × 12 × 10."),
  num("A dome of radius 7 m and a floor circle of the same radius: the ratio of curved area to floor area is", 2, "", [3, 4, 1], "2πr² ÷ πr²."),
  mc("A cylinder has volume V and radius r. Its curved surface area is", "⟦2V¦r⟧", ["⟦V¦r⟧", "⟦V¦2r⟧", "2Vr"], "2πrh with h = V ÷ πr²."),
  mc("A sphere has surface area S and radius r. Its volume is", "⟦Sr¦3⟧", ["⟦Sr¦2⟧", "Sr", "⟦Sr²¦3⟧"], "⟦1¦3⟧ × surface × radius."),
  // ═════════ assertion-reason ═════════
  ar("The volume of a cuboid doubles if only its height is doubled.", "Volume is lwh, so it varies directly with h.", 0, "Each factor acts once."),
  ar("The surface area of a cuboid doubles if only its height is doubled.", "Volume of a cuboid is lwh.", 3, "A is false: the two lw faces do not change. R is true."),
  ar("A cone of radius r and height 2r has the same volume as a hemisphere of radius r.", "Both volumes equal ⟦2¦3⟧πr³.", 0, "⟦1¦3⟧πr² × 2r."),
  ar("The slant height of a cone is always greater than its height.", "The slant height is the hypotenuse of a right triangle with legs r and h.", 0, "A hypotenuse is the longest side."),
  ar("The total area of two hemispheres cut from a sphere is 6πr².", "Each solid hemisphere has area 3πr².", 0, "3πr² twice."),
  ar("A cylinder of radius r and height h has volume πr²h.", "A cylinder has two equal circular ends.", 1, "Both true, but the volume comes from stacking discs."),
  ar("Melting 8 small balls of radius 1 cm gives a ball of radius 8 cm.", "Volume is unchanged by melting.", 3, "A is false: the radius is 2 cm. R is true."),
  ar("1 litre equals 1000 cm³.", "1 m³ equals 100 litres.", 2, "A is true. R is false: it is 1000 litres."),
  ar("The curved surface of a cylinder is a rectangle when unrolled.", "Its length equals the circumference of the base.", 0, "Its other side is the height."),
  ar("A sphere has a smaller surface area than a cube of the same volume.", "A sphere has no edges.", 1, "Both true; the small area is a different fact."),
];

export const SV9_SELF_ASSESSMENT: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
