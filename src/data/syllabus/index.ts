import { CLASS6, CLASS7, CLASS8 } from './class6to8';
import { CLASS9, CLASS10 } from './class9to10';
import { CLASS11, CLASS12 } from './class11to12';
import { IOQM, RMS6, RMS9, SAINIK6, SAINIK9, SOF_CLASSES, sofImoPage, sofNsoPage } from './exams';
import { BITSAT, CLAT_UG, CUET_UG, JEE_MAIN, NDA, NEET_UG, NSE_INO, RMO_INMO } from './after12';
import type { SylPage } from './types';

export interface SylOption { label: string; sub: string; path: string }
export interface SylCrumb { label: string; path: string }
export type SylView =
  | { kind: 'home'; schools: SylOption[]; entrance: SylOption[]; olympiads: SylOption[]; after12: SylOption[] }
  | { kind: 'menu'; title: string; hint: string; options: SylOption[]; crumbs: SylCrumb[] }
  | { kind: 'page'; page: SylPage; crumbs: SylCrumb[] };

const SCHOOL: Record<number, SylPage> = { 6: CLASS6, 7: CLASS7, 8: CLASS8, 9: CLASS9, 10: CLASS10, 11: CLASS11, 12: CLASS12 };
const HOME: SylCrumb = { label: 'Syllabus', path: '/syllabus' };

const ENTRANCE: SylOption[] = [
  { label: 'Sainik School', sub: 'Class 6 and Class 9 entrance', path: '/syllabus/sainik-school' },
  { label: 'RMS', sub: 'Rashtriya Military School, Class 6 and Class 9 entrance', path: '/syllabus/rms' },
];

const OLYMPIADS: SylOption[] = [
  { label: 'SOF IMO', sub: 'Mathematics Olympiad, Classes 6 to 12', path: '/syllabus/sof-imo' },
  { label: 'SOF NSO', sub: 'Science Olympiad, Classes 6 to 12', path: '/syllabus/sof-nso' },
  { label: 'IOQM', sub: 'Indian Olympiad Qualifier in Mathematics', path: '/syllabus/ioqm' },
  { label: 'RMO and INMO', sub: 'Regional and Indian National Mathematical Olympiad', path: '/syllabus/rmo-inmo' },
  { label: 'NSE and INO', sub: 'Physics, Chemistry, Biology, Astronomy and Junior Science Olympiads', path: '/syllabus/nse-ino' },
];

const OLYMPIAD_PAGES: Record<string, SylPage> = { 'rmo-inmo': RMO_INMO, 'nse-ino': NSE_INO };

const AFTER12: Record<string, { option: SylOption; page: SylPage }> = {
  'jee-main': { option: { label: 'JEE Main', sub: 'Engineering and architecture, B.E., B.Tech., B.Arch.', path: '/syllabus/jee-main' }, page: JEE_MAIN },
  'neet-ug': { option: { label: 'NEET UG', sub: 'Medical entrance', path: '/syllabus/neet-ug' }, page: NEET_UG },
  bitsat: { option: { label: 'BITSAT', sub: 'BITS Pilani admission test', path: '/syllabus/bitsat' }, page: BITSAT },
  'cuet-ug': { option: { label: 'CUET UG', sub: 'Central and other universities, undergraduate', path: '/syllabus/cuet-ug' }, page: CUET_UG },
  clat: { option: { label: 'CLAT UG', sub: 'Law, National Law Universities', path: '/syllabus/clat' }, page: CLAT_UG },
  nda: { option: { label: 'NDA and NA', sub: 'National Defence Academy and Naval Academy', path: '/syllabus/nda' }, page: NDA },
};

export function resolveSyllabus(pathname: string): SylView {
  const parts = pathname.replace(/^\/syllabus\/?/, '').split('/').filter(Boolean);
  const [first, second] = parts;
  const home: SylView = {
    kind: 'home',
    schools: Object.keys(SCHOOL).map((c) => ({ label: `Class ${c}`, sub: 'CBSE Board', path: `/syllabus/class-${c}` })),
    entrance: ENTRANCE,
    olympiads: OLYMPIADS,
    after12: Object.values(AFTER12).map((x) => x.option),
  };
  if (!first || parts.length > 2) return home;

  const cls = /^class-(\d+)$/.exec(first)?.[1];
  if (cls && SCHOOL[Number(cls)]) {
    const here = { label: `Class ${cls}`, path: `/syllabus/${first}` };
    if (second === 'cbse') return { kind: 'page', page: SCHOOL[Number(cls)], crumbs: [HOME, here] };
    return { kind: 'menu', title: `Class ${cls}`, hint: 'Choose your board.', options: [{ label: 'CBSE Board', sub: 'Complete syllabus, session 2026-27', path: `/syllabus/${first}/cbse` }], crumbs: [HOME] };
  }

  if (OLYMPIAD_PAGES[first] && parts.length === 1) return { kind: 'page', page: OLYMPIAD_PAGES[first], crumbs: [HOME] };
  if (AFTER12[first] && parts.length === 1) return { kind: 'page', page: AFTER12[first].page, crumbs: [HOME] };

  if (first === 'sainik-school' || first === 'rms') {
    const sainik = first === 'sainik-school';
    const name = sainik ? 'Sainik School' : 'RMS';
    const here = { label: name, path: `/syllabus/${first}` };
    if (second === 'class-6') return { kind: 'page', page: sainik ? SAINIK6 : RMS6, crumbs: [HOME, here] };
    if (second === 'class-9') return { kind: 'page', page: sainik ? SAINIK9 : RMS9, crumbs: [HOME, here] };
    return { kind: 'menu', title: name, hint: 'Choose the entrance.', options: [{ label: 'Class 6 entrance', sub: 'Complete syllabus', path: `/syllabus/${first}/class-6` }, { label: 'Class 9 entrance', sub: 'Complete syllabus', path: `/syllabus/${first}/class-9` }], crumbs: [HOME] };
  }

  if (first === 'sof-imo' || first === 'sof-nso') {
    const imo = first === 'sof-imo';
    const name = imo ? 'SOF IMO' : 'SOF NSO';
    const here = { label: name, path: `/syllabus/${first}` };
    const c = Number(/^class-(\d+)$/.exec(second || '')?.[1]);
    if ((SOF_CLASSES as readonly number[]).includes(c)) return { kind: 'page', page: imo ? sofImoPage(c) : sofNsoPage(c), crumbs: [HOME, here] };
    return { kind: 'menu', title: name, hint: 'Choose your class.', options: SOF_CLASSES.map((n) => ({ label: `Class ${n}`, sub: imo ? 'Mathematics' : 'Science', path: `/syllabus/${first}/class-${n}` })), crumbs: [HOME] };
  }

  if (first === 'ioqm') return { kind: 'page', page: IOQM, crumbs: [HOME] };
  return home;
}
