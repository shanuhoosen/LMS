import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * - SARS general record retention period: five years from the date the relevant return was
 *   submitted (or from the end of the tax period where no return is required), longer while an
 *   audit, objection or appeal is open. Source: Tax Administration Act 28 of 2011, s29;
 *   https://www.sars.gov.za/businesses-and-employers/record-keeping/ (VERIFIED 2026-11-30)
 * - Records may be kept electronically if they meet SARS's electronic record-keeping public notice.
 *   Source: https://www.sars.gov.za/businesses-and-employers/record-keeping/ (VERIFIED 2026-11-30)
 * - Companies Act: company accounting records kept for the current year plus the previous seven
 *   completed financial years; other company records seven years. Source: Companies Act 71 of 2008,
 *   s24; https://www.acts.co.za/companies-act-2008/24_form_and_standards_for_company_records
 *   (VERIFIED 2026-11-30, via acts.co.za; section amended by Companies Amendment Act 16 of 2024,
 *   reviewer to confirm consolidated text)
 * - Standard VAT rate 15%. Source: https://www.sars.gov.za/tax-rates/value-added-tax/ (VERIFIED 2026-11-30)
 * - Compulsory VAT registration threshold R2.3 million of taxable supplies in 12 months, effective
 *   1 April 2026 (previously R1 million); voluntary threshold R120 000. Source:
 *   https://www.sars.gov.za/tax-rates/value-added-tax/ and
 *   https://www.sars.gov.za/faq/what-is-the-new-threshold-for-vat-registration/ (VERIFIED 2026-11-30;
 *   SARS notes the change is subject to the legislative process)
 * - Anyone preparing tax returns for others must be a registered tax practitioner with SARS via a
 *   recognised controlling body (Tax Administration Act s240). UNVERIFIED this session (well established;
 *   reviewer to confirm wording against sars.gov.za).
 * - VAT-registered businesses generally need a valid tax invoice to claim input tax; invoice content
 *   requirements described qualitatively only. UNVERIFIED detail (concept well established).
 * - Software options named neutrally (Xero, Sage Business Cloud Accounting, QuickBooks Online,
 *   Zoho Books): availability in SA not a volatile fact, no prices or features stated per product.
 *
 * Running case: Sunbird Bakehouse (Pty) Ltd, a fictional Pietermaritzburg bakery owned by
 * Nomsa Zungu. Supplies cafes (wholesale), office catering trays and a small retail counter.
 * Financial year ends 28 February. Revenue FY2026 about R2.95 million excl. VAT, so VAT registered.
 * Part-time bookkeeper: Priya. External accountant: Sipho.
 *
 * October 2025 bank reconciliation (reconciles):
 *   Bank statement 31 Oct: R84 550 + deposit in transit R6 200 - unpresented payment R12 400 = R78 350
 *   Cash book before rec: R79 885 - bank charges R685 - card fees R1 450 + interest R60
 *     + transposition error corrected (R4 820 recorded, R4 280 actual) R540 = R78 350
 * October 2025 sales (excl. VAT): cafes R140 000 + catering R70 000 + retail R40 000 = R250 000
 */

const course: CourseContent = {
  slug: "bookkeeping-for-owners",
  description: `Most small business owners do not fail because they cannot bake, build, design or sell. They get into trouble because they cannot see what is happening in their own business until it is too late: a VAT bill they did not expect, a funder who asks for management accounts they do not have, or a year-end where the accountant spends weeks (and your money) piecing together a shoebox of slips. Clean books are the cure. They are not glamorous, but they are the foundation for paying the right tax, raising money and making decisions on facts rather than feelings.

**Bookkeeping for Owners** is a practical course for founders who either keep their own books or oversee someone who does. We follow Nomsa Zungu, owner of the fictional Sunbird Bakehouse in Pietermaritzburg, as she turns a messy set of records into a routine she can run in a couple of hours a week. You will set up a simple chart of accounts, record income and expenses properly, keep the right source documents for the right length of time, and reconcile your bank account every month, line by line.

You will also learn how to choose cloud accounting software without being sold to, build a weekly and monthly bookkeeping rhythm, and work with your accountant so that you get real value from the fees you pay. No prior accounting knowledge is needed. By the end, your books will stop being a source of dread and become the dashboard you use to run the business.`,
  outcomes: [
    "Explain why clean books matter for tax compliance, funding applications and day-to-day decisions",
    "Set up a simple chart of accounts that fits your business and your accountant's needs",
    "Record income and expenses correctly, supported by the right source documents",
    "Keep records for the periods required by SARS and the Companies Act, in paper or electronic form",
    "Complete a monthly bank reconciliation and investigate the differences it reveals",
    "Choose cloud accounting software based on the features your business actually needs",
    "Run a weekly and monthly bookkeeping routine and hand your accountant a clean, complete file",
  ],
  audience: [
    "Owners of small and micro businesses who keep their own books or plan to start",
    "Founders who employ a part-time bookkeeper and want to oversee the work with confidence",
    "Side-hustlers whose business has grown to the point where a spreadsheet and a bank app are no longer enough",
    "Professionals planning to start a business who want to set it up properly from day one",
  ],
  modules: [
    //  MODULE 1 
    {
      id: "m1-foundations",
      title: "Why Clean Books Matter",
      summary:
        "Bookkeeping is the daily discipline of recording what the business earns, spends, owns and owes. This module explains why it matters for tax, funding and decisions, introduces the Sunbird Bakehouse case, and shows you how to set up a chart of accounts that works.",
      lessons: [
        {
          id: "m1-why-clean-books",
          title: "Why clean books matter: tax, funding and decisions",
          minutes: 12,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General education, not tax or legal advice",
              md: `This course explains bookkeeping principles and South African record-keeping rules in general terms. Tax and company law change, and your situation may have features this course does not cover. For decisions about your own tax position, VAT, company records or legal obligations, consult a registered tax practitioner, a professional accountant or an attorney. Figures quoted are correct at the time of writing (2026); always check the current position on sars.gov.za or cipc.co.za.`,
            },
            {
              type: "text",
              md: `**Bookkeeping** is the recording of every financial transaction in your business: each sale, each purchase, each loan repayment, each salary. **Accounting** is what happens next: turning those records into financial statements, tax returns and insights. Your accountant usually does the accounting. The bookkeeping is yours, whether you do it yourself or pay someone and check their work.

Clean books do three jobs for an owner.

1. **They keep you compliant.** SARS expects you to keep records that support every figure in your income tax, provisional tax, VAT and payroll returns. If you are audited and cannot produce an invoice or a slip, SARS can disallow the expense or the VAT you claimed, and add penalties and interest.
2. **They make funding possible.** Banks, development finance institutions, grant programmes and investors all ask for financial statements and recent management accounts. A business that can produce last month's numbers within a week looks well run. One that needs six weeks and a forensic exercise does not.
3. **They let you make decisions on facts.** Which product line makes money? Is the new café account worth the delivery cost? Can you afford a second baker? Without reliable books, every answer is a guess.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Sunbird Bakehouse",
              md: `**Sunbird Bakehouse (Pty) Ltd** is a fictional bakery in Pietermaritzburg owned by **Nomsa Zungu**. It sells through three channels: bread and pastries supplied to **cafés** on 30-day account, **catering trays** for offices and events, and a small **retail counter** at the bakery. Its financial year ends on 28 February.

In the year to February 2026, Sunbird's revenue was about **R2.95 million** excluding VAT, so it is registered for VAT. Nomsa employs six people and a part-time bookkeeper, Priya, who comes in one morning a week. For the first three years Nomsa ran the finances from her banking app and a box of slips. Then her accountant, Sipho, sent a year-end bill that was almost double the quote, because he had to rebuild the year from bank statements. That was the push she needed.`,
            },
            {
              type: "table",
              caption: "What messy books cost Sunbird in one year",
              headers: ["Problem", "What happened", "Cost"],
              rows: [
                ["Missing supplier invoices", "VAT input tax could not be claimed on purchases without valid tax invoices", "Lost VAT claims plus time chasing suppliers"],
                ["No monthly reconciliation", "A café paid twice and nobody noticed; a supplier was also paid twice", "Cash tied up for months"],
                ["Year-end rebuild", "Accountant reconstructed the year from bank statements", "Extra fees well above the original quote"],
                ["No management accounts", "A bank declined an equipment finance application pending current figures", "A new oven delayed by three months"],
              ],
            },
            {
              type: "scenario",
              title: "Where should Nomsa start?",
              situation: `Nomsa has decided to fix her books. She has limited time: the bakery opens at 5am. Priya suggests three options for the first month. Nomsa can only realistically do one well.`,
              question: "Which first step will give Nomsa the most value?",
              options: [
                {
                  text: "Buy accounting software immediately and start capturing this month's transactions properly, then tidy up the past with Sipho.",
                  quality: "best",
                  feedback:
                    "Stopping the mess from growing is the priority. Starting clean from a clear date, with a proper system, means every new month adds reliable data. The historical clean-up can then be scoped with the accountant, who may only need summarised figures for older periods.",
                },
                {
                  text: "Spend the month going back through three years of slips to recapture everything in detail.",
                  quality: "poor",
                  feedback:
                    "This is exhausting and, while she does it, the current month is going unrecorded. Most of the historical detail has limited decision value; the accountant needs what is required for tax and the financial statements, not every slip recaptured by the owner.",
                },
                {
                  text: "Wait until year-end and hand everything to Sipho, since he will have to sort it out anyway.",
                  quality: "ok",
                  feedback:
                    "This keeps her compliant eventually, but it repeats last year's expensive rebuild and leaves her without monthly numbers to run the business or support a finance application.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bk-why-books-cost",
              prompt: "Think about the last time you needed a financial figure about your business and could not get it quickly. What did it cost you in time, money or a missed opportunity?",
            },
            {
              type: "takeaways",
              items: [
                "Bookkeeping records every transaction; accounting turns those records into statements and returns.",
                "Clean books keep you compliant, make funding possible and let you decide on facts.",
                "SARS can disallow expenses and VAT you cannot support with records.",
                "Start clean from a clear date rather than trying to recapture years of history yourself.",
              ],
            },
          ],
        },
        {
          id: "m1-chart-of-accounts",
          title: "A simple chart of accounts",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A **chart of accounts** is the list of categories you use to sort every transaction. Think of it as the labelled drawers in a filing cabinet. Every rand that comes in or goes out lands in exactly one drawer, and at month-end you can open each drawer and see the total.

Accounting software comes with a default chart, usually far longer than a small business needs. The trick is to keep it **short enough to use consistently** and **detailed enough to answer your questions**. If you cannot decide which of two accounts a transaction belongs in, you have too many. If you cannot tell how much you spent on delivery fuel, you have too few.

Every chart has five families, which follow the accounting equation you may have met in **Reading the Numbers**:

- **Income** (revenue): money earned from customers.
- **Cost of sales**: the direct cost of what you sold, such as ingredients and packaging.
- **Expenses** (overheads): the costs of running the business, such as rent, wages and electricity.
- **Assets**: what the business owns, such as the bank balance, equipment and money owed by customers.
- **Liabilities and equity**: what the business owes (suppliers, SARS, loans) and what belongs to the owners.`,
            },
            {
              type: "table",
              caption: "Sunbird Bakehouse's trimmed chart of accounts (selected lines)",
              headers: ["Code", "Account", "Family", "Why Nomsa wants it separate"],
              rows: [
                ["1000", "Sales: cafés (wholesale)", "Income", "Her biggest channel, on credit terms"],
                ["1010", "Sales: catering", "Income", "Higher margin, lumpy demand"],
                ["1020", "Sales: retail counter", "Income", "Cash and card, daily"],
                ["2000", "Ingredients", "Cost of sales", "Tracks food cost as a percentage of sales"],
                ["2010", "Packaging", "Cost of sales", "Rose sharply when catering grew"],
                ["3000", "Wages and salaries", "Expense", "Largest overhead"],
                ["3100", "Rent", "Expense", "Fixed monthly cost"],
                ["3200", "Electricity and gas", "Expense", "Ovens make this material"],
                ["3300", "Vehicle and delivery fuel", "Expense", "Tests whether far-off café accounts pay"],
                ["3400", "Bank and card fees", "Expense", "Often forgotten until reconciled"],
                ["5000", "Bank: business current account", "Asset", "Reconciled monthly"],
                ["5100", "Trade debtors", "Asset", "Cafés owe her money"],
                ["5200", "Equipment", "Asset", "Ovens, mixers, delivery van"],
                ["6000", "Trade creditors", "Liability", "What she owes suppliers"],
                ["6100", "VAT control", "Liability", "Output VAT less input VAT due to SARS"],
                ["6200", "Shareholder loan: N. Zungu", "Liability", "Money between Nomsa and the company"],
              ],
            },
            {
              type: "framework",
              title: "Four rules for a chart you will actually use",
              steps: [
                {
                  name: "Split income the way you make decisions",
                  description:
                    "Separate income by channel or product line only where you will act on the difference. Sunbird splits three channels because their margins and payment terms differ.",
                },
                {
                  name: "Separate direct costs from overheads",
                  description:
                    "Direct costs rise and fall with sales; overheads do not. Keeping them apart lets you see gross margin, the single most useful number for a product business.",
                },
                {
                  name: "Avoid a big 'sundry' account",
                  description:
                    "A sundry or general expenses account is useful for genuinely small, one-off items. If it grows above a few percent of expenses, split it, because you have lost visibility.",
                },
                {
                  name: "Agree the chart with your accountant",
                  description:
                    "Your accountant maps your accounts to the financial statements and tax return. Ask them to review your chart once, at the start. It saves reclassification work (and fees) at year-end.",
                },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Use tracking categories instead of more accounts",
              md: `Most cloud accounting packages let you tag transactions with a **tracking category** or **project** (for example, "Wedding season" or "Hilton Road café cluster") without adding new accounts. This keeps the chart short while letting you slice the numbers when you need to.`,
            },
            {
              type: "scenario",
              title: "The new delivery van",
              situation: `Sunbird buys a second-hand delivery van for R180 000 (excluding VAT) in November. Priya captures it as "Vehicle and delivery fuel", an expense account. The November income statement now shows a large loss. Nomsa is alarmed.`,
              question: "What is the correct way to treat the van?",
              options: [
                {
                  text: "Leave it as an expense; it is a vehicle cost and the account name matches.",
                  quality: "poor",
                  feedback:
                    "A van that will be used for several years is an asset, not a monthly expense. Treating it as an expense distorts November's profit and understates what the business owns.",
                },
                {
                  text: "Record it in the Equipment (or a separate Vehicles) asset account. The accountant will work out depreciation and any tax allowances at year-end.",
                  quality: "best",
                  feedback:
                    "Correct. Capital items that last beyond a year belong on the balance sheet. The cost is spread over the van's useful life through depreciation, and the tax treatment follows its own rules, which your accountant will apply.",
                },
                {
                  text: "Split it over 12 months as an expense so the monthly figures look smoother.",
                  quality: "ok",
                  feedback:
                    "The instinct to spread the cost is right, but this is the wrong mechanism and the wrong period. A van lasts longer than a year. Capitalise it as an asset and let depreciation spread the cost properly.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A chart of accounts is the set of categories every transaction is sorted into.",
                "Keep it short enough to use consistently and detailed enough to answer your real questions.",
                "Separate income by channel and keep direct costs apart from overheads.",
                "Items that last more than a year are assets, not expenses.",
                "Have your accountant review the chart once at the start.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bk-q1-1",
          prompt: "A guesthouse owner wants to know whether breakfast service is worth offering. What change to her chart of accounts would help most?",
          options: [
            "Add a large 'sundry expenses' account to catch everything unusual",
            "Separate breakfast income and breakfast food costs from room income and other costs",
            "Merge all income into one account to keep the chart simple",
            "Record breakfast costs as assets because the food is used later",
          ],
          correctIndex: 1,
          explanation:
            "Splitting income and direct costs by the line you want to evaluate lets you see that line's margin. A sundry account hides information, merging income removes it, and food is a cost of sales, not an asset.",
        },
        {
          id: "bk-q1-2",
          prompt: "Which reason for keeping clean books is MOST directly about SARS?",
          options: [
            "Being able to compare café and catering margins",
            "Producing management accounts for an equipment finance application",
            "Seeing whether a new product line is profitable",
            "Being able to support expenses and VAT claimed if you are audited",
          ],
          correctIndex: 3,
          explanation:
            "SARS can disallow expenses and input VAT you cannot support with records. The other options are valid reasons too, but they relate to decisions and funding rather than tax compliance.",
        },
        {
          id: "bk-q1-3",
          prompt: "A plumber buys a R12 000 pipe-threading machine expected to last five years. How should it be recorded in the books?",
          options: [
            "As an asset in the equipment account",
            "As cost of sales in the month of purchase",
            "As a liability, because it was bought on credit",
            "As owner's drawings",
          ],
          correctIndex: 0,
          explanation:
            "Equipment that lasts longer than a year is an asset. Its cost is spread over its useful life through depreciation. How it was paid for is a separate question from what it is.",
        },
        {
          id: "bk-q1-4",
          prompt: "An owner has just decided to clean up three years of messy records. What is the most sensible first move?",
          options: [
            "Personally recapture every historical slip before touching the current month",
            "Do nothing until the accountant raises it at year-end",
            "Start recording the current period properly from a clear date, then agree the historical clean-up scope with the accountant",
            "Close the business bank account and open a new one",
          ],
          correctIndex: 2,
          explanation:
            "Stopping the mess from growing comes first. Historical periods often only need what is required for tax and the statements, which the accountant can scope.",
        },
      ],
    },
    //  MODULE 2 
    {
      id: "m2-recording",
      title: "Recording Income, Expenses and Records",
      summary:
        "Every entry in your books should be backed by a document. This module covers recording sales and purchases correctly, telling a bill from a payment, and keeping source documents for as long as the law requires.",
      lessons: [
        {
          id: "m2-recording-income",
          title: "Recording income properly",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Income arrives in different ways, and each needs a slightly different treatment. The goal is always the same: every sale is recorded **once**, in the **right period**, in the **right income account**, with **VAT separated** if you are registered.

Sunbird has three income streams, and they illustrate the three patterns most small businesses face.

**1. Credit sales (cafés).** Sunbird delivers daily and invoices each café weekly on 30-day terms. The sale is recorded when the invoice is raised, which creates a **debtor** (money owed to Sunbird). When the café pays, the payment is matched to the invoice and the debtor is cleared. This is called **invoice-based** or accrual recording, and it shows you who owes what.

**2. Deposits and once-off orders (catering).** Catering clients pay a 50% deposit when they book and the balance on delivery. The deposit is money received for something not yet delivered. Your accountant may want it treated as a liability (income received in advance) until the event happens. At minimum, issue the final invoice for the full amount and allocate both payments to it.

**3. Cash and card sales (retail counter).** Hundreds of small sales a day cannot be invoiced one by one. Instead, record **one daily summary** from the till or point-of-sale system: total sales, split by cash and card. Card settlements arrive in the bank a day or two later, usually **net of fees**, which is why you will meet card fees again at reconciliation time.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Sunbird's October sales",
              md: `In October 2025, Sunbird's income (excluding VAT) was:

- Cafés: **R140 000** (invoiced weekly to 14 accounts)
- Catering: **R70 000** (28 orders)
- Retail counter: **R40 000** (daily till summaries)
- **Total: R250 000**

Because Sunbird is VAT registered, the customers were charged R250 000 plus 15% VAT, or R287 500. Only R250 000 is Sunbird's revenue. The R37 500 output VAT belongs to SARS and sits in the VAT control account until it is paid over (less the input VAT Sunbird paid on its own purchases).`,
            },
            {
              type: "framework",
              title: "A good sales invoice, every time",
              intro: "Whatever system you use, every invoice should be consistent. If you are VAT registered, SARS sets out what a valid tax invoice must contain; your software's VAT invoice template is designed to meet it, but check with your accountant.",
              steps: [
                { name: "Unique, sequential number", description: "Never reuse or skip numbers. Gaps invite questions from auditors and make it hard to prove completeness." },
                { name: "Date and clear description", description: "What was supplied, how many, at what price. 'Goods as per order' helps no one six months later." },
                { name: "Customer details", description: "Name and, for VAT invoices above certain values, the customer's details as SARS requires." },
                { name: "VAT shown separately", description: "If you are registered, show your VAT number, the VAT amount and the VAT-inclusive total." },
                { name: "Payment terms and banking details", description: "State the due date and how to pay. Ask customers to use the invoice number as their payment reference." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "VAT registration thresholds change",
              md: `At the time of writing (2026), SARS's compulsory VAT registration threshold is **R2.3 million** of taxable supplies in a 12-month period, raised from R1 million with effect from 1 April 2026, and voluntary registration is possible from **R120 000**. Check the current figures on sars.gov.za and take advice before registering or deregistering. The **SA Tax for Small Business** course covers VAT in depth.`,
            },
            {
              type: "scenario",
              title: "The café that pays in lump sums",
              situation: `One of Sunbird's café customers, a busy coffee shop, pays a round R20 000 every few weeks with the reference "Bakery". Its outstanding invoices total R23 450 across five invoices. Priya has been recording each payment as "Sales: cafés" when it arrives.`,
              question: "What is the right fix?",
              options: [
                {
                  text: "Keep recording payments as sales; the total is what matters.",
                  quality: "poor",
                  feedback:
                    "This double-counts income: the invoices already recorded the sale, and recording the payment as a new sale counts it again. It also means the debtor balance never clears, so Nomsa cannot see who owes what.",
                },
                {
                  text: "Allocate each payment against the oldest invoices first, send the café a monthly statement, and ask them to quote invoice numbers in future.",
                  quality: "best",
                  feedback:
                    "Payments clear debtors; they are not new sales. Allocating to the oldest invoices is standard practice, a statement shows the café exactly what remains open, and better references make future matching quick.",
                },
                {
                  text: "Stop invoicing this café and just record its payments as cash sales.",
                  quality: "ok",
                  feedback:
                    "This avoids double-counting but loses control. Without invoices, Nomsa has no record of what was delivered or what is owed, and the café has no valid tax invoices to claim its input VAT.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Record each sale once, in the right period and income account, with VAT separated.",
                "Credit sales create debtors; customer payments clear them and are not new income.",
                "Record cash and card sales as a daily summary from the till.",
                "Use unique, sequential invoice numbers and ask customers to quote them when paying.",
              ],
            },
          ],
        },
        {
          id: "m2-recording-expenses",
          title: "Recording expenses: bills, payments and categories",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Expenses mirror income. A supplier's invoice (a **bill**) creates a **creditor**: money you owe. Paying the bill clears the creditor. Recording both separately, rather than only the payment, tells you what you owe at any moment and stops you paying the same invoice twice.

For small, immediate purchases (a till slip at the hardware store, a parking ticket), you can record the expense and the payment in one step, often called a **spend money** or direct expense entry. The supporting document is still essential.

When you record an expense, you make three decisions:

1. **Which account?** Use your chart of accounts. If the same supplier sells you different things (a wholesaler that supplies both flour and cleaning materials), split the bill across accounts.
2. **Which period?** The expense belongs to the period when you received the goods or service, which may not be when you pay.
3. **VAT?** If you are registered and you hold a valid tax invoice from a VAT-registered supplier, the VAT portion may be claimable as input tax. If you do not hold a valid tax invoice, you generally cannot claim it, which is why missing invoices are expensive.`,
            },
            {
              type: "table",
              caption: "Where common Sunbird transactions belong",
              headers: ["Transaction", "Account", "Note"],
              rows: [
                ["Flour and butter from the wholesaler", "Ingredients (cost of sales)", "Bill on 30-day terms, creates a creditor"],
                ["Catering boxes and labels", "Packaging (cost of sales)", "Direct cost of catering orders"],
                ["Monthly rent", "Rent (expense)", "Recorded monthly even if paid quarterly"],
                ["Repairs to the oven door", "Repairs and maintenance (expense)", "Fixes existing equipment"],
                ["New spiral mixer", "Equipment (asset)", "Lasts several years"],
                ["Monthly loan repayment on the oven", "Split: loan account (liability) and interest (expense)", "Only the interest is an expense"],
                ["Nomsa's personal groceries paid by the business card", "Shareholder loan or drawings, never an expense", "See Module 4"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Loan repayments are not all expenses",
              md: `A loan repayment has two parts: **capital** (reducing what you owe) and **interest** (the cost of borrowing). Only the interest is an expense. If you record the whole repayment as an expense, your profit is understated and your loan balance never decreases in the books. Ask the lender for an annual statement showing the split, and give it to your accountant.`,
            },
            {
              type: "scenario",
              title: "The supplier's second request",
              situation: `Sunbird's packaging supplier emails a "reminder" for invoice 4471, R8 625 including VAT. Nomsa is about to pay it from her banking app. Priya mentions that she thinks it was paid last month, but she only records payments, not bills, so she is not sure.`,
              question: "What should Nomsa do, and what should change?",
              options: [
                {
                  text: "Pay it now to protect the supplier relationship; if it was a duplicate, the supplier will refund it.",
                  quality: "ok",
                  feedback:
                    "Paying on time matters, but paying without checking risks a duplicate. Refunds take time and are easily forgotten. A quick check of last month's bank statement would answer the question first.",
                },
                {
                  text: "Check the bank statement for the payment, ask the supplier for a statement of account, and from now on capture every bill when it arrives so that open invoices are visible.",
                  quality: "best",
                  feedback:
                    "Checking resolves today's question. Capturing bills on receipt fixes the underlying problem: the system then shows exactly which invoices are open, and a payment can only be matched to a bill once.",
                },
                {
                  text: "Ignore the reminder until the supplier phones, since reminders are often sent in error.",
                  quality: "poor",
                  feedback:
                    "Ignoring a creditor can damage your credit standing and supplier terms. If the invoice is genuinely unpaid, you are now late. Check, then act.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Capture supplier bills when they arrive; payments then clear them.",
                "Each expense needs the right account, the right period and the right VAT treatment.",
                "Without a valid tax invoice you generally cannot claim input VAT.",
                "Only the interest part of a loan repayment is an expense.",
              ],
            },
          ],
        },
        {
          id: "m2-source-documents",
          title: "Source documents and how long to keep them",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A **source document** is the original evidence of a transaction: the sales invoice, the supplier's tax invoice, the till slip, the bank statement, the payslip, the loan agreement, the lease. Your books are only as trustworthy as the documents behind them. If SARS, a funder or an auditor questions a figure, the source document is your answer.

The best habit is simple: **no entry without a document, and no document without an entry**. If you pay for something, get the slip or invoice. If you receive a slip, record it, and file it where you can find it again.`,
            },
            {
              type: "table",
              caption: "Key South African retention periods (at the time of writing, 2026)",
              headers: ["Rule", "What it covers", "Period"],
              rows: [
                ["Tax Administration Act, s29 (SARS)", "Records needed to support your tax returns, including invoices, slips, bank statements and payroll records", "Generally five years from the date the return was submitted (or from the end of the tax period if no return is required); longer while an audit, objection or appeal is open"],
                ["Companies Act, s24", "A company's accounting records", "The current financial year plus the previous seven completed financial years"],
                ["Companies Act, s24", "Other company records such as annual financial statements and minutes", "Seven years"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "The practical rule for a company",
              md: `Because the Companies Act period is longer than SARS's general period, a simple rule for a (Pty) Ltd is to **keep accounting records for at least seven completed years** and anything connected to an open SARS query until it is resolved. Sole proprietors are not bound by the Companies Act but must still meet SARS's requirements. Check the current rules on sars.gov.za and with your accountant, especially for records relating to assets you may sell later, which may need to be kept longer.`,
            },
            {
              type: "text",
              md: `**Paper or electronic?** SARS allows records to be kept electronically, provided they meet the requirements of its electronic record-keeping public notice: broadly, records must be complete, readable, kept in a way that prevents tampering, and accessible to SARS when requested. In practice, a good system looks like this:

- **Photograph or scan slips immediately.** Most cloud accounting packages let you snap a slip on your phone and attach it to the transaction. Till slips printed on thermal paper fade within months, so a paper-only archive can become blank paper.
- **Forward supplier emails to your software's inbox.** Many packages give you an email address that turns attached invoices into draft bills.
- **Keep a backup outside the software.** Export your data and documents periodically, so you are not dependent on one provider for seven years.
- **Name files consistently.** For example, 2025-10-14 Wholesaler INV4471.pdf.`,
            },
            {
              type: "scenario",
              title: "Clearing out the storeroom",
              situation: `Nomsa needs space in the bakery storeroom. It holds boxes of paper records going back to 2019, when Sunbird was registered as a company. Her niece offers to take them to the recycling depot. Sipho mentions that SARS has asked a question about the 2023 VAT returns, which is still open.`,
              question: "What should Nomsa do?",
              options: [
                {
                  text: "Recycle everything older than five years, since that is SARS's rule.",
                  quality: "poor",
                  feedback:
                    "Sunbird is a company, so the Companies Act requires accounting records to be kept for the current year plus seven completed years. And records connected to an open SARS query must be kept until it is resolved.",
                },
                {
                  text: "Scan the records she must keep into a properly backed-up, organised archive, keep the 2023 VAT records intact until the query closes, and only then dispose of paper she no longer needs to keep, after checking with Sipho.",
                  quality: "best",
                  feedback:
                    "This frees space while meeting both the Companies Act and SARS requirements, provided the electronic copies meet SARS's requirements. Checking with the accountant before destroying anything is cheap insurance.",
                },
                {
                  text: "Keep every piece of paper forever, just in case.",
                  quality: "ok",
                  feedback:
                    "Safe, but impractical, and thermal slips will fade anyway. A well-organised electronic archive with defined retention is safer and takes no storeroom space.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bk-document-habit",
              prompt: "Where do your slips and invoices currently end up? Describe the specific change you will make this week so that every document is captured within a day of the transaction.",
            },
            {
              type: "takeaways",
              items: [
                "No entry without a document, and no document without an entry.",
                "SARS generally requires records for five years from submission of the return, longer during disputes or audits.",
                "Companies must keep accounting records for the current year plus seven completed years.",
                "Electronic records are allowed if they meet SARS's requirements; scan thermal slips before they fade.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bk-q2-1",
          prompt: "A design studio invoices a client R46 000 including VAT. The client pays three weeks later. How many times should income be recorded?",
          options: [
            "Twice: once at invoice and once at payment",
            "Once, when the invoice is raised; the payment clears the debtor",
            "Once, when the payment arrives; invoices are only for the client",
            "Never; income is only recorded at year-end by the accountant",
          ],
          correctIndex: 1,
          explanation:
            "Under invoice-based recording, the sale is recorded when invoiced, creating a debtor. The payment is then allocated to the invoice. Recording both as income double-counts it.",
        },
        {
          id: "bk-q2-2",
          prompt: "A small (Pty) Ltd wants to know the minimum period it should keep its accounting records. Which answer best reflects the rules covered?",
          options: [
            "One year, until the annual financial statements are signed",
            "Three years from the end of the financial year",
            "Five years only, because SARS's rule is the only one that applies",
            "The current financial year plus the previous seven completed years, and longer for anything under an open SARS query",
          ],
          correctIndex: 3,
          explanation:
            "Companies are bound by the Companies Act as well as SARS. The Companies Act period is longer, and SARS requires records to be kept while an audit, objection or appeal is open.",
        },
        {
          id: "bk-q2-3",
          prompt: "A business makes a R6 500 monthly repayment on a vehicle loan, of which R1 900 is interest. How should the repayment be recorded?",
          options: [
            "R1 900 as interest expense and R4 600 as a reduction in the loan liability",
            "R6 500 as vehicle expenses",
            "R6 500 as a reduction in the loan liability",
            "R4 600 as interest expense and R1 900 as a reduction in the loan",
          ],
          correctIndex: 0,
          explanation:
            "Only the interest is an expense. The capital part reduces what the business owes. Recording the whole amount as an expense understates profit and leaves the loan balance overstated.",
        },
        {
          id: "bk-q2-4",
          prompt: "A VAT-registered caterer bought supplies but only has a card machine slip, not a tax invoice from the supplier. What is the likely bookkeeping consequence?",
          options: [
            "The expense cannot be recorded at all",
            "The supplier must pay the VAT back to the caterer",
            "The caterer will generally not be able to claim the input VAT until it obtains a valid tax invoice",
            "The purchase must be recorded as an asset",
          ],
          correctIndex: 2,
          explanation:
            "Claiming input VAT generally requires a valid tax invoice. The expense can still be recorded, but the VAT claim is at risk. This is why missing invoices are costly.",
        },
      ],
    },
    //  MODULE 3 
    {
      id: "m3-reconciling-tools",
      title: "Reconciling the Bank and Choosing Your Tools",
      summary:
        "The monthly bank reconciliation is the single most important bookkeeping control. This module walks through a full reconciliation for Sunbird, shows how to reconcile debtors, creditors and card settlements, and explains how to choose cloud accounting software.",
      lessons: [
        {
          id: "m3-bank-reconciliation",
          title: "The monthly bank reconciliation, step by step",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `A **bank reconciliation** compares the bank balance in your books with the balance on your bank statement, and explains every difference. When they agree, you know two things: every transaction in the bank has been recorded, and nothing has been recorded that did not happen. When they do not agree, you have found something worth knowing: an error, a missing entry, a duplicate payment or, occasionally, fraud.

Cloud accounting software makes most of this automatic. A **bank feed** pulls transactions from your bank daily, and you match each one to an invoice, bill or account. But understanding the logic still matters, because the software can only match what you tell it, and the month-end check is where problems surface.

Differences between the two balances usually fall into two groups:

- **Timing differences** (on one side, not yet on the other): a deposit you recorded on the 31st that clears on the 1st (a **deposit in transit**), or a payment you recorded that the bank has not yet processed (an **unpresented** or outstanding payment). These fix themselves next month.
- **Items not yet in your books**: bank charges, card fees, interest, debit orders you forgot, and errors. These need an entry in your books now.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Sunbird's October reconciliation",
              md: `On 31 October 2025, the bank statement shows **R84 550**. Sunbird's books show **R79 885**. Priya works through the differences:

**Timing differences (adjust the bank side):**
- Card settlement for 31 October sales, recorded in the books, arrives in the bank on 1 November: **+R6 200**
- Payment to the ingredients wholesaler, scheduled on 31 October and recorded, not yet processed by the bank: **-R12 400**

**Items on the statement not yet in the books (adjust the book side):**
- Monthly bank charges: **-R685**
- Card machine fees deducted by the acquirer: **-R1 450**
- Interest earned on the account: **+R60**
- A supplier payment of R4 280 was captured in the books as R4 820, a transposition error: **+R540**`,
            },
            {
              type: "table",
              caption: "Sunbird Bakehouse: bank reconciliation at 31 October 2025",
              headers: ["Bank side", "R", "Book side", "R"],
              rows: [
                ["Balance per bank statement", "84 550", "Balance per books (before adjustments)", "79 885"],
                ["Add: deposit in transit", "6 200", "Less: bank charges", "(685)"],
                ["Less: unpresented payment", "(12 400)", "Less: card machine fees", "(1 450)"],
                ["", "", "Add: interest received", "60"],
                ["", "", "Add: correction of transposition error", "540"],
                ["Adjusted bank balance", "78 350", "Corrected book balance", "78 350"],
              ],
            },
            {
              type: "framework",
              title: "The five-step monthly reconciliation",
              steps: [
                { name: "1. Get the statement", description: "Download the official month-end statement, not just the app's running balance, so that you have a fixed closing figure." },
                { name: "2. Match everything", description: "Every line on the statement should be matched to an entry in your books. Unmatched statement lines are usually charges, fees, debit orders or receipts you have not recorded." },
                { name: "3. Record what is missing", description: "Capture bank charges, fees, interest and any forgotten debit orders, each with its supporting document (the statement itself for bank charges)." },
                { name: "4. List timing differences", description: "Note deposits in transit and unpresented payments. Check next month that they actually cleared; one that never clears is a warning sign." },
                { name: "5. Investigate any remaining difference", description: "If the balances still differ, look for transposition errors, duplicates and items in the wrong month. Never post a 'balancing figure' to make it agree." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "The divide-by-nine trick",
              md: `If an unexplained difference is exactly divisible by 9, suspect a **transposition**: two digits swapped. Sunbird's error was R4 820 recorded as against R4 280 actual: a difference of R540, and 540 ÷ 9 = 60. It is not proof, but it tells you where to look first.`,
            },
            {
              type: "scenario",
              title: "The cheque that never cleared",
              situation: `Reviewing November, Priya notices that a R3 900 payment to a cleaning contractor has been listed as "unpresented" for four months running. The contractor has not complained. Priya suggests leaving it on the list since it does no harm.`,
              question: "What should Nomsa do?",
              options: [
                {
                  text: "Leave it; timing differences sort themselves out eventually.",
                  quality: "poor",
                  feedback:
                    "A genuine timing difference clears within days. One that has sat for four months is not timing; it is something wrong, such as a payment that was never actually made, a duplicate capture or a lost payment. Leaving it hides the problem.",
                },
                {
                  text: "Investigate: check whether the payment was actually made, confirm with the contractor's statement, and then either make the payment or reverse the entry.",
                  quality: "best",
                  feedback:
                    "Old reconciling items must be resolved. If the payment was never sent, Sunbird owes the money and its books overstate what it spent. If it was a duplicate entry, reverse it. Either way, the reconciliation becomes trustworthy again.",
                },
                {
                  text: "Write the R3 900 off to sundry expenses to clean up the reconciliation.",
                  quality: "ok",
                  feedback:
                    "This tidies the list but may be wrong: if the contractor was never paid, Sunbird still owes the money. Investigate before posting anything.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A bank reconciliation explains every difference between your books and the bank statement.",
                "Timing differences clear themselves; charges, fees, interest and errors need entries in your books.",
                "Never post a balancing figure; find the cause.",
                "Old reconciling items are warning signs and must be investigated.",
              ],
            },
          ],
        },
        {
          id: "m3-beyond-the-bank",
          title: "Beyond the bank: debtors, creditors and card settlements",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `The bank reconciliation proves your cash figure. But some of your most important numbers are not cash at all: what customers owe you, what you owe suppliers, and what your card acquirer is holding for you. Each deserves a quick monthly check.

**Debtors (accounts receivable).** Run an **aged debtors report** at month-end. It lists every customer balance split into current, 30, 60 and 90+ days. The total should equal the debtors account on your balance sheet. Look for old items, credit balances (a customer who overpaid or paid twice) and unallocated payments. These are the points where money goes missing or is quietly forgotten.

**Creditors (accounts payable).** Many suppliers send a monthly **statement**. Compare it to your aged creditors report for that supplier. Differences usually mean an invoice you have not captured, a payment the supplier has not allocated, or a credit note you never received.

**Card settlements.** Your point-of-sale system records gross card sales. The bank receives settlements net of fees, a day or two later. Reconcile the two weekly so that you can see the fees clearly and catch missing settlements.`,
            },
            {
              type: "table",
              caption: "Sunbird's aged debtors at 31 October 2025 (summary)",
              headers: ["Customer group", "Current", "31 to 60 days", "61 to 90 days", "90+ days", "Total"],
              rows: [
                ["13 cafés on time", "R118 400", "R0", "R0", "R0", "R118 400"],
                ["Café A (lump-sum payer)", "R13 200", "R10 250", "R0", "R0", "R23 450"],
                ["Café B (closed in August)", "R0", "R0", "R0", "R9 800", "R9 800"],
                ["Total", "R131 600", "R10 250", "R0", "R9 800", "R151 650"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "What the aged report tells Nomsa",
              md: `Almost R10 000 is owed by a café that closed in August. Every month this sits in the books, Sunbird's profit and assets look better than they are. Nomsa should pursue it (a letter of demand, or a claim in the Small Claims Court for amounts within its limit) and, if it is truly lost, ask Sipho about writing it off as a bad debt. The **Getting Paid: Working Capital** course covers collections in depth.`,
            },
            {
              type: "scenario",
              title: "The supplier statement that does not match",
              situation: `Sunbird's packaging supplier's October statement shows R31 270 owing. Sunbird's books show R22 645 owing to that supplier. The difference is R8 625.`,
              question: "What is the most likely explanation, and the right first step?",
              options: [
                {
                  text: "The supplier's statement is wrong; ignore it and pay what the books show.",
                  quality: "poor",
                  feedback:
                    "Suppliers do make errors, but assuming so without checking risks underpaying and damaging the relationship, or missing an invoice you genuinely owe.",
                },
                {
                  text: "Pay the supplier's figure, since they know what they invoiced.",
                  quality: "ok",
                  feedback:
                    "Paying the statement blindly could mean paying for an invoice you already paid, or for goods never received. Find the cause of the difference first.",
                },
                {
                  text: "Compare invoice by invoice. A difference equal to a single invoice amount suggests an invoice missing from Sunbird's books (or a payment the supplier has not allocated). Find it, then correct whichever side is wrong.",
                  quality: "best",
                  feedback:
                    "A difference that matches one document exactly usually points straight to it. Here, R8 625 matches invoice 4471 from Module 2: either Sunbird never captured it, or it paid and the supplier has not allocated the payment. Matching line by line resolves it quickly.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Check the aged debtors report monthly for old balances, credits and unallocated payments.",
                "Reconcile major suppliers' statements to your creditors report.",
                "Reconcile card sales to net settlements weekly to see fees and catch missing payments.",
                "A difference equal to one document amount usually points straight to that document.",
              ],
            },
          ],
        },
        {
          id: "m3-choosing-software",
          title: "Choosing cloud accounting software",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `For most small businesses, the question is no longer whether to use accounting software but which kind. A spreadsheet can work for a very simple side-hustle, but it cannot pull bank feeds, produce VAT reports or keep an audit trail of who changed what. Once you have more than a handful of transactions a week, cloud software usually pays for itself in time saved and fees avoided.

**Cloud accounting software** runs in your browser and on your phone. Your data lives on the provider's servers, you pay a monthly subscription, and your accountant can log in directly rather than waiting for you to email files. Options commonly used by South African small businesses include Xero, Sage Business Cloud Accounting, QuickBooks Online and Zoho Books, among others. This course does not recommend any one of them: the right choice depends on your business, and your accountant's familiarity matters a great deal.`,
            },
            {
              type: "table",
              caption: "Features to compare, and why they matter",
              headers: ["Feature", "What to check", "Why it matters"],
              rows: [
                ["Bank feeds", "Does it connect reliably to your bank? Some feeds are direct, some via third parties", "Manual statement imports are slow and error-prone"],
                ["South African VAT", "Does it produce the figures you need for your VAT return in the format your accountant uses?", "VAT errors are expensive"],
                ["Invoicing and quotes", "Branded invoices, recurring invoices, online payment links, statements", "Faster invoicing means faster payment"],
                ["Bills and document capture", "Phone slip capture, email-in invoices", "Keeps source documents attached to entries"],
                ["Payroll", "Built-in, add-on or separate payroll provider?", "Payroll has its own SARS and UIF obligations"],
                ["Inventory", "Simple stock tracking or none?", "Only matters if stock is material to you"],
                ["Users and permissions", "Can you give the bookkeeper and accountant separate access?", "Control and audit trail"],
                ["Data export", "Can you export your data and documents easily?", "You must keep records for years; do not be locked in"],
                ["Local support", "Support hours, local partners, training", "Help when something breaks at month-end"],
              ],
            },
            {
              type: "framework",
              title: "A neutral way to choose",
              steps: [
                { name: "List your must-haves", description: "Write down the five or six features you genuinely need now (for Sunbird: bank feed with her bank, VAT, recurring café invoices, slip capture, accountant access)." },
                { name: "Ask your accountant", description: "Many accounting firms work mainly in one or two packages. Choosing one they know well saves you fees and frustration." },
                { name: "Trial two options", description: "Most providers offer a free trial. Capture a real week of transactions in each, including a bank feed and an invoice." },
                { name: "Check the full cost", description: "Compare the plan you actually need, plus add-ons such as payroll or extra users, not the entry-level headline price." },
                { name: "Plan the switch date", description: "Start at the beginning of a month (ideally a VAT period or financial year) with opening balances agreed with your accountant." },
              ],
            },
            {
              type: "scenario",
              title: "The salesperson's offer",
              situation: `At a small business expo, a software salesperson offers Nomsa a heavily discounted first year on a package with inventory management, multi-currency, project costing and a built-in point-of-sale system. Sipho's firm does not use that package. Sunbird does not import or export anything.`,
              question: "How should Nomsa evaluate the offer?",
              options: [
                {
                  text: "Take it: more features for less money is always better value.",
                  quality: "poor",
                  feedback:
                    "Features she does not need add complexity, and the discount ends after a year. If her accountant does not use the package, she may pay more in accounting fees than she saves.",
                },
                {
                  text: "Compare it against her must-have list and her accountant's preferred packages, trial it alongside one other option, and price the plan she would need in year two.",
                  quality: "best",
                  feedback:
                    "This keeps the decision anchored to her needs and total cost. The discount may still make it the best choice, but only if it passes the same test as the alternatives.",
                },
                {
                  text: "Refuse; she should only ever use whatever her accountant uses.",
                  quality: "ok",
                  feedback:
                    "The accountant's familiarity is an important factor, but not the only one. If another package fits Sunbird much better, it is worth discussing with Sipho rather than ruling out.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Cloud accounting software saves time through bank feeds, invoicing, VAT reports and accountant access.",
                "Choose by your must-have features, not by the longest feature list.",
                "Your accountant's familiarity with a package can save significant fees.",
                "Trial before you commit, compare the true ongoing cost and make sure you can export your data.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bk-q3-1",
          prompt: "A shop's bank statement shows R52 300 at month-end. Its books show R52 050. There is a R2 500 deposit in transit and R3 800 of payments recorded but not yet processed by the bank. Bank charges of R1 050 are on the statement but not yet in the books. What is the reconciled (corrected) balance?",
          options: ["R52 300", "R49 950", "R53 100", "R51 000"],
          correctIndex: 3,
          explanation:
            "Bank side: 52 300 + 2 500 - 3 800 = R51 000. Book side: 52 050 - 1 050 = R51 000. Both sides agree, so the reconciliation is complete and the correct bank balance for the books is R51 000.",
        },
        {
          id: "bk-q3-2",
          prompt: "A payment has appeared as 'unpresented' on a business's reconciliation for five months. What does this most likely indicate?",
          options: [
            "A normal timing difference that needs no action",
            "A problem to investigate, such as a payment never actually made or a duplicate entry",
            "That the bank has made an error and owes the business money",
            "That the reconciliation is complete and correct",
          ],
          correctIndex: 1,
          explanation:
            "Genuine timing differences clear within days. An item outstanding for months signals something wrong, and it must be investigated and resolved.",
        },
        {
          id: "bk-q3-3",
          prompt: "An owner's books disagree with a supplier's statement by exactly the amount of one invoice. What is the best first step?",
          options: [
            "Pay the supplier's figure immediately",
            "Post the difference to sundry expenses",
            "Check whether that invoice was captured in the books, or whether the supplier failed to allocate a payment against it",
            "Ignore it until year-end",
          ],
          correctIndex: 2,
          explanation:
            "A difference matching one document usually points straight to it: a missing invoice on your side or an unallocated payment on theirs.",
        },
        {
          id: "bk-q3-4",
          prompt: "An electrician is choosing accounting software. Which consideration should carry the MOST weight?",
          options: [
            "Whether it meets his must-have needs (bank feed, VAT, invoicing) and whether his accountant works with it",
            "Which package has the longest feature list",
            "Which package has the cheapest first-year promotional price",
            "Which package his friend in a different industry uses",
          ],
          correctIndex: 0,
          explanation:
            "Fit with genuine needs and the accountant's familiarity drive real value. Long feature lists and promotional prices can mislead.",
        },
      ],
    },
    //  MODULE 4 
    {
      id: "m4-routine-accountant",
      title: "Your Routine, Your Accountant and Common Mistakes",
      summary:
        "Bookkeeping works when it becomes a habit. This module gives you a weekly and monthly routine, explains what to hand your accountant and what to expect in return, and covers the mistakes that cause most small-business bookkeeping problems.",
      lessons: [
        {
          id: "m4-weekly-monthly-routine",
          title: "A weekly and monthly bookkeeping routine",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The difference between clean and messy books is rarely skill. It is rhythm. Twenty minutes a week stops transactions piling up; an hour or two at month-end turns those records into numbers you can use. Once Sunbird adopted the routine below, Priya's weekly morning was enough, and Nomsa spent about an hour a month reviewing the results.

Block the time in your calendar as you would a customer meeting. Bookkeeping that happens "when there is time" does not happen.`,
            },
            {
              type: "framework",
              title: "The weekly routine (about 30 to 60 minutes)",
              steps: [
                { name: "Capture documents", description: "Photograph or forward every slip and supplier invoice from the week. Clear the physical in-tray." },
                { name: "Raise and send invoices", description: "Invoice every delivery or completed job. Sunbird invoices cafés every Friday." },
                { name: "Process the bank feed", description: "Match each bank transaction to an invoice, bill or account. Do not let unmatched items carry over." },
                { name: "Review who owes you", description: "Check overdue debtors and send reminders. A polite call on day 31 beats a letter of demand on day 90." },
                { name: "Schedule supplier payments", description: "Pay bills that are due, from the bills list, so nothing is paid twice or late." },
              ],
            },
            {
              type: "framework",
              title: "The monthly routine (about 1 to 2 hours)",
              steps: [
                { name: "Reconcile the bank", description: "Complete the full reconciliation to the official month-end statement, including any savings or credit card accounts." },
                { name: "Reconcile debtors, creditors and card settlements", description: "Run aged reports, compare major supplier statements and check card settlements." },
                { name: "Process payroll entries", description: "Make sure salaries and the related payroll liabilities are recorded, and payroll returns and payments are on track with your payroll provider or accountant." },
                { name: "Review the management accounts", description: "Run the income statement and balance sheet. Compare to last month and to budget. Ask why anything moved more than you expected." },
                { name: "Prepare for VAT", description: "If you file VAT, review the VAT report for the period with enough time before the submission deadline. Your accountant may prepare and submit the return." },
                { name: "Back up and file", description: "Export key reports and confirm documents are attached and stored." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Nomsa's monthly five questions",
              md: `When Nomsa reviews the month, she asks the same five questions:

1. Did the bank reconcile, with no old reconciling items?
2. What were sales by channel, and how do they compare to last month?
3. What was ingredients plus packaging as a percentage of sales? (Her target is under 38%.)
4. Who owes us money over 30 days, and what are we doing about it?
5. Is there anything in the numbers I do not understand?

If the answer to question 5 is yes, she asks Priya or Sipho before the next month closes. The **Budgeting & Planning** course builds on this with a full owner's dashboard.`,
            },
            {
              type: "scenario",
              title: "The busy season",
              situation: `December is Sunbird's busiest month: year-end functions mean catering orders double. Priya is on leave for two weeks. Nomsa is working 14-hour days. By early January, three weeks of slips are in a shoebox and the bank feed has 260 unmatched transactions.`,
              question: "What is the most effective way to recover?",
              options: [
                {
                  text: "Block a full morning in the first week of January, work through the backlog in date order, and plan December cover (a temporary capture schedule or a backup bookkeeper) for next year.",
                  quality: "best",
                  feedback:
                    "Clearing the backlog quickly prevents it compounding into January, and planning cover for the known peak stops it happening again. Busy seasons are predictable; the routine should flex for them.",
                },
                {
                  text: "Skip December entirely and let Sipho deal with it at year-end.",
                  quality: "poor",
                  feedback:
                    "December is likely Sunbird's most important month for VAT and management decisions. Leaving it to year-end recreates the expensive rebuild Nomsa set out to avoid.",
                },
                {
                  text: "Start fresh from January and record December as one lump-sum entry per account from the bank statement.",
                  quality: "ok",
                  feedback:
                    "This gets the totals roughly right but loses detail: VAT on individual invoices, which customers owe what, and the supporting documents linked to entries. It may also cause VAT errors.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Clean books come from rhythm, not skill: a weekly session and a monthly close.",
                "Weekly: capture documents, invoice, match the bank feed, chase debtors, pay bills.",
                "Monthly: reconcile, review the management accounts and prepare for VAT.",
                "Plan for your busy season so the routine does not collapse when you need the numbers most.",
              ],
            },
          ],
        },
        {
          id: "m4-working-with-accountant",
          title: "Working well with your accountant",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Your accountant is one of the most valuable advisers a small business can have, but many owners only speak to theirs once a year, in a panic. The relationship works best when the roles are clear: **you (or your bookkeeper) keep the books; the accountant reviews them, prepares statements and returns, and advises.** The cleaner your books, the more of the fee goes on advice rather than tidying up.

It is worth knowing what kind of professional you are dealing with. In South Africa, people who prepare tax returns for others must be registered tax practitioners with SARS through a recognised controlling body. Accountants may be members of professional bodies with their own designations. Ask about registration and professional membership when you appoint someone, and check it with the relevant body.`,
            },
            {
              type: "table",
              caption: "Sunbird's year-end pack for Sipho",
              headers: ["Item", "Why the accountant needs it"],
              rows: [
                ["Read-only access to the accounting software", "Saves exporting and re-capturing; lets the accountant drill into any figure"],
                ["Bank reconciliations for every month, with statements", "Proves cash is complete and correct"],
                ["Aged debtors and creditors at year-end", "Supports the balance sheet; identifies bad debts"],
                ["Stock count at year-end (ingredients and packaging)", "Needed to calculate cost of sales accurately"],
                ["Fixed asset additions and disposals, with invoices", "For depreciation and tax allowances"],
                ["Loan statements showing capital and interest", "Splits repayments correctly"],
                ["Payroll reports and the annual reconciliation", "Wages must agree to payroll submissions"],
                ["VAT returns filed during the year", "VAT in the books must agree to returns"],
                ["List of anything unusual", "New contracts, disputes, grants received, personal items paid by the business"],
              ],
            },
            {
              type: "text",
              md: `**What you should expect in return.** A good accountant does more than file. Expect, and ask for:

- An **engagement letter** setting out exactly what they will do, by when, and for what fee.
- A **deadline calendar** for your returns (income tax, provisional tax, VAT and payroll, as relevant), so nothing surprises you.
- An explanation of your financial statements in plain language, including what changed and why.
- **Proactive warnings**: provisional tax estimates, a looming VAT issue, a cash squeeze they can see in the numbers.
- Advice on structure and tax efficiency within the law, when your circumstances change.

If you receive none of this, ask. If the answer is still nothing, consider whether the relationship is right for a growing business.`,
            },
            {
              type: "scenario",
              title: "The fee conversation",
              situation: `Sipho's year-end fee for FY2025 was R38 000 against a quote of R20 000, because of the reconstruction work. For FY2026, Nomsa's books are clean, reconciled monthly and in cloud software Sipho can access. She wants a fair fee and more advice during the year.`,
              question: "What is the best approach?",
              options: [
                {
                  text: "Say nothing about fees, since accountants set their own prices.",
                  quality: "poor",
                  feedback:
                    "Fees reflect effort. If her books now require far less work, she should discuss it. Staying silent wastes the value of her improvements.",
                },
                {
                  text: "Ask Sipho for a new engagement letter that reflects the clean books, and propose that part of the saving goes on a quarterly review meeting during the year.",
                  quality: "best",
                  feedback:
                    "This acknowledges the reduced work, sets clear expectations in writing and redirects money from tidying up towards advice, which is where an accountant adds most value to a growing business.",
                },
                {
                  text: "Move to the cheapest accountant she can find now that the books are easy.",
                  quality: "ok",
                  feedback:
                    "Price matters, but switching purely on cost may lose an adviser who knows her business. Discuss scope and fees first; switch if the conversation does not produce value.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bk-accountant-ask",
              prompt: "List three things you would like your accountant to do for you during the year (not just at year-end). How will you raise them in your next conversation?",
            },
            {
              type: "takeaways",
              items: [
                "You keep the books; the accountant reviews, prepares statements and returns, and advises.",
                "Hand over a complete year-end pack, starting with access to your software and monthly reconciliations.",
                "Expect an engagement letter, a deadline calendar, plain-language explanations and proactive warnings.",
                "Check that whoever prepares your tax returns is a registered tax practitioner.",
              ],
            },
          ],
        },
        {
          id: "m4-common-mistakes",
          title: "Common mistakes and how to avoid them",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most small-business bookkeeping problems come from a handful of habits. None of them is complicated to fix, but each is expensive to ignore.

**1. Mixing personal and business money.** This is the most common and the most damaging. When an owner pays groceries, school fees or a personal cell phone contract from the business account, the business's expenses are overstated, its tax return may claim deductions it is not entitled to, and the owner's own tax position becomes confused. For a company, the business is a separate legal person: its money is not the owner's money until it is paid out as salary, dividends or a loan repayment.

**2. Missing invoices and slips.** Every missing supplier invoice is potentially lost input VAT and a disallowable expense if SARS asks.

**3. Recording payments as income or expenses twice.** Capturing both the invoice and the payment as income (or the bill and the payment as an expense) double-counts.

**4. Treating assets and loans as expenses.** Equipment, vehicles and loan capital repayments recorded as expenses distort profit.

**5. Letting the reconciliation slide.** A month unreconciled is fixable in an hour. Six months can take days.

**6. Using a balancing figure.** Posting a difference to "suspense" or "sundry" to make the numbers agree hides the real problem, which grows.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Nomsa's personal spending, fixed",
              md: `In October, Nomsa paid **R3 200** of personal groceries with the Sunbird card when her own card was declined. Previously this would have disappeared into "Ingredients". Now Priya records it against Nomsa's **shareholder loan account** (code 6200), meaning Nomsa owes the company R3 200. Nomsa repays it by EFT the following week, and the loan account returns to zero.

Sipho also set Nomsa up on a fixed monthly **salary** through payroll, so she no longer "takes money when needed" from the business account. Any extra payments to her go through the loan account or as properly declared dividends, as Sipho advises.`,
            },
            {
              type: "framework",
              title: "Keeping business and personal separate",
              steps: [
                { name: "Separate bank accounts and cards", description: "One business account for business only, from day one, even for a sole proprietor." },
                { name: "Pay yourself formally", description: "A regular salary (through payroll for a company), dividends declared properly, or, for a sole proprietor, recorded drawings. Ask your accountant which suits your structure." },
                { name: "Use a loan or drawings account for accidents", description: "If personal spending slips through, record it against the owner's loan or drawings account, never as a business expense, and repay it." },
                { name: "Reimburse business costs paid personally", description: "If you pay for business items personally, keep the slip and claim it back through the business with a proper record." },
              ],
            },
            {
              type: "scenario",
              title: "The family holiday",
              situation: `In March, Nomsa took her family to the coast for a long weekend. She also visited a potential café customer in Ballito for an hour. A friend suggests she put the whole R14 500 accommodation and fuel bill through Sunbird "because it was a business trip".`,
              question: "How should this be handled?",
              options: [
                {
                  text: "Put it all through the business; she did meet a customer.",
                  quality: "poor",
                  feedback:
                    "A family holiday with a one-hour meeting is not a business trip. Claiming it overstates expenses and could lead to an incorrect tax return, with penalties if SARS disagrees. Only genuinely business-related costs belong in the business.",
                },
                {
                  text: "Treat the holiday as personal and pay it personally. If there was a clear, additional business cost (for example, the extra fuel to drive to the café), record only that, with a note of the purpose, and confirm the treatment with Sipho.",
                  quality: "best",
                  feedback:
                    "This separates the personal from the genuinely business-related and documents the reasoning. When in doubt, ask the accountant before claiming.",
                },
                {
                  text: "Split the bill 50/50 between the business and personal as a compromise.",
                  quality: "ok",
                  feedback:
                    "Splitting is sometimes legitimate, but the split must reflect actual business use, not a convenient compromise. One hour of a long weekend does not support half the cost.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bk-mistakes-audit",
              prompt: "Which of the six common mistakes have you made in the last year? Choose one and write down the specific change you will make to stop it happening again.",
            },
            {
              type: "takeaways",
              items: [
                "Keep business and personal money separate: separate accounts, a formal way to pay yourself and a loan or drawings account for accidents.",
                "Missing invoices cost you input VAT and deductions.",
                "Do not double-count, do not expense assets or loan capital, and never use a balancing figure.",
                "Reconcile monthly: small problems found early stay small.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bk-q4-1",
          prompt: "A company owner accidentally pays a R2 400 personal clothing purchase with the business card. How should it be recorded?",
          options: [
            "As a general business expense",
            "As cost of sales",
            "It does not need recording because the amount is small",
            "Against the owner's loan (or drawings) account, and repaid",
          ],
          correctIndex: 3,
          explanation:
            "Personal spending is never a business expense. Recording it against the owner's loan account shows that the owner owes the company, and repaying it clears the balance.",
        },
        {
          id: "bk-q4-2",
          prompt: "Which item is MOST important to give your accountant at year-end for an accurate cost of sales figure in a product business?",
          options: [
            "Your marketing plan",
            "A year-end stock count",
            "Your website analytics",
            "A list of potential new customers",
          ],
          correctIndex: 1,
          explanation:
            "Cost of sales depends on opening stock, purchases and closing stock. Without a year-end stock count, the accountant cannot calculate it accurately.",
        },
        {
          id: "bk-q4-3",
          prompt: "A hair salon owner wants more value from her accountant's fee. Which request is the best use of that relationship?",
          options: [
            "Ask the accountant to capture all slips for the year in one batch at year-end",
            "Ask for no contact during the year to keep fees low",
            "Ask for an engagement letter, a deadline calendar and a short quarterly review of the numbers",
            "Ask the accountant to choose her prices",
          ],
          correctIndex: 2,
          explanation:
            "Clear scope, deadlines and regular review turn the accountant into an adviser. Batch capturing at year-end is the expensive pattern this course aims to avoid.",
        },
        {
          id: "bk-q4-4",
          prompt: "An owner's books have been unreconciled for six months during a busy period. What is the best response?",
          options: [
            "Clear the backlog in date order as soon as possible, then plan cover for the next busy period",
            "Post the total difference to a suspense account and move on",
            "Start a new set of books from next month and ignore the six months",
            "Wait until year-end so the accountant can do it all at once",
          ],
          correctIndex: 0,
          explanation:
            "Backlogs compound. Clearing them in order restores reliable numbers, and planning for predictable busy periods prevents recurrence. Suspense postings and ignoring months hide the problem.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "bk-f-1",
        prompt: "A landscaping company receives a R15 000 deposit for a garden it will build next month. The owner records it as sales immediately. What is the main problem?",
        options: [
          "Deposits should be recorded as owner's drawings",
          "Income is recorded before it is earned; the deposit should be allocated to the final invoice (or treated as income received in advance) and recognised when the work is done",
          "Deposits are not taxable so they should not be recorded",
          "There is no problem; cash received is always income",
        ],
        correctIndex: 1,
        explanation:
          "A deposit is money received for work not yet delivered. Recognising it as income immediately puts revenue in the wrong period. Allocate it to the final invoice or treat it as income received in advance, as your accountant advises.",
      },
      {
        id: "bk-f-2",
        prompt: "A bakery's bank statement shows R40 000. There is a R5 000 deposit in transit and a R7 000 payment recorded but not yet processed by the bank. What is the adjusted bank balance?",
        options: ["R40 000", "R52 000", "R38 000", "R42 000"],
        correctIndex: 2,
        explanation:
          "Adjusted bank balance = statement balance + deposits in transit - unpresented payments = 40 000 + 5 000 - 7 000 = R38 000. The books, once corrected, should agree to this figure.",
      },
      {
        id: "bk-f-3",
        prompt: "During a reconciliation, an unexplained difference of R630 remains. Which is the most sensible first place to look?",
        options: [
          "A transposition error, because 630 is divisible by 9",
          "A missing month of sales",
          "The VAT rate",
          "The opening balance from five years ago",
        ],
        correctIndex: 0,
        explanation:
          "A difference exactly divisible by 9 often indicates two swapped digits. For example, R1 180 captured as R1 810 gives a difference of R630, and 630 ÷ 9 = 70. It is a clue, not proof, but a fast first check.",
      },
      {
        id: "bk-f-4",
        prompt: "A sole proprietor (not a company) asks how long to keep her business records for tax purposes. What is the best general answer?",
        options: [
          "Until the end of the current tax year",
          "Two years",
          "Indefinitely, by law",
          "Generally five years from the date the relevant return was submitted, and longer while any SARS audit, objection or appeal is open; check sars.gov.za for current rules",
        ],
        correctIndex: 3,
        explanation:
          "SARS's general period under the Tax Administration Act is five years from submission of the return, extended while disputes or audits are open. The Companies Act seven-year rule applies to companies, not sole proprietors.",
      },
      {
        id: "bk-f-5",
        prompt: "A printing business's 'sundry expenses' account has grown to 18% of total expenses. What should the owner do?",
        options: [
          "Nothing; sundry accounts are meant to be large",
          "Review the transactions in it and create a few specific accounts for the largest recurring categories",
          "Move the whole balance to cost of sales",
          "Delete the account",
        ],
        correctIndex: 1,
        explanation:
          "A large sundry account means you have lost visibility of where money goes. Splitting out the main recurring categories restores it without bloating the chart.",
      },
      {
        id: "bk-f-6",
        prompt: "A business pays R11 500 including VAT for repairs. It is VAT registered but the repairer only provided a till slip with no VAT number. What is the likely consequence?",
        options: [
          "The business can claim the full VAT anyway",
          "The repairs must be recorded as an asset",
          "The expense can be recorded, but the input VAT generally cannot be claimed without a valid tax invoice",
          "The payment must be reversed",
        ],
        correctIndex: 2,
        explanation:
          "A valid tax invoice from a VAT-registered supplier is generally required to claim input VAT. The business should request a proper tax invoice; the repairer may not be VAT registered at all.",
      },
      {
        id: "bk-f-7",
        prompt: "An owner records customer payments as new sales each time they arrive, in addition to recording the original invoices. What is the effect on the books?",
        options: [
          "Income is double-counted and debtor balances never clear",
          "Income is understated",
          "There is no effect if VAT is excluded",
          "Only the bank balance is wrong",
        ],
        correctIndex: 0,
        explanation:
          "The invoice already recorded the sale. Recording the payment as another sale counts the income twice, and because the payment is not allocated to the invoice, the debtor appears to remain unpaid.",
      },
      {
        id: "bk-f-8",
        prompt: "A café owner pays a R3 000 business supplier invoice with her personal card because the business card was blocked. What is the correct treatment?",
        options: [
          "Ignore it; it was personal money",
          "Record it as a business expense with the supplier invoice, with the owner's loan account showing the business owes her R3 000, then reimburse her",
          "Record it as owner's drawings",
          "Record it as income",
        ],
        correctIndex: 1,
        explanation:
          "The expense is a genuine business cost and should be recorded with its invoice. Because the owner paid it, the business owes her the money, which is recorded through her loan account and repaid.",
      },
      {
        id: "bk-f-9",
        prompt: "An owner is comparing two cloud accounting packages. His accountant uses package A. Package B has a cheaper first-year promotion but no reliable bank feed with his bank. Which choice is most defensible?",
        options: [
          "Package B, because it is cheaper this year",
          "Neither; a spreadsheet is always sufficient",
          "Whichever has more features",
          "Package A, provided it meets his must-have needs, because a reliable bank feed and accountant familiarity save time and fees over the long run",
        ],
        correctIndex: 3,
        explanation:
          "Bank feeds and accountant familiarity drive the ongoing value of accounting software. A promotion that ends after a year does not outweigh weak core functionality.",
      },
      {
        id: "bk-f-10",
        prompt: "Which of these tasks belongs in the WEEKLY rather than the monthly bookkeeping routine?",
        options: [
          "Reviewing the income statement against budget",
          "Reconciling to the official month-end bank statement",
          "Matching bank feed transactions and sending out invoices",
          "Exporting a backup of key reports",
        ],
        correctIndex: 2,
        explanation:
          "Matching the bank feed and invoicing are weekly tasks that stop backlogs forming. The full reconciliation, management account review and backups happen at month-end.",
      },
      {
        id: "bk-f-11",
        prompt: "A transport business makes monthly loan repayments of R9 000 on a truck. The owner records the whole R9 000 as an expense. What is the effect?",
        options: [
          "Profit is understated and the loan balance in the books is overstated",
          "Profit is overstated",
          "There is no effect on profit",
          "The truck's value is understated but profit is correct",
        ],
        correctIndex: 0,
        explanation:
          "Only the interest part is an expense. Expensing the capital portion understates profit, and because the loan is never reduced in the books, the liability stays overstated.",
      },
      {
        id: "bk-f-12",
        prompt: "A company's aged debtors report shows R12 000 owed by a customer that went out of business eight months ago. What should the owner do?",
        options: [
          "Leave it in the books, since it may be paid one day",
          "Record it as a new sale to offset the loss",
          "Delete the customer from the system",
          "Pursue the debt through appropriate channels and, if it is truly irrecoverable, discuss writing it off as a bad debt with the accountant",
        ],
        correctIndex: 3,
        explanation:
          "Leaving uncollectable debts in the books overstates assets and profit. Pursue recovery first; if it fails, a bad debt write-off, agreed with the accountant, makes the books reflect reality.",
      },
    ],
  },
};

export default course;
