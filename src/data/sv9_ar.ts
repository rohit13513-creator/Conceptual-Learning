import type { AssertionReasonQuestion } from "../types-custom";

// Class IX Maths, Math of Space: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside the
// multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true and R
// false, D = A false and R true. A fraction is written ⟦top¦bottom⟧.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const SV9_ASSERTIONS: AssertionReasonQuestion[] = [
  q("The volume of a cube of side 3 cm is 9 cm³.", "The volume of a cube of side a is a³.", "D", "A is false: it is 3³ = 27 cm³. R is true."),
  q("The total surface area of a cube of side 3 cm is 27 cm².", "A cube has six square faces.", "D", "A is false: it is 6 × 9 = 54 cm². R is true."),
  q("A cuboid 4 × 3 × 2 cm has volume 24 cm³.", "A cuboid has eight corners.", "B", "Both are true; the volume comes from lwh."),
  q("The total surface area of a cuboid 4 × 3 × 2 cm is 52 cm².", "Total surface area = 2(lw + wh + hl).", "A", "2 × (12 + 6 + 8) = 52."),
  q("100 cubes of side 20 cm fill a cubical box of side 2 m.", "The box has 10 cubes along each edge.", "D", "A is false: 10 × 10 × 10 = 1000. R is true."),
  q("A painted 5 cm cube cut into 1 cm cubes has 8 cubes with three painted faces.", "A cube has 8 corners.", "A", "Only corner cubes have three."),
  q("In that painted cube there are 36 cubes with no paint.", "The inner cube is 3 × 3 × 3.", "D", "A is false: 27 have no paint. R is true."),
  q("The curved surface area of a cylinder of radius 7 cm and height 5 cm is 220 cm².", "CSA = 2πrh.", "A", "2 × ⟦22¦7⟧ × 7 × 5 = 220."),
  q("A cylinder with the same radius and height as a cone has three times its volume.", "The cone is one third of the cylinder.", "A", "V of the cone is ⟦1¦3⟧πr²h."),
  q("Two cylinders with radii 2 : 3 and heights 3 : 2 have equal curved surface areas.", "CSA = πr²h.", "C", "A is true: (2 × 3) : (3 × 2) = 1 : 1. R is false."),
  q("Increasing the radius of a cylinder by 10% with the same volume needs the height to drop by 10%.", "Volume depends on r²h.", "D", "A is false: the height drops by about 17.36%. R is true."),
  q("The curved surface area of a cone of r = 7 cm and l = 10 cm is 220 cm².", "CSA = πr²h.", "C", "A is true. R is false: CSA = πrl."),
  q("A conical tent with r = 6 m and h = 8 m has slant height 10 m.", "l = h + r.", "C", "A is true. R is false: l = √(h² + r²)."),
  q("A sphere of radius 2 cm has surface area 16π cm².", "Surface area = 4πr².", "A", "4 × π × 4."),
  q("The volume of a sphere of radius 3 cm is 36π cm³.", "A sphere has no flat faces.", "B", "Both are true; the volume comes from ⟦4¦3⟧πr³."),
  q("A sphere of radius 6 cm can be melted into 27 spheres of radius 2 cm.", "The volume is the same before and after melting.", "A", "(6 ÷ 2)³ = 27."),
  q("The radius ratio of two metal spheres weighing 5920 g and 740 g is 8 : 1.", "Weight is proportional to volume.", "D", "A is false: the radius ratio is 2 : 1. R is true."),
  q("A cube of side 50 mm has more chocolate than 100 cubes of side 10 mm.", "Its volume is 1,25,000 mm³ against 1,00,000 mm³.", "A", "Compare the volumes."),
  q("If all lengths are halved, the volume becomes half.", "Volume scales with the cube of the length.", "D", "A is false: it becomes one eighth. R is true."),
  q("A pyramid and a prism with the same base and height have volumes in the ratio 1 : 3.", "A pyramid is a pointed solid with a flat base.", "B", "Both are true; the ratio is not explained by that."),
];
