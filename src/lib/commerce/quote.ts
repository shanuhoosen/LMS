/**
 * Pure price maths shared by the server (authoritative) and the checkout UI (display only).
 * All amounts in ZAR cents. Never trust amounts that come from the client: the server
 * recomputes every order from `pricing` in src/config/site.ts.
 */
export type Quote = {
  unitPriceCents: number;
  quantity: number;
  subtotalCents: number;
  percentOff: number;
  discountCents: number;
  totalCents: number;
};

export function computeQuote(unitPriceCents: number, quantity: number, percentOff = 0): Quote {
  const pct = Math.max(0, Math.min(100, Math.floor(percentOff)));
  const qty = Math.max(1, Math.floor(quantity));
  const subtotalCents = unitPriceCents * qty;
  const discountCents = Math.round((subtotalCents * pct) / 100);
  return { unitPriceCents, quantity: qty, subtotalCents, percentOff: pct, discountCents, totalCents: subtotalCents - discountCents };
}

export type ProductKind = "COURSE" | "ALL_ACCESS" | "TEAM";

/** Build the public checkout URL for a product (matches the URL contract in AGENTS.md). */
export function checkoutUrl(p: { product: ProductKind; courseSlug?: string | null; seats?: number | null; orgId?: string | null }): string {
  const q = new URLSearchParams();
  if (p.product === "COURSE") {
    q.set("product", "course");
    if (p.courseSlug) q.set("course", p.courseSlug);
  } else if (p.product === "ALL_ACCESS") {
    q.set("product", "all-access");
  } else {
    q.set("product", "team");
    if (p.seats) q.set("seats", String(p.seats));
    if (p.orgId) q.set("org", p.orgId);
  }
  return `/checkout?${q.toString()}`;
}
