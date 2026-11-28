import type { Metadata } from "next";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/commerce/format";
import { Card, Input, Label } from "@/components/ui";
import { AdminTitle } from "@/components/admin/Kpi";
import { TableWrap, Th, Td, EmptyRow } from "@/components/admin/Table";
import { Flash } from "@/components/commerce/Flash";
import { StatusBadge } from "@/components/commerce/StatusBadge";
import { ConfirmSubmit } from "@/components/commerce/ConfirmSubmit";
import { createCouponAction, setCouponActiveAction } from "../actions";

export const metadata: Metadata = { title: "Coupons" };

export default async function AdminCoupons({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const now = new Date();
  const coupons = await db.coupon.findMany({ orderBy: [{ active: "desc" }, { createdAt: "desc" }] });

  return (
    <div>
      <AdminTitle title="Coupons" description="Percentage discounts applied at checkout. Redemptions count once an order is paid." />
      <Flash notice={sp.notice} error={sp.error} className="mb-4" />
      <Card className="mb-6 p-5">
        <h2 className="font-semibold text-ink-950">New coupon</h2>
        <form action={createCouponAction} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
          <div><Label htmlFor="code">Code</Label><Input id="code" name="code" required minLength={3} maxLength={32} placeholder="WINTER25" className="uppercase" /></div>
          <div><Label htmlFor="percentOff">Percent off</Label><Input id="percentOff" name="percentOff" type="number" min={1} max={100} required placeholder="25" /></div>
          <div><Label htmlFor="maxRedemptions">Max redemptions</Label><Input id="maxRedemptions" name="maxRedemptions" type="number" min={1} placeholder="Unlimited" /></div>
          <div><Label htmlFor="expiresAt">Expires on</Label><Input id="expiresAt" name="expiresAt" type="date" /></div>
          <ConfirmSubmit pendingLabel="Creating…">Create coupon</ConfirmSubmit>
        </form>
      </Card>
      <TableWrap>
        <thead><tr><Th>Code</Th><Th className="text-right">Discount</Th><Th className="text-right">Redemptions</Th><Th>Expires</Th><Th>Status</Th><Th>Created</Th><Th className="text-right">Action</Th></tr></thead>
        <tbody className="divide-y divide-ink-100">
          {coupons.length === 0 && <EmptyRow colSpan={7}>No coupons yet.</EmptyRow>}
          {coupons.map((c) => {
            const expired = !!c.expiresAt && c.expiresAt <= now;
            const exhausted = c.maxRedemptions !== null && c.redemptions >= c.maxRedemptions;
            const status = !c.active ? "CANCELLED" : expired ? "EXPIRED" : exhausted ? "FAILED" : "ACTIVE";
            return (
              <tr key={c.code}>
                <Td className="font-mono font-semibold">{c.code}</Td>
                <Td className="text-right tabular-nums">{c.percentOff}%</Td>
                <Td className="text-right tabular-nums">{c.redemptions}{c.maxRedemptions !== null ? ` / ${c.maxRedemptions}` : ""}</Td>
                <Td className="text-ink-600">{c.expiresAt ? formatDate(c.expiresAt) : "Never"}</Td>
                <Td>{status === "CANCELLED" ? <span className="text-xs text-ink-500">Inactive</span> : status === "FAILED" ? <span className="text-xs text-red-700">Used up</span> : <StatusBadge status={status} />}</Td>
                <Td className="text-ink-600">{formatDate(c.createdAt)}</Td>
                <Td className="text-right">
                  <form action={setCouponActiveAction}>
                    <input type="hidden" name="code" value={c.code} />
                    <input type="hidden" name="active" value={c.active ? "false" : "true"} />
                    {c.active
                      ? <ConfirmSubmit variant="ghost" size="sm" className="text-red-700 hover:bg-red-50" confirmMessage={`Deactivate ${c.code}? It will stop working at checkout immediately.`}>Deactivate</ConfirmSubmit>
                      : <ConfirmSubmit variant="secondary" size="sm">Reactivate</ConfirmSubmit>}
                  </form>
                </Td>
              </tr>
            );
          })}
        </tbody>
      </TableWrap>
    </div>
  );
}
