import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck, CreditCard, CheckCircle2, AlertCircle } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { resolveProduct } from "@/lib/commerce/orders";
import { formatDate } from "@/lib/commerce/format";
import { getPaymentProvider, isMockEnabled } from "@/lib/payments";
import { pricing, site } from "@/config/site";
import { ButtonLink, Card, Container } from "@/components/ui";
import { CheckoutForm } from "@/components/commerce/CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function CheckoutPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const params = { product: one(sp.product), course: one(sp.course), seats: one(sp.seats), org: one(sp.org) };

  const self = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) self.set(k, v);
  const selfUrl = `/checkout?${self.toString()}`;

  const user = await getCurrentUser();
  if (!user) redirect(`/signup?next=${encodeURIComponent(selfUrl)}`);

  const resolved = await resolveProduct(user.id, params);
  const provider = getPaymentProvider();

  return (
    <div className="bg-ink-50/50">
      <Container className="py-10 sm:py-14">
        <nav className="mb-6 text-sm text-ink-500" aria-label="Breadcrumb">
          <Link href="/pricing" className="hover:text-ink-800">Pricing</Link> <span aria-hidden>/</span> <span className="text-ink-800">Checkout</span>
        </nav>
        <h1 className="text-3xl font-bold text-ink-950">Checkout</h1>
        <p className="mt-2 text-ink-600">Signed in as <span className="font-medium text-ink-800">{user.email}</span>. Your access is linked to this account.</p>

        {!resolved.ok ? (
          <Card className="mt-8 max-w-xl p-8">
            {resolved.blocked ? <CheckCircle2 className="h-8 w-8 text-teal-600" aria-hidden /> : <AlertCircle className="h-8 w-8 text-red-600" aria-hidden />}
            <h2 className="mt-4 text-xl font-semibold text-ink-950">{resolved.blocked ? "Good news: you already have access" : "We couldn't set up this order"}</h2>
            <p className="mt-2 text-ink-600">{resolved.error}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {resolved.blocked ? <ButtonLink href="/dashboard">Go to my dashboard</ButtonLink> : <ButtonLink href="/pricing">See plans and pricing</ButtonLink>}
              <ButtonLink href="/courses" variant="secondary">Browse courses</ButtonLink>
            </div>
          </Card>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-start">
            <Card className="p-6 sm:p-8">
              <h2 className="sr-only">Order summary</h2>
              {resolved.product === "TEAM" && resolved.org && (
                <div className="mb-6 rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-800">
                  Renewing <strong>{resolved.org.name}</strong>: {resolved.org.usedSeats} of {resolved.org.seats} seats in use
                  {resolved.org.expiresAt ? `, ${resolved.org.expiresAt > new Date() ? "expires" : "expired"} ${formatDate(resolved.org.expiresAt)}` : ""}.
                  Paying adds {pricing.team.accessMonths} months{resolved.org.expiresAt && resolved.org.expiresAt > new Date() ? " to your current expiry date" : " from today"} and sets the seat count you choose.
                </div>
              )}
              <CheckoutForm
                product={resolved.product === "COURSE" ? "course" : resolved.product === "ALL_ACCESS" ? "all-access" : "team"}
                courseSlug={resolved.product === "COURSE" ? resolved.courseSlug : undefined}
                orgId={resolved.product === "TEAM" ? resolved.org?.id : undefined}
                orgName={resolved.product === "TEAM" ? resolved.org?.name : undefined}
                title={resolved.title}
                description={resolved.description}
                unitPriceCents={resolved.unitPriceCents}
                seats={resolved.product === "TEAM" ? resolved.quantity : undefined}
                minSeats={resolved.product === "TEAM" ? resolved.minSeats : undefined}
                maxSeats={resolved.product === "TEAM" ? resolved.maxSeats : undefined}
                providerLabel={provider.label}
              />
            </Card>

            <aside className="space-y-4">
              <Card className="p-6">
                <div className="flex items-center gap-2 font-semibold text-ink-950"><ShieldCheck className="h-5 w-5 text-teal-600" aria-hidden /> Secure payment</div>
                <p className="mt-2 text-sm text-ink-600">
                  Payments are processed by <strong>PayFast</strong>, a South African payment gateway. Your card details are entered on PayFast&apos;s
                  secure page and never reach our servers.
                </p>
                <div className="mt-4 flex items-start gap-2 text-sm text-ink-700">
                  <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" aria-hidden />
                  <span>Visa, Mastercard, American Express, Instant EFT, Apple Pay, Samsung Pay, SnapScan, Zapper and Mobicred.</span>
                </div>
              </Card>
              <Card className="p-6 text-sm text-ink-600">
                <p>Prices are in South African rand (ZAR). You&apos;ll get an emailed receipt as soon as your payment is confirmed.</p>
                <p className="mt-2">
                  {pricing.refundDays}-day money-back guarantee. See our <Link className="font-medium text-brand-700 underline" href="/legal/refunds">refund policy</Link> and{" "}
                  <Link className="font-medium text-brand-700 underline" href="/legal/terms">terms</Link>.
                </p>
                <p className="mt-2">Need an invoice or a quote for procurement? Email <a className="font-medium text-brand-700 underline" href={`mailto:${site.salesEmail}`}>{site.salesEmail}</a>.</p>
              </Card>
              {isMockEnabled() && (
                <p className="rounded-lg border border-dashed border-brand-300 bg-brand-50 px-4 py-3 text-xs text-brand-800">
                  Test mode: payments are simulated (PAYMENT_PROVIDER=mock). No money will be taken.
                </p>
              )}
            </aside>
          </div>
        )}
      </Container>
    </div>
  );
}
