// Partner teacher programme: the choices offered on the form, what must be filled in, and how an application is
// scored. Used by both the website and the server, so they can never disagree.

export const SUBJECTS: { key: string; label: string; levels: string[] }[] = [
  { key: "maths", label: "Maths", levels: ["Classes 1-5", "Classes 6-8", "Classes 9-10", "Classes 11-12"] },
  { key: "science", label: "Science", levels: ["Classes 1-5", "Classes 6-8", "Classes 9-10"] },
  { key: "physics", label: "Physics", levels: ["Classes 11-12"] },
  { key: "chemistry", label: "Chemistry", levels: ["Classes 11-12"] },
  { key: "biology", label: "Biology", levels: ["Classes 11-12"] },
  { key: "sst", label: "Social Science", levels: ["Classes 1-5", "Classes 6-8", "Classes 9-10", "Classes 11-12"] },
  { key: "english", label: "English", levels: ["Classes 1-5", "Classes 6-8", "Classes 9-10", "Classes 11-12"] },
  { key: "hindi", label: "Hindi", levels: ["Classes 1-5", "Classes 6-8", "Classes 9-10", "Classes 11-12"] },
  { key: "sainik", label: "Sainik School / RMS entrance", levels: ["Maths and Reasoning", "English", "General Studies"] },
  { key: "canadian", label: "Canadian Maths", levels: ["Canadian Maths"] },
];

export const GENDERS = ["Female", "Male", "Other", "Prefer not to say"];
export const SCHOOL_BOARDS = ["CBSE", "ICSE", "State Board", "Other"];
export const STREAMS = ["Science", "Commerce", "Arts / Humanities", "Other"];
export const DEGREES = ["B.Sc", "B.A", "B.Com", "B.Tech / B.E", "BCA", "B.El.Ed", "Other"];
export const PG_DEGREES = ["Not done", "M.Sc", "M.A", "M.Com", "M.Tech / M.E", "MCA", "MBA", "Other"];
export const TEACHING_COURSES = ["B.Ed", "M.Ed", "D.El.Ed / JBT", "CTET", "State TET", "UGC NET"];
export const EXPERIENCE = ["No experience yet", "Less than 1 year", "1 to 3 years", "3 to 5 years", "5 to 10 years", "More than 10 years"];
export const WORK_TYPES = ["School", "Coaching institute", "Home tuition", "Online teaching", "College", "Other"];
export const MODES = ["Online", "Offline", "Both online and offline"];
export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const SLOTS = ["Morning", "Afternoon", "Evening"];
export const EQUIPMENT = ["Laptop or computer", "Good internet connection", "Writing pad or tablet", "Quiet place to teach"];
export const LANGUAGES = ["English", "Hindi and English", "Hindi"];
export const FEE_UNITS = ["per month", "per hour"];
export const START = ["Immediately", "Within 2 weeks", "Within 1 month", "After 1 month"];
export const ID_TYPES = ["Aadhaar (masked copy)", "Passport", "Voter ID", "Driving licence"];
export const PROMISES = [
  "I agree to police verification if asked.",
  "I will not contact students privately outside the Conceptual Learning platform.",
  "I will not take Conceptual Learning students for private tuition.",
  "I will follow the child safety rules of Conceptual Learning.",
];
/** jobs the admin can allow an approved teacher to do */
export const JOBS = [
  { key: "check_copies", label: "Check homework copies" },
  { key: "update_marks", label: "Update homework marks" },
  { key: "test_marks", label: "Enter test marks" },
  { key: "assess_profiles", label: "See who has viewed or updated their profile" },
  { key: "post_homework", label: "Post homework" },
];

export const FILE_KINDS = {
  photo: "Your photo", m10: "Class 10 marksheet", m12: "Class 12 marksheet", grad: "Graduation marksheet",
  pg: "Post graduation marksheet", cert: "Teaching certificate", cv: "CV / resume", id: "ID proof",
} as const;
export type FileKind = keyof typeof FILE_KINDS;

export interface Job { place: string; type: string; role: string; from: string; to: string }
export interface Reference { name: string; phone: string; relation: string }
export interface TeacherForm {
  fullName?: string; dob?: string; gender?: string; mobile?: string; whatsapp?: string; altMobile?: string;
  nativePlace?: string; nativeState?: string; address?: string; city?: string; state?: string; pincode?: string;
  x_board?: string; x_school?: string; x_year?: string; x_percent?: string;
  xii_board?: string; xii_stream?: string; xii_school?: string; xii_year?: string; xii_percent?: string;
  grad_degree?: string; grad_subject?: string; grad_university?: string; grad_year?: string; grad_percent?: string;
  pg_degree?: string; pg_subject?: string; pg_university?: string; pg_year?: string; pg_percent?: string;
  courses?: string[]; otherCourses?: string;
  experience?: string; jobs?: Job[]; currentWork?: string;
  subjects?: Record<string, string[]>; mode?: string; days?: string[]; slots?: string[]; offlineArea?: string;
  equipment?: string[]; language?: string; fee?: string; feeUnit?: string; start?: string;
  demoLink?: string; about?: string; showOnWebsite?: boolean; declaration?: boolean;
}
export interface IdForm { idType?: string; references?: Reference[]; promises?: string[] }

const has = (v: unknown): boolean => typeof v === "string" && v.trim().length > 0;
const isMobile = (v?: string): boolean => /^\+?[\d\s-]{10,16}$/.test((v || "").trim()) && (v || "").replace(/\D/g, "").length >= 10;
const percentOk = (v?: string): boolean => has(v) && !Number.isNaN(Number(v)) && Number(v) > 0 && Number(v) <= 100;
const yearOk = (v?: string): boolean => /^(19[5-9]\d|20\d\d)$/.test((v || "").trim());
export const hasPg = (f: TeacherForm): boolean => has(f.pg_degree) && f.pg_degree !== "Not done";

export const STEPS = ["About you", "Education", "Experience", "Teaching", "Finish"];

/** what is still missing or wrong on one step of the application (empty = the step is complete) */
export function stepProblems(step: number, f: TeacherForm, files: Partial<Record<FileKind, unknown>>): string[] {
  const out: string[] = [];
  const need = (ok: boolean, what: string) => { if (!ok) out.push(what); };
  if (step === 0) {
    need(has(f.fullName), "Full name");
    need(/^\d{4}-\d{2}-\d{2}$/.test(f.dob || ""), "Date of birth");
    need(has(f.gender), "Gender");
    need(isMobile(f.mobile), "Mobile number (at least 10 digits)");
    need(isMobile(f.whatsapp), "WhatsApp number");
    need(has(f.nativePlace), "Native place");
    need(has(f.nativeState), "Native state");
    need(has(f.address), "Current address");
    need(has(f.city), "Current city");
    need(has(f.state), "Current state");
    need(/^\d{6}$/.test((f.pincode || "").trim()), "6-digit PIN code");
    need(!!files.photo, "Your photo");
  }
  if (step === 1) {
    need(has(f.x_board) && has(f.x_school) && yearOk(f.x_year) && percentOk(f.x_percent), "Class 10: board, school, year and percentage");
    need(!!files.m10, "Class 10 marksheet");
    need(has(f.xii_board) && has(f.xii_stream) && has(f.xii_school) && yearOk(f.xii_year) && percentOk(f.xii_percent), "Class 12: board, stream, school, year and percentage");
    need(!!files.m12, "Class 12 marksheet");
    need(has(f.grad_degree) && has(f.grad_subject) && has(f.grad_university) && yearOk(f.grad_year) && percentOk(f.grad_percent), "Graduation: degree, subject, university, year and percentage");
    need(!!files.grad, "Graduation marksheet");
    need(has(f.pg_degree), "Post graduation (choose \"Not done\" if you have not done it)");
    if (hasPg(f)) {
      need(has(f.pg_subject) && has(f.pg_university) && yearOk(f.pg_year) && percentOk(f.pg_percent), "Post graduation: subject, university, year and percentage");
      need(!!files.pg, "Post graduation marksheet");
    }
  }
  if (step === 2) {
    need(EXPERIENCE.includes(f.experience || ""), "Teaching experience");
    if (f.experience && f.experience !== EXPERIENCE[0]) {
      need((f.jobs || []).some((j) => has(j.place) && has(j.type) && has(j.from)), "At least one place where you taught (place, type and from which year)");
    }
    need(has(f.currentWork), "What you are doing at present");
    need(!!files.cv, "Your CV / resume");
  }
  if (step === 3) {
    need(Object.entries(f.subjects || {}).some(([k, v]) => SUBJECTS.some((s) => s.key === k) && v.length > 0), "At least one subject and class");
    need(MODES.includes(f.mode || ""), "Online, offline or both");
    need((f.days || []).length > 0, "Days you are free");
    need((f.slots || []).length > 0, "Time of day you are free");
    if (f.mode && f.mode !== "Online") need(has(f.offlineArea), "Areas where you can teach offline");
    need(has(f.language), "Language you teach in");
    need(has(f.fee) && Number(f.fee) > 0 && has(f.feeUnit), "Expected fee");
    need(has(f.start), "When you can start");
  }
  if (step === 4) {
    need((f.about || "").trim().length >= 80, "About you (at least 80 characters)");
    need(!has(f.demoLink) || /^https:\/\/\S+$/i.test((f.demoLink || "").trim()), "Demo video link must start with https://");
    need(!!f.declaration, "The declaration");
  }
  return out;
}

export const allProblems = (f: TeacherForm, files: Partial<Record<FileKind, unknown>>): string[] => STEPS.flatMap((_s, i) => stepProblems(i, f, files));

export function idProblems(f: IdForm, files: Partial<Record<FileKind, unknown>>): string[] {
  const out: string[] = [];
  if (!ID_TYPES.includes(f.idType || "")) out.push("Type of ID proof");
  if (!files.id) out.push("A copy of your ID proof");
  if ((f.references || []).filter((r) => has(r.name) && isMobile(r.phone) && has(r.relation)).length < 2) out.push("Two references with name, mobile number and how they know you");
  if (PROMISES.some((p) => !(f.promises || []).includes(p))) out.push("All the promises must be ticked");
  return out;
}

export type Tick = "green" | "blue" | "red";

/** 100 marks: experience 30, degrees 25, teaching courses 15, percentages 15, availability 10, demo video 5 */
export function score(f: TeacherForm): { total: number; tick: Tick; parts: [string, number, number][] } {
  const experience = [0, 8, 18, 24, 28, 30][Math.max(0, EXPERIENCE.indexOf(f.experience || ""))]!;
  const degrees = (percentOk(f.grad_percent) ? 15 : 0) + (hasPg(f) ? 10 : 0);
  const c = f.courses || [];
  const main = c.includes("B.Ed") || c.includes("M.Ed") ? 12 : c.includes("D.El.Ed / JBT") ? 10 : 0;
  const teaching = Math.min(15, main + (c.includes("CTET") || c.includes("State TET") || c.includes("UGC NET") ? 5 : 0));
  const marks = [f.x_percent, f.xii_percent, f.grad_percent].filter(percentOk).map(Number);
  const average = marks.length ? marks.reduce((a, b) => a + b, 0) / marks.length : 0;
  const percentages = average >= 75 ? 15 : average >= 60 ? 11 : average >= 50 ? 7 : average > 0 ? 3 : 0;
  const equipped = ["Laptop or computer", "Good internet connection"].every((e) => (f.equipment || []).includes(e));
  const availability = (f.mode === MODES[2] ? 4 : f.mode ? 3 : 0) + Math.min(3, Math.round(((f.days || []).length / 5) * 3)) + (equipped ? 3 : 0);
  const demo = has(f.demoLink) ? 5 : 0;
  const parts: [string, number, number][] = [["Teaching experience", experience, 30], ["Degrees", degrees, 25], ["Teaching courses", teaching, 15], ["Percentages", percentages, 15], ["Availability", availability, 10], ["Demo video", demo, 5]];
  const total = parts.reduce((a, p) => a + p[1], 0);
  return { total, tick: total >= 70 ? "green" : total >= 45 ? "blue" : "red", parts };
}

export const subjectLines = (subjects: Record<string, string[]> | undefined): string[] =>
  SUBJECTS.filter((s) => subjects?.[s.key]?.length).map((s) => `${s.label}: ${subjects![s.key]!.join(", ")}`);
