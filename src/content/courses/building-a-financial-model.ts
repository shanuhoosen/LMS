import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * - Standard South African company income tax rate of 27% (years of assessment ending on or after
 *   31 March 2023; unchanged for years ending 1 April 2026 to 31 March 2027 per Budget 2026).
 *   Source: https://www.sars.gov.za/tax-rates/income-tax/companies-trusts-and-small-business-corporations-sbc/
 *   and https://www.sars.gov.za/about/sars-tax-and-customs-system/budget/budget-2026-frequently-asked-questions/
 * - Small business corporations (SBCs) are taxed on a separate progressive scale rather than the flat 27%.
 *   Source: same SARS page as above. (No SBC rates or thresholds are stated in the course.)
 * - Provisional tax exists and means companies pay income tax during the year (concept only, no dates
 *   or percentages stated). Source: UNVERIFIED (well-established concept; confirm wording on sars.gov.za provisional tax pages)
 * - The 12% loan interest rate, R750 subscription fee, salaries and all other case figures are
 *   fictional modelling assumptions, not market rates.
 *
 * RUNNING CASE: Amanzi Pure (Pty) Ltd, a fictional eThekwini (Durban) business founded by
 * Nomvula Dlamini. It installs water filtration units in offices, clinics, salons and small
 * factories and charges a monthly subscription that covers the unit, filter changes and servicing.
 * Amanzi owns the units (capex, depreciated over 5 years). Two-year annual forecast. All figures R'000.
 *
 * Drivers (base case):
 *   Customers: Y1 opening 200, new 180 (720 leads x 25%), churn 40 (20% of opening), closing 340, average 270
 *              Y2 opening 340, new 240 (960 leads x 25%), churn 68, closing 512, average 426
 *   Price R750/month = R9 000/yr. Installation fee R1 000 per new customer.
 *   Direct cost R2 000 per average customer per year; installation cost R600 per new customer.
 *   Unit cost R3 000 per new customer (capex), 5-year straight line, full year in year of purchase.
 *   Existing assets depreciate R150 a year. Bakkie R360 bought in Y2, 5 years.
 *
 * Income statement:            Y1       Y2
 *   Revenue                  2 610    4 074   (2 430 + 180; 3 834 + 240)
 *   Cost of sales             (648)    (996)  (540 + 108; 852 + 144)
 *   Gross profit             1 962    3 078
 *   Overheads               (1 544)  (2 056)
 *   EBITDA                     418    1 022
 *   Depreciation              (258)    (474)  (150 + 108; 150 + 108 + 144 + 72)
 *   EBIT                       160      548
 *   Interest (12%)             (60)     (48)  (on 500; on 400)
 *   Profit before tax          100      500
 *   Tax 27%                    (27)    (135)
 *   Net profit                  73      365
 *
 * Balance sheet:     Start     Y1     Y2
 *   PPE               600    882  1 488   (600 + 540 - 258; 882 + 1 080 - 474)
 *   Inventory          60     90    120
 *   Debtors           150    255    384   (closing customers x R750)
 *   Cash              250    347    484
 *   Total assets    1 060  1 574  2 476
 *   Creditors          40     54     83   (one month of cost of sales)
 *   Tax payable         0     27    135
 *   Loan                0    400    300
 *   Share capital     100    100    600
 *   Retained earnings 920    993  1 358
 *   Total           1 060  1 574  2 476
 *
 * Cash flow:                      Y1      Y2
 *   Operating                    237     817  (NP + dep + change in tax payable - debtors - inventory + creditors)
 *   Investing                   (540) (1 080)
 *   Financing                    400     400  (Y1: loan 500 - 100; Y2: shares 500 - repayment 100)
 *   Net change                    97     137
 *   Cash 250 -> 347 -> 484. Y2 without the R500 equity: closing cash (16).
 *
 * Y2 scenarios (EBITDA): worst 591, base 1 022, best 1 375. Capex: 840, 1 080, 1 260.
 */

const course: CourseContent = {
  slug: "building-a-financial-model",
  description: `A financial model is not a spreadsheet full of hopeful numbers. Done well, it is the clearest thinking tool an owner has: a structured way to turn what you believe about customers, prices, costs and timing into a forecast you can test, question and defend. Funders use your model to judge whether you understand your own business. You should use it to decide when to hire, how fast to grow, how much money to raise and what could sink you.

**Building a Financial Model** takes you from a blank page to a driver-based, three-statement forecast with scenarios. We follow a single fictional business, Amanzi Pure, a Durban water filtration company on a subscription model, through a full two-year forecast. You will build revenue from customer numbers, conversion, price and churn; plan costs and headcount; and link the income statement, balance sheet and cash flow statement so that they reconcile to the last rand. Then you will stress-test the forecast with best, base and worst cases and find out which assumptions really matter.

The course is spreadsheet-agnostic. We teach structure and logic, not button clicks, so everything applies whether you use Excel, Google Sheets or anything else. It is an advanced course: you will get the most from it if you can already read the three financial statements (see Reading the Numbers) and have done a simple cash flow forecast (see Cash Flow Survival).`,
  outcomes: [
    "Explain what a financial model is for and decide what level of detail a given decision or funder needs",
    "Structure a model with separate inputs, calculations and outputs so that it is easy to check and change",
    "Build driver-based revenue forecasts for funnel, capacity and subscription businesses, including churn",
    "Plan direct costs, overheads and headcount, and test them against capacity",
    "Link a forecast income statement, balance sheet and cash flow statement, including working capital, capex, depreciation, tax and funding",
    "Run scenarios and sensitivity analysis to identify the assumptions that matter most",
    "Sanity-check a model, avoid the common errors and present it convincingly to funders",
  ],
  audience: [
    "Founders preparing to raise a loan, grant or investment who need a forecast they can defend",
    "Owners of growing businesses deciding when to hire, invest in equipment or expand",
    "Finance-minded professionals planning to start a business who want to test the numbers first",
    "Anyone who has completed Reading the Numbers or Budgeting & Planning and wants to go further",
  ],
  modules: [
    // ------------------------- MODULE 1 -------------------------
    {
      id: "m1-purpose-and-structure",
      title: "What a Model Is For and How to Build It",
      summary:
        "Before you type a single number, decide what the model must answer and lay it out so others can follow it. This module covers the purpose of a model, the decisions it supports and the inputs, calculations and outputs structure used throughout the course.",
      lessons: [
        {
          id: "m1-what-a-model-is-for",
          title: "What a financial model is for",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A **financial model** is a structured set of calculations that turns assumptions about your business into forecast financial statements. A budget says what you plan to spend this year. A cash flow forecast says when money will come in and go out. A model goes further: it shows *why* the numbers are what they are, by linking every output back to a small number of business drivers you can change.

That last point is what makes a model useful. If your revenue line is simply "R2.6 million, up 30%", nobody can test it, including you. If revenue is built from leads, conversion rates, customer numbers, churn and price, every person who looks at it can ask the right question: *is 25% conversion realistic?* That is a conversation you can win with evidence.`,
            },
            {
              type: "framework",
              title: "Three jobs a model does",
              steps: [
                {
                  name: "Support decisions",
                  description:
                    "Should we hire a third technician in March or June? Buy a second vehicle or lease it? Raise prices by R50 a month? A model lets you compare the options on profit, cash and risk before you commit.",
                },
                {
                  name: "Support funding",
                  description:
                    "Banks, grant funders and investors all want to see how much you need, what it will be spent on, when you will need it and how they get their money (or their impact) back. The model is the evidence behind your ask.",
                },
                {
                  name: "Test assumptions",
                  description:
                    "Writing the assumptions down exposes the ones you have never checked. Running scenarios shows which of them could break the business. That tells you where to spend your time collecting real data.",
                },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Amanzi Pure",
              md: `Throughout this course we follow **Amanzi Pure (Pty) Ltd**, a fictional business in Durban founded by **Nomvula Dlamini**. Amanzi installs water filtration units in offices, clinics, hair salons and small factories. Customers pay a monthly subscription of **R750** (excluding VAT), which covers the unit, filter changes and servicing. Amanzi owns the units.

Today Amanzi has **200 customers**, two technicians and an admin and sales coordinator. Nomvula believes she can more than double the customer base in two years, but every new customer needs a R3 000 unit bought up front. She suspects growth will eat cash, and she wants to know how much funding she needs and when. All figures in the course are in **R'000** (thousands of rand) unless stated otherwise.`,
            },
            {
              type: "text",
              md: `**How much detail?** The right level of detail depends on the decision. A model that will be scrutinised by an investor needs three linked statements, monthly detail for at least the first year and clear scenarios. A model to decide whether to buy a second delivery vehicle might need only a few rows. A useful rule: *model the drivers you can influence or that carry the most risk in detail, and keep everything else simple.*

**How far ahead?** Most small-business models cover two to three years for funding, five at most. The first year is usually monthly, because cash pinch-points hide inside annual totals. Later years can be annual. Forecasts beyond three years are almost pure assumption, and experienced funders know it. In this course we build a two-year annual model so that every number fits on a page and can be reconciled by hand. In practice you would run year one monthly, using exactly the same logic.`,
            },
            {
              type: "scenario",
              title: "The R60 000 model",
              situation: `Sizwe runs a small panel-beating business in Pietermaritzburg and wants a R400 000 equipment loan for a new spray booth. A consultant offers to build him "a full five-year, three-statement model with 40 tabs" for R60 000. Sizwe's bank manager has asked for a cash flow forecast, recent financial statements and an explanation of how the booth increases capacity.`,
              question: "What is the best approach for Sizwe?",
              options: [
                {
                  text: "Commission the 40-tab model. The more detailed the model, the more seriously the bank will take him.",
                  quality: "poor",
                  feedback:
                    "Complexity is not credibility. A 40-tab, five-year model for a R400 000 loan costs 15% of the loan, will be hard for Sizwe to explain and will not be read in full. Banks want to see that the repayments are affordable, which a much simpler model shows clearly.",
                },
                {
                  text: "Build a focused model himself: capacity before and after the booth, the extra jobs and margin, a monthly cash flow for 24 months and the loan repayments, with a worst case.",
                  quality: "best",
                  feedback:
                    "This matches the model to the decision and the funder. The key drivers are capacity, job volume and margin, and the key risk is whether repayments are affordable if volumes disappoint. Sizwe will understand every number, which matters when the bank manager asks questions.",
                },
                {
                  text: "Send the bank last year's financial statements only. Forecasts are guesses anyway.",
                  quality: "ok",
                  feedback:
                    "Historical statements are essential, and it is true that forecasts are uncertain. But the bank asked for a forecast for good reason: it needs to see how the booth changes the business and whether repayments fit. Refusing to forecast suggests Sizwe has not thought it through.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fm-model-purpose",
              prompt: "Write down the two or three decisions or funding conversations your model must support in the next 12 months. What question would a sceptical funder ask first?",
            },
            {
              type: "takeaways",
              items: [
                "A financial model links forecast statements back to business drivers you can test and change.",
                "Models support decisions, support funding and expose untested assumptions.",
                "Match the level of detail to the decision and the audience; complexity is not credibility.",
                "Use monthly detail for at least the first year, because cash problems hide inside annual totals.",
              ],
            },
          ],
        },
        {
          id: "m1-inputs-calculations-outputs",
          title: "Structure: inputs, calculations, outputs",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The single biggest difference between a model that people trust and one they do not is **structure**. A model where assumptions are typed directly into formulas, scattered across sheets, is impossible to check. A model with a clear flow from inputs to outputs can be reviewed by a stranger in an hour.`,
            },
            {
              type: "framework",
              title: "The three layers of a model",
              intro: "Keep these three layers physically separate, on different sheets or clearly marked sections.",
              steps: [
                {
                  name: "Inputs (assumptions)",
                  description:
                    "Every number you chose rather than calculated: price, conversion rate, churn, salaries, rent, unit cost, interest rate, tax rate, debtor terms. Each appears once, with a label, a unit (R, %, months) and ideally a note on where it came from. Inputs are often shaded a distinct colour so nobody overwrites a formula by mistake.",
                },
                {
                  name: "Calculations (workings)",
                  description:
                    "The engine. Customer numbers, revenue by stream, cost of sales, headcount costs, depreciation schedules, loan schedules and working capital balances. Calculations only ever refer to inputs or to other calculations. They contain no typed-in numbers.",
                },
                {
                  name: "Outputs",
                  description:
                    "What the reader sees: the income statement, balance sheet, cash flow statement, key ratios, charts and a scenario summary. Outputs pull from calculations and do no heavy lifting themselves.",
                },
              ],
            },
            {
              type: "table",
              caption: "Amanzi Pure: key inputs (base case)",
              headers: ["Input", "Year 1", "Year 2", "Source or reasoning"],
              rows: [
                ["Opening customers", "200", "340", "Year 1: customer list; Year 2: calculated"],
                ["Qualified leads per year", "720", "960", "60 then 80 a month, from last 6 months' enquiries plus planned sales hire"],
                ["Conversion rate", "25%", "25%", "Last 12 months: 1 in 4 site visits signed"],
                ["Annual churn (% of opening customers)", "20%", "20%", "Last year: 38 of 190 cancelled"],
                ["Monthly subscription", "R750", "R750", "Current price list, held flat in base case"],
                ["Installation fee per new customer", "R1 000", "R1 000", "Current price list"],
                ["Direct cost per customer per year", "R2 000", "R2 000", "Filters, parts and service travel, from supplier invoices"],
                ["Installation cost per new customer", "R600", "R600", "Fittings and technician time"],
                ["Unit cost per new customer (capex)", "R3 000", "R3 000", "Supplier quote"],
                ["Useful life of units and vehicles", "5 years", "5 years", "Accountant's policy"],
                ["Interest rate on term loan", "12%", "12%", "Indicative quote (illustrative)"],
                ["Company income tax rate", "27%", "27%", "Standard SARS rate at the time of writing"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why one input, one place matters",
              md: `Suppose the R750 price is typed into twelve different formulas. Nomvula decides to test R800. She changes eleven of them and misses one. The model still runs, the statements still look plausible, and one month of revenue is quietly wrong. **Every input should live in exactly one cell, and every formula should refer to it.** This is the rule that makes scenarios possible: change the input once, and the whole model updates.`,
            },
            {
              type: "text",
              md: `A few more structural habits separate professional models from fragile ones:

- **Consistent timeline.** Every calculation sheet uses the same columns for the same periods. Year 1 is always in the same column, so a formula copied across stays correct.
- **One direction of flow.** Inputs feed calculations, calculations feed outputs. Avoid formulas that reach back from an output into an input sheet.
- **Signs you can rely on.** Decide whether costs are shown as negatives or positives and stick to it. Mixed sign conventions are one of the most common sources of errors (see Module 5).
- **Checks built in.** Add a row that tests whether the balance sheet balances and whether the cash on the cash flow statement equals the cash on the balance sheet. If a check shows anything other than zero, you know immediately.
- **A cover page.** State what the model is for, the date, the version, who built it and the key assumptions in plain words.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Label units relentlessly",
              md: `Is that churn figure monthly or annual? Is the salary per month or per year? Is the column in rand or R'000? Most modelling disasters come from units, not maths. Put the unit next to every input and in every row label.`,
            },
            {
              type: "scenario",
              title: "Inheriting a model",
              situation: `Nomvula's previous bookkeeper built a forecast for a bank application two years ago. When Nomvula opens it, revenue formulas look like "=200*750*12*1.15" and the cost sheet has different growth rates typed into different months. The bank wants an updated version by Friday.`,
              question: "What should Nomvula do?",
              options: [
                {
                  text: "Update the numbers inside the existing formulas so the totals look right for this year.",
                  quality: "poor",
                  feedback:
                    "This is fastest today and most expensive tomorrow. Hard-coded numbers inside formulas cannot be tested or changed reliably, and the 1.15 looks like VAT has been added to revenue, which is wrong for a forecast income statement. Any scenario the bank asks for will mean rewriting everything under pressure.",
                },
                {
                  text: "Rebuild a simple version with a separate inputs section, so each assumption appears once and every formula refers to it.",
                  quality: "best",
                  feedback:
                    "A clean rebuild of a small model takes less time than people expect, and it pays back the first time someone asks 'what if churn is higher?'. It also forces Nomvula to look at each assumption, which is the point. She can still use the old file as a reference for historical numbers.",
                },
                {
                  text: "Ask the bank for an extension of a month so she can build a 5-year monthly model from scratch.",
                  quality: "ok",
                  feedback:
                    "Rebuilding is right, but a five-year monthly model is more than the bank needs and a month's delay may cost her the application slot. A two-year model, monthly for year one, with clean inputs, is achievable by Friday and is what lenders usually want.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Separate inputs, calculations and outputs, and keep the flow in one direction.",
                "Every assumption lives in one place with a label, a unit and a source; formulas never contain typed-in numbers.",
                "Use a consistent timeline, a consistent sign convention and built-in checks.",
                "A clean structure is what makes scenarios and review possible.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "A founder's model shows revenue as a single typed number for each year with a growth percentage. An investor asks how the revenue was built. What is the main weakness?",
          options: [
            "The model should show revenue including VAT",
            "Revenue is not linked to drivers such as customers, conversion and price, so it cannot be tested",
            "The growth percentage should be monthly, not annual",
            "Investors only care about profit, not revenue",
          ],
          correctIndex: 1,
          explanation:
            "Without drivers, nobody can test whether the revenue is realistic or see what would change it. Building revenue from customers, conversion, churn and price lets the founder defend each assumption with evidence. Forecast revenue should exclude VAT.",
        },
        {
          id: "m1q2",
          prompt: "Which item belongs on the inputs (assumptions) sheet rather than the calculations sheet?",
          options: [
            "Closing customer numbers for each year",
            "The depreciation charge for Year 2",
            "Total revenue by stream",
            "The monthly churn rate the founder expects",
          ],
          correctIndex: 3,
          explanation:
            "Inputs are numbers you choose rather than calculate. The churn rate is an assumption. Closing customers, depreciation and revenue are all calculated from inputs, so they belong in the calculations layer.",
        },
        {
          id: "m1q3",
          prompt: "A business needs a model to support a R2 million investment pitch. Which design is most appropriate?",
          options: [
            "Three linked statements, monthly for the first year and annual for years two and three, with scenarios",
            "A single annual income statement for five years",
            "A monthly cash flow for five years with no income statement or balance sheet",
            "Last year's actual statements with a 20% uplift applied to every line",
          ],
          correctIndex: 0,
          explanation:
            "An investor needs to see profit, position and cash, linked, with enough monthly detail to spot cash pinch-points early on and scenarios to show the risks. Five years of monthly detail is usually false precision, and a flat uplift has no drivers.",
        },
        {
          id: "m1q4",
          prompt: "Nomvula wants to test what happens if Amanzi's price rises from R750 to R800 a month. In a well-structured model, what should she need to change?",
          options: [
            "Every revenue formula that contains the price",
            "The income statement, balance sheet and cash flow separately",
            "One input cell for the monthly subscription",
            "Nothing; price changes cannot be modelled",
          ],
          correctIndex: 2,
          explanation:
            "If each input lives in one place and every formula refers to it, changing one cell updates the entire model, including all three statements. Needing to edit multiple formulas is a sign of poor structure and invites errors.",
        },
      ],
    },
    // ------------------------- MODULE 2 -------------------------
    {
      id: "m2-revenue-drivers",
      title: "Driving Revenue",
      summary:
        "Revenue is the most important and most optimistic line in any model. This module shows how to build it from the bottom up using funnel, capacity and subscription logic, and how to model churn properly.",
      lessons: [
        {
          id: "m2-funnel-and-capacity",
          title: "Bottom-up revenue: funnels and capacity",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `There are two ways to forecast revenue. **Top-down** starts with the size of the market and assumes a share: "the office water market in KwaZulu-Natal is R200 million, so if we win 2%, that is R4 million". **Bottom-up** starts with the activities that actually produce sales: how many people hear about you, how many become customers, how much they pay and how often.

Top-down figures are useful as a sanity check (more on that in Module 5), but they are a poor basis for a forecast. Winning "2% of the market" says nothing about how you will do it. Funders have seen thousands of "if we just get 1%" plans. Bottom-up revenue, built from drivers you can measure, is far more credible.`,
            },
            {
              type: "framework",
              title: "Three common revenue engines",
              intro: "Most small businesses fit one of these patterns, or a combination.",
              steps: [
                {
                  name: "Funnel: reach x conversion x value",
                  description:
                    "Visitors, leads or enquiries, multiplied by a conversion rate, multiplied by average order value. Suits online shops, retailers, professional services and anything that sells one transaction at a time.",
                },
                {
                  name: "Capacity: capacity x utilisation x price",
                  description:
                    "Rooms, chairs, machines, vehicles or billable hours, multiplied by how much of that capacity is used, multiplied by the price per unit. Suits guesthouses, salons, workshops, consultancies and manufacturers.",
                },
                {
                  name: "Subscription: customers x price, with acquisition and churn",
                  description:
                    "Customers paying a recurring fee. Revenue depends on how many customers you add, how many you lose, and the fee. Suits software, servicing contracts, memberships and rentals, like Amanzi.",
                },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Funnel example: an online homeware store",
              md: `A Johannesburg online homeware store gets **12 000** visitors a month. **2.5%** place an order, and the average order is **R420** (excluding VAT).

- Orders: 12 000 x 2.5% = **300 a month**
- Revenue: 300 x R420 = **R126 000 a month**

Now the model tells the owner where to focus. Increasing traffic by 20% adds R25 200 a month. Increasing conversion from 2.5% to 3.0% does the same, often at much lower cost than buying more traffic. Increasing the average order to R460 with bundles adds R12 000. Each lever has its own cost and its own evidence.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Capacity example: a Clarens guesthouse",
              md: `A guesthouse has **8 rooms**, open 365 days a year. Average occupancy is **55%** and the average room rate is **R950** a night.

- Available room-nights: 8 x 365 = **2 920**
- Sold room-nights: 2 920 x 55% = **1 606**
- Revenue: 1 606 x R950 = **R1 525 700 a year**

The capacity model has a ceiling built in. Even at 100% occupancy, the guesthouse cannot exceed 2 920 room-nights. If a forecast needs more revenue than the capacity allows, the plan must include more capacity (more rooms) and the cost of building it. In practice, occupancy also varies by season, so a monthly model would use different occupancy rates for December and June.`,
            },
            {
              type: "text",
              md: `**Where do the driver values come from?** In order of credibility:

1. **Your own history.** Last year's enquiries, conversion and average sale. The best evidence you have.
2. **Pilots and pre-sales.** Signed letters of intent, a trial with ten customers, a waiting list.
3. **Comparable businesses.** Industry reports, trade associations, a mentor who runs a similar business.
4. **Reasoned estimates.** Clearly labelled as such, ideally with a range rather than a single number.

Whatever the source, write it next to the input. When a funder asks "where does 25% conversion come from?", you want to answer "38 of our last 152 site visits signed", not "it felt about right".`,
            },
            {
              type: "scenario",
              title: "The hockey stick",
              situation: `Thabo is building a model for his new mobile car-wash business in Tshwane, with two vans. His draft shows 40 washes a day in month one, rising to 220 a day by month twelve, at R180 a wash. Each van and its two-person crew can realistically complete about 30 washes a day.`,
              question: "What is the most important correction to Thabo's revenue model?",
              options: [
                {
                  text: "Lower the price to R150 so the forecast looks more conservative.",
                  quality: "poor",
                  feedback:
                    "Price is not the problem. The forecast breaks the capacity limit: two vans can do about 60 washes a day, so 220 a day is impossible without roughly seven or eight vans and the crews, fuel and finance to go with them. Lowering the price would hide the real flaw.",
                },
                {
                  text: "Add a capacity check: washes per day cannot exceed vans x 30, and add vans (with their costs and funding) only when demand justifies them.",
                  quality: "best",
                  feedback:
                    "Linking revenue to capacity forces the cost and capex side of growth into the model. If Thabo wants 220 washes a day, the model will show the vans, crews and money he needs. It also tells him when the next van is justified, which is a real decision.",
                },
                {
                  text: "Keep the volumes but describe them as a stretch target in the notes.",
                  quality: "ok",
                  feedback:
                    "Labelling ambition honestly is better than hiding it, but the forecast still assumes revenue the business cannot physically produce. Any funder who checks the capacity will lose confidence in the whole model.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Build revenue bottom-up from drivers you can measure; use top-down market size only as a sanity check.",
                "Funnel: reach x conversion x value. Capacity: capacity x utilisation x price. Subscription: customers x price with acquisition and churn.",
                "Capacity sets a ceiling; growth beyond it needs more capacity, with its own costs and funding.",
                "Record the source of every driver value; your own history is the strongest evidence.",
              ],
            },
          ],
        },
        {
          id: "m2-subscription-and-churn",
          title: "Subscription revenue and churn",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Subscription businesses are attractive to funders because revenue repeats. They are also easy to get wrong in a model, because revenue depends on a moving customer base. The core is a **customer roll-forward**:

**Opening customers + new customers - churned customers = closing customers**

Revenue is then based on the customers you had *during* the period, not just at the end. In an annual model, a simple and defensible approach is to use the **average** of opening and closing customers, which assumes customers are added and lost fairly evenly through the year. In a monthly model, you roll forward month by month and the averaging problem largely disappears.`,
            },
            {
              type: "table",
              caption: "Amanzi Pure: customer roll-forward (base case)",
              headers: ["Line", "Year 1", "Year 2", "How it is calculated"],
              rows: [
                ["Opening customers", "200", "340", "Previous closing"],
                ["Qualified leads", "720", "960", "Input"],
                ["New customers", "180", "240", "Leads x 25% conversion"],
                ["Churned customers", "(40)", "(68)", "Opening x 20% annual churn"],
                ["**Closing customers**", "**340**", "**512**", "Opening + new - churned"],
                ["Average customers", "270", "426", "(Opening + closing) / 2"],
              ],
            },
            {
              type: "text",
              md: `Now revenue follows directly. Amanzi has two revenue streams: the monthly subscription and a once-off installation fee for each new customer.`,
            },
            {
              type: "table",
              caption: "Amanzi Pure: revenue build (R'000)",
              headers: ["Line", "Year 1", "Year 2", "Calculation"],
              rows: [
                ["Subscription revenue", "2 430", "3 834", "Average customers x R750 x 12 (270 x 9.0; 426 x 9.0)"],
                ["Installation fees", "180", "240", "New customers x R1 000"],
                ["**Total revenue**", "**2 610**", "**4 074**", ""],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Monthly churn is not annual churn divided by 12",
              md: `Be precise about which churn rate you are using. Amanzi's 20% is an **annual** rate applied to the customers at the start of the year, a deliberate simplification for an annual model. If you lose 2% of customers every month, you do not lose 24% over a year: each month you lose 2% of a slightly smaller base, so the annual figure is about 21.5%. The difference grows with higher rates. A monthly model should use a monthly churn rate applied to each month's opening customers. Whatever you choose, state it clearly on the inputs sheet.`,
            },
            {
              type: "text",
              md: `**Why churn matters so much.** Look at Year 2. Amanzi adds 240 customers but loses 68, so net growth is 172. If churn were 30% instead of 20%, Amanzi would lose 102 customers and net growth would fall to 138. Every lost customer has to be replaced just to stand still, and acquisition costs money: sales time, marketing, an installation and a R3 000 unit. A subscription business with high churn can look like it is growing while it is actually running hard on a treadmill.

Two related measures are worth adding to any subscription model:

- **Customer lifetime.** Roughly 1 divided by the annual churn rate. At 20% churn, the average Amanzi customer stays about five years.
- **Lifetime gross profit per customer.** Annual gross profit per customer multiplied by lifetime. Amanzi earns R9 000 a year per customer and spends R2 000 on direct costs, so about R7 000 a year, or roughly R35 000 over five years. Against that, acquiring a customer costs the R3 000 unit, the net installation cost and a share of sales and marketing. This comparison is often what persuades an investor that growth is worth funding. For a deeper treatment, see Unit Economics & Margins.`,
            },
            {
              type: "scenario",
              title: "The churn assumption",
              situation: `In her first draft, Nomvula assumed churn of 8% a year because "our customers love us". Her customer records show that 38 of the 190 customers she had at the start of last year cancelled during the year, mostly small offices that closed or moved. A potential investor has asked to see the churn evidence.`,
              question: "What churn assumption should Nomvula use in the base case?",
              options: [
                {
                  text: "Keep 8%, because the business is improving its service and churn should fall.",
                  quality: "poor",
                  feedback:
                    "Her own data shows churn of 20% (38 / 190). Using 8% without evidence of a change would overstate customers, revenue and lifetime value, and an investor checking the customer records will find the gap immediately. That damages trust in every other number.",
                },
                {
                  text: "Use 20%, based on last year's actual churn, and show a scenario where better retention lowers it to 15%.",
                  quality: "best",
                  feedback:
                    "Anchoring the base case on evidence and showing improvement as an upside scenario is exactly what a credible model does. If Nomvula has a plan to reduce churn (for example, contracts with a minimum term), she can explain it and show its effect without relying on it.",
                },
                {
                  text: "Use 30% to be safe, so the investor sees she is conservative.",
                  quality: "ok",
                  feedback:
                    "Prudence is good, but a base case should be the most likely outcome, not a deliberately pessimistic one. 30% belongs in the worst case. Padding the base case makes it harder to see what really drives the business and can undervalue it.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fm-revenue-engine",
              prompt: "Which revenue engine (funnel, capacity, subscription or a mix) fits your business? List the three drivers you would model and where your evidence for each will come from.",
            },
            {
              type: "takeaways",
              items: [
                "Subscription revenue starts with a customer roll-forward: opening + new - churned = closing.",
                "In an annual model, base revenue on average customers; in a monthly model, roll forward each month.",
                "Be explicit about whether churn is monthly or annual; they are not interchangeable.",
                "High churn makes growth expensive; lifetime gross profit per customer shows whether acquisition is worth funding.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "A coffee roaster's website gets 8 000 visitors a month, 3% buy, and the average order is R350. What is monthly revenue?",
          options: ["R24 000", "R280 000", "R84 000", "R8 400"],
          correctIndex: 2,
          explanation:
            "Orders = 8 000 x 3% = 240. Revenue = 240 x R350 = R84 000. This is the funnel engine: reach x conversion x value.",
        },
        {
          id: "m2q2",
          prompt: "A subscription business starts the year with 500 customers, adds 150 and loses 100. In an annual model using the average-customer method, how many customers is revenue based on?",
          options: ["525", "550", "500", "650"],
          correctIndex: 0,
          explanation:
            "Closing customers = 500 + 150 - 100 = 550. Average = (500 + 550) / 2 = 525. Using closing customers (550) would overstate revenue because the new customers were not all there for the full year.",
        },
        {
          id: "m2q3",
          prompt: "A hair salon has 6 chairs, open 300 days a year, 8 hours a day. Average utilisation is 60% and revenue is R250 per chair-hour. A draft forecast shows R3 million of annual revenue. What does the capacity check tell you?",
          options: [
            "The forecast is conservative; the salon could earn more",
            "Utilisation should be reduced to make the forecast realistic",
            "Capacity checks only apply to manufacturers",
            "The forecast exceeds what the salon can produce at 60% utilisation, which is about R2.16 million",
          ],
          correctIndex: 3,
          explanation:
            "Capacity = 6 x 300 x 8 = 14 400 chair-hours. At 60%, 8 640 hours x R250 = R2 160 000. Even at 100% utilisation the maximum is R3.6 million, so R3 million would need about 83% utilisation. The forecast needs either more chairs or more evidence of higher utilisation.",
        },
        {
          id: "m2q4",
          prompt: "Which statement about churn in a subscription model is correct?",
          options: [
            "Monthly churn of 2% is the same as annual churn of 24%",
            "Higher churn means more customers must be acquired just to keep revenue flat",
            "Churn only affects revenue, not acquisition costs",
            "Churn should be set at zero in the base case to show the business's potential",
          ],
          correctIndex: 1,
          explanation:
            "Every lost customer must be replaced before the base can grow, and each replacement costs sales effort, marketing and (for Amanzi) a new unit. Monthly 2% compounds to roughly 21.5% a year, not 24%, and a zero-churn base case is unrealistic.",
        },
      ],
    },
    // ------------------------- MODULE 3 -------------------------
    {
      id: "m3-costs-and-income-statement",
      title: "Costs, Headcount and the Income Statement",
      summary:
        "Revenue without the costs that produce it is fantasy. This module covers direct costs, overheads and headcount planning, tests them against capacity and assembles Amanzi's forecast income statement.",
      lessons: [
        {
          id: "m3-cost-behaviour-and-headcount",
          title: "Cost behaviour and headcount planning",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Costs should be modelled according to how they **behave**, not how they appear on last year's accounts. Some move with every sale, some move in steps as you grow, and some barely move at all. Getting the behaviour right is what makes scenarios meaningful: if sales fall by 20% in your worst case, which costs fall with them, and which stay put?`,
            },
            {
              type: "framework",
              title: "Four ways costs behave",
              steps: [
                {
                  name: "Variable (per unit or per customer)",
                  description:
                    "Rise and fall with volume. Amanzi's filters, parts and service travel cost R2 000 per average customer per year; installation fittings and labour cost R600 per new customer. Model them as driver x rate.",
                },
                {
                  name: "Percentage of revenue",
                  description:
                    "Card fees, commissions, royalties and platform fees. Model as a percentage of the relevant revenue stream, not of total revenue if only one stream attracts the fee.",
                },
                {
                  name: "Step costs",
                  description:
                    "Fixed until you hit a capacity limit, then jump. A technician can look after a certain number of customers; a vehicle can do a certain number of visits. Most headcount behaves this way. Model the trigger explicitly.",
                },
                {
                  name: "Fixed overheads",
                  description:
                    "Rent, insurance, accounting fees, software subscriptions. Constant over the forecast unless you decide to change them. Model each as a monthly amount with a start date, and include planned increases.",
                },
              ],
            },
            {
              type: "text",
              md: `**Headcount is usually the biggest cost and the biggest decision.** Build a headcount schedule as its own calculation: one row per role, with a monthly cost, a start month and, where relevant, the driver that justifies it. Include employer costs on top of salary (for example, statutory contributions and benefits); your accountant or payroll provider can give you the right on-cost percentage for your situation. For simplicity, the Amanzi case uses total cost to company and holds salaries flat across the two years, which a real model would not do: build in annual increases as an input.`,
            },
            {
              type: "table",
              caption: "Amanzi Pure: headcount plan (cost to company, R'000)",
              headers: ["Role", "Monthly cost", "Start", "Year 1", "Year 2"],
              rows: [
                ["Founder and MD (Nomvula)", "40", "Existing", "480", "480"],
                ["Technician 1", "18", "Existing", "216", "216"],
                ["Technician 2", "18", "Existing", "216", "216"],
                ["Admin and sales coordinator", "20", "Existing", "240", "240"],
                ["Technician 3", "18", "Start of Year 2", "0", "216"],
                ["Salesperson", "20", "Month 7 of Year 2", "0", "120"],
                ["**Total staff costs**", "", "", "**1 152**", "**1 488**"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Pay yourself in the model",
              md: `Many founders leave their own salary out to make the numbers look better. Funders see this immediately and it undermines the model: if the business only works when the owner works for free, it does not work. Include a realistic market-related salary for every role you fill yourself, even if you choose to draw less in practice.`,
            },
            {
              type: "text",
              md: `**Test headcount against capacity.** Nomvula's experience is that one technician can install for and service about **175 customers**. Check the plan:

- End of Year 1: 340 customers / 2 technicians = **170 each**. Just within capacity.
- End of Year 2: 512 customers / 3 technicians = **171 each**. Just within capacity, but only because Technician 3 starts on day one of Year 2.

This tells Nomvula something important: if growth comes faster than forecast, she will need Technician 4 before the end of Year 2, and if she delays Technician 3, service will suffer. The capacity check turns a cost line into a decision rule: *hire a technician for every 175 customers.*

Overheads for Amanzi, in R'000: vehicle running costs 180 in Year 1 and 240 in Year 2 (a third technician on the road), rent 96 in both years (R8 000 a month for a small store and office), marketing 60 then 144 (supporting the extra leads), and admin, software and insurance 56 then 88.`,
            },
            {
              type: "scenario",
              title: "Revenue up, costs flat",
              situation: `A friend reviews Nomvula's first draft and notices that revenue grows 56% in Year 2 but vehicle costs, marketing and admin are copied across unchanged from Year 1. Nomvula says: "Overheads are fixed, that's why they're called overheads."`,
              question: "How should Nomvula respond to the feedback?",
              options: [
                {
                  text: "Leave it. Fixed costs are fixed by definition, and flat overheads show the business is scalable.",
                  quality: "poor",
                  feedback:
                    "Some costs are fixed in the short term, but almost none are fixed while customers grow by 50%. More customers mean more service trips, more fuel, more marketing to generate the leads and more admin. Flat overheads make the margin look far better than it will be.",
                },
                {
                  text: "Review each overhead line, link the ones that move with activity to a driver (vehicles to technicians, marketing to leads) and keep only truly fixed costs flat.",
                  quality: "best",
                  feedback:
                    "This is cost behaviour modelling. Vehicle costs move with the number of technicians on the road, and marketing has to rise to deliver 960 leads instead of 720. Linking costs to drivers also means scenarios change costs correctly when volume changes.",
                },
                {
                  text: "Increase all overheads by the same 56% as revenue to be safe.",
                  quality: "ok",
                  feedback:
                    "This is more realistic than flat costs, but it is not based on behaviour. Rent will not rise 56%, while vehicle costs may rise more. A blanket percentage makes the model harder to defend and hides the real decisions, such as when to add a vehicle.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Model costs by behaviour: variable, percentage of revenue, step and fixed.",
                "Build a headcount schedule with start dates, full cost to company and the driver that triggers each hire.",
                "Include a market-related salary for the founder.",
                "Test headcount and other step costs against capacity; it turns cost lines into decision rules.",
              ],
            },
          ],
        },
        {
          id: "m3-forecast-income-statement",
          title: "Assembling the forecast income statement",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `With revenue, direct costs and overheads built, the income statement is mostly assembly. The structure mirrors the one you met in Reading the Numbers: revenue, cost of sales, gross profit, operating expenses, operating profit, interest, tax and net profit. We also show **EBITDA** (earnings before interest, tax, depreciation and amortisation), because funders often use it as a rough indicator of operating cash generation.`,
            },
            {
              type: "table",
              caption: "Amanzi Pure: forecast income statement (R'000)",
              headers: ["Line", "Year 1", "Year 2", "Source"],
              rows: [
                ["Subscription revenue", "2 430", "3 834", "Revenue build"],
                ["Installation fees", "180", "240", "Revenue build"],
                ["**Total revenue**", "**2 610**", "**4 074**", ""],
                ["Service and consumables", "(540)", "(852)", "Average customers x R2 000"],
                ["Installation costs", "(108)", "(144)", "New customers x R600"],
                ["**Gross profit**", "**1 962**", "**3 078**", "Margin 75.2%; 75.6%"],
                ["Staff costs", "(1 152)", "(1 488)", "Headcount plan"],
                ["Vehicle running costs", "(180)", "(240)", "Overheads"],
                ["Rent", "(96)", "(96)", "Overheads"],
                ["Marketing", "(60)", "(144)", "Overheads"],
                ["Admin, software and insurance", "(56)", "(88)", "Overheads"],
                ["**EBITDA**", "**418**", "**1 022**", ""],
                ["Depreciation", "(258)", "(474)", "Fixed asset schedule (Module 4)"],
                ["**Operating profit (EBIT)**", "**160**", "**548**", ""],
                ["Interest", "(60)", "(48)", "Loan schedule (Module 4)"],
                ["**Profit before tax**", "**100**", "**500**", ""],
                ["Income tax at 27%", "(27)", "(135)", "Tax rate input"],
                ["**Net profit**", "**73**", "**365**", ""],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Tax in this course is simplified",
              md: `This course is general education, not tax advice. We apply the standard South African company income tax rate of **27%**, which SARS lists for years of assessment ending on or after 31 March 2023 and which was unchanged for years ending up to 31 March 2027 at the time of writing (2026). Qualifying small business corporations are taxed on a lower, progressive scale, and real taxable income differs from accounting profit (for example, SARS wear-and-tear allowances differ from your depreciation). Check current rates on sars.gov.za, see SA Tax for Small Business, and ask a registered tax practitioner to review the tax lines in any model you show a funder.`,
            },
            {
              type: "text",
              md: `**Read the story the statement tells.** Year 1 is thin: R73 000 of net profit on R2.6 million of revenue, a net margin under 3%. Year 2 is much healthier: revenue rises 56% but overheads rise only 33% (from 1 544 to 2 056), so EBITDA more than doubles from R418 000 to R1 022 000. This is **operating leverage**: once fixed and step costs are covered, each extra customer contributes most of its gross profit to the bottom line.

Notice also how heavy depreciation is. Because Amanzi owns every unit it installs, depreciation rises from R258 000 to R474 000. That is a hint about the cash story to come: those units are paid for in cash up front, and the income statement only recognises their cost gradually.`,
            },
            {
              type: "table",
              caption: "Key ratios from the income statement",
              headers: ["Ratio", "Year 1", "Year 2"],
              rows: [
                ["Revenue growth", "n/a", "56.1%"],
                ["Gross margin", "75.2%", "75.6%"],
                ["EBITDA margin", "16.0%", "25.1%"],
                ["Net margin", "2.8%", "9.0%"],
                ["Revenue per employee (R'000)", "653", "679"],
              ],
            },
            {
              type: "scenario",
              title: "Where should the extra profit go?",
              situation: `Seeing Year 2's net profit of R365 000, Nomvula's co-director suggests budgeting a R300 000 dividend at the end of Year 2 to reward the shareholders for a difficult start.`,
              question: "What is the best response, based on what you know so far?",
              options: [
                {
                  text: "Agree. The income statement shows enough profit to cover it.",
                  quality: "poor",
                  feedback:
                    "Profit is not cash. Amanzi spends R3 000 up front on every new customer's unit and is buying a vehicle in Year 2. The income statement alone cannot tell you whether R300 000 of cash will be available. Module 4 will show that, without new funding, Amanzi's cash goes negative in Year 2.",
                },
                {
                  text: "Hold the decision until the balance sheet and cash flow are linked, so you can see whether the cash exists after capex and loan repayments.",
                  quality: "best",
                  feedback:
                    "Exactly right. Dividends are paid in cash and must be tested against the full cash flow, including capex, working capital, tax and debt repayments. A profitable but capital-hungry business often cannot afford dividends while it is growing.",
                },
                {
                  text: "Agree, but reduce it to R150 000 to be prudent.",
                  quality: "ok",
                  feedback:
                    "A smaller dividend is more cautious, but the logic is still based on profit rather than cash. Until the cash flow is modelled, any dividend figure is a guess.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The forecast income statement is assembled from the revenue build, cost behaviour and headcount schedules.",
                "Show EBITDA as well as net profit, but do not mistake it for cash.",
                "Look for operating leverage: overheads growing slower than revenue lifts margins.",
                "Heavy depreciation signals heavy up-front capex; never set dividends from the income statement alone.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "A delivery business's drivers can each make about 40 deliveries a day. The forecast grows from 120 to 200 deliveries a day, but the headcount plan keeps three drivers. What is the error?",
          options: [
            "Driver costs should be modelled as a percentage of revenue",
            "Delivery volume should be reduced to 120 a day",
            "Driver salaries should increase by the growth rate",
            "Headcount is a step cost; 200 deliveries a day needs five drivers, so two hires and their costs are missing",
          ],
          correctIndex: 3,
          explanation:
            "Three drivers can manage about 120 deliveries a day. At 200 a day, the business needs five (200 / 40). Step costs must be triggered by the capacity driver, otherwise the model overstates profit.",
        },
        {
          id: "m3q2",
          prompt: "An online shop pays a payment gateway fee on card sales only. Card sales are 70% of revenue. How should the fee be modelled?",
          options: [
            "As a fixed monthly overhead",
            "As a percentage of card sales revenue",
            "As a percentage of total revenue including cash sales",
            "As a step cost triggered by the number of employees",
          ],
          correctIndex: 1,
          explanation:
            "The fee varies with the revenue stream that attracts it. Applying it to total revenue would overstate the cost; treating it as fixed would understate it when sales grow.",
        },
        {
          id: "m3q3",
          prompt: "Amanzi's Year 2 revenue grows 56% while overheads grow 33%, and EBITDA more than doubles. What explains this?",
          options: [
            "Depreciation fell in Year 2",
            "Gross margin collapsed in Year 2",
            "Operating leverage: once overheads are covered, extra gross profit flows largely to EBITDA",
            "Tax was lower in Year 2",
          ],
          correctIndex: 2,
          explanation:
            "Gross margin was steady at about 75%, so gross profit rose with revenue, while overheads rose more slowly. That gap is operating leverage. Depreciation and tax sit below EBITDA, so they cannot explain the EBITDA change.",
        },
        {
          id: "m3q4",
          prompt: "A founder leaves her own salary out of the model because she plans to draw very little in the first year. What is the best advice?",
          options: [
            "Include a realistic market-related salary for her role, so the model shows whether the business is viable when the work is paid for",
            "Leave it out; it improves profit and makes funding easier",
            "Show her salary as a dividend instead",
            "Include it only in the worst case",
          ],
          correctIndex: 0,
          explanation:
            "A business that only works when the founder is unpaid is not yet viable, and funders know it. Including a market-related salary shows the true cost structure; she can still choose to draw less and say so.",
        },
      ],
    },
    // ------------------------- MODULE 4 -------------------------
    {
      id: "m4-linking-three-statements",
      title: "Linking the Three Statements",
      summary:
        "A model becomes a real forecast when the income statement, balance sheet and cash flow statement are linked and reconcile. This module builds Amanzi's working capital, capex, depreciation, tax and funding schedules and shows why a profitable, growing business can still run out of cash.",
      lessons: [
        {
          id: "m4-working-capital-capex",
          title: "Working capital, capex and depreciation",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The income statement records revenue when it is earned and costs when they are incurred. Cash moves on a different timetable. Three things explain most of the gap in a small business: **working capital** (money tied up in debtors and stock, offset by money owed to suppliers), **capital expenditure** (assets paid for now but expensed gradually through depreciation) and **financing and tax** (loans, equity and tax payments that do not appear as operating costs). This lesson covers the first two.`,
            },
            {
              type: "framework",
              title: "Modelling working capital",
              intro: "Each balance is driven by an activity line on the income statement and a timing assumption.",
              steps: [
                {
                  name: "Debtors (trade receivables)",
                  description:
                    "Driven by revenue and how long customers take to pay. A common approach is debtor days: closing debtors = revenue x days / 365. Amanzi bills monthly and customers pay the following month, so closing debtors equal one month's billing: closing customers x R750.",
                },
                {
                  name: "Inventory (stock)",
                  description:
                    "Driven by cost of sales and stock holding. Commonly inventory days x cost of sales / 365. Amanzi keeps a small stock of filters and spare parts, modelled as a planned balance: R60 000 at the start, R90 000 at the end of Year 1 and R120 000 at the end of Year 2.",
                },
                {
                  name: "Creditors (trade payables)",
                  description:
                    "Driven by purchases and supplier terms. Amanzi pays suppliers in 30 days, so closing creditors equal one month of cost of sales: 648 / 12 = 54 for Year 1, 996 / 12 = 83 for Year 2.",
                },
                {
                  name: "The cash effect",
                  description:
                    "An increase in debtors or inventory uses cash; an increase in creditors provides cash. The cash flow statement picks up the change in each balance, not the balance itself.",
                },
              ],
            },
            {
              type: "table",
              caption: "Amanzi Pure: working capital (R'000)",
              headers: ["Balance", "Start", "Year 1", "Year 2", "Driver"],
              rows: [
                ["Debtors", "150", "255", "384", "Closing customers x R750 (200, 340, 512)"],
                ["Inventory", "60", "90", "120", "Planned stock holding"],
                ["Creditors", "(40)", "(54)", "(83)", "One month of cost of sales"],
                ["**Net working capital**", "**170**", "**291**", "**421**", ""],
                ["Cash absorbed by the increase", "", "121", "130", "Change in net working capital"],
              ],
            },
            {
              type: "text",
              md: `**Capex and depreciation.** Every new Amanzi customer needs a R3 000 filtration unit, which Amanzi owns. That is capital expenditure: it creates an asset that lasts several years, so it goes on the balance sheet as property, plant and equipment (PPE) and is depreciated. Using five-year straight-line depreciation, each R3 000 unit adds R600 of depreciation a year. To keep the arithmetic visible, the case charges a full year of depreciation in the year an asset is bought; many real models charge from the month of purchase instead.

Amanzi's existing assets (the units at its current 200 customers, tools and an older vehicle) have a book value of R600 000 and depreciate by R150 000 a year. In Year 2, Nomvula plans to buy a second-hand bakkie for the third technician for R360 000.`,
            },
            {
              type: "table",
              caption: "Amanzi Pure: fixed asset schedule (R'000)",
              headers: ["Line", "Year 1", "Year 2", "Calculation"],
              rows: [
                ["Opening PPE (book value)", "600", "882", "Previous closing"],
                ["Capex: filtration units", "540", "720", "New customers x R3 000 (180; 240)"],
                ["Capex: vehicle", "0", "360", "Bakkie in Year 2"],
                ["Depreciation: existing assets", "(150)", "(150)", "Input"],
                ["Depreciation: Year 1 units", "(108)", "(108)", "540 / 5"],
                ["Depreciation: Year 2 units", "0", "(144)", "720 / 5"],
                ["Depreciation: vehicle", "0", "(72)", "360 / 5"],
                ["**Closing PPE**", "**882**", "**1 488**", ""],
                ["Total depreciation", "258", "474", "Flows to the income statement"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "The growth trap in one line",
              md: `In Year 2 Amanzi spends **R1 080 000** on capex but charges only **R474 000** of depreciation. Add the R130 000 absorbed by working capital, and growth consumes far more cash than the income statement suggests. This is the most common reason profitable, growing businesses run short of cash, and it is exactly what a linked model is designed to reveal.`,
            },
            {
              type: "scenario",
              title: "Rent or own the units?",
              situation: `A supplier offers Amanzi an alternative: instead of buying units for R3 000 each, Amanzi can rent them for R80 a month per unit, with the supplier replacing faulty units. Nomvula asks you how the choice would change her model.`,
              question: "What is the most complete answer?",
              options: [
                {
                  text: "Renting is always worse, because R80 x 60 months is R4 800, more than R3 000.",
                  quality: "ok",
                  feedback:
                    "The total cost comparison is a valid starting point, and over five years renting does cost more. But it ignores the cash timing, the repair risk the supplier takes on and the funding Amanzi would no longer need. The right answer depends on what cash costs Amanzi to raise.",
                },
                {
                  text: "It makes no difference to the model, because the cost is the same either way.",
                  quality: "poor",
                  feedback:
                    "The costs are not the same, and the timing and statements affected are very different. Buying hits capex, PPE and depreciation; renting hits cost of sales every month. The cash profile changes dramatically.",
                },
                {
                  text: "Renting removes the up-front capex and depreciation, raises cost of sales by R960 a year per customer and lowers gross margin, but cuts the funding need sharply. Model both and compare cash, profit and funding cost.",
                  quality: "best",
                  feedback:
                    "This traces the effect through all three statements. Renting trades a lower margin for much less up-front cash, which may be worth it if funding is scarce or expensive. A linked model lets Nomvula compare the options properly rather than on total cost alone.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Model debtors, inventory and creditors from income statement drivers and timing assumptions.",
                "The cash flow picks up the change in each working capital balance.",
                "Capex goes on the balance sheet and is expensed through depreciation; build a fixed asset schedule.",
                "When capex runs ahead of depreciation, growth consumes cash even while profit rises.",
              ],
            },
          ],
        },
        {
          id: "m4-funding-tax-balance",
          title: "Funding, tax and making it balance",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `The final schedules are **tax** and **funding**. Then everything comes together: the balance sheet must balance, and the cash on the cash flow statement must equal the cash on the balance sheet. If both checks hold, you can be confident the three statements are linked correctly.

**Tax.** To keep the case simple, Amanzi's model assumes the tax charge for each year is paid in the following year, so it sits on the balance sheet as tax payable at year end. In reality, companies pay most of their income tax during the year through provisional tax, so a monthly model should schedule provisional payments. See SA Tax for Small Business for how this works, and check current rules on sars.gov.za.

**Funding.** At the start of Year 1, Nomvula takes a R500 000 term loan at 12% (an illustrative rate), repaying R100 000 of capital at the end of each year. Interest is charged on the balance outstanding during the year: R500 000 in Year 1 and R400 000 in Year 2. Early in Year 2, an angel investor buys new shares for R500 000. Our first pass at the model, before the investor, will show why that money is needed.`,
            },
            {
              type: "table",
              caption: "Amanzi Pure: loan and tax schedules (R'000)",
              headers: ["Line", "Year 1", "Year 2"],
              rows: [
                ["Loan: opening balance", "0", "400"],
                ["Loan drawn", "500", "0"],
                ["Capital repaid", "(100)", "(100)"],
                ["**Loan: closing balance**", "**400**", "**300**"],
                ["Interest at 12% (to income statement)", "60", "48"],
                ["Tax payable: opening", "0", "27"],
                ["Tax charge (from income statement)", "27", "135"],
                ["Tax paid", "0", "(27)"],
                ["**Tax payable: closing**", "**27**", "**135**"],
              ],
            },
            {
              type: "table",
              caption: "Amanzi Pure: forecast cash flow statement (R'000)",
              headers: ["Line", "Year 1", "Year 2"],
              rows: [
                ["Net profit", "73", "365"],
                ["Add back depreciation", "258", "474"],
                ["Increase in tax payable", "27", "108"],
                ["Increase in debtors", "(105)", "(129)"],
                ["Increase in inventory", "(30)", "(30)"],
                ["Increase in creditors", "14", "29"],
                ["**Cash from operating activities**", "**237**", "**817**"],
                ["Capex", "(540)", "(1 080)"],
                ["**Cash from investing activities**", "**(540)**", "**(1 080)**"],
                ["Loan drawn", "500", "0"],
                ["Loan repaid", "(100)", "(100)"],
                ["New shares issued", "0", "500"],
                ["**Cash from financing activities**", "**400**", "**400**"],
                ["**Net change in cash**", "**97**", "**137**"],
                ["Opening cash", "250", "347"],
                ["**Closing cash**", "**347**", "**484**"],
              ],
            },
            {
              type: "table",
              caption: "Amanzi Pure: forecast balance sheet (R'000)",
              headers: ["Line", "Start", "Year 1", "Year 2"],
              rows: [
                ["PPE", "600", "882", "1 488"],
                ["Inventory", "60", "90", "120"],
                ["Debtors", "150", "255", "384"],
                ["Cash", "250", "347", "484"],
                ["**Total assets**", "**1 060**", "**1 574**", "**2 476**"],
                ["Creditors", "40", "54", "83"],
                ["Tax payable", "0", "27", "135"],
                ["Term loan", "0", "400", "300"],
                ["**Total liabilities**", "**40**", "**481**", "**518**"],
                ["Share capital", "100", "100", "600"],
                ["Retained earnings", "920", "993", "1 358"],
                ["**Total equity**", "**1 020**", "**1 093**", "**1 958**"],
                ["**Total liabilities and equity**", "**1 060**", "**1 574**", "**2 476**"],
              ],
            },
            {
              type: "framework",
              title: "The links that make the statements reconcile",
              steps: [
                {
                  name: "Net profit to retained earnings",
                  description: "Opening retained earnings + net profit - dividends = closing. Amanzi: 920 + 73 = 993; 993 + 365 = 1 358.",
                },
                {
                  name: "Capex and depreciation to PPE",
                  description: "Opening PPE + capex - depreciation = closing. 600 + 540 - 258 = 882; 882 + 1 080 - 474 = 1 488.",
                },
                {
                  name: "Working capital changes to operating cash",
                  description: "Each change in debtors, inventory, creditors and tax payable appears in the operating section of the cash flow.",
                },
                {
                  name: "Funding to the balance sheet and cash flow",
                  description: "Loan drawdowns and repayments move the loan balance and financing cash; share issues move share capital and financing cash.",
                },
                {
                  name: "Closing cash to the balance sheet",
                  description: "Closing cash on the cash flow statement (347; 484) equals cash on the balance sheet. If assets equal liabilities plus equity and the cash ties up, the model is linked.",
                },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Why the investor is needed",
              md: `Remove the R500 000 share issue from Year 2 and the cash flow tells a different story. Operating cash of R817 000 minus capex of R1 080 000 and the R100 000 loan repayment gives a net outflow of **R363 000**. Opening cash of R347 000 becomes closing cash of **minus R16 000**, and in a monthly model the low point would arrive earlier and be deeper, because capex comes with each new customer while subscription income builds slowly.

So Amanzi is profitable (R365 000 net profit in Year 2), growing fast and would still run out of cash without new funding. The model has done its job: it tells Nomvula how much to raise, when, and why, before the bank balance tells her the hard way.`,
            },
            {
              type: "scenario",
              title: "The balance sheet does not balance",
              situation: `After adding the investor to the model, Nomvula's balance sheet for Year 2 shows total assets R500 000 higher than total liabilities and equity. Her cash flow statement correctly shows R500 000 of new shares under financing.`,
              question: "What is the most likely cause?",
              options: [
                {
                  text: "The new shares were recorded in the cash flow and so in cash, but not added to share capital on the balance sheet.",
                  quality: "best",
                  feedback:
                    "Every transaction has two sides. The cash went up by R500 000 (an asset), so equity must go up by the same amount. An imbalance equal to a specific transaction usually points straight to a missing link. Fix the link; never plug the gap with a balancing number.",
                },
                {
                  text: "Depreciation was charged twice.",
                  quality: "ok",
                  feedback:
                    "Double-counted depreciation is a real error to look for, but it would not produce a difference of exactly R500 000, and it would usually affect profit, retained earnings and PPE together. When the imbalance equals a specific transaction amount, start with that transaction.",
                },
                {
                  text: "Add a R500 000 'balancing item' to liabilities so the sheet balances, and move on.",
                  quality: "poor",
                  feedback:
                    "A plug hides the error instead of fixing it. If the link is wrong, other numbers may be wrong too, and a reviewer who finds a plug will distrust the whole model. The balance check exists to catch exactly this kind of mistake.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fm-cash-gap",
              prompt: "Where would growth consume cash in your business: debtors, stock, equipment, or something else? Roughly how much cash would doubling your sales tie up?",
            },
            {
              type: "takeaways",
              items: [
                "Build loan and tax schedules; interest flows to the income statement, balances to the balance sheet, payments to the cash flow.",
                "Two checks prove the model is linked: the balance sheet balances, and cash ties up between statements.",
                "Never plug an imbalance; trace it to the missing link.",
                "A linked model shows how much funding you need and when, even for a profitable business.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "A business's debtors rise from R300 000 to R420 000 during the year. Net profit is R200 000 and nothing else changes. What is cash from operating activities?",
          options: ["R80 000", "R320 000", "R200 000", "R120 000"],
          correctIndex: 0,
          explanation:
            "An increase in debtors uses cash. R200 000 profit minus the R120 000 increase in debtors gives R80 000 of operating cash. The profit was earned, but R120 000 of it is still owed by customers.",
        },
        {
          id: "m4q2",
          prompt: "A business buys equipment for R600 000 on the first day of the year, depreciated over five years with no residual value. What is the effect in Year 1?",
          options: [
            "Profit falls by R600 000 and cash falls by R120 000",
            "Profit and cash both fall by R120 000",
            "Profit falls by R120 000 through depreciation, cash falls by R600 000 and PPE rises by R480 000",
            "Only the balance sheet is affected",
          ],
          correctIndex: 2,
          explanation:
            "Cash leaves in full when the equipment is bought. The income statement shows one year of depreciation (R600 000 / 5 = R120 000). PPE closes at R600 000 - R120 000 = R480 000.",
        },
        {
          id: "m4q3",
          prompt: "In a linked three-statement model, the cash flow statement shows closing cash of R347 000 but the balance sheet shows R372 000. What does this tell you?",
          options: [
            "Nothing; the two statements measure cash differently",
            "There is a linking error somewhere, so the model should not be used until it is traced and fixed",
            "The balance sheet is right because it is a snapshot",
            "The difference is probably VAT",
          ],
          correctIndex: 1,
          explanation:
            "The cash flow statement explains the change in the balance sheet's cash line, so the two must agree. A difference means a transaction is recorded in one place but not the other. Trace and fix it rather than adjusting either figure.",
        },
        {
          id: "m4q4",
          prompt: "Amanzi earns R365 000 net profit in Year 2, yet without new shares its closing cash would be negative. Which combination best explains this?",
          options: [
            "High interest and high tax",
            "Falling gross margin and rising rent",
            "A dividend paid to shareholders",
            "Capex far above depreciation, plus cash absorbed by working capital and loan repayments",
          ],
          correctIndex: 3,
          explanation:
            "Capex of R1 080 000 against depreciation of R474 000, R130 000 absorbed by working capital and R100 000 of loan repayments outweigh operating cash. No dividend was modelled, gross margin held steady and interest fell.",
        },
      ],
    },
    // ------------------------- MODULE 5 -------------------------
    {
      id: "m5-scenarios-checks-presenting",
      title: "Scenarios, Checks and Presenting",
      summary:
        "A single forecast is almost certainly wrong. This module shows how to build best, base and worst cases, find the assumptions that matter most, sanity-check the model, avoid common errors and present it to funders with confidence.",
      lessons: [
        {
          id: "m5-scenarios-sensitivity",
          title: "Scenarios and sensitivity",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Your base case is your best estimate, and it will be wrong. The question is by how much, in which direction and whether the business survives if it goes the wrong way. Two tools answer this:

- **Scenarios** change several assumptions together to describe a coherent alternative future: a worst case where leads disappoint *and* more customers leave, a best case where the sales hire works brilliantly.
- **Sensitivity analysis** changes one assumption at a time to see which ones move the result most. It tells you where to focus your attention, evidence-gathering and risk management.`,
            },
            {
              type: "framework",
              title: "Building useful scenarios",
              steps: [
                {
                  name: "Make each scenario a story",
                  description:
                    "Worst case: 'the economy slows, small offices close and our new salesperson takes longer to get going'. That story explains why leads, conversion and churn all move together. Random combinations of numbers are hard to defend.",
                },
                {
                  name: "Change inputs, not outputs",
                  description:
                    "Scenarios should flow through the model from the inputs sheet. A common technique is a scenario selector: each driver has a worst, base and best value, and one switch chooses which set the model uses.",
                },
                {
                  name: "Decide which costs respond",
                  description:
                    "In a worst case, would you still hire Technician 3 and the salesperson? Be explicit. A realistic worst case often includes the management action you would take, shown separately from the unmanaged result.",
                },
                {
                  name: "Watch cash, not just profit",
                  description:
                    "For each scenario, report the lowest cash balance and the funding needed, as well as EBITDA and net profit. Survival is a cash question.",
                },
              ],
            },
            {
              type: "table",
              caption: "Amanzi Pure: Year 2 scenarios (R'000 unless stated; hires and overheads unchanged)",
              headers: ["Driver or result", "Worst", "Base", "Best"],
              rows: [
                ["Qualified leads", "800", "960", "1 000"],
                ["Conversion rate", "20%", "25%", "30%"],
                ["Annual churn", "30%", "20%", "10%"],
                ["New customers", "160", "240", "300"],
                ["Churned customers", "102", "68", "34"],
                ["Closing customers", "398", "512", "606"],
                ["Average customers", "369", "426", "473"],
                ["Revenue", "3 481", "4 074", "4 557"],
                ["Cost of sales", "(834)", "(996)", "(1 126)"],
                ["Gross profit", "2 647", "3 078", "3 431"],
                ["Overheads", "(2 056)", "(2 056)", "(2 056)"],
                ["**EBITDA**", "**591**", "**1 022**", "**1 375**"],
                ["Capex (units + vehicle)", "(840)", "(1 080)", "(1 260)"],
                ["**EBITDA minus capex**", "**(249)**", "**(58)**", "**115**"],
              ],
            },
            {
              type: "text",
              md: `Two things stand out. First, the worst case is still EBITDA-positive, which is reassuring: Amanzi is not a business that collapses when things go wrong. But EBITDA minus capex, a rough measure of the cash the operations generate after reinvestment, is negative by R249 000, so the worst case needs even more funding than the base case.

Second, and less obviously, the **best case needs a lot of cash too**. Capex rises to R1 260 000 because every extra customer needs a unit. Fast growth in a capital-heavy model can be as dangerous for cash as slow growth. Nomvula should raise enough to fund her base case with a buffer, and know in advance what she would do if growth outruns her funding.`,
            },
            {
              type: "table",
              caption: "Amanzi Pure: Year 2 sensitivity, one change at a time (base EBITDA R1 022 000)",
              headers: ["Change from base", "EBITDA (R'000)", "Change (R'000)", "Note"],
              rows: [
                ["Price R700 instead of R750 a month", "766.4", "(255.6)", "426 average customers x R600 a year"],
                ["Conversion 20% instead of 25%", "834.8", "(187.2)", "48 fewer new customers; capex also R144 lower"],
                ["Churn 30% instead of 20%", "903.0", "(119.0)", "34 more lost customers, average down 17"],
                ["Technician costs 10% higher", "957.2", "(64.8)", "Three technicians at R216 000"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "What the sensitivity tells Nomvula",
              md: `Price is the most powerful lever: a R50 monthly discount wipes out a quarter of EBITDA. That makes discounting to win customers very expensive and makes a modest, well-justified price increase very valuable (see Pricing for Profit). Conversion is next. Churn matters, but its full effect builds over several years, so a two-year model understates it. Salary pressure matters least. Nomvula now knows where to spend her time: protecting price, improving conversion and collecting evidence for both.`,
            },
            {
              type: "scenario",
              title: "The investor's question",
              situation: `In a meeting, the angel investor says: "Your base case looks fine. What happens if your salesperson doesn't work out and leads stay at Year 1 levels?" Nomvula has not modelled that specific case.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Say the salesperson is excellent and that will not happen.",
                  quality: "poor",
                  feedback:
                    "Dismissing a reasonable risk question is the fastest way to lose an investor's confidence. Investors expect things to go wrong and want to see that the founder has thought about it.",
                },
                {
                  text: "Explain that her worst case already assumes 800 leads and 20% conversion, show the result, and offer to run the exact scenario and send it the next day.",
                  quality: "best",
                  feedback:
                    "This shows she has stress-tested the model, gives a credible answer now and follows up with precision. Because her model is driver-based with a clean inputs sheet, running a new scenario takes minutes, not days.",
                },
                {
                  text: "Estimate on the spot that revenue would be about 20% lower.",
                  quality: "ok",
                  feedback:
                    "A rough answer is better than none, but an unsupported guess in a funding meeting can backfire if it turns out to be wrong. Better to point to the modelled worst case and offer the exact figures.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Scenarios change several assumptions together and should tell a coherent story.",
                "Sensitivity changes one assumption at a time and shows which drivers matter most.",
                "Report cash and funding need for every scenario, not just profit; fast growth can drain cash too.",
                "Use sensitivity results to decide where to gather evidence and manage risk.",
              ],
            },
          ],
        },
        {
          id: "m5-sanity-checks-errors",
          title: "Sanity checks and common modelling errors",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A model can balance perfectly and still be wrong, because the arithmetic is correct but the assumptions are not. Mechanical checks catch broken links; sanity checks catch broken logic. You need both before anyone else sees your model.`,
            },
            {
              type: "framework",
              title: "Sanity checks every model should pass",
              steps: [
                {
                  name: "Mechanical checks",
                  description:
                    "Balance sheet balances in every period. Cash flow closing cash equals balance sheet cash. Retained earnings roll forward from net profit. PPE rolls forward from capex and depreciation. Display these as check rows that should all show zero.",
                },
                {
                  name: "Market reality",
                  description:
                    "Does your customer count make sense against the size of the market you can reach? This is where top-down numbers help: 512 customers might be a small share of offices in eThekwini, while 5 000 would need a very different plan.",
                },
                {
                  name: "Capacity reality",
                  description:
                    "Customers per technician, washes per van, orders per packer. If capacity is exceeded, the costs are missing.",
                },
                {
                  name: "Benchmark reality",
                  description:
                    "Compare gross margin, revenue per employee and growth rates with your own history and similar businesses. A gross margin that jumps from 40% to 65% needs an explanation.",
                },
                {
                  name: "Cash and timing reality",
                  description:
                    "Are debtor days in line with what customers actually do, not what your terms say? Do new hires start producing on day one, or is there a ramp-up period?",
                },
              ],
            },
            {
              type: "table",
              caption: "Common modelling errors and how to catch them",
              headers: ["Error", "What it looks like", "How to catch or prevent it"],
              rows: [
                ["Hard-coded numbers in formulas", "A revenue formula multiplies by 750 rather than referring to the price input", "Rule: no typed numbers in calculations; spot-check formulas"],
                ["Sign errors", "A cost added instead of subtracted; an increase in debtors adding to cash", "One sign convention throughout; the balance check usually catches it"],
                ["VAT in revenue or costs", "Revenue inflated by the VAT you collect on behalf of SARS", "Model income and costs excluding VAT; treat VAT as a cash timing item if needed"],
                ["Capex with no depreciation", "PPE grows but the income statement never feels it", "Drive depreciation from the fixed asset schedule"],
                ["Forgotten cash items", "Loan repayments, tax payments or dividends left out of the cash flow", "Cash ties-up check; review every balance sheet movement"],
                ["Hockey-stick revenue", "Flat for a year, then vertical growth with no change in drivers", "Every jump must be explained by a driver: a hire, a channel, a contract"],
                ["Circular references", "Interest calculated on average cash, which depends on interest", "Calculate interest on opening balances, as in the Amanzi case, or use a deliberate, documented switch"],
                ["Costs that do not scale", "Revenue doubles while overheads stay flat", "Link step and variable costs to drivers; test capacity"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Have someone else break it",
              md: `Before a model goes to a funder, ask someone numerate who did not build it to spend an hour trying to break it: change the inputs to extreme values, follow the links, question the assumptions. Errors you cannot see after weeks of building are often obvious to fresh eyes. An accountant or experienced mentor is ideal.`,
            },
            {
              type: "scenario",
              title: "Too good to be true",
              situation: `Kagiso, a founder in Polokwane, shows you her model for a cleaning business. Revenue grows from R1.2 million to R6 million in two years, net margin rises from 4% to 28%, and the balance sheet balances. She employs cleaners at a fixed cost per contract. Her headcount plan adds one cleaner in Year 2.`,
              question: "What should you look at first?",
              options: [
                {
                  text: "The mechanical checks, because a balancing sheet means the model is probably right.",
                  quality: "poor",
                  feedback:
                    "A balanced balance sheet only proves the links work. It says nothing about whether the assumptions are realistic. Here, revenue grows fivefold with almost no extra staff, which is a logic problem the checks will never catch.",
                },
                {
                  text: "The capacity and cost logic: revenue rises fivefold but cleaners barely increase, which explains the margin jump and is almost certainly wrong.",
                  quality: "best",
                  feedback:
                    "In a labour-based service, staff costs scale closely with revenue. A net margin rising to 28% with one extra cleaner signals that the cost of delivering the extra contracts is missing. Fixing the capacity link will bring the margin back to earth.",
                },
                {
                  text: "The tax rate, because high margins usually mean the tax is wrong.",
                  quality: "ok",
                  feedback:
                    "Checking tax is sensible, but tax is calculated after profit, so it cannot explain a margin that is too high before tax. The more fundamental issue is the missing cost of delivery.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Mechanical checks catch broken links; sanity checks catch broken logic. Use both.",
                "Test customer numbers against the market, volumes against capacity and margins against benchmarks.",
                "Watch for hard-coded numbers, sign errors, VAT in revenue, missing cash items and costs that do not scale.",
                "Ask someone else to try to break the model before a funder sees it.",
              ],
            },
          ],
        },
        {
          id: "m5-presenting-to-funders",
          title: "Presenting the model to funders",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Funders rarely read a model cell by cell. They read the summary, test a handful of assumptions they care about and judge whether you understand your own numbers. Your presentation should make that easy. For how the model fits into a full business plan, see A Business Plan That Gets Read; for the different types of funders and what each looks for, see Funding Your Business in SA.`,
            },
            {
              type: "framework",
              title: "What a funder-ready model pack contains",
              steps: [
                {
                  name: "A one-page summary",
                  description:
                    "Revenue, gross profit, EBITDA, net profit and closing cash for each year, the funding requested, its use and the key assumptions in plain words. Many funders read nothing else first.",
                },
                {
                  name: "Key assumptions with evidence",
                  description:
                    "The six to ten drivers that matter most, each with its value and source: 'Conversion 25%: 38 of our last 152 site visits signed.'",
                },
                {
                  name: "The three statements",
                  description:
                    "Annual for all years, monthly for year one available on request or in an appendix. Historical actuals alongside forecasts, so the reader can see the jump.",
                },
                {
                  name: "Scenarios and sensitivity",
                  description:
                    "Worst, base and best, with the cash low point and funding need for each, and a short sensitivity table showing which assumptions matter most.",
                },
                {
                  name: "Use of funds and repayment or return",
                  description:
                    "Exactly what the money buys and when, and how the funder benefits: repayment schedule and cover for a lender, outcomes and impact for a grant funder, growth and exit for an investor.",
                },
              ],
            },
            {
              type: "table",
              caption: "Amanzi Pure: one-page summary for the investor (R'000)",
              headers: ["Measure", "Year 1", "Year 2"],
              rows: [
                ["Closing customers", "340", "512"],
                ["Revenue", "2 610", "4 074"],
                ["Gross margin", "75.2%", "75.6%"],
                ["EBITDA", "418", "1 022"],
                ["Net profit", "73", "365"],
                ["Capex", "540", "1 080"],
                ["Closing cash (with R500 000 investment)", "347", "484"],
                ["Closing cash without investment", "347", "(16)"],
              ],
            },
            {
              type: "text",
              md: `**Tailor the emphasis.** The same model answers different questions for different funders:

- **A bank** cares most about whether you can make the repayments, in the worst case as well as the base. Show debt service cover: cash available for debt service divided by interest plus capital repayments. Show what security is available.
- **A grant or development funder** cares about whether the money achieves its purpose (jobs, skills, inclusion, a specific outcome) and whether the business will be sustainable once the grant is spent. Show the jobs created in your headcount plan and how the business stands on its own afterwards. Always check the funder's own criteria on its website.
- **An investor** cares about growth, unit economics and the size of the eventual return. Show lifetime value against acquisition cost, the growth path and what further funding you expect to need. See Valuation & Exit Basics.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Know your numbers without the spreadsheet",
              md: `Before any funder meeting, be able to answer without looking: revenue and gross margin this year and next, how many customers you have and lose each year, what one new customer costs you and earns you, how much you are raising and what for, and what happens in your worst case. Founders who know these cold are taken seriously. Founders who say "let me check the model" for every question are not.`,
            },
            {
              type: "scenario",
              title: "Sending the model",
              situation: `A development finance officer asks Nomvula to "send the financials". Nomvula's model file has 9 sheets, including her working notes, three abandoned scenarios and a tab called "optimistic version for me".`,
              question: "What should she send?",
              options: [
                {
                  text: "The full model file exactly as it is, to show transparency.",
                  quality: "poor",
                  feedback:
                    "Transparency is good, but working notes and abandoned versions confuse the reader and can raise awkward questions about which numbers she believes. A funder should receive a clean, deliberate version.",
                },
                {
                  text: "A clean copy with inputs, calculations and outputs, plus a short PDF summary with key assumptions and scenarios, and an offer to walk the officer through it.",
                  quality: "best",
                  feedback:
                    "This gives the officer a quick read (the summary) and the ability to test the logic (the clean model), and opens a conversation. It shows professionalism and confidence in the numbers.",
                },
                {
                  text: "Only a PDF of the income statement, so the officer cannot change anything.",
                  quality: "ok",
                  feedback:
                    "Protecting the file is understandable, but an income statement alone omits cash and the balance sheet, which matter greatly to a lender. A PDF summary is useful, but serious funders will often want to test the model itself.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fm-funder-summary",
              prompt: "Draft the five numbers you would put on a one-page summary for your most likely funder. Which assumption are you least able to support with evidence today, and how will you fix that?",
            },
            {
              type: "takeaways",
              items: [
                "Lead with a one-page summary; most funders read it first and sometimes only it.",
                "Show key assumptions with evidence, the three statements, scenarios and use of funds.",
                "Tailor the emphasis: repayment for banks, purpose and sustainability for grant funders, growth and return for investors.",
                "Know your key numbers without opening the spreadsheet.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5q1",
          prompt: "What is the main difference between scenario analysis and sensitivity analysis?",
          options: [
            "Scenarios are for banks; sensitivity is for investors",
            "Scenarios change several related assumptions together; sensitivity changes one at a time to see which matters most",
            "Sensitivity only applies to costs",
            "There is no difference",
          ],
          correctIndex: 1,
          explanation:
            "Scenarios describe coherent alternative futures by moving several drivers together. Sensitivity isolates one driver at a time, which shows where the model is most exposed.",
        },
        {
          id: "m5q2",
          prompt: "In Amanzi's best case, EBITDA rises to R1 375 000 but capex rises to R1 260 000. What is the most important lesson?",
          options: [
            "The best case should be removed because it is unrealistic",
            "Capex should be excluded from scenarios",
            "Higher EBITDA always means more cash",
            "Fast growth in a capital-heavy model needs cash too, so funding plans must cover upside as well as downside",
          ],
          correctIndex: 3,
          explanation:
            "Every extra customer needs a R3 000 unit, so faster growth consumes more cash up front. Founders often plan only for the downside and get caught out when growth comes quickly.",
        },
        {
          id: "m5q3",
          prompt: "A model's balance sheet balances in every period. Revenue per employee rises from R600 000 to R2.5 million in two years with no change in the business model. What should you conclude?",
          options: [
            "The cost of delivering the extra revenue is probably missing; the logic needs checking even though the mechanics work",
            "The model is correct because it balances",
            "The business has found remarkable efficiencies and should say so",
            "Revenue per employee is not a useful measure",
          ],
          correctIndex: 0,
          explanation:
            "Mechanical checks prove the links work, not that the assumptions are realistic. A fourfold jump in revenue per employee with no change in the model usually means headcount or capacity costs have not scaled with revenue.",
        },
        {
          id: "m5q4",
          prompt: "A bank is considering a term loan to a business. Which part of the model will the bank focus on most?",
          options: [
            "Lifetime value per customer and exit valuation",
            "The number of jobs created",
            "Whether cash flow can cover interest and capital repayments, including in a worst case",
            "The best-case revenue",
          ],
          correctIndex: 2,
          explanation:
            "Lenders are repaid from cash flow, so they focus on debt service cover and downside resilience. Investors care more about growth and exit; grant funders often care about jobs and impact.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "A founder types a different growth rate into each month of her revenue formulas. What is the biggest problem this creates?",
        options: [
          "Monthly models are not accepted by funders",
          "Revenue will be shown including VAT",
          "Assumptions are hidden inside formulas, so they cannot be reviewed or changed reliably for scenarios",
          "The balance sheet will not balance",
        ],
        correctIndex: 2,
        explanation:
          "Assumptions should live once on an inputs sheet, with formulas referring to them. Hidden, scattered numbers make the model impossible to review and make scenarios error-prone. The balance sheet may still balance, which is why this error is dangerous.",
      },
      {
        id: "fq2",
        prompt: "A subscription business starts Year 1 with 400 customers, converts 25% of 800 leads and loses 15% of its opening customers. What are closing customers?",
        options: ["540", "600", "460", "660"],
        correctIndex: 0,
        explanation:
          "New = 800 x 25% = 200. Churned = 400 x 15% = 60. Closing = 400 + 200 - 60 = 540.",
      },
      {
        id: "fq3",
        prompt: "Using the same business (opening 400, closing 540) and a fee of R500 a month, what is Year 1 subscription revenue using the average-customer method?",
        options: ["R3 240 000", "R2 400 000", "R5 640 000", "R2 820 000"],
        correctIndex: 3,
        explanation:
          "Average customers = (400 + 540) / 2 = 470. Revenue = 470 x R500 x 12 = R2 820 000. Using closing customers (R3 240 000) would assume every new customer was there all year.",
      },
      {
        id: "fq4",
        prompt: "A small bakery's ovens can produce 1 200 loaves a day. The forecast shows 1 800 loaves a day in Year 2 with no new ovens in the capex plan. What should change?",
        options: [
          "Lower the price per loaf",
          "Either cap volume at capacity or add ovens, with their capex, depreciation, extra staff and funding",
          "Nothing, as long as gross margin is reasonable",
          "Increase marketing spend",
        ],
        correctIndex: 1,
        explanation:
          "Capacity limits revenue. Growth beyond capacity needs more capacity and the costs that come with it. Leaving them out overstates profit and understates the funding need.",
      },
      {
        id: "fq5",
        prompt: "Which pairing of cost and behaviour is most appropriate for a servicing business with technicians who can each serve about 175 customers?",
        options: [
          "Technicians as a fixed overhead that never changes",
          "Technicians as a percentage of total revenue",
          "Rent as a variable cost per customer",
          "Technicians as a step cost, adding one for every 175 customers",
        ],
        correctIndex: 3,
        explanation:
          "Technician headcount is fixed until capacity is reached, then jumps. Modelling it as a step cost linked to customer numbers gives a decision rule and makes scenarios change costs correctly.",
      },
      {
        id: "fq6",
        prompt: "A business's creditors rise from R80 000 to R110 000, inventory rises from R200 000 to R260 000 and debtors are unchanged. What is the net working capital effect on operating cash?",
        options: ["Cash rises by R30 000", "Cash falls by R30 000", "Cash falls by R90 000", "No effect"],
        correctIndex: 1,
        explanation:
          "The inventory increase uses R60 000; the creditors increase provides R30 000. Net, operating cash falls by R30 000.",
      },
      {
        id: "fq7",
        prompt: "A company buys a R900 000 machine at the start of the year (five-year life, no residual value) and funds it with a R900 000 loan drawn the same day. Ignoring interest, what is the Year 1 effect on cash?",
        options: [
          "Cash falls by R900 000",
          "Cash falls by R180 000",
          "No net change: R900 000 out in investing, R900 000 in through financing",
          "Cash rises by R720 000",
        ],
        correctIndex: 2,
        explanation:
          "The capex outflow is matched by the loan inflow. Depreciation of R180 000 reduces profit but is not a cash flow. Later, loan repayments will use cash.",
      },
      {
        id: "fq8",
        prompt: "After linking her statements, a founder finds total assets exceed liabilities and equity by exactly the amount of the year's dividend. What is the most likely fix?",
        options: [
          "Deduct the dividend from retained earnings, as well as from cash",
          "Add a balancing item to liabilities",
          "Remove the dividend from the cash flow statement",
          "Increase depreciation",
        ],
        correctIndex: 0,
        explanation:
          "If the dividend was paid out of cash but not deducted from retained earnings, the balance sheet will be out by that amount. Fix the missing link; never plug.",
      },
      {
        id: "fq9",
        prompt: "A sensitivity table shows: price -5% reduces EBITDA by R300 000; churn +5 points reduces it by R90 000; rent +10% reduces it by R12 000. What should the founder prioritise?",
        options: [
          "Negotiating rent, because it is the easiest to control",
          "Protecting price and collecting evidence for it, because it has by far the largest effect",
          "Removing churn from the model",
          "Ignoring sensitivity and focusing on the base case",
        ],
        correctIndex: 1,
        explanation:
          "Sensitivity shows where the model is most exposed. Price has the largest effect, so discounting decisions and evidence for the price assumption deserve the most attention.",
      },
      {
        id: "fq10",
        prompt: "Which worst case is most useful to a funder?",
        options: [
          "Revenue 50% lower with all costs unchanged and no explanation",
          "The base case with a 10% haircut on every line",
          "A worst case with lower leads only, holding everything else at best-case values",
          "A coherent story, such as slower sales and higher churn in a weak economy, with the cash low point and the management actions available",
        ],
        correctIndex: 3,
        explanation:
          "A worst case should be a plausible, coherent story built from changed inputs, reporting cash and funding need, and showing what management would do. Arbitrary haircuts and mixed best-and-worst assumptions tell the funder little.",
      },
      {
        id: "fq11",
        prompt: "A founder builds a model with revenue including VAT, because 'that's what customers pay'. What is the problem?",
        options: [
          "Revenue is overstated, because VAT collected belongs to SARS; model revenue and costs excluding VAT",
          "There is no problem, as long as costs also include VAT",
          "VAT should be shown as a fixed overhead",
          "VAT only matters for businesses that sell to consumers",
        ],
        correctIndex: 0,
        explanation:
          "VAT collected is held on behalf of SARS and is not revenue. Including it inflates revenue and margins. A registered vendor models income and costs excluding VAT and, if needed, treats VAT payments as a cash timing item.",
      },
      {
        id: "fq12",
        prompt: "A grant funder focused on youth employment reviews a model. Which addition would most strengthen the application?",
        options: [
          "A higher best-case valuation",
          "A longer forecast period of ten years",
          "A headcount plan showing the roles created and when, plus evidence the business remains sustainable after the grant is spent",
          "Removing the founder's salary to show lower costs",
        ],
        correctIndex: 2,
        explanation:
          "Grant funders care about the outcome they fund and whether the business can stand on its own afterwards. A clear headcount plan and a sustainable post-grant cash position speak directly to both. Always check the funder's own criteria.",
      },
    ],
  },
};

export default course;
