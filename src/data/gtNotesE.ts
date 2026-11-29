import type { CTopic } from "./carbonNotesTypes";
import { ex, more } from "./gtNotesA";

// Topics 28 to 33: the Competition Corner (beyond the textbook, from the teacher's notes) and the mind map.

export const GT_E: CTopic[] = [
  {
    id: "g28", category: "Competition", title: "Competition Corner: Euler's Formula", heading: "F + V − E = 2",
    sub: "One rule for faces, vertices and edges.",
    blocks: [
      { t: "key", title: "Euler's formula", s: "For every solid with flat faces and no holes (that bulges outwards everywhere): **F + V − E = 2**, where F = faces, V = vertices and E = edges." },
      { t: "table", head: ["Solid", "F", "V", "E", "F + V − E"], rows: [
        ["Cube or cuboid", "6", "8", "12", "2"], ["Triangular prism", "5", "6", "9", "2"], ["Square pyramid", "5", "5", "8", "2"], ["Tetrahedron", "4", "4", "6", "2"],
        ["Octahedron", "8", "6", "12", "2"], ["Dodecahedron", "12", "20", "30", "2"], ["Icosahedron", "20", "12", "30", "2"],
      ] },
      { t: "p", s: "**Platonic solids:** the 5 solids whose faces are identical regular polygons with the same number meeting at every vertex. They are the tetrahedron, cube, octahedron, dodecahedron and icosahedron." },
      ex(15, "A solid has 12 faces and 30 edges. How many vertices does it have?", ["F + V − E = 2", "12 + V − 30 = 2", "V = 20 (a dodecahedron)"], "20 vertices"),
      ex(16, "A polyhedron has 8 vertices and 12 faces. Find the number of edges.", ["F + V − E = 2", "12 + 8 − E = 2", "E = 18"], "18 edges"),
      ex(17, "Is a polyhedron with 10 faces, 20 edges and 15 vertices possible?", ["F + V − E = 10 + 15 − 20 = 5", "Euler's formula needs 2"], "Not possible"),
    ],
  },
  {
    id: "g29", category: "Competition", title: "Competition Corner: Painted Cubes", heading: "Paint, Cut and Count",
    sub: "Corners, edges, faces and the inside.",
    blocks: [
      { t: "p", s: "A cube painted on all faces is cut into n × n × n small cubes." },
      { t: "dia", id: "gt_painted" },
      { t: "table", head: ["Small cubes with", "Where they are", "Number"], rows: [["3 faces painted", "Corners", "8"], ["2 faces painted", "Edges (not corners)", "12(n − 2)"], ["1 face painted", "Middle of each face", "6(n − 2)^{2}"], ["0 faces painted", "Hidden inside", "(n − 2)^{3}"]] },
      ex(18, "A cube of side 4 cm is painted on all faces and cut into 1 cm cubes. How many small cubes have (i) 3 faces (ii) 2 faces (iii) 1 face (iv) no face painted?",
        ["n = 4", "(i) 3 faces: 8", "(ii) 2 faces: 12 × (4 − 2) = 24", "(iii) 1 face: 6 × (4 − 2)^{2} = 24", "(iv) none: (4 − 2)^{3} = 8", "Check: 8 + 24 + 24 + 8 = 64 = 4^{3}"], "8, 24, 24 and 8"),
      ex(26, "A 3 × 3 × 3 cube is made from 27 small cubes. If the outer layer is removed, how many cubes are left?", ["Inner cube = (3 − 2)^{3} = 1", "So 26 cubes formed the outer layer"], "1 cube"),
      ex(27, "A cuboid 5 cm × 3 cm × 1 cm is painted outside and cut into 1 cm cubes. How many cubes are there, and how many have no painted face?",
        ["Total = 5 × 3 × 1 = 15", "The cuboid is only 1 cm thick, so every cube touches the top and bottom faces"], "15 cubes, none of them unpainted"),
    ],
  },
  {
    id: "g30", category: "Competition", title: "Competition Corner: Diagonals and Paths", heading: "Formulas Used Often",
    sub: "Space diagonal and shortest surface path.",
    blocks: [
      { t: "ol", items: [
        "Diagonal of a cuboid = √(l^{2} + b^{2} + h^{2}).", "Diagonal of a cube = a√3.", "Total surface area of a cuboid = 2(lb + bh + hl).", "Total surface area of a cube = 6a^{2}.",
        "Volume of a cuboid = l × b × h, and of a cube = a^{3}.", "A cube has 12 face diagonals and 4 body (space) diagonals.",
        "Shortest path on the surface of a cuboid between opposite corners = √((a + b)^{2} + c^{2}), where c is the **largest** side.",
      ] },
      ex(19, "Find the diagonal of a cuboid 12 cm × 4 cm × 3 cm.", ["Diagonal = √(12^{2} + 4^{2} + 3^{2})", "= √(144 + 16 + 9) = √169", "= 13"], "13 cm"),
      { t: "dia", id: "gt_corner_path" },
      ex(20, "An ant walks on the surface of a cube of side 2 m from one corner to the opposite corner. Find the shortest distance.",
        ["Unfold two faces into a rectangle 4 m by 2 m", "Distance = √(4^{2} + 2^{2}) = √20", "= 2√5 ≈ 4.47 m", "Walking along the edges would be 6 m, which is longer"], "2√5 m, about 4.47 m"),
      ex(21, "A room is 6 m × 4 m × 3 m. A spider at one floor corner goes to the opposite ceiling corner along the walls, floor or ceiling. Find the shortest path.",
        ["Unfolding gives three possible lengths: √((6 + 4)^{2} + 3^{2}), √((6 + 3)^{2} + 4^{2}) and √((4 + 3)^{2} + 6^{2})", "These are √109 ≈ 10.44, √97 ≈ 9.85 and √85 ≈ 9.22", "The smallest comes from adding the two smaller sides"], "√85 m, about 9.22 m"),
    ],
  },
  {
    id: "g31", category: "Competition", title: "Competition Corner: Fractal Counting", heading: "A General Rule",
    sub: "Pieces, area and perimeter after n steps.",
    blocks: [
      { t: "ol", items: [
        "If each step keeps k pieces out of m equal pieces, the area after n steps = ([k|m])^{n}.",
        "The number of pieces after n steps = k^{n}.",
        "If each side becomes s sides, each [1|t] as long, the perimeter is multiplied by [s|t] at every step.",
      ] },
      ex(22, "How many holes are there in the Sierpinski Carpet at step 4, and how many squares remain?", ["Squares = 8^{4} = 4096", "Holes = (8^{4} − 1) ÷ 7 = 4095 ÷ 7 = 585"], "4096 squares and 585 holes"),
      ex(23, "In the Sierpinski Gasket, at which step does the area left first become less than half of the starting area?",
        ["Area at step n = ([3|4])^{n}", "Step 1: 0.75. Step 2: 0.5625. Step 3: about 0.42", "0.42 is the first value below 0.5"], "Step 3"),
      ex(24, "The Koch Snowflake starts with a triangle of side 9 cm. Find the perimeter at step 2.", ["Step 0 perimeter = 27 cm", "Each step multiplies the perimeter by [4|3]", "At step 2: perimeter is 27 × [4|3] × [4|3] = 48"], "48 cm"),
    ],
  },
  {
    id: "g32", category: "Competition", title: "Competition Corner: Dice and Euler Check", heading: "Opposite Faces",
    sub: "Reading a net, and one more formula check.",
    blocks: [
      { t: "ul", items: [
        "In a cube net, two faces separated by exactly one face in a **straight row** are opposite each other.",
        "On a standard die, **opposite faces add up to 7** (1 and 6, 2 and 5, 3 and 4).",
        "Two faces that share an edge in the net can never be opposite.",
      ] },
      { t: "dia", id: "gt_die" },
      ex(25, "On a die, 1 is opposite 6 and 2 is opposite 5. If 3 is on top and 2 is in front, which number is at the bottom?", ["Opposite faces add to 7", "The bottom is opposite to the top face 3"], "4"),
      ex(28, "How many faces, edges and vertices does a hexagonal prism have? Check Euler's formula.", ["n = 6: faces = 8, edges = 18, vertices = 12", "F + V − E = 8 + 12 − 18 = 2"], "8 faces, 18 edges, 12 vertices; the formula holds"),
      more("A cube net has the faces A, B, C, D in a straight row, in that order. Which pairs are certainly opposite?", ["A and C are separated by exactly one face: opposite", "B and D are separated by exactly one face: opposite"], "A is opposite C, and B is opposite D"),
    ],
  },
  {
    id: "g33", category: "Mind map", title: "Mind Map", heading: "The Chapter at a Glance",
    sub: "Revise everything on one page.",
    blocks: [{ t: "mindmap" }],
  },
];
