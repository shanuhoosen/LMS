import type { CourseContent } from "../schema";

/*
 * Running case: Highveld Home Supplies (Pty) Ltd, a fictional Gauteng distributor of
 * hardware and home-improvement products. Financial year ends 28 February.
 * All figures in R million. The three statements reconcile:
 *   Net profit 6.1; dividends 0.6; retained earnings 25.5 -> 31.0
 *   PPE 14.0 + capex 4.0 - depreciation 2.0 = 16.0
 *   Cash 4.0 + operating (-5.1) + investing (-4.0) + financing (+6.4) = 1.3
 */

const course: CourseContent = {
  slug: "reading-the-numbers",
  description: `You do not need to be an accountant to understand your organisation's numbers, but you do need to understand them to be taken seriously when decisions are made. Budgets, pricing, hiring, supplier terms and investment proposals all end up in the financial statements. People who can read those statements ask better questions, make stronger cases and spot trouble earlier.

**Reading the Numbers** is a practical course for non-finance professionals. We follow a single fictional company, Highveld Home Supplies, through a full year: its income statement, balance sheet and cash flow statement, line by line, with every figure reconciled. You will see how a business can grow revenue and still make less profit, and how it can be profitable and still run out of cash. You will learn the handful of ratios that matter most and how to read a set of accounts in fifteen minutes.

Most importantly, you will learn to connect the numbers to everyday decisions: what a discount, a hire, a bulk stock purchase or a change in payment terms does to each statement. By the end, financial reports will stop being something you nod through in meetings and become a tool you use.`,
  outcomes: [
    "Explain what the income statement, balance sheet and cash flow statement each show, and how they connect",
    "Read an income statement and calculate gross, operating and net margins",
    "Interpret a balance sheet, including working capital, liquidity and debt levels",
    "Explain why profit and cash differ, and trace the difference through the cash flow statement",
    "Calculate debtor, inventory and creditor days and explain what they mean for cash",
    "Review a set of financial statements quickly using a structured approach and a handful of key ratios",
    "Predict how everyday business decisions will show up in each of the three statements",
  ],
  audience: [
    "Managers and team leaders who own a budget or contribute to financial decisions",
    "Specialists in sales, operations, HR, marketing or IT who want to understand finance conversations",
    "Professionals preparing for a first management role or a business-facing position",
    "Small business owners who want to read their own accounts with confidence",
  ],
  modules: [
    // ───────────────────────── MODULE 1 ─────────────────────────
    {
      id: "m1-how-the-numbers-fit",
      title: "How the Numbers Fit Together",
      summary:
        "Three financial statements tell one story from three angles: performance over a period, position at a point in time, and the movement of cash. This module introduces each statement, the basic accounting ideas behind them, and the running case used throughout the course.",
      lessons: [
        {
          id: "m1-three-statements-one-story",
          title: "Three statements, one story",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Every organisation that reports its finances produces three core statements. Each answers a different question, and none of them is enough on its own.

- The **income statement** (also called the profit and loss statement, or P&L) answers: *did we make a profit over this period?* It covers a span of time, usually a month, quarter or year.
- The **balance sheet** (or statement of financial position) answers: *what do we own and owe at this moment?* It is a snapshot taken on a single date.
- The **cash flow statement** answers: *where did our cash come from and where did it go during this period?*

A helpful comparison is your own finances. Your income statement is your salary minus your living expenses for the year. Your balance sheet lists your house, car and savings against your bond and car loan on 31 December. Your cash flow statement shows why your bank balance changed, including things that are not "expenses", such as paying a deposit on a car or receiving a loan.`,
            },
            {
              type: "table",
              caption: "What each statement tells you",
              headers: ["Statement", "Question it answers", "Time frame", "Typical lines"],
              rows: [
                ["Income statement", "Did we make a profit?", "A period (e.g. 1 March to 28 February)", "Revenue, cost of sales, operating expenses, profit"],
                ["Balance sheet", "What do we own and owe?", "A single date (e.g. 28 February)", "Assets, liabilities, equity"],
                ["Cash flow statement", "Where did the cash go?", "A period", "Operating, investing and financing cash flows"],
              ],
            },
            {
              type: "text",
              md: `The statements are linked. Profit from the income statement flows into the balance sheet (as retained earnings, part of equity). The cash flow statement explains the change in the cash line on the balance sheet from one year to the next. If you understand those links, you can usually work out what happened in a business even when the detail is overwhelming.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Highveld Home Supplies",
              md: `Throughout this course we follow **Highveld Home Supplies (Pty) Ltd**, a fictional distributor of hardware and home-improvement products. It buys from manufacturers and importers and sells to independent hardware stores and building contractors across Gauteng. Its financial year ends on **28 February**.

In the year to February 2025 (FY2025), Highveld grew revenue from **R105 million to R120 million**. The sales team celebrated. The managing director, Thandi Mokoena, was worried: the company's bank balance had fallen from R4.0 million to R1.3 million, and the bank was asking questions. By the end of the course, you will be able to explain exactly why.`,
            },
            {
              type: "scenario",
              title: "Who is right?",
              situation: `At Highveld's management meeting, the sales director says: "Revenue is up 14%. This was our best year ever." The financial manager replies: "Our cash is down by two-thirds and we have had to extend the overdraft. I would not call it our best year." The MD turns to you, the operations manager, and asks for your view.`,
              question: "What is the most insightful response?",
              options: [
                {
                  text: "The sales director is right; revenue growth is what matters most for a growing business.",
                  quality: "poor",
                  feedback:
                    "Revenue is only one part of the story. Growth that consumes more cash than it generates can put a business at risk, even if sales look excellent. Ignoring the cash position is how growing companies get into trouble.",
                },
                {
                  text: "The financial manager is right; cash is the only number that matters.",
                  quality: "ok",
                  feedback:
                    "Cash is critical, but it is not the only measure. A business can have a temporary cash dip because it is investing sensibly for growth. You need the income statement and balance sheet as well to tell a healthy investment from a problem.",
                },
                {
                  text: "They may both be right. We need to look at all three statements: whether profit grew with revenue, and where the cash went on the balance sheet.",
                  quality: "best",
                  feedback:
                    "This recognises that each statement shows one angle. Revenue growth, profit and cash can move in different directions. The useful next step is to trace where the cash went, which this course will do, line by line.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The income statement shows performance over a period; the balance sheet shows position at a date; the cash flow statement shows cash movements over a period.",
                "No single statement tells the full story; they must be read together.",
                "Profit flows into equity on the balance sheet, and the cash flow statement explains the change in cash.",
                "Revenue growth, profit and cash can move in different directions.",
              ],
            },
          ],
        },
        {
          id: "m1-accounting-ideas",
          title: "The accounting ideas you actually need",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `You do not need to know debits and credits to read financial statements. You do need four ideas, because they explain most of the confusion non-finance professionals experience.`,
            },
            {
              type: "framework",
              title: "Four ideas behind every set of accounts",
              steps: [
                {
                  name: "Accrual accounting",
                  description:
                    "Revenue is recorded when it is earned (usually when goods or services are delivered), and expenses when they are incurred, not when cash changes hands. This is why profit and cash differ.",
                },
                {
                  name: "Matching",
                  description:
                    "Costs are recorded in the same period as the revenue they help produce. If Highveld sells a box of tiles in January, the cost of those tiles is recorded in January too, even if it paid the supplier in November.",
                },
                {
                  name: "The accounting equation",
                  description:
                    "Assets = Liabilities + Equity. Everything a business owns was funded either by borrowing (liabilities) or by owners (equity, including profits kept in the business). The balance sheet always balances because of this.",
                },
                {
                  name: "Capital versus operating spend",
                  description:
                    "Spending that creates an asset lasting more than a year (a truck, a building, a major system) is recorded on the balance sheet and spread across its useful life as depreciation. Day-to-day spending is an expense in the period.",
                },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Accruals in action",
              md: `In February 2025, Highveld delivers a **R500 000** order to a building contractor on 60-day terms.

- **Income statement (FY2025):** revenue of R500 000 is recorded in February, along with the cost of the goods sold.
- **Balance sheet (28 Feb 2025):** a trade receivable (debtor) of R500 000 appears, because the customer owes Highveld money.
- **Cash:** nothing arrives until April, which is in the *next* financial year.

The sale makes FY2025 look more profitable without adding a cent to the bank account that year.`,
            },
            {
              type: "text",
              md: `Two further points trip people up regularly.

**Revenue excludes VAT.** When Highveld invoices R115 000 including VAT at 15%, its revenue is R100 000. The R15 000 belongs to SARS and is shown as a liability until it is paid over. If you compare your sales figures to finance's revenue and they never match, VAT is often the reason.

**Depreciation is not a cash payment.** If Highveld buys a delivery truck for R1.2 million expected to last six years, the cash leaves when the truck is bought. The income statement shows a depreciation charge of R200 000 a year for six years (R1.2 million ÷ 6). Profit falls gradually; cash fell all at once. This matters when someone quotes EBITDA, which you will meet in Module 2.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "When you hear \"budget\", ask \"which kind?\"",
              md: `Many organisations have separate operating budgets (for expenses that hit the income statement) and capital budgets (for assets that go on the balance sheet). A R400 000 software licence paid annually is usually operating spend; a R400 000 warehouse racking system is usually capital. Knowing the difference helps you put requests in the right place and explains why finance may treat them differently.`,
            },
            {
              type: "scenario",
              title: "The year-end push",
              situation: `It is mid-February. Highveld's sales team is close to its annual target. A sales manager proposes shipping R2 million of stock to three loyal customers now, on extended 120-day terms, so the sales count in FY2025. The customers have agreed but say they are unlikely to sell the stock until winter.`,
              question: "What is the most commercially sound view?",
              options: [
                {
                  text: "Do it. Revenue and profit will be higher this year, which helps everyone.",
                  quality: "poor",
                  feedback:
                    "This pulls next year's sales into this year and ties up R2 million in debtors for four months while cash is already tight. It may also breach accounting rules if customers have the right to return unsold goods. Hitting the target this way creates a problem for next year.",
                },
                {
                  text: "Ship it, but on normal 60-day terms.",
                  quality: "ok",
                  feedback:
                    "Shorter terms help cash, but the underlying issue remains: customers do not need the stock yet. They may pay late or ask to return it, and next year's sales will be lower because this demand has been brought forward.",
                },
                {
                  text: "Decline the artificial push. Report the real position honestly and focus on customers who need stock now.",
                  quality: "best",
                  feedback:
                    "Under accrual accounting, revenue should reflect genuine sales. Stuffing the channel inflates this year's numbers, damages next year's, worsens cash and can erode trust with customers and finance. Honest reporting with a clear plan is more valuable to leadership than a cosmetically met target.",
                },
              ],
            },
            {
              type: "reflection",
              key: "rtn-m1-profit-vs-cash",
              prompt:
                "Think of a decision in your area that would increase profit this year but reduce cash, or the reverse. What is it, and who in your organisation would care most about each effect?",
            },
            {
              type: "takeaways",
              items: [
                "Under accrual accounting, revenue and expenses are recorded when earned or incurred, not when cash moves.",
                "Assets = Liabilities + Equity is why the balance sheet always balances.",
                "Revenue excludes VAT, and depreciation spreads the cost of long-lived assets over time.",
                "Pulling sales forward to hit targets distorts both profit and cash.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "Which statement shows what an organisation owns and owes on a specific date?",
          options: ["Income statement", "Cash flow statement", "Balance sheet", "Budget"],
          correctIndex: 2,
          explanation:
            "The balance sheet is a snapshot at a single date, listing assets, liabilities and equity. The income statement and cash flow statement cover a period of time.",
        },
        {
          id: "m1q2",
          prompt: "Highveld delivers goods worth R300 000 (excluding VAT) on 25 February, on 60-day terms. Its year ends 28 February. Which is correct for FY2025?",
          options: [
            "Revenue of R300 000 is recorded, and a debtor of R300 000 appears on the balance sheet",
            "Nothing is recorded until cash arrives",
            "Revenue is recorded only when the customer pays in April",
            "The cash balance increases by R300 000",
          ],
          correctIndex: 0,
          explanation:
            "Under accrual accounting, revenue is recorded when goods are delivered. Because the customer has not yet paid, the amount owed appears as a trade receivable (debtor). Cash only arrives in the next financial year.",
        },
        {
          id: "m1q3",
          prompt: "A company buys equipment for R900 000 with a useful life of five years. What is the annual depreciation charge, assuming it is spread evenly?",
          options: ["R900 000", "R450 000", "R90 000", "R180 000"],
          correctIndex: 3,
          explanation:
            "R900 000 ÷ 5 years = R180 000 per year. The full R900 000 leaves the bank when the equipment is bought, but the income statement spreads the cost over the asset's life.",
        },
        {
          id: "m1q4",
          prompt: "You invoice a customer R230 000 including 15% VAT. What revenue will appear in the income statement?",
          options: ["R230 000", "R200 000", "R195 500", "R264 500"],
          correctIndex: 1,
          explanation:
            "Revenue excludes VAT. R230 000 ÷ 1.15 = R200 000. The R30 000 VAT is owed to SARS. A common error is to subtract 15% of R230 000 (giving R195 500), but VAT is 15% of the price excluding VAT, not of the total.",
        },
      ],
    },
    // ───────────────────────── MODULE 2 ─────────────────────────
    {
      id: "m2-income-statement",
      title: "The Income Statement",
      summary:
        "The income statement shows how revenue turns into profit, layer by layer. This module walks through Highveld's statement line by line, explains the margins that matter, and highlights the traps that catch people out.",
      lessons: [
        {
          id: "m2-line-by-line",
          title: "From revenue to net profit, line by line",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `An income statement is a waterfall. It starts with revenue at the top and subtracts costs in layers until it reaches net profit at the bottom (which is why net profit is called "the bottom line"). Each layer tells you something different about the business.

Here is Highveld's income statement for the last two years.`,
            },
            {
              type: "table",
              caption: "Highveld Home Supplies: income statement (R million)",
              headers: ["Line", "FY2025", "FY2024"],
              rows: [
                ["Revenue", "120.0", "105.0"],
                ["Cost of sales", "(78.0)", "(66.2)"],
                ["**Gross profit**", "**42.0**", "**38.8**"],
                ["Staff costs", "(18.0)", "(16.0)"],
                ["Rent and occupancy", "(6.0)", "(5.6)"],
                ["Marketing", "(2.4)", "(2.0)"],
                ["Other administration", "(3.6)", "(3.2)"],
                ["Depreciation", "(2.0)", "(1.8)"],
                ["**Operating profit (EBIT)**", "**10.0**", "**10.2**"],
                ["Interest expense", "(1.6)", "(1.0)"],
                ["**Profit before tax**", "**8.4**", "**9.2**"],
                ["Income tax (27%)", "(2.3)", "(2.5)"],
                ["**Net profit**", "**6.1**", "**6.7**"],
              ],
            },
            {
              type: "framework",
              title: "The four layers of profit",
              steps: [
                {
                  name: "Revenue",
                  description: "Income from the organisation's main activities, excluding VAT. Sometimes called turnover or sales.",
                },
                {
                  name: "Gross profit = revenue − cost of sales",
                  description:
                    "Cost of sales covers the direct cost of what was sold: for Highveld, the purchase price of goods plus inbound freight. Gross profit shows how much the core trading activity earns before overheads.",
                },
                {
                  name: "Operating profit = gross profit − operating expenses",
                  description:
                    "Operating expenses are the costs of running the business: people, premises, marketing, systems, depreciation. Operating profit, also called EBIT (earnings before interest and tax), shows how well the business is run, regardless of how it is financed.",
                },
                {
                  name: "Net profit = operating profit − interest − tax",
                  description:
                    "What is left for the owners after lenders and SARS have been paid. It can be kept in the business (retained earnings) or paid out as dividends.",
                },
              ],
            },
            {
              type: "text",
              md: `Now read the story. Revenue rose by R15 million, or **14.3%** (15 ÷ 105). Yet operating profit fell slightly, from R10.2 million to R10.0 million, and net profit fell by R0.6 million.

Where did the extra revenue go? Two places stand out:

1. **Cost of sales grew faster than revenue**: up 17.8% (11.8 ÷ 66.2) against revenue growth of 14.3%. Highveld kept less of each rand of sales.
2. **Interest expense rose by 60%**, from R1.0 million to R1.6 million. The company borrowed more. You will see why when we reach the balance sheet and cash flow.

Operating expenses also grew by R3.4 million (from R28.6 million to R32.0 million), mostly staff costs. That is roughly in line with revenue growth, so overheads are not the main problem here.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Always read two columns",
              md: `A single year's income statement tells you very little. Is R6.1 million of profit good? It depends on last year, on revenue, and on what the business set out to achieve. Always compare with the prior year, the budget, or both. Changes and ratios are where the insight lives.`,
            },
            {
              type: "reflection",
              key: "rtn-m2-own-pl",
              prompt:
                "Which lines of your organisation's income statement does your team most influence? Do you know roughly how large those lines are and how they changed last year?",
            },
            {
              type: "takeaways",
              items: [
                "The income statement is a waterfall from revenue to net profit, with each layer revealing something different.",
                "Gross profit shows trading performance; operating profit (EBIT) shows how well the business is run; net profit is what is left for owners.",
                "Always compare with a prior period or budget; the changes tell the story.",
                "Highveld grew revenue by 14.3%, but net profit fell because cost of sales and interest grew faster.",
              ],
            },
          ],
        },
        {
          id: "m2-margins",
          title: "Margins: what they reveal",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Rand figures tell you size. **Margins** tell you efficiency. A margin expresses a level of profit as a percentage of revenue, so you can compare across years and against similar businesses regardless of size.

- **Gross margin** = gross profit ÷ revenue
- **Operating margin** = operating profit ÷ revenue
- **Net margin** = net profit ÷ revenue`,
            },
            {
              type: "table",
              caption: "Highveld's margins",
              headers: ["Margin", "FY2025", "FY2024", "Change"],
              rows: [
                ["Gross margin", "42.0 ÷ 120.0 = 35.0%", "38.8 ÷ 105.0 = 37.0%", "−2.0 percentage points"],
                ["Operating margin", "10.0 ÷ 120.0 = 8.3%", "10.2 ÷ 105.0 = 9.7%", "−1.4 points"],
                ["Net margin", "6.1 ÷ 120.0 = 5.1%", "6.7 ÷ 105.0 = 6.4%", "−1.3 points"],
              ],
            },
            {
              type: "text",
              md: `A two-point fall in gross margin may sound small. It is not. On R120 million of revenue, each percentage point of gross margin is worth **R1.2 million**. If Highveld had kept its FY2024 gross margin of 37%, gross profit would have been R44.4 million instead of R42.0 million: **R2.4 million more**, which is more than enough to have increased operating profit rather than seeing it fall.

So what caused the drop? Gross margin falls when selling prices fall relative to buying prices. The usual suspects are:

- **Discounting** to win volume or match competitors.
- **Mix shift**: selling more of lower-margin products or to lower-margin customers.
- **Input cost increases** not passed on to customers, such as a weaker rand making imports more expensive.
- **Waste, shrinkage or write-offs** of damaged or obsolete stock.

At Highveld, the investigation found two causes. The sales team had offered an average 4% discount to large contractors to win new accounts, and the rand had weakened against the dollar, making imported power tools dearer. Each explained roughly half of the decline.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Percentage points versus percent",
              md: `When gross margin goes from 37% to 35%, it has fallen by **2 percentage points**, which is a **5.4% relative decline** (2 ÷ 37). Mixing these up causes real confusion in meetings. Finance people will usually say "points" or "basis points" (one basis point is 0.01 percentage points) to be precise.`,
            },
            {
              type: "scenario",
              title: "The discount that won the account",
              situation: `Highveld's top salesperson, Pieter, won a new contractor account worth R8 million a year by offering 6% off list price. The usual gross margin on that product range is 30%. Pieter argues that the account "adds R8 million of revenue, so it is clearly worth it". The sales director asks you to assess the deal.`,
              question: "What is the most accurate assessment?",
              options: [
                {
                  text: "It is a good deal; R8 million of revenue is significant growth.",
                  quality: "poor",
                  feedback:
                    "Revenue is not the measure of value. A 6% discount on a 30% margin product cuts the margin to about 25.5%, so most of the benefit depends on whether the extra gross profit covers the extra cost to serve, and whether existing customers will demand the same terms.",
                },
                {
                  text: "Work out the gross profit: before the discount, R8 million at list would earn about R2.4 million. At 6% off, revenue falls to R7.52 million while cost stays at R5.6 million, so gross profit is about R1.9 million. Then compare that with the cost to serve and the risk of other customers asking for the same discount.",
                  quality: "best",
                  feedback:
                    "This is the right analysis. The list-price value of the goods is R8 million with a cost of R5.6 million (70%). The discount removes R480 000, leaving gross profit of R1.92 million and a margin of 25.5%. It may still be a good account, but the decision should rest on gross profit after cost to serve, and on the precedent it sets.",
                },
                {
                  text: "Reject it; discounting is always bad for margin.",
                  quality: "ok",
                  feedback:
                    "Discounting does reduce margin, but a lower-margin account can still add profit if it covers its costs and uses spare capacity. A blanket rule against discounts is simpler than the right answer, which depends on the numbers.",
                },
                {
                  text: "Accept it, and raise prices for smaller customers to compensate.",
                  quality: "poor",
                  feedback:
                    "Penalising smaller, often more profitable, customers to fund a discount for a large one risks losing them to competitors. It treats the symptom and could make the overall margin problem worse.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Margins express profit as a percentage of revenue, allowing fair comparisons across time and between businesses.",
                "Small changes in gross margin are worth large amounts: at Highveld, one point equals R1.2 million.",
                "Gross margin falls through discounting, mix shift, unrecovered input costs or waste.",
                "Distinguish percentage points from percent changes to avoid confusion.",
              ],
            },
          ],
        },
        {
          id: "m2-income-statement-traps",
          title: "Traps in the income statement",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Income statements are carefully prepared, but they are easy to misread. Here are the traps that most often mislead intelligent non-specialists.`,
            },
            {
              type: "framework",
              title: "Five income statement traps",
              steps: [
                {
                  name: "Confusing revenue growth with success",
                  description: "Revenue can grow while profit shrinks, as at Highveld. Always check whether profit grew at least as fast as revenue.",
                },
                {
                  name: "Ignoring one-off items",
                  description:
                    "A large gain from selling a building, or a once-off retrenchment cost, can distort a year. Look for lines labelled \"exceptional\", \"non-recurring\" or \"other income\", and ask what profit would be without them.",
                },
                {
                  name: "Treating EBITDA as cash",
                  description:
                    "EBITDA (earnings before interest, tax, depreciation and amortisation) is popular because it strips out financing and accounting choices. But businesses still pay interest and tax and must replace assets. EBITDA can make capital-hungry businesses look healthier than they are.",
                },
                {
                  name: "Forgetting that profit is not cash",
                  description: "A business can report profit and still be short of cash, because of credit sales, stock building and capital spending. Module 4 covers this in detail.",
                },
                {
                  name: "Comparing margins across different models",
                  description: "A software company's 75% gross margin and a supermarket's 22% are both normal. Compare margins with similar businesses, not across industries.",
                },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Highveld's EBITDA",
              md: `Highveld's EBITDA is operating profit plus depreciation: **R10.0 million + R2.0 million = R12.0 million** in FY2025. In FY2024 it was R10.2 million + R1.8 million = **R12.0 million**. Flat EBITDA, while net profit fell 9% and cash fell by R2.7 million. A presentation quoting only EBITDA would say "stable performance". The full picture says otherwise.`,
            },
            {
              type: "text",
              md: `One-off items deserve particular attention because they can move profit in either direction. Suppose a logistics company reports net profit of R14 million, up from R9 million. Buried in "other income" is a R6 million gain from selling an old depot. Without it, profit would have been about R8 million, so the underlying business actually went backwards. The reverse also happens: a company that spends R5 million restructuring may report a poor year even though its ongoing business has improved.

The question to ask is always: **what is the sustainable, repeatable level of profit?** That is what matters for planning, valuing a business or setting targets.`,
            },
            {
              type: "scenario",
              title: "Evaluating an acquisition target",
              situation: `Highveld is considering buying a smaller competitor, Vaal Building Supplies. Vaal's owner presents a summary showing EBITDA of R4.5 million and says the business is "worth at least six times EBITDA, so R27 million". You notice that Vaal's delivery fleet is twelve years old and its depreciation charge is unusually low. Vaal also has a R10 million bank loan.`,
              question: "What should you flag to Highveld's MD?",
              options: [
                {
                  text: "Accept the valuation; six times EBITDA is a common benchmark for distributors.",
                  quality: "poor",
                  feedback:
                    "Valuation benchmarks are a starting point, not an answer. An ageing fleet means large replacement spending is coming, which EBITDA ignores. Accepting the number without adjusting for that would overpay.",
                },
                {
                  text: "EBITDA ignores the fleet that will soon need replacing and the debt that comes with the business. Ask for operating profit, a fleet replacement estimate and the cash flow statement before discussing price.",
                  quality: "best",
                  feedback:
                    "This identifies two of the EBITDA traps: capital spending that is coming, and financing costs. A twelve-year-old fleet may need several million rand of investment soon, and the R10 million loan must be repaid or taken over. Looking beyond EBITDA protects Highveld from overpaying.",
                },
                {
                  text: "Ask for Vaal's revenue growth rate to see if the multiple is justified.",
                  quality: "ok",
                  feedback:
                    "Growth affects value, but it is not the most pressing issue here. You have already spotted signs that EBITDA overstates the cash the business generates. Growth figures would not correct that.",
                },
              ],
            },
            {
              type: "reflection",
              key: "rtn-m2-traps",
              prompt:
                "Which of the five traps have you seen in reports or presentations at work? What question could you have asked to get to the real picture?",
            },
            {
              type: "takeaways",
              items: [
                "Revenue growth without profit growth is not success.",
                "Strip out one-off items to find the sustainable level of profit.",
                "EBITDA ignores interest, tax and asset replacement, so it can flatter capital-hungry businesses.",
                "Compare margins only with businesses that have similar models.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "A business has revenue of R40 million, cost of sales of R26 million and operating expenses of R9 million. What is its operating margin?",
          options: ["35.0%", "22.5%", "12.5%", "65.0%"],
          correctIndex: 2,
          explanation:
            "Gross profit = R40m − R26m = R14m. Operating profit = R14m − R9m = R5m. Operating margin = R5m ÷ R40m = 12.5%. The 35% option is the gross margin (R14m ÷ R40m).",
        },
        {
          id: "m2q2",
          prompt: "Gross margin falls from 40% to 37% on revenue of R50 million. Roughly how much gross profit has been lost compared with keeping the old margin?",
          options: ["R1.5 million", "R3.0 million", "R0.3 million", "R18.5 million"],
          correctIndex: 0,
          explanation:
            "3 percentage points × R50 million = R1.5 million. At 40%, gross profit would be R20 million; at 37%, it is R18.5 million. R18.5 million is the new gross profit, not the amount lost.",
        },
        {
          id: "m2q3",
          prompt: "A company's net profit rose from R9 million to R14 million, but the increase includes a R6 million gain from selling property. What is the best interpretation?",
          options: [
            "Performance improved by R5 million",
            "The property sale should be ignored completely",
            "The company is now permanently more profitable",
            "Underlying profit was about R8 million, so the ongoing business actually declined",
          ],
          correctIndex: 3,
          explanation:
            "Removing the once-off gain leaves about R8 million (R14m − R6m), which is below last year's R9 million. One-off items must be stripped out to judge sustainable performance. (Strictly, the gain may have been taxed, so the adjustment is approximate, but the conclusion holds.)",
        },
        {
          id: "m2q4",
          prompt: "Why can EBITDA be misleading for a business with a large, ageing vehicle fleet?",
          options: [
            "EBITDA includes too many costs",
            "EBITDA excludes depreciation, so it ignores the cost of replacing the assets the business depends on",
            "EBITDA is always lower than net profit",
            "EBITDA cannot be calculated for logistics businesses",
          ],
          correctIndex: 1,
          explanation:
            "Depreciation is the accounting cost of using up assets. A fleet business must replace vehicles to keep operating, so excluding that cost overstates the cash the business can truly generate. EBITDA is always higher than net profit, not lower.",
        },
      ],
    },
    // ───────────────────────── MODULE 3 ─────────────────────────
    {
      id: "m3-balance-sheet",
      title: "The Balance Sheet",
      summary:
        "The balance sheet shows what the business owns, what it owes and what belongs to its owners on a single date. This module explains each section, then focuses on working capital, the area where everyday decisions most directly affect the balance sheet and cash.",
      lessons: [
        {
          id: "m3-reading-the-balance-sheet",
          title: "Assets, liabilities and equity",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The balance sheet rests on one equation: **Assets = Liabilities + Equity**.

- **Assets** are resources the business controls that will bring future benefit: cash, stock, money owed by customers, vehicles, equipment, property.
- **Liabilities** are obligations to others: money owed to suppliers, the bank, SARS and employees.
- **Equity** is what is left for the owners: the money they put in plus profits kept in the business over the years (retained earnings).

Both assets and liabilities are split into **current** (expected to turn into cash or be paid within twelve months) and **non-current** (longer term). This split matters because it tells you whether the business can meet its short-term obligations.`,
            },
            {
              type: "table",
              caption: "Highveld Home Supplies: balance sheet at 28 February (R million)",
              headers: ["", "2025", "2024"],
              rows: [
                ["Property, plant and equipment", "16.0", "14.0"],
                ["**Non-current assets**", "**16.0**", "**14.0**"],
                ["Inventory (stock)", "26.0", "18.0"],
                ["Trade receivables (debtors)", "19.7", "13.0"],
                ["Cash", "1.3", "4.0"],
                ["**Current assets**", "**47.0**", "**35.0**"],
                ["**Total assets**", "**63.0**", "**49.0**"],
                ["Trade payables (creditors)", "12.0", "10.5"],
                ["Bank overdraft", "6.0", "1.0"],
                ["**Current liabilities**", "**18.0**", "**11.5**"],
                ["Long-term bank loan", "12.0", "10.0"],
                ["**Total liabilities**", "**30.0**", "**21.5**"],
                ["Share capital", "2.0", "2.0"],
                ["Retained earnings", "31.0", "25.5"],
                ["**Total equity**", "**33.0**", "**27.5**"],
                ["**Total liabilities and equity**", "**63.0**", "**49.0**"],
              ],
            },
            {
              type: "text",
              md: `Read the changes, not just the totals:

- **Inventory rose by R8.0 million (44%)**, far faster than revenue (14%). Highveld is holding much more stock relative to sales.
- **Debtors rose by R6.7 million (52%)**. Customers owe a lot more, again faster than sales grew.
- **Cash fell by R2.7 million**, and the **overdraft rose by R5.0 million**. The bank is funding the gap.
- **Retained earnings rose by R5.5 million**: net profit of R6.1 million less R0.6 million paid out as dividends. This is the link between the income statement and the balance sheet.
- **Property, plant and equipment rose by R2.0 million**: Highveld bought R4.0 million of new assets (mainly delivery vehicles and racking) and depreciated R2.0 million.

The picture is becoming clear. Highveld's profit has not disappeared; it has been converted into stock and debtors, and then some.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Balance sheet values are not market values",
              md: `Most assets are shown at what they cost, less depreciation, not at what they would sell for. A warehouse bought in 2005 may be worth far more than its balance sheet value; obsolete stock may be worth far less. Equity is therefore not the same as what the business is worth. Treat the balance sheet as a careful record, not a price tag.`,
            },
            {
              type: "framework",
              title: "Three questions to ask of any balance sheet",
              steps: [
                { name: "Can it pay its bills?", description: "Compare current assets with current liabilities, and look at how much is actual cash." },
                { name: "How is it funded?", description: "Compare debt (loans and overdrafts) with equity. More debt means more fixed interest and repayment obligations." },
                { name: "What is changing fastest?", description: "Lines growing much faster or slower than revenue usually point to the most important story." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Assets = Liabilities + Equity, and the balance sheet always balances.",
                "Current items turn into cash or must be paid within twelve months; non-current items are longer term.",
                "Retained earnings link the income statement to the balance sheet.",
                "At Highveld, profit has been absorbed by rising stock and debtors, funded by a growing overdraft.",
              ],
            },
          ],
        },
        {
          id: "m3-working-capital",
          title: "Working capital: where cash gets stuck",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `**Working capital** is the money tied up in running the business day to day. The simplest working definition is:

**Working capital = inventory + debtors − creditors**

For Highveld at February 2025, that is R26.0m + R19.7m − R12.0m = **R33.7 million**, up from R20.5 million a year earlier. That R13.2 million increase had to be funded from somewhere, and it was: from profit, from cash in the bank and from the overdraft.

The most practical way to analyse working capital is in **days**, because days connect directly to decisions people make about stock levels and payment terms.`,
            },
            {
              type: "table",
              caption: "Highveld's working capital days",
              headers: ["Measure", "Formula", "FY2025", "FY2024"],
              rows: [
                ["Debtor days", "Debtors ÷ revenue × 365", "19.7 ÷ 120.0 × 365 ≈ 60 days", "13.0 ÷ 105.0 × 365 ≈ 45 days"],
                ["Inventory days", "Inventory ÷ cost of sales × 365", "26.0 ÷ 78.0 × 365 ≈ 122 days", "18.0 ÷ 66.2 × 365 ≈ 99 days"],
                ["Creditor days", "Creditors ÷ cost of sales × 365", "12.0 ÷ 78.0 × 365 ≈ 56 days", "10.5 ÷ 66.2 × 365 ≈ 58 days"],
                ["**Cash conversion cycle**", "Debtor days + inventory days − creditor days", "**≈ 126 days**", "**≈ 86 days**"],
              ],
            },
            {
              type: "text",
              md: `The **cash conversion cycle** is the number of days between paying suppliers and getting paid by customers. At Highveld it lengthened by about **40 days** in one year. In practical terms, each rand of sales now ties up cash for over four months.

What happened behind the numbers?

- **Debtor days rose from 45 to 60.** To win the new contractor accounts, sales offered 60- and 90-day terms instead of the standard 30. Credit control also fell behind on chasing overdue accounts.
- **Inventory days rose from 99 to 122.** The purchasing team bought large quantities of imported power tools ahead of expected price increases, and some product lines sold more slowly than forecast.
- **Creditor days stayed flat.** Highveld pays its suppliers on similar terms as before, so there was no offset.

Each of these was a reasonable-sounding decision made by a different team. Together, they tied up roughly R13 million.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "What one day is worth",
              md: `At Highveld, one day of debtors is worth about **R330 000** (R120 million ÷ 365). Cutting debtor days from 60 back to 45 would release about **R4.9 million** in cash. One day of inventory is worth about R214 000 (R78 million ÷ 365). These "value of a day" figures are a powerful way to make working capital real for non-finance colleagues.`,
            },
            {
              type: "text",
              md: `Two simple **liquidity ratios** complete the picture:

- **Current ratio** = current assets ÷ current liabilities. Highveld: 47.0 ÷ 18.0 = **2.6** (2024: 35.0 ÷ 11.5 = 3.0).
- **Quick ratio** = (current assets − inventory) ÷ current liabilities. Highveld: 21.0 ÷ 18.0 = **1.2** (2024: 17.0 ÷ 11.5 = 1.5).

A current ratio of 2.6 looks comfortable. But most of the current assets are stock and debtors, not cash. Highveld has just R1.3 million in the bank against R18 million of short-term obligations. Ratios are useful signals, but always look at what sits inside them.`,
            },
            {
              type: "scenario",
              title: "The big customer wants 90 days",
              situation: `Highveld's largest contractor customer, buying about R14.6 million a year, currently pays in 30 days. Its procurement head asks for 90-day terms, saying a competitor has offered them. The sales director wants to agree to protect the account. Highveld's overdraft costs 11.75% a year.`,
              question: "What is the best way to frame the decision?",
              options: [
                {
                  text: "Agree immediately; losing the account would cost R14.6 million in revenue.",
                  quality: "poor",
                  feedback:
                    "The account's value is its profit, not its revenue, and agreeing without understanding the cost could make the account far less attractive. The request should be quantified first.",
                },
                {
                  text: "Quantify it: 60 extra days on R14.6 million a year ties up about R2.4 million (R14.6m ÷ 365 × 60), costing about R280 000 a year in overdraft interest. Compare that with the account's gross profit and negotiate, for example 45 days or a price adjustment for longer terms.",
                  quality: "best",
                  feedback:
                    "This turns a vague request into a business decision. The account generates perhaps R4 million or more of gross profit, so the cost may be acceptable, but Highveld's overdraft is already stretched, so the R2.4 million of cash matters as much as the interest. A middle ground or a price trade-off protects both the relationship and the cash position.",
                },
                {
                  text: "Refuse; Highveld cannot afford any further increase in debtors.",
                  quality: "ok",
                  feedback:
                    "Highveld's cash position does justify caution, but a flat refusal could lose a major account. A negotiated compromise, with the cost made visible to both sides, is usually better than a straight no.",
                },
                {
                  text: "Agree, but slow down payments to suppliers by 60 days to compensate.",
                  quality: "poor",
                  feedback:
                    "Stretching suppliers without agreement damages relationships, can trigger stop-supply and may lose early-payment discounts. Shifting the problem to suppliers is not a sustainable fix.",
                },
              ],
            },
            {
              type: "reflection",
              key: "rtn-m3-working-capital",
              prompt:
                "Which decisions in your team affect debtors, inventory or creditors? Estimate what one day of revenue is worth in your organisation (annual revenue ÷ 365).",
            },
            {
              type: "takeaways",
              items: [
                "Working capital = inventory + debtors − creditors; it is cash tied up in daily operations.",
                "Measure it in days: debtor days, inventory days, creditor days and the cash conversion cycle.",
                "Calculate the value of one day to show colleagues the rand impact of terms and stock decisions.",
                "A healthy-looking current ratio can hide a cash shortage if current assets are mostly stock and debtors.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "A business has total assets of R80 million and total liabilities of R50 million. What is its equity?",
          options: ["R130 million", "R30 million", "R50 million", "It cannot be determined"],
          correctIndex: 1,
          explanation:
            "Assets = Liabilities + Equity, so Equity = R80m − R50m = R30m. This equation always holds, which is why the balance sheet balances.",
        },
        {
          id: "m3q2",
          prompt: "A company has annual revenue of R73 million and debtors of R12 million. What are its debtor days, approximately?",
          options: ["6 days", "12 days", "45 days", "60 days"],
          correctIndex: 3,
          explanation:
            "Debtor days = R12m ÷ R73m × 365 = 60 days. On average, customers take about two months to pay.",
        },
        {
          id: "m3q3",
          prompt: "Highveld's net profit was R6.1 million and it paid R0.6 million in dividends. By how much should retained earnings increase?",
          options: ["R5.5 million", "R6.7 million", "R6.1 million", "R0.6 million"],
          correctIndex: 0,
          explanation:
            "Retained earnings increase by profit kept in the business: R6.1m − R0.6m = R5.5m. This is the main link between the income statement and the balance sheet.",
        },
        {
          id: "m3q4",
          prompt: "A business has a current ratio of 2.5 but only a few days of cash in the bank. What is the most likely explanation?",
          options: [
            "The current ratio is calculated incorrectly",
            "The business has too much long-term debt",
            "Most current assets are inventory and debtors, which are not yet cash",
            "The business is very liquid and has nothing to worry about",
          ],
          correctIndex: 2,
          explanation:
            "The current ratio includes stock and debtors, which may take months to convert into cash. A high ratio built on slow-moving stock or overdue debtors can coexist with an urgent cash shortage. That is why the quick ratio and the cash balance itself also matter.",
        },
      ],
    },
    // ───────────────────────── MODULE 4 ─────────────────────────
    {
      id: "m4-cash-flow",
      title: "Cash Flow: Why Profit Is Not Cash",
      summary:
        "Businesses rarely fail because they are unprofitable on paper; they fail because they run out of cash. This module reconciles Highveld's profit with its cash, explains the three sections of the cash flow statement and shows how to read the patterns.",
      lessons: [
        {
          id: "m4-profit-to-cash",
          title: "From profit to cash",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Highveld made R6.1 million in net profit in FY2025, yet its bank balance fell by R2.7 million and its overdraft rose by R5.0 million. How?

The answer lies in the gap between accrual accounting and cash. The cash flow statement starts with profit and adjusts it for every item where the timing of cash differs from the timing of the accounting entry.

The two biggest adjustments are almost always:

1. **Non-cash expenses**, chiefly depreciation. It reduced profit but no cash left the business this year, so it is **added back**.
2. **Changes in working capital**. If stock and debtors grow, cash is tied up, so the increase is **subtracted**. If creditors grow, the business has held on to cash for longer, so the increase is **added**.`,
            },
            {
              type: "table",
              caption: "Highveld: cash from operations, FY2025 (R million)",
              headers: ["Item", "R million", "Why"],
              rows: [
                ["Net profit", "6.1", "Starting point from the income statement"],
                ["Add back depreciation", "+2.0", "Expense with no cash outflow this year"],
                ["Increase in inventory", "−8.0", "Cash spent on stock that has not yet been sold"],
                ["Increase in trade receivables", "−6.7", "Sales recorded but not yet paid for"],
                ["Increase in trade payables", "+1.5", "Purchases received but not yet paid for"],
                ["**Cash from operating activities**", "**−5.1**", "Operations consumed cash"],
              ],
            },
            {
              type: "text",
              md: `This is the heart of the Highveld story. **The business was profitable, but its operations consumed R5.1 million of cash**, because R14.7 million went into extra stock and debtors (R8.0m + R6.7m), far more than profit and depreciation combined (R8.1m).

(For simplicity, we assume interest and tax were paid in the same year they were charged. In real statements you will often see separate adjustments for tax and interest paid.)

Notice that none of this is visible in the income statement. A manager who only looks at the P&L would see a slightly less profitable but still healthy business. A manager who looks at cash sees a business that is funding its growth on borrowed money.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Growth eats cash",
              md: `In most businesses that sell on credit and hold stock, growth requires more working capital. Even if Highveld had kept its debtor and inventory days unchanged, 14% more revenue would have needed about 14% more stock and debtors. Fast growth with lengthening days is a double hit. This is why profitable, fast-growing companies sometimes fail: they run out of cash to fund their own success.`,
            },
            {
              type: "scenario",
              title: "The bank calls",
              situation: `Highveld's relationship manager at the bank calls Thandi, the MD. The overdraft limit is R7 million and Highveld is at R6 million. The bank wants a plan before it considers increasing the limit. Thandi asks the management team for ideas that would improve operating cash flow within six months.`,
              question: "Which proposal would do the most to address the root cause?",
              options: [
                {
                  text: "Cut the marketing budget by 50% to save R1.2 million.",
                  quality: "ok",
                  feedback:
                    "It saves cash, but the amounts are small relative to the R14.7 million absorbed by working capital, and it may damage future sales. It addresses a symptom, not the cause.",
                },
                {
                  text: "Bring debtor days back towards 45 through firmer credit terms and collections, and reduce slow-moving inventory with targeted promotions and lower reorder quantities.",
                  quality: "best",
                  feedback:
                    "This targets the root cause. Each day of debtors is worth about R330 000 and each day of inventory about R214 000. Returning to last year's days would release roughly R4.9 million from debtors and R4.9 million from stock, far more than any expense cut.",
                },
                {
                  text: "Ask the shareholders to inject more equity.",
                  quality: "ok",
                  feedback:
                    "New equity would ease the immediate pressure, but without fixing the working capital drift the business will consume that cash too. Investors and banks will want to see the underlying problem addressed first.",
                },
                {
                  text: "Pause all salary increases for a year.",
                  quality: "poor",
                  feedback:
                    "It saves a modest amount, harms morale and retention, and does nothing about the R14.7 million locked in stock and debtors. It is a visible but ineffective response.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Cash from operations starts with profit, adds back non-cash expenses and adjusts for working capital changes.",
                "Increases in stock and debtors consume cash; increases in creditors release it.",
                "Highveld was profitable but its operations consumed R5.1 million of cash.",
                "Growth usually needs more working capital, so fast-growing businesses must manage cash closely.",
              ],
            },
          ],
        },
        {
          id: "m4-three-sections",
          title: "Operating, investing and financing",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The cash flow statement has three sections. Together, they explain every rand of change in the bank balance.

- **Operating activities**: cash generated or used by the core business (which we calculated in the previous lesson).
- **Investing activities**: cash spent on, or received from, long-term assets such as equipment, vehicles, property or other businesses.
- **Financing activities**: cash from or to lenders and owners, such as new loans, repayments, share issues and dividends.`,
            },
            {
              type: "table",
              caption: "Highveld: full cash flow statement, FY2025 (R million)",
              headers: ["Section", "Item", "R million"],
              rows: [
                ["Operating", "Cash from operating activities (previous lesson)", "−5.1"],
                ["Investing", "Purchase of vehicles and racking", "−4.0"],
                ["Financing", "New long-term loan", "+2.0"],
                ["Financing", "Increase in overdraft", "+5.0"],
                ["Financing", "Dividends paid", "−0.6"],
                ["", "**Net financing**", "**+6.4**"],
                ["", "**Net change in cash**", "**−2.7**"],
                ["", "Cash at start of year", "4.0"],
                ["", "**Cash at end of year**", "**1.3**"],
              ],
            },
            {
              type: "text",
              md: `Everything reconciles. Cash fell by R2.7 million because operations consumed R5.1 million and investment took R4.0 million, while new borrowing of R7.0 million (less R0.6 million of dividends) covered most, but not all, of the gap. The cash balance of R1.3 million matches the balance sheet.

A useful summary figure is **free cash flow**: cash from operations minus capital spending. For Highveld it is −R5.1m − R4.0m = **−R9.1 million**. The business consumed R9.1 million more cash than it generated before any financing. A business cannot do that indefinitely.`,
            },
            {
              type: "framework",
              title: "Reading cash flow patterns",
              intro: "The signs (+ or −) of the three sections often tell you what stage a business is in.",
              steps: [
                { name: "Operating +, investing −, financing −", description: "A mature, healthy business: generates cash, reinvests some and repays debt or pays dividends." },
                { name: "Operating +, investing −, financing +", description: "Healthy and expanding: generating cash but borrowing or raising equity to invest even faster." },
                { name: "Operating −, investing −, financing +", description: "Start-up or a business in trouble: operations and investment are funded by lenders or investors. Sustainable only if operating cash flow will soon turn positive." },
                { name: "Operating −, investing +, financing −", description: "Possible distress: selling assets to repay lenders while operations still consume cash." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Highveld's pattern",
              md: `Highveld shows **operating −, investing −, financing +**. For an established distributor, that is a warning sign rather than a stage of life. It also raises a governance question: should a company with negative free cash flow and a growing overdraft be paying dividends at all? The R0.6 million paid to shareholders was effectively borrowed.`,
            },
            {
              type: "scenario",
              title: "Reading a supplier's cash flow",
              situation: `You are evaluating Coastal Packaging, a potential new supplier, for a three-year contract that is critical to your production line. Its summary cash flow shows: operating +R3 million, investing +R9 million, financing −R11 million. Its income statement shows a small profit.`,
              question: "What does this pattern most likely suggest?",
              options: [
                {
                  text: "Coastal is in excellent health: all three sections are large and it is reducing debt.",
                  quality: "poor",
                  feedback:
                    "Reducing debt is positive, but investing cash flow is positive because Coastal is selling assets. A supplier selling R9 million of assets to repay R11 million of financing may be under pressure from lenders. That is a risk for a three-year critical contract.",
                },
                {
                  text: "Coastal generates some cash from operations but appears to be selling assets to repay lenders. Ask what was sold, why, and whether its production capacity is affected.",
                  quality: "best",
                  feedback:
                    "This reads the pattern correctly and turns it into due-diligence questions. Asset sales could be sensible (selling an idle warehouse) or a sign of distress (selling machinery under pressure from the bank). For a critical supplier you need to know which.",
                },
                {
                  text: "The income statement shows a profit, so there is no need to worry about cash flow.",
                  quality: "poor",
                  feedback:
                    "Profit and cash tell different stories. For supplier risk, cash and the ability to keep operating matter more than accounting profit.",
                },
                {
                  text: "Ask Coastal for its revenue growth rate.",
                  quality: "ok",
                  feedback:
                    "Growth is useful context, but it does not address the specific question the cash flow raises: why is the company selling assets and repaying lenders so heavily?",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The cash flow statement has three sections: operating, investing and financing.",
                "Free cash flow = cash from operations − capital spending; persistently negative free cash flow is unsustainable.",
                "The pattern of signs across the three sections tells you a lot about a business's stage and health.",
                "Positive investing cash flow usually means asset sales, so always ask why.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "A company reports net profit of R5 million and depreciation of R1 million. Its inventory rose by R3 million and debtors by R2 million; creditors were unchanged. What is its cash from operating activities?",
          options: ["R6 million", "R11 million", "R1 million", "−R1 million"],
          correctIndex: 2,
          explanation:
            "R5m profit + R1m depreciation − R3m inventory increase − R2m debtors increase = R1m. Increases in stock and debtors use cash, so they are subtracted, while depreciation is added back because it is not a cash payment.",
        },
        {
          id: "m4q2",
          prompt: "Which change would increase a company's operating cash flow?",
          options: [
            "Offering customers longer payment terms",
            "Building up safety stock",
            "Buying a new delivery vehicle for cash",
            "Agreeing longer payment terms with suppliers",
          ],
          correctIndex: 3,
          explanation:
            "Longer supplier terms increase creditors, so the business holds on to cash for longer. Longer customer terms and more stock both tie up cash. Buying a vehicle is an investing cash outflow, not operating.",
        },
        {
          id: "m4q3",
          prompt: "Highveld's cash from operations was −R5.1 million and capital spending was R4.0 million. What was its free cash flow?",
          options: ["−R9.1 million", "−R1.1 million", "+R1.1 million", "−R2.7 million"],
          correctIndex: 0,
          explanation:
            "Free cash flow = operating cash flow − capital spending = −R5.1m − R4.0m = −R9.1m. The −R2.7m figure is the total change in cash after financing.",
        },
        {
          id: "m4q4",
          prompt: "A start-up shows negative operating cash flow, negative investing cash flow and large positive financing cash flow. What is the most reasonable interpretation?",
          options: [
            "It is in financial distress and should close",
            "It is being funded by investors or lenders while it builds; this is sustainable only if operations will turn cash-positive",
            "It is a mature business returning cash to shareholders",
            "It has made an accounting error",
          ],
          correctIndex: 1,
          explanation:
            "This is a typical start-up pattern: outside funding covers operating losses and investment. It is normal for a period, but the key question is how long the funding lasts compared with how long it will take for operations to generate cash (often called the runway).",
        },
      ],
    },
    // ───────────────────────── MODULE 5 ─────────────────────────
    {
      id: "m5-putting-it-together",
      title: "Putting It All Together",
      summary:
        "This module gives you a fast, structured way to read any set of accounts, the few ratios that matter most, and a practical guide to how your everyday decisions show up in the numbers.",
      lessons: [
        {
          id: "m5-fifteen-minute-review",
          title: "Reading a set of accounts in fifteen minutes",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `You will rarely have time to study a full annual report. But with a clear sequence, you can form a solid view of any business's health in about fifteen minutes. The aim is not to be an analyst; it is to know which questions to ask.`,
            },
            {
              type: "framework",
              title: "The fifteen-minute review",
              steps: [
                {
                  name: "1. Growth (2 minutes)",
                  description: "How fast did revenue grow? Did gross profit, operating profit and net profit grow faster or slower?",
                },
                {
                  name: "2. Margins (3 minutes)",
                  description: "Calculate gross, operating and net margin for both years. Which moved, and by how many points?",
                },
                {
                  name: "3. Cash (3 minutes)",
                  description: "Compare cash from operations with net profit. Is the business converting profit into cash? What is free cash flow?",
                },
                {
                  name: "4. Working capital (3 minutes)",
                  description: "Calculate debtor and inventory days. Are they lengthening? How much cash has been absorbed?",
                },
                {
                  name: "5. Funding and risk (2 minutes)",
                  description: "How much debt is there relative to equity? Can operating profit comfortably cover interest?",
                },
                {
                  name: "6. Questions (2 minutes)",
                  description: "Write down the three questions you would most want answered. These are what you take into the meeting.",
                },
              ],
            },
            {
              type: "text",
              md: `For step 5, two ratios are enough for most purposes:

- **Debt-to-equity** = interest-bearing debt ÷ equity. Highveld: (R6.0m overdraft + R12.0m loan) ÷ R33.0m = **0.55**, up from (1.0 + 10.0) ÷ 27.5 = **0.40**. Still moderate, but rising quickly.
- **Interest cover** = operating profit ÷ interest expense. Highveld: R10.0m ÷ R1.6m = **6.3 times**, down from 10.2 times. Lenders often become concerned below about 3 times.

A further ratio, **return on equity** (net profit ÷ equity), shows how hard the owners' money is working: Highveld's is R6.1m ÷ R33.0m = **18.5%**, down from 24.4% (6.7 ÷ 27.5).`,
            },
            {
              type: "table",
              caption: "Highveld's fifteen-minute dashboard",
              headers: ["Indicator", "FY2025", "FY2024", "Direction"],
              rows: [
                ["Revenue growth", "+14.3%", "n/a", "Strong"],
                ["Gross margin", "35.0%", "37.0%", "Worse"],
                ["Net margin", "5.1%", "6.4%", "Worse"],
                ["Cash from operations", "−R5.1m", "n/a", "Concerning"],
                ["Cash conversion cycle", "126 days", "86 days", "Much worse"],
                ["Debt-to-equity", "0.55", "0.40", "Worse"],
                ["Interest cover", "6.3×", "10.2×", "Worse but still adequate"],
                ["Return on equity", "18.5%", "24.4%", "Worse"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Highveld's three questions",
              md: `After fifteen minutes, a sharp reviewer would take three questions to Highveld's management:

1. What is driving the two-point fall in gross margin, and what is the plan to recover it?
2. Why have debtor and inventory days lengthened so sharply, and what targets are being set to bring them back?
3. How will the business fund further growth without the overdraft reaching its limit, and should dividends continue meanwhile?

None of these require accounting expertise. All of them get to the heart of the business.`,
            },
            {
              type: "scenario",
              title: "The board pack",
              situation: `You have just joined the executive committee of Lindiwe Health, a group of private day clinics. Your first board meeting is tomorrow and you have a 60-page board pack. You notice revenue is up 18%, net profit is up 4%, cash from operations is lower than last year, and a new R40 million term loan was taken out to fund two new clinics.`,
              question: "What is the most valuable question to ask at your first meeting?",
              options: [
                {
                  text: "Congratulate the team on 18% revenue growth and ask what drove it.",
                  quality: "ok",
                  feedback:
                    "Understanding growth drivers is reasonable, but it is the least concerning part of the picture. The more important question is why profit and cash have not kept pace with revenue.",
                },
                {
                  text: "Ask why net profit grew so much more slowly than revenue and why operating cash flow fell, and how the new clinics will affect both over the next two years.",
                  quality: "best",
                  feedback:
                    "This connects the three statements: margin compression in the income statement, weaker cash conversion, and new debt on the balance sheet. It is a constructive, specific question that a new executive can credibly ask, and it focuses on what will determine whether the expansion succeeds.",
                },
                {
                  text: "Ask for a detailed breakdown of every expense line.",
                  quality: "poor",
                  feedback:
                    "Line-by-line detail may come later, but asking for it now signals that you cannot see the big picture. The fifteen-minute review has already pointed to the key issues: margins, cash and funding.",
                },
                {
                  text: "Say nothing at your first meeting so you can learn more first.",
                  quality: "poor",
                  feedback:
                    "Listening is valuable, but you have spotted a clear pattern that deserves attention. A well-framed question shows you have done the reading and adds value from day one.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Review accounts in sequence: growth, margins, cash, working capital, funding, then questions.",
                "Debt-to-equity and interest cover give a quick read on financial risk.",
                "Return on equity shows how productively the owners' capital is being used.",
                "The output of a quick review is a short list of sharp questions, not a conclusion.",
              ],
            },
          ],
        },
        {
          id: "m5-decisions-in-the-numbers",
          title: "How your decisions show up in the numbers",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The real value of reading financial statements is being able to predict how a decision will show up before it is made. Most operational decisions affect more than one statement, and often in opposite directions.

The table below shows common decisions and their typical effects. "Up" and "down" refer to the effect on that measure.`,
            },
            {
              type: "table",
              caption: "Everyday decisions and their footprint",
              headers: ["Decision", "Income statement", "Balance sheet", "Cash flow"],
              rows: [
                ["Give a key customer 90-day terms instead of 30", "Little change (unless price changes)", "Debtors up", "Operating cash down"],
                ["Buy six months of stock for a 5% bulk discount", "Gross margin up as stock is sold", "Inventory up", "Operating cash down now"],
                ["Hire three permanent staff", "Operating expenses up", "Little change", "Operating cash down monthly"],
                ["Buy a R1.2m delivery truck", "Depreciation of R200 000 a year for six years", "Property, plant and equipment up", "Investing cash down R1.2m now"],
                ["Lease the truck instead", "Lease costs over the term (shown as depreciation and interest under current lease accounting)", "A lease asset and lease liability", "Payments spread over the lease"],
                ["Write off obsolete stock", "Cost up, profit down", "Inventory down", "No cash effect (the cash went when it was bought)"],
                ["Collect overdue debtors faster", "No change", "Debtors down, cash up", "Operating cash up"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The bulk discount, in numbers",
              md: `Highveld's purchasing team is offered a 5% discount on a supplier's range if it buys six months' stock upfront: R6 million at list price, so R5.7 million after discount.

- **Income statement:** a saving of R300 000 in cost of sales, spread over six months as the stock sells.
- **Balance sheet:** about R2.4 million more inventory on average across the six months, compared with buying monthly (an average of roughly R2.85 million instead of about R475 000).
- **Cash:** R5.7 million out immediately, versus about R950 000 a month.

Financing an extra R2.4 million on the overdraft at 11.75% for six months costs about R140 000. The deal is still worth about R160 000, but only if the stock sells on time. If a third of it sits for another six months, the benefit disappears. And with Highveld's overdraft near its limit, the deal may be unaffordable regardless of the maths.`,
            },
            {
              type: "text",
              md: `This is the habit to build: before you commit to a decision, run it through all three statements. Ask:

1. **What does it do to profit, and when?**
2. **What does it do to the balance sheet: more assets, more liabilities, or less equity?**
3. **What does it do to cash, and when?**
4. **What could go wrong, and which statement would show it first?**

You do not need precise figures to do this. A rough sense of direction and size is enough to spot most problems, and it will transform the quality of your conversations with finance.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Asking finance good questions",
              md: `Finance colleagues appreciate questions that show you have thought about the business, not just the budget. Instead of "Can I have more budget?", try: "If we hire two more technicians, utilisation should rise from 70% to 80%. How would you like me to show the impact on gross margin and cash in the proposal?" You will get a better answer and a better ally.`,
            },
            {
              type: "scenario",
              title: "The quarter-end stock decision",
              situation: `You manage the power tools category at Highveld. A supplier offers an 8% discount if you take R3 million of stock (at list price) before month-end, about four months of normal sales. Your category gross margin would improve noticeably. The financial manager has asked all managers to avoid adding to the overdraft this quarter.`,
              question: "What should you do?",
              options: [
                {
                  text: "Take the deal; an 8% discount is too good to refuse and improves margin.",
                  quality: "poor",
                  feedback:
                    "The discount improves the income statement, but R2.76 million of cash would leave immediately when the business has been asked to protect the overdraft. Margin gains are worthless if they push the company towards its borrowing limit.",
                },
                {
                  text: "Decline; the financial manager has said no more overdraft.",
                  quality: "ok",
                  feedback:
                    "This respects the instruction, but there may be a way to capture some of the benefit. Accepting the constraint without exploring alternatives leaves value on the table.",
                },
                {
                  text: "Work out the trade-off and negotiate: ask the supplier for the discount on staggered deliveries or extended payment terms, and share the numbers with the financial manager before committing.",
                  quality: "best",
                  feedback:
                    "This keeps the margin benefit in play while respecting the cash constraint. A supplier keen to move volume may accept 60- or 90-day terms, or monthly deliveries at the same price. Involving finance early makes you a partner in solving the cash problem rather than adding to it.",
                },
              ],
            },
            {
              type: "reflection",
              key: "rtn-m5-decision-footprint",
              prompt:
                "Pick one decision you or your team will make in the next month. Write down its likely effect on profit, the balance sheet and cash, and one thing that could go wrong.",
            },
            {
              type: "takeaways",
              items: [
                "Most decisions affect all three statements, often in different directions and at different times.",
                "A decision that improves margin can still damage cash, and vice versa.",
                "Before committing, ask what happens to profit, the balance sheet and cash, and what could go wrong.",
                "Bring finance in early with numbers and options, not just requests.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5q1",
          prompt: "A company has operating profit of R12 million and interest expense of R4 million. What is its interest cover?",
          options: ["0.33 times", "8 times", "3 times", "16 times"],
          correctIndex: 2,
          explanation:
            "Interest cover = operating profit ÷ interest = R12m ÷ R4m = 3 times. Around this level, lenders often start to watch closely, because a moderate fall in profit would make interest hard to cover.",
        },
        {
          id: "m5q2",
          prompt: "You write off R400 000 of obsolete stock. What is the effect?",
          options: [
            "Profit falls by R400 000, inventory falls by R400 000, and cash does not change",
            "Profit falls and cash falls by R400 000",
            "Cash rises because stock has been cleared",
            "There is no effect on any statement",
          ],
          correctIndex: 0,
          explanation:
            "The write-off is an expense that reduces profit and the inventory value on the balance sheet. No cash moves now; the cash left the business when the stock was originally bought.",
        },
        {
          id: "m5q3",
          prompt: "In a quick review you find revenue up 12%, net profit down 5% and inventory days up from 70 to 95. Which is the most useful question to ask first?",
          options: [
            "Why is revenue only up 12%?",
            "How many employees does the company have?",
            "What is the company's share price?",
            "What is happening to margins, and why is stock building up faster than sales?",
          ],
          correctIndex: 3,
          explanation:
            "The two warning signs are profit falling while revenue rises (margin pressure) and stock building faster than sales (cash being absorbed and possible obsolescence). A good question targets both.",
        },
        {
          id: "m5q4",
          prompt: "A business has R20 million of interest-bearing debt and R50 million of equity. Its net profit is R9 million. What are its debt-to-equity ratio and return on equity?",
          options: [
            "2.5 and 45%",
            "0.4 and 18%",
            "0.4 and 45%",
            "2.5 and 18%",
          ],
          correctIndex: 1,
          explanation:
            "Debt-to-equity = R20m ÷ R50m = 0.4. Return on equity = R9m ÷ R50m = 18%. The 2.5 figure inverts the ratio, and 45% divides profit by debt rather than equity.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "Kopano Engineering had revenue of R60 million, cost of sales of R39 million and operating expenses of R15 million. Last year its gross margin was 38%. What happened to gross margin this year?",
        options: ["It rose to 40%", "It fell to 35%", "It fell to 10%", "It stayed at 38%"],
        correctIndex: 1,
        explanation:
          "Gross profit = R60m − R39m = R21m. Gross margin = R21m ÷ R60m = 35%, down 3 points from 38%. The 10% figure is the operating margin ((R21m − R15m) ÷ R60m).",
      },
      {
        id: "fq2",
        prompt: "A training company sells a R120 000 annual programme to a client in January, invoiced and paid upfront. Its year ends in June. How much revenue should it record by 30 June, if the programme is delivered evenly over 12 months?",
        options: ["R120 000", "R0", "R60 000", "R20 000"],
        correctIndex: 2,
        explanation:
          "Under accrual accounting, revenue is recognised as it is earned. Six months (January to June) have been delivered, so R60 000 is revenue. The other R60 000 is a liability (deferred revenue) because the company still owes the client six months of service, even though the cash has been received.",
      },
      {
        id: "fq3",
        prompt: "Which situation best explains how a profitable company can run out of cash?",
        options: [
          "It has too much equity",
          "Its depreciation charge is too high",
          "It pays too little tax",
          "It grows quickly while giving customers longer payment terms and building stock",
        ],
        correctIndex: 3,
        explanation:
          "Profit is recorded when sales are made, but cash only arrives when customers pay. Rapid growth with longer customer terms and rising stock absorbs cash faster than profit generates it, as Highveld showed. Depreciation is a non-cash expense and does not drain cash.",
      },
      {
        id: "fq4",
        prompt: "A distributor's annual revenue is R219 million. By how much would cash increase if it reduced debtor days from 55 to 45, all else equal?",
        options: ["R6 million", "R10 million", "R0.6 million", "R21.9 million"],
        correctIndex: 0,
        explanation:
          "One day of revenue = R219m ÷ 365 = R600 000. Ten fewer days × R600 000 = R6 million released from debtors into cash. Expressing working capital in days makes these calculations simple.",
      },
      {
        id: "fq5",
        prompt: "A company's cash flow statement shows operating +R18 million, investing −R12 million and financing −R5 million. What is the most likely description?",
        options: [
          "A start-up burning investor cash",
          "A business in distress selling assets",
          "A healthy, mature business that generates cash, reinvests and returns some to lenders or owners",
          "A business that is shrinking rapidly",
        ],
        correctIndex: 2,
        explanation:
          "Positive operating cash funds investment, with enough left over to repay debt or pay dividends. Free cash flow is +R6 million (R18m − R12m). This is the classic pattern of a healthy, established business.",
      },
      {
        id: "fq6",
        prompt: "A presentation about an acquisition target says: \"EBITDA is R20 million and growing.\" The target is a manufacturer with old machinery and significant debt. What is the most important follow-up?",
        options: [
          "What is the revenue growth rate?",
          "How much capital spending will be needed to replace machinery, and what are the interest and repayment obligations?",
          "How many customers does it have?",
          "What is its EBITDA margin?",
        ],
        correctIndex: 1,
        explanation:
          "EBITDA excludes depreciation (and so the cost of replacing machinery) and interest (the cost of the debt). For an asset-heavy, indebted business, these are exactly the items that determine how much cash is really available. They must be examined before EBITDA is used to value the business.",
      },
      {
        id: "fq7",
        prompt: "Inventory is R30 million and cost of sales is R146 million a year. Roughly how many days of stock does the business hold?",
        options: ["75 days", "20 days", "49 days", "5 days"],
        correctIndex: 0,
        explanation:
          "Inventory days = R30m ÷ R146m × 365 = 75 days. Inventory days use cost of sales, not revenue, because stock is valued at cost.",
      },
      {
        id: "fq8",
        prompt: "Net profit is R8 million and cash from operations is R2 million. Which is the most likely explanation?",
        options: [
          "Depreciation was unusually high",
          "The company paid a large dividend",
          "The company bought a new building",
          "Stock and debtors increased significantly during the year",
        ],
        correctIndex: 3,
        explanation:
          "High depreciation would make operating cash flow higher than profit, not lower. Dividends are financing flows and buildings are investing flows, so neither affects operating cash. Rising stock and debtors are the usual reason operating cash lags profit.",
      },
      {
        id: "fq9",
        prompt: "Your team proposes buying R2.4 million of equipment expected to last eight years. How will it affect next year's income statement, if depreciated evenly?",
        options: [
          "Expenses rise by R2.4 million",
          "No effect, because it is on the balance sheet",
          "Depreciation of R300 000 a year reduces operating profit",
          "Revenue rises by R2.4 million",
        ],
        correctIndex: 2,
        explanation:
          "Capital spending goes on the balance sheet and is depreciated over its useful life: R2.4m ÷ 8 = R300 000 a year. The full R2.4 million leaves the bank when the equipment is bought, which shows up in investing cash flow.",
      },
      {
        id: "fq10",
        prompt: "Company A has a current ratio of 1.8 and a quick ratio of 1.5. Company B has a current ratio of 2.4 and a quick ratio of 0.6. Which statement is most accurate?",
        options: [
          "Company B is more liquid because its current ratio is higher",
          "Company B relies heavily on inventory, so it may find short-term obligations harder to meet without selling stock",
          "Both are equally liquid",
          "Company A has more inventory than Company B",
        ],
        correctIndex: 1,
        explanation:
          "The gap between the two ratios is inventory. Company B's quick ratio of 0.6 means its non-stock current assets cover only 60% of current liabilities. Company A's assets are more readily convertible to cash, making it more liquid in practice despite a lower current ratio.",
      },
      {
        id: "fq11",
        prompt: "A salesperson offers a 10% discount on a product with a 25% gross margin. Approximately what share of the original gross profit is given away?",
        options: ["10%", "25%", "15%", "40%"],
        correctIndex: 3,
        explanation:
          "On R100 of sales, cost is R75 and gross profit R25. A 10% discount cuts the price to R90, leaving gross profit of R15. The R10 discount is 40% of the original R25 gross profit. Volume would need to rise by about two-thirds (R25 ÷ R15) just to earn the same gross profit.",
      },
      {
        id: "fq12",
        prompt: "A business with a stretched overdraft is offered a 6% discount for buying a year's supply of a component upfront. What is the most important consideration before accepting?",
        options: [
          "Whether the cash outflow can be funded, the financing cost of holding the stock and the risk it becomes obsolete",
          "Whether the discount improves gross margin",
          "Whether competitors receive the same discount",
          "Whether the supplier is local",
        ],
        correctIndex: 0,
        explanation:
          "The margin improvement is real, but it must be weighed against the cash tied up, the interest cost of funding it and the risk that the stock does not sell or becomes obsolete. With a stretched overdraft, the business may not be able to fund the purchase at all.",
      },
    ],
  },
};

export default course;
