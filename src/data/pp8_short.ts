import type { ShortQuestion } from "../types-custom";

// Class VIII Maths, Power Play: 40 two-mark questions and 20 three-mark questions, in order of difficulty (easiest first).
// A two-mark answer has two steps of one mark each; a three-mark answer has three steps (1 + 1 + 1), as in CBSE marking.

let a = 0;
const v = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++a, question, answer, keyPoints, diagram });
let b = 0;
const s = (question: string, answer: string, keyPoints: string[], diagram?: string): ShortQuestion => ({ id: ++b, question, answer, keyPoints, diagram });

export const PP8_VERY_SHORT: ShortQuestion[] = [
  v("Write 7 × 7 × 7 × 7 × 7 in exponential form and name the base and the exponent.", "7^{5}. The base is 7 and the exponent is 5.", ["Exponential form 7^{5}: 1 mark", "Base 7 and exponent 5: 1 mark"], "pp_base_exp"),
  v("Find the value of 3^{5}.", "3^{5} = 3 × 3 × 3 × 3 × 3 = 243", ["Expanded product: 1 mark", "Value 243: 1 mark"]),
  v("Find the value of (−4)^{3}.", "(−4) × (−4) × (−4) = −64", ["Expanded product: 1 mark", "Value −64: 1 mark"]),
  v("Write in exponential form: p × p × p × q × q.", "p^{3}q^{2}", ["p^{3}: 1 mark", "q^{2}: 1 mark"]),
  v("Express 144 as a product of powers of primes.", "144 = 16 × 9 = 2^{4} × 3^{2}", ["Factorisation: 1 mark", "2^{4} × 3^{2}: 1 mark"]),
  v("Express 1000 as a product of powers of primes.", "1000 = 10^{3} = 2^{3} × 5^{3}", ["1000 = 10^{3}: 1 mark", "2^{3} × 5^{3}: 1 mark"]),
  v("Simplify 5^{2} × 5^{4} and write it in exponential form.", "5^{2+4} = 5^{6}", ["Adding exponents: 1 mark", "5^{6}: 1 mark"]),
  v("Simplify 10^{8} ÷ 10^{3}.", "10^{8−3} = 10^{5} = 1,00,000", ["Subtracting exponents: 1 mark", "1,00,000: 1 mark"]),
  v("Find the value of (2^{3})^{2}.", "2^{3×2} = 2^{6} = 64", ["2^{6}: 1 mark", "64: 1 mark"], "pp_power_power"),
  v("Find the value of 4^{0} + 5^{1}.", "4^{0} = 1 and 5^{1} = 5, so the sum is 6.", ["Each value: 1 mark", "Sum 6: 1 mark"]),
  v("Write 2^{−5} with a positive exponent and find its value.", "2^{−5} = ⟦1¦2^{5}⟧ = ⟦1¦32⟧", ["⟦1¦2^{5}⟧: 1 mark", "⟦1¦32⟧: 1 mark"]),
  v("Write 0.001 as a power of 10.", "0.001 = ⟦1¦1000⟧ = 10^{−3}", ["⟦1¦1000⟧: 1 mark", "10^{−3}: 1 mark"]),
  v("The thickness of a sheet is 0.001 cm. Find its thickness after 8 folds.", "0.001 × 2^{8} = 0.001 × 256 = 0.256 cm", ["0.001 × 2^{8}: 1 mark", "0.256 cm: 1 mark"], "pp_fold_first"),
  v("How many different outfits can be made from 5 shirts and 4 trousers?", "5 × 4 = 20 outfits", ["Multiplying the choices: 1 mark", "20: 1 mark"], "pp_outfits"),
  v("How many passwords are possible for a 4-digit lock?", "Each place has 10 choices, so there are 10^{4} = 10000 passwords.", ["10 choices in each place: 1 mark", "10000: 1 mark"], "pp_lock"),
  v("Write 47561 using powers of 10.", "(4 × 10^{4}) + (7 × 10^{3}) + (5 × 10^{2}) + (6 × 10^{1}) + (1 × 10^{0})", ["Correct digits with places: 1 mark", "Correct powers of 10: 1 mark"], "pp_place"),
  v("Write 2,08,000 in standard form.", "2,08,000 = 2.08 × 10^{5}", ["Number from 1 to 10 (2.08): 1 mark", "Power 10^{5}: 1 mark"]),
  v("Write 3.05 × 10^{4} as an ordinary number.", "Move the point 4 places to the right: 30500.", ["Moving the point: 1 mark", "30500: 1 mark"]),
  v("Which is greater: 5^{3} or 3^{5}?", "5^{3} = 125 and 3^{5} = 243, so 3^{5} is greater.", ["Both values: 1 mark", "Comparison: 1 mark"]),
  v("A pond is covered with lotuses on day 20, and the number doubles daily. When was it half covered? Give a reason.", "On day 19, because one more doubling takes half to full.", ["Day 19: 1 mark", "Reason: 1 mark"], "pp_pond"),
  v("Simplify 4^{5} × 25^{5} and write it as a power of 10.", "4^{5} × 25^{5} = (4 × 25)^{5} = 100^{5} = 10^{10}", ["100^{5}: 1 mark", "10^{10}: 1 mark"]),
  v("Simplify 18^{4} ÷ 6^{4}.", "(18 ÷ 6)^{4} = 3^{4} = 81", ["3^{4}: 1 mark", "81: 1 mark"]),
  v("Write 16^{3} as a power of 2.", "16 = 2^{4}, so 16^{3} = (2^{4})^{3} = 2^{12}", ["16 = 2^{4}: 1 mark", "2^{12}: 1 mark"]),
  v("Simplify 7^{3} × 7^{−5}.", "7^{3+(−5)} = 7^{−2} = ⟦1¦49⟧", ["7^{−2}: 1 mark", "⟦1¦49⟧: 1 mark"]),
  v("Find the value of (−1)^{100} − (−1)^{101}.", "1 − (−1) = 2", ["Both values: 1 mark", "2: 1 mark"]),
  v("If 2^{x} = 64, find x.", "64 = 2^{6}, so x = 6.", ["64 = 2^{6}: 1 mark", "x = 6: 1 mark"]),
  v("How many times larger than 4^{−1} is 4^{2}?", "4^{2} ÷ 4^{−1} = 4^{3} = 64 times", ["4^{3}: 1 mark", "64: 1 mark"], "pp_line4"),
  v("Write (3 × 10^{3}) × (2 × 10^{4}) in standard form.", "6 × 10^{3+4} = 6 × 10^{7}", ["Multiplying 3 and 2: 1 mark", "6 × 10^{7}: 1 mark"]),
  v("The distance to the Moon is 3,84,400 km. Write it in standard form in metres.", "3,84,400 km = 384400000 m = 3.844 × 10^{8} m", ["Metres: 1 mark", "3.844 × 10^{8}: 1 mark"]),
  v("Give one example each of linear growth and exponential growth.", "Linear: saving a fixed ₹50 every day. Exponential: bacteria doubling every hour.", ["Linear example: 1 mark", "Exponential example: 1 mark"], "pp_growth"),
  v("Find the units digit of 4^{25}.", "Units digits of powers of 4 repeat 4, 6. As 25 is odd, the digit is 4.", ["Cycle 4, 6: 1 mark", "Digit 4: 1 mark"], "pp_units"),
  v("Simplify (5^{−2})^{−3}.", "(−2) × (−3) = 6, so it is 5^{6}.", ["Multiplying exponents: 1 mark", "5^{6}: 1 mark"]),
  v("Which is smaller: 4.8 × 10^{7} or 6.2 × 10^{6}? Why?", "6.2 × 10^{6} is smaller, because its power of 10 is smaller.", ["Correct choice: 1 mark", "Reason: 1 mark"]),
  v("Simplify x^{7} × y^{3} ÷ x^{4}.", "x^{7−4}y^{3} = x^{3}y^{3}, which is (xy)^{3}.", ["x^{3}: 1 mark", "x^{3}y^{3}: 1 mark"]),
  v("How many seconds are there in a day? Write the answer in standard form.", "24 × 60 × 60 = 86400 = 8.64 × 10^{4}", ["86400: 1 mark", "8.64 × 10^{4}: 1 mark"]),
  v("Write 64^{2} as a product of powers in two different ways.", "64^{2} = 2^{12}, for example 2^{5} × 2^{7} and 4^{3} × 4^{3}.", ["First way: 1 mark", "Second way: 1 mark"]),
  v("Find x if 5^{x−2} = 125.", "125 = 5^{3}, so x − 2 = 3 and x = 5.", ["Equating exponents: 1 mark", "x = 5: 1 mark"]),
  v("Evaluate (⟦3¦4⟧)^{−2}.", "(⟦4¦3⟧)^{2} = ⟦16¦9⟧", ["Turning the fraction over: 1 mark", "⟦16¦9⟧: 1 mark"]),
  v("How many digits are there in 5 × 10^{12} when written in full?", "5 followed by 12 zeros has 13 digits.", ["Idea of 12 zeros: 1 mark", "13 digits: 1 mark"]),
  v("Is 2^{3} × 3^{2} equal to 6^{5}? Explain.", "No. 2^{3} × 3^{2} = 8 × 9 = 72, while 6^{5} = 7776. The laws need the same base or the same exponent.", ["Value 72: 1 mark", "Reason: 1 mark"]),
];

export const PP8_SHORT: ShortQuestion[] = [
  s("Express 648 and 540 as products of powers of primes, and find which has the higher power of 3.", "648 = 2^{3} × 3^{4} and 540 = 2^{2} × 3^{3} × 5. 648 has the higher power of 3.", ["648 = 2^{3} × 3^{4}: 1 mark", "540 = 2^{2} × 3^{3} × 5: 1 mark", "Comparison: 1 mark"]),
  s("Find the value of (−3)^{2} × (−5)^{2} and of (−2)^{5} × (−10)^{3}.", "(−3)^{2} × (−5)^{2} = 9 × 25 = 225. (−2)^{5} × (−10)^{3} = (−32) × (−1000) = 32000.", ["225: 1 mark", "Signs of the second: 1 mark", "32000: 1 mark"]),
  s("Write 9^{6} as a power of a power in two ways, and as a power of 3.", "9^{6} = (9^{2})^{3} = (9^{3})^{2} = 3^{12}", ["(9^{2})^{3}: 1 mark", "(9^{3})^{2}: 1 mark", "3^{12}: 1 mark"], "pp_power_power"),
  s("Simplify ⟦2^{5} × 3^{4}¦2^{3} × 3^{2}⟧ and find its value.", "2^{5−3} × 3^{4−2} = 2^{2} × 3^{2} = 4 × 9 = 36", ["Subtracting exponents: 1 mark", "2^{2} × 3^{2}: 1 mark", "36: 1 mark"]),
  s("One lotus is put in a pond where lotuses double daily. After 3 days all are moved to a pond where they triple daily. How many are there after 3 more days?", "After 3 days: 2^{3}. After 3 more: 2^{3} × 3^{3} = 6^{3} = 216.", ["2^{3}: 1 mark", "2^{3} × 3^{3}: 1 mark", "216: 1 mark"], "pp_pond"),
  s("A vehicle code has 2 letters (A to Z) followed by 3 digits. How many codes are possible?", "26^{2} × 10^{3} = 676 × 1000 = 676000", ["26^{2}: 1 mark", "10^{3}: 1 mark", "676000: 1 mark"], "pp_lock"),
  s("Simplify and write with a positive exponent: 2^{−4} × 2^{7} × 2^{−5}.", "2^{−4+7−5} = 2^{−2} = ⟦1¦2^{2}⟧", ["Adding exponents: 1 mark", "2^{−2}: 1 mark", "⟦1¦2^{2}⟧: 1 mark"]),
  s("Write 561.903 in expanded form using powers of 10.", "(5 × 10^{2}) + (6 × 10^{1}) + (1 × 10^{0}) + (9 × 10^{−1}) + (0 × 10^{−2}) + (3 × 10^{−3})", ["Whole number part: 1 mark", "Decimal part: 1 mark", "Negative powers correct: 1 mark"], "pp_place"),
  s("Arrange in increasing order: 2.4 × 10^{9}, 6 × 10^{7}, 9.9 × 10^{8}.", "Compare exponents first: 6 × 10^{7}, then 9.9 × 10^{8}, then 2.4 × 10^{9}.", ["Comparing exponents: 1 mark", "Smallest found: 1 mark", "Full order: 1 mark"]),
  s("A sheet is 0.001 cm thick. After how many folds will it first be thicker than 1 cm?", "We need 0.001 × 2^{n} more than 1, that is 2^{n} more than 1000. 2^{9} = 512 and 2^{10} = 1024, so 10 folds.", ["Condition 2^{n} more than 1000: 1 mark", "Testing 2^{9} and 2^{10}: 1 mark", "10 folds: 1 mark"], "pp_fold_graph"),
  s("Find the number of ants for each person if there are 2 × 10^{16} ants and 8 × 10^{9} people.", "(2 × 10^{16}) ÷ (8 × 10^{9}) = 0.25 × 10^{7} = 2.5 × 10^{6}", ["Division set up: 1 mark", "0.25 × 10^{7}: 1 mark", "2.5 × 10^{6}: 1 mark"], "pp_living"),
  s("Find the value of 3^{−2} + 3^{−1} + 3^{0}.", "⟦1¦9⟧ + ⟦1¦3⟧ + 1 = ⟦1¦9⟧ + ⟦3¦9⟧ + ⟦9¦9⟧ = ⟦13¦9⟧", ["Each value: 1 mark", "Common denominator: 1 mark", "⟦13¦9⟧: 1 mark"]),
  s("Find x if 2^{x} × 4^{x} = 64.", "4^{x} = 2^{2x}, so the left side is 2^{3x}. 64 = 2^{6}, so 3x = 6 and x = 2.", ["Writing in base 2: 1 mark", "3x = 6: 1 mark", "x = 2: 1 mark"]),
  s("Find the units digit of 3^{45}.", "Units digits of powers of 3 repeat 3, 9, 7, 1. 45 leaves remainder 1 on dividing by 4, so the digit is 3.", ["Cycle: 1 mark", "Remainder 1: 1 mark", "Digit 3: 1 mark"], "pp_units"),
  s("Light travels 3 × 10^{5} km every second. The Sun is 1.5 × 10^{8} km away. How long does sunlight take to reach us?", "Time = (1.5 × 10^{8}) ÷ (3 × 10^{5}) = 0.5 × 10^{3} = 500 seconds, about 8 minutes.", ["Formula: 1 mark", "0.5 × 10^{3}: 1 mark", "500 s: 1 mark"], "pp_planets"),
  s("Compare 2^{40} and 3^{30} without multiplying them out.", "2^{40} = (2^{4})^{10} = 16^{10} and 3^{30} = (3^{3})^{10} = 27^{10}. So 3^{30} is greater.", ["16^{10}: 1 mark", "27^{10}: 1 mark", "Conclusion: 1 mark"]),
  s("A locker code uses only the 5 vowels, with 4 places, and letters may repeat. A second locker uses 3 digits. Which has more codes?", "Vowel locker: 5^{4} = 625. Digit locker: 10^{3} = 1000. The digit locker has more.", ["5^{4} = 625: 1 mark", "10^{3} = 1000: 1 mark", "Conclusion: 1 mark"]),
  s("Find the number of seconds in 100 years of 365 days each, in standard form.", "100 × 365 × 86400 = 3153600000 = 3.1536 × 10^{9}", ["Product set up: 1 mark", "3153600000: 1 mark", "Standard form: 1 mark"], "pp_time"),
  s("Simplify ⟦12^{3} × 5^{2}¦6^{2} × 10^{2}⟧.", "12^{3} = 2^{6} × 3^{3}, 6^{2} = 2^{2} × 3^{2} and 10^{2} = 2^{2} × 5^{2}. After cancelling, 2^{2} × 3 = 12.", ["Prime factors: 1 mark", "Cancelling: 1 mark", "12: 1 mark"]),
  s("How many digits does 2^{15} × 5^{17} have when written in full?", "2^{15} × 5^{17} = (2 × 5)^{15} × 5^{2} = 25 × 10^{15}, which is 25 followed by 15 zeros: 17 digits.", ["Pairing 2s and 5s: 1 mark", "25 × 10^{15}: 1 mark", "17 digits: 1 mark"]),
];
