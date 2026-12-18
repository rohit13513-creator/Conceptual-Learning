import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Maximize2, Minimize2 } from 'lucide-react';
import { MATH_SCENES, VIEW } from './mathScenes';
import { mt } from '../MathText';

// A silent moving picture for a maths idea, drawn as lines (no 3D). It has the same manners as the science player: it starts
// when it comes near the screen, has play, pause, a slider and full screen, and keeps every word below the picture, never
// on it. The player is one dark screen in both themes, so colours are written inline.

const up = (s: string) => mt(s, (piece, key) => piece.split(/\^\{([^{}]*)\}/).map((x, i) => (i % 2 ? <sup key={key + i}>{x}</sup> : <React.Fragment key={key + i}>{x}</React.Fragment>)));

export const MathAnim: React.FC<{ id: string }> = ({ id }) => {
  const scene = MATH_SCENES[id];
  const wrap = useRef<HTMLDivElement | null>(null);
  const [t, setT] = useState(0); // how far through one round, 0 to 1
  const [playing, setPlaying] = useState(() => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const [near, setNear] = useState(false);
  const [native, setNative] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const big = native || overlay;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => setNear(!!es[0]?.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!scene || !playing || !near) return;
    let frame = 0, last = performance.now();
    const step = (now: number) => {
      const gone = Math.min(100, now - last) / 1000;
      last = now;
      setT((v) => (v + gone / scene.seconds) % 1);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [scene, playing, near]);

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

  if (!scene) return null;
  const toggleBig = () => {
    const el = wrap.current;
    if (!el) return;
    if (native) { void document.exitFullscreen(); return; }
    if (overlay) { setOverlay(false); return; }
    if (el.requestFullscreen) el.requestFullscreen().catch(() => setOverlay(true));
    else setOverlay(true);
  };
  const frameNow = scene.frame(t);
  const btn: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 10px', borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#e2e8f0', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' };
  const box: React.CSSProperties = overlay
    ? { position: 'fixed', inset: 0, zIndex: 1000, borderRadius: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#020617', padding: 10 }
    : { maxWidth: big ? undefined : 560, margin: '0 auto', borderRadius: 14, border: '1px solid #1e293b', background: '#020617', padding: 10, display: big ? 'flex' : 'block', flexDirection: 'column', justifyContent: 'center' };

  return (
    <div ref={wrap} data-anim={id} style={box}>
      <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} role="img" aria-label={scene.title} style={{ display: 'block', width: '100%', maxHeight: big ? '70vh' : undefined, borderRadius: 10, background: '#f8fafc' }}>
        {frameNow.picture}
      </svg>
      <div style={{ minHeight: 30, textAlign: 'center', fontSize: big ? 20 : 15, fontWeight: 800, color: frameNow.good ? '#4ade80' : '#fbbf24', padding: '8px 4px 2px', fontFamily: 'Inter, Arial, sans-serif' }}>
        <span style={{ color: 'inherit' }}>{up(frameNow.readout)}</span>
      </div>
      <p style={{ minHeight: 40, textAlign: 'center', fontSize: big ? 17 : 13.5, fontWeight: 600, lineHeight: 1.45, color: '#e2e8f0', margin: '2px auto 8px', maxWidth: 720 }}>
        <span style={{ color: '#e2e8f0' }}>{up(frameNow.caption)}</span>
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <button type="button" style={btn} onClick={() => setPlaying((p) => !p)}>{playing ? <Pause size={14} /> : <Play size={14} />}{playing ? 'Pause' : 'Play'}</button>
        <button type="button" style={btn} onClick={() => { setT(0); setPlaying(true); }}><RotateCcw size={14} />Restart</button>
        <input type="range" min={0} max={1000} value={Math.round(t * 1000)} aria-label="Move through the animation"
          onChange={(e) => { setPlaying(false); setT(Number(e.target.value) / 1000); }} style={{ flex: '1 1 140px', maxWidth: 260, accentColor: '#22c55e' }} />
        <button type="button" style={btn} onClick={toggleBig}>{big ? <Minimize2 size={14} /> : <Maximize2 size={14} />}{big ? 'Small' : 'Full screen'}</button>
      </div>
    </div>
  );
};
