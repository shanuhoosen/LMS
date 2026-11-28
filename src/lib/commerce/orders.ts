import "server-only";
import type { Order, Coupon } from "@prisma/client";
import { db } from "@/lib/db";
import { fulfilOrder, getAccess } from "@/lib/access";
import { getCourse } from "@/lib/catalog";
import { sendEmail } from "@/lib/email";
import { pricing, site } from "@/config/site";
import { computeQuote, type ProductKind, type Quote } from "./quote";
import { formatDate, formatZarExact } from "./format";

// ---------------------------------------------------------------------------
// Coupons
// ---------------------------------------------------------------------------

export type CouponCheck = { ok: true; coupon: Coupon } | { ok: false; error: string };

export async function checkCoupon(rawCode: string | null | undefined): Promise<CouponCheck> {
  const code = (rawCode ?? "").trim().toUpperCase();
  if (!code) return { ok: false, error: "Enter a coupon code." };
  if (!/^[A-Z0-9_-]{2,40}$/.test(code)) return { ok: false, error: "That coupon code isn't valid." };
  const coupon = await db.coupon.findUnique({ where: { code } });
  if (!coupon || !coupon.active) return { ok: false, error: "That coupon code isn't valid." };
  if (coupon.expiresAt && coupon.expiresAt <= new Date()) return { ok: false, error: "That coupon has expired." };
  if (coupon.maxRedemptions !== null && coupon.redemptions >= coupon.maxRedemptions)
    return { ok: false, error: "That coupon has reached its redemption limit." };
  return { ok: true, coupon };
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export type TeamOrgContext = { id: string; name: string; seats: number; usedSeats: number; expiresAt: Date | null };

export type ResolvedProduct =
  | { ok: true; product: "COURSE"; courseSlug: string; title: string; description: string; unitPriceCents: number; quantity: 1 }
  | { ok: true; product: "ALL_ACCESS"; title: string; description: string; unitPriceCents: number; quantity: 1 }
  | {
      ok: true;
      product: "TEAM";
      title: string;
      description: string;
      unitPriceCents: number;
      quantity: number;
      minSeats: number;
      maxSeats: number;
      org: TeamOrgContext | null;
    }
  | { ok: false; error: string; blocked?: boolean };

/** Seats currently taken in an org: ACTIVE + INVITED memberships. */
export async function usedSeats(orgId: string) {
  return db.membership.count({ where: { orgId, status: { in: ["ACTIVE", "INVITED"] } } });
}

/** An org the user may manage (ACTIVE OWNER/MANAGER), or null. */
export async function managedOrg(userId: string, orgId: string) {
  const m = await db.membership.findFirst({
    where: { orgId, userId, status: "ACTIVE", role: { in: ["OWNER", "MANAGER"] } },
    include: { org: true },
  });
  return m?.org ?? null;
}

/**
 * Resolve checkout query params into a product, server-side, from config.
 * Also enforces "no pointless purchases" for the given user.
 */
export async function resolveProduct(
  userId: string,
  params: { product?: string; course?: string; seats?: string | number; org?: string },
): Promise<ResolvedProduct> {
  const product = (params.product ?? "").toLowerCase();

  if (product === "course") {
    const course = params.course ? getCourse(params.course) : null;
    if (!course) return { ok: false, error: "We couldn't find that course. It may have been renamed or retired." };
    const access = await getAccess(userId);
    if (access.courseSlugs.has(course.slug))
      return { ok: false, blocked: true, error: `You already own ${course.title}. Pick up where you left off on your dashboard.` };
    if (access.allAccess)
      return { ok: false, blocked: true, error: `${course.title} is already included in your ${access.via === "TEAM" ? "team" : "All-Access"} subscription.` };
    return {
      ok: true,
      product: "COURSE",
      courseSlug: course.slug,
      title: course.title,
      description: "Single course, lifetime access, certificate on completion.",
      unitPriceCents: pricing.course.priceCents,
      quantity: 1,
    };
  }

  if (product === "all-access") {
    const access = await getAccess(userId);
    if (access.allAccess)
      return {
        ok: false,
        blocked: true,
        error: `You already have All-Access${access.via === "TEAM" ? " through your team" : ""}${access.allAccessExpiresAt ? ` until ${formatDate(access.allAccessExpiresAt)}` : ""}.`,
      };
    return {
      ok: true,
      product: "ALL_ACCESS",
      title: pricing.allAccess.label,
      description: `Every course for ${pricing.allAccess.accessMonths} months, including new releases and certificates.`,
      unitPriceCents: pricing.allAccess.priceCents,
      quantity: 1,
    };
  }

  if (product === "team") {
    let org: TeamOrgContext | null = null;
    if (params.org) {
      const o = await managedOrg(userId, params.org);
      if (!o) return { ok: false, error: "You need to be an owner or manager of that organisation to renew or add seats." };
      org = { id: o.id, name: o.name, seats: o.seats, usedSeats: await usedSeats(o.id), expiresAt: o.expiresAt };
    }
    const minSeats = Math.max(pricing.team.minSeats, org?.usedSeats ?? 0);
    const maxSeats = pricing.team.maxSeats;
    const requested = Number.parseInt(String(params.seats ?? ""), 10);
    const fallback = org ? Math.max(org.seats, minSeats) : minSeats;
    const seats = Number.isFinite(requested) ? Math.min(maxSeats, Math.max(minSeats, requested)) : fallback;
    return {
      ok: true,
      product: "TEAM",
      title: org ? `${pricing.team.label}: renew ${org.name}` : `${pricing.team.label} plan`,
      description: `All-Access for every seat for ${pricing.team.accessMonths} months, with a team console and progress reporting.`,
      unitPriceCents: pricing.team.pricePerSeatCents,
      quantity: seats,
      minSeats,
      maxSeats,
      org,
    };
  }

  return { ok: false, error: "Choose a course, the All-Access Pass or a team plan to check out." };
}

export function quoteFor(p: Extract<ResolvedProduct, { ok: true }>, percentOff = 0): Quote {
  return computeQuote(p.unitPriceCents, p.quantity, percentOff);
}

// ---------------------------------------------------------------------------
// Labels
// ---------------------------------------------------------------------------

export function productLabel(order: Pick<Order, "product" | "courseSlug" | "seats" | "orgName">): string {
  if (order.product === "COURSE") return `Course: ${getCourse(order.courseSlug ?? "")?.title ?? order.courseSlug}`;
  if (order.product === "ALL_ACCESS") return `${pricing.allAccess.label} (${pricing.allAccess.accessMonths} months)`;
  return `${pricing.team.label}: ${order.seats ?? "?"} seats${order.orgName ? ` for ${order.orgName}` : ""} (${pricing.team.accessMonths} months)`;
}

export function nextStepFor(order: Pick<Order, "product" | "courseSlug">): { href: string; label: string } {
  if (order.product === "COURSE" && order.courseSlug) return { href: `/learn/${order.courseSlug}`, label: "Start the course" };
  if (order.product === "TEAM") return { href: "/team", label: "Set up your team" };
  return { href: "/dashboard", label: "Go to my dashboard" };
}

export { checkoutUrl } from "./quote";
export type { ProductKind };

// ---------------------------------------------------------------------------
// Payment confirmation
// ---------------------------------------------------------------------------

const inFlight = new Map<string, Promise<{ order: Order; newlyPaid: boolean }>>();

/**
 * The single entry point every payment path uses once payment is confirmed:
 * grants access via fulfilOrder (idempotent) and sends the receipt exactly when the
 * order transitions to PAID. Refunded orders are never re-fulfilled.
 */
export async function markOrderPaid(orderId: string, extra?: { providerRef?: string }) {
  const existing = inFlight.get(orderId);
  if (existing) return existing;
  const p = (async () => {
    const before = await db.order.findUnique({ where: { id: orderId } });
    if (!before) throw new Error(`Order ${orderId} not found`);
    if (before.status === "REFUNDED") return { order: before, newlyPaid: false };
    if (extra?.providerRef && before.providerRef !== extra.providerRef) {
      await db.order.update({ where: { id: orderId }, data: { providerRef: extra.providerRef } });
    }
    if (before.status === "PAID") return { order: before, newlyPaid: false };
    await fulfilOrder(orderId);
    const order = await db.order.findUniqueOrThrow({ where: { id: orderId } });
    await sendReceipt(order).catch((e) => console.error("[commerce] receipt email failed", e));
    return { order, newlyPaid: true };
  })();
  inFlight.set(orderId, p);
  try {
    return await p;
  } finally {
    inFlight.delete(orderId);
  }
}

export async function sendReceipt(order: Order) {
  const user = await db.user.findUnique({ where: { id: order.userId } });
  if (!user) return;
  const next = nextStepFor(order);
  const lines = [
    `Hi ${user.name.split(" ")[0] || "there"},`,
    "",
    `Thanks for your purchase from ${site.name}. Your payment was successful.`,
    "",
    `Order:     ${order.id}`,
    `Date:      ${formatDate(order.paidAt ?? new Date())}`,
    `Item:      ${productLabel(order)}`,
    `Subtotal:  ${formatZarExact(order.subtotalCents)}`,
    ...(order.discountCents > 0 ? [`Discount:  -${formatZarExact(order.discountCents)}${order.couponCode ? ` (${order.couponCode})` : ""}`] : []),
    `Total:     ${formatZarExact(order.amountCents)} (${order.currency})`,
    ...(order.providerRef ? [`Reference: ${order.providerRef}`] : []),
    "",
    `Next step: ${next.label}: ${site.url}${next.href}`,
    "",
    `Questions? Reply to this email or contact ${site.supportEmail}.`,
    `${site.company.legalName}, ${site.company.address}`,
  ];
  await sendEmail({ to: user.email, subject: `Your ${site.name} receipt (${productLabel(order)})`, text: lines.join("\n") });
}

export function orderBelongsTo(order: Pick<Order, "userId"> | null, userId: string): boolean {
  return !!order && order.userId === userId;
}

