import "server-only";
import { createHash } from "node:crypto";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth";

/** Reset tokens are stored hashed; only the emailed link contains the raw token. */
export const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");

/** Returns the token row if it's unused and unexpired, else null. */
export async function findUsableResetToken(token: string) {
  if (!/^[a-f0-9]{64}$/.test(token)) return null;
  const row = await db.passwordResetToken.findUnique({ where: { token: hashToken(token) } });
  if (!row || row.usedAt || row.expiresAt <= new Date()) return null;
  return row;
}

let dummy: Promise<string> | null = null;
/** A real bcrypt hash to compare against when the user doesn't exist (equalises timing). */
export function dummyHash() {
  return (dummy ??= hashPassword("not-a-real-password-" + Math.random()));
}
