// The Class IX Science chapters that are built on the newest chapter pattern (notes screen LearnCarbon10, 100 multiple-choice
// questions with 25 assertion-reason, a separate assertion-reason set, 40 + 20 + 20 + 20 questions, solved textbook questions and a
// 100-question self assessment). Only names are kept here (no study content), so this file can be part of the main bundle.
export type S9Subject = 'physics' | 'chemistry' | 'biology' | 'foundations';
export interface S9Info { name: string; topic: string; notesKey: string; self: number; minutes: number }

/** keyed "subject:chapter", the chapter being the value App.tsx holds for that subject */
export const S9: Record<string, S9Info | undefined> = {
  'chemistry:mixtures': { name: 'Exploring Mixtures and their Separation', topic: 'mixtures and separation', notesKey: 'mix9', self: 100, minutes: 60 },
  'foundations:earth': { name: 'Earth as a System: Energy, Matter and Life', topic: 'Earth system', notesKey: 'earth9', self: 100, minutes: 60 },
  'physics:motion': { name: 'Describing Motion Around Us', topic: 'motion', notesKey: 'motion9', self: 100, minutes: 60 },
  'physics:forces': { name: 'How Forces Affect Motion', topic: 'forces', notesKey: 'forces9', self: 100, minutes: 60 },
  'physics:energy': { name: 'Work, Energy and Simple Machines', topic: 'work and energy', notesKey: 'energy9', self: 100, minutes: 60 },
  'physics:sound': { name: 'Sound Waves: Characteristics and Applications', topic: 'sound', notesKey: 'sound9', self: 100, minutes: 60 },
  'foundations:foundations': { name: 'Exploration: Entering the World of Secondary Science', topic: 'science', notesKey: 'foundations9', self: 100, minutes: 60 },
  'biology:cell': { name: 'Cell: The Building Block of Life', topic: 'cells', notesKey: 'cell9', self: 100, minutes: 60 },
  'biology:tissues': { name: 'Tissues in Action', topic: 'tissues', notesKey: 'tissue9', self: 100, minutes: 60 },
  'biology:diversity': { name: 'Patterns in Life: Diversity and Classification', topic: 'diversity and classification', notesKey: 'diver9', self: 100, minutes: 60 },
};

export type S9Picks = Record<S9Subject, string>;

export const s9Of = (preparingFor: string, subject: string, picks: S9Picks): S9Info | undefined =>
  preparingFor === '9th' && subject in picks ? S9[`${subject}:${picks[subject as S9Subject]}`] : undefined;
