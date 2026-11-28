"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { orgIsActive } from "@/lib/commerce/team";

export async function acceptInviteAction(fd: FormData) {
  const token = z.string().min(10).max(200).safeParse(fd.get("token"));
  if (!token.success) redirect("/dashboard");
  const path = `/invite/${encodeURIComponent(token.data)}`;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(path)}`);

  const m = await db.membership.findUnique({ where: { inviteToken: token.data }, include: { org: true } });
  // Re-validate everything the page showed; bounce back to it for the explanation.
  if (!m || m.status !== "INVITED" || !orgIsActive(m.org) || m.email.toLowerCase() !== user.email.toLowerCase()) redirect(path);

  const res = await db.membership.updateMany({
    where: { id: m.id, status: "INVITED", inviteToken: token.data },
    data: { status: "ACTIVE", userId: user.id, joinedAt: new Date(), inviteToken: null },
  });
  console.info(`[team] ${user.email} ${res.count ? "joined" : "could not join"} org ${m.orgId}`);
  redirect("/dashboard");
}
