import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (checked November 2026; the lead should re-check before publishing)
 * - sefa, Seda and the Co-operative Banks Development Agency merged into the Small Enterprise
 *   Development and Finance Agency (SEDFA); operations reported from 1 October 2024 after the
 *   National Small Enterprise Amendment Act (signed July 2024). VERIFIED (merger and website):
 *   https://www.vukuzenzele.gov.za/letter-editor-27 ; date from secondary reports only.
 * - SEDFA financial products: asset finance, term loans, bridging loans (needs firm contracts or
 *   purchase orders), revolving credit, wholesale lending via intermediaries. VERIFIED:
 *   https://www.sedfa.org.za/financial-support.html (no amounts stated in the course).
 * - DSBD programmes: Business Infrastructure Support Programme, Co-operative Development Support
 *   Programme, Informal Micro Enterprises Development Programme, Asset Assist Programme (grant of up
 *   to R250 000 for machinery, equipment, working capital, raw material). VERIFIED:
 *   https://www.dsbd.gov.za/
 * - NEF funds black-owned and black-empowered businesses; funds include iMbewu, uMnotho,
 *   Women Empowerment Fund, Rural, Township and Community Development Fund, Spaza Shop Support Fund.
 *   VERIFIED (names only; no amounts stated): https://www.nefcorp.co.za/
 * - TIA instruments: Technology Development Fund (prototype to demonstration), Commercialisation
 *   Support Fund, SEED Fund, Technology Acquisition and Deployment Fund, Industry Matching Fund,
 *   Grassroots Innovation Programme. VERIFIED: https://www.tia.org.za/funding-instruments/
 * - dtic incentives list includes Black Industrialists Scheme, EMIA, SPII, THRIP, Sector Specific
 *   Assistance Scheme, Manufacturing Competitiveness Enhancement Programme. VERIFIED (listed, no
 *   amounts stated): https://www.thedtic.gov.za/financial-and-non-financial-support/incentives/
 * - B-BBEE generic codes: enterprise development target 1% of NPAT, supplier development 2% of NPAT;
 *   2026 draft amendments propose a Transformation Fund alternative. Secondary sources (RSM, CDH,
 *   Engineering News 2026); described qualitatively in the course, figures NOT stated. UNVERIFIED
 *   against the gazette.
 * - Section 12J venture capital company incentive closed to new investment on 30 June 2021. VERIFIED:
 *   https://www.sars.gov.za/businesses-and-employers/venture-capital-companies/
 * - SAVCA publishes an annual venture capital survey; 2025 activity reported at about 212 deals.
 *   Press only (Engineering News, 2026-09-14). Course says "a few hundred deals a year" qualitatively.
 * - National Credit Act: does not apply where the juristic-person borrower's asset value or annual
 *   turnover is R1 million or more, or to large agreements for smaller juristic persons. VERIFIED
 *   (statute summary): https://www.acts.co.za/national-credit/4__application_of_act ; threshold
 *   GN 713 of 2006. Course states the R1 million threshold.
 * - Upfront loan fees are unlawful under the NCA; check lender registration at ncr.org.za;
 *   NCR complaints line. Secondary (SAnews, NCR warnings): https://www.sanews.gov.za/south-africa/ncr-warns-illegal-credit-providers
 * - Shariah-compliant business banking offered by several SA banks (e.g. Standard Bank Shari'ah
 *   business overdraft, asset and property finance; FNB Islamic business account; Absa diminishing
 *   musharakah example). VERIFIED (bank pages): https://www.standardbank.co.za/southafrica/business/products-and-services/borrow-for-your-needs/business-loans/shariah-overdraft
 *   The course names no bank.
 * - All interest rates, fees and multiples in the case are ILLUSTRATIVE, not market quotes.
 *
 * Running case: Nandi's Kitchen (Pty) Ltd, a fictional Durban maker of frozen ready meals for
 * corporate canteens and two regional grocery chains. Founders: Nandi Khumalo (60%) and
 * Ravi Pillay (40%). Year ended 28 February 2026:
 *   Revenue R6 400 000; cost of sales 62% = R3 968 000; gross profit R2 432 000 (38%)
 *   Overheads R1 856 000; operating profit R576 000 (9%). Cash at bank R310 000.
 * Opportunity: retailer contract worth R300 000 a month (R3.6m a year), paid on 60-day terms.
 *   Incremental gross profit 38% x R3.6m = R1 368 000; extra overheads R480 000;
 *   incremental operating profit R888 000 a year.
 * Funding need R1.8 million:
 *   Equipment (blast freezer and packing line) R1 200 000
 *   Working capital R600 000 = 2 months of contract cost of sales (2 x R186 000 = R372 000)
 *     + launch stock and packaging R108 000 + listing and launch costs R120 000
 * Illustrative asset finance: R1.2m, 60 months, 14% => R27 922 a month; total R1 675 314;
 *   finance cost R475 314.
 * Illustrative equity: angel offers R1.8m for 30% (post-money R6m): Nandi 60% -> 42%, Ravi 40% -> 28%.
 * Illustrative invoice finance: 80% advance on a R300 000 invoice = R240 000; 1.5% a month for
 *   2 months (R7 200) + 0.5% admin fee (R1 500) = R8 700, about 21.75% a year simple.
 */

const course: CourseContent = {
  slug: "funding-your-business-sa",
  description: `Most small businesses that fail for lack of money did not run out of options. They took the wrong kind of money, at the wrong time, on terms they did not fully understand. A loan used to cover losses, an investor brought in to buy equipment that could have been financed against itself, an expensive cash advance taken in a panic: each of these can turn a good business into a struggling one.

**Funding Your Business in SA** gives you a clear map of where business money comes from in South Africa and what each source really costs. You will follow Nandi's Kitchen, a fictional Durban food business that wins a large retail contract and needs R1.8 million to deliver it. With Nandi and her co-founder, you will compare bootstrapping and customer funding, government and development finance, enterprise and supplier development programmes, angel and venture investors, bank and asset finance, invoice finance, Shariah-compliant finance and crowdfunding, always calculating the true cost and the strings attached.

The course does not recommend any funder or product. It teaches you to match the type of money to the need, to see a deal from the funder's side, to prepare a funding pack that gets a serious hearing, and to recognise predatory offers before they cost you your business.`,
  outcomes: [
    "Identify exactly what you need money for and match each need to a suitable type of funding",
    "Explain how bootstrapping, customer funding, grants, equity and debt differ in cost, control and risk",
    "Describe the main South African government, development finance and enterprise development support options and how to check what they currently fund",
    "Calculate the true cost of a loan, asset finance or invoice finance offer, and the long-term cost of giving away equity",
    "Explain how Shariah-compliant finance structures work as an alternative to interest-based finance",
    "Prepare a funding pack that answers what funders assess: the team, traction, the numbers and the use of funds",
    "Recognise red flags and predatory lending practices, and know where to check a lender's registration",
  ],
  audience: [
    "Owners of small and micro businesses who need money to grow, buy equipment or fund a large order",
    "Founders preparing to approach a bank, development funder, investor or corporate supplier development programme for the first time",
    "Side-hustlers turning a part-time venture into a real business and wondering whether to borrow",
    "Professionals planning to start a business who want to understand their funding options before they commit",
  ],
  modules: [
    // MODULE 1
    {
      id: "m1-matching-money-to-need",
      title: "Matching Money to the Need",
      summary:
        "Before you ask anyone for money, be precise about what it is for. This module separates the different needs a business has, introduces the running case, and lays out the main families of funding with their real costs and trade-offs.",
      lessons: [
        {
          id: "m1-what-are-you-funding",
          title: "What exactly are you funding?",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `"I need funding" is the most common sentence funders hear, and the least useful. A bank manager, a development funder and an angel investor all start with the same question: **funding for what?** Until you can answer that in rands and in categories, you cannot choose the right source, and you will struggle to persuade anyone.

Business money is spent on a handful of quite different things, and each behaves differently:

- **Start-up costs:** registration, first equipment, first stock, a website, the months before the first customer pays.
- **Assets:** equipment, vehicles, machinery, fit-out. They last several years and usually keep some resale value.
- **Working capital:** the cash tied up between paying for inputs and getting paid by customers. It grows as sales grow.
- **Growth investment:** new markets, new products, hiring ahead of revenue, marketing. The payoff is uncertain and arrives later.
- **Bridging:** a short gap, such as funding a specific order until the customer pays.
- **Losses:** money to keep the doors open while the business spends more than it earns.

The last category is the dangerous one. Funding losses is sometimes necessary, but it is the hardest money to raise and the most expensive to repay, because nothing is being created that will pay it back. If most of your "need" is really covering monthly losses, the first job is to fix the business model, not to find a funder.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Nandi's Kitchen",
              md: `**Nandi's Kitchen (Pty) Ltd** makes frozen ready meals in a small factory unit in Pinetown, Durban. It supplies corporate canteens and two regional grocery chains. Nandi Khumalo, a trained chef, owns 60%; her co-founder Ravi Pillay, who runs operations and the books, owns 40%.

In the year to 28 February 2026 the business had **revenue of R6.4 million**, a gross margin of 38% (gross profit R2 432 000), overheads of R1 856 000 and an **operating profit of R576 000**. It has R310 000 in the bank.

Then a national retailer's regional buyer offers a supply contract worth **R300 000 a month** (R3.6 million a year), paid on **60-day terms**. To deliver it, Nandi's Kitchen needs a larger blast freezer and an automated packing line, and it needs cash to buy ingredients two months before the retailer pays. Nandi's first estimate: "We need about R2 million." This course follows her as she turns that guess into a fundable plan.`,
            },
            {
              type: "text",
              md: `Ravi breaks Nandi's R2 million guess into categories. This is the single most valuable exercise in this course, and you should do it for your own business before reading further.`,
            },
            {
              type: "table",
              caption: "Nandi's Kitchen: what the R1.8 million is for",
              headers: ["Item", "Category", "Amount", "How Ravi worked it out"],
              rows: [
                ["Blast freezer and packing line", "Asset", "R1 200 000", "Two supplier quotes, installed"],
                ["Ingredients for the first two months of the contract", "Working capital", "R372 000", "Cost of sales at 62% of R300 000 = R186 000 a month, for 2 months before the first payment"],
                ["Launch stock and packaging", "Working capital", "R108 000", "Retailer-specific packaging minimum order plus safety stock"],
                ["Listing and launch costs", "Growth investment", "R120 000", "Retailer listing fee, in-store tastings, barcode registration"],
                ["**Total**", "", "**R1 800 000**", "R200 000 less than the guess, and every rand explained"],
              ],
            },
            {
              type: "text",
              md: `Notice what changed. The request shrank by R200 000, but more importantly it split into parts with very different characters. The freezer is a long-lived asset that can serve as its own security. The working capital is tied to a specific contract with a credible customer and will turn back into cash when the retailer pays. Only the R120 000 of launch costs is truly "at risk" money that creates nothing a lender could recover.

Ravi also checks that the contract is worth having. Extra gross profit at 38% of R3.6 million is **R1 368 000 a year**. The contract needs two more staff and higher electricity costs, about **R480 000 a year** in extra overheads. That leaves roughly **R888 000 a year** of extra operating profit before any funding costs. That figure is the pot from which any funder will be repaid or rewarded.`,
            },
            {
              type: "scenario",
              title: "The tempting round number",
              situation: `A friend tells Nandi: "Always ask for more than you need. Ask for R3 million, then you have a cushion and you won't have to go back." Nandi likes the idea of a buffer. Ravi is uneasy.`,
              question: "What is the best approach to the size of the request?",
              options: [
                {
                  text: "Ask for R3 million. Funders expect you to negotiate down, so starting high is smart.",
                  quality: "poor",
                  feedback:
                    "An unexplained R1.2 million on top of a R1.8 million need signals that you do not know your numbers. Experienced funders test every line. They are far more likely to decline, or to lend less, than to hand over a padded amount. And if they did, you would pay for money you do not use.",
                },
                {
                  text: "Ask for R1.8 million plus a clearly costed contingency, for example 10% for price increases and delays, shown as its own line.",
                  quality: "best",
                  feedback:
                    "A modest, explained contingency is prudent and credible. It shows you have thought about what could go wrong. The key is that every rand, including the buffer, is visible and justified, so the funder can see you are planning, not padding.",
                },
                {
                  text: "Ask for exactly R1.8 million and nothing more, so the request looks as small as possible.",
                  quality: "ok",
                  feedback:
                    "Precision is good, but a plan with no allowance for delays or price increases is fragile. If the retailer pays late or packaging costs rise, Nandi will be back asking for more within months, which damages credibility. A small, explained contingency is better.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fund-need-breakdown",
              prompt: "Break your own funding need into the six categories in this lesson (start-up, assets, working capital, growth, bridging, losses). Which category is the largest, and how confident are you in each number?",
            },
            {
              type: "takeaways",
              items: [
                "Funders ask \"funding for what?\" first. Answer in rands and in categories.",
                "Assets, working capital, growth investment, bridging and losses behave differently and suit different sources.",
                "Funding ongoing losses is the hardest and costliest money to raise; fix the model first.",
                "Work out the extra profit the money will create: that is what repays or rewards a funder.",
                "Include a contingency, but make it a visible, explained line rather than padding.",
              ],
            },
          ],
        },
        {
          id: "m1-funding-families",
          title: "The funding families and what they really cost",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Every source of business money falls into one of five families. Each one has a cost, but the cost is not always a monthly payment. Sometimes you pay in ownership, in control, in time spent on applications, or in obligations to a partner.`,
            },
            {
              type: "table",
              caption: "Five families of funding",
              headers: ["Family", "What you give up", "Repayment", "Typically suits"],
              rows: [
                ["Own resources and customers (bootstrapping)", "Your time, savings and slower growth", "None to outsiders", "Early stages, small needs, proving demand"],
                ["Grants and support programmes", "Time, reporting, conditions on how money is used", "Usually none if conditions are met", "Specific purposes the programme targets"],
                ["Equity (angels, venture capital, partners)", "A share of ownership, profits and control, forever", "No fixed repayment; investors expect a large return on exit", "High-growth businesses with big, uncertain upside"],
                ["Debt (loans, overdrafts, asset and invoice finance)", "Interest and fees; often security or personal guarantees", "Fixed schedule regardless of how the business performs", "Predictable cash flows, assets, contract-backed working capital"],
                ["Alternative structures (Shariah-compliant finance, crowdfunding, revenue-based deals)", "Varies: a profit share, a markup, rewards to backers, a slice of revenue", "Varies by structure", "Depends on the structure and the business"],
              ],
            },
            {
              type: "text",
              md: `Two principles follow from this table.

**Match the life of the money to the life of the need.** A freezer that will work for eight years should not be paid for with a 90-day overdraft; a two-month gap in an order should not be filled with equity that you give away permanently. Long-lived assets suit longer-term finance. Short, self-liquidating needs suit short-term finance. Uncertain, long-payoff growth suits money that does not demand fixed repayments.

**Cheapest is not always best, and "free" is not free.** A grant has no interest but may take months to approve and restrict how you spend it. Equity has no monthly payment but can turn out to be by far the most expensive money you ever take, if the business becomes valuable. Debt has a visible price but a fixed obligation that does not care whether your best customer paid late.`,
            },
            {
              type: "framework",
              title: "The four questions for any funding option",
              intro: "Ask these of every offer you consider, and write the answers down side by side.",
              steps: [
                { name: "Total cost", description: "What will this cost in rands over its full life, including fees, interest, markups, or the future value of equity given away?" },
                { name: "Control", description: "What say will the funder have over decisions, and what can they do if things go wrong?" },
                { name: "Risk to you", description: "What happens if the plan goes badly? Is there security, a personal guarantee, or a claim on your home?" },
                { name: "Fit and speed", description: "Does the money arrive in time, in the right amount, for the purpose you need, without conditions you cannot meet?" },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Funding by stage",
              md: `As a rough pattern, businesses move along a funding ladder:

- **Idea and early sales:** own savings, customers, sometimes friends and family, small grants or competitions.
- **Proven and trading:** asset finance, overdrafts, invoice finance, development finance, supplier development programmes.
- **Established with a track record:** bank term loans, larger development finance, sometimes private equity.
- **High-growth with large ambitions:** angels, then venture capital, often alongside debt.

This is a pattern, not a rule. Many profitable businesses never take equity at all, and plenty of founders fund the first years entirely from customers.`,
            },
            {
              type: "scenario",
              title: "Two offers on the table",
              situation: `Within a week, Nandi has two informal offers. An acquaintance who sold his logistics company offers R1.8 million for 30% of Nandi's Kitchen. An equipment finance house says it will consider financing the R1.2 million freezer and packing line over five years, with the equipment as security. Nandi says: "The investor is easier, there are no repayments."`,
              question: "How should Nandi think about these two offers?",
              options: [
                {
                  text: "Take the investor money for everything. No repayments means no risk.",
                  quality: "poor",
                  feedback:
                    "No fixed repayments is not the same as no cost. Giving away 30% means sharing 30% of every future rand of profit and sale value, permanently, plus some control. Using equity to buy equipment that could be financed against itself is usually an expensive mismatch.",
                },
                {
                  text: "Compare both using the four questions, recognising that the equipment could be financed against itself, while equity might suit only the parts lenders will not fund.",
                  quality: "best",
                  feedback:
                    "This is matching money to need. The freezer is a long-lived asset with resale value, which lenders understand. The launch costs and any uncertain growth plans are where equity, a grant or own funds might fit better. Comparing total cost, control, risk and fit side by side lets Nandi decide on evidence.",
                },
                {
                  text: "Reject the investor outright. Debt is always cheaper than equity.",
                  quality: "ok",
                  feedback:
                    "Debt often costs less over time for a profitable business, but \"always\" is too strong. Debt adds a fixed obligation, and if cash is tight it can be the riskier option. An investor may also bring skills and contacts. The decision should come from comparing the actual offers, not a rule of thumb.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Funding comes in five families: own resources and customers, grants, equity, debt and alternative structures.",
                "Every option has a cost, paid in rands, ownership, control, time or conditions.",
                "Match the life of the money to the life of the need.",
                "Assess every offer on total cost, control, risk to you, and fit and speed.",
                "Equity with no repayments can become the most expensive money a successful business ever takes.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "A business owner says she needs R500 000. On inspection, R380 000 is to cover the gap between monthly costs and revenue for the next year, with no change to the business model. What is the most important insight?",
          options: [
            "She should ask for R600 000 to be safe",
            "Equity is the only option for this kind of need",
            "Most of the need is funding ongoing losses, which is the hardest money to raise and repay; the model needs fixing first",
            "A short-term overdraft is ideal for this",
          ],
          correctIndex: 2,
          explanation:
            "Money that covers losses creates nothing that pays it back. Funders are wary of it and it is expensive. The priority is to change pricing, costs or sales so the business stops losing money, then fund specific assets or growth.",
        },
        {
          id: "m1-q2",
          prompt: "A printing business wants to buy a press that will last ten years. Which funding approach best matches the life of the money to the life of the need?",
          options: [
            "Multi-year finance such as asset finance or a term loan, with the press as security",
            "A 30-day bank overdraft rolled over every month",
            "A merchant cash advance repaid from daily card sales over four months",
            "Customer deposits taken on next month's orders",
          ],
          correctIndex: 0,
          explanation:
            "A long-lived asset suits longer-term finance repaid over a period related to its useful life. Funding it with short-term money creates constant refinancing risk and pressure on monthly cash.",
        },
        {
          id: "m1-q3",
          prompt: "Nandi's Kitchen expects the retail contract to add R1 368 000 of gross profit and R480 000 of overheads a year. Why does Ravi calculate the resulting R888 000?",
          options: [
            "It is the amount the bank will lend",
            "It shows the business no longer needs funding",
            "It is the value of the business",
            "It is the extra annual profit from which any funder would be repaid or rewarded",
          ],
          correctIndex: 3,
          explanation:
            "Funders want to know where repayment or return will come from. The incremental operating profit, before funding costs, is the pool that must cover interest, instalments or an investor's share.",
        },
        {
          id: "m1-q4",
          prompt: "Which statement about the cost of equity is most accurate?",
          options: [
            "Equity is free because there are no monthly repayments",
            "Equity has no fixed repayment, but you share future profits and sale value permanently, so it can become very expensive if the business succeeds",
            "Equity is always cheaper than debt",
            "Equity investors take no say in decisions",
          ],
          correctIndex: 1,
          explanation:
            "The cost of equity is a permanent share of everything the business becomes. If the business grows a lot, that share can be worth far more than the interest on a loan of the same amount.",
        },
      ],
    },

    // MODULE 2
    {
      id: "m2-bootstrapping-grants-esd",
      title: "Bootstrapping, Grants and Support Programmes",
      summary:
        "The cheapest money is often the money you already have access to: your own cash flow and your customers. This module covers customer-funded growth, South African government and development support, corporate enterprise and supplier development programmes, and crowdfunding.",
      lessons: [
        {
          id: "m2-bootstrapping-customer-funding",
          title: "Bootstrapping and customer-funded growth",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Bootstrapping means growing with the money the business generates and the money customers are willing to pay up front, rather than raising outside funding. It is how the majority of small businesses in South Africa are built. It is slower, but you keep full ownership and you answer to nobody except your customers.

Bootstrapping is not just "being frugal". It is a set of deliberate techniques for releasing cash from the way you trade.`,
            },
            {
              type: "framework",
              title: "Six ways customers and suppliers can fund you",
              steps: [
                { name: "Deposits and upfront payment", description: "Ask for a deposit on orders, especially custom or large ones. Many customers accept 30% to 50% up front when it is presented as standard practice." },
                { name: "Shorter customer terms", description: "Every day you cut from customer payment terms releases cash. Moving a client from 30 days to 14 days permanently frees about half a month of their spend." },
                { name: "Subscriptions and retainers", description: "Monthly contracts paid in advance turn lumpy income into predictable cash and fund delivery before you incur costs." },
                { name: "Longer supplier terms", description: "Negotiating 30 or 45 days with key suppliers means they fund your stock for that period. Pay reliably and ask for more." },
                { name: "Pre-sales and waiting lists", description: "Sell before you build. Pre-orders prove demand and fund production, provided you can deliver as promised." },
                { name: "Lean assets", description: "Rent, lease or share equipment before buying it; use contract manufacturing or shared kitchens and workshops until volume justifies your own." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "What Nandi's Kitchen found in its own operations",
              md: `Before approaching any funder, Ravi reviews how the business already trades:

- The corporate canteens pay on 30 days. Two of the four agree to move to **7-day terms** in exchange for a guaranteed menu price for 12 months. Their combined spend is about R140 000 a month, so roughly **R105 000** is released permanently (about three weeks of their spend).
- The main protein supplier agrees to extend terms from 14 to 30 days for a larger, regular order, freeing roughly **R60 000**.
- The retailer's listing fee can be paid in two instalments.

That is about **R165 000** found without borrowing a cent. It does not cover the R1.8 million, but it reduces the request, and it shows funders that the owners manage cash actively. See the course **Getting Paid: Working Capital** for the detail of credit terms and collections.`,
            },
            {
              type: "text",
              md: `Bootstrapping has real limits. It can be slow when a window of opportunity is short. It can push founders to underpay themselves for years. And it can cause you to turn down a large contract because you cannot fund the gap, which is exactly Nandi's situation. The right question is not "bootstrap or raise?" but "how much can my own operations fund, and what is left over that genuinely needs outside money?"`,
            },
            {
              type: "scenario",
              title: "The deposit conversation",
              situation: `A Johannesburg events décor business, run by Lerato, is asked to dress a three-day corporate conference for R240 000. She would need to buy R90 000 of fabric and props up front. The client normally pays suppliers 30 days after an event. Lerato's bank balance is R40 000.`,
              question: "What should Lerato try first?",
              options: [
                {
                  text: "Apply for a short-term loan of R90 000 immediately so she can accept the job.",
                  quality: "ok",
                  feedback:
                    "A loan might work, but it is not the first thing to try. Short-term business loans can be expensive, and she has not yet asked the client to share the funding burden. Customer funding is often available just by asking clearly.",
                },
                {
                  text: "Ask the client for a 40% deposit (R96 000) on signature, explaining that it covers materials bought specifically for their event.",
                  quality: "best",
                  feedback:
                    "Custom work with materials bought for a specific client is exactly where deposits are normal and reasonable. A clear, professional request often succeeds, and if the client refuses, Lerato has learnt something important about the risk of this job before committing her own cash.",
                },
                {
                  text: "Accept the job and buy the materials on her personal credit card at whatever rate it charges.",
                  quality: "poor",
                  feedback:
                    "Mixing personal credit into the business at high card rates, without first trying to get the customer to fund the materials, adds personal risk and cost. If the client pays late, Lerato carries the debt personally.",
                },
                {
                  text: "Decline the job; the business is too small to take it on.",
                  quality: "poor",
                  feedback:
                    "Declining a profitable job without exploring deposits, supplier terms or contract-backed finance gives away growth that could have been funded cheaply.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Bootstrapping is deliberate: deposits, shorter customer terms, retainers, longer supplier terms, pre-sales and lean assets.",
                "Customer funding costs nothing in interest or ownership and proves demand.",
                "Squeeze your own operations first; it shrinks the outside request and impresses funders.",
                "Bootstrapping has limits when an opportunity is large and time is short.",
              ],
            },
          ],
        },
        {
          id: "m2-government-development-finance",
          title: "Government and development finance in South Africa",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `South Africa has a wide range of public bodies that fund and support small businesses. They can offer things commercial lenders do not: more patient terms, a willingness to fund earlier-stage or empowerment-focused businesses, grants for specific purposes, and non-financial support such as mentoring.

They also have a reputation for slow processes and heavy paperwork. Both things can be true. The practical approach is to understand **who funds what**, check the programme's current status on its own website, and apply only where your business clearly fits.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Programmes change often: always check the source",
              md: `Government programmes open, close, merge and change their criteria regularly. The descriptions below were checked against the organisations' own websites **at the time of writing (2026)**. Before you spend time on an application, read the current criteria on the funder's official site, phone their contact centre, and be wary of third-party "consultants" who charge large upfront fees to "guarantee" a grant. No legitimate agent can guarantee one.`,
            },
            {
              type: "table",
              caption: "Main public funders and what they focus on (at the time of writing, 2026)",
              headers: ["Organisation", "Who it is for", "What it offers", "Where to check"],
              rows: [
                ["SEDFA (Small Enterprise Development and Finance Agency)", "Small, micro and medium enterprises and co-operatives", "The merged successor to sefa, Seda and the Co-operative Banks Development Agency. Loans including asset finance, term loans, bridging loans for businesses with firm contracts or purchase orders, revolving credit; lending through intermediaries; plus business development support", "sedfa.org.za"],
                ["Department of Small Business Development (DSBD)", "Small and micro businesses, informal traders and co-operatives", "Programmes such as business infrastructure support, informal micro enterprise development and asset assistance grants for equipment and working capital", "dsbd.gov.za"],
                ["National Empowerment Fund (NEF)", "Black-owned and black-empowered businesses", "Debt, quasi-equity and equity through a family of funds, including funds for start-ups and expansion, women-owned businesses, and rural and township enterprises", "nefcorp.co.za"],
                ["Technology Innovation Agency (TIA)", "Innovators and technology businesses, often with universities or science councils", "Staged funding from proof of concept and prototype through to technology demonstration and commercialisation support", "tia.org.za"],
                ["Department of Trade, Industry and Competition (dtic)", "Mainly manufacturers, exporters and sector-specific businesses", "Incentives such as cost-sharing grants for black industrialists, export marketing assistance, support for industrial innovation and sector-specific schemes", "thedtic.gov.za"],
              ],
            },
            {
              type: "text",
              md: `A few points help you read this landscape:

- **Most "government funding" is loans, not grants.** SEDFA and the NEF are development finance institutions: they lend or invest, usually on more accommodating terms than a bank, but you repay. Genuine grants exist, but they are narrower, targeted at specific purposes and competitive.
- **Grants usually cover part of a cost.** Many incentive schemes are cost-sharing: the programme pays a percentage and you fund the rest. Plan for your contribution.
- **Fit matters more than volume of applications.** TIA funds technology development, not a new restaurant. dtic incentives lean heavily towards manufacturing and exports. The NEF's mandate is black economic participation. Applying where you do not fit wastes months.
- **Provincial and municipal agencies** also run programmes. Your provincial economic development agency or local municipality's business support office can tell you what is open in your area.
- **Non-financial support counts.** Mentoring, incubation and help with compliance often improve your chances with every other funder.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Where Nandi's Kitchen might fit",
              md: `Ravi maps the business against the table:

- **SEDFA:** plausible for the equipment (asset finance) and for bridging finance against the retailer's purchase orders, since the business has a firm contract.
- **DSBD asset assistance:** a possible part-grant towards equipment, if a programme is open and the business qualifies. At the time of writing, the DSBD describes its Asset Assist Programme as a grant of up to R250 000 for machinery, equipment, working capital and raw materials. It would not cover the whole R1.2 million.
- **NEF:** Nandi's Kitchen is majority black-owned, so it may fit the NEF's criteria. Ravi notes that the NEF tends to fund larger deals and will want a detailed business plan.
- **TIA:** not a fit. A blast freezer is not a technology development project.
- **dtic:** some manufacturing schemes might apply to food processing; Ravi notes it to check but does not expect a quick answer.

Ravi sets a rule: no application without first reading the current criteria and calling the funder to confirm the programme is open.`,
            },
            {
              type: "scenario",
              title: "The grant consultant",
              situation: `A man approaches Nandi at a networking breakfast. He says he has "inside contacts" at a government agency and can "guarantee" Nandi's Kitchen a R1 million grant. His fee is R45 000 up front, plus 10% of the grant when it is paid.`,
              question: "How should Nandi respond?",
              options: [
                {
                  text: "Pay the R45 000. If he really has contacts, it is a bargain for R1 million.",
                  quality: "poor",
                  feedback:
                    "No legitimate adviser can guarantee a public grant; awards depend on published criteria and evaluation. Claims of \"inside contacts\" suggest either a scam or something improper. Large upfront fees for guaranteed outcomes are a classic warning sign.",
                },
                {
                  text: "Decline, and check programmes directly on official websites and through the funders' own contact centres.",
                  quality: "best",
                  feedback:
                    "Public funders publish their criteria and accept applications directly. Going to the source costs nothing, avoids fraud, and keeps Nandi's Kitchen clear of any suggestion of improper influence.",
                },
                {
                  text: "Agree, but only pay the 10% success fee, not the upfront amount.",
                  quality: "poor",
                  feedback:
                    "Refusing the upfront fee reduces the financial risk, but it still means hiring someone whose pitch is \"inside contacts\" at a public funder. Paying for influence over a public award, even on success, risks involving Nandi's Kitchen in corruption and could disqualify the application. Legitimate advisers help with applications for a fee, but they do not guarantee outcomes or rely on connections. Walk away.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "SEDFA, DSBD, NEF, TIA and the dtic each fund different businesses for different purposes; check fit first.",
                "Most public funding is loans or investment on development terms; grants are narrower and often cost-sharing.",
                "Always confirm current programmes and criteria on the funder's official site.",
                "Nobody can legitimately guarantee a grant. Avoid upfront fees for \"guaranteed\" funding.",
              ],
            },
          ],
        },
        {
          id: "m2-esd-and-crowdfunding",
          title: "Enterprise and supplier development, and crowdfunding",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Two further sources are easy to overlook: large companies that support smaller suppliers, and the crowd.

**Enterprise and supplier development (ESD).** Under South Africa's broad-based black economic empowerment (B-BBEE) codes, large companies earn scorecard points for supporting the development of small black-owned businesses, both general enterprises and their own suppliers. As a result, many large corporates, banks, mining houses and retailers run ESD programmes. Depending on the programme, support can include:

- Preferential loans, sometimes at low or zero interest, or grants
- Faster payment terms for small suppliers
- Equipment, training, mentoring and access to the company's supply chain
- Help with compliance, quality certification and systems

ESD programmes are run by companies, not government, so each one is different. Eligibility usually depends on black ownership levels, size, sector and sometimes on being, or becoming, a supplier to that company. The targets in the codes have been under review, with draft amendments published in 2026, so check the current position with a B-BBEE adviser if it affects you.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Ask your biggest customer first",
              md: `If you supply, or want to supply, a large company, ask its procurement or transformation team whether it runs a supplier development programme. Your customer has a direct interest in your ability to deliver. For Nandi's Kitchen, the retailer offering the contract is the obvious first conversation: some retailers offer supplier development support such as faster payment, finance or equipment help to small suppliers that meet their criteria.`,
            },
            {
              type: "text",
              md: `**Crowdfunding** means raising money from many people, usually online, each contributing a small amount. There are several types:

- **Rewards-based:** backers pay in advance for a product or perk. It is really pre-selling, and it doubles as market research.
- **Donation-based:** suitable for social causes, not for most businesses.
- **Lending-based (peer-to-peer):** many individuals lend to a business through a platform, with interest.
- **Equity-based:** many investors each take a small shareholding.

In South Africa, rewards and donation crowdfunding platforms are the most established. Lending and equity crowdfunding raise regulatory questions (financial services, credit and companies law), and the rules continue to develop, so check that any platform is properly authorised before using it.

Crowdfunding works best for consumer products with a story people want to share. It takes real marketing effort, and a campaign that fails publicly can hurt your brand. It rarely suits business-to-business needs like Nandi's freezer.`,
            },
            {
              type: "scenario",
              title: "The supplier development offer",
              situation: `The retailer's supplier development team tells Nandi it can offer a R600 000 working capital loan at a low rate, repayable over 18 months, plus payment on 15-day terms instead of 60 for the first year. The conditions: Nandi's Kitchen must complete a food safety certification within six months and share monthly management accounts.`,
              question: "How should Nandi evaluate this?",
              options: [
                {
                  text: "Accept immediately; low-interest money from a customer is always good.",
                  quality: "ok",
                  feedback:
                    "The offer looks attractive and may well be the right one, but \"always\" skips the checks. Nandi should cost the certification, confirm she can meet the timeline, understand what happens if she misses it, and think about how dependent the business becomes on one customer.",
                },
                {
                  text: "Assess it like any other offer: total cost including certification, the conditions and what happens if they are missed, and the risk of over-dependence on one customer.",
                  quality: "best",
                  feedback:
                    "This is the disciplined approach. The faster payment terms alone shrink the working capital need dramatically. But obligations to a dominant customer carry their own risks, and the conditions must be achievable. Weighing it on the same four questions keeps the decision clear-headed.",
                },
                {
                  text: "Decline, because sharing management accounts with a customer gives away too much information.",
                  quality: "poor",
                  feedback:
                    "Sharing accounts is a normal condition for supplier finance; the funder needs to monitor its risk. Declining on this ground alone gives up a potentially very cheap source of funding. Nandi can ask about confidentiality arrangements instead.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Large companies run enterprise and supplier development programmes linked to B-BBEE; support can include cheap loans, faster payment, equipment and mentoring.",
                "Start with your biggest customer: it has a direct interest in your ability to deliver.",
                "Crowdfunding comes in rewards, donation, lending and equity forms; rewards-based is essentially pre-selling.",
                "Check that lending or equity crowdfunding platforms are properly authorised.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "A furniture maker gets most orders for custom pieces and buys timber for each order before starting. What is usually the cheapest first step to fund the timber?",
          options: [
            "An equity investor",
            "A deposit from the customer on each custom order",
            "A personal loan",
            "A crowdfunding campaign",
          ],
          correctIndex: 1,
          explanation:
            "Custom work with materials bought for a specific client is where deposits are normal. Customer funding costs nothing in interest or ownership.",
        },
        {
          id: "m2-q2",
          prompt: "A software start-up developing a new water-quality sensor with a university lab is looking for public funding to build a working prototype. Which organisation's focus is the best fit?",
          options: [
            "The dtic's export marketing assistance",
            "A crowdfunding donation platform",
            "A supplier development programme of a bank",
            "The Technology Innovation Agency",
          ],
          correctIndex: 3,
          explanation:
            "TIA's instruments are designed to take technologies from proof of concept and prototype through to demonstration and commercialisation, often with universities or science councils.",
        },
        {
          id: "m2-q3",
          prompt: "Which statement about South African public funding for small businesses is most accurate?",
          options: [
            "Much of it is loans or investment on development terms; grants exist but are narrower and often cover only part of a cost",
            "It is almost all free grants that do not need to be repaid",
            "Consultants with the right contacts can guarantee approval",
            "Criteria rarely change, so an old guide is reliable",
          ],
          correctIndex: 0,
          explanation:
            "Development finance institutions like SEDFA and the NEF lend and invest. Grants are targeted and often cost-sharing. Programmes change, so always check the funder's official site.",
        },
        {
          id: "m2-q4",
          prompt: "A small cleaning company supplies a large mining group. What is the most sensible way to explore enterprise and supplier development support?",
          options: [
            "Wait for the mining group to offer it",
            "Pay a consultant an upfront fee to get onto a programme",
            "Ask the mining group's procurement or transformation team whether it runs a supplier development programme and what the criteria are",
            "Assume it only applies to manufacturers",
          ],
          correctIndex: 2,
          explanation:
            "ESD programmes are run by companies, each with its own criteria. As an existing supplier, the cleaning company is well placed to ask directly.",
        },
      ],
    },

    // MODULE 3
    {
      id: "m3-investors",
      title: "Angel Investors and Venture Capital",
      summary:
        "Equity investors buy a share of your business in exchange for capital. This module explains who angels and venture capital funds are, what they look for in South Africa, and how to work out what equity really costs you.",
      lessons: [
        {
          id: "m3-angels-and-vc",
          title: "Who invests in small businesses, and what they want",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Equity investors do not lend you money. They buy part of your company. They are not repaid on a schedule; instead, they make their return when the business pays dividends or, more commonly, when they sell their shares later at a higher price. That changes everything about what they look for.

**Angel investors** are individuals, often successful entrepreneurs or executives, who invest their own money, typically at an early stage and in amounts from a few hundred thousand rand to a few million. Many invest in businesses in industries they know, and the best bring experience, contacts and credibility along with their cash. Some invest through angel networks or syndicates, where several angels share a deal.

**Venture capital (VC) funds** invest other people's money, raised from institutions, corporates, development funders and wealthy individuals, in a portfolio of high-growth companies. They invest larger amounts, take board seats, and need some investments to produce very large returns to make up for the many that fail.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why most businesses are not venture capital businesses",
              md: `A VC fund expects most of its investments to fail or return little. To succeed overall, it needs a few companies that grow many times over, often aiming at markets far bigger than South Africa. So VC funds look for businesses that could plausibly become very large within five to ten years, usually through technology or a model that scales without costs rising at the same pace.

A profitable food manufacturer, a busy plumbing business or a growing accounting practice can be excellent businesses that will never fit this pattern. That is not a criticism. It simply means VC is the wrong tool for them, and bank, development or own funding is a better match.`,
            },
            {
              type: "text",
              md: `**The South African landscape.** South Africa has an active but relatively small venture capital industry. The Southern African Venture Capital and Private Equity Association (SAVCA) publishes an annual survey of activity: across the region, investments number in the low hundreds of deals a year, heavily weighted towards technology, fintech and health. Compared with the number of small businesses in the country, that is a tiny fraction, so it is wise not to build your plan around VC unless your business genuinely fits.

You may also come across references to **Section 12J**, a tax incentive that encouraged investment in small businesses through venture capital companies. It closed to new investment on 30 June 2021, so it is no longer a source of new funding, although some older funds still exist.

Other equity sources include **friends and family** (often the first outside money, and the most emotionally risky), **strategic investors** such as a larger company in your industry, and **impact investors** who seek both financial return and measurable social or environmental benefit.`,
            },
            {
              type: "table",
              caption: "What equity investors typically assess",
              headers: ["Question", "What they look for"],
              rows: [
                ["Can this become big?", "A large market and a model that can scale without costs growing at the same rate"],
                ["Why this team?", "Founders with relevant skills, commitment and the ability to execute and hire"],
                ["Is there proof?", "Traction: paying customers, growth rates, repeat purchases, contracts"],
                ["How will we make money?", "A credible path to an exit, such as a sale to a larger company, within a reasonable period"],
                ["What are the terms?", "Valuation, rights and protections that reflect the risk they are taking"],
              ],
            },
            {
              type: "scenario",
              title: "Pitching to the wrong investor",
              situation: `Ravi suggests pitching Nandi's Kitchen to a Cape Town VC fund that invests in "high-growth consumer businesses". The fund's website says it looks for companies that can grow revenue at least five times in four years and expand across Africa.`,
              question: "What is the most realistic assessment?",
              options: [
                {
                  text: "Pitch anyway; the worst they can say is no.",
                  quality: "ok",
                  feedback:
                    "It is true that a no costs little, but preparing a VC pitch takes time and a misfit pitch rarely succeeds. Nandi's Kitchen's growth plan, though solid, is not the multi-country, five-times growth story this fund describes. Time may be better spent on funders whose mandate fits.",
                },
                {
                  text: "Recognise that the fund's criteria do not match a profitable regional food manufacturer with a steady growth plan, and focus on funders whose mandate fits.",
                  quality: "best",
                  feedback:
                    "Reading a fund's stated mandate and being honest about fit is a sign of a mature founder. Nandi's Kitchen is a good business that is better matched to asset finance, development finance, supplier development or an angel who knows the food industry.",
                },
                {
                  text: "Rewrite the plan to promise five times growth and expansion into Africa, to fit the fund's criteria.",
                  quality: "poor",
                  feedback:
                    "Inventing a growth story to fit a funder's mandate damages credibility when the numbers are tested, and if the money arrives, the founders are bound to targets they never believed in. Misrepresentation to investors can also have legal consequences.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Equity investors buy part of your company and make their return through dividends or selling their shares later.",
                "Angels invest their own money, often early and in industries they know; VC funds invest others' money and need a few very large winners.",
                "Most good small businesses are not VC businesses, and that is fine.",
                "Section 12J closed to new investment on 30 June 2021.",
                "Read each investor's stated mandate and approach only those your business genuinely fits.",
              ],
            },
          ],
        },
        {
          id: "m3-cost-of-equity",
          title: "What equity really costs you",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `An angel investor, Mr Govender, a retired food-industry executive, offers Nandi's Kitchen **R1.8 million for 30%** of the company. To see what that means, you need two simple ideas.

**Post-money valuation** is what the investor's offer implies the whole company is worth after the money goes in. If R1.8 million buys 30%, the company is valued at R1.8 million ÷ 30% = **R6 million** after the investment. **Pre-money valuation** is that figure minus the new money: R6 million less R1.8 million = **R4.2 million**. In effect, Mr Govender is saying the business as it stands today is worth R4.2 million.

Issuing new shares to an investor **dilutes** the existing owners: they own a smaller percentage of a company that now has more cash.`,
            },
            {
              type: "table",
              caption: "Nandi's Kitchen ownership before and after Mr Govender's offer",
              headers: ["Shareholder", "Before", "After"],
              rows: [
                ["Nandi Khumalo", "60%", "42% (60% × 70%)"],
                ["Ravi Pillay", "40%", "28% (40% × 70%)"],
                ["Mr Govender", "0%", "30%"],
                ["Total", "100%", "100%"],
              ],
            },
            {
              type: "text",
              md: `Now compare the long-term cost with debt. Suppose the contract works and, seven years from now, Nandi's Kitchen is sold for **R30 million**. Mr Govender's 30% would be worth **R9 million**, five times his R1.8 million. That is his reward for taking the risk that the business might fail.

Compare that with financing the R1.2 million equipment through illustrative asset finance at 14% over five years. The monthly instalment would be about R27 922, and the total finance cost about **R475 000**. The working capital could come from supplier development finance or invoice finance, with their own costs. Even adding generous costs for these, debt would be far cheaper than R9 million **if the business succeeds**. If the business struggles, though, the debt must still be repaid, while Mr Govender shares in the loss.

That is the real trade-off: **debt is cheaper when things go well; equity is safer when things go badly.**`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Illustrative figures only",
              md: `The interest rate, sale price and valuation in this lesson are illustrative, chosen to show the method. Actual rates depend on the prime rate at the time, your credit profile and the lender. Ask every lender for a full written quote showing the rate, all fees and the total amount repayable.`,
            },
            {
              type: "text",
              md: `**What equity investors bring besides money.** A good investor can be worth more than their cheque: industry experience, a network of buyers and suppliers, discipline in reporting, help with the next round of funding. Mr Govender knows retail buyers personally and has run a food factory. That has real value. But it is worth asking whether you could get similar advice through a paid mentor, an advisory board, or a supplier development programme, without giving away 30%.

**Other terms matter as much as the percentage.** Investors usually want rights such as a board seat, approval over major decisions, information rights and protections if new shares are issued later. The course **Valuation & Exit Basics** covers term sheets, cap tables and dilution across several rounds in depth.`,
            },
            {
              type: "scenario",
              title: "Negotiating with Mr Govender",
              situation: `Nandi and Ravi like Mr Govender and value his experience, but 30% feels like a lot. They have also had a positive first conversation with an equipment finance house about the freezer, and the retailer's supplier development team is considering a working capital loan.`,
              question: "Which approach best balances cost, risk and the value Mr Govender brings?",
              options: [
                {
                  text: "Accept 30% for R1.8 million now to keep things simple.",
                  quality: "ok",
                  feedback:
                    "Simplicity has value, and some founders rightly prioritise a strong partner over the cheapest money. But Nandi's Kitchen has credible debt options for most of the need. Taking equity for the full amount may cost far more than necessary if the business succeeds.",
                },
                {
                  text: "Propose a smaller equity investment, for example covering the launch costs and a cash buffer, with the equipment and working capital funded by asset finance and supplier finance.",
                  quality: "best",
                  feedback:
                    "This matches each part of the need to a suitable source. The equipment can secure its own finance; the working capital is backed by a contract. Equity then funds only the riskier, unsecured part, so the founders give away far less ownership while still gaining Mr Govender's expertise. He may or may not accept, but it is a well-reasoned proposal.",
                },
                {
                  text: "Ask Mr Govender to lend the money as a loan with no interest instead.",
                  quality: "poor",
                  feedback:
                    "An investor offering equity is pricing the risk and potential upside; asking him to take all the risk for no return is unlikely to succeed and may damage the relationship. A loan from him is possible, but it would need terms that make sense for both sides.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fund-equity-comfort",
              prompt: "How much of your business would you be comfortable giving away, and for what? Write down what an investor would need to bring, besides money, for you to say yes.",
            },
            {
              type: "takeaways",
              items: [
                "Post-money valuation = investment ÷ percentage bought; pre-money = post-money minus the investment.",
                "New shares dilute existing owners: each founder's percentage falls in proportion.",
                "Debt is usually cheaper when the business succeeds; equity is safer when it struggles.",
                "Consider funding only the riskiest part of a need with equity.",
                "Value what an investor brings beyond money, and read the other terms, not only the percentage.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "An investor offers R500 000 for 20% of a business. What are the implied post-money and pre-money valuations?",
          options: [
            "Post-money R2 million; pre-money R2.5 million",
            "Post-money R1 million; pre-money R500 000",
            "Post-money R2.5 million; pre-money R2.5 million",
            "Post-money R2.5 million; pre-money R2 million",
          ],
          correctIndex: 3,
          explanation:
            "Post-money = R500 000 ÷ 20% = R2.5 million. Pre-money = R2.5 million minus the R500 000 invested = R2 million.",
        },
        {
          id: "m3-q2",
          prompt: "Two founders own 50% each. An investor buys 25% through new shares. What does each founder own afterwards?",
          options: ["50% each", "37.5% each", "25% each", "40% each"],
          correctIndex: 1,
          explanation:
            "The founders together keep 75%. Each had half, so each now owns 50% × 75% = 37.5%.",
        },
        {
          id: "m3-q3",
          prompt: "A profitable plumbing business with steady 10% annual growth in one city wants funding for two new vans. Which statement is most realistic?",
          options: [
            "A venture capital fund is the natural first stop",
            "Equity crowdfunding is the only option",
            "The business is unlikely to fit typical venture capital criteria; vehicle or asset finance is a closer match for vans",
            "It should rewrite its plan to show national expansion to attract VC",
          ],
          correctIndex: 2,
          explanation:
            "VC funds seek businesses that could grow very large quickly. Vans are long-lived assets with resale value, which suits vehicle or asset finance.",
        },
        {
          id: "m3-q4",
          prompt: "Under what circumstances does equity tend to be the safer choice than debt for the founders?",
          options: [
            "When the business struggles, because there is no fixed repayment and the investor shares the downside",
            "When the business grows very fast, because investors take less",
            "Always, because equity has no cost",
            "When interest rates are low",
          ],
          correctIndex: 0,
          explanation:
            "Debt must be repaid regardless of performance; equity investors share losses. That safety comes at the price of sharing the upside if the business succeeds.",
        },
      ],
    },

    // MODULE 4
    {
      id: "m4-debt-and-islamic-finance",
      title: "Debt Finance and Shariah-compliant Alternatives",
      summary:
        "Debt is the most common source of outside funding for established small businesses. This module explains bank loans, overdrafts, asset finance and invoice finance neutrally, shows how to calculate their true cost, and explains Shariah-compliant finance as an alternative available in South Africa.",
      lessons: [
        {
          id: "m4-loans-overdrafts-asset-finance",
          title: "Bank loans, overdrafts and asset finance",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Debt means borrowing money and repaying it, with a cost, on agreed terms. Lenders do not share in your upside, so they focus on one question: **how likely is it that we will be repaid, and what can we recover if we are not?** That explains almost every feature of business debt.`,
            },
            {
              type: "table",
              caption: "Common types of business debt",
              headers: ["Type", "How it works", "Typically used for", "Watch for"],
              rows: [
                ["Term loan", "A lump sum repaid in instalments over an agreed period, usually at an interest rate linked to prime", "Expansion, refurbishment, buying a business", "Security and personal guarantees; early settlement terms"],
                ["Overdraft", "A limit on your current account; you pay interest only on what you use", "Short-term swings in working capital", "It can be reduced or withdrawn; becoming permanently overdrawn is a warning sign"],
                ["Revolving credit facility", "A limit you can draw, repay and draw again", "Recurring working capital needs", "Commitment and facility fees even when unused"],
                ["Asset finance (instalment sale or lease)", "The lender pays for an asset; you repay over time; the asset is security", "Vehicles, equipment, machinery", "Balloon payments, insurance requirements, total amount repayable"],
                ["Invoice finance (factoring or discounting)", "A financier advances a percentage of your unpaid invoices", "Working capital tied up in customer debts", "Fees that look small but are expensive annualised; customer notification"],
              ],
            },
            {
              type: "text",
              md: `**Security and guarantees.** Many small-business loans need security: an asset the lender can claim, such as equipment, property or debtors. Banks also commonly ask owners for **personal suretyship**, a promise that you will repay personally if the company cannot. This means the protection of trading through a company can largely disappear for that debt. Read any suretyship carefully, understand which debts it covers (some cover all present and future debts to that lender), and take advice before signing.

**Consumer protection may not apply.** The National Credit Act protects borrowers in many ways, but it does not apply to credit agreements with a company or other juristic person whose asset value or annual turnover is R1 million or more (the threshold set at the time of writing, 2026), and some larger agreements with smaller companies also fall outside it. Nandi's Kitchen, with revenue of R6.4 million, would be outside the Act's protections. Business borrowers therefore need to read terms more carefully, not less.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "General education, not legal or financial advice",
              md: `This module explains how finance products generally work. It is not legal, tax or financial advice, and it recommends no product or provider. Before you sign a credit agreement or suretyship, consider getting advice from an attorney or a qualified financial adviser who understands your situation.`,
            },
            {
              type: "text",
              md: `**Working out the true cost.** Lenders quote rates in different ways. To compare offers, always ask for the **total amount repayable** and add every fee: initiation fees, monthly service fees, credit life or insurance requirements, and any balloon payment at the end.

For Nandi's Kitchen's equipment, an illustrative asset finance quote might look like this:`,
            },
            {
              type: "table",
              caption: "Illustrative asset finance for the R1.2 million freezer and packing line",
              headers: ["Item", "Amount"],
              rows: [
                ["Amount financed", "R1 200 000"],
                ["Illustrative interest rate", "14% a year, fixed"],
                ["Term", "60 months"],
                ["Monthly instalment", "R27 922"],
                ["Total repaid over 5 years", "R1 675 314"],
                ["Total finance cost", "R475 314"],
              ],
            },
            {
              type: "text",
              md: `Ravi checks affordability. The instalments total about R335 000 a year (R27 922 × 12). The contract is expected to add about R888 000 a year of operating profit. That leaves room, but Ravi also tests a bad case: what if the retailer orders only half the expected volume? Extra operating profit would fall sharply, and the instalment would still be due every month. A lender will run the same test, so it is better that Ravi has run it first. See **Cash Flow Survival** for building a cash flow forecast with scenarios.

**Balloon payments.** Some asset finance quotes reduce the monthly instalment by leaving a large lump sum, a "balloon", due at the end. The instalment looks cheaper, but you pay more interest overall and must find, or refinance, the balloon when it falls due. Always compare the total amount repayable.`,
            },
            {
              type: "scenario",
              title: "The suretyship clause",
              situation: `A bank approves a R600 000 working capital loan for Nandi's Kitchen. The documents include a personal suretyship for Nandi and Ravi covering "all amounts the company owes the bank, now or in future, of whatever nature". Nandi's house is in her own name.`,
              question: "What is the wisest response?",
              options: [
                {
                  text: "Sign quickly; suretyships are standard and never enforced.",
                  quality: "poor",
                  feedback:
                    "Suretyships are standard, but they are enforced when companies default. An unlimited suretyship covering all future debts could put Nandi's house at risk for borrowing she has not yet imagined.",
                },
                {
                  text: "Ask whether the suretyship can be limited to this facility and a maximum amount, and have an attorney explain the full implications before signing.",
                  quality: "best",
                  feedback:
                    "Many lenders will discuss the scope of a suretyship, especially for a business with a good record. Understanding and, where possible, limiting personal exposure is prudent. Independent legal advice ensures Nandi and Ravi know exactly what they are agreeing to.",
                },
                {
                  text: "Refuse to sign any suretyship and walk away from the loan.",
                  quality: "ok",
                  feedback:
                    "Refusing protects personal assets, and for some founders it is the right decision. But it may close off finance that the business needs. Negotiating the scope first is usually a better starting point than an outright refusal.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Lenders care about repayment and recovery, which drives security, guarantees and covenants.",
                "Term loans, overdrafts, revolving credit, asset finance and invoice finance suit different needs.",
                "Personal suretyships can expose your personal assets; read the scope and take advice.",
                "The National Credit Act does not protect larger business borrowers, so read terms closely.",
                "Compare offers on the total amount repayable, including all fees and any balloon.",
              ],
            },
          ],
        },
        {
          id: "m4-invoice-finance-true-cost",
          title: "Invoice finance and the true cost of short-term money",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Short-term finance often hides its cost behind small-looking percentages. A fee of "1.5%" sounds cheap until you realise it is charged per month, or for a few weeks of use. The skill you need is to **annualise** the cost so you can compare it with other options.

**Invoice finance** lets you borrow against invoices you have already issued to creditworthy customers. A financier advances a percentage of the invoice value, often around 70% to 90%, and you receive the balance, less fees, when the customer pays. In **factoring**, the financier usually manages collection and your customer knows; in **invoice discounting**, you keep collecting and the arrangement may be confidential.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Annualising an illustrative invoice finance offer",
              md: `Nandi's Kitchen invoices the retailer R300 000 for a month's deliveries, payable in 60 days. An invoice financier offers (illustrative terms):

- Advance of **80%**: R240 000 now
- Discount charge of **1.5% a month** on the amount advanced: R3 600 a month × 2 months = **R7 200**
- Admin fee of **0.5%** of the invoice: **R1 500**

Total cost: **R8 700** to use R240 000 for two months. That is 3.6% for two months (R8 700 ÷ R240 000), or roughly **21.75% a year** in simple terms (3.6% × 6 two-month periods, rounded). The headline "1.5%" was misleading by itself.`,
            },
            {
              type: "text",
              md: `Is 21.75% a year good or bad? It depends on the alternatives and on what the money earns. Here, the contract's gross margin is 38%, and without the finance Nandi's Kitchen could not take the contract at all. Invoice finance might therefore be worthwhile even at that cost, especially because it grows automatically with sales and does not need property as security. But if a supplier development loan at a much lower rate or shorter payment terms from the retailer are available, they would be cheaper.

The same annualising method exposes very expensive products. Consider a **merchant cash advance**, where a provider advances cash and takes a fixed share of daily card sales until a set amount is repaid.`,
            },
            {
              type: "table",
              caption: "Illustrative merchant cash advance: what the numbers really mean",
              headers: ["Item", "Amount"],
              rows: [
                ["Cash advanced", "R100 000"],
                ["Total to be repaid from card sales", "R135 000"],
                ["Expected repayment period", "About 6 months"],
                ["Cost", "R35 000"],
                ["Average amount outstanding (roughly half, as it is repaid evenly)", "About R50 000"],
                ["Rough annual cost: R35 000 on about R50 000 for half a year", "About 140% a year"],
              ],
            },
            {
              type: "text",
              md: `Products like this are legal and can be useful in a genuine emergency for a business with strong card sales and high margins, but their true cost is often many times that of a bank loan. The advertised "factor rate" (here 1.35) hides this. Always convert the deal into a rough annual percentage and compare.

**A quick annualising method.** For any short-term deal:
1. Add up every rand of cost (interest, fees, discounts).
2. Divide by the amount you actually receive and use.
3. Multiply by the number of such periods in a year (12 for a monthly cost, 6 for a two-month cost, and so on).
4. If you repay in instalments, remember you have less money on average than the full amount, so the true rate is higher than a simple calculation suggests.`,
            },
            {
              type: "scenario",
              title: "Two quick-cash offers",
              situation: `A coffee-shop owner in Bloemfontein, Pieter, needs R80 000 to replace a broken espresso machine before the busy season. Offer A: an online lender will advance R80 000, repaid as R96 000 from daily card sales over about four months. Offer B: an equipment supplier's finance partner offers to finance a new machine over 36 months at an instalment he can afford, with the machine as security, but approval takes ten days.`,
              question: "What is the most sound analysis?",
              options: [
                {
                  text: "Offer A, because it is faster and there is no security required.",
                  quality: "poor",
                  feedback:
                    "Speed is valuable, but R16 000 to use an average of about R40 000 for a third of a year is roughly 120% a year in simple terms. For a long-lived asset, that is a very expensive mismatch. Pieter should first check whether he can bridge ten days another way.",
                },
                {
                  text: "Offer B is likely far cheaper and better matched to a long-lived machine; Pieter should see whether he can manage ten days, for example by renting a machine or borrowing one temporarily.",
                  quality: "best",
                  feedback:
                    "Annualising shows Offer A's true cost. Equipment finance matches the life of the asset. A short, cheap workaround for ten days, such as renting a machine, solves the timing problem without paying a premium for months.",
                },
                {
                  text: "Take both, to be safe, and repay Offer A when Offer B comes through.",
                  quality: "ok",
                  feedback:
                    "This could work if Offer A can be settled early without heavy penalties, but many cash advances charge the full fixed amount regardless of how quickly you repay. Check the early settlement terms first, or find a cheaper bridge.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Small-looking percentages on short-term finance can hide high annual costs; always annualise.",
                "Invoice finance advances a share of unpaid invoices and grows with sales; compare its annualised cost with alternatives.",
                "Merchant cash advances and similar products can cost many times a bank loan.",
                "Add all costs, divide by the money you actually use, and scale to a year.",
              ],
            },
          ],
        },
        {
          id: "m4-shariah-compliant-finance",
          title: "Shariah-compliant (Islamic) finance",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Shariah-compliant finance, often called Islamic finance, follows principles drawn from Islamic law. Its central features are that it does not charge or pay interest, it ties finance to real assets or real business activity, and it shares risk between the financier and the client rather than placing all the risk on the borrower. It also avoids financing businesses in prohibited sectors and transactions with excessive uncertainty.

In South Africa, several banks offer Shariah-compliant business banking, including business accounts and finance for working capital, equipment, vehicles and property. These products are available to customers of any faith. Some business owners choose them for religious reasons; others because they prefer the structure, the transparency of a fixed agreed price, or the risk-sharing approach. Like every other option in this course, they are one alternative among several, to be compared on their merits.`,
            },
            {
              type: "framework",
              title: "Common Shariah-compliant structures",
              intro: "The names come from Arabic. Banks may use slightly different terms and combinations.",
              steps: [
                { name: "Murabaha (cost-plus sale)", description: "The financier buys an asset you need and sells it to you at its cost plus a disclosed, agreed profit markup. You pay the agreed price in instalments. The total price is fixed at the start, so it does not rise if rates change." },
                { name: "Ijarah (leasing)", description: "The financier buys and owns the asset and leases it to you for a rental. Ownership may pass to you at the end, depending on the agreement. The financier carries ownership-related risks during the lease." },
                { name: "Musharakah (partnership)", description: "The financier and the business both contribute capital to a venture or asset and share profits in agreed ratios, while losses are shared in proportion to capital. In a diminishing musharakah, the business gradually buys out the financier's share over time, often used for property or equipment." },
                { name: "Mudarabah (profit-sharing investment)", description: "One party provides capital and the other provides expertise and management. Profits are shared in an agreed ratio; financial losses are borne by the capital provider, unless caused by the manager's negligence." },
                { name: "Wakalah (agency)", description: "One party acts as agent for the other, for example investing funds on the client's behalf for an agreed fee. Often used for deposits and investment products." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "How Nandi's Kitchen's equipment could be structured",
              md: `Ravi asks a bank's Shariah-compliant finance team how the R1.2 million freezer and packing line could be funded. In a **murabaha** structure, the bank would buy the equipment from the supplier and sell it to Nandi's Kitchen for the cost plus an agreed profit amount, payable over, say, five years. In an **ijarah** structure, the bank would own the equipment and lease it to the business, with ownership transferring at the end.

Either way, Ravi applies the same discipline he used for conventional finance: he asks for the **total amount payable**, all fees, what happens if a payment is late, who insures the equipment, and what happens if the business wants to settle early. He then compares the total cost, the risk and the fit with the other offers.`,
            },
            {
              type: "text",
              md: `**Points to understand before choosing.**

- **The cost is still real.** A profit markup or rental is the financier's return, just as interest is a lender's. Compare total amounts payable, not labels.
- **Late payment works differently.** Because interest cannot be charged, late payment charges in Shariah-compliant agreements are often structured to be donated to charity rather than kept as income by the financier. Ask how your agreement handles it.
- **Governance.** Shariah-compliant banks typically have a Shariah supervisory board of scholars who approve products. If compliance matters to you, ask which body certifies the product.
- **Availability and fit.** The range of products, approval criteria and pricing differs between banks. As with any finance, the business must meet the bank's credit criteria.`,
            },
            {
              type: "scenario",
              title: "Comparing like with like",
              situation: `Nandi's Kitchen now has two quotes for the equipment. A conventional asset finance quote at a variable rate linked to prime. A murabaha quote with a fixed total selling price payable over 60 months. Ravi's cousin says: "The murabaha one is obviously cheaper because there's no interest."`,
              question: "How should Ravi compare the two?",
              options: [
                {
                  text: "Choose the murabaha quote, since no interest means it must cost less.",
                  quality: "poor",
                  feedback:
                    "The absence of interest does not mean the absence of cost: the profit markup is the financier's return. The only fair comparison is the total amount payable, the fees and the terms, side by side.",
                },
                {
                  text: "Choose the conventional quote, since banks always price Islamic products higher.",
                  quality: "poor",
                  feedback:
                    "That is an assumption, not an analysis. Pricing varies between banks and over time. Ravi should compare the actual quotes rather than rely on generalisations either way.",
                },
                {
                  text: "Compare total amounts payable, all fees, how each would change if interest rates moved, late-payment and early-settlement terms, and insurance requirements.",
                  quality: "best",
                  feedback:
                    "This is a neutral, complete comparison. A fixed total price provides certainty if rates rise; a variable-rate loan could become cheaper or more expensive. Ravi can then weigh cost, risk and the founders' own preferences.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Shariah-compliant finance avoids interest, links finance to real assets or activity, and shares risk.",
                "Common structures include murabaha (cost-plus sale), ijarah (lease), musharakah (partnership) and mudarabah (profit-sharing).",
                "Several South African banks offer Shariah-compliant business banking, open to customers of any faith.",
                "Compare total amounts payable and terms, not labels.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "A financier advances R100 000 against an invoice for one month and charges R2 500 in total fees. Roughly what is the simple annual cost?",
          options: ["About 30% a year", "About 2.5% a year", "About 12% a year", "About 250% a year"],
          correctIndex: 0,
          explanation:
            "R2 500 ÷ R100 000 = 2.5% for one month. Multiplied by 12 months, that is about 30% a year in simple terms.",
        },
        {
          id: "m4-q2",
          prompt: "Two asset finance quotes for the same vehicle show monthly instalments of R9 000 and R7 200. The cheaper instalment includes a R120 000 balloon payment at the end. What should the owner compare?",
          options: [
            "Only the monthly instalments, since that is what affects cash flow",
            "Only the interest rates quoted",
            "The total amount repayable for each, including the balloon, and whether the business can fund the balloon when it falls due",
            "Which lender has the better advertising",
          ],
          correctIndex: 2,
          explanation:
            "Balloons lower instalments but usually increase total cost and create a large future obligation. The total amount repayable and the ability to pay the balloon are what matter.",
        },
        {
          id: "m4-q3",
          prompt: "In a murabaha arrangement for a delivery van, what happens?",
          options: [
            "The bank lends money at a variable interest rate",
            "The bank buys the van and sells it to the business at cost plus an agreed profit, paid in instalments",
            "The bank becomes a permanent shareholder in the business",
            "The business pays nothing until the van is sold",
          ],
          correctIndex: 1,
          explanation:
            "Murabaha is a cost-plus sale. The total price, including the disclosed profit, is agreed at the start and paid over time.",
        },
        {
          id: "m4-q4",
          prompt: "A company with annual turnover of R4 million signs a business loan. Why should the owners read the terms especially carefully?",
          options: [
            "Because business loans are never enforced",
            "Because interest rates are always fixed",
            "Because the bank cannot ask for security",
            "Because the National Credit Act does not apply to juristic persons with turnover or assets at or above the threshold, so many consumer protections are absent",
          ],
          correctIndex: 3,
          explanation:
            "At the time of writing the threshold is R1 million in asset value or annual turnover. Above it, the company relies on the contract terms rather than the Act's protections.",
        },
      ],
    },

    // MODULE 5
    {
      id: "m5-getting-funded-safely",
      title: "Getting Funded, and Staying Safe",
      summary:
        "Funders of every kind assess a similar set of things. This module shows you how to see your business from the funder's side, assemble a funding pack that earns a serious hearing, and avoid predatory lenders and scams.",
      lessons: [
        {
          id: "m5-what-funders-assess-and-the-pack",
          title: "What funders assess, and building your funding pack",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `A bank credit analyst, a development funder's investment officer, a supplier development manager and an angel investor have different goals, but they all try to answer the same underlying questions. If your funding pack answers them before they are asked, you stand out from most applicants.`,
            },
            {
              type: "framework",
              title: "The four things every funder assesses",
              steps: [
                { name: "The team", description: "Who runs the business, what relevant experience they have, how committed they are (including their own money at risk), and whether they are honest and organised. Many funders say they back people first." },
                { name: "Traction", description: "Evidence that customers want what you sell: revenue history, growth, repeat customers, signed contracts, purchase orders, letters of intent. A signed contract is worth more than any forecast." },
                { name: "The numbers", description: "Historical financial statements, management accounts, a cash flow forecast, and how the money will be repaid or how investors will earn a return. Clean, reconciled books signal a well-run business." },
                { name: "Use of funds", description: "Exactly what the money will be spent on, in rands, with quotes, and what it will produce. Vague requests are the most common reason for rejection." },
              ],
            },
            {
              type: "text",
              md: `Lenders add a further lens, often summarised as the **five Cs of credit**: **character** (track record and honesty, including your credit record), **capacity** (cash flow to repay), **capital** (how much of your own money is in the business), **collateral** (security available) and **conditions** (the purpose, the industry and the economy). Equity investors add questions about market size, scalability and exit.`,
            },
            {
              type: "table",
              caption: "The core funding pack",
              headers: ["Document", "What it shows", "Nandi's Kitchen's version"],
              rows: [
                ["One-page summary", "The ask, the purpose and why it will work, on a single page", "R1.8 million to deliver a signed R3.6 million a year retail contract"],
                ["Business plan or profile", "The business, market, team and strategy", "A 12-page plan; see A Business Plan That Gets Read"],
                ["Financial statements", "Two to three years of history", "Annual financial statements to February 2025 and 2026"],
                ["Management accounts", "Recent months, showing current performance", "Monthly accounts to the latest month-end"],
                ["Cash flow forecast", "Monthly for at least 12 months, with and without the funding, plus a downside case", "Base case and a half-volume case"],
                ["Use of funds schedule", "Every rand, with quotes", "Freezer and line quotes, packaging and listing costs"],
                ["Evidence of traction", "Contracts, purchase orders, customer list, testimonials", "Signed retailer contract and existing canteen agreements"],
                ["Compliance documents", "CIPC registration, tax compliance status, B-BBEE certificate or affidavit, bank statements", "All current and ready to send"],
                ["Founders' details", "CVs, ID, and sometimes personal financial statements", "Both founders"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Answer the downside question before it is asked",
              md: `The single most persuasive page in Ravi's pack is the downside case: what happens if the retailer orders only half the expected volume for the first six months. It shows the business could still meet its finance repayments, though with little room to spare, and lists the actions the founders would take: pausing a planned hire and reducing launch spend. Funders trust founders who have thought about what could go wrong. See **Building a Financial Model** for scenario modelling.`,
            },
            {
              type: "text",
              md: `**Tailor the pack to the funder.** A bank wants repayment capacity and security up front. A development funder wants to see that you fit its mandate and what developmental impact you will have, such as jobs created. A supplier development programme wants to see that you can meet quality and delivery standards. An investor wants to understand the size of the opportunity and how they will exit. Keep a master pack and adjust the summary and emphasis for each.

**Be ready for questions about yourself.** Funders will check your personal and business credit records and tax compliance. If there is a problem, such as an old default, raise it yourself with an explanation and evidence of how it was resolved. Surprises discovered by the funder do far more damage than problems you disclose.`,
            },
            {
              type: "scenario",
              title: "The out-of-date accounts",
              situation: `A development funder asks Nandi's Kitchen for management accounts. Ravi has been so busy with the retailer launch that the books are four months behind, and the bank account has not been reconciled since then. He considers sending the annual statements and a forecast instead, and hoping they do not ask again.`,
              question: "What should Ravi do?",
              options: [
                {
                  text: "Send the annual statements and forecast and say nothing about the management accounts.",
                  quality: "poor",
                  feedback:
                    "The funder asked for current information for a reason: it wants to see how the business is doing now. Avoiding the request looks evasive and will almost certainly come up again, damaging trust.",
                },
                {
                  text: "Tell the funder the accounts are being brought up to date, give a firm date within two weeks, and get them done properly, with the bank reconciled.",
                  quality: "best",
                  feedback:
                    "Honesty plus a credible plan preserves trust, and up-to-date, reconciled books are something the business needs anyway. A short delay is far better than sending poor information. See Bookkeeping for Owners for keeping books current.",
                },
                {
                  text: "Put together rough management accounts from memory and bank statements tonight and send them.",
                  quality: "ok",
                  feedback:
                    "Responding quickly is good, but rushed, unreconciled figures may contain errors that later contradict the real accounts, which harms credibility more than a short, explained delay.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fund-pack-gaps",
              prompt: "Go through the core funding pack table. Which documents could you send a funder today? Which are missing or out of date, and by when could you have them ready?",
            },
            {
              type: "takeaways",
              items: [
                "Funders assess the team, traction, the numbers and the use of funds.",
                "Lenders also apply the five Cs: character, capacity, capital, collateral and conditions.",
                "A strong pack includes a one-page summary, plan, financials, forecast with a downside case, use of funds, evidence and compliance documents.",
                "Tailor the emphasis to each funder's priorities.",
                "Disclose problems yourself; surprises damage trust far more.",
              ],
            },
          ],
        },
        {
          id: "m5-red-flags-predatory-lenders",
          title: "Red flags, predatory lenders and scams",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Owners under cash pressure are targets. Some offers are outright scams; others are legal but structured to trap a business in debt it cannot escape. Learning to spot both protects not just your business but often your home and family.`,
            },
            {
              type: "table",
              caption: "Red flags in funding offers",
              headers: ["Red flag", "Why it matters"],
              rows: [
                ["An upfront fee before you receive the loan", "A common scam. The National Credit Regulator has warned that charging an upfront fee for a loan is unlawful under the National Credit Act. Legitimate fees are normally deducted from the loan or charged after approval in a written agreement."],
                ["\"Guaranteed approval\" or \"no credit checks\"", "Responsible lenders assess affordability. A promise of guaranteed money suggests a scam or a lender that profits from defaults."],
                ["Pressure to sign today", "Urgency is used to stop you reading the terms or comparing offers."],
                ["No written agreement, or blank spaces in the contract", "You cannot know or prove what you agreed to."],
                ["Holding your ID, bank card or PIN", "This is a hallmark of illegal lending and leaves you exposed to fraud and abuse."],
                ["Cost stated only as a \"factor\" or a flat fee, never as a rate or total", "Hides a very high annual cost."],
                ["Claims of inside contacts at a funder", "Suggests fraud or improper influence; no one can legitimately guarantee public funding."],
                ["Unsolicited offers by SMS, WhatsApp or social media using a real lender's name", "Scammers impersonate real, registered lenders."],
              ],
            },
            {
              type: "text",
              md: `**Check before you engage.** Credit providers must be registered with the **National Credit Regulator (NCR)**, and you can check a provider's registration on the NCR's website, ncr.org.za. Registration can lapse, so check at the time you apply. Be aware that scammers sometimes quote a real lender's registration number; contact the lender directly using details from its own official website, not those in the message.

For investment and crowdfunding platforms, check that they are properly authorised by the relevant financial regulator. For grant programmes, deal only with the funder directly through its official channels.

**Predatory does not always mean illegal.** Some legal products are structured so that a struggling business keeps refinancing, paying new fees each time, without ever reducing the debt. Signs include: rolling one short-term advance into another, repayments taken daily from your account before you can pay staff or suppliers, and total costs you cannot calculate. If you find yourself borrowing to repay borrowing, stop and get advice. That is a signal that the underlying business problem needs fixing.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Desperation is the most expensive negotiating position",
              md: `Most predatory deals are signed in a hurry, by owners who left funding too late. The best protection is timing: start funding conversations months before you need the money, build relationships with your bank and potential funders while things are going well, and keep a cash flow forecast that warns you early. See **Cash Flow Survival** for a 13-week cash forecast.`,
            },
            {
              type: "scenario",
              title: "The WhatsApp offer",
              situation: `While waiting for funding decisions, Nandi receives a WhatsApp message: "Business loan pre-approved R500 000, no paperwork, funds in 24 hours. Pay R4 500 insurance fee to release funds." The message uses the name and logo of a well-known registered lender.`,
              question: "What should Nandi do?",
              options: [
                {
                  text: "Pay the R4 500; it is a well-known lender, and the fee is small compared with R500 000.",
                  quality: "poor",
                  feedback:
                    "This has every sign of an advance-fee scam: unsolicited, \"pre-approved\" without an application, \"no paperwork\" and an upfront fee. Scammers routinely use real lenders' names and logos.",
                },
                {
                  text: "Ignore the message, do not pay anything, and if interested, contact the real lender through the contact details on its official website.",
                  quality: "best",
                  feedback:
                    "Going to the lender directly, through verified channels, is the safe approach. Nandi can also report the message to the lender and the NCR so others are warned.",
                },
                {
                  text: "Reply asking for their NCR registration number before paying.",
                  quality: "poor",
                  feedback:
                    "Checking registration is a good instinct, but this option still treats paying the fee as an option. Scammers routinely quote the real registration number of the lender they impersonate, so the check would pass and Nandi would pay. An upfront fee for a loan is itself the warning sign. Do not engage; contact the real lender through its official website.",
                },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "How Nandi's Kitchen funded the contract",
              md: `After three months of work, Nandi's Kitchen put together a mix that matched each part of the need. The equipment was financed over five years against the equipment itself. The retailer's supplier development programme provided faster payment terms for the first year, which shrank the working capital gap. A smaller amount of founder capital and the R165 000 released from better customer and supplier terms covered the launch costs. Mr Govender joined as a paid adviser rather than a shareholder.

That was the right mix for **this** business, with **these** offers and **these** founders' preferences. Another business, with different options and priorities, could reasonably choose differently. The method, not the answer, is what transfers.`,
            },
            {
              type: "takeaways",
              items: [
                "Upfront fees, guaranteed approval, pressure, no written contract and holding your ID or card are major red flags.",
                "Check credit provider registration on the NCR website, and contact lenders through their official channels.",
                "Predatory products can be legal; borrowing to repay borrowing is a warning sign.",
                "Start funding conversations early: desperation is the most expensive position.",
                "The right funding mix depends on the business, the offers and the owners; the method transfers, not the answer.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5-q1",
          prompt: "A small engineering firm is preparing to approach a development funder. Which piece of evidence will most strengthen its case for traction?",
          options: [
            "A detailed five-year forecast showing rapid growth",
            "A list of potential customers it hopes to approach",
            "Signed contracts and purchase orders from existing customers",
            "A professionally designed logo",
          ],
          correctIndex: 2,
          explanation:
            "Signed contracts and purchase orders are hard evidence that customers want and will pay for the product. Forecasts and prospect lists are useful but far weaker.",
        },
        {
          id: "m5-q2",
          prompt: "A lender's representative says your loan is approved but you must first pay an R3 000 'processing fee' into a personal bank account. What does this most likely indicate?",
          options: [
            "Standard practice for business loans",
            "A sign of a well-run, efficient lender",
            "A normal requirement for small businesses with good credit",
            "An advance-fee scam or unlawful practice; do not pay",
          ],
          correctIndex: 3,
          explanation:
            "The NCR has warned that upfront payments for loans are unlawful, and payment into a personal account is an additional warning sign. Legitimate fees are set out in a written agreement.",
        },
        {
          id: "m5-q3",
          prompt: "Why is a downside scenario in a funding pack persuasive to funders?",
          options: [
            "It shows the founders understand the risks and can still meet obligations, or know what they will do, if things go worse than planned",
            "It makes the request look smaller",
            "Funders are legally required to see one",
            "It replaces the need for historical financial statements",
          ],
          correctIndex: 0,
          explanation:
            "Funders know plans rarely go exactly as expected. A credible downside case shows realism and resilience, which builds trust.",
        },
        {
          id: "m5-q4",
          prompt: "A business owner notices she has taken a third cash advance to repay the second, which repaid the first. What is the most important conclusion?",
          options: [
            "She should find a provider with a lower factor rate and continue",
            "Borrowing to repay borrowing is a warning sign of an underlying business problem; she should stop and get advice",
            "This is normal for seasonal businesses",
            "She should switch to equity crowdfunding",
          ],
          correctIndex: 1,
          explanation:
            "Rolling one advance into another adds fees without reducing the debt. The cash shortfall has an underlying cause that needs to be fixed, and independent advice helps.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa-q1",
        prompt: "A bakery needs R400 000: R250 000 for a new oven, R100 000 to fund stock for a signed supermarket contract until the supermarket pays, and R50 000 for a marketing campaign. Which funding match is most coherent?",
        options: [
          "Equity for the whole R400 000",
          "Asset finance for the oven, contract-backed working capital finance or supplier terms for the stock, and own funds for the marketing",
          "A 30-day overdraft for the whole amount",
          "A merchant cash advance for the whole amount",
        ],
        correctIndex: 1,
        explanation:
          "Each part is matched to a suitable source: a long-lived asset to multi-year finance, contract-backed working capital to short-term finance tied to the contract, and uncertain marketing spend to money that does not need to be repaid on a schedule.",
      },
      {
        id: "fa-q2",
        prompt: "An investor offers R3 million for 25% of a company owned 70% by Sipho and 30% by Aisha. What is the post-money valuation, and what does Sipho own afterwards?",
        options: [
          "R9 million; 70%",
          "R12 million; 45%",
          "R15 million; 52.5%",
          "R12 million; 52.5%",
        ],
        correctIndex: 3,
        explanation:
          "Post-money = R3 million ÷ 25% = R12 million. The founders keep 75% between them, so Sipho owns 70% × 75% = 52.5%.",
      },
      {
        id: "fa-q3",
        prompt: "An invoice financier advances R200 000 for 45 days and charges R6 000 in total. Roughly what is the simple annual cost?",
        options: ["About 24% a year", "About 3% a year", "About 6% a year", "About 48% a year"],
        correctIndex: 0,
        explanation:
          "R6 000 ÷ R200 000 = 3% for 45 days. There are about eight 45-day periods in a year, so roughly 24% a year in simple terms.",
      },
      {
        id: "fa-q4",
        prompt: "A manufacturer of school furniture, 100% black-owned and trading for four years, wants development finance to expand its factory. Which pair of organisations would it be most sensible to check first?",
        options: [
          "The Technology Innovation Agency and a donation crowdfunding site",
          "A venture capital fund and an angel network focused on software",
          "SEDFA and the National Empowerment Fund, checking their current criteria on their official sites",
          "A merchant cash advance provider and a payday lender",
        ],
        correctIndex: 2,
        explanation:
          "SEDFA lends to small enterprises, and the NEF funds black-owned and black-empowered businesses. Both fit an established, black-owned manufacturer seeking expansion finance. The dtic's manufacturing incentives may also be worth checking.",
      },
      {
        id: "fa-q5",
        prompt: "Which statement about grants and support programmes is most accurate?",
        options: [
          "A good consultant can guarantee approval for an upfront fee",
          "Grants are free of any conditions",
          "Programme criteria rarely change",
          "Grants are usually targeted at specific purposes, often cover only part of a cost, and must be checked on the funder's official site",
        ],
        correctIndex: 3,
        explanation:
          "Grants are narrow, competitive and often cost-sharing, with conditions on use and reporting. Programmes change, and nobody can legitimately guarantee approval.",
      },
      {
        id: "fa-q6",
        prompt: "A founder is offered R2 million of equity for 40% of her business, or a R2 million loan she can comfortably afford from current cash flow. She expects the business to be worth about R20 million in six years. Ignoring other factors, what is the main trade-off?",
        options: [
          "If the business succeeds, the 40% stake could be worth about R8 million, far more than the loan's cost; but the loan must be repaid even if the business struggles",
          "The equity is always cheaper because there are no repayments",
          "The loan is always riskier because of interest",
          "There is no meaningful difference between them",
        ],
        correctIndex: 0,
        explanation:
          "Equity's cost is a share of future value; debt's cost is fixed but carries repayment risk. Debt is cheaper if things go well, equity safer if things go badly.",
      },
      {
        id: "fa-q7",
        prompt: "A business owner is asked to sign a personal suretyship covering 'all present and future debts of the company to the bank'. What is the wisest step?",
        options: [
          "Sign it, as suretyships are never enforced",
          "Ask whether it can be limited to the specific facility and a maximum amount, and get an attorney to explain it before signing",
          "Ask a friend to sign instead",
          "Sign it, then transfer personal assets to a family member",
        ],
        correctIndex: 1,
        explanation:
          "Unlimited suretyships can expose personal assets to debts not yet incurred. Limiting the scope and understanding the implications through independent legal advice is prudent. Moving assets to avoid creditors can itself be unlawful.",
      },
      {
        id: "fa-q8",
        prompt: "In a diminishing musharakah used to fund a workshop building, what typically happens?",
        options: [
          "The bank lends at a variable interest rate secured by a bond",
          "The bank donates the building to the business",
          "The bank and business co-own the property, and the business gradually buys out the bank's share over time",
          "The business leases the building forever without ownership",
        ],
        correctIndex: 2,
        explanation:
          "Musharakah is a partnership structure. In the diminishing form, the business buys the financier's share in stages until it owns the asset outright.",
      },
      {
        id: "fa-q9",
        prompt: "An artisanal soap maker with a strong Instagram following wants R80 000 to launch a new product range. Which option most resembles low-risk pre-selling?",
        options: [
          "A venture capital round",
          "A rewards-based crowdfunding campaign where backers pay in advance for the new range",
          "A five-year term loan",
          "Invoice discounting",
        ],
        correctIndex: 1,
        explanation:
          "Rewards-based crowdfunding is essentially pre-selling: backers pay upfront for the product, which funds production and tests demand. It suits consumer products with an engaged audience.",
      },
      {
        id: "fa-q10",
        prompt: "A credit analyst asks about 'capacity' when assessing a loan application. What is she assessing?",
        options: [
          "The size of the business's premises",
          "How much of the owner's own money is invested",
          "The quality of the management team's CVs",
          "Whether the business generates enough cash flow to meet the repayments",
        ],
        correctIndex: 3,
        explanation:
          "Capacity is the ability to repay from cash flow. Capital is the owner's own investment; character is track record; collateral is security; conditions cover purpose and environment.",
      },
      {
        id: "fa-q11",
        prompt: "Which funding pack element is most likely to address a funder's doubts about the 'use of funds'?",
        options: [
          "A schedule showing every rand of the request, with supplier quotes and what each item will produce",
          "A summary of the founder's personal interests",
          "A long description of the industry's history",
          "A statement that the money will be used 'for growth'",
        ],
        correctIndex: 0,
        explanation:
          "Funders want to see exactly what the money buys and what it will produce. Vague purposes such as 'growth' are a common reason for rejection.",
      },
      {
        id: "fa-q12",
        prompt: "An owner receives an unsolicited SMS: 'Pre-approved R300 000 business loan, no credit check, pay R2 900 admin fee to release.' The SMS uses a real bank's name. What should the owner conclude and do?",
        options: [
          "It is probably genuine because it uses a real bank's name; pay the fee",
          "Pay the fee but ask for a receipt",
          "It has the hallmarks of an advance-fee scam; do not pay, and contact the bank only through its official website or branch",
          "Reply with business bank details so the funds can be paid in",
        ],
        correctIndex: 2,
        explanation:
          "Unsolicited, pre-approved, no credit check and an upfront fee are classic scam signals. Scammers impersonate real institutions, so verify only through official channels.",
      },
    ],
  },
};

export default course;
