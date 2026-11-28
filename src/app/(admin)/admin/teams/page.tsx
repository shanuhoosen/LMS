import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/commerce/format";
import { formatZar } from "@/config/site";
import { ProgressBar } from "@/components/ui";
import { AdminTitle } from "@/components/admin/Kpi";
import { TableWrap, Th, Td, EmptyRow } from "@/components/admin/Table";
import { StatusBadge } from "@/components/commerce/StatusBadge";

export const metadata: Metadata = { title: "Teams" };

export default async function AdminTeams() {
  await requireAdmin();
  const now = new Date();
  const [orgs, used, active] = await Promise.all([
    db.organization.findMany({
      orderBy: { createdAt: "desc" },
      include: { owner: { select: { id: true, name: true, email: true } }, orders: { where: { status: "PAID" }, select: { amountCents: true } } },
    }),
    db.membership.groupBy({ by: ["orgId"], where: { status: { in: ["ACTIVE", "INVITED"] } }, _count: { _all: true } }),
    db.membership.groupBy({ by: ["orgId"], where: { status: "ACTIVE" }, _count: { _all: true } }),
  ]);
  const usedBy = new Map(used.map((u) => [u.orgId, u._count._all]));
  const activeBy = new Map(active.map((u) => [u.orgId, u._count._all]));

  return (
    <div>
      <AdminTitle title="Teams" description={`${orgs.length} organisation${orgs.length === 1 ? "" : "s"}. Used seats include pending invitations.`} />
      <TableWrap>
        <thead><tr><Th>Organisation</Th><Th>Owner</Th><Th>Seats used</Th><Th className="text-right">Joined</Th><Th>Expires</Th><Th>Status</Th><Th className="text-right">Paid</Th><Th>Created</Th></tr></thead>
        <tbody className="divide-y divide-ink-100">
          {orgs.length === 0 && <EmptyRow colSpan={8}>No team plans yet.</EmptyRow>}
          {orgs.map((o) => {
            const u = usedBy.get(o.id) ?? 0;
            const live = !!o.expiresAt && o.expiresAt > now;
            return (
              <tr key={o.id}>
                <Td className="font-medium">{o.name}<div className="font-mono text-[11px] text-ink-400">{o.id}</div></Td>
                <Td><Link href={`/admin/users/${o.owner.id}`} className="hover:underline">{o.owner.name}</Link><div className="text-xs text-ink-500">{o.owner.email}</div></Td>
                <Td><div className="flex min-w-[8rem] items-center gap-2"><ProgressBar value={o.seats ? (u / o.seats) * 100 : 0} className="w-20" /><span className="tabular-nums text-xs">{u} / {o.seats}</span></div></Td>
                <Td className="text-right tabular-nums">{activeBy.get(o.id) ?? 0}</Td>
                <Td className="text-ink-600">{formatDate(o.expiresAt)}</Td>
                <Td><StatusBadge status={live ? "ACTIVE" : "EXPIRED"} /></Td>
                <Td className="text-right tabular-nums">{formatZar(o.orders.reduce((s, x) => s + x.amountCents, 0))}</Td>
                <Td className="text-ink-600">{formatDate(o.createdAt)}</Td>
              </tr>
            );
          })}
        </tbody>
      </TableWrap>
    </div>
  );
}
