import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, GraduationCap, Moon, Sun, Upload } from 'lucide-react';
import {
  DAYS, DEGREES, EQUIPMENT, EXPERIENCE, FEE_UNITS, FILE_KINDS, FileKind, GENDERS, ID_TYPES, IdForm, Job, LANGUAGES, MODES, PG_DEGREES,
  PROMISES, SCHOOL_BOARDS, SLOTS, START, STEPS, STREAMS, SUBJECTS, TEACHING_COURSES, TeacherForm, WORK_TYPES, hasPg, idProblems, stepProblems,
} from '../../teacherShared';

// The public page for teachers (/teachers): why join, the application, and "check my application" (where the
// ID proof step opens after the first approval).

const SAVE_KEY = 'cl_teacher_form';
const APPLICANT_KEY = 'cl_teacher_login';

interface Saved { form: TeacherForm; draft: string; uploaded: Partial<Record<FileKind, string>>; step: number }
const EMPTY: Saved = { form: { jobs: [{ place: '', type: '', role: '', from: '', to: '' }], subjects: {} }, draft: '', uploaded: {}, step: 0 };

function draftAlive(token: string): boolean {
  try { return JSON.parse(atob(token.split('.')[0]!.replace(/-/g, '+').replace(/_/g, '/'))).exp > Date.now() + 60_000; } catch { return false; }
}
function load(): Saved {
  try {
    const s = { ...EMPTY, ...JSON.parse(localStorage.getItem(SAVE_KEY) || '{}') } as Saved;
    return draftAlive(s.draft) ? s : { ...s, draft: '', uploaded: {} };
  } catch { return EMPTY; }
}

async function call(url: string, init?: RequestInit): Promise<any> {
  let resp: Response;
  try { resp = await fetch(url, init); } catch { throw new Error('No internet connection. Please try again.'); }
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}
const json = (body: unknown, token?: string): RequestInit => ({ method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });

// Phone photos are often 5 MB or more: make them smaller before sending.
async function shrink(file: File): Promise<Blob> {
  if (!file.type.startsWith('image/')) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1700 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.85));
    return blob && blob.size < file.size ? blob : file;
  } catch { return file; }
}
async function sendFile(kind: FileKind, file: File, extra: Record<string, string>, token?: string): Promise<void> {
  const body = new FormData();
  body.append('kind', kind);
  for (const [k, v] of Object.entries(extra)) body.append(k, v);
  const small = await shrink(file);
  if (small.size > 4 * 1024 * 1024) throw new Error('That file is larger than 4 MB. Please use a smaller file or take a photo of it.');
  body.append('file', small, file.name);
  await call('/api/teachers/file', { method: 'POST', body, headers: token ? { Authorization: `Bearer ${token}` } : {} });
}

// ── small form pieces ──
const Theme = React.createContext(false);
function useStyles() {
  const light = React.useContext(Theme);
  return {
    light,
    card: light ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-slate-800',
    input: `w-full rounded-xl border px-3 py-2.5 text-sm font-medium outline-none focus:border-cyan-400 ${light ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-700 text-slate-100'}`,
    heading: light ? 'text-slate-900' : 'text-white',
    muted: light ? 'text-slate-600' : 'text-slate-400',
    label: `block text-xs font-black mb-1 ${light ? 'text-slate-700' : 'text-slate-300'}`,
    chip: (on: boolean) => `px-3 py-2 rounded-lg border text-xs font-bold cursor-pointer text-left ${on ? 'bg-cyan-500 border-cyan-500 text-slate-950' : light ? 'bg-white border-slate-300 text-slate-700' : 'bg-slate-950 border-slate-700 text-slate-300'}`,
  };
}

const Field: React.FC<{ label: string; children: React.ReactNode; wide?: boolean; optional?: boolean }> = ({ label, children, wide, optional }) => {
  const s = useStyles();
  return <label className={wide ? 'sm:col-span-2 block' : 'block'}><span className={s.label}>{label}{optional ? <span className={s.muted}> (optional)</span> : <span className="text-rose-400"> *</span>}</span>{children}</label>;
};

const Grid: React.FC<{ title?: string; children: React.ReactNode }> = ({ title, children }) => {
  const s = useStyles();
  return <fieldset className="space-y-3">{title && <h3 className={`text-sm font-black ${s.heading}`}>{title}</h3>}<div className="grid gap-3 sm:grid-cols-2">{children}</div></fieldset>;
};

const Chips: React.FC<{ label: string; options: string[]; value: string[]; onChange: (v: string[]) => void; optional?: boolean; single?: boolean }> = ({ label, options, value, onChange, optional, single }) => {
  const s = useStyles();
  return (
    <div className="sm:col-span-2">
      <span className={s.label}>{label}{optional ? <span className={s.muted}> (optional)</span> : <span className="text-rose-400"> *</span>}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return <button type="button" key={o} aria-pressed={on} className={s.chip(on)} onClick={() => onChange(single ? [o] : on ? value.filter((x) => x !== o) : [...value, o])}>{o}</button>;
        })}
      </div>
    </div>
  );
};

const FileField: React.FC<{ label: string; kind: FileKind; done?: string; optional?: boolean; photo?: boolean; hint?: string; onFile: (f: File) => Promise<void> }> = ({ label, done, optional, photo, hint, onFile }) => {
  const s = useStyles();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return (
    <div className="sm:col-span-2">
      <span className={s.label}>{label}{optional ? <span className={s.muted}> (optional)</span> : <span className="text-rose-400"> *</span>}</span>
      <label className={`flex items-center gap-3 rounded-xl border border-dashed px-3 py-3 cursor-pointer ${done ? 'border-emerald-500/60' : s.light ? 'border-slate-300' : 'border-slate-700'}`}>
        {done ? <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" /> : <Upload className={`w-5 h-5 shrink-0 ${s.muted}`} />}
        <span className={`text-xs font-bold break-all ${done ? 'text-emerald-500' : s.muted}`}>{busy ? 'Uploading...' : done ? `Added: ${done} (tap to change)` : photo ? 'Tap to add your photo' : 'Tap to add a photo or PDF'}</span>
        <input type="file" accept={photo ? 'image/*' : 'image/*,application/pdf'} className="sr-only" disabled={busy}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            setBusy(true); setError('');
            try { await onFile(file); } catch (err: any) { setError(err.message); }
            setBusy(false);
          }} />
      </label>
      {hint && <p className={`text-[11px] font-medium mt-1 ${s.muted}`}>{hint}</p>}
      {error && <p role="alert" className="text-xs font-bold text-rose-400 mt-1">{error}</p>}
    </div>
  );
};

// ── the application ──
const Apply: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const s = useStyles();
  const [saved, setSaved] = useState<Saved>(load);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [again, setAgain] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const top = useRef<HTMLDivElement>(null);
  const { form: f, uploaded, step } = saved;

  useEffect(() => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(saved)); } catch { /* storage unavailable */ } }, [saved]);

  const set = (patch: Partial<TeacherForm>) => setSaved((p) => ({ ...p, form: { ...p.form, ...patch } }));
  const text = (key: keyof TeacherForm, extra?: React.InputHTMLAttributes<HTMLInputElement>) =>
    <input className={s.input} value={(f[key] as string) || ''} onChange={(e) => set({ [key]: e.target.value })} {...extra} />;
  const pick = (key: keyof TeacherForm, options: string[]) => (
    <select className={s.input} value={(f[key] as string) || ''} onChange={(e) => set({ [key]: e.target.value })}>
      <option value="">Select</option>{options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
  const file = (kind: FileKind, opts: { optional?: boolean; photo?: boolean; hint?: string } = {}) => (
    <FileField key={kind} kind={kind} label={FILE_KINDS[kind]} done={uploaded[kind]} {...opts}
      onFile={async (chosen) => {
        let draft = saved.draft;
        if (!draftAlive(draft)) {
          draft = (await call('/api/teachers/draft', { method: 'POST' })).draft;
          setSaved((p) => ({ ...p, draft, uploaded: {} }));
        }
        await sendFile(kind, chosen, { draft });
        setSaved((p) => ({ ...p, draft, uploaded: { ...p.uploaded, [kind]: chosen.name } }));
      }} />
  );
  const goTo = (n: number) => { setError(''); setSaved((p) => ({ ...p, step: n })); setTimeout(() => top.current?.scrollIntoView(), 0); };

  const next = () => {
    const missing = stepProblems(step, f, uploaded);
    if (missing.length) return setError(`Please fill: ${missing.join('; ')}`);
    goTo(step + 1);
  };
  const submit = async () => {
    for (let i = 0; i < STEPS.length; i++) {
      const missing = stepProblems(i, f, uploaded);
      if (missing.length) { setSaved((p) => ({ ...p, step: i })); return setError(`Please fill: ${missing.join('; ')}`); }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a correct e-mail address.');
    if (password.length < 8) return setError('The password must be at least 8 characters.');
    if (password !== again) return setError('The two passwords are not the same.');
    setBusy(true); setError('');
    try {
      await call('/api/teachers/apply', json({ draft: saved.draft, email: email.trim(), password, form: f }));
      try { localStorage.removeItem(SAVE_KEY); } catch { /* storage unavailable */ }
      onDone();
    } catch (err: any) {
      setError(err.message);
      if (/too old/i.test(err.message)) setSaved((p) => ({ ...p, draft: '', uploaded: {}, step: 0 }));
    }
    setBusy(false);
  };

  const jobs: Job[] = f.jobs?.length ? f.jobs : [{ place: '', type: '', role: '', from: '', to: '' }];
  const setJob = (i: number, patch: Partial<Job>) => set({ jobs: jobs.map((j, n) => (n === i ? { ...j, ...patch } : j)) });

  return (
    <div ref={top} className={`rounded-2xl border p-4 sm:p-6 space-y-5 scroll-mt-20 ${s.card}`}>
      <ol className="flex gap-1.5">
        {STEPS.map((name, i) => (
          <li key={name} className="flex-1">
            <button type="button" disabled={i > step} onClick={() => goTo(i)} className="w-full text-left cursor-pointer disabled:cursor-default">
              <span className={`block h-1.5 rounded-full ${i <= step ? 'bg-cyan-400' : s.light ? 'bg-slate-200' : 'bg-slate-800'}`} />
              <span className={`block mt-1 text-[10px] sm:text-xs font-black ${i === step ? s.heading : s.muted}`}>{i + 1}. {name}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className={`text-xs font-medium ${s.muted}`}><span className="text-rose-400">*</span> must be filled. What you type is kept on this device until you send it.</p>

      {step === 0 && (
        <Grid title="About you">
          <Field label="Full name (as on your marksheets)">{text('fullName', { autoComplete: 'name' })}</Field>
          <Field label="Date of birth">{text('dob', { type: 'date' })}</Field>
          <Field label="Gender">{pick('gender', GENDERS)}</Field>
          <Field label="Mobile number">{text('mobile', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}</Field>
          <Field label="WhatsApp number">{text('whatsapp', { type: 'tel', inputMode: 'tel' })}</Field>
          <Field label="Another number" optional>{text('altMobile', { type: 'tel', inputMode: 'tel' })}</Field>
          <Field label="Native place (village or town)">{text('nativePlace')}</Field>
          <Field label="Native state">{text('nativeState')}</Field>
          <Field label="Current address" wide>{text('address', { autoComplete: 'street-address' })}</Field>
          <Field label="Current city">{text('city')}</Field>
          <Field label="Current state">{text('state')}</Field>
          <Field label="PIN code">{text('pincode', { inputMode: 'numeric', maxLength: 6 })}</Field>
          {file('photo', { photo: true, hint: 'A clear, recent photo of your face.' })}
        </Grid>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <Grid title="Class 10">
            <Field label="Board">{pick('x_board', SCHOOL_BOARDS)}</Field>
            <Field label="School name">{text('x_school')}</Field>
            <Field label="Passing year">{text('x_year', { inputMode: 'numeric', maxLength: 4 })}</Field>
            <Field label="Percentage">{text('x_percent', { inputMode: 'decimal' })}</Field>
            {file('m10')}
          </Grid>
          <Grid title="Class 12">
            <Field label="Board">{pick('xii_board', SCHOOL_BOARDS)}</Field>
            <Field label="Stream">{pick('xii_stream', STREAMS)}</Field>
            <Field label="School name">{text('xii_school')}</Field>
            <Field label="Passing year">{text('xii_year', { inputMode: 'numeric', maxLength: 4 })}</Field>
            <Field label="Percentage">{text('xii_percent', { inputMode: 'decimal' })}</Field>
            {file('m12')}
          </Grid>
          <Grid title="Graduation">
            <Field label="Degree">{pick('grad_degree', DEGREES)}</Field>
            <Field label="Main subject">{text('grad_subject')}</Field>
            <Field label="College / university">{text('grad_university')}</Field>
            <Field label="Passing year">{text('grad_year', { inputMode: 'numeric', maxLength: 4 })}</Field>
            <Field label="Percentage">{text('grad_percent', { inputMode: 'decimal' })}</Field>
            {file('grad', { hint: 'Final marksheet or the one showing your total.' })}
          </Grid>
          <Grid title="Post graduation">
            <Field label="Post graduation degree" wide>{pick('pg_degree', PG_DEGREES)}</Field>
            {hasPg(f) && <>
              <Field label="Main subject">{text('pg_subject')}</Field>
              <Field label="College / university">{text('pg_university')}</Field>
              <Field label="Passing year">{text('pg_year', { inputMode: 'numeric', maxLength: 4 })}</Field>
              <Field label="Percentage">{text('pg_percent', { inputMode: 'decimal' })}</Field>
              {file('pg')}
            </>}
          </Grid>
          <Grid title="Teaching courses and other courses">
            <Chips label="Teaching courses you have done" optional options={TEACHING_COURSES} value={f.courses || []} onChange={(courses) => set({ courses })} />
            <Field label="Any other courses or certificates" optional wide>{text('otherCourses')}</Field>
            {file('cert', { optional: true, hint: 'For example your B.Ed or CTET certificate.' })}
          </Grid>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <Grid title="Teaching experience">
            <Field label="How long have you taught?" wide>{pick('experience', EXPERIENCE)}</Field>
          </Grid>
          {!!f.experience && f.experience !== EXPERIENCE[0] && jobs.map((j, i) => (
            <Grid key={i} title={`Where you taught: place ${i + 1}`}>
              <Field label="School / institute name">{<input className={s.input} value={j.place} onChange={(e) => setJob(i, { place: e.target.value })} />}</Field>
              <Field label="Type">
                <select className={s.input} value={j.type} onChange={(e) => setJob(i, { type: e.target.value })}>
                  <option value="">Select</option>{WORK_TYPES.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="Classes and subjects you taught" optional>{<input className={s.input} value={j.role} onChange={(e) => setJob(i, { role: e.target.value })} />}</Field>
              <Field label="From (year)">{<input className={s.input} inputMode="numeric" maxLength={4} value={j.from} onChange={(e) => setJob(i, { from: e.target.value })} />}</Field>
              <Field label="To (year, empty if still there)" optional>{<input className={s.input} inputMode="numeric" maxLength={4} value={j.to} onChange={(e) => setJob(i, { to: e.target.value })} />}</Field>
            </Grid>
          ))}
          {!!f.experience && f.experience !== EXPERIENCE[0] && jobs.length < 6 && (
            <button type="button" className={s.chip(false)} onClick={() => set({ jobs: [...jobs, { place: '', type: '', role: '', from: '', to: '' }] })}>+ Add another place</button>
          )}
          <Grid>
            <Field label="What are you doing at present?" wide>{text('currentWork', { placeholder: 'For example: teaching at a school, studying, home tuition' })}</Field>
            {file('cv', { hint: 'PDF or a clear photo of your CV.' })}
          </Grid>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className={`text-sm font-black ${s.heading}`}>What can you teach? Tick all that apply <span className="text-rose-400">*</span></h3>
            <p className={`text-xs font-medium ${s.muted}`}>Board: <b>CBSE</b> (other boards will be added later).</p>
            {SUBJECTS.map((sub) => (
              <div key={sub.key} className={`rounded-xl border p-3 ${s.light ? 'border-slate-200' : 'border-slate-800'}`}>
                <p className={`text-xs font-black mb-2 ${s.heading}`}>{sub.label}</p>
                <div className="flex flex-wrap gap-2">
                  {sub.levels.map((level) => {
                    const chosen = f.subjects?.[sub.key] || [];
                    const on = chosen.includes(level);
                    return <button type="button" key={level} aria-pressed={on} className={s.chip(on)} onClick={() => set({ subjects: { ...f.subjects, [sub.key]: on ? chosen.filter((x) => x !== level) : [...chosen, level] } })}>{level}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
          <Grid title="How and when">
            <Chips label="How can you teach?" single options={MODES} value={f.mode ? [f.mode] : []} onChange={([mode]) => set({ mode })} />
            <Chips label="Days you are free" options={DAYS} value={f.days || []} onChange={(days) => set({ days })} />
            <Chips label="Time of day" options={SLOTS} value={f.slots || []} onChange={(slots) => set({ slots })} />
            {f.mode && f.mode !== 'Online' && <Field label="Areas where you can teach offline" wide>{text('offlineArea')}</Field>}
            <Chips label="What do you have?" optional options={EQUIPMENT} value={f.equipment || []} onChange={(equipment) => set({ equipment })} />
            <Field label="Language you teach in">{pick('language', LANGUAGES)}</Field>
            <Field label="When can you start?">{pick('start', START)}</Field>
            <Field label="Expected fee (rupees)">{text('fee', { inputMode: 'numeric' })}</Field>
            <Field label="Fee is">{pick('feeUnit', FEE_UNITS)}</Field>
          </Grid>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <Grid title="About you as a teacher">
            <Field label="Write a few lines about yourself (at least 80 characters)" wide>
              <textarea className={s.input} rows={4} maxLength={1200} value={f.about || ''} onChange={(e) => set({ about: e.target.value })} placeholder="How you teach, what you are good at, what your students have achieved." />
            </Field>
            <Field label="Link to a short demo video of you teaching" wide optional>
              {text('demoLink', { inputMode: 'url', placeholder: 'https://... (YouTube unlisted or Google Drive link)' })}
              <span className="block mt-1 text-xs font-bold text-amber-500">A demo video is not compulsory, but adding one will increase your chances of selection.</span>
            </Field>
            <label className="sm:col-span-2 flex gap-2.5 items-start cursor-pointer">
              <input type="checkbox" className="mt-0.5 w-4 h-4 accent-cyan-500" checked={!!f.showOnWebsite} onChange={(e) => set({ showOnWebsite: e.target.checked })} />
              <span className={`text-xs font-bold ${s.muted}`}>If I am selected, you may show my name, photo and these lines on the website. My phone number will not be shown.</span>
            </label>
          </Grid>
          <Grid title="Your login">
            <Field label="E-mail address" wide><input className={s.input} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
            <Field label="Choose a password (at least 8 characters)"><input className={s.input} type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
            <Field label="Type the password again"><input className={s.input} type="password" autoComplete="new-password" value={again} onChange={(e) => setAgain(e.target.value)} /></Field>
          </Grid>
          <label className="flex gap-2.5 items-start cursor-pointer">
            <input type="checkbox" className="mt-0.5 w-4 h-4 accent-cyan-500" checked={!!f.declaration} onChange={(e) => set({ declaration: e.target.checked })} />
            <span className={`text-xs font-bold ${s.muted}`}>Everything I have filled is true. I agree that Conceptual Learning may check my documents (with its system and in person) and keep them privately. If I am not selected they are deleted within 90 days. <span className="text-rose-400">*</span></span>
          </label>
        </div>
      )}

      {error && <p role="alert" className="text-sm font-bold text-rose-400">{error}</p>}
      <div className="flex justify-between gap-3">
        {step > 0 ? <button type="button" onClick={() => goTo(step - 1)} className={`px-5 py-2.5 rounded-xl text-sm font-black border cursor-pointer ${s.light ? 'border-slate-300 text-slate-700' : 'border-slate-700 text-slate-200'}`}>Back</button> : <span />}
        {step < STEPS.length - 1
          ? <button type="button" onClick={next} className="px-7 py-2.5 rounded-xl text-sm font-black bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 cursor-pointer">Next</button>
          : <button type="button" onClick={submit} disabled={busy} className="px-7 py-2.5 rounded-xl text-sm font-black bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 cursor-pointer disabled:opacity-60">{busy ? 'Sending... please wait' : 'Send my application'}</button>}
      </div>
    </div>
  );
};

// ── check my application, and the ID step ──
interface View { status: string; name: string; note: string; idUploaded: boolean }

const Check: React.FC = () => {
  const s = useStyles();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [view, setView] = useState<View | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [idForm, setIdForm] = useState<IdForm>({ references: [{ name: '', phone: '', relation: '' }, { name: '', phone: '', relation: '' }], promises: [] });
  const [idName, setIdName] = useState('');

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const data = await call('/api/teachers/login', json({ email, password }));
      setToken(data.token); setView(data.application);
      try { sessionStorage.setItem(APPLICANT_KEY, data.token); } catch { /* storage unavailable */ }
    } catch (err: any) { setError(err.message); }
    setBusy(false);
  };

  const sendId = async () => {
    const missing = idProblems(idForm, { id: idName || view?.idUploaded || undefined });
    if (missing.length) return setError(`Please fill: ${missing.join('; ')}`);
    setBusy(true); setError('');
    try { setView((await call('/api/teachers/id', json(idForm, token))).application); } catch (err: any) { setError(err.message); }
    setBusy(false);
  };

  if (!view) {
    return (
      <form onSubmit={login} className={`rounded-2xl border p-5 space-y-3 max-w-md mx-auto ${s.card}`}>
        <h3 className={`text-base font-black ${s.heading}`}>Check my application</h3>
        <Field label="E-mail address"><input className={s.input} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <Field label="Password"><input className={s.input} type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
        {error && <p role="alert" className="text-sm font-bold text-rose-400">{error}</p>}
        <button disabled={busy} className="w-full py-2.5 rounded-xl text-sm font-black bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 cursor-pointer disabled:opacity-60">{busy ? 'Please wait...' : 'Log in'}</button>
      </form>
    );
  }

  const refs = idForm.references!;
  const setRef = (i: number, patch: Partial<NonNullable<IdForm['references']>[number]>) => setIdForm((p) => ({ ...p, references: p.references!.map((r, n) => (n === i ? { ...r, ...patch } : r)) }));
  const WORDS: Record<string, [string, string]> = {
    stage1_pending: ['Your application is being checked', 'We will contact you. After the first approval, the ID proof step will open here.'],
    stage1_approved: ['Step 1 is approved. Now send your ID proof', 'This is the last step before the final decision.'],
    id_pending: ['ID proof received', 'We are doing the final check. We will contact you.'],
    approved: ['You are approved', 'Welcome to Conceptual Learning. We will contact you about your teacher login and your work.'],
    rejected: ['Not selected this time', 'Thank you for your interest in teaching with us.'],
  };

  return (
    <div className={`rounded-2xl border p-4 sm:p-6 space-y-5 ${s.card}`}>
      <div>
        <p className={`text-xs font-bold ${s.muted}`}>Hello, {view.name}</p>
        <h3 className={`text-lg font-black ${s.heading}`}>{WORDS[view.status]?.[0]}</h3>
        <p className={`text-sm font-medium ${s.muted}`}>{WORDS[view.status]?.[1]}</p>
        {view.note && <p className="mt-2 text-sm font-bold text-amber-500">Message for you: {view.note}</p>}
      </div>
      {view.status === 'stage1_approved' && (
        <div className="space-y-6">
          <Grid title="ID proof">
            <Field label="Type of ID" wide>
              <select className={s.input} value={idForm.idType || ''} onChange={(e) => setIdForm((p) => ({ ...p, idType: e.target.value }))}>
                <option value="">Select</option>{ID_TYPES.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </Field>
            {idForm.idType?.startsWith('Aadhaar') && (
              <p className="sm:col-span-2 text-xs font-bold text-amber-500">Upload only a masked Aadhaar, where the first 8 digits are hidden. You can download it from the UIDAI website (myAadhaar) by choosing "masked Aadhaar". Do not upload a copy that shows the full number. Aadhaar is not compulsory: you may use another ID.</p>
            )}
            <FileField kind="id" label={FILE_KINDS.id} done={idName || (view.idUploaded ? 'your ID copy' : '')} onFile={async (chosen) => { await sendFile('id', chosen, {}, token); setIdName(chosen.name); }} />
          </Grid>
          {refs.map((r, i) => (
            <Grid key={i} title={`Reference ${i + 1}: a person who knows your work`}>
              <Field label="Name"><input className={s.input} value={r.name} onChange={(e) => setRef(i, { name: e.target.value })} /></Field>
              <Field label="Mobile number"><input className={s.input} type="tel" value={r.phone} onChange={(e) => setRef(i, { phone: e.target.value })} /></Field>
              <Field label="How do they know you?" wide><input className={s.input} value={r.relation} onChange={(e) => setRef(i, { relation: e.target.value })} placeholder="For example: my former principal" /></Field>
            </Grid>
          ))}
          <div className="space-y-2">
            <h3 className={`text-sm font-black ${s.heading}`}>Your promises</h3>
            {PROMISES.map((p) => (
              <label key={p} className="flex gap-2.5 items-start cursor-pointer">
                <input type="checkbox" className="mt-0.5 w-4 h-4 accent-cyan-500" checked={idForm.promises!.includes(p)} onChange={(e) => setIdForm((x) => ({ ...x, promises: e.target.checked ? [...x.promises!, p] : x.promises!.filter((y) => y !== p) }))} />
                <span className={`text-xs font-bold ${s.muted}`}>{p}</span>
              </label>
            ))}
          </div>
          {error && <p role="alert" className="text-sm font-bold text-rose-400">{error}</p>}
          <button type="button" onClick={sendId} disabled={busy} className="w-full py-2.5 rounded-xl text-sm font-black bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 cursor-pointer disabled:opacity-60">{busy ? 'Sending...' : 'Send my ID proof'}</button>
        </div>
      )}
    </div>
  );
};

export default function TeacherPage({ isLightMode, onToggleTheme }: { isLightMode: boolean; onToggleTheme: () => void }) {
  // someone who had started the form comes back straight to it
  const [tab, setTab] = useState<'home' | 'apply' | 'check' | 'sent'>(() => { const s = load(); return s.draft || s.form.fullName ? 'apply' : 'home'; });
  const [open, setOpen] = useState<boolean | null>(null);
  const light = isLightMode;
  const heading = light ? 'text-slate-900' : 'text-white';
  const muted = light ? 'text-slate-600' : 'text-slate-400';
  const card = light ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-slate-800';

  useEffect(() => {
    document.title = 'Teach with us | Conceptual Learning Online';
    call('/api/teachers/open').then((d) => setOpen(!!d.open)).catch(() => setOpen(true));
  }, []);
  const show = (t: typeof tab) => { setTab(t); window.scrollTo({ top: 0 }); };

  return (
    <Theme.Provider value={light}>
      <div className={`min-h-screen font-sans ${light ? 'bg-slate-50 text-slate-900' : 'bg-[#060b14] text-slate-100'}`}>
        <header className={`sticky top-0 z-20 border-b backdrop-blur ${light ? 'bg-white/90 border-slate-200' : 'bg-[#060b14]/90 border-slate-800'}`}>
          <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
            <a href="/" className={`flex items-center gap-1.5 text-xs font-black ${muted}`}><ArrowLeft className="w-4 h-4" /> Home</a>
            <p className={`flex-1 text-center text-sm font-black truncate ${heading}`}>Conceptual Learning Online</p>
            <button onClick={onToggleTheme} aria-label="Toggle light or dark mode" className={`p-2 rounded-lg cursor-pointer ${muted}`}>{light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}</button>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-3 sm:px-4 py-6 space-y-5">
          <div className="text-center space-y-2">
            <GraduationCap className="w-9 h-9 mx-auto text-cyan-400" />
            <h1 className={`text-2xl sm:text-3xl font-black ${heading}`}>Are you a teacher?</h1>
            <p className={`text-sm font-medium max-w-xl mx-auto ${muted}`}>Join Conceptual Learning as a partner teacher. Every application is checked and approved by us. If you are a good and skilled teacher, we give you the chance to grow with us.</p>
          </div>

          {open === false ? (
            <div className={`rounded-2xl border p-6 text-center text-sm font-bold ${card} ${muted}`}>Teacher applications are opening soon. Please visit again in a few days.</div>
          ) : (
            <>
              <div className="flex flex-wrap justify-center gap-3">
                <button onClick={() => show('apply')} className={`px-6 py-2.5 rounded-xl text-sm font-black cursor-pointer ${tab === 'check' ? `border ${light ? 'border-slate-300 text-slate-700' : 'border-slate-700 text-slate-200'}` : 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950'}`}>Apply to teach</button>
                <button onClick={() => show('check')} className={`px-6 py-2.5 rounded-xl text-sm font-black cursor-pointer ${tab === 'check' ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950' : `border ${light ? 'border-slate-300 text-slate-700' : 'border-slate-700 text-slate-200'}`}`}>Check my application</button>
              </div>

              {tab === 'home' && (
                <div className={`rounded-2xl border p-5 space-y-3 ${card}`}>
                  <h2 className={`text-base font-black ${heading}`}>How it works</h2>
                  <ol className={`list-decimal pl-5 space-y-1.5 text-sm font-medium ${muted}`}>
                    <li>Fill your details, education, experience and CV. It takes about 15 minutes.</li>
                    <li>We check them and talk to you on the phone.</li>
                    <li>After the first approval, you send your ID proof and two references.</li>
                    <li>After the final approval, we give you your teaching work.</li>
                  </ol>
                  <h2 className={`text-base font-black pt-1 ${heading}`}>Keep ready</h2>
                  <p className={`text-sm font-medium ${muted}`}>Your photo, marksheets of Class 10, Class 12 and graduation (and post graduation, if done), and your CV. A demo video is not compulsory, but it will increase your chances.</p>
                </div>
              )}
              {tab === 'apply' && <Apply onDone={() => show('sent')} />}
              {tab === 'check' && <Check />}
              {tab === 'sent' && (
                <div role="status" className={`rounded-2xl border p-7 text-center space-y-2 ${card}`}>
                  <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400" />
                  <h2 className={`text-lg font-black ${heading}`}>Your application is sent</h2>
                  <p className={`text-sm font-medium ${muted}`}>We will check it and contact you on your mobile number. You can see the status any time with "Check my application", using your e-mail and password.</p>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </Theme.Provider>
  );
}
