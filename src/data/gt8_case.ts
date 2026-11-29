import type { CompetencyQuestion } from "../types-custom";
import { u } from "./gt8Util";

// Class VIII Maths, Exploring Some Geometric Themes: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three
// questions of 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question: u(question), marks, answer: u(answer), explanation: explanation ? u(explanation) : undefined });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle: u(caseTitle), caseDescription: u(caseDescription), subQuestions, diagram,
});

export const GT8_COMPETENCY: CompetencyQuestion[] = [
  C("The fern in the garden", "While watering plants, Meera notices that each leaf of a fern looks like a tiny copy of the whole frond, and the tiny leaves have even smaller copies.",
    [q("What kind of shape does the fern resemble?", "A fractal.", 1), q("Name the property that Meera noticed.", "Self-similarity.", 1), q("Give two more things in nature that show a similar idea.", "A tree with its branches, and clouds or coastlines.", 2)], "gt_fern"),
  C("The rangoli carpet", "Kabir draws a square rangoli of side 81 cm. He divides it into 9 equal squares and leaves the central one white. Then he does the same in each of the other 8 squares.",
    [q("What is the side of the central white square at step 1?", "27 cm", 1), q("How many white squares are there after step 2?", "1 + 8 = 9", 1), q("Find the coloured area after step 2.", "6561 × 8/9 × 8/9 = 5184 cm^2.", 2)], "gt_carpet"),
  C("The triangle window", "A craft teacher cuts an equilateral triangle of area 160 cm^2 into 4 equal triangles by joining midpoints and removes the middle one. This is repeated once more on the remaining triangles.",
    [q("How many triangles remain after the first step?", "3", 1), q("What area is left after the first step?", "120 cm^2", 1), q("Find the area left after the second step and the number of holes.", "120 × 3/4 = 90 cm^2; holes = 1 + 3 = 4.", 2)], "gt_gasket"),
  C("The snowflake badge", "A school badge is made from the Koch pattern, starting with an equilateral triangle of side 9 cm.",
    [q("What is the starting perimeter?", "27 cm", 1), q("How many sides does the badge have after step 1?", "12", 1), q("Find the perimeter after step 2.", "27 × 4/3 × 4/3 = 48 cm.", 2)], "gt_koch"),
  C("The packaging box", "A sweet shop folds cube boxes of side 10 cm from card. Each box is cut as one net and the faces are joined with tape.",
    [q("How many squares are in the net?", "6", 1), q("Find the area of card in one box, without flaps.", "6 × 100 = 600 cm^2", 1), q("How many pairs of edges must be taped, and what total length of tape is needed if each pair needs one strip of 10 cm?", "7 pairs; 7 × 10 = 70 cm.", 2)], "gt_cube_fold"),
  C("The tin of juice", "A cylindrical tin of radius 7 cm and height 12 cm has a paper label covering its curved surface exactly. (π = 22/7)",
    [q("What shape is the label when removed and flattened?", "A rectangle.", 1), q("What is its length?", "44 cm", 1), q("Find the area of the label and the number of circular lids needed to close both ends.", "44 × 12 = 528 cm^2; 2 lids.", 2)], "gt_cylinder_net"),
  C("The birthday caps", "Riya makes cone shaped caps by rolling paper cut as a sector of radius 20 cm.",
    [q("What part of a circle is the net of the curved surface?", "A sector.", 1), q("What is the slant height of the cap?", "20 cm", 1), q("Why must the point O be the centre of the curved edge?", "Every point of the rim must be at the same distance from the tip; otherwise the rim is uneven and the cap does not sit flat.", 2)], "gt_cone_net"),
  C("The tent", "A camping tent has the shape of a triangular prism. Its maker cuts it from one sheet of cloth as a net, including the floor.",
    [q("How many rectangles are in the net?", "3", 1), q("How many triangles are in the net?", "2", 1), q("Write the number of edges and vertices of the tent.", "9 edges and 6 vertices.", 2)], "gt_other_nets"),
  C("The museum solids", "A museum shows glass models of a hexagonal prism and a hexagonal pyramid.",
    [q("How many faces does the prism have?", "8", 1), q("How many vertices does the pyramid have?", "7", 1), q("Check Euler's formula for the pyramid.", "7 + 7 − 12 = 2.", 2)], "gt_pyramids"),
  C("The hungry ant", "An ant sits at one corner of a cube shaped sugar box of side 5 cm and wants to reach the opposite corner by walking on the surface.",
    [q("How many faces must be unfolded to see the shortest path?", "2", 1), q("What are the sides of the rectangle so formed?", "10 cm and 5 cm", 1), q("Find the length of the shortest path.", "√(100 + 25) = √125 ≈ 11.18 cm.", 2)], "gt_corner_path"),
  C("The spider in the hall", "A hall is 8 m long, 6 m wide and 5 m high. A spider at a corner of the floor wants to reach the opposite corner of the ceiling along the surfaces.",
    [q("Which two sides are added for the shortest unfolding?", "The two smaller ones, 6 m and 5 m.", 1), q("Write the expression for the shortest path.", "√((6 + 5)^2 + 8^2)", 1), q("Find the value.", "√(121 + 64) = √185 ≈ 13.6 m.", 2)]),
  C("The street light", "A rod 25 cm long is held in sunlight that falls straight on the floor. One end of the rod is 15 cm higher above the floor than the other.",
    [q("What is the shadow of a rod held parallel to the floor?", "A segment 25 cm long.", 1), q("In this tilted position is the shadow longer or shorter than 25 cm?", "Shorter.", 1), q("Find the length of the shadow.", "√(625 − 225) = 20 cm.", 2)], "gt_proj_proof"),
  C("The engineer's drawing", "An engineer draws the front, top and side views of a water tank which is an upright cylinder.",
    [q("On which plane is the top view drawn?", "On the horizontal plane.", 1), q("What is the shape of the top view?", "A circle.", 1), q("What are the shapes of the other two views, and what do their widths show?", "Both are rectangles; their widths equal the diameter of the tank.", 2)], "gt_three_planes"),
  C("The shadow show", "In a shadow show, Aman holds a square card between a torch and a screen.",
    [q("What shape does the shadow have when the card faces the torch squarely?", "A square.", 1), q("What happens when the card is moved towards the torch?", "The shadow grows bigger.", 1), q("What shape can the shadow have when the card is turned edge-on, and why?", "A line segment, because the card then has no width towards the light.", 2)], "gt_shadow"),
  C("The block builder", "Ishaan makes the letter C with 8 identical cubes, one cube thick, and looks at it from different directions.",
    [q("What does the front view look like?", "The letter C.", 1), q("How many squares are in the side view?", "4", 1), q("What is the top view, and how many cube faces of the C can be seen from the front?", "A row of 3 squares; 8 faces.", 2)], "gt_letter_c"),
  C("The mango crates", "Identical cube crates are piled in a corner as a triangular stack with 1, 3, 6 and 10 crates from the top layer downwards.",
    [q("How many crates are in the bottom layer?", "10", 1), q("How many crates are there in all?", "20", 1), q("A fifth layer of 15 crates is added below. If each crate holds 40 mangoes, how many mangoes does the whole stack hold?", "35 crates; 35 × 40 = 1400 mangoes.", 2)], "gt_stack"),
  C("The game pieces", "A game company makes all possible pieces by gluing 4 wooden cubes face to face.",
    [q("How many pieces can lie flat?", "5", 1), q("How many pieces are there in all, counting mirror images?", "8", 1), q("If each cube costs ₹6, find the cost of the cubes for one full set.", "8 × 4 = 32 cubes; 32 × 6 = ₹192.", 2)], "gt_tetracubes"),
  C("The painted block", "A wooden cube of side 4 cm is painted red and cut into cubes of side 1 cm.",
    [q("How many small cubes are made?", "64", 1), q("How many have three red faces?", "8", 1), q("How many have exactly two red faces, and how many have none?", "12 × 2 = 24 and 2 × 2 × 2 = 8.", 2)], "gt_painted"),
  C("The dice factory", "A factory prints dice from cube nets. On every die the numbers on opposite faces must add up to 7.",
    [q("Which number is opposite 3?", "4", 1), q("Can 1 and 6 share an edge of the finished die?", "No, because they are opposite.", 1), q("A die shows 2 on top and 1 in front. Find the numbers at the bottom and at the back.", "Bottom 7 − 2 = 5; back 7 − 1 = 6.", 2)], "gt_die"),
  C("The poster artist", "An artist draws a triangle made of cubes that looks solid but cannot exist, using an isometric grid.",
    [q("What is such a drawing called?", "An impossible figure.", 1), q("Which information does an isometric drawing lose?", "Depth.", 1), q("Three bars of 6 cubes are joined at right angles to make a real model of it. How many cubes are needed?", "18 − 2 = 16 cubes, as the two corner cubes are shared.", 2)], "gt_impossible"),
];
