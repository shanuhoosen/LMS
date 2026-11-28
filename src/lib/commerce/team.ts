import "server-only";
import { randomBytes } from "node:crypto";
import { db } from "@/lib/db";
import { getCourse } from "@/lib/catalog";
import { sendEmail } from "@/lib/email";
import { site } from "@/config/site";
import { formatDate } from "./format";

export const MANAGER_ROLES = ["OWNER", "MANAGER"] as const;

export function newInviteToken(): string {
  return randomBytes(24).toString("base64url");
}

export function inviteUrl(token: string): string {
  return `${site.url.replace(/\/+$/, "")}/invite/${token}`;
}

/** The first org the user manages (ACTIVE OWNER/MANAGER membership), owners first. */
export async function getManagedMembership(userId: string) {
  const ms = await db.membership.findMany({
    where: { userId, status: "ACTIVE", role: { in: [...MANAGER_ROLES] } },
    include: { org: { include: { owner: { select: { id: true, name: true, email: true } } } } },
    orderBy: { createdAt: "asc" },
  });
  return ms.find((m) => m.role === "OWNER") ?? ms[0] ?? null;
}

export function orgIsActive(org: { expiresAt: Date | null }): boolean {
  return !!org.expiresAt && org.expiresAt > new Date();
}

export async function sendInviteEmail(opts: { to: string; token: string; orgName: string; inviterName: string; expiresAt: Date | null }) {
  const url = inviteUrl(opts.token);
  await sendEmail({
    to: opts.to,
    subject: `${opts.inviterName} invited you to ${opts.orgName} on ${site.name}`,
    text: [
      "Hi,",
      "",
      `${opts.inviterName} has invited you to join ${opts.orgName} on ${site.name}. Your seat includes every course${opts.expiresAt ? ` until ${formatDate(opts.expiresAt)}` : ""}, with certificates on completion.`,
      "",
      `Accept your invitation: ${url}`,
      "",
      `Use this email address (${opts.to}) when you sign up or log in so we can match your seat.`,
      "",
      `Questions? Contact ${site.supportEmail}.`,
    ].join("\n"),
    html: `<p>Hi,</p><p><strong>${escapeHtml(opts.inviterName)}</strong> has invited you to join <strong>${escapeHtml(opts.orgName)}</strong> on ${escapeHtml(site.name)}.</p><p><a href="${url}">Accept your invitation</a></p><p>Use this email address (${escapeHtml(opts.to)}) when you sign up or log in.</p>`,
  });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export type MemberProgress = {
  membershipId: string;
  userId: string | null;
  name: string | null;
  email: string;
  role: string;
  status: string;
  joinedAt: Date | null;
  coursesStarted: number;
  coursesCompleted: number;
  lessonsCompleted: number;
  certificates: number;
  lastActive: Date | null;
  courses: { slug: string; title: string; lessonsDone: number; lessonCount: number; completed: boolean }[];
};

/** Learning progress for every ACTIVE member of an org. */
export async function getTeamProgress(orgId: string): Promise<MemberProgress[]> {
  const members = await db.membership.findMany({
    where: { orgId, status: "ACTIVE" },
    include: { user: { select: { id: true, name: true, email: true, lastLoginAt: true } } },
    orderBy: [{ joinedAt: "asc" }],
  });
  const userIds = members.map((m) => m.userId).filter((x): x is string => !!x);
  const [progress, certs, lastQuiz] = await Promise.all([
    db.lessonProgress.findMany({ where: { userId: { in: userIds } }, select: { userId: true, courseSlug: true, completedAt: true } }),
    db.certificate.findMany({ where: { userId: { in: userIds } }, select: { userId: true, courseSlug: true } }),
    db.quizAttempt.groupBy({ by: ["userId"], where: { userId: { in: userIds } }, _max: { createdAt: true } }),
  ]);

  return members.map((m) => {
    const uid = m.userId;
    const mine = uid ? progress.filter((p) => p.userId === uid) : [];
    const myCerts = uid ? certs.filter((c) => c.userId === uid) : [];
    const certSlugs = new Set(myCerts.map((c) => c.courseSlug));
    const bySlug = new Map<string, number>();
    let last: Date | null = null;
    for (const p of mine) {
      bySlug.set(p.courseSlug, (bySlug.get(p.courseSlug) ?? 0) + 1);
      if (!last || p.completedAt > last) last = p.completedAt;
    }
    const q = lastQuiz.find((x) => x.userId === uid)?._max.createdAt ?? null;
    if (q && (!last || q > last)) last = q;
    const login = m.user?.lastLoginAt ?? null;
    if (login && (!last || login > last)) last = login;
    const slugs = new Set([...bySlug.keys(), ...certSlugs]);
    const courses = [...slugs].map((slug) => {
      const c = getCourse(slug);
      return { slug, title: c?.title ?? slug, lessonsDone: bySlug.get(slug) ?? 0, lessonCount: c?.lessonCount ?? 0, completed: certSlugs.has(slug) };
    });
    return {
      membershipId: m.id,
      userId: uid,
      name: m.user?.name ?? null,
      email: m.user?.email ?? m.email,
      role: m.role,
      status: m.status,
      joinedAt: m.joinedAt,
      coursesStarted: slugs.size,
      coursesCompleted: certSlugs.size,
      lessonsCompleted: mine.length,
      certificates: myCerts.length,
      lastActive: last,
      courses,
    };
  });
}

/** Split a bulk email list on commas, semicolons, whitespace and newlines. */
export function parseEmailList(raw: string): { valid: string[]; invalid: string[] } {
  const tokens = raw.split(/[\s,;]+/).map((s) => s.trim().replace(/^<|>$/g, "").toLowerCase()).filter(Boolean);
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const valid = [...new Set(tokens.filter((t) => re.test(t) && t.length <= 254))];
  const invalid = [...new Set(tokens.filter((t) => !re.test(t) || t.length > 254))];
  return { valid, invalid };
}
