import type { ShortQuestion } from "../types-custom";
import { u } from "./gt8Util";

// Class VIII Maths, Exploring Some Geometric Themes: 40 two-mark questions and 20 three-mark questions, in order of difficulty (easiest first).
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });

export const GT8_VERY_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  v("What is a fractal? Give one example from nature.", "A fractal is a shape that shows the same or a similar pattern again and again at smaller and smaller scales. A fern leaf is an example.", ["Meaning of fractal", "One example"]),
  v("What is meant by self-similarity?", "It is the property of a shape whose small parts look like copies of the whole shape.", ["Small parts", "Look like the whole"]),
  v("Write the steps used to make the Sierpinski Carpet.", "Take a square, break it into 9 equal squares and remove the central square. Repeat the same steps on each of the 8 remaining squares.", ["Divide and remove", "Repeat on the 8 squares"]),
  v("How many squares remain and how many holes are there at step 2 of the Sierpinski Carpet?", "Squares = 8 × 8 = 64. Holes = 1 + 8 = 9.", ["64 squares", "9 holes"]),
  v("Write the number of triangles remaining and the number of holes at step 3 of the Sierpinski Gasket.", "Triangles = 3 × 3 × 3 = 27. Holes = 1 + 3 + 9 = 13.", ["27 triangles", "13 holes"]),
  v("Describe how one side changes in one step of the Koch Snowflake.", "The side is divided into 3 equal parts. An equilateral triangle is raised on the middle part and the middle part is removed, giving 4 smaller sides.", ["Three equal parts", "Bump of 4 sides"], "gt_koch_bump"),
  v("Name two places or objects of art where fractal-like patterns are seen.", "The Kandariya Mahadev Temple at Khajuraho and Nigerian Fulani wedding blankets. The prints of M.C. Escher also use the idea.", ["First example", "Second example"]),
  v("What is the profile of a solid? Can one solid have two different profiles?", "A profile is the outline of a solid seen from a particular viewpoint. Yes: a cylinder looks like a rectangle from the side and a circle from the top.", ["Meaning", "Yes, with an example"]),
  v("Define faces and vertices of a solid.", "Faces are the flat surfaces that form the boundary. Vertices are the points where the edges meet.", ["Faces", "Vertices"]),
  v("How many faces, edges and vertices does a triangular pyramid have?", "It has 4 faces, 6 edges and 4 vertices.", ["4 faces and 4 vertices", "6 edges"]),
  v("State the difference between a prism and a pyramid.", "A prism has two congruent polygons as opposite faces joined by parallelograms. A pyramid has one polygon as base, and all its vertices are joined to one point outside it.", ["Prism", "Pyramid"]),
  v("What is a net of a solid? Are gluing flaps part of it?", "A net is a flat shape that can be folded to make the solid. Flaps used for gluing are not part of the net.", ["Meaning of net", "Flaps not counted"]),
  v("Describe the net of a cylinder and give the length of its rectangle.", "It is a rectangle with two circles. The length of the rectangle is the circumference of the base, 2πr.", ["Rectangle and two circles", "Length 2πr"], "gt_cylinder_net"),
  v("What shape do you get when the curved surface of a cone is unrolled? Why?", "A sector of a circle, because every point on the rim of the base is at the same distance from the tip.", ["Sector", "Equal distances from the tip"]),
  // ── level 2 ──
  v("Find the number of faces, edges and vertices of a prism with a 12-sided base.", "Faces = 12 + 2 = 14, edges = 3 × 12 = 36, vertices = 2 × 12 = 24.", ["Faces 14", "Edges 36 and vertices 24"]),
  v("A pyramid has 18 edges. Find the number of sides of its base and the number of its faces.", "2n = 18, so n = 9. Faces = 9 + 1 = 10.", ["Base has 9 sides", "10 faces"]),
  v("The starting square of a Sierpinski Carpet has area 81 cm^2. Find the area left after step 2.", "Area left = 81 × 8/9 × 8/9 = 64 cm^2.", ["Factor 8/9 twice", "64 cm^2"]),
  v("A Sierpinski Gasket starts with a triangle of area 64 cm^2. Find the area left after step 3.", "Area left = 64 × 3/4 × 3/4 × 3/4 = 27 cm^2.", ["Factor 3/4 three times", "27 cm^2"]),
  v("The Koch Snowflake starts with side 3 cm. Find its number of sides and perimeter at step 1.", "Sides = 12, each 1 cm long. Perimeter = 12 × 1 = 12 cm.", ["12 sides of 1 cm", "Perimeter 12 cm"]),
  v("Why can shape (v), a row of 4 squares with 2 squares below the same square, not be folded into a cube?", "The lower of the two squares folds onto a side face that is already covered, and the top face is left open.", ["Two squares overlap", "A face is missing"], "gt_six_shapes"),
  v("How many nets does a regular tetrahedron have? Describe them.", "Two: a big equilateral triangle made of 4 small ones, and a straight strip of 4 triangles.", ["Number 2", "Both shapes"]),
  v("A cube has side 4 cm. Find the area and the perimeter of any one of its nets.", "Area = 6 × 16 = 96 cm^2. Perimeter = 14 × 4 = 56 cm.", ["Area 96 cm^2", "Perimeter 56 cm"]),
  v("Give a solid whose two profiles are a triangle and a circle, and one whose profiles are a rectangle and a triangle.", "A cone gives a triangle and a circle. A triangular prism gives a rectangle and a triangle.", ["Cone", "Triangular prism"]),
  v("Define the projection of a point on a plane.", "It is the point where the perpendicular drawn from the point meets the plane.", ["Perpendicular from the point", "Foot on the plane"], "gt_proj_point"),
  v("What are the possible projections of a square on a plane?", "A square when parallel to the plane, a rectangle or parallelogram when tilted, and a line segment when held edge-on.", ["Square and parallelogram", "Line segment"]),
  v("Name the three views used to describe an object and the planes on which they are taken.", "Front view on the vertical plane, top view on the horizontal plane and side view on the side plane.", ["Three views", "Three planes"]),
  v("What happens to the size of a shadow when the torch is brought nearer to the object? Why?", "The shadow becomes bigger, because the light rays spread out from the torch.", ["Bigger", "Rays spread out"], "gt_shadow"),
  v("What is the isometric projection of a cube? What is its outline?", "It is the projection in which all the edges of the cube appear equal in length. Its outline is a regular hexagon.", ["Equal edges", "Regular hexagon"]),
  // ── level 3 ──
  v("A segment 17 cm long has one end 8 cm farther from a plane than the other end. Find the length of its projection.", "p^2 = 17^2 − 8^2 = 225, so p = 15 cm.", ["Right triangle used", "15 cm"]),
  v("A polyhedron has 14 faces and 24 vertices. Find the number of its edges.", "F + V − E = 2, so E = 14 + 24 − 2 = 36.", ["Euler's formula", "36 edges"]),
  v("Can a solid with flat faces and no holes have 8 faces, 10 vertices and 15 edges?", "F + V − E = 8 + 10 − 15 = 3, but it must be 2. So it is not possible.", ["Value 3", "Not possible"]),
  v("A painted cube of side 5 cm is cut into 1 cm cubes. How many have exactly two painted faces and how many none?", "Two faces: 12 × (5 − 2) = 36. None: (5 − 2)^3 = 27.", ["36", "27"]),
  v("Find the number of holes at step 4 of the Sierpinski Gasket.", "Holes = 1 + 3 + 9 + 27 = 40.", ["Sum of powers of 3", "40"]),
  v("Find the shortest surface distance between opposite corners of a cube of side 4 cm.", "Unfold two faces into an 8 cm by 4 cm rectangle: d = √(8^2 + 4^2) = √80 ≈ 8.94 cm.", ["Net 8 by 4", "√80 cm"]),
  v("A segment goes 2 units along the length, 1 along the depth and 2 along the height. Find the lengths of its front and top views.", "Front = √(2^2 + 2^2) = √8. Top = √(2^2 + 1^2) = √5.", ["Front √8", "Top √5"]),
  v("In the textbook stack, how would the total change if a fifth layer of 15 cubes were added at the bottom?", "The old total is 20. New total = 20 + 15 = 35 cubes.", ["Old total 20", "New total 35"], "gt_stack"),
  v("Which two of the eight four-cube shapes are mirror images that cannot lie flat, and what is the third such shape called?", "The two twisted screw shapes are mirror images. The third shape that cannot lie flat is the tripod.", ["Two screw shapes", "Tripod"], "gt_tetracubes"),
  v("A cylinder has radius 3.5 cm and height 8 cm. Find the area of the rectangle in its net. (π = 22/7)", "Length = 2 × 22/7 × 3.5 = 22 cm. Area = 22 × 8 = 176 cm^2.", ["Length 22 cm", "176 cm^2"]),
  v("Why can the impossible triangle be drawn but not built?", "A drawing loses information about depth, so parts at different depths look joined. In real space the two ends do not meet.", ["Depth is lost", "Ends do not meet"], "gt_impossible"),
  v("The perimeter of a Koch shape at step 2 is 64 cm. Find the side of the starting triangle.", "Perimeter = 3s × 4/3 × 4/3 = 16s/3. So 16s/3 = 64 and s = 12 cm.", ["Expression 16s/3", "12 cm"]),
];

export const GT8_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  s("Write the number of squares remaining and holes at steps 1, 2 and 3 of the Sierpinski Carpet.", "Step 1: 8 squares, 1 hole. Step 2: 64 squares, 9 holes. Step 3: 512 squares, 73 holes.", ["Step 1: 1 mark", "Step 2: 1 mark", "Step 3: 1 mark"], "gt_carpet"),
  s("A Koch Snowflake starts with side 1 unit. Find the number of sides, length of each side and perimeter at step 2.", "Sides = 3 × 4^2 = 48. Length = 1/9 unit. Perimeter = 48 × 1/9 = 16/3 units.", ["48 sides: 1 mark", "Length 1/9: 1 mark", "Perimeter 16/3: 1 mark"], "gt_koch"),
  s("Show that joining the midpoints of an equilateral triangle of side a gives 4 equilateral triangles.", "Each corner triangle has two sides a/2 with 60° between them, so its other angles are 60° each and its third side is a/2. The middle triangle then has all sides a/2.", ["Corner triangle sides a/2: 1 mark", "Angles 60°: 1 mark", "Middle triangle: 1 mark"], "gt_midpoints"),
  s("Describe a solid that shows (i) a square profile (ii) a circular profile (iii) a triangular profile.", "(i) A cube seen straight at a face. (ii) A sphere, or a cylinder from the top. (iii) A cone seen from the side.", ["Square: 1 mark", "Circle: 1 mark", "Triangle: 1 mark"]),
  s("Find the faces, edges and vertices of a hexagonal pyramid and check Euler's formula.", "Faces = 7, edges = 12, vertices = 7. F + V − E = 7 + 7 − 12 = 2.", ["Faces and vertices 7: 1 mark", "Edges 12: 1 mark", "Check: 1 mark"]),
  s("A cuboid is 6 cm by 3 cm by 2 cm. List the faces of its net with their sizes and find the total area.", "Two faces 6 × 3, two faces 6 × 2 and two faces 3 × 2. Total = 2 × (18 + 12 + 6) = 72 cm^2.", ["Three pairs of faces: 1 mark", "Single areas: 1 mark", "72 cm^2: 1 mark"], "gt_cuboid_nets"),
  // ── level 2 ──
  s("Which of the shapes (ii), (iv) and (v) in the figure are nets of a cube? Give a reason for any that is not.", "(ii) and (iv) are nets. (v) is not: two of its squares fold onto the same face, leaving one face open.", ["(ii) net: 1 mark", "(iv) net: 1 mark", "(v) with reason: 1 mark"], "gt_six_shapes"),
  s("A Sierpinski Carpet starts with a square of side 27 cm. Find the area of the square removed at step 1, the total area removed at step 2 and the area left.", "Step 1 removes 9 × 9 = 81 cm^2. Step 2 removes 8 squares of side 3 cm, that is 8 × 9 = 72 cm^2 more, total 153 cm^2. Area left = 729 − 153 = 576 cm^2.", ["81 cm^2: 1 mark", "153 cm^2: 1 mark", "576 cm^2: 1 mark"]),
  s("Prove that the projection of a line segment on a plane is not longer than the segment.", "Let AB project to DC. Draw AE ⊥ BC. AECD is a rectangle, so AE = DC. In triangle AEB the angle at E is 90°, so AB is the hypotenuse and AB ≥ AE = DC.", ["Construction: 1 mark", "Rectangle: 1 mark", "Hypotenuse argument: 1 mark"], "gt_proj_proof"),
  s("Draw or describe the front, top and side views of a cylinder, a cone and a square pyramid standing upright.", "Cylinder: rectangle, circle, rectangle. Cone: triangle, circle with centre point, triangle. Square pyramid: triangle, square with diagonals, triangle.", ["Cylinder: 1 mark", "Cone: 1 mark", "Pyramid: 1 mark"], "gt_views_solids"),
  s("Write three things that happen to the shadow of an object when the torch is moved, and say when the shadow equals the projection.", "A nearer torch gives a bigger shadow; a farther torch gives a smaller one; the shadow may be stretched when the object is tilted. With parallel rays falling straight on the wall it equals the projection.", ["Nearer and farther: 1 mark", "Tilt: 1 mark", "Parallel perpendicular rays: 1 mark"]),
  s("A cube of side 2 m has an ant at one corner. Find the shortest surface path to the opposite corner and compare it with walking along three edges.", "Unfold two faces: 4 m by 2 m, path = √20 ≈ 4.47 m. Along the edges it is 6 m, so the surface path saves about 1.53 m.", ["Net 4 by 2: 1 mark", "√20 m: 1 mark", "Comparison with 6 m: 1 mark"], "gt_corner_path"),
  s("Eight identical cubes form the letter C, one cube thick. Describe its front, side and top views.", "Front: the letter C, 3 wide and 4 tall. Side: a column of 4 squares. Top: a row of 3 squares.", ["Front: 1 mark", "Side: 1 mark", "Top: 1 mark"], "gt_letter_c"),
  // ── level 3 ──
  s("In an 8 cm × 4 cm × 4 cm box a laddu is on a bottom edge 2 cm from a corner and an ant is at the centre of the near end face. Find the shortest path.", "Unfold the end face beside the front face. Along the length the distance is 2 + 2 = 4 cm and upwards 2 cm. Path = √(4^2 + 2^2) = √20 ≈ 4.47 cm.", ["Suitable net: 1 mark", "Legs 4 cm and 2 cm: 1 mark", "√20 cm: 1 mark"], "gt_ant8"),
  s("A room is 6 m × 4 m × 3 m. Find the shortest path for a spider along the surfaces between two opposite corners.", "The three unfoldings give √(10^2 + 3^2), √(9^2 + 4^2) and √(7^2 + 6^2). The least is √85 ≈ 9.22 m.", ["Three unfoldings: 1 mark", "Three values: 1 mark", "√85 m: 1 mark"]),
  s("A painted cube is cut into n × n × n unit cubes and 54 of them have exactly one painted face. Find n, the number with two painted faces and the number with none.", "6(n − 2)^2 = 54, so (n − 2)^2 = 9 and n = 5. Two faces: 12 × 3 = 36. None: 3^3 = 27.", ["n = 5: 1 mark", "36: 1 mark", "27: 1 mark"]),
  s("A segment goes 3 units along the length, 4 along the depth and 12 along the height. Find its length and the sum of the squares of its three views.", "Length = √(9 + 16 + 144) = √169 = 13. Views squared: 153, 25 and 160. Sum = 338 = 2 × 169.", ["Length 13: 1 mark", "Three squares: 1 mark", "Sum 338: 1 mark"]),
  s("Find how many cubes make solid 4 in the figure, counting layer by layer.", "Bottom layer: 3 × 3 = 9 cubes. Second layer: 3 cubes at the back. Third layer: 2 cubes. Total = 9 + 3 + 2 = 14.", ["Bottom 9: 1 mark", "Upper layers 3 and 2: 1 mark", "14 cubes: 1 mark"], "gt_combos"),
  s("A solid has only triangle faces, 20 of them, with 5 faces meeting at each vertex. Find its vertices and edges and check Euler's formula.", "Vertices = 20 × 3 ÷ 5 = 12. Edges = 20 × 3 ÷ 2 = 30. Check: 20 + 12 − 30 = 2.", ["12 vertices: 1 mark", "30 edges: 1 mark", "Check: 1 mark"]),
  s("At which step does the area left in the Sierpinski Carpet of area 729 cm^2 first become less than 500 cm^2?", "Step 1: 729 × 8/9 = 648. Step 2: 648 × 8/9 = 576. Step 3: 576 × 8/9 = 512. Step 4: 512 × 8/9 ≈ 455.11. So it is step 4.", ["Steps 1 and 2: 1 mark", "Step 3 gives 512: 1 mark", "Step 4: 1 mark"]),
];
