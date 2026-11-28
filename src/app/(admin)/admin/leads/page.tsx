import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { ADMIN_PAGE_SIZE, LEAD_KINDS } from "@/lib/commerce/admin";
import { leadWhere } from "@/lib/commerce/admin-queries";
import { formatDateTime } from "@/lib/commerce/format";
import { Badge, Button, ButtonLink, Input } from "@/components/ui";
import { AdminTitle } from "@/components/admin/Kpi";
import { TableWrap, Th, Td, EmptyRow } from "@/components/admin/Table";
import { Pagination, parsePage } from "@/components/admin/Pagination";

export const metadata: Metadata = { title: "Leads" };

const kindLabel: Record<string, string> = { TEAM_ENQUIRY: "Team enquiry", CONTACT: "Contact", NEWSLETTER: "Newsletter" };

export default async function AdminLeads({ searchParams }: { searchParams: Promise<{ kind?: string; q?: string; page?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const kind = LEAD_KINDS.find((k) => k === sp.kind);
  const q = (sp.q ?? "").trim();
  const page = parsePage(sp.page);
  const where = leadWhere({ kind, q });
  const [total, leads, counts] = await Promise.all([
    db.lead.count({ where }),
    db.lead.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * ADMIN_PAGE_SIZE, take: ADMIN_PAGE_SIZE }),
    db.lead.groupBy({ by: ["kind"], _count: { _all: true } }),
  ]);
  const countBy = new Map(counts.map((c) => [c.kind, c._count._all]));
  const all = counts.reduce((s, c) => s + c._count._all, 0);
  const qs = new URLSearchParams();
  if (kind) qs.set("kind", kind);
  if (q) qs.set("q", q);

  return (
    <div>
      <AdminTitle
        title="Leads"
        description="Team enquiries, contact messages and newsletter sign-ups from the website."
        actions={<ButtonLink href={`/api/admin/leads/export${qs.toString() ? `?${qs}` : ""}`} prefetch={false} variant="secondary" size="sm"><Download className="h-4 w-4" aria-hidden /> Export CSV</ButtonLink>}
      />
      <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter by kind">
        {[undefined, ...LEAD_KINDS].map((k) => {
          const p = new URLSearchParams();
          if (k) p.set("kind", k);
          if (q) p.set("q", q);
          const active = k === kind;
          return (
            <Link key={k ?? "all"} href={`/admin/leads${p.toString() ? `?${p}` : ""}`} aria-current={active ? "true" : undefined}
              className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${active ? "bg-ink-900 text-white ring-ink-900" : "bg-white text-ink-700 ring-ink-200 hover:bg-ink-50"}`}>
              {k ? kindLabel[k] : "All"} ({k ? countBy.get(k) ?? 0 : all})
            </Link>
          );
        })}
      </div>
      <form className="mb-4 flex max-w-lg gap-2" role="search">
        {kind && <input type="hidden" name="kind" value={kind} />}
        <label htmlFor="q" className="sr-only">Search leads</label>
        <Input id="q" name="q" type="search" defaultValue={q} placeholder="Search email, name or company" />
        <Button type="submit" variant="secondary">Search</Button>
      </form>
      <TableWrap>
        <thead><tr><Th>Received</Th><Th>Kind</Th><Th>Contact</Th><Th>Company</Th><Th className="text-right">Team size</Th><Th>Message</Th></tr></thead>
        <tbody className="divide-y divide-ink-100">
          {leads.length === 0 && <EmptyRow colSpan={6}>No leads yet.</EmptyRow>}
          {leads.map((l) => (
            <tr key={l.id} className="align-top">
              <Td className="text-ink-600">{formatDateTime(l.createdAt)}</Td>
              <Td><Badge tone={l.kind === "TEAM_ENQUIRY" ? "brand" : "ink"}>{kindLabel[l.kind] ?? l.kind}</Badge></Td>
              <Td>{l.name && <div className="font-medium">{l.name}</div>}<a href={`mailto:${l.email}`} className="text-xs text-brand-700 hover:underline">{l.email}</a></Td>
              <Td>{l.company ?? "—"}</Td>
              <Td className="text-right tabular-nums">{l.teamSize ?? "—"}</Td>
              <Td className="min-w-[16rem] max-w-md whitespace-pre-line text-ink-700">{l.message ?? "—"}</Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Pagination basePath="/admin/leads" params={{ kind, q: q || undefined }} page={page} pageSize={ADMIN_PAGE_SIZE} total={total} />
    </div>
  );
}
