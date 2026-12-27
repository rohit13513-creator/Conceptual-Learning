import React, { useLayoutEffect, useRef, useState } from 'react';
import type { M9NewKey } from '../data/m9Chapters';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { SAINIK_TOPICS, type SainikPart, type SainikTopicKey } from '../data/sainik/topics';

// The top menus Notes, NCERT Solved, Question Bank and Self assessment all share this tree:
// Class > Maths / Science > (Physics / Chemistry / Biology / Environmental Science) > chapter.
// Registered students only ever see their own class. Choosing a chapter sets the class, subject and chapter and then opens that
// chapter's notes screen (mode 'notes') or the solved / question bank / self assessment screen (mode 'practice').
type M8 = 'quadrilaterals' | 'square-and-cube' | 'fractions' | 'baudhayana' | 'area' | 'themes' | 'tales' | 'powerplay' | 'story' | 'numberplay' | 'distribute' | 'propa' | 'propb' | 'algplay';
type S8 = 'investigative-world' | 'invisible-living-world' | 'health' | 'matter' | 'elements-compounds' | 'harmony' | 'solutions' | 'emheat' | 'forces' | 'pressure' | 'keeping-time' | 'our-home' | 'light';
type M9 = 'circles' | 'propositions' | 'linear' | 'algorithms' | 'quadrilaterals' | 'combine' | M9NewKey;
type P9 = 'motion' | 'forces' | 'energy' | 'sound';
type C9 = 'atom' | 'bond' | 'mixtures';
type B9 = 'cell' | 'tissues' | 'diversity' | 'reproduction';
type P10 = 'light' | 'electricity' | 'magnetic';
type C10 = 'reactions' | 'carbon' | 'acids' | 'metals';
type B10 = 'life-processes' | 'control-coordination' | 'reproduction' | 'heredity' | 'environment';

export type NotesMenuActions = {
  setPreparingFor: (v: any) => void;
  setQbSubject: (v: any) => void;
  changeView: (v: any) => void;
  setMathsChapter8: (v: M8) => void;
  setScienceChapter8: (v: S8) => void;
  setMathsChapter9: (v: M9) => void;
  setPhysicsChapter9: (v: P9) => void;
  setChemChapter9: (v: C9) => void;
  setBioChapter9: (v: B9) => void;
  setGenChapter9: (v: 'foundations' | 'earth') => void;
  setPhysicsChapter10: (v: P10) => void;
  setChemChapter10: (v: C10) => void;
  setBioChapter10: (v: B10) => void;
  setMathsChapter10: (v: 'real' | 'poly' | 'tri' | 'circ') => void;
  openSainik: (topic: SainikTopicKey, part: SainikPart) => void;
};

type Props = {
  menuId: string;
  title: string;
  icon: React.ReactNode;
  // 'notes' opens each notes screen; 'practice' opens practiceView (ncert, qbank or assessment)
  mode: 'notes' | 'practice';
  practiceView?: string;
  actions: NotesMenuActions;
  activeView: string;
  isLightMode: boolean;
  // the screens on which this tab shows as the current one
  activeViews: string[];
  isClassExempt: boolean;
  studentTrack: '8th' | '9th' | '10th' | '12th' | 'canadian' | 'sainik' | 'unavailable' | null;
  openMenu: string | null;
  setOpenMenu: (v: string | null) => void;
};

export default function ChapterMenu({ menuId, title, icon, mode, practiceView = 'ncert', actions, isLightMode, activeView, activeViews, isClassExempt, studentTrack, openMenu, setOpenMenu }: Props) {
  const { setPreparingFor, setQbSubject, changeView, setMathsChapter8, setScienceChapter8, setMathsChapter9, setPhysicsChapter9, setChemChapter9, setBioChapter9, setGenChapter9, setPhysicsChapter10, setChemChapter10, setBioChapter10, setMathsChapter10, openSainik } = actions;
  // which branch is open (a path such as 'c10>science>physics')
  const [notesPath, setNotesPath] = useState('');
  const notes = mode === 'notes';
  // the notes screen for a chapter, or the practice screen this menu belongs to
  const dest = (notesView: string) => (notes ? notesView : practiceView);
  // on a phone the menu can start far to the right, so slide it back until it fits on the screen
  const menuRef = useRef<HTMLDivElement | null>(null);
  // the screen width read while the menu is closed (an open menu that spills over makes a phone report a wider page)
  const screenW = useRef(0);
  useLayoutEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    const vw = screenW.current || window.innerWidth;
    el.style.maxWidth = `${vw - 16}px`;
    el.scrollLeft = el.scrollWidth;
    // measured from the button's own box, not from the menu, so an earlier slide cannot throw the sum off
    const left = el.parentElement!.getBoundingClientRect().left;
    const over = left + el.offsetWidth - (vw - 8);
    el.style.transform = over > 0 ? `translateX(-${Math.min(over, Math.max(0, left - 8))}px)` : '';
  }, [openMenu, notesPath]);
    type NNode = { key: string; label: string; children?: NNode[]; onClick?: () => void };
      const leaf = (key: string, label: string, onClick: () => void): NNode => ({ key, label, onClick });
      const branch = (key: string, label: string, children: NNode[]): NNode => ({ key, label, children });
      // each chapter opens its own notes screen: set the class and subject, pick the chapter, then change the view
      const m8 = (ch: M8) => () => { setPreparingFor('8th'); setQbSubject('maths'); setMathsChapter8(ch); changeView(dest('mathsNotes8')); };
      const s8 = (ch: S8) => () => { setPreparingFor('8th'); setQbSubject('science'); setScienceChapter8(ch); changeView(dest('scienceNotes8')); };
      const m9 = (ch: M9) => () => { setPreparingFor('9th'); setQbSubject('maths'); setMathsChapter9(ch); changeView(dest('mathsNotes9')); };
      const p9 = (ch: P9) => () => { setPreparingFor('9th'); setQbSubject('physics'); setPhysicsChapter9(ch); changeView(dest('physicsNotes9')); };
      const c9 = (ch: C9) => () => { setPreparingFor('9th'); setQbSubject('chemistry'); setChemChapter9(ch); changeView(dest('chemNotes9')); };
      const b9 = (ch: B9) => () => { setPreparingFor('9th'); setQbSubject('biology'); setBioChapter9(ch); changeView(dest('bioNotes')); };
      const p10 = (ch: P10) => () => { setPreparingFor('10th'); setQbSubject('physics'); setPhysicsChapter10(ch); changeView(dest('learn')); };
      const c10 = (ch: C10) => () => { setPreparingFor('10th'); if (!notes) setQbSubject('chemistry'); setChemChapter10(ch); changeView(dest('chemNotes')); };
      const b10 = (ch: B10) => () => { setPreparingFor('10th'); setQbSubject('biology'); setBioChapter10(ch); changeView(dest('bioNotes10')); };
      // Sainik School / RMS: notes, question bank and self assessment (there is no NCERT Solved for this course)
      const sainikPart: SainikPart | null = notes ? 'notes' : practiceView === 'qbank' ? 'bank' : practiceView === 'assessment' ? 'self' : null;
      const classes: (NNode & { grade: '8th' | '9th' | '10th' | '12th' | 'canadian' | 'sainik' })[] = [
        { grade: '8th', ...branch('c8', 'Class 8', [
          branch('c8>maths', 'Maths', [
            leaf('q', 'Quadrilaterals', m8('quadrilaterals')),
            leaf('sc', 'A Square and a Cube', m8('square-and-cube')),
            leaf('fr', 'Fractions in Disguise', m8('fractions')),
            leaf('bp', 'Baudhāyana-Pythagoras Theorem', m8('baudhayana')),
            leaf('ar', 'Area', m8('area')),
            leaf('th', 'Geometric Themes', m8('themes')),
            leaf('dl', 'Dots and Lines', m8('tales')),
            leaf('pp', 'Power Play', m8('powerplay')),
            leaf('sn', 'A Story of Numbers', m8('story')),
            leaf('np', 'Number Play', m8('numberplay')),
            leaf('prb', 'Proportional Reasoning-2', m8('propb')),
            leaf('alp', 'Algebra Play', m8('algplay')),
            leaf('pra', 'Proportional Reasoning-1', m8('propa')),
            leaf('dsb', 'We Distribute, Yet Things Multiply', m8('distribute')),
          ]),
          branch('c8>science', 'Science', [
            branch('c8>science>physics', 'Physics', [
              leaf('li', 'Light: Mirrors and Lenses', s8('light')),
              leaf('fo', 'Exploring Forces', s8('forces')),
              leaf('pw', 'Pressure, Winds, Storms & Cyclones', s8('pressure')),
              leaf('kt', 'Keeping Time with the Skies', s8('keeping-time')),
              leaf('em', 'Electricity: Magnetic & Heating Effects', s8('emheat')),
            ]),
            branch('c8>science>chemistry', 'Chemistry', [
              leaf('pm', 'Particulate Matter', s8('matter')),
              leaf('ec', 'Elements & Compounds', s8('elements-compounds')),
              leaf('ss', 'Solutes, Solvents & Solutions', s8('solutions')),
            ]),
            branch('c8>science>biology', 'Biology', [
              leaf('il', 'Invisible Living World', s8('invisible-living-world')),
              leaf('he', 'Health', s8('health')),
            ]),
            branch('c8>science>environment', 'Environmental Science', [
              leaf('ha', 'How Nature Works in Harmony', s8('harmony')),
              leaf('oh', 'Our Home: Earth, a Unique Planet', s8('our-home')),
            ]),
            branch('c8>science>general', 'General Science', [
              leaf('iw', 'Investigative World', s8('investigative-world')),
            ]),
          ]),
        ]) },
        { grade: '9th', ...branch('c9', 'Class 9', [
          branch('c9>maths', 'Maths', [
            leaf('wn', 'The World of Numbers', m9('numbers')),
            leaf('ai', 'Exploring Algebraic Identities', m9('algebra')),
            leaf('lp', 'Introduction to Linear Polynomials', m9('linpoly')),
            leaf('ms', 'Measuring Space: Perimeter and Area', m9('measure')),
            leaf('oy', 'Orienting Yourself: The Use of Coordinates', m9('orient')),
            leaf('sg', 'Predicting What Comes Next: Sequences and Progressions', m9('sequences')),
            leaf('sv', 'Math of Space: Surface Area and Volume', m9('surfaces')),
            leaf('pm', 'The Mathematics of Maybe: Introduction to Probability', m9('probability')),
            leaf('ci', 'Circles', m9('circles')),
            leaf('pr', 'Propositions & Converses', m9('propositions')),
            leaf('li', 'Two Variables, One Line', m9('linear')),
            leaf('al', 'The World of Algorithms', m9('algorithms')),
            leaf('qu', 'Quadrilaterals', m9('quadrilaterals')),
            leaf('co', 'How Quantities Combine', m9('combine')),
          ]),
          branch('c9>science', 'Science', [
            branch('c9>science>physics', 'Physics', [
              leaf('mo', 'Motion', p9('motion')),
              leaf('fo', 'Forces', p9('forces')),
              leaf('en', 'Work & Energy', p9('energy')),
              leaf('so', 'Sound', p9('sound')),
            ]),
            branch('c9>science>chemistry', 'Chemistry', [
              leaf('mx', 'Mixtures and their Separation', c9('mixtures')),
              leaf('at', 'Journey Inside the Atom', c9('atom')),
              leaf('bo', 'Atomic Foundations of Matter', c9('bond')),
            ]),
            branch('c9>science>biology', 'Biology', [
              leaf('ce', 'Cell', b9('cell')),
              leaf('ti', 'Tissues', b9('tissues')),
              leaf('di', 'Diversity', b9('diversity')),
              leaf('re', 'Reproduction', b9('reproduction')),
            ]),
            branch('c9>science>general', 'General Science', [
              leaf('fs', 'Foundations of Science', () => { setPreparingFor('9th'); setQbSubject('foundations'); setGenChapter9('foundations'); changeView(dest('foundationsNotes9')); }),
              leaf('es', 'Earth as a System', () => { setPreparingFor('9th'); setQbSubject('foundations'); setGenChapter9('earth'); changeView(dest('foundationsNotes9')); }),
            ]),
          ]),
        ]) },
        { grade: '10th', ...branch('c10', 'Class 10', [
          branch('c10>maths', 'Maths', [
            leaf('rn', 'Real Numbers', () => { setPreparingFor('10th'); setQbSubject('maths'); setMathsChapter10('real'); changeView(dest('mathsNotes10')); }),
            leaf('po', 'Polynomials', () => { setPreparingFor('10th'); setQbSubject('maths'); setMathsChapter10('poly'); changeView(dest('mathsNotes10')); }),
            leaf('tr', 'Triangles', () => { setPreparingFor('10th'); setQbSubject('maths'); setMathsChapter10('tri'); changeView(dest('mathsNotes10')); }),
            leaf('cir', 'Circles', () => { setPreparingFor('10th'); setQbSubject('maths'); setMathsChapter10('circ'); changeView(dest('mathsNotes10')); }),
          ]),
          branch('c10>science', 'Science', [
            branch('c10>science>physics', 'Physics', [
              leaf('li', 'Light', p10('light')),
              leaf('el', 'Electricity', p10('electricity')),
              leaf('ma', 'Magnetic Effects', p10('magnetic')),
            ]),
            branch('c10>science>chemistry', 'Chemistry', [
              leaf('cr', 'Chemical Reactions', c10('reactions')),
              leaf('ab', 'Acids, Bases & Salts', c10('acids')),
              leaf('mn', 'Metals & Non-metals', c10('metals')),
              leaf('ca', 'Carbon & its Compounds', c10('carbon')),
            ]),
            branch('c10>science>biology', 'Biology', [
              leaf('lp', 'Life Processes', b10('life-processes')),
              leaf('cc', 'Control & Coordination', b10('control-coordination')),
              leaf('ro', 'How do Organisms Reproduce?', b10('reproduction')),
              leaf('he', 'Heredity', b10('heredity')),
            ]),
            branch('c10>science>environment', 'Environmental Science', [
              leaf('oe', 'Our Environment', b10('environment')),
            ]),
          ]),
        ]) },
        ...(sainikPart ? [{ grade: 'sainik' as const, ...branch('sk', 'Sainik / RMS', [
          branch('sk>maths', 'Maths', SAINIK_TOPICS.map((t) => leaf(t.key, t.title, () => openSainik(t.key, sainikPart)))),
        ]) }] : []),
        ...(notes ? [{ grade: 'canadian' as const,...branch('cm', 'Canadian Maths', [
          leaf('da', 'Data Analysis: Box Plots, Scatter Plots and Trend Lines', () => changeView('canadianNotes')),
        ]) }] : []),
      ];
      // Competitions: in the notes menu only a student on the competitions track sees it; in the practice menus the teacher does too
      if (studentTrack === '12th' || (!notes && isClassExempt)) classes.push({ grade: '12th', ...leaf('cp', 'Competitions', () => { setPreparingFor('12th'); changeView(notes ? 'competitive' : practiceView); }) });
      const visible = classes.filter(c => (isClassExempt ? (c.grade !== '12th' || !notes) : c.grade === studentTrack));
      const locked = visible.length === 0;
      // a student with a single class goes straight to that class's subjects
      const roots: NNode[] = visible.length === 1 && visible[0].children ? visible[0].children : visible;
      // only a lone entry that is not a folder (Competitions) opens without a menu; a Canadian student still sees the chapter name
      const onlyLeaf = visible.length === 1 && !visible[0].children ? visible[0] : null;
      const open = notesPath;
      const isOpen = (key: string) => open === key || open.startsWith(key + '>');
      const parentOf = (key: string) => key.includes('>') ? key.slice(0, key.lastIndexOf('>')) : '';
      // columns side by side: the first lists the roots, and each open branch opens its children in the next column to the right
      const columns: NNode[][] = [roots];
      for (;;) {
        const openNode = columns[columns.length - 1].find(n => n.children && isOpen(n.key));
        if (!openNode) break;
        columns.push(openNode.children!);
      }
      const item = (n: NNode) => {
        if (!n.children) {
          return (
            <button key={n.key} onClick={() => { n.onClick?.(); setOpenMenu(null); }}
              className={`text-left px-4 py-2 text-xs font-semibold transition-colors ${isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-400 hover:text-white hover:bg-slate-800/80'}`}>
              {n.label}
            </button>
          );
        }
        const expanded = isOpen(n.key);
        return (
          <button key={n.key} onClick={() => setNotesPath(expanded ? parentOf(n.key) : n.key)}
            className={`flex items-center justify-between gap-3 text-left pl-4 pr-3 py-2.5 text-xs font-bold transition-colors ${expanded ? (isLightMode ? 'text-cyan-800 bg-cyan-50' : 'text-[#22d3ee] bg-slate-800/40') : (isLightMode ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-300 hover:text-white hover:bg-slate-800/80')}`}>
            <span>{n.label}</span>
            <ChevronRight className="w-3 h-3 shrink-0" />
          </button>
        );
      };
      return (
        <div className="relative shrink-0">
          <button
            onClick={() => {
              if (locked) { changeView('classUnavailable'); return; }
              if (onlyLeaf) { onlyLeaf.onClick?.(); return; }
              if (openMenu !== menuId) screenW.current = window.innerWidth;
              setOpenMenu(openMenu === menuId ? null : menuId);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeViews.includes(activeView)
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
            }`}
          >
            {icon}
            <span>{title}</span>
            {!onlyLeaf && !locked && (
              <ChevronDown className={`w-3 h-3 transition-transform ${openMenu === menuId ? 'rotate-180' : ''}`} />
            )}
          </button>
          {openMenu === menuId && !onlyLeaf && !locked && (
            <div id={`${menuId}-menu`} ref={menuRef} className={`absolute top-full left-0 mt-1.5 border rounded-xl shadow-2xl z-50 flex w-max overflow-x-auto animate-in fade-in slide-in-from-top-1 duration-150 ${
              isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'
            }`}>
              {columns.map((col, i) => (
                <div key={i} className={`shrink-0 min-w-[190px] max-w-[300px] max-h-[75vh] overflow-y-auto py-1 flex flex-col ${i > 0 ? (isLightMode ? 'border-l border-slate-200' : 'border-l border-slate-800') : ''}`}>
                  {col.map(item)}
                </div>
              ))}
            </div>
          )}
        </div>
      );
}
