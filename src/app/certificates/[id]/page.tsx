import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Award, Linkedin, ShieldCheck } from "lucide-react";
import { site } from "@/config/site";
import { getCurrentUser } from "@/lib/auth";
import { findCertificate } from "@/lib/learn/certificate-lookup";
import { ButtonLink, Container } from "@/components/ui";
import { PrintButton } from "@/components/learn/PrintButton";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const cert = await findCertificate((await params).id);
  if (!cert) return { title: "Certificate not found" };
  const title = `${cert.learnerName}: ${cert.courseTitle}`;
  return { title, description: `Certificate of completion issued by ${site.name}.`, openGraph: { title: `${title} | ${site.name}` }, robots: { index: false } };
}

const printCss = `
@page { size: A4 landscape; margin: 0; }
@media print {
  html, body { background: #fff !important; }
  body > header, body > footer { display: none !important; }
  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}`;

export default async function CertificatePage({ params }: Params) {
  const { id } = await params;
  const cert = await findCertificate(id);
  if (!cert) notFound();
  if (cert.id !== id) redirect(`/certificates/${cert.id}`);

  const user = await getCurrentUser();
  const isOwner = user?.id === cert.userId;
  const verifyUrl = `${site.url}/verify/${cert.id}`;
  const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${site.url}/certificates/${cert.id}`)}`;
  const date = cert.issuedAt.toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
  const verifyHost = verifyUrl.replace(/^https?:\/\//, "");

  return (
    <div className="bg-ink-50/60 print:bg-white">
      <style>{printCss}</style>
      <Container className="py-8 sm:py-12 print:max-w-none print:p-0">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <div>
            <h1 className="text-2xl font-bold text-ink-950">{isOwner ? "Your certificate" : "Certificate of completion"}</h1>
            <p className="mt-1 text-sm text-ink-600">{isOwner ? "Print it, save it as a PDF, or share it with your network." : `Issued by ${site.name} to ${cert.learnerName}.`}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <PrintButton />
            <a href={shareUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0a66c2] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#004182]">
              <Linkedin className="h-4 w-4" aria-hidden /> Share on LinkedIn
            </a>
            <ButtonLink href={`/verify/${cert.id}`} variant="secondary"><ShieldCheck className="h-4 w-4" aria-hidden /> Verify</ButtonLink>
          </div>
        </div>

        <article
          aria-label={`Certificate for ${cert.learnerName}`}
          className="relative mx-auto overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-ink-100 sm:aspect-[297/210] print:aspect-auto print:h-[210mm] print:w-[297mm] print:rounded-none print:shadow-none print:ring-0"
        >
          {/* Decorative frame */}
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,theme(colors.brand.50),transparent_55%),radial-gradient(ellipse_at_bottom_left,theme(colors.ink.50),transparent_60%)]" />
          <div aria-hidden className="absolute inset-3 rounded-lg border-[6px] border-ink-900 sm:inset-5" />
          <div aria-hidden className="absolute inset-[22px] rounded border border-brand-400 sm:inset-[38px]" />

          <div className="relative flex h-full flex-col items-center justify-between px-8 py-12 text-center sm:px-[9%] sm:py-[6%]">
            <div className="flex flex-col items-center">
              <p className="font-display text-lg font-semibold tracking-wide text-ink-900 sm:text-xl">{site.name}</p>
              <span aria-hidden className="mt-3 h-px w-16 bg-brand-400" />
            </div>

            <div className="my-8 flex flex-col items-center sm:my-0">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 sm:text-sm">Certificate of completion</p>
              <p className="mt-5 text-sm text-ink-500 sm:mt-6">This certifies that</p>
              <p className="mt-2 font-display text-4xl font-semibold leading-tight text-ink-950 sm:text-5xl lg:text-6xl">{cert.learnerName}</p>
              <p className="mt-4 text-sm text-ink-500 sm:mt-5">has successfully completed the course</p>
              <p className="mt-2 max-w-2xl font-display text-2xl font-semibold text-ink-900 sm:text-3xl">{cert.courseTitle}</p>
              <p className="mt-3 text-sm text-ink-600">with a final assessment score of <span className="font-semibold text-ink-900">{cert.scorePct}%</span></p>
            </div>

            <div className="grid w-full grid-cols-1 items-end gap-6 sm:grid-cols-3">
              <div className="sm:text-left">
                <p className="font-semibold text-ink-900">{date}</p>
                <p className="mt-1 border-t border-ink-200 pt-1 text-xs uppercase tracking-wider text-ink-500">Date issued</p>
              </div>
              <div className="flex justify-center order-first sm:order-none">
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-500 text-white shadow-md ring-4 ring-brand-100 sm:h-24 sm:w-24">
                  <Award className="h-10 w-10 sm:h-12 sm:w-12" aria-hidden />
                </span>
              </div>
              <div className="sm:text-right">
                <p className="font-mono text-sm font-semibold text-ink-900">{cert.id}</p>
                <p className="mt-1 border-t border-ink-200 pt-1 text-xs text-ink-500"><span className="uppercase tracking-wider">Verify at</span> <span className="break-all">{verifyHost}</span></p>
              </div>
            </div>
          </div>
        </article>

        <p className="mt-6 text-center text-sm text-ink-500 print:hidden">
          Anyone can confirm this certificate is genuine at <a href={`/verify/${cert.id}`} className="font-medium text-brand-700 hover:underline">{verifyHost}</a>.
        </p>
      </Container>
    </div>
  );
}
