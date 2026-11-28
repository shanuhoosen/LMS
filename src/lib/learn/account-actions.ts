"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser, hashPassword, verifyPassword } from "@/lib/auth";
import type { FormState } from "./auth-actions";
import { rateLimit } from "./rate-limit";

export async function updateName(_prev: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Your session has expired. Please sign in again." };
  const parsed = z.string().trim().min(2, "Please enter your full name.").max(80, "That name is a little long.").safeParse(fd.get("name"));
  if (!parsed.success) return { fieldErrors: { name: parsed.error.issues[0].message }, values: { name: String(fd.get("name") ?? "") } };
  await db.user.update({ where: { id: user.id }, data: { name: parsed.data } });
  revalidatePath("/account");
  return { message: "Your name has been updated.", values: { name: parsed.data } };
}

export async function changePassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Your session has expired. Please sign in again." };
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("password") ?? "");
  const confirm = String(fd.get("confirm") ?? "");
  if (!current) return { fieldErrors: { current: "Please enter your current password." } };
  if (next.length < 8) return { fieldErrors: { password: "Use at least 8 characters." } };
  if (next !== confirm) return { fieldErrors: { confirm: "The new passwords don't match." } };
  if (!rateLimit(`pwchange:${user.id}`, 10).ok) return { error: "Too many attempts. Please try again later." };

  const row = await db.user.findUnique({ where: { id: user.id }, select: { passwordHash: true } });
  if (!row || !(await verifyPassword(current, row.passwordHash))) return { fieldErrors: { current: "Your current password is incorrect." } };
  await db.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(next) } });
  return { message: "Your password has been changed." };
}
