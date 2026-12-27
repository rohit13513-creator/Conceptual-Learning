import type { LongQuestion } from "../types-custom";
import { u } from "./cir10Util";

// Class X Maths, Circles: 20 five-mark questions with parts, easiest first. Every marking scheme adds up to 5.

let a = 0;
const L = (question: string, markingScheme: string[], answerParts: [string, string][], diagram?: string): LongQuestion => ({
  id: ++a, question: u(question), markingScheme: markingScheme.map(u), answerParts: answerParts.map(([part, text]) => ({ part: u(part), text: u(text) })), diagram,
});

const PROOF_SCHEME = ["(a) Statement: 1 mark", "(a) Figure, given, to prove and construction: 1 mark", "(a) Proof: 2 marks", "(b) Use of the theorem: 1 mark"];
const T1 = "The tangent at any point of a circle is perpendicular to the radius through the point of contact.";
const T1_G = "Circle with centre O, tangent XY at P. To prove OP ⊥ XY. Take another point Q on XY and join OQ.";
const T1_P = "Q lies outside the circle, so OQ > OP. This holds for every point of XY except P, so OP is the shortest distance from O to XY. Hence OP ⊥ XY.";
const T2 = "The lengths of the tangents drawn from an external point to a circle are equal.";
const T2_G = "Circle with centre O, external point P, tangents PQ and PR. To prove PQ = PR. Join OP, OQ and OR.";
const T2_P = "∠OQP = ∠ORP = 90°, OQ = OR and OP = OP. So △OQP ≅ △ORP (RHS) and PQ = PR (CPCT).";

export const CIR10_LONG: LongQuestion[] = [
  L("(a) Prove that the tangent at any point of a circle is perpendicular to the radius through the point of contact. (b) A tangent from a point 13 cm from the centre of a circle of radius 5 cm is drawn. Find its length.", PROOF_SCHEME,
    [["(a) Statement", T1], ["(a) Given and construction", T1_G], ["(a) Proof", T1_P], ["(b)", "t = √(13^{2} − 5^{2}) = 12 cm."]], "ci_th1"),
  L("(a) Prove that the lengths of tangents drawn from an external point to a circle are equal. (b) PA and PB are tangents with PA = 3x − 2 cm and PB = x + 8 cm. Find PA.", PROOF_SCHEME,
    [["(a) Statement", T2], ["(a) Given and construction", T2_G], ["(a) Proof", T2_P], ["(b)", "3x − 2 = x + 8 gives x = 5, so PA = 13 cm."]], "ci_th2"),
  L("(a) Prove that the lengths of tangents from an external point are equal. (b) Using it, prove that a quadrilateral circumscribing a circle has AB + CD = AD + BC.",
    ["(a) Figure, given and to prove: 1 mark", "(a) Proof: 2 marks", "(b) Equal tangent pairs: 1 mark", "(b) Adding them: 1 mark"],
    [["(a) Given and construction", T2_G], ["(a) Proof", T2_P], ["(b) Equal pairs", "AP = AS, BP = BQ, CR = CQ, DR = DS."], ["(b) Adding", "AB + CD = (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ) = AD + BC."]], "ci_quad"),
  L("Two tangents TP and TQ are drawn to a circle with centre O from an external point T. (a) Prove that ∠PTQ = 2∠OPQ. (b) If ∠OPQ = 28°, find ∠PTQ and ∠POQ.",
    ["(a) Equal tangents and isosceles triangle: 1 mark", "(a) Angle TPQ: 1 mark", "(a) Use of the right angle and result: 1 mark", "(b) Angle PTQ: 1 mark", "(b) Angle POQ: 1 mark"],
    [["(a)", "Let ∠PTQ = θ. TP = TQ, so ∠TPQ = 90° − [θ|2]."], ["(a) Result", "∠OPT = 90°, so ∠OPQ = [θ|2], that is, ∠PTQ = 2∠OPQ."], ["(b) Angle PTQ", "56°"], ["(b) Angle POQ", "180° − 56° = 124°"]], "ci_ex2"),
  L("PQ is a chord of length 8 cm of a circle of radius 5 cm. The tangents at P and Q meet at T. (a) Find the distance of the chord from the centre. (b) Find TP. (c) Find the distance OT.",
    ["(a) OT bisects PQ at right angles: 1 mark", "(a) Distance 3 cm: 1 mark", "(b) Similar triangles: 1 mark", "(b) TP: 1 mark", "(c) OT: 1 mark"],
    [["(a)", "OT ⊥ PQ and PR = 4 cm, so OR = √(25 − 16) = 3 cm."], ["(b)", "△TRP ~ △PRO, so TP = [5 × 4|3] = [20|3] cm."], ["(c)", "OT^{2} = OP^{2} + TP^{2} = 25 + [400|9] = [625|9], so OT = [25|3] cm."]], "ci_ex3"),
  L("A circle of radius 4 cm is inscribed in △ABC and touches BC at D, with BD = 8 cm and DC = 6 cm. (a) Express AB and AC in terms of the tangent length x from A. (b) Find AB and AC.",
    ["(a) Equal tangents: 1 mark", "(a) AB and AC in terms of x: 1 mark", "(b) Area by radius: 1 mark", "(b) Area by Heron and equation: 1 mark", "(b) AB and AC: 1 mark"],
    [["(a)", "BF = BD = 8, CE = CD = 6, AF = AE = x. So AB = x + 8 and AC = x + 6."], ["(b) Area by radius", "s = x + 14, area = 4(x + 14)."], ["(b) Heron", "area = √(48x(x + 14)). So 48x = 16(x + 14) and x = 7."], ["(b) Sides", "AB = 15 cm, AC = 13 cm."]], "ci_fig1014"),
  L("(a) Prove that the parallelogram circumscribing a circle is a rhombus. (b) If one side of such a rhombus is 10 cm and the radius of the circle is 4 cm, find its area.",
    ["(a) AB + CD = AD + BC: 2 marks", "(a) Conclusion: 1 mark", "(b) Height of the rhombus: 1 mark", "(b) Area: 1 mark"],
    [["(a)", "Equal tangents give AB + CD = AD + BC."], ["(a) Conclusion", "AB = CD and AD = BC, so AB = BC and all sides are equal."], ["(b) Height", "Opposite sides are parallel tangents, so the height is 8 cm."], ["(b) Area", "10 × 8 = 80 cm^{2}."]], "ci_rhombus"),
  L("XY and X'Y' are two parallel tangents to a circle with centre O, and a tangent AB with point of contact C meets them at A and B. (a) Prove that ∠AOB = 90°. (b) If AC = 4 cm and BC = 9 cm, find the radius.",
    ["(a) Two pairs of congruent triangles: 2 marks", "(a) Angle AOB: 1 mark", "(b) Method: 1 mark", "(b) Radius: 1 mark"],
    [["(a)", "△OPA ≅ △OCA and △OQB ≅ △OCB, so ∠POA = ∠COA and ∠QOB = ∠COB."], ["(a) Result", "POQ is a diameter, so 2(∠COA + ∠COB) = 180°."], ["(b)", "OC ⊥ AB in the right triangle AOB, so OC^{2} = AC × CB = 36."], ["(b) Radius", "6 cm."]], "ci_fig1013"),
  L("(a) Prove that opposite sides of a quadrilateral circumscribing a circle subtend supplementary angles at the centre. (b) If ∠AOB = 112°, find ∠COD.",
    ["(a) Figure and joins: 1 mark", "(a) Pairs of equal angles: 2 marks", "(a) Conclusion: 1 mark", "(b) Angle COD: 1 mark"],
    [["(a) Joins", "Join O to the four corners and the four points of contact."], ["(a) Equal angles", "By RHS congruence the angles at O are a, a, b, b, c, c, d, d."], ["(a) Conclusion", "2(a + b + c + d) = 360°, so ∠AOB + ∠COD = 180°."], ["(b)", "∠COD = 68°."]], "ci_opposite"),
  L("A tangent PA and a tangent PB are drawn from P to a circle with centre O and radius 6 cm, with OP = 10 cm. Find (a) PA, (b) the area of quadrilateral OAPB, (c) the length of AB.",
    ["(a) Right angle and PA: 1 mark", "(b) Area of one triangle: 1 mark", "(b) Area of quadrilateral: 1 mark", "(c) OP bisects AB at right angles: 1 mark", "(c) AB: 1 mark"],
    [["(a)", "PA = √(100 − 36) = 8 cm."], ["(b)", "Area of △OAP = [1|2] × 6 × 8 = 24, so the area of OAPB = 48 cm^{2}."], ["(c)", "[1|2] × OP × AB = 48, so AB = 9.6 cm."]]),
  L("(a) Prove that in two concentric circles the chord of the larger circle which touches the smaller circle is bisected at the point of contact. (b) If the radii are 25 cm and 7 cm, find the length of the chord. (c) Find the area between the two circles in terms of π.",
    ["(a) Tangent is perpendicular to radius: 1 mark", "(a) Perpendicular from centre bisects chord: 1 mark", "(b) Half chord: 1 mark", "(b) Chord: 1 mark", "(c) Area: 1 mark"],
    [["(a)", "OP ⊥ AB, and the perpendicular from the centre bisects the chord, so AP = BP."], ["(b)", "AP = √(625 − 49) = 24 cm, so AB = 48 cm."], ["(c)", "π(625 − 49) = 576π cm^{2}."]], "ci_conc"),
  L("A circle touches the side BC of △ABC at P and the sides AB and AC produced at Q and R. (a) Prove that AQ = [1|2] × (perimeter of △ABC). (b) If AB = 5 cm, BC = 6 cm and CA = 7 cm, find AQ and BP.",
    ["(a) Equal tangents from A, B and C: 2 marks", "(a) Result: 1 mark", "(b) AQ: 1 mark", "(b) BP: 1 mark"],
    [["(a)", "AQ = AR, BQ = BP, CR = CP."], ["(a) Result", "Perimeter = AB + BP + PC + CA = AQ + AR = 2AQ."], ["(b) AQ", "9 cm"], ["(b) BP", "BP = BQ = AQ − AB = 4 cm."]]),
  L("Two circles touch externally at C. A common tangent touches them at A and B, and the common tangent at C meets AB at P. (a) Prove that P is the mid-point of AB. (b) Prove that ∠ACB = 90°. (c) If AC = 6 cm and BC = 8 cm, find PC.",
    ["(a) Equal tangents from P: 1 mark", "(b) Angles of the isosceles triangles: 1 mark", "(b) Right angle: 1 mark", "(c) AB: 1 mark", "(c) PC: 1 mark"],
    [["(a)", "PA = PC and PB = PC, so PA = PB."], ["(b)", "∠PCA = ∠PAC and ∠PCB = ∠PBC, so 2∠ACB = 180°."], ["(c)", "AB = 10 cm, so PC = 5 cm."]], "cq_two"),
  L("The sides of △ABC are AB = 13 cm, BC = 14 cm and CA = 15 cm, and a circle touches all three. (a) Find the tangent lengths from A, B and C. (b) Given that the area of the triangle is 84 cm^{2}, find the radius.",
    ["(a) Equations from equal tangents: 1 mark", "(a) Semi-perimeter: 1 mark", "(a) Three lengths: 1 mark", "(b) Area split at the centre: 1 mark", "(b) Radius: 1 mark"],
    [["(a)", "x + y = 13, y + z = 14, z + x = 15, so x + y + z = 21."], ["(a) Lengths", "From A 7 cm, from B 6 cm, from C 8 cm."], ["(b)", "Area = [1|2] × r × (13 + 14 + 15) = 21r, so r = 4 cm."]], "ci_incircle"),
  L("A right triangle ABC, right angled at B, has AB = 12 cm and BC = 5 cm. A circle with centre O touches all three sides. (a) Find AC. (b) Show that the tangents from B are equal to the radius. (c) Find the radius.",
    ["(a) AC: 1 mark", "(b) Right angles and equal sides giving a square: 2 marks", "(c) Equation: 1 mark", "(c) Radius: 1 mark"],
    [["(a)", "AC = √(144 + 25) = 13 cm."], ["(b)", "The two radii to the points of contact are perpendicular to AB and BC, and the tangents from B are equal, so a square is formed with side r."], ["(c)", "(12 − r) + (5 − r) = 13, so r = 2 cm."]], "ci_inradius"),
  L("(a) Prove that the perpendicular drawn at the point of contact to a tangent passes through the centre. (b) Prove that the line joining the points of contact of two parallel tangents is a diameter.",
    ["(a) Radius is perpendicular to the tangent: 1 mark", "(a) Only one perpendicular at a point: 1 mark", "(a) Conclusion: 1 mark", "(b) Both radii perpendicular to parallel lines: 1 mark", "(b) Conclusion: 1 mark"],
    [["(a)", "Let AB touch at P. OP ⊥ AB. Only one line through P is perpendicular to AB, so the perpendicular at P is the line PO and it passes through O."], ["(b)", "OA and OB are perpendicular to parallel lines, so A, O, B are on one straight line and AB is a diameter."]], "ci_perp"),
  L("A quadrilateral ABCD with a right angle at B circumscribes a circle with centre O, touching AB, BC, CD and DA at P, Q, R and S. If AD = 17 cm, AB = 20 cm and DR = 3 cm, (a) find AP, (b) find the radius, giving reasons.",
    ["(a) DS equals DR: 1 mark", "(a) AS and AP: 1 mark", "(b) PB: 1 mark", "(b) OPBQ is a square: 1 mark", "(b) Radius: 1 mark"],
    [["(a)", "DS = DR = 3, so AS = 14 and AP = 14 cm."], ["(b)", "PB = 20 − 14 = 6 cm. ∠OPB = ∠OQB = ∠B = 90° and BP = BQ, so OPBQ is a square."], ["(b) Radius", "6 cm."]]),
  L("From an external point P two tangents PA and PB are drawn. (a) Prove that OP is the perpendicular bisector of AB. (b) If the radius is 15 cm and PA = 20 cm, find AB.",
    ["(a) Congruent triangles: 1 mark", "(a) Right angle and equal halves: 2 marks", "(b) OP: 1 mark", "(b) AB: 1 mark"],
    [["(a)", "△OAP ≅ △OBP gives ∠AOM = ∠BOM, where M is on AB."], ["(a) Result", "△OAM ≅ △OBM (SAS), so AM = BM and ∠OMA = 90°."], ["(b)", "OP = 25 cm, AM = [15 × 20|25] = 12 cm, so AB = 24 cm."]], "ci_th2"),
  L("(a) Prove that the lengths of tangents from an external point are equal. (b) A circle is touched by the three sides of an isosceles triangle ABC with AB = AC. Prove that the point of contact on BC bisects BC.",
    ["(a) Figure and proof: 3 marks", "(b) Equal tangents from A: 1 mark", "(b) BD = CD: 1 mark"],
    [["(a)", "△OQP ≅ △ORP by RHS, so PQ = PR."], ["(b)", "Let the points of contact on AB, BC, CA be F, D, E. AF = AE."], ["(b) Result", "AB = AC gives BF = CE, and BD = BF, CD = CE. So BD = CD."]], "ci_incircle"),
  L("A circle of radius r touches all four sides of a trapezium ABCD with AB ∥ DC, ∠A = ∠D = 90°, AB = 12 cm and DC = 6 cm. (a) Show that AD = 2r. (b) Express BC in terms of r. (c) Find r.",
    ["(a) Parallel tangents: 1 mark", "(b) Sum of opposite sides: 1 mark", "(c) Right triangle from C: 1 mark", "(c) Equation: 1 mark", "(c) Radius: 1 mark"],
    [["(a)", "AB and DC are parallel tangents, so the distance between them, AD, is the diameter."], ["(b)", "AB + DC = AD + BC, so BC = 18 − 2r."], ["(c)", "BC^{2} = (2r)^{2} + 6^{2}, so (18 − 2r)^{2} = 4r^{2} + 36."], ["(c) Radius", "324 − 72r = 36, so r = 4 cm."]]),
];
