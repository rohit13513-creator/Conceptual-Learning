import React, { useState } from "react";
import { BookOpen, ChevronLeft, ClipboardCheck, ListChecks, Shield } from "lucide-react";
import { LearnCarbon10 } from "./LearnCarbon10";
import { Quiz } from "./Quiz";
import { mt } from "./MathText";
import { DIAGRAMS } from "../data/carbonDiagrams";
import { SK_DIAGRAMS } from "../data/sainik/diagrams";
import { SAINIK_TOPICS, type SainikPart, type SainikTopicKey } from "../data/sainik/topics";
import { SK_ROMAN } from "../data/sainik/romanNotes";
import { SK_TEMP } from "../data/sainik/tempNotes";
import { SK_UNITS } from "../data/sainik/unitsNotes";
import { SK_ANGLES } from "../data/sainik/anglesNotes";
import { SK_PRIMES } from "../data/sainik/primesNotes";
import { SK_ROMAN_SET } from "../data/sainik/romanBank";
import { SK_TEMP_SET } from "../data/sainik/tempBank";
import { SK_UNITS_SET } from "../data/sainik/unitsBank";
import { SK_ANGLES_SET } from "../data/sainik/anglesBank";
import { SK_PRIMES_SET } from "../data/sainik/primesBank";
import type { QuizQuestion } from "../types-custom";
import type { CTopic } from "../data/carbonNotesTypes";
import type { TopicSet } from "../data/sainik/gen";

// The Sainik School / RMS (Class VI entrance) course: Mathematics, with notes, question bank and self assessment
// for every topic.

Object.assign(DIAGRAMS, SK_DIAGRAMS);

const DATA: Record<SainikTopicKey, { notes: CTopic[]; set: TopicSet }> = {
  roman: { notes: SK_ROMAN, set: SK_ROMAN_SET },
  temp: { notes: SK_TEMP, set: SK_TEMP_SET },
  units: { notes: SK_UNITS, set: SK_UNITS_SET },
  angles: { notes: SK_ANGLES, set: SK_ANGLES_SET },
  primes: { notes: SK_PRIMES, set: SK_PRIMES_SET },
};

const LEVELS = ["Easy", "Medium", "Hard"];

const Bank: React.FC<{ title: string; list: QuizQuestion[]; light: boolean }> = ({ title, list, light }) => {
  const [level, setLevel] = useState(0);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const shown = list.slice(level * 50, level * 50 + 50);
  const tried = shown.filter((q) => picked[q.id] !== undefined);
  const right = tried.filter((q) => picked[q.id] === q.correctAnswer).length;
  const card = light ? "bg-white border-slate-200 text-slate-800" : "bg-[#0d1424] border-slate-800 text-slate-100";

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className={`text-xl font-black ${light ? "text-slate-900" : "text-white"}`}>{title}: Question Bank</h2>
        <p className={`text-sm font-semibold ${light ? "text-slate-600" : "text-slate-400"}`}>150 questions, from easy to hard. Tap an answer to check it.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {LEVELS.map((name, i) => (
          <button key={name} type="button" onClick={() => setLevel(i)} className={`px-4 py-2 rounded-xl border text-sm font-black cursor-pointer ${level === i ? "bg-emerald-600 border-emerald-600 text-white" : card}`}>
            {name} ({i * 50 + 1} to {i * 50 + 50})
          </button>
        ))}
      </div>
      <p className={`text-sm font-black ${light ? "text-slate-700" : "text-slate-300"}`}>Tried {tried.length} of {shown.length}. Correct {right}.</p>
      {shown.map((q) => {
        const chosen = picked[q.id];
        return (
          <div key={q.id} className={`rounded-2xl border p-4 space-y-3 ${card}`}>
            <p className="text-[15px] font-bold leading-relaxed">{q.id}. {mt(q.question)}</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.options.map((o, i) => {
                const state = chosen === undefined ? (light ? "border-slate-300 hover:bg-slate-50" : "border-slate-700 hover:bg-slate-800")
                  : i === q.correctAnswer ? "border-emerald-500 bg-emerald-500/20"
                    : i === chosen ? "border-red-500 bg-red-500/20" : light ? "border-slate-200" : "border-slate-800";
                return (
                  <button key={i} type="button" disabled={chosen !== undefined} onClick={() => setPicked({ ...picked, [q.id]: i })} className={`text-left rounded-xl border px-3 py-2 text-sm font-semibold ${chosen === undefined ? "cursor-pointer" : ""} ${state}`}>
                    ({"abcd"[i]}) {mt(o)}
                  </button>
                );
              })}
            </div>
            {chosen !== undefined && (
              <div className={`rounded-xl border px-3 py-2 text-sm font-semibold leading-relaxed ${light ? "border-slate-200 bg-slate-50" : "border-slate-700 bg-slate-900"}`}>
                <b className={chosen === q.correctAnswer ? "text-emerald-500" : "text-red-500"}>{chosen === q.correctAnswer ? "Correct. " : "Not correct. "}</b>
                {mt(q.explanation || "")}
              </div>
            )}
          </div>
        );
      })}
      {level < 2 && <button type="button" onClick={() => { setLevel(level + 1); document.getElementById("sainik-scroll")?.scrollTo({ top: 0 }); }} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-black cursor-pointer">Next: {LEVELS[level + 1]} questions</button>}
    </div>
  );
};

export function SainikHub({ isLightMode = false, start, onBack }: { isLightMode?: boolean; start?: { topic: SainikTopicKey; part: SainikPart } | null; onBack: () => void }) {
  const [open, setOpen] = useState<{ topic: SainikTopicKey; part: SainikPart } | null>(start ?? null);
  const topic = open && SAINIK_TOPICS.find((t) => t.key === open.topic)!;
  const go = (next: { topic: SainikTopicKey; part: SainikPart } | null) => { setOpen(next); document.getElementById("sainik-scroll")?.scrollTo({ top: 0 }); };
  const small = `inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-[13px] font-black cursor-pointer ${isLightMode ? "bg-white border-slate-300 text-slate-700" : "bg-slate-900 border-slate-700 text-slate-200"}`;

  if (open && topic && open.part === "notes") {
    return (
      <div key={topic.key} className="flex-1 flex flex-col overflow-hidden h-full">
        <div className={`shrink-0 px-3 py-2 border-b ${isLightMode ? "bg-white border-slate-200" : "bg-[#0d1424] border-slate-800"}`}>
          <button type="button" onClick={() => go(null)} className={small}><ChevronLeft className="w-3.5 h-3.5" />All maths topics</button>
        </div>
        <LearnCarbon10
          isLightMode={isLightMode}
          custom={{ topics: DATA[topic.key].notes, title: topic.title, mapId: `sk_map_${topic.key}`, pdfUrl: `/download/downloads/${topic.pdf}`, pdfName: topic.pdf }}
          completeLabel="Go to Question Bank"
          onCompleteNotes={() => go({ topic: topic.key, part: "bank" })}
          onBack={() => go(null)}
        />
      </div>
    );
  }

  return (
    <div id="sainik-scroll" className={`flex-1 overflow-y-auto h-full px-4 py-6 md:px-8 ${isLightMode ? "bg-slate-50" : "bg-[#060b14]"}`}>
      <div className="max-w-3xl mx-auto w-full space-y-4 pb-12">
        <button type="button" onClick={() => (open ? go(null) : onBack())} className={small}><ChevronLeft className="w-3.5 h-3.5" />{open ? "All maths topics" : "Home"}</button>

        {open && topic && open.part === "bank" && <Bank key={topic.key} title={topic.title} list={DATA[topic.key].set.bank} light={isLightMode} />}

        {open && topic && open.part === "self" && (
          <Quiz
            key={topic.key}
            isLightMode={isLightMode}
            customQuestions={DATA[topic.key].set.self}
            subjectTitle={`${topic.title}: Self Assessment`}
            subjectSubtitle="50 questions, 60 minutes"
            durationSeconds={3600}
          />
        )}

        {!open && (
          <>
            <div className="rounded-2xl p-5 bg-gradient-to-br from-emerald-700 to-teal-600 text-white space-y-1">
              <p className="flex items-center gap-2 text-[12px] font-black uppercase tracking-widest"><Shield className="w-4 h-4" />Class 6 entrance preparation</p>
              <h2 className="text-2xl font-black">Sainik School and RMS</h2>
              <p className="text-sm font-semibold">Mathematics: notes, question bank and self assessment for every topic.</p>
            </div>
            {SAINIK_TOPICS.map((t, i) => (
              <div key={t.key} className={`rounded-2xl border p-4 space-y-3 ${isLightMode ? "bg-white border-slate-200" : "bg-[#0d1424] border-slate-800"}`}>
                <h3 className={`text-base font-black ${isLightMode ? "text-slate-900" : "text-white"}`}>{i + 1}. {t.title}</h3>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => go({ topic: t.key, part: "notes" })} className={small}><BookOpen className="w-3.5 h-3.5" />View Notes</button>
                  <button type="button" onClick={() => go({ topic: t.key, part: "bank" })} className={small}><ListChecks className="w-3.5 h-3.5" />Question Bank</button>
                  <button type="button" onClick={() => go({ topic: t.key, part: "self" })} className={small}><ClipboardCheck className="w-3.5 h-3.5" />Self Assessment</button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
