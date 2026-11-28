import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { FlaskConical } from "lucide-react";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { productLabel } from "@/lib/commerce/orders";
import { formatZarExact } from "@/lib/commerce/format";
import { isMockEnabled } from "@/lib/payments";
import { ButtonLink, Card, Container } from "@/components/ui";
import { ConfirmSubmit } from "@/components/commerce/ConfirmSubmit";
import { mockPayFail, mockPaySuccess } from "./actions";

export const metadata: Metadata = { title: "Test payment", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function MockPaymentPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  if (!isMockEnabled()) notFound();
  const { order: orderId } = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/checkout/mock?order=${orderId ?? ""}`)}`);
  const order = orderId ? await db.order.findUnique({ where: { id: orderId } }) : null;
  if (!order || order.userId !== user.id) notFound();
  if (order.status !== "PENDING") redirect(`/checkout/success?order=${order.id}`);

  return (
    <Container className="py-14">
      <Card className="mx-auto max-w-lg p-8">
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600"><FlaskConical className="h-4 w-4" aria-hidden /> Test payment gateway</div>
        <h1 className="mt-3 text-2xl font-bold text-ink-950">Simulate a payment</h1>
        <p className="mt-2 text-sm text-ink-600">This page only exists while <code className="rounded bg-ink-50 px-1">PAYMENT_PROVIDER=mock</code>. No money is taken.</p>
        <dl className="mt-6 space-y-2 rounded-xl bg-ink-50 p-4 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-ink-500">Order</dt><dd className="font-mono text-xs">{order.id}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-ink-500">Item</dt><dd className="text-right">{productLabel(order)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-ink-500">Amount</dt><dd className="font-semibold">{formatZarExact(order.amountCents)}</dd></div>
        </dl>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <form action={mockPaySuccess} className="flex-1">
            <input type="hidden" name="order" value={order.id} />
            <ConfirmSubmit className="w-full" pendingLabel="Processing…">Simulate successful payment</ConfirmSubmit>
          </form>
          <form action={mockPayFail} className="flex-1">
            <input type="hidden" name="order" value={order.id} />
            <ConfirmSubmit variant="secondary" className="w-full" pendingLabel="Processing…">Simulate failed payment</ConfirmSubmit>
          </form>
        </div>
        <div className="mt-4 text-center">
          <ButtonLink href={`/checkout/cancel?order=${order.id}`} variant="ghost" size="sm">Cancel and go back</ButtonLink>
        </div>
      </Card>
    </Container>
  );
}
