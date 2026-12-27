import type { CompetencyQuestion } from "../types-custom";
import { u } from "./tri10Util";

// Class X Maths, Triangles: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three questions of 1, 1 and 2
// marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question: u(question), marks, answer: u(answer), explanation: explanation ? u(explanation) : undefined });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle: u(caseTitle), caseDescription: u(caseDescription), subQuestions, diagram,
});

export const TRI10_COMPETENCY: CompetencyQuestion[] = [
  C("The photo studio", "A photograph 10 cm wide and 15 cm long is enlarged so that its width becomes 16 cm. Nothing in the picture is stretched.",
    [q("Are the two photographs similar?", "Yes, they have the same shape.", 1), q("Write the scale factor of the new photograph to the old.", "[16|10] = [8|5]", 1), q("Find the new length, and the new length of a line that was 5 cm long.", "Length 24 cm, line 8 cm.", 2)]),
  C("The tile pattern", "A designer has square tiles, rhombus tiles that are not square, and rectangular tiles of unequal sides.",
    [q("Are any two of the square tiles similar?", "Yes, all squares are similar.", 1), q("Is a square tile similar to a rhombus tile?", "No, the angles are not equal.", 1), q("Is a square tile similar to a rectangular tile? Which condition fails?", "No. The sides are not in the same ratio.", 2)], "tr_notsimilar"),
  C("The pole and the tower", "On a sunny afternoon a 6 m pole casts a shadow 4 m long. A nearby tower casts a shadow 28 m long at the same time.",
    [q("Which criterion shows that the two triangles are similar?", "AA", 1), q("Write the ratio of the shadows.", "4 : 28 = 1 : 7", 1), q("Find the height of the tower.", "6 × 7 = 42 m", 2)], "tr_shadows"),
  C("The park path", "A triangular park ABC has a straight path DE parallel to the side BC. AD = 2 m, DB = 3 m and AE = 4 m, where D is on AB and E on AC.",
    [q("Which theorem connects these lengths?", "The Basic Proportionality Theorem.", 1), q("Find EC.", "6 m", 1), q("Find the ratio of the path DE to the side BC.", "[DE|BC] = [AD|AB] = [2|5]", 2)], "tq_bpt"),
  C("The street lamp", "A girl 90 cm tall walks away from a 3.6 m lamp-post at 1.2 m per second.",
    [q("How far has she walked in 4 seconds?", "4.8 m", 1), q("How many times as tall as the girl is the lamp-post?", "4 times", 1), q("Find the length of her shadow after 4 seconds.", "[4.8 + x|x] = 4, so x = 1.6 m.", 2)], "tr_lamp"),
  C("The bulb and the cardboard", "A bulb O throws the shadow of a cardboard quadrilateral ABCD, held parallel to a table, onto the table as A1B1C1D1. OA = 30 cm and OA1 = 75 cm.",
    [q("Are the cardboard and its shadow similar?", "Yes.", 1), q("Find the scale factor of the shadow.", "[75|30] = [5|2]", 1), q("If AB = 8 cm and the perimeter of ABCD is 40 cm, find A1B1 and the perimeter of the shadow.", "20 cm and 100 cm.", 2)]),
  C("The ladder shelf", "A ladder stand has two legs AB and AC. A shelf DE is fixed parallel to the floor BC. AB = AC = 150 cm, AD = 60 cm and BC = 100 cm.",
    [q("What is AE?", "60 cm", 1, "DE ∥ BC, so AD : AB = AE : AC."), q("Name the triangle similar to △ADE.", "△ABC", 1), q("Find the length of the shelf.", "[DE|100] = [60|150], so DE = 40 cm.", 2)]),
  C("The crossed sticks", "Two sticks AC and BD are tied at O so that AB is parallel to CD. AO = 3 cm, OC = 4.5 cm and AB = 4 cm.",
    [q("Name a pair of similar triangles.", "△AOB ~ △COD", 1), q("Which criterion is used?", "AA, using alternate angles.", 1), q("Find CD.", "[4|CD] = [3|4.5], so CD = 6 cm.", 2)], "tq_trap"),
  C("The mirror", "A boy 1.5 m tall sees the top of a building in a small mirror on the ground. He stands 2 m from the mirror, which is 24 m from the building.",
    [q("The two angles that the light makes with the ground at the mirror are:", "equal", 1), q("Which criterion makes the two triangles similar?", "AA", 1), q("Find the height of the building.", "[h|1.5] = [24|2], so h = 18 m.", 2)], "tq_mirror"),
  C("Across the river", "To find the width AB of a river, a student marks B opposite a tree A, walks 20 m along the bank to C, then 10 m more to D, and walks away from the river to E so that A, C and E are in one line. DE = 12 m.",
    [q("Which angles at C are equal?", "∠ACB = ∠ECD (vertically opposite).", 1), q("Name the similar triangles.", "△ABC ~ △EDC", 1), q("Find the width of the river.", "[AB|12] = [20|10], so AB = 24 m.", 2)], "tq_river"),
  C("The kite frame", "A kite maker fixes a stick PQ joining the mid-points of the sides AB and AC of a triangular frame ABC with BC = 60 cm and AB = 50 cm.",
    [q("Is PQ parallel to BC?", "Yes, by the converse of BPT.", 1), q("Find AP.", "25 cm", 1), q("Find PQ and the ratio of the perimeters of △APQ and △ABC.", "PQ = 30 cm and the ratio is 1 : 2.", 2)]),
  C("The model house", "An architect makes a model of a triangular roof with sides 8 cm, 10 cm and 12 cm. The longest side of the real roof is 6 m.",
    [q("Write the longest side of the real roof in cm.", "600 cm", 1), q("Find the scale factor of the roof to the model.", "[600|12] = 50", 1), q("Find the other two sides of the real roof.", "4 m and 5 m.", 2)]),
  C("The farmer's field", "A trapezium shaped field ABCD with AB ∥ DC has a water channel EF parallel to AB, with E on AD and F on BC. AE = 12 m, ED = 18 m and BC = 40 m.",
    [q("Write the relation between the parts of AD and BC.", "[AE|ED] = [BF|FC]", 1), q("Find BF : FC.", "2 : 3", 1), q("Find BF and FC.", "16 m and 24 m.", 2)], "tr_trapezium"),
  C("The six triangles", "A student draws pairs of triangles: one pair with sides 2, 2.5, 3 and 4, 5, 6; another with angles 70° and 80° in one and 80° and 30° in the other.",
    [q("Which criterion applies to the first pair?", "SSS", 1), q("Find the third angle of the first triangle of the second pair.", "30°", 1), q("Are the triangles of the second pair similar? Give a reason.", "Yes. The second triangle has angles 80°, 30° and 70°, so all angles match: AA.", 2)], "tr_six"),
  C("The hill road", "A road rises evenly along a hill. After 100 m along the road a car has risen 6 m.",
    [q("Which criterion shows that the triangles formed at different points of the road are similar?", "AA: a common angle and a right angle.", 1), q("How high is the car after 250 m along the road?", "15 m", 1), q("How far along the road must it go to rise 24 m, and how much farther is that than 250 m?", "400 m, which is 150 m farther.", 2)]),
  C("The two poles", "Two poles 6 m and 12 m high stand on level ground. Ropes run from the top of each pole to the foot of the other and cross at a point P.",
    [q("Write the height of P in terms of the pole heights a and b.", "[ab|a + b]", 1), q("Find the height of P.", "4 m", 1), q("If the poles are moved farther apart, what happens to the height of P? Find it for poles of 8 m and 24 m.", "It does not change with the distance. For 8 m and 24 m it is 6 m.", 2)], "tr_poles"),
  C("The roof support", "A right angled roof frame ABC has the right angle at B. A support BD is perpendicular to the base AC, with AD = 4 m and DC = 9 m.",
    [q("Name two triangles similar to △ABC.", "△ADB and △BDC", 1), q("Find BD.", "BD^{2} = 36, so BD = 6 m.", 1), q("Find AB and BC.", "AB = 2√13 m and BC = 3√13 m.", 2)], "tq_right"),
  C("The corner shelf", "In a triangle ABC, the bisector of ∠A meets BC at D. AB = 6 cm, AC = 9 cm and BC = 10 cm.",
    [q("Write the ratio BD : DC.", "2 : 3", 1), q("Find BD.", "4 cm", 1), q("If instead BD = 6 cm and DC = 8 cm with AB = 9 cm, find AC.", "[6|8] = [9|AC], so AC = 12 cm.", 2)], "tr_bisector"),
  C("The unknown length", "In △ABC, a line DE parallel to BC gives AD = x, DB = x − 2, AE = x + 2 and EC = x − 1.",
    [q("Write the equation in x.", "x(x − 1) = (x − 2)(x + 2)", 1), q("Find x.", "x = 4", 1), q("Find AB and AC.", "AB = 6 and AC = 9.", 2)], "tq_bptx"),
  C("The lamp and the man", "A man 1.8 m tall stands 6 m from a lamp-post 4.5 m high.",
    [q("Name the criterion for the two triangles.", "AA", 1), q("How many times as high as the man is the lamp?", "2.5 times", 1), q("Find the length of his shadow, and the length if he walks 3 m farther away.", "4 m, and then 6 m.", 2)]),
];
