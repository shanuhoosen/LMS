import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { XCircle } from "lucide-react";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { checkoutUrl, productLabel } from "@/lib/commerce/orders";
import type { ProductKind } from "@/lib/commerce/quote";
import { site } from "@/config/site";
import { ButtonLink, Card, Container } from "@/components/ui";

export const metadata: Metadata = { title: "Payment cancelled", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function CheckoutCancelPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order: orderId } = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/checkout/cancel?order=${orderId ?? ""}`)}`);
  const order = orderId ? await db.order.findUnique({ where: { id: orderId } }) : null;
  const mine = order && order.userId === user.id ? order : null;

  if (mine?.status === "PENDING") {
    await db.order.updateMany({ where: { id: mine.id, status: "PENDING" }, data: { status: "CANCELLED" } });
    console.info(`[checkout] order ${mine.id} cancelled by buyer`);
  }
  if (mine?.status === "PAID") redirect(`/checkout/success?order=${mine.id}`);

  const retry = mine ? checkoutUrl({ product: mine.product as ProductKind, courseSlug: mine.courseSlug, seats: mine.seats, orgId: mine.orgId }) : "/pricing";

  return (
    <Container className="py-16">
      <Card className="mx-auto max-w-lg p-8 text-center">
        <XCircle className="mx-auto h-10 w-10 text-ink-400" aria-hidden />
        <h1 className="mt-4 text-2xl font-bold text-ink-950">Payment cancelled</h1>
        <p className="mt-2 text-ink-600">
          {mine ? <>Your order for <strong>{productLabel(mine)}</strong> was cancelled and you haven&apos;t been charged.</> : "No payment was taken."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href={retry}>Try again</ButtonLink>
          <ButtonLink href="/pricing" variant="secondary">View plans</ButtonLink>
        </div>
        <p className="mt-6 text-sm text-ink-500">Having trouble paying? Email <a className="font-medium text-brand-700 underline" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> and we&apos;ll help.</p>
      </Card>
    </Container>
  );
}
