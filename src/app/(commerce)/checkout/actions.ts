"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { checkCoupon, markOrderPaid, quoteFor, resolveProduct } from "@/lib/commerce/orders";
import { checkoutUrl } from "@/lib/commerce/quote";
import { getPaymentProvider, paymentProviderName, type PaymentStart } from "@/lib/payments";

export type CouponPreview = { ok: true; code: string; percentOff: number } | { ok: false; error: string };

export async function previewCouponAction(code: string): Promise<CouponPreview> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Please sign in to use a coupon." };
  const parsed = z.string().max(64).safeParse(code);
  if (!parsed.success) return { ok: false, error: "That coupon code isn't valid." };
  const res = await checkCoupon(parsed.data);
  if (!res.ok) return res;
  return { ok: true, code: res.coupon.code, percentOff: res.coupon.percentOff };
}

export type CheckoutState = { error?: string; form?: Extract<PaymentStart, { kind: "form" }> } | null;

const schema = z.object({
  product: z.enum(["course", "all-access", "team"]),
  course: z.string().max(120).optional(),
  seats: z.coerce.number().int().positive().max(100000).optional(),
  org: z.string().max(64).optional(),
  coupon: z.string().max(64).optional(),
  orgName: z.string().trim().max(80).optional(),
});

function str(fd: FormData, k: string): string | undefined {
  const v = fd.get(k);
  return typeof v === "string" && v.trim() !== "" ? v.trim() : undefined;
}

export async function startCheckoutAction(_prev: CheckoutState, fd: FormData): Promise<CheckoutState> {
  const raw = { product: str(fd, "product"), course: str(fd, "course"), seats: str(fd, "seats"), org: str(fd, "org"), coupon: str(fd, "coupon"), orgName: str(fd, "orgName") };
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return { error: "Something about that order wasn't valid. Please refresh and try again." };
  const input = parsed.data;

  const user = await getCurrentUser();
  if (!user) {
    redirect(`/signup?next=${encodeURIComponent(checkoutUrl({ product: input.product === "course" ? "COURSE" : input.product === "team" ? "TEAM" : "ALL_ACCESS", courseSlug: input.course, seats: input.seats, orgId: input.org }))}`);
  }

  // Everything below is recomputed server-side from config; client totals are display-only.
  const resolved = await resolveProduct(user.id, { product: input.product, course: input.course, seats: input.seats, org: input.org });
  if (!resolved.ok) return { error: resolved.error };

  if (resolved.product === "TEAM") {
    if (input.seats !== undefined && (input.seats < resolved.minSeats || input.seats > resolved.maxSeats))
      return { error: `Choose between ${resolved.minSeats} and ${resolved.maxSeats} seats.` };
  }

  let orgName: string | null = null;
  if (resolved.product === "TEAM") {
    if (resolved.org) orgName = resolved.org.name;
    else {
      if (!input.orgName || input.orgName.length < 2) return { error: "Enter your organisation's name (at least 2 characters)." };
      orgName = input.orgName;
    }
  }

  let couponCode: string | null = null;
  let percentOff = 0;
  if (input.coupon) {
    const c = await checkCoupon(input.coupon);
    if (!c.ok) return { error: c.error };
    couponCode = c.coupon.code;
    percentOff = c.coupon.percentOff;
  }

  const quote = quoteFor(resolved, percentOff);
  const free = quote.totalCents === 0;
  const order = await db.order.create({
    data: {
      userId: user.id,
      product: resolved.product,
      courseSlug: resolved.product === "COURSE" ? resolved.courseSlug : null,
      seats: resolved.product === "TEAM" ? quote.quantity : null,
      orgId: resolved.product === "TEAM" ? (resolved.org?.id ?? null) : null,
      orgName,
      subtotalCents: quote.subtotalCents,
      discountCents: quote.discountCents,
      amountCents: quote.totalCents,
      couponCode,
      status: "PENDING",
      provider: free ? "coupon" : paymentProviderName(),
    },
  });
  console.info(`[checkout] order ${order.id} created: ${order.product} ${order.amountCents}c via ${order.provider}`);

  if (free) {
    await markOrderPaid(order.id);
    redirect(`/checkout/success?order=${order.id}`);
  }

  let start: PaymentStart;
  try {
    start = await getPaymentProvider().startPayment(order, user);
  } catch (e) {
    console.error(`[checkout] could not start payment for ${order.id}`, e);
    await db.order.update({ where: { id: order.id }, data: { status: "FAILED" } });
    return { error: "We couldn't connect to our payment provider. Please try again in a moment or contact support." };
  }
  if (start.kind === "redirect") redirect(start.url);
  return { form: start };
}
