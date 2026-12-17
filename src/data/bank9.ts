// Class IX question banks
// Loaded only when a student opens the question bank, solved questions or self assessment for this class,
// so these question banks are no longer part of the download everyone waits for at log-in.
import type { Bank, BankParams } from './bankTypes';
import { FORCES9_ASSERTION_REASON, ENERGY9_ASSERTION_REASON, SOUND9_ASSERTION_REASON, FOUNDATIONS9_ASSERTION_REASON, BIOLOGY9_CELL_ASSERTION_REASON, BIOLOGY9_TISSUES_ASSERTION_REASON, BIOLOGY9_DIVERSITY_ASSERTION_REASON } from './ar9';
import { CIRCLES9_ASSERTION_REASON, PROPS9_ASSERTION_REASON, LIN9_ASSERTION_REASON, AL9_ASSERTION_REASON } from './ar9m';
import { CLASS10_ASSERTIONS as CLASSX_ASSERTION_REASON } from './class10';
import { BIOLOGY9_NCERT_SOLVED, BIOLOGY9_MCQS, BIOLOGY9_VERY_SHORT, BIOLOGY9_SHORT, BIOLOGY9_LONG, BIOLOGY9_COMPETENCY, BIOLOGY9_SELF_ASSESSMENT } from './biology9';
import { PHYSICS9_NCERT_SOLVED, PHYSICS9_MCQS, PHYSICS9_ASSERTION_REASON, PHYSICS9_VERY_SHORT, PHYSICS9_SHORT, PHYSICS9_LONG, PHYSICS9_COMPETENCY, PHYSICS9_SELF_ASSESSMENT } from './physics9';
import { FORCES9_MCQS } from './forces9_mcq';
import { FORCES9_VERY_SHORT, FORCES9_SHORT } from './forces9_short';
import { FORCES9_LONG, FORCES9_COMPETENCY } from './forces9_long';
import { FORCES9_NCERT_SOLVED, FORCES9_SELF_ASSESSMENT } from './forces9_practice';
import { ENERGY9_MCQS } from './energy9_mcq';
import { ENERGY9_VERY_SHORT, ENERGY9_SHORT } from './energy9_short';
import { ENERGY9_LONG, ENERGY9_COMPETENCY } from './energy9_long';
import { ENERGY9_NCERT_SOLVED, ENERGY9_SELF_ASSESSMENT } from './energy9_practice';
import { SOUND9_MCQS } from './sound9_mcq';
import { SOUND9_VERY_SHORT, SOUND9_SHORT } from './sound9_short';
import { SOUND9_LONG, SOUND9_COMPETENCY } from './sound9_long';
import { SOUND9_NCERT_SOLVED, SOUND9_SELF_ASSESSMENT } from './sound9_practice';
import { FOUNDATIONS9_MCQS } from './foundations9_mcq';
import { FOUNDATIONS9_VERY_SHORT, FOUNDATIONS9_SHORT } from './foundations9_short';
import { FOUNDATIONS9_LONG, FOUNDATIONS9_COMPETENCY } from './foundations9_long';
import { FOUNDATIONS9_NCERT_SOLVED, FOUNDATIONS9_SELF_ASSESSMENT } from './foundations9_practice';
import { TISSUES9_MCQS } from './tissues9_mcq';
import { TISSUES9_VERY_SHORT, TISSUES9_SHORT } from './tissues9_short';
import { TISSUES9_LONG, TISSUES9_COMPETENCY } from './tissues9_long';
import { TISSUES9_NCERT_SOLVED, TISSUES9_SELF_ASSESSMENT } from './tissues9_practice';
import { DIVERSITY9_MCQS } from './diversity9_mcq';
import { DIVERSITY9_VERY_SHORT, DIVERSITY9_SHORT } from './diversity9_short';
import { DIVERSITY9_LONG, DIVERSITY9_COMPETENCY } from './diversity9_long';
import { DIVERSITY9_NCERT_SOLVED } from './diversity9_ncert';
import { DIVERSITY9_SELF_ASSESSMENT } from './diversity9_self';
import { CIRCLES9_MCQS } from './circles9_mcq';
import { CIRCLES9_VERY_SHORT, CIRCLES9_SHORT } from './circles9_short';
import { CIRCLES9_LONG, CIRCLES9_COMPETENCY } from './circles9_long';
import { CIRCLES9_NCERT_SOLVED } from './circles9_ncert';
import { PROPS9_MCQS } from './props9_mcq';
import { PROPS9_VERY_SHORT, PROPS9_SHORT } from './props9_short';
import { PROPS9_LONG, PROPS9_COMPETENCY } from './props9_long';
import { PROPS9_NCERT_SOLVED } from './props9_ncert';
import { PROPS9_SELF_ASSESSMENT } from './props9_self';
import { SOUND9_SELF_MORE } from './sound9_self_more';
import { CIRCLES9_SELF_ASSESSMENT } from './circles9_self';
import { LIN9_MCQS } from './lin9_mcq';
import { LIN9_VERY_SHORT, LIN9_SHORT } from './lin9_short';
import { LIN9_LONG, LIN9_COMPETENCY } from './lin9_long';
import { LIN9_NCERT_SOLVED } from './lin9_ncert';
import { LIN9_SELF_ASSESSMENT } from './lin9_self';
import { AL9_MCQS } from './al9_mcq';
import { AL9_VERY_SHORT, AL9_SHORT } from './al9_short';
import { AL9_LONG, AL9_COMPETENCY } from './al9_long';
import { AL9_NCERT_SOLVED } from './al9_ncert';
import { AL9_SELF_ASSESSMENT } from './al9_self';
import { QUAD9_MCQS } from './quad9_mcq';
import { QUAD9_ASSERTION_REASON } from './quad9_ar';
import { QUAD9_VERY_SHORT, QUAD9_SHORT } from './quad9_short';
import { QUAD9_LONG, QUAD9_COMPETENCY } from './quad9_long';
import { QUAD9_NCERT_SOLVED } from './quad9_ncert';
import { QUAD9_SELF_ASSESSMENT } from './quad9_self';
import { QC9_MCQS } from './qc9_mcq';
import { QC9_ASSERTION_REASON } from './qc9_ar';
import { QC9_VERY_SHORT, QC9_SHORT } from './qc9_short';
import { QC9_LONG, QC9_COMPETENCY } from './qc9_long';
import { QC9_NCERT_SOLVED } from './qc9_ncert';
import { QC9_SELF_ASSESSMENT } from './qc9_self';
import { WN9_MCQS } from './wn9_mcq';
import { WN9_ASSERTIONS } from './wn9_ar';
import { WN9_VERY_SHORT, WN9_SHORT } from './wn9_short';
import { WN9_LONG } from './wn9_long';
import { WN9_COMPETENCY } from './wn9_case';
import { WN9_NCERT_SOLVED } from './wn9_ncert';
import { WN9_SELF_ASSESSMENT } from './wn9_self';
import { AI9_MCQS } from './ai9_mcq';
import { AI9_ASSERTIONS } from './ai9_ar';
import { AI9_VERY_SHORT, AI9_SHORT } from './ai9_short';
import { AI9_LONG } from './ai9_long';
import { AI9_COMPETENCY } from './ai9_case';
import { AI9_NCERT_SOLVED } from './ai9_ncert';
import { AI9_SELF_ASSESSMENT } from './ai9_self';
import { LP9_MCQS } from './lp9_mcq';
import { LP9_ASSERTIONS } from './lp9_ar';
import { LP9_VERY_SHORT, LP9_SHORT } from './lp9_short';
import { LP9_LONG } from './lp9_long';
import { LP9_COMPETENCY } from './lp9_case';
import { LP9_NCERT_SOLVED } from './lp9_ncert';
import { LP9_SELF_ASSESSMENT } from './lp9_self';
import { MS9_MCQS } from './ms9_mcq';
import { MS9_ASSERTIONS } from './ms9_ar';
import { MS9_VERY_SHORT, MS9_SHORT } from './ms9_short';
import { MS9_LONG } from './ms9_long';
import { MS9_COMPETENCY } from './ms9_case';
import { MS9_NCERT_SOLVED } from './ms9_ncert';
import { MS9_SELF_ASSESSMENT } from './ms9_self';
import { OR9_MCQS } from './or9_mcq';
import { OR9_ASSERTIONS } from './or9_ar';
import { OR9_VERY_SHORT, OR9_SHORT } from './or9_short';
import { OR9_LONG } from './or9_long';
import { OR9_COMPETENCY } from './or9_case';
import { OR9_NCERT_SOLVED } from './or9_ncert';
import { OR9_SELF_ASSESSMENT } from './or9_self';
import { SG9_MCQS } from './sg9_mcq';
import { SG9_ASSERTIONS } from './sg9_ar';
import { SG9_VERY_SHORT, SG9_SHORT } from './sg9_short';
import { SG9_LONG } from './sg9_long';
import { SG9_COMPETENCY } from './sg9_case';
import { SG9_NCERT_SOLVED } from './sg9_ncert';
import { SG9_SELF_ASSESSMENT } from './sg9_self';
import { SV9_MCQS } from './sv9_mcq';
import { SV9_ASSERTIONS } from './sv9_ar';
import { SV9_VERY_SHORT, SV9_SHORT } from './sv9_short';
import { SV9_LONG } from './sv9_long';
import { SV9_COMPETENCY } from './sv9_case';
import { SV9_NCERT_SOLVED } from './sv9_ncert';
import { SV9_SELF_ASSESSMENT } from './sv9_self';
import { PM9_MCQS } from './pm9_mcq';
import { PM9_ASSERTIONS } from './pm9_ar';
import { PM9_VERY_SHORT, PM9_SHORT } from './pm9_short';
import { PM9_LONG } from './pm9_long';
import { PM9_COMPETENCY } from './pm9_case';
import { PM9_NCERT_SOLVED } from './pm9_ncert';
import { PM9_SELF_ASSESSMENT } from './pm9_self';
import { ATOM9_MCQS } from './atom9_mcq';
import { ATOM9_ASSERTIONS } from './atom9_ar';
import { ATOM9_VERY_SHORT, ATOM9_SHORT } from './atom9_short';
import { ATOM9_LONG } from './atom9_long';
import { ATOM9_COMPETENCY } from './atom9_case';
import { ATOM9_NCERT_SOLVED } from './atom9_ncert';
import { ATOM9_SELF_ASSESSMENT } from './atom9_self';
import { BOND9_MCQS } from './bond9_mcq';
import { BOND9_ASSERTIONS } from './bond9_ar';
import { BOND9_VERY_SHORT, BOND9_SHORT } from './bond9_short';
import { BOND9_LONG } from './bond9_long';
import { BOND9_COMPETENCY } from './bond9_case';
import { BOND9_NCERT_SOLVED } from './bond9_ncert';
import { BOND9_SELF_ASSESSMENT } from './bond9_self';
import { S9_BANKS } from './s9Banks';
import { REPRO9_MCQS } from './repro9_mcq';
import { REPRO9_ASSERTIONS } from './repro9_ar';
import { REPRO9_VERY_SHORT, REPRO9_SHORT } from './repro9_short';
import { REPRO9_LONG } from './repro9_long';
import { REPRO9_COMPETENCY } from './repro9_case';
import { REPRO9_NCERT_SOLVED } from './repro9_ncert';
import { REPRO9_SELF_ASSESSMENT } from './repro9_self';

// which chapter is open in a Class IX Science subject, as "subject:chapter"
const s9Key = (p: BankParams) => `${p.qbSubject}:${p.qbSubject === 'physics' ? p.physicsChapter9 : p.qbSubject === 'chemistry' ? p.chemChapter9 : p.qbSubject === 'biology' ? p.bioChapter9 : p.genChapter9}`;

export function getBank(p: BankParams): Bank {
  const { preparingFor, qbSubject, physicsChapter9, bioChapter9, mathsChapter9 } = p;
  // the Class IX Science chapters on the newest pattern
  const s9 = preparingFor === '9th' ? S9_BANKS[s9Key(p)] : undefined;
  if (s9) return s9;
  // the older Class IX Chemistry chapters
  if (preparingFor === '9th' && qbSubject === 'chemistry' && p.chemChapter9 === 'bond') {
    return {
      ncert: BOND9_NCERT_SOLVED,
      mcqs: BOND9_MCQS,
      veryshort: BOND9_VERY_SHORT,
      short: BOND9_SHORT,
      long: BOND9_LONG,
      assertion: BOND9_ASSERTIONS,
      competency: BOND9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'chemistry') {
    return {
          ncert: ATOM9_NCERT_SOLVED,
          mcqs: ATOM9_MCQS,
          veryshort: ATOM9_VERY_SHORT,
          short: ATOM9_SHORT,
          long: ATOM9_LONG,
          assertion: ATOM9_ASSERTIONS,
          competency: ATOM9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'probability') {
    return {
          ncert: PM9_NCERT_SOLVED,
          mcqs: PM9_MCQS,
          veryshort: PM9_VERY_SHORT,
          short: PM9_SHORT,
          long: PM9_LONG,
          assertion: PM9_ASSERTIONS,
          competency: PM9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'surfaces') {
    return {
          ncert: SV9_NCERT_SOLVED,
          mcqs: SV9_MCQS,
          veryshort: SV9_VERY_SHORT,
          short: SV9_SHORT,
          long: SV9_LONG,
          assertion: SV9_ASSERTIONS,
          competency: SV9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'sequences') {
    return {
          ncert: SG9_NCERT_SOLVED,
          mcqs: SG9_MCQS,
          veryshort: SG9_VERY_SHORT,
          short: SG9_SHORT,
          long: SG9_LONG,
          assertion: SG9_ASSERTIONS,
          competency: SG9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'orient') {
    return {
          ncert: OR9_NCERT_SOLVED,
          mcqs: OR9_MCQS,
          veryshort: OR9_VERY_SHORT,
          short: OR9_SHORT,
          long: OR9_LONG,
          assertion: OR9_ASSERTIONS,
          competency: OR9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'measure') {
    return {
          ncert: MS9_NCERT_SOLVED,
          mcqs: MS9_MCQS,
          veryshort: MS9_VERY_SHORT,
          short: MS9_SHORT,
          long: MS9_LONG,
          assertion: MS9_ASSERTIONS,
          competency: MS9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'linpoly') {
    return {
          ncert: LP9_NCERT_SOLVED,
          mcqs: LP9_MCQS,
          veryshort: LP9_VERY_SHORT,
          short: LP9_SHORT,
          long: LP9_LONG,
          assertion: LP9_ASSERTIONS,
          competency: LP9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'algebra') {
    return {
          ncert: AI9_NCERT_SOLVED,
          mcqs: AI9_MCQS,
          veryshort: AI9_VERY_SHORT,
          short: AI9_SHORT,
          long: AI9_LONG,
          assertion: AI9_ASSERTIONS,
          competency: AI9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'numbers') {
    return {
          ncert: WN9_NCERT_SOLVED,
          mcqs: WN9_MCQS,
          veryshort: WN9_VERY_SHORT,
          short: WN9_SHORT,
          long: WN9_LONG,
          assertion: WN9_ASSERTIONS,
          competency: WN9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'combine') {
    return {
          ncert: QC9_NCERT_SOLVED,
          mcqs: QC9_MCQS,
          veryshort: QC9_VERY_SHORT,
          short: QC9_SHORT,
          long: QC9_LONG,
          assertion: QC9_ASSERTION_REASON,
          competency: QC9_COMPETENCY,
    };
  }
  if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'quadrilaterals') {
    return {
          ncert: QUAD9_NCERT_SOLVED,
          mcqs: QUAD9_MCQS,
          veryshort: QUAD9_VERY_SHORT,
          short: QUAD9_SHORT,
          long: QUAD9_LONG,
          assertion: QUAD9_ASSERTION_REASON,
          competency: QUAD9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'algorithms') {
    return {
          ncert: AL9_NCERT_SOLVED,
          mcqs: AL9_MCQS,
          veryshort: AL9_VERY_SHORT,
          short: AL9_SHORT,
          long: AL9_LONG,
          assertion: AL9_ASSERTION_REASON,
          competency: AL9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'linear') {
    return {
          ncert: LIN9_NCERT_SOLVED,
          mcqs: LIN9_MCQS,
          veryshort: LIN9_VERY_SHORT,
          short: LIN9_SHORT,
          long: LIN9_LONG,
          assertion: LIN9_ASSERTION_REASON,
          competency: LIN9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'maths' && mathsChapter9 === 'propositions') {
    return {
          ncert: PROPS9_NCERT_SOLVED,
          mcqs: PROPS9_MCQS,
          veryshort: PROPS9_VERY_SHORT,
          short: PROPS9_SHORT,
          long: PROPS9_LONG,
          assertion: PROPS9_ASSERTION_REASON,
          competency: PROPS9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'physics' && physicsChapter9 === 'sound') {
    return {
          ncert: SOUND9_NCERT_SOLVED,
          mcqs: SOUND9_MCQS,
          veryshort: SOUND9_VERY_SHORT,
          short: SOUND9_SHORT,
          long: SOUND9_LONG,
          assertion: SOUND9_ASSERTION_REASON,
          competency: SOUND9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'physics' && physicsChapter9 === 'energy') {
    return {
          ncert: ENERGY9_NCERT_SOLVED,
          mcqs: ENERGY9_MCQS,
          veryshort: ENERGY9_VERY_SHORT,
          short: ENERGY9_SHORT,
          long: ENERGY9_LONG,
          assertion: ENERGY9_ASSERTION_REASON,
          competency: ENERGY9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'physics' && physicsChapter9 === 'forces') {
    return {
          ncert: FORCES9_NCERT_SOLVED,
          mcqs: FORCES9_MCQS,
          veryshort: FORCES9_VERY_SHORT,
          short: FORCES9_SHORT,
          long: FORCES9_LONG,
          assertion: FORCES9_ASSERTION_REASON,
          competency: FORCES9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'physics') {
    return {
          ncert: PHYSICS9_NCERT_SOLVED,
          mcqs: PHYSICS9_MCQS,
          veryshort: PHYSICS9_VERY_SHORT,
          short: PHYSICS9_SHORT,
          long: PHYSICS9_LONG,
          assertion: PHYSICS9_ASSERTION_REASON,
          competency: PHYSICS9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'biology' && bioChapter9 === 'reproduction') {
    return {
          ncert: REPRO9_NCERT_SOLVED,
          mcqs: REPRO9_MCQS,
          veryshort: REPRO9_VERY_SHORT,
          short: REPRO9_SHORT,
          long: REPRO9_LONG,
          assertion: REPRO9_ASSERTIONS,
          competency: REPRO9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'biology' && bioChapter9 === 'diversity') {
    return {
          ncert: DIVERSITY9_NCERT_SOLVED,
          mcqs: DIVERSITY9_MCQS,
          veryshort: DIVERSITY9_VERY_SHORT,
          short: DIVERSITY9_SHORT,
          long: DIVERSITY9_LONG,
          assertion: BIOLOGY9_DIVERSITY_ASSERTION_REASON,
          competency: DIVERSITY9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'biology' && bioChapter9 === 'tissues') {
    return {
          ncert: TISSUES9_NCERT_SOLVED,
          mcqs: TISSUES9_MCQS,
          veryshort: TISSUES9_VERY_SHORT,
          short: TISSUES9_SHORT,
          long: TISSUES9_LONG,
          assertion: BIOLOGY9_TISSUES_ASSERTION_REASON,
          competency: TISSUES9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'maths') {
    return {
          ncert: CIRCLES9_NCERT_SOLVED,
          mcqs: CIRCLES9_MCQS,
          veryshort: CIRCLES9_VERY_SHORT,
          short: CIRCLES9_SHORT,
          long: CIRCLES9_LONG,
          assertion: CIRCLES9_ASSERTION_REASON,
          competency: CIRCLES9_COMPETENCY,
    };
  } else if (preparingFor === '9th' && qbSubject === 'foundations') {
    return {
          ncert: FOUNDATIONS9_NCERT_SOLVED,
          mcqs: FOUNDATIONS9_MCQS,
          veryshort: FOUNDATIONS9_VERY_SHORT,
          short: FOUNDATIONS9_SHORT,
          long: FOUNDATIONS9_LONG,
          assertion: FOUNDATIONS9_ASSERTION_REASON,
          competency: FOUNDATIONS9_COMPETENCY,
    };
  } else {
    return {
          ncert: BIOLOGY9_NCERT_SOLVED,
          mcqs: BIOLOGY9_MCQS,
          veryshort: BIOLOGY9_VERY_SHORT,
          short: BIOLOGY9_SHORT,
          long: BIOLOGY9_LONG,
          assertion: BIOLOGY9_CELL_ASSERTION_REASON,
          competency: BIOLOGY9_COMPETENCY,
    };
  }
}

export function getSelf(p: BankParams): any[] {
  const { qbSubject, physicsChapter9, bioChapter9, mathsChapter9 } = p;
  const s9 = S9_BANKS[s9Key(p)];
  if (s9) return s9.self;
  if (qbSubject === 'chemistry') return p.chemChapter9 === 'bond' ? BOND9_SELF_ASSESSMENT : ATOM9_SELF_ASSESSMENT;
  // Class IX Maths: both chapters have a self assessment (Circles: 100 questions, Propositions and Converses: 50).
  if (qbSubject === 'maths') return mathsChapter9 === 'probability' ? PM9_SELF_ASSESSMENT : mathsChapter9 === 'surfaces' ? SV9_SELF_ASSESSMENT : mathsChapter9 === 'sequences' ? SG9_SELF_ASSESSMENT : mathsChapter9 === 'orient' ? OR9_SELF_ASSESSMENT : mathsChapter9 === 'measure' ? MS9_SELF_ASSESSMENT : mathsChapter9 === 'linpoly' ? LP9_SELF_ASSESSMENT : mathsChapter9 === 'algebra' ? AI9_SELF_ASSESSMENT : mathsChapter9 === 'numbers' ? WN9_SELF_ASSESSMENT : mathsChapter9 === 'combine' ? QC9_SELF_ASSESSMENT : mathsChapter9 === 'quadrilaterals' ? QUAD9_SELF_ASSESSMENT : mathsChapter9 === 'algorithms' ? AL9_SELF_ASSESSMENT : mathsChapter9 === 'linear' ? LIN9_SELF_ASSESSMENT : mathsChapter9 === 'propositions' ? PROPS9_SELF_ASSESSMENT : CIRCLES9_SELF_ASSESSMENT;
  return (qbSubject === 'physics' ? (physicsChapter9 === 'sound' ? [...SOUND9_SELF_ASSESSMENT, ...SOUND9_SELF_MORE] : physicsChapter9 === 'energy' ? ENERGY9_SELF_ASSESSMENT : physicsChapter9 === 'forces' ? FORCES9_SELF_ASSESSMENT : PHYSICS9_SELF_ASSESSMENT) : qbSubject === 'foundations' ? FOUNDATIONS9_SELF_ASSESSMENT : bioChapter9 === 'reproduction' ? REPRO9_SELF_ASSESSMENT : bioChapter9 === 'diversity' ? DIVERSITY9_SELF_ASSESSMENT : bioChapter9 === 'tissues' ? TISSUES9_SELF_ASSESSMENT : BIOLOGY9_SELF_ASSESSMENT);
}
