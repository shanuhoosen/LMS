import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { site } from "@/config/site";
import { Card, Container } from "@/components/ui";
import { VerifyForm } from "./VerifyForm";

export const metadata: Metadata = { title: "Verify a certificate", description: `Check that a ${site.name} certificate is genuine.` };

export default async function VerifyIndex({ searchParams }: { searchParams: Promise<{ code?: string | string[] }> }) {
  const { code } = await searchParams;
  const c = (Array.isArray(code) ? code[0] : code)?.trim().toUpperCase().replace(/\s+/g, "");
  if (c) redirect(`/verify/${encodeURIComponent(c.slice(0, 20))}`);
  return (
    <Container className="max-w-2xl py-12 sm:py-20">
      <ShieldCheck className="h-10 w-10 text-accent-600" aria-hidden />
      <h1 className="mt-4 text-3xl font-bold text-ink-950 sm:text-4xl">Verify a certificate</h1>
      <p className="mt-2 text-ink-600">Enter the code printed on a {site.name} certificate to confirm it&apos;s genuine.</p>
      <Card className="mt-8 p-6"><VerifyForm /></Card>
    </Container>
  );
}
