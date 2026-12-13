// Class VIII question banks
// Loaded only when a student opens the question bank, solved questions or self assessment for this class,
// so these question banks are no longer part of the download everyone waits for at log-in.
import type { Bank, BankParams } from './bankTypes';
import { SCIENCE8IW_ASSERTION_REASON, SCIENCE8IV_ASSERTION_REASON, SCIENCE8H_ASSERTION_REASON, SCIENCE8M_ASSERTION_REASON, SCIENCE8EC_ASSERTION_REASON } from './ar8';
import { CLASS8_NCERT_SOLVED as CLASSVIII_NCERT_SOLVED, CLASS8_MCQS as CLASSVIII_MCQS, CLASS8_ASSERTIONS as CLASSVIII_ASSERTION_REASON, CLASS8_VERY_SHORT as CLASSVIII_VERY_SHORT, CLASS8_SHORT as CLASSVIII_SHORT, CLASS8_LONG as CLASSVIII_LONG, CLASS8_COMPETENCY as CLASSVIII_CASE_COMPETENCY, CLASS8_SELF_ASSESSMENT as CLASSVIII_SELF_ASSESSMENT } from './class8';
import { MATHS8_SOLVED_QUESTIONS, MATHS8_MCQS, MATHS8_ASSERTION_REASON, MATHS8_VERY_SHORT, MATHS8_SHORT, MATHS8_LONG, MATHS8_COMPETENCY, MATHS8_SELF_ASSESSMENT } from './maths8';
import { SCIENCE8_SOLVED_QUESTIONS, SCIENCE8_MCQS, SCIENCE8_VERY_SHORT, SCIENCE8_SHORT, SCIENCE8_LONG, SCIENCE8_COMPETENCY, SCIENCE8_SELF_ASSESSMENT } from './science8';
import { SCIENCE8IW_SOLVED_QUESTIONS, SCIENCE8IW_MCQS, SCIENCE8IW_VERY_SHORT, SCIENCE8IW_SHORT, SCIENCE8IW_LONG, SCIENCE8IW_COMPETENCY, SCIENCE8IW_SELF_ASSESSMENT } from './science8InvisibleWorld';
import { SCIENCE8H_SOLVED_QUESTIONS, SCIENCE8H_MCQS, SCIENCE8H_VERY_SHORT, SCIENCE8H_SHORT, SCIENCE8H_LONG, SCIENCE8H_COMPETENCY, SCIENCE8H_SELF_ASSESSMENT } from './science8Health';
import { SCIENCE8M_SOLVED_QUESTIONS, SCIENCE8M_MCQS, SCIENCE8M_VERY_SHORT, SCIENCE8M_SHORT, SCIENCE8M_LONG, SCIENCE8M_COMPETENCY, SCIENCE8M_SELF_ASSESSMENT } from './science8Matter';
import { AREA8_MCQS } from './area8_mcq';
import { AREA8_ASSERTIONS } from './area8_ar';
import { AREA8_VERY_SHORT, AREA8_SHORT } from './area8_short';
import { AREA8_LONG } from './area8_long';
import { AREA8_COMPETENCY } from './area8_case';
import { AREA8_NCERT_SOLVED } from './area8_ncert';
import { AREA8_SELF_ASSESSMENT } from './area8_self';
import { GT8_MCQS } from './gt8_mcq';
import { GT8_ASSERTIONS } from './gt8_ar';
import { GT8_VERY_SHORT, GT8_SHORT } from './gt8_short';
import { GT8_LONG } from './gt8_long';
import { GT8_COMPETENCY } from './gt8_case';
import { GT8_NCERT_SOLVED } from './gt8_ncert';
import { GT8_SELF_ASSESSMENT } from './gt8_self';
import { TD8_MCQS } from './td8_mcq';
import { TD8_ASSERTIONS } from './td8_ar';
import { TD8_VERY_SHORT, TD8_SHORT } from './td8_short';
import { TD8_LONG } from './td8_long';
import { TD8_COMPETENCY } from './td8_case';
import { TD8_NCERT_SOLVED } from './td8_ncert';
import { TD8_SELF_ASSESSMENT } from './td8_self';
import { PP8_MCQS } from './pp8_mcq';
import { PP8_ASSERTIONS } from './pp8_ar';
import { PP8_VERY_SHORT, PP8_SHORT } from './pp8_short';
import { PP8_LONG } from './pp8_long';
import { PP8_COMPETENCY } from './pp8_case';
import { PP8_NCERT_SOLVED } from './pp8_ncert';
import { PP8_SELF_ASSESSMENT } from './pp8_self';
import { SN8_MCQS } from './sn8_mcq';
import { SN8_ASSERTIONS } from './sn8_ar';
import { SN8_VERY_SHORT, SN8_SHORT } from './sn8_short';
import { SN8_LONG } from './sn8_long';
import { SN8_COMPETENCY } from './sn8_case';
import { SN8_NCERT_SOLVED } from './sn8_ncert';
import { SN8_SELF_ASSESSMENT } from './sn8_self';
import { NP8_MCQS } from './np8_mcq';
import { NP8_ASSERTIONS } from './np8_ar';
import { NP8_VERY_SHORT, NP8_SHORT } from './np8_short';
import { NP8_LONG } from './np8_long';
import { NP8_COMPETENCY } from './np8_case';
import { NP8_NCERT_SOLVED } from './np8_ncert';
import { NP8_SELF_ASSESSMENT } from './np8_self';
import { PB8_MCQS } from './pb8_mcq';
import { PB8_ASSERTIONS } from './pb8_ar';
import { PB8_VERY_SHORT, PB8_SHORT } from './pb8_short';
import { PB8_LONG } from './pb8_long';
import { PB8_COMPETENCY } from './pb8_case';
import { PB8_NCERT_SOLVED } from './pb8_ncert';
import { PB8_SELF_ASSESSMENT } from './pb8_self';
import { AP8_MCQS } from './ap8_mcq';
import { AP8_ASSERTIONS } from './ap8_ar';
import { AP8_VERY_SHORT, AP8_SHORT } from './ap8_short';
import { AP8_LONG } from './ap8_long';
import { AP8_COMPETENCY } from './ap8_case';
import { AP8_NCERT_SOLVED } from './ap8_ncert';
import { AP8_SELF_ASSESSMENT } from './ap8_self';
import { SQ8_MCQS } from './sq8_mcq';
import { SQ8_ASSERTIONS } from './sq8_ar';
import { SQ8_VERY_SHORT, SQ8_SHORT } from './sq8_short';
import { SQ8_LONG } from './sq8_long';
import { SQ8_COMPETENCY } from './sq8_case';
import { SQ8_NCERT_SOLVED } from './sq8_ncert';
import { SQ8_SELF_ASSESSMENT } from './sq8_self';
import { INV8_MCQS } from './inv8_mcq';
import { INV8_VERY_SHORT, INV8_SHORT, INV8_LONG } from './inv8_short';
import { INV8_COMPETENCY, INV8_ASSERTIONS } from './inv8_case';
import { INV8_NCERT_SOLVED } from './inv8_ncert';
import { INV8_SELF_ASSESSMENT } from './inv8_self';
import { PN8_MCQS } from './pn8_mcq';
import { PN8_VERY_SHORT, PN8_SHORT, PN8_LONG } from './pn8_short';
import { PN8_COMPETENCY, PN8_ASSERTIONS } from './pn8_case';
import { PN8_NCERT_SOLVED } from './pn8_ncert';
import { PN8_SELF_ASSESSMENT } from './pn8_self';
import { EN8_MCQS } from './en8_mcq';
import { EN8_VERY_SHORT, EN8_SHORT, EN8_LONG } from './en8_short';
import { EN8_COMPETENCY, EN8_ASSERTIONS } from './en8_case';
import { EN8_NCERT_SOLVED } from './en8_ncert';
import { EN8_SELF_ASSESSMENT } from './en8_self';
import { HE8_MCQS } from './he8_mcq';
import { HE8_VERY_SHORT, HE8_SHORT, HE8_LONG } from './he8_short';
import { HE8_COMPETENCY, HE8_ASSERTIONS } from './he8_case';
import { HE8_NCERT_SOLVED } from './he8_ncert';
import { HE8_SELF_ASSESSMENT } from './he8_self';
import { IL8_MCQS } from './il8_mcq';
import { IL8_VERY_SHORT, IL8_SHORT, IL8_LONG } from './il8_short';
import { IL8_COMPETENCY, IL8_ASSERTIONS } from './il8_case';
import { IL8_NCERT_SOLVED } from './il8_ncert';
import { IL8_SELF_ASSESSMENT } from './il8_self';
import { LT8_MCQS } from './lt8_mcq';
import { LT8_VERY_SHORT, LT8_SHORT, LT8_LONG } from './lt8_short';
import { LT8_COMPETENCY, LT8_ASSERTIONS } from './lt8_case';
import { LT8_NCERT_SOLVED } from './lt8_ncert';
import { LT8_SELF_ASSESSMENT } from './lt8_self';
import { QD8_MCQS } from './qd8_mcq';
import { QD8_ASSERTIONS } from './qd8_ar';
import { QD8_VERY_SHORT, QD8_SHORT } from './qd8_short';
import { QD8_LONG } from './qd8_long';
import { QD8_COMPETENCY } from './qd8_case';
import { QD8_NCERT_SOLVED } from './qd8_ncert';
import { QD8_SELF_ASSESSMENT } from './qd8_self';
import { PA8_MCQS } from './pa8_mcq';
import { PA8_ASSERTIONS } from './pa8_ar';
import { PA8_VERY_SHORT, PA8_SHORT } from './pa8_short';
import { PA8_LONG } from './pa8_long';
import { PA8_COMPETENCY } from './pa8_case';
import { PA8_NCERT_SOLVED } from './pa8_ncert';
import { PA8_SELF_ASSESSMENT } from './pa8_self';
import { DM8_MCQS } from './dm8_mcq';
import { DM8_ASSERTIONS } from './dm8_ar';
import { DM8_VERY_SHORT, DM8_SHORT } from './dm8_short';
import { DM8_LONG } from './dm8_long';
import { DM8_COMPETENCY } from './dm8_case';
import { DM8_NCERT_SOLVED } from './dm8_ncert';
import { DM8_SELF_ASSESSMENT } from './dm8_self';
import { BP8_MCQS } from './bp8_mcq';
import { BP8_ASSERTIONS } from './bp8_ar';
import { BP8_VERY_SHORT, BP8_SHORT } from './bp8_short';
import { BP8_LONG } from './bp8_long';
import { BP8_COMPETENCY } from './bp8_case';
import { BP8_NCERT_SOLVED } from './bp8_ncert';
import { BP8_SELF_ASSESSMENT } from './bp8_self';
import { FD8_MCQS } from './fd8_mcq';
import { FD8_ASSERTIONS } from './fd8_ar';
import { FD8_VERY_SHORT, FD8_SHORT } from './fd8_short';
import { FD8_LONG } from './fd8_long';
import { FD8_COMPETENCY } from './fd8_case';
import { FD8_NCERT_SOLVED } from './fd8_ncert';
import { FD8_SELF_ASSESSMENT } from './fd8_self';
import { PW8_MCQS } from './pw8_mcq';
import { PW8_VERY_SHORT, PW8_SHORT, PW8_LONG } from './pw8_short';
import { PW8_COMPETENCY, PW8_ASSERTIONS } from './pw8_case';
import { PW8_NCERT_SOLVED } from './pw8_ncert';
import { PW8_SELF_ASSESSMENT } from './pw8_self';
import { KT8_MCQS } from './kt8_mcq';
import { KT8_VERY_SHORT, KT8_SHORT, KT8_LONG } from './kt8_short';
import { KT8_COMPETENCY, KT8_ASSERTIONS } from './kt8_case';
import { KT8_NCERT_SOLVED } from './kt8_ncert';
import { KT8_SELF_ASSESSMENT } from './kt8_self';
import { EH8_MCQS } from './eh8_mcq';
import { EH8_VERY_SHORT, EH8_SHORT, EH8_LONG } from './eh8_short';
import { EH8_COMPETENCY, EH8_ASSERTIONS } from './eh8_case';
import { EH8_NCERT_SOLVED } from './eh8_ncert';
import { EH8_SELF_ASSESSMENT } from './eh8_self';
import { FO8_MCQS } from './fo8_mcq';
import { FO8_ASSERTIONS } from './fo8_ar';
import { FO8_VERY_SHORT, FO8_SHORT } from './fo8_short';
import { FO8_LONG } from './fo8_long';
import { FO8_COMPETENCY } from './fo8_case';
import { FO8_NCERT_SOLVED } from './fo8_ncert';
import { FO8_SELF_ASSESSMENT } from './fo8_self';
import { SOL8_MCQS } from './sol8_mcq';
import { SOL8_ASSERTIONS } from './sol8_ar';
import { SOL8_VERY_SHORT, SOL8_SHORT } from './sol8_short';
import { SOL8_LONG } from './sol8_long';
import { SOL8_COMPETENCY } from './sol8_case';
import { SOL8_NCERT_SOLVED } from './sol8_ncert';
import { SOL8_SELF_ASSESSMENT } from './sol8_self';
import { HARM8_MCQS } from './harm8_mcq';
import { HARM8_ASSERTIONS } from './harm8_ar';
import { HARM8_VERY_SHORT, HARM8_SHORT } from './harm8_short';
import { HARM8_LONG } from './harm8_long';
import { HARM8_COMPETENCY } from './harm8_case';
import { HARM8_NCERT_SOLVED } from './harm8_ncert';
import { HARM8_SELF_ASSESSMENT } from './harm8_self';
import { EM8_MCQS } from './em8_mcq';
import { EM8_VERY_SHORT, EM8_SHORT, EM8_LONG } from './em8_short';
import { EM8_COMPETENCY, EM8_ASSERTIONS } from './em8_case';
import { EM8_NCERT_SOLVED } from './em8_ncert';
import { EM8_SELF_ASSESSMENT } from './em8_self';
import { SCIENCE8EC_SOLVED_QUESTIONS, SCIENCE8EC_MCQS, SCIENCE8EC_VERY_SHORT, SCIENCE8EC_SHORT, SCIENCE8EC_LONG, SCIENCE8EC_COMPETENCY, SCIENCE8EC_SELF_ASSESSMENT } from './science8ElementsCompounds';

export function getBank(p: BankParams): Bank {
  const { preparingFor, qbSubject, mathsChapter8, scienceChapter8 } = p;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'distribute') {
      return {
          ncert: DM8_NCERT_SOLVED,
          mcqs: DM8_MCQS,
          veryshort: DM8_VERY_SHORT,
          short: DM8_SHORT,
          long: DM8_LONG,
          assertion: DM8_ASSERTIONS,
          competency: DM8_COMPETENCY,
      };
  }
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'propa') {
      return {
          ncert: PA8_NCERT_SOLVED,
          mcqs: PA8_MCQS,
          veryshort: PA8_VERY_SHORT,
          short: PA8_SHORT,
          long: PA8_LONG,
          assertion: PA8_ASSERTIONS,
          competency: PA8_COMPETENCY,
      };
  }
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'algplay') {
      return {
          ncert: AP8_NCERT_SOLVED,
          mcqs: AP8_MCQS,
          veryshort: AP8_VERY_SHORT,
          short: AP8_SHORT,
          long: AP8_LONG,
          assertion: AP8_ASSERTIONS,
          competency: AP8_COMPETENCY,
      };
  }
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'propb') {
      return {
          ncert: PB8_NCERT_SOLVED,
          mcqs: PB8_MCQS,
          veryshort: PB8_VERY_SHORT,
          short: PB8_SHORT,
          long: PB8_LONG,
          assertion: PB8_ASSERTIONS,
          competency: PB8_COMPETENCY,
      };
  }
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'numberplay') {
      return {
          ncert: NP8_NCERT_SOLVED,
          mcqs: NP8_MCQS,
          veryshort: NP8_VERY_SHORT,
          short: NP8_SHORT,
          long: NP8_LONG,
          assertion: NP8_ASSERTIONS,
          competency: NP8_COMPETENCY,
      };
  } else if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'story') {
      return {
          ncert: SN8_NCERT_SOLVED,
          mcqs: SN8_MCQS,
          veryshort: SN8_VERY_SHORT,
          short: SN8_SHORT,
          long: SN8_LONG,
          assertion: SN8_ASSERTIONS,
          competency: SN8_COMPETENCY,
      };
  } else if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'powerplay') {
      return {
          ncert: PP8_NCERT_SOLVED,
          mcqs: PP8_MCQS,
          veryshort: PP8_VERY_SHORT,
          short: PP8_SHORT,
          long: PP8_LONG,
          assertion: PP8_ASSERTIONS,
          competency: PP8_COMPETENCY,
      };
  } else if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'tales') {
    return {
          ncert: TD8_NCERT_SOLVED,
          mcqs: TD8_MCQS,
          veryshort: TD8_VERY_SHORT,
          short: TD8_SHORT,
          long: TD8_LONG,
          assertion: TD8_ASSERTIONS,
          competency: TD8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'themes') {
    return {
          ncert: GT8_NCERT_SOLVED,
          mcqs: GT8_MCQS,
          veryshort: GT8_VERY_SHORT,
          short: GT8_SHORT,
          long: GT8_LONG,
          assertion: GT8_ASSERTIONS,
          competency: GT8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'area') {
    return {
          ncert: AREA8_NCERT_SOLVED,
          mcqs: AREA8_MCQS,
          veryshort: AREA8_VERY_SHORT,
          short: AREA8_SHORT,
          long: AREA8_LONG,
          assertion: AREA8_ASSERTIONS,
          competency: AREA8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'baudhayana') {
    return {
          ncert: BP8_NCERT_SOLVED,
          mcqs: BP8_MCQS,
          veryshort: BP8_VERY_SHORT,
          short: BP8_SHORT,
          long: BP8_LONG,
          assertion: BP8_ASSERTIONS,
          competency: BP8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'fractions') {
    return {
          ncert: FD8_NCERT_SOLVED,
          mcqs: FD8_MCQS,
          veryshort: FD8_VERY_SHORT,
          short: FD8_SHORT,
          long: FD8_LONG,
          assertion: FD8_ASSERTIONS,
          competency: FD8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'square-and-cube') {
    return {
          ncert: SQ8_NCERT_SOLVED,
          mcqs: SQ8_MCQS,
          veryshort: SQ8_VERY_SHORT,
          short: SQ8_SHORT,
          long: SQ8_LONG,
          assertion: SQ8_ASSERTIONS,
          competency: SQ8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'quadrilaterals') {
    return {
          ncert: QD8_NCERT_SOLVED,
          mcqs: QD8_MCQS,
          veryshort: QD8_VERY_SHORT,
          short: QD8_SHORT,
          long: QD8_LONG,
          assertion: QD8_ASSERTIONS,
          competency: QD8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'maths') {
    return {
          ncert: MATHS8_SOLVED_QUESTIONS,
          mcqs: MATHS8_MCQS,
          veryshort: MATHS8_VERY_SHORT,
          short: MATHS8_SHORT,
          long: MATHS8_LONG,
          assertion: MATHS8_ASSERTION_REASON,
          competency: MATHS8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'elements-compounds') {
    return {
          ncert: EN8_NCERT_SOLVED,
          mcqs: EN8_MCQS,
          veryshort: EN8_VERY_SHORT,
          short: EN8_SHORT,
          long: EN8_LONG,
          assertion: EN8_ASSERTIONS,
          competency: EN8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'matter') {
    return {
          ncert: PN8_NCERT_SOLVED,
          mcqs: PN8_MCQS,
          veryshort: PN8_VERY_SHORT,
          short: PN8_SHORT,
          long: PN8_LONG,
          assertion: PN8_ASSERTIONS,
          competency: PN8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'investigative-world') {
    return {
          ncert: INV8_NCERT_SOLVED,
          mcqs: INV8_MCQS,
          veryshort: INV8_VERY_SHORT,
          short: INV8_SHORT,
          long: INV8_LONG,
          assertion: INV8_ASSERTIONS,
          competency: INV8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'our-home') {
    return {
          ncert: EH8_NCERT_SOLVED,
          mcqs: EH8_MCQS,
          veryshort: EH8_VERY_SHORT,
          short: EH8_SHORT,
          long: EH8_LONG,
          assertion: EH8_ASSERTIONS,
          competency: EH8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'light') {
    return {
          ncert: LT8_NCERT_SOLVED,
          mcqs: LT8_MCQS,
          veryshort: LT8_VERY_SHORT,
          short: LT8_SHORT,
          long: LT8_LONG,
          assertion: LT8_ASSERTIONS,
          competency: LT8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'keeping-time') {
    return {
          ncert: KT8_NCERT_SOLVED,
          mcqs: KT8_MCQS,
          veryshort: KT8_VERY_SHORT,
          short: KT8_SHORT,
          long: KT8_LONG,
          assertion: KT8_ASSERTIONS,
          competency: KT8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'pressure') {
    return {
          ncert: PW8_NCERT_SOLVED,
          mcqs: PW8_MCQS,
          veryshort: PW8_VERY_SHORT,
          short: PW8_SHORT,
          long: PW8_LONG,
          assertion: PW8_ASSERTIONS,
          competency: PW8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'forces') {
    return {
          ncert: FO8_NCERT_SOLVED,
          mcqs: FO8_MCQS,
          veryshort: FO8_VERY_SHORT,
          short: FO8_SHORT,
          long: FO8_LONG,
          assertion: FO8_ASSERTIONS,
          competency: FO8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'emheat') {
    return {
          ncert: EM8_NCERT_SOLVED,
          mcqs: EM8_MCQS,
          veryshort: EM8_VERY_SHORT,
          short: EM8_SHORT,
          long: EM8_LONG,
          assertion: EM8_ASSERTIONS,
          competency: EM8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'solutions') {
    return {
          ncert: SOL8_NCERT_SOLVED,
          mcqs: SOL8_MCQS,
          veryshort: SOL8_VERY_SHORT,
          short: SOL8_SHORT,
          long: SOL8_LONG,
          assertion: SOL8_ASSERTIONS,
          competency: SOL8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'harmony') {
    return {
          ncert: HARM8_NCERT_SOLVED,
          mcqs: HARM8_MCQS,
          veryshort: HARM8_VERY_SHORT,
          short: HARM8_SHORT,
          long: HARM8_LONG,
          assertion: HARM8_ASSERTIONS,
          competency: HARM8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'elements-compounds') {
    return {
          ncert: SCIENCE8EC_SOLVED_QUESTIONS,
          mcqs: SCIENCE8EC_MCQS,
          veryshort: SCIENCE8EC_VERY_SHORT,
          short: SCIENCE8EC_SHORT,
          long: SCIENCE8EC_LONG,
          assertion: SCIENCE8EC_ASSERTION_REASON,
          competency: SCIENCE8EC_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'matter') {
    return {
          ncert: SCIENCE8M_SOLVED_QUESTIONS,
          mcqs: SCIENCE8M_MCQS,
          veryshort: SCIENCE8M_VERY_SHORT,
          short: SCIENCE8M_SHORT,
          long: SCIENCE8M_LONG,
          assertion: SCIENCE8M_ASSERTION_REASON,
          competency: SCIENCE8M_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'health') {
    return {
          ncert: HE8_NCERT_SOLVED,
          mcqs: HE8_MCQS,
          veryshort: HE8_VERY_SHORT,
          short: HE8_SHORT,
          long: HE8_LONG,
          assertion: HE8_ASSERTIONS,
          competency: HE8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'invisible-living-world') {
    return {
          ncert: IL8_NCERT_SOLVED,
          mcqs: IL8_MCQS,
          veryshort: IL8_VERY_SHORT,
          short: IL8_SHORT,
          long: IL8_LONG,
          assertion: IL8_ASSERTIONS,
          competency: IL8_COMPETENCY,
    };
  } else if (preparingFor === '8th' && qbSubject === 'science') {
    return {
          ncert: SCIENCE8_SOLVED_QUESTIONS,
          mcqs: SCIENCE8_MCQS,
          veryshort: SCIENCE8_VERY_SHORT,
          short: SCIENCE8_SHORT,
          long: SCIENCE8_LONG,
          assertion: SCIENCE8IW_ASSERTION_REASON,
          competency: SCIENCE8_COMPETENCY,
    };
  } else {
    return {
          ncert: CLASSVIII_NCERT_SOLVED,
          mcqs: CLASSVIII_MCQS,
          veryshort: CLASSVIII_VERY_SHORT,
          short: CLASSVIII_SHORT,
          long: CLASSVIII_LONG,
          assertion: CLASSVIII_ASSERTION_REASON,
          competency: CLASSVIII_CASE_COMPETENCY,
    };
  }
}

export function getSelf(p: BankParams): any[] {
  const { preparingFor, qbSubject, mathsChapter8, scienceChapter8 } = p;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'distribute') return DM8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'propa') return PA8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'propb') return PB8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'algplay') return AP8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'numberplay') return NP8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'story') return SN8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'powerplay') return PP8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'tales') return TD8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'themes') return GT8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'area') return AREA8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'baudhayana') return BP8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'fractions') return FD8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'square-and-cube') return SQ8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'quadrilaterals') return QD8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'maths') return MATHS8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'investigative-world') return INV8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'matter') return PN8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'elements-compounds') return EN8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'our-home') return EH8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'light') return LT8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'keeping-time') return KT8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'pressure') return PW8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'forces') return FO8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'emheat') return EM8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'solutions') return SOL8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'harmony') return HARM8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'invisible-living-world') return IL8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'health') return HE8_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'matter') return SCIENCE8M_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'elements-compounds') return SCIENCE8EC_SELF_ASSESSMENT;
  if (preparingFor === '8th' && qbSubject === 'science') return SCIENCE8_SELF_ASSESSMENT;
  return CLASSVIII_SELF_ASSESSMENT;
}
