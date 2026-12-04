import type { CompetencyQuestion } from "../types-custom";
import { u } from "./rn10Util";

// Class X Maths, Real Numbers: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three questions of 1, 1 and 2
// marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question: u(question), marks, answer: u(answer), explanation: explanation ? u(explanation) : undefined });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle: u(caseTitle), caseDescription: u(caseDescription), subQuestions, diagram,
});

export const RN10_COMPETENCY: CompetencyQuestion[] = [
  C("The factor tree", "A student breaks the number 32760 again and again until only primes remain.",
    [q("What is such a diagram called?", "A factor tree.", 1), q("Which is the largest prime found?", "13", 1), q("Write 32760 as a product of powers of primes.", "2^3 × 3^2 × 5 × 7 × 13", 2)], "rn_tree"),
  C("Running on the track", "Sonia takes 18 minutes and Ravi 12 minutes to go once round a sports field. They start together from the same point, in the same direction.",
    [q("Which is needed, HCF or LCM?", "LCM", 1), q("After how long do they meet again at the start?", "36 minutes", 1), q("How many rounds has each completed then?", "Sonia 2 rounds and Ravi 3 rounds.", 2)], "rn_track"),
  C("Ringing bells", "Three school bells ring at intervals of 6, 8 and 12 minutes. All ring together at 9:00 a.m.",
    [q("Find LCM (6, 8, 12).", "24", 1), q("When do they next ring together?", "9:24 a.m.", 1), q("How many times do they ring together from 9:00 a.m. to 11:00 a.m., both included?", "120 ÷ 24 = 5, so 6 times.", 2)]),
  C("Fruit boxes", "A fruit seller has 60 apples, 84 oranges and 108 mangoes. Each box holds only one kind and all boxes hold the same number.",
    [q("For the least number of boxes, should each box hold the most or the fewest fruits?", "The most.", 1), q("How many fruits go in a box?", "HCF (60, 84, 108) = 12", 1), q("Find the least number of boxes.", "5 + 7 + 9 = 21", 2)]),
  C("Army parade", "An army group of 616 members is to march behind a band of 32 members in the same number of columns.",
    [q("Write 616 as a product of primes.", "2^3 × 7 × 11", 1), q("Find the greatest number of columns.", "HCF (616, 32) = 8", 1), q("How many rows does each of the two groups form?", "616 ÷ 8 = 77 rows and 32 ÷ 8 = 4 rows.", 2)]),
  C("Prime cards", "Cards carry the primes in two numbers A and B. The picture shows which primes belong to A only, to both, and to B only.",
    [q("Find A.", "2 × 7 × 3 × 5 = 210", 1), q("Find B.", "3 × 5 × 11 = 165", 1), q("Find HCF (A, B) and LCM (A, B).", "HCF = 15 and LCM = 2310.", 2)], "rn_q_venn"),
  C("Gift packets", "A shopkeeper has 1001 pens and 910 pencils to be shared equally among students, with nothing left over.",
    [q("Write 1001 as a product of primes.", "7 × 11 × 13", 1), q("Find the greatest number of students.", "HCF = 91", 1), q("How many pens and pencils does each get?", "11 pens and 10 pencils.", 2)]),
  C("Oil tankers", "Two tankers hold 850 litres and 680 litres of oil. A container is needed that measures both an exact number of times.",
    [q("Write 850 as a product of primes.", "2 × 5^2 × 17", 1), q("Find the greatest capacity of the container.", "170 litres", 1), q("How many times is it filled to empty both tankers?", "5 + 4 = 9 times.", 2)]),
  C("Floor tiles", "A hall floor is 18 m 72 cm long and 13 m 20 cm wide. It is to be covered exactly with identical square tiles.",
    [q("Write the length and width in centimetres.", "1872 cm and 1320 cm", 1), q("Find the side of the largest tile.", "24 cm", 1), q("Find the least number of tiles.", "78 × 55 = 4290", 2)], "rn_tiles"),
  C("Bus depot", "Buses on three routes leave a depot every 15, 20 and 25 minutes. All three leave together at 6:00 a.m.",
    [q("Which is needed, HCF or LCM?", "LCM", 1), q("After how many minutes do they leave together again?", "300 minutes", 1), q("At what time is that, and how many buses of the first route have left after 6:00 a.m. by then?", "At 11:00 a.m.; 300 ÷ 15 = 20 buses.", 2)]),
  C("Traffic lights", "Lights at three crossings change after every 48 s, 72 s and 108 s. They change together at 7:00 a.m.",
    [q("Write 108 as a product of primes.", "2^2 × 3^3", 1), q("Find the LCM of the three times.", "432 s", 1), q("When do they next change together?", "At 7:07:12 a.m.", 2)]),
  C("Library friends", "Three friends visit a library every 4, 6 and 9 days. They meet there on a Monday.",
    [q("Find LCM (4, 6, 9).", "36", 1), q("How many weeks and days is that?", "5 weeks and 1 day.", 1), q("On which day do they next meet, and why?", "Tuesday, because 36 days is 1 day more than 5 full weeks.", 2)]),
  C("Gear wheels", "Two gear wheels have 24 and 36 teeth. A marked tooth of each is touching now.",
    [q("How many teeth pass before the marks meet again?", "LCM (24, 36) = 72", 1), q("How many turns does the smaller wheel make?", "3", 1), q("How many turns does the larger wheel make, and what is HCF (24, 36)?", "2 turns; HCF = 12.", 2)]),
  C("Wooden cubes", "A carpenter cuts a block of wood 60 cm × 48 cm × 36 cm into identical cubes, as large as possible, with no waste.",
    [q("Which is needed, HCF or LCM?", "HCF", 1), q("Find the side of each cube.", "12 cm", 1), q("Find the number of cubes.", "5 × 4 × 3 = 60", 2)]),
  C("Marching rows", "The students of a school can stand in rows of 6, 8 or 10 with no one left over.",
    [q("Find the least possible number of students.", "120", 1), q("Why is 120 not a perfect square?", "In 2^3 × 3 × 5 the powers are odd.", 1), q("Find the least such number that is a perfect square.", "120 × 30 = 3600", 2)]),
  C("Powers of six", "A teacher writes 6, 36, 216, 1296 and asks whether a power of 6 can ever end with the digit 0.",
    [q("Write 6^n as a product of powers of primes.", "2^n × 3^n", 1), q("Which prime is needed for a number to end in 0, besides 2?", "5", 1), q("Answer the teacher's question with a reason.", "No. By the uniqueness of prime factorisation, 6^n has no factor 5.", 2)]),
  C("Is it rational?", "Four numbers are written on a board: √16, √2 × √8, 3 + √5 and 22/7.",
    [q("Which of them is irrational?", "3 + √5", 1), q("Find the value of √2 × √8.", "4", 1), q("Given that √5 is irrational, why is 3 + √5 irrational?", "If 3 + √5 = a/b, then √5 = (a − 3b)/b would be rational, which is false.", 2)]),
  C("The proof on the board", "A student proves that √3 is irrational. The first line is: assume √3 = a/b, where a and b are coprime.",
    [q("What is this method called?", "Proof by contradiction.", 1), q("Which equation follows on squaring?", "3b^2 = a^2", 1), q("How does the contradiction arise?", "3 is found to divide both a and b, although they are coprime.", 2)], "rn_contra"),
  C("Remainder puzzle", "A number leaves remainder 5 when divided by 12, by 15 and by 20.",
    [q("Find LCM (12, 15, 20).", "60", 1), q("Find the smallest such number.", "65", 1), q("Find the next two such numbers.", "125 and 185", 2)]),
  C("Gardener's rows", "A gardener has 63 rose, 45 marigold and 36 lily plants. Every row has the same number of plants of only one kind.",
    [q("Which gives the most plants in a row, HCF or LCM?", "HCF", 1), q("How many plants are in each row?", "9", 1), q("Find the least number of rows.", "7 + 5 + 4 = 16", 2)]),
];
