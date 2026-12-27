import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./cirNotesA";

// Class X Maths "Circles", part 2: equal tangents and the results built on them.

export const CIR_B: CTopic[] = [
  {
    id: "ci6", category: "Theorem 2", title: "Equal Tangents", heading: "Theorem 2: Tangents from an Outside Point are Equal",
    sub: "Measure the two tangents. What do you find?",
    blocks: [
      { t: "anim", id: "ci-equal" },
      { t: "key", title: "Theorem 2", s: "The **lengths of tangents** drawn from an external point to a circle are **equal**." },
      { t: "dia", id: "ci_th2" },
      { t: "table", head: ["Part", "Statement"], rows: [
        ["Given", "A circle with centre O, an external point P and two tangents PQ and PR"],
        ["To prove", "PQ = PR"],
        ["Construction", "Join OP, OQ and OR"],
      ] },
      { t: "h", s: "Proof" },
      { t: "ol", items: [
        "∠OQP = ∠ORP = 90°, since the radius is perpendicular to the tangent (Theorem 1).",
        "In the right triangles OQP and ORP: OQ = OR (radii of the same circle) and OP = OP (common).",
        "So △OQP ≅ △ORP by **RHS**.",
        "Hence **PQ = PR** (CPCT).",
      ] },
      { t: "anim", id: "ci-fold" },
      { t: "h", s: "Proof by Pythagoras" },
      { t: "eq", lines: ["PQ^{2} = OP^{2} − OQ^{2}", "PQ^{2} = OP^{2} − OR^{2} = PR^{2}", "So PQ = PR"] },
      { t: "note", title: "One more result", s: "∠OPQ = ∠OPR. So **OP bisects ∠QPR**: the centre lies on the bisector of the angle between the two tangents." },
      ex("PA and PB are tangents to a circle from P. If PA = 3x − 1 cm and PB = x + 7 cm, find PA.", ["Tangents from P are equal: 3x − 1 = x + 7", "2x = 8, so x = 4", "Check: 3 × 4 − 1 = 11 and 4 + 7 = 11"], "11 cm"),
    ],
  },
  {
    id: "ci7", category: "Results on angles", title: "Angle between Two Tangents", heading: "The Angle between Two Tangents",
    sub: "How is it connected with the angle at the centre?",
    blocks: [
      { t: "anim", id: "ci-angle" },
      { t: "key", title: "Result", s: "The angle between the two tangents from an external point is **supplementary** to the angle which the segment joining the points of contact makes at the centre: **∠APB + ∠AOB = 180°**." },
      { t: "dia", id: "ci_suppl" },
      { t: "p", s: "**Why:** in the quadrilateral OAPB, ∠OAP = ∠OBP = 90°. The four angles add to 360°, so ∠APB + ∠AOB = 360° − 180° = 180°." },
      { t: "h", s: "The angle made with the chord" },
      { t: "p", s: "Two tangents TP and TQ are drawn from T. Then **∠PTQ = 2∠OPQ**." },
      { t: "dia", id: "ci_ex2" },
      { t: "ol", items: [
        "Let ∠PTQ = θ. TP = TQ, so △TPQ is isosceles and ∠TPQ = ∠TQP = [1|2](180° − θ) = 90° − [θ|2].",
        "∠OPT = 90° (Theorem 1).",
        "So ∠OPQ = 90° − ∠TPQ = [θ|2]. Hence ∠PTQ = 2∠OPQ.",
      ] },
      ex("Tangents PA and PB make ∠APB = 50°. Find ∠AOB and ∠OAB.", ["∠AOB = 180° − 50° = 130°", "OA = OB, so ∠OAB = [180° − 130°|2]"], "∠AOB = 130°, ∠OAB = 25°"),
    ],
  },
  {
    id: "ci8", category: "Results on lengths", title: "Concentric Circles", heading: "A Chord that Touches the Inner Circle",
    sub: "Where does the small circle touch it?",
    blocks: [
      { t: "anim", id: "ci-concentric" },
      { t: "key", title: "Result", s: "In two concentric circles, the chord of the larger circle which touches the smaller circle is **bisected at the point of contact**." },
      { t: "dia", id: "ci_conc" },
      { t: "ol", items: [
        "Let the chord AB of the larger circle touch the smaller circle at P. Join OP.",
        "AB is a tangent to the small circle and OP is its radius, so OP ⊥ AB (Theorem 1).",
        "AB is a chord of the large circle, and the perpendicular from the centre bisects a chord. So **AP = BP**.",
      ] },
      { t: "key", title: "Length of the chord", s: "If the radii are R and r, then **AB = 2√(R^{2} − r^{2})**." },
      ex("Two concentric circles have radii 17 cm and 8 cm. Find the chord of the larger circle which touches the smaller one.", ["Half the chord = √(17^{2} − 8^{2}) = √225 = 15 cm", "Chord = 2 × 15"], "30 cm"),
    ],
  },
  {
    id: "ci9", category: "Results on lengths", title: "Tangents at the Ends of a Chord", heading: "Where Do the Two Tangents Meet?",
    sub: "Tangents drawn at the two ends of a chord.",
    blocks: [
      { t: "p", s: "PQ is a chord of length 8 cm of a circle of radius 5 cm. The tangents at P and Q meet at T. We find TP." },
      { t: "dia", id: "ci_ex3" },
      { t: "ol", items: [
        "Join OT, meeting PQ at R. △TPQ is isosceles and TO bisects ∠PTQ, so OT ⊥ PQ and PR = RQ = 4 cm.",
        "In △OPR, OR = √(5^{2} − 4^{2}) = 3 cm.",
        "∠TPR + ∠RPO = 90° and ∠TPR + ∠PTR = 90°, so ∠RPO = ∠PTR.",
        "So △TRP ~ △PRO (AA), which gives [TP|PO] = [RP|RO].",
        "[TP|5] = [4|3], so TP = [20|3] cm.",
      ] },
      { t: "note", title: "Short way", s: "When the chord has length 2a, the radius is r and d = √(r^{2} − a^{2}) is its distance from the centre, then **TP = [a × r|d]**." },
      ex("A chord of length 16 cm is drawn in a circle of radius 10 cm. Find the length of the tangent from the meeting point of the tangents at its ends.", ["Half the chord = 8 cm and its distance from the centre = √(100 − 64) = 6 cm", "TP = [8 × 10|6]"], "[40|3] cm"),
    ],
  },
  {
    id: "ci10", category: "Shapes round a circle", title: "Quadrilateral round a Circle", heading: "A Quadrilateral that Surrounds a Circle",
    sub: "All four sides touch the circle.",
    blocks: [
      { t: "anim", id: "ci-quad" },
      { t: "key", title: "Result", s: "If a quadrilateral ABCD is drawn to circumscribe a circle, then **AB + CD = AD + BC**." },
      { t: "dia", id: "ci_quad" },
      { t: "ol", items: [
        "Let the circle touch AB, BC, CD and DA at P, Q, R and S.",
        "Tangents from a point are equal: AP = AS, BP = BQ, CR = CQ and DR = DS.",
        "Adding: (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ).",
        "So AB + CD = AD + BC.",
      ] },
      { t: "h", s: "A parallelogram round a circle" },
      { t: "p", s: "A **parallelogram** circumscribing a circle is a **rhombus**, because AB = CD and AD = BC give 2AB = 2BC." },
      { t: "dia", id: "ci_rhombus" },
      ex("A circle is inscribed in quadrilateral ABCD with AB = 9 cm, BC = 12 cm and CD = 8 cm. Find AD.", ["AB + CD = AD + BC", "9 + 8 = AD + 12"], "AD = 5 cm"),
    ],
  },
  {
    id: "ci11", category: "Shapes round a circle", title: "Triangle round a Circle", heading: "A Circle inside a Triangle",
    sub: "Three pairs of equal tangents.",
    blocks: [
      { t: "p", s: "If a circle touches all three sides of a triangle, each corner is an outside point with **two equal tangents**." },
      { t: "dia", id: "ci_incircle" },
      { t: "eq", lines: ["AF = AE = x,   BF = BD = y,   CD = CE = z", "x + y + z = s, where s is half the perimeter"] },
      { t: "key", title: "Tangent lengths", s: "From A, B and C the tangent lengths are **s − a, s − b and s − c**, where a, b, c are the sides opposite to A, B, C." },
      { t: "key", title: "Right triangle", s: "In a right triangle with legs p, q and hypotenuse h, the radius of the circle touching its sides is **r = [p + q − h|2]**." },
      { t: "dia", id: "ci_inradius" },
      ex("A circle touches the sides of △ABC with AB = 12 cm, BC = 8 cm and CA = 10 cm. Find the length of the tangent from A.", ["s = [12 + 8 + 10|2] = 15", "Tangent from A = s − BC = 15 − 8"], "7 cm"),
    ],
  },
];
