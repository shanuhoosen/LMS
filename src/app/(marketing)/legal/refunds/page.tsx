// OWNER: marketing workstream.
// LEGAL REVIEW REQUIRED: template language. It must be reviewed and approved by a qualified South
// African attorney (CPA and ECTA cooling-off provisions) before launch. Do not treat it as legal advice.
import type { Metadata } from "next";
import Link from "next/link";
import { site, pricing } from "@/config/site";
import { LegalPage, type LegalSection } from "@/components/marketing/LegalPage";

export const metadata: Metadata = {
  title: "Refund policy",
  description: `${pricing.refundDays}-day money-back guarantee on ${site.name} courses. How refunds work and how to request one.`,
  alternates: { canonical: "/legal/refunds" },
};

export default function RefundsPage() {
  const days = pricing.refundDays;
  const sections: LegalSection[] = [
    {
      id: "guarantee",
      title: `Our ${days}-day money-back guarantee`,
      body: (
        <>
          <p>We want you to be confident buying from us. If you are not satisfied, you may request a full refund within <strong>{days} days</strong> of the date of purchase, provided that you have completed <strong>less than 25%</strong> of the course (measured by lessons marked complete).</p>
          <p>For the {pricing.allAccess.label}, you are eligible within {days} days if you have not completed 25% or more of any one course and no certificate has been issued. For team plans, see section 4.</p>
        </>
      ),
    },
    {
      id: "cooling-off",
      title: "Your cooling-off rights",
      body: (
        <p>South African law, in particular section 44 of the Electronic Communications and Transactions Act, gives consumers who buy online a cooling-off period during which they may cancel certain transactions. The law recognises that some digital services that have already been supplied with your agreement may be treated differently. Our guarantee is designed to be at least as generous as the cooling-off principle for genuine change-of-mind cancellations: it gives you more than the statutory seven days, while preventing a course from being substantially consumed and then returned. If the law gives you a stronger right in your situation, that right applies.</p>
      ),
    },
    {
      id: "not-covered",
      title: "When a refund may not apply",
      body: (
        <ul>
          <li>The request is made more than {days} days after purchase.</li>
          <li>You have completed 25% or more of the course, or a certificate has been issued for it.</li>
          <li>There is evidence of abuse, such as repeated buy-and-refund patterns or sharing account access.</li>
        </ul>
      ),
    },
    {
      id: "teams",
      title: "Team plans",
      body: (
        <p>Team purchases can be refunded in full within {days} days of purchase if no invited learner has completed 25% or more of any course. After that, or for partial seat reductions, please contact us. We will consider requests fairly, for example where seats have not been used.</p>
      ),
    },
    {
      id: "faults",
      title: "If something goes wrong on our side",
      body: (
        <p>If you cannot access a course you paid for because of a fault on our side that we cannot fix within a reasonable time, or the course is materially different from its description, you are entitled to a remedy such as a refund regardless of the {days}-day period, in line with the Consumer Protection Act.</p>
      ),
    },
    {
      id: "how",
      title: "How to request a refund",
      body: (
        <ol>
          <li>Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> from the email address on your account.</li>
          <li>Include your order reference (from your receipt) and, if you like, a short note on why the course wasn&apos;t right for you. This helps us improve.</li>
          <li>We will confirm eligibility, usually within two business days.</li>
        </ol>
      ),
    },
    {
      id: "processing",
      title: "How refunds are paid",
      body: (
        <p>Approved refunds are paid to the original payment method through our payment provider. Depending on your bank and payment method, it can take 5 to 10 business days for the money to reflect. Access to the refunded product ends when the refund is processed. Any discount applied at purchase is reflected in the refund amount: you receive what you paid.</p>
      ),
    },
    {
      id: "related",
      title: "Related policies",
      body: (
        <p>This policy forms part of our <Link href="/legal/terms">Terms of use</Link>. Our <Link href="/legal/privacy">Privacy policy</Link> explains how we handle your information when you contact us.</p>
      ),
    },
  ];

  return (
    <LegalPage
      title="Refund policy"
      intro={<p>Short version: if a course isn&apos;t for you, tell us within {days} days of buying it and, as long as you&apos;ve completed less than a quarter of it, we&apos;ll give you your money back.</p>}
      sections={sections}
    />
  );
}
