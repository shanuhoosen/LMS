// OWNER: marketing workstream.
// LEGAL REVIEW REQUIRED: POPIA-aligned template language. It must be reviewed and approved by a
// qualified South African attorney, and the Information Officer registered with the Information
// Regulator, before launch. Do not treat it as legal advice.
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { LegalPage, type LegalSection } from "@/components/marketing/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} collects, uses and protects your personal information in line with POPIA.`,
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  const co = site.company.legalName;
  const email = site.supportEmail;
  const sections: LegalSection[] = [
    {
      id: "who",
      title: "Who we are",
      body: (
        <>
          <p>{co} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates {site.name}. We are the &ldquo;responsible party&rdquo; for the personal information described in this policy, as defined in the Protection of Personal Information Act 4 of 2013 (&ldquo;POPIA&rdquo;).</p>
          <p>
            <strong>Information Officer:</strong> [name to be confirmed before launch], {co}, {site.company.address}. Email: <a href={`mailto:${email}`}>{email}</a> (please mark your message &ldquo;For the attention of the Information Officer&rdquo;).
          </p>
        </>
      ),
    },
    {
      id: "collect",
      title: "Information we collect",
      body: (
        <>
          <p>We collect only what we need to provide and improve the Service:</p>
          <ul>
            <li><strong>Account information:</strong> your name, email address and password (stored only as a secure hash).</li>
            <li><strong>Learning information:</strong> courses you access, lessons completed, quiz and assessment answers and scores, certificates issued, and private reflection notes you choose to write.</li>
            <li><strong>Purchase information:</strong> what you bought, amounts, dates, discount codes and payment status. Card and bank details are captured by our payment provider, PayFast, and are not stored by us.</li>
            <li><strong>Team information:</strong> if you join or manage a team, the organisation name, your role, invitation emails and seat status.</li>
            <li><strong>Enquiries:</strong> details you give us through contact, team enquiry or newsletter forms, such as your name, email, organisation, team size and message.</li>
            <li><strong>Technical information:</strong> limited data such as IP address, browser type and log records needed to keep the Service secure and working.</li>
          </ul>
          <p>We do not intentionally collect special personal information (such as health or religious information) or information about children.</p>
        </>
      ),
    },
    {
      id: "purposes",
      title: "Why we use it (purposes and lawful basis)",
      body: (
        <>
          <ul>
            <li><strong>To provide the Service</strong>: create your account, give you access to what you bought, save your progress and issue certificates. (Necessary to perform our contract with you.)</li>
            <li><strong>To process payments and keep records</strong>: confirm payments, issue receipts, handle refunds and meet tax and accounting obligations. (Contract and legal obligation.)</li>
            <li><strong>To support team plans</strong>: let team owners and managers see learners&apos; progress, results and certificates. (Contract with the organisation and our legitimate interest; learners are told when they join.)</li>
            <li><strong>To verify certificates</strong>: show a certificate&apos;s holder name, course and date to anyone with its verification code. (Contract; this is a feature you can choose to share.)</li>
            <li><strong>To respond to you</strong>: answer enquiries and support requests. (Legitimate interest or your request.)</li>
            <li><strong>To send marketing</strong>: newsletters and product news, only with your consent or, for existing customers, about similar products, with an easy opt-out in every message, in line with section 69 of POPIA.</li>
            <li><strong>To keep the Service secure and improve it</strong>: prevent fraud and abuse, fix problems and understand, in aggregate, how courses are used. (Legitimate interest.)</li>
          </ul>
        </>
      ),
    },
    {
      id: "sharing",
      title: "Who we share it with",
      body: (
        <>
          <p>We do not sell your personal information. We share it only with:</p>
          <ul>
            <li><strong>Service providers (operators)</strong> who process information on our behalf under written agreements requiring appropriate security, such as our payment provider (PayFast), hosting and database providers, and email delivery services.</li>
            <li><strong>Your organisation</strong>, if you use a team seat, as described above.</li>
            <li><strong>Authorities</strong> where required by law, or to protect our rights, users or the public.</li>
            <li><strong>A successor business</strong> if {site.name} is sold or restructured, subject to this policy.</li>
          </ul>
        </>
      ),
    },
    {
      id: "cross-border",
      title: "Cross-border transfers",
      body: (
        <p>Some of our service providers (for example, cloud hosting or email delivery) may store or process information outside South Africa. When this happens we take steps required by section 72 of POPIA, such as ensuring the recipient is subject to laws, binding corporate rules or a written agreement that provide an adequate level of protection, or relying on your consent or the transfer being necessary to perform our contract with you.</p>
      ),
    },
    {
      id: "cookies",
      title: "Cookies",
      body: (
        <>
          <p>We use a small number of cookies:</p>
          <ul>
            <li><strong>Essential cookies</strong>: a secure session cookie that keeps you signed in. The Service cannot work without it.</li>
            <li><strong>Preference and analytics cookies</strong>: if we introduce these, we will update this policy and, where required, ask for your consent first.</li>
          </ul>
          <p>You can control cookies in your browser settings, but blocking essential cookies will stop you from signing in.</p>
        </>
      ),
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: (
        <ul>
          <li>Account and learning records: for as long as your account is active, and then for up to 12 months after closure so that you can restore access, unless you ask us to delete them sooner.</li>
          <li>Certificate records: for as long as the certificate should remain verifiable, unless you ask us to withdraw it.</li>
          <li>Purchase and financial records: for at least five years, as required by tax and company law.</li>
          <li>Enquiries and newsletter subscriptions: until the enquiry is resolved or you unsubscribe, and then for a short period for record-keeping.</li>
        </ul>
      ),
    },
    {
      id: "security",
      title: "How we protect it",
      body: (
        <p>We use appropriate, reasonable technical and organisational measures to protect personal information, including encrypted connections (HTTPS), hashed passwords, access controls and limiting access to staff and operators who need it. If we believe a security compromise has affected your personal information, we will notify you and the Information Regulator as required by section 22 of POPIA.</p>
      ),
    },
    {
      id: "rights",
      title: "Your rights",
      body: (
        <>
          <p>Under POPIA you have the right to:</p>
          <ul>
            <li>ask whether we hold personal information about you and request access to it;</li>
            <li>ask us to correct, update or delete information that is inaccurate, out of date, excessive or unlawfully obtained;</li>
            <li>object to processing based on our legitimate interests, and to direct marketing at any time;</li>
            <li>withdraw consent you have given, without affecting processing that happened before;</li>
            <li>lodge a complaint with the Information Regulator (South Africa): <a href="https://inforegulator.org.za" rel="noopener noreferrer">inforegulator.org.za</a>.</li>
          </ul>
          <p>To exercise these rights, email <a href={`mailto:${email}`}>{email}</a>. We may need to verify your identity before acting on a request. Access requests are handled in line with POPIA and the Promotion of Access to Information Act 2 of 2000.</p>
        </>
      ),
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: (
        <p>We may update this policy from time to time. We will post the new version here with a new &ldquo;last updated&rdquo; date and, where changes are significant, let account holders know by email. See also our <Link href="/legal/terms">Terms of use</Link>.</p>
      ),
    },
    {
      id: "contact",
      title: "Contact us",
      body: (
        <p>Questions about this policy or your personal information? Contact our Information Officer at <a href={`mailto:${email}`}>{email}</a> or write to {co}, {site.company.address}.</p>
      ),
    },
  ];

  return (
    <LegalPage
      title="Privacy policy"
      intro={<p>Your privacy matters to us. This policy explains what personal information we collect, why we collect it, how we protect it and the rights you have under the Protection of Personal Information Act (POPIA).</p>}
      sections={sections}
    />
  );
}
