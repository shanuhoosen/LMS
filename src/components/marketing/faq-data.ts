// OWNER: marketing workstream. FAQ copy, driven by config so prices and policies never drift.
import { site, pricing, formatZar } from "@/config/site";
import { catalogStats } from "./catalog-helpers";

export type Faq = { q: string; a: string };
export type FaqCategory = { id: string; title: string; items: Faq[] };

export function getFaqCategories(): FaqCategory[] {
  const s = catalogStats();
  const months = pricing.allAccess.accessMonths;
  return [
    {
      id: "courses",
      title: "Courses",
      items: [
        {
          q: "What exactly is business acumen?",
          a: "Business acumen is understanding how your organisation makes money, what drives its results and how your decisions affect them, and then using that understanding to make better calls and communicate in terms leaders care about. It is a learnable skill, not a personality trait.",
        },
        {
          q: "Do I need a finance or business degree?",
          a: "No. The courses are written for professionals in any function: engineering, operations, marketing, HR, sales, design and more, and for people running or starting their own business. Foundation courses assume no prior knowledge and explain every term in plain language.",
        },
        {
          q: "Are there courses for business owners and entrepreneurs?",
          a: "Yes. Four tracks are built for owners: Finance for Founders (cash flow, bookkeeping, tax, pricing, budgeting, funding and valuation), Starting a Business, Growing the Business and The Owner's Mindset. The Founder Pathway on the home page puts the most useful ten in order. Courses on tax and law are general education, not professional advice for your situation.",
        },
        {
          q: "How are the courses structured?",
          a: `There are ${s.courses} courses across ${s.tracks} tracks. Each course is made up of short modules with lessons that mix explanation, worked examples and interactive workplace scenarios. Every module ends with a knowledge check, and each course ends with a final assessment.`,
        },
        {
          q: "How long does a course take?",
          a: `Most courses take three to four hours in total. The whole catalogue is roughly ${s.hours} hours. Lessons are short enough to complete in a coffee break, and your progress is saved automatically.`,
        },
        {
          q: "Where should I start?",
          a: "If you're new to the topic, start with Business Model Fundamentals and Reading the Numbers, then follow the recommended starter path on the home page. If you run your own business, follow the Founder Pathway instead. Each course is labelled Foundation, Intermediate or Advanced.",
        },
        {
          q: "Can I try a course before I buy?",
          a: "Yes. The first lesson of every course is a free preview. Open any course page and choose the lesson marked \"Free preview\".",
        },
      ],
    },
    {
      id: "certificates",
      title: "Certificates",
      items: [
        {
          q: "Do I get a certificate?",
          a: "Yes. When you complete every lesson and pass the course's final assessment, you receive a certificate of completion with your name, the course title and the date.",
        },
        {
          q: "Can employers verify my certificate?",
          a: "Every certificate has a unique code and a public verification page, so anyone you share it with can confirm that it is genuine.",
        },
        {
          q: "Are the certificates accredited?",
          a: `Certificates are issued by ${site.company.legalName} and confirm that you completed the course and passed its assessment. They are not a formal SAQA-registered qualification. Many people add them to their CV and LinkedIn profile, and some employers count them towards development goals.`,
        },
      ],
    },
    {
      id: "payments",
      title: "Payments",
      items: [
        {
          q: "How much does it cost?",
          a: `A single course is ${formatZar(pricing.course.priceCents)} once-off with lifetime access. The All-Access Pass is ${formatZar(pricing.allAccess.priceCents)} for ${months} months of access to every course. Teams pay ${formatZar(pricing.team.pricePerSeatCents)} per seat, with a minimum of ${pricing.team.minSeats} seats.`,
        },
        {
          q: "How can I pay?",
          a: "Payments are processed securely by PayFast, a South African payment gateway. You can pay by credit or debit card, instant EFT and the other methods PayFast offers at checkout. We never see or store your card details.",
        },
        {
          q: "Is it a subscription?",
          a: `No. A single course is a once-off payment. The All-Access Pass and team seats are a once-off payment for ${months} months of access and do not renew automatically.`,
        },
        {
          q: "Do prices include VAT?",
          a: "Prices are shown in South African rand and include VAT where applicable. You receive a receipt by email after payment.",
        },
        {
          q: "Can my company pay by invoice?",
          a: `Yes, for team purchases. Tell us about your team on the teams page or email ${site.salesEmail} and we'll send a quote and invoice for EFT payment.`,
        },
      ],
    },
    {
      id: "refunds",
      title: "Refunds",
      items: [
        {
          q: "What is your refund policy?",
          a: `If a course isn't right for you, ask for a refund within ${pricing.refundDays} days of purchase and, provided you have completed less than 25% of the course, we'll refund you in full. See the refund policy for the details.`,
        },
        {
          q: "How do I ask for a refund?",
          a: `Email ${site.supportEmail} from the address on your account with your order reference. Approved refunds are returned to your original payment method, usually within 5 to 10 business days depending on your bank.`,
        },
      ],
    },
    {
      id: "teams",
      title: "Teams",
      items: [
        {
          q: "How do team seats work?",
          a: `You buy a number of seats (minimum ${pricing.team.minSeats}). Each seat gives one person All-Access to every course for ${pricing.team.accessMonths} months. You invite people by email from your team console and can see their progress and certificates.`,
        },
        {
          q: "Can I move a seat to someone else?",
          a: "Yes. If someone leaves, you can remove them and invite a colleague into the seat from your team console.",
        },
        {
          q: "Do you offer larger-team pricing or custom programmes?",
          a: "For larger teams, or if you'd like help choosing a learning path for a particular group, send us an enquiry on the teams page and we'll be in touch.",
        },
      ],
    },
    {
      id: "technical",
      title: "Technical",
      items: [
        {
          q: "What do I need to take a course?",
          a: "Just a modern web browser on a phone, tablet or computer, and an internet connection. There is nothing to install.",
        },
        {
          q: "Will it work on my phone?",
          a: "Yes. Every lesson, scenario and quiz is designed to work well on a small screen, so you can learn on your commute and pick up on your laptop where you left off.",
        },
        {
          q: "Is it data-heavy?",
          a: "No. Lessons are text and interactive exercises rather than long videos, so they load quickly and use very little mobile data.",
        },
        {
          q: "I've forgotten my password. What now?",
          a: "Use the \"Forgot password\" link on the log-in page and we'll email you a secure link to set a new one.",
        },
      ],
    },
  ];
}
