import { JEE_CHEMISTRY, JEE_MATHS, JEE_PHYSICS, NEET_BIOLOGY, NEET_CHEMISTRY, NEET_PHYSICS } from './jeeNeet';
import { BITSAT_SUBJECTS } from './bitsat';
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
