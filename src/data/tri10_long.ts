import type { LongQuestion } from "../types-custom";
import { u } from "./tri10Util";

// Class X Maths, Triangles: 20 five-mark questions with parts, easiest first. Every marking scheme adds up to 5.

let a = 0;
const L = (question: string, markingScheme: string[], answerParts: [string, string][], diagram?: string): LongQuestion => ({
  id: ++a, question: u(question), markingScheme: markingScheme.map(u), answerParts: answerParts.map(([part, text]) => ({ part: u(part), text: u(text) })), diagram,
});

const PROOF_SCHEME = ["(a) Statement: 1 mark", "(a) Figure, given, to prove and construction: 1 mark", "(a) Proof: 2 marks", "(b) Use of the theorem: 1 mark"];
const BPT_STATE = "A line drawn parallel to one side of a triangle, meeting the other two sides in distinct points, divides these two sides in the same ratio.";
const BPT_GIVEN = "Given △ABC with DE ∥ BC, D on AB and E on AC. To prove [AD|DB] = [AE|EC]. Join BE and CD and draw DM ⊥ AC and EN ⊥ AB.";
const BPT_PROOF = "[ar(ADE)|ar(BDE)] = [AD|DB] and [ar(ADE)|ar(DEC)] = [AE|EC]. △BDE and △DEC are on the same base DE and between the same parallels, so their areas are equal. Hence [AD|DB] = [AE|EC].";

export const TRI10_LONG: LongQuestion[] = [
  L("(a) State and prove the Basic Proportionality Theorem. (b) In △ABC, DE ∥ BC with AD = 2 cm, DB = 3 cm and AE = 4 cm. Find EC.", PROOF_SCHEME,
    [["(a) Statement", BPT_STATE], ["(a) Given and construction", BPT_GIVEN], ["(a) Proof", BPT_PROOF], ["(b)", "[2|3] = [4|EC], so EC = 6 cm."]], "tr_bpt"),
  L("(a) State the two conditions for similar polygons. (b) Show by an example that each condition alone is not enough. (c) The sides of a quadrilateral are 4, 6, 8 and 10 cm. A similar quadrilateral has its shortest side 6 cm. Find its other sides.",
    ["(a) Two conditions: 1 mark", "(b) Two examples: 2 marks", "(c) Scale factor: 1 mark", "(c) Three sides: 1 mark"],
    [["(a)", "Corresponding angles equal and corresponding sides in the same ratio."], ["(b)", "A square and a rectangle have equal angles only. A square and a rhombus have proportional sides only."], ["(c) Scale factor", "[6|4] = [3|2]"], ["(c) Sides", "9 cm, 12 cm and 15 cm."]], "tr_notsimilar"),
  L("(a) State the converse of the Basic Proportionality Theorem. (b) D and E are on AB and AC of △ABC. State whether DE ∥ BC when (i) AD = 6, DB = 9, AE = 8, EC = 12 (ii) AD = 3, DB = 4, AE = 5, EC = 6.",
    ["(a) Statement: 1 mark", "(b)(i) Ratios and conclusion: 2 marks", "(b)(ii) Ratios and conclusion: 2 marks"],
    [["(a)", "If a line divides two sides of a triangle in the same ratio, it is parallel to the third side."], ["(b)(i)", "[6|9] = [2|3] and [8|12] = [2|3]. So DE ∥ BC."], ["(b)(ii)", "[3|4] and [5|6] are not equal. So DE is not parallel to BC."]]),
  L("A girl of height 90 cm walks away from a lamp-post of height 3.6 m at 1.2 m per second. (a) How far is she after 4 seconds? (b) Which two triangles are similar, and why? (c) Find the length of her shadow. (d) Find the length of her shadow after 6 seconds.",
    ["(a) Distance: 1 mark", "(b) Triangles with reason: 1 mark", "(c) Proportion and answer: 2 marks", "(d) Answer: 1 mark"],
    [["(a)", "1.2 × 4 = 4.8 m"], ["(b)", "△ABE ~ △CDE by AA: both have a right angle and ∠E is common."], ["(c)", "[4.8 + x|x] = 4, so x = 1.6 m."], ["(d)", "BD = 7.2 m, so [7.2 + x|x] = 4 and x = 2.4 m."]], "tr_lamp"),
  L("ABCD is a trapezium with AB ∥ DC. E and F are on AD and BC with EF ∥ AB. (a) Show that [AE|ED] = [BF|FC]. (b) If AE = 4 cm, ED = 6 cm and BC = 15 cm, find BF and FC.",
    ["(a) Construction: 1 mark", "(a) Using BPT twice: 2 marks", "(b) Proportion: 1 mark", "(b) Both lengths: 1 mark"],
    [["(a) Construction", "Join AC, meeting EF at G. EF ∥ DC, as both are parallel to AB."], ["(a) Proof", "In △ADC, [AE|ED] = [AG|GC]. In △CAB, [AG|GC] = [BF|FC]. Hence [AE|ED] = [BF|FC]."], ["(b) Proportion", "BF : FC = 4 : 6 = 2 : 3 and BF + FC = 15."], ["(b) Lengths", "BF = 6 cm and FC = 9 cm."]], "tr_trapezium"),
  L("(a) State the AA, SSS and SAS criteria of similarity. (b) △ABC has AB = 3.8 cm, BC = 6 cm, CA = 3√3 cm, ∠A = 80° and ∠B = 60°. △PQR has RQ = 7.6 cm, QP = 12 cm and PR = 6√3 cm. Find ∠P.",
    ["(a) Three criteria: 2 marks", "(b) Ratios of sides: 1 mark", "(b) Correct similarity: 1 mark", "(b) ∠P: 1 mark"],
    [["(a)", "AA: two pairs of equal angles. SSS: three pairs of sides proportional. SAS: one pair of equal angles with the including sides proportional."], ["(b) Ratios", "[AB|RQ] = [BC|QP] = [CA|PR] = [1|2]"], ["(b) Similarity", "△ABC ~ △RQP by SSS."], ["(b) ∠P", "∠P = ∠C = 180° − 80° − 60° = 40°."]], "tr_ex5"),
  L("D, E and F are the mid-points of the sides BC, CA and AB of △ABC. (a) Show that FE ∥ BC. (b) Show that △AFE ~ △ABC. (c) Show that △DEF ~ △ABC. (d) If the perimeter of △ABC is 24 cm, find that of △DEF.",
    ["(a) Parallel line: 1 mark", "(b) Similarity: 1 mark", "(c) Sides and similarity: 2 marks", "(d) Perimeter: 1 mark"],
    [["(a)", "F and E divide AB and AC in the ratio 1 : 1, so FE ∥ BC."], ["(b)", "∠AFE = ∠B and ∠A is common, so △AFE ~ △ABC."], ["(c)", "FE = [1|2] BC, FD = [1|2] CA and DE = [1|2] AB. The sides are proportional, so △DEF ~ △ABC (SSS)."], ["(d)", "Half of 24 cm, that is, 12 cm."]]),
  L("In △PQR, S is on PQ and T on PR with [PS|SQ] = [PT|TR] and ∠PST = ∠PRQ. (a) Show that ST ∥ QR. (b) Prove that △PQR is isosceles. (c) If ∠P = 50°, find the other two angles.",
    ["(a) Converse of BPT: 1 mark", "(b) Equal angles: 1 mark", "(b) Isosceles: 1 mark", "(c) Both angles: 2 marks"],
    [["(a)", "[PS|SQ] = [PT|TR], so ST ∥ QR."], ["(b) Angles", "∠PST = ∠PQR, so ∠PQR = ∠PRQ."], ["(b) Conclusion", "PQ = PR."], ["(c)", "∠Q = ∠R = [180° − 50°|2] = 65°."]], "tr_pst"),
  L("(a) Prove that the diagonals of a trapezium ABCD with AB ∥ DC divide each other in the same ratio. (b) If AB = 4 cm, AO = 3 cm and OC = 4.5 cm, find CD. (c) If BD = 10 cm, find BO.",
    ["(a) Similar triangles: 1 mark", "(a) Ratio: 1 mark", "(b) CD: 1 mark", "(c) Proportion and BO: 2 marks"],
    [["(a) Similarity", "∠OAB = ∠OCD and ∠OBA = ∠ODC, so △AOB ~ △COD."], ["(a) Ratio", "[AO|CO] = [BO|DO]."], ["(b)", "[4|CD] = [3|4.5], so CD = 6 cm."], ["(c)", "BO : OD = 2 : 3 and BO + OD = 10, so BO = 4 cm."]], "tq_trap"),
  L("(a) The diagonals of a quadrilateral ABCD meet at O with [AO|BO] = [CO|DO]. Show that ABCD is a trapezium. (b) If AO = 2x, OC = 3x, BO = 8 cm, find DO.",
    ["(a) Construction: 1 mark", "(a) Ratios from BPT: 1 mark", "(a) Converse and conclusion: 2 marks", "(b) DO: 1 mark"],
    [["(a) Construction", "Draw OE ∥ AB, meeting AD at E."], ["(a) Ratios", "[AE|ED] = [BO|OD] = [AO|OC]."], ["(a) Conclusion", "So EO ∥ DC, hence AB ∥ DC and ABCD is a trapezium."], ["(b)", "[2x|3x] = [8|DO], so DO = 12 cm."]], "tr_q13"),
  L("Altitudes AD and CE of △ABC intersect at P. Prove that (a) △AEP ~ △CDP (b) △ABD ~ △CBE (c) △AEP ~ △ADB (d) If AE = 4 cm, AP = 5 cm and CP = 10 cm, find CD.",
    ["(a) Proof: 1 mark", "(b) Proof: 1 mark", "(c) Proof: 1 mark", "(d) Proportion and answer: 2 marks"],
    [["(a)", "Right angles at E and D, and vertically opposite angles at P: AA."], ["(b)", "Right angles at D and E, and ∠B common: AA."], ["(c)", "Right angles at E and D, and ∠A common: AA."], ["(d)", "△AEP ~ △CDP gives [AE|CD] = [AP|CP], so [4|CD] = [5|10] and CD = 8 cm."]], "tr_q20"),
  L("(a) Prove the AAA criterion of similarity. (b) State why two angles are enough.",
    ["(a) Given, to prove and construction: 1 mark", "(a) Congruence: 1 mark", "(a) Parallel line: 1 mark", "(a) Proportion: 1 mark", "(b) Reason: 1 mark"],
    [["(a) Construction", "In △DEF cut DP = AB and DQ = AC and join PQ."], ["(a) Congruence", "△ABC ≅ △DPQ by SAS, so ∠DPQ = ∠B = ∠E."], ["(a) Parallel", "So PQ ∥ EF."], ["(a) Proportion", "By BPT, [AB|DE] = [AC|DF]; in the same way both equal [BC|EF]."], ["(b)", "The angles of a triangle add to 180°, so the third angles are then equal."]], "tr_aaa"),
  L("A vertical pole 6 m high casts a shadow 4 m long and at the same time a tower casts a shadow 28 m long. (a) Why are the two triangles similar? (b) Find the height of the tower. (c) How long is the shadow of a 1.5 m boy at that time? (d) If the pole's shadow later becomes 6 m, how long is the tower's shadow?",
    ["(a) Reason: 1 mark", "(b) Height: 2 marks", "(c) Shadow: 1 mark", "(d) Shadow: 1 mark"],
    [["(a)", "Both are vertical, and the rays of the sun make the same angle with the ground: AA."], ["(b)", "[h|6] = [28|4], so h = 42 m."], ["(c)", "[1.5|x] = [6|4], so x = 1 m."], ["(d)", "[42|y] = [6|6], so y = 42 m."]], "tr_shadows"),
  L("In right △ABC, ∠B = 90° and BD ⊥ AC. (a) Show that △ADB ~ △BDC. (b) Hence show that BD^{2} = AD · DC. (c) If AD = 4 cm and DC = 9 cm, find BD, AB and BC.",
    ["(a) Proof: 1 mark", "(b) Result: 1 mark", "(c) BD: 1 mark", "(c) AB and BC: 2 marks"],
    [["(a)", "∠ADB = ∠BDC = 90° and ∠ABD = ∠BCD, each being 90° − ∠A."], ["(b)", "[AD|BD] = [BD|DC], so BD^{2} = AD · DC."], ["(c) BD", "BD = √36 = 6 cm."], ["(c) AB, BC", "AB^{2} = AD · AC = 4 × 13 = 52, so AB = 2√13 cm. BC^{2} = 9 × 13 = 117, so BC = 3√13 cm."]], "tq_right"),
  L("CM and RN are medians of △ABC and △PQR and △ABC ~ △PQR. Prove that (a) △AMC ~ △PNR (b) [CM|RN] = [AB|PQ] (c) △CMB ~ △RNQ.",
    ["(a) Halves proportional: 1 mark", "(a) SAS: 1 mark", "(b) Ratio: 1 mark", "(c) Proof: 2 marks"],
    [["(a) Halves", "[AB|PQ] = [CA|RP] gives [AM|PN] = [CA|RP]."], ["(a) SAS", "∠A = ∠P, so △AMC ~ △PNR."], ["(b)", "[CM|RN] = [CA|RP] = [AB|PQ]."], ["(c)", "[CM|RN] = [BM|QN] = [BC|QR], so △CMB ~ △RNQ by SSS."]], "tr_ex8"),
  L("Sides AB and AC and median AD of △ABC are proportional to sides PQ and PR and median PM of △PQR. Show that △ABC ~ △PQR.",
    ["Construction: 1 mark", "Congruent triangles: 1 mark", "△AEC ~ △PNR: 1 mark", "Equal whole angles: 1 mark", "Conclusion by SAS: 1 mark"],
    [["Construction", "Produce AD to E with DE = AD and PM to N with MN = PM. Join CE and RN."], ["Congruence", "△ABD ≅ △ECD, so CE = AB. Similarly RN = PQ."], ["SSS", "[CE|RN] = [AC|PR] = [AE|PN], so △AEC ~ △PNR."], ["Angles", "∠CAE = ∠RPN and ∠BAE = ∠QPN, so ∠A = ∠P."], ["SAS", "[AB|PQ] = [AC|PR] and ∠A = ∠P, so △ABC ~ △PQR."]], "tr_q27"),
  L("(a) State and prove the SSS criterion of similarity. (b) Are triangles with sides 4, 5, 6 cm and 6, 7.5, 9 cm similar?",
    ["(a) Statement: 1 mark", "(a) Construction and PQ ∥ EF: 1 mark", "(a) Congruence and conclusion: 2 marks", "(b) Answer with reason: 1 mark"],
    [["(a) Statement", "If the sides of one triangle are proportional to the sides of another, the triangles are similar."], ["(a) Construction", "Cut DP = AB and DQ = AC. [DP|DE] = [DQ|DF], so PQ ∥ EF."], ["(a) Conclusion", "[PQ|EF] = [DP|DE] = [BC|EF], so PQ = BC, △ABC ≅ △DPQ and △ABC ~ △DEF."], ["(b)", "Yes. Each ratio is [2|3]."]], "tr_sss"),
  L("The bisector of ∠A of △ABC meets BC at D. (a) Draw CE ∥ DA meeting BA produced at E and show that AE = AC. (b) Hence prove that [BD|DC] = [AB|AC].",
    ["(a) Equal angles: 2 marks", "(a) AE = AC: 1 mark", "(b) BPT: 1 mark", "(b) Result: 1 mark"],
    [["(a) Angles", "CE ∥ DA gives ∠BAD = ∠AEC and ∠DAC = ∠ACE. AD bisects ∠A, so ∠AEC = ∠ACE."], ["(a) Sides", "Sides opposite equal angles are equal, so AE = AC."], ["(b) BPT", "In △BCE, DA ∥ CE, so [BD|DC] = [BA|AE]."], ["(b) Result", "Since AE = AC, [BD|DC] = [AB|AC]."]], "tr_bisector"),
  L("Two poles of heights a and b stand on level ground at a distance d apart. The lines from the top of each to the foot of the other meet at P, whose height is h. (a) Write two pairs of similar triangles. (b) Prove that h = [ab|a + b]. (c) Find h when a = 10 m and b = 15 m.",
    ["(a) Two pairs: 1 mark", "(b) Two proportions: 2 marks", "(b) Result: 1 mark", "(c) Value: 1 mark"],
    [["(a)", "The small triangle under P on each side is similar to the triangle formed by one pole, the ground and a line."], ["(b) Proportions", "If the foot of the height divides d into x and d − x, then [h|b] = [x|d] and [h|a] = [d − x|d]."], ["(b) Adding", "[h|a] + [h|b] = 1, so h = [ab|a + b]."], ["(c)", "h = [10 × 15|25] = 6 m."]], "tr_poles"),
  L("Prove that the line segment joining the mid-points of the non-parallel sides of a trapezium ABCD with AB ∥ DC is parallel to the parallel sides and equal to half of their sum.",
    ["Parallel line: 2 marks", "Two halves along a diagonal: 2 marks", "Sum: 1 mark"],
    [["Parallel", "Let E and F be the mid-points of AD and BC. Join AC, meeting at G the line through E parallel to AB. G is the mid-point of AC, and then GF ∥ AB, so E, G and F lie on one line parallel to AB and DC."], ["Halves", "In △ADC, EG = [1|2] DC. In △CAB, GF = [1|2] AB."], ["Sum", "EF = EG + GF = [1|2] (AB + DC)."]], "tr_midline"),
];
