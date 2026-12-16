import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// Class IX Maths, Math of Space: Surface Area and Volume. 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// A fraction is written ⟦top¦bottom⟧. π = ⟦22¦7⟧ unless the question says otherwise. Values are worked out in code.

const PI = 22 / 7;
const f = (x: number): string => String(Math.round(x * 100) / 100);
const cuboidSA = (l: number, w: number, h: number) => 2 * (l * w + w * h + h * l);
const cylCSA = (r: number, h: number) => 2 * PI * r * h;
const cylTSA = (r: number, h: number) => 2 * PI * r * (h + r);
const cylV = (r: number, h: number) => PI * r * r * h;
const coneCSA = (r: number, l: number) => PI * r * l;
const coneV = (r: number, h: number) => (PI * r * r * h) / 3;
const sphA = (r: number) => 4 * PI * r * r;
const sphV = (r: number) => (4 * PI * r ** 3) / 3;

const M: QuizQuestion[] = [
  // ───────── cuboids and cubes ─────────
  mc("A cuboid has how many faces?", "6", ["4", "8", "12"], "Six rectangular faces.", "sv_cuboid"),
  mc("Volume is measured in", "cubic units", ["square units", "units of length", "no units"], "Such as cm³ or m³."),
  mc("The volume of a cuboid is", "lwh", ["2(lw + wh + hl)", "l + w + h", "lw + wh + hl"], "Base area × height."),
  mc("The total surface area of a cuboid is", "2(lw + wh + hl)", ["lwh", "lw + wh + hl", "4(l + w + h)"], "Two of each pair of faces."),
  mc("The total surface area of a cube of side a is", "6a²", ["4a²", "a³", "12a"], "Six square faces."),
  mc("The volume of a cube of side 4 cm is", `${4 ** 3} cm³`, ["16 cm³", "96 cm³", "12 cm³"], "4³ = 64."),
  mc("The total surface area of a cube of side 5 cm is", `${6 * 25} cm²`, ["125 cm²", "100 cm²", "30 cm²"], "6 × 25 = 150."),
  mc("A cube has volume 64 cm³. Its total surface area is", "96 cm²", ["64 cm²", "16 cm²", "384 cm²"], "a = 4 and 6 × 16 = 96."),
  mc("The volume of a cuboid 9 cm × 6 cm × 4 cm is", `${9 * 6 * 4} cm³`, ["228 cm³", "108 cm³", "19 cm³"], "9 × 6 × 4 = 216."),
  mc("The total surface area of a cuboid 9 cm × 6 cm × 4 cm is", `${cuboidSA(9, 6, 4)} cm²`, ["216 cm²", "114 cm²", "456 cm²"], "2 × (54 + 24 + 36) = 228."),
  mc("A cube of side 6 cm and a cuboid 9 × 6 × 4 cm have the same volume. Which has more surface area?", "the cuboid", ["the cube", "both are equal", "cannot be compared"], "228 cm² against 216 cm²."),
  mc("The number of cubes of side 20 cm that fit in a box of side 2 m is", "1000", ["100", "400", "10"], "10 along each edge."),
  mc("A godown 40 m × 25 m × 10 m is filled with boxes 2 m × 1.25 m × 1 m. The number is", "4000", ["2000", "400", "10000"], "20 × 20 × 10."),
  mc("Two cubes of side 5 cm are joined end to end. The surface area of the cuboid is", `${cuboidSA(10, 5, 5)} cm²`, ["300 cm²", "200 cm²", "500 cm²"], "2 × (50 + 25 + 50) = 250."),
  mc("A cube of side 4 cm is cut into cubes of side 1 cm. The total surface area of the small cubes is", "384 cm²", ["96 cm²", "64 cm²", "256 cm²"], "64 × 6."),
  mc("Cutting a solid into smaller pieces", "keeps the volume and increases the surface area", ["reduces the volume", "reduces the surface area", "changes nothing"], "New faces appear."),
  mc("Faces of a cuboid meeting at a corner have areas 6, 15 and 10 cm². The volume is", "30 cm³", ["900 cm³", "31 cm³", "60 cm³"], "(lwh)² = 900."),
  mc("A painted cube of side 5 cm is cut into 1 cm cubes. The number with three painted faces is", "8", ["12", "27", "36"], "The corners.", "sv_painted"),
  mc("In the same painted cube the number with no painted face is", "27", ["8", "54", "36"], "(5 − 2)³.", "sv_painted"),
  mc("In the same painted cube the number with exactly two painted faces is", "36", ["24", "54", "12"], "12 × 3.", "sv_painted"),
  // ───────── cylinders ─────────
  mc("The curved surface area of a cylinder is", "2πrh", ["πr²h", "2πr(h + r)", "πrh"], "Unrolled, it is a rectangle.", "sv_cylinder"),
  mc("The volume of a cylinder is", "πr²h", ["2πrh", "⟦1¦3⟧πr²h", "πrh²"], "Base area × height."),
  mc("The total surface area of a closed cylinder is", "2πr(h + r)", ["2πrh", "πr(2h + r)", "πr²h"], "Two circles and the curved face."),
  mc("A tumbler (open at one end) has surface area", "πr(2h + r)", ["2πr(h + r)", "2πrh", "πr²h"], "Curved face and one base."),
  mc("The curved surface of a cylinder of radius 3.5 cm and height 25 cm is", `${f(cylCSA(3.5, 25))} cm²`, ["275 cm²", "1100 cm²", "962.5 cm²"], "2 × ⟦22¦7⟧ × 3.5 × 25."),
  mc("The volume of a cylinder of radius 7 cm and height 10 cm is", `${f(cylV(7, 10))} cm³`, ["440 cm³", "770 cm³", "4620 cm³"], "⟦22¦7⟧ × 49 × 10."),
  mc("The total surface area of a cylinder of radius 7 cm and height 10 cm is", `${f(cylTSA(7, 10))} cm²`, ["440 cm²", "594 cm²", "1540 cm²"], "2 × ⟦22¦7⟧ × 7 × 17."),
  mc("A cylinder cut parallel to its base gives a", "circle", ["rectangle", "triangle", "square"], "Its cross-section."),
  mc("A cylinder cut along its axis gives a", "rectangle", ["circle", "triangle", "semicircle"], "Its cross-section."),
  mc("A cylinder with its axis slanted is called", "oblique", ["right", "hollow", "conical"], "Not perpendicular to the base."),
  mc("Cylinder B has twice the radius and half the height of A. The ratio of their volumes A : B is", "1 : 2", ["1 : 1", "1 : 4", "2 : 1"], "4 × ½ = 2."),
  mc("Radii are 2 : 3 and heights 3 : 2 for two cylinders. The ratio of volumes is", "2 : 3", ["1 : 1", "4 : 9", "3 : 2"], "(4 × 3) : (9 × 2)."),
  mc("The largest cylinder cut from a cube of edge r has volume", "⟦πr³¦4⟧", ["πr³", "⟦πr³¦2⟧", "⟦πr³¦8⟧"], "π(r ÷ 2)² × r."),
  // ───────── cones ─────────
  mc("For a cone, l² equals", "h² + r²", ["h² − r²", "h + r", "2hr"], "Baudhāyana-Pythagoras theorem.", "sv_cone"),
  mc("The curved surface area of a cone is", "πrl", ["πr²h", "2πrl", "πr(l + r)"], "Its unrolled sector.", "sv_cone"),
  mc("The total surface area of a cone is", "πr(l + r)", ["πrl", "2πr(l + r)", "πr²"], "Curved face and base."),
  mc("The volume of a cone is", "⟦1¦3⟧πr²h", ["πr²h", "⟦1¦2⟧πr²h", "πrl"], "Three cones fill the cylinder."),
  mc("How many cones of salt fill a cylinder of the same radius and height?", "3", ["2", "4", "6"], "The cone is one third."),
  mc("The curved surface area of a cone with r = 7 cm and l = 10 cm is", `${f(coneCSA(7, 10))} cm²`, ["440 cm²", "154 cm²", "70 cm²"], "⟦22¦7⟧ × 7 × 10."),
  mc("A cone has r = 6 cm and h = 8 cm. Its slant height is", "10 cm", ["14 cm", "2 cm", "48 cm"], "√(36 + 64)."),
  mc("A cone has r = 12 cm and h = 16 cm. Its slant height is", "20 cm", ["28 cm", "4 cm", "24 cm"], "√(144 + 256)."),
  mc("The volume of a cone of radius 3 cm and height 7 cm is", `${f(coneV(3, 7))} cm³`, ["198 cm³", "22 cm³", "132 cm³"], "⟦1¦3⟧ × ⟦22¦7⟧ × 9 × 7."),
  mc("A cone has curved surface 308 cm² and slant height 14 cm. Its radius is", "7 cm", ["14 cm", "22 cm", "3.5 cm"], "⟦22¦7⟧ × r × 14 = 308."),
  mc("A cup filled to half its depth (conical) holds what fraction?", "⟦1¦8⟧", ["⟦1¦2⟧", "⟦1¦4⟧", "⟦1¦3⟧"], "(½)³.", "sv_halfcup"),
  // ───────── pyramids and spheres ─────────
  mc("The volume of a pyramid is", "⟦1¦3⟧ × base area × height", ["base area × height", "⟦1¦2⟧ × base area × height", "4 × base area"], "A third of the prism.", "sv_pyramid"),
  mc("The point where the faces of a pyramid meet is the", "apex", ["base", "centre", "axis"], "Every base point joins it."),
  mc("A square pyramid has base side 6 cm and height 10 cm. Its volume is", "120 cm³", ["360 cm³", "180 cm³", "60 cm³"], "⟦1¦3⟧ × 36 × 10."),
  mc("All points at a given distance from a point in space form a", "sphere", ["circle", "cylinder", "cone"], "Its 3D form."),
  mc("The surface area of a sphere is", "4πr²", ["2πr²", "πr²", "⟦4¦3⟧πr³"], "Archimedes.", "sv_sphere"),
  mc("The volume of a sphere is", "⟦4¦3⟧πr³", ["4πr²", "⟦2¦3⟧πr³", "πr³"], "Many thin cones."),
  mc("The curved surface area of a hemisphere is", "2πr²", ["4πr²", "3πr²", "πr²"], "Half the sphere."),
  mc("The total surface area of a solid hemisphere is", "3πr²", ["2πr²", "4πr²", "πr²"], "Curved face and the flat circle."),
  mc("The volume of a hemisphere is", "⟦2¦3⟧πr³", ["⟦4¦3⟧πr³", "πr³", "⟦1¦3⟧πr³"], "Half of the sphere."),
  mc("The surface area of a sphere of radius 7 cm is", `${f(sphA(7))} cm²`, ["154 cm²", "308 cm²", "1232 cm²"], "4 × ⟦22¦7⟧ × 49."),
  mc("The volume of a sphere of radius 21 cm is", `${f(sphV(21))} cm³`, ["19404 cm³", "5544 cm³", "29106 cm³"], "⟦4¦3⟧ × ⟦22¦7⟧ × 9261."),
  mc("The surface area of a ball bearing of radius 0.7 cm is", `${f(sphA(0.7))} cm²`, ["1.54 cm²", "3.08 cm²", "1.44 cm²"], "4 × ⟦22¦7⟧ × 0.49."),
  mc("The CSA of a hemisphere of radius 21 cm is", `${f(2 * PI * 441)} cm²`, ["4158 cm²", "1386 cm²", "5544 cm²"], "2 × ⟦22¦7⟧ × 441."),
  mc("The moon's diameter is a quarter of the earth's. The ratio of surface areas is", "1 : 16", ["1 : 4", "1 : 64", "1 : 8"], "(¼)²."),
  // ───────── scaling and daily life ─────────
  mc("If the radius of a sphere is doubled, the surface area becomes", "4 times", ["2 times", "8 times", "16 times"], "2²."),
  mc("If all lengths are scaled by k, volumes are scaled by", "k³", ["k", "k²", "3k"], "Three dimensions."),
  mc("A 10% increase in the radius raises the volume of a sphere by", "33.1%", ["30%", "21%", "10%"], "1.1³ = 1.331."),
  mc("The volume of a sphere rises by 72.8% when the radius rises by", "20%", ["72.8%", "24%", "18%"], "1.2³ = 1.728."),
  mc("A sphere of radius 6 cm is melted into spheres of radius 2 cm. The number made is", "27", ["9", "3", "81"], "(6 ÷ 2)³."),
  mc("A sensible estimate from assumptions is called a", "guesstimate", ["formula", "proof", "ratio"], "When exact data are not available."),
  mc("A cube of side a needs how many more unit cubes to become a cube of side a + 1?", "3a² + 3a + 1", ["3a²", "a² + 1", "3a + 1"], "(a + 1)³ − a³."),
  mc("A sphere is what fraction of the smallest cylinder that encloses it?", "⟦2¦3⟧", ["⟦1¦2⟧", "⟦1¦3⟧", "⟦3¦4⟧"], "⟦4¦3⟧ against 2."),
  mc("A string 1 m longer than the equator stands above the ground by about", "16 cm", ["1 m", "1 mm", "6.4 km"], "⟦1¦2π⟧ m."),
  mc("The diagonal of a cuboid is", "√(l² + w² + h²)", ["l + w + h", "√(lw + wh + hl)", "√(lwh)"], "Twice the theorem."),
  mc("The longest rod in a room 12 m × 9 m × 8 m is", "17 m", ["29 m", "15 m", "13 m"], "√(144 + 81 + 64) = 17."),
  mc("The volume of metal in a hollow pipe with R = 5 cm, r = 4 cm, h = 14 cm is", `${f(cylV(5, 14) - cylV(4, 14))} cm³`, ["1100 cm³", "704 cm³", "44 cm³"], "πh(R² − r²)."),
  mc("A 4 cm painted cube is cut into 1 cm cubes. The number with no paint is", "8", ["24", "27", "0"], "(4 − 2)³."),
  mc("A tank 6 m × 4 m × 2 m is open at the top. The inside area to be painted is", "64 m²", ["88 m²", "48 m²", "40 m²"], "Base 24 and walls 40."),
  mc("The volume of a hemispherical bowl of radius 3.5 cm is about", `${f(sphV(3.5) / 2)} cm³`, ["179.67 cm³", "77 cm³", "44.92 cm³"], "⟦2¦3⟧ × ⟦22¦7⟧ × 42.875."),
  mc("A joker cap is a cone with r = 7 cm and h = 24 cm. Its curved surface is", `${f(coneCSA(7, 25))} cm²`, ["528 cm²", "1100 cm²", "175 cm²"], "l = 25 cm."),
  mc("A 5, 12, 13 right triangle turned about the side of 12 cm gives a cone of volume", "100π cm³", ["240π cm³", "65π cm³", "300π cm³"], "⟦1¦3⟧ × π × 25 × 12."),
  // ───────── assertion-reason ─────────
  ar("The total surface area of a cube of side 4 cm is 96 cm².", "A cube has six square faces of side a.", 0, "6 × 16 = 96."),
  ar("A cube and a cuboid of equal volume can have different surface areas.", "Surface area depends on the shape.", 0, "216 cm² and 228 cm²."),
  ar("Cutting a cube into small cubes increases the total surface area.", "New faces are exposed by every cut.", 0, "The volume does not change."),
  ar("A cuboid has 6 faces.", "A cuboid has 12 edges.", 1, "Both are true; edges do not explain the faces."),
  ar("The curved surface of a cylinder unrolls into a rectangle.", "Its sides are 2πr and h.", 0, "So CSA = 2πrh."),
  ar("The volume of a cylinder is πr²h.", "A cylinder has two circular faces.", 1, "Both are true; the volume comes from stacking discs, not from the number of faces."),
  ar("The volume of a cone is one third of the cylinder with the same base and height.", "A cone has one circular base.", 1, "Both are true; the factor is seen by filling, not from the base."),
  ar("For a cone, l² = h² + r².", "h, r and l form a right triangle.", 0, "The theorem applies."),
  ar("A cone filled to half its depth holds half its volume.", "The smaller cone has half the radius and half the height.", 3, "A is false: it holds one eighth. R is true."),
  ar("The surface area of a sphere equals the curved surface of its enclosing cylinder.", "Both are 4πr².", 0, "Archimedes."),
  ar("The volume of a hemisphere is ⟦2¦3⟧πr³.", "A hemisphere is half a sphere.", 0, "Half of ⟦4¦3⟧πr³."),
  ar("The total surface area of a solid hemisphere is 3πr².", "A hemisphere is half a sphere.", 1, "Both are true; the total also needs the flat circle πr² added to 2πr²."),
  ar("Doubling the radius of a sphere makes its volume 8 times.", "Volume depends on r³.", 0, "2³ = 8."),
  ar("Doubling the radius of a sphere makes its surface area 8 times.", "Surface area depends on r².", 3, "A is false: it becomes 4 times. R is true."),
  ar("The volume of a pyramid is ⟦1¦3⟧ × base area × height.", "A pyramid has a flat base and one apex.", 1, "Both are true; the shape alone does not give the factor."),
  ar("A sphere has no edges.", "The volume of a sphere is ⟦4¦3⟧πr³.", 1, "Both are true but unrelated."),
  ar("The CSA of a cylinder of radius 7 cm and height 10 cm is 440 cm².", "CSA = πr²h.", 2, "A is true. R is false: CSA = 2πrh."),
  ar("A cuboid 2 × 4 × 7 cm has total surface area 100 cm².", "The volume of this cuboid is 100 cm³.", 2, "A is true. R is false: the volume is 56 cm³."),
  ar("The slant height of a cone with r = 5 and h = 12 is 13.", "5 + 12 = 17.", 2, "A is true. R is false as a method: l² = 25 + 144."),
  ar("The volume of a sphere of radius 3 cm is about 113 cm³.", "V = 4πr².", 2, "A is true. R is false: V = ⟦4¦3⟧πr³."),
  ar("Spheres are used as units of volume.", "Spheres leave gaps when packed.", 3, "A is false: cubes are used. R is true."),
  ar("Melting a solid into another shape keeps the volume the same.", "No material is added or removed.", 0, "Only the shape changes."),
  ar("The diagonal of a cube of side a is a√3.", "The diagonal of a cuboid is l + w + h.", 2, "A is true. R is false: it is √(l² + w² + h²)."),
  ar("A 1 m longer string stands 16 cm above every planet.", "The extra radius is ⟦1¦2π⟧ m, whatever the radius.", 0, "R cancels."),
  ar("The total surface area of a tumbler is 2πr(h + r).", "A tumbler is open at one end.", 3, "A is false: it is πr(2h + r). R is true."),
];

export const SV9_MCQS: QuizQuestion[] = M.map((q, i) => ({ ...q, id: i + 1 }));
