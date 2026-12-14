import type { AssertionReasonQuestion } from "../types-custom";

// Class IX Maths, Measuring Space: Perimeter and Area: 20 assertion-reason questions for the separate Assertion section
// (different from the 25 inside the multiple-choice list), easiest first. A = both true and R explains A, B = both true but R does not
// explain A, C = A true and R false, D = A false and R true. A fraction is written ⟦top¦bottom⟧.

type Opt = "A" | "B" | "C" | "D";
let n = 0;
const q = (assertion: string, reason: string, correctOption: Opt, explanation: string): AssertionReasonQuestion => {
  n++;
  return { id: n, assertion, reason, correctOption, explanation };
};

export const MS9_ASSERTIONS: AssertionReasonQuestion[] = [
  q("The perimeter of a rectangle of sides a and b is 2(a + b).", "A rectangle has two pairs of equal sides.", "A", "Adding the four sides gives 2a + 2b."),
  q("The perimeter of an equilateral triangle of side 6 cm is 18 cm.", "An equilateral triangle has four equal sides.", "C", "A is true. R is false: it has three equal sides."),
  q("The circumference of a circle is 2πr.", "π is the ratio of the circumference to the diameter.", "A", "C = πd = 2πr."),
  q("A semicircle of radius r has an arc of length 2πr.", "A semicircle is half of a circle.", "D", "A is false: the arc is πr, half of 2πr. R is true."),
  q("The perimeter of a sector of radius r and angle θ is the arc length alone.", "A sector is bounded by an arc and two radii.", "D", "A is false: the perimeter includes the two radii. R is true."),
  q("The value of π is exactly 3.14.", "3.14 is a good approximation of π.", "D", "A is false: π is irrational. R is true."),
  q("The area of a parallelogram of base b and height h is bh.", "A parallelogram can be cut and rearranged into a rectangle of the same area.", "A", "A right triangle cut from one end is fixed at the other."),
  q("A triangle has half the area of a parallelogram on the same base and height.", "A triangle is always congruent to the parallelogram.", "C", "A is true. R is false: a triangle cannot be congruent to a parallelogram."),
  q("The sides of a rhombus of side 3 cm fix its area.", "Rhombuses of side 3 can have areas 9, 8.01 or 5.41.", "D", "A is false: the angle changes the area. R is true."),
  q("Two triangles on the same base with the same height have equal perimeters.", "Both areas are ⟦1¦2⟧ × base × height.", "D", "A is false: the areas are equal but the perimeters can differ. R is true."),
  q("The area of a circle of radius 7 cm is 154 cm².", "The circumference of the circle is 44 cm.", "B", "Both are true; the circumference does not explain the area."),
  q("The area of a sector of angle 60° in a circle of radius 6 cm is 6π cm².", "A 60° sector is ⟦1¦6⟧ of the circle.", "A", "⟦1¦6⟧ × π × 36 = 6π."),
  q("A circle of radius 5 cm has circumference 10π cm.", "Its diameter is 10 cm.", "B", "Both are true; the diameter is not the reason in itself."),
  q("The area of a triangle with sides 13, 14, 15 cm is 84 cm².", "The semi-perimeter of the triangle is 21 cm.", "B", "Both are true; the semi-perimeter is only a step in Heron's formula."),
  q("The area of an equilateral triangle of side a is ⟦√3¦4⟧a^{2}.", "Heron's formula with s = ⟦3a¦2⟧ gives this result.", "A", "√(⟦3a¦2⟧ × ⟦a¦2⟧ × ⟦a¦2⟧ × ⟦a¦2⟧) = ⟦√3¦4⟧a²."),
  q("Heron's formula needs the height of the triangle.", "Heron's formula uses only the three sides.", "D", "A is false: it needs no height. R is true."),
  q("The area of a cyclic 4-gon is fixed by its sides.", "Brahmagupta's formula uses only the four sides.", "A", "That is exactly what the formula shows."),
  q("The area of a ring between circles of radii R and r is π(R − r)^{2}.", "The area of a circle is πr^{2}.", "D", "A is false: the ring area is π(R^{2} − r^{2}). R is true."),
  q("The perimeter of a circle of radius 7 cm is 44 cm.", "The circumference of a circle is πr.", "C", "A is true. R is false: the circumference is πd = 2πr."),
  q("The segment of a circle for a chord of 90° in radius 14 cm is 56 cm².", "Segment area = sector area − area of the triangle.", "A", "154 − 98 = 56."),
];
