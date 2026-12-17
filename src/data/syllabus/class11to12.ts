import { sec, SylPage } from './types';

// Source: CBSE Senior Secondary subject syllabi for 2026-27 (cbseacademic.nic.in).
const SOURCE = 'From the CBSE senior secondary subject syllabi for 2026-27 (cbseacademic.nic.in). Read in December 2026.';
const NOTES = ['A student takes English plus the subjects of their stream. Other electives and languages are not listed here.'];

export const CLASS11: SylPage = {
  title: 'Class 11, CBSE Board',
  subtitle: 'Session 2026-27',
  source: SOURCE,
  notes: NOTES,
  subjects: [
    { name: 'Physics', note: 'Theory 70 marks, practical 30 marks.', sections: [
      { items: ['Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane', 'Laws of Motion', 'Work, Energy and Power', 'System of Particles and Rotational Motion', 'Gravitation', 'Mechanical Properties of Solids', 'Mechanical Properties of Fluids', 'Thermal Properties of Matter', 'Thermodynamics', 'Kinetic Theory', 'Oscillations', 'Waves'] },
    ] },
    { name: 'Chemistry', note: 'Theory 70 marks, practical 30 marks.', sections: [
      { items: ['Some Basic Concepts of Chemistry (7 marks)', 'Structure of Atom (9 marks)', 'Classification of Elements and Periodicity in Properties (6 marks)', 'Chemical Bonding and Molecular Structure (7 marks)', 'Chemical Thermodynamics (9 marks)', 'Equilibrium (7 marks)', 'Redox Reactions (4 marks)', 'Organic Chemistry: Some Basic Principles and Techniques (11 marks)', 'Hydrocarbons (10 marks)'] },
    ] },
    { name: 'Mathematics', note: 'Theory 80 marks, internal assessment 20 marks.', sections: [
      sec('Sets and Functions (23 marks)', 'Sets; Relations and Functions; Trigonometric Functions'),
      sec('Algebra (25 marks)', 'Complex Numbers and Quadratic Equations; Linear Inequalities; Permutations and Combinations; Binomial Theorem; Sequence and Series'),
      sec('Coordinate Geometry (12 marks)', 'Straight Lines; Conic Sections; Introduction to Three-dimensional Geometry'),
      sec('Calculus (8 marks)', 'Limits and Derivatives'),
      sec('Statistics and Probability (12 marks)', 'Statistics; Probability'),
    ] },
    { name: 'Biology', note: 'Theory 70 marks, practical 30 marks.', sections: [
      sec('Diversity of Living Organisms (15 marks)', 'The Living World; Biological Classification; Plant Kingdom; Animal Kingdom'),
      sec('Structural Organisation in Plants and Animals (10 marks)', 'Morphology of Flowering Plants; Anatomy of Flowering Plants; Structural Organisation in Animals'),
      sec('Cell: Structure and Function (15 marks)', 'Cell: The Unit of Life; Biomolecules; Cell Cycle and Cell Division'),
      sec('Plant Physiology (12 marks)', 'Photosynthesis in Higher Plants; Respiration in Plants; Plant Growth and Development'),
      sec('Human Physiology (18 marks)', 'Breathing and Exchange of Gases; Body Fluids and Circulation; Excretory Products and their Elimination; Locomotion and Movement; Neural Control and Coordination; Chemical Coordination and Integration'),
    ] },
    { name: 'Computer Science', note: 'Theory 70 marks, practical 30 marks.', sections: [
      { items: ['Computer Systems and Organisation (10 marks)', 'Computational Thinking and Programming 1 (45 marks)', 'Society, Law, and Ethics (15 marks)'] },
    ] },
    { name: 'English Core', note: 'Reading 26 marks, Grammar and Creative Writing 23, Literature 31, Internal assessment 20.', sections: [
      sec('Hornbill', 'The Portrait of a Lady; A Photograph (poem); We’re Not Afraid to Die... if We Can All Be Together; Discovering Tut: The Saga Continues; The Laburnum Top (poem); The Voice of the Rain (poem); Childhood (poem); The Adventure; Silk Road; Father to Son'),
      sec('Snapshots', 'The Summer of the Beautiful White Horse; The Address; Mother’s Day (play); Birth; The Tale of Melon City'),
    ] },
    { name: 'Accountancy', note: 'Theory 80 marks, project 20 marks.', sections: [
      { items: ['Theoretical Framework (12 marks)', 'Accounting Process (44 marks)', 'Financial Statements of Sole Proprietorship (24 marks)', 'Project work (20 marks)'] },
    ] },
    { name: 'Business Studies', note: 'Theory 80 marks, project 20 marks.', sections: [
      sec('Part A: Foundations of Business (40 marks)', 'Evolution and Fundamentals of Business; Forms of Business Organisations; Public, Private and Global Enterprises; Business Services; Emerging Modes of Business; Social Responsibility of Business and Business Ethics'),
      sec('Part B: Finance and Trade (40 marks)', 'Sources of Business Finance; Small Business; Internal Trade; International Business'),
    ] },
    { name: 'Economics', note: 'Theory 80 marks, project 20 marks.', sections: [
      sec('Statistics for Economics (40 marks)', 'Introduction; Collection, Organisation and Presentation of Data; Statistical Tools and Interpretation'),
      sec('Introductory Microeconomics (40 marks)', 'Introduction; Consumer’s Equilibrium and Demand; Producer Behaviour and Supply; Forms of Market and Price Determination under perfect competition'),
    ] },
    { name: 'History', note: 'Theory 80 marks, project 20 marks.', sections: [
      sec('Themes in World History', 'Writing and City Life; An Empire Across Three Continents; Nomadic Empires; The Three Orders; Changing Cultural Traditions; Displacing Indigenous Peoples; Paths to Modernisation'),
    ] },
    { name: 'Geography', note: 'Theory 70 marks, practical 30 marks.', sections: [
      sec('Fundamentals of Physical Geography', 'Geography as a Discipline; The Origin and Evolution of the Earth; Interior of the Earth; Distribution of Oceans and Continents; Geomorphic Processes; Landforms and their Evolution; Composition and Structure of Atmosphere; Solar Radiation, Heat Balance and Temperature; Atmospheric Circulations and Weather Systems; Water in the Atmosphere; World Climate and Climate Change (project); Water (Oceans); Movements of Ocean Water; Biodiversity and Conservation (project)'),
      sec('India: Physical Environment', 'India: Location; Structure and Physiography; Drainage System; Climate; Natural Vegetation; Natural Hazards and Disasters (project)'),
      sec('Practical Work', 'Introduction to Maps; Map Scale; Latitude, Longitude and Time; Map Projections; Topographical Maps; Introduction to Remote Sensing'),
    ] },
    { name: 'Political Science', note: 'Theory 80 marks, project 20 marks.', sections: [
      sec('Indian Constitution at Work (40 marks)', 'Constitution: Why and How?; Rights in the Indian Constitution; Election and Representation; Executive; Legislature; Judiciary; Federalism; Local Governments; Constitution as a Living Document; The Philosophy of the Constitution'),
      sec('Political Theory (40 marks)', 'Political Theory: An Introduction; Freedom; Equality; Social Justice; Rights; Citizenship; Nationalism; Secularism'),
    ] },
  ],
};

export const CLASS12: SylPage = {
  title: 'Class 12, CBSE Board',
  subtitle: 'Session 2026-27',
  source: SOURCE,
  notes: NOTES,
  subjects: [
    { name: 'Physics', note: 'Theory 70 marks, practical 30 marks.', sections: [
      { items: ['Electric Charges and Fields', 'Electrostatic Potential and Capacitance', 'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves', 'Ray Optics and Optical Instruments', 'Wave Optics', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics: Materials, Devices and Simple Circuits'] },
    ] },
    { name: 'Chemistry', note: 'Theory 70 marks, practical 30 marks.', sections: [
      { items: ['Solutions (7 marks)', 'Electrochemistry (9 marks)', 'Chemical Kinetics (7 marks)', 'd- and f-Block Elements (7 marks)', 'Coordination Compounds (7 marks)', 'Haloalkanes and Haloarenes (6 marks)', 'Alcohols, Phenols and Ethers (6 marks)', 'Aldehydes, Ketones and Carboxylic Acids (8 marks)', 'Amines (6 marks)', 'Biomolecules (7 marks)'] },
    ] },
    { name: 'Mathematics', note: 'Theory 80 marks, internal assessment 20 marks.', sections: [
      sec('Relations and Functions (8 marks)', 'Relations and Functions; Inverse Trigonometric Functions'),
      sec('Algebra (10 marks)', 'Matrices; Determinants'),
      sec('Calculus (35 marks)', 'Continuity and Differentiability; Applications of Derivatives; Integrals; Application of the Integrals; Differential Equations'),
      sec('Vectors and Three-dimensional Geometry (14 marks)', 'Vectors; Three-dimensional Geometry'),
      sec('Linear Programming (5 marks)', 'Linear Programming'),
      sec('Probability (8 marks)', 'Probability'),
    ] },
    { name: 'Biology', note: 'Theory 70 marks, practical 30 marks.', sections: [
      sec('Reproduction (16 marks)', 'Sexual Reproduction in Flowering Plants; Human Reproduction; Reproductive Health'),
      sec('Genetics and Evolution (20 marks)', 'Principles of Inheritance and Variation; Molecular Basis of Inheritance; Evolution'),
      sec('Biology and Human Welfare (12 marks)', 'Human Health and Diseases; Microbes in Human Welfare'),
      sec('Biotechnology and its Applications (12 marks)', 'Biotechnology: Principles and Processes; Biotechnology and its Applications'),
      sec('Ecology and Environment (10 marks)', 'Organisms and Populations; Ecosystem; Biodiversity and its Conservation'),
    ] },
    { name: 'Computer Science', note: 'Theory 70 marks, practical 30 marks.', sections: [
      { items: ['Computational Thinking and Programming 2 (40 marks)', 'Computer Networks (10 marks)', 'Database Management (20 marks)'] },
    ] },
    { name: 'English Core', note: 'Reading 22 marks, Creative Writing 18, Literature 40, Internal assessment 20.', sections: [
      sec('Flamingo: Prose', 'The Last Lesson; Lost Spring; Deep Water; The Rattrap; Indigo; Poets and Pancakes; The Interview; Going Places'),
      sec('Flamingo: Poetry', 'My Mother at Sixty-Six; Keeping Quiet; A Thing of Beauty; A Roadside Stand; Aunt Jennifer’s Tigers'),
      sec('Vistas', 'The Third Level; The Tiger King; Journey to the End of the Earth; The Enemy; On the Face of It; Memories of Childhood'),
    ] },
    { name: 'Accountancy', note: 'Theory 80 marks, project or practical 20 marks. Part B has a Computerised Accounting option.', sections: [
      { items: ['Accounting for Partnership Firms (36 marks)', 'Accounting for Companies (24 marks)', 'Analysis of Financial Statements (12 marks)', 'Cash Flow Statement (8 marks)', 'Project work (20 marks)'] },
    ] },
    { name: 'Business Studies', note: 'Theory 80 marks, project 20 marks.', sections: [
      sec('Part A: Principles and Functions of Management (50 marks)', 'Nature and Significance of Management; Principles of Management; Business Environment; Planning; Organising; Staffing; Directing; Controlling'),
      sec('Part B: Business Finance and Marketing (30 marks)', 'Financial Management; Financial Markets; Marketing Management; Consumer Protection'),
    ] },
    { name: 'Economics', note: 'Theory 80 marks, project 20 marks.', sections: [
      sec('Introductory Macroeconomics (40 marks)', 'National Income and Related Aggregates; Money and Banking; Determination of Income and Employment; Government Budget and the Economy; Balance of Payments'),
      sec('Indian Economic Development (40 marks)', 'Development Experience (1947-90) and Economic Reforms since 1991; Current Challenges facing Indian Economy; Development Experience of India: A Comparison with Neighbours'),
    ] },
    { name: 'History', note: 'Theory 80 marks, project 20 marks.', sections: [
      sec('Themes in Indian History, Part I (25 marks)', 'Bricks, Beads and Bones: The Harappan Civilisation; Kings, Farmers and Towns; Kinship, Caste and Class; Thinkers, Beliefs and Buildings'),
      sec('Part II (25 marks)', 'Through the Eyes of Travellers; Bhakti-Sufi Traditions; An Imperial Capital: Vijayanagara; Peasants, Zamindars and the State'),
      sec('Part III (25 marks)', 'Colonialism and the Countryside; Rebels and the Raj; Mahatma Gandhi and the National Movement; Framing of the Constitution'),
    ] },
    { name: 'Geography', note: 'Theory 70 marks, practical 30 marks.', sections: [
      sec('Fundamentals of Human Geography', 'Human Geography: Nature and Scope; The World Population: Density, Distribution and Growth; Human Development; Primary Activities; Secondary Activities; Tertiary and Quaternary Activities; Transport, Communication and Trade; International Trade'),
      sec('India: People and Economy', 'Population: Distribution, Density, Growth and Composition; Human Settlements; Land Resources and Agriculture; Water Resources; Mineral and Energy Resources; Planning and Sustainable Development in Indian Context; Transport and Communication; International Trade; Geographical Perspective on Selected Issues and Problems'),
      sec('Practical Work', 'Data: Its Source and Compilation; Data Processing; Graphical Representation of Data; Spatial Information Technology'),
    ] },
    { name: 'Political Science', note: 'Theory 80 marks, project 20 marks.', sections: [
      sec('Contemporary World Politics (40 marks)', 'The End of Bipolarity; Contemporary Centres of Power; Contemporary South Asia; International Organizations; Security in the Contemporary World; Environment and Natural Resources; Globalisation'),
      sec('Politics in India since Independence (40 marks)', 'Challenges of Nation Building; Era of One-Party Dominance; Politics of Planned Development; India’s External Relations; Challenges to and Restoration of the Congress System; The Crisis of Democratic Order; Regional Aspirations; Recent Developments in Indian Politics'),
    ] },
  ],
};
