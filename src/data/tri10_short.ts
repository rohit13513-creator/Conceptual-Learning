import type { ShortQuestion } from "../types-custom";
import { u } from "./tri10Util";

// Class X Maths, Triangles: 40 two-mark questions and 20 three-mark questions, in order of difficulty (easiest first).
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question: u(question), answer: u(answer), keyPoints: keyPoints.map(u), diagram });

export const TRI10_VERY_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  v("Define similar figures. Are all congruent figures similar?", "Figures with the same shape, not necessarily the same size, are similar. Every pair of congruent figures is similar.", ["Definition", "Yes, congruent figures are similar"]),
  v("Write the two conditions for two polygons of the same number of sides to be similar.", "Their corresponding angles are equal, and their corresponding sides are in the same ratio.", ["Equal angles", "Sides in the same ratio"]),
  v("Are a square and a rectangle of unequal sides similar? Give a reason.", "No. Their angles are equal, but their corresponding sides are not in the same ratio.", ["No", "Reason"]),
  v("Are a square and a rhombus that is not a square similar? Give a reason.", "No. Their sides are in the same ratio, but their corresponding angles are not equal.", ["No", "Reason"]),
  v("What is meant by the scale factor of two similar polygons?", "It is the common ratio of their corresponding sides. It is also called the representative fraction.", ["Common ratio", "Of corresponding sides"]),
  v("State the Basic Proportionality Theorem.", "If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.", ["Line parallel to one side", "Other two sides divided in the same ratio"]),
  v("State the converse of the Basic Proportionality Theorem.", "If a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.", ["Same ratio", "Line parallel to the third side"]),
  v("In △ABC, DE ∥ BC with AD = 2 cm, DB = 3 cm and AE = 4 cm. Find EC.", "[AD|DB] = [AE|EC] gives [2|3] = [4|EC], so EC = 6 cm.", ["Correct proportion", "EC = 6 cm"], "tq_bpt"),
  v("In △ABC, DE ∥ BC with AD = 4 cm, AB = 10 cm and AC = 15 cm. Find AE.", "[AD|AB] = [AE|AC] gives [4|10] = [AE|15], so AE = 6 cm.", ["Correct proportion", "AE = 6 cm"]),
  v("△ABC ~ △DEF with ∠A = 50° and ∠B = 70°. Find ∠F.", "∠F = ∠C = 180° − 50° − 70° = 60°.", ["∠F corresponds to ∠C", "60°"]),
  v("Write the three pairs of equal angles and the ratios of sides if △ABC ~ △PQR.", "∠A = ∠P, ∠B = ∠Q, ∠C = ∠R and [AB|PQ] = [BC|QR] = [CA|RP].", ["Equal angles", "Ratios of sides"]),
  v("The sides of one triangle are 3 cm, 4 cm and 5 cm and of another 9 cm, 12 cm and 15 cm. Are they similar? Name the criterion.", "[3|9] = [4|12] = [5|15] = [1|3], so they are similar by SSS.", ["All ratios [1|3]", "Similar by SSS"]),
  v("State the AA similarity criterion.", "If two angles of one triangle are respectively equal to two angles of another triangle, then the two triangles are similar.", ["Two angles equal", "Triangles similar"]),
  v("State the SAS similarity criterion.", "If one angle of a triangle is equal to one angle of another and the sides including these angles are proportional, the triangles are similar.", ["One equal angle", "Including sides proportional"]),
  // ── level 2 ──
  v("In △PQR, E is on PQ and F on PR with PE = 4 cm, EQ = 4.5 cm, PF = 8 cm and FR = 9 cm. Is EF ∥ QR?", "[PE|EQ] = [4|4.5] = [8|9] and [PF|FR] = [8|9]. The ratios are equal, so EF ∥ QR.", ["Both ratios [8|9]", "EF ∥ QR"]),
  v("In △ABC, D is on AB and E on AC with AD = 5.7 cm, DB = 9.5 cm, AE = 4.8 cm and EC = 8 cm. Is DE ∥ BC?", "[5.7|9.5] = [3|5] and [4.8|8] = [3|5]. So DE ∥ BC.", ["Both ratios [3|5]", "DE ∥ BC"]),
  v("In △ABC, DE ∥ BC with [AD|DB] = [3|5] and AC = 5.6 cm. Find AE.", "[AE|AC] = [3|8], so AE = [3|8] × 5.6 = 2.1 cm.", ["[AE|AC] = [3|8]", "AE = 2.1 cm"]),
  v("△ABC ~ △PQR with AB = 6 cm, BC = 8 cm and PQ = 9 cm. Find QR.", "[AB|PQ] = [BC|QR] gives [6|9] = [8|QR], so QR = 12 cm.", ["Correct proportion", "QR = 12 cm"]),
  v("The perimeters of two similar triangles are 25 cm and 15 cm. If one side of the first is 9 cm, find the corresponding side of the second.", "The ratio of corresponding sides equals the ratio of perimeters, [25|15] = [9|x], so x = 5.4 cm.", ["Ratio of perimeters", "5.4 cm"]),
  v("In △ABC and △DEF, ∠A = ∠D = 40°, AB = 4 cm, AC = 6 cm, DE = 6 cm and DF = 9 cm. Are the triangles similar?", "[AB|DE] = [AC|DF] = [2|3] and the included angles are equal, so △ABC ~ △DEF by SAS.", ["Both ratios [2|3]", "Similar by SAS"]),
  v("A vertical stick 1.2 m long casts a shadow 0.8 m long. At the same time a tree casts a shadow 6 m long. Find the height of the tree.", "[h|1.2] = [6|0.8], so h = 9 m.", ["Correct proportion", "9 m"]),
  v("In △PQR, S is on PR and T on QR with ∠P = ∠RTS. Name the similar triangles and the criterion.", "△RPQ ~ △RTS by AA, since ∠RPQ = ∠RTS and ∠R is common.", ["△RPQ ~ △RTS", "AA with reason"], "tr_q18"),
  v("Diagonals of a trapezium ABCD with AB ∥ DC meet at O. Which two triangles are similar, and why?", "△AOB ~ △COD by AA, because the alternate angles at A and C and at B and D are equal.", ["△AOB ~ △COD", "Alternate angles, AA"], "tr_q16"),
  v("△ABC ~ △DEF with AB = 4 cm, DE = 6 cm and the perimeter of △ABC = 18 cm. Find the perimeter of △DEF.", "The perimeters are in the ratio [4|6] = [2|3], so the perimeter of △DEF = 18 × [3|2] = 27 cm.", ["Ratio [2|3]", "27 cm"]),
  v("In △ABC, DE ∥ BC with AD = x, DB = x − 2, AE = x + 2 and EC = x − 1. Find x.", "x(x − 1) = (x − 2)(x + 2), so x^{2} − x = x^{2} − 4 and x = 4.", ["Equation", "x = 4"], "tq_bptx"),
  v("In △ABC, DE ∥ BC, AD = 3 cm, DB = 2 cm and DE = 6 cm. Find BC.", "△ADE ~ △ABC, so [DE|BC] = [AD|AB] = [3|5]. Hence BC = 10 cm.", ["[DE|BC] = [3|5]", "BC = 10 cm"], "tq_de"),
  v("Can △ABC ~ △EDF be written if ∠A = ∠D, ∠B = ∠E and ∠C = ∠F? Give the correct statement.", "No. The order of the letters must match the equal angles. The correct statement is △ABC ~ △DEF.", ["No, order is wrong", "△ABC ~ △DEF"]),
  v("△ABC ~ △DEF with DE = 2 AB. If BC = 8 cm, find EF.", "[AB|DE] = [BC|EF] = [1|2], so EF = 16 cm.", ["Ratio 1 : 2", "EF = 16 cm"]),
  // ── level 3 ──
  v("D is the mid-point of side AB of △ABC and DE ∥ BC meets AC at E. If AC = 9 cm and BC = 7 cm, find AE and DE.", "E is the mid-point of AC, so AE = 4.5 cm. △ADE ~ △ABC gives DE = 3.5 cm.", ["AE = 4.5 cm", "DE = 3.5 cm"]),
  v("In trapezium ABCD, AB ∥ DC, AB = 4 cm, AO = 3 cm and OC = 4.5 cm, where O is the point where the diagonals meet. Find CD.", "△AOB ~ △COD, so [AB|CD] = [AO|OC] = [3|4.5] = [2|3]. Hence CD = 6 cm.", ["[AB|CD] = [2|3]", "CD = 6 cm"], "tq_trap"),
  v("In △ABC, ∠ADC = ∠BAC, where D is on BC. If CD = 4 cm and CB = 9 cm, find CA.", "△ADC ~ △BAC gives CA^{2} = CB × CD = 36, so CA = 6 cm.", ["CA^{2} = CB × CD", "CA = 6 cm"], "tr_q26"),
  v("In right △ABC, ∠B = 90° and BD ⊥ AC. If AD = 4 cm and DC = 9 cm, find BD.", "△ADB ~ △BDC, so BD^{2} = AD × DC = 36 and BD = 6 cm.", ["BD^{2} = AD × DC", "BD = 6 cm"], "tq_right"),
  v("Altitudes AD and CE of △ABC meet at P. Show that △ABD ~ △CBE.", "∠ADB = ∠CEB = 90° and ∠B is common, so △ABD ~ △CBE by AA.", ["Two equal angles", "AA"], "tr_q20"),
  v("The corresponding medians of two similar triangles are 6 cm and 9 cm. If a side of the smaller triangle is 8 cm, find the corresponding side of the larger.", "Corresponding sides are in the ratio of the medians, [6|9] = [8|x], so x = 12 cm.", ["Ratio of medians", "12 cm"]),
  v("In △ABC, DE ∥ BC with AD = 2 cm, DB = 3 cm. Find the ratio DE : BC.", "△ADE ~ △ABC, so [DE|BC] = [AD|AB] = [2|5].", ["AB = 5 cm", "DE : BC = 2 : 5"]),
  v("Is it true that two isosceles triangles are always similar? Justify.", "No. One may have angles 40°, 70°, 70° and another 100°, 40°, 40°, so their angles are not equal.", ["No", "Example"]),
  v("In △ABC and △PQR, ∠A = ∠Q and ∠B = ∠R. Write the similarity in the correct order and the ratios.", "△ABC ~ △QRP, so [AB|QR] = [BC|RP] = [CA|PQ].", ["△ABC ~ △QRP", "Ratios"]),
  v("A lamp is 6 m above the ground. A man 1.5 m tall stands 9 m from the foot of the lamp-post. Find the length of his shadow.", "[9 + x|x] = [6|1.5] = 4, so 9 + x = 4x and x = 3 m.", ["Correct proportion", "3 m"]),
  v("In △ABC, P and Q are the mid-points of AB and AC and BC = 11 cm. Find PQ and state the reason.", "PQ ∥ BC by the converse of BPT, so △APQ ~ △ABC with ratio [1|2]. PQ = 5.5 cm.", ["PQ ∥ BC", "PQ = 5.5 cm"]),
  v("Two poles of heights 6 m and 12 m stand on level ground. The lines from the top of each to the foot of the other cross at P. Find the height of P.", "Using two pairs of similar triangles, height = [6 × 12|6 + 12] = 4 m.", ["[ab|a + b] from similar triangles", "4 m"], "tr_poles"),
];

export const TRI10_SHORT: ShortQuestion[] = [
  // ── level 1 ──
  s("In △ABC, DE ∥ BC meets AB at D and AC at E. If AD = 1.5 cm, DB = 3 cm and AE = 1 cm, find EC and AC.", "[1.5|3] = [1|EC], so EC = 2 cm and AC = AE + EC = 3 cm.", ["Correct proportion: 1 mark", "EC = 2 cm: 1 mark", "AC = 3 cm: 1 mark"]),
  s("E and F are points on the sides PQ and PR of △PQR with PE = 3.9 cm, EQ = 3 cm, PF = 3.6 cm and FR = 2.4 cm. State with reason whether EF ∥ QR.", "[PE|EQ] = 1.3 and [PF|FR] = 1.5. The ratios are unequal, so EF is not parallel to QR.", ["First ratio 1.3: 1 mark", "Second ratio 1.5: 1 mark", "Conclusion with reason: 1 mark"]),
  s("Prove that a line drawn through the mid-point of one side of a triangle parallel to another side bisects the third side.", "DE ∥ BC gives [AD|DB] = [AE|EC]. AD = DB, so [AE|EC] = 1 and AE = EC.", ["Using BPT: 1 mark", "AD = DB: 1 mark", "AE = EC: 1 mark"], "tr_ex1"),
  s("In the figure, LM ∥ CB and LN ∥ CD. Prove that [AM|AB] = [AN|AD].", "In △ABC, [AM|AB] = [AL|AC]. In △ADC, [AN|AD] = [AL|AC]. Hence [AM|AB] = [AN|AD].", ["First ratio: 1 mark", "Second ratio: 1 mark", "Conclusion: 1 mark"], "tr_q6"),
  s("In the figure, DE ∥ AC and DF ∥ AE. Prove that [BF|FE] = [BE|EC].", "In △ABC, [BD|DA] = [BE|EC]. In △ABE, [BD|DA] = [BF|FE]. Hence [BF|FE] = [BE|EC].", ["BPT in △ABC: 1 mark", "BPT in △ABE: 1 mark", "Conclusion: 1 mark"], "tr_q7"),
  s("△ODC ~ △OBA, ∠BOC = 125° and ∠CDO = 70°. Find ∠DOC, ∠DCO and ∠OAB.", "∠DOC = 55°, ∠DCO = 180° − 70° − 55° = 55°, and ∠OAB = ∠OCD = 55°.", ["∠DOC = 55°: 1 mark", "∠DCO = 55°: 1 mark", "∠OAB = 55°: 1 mark"], "tr_q15"),
  // ── level 2 ──
  s("A girl 90 cm tall walks away from the base of a lamp-post 3.6 m high at 1.2 m per second. Find the length of her shadow after 4 seconds.", "BD = 4.8 m. △ABE ~ △CDE gives [4.8 + x|x] = [3.6|0.9], so x = 1.6 m.", ["Distance 4.8 m: 1 mark", "Similarity and proportion: 1 mark", "Shadow 1.6 m: 1 mark"], "tr_lamp"),
  s("In the figure, OA · OB = OC · OD. Show that ∠A = ∠C and ∠B = ∠D.", "[OA|OC] = [OD|OB] and ∠AOD = ∠COB, so △AOD ~ △COB by SAS. Hence the corresponding angles are equal.", ["Proportion: 1 mark", "SAS similarity: 1 mark", "Equal angles: 1 mark"], "tr_ex6"),
  s("In the figure, DE ∥ OQ and DF ∥ OR. Show that EF ∥ QR.", "[PE|EQ] = [PD|DO] and [PF|FR] = [PD|DO], so [PE|EQ] = [PF|FR]. By the converse of BPT, EF ∥ QR.", ["Two ratios from BPT: 1 mark", "Equating them: 1 mark", "Converse of BPT: 1 mark"], "tr_q8"),
  s("E is a point on side AD produced of a parallelogram ABCD and BE cuts CD at F. Show that △ABE ~ △CFB.", "∠A = ∠C as opposite angles, and ∠AEB = ∠CBF as alternate angles. So △ABE ~ △CFB by AA.", ["∠A = ∠C: 1 mark", "∠AEB = ∠CBF: 1 mark", "AA similarity: 1 mark"], "tr_q21"),
  s("In △ABC, D is a point on BC with ∠ADC = ∠BAC. Show that CA^{2} = CB · CD.", "△ADC ~ △BAC by AA, so [CA|CB] = [CD|CA], which gives CA^{2} = CB · CD.", ["Two equal angles: 1 mark", "Ratio of sides: 1 mark", "Result: 1 mark"], "tr_q26"),
  s("E is on side CB produced of an isosceles △ABC with AB = AC. If AD ⊥ BC and EF ⊥ AC, prove that △ABD ~ △ECF.", "∠ABD = ∠ECF since AB = AC, and ∠ADB = ∠EFC = 90°. So △ABD ~ △ECF by AA.", ["Base angles equal: 1 mark", "Right angles: 1 mark", "AA similarity: 1 mark"], "tr_q24"),
  s("Diagonals of a quadrilateral ABCD meet at O with AO = 3, OC = 5, BO = 6 and OD = 10 units. Show that ABCD is a trapezium.", "[AO|OC] = [3|5] and [BO|OD] = [6|10] = [3|5], with ∠AOB = ∠COD. So △AOB ~ △COD, ∠OAB = ∠OCD and AB ∥ DC.", ["Equal ratios: 1 mark", "Similar triangles: 1 mark", "Alternate angles give AB ∥ DC: 1 mark"]),
  // ── level 3 ──
  s("CD and GH are bisectors of ∠ACB and ∠EGF with D on AB and H on FE. If △ABC ~ △FEG, show that [CD|GH] = [AC|FG].", "∠A = ∠F and ∠ACB = ∠FGE, so ∠ACD = ∠FGH. △DCA ~ △HGF by AA, hence [CD|GH] = [AC|FG].", ["Equal half angles: 1 mark", "△DCA ~ △HGF: 1 mark", "Ratio: 1 mark"], "tr_q23"),
  s("In △ABC, ∠B = 90° and BD ⊥ AC. Prove that AB^{2} = AD · AC.", "In △ADB and △ABC, ∠A is common and ∠ADB = ∠ABC = 90°. So △ADB ~ △ABC and [AD|AB] = [AB|AC], giving AB^{2} = AD · AC.", ["Two equal angles: 1 mark", "Ratio: 1 mark", "Result: 1 mark"], "tr_altitude"),
  s("Sides AB, BC and median AD of △ABC are proportional to sides PQ, QR and median PM of △PQR. Show that △ABC ~ △PQR.", "[AB|PQ] = [BD|QM] = [AD|PM], so △ABD ~ △PQM by SSS and ∠B = ∠Q. With [AB|PQ] = [BC|QR], △ABC ~ △PQR by SAS.", ["Halving BC and QR: 1 mark", "△ABD ~ △PQM: 1 mark", "SAS for the whole: 1 mark"], "tr_q25"),
  s("Prove that the diagonals of a trapezium divide each other in the same ratio.", "With AB ∥ DC, △AOB ~ △COD by AA, so [AO|CO] = [BO|DO].", ["Alternate angles equal: 1 mark", "△AOB ~ △COD: 1 mark", "Ratio: 1 mark"], "tr_q16"),
  s("A boy 1.5 m tall sees the top of a building in a mirror lying on the ground. He is 2 m from the mirror and the mirror is 24 m from the building. Find the height of the building.", "The two angles at the mirror are equal and both stand at 90°, so the triangles are similar. [h|1.5] = [24|2], so h = 18 m.", ["Two pairs of equal angles: 1 mark", "Proportion: 1 mark", "18 m: 1 mark"], "tq_mirror"),
  s("The bisector of ∠A of △ABC meets BC at D. If AB = 6 cm, AC = 9 cm and BC = 10 cm, find BD and DC.", "[BD|DC] = [AB|AC] = [2|3]. So BD = 4 cm and DC = 6 cm.", ["[BD|DC] = [2|3]: 1 mark", "BD = 4 cm: 1 mark", "DC = 6 cm: 1 mark"], "tr_bisector"),
  s("ABCD is a trapezium with AB ∥ DC, and E and F are on AD and BC with EF ∥ AB. If AE = x, ED = x − 3, BF = x + 5 and FC = x, find x.", "[AE|ED] = [BF|FC] gives x^{2} = (x + 5)(x − 3) = x^{2} + 2x − 15, so x = 7.5.", ["Property of the trapezium: 1 mark", "Equation: 1 mark", "x = 7.5: 1 mark"], "tr_trapezium"),
];
