import type { AssertionReasonQuestion } from "../types-custom";
import { u } from "./cir10Util";

// Class X Maths, Circles: 20 assertion-reason questions for the separate Assertion section (different from the 25 inside the
// multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not explain A, C = A true and R false,
// D = A false and R true.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion: u(assertion), reason: u(reason), correctOption, explanation: u(explanation) };
};

export const CIR10_ASSERTIONS: AssertionReasonQuestion[] = [
  q("A tangent to a circle intersects it at one point only.", "A secant intersects a circle at two points.", "B", "Both are true but they are separate definitions."),
  q("Two tangents can be drawn to a circle through a point lying on it.", "Two tangents can be drawn to a circle from a point outside it.", "D", "Through a point on the circle there is only one tangent."),
  q("A tangent can be drawn to a circle through a point inside it.", "A line through an inside point always meets the circle twice.", "D", "No tangent passes through an inside point."),
  q("A circle has infinitely many tangents.", "A circle has infinitely many points and a tangent can be drawn at each of them.", "A", "One tangent for every point."),
  q("A line 5 cm from the centre of a circle of radius 5 cm is a tangent.", "The perpendicular distance of a tangent from the centre equals the radius.", "A", "This is the test for a tangent by distance."),
  q("Only one tangent can be drawn at a point of a circle.", "A tangent is perpendicular to the radius at the point of contact.", "A", "Through a point there is only one perpendicular to the radius."),
  q("The distance between two parallel tangents of a circle of radius 6 cm is 12 cm.", "The segment joining their points of contact is a diameter.", "A", "A diameter is twice the radius."),
  q("The tangents from an external point to a circle may be 7 cm and 9 cm long.", "Tangents drawn from an external point to a circle are equal.", "D", "So the two lengths cannot differ."),
  q("If ∠APB = 40° for tangents PA and PB, then ∠AOB = 140°.", "The sum of the angles of a quadrilateral is 360°.", "A", "Two angles of OAPB are 90° each."),
  q("OP bisects the angle between the tangents PA and PB.", "△OAP is congruent to △OBP.", "A", "Corresponding angles of congruent triangles are equal."),
  q("The tangent from a point 25 cm from the centre of a circle of radius 7 cm is 24 cm long.", "For a tangent of length t from a point at distance d, t^{2} = d^{2} + r^{2}.", "C", "The correct relation is t^{2} = d^{2} − r^{2}."),
  q("The chord joining the points of contact of tangents PA and PB is perpendicular to OP.", "Each of O and P is equidistant from A and B.", "A", "So OP is the perpendicular bisector of AB."),
  q("If PA and PB are tangents, then AB is always equal to PA.", "△PAB is an isosceles triangle.", "D", "AB equals PA only when ∠APB = 60°."),
  q("For a quadrilateral ABCD circumscribing a circle, AB + BC = CD + DA always.", "Tangents from an external point are equal.", "D", "It is the opposite sides that have equal sums."),
  q("The radius of the circle inside a right triangle with sides 6 cm, 8 cm and 10 cm is 2 cm.", "The two tangents from the right-angled corner are each equal to this radius.", "A", "So the hypotenuse is (6 − r) + (8 − r), giving r = 2."),
  q("A chord of the larger of two concentric circles which touches the smaller circle is a diameter of the larger circle.", "Such a chord is bisected at the point of contact.", "D", "It is at a distance r from the centre, so it is not a diameter."),
  q("A circle can be drawn to touch all four sides of any rhombus.", "In a rhombus the two sums of opposite sides are equal.", "A", "Every rhombus has an inscribed circle."),
  q("When the two tangents from P are at right angles, the angle between the radii to the points of contact is also 90°.", "These two angles are supplementary.", "A", "180° − 90° = 90°."),
  q("As a point P comes nearer to a circle from outside, the tangent from P becomes shorter.", "t^{2} = OP^{2} − r^{2} and the radius r is fixed.", "A", "A smaller OP gives a smaller t."),
  q("The tangents at the ends of a chord which is not a diameter are parallel.", "The tangents at the ends of a chord meet at a point on the perpendicular bisector of the chord.", "D", "They are parallel only when the chord is a diameter."),
];
