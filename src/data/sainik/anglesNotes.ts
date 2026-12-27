import type { CTopic } from "../carbonNotesTypes";
import { examples, practice } from "./build";
import { SK_ANGLES_EX as X } from "./anglesEx";

export const SK_ANGLES: CTopic[] = [
  {
    id: "ska1", category: "Basics", title: "What Is an Angle?", heading: "Two Arms and a Corner",
    sub: "Open a book slowly and watch the angle grow.",
    blocks: [
      { t: "key", title: "Ray", s: "A part of a line that starts at one point and goes on forever in **one direction**." },
      { t: "key", title: "Angle", s: "The figure formed by **two rays with a common starting point**. The rays are its **arms**; the common point is its **vertex**." },
      { t: "dia", id: "sk_angle" },
      { t: "p", s: "An angle is named with three letters, the **vertex letter in the middle**: ∠AOB or ∠BOA. It can also be called ∠O." },
      { t: "p", s: "The size of an angle is the **amount of turning** of one arm from the other. It does not depend on how long the arms are." },
      { t: "key", title: "Degree (°)", s: "The unit for measuring angles. One complete turn = **360°**." },
      { t: "key", title: "Protractor", s: "The instrument used to measure and draw angles. Place its centre on the vertex, put the base line along one arm, and read from the 0° on that arm." },
    ],
  },
  {
    id: "ska2", category: "Kinds", title: "Types of Angles", heading: "Seven Kinds of Angles",
    sub: "From zero to a full turn.",
    blocks: [
      { t: "anim", id: "sk-turning" },
      { t: "table", head: ["Type", "Measure", "Everyday example"], rows: [
        ["Zero angle", "0°", "Both hands of a clock at 12:00"],
        ["Acute angle", "more than 0°, less than 90°", "Clock hands at 1:00 (30°), tip of a pencil"],
        ["Right angle", "exactly 90°", "Corner of a page, clock at 3:00"],
        ["Obtuse angle", "more than 90°, less than 180°", "Clock hands at 4:00 (120°), an open laptop"],
        ["Straight angle", "exactly 180°", "Clock hands at 6:00, a straight line"],
        ["Reflex angle", "more than 180°, less than 360°", "The outer side of an acute or obtuse angle"],
        ["Complete angle", "exactly 360°", "One full turn of a wheel"],
      ] },
      { t: "key", title: "Reflex angle of an angle", s: "Every angle has an ‘outside’ angle: **reflex angle = 360° − the angle**. For 120°, it is 360° − 120° = 240°." },
    ],
  },
  {
    id: "ska3", category: "Kinds", title: "Turns and Directions", heading: "Turning Round",
    sub: "Face North and make a quarter turn.",
    blocks: [
      { t: "table", head: ["Turn", "¼ turn", "½ turn", "¾ turn", "Full turn"], rows: [["Angle", "90°", "180°", "270°", "360°"], ["Right angles", "1", "2", "3", "4"]] },
      { t: "p", s: "**Clockwise** is turning the way the hands of a clock move. **Anticlockwise** is the opposite way." },
      { t: "anim", id: "sk-compass" },
      { t: "ul", items: ["Facing North: a turn of 90° clockwise gives East, 180° gives South, 270° clockwise gives West.", "A turn of 270° clockwise is the same as 90° anticlockwise.", "A turn of more than 360° first completes a full turn: 450° = 360° + 90°."] },
    ],
  },
  {
    id: "ska4", category: "Pairs", title: "Pairs of Angles", heading: "Angles That Go Together",
    sub: "Two angles, taken together because of their sum or their position.",
    blocks: [
      { t: "dias", ids: ["sk_comp", "sk_linear", "sk_vert", "sk_point"] },
      { t: "table", head: ["Pair", "Rule", "Example"], rows: [
        ["Complementary angles", "Sum = 90°", "30° and 60°; complement of x = 90° − x"],
        ["Supplementary angles", "Sum = 180°", "110° and 70°; supplement of x = 180° − x"],
        ["Adjacent angles", "Common vertex and common arm, no overlap", "Two angles side by side"],
        ["Linear pair", "Adjacent angles on a straight line; sum = 180°", "65° and 115°"],
        ["Vertically opposite angles", "Formed when two lines cross; they are equal", "Opposite angles of an X shape"],
        ["Angles around a point", "Sum = 360°", "90° + 120° + 75° + 75°"],
      ] },
      { t: "note", title: "Do not mix them up", s: "**C**omplementary → **C**orner (90°). **S**upplementary → **S**traight line (180°). Only angles less than 90° have a complement." },
      ...examples(X, 1, 3),
    ],
  },
  {
    id: "ska5", category: "Shapes", title: "Angles in Shapes", heading: "Triangles and Four-sided Shapes",
    sub: "Tear off the three corners of a triangle and they make a straight line.",
    blocks: [
      { t: "key", title: "Triangle", s: "The three angles always add up to **180°**." },
      { t: "anim", id: "sk-trisum" },
      { t: "ul", items: ["All angles acute: **acute-angled** triangle.", "One right angle: **right-angled** triangle.", "One obtuse angle: **obtuse-angled** triangle.", "A triangle can have at most one right or obtuse angle."] },
      { t: "key", title: "Quadrilateral (4 sides)", s: "The four angles add up to **360°**. Every angle of a square or a rectangle is 90°." },
    ],
  },
  {
    id: "ska6", category: "Clock", title: "Angles on a Clock", heading: "The Hands of a Clock",
    sub: "What angle do the hands make at 2:30?",
    blocks: [
      { t: "key", title: "Clock face", s: "A full turn of 360° divided into 12 hour marks, so the gap between two hour marks = [360°|12] = **30°**." },
      { t: "ul", items: ["Minute hand: 360° in 60 minutes = **6° per minute**.", "Hour hand: 30° in 60 minutes = **½° per minute**.", "At exact hours: angle = number of hour gaps × 30°: at 3:00, 90°; at 4:00, 120°; at 6:00, 180°."] },
      { t: "anim", id: "sk-hands" },
      { t: "key", title: "Formula for any time H : M", s: "The hour hand is at 30H + ½M degrees from 12 and the minute hand at 6M degrees. So **Angle = | 30H − 5.5M |**. If the answer is more than 180°, subtract it from 360° to get the smaller angle." },
      ...examples(X, 4, 5),
      { t: "h", s: "Important facts to remember" },
      { t: "ul", items: ["The middle letter in the name of an angle is always its vertex.", "An angle and its reflex angle add up to 360°.", "The bisectors of a linear pair are always at right angles.", "The minute hand gains 5.5° on the hour hand every minute.", "A triangle has angle sum 180°; a quadrilateral 360°.", "In 24 hours the hands are at a right angle 44 times, in a straight line (opposite) 22 times and together 22 times."] },
    ],
  },
  ...practice("ska", X, 6, 57),
  {
    id: "ska_map", category: "Mind map", title: "Mind Map", heading: "Types of Angles at a Glance", sub: "The whole topic on one page.",
    blocks: [{ t: "mindmap" }],
  },
  {
    id: "ska_cc", category: "Competition Corner", title: "Clocks and Polygons", heading: "Competition Corner: Clocks, Mirrors and Polygons",
    sub: "Harder questions for a high rank.",
    blocks: [
      { t: "key", title: "When do the hands meet?", s: "The minute hand gains **5.5°** every minute. At H o’clock it is 30H degrees behind, so the hands meet after [30H|5.5] = [60H|11] minutes." },
      { t: "key", title: "Mirror time", s: "The time seen in a mirror and the real time add up to **12:00** (or 11:60). For 3:20, the mirror shows 8:40." },
      { t: "key", title: "Angle sum of a polygon", s: "A polygon with n sides can be cut into (n − 2) triangles from one vertex, so its angle sum is **(n − 2) × 180°**." },
      { t: "p", s: "In a regular polygon all angles are equal, each = [(n − 2) × 180°|n]. The exterior angles of any polygon add up to 360°." },
      { t: "key", title: "Counting angles", s: "If n rays start from one point on one side of a line, every pair of rays forms an angle, so the number of angles is [n(n − 1)|2]." },
      ...examples(X, 58, 70),
    ],
  },
];
