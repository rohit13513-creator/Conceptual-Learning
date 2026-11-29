import type { AssertionReasonQuestion } from "../types-custom";
import { u } from "./gt8Util";

// Class VIII Maths, Exploring Some Geometric Themes: 20 assertion-reason questions for the separate Assertion section (different from the 25
// inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A,
// C = A true and R false, D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion: u(assertion), reason: u(reason), correctOption, explanation: u(explanation) };
};

export const GT8_ASSERTIONS: AssertionReasonQuestion[] = [
  q("A fern is an example of a fractal-like shape in nature.", "Its small leaflets look like copies of the whole leaf.", "A", "This is self-similarity, which makes it fractal-like."),
  q("In the Sierpinski Carpet the central square of each remaining square is removed at every step.", "A square is divided into 9 equal squares in each step.", "B", "Both are true, but dividing into 9 parts does not say which part is removed."),
  q("The number of triangles in the Sierpinski Gasket at step 3 is 27.", "Each remaining triangle gives 3 triangles at the next step.", "A", "3 × 3 × 3 = 27"),
  q("The number of sides of the Koch Snowflake at step 1 is 9.", "Each side is replaced by 4 smaller sides.", "D", "A is false: 3 × 4 = 12 sides. R is true."),
  q("A cylinder can have a rectangular profile.", "Seen from the side, the outline of an upright cylinder is a rectangle.", "A", "The reason is exactly the viewpoint that gives the rectangle."),
  q("A triangular prism has 6 vertices.", "A prism with an n-sided base has 2n vertices.", "A", "2 × 3 = 6"),
  q("A square pyramid has 6 faces.", "A pyramid with an n-sided base has n + 1 faces.", "D", "A is false: 4 + 1 = 5 faces. R is true."),
  q("A cube has 11 different nets.", "Two nets are counted as the same if one can be turned or flipped to get the other.", "B", "Both are true; the reason says how nets are counted but does not give the number."),
  q("A row of 5 squares with one more square below cannot be a net of a cube.", "Only 4 squares can go round a cube before they start to overlap.", "A", "The fifth square in a straight row folds onto the first."),
  q("The net of a cone includes a sector of a circle.", "All points on the rim of the base are at the same distance from the tip.", "A", "That equal distance becomes the radius of the sector."),
  q("The dodecahedron has pentagon faces.", "The dodecahedron has 43,380 different nets.", "B", "Both are true, but the number of nets does not explain the shape of the faces."),
  q("A straight line drawn on any net of a cuboid is always a path on the cuboid.", "A path on the net has the same length as the path on the cuboid.", "D", "A is false: the line may leave the net. R is true for lines that stay inside it."),
  q("The projection of a line can be shorter than the line.", "In the right triangle formed, the line is the hypotenuse and the projection equals a leg.", "A", "A leg is never longer than the hypotenuse."),
  q("The projection of a circle held parallel to a wall is an equal circle.", "A figure parallel to the plane projects without any change of size.", "A", "Every length parallel to the plane is kept."),
  q("A square can project as a line segment.", "When the square is held edge-on to the plane, its projection has no width.", "A", "That position gives only a segment."),
  q("The front view of a cone standing on its base is a circle.", "The base of a cone is circular.", "D", "A is false: the front view is a triangle. R is true."),
  q("Two different solids can have the same front view.", "A single view loses the information about depth.", "A", "That is why three views are taken."),
  q("All 12 edges of a cube look equal in its isometric projection.", "In this position every edge makes the same angle with the line of sight.", "A", "Equal edges at equal angles are shortened equally."),
  q("For every solid with flat faces and no holes, F + V − E = 2.", "A cube has 6 faces, 8 vertices and 12 edges.", "B", "Both are true, but one example does not prove the formula."),
  q("In a painted cube cut into unit cubes, there are always exactly 8 cubes with three painted faces (n at least 2).", "A cube has 8 corners.", "A", "Only the corner cubes have three faces on the outside."),
];
