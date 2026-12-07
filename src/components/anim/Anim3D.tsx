import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Move3d } from 'lucide-react';
import type { Controller, SceneDef, Tag } from './engine';

// A silent 3D animation with a caption that follows it. It replaces a still picture in the notes. The three.js code is loaded
// only when the first animation scrolls near the screen, so the notes open as fast as before. Drag the picture to look around.

type Loaded = { def: SceneDef };

export const Anim3D: React.FC<{ id: string; light?: boolean }> = ({ id, light = false }) => {
  const host = useRef<HTMLDivElement | null>(null);
  const wrap = useRef<HTMLDivElement | null>(null);
  const ctl = useRef<Controller | null>(null);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [failed, setFailed] = useState(false);
  const [near, setNear] = useState(false);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tags, setTags] = useState<Tag[]>([]);

  // wake up only when the box is close to the screen
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => { if (es[0]?.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near || !host.current) return;
    let dead = false;
    (async () => {
      try {
        const [eng, sc] = await Promise.all([import('./engine'), import('./scenes')]);
        const def = sc.SCENES[id];
        if (dead || !host.current) return;
        if (!def) { setFailed(true); return; }
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        ctl.current = eng.mountScene(host.current, def, (time, p, now) => { setT(time); setPlaying(p); setTags(now); }, !!reduce);
        setLoaded({ def });
      } catch (e) {
        console.error('3D animation could not start:', (e as Error)?.message);
        setFailed(true);
      }
    })();
    return () => { dead = true; ctl.current?.dispose(); ctl.current = null; };
  }, [near, id]);

  const def = loaded?.def;
  const cap = def?.captions.find((c) => t >= c.from && t < c.to) ?? def?.captions[0];
  const step = def ? Math.max(0, def.captions.findIndex((c) => c === cap)) : 0;
  const box = light ? 'bg-white border-slate-200' : 'bg-slate-950 border-slate-800';
  const btn = `p-2 rounded-lg cursor-pointer transition ${light ? 'bg-slate-100 text-slate-800 hover:bg-slate-200' : 'bg-slate-800 text-slate-100 hover:bg-slate-700'}`;

  if (failed) {
    return (
      <div className={`rounded-2xl border p-4 text-sm font-semibold ${box} ${light ? 'text-slate-700' : 'text-slate-300'}`}>
        This 3D animation could not start on this device. Read the notes above and below it; everything shown in it is also written in words.
      </div>
    );
  }

  return (
    <figure ref={wrap} className={`rounded-2xl border overflow-hidden ${box}`}>
      <div className="relative w-full bg-slate-900" role="img" aria-label={def?.title ? `3D animation: ${def.title}` : '3D animation'}>
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/9]">
          <div ref={host} className="absolute inset-0 rounded-t-2xl overflow-hidden" />
          {!loaded && <div className="absolute inset-0 flex items-center justify-center text-xs font-black uppercase tracking-wider text-cyan-300 bg-slate-950"><Move3d className="w-4 h-4 mr-2 animate-pulse" /> Loading 3D animation...</div>}
        </div>
      </div>
      {/* every word sits below the picture, never on it: first the names, then the sentence that explains this step */}
      {def && (
        <div className="grid grid-cols-3 gap-1.5 px-2 pt-2 pb-1 bg-slate-950 content-start min-h-[7.5rem] sm:min-h-[5.75rem]" aria-live="off">
          {[0, 1, 2].map((col) => (
            <div key={col} className="flex flex-col items-center gap-1 min-w-0">
              {tags.filter((g) => g.col === col).map((g, i) => (
                <span key={g.text + i} className="max-w-full rounded-lg border px-2 py-1 text-center text-[12px] sm:text-[13px] font-extrabold leading-tight" style={{ color: g.color, borderColor: g.color + '55', background: '#111c33' }}>{g.text}</span>
              ))}
            </div>
          ))}
        </div>
      )}
      {def && cap && (
        <div className="bg-slate-950 px-3 py-2 text-[13px] sm:text-sm font-bold leading-snug min-h-[3.2rem] border-t border-slate-800" style={{ color: '#ffffff' }}>
          <span className="font-black mr-1.5" style={{ color: '#67e8f9' }}>{step + 1} of {def.captions.length}.</span>{cap.text}
        </div>
      )}
      {def && (
        <div className={`flex items-center gap-2 px-3 py-2 ${light ? 'bg-slate-50' : 'bg-slate-900'}`}>
          <button type="button" className={btn} aria-label={playing ? 'Pause' : 'Play'} onClick={() => (playing ? ctl.current?.pause() : ctl.current?.play())}>{playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}</button>
          <button type="button" className={btn} aria-label="Start again" onClick={() => { ctl.current?.seek(0); ctl.current?.play(); }}><RotateCcw className="w-4 h-4" /></button>
          <input type="range" min={0} max={def.duration} step={0.05} value={t} aria-label="Move through the animation" className="flex-1 accent-cyan-500"
            onChange={(e) => { ctl.current?.pause(); ctl.current?.seek(Number(e.target.value)); }} />
          <span className={`hidden sm:inline-flex items-center gap-1 text-[11px] font-bold ${light ? 'text-slate-500' : 'text-slate-400'}`}><Move3d className="w-3.5 h-3.5" /> Drag to look around</span>
        </div>
      )}
      {def && <figcaption style={{ color: light ? '#475569' : '#94a3b8' }} className={`px-3 pb-2.5 text-xs font-black uppercase tracking-wider ${light ? 'bg-slate-50' : 'bg-slate-900'}`}>{def.title}</figcaption>}
    </figure>
  );
};
