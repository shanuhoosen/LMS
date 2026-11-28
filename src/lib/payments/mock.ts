import type { PaymentProvider } from "./types";

/**
 * Development-only provider. Sends the buyer to /checkout/mock where they can simulate
 * a successful or failed payment. The page and its actions refuse to run unless
 * the mock provider is active (see isMockEnabled).
 */
export const mockProvider: PaymentProvider = {
  name: "mock",
  label: "Test payments (mock)",
  startPayment(order) {
    return { kind: "redirect", url: `/checkout/mock?order=${encodeURIComponent(order.id)}` };
  },
};
