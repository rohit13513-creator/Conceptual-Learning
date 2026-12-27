import React, { useCallback, useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, GraduationCap, RefreshCw } from 'lucide-react';

// Admin only: the list of teacher applications. "Open" shows the full application with approve / reject.
interface Row { id: string; full_name: string; mobile: string; city: string; tick: string; score: number; status: string; created_at: string; link: string }

const TICKS: Record<string, [string, string]> = { green: ['bg-emerald-500', 'Good'], blue: ['bg-blue-500', 'Normal'], red: ['bg-rose-500', 'Weak'] };
const STATUS: Record<string, string> = { stage1_pending: 'Step 1: your approval needed', stage1_approved: 'Waiting for their ID proof', id_pending: 'ID proof received: final approval needed', approved: 'Approved', rejected: 'Not approved' };

export default function AdminTeachers({ token, isLightMode }: { token: string; isLightMode: boolean }) {
  const light = isLightMode;
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [ready, setReady] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/admin/teachers', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'The list could not be loaded.');
      setReady(d.ready); setRows(d.applications);
    } catch (e: any) { setError(e.message); }
    setBusy(false);
  }, [token]);
  useEffect(() => { load(); }, [load]);

  const waiting = (rows || []).filter((r) => r.status === 'stage1_pending' || r.status === 'id_pending').length;
  const heading = light ? 'text-slate-900' : 'text-white';
  const muted = light ? 'text-slate-600' : 'text-slate-400';

  return (
    <div className={`rounded-2xl border p-4 space-y-3 ${light ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full flex items-center gap-2 cursor-pointer text-left">
        <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
        <span className={`flex-1 text-sm font-black ${heading}`}>Teacher applications{waiting > 0 && <span className="ml-2 px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[11px]">{waiting} waiting</span>}</span>
        {open ? <ChevronUp className={`w-4 h-4 ${muted}`} /> : <ChevronDown className={`w-4 h-4 ${muted}`} />}
      </button>
      {open && (
        <div className="space-y-2">
          <button onClick={load} disabled={busy} className={`flex items-center gap-1.5 text-xs font-bold cursor-pointer ${muted}`}><RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} /> Refresh</button>
          {error && <p role="alert" className="text-xs font-bold text-rose-400">{error}</p>}
          {!ready && <p className="text-xs font-bold text-amber-500">The database script for teacher applications has not been run yet.</p>}
          {ready && rows?.length === 0 && <p className={`text-xs font-bold ${muted}`}>No applications yet.</p>}
          {(rows || []).map((r) => (
            <div key={r.id} className={`flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border p-3 ${light ? 'border-slate-200' : 'border-slate-800'}`}>
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-black text-white ${TICKS[r.tick]?.[0]}`}>✓ {TICKS[r.tick]?.[1]} {r.score}</span>
              <div className="flex-1 min-w-[160px]">
                <p className={`text-sm font-black break-words ${heading}`}>{r.full_name}</p>
                <p className={`text-[11px] font-bold ${muted}`}>{r.city} · {r.mobile} · {new Date(r.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                <p className={`text-[11px] font-bold ${r.status === 'stage1_pending' || r.status === 'id_pending' ? 'text-amber-500' : muted}`}>{STATUS[r.status]}</p>
              </div>
              <a href={r.link} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg text-xs font-black bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950">Open</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
