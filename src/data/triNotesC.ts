import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./triNotesA";

// Class X Maths "Triangles", part 3: the criteria for similarity (AAA, AA, SSS, SAS, RHS) and NCERT examples 4 to 8.

export const TRI_C: CTopic[] = [
  {
    id: "tr13", category: "Similarity criteria", title: "The Symbol and the Order", heading: "Writing Similarity Correctly",
    sub: "The order of the letters tells which corner goes with which.",
    blocks: [
      { t: "key", title: "The symbol ~", s: "**△ABC ~ △DEF** is read \"triangle ABC is similar to triangle DEF\". It means **A ↔ D, B ↔ E, C ↔ F**." },
      { t: "p", s: "So ∠A = ∠D, ∠B = ∠E, ∠C = ∠F and" },
      { t: "eq", lines: ["[AB|DE] = [BC|EF] = [CA|FD]"] },
      { t: "anim", id: "tr-order" },
      { t: "note", title: "The order of vertices matters", s: "For the same pair of triangles, **△BAC ~ △EDF is correct**, but **△ABC ~ △EDF is wrong**." },
      { t: "p", s: "Just as in congruence, **fewer conditions are enough** to prove that two triangles are similar." },
      { t: "act", title: "Which three conditions are enough?",
        steps: ["AAA: draw BC = 3 cm and EF = 5 cm with ∠B = ∠E = 60° and ∠C = ∠F = 40°. Let the arms meet at A and D.", "SSS: draw △ABC with AB = 3 cm, BC = 6 cm, CA = 8 cm and △DEF with DE = 4.5 cm, EF = 9 cm, FD = 12 cm.", "SAS: draw △ABC with AB = 2 cm, ∠A = 50°, AC = 4 cm and △DEF with DE = 3 cm, ∠D = 50°, DF = 6 cm."],
        see: ["First pair: [AB|DE] = [BC|EF] = [CA|FD] = 0.6", "Second pair: the angles come out equal.", "Third pair: ∠B = ∠E and ∠C = ∠F."],
        why: ["Equal angles, or proportional sides, or one equal angle with the sides around it proportional: each makes the triangles similar."] },
    ],
  },
  {
    id: "tr14", category: "Similarity criteria", title: "Theorem 3: AAA and AA", heading: "Theorem 3: AAA Similarity Criterion",
    sub: "Equal angles are enough.",
    blocks: [
      { t: "key", title: "Statement", s: "If in two triangles **corresponding angles are equal**, then their corresponding sides are in the same ratio and hence the two triangles are **similar**." },
      { t: "anim", id: "tr-aaa" },
      { t: "dia", id: "tr_aaa" },
      { t: "p", s: "**Given:** △ABC and △DEF with ∠A = ∠D, ∠B = ∠E and ∠C = ∠F." },
      { t: "p", s: "**To prove:** [AB|DE] = [BC|EF] = [AC|DF], so △ABC ~ △DEF." },
      { t: "p", s: "**Construction:** cut DP = AB on DE and DQ = AC on DF. Join PQ." },
      { t: "h", s: "Proof" },
      { t: "ul", items: ["△ABC ≅ △DPQ (SAS: AB = DP, ∠A = ∠D, AC = DQ)", "So ∠B = ∠DPQ. Since ∠B = ∠E, we get ∠DPQ = ∠E, and PQ ∥ EF (corresponding angles equal).", "By Theorem 1, [DP|PE] = [DQ|QF], which gives [DP|DE] = [DQ|DF], that is, [AB|DE] = [AC|DF].", "In the same way, [AB|DE] = [BC|EF]."] },
      { t: "eq", lines: ["[AB|DE] = [BC|EF] = [AC|DF], so △ABC ~ △DEF"] },
      { t: "key", title: "AA similarity criterion", s: "If **two angles** of one triangle are equal to two angles of another triangle, then the two triangles are **similar**." },
      { t: "p", s: "**Why:** the angles of a triangle add up to 180°, so the third angles are also equal." },
    ],
  },
  {
    id: "tr15", category: "Similarity criteria", title: "Theorem 4: SSS", heading: "Theorem 4: SSS Similarity Criterion",
    sub: "Proportional sides are enough.",
    blocks: [
      { t: "key", title: "Statement", s: "If in two triangles the **sides of one triangle are proportional** to the sides of the other, then their corresponding angles are equal and hence the two triangles are **similar**." },
      { t: "dia", id: "tr_sss" },
      { t: "p", s: "**Given:** △ABC and △DEF with [AB|DE] = [BC|EF] = [CA|FD] (less than 1)." },
      { t: "p", s: "**To prove:** ∠A = ∠D, ∠B = ∠E, ∠C = ∠F, so △ABC ~ △DEF." },
      { t: "p", s: "**Construction:** cut DP = AB on DE and DQ = AC on DF. Join PQ." },
      { t: "h", s: "Proof" },
      { t: "ul", items: ["[DP|DE] = [DQ|DF], so [DP|PE] = [DQ|QF] and PQ ∥ EF (Theorem 2).", "So ∠P = ∠E and ∠Q = ∠F, and △DPQ ~ △DEF (AAA). This gives [DP|DE] = [PQ|EF].", "Also [DP|DE] = [AB|DE] = [BC|EF], so PQ = BC.", "So △ABC ≅ △DPQ (SSS). Hence ∠A = ∠D, ∠B = ∠P = ∠E and ∠C = ∠Q = ∠F."] },
      { t: "eq", lines: ["△ABC ~ △DEF"] },
      { t: "note", title: "Only for triangles", s: "For triangles, one condition gives the other: equal angles give proportional sides, and proportional sides give equal angles. This is **not true for other polygons**." },
    ],
  },
  {
    id: "tr16", category: "Similarity criteria", title: "Theorem 5: SAS, and RHS", heading: "Theorem 5: SAS Similarity Criterion",
    sub: "One equal angle, with the two sides around it.",
    blocks: [
      { t: "key", title: "Statement", s: "If **one angle** of a triangle is equal to one angle of the other triangle and the **sides including these angles are proportional**, then the two triangles are **similar**." },
      { t: "dia", id: "tr_sas" },
      { t: "p", s: "**Given:** △ABC and △DEF with ∠A = ∠D and [AB|DE] = [AC|DF] (less than 1)." },
      { t: "p", s: "**To prove:** △ABC ~ △DEF" },
      { t: "p", s: "**Construction:** cut DP = AB on DE and DQ = AC on DF. Join PQ." },
      { t: "h", s: "Proof" },
      { t: "ul", items: ["[DP|DE] = [DQ|DF], so PQ ∥ EF (Theorem 2). Hence ∠P = ∠E and ∠Q = ∠F.", "△ABC ≅ △DPQ (SAS: AB = DP, ∠A = ∠D, AC = DQ), so ∠B = ∠P and ∠C = ∠Q.", "So ∠A = ∠D, ∠B = ∠E and ∠C = ∠F."] },
      { t: "eq", lines: ["△ABC ~ △DEF (AAA)"] },
      { t: "key", title: "RHS similarity criterion", s: "If the **hypotenuse and one side** of a right triangle are proportional to the hypotenuse and one side of another right triangle, the two triangles are **similar**." },
    ],
  },
  {
    id: "tr17", category: "Similarity criteria", title: "Solved Examples 4 to 6", heading: "Choosing the Right Criterion",
    sub: "Look for two angles, three sides, or an angle between two sides.",
    blocks: [
      { t: "dia", id: "tr_ex4" },
      ex(4, "If PQ ∥ RS, prove that △POQ ~ △SOR.", ["PQ ∥ RS, so ∠P = ∠S and ∠Q = ∠R (alternate angles)", "∠POQ = ∠SOR (vertically opposite angles)"], "△POQ ~ △SOR (AAA)"),
      { t: "dia", id: "tr_ex5" },
      ex(5, "Observe the figure and find ∠P.", ["[AB|RQ] = [3.8|7.6] = [1|2], [BC|QP] = [6|12] = [1|2], [CA|PR] = [3√3|6√3] = [1|2]", "So △ABC ~ △RQP (SSS), and ∠C = ∠P", "∠C = 180° − 80° − 60° = 40°"], "∠P = 40°"),
      { t: "dia", id: "tr_ex6" },
      ex(6, "In the figure, OA · OB = OC · OD. Show that ∠A = ∠C and ∠B = ∠D.", ["OA · OB = OC · OD gives [OA|OC] = [OD|OB]", "∠AOD = ∠COB (vertically opposite angles)", "So △AOD ~ △COB (SAS)"], "∠A = ∠C and ∠D = ∠B"),
    ],
  },
  {
    id: "tr18", category: "Similarity criteria", title: "Solved Examples 7 and 8", heading: "The Lamp-post and the Medians",
    sub: "Similar triangles at work.",
    blocks: [
      ex(7, "A girl of height 90 cm is walking away from the base of a lamp-post at a speed of 1.2 m/s. The lamp is 3.6 m above the ground. Find the length of her shadow after 4 seconds.",
        ["Let AB be the lamp-post, CD the girl and DE = x m her shadow.", "BD = 1.2 × 4 = 4.8 m", "∠B = ∠D = 90° and ∠E is common, so △ABE ~ △CDE (AA)", "[BE|DE] = [AB|CD], so [4.8 + x|x] = [3.6|0.9] = 4", "4.8 + x = 4x, so x = 1.6"], "Her shadow is 1.6 m long"),
      { t: "anim", id: "tr-lamp" },
      { t: "dia", id: "tr_lamp" },
      { t: "dia", id: "tr_ex8" },
      ex(8, "CM and RN are medians of △ABC and △PQR. If △ABC ~ △PQR, prove that (i) △AMC ~ △PNR (ii) [CM|RN] = [AB|PQ] (iii) △CMB ~ △RNQ.",
        ["△ABC ~ △PQR gives [AB|PQ] = [BC|QR] = [CA|RP], ∠A = ∠P and ∠B = ∠Q.", "(i) AB = 2AM and PQ = 2PN, so [AM|PN] = [CA|RP]. With ∠MAC = ∠NPR, △AMC ~ △PNR (SAS).", "(ii) From (i), [CM|RN] = [CA|RP] = [AB|PQ].", "(iii) [CM|RN] = [AB|PQ] = [2BM|2QN] = [BM|QN], and also [CM|RN] = [BC|QR].", "So [CM|RN] = [BM|QN] = [BC|QR]."], "△CMB ~ △RNQ (SSS)"),
    ],
  },
];
