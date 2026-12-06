import type { CTopic } from "./carbonNotesTypes";
import { ex } from "./ppNotesA";

// Topics 17 to 27: powers of 10, standard form, estimation, growth, large numbers and the number game (solved examples 49 to 76).

export const PP_C: CTopic[] = [
  {
    id: "p17", category: "Powers of 10", title: "Powers of 10", heading: "Place Value Again",
    sub: "Every number is a sum of powers of 10.",
    blocks: [
      { t: "p", s: "Place values are powers of 10:" },
      { t: "eq", lines: ["47561 = (4 × 10^{4}) + (7 × 10^{3}) + (5 × 10^{2})", "+ (6 × 10^{1}) + (1 × 10^{0})"] },
      { t: "p", s: "Decimal places use **negative** powers: tenths are 10^{−1}, hundredths 10^{−2} and thousandths 10^{−3}." },
      { t: "dia", id: "pp_place" },
      ex(49, "Write using powers of 10: (i) 172 (ii) 5642 (iii) 6374.", ["(i) 172 = (1 × 10^{2}) + (7 × 10^{1}) + (2 × 10^{0})", "(ii) 5642 = (5 × 10^{3}) + (6 × 10^{2}) + (4 × 10^{1}) + (2 × 10^{0})", "(iii) 6374 = (6 × 10^{3}) + (3 × 10^{2}) + (7 × 10^{1}) + (4 × 10^{0})"], "as written above"),
      ex(50, "Write the number (3 × 10^{3}) + (5 × 10^{1}) + (7 × 10^{−2}).", ["3000 + 50 + 0.07"], "3050.07"),
      ex(51, "If 12^{2} = 144, find (i) (1.2)^{2} (ii) (0.12)^{2} (iii) (0.012)^{2} (iv) 120^{2}.", ["(i) 1.2 = 12 × 10^{−1}, so (1.2)^{2} = 144 × 10^{−2} = 1.44", "(ii) 144 × 10^{−4} = 0.0144", "(iii) 144 × 10^{−6} = 0.000144", "(iv) 144 × 10^{2} = 14,400"], "as worked above"),
    ],
  },
  {
    id: "p18", category: "Standard form", title: "Scientific Notation", heading: "Writing Huge Numbers",
    sub: "A number from 1 to below 10, times a power of 10.",
    blocks: [
      { t: "p", s: "Very large numbers are hard to read and a zero is easily missed. Missing one zero turns ₹50,000 into ₹5,000." },
      { t: "key", title: "Scientific notation (standard form)", s: "x × 10^{y}, where x is at least 1 and less than 10, and y is an integer. x is the **coefficient** and y is the **exponent**." },
      { t: "p", s: "5900 = 590 × 10^{1} = 59 × 10^{2} = **5.9 × 10^{3}** = 0.59 × 10^{4}. Only the bold one is in standard form." },
      { t: "dia", id: "pp_standard" },
      { t: "ol", items: ["Place the decimal point after the first non-zero digit.", "Count how many places the point moved.", "That count is the exponent: **positive** if the point moved left, **negative** if it moved right."] },
      { t: "h", s: "Why the exponent matters most" },
      { t: "p", s: "Mumbai’s 2 crore is 2 × 10^{7}. Changing the 2 to 3 adds half as much again. Changing the 7 to 8 makes it **ten times** as big." },
      { t: "p", s: "The digits in the coefficient show how well a number is known: Kohima’s 1,42,395 is 1.42 × 10^{5}, or only 1.4 × 10^{5}." },
      ex(52, "Express in standard form: (i) 59,853 (ii) 65,950 (iii) 34,30,000 (iv) 70,04,00,00,000.", ["(i) 5.9853 × 10^{4}", "(ii) 6.595 × 10^{4}", "(iii) 3.43 × 10^{6}", "(iv) 7.004 × 10^{10}"], "as written above"),
      ex(53, "Write in standard form: (i) the Sun is 30,00,00,00,00,00,00,00,00,000 m from the centre of the Milky Way (ii) the galaxy has 1,00,00,00,00,000 stars (iii) the Earth’s mass is 59,76,00,00,00,00,00,00,00,00,00,000 kg.", ["(i) 21 digits: 3 × 10^{20} m", "(ii) 12 digits: 1 × 10^{11} stars", "(iii) 25 digits: 5.976 × 10^{24} kg"], "as written above"),
    ],
  },
  {
    id: "p19", category: "Standard form", title: "Comparing and Calculating", heading: "Using Standard Form",
    sub: "Compare exponents first.",
    blocks: [
      { t: "dia", id: "pp_planets" },
      ex(54, "Sun to Saturn is 1.4335 × 10^{12} m, Saturn to Uranus 1.439 × 10^{12} m and Sun to Earth 1.496 × 10^{11} m. Which is the smallest?", ["Compare the exponents first: 10^{11} is smaller than 10^{12}.", "Between the other two, the coefficients 1.4335 and 1.439 decide."], "the Sun to Earth distance"),
      ex(55, "Write 0.00056 in standard form.", ["The point moves 4 places right to give 5.6."], "5.6 × 10^{−4}"),
      ex(56, "Find (3 × 10^{4}) × (4 × 10^{5}) in standard form.", ["(3 × 4) × 10^{4+5} = 12 × 10^{9}", "12 = 1.2 × 10^{1}"], "1.2 × 10^{10}"),
      ex(57, "The world has about 10^{9} sheep and about 10^{9} goats. Which of these give the total: 20^{9}, 10^{11}, 10^{10}, 10^{18}, 2 × 10^{9}, 10^{9} + 10^{9}?", ["10^{9} + 10^{9} = 2 × 10^{9}", "Adding powers does **not** add the exponents."], "2 × 10^{9} and 10^{9} + 10^{9}"),
    ],
  },
  {
    id: "p20", category: "Estimation", title: "Estimation and Thought Experiments", heading: "Guess, Then Estimate",
    sub: "Sensible assumptions and rough sums.",
    blocks: [
      { t: "p", s: "A **thought experiment** explores a question by careful thinking and rough calculation instead of exact measurement." },
      { t: "ol", items: ["**Guess:** a quick answer without calculating.", "**Estimate:** relate the quantities, assume sensible values for the unknowns, calculate and compare with the guess."] },
      { t: "note", title: "Remember", s: "Different assumptions give different answers, and that is fine." },
      { t: "p", s: "**Tulābhāra** is the practice of offering goods equal to a person’s weight. **Pādayātra** is walking long distances as a pilgrimage, such as the Pandharpur Wari or the Kānwar Yatra." },
      ex(58, "Find the worth of jaggery equal to Roxie’s weight, and of wheat equal to Estu’s weight.", ["Assume Roxie weighs 45 kg and jaggery costs ₹70 per kg: 45 × 70 = 3150", "Assume Estu weighs 50 kg and wheat costs ₹50 per kg: 50 × 50 = 2500"], "₹3150 and ₹2500"),
      ex(59, "How many 1-rupee coins balance a weight of 45 kg?", ["Assume one coin weighs about 4 g.", "45 kg = 45,000 g", "Coins = [45,000|4] = 11,250"], "about 11,000 coins, nearly 1.1 × 10^{4}"),
      ex(60, "A group walked about 400 km on pādayātra. How long ago did they start?", ["Assume 4 km per hour for 8 hours a day: 32 km a day.", "Days = [400|32] = 12.5"], "about 13 days ago"),
      ex(61, "How many times could a person walk around the Earth (40,000 km) in a lifetime, walking non-stop?", ["Assume 5 km per hour and a lifetime of 70 years.", "Distance = 5 × 24 × 365 × 70 = 30,66,000 km", "Rounds = [30,66,000|40,000] ≈ 76.6"], "about 76 complete rounds"),
    ],
  },
  {
    id: "p21", category: "Estimation", title: "Ladder to the Moon, Age in Hours", heading: "More Estimates",
    sub: "Change the units first.",
    blocks: [
      { t: "dia", id: "pp_ladder" },
      ex(62, "A ladder reaches the Moon (3,84,400 km away) with a 20 cm gap between steps. How many steps does it have?", ["3,84,400 km = 3.844 × 10^{10} cm", "Steps = [3.844 × 10^{10}|20]"], "1,92,20,00,000 steps ≈ 1.922 × 10^{9}"),
      ex(63, "Roxie is 4840 days old. How old is she in hours? What could ‘69,70,710 … old’ mean?", ["Hours = 4840 × 24 = 1,16,160", "Minutes = 4840 × 24 × 60 = 69,69,600"], "1,16,160 hours; 69,70,710 is her age in minutes (about 4841 days)"),
      ex(64, "How old is a person who has lived for a million seconds?", ["1 day = 24 × 60 × 60 = 86,400 seconds", "[10^{6}|86,400] ≈ 11.6"], "about 11 and a half days"),
    ],
  },
  {
    id: "p22", category: "Growth", title: "Linear and Exponential Growth", heading: "Adding or Multiplying",
    sub: "Slow and steady against doubling.",
    blocks: [
      { t: "table", head: ["Linear growth", "Exponential growth"], rows: [["Adds the same amount each step", "Multiplies by the same number each step"], ["Additive", "Multiplicative"], ["Grows steadily", "Starts slowly, then grows very fast"], ["Saving ₹10 every day", "Lotuses doubling every day"]] },
      { t: "dia", id: "pp_growth" },
      { t: "p", s: "Reaching the Moon takes 1,92,20,00,000 ladder steps of linear growth but only 46 folds of exponential growth." },
      ex(65, "There are 5 bottles in a container, and a new container is brought in every day. How many bottles are there after 40 days?", ["Each day adds 5 bottles, so the growth is linear.", "Bottles = 5 × 40"], "200 bottles (2 × 10^{2})"),
      ex(66, "Linear or exponential: (i) ₹100 is added to a box every week (ii) bacteria double every hour (iii) a plant grows 2 cm every day.", ["(i) Same amount added", "(ii) Same number multiplied", "(iii) Same amount added"], "linear, exponential, linear"),
      ex(67, "Offer A: ₹1000 every day for 30 days. Offer B: 1 paisa on day 1, doubled every day, for 30 days. Compare what is given on day 30.", ["Offer A on day 30: ₹1000", "Offer B on day 30: 2^{29} paise = 53,68,70,912 paise"], "Offer B gives ₹53,68,709.12 on day 30 alone"),
    ],
  },
  {
    id: "p23", category: "Large numbers", title: "Living Things in Powers of 10", heading: "Getting a Sense of Size",
    sub: "From 2 rhinos to 20 quadrillion ants.",
    blocks: [
      { t: "p", s: "A lakh is 10^{5}, a crore 10^{7}, an arab 10^{9}, a million 10^{6} and a billion 10^{9}." },
      { t: "dia", id: "pp_living" },
      { t: "table", head: ["Living thing", "Estimated number", "Standard form"], rows: [["Northern white rhinos (2025)", "2", "2 × 10^{0}"], ["Hainan gibbons (2024)", "42", "≈ 4 × 10^{1}"], ["Kakapo (2025)", "242", "≈ 2 × 10^{2}"], ["Komodo dragons", "fewer than 3000", "≈ 3 × 10^{3}"], ["Maned wolves (2005)", "more than 17,000", "1.7 × 10^{4}"], ["African elephants (2018)", "4.15 lakh", "≈ 4 × 10^{5}"], ["American alligators (2025)", "50 lakh", "5 × 10^{6}"], ["Camels", "3.5 crore", "3.5 × 10^{7}"], ["Water buffaloes", "20 crore", "2 × 10^{8}"], ["Starlings", "1.3 arab", "1.3 × 10^{9}"], ["Humans (2025)", "8.2 arab", "8.2 × 10^{9}"], ["Chickens", "33 billion", "3.3 × 10^{10}"], ["Trees (2023)", "3 trillion", "3 × 10^{12}"], ["Mosquitoes (2023)", "110 trillion", "1.1 × 10^{14}"], ["Antarctic krill", "500 trillion", "5 × 10^{14}"], ["Beetles", "1 quadrillion", "1 × 10^{15}"], ["Ants", "20 quadrillion", "2 × 10^{16}"]] },
      { t: "p", s: "Even larger: about 10^{21} grains of sand on Earth, 2 × 10^{23} stars in the observable universe and 2 × 10^{25} drops of water." },
      ex(68, "With about 8 × 10^{9} people and 4 × 10^{5} African elephants, are there nearly 20,000 people for every elephant?", ["People for each elephant = [8 × 10^{9}|4 × 10^{5}]", "= 2 × 10^{4}"], "yes, about 20,000"),
      ex(69, "(i) How many ants are there for every human? (ii) How many flocks of 10,000 starlings could there be?", ["(i) [2 × 10^{16}|8 × 10^{9}] = 2.5 × 10^{6}", "(ii) [1.3 × 10^{9}|10^{4}] = 1.3 × 10^{5}"], "2.5 × 10^{6} ants per human; 1.3 × 10^{5} flocks"),
    ],
  },
  {
    id: "p24", category: "Large numbers", title: "Calculating with Large Numbers", heading: "Leaves, Bees and Sheets",
    sub: "Multiply the coefficients, add the exponents.",
    blocks: [
      ex(70, "(i) If each tree has about 10^{4} leaves, find the leaves on all trees. (ii) How many sheets of 0.001 cm stacked together reach the Moon?", ["(i) (3 × 10^{12}) × 10^{4} = 3 × 10^{16}", "(ii) Moon distance = 3.844 × 10^{10} cm and one sheet = 10^{−3} cm", "Sheets = [3.844 × 10^{10}|10^{−3}] = 3.844 × 10^{13}"], "3 × 10^{16} leaves; 3.844 × 10^{13} sheets"),
      ex(71, "(i) Each of 8.2 × 10^{9} people owns 30 pieces of clothing. Find the total. (ii) There are 100 million bee colonies of about 50,000 bees each. Find the number of bees.", ["(i) 8.2 × 10^{9} × 30 = 246 × 10^{9} = 2.46 × 10^{11}", "(ii) 10^{8} × 5 × 10^{4} = 5 × 10^{12}"], "2.46 × 10^{11} pieces; 5 × 10^{12} bees"),
      ex(72, "(i) A human body has about 38 trillion bacterial cells. Find the bacteria in all 8.2 × 10^{9} humans. (ii) Find the time spent eating in a lifetime of 70 years at 1 hour a day.", ["(i) 3.8 × 10^{13} × 8.2 × 10^{9} = 31.16 × 10^{22} = 3.116 × 10^{23}", "(ii) 3600 × 365 × 70 = 9,19,80,000 seconds"], "3.116 × 10^{23} bacteria; 9.198 × 10^{7} seconds"),
    ],
  },
  {
    id: "p25", category: "Large numbers", title: "Time in Powers of 10", heading: "From a Second to the Universe",
    sub: "Each step is ten times longer.",
    blocks: [
      { t: "dia", id: "pp_time" },
      { t: "table", head: ["Seconds", "About", "Example"], rows: [["10^{0}", "1 second", "A ball thrown up falls back in a few seconds"], ["10^{1}", "10 seconds", "Blood goes round the body in 10 to 20 s"], ["10^{2}", "1.6 minutes", "Sunlight reaches the Earth in about 5 × 10^{2} s"], ["10^{3}", "16.6 minutes", "A low satellite circles the Earth in about 5.5 × 10^{3} s"], ["10^{4}", "2.7 hours", "A meal takes 2 to 4 hours to leave the stomach"], ["10^{5}", "1.16 days", "An adult mayfly lives about a day (≈ 9 × 10^{4} s)"], ["10^{6}", "11.57 days", "A 12-day holiday (about 1.04 × 10^{6} s)"], ["10^{7}", "3.8 months", "Mangalyaan took 298 days (≈ 2.57 × 10^{7} s)"], ["10^{8}", "3.17 years", "Most dogs live 3 to 15 years"], ["10^{9}", "31.7 years", "Halley’s comet returns every 75 to 79 years"], ["10^{11}", "3,170 years", "The oldest living tree is about 5000 years old"], ["10^{14}", "3.17 million years", "Terror-bird fossil, 15 million years old"], ["10^{15}", "3.17 crore years", "Dinosaurs died out 6.6 crore years ago"], ["10^{16}", "31.7 crore years", "Land plants began 47 crore years ago"], ["10^{17}", "3.17 billion years", "The Earth is 4.5 billion years old"]] },
      { t: "p", s: "10^{6} seconds is less than a fortnight, but 10^{9} seconds is about 31 years. 10^{18} seconds ago the universe did not exist." },
      ex(73, "(i) Counting one star every second, how long to count 2 × 10^{23} stars? (ii) Drinking a 200 mL glass every 10 seconds, how long to drink all the water on Earth (2 × 10^{25} drops, 16 drops in a mL)?", ["(i) 2 × 10^{23} seconds", "(ii) Water = [2 × 10^{25}|16] = 1.25 × 10^{24} mL", "Glasses = [1.25 × 10^{24}|200] = 6.25 × 10^{21}", "Time = 6.25 × 10^{21} × 10"], "2 × 10^{23} s; 6.25 × 10^{22} s"),
      ex(74, "What was the date 1 billion (10^{9}) seconds before 3 December 2026?", ["[10^{9}|86,400] ≈ 11,574 days ≈ 31.7 years", "Count 11,574 days back from 3 December 2026."], "about 27 March 1995"),
    ],
  },
  {
    id: "p26", category: "Large numbers", title: "Names of Large Numbers", heading: "Lakh to Googol",
    sub: "Indian and international names.",
    blocks: [
      { t: "dia", id: "pp_names" },
      { t: "table", head: ["Indian name", "Value"], rows: [["Lakh", "10^{5}"], ["Crore", "10^{7}"], ["Arab", "10^{9}"], ["Kharab", "10^{11}"], ["Neel", "10^{13}"], ["Padma", "10^{15}"], ["Shankh", "10^{17}"], ["Maha shankh", "10^{19}"]] },
      { t: "table", head: ["International name", "Value"], rows: [["Million", "10^{6}"], ["Billion", "10^{9}"], ["Trillion", "10^{12}"], ["Quadrillion", "10^{15}"], ["Quintillion", "10^{18}"], ["Sextillion", "10^{21}"], ["Septillion", "10^{24}"], ["Octillion", "10^{27}"], ["Nonillion", "10^{30}"], ["Decillion", "10^{33}"]] },
      { t: "p", s: "The first part of an international name tells how many times 1000 multiplies the first 1000. For example bi = 2, so a billion = 1000 × 1000^{2} = 10^{9}." },
      { t: "ul", items: ["**Googol:** 10^{100}. **Googolplex:** 10 raised to the power googol.", "Atoms in the universe: about 10^{78} to 10^{82}.", "Largest banknote ever printed: 1 sextillion (10^{21}) pengő, Hungary, 1946 (never issued).", "In 2009 Zimbabwe printed a 100 trillion (10^{14}) dollar note, worth about 30 US dollars then."] },
      { t: "h", s: "Number names in old Indian texts" },
      { t: "ul", items: ["The **Lalitavistara** (Buddhist, 1st century BCE) names odd powers of 10 up to 10^{53} (tallakshana).", "**Mahāvīrāchārya** lists 24 terms, up to 10^{23}, in the Gaṇita-sāra-saṅgraha.", "The Jaina text **Amalasiddhi** names every power of 10 up to 10^{96} (dasha-ananta).", "The Pali grammar of **Kāccāyana** lists names up to 10^{140} (asaṅkhyeya)."] },
    ],
  },
  {
    id: "p27", category: "Number game", title: "Tremendous in Ten", heading: "The Biggest Number Wins",
    sub: "Ten seconds to write a huge number.",
    blocks: [
      { t: "ol", items: ["Each player has 10 seconds.", "Each writes a number or expression using only the digits 0 to 9 and arithmetic operations.", "The larger value wins the round.", "Rules can change each round, such as ‘only addition’ or ‘exponents allowed’."] },
      ex(75, "Round 1: Roxie writes 10000000000000 and Estu writes 999999 × 999999. Who wins?", ["Roxie’s number = 10^{13}", "Estu’s number is less than 10^{6} × 10^{6} = 10^{12}"], "Roxie wins"),
      ex(76, "Round 2: Roxie writes 10^{1000} + 10^{1000} + 10^{1000} + 10^{1000}, and Estu writes 10^{1000000} × 9000. Who wins?", ["Roxie’s number = 4 × 10^{1000}", "Estu’s number = 9 × 10^{1000003}"], "Estu wins by a huge margin"),
    ],
  },
];
