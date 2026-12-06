import React, { useState, useMemo, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { mt, powers } from './components/MathText';
import { setDownloadAccess } from './utils/downloadAccess';
import { lazyView } from './lazyView';
import { ProfileLink } from './components/ProfileLink';
import { MockTestSeries } from './components/MockTestSeries';
import { FeedbackPage } from './components/FeedbackBox';
const ProfileCenter = lazyView(() => import('./components/ProfileCenter'));
const StudentProfileCard = lazyView(() => import('./components/StudentProfileCard'));
const AdminSchoolProgress = lazyView(() => import('./components/AdminSchoolProgress'));
const AdminFeedback = lazyView(() => import('./components/AdminFeedback'));
const AdminMockMarks = lazyView(() => import('./components/AdminMockMarks'));
import { peekBank, loadBank } from './data/banks';
import type { Bank } from './data/bankTypes';
import OpticsCanvas, {
  computeImage,
  getImageDescription,
  getPositionNote,
} from './components/OpticsCanvas';
import type { OpticsType } from './components/OpticsCanvas';
const AnalysisDashboard = lazyView(() => import('./components/AnalysisDashboard').then((m) => ({ default: m.AnalysisDashboard })));
const Quiz = lazyView(() => import('./components/Quiz').then((m) => ({ default: m.Quiz })));
const LearnOptics = lazyView(() => import('./components/LearnOptics').then((m) => ({ default: m.LearnOptics })));
const GradePdfNotes = lazyView(() => import('./components/GradePdfNotes'));
const LearnChemistry = lazyView(() => import('./components/LearnChemistry'));
const LearnCarbon10 = lazyView(() => import('./components/LearnCarbon10').then((m) => ({ default: m.LearnCarbon10 })));
const LearnBiology = lazyView(() => import('./components/LearnBiology').then((m) => ({ default: m.LearnBiology })));
const LearnBiology10 = lazyView(() => import('./components/LearnBiology10').then((m) => ({ default: m.LearnBiology10 })));
const LearnControlCoordination10 = lazyView(() => import('./components/LearnControlCoordination10').then((m) => ({ default: m.LearnControlCoordination10 })));
const LearnReproduction10 = lazyView(() => import('./components/LearnReproduction10').then((m) => ({ default: m.LearnReproduction10 })));
const LearnHeredity10 = lazyView(() => import('./components/LearnHeredity10').then((m) => ({ default: m.LearnHeredity10 })));
const LearnPhysics9 = lazyView(() => import('./components/LearnPhysics9').then((m) => ({ default: m.LearnPhysics9 })));
const LearnForces9 = lazyView(() => import('./components/LearnForces9').then((m) => ({ default: m.LearnForces9 })));
const LearnEnergy9 = lazyView(() => import('./components/LearnEnergy9').then((m) => ({ default: m.LearnEnergy9 })));
const LearnSound9 = lazyView(() => import('./components/LearnSound9').then((m) => ({ default: m.LearnSound9 })));
const LearnFoundations9 = lazyView(() => import('./components/LearnFoundations9').then((m) => ({ default: m.LearnFoundations9 })));
const LearnTissues9 = lazyView(() => import('./components/LearnTissues9').then((m) => ({ default: m.LearnTissues9 })));
const LearnDiversity9 = lazyView(() => import('./components/LearnDiversity9').then((m) => ({ default: m.LearnDiversity9 })));
const LearnCircles9 = lazyView(() => import('./components/LearnCircles9').then((m) => ({ default: m.LearnCircles9 })));
const QuestionFigure = lazyView(() => import('./components/QuestionFigure'));
import { AllSheetsLibrary } from './components/AllSheetsLibrary';
import { HomeHero } from './components/HomeHero';
import { DiwaliStrip } from './components/DiwaliTheme';
const LearnCanadianMaths = lazyView(() => import('./components/LearnCanadianMaths').then((m) => ({ default: m.LearnCanadianMaths })));
import { AuthSidePanel, AuthMobileInfo } from './components/AuthSidePanel';
const LearnMaths8 = lazyView(() => import('./components/LearnMaths8').then((m) => ({ default: m.LearnMaths8 })));
const LearnMaths8SquareCube = lazyView(() => import('./components/LearnMaths8SquareCube').then((m) => ({ default: m.LearnMaths8SquareCube })));
const LearnScience8 = lazyView(() => import('./components/LearnScience8').then((m) => ({ default: m.LearnScience8 })));
const LearnScience8InvisibleWorld = lazyView(() => import('./components/LearnScience8InvisibleWorld').then((m) => ({ default: m.LearnScience8InvisibleWorld })));
const LearnScience8Health = lazyView(() => import('./components/LearnScience8Health').then((m) => ({ default: m.LearnScience8Health })));
const LearnScience8Matter = lazyView(() => import('./components/LearnScience8Matter').then((m) => ({ default: m.LearnScience8Matter })));
const LearnScience8ElementsCompounds = lazyView(() => import('./components/LearnScience8ElementsCompounds').then((m) => ({ default: m.LearnScience8ElementsCompounds })));
const Maths8SolvedDiagram = lazyView(() => import('./components/Maths8SolvedDiagrams').then((m) => ({ default: m.Maths8SolvedDiagram })));
import { PhotoUploader } from './components/PhotoUploader';
import { LandingPage } from './components/LandingPage';
import { shrinkPdf, PDF_SHRINK_THRESHOLD_BYTES, PDF_MAX_UPLOAD_BYTES } from './utils/shrinkPdf';
const Revision = lazyView(() => import('./components/Revision').then((m) => ({ default: m.Revision })));
const RevisionLeaderboard = lazyView(() => import('./components/RevisionLeaderboard').then((m) => ({ default: m.RevisionLeaderboard })));
const RevisionCategoryCard = lazyView(() => import('./components/RevisionLeaderboard').then((m) => ({ default: m.CategoryCard })));
const HomeworkLeaderboard = lazyView(() => import('./components/HomeworkLeaderboard').then((m) => ({ default: m.HomeworkLeaderboard })));
const HomeworkLeaderboardTable = lazyView(() => import('./components/HomeworkLeaderboard').then((m) => ({ default: m.LeaderboardTable })));
const NcertDownloads = lazyView(() => import('./components/NcertDownloads').then((m) => ({ default: m.NcertDownloads })));
const ChapterNotesViewer = lazyView(() => import('./components/ChapterNotesViewer'));
import { uploadWithRetry, fetchJsonWithRetry } from './utils/uploadWithRetry';
const CompetitiveOptics = lazyView(() => import('./components/CompetitiveOptics').then((m) => ({ default: m.CompetitiveOptics })));
import { AboutUs } from './components/AboutUs';
const ReactionSimulator = lazyView(() => import('./components/ReactionSimulator'));
const KnowYourChemicals = lazyView(() => import('./components/KnowYourChemicals'));
import {
  Home,
  BookOpen,
  HelpCircle,
  ChevronRight,
  Compass,
  Zap,
  FileText,
  Layers,
  Sliders,
  List,
  ArrowLeft,
  Lock,
  User,
  UserCheck,
  RefreshCw,
  Pencil,
  Copy,
  Plus,
  LogOut,
  Key,
  Share2,
  Check,
  CheckCircle2,
  Shield,
  Smartphone,
  Trash2,
  AlertTriangle,
  Eye,
  EyeOff,
  ChevronDown,
  GraduationCap,
  Award,
  Info,
  Beaker,
  Sparkles,
  Sun,
  Moon,
  Upload,
  Download,
  Calculator,
  Dna,
  FlaskConical,
  Megaphone,
  Construction,
  MessageSquare,
  Image as ImageIcon,
  UserX,
  X,
  Trophy,
  BookOpenCheck,
  Microscope,
  MessageSquareHeart
} from 'lucide-react';

// Mirrors Revision.tsx's own section constants -- used only for the admin's Question Paper /
// Answer Key PDF exports, which group by section the same way a student's own paper does.
const REVISION_SECTION_LABELS: Record<string, string> = { A: 'Section A -- Objective', B: 'Section B -- Short Answer', C: 'Section C -- Short Answer', D: 'Section D -- Competency Based', E: 'Section E -- Long Answer' };
const REVISION_SECTION_ORDER: ('A' | 'B' | 'C' | 'D' | 'E')[] = ['A', 'B', 'C', 'D', 'E'];

const TYPES: { id: OpticsType; label: string; group: 'mirror' | 'lens' }[] = [
  { id: 'plane-mirror',   label: 'Plane Mirror',   group: 'mirror' },
  { id: 'concave-mirror', label: 'Concave Mirror', group: 'mirror' },
  { id: 'convex-mirror',  label: 'Convex Mirror',  group: 'mirror' },
  { id: 'convex-lens',   label: 'Convex Lens',    group: 'lens' },
  { id: 'concave-lens',  label: 'Concave Lens',   group: 'lens' },
];

const Fraction: React.FC<{ num: React.ReactNode; den: React.ReactNode }> = ({ num, den }) => (
  <span className="inline-flex flex-col items-center align-middle mx-1 text-xs font-mono font-bold text-teal-300">
    <span className="border-b border-teal-500/60 pb-0.5 text-center leading-none px-1" style={{ minWidth: '0.85rem' }}>{num}</span>
    <span className="text-center pt-0.5 leading-none px-1">{den}</span>
  </span>
);

const renderSlashFractions = (text: string): React.ReactNode => {
  const regex = /([a-zA-Z0-9_()+\-\.]+)\s*\/\s*([a-zA-Z0-9_()+\-\.]+)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    const matchIndex = match.index;
    if (matchIndex > lastIndex) {
      parts.push(powers(text.substring(lastIndex, matchIndex), "a" + matchIndex));
    }
    const numerator = match[1];
    const denominator = match[2];
    parts.push(
      <Fraction key={matchIndex} num={numerator} den={denominator} />
    );
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push(powers(text.substring(lastIndex), "z"));
  }
  return parts.length > 0 ? <>{parts}</> : powers(text, "w");
};

// divide signs first (stacked fractions), then a written a/b in what is left
const renderTextWithFractions = (text: string): React.ReactNode => mt(text, renderSlashFractions);

type QuickCase = { label: string; u: number; f: number; hideObject?: boolean };

const CASES: Record<string, QuickCase[]> = {
  'plane-mirror': [
    { label: 'In Front',       u: 200,  f: 100 },
  ],
  'concave-mirror': [
    { label: 'At Infinity',    u: 9999, f: 100, hideObject: true },
    { label: 'Beyond C',       u: 280,  f: 100 },
    { label: 'At C',           u: 200,  f: 100 },
    { label: 'Bet. C & F',     u: 140,  f: 100 },
    { label: 'At F',           u: 100,  f: 100 },
    { label: 'Bet. F & P',     u: 60,   f: 100 },
  ],
  'convex-mirror': [
    { label: 'At Infinity',    u: 9999, f: 100, hideObject: true },
    { label: 'In Front',       u: 200,  f: 100 },
  ],
  'convex-lens': [
    { label: 'At Infinity',        u: 9999, f: 100, hideObject: true },
    { label: 'Beyond 2F₁',        u: 280,  f: 100 },
    { label: 'At 2F₁',            u: 200,  f: 100 },
    { label: 'Bet. F₁ & 2F₁',     u: 140,  f: 100 },
    { label: 'At F₁',             u: 100,  f: 100 },
    { label: 'Bet. O & F₁',       u: 60,   f: 100 },
  ],
  'concave-lens': [
    { label: 'At Infinity',    u: 9999, f: 100, hideObject: true },
    { label: 'In Front',       u: 200,  f: 100 },
  ],
};

const RAY_LABELS: Record<'mirror' | 'lens', Record<number, { short: string; desc: string; color: string }>> = {
  mirror: {
    1: { short: 'Parallel Ray', desc: 'Parallel to axis → reflects through F', color: '#f87171' },
    2: { short: 'C-Ray (Through C)', desc: 'Through C → reflects back through C',   color: '#4ade80' },
    3: { short: 'F-Ray (Through F)', desc: 'Through F → reflects parallel to axis',  color: '#facc15' },
    4: { short: 'P-Ray (At Pole P)', desc: 'Incident obliquely at Pole P → reflects symmetrically', color: '#c084fc' },
  },
  lens: {
    1: { short: 'Parallel Ray', desc: 'Parallel to axis → refracts through F₂', color: '#f87171' },
    2: { short: 'O-Ray (Through O)', desc: 'Through optical centre O → undeviated',   color: '#4ade80' },
    3: { short: 'F₁-Ray (Through F₁)', desc: 'Through F₁ → emerges parallel to axis',   color: '#facc15' },
    4: { short: 'Oblique Ray', desc: 'Oblique ray → refracts to pass through image tip', color: '#c084fc' },
  },
};

const getQuestionGrade = (question: string): '8th' | '10th' | 'competitive' => {
  const text = question.toLowerCase();
  
  // Rule 1: High level formulas or wave behaviors -> Competitions / JEE
  if (
    text.includes("lens maker") ||
    text.includes("lensmaker") ||
    text.includes("prism") ||
    text.includes("critical angle") ||
    text.includes("total internal reflection") ||
    text.includes("tir ") ||
    text.includes("dispersion") ||
    text.includes("interference") ||
    text.includes("diffraction") ||
    text.includes("polarization") ||
    text.includes("wave optics") ||
    text.includes("deviation") ||
    text.includes("brewster") ||
    text.includes("numerical aperture") ||
    text.includes("optical fiber")
  ) {
    return 'competitive';
  }
  
  // Rule 2: Plane mirrors, simple eye care, basic reflection structure -> Class VIII
  if (
    text.includes("plane mirror") ||
    text.includes("kaleidoscope") ||
    text.includes("eye") ||
    text.includes("retina") ||
    text.includes("pupil") ||
    text.includes("iris") ||
    text.includes("rod") ||
    text.includes("cone") ||
    text.includes("blind spot") ||
    (text.includes("reflection") && !text.includes("spherical") && !text.includes("lens") && !text.includes("concave") && !text.includes("convex"))
  ) {
    return '8th';
  }
  
  // Rule 3: Spherical mirrors, lenses, magnification, refraction, power of lens -> Class X CBSE
  return '10th';
};

interface PrintViewProps {
  grade: string;
}

function PrintView({ grade }: PrintViewProps) {
  const [mirrorCase, setMirrorCase] = useState(0);
  const [lensCase, setLensCase] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      window.print();
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  let displayGrade = '10th';
  let title = 'Class X Science - Light Handbook';
  if (grade === '8th' || grade === '9th' || grade === '8') {
    displayGrade = '8th';
    title = 'CBSE Class 8 Science - Light Notebook';
  } else if (grade === '12th' || grade === 'competitive' || grade === '12' || grade === 'comp') {
    displayGrade = '12th';
    title = 'CBSE Class 12 Physics - Advanced Optics Handbook';
  }

  return (
    <div className="bg-white min-h-screen text-slate-900 p-8 sm:p-12 font-sans select-text study-notes-container leading-relaxed">
      <title>{title}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;700&display=swap');
        
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        body {
          background-color: #ffffff !important;
          color: #0d172a !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          font-family: Calibri, Carlito, "Segoe UI", sans-serif !important;
          font-size: 17.5px !important;
          font-weight: 700 !important;
        }
        @media print {
          html, body {
            background-color: #ffffff !important;
            color: #000000 !important;
            margin: 0 !important;
            padding: 0 !important;
            font-family: Calibri, Carlito, "Segoe UI", sans-serif !important;
            font-weight: 700 !important;
          }
          @page {
            size: A4 portrait;
            margin: 0.6cm !important;
          }
          .no-print {
            display: none !important;
          }
        }
        p, li {
          font-family: Calibri, Carlito, "Segoe UI", sans-serif !important;
          font-weight: 700 !important;
          font-size: 17.5px !important;
        }
        h1 {
          font-size: 34px !important;
          font-weight: 950 !important;
          margin-top: 4px !important;
          margin-bottom: 3px !important;
        }
        h2 {
          font-size: 24px !important;
          font-weight: 900 !important;
          border-bottom: 2.5px solid #e2e8f0 !important;
          padding-bottom: 2px !important;
          margin-top: 8px !important;
          margin-bottom: 3px !important;
        }
        h3 {
          font-size: 20px !important;
          font-weight: 850 !important;
          margin-top: 6px !important;
          margin-bottom: 2px !important;
        }
        ul {
          list-style-type: disc !important;
          padding-left: 20px !important;
          margin-top: 2px !important;
          margin-bottom: 2px !important;
          font-size: 17.5px !important;
        }
        ol {
          list-style-type: decimal !important;
          padding-left: 20px !important;
          margin-top: 2px !important;
          margin-bottom: 2px !important;
          font-size: 17.5px !important;
        }
        li {
          margin-bottom: 2px !important;
          font-size: 17.5px !important;
        }
        .study-notes-container [class*="space-y-"] > :not([hidden]) ~ :not([hidden]) {
          margin-top: 4px !important;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 12px 0;
          font-family: Calibri, Carlito, "Segoe UI", sans-serif !important;
        }
        th, td {
          border: 1px solid #cbd5e1 !important;
          padding: 8px 12px !important;
          text-align: left;
          font-size: 15px !important;
          line-height: 1.4;
          font-weight: 700 !important;
        }
        th {
          background-color: #f1f5f9 !important;
          color: #0d172a !important;
          font-weight: 850 !important;
          font-size: 15.5px !important;
        }
        tr:nth-child(even) {
          background-color: #f8fafc;
        }
        .bg-slate-50, .bg-slate-100, .bg-cyan-50, .bg-emerald-50, .bg-indigo-50, .bg-yellow-50 {
          background-color: #f8fafc !important;
          border: 1px solid #cbd5e1 !important;
          border-radius: 12px;
          padding: 12px !important;
          font-family: Calibri, Carlito, "Segoe UI", sans-serif !important;
          margin: 10px 0;
        }
        .bg-amber-50 {
          background-color: #fffbeb !important;
          border: 1px solid #fde68a !important;
          border-radius: 12px;
          padding: 12px !important;
          color: #78350f !important;
          font-family: Calibri, Carlito, "Segoe UI", sans-serif !important;
          margin: 10px 0;
        }
        .bg-amber-50 * {
          color: #78350f !important;
        }
        code {
          font-family: 'JetBrains Mono', monospace !important;
          font-size: 85% !important;
          background-color: #f1f5f9 !important;
          color: #0f172a !important;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 700 !important;
        }
      `}} />
      
      {/* Floating control bar for quick screen printing/closing */}
      <div className="fixed bottom-6 right-6 flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-full shadow-2xl border border-slate-700 no-print z-50 font-sans">
        <span className="text-xs font-mono text-slate-300 font-bold">{title}</span>
        <div className="w-[1px] h-4 bg-slate-700 mx-1"></div>
        <button
          onClick={() => window.print()}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs px-3.5 py-1.5 rounded-full transition cursor-pointer"
        >
          Print / Save PDF
        </button>
        <button
          onClick={() => window.close()}
          className="bg-slate-800 hover:bg-slate-755 text-slate-200 hover:text-white font-bold text-xs px-3.5 py-1.5 rounded-full transition cursor-pointer"
        >
          Close Tab
        </button>
      </div>

      <div className="max-w-4xl mx-auto">
        <GradePdfNotes args={[displayGrade, mirrorCase, setMirrorCase, lensCase, setLensCase, () => {}]} />
      </div>
    </div>
  );
}

const ADMIN_EMAILS = ['rohit13513@gmail.com', 'conceptuallearningonline@gmail.com'];

// Public identifier for "Sign in with Google" -- safe to ship in frontend code (unlike a client
// secret, a Client ID is meant to be visible; it only tells Google which app is asking, the actual
// proof of identity is the signed token Google itself hands back after the student authenticates).
const GOOGLE_CLIENT_ID = '334975414855-jafdetqco1le8rgmklt727vnshibchfv.apps.googleusercontent.com';

const EMPTY_LIST: any[] = [];
const EMPTY_BANK: Bank = { ncert: EMPTY_LIST, mcqs: EMPTY_LIST, veryshort: EMPTY_LIST, short: EMPTY_LIST, long: EMPTY_LIST, assertion: EMPTY_LIST, competency: EMPTY_LIST };

export default function App({ initialAuthTab }: { initialAuthTab?: 'login' | 'register' } = {}) {
  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "light";
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (isLightMode) {
        document.documentElement.classList.add("light");
        document.body.classList.add("light");
        localStorage.setItem("theme", "light");
      } else {
        document.documentElement.classList.remove("light");
        document.body.classList.remove("light");
        localStorage.setItem("theme", "dark");
      }
    }
  }, [isLightMode]);

  const [activeView, setActiveView] = useState<'hub' | 'simulator' | 'chemSim' | 'kyc' | 'learn' | 'chemNotes' | 'chemNotes9' | 'bioNotes' | 'bioNotes10' | 'physicsNotes9' | 'foundationsNotes9' | 'mathsNotes9' | 'mathsNotes8' | 'mathsNotes10' | 'scienceNotes8' | 'canadianNotes' | 'ncert' | 'qbank' | 'competitive' | 'admin' | 'assessment' | 'portal' | 'about' | 'classUnavailable' | 'homework' | 'homeworkGuidelines' | 'revision' | 'ncertDownloads' | 'startStudying' | 'latestNews' | 'profile' | 'forum' | 'feedback'>('hub');
  const [viewHistory, setViewHistory] = useState<('hub' | 'simulator' | 'chemSim' | 'kyc' | 'learn' | 'chemNotes' | 'chemNotes9' | 'bioNotes' | 'physicsNotes9' | 'foundationsNotes9' | 'mathsNotes9' | 'mathsNotes8' | 'mathsNotes10' | 'scienceNotes8' | 'canadianNotes' | 'ncert' | 'qbank' | 'competitive' | 'admin' | 'assessment' | 'portal' | 'about' | 'classUnavailable' | 'homework' | 'homeworkGuidelines' | 'revision' | 'ncertDownloads' | 'startStudying' | 'latestNews' | 'profile' | 'forum' | 'feedback')[]>(['hub']);

  const changeView = (newView: 'hub' | 'simulator' | 'chemSim' | 'kyc' | 'learn' | 'chemNotes' | 'chemNotes9' | 'bioNotes' | 'bioNotes10' | 'physicsNotes9' | 'foundationsNotes9' | 'mathsNotes9' | 'mathsNotes8' | 'mathsNotes10' | 'scienceNotes8' | 'canadianNotes' | 'ncert' | 'qbank' | 'competitive' | 'admin' | 'assessment' | 'portal' | 'about' | 'classUnavailable' | 'homework' | 'homeworkGuidelines' | 'revision' | 'ncertDownloads' | 'startStudying' | 'latestNews' | 'profile' | 'forum' | 'feedback') => {
    setViewHistory(prev => {
      if (prev[prev.length - 1] === newView) return prev;
      return [...prev, newView];
    });
    setActiveView(newView);
  };

  const goBack = () => {
    if (viewHistory.length > 1) {
      const newHistory = [...viewHistory];
      newHistory.pop(); // remove current view
      const prevView = newHistory[newHistory.length - 1];
      setViewHistory(newHistory);
      setActiveView(prevView);
    }
  };

  // ── AUTHENTICATION & DEVICE REGISTRATION STATES ──
  interface DeviceSession {
    deviceId: string;
    deviceName: string;
    lastUsed: string;
  }
  interface ActiveUser {
    name: string;
    email: string;
    role: 'admin' | 'student';
    status: 'pending' | 'approved' | 'rejected';
    devices: DeviceSession[];
    studentClass?: string;
    studentType?: 'offline' | 'online';
    token: string;
  }

  const [user, setUser] = useState<ActiveUser | null>(null);

  // ── CLASS-SPECIFIC CONTENT ACCESS ──
  // Registered students are hard-locked to their own registered class's content across Notes,
  // Solve NCERT, Question Bank, and Self Assessment -- no switcher to other classes is shown.
  // Simulators remain open to every logged-in user regardless of class. The admin and shared
  // test accounts are exempt so they can freely QA any class's material.
  const CLASS_EXEMPT_EMAILS = [...ADMIN_EMAILS, 'test@rayoptica.com'];
  const isClassExempt = !user || CLASS_EXEMPT_EMAILS.includes(user.email);
  const CLASS_TRACK_MAP: Record<string, '8th' | '9th' | '10th' | '12th' | 'canadian' | 'unavailable'> = {
    // Canadian-board students are stored with student_class "Canadian". Their track is deliberately
    // separate from 8th/9th/10th so they never see another class's notes/homework, and so "All
    // Classes" homework (which is for the Indian-board classes) does not reach them.
    'Canadian': 'canadian',
    'VIII': '8th',
    'IX': '9th',
    'X': '10th',
    'XI': 'unavailable',
    'XII': '12th',
  };
  // Must mirror DEADLINE_TIME_BY_CLASS in server.ts exactly -- this is display-only text shown
  // while posting an assignment, and a stale mismatch here is what caused the admin panel to show
  // a flat "8:00 PM" for every class regardless of the actual class-specific deadline being saved.
  const DEADLINE_TIME_LABEL: Record<string, string> = {
    '8th': '6:45 PM',
    '9th': '5:45 PM',
    '10th': '4:45 PM',
    '12th': '6:45 PM',
    'canadian': '7:30 PM (Windsor time)',
  };
  const studentTrack: '8th' | '9th' | '10th' | '12th' | 'canadian' | 'unavailable' | null = isClassExempt
    ? null
    : (CLASS_TRACK_MAP[user?.studentClass || ''] || 'unavailable');
  const isCanadianStudent = studentTrack === 'canadian';
  // Only offline (classroom) students and the teacher may see Download PDF options; online students may not.
  const canDownloadPdf = !!user && user.studentType !== 'online';
  useLayoutEffect(() => { setDownloadAccess(canDownloadPdf); }, [canDownloadPdf]);

  // Shared filter used by every class-scoped nav dropdown (Notes/Solve NCERT/Question Bank/Self
  // Assessment): exempt accounts see every item unchanged; locked students only ever see the
  // item(s) tagged with their own track, so there is never a switcher to another class's content.
  type ClassNavItem = { label: string; grade: '8th' | '9th' | '10th' | '12th' | 'canadian'; onClick: () => void };
  const filterNavItemsByClass = (items: ClassNavItem[]): ClassNavItem[] => {
    if (isClassExempt) return items;
    if (!studentTrack || studentTrack === 'unavailable') return [];
    return items.filter(i => i.grade === studentTrack);
  };
  const [deviceId, setDeviceId] = useState<string>('');
  const [deviceName, setDeviceName] = useState<string>('');
  
  // Custom device detector restricting dynamically to Laptop, Mobile Phone, or Tablet
  const defaultDevice = () => {
    const ua = navigator.userAgent;
    if (/android|iphone|ipod/i.test(ua)) return "Mobile Phone";
    if (/ipad/i.test(ua) || (navigator.maxTouchPoints && navigator.maxTouchPoints > 2)) return "Tablet";
    return "Laptop";
  };
  const [deviceType, setDeviceType] = useState<'Laptop' | 'Mobile Phone' | 'Tablet'>(defaultDevice());

  // Login & Register Form Inputs
  const [authTab, setAuthTab] = useState<'login' | 'register'>(initialAuthTab || 'login');
  // Anyone not logged in lands on the public home page first; Log In / Register open the form.
  const [showAuthForm, setShowAuthForm] = useState(!!initialAuthTab);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regWhatsapp, setRegWhatsapp] = useState('');
  const [regWhatsappSameAsPhone, setRegWhatsappSameAsPhone] = useState(true);
  const [regPassword, setRegPassword] = useState('');
  const [regPhoneOtp, setRegPhoneOtp] = useState('');
  const [regStudentClass, setRegStudentClass] = useState<'VIII' | 'IX' | 'X' | 'XI' | 'XII'>('X');
  const [regStudentType, setRegStudentType] = useState<'offline' | 'online'>('offline');
  const [regBoard, setRegBoard] = useState<'CBSE' | 'ICSE' | 'Canadian'>('CBSE');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [copiedCodeCode, setCopiedCodeCode] = useState<string | null>(null);
  
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);

  // Change Password States
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [changePasswordError, setChangePasswordError] = useState<string | null>(null);
  const [changePasswordSuccess, setChangePasswordSuccess] = useState<string | null>(null);
  const [changePasswordLoading, setChangePasswordLoading] = useState(false);

  // Forgot Password States
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordStep, setForgotPasswordStep] = useState<'request' | 'reset'>('request');
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [forgotPasswordOtp, setForgotPasswordOtp] = useState('');
  const [forgotPasswordNewPassword, setForgotPasswordNewPassword] = useState('');
  const [forgotPasswordConfirmPassword, setForgotPasswordConfirmPassword] = useState('');
  const [forgotPasswordError, setForgotPasswordError] = useState<string | null>(null);
  const [forgotPasswordSuccess, setForgotPasswordSuccess] = useState<string | null>(null);
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);

  // Profile States
  const [profileName, setProfileName] = useState('');
  const [profileDob, setProfileDob] = useState('');
  const [profileBio, setProfileBio] = useState('');
  const [profileFavSubject, setProfileFavSubject] = useState('');
  const [profileHobbies, setProfileHobbies] = useState('');
  const [profilePhotoFile, setProfilePhotoFile] = useState<File | null>(null);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  // Forum States
  const [forumThreads, setForumThreads] = useState<any[]>([]);
  const [forumThreadsLoading, setForumThreadsLoading] = useState(false);
  const [forumNextOffset, setForumNextOffset] = useState<number | null>(null); // older questions still to be shown
  const [forumOlderLoading, setForumOlderLoading] = useState(false);
  const [forumActiveThreadId, setForumActiveThreadId] = useState<string | null>(null);
  const [forumThreadDetail, setForumThreadDetail] = useState<any | null>(null);
  const [forumReplies, setForumReplies] = useState<any[]>([]);
  const [forumThreadLoading, setForumThreadLoading] = useState(false);
  const [showNewThreadForm, setShowNewThreadForm] = useState(false);
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadBody, setNewThreadBody] = useState('');
  const [newThreadImage, setNewThreadImage] = useState<File | null>(null);
  const [newThreadPosting, setNewThreadPosting] = useState(false);
  const [newThreadError, setNewThreadError] = useState<string | null>(null);
  const [replyBody, setReplyBody] = useState('');
  const [replyImage, setReplyImage] = useState<File | null>(null);
  const [replyPosting, setReplyPosting] = useState(false);
  const [replyError, setReplyError] = useState<string | null>(null);
  const [forumPendingThreads, setForumPendingThreads] = useState<any[]>([]);
  const [forumPendingReplies, setForumPendingReplies] = useState<any[]>([]);
  const [forumPendingLoading, setForumPendingLoading] = useState(false);

  // Admin Dashboard States
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [adminInvites, setAdminInvites] = useState<any[]>([]);
  const [adminEmails, setAdminEmails] = useState<any[]>([]);
  const [adminHomework, setAdminHomework] = useState<any[]>([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState<string | null>(null);
  const [newStudentName, setNewStudentName] = useState('');
  const [checkNowLoading, setCheckNowLoading] = useState(false);
  const [checkNowResult, setCheckNowResult] = useState<string | null>(null);
  // Which admin homework rows currently have a manual reevaluation in flight, keyed by submission id.
  const [reevaluatingIds, setReevaluatingIds] = useState<Set<string>>(new Set());
  // Manual grading -- lets the admin set a submission's score/feedback directly instead of
  // relying on the AI check at all, for whenever the automated grading (or a lack of it) got it
  // wrong and the teacher wants full control.
  const [manualGradeSub, setManualGradeSub] = useState<any | null>(null);
  const [manualGradeScore, setManualGradeScore] = useState('');
  const [manualGradeFeedback, setManualGradeFeedback] = useState('');
  const [manualGradeSaving, setManualGradeSaving] = useState(false);
  const [manualGradeError, setManualGradeError] = useState<string | null>(null);
  // Same manual-grading escape hatch as homework's above, for Revision submissions -- e.g. when a
  // grading mistake (a valid alternate method, a decimal/fraction mismatch, etc.) needs a direct
  // score correction rather than asking the student to spend an "Improve Score" resubmission to
  // fix an error that wasn't theirs.
  const [revisionManualGradeSub, setRevisionManualGradeSub] = useState<any | null>(null);
  const [revisionManualGradeScore, setRevisionManualGradeScore] = useState('');
  const [revisionManualGradeFeedback, setRevisionManualGradeFeedback] = useState('');
  const [revisionManualGradeSaving, setRevisionManualGradeSaving] = useState(false);
  const [revisionManualGradeError, setRevisionManualGradeError] = useState<string | null>(null);
  // Class performance / ranking report -- date range + class picked by the admin, showing every
  // student's day-by-day score (with late flags) and total across the range, highest first.
  // Assess Revision -- the admin engagement/performance report for the self-serve Revision feature.
  const [revisionReportFromDate, setRevisionReportFromDate] = useState('');
  const [revisionReportToDate, setRevisionReportToDate] = useState('');
  const [revisionReportLoading, setRevisionReportLoading] = useState(false);
  const [revisionReportError, setRevisionReportError] = useState<string | null>(null);
  const [revisionReportData, setRevisionReportData] = useState<{ report: any[]; fromDate: string; toDate: string; checkDateIST: string } | null>(null);

  const handleGenerateRevisionReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setRevisionReportLoading(true);
    setRevisionReportError(null);
    try {
      const params = new URLSearchParams({ fromDate: revisionReportFromDate, toDate: revisionReportToDate });
      const resp = await fetch(`/api/admin/revision/report?${params.toString()}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to generate the revision report.');
      setRevisionReportData(data);
    } catch (err: any) {
      setRevisionReportError(err.message);
    } finally {
      setRevisionReportLoading(false);
    }
  };

  // Sortable Assess Revision columns -- defaults to the same "students who missed today first"
  // ordering the table always used, but any column header can now take over.
  const [revisionReportSort, setRevisionReportSort] = useState<{ key: string; dir: 'asc' | 'desc' }>({ key: 'missedToday', dir: 'desc' });
  const handleRevisionReportSort = (key: string) => {
    setRevisionReportSort((prev) => (prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'desc' }));
  };
  // Filters -- class, a single named student, and attempt status -- so a specific student (or
  // "who hasn't touched Revision at all") can be picked out of the full roster directly, the same
  // way the Homework Class Performance Report already lets the admin narrow down.
  const [revisionReportClassFilter, setRevisionReportClassFilter] = useState<'' | 'VIII' | 'IX' | 'X'>('');
  const [revisionReportStudentFilter, setRevisionReportStudentFilter] = useState('');
  const [revisionReportStatusFilter, setRevisionReportStatusFilter] = useState<'' | 'attempted' | 'never' | 'missedToday'>('');
  const filteredSortedRevisionReport = useMemo(() => {
    const rows = revisionReportData?.report || [];
    const { key, dir } = revisionReportSort;
    const mul = dir === 'asc' ? 1 : -1;
    const val = (r: any): any => {
      switch (key) {
        case 'name': return r.name || '';
        case 'studentClass': return r.studentClass || '';
        case 'papersAttempted': return r.papersAttempted;
        case 'papersGraded': return r.papersGraded;
        case 'avgScore': return r.avgScore ?? -1;
        case 'lateCount': return r.lateCount;
        case 'lastAttempt': return r.lastAttempt ? new Date(r.lastAttempt).getTime() : -1;
        case 'missedToday': return r.missedLastCompletedDay ? 1 : 0;
        default: return '';
      }
    };
    return rows
      .filter((r: any) => !revisionReportClassFilter || r.studentClass === revisionReportClassFilter)
      .filter((r: any) => !revisionReportStudentFilter || r.email === revisionReportStudentFilter)
      .filter((r: any) => {
        if (revisionReportStatusFilter === 'attempted') return r.papersAttempted > 0;
        if (revisionReportStatusFilter === 'never') return r.papersAttempted === 0;
        if (revisionReportStatusFilter === 'missedToday') return r.missedLastCompletedDay;
        return true;
      })
      .slice()
      .sort((a: any, b: any) => {
        const av = val(a), bv = val(b);
        if (av < bv) return -1 * mul;
        if (av > bv) return 1 * mul;
        return 0;
      });
  }, [revisionReportData, revisionReportSort, revisionReportClassFilter, revisionReportStudentFilter, revisionReportStatusFilter]);

  // Per-student drill-down: which chapters they've attempted, each paper's own questions/answer
  // key, and their actual uploaded answer sheet -- opened by clicking a row in the report.
  const [revisionStudentDetail, setRevisionStudentDetail] = useState<{ email: string; name: string } | null>(null);
  const [revisionStudentPapers, setRevisionStudentPapers] = useState<any[] | null>(null);
  const [revisionStudentPapersLoading, setRevisionStudentPapersLoading] = useState(false);
  const [revisionStudentPapersError, setRevisionStudentPapersError] = useState<string | null>(null);
  const [revisionPaperDetail, setRevisionPaperDetail] = useState<any | null>(null);
  const [revisionPaperDetailLoading, setRevisionPaperDetailLoading] = useState(false);
  const [revisionAnswerSheetDownloading, setRevisionAnswerSheetDownloading] = useState<string | null>(null);
  const [revisionPaperPdfDownloading, setRevisionPaperPdfDownloading] = useState<'questions' | 'answers' | null>(null);
  // Separate print nodes for the two PDFs -- the questions one matches the exact "normal form" a
  // student's own download uses (same heading, same layout, no answers), so what the admin can
  // preview here is genuinely the same file a student would get, not an admin-only variant.
  const revisionQuestionsPrintRef = useRef<HTMLDivElement>(null);
  const revisionAnswersPrintRef = useRef<HTMLDivElement>(null);
  const [revisionExpandedRemarks, setRevisionExpandedRemarks] = useState<Set<string>>(new Set());

  const openRevisionStudentDetail = async (email: string, name: string) => {
    if (!user) return;
    setRevisionStudentDetail({ email, name });
    setRevisionStudentPapers(null);
    setRevisionStudentPapersError(null);
    setRevisionStudentPapersLoading(true);
    try {
      const resp = await fetch(`/api/admin/revision/student/${encodeURIComponent(email)}/papers`, { headers: { Authorization: `Bearer ${user.token}` } });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to load this student\'s papers.');
      setRevisionStudentPapers(data.papers || []);
    } catch (err: any) {
      setRevisionStudentPapersError(err.message);
    } finally {
      setRevisionStudentPapersLoading(false);
    }
  };

  const openRevisionPaperDetail = async (paperId: string) => {
    if (!user) return;
    setRevisionPaperDetail(null);
    setRevisionPaperDetailLoading(true);
    try {
      const resp = await fetch(`/api/admin/revision/paper/${paperId}`, { headers: { Authorization: `Bearer ${user.token}` } });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to load this paper.');
      setRevisionPaperDetail(data.paper);
    } catch (err: any) {
      setRevisionPaperDetail({ error: err.message });
    } finally {
      setRevisionPaperDetailLoading(false);
    }
  };

  const handleDownloadRevisionPdf = async (kind: 'questions' | 'answers') => {
    if (revisionPaperPdfDownloading || !revisionPaperDetail || revisionPaperDetail.error) return;
    const element = (kind === 'questions' ? revisionQuestionsPrintRef : revisionAnswersPrintRef).current;
    if (!element) return;
    setRevisionPaperPdfDownloading(kind);
    const cycleSuffix = revisionPaperDetail.cycleNumber > 1 ? `_Level${revisionPaperDetail.cycleNumber}` : '';
    const filename = `${revisionPaperDetail.subject}_${String(revisionPaperDetail.chapterName).replace(/\s+/g, '_')}${cycleSuffix}_${kind === 'questions' ? 'Question_Paper' : 'Answer_Key'}.pdf`;
    const opt = {
      margin: [14, 14, 14, 14],
      filename,
      image: { type: 'jpeg', quality: 0.95 },
      html2canvas: { scale: 2.0, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['css', 'legacy'] },
    };
    const html2pdfModule: any = await import('html2pdf.js');
    const html2pdfFunc = typeof html2pdfModule === 'function' ? html2pdfModule : html2pdfModule.default || (window as any).html2pdf;
    if (!html2pdfFunc) { setRevisionPaperPdfDownloading(null); return; }
    html2pdfFunc().set(opt).from(element).save()
      .then(() => setRevisionPaperPdfDownloading(null))
      .catch(() => setRevisionPaperPdfDownloading(null));
  };

  const handleDownloadAnswerSheet = async (submissionId: string, studentName: string) => {
    if (!user) return;
    setRevisionAnswerSheetDownloading(submissionId);
    try {
      const resp = await fetch(`/api/admin/revision/submission/${submissionId}/download`, { headers: { Authorization: `Bearer ${user.token}` } });
      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to download this answer sheet.');
      }
      const blob = await resp.blob();
      const contentType = resp.headers.get('content-type') || '';
      const ext = contentType.includes('pdf') ? 'pdf' : 'jpg';
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${studentName.replace(/[^a-zA-Z0-9.\-]/g, '_')}-answer-sheet.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err: any) {
      setRevisionStudentPapersError(err.message);
    } finally {
      setRevisionAnswerSheetDownloading(null);
    }
  };

  // Revision Papers Library -- every distinct (class, subject, chapter, cycle) combination ever
  // generated, so the admin can see what's been written for a chapter across cycle 1, cycle 2,
  // cycle 3 etc. without going through a specific student. "View Paper" reuses the same
  // openRevisionPaperDetail modal as the per-student drill-down.
  const [revisionLibraryGroups, setRevisionLibraryGroups] = useState<any[] | null>(null);
  const [revisionLibraryLoading, setRevisionLibraryLoading] = useState(false);
  const [revisionLibraryError, setRevisionLibraryError] = useState<string | null>(null);
  const [revisionLibraryClassFilter, setRevisionLibraryClassFilter] = useState('');
  const [revisionLibrarySubjectFilter, setRevisionLibrarySubjectFilter] = useState('');
  const [revisionLibraryChapterFilter, setRevisionLibraryChapterFilter] = useState('');

  const fetchRevisionLibrary = async () => {
    if (!user) return;
    setRevisionLibraryLoading(true);
    setRevisionLibraryError(null);
    try {
      const resp = await fetch('/api/admin/revision/papers-library', { headers: { Authorization: `Bearer ${user.token}` } });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to load the papers library.');
      setRevisionLibraryGroups(data.groups || []);
    } catch (err: any) {
      setRevisionLibraryError(err.message);
    } finally {
      setRevisionLibraryLoading(false);
    }
  };

  const filteredRevisionLibraryGroups = useMemo(() => {
    return (revisionLibraryGroups || [])
      .filter((g) => !revisionLibraryClassFilter || g.classKey === revisionLibraryClassFilter)
      .filter((g) => !revisionLibrarySubjectFilter || g.subject === revisionLibrarySubjectFilter)
      .filter((g) => !revisionLibraryChapterFilter || g.chapterName.toLowerCase().includes(revisionLibraryChapterFilter.toLowerCase()));
  }, [revisionLibraryGroups, revisionLibraryClassFilter, revisionLibrarySubjectFilter, revisionLibraryChapterFilter]);

  // Reference textbooks (NCERT PDFs) that ground Revision paper generation for a given
  // class/subject -- lets the admin keep these current (e.g. the 2026 book changes for Class 8/9)
  // without needing a developer in the loop. Any number of files per (class, subject): one per
  // chapter, multiple volumes, etc. -- upload several PDFs at once, or a single zip of them.
  const [referenceBooks, setReferenceBooks] = useState<{ slotKey: string; fileName: string; sizeBytes: number | null; updatedAt: string | null }[]>([]);
  const [referenceBookUploadKey, setReferenceBookUploadKey] = useState<string | null>(null);
  const [referenceBookUploadStatus, setReferenceBookUploadStatus] = useState<string | null>(null);
  const [referenceBookError, setReferenceBookError] = useState<string | null>(null);
  // Which (class, subject) slots currently have their file list expanded -- collapsed by default
  // so a slot with many chapter files doesn't dump its whole list onto the screen unasked.
  const [expandedRefBookSlots, setExpandedRefBookSlots] = useState<Set<string>>(new Set());

  const fetchReferenceBooks = useCallback(async () => {
    if (!user) return;
    try {
      const resp = await fetch('/api/admin/revision/reference-books', { headers: { Authorization: `Bearer ${user.token}` } });
      const data = await resp.json();
      if (resp.ok) setReferenceBooks(data.files || []);
    } catch { /* silent -- the panel just shows whatever it last had */ }
  }, [user]);

  // Uploads one file (a chapter PDF, a whole-book PDF, or a zip of many) via the same
  // chunk-then-finalize flow used for revision submissions, since a real textbook or a zip of a
  // whole book's chapters is far past what a single Vercel request body can carry.
  const uploadOneReferenceFile = async (classKey: string, subject: string, file: File): Promise<string> => {
    if (!user) throw new Error('Not signed in.');
    const isZip = file.name.toLowerCase().endsWith('.zip') || file.type === 'application/zip';
    const sessionId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const CHUNK_SIZE = 3 * 1024 * 1024;
    let order = 0;
    for (let start = 0; start < file.size; start += CHUNK_SIZE) {
      const chunk = file.slice(start, start + CHUNK_SIZE);
      const chunkForm = new FormData();
      chunkForm.append('sessionId', sessionId);
      chunkForm.append('order', String(order));
      chunkForm.append('chunk', chunk, 'chunk.part');
      const chunkResult = await uploadWithRetry({ url: '/api/admin/revision/reference-books/upload-chunk', token: user.token, formData: chunkForm });
      if (!chunkResult.ok) throw new Error(chunkResult.data?.error || `Failed to upload ${file.name}.`);
      order += 1;
    }
    // An empty file (0 bytes) would loop zero times above and leave nothing to finalize -- not a
    // real scenario for a textbook PDF, so not handled specially.
    const result = await fetchJsonWithRetry({ url: '/api/admin/revision/reference-books/finalize', token: user.token, body: { classKey, subject, sessionId, fileName: file.name, isZip } });
    if (!result.ok) throw new Error(result.data?.error || `Failed to save ${file.name}.`);
    return file.name;
  };

  const handleUploadReferenceBooks = async (classKey: string, subject: string, files: FileList) => {
    if (!user || files.length === 0) return;
    const slotKey = `${classKey}-${subject}`;
    setReferenceBookError(null);
    setReferenceBookUploadKey(slotKey);
    try {
      const fileArray = Array.from(files);
      const failures: string[] = [];
      for (let i = 0; i < fileArray.length; i++) {
        setReferenceBookUploadStatus(fileArray.length > 1 ? `Uploading ${i + 1} of ${fileArray.length}...` : 'Uploading...');
        try {
          await uploadOneReferenceFile(classKey, subject, fileArray[i]);
        } catch (err: any) {
          failures.push(`${fileArray[i].name}: ${err.message}`);
        }
      }
      if (failures.length > 0) setReferenceBookError(failures.join(' / '));
      await fetchReferenceBooks();
    } finally {
      setReferenceBookUploadKey(null);
      setReferenceBookUploadStatus(null);
    }
  };

  useEffect(() => {
    if (activeView === 'admin' && user?.email && ADMIN_EMAILS.includes(user.email)) {
      fetchReferenceBooks();
    }
  }, [activeView, fetchReferenceBooks]);

  // All-three-classes Revision leaderboard, shown on the admin's own landing view -- unlike the
  // student-facing one (locked server-side to the caller's own class), the admin endpoint returns
  // every class at once since there's no "own class" to restrict an admin to.
  const [adminLeaderboardLoading, setAdminLeaderboardLoading] = useState(false);
  const [adminLeaderboardError, setAdminLeaderboardError] = useState<string | null>(null);
  const [adminLeaderboardClasses, setAdminLeaderboardClasses] = useState<{
    classLabel: string;
    mostAttempted: { email: string; name: string; photoUrl: string | null; value: number }[];
    highestPercentage: { email: string; name: string; photoUrl: string | null; value: number }[];
    topImprovers: { email: string; name: string; photoUrl: string | null; value: number }[];
  }[] | null>(null);

  useEffect(() => {
    if (!(activeView === 'admin' && user?.email && ADMIN_EMAILS.includes(user.email))) return;
    (async () => {
      setAdminLeaderboardLoading(true);
      setAdminLeaderboardError(null);
      try {
        const resp = await fetch('/api/admin/revision/leaderboard', { headers: { Authorization: `Bearer ${user.token}` } });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data.error || 'Failed to load the leaderboard.');
        setAdminLeaderboardClasses(data.classes || []);
      } catch (err: any) {
        setAdminLeaderboardError(err.message);
      } finally {
        setAdminLeaderboardLoading(false);
      }
    })();
  }, [activeView, user?.email, user?.token]);

  // All-three-classes Homework leaderboard, same shape/reasoning as the Revision one above.
  const [adminHwLeaderboardLoading, setAdminHwLeaderboardLoading] = useState(false);
  const [adminHwLeaderboardError, setAdminHwLeaderboardError] = useState<string | null>(null);
  const [adminHwLeaderboardClasses, setAdminHwLeaderboardClasses] = useState<{
    classLabel: string;
    totalAssignments: number;
    rows: { email: string; name: string; photoUrl: string | null; attempted: number; totalAssignments?: number; score: number; maxScore: number; percentage: number }[];
  }[] | null>(null);

  useEffect(() => {
    // Also fetched on the Home page ('hub'), not just the admin panel -- an admin account has no
    // student_class of its own, so the single-class student endpoint the Home page normally uses
    // for this card can never resolve for them; this all-classes version is shown there instead
    // (see the Home page render below).
    if (!((activeView === 'admin' || activeView === 'hub') && user?.email && ADMIN_EMAILS.includes(user.email))) return;
    (async () => {
      setAdminHwLeaderboardLoading(true);
      setAdminHwLeaderboardError(null);
      try {
        const resp = await fetch('/api/admin/homework/leaderboard', { headers: { Authorization: `Bearer ${user.token}` } });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data.error || 'Failed to load the leaderboard.');
        setAdminHwLeaderboardClasses(data.classes || []);
      } catch (err: any) {
        setAdminHwLeaderboardError(err.message);
      } finally {
        setAdminHwLeaderboardLoading(false);
      }
    })();
  }, [activeView, user?.email, user?.token]);

  // Confirm-before-delete for reference books -- these are admin-uploaded source material a
  // mis-click shouldn't silently wipe, so removal always goes through this dialog (mirrors the
  // homework-submission delete-confirm pattern elsewhere in this file) rather than deleting on
  // the first click. `fileName` omitted means "clear every file for this class/subject".
  const [deleteConfirmRefBook, setDeleteConfirmRefBook] = useState<{ classKey: string; subject: string; fileName?: string; label: string } | null>(null);
  const [deletingRefBook, setDeletingRefBook] = useState(false);
  const [deleteRefBookError, setDeleteRefBookError] = useState<string | null>(null);

  const confirmDeleteReferenceBook = async () => {
    if (!deleteConfirmRefBook || !user) return;
    setDeletingRefBook(true);
    setDeleteRefBookError(null);
    try {
      const resp = await fetch('/api/admin/revision/reference-books', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ classKey: deleteConfirmRefBook.classKey, subject: deleteConfirmRefBook.subject, fileName: deleteConfirmRefBook.fileName }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to remove the reference book.');
      await fetchReferenceBooks();
      setDeleteConfirmRefBook(null);
    } catch (err: any) {
      setDeleteRefBookError(err.message);
    } finally {
      setDeletingRefBook(false);
    }
  };

  const [showPerformanceReport, setShowPerformanceReport] = useState(false);
  const [reportFromDate, setReportFromDate] = useState('');
  const [reportToDate, setReportToDate] = useState('');
  const [reportClass, setReportClass] = useState<'' | '8th' | '9th' | '10th' | '12th'>('');
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportData, setReportData] = useState<{ assignments: any[]; students: any[] } | null>(null);
  // Once a report is generated, the admin can narrow it down to one student, or exclude a few
  // (e.g. someone who left mid-range) from the ranked list -- both act on the already-fetched
  // data client-side, no re-fetch needed. Reset whenever a fresh report is generated.
  const [reportViewStudentEmail, setReportViewStudentEmail] = useState('');
  const [reportExcludedEmails, setReportExcludedEmails] = useState<Set<string>>(new Set());
  const [reportPdfDownloading, setReportPdfDownloading] = useState(false);
  const [reportPdfError, setReportPdfError] = useState<string | null>(null);
  const reportPrintRef = useRef<HTMLDivElement>(null);
  // Late-status toggle -- which rows currently have a late/not-late flip in flight.
  const [togglingLateIds, setTogglingLateIds] = useState<Set<string>>(new Set());
  // Delete-submission confirmation -- holds the submission pending deletion (null = no dialog open).
  const [deleteConfirmSub, setDeleteConfirmSub] = useState<any | null>(null);
  const [deletingSubmission, setDeletingSubmission] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  // Edit an existing submission -- reassign it to a different homework and/or add more photos
  // onto the end of the existing file.
  const [editSub, setEditSub] = useState<any | null>(null);
  const [editAssignmentId, setEditAssignmentId] = useState('');
  const [editSessionId, setEditSessionId] = useState(() => crypto.randomUUID());
  const [editPhotoTempPaths, setEditPhotoTempPaths] = useState<string[]>([]);
  const [editPhotosUploading, setEditPhotosUploading] = useState(false);
  const [editPhotoHasError, setEditPhotoHasError] = useState(false);
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  // Homework Upload States
  const [homeworkSubject, setHomeworkSubject] = useState('');
  const [homeworkMode, setHomeworkMode] = useState<'photos' | 'pdf'>('photos');
  const [homeworkSessionId, setHomeworkSessionId] = useState(() => crypto.randomUUID());
  // Restores an in-progress photo session across an accidental page reload -- on a phone, opening
  // the native camera app via the "Camera" button can cause Android Chrome to reclaim and reload
  // the whole tab in the background (common on lower-RAM devices, especially after a few photos
  // have already pushed memory pressure up), which wipes every React state including this session
  // id. Without this, each photo already sitting in Storage under the OLD (now-forgotten) session
  // id becomes permanently orphaned -- the next photo taken starts a brand-new session, and
  // finalize only ever sees whatever landed under THAT session, silently submitting a homework
  // with only the pages taken after the reload. A real, confirmed case had a student's whole
  // submission collapse to a single early page this way. Keeping the same session id across a
  // reload means finalize's own storage listing (which already looks up everything under a given
  // session id, not just what the current page load remembers) naturally recovers every photo that
  // made it to Storage before the reload, with no other change needed.
  useEffect(() => {
    if (!user?.email) return;
    try {
      const saved = sessionStorage.getItem('hw-photo-session');
      const parsed = saved ? JSON.parse(saved) : null;
      if (parsed && parsed.email === user.email && parsed.id) {
        setHomeworkSessionId(parsed.id);
      } else {
        sessionStorage.setItem('hw-photo-session', JSON.stringify({ email: user.email, id: homeworkSessionId }));
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email]);
  const [homeworkPhotoTempPaths, setHomeworkPhotoTempPaths] = useState<string[]>([]);
  const [homeworkPhotosUploading, setHomeworkPhotosUploading] = useState(false);
  const [homeworkPhotoHasError, setHomeworkPhotoHasError] = useState(false);
  const [homeworkPdfFile, setHomeworkPdfFile] = useState<File | null>(null);
  const [homeworkPdfPrep, setHomeworkPdfPrep] = useState<string | null>(null);
  const [homeworkUploading, setHomeworkUploading] = useState(false);
  const [homeworkUploadProgress, setHomeworkUploadProgress] = useState(0);
  const [homeworkError, setHomeworkError] = useState<string | null>(null);
  // A student-side inline success message is easy to miss (scrolled past, or the page has already
  // moved on) -- an actual pop-up is unmissable. Shown the moment the file is safely saved, since
  // that's the confirmation a student actually needs right away; the AI check result itself still
  // shows up in "Your Submissions" once ready.
  const [showUploadSuccessModal, setShowUploadSuccessModal] = useState(false);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState('');
  // A failed upload only ever showed as a small inline red box near the submit button -- easy to
  // miss on a phone, especially if the student doesn't scroll back down after tapping submit. A
  // student who reported "I've uploaded 3-4 times and it still shows incomplete" turned out to
  // have zero new files in storage after that first check, meaning every one of those later
  // attempts failed silently from her point of view. Mirroring the success case with an equally
  // unmissable pop-up means a failed attempt can never look like nothing happened.
  const [showUploadErrorModal, setShowUploadErrorModal] = useState(false);
  const [mySubmissions, setMySubmissions] = useState<any[]>([]);
  const [homeworkLoading, setHomeworkLoading] = useState(false);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState('');

  // Homework Assignment States (posted by admin, seen by students)
  const todayDateStr = new Date().toISOString().slice(0, 10);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [assignmentsLoading, setAssignmentsLoading] = useState(false);
  const [assignSearch, setAssignSearch] = useState('');
  const [assignTitle, setAssignTitle] = useState('');
  const [assignDescription, setAssignDescription] = useState('');
  const [assignSubject, setAssignSubject] = useState('');
  const [assignTargetClass, setAssignTargetClass] = useState<'All' | '8th' | '9th' | '10th' | '12th' | 'canadian'>('All');
  const [assignAssignedDate, setAssignAssignedDate] = useState(todayDateStr);
  const [editingAssignmentId, setEditingAssignmentId] = useState<string | null>(null);
  const [assignFile, setAssignFile] = useState<File | null>(null);
  const [assignMode, setAssignMode] = useState<'photos' | 'pdf'>('pdf');
  const [assignSessionId, setAssignSessionId] = useState(() => crypto.randomUUID());
  const [assignPhotoTempPaths, setAssignPhotoTempPaths] = useState<string[]>([]);
  const [assignPhotosUploading, setAssignPhotosUploading] = useState(false);
  const [assignPhotoHasError, setAssignPhotoHasError] = useState(false);
  const [assignUploading, setAssignUploading] = useState(false);
  const [assignUploadProgress, setAssignUploadProgress] = useState(0);
  const [assignError, setAssignError] = useState<string | null>(null);
  const [assignSuccess, setAssignSuccess] = useState<string | null>(null);

  // Admin uploads a submission on a student's behalf (e.g. the student called in unable to
  // upload it themselves) -- class, then student, then assignment, mirrors the request order a
  // teacher would naturally think in.
  const [adminUploadClass, setAdminUploadClass] = useState('');
  const [adminUploadStudentEmail, setAdminUploadStudentEmail] = useState('');
  const [adminUploadAssignmentId, setAdminUploadAssignmentId] = useState('');
  const [adminUploadMode, setAdminUploadMode] = useState<'photos' | 'pdf'>('photos');
  const [adminUploadSessionId, setAdminUploadSessionId] = useState(() => crypto.randomUUID());
  const [adminUploadPhotoTempPaths, setAdminUploadPhotoTempPaths] = useState<string[]>([]);
  const [adminUploadPhotosUploading, setAdminUploadPhotosUploading] = useState(false);
  const [adminUploadPhotoHasError, setAdminUploadPhotoHasError] = useState(false);
  const [adminUploadPdfFile, setAdminUploadPdfFile] = useState<File | null>(null);
  const [adminUploadUploading, setAdminUploadUploading] = useState(false);
  const [adminUploadProgress, setAdminUploadProgress] = useState(0);
  const [adminUploadError, setAdminUploadError] = useState<string | null>(null);
  // Lets the admin protect a student from the automatic late penalty when uploading on their
  // behalf -- e.g. the student genuinely tried to submit on time but couldn't (a bug, a device
  // issue), so the admin uploading it now shouldn't count against them.
  const [adminUploadDoNotMarkLate, setAdminUploadDoNotMarkLate] = useState(false);

  // Feedback banner for Approve/Deny/Reset-Devices actions in the admin panel -- these are
  // fire-and-forget row actions with no other visible confirmation, so without this a
  // successful click looks identical to a silently-failed one.
  const [adminActionMessage, setAdminActionMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // AI Chapter Notes: admin upload form + generated-job review state.
  const [cnClass, setCnClass] = useState<'8th' | '9th' | '10th'>('10th');
  const [cnSubject, setCnSubject] = useState<'Maths' | 'Physics' | 'Chemistry' | 'Biology'>('Physics');
  const [cnChapterName, setCnChapterName] = useState('');
  const [cnRemarks, setCnRemarks] = useState('');
  const [cnNcertFile, setCnNcertFile] = useState<File | null>(null);
  const [cnSupportFiles, setCnSupportFiles] = useState<File[]>([]);
  const [cnSubmitting, setCnSubmitting] = useState(false);
  const [cnMessage, setCnMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [chapterNotesJobs, setChapterNotesJobs] = useState<any[]>([]);
  const [cnCorrectionDrafts, setCnCorrectionDrafts] = useState<Record<string, string>>({});
  const [cnAdvancingIds, setCnAdvancingIds] = useState<Set<string>>(new Set());
  const [cnExpandedIds, setCnExpandedIds] = useState<Set<string>>(new Set());
  // Active Roster table can get very long with many students -- collapsible so the admin can
  // hide it instead of scrolling past dozens of rows to reach the sections below.
  const [showRoster, setShowRoster] = useState(true);
  // Which class-group sub-tables inside the roster/homework tables are expanded, keyed by
  // studentClass (e.g. "X"). Empty by default -- every class group starts collapsed, since with
  // three classes' worth of students/submissions loaded at once, an all-expanded view is just a
  // wall of rows to scroll past before finding the one class you actually want to look at.
  const [expandedRosterClasses, setExpandedRosterClasses] = useState<Set<string>>(new Set());
  const [expandedHomeworkClasses, setExpandedHomeworkClasses] = useState<Set<string>>(new Set());
  // Submission ids whose full AI feedback is expanded in the admin table -- collapsed (score-only) by default.
  const [expandedFeedbackIds, setExpandedFeedbackIds] = useState<Set<string>>(new Set());
  // Homework Submissions table: per-class page index (25/page, "All Students" mode only) and
  // per-class selected-student filter (empty string = "All Students"). Keyed by studentClass.
  const [homeworkPageByClass, setHomeworkPageByClass] = useState<Record<string, number>>({});
  const [homeworkStudentFilterByClass, setHomeworkStudentFilterByClass] = useState<Record<string, string>>({});

  // Missing-submissions report (admin only)
  const [missingReport, setMissingReport] = useState<any[]>([]);
  const [missingReportLoading, setMissingReportLoading] = useState(false);

  // Announcements / Latest Updates States (posted by admin, seen by everyone)
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [announcementsLoading, setAnnouncementsLoading] = useState(false);
  const [announceTitle, setAnnounceTitle] = useState('');
  const [announceMessage, setAnnounceMessage] = useState('');
  const [announceTargetClass, setAnnounceTargetClass] = useState<'All' | '8th' | '9th' | '10th' | '12th'>('All');
  const [announceUploading, setAnnounceUploading] = useState(false);
  const [announceError, setAnnounceError] = useState<string | null>(null);
  const [announceSuccess, setAnnounceSuccess] = useState<string | null>(null);

  // Device Fingerprinting and Session Relaunch Effect
  useEffect(() => {
    let devId = localStorage.getItem('optics_v1_device_id');
    if (!devId) {
      devId = 'DEV-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      localStorage.setItem('optics_v1_device_id', devId);
    }
    setDeviceId(devId);
    setDeviceName(deviceType);

    // Sessions saved before login started issuing signed tokens have no `token` field -- treat
    // those as logged out instead of showing a broken UI where every request 401s.
    const localUser = localStorage.getItem('optics_v1_user');
    const sessionUser = sessionStorage.getItem('optics_v1_user');
    if (localUser) {
      try {
        const parsed = JSON.parse(localUser);
        if (parsed?.token) {
          setUser(parsed);
          if (ADMIN_EMAILS.includes(parsed.email)) changeView('admin');
        } else {
          localStorage.removeItem('optics_v1_user');
        }
      } catch (e) {
        localStorage.removeItem('optics_v1_user');
      }
    } else if (sessionUser) {
      try {
        const parsed = JSON.parse(sessionUser);
        if (parsed?.token) {
          setUser(parsed);
          if (ADMIN_EMAILS.includes(parsed.email)) changeView('admin');
        } else {
          sessionStorage.removeItem('optics_v1_user');
        }
      } catch (e) {
        sessionStorage.removeItem('optics_v1_user');
      }
    }
  }, [deviceType]);

  // Global session-expiry guard. Every authenticated endpoint's requireAuth() sends a plain 401
  // with a "session expired" message when the bearer token is invalid/expired, but nothing was
  // ever reading that response -- each screen just showed the raw error text inline (or nothing at
  // all) while the app kept thinking the user was still logged in, so a stale/expired token looked
  // like an unexplained wall of "session expired" errors on every action with no way out except
  // manually finding Logout and logging back in. This patches window.fetch once, for the lifetime
  // of the app, to catch that specific failure everywhere at once: any 401 that isn't from the
  // login screen or the change-password form (both of which legitimately return 401 for a wrong
  // password while the user is otherwise fine) now clears the stale session and drops the user back
  // on the login screen with a clear explanation, instead of leaving them stuck.
  useEffect(() => {
    const originalFetch = window.fetch.bind(window);
    window.fetch = async (...args: Parameters<typeof fetch>) => {
      const response = await originalFetch(...args);
      if (response.status === 401) {
        const input = args[0];
        const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : (input as Request).url;
        const isCredentialCheck = url.includes('/api/login') || url.includes('/api/change-password');
        if (!isCredentialCheck) {
          setUser(null);
          localStorage.removeItem('optics_v1_user');
          sessionStorage.removeItem('optics_v1_user');
          setAuthError('Your session has expired. Please log in again.');
          changeView('hub');
        }
      }
      return response;
    };
    return () => { window.fetch = originalFetch; };
  }, []);

  // While someone is logged in and looking at the page, ask the server every 3 minutes (and when they return to the
  // tab, at most once a minute) whether the account is still approved. If the teacher rejected or suspended the
  // student, the server answers 401 and the global guard above logs them out; every other request they make is
  // checked the same way. Each ping starts the server function, so a hidden tab sends none and the rate is kept low
  // (it used to be every 30 seconds from every open tab, which used up the hosting plan's processing time).
  useEffect(() => {
    const token = user?.token;
    if (!token) return;
    let lastPing = 0;
    const ping = () => {
      if (document.visibilityState !== 'visible' || Date.now() - lastPing < 60_000) return;
      lastPing = Date.now();
      fetch('/api/session/ping', { headers: { Authorization: `Bearer ${token}` } }).catch(() => {});
    };
    const timer = window.setInterval(ping, 180_000);
    const onVisible = () => { if (document.visibilityState === 'visible') ping(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', onVisible); };
  }, [user?.token]);

  // The login saved in this browser remembers the photo's address. If that picture no longer opens (the file was
  // moved), ask once for the current address and save it, so the student does not have to log in again.
  const refreshOwnPhoto = async () => {
    if (!user?.token) return;
    try {
      const r = await fetch(`/api/profile/view?email=${encodeURIComponent(user.email)}`, { headers: { Authorization: `Bearer ${user.token}` } });
      const current = r.ok ? (await r.json())?.profile?.photoUrl : null;
      if (!current || current === user.photoUrl) return;
      const next = { ...user, photoUrl: current };
      setUser(next);
      if (localStorage.getItem('optics_v1_user')) localStorage.setItem('optics_v1_user', JSON.stringify(next));
      else sessionStorage.setItem('optics_v1_user', JSON.stringify(next));
    } catch {
      // offline: the next visit tries again
    }
  };

  // Tapping a student's name (leaderboards, forum) asks for their profile card; this shows it.
  const [profileCardEmail, setProfileCardEmail] = useState<string | null>(null);
  useEffect(() => {
    const open = (e: Event) => setProfileCardEmail((e as CustomEvent).detail?.email || null);
    window.addEventListener('open-student-profile', open);
    return () => window.removeEventListener('open-student-profile', open);
  }, []);

  // Click outside listener for dropdown global menus
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#global-nav-tabs')) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setAuthError('Please fill in both Email and Password fields.');
      return;
    }
    setAuthLoading(true);
    setAuthError(null);
    setAuthSuccess(null);
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
          deviceId,
          deviceName: deviceType
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed.');
      }
      const authedUser = { ...data.user, token: data.token };
      setUser(authedUser);
      if (keepLoggedIn) {
        localStorage.setItem('optics_v1_user', JSON.stringify(authedUser));
        sessionStorage.removeItem('optics_v1_user');
      } else {
        sessionStorage.setItem('optics_v1_user', JSON.stringify(authedUser));
        localStorage.removeItem('optics_v1_user');
      }
      setAuthSuccess('Welcome back! Authentication approved.');
      changeView(ADMIN_EMAILS.includes(authedUser.email) ? 'admin' : 'hub');
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleCredentialResponse = useCallback(async (response: { credential?: string }) => {
    if (!response?.credential) return;
    setAuthLoading(true);
    setAuthError(null);
    setAuthSuccess(null);
    try {
      const apiResponse = await fetch('/api/login/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken: response.credential,
          deviceId,
          deviceName: deviceType
        })
      });
      const data = await apiResponse.json();
      if (!apiResponse.ok) {
        throw new Error(data.error || 'Google sign-in failed.');
      }
      const authedUser = { ...data.user, token: data.token };
      setUser(authedUser);
      if (keepLoggedIn) {
        localStorage.setItem('optics_v1_user', JSON.stringify(authedUser));
        sessionStorage.removeItem('optics_v1_user');
      } else {
        sessionStorage.setItem('optics_v1_user', JSON.stringify(authedUser));
        localStorage.removeItem('optics_v1_user');
      }
      setAuthSuccess('Welcome back! Authentication approved.');
      changeView(ADMIN_EMAILS.includes(authedUser.email) ? 'admin' : 'hub');
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  }, [deviceId, deviceType, keepLoggedIn]);

  // Renders Google's own "Sign in with Google" button into our placeholder div once the Google
  // Identity Services script (loaded in index.html) is ready and we're actually showing the login
  // tab -- re-runs if the login tab is re-entered, since Google's script only draws the button into
  // whatever DOM node exists at render time, and that node gets unmounted when the tab switches away.
  useEffect(() => {
    if (authTab !== 'login') return;
    // Google's script is loaded asynchronously and, on a slow mobile connection, can arrive after
    // this screen has already appeared -- the old one-shot check then silently drew no button at
    // all. Keep trying (up to about 30s) until the script and the placeholder are both ready.
    const draw = (): boolean => {
      const google = (window as any).google;
      if (!google?.accounts?.id) return false;
      const container = document.getElementById('google-signin-button');
      if (!container) return false;
      google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleCredentialResponse,
      });
      google.accounts.id.renderButton(container, {
        theme: isLightMode ? 'outline' : 'filled_black',
        size: 'large',
        width: 320,
        text: 'signin_with',
      });
      return true;
    };
    if (draw()) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      tries++;
      if (draw() || tries >= 60) window.clearInterval(timer);
    }, 500);
    return () => window.clearInterval(timer);
  }, [authTab, isLightMode, handleGoogleCredentialResponse, showAuthForm]);

  const handleRequestOtp = async (successMessage?: string) => {
    if (!regEmail || !regPhone) {
      setAuthError('Please fill in both Email Address and Phone Number to request a mobile verification OTP.');
      return;
    }
    setOtpLoading(true);
    setAuthError(null);
    setAuthSuccess(null);
    try {
      const response = await fetch('/api/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: regEmail, phone: regPhone })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to dispatch verification code.');
      }
      setOtpSent(true);
      setAuthSuccess(successMessage || data.message);
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setOtpLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPhone || !regWhatsapp || !regPassword) {
      setAuthError('Please fill in Name, Email, Phone, WhatsApp Number, and Password.');
      return;
    }
    if (!regPhoneOtp) {
      setAuthError('Please enter the 4-digit verification code sent to your email.');
      return;
    }
    setAuthLoading(true);
    setAuthError(null);
    setAuthSuccess(null);
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: regName,
          email: regEmail,
          password: regPassword,
          phone: regPhone,
          whatsappNumber: regWhatsapp,
          phoneOtp: regPhoneOtp,
          board: regBoard,
          // Canadian-board students are always regular students and have no Indian class level.
          studentClass: regBoard === 'Canadian' ? 'Canadian' : regStudentClass,
          studentType: regBoard === 'Canadian' ? 'offline' : regStudentType
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Registration failed.');
      }
      setAuthSuccess(data.message);

      // Verification was successful! Set auth tab back to login where pending notice will guide the student.
      setAuthTab('login');
      setLoginEmail(regEmail);
      setRegPhoneOtp('');
      setOtpSent(false);
    } catch (err: any) {
      // A stale/expired/wrong code leaves the student on this same screen with no visible way to
      // get a fresh one -- the "Send Verification OTP" button only exists one screen back, behind
      // a "Back" button that's easy to miss, so a failed code used to be a dead end (this was the
      // #1 registration complaint: students stuck re-submitting an already-invalidated code).
      // Any OTP-related failure now clears the stale code and immediately requests a fresh one
      // automatically, instead of requiring the student to notice and click Back themselves.
      if (err.message && err.message.includes('OTP')) {
        setRegPhoneOtp('');
        handleRequestOtp("That code didn't work or expired -- we've sent a fresh verification code to your email. Please check your inbox and enter the new code.");
      } else {
        setAuthError(err.message);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    // Also removes the study-file cookie, so protected notes stop opening in this browser.
    fetch('/api/session/clear', { method: 'POST', credentials: 'same-origin' }).catch(() => {});
    setUser(null);
    setShowAuthForm(false);
    localStorage.removeItem('optics_v1_user');
    sessionStorage.removeItem('optics_v1_user');
    setLoginPassword('');
    setRegPassword('');
    setRegPhoneOtp('');
    setOtpSent(false);
    setAuthError(null);
    setAuthSuccess(null);
    changeView('hub');
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setChangePasswordError(null);
    setChangePasswordSuccess(null);
    if (newPasswordInput !== confirmPasswordInput) {
      setChangePasswordError('New password and confirmation do not match.');
      return;
    }
    setChangePasswordLoading(true);
    try {
      const resp = await fetch('/api/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ currentPassword: currentPasswordInput, newPassword: newPasswordInput })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to change password.');
      setChangePasswordSuccess('Password changed successfully.');
      setCurrentPasswordInput('');
      setNewPasswordInput('');
      setConfirmPasswordInput('');
    } catch (err: any) {
      setChangePasswordError(err.message);
    } finally {
      setChangePasswordLoading(false);
    }
  };

  const handleForgotPasswordRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotPasswordEmail.trim()) return;
    setForgotPasswordError(null);
    setForgotPasswordSuccess(null);
    setForgotPasswordLoading(true);
    try {
      const resp = await fetch('/api/forgot-password/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotPasswordEmail })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to send reset code.');
      setForgotPasswordSuccess(data.message);
      setForgotPasswordStep('reset');
    } catch (err: any) {
      setForgotPasswordError(err.message);
    } finally {
      setForgotPasswordLoading(false);
    }
  };

  const handleForgotPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotPasswordError(null);
    setForgotPasswordSuccess(null);
    if (forgotPasswordNewPassword !== forgotPasswordConfirmPassword) {
      setForgotPasswordError('New password and confirmation do not match.');
      return;
    }
    setForgotPasswordLoading(true);
    try {
      const resp = await fetch('/api/forgot-password/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotPasswordEmail, otp: forgotPasswordOtp, newPassword: forgotPasswordNewPassword })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to reset password.');
      setForgotPasswordSuccess('Password reset successfully. You can now log in with your new password.');
      setForgotPasswordOtp('');
      setForgotPasswordNewPassword('');
      setForgotPasswordConfirmPassword('');
      setLoginEmail(forgotPasswordEmail);
      setTimeout(() => {
        setShowForgotPassword(false);
        setForgotPasswordStep('request');
      }, 2000);
    } catch (err: any) {
      setForgotPasswordError(err.message);
    } finally {
      setForgotPasswordLoading(false);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setProfileError(null);
    setProfileSuccess(null);
    if (!profileName.trim()) {
      setProfileError('Name cannot be empty.');
      return;
    }
    setProfileSaving(true);
    try {
      const formData = new FormData();
      formData.append('name', profileName.trim());
      formData.append('dateOfBirth', profileDob);
      formData.append('bio', profileBio);
      formData.append('favoriteSubject', profileFavSubject);
      formData.append('hobbies', profileHobbies);
      if (profilePhotoFile) formData.append('photo', profilePhotoFile);

      const resp = await fetch('/api/profile/update', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${user.token}` },
        body: formData
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to save profile.');

      const updatedUser = { ...data.user, token: user.token };
      setUser(updatedUser);
      if (localStorage.getItem('optics_v1_user')) {
        localStorage.setItem('optics_v1_user', JSON.stringify(updatedUser));
      } else {
        sessionStorage.setItem('optics_v1_user', JSON.stringify(updatedUser));
      }
      setProfilePhotoFile(null);
      setProfileSuccess('Profile updated successfully.');
    } catch (err: any) {
      setProfileError(err.message);
    } finally {
      setProfileSaving(false);
    }
  };

  // Forum
  const fetchForumThreads = async () => {
    setForumThreadsLoading(true);
    try {
      const resp = await fetch('/api/forum/threads', {
        headers: user?.token ? { 'Authorization': `Bearer ${user.token}` } : {}
      });
      const data = await resp.json();
      setForumThreads(data.threads || []);
      setForumNextOffset(data.nextOffset ?? null);
    } catch (err) {
      // Silent
    } finally {
      setForumThreadsLoading(false);
    }
  };

  const fetchOlderForumThreads = async () => {
    if (forumNextOffset === null || forumOlderLoading) return;
    setForumOlderLoading(true);
    try {
      const resp = await fetch(`/api/forum/threads?offset=${forumNextOffset}`, {
        headers: user?.token ? { 'Authorization': `Bearer ${user.token}` } : {}
      });
      const data = await resp.json();
      if (resp.ok) {
        setForumThreads((now) => [...now, ...(data.threads || []).filter((t: any) => !now.some((x) => x.id === t.id))]);
        setForumNextOffset(data.nextOffset ?? null);
      }
    } catch (err) {
      // Silent: the button stays, so it can be pressed again
    } finally {
      setForumOlderLoading(false);
    }
  };

  const fetchForumThreadDetail = async (id: string) => {
    setForumThreadLoading(true);
    try {
      const resp = await fetch(`/api/forum/threads/${id}`, {
        headers: user?.token ? { 'Authorization': `Bearer ${user.token}` } : {}
      });
      const data = await resp.json();
      if (resp.ok) {
        setForumThreadDetail(data.thread);
        setForumReplies(data.replies || []);
      }
    } catch (err) {
      // Silent
    } finally {
      setForumThreadLoading(false);
    }
  };

  const openForumThread = (id: string) => {
    setForumActiveThreadId(id);
    fetchForumThreadDetail(id);
  };

  const backToForumList = () => {
    setForumActiveThreadId(null);
    setForumThreadDetail(null);
    setForumReplies([]);
    fetchForumThreads();
  };

  const handlePostThread = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newThreadTitle.trim() || !newThreadBody.trim()) return;
    setNewThreadPosting(true);
    setNewThreadError(null);
    try {
      const formData = new FormData();
      formData.append('title', newThreadTitle);
      formData.append('body', newThreadBody);
      if (newThreadImage) formData.append('image', newThreadImage);

      const resp = await fetch('/api/forum/threads', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${user.token}` },
        body: formData
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to post thread.');
      setNewThreadTitle('');
      setNewThreadBody('');
      setNewThreadImage(null);
      setShowNewThreadForm(false);
      fetchForumThreads();
    } catch (err: any) {
      setNewThreadError(err.message);
    } finally {
      setNewThreadPosting(false);
    }
  };

  const handlePostReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !forumActiveThreadId || !replyBody.trim()) return;
    setReplyPosting(true);
    setReplyError(null);
    try {
      const formData = new FormData();
      formData.append('body', replyBody);
      if (replyImage) formData.append('image', replyImage);

      const resp = await fetch(`/api/forum/threads/${forumActiveThreadId}/replies`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${user.token}` },
        body: formData
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to post reply.');
      setReplyBody('');
      setReplyImage(null);
      fetchForumThreadDetail(forumActiveThreadId);
    } catch (err: any) {
      setReplyError(err.message);
    } finally {
      setReplyPosting(false);
    }
  };

  const handleDeleteForumThread = async (id: string) => {
    if (!user) return;
    try {
      const resp = await fetch('/api/admin/forum/delete-thread', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ id })
      });
      if (resp.ok) { backToForumList(); fetchForumPending(); }
    } catch (err) {
      // Silent
    }
  };

  const handleDeleteForumReply = async (id: string) => {
    if (!user) return;
    try {
      const resp = await fetch('/api/admin/forum/delete-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ id })
      });
      if (resp.ok) {
        if (forumActiveThreadId) fetchForumThreadDetail(forumActiveThreadId);
        fetchForumPending();
      }
    } catch (err) {
      // Silent
    }
  };

  const fetchForumPending = async () => {
    if (!user || !ADMIN_EMAILS.includes(user.email)) return;
    setForumPendingLoading(true);
    try {
      const resp = await fetch('/api/admin/forum/pending', { headers: { 'Authorization': `Bearer ${user.token}` } });
      const data = await resp.json();
      setForumPendingThreads(data.threads || []);
      setForumPendingReplies(data.replies || []);
    } catch (err) {
      // Silent
    } finally {
      setForumPendingLoading(false);
    }
  };

  const handleApproveForumThread = async (id: string) => {
    if (!user) return;
    try {
      const resp = await fetch('/api/admin/forum/approve-thread', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ id })
      });
      if (resp.ok) fetchForumPending();
    } catch (err) {
      // Silent
    }
  };

  const handleApproveForumReply = async (id: string) => {
    if (!user) return;
    try {
      const resp = await fetch('/api/admin/forum/approve-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ id })
      });
      if (resp.ok) fetchForumPending();
    } catch (err) {
      // Silent
    }
  };

  // Admins dashboard fetchers
  const fetchAdminData = async () => {
    if (!user || !ADMIN_EMAILS.includes(user.email)) return;
    setAdminLoading(true);
    setAdminError(null);
    try {
      const [dashResp, homeworkResp] = await Promise.all([
        fetch('/api/admin/dashboard', { headers: { 'Authorization': `Bearer ${user.token}` } }),
        fetch('/api/admin/homework', { headers: { 'Authorization': `Bearer ${user.token}` } })
      ]);
      const data = await dashResp.json();
      if (!dashResp.ok) {
        throw new Error(data.error || 'Failed to sync admin logs.');
      }
      setAdminUsers(data.users || []);
      setAdminInvites(data.inviteCodes || []);
      setAdminEmails(data.emailLogs || []);

      const homeworkData = await homeworkResp.json();
      if (homeworkResp.ok) {
        setAdminHomework(homeworkData.submissions || []);
      }
    } catch (err: any) {
      setAdminError(err.message);
    } finally {
      setAdminLoading(false);
    }
  };

  const openManualGrade = (sub: any) => {
    setManualGradeSub(sub);
    setManualGradeScore(sub.aiScore != null ? String(sub.aiScore) : '');
    setManualGradeFeedback(sub.aiFeedback || '');
    setManualGradeError(null);
  };

  const handleSaveManualGrade = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !manualGradeSub) return;
    setManualGradeError(null);
    setManualGradeSaving(true);
    try {
      const resp = await fetch('/api/admin/homework/manual-grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ submissionId: manualGradeSub.id, score: manualGradeScore, feedback: manualGradeFeedback }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.error || 'Failed to save the manual grade.');
      setManualGradeSub(null);
      await fetchAdminData();
    } catch (err: any) {
      setManualGradeError(err.message);
    } finally {
      setManualGradeSaving(false);
    }
  };

  const openRevisionManualGrade = (sub: any, paper: any) => {
    setRevisionManualGradeSub({ ...sub, totalMarks: paper.totalMarks, chapterName: paper.chapterName, subject: paper.subject });
    setRevisionManualGradeScore(sub.aiScore != null ? String(sub.aiScore) : '');
    setRevisionManualGradeFeedback(sub.aiFeedback || '');
    setRevisionManualGradeError(null);
  };

  const handleSaveRevisionManualGrade = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !revisionManualGradeSub) return;
    setRevisionManualGradeError(null);
    setRevisionManualGradeSaving(true);
    try {
      const resp = await fetch('/api/admin/revision/manual-grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ submissionId: revisionManualGradeSub.id, score: revisionManualGradeScore, feedback: revisionManualGradeFeedback }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.error || 'Failed to save the manual grade.');
      setRevisionManualGradeSub(null);
      if (revisionStudentDetail) await openRevisionStudentDetail(revisionStudentDetail.email, revisionStudentDetail.name);
    } catch (err: any) {
      setRevisionManualGradeError(err.message);
    } finally {
      setRevisionManualGradeSaving(false);
    }
  };

  const openPerformanceReport = () => {
    setShowPerformanceReport(true);
    setReportError(null);
    setReportData(null);
    setReportViewStudentEmail('');
    setReportExcludedEmails(new Set());
    setReportPdfError(null);
  };

  const handleGenerateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!reportFromDate || !reportToDate || !reportClass) {
      setReportError('Please choose a from date, a to date, and a class.');
      return;
    }
    setReportLoading(true);
    setReportError(null);
    // A fresh report starts unfiltered -- carrying over exclusions/a single-student view from a
    // previous class or date range would silently hide students the admin never meant to hide.
    setReportViewStudentEmail('');
    setReportExcludedEmails(new Set());
    setReportPdfError(null);
    try {
      const params = new URLSearchParams({ fromDate: reportFromDate, toDate: reportToDate, targetClass: reportClass });
      const resp = await fetch(`/api/admin/homework/report?${params.toString()}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to generate the report.');
      setReportData({ assignments: data.assignments || [], students: data.students || [] });
    } catch (err: any) {
      setReportError(err.message);
      setReportData(null);
    } finally {
      setReportLoading(false);
    }
  };

  // The ranked list actually shown/downloaded -- a single-student view keeps their real class
  // rank (more meaningful than "1 of 1"); excluding students re-computes contiguous ranks over
  // whoever's left, since removing someone from the list should close the ranking gap they left.
  const getFilteredReportStudents = () => {
    if (!reportData) return [];
    if (reportViewStudentEmail) {
      return reportData.students.filter((s: any) => s.email === reportViewStudentEmail);
    }
    if (reportExcludedEmails.size === 0) return reportData.students;
    const remaining = reportData.students.filter((s: any) => !reportExcludedEmails.has(s.email));
    return remaining
      .slice()
      .sort((a: any, b: any) => b.total - a.total)
      .map((s: any, idx: number) => ({ ...s, rank: idx + 1 }));
  };

  const handleDownloadReportPdf = async () => {
    if (reportPdfDownloading || !reportData) return;
    const element = reportPrintRef.current;
    if (!element) return;
    setReportPdfDownloading(true);
    setReportPdfError(null);

    const filteredStudents = getFilteredReportStudents();
    const namePart = reportViewStudentEmail
      ? (filteredStudents[0]?.name || 'Student').replace(/\s+/g, '_')
      : `Class_${reportClass}`;
    const filename = `${namePart}_Performance_Report_${reportFromDate}_to_${reportToDate}.pdf`;

    const opt = {
      margin: [10, 10, 10, 10],
      filename,
      image: { type: 'jpeg', quality: 0.95 },
      html2canvas: { scale: 2.0, useCORS: true, logging: false, windowWidth: 1500 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' },
      pagebreak: { mode: ['css', 'legacy'] },
    };

    const html2pdfModule: any = await import('html2pdf.js');
    const html2pdfFunc = typeof html2pdfModule === 'function' ? html2pdfModule : html2pdfModule.default || (window as any).html2pdf;
    if (!html2pdfFunc) {
      setReportPdfError('Could not initialize the PDF compiler engine.');
      setReportPdfDownloading(false);
      return;
    }

    html2pdfFunc().set(opt).from(element).save()
      .then(() => setReportPdfDownloading(false))
      .catch((err: any) => {
        console.error('Report PDF generation failed:', err);
        setReportPdfError(err.message || 'PDF generation failed.');
        setReportPdfDownloading(false);
      });
  };

  const openEditSubmission = (sub: any) => {
    setEditSub(sub);
    setEditAssignmentId(sub.assignmentId || '');
    setEditSessionId(crypto.randomUUID());
    setEditPhotoTempPaths([]);
    setEditPhotosUploading(false);
    setEditError(null);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !editSub) return;
    const assignmentChanged = editAssignmentId && editAssignmentId !== (editSub.assignmentId || '');
    if (!assignmentChanged && editPhotoTempPaths.length === 0) {
      setEditError('Choose a different homework, or add at least one photo, before saving.');
      return;
    }
    setEditSaving(true);
    setEditError(null);
    try {
      const resp = await fetch('/api/admin/homework/edit-submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
        body: JSON.stringify({
          submissionId: editSub.id,
          assignmentId: assignmentChanged ? editAssignmentId : undefined,
          sessionId: editPhotoTempPaths.length > 0 ? editSessionId : undefined,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to save the changes.');
      setEditSub(null);
      await fetchAdminData();
    } catch (err: any) {
      setEditError(err.message);
    } finally {
      setEditSaving(false);
    }
  };

  const handleToggleLateStatus = async (sub: any) => {
    if (!user) return;
    setTogglingLateIds(prev => new Set(prev).add(sub.id));
    try {
      const resp = await fetch('/api/admin/homework/set-late-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
        body: JSON.stringify({ submissionId: sub.id, late: !sub.isLate }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setAdminError(data.error || 'Failed to update the late status.');
      }
      await fetchAdminData();
    } catch (err: any) {
      setAdminError(err.message);
    } finally {
      setTogglingLateIds(prev => { const next = new Set(prev); next.delete(sub.id); return next; });
    }
  };

  const handleDeleteSubmission = async () => {
    if (!user || !deleteConfirmSub) return;
    setDeletingSubmission(true);
    setDeleteError(null);
    try {
      const resp = await fetch('/api/admin/homework/delete-submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
        body: JSON.stringify({ submissionId: deleteConfirmSub.id }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to delete this submission.');
      setDeleteConfirmSub(null);
      await fetchAdminData();
    } catch (err: any) {
      setDeleteError(err.message);
    } finally {
      setDeletingSubmission(false);
    }
  };

  const handleReevaluateSubmission = async (submissionId: string) => {
    if (!user) return;
    setReevaluatingIds(prev => new Set(prev).add(submissionId));
    try {
      const resp = await fetch('/api/admin/homework/reevaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ submissionId }),
      });
      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}));
        setAdminError(data.error || 'Failed to reevaluate this submission.');
      }
      await fetchAdminData();
    } catch (err: any) {
      setAdminError(err.message);
    } finally {
      setReevaluatingIds(prev => { const next = new Set(prev); next.delete(submissionId); return next; });
    }
  };

  const handleCheckHomeworkNow = async () => {
    if (!user) return;
    setCheckNowLoading(true);
    try {
      const resp = await fetch('/api/admin/homework/check-now', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${user.token}` },
      });
      const data = await resp.json();
      setCheckNowResult(resp.ok ? `Checked ${data.checked} submission(s).` : (data.error || 'Failed to run check.'));
      fetchAdminData();
    } catch (err: any) {
      setCheckNowResult(err.message);
    } finally {
      setCheckNowLoading(false);
    }
  };

  useEffect(() => {
    if (activeView === 'admin' && user?.email && ADMIN_EMAILS.includes(user.email)) {
      fetchAdminData();
    }
  }, [activeView]);

  // Silent counterpart to the "Check Pending Now" button (handleCheckHomeworkNow) -- same
  // endpoint, but doesn't touch checkNowLoading/checkNowResult, so it never pops up a loading
  // spinner or result message the admin didn't ask for.
  //
  // Real incident: the scheduled cron sweep (vercel.json) is configured to run every 10 minutes,
  // but that schedule turned out not to be reliably honored in production (submissions were
  // sitting fully unprocessed -- not even a failed attempt recorded -- for 3+ hours at a time,
  // while manually hitting the exact same check endpoint by hand worked instantly). Rather than
  // depend on that external scheduler at all, piggyback on the admin's own natural app usage
  // instead: every time the admin has the Homework Submissions view open, quietly sweep pending
  // submissions on an interval. The admin checks in on this page far more often through a normal
  // day than any cron schedule would fire anyway, and the underlying endpoint is already safe to
  // call repeatedly (concurrent batches, oldest-first, time-budgeted -- see processPendingHomework
  // in server.ts).
  useEffect(() => {
    if (!(activeView === 'admin' && user?.email && ADMIN_EMAILS.includes(user.email))) return;
    const silentSweep = () => {
      fetch('/api/admin/homework/check-now', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${user.token}` },
      }).then(async (resp) => {
        if (resp.ok) {
          const data = await resp.json().catch(() => null);
          if (data && data.checked > 0) fetchAdminData();
        }
      }).catch(() => {
        // Best-effort -- the next interval tick, or the scheduled cron, will try again.
      });
      // Same reasoning, for any Chapter Notes job left "processing" because the admin's tab
      // closed mid-generation -- see the pipeline comment in server.ts.
      fetch('/api/admin/chapter-notes/sweep', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${user.token}` },
      }).then(async (resp) => {
        if (resp.ok) {
          const data = await resp.json().catch(() => null);
          if (data && data.advanced > 0) fetchChapterNotesJobs();
        }
      }).catch(() => {});
    };
    silentSweep();
    const interval = setInterval(silentSweep, 3 * 60 * 1000);
    return () => clearInterval(interval);
  }, [activeView, user?.email]);

  // Homework assignments (posted by admin, visible to everyone logged in)
  const fetchAssignments = async () => {
    setAssignmentsLoading(true);
    try {
      const resp = await fetch('/api/homework/assignments', { headers: { 'Authorization': `Bearer ${user?.token}` } });
      const data = await resp.json();
      setAssignments(data.assignments || []);
    } catch (err) {
      // Silent — list simply stays empty on network failure.
    } finally {
      setAssignmentsLoading(false);
    }
  };

  // An assignment posted to "All" classes stores one generic deadline, but each class actually has
  // its own tuition-slot cutoff the next day (VIII 6:45pm, IX 5:45pm, X 4:45pm). For a student in a
  // specific class, compute the deadline that actually applies to them rather than trusting the
  // generic stored value; admins/exempt accounts (no fixed class) fall back to the stored value.
  const DEADLINE_TIME_BY_CLASS: Record<string, string> = { '8th': '18:45:00', '9th': '17:45:00', '10th': '16:45:00' };
  const getEffectiveDeadline = (a: { targetClass: string; assignedDate: string; deadline: string | null }): string | null => {
    if (!a.deadline) return null;
    if (a.targetClass === 'All' && (studentTrack === '8th' || studentTrack === '9th' || studentTrack === '10th')) {
      const time = DEADLINE_TIME_BY_CLASS[studentTrack];
      const next = new Date(`${a.assignedDate}T00:00:00+05:30`);
      next.setDate(next.getDate() + 1);
      const nextDateStr = next.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
      return new Date(`${nextDateStr}T${time}+05:30`).toISOString();
    }
    return a.deadline;
  };

  // The 10 most recent assignments for this student's class, regardless of whether the deadline
  // has passed (late submission/updates are allowed) -- used both for the upload picker (clicking
  // a row selects it) and for the "Homework Assigned" displays, so a student always sees the last
  // posted homework and its status instead of an empty list once its deadline has quietly expired.
  const recentAssignmentsForStudent = useMemo(() => {
    return assignments
      // Canadian-board students only ever see homework posted specifically for them: "All" is the
      // Indian-board classes' homework.
      .filter(a => isCanadianStudent ? a.targetClass === 'canadian' : (a.targetClass === 'All' || isClassExempt || a.targetClass === studentTrack))
      .sort((a, b) => new Date(b.assignedDate).getTime() - new Date(a.assignedDate).getTime())
      .slice(0, 10);
  }, [assignments, isClassExempt, studentTrack]);

  // Every question sheet ever posted for this student's class, newest first (the list above only shows the latest ten).
  const allAssignmentsForStudent = useMemo(() => {
    return assignments
      .filter(a => isCanadianStudent ? a.targetClass === 'canadian' : (a.targetClass === 'All' || isClassExempt || a.targetClass === studentTrack))
      .slice()
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [assignments, isClassExempt, studentTrack, isCanadianStudent]);

  const mySubmissionByAssignment = useMemo(() => {
    const map: Record<string, any> = {};
    for (const s of mySubmissions) { if (s.assignmentId) map[s.assignmentId] = s; }
    return map;
  }, [mySubmissions]);

  const formatAssignmentDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const d = new Date(`${dateStr}T00:00:00`);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  // Right-side badge for a homework row: the student's score once checked, "Checking..." while a
  // just-submitted file is still being graded, or "Pending" if nothing's been submitted at all.
  const homeworkStatusBadge = (a: any): { text: string; className: string } => {
    const sub = mySubmissionByAssignment[a.id];
    if (!sub) return { text: 'Pending', className: isLightMode ? 'bg-amber-100 text-amber-700' : 'bg-amber-500/10 text-amber-400' };
    if (sub.status === 'pending' && sub.fileProblem) return { text: 'Upload again', className: isLightMode ? 'bg-red-100 text-red-700' : 'bg-red-500/10 text-red-400' };
    if (sub.status === 'pending') return { text: 'Checking...', className: isLightMode ? 'bg-slate-200 text-slate-600' : 'bg-slate-800 text-slate-400' };
    if (typeof sub.aiScore === 'number') return { text: `Score: ${sub.aiScore}`, className: isLightMode ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-500/10 text-emerald-400' };
    return { text: 'Checked', className: isLightMode ? 'bg-cyan-100 text-cyan-700' : 'bg-cyan-500/10 text-cyan-400' };
  };

  const formatDeadline = (deadline?: string | null, targetClass?: string) => {
    if (!deadline) return null;
    // Canadian-board homework is due at a Windsor (Ontario) clock time, so show it in that time zone
    if (targetClass === 'canadian') {
      return new Date(deadline).toLocaleString('en-CA', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'America/Toronto' }) + ' (Windsor time)';
    }
    return new Date(deadline).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
  };

  // Every other timestamp readout in the app (submission times, forum post times, announcement
  // dates) previously used a bare `.toLocaleString()`/`.toLocaleDateString()` with no options,
  // which falls back to the BROWSER's own locale and timezone -- on a US-locale device that's
  // MM/DD/YYYY, not the DD/MM/YY Indian-school-familiar ordering, and the timezone isn't
  // guaranteed to be IST at all (it's whatever the viewing device is set to). These two build the
  // date/time parts explicitly via Intl.DateTimeFormat (rather than trusting a locale string's
  // exact punctuation/casing, which varies across browsers) so the output is always DD/MM/YY in
  // Asia/Kolkata time, regardless of the viewer's own device locale or timezone.
  const istDateTimeParts = (dateStr?: string | null) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return null;
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit', month: '2-digit', year: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: true,
    }).formatToParts(d);
    const get = (type: string) => parts.find(p => p.type === type)?.value || '';
    return { day: get('day'), month: get('month'), year: get('year'), hour: get('hour'), minute: get('minute'), dayPeriod: get('dayPeriod').toUpperCase() };
  };
  const formatDateIST = (dateStr?: string | null) => {
    const p = istDateTimeParts(dateStr);
    return p ? `${p.day}/${p.month}/${p.year}` : '';
  };
  const formatDateTimeIST = (dateStr?: string | null) => {
    const p = istDateTimeParts(dateStr);
    return p ? `${p.day}/${p.month}/${p.year}, ${p.hour}:${p.minute} ${p.dayPeriod}` : '';
  };

  // Announcements / Latest Updates (posted by admin, visible to everyone logged in)
  const fetchAnnouncements = async () => {
    setAnnouncementsLoading(true);
    try {
      const resp = await fetch('/api/announcements', { headers: { 'Authorization': `Bearer ${user?.token}` } });
      const data = await resp.json();
      setAnnouncements(data.announcements || []);
    } catch (err) {
      // Silent — list simply stays empty on network failure.
    } finally {
      setAnnouncementsLoading(false);
    }
  };

  // An update is written as a short first paragraph, then (after a blank line) the details. The lists show only the
  // short part; tapping an update opens the details.
  const [openUpdateId, setOpenUpdateId] = useState<string | null>(null);
  const updateParts = (message: string) => {
    const i = message.search(/\n\s*\n/);
    return i < 0 ? { summary: message.trim(), details: '' } : { summary: message.slice(0, i).trim(), details: message.slice(i).trim() };
  };
  const isNewUpdate = (createdAt: string) => Date.now() - new Date(createdAt).getTime() < 7 * 24 * 60 * 60 * 1000;

  const visibleAnnouncements = useMemo(() => {
    return announcements.filter(a => isCanadianStudent ? a.targetClass === 'canadian' : (a.targetClass === 'All' || isClassExempt || a.targetClass === studentTrack));
  }, [announcements, isClassExempt, studentTrack]);

  const handlePostAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !announceTitle.trim() || !announceMessage.trim()) return;
    setAnnounceUploading(true);
    setAnnounceError(null);
    setAnnounceSuccess(null);
    try {
      const resp = await fetch('/api/admin/announcements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ title: announceTitle, message: announceMessage, targetClass: announceTargetClass })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to post announcement.');
      setAnnounceSuccess('Update posted successfully.');
      setAnnounceTitle('');
      setAnnounceMessage('');
      setAnnounceTargetClass('All');
      fetchAnnouncements();
    } catch (err: any) {
      setAnnounceError(err.message);
    } finally {
      setAnnounceUploading(false);
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    if (!user) return;
    try {
      const resp = await fetch('/api/admin/announcements/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ id })
      });
      if (resp.ok) fetchAnnouncements();
    } catch (err) {
      // Silent
    }
  };

  const handleEditAssignmentClick = (a: any) => {
    setEditingAssignmentId(a.id);
    setAssignTitle(a.title || '');
    setAssignDescription(a.description || '');
    setAssignSubject(a.subject || '');
    setAssignTargetClass((a.targetClass || 'All') as any);
    setAssignAssignedDate(a.assignedDate || todayDateStr);
    setAssignError(null);
    setAssignSuccess(null);
    document.getElementById('assign-homework-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCancelEditAssignment = () => {
    setEditingAssignmentId(null);
    setAssignTitle('');
    setAssignDescription('');
    setAssignSubject('');
    setAssignTargetClass('All');
    setAssignAssignedDate(todayDateStr);
    setAssignError(null);
    setAssignSuccess(null);
  };

  const handleAssignHomework = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !assignTitle.trim()) return;
    setAssignUploading(true);
    setAssignError(null);
    setAssignSuccess(null);

    // Editing only ever touches title/description/subject/targetClass/assignedDate (and always
    // recomputes the deadline to match) -- the attached file, if any, is left exactly as posted.
    if (editingAssignmentId) {
      try {
        const resp = await fetch('/api/admin/homework/edit-assignment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
          body: JSON.stringify({
            id: editingAssignmentId,
            title: assignTitle,
            description: assignDescription,
            subject: assignSubject,
            targetClass: assignTargetClass,
            assignedDate: assignAssignedDate,
          }),
        });
        const data = await resp.json();
        if (!resp.ok) throw new Error(data.error || 'Failed to save the changes.');
        setAssignSuccess(`"${data.assignment?.title || assignTitle}" was updated -- homework checks and reports will use the corrected details immediately.`);
        handleCancelEditAssignment();
        fetchAssignments();
        fetchMissingReport();
      } catch (err: any) {
        setAssignError(err.message);
      } finally {
        setAssignUploading(false);
      }
      return;
    }

    setAssignUploadProgress(0);
    try {
      const formData = new FormData();
      formData.append('title', assignTitle);
      formData.append('description', assignDescription);
      formData.append('subject', assignSubject);
      formData.append('targetClass', assignTargetClass);
      formData.append('assignedDate', assignAssignedDate);
      if (assignMode === 'photos') {
        if (assignPhotoTempPaths.length > 0) formData.append('photoSessionId', assignSessionId);
      } else if (assignFile) {
        // Large question-sheet PDFs were failing when sent as one request (Vercel's serverless
        // body limit is ~4.5MB). Chunk it the same way student submissions are, so any file size
        // works regardless of the platform's per-request ceiling. Each chunk retries on its own if
        // the connection drops, and progress tracks bytes uploaded across the whole file.
        const CHUNK_SIZE = 3 * 1024 * 1024;
        const file = assignFile;
        const totalSize = file.size;
        let uploadedBytes = 0;
        let order = 0;
        for (let start = 0; start < file.size; start += CHUNK_SIZE) {
          const chunk = file.slice(start, start + CHUNK_SIZE);
          const chunkSize = chunk.size;
          const chunkForm = new FormData();
          chunkForm.append('sessionId', assignSessionId);
          chunkForm.append('order', String(order));
          chunkForm.append('chunk', chunk, 'chunk.part');
          const chunkResult = await uploadWithRetry({
            url: '/api/homework/upload-chunk',
            token: user.token,
            formData: chunkForm,
            onProgress: (fraction) => setAssignUploadProgress(Math.round(((uploadedBytes + fraction * chunkSize) / totalSize) * 100)),
          });
          if (!chunkResult.ok) throw new Error(chunkResult.data.error || 'Failed to upload part of the PDF. Please try again.');
          uploadedBytes += chunkSize;
          order += 1;
          setAssignUploadProgress(Math.round((uploadedBytes / totalSize) * 100));
        }
        formData.append('pdfSessionId', assignSessionId);
      }
      const result = await uploadWithRetry({ url: '/api/admin/homework/assign', token: user.token, formData });
      if (!result.ok) throw new Error(result.data.error || 'Failed to post homework assignment.');
      setAssignSuccess(`"${result.data.assignment?.title || assignTitle}" was posted successfully.`);
      setAssignTitle('');
      setAssignDescription('');
      setAssignSubject('');
      setAssignTargetClass('All');
      setAssignAssignedDate(todayDateStr);
      setAssignFile(null);
      setAssignPhotoTempPaths([]);
      setAssignSessionId(crypto.randomUUID());
      fetchAssignments();
      fetchMissingReport();
    } catch (err: any) {
      setAssignError(err.message);
    } finally {
      setAssignUploading(false);
      setAssignUploadProgress(0);
    }
  };

  // Admin uploads a submission on behalf of a student who called in unable to upload it
  // themselves -- same two-request pattern as the student's own upload (finalize, then a
  // separate check), reusing the existing admin reevaluate endpoint for the check step since it
  // already does exactly "run the AI check on this submission id, admin-authorized".
  const handleAdminHomeworkUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!adminUploadStudentEmail) { setAdminUploadError('Please choose a student.'); return; }
    if (!adminUploadAssignmentId) { setAdminUploadError('Please choose a homework.'); return; }
    if (adminUploadMode === 'photos' && adminUploadPhotoTempPaths.length === 0) return;
    if (adminUploadMode === 'pdf' && !adminUploadPdfFile) return;
    setAdminUploadUploading(true);
    setAdminUploadProgress(0);
    setAdminUploadError(null);
    try {
      let result: { ok: boolean; data: any };
      if (adminUploadMode === 'photos') {
        setAdminUploadProgress(100);
        result = await fetchJsonWithRetry({
          url: '/api/admin/homework/finalize-submission',
          timeoutMs: 110000,
          token: user.token,
          body: {
            studentEmail: adminUploadStudentEmail,
            sessionId: adminUploadSessionId,
            assignmentId: adminUploadAssignmentId,
            doNotMarkLate: adminUploadDoNotMarkLate,
          },
        });
      } else {
        const CHUNK_SIZE = 3 * 1024 * 1024;
        const file = adminUploadPdfFile as File;
        const totalSize = file.size;
        let uploadedBytes = 0;
        let order = 0;
        for (let start = 0; start < file.size; start += CHUNK_SIZE) {
          const chunk = file.slice(start, start + CHUNK_SIZE);
          const chunkSize = chunk.size;
          const chunkForm = new FormData();
          chunkForm.append('sessionId', adminUploadSessionId);
          chunkForm.append('order', String(order));
          chunkForm.append('chunk', chunk, 'chunk.part');
          const chunkResult = await uploadWithRetry({
            url: '/api/homework/upload-chunk',
            token: user.token,
            formData: chunkForm,
            onProgress: (fraction) => setAdminUploadProgress(Math.round(((uploadedBytes + fraction * chunkSize) / totalSize) * 100)),
          });
          if (!chunkResult.ok) throw new Error(chunkResult.data.error || 'Failed to upload part of the PDF. Please try again.');
          uploadedBytes += chunkSize;
          order += 1;
          setAdminUploadProgress(Math.round((uploadedBytes / totalSize) * 100));
        }
        result = await fetchJsonWithRetry({
          url: '/api/admin/homework/finalize-pdf-submission',
          timeoutMs: 110000,
          token: user.token,
          body: {
            studentEmail: adminUploadStudentEmail,
            sessionId: adminUploadSessionId,
            assignmentId: adminUploadAssignmentId,
            doNotMarkLate: adminUploadDoNotMarkLate,
          },
        });
      }
      if (!result.ok) throw new Error(result.data.error || 'Failed to upload homework.');
      const submissionId = result.data.submission?.id;

      setAdminUploadStudentEmail('');
      setAdminUploadAssignmentId('');
      setAdminUploadPhotoTempPaths([]);
      setAdminUploadSessionId(crypto.randomUUID());
      setAdminUploadPdfFile(null);
      setAdminUploadDoNotMarkLate(false);
      fetchAdminData();

      setUploadSuccessMessage("The student's homework has been uploaded successfully. It's being checked now -- the score will appear in Homework Submissions shortly.");
      setShowUploadSuccessModal(true);

      if (submissionId) {
        try {
          await fetch('/api/admin/homework/reevaluate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
            body: JSON.stringify({ submissionId }),
          });
        } catch {
          // Already told the admin the upload succeeded -- a failure here just means checking
          // will happen later via the cron sweep or a manual Reevaluate click.
        }
        fetchAdminData();
      }
    } catch (err: any) {
      setAdminUploadError(err.message);
    } finally {
      setAdminUploadUploading(false);
      setAdminUploadProgress(0);
    }
  };

  const handleDeleteAssignment = async (id: string) => {
    if (!user) return;
    setAdminActionMessage(null);
    try {
      const resp = await fetch('/api/admin/homework/delete-assignment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ id })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok) {
        setAdminActionMessage({ type: 'success', text: 'Assignment deleted.' });
        fetchAssignments();
        fetchMissingReport();
      } else {
        setAdminActionMessage({ type: 'error', text: data.error || 'Failed to delete the assignment.' });
      }
    } catch (err) {
      setAdminActionMessage({ type: 'error', text: 'Failed to delete the assignment -- check your connection and try again.' });
    }
  };

  const fetchMissingReport = async () => {
    if (!user) return;
    setMissingReportLoading(true);
    try {
      const resp = await fetch('/api/admin/homework/missing', { headers: { 'Authorization': `Bearer ${user.token}` } });
      const data = await resp.json();
      setMissingReport(data.report || []);
    } catch (err) {
      // Silent
    } finally {
      setMissingReportLoading(false);
    }
  };

  // Student homework fetch + upload
  const fetchMyHomework = async () => {
    if (!user) return;
    setHomeworkLoading(true);
    try {
      const resp = await fetch('/api/homework/mine', { headers: { 'Authorization': `Bearer ${user.token}` } });
      const data = await resp.json();
      const submissions = data.submissions || [];
      setMySubmissions(submissions);

      // Right after upload, a separate follow-up request runs the actual AI check (see the
      // upload handler below) -- but that request lives entirely in the browser tab that just
      // uploaded, so if the student closes the tab, switches apps, or loses connection in the
      // moments right after seeing "uploaded successfully" (extremely common -- most people don't
      // wait around once they see a success message, and mobile browsers aggressively suspend
      // background tabs), that follow-up call dies mid-flight and the submission is stuck
      // "pending" with nothing to retry it except the cron sweep. Rather than depend on that one
      // narrow window, opportunistically retry any of the student's own submissions still pending
      // every time they simply open the app -- cheap (the server-side endpoint no-ops if a
      // submission isn't actually pending anymore, so this is safe to fire on every visit) and
      // means a stuck submission gets a real chance to recover the very next time the student
      // looks at the app for any reason, not just once right after the original upload.
      const stillPending = submissions.filter((s: any) => s.status === 'pending' && s.id);
      for (const s of stillPending) {
        fetch('/api/homework/check-mine', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
          body: JSON.stringify({ submissionId: s.id }),
        }).catch(() => {
          // Best-effort -- the next app open (or the cron sweep) will try again.
        });
      }
    } catch (err) {
      // Silent — history list simply stays empty on network failure.
    } finally {
      setHomeworkLoading(false);
    }
  };

  useEffect(() => {
    if (activeView === 'homework' && user) {
      fetchMyHomework();
      fetchAssignments();
    }
    if (activeView === 'hub' && user && user.studentType !== 'online') {
      fetchMyHomework();
    }
    if ((activeView === 'hub' || activeView === 'latestNews') && user) {
      fetchAssignments();
      fetchAnnouncements();
    }
    if (activeView === 'admin' && user?.email && ADMIN_EMAILS.includes(user.email)) {
      fetchAssignments();
      fetchAnnouncements();
      fetchMissingReport();
      fetchForumPending();
      fetchChapterNotesJobs();
    }
    if (activeView === 'profile' && user) {
      setProfileName(user.name || '');
      setProfileDob(user.dateOfBirth || '');
      setProfileBio(user.bio || '');
      setProfileFavSubject(user.favoriteSubject || '');
      setProfileHobbies(user.hobbies || '');
      setProfileError(null);
      setProfileSuccess(null);
    }
    if (activeView === 'forum' && user) {
      setForumActiveThreadId(null);
      setForumThreadDetail(null);
      setForumReplies([]);
      setShowNewThreadForm(false);
      fetchForumThreads();
    }
  }, [activeView, user]);

  // Starts a deliberately fresh photo session (switching upload mode, or right after a successful
  // submit) -- always paired with resetting the sessionStorage record too, so the recovery effect
  // above doesn't resurrect an intentionally-abandoned session on the next reload.
  const startNewHomeworkSession = () => {
    const id = crypto.randomUUID();
    setHomeworkSessionId(id);
    try {
      if (user?.email) sessionStorage.setItem('hw-photo-session', JSON.stringify({ email: user.email, id }));
    } catch {}
  };

  // A PDF over the storage limit used to upload to the very end and only then fail with "file too
  // large" (students with 50-180MB scanner-app PDFs just gave up). Big PDFs are now shrunk right
  // here, before upload, by re-rendering each page as a lighter image.
  const handleHomeworkPdfPicked = async (file: File | null) => {
    setHomeworkError(null);
    setHomeworkPdfFile(null);
    if (!file) return;
    // Look at the file itself, not its name: a zip folder or some other file can be chosen here by mistake and could never be read.
    // (A zip of photos is converted by the server, so it is let through.)
    try {
      const head = new Uint8Array(await file.slice(0, 1024).arrayBuffer());
      const text = String.fromCharCode(...head);
      const isZip = head[0] === 0x50 && head[1] === 0x4b;
      if (!text.includes('%PDF-') && !isZip) {
        setHomeworkError('This file is not a PDF. Please choose a PDF, or use "Add photos" and add a picture of each page.');
        return;
      }
    } catch { /* if the file cannot even be peeked at, let the upload report the problem */ }
    if (file.size <= PDF_SHRINK_THRESHOLD_BYTES) { setHomeworkPdfFile(file); return; }
    const mb = Math.round(file.size / (1024 * 1024));
    setHomeworkPdfPrep(`Your PDF is large (${mb} MB). Reducing its size so it can upload -- please wait and keep this screen open...`);
    try {
      const small = await shrinkPdf(file, (done, total) => setHomeworkPdfPrep(`Your PDF is large (${mb} MB). Reducing its size: page ${Math.min(done + 1, total)} of ${total}...`));
      if (small.size > PDF_MAX_UPLOAD_BYTES) throw new Error('still too large');
      setHomeworkPdfFile(small);
    } catch {
      setHomeworkError('This PDF is too large and could not be reduced automatically. Please scan at a lower quality, or add photos of the pages instead.');
    } finally {
      setHomeworkPdfPrep(null);
    }
  };

  const handleHomeworkUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (homeworkMode === 'photos' && homeworkPhotoTempPaths.length === 0) return;
    if (homeworkMode === 'pdf' && !homeworkPdfFile) return;
    setHomeworkUploading(true);
    setHomeworkUploadProgress(0);
    setHomeworkError(null);
    try {
      let result: { ok: boolean; data: any };
      if (homeworkMode === 'photos') {
        // Every photo in homeworkPhotoTempPaths already finished uploading individually (via
        // PhotoUploader) -- this call carries no file data at all, just tells the server which
        // already-uploaded session to merge and finalize into the submission.
        setHomeworkUploadProgress(100);
        result = await fetchJsonWithRetry({
          url: '/api/homework/finalize-submission',
          timeoutMs: 110000,
          token: user.token,
          body: {
            sessionId: homeworkSessionId,
            subject: homeworkSubject,
            assignmentId: selectedAssignmentId || undefined,
            // How many photos this screen shows as uploaded -- the server refuses to build the PDF
            // if fewer than this actually reached it, instead of silently submitting fewer pages.
            expectedPhotoCount: homeworkPhotoTempPaths.length,
          },
        });
      } else {
        // Large PDFs (a full scanned notebook can easily be 4-5MB+) were failing when sent as one
        // request -- Vercel's serverless functions cap request bodies at ~4.5MB, well below what a
        // single scan can reach. Splitting into small chunks keeps every individual request tiny,
        // regardless of the total file size; the server reassembles them before checking. Each
        // chunk upload retries on its own if the connection drops, and overall progress is the
        // bytes-uploaded-so-far fraction of the whole file, not just "chunk N of M".
        const CHUNK_SIZE = 3 * 1024 * 1024;
        const file = homeworkPdfFile as File;
        const totalSize = file.size;
        let uploadedBytes = 0;
        let order = 0;
        for (let start = 0; start < file.size; start += CHUNK_SIZE) {
          const chunk = file.slice(start, start + CHUNK_SIZE);
          const chunkSize = chunk.size;
          const chunkForm = new FormData();
          chunkForm.append('sessionId', homeworkSessionId);
          chunkForm.append('order', String(order));
          chunkForm.append('chunk', chunk, 'chunk.part');
          const chunkResult = await uploadWithRetry({
            url: '/api/homework/upload-chunk',
            token: user.token,
            formData: chunkForm,
            onProgress: (fraction) => setHomeworkUploadProgress(Math.round(((uploadedBytes + fraction * chunkSize) / totalSize) * 100)),
          });
          if (!chunkResult.ok) throw new Error(chunkResult.data.error || 'Failed to upload part of the PDF. Please try again.');
          uploadedBytes += chunkSize;
          order += 1;
          setHomeworkUploadProgress(Math.round((uploadedBytes / totalSize) * 100));
        }
        result = await fetchJsonWithRetry({
          url: '/api/homework/finalize-pdf-submission',
          timeoutMs: 110000,
          token: user.token,
          body: {
            sessionId: homeworkSessionId,
            subject: homeworkSubject,
            assignmentId: selectedAssignmentId || undefined,
          },
        });
      }
      if (!result.ok) throw new Error(result.data.error || 'Failed to upload homework.');
      const submissionId = result.data.submission?.id;
      setHomeworkPhotoTempPaths([]);
      startNewHomeworkSession();
      setHomeworkPdfFile(null);
      setHomeworkSubject('');
      setSelectedAssignmentId('');
      fetchMyHomework();

      // A pop-up here, right when the file is confirmed saved, is unmissable in a way an inline
      // line of text was not -- several students reported uploading successfully but not
      // realizing it, because the confirmation was easy to scroll past or miss.
      setUploadSuccessMessage(`Your homework has been uploaded successfully${typeof result.data.pageCount === 'number' ? ` (${result.data.pageCount} page${result.data.pageCount === 1 ? '' : 's'} received)` : ''}. It's being checked now -- your score will appear in "Your Submissions" shortly. If the page count is lower than the pages you wrote, tap Improve Score and send the missing pages.`);
      setShowUploadSuccessModal(true);

      // The file itself is already safely saved at this point -- the AI check runs as its own
      // separate request (rather than being part of the finalize call above) so it gets a full,
      // uncontended time budget instead of sharing one with the upload/merge work that just
      // finished. If this second request fails or times out, the submission still exists and
      // stays "pending" -- the daily cron sweep or an admin "Reevaluate" click will pick it up,
      // so a problem here should never look like the submission itself failed.
      if (submissionId) {
        try {
          await fetchJsonWithRetry({
            url: '/api/homework/check-mine',
            token: user.token,
            body: { submissionId, priorMissingQuestions: result.data.priorMissingQuestions ?? null },
          });
        } catch {
          // Already told the student their upload succeeded above -- a failure here just means
          // checking will happen later via the cron sweep or an admin's Reevaluate click.
        }
        fetchMyHomework();
      }
    } catch (err: any) {
      setHomeworkError(err.message);
      setShowUploadErrorModal(true);
    } finally {
      setHomeworkUploading(false);
      setHomeworkUploadProgress(0);
    }
  };

  // Pre-fills the upload form with a low-scoring submission's assignment so the student can add
  // corrected/missing pages -- the backend already scopes re-checking to just what was previously
  // marked missing, so this naturally raises the score rather than grading everything from scratch.
  const handleResubmitClick = (sub: any) => {
    if (!sub.assignmentId) return;
    setSelectedAssignmentId(sub.assignmentId);
    setHomeworkSubject(sub.subject || '');
    setHomeworkMode('photos');
    setHomeworkError(null);
    document.getElementById('homework-upload-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleApproveUser = async (email: string) => {
    if (!user) return;
    setAdminActionMessage(null);
    try {
      const resp = await fetch('/api/admin/approve-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ email })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok) {
        setAdminActionMessage({ type: 'success', text: `Approved ${email}.` });
        fetchAdminData();
      } else {
        setAdminActionMessage({ type: 'error', text: data.error || `Failed to approve ${email}.` });
      }
    } catch (e) {
      setAdminActionMessage({ type: 'error', text: `Failed to approve ${email} -- check your connection and try again.` });
    }
  };

  const handleRejectUser = async (email: string) => {
    if (!user) return;
    setAdminActionMessage(null);
    try {
      const resp = await fetch('/api/admin/reject-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ email })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok) {
        setAdminActionMessage({ type: 'success', text: `Rejected ${email}.` });
        fetchAdminData();
      } else {
        setAdminActionMessage({ type: 'error', text: data.error || `Failed to reject ${email}.` });
      }
    } catch (e) {
      setAdminActionMessage({ type: 'error', text: `Failed to reject ${email} -- check your connection and try again.` });
    }
  };

  const fetchChapterNotesJobs = async () => {
    if (!user) return;
    try {
      const resp = await fetch('/api/admin/chapter-notes/list', { headers: { 'Authorization': `Bearer ${user.token}` } });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.jobs) setChapterNotesJobs(data.jobs);
    } catch {
      // best-effort -- the admin can just reopen the panel
    }
  };

  // Drives one job's pipeline to completion from this tab, one /advance call at a time (never
  // fire-and-forget -- see the server-side comment on why). Capped so a stuck job can't loop
  // forever in one tab session; if the tab closes mid-way, the silent sweep effect below picks it
  // back up on the admin's next visit.
  const driveChapterNotesJob = async (jobId: string) => {
    if (!user) return;
    setCnAdvancingIds(prev => new Set(prev).add(jobId));
    try {
      for (let i = 0; i < 40; i++) {
        const resp = await fetch('/api/admin/chapter-notes/advance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
          body: JSON.stringify({ jobId }),
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok || !data.job) break;
        setChapterNotesJobs(prev => prev.map(j => j.id === jobId ? data.job : j));
        if (data.job.status !== 'processing') break;
      }
    } catch {
      // best-effort -- the silent sweep below will retry later
    } finally {
      setCnAdvancingIds(prev => { const next = new Set(prev); next.delete(jobId); return next; });
    }
  };

  const handleCreateChapterNotesJob = async () => {
    if (!user || !cnNcertFile || !cnChapterName.trim()) return;
    setCnSubmitting(true);
    setCnMessage(null);
    try {
      const fd = new FormData();
      fd.append('targetClass', cnClass);
      fd.append('subject', cnSubject);
      fd.append('chapterName', cnChapterName.trim());
      fd.append('remarks', cnRemarks.trim());
      fd.append('ncertPdf', cnNcertFile);
      cnSupportFiles.forEach(f => fd.append('supportingFiles', f));
      const resp = await fetch('/api/admin/chapter-notes/create', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${user.token}` },
        body: fd,
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.job) {
        setChapterNotesJobs(prev => [data.job, ...prev]);
        setCnMessage({ type: 'success', text: `Working on it in the background -- you'll get an email at ${user.email} once "${data.job.chapterName}" is ready for your review.` });
        setCnChapterName('');
        setCnRemarks('');
        setCnNcertFile(null);
        setCnSupportFiles([]);
        driveChapterNotesJob(data.job.id);
      } else {
        setCnMessage({ type: 'error', text: data.error || 'Could not start the job.' });
      }
    } catch {
      setCnMessage({ type: 'error', text: 'Could not start the job -- check your connection and try again.' });
    } finally {
      setCnSubmitting(false);
    }
  };

  const handleApproveChapterNotes = async (jobId: string) => {
    if (!user) return;
    const resp = await fetch('/api/admin/chapter-notes/approve', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` }, body: JSON.stringify({ jobId }) });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok && data.job) setChapterNotesJobs(prev => prev.map(j => j.id === jobId ? data.job : j));
  };

  const handleRejectChapterNotes = async (jobId: string) => {
    if (!user) return;
    const resp = await fetch('/api/admin/chapter-notes/reject', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` }, body: JSON.stringify({ jobId }) });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok && data.job) setChapterNotesJobs(prev => prev.map(j => j.id === jobId ? data.job : j));
  };

  const handleRequestChapterNotesCorrection = async (jobId: string) => {
    if (!user) return;
    const text = (cnCorrectionDrafts[jobId] || '').trim();
    if (!text) return;
    const resp = await fetch('/api/admin/chapter-notes/request-correction', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` }, body: JSON.stringify({ jobId, correctionText: text }) });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok && data.job) {
      setChapterNotesJobs(prev => prev.map(j => j.id === jobId ? data.job : j));
      setCnCorrectionDrafts(prev => ({ ...prev, [jobId]: '' }));
      driveChapterNotesJob(jobId);
    }
  };

  const handleResetDevices = async (email: string) => {
    if (!user) return;
    setAdminActionMessage(null);
    try {
      const resp = await fetch('/api/admin/reset-devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ email })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok) {
        setAdminActionMessage({ type: 'success', text: `Cleared registered devices for ${email}.` });
        fetchAdminData();
      } else {
        setAdminActionMessage({ type: 'error', text: data.error || `Failed to reset devices for ${email}.` });
      }
    } catch (e) {
      setAdminActionMessage({ type: 'error', text: `Failed to reset devices for ${email} -- check your connection and try again.` });
    }
  };

  const handleCreateInviteCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      const resp = await fetch('/api/admin/create-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ studentName: newStudentName })
      });
      if (resp.ok) {
        setNewStudentName('');
        fetchAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteInviteCode = async (code: string) => {
    if (!user) return;
    try {
      const resp = await fetch('/api/admin/delete-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${user.token}` },
        body: JSON.stringify({ code })
      });
      if (resp.ok) {
        fetchAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };
  const [preparingFor, setPreparingFor] = useState<'8th' | '9th' | '10th' | '11th' | '12th'>('10th');
  // Class X now has two subjects (Physics/Optics and Chemistry) for Solve NCERT, Question Bank,
  // and Self Assessment -- this tracks which one is currently active, alongside `preparingFor`.
  const [qbSubject, setQbSubject] = useState<'physics' | 'chemistry' | 'biology' | 'maths' | 'science' | 'foundations'>('physics');
  // Class X Biology now has two chapters -- this tracks which one is active whenever qbSubject === 'biology'.
  const [physicsChapter9, setPhysicsChapter9] = useState<'motion' | 'forces' | 'energy' | 'sound'>('motion');
  const [bioChapter10, setBioChapter10] = useState<'life-processes' | 'control-coordination' | 'reproduction' | 'heredity' | 'environment'>('life-processes');
  const [chemChapter10, setChemChapter10] = useState<'reactions' | 'carbon' | 'acids' | 'metals'>('reactions');
  // Class X Physics has two chapters (Light, Electricity) -- tracked whenever preparingFor === '10th' && qbSubject === 'physics'.
  const [physicsChapter10, setPhysicsChapter10] = useState<'light' | 'electricity' | 'magnetic'>('light');
  const [bioChapter9, setBioChapter9] = useState<'cell' | 'tissues' | 'diversity' | 'reproduction'>('cell');
  // Class IX Chemistry has two chapters (Journey Inside the Atom, Atomic Foundations of Matter).
  const [chemChapter9, setChemChapter9] = useState<'atom' | 'bond'>('atom');
  // Class 8 Maths now has two chapters -- this tracks which one is active whenever qbSubject === 'maths'.
  const [mathsChapter8, setMathsChapter8] = useState<'quadrilaterals' | 'square-and-cube' | 'fractions' | 'baudhayana' | 'area' | 'themes' | 'tales' | 'powerplay'>('quadrilaterals');
  // Class 9 Maths has two chapters (Circles, Propositions and their Converses) -- tracked whenever preparingFor === '9th' && qbSubject === 'maths'.
  const [mathsChapter9, setMathsChapter9] = useState<'circles' | 'propositions' | 'linear' | 'algorithms' | 'quadrilaterals' | 'combine'>('circles');
  // Class 8 Science now has five chapters -- this tracks which one is active whenever qbSubject === 'science'.
  const [scienceChapter8, setScienceChapter8] = useState<'investigative-world' | 'invisible-living-world' | 'health' | 'matter' | 'elements-compounds' | 'harmony' | 'solutions' | 'emheat' | 'forces'>('investigative-world');
  // "Electricity: Magnetic and Heating Effects" has notes only so far (no question bank, solved NCERT or self assessment yet), so leaving the
  // notes screen puts the chapter selection back on the first chapter; otherwise those screens would show another chapter's questions.
  useEffect(() => { if (scienceChapter8 === 'emheat' && activeView !== 'scienceNotes8') setScienceChapter8('investigative-world'); }, [activeView, scienceChapter8]);

  // "Start Studying" subject picker: which class the picker is showing subjects for. Locked
  // students always see their own registered class; exempt (admin/test) accounts pick one first.
  const [studyingClass, setStudyingClass] = useState<'8th' | '9th' | '10th' | null>(null);
  // Which subject on the Start Studying page just showed the "coming soon" message, if any.
  const [underConstructionSubject, setUnderConstructionSubject] = useState<string | null>(null);

  // Which (class, subject) combinations have real notes built already -- everything else shows
  // an "under construction" message instead of navigating away.
  const SUBJECT_AVAILABILITY: Record<'8th' | '9th' | '10th', Record<'Maths' | 'Science' | 'Physics' | 'Chemistry' | 'Biology', boolean>> = {
    '8th': { Maths: true, Science: true, Physics: true, Chemistry: false, Biology: false },
    '9th': { Maths: true, Science: false, Physics: true, Chemistry: true, Biology: true },
    '10th': { Maths: true, Science: false, Physics: true, Chemistry: true, Biology: true },
  };

  const openSubject = (cls: '8th' | '9th' | '10th', subject: 'Maths' | 'Science' | 'Physics' | 'Chemistry' | 'Biology') => {
    if (!SUBJECT_AVAILABILITY[cls][subject]) {
      setUnderConstructionSubject(subject);
      return;
    }
    setUnderConstructionSubject(null);
    setPreparingFor(cls);
    if (subject === 'Physics' && cls === '9th') { setQbSubject('physics'); changeView('physicsNotes9'); }
    else if (subject === 'Maths' && cls === '9th') { setQbSubject('maths'); changeView('mathsNotes9'); }
    else if (subject === 'Maths' && cls === '8th') { setQbSubject('maths'); changeView('mathsNotes8'); }
    else if (subject === 'Maths' && cls === '10th') { setQbSubject('maths'); changeView('mathsNotes10'); }
    else if (subject === 'Science' && cls === '8th') { setQbSubject('science'); changeView('scienceNotes8'); }
    else if (subject === 'Biology' && cls === '10th') { setQbSubject('biology'); changeView('bioNotes10'); }
    else if (subject === 'Physics') { if (cls === '10th') setQbSubject('physics'); changeView('learn'); }
    else if (subject === 'Chemistry' && cls === '9th') { setQbSubject('chemistry'); changeView('chemNotes9'); }
    else if (subject === 'Chemistry') changeView('chemNotes');
    else if (subject === 'Biology') { setQbSubject('biology'); changeView('bioNotes'); }
  };

  const SUBJECT_CARDS: { id: 'Maths' | 'Science' | 'Physics' | 'Chemistry' | 'Biology'; icon: React.ElementType; color: string }[] = [
    { id: 'Maths', icon: Calculator, color: 'from-violet-500/20 to-purple-600/20 border-violet-400 text-violet-400' },
    { id: 'Science', icon: Microscope, color: 'from-amber-500/20 to-orange-600/20 border-amber-400 text-amber-400' },
    { id: 'Physics', icon: Zap, color: 'from-cyan-500/20 to-blue-600/20 border-cyan-400 text-cyan-400' },
    { id: 'Chemistry', icon: FlaskConical, color: 'from-emerald-500/20 to-teal-600/20 border-emerald-400 text-emerald-400' },
    { id: 'Biology', icon: Dna, color: 'from-green-500/20 to-lime-600/20 border-green-400 text-green-400' },
  ];

  // For online (self-study) students, the home page shows their class's subjects directly --
  // no homework boxes, since homework is only assigned to offline (regular class) students.
  const onlineHomeClass: '8th' | '9th' | '10th' | null =
    studentTrack === '8th' || studentTrack === '9th' || studentTrack === '10th' ? studentTrack : null;

  // Whenever a non-exempt student logs in, default their content track to their own registered
  // class instead of the hardcoded '10th' default -- this only sets the default; class-locked nav
  // below prevents them from ever switching it to another class.
  useEffect(() => {
    if (!isClassExempt && studentTrack && studentTrack !== 'unavailable') {
      setPreparingFor(studentTrack);
    }
  }, [user]);
  const [selectedSubject, setSelectedSubject] = useState<'Math' | 'Science' | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<'Light' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNCERTQuestionId, setSelectedNCERTQuestionId] = useState<number | null>(null);
  const [qbankCategory, setQbankCategory] = useState<'quiz' | 'assertion' | 'veryshort' | 'short' | 'long' | 'competency'>('quiz');
  const [qbankSelectedAnswers, setQbankSelectedAnswers] = useState<Set<string>>(new Set());
  const [qbankMcqSelections, setQbankMcqSelections] = useState<Record<string, number>>({});
  const [qbankMcqRevealed, setQbankMcqRevealed] = useState<Set<string>>(new Set());

  // Class X Acids, Bases and Salts and Metals and Non-metals have four-mark long questions; every other chapter has five-mark ones.
  const longMarks = (preparingFor === '10th' && qbSubject === 'chemistry' && (chemChapter10 === 'acids' || chemChapter10 === 'metals')) || (preparingFor === '10th' && qbSubject === 'biology' && bioChapter10 === 'environment') ? 4 : 5;

  // The question banks for a class are downloaded the first time one of the three screens that show
  // them is opened (not at log-in). Until then the lists are empty and those screens show a loading note.
  const bankParams = useMemo(() => ({ preparingFor, qbSubject, physicsChapter9, physicsChapter10, bioChapter9, bioChapter10, chemChapter10, chemChapter9, mathsChapter8, mathsChapter9, scienceChapter8 }), [preparingFor, qbSubject, physicsChapter9, physicsChapter10, bioChapter9, bioChapter10, chemChapter10, chemChapter9, mathsChapter8, mathsChapter9, scienceChapter8]);
  const needsBank = activeView === 'ncert' || activeView === 'qbank' || activeView === 'assessment';
  const [bankVersion, setBankVersion] = useState(0);
  useEffect(() => {
    if (!needsBank || peekBank(bankParams)) return;
    let cancelled = false;
    loadBank(bankParams).then(() => { if (!cancelled) setBankVersion((v) => v + 1); }).catch(() => {});
    return () => { cancelled = true; };
  }, [needsBank, bankParams]);
  const loadedBank = useMemo(() => (needsBank ? peekBank(bankParams) : null), [needsBank, bankParams, bankVersion]);
  const bankReady = loadedBank !== null;
  const activeQuestions: Bank = loadedBank ? loadedBank.bank : EMPTY_BANK;
  const selfAssessmentQuestions: any[] = loadedBank ? loadedBank.self : EMPTY_LIST;

  const [opticsType, setOpticsType] = useState<OpticsType>('concave-mirror');
  const [group, setGroup] = useState<'mirror' | 'lens'>('mirror');
  const [focalLength, setFocalLength] = useState(100);
  const [objectDist, setObjectDist] = useState(250);
  const [objectHeight, setObjectHeight] = useState(100);
  const [activeRays, setActiveRays] = useState<Set<1 | 2 | 3 | 4>>(new Set([1, 2, 3, 4]));
  const [aperture, setAperture] = useState(150);   // half-height in canvas units (50–220)
  const [hideObject, setHideObject] = useState(false);
  const [objectType, setObjectType] = useState<'arrow' | 'point'>('arrow');
  const [ray1Angle, setRay1Angle] = useState(15);
  const [ray2Angle, setRay2Angle] = useState(-15);
  const [ray3Angle, setRay3Angle] = useState(-15);
  const [ray4Angle, setRay4Angle] = useState(-15);
  const [isLandscapeModeActive, setIsLandscapeModeActive] = useState(false);
  const [isRotated, setIsRotated] = useState(false);
  const [simTab, setSimTab] = useState<'controls' | 'cases' | 'analysis'>('controls');

  const config = useMemo(() => ({
    type: opticsType,
    focalLength,
    objectDist,
    objectHeight: objectType === 'point' ? 0 : objectHeight
  }), [opticsType, focalLength, objectDist, objectHeight, objectType]);
  const result = useMemo(() => computeImage(config), [config]);

  const desc = getImageDescription(opticsType, result);
  const posNote = getPositionNote(opticsType, result, focalLength, objectDist);
  const mag = result.atInfinity ? '∞' : Math.abs(result.m).toFixed(2) + '×';

  const getRayLabel = (n: number) => {
    if (opticsType === 'plane-mirror') {
      if (n === 1) return { short: 'Parallel Ray', desc: 'Parallel to axis → reflects back parallel', color: '#f87171' };
      if (n === 2) return { short: 'P-Ray (At Pole P)', desc: 'Incident on Pole P → reflects symmetrically', color: '#4ade80' };
      if (n === 3) return { short: 'Custom Angle Ray', desc: 'Custom angle incidence ray', color: '#facc15' };
      return null;
    }
    return RAY_LABELS[group][n];
  };

  function toggleRay(n: 1 | 2 | 3 | 4) {
    setActiveRays(prev => {
      const next = new Set(prev);
      if (next.has(n)) {
        next.delete(n);
      } else {
        next.add(n);
      }
      return next;
    });
  }

  function switchGroup(g: 'mirror' | 'lens') {
    setGroup(g);
    setOpticsType(g === 'mirror' ? 'concave-mirror' : 'convex-lens');
    setFocalLength(100);
    setObjectDist(250);
    setObjectHeight(100);
    setActiveRays(new Set([1, 2, 3, 4]));
    setAperture(150);
    setHideObject(false);
  }

  function switchType(t: OpticsType) {
    setOpticsType(t);
  }

  function applyCase(c: QuickCase) {
    setObjectDist(c.u);
    setFocalLength(c.f);
    setHideObject(c.hideObject ?? false);
  }

  const cases = CASES[opticsType];
  const isMirror = group === 'mirror';

  // Check if print query parameter is present (e.g., ?print=10th) to render standalone clean Print PDF page
  const printParam = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('print') : null;
  if (printParam) {
    return <PrintView grade={printParam} />;
  }

  if (!user && !showAuthForm) {
    return (
      <LandingPage
        isLightMode={isLightMode}
        onToggleTheme={() => setIsLightMode(!isLightMode)}
        onLogin={() => { setAuthTab('login'); setAuthError(null); setAuthSuccess(null); setShowAuthForm(true); }}
        onRegister={() => { setAuthTab('register'); setAuthError(null); setAuthSuccess(null); setShowAuthForm(true); }}
      />
    );
  }

  if (!user) {
    return (
      <>
      <div className={`cl-aurora flex flex-col lg:flex-row items-center justify-center lg:gap-20 min-h-screen p-4 sm:p-8 font-sans select-none relative overflow-y-auto ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'}`}>
        <div className="absolute top-0 inset-x-0 z-20"><DiwaliStrip /></div>
        <div className="cl-grid-bg absolute inset-0 pointer-events-none" />

        {/* Information panel: advantages of logging in, or of registering plus the two ways to join */}
        <AuthSidePanel tab={authTab} isLightMode={isLightMode} onSwitch={(t) => { setAuthTab(t); setAuthError(null); setAuthSuccess(null); }} />
        <AuthMobileInfo tab={authTab} isLightMode={isLightMode} onSwitch={(t) => { setAuthTab(t); setAuthError(null); setAuthSuccess(null); }} />

        <div className={`cl-card w-full max-w-md p-6 sm:p-8 relative z-10 space-y-6 shrink-0 cl-view-in ${isLightMode ? 'bg-white/95' : ''}`}>

          <button type="button" onClick={() => setShowAuthForm(false)} className={`text-[11px] font-bold cursor-pointer ${isLightMode ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-slate-200'}`}>&larr; Back to home page</button>

          {/* Logo & Headline */}
          <div className="text-center space-y-2">
            <img src="/favicon.svg" alt="" className="inline-block w-12 h-12 rounded-xl shadow-md shadow-cyan-500/10" />
            <h1 className={`text-2xl font-black tracking-tight ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Conceptual Learning Online</h1>
            <p className="text-[11px] text-cyan-400 font-semibold tracking-wide">
              Online and offline Maths and Science guidance.
            </p>
          </div>

          {/* Tab Selection */}
          <div className={`flex p-1 rounded-xl border ${isLightMode ? 'bg-slate-100 border-slate-200' : 'bg-slate-950 border-slate-800'}`}>
            {(['login', 'register'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setAuthTab(tab);
                  setAuthError(null);
                  setAuthSuccess(null);
                }}
                className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  authTab === tab
                    ? 'bg-cyan-500 text-slate-950 font-black shadow'
                    : isLightMode ? 'text-slate-500 hover:text-slate-700' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab === 'login' ? 'Log In' : 'Register'}
              </button>
            ))}
          </div>

          {/* Feedback Messages */}
          {authError && (
            <div className="p-3.5 bg-red-500/10 border border-red-500/25 rounded-xl text-xs text-red-400 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Authentication Issue</span>
              </div>
              <p className="text-[11px] leading-relaxed opacity-95">{authError}</p>
            </div>
          )}

          {authSuccess && (
            <div className="p-3.5 bg-green-500/10 border border-green-500/25 rounded-xl text-xs text-green-400 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Request Confirmed</span>
              </div>
              <p className="text-[11px] leading-relaxed opacity-95">{authSuccess}</p>
            </div>
          )}

          {/* FORM CONTENT */}
          {authTab === 'login' && (
            <>
              <div className="flex justify-center py-1">
                <div id="google-signin-button" />
              </div>
              <div className="flex items-center gap-3 py-1">
                <div className={`flex-1 h-px ${isLightMode ? 'bg-slate-200' : 'bg-slate-800'}`} />
                <span className={`text-[10px] font-black uppercase tracking-wider ${isLightMode ? 'text-slate-400' : 'text-slate-600'}`}>Or</span>
                <div className={`flex-1 h-px ${isLightMode ? 'bg-slate-200' : 'bg-slate-800'}`} />
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Email Address</label>
                <div className="relative">
                  <span className={`absolute inset-y-0 left-0 pl-3 flex items-center ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="student@example.com"
                    required
                    className={`w-full border rounded-xl py-2.5 pl-9 pr-4 text-xs focus:outline-none focus:border-cyan-500 transition-colors ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Password</label>
                <div className="relative">
                  <span className={`absolute inset-y-0 left-0 pl-3 flex items-center ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className={`w-full border rounded-xl py-2.5 pl-9 pr-10 text-xs focus:outline-none focus:border-cyan-500 transition-colors ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className={`absolute inset-y-0 right-0 pr-3 flex items-center hover:text-cyan-400 sm:cursor-pointer select-none ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}
                    title={showLoginPassword ? "Hide Password" : "Show Password"}
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => { setShowForgotPassword(true); setForgotPasswordStep('request'); setForgotPasswordEmail(loginEmail); setForgotPasswordError(null); setForgotPasswordSuccess(null); }}
                  className={`text-[10px] font-bold cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}
                >
                  Forgot password?
                </button>
              </div>

              {/* Keep Me Logged In Checkbox */}
              <div className="flex items-center gap-2 py-1 select-none">
                <input
                  type="checkbox"
                  id="keep-logged-in"
                  checked={keepLoggedIn}
                  onChange={(e) => setKeepLoggedIn(e.target.checked)}
                  className={`w-4 h-4 rounded text-cyan-500 focus:ring-0 focus:ring-offset-0 cursor-pointer accent-cyan-500 ${isLightMode ? 'border-slate-300 bg-white' : 'border-slate-800 bg-slate-950'}`}
                />
                <label htmlFor="keep-logged-in" className={`text-xs font-semibold cursor-pointer ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                  Keep me logged in the app
                </label>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-cyan-500 text-slate-950 font-black text-xs uppercase tracking-wider py-3 rounded-xl hover:bg-cyan-400 cursor-pointer transition active:scale-98 flex items-center justify-center gap-1.5 shadow"
              >
                {authLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : 'Sign In To Portal'}
                <ChevronRight className="w-4 h-4" />
              </button>
              </form>
            </>
          )}

          {authTab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div className="space-y-1">
                <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Full Name</label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Your Name"
                  required
                  disabled={otpSent}
                  className={`w-full border rounded-xl py-2.5 px-4 text-xs focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                />
              </div>

              <div className="space-y-1">
                <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Email Address</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="student@example.com"
                  required
                  disabled={otpSent}
                  className={`w-full border rounded-xl py-2.5 px-4 text-xs focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                />
              </div>

              <div className="space-y-1">
                <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Phone Number</label>
                <input
                  type="tel"
                  value={regPhone}
                  onChange={(e) => {
                    setRegPhone(e.target.value);
                    if (regWhatsappSameAsPhone) setRegWhatsapp(e.target.value);
                  }}
                  placeholder="e.g. +91 99999 99999"
                  required
                  disabled={otpSent}
                  className={`w-full border rounded-xl py-2.5 px-4 text-xs focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>WhatsApp Number</label>
                  <label className="flex items-center gap-1.5 select-none">
                    <input
                      type="checkbox"
                      checked={regWhatsappSameAsPhone}
                      disabled={otpSent}
                      onChange={(e) => {
                        setRegWhatsappSameAsPhone(e.target.checked);
                        if (e.target.checked) setRegWhatsapp(regPhone);
                      }}
                      className="w-3.5 h-3.5 rounded text-cyan-500 focus:ring-0 focus:ring-offset-0 cursor-pointer accent-cyan-500 disabled:opacity-50"
                    />
                    <span className={`text-[10px] font-semibold cursor-pointer ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Same as phone</span>
                  </label>
                </div>
                <input
                  type="tel"
                  value={regWhatsapp}
                  onChange={(e) => setRegWhatsapp(e.target.value)}
                  placeholder="e.g. +91 99999 99999"
                  required
                  disabled={otpSent || regWhatsappSameAsPhone}
                  className={`w-full border rounded-xl py-2.5 px-4 text-xs focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                />
              </div>

              <div className="space-y-1">
                <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Choose Password</label>
                <div className="relative">
                  <input
                    type={showRegPassword ? "text" : "password"}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    disabled={otpSent}
                    className={`w-full border rounded-xl py-2.5 pl-4 pr-10 text-xs focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                  />
                  <button
                    type="button"
                    disabled={otpSent}
                    onClick={() => setShowRegPassword(!showRegPassword)}
                    className={`absolute inset-y-0 right-0 pr-3 flex items-center hover:text-cyan-400 sm:cursor-pointer select-none disabled:opacity-50 ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}
                    title={showRegPassword ? "Hide Password" : "Show Password"}
                  >
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Which Board?</label>
                <select
                  value={regBoard}
                  onChange={(e) => setRegBoard(e.target.value as any)}
                  disabled={otpSent}
                  className={`w-full border rounded-xl py-2.5 px-4 text-xs focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50 cursor-pointer ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                >
                  <option value="CBSE">CBSE</option>
                  <option value="ICSE">ICSE</option>
                  <option value="Canadian">Canadian Board</option>
                </select>
                {regBoard === 'Canadian' && (
                  <p className={`text-[9.5px] leading-relaxed font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    * Canadian Board students are regular students. Your homework and notes are provided separately by your teacher.
                  </p>
                )}
              </div>

              {regBoard !== 'Canadian' && (
              <div className="space-y-1">
                <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Class</label>
                <select
                  value={regStudentClass}
                  onChange={(e) => setRegStudentClass(e.target.value as any)}
                  disabled={otpSent}
                  className={`w-full border rounded-xl py-2.5 px-4 text-xs focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50 cursor-pointer ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                >
                  <option value="VIII">Class VIII</option>
                  <option value="IX">Class IX</option>
                  <option value="X">Class X</option>
                  <option value="XI">Class XI</option>
                  <option value="XII">Class XII</option>
                </select>
              </div>
              )}

              {regBoard !== 'Canadian' && (
              <div className="space-y-1.5">
                <label className={`text-[10px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Are You an Offline Student?</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={otpSent}
                    onClick={() => setRegStudentType('offline')}
                    className={`py-2.5 px-2 rounded-xl border text-[11px] font-black uppercase tracking-wide cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed ${
                      regStudentType === 'offline'
                        ? 'bg-cyan-500 border-cyan-400 text-slate-950'
                        : (isLightMode ? 'bg-white border-slate-300 text-slate-600 hover:border-slate-400' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700')
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    disabled={otpSent}
                    onClick={() => setRegStudentType('online')}
                    className={`py-2.5 px-2 rounded-xl border text-[11px] font-black uppercase tracking-wide cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed ${
                      regStudentType === 'online'
                        ? 'bg-cyan-500 border-cyan-400 text-slate-950'
                        : (isLightMode ? 'bg-white border-slate-300 text-slate-600 hover:border-slate-400' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700')
                    }`}
                  >
                    No
                  </button>
                </div>
                <p className={`text-[9.5px] leading-relaxed font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {regStudentType === 'offline'
                    ? '* Offline students attend regular in-person class and will receive daily homework.'
                    : '* Online students study independently through the app only -- no homework will be assigned.'}
                </p>
              </div>
              )}

              {/* Email OTP Verification Section */}
              {otpSent && (
                <div className={`p-4 border rounded-xl space-y-3 ${isLightMode ? 'bg-cyan-50 border-cyan-200' : 'bg-cyan-950/30 border-cyan-800/40'}`}>
                  <span className="text-[10px] font-black uppercase font-mono tracking-wider text-cyan-400 block">✉️ Check Your Email</span>

                  <div className="space-y-1">
                    <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Verification Code</label>
                    <input
                      type="text"
                      maxLength={4}
                      value={regPhoneOtp}
                      onChange={(e) => setRegPhoneOtp(e.target.value)}
                      placeholder="Enter 4-digit code"
                      className={`w-full text-center border rounded-lg py-2 px-3 text-xs font-mono tracking-widest focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-cyan-700' : 'bg-slate-950 border-slate-800 text-cyan-300'}`}
                    />
                  </div>

                  <p className={`text-[9.5px] leading-relaxed font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    * We've sent a 4-digit verification code to your email address. Enter it above to continue. It's valid for 10 minutes.
                  </p>
                </div>
              )}

              {/* Conditional Submission */}
              {!otpSent ? (
                <button
                  type="button"
                  onClick={() => handleRequestOtp()}
                  disabled={otpLoading || !regEmail || !regPhone || !regWhatsapp || !regName || !regPassword}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider py-3 rounded-xl cursor-pointer transition active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow"
                >
                  {otpLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : 'Send Verification OTP'}
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className={`px-4 rounded-xl text-xs font-bold transition cursor-pointer ${isLightMode ? 'bg-slate-200 hover:bg-slate-300 text-slate-700' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={authLoading || !regPhoneOtp}
                    className="flex-1 bg-cyan-500 text-slate-950 font-black text-xs uppercase tracking-wider py-3 rounded-xl hover:bg-cyan-400 cursor-pointer transition active:scale-98 disabled:opacity-50 flex items-center justify-center gap-1.5 shadow"
                  >
                    {authLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : 'Finalize Registration'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

            </form>
          )}

          {/* Bottom Footprint */}
          <div className={`pt-2 border-t text-center text-[10px] text-slate-500 font-mono tracking-tight flex items-center justify-center gap-1.5 ${isLightMode ? 'border-slate-200' : 'border-slate-800'}`}>
            <span>💻 Device footprint:</span>
            <span className={`font-bold px-2 py-0.5 rounded border ${isLightMode ? 'text-yellow-700 bg-yellow-50 border-yellow-300' : 'text-yellow-400 bg-slate-950 border-slate-800'}`}>{deviceId}</span>
          </div>

        </div>

      </div>

      {showForgotPassword && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowForgotPassword(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl border shadow-2xl p-6 space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div className="flex items-center justify-between">
              <h3 className={`text-sm font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <Key className="w-4 h-4 text-cyan-400" /> Reset Password
              </h3>
              <button onClick={() => setShowForgotPassword(false)} className={`cursor-pointer ${isLightMode ? 'text-slate-400 hover:text-slate-700' : 'text-slate-500 hover:text-slate-300'}`}>
                ✕
              </button>
            </div>

            {forgotPasswordError && (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{forgotPasswordError}</div>
            )}
            {forgotPasswordSuccess && (
              <div className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">{forgotPasswordSuccess}</div>
            )}

            {forgotPasswordStep === 'request' ? (
              <form onSubmit={handleForgotPasswordRequest} className="space-y-3">
                <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                  Enter your registered email and we'll send a 4-digit reset code to it.
                </p>
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Email Address</label>
                  <input
                    type="email"
                    value={forgotPasswordEmail}
                    onChange={(e) => setForgotPasswordEmail(e.target.value)}
                    required
                    className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={forgotPasswordLoading}
                  className="w-full py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50"
                >
                  {forgotPasswordLoading ? 'Sending...' : 'Send Reset Code'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleForgotPasswordReset} className="space-y-3">
                <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                  Enter the code sent to <span className="font-bold">{forgotPasswordEmail}</span> and choose a new password.
                </p>
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Reset Code</label>
                  <input
                    type="text"
                    maxLength={4}
                    value={forgotPasswordOtp}
                    onChange={(e) => setForgotPasswordOtp(e.target.value)}
                    required
                    placeholder="Enter 4-digit code"
                    className={`w-full text-center border rounded-lg py-2 px-3 text-xs font-mono tracking-widest focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-cyan-700' : 'bg-slate-950 border-slate-800 text-cyan-300'}`}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>New Password</label>
                  <input
                    type="password"
                    value={forgotPasswordNewPassword}
                    onChange={(e) => setForgotPasswordNewPassword(e.target.value)}
                    required
                    minLength={6}
                    className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Confirm New Password</label>
                  <input
                    type="password"
                    value={forgotPasswordConfirmPassword}
                    onChange={(e) => setForgotPasswordConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                    className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={forgotPasswordLoading}
                  className="w-full py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50"
                >
                  {forgotPasswordLoading ? 'Resetting...' : 'Reset Password'}
                </button>
                <button
                  type="button"
                  onClick={() => setForgotPasswordStep('request')}
                  className={`w-full text-[10px] font-bold cursor-pointer ${isLightMode ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Didn't get a code? Go back
                </button>
              </form>
            )}
          </div>
        </div>
      )}
      </>
    );
  }

  return (
    <>
      <div className={`flex flex-col h-screen overflow-hidden print:hidden transition-colors duration-300 ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
      {/* ── Persistently Visible Global Header & Learning Hub Tab Navigation ── */}
      <header className={`cl-header shrink-0 flex items-center justify-between px-4 sm:px-6 py-3 flex-wrap gap-3 select-none transition-colors duration-300 relative z-30 ${
        isLightMode ? 'text-slate-800' : 'text-white'
      }`}>
        
        {/* Left: Brand logo & subtitle with EXCLUSIVELY OPTICS messaging */}
        <div 
          className="flex items-center gap-2 cursor-pointer transition active:scale-95" 
          onClick={() => changeView('hub')}
          id="brand-hub-logo"
        >
          <img src="/favicon.svg" alt="" className="w-10 h-10 rounded-xl shadow-lg shadow-cyan-500/20 shrink-0" />
          <div className="leading-none">
            <p className={`text-[15px] sm:text-base font-black tracking-tight ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Conceptual Learning</p>
            <p className="mt-1 text-[10px] font-black uppercase tracking-[0.42em] cl-gradient-text">Online</p>
          </div>
        </div>

        {/* Middle: Integrated Navigation Tabs */}
        <div className={`cl-nav flex flex-wrap border p-1.5 rounded-2xl overflow-visible max-w-full items-center gap-1 select-none transition-colors duration-300 ${
          isLightMode
            ? 'bg-white/80 border-slate-200'
            : 'bg-white/[0.03] border-white/10'
        }`} id="global-nav-tabs">
          {viewHistory.length > 1 && (
            <button
              onClick={goBack}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border cursor-pointer transition text-xs font-bold leading-none shrink-0 ${
                isLightMode 
                  ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50' 
                  : 'bg-[#0e1726]/85 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title="Go Back to Previous View"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-cyan-600" />
              <span>Back</span>
            </button>
          )}

          {/* Tab 1: Home */}
          <button 
            onClick={() => { changeView('hub'); setOpenMenu(null); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'hub' 
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black' 
                : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>

          {/* Tab: My Profile -- right after Home */}
          <button
            onClick={() => { changeView('profile'); setOpenMenu(null); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'profile'
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>My Profile</span>
          </button>

          {/* Tab 2: Notes (class-locked: registered students only ever see their own class's items) */}
          {(() => {
            const notesItems = filterNavItemsByClass([
              { label: 'Class VIII', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('physics'); changeView('learn'); } },
              { label: 'Class 8 (Maths)', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('maths'); changeView('mathsNotes8'); } },
              { label: 'Class 8 (Science)', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('science'); changeView('scienceNotes8'); } },
              { label: 'Class IX (Biology)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('biology'); changeView('bioNotes'); } },
              { label: 'Class IX (Physics)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('physics'); changeView('physicsNotes9'); } },
              { label: 'Class IX (Chemistry)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('chemistry'); changeView('chemNotes9'); } },
              { label: 'Class IX (Foundations of Science)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('foundations'); changeView('foundationsNotes9'); } },
              { label: 'Class IX (Maths)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('maths'); changeView('mathsNotes9'); } },
              { label: 'Class X (Maths)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('maths'); changeView('mathsNotes10'); } },
              { label: 'Class X (Physics)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('physics'); changeView('learn'); } },
              { label: 'Class X (Chemistry)', grade: '10th', onClick: () => { setPreparingFor('10th'); changeView('chemNotes'); } },
              { label: 'Class X (Biology)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('biology'); changeView('bioNotes10'); } },
              { label: 'Competitions', grade: '12th', onClick: () => { setPreparingFor('12th'); changeView('competitive'); } },
              { label: 'Canadian Maths', grade: 'canadian', onClick: () => changeView('canadianNotes') },
            ]);
            const locked = notesItems.length === 0;
            return (
              <div className="relative shrink-0">
                <button
                  onClick={() => {
                    if (locked) { changeView('classUnavailable'); return; }
                    if (notesItems.length === 1) { notesItems[0].onClick(); return; }
                    setOpenMenu(openMenu === 'notes' ? null : 'notes');
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    (activeView === 'learn' || activeView === 'chemNotes' || activeView === 'chemNotes9' || activeView === 'bioNotes' || activeView === 'bioNotes10' || activeView === 'physicsNotes9' || activeView === 'foundationsNotes9' || activeView === 'mathsNotes8' || activeView === 'mathsNotes9' || activeView === 'mathsNotes10' || activeView === 'scienceNotes8' || activeView === 'canadianNotes' || activeView === 'competitive')
                      ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                      : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Notes</span>
                  {notesItems.length > 1 && (
                    <ChevronDown className={`w-3 h-3 transition-transform ${openMenu === 'notes' ? 'rotate-180' : ''}`} />
                  )}
                </button>
                {openMenu === 'notes' && notesItems.length > 1 && (
                  <div className={`absolute top-full left-0 mt-1.5 border rounded-xl shadow-2xl py-1 z-50 min-w-[145px] animate-in fade-in slide-in-from-top-1 duration-150 ${
                    isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'
                  }`}>
                    {notesItems.map(item => (
                      <button
                        key={item.label}
                        onClick={() => { item.onClick(); setOpenMenu(null); }}
                        className={`w-full text-left px-4 py-2.5 text-xs font-bold transition-colors ${
                          isLightMode ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Tab 3: Simulator Dropdown */}
          <div className="relative shrink-0">
            <button 
              onClick={() => {
                setOpenMenu(openMenu === 'simulator_menu' ? null : 'simulator_menu');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                (activeView === 'simulator' || activeView === 'chemSim' || activeView === 'kyc') 
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black' 
                  : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Simulator</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${openMenu === 'simulator_menu' ? 'rotate-180' : ''}`} />
            </button>
            {openMenu === 'simulator_menu' && (
              <div className={`absolute top-full left-0 mt-1.5 border rounded-xl shadow-2xl py-1 z-50 min-w-[190px] animate-in fade-in slide-in-from-top-1 duration-150 ${
                isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'
              }`}>
                <button
                  onClick={() => { changeView('simulator'); setOpenMenu(null); }}
                  className={`w-full text-left px-4 py-2.5 text-xs font-bold transition-colors flex items-center gap-2 ${
                    activeView === 'simulator' 
                      ? (isLightMode ? 'text-cyan-800 bg-cyan-50' : 'text-[#22d3ee] bg-slate-800/40') 
                      : (isLightMode ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-400 hover:text-white hover:bg-slate-800/80')
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Ray Optica</span>
                </button>
                <button
                  onClick={() => { changeView('chemSim'); setOpenMenu(null); }}
                  className={`w-full text-left px-4 py-2.5 text-xs font-bold transition-colors flex items-center gap-2 ${
                    activeView === 'chemSim' 
                      ? (isLightMode ? 'text-cyan-800 bg-cyan-50' : 'text-[#22d3ee] bg-slate-800/40') 
                      : (isLightMode ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-400 hover:text-white hover:bg-slate-800/80')
                  }`}
                >
                  <Beaker className="w-3.5 h-3.5" />
                  <span>Reaction Simulator</span>
                </button>
                <button
                  onClick={() => { changeView('kyc'); setOpenMenu(null); }}
                  className={`w-full text-left px-4 py-2.5 text-xs font-bold transition-colors flex items-center gap-2 border-t ${
                    isLightMode ? 'border-slate-100' : 'border-slate-800/50'
                  } ${
                    activeView === 'kyc' 
                      ? (isLightMode ? 'text-cyan-800 bg-cyan-50' : 'text-[#22d3ee] bg-slate-800/40') 
                      : (isLightMode ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-400 hover:text-white hover:bg-slate-800/80')
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Know Your Chemicals</span>
                </button>
              </div>
            )}
          </div>

          {/* Tab 4: Solve NCERT (class-locked) */}
          {(() => {
            const ncertItems = filterNavItemsByClass([
              { label: 'Class VIII', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('physics'); changeView('ncert'); } },
              { label: 'Class 8 (Maths)', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('maths'); changeView('ncert'); } },
              { label: 'Class 8 (Science)', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('science'); changeView('ncert'); } },
              { label: 'Class IX (Biology)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('biology'); changeView('ncert'); } },
              { label: 'Class IX (Physics)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('physics'); changeView('ncert'); } },
              { label: 'Class IX (Chemistry)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('chemistry'); changeView('ncert'); } },
              { label: 'Class IX (Foundations of Science)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('foundations'); changeView('ncert'); } },
              { label: 'Class IX (Maths)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('maths'); changeView('ncert'); } },
              { label: 'Class X (Maths)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('maths'); changeView('ncert'); } },
              { label: 'Class X (Physics)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('physics'); changeView('ncert'); } },
              { label: 'Class X (Chemistry)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('chemistry'); changeView('ncert'); } },
              { label: 'Class X (Biology)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('biology'); changeView('ncert'); } },
            ]);
            const locked = ncertItems.length === 0;
            return (
              <div className="relative shrink-0">
                <button
                  onClick={() => {
                    if (locked) { changeView('classUnavailable'); return; }
                    if (ncertItems.length === 1) { ncertItems[0].onClick(); return; }
                    setOpenMenu(openMenu === 'ncert' ? null : 'ncert');
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeView === 'ncert'
                      ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                      : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>NCERT Solved</span>
                  {ncertItems.length > 1 && (
                    <ChevronDown className={`w-3 h-3 transition-transform ${openMenu === 'ncert' ? 'rotate-180' : ''}`} />
                  )}
                </button>
                {openMenu === 'ncert' && ncertItems.length > 1 && (
                  <div className={`absolute top-full left-0 mt-1.5 border rounded-xl shadow-2xl py-1 z-50 min-w-[145px] animate-in fade-in slide-in-from-top-1 duration-150 ${
                    isLightMode ? 'bg-white border-slate-200' : 'bg-slate-905 border border-slate-800 bg-[#0c1324]'
                  }`}>
                    {ncertItems.map(item => (
                      <button
                        key={item.label}
                        onClick={() => { item.onClick(); setOpenMenu(null); }}
                        className={`w-full text-left px-4 py-2.5 text-xs font-bold transition-colors ${
                          isLightMode ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Tab 5: Question Bank (class-locked) */}
          {(() => {
            const qbankItems = filterNavItemsByClass([
              { label: 'Class VIII', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('physics'); changeView('qbank'); } },
              { label: 'Class 8 (Maths)', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('maths'); changeView('qbank'); } },
              { label: 'Class 8 (Science)', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('science'); changeView('qbank'); } },
              { label: 'Class IX (Biology)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('biology'); changeView('qbank'); } },
              { label: 'Class IX (Physics)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('physics'); changeView('qbank'); } },
              { label: 'Class IX (Chemistry)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('chemistry'); changeView('qbank'); } },
              { label: 'Class IX (Foundations of Science)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('foundations'); changeView('qbank'); } },
              { label: 'Class IX (Maths)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('maths'); changeView('qbank'); } },
              { label: 'Class X (Maths)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('maths'); changeView('qbank'); } },
              { label: 'Class X (Physics)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('physics'); changeView('qbank'); } },
              { label: 'Class X (Chemistry)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('chemistry'); changeView('qbank'); } },
              { label: 'Class X (Biology)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('biology'); changeView('qbank'); } },
              { label: 'Competitions', grade: '12th', onClick: () => { setPreparingFor('12th'); changeView('qbank'); } },
            ]);
            const locked = qbankItems.length === 0;
            return (
              <div className="relative shrink-0">
                <button
                  onClick={() => {
                    if (locked) { changeView('classUnavailable'); return; }
                    if (qbankItems.length === 1) { qbankItems[0].onClick(); return; }
                    setOpenMenu(openMenu === 'qbank' ? null : 'qbank');
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeView === 'qbank'
                      ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                      : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Question Bank</span>
                  {qbankItems.length > 1 && (
                    <ChevronDown className={`w-3 h-3 transition-transform ${openMenu === 'qbank' ? 'rotate-180' : ''}`} />
                  )}
                </button>
                {openMenu === 'qbank' && qbankItems.length > 1 && (
                  <div className={`absolute top-full left-0 mt-1.5 border rounded-xl shadow-2xl py-1 z-50 min-w-[145px] animate-in fade-in slide-in-from-top-1 duration-150 ${
                    isLightMode ? 'bg-white border-slate-200' : 'bg-slate-905 border border-slate-800 bg-[#0c1324]'
                  }`}>
                    {qbankItems.map(item => (
                      <button
                        key={item.label}
                        onClick={() => { item.onClick(); setOpenMenu(null); }}
                        className={`w-full text-left px-4 py-2.5 text-xs font-bold transition-colors ${
                          isLightMode ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Tab 6: Self assessment (class-locked) */}
          {(() => {
            const assessmentItems = filterNavItemsByClass([
              { label: 'Class VIII', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('physics'); changeView('assessment'); } },
              { label: 'Class 8 (Maths)', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('maths'); changeView('assessment'); } },
              { label: 'Class 8 (Science)', grade: '8th', onClick: () => { setPreparingFor('8th'); setQbSubject('science'); changeView('assessment'); } },
              { label: 'Class IX (Biology)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('biology'); changeView('assessment'); } },
              { label: 'Class IX (Physics)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('physics'); changeView('assessment'); } },
              { label: 'Class IX (Chemistry)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('chemistry'); changeView('assessment'); } },
              { label: 'Class IX (Maths)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('maths'); changeView('assessment'); } },
              { label: 'Class IX (Foundations of Science)', grade: '9th', onClick: () => { setPreparingFor('9th'); setQbSubject('foundations'); changeView('assessment'); } },
              { label: 'Class X (Maths)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('maths'); changeView('assessment'); } },
              { label: 'Class X (Physics)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('physics'); changeView('assessment'); } },
              { label: 'Class X (Chemistry)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('chemistry'); changeView('assessment'); } },
              { label: 'Class X (Biology)', grade: '10th', onClick: () => { setPreparingFor('10th'); setQbSubject('biology'); changeView('assessment'); } },
              { label: 'Competitions', grade: '12th', onClick: () => { setPreparingFor('12th'); changeView('assessment'); } },
            ]);
            const locked = assessmentItems.length === 0;
            return (
              <div className="relative shrink-0">
                <button
                  onClick={() => {
                    if (locked) { changeView('classUnavailable'); return; }
                    if (assessmentItems.length === 1) { assessmentItems[0].onClick(); return; }
                    setOpenMenu(openMenu === 'assessment' ? null : 'assessment');
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeView === 'assessment'
                      ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                      : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5 text-cyan-500" />
                  <span>Self assessment</span>
                  {assessmentItems.length > 1 && (
                    <ChevronDown className={`w-3 h-3 transition-transform ${openMenu === 'assessment' ? 'rotate-180' : ''}`} />
                  )}
                </button>
                {openMenu === 'assessment' && assessmentItems.length > 1 && (
                  <div className={`absolute top-full left-0 mt-1.5 border rounded-xl shadow-2xl py-1 z-50 min-w-[145px] animate-in fade-in slide-in-from-top-1 duration-150 ${
                    isLightMode ? 'bg-white border-slate-200' : 'bg-slate-905 border border-slate-800 bg-[#0c1324]'
                  }`}>
                    {assessmentItems.map(item => (
                      <button
                        key={item.label}
                        onClick={() => { item.onClick(); setOpenMenu(null); }}
                        className={`w-full text-left px-4 py-2.5 text-xs font-bold transition-colors ${
                          isLightMode ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-50' : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Tab: Homework Upload -- not applicable to online (self-study) students */}
          {user.studentType !== 'online' && (
            <button
              onClick={() => { changeView('homework'); setOpenMenu(null); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeView === 'homework'
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                  : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Homework</span>
            </button>
          )}

          {/* Tab: Revision -- available to every student (online and offline) and to admin, unlike Homework */}
          <button
            onClick={() => { changeView('revision'); setOpenMenu(null); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'revision'
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Revision</span>
          </button>

          {/* Tab: Download NCERT -- chapter-wise textbook PDFs for the student's own class (offline students and the teacher only) */}
          {canDownloadPdf && (<button
            onClick={() => { changeView('ncertDownloads'); setOpenMenu(null); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'ncertDownloads'
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download NCERT</span>
          </button>)}

          {/* Tab: Forum */}
          <button
            onClick={() => { changeView('forum'); setOpenMenu(null); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'forum'
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Learners Adda</span>
          </button>

          {/* Tab: Feedback & Testimonial -- just before About Us */}
          <button
            onClick={() => { changeView('feedback'); setOpenMenu(null); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'feedback'
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black'
                : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
            }`}
          >
            <MessageSquareHeart className="w-3.5 h-3.5" />
            <span>Feedback</span>
          </button>

          {/* Tab 7: About Us */}
          <button
            onClick={() => { changeView('about'); setOpenMenu(null); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'about' 
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black' 
                : (isLightMode ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50' : 'text-slate-400 hover:text-slate-200')
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>About Us</span>
          </button>
          
          {/* Admin panel only visible to admin accounts */}
          {user?.email && ADMIN_EMAILS.includes(user.email) && (
            <button 
              onClick={() => { changeView('admin'); setOpenMenu(null); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                activeView === 'admin'
                  ? (isLightMode ? 'bg-cyan-50 border-cyan-500 text-cyan-700 font-extrabold' : 'bg-[#1e293b] border-cyan-400 text-cyan-400 font-extrabold')
                  : (isLightMode ? 'bg-amber-50 border-amber-400/50 text-amber-700 hover:border-amber-500' : 'bg-slate-950/40 border-amber-500/30 text-amber-400 hover:border-amber-400')
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>🔑 Admin Panel</span>
            </button>
          )}
        </div>

        {/* Right: Active user telemetry + Logout */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => changeView('profile')}
            title="View your profile"
            className="hidden md:flex items-center gap-2 cursor-pointer group"
          >
            <div className="flex flex-col text-right leading-none">
              <span className={`text-[11px] font-black transition-colors group-hover:text-cyan-400 ${isLightMode ? 'text-slate-800' : 'text-slate-100'}`}>{user.name}</span>
              <span className={`text-[9px] font-bold mt-1 transition-colors ${isLightMode ? 'text-cyan-700' : 'text-[#22d3ee]'}`}>
                {user.email === 'test@rayoptica.com' ? 'Unrestricted (Unlimited Devices)' : `Approved (${user.devices?.length || 1}/3 Devices)`}
              </span>
            </div>
            {user.photoUrl ? (
              <img src={user.photoUrl} onError={refreshOwnPhoto} alt="Profile" className="w-9 h-9 rounded-full object-cover ring-2 ring-cyan-400/50" />
            ) : (
              <div className="w-9 h-9 rounded-full p-[2px] bg-gradient-to-br from-cyan-400 to-violet-500">
                <div className={`w-full h-full rounded-full flex items-center justify-center text-[12px] font-black ${isLightMode ? 'bg-white text-slate-800' : 'bg-[#0b1220] text-white'}`}>
                  {(user.name || '?').trim().charAt(0).toUpperCase()}
                </div>
              </div>
            )}
          </button>

          {/* Change Password Button */}
          <button
            onClick={() => { setShowChangePassword(true); setChangePasswordError(null); setChangePasswordSuccess(null); }}
            title="Change Password"
            className={`p-2 rounded-xl border cursor-pointer transition active:scale-95 ${
              isLightMode
                ? 'bg-white border-slate-300 text-slate-600 hover:bg-slate-100'
                : 'bg-slate-950 border-slate-850 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Key className="w-4 h-4" />
          </button>

          {/* Theme Toggler Button */}
          <button
            onClick={() => setIsLightMode(!isLightMode)}
            title={isLightMode ? "Switch to Dark Mode" : "Switch to Light Mode"}
            className={`p-2 rounded-xl border cursor-pointer transition active:scale-95 ${
              isLightMode 
                ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100' 
                : 'bg-slate-950 border-slate-850 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
            id="theme-toggle-btn"
          >
            {isLightMode ? (
              <Moon className="w-4 h-4 text-indigo-600" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400 animate-pulse" />
            )}
          </button>

          <button
            onClick={handleLogout}
            title="Log out of Conceptual Learning Online"
            className={`p-2 rounded-xl border cursor-pointer transition active:scale-95 ${
              isLightMode 
                ? 'bg-white border-slate-300 text-slate-600 hover:bg-red-50 hover:text-red-600' 
                : 'bg-slate-950 hover:bg-red-500/10 text-slate-400 hover:text-red-400 border-slate-850'
            }`}
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {showChangePassword && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowChangePassword(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl border shadow-2xl p-6 space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div className="flex items-center justify-between">
              <h3 className={`text-sm font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <Key className="w-4 h-4 text-cyan-400" /> Change Password
              </h3>
              <button onClick={() => setShowChangePassword(false)} className={`cursor-pointer ${isLightMode ? 'text-slate-400 hover:text-slate-700' : 'text-slate-500 hover:text-slate-300'}`}>
                ✕
              </button>
            </div>

            {changePasswordError && (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{changePasswordError}</div>
            )}
            {changePasswordSuccess && (
              <div className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">{changePasswordSuccess}</div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-3">
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Current Password</label>
                <input
                  type="password"
                  value={currentPasswordInput}
                  onChange={(e) => setCurrentPasswordInput(e.target.value)}
                  required
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                />
              </div>
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>New Password</label>
                <input
                  type="password"
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  required
                  minLength={6}
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                />
              </div>
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  required
                  minLength={6}
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                />
              </div>
              <button
                type="submit"
                disabled={changePasswordLoading}
                className="w-full py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50"
              >
                {changePasswordLoading ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </div>
        </div>
      )}

      {showUploadSuccessModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowUploadSuccessModal(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl border shadow-2xl p-6 space-y-4 text-center ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center ${isLightMode ? 'bg-emerald-100' : 'bg-emerald-500/10'}`}>
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Homework Uploaded!</h3>
            <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{uploadSuccessMessage}</p>
            <button
              onClick={() => setShowUploadSuccessModal(false)}
              className="w-full py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {showUploadErrorModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowUploadErrorModal(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl border shadow-2xl p-6 space-y-4 text-center ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center ${isLightMode ? 'bg-red-100' : 'bg-red-500/10'}`}>
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
            <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Upload Did Not Go Through</h3>
            <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{homeworkError || 'Something went wrong while saving your homework. Please try again.'}</p>
            <button
              onClick={() => setShowUploadErrorModal(false)}
              className="w-full py-2.5 bg-red-500 text-white font-black text-xs uppercase tracking-wider rounded-xl hover:bg-red-400 cursor-pointer transition"
            >
              OK, I'll Try Again
            </button>
          </div>
        </div>
      )}

      {manualGradeSub && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => !manualGradeSaving && setManualGradeSub(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div>
              <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Manual Grade</h3>
              <p className={`text-xs font-semibold mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{manualGradeSub.studentName} -- {manualGradeSub.assignmentTitle || manualGradeSub.subject || 'Homework'}</p>
            </div>
            {manualGradeError && (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{manualGradeError}</div>
            )}
            <form onSubmit={handleSaveManualGrade} className="space-y-3">
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Score (out of 10)</label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  step={1}
                  value={manualGradeScore}
                  onChange={(e) => setManualGradeScore(e.target.value)}
                  required
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                />
              </div>
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Feedback (optional)</label>
                <textarea
                  value={manualGradeFeedback}
                  onChange={(e) => setManualGradeFeedback(e.target.value)}
                  rows={4}
                  placeholder="Remarks for the student..."
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 resize-none ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setManualGradeSub(null)}
                  disabled={manualGradeSaving}
                  className={`flex-1 py-2.5 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={manualGradeSaving}
                  className="flex-1 py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {manualGradeSaving ? 'Saving...' : 'Save Grade'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {revisionManualGradeSub && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => !revisionManualGradeSaving && setRevisionManualGradeSub(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div>
              <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Manual Grade</h3>
              <p className={`text-xs font-semibold mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{revisionStudentDetail?.name} -- {revisionManualGradeSub.subject} ({revisionManualGradeSub.chapterName})</p>
            </div>
            {revisionManualGradeError && (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{revisionManualGradeError}</div>
            )}
            <form onSubmit={handleSaveRevisionManualGrade} className="space-y-3">
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Score (out of {revisionManualGradeSub.totalMarks})</label>
                <input
                  type="number"
                  min={0}
                  max={revisionManualGradeSub.totalMarks}
                  step={1}
                  value={revisionManualGradeScore}
                  onChange={(e) => setRevisionManualGradeScore(e.target.value)}
                  required
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                />
              </div>
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Feedback (optional)</label>
                <textarea
                  value={revisionManualGradeFeedback}
                  onChange={(e) => setRevisionManualGradeFeedback(e.target.value)}
                  rows={6}
                  placeholder="Remarks for the student..."
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 resize-none ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRevisionManualGradeSub(null)}
                  disabled={revisionManualGradeSaving}
                  className={`flex-1 py-2.5 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={revisionManualGradeSaving}
                  className="flex-1 py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {revisionManualGradeSaving ? 'Saving...' : 'Save Grade'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteConfirmSub && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => !deletingSubmission && setDeleteConfirmSub(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl border shadow-2xl p-6 space-y-4 text-center ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center ${isLightMode ? 'bg-red-100' : 'bg-red-500/10'}`}>
              <Trash2 className="w-8 h-8 text-red-400" />
            </div>
            <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Delete this submission?</h3>
            <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
              {deleteConfirmSub.studentName} -- {deleteConfirmSub.assignmentTitle || deleteConfirmSub.subject || 'Homework'}. This permanently deletes the record and the uploaded file. This cannot be undone.
            </p>
            {deleteError && (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 text-left">{deleteError}</div>
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmSub(null)}
                disabled={deletingSubmission}
                className={`flex-1 py-2.5 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteSubmission}
                disabled={deletingSubmission}
                className="flex-1 py-2.5 bg-red-500 text-white font-black text-xs uppercase tracking-wider rounded-xl hover:bg-red-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deletingSubmission ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteConfirmRefBook && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => !deletingRefBook && setDeleteConfirmRefBook(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl border shadow-2xl p-6 space-y-4 text-center ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center ${isLightMode ? 'bg-red-100' : 'bg-red-500/10'}`}>
              <Trash2 className="w-8 h-8 text-red-400" />
            </div>
            <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{deleteConfirmRefBook.fileName ? 'Remove this file?' : 'Remove all files?'}</h3>
            <p className={`text-xs font-semibold break-words ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
              {deleteConfirmRefBook.label}. This cannot be undone -- you can always upload it again afterward.
            </p>
            {deleteRefBookError && (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 text-left">{deleteRefBookError}</div>
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmRefBook(null)}
                disabled={deletingRefBook}
                className={`flex-1 py-2.5 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteReferenceBook}
                disabled={deletingRefBook}
                className="flex-1 py-2.5 bg-red-500 text-white font-black text-xs uppercase tracking-wider rounded-xl hover:bg-red-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deletingRefBook ? 'Removing...' : 'Remove'}
              </button>
            </div>
          </div>
        </div>
      )}

      {revisionStudentDetail && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setRevisionStudentDetail(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border shadow-2xl p-6 space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{revisionStudentDetail.name}'s Revision Papers</h3>
              <button onClick={() => setRevisionStudentDetail(null)} className={`p-1 rounded-lg cursor-pointer ${isLightMode ? 'hover:bg-slate-100' : 'hover:bg-slate-800'}`}>
                <X className="w-4 h-4" />
              </button>
            </div>

            {revisionStudentPapersError && (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{revisionStudentPapersError}</div>
            )}

            {revisionStudentPapersLoading ? (
              <p className="text-center py-6 text-xs font-semibold text-slate-500">Loading...</p>
            ) : revisionStudentPapers && revisionStudentPapers.length === 0 ? (
              <p className="text-center py-6 text-xs font-semibold text-slate-500">No revision papers yet.</p>
            ) : (
              <div className="space-y-2">
                {(revisionStudentPapers || []).map((p: any) => (
                  <div key={p.id} className={`p-3 rounded-xl border space-y-2 ${isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'}`}>
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <p className={`text-xs font-black ${isLightMode ? 'text-slate-800' : 'text-slate-200'}`}>{p.subject} -- {p.chapterName}</p>
                      <p className={`text-[10px] font-semibold mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                        {new Date(p.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        {' -- '}{p.status}
                        {p.submission?.isLate && ' -- late'}
                        {p.cycleNumber > 1 && ` -- level ${p.cycleNumber}`}
                      </p>
                      {(p.submission?.firstAttemptScore != null || p.submission?.aiScore != null) && (
                        <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                          {p.submission?.firstAttemptScore != null && (
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${isLightMode ? 'bg-slate-200 text-slate-600' : 'bg-slate-800 text-slate-400'}`}>
                              First attempt: {p.submission.firstAttemptScore}/{p.totalMarks}
                            </span>
                          )}
                          {p.submission?.aiScore != null && (
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${p.submission.firstAttemptScore != null ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : (isLightMode ? 'bg-cyan-100 text-cyan-700' : 'bg-cyan-500/10 text-cyan-400')}`}>
                              {p.submission.firstAttemptScore != null ? 'After improvement: ' : ''}{p.submission.aiScore}/{p.totalMarks}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => openRevisionPaperDetail(p.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                      >
                        View Paper
                      </button>
                      {p.submission?.hasFile && (
                        <button
                          onClick={() => handleDownloadAnswerSheet(p.submission.id, revisionStudentDetail.name)}
                          disabled={revisionAnswerSheetDownloading === p.submission.id}
                          className="px-2.5 py-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer hover:bg-cyan-500/20 transition disabled:opacity-50"
                        >
                          {revisionAnswerSheetDownloading === p.submission.id ? 'Downloading...' : 'Answer Sheet'}
                        </button>
                      )}
                      {p.submission && (
                        <button
                          type="button"
                          onClick={() => openRevisionManualGrade(p.submission, p)}
                          title="Set this submission's score and feedback yourself, bypassing the AI"
                          className={`px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                        >
                          Manual Grade
                        </button>
                      )}
                    </div>
                  </div>
                  {(p.submission?.aiFeedback || p.submission?.firstAttemptFeedback) && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setRevisionExpandedRemarks((prev) => {
                          const next = new Set(prev);
                          if (next.has(p.id)) next.delete(p.id); else next.add(p.id);
                          return next;
                        })}
                        className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-wide cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}
                      >
                        <ChevronRight className={`w-3 h-3 transition-transform ${revisionExpandedRemarks.has(p.id) ? 'rotate-90' : ''}`} />
                        {revisionExpandedRemarks.has(p.id) ? 'Hide Remarks' : 'Show Remarks'}
                      </button>
                      {revisionExpandedRemarks.has(p.id) && (
                        <div className="mt-1.5 space-y-2">
                          {p.submission?.firstAttemptFeedback && (
                            <div className={`text-[11px] font-semibold whitespace-pre-line p-2.5 rounded-lg border ${isLightMode ? 'bg-white border-slate-200 text-slate-600' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                              <span className={`block text-[9px] font-black uppercase tracking-wider mb-1 ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>Remarks -- First Attempt</span>
                              {p.submission.firstAttemptFeedback}
                            </div>
                          )}
                          {p.submission?.aiFeedback && (
                            <div className={`text-[11px] font-semibold whitespace-pre-line p-2.5 rounded-lg border ${isLightMode ? 'bg-white border-slate-200 text-slate-700' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
                              <span className={`block text-[9px] font-black uppercase tracking-wider mb-1 ${isLightMode ? 'text-emerald-600' : 'text-emerald-500'}`}>{p.submission.firstAttemptFeedback ? 'Remarks -- After Improvement' : 'Remarks'}</span>
                              {p.submission.aiFeedback}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {(revisionPaperDetailLoading || revisionPaperDetail) && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setRevisionPaperDetail(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border shadow-2xl p-6 space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            {revisionPaperDetailLoading ? (
              <p className="text-center py-6 text-xs font-semibold text-slate-500">Loading paper...</p>
            ) : revisionPaperDetail?.error ? (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{revisionPaperDetail.error}</div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest font-mono text-cyan-400">{revisionPaperDetail.subject}</span>
                    <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{revisionPaperDetail.chapterName}</h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
                    <button
                      onClick={() => handleDownloadRevisionPdf('questions')}
                      disabled={!!revisionPaperPdfDownloading}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg text-[10px] font-black uppercase tracking-wider hover:bg-cyan-500/20 transition disabled:opacity-50 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> {revisionPaperPdfDownloading === 'questions' ? 'Preparing...' : 'Question Paper PDF'}
                    </button>
                    <button
                      onClick={() => handleDownloadRevisionPdf('answers')}
                      disabled={!!revisionPaperPdfDownloading}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-lg text-[10px] font-black uppercase tracking-wider hover:bg-emerald-500/20 transition disabled:opacity-50 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> {revisionPaperPdfDownloading === 'answers' ? 'Preparing...' : 'Answer Key PDF'}
                    </button>
                    <button onClick={() => setRevisionPaperDetail(null)} className={`p-1 rounded-lg cursor-pointer ${isLightMode ? 'hover:bg-slate-100' : 'hover:bg-slate-800'}`}>
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="space-y-3">
                  {(revisionPaperDetail.questions || []).map((q: any) => (
                    <div key={q.id} className={`p-3 rounded-lg border text-sm ${isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'}`}>
                      <p className={`font-semibold ${isLightMode ? 'text-slate-800' : 'text-slate-200'}`}>
                        <span className="text-cyan-400 font-mono mr-1.5">{q.id}.</span>{q.text} <span className={`text-[10px] font-mono ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>[{q.marks} mark{q.marks > 1 ? 's' : ''}]</span>
                      </p>
                      {q.markingPoints && q.markingPoints.length > 0 && (
                        <ul className="mt-2 space-y-1">
                          {q.markingPoints.map((mp: string, i: number) => (
                            <li key={i} className={`flex items-start gap-1.5 text-xs font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" /> {mp}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                {/* Hidden print nodes for the two separate PDFs. The questions one matches the
                    exact "normal form" a student's own download uses -- same heading, same
                    layout, no answers -- so it's genuinely the same file a student would get. The
                    answer key is a separate document entirely, not merged into the question paper. */}
                <div className="fixed -left-[9999px] top-0" aria-hidden="true">
                  <div ref={revisionQuestionsPrintRef} style={{ background: '#ffffff', color: '#111111', padding: '24px', width: '700px', fontFamily: 'Georgia, serif' }}>
                    <h1 style={{ textAlign: 'center', fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>Conceptual Learning -- Sample Paper</h1>
                    <p style={{ textAlign: 'center', fontSize: '13px', marginBottom: '16px' }}>{revisionPaperDetail.subject} -- {revisionPaperDetail.chapterName}</p>
                    <table style={{ width: '100%', fontSize: '12px', marginBottom: '16px', borderCollapse: 'collapse' }}>
                      <tbody>
                        <tr>
                          <td style={{ padding: '4px 0' }}><b>Time Allotted:</b> {revisionPaperDetail.timeAllottedMinutes || 60} minutes</td>
                          <td style={{ padding: '4px 0', textAlign: 'right' }}><b>Maximum Marks:</b> {revisionPaperDetail.totalMarks}</td>
                        </tr>
                      </tbody>
                    </table>
                    <p style={{ fontSize: '11px', marginBottom: '16px', fontStyle: 'italic' }}>
                      Marking scheme: Section A -- 5 questions x 1 mark; Section B -- 3 questions x 2 marks; Section C -- 2 questions x 3 marks; Section D -- 2 questions x 4 marks; Section E -- 1 question x 5 marks.
                    </p>
                    {REVISION_SECTION_ORDER.map((label) => {
                      const qs = (revisionPaperDetail.questions || []).filter((q: any) => q.sectionLabel === label);
                      if (qs.length === 0) return null;
                      return (
                        <div key={label} style={{ marginBottom: '14px' }}>
                          <h3 style={{ fontSize: '13px', fontWeight: 700, borderBottom: '1px solid #111', paddingBottom: '2px', marginBottom: '6px' }}>{REVISION_SECTION_LABELS[label]}</h3>
                          {qs.map((q: any) => (
                            <p key={q.id} style={{ fontSize: '12px', margin: '6px 0', lineHeight: 1.5 }}>
                              <b>{q.id}.</b> {q.text} <i>[{q.marks} mark{q.marks > 1 ? 's' : ''}]</i>
                            </p>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="fixed -left-[9999px] top-0" aria-hidden="true">
                  <div ref={revisionAnswersPrintRef} style={{ background: '#ffffff', color: '#111111', padding: '24px', width: '700px', fontFamily: 'Georgia, serif' }}>
                    <h1 style={{ textAlign: 'center', fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>Conceptual Learning -- Answer Key</h1>
                    <p style={{ textAlign: 'center', fontSize: '13px', marginBottom: '16px' }}>{revisionPaperDetail.subject} -- {revisionPaperDetail.chapterName}{revisionPaperDetail.cycleNumber > 1 ? ` (Level ${revisionPaperDetail.cycleNumber})` : ''}</p>
                    {REVISION_SECTION_ORDER.map((label) => {
                      const qs = (revisionPaperDetail.questions || []).filter((q: any) => q.sectionLabel === label);
                      if (qs.length === 0) return null;
                      return (
                        <div key={label} style={{ marginBottom: '14px' }}>
                          <h3 style={{ fontSize: '13px', fontWeight: 700, borderBottom: '1px solid #111', paddingBottom: '2px', marginBottom: '6px' }}>{REVISION_SECTION_LABELS[label]}</h3>
                          {qs.map((q: any) => (
                            <div key={q.id} style={{ marginBottom: '10px' }}>
                              <p style={{ fontSize: '12px', margin: '4px 0', lineHeight: 1.5 }}>
                                <b>{q.id}.</b> [{q.marks} mark{q.marks > 1 ? 's' : ''}]
                              </p>
                              {q.markingPoints && q.markingPoints.length > 0 && (
                                <ul style={{ margin: '2px 0 0 18px', padding: 0 }}>
                                  {q.markingPoints.map((mp: string, i: number) => (
                                    <li key={i} style={{ fontSize: '11px', lineHeight: 1.5 }}>{mp}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {editSub && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => !editSaving && setEditSub(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl p-6 space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div>
              <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Edit Submission</h3>
              <p className={`text-xs font-semibold mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{editSub.studentName} -- {editSub.assignmentTitle || editSub.subject || 'Homework'}</p>
            </div>
            {editError && (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{editError}</div>
            )}
            {(() => {
              const targetTrack = CLASS_TRACK_MAP[editSub.studentClass || ''];
              const assignmentsForStudent = assignments
                .filter((a: any) => targetTrack === 'canadian' ? a.targetClass === 'canadian' : (a.targetClass === 'All' || a.targetClass === targetTrack))
                .slice()
                .sort((a: any, b: any) => new Date(b.assignedDate).getTime() - new Date(a.assignedDate).getTime());
              return (
                <form onSubmit={handleSaveEdit} className="space-y-3">
                  <div className="space-y-1">
                    <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Homework</label>
                    <select
                      value={editAssignmentId}
                      onChange={(e) => setEditAssignmentId(e.target.value)}
                      className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                    >
                      {assignmentsForStudent.map((a: any) => (
                        <option key={a.id} value={a.id}>{a.title} ({formatAssignmentDate(a.assignedDate)})</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Add More Photos (appended to the end of the existing PDF)</label>
                    <PhotoUploader
                      key={editSessionId}
                      token={user!.token}
                      sessionId={editSessionId}
                      isLightMode={isLightMode}
                      disabled={editSaving}
                      accent="cyan"
                      onChange={(paths, uploading, hasError) => { setEditPhotoTempPaths(paths); setEditPhotosUploading(uploading); setEditPhotoHasError(hasError); }}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditSub(null)}
                      disabled={editSaving}
                      className={`flex-1 py-2.5 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={editSaving || editPhotosUploading || editPhotoHasError}
                      className="flex-1 py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {editSaving ? 'Saving...' : editPhotosUploading ? 'Photos still uploading...' : editPhotoHasError ? 'Fix failed photo first' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              );
            })()}
          </div>
        </div>
      )}

      {showPerformanceReport && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowPerformanceReport(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl p-6 space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0c1324] border-slate-800'}`}
          >
            <div>
              <h3 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Class Performance Report</h3>
              <p className={`text-xs font-semibold mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Ranked by total marks across every homework in the date range. A day's homework is due the next day, so the day before your "from" date is included too -- e.g. picking 28-30 also pulls in the 27th's homework, since that's due on the 28th.</p>
            </div>

            {reportError && (
              <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{reportError}</div>
            )}

            <form onSubmit={handleGenerateReport} className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:items-end">
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>From Date</label>
                <input
                  type="date"
                  value={reportFromDate}
                  onChange={(e) => setReportFromDate(e.target.value)}
                  required
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                />
              </div>
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>To Date</label>
                <input
                  type="date"
                  value={reportToDate}
                  onChange={(e) => setReportToDate(e.target.value)}
                  required
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                />
              </div>
              <div className="space-y-1">
                <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Class</label>
                <select
                  value={reportClass}
                  onChange={(e) => setReportClass(e.target.value as any)}
                  required
                  className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                >
                  <option value="" disabled>-- Select class --</option>
                  <option value="8th">Class 8th</option>
                  <option value="9th">Class 9th</option>
                  <option value="10th">Class 10th</option>
                  <option value="12th">Class 12th / Competitions</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={reportLoading}
                className="py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {reportLoading ? 'Generating...' : 'Generate'}
              </button>
            </form>

            {reportData && (
              reportData.assignments.length === 0 ? (
                <p className="text-center py-6 text-xs font-semibold text-slate-500">No homework assignments found for this class in this date range.</p>
              ) : reportData.students.length === 0 ? (
                <p className="text-center py-6 text-xs font-semibold text-slate-500">No students found in this class.</p>
              ) : (() => {
                const filteredStudents = getFilteredReportStudents();
                return (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <select
                          value={reportViewStudentEmail}
                          onChange={(e) => setReportViewStudentEmail(e.target.value)}
                          className={`text-[10px] font-bold rounded-lg py-1.5 px-2 border focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                        >
                          <option value="">All Students</option>
                          {reportData.students.map((s: any) => (
                            <option key={s.email} value={s.email}>{s.name}</option>
                          ))}
                        </select>
                        {reportExcludedEmails.size > 0 && !reportViewStudentEmail && (
                          <span className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                            {reportExcludedEmails.size} excluded --{' '}
                            <button type="button" onClick={() => setReportExcludedEmails(new Set())} className="text-cyan-400 hover:text-cyan-300 font-bold underline cursor-pointer">
                              Show All
                            </button>
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={reportPdfDownloading}
                        onClick={handleDownloadReportPdf}
                        className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-[10px] font-black uppercase tracking-wide bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" /> {reportPdfDownloading ? 'Preparing PDF...' : 'Download PDF'}
                      </button>
                    </div>
                    {reportPdfError && (
                      <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{reportPdfError}</div>
                    )}

                    <div className="overflow-x-auto">
                      <table className={`w-full text-left text-xs divide-y ${isLightMode ? 'divide-slate-200' : 'divide-slate-800'}`}>
                        <thead>
                          <tr className={`uppercase tracking-wider font-mono text-[9px] ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                            <th className="py-2 pr-3 font-bold">Rank</th>
                            <th className="py-2 px-3 font-bold">Student</th>
                            {reportData.assignments.map((a: any) => (
                              <th key={a.id} className="py-2 px-3 font-bold whitespace-nowrap">
                                {formatAssignmentDate(a.assignedDate)}
                                <div className={`normal-case font-semibold ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>{a.title}</div>
                              </th>
                            ))}
                            <th className="py-2 px-3 font-bold whitespace-nowrap">Total (/{reportData.assignments.length * 10})</th>
                            {!reportViewStudentEmail && <th className="py-2 pl-3 text-right font-bold">Actions</th>}
                          </tr>
                        </thead>
                        <tbody className={`divide-y font-sans ${isLightMode ? 'divide-slate-200 text-slate-900' : 'divide-slate-800/60 text-slate-100'}`}>
                          {filteredStudents.map((s: any) => (
                            <tr key={s.email} className={`transition-colors ${isLightMode ? 'hover:bg-slate-50' : 'hover:bg-slate-950/20'}`}>
                              <td className="py-2.5 pr-3 font-black">{s.rank}</td>
                              <td className="py-2.5 px-3">
                                <p className="font-bold">{s.name}</p>
                              </td>
                              {s.perAssignment.map((pa: any, i: number) => (
                                <td key={i} className="py-2.5 px-3 whitespace-nowrap">
                                  {pa.state === 'missing' ? (
                                    <span className="text-red-400 font-semibold">Not submitted</span>
                                  ) : pa.state === 'pending' ? (
                                    <span className="text-slate-500 font-semibold">Pending</span>
                                  ) : (
                                    <span>
                                      <span className="font-black">{pa.score}/10</span>
                                      {pa.score <= 3 && <span className="ml-1 px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[9px] uppercase tracking-wide font-black">Not done properly</span>}
                                      {pa.isLate && <span className="ml-1 px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] uppercase tracking-wide font-black">Late</span>}
                                    </span>
                                  )}
                                </td>
                              ))}
                              <td className="py-2.5 px-3 font-black text-emerald-400 whitespace-nowrap">{s.total}/{s.maxPossible}</td>
                              {!reportViewStudentEmail && (
                                <td className="py-2.5 pl-3 text-right">
                                  <button
                                    type="button"
                                    onClick={() => setReportExcludedEmails(prev => new Set(prev).add(s.email))}
                                    className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 font-bold text-[10px] uppercase cursor-pointer"
                                    title="Exclude this student from the report"
                                  >
                                    <UserX className="w-3.5 h-3.5" /> Exclude
                                  </button>
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Off-screen, plain-styled copy of the table above used only for PDF export --
                        kept free of Tailwind utility classes (which resolve to oklch() colors in
                        this app's theme) so html2canvas can render it without any color-space
                        workarounds. Positioned off-screen rather than display:none since
                        html2canvas cannot capture a display:none element. */}
                    <div style={{ position: 'fixed', top: 0, left: '-9999px', width: '1500px' }}>
                      <div ref={reportPrintRef} style={{ fontFamily: 'Arial, Helvetica, sans-serif', background: '#ffffff', color: '#0f172a', padding: '16px' }}>
                        <h2 style={{ fontSize: '16px', fontWeight: 800, margin: '0 0 2px 0' }}>
                          {reportViewStudentEmail ? `${filteredStudents[0]?.name || ''} -- Performance Report` : `Class ${reportClass} Performance Report`}
                        </h2>
                        <p style={{ fontSize: '10px', color: '#475569', margin: '0 0 12px 0' }}>
                          {formatAssignmentDate(reportFromDate)} to {formatAssignmentDate(reportToDate)} -- generated {formatDateIST(new Date().toISOString())}
                        </p>
                        <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '9px' }}>
                          <thead>
                            <tr>
                              <th style={{ border: '1px solid #cbd5e1', padding: '4px 6px', background: '#f1f5f9', textAlign: 'left' }}>Rank</th>
                              <th style={{ border: '1px solid #cbd5e1', padding: '4px 6px', background: '#f1f5f9', textAlign: 'left' }}>Student</th>
                              {reportData.assignments.map((a: any) => (
                                <th key={a.id} style={{ border: '1px solid #cbd5e1', padding: '4px 6px', background: '#f1f5f9', textAlign: 'left', whiteSpace: 'nowrap' }}>
                                  {formatAssignmentDate(a.assignedDate)}
                                </th>
                              ))}
                              <th style={{ border: '1px solid #cbd5e1', padding: '4px 6px', background: '#f1f5f9', textAlign: 'left', whiteSpace: 'nowrap' }}>Total (/{reportData.assignments.length * 10})</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredStudents.map((s: any) => (
                              <tr key={s.email}>
                                <td style={{ border: '1px solid #e2e8f0', padding: '4px 6px', fontWeight: 700 }}>{s.rank}</td>
                                <td style={{ border: '1px solid #e2e8f0', padding: '4px 6px' }}>{s.name}</td>
                                {s.perAssignment.map((pa: any, i: number) => (
                                  <td key={i} style={{ border: '1px solid #e2e8f0', padding: '4px 6px', whiteSpace: 'nowrap' }}>
                                    {pa.state === 'missing' ? 'Not submitted' : pa.state === 'pending' ? 'Pending' : `${pa.score}/10${pa.score <= 3 ? ' (Not done properly)' : ''}${pa.isLate ? ' (Late)' : ''}`}
                                  </td>
                                ))}
                                <td style={{ border: '1px solid #e2e8f0', padding: '4px 6px', fontWeight: 700 }}>{s.total}/{s.maxPossible}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                );
              })()
            )}

            <button
              type="button"
              onClick={() => setShowPerformanceReport(false)}
              className={`w-full py-2.5 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
            >
              Close
            </button>
          </div>
        </div>
      )}

        {/* ── 1. HOME HUB INITIAL VIEW PANEL ── */}
      {activeView === 'hub' && user.studentType === 'online' && (
        <div className={`flex-1 overflow-y-auto px-4 py-10 transition-colors duration-300 ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'} scrollbar-thin`}>
          <div className="max-w-5xl mx-auto space-y-6">

            <HomeHero firstName={user.name.split(' ')[0]} studentClass={user.studentClass} studentType="online" subtitle="Online student: study at your own pace. No homework is assigned to you." />

            {/* Latest Updates box */}
            <div className={`border rounded-2xl p-5 shadow-lg flex flex-col ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h2 className={`text-sm font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <Megaphone className="w-4 h-4 text-amber-400" /> Latest Updates
              </h2>
              <div className={`mt-3 divide-y flex-1 ${isLightMode ? 'divide-slate-200' : 'divide-slate-800/60'}`}>
                {announcementsLoading ? (
                  <p className="text-[11px] font-semibold text-slate-500 py-3">Loading updates...</p>
                ) : visibleAnnouncements.length === 0 ? (
                  <p className="text-[11px] font-semibold text-slate-500 py-3">No updates posted yet.</p>
                ) : (
                  visibleAnnouncements.slice(0, 3).map((a) => (
                    <button key={a.id} onClick={() => { setOpenUpdateId(a.id); changeView('latestNews'); }} className="py-2.5 w-full text-left cursor-pointer block">
                      <p className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{a.title}{isNewUpdate(a.createdAt) && <span className="ml-1.5 text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 align-middle">New</span>}</p>
                      <p className={`text-[11px] mt-0.5 line-clamp-2 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{updateParts(a.message).summary}</p>
                    </button>
                  ))
                )}
              </div>
              <button onClick={() => changeView('latestNews')} className={`mt-2 text-[11px] font-black self-start cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}>
                View all updates →
              </button>
            </div>

            {user && <MockTestSeries token={user.token} isLightMode={isLightMode} />}

            {/* Revision box -- available to every student regardless of online/offline */}
            <button
              onClick={() => changeView('revision')}
              className={`w-full flex items-center gap-3 p-5 rounded-2xl border text-left transition duration-200 cursor-pointer bg-gradient-to-br ${isLightMode ? 'from-cyan-50 to-blue-50 border-cyan-300' : 'from-cyan-500/10 to-blue-600/10 border-cyan-500/30'}`}
            >
              <span className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-cyan-400 to-teal-400 shadow-lg shadow-cyan-500/25"><BookOpen className="w-6 h-6 text-slate-950" /></span>
              <div className="flex-1">
                <p className={`text-base font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Revision</p>
                <p className={`text-[11px] font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-300'}`}>Get a fresh 30-mark practice paper for your syllabus, timed, with instant feedback.</p>
              </div>
              <ChevronRight className={`w-5 h-5 shrink-0 ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`} />
            </button>
            {user && <RevisionLeaderboard isLightMode={isLightMode} token={user.token} currentUserEmail={user.email} />}

            {canDownloadPdf && (<button
              onClick={() => changeView('ncertDownloads')}
              className={`w-full flex items-center gap-3 p-5 rounded-2xl border text-left transition duration-200 cursor-pointer bg-gradient-to-br ${isLightMode ? 'from-slate-50 to-slate-100 border-slate-300' : 'from-slate-800/40 to-slate-900/40 border-slate-700'}`}
            >
              <span className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-violet-400 to-indigo-400 shadow-lg shadow-violet-500/25"><Download className="w-6 h-6 text-slate-950" /></span>
              <div className="flex-1">
                <p className={`text-base font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Download NCERT</p>
                <p className={`text-[11px] font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-300'}`}>Chapter-wise textbook PDFs for your class, ready to download.</p>
              </div>
              <ChevronRight className={`w-5 h-5 shrink-0 ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`} />
            </button>)}

            <div className="space-y-2">
              <h2 className={`text-sm font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Choose a Subject</h2>
              <p className={`text-xs font-medium ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Pick a subject to open its study notes.</p>
            </div>

            {onlineHomeClass === null ? (
              <div className={`rounded-2xl border p-6 text-center space-y-2 ${isLightMode ? 'bg-cyan-50 border-cyan-300' : 'bg-cyan-950/20 border-cyan-500/20'}`}>
                <p className={`text-sm font-black ${isLightMode ? 'text-cyan-800' : 'text-cyan-300'}`}>Subjects for your class aren't available yet</p>
                <p className={`text-xs font-semibold ${isLightMode ? 'text-cyan-700' : 'text-cyan-200/80'}`}>Use the Notes menu above for your registered class's content.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SUBJECT_CARDS.map((s) => {
                    const available = SUBJECT_AVAILABILITY[onlineHomeClass][s.id];
                    const Icon = s.icon;
                    return (
                      <button
                        key={s.id}
                        onClick={() => openSubject(onlineHomeClass, s.id)}
                        className={`flex items-center gap-3 p-5 rounded-2xl border text-left transition duration-200 cursor-pointer bg-gradient-to-br ${s.color} ${!available ? 'opacity-70' : ''}`}
                      >
                        <Icon className="w-7 h-7 shrink-0" />
                        <div>
                          <p className={`text-base font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{s.id}</p>
                          <p className={`text-[11px] font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-300'}`}>{available ? 'Notes available' : 'Coming soon'}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {underConstructionSubject && (
                  <div className={`rounded-2xl border p-6 text-center space-y-2 ${isLightMode ? 'bg-amber-50 border-amber-300' : 'bg-amber-950/20 border-amber-500/20'}`}>
                    <Construction className={`w-6 h-6 mx-auto ${isLightMode ? 'text-amber-600' : 'text-amber-400'}`} />
                    <p className={`text-sm font-black ${isLightMode ? 'text-amber-800' : 'text-amber-300'}`}>{underConstructionSubject} notes for Class {onlineHomeClass.replace('th', '')} are under construction</p>
                    <p className={`text-xs font-semibold ${isLightMode ? 'text-amber-700' : 'text-amber-200/80'}`}>They'll open here as soon as they're ready. Check back soon!</p>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      )}

      {activeView === 'hub' && user.studentType !== 'online' && (
        <div className={`flex-1 overflow-y-auto px-4 py-10 transition-colors duration-300 ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'} scrollbar-thin`}>
          <div className="max-w-5xl mx-auto space-y-6">

            <HomeHero firstName={user.name.split(' ')[0]} studentClass={user.studentClass} studentType={ADMIN_EMAILS.includes(user.email) ? undefined : 'offline'} />

            {isCanadianStudent && (<button
              onClick={() => changeView('canadianNotes')}
              className={`w-full flex items-center gap-4 p-5 sm:p-6 rounded-3xl border text-left transition duration-200 cursor-pointer group ${isLightMode ? 'bg-gradient-to-br from-cyan-500 to-teal-500 border-cyan-400 text-white' : 'bg-gradient-to-r from-cyan-500/20 via-teal-500/10 to-slate-900 border-cyan-500/30 text-white hover:border-cyan-400'}`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${isLightMode ? 'bg-white/20' : 'bg-cyan-500/20'}`}>
                <GraduationCap className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <p className="text-lg sm:text-xl font-black tracking-tight">Maths Notes</p>
                <p className={`text-xs sm:text-sm font-medium ${isLightMode ? 'text-white/90' : 'text-slate-300'}`}>Data Analysis: box plots, scatter plots and trend lines. Read online or download the PDF.</p>
              </div>
              <ChevronRight className="w-6 h-6 shrink-0 opacity-80 group-hover:translate-x-1 transition-transform" />
            </button>)}

            {/* Start Studying -- primary call to action (not for Canadian-board students, whose notes are provided separately) */}
            {!isCanadianStudent && (<button
              onClick={() => { setStudyingClass(null); setUnderConstructionSubject(null); changeView('startStudying'); }}
              className={`w-full flex items-center gap-4 p-6 sm:p-7 rounded-3xl border text-left transition duration-200 cursor-pointer relative overflow-hidden group ${
                isLightMode
                  ? 'bg-gradient-to-br from-cyan-500 to-teal-500 border-cyan-400 text-white hover:brightness-105'
                  : 'bg-gradient-to-r from-cyan-500/20 via-teal-500/10 to-slate-900 border-cyan-500/30 text-white hover:border-cyan-400'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${isLightMode ? 'bg-white/20' : 'bg-cyan-500/20'}`}>
                <GraduationCap className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <p className="text-lg sm:text-xl font-black tracking-tight">Start Studying</p>
                <p className={`text-xs sm:text-sm font-medium ${isLightMode ? 'text-white/90' : 'text-slate-300'}`}>Open your Maths, Physics, Chemistry & Biology notes</p>
              </div>
              <ChevronRight className="w-6 h-6 shrink-0 opacity-80 group-hover:translate-x-1 transition-transform" />
            </button>)}

            <div className={`grid grid-cols-1 gap-5 ${isCanadianStudent ? '' : 'lg:grid-cols-2'}`}>

              {/* Latest Updates box -- every student, Canadian-board students included (they only receive updates posted for them) */}
              {(<div className={`border rounded-2xl p-5 shadow-lg flex flex-col ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                <h2 className={`text-sm font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  <Megaphone className="w-4 h-4 text-amber-400" /> Latest Updates
                </h2>
                <div className={`mt-3 divide-y flex-1 ${isLightMode ? 'divide-slate-200' : 'divide-slate-800/60'}`}>
                  {announcementsLoading ? (
                    <p className="text-[11px] font-semibold text-slate-500 py-3">Loading updates...</p>
                  ) : visibleAnnouncements.length === 0 ? (
                    <p className="text-[11px] font-semibold text-slate-500 py-3">No updates posted yet.</p>
                  ) : (
                    visibleAnnouncements.slice(0, 3).map((a) => (
                      <button key={a.id} onClick={() => { setOpenUpdateId(a.id); changeView('latestNews'); }} className="py-2.5 w-full text-left cursor-pointer block">
                        <p className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{a.title}{isNewUpdate(a.createdAt) && <span className="ml-1.5 text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 align-middle">New</span>}</p>
                        <p className={`text-[11px] mt-0.5 line-clamp-2 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{updateParts(a.message).summary}</p>
                      </button>
                    ))
                  )}
                </div>
                <button onClick={() => changeView('latestNews')} className={`mt-2 text-[11px] font-black self-start cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}>
                  View all updates →
                </button>
              </div>)}

              {/* Homework Assigned box */}
              <div className={`border rounded-2xl p-5 shadow-lg flex flex-col ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                <h2 className={`text-sm font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  <FileText className="w-4 h-4 text-amber-400" /> Homework Assigned
                </h2>
                <div className={`mt-3 divide-y flex-1 ${isLightMode ? 'divide-slate-200' : 'divide-slate-800/60'}`}>
                  {assignmentsLoading ? (
                    <p className="text-[11px] font-semibold text-slate-500 py-3">Loading assignments...</p>
                  ) : recentAssignmentsForStudent.length === 0 ? (
                    <p className="text-[11px] font-semibold text-slate-500 py-3">No homework assigned yet.</p>
                  ) : (
                    recentAssignmentsForStudent.slice(0, 3).map((a) => {
                      const badge = homeworkStatusBadge(a);
                      return (
                      <div key={a.id} className="py-2.5">
                        <p className={`text-xs font-bold flex items-center gap-1.5 ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>
                          {a.title}
                          <span className={`shrink-0 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${badge.className}`}>{badge.text}</span>
                        </p>
                        {a.subject && <p className="text-[10px] font-mono text-cyan-400 mt-0.5">{a.subject}</p>}
                        {getEffectiveDeadline(a) && <p className="text-[10px] font-semibold text-amber-400 mt-0.5">Due {formatDeadline(getEffectiveDeadline(a), a.targetClass)}</p>}
                        {a.fileUrl && (
                          <a
                            href={a.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            download
                            className={`mt-1.5 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wide border transition-colors ${isLightMode ? 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20'}`}
                          >
                            <Download className="w-3 h-3" /> Download PDF
                          </a>
                        )}
                        {a.answersUrl && (<a href={a.answersUrl} target="_blank" rel="noreferrer" download className={`mt-1.5 ml-1.5 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wide border transition-colors ${isLightMode ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'}`}><Download className="w-3 h-3" /> Answers</a>)}
                      </div>
                      );
                    })
                  )}
                </div>
                <button onClick={() => changeView('homework')} className={`mt-2 text-[11px] font-black self-start cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}>
                  View all homework →
                </button>
              </div>
            </div>

            {/* Class X Mock Test Series -- below Latest Updates and Homework Assigned */}
            {user && <MockTestSeries token={user.token} isLightMode={isLightMode} />}

            {user && !ADMIN_EMAILS.includes(user.email) && !isCanadianStudent && (
              <HomeworkLeaderboard isLightMode={isLightMode} token={user.token} currentUserEmail={user.email} />
            )}
            {/* Admin has no student_class of its own, so it sees all three classes here instead of
                the single-class board every other student gets -- and only here, not in the admin
                panel, per explicit request to move this off that page. */}
            {user && ADMIN_EMAILS.includes(user.email) && (
              <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-indigo-400 mb-3">
                  <BookOpenCheck className="w-4 h-4" /> Homework Leaderboards
                </h3>
                {adminHwLeaderboardLoading && (
                  <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Loading leaderboards...</p>
                )}
                {adminHwLeaderboardError && (
                  <p className="text-xs font-bold text-red-400">{adminHwLeaderboardError}</p>
                )}
                {adminHwLeaderboardClasses && !adminHwLeaderboardLoading && (
                  <div className="space-y-5">
                    {adminHwLeaderboardClasses.map((cls) => (
                      <div key={cls.classLabel}>
                        <h4 className={`text-xs font-black uppercase tracking-wide mb-2 ${isLightMode ? 'text-slate-800' : 'text-slate-200'}`}>Class {cls.classLabel}</h4>
                        <HomeworkLeaderboardTable data={cls} isLightMode={isLightMode} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Revision box -- separate from admin-posted Homework, student-initiated on their own syllabus */}
            {!isCanadianStudent && (<button
              onClick={() => changeView('revision')}
              className={`w-full flex items-center gap-3 p-5 rounded-2xl border text-left transition duration-200 cursor-pointer bg-gradient-to-br ${isLightMode ? 'from-cyan-50 to-blue-50 border-cyan-300' : 'from-cyan-500/10 to-blue-600/10 border-cyan-500/30'}`}
            >
              <span className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-cyan-400 to-teal-400 shadow-lg shadow-cyan-500/25"><BookOpen className="w-6 h-6 text-slate-950" /></span>
              <div className="flex-1">
                <p className={`text-base font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Revision</p>
                <p className={`text-[11px] font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-300'}`}>Get a fresh 30-mark practice paper for your syllabus, timed, with instant feedback.</p>
              </div>
              <ChevronRight className={`w-5 h-5 shrink-0 ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`} />
            </button>)}
            {user && !isCanadianStudent && <RevisionLeaderboard isLightMode={isLightMode} token={user.token} currentUserEmail={user.email} />}

            {/* Download NCERT box */}
            {canDownloadPdf && !isCanadianStudent && (<button
              onClick={() => changeView('ncertDownloads')}
              className={`w-full flex items-center gap-3 p-5 rounded-2xl border text-left transition duration-200 cursor-pointer bg-gradient-to-br ${isLightMode ? 'from-slate-50 to-slate-100 border-slate-300' : 'from-slate-800/40 to-slate-900/40 border-slate-700'}`}
            >
              <span className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-violet-400 to-indigo-400 shadow-lg shadow-violet-500/25"><Download className="w-6 h-6 text-slate-950" /></span>
              <div className="flex-1">
                <p className={`text-base font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Download NCERT</p>
                <p className={`text-[11px] font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-300'}`}>Chapter-wise textbook PDFs for your class, ready to download.</p>
              </div>
              <ChevronRight className={`w-5 h-5 shrink-0 ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`} />
            </button>)}

            {/* Upload Homework box */}
            <div id="homework-upload-form" className={`border rounded-2xl p-5 sm:p-6 shadow-lg space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className={`text-sm font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  <Upload className="w-4 h-4 text-cyan-400" /> {mySubmissions.some((s) => s.assignmentId === selectedAssignmentId) ? 'Update Homework' : 'Upload Homework'}
                </h2>
                <button
                  onClick={() => changeView('homeworkGuidelines')}
                  className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-wide cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}
                >
                  <Info className="w-3 h-3" /> Guidelines
                </button>
              </div>

              {homeworkError && (
                <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2.5">{homeworkError}</div>
              )}

              <form onSubmit={handleHomeworkUpload} className="space-y-3">
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Your Homeworks (Click One To Upload)</label>
                  {recentAssignmentsForStudent.length > 0 ? (
                    <div className="space-y-1.5 max-h-64 overflow-y-auto pr-0.5">
                      {recentAssignmentsForStudent.map((a) => {
                        const badge = homeworkStatusBadge(a);
                        const isSelected = selectedAssignmentId === a.id;
                        const hasSub = !!mySubmissionByAssignment[a.id];
                        return (
                          <div
                            key={a.id}
                            className={`w-full px-3 py-2 rounded-lg border transition ${isSelected ? 'border-cyan-500 bg-cyan-500/10' : (isLightMode ? 'bg-white border-slate-200' : 'bg-slate-950 border-slate-800')}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="min-w-0">
                                <p className={`text-xs font-black truncate ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{a.title}</p>
                                <p className={`text-[10px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                                  {formatAssignmentDate(a.assignedDate)}{getEffectiveDeadline(a) ? ` • Deadline: ${formatDeadline(getEffectiveDeadline(a), a.targetClass)}` : ''}
                                </p>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className={`text-[10px] font-black uppercase tracking-wide px-2 py-1 rounded-lg ${badge.className}`}>{badge.text}</span>
                                <button
                                  type="button"
                                  onClick={() => setSelectedAssignmentId(a.id)}
                                  className="text-[10px] font-black uppercase tracking-wide px-2 py-1 rounded-lg bg-cyan-500 text-slate-950 cursor-pointer hover:bg-cyan-400 transition"
                                >
                                  {hasSub ? 'Modify' : 'Submit'}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className={`text-xs font-semibold rounded-xl py-2 px-3 border ${isLightMode ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
                      No homework assignment has been posted for your class yet.
                    </p>
                  )}
                </div>
                {selectedAssignmentId && (() => {
                  const selectedAssignment = recentAssignmentsForStudent.find((a) => a.id === selectedAssignmentId);
                  const existingSub = mySubmissionByAssignment[selectedAssignmentId];
                  if (!selectedAssignment) return null;
                  return (
                <>
                <div className={`space-y-2 rounded-xl border p-3 ${isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/60 border-slate-800'}`}>
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <p className={`text-xs font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{selectedAssignment.title}</p>
                      <p className={`text-[10px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                        {formatAssignmentDate(selectedAssignment.assignedDate)}{getEffectiveDeadline(selectedAssignment) ? ` • Deadline: ${formatDeadline(getEffectiveDeadline(selectedAssignment), selectedAssignment.targetClass)}` : ''}
                      </p>
                    </div>
                    <button type="button" onClick={() => changeView('homeworkGuidelines')} className={`text-[10px] font-black uppercase tracking-wide underline cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}>
                      Guidelines
                    </button>
                  </div>
                  {selectedAssignment.fileUrl && (
                    <a href={selectedAssignment.fileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-cyan-400 hover:text-cyan-300 cursor-pointer">
                      <Download className="w-3 h-3" /> View Assigned Homework
                    </a>
                  )}
                  {existingSub && (
                    <div className={`space-y-1 pt-2 border-t ${isLightMode ? 'border-slate-200' : 'border-slate-800'}`}>
                      <p className={`text-[10px] font-black uppercase tracking-wide ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Your Previous Submission -- Score: {typeof existingSub.aiScore === 'number' ? existingSub.aiScore : '—'}</p>
                      {existingSub.fileUrl && (
                        <a href={existingSub.fileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-cyan-400 hover:text-cyan-300 cursor-pointer">
                          <Download className="w-3 h-3" /> View What You Uploaded
                        </a>
                      )}
                      {existingSub.aiFeedback && (
                        <p className={`text-xs font-semibold whitespace-pre-line ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>{existingSub.aiFeedback}</p>
                      )}
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex gap-1.5">
                    <button type="button" onClick={() => { setHomeworkMode('photos'); startNewHomeworkSession(); }} className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${homeworkMode === 'photos' ? 'bg-cyan-500 text-slate-950' : (isLightMode ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-400')}`}>Photos</button>
                    <button type="button" onClick={() => { setHomeworkMode('pdf'); startNewHomeworkSession(); }} className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${homeworkMode === 'pdf' ? 'bg-cyan-500 text-slate-950' : (isLightMode ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-400')}`}>PDF</button>
                  </div>
                  {homeworkMode === 'photos' ? (
                    <PhotoUploader
                      key={homeworkSessionId}
                      token={user!.token}
                      sessionId={homeworkSessionId}
                      isLightMode={isLightMode}
                      disabled={homeworkUploading}
                      accent="cyan"
                      onChange={(paths, uploading, hasError) => { setHomeworkPhotoTempPaths(paths); setHomeworkPhotosUploading(uploading); setHomeworkPhotoHasError(hasError); }}
                    />
                  ) : (
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={(e) => handleHomeworkPdfPicked(e.target.files?.[0] || null)}
                      className={`w-full text-xs font-semibold file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-black file:uppercase file:cursor-pointer cursor-pointer ${isLightMode ? 'text-slate-600 file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200' : 'text-slate-400 file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700'}`}
                    />
                  )}
                </div>
                {homeworkPdfPrep && homeworkMode === 'pdf' && (
                  <p className={`text-[11px] font-bold ${isLightMode ? 'text-cyan-700' : 'text-cyan-400'}`}>{homeworkPdfPrep}</p>
                )}
                {homeworkUploading && homeworkMode === 'pdf' && (
                  <div className="space-y-1">
                    <div className={`h-2 rounded-full overflow-hidden ${isLightMode ? 'bg-slate-200' : 'bg-slate-800'}`}>
                      <div className="h-full bg-cyan-400 transition-all duration-200" style={{ width: `${homeworkUploadProgress}%` }} />
                    </div>
                    <p className={`text-[10px] font-bold text-right ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{homeworkUploadProgress}% uploaded</p>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={homeworkUploading || !!homeworkPdfPrep || homeworkPhotosUploading || (homeworkMode === 'photos' && homeworkPhotoHasError) || (homeworkMode === 'photos' ? homeworkPhotoTempPaths.length === 0 : !homeworkPdfFile) || !selectedAssignmentId}
                  className="w-full py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {homeworkUploading ? 'Uploading & Checking...' : homeworkPhotosUploading ? 'Photos still uploading...' : (homeworkMode === 'photos' && homeworkPhotoHasError) ? 'Fix failed photo first' : mySubmissions.some((s) => s.assignmentId === selectedAssignmentId) ? 'Update Homework' : 'Submit Homework'}
                </button>
                </>
                  );
                })()}
              </form>
            </div>

            <div className={`border rounded-2xl p-5 sm:p-6 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h3 className="text-sm font-black tracking-tight uppercase font-mono tracking-widest text-[#22d3ee]">
                Your Submissions ({mySubmissions.length})
              </h3>
              <div className={`mt-4 divide-y ${isLightMode ? 'divide-slate-200' : 'divide-slate-800/60'}`}>
                {homeworkLoading ? (
                  <div className="text-center py-6 text-xs font-semibold text-slate-500">Loading your submissions...</div>
                ) : mySubmissions.length === 0 ? (
                  <div className="text-center py-6 text-xs font-semibold text-slate-500">No homework submitted yet.</div>
                ) : (
                  mySubmissions.map((sub) => (
                    <div key={sub.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{sub.subject || 'Homework Submission'}</p>
                        <p className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{formatDateTimeIST(sub.submittedAt)}</p>
                        {sub.aiFeedback && (
                          <p className={`text-[10px] mt-1 whitespace-pre-line ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{sub.aiFeedback}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {sub.aiScore != null && (
                          <span className="text-xs font-black text-emerald-400">{sub.aiScore}/10</span>
                        )}
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
                          sub.status === 'pending' && sub.fileProblem ? 'bg-red-500/10 text-red-400 border border-red-500/20' : sub.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'
                        }`}>
                          {sub.status === 'pending' && sub.fileProblem ? 'upload again' : sub.status}
                        </span>
                        {sub.fileUrl && (
                          <a href={sub.fileUrl} target="_blank" rel="noreferrer" className="p-1 rounded hover:bg-cyan-500/10 text-cyan-400 hover:text-cyan-300 cursor-pointer" title="View submitted file">
                            <Eye className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {sub.status === 'checked' && sub.aiScore != null && sub.aiScore < 10 && sub.assignmentId && (
                          <button
                            type="button"
                            onClick={() => handleResubmitClick(sub)}
                            className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wide bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 cursor-pointer transition"
                            title="Add corrected or missing pages to improve this score"
                          >
                            <RefreshCw className="w-3 h-3" /> Improve Score
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ── CANADIAN MATHS NOTES ── */}
      {activeView === 'canadianNotes' && (
        <LearnCanadianMaths isLightMode={isLightMode} onBack={() => changeView('hub')} />
      )}

      {/* ── 1.1B CLASS CONTENT NOT YET AVAILABLE VIEW ── */}
      {activeView === 'classUnavailable' && (
        <div className={`flex-1 overflow-y-auto px-4 py-12 transition-colors duration-300 ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'} scrollbar-thin`}>
          <div className="max-w-md mx-auto space-y-4 text-center py-12">
            <div className={`rounded-2xl border p-8 space-y-3 ${isLightMode ? 'bg-amber-50 border-amber-300' : 'bg-amber-950/20 border-amber-500/20'}`}>
              <p className={`text-base font-black ${isLightMode ? 'text-amber-800' : 'text-amber-300'}`}>{isCanadianStudent ? 'Practice for your Canadian Maths course is coming soon' : 'Content for your class is coming soon'}</p>
              <p className={`text-sm font-semibold leading-relaxed ${isLightMode ? 'text-amber-700' : 'text-amber-200/80'}`}>
                {isCanadianStudent
                  ? 'Your Canadian Maths notes are in the Notes menu above. Practice sections for your course will be added here by your teacher. Your homework is on your Home page, and all Simulators remain open to you from the Simulator menu above.'
                  : "We're still building dedicated study notes, question banks, and self-assessment tests for your registered class. In the meantime, all Simulators remain fully open to you -- use the Simulator menu above to keep exploring."}
              </p>
            </div>
            <button
              onClick={() => changeView('hub')}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition ${isLightMode ? 'bg-slate-200 hover:bg-slate-300 text-slate-700' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* ── 1.2 PORTAL REDIRECT VIEW ── */}
      {activeView === 'portal' && (
        <div className={`flex-1 overflow-y-auto px-4 py-12 transition-colors duration-300 ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'} scrollbar-thin`}>
          <div className="max-w-4xl mx-auto space-y-8 text-center py-12">
            
            <div className="space-y-3">
              <span className={`text-xs uppercase font-black tracking-widest px-3 py-1 rounded-full border font-mono ${
                isLightMode 
                  ? 'text-cyan-800 bg-cyan-100 border-cyan-300' 
                  : 'text-[#22d3ee] bg-cyan-400/10 border border-cyan-500/20'
              }`}>
                {preparingFor === '8th' ? 'Class 8 Course' : preparingFor === '10th' ? 'Class 10 Course' : 'Competitions Course'}
              </span>
              <h1 className={`text-3xl sm:text-4xl font-black tracking-tight ${isLightMode ? 'text-slate-800' : 'text-slate-100'}`}>
                {preparingFor === '8th' ? 'Optics for Class 8' : preparingFor === '10th' ? 'Optics for Class 10' : 'Optics for Competitions'}
              </h1>
              <p className={`text-sm sm:text-base max-w-xl mx-auto font-medium ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                {preparingFor === '8th' && 'Master light straight propagation, reflection laws, shadows, and standard laws of reflection.'}
                {preparingFor === '10th' && 'Master spherical concave or convex mirrors, converging/diverging glass lenses, and NCERT light rules.'}
                {preparingFor === '12th' && 'Master high-level geometric or wave optics, prisms, lens formulas and advanced ray-tracing.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 max-w-6xl mx-auto pt-6">
              {/* Option 1: View Notes */}
              <button
                onClick={() => {
                  if (preparingFor === '12th') {
                    changeView('competitive');
                  } else {
                    changeView('learn');
                  }
                }}
                className={`flex flex-col items-center justify-center p-6 border rounded-2xl text-center group transition duration-300 transform hover:-translate-y-1 cursor-pointer shadow-xl relative overflow-hidden ${
                  isLightMode
                    ? 'bg-white border-slate-200 hover:border-cyan-400/50 hover:bg-cyan-50/20 text-slate-900'
                    : 'bg-[#0d1527] border border-slate-800 hover:border-cyan-400/50 hover:bg-[#111c34] text-slate-100'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3.5 group-hover:scale-110 transition duration-300 ${
                  isLightMode ? 'bg-cyan-50 text-cyan-600' : 'bg-cyan-500/10 text-cyan-400'
                }`}>
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className={`text-base font-bold mb-1 transition text-center leading-tight ${
                  isLightMode ? 'text-slate-800 group-hover:text-cyan-600' : 'text-slate-100 group-hover:text-cyan-400'
                }`}>
                  {preparingFor === '8th' && 'View Notes for Class 8th'}
                  {preparingFor === '10th' && 'View Notes for Class 10th'}
                  {preparingFor === '12th' && 'View Detailed Notes'}
                </h3>
                <p className={`text-[11px] font-medium leading-relaxed ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {preparingFor === '8th' && 'Read through simple, comprehensive Class 8 optics chapters.'}
                  {preparingFor === '10th' && 'Detailed study of CBSE Class 10 optics textbook theory.'}
                  {preparingFor === '12th' && 'Elite depth wave and geometric analysis.'}
                </p>
              </button>

              {/* Option 2: Optic simulator */}
              <button
                onClick={() => {
                  changeView('simulator');
                }}
                className={`flex flex-col items-center justify-center p-6 border rounded-2xl text-center group transition duration-305 transform hover:-translate-y-1 cursor-pointer shadow-xl relative overflow-hidden ${
                  isLightMode
                    ? 'bg-white border-slate-200 hover:border-teal-400/50 hover:bg-teal-50/20 text-slate-900'
                    : 'bg-[#0d1527] border border-slate-800 hover:border-teal-400/50 hover:bg-[#111c34] text-slate-100'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3.5 group-hover:scale-110 transition duration-300 ${
                  isLightMode ? 'bg-teal-50 text-teal-600' : 'bg-teal-500/10 text-teal-400'
                }`}>
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className={`text-base font-bold mb-1 transition text-center leading-tight ${
                  isLightMode ? 'text-slate-800 group-hover:text-teal-600' : 'text-slate-100 group-hover:text-teal-400'
                }`}>
                  Ray Optica
                </h3>
                <p className={`text-[11px] font-medium leading-relaxed ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Play around with ray tracing reflection and refraction in real-time.
                </p>
              </button>

              {/* Option 3: Solved NCERT (Omit for 12th/competition) */}
              {preparingFor !== '12th' && (
                <button
                  onClick={() => {
                    changeView('ncert');
                  }}
                  className={`flex flex-col items-center justify-center p-6 border rounded-2xl text-center group transition duration-305 transform hover:-translate-y-1 cursor-pointer shadow-xl relative overflow-hidden ${
                    isLightMode
                      ? 'bg-white border-slate-200 hover:border-emerald-400/50 hover:bg-emerald-50/20 text-slate-900'
                      : 'bg-[#0d1527] border border-slate-800 hover:border-emerald-400/50 hover:bg-[#111c34] text-slate-100'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3.5 group-hover:scale-110 transition duration-300 ${
                    isLightMode ? 'bg-emerald-50 text-emerald-600' : 'bg-emerald-500/10 text-emerald-400'
                  }`}>
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className={`text-base font-bold mb-1 transition text-center leading-tight ${
                    isLightMode ? 'text-slate-800 group-hover:text-emerald-600' : 'text-slate-100 group-hover:text-emerald-400'
                  }`}>
                    {preparingFor === '8th' ? 'Solved Class 8th NCERT' : preparingFor === '9th' ? 'Solved Class 9th Textbook Qs' : 'Solved Class 10th NCERT'}
                  </h3>
                  <p className={`text-[11px] font-medium leading-relaxed ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    Theoretical details, textbook numeric marks-model step answers.
                  </p>
                </button>
              )}

              {/* Option 4: Question Bank */}
              <button
                onClick={() => {
                  changeView('qbank');
                }}
                className={`flex flex-col items-center justify-center p-6 border rounded-2xl text-center group transition duration-305 transform hover:-translate-y-1 cursor-pointer shadow-xl relative overflow-hidden ${
                  isLightMode
                    ? 'bg-white border-slate-200 hover:border-amber-400/50 hover:bg-amber-50/20 text-slate-900'
                    : 'bg-[#0d1527] border border-slate-800 hover:border-amber-400/50 hover:bg-[#111c34] text-slate-100'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3.5 group-hover:scale-110 transition duration-300 ${
                  isLightMode ? 'bg-amber-50 text-amber-600' : 'bg-amber-500/10 text-amber-400'
                }`}>
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h3 className={`text-base font-bold mb-1 transition text-center leading-tight ${
                  isLightMode ? 'text-slate-800 group-hover:text-amber-600' : 'text-slate-100 group-hover:text-amber-400'
                }`}>
                  Question Bank
                </h3>
                <p className={`text-[11px] font-medium leading-relaxed ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Practice {preparingFor === '12th' ? 'JEE Advanced' : 'MCQs, Assertion, 2/3/5/4 markers'} questions.
                </p>
              </button>

              {/* Option 5: Self Assessment */}
              <button
                onClick={() => {
                  changeView('assessment');
                }}
                className={`flex flex-col items-center justify-center p-6 border rounded-2xl text-center group transition duration-305 transform hover:-translate-y-1 cursor-pointer shadow-xl relative overflow-hidden ${
                  isLightMode
                    ? 'bg-white border-slate-200 hover:border-violet-400/50 hover:bg-violet-50/20 text-slate-900'
                    : 'bg-[#0d1527] border border-slate-800 hover:border-violet-400/50 hover:bg-[#111c34] text-slate-100'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3.5 group-hover:scale-110 transition duration-300 ${
                  isLightMode ? 'bg-violet-50 text-violet-600' : 'bg-violet-500/10 text-violet-400'
                }`}>
                  <Award className="w-6 h-6" />
                </div>
                <h3 className={`text-base font-bold mb-1 transition text-center leading-tight ${
                  isLightMode ? 'text-slate-800 group-hover:text-violet-600' : 'text-slate-100 group-hover:text-violet-400'
                }`}>
                  Self Assessment
                </h3>
                <p className={`text-[11px] font-medium leading-relaxed ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Take the graded MCQ quiz to track your mastery.
                </p>
              </button>
            </div>

            <div className="pt-6">
              <button
                onClick={() => changeView('hub')}
                className={`text-xs font-bold hover:underline inline-flex items-center gap-1.5 border px-4 py-2 rounded-xl transition ${
                  isLightMode 
                    ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200' 
                    : 'bg-slate-900/50 hover:bg-slate-900 border border-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                ← Back to Home
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ── 1B. LEARN OPTICS STUDY MODULE ── */}
      {activeView === 'learn' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          {preparingFor === '10th' && (
            <div className={`shrink-0 flex items-center gap-2 px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
              <span className="text-[11px] font-black uppercase tracking-widest font-mono mr-1 text-slate-500">Chapter:</span>
              {(['light', 'electricity', 'magnetic'] as const).map((ch) => (
                <button
                  key={ch}
                  onClick={() => setPhysicsChapter10(ch)}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                    physicsChapter10 === ch
                      ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                      : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {ch === 'light' ? 'Light' : ch === 'electricity' ? 'Electricity' : 'Magnetic Effects'}
                </button>
              ))}
            </div>
          )}
          {preparingFor === '10th' && physicsChapter10 === 'magnetic' ? (
            <LearnCarbon10 key="magnetic" chapter="magnetic" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('10th'); setQbSubject('physics'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : preparingFor === '10th' && physicsChapter10 === 'electricity' ? (
            <LearnCarbon10 key="electricity" chapter="electricity" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('10th'); setQbSubject('physics'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : (
        <LearnOptics
          preparingFor={preparingFor}
          isLightMode={isLightMode}
          onLoadSimulator={(params) => {
            setGroup(params.group);
            setOpticsType(params.type);
            setObjectDist(params.objectDist);
            setFocalLength(params.focalLength);
            setObjectHeight(params.objectHeight);
            setObjectType(params.objectType);
            setActiveRays(new Set([1, 2, 3, 4]));
            setHideObject(false);
            changeView('simulator');
          }}
          onCompleteNotes={() => changeView('ncert')}
          onGoToSelfAssessment={() => changeView('assessment')}
        />
          )}
        </div>
      )}

      {/* ── 1C. LEARN CHEMISTRY STUDY MODULE ── */}
      {activeView === 'chemNotes' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          <div className={`shrink-0 flex items-center gap-2 px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <span className="text-[11px] font-black uppercase tracking-widest font-mono mr-1 text-slate-500">Chapter:</span>
            {(['reactions', 'acids', 'metals', 'carbon'] as const).map((ch) => (
              <button
                key={ch}
                onClick={() => setChemChapter10(ch)}
                className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                  chemChapter10 === ch
                    ? isLightMode ? 'bg-emerald-600 text-white' : 'bg-emerald-500 text-slate-950'
                    : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {ch === 'reactions' ? 'Chemical Reactions' : ch === 'carbon' ? 'Carbon & its Compounds' : ch === 'acids' ? 'Acids, Bases & Salts' : 'Metals & Non-metals'}
              </button>
            ))}
          </div>
          {chemChapter10 === 'carbon' || chemChapter10 === 'acids' || chemChapter10 === 'metals' ? (
            <LearnCarbon10 key={chemChapter10} chapter={chemChapter10} isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('10th'); setQbSubject('chemistry'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : (
            <LearnChemistry
              isLightMode={isLightMode}
              onCompleteNotes={() => { setQbSubject('chemistry'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setQbSubject('chemistry'); changeView('assessment'); }}
            />
          )}
        </div>
      )}

      {/* ── 1D. LEARN BIOLOGY (CLASS IX) STUDY MODULE ── */}
      {activeView === 'bioNotes' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          <div className={`shrink-0 flex flex-wrap items-center gap-2 px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <span className="text-[11px] font-black uppercase tracking-widest font-mono mr-1 text-slate-500">Chapter:</span>
            {(['cell', 'tissues', 'diversity', 'reproduction'] as const).map((ch) => (
              <button
                key={ch}
                onClick={() => setBioChapter9(ch)}
                className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                  bioChapter9 === ch
                    ? isLightMode ? 'bg-green-600 text-white' : 'bg-green-500 text-slate-950'
                    : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {ch === 'cell' ? 'Cell' : ch === 'tissues' ? 'Tissues' : ch === 'diversity' ? 'Diversity' : 'Reproduction'}
              </button>
            ))}
          </div>
          {bioChapter9 === 'reproduction' ? (
            <LearnCarbon10 key="repro9" chapter="repro9" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('biology'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : bioChapter9 === 'diversity' ? (
            <LearnDiversity9
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('biology'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('9th'); setQbSubject('biology'); changeView('assessment'); }}
            />
          ) : bioChapter9 === 'tissues' ? (
            <LearnTissues9
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('biology'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('9th'); setQbSubject('biology'); changeView('assessment'); }}
            />
          ) : (
            <LearnBiology
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('biology'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('9th'); setQbSubject('biology'); changeView('assessment'); }}
            />
          )}
        </div>
      )}

      {activeView === 'bioNotes10' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          <div className={`shrink-0 flex items-center flex-wrap gap-2 px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <span className={`text-[11px] font-black uppercase tracking-widest font-mono mr-1 ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>Chapter:</span>
            <button
              onClick={() => setBioChapter10('life-processes')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                bioChapter10 === 'life-processes'
                  ? isLightMode ? 'bg-green-600 text-white' : 'bg-green-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Life Processes
            </button>
            <button
              onClick={() => setBioChapter10('control-coordination')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                bioChapter10 === 'control-coordination'
                  ? isLightMode ? 'bg-green-600 text-white' : 'bg-green-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Control & Coordination
            </button>
            <button
              onClick={() => setBioChapter10('reproduction')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                bioChapter10 === 'reproduction'
                  ? isLightMode ? 'bg-green-600 text-white' : 'bg-green-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              How do Organisms Reproduce?
            </button>
            <button
              onClick={() => setBioChapter10('heredity')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                bioChapter10 === 'heredity'
                  ? isLightMode ? 'bg-green-600 text-white' : 'bg-green-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Heredity
            </button>
            <button
              onClick={() => setBioChapter10('environment')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                bioChapter10 === 'environment'
                  ? isLightMode ? 'bg-green-600 text-white' : 'bg-green-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Our Environment
            </button>
          </div>
          {bioChapter10 === 'environment' ? (
            <LearnCarbon10 key="environment" chapter="environment" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('10th'); setQbSubject('biology'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : bioChapter10 === 'heredity' ? (
            <LearnHeredity10
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('10th'); setQbSubject('biology'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('10th'); setQbSubject('biology'); changeView('assessment'); }}
            />
          ) : bioChapter10 === 'reproduction' ? (
            <LearnReproduction10
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('10th'); setQbSubject('biology'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('10th'); setQbSubject('biology'); changeView('assessment'); }}
            />
          ) : bioChapter10 === 'control-coordination' ? (
            <LearnControlCoordination10
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('10th'); setQbSubject('biology'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('10th'); setQbSubject('biology'); changeView('assessment'); }}
            />
          ) : (
            <LearnBiology10
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('10th'); setQbSubject('biology'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('10th'); setQbSubject('biology'); changeView('assessment'); }}
            />
          )}
        </div>
      )}

      {activeView === 'physicsNotes9' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          <div className={`shrink-0 flex items-center gap-2 px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <span className="text-[11px] font-black uppercase tracking-widest font-mono mr-1 text-slate-500">Chapter:</span>
            {(['motion', 'forces', 'energy', 'sound'] as const).map((ch) => (
              <button
                key={ch}
                onClick={() => setPhysicsChapter9(ch)}
                className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                  physicsChapter9 === ch
                    ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                    : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {ch === 'motion' ? 'Motion' : ch === 'forces' ? 'Forces' : ch === 'energy' ? 'Work & Energy' : 'Sound'}
              </button>
            ))}
          </div>
          {physicsChapter9 === 'sound' ? (
            <LearnSound9
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('physics'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('9th'); setQbSubject('physics'); changeView('assessment'); }}
            />
          ) : physicsChapter9 === 'energy' ? (
            <LearnEnergy9
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('physics'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('9th'); setQbSubject('physics'); changeView('assessment'); }}
            />
          ) : physicsChapter9 === 'forces' ? (
            <LearnForces9
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('physics'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('9th'); setQbSubject('physics'); changeView('assessment'); }}
            />
          ) : (
            <LearnPhysics9
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('physics'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('9th'); setQbSubject('physics'); changeView('assessment'); }}
            />
          )}
        </div>
      )}

      {activeView === 'foundationsNotes9' && (
        <LearnFoundations9
          isLightMode={isLightMode}
          onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('foundations'); changeView('ncert'); }}
          onGoToSelfAssessment={() => { setPreparingFor('9th'); setQbSubject('foundations'); changeView('assessment'); }}
        />
      )}

      {activeView === 'chemNotes9' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          <div className={`shrink-0 flex items-center gap-2 flex-wrap px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <span className="text-[11px] font-black uppercase tracking-widest font-mono mr-1 text-slate-500">Chapter:</span>
            {([['atom', 'Journey Inside the Atom'], ['bond', 'Atomic Foundations of Matter']] as const).map(([ch, name]) => (
              <button
                key={ch}
                onClick={() => setChemChapter9(ch)}
                className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                  chemChapter9 === ch
                    ? isLightMode ? 'bg-emerald-600 text-white' : 'bg-emerald-500 text-slate-950'
                    : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          <LearnCarbon10 key={chemChapter9} chapter={chemChapter9 === 'bond' ? 'bond9' : 'atom9'} isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('chemistry'); changeView('ncert'); }} onBack={() => changeView('hub')} />
        </div>
      )}

      {activeView === 'mathsNotes10' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          <div className={`shrink-0 flex items-center gap-2 flex-wrap px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <span className="text-[11px] font-black uppercase tracking-widest font-mono mr-1 text-slate-500">Chapter:</span>
            <button className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider cursor-pointer ${isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'}`}>Real Numbers</button>
          </div>
          <LearnCarbon10 key="realNumbers" chapter="realNumbers" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('10th'); setQbSubject('maths'); changeView('ncert'); }} onBack={() => changeView('hub')} />
        </div>
      )}

      {activeView === 'mathsNotes9' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          <div className={`shrink-0 flex items-center gap-2 flex-wrap px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <span className="text-[11px] font-black uppercase tracking-widest font-mono mr-1 text-slate-500">Chapter:</span>
            {([['circles', 'Circles'], ['propositions', 'Propositions & Converses'], ['linear', 'Two Variables, One Line'], ['algorithms', 'The World of Algorithms'], ['quadrilaterals', 'Quadrilaterals'], ['combine', 'How Quantities Combine']] as const).map(([ch, label]) => (
              <button
                key={ch}
                onClick={() => setMathsChapter9(ch)}
                className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                  mathsChapter9 === ch
                    ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                    : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {mathsChapter9 === 'combine' ? (
            <LearnCarbon10
              key="combine9"
              chapter="combine9"
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('maths'); changeView('ncert'); }}
              onBack={() => changeView('hub')}
            />
          ) : (
            <LearnCircles9
              key={mathsChapter9}
              chapter={mathsChapter9}
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('9th'); setQbSubject('maths'); changeView('ncert'); }}
              onBack={() => changeView('hub')}
            />
          )}
        </div>
      )}

      {activeView === 'mathsNotes8' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          <div className={`shrink-0 flex items-center gap-2 px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <span className={`text-[11px] font-black uppercase tracking-widest font-mono mr-1 ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>Chapter:</span>
            <button
              onClick={() => setMathsChapter8('quadrilaterals')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                mathsChapter8 === 'quadrilaterals'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Quadrilaterals
            </button>
            <button
              onClick={() => setMathsChapter8('square-and-cube')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                mathsChapter8 === 'square-and-cube'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Squares & Cubes
            </button>
            <button
              onClick={() => setMathsChapter8('fractions')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                mathsChapter8 === 'fractions'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Fractions in Disguise
            </button>
            <button
              onClick={() => setMathsChapter8('baudhayana')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                mathsChapter8 === 'baudhayana'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Baudhāyana-Pythagoras Theorem
            </button>
            <button
              onClick={() => setMathsChapter8('area')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                mathsChapter8 === 'area'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Area
            </button>
            <button
              onClick={() => setMathsChapter8('themes')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                mathsChapter8 === 'themes'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Geometric Themes
            </button>
            <button
              onClick={() => setMathsChapter8('tales')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                mathsChapter8 === 'tales'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Dots and Lines
            </button>
            <button
              onClick={() => setMathsChapter8('powerplay')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                mathsChapter8 === 'powerplay'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Power Play
            </button>
          </div>
          {mathsChapter8 === 'powerplay' ? (
            <LearnCarbon10 key="powerplay8" chapter="powerplay8" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : mathsChapter8 === 'tales' ? (
            <LearnCarbon10 key="tales8" chapter="tales8" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : mathsChapter8 === 'themes' ? (
            <LearnCarbon10 key="themes8" chapter="themes8" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : mathsChapter8 === 'area' ? (
            <LearnCarbon10 key="area8" chapter="area8" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : mathsChapter8 === 'baudhayana' ? (
            <LearnCarbon10 key="baudhayana" chapter="baudhayana" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : mathsChapter8 === 'fractions' ? (
            <LearnCarbon10 key="fractions" chapter="fractions" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : mathsChapter8 === 'square-and-cube' ? (
            <LearnMaths8SquareCube
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('assessment'); }}
            />
          ) : (
            <LearnMaths8
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('8th'); setQbSubject('maths'); changeView('assessment'); }}
            />
          )}
        </div>
      )}

      {activeView === 'scienceNotes8' && (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
          <div className={`shrink-0 flex items-center gap-2 px-4 py-2 border-b transition-colors duration-300 ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <span className={`text-[11px] font-black uppercase tracking-widest font-mono mr-1 ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>Chapter:</span>
            <button
              onClick={() => setScienceChapter8('investigative-world')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                scienceChapter8 === 'investigative-world'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Investigative World
            </button>
            <button
              onClick={() => setScienceChapter8('invisible-living-world')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                scienceChapter8 === 'invisible-living-world'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Invisible Living World
            </button>
            <button
              onClick={() => setScienceChapter8('health')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                scienceChapter8 === 'health'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Health
            </button>
            <button
              onClick={() => setScienceChapter8('matter')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                scienceChapter8 === 'matter'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Particulate Matter
            </button>
            <button
              onClick={() => setScienceChapter8('elements-compounds')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                scienceChapter8 === 'elements-compounds'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Elements & Compounds
            </button>
            <button
              onClick={() => setScienceChapter8('harmony')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                scienceChapter8 === 'harmony'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              How Nature Works in Harmony
            </button>
            <button
              onClick={() => setScienceChapter8('solutions')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                scienceChapter8 === 'solutions'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Solutes, Solvents & Solutions
            </button>
            <button
              onClick={() => setScienceChapter8('emheat')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                scienceChapter8 === 'emheat'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Electricity: Magnetic & Heating Effects
            </button>
            <button
              onClick={() => setScienceChapter8('forces')}
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                scienceChapter8 === 'forces'
                  ? isLightMode ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-slate-950'
                  : isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Exploring Forces
            </button>
          </div>
          {scienceChapter8 === 'forces' ? (
            <LearnCarbon10 key="forces" chapter="forces" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : scienceChapter8 === 'emheat' ? (
            <LearnCarbon10 key="emheat" chapter="emheat" isLightMode={isLightMode} onBack={() => changeView('hub')} />
          ) : scienceChapter8 === 'solutions' ? (
            <LearnCarbon10 key="solutions" chapter="solutions" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : scienceChapter8 === 'harmony' ? (
            <LearnCarbon10 key="harmony" chapter="harmony" isLightMode={isLightMode} onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('ncert'); }} onBack={() => changeView('hub')} />
          ) : scienceChapter8 === 'invisible-living-world' ? (
            <LearnScience8InvisibleWorld
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('assessment'); }}
            />
          ) : scienceChapter8 === 'health' ? (
            <LearnScience8Health
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('assessment'); }}
            />
          ) : scienceChapter8 === 'matter' ? (
            <LearnScience8Matter
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('assessment'); }}
            />
          ) : scienceChapter8 === 'elements-compounds' ? (
            <LearnScience8ElementsCompounds
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('assessment'); }}
            />
          ) : (
            <LearnScience8
              isLightMode={isLightMode}
              onCompleteNotes={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('ncert'); }}
              onGoToSelfAssessment={() => { setPreparingFor('8th'); setQbSubject('science'); changeView('assessment'); }}
            />
          )}
        </div>
      )}

      {/* ── 2. SOLVED NCERT QUESTIONS EXPLORER ── */}
      {activeView === 'ncert' && !bankReady && (<div className="py-24 text-center text-sm font-semibold opacity-70">Loading your questions...</div>)}
      {activeView === 'ncert' && bankReady && (
        <div 
          id="ncert-container" 
          className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin transition-colors duration-300 ${
            isLightMode ? 'bg-slate-50 text-slate-800' : 'bg-[#060b14] text-slate-100'
          }`}
        >
          <style dangerouslySetInnerHTML={{ __html: `
            #ncert-container {
              background-color: ${isLightMode ? '#f8fafc' : '#060b14'} !important;
              color: ${isLightMode ? '#1e293b' : '#f1f5f9'} !important;
            }
            #ncert-container .bg-slate-900\\/40,
            #ncert-container .bg-slate-900,
            #ncert-container .bg-slate-900\\/50 {
              background-color: ${isLightMode ? '#ffffff' : '#0f172a'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #ncert-container .bg-slate-950,
            #ncert-container .bg-\\[\\#070d18\\],
            #ncert-container .bg-\\[\\#121927\\],
            #ncert-container .bg-slate-950\\/60 {
              background-color: ${isLightMode ? '#f1f5f9' : '#020617'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #ncert-container .text-slate-100,
            #ncert-container .text-slate-200,
            #ncert-container .text-slate-250 {
              color: ${isLightMode ? '#0f172a' : '#f1f5f9'} !important;
            }
            #ncert-container .text-slate-300,
            #ncert-container .text-slate-400 {
              color: ${isLightMode ? '#475569' : '#94a3b8'} !important;
            }
            #ncert-container h2,
            #ncert-container h3,
            #ncert-container h4 {
              color: ${isLightMode ? '#0f172a' : '#ffffff'} !important;
            }
            #ncert-container .border-slate-800 {
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #ncert-container .bg-teal-500\\/10 {
              background-color: ${isLightMode ? '#f0fdf4' : 'rgba(20, 184, 166, 0.1)'} !important;
              color: ${isLightMode ? '#0d9488' : '#2dd4bf'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : 'rgba(20, 184, 166, 0.25)'} !important;
            }
            #ncert-container input {
              background-color: ${isLightMode ? '#ffffff' : '#020617'} !important;
              color: ${isLightMode ? '#0f172a' : '#ffffff'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#334155'} !important;
            }
            #ncert-container .bg-emerald-950\\/20 {
              background-color: ${isLightMode ? '#f0fdf4' : 'rgba(6, 95, 70, 0.2)'} !important;
              border-color: ${isLightMode ? '#bbf7d0' : 'rgba(16, 185, 129, 0.25)'} !important;
              color: ${isLightMode ? '#166534' : '#34d399'} !important;
            }
            #ncert-container .bg-cyan-950\\/20 {
              background-color: ${isLightMode ? '#ecfeff' : 'rgba(8, 47, 73, 0.2)'} !important;
              border-color: ${isLightMode ? '#cffafe' : 'rgba(6, 182, 212, 0.25)'} !important;
              color: ${isLightMode ? '#0e7490' : '#22d3ee'} !important;
            }
            #ncert-container .text-emerald-250 {
              color: ${isLightMode ? '#15803d' : '#a7f3d0'} !important;
            }
            #ncert-container .text-cyan-205 {
              color: ${isLightMode ? '#0369a1' : '#bae6fd'} !important;
            }
            #ncert-container button:hover {
              background-color: ${isLightMode ? '#f8fafc' : '#1e293b'} !important;
            }
          ` }} />
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Search Header widget */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/40 border border-slate-800 p-6 rounded-2xl">
              <div className="space-y-1">
                <h2 className="text-xl font-black text-slate-100 tracking-tight flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-teal-400" />
                  {preparingFor === '9th' || (preparingFor === '8th' && (qbSubject === 'maths' || qbSubject === 'science')) || (preparingFor === '10th' && qbSubject === 'biology') ? 'Solved Textbook Questions' : 'Solved NCERT Questions'}
                </h2>
                <p className="text-sm font-semibold text-slate-300">
                  {preparingFor === '10th' && qbSubject === 'biology'
                    ? `Search & study official ${bioChapter10 === 'environment' ? 'Our Environment' : bioChapter10 === 'heredity' ? 'Heredity' : bioChapter10 === 'reproduction' ? 'How do Organisms Reproduce?' : bioChapter10 === 'control-coordination' ? 'Control & Coordination' : 'Life Processes'} textbook questions with exact step-by-step solutions.`
                    : <>Search & study official {preparingFor === '8th' && (qbSubject === 'maths' || qbSubject === 'science') ? 'Class 8' : preparingFor === '8th' ? 'Class VIII' : preparingFor === '9th' ? 'Class IX' : 'Class X'} {preparingFor === '8th' && qbSubject === 'maths' ? (mathsChapter8 === 'powerplay' ? 'Power Play' : mathsChapter8 === 'tales' ? 'Tales by Dots and Lines' : mathsChapter8 === 'themes' ? 'Exploring Some Geometric Themes' : mathsChapter8 === 'area' ? 'Area' : mathsChapter8 === 'baudhayana' ? 'Baudhāyana-Pythagoras Theorem' : mathsChapter8 === 'fractions' ? 'Fractions in Disguise' : mathsChapter8 === 'square-and-cube' ? 'Squares & Cubes' : 'Quadrilaterals') : preparingFor === '8th' && qbSubject === 'science' ? (scienceChapter8 === 'invisible-living-world' ? 'The Invisible Living World Beyond Our Naked Eye' : scienceChapter8 === 'health' ? 'Health: The Ultimate Treasure' : scienceChapter8 === 'matter' ? 'Particulate Nature of Matter' : scienceChapter8 === 'forces' ? 'Exploring Forces' : scienceChapter8 === 'solutions' ? 'The Amazing World of Solutes, Solvents, and Solutions' : scienceChapter8 === 'harmony' ? 'How Nature Works in Harmony' : scienceChapter8 === 'elements-compounds' ? 'Nature of Matter: Elements, Compounds, and Mixtures' : 'Exploring the Investigative World of Science') : preparingFor === '9th' && qbSubject === 'physics' ? (physicsChapter9 === 'sound' ? 'Sound Waves' : physicsChapter9 === 'energy' ? 'Work, Energy and Simple Machines' : physicsChapter9 === 'forces' ? 'Forces' : 'Describing Motion Around Us') : preparingFor === '9th' && qbSubject === 'maths' ? (mathsChapter9 === 'combine' ? 'How Quantities Combine' : mathsChapter9 === 'quadrilaterals' ? 'Quadrilaterals' : mathsChapter9 === 'algorithms' ? 'The World of Algorithms' : mathsChapter9 === 'linear' ? 'Two Variables, One Line' : mathsChapter9 === 'propositions' ? 'Propositions and their Converses' : 'Circles') : preparingFor === '9th' && qbSubject === 'chemistry' ? (chemChapter9 === 'bond' ? 'Atomic Foundations of Matter' : 'Journey Inside the Atom') : preparingFor === '9th' && qbSubject === 'foundations' ? 'How Science Works' : preparingFor === '9th' && bioChapter9 === 'reproduction' ? 'Reproduction: How Life Continues' : preparingFor === '9th' && bioChapter9 === 'diversity' ? 'Patterns in Life: Diversity and Classification' : preparingFor === '9th' && bioChapter9 === 'tissues' ? 'Tissues in Action' : preparingFor === '9th' ? 'Cell' : preparingFor === '10th' && qbSubject === 'chemistry' ? (chemChapter10 === 'carbon' ? 'Carbon and its Compounds' : chemChapter10 === 'acids' ? 'Acids, Bases and Salts' : chemChapter10 === 'metals' ? 'Metals and Non-metals' : 'Chemical Reactions and Equations') : preparingFor === '10th' && qbSubject === 'maths' ? 'Maths Real Numbers' : preparingFor === '10th' && physicsChapter10 === 'electricity' ? 'Electricity' : physicsChapter10 === 'magnetic' ? 'Magnetic Effects of Electric Current' : 'Light'} textbook questions with exact step-by-step solutions.</>}
                </p>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-black border border-emerald-500/20 uppercase tracking-widest leading-none block w-fit">
                    CBSE Board Evaluation Standard (Step-by-Step Marks Model)
                  </span>
                </div>
              </div>
              <input
                type="text"
                placeholder="Search numericals..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="px-4 py-2.5 text-sm bg-slate-950 border border-slate-800 rounded-xl text-slate-200 outline-none focus:border-teal-500/80 w-64 transition font-medium"
              />
            </div>

            {preparingFor === '10th' && qbSubject === 'maths' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button className="px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider bg-cyan-500 text-slate-950">Real Numbers</button>
              </div>
            )}

            {preparingFor === '10th' && qbSubject === 'chemistry' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setChemChapter10('reactions')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'reactions' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Chemical Reactions</button>
                <button onClick={() => setChemChapter10('acids')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'acids' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Acids, Bases & Salts</button>
                <button onClick={() => setChemChapter10('metals')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'metals' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Metals & Non-metals</button>
                <button onClick={() => setChemChapter10('carbon')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'carbon' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Carbon & its Compounds</button>
              </div>
            )}

            {preparingFor === '10th' && qbSubject === 'physics' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setPhysicsChapter10('light')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter10 === 'light' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Light</button>
                <button onClick={() => setPhysicsChapter10('electricity')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter10 === 'electricity' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Electricity</button>
                <button onClick={() => setPhysicsChapter10('magnetic')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter10 === 'magnetic' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Magnetic Effects</button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'chemistry' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setChemChapter9('atom')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter9 === 'atom' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Journey Inside the Atom</button>
                <button onClick={() => setChemChapter9('bond')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter9 === 'bond' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Atomic Foundations of Matter</button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'biology' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setBioChapter9('cell')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'cell' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Cell</button>
                <button onClick={() => setBioChapter9('tissues')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'tissues' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Tissues in Action</button>
                <button onClick={() => setBioChapter9('diversity')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'diversity' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Diversity & Classification</button>
                <button onClick={() => setBioChapter9('reproduction')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'reproduction' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Reproduction</button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'physics' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setPhysicsChapter9('motion')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'motion' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Motion</button>
                <button onClick={() => setPhysicsChapter9('forces')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'forces' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Forces</button>
                <button onClick={() => setPhysicsChapter9('energy')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'energy' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Work & Energy</button>
                <button onClick={() => setPhysicsChapter9('sound')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'sound' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Sound</button>
              </div>
            )}

            {preparingFor === '10th' && qbSubject === 'biology' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button
                  onClick={() => setBioChapter10('life-processes')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'life-processes' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Life Processes
                </button>
                <button
                  onClick={() => setBioChapter10('control-coordination')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'control-coordination' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Control & Coordination
                </button>
                <button
                  onClick={() => setBioChapter10('reproduction')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'reproduction' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  How do Organisms Reproduce?
                </button>
                <button
                  onClick={() => setBioChapter10('heredity')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'heredity' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Heredity
                </button>
                <button
                  onClick={() => setBioChapter10('environment')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'environment' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Our Environment
                </button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'maths' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setMathsChapter9('circles')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'circles' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Circles</button>
                <button onClick={() => setMathsChapter9('propositions')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'propositions' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Propositions & Converses</button>
                <button onClick={() => setMathsChapter9('linear')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'linear' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Two Variables, One Line</button>
                <button onClick={() => setMathsChapter9('algorithms')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'algorithms' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>The World of Algorithms</button>
                <button onClick={() => setMathsChapter9('quadrilaterals')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'quadrilaterals' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Quadrilaterals</button>
                <button onClick={() => setMathsChapter9('combine')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'combine' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>How Quantities Combine</button>
              </div>
            )}

            {preparingFor === '8th' && qbSubject === 'maths' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button
                  onClick={() => setMathsChapter8('quadrilaterals')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'quadrilaterals' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Quadrilaterals
                </button>
                <button
                  onClick={() => setMathsChapter8('square-and-cube')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'square-and-cube' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Squares & Cubes
                </button>
                <button
                  onClick={() => setMathsChapter8('fractions')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'fractions' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Fractions in Disguise
                </button>
                <button
                  onClick={() => setMathsChapter8('baudhayana')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'baudhayana' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Baudhāyana-Pythagoras Theorem
                </button>
                <button
                  onClick={() => setMathsChapter8('area')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'area' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Area
                </button>
                <button
                  onClick={() => setMathsChapter8('themes')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'themes' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Geometric Themes
                </button>
                <button
                  onClick={() => setMathsChapter8('tales')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'tales' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Dots and Lines
                </button>
                <button
                  onClick={() => setMathsChapter8('powerplay')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'powerplay' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Power Play
                </button>
              </div>
            )}

            {preparingFor === '8th' && qbSubject === 'science' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button
                  onClick={() => setScienceChapter8('investigative-world')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'investigative-world' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Investigative World
                </button>
                <button
                  onClick={() => setScienceChapter8('invisible-living-world')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'invisible-living-world' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Invisible Living World
                </button>
                <button
                  onClick={() => setScienceChapter8('health')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'health' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Health
                </button>
                <button
                  onClick={() => setScienceChapter8('matter')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'matter' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Particulate Matter
                </button>
                <button
                  onClick={() => setScienceChapter8('elements-compounds')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'elements-compounds' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Elements & Compounds
                </button>
                <button
                  onClick={() => setScienceChapter8('harmony')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'harmony' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  How Nature Works in Harmony
                </button>
                <button
                  onClick={() => setScienceChapter8('solutions')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'solutions' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Solutes, Solvents & Solutions
                </button>
                <button
                  onClick={() => setScienceChapter8('forces')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'forces' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Exploring Forces
                </button>
              </div>
            )}

            {/* Accordion Questions List */}
            <div className="space-y-4">
              {activeQuestions.ncert.filter(q => {
                const query = searchQuery.toLowerCase();
                return (
                  q.question.toLowerCase().includes(query) || 
                  q.questionNumber.toLowerCase().includes(query)
                );
              }).map(q => {
                const isOpen = selectedNCERTQuestionId === q.id;
                return (
                  <div key={q.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition shadow-lg">
                    {/* Header bar button */}
                    <button
                      onClick={() => setSelectedNCERTQuestionId(isOpen ? null : q.id)}
                      className="w-full text-left p-5 flex items-center justify-between hover:bg-slate-800 transition-all cursor-pointer"
                    >
                      <div className="space-y-2 pr-4">
                        <span className="px-2.5 py-0.5 text-xs uppercase tracking-widest font-mono font-black bg-teal-500/10 text-teal-400 rounded border border-teal-500/25">
                          {q.questionNumber}
                        </span>
                        <h3 className="text-base font-bold text-slate-200 leading-snug">
                          {mt(q.question)}
                        </h3>
                      </div>
                      <div className={`w-8 h-8 rounded-full border border-slate-800 flex items-center justify-center shrink-0 transition-transform ${isOpen ? 'rotate-90 bg-teal-500/10 border-teal-500/25 text-teal-400 font-extrabold' : 'text-slate-400'}`}>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </button>

                    {/* Expandable Worked Content */}
                    {isOpen && (
                      <div className="p-6 border-t border-slate-800 bg-[#070d18] space-y-5">

                        {/* Figure drawn from the question data (Circles) */}
                        <QuestionFigure q={q as any} />

                        {/* These figures belong to the Quadrilaterals questions only (they are picked by question number) */}
                        {preparingFor === '8th' && qbSubject === 'maths' && mathsChapter8 === 'quadrilaterals' && (
                          <div className="space-y-2">
                            <span className="text-xs font-black text-slate-300 uppercase tracking-widest block font-mono">Figure</span>
                            <div className="max-w-sm mx-auto">
                              <Maths8SolvedDiagram questionId={q.id} isLightMode={isLightMode} />
                            </div>
                          </div>
                        )}

                        {/* Given values */}
                        <div className="space-y-2">
                          <span className="text-xs font-black text-slate-300 uppercase tracking-widest block font-mono">1. {(preparingFor === '9th' && qbSubject !== 'physics') || (preparingFor === '8th' && qbSubject === 'science') ? 'Key Concept / Context' : 'Extracted Values (Prior to substitution)'}</span>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {Object.entries(q.given).map(([key, val]) => (
                              <div key={key} className="bg-[#121927] border border-slate-800 p-3 rounded-xl">
                                <span className="text-xs text-slate-300 font-bold uppercase block mb-1 font-mono">{key}</span>
                                <span className="text-sm font-black text-slate-100 font-mono">{mt(val)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Equations block */}
                        <div className="space-y-3 bg-slate-950/60 rounded-xl p-4.5 border border-slate-800">
                          <div>
                            <span className="text-xs font-black text-slate-300 uppercase tracking-widest block font-mono mb-1">2. {preparingFor === '9th' && qbSubject === 'physics' ? 'Applied Formula' : preparingFor === '9th' ? 'Key Concept Used' : preparingFor === '10th' && qbSubject === 'chemistry' ? 'Applied Concept / Reaction Pattern' : preparingFor === '10th' && qbSubject === 'biology' ? 'Key Concept Used' : preparingFor === '8th' && qbSubject === 'science' ? 'Key Concept Used' : qbSubject === 'maths' && (preparingFor === '10th' || preparingFor === '8th') ? 'Result or Method Used' : 'Applied Mirror / Lens Formula'}</span>
                            <span className="text-sm font-black text-yellow-300 font-mono bg-yellow-400/5 border border-yellow-400/15 py-1.5 px-3.5 rounded-xl inline-block">
                              {renderTextWithFractions(q.formulaUsed)}
                            </span>
                          </div>

                          <div className="space-y-2 pt-2">
                            <span className="text-xs font-black text-slate-300 uppercase tracking-widest block font-mono">3. {(preparingFor === '9th' && qbSubject !== 'physics') || (preparingFor === '8th' && qbSubject === 'science') ? 'Step-by-Step Explanation' : 'Mathematical Progression Steps'}</span>
                            <div className="space-y-2 pl-2">
                              {q.derivationSteps.map((step, sIdx) => (
                                <div key={sIdx} className="text-sm text-slate-250 font-medium leading-snug font-mono flex gap-2">
                                  <span className="text-slate-400 font-extrabold">{sIdx + 1}.</span>
                                  <span>{renderTextWithFractions(step.replace(/^\d+\.\s*/, ''))}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Outcomes */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                          <div className="bg-emerald-950/20 border border-emerald-500/25 rounded-xl p-4.5">
                            <span className="text-xs uppercase tracking-wider text-emerald-400 font-bold block font-mono mb-1">🎯 {(preparingFor === '9th' && qbSubject !== 'physics') || (preparingFor === '10th' && qbSubject === 'chemistry') || (preparingFor === '8th' && qbSubject === 'science') ? 'FINAL ANSWER' : 'FINAL NUMERICAL CONCLUSION'}</span>
                            <p className="text-sm text-emerald-250 leading-relaxed font-semibold">{mt(q.finalAnswer)}</p>
                          </div>

                          {q.conceptualTip && (
                            <div className="bg-cyan-950/20 border border-cyan-500/25 rounded-xl p-4.5">
                              <span className="text-xs uppercase tracking-wider text-cyan-400 font-bold block font-mono mb-1">💡 NOTE</span>
                              <p className="text-sm text-cyan-205 leading-relaxed font-semibold">{mt(q.conceptualTip)}</p>
                            </div>
                          )}
                        </div>

                        {/* Interactive trigger shortcut -- only meaningful for the Physics/Optics dataset,
                            since these presets are ray-optics simulator variables and the Chemistry/
                            Biology datasets reuse the same 1-4 id range for unrelated questions. */}
                        {!(preparingFor === '10th' && qbSubject === 'chemistry') && qbSubject !== 'maths' && preparingFor !== '9th' && !(preparingFor === '8th' && qbSubject === 'science') && (
                        <div className="flex justify-end pt-3 border-t border-slate-800">
                          <button
                            onClick={() => {
                              if (q.id === 1) { // rearview mirror (convex, u = -5m, R = 3m, f = +1.5m -> 150 scaled)
                                setGroup('mirror');
                                setOpticsType('convex-mirror');
                                setObjectDist(250);
                                setFocalLength(75);
                                setObjectHeight(80);
                                setObjectType('arrow');
                              } else if (q.id === 2) { // concave mirror (f = -15cm -> 150, u = -25cm -> 250)
                                setGroup('mirror');
                                setOpticsType('concave-mirror');
                                setObjectDist(250);
                                setFocalLength(150);
                                setObjectHeight(100);
                                setObjectType('arrow');
                              } else if (q.id === 3) { // concave lens (f = -15cm, u = -30cm, v = -10cm)
                                setGroup('lens');
                                setOpticsType('concave-lens');
                                setObjectDist(300);
                                setFocalLength(150);
                                setObjectHeight(80);
                                setObjectType('arrow');
                              } else if (q.id === 4) { // convex lens (f = 100, u = 150)
                                setGroup('lens');
                                setOpticsType('convex-lens');
                                setObjectDist(150);
                                setFocalLength(100);
                                setObjectHeight(60);
                                setObjectType('arrow');
                              }
                              setActiveRays(new Set([1, 2, 3, 4]));
                              setHideObject(false);
                              setActiveView('simulator');
                            }}
                            className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-black text-slate-950 bg-gradient-to-r from-cyan-404 to-teal-400 hover:from-cyan-300 hover:to-teal-300 shadow-md shadow-cyan-500/10 cursor-pointer hover:scale-[1.02] active:scale-95 transition"
                          >
                            <Zap className="w-3.5 h-3.5" />
                            Load Variables to Interactive Simulator
                          </button>
                        </div>
                        )}

                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Sequential pipeline next step */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
              <div className="space-y-0.5 text-left">
                <span className="text-[10px] uppercase font-mono font-black text-cyan-400 bg-cyan-400/10 px-2.5 py-0.5 rounded border border-cyan-500/20">Next Chapter Milestone</span>
                <h4 className="text-base font-bold text-slate-100 mt-1">{preparingFor === '9th' || (preparingFor === '8th' && (qbSubject === 'maths' || qbSubject === 'science')) || (preparingFor === '10th' && qbSubject === 'biology') ? 'Solved Textbook Exercises Completed!' : 'Solved NCERT Exercises Completed!'}</h4>
                <p className="text-xs text-slate-400 font-semibold">You have thoroughly reviewed all solved steps. Next, put your {preparingFor === '9th' ? (qbSubject === 'physics' ? (physicsChapter9 === 'sound' ? 'sound' : physicsChapter9 === 'energy' ? 'work and energy' : physicsChapter9 === 'forces' ? 'forces' : 'motion') : qbSubject === 'maths' ? (mathsChapter9 === 'combine' ? 'weighted mean and data' : mathsChapter9 === 'quadrilaterals' ? 'quadrilaterals' : mathsChapter9 === 'algorithms' ? 'the world of algorithms' : mathsChapter9 === 'linear' ? 'two variables, one line' : mathsChapter9 === 'propositions' ? 'propositions and converses' : 'circles') : qbSubject === 'chemistry' ? (chemChapter9 === 'bond' ? 'chemical bonding' : 'atomic structure') : qbSubject === 'foundations' ? 'science' : bioChapter9 === 'reproduction' ? 'reproduction' : bioChapter9 === 'diversity' ? 'diversity and classification' : bioChapter9 === 'tissues' ? 'tissues' : 'biology') : preparingFor === '10th' && qbSubject === 'maths' ? 'real numbers' : preparingFor === '10th' && qbSubject === 'chemistry' ? 'chemistry' : preparingFor === '10th' && qbSubject === 'biology' ? (bioChapter10 === 'heredity' ? 'heredity' : bioChapter10 === 'reproduction' ? 'how do organisms reproduce' : bioChapter10 === 'control-coordination' ? 'control & coordination' : 'life processes') : preparingFor === '8th' && qbSubject === 'maths' ? (mathsChapter8 === 'powerplay' ? 'exponents and powers' : mathsChapter8 === 'tales' ? 'data handling' : mathsChapter8 === 'themes' ? 'geometry' : mathsChapter8 === 'area' ? 'area' : mathsChapter8 === 'baudhayana' ? 'Pythagoras theorem' : mathsChapter8 === 'fractions' ? 'percentage' : mathsChapter8 === 'square-and-cube' ? 'squares and cubes' : 'quadrilateral') : preparingFor === '8th' && qbSubject === 'science' ? 'scientific method' : 'optics'} concepts to the test in the Question Bank.</p>
              </div>
              <button
                onClick={() => changeView('qbank')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 text-slate-950 font-black text-xs uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 shadow-lg active:scale-95 whitespace-nowrap animate-pulse"
              >
                Proceed to Question Bank
                <ChevronRight className="w-4 h-4 font-bold" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ── 3. COMPREHENSIVE PRACTICE QUESTION BANK VIEW ── */}
      {activeView === 'qbank' && !bankReady && (<div className="py-24 text-center text-sm font-semibold opacity-70">Loading your questions...</div>)}
      {activeView === 'qbank' && bankReady && (
        <div 
          id="qbank-container" 
          className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin transition-colors duration-300 ${
            isLightMode ? 'bg-slate-50 text-slate-800' : 'bg-[#060b14] text-slate-100'
          }`}
        >
          <style dangerouslySetInnerHTML={{ __html: `
            #qbank-container {
              background-color: ${isLightMode ? '#f8fafc' : '#060b14'} !important;
              color: ${isLightMode ? '#1e293b' : '#f1f5f9'} !important;
            }
            #qbank-container .bg-slate-900\\/40,
            #qbank-container .bg-slate-900,
            #qbank-container .bg-slate-900\\/50,
            #qbank-container .from-slate-900.to-slate-950,
            #qbank-container .from-slate-900\\/40 {
              background-color: ${isLightMode ? '#ffffff' : '#0f172a'} !important;
              background-image: none !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #qbank-container .bg-slate-950,
            #qbank-container .bg-slate-950\\/80,
            #qbank-container .bg-slate-950\\/60,
            #qbank-container .bg-\\[\\#070e1a\\],
            #qbank-container .bg-slate-900\\/30 {
              background-color: ${isLightMode ? '#f1f5f9' : '#020617'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #qbank-container .bg-\\[\\#0b101c\\],
            #qbank-container .bg-\\[\\#070b14\\] {
              background-color: ${isLightMode ? '#f1f5f9' : '#0b101c'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #qbank-container .text-slate-100,
            #qbank-container .text-slate-101,
            #qbank-container .text-slate-200,
            #qbank-container .text-slate-250 {
              color: ${isLightMode ? '#0f172a' : '#f1f5f9'} !important;
            }
            #qbank-container .text-slate-300,
            #qbank-container .text-slate-400 {
              color: ${isLightMode ? '#475569' : '#94a3b8'} !important;
            }
            #qbank-container h2,
            #qbank-container h3,
            #qbank-container h4 {
              color: ${isLightMode ? '#0f172a' : '#ffffff'} !important;
            }
            #qbank-container .border-slate-800,
            #qbank-container .border-slate-805 {
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #qbank-container button:hover {
              background-color: ${isLightMode ? '#f8fafc' : '#1e293b'} !important;
            }
            #qbank-container input {
              background-color: ${isLightMode ? '#ffffff' : '#020617'} !important;
              color: ${isLightMode ? '#0f172a' : '#ffffff'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#334155'} !important;
            }
            #qbank-container .bg-amber-500\\/10 {
              background-color: ${isLightMode ? '#fef3c7' : 'rgba(245, 158, 11, 0.1)'} !important;
              color: ${isLightMode ? '#b45309' : '#f59e0b'} !important;
              border-color: ${isLightMode ? '#f59e0b' : 'rgba(245, 158, 11, 0.15)'} !important;
            }
            #qbank-container .bg-emerald-500\\/10 {
              background-color: ${isLightMode ? '#d1fae5' : 'rgba(16, 185, 129, 0.1)'} !important;
              color: ${isLightMode ? '#047857' : '#10b981'} !important;
              border-color: ${isLightMode ? '#10b981' : 'rgba(16, 185, 129, 0.15)'} !important;
            }
            #qbank-container .border-emerald-500\\/20,
            #qbank-container .border-emerald-500\\/25 {
              border-color: ${isLightMode ? '#10b981' : 'rgba(16, 185, 129, 0.2)'} !important;
            }
            #qbank-container .border-cyan-500\\/20,
            #qbank-container .border-cyan-500\\/25 {
              border-color: ${isLightMode ? '#06b6d4' : 'rgba(6, 180, 212, 0.2)'} !important;
            }
            #qbank-container .bg-emerald-950\\/20 {
              background-color: ${isLightMode ? '#f0fdf4' : 'rgba(6, 95, 70, 0.2)'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : 'rgba(16, 185, 129, 0.25)'} !important;
              color: ${isLightMode ? '#166534' : '#34d399'} !important;
            }
            #qbank-container .bg-cyan-950\\/20 {
              background-color: ${isLightMode ? '#ecfeff' : 'rgba(8, 47, 73, 0.2)'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : 'rgba(6, 182, 212, 0.25)'} !important;
              color: ${isLightMode ? '#0e7490' : '#22d3ee'} !important;
            }
            #qbank-container .bg-rose-950\\/20 {
              background-color: ${isLightMode ? '#fff1f2' : 'rgba(136, 19, 55, 0.2)'} !important;
              color: ${isLightMode ? '#be123c' : '#fda4af'} !important;
            }
          ` }} />
          <div className="max-w-5xl mx-auto space-y-6">
            
            {/* Header control banner */}
            <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-xl font-black text-slate-101 tracking-tight flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-amber-500 inline-block animate-pulse shrink-0" />
                  Board Exam Question Bank
                </h2>
                <p className="text-xs font-semibold text-slate-400">
                  Select key evaluative formats to examine your formulas, diagram rules, and definitions.
                </p>
              </div>

              {/* Select Category Pills */}
              <div className="flex flex-wrap gap-1 border border-slate-805 bg-slate-950/80 p-1.5 rounded-2xl">
                {(preparingFor === '12th'
                  ? [
                      { id: 'quiz' as const, label: 'IIT JEE & NEET MCQs' }
                    ]
                  : [
                      { id: 'quiz' as const, label: 'MCQs' },
                      { id: 'assertion' as const, label: 'Assertion & Reason' },
                      { id: 'veryshort' as const, label: 'Very Short (2 Marks)' },
                      { id: 'short' as const, label: 'Short (3 Marks)' },
                      { id: 'long' as const, label: `Long (${longMarks} Marks)` },
                      { id: 'competency' as const, label: 'Competency (4 Marks)' },
                    ]
                ).map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => { setQbankCategory(cat.id); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap transition cursor-pointer select-none ${
                      qbankCategory === cat.id
                        ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black shadow-md shadow-yellow-500/10'
                        : (isLightMode ? 'bg-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100' : 'bg-transparent text-slate-400 hover:text-slate-101 hover:bg-slate-900/50')
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {preparingFor === '10th' && qbSubject === 'maths' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button className="px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider bg-cyan-500 text-slate-950">Real Numbers</button>
              </div>
            )}

            {preparingFor === '10th' && qbSubject === 'chemistry' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setChemChapter10('reactions')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'reactions' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Chemical Reactions</button>
                <button onClick={() => setChemChapter10('acids')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'acids' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Acids, Bases & Salts</button>
                <button onClick={() => setChemChapter10('metals')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'metals' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Metals & Non-metals</button>
                <button onClick={() => setChemChapter10('carbon')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'carbon' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Carbon & its Compounds</button>
              </div>
            )}

            {preparingFor === '10th' && qbSubject === 'physics' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setPhysicsChapter10('light')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter10 === 'light' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Light</button>
                <button onClick={() => setPhysicsChapter10('electricity')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter10 === 'electricity' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Electricity</button>
                <button onClick={() => setPhysicsChapter10('magnetic')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter10 === 'magnetic' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Magnetic Effects</button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'chemistry' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setChemChapter9('atom')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter9 === 'atom' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Journey Inside the Atom</button>
                <button onClick={() => setChemChapter9('bond')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter9 === 'bond' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Atomic Foundations of Matter</button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'biology' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setBioChapter9('cell')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'cell' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Cell</button>
                <button onClick={() => setBioChapter9('tissues')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'tissues' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Tissues in Action</button>
                <button onClick={() => setBioChapter9('diversity')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'diversity' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Diversity & Classification</button>
                <button onClick={() => setBioChapter9('reproduction')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'reproduction' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Reproduction</button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'physics' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setPhysicsChapter9('motion')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'motion' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Motion</button>
                <button onClick={() => setPhysicsChapter9('forces')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'forces' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Forces</button>
                <button onClick={() => setPhysicsChapter9('energy')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'energy' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Work & Energy</button>
                <button onClick={() => setPhysicsChapter9('sound')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'sound' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Sound</button>
              </div>
            )}

            {preparingFor === '10th' && qbSubject === 'biology' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button
                  onClick={() => setBioChapter10('life-processes')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'life-processes' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Life Processes
                </button>
                <button
                  onClick={() => setBioChapter10('control-coordination')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'control-coordination' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Control & Coordination
                </button>
                <button
                  onClick={() => setBioChapter10('reproduction')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'reproduction' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  How do Organisms Reproduce?
                </button>
                <button
                  onClick={() => setBioChapter10('heredity')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'heredity' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Heredity
                </button>
                <button
                  onClick={() => setBioChapter10('environment')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'environment' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Our Environment
                </button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'maths' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setMathsChapter9('circles')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'circles' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Circles</button>
                <button onClick={() => setMathsChapter9('propositions')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'propositions' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Propositions & Converses</button>
                <button onClick={() => setMathsChapter9('linear')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'linear' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Two Variables, One Line</button>
                <button onClick={() => setMathsChapter9('algorithms')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'algorithms' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>The World of Algorithms</button>
                <button onClick={() => setMathsChapter9('quadrilaterals')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'quadrilaterals' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Quadrilaterals</button>
                <button onClick={() => setMathsChapter9('combine')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'combine' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>How Quantities Combine</button>
              </div>
            )}

            {preparingFor === '8th' && qbSubject === 'maths' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button
                  onClick={() => setMathsChapter8('quadrilaterals')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'quadrilaterals' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Quadrilaterals
                </button>
                <button
                  onClick={() => setMathsChapter8('square-and-cube')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'square-and-cube' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Squares & Cubes
                </button>
                <button
                  onClick={() => setMathsChapter8('fractions')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'fractions' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Fractions in Disguise
                </button>
                <button
                  onClick={() => setMathsChapter8('baudhayana')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'baudhayana' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Baudhāyana-Pythagoras Theorem
                </button>
                <button
                  onClick={() => setMathsChapter8('area')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'area' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Area
                </button>
                <button
                  onClick={() => setMathsChapter8('themes')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'themes' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Geometric Themes
                </button>
                <button
                  onClick={() => setMathsChapter8('tales')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'tales' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Dots and Lines
                </button>
                <button
                  onClick={() => setMathsChapter8('powerplay')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'powerplay' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Power Play
                </button>
              </div>
            )}

            {preparingFor === '8th' && qbSubject === 'science' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button
                  onClick={() => setScienceChapter8('investigative-world')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'investigative-world' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Investigative World
                </button>
                <button
                  onClick={() => setScienceChapter8('invisible-living-world')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'invisible-living-world' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Invisible Living World
                </button>
                <button
                  onClick={() => setScienceChapter8('health')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'health' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Health
                </button>
                <button
                  onClick={() => setScienceChapter8('matter')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'matter' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Particulate Matter
                </button>
                <button
                  onClick={() => setScienceChapter8('elements-compounds')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'elements-compounds' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Elements & Compounds
                </button>
                <button
                  onClick={() => setScienceChapter8('harmony')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'harmony' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  How Nature Works in Harmony
                </button>
                <button
                  onClick={() => setScienceChapter8('solutions')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'solutions' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Solutes, Solvents & Solutions
                </button>
                <button
                  onClick={() => setScienceChapter8('forces')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'forces' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Exploring Forces
                </button>
              </div>
            )}

            {/* MCQ Quiz Segment (Represented flat on a single page with answer checks and key) */}
            {qbankCategory === 'quiz' && (
              <div className="space-y-6">
                
                {/* Master Answer Key & Progress Controller */}
                <div className="p-5 bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-2xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black tracking-widest text-amber-500 font-mono uppercase bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/15">
                      Progress & Answer Key Panel
                    </span>
                    <h3 className="text-sm font-black text-slate-100 font-sans">
                      {preparingFor === '12th' ? 'Multiple-choice questions' : 'All Multiple-Choice Questions (Single-Page List)'}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      Select answers for each question and verify. Click any individual "Show Answer" or toggle the master reveal key below.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      onClick={() => {
                        const next = new Set<string>();
                        activeQuestions.mcqs.forEach((_, idx) => {
                          next.add(`${preparingFor}_mcq_${idx}`);
                        });
                        setQbankMcqRevealed(next);
                      }}
                      className="px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-200 hover:text-white font-black text-[11px] transition cursor-pointer hover:border-slate-650"
                    >
                      Reveal All Answers / Key
                    </button>
                    <button
                      onClick={() => {
                        setQbankMcqSelections({});
                        setQbankMcqRevealed(new Set());
                      }}
                      className="px-3 py-1.5 rounded-xl border border-rose-950/40 bg-rose-950/20 text-rose-300 hover:text-rose-200 font-black text-[11px] transition cursor-pointer"
                    >
                      Clear All Selections
                    </button>
                  </div>
                </div>

                {/* Grid List of MCQs */}
                <div className="space-y-4">
                  {activeQuestions.mcqs.length === 0 ? (
                    <div className="text-center py-12 px-6 bg-slate-900/35 border border-slate-800 rounded-2xl w-full">
                      <p className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider">No multiple-choice questions mapped for this standard</p>
                    </div>
                  ) : (
                    activeQuestions.mcqs.map((q, idx) => {
                      const mcqIdKey = `${preparingFor}_mcq_${idx}`;
                      const selectedIdx = qbankMcqSelections[mcqIdKey];
                      const isRevealed = qbankMcqRevealed.has(mcqIdKey);
                      const isSelectionMade = selectedIdx !== undefined;

                      return (
                        <div 
                          key={idx} 
                          className={`p-5 sm:p-6 rounded-2xl border transition duration-200 shadow-md flex flex-col justify-between space-y-4 ${
                            isRevealed 
                              ? 'bg-slate-900/60 border-slate-800/80 shadow-black/10' 
                              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="space-y-3.5">
                            {/* Question Header Status */}
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-black text-amber-500 uppercase tracking-wider font-mono px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/15">
                                Q{idx + 1} • Single Page MCQ
                              </span>
                              {isRevealed && (
                                <span className={`text-[10px] font-black uppercase tracking-widest font-mono px-2 py-0.5 rounded ${
                                  selectedIdx === q.correctAnswer 
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                    : 'bg-rose-500/10 text-rose-450 border border-rose-500/20'
                                }`}>
                                  {selectedIdx === q.correctAnswer ? '✓ Correct Answer' : isSelectionMade ? '✗ Incorrect Selection' : 'Unanswered yet'}
                                </span>
                              )}
                            </div>

                            {/* Question text */}
                            <h4 className="text-sm font-bold text-slate-100 leading-relaxed">
                              {mt(q.question)}
                            </h4>
                            <QuestionFigure q={q as any} />

                            {/* Grid representation of options */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {q.options.map((opt, optIdx) => {
                                const optionLetter = String.fromCharCode(65 + optIdx); // A, B, C, D
                                const isOptSelected = selectedIdx === optIdx;
                                const isOptCorrect = optIdx === q.correctAnswer;
                                
                                let optionBgStyle = "bg-[#0b101c] border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900/40";
                                if (isRevealed) {
                                  if (isOptCorrect) {
                                    optionBgStyle = "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold";
                                  } else if (isOptSelected) {
                                    optionBgStyle = "bg-rose-500/10 border-rose-500/40 text-rose-300 font-bold";
                                  } else {
                                    optionBgStyle = "opacity-45 bg-[#070b14] border-slate-905 text-slate-500";
                                  }
                                } else if (isOptSelected) {
                                  optionBgStyle = "bg-cyan-500/10 border-cyan-500 text-cyan-300 font-bold shadow-md shadow-cyan-500/5";
                                }

                                return (
                                  <button
                                    key={optIdx}
                                    disabled={isRevealed}
                                    onClick={() => {
                                      setQbankMcqSelections(prev => ({
                                        ...prev,
                                        [mcqIdKey]: optIdx
                                      }));
                                    }}
                                    className={`w-full text-left p-3 rounded-xl border text-xs font-semibold transition flex items-center gap-3 cursor-pointer select-none ${optionBgStyle}`}
                                  >
                                    <span className={`w-6 h-6 rounded-lg text-[10.5px] font-black font-mono flex items-center justify-center shrink-0 ${
                                      isOptSelected 
                                        ? 'bg-cyan-500 text-slate-950 font-black' 
                                        : isRevealed && isOptCorrect 
                                        ? 'bg-emerald-500 text-slate-950 font-black' 
                                        : 'bg-slate-950 text-slate-400 border border-slate-800'
                                    }`}>
                                      {optionLetter}
                                    </span>
                                    <span className="leading-tight">{mt(opt)}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Individual answer details */}
                          {isRevealed && (
                            <div className="bg-slate-950/75 p-4 rounded-xl border border-slate-850 space-y-1.5 animate-fade-in">
                              <span className="text-[9px] font-black text-cyan-400 uppercase tracking-widest font-mono block">
                                🎓 Correct Answer: Option {String.fromCharCode(65 + q.correctAnswer)} ({mt(q.options[q.correctAnswer])})
                              </span>
                              <p className="text-xs text-slate-200 leading-relaxed font-semibold">
                                {mt(q.explanation)}
                              </p>
                            </div>
                          )}

                          {/* Footer action */}
                          <div className="flex justify-end">
                            <button
                              onClick={() => {
                                setQbankMcqRevealed(prev => {
                                  const next = new Set(prev);
                                  if (next.has(mcqIdKey)) {
                                    next.delete(mcqIdKey);
                                  } else {
                                    next.add(mcqIdKey);
                                  }
                                  return next;
                                });
                              }}
                              className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-xl text-xs font-black text-slate-200 cursor-pointer tracking-wider transition uppercase"
                            >
                              {isRevealed ? 'Hide Answer' : 'Show Answer'}
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

              </div>
            )}

            {/* Very Short Questions List (2 Marks) */}
            {qbankCategory === 'veryshort' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-black text-xs text-amber-500 uppercase tracking-widest font-mono">
                  <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Very Short Answer Question Database (2 Marks Each)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeQuestions.veryshort.length === 0 ? (
                    <div className="col-span-2 text-center py-12 px-6 bg-slate-900/35 border border-slate-800 rounded-2xl w-full">
                      <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto opacity-60 mb-2" />
                      <p className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider">No specific very short questions mapped</p>
                      <p className="text-[11px] text-slate-500 mt-1">Please try selecting another study level or category from the navigation dropdowns above.</p>
                    </div>
                  ) : (
                    activeQuestions.veryshort.map(q => {
                      const ansKey = `veryshort_${q.id}`;
                      const showAns = qbankSelectedAnswers.has(ansKey);
                      return (
                        <div key={q.id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between space-y-4 shadow transition hover:border-slate-700 text-slate-101">
                          <div className="space-y-2">
                            <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-sky-400 bg-sky-500/10 border border-sky-500/15 px-2.5 py-0.5 rounded">
                              Ex-{q.id} • Very Short Answer (2 Marks)
                            </span>
                            <h3 className="text-sm font-bold text-slate-200 leading-snug">
                              {mt(q.question)}
                            </h3>
                            <QuestionFigure q={q as any} />
                          </div>

                          {showAns && (
                            <div className="space-y-3 bg-slate-950/70 p-4 border border-slate-850 rounded-xl">
                              <div>
                                <span className="text-[9px] text-slate-400 font-bold uppercase font-mono block mb-1">Standard textbook answer</span>
                                <p className="text-xs text-slate-300 leading-relaxed font-semibold">{mt(q.answer)}</p>
                              </div>
                              <div>
                                <span className="text-[9px] text-slate-400 font-bold uppercase font-mono block mb-1">Essential keywords to score points</span>
                                <div className="flex flex-wrap gap-1.5 pt-0.5">
                                  {q.keyPoints.map(p => (
                                    <span key={p} className="text-[10px] text-emerald-450 font-bold font-mono bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded">
                                      ✓ {mt(p)}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          <button
                            onClick={() => {
                              const next = new Set(qbankSelectedAnswers);
                              if (next.has(ansKey)) next.delete(ansKey); else next.add(ansKey);
                              setQbankSelectedAnswers(next);
                            }}
                            className="w-full py-2 bg-slate-800 hover:bg-slate-700 transition border border-slate-700 hover:border-[#334155] rounded-xl text-xs font-black text-slate-200 cursor-pointer"
                          >
                            {showAns ? 'Hide Model Answer' : 'Reveal Model Answer & Marking Keywords'}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* Short Questions List (3 Marks) */}
            {qbankCategory === 'short' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-black text-xs text-amber-500 uppercase tracking-widest font-mono">
                  <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Short Answer Question Database (3 Marks Each)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeQuestions.short.length === 0 ? (
                    <div className="col-span-2 text-center py-12 px-6 bg-slate-900/35 border border-slate-800 rounded-2xl w-full">
                      <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto opacity-60 mb-2" />
                      <p className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider">No specific short questions mapped</p>
                      <p className="text-[11px] text-slate-500 mt-1">Please try selecting another study level or category from the navigation dropdowns above.</p>
                    </div>
                  ) : (
                    activeQuestions.short.map(q => {
                      const ansKey = `short_${q.id}`;
                      const showAns = qbankSelectedAnswers.has(ansKey);
                      return (
                        <div key={q.id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between space-y-4 shadow transition hover:border-slate-700 text-slate-101">
                          <div className="space-y-2">
                            <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-sky-400 bg-sky-500/10 border border-sky-500/15 px-2.5 py-0.5 rounded">
                              Ex-{q.id} • Short Answer (3 Marks)
                            </span>
                            <h3 className="text-sm font-bold text-slate-200 leading-snug">
                              {mt(q.question)}
                            </h3>
                            <QuestionFigure q={q as any} />
                          </div>

                          {showAns && (
                            <div className="space-y-3 bg-slate-950/70 p-4 border border-slate-850 rounded-xl">
                              <div>
                                <span className="text-[9px] text-slate-400 font-bold uppercase font-mono block mb-1">Standard Textbook Model Answer</span>
                                <p className="text-xs text-slate-300 leading-relaxed font-semibold">{mt(q.answer)}</p>
                              </div>
                            </div>
                          )}

                          <button
                            onClick={() => {
                              const next = new Set(qbankSelectedAnswers);
                              if (next.has(ansKey)) next.delete(ansKey); else next.add(ansKey);
                              setQbankSelectedAnswers(next);
                            }}
                            className="w-full py-2 bg-slate-800 hover:bg-slate-700 transition border border-slate-700 hover:border-[#334155] rounded-xl text-xs font-black text-slate-200 cursor-pointer"
                          >
                            {showAns ? 'Hide Answer' : 'Show Answer'}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* Long Questions List (5 Marks) */}
            {qbankCategory === 'long' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-black text-xs text-amber-500 uppercase tracking-widest font-mono">
                  <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Structured Essay & Diagram Derivations ({longMarks} Marks Each)</span>
                </div>
                <div className="space-y-4 text-slate-101">
                  {activeQuestions.long.length === 0 ? (
                    <div className="text-center py-12 px-6 bg-slate-900/35 border border-slate-800 rounded-2xl w-full">
                      <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto opacity-60 mb-2" />
                      <p className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider">No specific long questions mapped</p>
                      <p className="text-[11px] text-slate-500 mt-1">Please try selecting another study level or category from the navigation dropdowns above.</p>
                    </div>
                  ) : (
                    activeQuestions.long.map(q => {
                      const ansKey = `long_${q.id}`;
                      const showAns = qbankSelectedAnswers.has(ansKey);
                      return (
                        <div key={q.id} className="bg-slate-900 border border-slate-800 p-5 sm:p-6 rounded-2xl space-y-4 shadow">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-2 border-b border-slate-800 gap-3">
                            <div className="space-y-1.5">
                              <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/15 px-2.5 py-1 rounded">
                                Ex-{q.id} • Structured {longMarks} Marks Essay
                              </span>
                              <h3 className="text-sm font-black text-slate-100 leading-snug">
                                {mt(q.question)}
                              </h3>
                              <QuestionFigure q={q as any} />
                            </div>
                            <button
                              onClick={() => {
                                const next = new Set(qbankSelectedAnswers);
                                if (next.has(ansKey)) next.delete(ansKey); else next.add(ansKey);
                                setQbankSelectedAnswers(next);
                              }}
                              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-black text-slate-200 transition cursor-pointer shrink-0"
                            >
                              {showAns ? 'Hide Solution' : 'Reveal Rubrics & Explanations'}
                            </button>
                          </div>

                          {showAns && (
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-1">
                              {/* Marking schema */}
                              <div className={`md:col-span-4 space-y-3 p-4.5 rounded-xl border ${isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#111827] border-slate-800'}`}>
                                <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest block font-mono pl-0.5">📚 CBSE BOARD MARK DISTRIBUTION</span>
                                <div className="space-y-2.5">
                                  {q.markingScheme.map((item, idx) => (
                                    <div key={idx} className="text-xs text-slate-300 leading-relaxed font-semibold flex items-start gap-1.5">
                                      <span className="text-teal-400 shrink-0 font-extrabold">•</span>
                                      <span>{mt(item)}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Answers breakdown */}
                              <div className="md:col-span-8 space-y-4">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-mono pl-0.5">✍️ TEXTBOOK MODEL ANALYSIS</span>
                                <div className="space-y-3">
                                  {q.answerParts.map((part, pIdx) => (
                                    <div key={pIdx} className="bg-slate-950/40 rounded-xl p-4 border border-slate-800">
                                      <span className="text-[10px] font-bold text-sky-450 uppercase tracking-wider block mb-1 font-mono">{mt(part.part)}</span>
                                      <p className="text-xs text-slate-200 leading-relaxed font-medium whitespace-pre-line">{mt(part.text)}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* Assertion Reason List */}
            {qbankCategory === 'assertion' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-black text-xs text-sky-450 uppercase tracking-widest font-mono">
                  <FileText className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Assertion & Reason Statement Test Cases (A-R Practice)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-101">
                  {activeQuestions.assertion.length === 0 ? (
                    <div className="col-span-2 text-center py-12 px-6 bg-slate-900/35 border border-slate-805 rounded-2xl w-full">
                      <AlertTriangle className="w-8 h-8 text-amber-550 mx-auto opacity-60 mb-2" />
                      <p className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider">No assertion questions mapped</p>
                      <p className="text-[11px] text-slate-500 mt-1">Please try selecting another study level or category from the navigation dropdowns above.</p>
                    </div>
                  ) : (
                    activeQuestions.assertion.map(q => {
                      const ansKey = `ar_${q.id}`;
                      const showAns = qbankSelectedAnswers.has(ansKey);
                      return (
                        <div key={q.id} className={`border p-5 rounded-2xl flex flex-col justify-between space-y-4 shadow transition ${
                          isLightMode 
                            ? 'bg-white border-slate-200 hover:border-slate-300' 
                            : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                        }`}>
                          <div className="space-y-4">
                            <span className={`text-[9px] uppercase tracking-wider font-mono font-black px-2.5 py-1 rounded ${
                              isLightMode 
                                ? 'text-sky-700 bg-sky-50 border border-sky-100' 
                                : 'text-sky-400 bg-sky-500/10 border border-sky-500/15'
                            }`}>
                              Ex-{q.id} • Assertion & Reason
                            </span>
 
                            <div className="space-y-3 font-semibold leading-relaxed">
                              {/* Lighter, beautiful, highly pleasant text contrast containers */}
                              <div className={`p-3.5 rounded-xl space-y-1 border ${
                                isLightMode 
                                  ? 'bg-slate-50 border-slate-200' 
                                  : 'bg-slate-950/55 border-slate-800/80'
                              }`}>
                                <span className="text-[9px] text-[#f87171] font-black uppercase tracking-wider block font-mono">A: Assertion Statement</span>
                                <p className={`text-xs font-bold leading-relaxed ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{mt(q.assertion)}</p>
                              </div>
 
                              <div className={`p-3.5 rounded-xl space-y-1 border ${
                                isLightMode 
                                  ? 'bg-slate-50 border-slate-200' 
                                  : 'bg-slate-950/55 border-slate-800/80'
                              }`}>
                                <span className="text-[9px] text-emerald-500 font-black uppercase tracking-wider block font-mono">R: Reason Statement</span>
                                <p className={`text-xs font-bold leading-relaxed ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{mt(q.reason)}</p>
                              </div>
                            </div>
                          </div>
 
                          {showAns && (
                            <div className={`space-y-2 p-4 border rounded-xl ${
                              isLightMode 
                                ? 'bg-[#ecfeff] border-cyan-200' 
                                : 'bg-[#0d1424] border-slate-800'
                            }`}>
                              <div className="flex items-center gap-1.5">
                                <span className={`text-[9px] font-bold uppercase font-mono ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Standard Key:</span>
                                <span className="px-2.5 py-0.5 text-xs font-black font-mono text-slate-950 bg-amber-400 rounded">
                                  Option {q.correctOption}
                                </span>
                              </div>
                              <p className={`text-[11px] leading-relaxed font-semibold pt-1 ${isLightMode ? 'text-slate-800' : 'text-slate-200'}`}>
                                <b>Explanation:</b> {mt(q.explanation)}
                              </p>
                            </div>
                          )}
 
                          <button
                            onClick={() => {
                              const next = new Set(qbankSelectedAnswers);
                              if (next.has(ansKey)) next.delete(ansKey); else next.add(ansKey);
                              setQbankSelectedAnswers(next);
                            }}
                            className="w-full py-2 bg-slate-800 hover:bg-slate-700 transition border border-slate-700 text-xs font-black text-slate-200 rounded-xl cursor-pointer"
                          >
                            {showAns ? 'Hide Answer' : 'Show Answer'}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* Case Studies List (4 Marks Competency - Concordant Open-Ended Format) */}
            {qbankCategory === 'competency' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-black text-xs text-amber-500 uppercase tracking-widest font-mono">
                  <Layers className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Challenging Case Studies & Competency-Based Queries (4 Marks Each)</span>
                </div>
                <div className="space-y-6 text-slate-101">
                  {activeQuestions.competency.length === 0 ? (
                    <div className="text-center py-12 px-6 bg-slate-900/35 border border-slate-800 rounded-2xl w-full">
                      <AlertTriangle className="w-8 h-8 text-amber-550 mx-auto opacity-60 mb-2" />
                      <p className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider">No specific competencies mapped</p>
                      <p className="text-[11px] text-slate-500 mt-1">Please try selecting another study level or category from the navigation dropdowns above.</p>
                    </div>
                  ) : (
                    activeQuestions.competency.map(q => {
                      return (
                        <div key={q.id} className="bg-slate-900 border border-slate-800 p-5 sm:p-6 rounded-2xl space-y-4 shadow-md">
                          
                          {/* Scenario block */}
                          <div className="space-y-3 pb-4 border-b border-slate-800">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[9px] uppercase tracking-wider font-mono font-black text-teal-400 bg-teal-500/10 border border-teal-500/15 px-2.5 py-1 rounded">
                                CASE MODULE {q.id}
                              </span>
                              <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-rose-400 bg-rose-500/10 border border-rose-500/15 px-2.5 py-1 rounded">
                                Difficulty: Challenging (Mixed)
                              </span>
                            </div>
                            <h3 className="text-sm font-black text-slate-100 tracking-tight leading-snug">
                              Topic: {mt(q.caseTitle)}
                            </h3>
                            <p className="text-xs text-slate-300 leading-relaxed p-4 bg-slate-950/40 border border-slate-800 rounded-xl font-semibold">
                              {mt(q.caseDescription)}
                            </p>
                            <QuestionFigure q={q as any} />
                          </div>
 
                          {/* Questions list */}
                          <div className="space-y-4 pt-1">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-mono">CONCISE OPEN-ENDED QUESTIONS (FORMULATE YOUR RESPONSES)</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {q.subQuestions.map((sub, sIdx) => {
                                const ansArrKey = `case_${q.id}_sub_${sIdx}`;
                                const subAnsOpened = qbankSelectedAnswers.has(ansArrKey);
                                const isPartDifficult = sIdx % 2 !== 0;

                                return (
                                  <div key={sIdx} className={`p-4.5 rounded-xl space-y-3.5 flex flex-col justify-between border ${isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#0b101c] border-slate-800'}`}>
                                    <div className="space-y-2.5">
                                      <div className="flex items-center justify-between gap-2 border-b border-slate-800/40 pb-1.5">
                                        <span className="text-[9.5px] font-black text-sky-400 font-mono">
                                          PART {sIdx + 1} ({sub.marks ?? 2} {(sub.marks ?? 2) === 1 ? 'Mark' : 'Marks'})
                                        </span>
                                        <span className={`text-[8.5px] font-bold font-mono px-1.5 py-0.5 rounded ${
                                          isPartDifficult 
                                            ? 'bg-red-500/10 text-red-400 border border-red-500/10' 
                                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/10'
                                        }`}>
                                          {isPartDifficult ? 'Difficult / Analytical' : 'Moderate / Concept'}
                                        </span>
                                      </div>
                                      <p className="text-xs text-slate-250 text-slate-200 font-bold leading-relaxed">{mt(sub.question)}</p>
                                      
                                      {/* Open-ended response textbox for student to formulate their own answer */}
                                      {!(preparingFor === '8th' || preparingFor === '10th') && (
                                        <div className="space-y-1 pt-0.5">
                                          <textarea
                                            placeholder="Type your constructed answer or solution proof here for active practice..."
                                            className="w-full text-[11px] font-semibold bg-slate-950/80 border border-slate-850 focus:border-cyan-500/40 focus:bg-slate-950 rounded-xl p-3 text-slate-300 placeholder:text-slate-500 outline-none transition resize-none h-20"
                                          />
                                        </div>
                                      )}
                                    </div>
 
                                    {subAnsOpened && (
                                      <div className="p-3 bg-emerald-500/5 border border-emerald-500/25 rounded-lg text-[11px] font-semibold space-y-1">
                                        <p className="text-emerald-400 font-bold mb-0.5 font-mono text-[9px] uppercase tracking-wider">Correct Model Answer:</p>
                                        <p className="text-slate-250 text-slate-200 leading-relaxed font-semibold">{mt(sub.answer)}</p>
                                        {sub.explanation && <p className="text-slate-400 mt-1 font-medium">{mt(sub.explanation)}</p>}
                                      </div>
                                    )}
 
                                    <button
                                      onClick={() => {
                                        const next = new Set(qbankSelectedAnswers);
                                        if (next.has(ansArrKey)) next.delete(ansArrKey); else next.add(ansArrKey);
                                        setQbankSelectedAnswers(next);
                                      }}
                                      className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 transition text-[10.5px] font-black text-slate-200 rounded-lg cursor-pointer"
                                    >
                                      {subAnsOpened ? 'Hide Answer' : 'Show Answer'}
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
 
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* Sequential pipeline next step */}
            <div className={`border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 ${isLightMode ? 'bg-slate-50' : 'bg-[#111827]/50'}`}>
              <div className="space-y-0.5 text-left">
                <span className="text-[10px] uppercase font-mono font-black text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/25">Final Chapter Milestone</span>
                <h4 className="text-base font-bold text-slate-100 mt-1">Question Bank Completed!</h4>
                <p className="text-xs text-slate-400 font-semibold">You have practiced MCQ trivia and CBSE derivations. Next, complete your Self-Assessment to earn your {preparingFor === '9th' ? (qbSubject === 'physics' ? (physicsChapter9 === 'sound' ? 'sound' : physicsChapter9 === 'energy' ? 'work and energy' : physicsChapter9 === 'forces' ? 'forces' : 'motion') : qbSubject === 'maths' ? (mathsChapter9 === 'combine' ? 'weighted mean and data' : mathsChapter9 === 'quadrilaterals' ? 'quadrilaterals' : mathsChapter9 === 'algorithms' ? 'the world of algorithms' : mathsChapter9 === 'linear' ? 'two variables, one line' : mathsChapter9 === 'propositions' ? 'propositions and converses' : 'circles') : qbSubject === 'chemistry' ? (chemChapter9 === 'bond' ? 'chemical bonding' : 'atomic structure') : qbSubject === 'foundations' ? 'science' : bioChapter9 === 'reproduction' ? 'reproduction' : bioChapter9 === 'diversity' ? 'diversity and classification' : bioChapter9 === 'tissues' ? 'tissues' : 'biology') : preparingFor === '10th' && qbSubject === 'maths' ? 'real numbers' : preparingFor === '10th' && qbSubject === 'chemistry' ? 'chemistry' : preparingFor === '10th' && qbSubject === 'biology' ? (bioChapter10 === 'heredity' ? 'heredity' : bioChapter10 === 'reproduction' ? 'how do organisms reproduce' : bioChapter10 === 'control-coordination' ? 'control & coordination' : 'life processes') : preparingFor === '8th' && qbSubject === 'maths' ? (mathsChapter8 === 'powerplay' ? 'exponents and powers' : mathsChapter8 === 'tales' ? 'data handling' : mathsChapter8 === 'themes' ? 'geometry' : mathsChapter8 === 'area' ? 'area' : mathsChapter8 === 'baudhayana' ? 'Pythagoras theorem' : mathsChapter8 === 'fractions' ? 'percentage' : mathsChapter8 === 'square-and-cube' ? 'squares and cubes' : 'quadrilateral') : preparingFor === '8th' && qbSubject === 'science' ? 'scientific method' : 'optics'} scoring badge.</p>
              </div>
              <button
                onClick={() => changeView('assessment')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#38bdf8] hover:from-[#06b6d4] hover:to-[#0284c7] text-slate-950 font-black text-xs uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 shadow-lg active:scale-95 whitespace-nowrap animate-pulse"
              >
                Proceed to Self-Assessment
                <ChevronRight className="w-4 h-4 font-bold" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ── 6. INTERACTIVE SELF ASSESSMENT VIEW ── */}
      {activeView === 'assessment' && !bankReady && (<div className="py-24 text-center text-sm font-semibold opacity-70">Loading your questions...</div>)}
      {activeView === 'assessment' && bankReady && (
        <div 
          id="assessment-container" 
          className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin transition-colors duration-300 ${
            isLightMode ? 'bg-slate-50 text-slate-800' : 'bg-[#060b14] text-slate-100'
          }`}
        >
          <style dangerouslySetInnerHTML={{ __html: `
            #assessment-container {
              background-color: ${isLightMode ? '#f8fafc' : '#060b14'} !important;
              color: ${isLightMode ? '#1e293b' : '#f1f5f9'} !important;
            }
            #assessment-container .bg-slate-900\\/40,
            #assessment-container .bg-slate-900,
            #assessment-container .bg-slate-900\\/50 {
              background-color: ${isLightMode ? '#ffffff' : '#0f172a'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #assessment-container .bg-slate-950,
            #assessment-container .bg-slate-950\\/80,
            #assessment-container .bg-\\[\\#070d18\\],
            #assessment-container .bg-\\[\\#121927\\] {
              background-color: ${isLightMode ? '#f1f5f9' : '#020617'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #assessment-container .text-slate-100,
            #assessment-container .text-slate-200,
            #assessment-container .text-slate-250 {
              color: ${isLightMode ? '#0f172a' : '#f1f5f9'} !important;
            }
            #assessment-container .text-slate-300,
            #assessment-container .text-slate-400 {
              color: ${isLightMode ? '#475569' : '#94a3b8'} !important;
            }
            #assessment-container h2,
            #assessment-container h3,
            #assessment-container h4 {
              color: ${isLightMode ? '#0f172a' : '#ffffff'} !important;
            }
            #assessment-container .border-slate-800,
            #assessment-container .border-slate-805,
            #assessment-container .border-slate-850 {
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #assessment-container button:hover {
              background-color: ${isLightMode ? '#f8fafc' : '#1e293b'} !important;
            }
            #assessment-container input,
            #assessment-container textarea {
              background-color: ${isLightMode ? '#ffffff' : '#020617'} !important;
              color: ${isLightMode ? '#0f172a' : '#ffffff'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#334155'} !important;
            }
            #assessment-container .bg-cyan-950\\/40 {
              background-color: ${isLightMode ? '#ecfeff' : 'rgba(8, 47, 73, 0.4)'} !important;
              color: ${isLightMode ? '#0891b2' : '#22d3ee'} !important;
              border-color: ${isLightMode ? '#cffafe' : 'rgba(21, 94, 117, 0.3)'} !important;
            }
            #assessment-container .bg-emerald-500\\/5 {
              background-color: ${isLightMode ? '#f0fdf4' : 'rgba(16, 185, 129, 0.05)'} !important;
              border-color: ${isLightMode ? '#bbf7d0' : 'rgba(16, 185, 129, 0.25)'} !important;
              color: ${isLightMode ? '#15803d' : '#a7f3d0'} !important;
            }
            #assessment-container .bg-rose-500\\/5,
            #assessment-container .bg-red-500\\/10 {
              background-color: ${isLightMode ? '#fff1f2' : 'rgba(239, 68, 68, 0.05)'} !important;
              color: ${isLightMode ? '#be123c' : '#fda4af'} !important;
            }
            #assessment-container .bg-amber-500\\/10 {
              background-color: ${isLightMode ? '#fef3c7' : 'rgba(245, 158, 11, 0.1)'} !important;
              color: ${isLightMode ? '#b45309' : '#f59e0b'} !important;
              border-color: ${isLightMode ? '#f59e0b' : 'rgba(245, 158, 11, 0.1)'} !important;
            }
          ` }} />
          <div className="max-w-3xl mx-auto space-y-6">
            
            {/* Assessment Desk Banner */}
            <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-xl font-black text-slate-100 tracking-tight flex items-center gap-2">
                  <Award className="w-5 h-5 text-cyan-400" />
                  Interactive Self Assessment Desk
                </h2>
                <p className="text-sm font-semibold text-slate-300 font-sans">
                  Examining conceptual depth for <span className="text-cyan-400 font-extrabold">{preparingFor === '8th' && qbSubject === 'maths' ? 'Class 8 (Maths)' : preparingFor === '8th' && qbSubject === 'science' ? (scienceChapter8 === 'invisible-living-world' ? 'Science (Invisible Living World)' : scienceChapter8 === 'health' ? 'Science (Health)' : scienceChapter8 === 'matter' ? 'Science (Particulate Matter)' : scienceChapter8 === 'forces' ? 'Science (Exploring Forces)' : scienceChapter8 === 'solutions' ? 'Science (Solutes, Solvents & Solutions)' : scienceChapter8 === 'harmony' ? 'Science (How Nature Works in Harmony)' : scienceChapter8 === 'elements-compounds' ? 'Science (Elements & Compounds)' : 'Science (Investigative World)') : preparingFor === '8th' ? 'Class VIII' : preparingFor === '9th' ? (qbSubject === 'physics' ? (physicsChapter9 === 'sound' ? 'Physics (Sound)' : physicsChapter9 === 'energy' ? 'Physics (Work and Energy)' : physicsChapter9 === 'forces' ? 'Physics (Forces)' : 'Class IX (Physics)') : qbSubject === 'chemistry' ? (chemChapter9 === 'bond' ? 'Chemistry (Atomic Foundations of Matter)' : 'Chemistry (Journey Inside the Atom)') : qbSubject === 'foundations' ? 'Foundations of Science' : qbSubject === 'maths' ? (mathsChapter9 === 'combine' ? 'Maths (How Quantities Combine)' : mathsChapter9 === 'quadrilaterals' ? 'Maths (Quadrilaterals)' : mathsChapter9 === 'algorithms' ? 'Maths (The World of Algorithms)' : mathsChapter9 === 'linear' ? 'Maths (Two Variables, One Line)' : mathsChapter9 === 'propositions' ? 'Maths (Propositions and their Converses)' : 'Maths (Circles)') : bioChapter9 === 'reproduction' ? 'Biology (Reproduction: How Life Continues)' : bioChapter9 === 'diversity' ? 'Biology (Diversity and Classification)' : bioChapter9 === 'tissues' ? 'Biology (Tissues in Action)' : 'Class IX (Biology)') : preparingFor === '10th' && qbSubject === 'maths' ? 'Maths (Real Numbers)' : preparingFor === '10th' && qbSubject === 'chemistry' ? 'Class X (Chemistry)' : preparingFor === '10th' && qbSubject === 'biology' ? (bioChapter10 === 'heredity' ? 'Biology (Heredity)' : bioChapter10 === 'reproduction' ? 'Biology (How do Organisms Reproduce?)' : bioChapter10 === 'control-coordination' ? 'Biology (Control & Coordination)' : 'Biology (Life Processes)') : preparingFor === '10th' ? 'Class X' : 'Competitions'}</span>. Answer questions to track your metrics.
                </p>
              </div>
              <span className="px-3 py-1 bg-cyan-950/40 border border-cyan-800/30 text-cyan-400 rounded-lg text-xs font-black font-mono select-none shrink-0 text-center">
                {preparingFor === '8th' ? 'Grade 8 Standard' : preparingFor === '9th' ? 'Grade 9 Standard' : preparingFor === '10th' ? 'Grade 10 Standard' : 'Competitive / JEE'}
              </span>
            </div>

            {preparingFor === '10th' && qbSubject === 'maths' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button className="px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider bg-cyan-500 text-slate-950">Real Numbers</button>
              </div>
            )}

            {preparingFor === '10th' && qbSubject === 'chemistry' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setChemChapter10('reactions')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'reactions' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Chemical Reactions</button>
                <button onClick={() => setChemChapter10('acids')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'acids' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Acids, Bases & Salts</button>
                <button onClick={() => setChemChapter10('metals')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'metals' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Metals & Non-metals</button>
                <button onClick={() => setChemChapter10('carbon')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter10 === 'carbon' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Carbon & its Compounds</button>
              </div>
            )}

            {preparingFor === '10th' && qbSubject === 'physics' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setPhysicsChapter10('light')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter10 === 'light' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Light</button>
                <button onClick={() => setPhysicsChapter10('electricity')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter10 === 'electricity' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Electricity</button>
                <button onClick={() => setPhysicsChapter10('magnetic')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter10 === 'magnetic' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Magnetic Effects</button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'chemistry' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setChemChapter9('atom')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter9 === 'atom' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Journey Inside the Atom</button>
                <button onClick={() => setChemChapter9('bond')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${chemChapter9 === 'bond' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Atomic Foundations of Matter</button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'biology' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setBioChapter9('cell')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'cell' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Cell</button>
                <button onClick={() => setBioChapter9('tissues')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'tissues' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Tissues in Action</button>
                <button onClick={() => setBioChapter9('diversity')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'diversity' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Diversity & Classification</button>
                <button onClick={() => setBioChapter9('reproduction')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter9 === 'reproduction' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Reproduction</button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'physics' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setPhysicsChapter9('motion')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'motion' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Motion</button>
                <button onClick={() => setPhysicsChapter9('forces')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'forces' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Forces</button>
                <button onClick={() => setPhysicsChapter9('energy')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'energy' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Work & Energy</button>
                <button onClick={() => setPhysicsChapter9('sound')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${physicsChapter9 === 'sound' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Sound</button>
              </div>
            )}

            {preparingFor === '10th' && qbSubject === 'biology' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button
                  onClick={() => setBioChapter10('life-processes')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'life-processes' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Life Processes
                </button>
                <button
                  onClick={() => setBioChapter10('control-coordination')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'control-coordination' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Control & Coordination
                </button>
                <button
                  onClick={() => setBioChapter10('reproduction')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'reproduction' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  How do Organisms Reproduce?
                </button>
                <button
                  onClick={() => setBioChapter10('heredity')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'heredity' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Heredity
                </button>
                <button
                  onClick={() => setBioChapter10('environment')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${bioChapter10 === 'environment' ? 'bg-green-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Our Environment
                </button>
              </div>
            )}

            {preparingFor === '9th' && qbSubject === 'maths' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button onClick={() => setMathsChapter9('circles')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'circles' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Circles</button>
                <button onClick={() => setMathsChapter9('propositions')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'propositions' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Propositions & Converses</button>
                <button onClick={() => setMathsChapter9('linear')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'linear' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Two Variables, One Line</button>
                <button onClick={() => setMathsChapter9('algorithms')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'algorithms' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>The World of Algorithms</button>
                <button onClick={() => setMathsChapter9('quadrilaterals')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'quadrilaterals' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Quadrilaterals</button>
                <button onClick={() => setMathsChapter9('combine')} className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter9 === 'combine' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>How Quantities Combine</button>
              </div>
            )}

            {preparingFor === '8th' && qbSubject === 'maths' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button
                  onClick={() => setMathsChapter8('quadrilaterals')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'quadrilaterals' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Quadrilaterals
                </button>
                <button
                  onClick={() => setMathsChapter8('square-and-cube')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'square-and-cube' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Squares & Cubes
                </button>
                <button
                  onClick={() => setMathsChapter8('fractions')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'fractions' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Fractions in Disguise
                </button>
                <button
                  onClick={() => setMathsChapter8('baudhayana')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'baudhayana' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Baudhāyana-Pythagoras Theorem
                </button>
                <button
                  onClick={() => setMathsChapter8('area')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'area' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Area
                </button>
                <button
                  onClick={() => setMathsChapter8('themes')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'themes' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Geometric Themes
                </button>
                <button
                  onClick={() => setMathsChapter8('tales')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'tales' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Dots and Lines
                </button>
                <button
                  onClick={() => setMathsChapter8('powerplay')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${mathsChapter8 === 'powerplay' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Power Play
                </button>
              </div>
            )}

            {preparingFor === '8th' && qbSubject === 'science' && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-widest font-mono text-slate-500">Chapter:</span>
                <button
                  onClick={() => setScienceChapter8('investigative-world')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'investigative-world' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Investigative World
                </button>
                <button
                  onClick={() => setScienceChapter8('invisible-living-world')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'invisible-living-world' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Invisible Living World
                </button>
                <button
                  onClick={() => setScienceChapter8('health')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'health' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Health
                </button>
                <button
                  onClick={() => setScienceChapter8('matter')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'matter' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Particulate Matter
                </button>
                <button
                  onClick={() => setScienceChapter8('elements-compounds')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'elements-compounds' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Elements & Compounds
                </button>
                <button
                  onClick={() => setScienceChapter8('harmony')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'harmony' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  How Nature Works in Harmony
                </button>
                <button
                  onClick={() => setScienceChapter8('solutions')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'solutions' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Solutes, Solvents & Solutions
                </button>
                <button
                  onClick={() => setScienceChapter8('forces')}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${scienceChapter8 === 'forces' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  Exploring Forces
                </button>
              </div>
            )}

            {/* Dynamic Quiz Frame */}
            <div className="max-w-2xl mx-auto">
              <Quiz
                key={`${preparingFor}_${qbSubject}_${bioChapter9}_${bioChapter10}_${chemChapter10}_${chemChapter9}_${physicsChapter10}_${mathsChapter8}_${mathsChapter9}_${scienceChapter8}`}
                initialGrade={preparingFor === '8th' ? '8th' : preparingFor === '9th' ? '9th' : preparingFor === '10th' ? '10th' : 'jee'}
                customQuestions={selfAssessmentQuestions}
                subjectTitle={(preparingFor === '8th' || preparingFor === '10th') && qbSubject === 'maths' ? 'Maths Self-Assessment' : preparingFor === '8th' && qbSubject === 'science' ? 'Science Self-Assessment' : preparingFor === '10th' && qbSubject === 'physics' && (physicsChapter10 === 'electricity' || physicsChapter10 === 'magnetic') ? 'Physics Self-Assessment' : preparingFor === '10th' && qbSubject === 'chemistry' ? 'Chemistry Self-Assessment' : preparingFor === '10th' && qbSubject === 'biology' ? 'Biology Self-Assessment' : preparingFor === '9th' ? (qbSubject === 'physics' ? 'Physics Self-Assessment' : qbSubject === 'chemistry' ? 'Chemistry Self-Assessment' : qbSubject === 'foundations' ? 'Science Self-Assessment' : qbSubject === 'maths' ? 'Maths Self-Assessment' : 'Biology Self-Assessment') : undefined}
                subjectSubtitle={preparingFor === '9th' && qbSubject === 'chemistry' ? `Ready to test your knowledge of ${chemChapter9 === 'bond' ? 'Atomic Foundations of Matter' : 'Journey Inside the Atom'}? (80 questions, 50 minutes)` : preparingFor === '10th' && qbSubject === 'maths' ? 'Ready to test your knowledge of Real Numbers? (60 questions, 45 minutes)' : preparingFor === '8th' && qbSubject === 'maths' ? (mathsChapter8 === 'powerplay' ? 'Ready to test your knowledge of Power Play? (100 questions, 90 minutes)' : mathsChapter8 === 'tales' ? 'Ready to test your knowledge of Tales by Dots and Lines? (100 questions, 90 minutes)' : mathsChapter8 === 'themes' ? 'Ready to test your knowledge of Exploring Some Geometric Themes? (100 questions, 90 minutes)' : mathsChapter8 === 'area' ? 'Ready to test your knowledge of Area? (100 questions, 90 minutes)' : mathsChapter8 === 'baudhayana' ? 'Ready to test your knowledge of the Baudhāyana-Pythagoras Theorem? (100 questions, 90 minutes)' : mathsChapter8 === 'fractions' ? 'Ready to test your knowledge of Fractions in Disguise? (100 questions, 90 minutes)' : mathsChapter8 === 'square-and-cube' ? 'Ready to test your knowledge of Squares & Cubes?' : 'Ready to test your knowledge of Quadrilaterals?') : preparingFor === '8th' && qbSubject === 'science' ? (scienceChapter8 === 'invisible-living-world' ? 'Ready to test your knowledge of the Invisible Living World?' : scienceChapter8 === 'health' ? 'Ready to test your knowledge of Health: The Ultimate Treasure?' : scienceChapter8 === 'matter' ? 'Ready to test your knowledge of the Particulate Nature of Matter?' : scienceChapter8 === 'forces' ? 'Ready to test your knowledge of Exploring Forces? (100 questions, 60 minutes)' : scienceChapter8 === 'solutions' ? 'Ready to test your knowledge of Solutes, Solvents, and Solutions? (60 questions, 30 minutes)' : scienceChapter8 === 'harmony' ? 'Ready to test your knowledge of How Nature Works in Harmony? (60 questions, 30 minutes)' : scienceChapter8 === 'elements-compounds' ? 'Ready to test your knowledge of Elements, Compounds, and Mixtures?' : 'Ready to test your understanding of scientific inquiry?') : preparingFor === '10th' && qbSubject === 'physics' && physicsChapter10 === 'magnetic' ? 'Ready to test your knowledge of Magnetic Effects of Electric Current? (80 questions, 50 minutes)' : preparingFor === '10th' && qbSubject === 'physics' && physicsChapter10 === 'electricity' ? 'Ready to test your knowledge of Electricity? (100 questions, 60 minutes)' : preparingFor === '10th' && qbSubject === 'chemistry' ? (chemChapter10 === 'carbon' ? 'Ready to test your knowledge of Carbon and its Compounds? (80 questions, 50 minutes)' : chemChapter10 === 'acids' ? 'Ready to test your knowledge of Acids, Bases and Salts? (60 questions, 45 minutes)' : chemChapter10 === 'metals' ? 'Ready to test your knowledge of Metals and Non-metals? (60 questions, 45 minutes)' : 'Ready to test your knowledge of Chemical Reactions and Equations?') : preparingFor === '10th' && qbSubject === 'biology' ? (bioChapter10 === 'environment' ? 'Ready to test your knowledge of Our Environment? (60 questions, 30 minutes)' : bioChapter10 === 'heredity' ? 'Ready to test your knowledge of Heredity? (80 questions, 50 minutes)' : bioChapter10 === 'reproduction' ? 'Ready to test your knowledge of How do Organisms Reproduce? (80 questions, 50 minutes)' : bioChapter10 === 'control-coordination' ? 'Ready to test your knowledge of Control & Coordination?' : 'Ready to test your knowledge of Life Processes?') : preparingFor === '9th' ? (qbSubject === 'physics' ? (physicsChapter9 === 'sound' ? 'Ready to test your knowledge of Sound? (100 questions, 60 minutes)' : physicsChapter9 === 'energy' ? 'Ready to test your knowledge of Work, Energy and Simple Machines? (80 questions, 50 minutes)' : physicsChapter9 === 'forces' ? 'Ready to test your knowledge of Forces? (80 questions, 50 minutes)' : 'Ready to test your knowledge of Motion?') : qbSubject === 'foundations' ? 'Ready to test your knowledge of How Science Works? (80 questions, 50 minutes)' : qbSubject === 'maths' ? (mathsChapter9 === 'combine' ? 'Ready to test your knowledge of How Quantities Combine? (60 questions, 60 minutes)' : mathsChapter9 === 'quadrilaterals' ? 'Ready to test your knowledge of Quadrilaterals? (80 questions, 60 minutes)' : mathsChapter9 === 'algorithms' ? 'Ready to test your knowledge of The World of Algorithms? (60 questions, 60 minutes)' : mathsChapter9 === 'linear' ? 'Ready to test your knowledge of Two Variables, One Line? (50 questions, 40 minutes)' : mathsChapter9 === 'propositions' ? 'Ready to test your knowledge of Propositions and their Converses? (50 questions, 25 minutes)' : 'Ready to test your knowledge of Circles? (100 questions, 60 minutes)') : bioChapter9 === 'reproduction' ? 'Ready to test your knowledge of Reproduction? (80 questions, 50 minutes)' : bioChapter9 === 'diversity' ? 'Ready to test your knowledge of Diversity and Classification? (80 questions, 45 minutes)' : bioChapter9 === 'tissues' ? 'Ready to test your knowledge of Tissues in Action? (80 questions, 50 minutes)' : 'Ready to test your knowledge of the Cell?') : undefined}
                durationSeconds={preparingFor === '9th' && qbSubject === 'chemistry' ? 3000 : preparingFor === '10th' && qbSubject === 'maths' ? 2700 : preparingFor === '8th' && qbSubject === 'maths' && (mathsChapter8 === 'fractions' || mathsChapter8 === 'baudhayana' || mathsChapter8 === 'area' || mathsChapter8 === 'themes' || mathsChapter8 === 'tales' || mathsChapter8 === 'powerplay') ? 5400 : preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'invisible-living-world' ? 900 : preparingFor === '8th' && qbSubject === 'science' && scienceChapter8 === 'forces' ? 3600 : preparingFor === '8th' && qbSubject === 'science' && (scienceChapter8 === 'health' || scienceChapter8 === 'matter' || scienceChapter8 === 'elements-compounds' || scienceChapter8 === 'harmony' || scienceChapter8 === 'solutions') ? 1800 : preparingFor === '8th' && (qbSubject === 'maths' || qbSubject === 'science') ? 2400 : preparingFor === '10th' && qbSubject === 'biology' ? (bioChapter10 === 'reproduction' || bioChapter10 === 'heredity' ? 3000 : 1800) : preparingFor === '9th' && qbSubject === 'physics' && physicsChapter9 === 'sound' ? 3600 : preparingFor === '9th' && qbSubject === 'physics' && (physicsChapter9 === 'forces' || physicsChapter9 === 'energy') ? 3000 : preparingFor === '9th' && qbSubject === 'maths' ? (mathsChapter9 === 'combine' ? 3600 : mathsChapter9 === 'quadrilaterals' ? 3600 : mathsChapter9 === 'algorithms' ? 3600 : mathsChapter9 === 'linear' ? 2400 : mathsChapter9 === 'propositions' ? 1500 : 3600) : preparingFor === '9th' && qbSubject === 'foundations' ? 3000 : preparingFor === '9th' && qbSubject === 'biology' && bioChapter9 === 'reproduction' ? 3000 : preparingFor === '9th' && qbSubject === 'biology' && bioChapter9 === 'tissues' ? 3000 : preparingFor === '9th' && qbSubject === 'biology' && bioChapter9 === 'diversity' ? 2700 : preparingFor === '10th' && qbSubject === 'chemistry' && chemChapter10 === 'carbon' ? 3000 : preparingFor === '10th' && qbSubject === 'physics' && physicsChapter10 === 'magnetic' ? 3000 : preparingFor === '10th' && qbSubject === 'physics' && physicsChapter10 === 'electricity' ? 3600 : chemChapter10 === 'acids' || chemChapter10 === 'metals' ? 2700 : undefined}
                isLightMode={isLightMode}
              />
            </div>

          </div>
        </div>
      )}

      {activeView === 'homeworkGuidelines' && user && (
        <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
          <div className="max-w-3xl mx-auto space-y-6">
            <button onClick={goBack} className={`flex items-center gap-1.5 text-xs font-bold cursor-pointer ${isLightMode ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-slate-200'}`}>
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>

            <div className={`border rounded-2xl p-6 shadow-lg space-y-2 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h1 className={`text-xl font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <Award className="w-5 h-5 text-cyan-400" /> Homework Scoring Guidelines
              </h1>
              <p className={`text-sm font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                Every homework submission is checked against CBSE board guidelines. Here's exactly how your score is decided, so there are no surprises.
              </p>
            </div>

            <div className={`border rounded-2xl p-6 shadow-lg space-y-3 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h2 className={`text-sm font-black flex items-center gap-2 uppercase tracking-wide ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> These never affect your score
              </h2>
              <ul className="space-y-2">
                {[
                  'Handwriting quality or neatness -- even if it\'s a bit messy, your score is not reduced for it.',
                  'Cutting, crossing out, or scribbling over a mistake and redoing it -- correcting yourself is completely normal.',
                  'Marking a single question as "doubt" -- that question is never treated as wrong or missing, even if you attempted it first and got stuck. (Marking a large share of the whole assignment as doubt does affect your score -- see the doubt-marking policy below.)',
                  'Starting a question\'s working on one page and finishing it on a later page -- this is normal when writing by hand and never counts against you.',
                ].map((line, i) => (
                  <li key={i} className={`flex items-start gap-2 text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`border rounded-2xl p-6 shadow-lg space-y-3 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h2 className={`text-sm font-black flex items-center gap-2 uppercase tracking-wide ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <AlertTriangle className="w-4 h-4 text-amber-400" /> These do affect your score
              </h2>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                Each of the following costs exactly <b>1 mark</b> out of 10 -- a question with several wrong parts (e.g. parts (i)-(iv)) still only costs 1 mark total, not one per part:
              </p>
              <ul className="space-y-2">
                {[
                  'A question that is completely missing -- no answer written, and not marked as doubt.',
                  'A question that is attempted but solved incorrectly.',
                  'A question solved without the proper CBSE method/steps -- e.g. skipping required working or not showing the final answer clearly.',
                ].map((line, i) => (
                  <li key={i} className={`flex items-start gap-2 text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`border rounded-2xl p-6 shadow-lg space-y-3 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h2 className={`text-sm font-black flex items-center gap-2 uppercase tracking-wide ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <AlertTriangle className="w-4 h-4 text-amber-400" /> Late submission penalty
              </h2>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                Your ORIGINAL submission for an assignment (not an improvement -- see below) loses marks for the days it is late, on top of the regular checking above:
              </p>
              <ul className="space-y-2">
                {[
                  '1 day late -- 1 mark deducted.',
                  '2 days late -- 3 marks deducted.',
                  '3 days late -- 3 marks deducted.',
                  '4 days late -- 4 marks deducted.',
                  '5 days late -- 5 marks deducted.',
                  'More than 5 days late -- still only 5 marks deducted. 5 marks is the most that can ever be deducted for lateness.',
                ].map((line, i) => (
                  <li key={i} className={`flex items-start gap-2 text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                Each class's deadline is the same day at:
              </p>
              <ul className="space-y-2">
                {[
                  'Class X -- 4:45 PM the following day.',
                  'Class IX -- 5:45 PM the following day.',
                  'Class VIII -- 6:45 PM the following day.',
                ].map((line, i) => (
                  <li key={i} className={`flex items-start gap-2 text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                <b>Electricity homeworks</b> are never marked late and never lose marks for lateness.
              </p>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                <b>Improving your score (Improve Score) is never penalised:</b> there is no deduction for improving, whether you improve after 1 day, 2 days or any time later. Only the late deduction of your original submission (if it was late) stays; nothing more is ever added for improving.
              </p>
            </div>

            <div className={`border rounded-2xl p-6 shadow-lg space-y-3 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h2 className={`text-sm font-black flex items-center gap-2 uppercase tracking-wide ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <AlertTriangle className="w-4 h-4 text-amber-400" /> Doubt-marking policy
              </h2>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                Marking an individual question "doubt" never counts against that question -- whether it's left blank or you attempted it and got stuck. But how many questions you mark doubt, as a share of the whole assignment, does affect your total score:
              </p>
              <ul className="space-y-2">
                {[
                  '0-30% of the assigned questions marked doubt -- no deduction at all.',
                  'Over 30% up to 50% marked doubt -- a flat 3 marks deducted.',
                  'Over 50% marked doubt -- no marks are given for that submission.',
                ].map((line, i) => (
                  <li key={i} className={`flex items-start gap-2 text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                This is separate from and on top of the regular checking above -- every non-doubt question is still scored normally on its own merits first.
              </p>
            </div>

            <div className={`border rounded-2xl p-6 shadow-lg space-y-3 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h2 className={`text-sm font-black flex items-center gap-2 uppercase tracking-wide ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <Info className="w-4 h-4 text-cyan-400" /> Precautions for a good score
              </h2>
              <ul className="space-y-2">
                {[
                  'Attempt every question that was assigned. If you genuinely don\'t know one, write "doubt" next to its number instead of leaving it blank.',
                  'Show your full working/steps in the proper CBSE format, not just the final answer.',
                  'Submit clear photos of every page (or one combined PDF) -- if a page is completely unreadable, that specific question can\'t be checked.',
                  'Submit before the deadline for your class -- submitting late is still allowed, but it costs marks: 1 mark for 1 day, 3 marks for 2 days, and up to 5 marks at most.',
                ].map((line, i) => (
                  <li key={i} className={`flex items-start gap-2 text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                    <span className="text-cyan-400 font-black mt-0.5 shrink-0">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`border rounded-2xl p-6 shadow-lg space-y-3 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h2 className={`text-sm font-black flex items-center gap-2 uppercase tracking-wide ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <Upload className="w-4 h-4 text-cyan-400" /> If your upload keeps failing
              </h2>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                Most upload failures happen because a file is too large or the phone's network connection is weak, not because anything is wrong with the app. Each individual photo or PDF must be under 10 MB.
              </p>
              <ul className="space-y-2">
                {[
                  'Prefer Photos mode over a single giant PDF -- attach one clear photo per page instead of scanning everything into one huge file.',
                  'If a scanner app (e.g. Google Drive scan, Adobe Scan, CamScanner) is producing a very large PDF, lower its export quality/resolution setting, or switch to Photos mode instead.',
                  'Avoid taking photos at your camera\'s absolute maximum resolution -- the default/normal camera setting is already far more than sharp enough to be read clearly.',
                  'Upload on Wi-Fi or a strong mobile signal where possible -- a large file on a weak connection is the most common reason an upload gets stuck or fails partway through.',
                  'If one photo still won\'t upload, retake it in normal daylight instead of using flash or zoom -- overly detailed/zoomed photos produce much larger files for no benefit.',
                ].map((line, i) => (
                  <li key={i} className={`flex items-start gap-2 text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                    <span className="text-cyan-400 font-black mt-0.5 shrink-0">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`border rounded-2xl p-6 shadow-lg space-y-2 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h2 className={`text-sm font-black flex items-center gap-2 uppercase tracking-wide ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <RefreshCw className="w-4 h-4 text-amber-400" /> Didn't score full marks? You can improve it
              </h2>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                Our goal is never to mark you down permanently -- it's to help you get it right. Anytime you don't score 10/10, an "Improve Score" button appears next to that submission in "Your Submissions". Add photos of just the missing or corrected questions and resubmit -- a question you got wrong the first time will be marked correct and count toward your score if it's right this time, without needing to redo everything from scratch.
              </p>
            </div>

            <button
              onClick={() => changeView('homework')}
              className="w-full py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition"
            >
              Back to Homework
            </button>
          </div>
        </div>
      )}

      {activeView === 'homework' && user && (
        <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
          <div className="max-w-3xl mx-auto space-y-6">

            <div className={`border rounded-2xl p-6 shadow-lg space-y-3 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className={`text-lg font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  <FileText className="w-5 h-5 text-amber-400" /> Homework Assigned
                </h2>
                <button
                  onClick={() => changeView('homeworkGuidelines')}
                  className={`flex items-center gap-1 text-[11px] font-black uppercase tracking-wide cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}
                >
                  <Info className="w-3.5 h-3.5" /> Scoring Guidelines
                </button>
              </div>
              {assignmentsLoading ? (
                <div className="text-center py-4 text-xs font-semibold text-slate-500">Loading assignments...</div>
              ) : recentAssignmentsForStudent.length === 0 ? (
                <div className="text-center py-4 text-xs font-semibold text-slate-500">No homework assigned yet.</div>
              ) : (
                <div className={`divide-y ${isLightMode ? 'divide-slate-200' : 'divide-slate-800/60'}`}>
                  {recentAssignmentsForStudent.map((a) => {
                    const badge = homeworkStatusBadge(a);
                    return (
                    <div key={a.id} className="py-3 flex items-start justify-between gap-2">
                      <div>
                        <p className={`text-xs font-bold flex items-center gap-1.5 ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>
                          {a.title}
                          <span className={`shrink-0 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${badge.className}`}>{badge.text}</span>
                        </p>
                        {a.subject && <p className="text-[10px] font-mono text-cyan-400 mt-0.5">{a.subject}</p>}
                        {a.description && <p className={`text-[11px] mt-1 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{a.description}</p>}
                        <p className={`text-[10px] font-mono mt-1 ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>
                          {formatDateIST(a.createdAt)} • {a.targetClass === 'All' ? 'All Classes' : `${a.targetClass === 'canadian' ? 'Canadian Board' : 'Class ' + a.targetClass}`}
                        </p>
                        {getEffectiveDeadline(a) && <p className="text-[10px] font-bold text-amber-400 mt-0.5">Deadline: {formatDeadline(getEffectiveDeadline(a), a.targetClass)}</p>}
                        {a.fileUrl && (
                          <a
                            href={a.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            download
                            className={`mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide border transition-colors ${isLightMode ? 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20'}`}
                          >
                            <Download className="w-3.5 h-3.5" /> Download Question PDF
                          </a>
                        )}
                        {a.answersUrl && (<a href={a.answersUrl} target="_blank" rel="noreferrer" download className={`mt-2 ml-1.5 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wide border transition-colors ${isLightMode ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'}`}><Download className="w-3 h-3" /> Answers</a>)}
                      </div>
                    </div>
                    );
                  })}
                </div>
              )}
            </div>

            <AllSheetsLibrary sheets={allAssignmentsForStudent} isLightMode={isLightMode} formatDate={formatDateIST} />

            <div id="homework-upload-form" className={`border rounded-2xl p-6 shadow-lg space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h2 className={`text-lg font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <Upload className="w-5 h-5 text-cyan-400" /> {mySubmissions.some((s) => s.assignmentId === selectedAssignmentId) ? 'Update Homework' : 'Submit Homework'}
              </h2>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                {mySubmissions.some((s) => s.assignmentId === selectedAssignmentId)
                  ? "You've already submitted this homework -- uploading again replaces your existing submission with this new one and rechecks it, rather than creating a separate copy."
                  : 'Upload photos of every completed page (or a single PDF). Multiple photos are automatically combined into one PDF. It will be checked and feedback will be sent here.'}{' '}
                <button type="button" onClick={() => changeView('homeworkGuidelines')} className={`underline cursor-pointer font-black ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}>
                  See how your score is calculated.
                </button>
              </p>

              {homeworkError && (
                <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2.5">{homeworkError}</div>
              )}

              <form onSubmit={handleHomeworkUpload} className="space-y-3">
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Your Homeworks (Click One To Upload)</label>
                  {recentAssignmentsForStudent.length > 0 ? (
                    <div className="space-y-1.5 max-h-80 overflow-y-auto pr-0.5">
                      {recentAssignmentsForStudent.map((a) => {
                        const badge = homeworkStatusBadge(a);
                        const isSelected = selectedAssignmentId === a.id;
                        const hasSub = !!mySubmissionByAssignment[a.id];
                        return (
                          <div
                            key={a.id}
                            className={`w-full px-3 py-2.5 rounded-lg border transition ${isSelected ? 'border-cyan-500 bg-cyan-500/10' : (isLightMode ? 'bg-white border-slate-200' : 'bg-slate-950 border-slate-800')}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="min-w-0">
                                <p className={`text-xs font-black truncate ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{a.title}</p>
                                <p className={`text-[10px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                                  {formatAssignmentDate(a.assignedDate)}{getEffectiveDeadline(a) ? ` • Deadline: ${formatDeadline(getEffectiveDeadline(a), a.targetClass)}` : ''}
                                </p>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className={`text-[10px] font-black uppercase tracking-wide px-2 py-1 rounded-lg ${badge.className}`}>{badge.text}</span>
                                <button
                                  type="button"
                                  onClick={() => setSelectedAssignmentId(a.id)}
                                  className="text-[10px] font-black uppercase tracking-wide px-2 py-1 rounded-lg bg-cyan-500 text-slate-950 cursor-pointer hover:bg-cyan-400 transition"
                                >
                                  {hasSub ? 'Modify' : 'Submit'}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className={`text-xs font-semibold rounded-xl py-2 px-3 border ${isLightMode ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
                      No homework assignment has been posted for your class yet.
                    </p>
                  )}
                </div>
                {selectedAssignmentId && (() => {
                  const selectedAssignment = recentAssignmentsForStudent.find((a) => a.id === selectedAssignmentId);
                  const existingSub = mySubmissionByAssignment[selectedAssignmentId];
                  if (!selectedAssignment) return null;
                  return (
                <>
                <div className={`space-y-2 rounded-xl border p-3 ${isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/60 border-slate-800'}`}>
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <p className={`text-xs font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{selectedAssignment.title}</p>
                      <p className={`text-[10px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                        {formatAssignmentDate(selectedAssignment.assignedDate)}{getEffectiveDeadline(selectedAssignment) ? ` • Deadline: ${formatDeadline(getEffectiveDeadline(selectedAssignment), selectedAssignment.targetClass)}` : ''}
                      </p>
                    </div>
                    <button type="button" onClick={() => changeView('homeworkGuidelines')} className={`text-[10px] font-black uppercase tracking-wide underline cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}>
                      Guidelines
                    </button>
                  </div>
                  {selectedAssignment.fileUrl && (
                    <a href={selectedAssignment.fileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-cyan-400 hover:text-cyan-300 cursor-pointer">
                      <Download className="w-3 h-3" /> View Assigned Homework
                    </a>
                  )}
                  {existingSub && (
                    <div className={`space-y-1 pt-2 border-t ${isLightMode ? 'border-slate-200' : 'border-slate-800'}`}>
                      <p className={`text-[10px] font-black uppercase tracking-wide ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Your Previous Submission -- Score: {typeof existingSub.aiScore === 'number' ? existingSub.aiScore : '—'}</p>
                      {existingSub.fileUrl && (
                        <a href={existingSub.fileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-cyan-400 hover:text-cyan-300 cursor-pointer">
                          <Download className="w-3 h-3" /> View What You Uploaded
                        </a>
                      )}
                      {existingSub.aiFeedback && (
                        <p className={`text-xs font-semibold whitespace-pre-line ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>{existingSub.aiFeedback}</p>
                      )}
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Subject / Topic (optional)</label>
                  <input
                    type="text"
                    value={homeworkSubject}
                    onChange={(e) => setHomeworkSubject(e.target.value)}
                    placeholder="e.g. Reflection of Light - Q1 to Q5"
                    className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                  />
                </div>
                <div className="space-y-2">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Homework Photos or a PDF</label>
                  <div className="flex gap-1.5">
                    <button type="button" onClick={() => { setHomeworkMode('photos'); startNewHomeworkSession(); }} className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${homeworkMode === 'photos' ? 'bg-cyan-500 text-slate-950' : (isLightMode ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-400')}`}>Photos</button>
                    <button type="button" onClick={() => { setHomeworkMode('pdf'); startNewHomeworkSession(); }} className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${homeworkMode === 'pdf' ? 'bg-cyan-500 text-slate-950' : (isLightMode ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-400')}`}>PDF</button>
                  </div>
                  {homeworkMode === 'photos' ? (
                    <>
                      <PhotoUploader
                        key={homeworkSessionId}
                        token={user!.token}
                        sessionId={homeworkSessionId}
                        isLightMode={isLightMode}
                        disabled={homeworkUploading}
                        accent="cyan"
                        onChange={(paths, uploading, hasError) => { setHomeworkPhotoTempPaths(paths); setHomeworkPhotosUploading(uploading); setHomeworkPhotoHasError(hasError); }}
                      />
                      <p className={`text-[10px] font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>Attach one photo per page -- use the camera button on a phone, or add photos from your gallery.</p>
                    </>
                  ) : (
                    <>
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => handleHomeworkPdfPicked(e.target.files?.[0] || null)}
                        className={`w-full text-xs font-semibold file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-black file:uppercase file:cursor-pointer cursor-pointer ${isLightMode ? 'text-slate-600 file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200' : 'text-slate-400 file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700'}`}
                      />
                      <p className={`text-[10px] font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>Scan your pages into one PDF with your phone's scanner app (e.g. Google Drive or Adobe Scan) and upload it here -- no page limit.</p>
                    </>
                  )}
                </div>
                {homeworkPdfPrep && homeworkMode === 'pdf' && (
                  <p className={`text-[11px] font-bold ${isLightMode ? 'text-cyan-700' : 'text-cyan-400'}`}>{homeworkPdfPrep}</p>
                )}
                {homeworkUploading && homeworkMode === 'pdf' && (
                  <div className="space-y-1">
                    <div className={`h-2 rounded-full overflow-hidden ${isLightMode ? 'bg-slate-200' : 'bg-slate-800'}`}>
                      <div className="h-full bg-cyan-400 transition-all duration-200" style={{ width: `${homeworkUploadProgress}%` }} />
                    </div>
                    <p className={`text-[10px] font-bold text-right ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{homeworkUploadProgress}% uploaded</p>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={homeworkUploading || !!homeworkPdfPrep || homeworkPhotosUploading || (homeworkMode === 'photos' && homeworkPhotoHasError) || (homeworkMode === 'photos' ? homeworkPhotoTempPaths.length === 0 : !homeworkPdfFile) || !selectedAssignmentId}
                  className="w-full py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {homeworkUploading ? 'Uploading & Checking...' : homeworkPhotosUploading ? 'Photos still uploading...' : (homeworkMode === 'photos' && homeworkPhotoHasError) ? 'Fix failed photo first' : mySubmissions.some((s) => s.assignmentId === selectedAssignmentId) ? 'Update Homework' : 'Submit Homework'}
                </button>
                </>
                  );
                })()}
              </form>
            </div>

            <div className={`border rounded-2xl p-6 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h3 className="text-sm font-black tracking-tight uppercase font-mono tracking-widest text-[#22d3ee]">
                Your Submissions ({mySubmissions.length})
              </h3>
              <div className={`mt-4 divide-y ${isLightMode ? 'divide-slate-200' : 'divide-slate-800/60'}`}>
                {homeworkLoading ? (
                  <div className="text-center py-6 text-xs font-semibold text-slate-500">Loading your submissions...</div>
                ) : mySubmissions.length === 0 ? (
                  <div className="text-center py-6 text-xs font-semibold text-slate-500">No homework submitted yet.</div>
                ) : (
                  mySubmissions.map((sub) => (
                    <div key={sub.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{sub.subject || 'Homework Submission'}</p>
                        <p className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{formatDateTimeIST(sub.submittedAt)}</p>
                        {sub.aiFeedback && (
                          <p className={`text-[10px] mt-1 whitespace-pre-line ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{sub.aiFeedback}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {sub.aiScore != null && (
                          <span className="text-xs font-black text-emerald-400">{sub.aiScore}/10</span>
                        )}
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
                          sub.status === 'pending' && sub.fileProblem ? 'bg-red-500/10 text-red-400 border border-red-500/20' : sub.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'
                        }`}>
                          {sub.status === 'pending' && sub.fileProblem ? 'upload again' : sub.status}
                        </span>
                        {sub.fileUrl && (
                          <a href={sub.fileUrl} target="_blank" rel="noreferrer" className="p-1 rounded hover:bg-cyan-500/10 text-cyan-400 hover:text-cyan-300 cursor-pointer" title="View submitted file">
                            <Eye className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {sub.status === 'checked' && sub.aiScore != null && sub.aiScore < 10 && sub.assignmentId && (
                          <button
                            type="button"
                            onClick={() => handleResubmitClick(sub)}
                            className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wide bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 cursor-pointer transition"
                            title="Add corrected or missing pages to improve this score"
                          >
                            <RefreshCw className="w-3 h-3" /> Improve Score
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {activeView === 'revision' && user && isCanadianStudent && (
        <div className={`flex-1 overflow-y-auto px-4 py-12 ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'}`}>
          <div className="max-w-md mx-auto text-center space-y-3">
            <p className="text-base font-black">Revision papers are not available for the Canadian Board yet</p>
            <p className={`text-sm font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Your homework is on your Home page.</p>
            <button onClick={() => changeView('hub')} className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl ${isLightMode ? 'bg-slate-200 text-slate-700' : 'bg-slate-800 text-slate-200'}`}>Back to Home</button>
          </div>
        </div>
      )}
      {activeView === 'revision' && user && !isCanadianStudent && (
        <Revision isLightMode={isLightMode} user={{ name: user.name, email: user.email, token: user.token, role: user.role, studentClass: user.studentClass }} />
      )}

      {activeView === 'ncertDownloads' && user && isCanadianStudent && (
        <div className={`flex-1 overflow-y-auto px-4 py-12 ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'}`}>
          <div className="max-w-md mx-auto text-center space-y-3">
            <p className="text-base font-black">NCERT downloads are for the CBSE classes</p>
            <p className={`text-sm font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Your teacher will share your Canadian Maths material separately.</p>
            <button onClick={() => changeView('hub')} className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl ${isLightMode ? 'bg-slate-200 text-slate-700' : 'bg-slate-800 text-slate-200'}`}>Back to Home</button>
          </div>
        </div>
      )}
      {activeView === 'ncertDownloads' && user && !isCanadianStudent && !canDownloadPdf && (
        <div className={`flex-1 overflow-y-auto px-4 py-12 ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'}`}>
          <div className="max-w-md mx-auto text-center space-y-3">
            <p className="text-base font-black">PDF downloads are for classroom students</p>
            <p className={`text-sm font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Downloads are available to students registered for the offline (classroom) batch. You can read all your notes and practise on the website.</p>
            <button onClick={() => changeView('hub')} className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl ${isLightMode ? 'bg-slate-200 text-slate-700' : 'bg-slate-800 text-slate-200'}`}>Back to home</button>
          </div>
        </div>
      )}
      {activeView === 'ncertDownloads' && user && !isCanadianStudent && canDownloadPdf && (
        <NcertDownloads isLightMode={isLightMode} user={{ email: user.email, token: user.token }} />
      )}

      {activeView === 'startStudying' && (() => {
        const effectiveClass: '8th' | '9th' | '10th' | null = !isClassExempt
          ? (studentTrack === '8th' || studentTrack === '9th' || studentTrack === '10th' ? studentTrack : null)
          : studyingClass;

        return (
          <div className={`flex-1 overflow-y-auto px-4 py-12 transition-colors duration-300 ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'} scrollbar-thin`}>
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="space-y-2">
                <span className={`text-xs uppercase font-mono font-black px-2.5 py-0.5 rounded border ${isLightMode ? 'text-cyan-800 bg-cyan-100 border-cyan-300' : 'text-cyan-400 bg-cyan-400/10 border border-cyan-500/20'}`}>
                  Start Studying
                </span>
                <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${isLightMode ? 'text-slate-800' : 'text-slate-100'}`}>
                  {effectiveClass ? `Class ${effectiveClass.replace('th', '')} -- Choose a Subject` : 'Which class are you studying?'}
                </h1>
                <p className={`text-xs sm:text-sm font-medium ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                  {effectiveClass ? 'Pick a subject to open its study notes.' : 'Select a class to see its available subjects.'}
                </p>
              </div>

              {!isClassExempt && effectiveClass === null && (
                <div className={`rounded-2xl border p-6 text-center space-y-2 ${isLightMode ? 'bg-cyan-50 border-cyan-300' : 'bg-cyan-950/20 border-cyan-500/20'}`}>
                  <p className={`text-sm font-black ${isLightMode ? 'text-cyan-800' : 'text-cyan-300'}`}>Start Studying covers Class 8, 9 and 10</p>
                  <p className={`text-xs font-semibold ${isLightMode ? 'text-cyan-700' : 'text-cyan-200/80'}`}>Your registered track isn't part of this yet -- use the Notes menu above for your content.</p>
                </div>
              )}

              {isClassExempt && effectiveClass === null && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {(['8th', '9th', '10th'] as const).map((cls) => (
                    <button
                      key={cls}
                      onClick={() => setStudyingClass(cls)}
                      className={`flex flex-col items-center justify-center gap-2 p-8 rounded-2xl border text-center transition duration-200 cursor-pointer ${
                        isLightMode ? 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300' : 'bg-slate-950/70 border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700'
                      }`}
                    >
                      <GraduationCap className={`w-8 h-8 ${isLightMode ? 'text-cyan-600' : 'text-cyan-400'}`} />
                      <span className={`text-lg font-black ${isLightMode ? 'text-slate-800' : 'text-slate-100'}`}>Class {cls.replace('th', '')}</span>
                    </button>
                  ))}
                </div>
              )}

              {effectiveClass !== null && (
                <div className="space-y-4">
                  {isClassExempt && (
                    <button
                      onClick={() => { setStudyingClass(null); setUnderConstructionSubject(null); }}
                      className={`text-xs font-bold flex items-center gap-1 cursor-pointer ${isLightMode ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Choose a different class
                    </button>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SUBJECT_CARDS.map((s) => {
                      const available = SUBJECT_AVAILABILITY[effectiveClass][s.id];
                      const Icon = s.icon;
                      return (
                        <button
                          key={s.id}
                          onClick={() => openSubject(effectiveClass, s.id)}
                          className={`flex items-center gap-3 p-5 rounded-2xl border text-left transition duration-200 cursor-pointer bg-gradient-to-br ${s.color} ${!available ? 'opacity-70' : ''}`}
                        >
                          <Icon className="w-7 h-7 shrink-0" />
                          <div>
                            <p className={`text-base font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{s.id}</p>
                            <p className={`text-[11px] font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-300'}`}>{available ? 'Notes available' : 'Coming soon'}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {underConstructionSubject && (
                    <div className={`rounded-2xl border p-6 text-center space-y-2 ${isLightMode ? 'bg-amber-50 border-amber-300' : 'bg-amber-950/20 border-amber-500/20'}`}>
                      <Construction className={`w-6 h-6 mx-auto ${isLightMode ? 'text-amber-600' : 'text-amber-400'}`} />
                      <p className={`text-sm font-black ${isLightMode ? 'text-amber-800' : 'text-amber-300'}`}>{underConstructionSubject} notes for Class {effectiveClass.replace('th', '')} are under construction</p>
                      <p className={`text-xs font-semibold ${isLightMode ? 'text-amber-700' : 'text-amber-200/80'}`}>They'll open here as soon as they're ready. Check back soon!</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {activeView === 'latestNews' && (
        <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="space-y-1">
              <h1 className={`text-2xl font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                <Megaphone className="w-6 h-6 text-amber-400" /> Latest Updates
              </h1>
              <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Syllabus notices and announcements posted by your teacher.</p>
            </div>

            {announcementsLoading ? (
              <div className="text-center py-8 text-xs font-semibold text-slate-500">Loading updates...</div>
            ) : visibleAnnouncements.length === 0 ? (
              <div className={`text-center py-10 rounded-2xl border ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                <p className="text-xs font-semibold text-slate-500">No updates posted yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {visibleAnnouncements.map((a) => (
                  <div key={a.id} className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm font-black ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{a.title}{isNewUpdate(a.createdAt) && <span className="ml-2 text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 align-middle">New</span>}</p>
                      {a.targetClass !== 'All' && (
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">{a.targetClass === 'canadian' ? 'Canadian' : 'Class ' + a.targetClass.replace('th', '')}</span>
                      )}
                    </div>
                    {(() => {
                      const parts = updateParts(a.message);
                      const open = openUpdateId === a.id;
                      return (
                        <>
                          <p className={`text-xs mt-2 leading-relaxed ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>{parts.summary}</p>
                          {parts.details && (
                            <>
                              {open && <p className={`text-xs mt-3 pt-3 border-t whitespace-pre-wrap leading-relaxed ${isLightMode ? 'text-slate-600 border-slate-200' : 'text-slate-400 border-slate-800'}`}>{parts.details}</p>}
                              <button onClick={() => setOpenUpdateId(open ? null : a.id)} className={`mt-2 text-[11px] font-black cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}>{open ? 'Hide details ▲' : 'Read details ▼'}</button>
                            </>
                          )}
                        </>
                      );
                    })()}
                    <p className={`text-[10px] font-mono mt-3 ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>{formatDateIST(a.createdAt)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeView === 'profile' && user && (
        <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
          <div className="max-w-6xl mx-auto">
            <ProfileCenter
              user={user as any}
              isLightMode={isLightMode}
              onUserUpdated={(updated: any) => {
                const next = { ...updated, token: user.token };
                setUser(next);
                if (localStorage.getItem('optics_v1_user')) localStorage.setItem('optics_v1_user', JSON.stringify(next));
                else sessionStorage.setItem('optics_v1_user', JSON.stringify(next));
              }}
            />
          </div>
        </div>
      )}

      {profileCardEmail && user && (
        <StudentProfileCard email={profileCardEmail} token={user.token} isLightMode={isLightMode} onClose={() => setProfileCardEmail(null)} />
      )}

      {activeView === 'forum' && (() => {
        const isAdmin = !!user?.email && ADMIN_EMAILS.includes(user.email);

        if (forumActiveThreadId) {
          return (
            <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
              <div className="max-w-2xl mx-auto space-y-4">
                <button onClick={backToForumList} className={`text-xs font-bold flex items-center gap-1 cursor-pointer ${isLightMode ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-slate-200'}`}>
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Learners Adda
                </button>

                {forumThreadLoading ? (
                  <div className="text-center py-8 text-xs font-semibold text-slate-500">Loading thread...</div>
                ) : forumThreadDetail ? (
                  <>
                    <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                      <div className="flex items-start justify-between gap-2">
                        <h1 className={`text-lg font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{forumThreadDetail.title}</h1>
                        {isAdmin && (
                          <button onClick={() => handleDeleteForumThread(forumThreadDetail.id)} className="p-1 rounded hover:bg-red-500/10 text-slate-500 hover:text-red-400 cursor-pointer shrink-0" title="Delete thread">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <p className={`text-[10px] font-mono mt-1 flex items-center gap-1.5 ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>
                        <ProfileLink email={forumThreadDetail.authorEmail} name={forumThreadDetail.authorName} /> • {formatDateTimeIST(forumThreadDetail.createdAt)}
                        {forumThreadDetail.status === 'pending' && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-wider">Pending Approval</span>
                        )}
                      </p>
                      <p className={`text-sm mt-3 whitespace-pre-wrap leading-relaxed ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>{forumThreadDetail.body}</p>
                      {forumThreadDetail.imageUrl && (
                        <img src={forumThreadDetail.imageUrl} alt="Attached" className="mt-3 rounded-xl max-h-80 border border-slate-800" />
                      )}
                    </div>

                    <div className="space-y-2.5">
                      <p className={`text-[10px] font-black uppercase tracking-wider font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                        {forumReplies.length} {forumReplies.length === 1 ? 'Reply' : 'Replies'}
                      </p>
                      {forumReplies.map((r) => (
                        <div key={r.id} className={`border rounded-xl p-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                          <div className="flex items-start justify-between gap-2">
                            <p className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}><ProfileLink email={r.authorEmail} name={r.authorName} /></p>
                            {isAdmin && (
                              <button onClick={() => handleDeleteForumReply(r.id)} className="p-0.5 rounded hover:bg-red-500/10 text-slate-500 hover:text-red-400 cursor-pointer shrink-0" title="Delete reply">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <p className={`text-[10px] font-mono flex items-center gap-1.5 ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>
                            {formatDateTimeIST(r.createdAt)}
                            {r.status === 'pending' && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-wider">Pending Approval</span>
                            )}
                          </p>
                          <p className={`text-xs mt-2 whitespace-pre-wrap leading-relaxed ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{r.body}</p>
                          {r.imageUrl && (
                            <img src={r.imageUrl} alt="Attached" className="mt-2 rounded-lg max-h-60 border border-slate-800" />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className={`border rounded-2xl p-4 shadow-lg space-y-2 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                      {replyError && (
                        <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{replyError}</div>
                      )}
                      <form onSubmit={handlePostReply} className="space-y-2">
                        <textarea
                          value={replyBody}
                          onChange={(e) => setReplyBody(e.target.value)}
                          rows={3}
                          required
                          placeholder="Write a reply..."
                          className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 resize-none ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                        />
                        <div className="flex items-center gap-2">
                          <label className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider cursor-pointer transition ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}>
                            <ImageIcon className="w-3 h-3" /> {replyImage ? 'Change Image' : 'Add Image'}
                            <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => setReplyImage(e.target.files?.[0] || null)} />
                          </label>
                          {replyImage && <span className="text-[10px] text-slate-500 truncate max-w-[160px]">{replyImage.name}</span>}
                        </div>
                        <p className={`text-[10px] font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                          Approved replies are public on the internet, with your name. Do not write your phone number, address or school name.
                        </p>
                        <button
                          type="submit"
                          disabled={replyPosting}
                          className="w-full py-2 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50"
                        >
                          {replyPosting ? 'Posting...' : 'Post Reply'}
                        </button>
                      </form>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8 text-xs font-semibold text-slate-500">Thread not found.</div>
                )}
              </div>
            </div>
          );
        }

        return (
          <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h1 className={`text-2xl font-black flex items-center gap-2 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                    <MessageSquare className="w-6 h-6 text-cyan-400" /> Learners Adda
                  </h1>
                  <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Ask doubts, discuss anything -- open to every class.</p>
                </div>
                <button
                  onClick={() => setShowNewThreadForm(!showNewThreadForm)}
                  className="px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-[#22d3ee] text-slate-950 hover:bg-cyan-400 cursor-pointer transition shrink-0"
                >
                  {showNewThreadForm ? 'Cancel' : '+ New Thread'}
                </button>
              </div>

              {showNewThreadForm && (
                <div className={`border rounded-2xl p-4 shadow-lg space-y-2 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                  {newThreadError && (
                    <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{newThreadError}</div>
                  )}
                  <form onSubmit={handlePostThread} className="space-y-2">
                    <input
                      type="text"
                      value={newThreadTitle}
                      onChange={(e) => setNewThreadTitle(e.target.value)}
                      required
                      placeholder="Title -- what's your question or topic?"
                      className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                    />
                    <textarea
                      value={newThreadBody}
                      onChange={(e) => setNewThreadBody(e.target.value)}
                      rows={4}
                      required
                      placeholder="Describe your doubt or what you'd like to discuss..."
                      className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 resize-none ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                    />
                    <div className="flex items-center gap-2">
                      <label className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider cursor-pointer transition ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}>
                        <ImageIcon className="w-3 h-3" /> {newThreadImage ? 'Change Image' : 'Add Image'}
                        <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => setNewThreadImage(e.target.files?.[0] || null)} />
                      </label>
                      {newThreadImage && <span className="text-[10px] text-slate-500 truncate max-w-[160px]">{newThreadImage.name}</span>}
                    </div>
                    <p className={`text-[10px] font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                      Your post will be reviewed by an admin before it's visible to others. Once approved, it is public on the internet, with your name. Do not write your phone number, address or school name, or attach a photo of yourself.
                    </p>
                    <button
                      type="submit"
                      disabled={newThreadPosting}
                      className="w-full py-2 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50"
                    >
                      {newThreadPosting ? 'Posting...' : 'Post Thread'}
                    </button>
                  </form>
                </div>
              )}

              {forumThreadsLoading ? (
                <div className="text-center py-8 text-xs font-semibold text-slate-500">Loading threads...</div>
              ) : forumThreads.length === 0 ? (
                <div className={`text-center py-10 rounded-2xl border ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                  <p className="text-xs font-semibold text-slate-500">No threads yet. Be the first to start one!</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {forumThreads.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => openForumThread(t.id)}
                      className={`w-full text-left border rounded-2xl p-4 shadow-lg cursor-pointer transition ${isLightMode ? 'bg-white border-slate-200 hover:border-cyan-400' : 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/50'}`}
                    >
                      <div className="flex items-start gap-3">
                        {t.imageUrl && (
                          <img src={t.imageUrl} alt="Attached" className="w-14 h-14 rounded-lg object-cover border border-slate-800 shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className={`text-sm font-black ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{t.title}</p>
                            {isAdmin && (
                              <span
                                onClick={(e) => { e.stopPropagation(); handleDeleteForumThread(t.id); }}
                                className="p-1 rounded hover:bg-red-500/10 text-slate-500 hover:text-red-400 cursor-pointer shrink-0"
                                title="Delete thread"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                          <p className={`text-[10px] font-mono mt-1 flex items-center gap-1.5 flex-wrap ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>
                            <ProfileLink email={t.authorEmail} name={t.authorName} /> • {formatDateIST(t.createdAt)} • {t.replyCount} {t.replyCount === 1 ? 'reply' : 'replies'}
                            {t.status === 'pending' && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-wider">Pending Approval</span>
                            )}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                  {forumNextOffset !== null && (
                    <button type="button" onClick={fetchOlderForumThreads} disabled={forumOlderLoading} className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border cursor-pointer disabled:opacity-50 ${isLightMode ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-900/60 border-slate-700 text-slate-200'}`}>
                      {forumOlderLoading ? 'Loading...' : 'Show older questions'}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {activeView === 'admin' && user?.email && ADMIN_EMAILS.includes(user.email) && (
        <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
          <div className="max-w-6xl mx-auto space-y-8">

            {/* Admin Welcome Jumbotron */}
            <div className={`relative rounded-3xl overflow-hidden border border-amber-500/20 p-8 shadow-2xl ${isLightMode ? 'bg-gradient-to-r from-amber-50 via-white to-slate-50' : 'bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-950'}`}>
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-start justify-between gap-4 relative z-10">
                <div className="space-y-4">
                  <span className="px-3 py-1 text-xs font-black uppercase tracking-widest bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20">
                    🛡️ Core Administrator Controls [Owner Only]
                  </span>
                  <h1 className={`text-2xl sm:text-3xl font-black tracking-tight leading-tight ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                    Welcome back, {(user?.name || 'Admin').split(' ')[0]}!
                  </h1>
                  <p className={`text-xs sm:text-sm font-semibold leading-relaxed max-w-xl ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                    Approve/reject pending user registries, reset active device limits, and manage shareable Invite/Access Codes for WhatsApp & Instagram.
                  </p>
                </div>
                <button
                  onClick={fetchAdminData}
                  disabled={adminLoading}
                  title="Refresh to check for new requests"
                  className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wide border transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${isLightMode ? 'bg-white border-amber-300 text-amber-700 hover:bg-amber-50' : 'bg-slate-900/60 border-amber-500/30 text-amber-400 hover:bg-amber-500/10'}`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${adminLoading ? 'animate-spin' : ''}`} />
                  {adminLoading ? 'Refreshing…' : 'Refresh'}
                </button>
              </div>
            </div>

            <AdminMockMarks token={user.token} isLightMode={isLightMode} />

            <AdminSchoolProgress token={user.token} isLightMode={isLightMode} />

            <AdminFeedback token={user.token} isLightMode={isLightMode} />

            {adminActionMessage && (
              <div className={`text-xs font-bold rounded-lg px-3 py-2.5 border ${
                adminActionMessage.type === 'success'
                  ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                  : 'text-red-400 bg-red-500/10 border-red-500/20'
              }`}>
                {adminActionMessage.text}
              </div>
            )}

            {/* Class-wise Revision leaderboards -- all three classes at a glance on the admin's own landing view */}
            <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-amber-400 mb-3">
                <Trophy className="w-4 h-4" /> Revision Leaderboards
              </h3>
              {adminLeaderboardLoading && (
                <p className={`text-xs font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Loading leaderboards...</p>
              )}
              {adminLeaderboardError && (
                <p className="text-xs font-bold text-red-400">{adminLeaderboardError}</p>
              )}
              {adminLeaderboardClasses && !adminLeaderboardLoading && (
                <div className="space-y-5">
                  {adminLeaderboardClasses.map((cls) => (
                    <div key={cls.classLabel}>
                      <h4 className={`text-xs font-black uppercase tracking-wide mb-2 ${isLightMode ? 'text-slate-800' : 'text-slate-200'}`}>Class {cls.classLabel}</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <RevisionCategoryCard sectionKey="attempted" title="Most Tests Attempted" rows={cls.mostAttempted} format={(v) => `${v} test${v === 1 ? '' : 's'}`} empty="No attempts yet." isLightMode={isLightMode} />
                        <RevisionCategoryCard sectionKey="percentage" title="Highest Percentage (Last 5 Tests)" rows={cls.highestPercentage} format={(v) => `${v}%`} empty="No graded papers yet." isLightMode={isLightMode} />
                        <RevisionCategoryCard sectionKey="improvers" title="Top Improvers" rows={cls.topImprovers} format={(v) => `+${v} marks`} empty="No improvements yet." isLightMode={isLightMode} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Admin Panel Rows (single-column stack: guarantees no dead space regardless of how tall any card grows) */}
            <div className="space-y-6">

              {/* Pending action registry */}
              <div>
                <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                  <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-amber-400">
                    <UserCheck className="w-42 h-4" /> Pending Approvals Queue
                  </h3>
                  <p className={`text-[11px] mt-1 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Student accounts waiting for your owner manual authorization before they can log in.</p>

                  <div className={`mt-4 divide-y ${isLightMode ? 'divide-slate-200' : 'divide-slate-800/60'}`}>
                    {adminUsers.filter(u => u.status === 'pending').length === 0 ? (
                      <div className="text-center py-6 text-xs font-semibold text-slate-500">
                        🎉 Splendid! No pending registrations in queue.
                      </div>
                    ) : (
                      adminUsers.filter(u => u.status === 'pending').map((pUser) => (
                        <div key={pUser.email} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans">
                          <div>
                            <p className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{pUser.name}</p>
                            <p className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{pUser.email}</p>
                            <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-cyan-950/40 text-cyan-400 border border-cyan-800/20">
                              Class: {pUser.studentClass || "10th"}
                            </span>
                            <span className={`inline-block mt-1 ml-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold border ${pUser.studentType === 'online' ? 'bg-violet-950/40 text-violet-400 border-violet-800/20' : 'bg-amber-950/40 text-amber-400 border-amber-800/20'}`}>
                              {pUser.studentType === 'online' ? 'Online' : 'Offline'}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleApproveUser(pUser.email)}
                              className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black text-[10px] uppercase cursor-pointer hover:bg-emerald-400"
                            >
                              Approve ✅
                            </button>
                            <button
                              onClick={() => handleRejectUser(pUser.email)}
                              className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 hover:text-white font-black text-[10px] uppercase cursor-pointer"
                            >
                              Deny ❌
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* AI Chapter Notes: upload -> AI generation -> admin approve/reject/correct */}
              <div>
                <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                  <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-violet-400">
                    <Sparkles className="w-4 h-4" /> AI Chapter Notes
                  </h3>
                  <p className={`text-[11px] mt-1 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    Upload an NCERT chapter PDF and the AI drafts point-wise notes with diagrams in the background. You'll get an email when a chapter is ready, and nothing reaches students until you Approve it here.
                  </p>

                  {cnMessage && (
                    <div className={`mt-3 px-3 py-2 rounded-lg text-[11px] font-bold ${cnMessage.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                      {cnMessage.text}
                    </div>
                  )}

                  <div className="mt-4 grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className={`text-[10px] font-bold uppercase ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Class</label>
                      <select value={cnClass} onChange={(e) => setCnClass(e.target.value as any)} className={`mt-1 w-full text-xs font-bold rounded-lg px-2.5 py-2 border ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-700 text-slate-100'}`}>
                        <option value="8th">8th</option>
                        <option value="9th">9th</option>
                        <option value="10th">10th</option>
                      </select>
                    </div>
                    <div>
                      <label className={`text-[10px] font-bold uppercase ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Subject</label>
                      <select value={cnSubject} onChange={(e) => setCnSubject(e.target.value as any)} className={`mt-1 w-full text-xs font-bold rounded-lg px-2.5 py-2 border ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-700 text-slate-100'}`}>
                        <option value="Maths">Maths</option>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Biology">Biology</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-3">
                    <label className={`text-[10px] font-bold uppercase ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Chapter Name</label>
                    <input value={cnChapterName} onChange={(e) => setCnChapterName(e.target.value)} placeholder="e.g. Light -- Reflection and Refraction" className={`mt-1 w-full text-xs font-semibold rounded-lg px-2.5 py-2 border ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-700 text-slate-100'}`} />
                  </div>

                  <div className="mt-3">
                    <label className={`text-[10px] font-bold uppercase ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>NCERT Chapter PDF (required)</label>
                    <input type="file" accept="application/pdf" onChange={(e) => setCnNcertFile(e.target.files?.[0] || null)} className={`mt-1 w-full text-[11px] font-semibold ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`} />
                    {cnNcertFile && <p className="text-[10px] mt-1 font-bold text-emerald-400">✓ {cnNcertFile.name}</p>}
                  </div>

                  <div className="mt-3">
                    <label className={`text-[10px] font-bold uppercase ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Supporting Notes (optional, add one or more)</label>
                    <div className="mt-1 space-y-1.5">
                      {cnSupportFiles.map((f, i) => (
                        <div key={i} className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-semibold ${isLightMode ? 'bg-slate-100 text-slate-700' : 'bg-slate-800/60 text-slate-300'}`}>
                          <span className="truncate flex items-center gap-1.5"><FileText className="w-3 h-3 shrink-0" /> {f.name}</span>
                          <button onClick={() => setCnSupportFiles(prev => prev.filter((_, pi) => pi !== i))} className="text-red-400 hover:text-red-300 shrink-0 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      ))}
                      <label className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase cursor-pointer ${isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800'}`}>
                        <Plus className="w-3.5 h-3.5" /> Add File
                        <input type="file" accept="application/pdf,image/*" className="hidden" onChange={(e) => {
                          if (e.target.files?.[0]) setCnSupportFiles(prev => [...prev, e.target.files![0]]);
                          e.target.value = '';
                        }} />
                      </label>
                    </div>
                  </div>

                  <div className="mt-3">
                    <label className={`text-[10px] font-bold uppercase ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Remarks (what kind of notes do you want?)</label>
                    <textarea value={cnRemarks} onChange={(e) => setCnRemarks(e.target.value)} rows={2} placeholder="e.g. Keep it exam-focused, include all NCERT diagrams, add formula boxes..." className={`mt-1 w-full text-xs font-semibold rounded-lg px-2.5 py-2 border resize-none ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-700 text-slate-100'}`} />
                  </div>

                  <button
                    onClick={handleCreateChapterNotesJob}
                    disabled={cnSubmitting || !cnNcertFile || !cnChapterName.trim()}
                    className="mt-4 w-full px-4 py-2.5 rounded-lg bg-violet-500 text-white font-black text-xs uppercase cursor-pointer hover:bg-violet-400 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {cnSubmitting ? 'Starting…' : 'Generate Notes'}
                  </button>

                  {/* Job list */}
                  {chapterNotesJobs.length > 0 && (
                    <div className={`mt-5 pt-4 border-t divide-y ${isLightMode ? 'border-slate-200 divide-slate-200' : 'border-slate-800 divide-slate-800/60'}`}>
                      {chapterNotesJobs.map((job) => {
                        const isExpanded = cnExpandedIds.has(job.id);
                        const isAdvancing = cnAdvancingIds.has(job.id);
                        return (
                          <div key={job.id} className="py-3">
                            <div className="flex items-center justify-between gap-3">
                              <div className="min-w-0">
                                <p className={`text-xs font-bold truncate ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{job.chapterName}</p>
                                <p className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{job.targetClass} · {job.subject}</p>
                              </div>
                              <span className={`shrink-0 px-2 py-0.5 rounded text-[9px] font-mono font-bold border ${
                                job.status === 'approved' ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/20'
                                : job.status === 'rejected' ? 'bg-red-950/40 text-red-400 border-red-800/20'
                                : job.status === 'ready_for_review' ? 'bg-amber-950/40 text-amber-400 border-amber-800/20'
                                : 'bg-cyan-950/40 text-cyan-400 border-cyan-800/20'
                              }`}>
                                {job.status === 'processing'
                                  ? (isAdvancing
                                      ? (job.currentStep === 'outline' || job.currentStep === 'revise' ? 'Writing notes…' : job.currentStep === 'review' ? 'Final check…' : /^diagram:/.test(job.currentStep) ? 'Drawing a diagram…' : 'Working…')
                                      : 'Paused -- reopen this page to resume')
                                  : job.status === 'ready_for_review' ? 'Ready for review' : job.status}
                              </span>
                            </div>

                            {job.stepError && job.status === 'processing' && (
                              <p className="text-[10px] mt-1.5 font-semibold text-red-400">⚠ {job.stepError} -- will retry automatically.</p>
                            )}

                            {job.status === 'processing' && !isAdvancing && !job.stepError && (
                              <button onClick={() => driveChapterNotesJob(job.id)} className="text-[10px] mt-1.5 font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer">Resume generating →</button>
                            )}

                            {job.status === 'ready_for_review' && (
                              <div className="mt-2">
                                <button onClick={() => setCnExpandedIds(prev => { const next = new Set(prev); next.has(job.id) ? next.delete(job.id) : next.add(job.id); return next; })} className="text-[10px] font-bold text-violet-400 hover:text-violet-300 cursor-pointer flex items-center gap-1">
                                  {isExpanded ? 'Hide preview' : 'Preview notes'} <ChevronDown className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                </button>

                                {isExpanded && job.content && (
                                  <div className={`mt-2 p-3 rounded-xl border max-h-[500px] overflow-y-auto ${isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/60 border-slate-800'}`}>
                                    <ChapterNotesViewer content={job.content} isLightMode={isLightMode} showFlags />
                                  </div>
                                )}

                                <div className="flex items-center gap-2 mt-2.5">
                                  <button onClick={() => handleApproveChapterNotes(job.id)} className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black text-[10px] uppercase cursor-pointer hover:bg-emerald-400">
                                    Approve ✅
                                  </button>
                                  <button onClick={() => handleRejectChapterNotes(job.id)} className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 hover:text-white font-black text-[10px] uppercase cursor-pointer">
                                    Reject ❌
                                  </button>
                                </div>

                                <div className="mt-2.5 flex items-center gap-2">
                                  <input
                                    value={cnCorrectionDrafts[job.id] || ''}
                                    onChange={(e) => setCnCorrectionDrafts(prev => ({ ...prev, [job.id]: e.target.value }))}
                                    placeholder="Not quite right? Describe the correction you want, then Resubmit…"
                                    className={`flex-1 text-[11px] font-semibold rounded-lg px-2.5 py-1.5 border ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-700 text-slate-100'}`}
                                  />
                                  <button
                                    onClick={() => handleRequestChapterNotesCorrection(job.id)}
                                    disabled={!(cnCorrectionDrafts[job.id] || '').trim()}
                                    className="shrink-0 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-black text-[10px] uppercase cursor-pointer hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed"
                                  >
                                    Resubmit
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Approved users database */}
              <div>
                <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                  <button
                    onClick={() => setShowRoster(!showRoster)}
                    className="w-full flex items-center justify-between gap-2 cursor-pointer text-left"
                  >
                    <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-[#22d3ee]">
                      <User className="w-4 h-4 text-cyan-400" /> Active Roster ({adminUsers.filter(u => u.status !== 'pending').length} Students)
                    </h3>
                    <ChevronDown className={`w-4 h-4 shrink-0 text-cyan-400 transition-transform ${showRoster ? 'rotate-180' : ''}`} />
                  </button>
                  <p className={`text-[11px] mt-1 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Review active devices per user. Clear session caches to unblock students with replacement browsers or tablets.</p>

                  {showRoster && (() => {
                    const CLASS_ORDER = ['X', 'IX', 'VIII', 'XI', 'XII'];
                    const nonAdminUsers = adminUsers.filter(u => u.role !== 'admin');
                    const classesPresent: string[] = Array.from(new Set(nonAdminUsers.map((u: any) => u.studentClass || 'Unspecified')));
                    const orderedClasses = [
                      ...CLASS_ORDER.filter(c => classesPresent.includes(c)),
                      ...classesPresent.filter(c => !CLASS_ORDER.includes(c)),
                    ];
                    const toggleClassGroup = (cls: string) => {
                      setExpandedRosterClasses(prev => {
                        const next = new Set(prev);
                        if (next.has(cls)) next.delete(cls); else next.add(cls);
                        return next;
                      });
                    };

                    return (
                    <div className="mt-4 space-y-5">
                      {orderedClasses.map((cls) => {
                        const group = nonAdminUsers.filter(u => (u.studentClass || 'Unspecified') === cls);
                        const isCollapsed = !expandedRosterClasses.has(cls);
                        return (
                          <div key={cls}>
                            <button
                              onClick={() => toggleClassGroup(cls)}
                              className={`w-full flex items-center justify-between gap-2 cursor-pointer text-left px-3 py-2 rounded-lg border ${isLightMode ? 'bg-slate-50 border-slate-200 hover:bg-slate-100' : 'bg-slate-950/60 border-slate-800 hover:bg-slate-900'}`}
                            >
                              <span className={`text-xs font-black uppercase tracking-wider font-mono ${isLightMode ? 'text-slate-700' : 'text-slate-200'}`}>
                                {cls === 'Unspecified' ? 'Unspecified Class' : `Class ${cls}`} ({group.length})
                              </span>
                              <ChevronDown className={`w-3.5 h-3.5 shrink-0 text-cyan-400 transition-transform ${isCollapsed ? '' : 'rotate-180'}`} />
                            </button>

                            {!isCollapsed && (
                            <div className="mt-2 overflow-x-auto">
                              <table className={`w-full text-left text-xs divide-y ${isLightMode ? 'divide-slate-200' : 'divide-slate-800'}`}>
                                <thead>
                                  <tr className={`uppercase tracking-wider font-mono text-[10px] pb-2 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                                    <th className="py-2 pr-4 font-bold">Student Name</th>
                                    <th className="py-2 px-4 font-bold">Authorized Devices (Max 3)</th>
                                    <th className="py-2 px-4 font-bold">Status</th>
                                    <th className="py-2 pl-4 text-right font-bold">Actions</th>
                                  </tr>
                                </thead>
                                <tbody className={`divide-y font-sans ${isLightMode ? 'divide-slate-200 text-slate-900' : 'divide-slate-800/60 text-slate-100'}`}>
                                  {group.map((item) => (
                                    <tr key={item.email} className={`transition-colors ${isLightMode ? 'hover:bg-slate-50' : 'hover:bg-slate-950/20'}`}>
                                      <td className="py-3 pr-4">
                                        <p className="font-bold">{item.name}</p>
                                        <p className={`text-[10px] font-mono select-text ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{item.email}</p>
                                        <div className="flex flex-wrap items-center gap-2 mt-1">
                                          {item.phone && (
                                            <span className="text-[10px] text-emerald-400 font-mono select-text">📞 {item.phone}</span>
                                          )}
                                          {item.whatsappNumber && item.whatsappNumber !== item.phone && (
                                            <span className="text-[10px] text-emerald-400 font-mono select-text">💬 {item.whatsappNumber}</span>
                                          )}
                                          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-extrabold border ${item.studentType === 'online' ? 'text-violet-400 bg-violet-950/40 border-violet-950/60' : 'text-amber-400 bg-amber-950/40 border-amber-950/60'}`}>
                                            {item.studentType === 'online' ? '💻 Online' : '🏫 Offline'}
                                          </span>
                                        </div>
                                      </td>
                                      <td className="py-3 px-4 font-mono text-[#22d3ee] font-bold">
                                        <div>
                                          <span className={item.devices?.length >= 3 ? "text-yellow-500" : "text-cyan-400"}>
                                            {item.devices?.length || 0} / 3 Devices registered
                                          </span>
                                          {item.devices?.length > 0 && (
                                            <ul className="text-[9px] text-slate-500 mt-1 list-disc pl-3">
                                              {item.devices.map((dev: any, i: number) => (
                                                <li key={i}>{dev.deviceName} ({dev.deviceId})</li>
                                              ))}
                                            </ul>
                                          )}
                                        </div>
                                      </td>
                                      <td className="py-3 px-4">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
                                          item.status === 'approved' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                                        }`}>
                                          {item.status}
                                        </span>
                                      </td>
                                      <td className="py-3 pl-4 text-right">
                                        <div className="flex gap-1.5 justify-end">
                                          <button
                                            onClick={() => handleResetDevices(item.email)}
                                            className={`px-2.5 py-1.5 rounded border font-bold text-[10px] uppercase flex items-center gap-1 cursor-pointer ${isLightMode ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 hover:border-slate-400 text-slate-700' : 'bg-slate-950 hover:bg-slate-800 border-slate-800 hover:border-slate-700 text-slate-300'}`}
                                            title="Clear registered devices count back to 0"
                                          >
                                            <Smartphone className="w-3 h-3 text-cyan-400" />
                                            <span>Reset Devices</span>
                                          </button>
                                          {item.status === 'rejected' ? (
                                            <button
                                              onClick={() => handleApproveUser(item.email)}
                                              className={`px-2 py-1.5 rounded hover:bg-green-500/15 transition cursor-pointer text-[10px] uppercase font-bold ${isLightMode ? 'text-slate-500 hover:text-green-600' : 'text-slate-400 hover:text-green-400'}`}
                                              title="Undo suspension -- restore access"
                                            >
                                              Undo Suspend
                                            </button>
                                          ) : (
                                            <button
                                              onClick={() => handleRejectUser(item.email)}
                                              className={`px-2 py-1.5 rounded hover:bg-red-500/15 transition cursor-pointer text-[10px] uppercase font-bold ${isLightMode ? 'text-slate-500 hover:text-red-600' : 'text-slate-400 hover:text-red-400'}`}
                                              title="Suspend access"
                                            >
                                              Suspend
                                            </button>
                                          )}
                                        </div>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    );
                  })()}
                </div>
              </div>

              {/* Post Homework Assignment */}
              <div id="assign-homework-form">
                <div className={`border rounded-2xl p-5 shadow-lg space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'} ${editingAssignmentId ? 'ring-2 ring-amber-500/50' : ''}`}>
                  <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-amber-400">
                    {editingAssignmentId ? <Pencil className="w-4 h-4 text-amber-400" /> : <Upload className="w-4 h-4 text-amber-400" />}
                    {editingAssignmentId ? 'Editing Assignment' : 'Post Homework Assignment'}
                  </h3>
                  <p className={`text-[11px] leading-relaxed font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    {editingAssignmentId
                      ? "Fix the title, subject, target class, or assigned date -- the deadline and reports recalculate immediately. The attached file (if any) can't be changed here; delete and repost for that."
                      : "Students see this in their Homework tab and can attach it when they submit completed work."}
                  </p>

                  {assignError && (
                    <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{assignError}</div>
                  )}
                  {assignSuccess && (
                    <div className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">{assignSuccess}</div>
                  )}

                  <form onSubmit={handleAssignHomework} className="space-y-3">
                    <div className="space-y-1">
                      <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Title</label>
                      <input
                        type="text"
                        value={assignTitle}
                        onChange={(e) => setAssignTitle(e.target.value)}
                        placeholder="e.g. Chapter 10: Q1 to Q10"
                        required
                        className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Subject</label>
                        <input
                          type="text"
                          value={assignSubject}
                          onChange={(e) => setAssignSubject(e.target.value)}
                          placeholder="Physics"
                          className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Target Class</label>
                        <select
                          value={assignTargetClass}
                          onChange={(e) => setAssignTargetClass(e.target.value as any)}
                          className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                        >
                          <option value="All">All Classes</option>
                          <option value="8th">Class 8th</option>
                          <option value="9th">Class 9th</option>
                          <option value="10th">Class 10th</option>
                          <option value="12th">Class 12th / Competitions</option>
                          <option value="canadian">Canadian Board</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Assigned Date</label>
                      <input
                        type="date"
                        value={assignAssignedDate}
                        min={editingAssignmentId ? undefined : todayDateStr}
                        onChange={(e) => setAssignAssignedDate(e.target.value)}
                        required
                        className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                      />
                      <p className={`text-[10px] font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                        {editingAssignmentId
                          ? 'Deadline recalculates automatically from this date and the target class.'
                          : assignTargetClass === 'All'
                            ? "Deadline: the next day at each student's own class time (8th 6:45 PM, 9th 5:45 PM, 10th 4:45 PM, 12th 6:45 PM). Past dates can't be selected."
                            : `Deadline: ${DEADLINE_TIME_LABEL[assignTargetClass] || '6:45 PM'} the next day. Past dates can't be selected.`}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Instructions (optional)</label>
                      <textarea
                        value={assignDescription}
                        onChange={(e) => setAssignDescription(e.target.value)}
                        rows={2}
                        placeholder="Solve all questions in your notebook and submit clear photos."
                        className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 resize-none ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                      />
                    </div>
                    {!editingAssignmentId && (
                      <div className="space-y-2">
                        <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Attach Question Sheet (optional)</label>
                        <div className="flex gap-1.5">
                          <button type="button" onClick={() => { setAssignMode('pdf'); setAssignSessionId(crypto.randomUUID()); }} className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${assignMode === 'pdf' ? 'bg-amber-500 text-slate-950' : (isLightMode ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-400')}`}>Single PDF</button>
                          <button type="button" onClick={() => { setAssignMode('photos'); setAssignSessionId(crypto.randomUUID()); }} className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${assignMode === 'photos' ? 'bg-amber-500 text-slate-950' : (isLightMode ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-400')}`}>Photos</button>
                        </div>
                        {assignMode === 'photos' ? (
                          <PhotoUploader
                            key={assignSessionId}
                            token={user!.token}
                            sessionId={assignSessionId}
                            isLightMode={isLightMode}
                            disabled={assignUploading}
                            accent="amber"
                            onChange={(paths, uploading, hasError) => { setAssignPhotoTempPaths(paths); setAssignPhotosUploading(uploading); setAssignPhotoHasError(hasError); }}
                          />
                        ) : (
                          <input
                            type="file"
                            accept="application/pdf"
                            onChange={(e) => setAssignFile(e.target.files?.[0] || null)}
                            className={`w-full text-xs font-semibold file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-black file:uppercase file:cursor-pointer cursor-pointer ${isLightMode ? 'text-slate-600 file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200' : 'text-slate-400 file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700'}`}
                          />
                        )}
                      </div>
                    )}
                    {assignUploading && assignMode === 'pdf' && !editingAssignmentId && (
                      <div className="space-y-1">
                        <div className={`h-2 rounded-full overflow-hidden ${isLightMode ? 'bg-slate-200' : 'bg-slate-800'}`}>
                          <div className="h-full bg-amber-400 transition-all duration-200" style={{ width: `${assignUploadProgress}%` }} />
                        </div>
                        <p className={`text-[10px] font-bold text-right ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{assignUploadProgress}% uploaded</p>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        disabled={assignUploading || assignPhotosUploading || assignPhotoHasError || !assignTitle.trim()}
                        className="flex-1 py-2 bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-amber-400 cursor-pointer transition disabled:opacity-50"
                      >
                        {assignUploading
                          ? (editingAssignmentId ? 'Saving...' : 'Posting...')
                          : assignPhotosUploading ? 'Photos still uploading...'
                          : assignPhotoHasError ? 'Fix failed photo first'
                          : editingAssignmentId ? 'Save Changes' : 'Post Assignment'}
                      </button>
                      {editingAssignmentId && (
                        <button
                          type="button"
                          onClick={handleCancelEditAssignment}
                          disabled={assignUploading}
                          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer transition disabled:opacity-50 ${isLightMode ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <input value={assignSearch} onChange={(e) => setAssignSearch(e.target.value)} placeholder={`Search all ${assignments.length} worksheets and test papers`} className={`w-full rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-700 text-slate-100'}`} />
                  <div className={`divide-y pt-2 border-t max-h-[420px] overflow-y-auto ${isLightMode ? 'divide-slate-200 border-slate-200' : 'divide-slate-800 border-slate-800'}`}>
                    {assignments.length === 0 ? (
                      <p className="text-center py-4 text-xs font-semibold text-slate-500">No assignments posted yet.</p>
                    ) : (
                      assignments.filter((a) => !assignSearch.trim() || `${a.title} ${a.subject || ''} ${a.description || ''}`.toLowerCase().includes(assignSearch.trim().toLowerCase())).map((a) => (
                        <div key={a.id} className="py-2.5 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className={`text-xs font-bold truncate ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{a.title}</p>
                            <p className="text-[10px] font-mono text-slate-500">{a.targetClass === 'All' ? 'All Classes' : a.targetClass} • {formatDateIST(a.createdAt)}</p>
                            {a.deadline && <p className="text-[10px] font-bold text-amber-400">Deadline: {formatDeadline(a.deadline, a.targetClass)}</p>}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {a.fileUrl && (
                              <a href={a.fileUrl} target="_blank" rel="noreferrer" className="p-1 rounded hover:bg-cyan-500/10 text-cyan-400 cursor-pointer" title="View attached file">
                                <Eye className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {a.answersUrl && (<a href={a.answersUrl} target="_blank" rel="noreferrer" className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wide border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 cursor-pointer" title="View the answer sheet">Answers</a>)}
                            <button
                              onClick={() => handleEditAssignmentClick(a)}
                              className="p-1 rounded hover:bg-amber-500/10 text-slate-500 hover:text-amber-400 cursor-pointer"
                              title="Edit assignment"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteAssignment(a.id)}
                              className="p-1 rounded hover:bg-red-500/10 text-slate-500 hover:text-red-400 cursor-pointer"
                              title="Delete assignment"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Post Announcement / Latest Update */}
              <div>
                <div className={`border rounded-2xl p-5 shadow-lg space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                  <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-amber-400">
                    <Megaphone className="w-4 h-4 text-amber-400" /> Post an Update / Announcement
                  </h3>
                  <p className={`text-[11px] leading-relaxed font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    Shows up on every student's home page and Latest Updates page. Use this for the CBSE syllabus, exam dates, or any other notice. Tip: write one short line first, then a blank line, then the details -- students see the short line and tap to read the rest.
                  </p>

                  {announceError && (
                    <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{announceError}</div>
                  )}
                  {announceSuccess && (
                    <div className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">{announceSuccess}</div>
                  )}

                  <form onSubmit={handlePostAnnouncement} className="space-y-3">
                    <div className="space-y-1">
                      <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Title</label>
                      <input
                        type="text"
                        value={announceTitle}
                        onChange={(e) => setAnnounceTitle(e.target.value)}
                        placeholder="e.g. CBSE Syllabus 2026-27 -- Class X"
                        required
                        className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Target Class</label>
                      <select
                        value={announceTargetClass}
                        onChange={(e) => setAnnounceTargetClass(e.target.value as any)}
                        className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                      >
                        <option value="All">All Classes</option>
                        <option value="8th">Class 8th</option>
                        <option value="9th">Class 9th</option>
                        <option value="10th">Class 10th</option>
                        <option value="12th">Class 12th / Competitions</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Message</label>
                      <textarea
                        value={announceMessage}
                        onChange={(e) => setAnnounceMessage(e.target.value)}
                        rows={4}
                        required
                        placeholder="Write the full announcement or paste the syllabus text here."
                        className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 resize-none ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={announceUploading || !announceTitle.trim() || !announceMessage.trim()}
                      className="w-full py-2 bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-amber-400 cursor-pointer transition disabled:opacity-50"
                    >
                      {announceUploading ? 'Posting...' : 'Post Update'}
                    </button>
                  </form>

                  <div className={`divide-y pt-2 border-t max-h-[220px] overflow-y-auto ${isLightMode ? 'divide-slate-200 border-slate-200' : 'divide-slate-800 border-slate-800'}`}>
                    {announcements.length === 0 ? (
                      <p className="text-center py-4 text-xs font-semibold text-slate-500">No updates posted yet.</p>
                    ) : (
                      announcements.map((a) => (
                        <div key={a.id} className="py-2.5 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className={`text-xs font-bold truncate ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{a.title}</p>
                            <p className="text-[10px] font-mono text-slate-500">{a.targetClass === 'All' ? 'All Classes' : a.targetClass} • {formatDateIST(a.createdAt)}</p>
                          </div>
                          <button
                            onClick={() => handleDeleteAnnouncement(a.id)}
                            className="p-1 rounded hover:bg-red-500/10 text-slate-500 hover:text-red-400 cursor-pointer shrink-0"
                            title="Delete announcement"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Create Invite Code Form */}
              <div>
                <div className={`border rounded-2xl p-5 shadow-lg space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                  <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-[#22d3ee]">
                    <Plus className="w-4 h-4 text-cyan-400" /> Generate Shareable Access Key
                  </h3>
                  <p className={`text-[11px] leading-relaxed font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    Instantly provision a pre-approved Invite Code for your students. You can share this via WhatsApp/Instagram for auto-approvals.
                  </p>

                  <form onSubmit={handleCreateInviteCode} className="space-y-3">
                    <div className="space-y-1">
                      <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Student Name / Note</label>
                      <input
                        type="text"
                        value={newStudentName}
                        onChange={(e) => setNewStudentName(e.target.value)}
                        placeholder="e.g. Aditya Class 12 CBSE"
                        required
                        className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600'}`}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition"
                    >
                      Create Code
                    </button>
                  </form>
                </div>
              </div>

              {/* Invite list database */}
              <div>
                <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
                  <h3 className="text-sm font-black tracking-tight uppercase font-mono tracking-widest text-amber-400 flex items-center gap-1">
                    <Key className="w-4 h-4 text-amber-400" /> Shareable Invite Keys ({adminInvites.length})
                  </h3>
                  <p className={`text-[11px] mt-1 pb-3 border-b font-semibold font-mono ${isLightMode ? 'text-slate-500 border-slate-200' : 'text-slate-400 border-slate-800'}`}>Copy / Share Codes instantly</p>

                  <div className={`divide-y mt-3 max-h-[300px] overflow-y-auto space-y-2 ${isLightMode ? 'divide-slate-200' : 'divide-slate-800'}`}>
                    {adminInvites.length === 0 ? (
                      <p className="text-center py-4 text-slate-500 text-xs font-semibold">No active access invite keys found.</p>
                    ) : (
                      adminInvites.map((invite) => {
                        const messageText = `Hey ${invite.createdBy}! Create your account on Conceptual Learning Online, verify with your Email and Phone OTPs, and submit. I will instantly approve your request from my desk! Enjoy studying! - Rohit`;
                        const isCopied = copiedCodeCode === invite.code;

                        return (
                          <div key={invite.code} className="py-3 space-y-2">
                            <div className="flex items-center justify-between">
                              <div>
                                <span className={`font-mono text-cyan-400 font-extrabold block text-sm select-all px-2.5 py-1 rounded border ${isLightMode ? 'bg-slate-100 border-slate-200' : 'bg-slate-950/60 border-slate-800'}`}>{invite.code}</span>
                                <span className={`text-[10px] font-bold block mt-1 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>For: {invite.createdBy}</span>
                              </div>
                              <button
                                onClick={() => handleDeleteInviteCode(invite.code)}
                                className="p-1 rounded hover:bg-red-500/10 text-slate-500 hover:text-red-400 cursor-pointer transition duration-150"
                                title="Delete/expire key"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="flex gap-1.5">
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(invite.code);
                                  setCopiedCodeCode(invite.code);
                                  setTimeout(() => setCopiedCodeCode(null), 2000);
                                }}
                                className={`flex-1 py-1 px-2 text-[9px] font-bold text-[#22d3ee] rounded border flex items-center justify-center gap-1 cursor-pointer transition ${isLightMode ? 'bg-cyan-50 hover:bg-cyan-100 border-slate-200' : 'bg-[#111c34] hover:bg-slate-800 border-slate-800'}`}
                              >
                                {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                <span>{isCopied ? 'Copied' : 'Copy Key'}</span>
                              </button>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(messageText);
                                  alert('Copying prepared WhatsApp text into clipboard! You can paste it directly now on WhatsApp.');
                                }}
                                className={`flex-1 py-1 px-2 text-[9px] font-bold rounded border flex items-center justify-center gap-1 cursor-pointer transition font-sans ${isLightMode ? 'bg-emerald-50 hover:bg-emerald-100 border-slate-200 text-emerald-700' : 'bg-[#162724] hover:bg-emerald-950 text-emerald-400 border-slate-800'}`}
                              >
                                <Share2 className="w-3 h-3 md:inline" />
                                <span>WhatsApp Msg</span>
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

              </div>

            </div>

            {/* Upload Homework For A Student */}
            <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-amber-400">
                <Upload className="w-4 h-4 text-amber-400" /> Upload Homework For A Student
              </h3>
              <p className={`text-[11px] mt-1 mb-3 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>For when a student calls in unable to upload it themselves -- choose the class, student, and homework, then attach their work exactly as they would.</p>

              {adminUploadError && (
                <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2.5 mb-3">{adminUploadError}</div>
              )}

              {(() => {
                const nonAdminUsers = adminUsers.filter((u: any) => u.role !== 'admin' && u.status === 'approved');
                const classesPresent: string[] = Array.from(new Set(nonAdminUsers.map((u: any) => u.studentClass || 'Unspecified')));
                const CLASS_ORDER = ['VIII', 'IX', 'X', 'XI', 'XII'];
                const orderedClasses = [
                  ...CLASS_ORDER.filter((c) => classesPresent.includes(c)),
                  ...classesPresent.filter((c) => !CLASS_ORDER.includes(c)),
                ];
                const studentsInClass = nonAdminUsers.filter((u: any) => (u.studentClass || 'Unspecified') === adminUploadClass);
                const targetTrack = CLASS_TRACK_MAP[adminUploadClass];
                const assignmentsForClass = assignments
                  .filter((a: any) => targetTrack === 'canadian' ? a.targetClass === 'canadian' : (a.targetClass === 'All' || a.targetClass === targetTrack))
                  .slice()
                  .sort((a: any, b: any) => new Date(b.assignedDate).getTime() - new Date(a.assignedDate).getTime());

                return (
                  <form onSubmit={handleAdminHomeworkUpload} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Class</label>
                        <select
                          value={adminUploadClass}
                          onChange={(e) => { setAdminUploadClass(e.target.value); setAdminUploadStudentEmail(''); setAdminUploadAssignmentId(''); }}
                          required
                          className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                        >
                          <option value="" disabled>-- Select class --</option>
                          {orderedClasses.map((c) => (
                            <option key={c} value={c}>{c === 'Unspecified' ? 'Unspecified Class' : `Class ${c}`}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Student</label>
                        <select
                          value={adminUploadStudentEmail}
                          onChange={(e) => setAdminUploadStudentEmail(e.target.value)}
                          required
                          disabled={!adminUploadClass}
                          className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 disabled:opacity-50 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                        >
                          <option value="" disabled>{adminUploadClass ? '-- Select student --' : 'Select a class first'}</option>
                          {studentsInClass.map((s: any) => (
                            <option key={s.email} value={s.email}>{s.name} ({s.email})</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Homework</label>
                        <select
                          value={adminUploadAssignmentId}
                          onChange={(e) => setAdminUploadAssignmentId(e.target.value)}
                          required
                          disabled={!adminUploadClass}
                          className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-500 disabled:opacity-50 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                        >
                          <option value="" disabled>{adminUploadClass ? '-- Select homework --' : 'Select a class first'}</option>
                          {assignmentsForClass.map((a: any) => (
                            <option key={a.id} value={a.id}>{a.title} ({formatAssignmentDate(a.assignedDate)})</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => { setAdminUploadMode('photos'); setAdminUploadSessionId(crypto.randomUUID()); }} className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${adminUploadMode === 'photos' ? 'bg-amber-500 text-slate-950' : (isLightMode ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-400')}`}>Photos</button>
                        <button type="button" onClick={() => { setAdminUploadMode('pdf'); setAdminUploadSessionId(crypto.randomUUID()); }} className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide cursor-pointer transition ${adminUploadMode === 'pdf' ? 'bg-amber-500 text-slate-950' : (isLightMode ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-slate-400')}`}>PDF</button>
                      </div>
                      {adminUploadMode === 'photos' ? (
                        <PhotoUploader
                          key={adminUploadSessionId}
                          token={user!.token}
                          sessionId={adminUploadSessionId}
                          isLightMode={isLightMode}
                          disabled={adminUploadUploading}
                          accent="amber"
                          onChange={(paths, uploading, hasError) => { setAdminUploadPhotoTempPaths(paths); setAdminUploadPhotosUploading(uploading); setAdminUploadPhotoHasError(hasError); }}
                        />
                      ) : (
                        <input
                          type="file"
                          accept="application/pdf"
                          onChange={(e) => setAdminUploadPdfFile(e.target.files?.[0] || null)}
                          className={`w-full text-xs font-semibold file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-black file:uppercase file:cursor-pointer cursor-pointer ${isLightMode ? 'text-slate-600 file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200' : 'text-slate-400 file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700'}`}
                        />
                      )}
                    </div>

                    {adminUploadUploading && adminUploadMode === 'pdf' && (
                      <div className="space-y-1">
                        <div className={`h-2 rounded-full overflow-hidden ${isLightMode ? 'bg-slate-200' : 'bg-slate-800'}`}>
                          <div className="h-full bg-amber-400 transition-all duration-200" style={{ width: `${adminUploadProgress}%` }} />
                        </div>
                        <p className={`text-[10px] font-bold text-right ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{adminUploadProgress}% uploaded</p>
                      </div>
                    )}

                    <label className={`flex items-center gap-2 text-xs font-semibold cursor-pointer ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                      <input
                        type="checkbox"
                        checked={adminUploadDoNotMarkLate}
                        onChange={(e) => setAdminUploadDoNotMarkLate(e.target.checked)}
                        className="w-3.5 h-3.5 accent-amber-500 cursor-pointer"
                      />
                      Do not mark as late (by default it's judged by submission time, as normal)
                    </label>

                    <button
                      type="submit"
                      disabled={adminUploadUploading || adminUploadPhotosUploading || (adminUploadMode === 'photos' && adminUploadPhotoHasError) || !adminUploadStudentEmail || !adminUploadAssignmentId || (adminUploadMode === 'photos' ? adminUploadPhotoTempPaths.length === 0 : !adminUploadPdfFile)}
                      className="w-full py-2.5 bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-amber-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {adminUploadUploading ? 'Uploading...' : adminUploadPhotosUploading ? 'Photos still uploading...' : (adminUploadMode === 'photos' && adminUploadPhotoHasError) ? 'Fix failed photo first' : 'Upload & Submit'}
                    </button>
                  </form>
                );
              })()}
            </div>

            {/* Homework Submissions */}
            <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-[#22d3ee]">
                    <FileText className="w-4 h-4 text-cyan-400" /> Homework Submissions ({adminHomework.length})
                  </h3>
                  <p className={`text-[11px] mt-1 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Homework uploaded by students is checked immediately. "Check Pending Now" is only needed to retry anything that failed.</p>
                </div>
                <button
                  onClick={handleCheckHomeworkNow}
                  disabled={checkNowLoading}
                  className="px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 cursor-pointer transition disabled:opacity-50 shrink-0"
                >
                  {checkNowLoading ? 'Checking...' : 'Check Pending Now'}
                </button>
              </div>
              {checkNowResult && (
                <p className={`text-[11px] mt-2 font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{checkNowResult}</p>
              )}

              {adminHomework.length === 0 ? (
                <p className="text-center py-6 text-xs font-semibold text-slate-500">No homework submitted yet.</p>
              ) : (() => {
                const CLASS_ORDER = ['X', 'IX', 'VIII', 'XI', 'XII'];
                const classesPresent: string[] = Array.from(new Set(adminHomework.map((s: any) => s.studentClass || 'Unspecified')));
                const orderedClasses = [
                  ...CLASS_ORDER.filter(c => classesPresent.includes(c)),
                  ...classesPresent.filter(c => !CLASS_ORDER.includes(c)),
                ];
                const toggleHomeworkClassGroup = (cls: string) => {
                  setExpandedHomeworkClasses(prev => {
                    const next = new Set(prev);
                    if (next.has(cls)) next.delete(cls); else next.add(cls);
                    return next;
                  });
                };

                return (
                  <div className="mt-4 space-y-5">
                    {orderedClasses.map((cls) => {
                      const group = adminHomework.filter((s: any) => (s.studentClass || 'Unspecified') === cls);
                      const isCollapsed = !expandedHomeworkClasses.has(cls);

                      const HOMEWORK_PAGE_SIZE = 25;
                      const selectedStudentEmail = homeworkStudentFilterByClass[cls] || '';
                      const studentsInGroup: [string, string][] = Array.from(
                        new Map<string, string>(group.map((s: any) => [s.studentEmail, s.studentName])).entries()
                      ).sort((a, b) => a[1].localeCompare(b[1]));
                      const filteredGroup = selectedStudentEmail
                        ? group.filter((s: any) => s.studentEmail === selectedStudentEmail)
                        : group;
                      const currentPage = selectedStudentEmail ? 0 : (homeworkPageByClass[cls] || 0);
                      const totalPages = Math.max(1, Math.ceil(filteredGroup.length / HOMEWORK_PAGE_SIZE));
                      const pagedGroup = selectedStudentEmail
                        ? filteredGroup
                        : filteredGroup.slice(currentPage * HOMEWORK_PAGE_SIZE, (currentPage + 1) * HOMEWORK_PAGE_SIZE);

                      return (
                        <div key={cls}>
                          <button
                            onClick={() => toggleHomeworkClassGroup(cls)}
                            className={`w-full flex items-center justify-between gap-2 cursor-pointer text-left px-3 py-2 rounded-lg border ${isLightMode ? 'bg-slate-50 border-slate-200 hover:bg-slate-100' : 'bg-slate-950/60 border-slate-800 hover:bg-slate-900'}`}
                          >
                            <span className={`text-xs font-black uppercase tracking-wider font-mono ${isLightMode ? 'text-slate-700' : 'text-slate-200'}`}>
                              {cls === 'Unspecified' ? 'Unspecified Class' : `Class ${cls}`} ({group.length})
                            </span>
                            <ChevronDown className={`w-3.5 h-3.5 shrink-0 text-cyan-400 transition-transform ${isCollapsed ? '' : 'rotate-180'}`} />
                          </button>

                          {!isCollapsed && (
                            <div className="mt-2">
                              <div className="flex items-center justify-between gap-2 flex-wrap mb-2 px-0.5">
                                <select
                                  value={selectedStudentEmail}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setHomeworkStudentFilterByClass(prev => ({ ...prev, [cls]: val }));
                                    setHomeworkPageByClass(prev => ({ ...prev, [cls]: 0 }));
                                  }}
                                  className={`text-[10px] font-bold rounded-lg py-1.5 px-2 border focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                                >
                                  <option value="">All Students ({group.length})</option>
                                  {studentsInGroup.map(([email, name]) => (
                                    <option key={email} value={email}>{name}</option>
                                  ))}
                                </select>
                                {!selectedStudentEmail && (
                                  <span className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                                    Showing {filteredGroup.length === 0 ? 0 : currentPage * HOMEWORK_PAGE_SIZE + 1}
                                    -{Math.min((currentPage + 1) * HOMEWORK_PAGE_SIZE, filteredGroup.length)} of {filteredGroup.length}
                                  </span>
                                )}
                              </div>
                              <div className="overflow-x-auto">
                              <table className={`w-full text-left text-xs divide-y ${isLightMode ? 'divide-slate-200' : 'divide-slate-800'}`}>
                                <thead>
                                  <tr className={`uppercase tracking-wider font-mono text-[10px] pb-2 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                                    <th className="py-2 pr-4 font-bold">Student</th>
                                    <th className="py-2 px-4 font-bold">Assignment / Subject</th>
                                    <th className="py-2 px-4 font-bold">Submitted</th>
                                    <th className="py-2 px-4 font-bold">Status</th>
                                    <th className="py-2 px-4 font-bold">Remarks</th>
                                    <th className="py-2 pl-4 text-right font-bold">File / Actions</th>
                                  </tr>
                                </thead>
                                <tbody className={`divide-y font-sans ${isLightMode ? 'divide-slate-200 text-slate-900' : 'divide-slate-800/60 text-slate-100'}`}>
                                  {pagedGroup.map((sub: any) => (
                                    <tr key={sub.id} className={`transition-colors ${isLightMode ? 'hover:bg-slate-50' : 'hover:bg-slate-950/20'}`}>
                                      <td className="py-3 pr-4">
                                        <p className="font-bold">{sub.studentName}</p>
                                        <p className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{sub.studentEmail}</p>
                                      </td>
                                      <td className="py-3 px-4">
                                        {sub.assignmentTitle && <p className="font-bold text-amber-400">{sub.assignmentTitle}</p>}
                                        <p className={sub.assignmentTitle ? `text-[10px] ${isLightMode ? 'text-slate-500' : 'text-slate-400'}` : ''}>{sub.subject || (sub.assignmentTitle ? '' : '—')}</p>
                                      </td>
                                      <td className={`py-3 px-4 font-mono text-[10px] ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                                        {formatDateTimeIST(sub.submittedAt)}
                                        {sub.isLate && <span className="ml-1.5 px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20 uppercase tracking-wider">Late</span>}
                                      </td>
                                      <td className="py-3 px-4">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
                                          sub.status === 'pending' && sub.checkNote ? 'bg-red-500/10 text-red-400 border border-red-500/20' : sub.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'
                                        }`}>
                                          {sub.status}
                                        </span>
                                      </td>
                                      <td className="py-3 px-4 max-w-[240px]">
                                        {sub.status === 'checked' ? (
                                          <>
                                            {sub.aiScore != null && <span className="font-black text-emerald-400 mr-1.5">{sub.aiScore}/10</span>}
                                            {sub.aiFeedback ? (
                                              expandedFeedbackIds.has(sub.id) ? (
                                                <>
                                                  <span className={`whitespace-pre-line ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{sub.aiFeedback}</span>
                                                  <button
                                                    type="button"
                                                    onClick={() => setExpandedFeedbackIds(prev => { const next = new Set(prev); next.delete(sub.id); return next; })}
                                                    className="block mt-1 text-cyan-400 hover:text-cyan-300 font-bold text-[10px] uppercase cursor-pointer"
                                                  >
                                                    Hide Feedback
                                                  </button>
                                                </>
                                              ) : (
                                                <button
                                                  type="button"
                                                  onClick={() => setExpandedFeedbackIds(prev => new Set(prev).add(sub.id))}
                                                  className="text-cyan-400 hover:text-cyan-300 font-bold text-[10px] uppercase cursor-pointer"
                                                >
                                                  View Feedback
                                                </button>
                                              )
                                            ) : (
                                              // A checked submission can legitimately have no feedback text (e.g. a fully
                                              // correct resubmission with nothing left to flag) -- that must never be
                                              // confused with "not checked yet", which is what an empty-string check here
                                              // used to do, since "" is falsy just like a missing feedback field.
                                              <span className={isLightMode ? 'text-slate-500 italic' : 'text-slate-500 italic'}>No remarks.</span>
                                            )}
                                          </>
                                        ) : (
                                          <>
                                            <span className="text-slate-500 italic">Not checked yet</span>
                                            {sub.checkNote && <p className="mt-1 text-[10px] font-semibold text-red-400 whitespace-pre-line">{sub.checkNote}</p>}
                                          </>
                                        )}
                                        {sub.integrityFlag && (
                                          <div className="mt-1.5 flex items-start gap-1 px-2 py-1 rounded bg-red-500/10 border border-red-500/20">
                                            <AlertTriangle className="w-3 h-3 text-red-400 mt-0.5 shrink-0" />
                                            <span className="text-red-400 font-semibold">{sub.integrityFlag}</span>
                                          </div>
                                        )}
                                      </td>
                                      <td className="py-3 pl-4 text-right">
                                        <div className="flex flex-col items-end gap-2.5">
                                          {sub.fileUrl && (
                                            <a href={sub.fileUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold text-[10px] uppercase">
                                              <Eye className="w-3.5 h-3.5" /> View
                                            </a>
                                          )}
                                          <button
                                            type="button"
                                            disabled={reevaluatingIds.has(sub.id)}
                                            onClick={() => handleReevaluateSubmission(sub.id)}
                                            className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-bold text-[10px] uppercase cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                            title="Re-run the AI check on this submission from scratch"
                                          >
                                            <RefreshCw className={`w-3.5 h-3.5 ${reevaluatingIds.has(sub.id) ? 'animate-spin' : ''}`} /> {reevaluatingIds.has(sub.id) ? 'Reevaluating...' : 'Reevaluate'}
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => openManualGrade(sub)}
                                            className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold text-[10px] uppercase cursor-pointer"
                                            title="Set this submission's score and feedback yourself, bypassing the AI"
                                          >
                                            <Pencil className="w-3.5 h-3.5" /> Manual Grade
                                          </button>
                                          <button
                                            type="button"
                                            disabled={togglingLateIds.has(sub.id)}
                                            onClick={() => handleToggleLateStatus(sub)}
                                            className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-bold text-[10px] uppercase cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                            title={sub.isLate ? "Mark this submission as not late (removes the late penalty)" : "Mark this submission as late (applies the 1-mark late penalty)"}
                                          >
                                            <AlertTriangle className="w-3.5 h-3.5" /> {togglingLateIds.has(sub.id) ? 'Updating...' : sub.isLate ? 'Mark Not Late' : 'Mark Late'}
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => openEditSubmission(sub)}
                                            className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold text-[10px] uppercase cursor-pointer"
                                            title="Reassign this submission to a different homework, or add more photos to it"
                                          >
                                            <Layers className="w-3.5 h-3.5" /> Edit
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => { setDeleteConfirmSub(sub); setDeleteError(null); }}
                                            className="flex items-center gap-1 text-red-400 hover:text-red-300 font-bold text-[10px] uppercase cursor-pointer"
                                            title="Delete this submission entirely"
                                          >
                                            <Trash2 className="w-3.5 h-3.5" /> Delete
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                              </div>
                              {!selectedStudentEmail && totalPages > 1 && (
                                <div className="flex items-center justify-center gap-3 mt-3">
                                  <button
                                    type="button"
                                    disabled={currentPage === 0}
                                    onClick={() => setHomeworkPageByClass(prev => ({ ...prev, [cls]: Math.max(0, currentPage - 1) }))}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed ${isLightMode ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100' : 'bg-slate-950/60 border-slate-800 text-slate-200 hover:bg-slate-900'}`}
                                  >
                                    Previous
                                  </button>
                                  <span className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                                    Page {currentPage + 1} of {totalPages}
                                  </span>
                                  <button
                                    type="button"
                                    disabled={currentPage >= totalPages - 1}
                                    onClick={() => setHomeworkPageByClass(prev => ({ ...prev, [cls]: Math.min(totalPages - 1, currentPage + 1) }))}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed ${isLightMode ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100' : 'bg-slate-950/60 border-slate-800 text-slate-200 hover:bg-slate-900'}`}
                                  >
                                    Next
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

            {/* Missing Homework Report */}
            <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-red-400">
                    <AlertTriangle className="w-4 h-4 text-red-400" /> Missing Homework
                  </h3>
                  <p className={`text-[11px] mt-1 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Date-wise list of students who haven't uploaded, uploaded but did not do it properly (scored 3 or less out of 10), or submitted late, for each assignment.</p>
                </div>
                <button
                  type="button"
                  onClick={openPerformanceReport}
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-[10px] font-black uppercase tracking-wide bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 cursor-pointer transition shrink-0"
                >
                  <FileText className="w-3.5 h-3.5" /> Reports
                </button>
              </div>

              <div className={`mt-4 divide-y max-h-[420px] overflow-y-auto ${isLightMode ? 'divide-slate-200' : 'divide-slate-800/60'}`}>
                {missingReportLoading ? (
                  <p className="text-center py-4 text-xs font-semibold text-slate-500">Loading report...</p>
                ) : missingReport.length === 0 ? (
                  <p className="text-center py-4 text-xs font-semibold text-slate-500">No assignments to report on yet.</p>
                ) : (
                  missingReport.map((r) => (
                    <div key={r.id} className="py-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{r.title}</p>
                        <span className={`text-[10px] font-mono shrink-0 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                          {r.assignedDate} • {r.targetClass === 'All' ? 'All Classes' : r.targetClass}
                        </span>
                      </div>
                      <p className={`text-[10px] font-mono mt-0.5 flex items-center gap-1.5 ${r.missing.length > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                        <span>{r.submittedCount}/{r.rosterCount} uploaded{r.notDoneProperly && r.notDoneProperly.length > 0 ? ` • ${r.notDoneProperly.length} not done properly` : ''}</span>
                        {r.deadline && (
                          <span className={`px-1.5 py-0.5 rounded uppercase tracking-wide font-black bg-red-500/10 text-red-400 border border-red-500/20`}>
                            Deadline was {formatDeadline(r.deadline, r.targetClass === 'Canadian' ? 'canadian' : undefined)}
                          </span>
                        )}
                      </p>
                      {r.missing.length > 0 && (
                        <div className="mt-1.5">
                          <p className={`text-[9px] font-black uppercase tracking-wider mb-1 ${isLightMode ? 'text-red-600' : 'text-red-400'}`}>Not Uploaded</p>
                          <div className="flex flex-wrap gap-1">
                            {r.missing.map((m: any) => (
                              <span key={m.email} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isLightMode ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-red-500/10 text-red-300 border border-red-500/20'}`}>
                                {m.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {r.notDoneProperly && r.notDoneProperly.length > 0 && (
                        <div className="mt-1.5">
                          <p className={`text-[9px] font-black uppercase tracking-wider mb-1 ${isLightMode ? 'text-orange-600' : 'text-orange-400'}`}>Not Done Properly <span className="normal-case font-semibold opacity-80">(uploaded, but scored 3 or less out of 10)</span></p>
                          <div className="flex flex-wrap gap-1">
                            {r.notDoneProperly.map((m: any) => (
                              <span key={m.email} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isLightMode ? 'bg-orange-50 text-orange-700 border border-orange-200' : 'bg-orange-500/10 text-orange-300 border border-orange-500/20'}`}>
                                {m.name} ({m.score}/10)
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {r.late && r.late.length > 0 && (
                        <div className="mt-1.5">
                          <p className={`text-[9px] font-black uppercase tracking-wider mb-1 ${isLightMode ? 'text-amber-600' : 'text-amber-400'}`}>Submitted Late</p>
                          <div className="flex flex-wrap gap-1">
                            {r.late.map((m: any) => (
                              <span key={m.email} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isLightMode ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'}`}>
                                {m.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Assess Revision -- per-student engagement/performance report for the self-serve Revision feature */}
            <div className={`border rounded-2xl p-5 shadow-lg space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <div>
                <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-cyan-400">
                  <BookOpen className="w-4 h-4 text-cyan-400" /> Assess Revision
                </h3>
                <p className={`text-[11px] mt-1 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Who's using Revision daily, and how they're scoring -- the "Missed" column only judges the most recently completed IST day (00:00-24:00), never today while it's still in progress.</p>
              </div>

              {revisionReportError && (
                <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{revisionReportError}</div>
              )}

              <form onSubmit={handleGenerateRevisionReport} className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:items-end">
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>From Date</label>
                  <input
                    type="date"
                    value={revisionReportFromDate}
                    onChange={(e) => setRevisionReportFromDate(e.target.value)}
                    required
                    className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                  />
                </div>
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-wider block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>To Date</label>
                  <input
                    type="date"
                    value={revisionReportToDate}
                    onChange={(e) => setRevisionReportToDate(e.target.value)}
                    required
                    className={`w-full border rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={revisionReportLoading}
                  className="py-2.5 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {revisionReportLoading ? 'Generating...' : 'Generate'}
                </button>
              </form>

              {revisionReportData && (
                revisionReportData.report.length === 0 ? (
                  <p className="text-center py-4 text-xs font-semibold text-slate-500">No approved students found.</p>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <select
                        value={revisionReportClassFilter}
                        onChange={(e) => setRevisionReportClassFilter(e.target.value as any)}
                        className={`text-[10px] font-bold rounded-lg py-1.5 px-2 border focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                      >
                        <option value="">All Classes</option>
                        <option value="VIII">Class VIII</option>
                        <option value="IX">Class IX</option>
                        <option value="X">Class X</option>
                      </select>
                      <select
                        value={revisionReportStudentFilter}
                        onChange={(e) => setRevisionReportStudentFilter(e.target.value)}
                        className={`text-[10px] font-bold rounded-lg py-1.5 px-2 border focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                      >
                        <option value="">All Students</option>
                        {revisionReportData.report
                          .slice()
                          .sort((a: any, b: any) => a.name.localeCompare(b.name))
                          .map((r: any) => (
                            <option key={r.email} value={r.email}>{r.name}</option>
                          ))}
                      </select>
                      <select
                        value={revisionReportStatusFilter}
                        onChange={(e) => setRevisionReportStatusFilter(e.target.value as any)}
                        className={`text-[10px] font-bold rounded-lg py-1.5 px-2 border focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                      >
                        <option value="">All Attempt Statuses</option>
                        <option value="attempted">Attempted at Least Once</option>
                        <option value="never">Never Attempted</option>
                        <option value="missedToday">Missed Last Day</option>
                      </select>
                      {(revisionReportClassFilter || revisionReportStudentFilter || revisionReportStatusFilter) && (
                        <button
                          type="button"
                          onClick={() => { setRevisionReportClassFilter(''); setRevisionReportStudentFilter(''); setRevisionReportStatusFilter(''); }}
                          className={`text-[10px] font-black uppercase tracking-wide cursor-pointer ${isLightMode ? 'text-cyan-700 hover:text-cyan-900' : 'text-cyan-400 hover:text-cyan-300'}`}
                        >
                          Clear Filters
                        </button>
                      )}
                      <span className={`text-[10px] font-semibold ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>{filteredSortedRevisionReport.length} of {revisionReportData.report.length} students</span>
                    </div>

                    {filteredSortedRevisionReport.length === 0 ? (
                      <p className="text-center py-4 text-xs font-semibold text-slate-500">No students match these filters.</p>
                    ) : (
                    <div className="overflow-x-auto">
                    <table className={`w-full text-left text-xs divide-y ${isLightMode ? 'divide-slate-200' : 'divide-slate-800'}`}>
                      <thead>
                        <tr className={`text-[9px] font-black uppercase tracking-wider font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                          {([
                            { key: 'name', label: 'Student' },
                            { key: 'studentClass', label: 'Class' },
                            { key: 'papersAttempted', label: 'Attempted' },
                            { key: 'papersGraded', label: 'Graded' },
                            { key: 'avgScore', label: 'Avg Score' },
                            { key: 'lateCount', label: 'Late' },
                            { key: 'lastAttempt', label: 'Last Attempt' },
                            { key: 'missedToday', label: `Missed ${revisionReportData?.checkDateIST ? new Date(revisionReportData.checkDateIST).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Last Day'}` },
                          ]).map((col) => (
                            <th key={col.key} className="py-2 pr-3">
                              <button
                                type="button"
                                onClick={() => handleRevisionReportSort(col.key)}
                                className={`flex items-center gap-0.5 cursor-pointer ${isLightMode ? 'hover:text-slate-800' : 'hover:text-slate-200'}`}
                              >
                                {col.label}
                                {revisionReportSort.key === col.key && (
                                  <ChevronDown className={`w-3 h-3 transition-transform ${revisionReportSort.dir === 'asc' ? 'rotate-180' : ''}`} />
                                )}
                              </button>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className={isLightMode ? 'divide-y divide-slate-200' : 'divide-y divide-slate-800'}>
                        {filteredSortedRevisionReport.map((r: any) => (
                          <tr
                            key={r.email}
                            onClick={() => openRevisionStudentDetail(r.email, r.name)}
                            className={`cursor-pointer transition ${isLightMode ? 'text-slate-700 hover:bg-slate-50' : 'text-slate-300 hover:bg-slate-900/60'}`}
                          >
                            <td className="py-2 pr-3 font-bold">{r.name}</td>
                            <td className="py-2 pr-3 font-mono">{r.studentClass}</td>
                            <td className="py-2 pr-3">{r.papersAttempted}</td>
                            <td className="py-2 pr-3">{r.papersGraded}</td>
                            <td className="py-2 pr-3">{r.avgScore !== null ? `${r.avgScore}/30` : '--'}</td>
                            <td className="py-2 pr-3">{r.lateCount}</td>
                            <td className="py-2 pr-3 font-mono">{r.lastAttempt ? new Date(r.lastAttempt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '--'}</td>
                            <td className="py-2 pr-3">
                              {r.missedLastCompletedDay ? (
                                <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase bg-red-500/10 text-red-400 border border-red-500/20">Yes</span>
                              ) : (
                                <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">No</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className={`text-[10px] font-semibold mt-2 ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>Click a column header to sort. Click a student to see their individual papers and answer sheets.</p>
                    </div>
                    )}
                  </div>
                )
              )}
            </div>

            {/* Revision Papers Library -- browse every distinct (class, subject, chapter, cycle)
                combination that's ever been generated, independent of any one student. */}
            <div className={`border rounded-2xl p-5 shadow-lg space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-cyan-400">
                    <FileText className="w-4 h-4 text-cyan-400" /> Revision Papers Library
                  </h3>
                  <p className={`text-[11px] mt-1 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Every chapter Revision has written a paper for, across level 1, 2, 3 and on -- independent of any one student.</p>
                </div>
                <button
                  type="button"
                  onClick={fetchRevisionLibrary}
                  disabled={revisionLibraryLoading}
                  className="py-2 px-4 bg-[#22d3ee] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-cyan-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                >
                  {revisionLibraryLoading ? 'Loading...' : revisionLibraryGroups ? 'Refresh' : 'Load Library'}
                </button>
              </div>

              {revisionLibraryError && (
                <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{revisionLibraryError}</div>
              )}

              {revisionLibraryGroups && (
                revisionLibraryGroups.length === 0 ? (
                  <p className="text-center py-4 text-xs font-semibold text-slate-500">No revision papers have been generated yet.</p>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <select
                        value={revisionLibraryClassFilter}
                        onChange={(e) => setRevisionLibraryClassFilter(e.target.value)}
                        className={`text-[10px] font-bold rounded-lg py-1.5 px-2 border focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                      >
                        <option value="">All Classes</option>
                        <option value="8th">Class 8th</option>
                        <option value="9th">Class 9th</option>
                        <option value="10th">Class 10th</option>
                      </select>
                      <select
                        value={revisionLibrarySubjectFilter}
                        onChange={(e) => setRevisionLibrarySubjectFilter(e.target.value)}
                        className={`text-[10px] font-bold rounded-lg py-1.5 px-2 border focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                      >
                        <option value="">All Subjects</option>
                        <option value="Maths">Maths</option>
                        <option value="Science">Science</option>
                        <option value="Advanced Maths">Advanced Maths</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Search chapter..."
                        value={revisionLibraryChapterFilter}
                        onChange={(e) => setRevisionLibraryChapterFilter(e.target.value)}
                        className={`text-[10px] font-bold rounded-lg py-1.5 px-2 border focus:outline-none focus:border-cyan-500 ${isLightMode ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-200'}`}
                      />
                      <span className={`text-[10px] font-semibold ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>{filteredRevisionLibraryGroups.length} of {revisionLibraryGroups.length}</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className={`w-full text-left text-xs divide-y ${isLightMode ? 'divide-slate-200' : 'divide-slate-800'}`}>
                        <thead>
                          <tr className={`text-[9px] font-black uppercase tracking-wider font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                            <th className="py-2 pr-3">Class</th>
                            <th className="py-2 pr-3">Subject</th>
                            <th className="py-2 pr-3">Chapter</th>
                            <th className="py-2 pr-3">Level</th>
                            <th className="py-2 pr-3">Students</th>
                            <th className="py-2 pr-3">First Generated</th>
                            <th className="py-2 pr-3"></th>
                          </tr>
                        </thead>
                        <tbody className={isLightMode ? 'divide-y divide-slate-200' : 'divide-y divide-slate-800'}>
                          {filteredRevisionLibraryGroups.map((g: any) => (
                            <tr key={`${g.classKey}-${g.subject}-${g.chapterName}-${g.cycleNumber}`} className={isLightMode ? 'text-slate-700' : 'text-slate-300'}>
                              <td className="py-2 pr-3 font-mono">{g.classKey}</td>
                              <td className="py-2 pr-3">{g.subject}</td>
                              <td className="py-2 pr-3 font-bold">{g.chapterName}</td>
                              <td className="py-2 pr-3">{g.cycleNumber}</td>
                              <td className="py-2 pr-3">{g.studentCount}</td>
                              <td className="py-2 pr-3 font-mono">{new Date(g.firstCreatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                              <td className="py-2 pr-3">
                                <button
                                  type="button"
                                  onClick={() => openRevisionPaperDetail(g.samplePaperId)}
                                  className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-wide cursor-pointer transition ${isLightMode ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                                >
                                  View Paper
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Revision Reference Books -- optional NCERT PDFs that ground paper generation for a
                class/subject (e.g. the 2026 new NCERT books for Class 8/9). Any number of files
                per (class, subject) -- select several chapter PDFs at once, or a single zip of
                them. Revision falls back to general knowledge when none is on file. */}
            <div className={`border rounded-2xl p-5 shadow-lg space-y-4 ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <div>
                <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-cyan-400">
                  <FileText className="w-4 h-4 text-cyan-400" /> Revision Reference Books
                </h3>
                <p className={`text-[11px] mt-1 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Upload the actual NCERT textbook PDFs for a class and subject to ground Revision's questions in them -- useful when the syllabus changes (e.g. the new Class 8/9 books). Select multiple chapter PDFs at once, or a single .zip containing them all. Optional: without any file, Revision uses its own curriculum knowledge as before.</p>
              </div>

              {referenceBookError && (
                <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{referenceBookError}</div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(['8th', '9th', '10th'] as const).flatMap((classKey) =>
                  // Advanced Maths only exists as a Class 9 track (see REVISION_SUBJECTS in
                  // server.ts) -- shown here, not just Maths/Science, so a bare array extension
                  // doesn't wrongly offer an upload slot for Class 8/10 too.
                  ([...['Maths', 'Science'], ...(classKey === '9th' ? ['Advanced Maths'] : [])] as const).map((subject) => {
                    const slotKey = `${classKey}-${subject}`;
                    const files = referenceBooks.filter((f) => f.slotKey === slotKey);
                    const uploading = referenceBookUploadKey === slotKey;
                    return (
                      <div key={slotKey} className={`border rounded-xl p-3 space-y-2 ${isLightMode ? 'border-slate-200 bg-slate-50' : 'border-slate-800 bg-slate-950/60'}`}>
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-black ${isLightMode ? 'text-slate-700' : 'text-slate-200'}`}>Class {classKey} -- {subject}</span>
                          {files.length > 0 && (
                            <button
                              onClick={() => setDeleteConfirmRefBook({ classKey, subject, label: `all ${files.length} file${files.length === 1 ? '' : 's'} for Class ${classKey} -- ${subject}` })}
                              className="text-[9px] font-black uppercase tracking-wider text-red-400 hover:text-red-300"
                              title="Remove all files for this class/subject"
                            >
                              Clear all
                            </button>
                          )}
                        </div>
                        {files.length > 0 ? (
                          <>
                            <button
                              onClick={() => setExpandedRefBookSlots((prev) => {
                                const next = new Set(prev);
                                if (next.has(slotKey)) next.delete(slotKey); else next.add(slotKey);
                                return next;
                              })}
                              className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-wider ${isLightMode ? 'text-cyan-600 hover:text-cyan-700' : 'text-cyan-400 hover:text-cyan-300'}`}
                            >
                              <ChevronRight className={`w-3 h-3 transition-transform ${expandedRefBookSlots.has(slotKey) ? 'rotate-90' : ''}`} />
                              {files.length} file{files.length === 1 ? '' : 's'} on file
                            </button>
                            {expandedRefBookSlots.has(slotKey) && (
                              <ul className="space-y-1 max-h-32 overflow-y-auto">
                                {files.map((f) => (
                                  <li key={f.fileName} className={`flex items-center justify-between gap-2 text-[10px] font-semibold ${isLightMode ? 'text-slate-600' : 'text-slate-300'}`}>
                                    <span className="truncate" title={f.fileName}>{f.fileName}</span>
                                    <button
                                      onClick={() => setDeleteConfirmRefBook({ classKey, subject, fileName: f.fileName, label: f.fileName })}
                                      className="text-red-400 hover:text-red-300 shrink-0"
                                      title="Remove this file"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </>
                        ) : (
                          <p className={`text-[10px] font-semibold ${isLightMode ? 'text-slate-400' : 'text-slate-500'}`}>No files on file -- uses general knowledge</p>
                        )}
                        <label className={`flex items-center justify-center gap-1.5 border border-dashed rounded-lg py-2 text-[10px] font-black uppercase tracking-wider cursor-pointer transition ${uploading ? 'opacity-50 pointer-events-none' : ''} ${isLightMode ? 'border-slate-300 text-slate-500 hover:border-cyan-500 hover:text-cyan-600' : 'border-slate-700 text-slate-400 hover:border-cyan-500 hover:text-cyan-400'}`}>
                          <Upload className="w-3 h-3" /> {uploading ? (referenceBookUploadStatus || 'Uploading...') : 'Add PDFs or a .zip'}
                          <input
                            type="file"
                            accept="application/pdf,.zip,application/zip"
                            multiple
                            className="hidden"
                            onChange={(e) => {
                              const fileList = e.target.files;
                              if (fileList && fileList.length > 0) handleUploadReferenceBooks(classKey, subject, fileList);
                              e.target.value = '';
                            }}
                          />
                        </label>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Pending Forum Posts */}
            <div className={`border rounded-2xl p-5 shadow-lg ${isLightMode ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
              <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase font-mono tracking-widest text-amber-400">
                <MessageSquare className="w-4 h-4 text-amber-400" /> Pending Learners Adda Posts
              </h3>
              <p className={`text-[11px] mt-1 font-semibold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>New threads and replies waiting for your approval before they become visible. Approving a post makes it public on the internet with the student&apos;s full name, so check the words and the picture for personal details.</p>

              <div className={`mt-4 divide-y max-h-[420px] overflow-y-auto ${isLightMode ? 'divide-slate-200' : 'divide-slate-800/60'}`}>
                {forumPendingLoading ? (
                  <p className="text-center py-4 text-xs font-semibold text-slate-500">Loading...</p>
                ) : forumPendingThreads.length === 0 && forumPendingReplies.length === 0 ? (
                  <p className="text-center py-4 text-xs font-semibold text-slate-500">Nothing pending -- all caught up.</p>
                ) : (
                  <>
                    {forumPendingThreads.map((t) => (
                      <div key={t.id} className="py-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className={`text-xs font-black uppercase tracking-wider text-cyan-400 mb-0.5`}>New Thread</p>
                            <p className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>{t.title}</p>
                            <p className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>{t.authorName} • {formatDateTimeIST(t.createdAt)}</p>
                            <p className={`text-xs mt-1 whitespace-pre-wrap ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{t.body}</p>
                            {t.imageUrl && <img src={t.imageUrl} alt="Attached" className="mt-1.5 rounded-lg max-h-40 border border-slate-800" />}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button onClick={() => handleApproveForumThread(t.id)} className="p-1.5 rounded hover:bg-emerald-500/10 text-slate-500 hover:text-emerald-400 cursor-pointer" title="Approve">
                              <Check className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteForumThread(t.id)} className="p-1.5 rounded hover:bg-red-500/10 text-slate-500 hover:text-red-400 cursor-pointer" title="Delete">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {forumPendingReplies.map((r) => (
                      <div key={r.id} className="py-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className={`text-xs font-black uppercase tracking-wider text-cyan-400 mb-0.5`}>Reply {r.threadTitle ? `to "${r.threadTitle}"` : ''}</p>
                            <p className={`text-[10px] font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>{r.authorName} • {formatDateTimeIST(r.createdAt)}</p>
                            <p className={`text-xs mt-1 whitespace-pre-wrap ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{r.body}</p>
                            {r.imageUrl && <img src={r.imageUrl} alt="Attached" className="mt-1.5 rounded-lg max-h-40 border border-slate-800" />}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button onClick={() => handleApproveForumReply(r.id)} className="p-1.5 rounded hover:bg-emerald-500/10 text-slate-500 hover:text-emerald-400 cursor-pointer" title="Approve">
                              <Check className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteForumReply(r.id)} className="p-1.5 rounded hover:bg-red-500/10 text-slate-500 hover:text-red-400 cursor-pointer" title="Delete">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {activeView === 'chemSim' && (
        <ReactionSimulator isLightMode={isLightMode} />
      )}

      {activeView === 'kyc' && (
        <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin animate-in fade-in duration-305 transition-colors duration-300 ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
          <KnowYourChemicals isLightMode={isLightMode} />
        </div>
      )}

      {activeView === 'feedback' && user && (
        <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin animate-in fade-in duration-300 ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
          <FeedbackPage token={user.token} isLightMode={isLightMode} />
        </div>
      )}

      {activeView === 'about' && (
        <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin animate-in fade-in duration-300 transition-colors duration-300 ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
          <div className="max-w-4xl mx-auto">
            <AboutUs isLightMode={isLightMode} />
          </div>
        </div>
      )}

      {activeView === 'competitive' && (
        <div className={`flex-1 overflow-y-auto px-4 py-8 scrollbar-thin transition-colors duration-300 ${isLightMode ? 'bg-slate-50' : 'bg-[#060b14]'}`}>
          <div className="max-w-6xl mx-auto space-y-6">
            <CompetitiveOptics 
              isLightMode={isLightMode}
              onCompleteNotes={() => changeView('assessment')} 
              onGoToSelfAssessment={() => changeView('assessment')} 
            />
          </div>
        </div>
      )}

      {activeView === 'simulator' && (
        <div 
          id="simulator-container" 
          className={`flex-1 flex flex-col lg:overflow-hidden overflow-y-auto lg:h-screen transition-colors duration-300 ${
            isLightMode ? 'bg-slate-50 text-slate-800' : 'bg-[#060b14] text-slate-100'
          }`}
        >
          <style dangerouslySetInnerHTML={{ __html: `
            #simulator-container {
              background-color: ${isLightMode ? '#f8fafc' : '#060b14'} !important;
            }
            #simulator-container .bg-\\[\\#060b14\\] {
              background-color: ${isLightMode ? '#f8fafc' : '#060b14'} !important;
            }
            #simulator-container .bg-\\[\\#0d1424\\],
            #simulator-container .bg-\\[\\#0c1322\\],
            #simulator-container .bg-\\[\\#0c1324\\] {
              background-color: ${isLightMode ? '#ffffff' : '#0d1424'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #simulator-container .bg-\\[\\#0e1628\\],
            #simulator-container .bg-\\[\\#111c34\\] {
              background-color: ${isLightMode ? '#f1f5f9' : '#0e1628'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #simulator-container .bg-slate-950,
            #simulator-container .bg-slate-950\\/85 {
              background-color: ${isLightMode ? '#f1f5f9' : '#020617'} !important;
              border-color: ${isLightMode ? '#e2e8f0' : '#1e293b'} !important;
            }
            #simulator-container .bg-\\[\\#182235\\],
            #simulator-container .bg-\\[\\#1b2536\\],
            #simulator-container .bg-slate-900 {
              background-color: ${isLightMode ? '#ffffff' : '#0f172a'} !important;
              color: ${isLightMode ? '#1e293b' : '#cbd5e1'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #simulator-container .bg-slate-900\\/50 {
              background-color: ${isLightMode ? '#ffffff' : 'rgba(15, 23, 42, 0.5)'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #simulator-container .bg-slate-950\\/60 {
              background-color: ${isLightMode ? '#f8fafc' : 'rgba(2, 6, 23, 0.6)'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #simulator-container .bg-\\[\\#0b1220\\] {
              background-color: ${isLightMode ? '#f8fafc' : '#0b1220'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #simulator-container .bg-\\[\\#111c2f\\] {
              background-color: ${isLightMode ? '#f1f5f9' : '#111c2f'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #simulator-container .bg-slate-950\\/40 {
              background-color: ${isLightMode ? '#ffffff' : 'rgba(2, 6, 23, 0.4)'} !important;
              border-color: ${isLightMode ? '#cbd5e1' : '#0f172a'} !important;
            }
            #simulator-container .bg-\\[\\#101b33\\]\\/60 {
              background-color: ${isLightMode ? '#ecfeff' : 'rgba(16, 27, 51, 0.6)'} !important;
              border-color: ${isLightMode ? '#cffafe' : '#1e1b4b'} !important;
            }
            #simulator-container .bg-\\[\\#0d1527\\]\\/90 {
              background-color: ${isLightMode ? '#ffffff' : 'rgba(13, 21, 39, 0.9)'} !important;
            }
            #simulator-container .text-slate-305,
            #simulator-container .text-slate-300,
            #simulator-container .text-slate-400,
            #simulator-container .text-slate-405,
            #simulator-container .text-slate-450,
            #simulator-container .text-slate-500 {
              color: ${isLightMode ? '#334155' : '#94a3b8'} !important;
            }
            #simulator-container .text-slate-100,
            #simulator-container .text-slate-200 {
              color: ${isLightMode ? '#0f172a' : '#f1f5f9'} !important;
            }
            #simulator-container .border-slate-800,
            #simulator-container .border-slate-800\\/80,
            #simulator-container .border-slate-850,
            #simulator-container .border-slate-705,
            #simulator-container .border-slate-700\\/80 {
              border-color: ${isLightMode ? '#cbd5e1' : '#1e293b'} !important;
            }
            #simulator-container h1,
            #simulator-container h2,
            #simulator-container h3,
            #simulator-container h4,
            #simulator-container h5,
            #simulator-container h6 {
              color: ${isLightMode ? '#0f172a' : '#ffffff'} !important;
            }
            #simulator-container input[type="range"] {
              background-color: ${isLightMode ? '#e2e8f0' : '#0f172a'} !important;
            }
            #simulator-container .bg-slate-800 {
              background-color: ${isLightMode ? '#ecfeff' : '#1e293b'} !important;
              color: ${isLightMode ? '#0891b2' : '#ffffff'} !important;
            }
            #simulator-container .text-cyan-400 {
              color: ${isLightMode ? '#0891b2' : '#22d3ee'} !important;
            }
            #simulator-container .text-yellow-400,
            #simulator-container .text-yellow-405,
            #simulator-container .text-yellow-500 {
              color: ${isLightMode ? '#b45309' : '#fbbf24'} !important;
            }
            #simulator-container .text-emerald-400 {
              color: ${isLightMode ? '#047857' : '#34d399'} !important;
            }
            #simulator-container .text-purple-400 {
              color: ${isLightMode ? '#6d28d9' : '#c084fc'} !important;
            }
            #simulator-container .text-orange-400 {
              color: ${isLightMode ? '#c2410c' : '#fb923c'} !important;
            }
            #simulator-container .bg-cyan-950 {
              background-color: ${isLightMode ? '#ecfeff' : '#083344'} !important;
              color: ${isLightMode ? '#0891b2' : '#22d3ee'} !important;
            }
            #simulator-container .text-\\[\\#38bdf8\\] {
              color: ${isLightMode ? '#0369a1' : '#38bdf8'} !important;
            }
            #simulator-container .bg-slate-950 p.italic {
              color: ${isLightMode ? '#475569' : '#94a3b8'} !important;
            }
          ` }} />
          {/* ── Sleek, Tight Top Header Bar ── */}
          <div className="shrink-0 bg-[#0d1424] border-b border-slate-800 px-4 py-2.5 flex flex-col gap-2.5 select-none">
            {/* Row 1: Choose Lens or Mirror */}
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-wider">Category Select:</span>
                <div className={`flex rounded-lg p-0.5 border shrink-0 shadow-lg text-[11px] ${isLightMode ? 'bg-slate-100 border-slate-300' : 'bg-slate-950 border-slate-700'}`}>
                  {(['mirror', 'lens'] as const).map(g => (
                    <button key={g} onClick={() => switchGroup(g)}
                      className={`px-3.5 py-1 text-xs font-bold transition-all rounded-md cursor-pointer ${
                        group === g
                          ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 shadow-md font-black'
                          : isLightMode ? 'bg-transparent text-slate-500 hover:text-slate-900 hover:bg-white' : 'bg-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                      }`}>
                      {g === 'mirror' ? 'Mirrors' : 'Lenses'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Landscape Button on the right of Row 1 */}
              <button
                onClick={() => {
                  setIsLandscapeModeActive(true);
                  if (window.innerHeight > window.innerWidth) {
                    setIsRotated(true);
                  } else {
                    setIsRotated(false);
                  }
                }}
                className="hidden md:hidden max-md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-black bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-400 border border-emerald-500/30 hover:from-emerald-500/30 hover:to-teal-500/30 hover:border-emerald-500/50 transition duration-150 shadow-md select-none cursor-pointer"
                title="Optimize layout for mobile/landscape viewing"
              >
                <Compass className="w-3.5 h-3.5 shrink-0 animate-pulse text-emerald-400" />
                <span>📱 Landscape Mode</span>
              </button>
            </div>

            {/* Row 2: Choose specific type of mirror or lens */}
            <div className="flex items-center gap-1.5 select-none border-t border-slate-800/60 pt-2 w-full overflow-x-auto scrollbar-none">
              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-wider whitespace-nowrap">Device Subtype:</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {TYPES.filter(t => t.group === group).map(t => (
                  <button key={t.id} onClick={() => switchType(t.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-black border transition-all cursor-pointer whitespace-nowrap shadow-sm ${
                      opticsType === t.id
                        ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-900 border-cyan-300 shadow-md shadow-cyan-500/20'
                        : (isLightMode ? 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 hover:border-slate-400 hover:text-slate-900' : 'bg-[#182235] text-slate-300 border-slate-700/80 hover:bg-[#202d46] hover:border-slate-500 hover:text-white')
                    }`}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── Main Responsive Workspace: Canvas + Unified Controls Sidebar / Bottom Sheet ── */}
          <div className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden bg-[#060b14]">
            
            {/* Interactive Canvas Centerpiece */}
            <div className="w-full h-[52vh] min-h-[320px] xs:min-h-[380px] lg:h-full lg:flex-1 relative bg-[#060b14] border-b lg:border-b-0 lg:border-r border-slate-800/80 flex flex-col overflow-hidden shrink-0">
              {/* Solid horizontal ray selection options bar above the canvas rendering area */}
              <div className="shrink-0 bg-[#0c1322] border-b border-slate-800/80 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 select-none z-10 w-full animate-fade-in shadow-lg">
                <div className="flex flex-col xs:flex-row xs:items-center gap-2">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] uppercase font-black text-cyan-400 tracking-wider font-mono">Traced Rays:</span>
                    <span className="text-[9px] text-slate-500 font-bold hidden sm:inline">(Select to Trace)</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[1, 2, 3, 4].map(n => {
                      const info = getRayLabel(n);
                      if (!info) return null;
                      const on = activeRays.has(n as any);
                      return (
                        <button
                          key={n}
                          onClick={() => toggleRay(n as any)}
                          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-black border transition duration-150 cursor-pointer select-none shadow-sm ${
                            on
                              ? (isLightMode 
                                  ? 'bg-cyan-50 text-cyan-900 border-cyan-400 font-extrabold shadow-sm' 
                                  : 'bg-[#182235] text-white font-extrabold border-cyan-500/50 shadow-md shadow-cyan-500/5')
                              : (isLightMode 
                                  ? 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900' 
                                  : 'bg-slate-700 border-slate-600 text-slate-100 hover:bg-slate-600 hover:text-white hover:border-slate-400 font-extrabold')
                          }`}
                          style={on ? { borderColor: info.color } : {}}
                          title={info.desc}
                        >
                          <span className="w-2.5 h-2.5 rounded-full shrink-0 shadow-md border border-slate-950/20" style={{ backgroundColor: on ? info.color : (isLightMode ? '#94a3b8' : '#64748b') }} />
                          <span>{info.short}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <button
                  onClick={() => setActiveRays(new Set([1, 2, 3, 4]))}
                  className="text-[10px] font-black bg-[#1b2536] border border-slate-705 hover:border-slate-500 text-cyan-400 hover:text-cyan-300 px-3 py-1 rounded-lg cursor-pointer leading-tight transition-all active:scale-95 shadow self-start sm:self-auto shrink-0"
                >
                  Select All Rays
                </button>
              </div>

              <OpticsCanvas
                config={config}
                result={result}
                activeRays={activeRays}
                aperture={aperture}
                hideObject={hideObject}
                objectType={objectType}
                ray1Angle={ray1Angle}
                ray2Angle={ray2Angle}
                ray3Angle={ray3Angle}
                ray4Angle={ray4Angle}
                onObjectDistChange={u => {
                  if (u === 9999) {
                    setObjectDist(9999);
                    setHideObject(true);
                  } else {
                    setObjectDist(u);
                    setHideObject(false);
                  }
                }}
                onObjectHeightChange={setObjectHeight}
                isLightMode={isLightMode}
              />
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-slate-950/85 border border-slate-800/80 text-[10px] sm:text-xs font-semibold text-slate-400 pointer-events-none select-none whitespace-nowrap shadow-md">
                {hideObject
                  ? (objectType === 'point' ? 'Point source S at infinity (∞) — 5 parallel rays' : 'Object at infinity — 5 parallel rays')
                  : (objectType === 'point' ? '💡 Point source S is interactive — drag to move' : '💡 Yellow object O is interactive — drag to move/resize')}
              </div>
            </div>

            {/* Bottom Panel (Mobile) or Sidebar (Desktop): Unified Tabbed Layout */}
            <div className="w-full lg:w-[400px] h-auto lg:h-full shrink-0 bg-[#0e1628] flex flex-col border-t lg:border-t-0 lg:border-l border-slate-800 lg:overflow-hidden">
              
              {/* Tab Selector Header */}
              <div className="shrink-0 flex border-b border-slate-850 bg-[#111c34] p-1 gap-1 select-none">
                <button
                  onClick={() => setSimTab('controls')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    simTab === 'controls'
                      ? 'bg-slate-900 border border-slate-800 text-cyan-400 shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Adjust Sliders</span>
                </button>
                
                <button
                  onClick={() => setSimTab('cases')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    simTab === 'cases'
                      ? 'bg-slate-900 border border-slate-800 text-cyan-400 shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <List className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Quick Cases</span>
                </button>

                <button
                  onClick={() => setSimTab('analysis')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    simTab === 'analysis'
                      ? 'bg-slate-900 border border-slate-800 text-cyan-400 shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Live Calculations</span>
                </button>
              </div>

              {/* Scrollable Tab Content Container */}
              <div className="p-4 space-y-4 lg:flex-1 lg:overflow-y-auto lg:scrollbar-thin">
                
                {/* ── TAB 1: ADJUST CONTROLS ── */}
                {simTab === 'controls' && (
                  <div className="space-y-4">
                    {/* Source Shape Switcher */}
                    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-3 space-y-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block font-mono">Object Source Type</span>
                      <div className="flex gap-2 bg-slate-950 p-1 rounded-lg border border-slate-800">
                        <button
                          onClick={() => setObjectType('arrow')}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                            objectType === 'arrow'
                              ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-950 shadow-md'
                              : (isLightMode ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-slate-205')
                          }`}
                        >
                          Arrow Object
                        </button>
                        <button
                          onClick={() => setObjectType('point')}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                            objectType === 'point'
                              ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-950 shadow-md'
                              : (isLightMode ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-slate-205')
                          }`}
                        >
                          Point Source
                        </button>
                      </div>
                    </div>

                    {/* Geometry Parameters Option Cards */}
                    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-3.5 space-y-3.5">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Optical Geometry</span>
                      
                      {/* Focal Length Slider */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-300">Focal Length (f)</span>
                          <span className="text-cyan-400 font-extrabold">{focalLength} cm</span>
                        </div>
                        <input type="range" min={20} max={200} step={5} value={focalLength}
                          onChange={e => setFocalLength(Number(e.target.value))}
                          className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-950 rounded-lg" />
                      </div>

                      {/* Aperture Size */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-300">Aperture Size</span>
                          <span className="text-emerald-400 font-extrabold">{aperture} cm</span>
                        </div>
                        <input type="range" min={50} max={220} step={10} value={aperture}
                          onChange={e => setAperture(Number(e.target.value))}
                          className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-950 rounded-lg" />
                      </div>
                    </div>

                    {/* Object Spatial Parameters */}
                    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-3.5 space-y-3.5">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Object Properties</span>
                      
                      {/* Object Distance */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-300">Object Distance (u)</span>
                          <span className="text-yellow-405 font-extrabold">{hideObject ? '∞ (Infinity)' : `${objectDist} cm`}</span>
                        </div>
                        <input type="range" min={20} max={400} step={5} value={hideObject ? 400 : objectDist}
                          onChange={e => { setObjectDist(Number(e.target.value)); setHideObject(false); }}
                          className="w-full accent-yellow-400 cursor-pointer h-1.5 bg-slate-950 rounded-lg" />
                      </div>

                      {/* Object Height */}
                      {objectType === 'arrow' ? (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-300">Object Height (h)</span>
                            <span className="text-yellow-500 font-extrabold">{objectHeight} cm</span>
                          </div>
                          <input type="range" min={10} max={180} step={5} value={objectHeight}
                            onChange={e => setObjectHeight(Number(e.target.value))}
                            className="w-full accent-yellow-500 cursor-pointer h-1.5 bg-slate-950 rounded-lg" />
                        </div>
                      ) : (
                        <div className="text-[11px] text-slate-500 italic bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">
                          Point sources sit on the central principal axis with 0 cm height.
                        </div>
                      )}
                    </div>

                    {/* Custom Ray Angles Control - Displays only when relevant custom/oblique ray types are active */}
                    {((objectType === 'point') || 
                      (group === 'lens' && objectType === 'arrow' && activeRays.has(4)) || 
                      (opticsType === 'plane-mirror' && objectType === 'arrow' && activeRays.has(3))) && (
                      <div className="bg-[#0b1220] border border-slate-800 rounded-xl p-4 space-y-3.5 shadow-inner">
                        <span className="text-[10px] uppercase font-black text-cyan-400 tracking-wider font-mono block">Custom Ray Angles</span>
                        
                        {/* Point source angles */}
                        {objectType === 'point' && (
                          <div className="space-y-3 font-sans">
                            <div className="space-y-1">
                              <div className="flex justify-between text-[11px] font-semibold">
                                <span className="text-purple-400">Ray 1 Angle</span>
                                <span className="font-mono text-purple-300">{ray1Angle}°</span>
                              </div>
                              <input type="range" min={-60} max={60} step={1} value={ray1Angle}
                                onChange={e => setRay1Angle(Number(e.target.value))}
                                className="w-full accent-purple-400 cursor-pointer h-1.5 bg-slate-950 rounded-lg animate-fade-in" />
                            </div>

                            <div className="space-y-1">
                              <div className="flex justify-between text-[11px] font-semibold">
                                <span className="text-orange-400">Ray 2 Angle</span>
                                <span className="font-mono text-orange-300">{ray2Angle}°</span>
                              </div>
                              <input type="range" min={-60} max={60} step={1} value={ray2Angle}
                                onChange={e => setRay2Angle(Number(e.target.value))}
                                className="w-full accent-[#fb923c] cursor-pointer h-1.5 bg-slate-950 rounded-lg animate-fade-in" />
                            </div>
                          </div>
                        )}

                        {/* Oblique Ray 4 (Lens) */}
                        {group === 'lens' && objectType === 'arrow' && activeRays.has(4) && (
                          <div className="space-y-1 font-sans">
                            <div className="flex justify-between text-[11px] font-semibold">
                              <span className="text-purple-400">Oblique Ray 4 Angle:</span>
                              <span className="font-mono text-purple-300">{ray4Angle}°</span>
                            </div>
                            <input type="range" min={-50} max={50} step={1} value={ray4Angle}
                              onChange={e => setRay4Angle(Number(e.target.value))}
                              className="w-full accent-purple-400 cursor-pointer h-1.5 bg-slate-950 rounded-lg animate-fade-in" />
                          </div>
                        )}

                        {/* Plane Mirror Custom Ray 3 */}
                        {opticsType === 'plane-mirror' && objectType === 'arrow' && activeRays.has(3) && (
                          <div className="space-y-1 font-sans">
                            <div className="flex justify-between text-[11px] font-semibold">
                              <span className="text-yellow-400">Custom Ray 3 Angle:</span>
                              <span className="font-mono text-yellow-300">{ray3Angle}°</span>
                            </div>
                            <input type="range" min={-60} max={60} step={1} value={ray3Angle}
                              onChange={e => setRay3Angle(Number(e.target.value))}
                              className="w-full accent-yellow-450 cursor-pointer h-1.5 bg-slate-950 rounded-lg animate-fade-in" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* ── TAB 2: QUICK CASE PRESETS ── */}
                {simTab === 'cases' && (
                  <div className="space-y-4">
                    <div className="bg-[#111c34] p-3.5 rounded-xl border border-slate-850">
                      <h4 className="text-xs font-black text-cyan-400 tracking-tight flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                        Quick Case Presets
                      </h4>
                      <p className="text-[11px] text-slate-300 leading-relaxed mt-1.5 font-semibold">
                        Select a standard board case preset. Observe how construction light traces intersect to locate the theoretical position described in textbooks.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {cases && cases.map(c => {
                        const isSelected = (objectDist === c.u || (c.u === 9999 && hideObject)) && focalLength === c.f;
                        return (
                          <button
                            key={c.label}
                            onClick={() => applyCase(c)}
                            className={`flex flex-col p-3 rounded-xl border text-left transition duration-150 cursor-pointer ${
                              isSelected
                                ? 'bg-gradient-to-r from-cyan-950 to-teal-950 border-cyan-500 shadow-md shadow-cyan-500/10'
                                : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:bg-slate-900/80 hover:text-white'
                            }`}
                          >
                            <div className="flex justify-between items-center w-full">
                              <span className={`text-xs font-black ${isSelected ? 'text-cyan-400' : 'text-slate-200'}`}>
                                {c.label}
                              </span>
                              <span className="text-[10px] font-mono font-bold bg-[#060b14] px-1.5 py-0.5 border border-slate-800 rounded text-slate-400">
                                {c.u === 9999 ? 'u = -∞' : `u = -${c.u} cm`}
                              </span>
                            </div>
                            
                            {/* Mini outcome properties shown when active */}
                            {isSelected && (
                              <div className="mt-2.5 pt-2 border-t border-slate-800 text-[11px] text-slate-300 space-y-1 font-sans font-semibold">
                                {activeRays.size >= 2 ? (
                                  <>
                                    <div className="flex justify-between">
                                      <span className="text-slate-400">Position (v):</span>
                                      <span className="text-cyan-300 font-black">{result.atInfinity ? 'At Infinity (∞)' : `v = ${result.vStr} cm`}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-slate-400">Nature:</span>
                                      <span className="text-cyan-300 font-black">{result.atInfinity ? 'Real, Inverted' : result.isReal ? 'Real & Inverted' : 'Virtual & Erect'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-slate-400">Size:</span>
                                      <span className="text-cyan-300 font-black">{result.sizeDesc}</span>
                                    </div>
                                  </>
                                ) : (
                                  <p className="text-amber-500 italic font-bold">⚠️ Click 'Select All' in Sliders tab to trace image</p>
                                )}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ── TAB 3: ANALYSIS CALCULATIONS ── */}
                {simTab === 'analysis' && (
                  <div className="h-full flex flex-col">
                    <AnalysisDashboard
                      opticsType={opticsType}
                      focalLength={focalLength}
                      objectDist={objectDist}
                      objectHeight={objectHeight}
                      result={result}
                      activeRays={activeRays}
                      objectType={objectType}
                      isLightMode={isLightMode}
                    />
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      )}

      {/* ── IMMERSIVE LANDSCAPE OPTICS SIMULATOR VIEW (MOBILE INTEGRATED) ── */}
      {isLandscapeModeActive && (
        <div
          className={`fixed z-50 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150 ${isLightMode ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'}`}
          style={isRotated ? {
            top: 0,
            left: 0,
            width: '100vh',
            height: '100vw',
            transform: 'rotate(90deg) translateY(-100%)',
            transformOrigin: 'top left',
          } : {
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
          }}
        >
          {/* Header Bar of the Landscape simulator */}
          <div className={`shrink-0 h-12 border-b flex items-center justify-between px-4 select-none ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0d1424] border-slate-800'}`}>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className={`text-sm font-black tracking-tight flex items-center gap-1.5 ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>
                <span>Ray Optica</span>
                <span className={`text-cyan-400 font-mono text-[10px] border px-2.5 py-0.5 rounded font-bold uppercase tracking-wider ${isLightMode ? 'bg-slate-100 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>[Landscape View Mode]</span>
              </h2>
            </div>

            {/* Quick Helper orientation text */}
            <span className={`hidden md:inline text-[10px] font-bold font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>
              {isRotated ? "💡 Hint: hold phone horizontally with screen rotation lock OFF/ON" : "💡 Fits large wide displays beautifully"}
            </span>

            {/* Controls: Rotate manually & exit */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsRotated(!isRotated)}
                className={`px-2.5 py-1 text-[11px] font-extrabold border rounded-lg transition duration-150 cursor-pointer ${isLightMode ? 'bg-slate-100 border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900' : 'bg-[#1d293d] border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white'}`}
                title="Rotate layout 90 degrees if screen orientation is locked"
              >
                🔄 {isRotated ? "Rotate 0° (Normal)" : "Rotate 90° (Landscape Lock)"}
              </button>
              
              <button
                onClick={() => setIsLandscapeModeActive(false)}
                className="px-3.5 py-1 text-xs font-black bg-red-650 hover:bg-red-500 text-white rounded-lg border border-red-800 transition active:scale-95 cursor-pointer shadow-lg"
              >
                ✕ Exit Landscape
              </button>
            </div>
          </div>

          {/* Main workspace */}
          <div className="flex-1 min-h-0 flex flex-row">
            {/* Left section: Huge SVG Interactive canvas */}
            <div className={`flex-1 min-w-0 relative h-full border-r flex flex-col ${isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#060b14] border-slate-800'}`}>
              <OpticsCanvas
                config={config}
                result={result}
                activeRays={activeRays}
                aperture={aperture}
                hideObject={hideObject}
                objectType={objectType}
                ray1Angle={ray1Angle}
                ray2Angle={ray2Angle}
                ray3Angle={ray3Angle}
                ray4Angle={ray3Angle}
                isRotated={isRotated}
                onObjectDistChange={u => {
                  if (u === 9999) {
                    setObjectDist(9999);
                    setHideObject(true);
                  } else {
                    setObjectDist(u);
                    setHideObject(false);
                  }
                }}
                onObjectHeightChange={setObjectHeight}
              />
              <div className={`absolute bottom-2 left-1/2 -translate-x-1/2 px-3.5 py-1 px-2 pb-1.5 rounded-full border text-[10px] sm:text-xs font-semibold pointer-events-none select-none whitespace-nowrap shadow-md ${isLightMode ? 'bg-white/90 border-slate-200 text-slate-500' : 'bg-slate-950/80 border-slate-800/80 text-slate-400'}`}>
                {hideObject
                  ? (objectType === 'point' ? 'Point source S at infinity (∞) — 5 parallel rays' : 'Object at infinity — 5 parallel rays')
                  : (objectType === 'point' ? '💡 Point source S is interactive — drag to move' : '💡 Yellow object O is interactive — drag to move/resize')}
              </div>
            </div>

            {/* Right section: Control slide-out column optimized for Landscape list */}
            <div className={`w-[280px] sm:w-[320px] shrink-0 flex flex-col overflow-y-auto border-l scrollbar-thin select-none ${isLightMode ? 'bg-white border-slate-200' : 'bg-[#0e1628] border-slate-800'}`}>

              {/* Image Result summary */}
              <div className={`p-3 border-b ${isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#111c2f] border-slate-800'}`}>
                <span className="text-[9px] uppercase tracking-wider font-bold text-teal-400 block mb-1">Image Outcome Properties</span>
                {activeRays.size >= 2 ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xs font-black uppercase px-2 py-0.5 rounded ${result.isReal && !result.atInfinity ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-purple-550/10 text-purple-400 border border-purple-550/20'}`}>
                        {result.atInfinity ? 'Infinity (∞)' : result.isReal ? 'Real Image' : 'Virtual Image'}
                      </span>
                      <span className={`text-[10px] font-mono font-extrabold px-1.5 py-0.5 border rounded ${isLightMode ? 'bg-white border-slate-200 text-cyan-700' : 'bg-[#060b14] border-slate-800 text-cyan-300'}`}>
                        u = -{hideObject ? '∞' : objectDist} cm
                      </span>
                    </div>
                    {!result.atInfinity && (
                      <p className={`text-[11px] font-semibold leading-relaxed ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                        Orientation: <b className="text-cyan-300">{result.isInverted ? 'Inverted' : 'Erect'}</b> · Size: <b className="text-cyan-300">{result.sizeDesc}</b> · Mag: <b className="text-cyan-300">{mag}</b>
                        {posNote && <span className={`block text-[10px] mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{posNote}</span>}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-[11px] text-amber-500 font-bold">⚠️ Need 2+ active rays to trace image</p>
                )}
              </div>

              {/* Slider Settings */}
              <div className={`p-3.5 space-y-3.5 border-b ${isLightMode ? 'border-slate-200' : 'border-slate-800'}`}>
                <span className={`text-[9px] uppercase tracking-wider font-bold block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Parameters Manual Slider</span>

                {/* Focal length */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className={`text-[11px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Focal Length (f)</label>
                    <span className="text-xs text-cyan-400 font-extrabold">{focalLength} cm</span>
                  </div>
                  <input type="range" min={20} max={200} step={5} value={focalLength}
                    onChange={e => setFocalLength(Number(e.target.value))}
                    className={`w-full accent-cyan-400 cursor-pointer h-1.5 rounded-lg ${isLightMode ? 'bg-slate-200' : 'bg-slate-900'}`} />
                </div>

                {/* Object dist */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className={`text-[11px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Object Distance (u)</label>
                    <span className="text-xs text-yellow-400 font-extrabold">{hideObject ? '∞' : objectDist} cm</span>
                  </div>
                  <input type="range" min={20} max={400} step={5} value={hideObject ? 400 : objectDist}
                    onChange={e => { setObjectDist(Number(e.target.value)); setHideObject(false); }}
                    className={`w-full accent-yellow-400 cursor-pointer h-1.5 rounded-lg ${isLightMode ? 'bg-slate-200' : 'bg-slate-900'}`} />
                </div>

                {/* Object height */}
                {objectType === 'arrow' && (
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className={`text-[11px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Object Height (h)</label>
                      <span className="text-xs text-yellow-500 font-extrabold">{objectHeight} cm</span>
                    </div>
                    <input type="range" min={10} max={180} step={5} value={objectHeight}
                      onChange={e => setObjectHeight(Number(e.target.value))}
                      className={`w-full accent-yellow-500 cursor-pointer h-1.5 rounded-lg ${isLightMode ? 'bg-slate-200' : 'bg-slate-900'}`} />
                  </div>
                )}

                {/* Aperture */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className={`text-[11px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Aperture Size</label>
                    <span className="text-xs text-emerald-400 font-extrabold">{aperture} cm</span>
                  </div>
                  <input type="range" min={50} max={220} step={10} value={aperture}
                    onChange={e => setAperture(Number(e.target.value))}
                    className={`w-full accent-emerald-400 cursor-pointer h-1.5 rounded-lg ${isLightMode ? 'bg-slate-200' : 'bg-slate-900'}`} />
                </div>
              </div>

              {/* Elements & Presets */}
              <div className={`p-3.5 space-y-3 border-b ${isLightMode ? 'border-slate-200' : 'border-slate-800'}`}>
                <span className={`text-[9px] uppercase tracking-wider font-bold block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Elements Selection</span>

                {/* Group Selector */}
                <div className="flex flex-col gap-1.5">
                  <span className={`text-[10px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Category Select:</span>
                  <div className={`flex rounded-lg p-0.5 border shrink-0 text-[11px] font-sans ${isLightMode ? 'bg-slate-100 border-slate-200' : 'bg-slate-950 border-slate-800'}`}>
                    {(['mirror', 'lens'] as const).map(g => (
                      <button key={g} onClick={() => switchGroup(g)}
                        className={`flex-1 py-1 text-xs font-bold transition-all rounded-md cursor-pointer ${
                          group === g
                            ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 shadow-md font-black'
                            : isLightMode ? 'bg-transparent text-slate-500 hover:text-slate-900 hover:bg-white' : 'bg-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                        }`}>
                        {g === 'mirror' ? 'Mirrors' : 'Lenses'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subtype Selector */}
                <div className="flex flex-col gap-1.5">
                  <span className={`text-[10px] font-bold ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Device Subtype:</span>
                  <div className="grid grid-cols-2 gap-1.5 font-sans">
                    {TYPES.filter(t => t.group === group).map(t => (
                      <button
                        key={t.id}
                        onClick={() => switchType(t.id)}
                        className={`px-2 py-1 text-[10px] font-black rounded-lg border transition duration-150 truncate cursor-pointer ${
                          opticsType === t.id
                            ? 'bg-gradient-to-r from-cyan-400 to-teal-400 border-cyan-300 text-slate-900 font-black'
                            : isLightMode ? 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200' : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`h-px ${isLightMode ? 'bg-slate-200' : 'bg-slate-800'}`} />

                {/* Shape Selection */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold font-sans ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Object Source Style:</span>
                  <div className={`flex gap-1 p-0.5 border rounded-lg ${isLightMode ? 'bg-slate-100 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                    <button
                      onClick={() => setObjectType('arrow')}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded-md cursor-pointer ${objectType === 'arrow' ? 'bg-[#facc15] text-slate-950 font-black' : isLightMode ? 'text-slate-500' : 'text-slate-400'}`}
                    >
                      Arrow
                    </button>
                    <button
                      onClick={() => setObjectType('point')}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded-md cursor-pointer ${objectType === 'point' ? 'bg-[#facc15] text-slate-950 font-black' : isLightMode ? 'text-slate-500' : 'text-slate-400'}`}
                    >
                      Point
                    </button>
                  </div>
                </div>
              </div>

              {/* Preset Cases Row */}
              {cases && cases.length > 0 && (
                <div className={`p-3.5 space-y-2 border-b ${isLightMode ? 'border-slate-200' : 'border-slate-800'}`}>
                  <span className={`text-[9px] uppercase tracking-wider font-bold block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Quick Case Presets</span>
                  <div className="grid grid-cols-2 gap-1.5 font-sans">
                    {cases.map(c => {
                      const isSelected = (objectDist === c.u || (c.u === 9999 && hideObject)) && focalLength === c.f;
                      return (
                        <button
                          key={c.label}
                          onClick={() => applyCase(c)}
                          className={`px-2 py-1 text-[10px] rounded border transition duration-150 text-left truncate cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-cyan-400 to-teal-400 border-cyan-300 text-slate-900 font-black'
                              : isLightMode ? 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200 hover:text-slate-900 font-bold' : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white font-bold'
                          }`}
                        >
                          {c.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Custom Angles for Ray inputs */}
              {((objectType === 'point') || (group === 'lens' && activeRays.has(4)) || (opticsType === 'plane-mirror' && activeRays.has(3))) && (
                <div className={`p-3.5 space-y-3 border-b ${isLightMode ? 'border-slate-200' : 'border-slate-800'}`}>
                  <span className={`text-[9px] uppercase tracking-wider font-bold block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Ancillary Ray Angles</span>
                  
                  {objectType === 'point' && (
                    <div className="space-y-2">
                      <div className="space-y-0.5">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-purple-400 font-bold">Ray 1 angle</span>
                          <span>{ray1Angle}°</span>
                        </div>
                        <input type="range" min={-60} max={60} step={1} value={ray1Angle}
                          onChange={e => setRay1Angle(Number(e.target.value))}
                          className="w-full accent-purple-400 cursor-pointer h-1" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-orange-400 font-bold">Ray 2 angle</span>
                          <span>{ray2Angle}°</span>
                        </div>
                        <input type="range" min={-60} max={60} step={1} value={ray2Angle}
                          onChange={e => setRay2Angle(Number(e.target.value))}
                          className="w-full accent-orange-400 cursor-pointer h-1" />
                      </div>
                    </div>
                  )}

                  {group === 'lens' && objectType === 'arrow' && activeRays.has(4) && (
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-purple-400 font-bold font-sans">Ray 4 Oblique Angle</span>
                        <span>{ray4Angle}°</span>
                      </div>
                      <input type="range" min={-50} max={50} step={1} value={ray4Angle}
                        onChange={e => setRay4Angle(Number(e.target.value))}
                        className="w-full accent-purple-400 cursor-pointer h-1" />
                    </div>
                  )}

                  {opticsType === 'plane-mirror' && objectType === 'arrow' && activeRays.has(3) && (
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-yellow-400 font-bold">Ray 3 Angle</span>
                        <span>{ray3Angle}°</span>
                      </div>
                      <input type="range" min={-60} max={60} step={1} value={ray3Angle}
                        onChange={e => setRay3Angle(Number(e.target.value))}
                        className="w-full accent-yellow-400 cursor-pointer h-1" />
                    </div>
                  )}
                </div>
              )}

              {/* Ray Toggles */}
              <div className="p-3.5 space-y-2">
                <span className={`text-[9px] uppercase tracking-wider font-bold block font-mono ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>Ray Traces</span>
                <div className="flex flex-col gap-1.5 font-sans">
                  {[1, 2, 3, 4].map(n => {
                    const info = getRayLabel(n);
                    if (!info) return null;
                    const on = activeRays.has(n as any);
                    return (
                      <button
                        key={n}
                        onClick={() => toggleRay(n as any)}
                        className={`flex items-center gap-2 w-full px-2.5 py-1 text-[11px] rounded transition duration-150 border cursor-pointer ${
                          on 
                            ? (isLightMode 
                                ? 'bg-cyan-50 text-cyan-900 border-cyan-400 font-extrabold' 
                                : 'bg-[#182235] border-cyan-500/50 text-white font-extrabold')
                            : (isLightMode 
                                ? 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-bold' 
                                : 'bg-slate-700 border-slate-600 text-slate-100 hover:text-white hover:bg-slate-600 hover:border-slate-400 font-extrabold')
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: on ? info.color : '#64748b' }} />
                        <span className="truncate font-bold" title={info.desc}>{info.short}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>

    {/* Standalone clean printable section (only visible during print) */}
    <div className="hidden print:block bg-white text-slate-900 p-8 sm:p-12 font-serif select-text study-notes-container leading-relaxed">
      <div className="max-w-4xl mx-auto">
        <GradePdfNotes args={[preparingFor === '8th' || preparingFor === '9th' ? '8th' : preparingFor === '12th' ? '12th' : '10th', 0, () => {}, 0, () => {}, () => {}]} />
      </div>
    </div>
  </>
);
}
