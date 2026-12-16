// The Class IX Maths chapters that are built on the newest chapter pattern (notes screen LearnCarbon10, 100 multiple-choice questions,
// separate assertion-reason section, 40 + 20 + 20 + 20 questions, solved textbook questions, 100-question self assessment in 90 minutes).
// Only names are kept here (no study content), so this file can be part of the main bundle.
export const M9N_KEYS = ['numbers', 'algebra', 'linpoly', 'measure', 'orient', 'sequences', 'surfaces', 'probability'] as const;
export type M9NewKey = (typeof M9N_KEYS)[number];
export interface M9Info { name: string; topic: string; notesKey: string }
export const M9N: Record<string, M9Info | undefined> = {
  numbers: { name: 'The World of Numbers', topic: 'numbers', notesKey: 'numbers9' },
  algebra: { name: 'Exploring Algebraic Identities', topic: 'algebra', notesKey: 'algebra9' },
  linpoly: { name: 'Introduction to Linear Polynomials', topic: 'linpoly', notesKey: 'linpoly9' },
  measure: { name: 'Measuring Space: Perimeter and Area', topic: 'measure', notesKey: 'measure9' },
  orient: { name: 'Orienting Yourself: The Use of Coordinates', topic: 'orient', notesKey: 'orient9' },
  sequences: { name: 'Predicting What Comes Next: Sequences and Progressions', topic: 'sequences', notesKey: 'seq9' },
  surfaces: { name: 'Math of Space: Surface Area and Volume', topic: 'surfaces', notesKey: 'sv9' },
  probability: { name: 'The Mathematics of Maybe: Introduction to Probability', topic: 'probability', notesKey: 'pm9' },
};
