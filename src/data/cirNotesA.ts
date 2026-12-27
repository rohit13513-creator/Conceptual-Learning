import type { CBlock, CTopic } from "./carbonNotesTypes";

// Class X Maths, Chapter 10 "Circles": notes from NCERT and the teacher's notes, part 1 (a circle and a line, tangent,
// number of tangents). [a|b] is drawn as a stacked fraction.

// A topic is explained first and its one or two examples come at its end. The textbook questions are in Solved NCERT.
export const ex = (q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: "Example", q, steps, ans });

export const CIR_A: CTopic[] = [
  {
    id: "ci1", category: "A circle and a line", title: "A Circle and a Line", heading: "Three Ways a Line Can Meet a Circle",
    sub: "How many points can a line and a circle share?",
    blocks: [
      { t: "key", title: "Circle", s: "The collection of all points in a plane which are at a **constant distance (radius)** from a **fixed point (centre)**." },
      { t: "dia", id: "ci_three" },
      { t: "key", title: "Non-intersecting line", s: "A line which has **no common point** with the circle." },
      { t: "key", title: "Secant", s: "A line which has **two common points** with the circle." },
      { t: "key", title: "Tangent", s: "A line which has **only one common point** with the circle." },
      { t: "h", s: "Move the line and watch the distance" },
      { t: "anim", id: "ci-three" },
      { t: "table", head: ["Distance d of the line from the centre", "Common points", "Name of the line"], rows: [
        ["d is greater than r", "0", "Non-intersecting line"],
        ["d is equal to r", "1", "Tangent"],
        ["d is less than r", "2", "Secant"],
      ] },
      { t: "p", s: "**For example:** the rope on both sides of a pulley over a well is like a tangent to the circle of the pulley." },
      { t: "note", title: "The word", s: "‘Tangent’ comes from the Latin word ‘tangere’, which means **to touch**. It was introduced by the Danish mathematician Thomas Fineke in 1583." },
      ex("A circle has radius 6 cm. How does a line at a distance of 4 cm from its centre meet the circle?", ["The distance 4 cm is less than the radius 6 cm.", "So the line cuts the circle at two points."], "It is a secant"),
    ],
  },
  {
    id: "ci2", category: "Tangent", title: "Tangent at a Point", heading: "Activity: a Wire Turning about a Point",
    sub: "How many tangents does a circle have at one point?",
    blocks: [
      { t: "act", title: "Rotating a wire about a point of a circle",
        steps: ["Attach a straight wire AB at a point P of a circular wire, so that it can turn about P in a plane.", "Turn AB gently about P and watch its other common point with the circle."],
        see: ["In most positions the wire meets the circle at P and at one more point.", "As the wire turns, this second point comes nearer to P.", "In exactly one position the wire meets the circle at P only."],
        why: ["So there is **only one tangent at a point** of a circle."] },
      { t: "anim", id: "ci-rotate" },
      { t: "dia", id: "ci_wire" },
      { t: "key", title: "Tangent as a special secant", s: "The tangent to a circle is a special case of the secant, when the **two end points of its chord coincide**." },
      { t: "key", title: "Point of contact", s: "The **common point** of a tangent and the circle. The tangent is said to **touch** the circle at this point." },
      ex("How many tangents can a circle have?", ["A circle has one tangent at every point of it.", "It has infinitely many points."], "Infinitely many"),
    ],
  },
  {
    id: "ci3", category: "Tangent", title: "Tangents Parallel to a Secant", heading: "Activity: Lines Parallel to a Secant",
    sub: "Slide a secant and see what happens to its chord.",
    blocks: [
      { t: "act", title: "Lines parallel to a secant",
        steps: ["On paper, draw a circle and a secant PQ.", "Draw many lines parallel to PQ on both sides of it."],
        see: ["The chords cut off by these lines become shorter and shorter.", "On each side, one line meets the circle in just one point."],
        why: ["There are **exactly two tangents parallel to a given secant**, one on each side."] },
      { t: "anim", id: "ci-parallel" },
      { t: "dia", id: "ci_parallel" },
      { t: "note", title: "Remember", s: "A circle can have **at most two tangents parallel to each other**. The distance between them is equal to the **diameter**." },
      ex("Two parallel tangents of a circle are 14 cm apart. Find its radius.", ["The distance between parallel tangents is the diameter.", "Radius = [14|2]"], "7 cm"),
    ],
  },
  {
    id: "ci4", category: "Theorem 1", title: "Tangent and Radius", heading: "Theorem 1: the Tangent is at 90° to the Radius",
    sub: "What angle does a rolling wheel make with the road?",
    blocks: [
      { t: "p", s: "Look at the wheel of a moving cycle. The road is a tangent to the wheel, and the spoke to the point touching the road looks upright." },
      { t: "anim", id: "ci-wheel" },
      { t: "key", title: "Theorem 1", s: "The **tangent** at any point of a circle is **perpendicular to the radius** through the point of contact." },
      { t: "dia", id: "ci_th1" },
      { t: "table", head: ["Part", "Statement"], rows: [
        ["Given", "A circle with centre O and a tangent XY at a point P"],
        ["To prove", "OP ⊥ XY"],
        ["Construction", "Take any point Q on XY other than P and join OQ"],
      ] },
      { t: "h", s: "Proof" },
      { t: "ol", items: [
        "Q must lie **outside** the circle. If Q were inside, XY would be a secant and not a tangent.",
        "So OQ is longer than the radius OP, that is, **OQ > OP**.",
        "This is true for every point of XY except P. So OP is the **shortest distance** from O to XY.",
        "The shortest segment from a point to a line is perpendicular to it. So **OP ⊥ XY**.",
      ] },
      { t: "anim", id: "ci-shortest" },
      { t: "h", s: "Two results from this theorem" },
      { t: "ul", items: ["At any point of a circle there is **one and only one** tangent.", "The line through the point of contact containing the radius is the **normal** to the circle at that point. It passes through the centre."] },
      { t: "key", title: "Right triangle of a tangent", s: "If d is the distance of an outside point from the centre, r the radius and t the length of the tangent, then **d^{2} = r^{2} + t^{2}**." },
      ex("A point is 17 cm from the centre of a circle of radius 8 cm. Find the length of the tangent from it.", ["The radius is at 90° to the tangent, so t^{2} = 17^{2} − 8^{2}", "t^{2} = 289 − 64 = 225"], "15 cm"),
    ],
  },
  {
    id: "ci5", category: "Number of tangents", title: "Tangents from a Point", heading: "How Many Tangents Pass through a Point?",
    sub: "Inside, on, or outside the circle.",
    blocks: [
      { t: "act", title: "Tangents through a point",
        steps: ["Draw a circle. Take a point P inside it and try to draw a tangent through P.", "Take P on the circle and draw tangents through it.", "Take P outside the circle and draw tangents through it."],
        see: ["Every line through an inside point cuts the circle twice.", "Through a point on the circle only one tangent can be drawn.", "From an outside point exactly two tangents can be drawn."],
        why: ["The number of tangents through a point is **0, 1 or 2**."] },
      { t: "anim", id: "ci-count" },
      { t: "dia", id: "ci_points" },
      { t: "table", head: ["Position of P", "Number of tangents through P"], rows: [["Inside the circle", "0"], ["On the circle", "1"], ["Outside the circle", "2"]] },
      { t: "key", title: "Length of the tangent", s: "The length of the segment of the tangent from the **external point P** to the **point of contact**." },
      ex("How many tangents pass through a point 5 cm from the centre of a circle of radius 7 cm?", ["5 cm is less than the radius, so the point is inside the circle.", "Every line through it cuts the circle twice."], "No tangent"),
    ],
  },
];
