import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ShieldX } from "lucide-react";
import { site } from "@/config/site";
import { findCertificate, normaliseCode } from "@/lib/learn/certificate-lookup";
import { Card, Container } from "@/components/ui";
import { VerifyForm } from "../VerifyForm";

type Params = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Certificate verification", robots: { index: false } };

export default async function VerifyPage({ params }: Params) {
  const { id } = await params;
  const code = normaliseCode(id).slice(0, 40);
  const cert = await findCertificate(id);
  const date = cert?.issuedAt.toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });

  return (
    <Container className="max-w-2xl py-12 sm:py-20">
      <h1 className="text-3xl font-bold text-ink-950 sm:text-4xl">Certificate verification</h1>
      <p className="mt-2 text-ink-600">Official verification by {site.name}.</p>

      {cert ? (
        <Card className="mt-8 overflow-hidden border-teal-200" role="status">
          <div className="flex items-center gap-3 bg-teal-50 px-6 py-4">
            <ShieldCheck className="h-7 w-7 text-teal-600" aria-hidden />
            <div>
              <p className="font-semibold text-teal-900">Valid certificate</p>
              <p className="font-mono text-sm text-teal-800">{cert.id}</p>
            </div>
          </div>
          <dl className="grid gap-4 p-6 sm:grid-cols-2">
            <div><dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">Awarded to</dt><dd className="mt-1 font-display text-xl font-semibold text-ink-950">{cert.learnerName}</dd></div>
            <div><dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">Date issued</dt><dd className="mt-1 text-ink-900">{date}</dd></div>
            <div className="sm:col-span-2"><dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">Course</dt><dd className="mt-1 text-ink-900">{cert.courseTitle}</dd></div>
            <div><dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">Final score</dt><dd className="mt-1 text-ink-900">{cert.scorePct}%</dd></div>
          </dl>
          <div className="border-t border-ink-100 px-6 py-4">
            <Link href={`/certificates/${cert.id}`} className="text-sm font-semibold text-brand-700 hover:underline">View the certificate</Link>
          </div>
        </Card>
      ) : (
        <Card className="mt-8 overflow-hidden border-red-200" role="status">
          <div className="flex items-center gap-3 bg-red-50 px-6 py-4">
            <ShieldX className="h-7 w-7 text-red-600" aria-hidden />
            <div>
              <p className="font-semibold text-red-900">No certificate found</p>
              <p className="break-all font-mono text-sm text-red-800">{code || "(empty)"}</p>
            </div>
          </div>
          <p className="p-6 text-sm text-ink-700">We couldn&apos;t find a certificate with this code. Check it matches the code on the certificate exactly (format AA-XXXX-XXXX). If you believe this is an error, contact <a href={`mailto:${site.supportEmail}`} className="font-medium text-brand-700 hover:underline">{site.supportEmail}</a>.</p>
        </Card>
      )}

      <Card className="mt-6 p-6">
        <h2 className="mb-4 text-lg font-semibold text-ink-950">Check another code</h2>
        <VerifyForm />
      </Card>
    </Container>
  );
}
