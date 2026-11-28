import "server-only";
import { db } from "./db";
import { pricing } from "@/config/site";

export type AccessSummary = {
  allAccess: boolean;
  allAccessExpiresAt: Date | null;
  via: "ALL_ACCESS" | "TEAM" | null;
  courseSlugs: Set<string>;
};

/** Everything a user can access right now. */
export async function getAccess(userId: string): Promise<AccessSummary> {
  const now = new Date();
  const [ents, memberships] = await Promise.all([
    db.entitlement.findMany({
      where: { userId, OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
    }),
    db.membership.findMany({
      where: { userId, status: "ACTIVE" },
      include: { org: true },
    }),
  ]);
  const summary: AccessSummary = { allAccess: false, allAccessExpiresAt: null, via: null, courseSlugs: new Set() };
  for (const e of ents) {
    if (e.kind === "ALL_ACCESS") {
      summary.allAccess = true;
      summary.via = "ALL_ACCESS";
      if (e.expiresAt === null || (summary.allAccessExpiresAt && e.expiresAt > summary.allAccessExpiresAt) || !summary.allAccessExpiresAt)
        summary.allAccessExpiresAt = e.expiresAt;
    } else if (e.kind === "COURSE" && e.courseSlug) {
      summary.courseSlugs.add(e.courseSlug);
    }
  }
  for (const m of memberships) {
    if (m.org.expiresAt && m.org.expiresAt > now) {
      if (!summary.allAccess) summary.via = "TEAM";
      summary.allAccess = true;
      if (!summary.allAccessExpiresAt || m.org.expiresAt > summary.allAccessExpiresAt) summary.allAccessExpiresAt = m.org.expiresAt;
    }
  }
  return summary;
}

export async function hasCourseAccess(userId: string | null | undefined, courseSlug: string): Promise<boolean> {
  if (!userId) return false;
  const a = await getAccess(userId);
  return a.allAccess || a.courseSlugs.has(courseSlug);
}

/** Free preview: the first N lessons of the first module are open to anyone signed in or not. */
export function isFreePreviewLesson(moduleIndex: number, lessonIndex: number): boolean {
  return moduleIndex === 0 && lessonIndex < pricing.freePreviewLessons;
}

/**
 * Grant what an order paid for. Idempotent per order.
 * Used by every payment provider once payment is confirmed.
 */
export async function fulfilOrder(orderId: string) {
  const order = await db.order.findUnique({ where: { id: orderId } });
  if (!order) throw new Error("Order not found");
  if (order.status === "PAID") return order;

  return db.$transaction(async (tx) => {
    // Atomic claim: only one concurrent caller can flip the order to PAID and grant access.
    const claimed = await tx.order.updateMany({ where: { id: orderId, status: { not: "PAID" } }, data: { status: "PAID", paidAt: new Date() } });
    if (claimed.count === 0) return tx.order.findUniqueOrThrow({ where: { id: orderId } });
    const paid = await tx.order.findUniqueOrThrow({ where: { id: orderId } });
    const addMonths = (m: number) => { const d = new Date(); d.setMonth(d.getMonth() + m); return d; };

    if (order.product === "COURSE" && order.courseSlug) {
      await tx.entitlement.create({ data: { userId: order.userId, kind: "COURSE", courseSlug: order.courseSlug, source: "ORDER", orderId } });
    } else if (order.product === "ALL_ACCESS") {
      await tx.entitlement.create({ data: { userId: order.userId, kind: "ALL_ACCESS", expiresAt: addMonths(pricing.allAccess.accessMonths), source: "ORDER", orderId } });
    } else if (order.product === "TEAM") {
      const user = await tx.user.findUniqueOrThrow({ where: { id: order.userId } });
      let orgId = order.orgId;
      if (orgId) {
        // Seat top-up / renewal on an existing org
        const org = await tx.organization.findUniqueOrThrow({ where: { id: orgId } });
        const base = org.expiresAt && org.expiresAt > new Date() ? org.expiresAt : new Date();
        const exp = new Date(base); exp.setMonth(exp.getMonth() + pricing.team.accessMonths);
        await tx.organization.update({ where: { id: orgId }, data: { seats: Math.max(org.seats, order.seats ?? 0), expiresAt: exp } });
      } else {
        const org = await tx.organization.create({
          data: { name: order.orgName ?? `${user.name}'s team`, ownerId: user.id, seats: order.seats ?? pricing.team.minSeats, expiresAt: addMonths(pricing.team.accessMonths) },
        });
        orgId = org.id;
        await tx.membership.create({ data: { orgId, userId: user.id, email: user.email, role: "OWNER", status: "ACTIVE", joinedAt: new Date() } });
        await tx.order.update({ where: { id: orderId }, data: { orgId } });
      }
    }
    if (order.couponCode) {
      await tx.coupon.update({ where: { code: order.couponCode }, data: { redemptions: { increment: 1 } } }).catch(() => {});
    }
    return paid;
  });
}
