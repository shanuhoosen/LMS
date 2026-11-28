import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { getAccess } from "@/lib/access";
import { getCourse, listCourses } from "@/lib/catalog";
import { productLabel } from "@/lib/commerce/orders";
import { formatDate, formatDateTime } from "@/lib/commerce/format";
import { formatZar } from "@/config/site";
import { Badge, Card, Input, Label } from "@/components/ui";
import { AdminTitle } from "@/components/admin/Kpi";
import { TableWrap, Th, Td, EmptyRow } from "@/components/admin/Table";
import { Flash } from "@/components/commerce/Flash";
import { StatusBadge } from "@/components/commerce/StatusBadge";
import { ConfirmSubmit } from "@/components/commerce/ConfirmSubmit";
import { grantEntitlementAction, revokeEntitlementAction, toggleAdminAction } from "../../actions";

export const metadata: Metadata = { title: "User" };

const selectClass = "w-full rounded-lg border border-ink-200 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30";

export default async function AdminUserDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ notice?: string; error?: string }> }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;
  const user = await db.user.findUnique({
    where: { id },
    include: {
      entitlements: { orderBy: { createdAt: "desc" } },
      orders: { orderBy: { createdAt: "desc" } },
      certificates: { orderBy: { issuedAt: "desc" } },
      memberships: { include: { org: true }, orderBy: { createdAt: "desc" } },
    },
  });
  if (!user) notFound();
  const [access, progress] = await Promise.all([
    getAccess(user.id),
    db.lessonProgress.groupBy({ by: ["courseSlug"], where: { userId: user.id }, _count: { _all: true }, _max: { completedAt: true } }),
  ]);
  const now = new Date();
  const self = `/admin/users/${user.id}`;
  const courses = listCourses();
  const certSlugs = new Set(user.certificates.map((c) => c.courseSlug));

  return (
    <div>
      <p className="mb-2 text-sm"><Link href="/admin/users" className="text-ink-500 hover:text-ink-800">← All users</Link></p>
      <AdminTitle
        title={user.name}
        description={`${user.email} · joined ${formatDate(user.createdAt)} · last login ${formatDateTime(user.lastLoginAt)}`}
        actions={
          <form action={toggleAdminAction}>
            <input type="hidden" name="userId" value={user.id} />
            <input type="hidden" name="returnTo" value={self} />
            <ConfirmSubmit
              variant={user.role === "ADMIN" ? "danger" : "secondary"}
              size="sm"
              disabled={user.id === admin.id}
              title={user.id === admin.id ? "You can't change your own role" : undefined}
              confirmMessage={user.role === "ADMIN" ? `Remove admin rights from ${user.email}?` : `Give ${user.email} full admin access to the back office?`}
            >
              {user.role === "ADMIN" ? "Remove admin role" : "Make admin"}
            </ConfirmSubmit>
          </form>
        }
      />
      <Flash notice={sp.notice} error={sp.error} className="mb-4" />

      <div className="mb-6 flex flex-wrap gap-2 text-sm">
        {user.role === "ADMIN" && <Badge tone="brand">Admin</Badge>}
        {access.allAccess ? <Badge tone="accent">All-Access{access.via === "TEAM" ? " via team" : ""} until {formatDate(access.allAccessExpiresAt)}</Badge> : <Badge>No All-Access</Badge>}
        <Badge>{access.courseSlugs.size} course{access.courseSlugs.size === 1 ? "" : "s"} owned</Badge>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] [&>*]:min-w-0">
        <section>
          <h2 className="mb-2 font-semibold text-ink-950">Entitlements</h2>
          <TableWrap>
            <thead><tr><Th>Access</Th><Th>Source</Th><Th>Expires</Th><Th>Status</Th><Th className="text-right">Action</Th></tr></thead>
            <tbody className="divide-y divide-ink-100">
              {user.entitlements.length === 0 && <EmptyRow colSpan={5}>No entitlements.</EmptyRow>}
              {user.entitlements.map((e) => {
                const active = !e.expiresAt || e.expiresAt > now;
                return (
                  <tr key={e.id}>
                    <Td>{e.kind === "ALL_ACCESS" ? "All-Access" : getCourse(e.courseSlug ?? "")?.title ?? e.courseSlug}</Td>
                    <Td><Badge>{e.source}</Badge></Td>
                    <Td className="text-ink-600">{e.expiresAt ? formatDate(e.expiresAt) : "Lifetime"}</Td>
                    <Td><StatusBadge status={active ? "ACTIVE" : "EXPIRED"} /></Td>
                    <Td className="text-right">
                      {active && (
                        <form action={revokeEntitlementAction}>
                          <input type="hidden" name="entitlementId" value={e.id} />
                          <input type="hidden" name="returnTo" value={self} />
                          <ConfirmSubmit variant="ghost" size="sm" className="text-red-700 hover:bg-red-50" confirmMessage="Revoke this access now?">Revoke</ConfirmSubmit>
                        </form>
                      )}
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </TableWrap>
        </section>

        <Card className="h-fit p-5">
          <h2 className="font-semibold text-ink-950">Grant access</h2>
          <form action={grantEntitlementAction} className="mt-3 space-y-3">
            <input type="hidden" name="userId" value={user.id} />
            <input type="hidden" name="returnTo" value={self} />
            <div>
              <Label htmlFor="kind">What</Label>
              <select id="kind" name="kind" className={selectClass} defaultValue="COURSE">
                <option value="COURSE">A single course</option>
                <option value="ALL_ACCESS">All-Access (every course)</option>
              </select>
            </div>
            <div>
              <Label htmlFor="courseSlug">Course (for single-course grants)</Label>
              <select id="courseSlug" name="courseSlug" className={selectClass}>
                {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
              </select>
            </div>
            <div>
              <Label htmlFor="expiresAt">Expires on</Label>
              <Input id="expiresAt" name="expiresAt" type="date" aria-describedby="exp-help" />
              <p id="exp-help" className="mt-1 text-xs text-ink-500">Leave empty for lifetime access.</p>
            </div>
            <ConfirmSubmit pendingLabel="Granting…">Grant access</ConfirmSubmit>
          </form>
        </Card>
      </div>

      <section className="mt-8">
        <h2 className="mb-2 font-semibold text-ink-950">Orders</h2>
        <TableWrap>
          <thead><tr><Th>Order</Th><Th>Item</Th><Th className="text-right">Amount</Th><Th>Status</Th><Th>Provider</Th><Th>Created</Th></tr></thead>
          <tbody className="divide-y divide-ink-100">
            {user.orders.length === 0 && <EmptyRow colSpan={6}>No orders.</EmptyRow>}
            {user.orders.map((o) => (
              <tr key={o.id}>
                <Td><Link href={`/admin/orders?q=${o.id}`} className="font-mono text-xs hover:underline">{o.id}</Link></Td>
                <Td>{productLabel(o)}</Td>
                <Td className="text-right tabular-nums">{formatZar(o.amountCents)}{o.couponCode && <div className="text-xs text-ink-500">{o.couponCode}</div>}</Td>
                <Td><StatusBadge status={o.status} /></Td>
                <Td className="text-ink-600">{o.provider}</Td>
                <Td className="text-ink-600">{formatDateTime(o.createdAt)}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
        <section>
          <h2 className="mb-2 font-semibold text-ink-950">Progress</h2>
          <TableWrap>
            <thead><tr><Th>Course</Th><Th className="text-right">Lessons</Th><Th>Last activity</Th><Th>Done</Th></tr></thead>
            <tbody className="divide-y divide-ink-100">
              {progress.length === 0 && <EmptyRow colSpan={4}>No lessons completed yet.</EmptyRow>}
              {progress.map((p) => {
                const c = getCourse(p.courseSlug);
                return (
                  <tr key={p.courseSlug}>
                    <Td className="max-w-[14rem] truncate">{c?.title ?? p.courseSlug}</Td>
                    <Td className="text-right tabular-nums">{p._count._all}{c?.lessonCount ? ` / ${c.lessonCount}` : ""}</Td>
                    <Td className="text-ink-600">{formatDate(p._max.completedAt)}</Td>
                    <Td>{certSlugs.has(p.courseSlug) ? <Badge tone="accent">Certified</Badge> : "—"}</Td>
                  </tr>
                );
              })}
            </tbody>
          </TableWrap>
        </section>
        <section>
          <h2 className="mb-2 font-semibold text-ink-950">Certificates and teams</h2>
          <TableWrap>
            <thead><tr><Th>Certificate</Th><Th>Course</Th><Th className="text-right">Score</Th><Th>Issued</Th></tr></thead>
            <tbody className="divide-y divide-ink-100">
              {user.certificates.length === 0 && <EmptyRow colSpan={4}>No certificates.</EmptyRow>}
              {user.certificates.map((c) => (
                <tr key={c.id}>
                  <Td><Link href={`/verify/${c.id}`} className="font-mono text-xs hover:underline">{c.id}</Link></Td>
                  <Td className="max-w-[12rem] truncate">{getCourse(c.courseSlug)?.title ?? c.courseSlug}</Td>
                  <Td className="text-right tabular-nums">{c.scorePct}%</Td>
                  <Td className="text-ink-600">{formatDate(c.issuedAt)}</Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
          {user.memberships.length > 0 && (
            <ul className="mt-3 space-y-1 text-sm text-ink-700">
              {user.memberships.map((m) => (
                <li key={m.id}><Link href="/admin/teams" className="font-medium hover:underline">{m.org.name}</Link>: {m.role.toLowerCase()}, <StatusBadge status={m.status} /></li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
