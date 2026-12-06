import crypto from "node:crypto";

// A student's public reference: what leaderboards and the forum send to other students instead of the e-mail address.
// It is the e-mail address locked with a key that only the server has (SESSION_SECRET), so nobody can read an address
// out of it, but the server can open it again when a student taps a name to see that student's profile card.
// The same address always gives the same reference, so the website can tell "this is me" and use it as a list key.

export function makeStudentRefs(secret: string) {
  if (!secret) throw new Error("A secret is required for student references.");
  const lockKey = crypto.createHash("sha256").update("student-ref-lock:" + secret).digest();
  const nonceKey = crypto.createHash("sha256").update("student-ref-nonce:" + secret).digest();
  return {
    refOf(email: string): string {
      const clean = String(email).toLowerCase().trim();
      const nonce = crypto.createHmac("sha256", nonceKey).update(clean).digest().subarray(0, 12);
      const cipher = crypto.createCipheriv("aes-256-gcm", lockKey, nonce);
      const locked = Buffer.concat([cipher.update(clean, "utf8"), cipher.final()]);
      return Buffer.concat([nonce, cipher.getAuthTag(), locked]).toString("base64url");
    },
    // The e-mail address a reference stands for, or null for anything that is not a reference made by this server.
    emailOf(ref: string): string | null {
      try {
        const raw = Buffer.from(String(ref), "base64url");
        if (raw.length < 29 || raw.length > 400) return null;
        const decipher = crypto.createDecipheriv("aes-256-gcm", lockKey, raw.subarray(0, 12));
        decipher.setAuthTag(raw.subarray(12, 28));
        return Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
      } catch {
        return null;
      }
    },
  };
}
