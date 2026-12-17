import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class IX Maths (Ganita Manjari, Part II, Chapter 14), Math of Space: Surface Area and Volume.
// Topics 1 to 6: cuboids and cubes, Exercise 14.1, cylinders, Exercise 14.2, cones, Exercise 14.3.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

/** a solved example with the number it has in the teacher's notes */
export const exm = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const SV_A: CTopic[] = [
  {
    id: "sv1", category: "Cuboid", title: "Cuboids and Cubes", heading: "Total Surface Area and Volume",
    sub: "Faces, total surface area, volume, why V = lwh, cube numbers and a comparison.",
    blocks: [
      { t: "ul", items: ["**Cuboid:** a solid with six rectangular faces, the three-dimensional form of a rectangle, fixed by its length l, width w and height h.", "**Total surface area (TSA):** the sum of the areas of all the faces of a solid.", "**Volume:** the amount of three-dimensional space a solid or container occupies, measured in cubic units (m^{3}, cm^{3}); a unit cube has volume 1 cubic unit."] },
      { t: "dia", id: "sv_cuboid" },
      { t: "eq", lines: ["TSA of cuboid = 2(lw + wh + hl)", "Volume of cuboid = lwh"] },
      { t: "p", s: "**Why V = lwh:** think of the cuboid as a stack of very thin rectangular sheets l × w, like a pack of cards. The stack rises to height h, so volume = area of base × height = lwh." },
      { t: "p", s: "**Cube:** a cuboid with l = w = h = a; it is a particular case of the cuboid." },
      { t: "eq", lines: ["TSA of cube = 6a^{2}", "Volume of cube = a^{3}"] },
      { t: "note", title: "Cube numbers", s: "1, 8, 27, 64, ... are the volumes of cubes of sides 1, 2, 3, 4, ... units." },
      exm(1, "Cube A has side 6 cm and cuboid B is 9 cm × 6 cm × 4 cm. Compare their volumes and surface areas.", ["Cube A: V = 6^{3} = 216 cm^{3} and SA = 6 × 36 = 216 cm^{2}", "Cuboid B: V = 9 × 6 × 4 = 216 cm^{3} and SA = 2(54 + 24 + 36) = 228 cm^{2}", "Same volume, but the cuboid has the greater surface area"], "Equal volumes; B has 12 cm^{2} more surface area"),
      { t: "key", title: "Why it matters", s: "For the same capacity a cube needs less covering material; a cuboid exposes more area, which is useful in packaging and heat transfer." },
    ],
  },
  {
    id: "sv2", category: "Exercise 14.1", title: "Exercise Set 14.1", heading: "Point-wise Answers to Questions 1 to 9",
    sub: "Cubes, packing boxes, joining and cutting solids, painted cubes and pools.",
    blocks: [
      { t: "ul", items: ["**Q1.** A cube of volume 64 cm^{3} has a = 4 cm, so TSA = 6 × 16 = 96 cm^{2}.", "**Q2.** 2 m = 200 cm, so 10 cubes of side 20 cm fit along each edge: 10 × 10 × 10 = 1000 cubes.", "**Q3.** A godown 40 m × 25 m × 10 m and boxes 2 m × 1.25 m × 1 m: along the edges [40|2] = 20, [25|1.25] = 20 and [10|1] = 10, so 20 × 20 × 10 = 4000 boxes.", "**Q4.** Two cubes of volume 125 cm^{3} (side 5 cm) joined end to end make a cuboid 10 cm × 5 cm × 5 cm with TSA = 2(50 + 25 + 50) = 250 cm^{2}.", "**Q5.** A cube of side 4 cm (6 × 16 = 96 cm^{2}) cut into 64 cubes of side 1 cm (64 × 6 = 384 cm^{2}): ratio 96 : 384 = 1 : 4. The volume stays the same but the surface area grows a lot.", "**Q6.** Faces meeting at a corner have areas 6, 15 and 10 cm^{2}: lw × wh × hl = (lwh)^{2} = 900, so the volume = 30 cm^{3}."] },
      { t: "dia", id: "sv_painted" },
      { t: "ul", items: ["**Q7.** A painted cube of side 5 cm cut into 1 cm cubes: (i) exactly three faces painted (corners): 8. (ii) exactly two (edge cubes without corners): 12 × 3 = 36. (iii) exactly one (face centres): 6 × 3 × 3 = 54. (iv) none (inner cube): 3 × 3 × 3 = 27. Check: 8 + 36 + 54 + 27 = 125.", "**Q8.** Integer cuboids with TSA 100 cm^{2} need ab + bc + ca = 50 with a ≤ b ≤ c, so 3a^{2} ≤ 50 and a ≤ 4. Write it as (a + b)(a + c) = 50 + a^{2}. a = 1: 51 = 3 × 17 gives b = 2, c = 16. a = 2: 54 = 6 × 9 gives b = 4, c = 7. a = 3: 59 is prime. a = 4: 66 = 6 × 11 needs b = 2 < a. So there are exactly two cuboids: 1 × 2 × 16 and 2 × 4 × 7 (in cm).", "**Q9.** Pool A is 8 ft deep × 50 ft × 20 ft and pool B is 6 ft deep × 100 ft × 15 ft (1 ft^{3} ≈ 28.3 litres). A holds 8000 ft^{3} ≈ 2,26,400 litres and B holds 9000 ft^{3} ≈ 2,54,700 litres. B is shallower (safer for students) and longer (better for laps) but needs more water and land; A uses less water and space but is deep for young swimmers."] },
    ],
  },
  {
    id: "sv3", category: "Cylinder", title: "Right Circular Cylinder", heading: "Curved Surface, Total Surface and Volume",
    sub: "Right and oblique cylinders, cross-sections, the curved surface as a rectangle.",
    blocks: [
      { t: "p", s: "**Right circular cylinder:** a cylinder with circular cross-sections whose axis is perpendicular to its circular base; when the axis is slanted it is an **oblique cylinder**." },
      { t: "p", s: "**Cross-section:** the shape got by taking an extremely thin slice of a solid. A cylinder cut parallel to its base gives a circle; cut parallel to its axis it gives a rectangle." },
      { t: "p", s: "**For example:** an MRI scan shows thin slices of the body, so each picture is a cross-section." },
      { t: "dia", id: "sv_cylinder" },
      { t: "eq", lines: ["CSA = 2πrh", "TSA (closed at both ends) = 2πrh + 2πr^{2} = 2πr(h + r)", "Open at one end (tumbler) = 2πrh + πr^{2} = πr(2h + r)", "Volume = πr^{2}h"] },
      { t: "key", title: "Picture it", s: "A cylinder is like a stack of thin circular khakhras: volume = cross-sectional area × height." },
      exm(2, "Savitri makes a kaleidoscope of length 25 cm and radius 3.5 cm. Find the chart paper for its curved surface (π = [22|7]).", ["CSA = 2πrh", "= 2 × [22|7] × 3.5 × 25"], "550 cm^{2}"),
    ],
  },
  {
    id: "sv4", category: "Exercise 14.2", title: "Exercise Set 14.2", heading: "Point-wise Answers to Questions 10 to 14",
    sub: "Ratios of cylinders, a cylinder in a cube, percentage changes and melting.",
    blocks: [
      { t: "ul", items: ["**Q10.** B has twice the radius and half the height of A: CSA ratio 2πrh : 2π(2r)([h|2]) = 1 : 1; volume ratio πr^{2}h : π(4r^{2})([h|2]) = 1 : 2.", "**Q11.** Radii 2 : 3 and heights 3 : 2: volumes (4 × 3) : (9 × 2) = 12 : 18 = 2 : 3; CSAs (2 × 3) : (3 × 2) = 1 : 1.", "**Q12.** The largest cylinder cut from a cube of edge r cm has radius [r|2] and height r: V = π([r|2])^{2} × r = [πr^{3}|4] cm^{3}.", "**Q13.** Radius up by 10% and height down by x% with the volume unchanged: (1.1)^{2}(1 − [x|100]) = 1, so 1 − [x|100] = [100|121] and x = [2100|121] ≈ 17.36.", "**Q14.** A 12 cm cube melted into rods of radius 2 cm and height 12 cm: (i) 12^{3} = 1728 cm^{3}; (ii) [22|7] × 4 × 12 ≈ 150.86 cm^{3}; (iii) 1728 ÷ 150.86 ≈ 11.45, so 11 complete rods."] },
    ],
  },
  {
    id: "sv5", category: "Cone", title: "Cones", heading: "Slant Height, Surface Area and Volume",
    sub: "Making a cone, why CSA = πrl, the three cones of salt and Archimedes.",
    blocks: [
      { t: "p", s: "**Right circular cone:** the solid formed when a right triangle is rotated about one of its legs; r is the base radius, h the height and l the slant height." },
      { t: "dia", id: "sv_cone" },
      { t: "eq", lines: ["l^{2} = h^{2} + r^{2}", "CSA = πrl", "TSA = πrl + πr^{2} = πr(l + r)", "Volume = [1|3]πr^{2}h = [1|3] × area of base × height"] },
      { t: "p", s: "**Why CSA = πrl:** unrolled, the curved surface is a sector of radius l and arc 2πr. Cut it into thin triangles of height l: CSA = [1|2] × (sum of bases) × l = [1|2] × 2πr × l = πrl." },
      { t: "ul", items: ["**Checking the volume by experiment:** take a cylinder and a paper cone of the same radius and height. Three cones full of fine salt fill the cylinder exactly, so the cone has [1|3] of the volume.", "Clay moulded as one cylinder can be reshaped into exactly three such cones."] },
      { t: "note", title: "History", s: "Archimedes (c. 225 BCE) found the volume of the cone, and also the surface area and volume of the sphere." },
      exm(3, "A 5-12-13 right triangle is rotated about the side of 12 cm. Find the volume of the solid.", ["5^{2} + 12^{2} = 13^{2}: a right triangle", "It forms a cone with h = 12 and r = 5", "V = [1|3] × π × 25 × 12"], "100π cm^{3}"),
    ],
  },
  {
    id: "sv6", category: "Exercise 14.3", title: "Exercise Set 14.3", heading: "Point-wise Answers to Questions 15 to 23",
    sub: "Areas and volumes of cones, tents, caps and a half-filled cup.",
    blocks: [
      { t: "ul", items: ["**Q15.** l = 21 m, diameter 24 m, so r = 12 m: TSA = πr(l + r) = [22|7] × 12 × 33 ≈ 1244.57 m^{2}.", "**Q16.** CSA = [22|7] × 7 × 10 = 220 cm^{2}.", "**Q17.** h = 16 cm, r = 12 cm: l = √(256 + 144) = 20 cm; CSA = [22|7] × 12 × 20 ≈ 754.29 cm^{2} and TSA = [22|7] × 12 × 32 ≈ 1206.86 cm^{2}.", "**Q18.** [1|3] × 3.14 × r^{2} × 15 = 1570 gives 15.7r^{2} = 1570, so r^{2} = 100 and r = 10 cm.", "**Q19.** (i) [22|7] × r × 14 = 308 gives 44r = 308, so r = 7 cm. (ii) TSA = 308 + [22|7] × 49 = 462 cm^{2}.", "**Q20.** A joker's cap with r = 7 cm, h = 24 cm: l = √(49 + 576) = 25 cm; one cap = [22|7] × 7 × 25 = 550 cm^{2} and 10 caps = 5500 cm^{2}.", "**Q21.** A conical tent with h = 8 m, r = 6 m: l = √(64 + 36) = 10 m; CSA = 3.14 × 6 × 10 = 188.4 m^{2}. With 3 m wide tarpaulin and 20 cm extra: length = [188.4|3] + 0.2 = 63 m.", "**Q22.** A 6-8-10 right triangle rotated about the side of 8 cm: a cone with h = 8, r = 6, l = 10. V = [1|3] × π × 36 × 8 = 96π ≈ 301.71 cm^{3}; CSA = π × 6 × 10 = 60π ≈ 188.57 cm^{2}."] },
      { t: "dia", id: "sv_halfcup" },
      { t: "ul", items: ["**Q23.** A conical cup filled to half its depth holds a smaller cone with half the height and half the radius: its volume is ([1|2])^{3} = [1|8] of the cup."] },
    ],
  },
];
