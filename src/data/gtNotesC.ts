import type { CTopic } from "./carbonNotesTypes";
import { ex, more } from "./gtNotesA";

// Topics 15 to 22: shortest paths on a cuboid, projections, the three views, shadows and cube combinations.

export const GT_C: CTopic[] = [
  {
    id: "g15", category: "Shortest path", title: "Shortest Paths on a Cuboid", heading: "Unfold, Then Draw a Straight Line",
    sub: "The ant and the laddu.",
    blocks: [
      { t: "ul", items: [
        "On a flat surface, the shortest path between two points is the **straight line** joining them.",
        "On the surface of a cuboid, the path must **stay on the surface**.",
      ] },
      { t: "key", title: "Simple idea", s: "Unfold the cuboid into a net. A path on the cuboid becomes a path of the **same length** on the net. So the shortest path on the cuboid is a **straight line on a suitable net**." },
      { t: "dia", id: "gt_ant_cases" },
      { t: "dia", id: "gt_ant_nets" },
      { t: "ul", items: [
        "In case (a) the path is a straight line on the net, so it is the shortest.",
        "In case (b) the blue path **bends** on the net, so it is not the shortest. The red path, straight on the net, is shorter.",
      ] },
      more("A box has its top face and side face side by side in a net. On the net, two points are 12 cm apart along the length and 5 cm apart along the width. Find the shortest distance.", ["The shortest path is the straight line on the net", "d^{2} = 12^{2} + 5^{2} = 144 + 25 = 169", "d = 13"], "13 cm"),
    ],
  },
  {
    id: "g16", category: "Shortest path", title: "The Way of Unfolding Matters", heading: "Choose a Net that Holds the Line",
    sub: "A line that leaves the net is not a path.",
    blocks: [
      { t: "dia", id: "gt_ant8" },
      { t: "ul", items: [
        "For some unfoldings, the straight line between the ant and the laddu goes **outside** the net.",
        "Such a line is **not a path** on the cuboid.",
        "Then a **different unfolding** must be used, in which the straight line stays inside the net.",
      ] },
      { t: "dia", id: "gt_ant8_nets" },
      more("In the cuboid above (8 cm × 4 cm × 4 cm), find the length of the shortest path. The laddu is on a bottom edge 2 cm from the corner and the ant is at the centre of the end face.", ["Unfold so that the end face is beside the front face", "Along the length: 2 cm to the corner and 2 cm more to the ant, total 4 cm", "Up: the ant is 2 cm above the laddu", "d^{2} = 4^{2} + 2^{2} = 16 + 4 = 20", "d = √20 = 2√5 ≈ 4.47 cm"], "2√5 cm, about 4.47 cm"),
    ],
  },
  {
    id: "g17", category: "Shortest path", title: "A Tricky Case", heading: "More Faces, Shorter Path",
    sub: "The 30 cm by 12 cm by 12 cm box.",
    blocks: [
      { t: "p", s: "The ant is 1 cm from the top on one 12 cm × 12 cm end, and the laddu is 1 cm from the bottom on the other end, both on the middle line." },
      { t: "dia", id: "gt_ant30" },
      { t: "p", s: "Different unfoldings give **different** straight-line lengths." },
      { t: "dia", id: "gt_ant30_nets" },
      ex(10, "In the second unfolding, the ant and the laddu form a right triangle with legs 24 cm and 32 cm. Find the length of the path.",
        ["By the Baudhāyana-Pythagoras theorem, d^{2} = 24^{2} + 32^{2}", "d^{2} = 576 + 1024 = 1600", "d = 40", "The first unfolding gives 1 + 30 + 11 = 42 cm", "So the path that crosses five faces (40 cm) is shorter than the simple one (42 cm)"], "40 cm"),
      { t: "note", title: "Remember", s: "List **all** the possible unfoldings carefully to find the true shortest path." },
    ],
  },
  {
    id: "g18", category: "Projections", title: "Projection of a Point and a Line", heading: "Drop a Perpendicular",
    sub: "A projection is never longer than the line.",
    blocks: [
      { t: "ul", items: [
        "Drawings are used to record, share and think about objects. Engineering drawings must be detailed enough to build the object from them.",
        "Two main ways of drawing solids on paper are **projections** and **isometric drawings**.",
      ] },
      { t: "dia", id: "gt_proj_point" },
      { t: "ul", items: [
        "**Perpendicular to a plane:** a line OP is perpendicular to plane M if ∠POX = 90° (a right angle) for every line OX in the plane.",
        "**Projection of a point:** the point O where the perpendicular from P meets the plane.",
        "**Projection of an object:** the set of the projections of all its points.",
      ] },
      { t: "dia", id: "gt_proj_line" },
      { t: "h", s: "Proof: a projection is never longer than the line" },
      { t: "dia", id: "gt_proj_proof" },
      { t: "p", s: "**Given:** line AB of length l; its projection on the plane is DC of length p. **To prove:** p ≤ l." },
      { t: "ol", items: [
        "Draw AE ⊥ BC (construction).",
        "AD and BC are both perpendicular to the plane, and AE ∥ DC, so AECD is a rectangle.",
        "AE = DC = p (opposite sides of a rectangle).",
        "∠AEB = 90° (AE ⊥ BC), so ΔAEB is right-angled at E.",
        "AB is the hypotenuse, so AB ≥ AE (the hypotenuse is the longest side).",
      ] },
      { t: "key", title: "Result", s: "**l ≥ p.** The projection has the same length as the line only when the line is **parallel** to the plane." },
      more("A line of length 10 cm has one end 6 cm farther from a plane than the other end. Find the length of its projection on the plane.", ["AB = 10 cm is the hypotenuse and EB = 6 cm", "p^{2} = 10^{2} − 6^{2} = 100 − 36 = 64", "p = 8"], "8 cm"),
    ],
  },
  {
    id: "g19", category: "Projections", title: "Projections of Shapes and Solids", heading: "What Shape Falls on the Plane?",
    sub: "Flat shapes, solids and the same projection.",
    blocks: [
      { t: "p", s: "The projection of a flat shape depends on how it is tilted." },
      { t: "table", head: ["Flat shape", "Possible projections"], rows: [
        ["Square", "A square (parallel to the plane), a rectangle or parallelogram (tilted), or a line segment (edge-on)"],
        ["Parallelogram", "Always a parallelogram or a line segment, never any other quadrilateral"],
        ["Regular n-sided polygon", "An n-sided polygon (usually not regular), or a line segment"],
      ] },
      { t: "key", title: "Key fact", s: "The projection of a pair of **parallel** lines is always a pair of parallel lines (or a single line, or two points)." },
      { t: "dia", id: "gt_proj_solids" },
      { t: "ul", items: [
        "If an object passes straight (perpendicularly) through a wall, the hole has the shape of its **projection**.",
        "A projection does **not** come from only one object: different objects can give the same projection.",
        "For example, a cone and a triangular pyramid with the same height and base width can both give the same triangle.",
      ] },
      { t: "dia", id: "gt_proj_same" },
      more("A square of side 6 cm is held with one side parallel to a wall and is tilted so that the other side looks only 4 cm long. What is the projection and its area?", ["The parallel side keeps its length: 6 cm", "The other direction is seen as 4 cm", "The projection is a rectangle of 6 cm by 4 cm", "Area = 6 × 4 = 24 cm^{2}"], "A rectangle of area 24 cm^{2}"),
    ],
  },
  {
    id: "g20", category: "Views", title: "Front, Top and Side Views", heading: "Three Planes at Right Angles",
    sub: "Describing an object completely.",
    blocks: [
      { t: "p", s: "To describe an object well, three projections are taken on three mutually perpendicular planes." },
      { t: "ol", items: [
        "**Front view:** the projection on the **vertical** plane.",
        "**Top view:** the projection on the **horizontal** plane (seen from above).",
        "**Side view:** the projection on the **side** plane.",
      ] },
      { t: "dia", id: "gt_three_planes" },
      { t: "dia", id: "gt_views_lines" },
      { t: "ul", items: [
        "For a line segment, the three views can have different lengths.",
        "If the segment goes a units along the length, b along the depth and c along the height, the views have lengths √(a^{2} + c^{2}), √(a^{2} + b^{2}) and √(b^{2} + c^{2}).",
        "So **(front)^{2} + (top)^{2} + (side)^{2} = 2 × (actual length)^{2}**.",
      ] },
      { t: "dia", id: "gt_views_solids" },
      { t: "table", head: ["Solid (standing upright)", "Front view", "Top view", "Side view"], rows: [
        ["Cube", "Square", "Square", "Square"], ["Cuboid", "Rectangle", "Rectangle", "Rectangle"], ["Cylinder", "Rectangle", "Circle", "Rectangle"],
        ["Cone", "Triangle", "Circle (with centre point)", "Triangle"], ["Triangular prism (lying)", "Rectangle", "Rectangle with a middle line", "Triangle"], ["Square pyramid", "Triangle", "Square with diagonals", "Triangle"],
      ] },
      more("A segment goes 2 units along the length, 3 along the depth and 6 along the height. Find its length and check the relation between the views.", ["Length^{2} = 4 + 9 + 36 = 49, so length = 7", "front^{2} = 4 + 36 = 40, top^{2} = 4 + 9 = 13, side^{2} = 9 + 36 = 45", "Sum = 40 + 13 + 45 = 98 = 2 × 49"], "Length 7 units; the relation holds"),
    ],
  },
  {
    id: "g21", category: "Views", title: "Matching Views and Shadows", heading: "Torches, Sunlight and Objects",
    sub: "Why a shadow behaves like a projection.",
    blocks: [
      { t: "p", s: "To match an everyday object with its views, look for the view that has the same outline from each direction. For example, a mug seen from the **side** shows its handle, from the **front** its spout, and from the **top** a circle with the handle sticking out." },
      { t: "dia", id: "gt_shadow" },
      { t: "ul", items: [
        "A shadow on a wall, made by a torch shining perpendicular to the wall, looks like the **projection** of the object.",
        "The shadow may be bigger, stretched or slightly distorted.",
        "When the torch moves **closer** to the object, the shadow becomes **bigger**, because the light rays spread out from the torch.",
        "When the torch is very far away, the rays are almost parallel, and the shadow becomes the same as the projection.",
        "The **Sun** is such a very distant torch: sunlight perpendicular to a plane casts shadows that are the same as projections.",
        "So a cardboard parallelogram always casts a **parallelogram** shadow in sunlight.",
      ] },
      more("In sunlight falling straight on the floor, a square card is held flat above the floor. What is its shadow? What happens when it is held upright?", ["Flat card: parallel to the plane, so the shadow is an equal square", "Upright card: edge-on to the rays, so the shadow is a line segment"], "A square of the same size; then a line segment"),
    ],
  },
  {
    id: "g22", category: "Views", title: "Views of Cube Combinations", heading: "Look Straight from Each Direction",
    sub: "The letter C, a stack of cubes and a turning cube.",
    blocks: [
      { t: "key", title: "How to draw a view", s: "Look straight from that direction and draw the squares you see. Ignore how far away each one is, but draw a line where the **depth changes**." },
      { t: "dia", id: "gt_combos" },
      { t: "dia", id: "gt_combo4" },
      ex(11, "Eight identical cubes form the letter C (one cube thick). What does it look like from the side and from the top?",
        ["The C is 4 cubes tall and 3 cubes wide, and only 1 cube deep", "Side view: a single column of 4 squares (like the letter I)", "Top view: a single row of 3 squares", "Adding cubes behind the C can change the top and side views while the front still looks like C"], "Side: a column of 4. Top: a row of 3"),
      { t: "dia", id: "gt_letter_c" },
      { t: "h", s: "Matching views with a solid" },
      { t: "ol", items: ["Compare the **front** view first and remove the options that do not match it.", "Then check the **top** view for the remaining options.", "Finally check the **side** view.", "The option that matches all three views is the answer."] },
      { t: "dia", id: "gt_q3" },
      { t: "h", s: "Counting cubes in a stack" },
      { t: "dia", id: "gt_stack" },
      ex(12, "Find the number of cubes in the stack shown (assume that every cube that is needed to hold the others is there).",
        ["Each layer is a triangle of cubes", "Layers from the top: 1, 3, 6 and 10 cubes", "Total = 1 + 3 + 6 + 10 = 20", "Only 10 of them can be seen from the front; the rest are hidden behind"], "20 cubes"),
      { t: "dia", id: "gt_cube_shadows" },
      ex(13, "What shapes can the projection of a cube make under different orientations?",
        ["A face parallel to the plane: a square", "Tilted about one edge: a rectangle", "Tilted in a general way: a hexagon", "Balanced on a corner: a regular hexagon"], "Square, rectangle, hexagon (regular when balanced on a corner)"),
    ],
  },
];
