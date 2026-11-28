/**
 * PayFast (https://developers.payfast.co.za) integration: checkout form fields,
 * MD5 signatures and ITN (Instant Transaction Notification) verification.
 *
 * Signature rules (from PayFast's docs):
 *  - Concatenate non-empty fields as key=value pairs joined by "&", in the order
 *    the fields are sent (checkout: PayFast's documented field order; ITN: the
 *    order received, excluding `signature`).
 *  - Values are trimmed and URL-encoded PHP-style: uppercase hex, spaces as "+".
 *  - If a passphrase is configured, append "&passphrase=<encoded passphrase>".
 *  - MD5 the resulting string, lowercase hex.
 */
import { createHash } from "node:crypto";
import type { Order } from "@prisma/client";
import { site } from "@/config/site";
import { getCourse } from "@/lib/catalog";
import type { PaymentProvider, PaymentStart, PaymentUser } from "./types";

export type PayfastConfig = {
  merchantId: string;
  merchantKey: string;
  passphrase: string;
  sandbox: boolean;
  baseUrl: string;
};

export function payfastConfig(): PayfastConfig {
  return {
    merchantId: (process.env.PAYFAST_MERCHANT_ID ?? "").trim(),
    merchantKey: (process.env.PAYFAST_MERCHANT_KEY ?? "").trim(),
    passphrase: (process.env.PAYFAST_PASSPHRASE ?? "").trim(),
    sandbox: (process.env.PAYFAST_SANDBOX ?? "true").trim().toLowerCase() !== "false",
    baseUrl: (process.env.APP_URL ?? site.url).replace(/\/+$/, ""),
  };
}

export function payfastHost(sandbox: boolean): string {
  return sandbox ? "https://sandbox.payfast.co.za" : "https://www.payfast.co.za";
}

export function payfastProcessUrl(sandbox: boolean): string {
  return `${payfastHost(sandbox)}/eng/process`;
}

/** PHP urlencode(): RFC 1738 style, everything but [A-Za-z0-9_.-] is %XX (uppercase); space is "+". */
export function pfEncode(value: string): string {
  return encodeURIComponent(value)
    .replace(/[!'()*~]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase())
    .replace(/%20/g, "+");
}

/** Build the "key=value&..." string PayFast signs, skipping empty values and the signature itself. */
export function pfParamString(fields: Iterable<[string, string]>): string {
  const parts: string[] = [];
  for (const [k, v] of fields) {
    if (k === "signature") continue;
    const val = (v ?? "").trim();
    if (val === "") continue;
    parts.push(`${k}=${pfEncode(val)}`);
  }
  return parts.join("&");
}

export function pfSignature(fields: Iterable<[string, string]>, passphrase?: string | null): string {
  let s = pfParamString(fields);
  if (passphrase && passphrase.trim()) s += `&passphrase=${pfEncode(passphrase.trim())}`;
  return createHash("md5").update(s).digest("hex");
}

/** "123.00" from cents. */
export function centsToAmount(cents: number): string {
  return (cents / 100).toFixed(2);
}

/** Parse a PayFast amount ("1 234.50" never occurs; "1234.50" does) to cents, or NaN. */
export function amountToCents(amount: string | null | undefined): number {
  if (!amount || !/^-?\d+(\.\d{1,2})?$/.test(amount.trim())) return NaN;
  return Math.round(Number.parseFloat(amount.trim()) * 100);
}

/** Sanitise item names: PayFast's item_name max is 100 chars; keep it plain. */
function itemName(order: Order): string {
  const base =
    order.product === "COURSE" ? `${site.name}: ${getCourse(order.courseSlug ?? "")?.title ?? order.courseSlug}` :
    order.product === "ALL_ACCESS" ? `${site.name} All-Access Pass` :
    `${site.name} Teams: ${order.seats ?? ""} seats`;
  return base.replace(/[^\w .,:&-]/g, "").slice(0, 100);
}

/** Checkout form fields in PayFast's documented order, with signature appended. */
export function buildPayfastFields(order: Order, user: PaymentUser, cfg: PayfastConfig = payfastConfig()): [string, string][] {
  const firstName = (user.name.trim().split(/\s+/)[0] ?? "").slice(0, 100);
  const fields: [string, string][] = [
    ["merchant_id", cfg.merchantId],
    ["merchant_key", cfg.merchantKey],
    ["return_url", `${cfg.baseUrl}/checkout/success?order=${order.id}`],
    ["cancel_url", `${cfg.baseUrl}/checkout/cancel?order=${order.id}`],
    ["notify_url", `${cfg.baseUrl}/api/payments/payfast/itn`],
    ["name_first", firstName],
    ["email_address", user.email],
    ["m_payment_id", order.id],
    ["amount", centsToAmount(order.amountCents)],
    ["item_name", itemName(order)],
  ];
  const nonEmpty = fields.filter(([, v]) => v.trim() !== "");
  return [...nonEmpty, ["signature", pfSignature(nonEmpty, cfg.passphrase)]];
}

export const payfastProvider: PaymentProvider = {
  name: "payfast",
  label: "PayFast",
  startPayment(order, user): PaymentStart {
    const cfg = payfastConfig();
    if (!cfg.merchantId || !cfg.merchantKey) {
      throw new Error("PayFast is not configured (PAYFAST_MERCHANT_ID / PAYFAST_MERCHANT_KEY).");
    }
    return { kind: "form", action: payfastProcessUrl(cfg.sandbox), fields: buildPayfastFields(order, user, cfg) };
  },
};

/** Ask PayFast's server to confirm the ITN data is genuine. Skipped when PAYFAST_SKIP_VALIDATE=true. */
export async function validateWithPayfast(paramString: string, cfg: PayfastConfig = payfastConfig()): Promise<boolean> {
  if ((process.env.PAYFAST_SKIP_VALIDATE ?? "").toLowerCase() === "true") return true;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10_000);
  try {
    const res = await fetch(`${payfastHost(cfg.sandbox)}/eng/query/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: paramString,
      signal: ctrl.signal,
    });
    const text = (await res.text()).trim();
    return text === "VALID";
  } catch (e) {
    console.error("[payfast-itn] server validation request failed", e);
    return false;
  } finally {
    clearTimeout(timer);
  }
}
