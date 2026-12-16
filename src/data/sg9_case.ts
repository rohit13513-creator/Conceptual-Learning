import type { CompetencyQuestion } from "../types-custom";

// Class IX Maths, Predicting What Comes Next: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three
// questions of 1, 1 and 2 marks, so each carries 4 marks. A fraction is written ⟦top¦bottom⟧.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, marks, answer, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const SG9_COMPETENCY: CompetencyQuestion[] = [
  C("Dot patterns", "Riya arranges dots in triangles: 1, 3, 6, 10, ... dots.", [
    q("What are these numbers called?", "Triangular numbers.", 1),
    q("How many dots are in the 6th triangle?", "21 dots.", 1),
    q("How many dots are in the 10th triangle? Show the method.", "⟦10 × 11¦2⟧ = 55 dots, the sum 1 + 2 + ... + 10.", 2),
  ], "sg_tri"),
  C("Square tiles", "A floor designer makes squares of tiles with 1, 4, 9, 16, ... tiles.", [
    q("Write the nth term.", "n².", 1),
    q("How many tiles are in the 7th square?", "49.", 1),
    q("How many tiles are added to go from the 7th to the 8th square? Why?", "64 − 49 = 15 tiles, the 8th odd number, which forms the new L-shaped layer.", 2),
  ], "sg_tri"),
  C("Seat numbers", "In a hall the seat number in position n of a row is given by sₙ = 5n − 2.", [
    q("Find the first seat number.", "3.", 1),
    q("Which position has seat number 308?", "The 62nd position, since 5n − 2 = 308.", 1),
    q("Is there a seat numbered 471? Explain.", "No. 5n − 2 = 471 gives n = 94.6, which is not a natural number.", 2),
  ]),
  C("A growing pattern of squares", "A pattern has 1, 5, 9, 13 squares in stages 1 to 4.", [
    q("Find the common difference.", "4.", 1),
    q("Write the number of squares in stage n.", "4n − 3.", 1),
    q("Which stage has 77 squares and how many are in stage 25?", "Stage 20 has 77 (4n − 3 = 77). Stage 25 has 97.", 2),
  ], "sg_squares"),
  C("Taxi fare", "A taxi company charges a booking fee of 200 and 40 per km.", [
    q("Write the fare for 1 km.", "240.", 1),
    q("Write the rule for n km.", "tₙ = 200 + 40n.", 1),
    q("Find the fare for 10 km and the distance for a fare of 800.", "600 for 10 km; 200 + 40n = 800 gives n = 15 km.", 2),
  ]),
  C("Marbles in rows", "A child arranges marbles with 1 in the first row, 2 in the second, up to 25 in the 25th row.", [
    q("How many marbles are in the 25th row?", "25.", 1),
    q("State the formula for the total.", "⟦n(n + 1)¦2⟧.", 1),
    q("Find the total and the number in the last 10 rows.", "Total 325. Last 10 rows: 16 + ... + 25 = 325 − 120 = 205.", 2),
  ], "sg_reversal"),
  C("Salary", "Harish starts at an annual salary of 5,00,000 and gets an increment of 20,000 every year.", [
    q("What is the salary in the second year?", "5,20,000.", 1),
    q("What kind of progression is it?", "An AP with d = 20,000.", 1),
    q("In which year does it reach 7,00,000?", "500000 + 20000k = 700000 gives k = 10 increments, so in the 11th year.", 2),
  ]),
  C("An AP with 50 terms", "An AP has 50 terms; the 3rd term is 12 and the last is 106.", [
    q("Write the equation for the 3rd term.", "a + 2d = 12.", 1),
    q("Find d.", "a + 49d = 106 gives 47d = 94, so d = 2.", 1),
    q("Find a and the 29th term.", "a = 8 and t₂₉ = 8 + 28 × 2 = 64.", 2),
  ]),
  C("Multiples", "A teacher asks the class about three-digit multiples of 7.", [
    q("Write the smallest three-digit multiple of 7.", "105.", 1),
    q("Write the largest.", "994.", 1),
    q("How many are there?", "⟦994 − 105¦7⟧ + 1 = 128.", 2),
  ]),
  C("Temperature drop", "The temperature at 6 pm is 11°C and falls by 4°C every hour: 11, 7, 3, −1, ...", [
    q("What is d?", "−4.", 1),
    q("What is the temperature at the 5th reading?", "−5°C.", 1),
    q("Write tₙ and find when the temperature is −17°C.", "tₙ = 15 − 4n. −17 = 15 − 4n gives n = 8, the 8th reading.", 2),
  ]),
  C("Three numbers", "Three numbers in AP have a sum of 15 and a product of 80.", [
    q("Write them in terms of a and d.", "a − d, a, a + d.", 1),
    q("Find a.", "3a = 15, so a = 5.", 1),
    q("Find the numbers.", "5(25 − d²) = 80 gives d² = 9, so 2, 5, 8.", 2),
  ]),
  C("Bacteria", "A culture starts with 30 bacteria and doubles every hour.", [
    q("How many are there after 2 hours?", "120.", 1),
    q("How many after 4 hours?", "480.", 1),
    q("Write the number after n hours and say what kind of progression it is.", "30 × 2^{n}, a GP with r = 2.", 2),
  ]),
  C("Doubling squares", "A pattern of green squares has 3, 6, 12, 24 squares in stages 1 to 4.", [
    q("Find r.", "2.", 1),
    q("Write the nth term.", "3 × 2^{n−1}.", 1),
    q("How many squares are in stage 7 and in stage 10?", "Stage 7: 192. Stage 10: 3 × 512 = 1536.", 2),
  ], "sg_gpsquares"),
  C("A fading echo", "A sound echoes, each time ⟦3¦4⟧ as loud as before. It starts at 24 units.", [
    q("How loud is the first echo?", "18 units.", 1),
    q("What kind of progression is this?", "A GP with r = ⟦3¦4⟧.", 1),
    q("After how many echoes is it below 4 units?", "18, 13.5, 10.125, 7.59, 5.70, 4.27, 3.20: after the 7th echo.", 2),
  ], "sg_bounce"),
  C("A bouncing ball", "A ball is dropped from 80 m and rebounds to 60% of its previous height.", [
    q("Find the height after the first bounce.", "48 m.", 1),
    q("Find the height after the second bounce.", "28.8 m.", 1),
    q("What is the total distance travelled by the time it hits the ground the third time?", "80 + 2 × 48 + 2 × 28.8 = 233.6 m.", 2),
  ], "sg_bounce"),
  C("A carpet design", "A designer uses the Sierpiński carpet: from a square, nine small squares are made and the centre is removed, again and again.", [
    q("How many red squares are at stage 1?", "8.", 1),
    q("How many at stage 3?", "512.", 1),
    q("Write the red area at stage 2 and say what happens as the stages increase.", "⟦64¦81⟧ of the square; it gets closer and closer to 0.", 2),
  ], "sg_carpet"),
  C("The triangle fractal", "From an equilateral triangle the middle triangle is removed again and again.", [
    q("How many black triangles are at stage 2?", "9.", 1),
    q("Write the number at stage n.", "3^{n}.", 1),
    q("Find the black area at stage 3 if the first area is 64 cm².", "64 × (⟦3¦4⟧)³ = 64 × ⟦27¦64⟧ = 27 cm².", 2),
  ], "sg_sier"),
  C("A depreciating car", "A car bought for 6,00,000 loses 20% of its value every year.", [
    q("What is the common ratio?", "0.8.", 1),
    q("What is the value after 1 year?", "4,80,000.", 1),
    q("Find the value after 3 years.", "600000 × (0.8)^{3} = 3,07,200.", 2),
  ]),
  C("Fibonacci steps", "A child climbs stairs taking 1 or 2 steps at a time. The number of ways for 1, 2, 3, 4 stairs is 1, 2, 3, 5.", [
    q("What is this sequence called?", "The Virahanka-Fibonacci sequence.", 1),
    q("Write the rule.", "Each term is the sum of the two before it.", 1),
    q("How many ways are there for 7 stairs?", "1, 2, 3, 5, 8, 13, 21: there are 21 ways.", 2),
  ]),
  C("Equal ratios", "The 4th, 10th and 16th terms of a GP are x, y and z.", [
    q("Write x in terms of a and r.", "x = ar³.", 1),
    q("Write ⟦y¦x⟧.", "r^{6}.", 1),
    q("Show that x, y, z are in GP.", "⟦z¦y⟧ = r^{6} also, so ⟦y¦x⟧ = ⟦z¦y⟧ and y² = xz.", 2),
  ]),
];
