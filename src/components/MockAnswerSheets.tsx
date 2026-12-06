import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, ArrowUp, ArrowDown, X, CheckCircle2, AlertCircle, ChevronDown, Eye } from 'lucide-react';
import { buildSheetParts, MAX_SHEET_PAGES } from '../utils/answerSheetPdf';
import { uploadWithRetry } from '../utils/uploadWithRetry';

// Answer sheets of the mock tests. A student photographs the written answers (or chooses a PDF); the browser makes the PDF and
// uploads it. The teacher opens the sheets from the same card to see where students are weak. Nothing is read or marked by the
// website, and no outside service is used.

export interface SheetStatus { uploaded: boolean; partial: boolean; parts: number; at: string | null }

const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }) : '');
const mb = (b: number) => (b / (1024 * 1024)).toFixed(1);

export function StudentAnswerSheet({ testId, token, light, status, onDone }: { testId: string; token: string; light: boolean; status?: SheetStatus; onDone: () => void }) {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const input = useRef<HTMLInputElement | null>(null);
  const heading = light ? 'text-slate-900' : 'text-white';
  const muted = light ? 'text-slate-600' : 'text-slate-400';
  const btn = 'inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide cursor-pointer transition';

  const move = (i: number, d: number) => setFiles((f) => { const a = [...f]; const j = i + d; if (j < 0 || j >= a.length) return f; [a[i], a[j]] = [a[j], a[i]]; return a; });

  const send = async () => {
    if (!files.length || busy) return;
    setBusy(true); setError(''); setNote('Preparing your pages...');
    try {
      const parts = await buildSheetParts(files, setNote);
      for (let i = 0; i < parts.length; i++) {
        const form = new FormData();
        form.append('testId', testId);
        form.append('part', String(i + 1));
        form.append('parts', String(parts.length));
        form.append('file', parts[i]);
        setNote(parts.length > 1 ? `Uploading part ${i + 1} of ${parts.length}...` : 'Uploading...');
        const r = await uploadWithRetry({ url: '/api/mock-answer-sheet', token, formData: form, onProgress: (f) => setNote(`${parts.length > 1 ? `Uploading part ${i + 1} of ${parts.length}` : 'Uploading'}: ${Math.round(f * 100)}%`) });
        if (!r.ok) throw new Error(r.data?.error || 'Could not upload your answer sheet. Please try again.');
      }
      setFiles([]); setNote(''); onDone();
    } catch (e: any) {
      setError(e?.message || 'Could not upload your answer sheet. Please try again.'); setNote('');
    } finally { setBusy(false); }
  };

  return (
    <div className={`rounded-xl border p-3.5 space-y-3 ${light ? 'bg-white border-slate-200' : 'bg-slate-900/70 border-slate-800'}`}>
      <div className="flex items-center gap-2"><UploadCloud className="w-4 h-4 text-cyan-400" /><p className={`text-sm font-black uppercase tracking-wider ${heading}`}>Upload your checked answer sheet</p></div>
      <p className={`text-xs font-semibold ${muted}`}>When your answer sheet has been checked and returned, take a clear photo of every page, or choose a PDF. Photos and PDF both work. Everything is joined into one PDF, named with the test and your name, and kept for your teacher, who uses the checked sheets to see where each student makes mistakes and to plan revision classes.</p>
      {status?.uploaded && (
        <div className={`flex items-start gap-2 rounded-lg px-3 py-2.5 text-xs font-bold ${light ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25'}`}>
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-px" /><span>Uploaded on {when(status.at)}. To change it, choose your pages again and upload; the new sheet replaces this one.</span>
        </div>
      )}
      {status?.partial && !status.uploaded && (
        <div className={`flex items-start gap-2 rounded-lg px-3 py-2.5 text-xs font-bold ${light ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-amber-500/10 text-amber-300 border border-amber-500/25'}`}>
          <AlertCircle className="w-4 h-4 shrink-0 mt-px" /><span>Your last upload did not finish. Please upload your answer sheet again.</span>
        </div>
      )}
      <input ref={input} type="file" accept="image/*,application/pdf" multiple className="hidden"
        onChange={(e) => { const picked = Array.from(e.target.files || []); setFiles((f) => [...f, ...picked]); setError(''); if (input.current) input.current.value = ''; }} />
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={busy} onClick={() => input.current?.click()} className={`${btn} ${light ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'} disabled:opacity-50`}>
          <FileText className="w-3.5 h-3.5" /> {files.length ? 'Add more pages' : 'Choose photos or PDF'}
        </button>
        {files.length > 0 && <button type="button" disabled={busy} onClick={send} className={`${btn} bg-[#22d3ee] text-slate-950 hover:bg-cyan-300 disabled:opacity-60`}><UploadCloud className="w-3.5 h-3.5" /> {busy ? 'Please wait...' : 'Make PDF and upload'}</button>}
      </div>
      {files.length > 0 && (
        <ol className="space-y-1.5">
          {files.map((f, i) => (
            <li key={i} className={`flex items-center gap-2 text-xs font-semibold rounded-lg px-2.5 py-1.5 ${light ? 'bg-slate-100 text-slate-800' : 'bg-slate-800/70 text-slate-200'}`}>
              <span className="shrink-0 font-black w-5">{i + 1}.</span>
              <span className="min-w-0 flex-1 truncate">{f.name} <span className={muted}>({mb(f.size)} MB)</span></span>
              <button type="button" disabled={busy} onClick={() => move(i, -1)} aria-label="Move up" className="p-1 disabled:opacity-40"><ArrowUp className="w-3.5 h-3.5" /></button>
              <button type="button" disabled={busy} onClick={() => move(i, 1)} aria-label="Move down" className="p-1 disabled:opacity-40"><ArrowDown className="w-3.5 h-3.5" /></button>
              <button type="button" disabled={busy} onClick={() => setFiles((a) => a.filter((_, k) => k !== i))} aria-label="Remove" className="p-1 disabled:opacity-40"><X className="w-3.5 h-3.5" /></button>
            </li>
          ))}
          <li className={`text-[11px] font-semibold ${muted}`}>Pages go into the PDF in this order. Up to {MAX_SHEET_PAGES} pages.</li>
        </ol>
      )}
      {note && <p className={`text-xs font-bold ${light ? 'text-cyan-700' : 'text-cyan-300'}`}>{note}</p>}
      {error && <p className="text-xs font-bold text-red-500">{error}</p>}
    </div>
  );
}

interface ListResponse { uploaded: { ref: string; name: string; file?: string; parts: number; complete: boolean; at: string | null; kb: number }[]; missing: string[] }

export function AdminAnswerSheets({ testId, token, light }: { testId: string; token: string; light: boolean }) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<ListResponse | null>(null);
  const [error, setError] = useState('');
  const heading = light ? 'text-slate-900' : 'text-white';
  const muted = light ? 'text-slate-600' : 'text-slate-400';

  const load = async () => {
    setError('');
    try {
      const r = await fetch(`/api/admin/mock-answer-sheets?testId=${encodeURIComponent(testId)}`, { headers: { Authorization: `Bearer ${token}` } });
      const d = await r.json();
      if (!r.ok) throw new Error(d?.error || 'Could not load the answer sheets.');
      setData(d);
    } catch (e: any) { setError(e?.message || 'Could not load the answer sheets.'); }
  };
  const toggle = () => { const next = !open; setOpen(next); if (next) load(); };
  const openPart = async (ref: string, part: number) => {
    const w = window.open('', '_blank'); // opened first so the browser does not block it
    try {
      const r = await fetch(`/api/admin/mock-answer-sheet-url?testId=${encodeURIComponent(testId)}&ref=${encodeURIComponent(ref)}&part=${part}`, { headers: { Authorization: `Bearer ${token}` } });
      const d = await r.json();
      if (!r.ok || !d.url) throw new Error(d?.error || 'Could not open this sheet.');
      if (w) w.location.href = d.url; else window.location.href = d.url;
    } catch (e: any) { w?.close(); setError(e?.message || 'Could not open this sheet.'); }
  };

  return (
    <div className="space-y-3">
      <button type="button" aria-expanded={open} onClick={toggle} className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer transition ${light ? 'bg-cyan-100 text-cyan-900 hover:bg-cyan-200' : 'bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25'}`}>
        <span className="inline-flex items-center gap-2"><UploadCloud className="w-4 h-4" /> Answer sheets of students (teacher only)</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className={`rounded-xl border p-3.5 space-y-3 ${light ? 'bg-white border-slate-200' : 'bg-slate-900/70 border-slate-800'}`}>
          {error && <p className="text-xs font-bold text-red-500">{error}</p>}
          {!data && !error && <p className={`text-xs font-semibold ${muted}`}>Loading...</p>}
          {data && (
            <>
              <p className={`text-xs font-black uppercase tracking-wider ${heading}`}>Uploaded ({data.uploaded.length})</p>
              {data.uploaded.length === 0 && <p className={`text-xs font-semibold ${muted}`}>No answer sheet has been uploaded for this test yet.</p>}
              <div className="space-y-2">
                {data.uploaded.map((u) => (
                  <div key={u.ref} className={`flex flex-wrap items-center gap-2 rounded-lg px-3 py-2 ${light ? 'bg-slate-100' : 'bg-slate-800/70'}`}>
                    <div className="min-w-0 flex-1">
                      <p className={`text-sm font-black ${heading}`}>{u.name}</p>
                      <p className={`text-[11px] font-semibold ${muted}`}>{u.file ? u.file.replace(/_part-\d+-of-\d+\.pdf$/, '.pdf') + ' · ' : ''}{when(u.at)} · {mb(u.kb * 1024)} MB{u.complete ? '' : ' · incomplete upload'}</p>
                    </div>
                    {Array.from({ length: u.parts }, (_, i) => i + 1).map((p) => (
                      <button key={p} type="button" onClick={() => openPart(u.ref, p)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-wide cursor-pointer bg-[#22d3ee] text-slate-950 hover:bg-cyan-300">
                        <Eye className="w-3.5 h-3.5" /> {u.parts > 1 ? `Part ${p}` : 'Open PDF'}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
              {data.missing.length > 0 && <p className={`text-xs font-semibold ${muted}`}><b className={heading}>Not uploaded yet ({data.missing.length}): </b>{data.missing.join(', ')}</p>}
            </>
          )}
        </div>
      )}
    </div>
  );
}
