import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckCircle2, Loader2, XCircle, Mail } from "lucide-react";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { checkoutUrl, nextStepFor, productLabel } from "@/lib/commerce/orders";
import { formatDateTime, formatZarExact } from "@/lib/commerce/format";
import { site } from "@/config/site";
import { ButtonLink, Card, Container } from "@/components/ui";
import { AutoRefresh } from "@/components/commerce/AutoRefresh";
import type { ProductKind } from "@/lib/commerce/quote";

export const metadata: Metadata = { title: "Order status", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order: orderId } = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/checkout/success?order=${orderId ?? ""}`)}`);
  const order = orderId ? await db.order.findUnique({ where: { id: orderId } }) : null;

  if (!order || order.userId !== user.id) {
    return (
      <Container className="py-16">
        <Card className="mx-auto max-w-lg p-8 text-center">
          <XCircle className="mx-auto h-10 w-10 text-red-500" aria-hidden />
          <h1 className="mt-4 text-2xl font-bold text-ink-950">Order not found</h1>
          <p className="mt-2 text-ink-600">We couldn&apos;t find that order on your account. If you were charged, contact <a className="font-medium text-brand-700 underline" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
          <ButtonLink href="/dashboard" className="mt-6">Go to my dashboard</ButtonLink>
        </Card>
      </Container>
    );
  }

  const summary = (
    <dl className="mt-6 space-y-2 rounded-xl bg-ink-50 p-4 text-left text-sm">
      <div className="flex justify-between gap-4"><dt className="text-ink-500">Item</dt><dd className="text-right font-medium">{productLabel(order)}</dd></div>
      {order.discountCents > 0 && <div className="flex justify-between gap-4"><dt className="text-ink-500">Discount{order.couponCode ? ` (${order.couponCode})` : ""}</dt><dd>−{formatZarExact(order.discountCents)}</dd></div>}
      <div className="flex justify-between gap-4"><dt className="text-ink-500">Total</dt><dd className="font-semibold">{formatZarExact(order.amountCents)}</dd></div>
      <div className="flex justify-between gap-4"><dt className="text-ink-500">Order</dt><dd className="font-mono text-xs">{order.id}</dd></div>
      {order.paidAt && <div className="flex justify-between gap-4"><dt className="text-ink-500">Paid</dt><dd>{formatDateTime(order.paidAt)}</dd></div>}
    </dl>
  );
  const retry = checkoutUrl({ product: order.product as ProductKind, courseSlug: order.courseSlug, seats: order.seats, orgId: order.orgId });

  if (order.status === "PAID") {
    const next = nextStepFor(order);
    return (
      <Container className="py-16">
        <Card className="mx-auto max-w-lg p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-teal-600" aria-hidden />
          <h1 className="mt-4 text-2xl font-bold text-ink-950">Payment successful. You&apos;re in!</h1>
          <p className="mt-2 text-ink-600">
            {order.product === "TEAM"
              ? "Your team plan is active. Invite your colleagues from the team console."
              : order.product === "ALL_ACCESS"
                ? "Every course is now unlocked on your account."
                : "Your course is unlocked and ready when you are."}
          </p>
          {summary}
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-ink-500"><Mail className="h-4 w-4" aria-hidden /> A receipt has been sent to {user.email}.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href={next.href} size="lg">{next.label}</ButtonLink>
            {next.href !== "/dashboard" && <ButtonLink href="/dashboard" variant="secondary" size="lg">My dashboard</ButtonLink>}
          </div>
        </Card>
      </Container>
    );
  }

  if (order.status === "PENDING") {
    return (
      <Container className="py-16">
        <Card className="mx-auto max-w-lg p-8 text-center">
          <AutoRefresh
            fallback={
              <>
                <Mail className="mx-auto h-10 w-10 text-brand-500" aria-hidden />
                <h1 className="mt-4 text-2xl font-bold text-ink-950">Still waiting for confirmation</h1>
                <p className="mt-2 text-ink-600">
                  PayFast hasn&apos;t confirmed this payment yet. This usually takes seconds but can occasionally take longer. We&apos;ll email you as soon as it
                  comes through, and your access will unlock automatically. If you were charged and nothing has happened within an hour, contact{" "}
                  <a className="font-medium text-brand-700 underline" href={`mailto:${site.supportEmail}?subject=Order%20${order.id}`}>{site.supportEmail}</a> quoting your order number.
                </p>
                {summary}
                <ButtonLink href={`/checkout/success?order=${order.id}`} variant="secondary" className="mt-6">Check again</ButtonLink>
              </>
            }
          >
            <Loader2 className="mx-auto h-10 w-10 animate-spin text-brand-500" aria-hidden />
            <h1 className="mt-4 text-2xl font-bold text-ink-950">Confirming your payment…</h1>
            <p className="mt-2 text-ink-600" aria-live="polite">This page updates automatically. Please don&apos;t close it.</p>
            {summary}
          </AutoRefresh>
        </Card>
      </Container>
    );
  }

  const failed = order.status === "FAILED";
  return (
    <Container className="py-16">
      <Card className="mx-auto max-w-lg p-8 text-center">
        <XCircle className="mx-auto h-10 w-10 text-red-500" aria-hidden />
        <h1 className="mt-4 text-2xl font-bold text-ink-950">
          {failed ? "Payment didn't go through" : order.status === "REFUNDED" ? "This order was refunded" : "Order cancelled"}
        </h1>
        <p className="mt-2 text-ink-600">
          {failed ? "Your payment was declined or couldn't be completed. You haven't been charged for this order." : order.status === "REFUNDED" ? "Access granted by this order has been removed." : "No payment was taken."}
        </p>
        {summary}
        {order.status !== "REFUNDED" && (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href={retry}>Try again</ButtonLink>
            <ButtonLink href="/pricing" variant="secondary">View plans</ButtonLink>
          </div>
        )}
      </Card>
    </Container>
  );
}
