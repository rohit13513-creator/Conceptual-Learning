// Checks the public Learners Adda pages (publicForum.ts): only approved posts, first names only, no e-mail addresses or phone numbers,
// nothing a user writes can become part of the page's code, and the data search engines read is correct. Run: npx tsx scripts/test-public-forum.mts
import { toPublicThreads, listPage, questionPage, sitemapXml, publicName, redact, slugify, TEACHER_LABEL, SITE } from "../publicForum.ts";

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
check(!/Verma|Kumar|Singh|rao\b|Owner Person/i.test(all), "no surnames and no teacher account name");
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
check(sleep.answers.length === 2 && sleep.followUps.length === 1 && sleep.answers[0].author === TEACHER_LABEL && sleep.answers[1].author === "Bela" && sleep.author === "Asha", "answers, the asker's follow-up and the names");
const ld = JSON.parse(questionPage(sleep, threads).match(/ld\+json">([\s\S]*?)<\/script>/)![1]).mainEntity;
check(ld.answerCount === 2 && ld.acceptedAnswer.text.includes("pineal") && ld.suggestedAnswer.length === 1 && ld.acceptedAnswer.url.endsWith("#answer-1") && ld.suggestedAnswer[0].url.endsWith("#answer-2"), "question and answers described for search engines");
check(threads.find((x) => x.id === "2")!.imageUrl && !threads.find((x) => x.id === "4")!.imageUrl, "only pictures from the forum's own store");
const map = sitemapXml(threads);
check((map.match(/<loc>/g) || []).length === 5 && map.includes(`<loc>${SITE}/forum</loc>`) && map.includes(SITE + sleep.path) && map.includes("<lastmod>2026-11-14</lastmod>"), "sitemap lists the home page, the forum and each question");
check(publicName("  rohan  gupta ", false) === "Rohan" && publicName("12345", false) === "A student" && publicName("", false) === "A student" && publicName("Any Name", true) === TEACHER_LABEL, "names");
check(redact("ring +91 98765-43210 now") === "ring [removed] now" && redact("the answer is 1234567 and 3.14159265358979") === "the answer is 1234567 and 3.14159265358979" && redact("a @ b.com") === "[removed]", "redaction leaves ordinary numbers");
check(slugify("√2 + ?") === "2" && slugify("???") === "question" && slugify("x".repeat(200)).length === 70, "slugs");
check(slugify('It\'s "time" to sleep') === "its-time-to-sleep" && slugify("Which hormone and which part of the brain control the feeling of being very sleepy") === "which-hormone-and-which-part-of-the-brain-control-the-feeling-of-being", "slugs keep whole words");
console.log(bad ? `${bad} problem(s)` : "all public forum checks pass");
process.exit(bad ? 1 : 0);
