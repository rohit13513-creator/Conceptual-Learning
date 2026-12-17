// Checks the public Learners Adda pages (publicForum.ts): only approved posts, names with icons and no profile links, no e-mail addresses or phone numbers,
// nothing a user writes can become part of the page's code, and the data search engines read is correct. Run: npx tsx scripts/test-public-forum.mts
import { readFileSync } from "node:fs";
import { toPublicThreads, listPage, questionPage, sitemapXml, publicName, initials, redact, slugify, SITE, forumResponse, sitemapResponse, everyRow, PER_PAGE, SYLLABUS_PATHS } from "../publicForum.ts";
import type { ForumSource } from "../publicForum.ts";
import { indexNowMessage, tellSearchEngines, INDEXNOW_KEY, INDEXNOW_URL } from "../indexNow.ts";

let bad = 0;
const check = (ok: unknown, m: string) => { if (!ok) { bad++; console.log("PROBLEM:", m); } };
const teacher = "teacher@x.com";
const t = (id: string, title: string, body: string, status = "approved", name = "asha verma", email = "asha@x.com", image: string | null = null) => ({ id, title, body, author_email: email, author_name: name, image_url: image, status, created_at: `2026-11-0${id}T10:00:00Z` });
const r = (id: string, thread: string, body: string, email: string, name: string, status = "approved") => ({ id, thread_id: thread, body, author_email: email, author_name: name, image_url: null, status, created_at: `2026-11-1${id}T10:00:00Z` });
const threads = toPublicThreads(
  [
    t("1", "Biology", "How does your body know it is time to sleep?"),
    t("2", "Why does dough rise </script><script>alert(1)</script>", "Call me on 98765 43210 or mail asha.v@example.com please", "approved", "Rahul Kumar Singh", "rahul@x.com", "https://abc.supabase.co/storage/v1/object/public/forum/threads/1-a.png"),
    t("3", "Secret pending question", "not approved", "pending"),
    t("4", "A picture from somewhere else", "with a strange picture link in it", "approved", "<b>x</b>", "x@x.com", "javascript:alert(1)"),
  ],
  [
    r("1", "1", "The pineal gland releases melatonin.", teacher, "Owner Person"),
    r("2", "1", "Okay thank you", "asha@x.com", "asha verma"),
    r("3", "1", "Hidden reply", "b@x.com", "Bela", "pending"),
    r("4", "1", "I think it is the clock in the brain.", "b@x.com", "bela rao"),
    r("5", "3", "reply to pending", teacher, "Owner Person"),
  ],
  (e) => e === teacher,
);
const all = [listPage(threads), ...threads.map((x) => questionPage(x, threads)), sitemapXml(threads), JSON.stringify(threads)].join("\n");
check(threads.length === 3, "only approved questions: " + threads.length);
check(!/Secret pending|Hidden reply|reply to pending/.test(all), "pending posts never appear");
check(!/@x\.com|asha\.v@|example\.com/.test(all), "no e-mail address anywhere");
check(!/98765|43210/.test(all), "no phone number");
check(all.includes("Asha Verma") && all.includes("Rahul Kumar Singh") && all.includes("Bela Rao") && all.includes("Owner Person"), "writers are shown by full name");
check(!/open-student-profile|profile\/view|href="[^"]*profile/i.test(all), "no profile can be opened");
const rendered = [listPage(threads), ...threads.map((x) => questionPage(x, threads)), sitemapXml(threads)].join("\n");
check(!/<script>alert|<b>x<\/b>|javascript:alert/.test(rendered), "user text cannot become code");
const pages = threads.map((x) => questionPage(x, threads));
for (const p of [...pages, listPage(threads)]) {
  const scripts = p.match(/<script[\s\S]*?<\/script>/g) || [];
  check(scripts.length === 1 && scripts[0].startsWith('<script type="application/ld+json">'), "one data block only");
  const data = JSON.parse(scripts[0].replace(/^<script[^>]*>|<\/script>$/g, ""));
  check(data["@context"] === "https://schema.org", "structured data reads back");
  check(/<title>[^<]{10,}<\/title>/.test(p) && /<meta name="description" content="[^"]{10,}"/.test(p) && p.includes(`<link rel="canonical" href="${SITE}/forum`), "title, description and address for search engines");
  check(p.includes('href="/"') && p.includes("Conceptual Learning Online"), "links back to the site");
}
const sleep = threads.find((x) => x.id === "1")!;
check(sleep.question.startsWith("How does your body") && sleep.topic === "Biology", "a one word title is the subject, the question comes from the text");
check(sleep.path === "/forum/1/how-does-your-body-know-it-is-time-to-sleep", "address from the question: " + sleep.path);
check(sleep.answers.length === 2 && sleep.followUps.length === 1 && sleep.answers[0].author === "Owner Person" && sleep.answers[0].isTeacher && sleep.answers[1].author === "Bela Rao" && !sleep.answers[1].isTeacher && sleep.author === "Asha Verma", "answers, the asker's follow-up and the names");
const sleepPage = questionPage(sleep, threads);
check(sleepPage.includes('aria-hidden="true">AV</span>') && sleepPage.includes('aria-hidden="true">BR</span>') && sleepPage.includes('<b>Owner Person</b><span class="tag">Teacher</span>') && !/<a [^>]*>\s*(Asha Verma|Bela Rao|Owner Person)/.test(sleepPage), "each writer has an icon and a name that is not a link");
const withPhoto = toPublicThreads([t("1", "A question with a teacher photo here", "body of the question")], [r("1", "1", "answer", teacher, "Rohit (Owner/Admin)"), r("4", "1", "mine", "b@x.com", "bela rao")], (e) => e === teacher, () => "/forum/photo/abc123");
const photoPage = questionPage(withPhoto[0], withPhoto);
check(withPhoto[0].answers[0].author === "Rohit" && photoPage.includes('<img class="av" src="/forum/photo/abc123"') && withPhoto[0].photo === null && withPhoto[0].answers[1].photo === null, "a teacher's photo is shown and a student's never is");
const ld = JSON.parse(questionPage(sleep, threads).match(/ld\+json">([\s\S]*?)<\/script>/)![1]).mainEntity;
check(ld.answerCount === 2 && ld.acceptedAnswer.text.includes("pineal") && ld.suggestedAnswer.length === 1 && ld.acceptedAnswer.url.endsWith("#answer-1") && ld.suggestedAnswer[0].url.endsWith("#answer-2"), "question and answers described for search engines");
check(threads.find((x) => x.id === "2")!.imageUrl && !threads.find((x) => x.id === "4")!.imageUrl, "only pictures from the forum's own store");
const map = sitemapXml(threads);
check((map.match(/<loc>/g) || []).length === 5 + SYLLABUS_PATHS.length && map.includes(`<loc>${SITE}/syllabus/class-6/cbse</loc>`) && map.includes(`<loc>${SITE}/forum</loc>`) && map.includes(SITE + sleep.path) && map.includes("<lastmod>2026-11-14</lastmod>"), "sitemap lists the home page, the forum, the syllabus pages and each question");
check(publicName("  rohan  gupta ", false) === "Rohan Gupta" && publicName("Hirday arora", false) === "Hirday Arora" && publicName("12345", false) === "A student" && publicName("", false) === "A student" && publicName("me@x.com", false) === "A student" && publicName("Conceptual Learning Online (Admin)", true) === "Conceptual Learning Online" && publicName("???", true) === "Conceptual Learning Online" && initials("Rahul Kumar Singh") === "RS" && initials("Vatsal") === "V", "names and initials");
check(redact("ring +91 98765-43210 now") === "ring [removed] now" && redact("the answer is 1234567 and 3.14159265358979") === "the answer is 1234567 and 3.14159265358979" && redact("a @ b.com") === "[removed]", "redaction leaves ordinary numbers");
check(slugify("√2 + ?") === "2" && slugify("???") === "question" && slugify("x".repeat(200)).length === 70, "slugs");
check(slugify('It\'s "time" to sleep') === "its-time-to-sleep" && slugify("Which hormone and which part of the brain control the feeling of being very sleepy") === "which-hormone-and-which-part-of-the-brain-control-the-feeling-of-being", "slugs keep whole words");
// many questions: a pretend database that, like the real one, never gives more than 1000 rows at a time
const uuid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const COUNT = 2600;
const manyT = Array.from({ length: COUNT }, (_, i) => ({ id: uuid(i), title: `Question number ${i} about forces and motion in daily life`, body: "details of the doubt", author_email: "s@x.com", author_name: "Sam Lee", image_url: null, status: "approved", created_at: new Date(Date.UTC(2026, 0, 1) + i * 60000).toISOString() })).reverse();
const manyR = Array.from({ length: 3100 }, (_, i) => ({ id: `r${i}`, thread_id: uuid(i % COUNT), body: `answer ${i}`, author_email: teacher, author_name: "T", image_url: null, status: "approved", created_at: new Date(Date.UTC(2026, 2, 1) + i * 60000).toISOString() }));
let largest = 0;
const source: ForumSource = {
  countThreads: async () => manyT.length,
  threads: async (from, count) => manyT.slice(from, from + Math.min(count, 1000)),
  thread: async (id) => manyT.find((x) => x.id === id) || null,
  replies: async (ids, from, count) => { if (ids) largest = Math.max(largest, ids.length); return manyR.filter((x) => !ids || ids.includes(x.thread_id)).slice(from, from + Math.min(count, 1000)); },
};
const isT = (e: string) => e === teacher;
const p1 = await forumResponse(source, isT, {});
check(p1.status === 200 && (p1.body.match(/class="card"><h2>/g) || []).length === PER_PAGE && p1.body.includes("Page 1 of 104") && p1.body.includes('rel="next" href="/forum?page=2"') && !p1.body.includes('rel="prev"') && p1.body.includes(`Question number ${COUNT - 1} `), "first page of many");
const last = await forumResponse(source, isT, { page: "104" });
check(last.status === 200 && last.body.includes("Question number 0 ") && last.body.includes('rel="prev" href="/forum?page=103"') && !last.body.includes('rel="next"') && last.body.includes(`<link rel="canonical" href="${SITE}/forum?page=104">`) && last.body.includes("(page 104)") && last.body.includes('"position":2576'), "last page of many");
check((await forumResponse(source, isT, { page: "105" })).status === 404 && (await forumResponse(source, isT, { page: "abc" })).status === 404 && (await forumResponse(source, isT, { page: "0" })).status === 404 && (await forumResponse(source, isT, { page: "1" })).location === "/forum", "page numbers that do not exist");
const oldest = await forumResponse(source, isT, { id: uuid(0) });
check(oldest.status === 301 && oldest.location === `/forum/${uuid(0)}/question-number-0-about-forces-and-motion-in-daily-life`, "address without words moves: " + oldest.location);
const old = await forumResponse(source, isT, { id: uuid(0), slug: oldest.location!.split("/")[3] });
check(old.status === 200 && old.body.includes("answer 0") && old.body.includes("answer 2600") && old.body.includes("More questions"), "the oldest question, with every answer");
check((await forumResponse(source, isT, { id: "not-a-real-id" })).status === 404 && (await forumResponse(source, isT, { id: uuid(999999) })).status === 404, "unknown questions");
const big = await sitemapResponse(source, isT);
check(big.status === 200 && (big.body.match(/<loc>/g) || []).length === COUNT + 2 + SYLLABUS_PATHS.length, "the site map lists every question: " + (big.body.match(/<loc>/g) || []).length);
check(largest <= 100, "questions are asked for in small groups: " + largest);
check((await everyRow(async (from) => (from < 7 ? [from, from + 1, from + 2].slice(0, 7 - from) : []))).length === 7, "every row is collected even when fewer arrive than asked for");

// telling Bing: only our public addresses, only from the live site, and a failure never disturbs anything
const msg = indexNowMessage(["/forum", "/forum", "//evil.example/x", "https://evil.example/", `/forum/${uuid(1)}/q`]);
check(msg.host === "www.conceptuallearning.online" && JSON.stringify(msg.urlList) === JSON.stringify([`${SITE}/forum`, `${SITE}/forum/${uuid(1)}/q`]) && msg.keyLocation === `${SITE}/${INDEXNOW_KEY}.txt`, "message to the search engine: " + JSON.stringify(msg));
check(readFileSync(`public/${INDEXNOW_KEY}.txt`, "utf8").trim() === INDEXNOW_KEY, "the key file is published and holds the key");
const sent: any[] = [];
const fake = (async (url: string, init: any) => { sent.push([url, JSON.parse(init.body)]); return { status: 200 }; }) as any;
check((await tellSearchEngines(["/forum"], { live: false, send: fake })) === null && sent.length === 0, "nothing is sent outside the live site");
check((await tellSearchEngines(["/forum"], { live: true, send: fake })) === 200 && sent.length === 1 && sent[0][0] === INDEXNOW_URL && sent[0][1].urlList[0] === `${SITE}/forum`, "sent from the live site");
check((await tellSearchEngines(["/forum"], { live: true, send: (async () => { throw new Error("down"); }) as any })) === null, "a search engine that is down is ignored");
console.log(bad ? `${bad} problem(s)` : "all public forum checks pass");
process.exit(bad ? 1 : 0);
