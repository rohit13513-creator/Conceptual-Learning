import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./svNotesA";

// Class IX Maths, Math of Space: Surface Area and Volume.
// Topics 7 to 14: pyramids, spheres and hemispheres, Exercise 14.4, guesstimates, end-of-topic exercises, important facts, practice,
// Competition Corner and mind map. Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a
// stacked fraction.

export const SV_B: CTopic[] = [
  {
    id: "sv7", category: "Pyramid", title: "Pyramidal Shapes", heading: "Pyramids and Their Volume",
    sub: "Base, apex, volume, famous pyramidal shapes and the cone as a pyramid.",
    blocks: [
      { t: "p", s: "**Pyramid:** a solid in which every point of a flat base (triangle, square or any closed shape) is joined to a single point, the **apex**, in a different plane." },
      { t: "dia", id: "sv_pyramid" },
      { t: "eq", lines: ["Volume of pyramid = [1|3] × area of base × height"] },
      { t: "ul", items: ["The Egyptian pyramids have square bases; Rubik's pyramid puzzle has a triangular base.", "Mountains such as Shivling Peak (Uttarakhand) and the Matterhorn (Alps) have pyramidal peaks.", "A cone is a pyramid with a circular base; the surface area of a pyramid is just the sum of the areas of its faces."] },
    ],
  },
  {
    id: "sv8", category: "Sphere", title: "Spheres and Hemispheres", heading: "Surface Area and Volume of a Sphere",
    sub: "Archimedes' result, the string activity, the volume by thin cones and the hemisphere.",
    blocks: [
      { t: "p", s: "**Sphere:** the set of all points in space at a given distance r (the radius) from a fixed point O (the centre); it is the 3D form of a circle." },
      { t: "dia", id: "sv_sphere" },
      { t: "p", s: "**Archimedes' result:** the surface area of a sphere equals the curved surface area of the cylinder of radius r and height 2r that fits tightly round it: 2πr × 2r = 4πr^{2}. This is used in a rectangular map projection of the earth, though shapes near the poles are distorted." },
      { t: "eq", lines: ["Surface area of sphere = 4πr^{2}", "Volume of sphere = [4|3]πr^{3}"] },
      { t: "ul", items: ["**Linking with the cone:** split the surface into tiny regions and join each to the centre, making many thin cones of height r. Volume = [1|3] × r × (sum of base areas) = [1|3] × r × 4πr^{2} = [4|3]πr^{3}.", "**String activity:** string that covers a ball exactly fills four circles of the same radius, showing that the surface area is 4πr^{2}."] },
      { t: "p", s: "**Hemisphere:** half of a sphere cut by a plane through its centre; it has one curved surface and one circular base (bowls, domes, igloos)." },
      { t: "eq", lines: ["CSA = 2πr^{2}", "TSA = 3πr^{2}", "Volume = [2|3]πr^{3}"] },
      exm(4, "Find the volume of water in a hemispherical bowl of radius 3.5 cm.", ["V = [2|3]πr^{3}", "= [2|3] × [22|7] × 3.5 × 3.5 × 3.5"], "about 89.8 cm^{3}"),
    ],
  },
  {
    id: "sv9", category: "Exercise 14.4", title: "Exercise Set 14.4", heading: "Point-wise Answers to Questions 24 to 31",
    sub: "Ball bearings, metal spheres, hemispheres, packing and percentage change.",
    blocks: [
      { t: "ul", items: ["**Q24.** A ball bearing of radius 0.7 cm: surface area = 4 × [22|7] × 0.49 = 6.16 cm^{2}.", "**Q25.** Two spheres of the same metal weigh 5920 g and 740 g: volume ratio = [5920|740] = 8, so the radius ratio is ∛8 = 2. The smaller has radius 2.5 cm, so the larger has radius 5 cm.", "**Q26.** The moon's diameter is about one-fourth of the earth's: ratio of surface areas = ([1|4])^{2} = 1 : 16.", "**Q27.** A hemisphere of radius 21 cm: (i) CSA = 2 × [22|7] × 441 = 2772 cm^{2}; (ii) TSA = 3 × [22|7] × 441 = 4158 cm^{2}.", "**Q28.** 16 spheres of radius 2 cm in a box 16 cm × 8 cm × 8 cm: box = 1024 cm^{3}, spheres = 16 × [4|3] × π × 8 ≈ 536.38 cm^{3}, so the liquid is about 1024 − 536.38 ≈ 488 cm^{3}.", "**Q29.** With a 10% increase in radius the new volume is (1.1)^{3} = 1.331 times the old, an increase of 33.1%.", "**Q30.** The volume rises by 72.8%: (1 + [x|100])^{3} = 1.728 = (1.2)^{3}, so x = 20.", "**Q31.** A dome with base circumference 35.2 m: 2 × [22|7] × r = 35.2 gives r = 5.6 m. CSA = 2 × [22|7] × 5.6^{2} = 197.12 m^{2} = 19,71,200 cm^{2}. Painting at 10 per 100 cm^{2} costs 1,97,120."] },
    ],
  },
  {
    id: "sv10", category: "Guesstimates", title: "Areas and Volumes in Daily Life", heading: "Guesstimates",
    sub: "Estimating with shapes, stating assumptions, golgappas and tennis balls.",
    blocks: [
      { t: "p", s: "**Guesstimate:** a sensible estimate found from assumptions, approximations and everyday knowledge when exact data are not available." },
      { t: "ol", items: ["Make a quick intuitive guess.", "Model the situation with the right shapes and formulas.", "State the assumptions and round the numbers.", "Calculate, then compare the answer with the guess."] },
      exm(5, "Lallan's cylindrical vessel (radius 10 cm) holds pani to a height of 50 cm. Estimate the golgappas he can serve.", ["Pani = π × 100 × 50 = 5000π cm^{3}", "Student 1: radius 1.5 cm, 60% filled: 8.5 cm^{3} each, about 1850 golgappas", "Student 2: radius 1.75 cm, 80% filled: 18 cm^{3} each, about 870 golgappas"], "The answer depends on the assumptions: about 870 to 1850"),
      exm(6, "Estimate the tennis balls (radius 3 cm) that fit in a room 30 ft × 30 ft × 15 ft.", ["Room = 13,500 ft^{3} ≈ 37,80,00,000 cm^{3}; one ball ≈ 113 cm^{3}", "Dividing gives about 33,45,000, only an upper bound as gaps remain", "Square stacking: 150 × 150 × 75 = 16,87,500 balls"], "About 17 lakh balls stacked squarely"),
      { t: "key", title: "Why cubes are the unit", s: "Spheres leave gaps when packed, which is why cubes, not spheres, are used as units of volume." },
    ],
  },
  {
    id: "sv11", category: "End exercises", title: "End-of-Topic Exercises", heading: "Point-wise Answers to Questions 32 to 52",
    sub: "Estimates, comparisons, ratios of solids and changes of dimension.",
    blocks: [
      { t: "ul", items: ["**Q32.** An ice cream container 10 cm × 15 cm × 20 cm holds 3000 cm^{3}. Taking a scoop as a sphere of radius 3 cm (≈ 113 cm^{3}), there are about 26 scoops.", "**Q33.** To make a cube of side a + 1 from one of side a: (a + 1)^{3} − a^{3} = 3a^{2} + 3a + 1 unit cubes more.", "**Q34.** (i) A room 9 m × 6 m × 3.5 m holds 189 m^{3} = 1,89,000 litres; drinking 2 litres a day for 75 years is about 55,000 litres, so no, only about a third. (ii) Wall area ≈ 2(9 + 6) × 3.5 = 105 m^{2}, less about 15 m^{2} for doors and windows; at about 50 bricks per m^{2} for a 23 cm wall that is roughly 4500 bricks.", "**Q35.** One cube of side 50 mm is 1,25,000 mm^{3}; 100 cubes of side 10 mm are 1,00,000 mm^{3}. The single 50 mm cube is more chocolate.", "**Q36.** About 800 crore people, about 4 per square metre, need about 2 × 10^{9} m^{2} = about 2000 km^{2}.", "**Q37.** One glass of diameter 7 cm filled to 12 cm holds [22|7] × 3.5^{2} × 12 = 462 cm^{3}; 1600 glasses hold 7,39,200 cm^{3} = 739.2 litres.", "**Q38.** 4π × 25 = 5 × π × 4 × l gives l = 5 cm, h = √(25 − 16) = 3 cm and V = [1|3] × π × 16 × 3 = 16π ≈ 50.29 cm^{3}.", "**Q39.** (i) Jupiter : Earth = ([69900|6370])^{3} ≈ 1321. (ii) Sun : Earth = ([695700|6370])^{3} ≈ 13,03,000 (about 13 lakh).", "**Q40.** The smallest cylinder round a sphere has radius r and height 2r: volume 2πr^{3}. The sphere is [4|3]πr^{3} = [2|3] × 2πr^{3}.", "**Q41.** A string 1 m longer than the equator: 2π(R + x) − 2πR = 1 gives x = [1|2π] ≈ 0.16 m (about 16 cm). It does not depend on R, so it is the same for the Moon, Jupiter and a volleyball."] },
      { t: "ul", items: ["**Q42.** A square pyramid in a cylinder (base corners on the circle, apex on the top): the square has diagonal 2r and area 2r^{2}; pyramid = [1|3] × 2r^{2} × h and cylinder = πr^{2}h, so the ratio is 2 : 3π.", "**Q43.** (i) A cuboid's length up by 1: volume up by wh. (ii) A cylinder's radius up by 1: up by π(2r + 1)h. (iii) A sphere's radius down by 1: down by [4|3]π(3r^{2} − 3r + 1).", "**Q44.** (i) a = ∛V, so S = 6(∛V)^{2}. (ii) a = √([S|6]), so V = (√([S|6]))^{3}.", "**Q45.** A glass of radius 4 cm, water at 16 cm raised to 20 cm: extra volume = π × 16 × 4 = 64π; one marble of radius 1 cm = [4|3]π; number = 64 × [3|4] = 48 marbles.", "**Q46.** A refill tube of inner radius about 1.5 mm with ink about 10 cm long: V ≈ π × 0.15^{2} × 10 ≈ 0.7 cm^{3}.", "**Q47.** A dough ball of radius 6 cm = [4|3] × π × 216 ≈ 905 cm^{3}; one chapati (a cylinder of radius 8 cm and thickness 0.2 cm) ≈ 40 cm^{3}: about 22 chapatis.", "**Q48.** (i) 150 pages of about 0.06 m^{2} each cover about 9 m^{2}, much less than a classroom floor of about 54 m^{2}: no. (ii) A store 15 ft × 20 ft × 30 ft = 9000 ft^{3} ≈ 2,55,000 litres; a copy 28 cm × 21 cm × 1 cm ≈ 0.6 litre: roughly 4 lakh copies.", "**Q49.** 800 crore people of about 0.07 m^{3} each = 5.6 × 10^{8} m^{3}; side = ∛(5.6 × 10^{8}) ≈ 820 m.", "**Q50.** 1.38 billion km^{3} of water over the earth (R ≈ 6371 km): (i) [4|3]π[(R + t)^{3} − R^{3}] = V. (ii) As t is small, t ≈ [V|4πR^{2}] ≈ 2.7 km.", "**Q51.** Taking the volume as half of the surface area: lwh = lw + wh + hl gives [1|l] + [1|w] + [1|h] = 1, so the whole-number cuboids are 3 × 3 × 3, 2 × 4 × 4 and 2 × 3 × 6.", "**Q52.** Project: split a house into cuboids (rooms), add their volumes, then add or subtract cylinders and prisms for pillars or roofs, stating every approximation made."] },
    ],
  },
  {
    id: "sv12", category: "Facts", title: "Important Facts", heading: "What to Remember",
    sub: "Equal volume and surface area, scaling, cone, sphere, half-filled cone and all formulas.",
    blocks: [
      { t: "ul", items: ["The same volume does not mean the same surface area; a cube needs the least covering among cuboids of equal volume.", "Cutting a solid into smaller pieces keeps the volume but increases the surface area.", "If lengths are scaled by k, areas scale by k^{2} and volumes by k^{3}.", "A cone is [1|3] of the cylinder with the same base and height.", "A sphere is [2|3] of the smallest cylinder that encloses it.", "Filling a cone to half its depth fills only [1|8] of it.", "A string 1 m longer than any circle stands [1|2π] m away from it."] },
      { t: "table", head: ["Solid", "Surface area", "Volume"], rows: [["Cuboid", "2(lw + wh + hl)", "lwh"], ["Cube", "6a^{2}", "a^{3}"], ["Cylinder", "CSA 2πrh; TSA 2πr(h + r)", "πr^{2}h"], ["Cone", "CSA πrl; TSA πr(l + r)", "[1|3]πr^{2}h"], ["Sphere", "4πr^{2}", "[4|3]πr^{3}"], ["Hemisphere", "CSA 2πr^{2}; TSA 3πr^{2}", "[2|3]πr^{3}"]] },
      { t: "dia", id: "sv_formulas" },
    ],
  },
  {
    id: "sv13", category: "Practice", title: "Practice Examples", heading: "Six Types of Questions",
    sub: "Cuboids, cylinders, cones, spheres, recasting and percentage change.",
    blocks: [
      { t: "h", s: "Type 1: Cuboid and cube" },
      { t: "p", s: "**Method:** use 2(lw + wh + hl) and lwh; for a cube, 6a^{2} and a^{3}." },
      exm(7, "A tank 6 m × 4 m × 2 m is open at the top. Find the area to be painted inside.", ["Base = 6 × 4 = 24 m^{2}", "Walls = 2(6 + 4) × 2 = 40 m^{2}"], "64 m^{2}"),
      { t: "h", s: "Type 2: Cylinder" },
      { t: "p", s: "**Method:** CSA 2πrh, TSA 2πr(h + r), volume πr^{2}h." },
      exm(8, "Find the volume of a cylinder of radius 7 cm and height 10 cm.", ["V = [22|7] × 49 × 10"], "1540 cm^{3}"),
      { t: "h", s: "Type 3: Cone" },
      { t: "p", s: "**Method:** find l from l^{2} = h^{2} + r^{2} first." },
      exm(9, "Find the TSA of a cone with r = 5 cm and h = 12 cm (π = 3.14).", ["l = 13 cm", "TSA = 3.14 × 5 × (13 + 5) = 3.14 × 5 × 18"], "282.6 cm^{2}"),
      { t: "h", s: "Type 4: Sphere and hemisphere" },
      { t: "p", s: "**Method:** 4πr^{2} and [4|3]πr^{3}; halve for a hemisphere and add πr^{2} for its base." },
      exm(10, "Find the volume of a sphere of radius 21 cm.", ["V = [4|3] × [22|7] × 9261"], "38808 cm^{3}"),
      { t: "h", s: "Type 5: Melting and recasting" },
      { t: "p", s: "**Method:** the volume stays the same; number of pieces = [volume of the big solid|volume of one piece]." },
      exm(11, "A sphere of radius 6 cm is melted into spheres of radius 2 cm. How many are made?", ["Number = ([6|2])^{3} = 3^{3}"], "27 spheres"),
      { t: "h", s: "Type 6: Percentage change" },
      { t: "p", s: "**Method:** multiply by the scale factor raised to the power 2 (area) or 3 (volume)." },
      exm(12, "The radius of a sphere is doubled. Find the change in surface area.", ["New area = 2^{2} = 4 times the old"], "4 times: an increase of 300%"),
    ],
  },
  {
    id: "sv14", category: "Competition Corner", title: "Competition Corner", heading: "Exam-Style Problems With Quick Results",
    sub: "Diagonals, ratios of solids, hollow pipes, unpainted cubes and lead shots.",
    blocks: [
      { t: "key", title: "Useful results", s: "1) Diagonal of a cuboid = √(l^{2} + w^{2} + h^{2}); diagonal of a cube = a√3. 2) A cylinder, cone and sphere of the same radius r and height 2r have volumes in the ratio 3 : 1 : 2. 3) Volume of material in a hollow cylinder = πh(R^{2} − r^{2}). 4) Unit cubes with no painted face in an n-cube = (n − 2)^{3}." },
      exm(13, "Find the longest rod that fits in a room 12 m × 9 m × 8 m.", ["Given: a cuboid", "Idea: its diagonal √(144 + 81 + 64) = √289", "Check: 17^{2} = 289"], "17 m"),
      exm(14, "A cone, a hemisphere and a cylinder stand on equal bases with equal heights r. Find the ratio of their volumes.", ["Given: h = r", "Idea: [1|3]πr^{3} : [2|3]πr^{3} : πr^{3}", "Multiply by 3", "Check: cone + hemisphere = cylinder"], "1 : 2 : 3"),
      exm(15, "A hollow pipe has outer radius 5 cm, inner radius 4 cm and length 14 cm. Find the volume of metal.", ["Given: R = 5, r = 4, h = 14", "Idea: πh(R^{2} − r^{2})", "= [22|7] × 14 × 9", "Check: 1100 − 704 = 396"], "396 cm^{3}"),
      exm(16, "A 4 cm cube painted on all faces is cut into 1 cm cubes. How many have no paint?", ["Given: n = 4", "Idea: (n − 2)^{3} = 2^{3}", "Check: 8 + 24 + 24 + 8 = 64"], "8"),
      exm(17, "How many lead shots of radius 1 cm can be made from a cuboid 11 cm × 8 cm × 3 cm?", ["Given: V = 264 cm^{3}", "Idea: one shot = [4|3] × [22|7] = [88|21] cm^{3}", "Number = 264 × [21|88]", "Check: 63 × [88|21] = 264"], "63 shots"),
      exm(18, "The CSA of a cylinder is 880 cm^{2} and its radius is 10 cm. Find its volume.", ["Given: 2πrh = 880", "Idea: find h first; 2πr = [440|7], so h = 880 × [7|440] = 14 cm", "V = [22|7] × 100 × 14", "Check: [22|7] × 100 × 14 = 4400"], "4400 cm^{3}"),
    ],
  },
  {
    id: "sv15", category: "Mind map", title: "Mind Map", heading: "Surface Area and Volume at a Glance",
    sub: "How the cuboid, cylinder, cone, pyramid and sphere connect.",
    blocks: [{ t: "mindmap" }],
  },
];
