import { JEE_CHEMISTRY, JEE_MATHS, JEE_PHYSICS, NEET_BIOLOGY, NEET_CHEMISTRY, NEET_PHYSICS } from './jeeNeet';
import { BITSAT_SUBJECTS } from './bitsat';
import { NDA_GK, NDA_MATHS } from './nda';
import { MATH_OLYMPIAD, MATH_OLYMPIAD_NOTES, NSE_ASTRONOMY, NSE_BIOLOGY, NSE_CHEMISTRY, NSE_JUNIOR_SCIENCE, NSE_PHYSICS } from './hbcse';
import type { SylPage } from './types';

// Entrance exams after Class 12. Every page is made from the exam body's own published syllabus.

export const JEE_MAIN: SylPage = {
  title: 'JEE Main',
  subtitle: 'Joint Entrance Examination (Main) 2027, conducted by the National Testing Agency',
  facts: [['Paper 1 (B.E. and B.Tech.)', '75 questions, 300 marks'], ['Time', '3 hours'], ['Mode', 'Computer based test'], ['Each subject', '20 multiple choice and 5 numerical answer questions'], ['Marking', '+4 for a correct answer, minus 1 for a wrong one']],
  source: 'From the JEE (Main) 2027 syllabus and information bulletin on jeemain.nta.nic.in.',
  notes: ['Paper 1 is for B.E. and B.Tech. Papers 2A (B.Arch.) and 2B (B.Planning) use the same Mathematics syllabus, with the extra parts shown at the end.', 'Please check the official bulletin for the dates and any change.'],
  subjects: [
    { name: 'Mathematics', note: 'Paper 1: 20 multiple choice and 5 numerical questions, 100 marks.', sections: JEE_MATHS },
    { name: 'Physics', note: 'Paper 1: 20 multiple choice and 5 numerical questions, 100 marks.', sections: JEE_PHYSICS },
    { name: 'Chemistry', note: 'Paper 1: 20 multiple choice and 5 numerical questions, 100 marks.', sections: JEE_CHEMISTRY },
    {
      name: 'Paper 2A (B.Arch.) and Paper 2B (B.Planning): Aptitude Test',
      note: 'Both papers also have a Mathematics part, which is the Mathematics syllabus above.',
      sections: [
        { title: 'Unit 1', text: 'Awareness of persons, buildings, materials, objects and textures related to architecture and the built environment. Visualising three-dimensional objects from two-dimensional drawings. Visualising different sides of three-dimensional objects. Analytical reasoning and mental ability (visual, numerical and verbal).' },
        { title: 'Unit 2: Three-dimensional perception', text: 'Understanding and appreciation of scale and proportions of objects, building forms and elements, colour, texture, harmony and contrast. Design and drawing of geometrical or abstract shapes and patterns in pencil. Transformation of forms, both 2D and 3D: union, subtraction, rotation, development of surfaces and volumes. Generation of plans, elevations and 3D views of objects. Creating two-dimensional and three-dimensional compositions using given shapes and forms.' },
      ],
    },
    { name: 'Paper 2A (B.Arch.): Drawing Test', note: 'Done on a drawing sheet. Bring pencils, a geometry box, erasers, colour pencils and crayons.', sections: [{ text: 'Sketching of scenes and activities from memory of urbanscape (public space, market, festivals, street scenes, monuments, recreational spaces and so on), landscape (riverfronts, jungle, gardens, trees, plants and so on) and rural life.' }] },
    {
      name: 'Paper 2B (B.Planning): Planning',
      sections: [
        { title: 'Unit 1: General Awareness', text: 'General knowledge questions and knowledge about prominent cities, development issues, government programmes and so on.' },
        { title: 'Unit 2: Social Sciences', text: 'The idea of nationalism, nationalism in India, the pre-modern world, the 19th century global economy, colonialism and colonial cities, industrialisation, resources and development, types of resources, agriculture, water, mineral resources, industries, national economy, human settlements. Power sharing, federalism, political parties, democracy, the Constitution of India. Economic development: economic sectors, globalisation, the concept of development, poverty. Population structure, social exclusion and inequality, urbanisation, rural development, colonial cities.' },
        { title: 'Unit 3: Thinking Skills', text: 'Comprehension (unseen passage), map reading skills, scale, distance, direction, area and so on. Critical reasoning, understanding of charts, graphs and tables, basic concepts of statistics and quantitative reasoning.' },
      ],
    },
  ],
};

export const NEET_UG: SylPage = {
  title: 'NEET UG',
  subtitle: 'National Eligibility cum Entrance Test (Undergraduate), syllabus prescribed by the National Medical Commission',
  facts: [['Questions', '180, all compulsory'], ['Marks', '720'], ['Time', '3 hours'], ['Mode', 'Pen and paper'], ['Marking', '+4 for a correct answer, minus 1 for a wrong one']],
  source: 'From the updated NEET (UG) 2026 syllabus of the National Medical Commission, published on neet.nta.nic.in. The syllabus for a later year is published there when it is announced.',
  notes: ['Questions are multiple choice with four options. Biology has 90 questions: Botany and Zoology together.'],
  subjects: [
    { name: 'Physics', note: '45 questions, 180 marks.', sections: NEET_PHYSICS },
    { name: 'Chemistry', note: '45 questions, 180 marks.', sections: NEET_CHEMISTRY },
    { name: 'Biology (Botany and Zoology)', note: '90 questions, 360 marks.', sections: NEET_BIOLOGY },
  ],
};

export const BITSAT: SylPage = {
  title: 'BITSAT',
  subtitle: 'BITS Admission Test 2026, for B.E., B.Pharm. and M.Sc. at BITS Pilani',
  facts: [['Questions', '130'], ['Time', '3 hours'], ['Mode', 'Computer based test'], ['Marking', '+3 for a correct answer, minus 1 for a wrong one'], ['Part I and II', 'Physics 30, Chemistry 30'], ['Part III and IV', 'English 10, Logical Reasoning 20, Mathematics or Biology 40']],
  source: 'From the BITSAT 2026 syllabus and brochure on bitsadmission.com.',
  notes: ['Mathematics is for B.E., M.Sc. and B.Pharm. Biology is only for B.Pharm. and the other programmes named in the brochure.', 'A candidate who answers all 130 questions may attempt up to 12 extra questions if time is left.'],
  subjects: BITSAT_SUBJECTS,
};

export const NDA: SylPage = {
  title: 'NDA and NA',
  subtitle: 'National Defence Academy and Naval Academy Examination (I) 2027, conducted by the UPSC',
  facts: [['Written test', '900 marks: Mathematics 300 and General Ability Test 600'], ['Time', '2 hours 30 minutes for each paper'], ['Type', 'Objective type, Mathematics and Part B of Paper II in English and Hindi'], ['SSB test and interview', '900 marks'], ['Wrong answers', 'Negative marking applies']],
  source: 'From the UPSC notice for the NDA and NA Examination (I) 2027, on upsc.gov.in.',
  notes: ['Part B of Paper II: Sections A to F carry approximately 25, 15, 10, 20, 20 and 10 per cent of its marks.', 'UPSC says the topics are not exhaustive: questions on similar topics may also be asked.', 'Calculators and mathematical or logarithmic tables are not allowed.'],
  subjects: [
    { name: 'Paper I: Mathematics', note: '300 marks.', sections: NDA_MATHS },
    { name: 'Paper II, Part A: English', note: '200 marks.', sections: [{ text: 'The question paper in English tests the candidate’s understanding of English and workmanlike use of words. The syllabus covers grammar and usage, vocabulary, and comprehension and cohesion in extended text, to test proficiency in English.' }] },
    { name: 'Paper II, Part B: General Knowledge', note: '400 marks. Broadly Physics, Chemistry, General Science, Social Studies, Geography and Current Events.', sections: NDA_GK },
  ],
};

export const CLAT_UG: SylPage = {
  title: 'CLAT UG',
  subtitle: 'Common Law Admission Test 2027 (undergraduate), conducted by the Consortium of National Law Universities',
  facts: [['Questions', '120 multiple choice'], ['Marks', '120, one mark each'], ['Time', '2 hours'], ['Wrong answers', 'Minus 0.25 mark each']],
  source: 'From the UG-CLAT 2027 syllabus and question paper format on consortiumofnlus.ac.in.',
  notes: ['The test checks comprehension and reasoning skills, not prior knowledge of law. Each section is based on passages of about 450 words, except Quantitative Techniques, which uses short sets of facts and numerical information.'],
  subjects: [
    { name: 'English Language', note: 'About 22 to 26 questions, roughly 20 per cent of the paper.', sections: [{ text: 'Passages from contemporary or historically significant fiction and non-fiction, of a standard a Class 12 student can read in 5 to 7 minutes. Questions test your ability to read and understand the main point and the arguments and viewpoints in the passage, draw inferences and conclusions, summarise the passage, compare and contrast different arguments or viewpoints, and understand the meaning of words and phrases in context.' }] },
    { name: 'Current Affairs, including General Knowledge', note: 'About 28 to 32 questions, roughly 25 per cent of the paper.', sections: [{ text: 'Passages from news, journalistic sources and other non-fiction. Questions test your awareness of contemporary events of significance from India and the world, arts and culture, international affairs, and historical events of continuing significance. Questions may include legal information discussed in the passage, but no knowledge of law beyond the passage is needed.' }] },
    { name: 'Legal Reasoning', note: 'About 28 to 32 questions, roughly 25 per cent of the paper.', sections: [{ text: 'Passages on fact situations involving legal matters, public policy questions or moral philosophical enquiries. No prior knowledge of law is needed. Questions ask you to identify and infer the rules and principles in the passage, apply them to various fact situations, and understand how changes to the rules or principles may alter their application.' }] },
    { name: 'Logical Reasoning', note: 'About 22 to 26 questions, roughly 20 per cent of the paper.', sections: [{ text: 'Short passages followed by questions. You recognise an argument, its premises and conclusions, read and identify the arguments in the passage, critically analyse patterns of reasoning and how conclusions depend on premises or evidence (and how they are strengthened or weakened when these change), infer what follows from the passage and apply it to new situations, and draw relationships and analogies, identify contradictions and equivalence, and assess the effectiveness of arguments.' }] },
    { name: 'Quantitative Techniques', note: 'About 10 to 14 questions, roughly 10 per cent of the paper.', sections: [{ text: 'Short sets of facts or propositions, or other textual representations of numerical information, followed by questions. You derive, infer and manipulate the numerical information, and apply Class 10 mathematical operations such as ratios and proportions, basic algebra, mensuration and statistical estimation.' }] },
  ],
};

export const CUET_UG: SylPage = {
  title: 'CUET UG',
  subtitle: 'Common University Entrance Test (Undergraduate) 2026, conducted by the National Testing Agency',
  facts: [['Test papers', 'Up to 5, from 37 subjects'], ['Each paper', '50 compulsory questions, 60 minutes'], ['Mode', 'Computer based test'], ['Marking', '+5 for a correct answer, minus 1 for a wrong one'], ['Subjects', '13 languages, 23 domain subjects and the General Aptitude Test']],
  source: 'From the CUET (UG) 2026 information bulletin on cuet.nta.nic.in. NTA publishes the detailed syllabus of each subject on the same website.',
  notes: ['A candidate may choose up to five subjects, including languages and the General Aptitude Test, whatever subjects they took in Class 12. Universities decide which subjects they accept.'],
  subjects: [
    { name: 'Languages (13)', note: 'Language is tested through reading comprehension (factual, literary and narrative passages), literary aptitude and vocabulary.', sections: [{ text: 'Assamese, Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil, Telugu and Urdu.' }] },
    { name: 'Domain subjects (23)', note: 'The syllabus of the domain subjects is as per the NCERT syllabus.', sections: [{ items: ['Accountancy or Book Keeping', 'Agriculture', 'Anthropology', 'Biology, Biological Science, Biotechnology or Biochemistry', 'Business Studies', 'Chemistry', 'Environmental Science', 'Computer Science or Informatics Practices', 'Economics or Business Economics', 'Fine Arts, Visual Arts or Commercial Arts', 'Geography or Geology', 'History', 'Home Science', 'Knowledge Tradition: Practices in India', 'Mass Media or Mass Communication', 'Mathematics or Applied Mathematics', 'Performing Arts (Dance, Drama, Music)', 'Physical Education (Yoga, Sports)', 'Physics', 'Political Science', 'Psychology', 'Sanskrit', 'Sociology'] }] },
    { name: 'General Aptitude Test', sections: [{ items: ['General knowledge', 'Current affairs', 'General mental ability', 'Numerical ability', 'Quantitative reasoning (simple application of basic mathematical concepts: arithmetic, algebra, geometry, mensuration and statistics)', 'Logical and analytical reasoning'] }] },
  ],
};

export const NSE_INO: SylPage = {
  title: 'NSE and INO Science Olympiads',
  subtitle: 'National Standard Examinations and Indian National Olympiads in Physics, Chemistry, Biology, Astronomy and Junior Science',
  facts: [['Stage I (2026-27)', 'NSEA 21 Nov 2026, NSEB, NSEC and NSEP 22 Nov 2026, 2 hours each'], ['Stage II (2026-27)', 'INAO, INChO, INPhO and INBO on 30 and 31 Jan 2027'], ['Conducted by', 'IAPT for Stage I, HBCSE for the Indian National Olympiads'], ['Junior Science', 'NSEJS and INJSO are conducted entirely by IAPT']],
  source: 'From the official syllabus and Science Olympiad 2026-27 pages of HBCSE, TIFR (olympiads.hbcse.tifr.res.in). Enrolment and Stage I details are on iapt.org.in.',
  notes: [
    'NSEP, NSEC, NSEB and the Indian National Olympiads in these subjects are broadly equivalent to senior secondary level (up to Class 12 CBSE), with Mathematics up to the same level.',
    'NSEA and INAO are similar, with greater emphasis on Physics, Mathematics and elementary Astronomy.',
    'NSEJS and INJSO are broadly equivalent to Class 10 CBSE Science and Mathematics. Topics of lower classes are included for all subjects.',
    'The questions are usually non-conventional and of high difficulty, sometimes comparable to the international Olympiads. The syllabus only sets the limits.',
  ],
  subjects: [
    { name: 'Physics (NSEP, INPhO)', sections: NSE_PHYSICS },
    { name: 'Chemistry (NSEC, INChO)', sections: NSE_CHEMISTRY },
    { name: 'Biology (NSEB, INBO)', sections: NSE_BIOLOGY },
    { name: 'Astronomy (NSEA, INAO)', note: 'Three parts: Physics, Mathematics and Elementary Astronomical notions. General understanding of Science and Mathematics up to Class 10 is expected.', sections: NSE_ASTRONOMY },
    { name: 'Junior Science (NSEJS, INJSO)', note: 'Basic facility with Class 10 Mathematics (polynomials, linear and quadratic equations, number systems, triangles, trigonometry, circles, surface areas and volumes, statistics) is expected. General understanding of Science and Mathematics up to Class 8 is expected.', sections: NSE_JUNIOR_SCIENCE },
  ],
};

export const RMO_INMO: SylPage = {
  title: 'RMO and INMO',
  subtitle: 'Regional Mathematical Olympiad and Indian National Mathematical Olympiad, conducted by HBCSE, TIFR',
  facts: [['Stage 1', 'IOQM (see the IOQM page)'], ['RMO 2026', '15 Nov 2026, 3 hours, 6 questions, each needs a detailed proof'], ['INMO', '17 Jan 2027, 4.5 hours, 6 questions, each needs a detailed proof']],
  source: 'From the official syllabus and Mathematical Olympiad 2026-27 pages of HBCSE, TIFR (olympiads.hbcse.tifr.res.in).',
  notes: MATH_OLYMPIAD_NOTES,
  subjects: [{ name: 'Topics to give importance to', sections: MATH_OLYMPIAD }],
};
