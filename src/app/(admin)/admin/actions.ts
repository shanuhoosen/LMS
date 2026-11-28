"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { getCourse } from "@/lib/catalog";
import { safeReturnPath, withFlash } from "@/lib/commerce/flash";

function back(fd: FormData, fallback: string, kind: "notice" | "error", msg: string): never {
  const to = safeReturnPath(fd.get("returnTo"), fallback);
  revalidatePath("/admin", "layout");
  redirect(withFlash(to, kind, msg));
}

const id = z.string().min(1).max(64);

/** Parse a YYYY-MM-DD date input as the end of that day (SAST, UTC+2). Empty = lifetime. */
function parseExpiry(v: FormDataEntryValue | null): { ok: true; date: Date | null } | { ok: false; error: string } {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return { ok: true, date: null };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return { ok: false, error: "Use a valid expiry date." };
  const d = new Date(`${s}T23:59:59+02:00`);
  if (Number.isNaN(d.getTime())) return { ok: false, error: "Use a valid expiry date." };
  if (d <= new Date()) return { ok: false, error: "The expiry date must be in the future." };
  return { ok: true, date: d };
}

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------

export async function grantEntitlementAction(fd: FormData) {
  await requireAdmin();
  const userId = id.safeParse(fd.get("userId"));
  const fallback = userId.success ? `/admin/users/${userId.data}` : "/admin/users";
  const kind = z.enum(["COURSE", "ALL_ACCESS"]).safeParse(fd.get("kind"));
  if (!userId.success || !kind.success) back(fd, fallback, "error", "Choose what to grant.");
  const user = await db.user.findUnique({ where: { id: userId.data } });
  if (!user) back(fd, "/admin/users", "error", "User not found.");
  let courseSlug: string | null = null;
  if (kind.data === "COURSE") {
    const slug = z.string().max(120).safeParse(fd.get("courseSlug"));
    const course = slug.success ? getCourse(slug.data) : null;
    if (!course) back(fd, fallback, "error", "Choose a valid course.");
    courseSlug = course.slug;
  }
  const exp = parseExpiry(fd.get("expiresAt"));
  if (!exp.ok) back(fd, fallback, "error", exp.error);
  await db.entitlement.create({ data: { userId: user.id, kind: kind.data, courseSlug, expiresAt: exp.date, source: "ADMIN" } });
  back(fd, fallback, "notice", `Granted ${kind.data === "COURSE" ? getCourse(courseSlug!)!.title : "All-Access"} to ${user.email}.`);
}

export async function revokeEntitlementAction(fd: FormData) {
  await requireAdmin();
  const entId = id.safeParse(fd.get("entitlementId"));
  if (!entId.success) back(fd, "/admin/users", "error", "Unknown entitlement.");
  const ent = await db.entitlement.findUnique({ where: { id: entId.data } });
  if (!ent) back(fd, "/admin/users", "error", "Entitlement not found.");
  // Expire rather than delete, to keep an audit trail.
  await db.entitlement.update({ where: { id: ent.id }, data: { expiresAt: new Date() } });
  back(fd, `/admin/users/${ent.userId}`, "notice", "Access revoked.");
}

export async function toggleAdminAction(fd: FormData) {
  const admin = await requireAdmin();
  const userId = id.safeParse(fd.get("userId"));
  if (!userId.success) back(fd, "/admin/users", "error", "Unknown user.");
  if (userId.data === admin.id) back(fd, `/admin/users/${userId.data}`, "error", "You can't change your own admin role.");
  const user = await db.user.findUnique({ where: { id: userId.data } });
  if (!user) back(fd, "/admin/users", "error", "User not found.");
  const role = user.role === "ADMIN" ? "LEARNER" : "ADMIN";
  await db.user.update({ where: { id: user.id }, data: { role } });
  back(fd, `/admin/users/${user.id}`, "notice", role === "ADMIN" ? `${user.email} is now an admin.` : `${user.email} is no longer an admin.`);
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export async function refundOrderAction(fd: FormData) {
  const admin = await requireAdmin();
  const orderId = id.safeParse(fd.get("orderId"));
  if (!orderId.success) back(fd, "/admin/orders", "error", "Unknown order.");
  const order = await db.order.findUnique({ where: { id: orderId.data } });
  if (!order) back(fd, "/admin/orders", "error", "Order not found.");
  if (order.status !== "PAID") back(fd, "/admin/orders", "error", `Only paid orders can be refunded (this one is ${order.status.toLowerCase()}).`);
  const now = new Date();
  await db.$transaction(async (tx) => {
    await tx.order.update({ where: { id: order.id }, data: { status: "REFUNDED" } });
    await tx.entitlement.updateMany({ where: { orderId: order.id, OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] }, data: { expiresAt: now } });
    if (order.product === "TEAM" && order.orgId) {
      await tx.organization.update({ where: { id: order.orgId }, data: { expiresAt: now } });
    }
  });
  console.info(`[admin] ${admin.email} refunded order ${order.id}`);
  back(fd, "/admin/orders", "notice", `Order ${order.id} marked as refunded and access revoked. Remember to refund the payment in PayFast.`);
}

// ---------------------------------------------------------------------------
// Coupons
// ---------------------------------------------------------------------------

const couponSchema = z.object({
  code: z.string().trim().toUpperCase().regex(/^[A-Z0-9_-]{3,32}$/, "Codes are 3–32 letters, numbers, dashes or underscores."),
  percentOff: z.coerce.number({ invalid_type_error: "Enter a percentage." }).int("Use a whole number.").min(1, "Percent off must be 1–100.").max(100, "Percent off must be 1–100."),
  maxRedemptions: z.preprocess((v) => (v === "" || v === null ? undefined : v), z.coerce.number().int().min(1, "Max redemptions must be at least 1.").max(1_000_000).optional()),
});

export async function createCouponAction(fd: FormData) {
  await requireAdmin();
  const parsed = couponSchema.safeParse({ code: fd.get("code") ?? "", percentOff: fd.get("percentOff") ?? "", maxRedemptions: fd.get("maxRedemptions") ?? "" });
  if (!parsed.success) back(fd, "/admin/coupons", "error", parsed.error.issues[0].message);
  const exp = parseExpiry(fd.get("expiresAt"));
  if (!exp.ok) back(fd, "/admin/coupons", "error", exp.error);
  const exists = await db.coupon.findUnique({ where: { code: parsed.data.code } });
  if (exists) back(fd, "/admin/coupons", "error", `A coupon called ${parsed.data.code} already exists.`);
  await db.coupon.create({ data: { code: parsed.data.code, percentOff: parsed.data.percentOff, maxRedemptions: parsed.data.maxRedemptions ?? null, expiresAt: exp.date } });
  back(fd, "/admin/coupons", "notice", `Coupon ${parsed.data.code} created.`);
}

export async function setCouponActiveAction(fd: FormData) {
  await requireAdmin();
  const code = z.string().trim().toUpperCase().max(40).safeParse(fd.get("code"));
  const active = fd.get("active") === "true";
  if (!code.success) back(fd, "/admin/coupons", "error", "Unknown coupon.");
  const c = await db.coupon.findUnique({ where: { code: code.data } });
  if (!c) back(fd, "/admin/coupons", "error", "Coupon not found.");
  await db.coupon.update({ where: { code: c.code }, data: { active } });
  back(fd, "/admin/coupons", "notice", `Coupon ${c.code} ${active ? "reactivated" : "deactivated"}.`);
}
