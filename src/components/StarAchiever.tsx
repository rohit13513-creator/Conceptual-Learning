import React from 'react';
import { Trophy } from 'lucide-react';

// The latest big achievement of a student, shown near the top of the public home page. As given by the teacher
// (2026-12-05): the rank is in Maths only. Add nothing here that he has not said.
export const STAR_ACHIEVER = { name: 'Khanak Johri', studentClass: 'IX', rank: 'All India Rank 1', subject: 'Maths', exam: 'TALLENTEX', marks: '76 out of 76' };

export const StarAchiever: React.FC<{ light: boolean }> = ({ light }) => (
  <div className={`relative z-10 w-fit max-w-full mx-auto rounded-2xl border-2 px-4 py-3 sm:px-6 flex items-center gap-3 sm:gap-5 text-left shadow-xl shadow-amber-500/15 ${light ? 'bg-gradient-to-br from-amber-50 via-white to-orange-50 border-amber-300' : 'bg-gradient-to-br from-amber-500/15 via-slate-900/70 to-orange-500/10 border-amber-400/50'}`}>
    <span className="shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-amber-300 to-orange-400 shadow-lg shadow-amber-500/30">
      <Trophy className="w-6 h-6 sm:w-7 sm:h-7 text-slate-950" />
    </span>
    <div>
      <p className={`text-[10px] sm:text-[11px] font-black uppercase tracking-widest ${light ? 'text-amber-700' : 'text-amber-300'}`}>Congratulations</p>
      <h2 className={`text-lg sm:text-2xl font-black tracking-tight leading-tight ${light ? 'text-slate-900' : 'text-white'}`}>{STAR_ACHIEVER.name}, Class {STAR_ACHIEVER.studentClass}</h2>
      <p className={`text-sm sm:text-lg font-black leading-snug ${light ? 'text-amber-700' : 'text-amber-400'}`}>{STAR_ACHIEVER.rank} in {STAR_ACHIEVER.subject}</p>
      <p className={`text-[11px] sm:text-xs font-semibold ${light ? 'text-slate-600' : 'text-slate-300'}`}>{STAR_ACHIEVER.exam} &middot; Full marks: {STAR_ACHIEVER.marks}</p>
    </div>
  </div>
);
