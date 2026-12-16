import type { CompetencyQuestion } from "../types-custom";

// Class IX Maths, The Mathematics of Maybe: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three
// questions of 1, 1 and 2 marks, so each carries 4 marks. A fraction is written ⟦top¦bottom⟧.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, marks, answer, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const PM9_COMPETENCY: CompetencyQuestion[] = [
  C("The toss", "Before a cricket match the captains toss a fair coin.", [
    q("Write the sample space.", "{H, T}.", 1),
    q("What is the probability of heads?", "⟦1¦2⟧.", 1),
    q("Why is this a fair method?", "Neither captain can predict or control the result and both have the same chance.", 2),
  ]),
  C("Weather talk", "Two friends discuss whether it will rain today.", [
    q("What kind of judgement is a friend's guess from the sky?", "Subjective probability.", 1),
    q("Name one factor that decides rain.", "Humidity (or temperature, wind or pressure).", 1),
    q("Why is rain a random event?", "It is very sensitive to many factors, so it cannot be predicted with certainty.", 2),
  ]),
  C("A lucky draw", "Names of 40 students are put in a box and one slip is picked; 16 of the names are girls.", [
    q("Find n(S).", "40.", 1),
    q("Find P(a girl).", "⟦16¦40⟧ = 0.4.", 1),
    q("Find P(a boy) by the complement rule.", "1 − 0.4 = 0.6.", 2),
  ]),
  C("Die experiment", "A student rolls a die 50 times and gets 4 eight times.", [
    q("Find the experimental probability of 4.", "0.16.", 1),
    q("Find the theoretical probability of 4.", "⟦1¦6⟧.", 1),
    q("What happens with thousands of rolls?", "The experimental value gets close to ⟦1¦6⟧ (Law of Large Numbers).", 2),
  ], "pm_longrun"),
  C("Fruit survey", "In a class of 50, 20 like mango, 15 apples, 10 bananas and 5 grapes; the school has 1500 students.", [
    q("Find P(apple).", "0.3.", 1),
    q("Find P(banana).", "0.2.", 1),
    q("Estimate the apple lovers in the school.", "0.3 × 1500 = 450.", 2),
  ]),
  C("A sweet bag", "A teacher picks 30 sweets: 10 red, 8 green, 7 yellow and 5 blue. The bag has 600 sweets.", [
    q("Find P(green).", "⟦4¦15⟧.", 1),
    q("Find P(red).", "⟦1¦3⟧.", 1),
    q("Estimate the yellow sweets in the bag.", "⟦7¦30⟧ × 600 = 140.", 2),
  ]),
  C("School clubs", "In a sample of 40 students: Science 14, Arts 11, Sports 9, Debate 6. The school has 800 students.", [
    q("Find P(Science).", "0.35.", 1),
    q("Find P(Debate).", "0.15.", 1),
    q("Estimate Sports club supporters.", "⟦9¦40⟧ × 800 = 180.", 2),
  ]),
  C("Six in a row", "Ravi rolled three 6s in a row in Snakes and Ladders.", [
    q("What is P(6) on the next roll?", "⟦1¦6⟧.", 1),
    q("Name the wrong belief that the next cannot be a 6.", "Gambler's Fallacy.", 1),
    q("Why is it wrong?", "Each roll is independent; the die has no memory.", 2),
  ]),
  C("The paper cup", "A paper cup is tossed 100 times: bottom 22, top 13, side 65.", [
    q("Find P(bottom).", "0.22.", 1),
    q("Find P(side).", "0.65.", 1),
    q("Are the outcomes equally likely? Why?", "No; their relative frequencies are very different.", 2),
  ]),
  C("Die and coin", "Meera rolls a die and tosses a coin together.", [
    q("Find n(S).", "12.", 1),
    q("Find P(6 and H).", "⟦1¦12⟧.", 1),
    q("Find P(an even number and T).", "⟦3¦12⟧ = ⟦1¦4⟧.", 2),
  ]),
  C("Village fair", "Snacks are Samosa, Pakora and Bhaji and drinks are Chai and Lassi; one of each is chosen at random.", [
    q("How many pairs are there?", "6.", 1),
    q("Find P(Samosa).", "⟦1¦3⟧.", 1),
    q("Find P(Bhaji with Lassi) and P(Chai).", "⟦1¦6⟧ and ⟦1¦2⟧.", 2),
  ]),
  C("Two baskets", "Basket A holds 1 apple and 2 oranges, basket B holds 1 banana and 1 mango; one fruit is picked from each.", [
    q("Find n(S).", "6.", 1),
    q("Find P(apple and mango).", "⟦1¦6⟧.", 1),
    q("Find P(orange from A) and P(banana from B).", "⟦2¦3⟧ and ⟦1¦2⟧.", 2),
  ], "pm_baskets"),
  C("Pens", "A box holds 3 red, 4 black and 2 green pens. A pen is picked, put back and another is picked.", [
    q("Find P(red on one pick).", "⟦1¦3⟧.", 1),
    q("Find P(both black).", "⟦16¦81⟧.", 1),
    q("Find P(both the same colour).", "⟦29¦81⟧.", 2),
  ]),
  C("A spinner game", "A spinner has eight equal sectors numbered 1 to 8.", [
    q("Find P(8).", "⟦1¦8⟧.", 1),
    q("Find P(an odd number).", "⟦1¦2⟧.", 1),
    q("Find P(more than 2) and P(multiple of 3).", "⟦3¦4⟧ and ⟦1¦4⟧.", 2),
  ], "pm_spinner"),
  C("Tyre record", "Of 1000 tyres, 20 lasted under 4000 km, 210 from 4001 to 9000, 325 from 9001 to 14000 and 445 more than 14000.", [
    q("Find P(under 4000 km).", "0.02.", 1),
    q("Find P(more than 14000 km).", "0.445.", 1),
    q("Find P(between 4000 and 14000 km).", "0.535.", 2),
  ]),
  C("Balls without replacing", "A basket has 4 red and 5 blue balls; one is taken out and kept aside, then another.", [
    q("Find P(first red).", "⟦4¦9⟧.", 1),
    q("After a red, find P(second blue).", "⟦5¦8⟧.", 1),
    q("Find P(two blue).", "⟦5¦9⟧ × ⟦4¦8⟧ = ⟦5¦18⟧.", 2),
  ], "pm_without"),
  C("Dice board", "Two dice are thrown in a board game.", [
    q("Find n(S).", "36.", 1),
    q("Find P(sum 7).", "⟦1¦6⟧.", 1),
    q("Find P(a doublet) and P(a sum of 13).", "⟦1¦6⟧ and 0.", 2),
  ], "pm_dice"),
  C("Quiz guesses", "A student guesses 3 questions with 4 options each.", [
    q("Find P(one answer right).", "⟦1¦4⟧.", 1),
    q("Find P(all three right).", "⟦1¦64⟧.", 1),
    q("Find P(exactly two right).", "3 × ⟦3¦64⟧ = ⟦9¦64⟧.", 2),
  ]),
  C("Cards", "A card is drawn from a well shuffled deck of 52.", [
    q("Find P(a heart).", "⟦1¦4⟧.", 1),
    q("Find P(a king).", "⟦1¦13⟧.", 1),
    q("Find P(a king or a heart).", "⟦16¦52⟧ = ⟦4¦13⟧.", 2),
  ], "pm_deck"),
  C("Dart on the floor", "A die is dropped at random on a 3 m × 2 m floor mat with a circle of diameter 1 m.", [
    q("Find the area of the mat.", "6 m².", 1),
    q("Find the area of the circle.", "⟦π¦4⟧ m².", 1),
    q("Find the probability of landing in the circle.", "⟦π¦24⟧ ≈ 0.131.", 2),
  ], "pm_target"),
];
