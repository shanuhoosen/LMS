import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { Container } from "@/components/ui";
import { AdminNav } from "@/components/admin/AdminNav";
import { site } from "@/config/site";

export const metadata: Metadata = { title: { default: "Admin", template: `%s · Admin | ${site.name}` }, robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="min-h-[70vh] bg-ink-50/50">
      <Container className="py-6 lg:py-8">
        <div className="lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
          <aside className="mb-6 lg:mb-0">
            <div className="lg:sticky lg:top-6">
              <p className="mb-3 hidden px-3 text-xs font-semibold uppercase tracking-wider text-ink-500 lg:block">Back office</p>
              <AdminNav />
              <p className="mt-6 hidden px-3 text-xs text-ink-500 lg:block">Signed in as<br /><span className="font-medium text-ink-700">{admin.email}</span></p>
            </div>
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </div>
  );
}
