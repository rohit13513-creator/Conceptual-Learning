import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./triNotesA";

// Class X Maths "Triangles", part 4: NCERT Exercise 6.3, important facts, practice examples, mind map and the
// Competition Corner. Question and example numbers follow the teacher's notes.

export const TRI_D: CTopic[] = [
  {
    id: "tr25", category: "Revision", title: "Important Facts", heading: "Important Facts to Remember",
    sub: "Results worth keeping in your head.",
    blocks: [
      { t: "ul", items: [
        "If DE ∥ BC in △ABC, then [AD|DB] = [AE|EC], [AD|AB] = [AE|AC] and [DB|AB] = [EC|AC].",
        "The line through the mid-point of one side, parallel to another side, bisects the third side.",
        "The diagonals of a trapezium divide each other in the same ratio. A quadrilateral whose diagonals do so is a trapezium.",
        "Two altitudes of a triangle make several pairs of similar right triangles.",
        "In similar triangles, the ratio of corresponding medians, altitudes and angle bisectors equals the ratio of corresponding sides.",
        "If ∠ADC = ∠BAC with D on BC, then CA^{2} = CB · CD.",
        "Objects and their shadows at the same time make similar triangles: ⟦height of object 1¦its shadow⟧ = ⟦height of object 2¦its shadow⟧.",
      ] },
    ],
  },
  {
    id: "tr28", category: "Revision", title: "Mind Map and Results", heading: "The Whole Chapter at a Glance",
    sub: "Revise this before a test.",
    blocks: [
      { t: "mindmap" },
      { t: "table", head: ["Result", "Statement"], rows: [
        ["Similar polygons", "Corresponding angles equal and sides proportional"],
        ["Thales theorem (BPT)", "DE ∥ BC gives [AD|DB] = [AE|EC]"],
        ["Converse of BPT", "[AD|DB] = [AE|EC] gives DE ∥ BC"],
        ["AAA or AA", "Two (or three) equal angles give similar triangles"],
        ["SSS", "[AB|DE] = [BC|EF] = [CA|FD] gives similar triangles"],
        ["SAS", "∠A = ∠D and [AB|DE] = [AC|DF] give similar triangles"],
        ["Medians of similar triangles", "[AD|PM] = [AB|PQ]"],
      ] },
    ],
  },
  {
    id: "tr29", category: "Competition Corner", title: "Competition Corner", heading: "Competition Corner",
    sub: "Quick results used in competitive exams.",
    blocks: [
      { t: "key", title: "Angle bisector theorem", s: "The bisector of ∠A in △ABC meets BC at D such that **[BD|DC] = [AB|AC]**." },
      { t: "dia", id: "tr_bisector" },
      ex(19, "In △ABC, AB = 6 cm, AC = 9 cm and the bisector of ∠A meets BC at D. If BC = 10 cm, find BD.", ["[BD|DC] = [6|9] = [2|3]", "Divide 10 in the ratio 2 : 3: BD = [2|5] × 10", "Check: DC = 6 and [4|6] = [2|3]"], "BD = 4 cm"),
      { t: "key", title: "The altitude of a right triangle", s: "In △ABC with ∠B = 90° and BD ⊥ AC: **AB^{2} = AD · AC**, **BC^{2} = CD · CA** and **BD^{2} = AD · DC**." },
      { t: "anim", id: "tr-altitude" },
      { t: "dia", id: "tr_altitude" },
      ex(20, "In right △ABC (∠B = 90°), BD ⊥ AC, AD = 4 cm and DC = 9 cm. Find BD.", ["BD^{2} = AD · DC = 36", "Check: AB^{2} = 16 + 36 = 52 = 4 × 13 = AD · AC"], "BD = 6 cm"),
      { t: "key", title: "Areas of similar triangles", s: "The ratio of the areas of two similar triangles is the **square of the ratio of their corresponding sides**." },
      ex(21, "Two similar triangles have sides in the ratio 3 : 5. The area of the smaller is 54 cm^{2}. Find the area of the larger.", ["The areas are in the ratio 9 : 25", "Area = 54 × [25|9]", "Check: [54|150] = [9|25]"], "150 cm^{2}"),
      { t: "key", title: "Two poles and their crossing lines", s: "Poles of heights a and b stand apart. The lines from the top of each to the foot of the other cross at height **[ab|a + b]**." },
      { t: "anim", id: "tr-poles" },
      { t: "dia", id: "tr_poles" },
      ex(22, "Poles of heights 6 m and 12 m stand some distance apart. Lines from the top of each to the foot of the other cross. Find the height of the crossing point.", ["Height = [ab|a + b] = [6 × 12|6 + 12] = [72|18]", "The answer does not depend on the distance between the poles."], "4 m"),
      { t: "key", title: "Mid-points of the slant sides of a trapezium", s: "The line joining them is **parallel to the parallel sides** and **equal to half their sum**." },
      { t: "dia", id: "tr_midline" },
      ex(23, "In trapezium ABCD, AB ∥ DC, AB = 10 cm and DC = 6 cm. Find the length of the segment joining the mid-points of AD and BC.", ["Half their sum: [10 + 6|2]", "Check: 8 lies between 6 and 10"], "8 cm"),
      ex(24, "A 1.8 m tall man stands 6 m from a lamp-post 4.5 m high. Find the length of his shadow.", ["[6 + x|x] = [4.5|1.8] = 2.5", "6 + x = 2.5x", "Check: [10|4] = 2.5"], "4 m"),
    ],
  },
];
