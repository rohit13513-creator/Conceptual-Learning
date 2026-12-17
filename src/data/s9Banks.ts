// Question banks of the Class IX Science chapters listed in s9Chapters.ts (study content: loaded only with bank9).
import type { Bank } from './bankTypes';
import { MIX9_MCQS } from './mix9_mcq';
import { MIX9_ASSERTIONS } from './mix9_ar';
import { MIX9_VERY_SHORT, MIX9_SHORT } from './mix9_short';
import { MIX9_LONG } from './mix9_long';
import { MIX9_COMPETENCY } from './mix9_case';
import { MIX9_NCERT_SOLVED } from './mix9_ncert';
import { MIX9_SELF_ASSESSMENT } from './mix9_self';

/** keyed "subject:chapter" */
export const S9_BANKS: Record<string, (Bank & { self: any[] }) | undefined> = {
  'chemistry:mixtures': { ncert: MIX9_NCERT_SOLVED, mcqs: MIX9_MCQS, veryshort: MIX9_VERY_SHORT, short: MIX9_SHORT, long: MIX9_LONG, assertion: MIX9_ASSERTIONS, competency: MIX9_COMPETENCY, self: MIX9_SELF_ASSESSMENT },
};
