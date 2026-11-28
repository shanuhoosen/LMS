// OWNER: marketing workstream.
// LEGAL REVIEW REQUIRED: this is template language. It must be reviewed and approved by a qualified
// South African attorney (CPA, ECTA, POPIA) before launch. Do not treat it as legal advice.
import type { Metadata } from "next";
import Link from "next/link";
import { site, pricing } from "@/config/site";
import { LegalPage, type LegalSection } from "@/components/marketing/LegalPage";

export const metadata: Metadata = {
  title: "Terms of use",
  description: `The terms that apply when you use ${site.name} and buy our courses.`,
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  const co = site.company.legalName;
  const sections: LegalSection[] = [
    {
      id: "about",
      title: "About these terms",
      body: (
        <>
          <p>These terms of use (&ldquo;Terms&rdquo;) govern your access to and use of the {site.name} website, learning platform and courses (together, the &ldquo;Service&rdquo;), operated by {co} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), a company registered in {site.company.country}.</p>
          <p>By creating an account, buying a product or otherwise using the Service, you agree to these Terms, our <Link href="/legal/privacy">Privacy Policy</Link> and our <Link href="/legal/refunds">Refund Policy</Link>. If you do not agree, please do not use the Service.</p>
          <p>Nothing in these Terms limits any right you have under the Consumer Protection Act 68 of 2008 (&ldquo;CPA&rdquo;) or the Electronic Communications and Transactions Act 25 of 2002 (&ldquo;ECTA&rdquo;) that cannot lawfully be excluded. Clauses that limit our liability or place obligations on you are shown in context so that you can read them carefully.</p>
        </>
      ),
    },
    {
      id: "accounts",
      title: "Your account",
      body: (
        <>
          <ul>
            <li>You must be at least 18 years old, or have the consent of a parent or guardian, to create an account.</li>
            <li>You must give accurate information and keep it up to date, including the name you want shown on certificates.</li>
            <li>You are responsible for keeping your password confidential and for activity on your account. Tell us immediately at <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> if you suspect unauthorised use.</li>
            <li>Accounts are personal. You may not share your login or let others access courses through your account. Team access is available through a team plan.</li>
          </ul>
        </>
      ),
    },
    {
      id: "products",
      title: "Products, access and licence",
      body: (
        <>
          <p>We currently offer:</p>
          <ul>
            <li><strong>{pricing.course.label}</strong>: access to one course {pricing.course.accessMonths ? `for ${pricing.course.accessMonths} months` : "for as long as we operate the Service (“lifetime access”)"}.</li>
            <li><strong>{pricing.allAccess.label}</strong>: access to every course in the catalogue for {pricing.allAccess.accessMonths} months from the date of payment.</li>
            <li><strong>{pricing.team.label}</strong>: a number of seats (minimum {pricing.team.minSeats}), each giving one named person All-Access for {pricing.team.accessMonths} months from the date of payment.</li>
          </ul>
          <p>Fixed-term access does not renew automatically. &ldquo;Lifetime access&rdquo; means access for the life of the Service; if we ever close the Service, we will give you reasonable notice and an opportunity to complete your courses.</p>
          <p>Subject to these Terms, we grant you a personal, non-exclusive, non-transferable, revocable licence to access and use the courses you have paid for, for your own learning and professional development. We may improve, update or reorganise course content over time; we will not materially reduce the substance of a course you have bought during your access period.</p>
        </>
      ),
    },
    {
      id: "prices",
      title: "Prices and payment",
      body: (
        <>
          <ul>
            <li>Prices are shown in South African rand (ZAR) and include VAT where applicable. The price you pay is the price shown at checkout, including any valid discount code.</li>
            <li>Payments are processed by our payment provider, PayFast. We do not receive or store your full card details. Your use of the payment service may also be subject to the provider&apos;s terms.</li>
            <li>Access is granted once payment is confirmed. If a payment is reversed or charged back, we may suspend the related access.</li>
            <li>We may change prices from time to time. Price changes do not affect orders already paid.</li>
            <li>If a price is displayed incorrectly because of an obvious error, we may cancel the order and refund you in full.</li>
          </ul>
        </>
      ),
    },
    {
      id: "cooling-off",
      title: "Cancellation and refunds",
      body: (
        <p>
          You may cancel and request a refund in the circumstances set out in our <Link href="/legal/refunds">Refund Policy</Link>, including within {pricing.refundDays} days of purchase if you have completed less than 25% of the course. The Refund Policy forms part of these Terms and is intended to be at least as favourable as the cooling-off rights in section 44 of ECTA.
        </p>
      ),
    },
    {
      id: "teams",
      title: "Team plans",
      body: (
        <>
          <p>If you buy a team plan on behalf of an organisation, you confirm that you are authorised to bind that organisation to these Terms. The organisation is responsible for inviting learners, managing seats and ensuring that learners use the Service in line with these Terms.</p>
          <p>Team owners and managers can see the progress, assessment results and certificates of learners on their team. Learners are told this when they accept an invitation. A seat may be reassigned to a different person, but may not be used by more than one person at the same time.</p>
        </>
      ),
    },
    {
      id: "certificates",
      title: "Assessments and certificates",
      body: (
        <>
          <p>Certificates of completion are issued when you complete a course and pass its final assessment. They confirm completion of a {site.name} course and are not a formal qualification registered on the National Qualifications Framework unless we expressly say so.</p>
          <p>Certificates carry a unique verification code and a public verification page showing the learner&apos;s name, course and date. You must complete assessments yourself. We may revoke a certificate obtained dishonestly.</p>
        </>
      ),
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      body: (
        <>
          <p>You agree not to:</p>
          <ul>
            <li>copy, record, download, resell, publish or distribute course content, except for short quotations for personal, non-commercial use;</li>
            <li>share account access or circumvent access controls, or use bots or scrapers on the Service;</li>
            <li>interfere with the security or operation of the Service, or attempt to access other users&apos; data;</li>
            <li>use the Service for any unlawful, defamatory, harassing or fraudulent purpose.</li>
          </ul>
          <p>We may suspend or close accounts that breach these Terms, after giving notice where reasonable. If we close your account for reasons other than your breach, we will refund a fair, pro-rata portion of any unused fixed-term access.</p>
        </>
      ),
    },
    {
      id: "ip",
      title: "Intellectual property",
      body: (
        <p>All content on the Service, including courses, scenarios, text, graphics, frameworks, logos and software, is owned by or licensed to {co} and protected by copyright and other intellectual property laws. Reflection notes you write remain yours; you give us a licence to store and display them to you so that we can provide the Service.</p>
      ),
    },
    {
      id: "disclaimer",
      title: "Educational content disclaimer",
      body: (
        <p>Courses are general educational material designed to build business understanding. They are not financial, legal, tax, investment or other professional advice for your specific circumstances. Examples and scenarios are illustrative and do not describe real organisations unless stated. Apply your own judgement, and take professional advice where appropriate.</p>
      ),
    },
    {
      id: "availability",
      title: "Availability of the Service",
      body: (
        <p>We work hard to keep the Service available and secure, but we cannot guarantee that it will always be uninterrupted or error-free. We may carry out maintenance, which we will try to schedule at quiet times. We are not responsible for failures caused by your device, internet connection or events beyond our reasonable control.</p>
      ),
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: (
        <>
          <p><strong>Please read this clause carefully.</strong> To the extent permitted by law, and except where caused by our gross negligence or wilful misconduct:</p>
          <ul>
            <li>we are not liable for indirect or consequential loss, including loss of profit, revenue, opportunity or data, arising from your use of the Service or reliance on course content; and</li>
            <li>our total liability to you in connection with the Service is limited to the amount you paid us in the 12 months before the event giving rise to the claim.</li>
          </ul>
          <p>Nothing in these Terms excludes or limits liability that cannot be excluded or limited under the CPA or other applicable law.</p>
        </>
      ),
    },
    {
      id: "changes",
      title: "Changes to these Terms",
      body: (
        <p>We may update these Terms from time to time, for example to reflect new features or changes in law. We will post the updated version on this page with a new &ldquo;last updated&rdquo; date and, for material changes, notify account holders by email. Changes do not apply retrospectively to purchases already made.</p>
      ),
    },
    {
      id: "law",
      title: "Governing law and disputes",
      body: (
        <p>These Terms are governed by the laws of the Republic of South Africa. If you have a complaint, please contact us first at <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> so that we can try to resolve it. You may also have the right to approach the National Consumer Commission, a consumer court or an ombud with jurisdiction. Subject to your rights as a consumer, the South African courts have jurisdiction over any dispute.</p>
      ),
    },
    {
      id: "ecta",
      title: "Supplier information (ECTA section 43)",
      body: (
        <ul>
          <li>Full name and legal status: {co}, a private company</li>
          <li>Physical address: {site.company.address}</li>
          <li>Email: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a></li>
          <li>Website: {site.url}</li>
          <li>Company registration number, directors and VAT number: [to be completed before launch]</li>
          <li>Payment security: payments are processed by PayFast using industry-standard encryption</li>
        </ul>
      ),
    },
  ];

  return (
    <LegalPage
      title="Terms of use"
      intro={<p>Please read these Terms carefully. They explain what you can expect from us, what we expect from you, and your rights as a consumer.</p>}
      sections={sections}
    />
  );
}
