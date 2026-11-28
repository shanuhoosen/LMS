import "server-only";
import { db } from "@/lib/db";
import { markOrderPaid } from "@/lib/commerce/orders";
import { amountToCents, payfastConfig, pfParamString, pfSignature, validateWithPayfast, type PayfastConfig } from "./payfast";

export type ItnResult = { ok: boolean; action: "paid" | "already-paid" | "status-updated" | "ignored" | "rejected"; message: string; orderId?: string };

const log = (msg: string, extra?: Record<string, unknown>) => console.info(`[payfast-itn] ${msg}`, extra ?? "");

/**
 * Process a PayFast ITN body (application/x-www-form-urlencoded, raw string).
 * Order matters for the signature, so we keep the pairs as received.
 * Idempotent: repeated COMPLETE notifications for a paid order are no-ops.
 */
export async function handlePayfastItn(
  rawBody: string,
  opts: { cfg?: PayfastConfig; validate?: (paramString: string) => Promise<boolean> } = {},
): Promise<ItnResult> {
  const cfg = opts.cfg ?? payfastConfig();
  const pairs = Array.from(new URLSearchParams(rawBody).entries());
  const data = Object.fromEntries(pairs) as Record<string, string>;
  const orderId = data.m_payment_id;
  log("received", { m_payment_id: orderId, pf_payment_id: data.pf_payment_id, payment_status: data.payment_status, amount_gross: data.amount_gross });

  // 1. Signature
  const expected = pfSignature(pairs, cfg.passphrase);
  if (!data.signature || data.signature.toLowerCase() !== expected) {
    log("REJECTED: signature mismatch", { orderId });
    return { ok: false, action: "rejected", message: "Invalid signature", orderId };
  }

  // 2. Merchant
  if (cfg.merchantId && data.merchant_id && data.merchant_id !== cfg.merchantId) {
    log("REJECTED: merchant_id mismatch", { orderId, merchant_id: data.merchant_id });
    return { ok: false, action: "rejected", message: "Merchant mismatch", orderId };
  }

  // 3. Order + amount (to the cent)
  if (!orderId) return { ok: false, action: "rejected", message: "Missing m_payment_id" };
  const order = await db.order.findUnique({ where: { id: orderId } });
  if (!order) {
    log("REJECTED: unknown order", { orderId });
    return { ok: false, action: "rejected", message: "Unknown order", orderId };
  }
  const gross = amountToCents(data.amount_gross);
  if (gross !== order.amountCents) {
    log("REJECTED: amount mismatch", { orderId, expectedCents: order.amountCents, receivedCents: gross });
    return { ok: false, action: "rejected", message: "Amount mismatch", orderId };
  }

  // 4. Confirm with PayFast's server (skippable for tests via PAYFAST_SKIP_VALIDATE=true)
  const validate = opts.validate ?? ((s: string) => validateWithPayfast(s, cfg));
  if (!(await validate(pfParamString(pairs)))) {
    log("REJECTED: PayFast server validation failed", { orderId });
    return { ok: false, action: "rejected", message: "Server validation failed", orderId };
  }

  // 5. Apply status
  const status = (data.payment_status ?? "").toUpperCase();
  if (status === "COMPLETE") {
    if (order.status === "PAID") {
      log("already paid; no-op", { orderId });
      return { ok: true, action: "already-paid", message: "Already paid", orderId };
    }
    if (order.status === "REFUNDED") {
      log("ignored: order was refunded", { orderId });
      return { ok: true, action: "ignored", message: "Order refunded", orderId };
    }
    await markOrderPaid(orderId, { providerRef: data.pf_payment_id || undefined });
    log("PAID and fulfilled", { orderId, pf_payment_id: data.pf_payment_id });
    return { ok: true, action: "paid", message: "Paid", orderId };
  }
  if (status === "CANCELLED" || status === "FAILED") {
    const res = await db.order.updateMany({
      where: { id: orderId, status: "PENDING" },
      data: { status, providerRef: data.pf_payment_id || order.providerRef },
    });
    log(res.count ? `marked ${status}` : `ignored ${status}: order is ${order.status}`, { orderId });
    return { ok: true, action: res.count ? "status-updated" : "ignored", message: status, orderId };
  }
  log("ignored: unhandled payment_status", { orderId, status });
  return { ok: true, action: "ignored", message: `Unhandled status ${status}`, orderId };
}
