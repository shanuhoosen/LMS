import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { ResetPasswordForm } from "@/components/auth/forms";
import { ButtonLink } from "@/components/ui";
import { findUsableResetToken } from "@/lib/learn/reset-tokens";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token: raw } = await searchParams;
  const token = (Array.isArray(raw) ? raw[0] : raw) ?? "";
  const valid = token ? await findUsableResetToken(token) : null;
  if (!valid) {
    return (
      <AuthShell title="This link has expired" subtitle="Reset links work once and expire after an hour. Request a fresh one and we'll email it to you.">
        <ButtonLink href="/forgot-password" size="lg" className="w-full">Request a new link</ButtonLink>
        <p className="mt-4 text-center text-sm text-ink-600"><Link href="/login" className="font-semibold text-brand-700 hover:underline">Back to log in</Link></p>
      </AuthShell>
    );
  }
  return (
    <AuthShell title="Choose a new password" subtitle="You'll be signed in straight after.">
      <ResetPasswordForm token={token} />
    </AuthShell>
  );
}
