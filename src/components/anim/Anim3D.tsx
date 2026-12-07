import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Move3d, Maximize2, Minimize2 } from 'lucide-react';
import type { Controller, SceneDef, Tag } from './engine';

// A silent 3D animation with a caption that follows it. It replaces a still picture in the notes. The three.js code is loaded
// only when the first animation scrolls near the screen, so the notes open as fast as before. Drag the picture to look around.
//
// The whole player is one dark "screen" in both themes: picture, names, explanation and buttons. The names and the explanation
// have their own fixed place inside it, so they never cover the picture. Colours are written inline, because the light theme
// repaints the usual background classes white.

type Loaded = { def: SceneDef };

export const Anim3D: React.FC<{ id: string }> = ({ id }) => {
  const host = useRef<HTMLDivElement | null>(null);
  const wrap = useRef<HTMLDivElement | null>(null);
  const ctl = useRef<Controller | null>(null);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [failed, setFailed] = useState(false);
  const [near, setNear] = useState(false);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tags, setTags] = useState<Tag[]>([]);
  // full screen: the browser's own where it exists, otherwise (iPhone) the player is laid over the whole page
  const [native, setNative] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const big = native || overlay;

  useEffect(() => {
    const changed = () => setNative(!!wrap.current && document.fullscreenElement === wrap.current);
    document.addEventListener('fullscreenchange', changed);
    return () => document.removeEventListener('fullscreenchange', changed);
  }, []);
  useEffect(() => {
    if (!overlay) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOverlay(false); };
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = before; window.removeEventListener('keydown', key); };
  }, [overlay]);

  const toggleBig = () => {
    const el = wrap.current;
    if (!el) return;
    if (native) { void document.exitFullscreen(); return; }
    if (overlay) { setOverlay(false); return; }
    if (el.requestFullscreen) el.requestFullscreen().catch(() => setOverlay(true));
    else setOverlay(true);
  };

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
  const screen = def ? '#' + def.background.toString(16).padStart(6, '0') : '#0b1424';
  const btn: React.CSSProperties = { background: '#1e293b', color: '#f1f5f9' };
  const btnClass = 'shrink-0 p-2 rounded-lg cursor-pointer hover:brightness-125';
  // small by default, so that the picture and all its words are seen together without scrolling
  const frame: React.CSSProperties = big
    ? { background: screen, width: '100%', height: '100%', ...(overlay ? { position: 'fixed', inset: 0, zIndex: 100000, height: '100dvh' } : {}) }
    : { background: screen, width: '100%', maxWidth: 'max(300px, min(640px, 74vh))', marginLeft: 'auto', marginRight: 'auto', border: '1px solid #1e293b', borderRadius: 16 };

  if (failed) {
    return (
      <div className="rounded-2xl p-4 text-sm font-semibold" style={{ background: '#0b1424', border: '1px solid #1e293b' }}>
        <span style={{ color: '#cbd5e1' }}>This 3D animation could not start on this device. Read the notes above and below it; everything shown in it is also written in words.</span>
      </div>
    );
  }

  return (
    <figure ref={wrap} className="flex flex-col overflow-hidden" style={frame}>
      <div className="flex items-center justify-between gap-2 pl-3 pr-1.5 py-1.5">
        <span className="min-w-0 text-[11px] sm:text-xs font-black uppercase tracking-wider leading-tight" style={{ color: '#94a3b8' }}>{def?.title ?? '3D animation'}</span>
        <button type="button" className={btnClass + ' flex items-center gap-1.5'} style={btn} onClick={toggleBig} aria-label={big ? 'Leave full screen' : 'Full screen'}>
          {big ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          <span className="text-[11px] font-black uppercase tracking-wider" style={{ color: '#f1f5f9' }}>{big ? 'Close' : 'Full screen'}</span>
        </button>
      </div>
      <div className={big ? 'relative flex-1 min-h-0 w-full' : 'relative w-full aspect-[4/3] sm:aspect-[16/9]'} role="img" aria-label={def?.title ? `3D animation: ${def.title}` : '3D animation'}>
        <div ref={host} className="absolute inset-0 overflow-hidden" />
        {!loaded && <div className="absolute inset-0 flex items-center justify-center gap-2" style={{ color: '#67e8f9' }}><Move3d className="w-4 h-4 animate-pulse" /><span className="text-xs font-black uppercase tracking-wider" style={{ color: '#67e8f9' }}>Loading 3D animation...</span></div>}
      </div>
      {/* the names have their own strip under the picture: left, middle and right, matching the things they name */}
      {def && (
        <div className={'grid grid-cols-3 gap-1.5 px-2 py-1 content-start ' + (big ? 'min-h-[4.5rem] [@media(max-height:520px)]:min-h-[2.75rem]' : 'min-h-[5.25rem] sm:min-h-[4.25rem]')} aria-live="off">
          {[0, 1, 2].map((col) => (
            <div key={col} className="flex flex-col items-center gap-1 min-w-0">
              {tags.filter((g) => g.col === col).map((g, i) => (
                <span key={g.text + i} className={'max-w-full rounded-lg px-2 py-0.5 text-center font-extrabold leading-tight ' + (big ? 'text-sm sm:text-base [@media(max-height:520px)]:text-[11px]' : 'text-[12px]')} style={{ color: g.color, border: '1px solid ' + g.color + '55', background: '#111c33' }}>{g.text}</span>
              ))}
            </div>
          ))}
        </div>
      )}
      {def && cap && (
        <div className={'px-3 py-1.5 font-bold leading-snug text-center ' + (big ? 'text-base sm:text-lg min-h-[3.5rem] [@media(max-height:520px)]:text-xs [@media(max-height:520px)]:min-h-[2.25rem]' : 'text-[13px] min-h-[4rem]')}>
          <span className="font-black mr-1.5" style={{ color: '#67e8f9' }}>{step + 1} of {def.captions.length}.</span><span style={{ color: '#ffffff' }}>{cap.text}</span>
        </div>
      )}
      {def && (
        <div className="flex items-center gap-2 px-2 py-1.5" style={{ borderTop: '1px solid #1e293b' }}>
          <button type="button" className={btnClass} style={btn} aria-label={playing ? 'Pause' : 'Play'} onClick={() => (playing ? ctl.current?.pause() : ctl.current?.play())}>{playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}</button>
          <button type="button" className={btnClass} style={btn} aria-label="Start again" onClick={() => { ctl.current?.seek(0); ctl.current?.play(); }}><RotateCcw className="w-4 h-4" /></button>
          <input type="range" min={0} max={def.duration} step={0.05} value={t} aria-label="Move through the animation" className="flex-1 min-w-0 accent-cyan-500"
            onChange={(e) => { ctl.current?.pause(); ctl.current?.seek(Number(e.target.value)); }} />
        </div>
      )}
    </figure>
  );
};
