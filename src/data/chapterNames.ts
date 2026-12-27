// The name of the chapter a practice screen is showing, so its heading can say so (students pick chapters from the title-bar
// menu). The keys are the chapter values used in App.tsx; the names are the ones written in components/ChapterMenu.tsx.
const NAMES: Record<string, Record<string, string>> = {
  '8th maths': {
    quadrilaterals: 'Quadrilaterals', 'square-and-cube': 'A Square and a Cube', fractions: 'Fractions in Disguise',
    baudhayana: 'Baudhāyana-Pythagoras Theorem', area: 'Area', themes: 'Geometric Themes', tales: 'Dots and Lines', powerplay: 'Power Play', story: 'A Story of Numbers', numberplay: 'Number Play', 'propb': 'Proportional Reasoning-2', 'algplay': 'Algebra Play', 'propa': 'Proportional Reasoning-1', 'distribute': 'We Distribute, Yet Things Multiply',
  },
  '8th science': {
    'investigative-world': 'Investigative World', light: 'Light: Mirrors and Lenses', 'invisible-living-world': 'Invisible Living World', health: 'Health',
    matter: 'Particulate Matter', 'elements-compounds': 'Elements & Compounds', harmony: 'How Nature Works in Harmony',
    solutions: 'Solutes, Solvents & Solutions', emheat: 'Electricity: Magnetic & Heating Effects', forces: 'Exploring Forces',
    pressure: 'Pressure, Winds, Storms & Cyclones',
    'keeping-time': 'Keeping Time with the Skies',
    'our-home': 'Our Home: Earth, a Unique Life Sustaining Planet',
  },
  '9th maths': {
    circles: 'Circles', propositions: 'Propositions & Converses', linear: 'Two Variables, One Line', algorithms: 'The World of Algorithms',
    quadrilaterals: 'Quadrilaterals', combine: 'How Quantities Combine', numbers: 'The World of Numbers', algebra: 'Exploring Algebraic Identities', linpoly: 'Introduction to Linear Polynomials', measure: 'Measuring Space: Perimeter and Area', orient: 'Orienting Yourself: The Use of Coordinates', sequences: 'Predicting What Comes Next: Sequences and Progressions', surfaces: 'Math of Space: Surface Area and Volume', probability: 'The Mathematics of Maybe: Introduction to Probability',
  },
  '9th physics': { motion: 'Motion', forces: 'Forces', energy: 'Work & Energy', sound: 'Sound' },
  '9th foundations': { foundations: 'Foundations of Science', earth: 'Earth as a System' },
  '9th chemistry': { mixtures: 'Exploring Mixtures and their Separation', atom: 'Journey Inside the Atom', bond: 'Atomic Foundations of Matter' },
  '9th biology': { cell: 'Cell', tissues: 'Tissues', diversity: 'Diversity', reproduction: 'Reproduction' },
  '10th physics': { light: 'Light', electricity: 'Electricity', magnetic: 'Magnetic Effects' },
  '10th maths': { real: 'Real Numbers', poly: 'Polynomials', tri: 'Triangles', circ: 'Circles' },
  '10th chemistry': { reactions: 'Chemical Reactions', acids: 'Acids, Bases & Salts', metals: 'Metals & Non-metals', carbon: 'Carbon & its Compounds' },
  '10th biology': {
    'life-processes': 'Life Processes', 'control-coordination': 'Control & Coordination', reproduction: 'How do Organisms Reproduce?',
    heredity: 'Heredity', environment: 'Our Environment',
  },
};

// subjects that have a single chapter, so there is no chapter value to look up
const SINGLE: Record<string, string> = { '8th physics': 'Light' };

/** picks maps 'class subject' to the chapter currently chosen for it; empty text means there is no chapter to name */
export function chapterName(grade: string, subject: string, picks: Record<string, string>): string {
  const key = `${grade} ${subject}`;
  return SINGLE[key] ?? NAMES[key]?.[picks[key]] ?? '';
}
