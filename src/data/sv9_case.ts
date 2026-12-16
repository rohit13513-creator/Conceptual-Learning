import type { CompetencyQuestion } from "../types-custom";

// Class IX Maths, Math of Space: Surface Area and Volume: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks. A fraction is written ⟦top¦bottom⟧. π = ⟦22¦7⟧ unless stated.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, marks, answer, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const SV9_COMPETENCY: CompetencyQuestion[] = [
  C("Gift boxes", "A shop has a cube box of side 6 cm and a cuboid box 9 cm × 6 cm × 4 cm.", [
    q("What is the volume of the cube?", "216 cm³.", 1),
    q("What is the volume of the cuboid?", "216 cm³.", 1),
    q("Which needs more wrapping paper and by how much?", "The cuboid: 228 cm² against 216 cm², so 12 cm² more.", 2),
  ]),
  C("A storeroom", "A godown is 40 m × 25 m × 10 m and boxes of 2 m × 1.25 m × 1 m are to be stored.", [
    q("Find the volume of the godown.", "10000 m³.", 1),
    q("Find the volume of one box.", "2.5 m³.", 1),
    q("How many boxes fit?", "20 × 20 × 10 = 4000 boxes, which is 10000 ÷ 2.5.", 2),
  ]),
  C("A painted block", "A cube of side 5 cm is painted and cut into 1 cm cubes.", [
    q("How many small cubes are there?", "125.", 1),
    q("How many have no paint?", "27.", 1),
    q("How many have exactly one and exactly two painted faces?", "54 with one face and 36 with two faces.", 2),
  ], "sv_painted"),
  C("Two pools", "A school compares pool A (8 ft deep, 50 ft × 20 ft) and pool B (6 ft deep, 100 ft × 15 ft).", [
    q("Find the volume of pool A.", "8000 ft³.", 1),
    q("Find the volume of pool B.", "9000 ft³.", 1),
    q("Give one reason to choose B and one to choose A.", "B is shallower and longer, good for young swimmers and laps; A needs less water and land.", 2),
  ]),
  C("A kaleidoscope", "Savitri makes a kaleidoscope as a cylinder of length 25 cm and radius 3.5 cm.", [
    q("Write the formula for the curved surface.", "2πrh.", 1),
    q("Find the chart paper needed for it.", "550 cm².", 1),
    q("How much more is needed if both ends are also covered?", "Two circles: 2 × ⟦22¦7⟧ × 12.25 = 77 cm² more.", 2),
  ], "sv_cylinder"),
  C("Water tank", "A cylindrical tank has radius 7 m and height 10 m.", [
    q("Find its volume.", "⟦22¦7⟧ × 49 × 10 = 1540 m³.", 1),
    q("How many litres is that (1 m³ = 1000 L)?", "15,40,000 litres.", 1),
    q("Find the area to paint if the inside walls and floor are painted.", "2πrh + πr² = 440 + 154 = 594 m².", 2),
  ]),
  C("A candle mould", "A 12 cm cube of wax is melted into rods of radius 2 cm and height 12 cm.", [
    q("Find the volume of wax.", "1728 cm³.", 1),
    q("Find the volume of one rod (take π = ⟦22¦7⟧).", "About 150.86 cm³.", 1),
    q("How many complete rods can be made?", "1728 ÷ 150.86 ≈ 11.45, so 11.", 2),
  ]),
  C("A tent", "A conical tent has radius 6 m and height 8 m.", [
    q("Find the slant height.", "10 m.", 1),
    q("Write the curved surface in terms of π.", "60π m².", 1),
    q("Find the length of 3 m wide cloth with 20 cm extra (π = 3.14).", "188.4 ÷ 3 + 0.2 = 63 m.", 2),
  ], "sv_cone"),
  C("Party caps", "A joker's cap is a cone of radius 7 cm and height 24 cm.", [
    q("Find the slant height.", "25 cm.", 1),
    q("Find the sheet for one cap.", "550 cm².", 1),
    q("Find the sheet for 10 caps and the volume inside one cap.", "5500 cm²; volume ⟦1¦3⟧ × ⟦22¦7⟧ × 49 × 24 = 1232 cm³.", 2),
  ], "sv_cone"),
  C("Ice cream cup", "A conical cup is filled with water up to half its depth.", [
    q("What is the ratio of the water's radius to the cup's radius?", "1 : 2.", 1),
    q("What fraction of the cup is filled?", "⟦1¦8⟧.", 1),
    q("How many half-depth fillings fill the whole cup?", "8 fillings, since each is one eighth.", 2),
  ], "sv_halfcup"),
  C("A toy pyramid", "A toy is a square pyramid with base side 6 cm and height 10 cm.", [
    q("Find the base area.", "36 cm².", 1),
    q("Find the volume.", "120 cm³.", 1),
    q("How many such pyramids have the volume of a cuboid 6 × 6 × 10 cm?", "3, since the cuboid is 360 cm³.", 2),
  ], "sv_pyramid"),
  C("Sphere in a box", "A ball of radius r fits tightly in a cylinder of radius r and height 2r.", [
    q("Write the surface area of the ball.", "4πr².", 1),
    q("Write the curved surface of the cylinder.", "4πr².", 1),
    q("Find the fraction of the cylinder filled by the ball.", "⟦4¦3⟧πr³ ÷ 2πr³ = ⟦2¦3⟧.", 2),
  ], "sv_sphere"),
  C("Ball bearings", "A factory makes steel ball bearings of radius 0.7 cm.", [
    q("Write the formula for the surface area.", "4πr².", 1),
    q("Find the area of one ball.", "6.16 cm².", 1),
    q("Find the total area of 100 balls.", "616 cm².", 2),
  ]),
  C("A moon and earth", "The moon's diameter is about one fourth of the earth's.", [
    q("Write the ratio of the radii.", "1 : 4.", 1),
    q("Write the ratio of the surface areas.", "1 : 16.", 1),
    q("Write the ratio of the volumes and explain.", "1 : 64, because volume scales with the cube of the length.", 2),
  ]),
  C("A painted dome", "A hemispherical dome has a base circumference of 35.2 m. Painting costs 10 per 100 cm².", [
    q("Find the radius.", "5.6 m.", 1),
    q("Find the curved surface.", "197.12 m².", 1),
    q("Find the cost of painting.", "19,71,200 cm² at 10 per 100 cm² = 1,97,120.", 2),
  ]),
  C("Golgappas", "Lallan's cylindrical vessel has radius 10 cm and holds pani up to 50 cm.", [
    q("Find the volume of pani in terms of π.", "5000π cm³.", 1),
    q("Give one assumption needed to estimate the golgappas.", "The size of one golgappa and how full it is filled.", 1),
    q("With 8.5 cm³ of pani each, about how many golgappas can be served?", "5000 × 3.14 ÷ 8.5 ≈ 1850.", 2),
  ]),
  C("Tennis balls", "Balls of radius 3 cm are stacked squarely in a room 30 ft × 30 ft × 15 ft, taken as 9 m × 9 m × 4.5 m.", [
    q("How many balls fit along 9 m?", "900 ÷ 6 = 150.", 1),
    q("How many along 4.5 m?", "450 ÷ 6 = 75.", 1),
    q("Find the total and say why it is less than volume ÷ ball volume.", "150 × 150 × 75 = 16,87,500; spheres leave gaps.", 2),
  ]),
  C("Milk for students", "A school gives 1600 students a cylindrical glass of diameter 7 cm filled to 12 cm.", [
    q("Find the radius.", "3.5 cm.", 1),
    q("Find the milk in one glass.", "462 cm³.", 1),
    q("Find the total milk in litres.", "7,39,200 cm³ = 739.2 litres.", 2),
  ]),
  C("A spherical ball of dough", "A dough ball of radius 6 cm is rolled into chapatis, each a thin cylinder of radius 8 cm and thickness 0.2 cm.", [
    q("Find the volume of the dough in terms of π.", "⟦4¦3⟧π × 216 = 288π cm³.", 1),
    q("Find the volume of one chapati in terms of π.", "π × 64 × 0.2 = 12.8π cm³.", 1),
    q("About how many chapatis can be made?", "288 ÷ 12.8 = 22.5, so about 22.", 2),
  ]),
  C("A hollow pipe", "A pipe has outer radius 5 cm, inner radius 4 cm and length 14 cm.", [
    q("Write the formula for the volume of metal.", "πh(R² − r²).", 1),
    q("Find R² − r².", "9.", 1),
    q("Find the volume of metal.", "⟦22¦7⟧ × 14 × 9 = 396 cm³.", 2),
  ]),
];
