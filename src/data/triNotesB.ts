import type { CTopic } from "./carbonNotesTypes";
import { qn } from "./triNotesA";

// Class X Maths "Triangles", part 2: the questions on Thales theorem and its converse (NCERT Exercise 6.2).

export const TRI_B: CTopic[] = [
  {
    id: "tr8", category: "Thales theorem", title: "Questions 4 and 5", heading: "Finding Lengths and Checking Parallel Lines",
    sub: "Compare the two ratios.",
    blocks: [
      { t: "dia", id: "tr_q4" },
      qn(4, "DE ∥ BC in both triangles. Find EC in the first triangle and AD in the second triangle.",
        ["(i) [AD|DB] = [AE|EC], so [1.5|3] = [1|EC]. This gives EC = 2 cm.", "(ii) [AD|DB] = [AE|EC], so [AD|7.2] = [1.8|5.4].", "AD = [7.2 × 1.8|5.4] = 2.4 cm"], "EC = 2 cm and AD = 2.4 cm"),
      qn(5, "E and F are points on the sides PQ and PR of △PQR. State whether EF ∥ QR in each case. (i) PE = 3.9 cm, EQ = 3 cm, PF = 3.6 cm, FR = 2.4 cm (ii) PE = 4 cm, QE = 4.5 cm, PF = 8 cm, RF = 9 cm (iii) PQ = 1.28 cm, PR = 2.56 cm, PE = 0.18 cm, PF = 0.36 cm",
        ["(i) [PE|EQ] = [3.9|3] = 1.3 and [PF|FR] = [3.6|2.4] = 1.5. They are unequal.", "(ii) [4|4.5] = [8|9] and [PF|FR] = [8|9]. They are equal.", "(iii) EQ = 1.10 cm and FR = 2.20 cm. [0.18|1.10] = [9|55] and [0.36|2.20] = [9|55]. They are equal."], "(i) not parallel (ii) EF ∥ QR (iii) EF ∥ QR"),
    ],
  },
  {
    id: "tr9", category: "Thales theorem", title: "Questions 6 and 7", heading: "Using Theorem 1 Twice",
    sub: "Two triangles share one ratio.",
    blocks: [
      { t: "dia", id: "tr_q6" },
      qn(6, "In the figure, LM ∥ CB and LN ∥ CD. Prove that [AM|AB] = [AN|AD].",
        ["In △ABC, LM ∥ CB, so [AM|AB] = [AL|AC]", "In △ADC, LN ∥ CD, so [AN|AD] = [AL|AC]"], "[AM|AB] = [AN|AD]"),
      { t: "dia", id: "tr_q7" },
      qn(7, "In the figure, DE ∥ AC and DF ∥ AE. Prove that [BF|FE] = [BE|EC].",
        ["In △ABC, DE ∥ AC, so [BD|DA] = [BE|EC]", "In △ABE, DF ∥ AE, so [BD|DA] = [BF|FE]"], "[BF|FE] = [BE|EC]"),
    ],
  },
  {
    id: "tr10", category: "Thales theorem", title: "Questions 8 and 9", heading: "Proving Lines Parallel",
    sub: "Theorem 1 first, then Theorem 2.",
    blocks: [
      { t: "dia", id: "tr_q8" },
      qn(8, "In the figure, DE ∥ OQ and DF ∥ OR. Show that EF ∥ QR.",
        ["In △POQ, DE ∥ OQ, so [PE|EQ] = [PD|DO]", "In △POR, DF ∥ OR, so [PF|FR] = [PD|DO]", "So [PE|EQ] = [PF|FR] in △PQR."], "EF ∥ QR (Theorem 2)"),
      { t: "dia", id: "tr_q9" },
      qn(9, "A, B and C are points on OP, OQ and OR such that AB ∥ PQ and AC ∥ PR. Show that BC ∥ QR.",
        ["In △OPQ, AB ∥ PQ, so [OA|AP] = [OB|BQ]", "In △OPR, AC ∥ PR, so [OA|AP] = [OC|CR]", "So [OB|BQ] = [OC|CR] in △OQR."], "BC ∥ QR (Theorem 2)"),
    ],
  },
  {
    id: "tr11", category: "Thales theorem", title: "Questions 10 and 11: Mid-points", heading: "Two Results about Mid-points",
    sub: "Learn these: they are used again and again.",
    blocks: [
      qn(10, "Using Theorem 1, prove that a line drawn through the mid-point of one side of a triangle parallel to another side bisects the third side.",
        ["In △ABC, let D be the mid-point of AB, and let DE ∥ BC meet AC at E.", "By Theorem 1, [AD|DB] = [AE|EC]", "Since AD = DB, the left side is 1.", "So AE = EC"], "DE bisects AC"),
      qn(11, "Using Theorem 2, prove that the line joining the mid-points of any two sides of a triangle is parallel to the third side.",
        ["In △ABC, let D and E be the mid-points of AB and AC.", "Then [AD|DB] = 1 and [AE|EC] = 1, so the two ratios are equal."], "DE ∥ BC (Theorem 2)"),
      { t: "note", title: "Remember", s: "**Mid-point line:** joining two mid-points gives a line parallel to the third side. **The other way:** a parallel through one mid-point reaches the other mid-point." },
    ],
  },
  {
    id: "tr12", category: "Thales theorem", title: "Questions 12 and 13: Trapezium", heading: "The Diagonals of a Trapezium",
    sub: "They cut each other in the same ratio, and the converse is also true.",
    blocks: [
      { t: "dia", id: "tr_q12" },
      qn(12, "ABCD is a trapezium with AB ∥ DC. Its diagonals meet at O. Show that [AO|BO] = [CO|DO].",
        ["Through O draw EF ∥ DC (so also ∥ AB), meeting AD at E and BC at F.", "In △ADC, EO ∥ DC: [AE|ED] = [AO|OC]", "In △DAB, EO ∥ AB: [DE|EA] = [DO|OB], so [AE|ED] = [BO|OD]", "So [AO|OC] = [BO|OD]"], "[AO|BO] = [CO|DO]"),
      { t: "dia", id: "tr_q13" },
      qn(13, "The diagonals of a quadrilateral ABCD meet at O such that [AO|BO] = [CO|DO]. Show that ABCD is a trapezium.",
        ["Draw OE ∥ AB, meeting AD at E.", "In △DAB, EO ∥ AB: [AE|ED] = [BO|OD]", "Given [AO|BO] = [CO|DO], so [AO|OC] = [BO|OD] = [AE|ED]", "In △ADC, E and O divide AD and AC in the same ratio, so EO ∥ DC (Theorem 2)", "So AB ∥ EO ∥ DC"], "ABCD is a trapezium"),
    ],
  },
];
