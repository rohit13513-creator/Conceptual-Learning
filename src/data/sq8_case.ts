import type { CompetencyQuestion } from "../types-custom";
import { sq, cu, root, croot, pfs, mulBy, divBy, nFactors } from "./sq8Util";

// Class VIII Maths, A Square and a Cube: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, answer, marks, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const SQ8_COMPETENCY: CompetencyQuestion[] = [
  C("The Locker Puzzle", "Queen Ratnamanjuri's will holds a puzzle with 100 lockers and 100 people. Person k toggles every kth locker, starting with person 1 who opens all of them. At the end only some lockers remain open.",
    [q("How many times is locker 12 toggled?", "6 times", 1, "The factors of 12 are 1, 2, 3, 4, 6, 12."), q("Does locker 12 end open or closed?", "Closed", 1, "6 is even."), q("Which is the largest locker number that stays open, and why does it?", "Locker 100, because 100 = 10^{2} is a square and has an odd number of factors (9).", 2, "Only squares have an odd number of factors.")], "sq_locker"),
  C("The Tiled Hall", "A square hall is tiled with square tiles, 24 tiles along each side.",
    [q("How many tiles cover the floor?", `${sq(24)} tiles`, 1, "24 × 24 = 576."), q("The hall is made bigger by adding one tile to each side. How many tiles now cover it?", `${sq(25)} tiles`, 1, "25 × 25 = 625."), q("How many extra tiles are needed? Check using the odd number rule.", "49 extra tiles. The 25th odd number is 2 × 25 − 1 = 49.", 2, "625 − 576 = 49.")]),
  C("Sports Day Formation", "A school has 1000 students for a drill. They want to stand in a square formation with the same number of students in each row and in each column.",
    [q("How many students stand in the largest square formation?", "961 students (31 rows of 31)", 1, "31^{2} = 961 and 32^{2} = 1024."), q("How many students are left out?", "39 students", 1, "1000 − 961 = 39."), q("How many more students would be needed for the next larger square?", "24 more students (32^{2} = 1024)", 2, "1024 − 1000 = 24.")]),
  C("Farmer's Square Field", "A farmer has a square field of area 1764 square metres and wants to fence it at ₹15 per metre.",
    [q("Find the side of the field.", `${root(1764)} m`, 1, `1764 = ${pfs(1764)}.`), q("Find the length of fence needed.", `${4 * root(1764)} m`, 1, "Perimeter = 4 × 42."), q("Find the cost of fencing.", `₹${4 * root(1764) * 15}`, 2, "168 × 15 = 2520.")]),
  C("Odd Number Sums", "Seema notices that 1 = 1^{2}, 1 + 3 = 2^{2}, 1 + 3 + 5 = 3^{2}. She wants to use this to find sums quickly.",
    [q("What is 1 + 3 + 5 + ... + 29 (the first 15 odd numbers)?", `${sq(15)}`, 1, "15^{2} = 225."), q("What is the 40th odd number?", "79", 1, "2 × 40 − 1 = 79."), q("Find 21 + 23 + 25 + ... + 39.", "300", 2, "The first 20 odd numbers give 400 and the first 10 give 100; 400 − 100 = 300.")], "sq_lshape"),
  C("Between Two Squares", "Ravi lists the natural numbers between 4^{2} = 16 and 5^{2} = 25 and counts 8 of them.",
    [q("How many numbers lie between 9^{2} and 10^{2}?", "18", 1, "2 × 9 = 18."), q("State the rule for n^{2} and (n + 1)^{2}.", "There are 2n numbers between them.", 1, "(n + 1)^{2} − n^{2} − 1 = 2n."), q("How many numbers lie between 50^{2} and 51^{2}, and what are the end values?", "100 numbers; 50^{2} = 2500 and 51^{2} = 2601, so 2501 to 2600.", 2, "2 × 50 = 100.")], "sq_between"),
  C("Dots and Triangles", "Meera arranges dots in triangles of 1, 3, 6, 10 and 15 dots. She puts two triangles of neighbouring sizes together.",
    [q("What is the next triangular number after 15?", "21", 1, "Add 6 to 15."), q("What do 10 and 15 make together?", "25, a square (5^{2})", 1, "10 + 15 = 25."), q("Which two consecutive triangular numbers add up to 100?", "45 and 55", 2, "The 9th and 10th triangular numbers are 45 and 55, and 45 + 55 = 100 = 10^{2}.")], "sq_tri"),
  C("Number Patterns", "A pattern of squares follows the rule n^{2} + (n + 1)^{2} + [n(n + 1)]^{2} = [n(n + 1) + 1]^{2}. For example 3^{2} + 4^{2} + 12^{2} = 13^{2}.",
    [q("Find the missing number: 5^{2} + 6^{2} + 30^{2} = (__)^{2}.", "31", 1, "5 × 6 = 30; 30 + 1 = 31."), q("Find the missing middle number: 8^{2} + (__)^{2} + 72^{2} = 73^{2}.", "9", 1, "8 × 9 = 72."), q("Check the rule for n = 7.", "7^{2} + 8^{2} + 56^{2} = 49 + 64 + 3136 = 3249 = 57^{2}.", 2, "7 × 8 = 56 and 56 + 1 = 57.")]),
  C("Prime Factor Gardens", "A gardener has 9408 plants and wants to plant them in a square pattern, using prime factors to see what is needed.",
    [q("Write 9408 as a product of primes.", `${pfs(9408)}`, 1, "9408 = 2^{6} × 3 × 7^{2}."), q("By what smallest number must 9408 be multiplied to get a perfect square?", `${mulBy(9408, 2)}`, 1, "The 3 is alone."), q("How many plants are in each row of the new square?", `${root(9408 * mulBy(9408, 2))}`, 2, "9408 × 3 = 28224 = 168^{2}.")], "sq_pairs"),
  C("The Smallest Square", "Four friends have notebooks with 4, 9 and 10 pages in a set. They want the smallest square number of pages that is divisible by each of 4, 9 and 10.",
    [q("Find the LCM of 4, 9 and 10.", "180", 1, "2^{2} × 3^{2} × 5."), q("Which prime has no partner in 180?", "5", 1, "180 = 2 × 2 × 3 × 3 × 5."), q("What is the smallest square number divisible by 4, 9 and 10?", "900 (30^{2})", 2, "180 × 5 = 900.")]),
  C("Estimating Roots", "Akhil has a square cloth of area 125 square centimetres and wants to cut a square handkerchief. He estimates the side using known squares.",
    [q("Between which two whole numbers does the side of the cloth lie?", "Between 11 and 12", 1, "11^{2} = 121 and 12^{2} = 144."), q("Can a handkerchief of side 15 cm be cut from it?", "No", 1, "15^{2} = 225 is more than 125."), q("What is the largest whole-number side he can cut?", "11 cm", 2, "11^{2} = 121 ≤ 125.")]),
  C("Building with Cubes", "Anil builds cubes from unit cubes. His first cube has side 2, the second side 3 and the third side 4.",
    [q("How many unit cubes are in the three cubes?", "8, 27 and 64", 1, "2^{3}, 3^{3}, 4^{3}."), q("How many unit cubes are in a cube of side 10?", "1000", 1, "10 × 10 × 10."), q("How many more unit cubes does the cube of side 5 have than the cube of side 4?", "61 more (125 − 64)", 2, "5^{3} = 125 and 4^{3} = 64.")], "sq_cubes"),
  C("Units Digits of Cubes", "Priya studies the last digit of cubes. She finds that 2^{3} = 8 and 7^{3} = 343.",
    [q("What is the last digit of 12^{3}?", "8", 1, "12^{3} = 1728."), q("What is the last digit of 27^{3}?", "3", 1, "27^{3} = 19683."), q("Which two digits swap in this way, and which are unchanged?", "2 and 8 swap, 3 and 7 swap; 0, 1, 4, 5, 6, 9 keep their last digit.", 2, "From the table of units digits of cubes.")], "sq_cdigits"),
  C("The Taxi Number", "Hardy came to see Ramanujan in a taxi numbered 1729 and called it a dull number. Ramanujan replied at once that it is a very interesting number.",
    [q("Why did Ramanujan call 1729 interesting?", "It is the smallest number that is the sum of two cubes in two different ways.", 1, "The Hardy-Ramanujan number."), q("Write the two ways.", "1^{3} + 12^{3} and 9^{3} + 10^{3}", 1, "1 + 1728 and 729 + 1000."), q("Show that 4104 is also such a number.", "4104 = 2^{3} + 16^{3} = 8 + 4096 and 9^{3} + 15^{3} = 729 + 3375.", 2, "Both sums equal 4104.")]),
  C("Odd Numbers Make Cubes", "A teacher writes 1, then 3 + 5, then 7 + 9 + 11, then 13 + 15 + 17 + 19 on the board, and asks what the sums are.",
    [q("What are the four sums?", "1, 8, 27 and 64", 1, "These are the cubes 1^{3}, 2^{3}, 3^{3}, 4^{3}."), q("What is the first of the 6 odd numbers whose sum is 6^{3}?", "31", 1, "6^{2} − 6 + 1 = 31."), q("Find 91 + 93 + ... + 109 without adding.", "1000", 2, "There are 10 numbers starting at 10^{2} − 10 + 1 = 91, so the sum is 10^{3}.")], "sq_cubeodd"),
  C("The Cube Root Game", "Rohit plays a game where he finds cube roots using prime factors in triplets.",
    [q("Write 3375 as a product of primes.", "3^{3} × 5^{3}", 1, "3375 = 3 × 3 × 3 × 5 × 5 × 5."), q("What is the cube root of 3375?", "15", 1, "3 × 5."), q("By what smallest number must 1323 be multiplied to get a perfect cube?", `${mulBy(1323, 3)}, giving ${1323 * mulBy(1323, 3)} = 21^{3}`, 2, `1323 = ${pfs(1323)}.`)], "sq_triplets"),
  C("A Cube Box", "A cube-shaped box has volume 2197 cubic centimetres.",
    [q("Find the edge of the box.", `${croot(2197)} cm`, 1, "2197 = 13 × 13 × 13."), q("Find the area of one face.", `${sq(13)} cm^{2}`, 1, "13 × 13."), q("Find the total surface area.", `${6 * sq(13)} cm^{2}`, 2, "6 × 169 = 1014.")]),
  C("Guessing Cube Roots", "Zoya guesses cube roots of perfect cubes using the last digit and the leading digits.",
    [q("What is the last digit of the cube root of 12167?", "3", 1, "A cube ending in 7 comes from a root ending in 3."), q("What is the tens digit of the cube root of 12167?", "2", 1, "The left part 12 lies between 2^{3} = 8 and 3^{3} = 27."), q("Find the cube root of 32768 by the same method and check it.", `32 (32^{3} = ${cu(32)})`, 2, "Ends in 8, root ends in 2; left part 32 is between 3^{3} and 4^{3}.")]),
  C("Factors of a Number", "Rina wants to know how many factors some numbers have, to decide which are perfect squares.",
    [q("How many factors does 3600 have?", `${nFactors(3600)}`, 1, `3600 = ${pfs(3600)}.`), q("Is 3600 a perfect square?", "Yes, 60^{2}", 1, "An odd number of factors means a square."), q("Without factorising 1000, say whether it has an odd number of factors.", "1000 = 2^{3} × 5^{3} has 4 × 4 = 16 factors, an even number, so it is not a perfect square.", 2, "Number of factors is (3 + 1)(3 + 1) = 16.")]),
  C("Squares and Cubes Compared", "Kiran compares how fast squares and cubes grow, using the differences of consecutive terms.",
    [q("What is the difference 67^{2} − 66^{2}?", "133", 1, "2 × 66 + 1 = 133."), q("What is the difference 43^{2} − 42^{2}?", "85", 1, "2 × 42 + 1 = 85."), q("Which is bigger, 67^{3} − 66^{3} or 67^{2} − 66^{2}? Give a reason.", "67^{3} − 66^{3} = 3 × 66^{2} + 3 × 66 + 1 = 13267 is much bigger, because the difference of consecutive cubes is 3n^{2} + 3n + 1.", 2, "Cubes grow much faster than squares.")], "sq_diff"),
];
void [divBy];
