import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./cirNotesA";

// Class X Maths "Circles", part 3: important facts, mind map and the Competition Corner.

export const CIR_C: CTopic[] = [
  {
    id: "ci12", category: "Revision", title: "Important Facts", heading: "Important Facts to Remember",
    sub: "Results worth keeping in your head.",
    blocks: [
      { t: "ul", items: [
        "Radius, tangent length and distance from the centre form a right triangle: d^{2} = r^{2} + t^{2}.",
        "Tangents at the two ends of a diameter are parallel.",
        "The perpendicular to a tangent at its point of contact passes through the centre.",
        "A chord of the larger of two concentric circles touching the smaller one has length 2√(R^{2} − r^{2}).",
        "In a quadrilateral circumscribing a circle, AB + CD = AD + BC. A parallelogram circumscribing a circle is a rhombus.",
        "The angle between two tangents and the angle at the centre between the radii to the points of contact add up to 180°.",
        "For a triangle circumscribing a circle, the tangent lengths from the corners are s − a, s − b and s − c.",
      ] },
    ],
  },
  {
    id: "ci13", category: "Revision", title: "Mind Map and Results", heading: "The Whole Chapter at a Glance",
    sub: "Revise this before a test.",
    blocks: [
      { t: "mindmap" },
      { t: "table", head: ["Result", "Statement or formula"], rows: [
        ["Tangent and radius", "Radius ⊥ tangent at the point of contact"],
        ["Tangents from an external point", "PA = PB, and OP bisects ∠APB"],
        ["Tangent length", "t = √(d^{2} − r^{2})"],
        ["Angle relation", "∠APB + ∠AOB = 180°"],
        ["Quadrilateral round a circle", "AB + CD = AD + BC"],
        ["Chord of concentric circles", "2√(R^{2} − r^{2})"],
        ["Tangents through a point", "Inside 0, on the circle 1, outside 2"],
      ] },
    ],
  },
  {
    id: "ci14", category: "Competition Corner", title: "Competition Corner", heading: "Competition Corner",
    sub: "Results used in competitive exams. They are not part of the board syllabus.",
    blocks: [
      { t: "key", title: "Radius of the circle inside any triangle", s: "**r = [Area|s]**, where s is half the perimeter." },
      ex("Find the radius of the circle inside a triangle with sides 13 cm, 14 cm and 15 cm, whose area is 84 cm^{2}.", ["s = [13 + 14 + 15|2] = 21", "r = [84|21]"], "4 cm"),
      { t: "key", title: "Direct common tangent of two circles", s: "For radii R and r with centres d apart, its length is **√(d^{2} − (R − r)^{2})**." },
      { t: "anim", id: "ci-common" },
      { t: "dia", id: "ci_common" },
      { t: "key", title: "Transverse common tangent", s: "The common tangent which crosses between the two circles has length **√(d^{2} − (R + r)^{2})**." },
      ex("Two circles of radii 8 cm and 3 cm have their centres 13 cm apart. Find the length of a direct common tangent.", ["R − r = 5", "Length = √(13^{2} − 5^{2}) = √144"], "12 cm"),
      { t: "key", title: "Alternate segment theorem", s: "The angle between a tangent and a chord through the point of contact is **equal to the angle in the alternate segment**." },
      { t: "anim", id: "ci-alternate" },
      { t: "dia", id: "ci_alternate" },
      ex("A tangent at A and the chord AB make an angle of 40°. Find the angle which AB makes at a point C on the major arc.", ["The angle in the alternate segment equals the angle between tangent and chord."], "40°"),
    ],
  },
];
