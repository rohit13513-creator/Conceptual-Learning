// Where profile photos are stored. A photo's public address is seen by other logged-in students (leaderboards,
// profile cards), so the file path must say nothing about whose it is: a random id, never the e-mail address and
// never the name of the file the student picked.
import crypto from "node:crypto";

export const AVATAR_BUCKET = "avatars";

const EXTENSION_OF_TYPE: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const RANDOM_PATH = /^u\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/;

export function newAvatarPath(mimetype: string): string {
  return `u/${crypto.randomUUID()}.${EXTENSION_OF_TYPE[mimetype] || "jpg"}`;
}

export const isRandomAvatarPath = (path: string) => RANDOM_PATH.test(path);

// The path inside the bucket that a stored photo address points to, or null for an address that is not ours.
export function avatarPathOfUrl(url: string): string | null {
  const marker = `/storage/v1/object/public/${AVATAR_BUCKET}/`;
  const at = url.indexOf(marker);
  if (at < 0) return null;
  try {
    return decodeURIComponent(url.slice(at + marker.length).split("?")[0]) || null;
  } catch {
    return null;
  }
}

// ── Moving the photos that are still stored under an e-mail address ──

export interface AvatarStore {
  listFiles(): Promise<string[]>; // every file path in the bucket
  photoUrls(): Promise<string[]>; // users.photo_url of everyone who has one
  copy(from: string, to: string): Promise<void>;
  remove(path: string): Promise<void>;
  publicUrl(path: string): string;
  replacePhotoUrl(from: string, to: string): Promise<void>; // only rows that still hold `from`
}

export interface AvatarMove {
  from: string;
  to: string;
  toUrl: string;
  fromUrls: string[]; // the addresses saved on accounts that point at this file (empty: an old, replaced photo)
}

export interface AvatarPlan {
  moves: AvatarMove[];
  inUse: number; // files that are somebody's current photo
  unused: number; // old photos nobody's account points to any more
  missing: number; // accounts pointing at an old-style address where no file exists
}

export async function planAvatarMoves(store: AvatarStore): Promise<AvatarPlan> {
  const files = await store.listFiles();
  const urlsByPath = new Map<string, Set<string>>();
  let missing = 0;
  const present = new Set(files);
  for (const url of await store.photoUrls()) {
    const path = avatarPathOfUrl(url);
    if (!path || isRandomAvatarPath(path)) continue;
    if (!present.has(path)) { missing++; continue; }
    if (!urlsByPath.has(path)) urlsByPath.set(path, new Set());
    urlsByPath.get(path)!.add(url);
  }
  const moves = files.filter((f) => !isRandomAvatarPath(f)).map((from) => {
    const ext = (from.split(".").pop() || "").toLowerCase();
    const to = newAvatarPath(ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg");
    return { from, to, toUrl: store.publicUrl(to), fromUrls: [...(urlsByPath.get(from) || [])] };
  });
  const inUse = moves.filter((m) => m.fromUrls.length).length;
  return { moves, inUse, unused: moves.length - inUse, missing };
}

// Copy first, then point the account at the copy, and only then remove the old file, so a failure part of the way
// through never leaves a student without a photo. The caller must have saved `moves` before calling this.
export async function applyAvatarMoves(store: AvatarStore, moves: AvatarMove[]) {
  const failures: { index: number; message: string }[] = [];
  let done = 0;
  for (const [index, move] of moves.entries()) {
    try {
      await store.copy(move.from, move.to);
      for (const url of move.fromUrls) await store.replacePhotoUrl(url, move.toUrl);
      await store.remove(move.from);
      done++;
    } catch (e: any) {
      failures.push({ index, message: String(e?.message || e) });
    }
  }
  return { done, failures };
}

// Puts everything back as the saved mapping describes it. Moves that never happened are left alone.
export async function reverseAvatarMoves(store: AvatarStore, moves: AvatarMove[]) {
  const failures: { index: number; message: string }[] = [];
  const present = new Set(await store.listFiles());
  let done = 0;
  for (const [index, move] of moves.entries()) {
    if (!present.has(move.to)) continue;
    try {
      if (!present.has(move.from)) await store.copy(move.to, move.from);
      for (const url of move.fromUrls) await store.replacePhotoUrl(move.toUrl, url);
      await store.remove(move.to);
      done++;
    } catch (e: any) {
      failures.push({ index, message: String(e?.message || e) });
    }
  }
  return { done, failures };
}
