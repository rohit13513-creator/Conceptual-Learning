import { sec, SylPage, SylSection } from './types';

// Sources: AISSEE 2027 and RMS CET 2026 information bulletins (supplied by the school),
// sofworld.org class-wise syllabus pages, and the HBCSE Mathematical Olympiad brochure 2026-27.

export const SAINIK6: SylPage = {
  title: 'Sainik School, Class 6 entrance',
  subtitle: 'All India Sainik Schools Entrance Examination (AISSEE) 2027',
  facts: [['Questions', '125'], ['Marks', '300'], ['Time', '150 minutes'], ['Type', 'Multiple choice on an OMR sheet'], ['Negative marking', 'None']],
  source: 'From the AISSEE 2027 information bulletin.',
  notes: ['Please check the official bulletin of the year you are applying for, as it can change.'],
  subjects: [
    { name: 'Mathematics', note: '50 questions, 3 marks each, 150 marks.', sections: [sec('', 'Natural Numbers; LCM and HCF; Unitary Method; Fractions; Ratio and Proportion; Profit and Loss; Simplification; Average; Percentage; Area and Perimeter; Simple Interest; Lines and Angles; Complementary and Supplementary Angles; Conversion of Units; Roman Numerals; Types of Angles; Circle; Volume of Cube and Cuboids; Prime and Composite Numbers; Plane Figures; Decimal Numbers; Speed and Time; Operation on Numbers; Temperature; Arranging of Fractions')] },
    { name: 'Intelligence', note: '25 questions, 2 marks each, 50 marks.', sections: [sec('', 'Analogies (mathematical and verbal); Pattern (spatial and mathematical); Classification; Visual and Logical Reasoning; Series and Sequences; Critical Thinking and Problem Solving; Familial Relations')] },
    { name: 'Language', note: '25 questions, 2 marks each, 50 marks. English, Hindi or a regional language, on topics dealt with till Class 5.', sections: [sec('', 'Comprehension Passage; Preposition; Article; Vocabulary; Verbs and Type; Confusing Words; Question Tags; Types of Sentence; Tense Forms; Kinds of Nouns; Kinds of Pronouns; Correct Spelling; Ordering of Words in Sentence; Sentence Formation; Antonyms; Synonyms; Adjectives; Interjection; Idioms and Phrases; Collective Nouns; Number; Gender; Adverbs; Rhyming Words; Singular and Plural')] },
    { name: 'General Knowledge', note: '25 questions, 2 marks each, 50 marks.', sections: [sec('', 'National symbols of India; India at a glance; Art and culture of India (monuments, dance, music, religion, language, food and dress); Indian literary and cultural awards (current); National and international personalities and achievements (current); Indian defence system; Sports; National and international organisations; Solar system and our earth; Mountain terrain and lifestyle; Water cycle, evaporation and condensation; Energy (renewable and non-renewable); Climate (earthquake, flood and natural calamities); Use of water in daily life; Tasting, digestion and food preservation; Life of farmers, farming techniques, seed germination and dispersal; Tribal community and forest; Scientific devices used in daily life; Water pollution and microbial diseases; Relationship between humans and animals and their physical functions; Functions of plants, animals and humans; Super senses and young ones of animals')] },
  ],
};

export const RMS6: SylPage = {
  title: 'Rashtriya Military School (RMS), Class 6 entrance',
  subtitle: 'RMS Common Entrance Test (CET) 2026',
  facts: [['Written test', '4 papers, 50 marks each'], ['Time', '2 hours 30 minutes'], ['Sheet', 'OMR'], ['Negative marking', 'None'], ['Interview', '20 marks'], ['Standard', 'Class 5 level, English and Hindi']],
  source: 'From the RMS CET 2026 information bulletin.',
  notes: ['Please check the official bulletin of the year you are applying for, as it can change.'],
  subjects: [
    { name: 'English', note: '50 questions, 50 marks. You must score at least 35 per cent; these marks are not counted in the merit list.', sections: [sec('', 'Active and Passive Voice; Adjective; Adverb; Affirmative and Interrogative Sentences; Antonyms; Articles; Comprehension Passages; Conjunction; Constructions of Sentences; Error Correction; Gender; Modals; Noun and its kinds; Reported Speech; Sentences; Spelling Check; Synonyms; Verbs and Tense; Preposition; Vocabulary; Confusing Words; Question Tags; Kinds of Pronouns; Ordering of Words in a Sentence; Sentence Formation; Interjection; Idioms and Phrases; Collective Nouns; Numbers; Rhyming Words; Singular and Plural')] },
    { name: 'Intelligence Test', note: '50 marks, minimum 40 per cent.', sections: [sec('', 'Alphabetical Order of Words; Analogy; Blood Relation; Classification (odd one out); Clock and Calendar; Coding and Decoding; Decision Making; Direction Sense; Inserting Number; Non-verbal Reasoning; Puzzle; Ranking Test; Series')] },
    { name: 'Mathematics', note: '50 marks, minimum 40 per cent.', sections: [sec('', 'Arithmetic Operations; Capacity (volume); Data Handling; Fractional Numbers; Geometry (shapes and spatial understanding); Measurement; Mental Arithmetic; Money; Number System (whole numbers, natural numbers, playing with numbers); Pattern; Time; Weight; LCM and HCF; Unitary Method; Fractions; Ratio and Proportion; Profit and Loss; Simplification; Average; Percentage; Simple Interest; Conversion of Units; Roman Numerals; Types of Angles; Circle; Volume of Cube and Cuboids; Prime and Composite Numbers; Plane Figures; Speed and Time; Operation on Numbers; Temperature')] },
    { name: 'General Knowledge and Current Affairs', note: '50 marks, minimum 40 per cent.', sections: [sec('', 'Atomic Power Stations in India; Books and Authors; Discover India; Environmental Studies; Important Dates of the Year; Literature, Art and Music; Mapping the World; National Symbols of India; Nature and its Glory; Our Defence Forces; Reasoning (linguistic, logical, mathematical); Sports and Games; States of India; The Scientific World; Union Territories of India; Current Affairs, India and International; Scientific devices used in daily life; Major religions of India; Super senses; Relation between animals and human beings; Taste and digestion; Cooking and preserving techniques; Germination and seed dispersal; Traditional water harvesting; Experiments with water in everyday life; Water pollution and microbial diseases; Mountain terrain and lifestyle; Historical monuments; Shape of the Earth and gravitation; Non-renewable energy sources (fossil fuels); Food, culture, habitat and languages of various regions; Young ones of different animals; Functions of body parts of plants and animals; International organisations (United Nations, World Bank and others); Indian literary and cultural awards; Natural calamities (flood and earthquake); Evaporation, condensation and the water cycle; Life of farmers; Tribal communities and forest produce')] },
  ],
};

// ── SOF ───────────────────────────────────────────────────────────────────────────────────────────

export const SOF_CLASSES = [6, 7, 8, 9, 10, 11, 12] as const;

const IMO_MATHS: Record<number, string> = {
  6: 'Patterns in Mathematics; Lines and Angles; Number Play; Data Handling and Presentation; Prime Time; Perimeter and Area; Fractions; Playing with Constructions; Symmetry; The Other Side of Zero',
  7: 'Large Numbers Around Us; Arithmetic Expressions; Expressions using Letter-Numbers; Lines and Angles; Number Play; Triangles; Congruence of Triangles; Fractions; Decimals; Integers; Factors and Multiples; Data Handling; Constructions and Tilings; Simple Equations',
  8: 'A Square and A Cube; Exponents and Powers; A Story of Numbers; Quadrilaterals; Number Play; We Distribute, Yet Things Multiply; Proportional Reasoning; Fractions in Disguise; The Baudhayana-Pythagoras Theorem; Exploring Some Geometric Themes; Data Handling; Algebra Play; Area',
  9: 'Number Systems; Polynomials; Algebraic Identities; Coordinate Geometry; Linear Equations in Two Variables; Introduction to Euclid’s Geometry; Lines and Angles; Sequences and Progressions; Triangles; Quadrilaterals; Areas of Parallelograms and Triangles; Circles; Area and Perimeter; Constructions; Surface Areas and Volumes; Statistics; Introduction to Probability',
  10: 'Real Numbers; Polynomials; Pair of Linear Equations in Two Variables; Quadratic Equations; Arithmetic Progressions; Triangles; Coordinate Geometry; Introduction to Trigonometry; Some Applications of Trigonometry; Circles; Areas Related to Circles; Surface Areas and Volumes; Statistics; Probability',
  11: 'Sets, Relations and Functions; Logarithms; Principle of Mathematical Induction; Complex Numbers and Quadratic Equations; Linear Inequalities; Sequences and Series; Trigonometry; Straight Lines; Conic Sections; Permutations and Combinations; Binomial Theorem; Statistics; Limits and Derivatives; Probability; Introduction to 3-D Geometry',
  12: 'Relations and Functions; Inverse Trigonometric Functions; Matrices; Determinants; Continuity and Differentiability; Application of Derivatives; Integrals; Application of Integrals; Differential Equations; Vector Algebra; Three Dimensional Geometry; Linear Programming; Probability',
};

const IMO_APPLIED: Record<number, string> = {
  11: 'Numbers; Quantification; Numerical Applications; Sets, Relations and Functions; Sequences and Series; Permutations and Combinations; Mathematical Reasoning; Limits, Continuity and Differentiability; Probability; Descriptive Statistics; Basics of Financial Mathematics; Straight Lines; Circle; Parabola',
  12: 'Numbers; Quantification; Numerical Applications; Solutions of Simultaneous Linear Equations; Matrices; Determinants; Application of Derivatives; Integration; Application of Integrations; Differential Equations; Probability; Inferential Statistics; Index Numbers; Time-Based Data; Financial Mathematics; Linear Programming',
};

const IMO_ACHIEVERS_SENIOR: Record<number, string> = {
  11: 'Sets, Relations and Functions; Sequences and Series; Permutations and Combinations; Limits and Derivatives; Straight Lines; Circle; Parabola; Probability',
  12: 'Matrices; Determinants; Application of Derivatives; Integration; Application of Integrations; Differential Equations; Linear Programming; Probability',
};

const SOF_LEVELS = 'Level 1 has 60 per cent of its questions from the current class and 40 per cent from the previous class. The Achievers Section and Level 2 are from the current class only.';
const SOF_NINE = 'SOF’s own Class 9 list still shows some older chapter names. It is copied here as SOF has published it.';

export function sofImoPage(c: number): SylPage {
  const senior = c >= 11;
  const main: SylSection[] = senior
    ? [sec('Either: Mathematics', IMO_MATHS[c]), sec('Or: Applied Mathematics', IMO_APPLIED[c])]
    : [sec('', IMO_MATHS[c])];
  return {
    title: `SOF IMO, Class ${c}`,
    subtitle: 'SOF International Mathematics Olympiad',
    facts: [['Questions', '50'], ['Marks', '60'], ['Time', '1 hour']],
    source: `From the SOF IMO Class ${c} syllabus page on sofworld.org, read in December 2026.`,
    notes: c === 9 ? [SOF_LEVELS, SOF_NINE] : [SOF_LEVELS],
    subjects: [
      { name: 'Section 1: Verbal and Non-Verbal Reasoning', note: '15 questions, 1 mark each.', sections: [] },
      { name: senior ? 'Section 2: Mathematics or Applied Mathematics' : 'Section 2: Mathematics', note: '20 questions, 1 mark each.', sections: main },
      { name: senior ? 'Section 3: Quantitative Aptitude' : 'Section 3: Everyday Mathematics', note: senior ? '10 questions, 1 mark each. Based on the syllabus of Quantitative Aptitude.' : c >= 9 ? '10 questions, 1 mark each. Based on the syllabus of Mathematical Reasoning and Quantitative Aptitude.' : '10 questions, 1 mark each. Same syllabus as Section 2.', sections: [] },
      { name: 'Section 4: Achievers Section', note: senior ? '5 questions, 3 marks each.' : '5 questions, 3 marks each. Higher order thinking questions on the Section 2 syllabus.', sections: senior ? [sec('', IMO_ACHIEVERS_SENIOR[c])] : [] },
    ],
  };
}

const NSO_SCIENCE: Record<number, string> = {
  6: 'The Wonderful World of Science; Food and Its Components; Materials Around Us; A Journey through States of Water; Methods of Separation; The Living World and Its Diversity; Exploring Magnets; Measurement of Length and Motion; Temperature and Its Measurement; Beyond Earth; Natural Resources',
  7: 'The Ever-Evolving World of Science; Life Processes in Plants; Life Processes in Animals; Acidic, Basic and Neutral Substances; The World of Metals and Non-metals; Adolescence: A Stage of Growth and Change; Heat Transfer in Nature; Changes Around Us: Physical and Chemical; Measurement of Time and Motion; Electricity: Circuits and their Components; Light: Shadows and Reflections; Earth, Moon and the Sun',
  8: 'Exploring the Investigative World of Science; The Invisible Living World: Beyond Our Naked Eyes; Health: The Ultimate Treasure; Particulate Nature of Matter; Elements, Compounds and Mixtures; How Nature Works in Harmony; Exploring Forces; Solute, Solvent and Solutions; Electricity: Magnetic and Heating Effects; Light: Mirrors and Lenses; Our Home: Earth, a Unique Life Sustaining Planet; Pressure, Winds, Storms and Cyclones; Keeping Time with the Skies',
  9: 'Motion; Force and Laws of Motion; Gravitation; Work and Energy; Sound; Matter in Our Surroundings; Is Matter Around Us Pure?; Atoms and Molecules; Structure of the Atom; Cell: The Fundamental Unit of Life; Tissues; Diversity in Living Organisms; Human Health and Diseases; Improvement in Food Resources',
  10: 'Chemical Reactions and Equations; Acids, Bases and Salts; Metals and Non-metals; Carbon and Its Compounds; Life Processes; Control and Coordination; Reproduction in Organisms; Heredity; Light: Reflection and Refraction; The Human Eye and the Colourful World; Electricity; Magnetic Effects of Electric Current; Our Environment',
};

const NSO_SENIOR: Record<number, { physics: string; chemistry: string; biology: string }> = {
  11: {
    physics: 'Units and Measurements; Mechanics; Properties of Matter; Heat and Thermodynamics; Oscillations; Waves',
    chemistry: 'Some Basic Concepts of Chemistry; Structure of Atom; Classification of Elements and Periodicity in Properties; Chemical Bonding and Molecular Structure; Thermodynamics; Equilibrium; Redox Reactions; Organic Chemistry: Some Basic Principles and Techniques; Hydrocarbons',
    biology: 'Diversity in the Living World; Structural Organisation in Plants and Animals; Cell: Structure and Functions; Plant Physiology; Human Physiology',
  },
  12: {
    physics: 'Electricity and Magnetism; Electromagnetic Induction; Alternating Current; Electromagnetic Waves; Optics; Modern Physics; Semiconductor Electronics',
    chemistry: 'Solutions; Electrochemistry; Chemical Kinetics; The d- and f-Block Elements; Coordination Compounds; Haloalkanes and Haloarenes; Alcohols, Phenols and Ethers; Aldehydes, Ketones and Carboxylic Acids; Amines; Biomolecules',
    biology: 'Reproduction; Genetics and Evolution; Biology in Human Welfare; Biotechnology; Ecology',
  },
};

export function sofNsoPage(c: number): SylPage {
  const senior = c >= 11;
  const logical = { name: 'Section 1: Verbal and Non-Verbal Reasoning', note: '10 questions, 1 mark each.', sections: [] as SylSection[] };
  return {
    title: `SOF NSO, Class ${c}`,
    subtitle: 'SOF National Science Olympiad (SOF’s website now calls it the International Science Olympiad, ISO)',
    facts: [['Questions', '50'], ['Marks', '60'], ['Time', '1 hour']],
    source: `From the SOF Class ${c} science olympiad syllabus page on sofworld.org, read in December 2026.`,
    notes: c === 9 ? [SOF_LEVELS, SOF_NINE] : [SOF_LEVELS],
    subjects: senior
      ? [
          { name: 'Section 1: Physics and Chemistry', note: '25 questions, 1 mark each.', sections: [sec('Physics', NSO_SENIOR[c].physics), sec('Chemistry', NSO_SENIOR[c].chemistry)] },
          { name: 'Achievers Section', note: '5 questions, 3 marks each. Higher order thinking questions on Physics and Chemistry.', sections: [] },
          { name: 'Mathematics or Biology', note: '20 questions, 1 mark each.', sections: [sec('Either: Mathematics', IMO_MATHS[c]), sec('Or: Biology', NSO_SENIOR[c].biology)] },
        ]
      : [
          logical,
          { name: 'Section 2: Science', note: '35 questions, 1 mark each.', sections: [sec('', NSO_SCIENCE[c])] },
          { name: 'Section 3: Achievers Section', note: '5 questions, 3 marks each. Higher order thinking questions on the Section 2 syllabus.', sections: [] },
        ],
  };
}

// ── IOQM ──────────────────────────────────────────────────────────────────────────────────────────

export const IOQM: SylPage = {
  title: 'IOQM',
  subtitle: 'Indian Olympiad Qualifier in Mathematics, 2026-27',
  facts: [['Who', 'Classes 8 to 12, within the age limits'], ['Questions', '30 (10 of 2 marks, 10 of 3, 10 of 5)'], ['Marks', '100'], ['Time', '3 hours'], ['Answers', 'A number from 00 to 99, on an OMR sheet'], ['Negative marking', 'None'], ['Languages', 'English and Hindi']],
  source: 'From the Mathematical Olympiads brochure 2026-27 of the Homi Bhabha Centre for Science Education (olympiads.hbcse.tifr.res.in). IOQM is conducted by the Mathematics Teachers’ Association (India).',
  notes: [
    'IOQM is the first stage of India’s official Mathematical Olympiad programme. It is not the same exam as the SOF IMO.',
    'The organisers say this list is not exhaustive: later rounds may ask topics not named here.',
  ],
  subjects: [
    { name: 'School Mathematics', note: 'All the topics in the NCERT Mathematics books of Classes 8, 9, 10, 11 and 12.', sections: [] },
    { name: 'Algebra', sections: [sec('', 'Inequalities; Progressions (A.P., G.P., H.P.); Theory of indices; System of linear equations; Theory of equations; Binomial theorem and properties of binomial coefficients; Complex numbers; Polynomials in one and two variables; Functional equations; Sequences')] },
    { name: 'Geometry', sections: [sec('', 'Triangles, quadrilaterals, circles and their properties; Standard Euclidean constructions; Concurrency and collinearity (theorems of Ceva and Menelaus); Basic trigonometric identities; Compound, multiple and submultiple angles; General solutions; Sine rule and cosine rule; Properties of triangles and polygons; Coordinate geometry (straight line, circle, conics, 3-D geometry); Vectors')] },
    { name: 'Combinatorics', sections: [sec('', 'Basic enumeration; Pigeonhole principle and its applications; Recursion; Elementary graph theory')] },
    { name: 'Number Theory', sections: [sec('', 'Divisibility in the integers (division algorithm, greatest common divisor, Euclidean algorithm); The Diophantine equation ax + by = c; Fundamental Theorem of Arithmetic; Basic properties of congruence; Linear congruences; Chinese Remainder Theorem; Fermat’s Little Theorem; Wilson’s Theorem; Euler’s Phi function and Euler’s generalisation of Fermat’s Theorem; Pythagorean triples; Diophantine equations')] },
  ],
};
