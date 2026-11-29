import type { CTopic } from "./carbonNotesTypes";
import { ex, more } from "./gtNotesA";

// Topics 6 to 14: visualising solids, profiles, faces, edges and vertices, prisms and pyramids, and nets.

export const GT_B: CTopic[] = [
  {
    id: "g6", category: "Solids", title: "Building in Imagination", heading: "See the Shape in Your Mind",
    sub: "Cutting the corners of squares and triangles.",
    blocks: [
      { t: "ul", items: [
        "**Visualisation:** seeing and changing a shape in the mind, without drawing it.",
        "Nikola Tesla, the great inventor, said that he built and improved his machines entirely in his mind before making them.",
      ] },
      { t: "dia", id: "gt_cuts" },
      ex(4, "Cut off the four corners of a square, each cut joining the midpoints of two adjacent sides. What shape is left? How can the corners make another square?",
        ["The cuts join the four midpoints, so a smaller tilted square is left", "Its area is half of the original square", "The 4 cut corners are right isosceles triangles", "Placing them with their right angles together makes another square of the same size"], "A smaller square; the 4 corners make one more square equal to it"),
      ex(5, "Mark each side of an equilateral triangle into thirds and cut off each corner up to the marks. What shape is left?",
        ["Each cut removes a small equilateral triangle whose side is one third of the original side", "6 sides remain, each one third of the original side", "All angles become 120°"], "A regular hexagon"),
      ex(6, "Mark each side of a square into thirds and cut off each corner up to the marks. What shape is left?",
        ["4 cuts make 4 new sides, and 4 middle thirds remain", "So there are 8 sides", "The cut sides (diagonals of small squares) are longer than the middle thirds"], "An octagon, but not a regular one"),
    ],
  },
  {
    id: "g7", category: "Solids", title: "Profiles of Solids", heading: "The Outline from One Viewpoint",
    sub: "One solid, different outlines.",
    blocks: [
      { t: "key", title: "Profile", s: "A **profile** is the outline of a solid seen from one particular viewpoint." },
      { t: "ul", items: [
        "The same solid can have **very different** profiles from different viewpoints, just as an elephant looks different from the side and from the front.",
        "A shadow, or the hole a cartoon character makes when bursting through a wall, shows a profile.",
      ] },
      { t: "dia", id: "gt_profiles" },
      { t: "table", head: ["Profile(s)", "A possible solid"], rows: [
        ["Square", "Cube"], ["Circle", "Sphere, or a cylinder seen from the top"], ["Triangle", "Cone from the side, or a triangular prism from its end"],
        ["Rectangle and circle", "Cylinder (side and top)"], ["Circle and triangle", "Cone (top and side)"], ["Rectangle and triangle", "Triangular prism"],
        ["Trapezium and circle", "Bucket shape (frustum of a cone)"], ["Pentagon and rectangle", "Pentagonal prism"],
      ] },
      { t: "note", title: "Not unique", s: "These solids are not the only answers. Often **more than one solid** gives the same pair of profiles." },
      more("Name two different solids that can show a square profile.", ["A cube seen straight at a face", "A cylinder whose height equals its diameter, seen from the side", "A square pyramid seen from straight above also has a square outline"], "A cube and a suitable cylinder (a square pyramid also works)"),
    ],
  },
  {
    id: "g8", category: "Solids", title: "Faces, Edges and Vertices", heading: "The Three Parts of a Solid",
    sub: "Solids made from flat sheets.",
    blocks: [
      { t: "p", s: "Many solids can be made by **folding flat sheets** such as paper, cardboard or metal. This is one way of manufacturing hollow solids." },
      { t: "dia", id: "gt_solids" },
      { t: "p", s: "A solid with flat surfaces is described by three parts." },
      { t: "ol", items: [
        "**Faces:** the flat surfaces that form the boundary of the solid.",
        "**Edges:** the line segments that form the sides of the faces.",
        "**Vertices:** the points where the edges meet.",
      ] },
      { t: "dia", id: "gt_fev" },
      { t: "key", title: "Cube or cuboid", s: "**6 faces, 12 edges, 8 vertices.**" },
      more("Count the faces, edges and vertices of a square pyramid.", ["Faces: the square base and 4 triangles = 5", "Edges: 4 round the base and 4 going to the top = 8", "Vertices: 4 on the base and 1 at the top = 5"], "5 faces, 8 edges, 5 vertices"),
    ],
  },
  {
    id: "g9", category: "Solids", title: "Prisms and Pyramids", heading: "Named by Their Polygon",
    sub: "Formulas for faces, edges and vertices.",
    blocks: [
      { t: "key", title: "Prism", s: "A **prism** has two **congruent** (exactly the same shape and size) polygons as opposite faces, with edges joining their matching vertices. All the other faces are **parallelograms**." },
      { t: "dia", id: "gt_prisms" },
      { t: "key", title: "Pyramid", s: "A **pyramid** has a polygon as its base and a point outside it, with edges joining that point to every vertex of the base. A triangular pyramid is also called a **tetrahedron**." },
      { t: "dia", id: "gt_pyramids" },
      { t: "table", head: ["Solid (n-sided polygon)", "Faces", "Edges", "Vertices"], rows: [["Prism", "n + 2", "3n", "2n"], ["Pyramid", "n + 1", "2n", "n + 1"]] },
      ex(7, "Find the faces, edges and vertices of (i) a prism whose congruent polygons have 10 sides (ii) a pyramid whose base has 10 sides.",
        ["(i) Prism: faces = 10 + 2 = 12, edges = 3 × 10 = 30, vertices = 2 × 10 = 20", "(ii) Pyramid: faces = 10 + 1 = 11, edges = 2 × 10 = 20, vertices = 10 + 1 = 11"], "Prism: 12, 30, 20. Pyramid: 11, 20, 11"),
    ],
  },
  {
    id: "g10", category: "Nets", title: "Nets of a Cube", heading: "Unfold the Solid",
    sub: "The 11 nets, and how to test a shape.",
    blocks: [
      { t: "key", title: "Net", s: "A **net** is a flat shape that can be folded to make a solid. It is what we get by 'unfolding' a solid onto a flat surface. Extra flaps used for gluing are **not** part of the net." },
      { t: "dia", id: "gt_cube_fold" },
      { t: "p", s: "While making a real solid from a net, remember two practical points: the material must be **sturdy** enough to stand, and there must be a way to **join** the faces, such as cello tape or extra flaps (as in packaging boxes)." },
      { t: "ul", items: [
        "A cube has **11 different nets**.",
        "Two nets are counted as the same if one can be **turned or flipped** to get the other.",
        "**Quick check:** two opposite faces of the cube never share an edge in the net.",
      ] },
      { t: "dia", id: "gt_six_shapes" },
      ex(8, "Which of the shapes (i) to (vi) are nets of a cube?", [
        "(i) A row of 4 with 2 squares on top, one sticking out: two faces overlap on folding, so not a net",
        "(ii) Two rows of 3, shifted (the 3-3 net): a net",
        "(iii) A staircase of 2-2-2: a net",
        "(iv) A row of 4 with one square above and one below the same square: a net",
        "(v) A row of 4 with 2 squares below the same square: the lowest square overlaps a side face and the top is missing, so not a net",
        "(vi) A row of 4 with one square above and one below: a net",
      ], "Nets: (ii), (iii), (iv) and (vi)"),
      { t: "h", s: "The 11 nets fall into four families" },
      { t: "dia", id: "gt_eleven" },
      { t: "ol", items: ["**1-4-1:** a row of 4, with one square on each side (6 nets).", "**2-3-1:** rows of 2, 3 and 1 (3 nets).", "**2-2-2:** a staircase of three pairs (1 net).", "**3-3:** two rows of 3, shifted (1 net)."] },
    ],
  },
  {
    id: "g11", category: "Nets", title: "Nets of Cuboids", heading: "Three Pairs of Rectangles",
    sub: "Drawing a net with the correct lengths.",
    blocks: [
      { t: "ul", items: [
        "A cuboid with length l, width w and height h has **three pairs** of equal faces: two of l × w, two of l × h and two of w × h.",
        "In the net, edges that will be glued together must have the **same length**.",
      ] },
      { t: "dia", id: "gt_cuboid_nets" },
      more("Find the area of the net of a cuboid with sides 5 cm, 3 cm and 1 cm.", ["Two faces 5 × 3 = 15 cm^{2} each", "Two faces 5 × 1 = 5 cm^{2} each", "Two faces 3 × 1 = 3 cm^{2} each", "Total = 2 × (15 + 5 + 3) = 46 cm^{2}"], "46 cm^{2}"),
    ],
  },
  {
    id: "g12", category: "Nets", title: "Tetrahedron, Pyramid and Prism", heading: "Nets of Other Solids",
    sub: "Which shapes really fold up?",
    blocks: [
      { t: "ul", items: [
        "**Regular tetrahedron:** a tetrahedron whose 4 faces are equilateral triangles.",
        "A regular tetrahedron has only **2 nets**: a big triangle made of 4 small ones, and a straight strip of 4 triangles.",
      ] },
      { t: "dia", id: "gt_tetra_shapes" },
      ex(9, "Which of the four shapes are nets of a regular tetrahedron?", [
        "Shape (1), a big triangle of 4: a net",
        "Shape (2), 4 triangles round one corner: only 3 faces can meet at a corner, so two faces overlap. Not a net",
        "Shape (3), a straight strip of 4: a net",
        "Shape (4) has 5 triangles, one more than the 4 faces: not a net",
      ], "Shapes (1) and (3)"),
      { t: "dia", id: "gt_other_nets" },
      more("How many faces of each kind are in the net of (i) a square pyramid (ii) a triangular prism?", ["(i) 1 square and 4 triangles: 5 faces", "(ii) 3 rectangles and 2 triangles: 5 faces"], "Square pyramid: 1 square, 4 triangles. Triangular prism: 3 rectangles, 2 triangles"),
    ],
  },
  {
    id: "g13", category: "Nets", title: "Cylinder and Cone", heading: "Slit and Unroll",
    sub: "A rectangle for the cylinder, a sector for the cone.",
    blocks: [
      { t: "h", s: "Cylinder" },
      { t: "dia", id: "gt_cylinder_net" },
      { t: "ul", items: [
        "The net of a cylinder is a **rectangle with two circles**.",
        "The rectangle's length = circumference of the base = **2πr**.",
        "The rectangle's width = **height** of the cylinder.",
      ] },
      { t: "h", s: "Cone" },
      { t: "dia", id: "gt_cone_net" },
      { t: "ul", items: [
        "Slit the cone along a slant line l and unroll it.",
        "Every point on the rim of the base is at the **same distance** from the tip O.",
        "So the unrolled curved surface is a **sector** (a part of a circle) with centre O.",
        "If O is not the centre of the curved boundary, the rolled surface has a tilted, uneven rim. It is not a proper cone with a flat circular base.",
      ] },
      more("A cylinder has base radius 7 cm and height 10 cm. Find the sides of the rectangle in its net. (π = [22|7])", ["Length = 2πr = 2 × [22|7] × 7 = 44 cm", "Width = height = 10 cm"], "44 cm by 10 cm"),
    ],
  },
  {
    id: "g14", category: "Nets", title: "Octahedron and Dodecahedron", heading: "More Solids, More Nets",
    sub: "And one solid with no net at all.",
    blocks: [
      { t: "dia", id: "gt_octa" },
      { t: "ul", items: [
        "**Octahedron:** two square pyramids joined at their square bases.",
        "It has **8** equilateral triangle faces, **12** edges, **6** vertices and **11** different nets.",
        "**Dodecahedron:** a solid with **12** pentagon faces. It has **43,380** different nets.",
        "A **sphere** has no net: no flat paper can wrap a ball without wrinkles, gaps or overlaps.",
      ] },
      more("Check the numbers of a dodecahedron: 12 pentagon faces give how many edges?", ["12 pentagons have 12 × 5 = 60 sides", "Every edge is shared by 2 faces", "Edges = 60 ÷ 2 = 30"], "30 edges"),
    ],
  },
];
