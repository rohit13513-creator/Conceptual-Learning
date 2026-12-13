import type { NCERTSolvedQuestion } from "../types-custom";

// Solved textbook questions: Class VIII Maths (Ganita Prakash, Part I), Chapter "Quadrilaterals". The questions inside the text (in the order of
// the book) and the "Figure it Out" sets. No slash, division sign or em dash in any text.

let n = 0;
const Q = (questionNumber: string, question: string, given: Record<string, string>, formulaUsed: string, derivationSteps: string[], finalAnswer: string, conceptualTip?: string, diagram?: string): NCERTSolvedQuestion => ({
  id: ++n, questionNumber, question, given, formulaUsed, derivationSteps, finalAnswer, conceptualTip, diagram, grade: "8th",
});

export const QD8_NCERT_SOLVED: NCERTSolvedQuestion[] = [
  // ───────── four-sided figures ─────────
  Q("Think 1", "Figures (i), (ii) and (iii) are quadrilaterals, and the others are not. Why?", { "Idea": "A quadrilateral is a closed figure of four straight sides" }, "Four straight sides, closed",
    ["A quadrilateral has exactly four sides, all straight.", "A figure with more or fewer sides, a gap, or a curved side fails the test."], "The others have a different number of sides, are open, or have a curved side.", "Check: four sides? closed? all straight?", "qd_notquad"),
  Q("Think 2", "Are there other ways to define a rectangle?", { "Known": "Rectangle: all angles 90°" }, "Properties of a rectangle",
    ["A rectangle can be described by its diagonals: they are equal and bisect each other.", "Four right angles alone are also enough."], "Yes: a quadrilateral whose diagonals are equal and bisect each other is a rectangle.", "A shape can have more than one meaning that works.", "qd_rect"),
  // ───────── the carpenter's problem ─────────
  Q("Carpenter's problem 1", "A carpenter has two strips and a thread to make a rectangular frame. One strip is 8 cm. What is the length of the other diagonal?", { "One diagonal": "8 cm" }, "Diagonals of a rectangle are equal",
    ["AB = DC, ∠DAB = ∠ADC = 90° and AD = DA, so △DAB ≅ △ADC by SAS.", "So BD = AC."], "8 cm", "Congruent triangles give equal diagonals.", "qd_rect"),
  Q("Carpenter's problem 2", "Where should the two strips be joined to make the rectangle?", { "Idea": "Diagonals of a rectangle" }, "Diagonals of a rectangle bisect each other",
    ["∠AOB = ∠COD (vertically opposite) and ∠ABO = ∠CDO (both 90° − ∠OBC).", "AB = CD, so △AOB ≅ △COD by AAS, and OA = OC, OB = OD."], "At their midpoints, 4 cm from each end.", "Bisect means cut into two equal parts.", "qd_rect"),
  Q("Carpenter's problem 3", "What should the angle be between the two diagonals?", { "Idea": "Equal diagonals bisecting at angle x" }, "Isosceles triangles at the centre",
    ["Each half of the diagonals is equal, so △AOB and △AOD are isosceles.", "The base angles are 90° − ⟦x¦2⟧ and ⟦x¦2⟧, so each corner = 90°."], "Any angle works: the figure is a rectangle every time.", "Equal bisecting diagonals always make a rectangle.", "qd_equaldiag"),
  Q("Think 3", "Is it possible to construct a quadrilateral with three angles equal to 90° and the fourth angle not equal to 90°? Why not?", { "Three angles": "90° each" }, "Angle sum 360°",
    ["The fourth angle = 360° − (90° + 90° + 90°) = 90°."], "No, the fourth angle is forced to be 90°.", "Use the angle sum 360°.", "qd_anglesum"),
  Q("Think 4", "Can we define a rectangle as a quadrilateral in which all the angles are 90°?", { "Idea": "Deduction 4" }, "AAS congruence",
    ["Join BD. ∠ABD + ∠DBC = 90° and ∠DBC + ∠CDB = 90°, so ∠ABD = ∠CDB.", "With ∠BAD = ∠DCB = 90° and BD common, △BAD ≅ △DCB by AAS, so AD = CB and AB = DC."], "Yes. Four right angles already give equal opposite sides.", "The order of letters matters in congruence."),
  Q("Think 5", "Is it wrong to write △BAD ≅ △CDB? Why?", { "Correct": "△BAD ≅ △DCB" }, "Corresponding vertices in order",
    ["B matches D, A matches C and D matches B.", "△CDB would pair B with C, which is wrong."], "Yes, it is wrong, because the vertices are not written in matching order.", "Write the corresponding vertices in the same order."),
  Q("Think 6", "Are the opposite sides of a rectangle parallel?", { "Rectangle": "All angles 90°" }, "Co-interior angles add to 180°",
    ["AB is a transversal to AD and BC. ∠A + ∠B = 90° + 90° = 180°.", "Co-interior angles adding to 180° make AD ∥ BC, and in the same way AB ∥ DC."], "Yes, the opposite sides of a rectangle are parallel.", "Parallel lines have co-interior angles adding to 180°."),
  Q("Think 7", "A person from Kerala is both an Indian and a Malayali. How can you be both? Where does the set of squares lie among rectangles?", { "Idea": "Venn diagram" }, "Sets inside sets",
    ["The set of Malayalis lies inside the set of Indians, so a person can belong to both.", "Every square has all angles 90°, so the set of squares lies inside the set of rectangles."], "The squares lie inside the rectangles, so a square is a square and a rectangle.", "A smaller set can lie inside a bigger one.", "qd_venn"),
  Q("Deduction 5", "What should the angle formed by the diagonals be, if a rectangle is to be a square?", { "Square": "All sides equal" }, "SSS congruence",
    ["BA = BC, OA = OC and BO is common, so △BOA ≅ △BOC by SSS.", "∠BOA = ∠BOC and they form a linear pair, so each is 90°."], "The diagonals of a square meet at 90°.", "Equal bisecting diagonals at 90° give a square.", "qd_square"),
  // ───────── parallelogram ─────────
  Q("Think 8", "Is a rectangle a parallelogram?", { "Rectangle": "Opposite sides parallel" }, "Meaning of a parallelogram",
    ["A parallelogram has both pairs of opposite sides parallel.", "A rectangle has them parallel too."], "Yes, every rectangle is a parallelogram.", "Rectangle is a parallelogram with all angles 90°.", "qd_para"),
  Q("Deduction 6", "What can we say about the angles of a parallelogram PEAR with ∠P = x?", { "∠P": "x" }, "Co-interior angles add to 180°",
    ["PE ∥ RA with transversal PR gives ∠P + ∠R = 180°, so ∠R = 180° − x.", "PR ∥ EA gives ∠R + ∠A = 180°, so ∠A = x, and ∠E = 180° − x."], "Opposite angles are equal and adjacent angles add up to 180°.", "One angle fixes all four.", "qd_para"),
  Q("Deduction 7", "What can we say about the sides of a parallelogram ABCD?", { "Diagonal": "BD" }, "AAS congruence",
    ["∠A = ∠C, ∠ADB = ∠CBD (alternate angles) and BD is common.", "So △ABD ≅ △CDB by AAS, and AB = CD, AD = CB."], "The opposite sides of a parallelogram are equal.", "A diagonal splits it into congruent triangles.", "qd_para"),
  Q("Think 9", "Is it wrong to write △AOE ≅ △SOY in parallelogram EASY? Why?", { "Correct": "△AOE ≅ △YOS" }, "Corresponding vertices in order",
    ["A corresponds to Y, O to O and E to S.", "△SOY pairs A with S, which is wrong."], "Yes, it is wrong, because the vertices do not match in order. The correct statement is △AOE ≅ △YOS.", "Match the vertices carefully."),
  Q("Deduction 8", "What can we say about the diagonals of a parallelogram EASY? Do they intersect at a particular angle?", { "Diagonals": "AY and ES meeting at O" }, "ASA congruence",
    ["AE = SY, ∠EAO = ∠SYO and ∠AEO = ∠YSO (alternate angles).", "So △AOE ≅ △YOS by ASA, and OA = OY, OE = OS."], "The diagonals bisect each other. They need not meet at a particular angle, and need not be equal.", "Diagonals of a parallelogram only bisect each other.", "qd_paradiag"),
  // ───────── rhombus ─────────
  Q("Deduction 9", "What can we say about the angles in a rhombus ABCD made by the diagonal BD?", { "Rhombus": "All sides equal" }, "Isosceles triangles and SSS",
    ["AB = AD gives ∠ABD = ∠ADB, and CB = CD gives ∠CBD = ∠CDB.", "△ABD ≅ △CBD by SSS, so ∠ABD = ∠CBD and ∠ADB = ∠CDB."], "The four angles made by the diagonal at B and D are equal.", "Use it to find angles of a rhombus.", "qd_rhombus"),
  Q("Think 10", "Are the diagonals of a rhombus equal?", { "Example": "Rhombus with ∠A = 50°" }, "Diagonals of a rhombus",
    ["The diagonals bisect each other at 90°, but their lengths depend on the angle.", "In a rhombus with ∠A = 50° one diagonal is much longer than the other."], "No, the diagonals of a rhombus need not be equal (only in a square).", "Equal diagonals need a 90° corner."),
  Q("Deduction 10", "What is the angle between the diagonals of a rhombus?", { "Rhombus": "ABCD, diagonals meet at O" }, "SSS congruence",
    ["AB = CB, AO = CO and BO is common, so △AOB ≅ △COB by SSS.", "∠AOB = ∠COB form a linear pair, so each is 90°."], "The diagonals of a rhombus bisect each other at 90°.", "Perpendicular diagonals help find the side from the diagonals.", "qd_rhombus"),
  // ───────── Figure it Out: rectangles ─────────
  Q("Figure it Out (rectangles) 1", "Find all the other angles in rectangle ABCD with ∠BAC = 30° (diagonals meet at O) and rectangle PQRS with ∠QOR = 110°.", { "(i)": "∠BAC = 30°", "(ii)": "∠QOR = 110°" }, "Angles of rectangles",
    ["(i) ∠CAD = 60°, ∠ABD = 30°, ∠ADB = 60°, ∠BDC = 30°, ∠ACD = 30°, ∠ACB = 60°.", "(ii) ∠POS = 110°, ∠QOP = ∠ROS = 70°, ∠OQR = ∠ORQ = 35°, ∠OQP = ∠OPQ = ∠ORS = ∠OSR = 55°."], "The angles are listed in the steps.", "Use isosceles triangles at the centre.", "qd_rects67"),
  Q("Figure it Out (rectangles) 2", "Draw a quadrilateral whose diagonals are 8 cm, bisect each other and meet at (i) 30° (ii) 40° (iii) 90° (iv) 140°.", { "Diagonals": "8 cm each" }, "Equal bisecting diagonals",
    ["Draw AC = 8 cm and mark the midpoint O.", "Draw a line through O at the given angle to OC, and mark B and D with OB = OD = 4 cm. Join A, B, C, D."], "All four are rectangles; the one at 90° is a square.", "The angle only changes the shape of the rectangle."),
  Q("Figure it Out (rectangles) 3", "PL and AM are two perpendicular diameters of a circle with centre O. What is the figure APML?", { "Diameters": "PL and AM, perpendicular" }, "Equal diagonals bisecting at 90°",
    ["PL and AM are equal because they are diameters.", "They bisect each other at O and meet at 90°."], "APML is a square.", "A square hides in every circle with two perpendicular diameters."),
  Q("Figure it Out (rectangles) 4", "Without paper, how do we make an exact 90° using two sticks of equal length and a thread?", { "Sticks": "Equal length" }, "Equal bisecting diagonals",
    ["Cross the sticks so that their midpoints coincide.", "Pass the thread round all four ends. The diagonals are equal and bisect each other, so the figure is a rectangle."], "Each corner of the thread makes an exact 90°.", "A rectangle has four right angles."),
  Q("Figure it Out (rectangles) 5", "Can 'opposite sides parallel' be used as the meaning of a rectangle? Is every quadrilateral with opposite sides parallel and equal a rectangle?", { "Idea": "Slanted parallelogram" }, "Counter-example",
    ["A slanted parallelogram has opposite sides parallel and equal.", "Its angles are not 90°."], "No, this cannot be taken as the meaning of a rectangle.", "One counter-example is enough."),
  // ───────── Figure it Out: parallelogram and rhombus ─────────
  Q("Figure it Out (parallelogram) 1", "Find the remaining angles: (i) parallelogram PEAR with ∠P = 40° (ii) parallelogram PQRS with ∠P = 110° (iii) rhombus XWVU with ∠XVU = 30° (iv) rhombus OIEA with ∠OEA = 20°.", { "Figures": "(i) to (iv)" }, "Parallelogram and rhombus properties",
    ["(i) ∠E = 140°, ∠R = 140°, ∠A = 40°.", "(ii) ∠Q = 70°, ∠S = 70°, ∠R = 110°.", "(iii) ∠V = 60°, ∠X = 60°, ∠U = ∠W = 120°.", "(iv) ∠E = 40°, ∠O = 40°, ∠A = ∠I = 140°."], "The angles are listed in the steps.", "A diagonal of a rhombus bisects its angles."),
  Q("Figure it Out (parallelogram) 2", "Construct a parallelogram whose diagonals are 7 cm and 5 cm and meet at 140°.", { "Diagonals": "7 cm and 5 cm", "Angle": "140°" }, "Diagonals bisect each other",
    ["Draw AC = 7 cm and mark its midpoint O.", "Draw a line at 140° through O and mark B and D at 2.5 cm on opposite sides of O. Join A, B, C, D."], "ABCD is the required parallelogram.", "Half the diagonals are 3.5 cm and 2.5 cm."),
  Q("Figure it Out (parallelogram) 3", "Construct a rhombus whose diagonals are 4 cm and 5 cm.", { "Diagonals": "4 cm and 5 cm" }, "Diagonals meet at 90°",
    ["Draw AC = 5 cm and its perpendicular bisector, meeting AC at O.", "Mark B and D with OB = OD = 2 cm on opposite sides, and join A, B, C, D."], "ABCD is the required rhombus.", "The diagonals bisect each other at 90°."),
  // ───────── Figure it Out: kite, trapezium and the rest ─────────
  Q("Figure it Out (kite and trapezium) 1", "Find all the sides and the angles of the quadrilateral obtained by joining two equilateral triangles with sides 4 cm.", { "Triangles": "Equilateral, side 4 cm" }, "Angles of an equilateral triangle are 60°",
    ["All four outer sides are 4 cm, so the figure is a rhombus.", "Two corners are 60° and the two at the common side are 60° + 60° = 120°."], "A rhombus with sides 4 cm and angles 60°, 120°, 60°, 120°.", "A turned or mirror join of equilateral triangles is the same figure.", "qd_join"),
  Q("Figure it Out (kite and trapezium) 2", "Construct a kite whose diagonals are 6 cm and 8 cm.", { "Diagonals": "6 cm and 8 cm" }, "Diagonals of a kite",
    ["Draw PQ = 6 cm and its perpendicular bisector meeting PQ at T.", "Mark R and S on the bisector with RS = 8 cm, but with T not the midpoint of RS. Join PR, RQ, QS, SP."], "PRQS is the required kite.", "If T were the midpoint, the figure would be a rhombus.", "qd_kite"),
  Q("Figure it Out (kite and trapezium) 3", "Find the remaining angles: (i) a trapezium PQRS with PQ ∥ SR and bottom angles 105° and 135° (ii) an isosceles trapezium with an angle of 100°.", { "(i)": "105° and 135°", "(ii)": "100°" }, "Co-interior angles and base angles",
    ["(i) The top angles are 180° − 105° = 75° and 180° − 135° = 45°.", "(ii) In the isosceles trapezium the other base angle is 100°, and each angle at the other parallel side is 180° − 100° = 80°."], "(i) 75° and 45° (ii) 100°, 80°, 80°", "Check that the four angles add to 360°.", "qd_trap"),
  Q("Figure it Out (kite and trapezium) 4", "Draw a Venn diagram of parallelograms, kites, rhombuses, rectangles and squares. (i) Which quadrilateral is both a kite and a parallelogram? (ii) Can a quadrilateral be both a kite and a rectangle? (iii) Is every kite a rhombus?", { "Idea": "Venn diagram" }, "Sets inside sets",
    ["(i) All four sides become equal, so it is a rhombus.", "(ii) A rectangle with two equal adjacent sides is a square, so yes, a square.", "(iii) No. A kite with sides 3, 3, 5, 5 cm is not a rhombus, but every rhombus is a kite."], "(i) A rhombus (ii) A square (iii) No. A rhombus is a kite, but a kite need not be a rhombus.", "Draw the squares inside both the rectangles and the rhombuses.", "qd_venn"),
  Q("Figure it Out (kite and trapezium) 5", "PAIR and RODS are two rectangles. If ∠IRO = 30°, find ∠IOD.", { "∠IRO": "30°" }, "Angle sum of a triangle",
    ["In △RIO, ∠RIO = 90°, so ∠ROI = 180° − 90° − 30° = 60°.", "∠ROD = 90°, so ∠IOD = 90° − 60° = 30°."], "∠IOD = 30°", "Check the angles at O.", "qd_pairrods"),
  Q("Joining triangles 1", "Take two identical triangles with sides 8 cm, 8 cm and 6 cm. What quadrilaterals can be made by joining them along a common side?", { "Triangles": "8, 8, 6" }, "Mirror join and turned join",
    ["Along the 6 cm side: all four outer sides are 8 cm, a rhombus.", "Along an 8 cm side, mirror join: a kite with sides 8, 8, 6, 6.", "Along an 8 cm side, turned: a parallelogram with sides 8, 6, 8, 6."], "A rhombus, a kite and a parallelogram.", "Different common sides give different figures.", "qd_join"),
  Q("Joining triangles 2", "Take two identical scalene triangles with sides 6 cm, 9 cm and 12 cm. What quadrilaterals can be made?", { "Triangles": "6, 9, 12" }, "Mirror join and turned join",
    ["Each of the three sides can be the common side, with a mirror join or a turned join, so 6 figures.", "The three turned joins give parallelograms. The mirror join along 12 cm gives a kite with sides 9, 9, 6, 6.", "The mirror joins along 9 cm and 6 cm give concave (arrowhead) kites."], "3 parallelograms, 1 kite and 2 concave kites.", "A turned join always gives a parallelogram.", "qd_join"),
  Q("Which Quad?", "In the folding game, a sheet is folded in half, folded again, and a triangle is cut at the corner at the centre. What is the shape on opening?", { "Folds": "Two folds that become the diagonals" }, "Diagonals bisect at 90°",
    ["The two folds meet at 90° and bisect each other.", "So the shape is a rhombus. If equal lengths are cut along both folds, the diagonals are equal too, and it is a square."], "A rhombus (a square if equal lengths are cut along both folds).", "Fold lines are the diagonals of the shape."),
  Q("Property 1", "In trapezium PQRS with PQ ∥ SR, find the sum of ∠S and ∠P, and of ∠R and ∠Q.", { "Parallel sides": "PQ ∥ SR" }, "Co-interior angles",
    ["PS is a transversal of the parallel lines PQ and SR, so ∠S + ∠P = 180°.", "In the same way QR gives ∠R + ∠Q = 180°."], "Both sums are 180°.", "Use this to find the remaining angles of a trapezium.", "qd_trap"),
  Q("Property 2", "In an isosceles trapezium UVWX with XW ∥ UV, prove that ∠U = ∠V.", { "Given": "UX = VW" }, "RHS congruence",
    ["Draw XY and WZ perpendicular to UV. XWZY is a rectangle, so XY = WZ.", "UX = VW and ∠UYX = ∠VZW = 90°, so △UXY ≅ △VWZ by RHS, and ∠U = ∠V."], "The base angles are equal.", "The perpendiculars turn the trapezium into a rectangle and two triangles.", "qd_trap"),
];
