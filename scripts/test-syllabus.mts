// Every public syllabus page must be reachable from /syllabus, listed in the site map, and free of empty lists or banned wording.
import { resolveSyllabus } from "../src/data/syllabus/index.ts";
import { SYLLABUS_PATHS } from "../publicForum.ts";

let problems = 0;
const bad = (msg: string) => { problems++; console.log("PROBLEM:", msg); };
const seen = new Set<string>();
const walk = (p: string) => {
  if (seen.has(p)) return;
  seen.add(p);
  const v = resolveSyllabus(p);
  if (v.kind === "home") {
    if (p !== "/syllabus") bad("falls back to the home page: " + p);
    [...v.schools, ...v.entrance, ...v.olympiads, ...v.after12].forEach((o) => walk(o.path));
  }
  if (v.kind === "menu") v.options.forEach((o) => walk(o.path));
  if (v.kind === "page") {
    const text = JSON.stringify(v.page);
    if (/\bAI\b/.test(text)) bad("the word AI on " + p);
    if (/[—–]/.test(text)) bad("a long dash on " + p);
    if (/undefined|�/.test(text)) bad("broken text on " + p);
    if (!v.page.subjects.length) bad("no subjects on " + p);
    for (const s of v.page.subjects) {
      if (!s.sections.length && !s.note) bad(`empty subject ${s.name} on ${p}`);
      for (const part of s.sections) {
        if (!part.items?.length && !part.text) bad(`empty section in ${s.name} on ${p}`);
        for (const it of part.items || []) if (it.includes("/")) bad(`slash in "${it.slice(0, 50)}" on ${p}`);
        if (part.text?.includes("/")) bad(`slash in text of ${part.title} on ${p}`);
      }
    }
  }
};
walk("/syllabus");
const pages = [...seen].filter((p) => resolveSyllabus(p).kind === "page");
for (const p of pages) if (!SYLLABUS_PATHS.includes(p)) bad("page missing from the site map: " + p);
for (const p of SYLLABUS_PATHS) if (!seen.has(p)) bad("site map path that cannot be reached: " + p);
for (const p of ["/syllabus/class-5", "/syllabus/x/y/z"]) if (resolveSyllabus(p).kind !== "home") bad("unknown path should show the home page: " + p);
if (pages.length < 20) bad("too few pages: " + pages.length);
console.log(`${pages.length} syllabus pages checked`);
if (problems) { console.log(problems + " problem(s)"); process.exit(1); }
console.log("all syllabus checks pass");
