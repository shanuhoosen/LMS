import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { ADMIN_PAGE_SIZE } from "@/lib/commerce/admin";
import { formatDate } from "@/lib/commerce/format";
import { Badge, Button, Input } from "@/components/ui";
import { AdminTitle } from "@/components/admin/Kpi";
import { TableWrap, Th, Td, EmptyRow } from "@/components/admin/Table";
import { Pagination, parsePage } from "@/components/admin/Pagination";
import { Flash } from "@/components/commerce/Flash";

export const metadata: Metadata = { title: "Users" };

export default async function AdminUsers({ searchParams }: { searchParams: Promise<{ q?: string; page?: string; notice?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const q = (sp.q ?? "").trim().slice(0, 100);
  const page = parsePage(sp.page);
  const where: Prisma.UserWhereInput = q ? { OR: [{ email: { contains: q.toLowerCase() } }, { name: { contains: q } }] } : {};
  const [total, users] = await Promise.all([
    db.user.count({ where }),
    db.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * ADMIN_PAGE_SIZE,
      take: ADMIN_PAGE_SIZE,
      include: { _count: { select: { orders: { where: { status: "PAID" } }, entitlements: true, certificates: true, progress: true } } },
    }),
  ]);

  return (
    <div>
      <AdminTitle title="Users" description={`${total} ${q ? "matching" : "registered"} user${total === 1 ? "" : "s"}`} />
      <Flash notice={sp.notice} error={sp.error} className="mb-4" />
      <form className="mb-4 flex max-w-lg gap-2" role="search">
        <label htmlFor="q" className="sr-only">Search users</label>
        <Input id="q" name="q" defaultValue={q} placeholder="Search by email or name" type="search" />
        <Button type="submit" variant="secondary">Search</Button>
      </form>
      <TableWrap>
        <thead><tr><Th>User</Th><Th>Role</Th><Th className="text-right">Paid orders</Th><Th className="text-right">Lessons</Th><Th className="text-right">Certificates</Th><Th>Joined</Th><Th>Last login</Th></tr></thead>
        <tbody className="divide-y divide-ink-100">
          {users.length === 0 && <EmptyRow colSpan={7}>No users found.</EmptyRow>}
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-ink-50/50">
              <Td>
                <Link href={`/admin/users/${u.id}`} className="font-medium text-ink-900 hover:underline">{u.name}</Link>
                <div className="text-xs text-ink-500">{u.email}</div>
              </Td>
              <Td>{u.role === "ADMIN" ? <Badge tone="brand">Admin</Badge> : <Badge>Learner</Badge>}</Td>
              <Td className="text-right tabular-nums">{u._count.orders}</Td>
              <Td className="text-right tabular-nums">{u._count.progress}</Td>
              <Td className="text-right tabular-nums">{u._count.certificates}</Td>
              <Td className="text-ink-600">{formatDate(u.createdAt)}</Td>
              <Td className="text-ink-600">{formatDate(u.lastLoginAt)}</Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Pagination basePath="/admin/users" params={{ q: q || undefined }} page={page} pageSize={ADMIN_PAGE_SIZE} total={total} />
    </div>
  );
}
