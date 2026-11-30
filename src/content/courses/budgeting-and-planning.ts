import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * - No tax rates, thresholds, filing dates, statutory payroll rates or programme criteria are stated
 *   as fact in this course. Employer payroll costs (UIF, SDL where applicable, COID) are described
 *   qualitatively; the case uses an owner's own allowance of R500 per month per hire, presented as a
 *   case assumption confirmed by her payroll provider, not as a statutory rate.
 * - Mentions that VAT is excluded from budget figures for a VAT-registered business: concept only,
 *   no rate relied on in calculations.
 * - Load-shedding / energy cost risk mentioned qualitatively only.
 *
 * Running case: Sunbird Bakehouse (Pty) Ltd, the fictional Pietermaritzburg bakery from Bookkeeping
 * for Owners, owner Nomsa Zungu. Financial year FY2027 runs 1 March 2026 to 28 February 2027.
 * All figures exclude VAT.
 *
 * FY2027 budget (reconciles):
 *   Revenue: cafes 15 accounts x R10 000 x 12 = R1 800 000; catering 28 orders x R2 500 x 12 = R840 000;
 *            retail 25 days x R1 600 x 12 = R480 000; total R3 120 000 (FY2026 actual about R2.95m)
 *   Variable costs 39%: ingredients and packaging 36% = R1 123 200; delivery fuel and card fees 3% = R93 600;
 *            total R1 216 800. Contribution 61% = R1 903 200
 *   Fixed costs R1 800 000 (R150 000/month): staff wages incl. on-costs 900 000; owner salary 360 000;
 *            rent 216 000; electricity and gas 120 000; insurance 30 000; software/phone/internet 30 000;
 *            accounting 36 000; maintenance 24 000; marketing 36 000; bank charges 12 000; other 36 000
 *   Operating profit before depreciation and tax: R103 200. Break-even revenue 1 800 000 / 0.61 = about R2.95m
 *   Phasing: Q1 R750 000 (R250k/month), Q2 R720 000 (R240k), Q3 R810 000 (R270k), Q4 R840 000
 *            (Dec R320k, Jan R230k, Feb R290k) = R3 120 000
 *   Monthly profit: Q1 R2 500, Q2 -R3 600, Q3 R14 700, Q4 average R20 800; x3 each = R103 200
 *
 * June 2026 variance:
 *   Budget revenue R240 000 (cafes 150 000, catering 55 000 = 22 x 2 500, retail 35 000)
 *   Actual revenue R236 000 (cafes 13 x 10 400 = 135 200, catering 26 x 2 600 = 67 600, retail 33 200)
 *   Budget variable R93 600 (39%); actual R103 840 (ingredients 41% = 96 760, delivery/card 3% = 7 080)
 *   Budget fixed R150 000; actual R153 500 (energy +2 500, marketing +1 000)
 *   Budget profit -R3 600; actual -R21 340; variance -R17 740 =
 *     volume -4 000 x 61% = -2 440; food cost rate 5 pts x 236 000 = -11 800 (price 3 pts -7 080, waste 2 pts -4 720);
 *     fixed -3 500
 *
 * Reforecast at end June: Mar-May actual 742 000 + June 236 000 + Jul-Aug 470 000 + Q3 790 000 + Q4 830 000
 *   = R3 068 000; fixed R1 812 000. At 40% variable: profit R28 800. After actions (39%): R59 480.
 *
 * Corporate contract (Sep to Feb, 6 months): R30 000/month = R180 000; variable 39% = 70 200; contribution 109 800;
 *   baker from 1 Aug, R12 000 + R500 allowance = R12 500 x 7 = 87 500; FY2027 incremental profit R22 300
 *   (before mixer depreciation). Full-year run rate: 360 000 x 61% = 219 600 - 150 000 = R69 600.
 *   Cash (client pays 30 days after month-end, second mixer R45 000 in Aug): Aug -57 500; Sep -24 200 (cum -81 700);
 *   Oct to Feb +5 800 each month; cum end Feb -52 700.
 * Cash view of budget: profit 103 200 - oven loan capital 48 000 - mixer 45 000 = R10 200 before tax and
 *   working capital.
 */

const course: CourseContent = {
  slug: "budgeting-and-planning",
  description: `Most small businesses are run from the bank balance: if there is money in the account, things are fine; if there is not, it is time to panic. A budget changes that. It is your plan for the year written in numbers: what you expect to sell, what it will cost, what profit you are aiming for and what that means for cash. Reviewed every month, it becomes an early-warning system and a steering wheel, telling you what is off track while there is still time to act.

**Budgeting & Planning** shows owner-entrepreneurs how to build a realistic annual budget from the bottom up, starting with the drivers that create revenue and the costs that move with it. We follow Nomsa Zungu of the fictional Sunbird Bakehouse in Pietermaritzburg (whom you may have met in **Bookkeeping for Owners**) as she builds her first proper budget, discovers in June that she is R17 740 behind plan, works out exactly why, reforecasts the year and decides whether she can afford to hire for a new contract.

You will learn to run a monthly variance review that leads to decisions, not just explanations; to reforecast without abandoning your targets; to choose the five to eight numbers that tell you how your business is really doing; and to link your budget to your goals, your cash and your hiring plans. The course ends with a simple monthly management meeting you can hold with your team, or with yourself, to run the business by its numbers.`,
  outcomes: [
    "Build an annual budget bottom-up from revenue drivers, variable costs and fixed costs",
    "Phase an annual budget into months that reflect your business's seasonality",
    "Run a monthly variance review that separates volume, price, cost-rate and timing effects and leads to action",
    "Reforecast the year when circumstances change while keeping the original budget as a benchmark",
    "Design an owner's dashboard of five to eight key numbers with targets",
    "Translate a profit budget into its cash implications and test whether growth or a new hire is affordable",
    "Run a structured monthly management meeting that turns numbers into decisions",
  ],
  audience: [
    "Owners of small businesses who have never had a formal budget, or whose budget sits in a drawer",
    "Founders preparing for growth, a funding application or their first hires",
    "Managers in owner-run businesses who are responsible for a part of the numbers",
    "Owners who have completed Bookkeeping for Owners and want to use their clean books to plan",
  ],
  modules: [
    // MODULE 1
    {
      id: "m1-building-the-budget",
      title: "Building the Annual Budget Bottom-up",
      summary:
        "A useful budget starts with how your business actually works: who buys, how often and at what price, and which costs move with sales. This module builds Sunbird Bakehouse's FY2027 budget from its revenue drivers and cost behaviour, and shows how to find break-even.",
      lessons: [
        {
          id: "m1-why-budget",
          title: "What a budget is for (and what it is not)",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A **budget** is a plan for a defined period, usually your financial year, expressed in numbers. It sets out what you expect to earn, what you expect to spend and the profit you are aiming for. It is not a prediction you will be judged on to the rand. It is a **commitment and a benchmark**: the plan you will steer against.

It helps to separate three related ideas:

- **Budget**: the plan, agreed before the year starts. It stays fixed so that you can measure against it.
- **Forecast** (or reforecast): your current best estimate of how the year will actually turn out, updated as you learn more.
- **Cash flow forecast**: when money will actually arrive in and leave the bank. The **Cash Flow Survival** course covers this in depth; this course links the two in Module 4.

Owners often avoid budgeting because it feels like guesswork. It is partly guesswork. But an educated guess written down, checked monthly and corrected, beats an uneducated guess held in your head that is never checked at all.`,
            },
            {
              type: "table",
              caption: "Top-down versus bottom-up budgeting",
              headers: ["Approach", "How it works", "Strength", "Weakness"],
              rows: [
                ["Top-down", "Start with a target: 'revenue up 20%, costs up 6%'", "Quick; sets ambition", "Disconnected from how sales actually happen; easy to miss"],
                ["Bottom-up", "Build from drivers: customers, orders, prices, cost rates, people", "Realistic; shows what must be true to hit the number", "Takes longer; can be too cautious"],
                ["Combined (recommended)", "Build bottom-up, then compare with your goals and close the gap with specific actions", "Realistic and ambitious", "Needs two passes"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Sunbird Bakehouse, one year on",
              md: `Nomsa Zungu's bakery supplies cafés on 30-day account, makes catering trays for offices and events, and runs a small retail counter. Thanks to the bookkeeping clean-up last year, she now has 12 months of reliable numbers for FY2026: revenue of about **R2.95 million** (excluding VAT, as are all figures in this course).

For FY2027 (1 March 2026 to 28 February 2027), she wants to do three things: grow without overstretching, stop being surprised by her bank balance, and decide by September whether she can afford a second baker. She blocks two mornings in February to build her first proper budget.`,
            },
            {
              type: "framework",
              title: "Five principles of a useful small-business budget",
              steps: [
                { name: "Start from your actuals", description: "Last year's real numbers, by month, are your best starting point. Clean books make this possible." },
                { name: "Build from drivers", description: "Express revenue and variable costs as quantities times rates, so you can see and test the assumptions behind every line." },
                { name: "Keep it to one page", description: "Use the same lines as your chart of accounts, grouped. If you cannot read it in two minutes, you will not review it monthly." },
                { name: "Write down assumptions", description: "Every key number gets a one-line reason. Next June, you will want to know why you assumed 28 catering orders a month." },
                { name: "Phase it monthly", description: "An annual number cannot be reviewed monthly unless it is split into months that reflect your seasons." },
              ],
            },
            {
              type: "scenario",
              title: "The tempting shortcut",
              situation: `Nomsa's friend, who runs a printing business, offers his approach: "Take last year's total, add 15% to sales and 8% to costs, done in ten minutes." Nomsa likes the idea of saving a morning.`,
              question: "What should Nomsa do?",
              options: [
                {
                  text: "Use the shortcut; any budget is better than none.",
                  quality: "ok",
                  feedback:
                    "A rough budget is better than none, but this one cannot tell her what must happen to reach 15% growth: how many new café accounts, how many more catering orders. When she misses it, she will not know why.",
                },
                {
                  text: "Build the budget from her drivers (accounts, orders, prices, cost rates), then compare the result with the 15% ambition and decide what actions would close any gap.",
                  quality: "best",
                  feedback:
                    "This combines realism with ambition. If the bottom-up budget shows 6% growth, Nomsa can see exactly what would need to change (three more café accounts, a price increase) to reach more, and decide whether those actions are realistic.",
                },
                {
                  text: "Skip the budget this year and focus on selling more instead.",
                  quality: "poor",
                  feedback:
                    "Selling more without a plan is how businesses grow into a cash crisis. Without a benchmark she cannot tell whether extra sales are actually profitable or affordable.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A budget is a fixed plan and benchmark; a forecast is your current best estimate.",
                "Build bottom-up from drivers, then compare with your goals and close gaps with specific actions.",
                "Start from last year's actuals, keep it to one page and write down your assumptions.",
                "Phase the annual budget into months so you can review it monthly.",
              ],
            },
          ],
        },
        {
          id: "m1-revenue-drivers",
          title: "Revenue drivers: customers, frequency and price",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Revenue does not appear from nowhere. It is the result of a small number of **drivers** multiplied together. For most small businesses, the formula looks like this:

**Revenue = number of customers × how often they buy × average value per purchase**

The exact drivers differ by business. A guesthouse uses rooms × occupancy × average rate. A consulting firm uses billable hours × hourly rate. A subscription business uses subscribers × monthly fee, less those who cancel. The power of drivers is that each one is something you can observe, measure and influence. "Revenue up 15%" is a hope. "Three more café accounts and a 4% catering price increase" is a plan.

Build revenue **channel by channel** (or product line by product line), because each channel usually has different drivers, margins and seasons.`,
            },
            {
              type: "table",
              caption: "Sunbird's FY2027 revenue budget, built from drivers",
              headers: ["Channel", "Driver formula", "Assumption", "Annual budget"],
              rows: [
                ["Cafés (wholesale)", "Accounts × average monthly spend × 12", "Average 15 accounts (14 now, plus new wins, less some losses) × R10 000", "R1 800 000"],
                ["Catering", "Orders per month × average order value × 12", "Average 28 orders × R2 500 (FY2026: 26 orders × R2 450)", "R840 000"],
                ["Retail counter", "Trading days × average daily takings × 12", "25 days × R1 600", "R480 000"],
                ["Total", "", "About 5.8% growth on FY2026's R2.95 million", "R3 120 000"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Test every driver against reality",
              md: `For each assumption, ask: **what evidence supports this?** Nomsa's café assumption of an average 15 accounts is based on her pipeline: two cafés have said yes for April, and she typically loses one account a year. Her catering assumption reflects last year's trend plus a modest increase in average order value from a new platter range. If you cannot point to evidence, mark the assumption as a stretch and keep a cautious version alongside it.`,
            },
            {
              type: "framework",
              title: "Building a revenue budget in four steps",
              steps: [
                { name: "Map your channels", description: "List each way you make money with materially different customers, margins or seasons." },
                { name: "Choose the drivers", description: "For each channel, pick the two or three quantities that multiply to revenue." },
                { name: "Set each driver from evidence", description: "Last year's actuals, signed customers, your pipeline, planned price changes. Note the source." },
                { name: "Sense-check the total", description: "Compare with last year and with your capacity. Can your ovens, staff and van actually deliver this volume?" },
              ],
            },
            {
              type: "scenario",
              title: "The big café chain",
              situation: `While building the budget, Nomsa has a promising conversation with a regional café chain that might take bread for eight outlets from July, worth about R60 000 a month. Nothing is signed and the buyer has said decisions take "a few months".`,
              question: "How should Nomsa treat this opportunity in her budget?",
              options: [
                {
                  text: "Include the full R60 000 a month from July; it will motivate the team.",
                  quality: "poor",
                  feedback:
                    "Building an unsigned, uncertain deal into the base budget inflates revenue and probably her hiring and stock plans too. If it does not happen, the whole year looks like a failure and costs may already be committed.",
                },
                {
                  text: "Leave it out of the base budget, but model it separately as an upside scenario, including the extra costs and capacity it would need.",
                  quality: "best",
                  feedback:
                    "The base budget stays realistic, and Nomsa is prepared if the deal lands: she knows in advance what staff, equipment and cash it would require. If it is signed, she reforecasts.",
                },
                {
                  text: "Include half the value as a compromise.",
                  quality: "ok",
                  feedback:
                    "Probability-weighting has its uses in larger pipelines, but a single large deal either happens or it does not. Half a chain contract does not exist operationally, and planning costs around it would be misleading.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bp-revenue-drivers",
              prompt: "Write the revenue formula for each of your main channels (for example, customers × frequency × average value). Which driver are you least sure of, and what evidence could you gather this month to firm it up?",
            },
            {
              type: "takeaways",
              items: [
                "Revenue is the product of drivers such as customers, frequency and average value.",
                "Build revenue channel by channel, because drivers, margins and seasons differ.",
                "Base each driver on evidence and note the source.",
                "Keep unsigned large deals out of the base budget; model them as an upside scenario.",
              ],
            },
          ],
        },
        {
          id: "m1-costs-and-breakeven",
          title: "Fixed and variable costs, profit and break-even",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Once revenue is built, costs follow. The single most useful split is between **variable costs**, which rise and fall with sales, and **fixed costs**, which stay roughly the same whatever you sell in a month.

- **Variable costs** for Sunbird: ingredients, packaging, delivery fuel and card fees. Budget them as a **percentage of revenue** (or a cost per unit), so they flex automatically if sales change.
- **Fixed costs**: wages, rent, electricity, insurance, software, accounting fees, marketing. Budget them line by line, in rand per month, with known increases (an annual rent escalation, a planned salary review) built in.

Revenue minus variable costs is **contribution**: what each rand of sales contributes towards fixed costs and then profit. The **Unit Economics & Margins** and **Pricing for Profit** courses explore this further. For budgeting, it gives you two powerful tools: a profit figure that responds correctly when sales change, and your **break-even point**.`,
            },
            {
              type: "table",
              caption: "Sunbird Bakehouse: FY2027 budget summary (excluding VAT)",
              headers: ["Line", "Basis", "Annual (R)", "% of revenue"],
              rows: [
                ["Revenue", "From drivers", "3 120 000", "100%"],
                ["Ingredients and packaging", "36% of revenue", "(1 123 200)", "36%"],
                ["Delivery fuel and card fees", "3% of revenue", "(93 600)", "3%"],
                ["Contribution", "", "1 903 200", "61%"],
                ["Staff wages (including employer costs)", "6 staff, with a planned increase", "(900 000)", "28.8%"],
                ["Owner's salary", "R30 000 a month", "(360 000)", "11.5%"],
                ["Rent", "R18 000 a month", "(216 000)", "6.9%"],
                ["Electricity and gas", "Last year plus allowance for increases", "(120 000)", "3.8%"],
                ["Other fixed costs", "Insurance, software, accounting, maintenance, marketing, bank charges, other", "(204 000)", "6.5%"],
                ["Total fixed costs", "R150 000 a month", "(1 800 000)", "57.7%"],
                ["Operating profit before depreciation and tax", "", "103 200", "3.3%"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Pay yourself in the budget",
              md: `Notice that Nomsa's own salary is a fixed cost in the budget. Many owners leave themselves out and call whatever is left "profit". That hides whether the business can actually afford its owner. A budget that only works if you work for free is telling you something important.`,
            },
            {
              type: "text",
              md: `**Break-even revenue** is the level of sales at which contribution exactly covers fixed costs:

**Break-even revenue = fixed costs ÷ contribution margin %**

For Sunbird: R1 800 000 ÷ 61% = about **R2.95 million**. That is almost exactly last year's revenue. In other words, with this year's higher cost base, last year's sales would only just break even. The budgeted profit of R103 200 depends entirely on the 5.8% growth. That is a sobering, useful insight to have in February rather than discovering it in December.

A **margin of safety** expresses how far sales can fall before you make a loss: (R3 120 000 minus R2 950 000) ÷ R3 120 000, or about 5%. Thin. It tells Nomsa that cost control and the food-cost percentage will matter a great deal this year.`,
            },
            {
              type: "scenario",
              title: "Closing the gap",
              situation: `Nomsa had hoped for a profit of at least R200 000 this year, to start building a cash reserve. The bottom-up budget shows R103 200. She considers her options for closing the R96 800 gap.`,
              question: "Which approach is soundest?",
              options: [
                {
                  text: "Increase the café revenue line by R160 000 so the budget shows R200 000 profit.",
                  quality: "poor",
                  feedback:
                    "Changing a number without changing anything in the business is not planning; it is wishful thinking. The drivers behind that revenue (more accounts or higher spend) have not changed, so the budget is no longer realistic.",
                },
                {
                  text: "Identify specific actions, such as a catering price increase, reducing food cost by one percentage point and winning two more café accounts, estimate the effect of each, and include only those she is confident she will carry out.",
                  quality: "best",
                  feedback:
                    "This keeps the budget tied to reality. For example, one point off food cost on R3.12 million is worth R31 200 a year. Each action has an owner and a value. If the realistic total still falls short, she knows the reserve will take longer to build, and can plan for that.",
                },
                {
                  text: "Accept R103 200 and change nothing.",
                  quality: "ok",
                  feedback:
                    "Realistic, but it misses the point of comparing the budget with goals. The gap is a prompt to look for improvements. Some of them may be easy.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Budget variable costs as a percentage of revenue and fixed costs line by line.",
                "Contribution (revenue minus variable costs) covers fixed costs and then profit.",
                "Break-even revenue = fixed costs ÷ contribution margin %.",
                "Include your own salary as a fixed cost.",
                "Close the gap to your goals with specific, costed actions, not by changing numbers.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bp-q1-1",
          prompt: "A guesthouse has 8 rooms, expects 60% average occupancy and an average rate of R1 200 per night. Approximately what is its annual room revenue budget (365 nights)?",
          options: ["R5 760", "R1 752 000", "R2 102 400", "R3 504 000"],
          correctIndex: 2,
          explanation:
            "8 rooms × 365 nights × 60% occupancy = 1 752 room-nights; × R1 200 = R2 102 400. The R1 752 000 option forgets the rate is R1 200, not R1 000.",
        },
        {
          id: "bp-q1-2",
          prompt: "A business has fixed costs of R960 000 a year and a contribution margin of 40%. What is its break-even revenue?",
          options: ["R2 400 000", "R1 344 000", "R384 000", "R1 600 000"],
          correctIndex: 0,
          explanation:
            "Break-even revenue = fixed costs ÷ contribution margin % = R960 000 ÷ 0.40 = R2 400 000.",
        },
        {
          id: "bp-q1-3",
          prompt: "An owner is negotiating a large contract that is not yet signed. What is the best way to reflect it in the annual budget?",
          options: [
            "Include it in full to set an ambitious target",
            "Include half of it as a compromise",
            "Ignore it completely and do not plan for it",
            "Leave it out of the base budget and model it as a separate upside scenario, including its costs and capacity needs",
          ],
          correctIndex: 3,
          explanation:
            "The base budget should stay realistic. Modelling the deal separately prepares the business to act quickly if it lands, without committing costs for revenue that may never arrive.",
        },
        {
          id: "bp-q1-4",
          prompt: "Why should ingredient costs in a bakery budget be set as a percentage of revenue rather than a fixed monthly amount?",
          options: [
            "Because ingredient suppliers prefer it",
            "Because ingredients are a variable cost, so the budget flexes correctly when sales change",
            "Because it makes the budget shorter",
            "Because fixed amounts are not allowed in budgets",
          ],
          correctIndex: 1,
          explanation:
            "Variable costs move with sales. Expressing them as a percentage of revenue means that if sales are higher or lower than plan, the cost budget adjusts, and variances become meaningful.",
        },
      ],
    },
    // MODULE 2
    {
      id: "m2-variance-review",
      title: "The Monthly Variance Review",
      summary:
        "A budget only earns its keep when you compare it with what actually happened. This module phases Sunbird's budget into months, then works through its June results to show how to find what really caused a shortfall and what to do about it.",
      lessons: [
        {
          id: "m2-phasing",
          title: "Phasing the budget into months",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `An annual budget divided by twelve is almost always wrong. Most businesses have seasons: Sunbird is quiet in winter (June and July are slow for catering and the retail counter), busy in spring and very busy in December with year-end functions. If you compare a slow June with one-twelfth of the annual budget, you will see a scary shortfall that is entirely normal.

**Phasing** means spreading each annual budget line across the months in the pattern you actually expect. Use last year's monthly actuals as the guide, adjusted for anything you know will be different (a price increase from September, a new account from April, a public holiday shift).

Fixed costs are usually phased evenly, with known exceptions: an annual insurance premium, a rent escalation date, a thirteenth cheque in December. Variable costs follow revenue automatically if you have budgeted them as percentages.`,
            },
            {
              type: "table",
              caption: "Sunbird's FY2027 budget phased by quarter",
              headers: ["Quarter", "Revenue", "Monthly revenue", "Contribution (61%)", "Fixed costs", "Profit"],
              rows: [
                ["Q1 (Mar to May)", "R750 000", "R250 000 each month", "R457 500", "R450 000", "R7 500"],
                ["Q2 (Jun to Aug)", "R720 000", "R240 000 each month", "R439 200", "R450 000", "(R10 800)"],
                ["Q3 (Sep to Nov)", "R810 000", "R270 000 each month", "R494 100", "R450 000", "R44 100"],
                ["Q4 (Dec to Feb)", "R840 000", "Dec R320 000, Jan R230 000, Feb R290 000", "R512 400", "R450 000", "R62 400"],
                ["Full year", "R3 120 000", "", "R1 903 200", "R1 800 000", "R103 200"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "A planned loss is not a problem",
              md: `Sunbird's budget shows a **loss in every month of Q2** (R3 600 a month). That is not a failure; it is the plan. Knowing it in advance means Nomsa will not panic in June, and she can make sure there is enough cash in the bank from Q1 and the previous December to carry the business through winter. The surprise would be a loss much bigger than planned.`,
            },
            {
              type: "scenario",
              title: "The flat-line budget",
              situation: `Nomsa's bookkeeper, Priya, loads the annual budget into the accounting software by dividing every line by twelve: R260 000 revenue every month. In June, the variance report shows revenue R24 000 below budget and a profit R20 000 worse than budget, even before looking at costs. Nomsa is alarmed.`,
              question: "What should Nomsa do first?",
              options: [
                {
                  text: "Cut marketing immediately to recover the shortfall.",
                  quality: "poor",
                  feedback:
                    "Acting on a misleading variance can do real damage. Most of this 'shortfall' is simply June being a normal winter month compared with an average month. Cutting marketing in a slow season could make things worse.",
                },
                {
                  text: "Ask Priya to re-load the budget using the seasonal phasing, then review the June variance again against the R240 000 that was actually planned.",
                  quality: "best",
                  feedback:
                    "Comparing against the phased budget separates real problems from normal seasonality. Against R240 000, the revenue shortfall is R4 000, a much smaller and more useful signal to investigate.",
                },
                {
                  text: "Ignore variance reports; they are always misleading.",
                  quality: "ok",
                  feedback:
                    "The report is misleading because of how the budget was loaded, not because variance reports are useless. Fix the phasing and the report becomes valuable.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Phase the annual budget into months using last year's seasonal pattern, adjusted for known changes.",
                "Phase fixed costs evenly, except for known lumpy items.",
                "A planned seasonal loss is fine; an unplanned one deserves attention.",
                "Compare actuals with the phased budget, never with one-twelfth of the annual figure.",
              ],
            },
          ],
        },
        {
          id: "m2-reading-variances",
          title: "Reading the variances: what really happened in June",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `A **variance** is the difference between actual and budget. A **favourable** variance helps profit (more revenue, lower cost); an **adverse** variance hurts it. The variance report itself is easy: your accounting software can produce it if the budget is loaded. The skill lies in **explaining** it, because the explanation determines the action.

Nomsa's June management accounts arrive on 8 July. Here is the summary.`,
            },
            {
              type: "table",
              caption: "Sunbird Bakehouse: June 2026 actual versus budget",
              headers: ["Line", "Budget (R)", "Actual (R)", "Variance (R)", "Fav / Adv"],
              rows: [
                ["Cafés", "150 000", "135 200", "(14 800)", "Adverse"],
                ["Catering", "55 000", "67 600", "12 600", "Favourable"],
                ["Retail counter", "35 000", "33 200", "(1 800)", "Adverse"],
                ["Total revenue", "240 000", "236 000", "(4 000)", "Adverse"],
                ["Ingredients and packaging", "(86 400)", "(96 760)", "(10 360)", "Adverse"],
                ["Delivery fuel and card fees", "(7 200)", "(7 080)", "120", "Favourable"],
                ["Contribution", "146 400", "132 160", "(14 240)", "Adverse"],
                ["Fixed costs", "(150 000)", "(153 500)", "(3 500)", "Adverse"],
                ["Profit / (loss)", "(3 600)", "(21 340)", "(17 740)", "Adverse"],
              ],
            },
            {
              type: "text",
              md: `At first glance, revenue is only R4 000 short, yet profit is R17 740 worse than plan. Where did the rest go? To find out, Nomsa splits the variance into its causes. This is called **variance analysis**, and the simplest useful version has three parts.`,
            },
            {
              type: "framework",
              title: "Breaking down the R17 740 profit shortfall",
              steps: [
                {
                  name: "1. Volume effect: what the revenue shortfall cost",
                  description:
                    "Revenue was R4 000 below budget. Each rand of revenue was budgeted to contribute 61 cents, so the lost contribution is R4 000 × 61% = **R2 440 adverse**. Delivery and card fees came in at exactly 3% of actual revenue, so they add nothing beyond this.",
                },
                {
                  name: "2. Cost-rate effect: food cost percentage",
                  description:
                    "Ingredients and packaging were budgeted at 36% of revenue but came in at 41% of actual revenue (R96 760 ÷ R236 000). Five percentage points on R236 000 = **R11 800 adverse**. This is the big one.",
                },
                {
                  name: "3. Fixed cost effect",
                  description:
                    "Fixed costs were R3 500 over budget: R2 500 extra on electricity and gas (a gas price increase and generator diesel during outages) and R1 000 extra on marketing for a winter promotion. **R3 500 adverse**.",
                },
                {
                  name: "Check: does it add up?",
                  description:
                    "R2 440 + R11 800 + R3 500 = **R17 740**. The full variance is explained. Always make sure your explanation reconciles to the total; an unexplained remainder means something is missing.",
                },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Digging into the food cost",
              md: `Nomsa and Priya look behind the 41%. Supplier invoices show butter up 18% and flour up 6% since February: together worth about **3 percentage points** (R7 080). The remaining **2 points** (R4 720) trace to catering: the extra orders were mostly large platters, and the team over-produced, throwing away unsold trays. The catering revenue looked like great news; part of it was being given away as waste.

On the café side, the R14 800 shortfall comes from two accounts lost (one café closed, one switched to a cheaper supplier), only partly offset by higher spend from the remaining 13 (R10 400 average against R10 000 budgeted).`,
            },
            {
              type: "scenario",
              title: "Which problem first?",
              situation: `Nomsa has 90 minutes this week for fixing things. She has three issues: food cost 5 points over budget (R11 800 this month), two lost café accounts (R14 800 of revenue, about R9 000 of contribution a month), and fixed costs R3 500 over (mostly a gas price increase she cannot control).`,
              question: "Where should she focus first?",
              options: [
                {
                  text: "The gas bill, because it is the easiest to understand.",
                  quality: "poor",
                  feedback:
                    "It is the smallest variance and largely outside her control. Effort should go where the money is and where she can influence the outcome.",
                },
                {
                  text: "The food cost: it is the largest profit effect, it will recur every month on every sale, and much of it (waste and pricing) is within her control.",
                  quality: "best",
                  feedback:
                    "A five-point food cost overrun hits every rand of revenue for the rest of the year: on the remaining budgeted revenue it could cost well over R100 000. Waste control, portion standards and passing on part of the price increase are all actions she can take this week.",
                },
                {
                  text: "Replacing the lost cafés, because revenue is what matters most.",
                  quality: "ok",
                  feedback:
                    "Replacing the accounts matters and should be in the plan, but new accounts take weeks to win. Revenue gained at a 41% food cost is also less valuable than it should be. Fix the margin first, then grow.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Favourable variances help profit; adverse ones hurt it.",
                "Split the profit variance into volume, cost-rate and fixed-cost effects.",
                "Make sure the explanation reconciles to the total variance.",
                "Look behind good news too: higher revenue can hide waste or discounting.",
                "Prioritise variances that are large, recurring and within your control.",
              ],
            },
          ],
        },
        {
          id: "m2-variance-to-action",
          title: "From variance to action",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A variance review that ends with explanations is only half done. The point is **decisions**. For every material variance, ask three questions:

1. **Is it timing or real?** A supplier invoice that arrived in June for May deliveries is a timing difference: it will reverse. A permanent price increase is real.
2. **Is it a one-off or will it recur?** A once-off repair is different from a rent increase.
3. **Can I influence it?** You cannot control the price of butter, but you can control waste, portions, recipes, supplier choice and your own prices.

Set a **materiality threshold** so you do not chase every R200. A common rule for a small business is to investigate any line that is more than about 10% and more than a fixed rand amount (say R2 000) away from budget. Pick a rule that fits your size and stick to it.`,
            },
            {
              type: "table",
              caption: "Nomsa's June action list",
              headers: ["Variance", "Timing or real?", "Recurring?", "Action", "Owner and date"],
              rows: [
                ["Food cost price increases (3 pts)", "Real", "Yes", "Get quotes from a second butter supplier; increase catering prices 5% from August", "Nomsa, by 20 July"],
                ["Catering waste (2 pts)", "Real", "Yes, if unchanged", "Bake platters to confirmed order counts only; daily waste log", "Head baker, from 10 July"],
                ["Two lost café accounts", "Real", "Yes", "Visit four target cafés with samples; ask the lost account for feedback", "Nomsa, July"],
                ["Energy costs", "Real", "Partly (outages vary)", "Accept for now; include in reforecast", "Priya, reforecast"],
                ["Winter promotion", "Timing (planned spend moved from July)", "No", "None; July marketing will be lower", "None"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Write the action, not just the reason",
              md: `"Butter went up" is a reason. "Get two butter quotes by 20 July; Nomsa" is an action. Your monthly review should produce a short list of actions, each with an owner and a date, and next month's review starts by checking whether they were done.`,
            },
            {
              type: "scenario",
              title: "The favourable surprise",
              situation: `In August, Sunbird's maintenance line is R1 800 under budget and marketing is R2 400 under budget. Priya suggests reporting this as "savings" and moving on.`,
              question: "How should Nomsa read these favourable variances?",
              options: [
                {
                  text: "Celebrate them as savings; favourable variances need no investigation.",
                  quality: "poor",
                  feedback:
                    "Favourable variances can hide problems: maintenance that was postponed (and may become a breakdown later) or marketing that simply did not happen. They deserve the same 'timing or real?' question as adverse ones.",
                },
                {
                  text: "Ask whether each one is a genuine saving or a delay. If the oven service was simply postponed, keep the budget for it in the reforecast and make sure it happens.",
                  quality: "best",
                  feedback:
                    "Exactly. A postponed oven service is not a saving; it is a risk and a timing difference. A genuinely cheaper supplier is a real saving. Knowing which is which keeps both the forecast and the equipment healthy.",
                },
                {
                  text: "Spend the 'saved' R4 200 on something else this month.",
                  quality: "ok",
                  feedback:
                    "Reallocating real savings is fine, but if these are only timing differences, the money will be needed when the delayed spending happens. Check first.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bp-variance-rule",
              prompt: "What materiality rule will you use for your own variance review (for example, more than 10% and more than R2 000)? Which two lines in your business do you expect to vary most, and why?",
            },
            {
              type: "takeaways",
              items: [
                "For each material variance ask: timing or real, one-off or recurring, can I influence it?",
                "Set a materiality threshold so you focus on what matters.",
                "Turn explanations into actions with an owner and a date, and follow up next month.",
                "Question favourable variances too: postponed spending is not a saving.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bp-q2-1",
          prompt: "A shop budgeted revenue of R100 000 with a 50% contribution margin. Actual revenue was R90 000 and variable costs were exactly 50% of actual revenue. What is the volume effect on profit?",
          options: ["R5 000 adverse", "R10 000 adverse", "R5 000 favourable", "R45 000 adverse"],
          correctIndex: 0,
          explanation:
            "The revenue shortfall is R10 000. At a 50% contribution margin, the lost contribution is R10 000 × 50% = R5 000 adverse. Variable costs fell with revenue, so the full R10 000 does not hit profit.",
        },
        {
          id: "bp-q2-2",
          prompt: "A restaurant's food cost was budgeted at 32% of revenue but came in at 35% on actual revenue of R400 000. What is the cost-rate variance?",
          options: ["R3 000 adverse", "R140 000 adverse", "R12 000 favourable", "R12 000 adverse"],
          correctIndex: 3,
          explanation:
            "Three percentage points on actual revenue of R400 000 = R12 000. Higher food cost reduces profit, so it is adverse.",
        },
        {
          id: "bp-q2-3",
          prompt: "A business's July variance report shows revenue 30% below budget, but July is always its quietest month and the budget was loaded as one-twelfth of the annual figure every month. What is the first thing to do?",
          options: [
            "Cut costs immediately",
            "Re-phase the budget to reflect normal seasonality, then re-assess the variance",
            "Lower the annual budget by 30%",
            "Ignore the report permanently",
          ],
          correctIndex: 1,
          explanation:
            "An evenly spread budget makes seasonal months look like failures. Phasing the budget properly reveals whether there is a real problem.",
        },
        {
          id: "bp-q2-4",
          prompt: "A salon's equipment maintenance line is R3 000 under budget because a scheduled service was postponed to next month. How should this be treated?",
          options: [
            "As a permanent saving to be spent elsewhere",
            "As an error to be deleted from the report",
            "As a timing difference: keep the cost in the forecast and make sure the service happens",
            "As extra revenue",
          ],
          correctIndex: 2,
          explanation:
            "Postponed spending is a timing difference, not a saving. The cost will still arrive, and delaying maintenance can create bigger risks.",
        },
      ],
    },
    // MODULE 3
    {
      id: "m3-reforecast-dashboard",
      title: "Reforecasting and the Owner's Dashboard",
      summary:
        "When the year turns out differently from the plan, you need an updated view without losing the benchmark. This module shows how to reforecast and how to build a dashboard of five to eight numbers that tells you how the business is really doing.",
      lessons: [
        {
          id: "m3-reforecasting",
          title: "Reforecasting without losing the plot",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `After June, Nomsa knows her original budget is unlikely to be met. Should she change it? **No: keep the budget, and add a reforecast.** The budget stays fixed as the benchmark you committed to. The reforecast is your current best estimate of the full year, combining:

- **Actuals** for the months already closed, and
- **Updated forecasts** for the remaining months, using what you now know.

Many small businesses reforecast **quarterly**, or whenever something material changes: a big contract won or lost, a sharp cost increase, a new competitor. Reforecasting monthly is usually too much effort for a small business; never reforecasting means steering by an out-of-date map.

The question a reforecast answers is: **"If nothing else changes, where will we end the year, and what do we need to do about it?"**`,
            },
            {
              type: "table",
              caption: "Sunbird's reforecast at the end of June 2026",
              headers: ["Period", "Budget revenue (R)", "Reforecast revenue (R)", "Basis"],
              rows: [
                ["Mar to May", "750 000", "742 000", "Actual"],
                ["June", "240 000", "236 000", "Actual"],
                ["July and August", "480 000", "470 000", "13 café accounts until new ones are won"],
                ["Sep to Nov", "810 000", "790 000", "Two new café accounts from October"],
                ["Dec to Feb", "840 000", "830 000", "Year-end catering as budgeted; cafés slightly lower"],
                ["Full year", "3 120 000", "3 068 000", "R52 000 below budget"],
              ],
            },
            {
              type: "text",
              md: `Nomsa then updates costs. Fixed costs rise by R12 000 for the year (energy). And she runs the reforecast twice:

- **Before actions** (food cost stays high for the rest of the year, so the full-year average, including the better first quarter, is about 37%, plus 3% delivery and card fees, so 40% variable): contribution R3 068 000 × 60% = R1 840 800, less fixed costs of R1 812 000, gives a profit of **R28 800**.
- **After actions** (waste control, a second butter supplier and a 5% catering price increase bring variable costs back to an average of 39%): contribution R3 068 000 × 61% = R1 871 480, less R1 812 000, gives **R59 480**. She conservatively assumes the catering price increase is offset by slightly fewer orders, so she leaves revenue unchanged.

Against the budget of R103 200, the gap is still R43 720 after actions. That is the honest picture, and it shapes her next decisions, including the hiring question in Module 4.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Do not reforecast your targets away",
              md: `A reforecast that quietly lowers every number to match the latest result takes the pressure off without fixing anything. Always show three columns: **budget, reforecast and the gap**, and list the actions intended to close it. The budget remains the commitment; the reforecast is reality; the actions are the bridge.`,
            },
            {
              type: "scenario",
              title: "The bank wants a forecast",
              situation: `Sunbird's bank relationship manager asks for an updated forecast for the year as part of an overdraft review. Nomsa has three versions: the original budget (R103 200 profit), the reforecast before actions (R28 800) and the reforecast after actions (R59 480).`,
              question: "What should she send?",
              options: [
                {
                  text: "The original budget, because it looks best.",
                  quality: "poor",
                  feedback:
                    "Sending numbers she already knows are out of date damages credibility when the actuals arrive. Banks value owners who know their numbers and are candid about them.",
                },
                {
                  text: "The reforecast after actions, with the budget alongside, a short explanation of the variance and the specific actions she is taking, and a note of the before-actions figure as the downside.",
                  quality: "best",
                  feedback:
                    "This shows control: she knows what happened, why, and what she is doing about it, and she is honest about the downside. That is exactly what a lender wants to see.",
                },
                {
                  text: "Only the before-actions reforecast, to be as cautious as possible.",
                  quality: "ok",
                  feedback:
                    "Caution is good, but leaving out her plan undersells the business and her management. Show the plan and the downside together.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Keep the original budget fixed as the benchmark; add a reforecast alongside it.",
                "A reforecast combines actuals to date with updated estimates for the rest of the year.",
                "Reforecast quarterly or when something material changes.",
                "Show budget, reforecast and the gap, with actions to close it, and be candid with funders.",
              ],
            },
          ],
        },
        {
          id: "m3-owners-dashboard",
          title: "The owner's KPI dashboard: five to eight numbers",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Monthly management accounts tell you what happened last month. A **key performance indicator (KPI) dashboard** tells you, at a glance, whether the business is on track and where to look. The temptation is to track everything. Resist it. An owner who watches 25 numbers watches none of them properly. Choose **five to eight**, each with a target, reviewed on the same day every month (some weekly).

Good KPIs share four features:

- **They drive results.** They measure the few things that most affect profit and cash in your business.
- **Some lead, some lag.** Lagging indicators (revenue, profit) confirm what happened. Leading indicators (pipeline, orders booked, waste) warn you early.
- **You can influence them.** A KPI you cannot act on is just information.
- **They are cheap to measure.** If it takes Priya a day to calculate, it will not happen monthly.`,
            },
            {
              type: "table",
              caption: "Nomsa's dashboard: June 2026",
              headers: ["KPI", "Why it matters", "Target", "June actual", "Status"],
              rows: [
                ["Revenue vs budget (month and year to date)", "Overall pace", "Within 2% of budget", "Month -1.7%; year to date -1.2%", "Watch"],
                ["Food cost % (ingredients and packaging ÷ revenue)", "Biggest controllable cost", "36% or below", "41%", "Act"],
                ["Active café accounts", "Leading indicator of wholesale revenue", "15", "13", "Act"],
                ["Catering orders and average order value", "Volume and price in the highest-margin channel", "22 orders at R2 500 (June phasing)", "26 at R2 600", "Good"],
                ["Waste % of production (from daily log)", "Leading indicator of food cost", "3% or below", "Not yet measured", "Start"],
                ["Cash balance and weeks of fixed-cost cover", "Survival buffer", "At least 4 weeks (about R138 000)", "R118 000, about 3.4 weeks", "Watch"],
                ["Debtor days (cafés)", "How fast cafés pay", "35 days or below", "About 36 days", "Watch"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "How Nomsa calculates two of them",
              md: `**Weeks of fixed-cost cover**: monthly fixed costs of R150 000 × 12 ÷ 52 = about R34 600 a week. Cash of R118 000 ÷ R34 600 = about **3.4 weeks**. If sales stopped tomorrow, that is how long the business could pay its fixed costs.

**Debtor days**: café debtors of R162 000 at month-end ÷ June café sales of R135 200 × 30 days = about **36 days**. Cafés are taking slightly longer than the 30-day terms to pay. The **Getting Paid: Working Capital** course covers how to bring this down.`,
            },
            {
              type: "framework",
              title: "Choosing your own five to eight",
              steps: [
                { name: "Start with profit and cash", description: "Include one revenue measure against budget, one margin measure and one cash measure. Every business needs these three." },
                { name: "Add your biggest driver", description: "The one quantity that most drives your revenue: active accounts, billable hours, occupancy, website conversion." },
                { name: "Add one leading indicator", description: "Something that warns you a month or two early: pipeline value, quotes sent, orders booked, waste." },
                { name: "Add your biggest risk", description: "Debtor days, customer concentration, staff turnover, stock days: whatever could hurt you most." },
                { name: "Set targets and a traffic light", description: "Each KPI gets a target and a simple status (good, watch, act). Review the 'act' items first." },
              ],
            },
            {
              type: "scenario",
              title: "The 22-KPI spreadsheet",
              situation: `Inspired by a business podcast, Nomsa's nephew builds her a dashboard with 22 KPIs, including social media followers, average loaf weight, staff birthdays and website visits. It takes Priya most of a morning each month to update. Nomsa finds herself skimming it.`,
              question: "What should she do?",
              options: [
                {
                  text: "Keep all 22; more information is always better.",
                  quality: "poor",
                  feedback:
                    "More information is not better if no one acts on it. A dashboard Nomsa skims is not doing its job, and it costs Priya a morning every month.",
                },
                {
                  text: "Cut back to the five to eight numbers that drive profit and cash and that she will act on; move the rest to an occasional review or drop them.",
                  quality: "best",
                  feedback:
                    "A focused dashboard gets read and acted on. Some of the dropped measures (website visits, followers) may still be useful to whoever runs marketing, but they do not belong on the owner's one-page view.",
                },
                {
                  text: "Keep the dashboard but only look at it quarterly to save time.",
                  quality: "ok",
                  feedback:
                    "Looking less often does not fix the problem of looking at the wrong things, and quarterly is too slow to catch issues like the food cost overrun.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bp-my-dashboard",
              prompt: "Draft your own dashboard: list five to eight KPIs with a target for each. Mark which are leading and which are lagging. Which one would have warned you earliest about your last major problem?",
            },
            {
              type: "takeaways",
              items: [
                "Track five to eight KPIs, each with a target and a status.",
                "Include revenue against budget, a margin measure, a cash measure, your main driver, a leading indicator and your biggest risk.",
                "Leading indicators warn early; lagging indicators confirm results.",
                "A dashboard nobody acts on is wasted effort: keep it short and cheap to update.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bp-q3-1",
          prompt: "A business has monthly fixed costs of R86 000 and R120 000 in the bank. Roughly how many weeks of fixed-cost cover does it have?",
          options: ["1.4 weeks", "8 weeks", "14 weeks", "About 6 weeks"],
          correctIndex: 3,
          explanation:
            "Weekly fixed costs = R86 000 × 12 ÷ 52 = about R19 850. R120 000 ÷ R19 850 = about 6 weeks.",
        },
        {
          id: "bp-q3-2",
          prompt: "Halfway through the year, an owner realises the budget will be missed. What is the best practice?",
          options: [
            "Overwrite the budget with new figures so the variance disappears",
            "Keep the original budget, prepare a reforecast alongside it, and list actions to close the gap",
            "Stop reporting against budget for the rest of the year",
            "Wait until year-end and explain the difference then",
          ],
          correctIndex: 1,
          explanation:
            "The budget is the benchmark; the reforecast is current reality; the actions bridge the gap. Overwriting the budget removes the benchmark and the pressure to improve.",
        },
        {
          id: "bp-q3-3",
          prompt: "Which of these is a LEADING indicator for a plumbing business?",
          options: [
            "Number of quotes sent and accepted this month",
            "Last month's net profit",
            "Last year's revenue",
            "Annual financial statements",
          ],
          correctIndex: 0,
          explanation:
            "Quotes sent and accepted predict future revenue. Profit and revenue figures are lagging indicators that confirm what has already happened.",
        },
        {
          id: "bp-q3-4",
          prompt: "Café debtors are R90 000 at month-end and café sales for the month were R75 000. Approximately what are debtor days (using a 30-day month)?",
          options: ["25 days", "30 days", "36 days", "83 days"],
          correctIndex: 2,
          explanation:
            "Debtor days = debtors ÷ monthly sales × 30 = R90 000 ÷ R75 000 × 30 = 36 days.",
        },
      ],
    },
    // MODULE 4
    {
      id: "m4-goals-cash-growth",
      title: "Goals, Cash, Growth and the Monthly Meeting",
      summary:
        "A budget is only useful if it serves your goals and your cash. This module links Sunbird's budget to Nomsa's goals and bank balance, tests whether a new contract and hire are affordable, and sets up a monthly management meeting to run the business by its numbers.",
      lessons: [
        {
          id: "m4-goals-and-cash",
          title: "Linking the budget to goals and cash",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A budget answers "how much profit will we make?". But owners care about more than profit: paying themselves properly, building a cash reserve, repaying a loan, buying equipment, eventually growing or selling the business. And no business pays its bills with profit. It pays them with **cash**.

Profit and cash differ for three main reasons, which you may have met in **Reading the Numbers**:

- **Timing**: customers on credit pay later; suppliers on credit are paid later; stock is bought before it is sold.
- **Capital spending**: equipment purchases use cash immediately but appear in profit only gradually, as depreciation.
- **Financing**: loan capital repayments use cash but are not expenses; new loans bring in cash but are not income. Tax payments also use cash.

So every budget needs a **cash view** alongside it.`,
            },
            {
              type: "table",
              caption: "From budgeted profit to cash: Sunbird FY2027",
              headers: ["Item", "R", "Note"],
              rows: [
                ["Budgeted operating profit (before depreciation and tax)", "103 200", "From the budget"],
                ["Less: oven loan capital repayments", "(48 000)", "R4 000 a month; interest is already in fixed costs"],
                ["Less: replacement mixer", "(45 000)", "Capital purchase planned for August"],
                ["Cash generated before tax and working capital", "10 200", ""],
                ["Then: income tax and provisional tax payments", "To be estimated with the accountant", "Timing and amount depend on taxable profit"],
                ["Then: change in debtors, stock and creditors", "Depends on growth and terms", "Growth usually absorbs cash"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "A profitable budget that barely produces cash",
              md: `Sunbird's budget shows R103 200 profit, but after loan repayments and the mixer, only about **R10 200** of cash is generated, before tax and before any increase in debtors as the business grows. Nomsa's goal of building a reserve of eight weeks of fixed costs (about R277 000) will not happen this year on the current plan. That is not a reason to despair; it is a reason to set a realistic reserve target (for example, four weeks by year-end) and to look hard at the actions that improve both profit and cash.`,
            },
            {
              type: "framework",
              title: "Connecting goals to the budget",
              steps: [
                { name: "Write down two or three goals for the year", description: "Make them specific: 'four weeks of fixed costs in the bank by 28 February', 'owner salary paid every month', 'second baker hired by September if affordable'." },
                { name: "Translate each into numbers", description: "What profit, cash or driver level does each goal require?" },
                { name: "Check the budget against them", description: "Does the budget deliver these numbers? If not, which goal moves, or which action closes the gap?" },
                { name: "Put the goals on the dashboard", description: "If building a reserve matters, weeks of cover belongs on your monthly dashboard." },
              ],
            },
            {
              type: "scenario",
              title: "The tax surprise",
              situation: `In September, Sipho reminds Nomsa that a provisional tax payment is due and estimates the amount based on the budget. Nomsa had not included tax in her cash view at all, and the payment would take her cash balance below two weeks of fixed costs.`,
              question: "What should Nomsa have done, and what should she do now?",
              options: [
                {
                  text: "Ask Sipho to delay submitting the provisional tax return until cash improves.",
                  quality: "poor",
                  feedback:
                    "Late or under-estimated provisional tax can attract penalties and interest. Tax is a known obligation that must be planned, not postponed.",
                },
                {
                  text: "From now on, include estimated tax payments in the monthly cash view, agreed with Sipho at budget time. Now, pay on time, review upcoming spending (for example, delaying a non-essential purchase), and discuss the estimate with Sipho to make sure it reflects the reforecast rather than the original budget.",
                  quality: "best",
                  feedback:
                    "Planning tax into the cash view prevents the surprise next time. Updating the estimate for the lower reforecast profit, within the rules, may reduce the payment legitimately, and delaying discretionary spending protects the buffer. The SA Tax for Small Business course covers provisional tax in detail.",
                },
                {
                  text: "Use the overdraft to pay the tax and say nothing.",
                  quality: "ok",
                  feedback:
                    "Using a facility for a known short-term need can be reasonable, but doing it without fixing the planning problem means it will happen again, and overdraft interest adds cost.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Profit and cash differ because of timing, capital spending, financing and tax.",
                "Every budget needs a cash view: profit, less capital spending and loan repayments, less tax, adjusted for working capital.",
                "Translate your goals into numbers and check the budget delivers them.",
                "Plan tax payments into your cash view with your accountant at budget time.",
              ],
            },
          ],
        },
        {
          id: "m4-growth-and-hiring",
          title: "Budgeting for growth and hiring",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Growth is where budgets earn their keep. A new contract or a new hire changes revenue, costs, capacity and cash all at once, and the effects arrive at different times. The **Hiring Your First People** course covers how to hire well. Here, the question is narrower: **can the business afford it, and when?**

In July, a corporate client in Pietermaritzburg offers Sunbird a six-month catering contract from September to February: daily staff lunches worth **R30 000 a month** (excluding VAT), invoiced monthly on 30-day terms. Sunbird cannot produce it with its current team. Nomsa would need a second baker from 1 August (to recruit and train) and a second mixer (R45 000) for the extra volume, on top of the replacement mixer already in her budget.`,
            },
            {
              type: "table",
              caption: "The contract: incremental effect on FY2027 profit",
              headers: ["Item", "Calculation", "R"],
              rows: [
                ["Contract revenue", "R30 000 × 6 months (Sep to Feb)", "180 000"],
                ["Variable costs", "39% of revenue", "(70 200)"],
                ["Contribution", "", "109 800"],
                ["Second baker", "R12 000 salary + R500 a month allowance for employer costs × 7 months (from 1 August)", "(87 500)"],
                ["Incremental profit (before mixer depreciation)", "", "22 300"],
                ["Full-year run rate if renewed", "R360 000 × 61% minus R150 000 baker cost", "69 600"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Budget the full cost of an employee",
              md: `A new employee costs more than their salary. Allow for employer contributions such as UIF, the Skills Development Levy where your payroll is large enough for it to apply, compensation fund (COID) assessments, and any benefits, overtime, uniforms or equipment you provide. The rates and thresholds change, so ask your payroll provider or accountant for the current figures; at the time of writing, check sars.gov.za and labour.gov.za. Nomsa's R500 a month is her own allowance, confirmed with her payroll provider, not a standard figure.`,
            },
            {
              type: "text",
              md: `The contract adds profit. But what does it do to **cash**? The client pays 30 days after each month-end, so September's invoice is paid at the end of October. Meanwhile the baker is paid from August and ingredients are bought from September. Assuming Sunbird pays for ingredients in the month it uses them:`,
            },
            {
              type: "table",
              caption: "The contract: monthly cash effect",
              headers: ["Month", "Cash in", "Cash out", "Net", "Cumulative"],
              rows: [
                ["August", "0", "Baker R12 500 + mixer R45 000", "(57 500)", "(57 500)"],
                ["September", "0", "Baker R12 500 + variable costs R11 700", "(24 200)", "(81 700)"],
                ["October", "R30 000 (September invoice)", "R24 200", "5 800", "(75 900)"],
                ["November to February", "R30 000 a month", "R24 200 a month", "5 800 a month", "(52 700) by end February"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Profitable, but cash-hungry",
              md: `The contract is profitable (R22 300 this year, about R69 600 a year if renewed), but it needs about **R81 700 of cash at its peak** in September and is still R52 700 down at year-end, largely because of the mixer and the two-month delay before the first payment. With R118 000 in the bank in June and a thin margin of safety, that is a real risk. Profitable growth can still drain cash.`,
            },
            {
              type: "scenario",
              title: "Should Nomsa take the contract?",
              situation: `Nomsa likes the contract: steady volume, a strong corporate reference and a chance to keep a good baker busy in winter. But the cash table worries her, and the client wants an answer by Friday.`,
              question: "What is the most sound response?",
              options: [
                {
                  text: "Decline; any deal that uses cash is too risky for a small business.",
                  quality: "ok",
                  feedback:
                    "Caution is understandable, but the contract is profitable and strategically useful. Declining without exploring ways to reduce the cash strain may waste a good opportunity.",
                },
                {
                  text: "Accept as offered and hope the overdraft covers the gap.",
                  quality: "poor",
                  feedback:
                    "Hope is not a cash plan. The peak need of about R81 700 would push her below a safe buffer at the same time as her quietest season.",
                },
                {
                  text: "Negotiate to reduce the cash strain (for example, a first-month deposit, 14-day payment terms or fortnightly invoicing), consider leasing or financing the mixer, start the baker closer to September if training allows, then accept if the revised cash table stays above her minimum buffer.",
                  quality: "best",
                  feedback:
                    "This keeps the profitable deal while managing the real constraint, which is cash. Moving the first receipt earlier or spreading the mixer cost can cut the peak need sharply. Corporate clients often accept reasonable terms from a supplier who explains them clearly.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Budget growth for its effect on profit, capacity and cash, month by month.",
                "Budget the full cost of an employee, not just the salary; check current employer contribution rates with your payroll provider.",
                "Profitable growth can still need significant cash up front.",
                "Negotiate terms, timing and financing to bring the cash need within your safe buffer.",
              ],
            },
          ],
        },
        {
          id: "m4-management-meeting",
          title: "The monthly management meeting",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Everything in this course comes together in one habit: a **monthly management meeting** where you review the numbers and make decisions. In a business with a team, it involves your key people. In a one-person business, it is a meeting with yourself, in your calendar, with the same discipline.

The meeting works best when it happens on the **same working day every month**, soon after the books close. Sunbird's is on the second Tuesday: Priya closes the books by the first Friday, prepares the dashboard and variance report by Monday, and Nomsa, Priya and the head baker meet for 60 minutes.`,
            },
            {
              type: "framework",
              title: "A 60-minute monthly management meeting agenda",
              steps: [
                { name: "Last month's actions (5 minutes)", description: "Was each action from last month done? What was the result? Carry forward anything unfinished, with a new date." },
                { name: "Dashboard (10 minutes)", description: "Walk through the five to eight KPIs. Spend time on 'act' items, not on the ones that are green." },
                { name: "Variances (15 minutes)", description: "Review material variances against the phased budget. For each: timing or real, recurring, controllable?" },
                { name: "Cash and the next 13 weeks (10 minutes)", description: "Current cash, weeks of cover and any large payments or receipts coming up: tax, equipment, big orders." },
                { name: "Decisions and the forecast (15 minutes)", description: "Decide what to do. If something material has changed, agree whether to reforecast." },
                { name: "Actions (5 minutes)", description: "Write each action with an owner and a date. This list opens next month's meeting." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Sunbird's October meeting, in brief",
              md: `**Actions from September:** second butter supplier in place (done); daily waste log running (done, waste down from about 6% to 3.5%); two café visits converted into one new account (partly done).

**Dashboard:** food cost back to 37.5% (watch); café accounts 14 (watch); cash R96 000 after the mixer and provisional tax (watch); corporate contract on track.

**Decisions:** keep a careful eye on cash until the December peak; push for the second new café account before year-end functions start; delay the planned retail counter refresh to March.

**Actions:** Nomsa to follow up two café leads by 25 October; head baker to trial a lower-cost croissant recipe by 31 October; Priya to update the reforecast for Q4 by 10 November.`,
            },
            {
              type: "scenario",
              title: "The meeting that keeps slipping",
              situation: `By November, Nomsa notices that the monthly meeting has been postponed twice because of busy weeks. Each time, the team said they would "catch up next month". The October dashboard was never discussed and two actions have quietly lapsed.`,
              question: "What is the best way to get the habit back on track?",
              options: [
                {
                  text: "Cancel the meeting until the quieter months in January.",
                  quality: "poor",
                  feedback:
                    "December is Sunbird's most important month for profit and cash. Dropping the review exactly when the stakes are highest is the opposite of what the numbers need.",
                },
                {
                  text: "Hold a shorter, 30-minute version now focused on cash, the dashboard 'act' items and lapsed actions, and protect a fixed date in the calendar for every month, including busy ones.",
                  quality: "best",
                  feedback:
                    "A shorter meeting that happens beats a perfect one that does not. Protecting a fixed date, and adapting the length to the season, keeps the habit alive when it matters most.",
                },
                {
                  text: "Replace the meeting with a WhatsApp message of the dashboard each month.",
                  quality: "ok",
                  feedback:
                    "Sharing the dashboard keeps people informed, but a message does not produce discussion, decisions or accountable actions, which are the purpose of the meeting.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bp-meeting-date",
              prompt: "Choose the working day each month for your management meeting. Who will attend (even if it is just you), what will you prepare beforehand, and what is the first action you expect to come out of it?",
            },
            {
              type: "takeaways",
              items: [
                "Hold a monthly management meeting on a fixed day, soon after the books close.",
                "Follow a consistent agenda: last month's actions, dashboard, variances, cash, decisions, new actions.",
                "Every meeting ends with actions that have owners and dates.",
                "Protect the meeting in busy months; shorten it rather than skip it.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bp-q4-1",
          prompt: "A business budgets R250 000 operating profit before depreciation. It plans R80 000 of loan capital repayments and a R120 000 equipment purchase. Before tax and working capital changes, how much cash does the budget generate?",
          options: ["R250 000", "R50 000", "R130 000", "R170 000"],
          correctIndex: 1,
          explanation:
            "R250 000 minus R80 000 loan capital minus R120 000 equipment = R50 000. Loan capital and capital purchases use cash but are not expenses in the profit figure.",
        },
        {
          id: "bp-q4-2",
          prompt: "A new contract will add profit but the client pays 60 days after invoice, and the business must hire and buy stock up front. What does this most likely mean?",
          options: [
            "The contract will improve cash from the first month",
            "The contract should be declined because it is unprofitable",
            "The contract may need significant cash before it pays back, so the cash timing must be planned and, ideally, negotiated",
            "Cash timing does not matter if the contract is profitable",
          ],
          correctIndex: 2,
          explanation:
            "Costs arrive before receipts, so profitable growth can drain cash. Planning the timing and negotiating terms such as deposits or shorter payment periods reduces the risk.",
        },
        {
          id: "bp-q4-3",
          prompt: "An owner budgets a new employee at their gross salary only. What is the main risk?",
          options: [
            "The employee will be overpaid",
            "SARS will reject the budget",
            "There is no risk; salary is the full cost",
            "The cost is understated, because employer contributions, benefits and other employment costs are left out",
          ],
          correctIndex: 3,
          explanation:
            "Employer contributions (such as UIF, SDL where applicable and COID), benefits, equipment and overtime all add to the cost of an employee. Check current rates with your payroll provider or accountant.",
        },
        {
          id: "bp-q4-4",
          prompt: "What should open each monthly management meeting?",
          options: [
            "A review of whether last month's actions were completed and what resulted",
            "A detailed review of every line in the general ledger",
            "A brainstorm of new product ideas",
            "A discussion of next year's budget",
          ],
          correctIndex: 0,
          explanation:
            "Starting with last month's actions creates accountability and closes the loop between review and results. Line-by-line ledger reviews waste meeting time.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "bp-f-1",
        prompt: "A tutoring business has 40 learners, each attending 8 sessions a month at R250 a session. What is its monthly revenue on these drivers?",
        options: ["R10 000", "R2 000", "R80 000", "R100 000"],
        correctIndex: 2,
        explanation: "40 learners × 8 sessions × R250 = R80 000 a month.",
      },
      {
        id: "bp-f-2",
        prompt: "A business wants R300 000 profit. Its bottom-up budget shows R180 000. Which response best reflects good budgeting practice?",
        options: [
          "Identify specific actions with estimated values (price, cost rate, volume), include those it is confident of, and accept a revised target if the gap remains",
          "Increase the revenue line until profit reaches R300 000",
          "Reduce every cost line by 10% without a plan",
          "Abandon the budget",
        ],
        correctIndex: 0,
        explanation:
          "The gap between a bottom-up budget and a goal should be closed with real, costed actions. Changing numbers without changing the business makes the budget meaningless.",
      },
      {
        id: "bp-f-3",
        prompt: "A business has fixed costs of R1 200 000 and a contribution margin of 48%. Its budgeted revenue is R2 700 000. What is its approximate margin of safety?",
        options: ["48%", "About 2.5%", "About 52%", "About 7%"],
        correctIndex: 3,
        explanation:
          "Break-even = R1 200 000 ÷ 0.48 = R2 500 000. Margin of safety = (R2 700 000 minus R2 500 000) ÷ R2 700 000 = about 7%.",
      },
      {
        id: "bp-f-4",
        prompt: "A food truck owner's profit was R12 000 below budget. Revenue was R5 000 below budget (contribution margin 60%), food cost was 2 points above budget on actual revenue of R300 000, and fixed costs were R3 000 over. Do these explain the full variance?",
        options: [
          "No, there is R9 000 unexplained",
          "Yes: R3 000 volume + R6 000 food cost rate + R3 000 fixed costs = R12 000",
          "No, the variance should be R14 000",
          "It cannot be calculated without the balance sheet",
        ],
        correctIndex: 1,
        explanation:
          "Volume: R5 000 × 60% = R3 000. Food cost: 2% × R300 000 = R6 000. Fixed: R3 000. Total R12 000, so the variance is fully explained.",
      },
      {
        id: "bp-f-5",
        prompt: "In March, an events company's revenue is well below one-twelfth of its annual budget. March is always quiet. What is the most likely issue?",
        options: [
          "The company is failing",
          "Fixed costs are too high",
          "The budget has not been phased to reflect seasonality",
          "VAT has been included",
        ],
        correctIndex: 2,
        explanation:
          "Comparing a seasonal month with an even split of the annual budget creates a misleading variance. Phasing the budget fixes the comparison.",
      },
      {
        id: "bp-f-6",
        prompt: "Which approach to a mid-year reforecast is best?",
        options: [
          "Replace the budget with the reforecast so the report shows no variances",
          "Never reforecast; the budget is enough",
          "Lower all targets to match the latest month",
          "Keep the budget, add a reforecast built from actuals plus updated estimates, and show the gap with actions to close it",
        ],
        correctIndex: 3,
        explanation:
          "Keeping the budget preserves the benchmark; the reforecast shows current reality; the gap and actions show how you plan to respond.",
      },
      {
        id: "bp-f-7",
        prompt: "An owner wants a KPI that gives early warning of falling revenue in a B2B services firm. Which is the best choice?",
        options: [
          "Value of new proposals sent and pipeline expected to close in the next 60 days",
          "Last year's net profit",
          "Total fixed assets",
          "Number of staff birthdays this month",
        ],
        correctIndex: 0,
        explanation:
          "Pipeline and proposals are leading indicators: they predict revenue before it arrives. Last year's profit is lagging and the others are irrelevant to revenue.",
      },
      {
        id: "bp-f-8",
        prompt: "Marketing is R4 000 under budget this month because a planned campaign moved to next month. How should the owner treat this?",
        options: [
          "As a permanent saving",
          "As a timing difference that will reverse next month",
          "As an adverse variance",
          "As extra profit for the year",
        ],
        correctIndex: 1,
        explanation:
          "Spending that has moved, not disappeared, is a timing difference. The full-year cost is unchanged.",
      },
      {
        id: "bp-f-9",
        prompt: "A business budgets R400 000 operating profit. It will repay R150 000 of loan capital and buy a R200 000 vehicle, and its debtors will grow because sales are rising. What is the most accurate statement about cash?",
        options: [
          "Cash will increase by R400 000",
          "Cash will increase by at least R50 000",
          "Cash is unaffected by debtors",
          "At most R50 000 of cash is generated before tax, and growing debtors and tax payments will reduce that further, possibly below zero",
        ],
        correctIndex: 3,
        explanation:
          "R400 000 minus R150 000 minus R200 000 = R50 000 before tax and working capital. Growing debtors absorb cash and tax uses cash, so the result could be negative.",
      },
      {
        id: "bp-f-10",
        prompt: "A new contract adds R25 000 contribution a month from month 2, but requires a hire costing R15 000 a month from month 1 and the client pays 30 days after month-end. When is the business's cumulative cash position from the contract at its lowest (ignoring other costs)?",
        options: [
          "At the end of month 2, before the first payment arrives",
          "At the end of month 1",
          "At the end of month 6",
          "It is never negative",
        ],
        correctIndex: 0,
        explanation:
          "Month 1: hire paid, no revenue (minus R15 000). Month 2: hire paid and variable costs incurred for the first month's delivery, but the month 2 invoice is only paid at the end of month 3. Cumulative cash is lowest at the end of month 2, before receipts start.",
      },
      {
        id: "bp-f-11",
        prompt: "A one-person consultancy keeps skipping its monthly review because the owner is busy with clients. What is the best fix?",
        options: [
          "Review the numbers only at year-end with the accountant",
          "Hire a full-time finance manager",
          "Schedule a fixed monthly slot, shorten the review to the essentials (actions, dashboard, cash, decisions) and treat it like a client meeting",
          "Stop budgeting",
        ],
        correctIndex: 2,
        explanation:
          "A short, protected review that actually happens is far more valuable than a long one that does not. Year-end review is too late to act.",
      },
      {
        id: "bp-f-12",
        prompt: "Food cost at a bakery is 4 points over budget, the gas bill is R1 500 over budget, and a lost customer cost R6 000 of contribution this month. With limited time, which should the owner tackle first, and why?",
        options: [
          "The gas bill, because it is easiest to understand",
          "The food cost, because it is large, recurs on every sale and is largely controllable through waste, recipes, suppliers and pricing",
          "Nothing; variances even out over the year",
          "The lost customer only, because revenue always matters most",
        ],
        correctIndex: 1,
        explanation:
          "Prioritise variances that are large, recurring and controllable. A four-point food cost overrun affects every rand of revenue for the rest of the year. Replacing the customer matters too, but takes longer and is worth less at a poor margin.",
      },
    ],
  },
};

export default course;
