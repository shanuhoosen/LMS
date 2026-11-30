/**
 * Single source of truth for brand + commercial settings.
 * Rename the product by changing `name` here.
 */
export const site = {
  name: "Acumen Academy",
  shortName: "Acumen",
  tagline: "Practical business skills for professionals and business owners.",
  description:
    "Practical, scenario-based courses that teach professionals and business owners how a business really works: finance, strategy, influence, negotiation, leadership and running your own business.",
  url: process.env.APP_URL ?? "http://localhost:4329",
  supportEmail: "support@acumenacademy.example",
  salesEmail: "teams@acumenacademy.example",
  company: {
    legalName: "Acumen Academy (Pty) Ltd",
    country: "South Africa",
    address: "Johannesburg, South Africa",
  },
  currency: "ZAR",
  locale: "en-ZA",
} as const;

/** All prices in cents (ZAR). */
export const pricing = {
  course: { priceCents: 49900, label: "Single course", accessMonths: null as number | null },
  allAccess: { priceCents: 249900, label: "All-Access Pass", accessMonths: 12 },
  team: { pricePerSeatCents: 199900, minSeats: 5, maxSeats: 500, label: "Teams", accessMonths: 12 },
  /** Lessons a visitor may open without buying (by index in course, 0-based, first module only). */
  freePreviewLessons: 1,
  refundDays: 14,
  vatNote: "All prices are in South African rand and include VAT where applicable.",
} as const;

export function formatZar(cents: number): string {
  return new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(cents / 100);
}
