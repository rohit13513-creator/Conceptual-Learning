import type { AssertionReasonQuestion } from "../types-custom";

// Class IX Maths, Orienting Yourself: The Use of Coordinates: 20 assertion-reason questions for the separate Assertion section
// (different from the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not
// explain A, C = A true and R false, D = A false and R true. A fraction is written ⟦top¦bottom⟧.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const OR9_ASSERTIONS: AssertionReasonQuestion[] = [
  q("The point (−2, −7) lies in Quadrant II.", "In Quadrant III both coordinates are negative.", "D", "A is false: (−2, −7) is in Quadrant III. R is true."),
  q("The point (0, 6) lies on the x-axis.", "A point on the y-axis has x-coordinate 0.", "D", "A is false: (0, 6) lies on the y-axis. R is true."),
  q("A point on the x-axis has the form (x, 0).", "The y-coordinate is the distance from the x-axis, which is zero on the axis.", "A", "Hence y = 0."),
  q("The x-coordinate of a point is called its ordinate.", "The x-coordinate is the distance from the y-axis.", "D", "A is false: the x-coordinate is the abscissa; the ordinate is the y-coordinate. R is true."),
  q("The point (4, −3) lies in Quadrant II.", "In Quadrant II the x-coordinate is negative.", "D", "A is false: (4, −3) is in Quadrant IV. R is true."),
  q("The points (3, 7) and (7, 3) are different points.", "(x, y) = (y, x) only when x = y.", "A", "3 is not equal to 7."),
  q("The distance between (0, 0) and (3, 4) is 5.", "The distance formula comes from the Baudhāyana-Pythagoras theorem.", "A", "√(9 + 16) = 5."),
  q("The distance between (2, 5) and (9, 5) is 7.", "The two points have the same x-coordinate.", "C", "A is true. R is false: they have the same y-coordinate."),
  q("The midpoint of (−4, 6) and (8, −2) is (2, 2).", "The midpoint has coordinates that are averages of the coordinates of the ends.", "A", "(⟦−4 + 8¦2⟧, ⟦6 − 2¦2⟧) = (2, 2)."),
  q("The midpoint of (0, 0) and (6, 0) is (3, 0).", "The coordinates of the midpoint are the products of the coordinates of the ends.", "C", "A is true. R is false: they are the averages."),
  q("The reflection of (5, 2) in the y-axis is (−5, 2).", "Reflection in the y-axis changes the sign of the y-coordinate.", "C", "A is true. R is false: it changes the sign of the x-coordinate."),
  q("The reflection of (3, 4) in the x-axis is (3, −4).", "Reflection in the x-axis changes the sign of the y-coordinate.", "A", "The image of (x, y) is (x, −y)."),
  q("The distance between A and D is 5 for A (3, 4) and D (7, 1).", "The shifts along the axes are 4 and 3.", "B", "Both are true; the shifts give the distance through the formula 4² + 3² = 5², which R alone does not state."),
  q("Three points lying on a line through the origin are collinear.", "The sum of the two shorter distances equals the longest distance for collinear points.", "B", "Both are true; the second is a test and not the reason."),
  q("A quadrilateral with all sides equal is a square.", "A square has all sides equal.", "D", "A is false: a rhombus also has equal sides. R is true."),
  q("The distance from (−5, 12) to the origin is 13.", "The origin is the point (0, 0).", "B", "Both are true; R only says what the origin is."),
  q("If M is the midpoint of ST, then the distance MS equals the distance MT.", "M divides ST into two equal parts.", "A", "That is what midpoint means."),
  q("The point of intersection of the two axes has coordinates (1, 1).", "The axes meet at the origin.", "D", "A is false: the origin is (0, 0). R is true."),
  q("A point P (x, 0) equidistant from A and B is found from PA² = PB².", "Equal distances have equal squares.", "A", "It removes the square roots."),
  q("The line through W (−5, 0) parallel to the y-axis has every point in Quadrant II.", "Every point on that line has x-coordinate −5.", "D", "A is false: points with negative y lie in Quadrant III and the point W is on the x-axis. R is true."),
];
