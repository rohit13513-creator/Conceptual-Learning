// The public Syllabus pages at /syllabus: open to everybody, no login. Loaded by main.tsx as its own
// public code file (see scripts/protect-build.mjs), so it must never import anything login-only.
import React, { useEffect, useState } from 'react';
import { ArrowLeft, ChevronRight, GraduationCap, Moon, Sun, Trophy } from 'lucide-react';
import { resolveSyllabus, SylOption } from '../data/syllabus';
import type { SylSubject } from '../data/syllabus/types';

interface Props {
  isLightMode: boolean;
  onToggleTheme: () => void;
}

const SyllabusPage: React.FC<Props> = ({ isLightMode: light, onToggleTheme }) => {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const view = resolveSyllabus(path);
  const title = view.kind === 'page' ? `${view.page.title} syllabus` : view.kind === 'menu' ? `${view.title} syllabus` : 'Syllabus';
  // index.html carries the home page's address and description, so each syllabus page sets its own;
  // otherwise search engines would treat all of them as copies of the home page.
  useEffect(() => {
    document.title = `${title} | Conceptual Learning Online`;
    const url = `https://www.conceptuallearning.online${path.replace(/\/+$/, '')}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
    document.querySelector('meta[name="description"]')?.setAttribute('content', `${title}. Free to read, from Conceptual Learning Online.`);
  }, [title, path]);

  // A real link (so it can be opened in a new tab or shared) that changes page without reloading.
  const Link: React.FC<{ to: string; className?: string; children: React.ReactNode }> = ({ to, className, children }) => (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        window.history.pushState(null, '', to);
        setPath(to);
        window.scrollTo(0, 0);
      }}
    >
      {children}
    </a>
  );

  const heading = light ? 'text-slate-900' : 'text-white';
  const muted = light ? 'text-slate-600' : 'text-slate-400';
  const card = light ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-slate-800';
  const accent = light ? 'text-cyan-700' : 'text-cyan-300';
  const body = light ? 'text-slate-800' : 'text-slate-200';
  const tile = `group flex items-center justify-between gap-3 rounded-2xl border p-4 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-500/60 ${card}`;

  const options = (items: SylOption[], cols: string) => (
    <div className={`grid gap-3 ${cols}`}>
      {items.map((o) => (
        <Link key={o.path} to={o.path} className={tile}>
          <span>
            <span className={`block text-base font-black ${heading}`}>{o.label}</span>
            <span className={`block text-xs font-semibold mt-0.5 ${muted}`}>{o.sub}</span>
          </span>
          <ChevronRight className={`w-5 h-5 shrink-0 ${accent}`} />
        </Link>
      ))}
    </div>
  );

  const subjectId = (i: number) => `subject-${i}`;
  const subjectCard = (s: SylSubject, i: number) => (
    <section key={s.name} id={subjectId(i)} className={`scroll-mt-24 rounded-2xl border p-4 sm:p-6 ${card}`}>
      <h2 className={`text-lg sm:text-xl font-black tracking-tight ${heading}`}>{s.name}</h2>
      {s.book && <p className={`text-xs font-bold mt-0.5 ${accent}`} lang={s.hindi ? 'hi' : undefined}>Book: {s.book}</p>}
      {s.note && <p className={`text-xs font-medium mt-1 ${muted}`} lang={s.hindi ? 'hi' : undefined}>{s.note}</p>}
      <div className="space-y-4 mt-3" lang={s.hindi ? 'hi' : undefined}>
        {s.sections.map((part, k) => (
          <div key={part.title || k}>
            {part.title && <h3 className={`text-sm font-black mb-1.5 ${heading}`}>{part.title}</h3>}
            {part.items && (
              <ul className={`grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm font-medium ${body}`}>
                {part.items.map((item, n) => (
                  <li key={`${n}-${item}`} className="flex gap-2">
                    <span aria-hidden className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${light ? 'bg-cyan-600' : 'bg-cyan-400'}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {part.text && <p className={`text-sm font-medium leading-relaxed ${body}`}>{part.text}</p>}
            {part.note && <p className={`text-xs font-medium italic mt-1.5 ${muted}`}>{part.note}</p>}
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className={`min-h-screen font-sans ${light ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'}`}>
      <header className={`sticky top-0 z-30 backdrop-blur-md border-b ${light ? 'bg-white/90 border-slate-200' : 'bg-[#060b14]/90 border-slate-800'}`}>
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <a href="/" className="flex items-center gap-2.5 min-w-0">
            <img src="/favicon.svg" alt="" className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl shrink-0" />
            <span className={`font-black tracking-tight leading-tight text-[14px] sm:text-2xl xl:text-3xl ${heading}`}>Conceptual Learning</span>
          </a>
          <div className="flex-1" />
          <button onClick={onToggleTheme} aria-label="Toggle light or dark mode" className={`p-2 rounded-lg cursor-pointer ${light ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-400 hover:bg-slate-800'}`}>
            {light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <a href="/" className="px-3.5 py-2 rounded-lg text-xs font-black bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 whitespace-nowrap">Home</a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6">
        {view.kind !== 'home' && (
          <nav aria-label="Where you are" className={`flex flex-wrap items-center gap-1.5 text-xs font-bold ${muted}`}>
            <ArrowLeft className="w-3.5 h-3.5" />
            {view.crumbs.map((c, i) => (
              <React.Fragment key={c.path}>
                {i > 0 && <ChevronRight className="w-3 h-3" />}
                <Link to={c.path} className={`underline underline-offset-4 ${accent}`}>{c.label}</Link>
              </React.Fragment>
            ))}
          </nav>
        )}

        {view.kind === 'home' && (
          <>
            <div className="text-center space-y-1.5">
              <h1 className={`text-3xl sm:text-4xl font-black tracking-tight ${heading}`}>Syllabus</h1>
              <p className={`text-sm font-medium ${muted}`}>School classes and entrance exams. Free for everyone, no login needed.</p>
            </div>
            <div className="space-y-3">
              <h2 className={`flex items-center gap-2 text-sm font-black uppercase tracking-widest ${accent}`}><GraduationCap className="w-4 h-4" /> School classes</h2>
              {options(view.schools, 'grid-cols-2 sm:grid-cols-4 xl:grid-cols-7')}
            </div>
            <div className="space-y-3">
              <h2 className={`flex items-center gap-2 text-sm font-black uppercase tracking-widest ${accent}`}><Trophy className="w-4 h-4" /> School entrance exams (Class 6 and Class 9)</h2>
              {options(view.entrance, 'sm:grid-cols-2 lg:grid-cols-3')}
            </div>
            <div className="space-y-3">
              <h2 className={`flex items-center gap-2 text-sm font-black uppercase tracking-widest ${accent}`}><Trophy className="w-4 h-4" /> Olympiads and competitive exams for school students</h2>
              {options(view.olympiads, 'sm:grid-cols-2 lg:grid-cols-3')}
            </div>
            <div className="space-y-3">
              <h2 className={`flex items-center gap-2 text-sm font-black uppercase tracking-widest ${accent}`}><GraduationCap className="w-4 h-4" /> After Class 12: entrance exams</h2>
              {options(view.after12, 'sm:grid-cols-2 lg:grid-cols-3')}
            </div>
          </>
        )}

        {view.kind === 'menu' && (
          <>
            <div className="space-y-1">
              <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${heading}`}>{view.title}</h1>
              <p className={`text-sm font-medium ${muted}`}>{view.hint}</p>
            </div>
            {options(view.options, view.options.length > 2 ? 'grid-cols-2 sm:grid-cols-4' : 'sm:grid-cols-2')}
          </>
        )}

        {view.kind === 'page' && (
          <>
            <div className="space-y-2">
              <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${heading}`}>{view.page.title}</h1>
              {view.page.subtitle && <p className={`text-sm font-semibold ${muted}`}>{view.page.subtitle}</p>}
            </div>
            {view.page.facts && (
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {view.page.facts.map(([k, v]) => (
                  <div key={k} className={`rounded-xl border p-3 ${card}`}>
                    <dt className={`text-[10px] font-black uppercase tracking-wider ${muted}`}>{k}</dt>
                    <dd className={`text-sm font-black mt-0.5 ${heading}`}>{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {view.page.subjects.length > 2 && (
              <div className="flex flex-wrap gap-2">
                {view.page.subjects.map((s, i) => (
                  <button key={s.name} onClick={() => document.getElementById(subjectId(i))?.scrollIntoView({ behavior: 'smooth' })} className={`px-3 py-1.5 rounded-full border text-xs font-bold cursor-pointer ${light ? 'bg-white border-slate-300 text-slate-700 hover:border-cyan-500' : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-500'}`}>
                    {s.name}
                  </button>
                ))}
              </div>
            )}
            <div className="space-y-4">{view.page.subjects.map(subjectCard)}</div>
            <div className={`rounded-2xl border p-4 space-y-1.5 text-xs font-medium ${card} ${muted}`}>
              {view.page.notes?.map((n) => <p key={n}>{n}</p>)}
              <p><span className="font-black">Source:</span> {view.page.source}</p>
            </div>
          </>
        )}

        <footer className={`pt-2 pb-4 text-center text-[11px] font-medium ${muted}`}>
          <a href="/" className={`font-bold ${accent}`}>Conceptual Learning Online</a>: Maths and Science for Classes VIII to X, online and in the classroom.
        </footer>
      </main>
    </div>
  );
};

export default SyllabusPage;
