import type { Order } from "@prisma/client";

export type PaymentUser = { id: string; email: string; name: string };

/** What the checkout should do next to collect payment. */
export type PaymentStart =
  | { kind: "redirect"; url: string }
  | { kind: "form"; action: string; fields: [string, string][] };

export type ProviderName = "mock" | "payfast";

export interface PaymentProvider {
  name: ProviderName;
  /** Human label for the UI. */
  label: string;
  startPayment(order: Order, user: PaymentUser): Promise<PaymentStart> | PaymentStart;
}
