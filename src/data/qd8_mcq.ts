import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./dm8Util";

// Class VIII Maths, Quadrilaterals: 100 multiple-choice questions, easiest first, 25 of them assertion-reason.
// No slash, division sign or em dash in any text.

const M: QuizQuestion[] = [
  // ───────── four-sided figures ─────────
  mc("A closed figure made of four straight sides is called a", "quadrilateral", ["triangle", "pentagon", "polygon with six sides"], "Quadri means four and latus means side.", "qd_notquad"),
  mc("The word quadrilateral comes from Latin words meaning", "four and side", ["two and angle", "four and angle", "three and side"], "Quadri means four and latus means side."),
  mc("Which of these is NOT a quadrilateral?", "a closed figure with one curved side", ["a floor tile", "a window pane", "a four-sided figure with an arrowhead shape"], "All the sides of a quadrilateral are straight, so a curved side rules a figure out.", "qd_notquad"),
  mc("In quadrilateral ABCD, the sides that meet at a vertex are called", "adjacent sides", ["opposite sides", "diagonals", "vertices"], "AB and BC meet at B, so they are adjacent.", "qd_parts"),
  mc("In quadrilateral ABCD, a pair of opposite sides is", "AB and CD", ["AB and BC", "BC and CD", "AB and AD"], "Opposite sides do not meet: AB and CD, or BC and DA.", "qd_parts"),
  mc("The diagonals of quadrilateral ABCD are", "AC and BD", ["AB and CD", "AD and BC", "AB and AC"], "A diagonal joins two opposite vertices.", "qd_parts"),
  mc("How many diagonals does a quadrilateral have?", "2", ["1", "3", "4"], "AC and BD."),
  mc("A quadrilateral with one angle greater than 180° is called", "concave", ["convex", "regular", "isosceles"], "The reflex angle makes it look like an arrowhead.", "qd_concave"),
  mc("A quadrilateral in which every angle is less than 180° is called", "convex", ["concave", "reflex", "open"], "A convex quadrilateral has no reflex angle."),
  mc("The sum of the four angles of a quadrilateral is", "360°", ["180°", "270°", "540°"], "A diagonal splits the quadrilateral into two triangles of 180° each.", "qd_anglesum"),
  // ───────── angle sum ─────────
  mc("Three angles of a quadrilateral are 80°, 100° and 70°. The fourth angle is", "110°", ["100°", "120°", "90°"], "80° + 100° + 70° = 250°, and 360° − 250° = 110°."),
  mc("Three angles of a quadrilateral are 60°, 90° and 120°. The fourth angle is", "90°", ["80°", "100°", "120°"], "60° + 90° + 120° = 270°, and 360° − 270° = 90°."),
  mc("A diagonal divides a quadrilateral into", "two triangles", ["three triangles", "two rectangles", "four triangles"], "Each triangle has angle sum 180°, so the quadrilateral has 360°.", "qd_anglesum"),
  mc("The angles of a quadrilateral are x, x + 20°, x + 40° and x + 60°. The smallest angle is", "60°", ["50°", "70°", "80°"], "4x + 120° = 360°, so x = 60°. The angles are 60°, 80°, 100°, 120°."),
  mc("The angles of a quadrilateral are in the ratio 1 : 2 : 3 : 4. The largest angle is", "144°", ["120°", "108°", "160°"], "10k = 360°, so k = 36° and the largest angle is 4 × 36° = 144°."),
  mc("Three angles of a concave quadrilateral are 25°, 30° and 25°. Its reflex angle is", "280°", ["80°", "260°", "300°"], "360° − (25° + 30° + 25°) = 280°.", "qd_concave"),
  mc("If all four angles of a quadrilateral are equal, each angle is", "90°", ["60°", "120°", "45°"], "360° divided by 4 is 90°."),
  // ───────── rectangle ─────────
  mc("In a rectangle, every angle is", "90°", ["60°", "45°", "120°"], "All angles of a rectangle are right angles."),
  mc("The diagonals of a rectangle", "are equal and bisect each other", ["are equal and meet at 90°", "are unequal and bisect each other", "are unequal and meet at 90°"], "Proved by congruent triangles.", "qd_rect"),
  mc("A carpenter makes a rectangular frame with two equal strips. One strip is 8 cm long, so the other must be", "8 cm", ["4 cm", "16 cm", "any length"], "The strips are the diagonals, and the diagonals of a rectangle are equal.", "qd_rect"),
  mc("To make a rectangle, the two strips must be joined at", "their midpoints", ["their ends", "one quarter of the way along", "any point"], "The diagonals of a rectangle bisect each other.", "qd_rect"),
  mc("Two equal diagonals bisect each other at 60°. The quadrilateral formed is a", "rectangle", ["rhombus", "kite", "trapezium"], "Equal diagonals that bisect each other give a rectangle at any angle.", "qd_equaldiag"),
  mc("In rectangle ABCD, the diagonals meet at O and ∠BAC = 30°. Then ∠CAD is", "60°", ["30°", "45°", "90°"], "∠BAD = 90°, so ∠CAD = 90° − 30° = 60°.", "qd_rects67"),
  mc("The diagonals of a rectangle meet at O and OA = 5 cm. The length of the diagonal AC is", "10 cm", ["5 cm", "2.5 cm", "15 cm"], "O is the midpoint of AC, so AC = 2 × 5 = 10 cm."),
  mc("A diagonal of a rectangle is 13 cm. The distance from a corner to the point where the diagonals meet is", "6.5 cm", ["13 cm", "26 cm", "3.25 cm"], "The diagonals bisect each other."),
  mc("A rectangle is 12 cm long and 5 cm wide. Each diagonal is", "13 cm", ["17 cm", "7 cm", "11 cm"], "12^{2} + 5^{2} = 144 + 25 = 169 = 13^{2}."),
  mc("In rectangle PQRS the diagonals meet at O and ∠QOR = 110°. Then ∠OQR is", "35°", ["55°", "70°", "110°"], "OQ = OR, so ∠OQR = (180° − 110°) divided by 2 = 35°.", "qd_rects67"),
  mc("A quadrilateral with all four angles equal to 90° always has", "equal opposite sides", ["all sides equal", "perpendicular diagonals", "unequal diagonals"], "This was proved using congruent triangles.", "qd_rect"),
  mc("Which of these is NOT a property of every rectangle?", "all sides are equal", ["all angles are 90°", "opposite sides are parallel", "diagonals bisect each other"], "Only a square has all sides equal."),
  // ───────── square ─────────
  mc("The diagonals of a square meet at an angle of", "90°", ["45°", "60°", "120°"], "The diagonals of a square bisect each other at right angles.", "qd_square"),
  mc("Each diagonal of a square cuts a corner into two angles of", "45° each", ["30° each", "60° each", "90° each"], "The corner is 90°, and the diagonal bisects it.", "qd_square"),
  mc("A square has diagonal 6√2 cm. Its side is", "6 cm", ["3 cm", "12 cm", "6√2 cm"], "Diagonal = side × √2, so the side is 6√2 divided by √2 = 6 cm."),
  mc("PL and AM are two perpendicular diameters of a circle. The figure APML is a", "square", ["rectangle that is not a square", "rhombus that is not a square", "kite"], "Equal diagonals bisecting each other at 90° give a square.", "qd_square"),
  mc("A square belongs to which two sets at once?", "rectangles and rhombuses", ["rectangles and kites only", "trapeziums only", "rhombuses and trapeziums only"], "It has all angles 90° and all sides equal.", "qd_venn"),
  mc("The midpoints of the sides of a square are joined in order. The figure formed is a", "square", ["rectangle that is not a square", "rhombus that is not a square", "kite"], "The four corner triangles are congruent right-angled isosceles triangles.", "qd_midsquare"),
  mc("A quadrilateral whose diagonals are equal and bisect each other at 90° is a", "square", ["rectangle that is not a square", "rhombus that is not a square", "parallelogram that is not a rectangle"], "Equal and bisecting diagonals give a rectangle, and 90° makes it a square."),
  mc("A square has side 5 cm. Its diagonal is", "5√2 cm", ["10 cm", "5 cm", "25 cm"], "Diagonal = side × √2."),
  // ───────── parallelogram ─────────
  mc("A quadrilateral in which both pairs of opposite sides are parallel is a", "parallelogram", ["trapezium", "kite", "rectangle that is not a parallelogram"], "That is the meaning of a parallelogram.", "qd_para"),
  mc("PEAR is a parallelogram with ∠P = 40°. Then ∠E is", "140°", ["40°", "50°", "320°"], "Adjacent angles add up to 180°, so ∠E = 180° − 40° = 140°."),
  mc("In a parallelogram one angle is 110°. Its opposite angle is", "110°", ["70°", "90°", "250°"], "Opposite angles of a parallelogram are equal."),
  mc("The sides of a parallelogram are in the ratio 3 : 2 and its perimeter is 40 cm. The longer side is", "12 cm", ["8 cm", "10 cm", "15 cm"], "2(3k + 2k) = 40 gives k = 4, so the sides are 12 cm and 8 cm."),
  mc("The diagonals of a parallelogram", "bisect each other", ["are always equal", "always meet at 90°", "never bisect each other"], "O is the midpoint of both diagonals.", "qd_paradiag"),
  mc("The diagonals of a parallelogram are", "not necessarily equal", ["always equal", "always perpendicular", "always bisecting the angles"], "A slanted parallelogram has unequal diagonals."),
  mc("In parallelogram ABCD, AB = 4 cm and BC = 5 cm. Then DC is", "4 cm", ["5 cm", "9 cm", "1 cm"], "Opposite sides of a parallelogram are equal.", "qd_para"),
  mc("A quadrilateral with both pairs of opposite sides equal is a", "parallelogram", ["rectangle", "trapezium only", "kite"], "The diagonal makes two congruent triangles, so the opposite sides are parallel."),
  mc("A parallelogram is built from diagonals of 7 cm and 5 cm. The halves of the diagonals are", "3.5 cm and 2.5 cm", ["7 cm and 5 cm", "3 cm and 2 cm", "14 cm and 10 cm"], "The diagonals of a parallelogram bisect each other."),
  mc("Adjacent angles of a parallelogram add up to", "180°", ["90°", "270°", "360°"], "They are co-interior angles between parallel sides."),
  // ───────── rhombus ─────────
  mc("A quadrilateral with all four sides equal is a", "rhombus", ["rectangle", "trapezium", "kite that is not a rhombus"], "That is the meaning of a rhombus.", "qd_rhombus"),
  mc("The diagonals of a rhombus meet at", "90°", ["45°", "60°", "180°"], "They bisect each other at right angles.", "qd_rhombus"),
  mc("The diagonals of a rhombus are 24 cm and 10 cm. Each side is", "13 cm", ["17 cm", "34 cm", "26 cm"], "The half-diagonals are 12 and 5, and 12^{2} + 5^{2} = 169 = 13^{2}."),
  mc("In rhombus ABCD, ∠A = 50°. Then ∠B is", "130°", ["50°", "90°", "310°"], "Adjacent angles add up to 180°."),
  mc("In rhombus XWVU the diagonal XV makes ∠XVU = 30°. Then ∠V is", "60°", ["30°", "90°", "120°"], "The diagonal bisects ∠V, so ∠V = 2 × 30° = 60°."),
  mc("The diagonals of a rhombus are 16 cm and 12 cm. Its area is", "96 cm^{2}", ["192 cm^{2}", "28 cm^{2}", "48 cm^{2}"], "Area = half of the product of the diagonals = 96."),
  mc("A rhombus has side 10 cm. Its perimeter is", "40 cm", ["20 cm", "100 cm", "10 cm"], "4 × 10 = 40 cm."),
  mc("A quadrilateral with four equal sides and one angle of 90° is a", "square", ["rectangle that is not a square", "kite that is not a square", "trapezium"], "Adjacent angles of a rhombus add up to 180°, so all angles are 90°."),
  mc("Every rhombus is a", "parallelogram", ["rectangle", "square", "trapezium that is not a parallelogram"], "Its opposite sides are parallel.", "qd_venn"),
  mc("In rhombus ABCD, ∠ABD = 40°. Then ∠B is", "80°", ["40°", "100°", "140°"], "The diagonal BD bisects ∠B."),
  // ───────── kite and trapezium ─────────
  mc("A quadrilateral ABCD with AB = BC and CD = DA is a", "kite", ["parallelogram", "rectangle", "trapezium"], "It has two pairs of equal adjacent sides.", "qd_kite"),
  mc("The diagonals of a kite are", "perpendicular, and one bisects the other", ["equal and bisect each other", "perpendicular and bisect each other", "parallel"], "BD is the perpendicular bisector of AC.", "qd_kite"),
  mc("In kite ABCD (AB = BC, CD = DA), ∠B = 70° and ∠D = 50°. Then ∠A is", "120°", ["70°", "100°", "140°"], "∠A = ∠C, so 2∠A = 360° − 120° = 240° and ∠A = 120°."),
  mc("In kite ABCD with AB = BC and CD = DA, the perpendicular bisector of AC is", "BD", ["AB", "CD", "AC"], "BD cuts AC into two equal parts at 90°.", "qd_kite"),
  mc("A quadrilateral with at least one pair of parallel opposite sides is a", "trapezium", ["kite", "rhombus", "square"], "That is the meaning of a trapezium.", "qd_trap"),
  mc("A trapezium has its bottom angles 135° and 105°. Its top-left angle is", "45°", ["75°", "135°", "105°"], "Co-interior angles add up to 180°: 180° − 135° = 45°."),
  mc("An isosceles trapezium has an angle of 100° at its shorter parallel side. Each angle at the longer parallel side is", "80°", ["100°", "90°", "60°"], "Co-interior angles add up to 180°."),
  mc("In an isosceles trapezium, the angles opposite to the equal sides are", "equal", ["supplementary", "right angles", "different"], "They are called the base angles.", "qd_trap"),
  // ───────── how the types are related ─────────
  mc("A quadrilateral that is both a kite and a parallelogram is a", "rhombus", ["rectangle that is not a square", "trapezium that is not a parallelogram", "kite that is not a rhombus"], "All four sides become equal.", "qd_venn"),
  mc("A quadrilateral that is both a kite and a rectangle is a", "square", ["rhombus that is not a square", "trapezium that is not a rectangle", "parallelogram that is not a rectangle"], "A rectangle with two equal adjacent sides has all sides equal."),
  mc("Which statement is false?", "every kite is a rhombus", ["every rhombus is a kite", "every square is a rectangle", "every rectangle is a parallelogram"], "A kite with sides 3, 3, 5, 5 cm is not a rhombus.", "qd_venn"),
  mc("A quadrilateral whose diagonals are perpendicular is not necessarily a", "rhombus", ["quadrilateral", "kite", "polygon"], "A kite also has perpendicular diagonals."),
  // ───────── playing with quadrilaterals and polygons ─────────
  mc("Two equilateral triangles of side 4 cm joined along a common side make a", "rhombus", ["square", "kite that is not a rhombus", "trapezium"], "All four outer sides are 4 cm.", "qd_join"),
  mc("In the paper-folding game Which Quad?, the shape formed is always a", "rhombus", ["square", "rectangle", "kite"], "The folds become diagonals that meet at 90° and bisect each other."),
  mc("Each interior angle of a regular hexagon is", "120°", ["60°", "90°", "135°"], "The angle sum is 4 × 180° = 720°, and 720° divided by 6 = 120°."),
  mc("The angle sum of a pentagon is", "540°", ["360°", "720°", "180°"], "(5 − 2) × 180° = 540°."),
  mc("Each exterior angle of a regular polygon is 30°. The number of sides is", "12", ["6", "8", "10"], "360° divided by 30° = 12."),
  mc("The exterior angles of any convex polygon add up to", "360°", ["180°", "540°", "720°"], "Turning once round the polygon makes a full turn.")
];

const A: QuizQuestion[] = [
  ar("The angle sum of a quadrilateral is 360°.", "A diagonal splits a quadrilateral into two triangles, each with angle sum 180°.", 0, "R is the proof of A."),
  ar("The diagonals of a rectangle are equal.", "In rectangle ABCD, △DAB ≅ △ADC by the SAS rule.", 0, "Congruent triangles give BD = AC, so R explains A."),
  ar("Every rectangle is a parallelogram.", "A rectangle has four right angles.", 1, "Both are true, but what makes it a parallelogram is that its opposite sides are parallel, so R does not explain A."),
  ar("A square is a rhombus.", "A square has all its angles equal to 90°.", 1, "Both are true. A square is a rhombus because all its sides are equal, and R does not say that."),
  ar("The diagonals of a rhombus are equal.", "The diagonals of a rhombus bisect each other at 90°.", 3, "A is false: they are equal only in a square. R is true."),
  ar("The diagonals of a parallelogram bisect each other.", "The diagonals of a parallelogram are always equal.", 2, "A is true. R is false: a slanted parallelogram has unequal diagonals."),
  ar("A kite with sides 3 cm, 3 cm, 5 cm and 5 cm is not a rhombus.", "A rhombus has all four sides equal.", 0, "The sides are not all equal, so it is not a rhombus, and R is the test."),
  ar("Every kite is a rhombus.", "Every rhombus is a kite.", 3, "A is false, as a kite with sides 3, 3, 5, 5 shows. R is true."),
  ar("A quadrilateral with three right angles is a rectangle.", "The fourth angle is 360° − 270° = 90°.", 0, "All four angles are 90°, so R explains A."),
  ar("An isosceles trapezium has equal base angles.", "In an isosceles trapezium the two triangles formed by the perpendiculars are congruent by RHS.", 0, "Congruence gives ∠U = ∠V, so R explains A."),
  ar("Every parallelogram is a trapezium.", "A trapezium has at least one pair of parallel sides.", 0, "A parallelogram has two pairs, so at least one, and R is the meaning that is used."),
  ar("The diagonals of a square cut each corner into 45° and 45°.", "The diagonals of a square are equal.", 1, "A is true because the triangle is right angled and isosceles. R is also true but does not explain the 45°."),
  ar("The angle sum of a concave quadrilateral is not 360°.", "A concave quadrilateral has one reflex angle.", 3, "A is false: joining the diagonal from the reflex vertex gives two triangles, so the sum is 360°. R is true."),
  ar("A quadrilateral with equal opposite angles is a parallelogram.", "If ∠A = ∠C and ∠B = ∠D, then ∠A + ∠B = 180°, so the opposite sides are parallel.", 0, "R is the reasoning for A."),
  ar("The diagonals of a rectangle bisect its angles.", "The diagonals of a rectangle are equal.", 3, "A is false: they do so only in a square. R is true."),
  ar("A rhombus with one angle of 90° is a square.", "Adjacent angles of a rhombus add up to 180°.", 0, "All angles become 90°, so R explains A."),
  ar("The perimeter of a parallelogram with sides 10 cm and 15 cm is 50 cm.", "A parallelogram has both pairs of opposite sides parallel.", 1, "A is true: 2(10 + 15) = 50. R is true but the reason is that opposite sides are equal, so it does not explain A."),
  ar("A regular polygon with each exterior angle 30° has 12 sides.", "The exterior angles of a polygon add up to 360°.", 0, "360° divided by 30° = 12, so R explains A."),
  ar("An octagon has 20 diagonals.", "A polygon with n sides has n(n − 3) divided by 2 diagonals.", 0, "8 × 5 divided by 2 = 20, so R gives A."),
  ar("Joining the midpoints of the sides of any quadrilateral gives a parallelogram.", "Each side of the figure formed is parallel to a diagonal and half its length.", 0, "Opposite sides are parallel and equal, so R explains A."),
  ar("Two equal strips joined at their midpoints at 60° give a rectangle.", "Equal diagonals that bisect each other give a rectangle at any angle.", 0, "R is the carpenter's result, so it explains A."),
  ar("The diagonals of a kite bisect each other.", "The diagonals of a kite are perpendicular.", 3, "A is false: only one diagonal is bisected. R is true."),
  ar("A rhombus has diagonals that meet at 90°.", "The diagonals of a rhombus are always equal.", 2, "A is true. R is false, since the diagonals are equal only for a square."),
  ar("The diagonals of a square are equal and bisect each other at 90°.", "A square is both a rectangle and a rhombus.", 0, "A rectangle has equal bisecting diagonals and a rhombus has diagonals that meet at 90°, so R explains A."),
  ar("The angle sum of a pentagon is 540°.", "The angle sum of an n-sided polygon is (n − 2) × 180°.", 0, "(5 − 2) × 180° = 540°, so R explains A.")
];

// 75 plain questions with an assertion-reason one after every third
const out: QuizQuestion[] = [];
let ai = 0;
M.forEach((q, i) => { out.push(q); if ((i + 1) % 3 === 0 && ai < A.length) out.push(A[ai++]); });
while (ai < A.length) out.push(A[ai++]);
export const QD8_MCQS: QuizQuestion[] = out.map((q, i) => ({ ...q, id: i + 1 }));
