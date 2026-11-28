import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { safeNext } from "@/lib/learn/safe-next";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignupForm } from "@/components/auth/forms";

export const metadata: Metadata = { title: "Create your account", robots: { index: false } };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const { next: raw } = await searchParams;
  const next = safeNext(Array.isArray(raw) ? raw[0] : raw);
  if (await getCurrentUser()) redirect(next);
  const qs = next !== "/dashboard" ? `?next=${encodeURIComponent(next)}` : "";
  return (
    <AuthShell
      title="Create your free account"
      subtitle="Start with free preview lessons. No card needed."
      footer={<>Already have an account? <Link href={`/login${qs}`} className="font-semibold text-brand-700 hover:underline">Log in</Link></>}
    >
      <SignupForm next={next} />
    </AuthShell>
  );
}
