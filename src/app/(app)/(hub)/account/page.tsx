import type { Metadata } from "next";
import Link from "next/link";
import { LogOut, Receipt, ShieldCheck } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { getAccess } from "@/lib/access";
import { getCourse } from "@/lib/catalog";
import { formatZar, pricing } from "@/config/site";
import { logout } from "@/lib/learn/actions";
import { Badge, Button, ButtonLink, Card, Container } from "@/components/ui";
import { ChangePasswordForm, UpdateNameForm } from "@/components/auth/forms";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

const fmtDate = (d: Date) => d.toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" });

const statusTone: Record<string, string> = {
  PAID: "bg-teal-50 text-teal-700",
  PENDING: "bg-brand-50 text-brand-700",
  FAILED: "bg-red-50 text-red-700",
  CANCELLED: "bg-ink-50 text-ink-600",
  REFUNDED: "bg-ink-50 text-ink-600",
};

function itemLabel(o: { product: string; courseSlug: string | null; seats: number | null; orgName: string | null }) {
  if (o.product === "COURSE") return getCourse(o.courseSlug ?? "")?.title ?? o.courseSlug ?? "Course";
  if (o.product === "ALL_ACCESS") return pricing.allAccess.label;
  if (o.product === "TEAM") return `Team: ${o.seats ?? "?"} seats${o.orgName ? ` (${o.orgName})` : ""}`;
  return o.product;
}

export default async function AccountPage() {
  const user = await requireUser("/account");
  const [access, orders, full] = await Promise.all([
    getAccess(user.id),
    db.order.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
    db.user.findUniqueOrThrow({ where: { id: user.id }, select: { createdAt: true } }),
  ]);
  const ownedCourses = [...access.courseSlugs].map((s) => getCourse(s)?.title ?? s);

  return (
    <Container className="py-8 sm:py-12">
      <h1 className="text-3xl font-bold text-ink-950 sm:text-4xl">Account</h1>
      <p className="mt-2 text-ink-600">{user.email} · member since {fmtDate(full.createdAt)}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-ink-950">Profile</h2>
            <div className="mt-4 max-w-md"><UpdateNameForm name={user.name} /></div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-ink-950">Change password</h2>
            <div className="mt-4 max-w-md"><ChangePasswordForm /></div>
          </Card>

          <Card className="overflow-hidden">
            <h2 className="flex items-center gap-2 p-6 pb-4 text-lg font-semibold text-ink-950"><Receipt className="h-5 w-5 text-ink-400" aria-hidden /> Order history</h2>
            {orders.length === 0 ? (
              <p className="px-6 pb-6 text-sm text-ink-600">No orders yet. <Link href="/pricing" className="font-semibold text-brand-700 hover:underline">See plans and pricing</Link>.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <thead className="border-y border-ink-100 bg-ink-50/60 text-xs uppercase tracking-wider text-ink-500">
                    <tr><th scope="col" className="px-6 py-3 font-semibold">Date</th><th scope="col" className="px-6 py-3 font-semibold">Item</th><th scope="col" className="px-6 py-3 text-right font-semibold">Amount</th><th scope="col" className="px-6 py-3 font-semibold">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100">
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td className="whitespace-nowrap px-6 py-3 text-ink-600">{fmtDate(o.createdAt)}</td>
                        <td className="px-6 py-3 font-medium text-ink-900">{itemLabel(o)}{o.couponCode && <span className="ml-2 text-xs font-normal text-ink-500">({o.couponCode})</span>}</td>
                        <td className="whitespace-nowrap px-6 py-3 text-right tabular-nums text-ink-900">{formatZar(o.amountCents)}</td>
                        <td className="px-6 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", statusTone[o.status] ?? "bg-ink-50 text-ink-600")}>{o.status.charAt(0) + o.status.slice(1).toLowerCase()}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>

        <aside className="space-y-6">
          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink-950"><ShieldCheck className="h-5 w-5 text-accent-600" aria-hidden /> Your access</h2>
            {access.allAccess ? (
              <div className="mt-3 space-y-1 text-sm text-ink-700">
                <p><Badge tone="accent">{access.via === "TEAM" ? "Team" : "All-Access"}</Badge></p>
                <p className="pt-2">Every course is unlocked{access.allAccessExpiresAt ? ` until ${fmtDate(access.allAccessExpiresAt)}` : " with lifetime access"}.</p>
              </div>
            ) : ownedCourses.length > 0 ? (
              <div className="mt-3 text-sm text-ink-700">
                <p>Lifetime access to:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">{ownedCourses.map((t) => <li key={t}>{t}</li>)}</ul>
                <ButtonLink href="/checkout?product=all-access" size="sm" variant="secondary" className="mt-4">Upgrade to All-Access</ButtonLink>
              </div>
            ) : (
              <div className="mt-3 text-sm text-ink-700">
                <p>You&apos;re on free previews.</p>
                <ButtonLink href="/pricing" size="sm" className="mt-4">See plans</ButtonLink>
              </div>
            )}
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-ink-950">Sign out</h2>
            <p className="mt-1 text-sm text-ink-600">Sign out of {user.email} on this device.</p>
            <form action={logout} className="mt-4">
              <Button type="submit" variant="secondary"><LogOut className="h-4 w-4" aria-hidden /> Sign out</Button>
            </form>
          </Card>
        </aside>
      </div>
    </Container>
  );
}
