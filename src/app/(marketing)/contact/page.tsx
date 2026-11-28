// OWNER: marketing workstream. Contact page.
import type { Metadata } from "next";
import Link from "next/link";
import { Building2, HelpCircle, LifeBuoy, Mail, Users } from "lucide-react";
import { site } from "@/config/site";
import { Container } from "@/components/ui";
import { ContactForm } from "@/components/marketing/LeadForms";
import { PageHero } from "@/components/marketing/primitives";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Get in touch with ${site.name}: course questions, account help, payments or team enquiries.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="We're here to help">
        <p>Questions about a course, your account or a payment? Send us a message and a real person will reply.</p>
      </PageHero>
      <Container className="grid gap-12 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-xl shadow-ink-900/5 sm:p-8">
          <h2 className="text-2xl font-semibold text-ink-950">Send a message</h2>
          <p className="mb-6 mt-1 text-sm text-ink-500">All fields are required.</p>
          <ContactForm />
        </div>
        <aside className="space-y-4">
          <div className="rounded-3xl border border-ink-100 bg-ink-50/60 p-6">
            <Mail className="h-6 w-6 text-brand-600" aria-hidden />
            <h2 className="mt-3 font-sans text-base font-semibold text-ink-950">Email support</h2>
            <p className="mt-1 text-sm text-ink-600">For account, course and payment questions.</p>
            <a href={`mailto:${site.supportEmail}`} className="mt-2 inline-block font-semibold text-brand-700 hover:text-brand-800">{site.supportEmail}</a>
          </div>
          <div className="rounded-3xl border border-ink-100 bg-ink-50/60 p-6">
            <Users className="h-6 w-6 text-brand-600" aria-hidden />
            <h2 className="mt-3 font-sans text-base font-semibold text-ink-950">Team and company sales</h2>
            <p className="mt-1 text-sm text-ink-600">Quotes, invoices and larger teams.</p>
            <a href={`mailto:${site.salesEmail}`} className="mt-2 inline-block font-semibold text-brand-700 hover:text-brand-800">{site.salesEmail}</a>
            <p className="mt-2 text-sm"><Link href="/teams#enquire" className="text-ink-700 underline underline-offset-2 hover:text-ink-950">Or use the team enquiry form</Link></p>
          </div>
          <div className="rounded-3xl border border-ink-100 bg-ink-50/60 p-6">
            <HelpCircle className="h-6 w-6 text-brand-600" aria-hidden />
            <h2 className="mt-3 font-sans text-base font-semibold text-ink-950">Quick answers</h2>
            <p className="mt-1 text-sm text-ink-600">Many questions are answered in our <Link href="/faq" className="font-semibold text-brand-700 hover:text-brand-800">FAQ</Link>, including <Link href="/faq#payments" className="font-semibold text-brand-700 hover:text-brand-800">payments</Link> and <Link href="/legal/refunds" className="font-semibold text-brand-700 hover:text-brand-800">refunds</Link>.</p>
          </div>
          <div className="flex items-start gap-3 px-2 pt-2 text-sm text-ink-500">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>{site.company.legalName}<br />{site.company.address}</span>
          </div>
          <div className="flex items-start gap-3 px-2 text-sm text-ink-500">
            <LifeBuoy className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>We aim to reply within one to two business days.</span>
          </div>
        </aside>
      </Container>
    </>
  );
}
