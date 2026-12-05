// Moves profile photos that are still stored under an e-mail address to random paths (see avatarPaths.ts).
// It changes LIVE data only with --apply or --reverse. Output is counts only: no e-mail address or file path.
//
//   npx tsx scripts/move-avatar-paths.mts                    count only, changes nothing
//   npx tsx scripts/move-avatar-paths.mts --apply <count>    move; <count> must equal the number just reported
//   npx tsx scripts/move-avatar-paths.mts --reverse <name>   put back, using the mapping saved by --apply
//
// The old-to-new mapping holds the old paths, so it is saved only in the PRIVATE "downloads" storage folder.
import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import { AVATAR_BUCKET, planAvatarMoves, applyAvatarMoves, reverseAvatarMoves } from "../avatarPaths.js";
import type { AvatarStore, AvatarMove } from "../avatarPaths.js";

const MAPPING_BUCKET = "downloads";
const MAPPING_PREFIX = "avatar-path-mapping-";
const hide = (text: string) => text.replace(/\S*(@|%40)\S*/g, "<hidden>");
const fail = (message: string): never => { console.error(hide(message)); process.exit(1); };

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) fail("Missing the storage settings in .env");
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const bucket = supabase.storage.from(AVATAR_BUCKET);

async function listFolder(folder: string): Promise<string[]> {
  const files: string[] = [];
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await bucket.list(folder, { limit: 1000, offset, sortBy: { column: "name", order: "asc" } });
    if (error) throw new Error("could not list photos: " + error.message);
    for (const entry of data || []) {
      const path = folder ? `${folder}/${entry.name}` : entry.name;
      if (entry.id === null) files.push(...(await listFolder(path)));
      else if (entry.name !== ".emptyFolderPlaceholder") files.push(path);
    }
    if (!data || data.length < 1000) return files;
  }
}

const store: AvatarStore = {
  listFiles: () => listFolder(""),
  async photoUrls() {
    const urls: string[] = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await supabase.from("users").select("photo_url").not("photo_url", "is", null).order("email").range(from, from + 999);
      if (error) throw new Error("could not read accounts: " + error.message);
      urls.push(...(data || []).map((u: any) => u.photo_url as string));
      if (!data || data.length < 1000) return urls;
    }
  },
  async copy(from, to) {
    const { error } = await bucket.copy(from, to);
    if (error) throw new Error("copy failed: " + error.message);
  },
  async remove(path) {
    const { error } = await bucket.remove([path]);
    if (error) throw new Error("remove failed: " + error.message);
  },
  publicUrl: (path) => bucket.getPublicUrl(path).data.publicUrl,
  async replacePhotoUrl(from, to) {
    const { error } = await supabase.from("users").update({ photo_url: to }).eq("photo_url", from);
    if (error) throw new Error("account update failed: " + error.message);
  },
};

async function requirePrivateMappingBucket() {
  const { data, error } = await supabase.storage.getBucket(MAPPING_BUCKET);
  if (error || !data) fail("The private folder for the mapping was not found. Nothing was changed.");
  if (data!.public) fail("The folder for the mapping is public. Nothing was changed.");
}

function report(result: { done: number; failures: { index: number; message: string }[] }, verb: string) {
  console.log(`${verb}: ${result.done}`);
  console.log(`failed: ${result.failures.length}`);
  for (const f of result.failures.slice(0, 10)) console.log(`  item ${f.index + 1}: ${hide(f.message)}`);
}

const [mode, argument] = process.argv.slice(2);
try {
  if (mode === "--reverse") {
    if (!argument || !argument.startsWith(MAPPING_PREFIX)) fail("Give the mapping name that --apply printed.");
    await requirePrivateMappingBucket();
    const { data, error } = await supabase.storage.from(MAPPING_BUCKET).download(argument);
    if (error || !data) fail("That mapping could not be read.");
    const moves = JSON.parse(await data!.text()) as AvatarMove[];
    report(await reverseAvatarMoves(store, moves), "photos put back");
  } else {
    const plan = await planAvatarMoves(store);
    console.log(`photo files to move: ${plan.moves.length}`);
    console.log(`  current profile photos: ${plan.inUse}`);
    console.log(`  old replaced photos: ${plan.unused}`);
    console.log(`accounts pointing at a missing old file: ${plan.missing}`);
    if (mode !== "--apply") {
      console.log("Count only. Nothing was changed.");
    } else {
      if (Number(argument) !== plan.moves.length) fail("The count given does not match. Nothing was changed.");
      if (plan.moves.length) {
        await requirePrivateMappingBucket();
        const name = `${MAPPING_PREFIX}${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
        const { error } = await supabase.storage.from(MAPPING_BUCKET).upload(name, Buffer.from(JSON.stringify(plan.moves)), { contentType: "application/json" });
        if (error) fail("The mapping could not be saved, so nothing was changed: " + error.message);
        console.log(`mapping saved: ${name}`);
        report(await applyAvatarMoves(store, plan.moves), "photos moved");
      }
    }
  }
} catch (e: any) {
  fail(String(e?.message || e));
}
