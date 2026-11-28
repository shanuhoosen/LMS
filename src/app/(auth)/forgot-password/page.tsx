import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/forms";

export const metadata: Metadata = { title: "Forgot password", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter the email you signed up with and we'll send you a secure link."
      footer={<>Remembered it? <Link href="/login" className="font-semibold text-brand-700 hover:underline">Back to log in</Link></>}
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
