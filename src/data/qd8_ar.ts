import type { AssertionReasonQuestion } from "../types-custom";

// Class VIII Maths, Quadrilaterals: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside the
// multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A,
// C = A true and R false, D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
const mk = (assertion: string, reason: string, correctOption: Opt, explanation: string) => ({ assertion, reason, correctOption, explanation });
const rows = [
  mk("A quadrilateral has exactly two diagonals.", "A diagonal joins two opposite vertices of a quadrilateral.", "A", "In ABCD the opposite vertices are A, C and B, D, so there are two diagonals, AC and BD."),
  mk("In a square, the diagonals meet at 90°.", "In a square, all the angles are 90°.", "B", "Both are true. The diagonals meet at 90° because the sides are all equal, so the right angles of the corners do not explain it."),
  mk("The opposite angles of a parallelogram are equal.", "Adjacent angles of a parallelogram add up to 180°.", "A", "If ∠P = x then ∠R = 180° − x and ∠A = 180° − (180° − x) = x, so R is the step that gives A."),
  mk("The opposite sides of a rectangle are parallel.", "The diagonals of a rectangle are perpendicular.", "C", "A is true, since the co-interior angles are 90° + 90° = 180°. R is false: the diagonals are perpendicular only in a square."),
  mk("A rectangle is also a rhombus.", "A rectangle has all its angles equal to 90°.", "D", "A is false, since the sides of a rectangle need not be equal. R is true."),
  mk("A rhombus with diagonals 8 cm and 6 cm has side 5 cm.", "The diagonals of a rhombus bisect each other at 90°.", "A", "The half-diagonals 4 and 3 meet at 90°, so the side is the square root of (16 + 9) = 5 cm."),
  mk("A parallelogram with one angle 65° has angles 65°, 115°, 65° and 115°.", "A parallelogram has its opposite sides equal.", "B", "Both are true, but the angles follow from adjacent angles adding to 180° and opposite angles being equal, not from equal sides."),
  mk("In a kite, the angles between the unequal sides are equal.", "In kite ABCD with AB = BC and CD = DA, △ABD ≅ △CBD.", "A", "The congruence gives ∠A = ∠C, which are the angles between the unequal sides, so R explains A."),
  mk("A kite is always a parallelogram.", "A kite has two pairs of equal adjacent sides.", "D", "A is false, as a kite with sides 3, 3, 5, 5 cm has no parallel sides. R is true."),
  mk("The base angles of an isosceles trapezium are equal.", "The non-parallel sides of an isosceles trapezium are equal.", "B", "Both are true. The equal sides are used with the right-angled triangles to prove it, but they are not the whole reason."),
  mk("A quadrilateral with both pairs of opposite sides equal is a parallelogram.", "A diagonal splits it into two triangles that are congruent by the SSS rule.", "A", "The congruence gives equal alternate angles, so the opposite sides are parallel."),
  mk("A square is a kite.", "A kite must have its adjacent sides unequal.", "C", "A is true, since all four sides are equal, so the adjacent sides are equal. R is false."),
  mk("Each interior angle of a regular hexagon is 120°.", "The angle sum of a hexagon is 720°.", "A", "720° divided by 6 = 120°, so R explains A."),
  mk("The exterior angles of a convex polygon add up to 180°.", "The exterior angles of any convex polygon add up to 360°.", "D", "A is false, and R is the true statement."),
  mk("There are 30 squares of all sizes on a 4 × 4 grid.", "The squares counted are 16 + 9 + 4 + 1.", "A", "The 1 × 1, 2 × 2, 3 × 3 and 4 × 4 squares number 16, 9, 4 and 1."),
  mk("Two identical triangles joined along a common side, one turned half a circle, make a parallelogram.", "In a turned join the opposite sides of the figure are equal.", "A", "The sides come in two equal pairs, so the opposite sides are equal and the figure is a parallelogram."),
  mk("The bisectors of two adjacent angles of a parallelogram meet at 90°.", "Adjacent angles of a parallelogram are equal.", "C", "A is true: half of 180° is 90°. R is false: adjacent angles add up to 180°."),
  mk("A quadrilateral whose diagonals are equal and bisect each other is a rectangle.", "Such diagonals give OA = OB = OC = OD, which make every corner 90°.", "A", "The isosceles triangles at the centre have base angles that add to 90° at every corner."),
  mk("A parallelogram is always a rectangle.", "A rectangle is a parallelogram with all angles 90°.", "D", "A is false, since a slanted parallelogram has no right angles. R is true."),
  mk("The diagonals of a rhombus bisect its angles.", "The diagonals of a rhombus are perpendicular to each other.", "B", "Both are true. The angle bisecting follows from the congruent triangles, and perpendicularity does not explain it."),
];
export const QD8_ASSERTIONS: AssertionReasonQuestion[] = rows.map((r, i) => ({ id: i + 1, ...r }));
