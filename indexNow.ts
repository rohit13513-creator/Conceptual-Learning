// Tells Bing (and the other search engines that use IndexNow; Google does not) when a public Learners Adda page appears, changes or goes.
// Only the addresses of public pages are sent. The key is not a secret: it is published at /<key>.txt (public/), which is how the search
// engine knows that the message comes from this website.
import { SITE } from "./publicForum.js";

export const INDEXNOW_KEY = "7ab0d24b0fd85634f01a1c2744e06d6f";
export const INDEXNOW_URL = "https://api.indexnow.org/indexnow";

export function indexNowMessage(paths: string[]) {
  const urlList = [...new Set(paths.filter((p) => p.startsWith("/") && !p.startsWith("//")).map((p) => SITE + p))].slice(0, 10000);
  return { host: new URL(SITE).host, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList };
}

/**
 * Sends the message from the live website only. Never throws and never waits long: a search engine that is slow or down must not disturb the
 * teacher's approval. Returns the answer's status, or null when nothing was sent or no answer came.
 */
export async function tellSearchEngines(paths: string[], o: { live: boolean; send?: typeof fetch }): Promise<number | null> {
  const message = indexNowMessage(paths);
  if (!o.live || !message.urlList.length) return null;
  try {
    const r = await (o.send || fetch)(INDEXNOW_URL, { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify(message), signal: AbortSignal.timeout(4000) });
    if (r.status >= 300) console.warn("IndexNow answered", r.status);
    return r.status;
  } catch (e: any) {
    console.warn("IndexNow could not be reached:", e?.message);
    return null;
  }
}
