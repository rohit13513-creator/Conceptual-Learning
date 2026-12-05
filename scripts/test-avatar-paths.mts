// Profile photo paths must not identify the student, and moving old photos must be reversible.
// Runs on a pretend store in memory: no live data is touched.
import assert from "node:assert/strict";
import { newAvatarPath, isRandomAvatarPath, avatarPathOfUrl, planAvatarMoves, applyAvatarMoves, reverseAvatarMoves } from "../avatarPaths.js";
import type { AvatarStore } from "../avatarPaths.js";

const BASE = "https://x.example/storage/v1/object/public/avatars/";
const url = (p: string) => BASE + encodeURI(p);

assert.ok(isRandomAvatarPath(newAvatarPath("image/png")));
assert.ok(newAvatarPath("image/webp").endsWith(".webp"));
assert.notEqual(newAvatarPath("image/jpeg"), newAvatarPath("image/jpeg"));
assert.equal(avatarPathOfUrl(url("a@b.test/1-me.jpg")), "a@b.test/1-me.jpg");
assert.equal(avatarPathOfUrl("https://elsewhere.example/p.jpg"), null);

const randomAlready = newAvatarPath("image/jpeg");
const files = new Map<string, string>([
  ["one@example.test/1-me.jpg", "A"],
  ["two@example.test/1-old.png", "B-old"],
  ["two@example.test/2-new.png", "B"],
  [randomAlready, "C"],
]);
const accounts = [url("one@example.test/1-me.jpg"), url("two@example.test/2-new.png"), url(randomAlready), url("gone@example.test/1-x.jpg")];
let failRemoveOf = "";
const store: AvatarStore = {
  listFiles: async () => [...files.keys()],
  photoUrls: async () => [...accounts],
  copy: async (from, to) => { assert.ok(files.has(from)); files.set(to, files.get(from)!); },
  remove: async (path) => { if (path === failRemoveOf) throw new Error("remove failed"); files.delete(path); },
  publicUrl: url,
  replacePhotoUrl: async (from, to) => { accounts.forEach((a, i) => { if (a === from) accounts[i] = to; }); },
};
const snapshot = () => ({ files: [...files].sort(), accounts: [...accounts] });
const before = snapshot();

const plan = await planAvatarMoves(store);
assert.deepEqual([plan.moves.length, plan.inUse, plan.unused, plan.missing], [3, 2, 1, 1]);
assert.deepEqual(snapshot(), before, "planning changes nothing");

const applied = await applyAvatarMoves(store, plan.moves);
assert.deepEqual([applied.done, applied.failures.length], [3, 0]);
assert.ok([...files.keys()].every(isRandomAvatarPath), "no old-style file left");
assert.equal(files.get(avatarPathOfUrl(accounts[0])!), "A");
assert.equal(files.get(avatarPathOfUrl(accounts[1])!), "B");
assert.equal(accounts[2], before.accounts[2], "an already random photo is left alone");

const reversed = await reverseAvatarMoves(store, plan.moves);
assert.deepEqual([reversed.done, reversed.failures.length], [3, 0]);
assert.deepEqual(snapshot(), before, "reversing restores files and accounts");

// A failure part of the way through leaves every account with a working photo, and can still be reversed.
const second = await planAvatarMoves(store);
failRemoveOf = "one@example.test/1-me.jpg";
const partly = await applyAvatarMoves(store, second.moves);
assert.deepEqual([partly.done, partly.failures.length], [2, 1]);
assert.ok(accounts.slice(0, 3).every((a) => files.has(avatarPathOfUrl(a)!)), "every account still has its file");
failRemoveOf = "";
await reverseAvatarMoves(store, second.moves);
assert.deepEqual(snapshot(), before);

console.log("avatar path checks passed");
