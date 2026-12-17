import type { CBlock, CTopic } from "./carbonNotesTypes";

// Class IX Maths, The Mathematics of Maybe: Introduction to Probability.
// Topics 1 to 6: meaning and scale, experimental and theoretical probability, data and sampling, sample spaces, events and tree
// diagrams, with Exercise Sets 7.1 to 7.4. Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power,
// [a|b] is a stacked fraction.

export const exm = (n: number, q: string, lines: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps: lines, ans });

export const PM_A: CTopic[] = [
  {
    id: "pm1", category: "Probability", title: "What is Probability?", heading: "Chance, Randomness and the Probability Scale",
    sub: "Random events, subjective judgement, experiments, the scale from 0 to 1 and Exercise Set 7.1.",
    blocks: [
      { t: "p", s: "**Probability:** a measurement of how likely an event is to happen." },
      { t: "p", s: "**For comparison:** just as length and area measure physical quantities, probability measures likelihood." },
      { t: "ul", items: ["**Random event:** its possible outcomes are known, but the actual outcome cannot be told in advance (rain or no rain today; win, draw or lose in a hockey match; a slip picked in a lucky draw).", "**Subjective probability:** a personal judgement of likelihood from how a person reads the evidence, such as 'the sun is shining, so rain is unlikely'.", "**Randomness:** all possible outcomes are known, but the outcome of a single try cannot be predicted.", "**Random experiment (trial):** an action that can be repeated, where each repetition may give a different result, such as tossing a coin or rolling a die."] },
      { t: "key", title: "Q1. Why a coin toss is fair in cricket", s: "Neither captain can predict or control the result, and each team has the same chance, [1|2], of winning the toss." },
      { t: "p", s: "**Why rain is random:** rain depends on temperature, humidity, wind and pressure and is very sensitive to them. It cannot be predicted with certainty, but its probability can be estimated from data and patterns." },
      { t: "p", s: "**Probability scale:** a scale from 0 to 1 on which likelihood is marked; 0 means impossible and 1 means certain. A probability of 0.75 means a 75% chance (more likely than not); 0.5 means an even chance." },
      { t: "dia", id: "pm_scale" },
      { t: "table", head: ["Event", "Likelihood"], rows: [["A number greater than 6 on a die", "Impossible"], ["Rolling a 3 on a standard die", "Less likely"], ["Heads on a coin", "Even chance"], ["A card numbered 2 to 10 from 52 cards (36 such cards)", "More likely"], ["A red sweet from a bag of only red sweets", "Certain"]] },
      { t: "h", s: "Exercise Set 7.1" },
      { t: "ul", items: ["**Q2(i).** Next Monday comes after Sunday: **certain** (1), Monday always follows Sunday.", "**Q2(ii).** Snow in Mumbai in July: **impossible** (0), Mumbai is hot and humid then.", "**Q2(iii).** An elephant walks through the classroom today: **impossible** (practically 0).", "**Q2(iv).** You greet at least one friend at school tomorrow: **more likely** (close to 1)."] },
    ],
  },
  {
    id: "pm2", category: "Measuring", title: "Measuring Probability", heading: "Experimental and Theoretical Probability",
    sub: "Outcomes, sample space, relative frequency and equally likely outcomes.",
    blocks: [
      { t: "p", s: "There are two objective ways to estimate a probability:" },
      { t: "ul", items: ["**Experimental probability:** from evidence, by repeating an experiment or using past data, as a relative frequency.", "**Theoretical probability:** by thinking about outcomes that are all equally likely."] },
      { t: "p", s: "An **outcome** is a single result of an experiment. The **sample space** is the set of all possible outcomes, written in braces: coin {H, T}; die {1, 2, 3, 4, 5, 6}." },
      { t: "eq", lines: ["Experimental probability = [number of times the event occurred|total number of trials]"] },
      exm(1, "A die is rolled 50 times and shows 4 exactly 8 times. Find the experimental probability of a 4.", ["Probability = [8|50]", "= 0.16"], "0.16 or 16%, the relative frequency of rolling a 4"),
      { t: "p", s: "**A bit of history:** Snakes and Ladders comes from the ancient Indian dice game Jñān Chaupaḍ, where ladders stood for virtues and snakes for vices." },
      { t: "p", s: "**Theoretical probability:** the likelihood of an event in an ideal, fair situation where all outcomes are equally likely; written P(event)." },
      { t: "eq", lines: ["P(E) = [number of favourable outcomes|number of possible outcomes]"] },
      exm(2, "Find the probability of getting a 4 on a standard die.", ["Favourable outcomes: 1; possible outcomes: 6", "P(4) = [1|6]"], "about 0.167 or 16.7%"),
      exm(3, "A letter is picked at random from the word PROBABILITY. Find the probability of picking B.", ["Favourable: 2 Bs; possible: 11 letters", "P(B) = [2|11]"], "about 0.182 or 18.2%"),
    ],
  },
  {
    id: "pm3", category: "Data", title: "Data, Sampling and Long Runs", heading: "Probability from Statistical Data",
    sub: "Samples, comparison of the two kinds, the Law of Large Numbers and the Gambler's Fallacy.",
    blocks: [
      exm(4, "Of 50 students, 20 like mango, 15 apples, 10 bananas and 5 grapes. Find the probability that a student likes mango and estimate the mangoes needed for 1500 students.", ["P(mango) = [20|50] = 0.4", "Estimate for the school = 0.4 × 1500"], "0.4 and about 600 mangoes"),
      { t: "p", s: "**Sampling:** collecting data from a part (the sample) of a group (the population) to make estimates for the whole. A larger and more representative sample gives better estimates." },
      { t: "table", head: ["Experimental probability", "Theoretical probability"], rows: [["Based on actual data from trials", "Based on equally likely outcomes"], ["Changes with the number of trials", "Fixed for a given situation"], ["Needs an experiment or records", "Needs no experiment"]] },
      { t: "ul", items: ["**Law of Large Numbers:** as the number of trials grows, the experimental probability gets closer to the theoretical probability.", "**Gambler's Fallacy:** the mistaken belief that after many heads a tail is 'due'. A coin or die has no memory, so each trial keeps the same probability.", "**Fair (unbiased) coin:** symmetrical, with nothing making it land more often on one side; a random toss lets it fall freely."] },
      { t: "dia", id: "pm_longrun" },
      exm(5, "A player rolls three 6s in a row in Snakes and Ladders. Find the probability of a 6 on the next roll.", ["Each roll is independent of earlier rolls", "P(6) = [1|6]"], "still about 0.167"),
    ],
  },
  {
    id: "pm4", category: "Exercise 7.2", title: "Exercise Set 7.2", heading: "Point-wise Answers to Questions 3 to 8",
    sub: "Samples of sweets and clubs, coin tosses, the paper cup and die throws.",
    blocks: [
      { t: "ul", items: ["**Q3.** A sample of 30 sweets has 10 red, 8 green, 7 yellow and 5 blue. (i) P(green) = [8|30] ≈ 0.27. (ii) Yellow sweets in a bag of 600 ≈ [7|30] × 600 = 140.", "**Q4.** Of 40 students, 14 prefer Science Club, 11 Arts, 9 Sports and 6 Debate; the school has 800. (i) P(Arts) = [11|40] = 0.275. (ii) Sports supporters ≈ [9|40] × 800 = 180.", "**Q5.** Toss a coin 20 times (results vary). A sample record of 11 heads and 9 tails gives experimental P(heads) = [11|20] = 0.55. On the next toss P(tails) = [1|2], whatever came before.", "**Q6.** A paper cup tossed 100 times. A sample record of bottom 22, top 13, side 65 gives P(bottom) = 0.22, P(top) = 0.13 and P(side) = 0.65: these outcomes are not equally likely.", "**Q7.** Even outcomes {2, 4, 6} on a fair die: P(even) = [3|6] = [1|2].", "**Q8.** A die rolled 12 times shows 3 three times. (i) Experimental: [3|12] = [1|4]. (ii) Theoretical: [1|6]. (iii) 12 trials are too few; with 60, 600 or 6000 rolls the relative frequency gets closer to [1|6] (Law of Large Numbers)."] },
    ],
  },
  {
    id: "pm5", category: "Sample space", title: "Sample Spaces and Events", heading: "Listing All the Outcomes",
    sub: "Rules for a sample space, sample size, events and Exercise Set 7.3.",
    blocks: [
      { t: "p", s: "**Sample space S:** the list of all possible outcomes; each outcome is an element. It must include every possible outcome and list none twice. **Sample size n(S)** is the number of elements in S." },
      { t: "table", head: ["Experiment", "Sample space", "n(S)"], rows: [["Rain tomorrow", "{Rain, No Rain}", "2"], ["A match", "{Win, Lose, Draw}", "3"], ["Toss a coin", "{H, T}", "2"], ["Roll a die", "{1, 2, 3, 4, 5, 6}", "6"], ["Toss two coins", "{HH, HT, TH, TT}", "4"]] },
      { t: "key", title: "Match the question", s: "For the amount of rain use {No Rain, Drizzle, Light Rain, Heavy Rain}: the sample space must be as detailed as the question needs." },
      { t: "p", s: "**Event:** any one outcome or group of outcomes of a random experiment; an event is a **subset** of the sample space." },
      { t: "ul", items: ["Two coins, 'at least one head': E = {HH, HT, TH}.", "A die, 'a number greater than 4': E = {5, 6}.", "Fruit {Apple, Banana, Orange}, 'a yellow fruit': E = {Banana}."] },
      { t: "h", s: "Exercise Set 7.3" },
      { t: "ul", items: ["**Q9.** One die: S = {1, 2, 3, 4, 5, 6}, so 6 outcomes.", "**Q10(i).** A die and a coin: {1H, 2H, 3H, 4H, 5H, 6H, 1T, 2T, 3T, 4T, 5T, 6T}, 12 outcomes.", "**Q10(ii).** An integer between −5 and +5: {−4, −3, −2, −1, 0, 1, 2, 3, 4} (add −5 and 5 if the ends are included).", "**Q10(iii).** A ball from 5 green and 7 red: {Green, Red} by colour, or the 12 balls G1 to G5 and R1 to R7 if each ball is counted.", "**Q11.** Snacks Samosa, Pakora, Bhaji and drinks Chai, Lassi. (i) {(Samosa, Chai), (Samosa, Lassi), (Pakora, Chai), (Pakora, Lassi), (Bhaji, Chai), (Bhaji, Lassi)}. (ii) 'Samosa as snack' = {(Samosa, Chai), (Samosa, Lassi)}."] },
    ],
  },
  {
    id: "pm6", category: "Tree diagrams", title: "Tree Diagrams", heading: "Outcomes of Two or More Steps",
    sub: "Multi-step experiments, branches, Exercise Set 7.4.",
    blocks: [
      { t: "p", s: "**Tree diagram:** a branching picture that lists every outcome of a multi-step experiment; each path from start to end is one outcome. A **multi-step experiment** is a series of trials, such as tossing a coin twice or rolling a die three times." },
      { t: "dia", id: "pm_tree" },
      exm(6, "Toss a fair coin twice. Find the sample space and P(HH).", ["S = {HH, HT, TH, TT}", "P(HH) = [1|4]"], "0.25 or 25%"),
      { t: "p", s: "**Q12.** One head and one tail in two tosses: favourable {HT, TH}, so P = [2|4] = [1|2]." },
      { t: "h", s: "Exercise Set 7.4" },
      { t: "dia", id: "pm_baskets" },
      { t: "ul", items: ["**Q13.** Basket A has 1 apple and 2 oranges; basket B has 1 banana and 1 mango. One fruit is picked from each. (i) The tree has 3 first branches and 2 second branches each. (ii) S = {(A, Ba), (A, M), (O1, Ba), (O1, M), (O2, Ba), (O2, M)}, 6 outcomes. (iii) P(apple and banana) = [1|6].", "**Q14.** A box has 3 red, 4 black and 2 green pens; a pen is picked and put back, then a friend picks one. (i) RR, RB, RG, BR, BB, BG, GR, GB, GG (9 colour pairs). (ii) P(same colour) = [3|9] × [3|9] + [4|9] × [4|9] + [2|9] × [2|9] = [29|81]."] },
    ],
  },
];
