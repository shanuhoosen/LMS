import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * - Standard VAT rate 15% at the time of writing (2026).
 *   Source: https://www.sars.gov.za/tax-rates/value-added-tax/
 * - Tax invoices must contain details prescribed by SARS: stated qualitatively only, no list given.
 *   Source to check: https://www.sars.gov.za/types-of-tax/value-added-tax/
 * - Prescription: most ordinary debts prescribe after three years from when the debt is due
 *   (Prescription Act 68 of 1969, s11(d) and s12(1)); acknowledgement of liability by the debtor
 *   or service of court process interrupts prescription (s14, s15).
 *   Source: https://www.gov.za/sites/default/files/gcis_document/201505/act-68-1969.pdf
 * - Small Claims Court limit raised from R20 000 to R30 000 effective 1 August 2026.
 *   Source: https://www.sanews.gov.za/node/83037 (government news); gazette notice not read directly.
 * - Only a natural person may institute an action in a Small Claims Court; a juristic person
 *   (e.g. a (Pty) Ltd) may only be a defendant (Small Claims Courts Act 61 of 1984, s7(1)).
 *   Source: https://shop.acts.co.za/small-claims-courts-act-1984/7__parties_who_may_appear_in_c.php
 * - Debt collectors (other than attorneys and their staff) must be registered with the Council for
 *   Debt Collectors (Debt Collectors Act 114 of 1998).
 *   Source: https://www.gov.za/sites/default/files/gcis_document/201409/a114-98.pdf
 * - Charging interest or fees on late payment can make an agreement an "incidental credit agreement"
 *   to which parts of the National Credit Act 34 of 2005 apply (s5), including fee and interest caps.
 *   Source: https://www.acts.co.za/national-credit/5__limited_application_of_act_to_incidental_credit_agreements
 *   (Whether the NCA applies also depends on the customer type and size: stated qualitatively, refer to attorney.)
 * - Where no interest rate is agreed, overdue debts may carry interest at the rate prescribed under the
 *   Prescribed Rate of Interest Act 55 of 1975: stated qualitatively, no rate quoted.
 *   Source: secondary (law firm commentary), https://www.deneys.co.za/thinking/insights/insight/prescribed-rate-of-interest-is-10-5-from-1-october-2025
 *   Treat as UNVERIFIED against an official source.
 * - Credit checks need a lawful basis under POPIA; course advises getting written consent in the credit
 *   application: general principle, UNVERIFIED against a specific section. https://inforegulator.org.za
 *
 * Running case: Bright Signs Print & Branding (Pty) Ltd, a fictional Durban signage and print business
 * owned by Sipho Dlamini (shared with Cash Flow Survival). VAT registered. Year to 28 Feb 2026.
 *   Revenue R4.8m excl. VAT; cost of sales R2.64m (55%).
 *   Daily revenue 4 800 000 / 365 = R13 151; daily cost of sales 2 640 000 / 365 = R7 233.
 *   (For simplicity, days are calculated on VAT-exclusive figures throughout.)
 * Starting position:
 *   Debtors R789 000 = 60 days; stock R217 000 = 30 days; creditors R217 000 = 30 days.
 *   Net working capital 789 + 217 - 217 = R789 000; cash conversion cycle 60 + 30 - 30 = 60 days.
 * Targets (12 months):
 *   Debtors 40 days = R526 000 (frees R263 000)
 *   Stock 20 days = R145 000 (frees R72 000)
 *   Creditors 45 days = R325 000 (frees R108 000)
 *   Net working capital 526 + 145 - 325 = R346 000; cycle 40 + 20 - 45 = 15 days.
 *   Total cash freed 263 + 72 + 108 = R443 000 (789 - 346).
 * Aged debtors at start (R000): current 0-30 days 410; 31-60 days 220; 61-90 days 104; over 90 days 55; total 789.
 */

const course: CourseContent = {
  slug: "getting-paid-working-capital",
  description: `Doing the work is only half the job. Until the customer pays, you have not earned anything you can spend: you have lent your customer money, interest-free, and paid for the privilege. For many small South African businesses, the biggest source of cash is not a bank or an investor. It is the money already sitting in unpaid invoices, slow-moving stock and supplier terms that were never negotiated.

**Getting Paid: Working Capital** is a practical course about freeing up that cash. We follow Sipho Dlamini, owner of the fictional Durban signage business Bright Signs Print & Branding, as he works out that R789 000 of his money is tied up in his trading cycle, and sets out to release more than R400 000 of it in a year without borrowing a cent. You will learn to measure debtor, stock and creditor days in a few minutes, set credit terms and vet customers before you extend credit, invoice so that you get paid, and run a collections process that moves from polite to firm without burning relationships.

We also cover deposits and milestone billing, letters of demand and when to stop extending credit, and how to negotiate better terms with your own suppliers while staying a customer they want to keep. Cash Flow Survival teaches you to forecast and protect your cash; this course shows you how to free it up.`,
  outcomes: [
    "Explain working capital as cash tied up in your trading cycle and calculate how much of it your business carries",
    "Calculate debtor, stock and creditor days and put a rand value on improving each one",
    "Set clear credit terms, vet new customers and set credit limits before extending credit",
    "Use deposits and milestone billing to reduce the cash you fund on every job",
    "Invoice correctly and promptly so that invoices are not rejected or delayed",
    "Run a collections process from polite reminder to letter of demand, and decide when to stop extending credit",
    "Negotiate supplier terms and manage stock so that suppliers fund more of your cycle without damaging the relationship",
  ],
  audience: [
    "Owners of small businesses that sell on credit to other businesses, schools, government or large corporates",
    "Owners who are profitable on paper but always waiting for money to come in",
    "Bookkeepers and office managers who handle invoicing and collections for a small business",
    "Founders preparing to win their first large corporate or public sector contracts",
  ],
  modules: [
    // ---------- MODULE 1 ----------
    {
      id: "m1-cash-tied-up",
      title: "Working Capital: Cash Tied Up",
      summary:
        "See working capital for what it is: your cash, sitting in debtors and stock, partly offset by what you owe suppliers. Measure it in days and rands, and find out how much you could free up.",
      lessons: [
        {
          id: "m1-working-capital-cycle",
          title: "The working capital cycle",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Accountants define working capital as current assets minus current liabilities. For an owner, a more useful definition is this: **working capital is the cash you have had to put into the business to keep it trading, and cannot get out without changing how you trade.**

It lives in three places:

- **Debtors** (trade receivables): work you have done and invoiced, but not yet been paid for. This is cash sitting in your customers' bank accounts.
- **Stock** (inventory and work in progress): materials and goods you have paid for but not yet sold or used. This is cash sitting on your shelves.
- **Creditors** (trade payables): bills from suppliers you have received but not yet paid. This is your suppliers' cash funding part of your business, and it reduces the amount you need.

Net working capital, for our purposes, is **debtors plus stock minus creditors**.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Bright Signs Print & Branding",
              md: `**Bright Signs Print & Branding (Pty) Ltd** is a fictional Durban signage and printing business owned by **Sipho Dlamini**. It makes and installs signage, vehicle branding and printed displays for corporates, schools, retailers and municipalities. In the year to 28 February 2026, revenue was **R4.8 million** (excluding VAT) and the business made a profit of R480 000. Despite that, Sipho spent December and January worrying about his overdraft.

At 28 February, Bright Signs had:

- Debtors of **R789 000**
- Stock of **R217 000** (vinyl, ink, boards, frames and jobs in progress)
- Trade creditors of **R217 000**

Net working capital: R789 000 + R217 000 - R217 000 = **R789 000**. That is R789 000 of cash that has gone into the trading cycle and is not in the bank.`,
            },
            {
              type: "text",
              md: `The cycle runs like this. Sipho pays for materials. They sit in the workshop. They become a job. The job is invoiced. The customer pays. The cash buys more materials. Each step takes time, and while cash is moving through the cycle, it is not available to pay wages, rent or SARS.

Two forces make working capital grow:

1. **Growth.** If your terms and habits stay the same, working capital grows in proportion to sales. Bright Signs grew revenue by R900 000 in a year, and its working capital grew by about R300 000 with it.
2. **Drift.** Without anyone deciding it, customers start paying a little later, stock piles up a little higher, and you pay suppliers a little faster because it is easier. Each small drift ties up more cash.

The good news is that the reverse is also true. Every improvement in how you collect, hold stock and pay suppliers releases cash that is already yours. Unlike a loan, it does not need to be repaid and it costs no interest.`,
            },
            {
              type: "framework",
              title: "Four levers on working capital",
              steps: [
                { name: "Collect faster", description: "Better terms, better invoicing, deposits, milestone billing and firm collections reduce debtors." },
                { name: "Hold less stock", description: "Buy closer to need, clear slow movers and finish jobs faster to reduce stock and work in progress." },
                { name: "Pay suppliers on agreed, longer terms", description: "Negotiate terms that match your cycle, and use them fully, without paying late." },
                { name: "Choose customers and work wisely", description: "Some customers and some types of work tie up far more cash than others for the same margin." },
              ],
            },
            {
              type: "scenario",
              title: "Where should Sipho look first?",
              situation: `Sipho has a free afternoon to start working on cash. His bookkeeper hands him the three numbers: debtors R789 000, stock R217 000, creditors R217 000. His workshop supervisor says the stockroom is overflowing and wants to clear it. His sales manager says the customers are fine and "always pay eventually".`,
              question: "Where is the biggest opportunity likely to be?",
              options: [
                {
                  text: "Stock, because the stockroom is visibly overflowing.",
                  quality: "ok",
                  feedback: "Stock is worth looking at, but at R217 000 it is less than a third of the size of debtors. A visible problem is not always the biggest one.",
                },
                {
                  text: "Debtors, because at R789 000 they are by far the largest amount tied up, and 'always pay eventually' hides how late 'eventually' is.",
                  quality: "best",
                  feedback: "Right. Debtors are more than three times stock. Even a modest improvement in how fast customers pay will free more cash than clearing the stockroom. Start with the biggest number.",
                },
                {
                  text: "Creditors: pay suppliers later than agreed to keep cash in the business.",
                  quality: "poor",
                  feedback: "Paying late without agreement damages trust and can cost you supply, discounts and credit. Longer supplier terms are a legitimate lever, but they must be negotiated, not taken.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Working capital is cash tied up in your trading cycle: debtors plus stock minus creditors.",
                "It grows with sales and drifts upwards if nobody manages it.",
                "Releasing working capital gives you cash that is already yours, with no interest and nothing to repay.",
                "Start with the biggest number, which for most businesses that sell on credit is debtors.",
              ],
            },
          ],
        },
        {
          id: "m1-days-that-matter",
          title: "Debtor, stock and creditor days for owners",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Rands tell you how much is tied up. **Days** tell you how fast your cycle runs, and let you compare this month with last year even as sales grow. You need three simple calculations.`,
            },
            {
              type: "framework",
              title: "The three working capital days",
              intro: "Use annual figures, or annualise a shorter period. Use the same basis (VAT-inclusive or exclusive) for the top and bottom of each sum.",
              steps: [
                { name: "Debtor days", description: "Debtors ÷ annual sales × 365. How long, on average, customers take to pay you." },
                { name: "Stock days", description: "Stock ÷ annual cost of sales × 365. How long, on average, materials and goods sit before they are used or sold." },
                { name: "Creditor days", description: "Trade creditors ÷ annual purchases (or cost of sales) × 365. How long, on average, you take to pay suppliers." },
                { name: "Cash conversion cycle", description: "Debtor days + stock days - creditor days. How many days of trading you are funding from your own cash." },
              ],
            },
            {
              type: "table",
              caption: "Bright Signs at 28 February 2026",
              headers: ["Measure", "Calculation", "Result"],
              rows: [
                ["Debtor days", "R789 000 ÷ R4 800 000 × 365", "60 days"],
                ["Stock days", "R217 000 ÷ R2 640 000 × 365", "30 days"],
                ["Creditor days", "R217 000 ÷ R2 640 000 × 365", "30 days"],
                ["Cash conversion cycle", "60 + 30 - 30", "60 days"],
              ],
            },
            {
              type: "text",
              md: `Now the useful part: what is a day worth? Divide annual sales by 365 for debtors, and annual cost of sales by 365 for stock and creditors.

- One debtor day at Bright Signs is worth R4 800 000 ÷ 365 = about **R13 150**.
- One stock or creditor day is worth R2 640 000 ÷ 365 = about **R7 230**.

So every day faster that customers pay frees about R13 150. Every day less stock frees about R7 230. Every extra day of agreed supplier credit frees about R7 230.

Sipho set himself three targets for the next 12 months, each realistic for his industry:`,
            },
            {
              type: "table",
              caption: "Bright Signs: working capital targets",
              headers: ["Measure", "Now", "Target", "Balance now", "Balance at target", "Cash freed"],
              rows: [
                ["Debtors", "60 days", "40 days", "R789 000", "R526 000", "R263 000"],
                ["Stock", "30 days", "20 days", "R217 000", "R145 000", "R72 000"],
                ["Creditors", "30 days", "45 days", "R217 000", "R325 000", "R108 000"],
                ["Net working capital", "60-day cycle", "15-day cycle", "R789 000", "R346 000", "R443 000"],
              ],
            },
            {
              type: "text",
              md: `**R443 000.** That is almost the business's entire annual profit, released from cash that was already Bright Signs' own. It would wipe out the overdraft, fund a cash buffer and pay for the next piece of equipment.

A few cautions when you calculate your own days:

- **Use the aged debtors report too.** An average of 60 days can hide a group of customers paying in 30 and a few paying in 120. The detail tells you where to act.
- **Watch seasonality.** At a year-end straight after a busy month, debtors look high. Compare the same month year on year.
- **Be consistent.** Choose VAT-inclusive or VAT-exclusive figures and stick with them. Bright Signs uses VAT-exclusive figures here for simplicity. Its invoices include VAT at 15% (the standard rate at the time of writing, 2026), so the actual amounts customers owe are higher.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "A monthly three-number check",
              md: `Once a month, put debtor, stock and creditor days on one line in a spreadsheet. It takes ten minutes with your accounting package's reports. Over a few months, the trend tells you more than any single number. If you want more on the underlying statements, see **Reading the Numbers**.`,
            },
            {
              type: "scenario",
              title: "Which improvement first?",
              situation: `A small bakery supplier sells R3.65 million a year to cafés and delis, with cost of sales of R1.825 million. Its debtor days are 45, stock days 10 and creditor days 15. The owner can realistically achieve one of these improvements this year: cut debtor days by 10, cut stock days by 5, or extend creditor days by 15.`,
              question: "Which frees the most cash?",
              options: [
                {
                  text: "Cutting debtor days by 10.",
                  quality: "ok",
                  feedback: "This happens to be the biggest prize (a debtor day is worth R10 000, so 10 days frees R100 000), but picking it by instinct is risky. With different numbers, the creditor or stock option could win. The habit to build is putting a rand value on all three before choosing.",
                },
                {
                  text: "Cutting stock days by 5.",
                  quality: "poor",
                  feedback: "A stock day is worth R5 000 (R1.825m ÷ 365), so 5 days frees only R25 000. For a business with fresh products and low stock already, this is the smallest prize.",
                },
                {
                  text: "Calculate all three: debtors frees R100 000, creditors R75 000, stock R25 000, so start with debtors.",
                  quality: "best",
                  feedback: "Right. Putting a rand value on each day lets you compare like with like. Debtors (R10 000 a day × 10 = R100 000) beats creditors (R5 000 × 15 = R75 000) and stock (R5 000 × 5 = R25 000). The calculation takes two minutes and stops you chasing the wrong lever.",
                },
              ],
            },
            {
              type: "reflection",
              key: "gp-my-days",
              prompt: "Calculate your own debtor, stock and creditor days using last year's figures. What is one day of debtors worth to your business in rands?",
            },
            {
              type: "takeaways",
              items: [
                "Debtor days = debtors ÷ sales × 365; stock and creditor days use cost of sales or purchases.",
                "Cash conversion cycle = debtor days + stock days - creditor days.",
                "Put a rand value on a day of each to see which improvement frees the most cash.",
                "Track the three numbers monthly and use the aged debtors report to see where to act.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "A business has debtors of R300 000, stock of R120 000 and trade creditors of R90 000. How much net working capital is tied up?",
          options: ["R330 000", "R510 000", "R420 000", "R270 000"],
          correctIndex: 0,
          explanation: "Debtors plus stock minus creditors: R300 000 + R120 000 - R90 000 = R330 000.",
        },
        {
          id: "m1-q2",
          prompt: "Annual sales are R7.3 million and debtors are R1.2 million. What are debtor days, approximately?",
          options: ["30 days", "45 days", "75 days", "60 days"],
          correctIndex: 3,
          explanation: "R1 200 000 ÷ R7 300 000 × 365 = 60 days. One debtor day is worth R20 000.",
        },
        {
          id: "m1-q3",
          prompt: "Bright Signs' sales grow by 20% next year, and nothing about its terms or habits changes. What happens to its working capital?",
          options: [
            "It stays the same because the days have not changed",
            "It grows by roughly 20%, so more cash is tied up",
            "It falls, because higher sales bring in more cash",
            "It cannot be predicted",
          ],
          correctIndex: 1,
          explanation: "If days stay the same, the rand amounts in debtors, stock and creditors grow in line with sales, so working capital grows by about the same percentage.",
        },
        {
          id: "m1-q4",
          prompt: "Why is releasing working capital often better than borrowing to fund a cash shortfall?",
          options: [
            "Because banks do not lend to small businesses",
            "Because working capital improvements increase profit margins directly",
            "Because the released cash is already the business's own, with no interest and nothing to repay",
            "Because SARS taxes borrowed money",
          ],
          correctIndex: 2,
          explanation: "Freeing cash from debtors, stock and creditor terms gives you your own money back. A loan must be repaid with interest.",
        },
      ],
    },

    // ---------- MODULE 2 ----------
    {
      id: "m2-before-the-sale",
      title: "Before the Sale: Terms, Vetting and Deposits",
      summary:
        "Most collection problems start before the work is done. Set clear credit terms, check customers before you give them credit, and use deposits and milestone billing so you fund less of every job.",
      lessons: [
        {
          id: "m2-setting-credit-terms",
          title: "Setting credit terms",
          minutes: 13,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General education, not legal advice",
              md: `This module and Module 3 refer to South African law on contracts, credit and debt collection in general terms. Rules depend on your customer (business or consumer), the size of the transaction and your contract wording. Have an attorney review your terms and conditions and consult one before taking legal action.`,
            },
            {
              type: "text",
              md: `Credit terms are the rules for when and how a customer pays. When Sipho looked at Bright Signs' paperwork, he found there were no terms. Quotes said "payment on completion". Invoices said nothing at all. Some customers paid in a week, some in four months, and nobody could say who was late, because nobody had agreed what "on time" meant.

Good credit terms answer five questions, in writing, before any work starts.`,
            },
            {
              type: "framework",
              title: "The five parts of clear credit terms",
              steps: [
                { name: "Who gets credit", description: "Credit is a privilege granted after an application, not the default. New, small or once-off customers pay upfront or on delivery." },
                { name: "When payment is due", description: "A specific period, such as 30 days from date of invoice, rather than vague wording like 'net 30' or 'on completion'. Some businesses use 'end of month following', but be clear which you mean." },
                { name: "How much credit", description: "A credit limit per customer, reviewed regularly. No new work above the limit without approval." },
                { name: "What happens if they pay late", description: "Your right to stop work or supply, to charge interest (with care, see below) and to recover collection costs, as far as the law allows." },
                { name: "Who has agreed", description: "A signature on your credit application and terms, or a clear acceptance of a quote that refers to them. Terms the customer never saw are hard to enforce." },
              ],
            },
            {
              type: "text",
              md: `**Which payment period?** There is no legal standard. Choose based on your cash cycle, your industry and your bargaining power. Sipho chose:

- **New and once-off customers:** 50% deposit, balance on installation.
- **Approved account customers:** 30 days from invoice date.
- **Large corporates and government:** their standard terms if they will not move, priced accordingly and billed in stages (see the third lesson in this module).

**Interest on late payment.** It is tempting to add "interest at 2% per month on overdue accounts". Be careful. If you charge interest or fees on late payments, the National Credit Act may treat the arrangement as an *incidental credit agreement*, which brings parts of that Act into play, including limits on what you may charge. Whether it applies also depends on who your customer is. Where no rate has been agreed, overdue debts may still carry interest at the rate prescribed under the Prescribed Rate of Interest Act. Get an attorney to draft this clause rather than copying one from the internet.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Terms are a sales conversation, not an admin task",
              md: `Owners often feel awkward raising payment terms because it seems to signal distrust. In practice, professional buyers expect clear terms; it is vague terms that look amateur. Raise them at the quote stage, matter-of-factly: "Our terms for new customers are 50% on order and the balance on installation. Once you have an account with us, it moves to 30 days."`,
            },
            {
              type: "scenario",
              title: "The friendly new customer",
              situation: `A new restaurant group wants Bright Signs to brand three new outlets: R96 000 including VAT. The owner is charming and says, "We're good for it; just invoice us at the end and we'll settle in 30 days." The group has been trading for eight months. Sipho has no credit application from them.`,
              question: "What should Sipho do?",
              options: [
                {
                  text: "Agree; the owner is clearly successful and it would be rude to ask for a deposit.",
                  quality: "poor",
                  feedback: "Eight months of trading, three new outlets at once and no credit check is a high-risk profile, and R96 000 is a big exposure for Bright Signs. Being charming is not a credit rating.",
                },
                {
                  text: "Apply his standard new-customer terms: a deposit on order, the balance on installation, with an account available once a credit application is approved.",
                  quality: "best",
                  feedback: "Right. Standard terms, applied consistently and presented professionally, protect the business without insulting anyone. A creditworthy customer will usually accept them, and the conversation reveals a lot if they won't.",
                },
                {
                  text: "Ask for the full R96 000 upfront before ordering materials.",
                  quality: "ok",
                  feedback: "Safe, but more than his standard terms and likely to lose a potentially good customer. A deposit that covers materials plus balance on installation balances risk and goodwill.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Without written terms, nobody can say who is late, and collections become personal arguments.",
                "Clear terms cover who gets credit, when payment is due, how much credit, what happens if payment is late, and evidence of agreement.",
                "Charging interest or fees on late payment can bring parts of the National Credit Act into play; have an attorney draft that clause.",
                "Raise terms at the quote stage, confidently; professional buyers expect them.",
              ],
            },
          ],
        },
        {
          id: "m2-vetting-customers",
          title: "Vetting customers and setting credit limits",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Giving credit means lending money. Banks check who they lend to; so should you. The aim is not to refuse credit to everyone, but to decide **how much** credit each customer gets, based on evidence rather than a good feeling.

When Sipho analysed his aged debtors, he found that **R55 000** was more than 90 days overdue. Almost all of it came from four customers who had never filled in any form, whose first order had been small, and whose later orders had grown with nobody checking.`,
            },
            {
              type: "framework",
              title: "A proportionate vetting process",
              intro: "Match the effort to the risk: a R5 000 once-off job needs less than a R200 000 annual account.",
              steps: [
                { name: "Credit application form", description: "Registered name and number, physical address, directors or owners, who handles payments, bank details, trade references, and consent to credit checks. Make sure the form explains how you will use their information, in line with POPIA." },
                { name: "Verify identity", description: "Check the company registration details with CIPC records and that the person ordering is authorised to commit the business." },
                { name: "Trade references", description: "Phone two suppliers the customer already uses. Ask: what terms do they have, what limit, and do they pay on time? Listen for hesitation." },
                { name: "Credit bureau report", description: "For larger accounts, a business credit report shows payment history, judgments and defaults. Subscriptions are affordable for small businesses through several bureaus." },
                { name: "Set a limit and review it", description: "Start modestly and increase the limit as the customer proves reliable. Review limits when an account goes overdue or a customer asks for more." },
              ],
            },
            {
              type: "text",
              md: `**How big should a credit limit be?** A practical starting point is: *how much could you afford to lose if this customer never paid?* For a business of Bright Signs' size, losing R100 000 would be painful but survivable; losing R300 000 could be fatal. Sipho set these starting limits:

- New account customers: up to **R30 000**, or about one typical job.
- Established customers with a clean six-month record: up to **R80 000**.
- Anything larger: a credit bureau report and his personal approval.

**Watch concentration.** If one customer owes you more than about a quarter of your total debtors, your business depends on their payment. That is not a reason to refuse the work, but it is a reason to bill in stages, ask for deposits and watch the account weekly.

**Personal suretyship.** For small private companies, many suppliers ask a director to sign a personal suretyship for the company's debts. It gives you recourse if the company fails. Some customers will refuse; that refusal is also information. An attorney should draft the suretyship wording.`,
            },
            {
              type: "scenario",
              title: "The reference that hesitated",
              situation: `A construction company applies for a R60 000 credit limit for site signage. The credit application looks fine. The first trade reference says, "Yes, they pay." When Sipho's bookkeeper asks how quickly, there is a pause: "Eventually. Usually around 90 days. They're good people." The second reference doesn't return calls.`,
              question: "What is the best decision?",
              options: [
                {
                  text: "Approve the R60 000 limit; the first reference confirmed they pay.",
                  quality: "poor",
                  feedback: "'Eventually, usually around 90 days' on 30-day terms is a warning, not a recommendation. At R60 000, Bright Signs would be funding this customer for three months.",
                },
                {
                  text: "Decline the account entirely.",
                  quality: "ok",
                  feedback: "Understandable, but the construction company may still be a worthwhile customer on safer terms. Refusing outright loses the work without testing that.",
                },
                {
                  text: "Offer a lower limit, for example R20 000, with deposits on larger jobs, and review after three months of on-time payment.",
                  quality: "best",
                  feedback: "Right. The evidence suggests slow payment, so limit the exposure while keeping the door open. A good payer will earn a higher limit quickly; a slow one will reveal itself at low cost.",
                },
              ],
            },
            {
              type: "reflection",
              key: "gp-vetting",
              prompt: "Which of your current customers would fail a basic vetting check today? What would you change about their limit or terms?",
            },
            {
              type: "takeaways",
              items: [
                "Credit is a loan; vet customers in proportion to the amount at risk.",
                "Use a credit application with consent to checks, verify the business, call trade references and use bureau reports for larger accounts.",
                "Set limits based on what you could afford to lose, start modestly and raise them as customers prove reliable.",
                "Watch concentration: no single customer should hold an outsized share of your debtors without extra safeguards.",
              ],
            },
          ],
        },
        {
          id: "m2-deposits-milestones",
          title: "Deposits and milestone billing",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The fastest way to collect is to be paid **before** or **while** you do the work, not after. Deposits and milestone billing do exactly that. They also filter out customers who are not serious, and they reduce the damage if a customer fails halfway through a project.

Look at how much cash Bright Signs funds on a typical R120 000 corporate rebranding job (excluding VAT), with about R54 000 of materials bought in week 1, installation finished in week 6, and the customer paying 60 days after invoice.`,
            },
            {
              type: "table",
              caption: "One R120 000 job, three ways of billing",
              headers: ["Billing approach", "Cash in", "Peak cash Bright Signs funds", "Weeks until fully paid"],
              rows: [
                ["Invoice on completion, 60 days", "R120 000 in about week 15", "R54 000 materials plus labour for 15 weeks", "About 15"],
                ["40% deposit, balance on completion at 30 days", "R48 000 in week 1, R72 000 in about week 10", "Little or none for materials; labour for about 10 weeks", "About 10"],
                ["40% deposit, 40% at production sign-off, 20% on installation at 30 days", "R48 000 week 1, R48 000 week 4, R24 000 about week 10", "Close to zero for most of the job", "About 10, with 80% in by week 4"],
              ],
            },
            {
              type: "text",
              md: `The work and the profit are identical in all three rows. What changes is who funds the job. In the first row, Bright Signs is effectively lending the customer R54 000 of materials and weeks of wages. In the third, the customer funds most of it.

**Making deposits and milestones work in practice:**

- **Put it in the quote.** Billing stages are part of the price, not an afterthought. "40% on acceptance, 40% on proof approval, 20% on installation."
- **Link milestones to things the customer can see and sign off**: proof approved, production complete, installed. Vague milestones such as "50% through the project" lead to arguments.
- **Do not start the next stage until the current one is paid.** That is the point. If you carry on regardless, the milestones are just extra invoices.
- **For large or public sector customers who will not pay deposits,** propose billing per batch, per site or per month of work. A 40-school branding contract can be billed school by school.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "How to ask for a deposit without apologising",
              md: `Say what it is for: "We order materials specifically for your job, so we take a 40% deposit to cover them." Give the customer something tangible in return, such as a confirmed production date. Most customers understand; those who refuse a reasonable deposit on custom work are telling you something about how they will pay later.`,
            },
            {
              type: "scenario",
              title: "The municipal tender",
              situation: `Bright Signs is appointed to supply wayfinding signage to a municipality: R480 000 excluding VAT, delivered over four months. The municipality does not pay deposits. Its standard procurement terms say payment within 30 days of receipt of a valid invoice for goods delivered and accepted. Materials for the whole project would cost about R215 000.`,
              question: "How should Sipho structure the billing?",
              options: [
                {
                  text: "Deliver everything at the end of month four and invoice once, so there is only one set of paperwork.",
                  quality: "poor",
                  feedback: "One invoice at the end means funding R215 000 of materials and four months of labour before anything comes in, plus the risk of the whole invoice being queried. That is the worst structure for a small supplier.",
                },
                {
                  text: "Agree a delivery schedule in phases, with each phase delivered, accepted and invoiced separately, and buy materials phase by phase.",
                  quality: "best",
                  feedback: "Right. Within the municipality's own rules (payment for goods delivered and accepted), phased delivery creates phased invoices. Buying materials per phase also spreads Bright Signs' outlay across the project.",
                },
                {
                  text: "Insist on a 50% deposit or decline the work.",
                  quality: "ok",
                  feedback: "It is reasonable to ask, but the municipality's procurement rules may not allow deposits, and insisting may lose the contract. Working within their rules through phased delivery achieves most of the same benefit.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Deposits and milestone billing change who funds the job, without changing the profit.",
                "Build billing stages into the quote and link them to visible, signed-off events.",
                "Do not start the next stage until the current stage is paid.",
                "Where deposits are not possible, bill by phase, site, batch or month.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "A long-standing customer has always paid within 30 days. Their account limit is R50 000. They place a new order that would take their balance to R85 000. What should happen?",
          options: [
            "Accept automatically, because they have always paid",
            "Refuse the order",
            "Review the limit: check recent payment behaviour and decide whether to raise it, ask for a deposit on the excess, or stage the order",
            "Accept the order but don't tell them about the limit",
          ],
          correctIndex: 2,
          explanation: "Limits exist to trigger a decision. A good customer may earn a higher limit, but the decision should be deliberate and based on evidence.",
        },
        {
          id: "m2-q2",
          prompt: "Why should a business be careful about adding a clause charging interest on late payments?",
          options: [
            "Interest on late payment is illegal in South Africa",
            "Charging interest or fees on late payment can bring parts of the National Credit Act into play, including limits on charges",
            "SARS taxes interest at a higher rate",
            "Customers are entitled to refuse to pay any invoice that mentions interest",
          ],
          correctIndex: 1,
          explanation: "Late-payment interest or fees can make the arrangement an incidental credit agreement under the National Credit Act. An attorney should draft the clause.",
        },
        {
          id: "m2-q3",
          prompt: "A trade reference says a prospective customer 'pays, but usually around 90 days'. Your terms are 30 days. What is the most sensible response?",
          options: [
            "Grant a lower limit with deposits on larger orders and review after a few months",
            "Grant the full limit requested; they do pay in the end",
            "Ignore references; they are unreliable",
            "Increase your price by 50% to compensate",
          ],
          correctIndex: 0,
          explanation: "The reference suggests slow payment. Limiting exposure while giving the customer a chance to prove themselves balances risk and opportunity.",
        },
        {
          id: "m2-q4",
          prompt: "A R200 000 project has materials of R90 000 bought in week 1. Which billing structure leaves the business funding the least cash?",
          options: [
            "Invoice in full on completion at 30 days",
            "Invoice in full on completion at 60 days",
            "Invoice 50% on completion and 50% thirty days later",
            "40% deposit on acceptance, 40% on a mid-project sign-off, 20% on completion",
          ],
          correctIndex: 3,
          explanation: "The deposit alone (R80 000) nearly covers the materials, and the second milestone brings in most of the rest while work is in progress.",
        },
      ],
    },

    // ---------- MODULE 3 ----------
    {
      id: "m3-invoicing-collections",
      title: "Invoicing and Collections",
      summary:
        "Invoice correctly and immediately, run a collections process that escalates from polite to firm, and know your options, and their limits, when a customer will not pay.",
      lessons: [
        {
          id: "m3-invoicing-properly",
          title: "Invoicing properly and promptly",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `The payment clock does not start until the customer has a correct invoice. Every day between finishing the work and sending the invoice is a day added to your debtor days, and every invoice the customer's accounts department rejects goes back to the bottom of the pile.

When Sipho's bookkeeper checked the last three months, she found two habits costing Bright Signs money:

- **Invoices went out in batches at month-end.** A job finished on the 3rd waited up to four weeks to be invoiced. On average, invoices went out **12 days** after completion.
- **About one invoice in five was queried or rejected** by corporate customers, mostly because there was no purchase order number, the wrong department was named, or the invoice didn't match the quote.

At about R13 150 per debtor day, invoicing on the day of completion instead of 12 days later was worth roughly **R158 000** of cash on its own.`,
            },
            {
              type: "framework",
              title: "The invoice checklist",
              steps: [
                { name: "Same day", description: "Invoice the day the job is completed or the milestone reached. Make it part of the job sign-off, not a month-end task." },
                { name: "Correct legal content", description: "If you are VAT registered, your tax invoice must contain the details SARS prescribes, such as your VAT number, the customer's details for larger invoices, and VAT shown correctly. Check the current requirements on sars.gov.za; customers' accounts teams reject invoices that are not valid tax invoices." },
                { name: "The customer's references", description: "Purchase order number, cost centre, project or site name, the name of the person who ordered. Ask what their accounts department needs before you invoice for the first time." },
                { name: "Matches the quote", description: "Same description, quantities and price as the accepted quote or order. Any changes approved in writing and referenced." },
                { name: "Clear payment information", description: "Due date as a date, not just '30 days'. Banking details, your reference format, and who to contact with queries." },
                { name: "Sent to the right place", description: "The accounts payable address or supplier portal, not only the person who ordered. Confirm receipt for large invoices." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Getting onto the corporate payment run",
              md: `Two of Bright Signs' corporate customers only pay suppliers on the 15th and last day of each month, and only for invoices approved in their system five working days earlier. An invoice arriving on the 11th misses the 15th run and waits until month-end, at the earliest. Sipho's bookkeeper now asks every large customer: "When are your payment runs, and what is the cut-off for approval?" Then she times invoices and follow-ups around them.`,
            },
            {
              type: "text",
              md: `**Supplier onboarding.** Large corporates and government departments often require you to be registered as a supplier before they can pay: vendor forms, tax compliance status, banking confirmation, B-BBEE certificates or affidavits, and sometimes registration on a supplier database. If this is not done before the work, payment can be delayed by weeks. Complete it as soon as you win the work, not when you send the first invoice.

**Statements.** Send a monthly statement to every account customer showing all open invoices and their ages. It catches invoices the customer never received, and it is a gentle reminder.`,
            },
            {
              type: "scenario",
              title: "The rejected invoice",
              situation: `Bright Signs invoiced a retail chain R74 750 (including VAT) on 2 May for in-store displays. On 28 May, the chain's accounts department emails: "Invoice rejected: no valid PO number." The order was placed by a store manager over the phone, and no purchase order was ever issued.`,
              question: "What should Sipho do now, and change for the future?",
              options: [
                {
                  text: "Reply that the work was done and they must pay, PO or no PO.",
                  quality: "poor",
                  feedback: "Sipho may be legally owed the money, but arguing with an accounts clerk who cannot pay without a PO only delays payment further. The system wins this one.",
                },
                {
                  text: "Ask the store manager to raise a PO urgently, reissue the invoice with it, and in future require a PO number before starting work for that customer.",
                  quality: "best",
                  feedback: "Right. Fix this invoice through the person who can solve it, then fix the process: for customers that require POs, no PO means no start. That prevents the problem recurring.",
                },
                {
                  text: "Wait for the store manager to sort it out; it's their mistake.",
                  quality: "ok",
                  feedback: "It may be their mistake, but it is Sipho's cash. Waiting passively means another payment run is likely to be missed. He needs to drive the fix.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Invoice on the day of completion; every day of delay adds a day to debtor days.",
                "Make every invoice correct and complete, with the customer's references and a clear due date.",
                "Learn each large customer's payment runs, approval cut-offs and onboarding requirements.",
                "Send monthly statements to catch missing invoices and remind customers gently.",
              ],
            },
          ],
        },
        {
          id: "m3-collections-ladder",
          title: "Collections: from polite to firm",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Most late payers are not dishonest. They are disorganised, short of cash themselves, or prioritising the suppliers who chase hardest. A consistent collections process makes sure you are one of the suppliers who gets paid, without turning every overdue invoice into a confrontation.

Bright Signs' aged debtors at the start of the year looked like this:`,
            },
            {
              type: "table",
              caption: "Bright Signs aged debtors at 28 February (R000, excluding VAT)",
              headers: ["Age", "Amount", "Share"],
              rows: [
                ["Current (0 to 30 days)", "410", "52%"],
                ["31 to 60 days", "220", "28%"],
                ["61 to 90 days", "104", "13%"],
                ["Over 90 days", "55", "7%"],
                ["Total", "789", "100%"],
              ],
            },
            {
              type: "text",
              md: `Nearly half of all debtors were past 30 days, and nobody was assigned to chase them. Sipho gave the job to his bookkeeper, Priya, with one hour blocked out every Tuesday and Thursday, and a clear ladder to follow.`,
            },
            {
              type: "framework",
              title: "The collections ladder",
              intro: "Each step is scheduled from the due date. Adjust the timings to your terms, but keep the sequence.",
              steps: [
                { name: "Before the due date", description: "For larger invoices, a short call or email five days before: 'Just checking invoice 1042 is approved for payment on the 30th. Is there anything you need from us?' This catches problems while there is still time to fix them." },
                { name: "Day 1 overdue: friendly reminder", description: "An email with the invoice attached, the amount and the original due date. Assume it is an oversight." },
                { name: "Day 7: phone call", description: "Speak to the person who processes payments. Ask for a specific payment date and amount, and confirm it by email. Most accounts get resolved here." },
                { name: "Day 14: firmer follow-up", description: "Escalate to the person who ordered the work or a senior contact. State that further work will be on hold until the account is up to date." },
                { name: "Day 30: final notice", description: "Written notice that the account will be handed over for legal collection if not settled by a specific date. Put the account on stop: no new work on credit." },
                { name: "Day 45 or later: letter of demand", description: "A formal letter of demand, from you or your attorney. Covered in the next lesson." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "What to say on the day 7 call",
              md: `"Hi Thandeka, it's Priya from Bright Signs. I'm calling about invoice 1042 for R46 000, which was due on the 30th. Can you tell me when it's scheduled for payment?" Then stop talking. If there is a problem, find out exactly what it is and what you need to do. If there is a date, repeat it back and confirm by email: "Thanks, I've noted payment of R46 000 on Friday the 14th." A specific commitment, in writing, is much more likely to be kept.`,
            },
            {
              type: "text",
              md: `Three rules make the ladder work:

1. **Consistency.** Every overdue account goes through the same steps on the same timetable. Customers quickly learn which suppliers follow up.
2. **Separate the relationship from the collection.** Priya handles routine collections, which leaves Sipho and the sales team free to keep the relationship warm. Sipho steps in personally only for escalations.
3. **Stop work means stop work.** If you threaten to put an account on hold and then keep supplying, you have taught the customer that your terms are optional.

Within four months, Bright Signs' debts over 60 days fell from 20% to 9% of the total, and average debtor days dropped from 60 to 49.`,
            },
            {
              type: "scenario",
              title: "The loyal customer who has gone quiet",
              situation: `A school that has used Bright Signs for six years owes R38 000, now 50 days overdue. Emails go unanswered. The bursar used to be friendly. Kagiso, the sales manager, begs Sipho not to escalate: "They give us work every year. Don't spoil it over one invoice."`,
              question: "What is the best next step?",
              options: [
                {
                  text: "Leave it for now to protect the relationship; they'll pay eventually.",
                  quality: "poor",
                  feedback: "Silence after six good years is a signal that something has changed: a cash problem, a dispute, or a new person in the role. Waiting makes recovery harder, and R38 000 is real money for Bright Signs.",
                },
                {
                  text: "Sipho calls the principal or bursar personally, asks if anything has changed, and agrees a specific payment date or plan, confirmed in writing.",
                  quality: "best",
                  feedback: "Right. A personal call from the owner to a long-standing customer is both respectful and effective. It surfaces the real problem, often cash flow at the school or a dispute nobody mentioned, and leads to a specific commitment.",
                },
                {
                  text: "Send a letter of demand immediately to make it clear Bright Signs means business.",
                  quality: "ok",
                  feedback: "It may come to that, but jumping straight to a formal demand with a six-year customer, before a real conversation, risks the relationship unnecessarily. Talk first, escalate if the conversation fails.",
                },
              ],
            },
            {
              type: "scenario",
              title: "The payment plan request",
              situation: `A small retail customer owes R60 000, 40 days overdue. The owner calls, embarrassed: business is slow, and she asks to pay R5 000 a month for 12 months. She also wants Bright Signs to do R15 000 of new signage for a sale she hopes will turn things around.`,
              question: "How should Sipho respond?",
              options: [
                {
                  text: "Accept the plan and do the new work on credit; she's being honest and the sale could help her pay.",
                  quality: "poor",
                  feedback: "Her honesty is welcome, but extending another R15 000 of credit to a customer who cannot pay the existing R60 000 increases the loss if her business fails. Hope is not a credit decision.",
                },
                {
                  text: "Agree a shorter written plan with the first payment upfront, and do the new work only for cash on order.",
                  quality: "best",
                  feedback: "Right. A written plan that she signs, over a shorter period if possible, starts with a payment as a sign of good faith, and acknowledges the debt. New work on cash terms helps her without increasing the exposure.",
                },
                {
                  text: "Refuse the plan and hand the account to a collector immediately.",
                  quality: "ok",
                  feedback: "Firm, but a customer who calls proactively and offers to pay is often the most likely to pay if given a structured plan. Legal action may recover less, more slowly and at a cost.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Most late payers are disorganised or short of cash, not dishonest; a consistent process gets you paid first.",
                "Use a ladder: pre-due check, reminder, phone call, escalation, final notice, letter of demand.",
                "Ask for a specific date and amount, and confirm it in writing.",
                "Separate routine collections from the sales relationship, and make 'stop work' real.",
                "Payment plans should be written, start with a payment, and never come with new credit.",
              ],
            },
          ],
        },
        {
          id: "m3-demand-and-stopping-credit",
          title: "Letters of demand, legal options and when to stop extending credit",
          minutes: 13,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General education, not legal advice",
              md: `This lesson summarises legal options in general terms at the time of writing (2026). Procedures, court limits and requirements change, and different rules can apply when your customer is a consumer. Speak to an attorney before taking legal action.`,
            },
            {
              type: "text",
              md: `Sometimes the ladder does not work. The customer will not engage, keeps breaking promises, or disputes the debt without good reason. At that point you have three questions to answer: *Is the debt still worth chasing? What is the cheapest effective way to recover it? And should this customer get any more credit?*

**A letter of demand** is a formal written demand for payment. It typically sets out who is owed, how much, for what, a deadline for payment, and what you will do if payment is not made, usually legal action. A letter on an attorney's letterhead often prompts payment because it shows you are serious, and attorneys usually charge a modest fixed fee for one. A letter of demand is also normally a necessary step before you issue summons.`,
            },
            {
              type: "table",
              caption: "Recovery options for an unpaid business debt",
              headers: ["Option", "When it fits", "Points to know"],
              rows: [
                ["Letter of demand", "Any debt the customer is ignoring", "Inexpensive; often enough on its own. Keep proof it was delivered."],
                ["Small Claims Court", "Claims up to the court's limit, brought by an individual", "The limit is R30 000 from 1 August 2026 (previously R20 000). Only natural persons may bring a claim; a company or close corporation can be sued there but cannot sue. So a sole proprietor can use it, but a (Pty) Ltd such as Bright Signs cannot."],
                ["Magistrates' Court or High Court action", "Larger debts or claims by companies", "Usually through an attorney. Costs and time increase; a judgment is only worth something if the debtor has assets or income."],
                ["Registered debt collector", "Smaller debts where you want someone else to chase", "Debt collectors (other than attorneys and their staff) must be registered with the Council for Debt Collectors. Check registration and fees before appointing one."],
                ["Write off", "When recovery would cost more than the debt, or the customer has no assets", "Ask your accountant about the accounting and tax treatment. Stop further credit."],
              ],
            },
            {
              type: "text",
              md: `**Don't let the debt prescribe.** Under the Prescription Act, most ordinary debts prescribe (become unenforceable) **three years** after they fall due. Acknowledgement of the debt by the customer, such as a signed payment plan or acknowledgement of debt, or serving court process, interrupts prescription. Old debts sitting quietly in your books can lose their legal force.

**Before you go legal, check three things:**

1. **Is the debt clear?** Do you have the signed quote or order, proof of delivery or sign-off, and the invoice? If the customer has a genuine complaint about the work, resolve it first. Courts dislike creditors who ignore a real dispute.
2. **Can they pay?** A judgment against a business with no assets is a piece of paper. A credit report or a quick look at the business's situation helps.
3. **Is it worth it?** Compare the amount, the likely legal cost and the time against writing it off and moving on.`,
            },
            {
              type: "framework",
              title: "When to stop extending credit",
              intro: "Put an account on stop (no new work on credit) when any of these happens. Unblock it only by a deliberate decision.",
              steps: [
                { name: "Over limit", description: "The balance exceeds the agreed credit limit." },
                { name: "Seriously overdue", description: "Any invoice reaches your final notice stage, for Bright Signs 30 days past due." },
                { name: "Broken promise", description: "A specific payment commitment is missed without contact." },
                { name: "Warning signs", description: "Bounced payments, frequent changes of contact person, requests for much longer terms, or news of the customer's financial trouble." },
                { name: "Disputed without substance", description: "The customer raises vague complaints only after being asked for payment." },
              ],
            },
            {
              type: "scenario",
              title: "R26 000 and a company that won't respond",
              situation: `Bright Signs (Pty) Ltd is owed R26 000 by a small events company for banners delivered and signed for five months ago. Calls, emails and a final notice have been ignored. Kagiso suggests the Small Claims Court because "it's free and under the limit".`,
              question: "What is the best route?",
              options: [
                {
                  text: "Take the claim to the Small Claims Court in Bright Signs' name, since R26 000 is under the R30 000 limit.",
                  quality: "poor",
                  feedback: "The amount is under the limit, but only natural persons may institute claims in the Small Claims Court. Bright Signs is a company, so it can't bring the claim there.",
                },
                {
                  text: "Have an attorney send a letter of demand, and be ready to take legal action through the Magistrates' Court if it is ignored, after checking the customer can pay.",
                  quality: "best",
                  feedback: "Right. A letter of demand on an attorney's letterhead often settles a debt like this. If it doesn't, the company route is the Magistrates' Court, which is worth pursuing only if the customer has the means to pay.",
                },
                {
                  text: "Sipho should take the claim to the Small Claims Court in his own name instead.",
                  quality: "poor",
                  feedback: "The debt is owed to the company, not to Sipho personally, so he cannot simply claim it as his own. Keeping the company and its owner separate matters here too.",
                },
                {
                  text: "Write it off; legal action is never worth it for small amounts.",
                  quality: "ok",
                  feedback: "Writing off may be right if the customer has no assets, but a letter of demand is inexpensive and often works. Writing off before trying it leaves money on the table.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A letter of demand, often from an attorney, is inexpensive and frequently enough to get paid.",
                "The Small Claims Court limit is R30 000 from 1 August 2026, but only natural persons can bring claims there, not companies.",
                "Most ordinary debts prescribe after three years; acknowledgements of debt and court process interrupt prescription.",
                "Before going legal, check the debt is clear, the customer can pay, and the cost is justified.",
                "Put accounts on stop by clear rules, and lift a stop only by a deliberate decision.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "A business invoices on average 10 days after completing work. Its annual sales are R5.475 million. Roughly how much cash would it free by invoicing on the day of completion?",
          options: ["R15 000", "R54 750", "R547 500", "R150 000"],
          correctIndex: 3,
          explanation: "One debtor day is R5 475 000 ÷ 365 = R15 000. Ten days earlier is about R150 000 freed.",
        },
        {
          id: "m3-q2",
          prompt: "On a day 7 collections call, the customer's accounts clerk says, 'It's in the system, it should go out soon.' What is the best response?",
          options: [
            "Thank them and wait",
            "Threaten legal action immediately",
            "Ask for the specific payment date and amount, then confirm it by email",
            "Ask to speak to the CEO",
          ],
          correctIndex: 2,
          explanation: "Vague assurances are easy to break. A specific date and amount, confirmed in writing, creates a commitment you can follow up.",
        },
        {
          id: "m3-q3",
          prompt: "A sole proprietor is owed R18 000 by a company that ignores a letter of demand. Which option is generally available to her at low cost?",
          options: [
            "The Small Claims Court, because she is a natural person and the claim is under the limit",
            "None; only attorneys can recover debts",
            "Paying a debt collector who is not registered, as long as they are cheap",
            "Waiting three years for the debt to resolve itself",
          ],
          correctIndex: 0,
          explanation: "Natural persons may bring claims under the Small Claims Court limit (R30 000 from 1 August 2026), and companies can be sued there. Waiting three years risks the debt prescribing.",
        },
        {
          id: "m3-q4",
          prompt: "A customer who owes R45 000, 35 days overdue, asks for a new R20 000 job on account and promises to pay everything next month. What does a sound credit policy say?",
          options: [
            "Accept, because refusing might lose the customer",
            "The account is on stop; new work only for payment upfront or after the arrears are settled",
            "Accept the job but charge 10% more",
            "Do the job and add the debt to next year's budget",
          ],
          correctIndex: 1,
          explanation: "A seriously overdue account should be on stop. New work on credit increases exposure to a customer who is already not paying on time.",
        },
      ],
    },

    // ---------- MODULE 4 ----------
    {
      id: "m4-stock-and-suppliers",
      title: "Stock, Supplier Terms and Your Working Capital Plan",
      summary:
        "Hold less stock without letting customers down, negotiate supplier terms that match your cycle while staying a customer suppliers value, and bring it all together in a working capital plan.",
      lessons: [
        {
          id: "m4-less-stock",
          title: "Holding less stock",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Stock feels like an asset, and on the balance sheet it is. To an owner short of cash, though, a shelf of materials is a pile of banknotes you cannot spend. Worse, stock can lose value: vinyl and ink have shelf lives, fashion goes out of date, food spoils, and components become obsolete.

At Bright Signs, Sipho's workshop supervisor had a simple rule: never run out. It worked: they never ran out. But when Sipho and his bookkeeper did a stock count, they found:

- About **R38 000** of vinyl colours and specialist materials that had not moved in over six months, much of it left over from once-off jobs.
- Full rolls of materials bought "because the price was good" that would take four months to use.
- Finished jobs waiting in the workshop for installation dates, sometimes for weeks, so the invoices waited too.`,
            },
            {
              type: "framework",
              title: "Five ways to reduce stock without letting customers down",
              steps: [
                { name: "Know what moves", description: "Rank stock by how fast it is used. A small number of items usually make up most of your usage. Keep reliable stock of those; order the rest when a job needs them." },
                { name: "Buy closer to need", description: "Ask suppliers about smaller, more frequent orders and their lead times. A two-day lead time means you do not need two months of stock." },
                { name: "Clear slow movers", description: "Use old stock in jobs where it fits, offer it at a discount, or sell it back to the supplier. Cash today beats a theoretical value on a shelf." },
                { name: "Order for the job", description: "For custom or once-off work, buy materials for that job only, and charge for them through the deposit." },
                { name: "Shorten work in progress", description: "Schedule installation when the job is booked, so finished work is invoiced on time. Unfinished and uninstalled jobs are stock too." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "The bulk discount trap",
              md: `A supplier offers 8% off if you buy three months of a material at once instead of monthly. It sounds good, but you are paying cash two months early for a saving of 8%, and you carry the risk of damage, waste and the material going out of fashion. If you are using an overdraft or are short of cash, the trade-off is often poor. Take the discount only when you have spare cash, the material is stable, and you are certain to use it.`,
            },
            {
              type: "text",
              md: `Sipho set a target of **20 stock days**, down from 30. He cleared most of the slow-moving vinyl by using it on internal and discounted jobs (recovering about R25 000 in cash and writing off the rest), moved to weekly orders for his three main materials, and made booking an installation date part of accepting every order. The ten-day reduction freed about **R72 000**.`,
            },
            {
              type: "scenario",
              title: "The price increase warning",
              situation: `Bright Signs' main vinyl supplier announces a 9% price increase in six weeks' time and suggests customers "stock up now". Sipho uses about R40 000 of that vinyl a month. Buying four months' worth now would cost R160 000 and save about R14 400 in total over four months. The business's forecast shows it at the edge of its overdraft for the next eight weeks.`,
              question: "What should Sipho do?",
              options: [
                {
                  text: "Buy four months' worth now; saving R14 400 is a good return.",
                  quality: "poor",
                  feedback: "Paying R160 000 upfront while at the edge of the overdraft could push the business past its limit to save R14 400. The saving is real, but the cash risk is much bigger.",
                },
                {
                  text: "Buy only what is needed for confirmed work over the next six weeks, and look at passing the increase on through prices.",
                  quality: "best",
                  feedback: "Right. Given the cash position, protecting liquidity matters more than a modest saving. Buying for confirmed work keeps stock lean, and a supplier price increase is a normal reason to review your own prices.",
                },
                {
                  text: "Ask the supplier whether they will hold the old price for orders placed now but delivered and paid for monthly.",
                  quality: "ok",
                  feedback: "A smart question that sometimes works. If the supplier says no, Sipho still needs to choose between cash and the saving, and with a tight forecast cash should win.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Stock is cash on a shelf, and it can lose value.",
                "Keep reliable stock of fast movers and buy the rest for specific jobs.",
                "Clear slow movers for cash, and treat uninstalled or unfinished jobs as stock to be reduced.",
                "Bulk discounts are only worth taking when you have spare cash and the stock is certain to be used.",
              ],
            },
          ],
        },
        {
          id: "m4-supplier-terms",
          title: "Negotiating supplier terms",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Trade credit from suppliers is one of the cheapest forms of funding a small business can get. Every day of agreed credit is a day your supplier funds your stock. At Bright Signs, each extra day of supplier credit is worth about R7 230.

But there is a line between **negotiating longer terms** and **paying late**. Negotiated terms are a legitimate business arrangement. Paying late without agreement is using your supplier's money without permission, and suppliers respond by cutting your credit, moving you to cash on delivery, putting you to the back of the queue when materials are short, or charging you more.`,
            },
            {
              type: "framework",
              title: "Preparing to negotiate supplier terms",
              intro: "The principles from Negotiation Essentials apply: understand interests on both sides and offer something of value.",
              steps: [
                { name: "Know your value to them", description: "How much do you buy per year? How long have you been a customer? Do you pay reliably? A R600 000-a-year customer who always pays on the due date has real bargaining power." },
                { name: "Know what they want", description: "Suppliers want predictable volumes, reliable payment and less admin. They worry about bad debts more than about a slightly longer term." },
                { name: "Ask for something specific", description: "'Could we move from 30 days to 45 days from statement?' is easier to agree to than 'better terms'." },
                { name: "Offer something in return", description: "A forecast of your volumes, consolidating purchases with them, payment by debit order on the agreed date, or a longer commitment." },
                { name: "Then pay exactly as agreed", description: "Your reliability is the asset that earns you the next improvement." },
              ],
            },
            {
              type: "text",
              md: `Sipho bought most of his materials from three suppliers. He met each of them with his annual volumes and his record of paying on the due date (at least since he had started forecasting). His request was the same each time: move from 30 days from invoice to **45 days from statement**, in exchange for consolidating more of his purchases with them and paying by debit order on the agreed date.

Two agreed straight away. The third agreed to 45 days on a lower credit limit, with a review after six months. Average creditor days moved from 30 to about 45, freeing roughly **R108 000**.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Early payment discounts: do the maths",
              md: `Some suppliers offer a discount for paying early, for example 2% for paying in 7 days instead of 30. Giving up 23 days of credit to save 2% is equivalent to a very high annual return, usually far better than any interest your bank pays you and better than the cost of an overdraft. If you have spare cash, take it. If you would have to borrow expensively to do it, compare the costs first.`,
            },
            {
              type: "scenario",
              title: "Stretching the supplier",
              situation: `After a tight month, Kagiso suggests a shortcut: "Just pay all suppliers at 60 days instead of 30. They won't make a fuss; we're a good customer. That frees up another R200 000 right away."`,
              question: "What is the best response?",
              options: [
                {
                  text: "Do it quietly; the cash is badly needed and suppliers expect some delay.",
                  quality: "poor",
                  feedback: "Unagreed late payment is borrowing without permission. Suppliers notice, and the usual response is cash-on-delivery terms, which would cost Bright Signs far more cash than it gained.",
                },
                {
                  text: "Pay late only the suppliers who are least likely to complain.",
                  quality: "poor",
                  feedback: "Choosing who to pay late based on who shouts least damages relationships quietly and unpredictably. It is the same problem, just less visible.",
                },
                {
                  text: "Negotiate longer terms openly with key suppliers, and if a short-term gap remains, agree specific revised dates with them in advance.",
                  quality: "best",
                  feedback: "Right. Negotiated terms and agreed temporary arrangements keep trust intact. Suppliers will often help a customer who is open about a squeeze; they stop helping one who simply stops paying.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Agreed supplier credit is cheap funding; unagreed late payment is borrowing without permission.",
                "Prepare: know your value to the supplier, what they want, and what you can offer.",
                "Ask for specific terms, offer something in return, then pay exactly as agreed.",
                "Calculate early payment discounts; they are often worth taking when you have spare cash.",
              ],
            },
          ],
        },
        {
          id: "m4-working-capital-plan",
          title: "Putting it together: your working capital plan",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Improvements in working capital rarely come from one big move. They come from many small changes, made consistently, and checked monthly. Sipho brought everything together in a one-page plan for the year.`,
            },
            {
              type: "table",
              caption: "Bright Signs one-page working capital plan",
              headers: ["Area", "Actions", "Target", "Cash freed"],
              rows: [
                ["Invoicing", "Invoice on day of completion; PO numbers before work starts; learn payment runs", "Part of debtor target", "Included below"],
                ["Terms and vetting", "Written terms; credit applications; limits; deposits for new customers", "Part of debtor target", "Included below"],
                ["Billing", "40/40/20 milestones on jobs over R50 000; phased billing for large contracts", "Part of debtor target", "Included below"],
                ["Collections", "Twice-weekly ladder; accounts on stop by rule", "Debtors 60 to 40 days", "R263 000"],
                ["Stock", "Clear slow movers; weekly orders; book installations at order", "Stock 30 to 20 days", "R72 000"],
                ["Suppliers", "45 days from statement with three main suppliers; debit order payment", "Creditors 30 to 45 days", "R108 000"],
                ["Total", "", "Cycle 60 to 15 days", "R443 000"],
              ],
            },
            {
              type: "text",
              md: `Notice the order. Debtor improvements dominate because debtors are the largest balance and a debtor day is worth the most. The invoicing, terms and billing changes cost almost nothing and do most of the work; collections catch what slips through.

**Track progress monthly.** Sipho added three lines to his monthly review: debtor days, stock days and creditor days, alongside the aged debtors report. Six months into the plan, debtor days were at 46, stock days at 22 and creditor days at 42. The trend was clearly in the right direction, and the overdraft had stopped being part of normal months.

**Feed it into your cash forecast.** Every working capital improvement should show up in your weekly cash forecast as earlier receipts or later, agreed payments. That is how you know the plan is working in cash, not just in ratios. (See **Cash Flow Survival** for building and rolling a 13-week forecast.)`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Don't overshoot",
              md: `Working capital can be cut too far. Terms so tight that good customers go elsewhere, stock so low that you miss deadlines, or supplier terms stretched until suppliers drop you: each of those costs more than the cash it frees. The goal is the right level for your business, not the lowest possible number.`,
            },
            {
              type: "scenario",
              title: "The big customer's new terms",
              situation: `Six months into the plan, Bright Signs' largest customer, a retail group worth 22% of sales, announces that all suppliers will move from 30-day to 90-day payment terms. Its procurement manager says, "This is group policy; everyone has to accept it."`,
              question: "What is the best response?",
              options: [
                {
                  text: "Accept without question; losing 22% of sales would be a disaster.",
                  quality: "ok",
                  feedback: "Keeping the customer matters, but accepting 90 days without any response would add roughly two months of this customer's sales to debtors, possibly R150 000 or more, and undo much of the plan.",
                },
                {
                  text: "Refuse and tell them Bright Signs only works on 30-day terms.",
                  quality: "poor",
                  feedback: "An ultimatum to a customer worth 22% of sales, against a group policy, is likely to end the relationship. There are better options between accepting and refusing.",
                },
                {
                  text: "Quantify the cash impact, then negotiate: ask whether small suppliers have a shorter-term option, offer an early payment discount, propose milestone billing, or reflect the cost of longer terms in pricing.",
                  quality: "best",
                  feedback: "Right. Many large buyers have arrangements for small suppliers if asked. Knowing exactly what 90 days costs in cash lets Sipho negotiate on facts and choose the least damaging combination, including pricing the extra funding into future quotes.",
                },
              ],
            },
            {
              type: "reflection",
              key: "gp-my-plan",
              prompt: "Draft your own one-page working capital plan: one action each for invoicing, terms, collections, stock and suppliers, with a days target and an estimate of the cash freed.",
            },
            {
              type: "takeaways",
              items: [
                "Working capital improves through many small, consistent changes, tracked monthly.",
                "Start with the cheapest changes: invoicing, terms and billing structure.",
                "Every improvement should show up in your cash forecast as real cash.",
                "Aim for the right level of working capital for your business, not the lowest possible.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "A business uses R1.46 million of materials a year and holds R120 000 of stock. If it cuts stock to 15 days, roughly how much cash is freed?",
          options: ["R30 000", "R60 000", "R90 000", "R120 000"],
          correctIndex: 1,
          explanation: "One stock day is R1 460 000 ÷ 365 = R4 000. Current stock is 30 days (R120 000). At 15 days, stock is R60 000, freeing R60 000.",
        },
        {
          id: "m4-q2",
          prompt: "What is the key difference between negotiating 45-day terms with a supplier and simply paying at 45 days instead of the agreed 30?",
          options: [
            "There is no difference in cash, so it doesn't matter",
            "Negotiated terms cost interest; paying late does not",
            "Paying late is always illegal, while negotiating is not",
            "Negotiated terms keep the supplier's trust; unagreed late payment risks losing credit, supply and goodwill",
          ],
          correctIndex: 3,
          explanation: "The cash effect may be similar, but unagreed late payment damages the relationship and often leads to cash-on-delivery terms, which cost far more cash.",
        },
        {
          id: "m4-q3",
          prompt: "A supplier offers 10% off for buying six months of a material upfront. Your forecast shows you near your overdraft limit. What should you generally do?",
          options: [
            "Decline or buy only for confirmed near-term work; protecting cash matters more than the discount right now",
            "Take it; 10% is too good to miss",
            "Take it and pay the supplier late",
            "Buy twelve months instead to double the saving",
          ],
          correctIndex: 0,
          explanation: "Paying months early while near your limit risks a cash crisis for a modest saving, and stock carries waste and obsolescence risk.",
        },
        {
          id: "m4-q4",
          prompt: "Six months into a working capital plan, debtor days have fallen from 60 to 46, but the bank balance hasn't improved. What should the owner check first?",
          options: [
            "Whether the accountant calculated debtor days correctly",
            "Whether other cash outflows (such as owner drawings, asset purchases or faster supplier payments) have absorbed the freed cash, using the cash forecast",
            "Whether the business should stop collecting",
            "Whether the VAT rate has changed",
          ],
          correctIndex: 1,
          explanation: "Freed working capital is real cash, but it can be absorbed elsewhere. The cash forecast shows where it went.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "final-q1",
        prompt: "A plumbing supplies business has debtors of R900 000, stock of R600 000 and trade creditors of R400 000. Which statement is correct?",
        options: [
          "Net working capital is R1.9 million",
          "Net working capital is R1.1 million: cash tied up in the trading cycle",
          "Net working capital is R500 000",
          "Net working capital cannot be calculated without profit",
        ],
        correctIndex: 1,
        explanation: "Debtors plus stock minus creditors: R900 000 + R600 000 - R400 000 = R1.1 million.",
      },
      {
        id: "final-q2",
        prompt: "Annual sales are R10.95 million (one debtor day is R30 000). Debtor days are 55 and the owner targets 40. How much cash would that free?",
        options: ["R450 000", "R150 000", "R1.2 million", "R1.65 million"],
        correctIndex: 0,
        explanation: "15 days × R30 000 = R450 000.",
      },
      {
        id: "final-q3",
        prompt: "A business has debtor days of 50, stock days of 40 and creditor days of 35. Which change shortens its cash conversion cycle the most?",
        options: [
          "Extending creditor days by 5",
          "Reducing stock days by 5",
          "Reducing debtor days by 5",
          "Reducing debtor days by 10",
        ],
        correctIndex: 3,
        explanation: "The cycle is 50 + 40 - 35 = 55 days. Reducing debtor days by 10 shortens it by 10 days; the other options shorten it by 5.",
      },
      {
        id: "final-q4",
        prompt: "A new customer wants a R150 000 custom order on 30-day terms. They have no credit history with you. What is the soundest approach?",
        options: [
          "Grant 30 days; refusing credit looks unprofessional",
          "Refuse to deal with them until they have traded with you for a year",
          "Ask for a credit application and references, and structure the order with a deposit and milestone payments",
          "Grant 60 days to win the business",
        ],
        correctIndex: 2,
        explanation: "Vetting plus a deposit and milestones protects you while still winning the work. A new customer should not receive R150 000 of unsecured credit.",
      },
      {
        id: "final-q5",
        prompt: "Your standard terms include '3% interest per month on overdue accounts', copied from another company's website. What is the main concern?",
        options: [
          "Charging interest or fees on late payment may bring parts of the National Credit Act into play, including limits on charges; have an attorney review the clause",
          "Interest clauses are not allowed on invoices",
          "SARS prohibits interest on trade debts",
          "There is no concern",
        ],
        correctIndex: 0,
        explanation: "Late-payment interest can create an incidental credit agreement under the National Credit Act. Clauses copied from elsewhere may not suit your business or comply with the rules.",
      },
      {
        id: "final-q6",
        prompt: "A corporate customer's payment runs are on the 15th and last day of each month, for invoices approved five working days before. You complete a job on the 9th. What should you do?",
        options: [
          "Invoice at month-end with your other invoices",
          "Invoice on the 9th with the PO number and confirm it has reached accounts payable, aiming for approval before the cut-off for the 15th run",
          "Wait for the customer to ask for an invoice",
          "Invoice on the 16th to start the next cycle",
        ],
        correctIndex: 1,
        explanation: "Invoicing the same day with correct references and confirming receipt gives the best chance of making the next payment run.",
      },
      {
        id: "final-q7",
        prompt: "A customer is 10 days overdue on a R40 000 invoice. Which action best fits a sound collections ladder at this point?",
        options: [
          "Hand the account to an attorney for summons",
          "Write off the debt",
          "Wait until 60 days before doing anything",
          "Phone the person who processes payments, get a specific payment date and amount, and confirm it in writing",
        ],
        correctIndex: 3,
        explanation: "Around day 7 to 14, a phone call to the payments contact resolves most overdue accounts. Legal steps come much later.",
      },
      {
        id: "final-q8",
        prompt: "A (Pty) Ltd is owed R22 000 by another company that has ignored all reminders and a final notice. What is generally the right next step?",
        options: [
          "Claim in the Small Claims Court, as the amount is under the limit",
          "Ask the owner to claim in their personal name in the Small Claims Court",
          "Send a formal letter of demand, often through an attorney, before considering Magistrates' Court action",
          "Keep sending reminders indefinitely",
        ],
        correctIndex: 2,
        explanation: "Companies cannot institute claims in the Small Claims Court, and the debt belongs to the company, not the owner. A letter of demand is the usual next step.",
      },
      {
        id: "final-q9",
        prompt: "An invoice for work done was due 34 months ago. The customer has never acknowledged the debt and nothing has been served. Why is this urgent?",
        options: [
          "Most ordinary debts prescribe three years after they are due, unless prescription is interrupted",
          "SARS will tax the debt as income next year",
          "The debt will automatically be paid after three years",
          "It is not urgent; debts never expire",
        ],
        correctIndex: 0,
        explanation: "Under the Prescription Act, most ordinary debts become unenforceable after three years. An acknowledgement of debt or serving court process interrupts prescription.",
      },
      {
        id: "final-q10",
        prompt: "A long-standing customer is 45 days overdue, has missed a promised payment date and wants another order on credit. What does a sound credit policy require?",
        options: [
          "Accept the order to protect the relationship",
          "Accept the order but at a higher price",
          "Report them to the police",
          "Put the account on stop: new work only on cash terms until the arrears are settled or a written plan is in place",
        ],
        correctIndex: 3,
        explanation: "A missed promise and serious arrears are clear triggers to stop credit. A written payment plan and cash terms for new work protect both sides.",
      },
      {
        id: "final-q11",
        prompt: "A supplier offers 2% discount for payment in 7 days instead of 30. The business has spare cash earning little interest. What should it generally do?",
        options: [
          "Ignore the offer; credit is always better",
          "Take the discount, because 2% for 23 days is a far higher annualised return than its spare cash earns",
          "Take the discount and also pay other suppliers late",
          "Ask for 60 days instead",
        ],
        correctIndex: 1,
        explanation: "Saving 2% for paying 23 days earlier is equivalent to a very high annual return. With spare cash, it is usually worth taking.",
      },
      {
        id: "final-q12",
        prompt: "A large customer worth 25% of your sales moves all suppliers from 30 to 90 days. What is the best first step?",
        options: [
          "Refuse and lose the customer",
          "Accept and say nothing",
          "Calculate the cash impact, then negotiate options such as small-supplier terms, milestone billing, early payment discounts or pricing for the longer terms",
          "Stop paying your own suppliers to compensate",
        ],
        correctIndex: 2,
        explanation: "Knowing the cash cost lets you negotiate on facts. There are usually options between accepting and refusing.",
      },
    ],
  },
};

export default course;
