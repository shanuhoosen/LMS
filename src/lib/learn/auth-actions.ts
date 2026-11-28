"use server";

import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { createSession, hashPassword, verifyPassword } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
import { site } from "@/config/site";
import { safeNext } from "./safe-next";
import { rateLimit, resetRateLimit } from "./rate-limit";
import { clientIp } from "./request";
import { dummyHash, findUsableResetToken, hashToken } from "./reset-tokens";

export type FormState = {
  error?: string;
  fieldErrors?: Partial<Record<string, string>>;
  message?: string;
  values?: Record<string, string>;
};

const MIN_PASSWORD = 8;
const str = (fd: FormData, k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string) : "");

const signupSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(80, "That name is a little long."),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(200),
  password: z.string().min(MIN_PASSWORD, `Use at least ${MIN_PASSWORD} characters.`).max(200),
  terms: z.literal("on", { errorMap: () => ({ message: "Please accept the terms and privacy policy to continue." }) }),
  marketing: z.string().optional(),
});

function firstErrors(err: z.ZodError) {
  const out: Record<string, string> = {};
  for (const i of err.issues) {
    const k = String(i.path[0]);
    out[k] ??= i.message;
  }
  return out;
}

export async function signup(_prev: FormState, fd: FormData): Promise<FormState> {
  const next = safeNext(str(fd, "next"));
  const values = { name: str(fd, "name"), email: str(fd, "email"), marketing: str(fd, "marketing") };
  const parsed = signupSchema.safeParse({
    name: values.name, email: values.email, password: str(fd, "password"),
    terms: fd.get("terms") ?? undefined, marketing: values.marketing || undefined,
  });
  if (!parsed.success) return { fieldErrors: firstErrors(parsed.error), values };

  const limit = rateLimit(`signup:${await clientIp()}`, 20);
  if (!limit.ok) return { error: "Too many sign-up attempts. Please try again in a few minutes.", values };

  const { name, email, password, marketing } = parsed.data;
  try {
    const user = await db.user.create({
      data: { name, email, passwordHash: await hashPassword(password), marketingOptIn: marketing === "on" },
    });
    await createSession(user.id);
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { fieldErrors: { email: "An account with this email already exists. Try logging in instead." }, values };
    }
    console.error("[signup]", e);
    return { error: "Something went wrong creating your account. Please try again.", values };
  }
  redirect(next);
}

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const next = safeNext(str(fd, "next"));
  const email = str(fd, "email").trim().toLowerCase();
  const password = str(fd, "password");
  const values = { email };
  if (!email || !password) return { error: "Please enter your email and password.", values };

  const key = `login:${email}|${await clientIp()}`;
  const limit = rateLimit(key, 10);
  if (!limit.ok) {
    const mins = Math.max(1, Math.ceil(limit.retryAfterSec / 60));
    return { error: `Too many attempts. Please wait about ${mins} minute${mins === 1 ? "" : "s"} and try again.`, values };
  }

  const user = await db.user.findUnique({ where: { email } });
  const ok = await verifyPassword(password, user?.passwordHash ?? (await dummyHash()));
  if (!user || !ok) return { error: "That email and password combination didn't work.", values };

  resetRateLimit(key);
  await createSession(user.id);
  redirect(next);
}

export async function requestPasswordReset(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email").trim().toLowerCase();
  const generic: FormState = {
    message: "If an account exists for that email, we've sent a link to reset your password. It expires in 1 hour.",
  };
  if (!z.string().email().safeParse(email).success) return { fieldErrors: { email: "Please enter a valid email address." }, values: { email } };

  const limit = rateLimit(`reset:${email}|${await clientIp()}`, 5);
  if (!limit.ok) return generic;

  const user = await db.user.findUnique({ where: { email } });
  if (user) {
    const token = randomBytes(32).toString("hex");
    await db.passwordResetToken.create({
      data: { token: hashToken(token), userId: user.id, expiresAt: new Date(Date.now() + 60 * 60 * 1000) },
    });
    const link = `${site.url}/reset-password?token=${token}`;
    await sendEmail({
      to: user.email,
      subject: `Reset your ${site.name} password`,
      text: `Hi ${user.name},\n\nWe received a request to reset your ${site.name} password. Use the link below within the next hour:\n\n${link}\n\nIf you didn't ask for this, you can safely ignore this email.\n\n${site.name}`,
    }).catch((e) => console.error("[reset email]", e));
  }
  return generic;
}

export async function resetPassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const token = str(fd, "token");
  const password = str(fd, "password");
  const confirm = str(fd, "confirm");
  if (password.length < MIN_PASSWORD) return { fieldErrors: { password: `Use at least ${MIN_PASSWORD} characters.` } };
  if (password !== confirm) return { fieldErrors: { confirm: "The passwords don't match." } };

  const row = await findUsableResetToken(token);
  if (!row) return { error: "This reset link is invalid or has expired. Please request a new one." };

  const now = new Date();
  const passwordHash = await hashPassword(password);
  const claimed = await db.$transaction(async (tx) => {
    // Atomically claim the token so it can only be used once.
    const res = await tx.passwordResetToken.updateMany({ where: { token: row.token, usedAt: null }, data: { usedAt: now } });
    if (res.count !== 1) return false;
    await tx.user.update({ where: { id: row.userId }, data: { passwordHash } });
    await tx.passwordResetToken.updateMany({ where: { userId: row.userId, usedAt: null }, data: { usedAt: now } });
    return true;
  });
  if (!claimed) return { error: "This reset link has already been used. Please request a new one." };

  await createSession(row.userId);
  redirect("/dashboard?reset=1");
}
