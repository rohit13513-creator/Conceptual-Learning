import { chapters, sec, SylPage } from './types';

// Source: CBSE subject syllabi for 2026-27 (cbseacademic.nic.in); Class 9 and 10 book contents from ncert.nic.in.
const SOURCE = 'From the CBSE subject syllabi for 2026-27 (cbseacademic.nic.in) and the contents pages of the NCERT textbooks. Read in December 2026.';
const NOTES = ['Other languages, Sanskrit and skill subjects are not listed here.'];

export const CLASS9: SylPage = {
  title: 'Class 9, CBSE Board',
  subtitle: 'Session 2026-27',
  source: SOURCE,
  notes: NOTES,
  subjects: [
    { name: 'Mathematics', book: 'Ganita Manjari', note: 'Annual paper 80 marks, internal assessment 20 marks.', sections: [
      sec('Number System (7 marks)', 'Number System'),
      sec('Algebra (20 marks)', 'Introduction to Polynomials; Sequences and Progressions; Exploring Algebraic Identities; Linear Equations in Two Variables'),
      sec('Coordinate Geometry (4 marks)', 'Coordinate Geometry'),
      sec('Geometry (25 marks)', 'Introduction to Euclid’s Geometry: Axioms and Postulates; Lines and Angles; Triangles: Congruence Theorems; Quadrilaterals (4-gons); Circles'),
      sec('Mensuration (14 marks)', 'Area and Perimeter; Surface Area and Volume'),
      sec('Statistics and Probability (10 marks)', 'Statistics; Introduction to Probability'),
    ] },
    { name: 'Science', book: 'Exploration', note: 'Annual paper 80 marks: World of Living 27, Matter 25, Motion, Force, Work and Sound 23, Earth as a System 5. Internal assessment 20 marks.', sections: chapters('Exploration: Entering the World of Secondary Science; Cell: The Building Block of Life; Tissues in Action; Describing Motion Around Us; Exploring Mixtures and their Separation; How Forces Affect Motion; Work, Energy, and Simple Machines; Journey Inside the Atom; Atomic Foundations of Matter; Sound Waves: Characteristics and Applications; Reproduction: How Life Continues; Patterns in Life: Diversity and Classification; Earth as a System: Energy, Matter, and Life') },
    { name: 'Social Science', book: 'Social Science, Parts 1 and 2', sections: [
      sec('Part 1', 'Understanding Social Science; Shaping of the Earth’s Surface; Atmosphere and Climate; Early Humans and Beginning of Civilisation; State and Society (up to 1000 CE); Democracy; Elections; Building Blocks in Economics; The Price Puzzle: What Drives the Market'),
      sec('Part 2', 'Oceans and Life; Life on Earth; Resistance and Resilience (1000 CE to 1700 CE); India and the World I (1900 BCE to 1200 CE); Authority; From Ideas to Startups; Smart Ways to Manage Your Finances'),
    ] },
    { name: 'English', book: 'Kaveri', note: 'Reading 20 marks, Writing and Grammar 30, Literature 30, Internal assessment 20.', sections: chapters('How I Taught My Grandmother to Read; The Pot Maker; Winds of Change; Vitamin-M; The World of Limitless Possibilities; Twin Melodies; Carrier of Words; Follow That Dream') },
    { name: 'Hindi', book: 'गंगा', hindi: true, sections: [
      sec('गद्य खंड', 'दो बैलों की कथा; क्या लिखूँ?; संवादहीन; ऐसी भी बातें होती हैं (लता मंगेशकर से साक्षात्कार); आखिरी चट्टान तक; रीढ़ की हड्डी; मैं और मेरा देश'),
      sec('काव्य खंड', 'पद (रैदास); राम-लक्ष्मण-परशुराम संवाद; भारति, जय, विजयकरे!; झाँसी की रानी; घर की याद'),
      sec('व्याकरण', 'उपसर्ग और प्रत्यय; संज्ञा, सर्वनाम, विशेषण, क्रिया; अर्थ की दृष्टि से वाक्य-भेद; अलंकार: अनुप्रास, यमक, श्लेष'),
      sec('लेखन', 'अनुच्छेद लेखन; अनौपचारिक पत्र; संवाद लेखन; सूचना लेखन'),
    ] },
  ],
};

export const CLASS10: SylPage = {
  title: 'Class 10, CBSE Board',
  subtitle: 'Session 2026-27',
  source: SOURCE,
  notes: NOTES,
  subjects: [
    { name: 'Mathematics', book: 'NCERT Mathematics, Class 10', note: 'Board paper 80 marks, internal assessment 20 marks.', sections: [
      sec('Number Systems (6 marks)', 'Real Numbers'),
      sec('Algebra (20 marks)', 'Polynomials; Pair of Linear Equations in Two Variables; Quadratic Equations; Arithmetic Progressions'),
      sec('Coordinate Geometry (6 marks)', 'Coordinate Geometry'),
      sec('Geometry (15 marks)', 'Triangles; Circles'),
      sec('Trigonometry (12 marks)', 'Introduction to Trigonometry; Trigonometric Identities; Heights and Distances'),
      sec('Mensuration (10 marks)', 'Areas Related to Circles; Surface Areas and Volumes'),
      sec('Statistics and Probability (11 marks)', 'Statistics; Probability'),
    ] },
    { name: 'Science', book: 'NCERT Science, Class 10', note: 'Board paper 80 marks, internal assessment 20 marks.', sections: [
      sec('Chemical Substances: Nature and Behaviour (25 marks)', 'Chemical Reactions and Equations; Acids, Bases and Salts; Metals and Non-metals; Carbon and its Compounds', 'Periodic Classification of Elements is assessed only in school (formative).'),
      sec('World of Living (25 marks)', 'Life Processes; Control and Coordination; Reproduction; Heredity', 'Evolution is assessed only in school (formative).'),
      sec('Natural Phenomena (12 marks)', 'Light: Reflection and Refraction; The Human Eye and the Colourful World'),
      sec('Effects of Current (13 marks)', 'Electricity; Magnetic Effects of Electric Current', 'Electric motor, electromagnetic induction and the electric generator are assessed only in school (formative).'),
      sec('Natural Resources (5 marks)', 'Our Environment'),
    ] },
    { name: 'Social Science', note: 'Board paper 80 marks (20 for each of the four parts), internal assessment 20 marks.', sections: [
      sec('History: India and the Contemporary World II', 'The Rise of Nationalism in Europe; Nationalism in India; The Making of a Global World; The Age of Industrialisation; Print Culture and the Modern World'),
      sec('Geography: Contemporary India II', 'Resources and Development; Forest and Wildlife Resources; Water Resources; Agriculture; Minerals and Energy Resources; Manufacturing Industries; Lifelines of National Economy'),
      sec('Political Science: Democratic Politics II', 'Power Sharing; Federalism; Gender, Religion and Caste; Political Parties; Outcomes of Democracy'),
      sec('Economics: Understanding Economic Development', 'Development; Sectors of the Indian Economy; Money and Credit; Globalisation and the Indian Economy; Consumer Rights (project work)'),
    ], },
    { name: 'English (Language and Literature)', note: 'Reading 20 marks, Writing and Grammar 20, Literature 40, Internal assessment 20.', sections: [
      sec('First Flight: Prose', 'A Letter to God; Nelson Mandela: Long Walk to Freedom; Stories About Flying; From the Diary of Anne Frank; Glimpses of India; Mijbil the Otter; Madam Rides the Bus; The Sermon at Benares; The Proposal (play)'),
      sec('First Flight: Poems', 'Dust of Snow; Fire and Ice; A Tiger in the Zoo; How to Tell Wild Animals; The Ball Poem; Amanda!; The Trees; Fog; The Tale of Custard the Dragon; For Anne Gregory'),
      sec('Footprints Without Feet', 'A Triumph of Surgery; The Thief’s Story; The Midnight Visitor; A Question of Trust; Footprints Without Feet; The Making of a Scientist; The Necklace; Bholi; The Book that Saved the Earth'),
      sec('Grammar and Writing', 'Determiners; Tenses; Modals; Subject-verb concord; Reported speech; Formal letter; Analytical paragraph'),
    ] },
    { name: 'Hindi (Course A)', book: 'क्षितिज भाग 2 और कृतिका भाग 2', hindi: true, note: 'अपठित बोध 14, व्याकरण 16, पाठ्यपुस्तक 30, लेखन 20 अंक। आंतरिक मूल्यांकन 20 अंक।', sections: [
      sec('क्षितिज: काव्य खंड', 'सूरदास के पद; राम-लक्ष्मण-परशुराम संवाद; आत्मकथ्य; उत्साह और अट नहीं रही है; यह दंतुरित मुसकान और फसल; संगतकार'),
      sec('क्षितिज: गद्य खंड', 'नेताजी का चश्मा; बालगोबिन भगत; लखनवी अंदाज़; एक कहानी यह भी; नौबतखाने में इबादत; संस्कृति'),
      sec('कृतिका', 'माता का अँचल; साना-साना हाथ जोड़ि; मैं क्यों लिखता हूँ?'),
      sec('व्याकरण', 'रचना के आधार पर वाक्य भेद; वाच्य; पद परिचय; अलंकार: उपमा, रूपक, उत्प्रेक्षा, अतिशयोक्ति, मानवीकरण'),
      sec('लेखन', 'अनुच्छेद लेखन; पत्र लेखन; स्ववृत्त या ई-मेल लेखन; विज्ञापन या संदेश लेखन'),
    ] },
  ],
};
