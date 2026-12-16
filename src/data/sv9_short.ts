import type { ShortQuestion } from "../types-custom";

// Class IX Maths, Math of Space: Surface Area and Volume: 40 two-mark questions and 20 three-mark questions, easiest first.
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.
// A fraction is written ⟦top¦bottom⟧. π = ⟦22¦7⟧ unless stated.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question, answer, keyPoints, diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question, answer, keyPoints, diagram });

export const SV9_VERY_SHORT: ShortQuestion[] = [
  v("Define the total surface area and the volume of a solid.", "Total surface area is the sum of the areas of all the faces. Volume is the amount of space a solid occupies, in cubic units.", ["Surface area: 1 mark", "Volume: 1 mark"]),
  v("Write the total surface area and volume of a cuboid.", "Total surface area = 2(lw + wh + hl) and volume = lwh.", ["Surface area: 1 mark", "Volume: 1 mark"], "sv_cuboid"),
  v("Why is the volume of a cuboid lwh?", "It is a stack of thin rectangles of area l × w raised to height h, so volume = base area × height = lwh.", ["Stack idea: 1 mark", "lwh: 1 mark"]),
  v("Find the volume and total surface area of a cube of side 4 cm.", "Volume = 4³ = 64 cm³ and total surface area = 6 × 16 = 96 cm².", ["Volume: 1 mark", "Area: 1 mark"]),
  v("The volume of a cube is 64 cm³. Find its total surface area.", "a³ = 64 gives a = 4 cm, so the area is 6 × 16 = 96 cm².", ["Side 4 cm: 1 mark", "96 cm²: 1 mark"]),
  v("How many cubes of side 20 cm can be packed in a box of side 2 m?", "200 cm holds 10 cubes along each edge, so 10 × 10 × 10 = 1000.", ["10 per edge: 1 mark", "1000: 1 mark"]),
  v("Faces of a cuboid meeting at a corner have areas 6, 15 and 10 cm². Find the volume.", "(lwh)² = 6 × 15 × 10 = 900, so volume = 30 cm³.", ["(lwh)² = 900: 1 mark", "30 cm³: 1 mark"]),
  v("A cube of side 4 cm is cut into cubes of side 1 cm. Find the ratio of the surface areas.", "Original 96 cm², small cubes 64 × 6 = 384 cm², ratio 1 : 4.", ["Both areas: 1 mark", "Ratio: 1 mark"]),
  v("A painted 5 cm cube is cut into 1 cm cubes. How many have three and two painted faces?", "Three faces: 8 corners. Two faces: 12 × 3 = 36.", ["8: 1 mark", "36: 1 mark"], "sv_painted"),
  v("Define a right circular cylinder and an oblique cylinder.", "In a right circular cylinder the axis is perpendicular to the circular base; if the axis is slanted it is oblique.", ["Right cylinder: 1 mark", "Oblique: 1 mark"], "sv_cylinder"),
  v("Write the curved and total surface areas of a cylinder.", "CSA = 2πrh and TSA = 2πr(h + r).", ["CSA: 1 mark", "TSA: 1 mark"]),
  v("A kaleidoscope is 25 cm long with radius 3.5 cm. Find its curved surface area.", "CSA = 2 × ⟦22¦7⟧ × 3.5 × 25 = 550 cm².", ["Formula: 1 mark", "550 cm²: 1 mark"]),
  v("Find the volume of a cylinder of radius 7 cm and height 10 cm.", "V = ⟦22¦7⟧ × 49 × 10 = 1540 cm³.", ["Formula: 1 mark", "1540 cm³: 1 mark"]),
  v("What shape is the cross-section of a cylinder cut (i) parallel to the base and (ii) along the axis?", "(i) A circle. (ii) A rectangle.", ["Circle: 1 mark", "Rectangle: 1 mark"]),
  v("Cylinder B has twice the radius and half the height of A. Find the ratio of curved surface areas.", "CSA(A) : CSA(B) = 2πrh : 2π(2r)(h ÷ 2) = 1 : 1.", ["Setting up: 1 mark", "1 : 1: 1 mark"]),
  v("What is a right circular cone? Name its three lengths.", "The solid formed by rotating a right triangle about one leg; its lengths are the radius r, height h and slant height l.", ["Meaning: 1 mark", "r, h, l: 1 mark"], "sv_cone"),
  v("A cone has r = 6 m and h = 8 m. Find the slant height.", "l = √(36 + 64) = 10 m.", ["Theorem: 1 mark", "10 m: 1 mark"]),
  v("Find the curved surface area of a cone of radius 7 cm and slant height 10 cm.", "CSA = ⟦22¦7⟧ × 7 × 10 = 220 cm².", ["Formula: 1 mark", "220 cm²: 1 mark"]),
  v("Explain how three cones of salt show the volume of a cone.", "A cylinder and a cone of equal radius and height: three cones of salt fill the cylinder, so V of cone = ⟦1¦3⟧πr²h.", ["Experiment: 1 mark", "Formula: 1 mark"]),
  v("A conical cup is filled to half its depth. What fraction of its volume is filled?", "The water is a cone of half the radius and height, so (⟦1¦2⟧)³ = ⟦1¦8⟧.", ["Half sizes: 1 mark", "One eighth: 1 mark"], "sv_halfcup"),
  v("What is a pyramid? Write its volume.", "A solid with every point of a flat base joined to an apex; volume = ⟦1¦3⟧ × base area × height.", ["Meaning: 1 mark", "Formula: 1 mark"], "sv_pyramid"),
  v("Give two examples of pyramidal shapes.", "The Egyptian pyramids (square base) and Rubik's pyramid puzzle (triangular base); Shivling Peak too.", ["One example: 1 mark", "Another: 1 mark"]),
  v("Define a sphere and a hemisphere.", "A sphere is the set of all points in space at a given distance from a centre; a hemisphere is half a sphere cut through the centre.", ["Sphere: 1 mark", "Hemisphere: 1 mark"]),
  v("Write the surface area and volume of a sphere.", "Area = 4πr² and volume = ⟦4¦3⟧πr³.", ["Area: 1 mark", "Volume: 1 mark"], "sv_sphere"),
  v("Find the surface area of a sphere of radius 0.7 cm.", "4 × ⟦22¦7⟧ × 0.49 = 6.16 cm².", ["Formula: 1 mark", "6.16 cm²: 1 mark"]),
  v("Write the three results for a solid hemisphere.", "CSA = 2πr², TSA = 3πr², volume = ⟦2¦3⟧πr³.", ["Both areas: 1 mark", "Volume: 1 mark"]),
  v("Find the total surface area of a hemisphere of radius 21 cm.", "3 × ⟦22¦7⟧ × 441 = 4158 cm².", ["Formula: 1 mark", "4158 cm²: 1 mark"]),
  v("The moon's diameter is about one fourth of the earth's. Compare their surface areas.", "Areas scale with the square: (⟦1¦4⟧)² = 1 : 16.", ["Square rule: 1 mark", "1 : 16: 1 mark"]),
  v("What is a guesstimate? Give one use.", "A sensible estimate from assumptions and everyday knowledge when exact data are missing, such as the golgappas from a vessel.", ["Meaning: 1 mark", "Use: 1 mark"]),
  v("What are the steps of a guesstimate?", "Guess, model with shapes and formulas, state the assumptions and round, then calculate and compare.", ["Guess and model: 1 mark", "Assume and compare: 1 mark"]),
  v("Why are cubes, not spheres, used as units of volume?", "Spheres leave gaps when packed, but cubes fill space completely.", ["Gaps: 1 mark", "Cubes fill space: 1 mark"]),
  v("Find how many more unit cubes make a cube of side a into side a + 1.", "(a + 1)³ − a³ = 3a² + 3a + 1.", ["Difference: 1 mark", "Expansion: 1 mark"]),
  v("Which is more chocolate: one cube of side 50 mm or 100 cubes of side 10 mm?", "1,25,000 mm³ against 1,00,000 mm³: the single big cube.", ["Both volumes: 1 mark", "Conclusion: 1 mark"]),
  v("Why is a sphere two thirds of its enclosing cylinder?", "Cylinder volume is π r² × 2r = 2πr³ and the sphere is ⟦4¦3⟧πr³ = ⟦2¦3⟧ of it.", ["Both volumes: 1 mark", "Ratio: 1 mark"]),
  v("What does a 1 m longer string round the equator do? How high does it stand?", "It stands ⟦1¦2π⟧ m, about 16 cm, above the ground all round.", ["⟦1¦2π⟧: 1 mark", "About 16 cm: 1 mark"]),
  v("If all lengths of a solid are doubled, how do its surface area and volume change?", "The area becomes 4 times and the volume 8 times.", ["Area: 1 mark", "Volume: 1 mark"]),
  v("A sphere of radius 6 cm is melted into balls of radius 2 cm. How many are made?", "(6 ÷ 2)³ = 27 balls.", ["Ratio of radii: 1 mark", "27: 1 mark"]),
  v("Find the area to be painted inside an open tank 6 m × 4 m × 2 m.", "Base 24 m² and walls 2(6 + 4) × 2 = 40 m²: 64 m².", ["Base and walls: 1 mark", "64 m²: 1 mark"]),
  v("Find the longest rod that fits in a room 12 m × 9 m × 8 m.", "√(144 + 81 + 64) = √289 = 17 m.", ["Diagonal formula: 1 mark", "17 m: 1 mark"]),
  v("How many cubes with no paint are there in a 4 cm painted cube cut into 1 cm cubes?", "(4 − 2)³ = 8.", ["Idea (n − 2)³: 1 mark", "8: 1 mark"]),
];

export const SV9_SHORT: ShortQuestion[] = [
  s("Compare the volumes and surface areas of cube A (side 6 cm) and cuboid B (9 × 6 × 4 cm).", "Cube: V = 216 cm³, SA = 216 cm². Cuboid: V = 216 cm³, SA = 228 cm². Same volume, the cuboid has more surface.", ["Cube: 1 mark", "Cuboid: 1 mark", "Conclusion: 1 mark"]),
  s("A godown is 40 m × 25 m × 10 m. How many boxes of 2 m × 1.25 m × 1 m fill it?", "20 along the length, 20 along the width and 10 along the height, so 4000 boxes.", ["20 and 20: 1 mark", "10: 1 mark", "4000: 1 mark"]),
  s("Two cubes of volume 125 cm³ are joined end to end. Find the surface area of the cuboid.", "Side 5 cm; cuboid 10 × 5 × 5; TSA = 2(50 + 25 + 50) = 250 cm².", ["Side 5 cm: 1 mark", "Dimensions: 1 mark", "250 cm²: 1 mark"]),
  s("A painted cube of side 5 cm is cut into 1 cm cubes. Show that the numbers of cubes add to 125.", "Three faces 8, two faces 36, one face 54 and no face 27; 8 + 36 + 54 + 27 = 125.", ["8 and 36: 1 mark", "54 and 27: 1 mark", "Sum: 1 mark"], "sv_painted"),
  s("Pool A is 8 ft deep, 50 ft × 20 ft and pool B is 6 ft deep, 100 ft × 15 ft. Compare their water and depth.", "A holds 8000 ft³ and B 9000 ft³. B is shallower and longer but needs more water and land; A uses less water but is deep.", ["Volume of A: 1 mark", "Volume of B: 1 mark", "Comparison: 1 mark"]),
  s("Radii of two cylinders are 2 : 3 and heights 3 : 2. Find the ratios of volumes and curved surface areas.", "Volumes (4 × 3) : (9 × 2) = 2 : 3. CSAs (2 × 3) : (3 × 2) = 1 : 1.", ["Volume ratio: 2 marks", "CSA ratio: 1 mark"]),
  s("A cube of edge r is cut into the largest cylinder. Find its volume.", "Radius r ÷ 2 and height r, so V = π(⟦r¦2⟧)² × r = ⟦πr³¦4⟧.", ["Radius and height: 1 mark", "Substitution: 1 mark", "Result: 1 mark"]),
  s("A 12 cm cube is melted into rods of radius 2 cm and height 12 cm. How many complete rods are made?", "Cube 1728 cm³; one rod ⟦22¦7⟧ × 4 × 12 ≈ 150.86 cm³; 1728 ÷ 150.86 ≈ 11.45, so 11 rods.", ["Cube volume: 1 mark", "Rod volume: 1 mark", "11 rods: 1 mark"]),
  s("A cone has slant height 21 m and base diameter 24 m. Find its total surface area.", "r = 12 m, TSA = πr(l + r) = ⟦22¦7⟧ × 12 × 33 ≈ 1244.57 m².", ["r = 12: 1 mark", "Formula: 1 mark", "1244.57 m²: 1 mark"]),
  s("A cone has height 16 cm and radius 12 cm. Find its slant height and curved surface area.", "l = √(256 + 144) = 20 cm and CSA = ⟦22¦7⟧ × 12 × 20 ≈ 754.29 cm².", ["l = 20: 1 mark", "Formula: 1 mark", "754.29 cm²: 1 mark"]),
  s("A cone of height 15 cm has volume 1570 cm³. Find its radius (π = 3.14).", "⟦1¦3⟧ × 3.14 × r² × 15 = 1570, so 15.7r² = 1570, r² = 100 and r = 10 cm.", ["Equation: 1 mark", "r² = 100: 1 mark", "r = 10: 1 mark"]),
  s("Find the sheet needed for 10 conical caps of radius 7 cm and height 24 cm.", "l = 25 cm; one cap = ⟦22¦7⟧ × 7 × 25 = 550 cm²; ten caps 5500 cm².", ["l = 25: 1 mark", "550 cm²: 1 mark", "5500 cm²: 1 mark"]),
  s("A conical tent has height 8 m and radius 6 m. Find the length of 3 m wide tarpaulin with 20 cm extra (π = 3.14).", "l = 10 m, CSA = 188.4 m². Length = 188.4 ÷ 3 + 0.2 = 63 m.", ["l and CSA: 2 marks", "63 m: 1 mark"]),
  s("A 6, 8, 10 right triangle is rotated about the side of 8 cm. Find the volume and curved surface of the solid in terms of π.", "A cone with h = 8, r = 6, l = 10: V = ⟦1¦3⟧π × 36 × 8 = 96π cm³ and CSA = π × 6 × 10 = 60π cm².", ["r, h, l: 1 mark", "Volume: 1 mark", "CSA: 1 mark"]),
  s("Two spheres of the same metal weigh 5920 g and 740 g; the smaller has diameter 5 cm. Find the radius of the larger.", "Volume ratio 8, radius ratio 2; smaller radius 2.5 cm so larger 5 cm.", ["Ratio 8: 1 mark", "Radius ratio 2: 1 mark", "5 cm: 1 mark"]),
  s("16 spheres of radius 2 cm are packed in a box 16 × 8 × 8 cm and liquid fills the rest. Find the volume of liquid.", "Box 1024 cm³; spheres 16 × ⟦4¦3⟧π × 8 ≈ 536 cm³; liquid ≈ 488 cm³.", ["Box: 1 mark", "Spheres: 1 mark", "488 cm³: 1 mark"]),
  s("The volume of a sphere increases by 72.8% when the radius increases by x%. Find x.", "(1 + ⟦x¦100⟧)³ = 1.728 = (1.2)³, so x = 20.", ["Equation: 1 mark", "Cube root: 1 mark", "x = 20: 1 mark"]),
  s("A dome with base circumference 35.2 m is painted at 10 per 100 cm². Find the cost.", "r = 5.6 m; CSA = 2πr² = 197.12 m² = 19,71,200 cm²; cost 1,97,120.", ["r = 5.6 m: 1 mark", "Area: 1 mark", "Cost: 1 mark"]),
  s("The surface area of a sphere of radius 5 cm is five times the curved surface of a cone of radius 4 cm. Find the volume of the cone.", "4π × 25 = 5π × 4l gives l = 5 cm, h = 3 cm, V = ⟦1¦3⟧π × 16 × 3 = 16π cm³.", ["l = 5: 1 mark", "h = 3: 1 mark", "V = 16π: 1 mark"]),
  s("A glass of radius 4 cm has water up to 16 cm. How many marbles of radius 1 cm raise it to 20 cm?", "Extra volume 64π, one marble ⟦4¦3⟧π, number = 48.", ["Extra volume: 1 mark", "One marble: 1 mark", "48: 1 mark"]),
];
