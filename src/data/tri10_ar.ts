import type { AssertionReasonQuestion } from "../types-custom";
import { u } from "./tri10Util";

// Class X Maths, Triangles: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside the
// multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true and R false,
// D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion: u(assertion), reason: u(reason), correctOption, explanation: u(explanation) };
};

export const TRI10_ASSERTIONS: AssertionReasonQuestion[] = [
  q("All circles are similar.", "All circles have the same shape, whatever their radii.", "A", "Same shape is what similar means."),
  q("All similar figures are congruent.", "All congruent figures are similar.", "D", "Similar figures may differ in size, so A is false."),
  q("A square and a rectangle of unequal sides are not similar.", "Their corresponding sides are not in the same ratio.", "A", "Equal angles alone are not enough."),
  q("All equilateral triangles are similar.", "All equilateral triangles have equal areas.", "C", "Each angle is 60°, but their areas need not be equal."),
  q("All isosceles triangles are similar.", "An isosceles triangle has two equal angles.", "D", "Different isosceles triangles can have different angles."),
  q("A square and a rhombus of the same side are similar.", "Their corresponding sides are in the same ratio.", "D", "The angles need not be equal, so A is false."),
  q("A line parallel to one side of a triangle divides the other two sides in the same ratio.", "This is the Basic Proportionality Theorem.", "A", "The statement of the theorem."),
  q("In △ABC, if DE ∥ BC, AD = 2, DB = 3 and AE = 4, then EC = 6.", "[AD|DB] = [AE|EC] when DE ∥ BC.", "A", "[2|3] = [4|6]."),
  q("The line joining the mid-points of two sides of a triangle is parallel to the third side.", "A line dividing two sides in the same ratio is parallel to the third side.", "A", "Each side is divided in the ratio 1 : 1."),
  q("If △ABC ~ △PQR, then [AB|PQ] = [BC|QR].", "Corresponding sides of similar triangles are equal.", "C", "They are proportional, not necessarily equal."),
  q("If △ABC ~ △DEF with ∠A = 40° and ∠E = 80°, then ∠C = 60°.", "The sum of the angles of a triangle is 180°.", "A", "∠B = ∠E = 80°, so ∠C = 180° − 40° − 80°."),
  q("Two triangles with one pair of equal angles are similar.", "Two triangles with two pairs of equal angles are similar.", "D", "One pair is not enough."),
  q("Triangles with sides 3, 4, 5 and 6, 8, 10 are similar.", "Their corresponding angles are equal by the SSS similarity criterion.", "A", "All side ratios are [1|2]."),
  q("If two sides of one triangle are proportional to two sides of another and any one angle is equal, the triangles are similar.", "In the SAS criterion the equal angle is the one included between the proportional sides.", "D", "The angle must be the included one, so A is false."),
  q("The diagonals of a trapezium divide each other in the same ratio.", "The diagonals of a trapezium are always equal.", "C", "The ratio property is true, but the diagonals need not be equal."),
  q("The corresponding medians of similar triangles are in the ratio of their corresponding sides.", "The medians of a triangle meet at one point.", "B", "Both are true, but the meeting of medians does not explain the ratio."),
  q("In right △ABC with ∠B = 90° and BD ⊥ AC, BD^{2} = AD · DC.", "△ADB ~ △BDC.", "A", "[AD|BD] = [BD|DC]."),
  q("The perimeters of two similar triangles are in the ratio of their corresponding sides.", "If every side is multiplied by k, the sum of the sides is also multiplied by k.", "A", "The reason explains the result."),
  q("If △ABC ~ △DEF, the statement △ABC ~ △EDF is also always true.", "The order of the letters shows which vertices correspond.", "D", "Changing the order changes the correspondence."),
  q("If △ABC ~ △DEF and AB = DE, then the two triangles are congruent.", "Similar triangles with scale factor 1 have all corresponding sides equal.", "A", "The scale factor is 1, so all sides are equal."),
];
