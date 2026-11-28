import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { ADMIN_PAGE_SIZE, ORDER_STATUSES } from "@/lib/commerce/admin";
import { orderWhere } from "@/lib/commerce/admin-queries";
import { productLabel } from "@/lib/commerce/orders";
import { formatDateTime } from "@/lib/commerce/format";
import { formatZar } from "@/config/site";
import { Button, ButtonLink, Input } from "@/components/ui";
import { AdminTitle } from "@/components/admin/Kpi";
import { TableWrap, Th, Td, EmptyRow } from "@/components/admin/Table";
import { Pagination, parsePage } from "@/components/admin/Pagination";
import { Flash } from "@/components/commerce/Flash";
import { StatusBadge } from "@/components/commerce/StatusBadge";
import { ConfirmSubmit } from "@/components/commerce/ConfirmSubmit";
import { refundOrderAction } from "../actions";

export const metadata: Metadata = { title: "Orders" };

export default async function AdminOrders({ searchParams }: { searchParams: Promise<{ status?: string; q?: string; page?: string; notice?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const page = parsePage(sp.page);
  const status = ORDER_STATUSES.find((s) => s === sp.status);
  const q = (sp.q ?? "").trim();
  const where = orderWhere({ status, q });
  const [total, orders, sum] = await Promise.all([
    db.order.count({ where }),
    db.order.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * ADMIN_PAGE_SIZE, take: ADMIN_PAGE_SIZE, include: { user: { select: { email: true, name: true } } } }),
    db.order.aggregate({ where: { ...where, status: "PAID" }, _sum: { amountCents: true } }),
  ]);
  const qs = new URLSearchParams();
  if (status) qs.set("status", status);
  if (q) qs.set("q", q);
  const returnTo = `/admin/orders${qs.toString() ? `?${qs}` : ""}`;

  return (
    <div>
      <AdminTitle
        title="Orders"
        description={`${total} order${total === 1 ? "" : "s"} · ${formatZar(sum._sum.amountCents ?? 0)} paid in this view`}
        actions={<ButtonLink href={`/api/admin/orders/export${qs.toString() ? `?${qs}` : ""}`} prefetch={false} variant="secondary" size="sm"><Download className="h-4 w-4" aria-hidden /> Export CSV</ButtonLink>}
      />
      <Flash notice={sp.notice} error={sp.error} className="mb-4" />
      <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
        {[undefined, ...ORDER_STATUSES].map((s) => {
          const p = new URLSearchParams();
          if (s) p.set("status", s);
          if (q) p.set("q", q);
          const active = s === status;
          return (
            <Link key={s ?? "all"} href={`/admin/orders${p.toString() ? `?${p}` : ""}`} aria-current={active ? "true" : undefined}
              className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${active ? "bg-ink-900 text-white ring-ink-900" : "bg-white text-ink-700 ring-ink-200 hover:bg-ink-50"}`}>
              {s ? s.charAt(0) + s.slice(1).toLowerCase() : "All"}
            </Link>
          );
        })}
      </div>
      <form className="mb-4 flex max-w-lg gap-2" role="search">
        {status && <input type="hidden" name="status" value={status} />}
        <label htmlFor="q" className="sr-only">Search orders</label>
        <Input id="q" name="q" type="search" defaultValue={q} placeholder="Order ID, email, name, coupon or PayFast ref" />
        <Button type="submit" variant="secondary">Search</Button>
      </form>
      <TableWrap>
        <thead><tr><Th>Order</Th><Th>Customer</Th><Th>Item</Th><Th className="text-right">Amount</Th><Th>Status</Th><Th>Provider</Th><Th>Created</Th><Th className="text-right">Action</Th></tr></thead>
        <tbody className="divide-y divide-ink-100">
          {orders.length === 0 && <EmptyRow colSpan={8}>No orders match.</EmptyRow>}
          {orders.map((o) => (
            <tr key={o.id}>
              <Td><span className="font-mono text-xs">{o.id}</span>{o.providerRef && <div className="text-xs text-ink-500">{o.providerRef}</div>}</Td>
              <Td><Link href={`/admin/users/${o.userId}`} className="font-medium hover:underline">{o.user.name}</Link><div className="text-xs text-ink-500">{o.user.email}</div></Td>
              <Td className="max-w-[16rem] truncate" title={productLabel(o)}>{productLabel(o)}</Td>
              <Td className="text-right tabular-nums">
                {formatZar(o.amountCents)}
                {o.discountCents > 0 && <div className="text-xs text-ink-500">−{formatZar(o.discountCents)}{o.couponCode ? ` ${o.couponCode}` : ""}</div>}
              </Td>
              <Td><StatusBadge status={o.status} /></Td>
              <Td className="text-ink-600">{o.provider}</Td>
              <Td className="text-ink-600">{formatDateTime(o.createdAt)}</Td>
              <Td className="text-right">
                {o.status === "PAID" && (
                  <form action={refundOrderAction}>
                    <input type="hidden" name="orderId" value={o.id} />
                    <input type="hidden" name="returnTo" value={returnTo} />
                    <ConfirmSubmit variant="ghost" size="sm" className="text-red-700 hover:bg-red-50"
                      confirmMessage={`Mark order ${o.id} (${formatZar(o.amountCents)}) as refunded?\n\nThis revokes the access it granted${o.product === "TEAM" ? " and ends the team plan for every member immediately" : ""}. Refund the money in PayFast separately.`}>
                      Mark refunded
                    </ConfirmSubmit>
                  </form>
                )}
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Pagination basePath="/admin/orders" params={{ status, q: q || undefined }} page={page} pageSize={ADMIN_PAGE_SIZE} total={total} />
    </div>
  );
}
