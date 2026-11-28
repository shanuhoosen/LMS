import { mockProvider } from "./mock";
import { payfastProvider } from "./payfast";
import type { PaymentProvider, ProviderName } from "./types";

/**
 * PAYMENT_PROVIDER selects the provider: "mock" or "payfast".
 * When unset, development defaults to mock and production to PayFast.
 */
export function paymentProviderName(): ProviderName {
  const v = (process.env.PAYMENT_PROVIDER ?? "").trim().toLowerCase();
  if (v === "payfast") return "payfast";
  if (v === "mock") return "mock";
  return process.env.NODE_ENV === "production" ? "payfast" : "mock";
}

export function isMockEnabled(): boolean {
  return paymentProviderName() === "mock";
}

export function getPaymentProvider(): PaymentProvider {
  return paymentProviderName() === "payfast" ? payfastProvider : mockProvider;
}

export type { PaymentProvider, PaymentStart, ProviderName } from "./types";
