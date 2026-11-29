import React, { useCallback, useEffect, useState } from 'react';
import { ClipboardList, ChevronDown, ChevronUp, RefreshCw, Save, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { resultFromSheet, sheetProblems, percentOf, MAX_REMARK } from '../../mockResults';
import type { SheetRow } from '../../mockResults';

// Teacher only: "Enter Mock Test Marks". Choose a test, type each Class X student's marks, Save (private) or Publish (students see it).
// Ranks, percentages, the top three and the class average are worked out by the site.
interface TestInfo { id: string; number: number; title: string; date: string; maxMarks: number }
interface Sheet { test: TestInfo; rows: SheetRow[]; published: boolean; readOnly: boolean; draftSavedAt: string | null; sameName: string[] }
type Edit = { marks: string; absent: boolean; remark: string };

const when = (iso: string) => new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
const day = (iso: string) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });

export default function AdminMockMarks({ token, isLightMode }: { token: string; isLightMode: boolean }) {
  const light = isLightMode;
  const [open, setOpen] = useState(false);
  const [tests, setTests] = useState<TestInfo[]>([]);
  const [testId, setTestId] = useState('');
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [edits, setEdits] = useState<Record<string, Edit>>({});
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [preview, setPreview] = useState<ReturnType<typeof resultFromSheet>['result'] | null>(null);

  const call = useCallback(async (url: string, body?: unknown) => {
    const r = await fetch(url, body === undefined
      ? { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' }
      : { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || 'Something went wrong. Please try again.');
    return d;
  }, [token]);

  const loadSheet = useCallback(async (id: string) => {
    setBusy(true); setSheet(null); setPreview(null);
    try {
      const d: Sheet = await call(`/api/admin/mock-marks?testId=${encodeURIComponent(id)}`);
      setSheet(d); setDirty(false);
      setEdits(Object.fromEntries(d.rows.map((r) => [r.key, { marks: r.marks === null ? '' : String(r.marks), absent: r.absent, remark: r.remark }])));
    } catch (e: any) { setMessage({ ok: false, text: e.message }); }
    setBusy(false);
  }, [call]);

  // the tests are listed when the box is first opened; the latest test already held is chosen
  useEffect(() => {
    if (!open || tests.length) return;
    call('/api/admin/mock-marks').then((d) => {
      const list: TestInfo[] = d.tests || [];
      setTests(list);
      const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
      const held = list.filter((t) => t.date <= today).sort((a, b) => b.date.localeCompare(a.date))[0] || list[0];
      if (held) { setTestId(held.id); loadSheet(held.id); }
    }).catch((e) => setMessage({ ok: false, text: e.message }));
  }, [open, tests.length, call, loadSheet]);

  const choose = (id: string) => {
    if (dirty && !window.confirm('You have changes that are not saved. Leave them?')) return;
    setMessage(null); setTestId(id); loadSheet(id);
  };
  const change = (key: string, patch: Partial<Edit>) => { setDirty(true); setMessage(null); setEdits((e) => ({ ...e, [key]: { ...e[key], ...patch } })); };

  const currentRows = (): SheetRow[] => (sheet?.rows || []).map((r) => {
    const e = edits[r.key];
    const text = (e?.marks || '').trim();
    return { ...r, marks: text === '' ? null : Number(text), absent: !!e?.absent, remark: (e?.remark || '').trim() };
  });
  const entries = (rows: SheetRow[]) => rows.map((r) => ({ key: r.key, marks: r.marks, absent: r.absent, remark: r.remark }));

  const save = async () => {
    if (!sheet) return;
    const rows = currentRows();
    const bad = sheetProblems(rows, sheet.test.maxMarks);
    if (bad.length) return setMessage({ ok: false, text: bad.slice(0, 6).join(' ') });
    setBusy(true); setMessage(null);
    try {
      const d = await call('/api/admin/mock-marks', { testId: sheet.test.id, entries: entries(rows), publish: false });
      setSheet({ ...sheet, draftSavedAt: d.draftSavedAt }); setDirty(false);
      setMessage({ ok: true, text: 'Saved. Students cannot see these changes until you press Publish.' });
    } catch (e: any) { setMessage({ ok: false, text: e.message }); }
    setBusy(false);
  };

  const askPublish = () => {
    if (!sheet) return;
    const { result, problems } = resultFromSheet(sheet.test.id, sheet.test.maxMarks, undefined, currentRows());
    if (problems.length) return setMessage({ ok: false, text: problems.slice(0, 6).join(' ') });
    setMessage(null); setPreview(result);
  };
  const publish = async () => {
    if (!sheet) return;
    const id = sheet.test.id;
    setBusy(true);
    try {
      const d = await call('/api/admin/mock-marks', { testId: id, entries: entries(currentRows()), publish: true });
      setPreview(null);
      await loadSheet(id);
      setMessage({ ok: true, text: `Published. ${d.appeared} students are in the result; it shows on the site within a minute.` });
    } catch (e: any) { setPreview(null); setMessage({ ok: false, text: e.message }); }
    setBusy(false);
  };

  const rows = sheet ? currentRows() : [];
  const entered = rows.filter((r) => r.marks !== null).length;
  const absent = rows.filter((r) => r.absent).length;
  const blank = rows.length - entered - absent;
  const muted = light ? 'text-slate-600' : 'text-slate-400';
  const heading = light ? 'text-slate-900' : 'text-white';
  const inputCls = `border rounded-lg py-1.5 px-2.5 text-sm focus:outline-none focus:border-amber-500 disabled:opacity-50 ${light ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-700 text-slate-100'}`;
  const plainBtn = `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide cursor-pointer border disabled:opacity-50 ${light ? 'border-slate-300 text-slate-700 hover:bg-slate-50' : 'border-slate-700 text-slate-200 hover:bg-slate-800'}`;
  const goBtn = 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide cursor-pointer bg-amber-400 text-slate-950 hover:bg-amber-300 disabled:opacity-50';

  return (
    <div className={`border rounded-2xl p-5 shadow-lg ${light ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'}`}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-3 cursor-pointer text-left">
        <span className="text-sm font-black flex items-center gap-1.5 uppercase font-mono tracking-widest text-amber-400"><ClipboardList className="w-4 h-4" /> Enter Mock Test Marks</span>
        {open ? <ChevronUp className="w-4 h-4 text-amber-400" /> : <ChevronDown className="w-4 h-4 text-amber-400" />}
      </button>

      {open && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <select aria-label="Choose the test" value={testId} onChange={(e) => choose(e.target.value)} className={`${inputCls} font-bold max-w-full`}>
              {!tests.length && <option value="">Loading tests...</option>}
              {tests.map((t) => <option key={t.id} value={t.id}>Test {t.number}: {t.title} ({day(t.date)}, {t.maxMarks} marks)</option>)}
            </select>
            <button type="button" onClick={() => testId && choose(testId)} disabled={busy || !testId} className={plainBtn}><RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} /> Reload</button>
          </div>

          {message && (
            <div role="status" className={`flex items-start gap-2 rounded-lg px-3 py-2.5 text-xs font-bold border ${message.ok ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/25' : 'text-red-500 bg-red-500/10 border-red-500/25'}`}>
              {message.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}<span>{message.text}</span>
            </div>
          )}
          {busy && !sheet && <p className={`text-xs font-semibold ${muted}`}>Loading the student list...</p>}

          {sheet && (
            <>
              {sheet.readOnly
                ? <p className={`text-xs font-semibold ${muted}`}>This published result records correct and wrong answers, so it cannot be changed here.</p>
                : <p className={`text-xs font-semibold ${muted}`}>{sheet.published ? 'This result is published. Change any marks and press Publish to update it.' : 'This result is not published yet.'}{sheet.draftSavedAt ? ` Saved changes from ${when(sheet.draftSavedAt)} are shown; press Publish to let students see them.` : ''} A blank box with no Absent tick shows that student "result not available yet".</p>}
              {sheet.sameName.length > 0 && <p className="text-xs font-bold text-red-500">Two accounts have the same name: {sheet.sameName.join(', ')}. Change one before saving.</p>}
              <p className={`text-xs font-bold ${heading}`}>{rows.length} students: {entered} with marks, {absent} absent, {blank} blank</p>

              <div className="space-y-2">
                {sheet.rows.map((r, i) => {
                  const e = edits[r.key] || { marks: '', absent: false, remark: '' };
                  return (
                    <div key={r.key} className={`rounded-xl border p-2.5 flex flex-wrap items-center gap-2 ${light ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/60 border-slate-800'}`}>
                      <p className={`text-sm font-bold w-full sm:w-52 ${heading}`}><span className={`inline-block w-6 text-xs ${muted}`}>{i + 1}.</span>{r.name}{!r.onList && <span className={`block ml-6 text-[10px] font-semibold ${muted}`}>not on the current student list</span>}</p>
                      <label className={`flex items-center gap-1.5 text-xs font-bold ${muted}`}>
                        <input type="number" inputMode="decimal" min={0} max={sheet.test.maxMarks} step="0.5" aria-label={`Marks of ${r.name}`} value={e.marks} disabled={sheet.readOnly}
                          onWheel={(ev) => (ev.target as HTMLInputElement).blur()}
                          onChange={(ev) => change(r.key, { marks: ev.target.value, ...(ev.target.value !== '' ? { absent: false } : {}) })} className={`${inputCls} w-24 font-black`} />
                        / {sheet.test.maxMarks}
                      </label>
                      <label className={`flex items-center gap-1.5 text-xs font-bold cursor-pointer ${muted}`}>
                        <input type="checkbox" aria-label={`${r.name} was absent`} checked={e.absent} disabled={sheet.readOnly} onChange={(ev) => change(r.key, { absent: ev.target.checked, ...(ev.target.checked ? { marks: '' } : {}) })} className="w-4 h-4 accent-amber-500" /> Absent
                      </label>
                      <input type="text" maxLength={MAX_REMARK} aria-label={`Remark for ${r.name}`} placeholder="Remark (only this student sees it)" value={e.remark} disabled={sheet.readOnly} onChange={(ev) => change(r.key, { remark: ev.target.value })} className={`${inputCls} flex-1 min-w-[180px] text-xs`} />
                    </div>
                  );
                })}
              </div>

              {!sheet.readOnly && (
                <div className="flex flex-wrap items-center gap-2 sticky bottom-2">
                  <button type="button" onClick={save} disabled={busy} className={`${plainBtn} ${light ? 'bg-white' : 'bg-slate-900'}`}><Save className="w-3.5 h-3.5" /> Save</button>
                  <button type="button" onClick={askPublish} disabled={busy} className={goBtn}><Send className="w-3.5 h-3.5" /> Publish</button>
                  {dirty && <span className="text-xs font-bold text-amber-500">Not saved yet</span>}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {preview && sheet && (
        <div className="fixed inset-0 z-[90] bg-black/70 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Check the result before publishing">
          <div className={`w-full max-w-md max-h-[85vh] flex flex-col rounded-2xl border p-4 gap-3 ${light ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-700'}`}>
            <p className={`text-base font-black ${heading}`}>Publish this result?</p>
            <p className={`text-xs font-semibold ${muted}`}>{sheet.test.title}: {preview.rows.length} students with marks, {absent} absent, {preview.awaited?.length || 0} blank. Students will see the top three and their own result.</p>
            <div className="overflow-y-auto">
              <table className={`w-full text-left text-xs ${heading}`}>
                <thead><tr className={`font-black uppercase tracking-wider ${muted}`}><th className="py-1 pr-2">Rank</th><th className="py-1 pr-2">Student</th><th className="py-1 pr-2">Marks</th><th className="py-1">%</th></tr></thead>
                <tbody>{preview.rows.map((x) => (
                  <tr key={x.names.join('|')} className={`border-t font-semibold ${light ? 'border-slate-200' : 'border-slate-800'}`}><td className="py-1 pr-2 font-black">{x.rank}</td><td className="py-1 pr-2">{x.name}</td><td className="py-1 pr-2 font-black">{x.finalMarks}</td><td className="py-1">{percentOf(x.finalMarks, preview.maxMarks)}</td></tr>
                ))}</tbody>
              </table>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPreview(null)} disabled={busy} className={plainBtn}>Go back</button>
              <button type="button" onClick={publish} disabled={busy} className={goBtn}>{busy ? 'Publishing...' : 'Yes, publish'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
