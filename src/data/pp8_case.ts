import type { CompetencyQuestion } from "../types-custom";

// Class VIII Maths, Power Play: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three questions of
// 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, answer, marks, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const PP8_COMPETENCY: CompetencyQuestion[] = [
  C("Folding a newspaper", "Meera folds a large sheet of newspaper again and again. Each fold doubles the number of layers.", [
    q("How many layers are there after 3 folds?", "2^{3} = 8", 1),
    q("Write the number of layers after n folds.", "2^{n}", 1),
    q("After how many folds are there 64 layers? How many layers will one more fold give?", "6 folds, since 2^{6} = 64. One more fold gives 128 layers.", 2),
  ], "pp_fold_first"),
  C("The king's gift", "A king has 4 sons. Each son gets 4 chests, each chest has 4 boxes and each box holds 4 gold coins.", [
    q("How many chests are there?", "4^{2} = 16", 1),
    q("How many boxes are there, as a power of 4?", "4^{3}", 1),
    q("How many gold coins are there in all?", "4^{4} = 256", 2),
  ], "pp_stones"),
  C("Dressing up", "For a school play, Kabir has 3 caps, 5 jackets and 2 pairs of shoes.", [
    q("How many cap and jacket pairs are possible?", "3 × 5 = 15", 1),
    q("How many complete costumes are possible?", "3 × 5 × 2 = 30", 1),
    q("If Kabir buys one more pair of shoes, how many more costumes become possible?", "3 × 5 × 3 = 45, so 15 more.", 2),
  ], "pp_outfits"),
  C("The lotus pond", "The number of lotuses in a pond doubles every day. The pond is completely covered on day 12, and there was 1 lotus on day 0.", [
    q("On which day was it half covered?", "Day 11", 1),
    q("How many lotuses cover the full pond?", "2^{12} = 4096", 1),
    q("How many lotuses were there on day 9, and what fraction of the pond did they cover?", "2^{9} = 512, which is ⟦512¦4096⟧ = ⟦1¦8⟧ of the pond.", 2),
  ], "pp_pond"),
  C("A number lock", "Ritu's bag has a lock with 3 wheels. Each wheel shows the digits 0 to 9.", [
    q("How many choices are there on one wheel?", "10", 1),
    q("How many passwords are possible?", "10^{3} = 1000", 1),
    q("If a fourth wheel is added, how many more passwords are possible?", "10^{4} − 10^{3} = 10000 − 1000 = 9000", 2),
  ], "pp_lock"),
  C("Cutting a ribbon", "A ribbon 64 cm long is cut in half, one half is again cut in half, and so on.", [
    q("Write 64 as a power of 2.", "2^{6}", 1),
    q("What length is left after 2 cuts?", "2^{6} ÷ 2^{2} = 2^{4} = 16 cm", 1),
    q("What length is left after 8 cuts? Write it as a power of 2 and as a fraction.", "2^{6−8} = 2^{−2} = ⟦1¦4⟧ cm", 2),
  ], "pp_halving"),
  C("Expanded numbers", "A shopkeeper's total sale for a month was ₹3,05,670.40.", [
    q("What is the place value of the digit 3, as a power of 10?", "3 × 10^{5}", 1),
    q("Which power of 10 goes with the digit 4 after the point?", "10^{−1}", 1),
    q("Write the number in expanded form using powers of 10, leaving out zero terms.", "(3 × 10^{5}) + (5 × 10^{3}) + (6 × 10^{2}) + (7 × 10^{1}) + (4 × 10^{−1})", 2),
  ], "pp_place"),
  C("Big facts", "A science book says that the Sun is about 1,49,60,00,00,000 m away and light covers about 30,00,00,000 m every second.", [
    q("Write the speed of light in standard form.", "3 × 10^{8} m every second", 1),
    q("Write the distance 1.496 × 10^{11} m in km, in standard form.", "1.496 × 10^{8} km", 1),
    q("About how many seconds does sunlight take to reach the Earth?", "(1.496 × 10^{11}) ÷ (3 × 10^{8}) ≈ 499 seconds", 2),
  ], "pp_planets"),
  C("Viral video", "A video is shared by 1 person with 5 friends. Each of them shares it with 5 new people, and this goes on.", [
    q("How many new people receive it in round 2?", "5^{2} = 25", 1),
    q("How many new people receive it in round n?", "5^{n}", 1),
    q("In which round do more than 3000 new people receive it?", "5^{4} = 625 and 5^{5} = 3125, so in round 5.", 2),
  ], "pp_growth"),
  C("Two savings plans", "Aman saves ₹100 every month. Bina saves ₹1 in the first month, ₹2 in the second, ₹4 in the third, doubling each time.", [
    q("Whose savings show linear growth?", "Aman's, because the same amount is added each month.", 1),
    q("How much does Bina save in the 8th month?", "2^{7} = 128 rupees", 1),
    q("In which month does Bina's saving for that month first cross ₹1000?", "2^{9} = 512 and 2^{10} = 1024, so the 11th month.", 2),
  ], "pp_growth"),
  C("Science fair bacteria", "At a science fair a model shows 3 bacteria that double every hour.", [
    q("How many are there after 1 hour?", "6", 1),
    q("Write the number after h hours.", "3 × 2^{h}", 1),
    q("After how many hours are there 192?", "192 ÷ 3 = 64 = 2^{6}, so after 6 hours.", 2),
  ]),
  C("Endangered and plenty", "A chart lists about 2 northern white rhinos, 242 kakapo birds, 4 × 10^{5} African elephants and 2 × 10^{16} ants.", [
    q("Write 242 in standard form.", "2.42 × 10^{2}", 1),
    q("Which power of 10 is nearest in size to the number of elephants?", "The number is of the order of 10^{5}.", 1),
    q("About how many ants are there for each elephant?", "(2 × 10^{16}) ÷ (4 × 10^{5}) = 5 × 10^{10}", 2),
  ], "pp_living"),
  C("Time in seconds", "Kunal reads that 10^{6} seconds is about 11.57 days and 10^{9} seconds is about 31.7 years.", [
    q("How many times as long as 10^{6} seconds is 10^{9} seconds?", "10^{3} = 1000 times", 1),
    q("About how many days is 10^{7} seconds?", "About 115.7 days", 1),
    q("Kunal is 13 years old. Has Kunal lived more or less than 10^{9} seconds? About how many seconds?", "Less. 13 × 365 × 86400 ≈ 4.1 × 10^{8} seconds.", 2),
  ], "pp_time"),
  C("The ladder to the Moon", "In a story, a ladder reaches the Moon, 3,84,400 km away. Its steps are 40 cm apart.", [
    q("Write 3,84,400 km in metres in standard form.", "3.844 × 10^{8} m", 1),
    q("How many steps are there in every metre?", "2.5 steps", 1),
    q("How many steps does the whole ladder have, in standard form?", "3.844 × 10^{8} × 2.5 = 9.61 × 10^{8}", 2),
  ], "pp_ladder"),
  C("Indian and international names", "A newspaper reports a budget of 5 × 10^{11} rupees.", [
    q("How many billion rupees is this?", "500 billion", 1),
    q("How many crore rupees is this?", "50,000 crore", 1),
    q("Write it using kharab, and say how many zeros follow the 5.", "5 kharab; 11 zeros follow the 5.", 2),
  ], "pp_names"),
  C("Dairy codes", "A dairy plans to print a code of digits on each of 4.2 × 10^{7} packets, with no two codes alike.", [
    q("How many codes can 7 digits give?", "10^{7}", 1),
    q("Are 7 digits enough?", "No, 10^{7} = 1 crore is less than 4.2 crore.", 1),
    q("What is the least number of digits needed? How many codes will be left unused?", "8 digits: 10^{8} − 4.2 × 10^{7} = 5.8 × 10^{7} unused codes.", 2),
  ]),
  C("A tile pattern", "An artist makes a pattern in which stage 1 has 4 tiles and each new stage has 4 times as many tiles as the one before.", [
    q("How many tiles are in stage 3?", "4^{3} = 64", 1),
    q("Write the number of tiles in stage 3 as a power of 2.", "2^{6}", 1),
    q("How many times as many tiles does stage 8 have as stage 5?", "4^{8} ÷ 4^{5} = 4^{3} = 64 times", 2),
  ]),
  C("Cycle of last digits", "Neha lists the powers of 3: 3, 9, 27, 81, 243, 729, ... and notices a pattern in the last digits.", [
    q("Write the repeating cycle of units digits.", "3, 9, 7, 1", 1),
    q("What is the units digit of 3^{8}?", "1", 1),
    q("What is the units digit of 3^{82}?", "82 leaves remainder 2 on dividing by 4, so the units digit is 9.", 2),
  ], "pp_units"),
  C("Water on Earth", "Water on Earth is estimated at 2 × 10^{25} drops, with 16 drops in 1 mL.", [
    q("How many mL is this?", "(2 × 10^{25}) ÷ 16 = 1.25 × 10^{24} mL", 1),
    q("How many litres is this?", "1.25 × 10^{21} litres", 1),
    q("If shared equally among 8 × 10^{9} people, how many litres would each get?", "(1.25 × 10^{21}) ÷ (8 × 10^{9}) ≈ 1.56 × 10^{11} litres", 2),
  ]),
  C("Tremendous in ten", "In a number game, Tara writes 9^{9} + 9^{9} and Om writes 9^{10}.", [
    q("Write Tara's number as 2 times a power.", "2 × 9^{9}", 1),
    q("Write Om's number as 9 times a power.", "9 × 9^{9}", 1),
    q("Who wins, and how many times larger is the winner's number?", "Om wins; 9^{10} ÷ (2 × 9^{9}) = 4.5 times.", 2),
  ]),
];
