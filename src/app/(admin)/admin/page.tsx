import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { getCourse } from "@/lib/catalog";
import { productLabel } from "@/lib/commerce/orders";
import { dayKey, daysAgo, formatDateTime } from "@/lib/commerce/format";
import { formatZar } from "@/config/site";
import { Card } from "@/components/ui";
import { Kpi, AdminTitle } from "@/components/admin/Kpi";
import { RevenueChart } from "@/components/admin/RevenueChart";
import { TableWrap, Th, Td, EmptyRow } from "@/components/admin/Table";
import { StatusBadge } from "@/components/commerce/StatusBadge";

export const metadata: Metadata = { title: "Overview" };

export default async function AdminOverview() {
  await requireAdmin();
  const d30 = daysAgo(30);
  const d7 = daysAgo(7);

  const [allTime, last30, paidCount, payingCustomers, totalUsers, signups30, activeLearners, certificates, recentPaid, recentOrders, topCourses] = await Promise.all([
    db.order.aggregate({ where: { status: "PAID" }, _sum: { amountCents: true } }),
    db.order.aggregate({ where: { status: "PAID", paidAt: { gte: d30 } }, _sum: { amountCents: true }, _count: true }),
    db.order.count({ where: { status: "PAID" } }),
    db.order.groupBy({ by: ["userId"], where: { status: "PAID", amountCents: { gt: 0 } } }),
    db.user.count(),
    db.user.count({ where: { createdAt: { gte: d30 } } }),
    db.lessonProgress.groupBy({ by: ["userId"], where: { completedAt: { gte: d7 } } }),
    db.certificate.count(),
    db.order.findMany({ where: { status: "PAID", paidAt: { gte: daysAgo(31) } }, select: { paidAt: true, amountCents: true } }),
    db.order.findMany({ orderBy: { createdAt: "desc" }, take: 8, include: { user: { select: { email: true, name: true } } } }),
    db.order.groupBy({ by: ["courseSlug"], where: { status: "PAID", product: "COURSE" }, _count: { _all: true }, _sum: { amountCents: true } }),
  ]);

  // Revenue by day, last 30 days (SAST), oldest first.
  const days: { day: string; label: string; cents: number; orders: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = daysAgo(i);
    days.push({ day: dayKey(d), label: new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "short", timeZone: "Africa/Johannesburg" }).format(d), cents: 0, orders: 0 });
  }
  const byDay = new Map(days.map((d) => [d.day, d]));
  for (const o of recentPaid) {
    if (!o.paidAt) continue;
    const slot = byDay.get(dayKey(o.paidAt));
    if (slot) { slot.cents += o.amountCents; slot.orders += 1; }
  }

  const top = topCourses
    .filter((t) => t.courseSlug)
    .map((t) => ({ slug: t.courseSlug!, title: getCourse(t.courseSlug!)?.title ?? t.courseSlug!, sales: t._count._all, revenue: t._sum.amountCents ?? 0 }))
    .sort((a, b) => b.sales - a.sales || b.revenue - a.revenue)
    .slice(0, 8);

  return (
    <div>
      <AdminTitle title="Overview" description="Revenue counts paid orders only; refunded orders are excluded." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi label="Revenue (all time)" value={formatZar(allTime._sum.amountCents ?? 0)} hint={`${paidCount} paid orders`} />
        <Kpi label="Revenue (30 days)" value={formatZar(last30._sum.amountCents ?? 0)} hint={`${last30._count} orders`} />
        <Kpi label="Paying customers" value={payingCustomers.length} />
        <Kpi label="Certificates issued" value={certificates} />
        <Kpi label="Total users" value={totalUsers} />
        <Kpi label="Signups (30 days)" value={signups30} />
        <Kpi label="Active learners (7 days)" value={activeLearners.length} hint="Completed a lesson" />
        <Kpi label="Avg order (30 days)" value={formatZar(last30._count ? Math.round((last30._sum.amountCents ?? 0) / last30._count) : 0)} />
      </div>

      <Card className="mt-6 p-5">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-semibold text-ink-950">Revenue by day</h2>
          <p className="text-sm text-ink-500">Last 30 days · {formatZar(days.reduce((s, d) => s + d.cents, 0))}</p>
        </div>
        <RevenueChart data={days} />
      </Card>

      <div className="mt-6 grid gap-6 [&>*]:min-w-0">
        <section>
          <div className="mb-2 flex items-baseline justify-between">
            <h2 className="font-semibold text-ink-950">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm font-medium text-brand-700 hover:underline">All orders</Link>
          </div>
          <TableWrap>
            <thead><tr><Th>Customer</Th><Th>Item</Th><Th className="text-right">Amount</Th><Th>Status</Th><Th>Created</Th></tr></thead>
            <tbody className="divide-y divide-ink-100">
              {recentOrders.length === 0 && <EmptyRow colSpan={5}>No orders yet.</EmptyRow>}
              {recentOrders.map((o) => (
                <tr key={o.id}>
                  <Td><Link href={`/admin/users/${o.userId}`} className="font-medium hover:underline">{o.user.email}</Link></Td>
                  <Td className="max-w-[16rem] truncate">{productLabel(o)}</Td>
                  <Td className="text-right tabular-nums">{formatZar(o.amountCents)}</Td>
                  <Td><StatusBadge status={o.status} /></Td>
                  <Td className="text-ink-600">{formatDateTime(o.createdAt)}</Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </section>
        <section>
          <div className="mb-2 flex items-baseline justify-between">
            <h2 className="font-semibold text-ink-950">Top courses by sales</h2>
            <Link href="/admin/courses" className="text-sm font-medium text-brand-700 hover:underline">Course stats</Link>
          </div>
          <TableWrap>
            <thead><tr><Th>Course</Th><Th className="text-right">Sales</Th><Th className="text-right">Revenue</Th></tr></thead>
            <tbody className="divide-y divide-ink-100">
              {top.length === 0 && <EmptyRow colSpan={3}>No single-course sales yet.</EmptyRow>}
              {top.map((t) => (
                <tr key={t.slug}>
                  <Td className="max-w-[14rem] truncate">{t.title}</Td>
                  <Td className="text-right tabular-nums">{t.sales}</Td>
                  <Td className="text-right tabular-nums">{formatZar(t.revenue)}</Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </section>
      </div>
    </div>
  );
}
