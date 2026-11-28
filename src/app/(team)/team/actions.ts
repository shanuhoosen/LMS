"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { withFlash } from "@/lib/commerce/flash";
import { MANAGER_ROLES, newInviteToken, orgIsActive, parseEmailList, sendInviteEmail } from "@/lib/commerce/team";

const TEAM = "/team";
const done = (kind: "notice" | "error", msg: string): never => {
  revalidatePath(TEAM);
  redirect(withFlash(TEAM, kind, msg));
};

/** Re-check on every action: the caller must be an ACTIVE OWNER/MANAGER of this org. */
async function authorise(orgId: unknown) {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(TEAM)}`);
  const id = z.string().min(1).max(64).safeParse(orgId);
  if (!id.success) return done("error", "Unknown organisation.");
  const me = await db.membership.findFirst({
    where: { orgId: id.data, userId: user.id, status: "ACTIVE", role: { in: [...MANAGER_ROLES] } },
    include: { org: true },
  });
  if (!me) return done("error", "You don't have permission to manage that organisation.");
  return { user, me, org: me.org };
}

async function targetMembership(orgId: string, membershipId: unknown) {
  const id = z.string().min(1).max(64).safeParse(membershipId);
  if (!id.success) return done("error", "Unknown member.");
  const m = await db.membership.findUnique({ where: { id: id.data } });
  if (!m || m.orgId !== orgId) return done("error", "That member isn't part of your organisation.");
  return m;
}

export async function renameOrgAction(fd: FormData) {
  const { org } = await authorise(fd.get("orgId"));
  const name = z.string().trim().min(2, "Name must be at least 2 characters.").max(80, "Name must be 80 characters or fewer.").safeParse(fd.get("name"));
  if (!name.success) return done("error", name.error.issues[0].message);
  await db.organization.update({ where: { id: org.id }, data: { name: name.data } });
  done("notice", "Organisation name updated.");
}

export async function inviteMembersAction(fd: FormData) {
  const { user, org } = await authorise(fd.get("orgId"));
  if (!orgIsActive(org)) return done("error", "Your team plan has expired. Renew it to invite members.");
  const role = z.enum(["MEMBER", "MANAGER"]).catch("MEMBER").parse(fd.get("role"));
  const raw = z.string().max(20000).catch("").parse(fd.get("emails"));
  const { valid, invalid } = parseEmailList(raw);
  if (valid.length === 0) return done("error", invalid.length ? `No valid email addresses found (check: ${invalid.slice(0, 3).join(", ")}).` : "Enter at least one email address.");

  const existing = await db.membership.findMany({ where: { orgId: org.id, email: { in: valid } } });
  const byEmail = new Map(existing.map((m) => [m.email.toLowerCase(), m]));
  const already = valid.filter((e) => { const m = byEmail.get(e); return m && m.status !== "REMOVED"; });
  const toInvite = valid.filter((e) => !already.includes(e));

  const used = await db.membership.count({ where: { orgId: org.id, status: { in: ["ACTIVE", "INVITED"] } } });
  const free = org.seats - used;
  if (toInvite.length > free) {
    return done("error", `You have ${Math.max(0, free)} seat${free === 1 ? "" : "s"} left but tried to invite ${toInvite.length}. Add seats or remove someone first.`);
  }

  for (const email of toInvite) {
    const token = newInviteToken();
    const prev = byEmail.get(email);
    if (prev) {
      await db.membership.update({ where: { id: prev.id }, data: { status: "INVITED", role, inviteToken: token, userId: null, joinedAt: null } });
    } else {
      await db.membership.create({ data: { orgId: org.id, email, role, status: "INVITED", inviteToken: token } });
    }
    await sendInviteEmail({ to: email, token, orgName: org.name, inviterName: user.name, expiresAt: org.expiresAt });
  }

  const parts = [];
  if (toInvite.length) parts.push(`Invited ${toInvite.length} ${toInvite.length === 1 ? "person" : "people"}.`);
  if (already.length) parts.push(`Skipped ${already.length} already on the team (${already.slice(0, 3).join(", ")}${already.length > 3 ? "…" : ""}).`);
  if (invalid.length) parts.push(`Ignored ${invalid.length} invalid address${invalid.length === 1 ? "" : "es"}.`);
  done(toInvite.length ? "notice" : "error", parts.join(" "));
}

export async function resendInviteAction(fd: FormData) {
  const { user, org } = await authorise(fd.get("orgId"));
  const m = await targetMembership(org.id, fd.get("membershipId"));
  if (m.status !== "INVITED") return done("error", "Only pending invitations can be resent.");
  if (!orgIsActive(org)) return done("error", "Your team plan has expired. Renew it before resending invitations.");
  const token = m.inviteToken ?? newInviteToken();
  if (!m.inviteToken) await db.membership.update({ where: { id: m.id }, data: { inviteToken: token } });
  await sendInviteEmail({ to: m.email, token, orgName: org.name, inviterName: user.name, expiresAt: org.expiresAt });
  done("notice", `Invitation resent to ${m.email}.`);
}

export async function revokeInviteAction(fd: FormData) {
  const { org } = await authorise(fd.get("orgId"));
  const m = await targetMembership(org.id, fd.get("membershipId"));
  if (m.status !== "INVITED") return done("error", "Only pending invitations can be revoked.");
  await db.membership.update({ where: { id: m.id }, data: { status: "REMOVED", inviteToken: null } });
  done("notice", `Invitation for ${m.email} revoked. The seat is free again.`);
}

export async function changeRoleAction(fd: FormData) {
  const { me, org } = await authorise(fd.get("orgId"));
  const m = await targetMembership(org.id, fd.get("membershipId"));
  const role = z.enum(["MEMBER", "MANAGER"]).safeParse(fd.get("role"));
  if (!role.success) return done("error", "Choose a valid role.");
  if (m.role === "OWNER") return done("error", "The owner's role can't be changed.");
  if (m.id === me.id) return done("error", "You can't change your own role.");
  if (m.status === "REMOVED") return done("error", "That person is no longer on the team.");
  await db.membership.update({ where: { id: m.id }, data: { role: role.data } });
  done("notice", `${m.email} is now a ${role.data === "MANAGER" ? "manager" : "member"}.`);
}

export async function removeMemberAction(fd: FormData) {
  const { me, org } = await authorise(fd.get("orgId"));
  const m = await targetMembership(org.id, fd.get("membershipId"));
  if (m.role === "OWNER") return done("error", "The owner can't be removed.");
  if (m.id === me.id) return done("error", "You can't remove yourself. Ask the owner to do it.");
  if (m.status !== "ACTIVE") return done("error", "That person isn't an active member.");
  await db.membership.update({ where: { id: m.id }, data: { status: "REMOVED", inviteToken: null } });
  done("notice", `${m.email} was removed and their seat is free again.`);
}
