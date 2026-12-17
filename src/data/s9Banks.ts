// Question banks of the Class IX Science chapters listed in s9Chapters.ts (study content: loaded only with bank9).
import type { Bank } from './bankTypes';
import { MIX9_MCQS } from './mix9_mcq';
import { MIX9_ASSERTIONS } from './mix9_ar';
import { MIX9_VERY_SHORT, MIX9_SHORT } from './mix9_short';
import { MIX9_LONG } from './mix9_long';
import { MIX9_COMPETENCY } from './mix9_case';
import { MIX9_NCERT_SOLVED } from './mix9_ncert';
import { MIX9_SELF_ASSESSMENT } from './mix9_self';

import { EARTH9_MCQS } from './earth9_mcq';
import { EARTH9_ASSERTIONS } from './earth9_ar';
import { EARTH9_VERY_SHORT, EARTH9_SHORT } from './earth9_short';
import { EARTH9_LONG } from './earth9_long';
import { EARTH9_COMPETENCY } from './earth9_case';
import { EARTH9_NCERT_SOLVED } from './earth9_ncert';
import { EARTH9_SELF_ASSESSMENT } from './earth9_self';

import { MOTION9_MCQS } from './motion9_mcq';
import { MOTION9_ASSERTIONS } from './motion9_ar';
import { MOTION9_VERY_SHORT, MOTION9_SHORT } from './motion9_short';
import { MOTION9_LONG } from './motion9_long';
import { MOTION9_COMPETENCY } from './motion9_case';
import { MOTION9_NCERT_SOLVED } from './motion9_ncert';
import { MOTION9_SELF_ASSESSMENT } from './motion9_self';

import { FORCES9_MCQS } from './forces9_mcq';
import { FORCES9_ASSERTIONS } from './forces9_ar';
import { FORCES9_VERY_SHORT, FORCES9_SHORT } from './forces9_short';
import { FORCES9_LONG } from './forces9_long';
import { FORCES9_COMPETENCY } from './forces9_case';
import { FORCES9_NCERT_SOLVED } from './forces9_ncert';
import { FORCES9_SELF_ASSESSMENT } from './forces9_self';

import { ENERGY9_MCQS } from './energy9_mcq';
import { ENERGY9_ASSERTIONS } from './energy9_ar';
import { ENERGY9_VERY_SHORT, ENERGY9_SHORT } from './energy9_short';
import { ENERGY9_LONG } from './energy9_long';
import { ENERGY9_COMPETENCY } from './energy9_case';
import { ENERGY9_NCERT_SOLVED } from './energy9_ncert';
import { ENERGY9_SELF_ASSESSMENT } from './energy9_self';

import { SOUND9_MCQS } from './sound9_mcq';
import { SOUND9_ASSERTIONS } from './sound9_ar';
import { SOUND9_VERY_SHORT, SOUND9_SHORT } from './sound9_short';
import { SOUND9_LONG } from './sound9_long';
import { SOUND9_COMPETENCY } from './sound9_case';
import { SOUND9_NCERT_SOLVED } from './sound9_ncert';
import { SOUND9_SELF_ASSESSMENT } from './sound9_self';

import { FOUNDATIONS9_MCQS } from './foundations9_mcq';
import { FOUNDATIONS9_ASSERTIONS } from './foundations9_ar';
import { FOUNDATIONS9_VERY_SHORT, FOUNDATIONS9_SHORT } from './foundations9_short';
import { FOUNDATIONS9_LONG } from './foundations9_long';
import { FOUNDATIONS9_COMPETENCY } from './foundations9_case';
import { FOUNDATIONS9_NCERT_SOLVED } from './foundations9_ncert';
import { FOUNDATIONS9_SELF_ASSESSMENT } from './foundations9_self';

import { CELL9_MCQS } from './cell9_mcq';
import { CELL9_ASSERTIONS } from './cell9_ar';
import { CELL9_VERY_SHORT, CELL9_SHORT } from './cell9_short';
import { CELL9_LONG } from './cell9_long';
import { CELL9_COMPETENCY } from './cell9_case';
import { CELL9_NCERT_SOLVED } from './cell9_ncert';
import { CELL9_SELF_ASSESSMENT } from './cell9_self';

import { TISSUE9_MCQS } from './tissue9_mcq';
import { TISSUE9_ASSERTIONS } from './tissue9_ar';
import { TISSUE9_VERY_SHORT, TISSUE9_SHORT } from './tissue9_short';
import { TISSUE9_LONG } from './tissue9_long';
import { TISSUE9_COMPETENCY } from './tissue9_case';
import { TISSUE9_NCERT_SOLVED } from './tissue9_ncert';
import { TISSUE9_SELF_ASSESSMENT } from './tissue9_self';

import { DIVER9_MCQS } from './diver9_mcq';
import { DIVER9_ASSERTIONS } from './diver9_ar';
import { DIVER9_VERY_SHORT, DIVER9_SHORT } from './diver9_short';
import { DIVER9_LONG } from './diver9_long';
import { DIVER9_COMPETENCY } from './diver9_case';
import { DIVER9_NCERT_SOLVED } from './diver9_ncert';
import { DIVER9_SELF_ASSESSMENT } from './diver9_self';

/** keyed "subject:chapter" */
export const S9_BANKS: Record<string, (Bank & { self: any[] }) | undefined> = {
  'chemistry:mixtures': { ncert: MIX9_NCERT_SOLVED, mcqs: MIX9_MCQS, veryshort: MIX9_VERY_SHORT, short: MIX9_SHORT, long: MIX9_LONG, assertion: MIX9_ASSERTIONS, competency: MIX9_COMPETENCY, self: MIX9_SELF_ASSESSMENT },
  'foundations:earth': { ncert: EARTH9_NCERT_SOLVED, mcqs: EARTH9_MCQS, veryshort: EARTH9_VERY_SHORT, short: EARTH9_SHORT, long: EARTH9_LONG, assertion: EARTH9_ASSERTIONS, competency: EARTH9_COMPETENCY, self: EARTH9_SELF_ASSESSMENT },
  'biology:diversity': { ncert: DIVER9_NCERT_SOLVED, mcqs: DIVER9_MCQS, veryshort: DIVER9_VERY_SHORT, short: DIVER9_SHORT, long: DIVER9_LONG, assertion: DIVER9_ASSERTIONS, competency: DIVER9_COMPETENCY, self: DIVER9_SELF_ASSESSMENT },
  'biology:tissues': { ncert: TISSUE9_NCERT_SOLVED, mcqs: TISSUE9_MCQS, veryshort: TISSUE9_VERY_SHORT, short: TISSUE9_SHORT, long: TISSUE9_LONG, assertion: TISSUE9_ASSERTIONS, competency: TISSUE9_COMPETENCY, self: TISSUE9_SELF_ASSESSMENT },
  'biology:cell': { ncert: CELL9_NCERT_SOLVED, mcqs: CELL9_MCQS, veryshort: CELL9_VERY_SHORT, short: CELL9_SHORT, long: CELL9_LONG, assertion: CELL9_ASSERTIONS, competency: CELL9_COMPETENCY, self: CELL9_SELF_ASSESSMENT },
  'foundations:foundations': { ncert: FOUNDATIONS9_NCERT_SOLVED, mcqs: FOUNDATIONS9_MCQS, veryshort: FOUNDATIONS9_VERY_SHORT, short: FOUNDATIONS9_SHORT, long: FOUNDATIONS9_LONG, assertion: FOUNDATIONS9_ASSERTIONS, competency: FOUNDATIONS9_COMPETENCY, self: FOUNDATIONS9_SELF_ASSESSMENT },
  'physics:sound': { ncert: SOUND9_NCERT_SOLVED, mcqs: SOUND9_MCQS, veryshort: SOUND9_VERY_SHORT, short: SOUND9_SHORT, long: SOUND9_LONG, assertion: SOUND9_ASSERTIONS, competency: SOUND9_COMPETENCY, self: SOUND9_SELF_ASSESSMENT },
  'physics:energy': { ncert: ENERGY9_NCERT_SOLVED, mcqs: ENERGY9_MCQS, veryshort: ENERGY9_VERY_SHORT, short: ENERGY9_SHORT, long: ENERGY9_LONG, assertion: ENERGY9_ASSERTIONS, competency: ENERGY9_COMPETENCY, self: ENERGY9_SELF_ASSESSMENT },
  'physics:forces': { ncert: FORCES9_NCERT_SOLVED, mcqs: FORCES9_MCQS, veryshort: FORCES9_VERY_SHORT, short: FORCES9_SHORT, long: FORCES9_LONG, assertion: FORCES9_ASSERTIONS, competency: FORCES9_COMPETENCY, self: FORCES9_SELF_ASSESSMENT },
  'physics:motion': { ncert: MOTION9_NCERT_SOLVED, mcqs: MOTION9_MCQS, veryshort: MOTION9_VERY_SHORT, short: MOTION9_SHORT, long: MOTION9_LONG, assertion: MOTION9_ASSERTIONS, competency: MOTION9_COMPETENCY, self: MOTION9_SELF_ASSESSMENT },
};
