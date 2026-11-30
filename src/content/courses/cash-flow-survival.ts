import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * - Standard VAT rate 15% at the time of writing (2026).
 *   Source: https://www.sars.gov.za/tax-rates/value-added-tax/
 * - Monthly employer declaration (EMP201: PAYE, UIF, SDL) and payment due by the 7th of the
 *   following month (earlier business day if the 7th is a weekend or public holiday).
 *   Source: https://www.sars.gov.za/types-of-tax/pay-as-you-earn/completing-the-monthly-employer-declaration-emp201/
 *   and SARS SMME Connect Issue 16 (October 2026):
 *   https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/smme-connect-issue-16-october-2026/
 * - Company money used personally by an owner creates a loan account with possible tax consequences:
 *   stated qualitatively only, no section or rate quoted. UNVERIFIED (general principle; refer to tax practitioner).
 * - No other rates, thresholds, dates or programmes are stated. Overdraft, invoice finance and
 *   asset finance are described qualitatively with no pricing.
 *
 * Running case: Bright Signs Print & Branding (Pty) Ltd, a fictional Durban signage and print
 * business owned by Sipho Dlamini. VAT registered. Financial year ends 28 February.
 * Shared with the Getting Paid: Working Capital course.
 *
 * FY2026 (year to 28 Feb 2026), all excluding VAT:
 *   Revenue R4.8m (up from R3.9m); cost of sales R2.64m (55%); gross profit R2.16m (45%);
 *   overheads incl. depreciation R1.68m; net profit before tax R480 000 (10%).
 * Profit to cash bridge (R000):
 *   Profit 480 + depreciation 120 = 600
 *   - increase in debtors 269 (520 -> 789) - increase in stock 67 (150 -> 217)
 *   + increase in creditors 37 (180 -> 217) = 301 from operations
 *   - new large-format printer 350 - income tax paid 110 = -159
 *   Bank 244 -> 85 (a fall of 159).
 * Working capital days: debtors 60, stock 30, creditors 30 -> cash conversion cycle 60 days.
 *
 * 13-week forecast from 1 December (R000), opening R85, overdraft limit R250:
 *   Wk: receipts / payments / net / closing
 *   1: 120/106/+14/99   2: 110/129/-19/80   3: 95/46/+49/129   4: 40/171/-131/-2
 *   5: 15/43/-28/-30    6: 45/54/-9/-39     7: 70/51/+19/-20   8: 80/211/-131/-151
 *   9: 90/196/-106/-257 10: 110/79/+31/-226 11: 120/56/+64/-162 12: 130/201/-71/-233
 *   13: 135/96/+39/-194. Totals: receipts 1 160, payments 1 439, net -279.
 * Revised after timing levers (collect R60 overdue early; R45 deposits in wk 8 instead of wk 11;
 * half of wk 9 stock bill moved to wk 12; R17.5 of owner pay deferred from wk 8 to wk 13):
 *   low point moves from -257 (wk 9) to -215.5 (wk 12); week 9 becomes -89.5; closing still -194.
 */

const course: CourseContent = {
  slug: "cash-flow-survival",
  description: `Most small businesses that close do not fail because nobody wanted what they sold. They fail because the bank account hit zero on a Tuesday when wages, rent and a supplier were all due, and the customer who owed them R80 000 was "processing the payment". Profit is an opinion that your accountant forms once a year. Cash is a fact you face every morning.

**Cash Flow Survival** is a practical course for owners who want to stop being surprised by their bank balance. We follow Sipho Dlamini, owner of a fictional Durban signage and print business, Bright Signs Print & Branding, through a year in which he made a healthy profit and still nearly ran out of money. You will see exactly why, then build the tool that would have warned him: a rolling 13-week cash flow forecast, kept up to date in about 30 minutes a week.

You will learn to handle lumpy and seasonal income, build a cash buffer, read the early-warning signs, and use the right levers in the right order when cash gets tight. We also cover the two habits that quietly protect every owner: keeping business and personal money apart, and paying yourself in a way the business can sustain. This course is about seeing and protecting your cash. Its companion, Getting Paid: Working Capital, is about freeing up the cash tied up in debtors, stock and supplier terms.`,
  outcomes: [
    "Explain why a profitable business can run out of cash, and trace the gap between profit and cash in your own business",
    "Describe your cash cycle and how growth, stock and slow-paying customers absorb cash",
    "Build a rolling 13-week cash flow forecast and update it weekly in under an hour",
    "Plan for lumpy and seasonal income and set a cash buffer that fits your business",
    "Spot early-warning signs of a cash squeeze weeks before it becomes a crisis",
    "Choose and sequence the right levers when cash is tight, from timing and renegotiation to cuts and short-term finance",
    "Separate business and personal money and set an owner's pay that the business can sustain",
  ],
  audience: [
    "Owners of small and micro businesses who check the bank balance every day and still get surprised",
    "Side-hustlers growing into a real business who need to plan cash, not just hope",
    "Professionals planning to start a business who want to avoid the most common cause of failure",
    "Owners who have just had a scare: a missed payroll, a bounced debit order or a maxed-out overdraft",
  ],
  modules: [
    // ---------- MODULE 1 ----------
    {
      id: "m1-profit-is-not-cash",
      title: "Profit Is Not Cash",
      summary:
        "Why profitable businesses still run out of money, how the cash cycle works, and why keeping business and personal money apart is the first line of defence.",
      lessons: [
        {
          id: "m1-profitable-and-broke",
          title: "Profitable and broke: how it happens",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `In March 2026, Sipho Dlamini's accountant gave him good news. **Bright Signs Print & Branding (Pty) Ltd**, the Durban signage and printing business he started in his garage eight years ago, had its best year ever. Revenue grew from R3.9 million to **R4.8 million**. After paying for materials, staff, rent and everything else, the business made a **net profit before tax of R480 000**.

The same week, Sipho's bank called. The business account, which had R244 000 in it a year earlier, was down to **R85 000**, and two big debit orders were due. How can a business make nearly half a million rand in profit and end the year with R159 000 less in the bank?

The answer is that profit and cash measure different things.

- **Profit** is what you earned in a period: sales you made, minus the costs of making those sales, whether or not money has changed hands yet.
- **Cash** is what actually arrived in and left your bank account.

If you invoice a customer R50 000 in February and they pay in April, the sale counts towards February's profit. The cash arrives two months later. Multiply that across hundreds of invoices, add stock you paid for before you sold it, add equipment you bought outright, and profit and cash can drift a long way apart.`,
            },
            {
              type: "table",
              caption: "Bright Signs, year to 28 February 2026: from profit to cash (R)",
              headers: ["Item", "Amount", "What happened"],
              rows: [
                ["Net profit before tax", "480 000", "The accountant's number"],
                ["Add back depreciation", "+120 000", "A cost in the accounts, but no cash left this year"],
                ["Customers owe more (debtors up from R520 000 to R789 000)", "-269 000", "Sales recorded, cash not yet collected"],
                ["More stock on the shelves (R150 000 to R217 000)", "-67 000", "Vinyl, ink and boards paid for but not yet used"],
                ["Owe suppliers more (R180 000 to R217 000)", "+37 000", "Bills received but not yet paid"],
                ["Cash from operations", "301 000", "What the trading actually produced"],
                ["New large-format printer, paid in cash", "-350 000", "An asset, so not an expense in one go, but the cash left at once"],
                ["Income tax paid", "-110 000", "Tax on the previous year's profit"],
                ["Change in bank balance", "-159 000", "R244 000 down to R85 000"],
              ],
            },
            {
              type: "text",
              md: `Read the table from top to bottom and the mystery disappears. Bright Signs' trading generated R301 000 of cash, not R480 000, because growth meant more money was sitting with customers and on the shelves. Then Sipho bought a R350 000 printer from cash and paid last year's tax. Each decision made sense on its own. Together they emptied the account.

Notice that nothing went "wrong". Sipho did not lose a big customer or make a bad bet. He grew, and **growth eats cash**: every extra rand of sales on 60-day terms means another rand you have to fund for two months.`,
            },
            {
              type: "framework",
              title: "The four cash traps of a profitable business",
              intro: "Almost every 'profitable but broke' story comes down to one or more of these.",
              steps: [
                { name: "Slow collection", description: "You record the sale today and collect the cash weeks or months later. The longer your customers take, the more cash you are lending them." },
                { name: "Stock and work in progress", description: "You pay for materials, packaging or labour before the customer pays you. Every job in progress is cash you have spent and not yet recovered." },
                { name: "Spending on assets", description: "Equipment, vehicles, a shopfitting or a website build hit the bank in one go but reach the income statement slowly through depreciation." },
                { name: "Non-trading outflows", description: "Tax, loan repayments, owner drawings and dividends leave the bank but are not expenses in the profit calculation." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Your accountant and your bank are answering different questions",
              md: `Your annual financial statements tell you whether the business is worth running. Your bank balance tells you whether it will still be running next month. You need both, but only one of them can stop you trading next Tuesday. If you want a deeper grounding in the three financial statements, see the course **Reading the Numbers**.`,
            },
            {
              type: "scenario",
              title: "The celebration dinner",
              situation: `It is the evening after the accountant's meeting. Sipho's business partner in a side venture, Ayesha, congratulates him on the R480 000 profit and suggests he pays himself a R150 000 bonus "because the business clearly can afford it". The bank balance is R85 000 and the overdraft limit is R250 000.`,
              question: "What is the most sensible response?",
              options: [
                {
                  text: "Take the bonus. The business made R480 000, so R150 000 is well within what it earned.",
                  quality: "poor",
                  feedback: "Profit is not money in the bank. Most of that R480 000 is sitting in debtors, stock and a new printer. Paying a bonus now would push the business R65 000 into its overdraft before a single wage or supplier is paid.",
                },
                {
                  text: "Take the bonus but fund it from the overdraft, and repay it when customers pay.",
                  quality: "ok",
                  feedback: "This at least recognises the cash gap, but it uses the business's emergency funding for a personal payment, at overdraft interest, with no plan showing when the cash will actually come back. It might work; it might also leave nothing for a real emergency.",
                },
                {
                  text: "Hold off until a cash forecast shows when the business can afford a bonus without dipping into the overdraft.",
                  quality: "best",
                  feedback: "Exactly. A bonus is a cash decision, not a profit decision. Once Sipho can see the next few months of receipts and payments, he can decide how much, and when, without putting payroll at risk.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cfs-profit-cash-gap",
              prompt: "Think about your last financial year. Which of the four cash traps took the most cash out of your business? If you don't know, what would you need to find out?",
            },
            {
              type: "takeaways",
              items: [
                "Profit measures what you earned; cash measures what actually moved through your bank account.",
                "Growth on credit terms absorbs cash, because you fund each new sale until the customer pays.",
                "The usual culprits are slow collections, stock and work in progress, asset purchases and non-trading outflows such as tax and drawings.",
                "Never make a cash decision, such as a bonus or a big purchase, on the strength of a profit figure alone.",
              ],
            },
          ],
        },
        {
          id: "m1-the-cash-cycle",
          title: "The cash cycle: where your money goes to wait",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Every business has a **cash cycle**: the time between paying out cash to make or buy what you sell and getting cash back from the customer. The longer that cycle, the more cash the business needs just to keep trading.

For Bright Signs, a typical job looks like this:

1. Sipho buys vinyl, ink and aluminium composite board. His supplier gives him **30 days** to pay.
2. The materials sit in the workshop for about **30 days** on average before they are used in a job.
3. The finished signage is installed and invoiced. Corporate and school customers take about **60 days** to pay.

So Sipho pays his supplier on day 30, but his customer pays him on day 90 (30 days in stock plus 60 days waiting for payment). For **60 days** on every job, Bright Signs has paid out cash and not yet got it back. That 60-day gap is the cash conversion cycle.`,
            },
            {
              type: "framework",
              title: "The cash conversion cycle in three numbers",
              intro: "You will calculate these properly in Getting Paid: Working Capital. Here you only need the idea.",
              steps: [
                { name: "Stock days", description: "How long materials or goods sit before they are sold or used. Longer means cash waiting on shelves." },
                { name: "Debtor days", description: "How long customers take to pay after you invoice. Longer means cash waiting in other people's bank accounts." },
                { name: "Creditor days", description: "How long you take to pay your suppliers. Longer means suppliers are funding part of your cycle." },
                { name: "Cash conversion cycle", description: "Stock days plus debtor days minus creditor days. For Bright Signs: 30 + 60 - 30 = 60 days." },
              ],
            },
            {
              type: "text",
              md: `Here is why the cycle matters so much when you grow. If Bright Signs' cash conversion cycle is 60 days, the business needs roughly two months of its cost base tied up in the cycle at all times. When revenue rose by R900 000 a year, the money tied up in the cycle rose with it. That is the R269 000 increase in debtors and the R67 000 increase in stock you saw in the previous lesson.

The cycle also explains why some businesses can grow fast with little cash and others cannot:

- A **spaza shop or takeaway** is paid in cash or by card on the spot and may get a week or two from suppliers. Its cycle can be close to zero, or even negative.
- A **consulting or design practice** has little stock, but if clients pay at 60 or 90 days, the cycle is long and the owner funds months of salaries before payment arrives.
- A **manufacturer or contractor** that buys materials up front and bills on completion can have a cycle of three months or more.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Same profit, different cash",
              md: `Two businesses each sell R100 000 a month at the same margin.

- **Business A** is paid on delivery and pays suppliers in 30 days. It collects before it pays. Growth actually throws off cash.
- **Business B** is paid in 60 days and pays suppliers in 30 days. Each month of sales needs about a month of costs to be funded from the owner's pocket or the bank.

If both grow to R150 000 a month, Business A's bank balance goes up. Business B may have to borrow. Same profit; opposite cash story.`,
            },
            {
              type: "scenario",
              title: "The big contract",
              situation: `A provincial school district offers Bright Signs a contract worth R600 000 to brand 40 schools over three months. Materials cost about R270 000 and must be bought in the first month. The district's standard terms are payment 60 days after each school is signed off. Sipho's overdraft has R165 000 of headroom.`,
              question: "What should Sipho do first?",
              options: [
                {
                  text: "Accept immediately. It is the biggest contract the business has ever had and the margin is good.",
                  quality: "poor",
                  feedback: "A great margin does not help if the business runs out of cash in month two. R270 000 of materials against R165 000 of headroom, with payment up to five months away, is how good contracts sink small businesses.",
                },
                {
                  text: "Map the cash timing of the contract week by week, then negotiate a deposit or staged payments before accepting.",
                  quality: "best",
                  feedback: "Right. The question is not 'is this profitable?' but 'can we fund it until we are paid?'. Knowing the exact gap lets Sipho ask for a mobilisation payment, bill per batch of schools, or arrange funding in advance rather than in a panic.",
                },
                {
                  text: "Decline. The business cannot afford to fund that much stock.",
                  quality: "ok",
                  feedback: "Cautious, and better than accepting blindly, but it may walk away from a contract that could be structured to work. Many public and corporate buyers will agree to staged billing if asked early and professionally.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The cash cycle is the time between paying out cash and getting it back from customers.",
                "Cash conversion cycle = stock days + debtor days - creditor days.",
                "The longer the cycle, the more cash every extra rand of sales needs, so growth can drain a business with a long cycle.",
                "Before accepting a large order, map when cash goes out and when it comes back, not just the margin.",
              ],
            },
          ],
        },
        {
          id: "m1-separate-the-money",
          title: "Separate business and personal money",
          minutes: 11,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General education, not tax or legal advice",
              md: `This lesson touches on tax and company law in general terms only. The right approach depends on how your business is structured and your personal situation. Consult a registered tax practitioner or attorney before making decisions about how you take money out of your business.`,
            },
            {
              type: "text",
              md: `In his first two years, Sipho ran Bright Signs from his personal cheque account. Customer payments went in, his bond and groceries came out, and he paid the vinyl supplier from whatever was there. He made money, but he never really knew how much, and when SARS asked questions he spent weeks sorting through statements.

Mixing money causes three problems:

- **You cannot see the business's real cash position.** If the account shows R40 000, how much of that is the business's and how much is yours?
- **You make worse decisions.** Personal spending disguises business losses, and business receipts disguise personal overspending.
- **You create tax and legal trouble.** If your business is a company, it is a separate legal person. Money it holds is not yours just because you own the shares. Taking it without the proper process can create a loan account between you and the company, with tax consequences your accountant will have to untangle.`,
            },
            {
              type: "framework",
              title: "A simple account structure for owners",
              intro: "Most banks let you open several business accounts or 'pockets' at little or no extra cost.",
              steps: [
                { name: "Business operating account", description: "All customer receipts land here and all business costs are paid from here. Nothing personal, ever." },
                { name: "Tax holding account", description: "Move the VAT you collect, your payroll taxes and a percentage for income tax here as money comes in. This is money you are holding for SARS, not money you have." },
                { name: "Buffer account", description: "Your cash reserve for bad months. You will size this in Module 3." },
                { name: "Personal account", description: "Your salary or drawings move here on a fixed day each month. You live on what arrives here." },
              ],
            },
            {
              type: "text",
              md: `The tax holding account deserves special attention. Bright Signs is VAT registered, so every invoice includes VAT at **15%** (the standard rate at the time of writing in 2026; check sars.gov.za for the current rate). On a R115 000 invoice, R15 000 belongs to SARS. Payroll taxes withheld from staff (PAYE, UIF and SDL) are declared and paid monthly on the EMP201, by the 7th of the following month at the time of writing. If that money sits in your operating account, it looks like yours. Owners who spend it get a very unpleasant surprise when the payment falls due. The course **SA Tax for Small Business** covers these taxes in detail.

Once Sipho split his accounts, two things happened. He could see, every morning, how much money the business really had. And for the first time he noticed how much he had been taking out: about R48 000 a month, against a "salary" he thought was R35 000.`,
            },
            {
              type: "scenario",
              title: "The personal emergency",
              situation: `Nomsa runs a small events catering business as a sole proprietor. Her car needs a R22 000 repair urgently. Her personal account has R6 000. The business account has R58 000, but R31 000 of that is for a wedding next week: food, staff and hired equipment.`,
              question: "What should Nomsa do?",
              options: [
                {
                  text: "Pay the repair from the business account. As a sole proprietor, it is all her money anyway.",
                  quality: "poor",
                  feedback: "Legally a sole proprietor's money is hers, but practically it is committed. Taking R22 000 leaves R36 000 against R31 000 of wedding costs and no margin for anything else. She also loses sight of what the business really earns.",
                },
                {
                  text: "Take the R22 000 from the business, record it as drawings, and check her forecast shows the business can still cover the wedding and the next few weeks.",
                  quality: "best",
                  feedback: "This keeps the records honest and tests the decision against real commitments. If the forecast shows a gap, she can take less now, or arrange the repair differently, before she is caught short.",
                },
                {
                  text: "Pay it from the business and not record it, so the business's profit looks better for her loan application.",
                  quality: "poor",
                  feedback: "Unrecorded withdrawals make the books wrong and mislead the lender. That is a serious integrity problem and it will usually surface when the bank statements are reconciled.",
                },
                {
                  text: "Put the repair on a personal credit card and leave the business untouched.",
                  quality: "ok",
                  feedback: "This protects the business's cash, which is good, but it may load expensive personal debt onto Nomsa. A recorded drawing, sized to what the forecast allows, is usually a cleaner answer.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cfs-money-separation",
              prompt: "How cleanly are your business and personal money separated today? What is one change you could make this week?",
            },
            {
              type: "takeaways",
              items: [
                "Mixing business and personal money hides the real cash position and leads to bad decisions.",
                "If your business is a company, its money is not yours; taking it without proper process can create a loan account with tax consequences.",
                "Use separate accounts for operations, tax, a buffer and your personal pay.",
                "VAT collected and payroll taxes withheld belong to SARS. Move them out of sight as soon as they arrive.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "A business reports a profit of R300 000 for the year but its bank balance fell by R100 000. Which explanation is most likely?",
          options: [
            "The accountant made an error, because profit and cash should match",
            "Debtors and stock grew, and the business spent cash on equipment, tax or drawings",
            "The business must have made a loss that the accounts hide",
            "VAT is included in profit but not in cash",
          ],
          correctIndex: 1,
          explanation: "Profit and cash differ because of timing (debtors, stock, creditors) and non-expense outflows such as asset purchases, tax and drawings. A falling bank balance with a profit is common in growing businesses.",
        },
        {
          id: "m1-q2",
          prompt: "A business holds stock for 20 days, collects from customers in 45 days and pays suppliers in 30 days. What is its cash conversion cycle?",
          options: ["95 days", "65 days", "55 days", "35 days"],
          correctIndex: 3,
          explanation: "Stock days plus debtor days minus creditor days: 20 + 45 - 30 = 35 days.",
        },
        {
          id: "m1-q3",
          prompt: "Bright Signs depreciates its printer by R120 000 a year. How does this affect the gap between profit and cash this year?",
          options: [
            "Cash is R120 000 higher than profit suggests, because depreciation reduces profit but no cash leaves",
            "Cash is R120 000 lower than profit, because depreciation is paid to the bank",
            "It makes no difference to the gap",
            "It increases debtors by R120 000",
          ],
          correctIndex: 0,
          explanation: "Depreciation spreads the cost of an asset over its life. It reduces profit each year, but the cash left when the asset was bought, so it is added back when moving from profit to cash.",
        },
        {
          id: "m1-q4",
          prompt: "A company owner regularly pays personal bills from the company account without recording them. What is the main risk?",
          options: [
            "None, because the owner owns all the shares",
            "The bank will close the account automatically",
            "The company's cash position and profit are misstated, and an unrecorded loan account with tax consequences builds up",
            "The company's VAT rate will increase",
          ],
          correctIndex: 2,
          explanation: "A company is a separate legal person. Personal spending from its account distorts the records and creates an amount owed between owner and company that can have tax consequences.",
        },
      ],
    },

    // ---------- MODULE 2 ----------
    {
      id: "m2-thirteen-week-forecast",
      title: "The 13-Week Cash Flow Forecast",
      summary:
        "Build the single most useful tool for an owner: a rolling 13-week forecast of cash in and cash out, based on when money actually moves, and keep it alive with a weekly routine.",
      lessons: [
        {
          id: "m2-why-thirteen-weeks",
          title: "Why 13 weeks, and what goes in",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A budget tells you what you expect to earn and spend over a year. A cash flow forecast tells you **what will be in the bank each week**, and therefore whether you can pay what is due. For survival, the forecast matters more.

Why 13 weeks? It is one quarter, which is:

- **Long enough** to see a problem coming while you can still do something about it. A cash crunch spotted eight weeks out can be solved with a phone call to a customer or supplier. One spotted two days out needs a miracle.
- **Short enough** to forecast with reasonable accuracy. You know your customers, your open quotes, your payroll and your fixed costs for the next three months. Beyond that it becomes guesswork.
- **Weekly**, because cash crises happen in specific weeks. A monthly forecast can show a healthy month-end balance while hiding the week when wages, rent and a VAT payment all land together.`,
            },
            {
              type: "framework",
              title: "The three rules of a cash forecast",
              steps: [
                { name: "Cash, not invoices", description: "Record money in the week it hits the bank, not the week you invoice. A sale invoiced on 1 December to a customer who pays in 60 days is a January or February receipt." },
                { name: "Include everything that moves cash", description: "Not just operating costs: VAT, PAYE, loan repayments, asset purchases, owner pay and once-off items such as an annual insurance premium or a 13th cheque." },
                { name: "Amounts as they will actually be paid", description: "VAT-inclusive, because that is what moves through the bank. Show the VAT payment to SARS as its own line in the week it is due." },
              ],
            },
            {
              type: "table",
              caption: "The lines in Sipho's forecast",
              headers: ["Section", "Line", "Where the number comes from"],
              rows: [
                ["Receipts", "Customer receipts", "Debtors list (who owes what, and when they usually pay) plus expected new sales, shifted by your real collection time"],
                ["Receipts", "Other receipts", "Deposits, VAT refunds, loan funding, asset sales"],
                ["Payments", "Suppliers", "Creditors list plus planned purchases, in the week you will pay"],
                ["Payments", "Wages and salaries", "Payroll dates, including bonuses and overtime peaks"],
                ["Payments", "Owner pay", "Your salary or drawings, on a fixed day"],
                ["Payments", "Rent and vehicle finance", "Debit order dates"],
                ["Payments", "SARS: payroll taxes and VAT", "EMP201 each month; VAT in the weeks your VAT periods fall due"],
                ["Payments", "Other overheads", "Telephone, software, fuel, insurance, bank charges"],
                ["Balance", "Opening, net movement, closing", "Opening this week = closing last week"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Start with what you already know",
              md: `About 70% of a small business's cash flow for the next 13 weeks is already knowable: invoices you have issued, bills you have received, payroll, rent, finance repayments and tax. Put those in first. Then estimate new sales cautiously. The known items alone will often reveal the problem weeks.`,
            },
            {
              type: "scenario",
              title: "Monthly or weekly?",
              situation: `Lerato runs a cleaning services business with 22 staff paid weekly on Fridays. Her bookkeeper produces a monthly cash forecast that shows a positive balance at the end of every month. Twice this year, Lerato has had to ask the bank for a temporary overdraft increase in the middle of the month.`,
              question: "What is the most likely problem with the forecast?",
              options: [
                {
                  text: "It is not long enough; she needs a 12-month forecast.",
                  quality: "ok",
                  feedback: "A longer view helps with planning, but it would not have shown the mid-month problem either. The issue is the granularity, not the length.",
                },
                {
                  text: "Monthly totals hide weekly timing: four weekly payrolls land before most clients pay at month-end.",
                  quality: "best",
                  feedback: "Exactly. With weekly wages and monthly client payments, the low point is mid-month, which a month-end balance never shows. A weekly forecast would show it clearly.",
                },
                {
                  text: "The bookkeeper is using profit figures instead of cash.",
                  quality: "poor",
                  feedback: "Possible, but nothing in the situation suggests it. Even an accurate monthly cash forecast would hide a mid-month dip.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A cash forecast shows what will be in the bank each week, which is what decides whether you can pay your bills.",
                "13 weeks gives enough warning to act while staying accurate enough to trust.",
                "Record cash in the week it moves, VAT-inclusive, and include every outflow, not just operating costs.",
                "Start with the items you already know; they often reveal the danger weeks on their own.",
              ],
            },
          ],
        },
        {
          id: "m2-building-the-forecast",
          title: "Building the forecast, step by step",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `On the first of December, Sipho sat down with his bookkeeper, his debtors list and his bank statements, and built his first 13-week forecast. Here is how he did it, in the order that works best.

**Step 1: Opening balance.** The bank showed **R85 000**. The overdraft limit is **R250 000**, so the business can go as low as minus R250 000 before payments start bouncing.

**Step 2: Fixed and known payments.** Rent and vehicle finance (R40 000 on the 1st of each month), payroll (R110 000 on the 25th, paid early on 22 December before the shutdown), a December bonus for staff (R55 000 in week 2), payroll taxes on the EMP201 (R18 000 early each month), Sipho's salary (R35 000 with payroll), and about R6 000 a week of other overheads.

**Step 3: Tax.** A VAT payment of about **R60 000** falls in week 9, at the end of January.

**Step 4: Supplier payments.** Existing bills from the creditors list, plus the stock Sipho knows he must buy in January for the February rush, when schools and businesses rebrand for the new year. That stock bill, R90 000, falls due in week 9.

**Step 5: Customer receipts.** From the debtors list, by customer and by how long each one actually takes to pay, not what the invoice says. Then new work, cautiously. December collections tail off; the workshop closes for two weeks over Christmas and New Year; collections recover slowly through January.`,
            },
            {
              type: "table",
              caption: "Bright Signs 13-week cash forecast from 1 December (R000, VAT-inclusive)",
              headers: ["Week", "Opening", "Receipts", "Payments", "Net", "Closing"],
              rows: [
                ["1", "85", "120", "106", "+14", "99"],
                ["2", "99", "110", "129", "-19", "80"],
                ["3", "80", "95", "46", "+49", "129"],
                ["4", "129", "40", "171", "-131", "-2"],
                ["5", "-2", "15", "43", "-28", "-30"],
                ["6", "-30", "45", "54", "-9", "-39"],
                ["7", "-39", "70", "51", "+19", "-20"],
                ["8", "-20", "80", "211", "-131", "-151"],
                ["9", "-151", "90", "196", "-106", "-257"],
                ["10", "-257", "110", "79", "+31", "-226"],
                ["11", "-226", "120", "56", "+64", "-162"],
                ["12", "-162", "130", "201", "-71", "-233"],
                ["13", "-233", "135", "96", "+39", "-194"],
                ["Total", "", "1 160", "1 439", "-279", ""],
              ],
            },
            {
              type: "text",
              md: `When Sipho saw the closing column, he went quiet. In **week 9**, at the end of January, the business would be at **minus R257 000**: R7 000 beyond its overdraft limit. That is the week the January stock bill, the VAT payment and the February rent all land, before the January payroll has been recovered from customers.

Look at what drives it:

- **Week 4** (Christmas week): payroll and Sipho's salary go out early, but customers have stopped paying.
- **Weeks 5 to 7**: the shutdown and a slow January. Receipts recover gradually, but not enough.
- **Week 8**: the January payroll.
- **Week 9**: the stock for the February rush, the VAT payment and rent, all together.

Two things are worth noticing. First, over the full 13 weeks, the business pays out R279 000 more than it collects. That is partly seasonal (December and January are slow; February and March are strong) and partly the slow collections you saw in Module 1. Second, without this forecast, Sipho would have discovered the problem when the bank started returning debit orders in late January.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "A simple spreadsheet layout",
              md: `You do not need special software. Put weeks across the top (Week 1 to Week 13, with the date each week starts) and lines down the side: receipts, then each payment line, then net movement, opening and closing balances. Add one row for the overdraft limit and use conditional formatting to turn the closing balance red when it falls below a level you choose. Many accounting packages have a cash forecast feature, but a spreadsheet you understand beats a feature you don't.`,
            },
            {
              type: "scenario",
              title: "How optimistic should receipts be?",
              situation: `Sipho's sales manager, Kagiso, reviews the forecast and says: "You have been far too cautious on receipts. We have R380 000 of quotes out and we usually win half of them. Put R190 000 of extra receipts into January and the problem goes away."`,
              question: "How should Sipho handle new sales in the forecast?",
              options: [
                {
                  text: "Add the R190 000 in January as Kagiso suggests; he knows the pipeline best.",
                  quality: "poor",
                  feedback: "Even if half the quotes are won, the work must be done and invoiced, and then customers take around 60 days to pay. Most of that cash would arrive in March or later. Optimistic receipts make the forecast comforting and useless.",
                },
                {
                  text: "Leave new sales out completely so the forecast is as conservative as possible.",
                  quality: "ok",
                  feedback: "Conservative is good, but leaving out all new sales will overstate the problem in the later weeks and may push Sipho into unnecessary cuts. Some realistic new business belongs in the forecast.",
                },
                {
                  text: "Include likely wins at a realistic rate, shifted to when the cash will really arrive after delivery and the usual payment delay, and keep the upside as a separate note.",
                  quality: "best",
                  feedback: "Right. A forecast should be the most likely outcome, timed by when cash moves. Keeping the optimistic case visible but separate lets Sipho plan for reality and treat good news as a bonus.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Build the forecast in order: opening balance, fixed payments, tax, suppliers, then customer receipts.",
                "Time receipts by when each customer actually pays, not by invoice date or invoice terms.",
                "Look for the low point and the weeks where several big payments coincide.",
                "Include new sales at a realistic rate and timing; keep the optimistic case separate.",
              ],
            },
          ],
        },
        {
          id: "m2-keeping-it-alive",
          title: "Keeping it alive: the weekly cash routine",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A forecast built once and filed away is worse than useless: it gives you false comfort. The value comes from **rolling** it forward every week. Each week, the oldest week drops off, a new week 13 is added, and every number in between is updated with what you now know.

Sipho set aside **Monday morning, 8:00 to 8:45**, before the workshop got busy. He was surprised how quickly it became routine.`,
            },
            {
              type: "framework",
              title: "The 45-minute Monday cash routine",
              steps: [
                { name: "1. Actuals in (10 minutes)", description: "Replace last week's forecast with what actually happened, from the bank statement. Check the closing balance matches the bank." },
                { name: "2. Variances (10 minutes)", description: "Compare last week's actual receipts and payments with what you forecast. Note any difference over a set amount (Sipho used R10 000) and why." },
                { name: "3. Roll forward (10 minutes)", description: "Add a new week 13. Update debtors, creditors and any changes to timing you have learnt about." },
                { name: "4. Find the low point (5 minutes)", description: "Where is the lowest closing balance in the next 13 weeks, and how far is it from your limit or your minimum buffer?" },
                { name: "5. Act (10 minutes)", description: "Decide the actions for this week: who to call for payment, which payments to time, what to discuss with the bank. Write them down." },
              ],
            },
            {
              type: "text",
              md: `The variance step is where you learn. In his first month, Sipho found that his forecast was consistently wrong in the same direction:

- **Receipts were late.** Two corporate customers he had forecast at 60 days were paying at 75 to 80, because their accounts departments only ran payments twice a month and needed a purchase order number on every invoice.
- **Small payments added up.** Fuel, courier fees and consumables ran about R2 500 a week above his estimate.

He adjusted the forecast and, more importantly, he fixed the causes: invoices now always carry the customer's order number. (Getting Paid: Working Capital covers invoicing and collections in detail.)

After eight weeks, his forecast for the next fortnight was usually within 5% of what happened. That is the point at which you can start to trust it for decisions.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "The forecast is a decision tool, not a report",
              md: `Before any significant cash decision (hiring, buying equipment, accepting a big order, taking a bonus), drop it into the forecast and see what happens to the low point. If Sipho had done this before buying the R350 000 printer outright, he would have seen the impact immediately and perhaps chosen to finance it over three years instead.`,
            },
            {
              type: "scenario",
              title: "A good week",
              situation: `Three weeks into the routine, a large customer unexpectedly pays R70 000 early. Sipho's closing balance for the week is R70 000 better than forecast. His workshop supervisor asks whether they can now order the new laminator they have been wanting, which costs R65 000.`,
              question: "What should Sipho do?",
              options: [
                {
                  text: "Buy it; the cash is in the bank and it is less than the windfall.",
                  quality: "poor",
                  feedback: "An early payment is usually a timing difference, not new money. That R70 000 was already in the forecast for a later week. Spending it simply moves the hole, and the January low point would get worse.",
                },
                {
                  text: "Update the forecast first: remove the R70 000 from the week it was expected, then see whether the low point can absorb a R65 000 purchase.",
                  quality: "best",
                  feedback: "Exactly. Early receipts improve this week but not the quarter. Only the forecast's low point tells Sipho whether the laminator is affordable now or should wait until after the February rush.",
                },
                {
                  text: "Never buy equipment while the forecast shows any negative weeks.",
                  quality: "ok",
                  feedback: "Prudent, but too rigid. Using an agreed overdraft for a short seasonal dip is normal. The question is whether the purchase keeps the low point safely within limits, not whether any week is negative.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cfs-weekly-routine",
              prompt: "When in your week could you protect 45 minutes for a cash routine? What usually gets in the way, and how will you guard against it?",
            },
            {
              type: "takeaways",
              items: [
                "A forecast only works if you roll it forward every week with actual figures.",
                "The variance review shows you where your assumptions are wrong and often reveals fixable causes.",
                "Find the low point every week and decide actions, not just numbers.",
                "Test every significant cash decision against the forecast before you commit.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "You invoice a customer R46 000 (including VAT) on 3 March. They usually pay 50 days after invoice. Where does this belong in your cash forecast?",
          options: [
            "As R46 000 in the week of 3 March",
            "As R40 000 in the week of 3 March, excluding VAT",
            "It does not belong in a cash forecast, only in the budget",
            "As R46 000 in the week about 50 days after 3 March, around late April",
          ],
          correctIndex: 3,
          explanation: "A cash forecast records money when it reaches the bank, at the amount that will actually move, which is VAT-inclusive. The VAT then appears as a separate payment to SARS.",
        },
        {
          id: "m2-q2",
          prompt: "Why is a weekly forecast more useful than a monthly one for most small businesses?",
          options: [
            "SARS requires weekly forecasts from VAT vendors",
            "It shows the specific weeks when large payments coincide before receipts arrive, which month-end balances can hide",
            "It is easier to prepare",
            "Banks only accept weekly forecasts",
          ],
          correctIndex: 1,
          explanation: "Cash crises happen in particular weeks. A month-end balance can look healthy while a mid-month low point breaches your limit.",
        },
        {
          id: "m2-q3",
          prompt: "In the weekly routine, last week's receipts were R35 000 below forecast for the third week running, always from the same two corporate customers. What is the best response?",
          options: [
            "Find out why those customers pay late, fix the cause if you can, and adjust their timing in the forecast",
            "Ignore it; forecasts are never exact",
            "Increase the forecast receipts in later weeks to make up the difference",
            "Stop forecasting receipts from those customers entirely",
          ],
          correctIndex: 0,
          explanation: "Consistent variances in one direction reveal a wrong assumption. Fix the cause (for example missing order numbers or payment-run timing) and reflect reality in the forecast.",
        },
        {
          id: "m2-q4",
          prompt: "Bright Signs' forecast shows a low point of minus R257 000 in week 9 against an overdraft limit of R250 000. It is now week 1. What does this mean?",
          options: [
            "The business is insolvent and should stop trading",
            "Nothing needs to happen until week 9",
            "There are eight weeks to act, for example by speeding up collections, timing payments or arranging funding",
            "The forecast must be wrong because the business is profitable",
          ],
          correctIndex: 2,
          explanation: "This is exactly why you forecast: a problem spotted eight weeks out can be solved calmly. A forecast breach is a warning, not a verdict.",
        },
      ],
    },

    // ---------- MODULE 3 ----------
    {
      id: "m3-lumpy-income-buffers",
      title: "Lumpy Income, Buffers and Early Warnings",
      summary:
        "Plan for seasonal and project-based income, build a cash buffer sized to your business, and set up early-warning signs so you see trouble weeks before it arrives.",
      lessons: [
        {
          id: "m3-lumpy-and-seasonal",
          title: "Living with lumpy and seasonal income",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Very few small businesses have smooth income. Most deal with one or both of these:

- **Seasonal income** follows the calendar. Bright Signs is slow in December and January, busy in February and March when schools and businesses rebrand, and busy again before the festive season. A tourism business peaks in summer holidays; a school uniform supplier peaks in January; an air-conditioning installer peaks in spring.
- **Lumpy income** follows projects. A builder, a consultant or a software developer may receive R200 000 one month and nothing the next, depending on when milestones are signed off.

The danger is that costs are smooth. Rent, salaries, finance repayments and your own living costs arrive every month whether or not the money does. Seasonal and lumpy businesses run out of cash in the troughs, usually just before the peak, when they also need to buy stock or hire for the busy season.`,
            },
            {
              type: "framework",
              title: "Four ways to manage uneven income",
              steps: [
                { name: "Map the pattern", description: "Look at two or three years of monthly bank receipts. Mark the troughs and peaks and how deep they are. Your memory is less reliable than your bank statements." },
                { name: "Save in the peaks", description: "Set aside a fixed share of receipts in strong months into the buffer account, so the troughs are pre-funded. Decide the percentage in advance, not when the money arrives." },
                { name: "Flex costs with the season", description: "Where you can, make costs follow income: casual or contract staff for peaks, leave taken in quiet months, stock bought closer to the busy season, supplier payment dates aligned with your receipts." },
                { name: "Smooth the income", description: "Retainers, maintenance contracts, deposits, milestone billing and off-season offers all bring some cash into the troughs." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Smoothing at Bright Signs",
              md: `Sipho looked at three years of bank statements. Every year, receipts in January were about 40% of a normal month, and every year he had borrowed to get through to March. He made three changes:

1. **Maintenance contracts:** he offered 15 corporate clients an annual signage maintenance plan, billed monthly. Six signed up, bringing in about R18 000 a month, every month.
2. **Early-bird rebranding:** schools that confirmed their February work by mid-November and paid a 50% deposit received a small discount, pulling some cash into December.
3. **Leave timing:** staff were encouraged to take annual leave in January rather than in the busy months, reducing overtime later.`,
            },
            {
              type: "scenario",
              title: "The December windfall",
              situation: `Zanele runs a small guest house in the Drakensberg. December and Easter are full; May to August are quiet. This December she has R180 000 in the bank after a record season. Her fixed costs, including two permanent staff, are about R45 000 a month, and quiet-season income averages R15 000 a month.`,
              question: "What is the best use of the December cash?",
              options: [
                {
                  text: "Renovate two rooms now so they can earn more next season.",
                  quality: "poor",
                  feedback: "Renovation might be a good investment, but she needs about R30 000 a month to cover the gap over the four quiet months, R120 000 in total. Spending the cash now risks borrowing to pay staff in winter.",
                },
                {
                  text: "Ring-fence enough to cover the quiet-season gap in a separate account, then decide what, if anything, is left for investment.",
                  quality: "best",
                  feedback: "Right. The four quiet months need about R120 000 (R30 000 a month gap). Ring-fencing that first means the peak pays for the trough. What remains can go to the renovation or a buffer.",
                },
                {
                  text: "Pay herself a large bonus; the season was a record.",
                  quality: "poor",
                  feedback: "A record December is not spare money if a predictable winter gap follows. Seasonal businesses must judge the year, not the month.",
                },
                {
                  text: "Keep it all in the operating account and see how things go.",
                  quality: "ok",
                  feedback: "Better than spending it, but money in the operating account tends to get spent. Moving the winter reserve to a separate account makes the plan stick.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Seasonal and lumpy businesses usually fail in the troughs, often just before the busy season.",
                "Map the real pattern from several years of bank statements, not memory.",
                "Save a fixed share in peaks, flex costs where possible, and smooth income with retainers, deposits and milestones.",
                "Judge a seasonal business over the full year, not the best month.",
              ],
            },
          ],
        },
        {
          id: "m3-cash-buffer",
          title: "Building a cash buffer",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A cash buffer is money set aside for the things you cannot forecast: a key customer going under, a machine breaking, a strike that delays deliveries, load-shedding hitting production, a pandemic. It is the difference between a bad month and a business-ending month.

How big should it be? There is no single answer, but a useful starting point is **a number of weeks of your fixed costs**: the costs you must pay even if no money comes in.`,
            },
            {
              type: "table",
              caption: "Bright Signs: monthly fixed costs for buffer sizing",
              headers: ["Fixed cost", "Monthly (R)"],
              rows: [
                ["Salaries and wages", "110 000"],
                ["Payroll taxes (PAYE, UIF, SDL paid over)", "18 000"],
                ["Owner salary", "35 000"],
                ["Rent and vehicle finance", "40 000"],
                ["Other overheads", "26 000"],
                ["Total monthly fixed costs", "229 000"],
              ],
            },
            {
              type: "framework",
              title: "Sizing your buffer",
              steps: [
                { name: "Stable income, many customers", description: "4 to 6 weeks of fixed costs may be enough. No single customer loss can hurt you badly." },
                { name: "Seasonal or lumpy income", description: "8 to 12 weeks, or enough to cover your deepest trough, whichever is larger." },
                { name: "Concentrated customers", description: "If one customer is more than about a quarter of your revenue, add enough to cover the time it would take to replace them." },
                { name: "High fixed costs or long cash cycle", description: "Lean towards the top of the range. The more you must pay before you are paid, the more cushion you need." },
              ],
            },
            {
              type: "text",
              md: `For Bright Signs, with seasonal income and a 60-day cash cycle, Sipho set a target of **eight weeks of fixed costs**: about **R420 000** (R229 000 × 12 ÷ 52 × 8, rounded). That felt impossible when the business was heading into its overdraft. So he broke it into stages:

1. **First milestone:** stop relying on the overdraft for normal months. The overdraft becomes the emergency backup, not the working account.
2. **Second milestone:** two weeks of fixed costs (about R105 000) in the buffer account.
3. **Then:** add 5% of every customer receipt to the buffer until it reaches eight weeks.

At about R1.4 million of quarterly receipts once the business is through its slow season, 5% adds roughly R70 000 a quarter. The full buffer would take a couple of years, which is realistic, and each stage makes the business safer.

An overdraft or credit facility is not a buffer. The bank can reduce or withdraw it, often exactly when your business looks weakest. Think of an agreed facility as the second line of defence, behind your own cash.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "The SARS account is not your buffer",
              md: `It is tempting to count the money sitting in your tax holding account as part of your cushion. Don't. VAT collected and payroll taxes withheld are owed to SARS on fixed dates, and late payment attracts penalties and interest. Treat that money as already spent.`,
            },
            {
              type: "scenario",
              title: "Buffer or growth?",
              situation: `Thabo's IT support business has built a buffer of R150 000, about six weeks of fixed costs. A competitor is retiring and offers Thabo his client list and two staff for R140 000, paid upfront. The clients would add about R40 000 a month in profit after six months.`,
              question: "How should Thabo think about this?",
              options: [
                {
                  text: "Use the buffer. The deal pays back in under a year and growth opportunities are rare.",
                  quality: "ok",
                  feedback: "The deal may well be good, but using almost the whole buffer leaves the business exposed for the six months before the new clients pay off, exactly when it has taken on two extra salaries.",
                },
                {
                  text: "Turn it down; the buffer must never be touched.",
                  quality: "poor",
                  feedback: "A buffer that can never be used is just idle money. The real question is how to fund a good opportunity without leaving the business defenceless.",
                },
                {
                  text: "Model the deal in the forecast, then negotiate staged payments or fund part of it, so the buffer stays at a safe minimum.",
                  quality: "best",
                  feedback: "Right. Asking the seller to take payment in instalments linked to client retention, or funding part of it, keeps the buffer intact while capturing the opportunity. The forecast shows the minimum he can safely keep.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A cash buffer protects you against what you cannot forecast.",
                "Size it in weeks of fixed costs: more for seasonal, concentrated or long-cycle businesses.",
                "Build it in stages, with a fixed share of receipts, starting with getting off the overdraft for normal months.",
                "An overdraft is a second line of defence, not a buffer, and SARS money is never part of it.",
              ],
            },
          ],
        },
        {
          id: "m3-early-warnings",
          title: "Early-warning signs",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Cash crises rarely arrive without warning. The signs are usually visible weeks or months ahead, but owners are busy and the signs are easy to explain away: "January is always slow", "they always pay eventually", "we'll catch up in March".

The fix is to decide in advance which signs you will watch and what level counts as a warning. Then you check them weekly as part of your cash routine.`,
            },
            {
              type: "table",
              caption: "Sipho's early-warning dashboard",
              headers: ["Indicator", "How to check", "Warning level for Bright Signs"],
              rows: [
                ["Forecast low point", "Lowest closing balance in the 13-week forecast", "Within R50 000 of the overdraft limit"],
                ["Debtors over 60 days", "Aged debtors report", "More than 20% of total debtors"],
                ["Largest customer's share", "Sales by customer, last 3 months", "Any one customer above 25% of sales"],
                ["Days in overdraft", "Bank statements", "More than 10 days in a month outside the seasonal trough"],
                ["Supplier pressure", "Calls, stop-supply notices, COD demands", "Any supplier moving you to cash on delivery"],
                ["Tax account shortfall", "Tax holding balance versus what is owed", "Any shortfall at all"],
                ["Quotes and orders", "Value of new orders confirmed in the last 4 weeks", "Below 75% of the same period last year"],
              ],
            },
            {
              type: "text",
              md: `Some of the most important warning signs are behavioural rather than numerical. Watch for these in yourself:

- You avoid opening the banking app.
- You start paying whichever supplier shouts loudest.
- You dip into the tax account "just for this week".
- You chase sales you know are marginal because you need the cash.
- You stop doing the weekly forecast because the numbers are depressing.

These are the moments the forecast matters most. The course **Founder Resilience** deals with the pressure of carrying a business through difficult periods.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Talk to your bank before you need to",
              md: `Banks dislike surprises far more than they dislike problems. If your forecast shows a breach in eight weeks, call your relationship manager now with the forecast and your plan. A business that says "here is the gap, here is why, and here is how we will close it" is in a much stronger position than one asking for an emergency increase on a Friday afternoon.`,
            },
            {
              type: "scenario",
              title: "Explaining it away",
              situation: `Bright Signs' aged debtors report shows that debts over 60 days have risen from 12% to 26% of total debtors in three months. Kagiso, the sales manager, says it is just the season: "Everyone pays slowly over Christmas. It will sort itself out in February."`,
              question: "What should Sipho do?",
              options: [
                {
                  text: "Accept the explanation; Kagiso knows the customers.",
                  quality: "poor",
                  feedback: "Seasonality may explain part of it, but the number has doubled past the warning level. Waiting until February means the cash arrives, if at all, after the week 9 low point.",
                },
                {
                  text: "Check last year's figures for the same months, and look at which customers make up the overdue amount.",
                  quality: "best",
                  feedback: "Right. Comparing with the same period last year separates seasonality from a real problem, and the customer breakdown shows whether one or two accounts are driving it. Either way he can act now.",
                },
                {
                  text: "Immediately put all overdue customers on stop and hand them to a collections agency.",
                  quality: "ok",
                  feedback: "Firm action may be needed for some accounts, but doing it across the board before understanding the cause risks damaging good customer relationships over a seasonal blip.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cfs-warning-signs",
              prompt: "Choose three early-warning indicators for your business and set a warning level for each. Which of them, if any, is already flashing?",
            },
            {
              type: "takeaways",
              items: [
                "Cash problems usually show warning signs weeks or months ahead.",
                "Decide in advance which indicators you will watch and what level is a warning.",
                "Behavioural signs, such as avoiding the bank app or dipping into tax money, matter as much as the numbers.",
                "Talk to your bank early, with a forecast and a plan.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "A business has monthly fixed costs of R130 000 and wants a buffer of six weeks of fixed costs. Roughly how much should it aim for?",
          options: ["R130 000", "R65 000", "R180 000", "R780 000"],
          correctIndex: 2,
          explanation: "R130 000 × 12 ÷ 52 = R30 000 a week. Six weeks is about R180 000.",
        },
        {
          id: "m3-q2",
          prompt: "A school uniform supplier earns most of its income in January and is short of cash every November. Which is the most effective structural fix?",
          options: [
            "Ask the bank for a larger overdraft each November",
            "Save a fixed share of the January peak in a separate account to fund the following months' costs and stock",
            "Cut prices in November to attract more sales",
            "Stop buying stock until January",
          ],
          correctIndex: 1,
          explanation: "Seasonal businesses should let the peak fund the trough. Ring-fencing a fixed share of peak receipts is the structural fix; an overdraft is at best a backup.",
        },
        {
          id: "m3-q3",
          prompt: "Why should an agreed overdraft not be treated as your cash buffer?",
          options: [
            "Because the bank can reduce or withdraw it, often when the business looks weakest",
            "Because overdrafts are illegal for small businesses",
            "Because overdraft money cannot be used to pay wages",
            "Because SARS counts it as income",
          ],
          correctIndex: 0,
          explanation: "A facility is the bank's decision, not yours. It can be cut back when you most need it, so it is a second line of defence behind your own cash.",
        },
        {
          id: "m3-q4",
          prompt: "Which of these is the strongest early-warning sign of a cash problem?",
          options: [
            "Revenue this month is lower than last month",
            "A competitor has opened nearby",
            "Your accountant is late with the annual financial statements",
            "A key supplier has moved you to cash on delivery and debts over 60 days have doubled",
          ],
          correctIndex: 3,
          explanation: "Supplier pressure and a sharp rise in overdue debtors are direct signs that cash is tightening on both sides. A single month's revenue dip may just be normal variation.",
        },
      ],
    },

    // ---------- MODULE 4 ----------
    {
      id: "m4-when-cash-is-tight",
      title: "When Cash Is Tight, and Paying Yourself",
      summary:
        "The levers available when the forecast shows a gap, in the order to pull them, from timing and renegotiation to cuts and short-term finance. Then how to pay yourself in a way the business can sustain.",
      lessons: [
        {
          id: "m4-timing-and-renegotiating",
          title: "First levers: timing and renegotiating",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `When the forecast shows a gap, owners often jump straight to the most dramatic options: retrenchments, a loan, or selling equipment. Start instead with the levers that are fastest, cheapest and least damaging. Usually that means changing the **timing** of cash, in and out, by talking to people.`,
            },
            {
              type: "framework",
              title: "The cash lever ladder",
              intro: "Work from the top down. Each rung is more costly or more damaging than the one above.",
              steps: [
                { name: "1. Collect what you are owed", description: "Chase overdue debts, ask for early payment on large invoices, and invoice completed work immediately." },
                { name: "2. Bring receipts forward", description: "Ask for deposits on new work, bill milestones as they are reached, and offer a small discount for early payment where the maths works." },
                { name: "3. Time payments sensibly", description: "Agree revised payment dates with suppliers before the due date, spread large purchases, delay non-essential spending." },
                { name: "4. Cut costs", description: "Remove discretionary spending, pause hiring, renegotiate contracts. Covered in the next lesson." },
                { name: "5. Short-term finance", description: "Use or extend an agreed facility, or finance specific assets or invoices. Also covered next." },
              ],
            },
            {
              type: "text",
              md: `Sipho worked down the ladder in week 1, with eight weeks to go before his week 9 low point:

1. **Collect:** two customers owed a combined **R60 000** that was more than 60 days overdue. He had forecast it in weeks 10 and 11. He phoned both personally, resent the invoices with the correct order numbers, and agreed payment within two weeks. The R60 000 moved to **week 3**.
2. **Bring receipts forward:** for the February school rush, he asked for 50% deposits on confirmed orders. Several schools agreed, moving **R45 000** of receipts from week 11 to **week 8**.
3. **Time payments:** he called his vinyl supplier, explained the seasonal squeeze, and asked to pay the January stock bill in two parts. The supplier agreed to take half in week 9 and half 30 days later, moving **R45 000** to **week 12**.
4. **His own pay:** Sipho deferred half of his January salary, **R17 500**, to week 13.`,
            },
            {
              type: "table",
              caption: "Bright Signs forecast before and after timing levers (closing balance, R000)",
              headers: ["Week", "Before", "After"],
              rows: [
                ["3", "129", "189"],
                ["7", "-20", "40"],
                ["8", "-151", "-28.5"],
                ["9", "-257", "-89.5"],
                ["11", "-162", "-99.5"],
                ["12", "-233", "-215.5"],
                ["13", "-194", "-194"],
              ],
            },
            {
              type: "text",
              md: `The week 9 crisis disappeared: from minus R257 000 to minus R89 500. The new low point is week 12, at minus R215 500, still within the R250 000 limit, but with only R34 500 of headroom.

Look at the last row. **The closing balance in week 13 is exactly the same**, minus R194 000. Every lever Sipho pulled changed *when* cash moved, not *how much*. Timing levers buy you time. They do not fix a business that consistently pays out more than it collects. For that, Sipho needed to collect faster as a matter of routine, hold less stock and look at his pricing, which is the work of Getting Paid: Working Capital and Pricing for Profit.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "How to ask a supplier for time",
              md: `Call before the payment is due, not after. Be specific: "We have a seasonal dip in January. Could we pay R45 000 on the 29th and the balance of R45 000 thirty days later?" Offer something in return if you can: a firm order for the next season, or paying the second part by debit order. Then do exactly what you promised. Suppliers will help a customer who is honest and reliable; they stop supplying one who goes quiet.`,
            },
            {
              type: "scenario",
              title: "Who gets paid late?",
              situation: `Mandla runs a small engineering workshop. His forecast shows he can pay only R80 000 of the R130 000 due this month. The bills are: staff wages R60 000, PAYE and UIF R12 000, steel supplier R35 000 (his only local source), a software subscription R3 000, and a once-off consultant's invoice R20 000.`,
              question: "Which approach is best?",
              options: [
                {
                  text: "Pay wages, PAYE and UIF in full, and agree a payment plan with the consultant and the steel supplier before the due dates.",
                  quality: "best",
                  feedback: "Right. Staff and SARS come first: wages because the business depends on its people, payroll taxes because they are not your money and penalties apply. That is R72 000. The remaining R8 000 and an early, honest conversation can keep the supplier and consultant on side.",
                },
                {
                  text: "Pay the steel supplier and wages; delay PAYE until next month because SARS is less urgent.",
                  quality: "poor",
                  feedback: "Payroll taxes are money withheld from employees and held for SARS. Delaying them attracts penalties and interest and is a serious compliance failure. It should be the last thing you delay, not the first.",
                },
                {
                  text: "Pay everyone a proportional share of what they are owed.",
                  quality: "ok",
                  feedback: "It feels fair, but it short-pays staff and SARS, the two you can least afford to fall behind with, while giving partial payment to creditors who might have happily agreed to wait.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Start with the fastest, cheapest levers: collect what you are owed and bring receipts forward.",
                "Agree new payment dates with suppliers before the due date, specifically and honestly.",
                "Timing levers move the low point but do not change the end balance; they buy time to fix the underlying problem.",
                "When cash is short, protect wages and SARS payments first.",
              ],
            },
          ],
        },
        {
          id: "m4-cuts-and-finance",
          title: "Cutting costs and short-term finance",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `If timing levers do not close the gap, or if the forecast shows that the business pays out more than it collects month after month, you need levers that change the amounts: cutting costs, and, carefully, borrowing.

**Cutting costs well** means cutting what does not hurt the business's ability to earn. Owners under pressure often cut the wrong things first: marketing that brings in next quarter's customers, maintenance that prevents breakdowns, or their best staff.`,
            },
            {
              type: "framework",
              title: "Where to cut, in order",
              steps: [
                { name: "Discretionary and forgotten spend", description: "Unused software subscriptions, duplicate services, memberships, entertainment, premium versions of tools. Go through three months of bank statements line by line." },
                { name: "Renegotiable contracts", description: "Insurance, telecoms, rent, equipment leases, cleaning and security. Ask for better terms or shop around; many suppliers would rather discount than lose you." },
                { name: "Variable costs that do not earn", description: "Overtime on low-margin work, rush courier fees caused by poor planning, waste and rework." },
                { name: "Paused investment", description: "Delay non-essential equipment, refits and hires until the forecast improves." },
                { name: "People costs, last and with care", description: "Reduced hours, unpaid leave by agreement, or retrenchments are serious steps with legal requirements. Get advice before acting. See Hiring Your First People and Legal Essentials for Owners." },
              ],
            },
            {
              type: "text",
              md: `Sipho's line-by-line review found about **R7 500 a month** in savings without touching anyone's job: two software subscriptions nobody used, a phone contract that was far more than the business needed, and courier costs caused by ordering materials at the last minute. Small, but R90 000 a year is real money, and it was permanent.

**Short-term finance** can be a sensible bridge for a timing gap, as long as you know exactly how and when it will be repaid. It is dangerous when it covers a business that is losing money, because it postpones the problem and adds interest.`,
            },
            {
              type: "table",
              caption: "Common short-term finance options for small businesses",
              headers: ["Option", "Good for", "Watch out for"],
              rows: [
                ["Bank overdraft", "Short seasonal dips you can see in the forecast", "Can be reduced or withdrawn; easy to drift into permanent use"],
                ["Revolving credit or business loan", "Funding a planned need over months", "Fixed repayments that add to your outflows; security or personal suretyship often required"],
                ["Asset finance", "Equipment and vehicles, spreading cost over the asset's life", "Commits you to repayments for years; you may not own the asset until the end"],
                ["Invoice finance (factoring or discounting)", "Businesses with creditworthy business customers on long terms", "Fees reduce your margin; some customers dislike being contacted by a financier"],
                ["Supplier credit", "Stock for a seasonal peak", "Must be agreed in advance; stretching terms without agreement damages the relationship"],
                ["Owner loan to the business", "Bridging a short gap with your own savings", "Document it properly; only lend what you can afford to lose"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Read the cost and the conditions",
              md: `Every finance product has a cost, often more than the headline rate once fees are added, and many require a personal suretyship from you as owner. That means your house and savings can be at risk if the business fails. Compare the full cost, read the conditions, and get independent advice before signing. The course **Funding Your Business in SA** covers finance options in more depth.`,
            },
            {
              type: "text",
              md: `In hindsight, Sipho's biggest mistake was paying R350 000 cash for the printer. Financing it over three years would have cost some interest, but would have spread the cash outflow over the same period in which the printer was earning money, and Bright Signs would have entered December with roughly R250 000 more in the bank. A good rule is to **match the funding to the asset**: long-lived assets with long-term finance, short-term gaps with short-term facilities, and never pay for long-term assets out of working capital unless you have plenty to spare.`,
            },
            {
              type: "scenario",
              title: "The fast loan offer",
              situation: `Bright Signs receives an online offer: "R150 000 business cash advance, approved in 24 hours, no paperwork. Repay from a fixed share of your card and EFT receipts." The total repayment is R195 000 over six months. Sipho's forecast shows he will stay within his overdraft after the timing levers, with R34 500 of headroom at the low point.`,
              question: "What should Sipho do?",
              options: [
                {
                  text: "Take it as extra security; more cash is always safer.",
                  quality: "poor",
                  feedback: "R45 000 of cost for six months of R150 000 is very expensive money, and the repayments come straight off his receipts, which worsens the forecast. Borrowing he does not need is not security.",
                },
                {
                  text: "Decline for now, but talk to his bank about a modest, temporary overdraft increase for the February peak, using the forecast to show the need and the repayment.",
                  quality: "best",
                  feedback: "Right. The forecast shows a small, temporary gap in headroom, not a funding crisis. A bank that sees a credible forecast is often willing to help at a far lower cost. The fast loan is a last resort, not a first.",
                },
                {
                  text: "Decline and never consider any form of borrowing.",
                  quality: "ok",
                  feedback: "Declining this offer is right, but ruling out all borrowing is too rigid. A sensible, well-priced facility matched to a known seasonal gap is a normal business tool.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Cut costs that do not affect your ability to earn first; people costs last, with advice.",
                "A line-by-line review of bank statements usually finds permanent savings.",
                "Short-term finance is for timing gaps with a clear repayment, not for covering ongoing losses.",
                "Match funding to the asset: do not pay for long-lived equipment from working capital.",
                "Check the full cost and any personal suretyship before signing any finance agreement.",
              ],
            },
          ],
        },
        {
          id: "m4-paying-yourself",
          title: "Paying yourself sustainably",
          minutes: 12,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General education, not tax advice",
              md: `How you pay yourself (salary, director's fees, drawings or dividends) has tax consequences that depend on your business structure and personal circumstances. Discuss the mix with a registered tax practitioner. This lesson is about the cash discipline, not the tax treatment.`,
            },
            {
              type: "text",
              md: `Owners tend to pay themselves in one of two unhealthy ways. Some take whatever is in the account when they need it, which starves the business. Others take almost nothing for years "until the business can afford it", which is unsustainable and hides whether the business really works. A business that only survives because its owner works for free is not yet a viable business.

Remember what Sipho found when he separated his accounts: he thought he was paying himself R35 000 a month, but he was actually taking about R48 000, in small amounts, whenever he needed something. Over a year, that was about **R156 000** more than he had planned, almost a third of the business's profit, taken out in a way that never appeared in any plan.`,
            },
            {
              type: "framework",
              title: "A sustainable owner's pay",
              steps: [
                { name: "Set a base pay", description: "A fixed monthly amount, paid on a fixed day, that covers your essential personal costs. Put it in the forecast like any other salary." },
                { name: "Test it against the forecast", description: "Your base pay must fit within the forecast without pushing the low point past your limit in a normal quarter. If it doesn't, either the pay is too high or the business has a deeper problem to fix." },
                { name: "Add a profit share later", description: "Once the buffer is in place, take a share of profit periodically, for example quarterly, after the forecast confirms the cash is genuinely spare." },
                { name: "Never in between", description: "No ad hoc withdrawals. If you need more, change the base pay deliberately, not by dipping in." },
              ],
            },
            {
              type: "text",
              md: `Sipho set his base pay at **R35 000 a month**, paid with payroll on the 25th. He checked it against the forecast: in a normal quarter it fitted comfortably; in the December to February trough it was tight, which is why he deferred half of his January pay. He agreed with himself that any profit share would only start once the buffer reached its second milestone, and would be decided quarterly from the forecast, not from the bank balance on the day.

Two things made this work. He told his family the number, so the household budget was built on R35 000, not on whatever happened to be in the account. And he stopped carrying the business bank card in his personal wallet.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Pay yourself what the job is worth, eventually",
              md: `When you price your products and plan your budget, include a realistic market salary for the work you do as owner-manager, even if you cannot take all of it yet. Otherwise your prices and your profit are flattering you, and the business will struggle the day it has to pay someone else to do your job. See **Pricing for Profit** and **Budgeting & Planning**.`,
            },
            {
              type: "scenario",
              title: "The good quarter",
              situation: `It is the end of March. February and March were Bright Signs' best months ever. The bank shows R210 000. The buffer account has R60 000 against a second milestone of R105 000. The forecast shows the next low point in July at R40 000 above zero. Sipho's spouse suggests he finally takes the R100 000 profit share he has earned.`,
              question: "What is the most sustainable decision?",
              options: [
                {
                  text: "Take R100 000; he has earned it after a hard year.",
                  quality: "poor",
                  feedback: "He may have earned it, but the forecast shows July at R40 000. Taking R100 000 now would push July well into overdraft and leave the buffer short of its milestone.",
                },
                {
                  text: "Top the buffer up to its R105 000 milestone first, then take a smaller profit share that keeps the July low point safely positive.",
                  quality: "best",
                  feedback: "Right. This follows the plan he set: buffer first, then profit share decided from the forecast. A smaller share now, with more later, rewards him without undoing a year of work.",
                },
                {
                  text: "Take nothing and put all R210 000 in the buffer.",
                  quality: "ok",
                  feedback: "Safe for the business, but not sustainable for the owner. A plan that never rewards you tends to be abandoned. A modest share, within the forecast, keeps the discipline alive.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cfs-owner-pay",
              prompt: "Look at the last three months of withdrawals from your business. What did you actually take, compared with what you think you take? What fixed base pay could your forecast support?",
            },
            {
              type: "takeaways",
              items: [
                "Ad hoc withdrawals starve the business and hide what you really take.",
                "Set a fixed base pay on a fixed day, and test it against your forecast.",
                "Add profit shares only once the buffer is in place, decided from the forecast, not the day's balance.",
                "Price and plan with a realistic owner's salary, even if you cannot take it all yet.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "Your forecast shows a gap in six weeks. Which action should you normally take first?",
          options: [
            "Retrench a staff member",
            "Apply for a short-term business loan",
            "Sell a vehicle",
            "Chase overdue customer payments and ask for deposits on new work",
          ],
          correctIndex: 3,
          explanation: "Collecting what you are owed and bringing receipts forward are the fastest, cheapest and least damaging levers. Cuts and finance come later on the ladder.",
        },
        {
          id: "m4-q2",
          prompt: "After pulling several timing levers, Sipho's week 9 balance improved by R167 500, but his week 13 balance did not change. Why?",
          options: [
            "Timing levers change when cash moves, not the total amount over the period",
            "The forecast was built incorrectly",
            "The overdraft limit absorbed the difference",
            "Customers paid less than expected",
          ],
          correctIndex: 0,
          explanation: "Collecting early, taking deposits and deferring payments all move cash between weeks. They buy time but do not change the total collected or paid over the forecast.",
        },
        {
          id: "m4-q3",
          prompt: "A business wants to buy a R400 000 machine expected to last eight years. It has R450 000 in the bank and a long cash cycle. What is generally the soundest approach?",
          options: [
            "Pay cash, because interest is always a waste",
            "Delay the purchase until the business has R1 million in the bank",
            "Consider financing the machine over a period linked to its useful life, so working capital is preserved",
            "Use the overdraft to buy it",
          ],
          correctIndex: 2,
          explanation: "Matching funding to the asset keeps working capital for day-to-day needs. Paying cash would leave only R50 000 for a business with a long cash cycle; an overdraft is short-term funding for a long-term asset.",
        },
        {
          id: "m4-q4",
          prompt: "An owner takes money from the business account whenever personal bills come in, averaging about R40 000 a month. What is the best change?",
          options: [
            "Keep doing this, but only when the bank balance is above R100 000",
            "Set a fixed base pay on a fixed day that fits the forecast, and stop ad hoc withdrawals",
            "Take nothing until the business has a full year's buffer",
            "Take a large annual dividend instead",
          ],
          correctIndex: 1,
          explanation: "A fixed, forecast-tested base pay gives the business predictability and the owner a reliable income. Profit shares can be added later once the buffer is in place.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "final-q1",
        prompt: "A design studio made a profit of R600 000 last year, yet its bank balance fell by R80 000. Its clients now take 75 days to pay instead of 45, and it bought new computers for cash. What best explains the result?",
        options: [
          "The studio must have hidden losses",
          "VAT was included in profit",
          "Depreciation reduced the cash balance",
          "Slower collections tied up cash in debtors, and the computer purchase took cash that will only reach profit over several years",
        ],
        correctIndex: 3,
        explanation: "Longer debtor days and cash purchases of assets are two classic reasons profit and cash diverge. Depreciation is non-cash; it is added back, not deducted.",
      },
      {
        id: "final-q2",
        prompt: "A furniture maker holds materials for 45 days, gets paid by customers 30 days after delivery, and pays suppliers in 30 days. What is its cash conversion cycle, and what does it mean?",
        options: [
          "45 days: it funds each order for about a month and a half from its own cash",
          "15 days: suppliers fund most of the cycle",
          "105 days: it waits over three months for every sale",
          "Zero: customers and suppliers balance out",
        ],
        correctIndex: 0,
        explanation: "45 + 30 - 30 = 45 days. The business must fund about 45 days of costs before it gets its cash back, so growth will need more cash.",
      },
      {
        id: "final-q3",
        prompt: "In building a 13-week cash forecast, which of these should NOT be the basis for timing customer receipts?",
        options: [
          "Each customer's actual payment history",
          "The date on the invoice",
          "Agreed deposit dates on new orders",
          "Known payment-run dates at large customers",
        ],
        correctIndex: 1,
        explanation: "A cash forecast is about when money reaches the bank. Invoice dates and stated terms are often not when customers actually pay.",
      },
      {
        id: "final-q4",
        prompt: "Your forecast shows a comfortable balance at every month-end, but you have needed emergency overdraft increases mid-month twice this year. What should you change first?",
        options: [
          "Extend the forecast to 24 months",
          "Switch to a weekly forecast so the mid-month low points become visible",
          "Ask your accountant for more frequent financial statements",
          "Increase prices",
        ],
        correctIndex: 1,
        explanation: "Monthly totals hide weekly timing. A weekly forecast shows the specific weeks when outflows bunch before receipts arrive.",
      },
      {
        id: "final-q5",
        prompt: "During your weekly cash routine you notice receipts have been below forecast by about R20 000 every week for a month. What is the most useful next step?",
        options: [
          "Investigate which customers are paying later than assumed and why, then fix causes and update the timing",
          "Leave the forecast unchanged; it averages out",
          "Add R20 000 a week to future receipts to compensate",
          "Stop doing the weekly routine because the forecast is unreliable",
        ],
        correctIndex: 0,
        explanation: "Consistent variances signal wrong assumptions. Finding and fixing the cause improves both the forecast and the cash itself.",
      },
      {
        id: "final-q6",
        prompt: "A landscaping business earns 70% of its income between September and March. It runs short of cash every winter. Which plan addresses the root cause?",
        options: [
          "Borrow every winter and repay in summer",
          "Cut prices in winter to stimulate demand",
          "Map the seasonal pattern, ring-fence a fixed share of summer receipts for winter, and introduce winter maintenance contracts",
          "Lay off all staff each winter",
        ],
        correctIndex: 2,
        explanation: "Saving in the peak, flexing where possible and smoothing income with recurring contracts tackle the seasonal pattern itself rather than patching it each year.",
      },
      {
        id: "final-q7",
        prompt: "A business has monthly fixed costs of R260 000, highly seasonal income and one customer worth 35% of sales. Which buffer target is most appropriate?",
        options: [
          "About two weeks of fixed costs, roughly R120 000",
          "No buffer; an overdraft is enough",
          "About four weeks, roughly R240 000",
          "Towards the top of the range, for example 10 to 12 weeks, roughly R600 000 to R720 000, built in stages",
        ],
        correctIndex: 3,
        explanation: "Seasonality and customer concentration both call for a larger cushion. R260 000 × 12 ÷ 52 = R60 000 a week, so 10 to 12 weeks is R600 000 to R720 000, built gradually.",
      },
      {
        id: "final-q8",
        prompt: "The money in your tax holding account is R90 000. Your forecast low point is R30 000 above your overdraft limit. How should you treat the R90 000 when assessing your safety margin?",
        options: [
          "Count it in full, since it is in your name",
          "Count half, because SARS only needs part of it",
          "Exclude it; it is owed to SARS on fixed dates",
          "Use it to pay suppliers and catch up later",
        ],
        correctIndex: 2,
        explanation: "VAT collected and payroll taxes withheld belong to SARS. Counting them as your cushion is how owners end up with penalties and interest.",
      },
      {
        id: "final-q9",
        prompt: "Which combination of signs is the strongest warning that a cash squeeze is developing?",
        options: [
          "One slow month and a new competitor",
          "Rising debtors over 60 days, more days in overdraft outside the usual trough, and a supplier asking for cash on delivery",
          "Staff asking for a pay review",
          "Your accountant recommending a change of year-end",
        ],
        correctIndex: 1,
        explanation: "These indicators show cash tightening from customers, the bank and suppliers at once, well beyond normal fluctuation.",
      },
      {
        id: "final-q10",
        prompt: "You can pay only R100 000 of R160 000 due this month: wages R70 000, PAYE and UIF R15 000, a key supplier R50 000, a marketing agency R25 000. What is the most responsible plan?",
        options: [
          "Pay the supplier and marketing agency so the business keeps growing, and delay wages by a week",
          "Pay wages and payroll taxes in full, then agree in advance how the supplier and agency will be paid over the coming weeks",
          "Pay everyone 62.5% of what they are owed",
          "Delay the PAYE and UIF, as SARS can wait",
        ],
        correctIndex: 1,
        explanation: "Staff and SARS come first: R85 000. The remaining R15 000 plus early, honest payment plans protect the supplier and agency relationships.",
      },
      {
        id: "final-q11",
        prompt: "A business is profitable but has a three-week cash gap each year before its peak season. It is offered a fast cash advance costing R30 000 on R100 000 over four months. Its bank has offered a temporary facility increase at a much lower cost. What should it do?",
        options: [
          "Take the cash advance because it is faster",
          "Take both for extra security",
          "Use the bank facility for the known, temporary gap, with repayment shown in the forecast",
          "Avoid both and stop buying stock for the peak",
        ],
        correctIndex: 2,
        explanation: "A known, short, seasonal gap is exactly what a well-priced facility is for. Expensive fast finance should be a last resort.",
      },
      {
        id: "final-q12",
        prompt: "An owner has a fixed base pay of R30 000. After a strong quarter the bank shows R250 000, the buffer is below target and the forecast shows a low point of R50 000 in three months. What is the most sustainable approach to a profit share?",
        options: [
          "Top up the buffer first, then take a modest profit share that keeps the forecast low point safely positive",
          "Take R200 000 now, as the quarter was strong",
          "Never take a profit share while the business has any debt",
          "Increase base pay to R60 000 a month permanently",
        ],
        correctIndex: 0,
        explanation: "Profit shares should come after the buffer and be sized using the forecast low point. A permanent pay increase based on one strong quarter is risky.",
      },
    ],
  },
};

export default course;
