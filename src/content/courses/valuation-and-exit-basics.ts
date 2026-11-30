import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (checked November 2026; the lead should re-check before publishing)
 * - CGT small business asset relief (Eighth Schedule, para 57): lifetime exclusion of up to
 *   R2.7 million on disposal of active business assets of a small business whose total assets do
 *   not exceed R15 million; assets held for at least 5 years. VERIFIED:
 *   https://www.sars.gov.za/types-of-tax/capital-gains-tax/exclusions-and-roll-overs/disposal-of-small-business-assets/
 *   Age condition (55 or older, or disposal due to ill health, infirmity, superannuation or death)
 *   and the 10% interest requirement for company shares: from secondary sources (TaxTim, Tax
 *   Faculty); SARS page fetched did not show the age condition. PARTLY UNVERIFIED.
 * - Section 12J venture capital incentive: not mentioned in this course.
 * - Valuation multiples (3x to 5x EBITDA for the case; 7.5x ARR for the start-up), discount rates
 *   (20% to 30%), sale prices and round sizes are ILLUSTRATIVE assumptions chosen to teach the
 *   method, NOT market data. The course says so in the text.
 * - Companies Act / MOI / shareholder agreement points (issuing shares needs board authority and
 *   must follow the MOI; pre-emptive rights may apply in private companies) are stated
 *   qualitatively only. UNVERIFIED against statute text; general principle.
 * - No rates, fees or filing dates stated otherwise.
 *
 * Running case 1: Aqua Pure Water Solutions (Pty) Ltd, a fictional Pretoria business that installs
 * and services water filtration systems for offices, restaurants and clinics. Owner Sipho Ndlovu
 * (100%), aged 57, thinking about an exit in three to five years. Year ended 30 June 2026:
 *   Revenue R14.0m: service contracts R6.3m (45%), installations R7.7m (55%)
 *   Largest customer (a restaurant group) R4.2m = 30% of revenue
 *   Reported EBITDA R2 100 000
 *   Normalisation: owner salary R480 000 vs market GM R900 000 => -R420 000
 *                  personal costs through the business  => +R120 000
 *                  one-off legal settlement             => +R200 000
 *   Normalised (maintainable) EBITDA R2 000 000
 *   Illustrative multiple 3x to 5x => enterprise value R6m to R10m
 *   Net debt: vehicle finance R900 000 less surplus cash R400 000 = R500 000
 *   Equity value R5.5m to R9.5m
 *   Net asset value (book, adjusted) R3.2m
 *   DCF: free cash flow R1.4m in year 1 growing 5% a year for 5 years, terminal growth 4%:
 *     at 25% discount rate EV = R6.83m (PV of years 1 to 5 R4.07m + PV of terminal value R2.76m)
 *     at 30% EV = R5.51m; at 20% EV = R8.99m
 *   Value plan (illustrative): EBITDA R2.3m, multiple 5x => EV R11.5m
 *
 * Running case 2: ShiftMate (Pty) Ltd, a fictional Johannesburg staff-scheduling app for restaurants.
 * Founders Thandeka Mahlangu 6 000 000 shares, Kabelo Mokoena 4 000 000 shares (10 000 000 total).
 *   Seed: angel invests R2m at R8m pre-money (R0.80 a share) => 2 500 000 new shares; total 12 500 000
 *     Thandeka 48%, Kabelo 32%, angel 20%; post-money R10m
 *   Series A: R10m at R30m pre-money, 10% option pool created in the pre-money:
 *     post-money R40m; total shares 19 230 770; Series A 4 807 693 (25%); pool 1 923 077 (10%)
 *     price R2.08 a share; Thandeka 31.2%, Kabelo 20.8%, angel 13.0%
 *     Thandeka's stake: R4.8m at seed price -> R12.48m at Series A price
 *   Sale at R30m after Series A (1x liquidation preference, R10m):
 *     no preference (pro rata): Thandeka 31.2% = R9.36m
 *     1x non-participating: Series A takes R10m; R20m to other 14 423 077 shares; Thandeka R8.32m
 *     1x participating: Series A R10m + 25% of R20m = R15m; Thandeka 31.2% of R20m = R6.24m
 *   Sale at R80m: non-participating Series A converts (25% = R20m > R10m); Thandeka R24.96m
 *   Vesting: 4 years, 1-year cliff; Kabelo leaves at 18 months: 1 500 000 vested, 2 500 000 unvested
 *   Full ratchet: down round at R1.56 => Series A reprices to R10m / R1.56 = 6 410 256 shares
 */

const course: CourseContent = {
  slug: "valuation-and-exit-basics",
  description: `Most owners only ask what their business is worth when someone else asks first: a buyer, an investor, a partner who wants out, or a bank. By then it is too late to change the answer. The things that drive value, such as how dependent the business is on you, how much revenue recurs, how concentrated your customers are and how clean your books are, take years to improve, not weeks.

**Valuation & Exit Basics** teaches you to think about value the way buyers and investors do. You will follow two fictional South African businesses: Aqua Pure Water Solutions, a profitable Pretoria service business whose owner is planning his exit, and ShiftMate, a Johannesburg software start-up raising investment. With them you will normalise earnings, apply earnings multiples, a plain-language discounted cash flow and asset-based methods, and see why each gives a different answer. You will build a cap table, follow dilution across funding rounds in rands, and decode term-sheet language such as liquidation preference, anti-dilution and vesting.

Finally, you will compare exit routes, from a trade sale or management buy-out to succession or closing well, and build a practical plan to prepare a business for sale. The course gives you the vocabulary and judgement to work confidently with advisers, not to replace them.`,
  outcomes: [
    "Explain why valuation matters long before a sale or investment, and distinguish enterprise value from equity value",
    "Normalise a small business's earnings and estimate a value range using earnings multiples, discounted cash flow, asset-based and revenue multiple methods",
    "Identify the factors that raise or lower value, including owner dependence, recurring revenue, customer concentration and clean books",
    "Build a simple cap table and calculate dilution across funding rounds, including the effect of an option pool",
    "Explain pre- and post-money valuation, liquidation preference, anti-dilution and vesting, and calculate their effect on what founders receive",
    "Compare exit routes and prepare a business for sale, including the role of advisers and the tax questions to raise",
  ],
  audience: [
    "Owners of established small and medium businesses who want to understand what their business is worth and how to grow its value",
    "Founders raising angel or venture investment who need to understand equity, dilution and term sheets",
    "Owners planning an exit, succession or partner buy-out in the next few years",
    "Advisers, managers and family members involved in a business transition who want to follow the numbers",
  ],
  modules: [
    // MODULE 1
    {
      id: "m1-why-value-matters",
      title: "Why Valuation Matters",
      summary:
        "Valuation is not only for the day you sell. This module explains why owners should understand value early, introduces the two running cases, and clears up the vocabulary: price versus value, and enterprise value versus equity value.",
      lessons: [
        {
          id: "m1-value-before-you-need-it",
          title: "Know your value before you need it",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Ask a room of small-business owners what their business is worth and you will hear three kinds of answers. Some name a figure based on what they have put in: "I've spent fifteen years and R3 million building this." Some name a figure they need: "I need R12 million to retire." And some simply say "no idea".

None of these is a valuation. A business is worth what a reasonably informed buyer would pay for the **future benefits** it will produce, mainly future cash, adjusted for how risky those benefits are. Your effort, your sacrifices and your retirement needs are real, but buyers do not pay for them.

Understanding value early matters for several practical reasons:

- **Exits take years to prepare.** The biggest value drivers, such as reducing dependence on the owner, can take two to five years to change.
- **Funding conversations require it.** Any equity investment implies a valuation. If you do not understand how it is calculated, you cannot negotiate it.
- **Partners and family need a fair basis.** Shareholder disputes, divorces, deaths and partner exits all require a value, often at short notice.
- **It sharpens management.** Value is a scorecard for the whole business: it rewards profit, but also predictability, systems and low risk.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "General education, not tax, legal or valuation advice",
              md: `This course explains general principles. It is not tax, legal, financial or valuation advice. A sale, share issue or restructuring has tax and legal consequences specific to your situation. Before acting, consult a registered tax practitioner, an attorney and, for a formal valuation, a qualified valuation professional or corporate finance adviser. All multiples, rates and prices in this course are illustrative, chosen to show the method, not to indicate what any real business is worth.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Sipho and Aqua Pure Water Solutions",
              md: `**Aqua Pure Water Solutions (Pty) Ltd** installs and services water filtration systems for offices, restaurants and clinics across Pretoria. Sipho Ndlovu founded it 16 years ago and owns 100%. He is 57 and would like to step back within three to five years.

In the year to 30 June 2026, Aqua Pure had **revenue of R14.0 million**: R6.3 million from monthly service contracts (45%) and R7.7 million from new installations (55%). Its largest customer, a restaurant group, accounts for R4.2 million, or 30% of revenue. The accounts show **EBITDA of R2.1 million**.

Sipho's golf partner told him that "businesses like yours sell for ten times profit". Sipho now has R21 million in his head. Over this course we will find out what a buyer is likely to see.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Thandeka, Kabelo and ShiftMate",
              md: `**ShiftMate (Pty) Ltd** is a Johannesburg start-up that sells a staff-scheduling app to restaurants on monthly subscriptions. Thandeka Mahlangu (a former restaurant manager) and Kabelo Mokoena (a software developer) founded it two years ago. Thandeka holds 6 000 000 shares and Kabelo 4 000 000.

ShiftMate is not yet profitable, but its subscription revenue is growing quickly, and an angel investor is interested. Its story will teach us equity, dilution and term sheets in Module 4.`,
            },
            {
              type: "scenario",
              title: "The golf-course multiple",
              situation: `Sipho tells his accountant: "I've heard businesses like mine sell for ten times profit, so Aqua Pure is worth about R21 million. I'll start talking to buyers next month." His accountant has seen the books and knows that much of the business runs through Sipho personally.`,
              question: "What is the most useful advice the accountant can give?",
              options: [
                {
                  text: "Agree; R21 million is a good starting point for negotiation.",
                  quality: "poor",
                  feedback:
                    "Anchoring on an unverified rule of thumb sets Sipho up for disappointment and may put off serious buyers. Multiples vary widely with size, risk and sector, and the earnings figure itself needs to be normalised first.",
                },
                {
                  text: "Suggest he first gets an informed estimate of value and an assessment of what drives it, and considers spending a couple of years improving those drivers before going to market.",
                  quality: "best",
                  feedback:
                    "This replaces a hopeful number with an informed one and turns the next few years into a value-building period. Sipho may discover his business is worth much less than R21 million today but could be worth considerably more after targeted improvements.",
                },
                {
                  text: "Tell him small businesses are basically worth their assets, so he should expect very little.",
                  quality: "ok",
                  feedback:
                    "Asset value is a useful floor, but a profitable business with recurring contracts is usually worth more than its assets. This is too pessimistic and skips a proper analysis.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A business is worth what an informed buyer would pay for its future benefits, adjusted for risk.",
                "Effort invested and money needed for retirement do not determine value.",
                "The biggest value drivers take years to change, so understand value early.",
                "Rules of thumb heard socially are not valuations.",
              ],
            },
          ],
        },
        {
          id: "m1-price-value-ev-equity",
          title: "Price, value, and enterprise versus equity value",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Three distinctions prevent most valuation confusion.

**Value is a range; price is a point.** A valuation produces a range of reasonable values. The price is what a particular buyer and seller agree on a particular day, and it depends on negotiation, how many buyers are interested, how urgently the seller needs to sell, and what the buyer can do with the business. A competitor who can cut duplicate costs may pay more than a financial buyer who cannot.

**Different buyers see different values.** A **financial buyer**, such as an individual or private equity fund, values the business on its own cash flows. A **strategic buyer**, such as a larger competitor or a company in an adjacent market, may also value **synergies**: cost savings, cross-selling or entry into a new area. Strategic buyers can sometimes pay more, but they rarely want to hand all the synergy value to the seller.

**Enterprise value is not the same as what the owner receives.**`,
            },
            {
              type: "framework",
              title: "From enterprise value to equity value",
              intro: "Most methods first value the operating business as a whole (enterprise value), then adjust to get to what the shareholders receive (equity value).",
              steps: [
                { name: "Enterprise value", description: "The value of the operating business, regardless of how it is financed. Earnings multiples and discounted cash flow usually produce enterprise value." },
                { name: "Less debt", description: "Loans, vehicle and asset finance, overdrafts and shareholder loans owed to outsiders are subtracted, because the buyer will have to repay or take them over." },
                { name: "Plus surplus cash", description: "Cash beyond what the business needs to operate day to day is added back, because the buyer receives it." },
                { name: "Adjust for working capital", description: "Deals usually assume a normal level of debtors, stock and creditors. If the seller has let working capital run down or build up, the price is adjusted." },
                { name: "Equity value", description: "What the shareholders receive for their shares, before tax and transaction costs." },
              ],
            },
            {
              type: "text",
              md: `Most small-business sales are agreed on a **"cash-free, debt-free"** basis: the buyer pays the enterprise value, the seller keeps any surplus cash and settles the debt, and the price is adjusted for a normal level of working capital.

For Aqua Pure, suppose a buyer agrees an enterprise value of **R8 million**. Aqua Pure owes **R900 000** in vehicle finance and holds **R400 000** of cash above its normal operating needs. Net debt is R900 000 less R400 000 = **R500 000**. Equity value is R8 million less R500 000 = **R7.5 million**. That, before tax and adviser fees, is what Sipho receives for his shares.`,
            },
            {
              type: "table",
              caption: "Aqua Pure: from enterprise value to equity value (illustrative)",
              headers: ["Line", "Amount"],
              rows: [
                ["Enterprise value agreed", "R8 000 000"],
                ["Less vehicle finance", "(R900 000)"],
                ["Plus surplus cash", "R400 000"],
                ["Equity value for Sipho's shares", "R7 500 000"],
              ],
            },
            {
              type: "scenario",
              title: "Two offers, two bases",
              situation: `Two potential buyers approach Sipho. Buyer A offers "R8.2 million for the business, debt-free and cash-free". Buyer B offers "R7.7 million for 100% of the shares, as is", taking over the debt and the cash. Aqua Pure has R900 000 of vehicle finance and R400 000 of surplus cash.`,
              question: "Which offer gives Sipho more for his shares, before tax and costs?",
              options: [
                {
                  text: "Buyer A, because R8.2 million is a bigger number.",
                  quality: "poor",
                  feedback:
                    "The headline figures are on different bases. Buyer A's R8.2 million is an enterprise value; Sipho must settle R900 000 of debt and keeps R400 000 of cash, netting R7.7 million. You must convert both offers to the same basis before comparing.",
                },
                {
                  text: "They are effectively the same: Buyer A's R8.2 million less R500 000 net debt equals Buyer B's R7.7 million for the shares.",
                  quality: "best",
                  feedback:
                    "Correct. Converting both to equity value shows they are equivalent at R7.7 million. Sipho can then compare the other terms that really separate them, such as how much is paid upfront, warranties, and any earn-out.",
                },
                {
                  text: "Buyer B, because taking over the debt is always better for the seller.",
                  quality: "ok",
                  feedback:
                    "Taking over debt is simply part of the price arithmetic, not automatically better. Here the two offers come to the same equity value. Other terms will decide which is better for Sipho.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Value is a range; price is what a particular buyer and seller agree.",
                "Strategic buyers may pay more than financial buyers because of synergies.",
                "Equity value = enterprise value less debt plus surplus cash, adjusted for working capital.",
                "Convert offers to the same basis before comparing them.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "An owner says her business must be worth at least R10 million because she needs that much to retire. What is the key flaw in this reasoning?",
          options: [
            "Retirement needs are a reliable guide to value",
            "Value is set by her accountant",
            "Value depends on the future benefits an informed buyer expects, adjusted for risk, not on the seller's needs",
            "Businesses are always worth exactly their net assets",
          ],
          correctIndex: 2,
          explanation:
            "Buyers pay for future cash flows and the risk attached to them. The seller's personal needs do not change what the business will produce for a buyer.",
        },
        {
          id: "m1-q2",
          prompt: "A business has an enterprise value of R12 million, bank loans of R2 million and surplus cash of R500 000. What is the equity value?",
          options: ["R10.5 million", "R12 million", "R14.5 million", "R9.5 million"],
          correctIndex: 0,
          explanation:
            "Equity value = R12 million less R2 million debt plus R500 000 surplus cash = R10.5 million.",
        },
        {
          id: "m1-q3",
          prompt: "Why might a larger competitor pay more for a business than an individual buyer would?",
          options: [
            "Competitors are legally required to pay more",
            "Individuals cannot buy companies",
            "Competitors do not do due diligence",
            "The competitor may gain synergies, such as cost savings or cross-selling, that the individual cannot",
          ],
          correctIndex: 3,
          explanation:
            "Strategic buyers can value synergies on top of the business's standalone cash flows, though they rarely pass all of that extra value to the seller.",
        },
        {
          id: "m1-q4",
          prompt: "Which reason best explains why an owner should understand value years before a planned exit?",
          options: [
            "Valuations are cheaper when done early",
            "Key value drivers, such as reducing owner dependence, take years to improve",
            "SARS requires an annual valuation",
            "Buyers only purchase businesses that have been valued for five years",
          ],
          correctIndex: 1,
          explanation:
            "The factors buyers care about most change slowly. Knowing them early gives the owner time to improve them before a sale.",
        },
      ],
    },

    // MODULE 2
    {
      id: "m2-valuation-methods",
      title: "How Small Businesses Are Valued",
      summary:
        "There is no single correct valuation method. This module explains earnings multiples with normalised earnings, discounted cash flow in plain terms, asset-based valuation and revenue multiples for start-ups, and shows why sensible valuers use several methods and triangulate.",
      lessons: [
        {
          id: "m2-normalising-and-multiples",
          title: "Normalised earnings and earnings multiples",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `The most common way to value an established, profitable small business is an **earnings multiple**: value = maintainable earnings × a multiple. It is simple to state, but both halves need care.

**Step one: normalise the earnings.** Owner-managed businesses rarely report the profit a new owner would actually earn. Owners pay themselves unusual salaries, run personal costs through the business, and have one-off events in a given year. Valuers adjust, or **normalise**, the earnings so they reflect what the business would earn under normal, arm's-length management.`,
            },
            {
              type: "table",
              caption: "Common normalisation adjustments",
              headers: ["Adjustment", "Direction", "Why"],
              rows: [
                ["Owner salary above or below market rate for the role", "Up or down", "A buyer must pay a manager at market rates"],
                ["Personal expenses through the business (family vehicles, phones, travel)", "Up", "These costs will stop under a new owner"],
                ["One-off income or costs (legal settlements, insurance pay-outs, a once-off contract)", "Remove", "They will not recur"],
                ["Family members paid more or less than their work is worth", "Up or down", "Reflect market rates for the work done"],
                ["Rent paid to the owner's property company at non-market rates", "Up or down", "Reflect a market rental"],
              ],
            },
            {
              type: "text",
              md: `For Aqua Pure, the accountant works through Sipho's figures:

- Sipho pays himself **R480 000** a year, but hiring a general manager to do his job would cost about **R900 000**. Earnings must be reduced by **R420 000**.
- Sipho's wife's car and the family's phones, about **R120 000** a year, run through the business. These are added back.
- A **R200 000** legal settlement with a former employee this year is a one-off and is added back.`,
            },
            {
              type: "table",
              caption: "Aqua Pure: normalising EBITDA",
              headers: ["Item", "Amount"],
              rows: [
                ["Reported EBITDA", "R2 100 000"],
                ["Less: market salary adjustment for the owner's role", "(R420 000)"],
                ["Add: personal costs through the business", "R120 000"],
                ["Add: one-off legal settlement", "R200 000"],
                ["Normalised (maintainable) EBITDA", "R2 000 000"],
              ],
            },
            {
              type: "text",
              md: `**Step two: choose a multiple.** The multiple reflects how much buyers will pay for each rand of maintainable earnings, which depends on risk and growth. Larger, lower-risk, faster-growing businesses command higher multiples. Small owner-managed businesses with concentrated customers command lower ones. Valuers look at comparable transactions, industry data and their own experience, and then adjust for the specific business.

Which earnings figure is used also matters. **EBITDA** (earnings before interest, tax, depreciation and amortisation) is common, but in a business with significant equipment or vehicles, a buyer will remember that assets must be replaced, and may prefer EBIT or a cash-based figure. Always check which measure a quoted multiple refers to.

For illustration, suppose the accountant considers a range of **3 to 5 times normalised EBITDA** reasonable for a business like Aqua Pure, given its size and risks. That gives an **enterprise value of R6 million to R10 million**. Less net debt of R500 000, the **equity value is R5.5 million to R9.5 million**. Not R21 million.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why Sipho's \"ten times profit\" was so far off",
              md: `Three problems combined. The multiple was borrowed from a different context, possibly large listed companies, which trade at much higher multiples because they are bigger, more diversified and easy to buy and sell. The earnings figure had not been normalised. And it ignored Aqua Pure's specific risks: heavy dependence on Sipho and on one customer. Each error pushed the number up.`,
            },
            {
              type: "scenario",
              title: "The generous add-back",
              situation: `Preparing to sell her Durban printing business, Fatima's broker suggests adding back R350 000 of "marketing that we can cut" and R180 000 of "staff costs a buyer won't need", raising normalised EBITDA from R1.2 million to R1.73 million. Fatima is not sure the business would keep its sales without the marketing.`,
              question: "How should Fatima approach these add-backs?",
              options: [
                {
                  text: "Accept them; a higher EBITDA means a higher price.",
                  quality: "poor",
                  feedback:
                    "Add-backs for costs that actually support revenue will be challenged in due diligence. When the buyer finds them, trust collapses and the price may fall below what an honest figure would have achieved.",
                },
                {
                  text: "Include only adjustments she can evidence and defend, such as genuinely personal or one-off items, and show any \"cuttable\" costs separately as an opportunity for the buyer.",
                  quality: "best",
                  feedback:
                    "Defensible normalisations build credibility. Presenting possible savings as an opportunity, rather than baking them into earnings, lets the buyer judge them and keeps the negotiation honest.",
                },
                {
                  text: "Refuse to make any adjustments at all and present reported EBITDA only.",
                  quality: "ok",
                  feedback:
                    "This is honest but may undervalue the business if there are genuine personal or one-off costs. Legitimate normalisations are standard practice and buyers expect them.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Earnings multiple valuation: maintainable earnings × a multiple that reflects risk and growth.",
                "Normalise earnings for market owner salary, personal costs and one-off items.",
                "Small owner-managed businesses usually attract much lower multiples than large or listed companies.",
                "Check which earnings measure a multiple applies to.",
                "Only make add-backs you can evidence; aggressive ones backfire in due diligence.",
              ],
            },
          ],
        },
        {
          id: "m2-dcf-plain-terms",
          title: "Discounted cash flow in plain terms",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A **discounted cash flow (DCF)** valuation goes back to first principles: a business is worth the cash it will produce in future, translated into today's money.

Two ideas sit underneath it:

- **A rand today is worth more than a rand later.** You could invest today's rand and earn a return, and inflation erodes future rands.
- **Risky rands are worth less than safe rands.** An investor in a small private business expects a much higher return than one buying government bonds, because the cash is less certain.

The **discount rate** combines both ideas into one number: the annual return an investor would require for the risk. For small private businesses, required returns are high, often well above bank interest rates, because the risks are high and the shares are hard to sell.`,
            },
            {
              type: "framework",
              title: "A DCF in four steps",
              steps: [
                { name: "Forecast free cash flow", description: "Estimate the cash the business will generate each year for the next five or so years, after tax, capital spending and changes in working capital." },
                { name: "Choose a discount rate", description: "Decide the annual return an investor would require for this level of risk. Higher risk, higher rate." },
                { name: "Discount each year's cash", description: "Divide each year's cash flow by (1 + discount rate) raised to the number of years away. Cash in year 3 at 25% is divided by 1.25 × 1.25 × 1.25." },
                { name: "Add a terminal value", description: "The business does not stop after year 5. Estimate its value at that point, typically by assuming cash grows at a steady modest rate forever, and discount that back too." },
              ],
            },
            {
              type: "text",
              md: `For Aqua Pure, the accountant assumes free cash flow of **R1.4 million** in year 1, growing 5% a year, a discount rate of **25%**, and long-term growth of 4% after year 5. All of these are illustrative.`,
            },
            {
              type: "table",
              caption: "Aqua Pure: illustrative DCF at a 25% discount rate",
              headers: ["Year", "Free cash flow", "Divide by", "Value today"],
              rows: [
                ["1", "R1 400 000", "1.25", "R1 120 000"],
                ["2", "R1 470 000", "1.5625", "R940 800"],
                ["3", "R1 543 500", "1.9531", "R790 272"],
                ["4", "R1 620 675", "2.4414", "R663 828"],
                ["5", "R1 701 709", "3.0518", "R557 616"],
                ["Years 1 to 5 total", "", "", "R4 072 516"],
                ["Terminal value (value of all cash after year 5, at end of year 5)", "R8 427 510", "3.0518", "R2 761 526"],
                ["**Enterprise value**", "", "", "**about R6.8 million**"],
              ],
            },
            {
              type: "text",
              md: `The terminal value is calculated as year 6 cash flow divided by (discount rate minus long-term growth): R1 701 709 × 1.04 ÷ (25% minus 4%) = about R8.4 million at the end of year 5, worth about R2.8 million today.

Now watch what happens when the discount rate changes, with everything else the same:

- At a **20%** discount rate: enterprise value about **R9.0 million**
- At **25%**: about **R6.8 million**
- At **30%**: about **R5.5 million**

A five-percentage-point change in one assumption moves the value by around R2 million either way. That is the great strength and weakness of DCF. It forces you to be explicit about growth, cash and risk, and it shows exactly which assumptions matter. But small changes in assumptions produce large changes in value, so a DCF is only as good as its inputs. See **Building a Financial Model** for constructing the cash flow forecast that feeds it.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Use DCF to ask better questions",
              md: `For a small business, a DCF is most useful not as the final answer but as a thinking tool. Which assumptions move the value most? What would have to be true for the business to be worth R10 million? How much is a reduction in risk worth? If losing the biggest customer would add five points to the discount rate a buyer applies, that risk is costing Sipho millions.`,
            },
            {
              type: "scenario",
              title: "The buyer's DCF",
              situation: `A buyer presents Sipho with a DCF valuing Aqua Pure at R5.2 million. Sipho's adviser notices the buyer has used a 32% discount rate and assumed no growth at all, while Aqua Pure's service contracts have grown 8% a year for five years.`,
              question: "How should Sipho's adviser respond?",
              options: [
                {
                  text: "Reject DCF as a method and insist on using a multiple instead.",
                  quality: "ok",
                  feedback:
                    "Switching methods may help, but it avoids the real issue. The disagreement is about specific assumptions, and the buyer will simply argue about the multiple instead. It is more productive to engage on the inputs.",
                },
                {
                  text: "Challenge the specific assumptions with evidence: the five-year contract growth record and the reasons the risk is lower than a 32% rate implies.",
                  quality: "best",
                  feedback:
                    "The DCF makes the buyer's assumptions visible, which is an opportunity. Evidence of consistent recurring growth and well-documented contracts is exactly how a seller argues for a lower discount rate and a higher value.",
                },
                {
                  text: "Accept the R5.2 million because the buyer's adviser must know best.",
                  quality: "poor",
                  feedback:
                    "The buyer's valuation naturally leans towards a lower price. Accepting it without testing the assumptions could leave significant value on the table.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "DCF values a business as its future free cash flows, discounted to today's money.",
                "The discount rate reflects the return an investor needs for the risk; small private businesses attract high rates.",
                "The terminal value often makes up a large share of the total.",
                "DCF is highly sensitive to assumptions: use it to see which ones matter.",
              ],
            },
          ],
        },
        {
          id: "m2-assets-revenue-triangulation",
          title: "Asset-based values, revenue multiples and triangulation",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `**Asset-based valuation** values the business at the market value of its assets less its liabilities. It suits:

- **Asset-heavy businesses** such as property holding companies or equipment hire businesses, where the assets drive the earnings.
- **Businesses with low or no profits**, where the assets are worth more than the earnings stream.
- **A floor in negotiations**: an owner would rarely accept less than they could get by selling the assets and closing down, after costs.

Aqua Pure's adjusted net asset value, mostly vehicles, stock, tools and debtors less creditors and finance, is about **R3.2 million**. Its earnings-based value range is R6 million to R10 million. The difference represents **goodwill**: the value of the customer relationships, contracts, brand, staff and systems that let the assets earn more than a basic return. Goodwill is real but fragile; it is precisely the part of value that depends on things like Sipho staying involved and the big customer staying loyal.

**Revenue multiples** value a business as a multiple of its revenue rather than its profit. They are mainly used for **start-ups and high-growth businesses** that are not yet profitable, especially subscription businesses where investors focus on annual recurring revenue (ARR). For example, if investors in ShiftMate agree a value of R30 million when its ARR is R4 million, that implies 7.5 times ARR (illustrative). Revenue multiples are crude: two businesses with the same revenue can have very different margins, churn and cash needs. They are a shortcut to be used with care, and for most profitable small businesses an earnings-based method is more meaningful.`,
            },
            {
              type: "table",
              caption: "Methods compared",
              headers: ["Method", "Best suited to", "Main limitation"],
              rows: [
                ["Earnings multiple", "Established, profitable businesses", "Choosing the multiple is subjective; depends on good normalisation"],
                ["Discounted cash flow", "Businesses with forecastable cash flows; testing assumptions", "Very sensitive to growth and discount rate assumptions"],
                ["Asset-based", "Asset-heavy or loss-making businesses; setting a floor", "Ignores goodwill and earning power"],
                ["Revenue multiple", "Pre-profit, high-growth or subscription start-ups", "Ignores margins, cash burn and churn"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Triangulate, then explain the gap",
              md: `Sensible valuers use more than one method and then explain why they differ. For Aqua Pure:

- Asset-based: about **R3.2 million** (net assets, the floor)
- Earnings multiple: **R6 million to R10 million** enterprise value
- DCF: **R5.5 million to R9.0 million** enterprise value, about R6.8 million at a 25% discount rate

The methods overlap around **R6 million to R9 million**, which gives Sipho a realistic range for enterprise value today, before improvements. Where methods disagree sharply, the gap is telling you something: about risk, about the quality of earnings or about the assumptions.`,
            },
            {
              type: "scenario",
              title: "The start-up valuation",
              situation: `ShiftMate is not yet profitable. A prospective angel tells Thandeka that, since there are no profits, the business is worth only its net assets of about R400 000, mostly laptops and cash. Thandeka points to fast-growing subscription revenue and low customer churn.`,
              question: "Which response is most reasonable?",
              options: [
                {
                  text: "The angel is right; a business with no profit can only be valued on its assets.",
                  quality: "poor",
                  feedback:
                    "Asset value ignores the main source of ShiftMate's value: a growing base of recurring customers. Early-stage investors routinely value such businesses on revenue, growth and potential, not on laptops.",
                },
                {
                  text: "Use an earnings multiple on the current losses.",
                  quality: "poor",
                  feedback:
                    "A multiple of a negative number is meaningless. Earnings multiples suit businesses with stable profits.",
                },
                {
                  text: "Discuss value using recurring revenue, growth, churn and comparable early-stage deals, while recognising that any start-up valuation is a negotiated judgement.",
                  quality: "best",
                  feedback:
                    "For pre-profit subscription businesses, ARR, growth and retention are the relevant evidence. The final number is negotiated, but grounding the discussion in these measures is far more appropriate than assets or earnings.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Asset-based valuation suits asset-heavy or loss-making businesses and sets a floor.",
                "The gap between asset value and earnings value is goodwill, which is valuable but fragile.",
                "Revenue multiples are used for pre-profit growth businesses but ignore margins and cash burn.",
                "Use several methods, look for the overlap, and explain the gaps.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "A business reports EBITDA of R1.5 million. The owner pays herself R300 000, but a manager would cost R700 000. Her personal car costs of R90 000 run through the business. What is normalised EBITDA?",
          options: ["R1.5 million", "R1.19 million", "R1.99 million", "R1.81 million"],
          correctIndex: 1,
          explanation:
            "R1.5 million less the R400 000 salary shortfall plus R90 000 personal costs = R1 190 000.",
        },
        {
          id: "m2-q2",
          prompt: "In a DCF, what happens to the valuation if the discount rate is raised from 20% to 30%, all else equal?",
          options: [
            "It rises, because future cash is worth more",
            "It stays the same",
            "It doubles",
            "It falls, because future cash is discounted more heavily to reflect higher risk",
          ],
          correctIndex: 3,
          explanation:
            "A higher discount rate means future cash is worth less today. In the Aqua Pure example, value fell from about R9.0 million at 20% to about R5.5 million at 30%.",
        },
        {
          id: "m2-q3",
          prompt: "A plant-hire company makes little profit but owns machinery with a market value of R12 million and owes R3 million. Which method is most informative as a starting point?",
          options: [
            "Asset-based valuation, giving net assets of about R9 million",
            "A revenue multiple",
            "An earnings multiple on its small profit",
            "A DCF with no forecast",
          ],
          correctIndex: 0,
          explanation:
            "For an asset-heavy business with weak earnings, the assets drive value. Net assets of about R9 million is a meaningful floor.",
        },
        {
          id: "m2-q4",
          prompt: "Why do valuers use several methods rather than one?",
          options: [
            "Because SARS requires three methods",
            "To find the highest possible number",
            "Each method has limits; the overlap gives a more reliable range, and the gaps reveal risks or assumption problems",
            "Because one method is always wrong",
          ],
          correctIndex: 2,
          explanation:
            "Triangulating across methods reduces the risk of relying on one set of assumptions and highlights where further thinking is needed.",
        },
      ],
    },

    // MODULE 3
    {
      id: "m3-what-drives-value",
      title: "What Drives Value",
      summary:
        "Two businesses with the same profit can be worth very different amounts. This module explains the factors buyers pay more for, and less for, and shows how an owner can build a practical plan to increase value over a few years.",
      lessons: [
        {
          id: "m3-value-drivers",
          title: "The value drivers buyers pay for",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A multiple is really a verdict on **risk and growth**. Anything that makes future cash more certain, or likely to grow, raises it. Anything that makes future cash fragile lowers it. Buyers look at a consistent set of drivers.`,
            },
            {
              type: "framework",
              title: "Six value drivers",
              steps: [
                { name: "Owner dependence", description: "If customers, suppliers, staff and key knowledge all run through the owner, much of the value walks out of the door with them. Buyers pay most for businesses that run well without the owner." },
                { name: "Recurring revenue", description: "Contracted, repeat or subscription revenue is more predictable than one-off sales. A business with high recurring revenue is less risky and usually commands a higher multiple." },
                { name: "Customer concentration", description: "If one customer provides a large share of revenue, losing it could cripple the business. Buyers discount heavily for concentration." },
                { name: "Clean books and compliance", description: "Reliable, reconciled accounts, separation of personal and business costs, tax compliance and proper contracts make due diligence easier and reduce perceived risk." },
                { name: "Growth prospects", description: "A credible, evidenced path to growth, in a healthy market, raises value. A shrinking market lowers it." },
                { name: "Systems, team and defensibility", description: "Documented processes, a capable second layer of management, and something that makes it hard for competitors to take customers (brand, contracts, know-how) all add value." },
              ],
            },
            {
              type: "text",
              md: `Now hold Aqua Pure up against these drivers.`,
            },
            {
              type: "table",
              caption: "Aqua Pure: value driver scorecard",
              headers: ["Driver", "Current position", "Effect on value"],
              rows: [
                ["Owner dependence", "Sipho holds the key customer relationships, prices every installation and signs every supplier order", "Strongly negative"],
                ["Recurring revenue", "45% from monthly service contracts, most renewing annually", "Positive"],
                ["Customer concentration", "One restaurant group provides 30% of revenue, with no written contract", "Strongly negative"],
                ["Clean books", "Accounts are prepared, but personal costs run through the business and management accounts are irregular", "Mildly negative"],
                ["Growth", "Service contract base growing 8% a year; demand for filtration rising", "Positive"],
                ["Systems and team", "Two capable technician team leaders; few written processes; no general manager", "Negative"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The R4.2 million customer",
              md: `A buyer looking at Aqua Pure will ask: what happens if the restaurant group leaves? Losing R4.2 million of revenue, with its share of gross profit, could remove a large part of the business's earnings. With no written contract, that customer could leave on short notice after a sale, especially if its loyalty is to Sipho personally.

Buyers handle this risk in several ways: a lower multiple, a demand that part of the price is paid only if the customer stays (an earn-out), or a decision not to buy at all. Each one costs Sipho money.`,
            },
            {
              type: "scenario",
              title: "The loyal customer",
              situation: `Sipho says: "The restaurant group has been with me for twelve years. Their owner is a friend. There's no way they'll leave." A prospective buyer's adviser has flagged the 30% concentration and the lack of a written contract as the biggest risk in the deal.`,
              question: "What is the most constructive way for Sipho to respond?",
              options: [
                {
                  text: "Insist the risk is imaginary and refuse to discuss it.",
                  quality: "poor",
                  feedback:
                    "The relationship may be strong, but it is with Sipho, who is leaving. From a buyer's perspective, the risk is real. Refusing to engage usually leads to a lower offer or a lost buyer.",
                },
                {
                  text: "Accept that the risk is real from the buyer's view, and, over time, put a written service agreement in place, introduce the customer to his team, and grow other customers to reduce the share.",
                  quality: "best",
                  feedback:
                    "This turns a personal relationship into a business asset that transfers. A documented agreement, relationships held by the team and a smaller share of revenue all reduce the buyer's risk and increase the value Sipho can achieve.",
                },
                {
                  text: "Offer the buyer a discount to compensate for the risk.",
                  quality: "ok",
                  feedback:
                    "A price adjustment may ultimately be part of the deal, but it accepts lost value that Sipho could recover by reducing the risk itself, if he has time before selling.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Multiples reflect risk and growth; value drivers change both.",
                "Owner dependence and customer concentration are among the biggest value destroyers in small businesses.",
                "Recurring revenue, clean books, growth and a capable team raise value.",
                "Relationships that depend on the owner personally do not transfer automatically to a buyer.",
              ],
            },
          ],
        },
        {
          id: "m3-value-building-plan",
          title: "Building a value-improvement plan",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Because value equals earnings multiplied by a multiple, an owner can raise value in two ways: increase maintainable earnings, or reduce risk so buyers pay a higher multiple. Often the second is more powerful, and it is mostly within the owner's control.

Sipho and his accountant build a three-year plan around Aqua Pure's weakest drivers.`,
            },
            {
              type: "table",
              caption: "Aqua Pure: three-year value-improvement plan",
              headers: ["Driver", "Action", "Target by year 3"],
              rows: [
                ["Owner dependence", "Appoint a general manager; hand over pricing and key accounts; Sipho moves to a strategic role", "Business runs for three months without Sipho's daily input"],
                ["Customer concentration", "Written three-year service agreement with the restaurant group; targeted sales to clinics and offices", "Largest customer below 15% of revenue"],
                ["Recurring revenue", "Offer every installation customer a service contract; introduce annual filter-replacement plans", "Recurring revenue at 60% of total"],
                ["Clean books", "Stop running personal costs through the business; monthly management accounts within ten days of month-end", "Two years of clean monthly accounts"],
                ["Systems", "Document installation, service and quoting processes", "Operations manual in use by all teams"],
              ],
            },
            {
              type: "text",
              md: `The general manager's market salary is already included in normalised earnings, so hiring one does not reduce the earnings a buyer sees. It removes a key risk.

Suppose, for illustration, the plan works: normalised EBITDA grows to **R2.3 million**, and because the business is less risky, buyers are willing to pay **5 times** rather than a midpoint of 4 times. Enterprise value would be about **R11.5 million**, compared with about R8 million at the midpoint today. Most of that gain comes from the higher multiple, which is the reward for lower risk.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "A value plan is also a better business",
              md: `Every action in Sipho's plan would make Aqua Pure a better business to own, even if he never sold: more predictable cash, less personal stress, the freedom to take a holiday. Owners who build value for its own sake often find they have more choices, including the choice not to sell. See **Systems & Delegation** for reducing owner dependence in practice.`,
            },
            {
              type: "scenario",
              title: "Where to spend the first year",
              situation: `Sipho has limited time and money for the first year of the plan. His options: (1) a new website and rebrand, R180 000; (2) recruiting a general manager and handing over key accounts; (3) expanding into Johannesburg with a second depot.`,
              question: "Which priority is likely to do most for value in year one?",
              options: [
                {
                  text: "The website and rebrand, because buyers judge businesses by appearances.",
                  quality: "ok",
                  feedback:
                    "A professional image helps, but it does little for the biggest risks a buyer will price: owner dependence and concentration. It can come later.",
                },
                {
                  text: "Expanding into Johannesburg, because growth raises value.",
                  quality: "poor",
                  feedback:
                    "Expansion could raise value eventually, but it adds risk, cash needs and even more demands on Sipho's time, increasing owner dependence in the short term. It is a poor first step before the foundations are in place.",
                },
                {
                  text: "Recruiting a general manager and handing over key accounts, because owner dependence is the biggest drag on value and takes the longest to fix.",
                  quality: "best",
                  feedback:
                    "The longest, most valuable change should start first. A general manager needs time to settle and prove that the business runs without Sipho, and buyers will want to see that track record.",
                },
              ],
            },
            {
              type: "reflection",
              key: "val-driver-scorecard",
              prompt: "Score your own business from 1 (weak) to 5 (strong) on the six value drivers. Which two would make the biggest difference to a buyer, and what is the first step you could take on each this quarter?",
            },
            {
              type: "takeaways",
              items: [
                "Value rises through higher maintainable earnings or a higher multiple from lower risk.",
                "Reducing risk is often the more powerful lever, and largely within the owner's control.",
                "Start with the drivers that take longest to change, usually owner dependence.",
                "A value-improvement plan builds a better business, whether or not you sell.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "Two businesses each have normalised EBITDA of R3 million. Business A has 70% contracted recurring revenue and no customer above 8%. Business B has project-based revenue with one customer at 40%. What is the most likely difference in value?",
          options: [
            "Identical, because profit is the same",
            "Business B is worth more because large customers are valuable",
            "It cannot be estimated without the asset values",
            "Business A is likely to attract a higher multiple and be worth more, because its earnings are less risky",
          ],
          correctIndex: 3,
          explanation:
            "Recurring revenue and low concentration make future earnings more certain, so buyers pay a higher multiple for the same profit.",
        },
        {
          id: "m3-q2",
          prompt: "An owner hires a general manager at a market salary. Her normalised EBITDA already included a market salary for the role. What is the main effect on value?",
          options: [
            "Value falls because costs rise by the full salary",
            "Normalised earnings are unchanged, but reduced owner dependence can raise the multiple buyers pay",
            "There is no effect on value",
            "Value falls because buyers dislike managers",
          ],
          correctIndex: 1,
          explanation:
            "Because normalisation already assumed a market salary, the hire does not lower the earnings a buyer sees. It reduces a major risk, which can increase the multiple.",
        },
        {
          id: "m3-q3",
          prompt: "A buyer is worried about a seller's largest customer, which provides 35% of revenue. Which deal structure most directly addresses that worry?",
          options: [
            "An earn-out, where part of the price is paid only if the customer's revenue continues after the sale",
            "A larger upfront payment",
            "A higher multiple",
            "Ignoring the issue",
          ],
          correctIndex: 0,
          explanation:
            "An earn-out shares the risk: the seller is paid in full only if the customer stays. It is a common response to concentration risk.",
        },
        {
          id: "m3-q4",
          prompt: "Which of the following is most likely to reduce a buyer's perceived risk in due diligence?",
          options: [
            "Personal costs mixed into business expenses",
            "Irregular management accounts",
            "Two years of clean, reconciled monthly accounts with personal costs removed",
            "Verbal agreements with major customers",
          ],
          correctIndex: 2,
          explanation:
            "Clean, regular and reconciled accounts make earnings easier to verify, which reduces risk and supports value.",
        },
      ],
    },

    // MODULE 4
    {
      id: "m4-equity-dilution-terms",
      title: "Equity, Cap Tables and Term Sheets",
      summary:
        "When a business raises investment, ownership is shared. This module follows ShiftMate through a seed round and a Series A to show cap tables and dilution in rands, then explains the term-sheet clauses that decide what founders actually receive.",
      lessons: [
        {
          id: "m4-cap-tables-seed",
          title: "Equity basics and the cap table",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `**Equity** is ownership of a company, divided into shares. Your percentage ownership is simply your shares divided by all the shares in issue. When a company raises investment, it usually **issues new shares** to the investor. The total number of shares rises, so each existing shareholder owns a smaller percentage. That is **dilution**.

Dilution is not automatically bad. Owning a smaller share of a larger, better-funded company can be worth far more than owning all of a small one. The question is always whether the value created by the new money exceeds the ownership given up.

A **capitalisation table** (cap table) is a simple record of who owns what: each shareholder, their number of shares and their percentage, often including options and any rights to future shares. Every founder raising money should keep one, accurately, from day one.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Share issues have legal requirements",
              md: `Issuing shares in a South African company must follow the Companies Act and the company's Memorandum of Incorporation (MOI), and usually requires board and sometimes shareholder approval. Existing shareholders may have pre-emptive rights to take up new shares first, and a shareholders' agreement will often add further rules. Have an attorney prepare or review the documents for any investment. See **Structuring & Registering Your Business** for the basics of shares and the MOI.`,
            },
            {
              type: "text",
              md: `**ShiftMate's seed round.** An angel investor, Mrs Pretorius, agrees to invest **R2 million** at a **pre-money valuation of R8 million**. That means the company before her money is valued at R8 million, and after it, the **post-money valuation is R10 million**.

The share price follows from the pre-money valuation: R8 million ÷ 10 000 000 existing shares = **R0.80 a share**. Her R2 million buys R2 million ÷ R0.80 = **2 500 000 new shares**.`,
            },
            {
              type: "table",
              caption: "ShiftMate cap table: before and after the seed round",
              headers: ["Shareholder", "Shares before", "% before", "Shares after", "% after", "Value at R0.80"],
              rows: [
                ["Thandeka Mahlangu", "6 000 000", "60%", "6 000 000", "48%", "R4 800 000"],
                ["Kabelo Mokoena", "4 000 000", "40%", "4 000 000", "32%", "R3 200 000"],
                ["Mrs Pretorius (angel)", "0", "0%", "2 500 000", "20%", "R2 000 000"],
                ["Total", "10 000 000", "100%", "12 500 000", "100%", "R10 000 000"],
              ],
            },
            {
              type: "text",
              md: `Notice three things. The angel's 20% equals her investment divided by the post-money valuation (R2 million ÷ R10 million). Thandeka's percentage fell from 60% to 48%, but she still has exactly the same 6 000 000 shares. And at the new price, her shares are valued at R4.8 million on paper. Paper value is not cash: a private company's shares cannot easily be sold, and the price is only tested when there is a real buyer.

**Pre-money versus post-money matters.** If an investor says "R2 million at R10 million", ask which they mean. At R10 million post-money, the investor gets 20%; at R10 million pre-money, the post-money is R12 million and the investor gets about 16.7%. The difference on a single round can be several percentage points of your company.`,
            },
            {
              type: "scenario",
              title: "Which valuation?",
              situation: `A second angel tells Thandeka: "I'll put in R2 million at a R10 million valuation." Thandeka assumes this means she will give away 16.7%. The angel's draft term sheet shows 20%.`,
              question: "What explains the difference, and what should Thandeka do?",
              options: [
                {
                  text: "The angel made an arithmetic mistake; Thandeka should sign and correct it later.",
                  quality: "poor",
                  feedback:
                    "It is almost certainly not a mistake: the angel means R10 million post-money. Signing and hoping to fix it later is how founders give away more than they intended.",
                },
                {
                  text: "The angel means R10 million post-money (20%), while Thandeka assumed pre-money (16.7%). She should clarify and negotiate on the basis she wants, in writing.",
                  quality: "best",
                  feedback:
                    "Pre- and post-money confusion is common and costly. Clarifying the basis, and agreeing it explicitly in the term sheet, prevents a 3.3-percentage-point misunderstanding on this round alone.",
                },
                {
                  text: "Accept 20%; the difference is small.",
                  quality: "ok",
                  feedback:
                    "Accepting may be reasonable if the deal is otherwise good, but 3.3 percentage points of a company that could become valuable is not small. Thandeka should at least understand and negotiate it deliberately.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Ownership % = your shares ÷ total shares in issue; new shares dilute everyone's percentage.",
                "Investor % = investment ÷ post-money valuation; share price = pre-money ÷ existing shares.",
                "Dilution is worth it if the value created exceeds the ownership given up.",
                "Always confirm whether a valuation is pre-money or post-money.",
                "Share issues must follow the Companies Act, the MOI and any shareholders' agreement.",
              ],
            },
          ],
        },
        {
          id: "m4-dilution-across-rounds",
          title: "Dilution across rounds and the option pool",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Two years later, ShiftMate has grown its annual recurring revenue to R4 million. A venture capital fund offers a **Series A** investment of **R10 million at a pre-money valuation of R30 million**, so the post-money valuation is **R40 million** and the fund will own **25%**.

There is a condition: before the investment, ShiftMate must create an **employee share option pool** equal to **10% of the company after the round**, to attract and keep senior staff. The pool must come out of the pre-money valuation. In practice, that means the existing shareholders, not the new investor, bear its dilution.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Working out the Series A shares",
              md: `After the round, the existing 12 500 000 shares must equal 65% of the total, because the Series A fund will hold 25% and the option pool 10%.

- Total shares after the round: 12 500 000 ÷ 65% = about **19 230 770**
- Series A shares (25%): about **4 807 693**
- Option pool (10%): about **1 923 077**
- Price per share: R10 million ÷ 4 807 693 = **R2.08**

Check: the pre-money shares (12 500 000 existing plus 1 923 077 pool) × R2.08 = R30 million. The pool sits inside the pre-money valuation.`,
            },
            {
              type: "table",
              caption: "ShiftMate cap table after the Series A",
              headers: ["Shareholder", "Shares", "% after Series A", "Value at R2.08"],
              rows: [
                ["Thandeka Mahlangu", "6 000 000", "31.2%", "R12 480 000"],
                ["Kabelo Mokoena", "4 000 000", "20.8%", "R8 320 000"],
                ["Mrs Pretorius (angel)", "2 500 000", "13.0%", "R5 200 000"],
                ["Employee option pool", "1 923 077", "10.0%", "R4 000 000"],
                ["Series A fund", "4 807 693", "25.0%", "R10 000 000"],
                ["Total", "19 230 770", "100%", "R40 000 000"],
              ],
            },
            {
              type: "text",
              md: `Thandeka's journey in one line: **60%, then 48%, then 31.2%** ownership, while the paper value of her same 6 000 000 shares rose to **R4.8 million** at the seed price and then to **R12.48 million** at the Series A price. Her slice got smaller; the pie got much bigger.

**The option pool effect.** Had the pool been created after the round instead, the dilution would have been shared with the Series A investor. Creating it in the pre-money is standard in many deals, but it means the "headline" pre-money valuation overstates what the existing shareholders' shares are really being valued at. Here, the existing 12 500 000 shares are worth R2.08 × 12 500 000 = **R26 million**, not R30 million. Founders should negotiate the pool size based on a realistic hiring plan rather than accept a large pool by default.

**Plan for future rounds.** Each future round will dilute again. Founders who expect to raise several rounds should model the cap table forward to see what they might own at exit under different scenarios.`,
            },
            {
              type: "scenario",
              title: "The bigger pool",
              situation: `The Series A fund proposes increasing the option pool to 20% of the post-money company, still created in the pre-money valuation, "to be safe". ShiftMate's hiring plan for the next two years includes four senior hires who would need roughly 8% to 10% between them.`,
              question: "What is the best response from the founders?",
              options: [
                {
                  text: "Agree; a bigger pool costs the founders nothing.",
                  quality: "poor",
                  feedback:
                    "A bigger pool created in the pre-money comes almost entirely out of the existing shareholders' ownership. Doubling it to 20% would cut the founders' stakes significantly, and lower the effective price for their shares.",
                },
                {
                  text: "Propose a pool sized to the actual hiring plan, around 10%, with the option to top it up in a future round if needed.",
                  quality: "best",
                  feedback:
                    "Tying the pool to a credible hiring plan is a reasonable, evidence-based negotiating position. Unused pool shares created in the pre-money are a hidden transfer of value from founders to the investor.",
                },
                {
                  text: "Refuse any option pool.",
                  quality: "ok",
                  feedback:
                    "Refusing a pool protects ownership in the short term but may make it hard to hire the senior people the business needs, and many investors will insist on one. Negotiating its size is usually wiser.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Each funding round dilutes existing shareholders; model the cap table forward.",
                "An option pool created in the pre-money valuation is borne by existing shareholders.",
                "The effective value of founders' shares is lower than the headline pre-money when a pool is included.",
                "Size the option pool to a realistic hiring plan.",
                "A smaller slice of a much bigger pie can be worth far more.",
              ],
            },
          ],
        },
        {
          id: "m4-term-sheets",
          title: "Term-sheet basics in plain language",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `A **term sheet** is a short document setting out the main terms of an investment before the full legal agreements are drafted. Most of it is usually non-binding, though confidentiality and exclusivity clauses often are binding. The valuation gets the attention, but other clauses can matter just as much to what founders receive.`,
            },
            {
              type: "framework",
              title: "Key term-sheet clauses",
              steps: [
                { name: "Liquidation preference", description: "On a sale or wind-up, investors with a preference get their money back (or a multiple of it) before ordinary shareholders receive anything. A 1x preference returns the investment first." },
                { name: "Participating or non-participating", description: "Non-participating: the investor chooses either its preference or its ordinary share of the proceeds, whichever is higher. Participating: the investor gets its preference and then also shares in what is left." },
                { name: "Anti-dilution", description: "Protects investors if shares are later issued at a lower price (a down round). Full ratchet reprices the investor's shares fully to the new lower price; weighted-average methods adjust more moderately." },
                { name: "Vesting", description: "Founders' and employees' shares are earned over time, often four years with a one-year cliff. Someone who leaves early keeps only the vested part." },
                { name: "Board and control rights", description: "Board seats, and investor approval required for major decisions such as new share issues, selling the company or taking on large debt." },
                { name: "Information rights", description: "The investor's right to regular financial reports and access to information." },
                { name: "Drag-along and tag-along", description: "Drag-along lets a majority force minority shareholders to join a sale; tag-along lets minorities sell on the same terms if a majority sells." },
              ],
            },
            {
              type: "text",
              md: `**Liquidation preference in rands.** Suppose, a year after the Series A, ShiftMate is sold for **R30 million**, less than its R40 million post-money valuation. The Series A fund invested R10 million with a 1x preference.`,
            },
            {
              type: "table",
              caption: "What Thandeka receives from a R30 million sale (31.2% shareholding)",
              headers: ["Structure", "Series A fund receives", "Remaining for other shareholders", "Thandeka receives"],
              rows: [
                ["No preference (everyone pro rata)", "R7 500 000 (25%)", "R22 500 000", "R9 360 000"],
                ["1x non-participating", "R10 000 000 (preference is higher than 25% of R30m)", "R20 000 000", "R8 320 000"],
                ["1x participating", "R10 000 000 + 25% of R20m = R15 000 000", "R15 000 000", "R6 240 000"],
              ],
            },
            {
              type: "text",
              md: `In the non-participating case, the remaining R20 million is shared among the other 14 423 077 shares, of which Thandeka holds 6 000 000 (about 41.6%), giving R8.32 million. In the participating case, the fund also takes its 25% of the remaining R20 million, leaving Thandeka 31.2% of R20 million, or R6.24 million.

In a **strong exit**, preferences matter less. If ShiftMate sold for **R80 million**, a non-participating fund would choose its 25% share (R20 million) over its R10 million preference, and Thandeka would receive 31.2% × R80 million = **R24.96 million**. Preferences bite hardest in modest or disappointing outcomes, which is exactly when founders need every rand.

**Anti-dilution in rands.** Suppose ShiftMate later has to raise money at **R1.56 a share**, below the Series A price of R2.08. Under a **full ratchet**, the Series A fund's R10 million would be repriced as if it had paid R1.56: it would be treated as holding about R10 million ÷ R1.56 = **6 410 256** shares instead of 4 807 693, with the extra shares coming at the expense of other shareholders. A **broad-based weighted-average** clause would give a much smaller adjustment, reflecting how many new shares were issued at the lower price. Founders generally seek weighted-average protection rather than full ratchet.

**Vesting in practice.** At the seed round, Mrs Pretorius insisted that the founders' shares vest over four years with a one-year cliff. Eighteen months later, Kabelo decides to leave. He has vested 18 of 48 months: 4 000 000 × 18 ÷ 48 = **1 500 000 shares**. The remaining **2 500 000** unvested shares can be bought back by the company on the agreed terms. Vesting protects the founders who stay, as much as the investors, from a co-founder walking away with a large stake.`,
            },
            {
              type: "scenario",
              title: "The participating preference",
              situation: `The Series A term sheet proposes a 2x participating liquidation preference, plus full-ratchet anti-dilution, at the R30 million pre-money valuation. Another fund has offered a lower R26 million pre-money valuation with a 1x non-participating preference and broad-based weighted-average anti-dilution.`,
              question: "How should Thandeka and Kabelo compare the offers?",
              options: [
                {
                  text: "Choose the R30 million offer; a higher valuation is always better.",
                  quality: "poor",
                  feedback:
                    "A 2x participating preference with full ratchet can transfer a large share of the proceeds to the investor in a modest exit or a down round. The headline valuation can be misleading on its own.",
                },
                {
                  text: "Model what each founder would receive under both offers across several exit values, including disappointing ones, and weigh that with the investors' track record and fit.",
                  quality: "best",
                  feedback:
                    "Running the numbers across a range of outcomes shows the real economics. The lower headline offer with cleaner terms may well give the founders more in most realistic scenarios. Investor quality and fit also matter.",
                },
                {
                  text: "Choose the R26 million offer; clean terms always beat valuation.",
                  quality: "ok",
                  feedback:
                    "Clean terms are valuable, and this may well be the better offer, but \"always\" is too strong. The decision should come from modelling outcomes and considering the investors, not from a rule.",
                },
              ],
            },
            {
              type: "reflection",
              key: "val-term-sheet-priorities",
              prompt: "If you raised investment, which terms would matter most to you besides valuation: control, preferences, vesting, or something else? Why?",
            },
            {
              type: "takeaways",
              items: [
                "Term sheets set out valuation and the rights that decide who gets what.",
                "Liquidation preferences pay investors first; participating preferences take a share of the rest too.",
                "Preferences matter most in modest exits; in strong exits, non-participating investors convert.",
                "Full-ratchet anti-dilution is far harsher on founders than weighted-average.",
                "Vesting protects everyone against a co-founder leaving early with a large stake.",
                "Model founder proceeds across several exit values before choosing between offers.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "A company has 1 000 000 shares. An investor puts in R3 million at a pre-money valuation of R12 million. How many new shares does the investor receive, and what percentage does it own?",
          options: [
            "300 000 shares; 23%",
            "250 000 shares; 25%",
            "200 000 shares; 16.7%",
            "250 000 shares; 20%",
          ],
          correctIndex: 3,
          explanation:
            "Price per share = R12 million ÷ 1 000 000 = R12. R3 million ÷ R12 = 250 000 shares. Post-money = R15 million, so the investor owns R3m ÷ R15m = 20% (250 000 ÷ 1 250 000).",
        },
        {
          id: "m4-q2",
          prompt: "Why does an option pool created in the pre-money valuation matter to founders?",
          options: [
            "It dilutes only the new investor",
            "Its dilution falls on existing shareholders, so the effective value of their shares is lower than the headline pre-money valuation",
            "It increases the founders' percentage",
            "It has no effect until options are exercised",
          ],
          correctIndex: 1,
          explanation:
            "Pre-money pool shares are counted in the pre-money valuation, so the founders and earlier investors bear the dilution, not the new investor.",
        },
        {
          id: "m4-q3",
          prompt: "An investor holding 20% invested R5 million with a 1x non-participating preference. The company is sold for R15 million. What does the investor receive?",
          options: [
            "R3 million (20%)",
            "R8 million",
            "R5 million, because the preference is higher than its 20% share of R3 million",
            "R15 million",
          ],
          correctIndex: 2,
          explanation:
            "A non-participating investor takes the higher of its preference (R5 million) or its pro rata share (20% of R15 million = R3 million). It takes R5 million.",
        },
        {
          id: "m4-q4",
          prompt: "A co-founder holding 2 400 000 shares on four-year vesting with a one-year cliff leaves after 30 months. How many shares has he vested?",
          options: ["1 500 000", "600 000", "2 400 000", "1 200 000"],
          correctIndex: 0,
          explanation:
            "He has vested 30 of 48 months: 2 400 000 × 30 ÷ 48 = 1 500 000 shares. The other 900 000 are unvested.",
        },
      ],
    },

    // MODULE 5
    {
      id: "m5-exits",
      title: "Exit Routes and Preparing to Sell",
      summary:
        "Every owner exits eventually, by choice or not. This module compares the main exit routes, from trade sales and management buy-outs to succession and closing well, and sets out how to prepare a business for sale.",
      lessons: [
        {
          id: "m5-exit-routes",
          title: "The main exit routes",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `An exit is how an owner turns their stake into cash, or hands it on, and leaves the business. There are several routes, and each suits different businesses, owners and goals: the highest price, protecting staff, keeping the business in the family, speed, or a clean break.`,
            },
            {
              type: "table",
              caption: "Exit routes compared",
              headers: ["Route", "Who buys", "Typical strengths", "Typical challenges"],
              rows: [
                ["Trade sale", "A competitor, supplier, customer or larger company in the sector", "Often the highest price, especially with synergies; a clean exit", "Due diligence is demanding; staff and culture may change; part of the price may be deferred"],
                ["Management buy-out (MBO)", "The existing management team", "Continuity for staff and customers; buyers already know the business", "Managers rarely have enough cash; the seller often has to fund part of the price"],
                ["Sale to partners or co-shareholders", "Existing shareholders", "Simple, if a shareholders' agreement sets out a valuation method and process", "Disputes over value if no agreed method exists; funding the buy-out"],
                ["Family succession", "A family member, by sale, gift or inheritance", "Legacy and continuity", "Successor's ability and willingness; fairness between family members; tax and estate planning"],
                ["Private equity or investor sale", "A fund or financial investor", "Can allow partial exit and a second payout later", "Usually only for larger, well-run businesses; demanding terms"],
                ["Closing well", "Nobody: the business is wound down", "Control over timing; obligations met; reputation protected", "Usually realises only asset value; staff, customer and creditor obligations must be met"],
              ],
            },
            {
              type: "text",
              md: `**How deals are paid matters as much as the price.** Few small-business sales are paid entirely in cash on the day. Common structures include:

- **Upfront payment:** cash at completion.
- **Deferred payment:** part of the price paid later in agreed instalments.
- **Earn-out:** part of the price depends on the business hitting targets after the sale, such as revenue or profit. Earn-outs bridge disagreements on value, but the seller often loses control of the business that determines the payout, so the targets and definitions must be very clear.
- **Vendor finance:** the seller effectively lends part of the price to the buyer, repaid over time. Common in MBOs.

A R9 million offer with R4 million deferred into an uncertain earn-out may be worth less to the seller than a R7.5 million offer paid in full on completion.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Sipho's options",
              md: `Two years into his plan, Sipho considers two routes:

- **Trade sale:** a national water-treatment group expresses interest. It could integrate Aqua Pure's service contracts into its own network and save costs, so it may pay a higher multiple. But some of Aqua Pure's staff may be made redundant, and part of the price might depend on the restaurant group staying.
- **Management buy-out:** Zanele Mthembu, the general manager Sipho hired, and the two team leaders want to buy the business. Suppose they agree a price of **R8 million**. They can contribute **R800 000** of their own money. A lender, which could be a bank or a development finance institution, might fund about **R4 million** against the business's cash flows. The remaining **R3.2 million** would have to come from Sipho as vendor finance, repaid over four years.

The MBO may offer a slightly lower price and leaves Sipho exposed until the vendor loan is repaid. But it keeps the team together and rewards the people who helped build the value. Neither option is right in the abstract; it depends on what Sipho values.`,
            },
            {
              type: "scenario",
              title: "The partner exit",
              situation: `Two partners each own 50% of a Cape Town engineering consultancy. One wants to emigrate and sell her shares. They never signed a shareholders' agreement. She believes her half is worth R6 million; her partner believes it is worth R3.5 million.`,
              question: "What would have prevented this dispute, and what is the best way forward now?",
              options: [
                {
                  text: "Nothing could have prevented it; disputes are inevitable. They should go to court.",
                  quality: "poor",
                  feedback:
                    "Litigation is slow, expensive and destructive for a small firm. Many such disputes are avoidable with a shareholders' agreement that sets out what happens when a partner wants to leave.",
                },
                {
                  text: "A shareholders' agreement with a valuation method and buy-out process would have helped. Now, they could jointly appoint an independent valuer and agree a payment plan, with legal advice.",
                  quality: "best",
                  feedback:
                    "Agreeing a method in advance, before anyone wants to leave, is the best protection. Without one, an independent valuation and a structured payment plan, such as staged payments, is usually the fairest and cheapest way forward.",
                },
                {
                  text: "They should split the difference at R4.75 million without further analysis.",
                  quality: "ok",
                  feedback:
                    "Splitting the difference is quick and may preserve the relationship, but it is arbitrary. An independent valuation gives both partners a defensible basis and reduces the chance of resentment later.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Exit routes include trade sale, MBO, sale to partners, family succession, investor sale and closing well.",
                "Trade buyers may pay more; MBOs offer continuity but often need vendor finance.",
                "Deal structure (upfront, deferred, earn-out, vendor finance) matters as much as headline price.",
                "A shareholders' agreement with a valuation method prevents many partner disputes.",
              ],
            },
          ],
        },
        {
          id: "m5-preparing-for-sale",
          title: "Preparing a business for sale, and closing well",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Buyers check everything. **Due diligence** is the buyer's investigation of the business before completing a deal: financial, tax, legal, contractual, employment and operational. Every problem found becomes a reason to lower the price, add protections or walk away. The best preparation is to do your own due diligence first.`,
            },
            {
              type: "framework",
              title: "The sale-readiness checklist",
              steps: [
                { name: "Financial", description: "Three years of annual financial statements, monthly management accounts, normalisation schedule with evidence, reconciled bank accounts, debtor and creditor listings." },
                { name: "Tax", description: "Tax compliance status in good standing, returns filed and paid, no unresolved disputes. Tax liabilities usually stay with the company in a share sale, so buyers examine them closely." },
                { name: "Legal and corporate", description: "Company registration up to date, share register and MOI in order, shareholders' agreement, minutes of key decisions, licences and permits." },
                { name: "Contracts", description: "Written customer, supplier and lease agreements, with attention to change-of-control clauses that let the other party end the contract if the business is sold." },
                { name: "People", description: "Employment contracts, organogram, key staff retention plans, and a management team that can run the business after you leave." },
                { name: "Operations", description: "Documented processes, systems, asset registers and intellectual property ownership (for example, that the company, not a contractor, owns its software)." },
              ],
            },
            {
              type: "text",
              md: `**Asset sale or share sale?** A buyer can buy the company's shares (taking over the company with all its history, including liabilities) or buy its assets and business (choosing what to take). Sellers often prefer share sales; buyers often prefer asset sales to avoid hidden liabilities. The choice has significant tax consequences for both sides, including capital gains tax, VAT and transfer of employees, and needs professional advice early.

**Tax on the proceeds.** A sale can create a capital gains tax liability for the seller. South African tax law includes specific relief for individuals selling active assets of a small business, including qualifying interests in a company, under certain conditions such as age or ill health and a five-year holding period. At the time of writing (2026), SARS describes a lifetime exclusion of up to **R2.7 million** of capital gains where the business's total assets do not exceed **R15 million**. Conditions are detailed and thresholds change, so check the current rules on sars.gov.za and plan the structure with a registered tax practitioner well before a sale.

**Assemble your team early.** Typical advisers include an accountant, a tax practitioner, a commercial attorney and, for larger deals, a corporate finance adviser or business broker. Agree fees and how they are calculated in advance.

**Confidentiality.** News of a sale can unsettle staff, customers and suppliers, and tip off competitors. Use non-disclosure agreements with potential buyers, share sensitive information in stages, and plan when and how to tell your team.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Closing well when selling is not an option",
              md: `Not every business can or should be sold. If a business depends entirely on its owner's personal skill, or the owner wants a clean finish, an orderly closure can be the right exit. Closing well means: giving customers notice and helping them find alternatives, treating staff fairly and meeting all employment obligations, collecting debtors and paying creditors, selling assets for the best price, settling tax obligations with SARS, and formally deregistering the company with CIPC once its affairs are wound up. An attorney and accountant can guide the correct process. A business closed with its obligations met protects your reputation and your freedom to start again.`,
            },
            {
              type: "scenario",
              title: "The undisclosed SARS issue",
              situation: `A buyer is close to signing for Aqua Pure. Sipho's accountant discovers that two years ago Aqua Pure under-declared PAYE on a bonus payment. The amount is not large, but it has not been corrected. The buyer has not asked about it specifically.`,
              question: "What should Sipho do?",
              options: [
                {
                  text: "Say nothing; the buyer's due diligence should have found it.",
                  quality: "poor",
                  feedback:
                    "Sale agreements normally include warranties that the company's tax affairs are in order. If the issue surfaces later, Sipho could face a claim for damages that far exceeds the original amount, plus a serious loss of trust. Concealment is also an ethical failure.",
                },
                {
                  text: "Correct the issue with SARS through the proper process with the tax practitioner, disclose it to the buyer, and agree how it is handled in the sale agreement.",
                  quality: "best",
                  feedback:
                    "Disclosure and correction remove the uncertainty and protect Sipho from warranty claims. Buyers generally respond far better to a problem raised and resolved by the seller than one they discover. See Ethics & Judgement in Business.",
                },
                {
                  text: "Offer the buyer a small price reduction without explaining why.",
                  quality: "poor",
                  feedback:
                    "This is still concealment. The buyer would sign tax warranties without knowing about a problem Sipho knows about, which is misleading and leaves him exposed to warranty claims. It also leaves the under-declared PAYE uncorrected with SARS. Correct it, disclose it and deal with it in the agreement.",
                },
              ],
            },
            {
              type: "reflection",
              key: "val-exit-preferences",
              prompt: "Imagine your exit in five or ten years. Which route appeals to you most, and why? What would need to be true about your business for that route to be possible?",
            },
            {
              type: "takeaways",
              items: [
                "Do your own due diligence before a buyer does: financial, tax, legal, contracts, people and operations.",
                "Asset versus share sale has major tax and liability consequences; get advice early.",
                "Small business CGT relief exists under specific conditions; check current SARS rules and plan ahead.",
                "Disclose and fix problems rather than hoping a buyer misses them.",
                "Closing well, with all obligations met, is a legitimate and honourable exit.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5-q1",
          prompt: "A seller receives two offers: R10 million with R2 million upfront and R8 million as an earn-out over three years based on profit targets, or R8.5 million paid in full at completion. Which statement is most accurate?",
          options: [
            "The R10 million offer is clearly better",
            "Both are identical in value",
            "The R10 million offer may be worth less, because most of it is uncertain and depends on performance the seller may not control",
            "Earn-outs are always paid in full",
          ],
          correctIndex: 2,
          explanation:
            "Deferred and contingent payments carry risk. R8.5 million in cash today may be worth more than R2 million plus an uncertain R8 million earn-out.",
        },
        {
          id: "m5-q2",
          prompt: "A management team wants to buy a business for R6 million but has only R600 000. Which funding structure is typical of a management buy-out?",
          options: [
            "The managers' own funds, plus third-party debt, plus vendor finance from the seller",
            "The full amount from a crowdfunding campaign",
            "The seller gifts the business to the managers",
            "A government grant for the full price",
          ],
          correctIndex: 0,
          explanation:
            "MBOs usually combine a modest equity contribution from managers, debt from a lender and deferred payment or vendor finance from the seller.",
        },
        {
          id: "m5-q3",
          prompt: "A key customer contract contains a change-of-control clause. Why does this matter in a sale?",
          options: [
            "It guarantees the customer will stay after the sale",
            "It has no relevance to a sale",
            "It increases the value automatically",
            "It may allow the customer to end the contract if ownership changes, which affects the buyer's risk and the price",
          ],
          correctIndex: 3,
          explanation:
            "Change-of-control clauses can let the other party terminate when the business is sold. Buyers will want to know about them and may require the customer's consent.",
        },
        {
          id: "m5-q4",
          prompt: "An owner of a one-person design studio, whose value lies almost entirely in her personal skill, wants to retire. What is often the most realistic exit?",
          options: [
            "A venture capital investment",
            "An orderly closure that meets all obligations, possibly with a transfer of clients or assets to another studio",
            "A listing on a stock exchange",
            "A management buy-out by non-existent staff",
          ],
          correctIndex: 1,
          explanation:
            "Where value depends on the owner personally, little may transfer to a buyer. Closing well, possibly while referring clients or selling assets, is often the realistic route.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa-q1",
        prompt: "A logistics business reports EBITDA of R3 million. The owner pays himself R1.2 million, while a market general manager would cost R800 000. A one-off R250 000 insurance pay-out is included in income. What is normalised EBITDA?",
        options: ["R3.0 million", "R3.15 million", "R2.35 million", "R3.65 million"],
        correctIndex: 1,
        explanation:
          "Add back the R400 000 the owner is overpaid relative to market (R1.2m less R800 000), and remove the R250 000 one-off income: R3 000 000 + R400 000 - R250 000 = R3 150 000.",
      },
      {
        id: "fa-q2",
        prompt: "Using a multiple of 4 times normalised EBITDA of R2.5 million, a business has bank debt of R1.5 million and surplus cash of R300 000. What is the equity value?",
        options: ["R10 million", "R11.8 million", "R8.2 million", "R8.8 million"],
        correctIndex: 3,
        explanation:
          "Enterprise value = 4 × R2.5 million = R10 million. Equity value = R10 million - R1.5 million + R300 000 = R8.8 million.",
      },
      {
        id: "fa-q3",
        prompt: "A buyer's DCF uses a 35% discount rate; the seller's uses 22%. Both use the same cash flow forecast. What explains the difference in their valuations?",
        options: [
          "The buyer sees much more risk, so discounts future cash more heavily and arrives at a lower value",
          "The buyer expects higher growth",
          "Discount rates do not affect value",
          "The seller has made an arithmetic error",
        ],
        correctIndex: 0,
        explanation:
          "The discount rate reflects perceived risk. A higher rate lowers the present value of the same future cash flows.",
      },
      {
        id: "fa-q4",
        prompt: "Which business is most likely to command the highest earnings multiple, all else equal?",
        options: [
          "One where the owner personally handles all sales and key relationships",
          "One where a single customer provides half of revenue",
          "One with 65% contracted recurring revenue, a capable management team and no customer above 10%",
          "One with irregular accounts and personal costs mixed in",
        ],
        correctIndex: 2,
        explanation:
          "Recurring revenue, low concentration and low owner dependence all reduce risk, which buyers reward with a higher multiple.",
      },
      {
        id: "fa-q5",
        prompt: "A start-up with 8 000 000 shares raises R4 million at a pre-money valuation of R16 million. What percentage do the founders own afterwards, if they held all 8 000 000 shares before?",
        options: ["75%", "84%", "80%", "100%"],
        correctIndex: 2,
        explanation:
          "Post-money = R20 million. The investor owns R4m ÷ R20m = 20%, so the founders own 80%. (Price R2 a share; 2 000 000 new shares; 8 000 000 ÷ 10 000 000 = 80%.)",
      },
      {
        id: "fa-q6",
        prompt: "In a Series A, the investor requires a 15% option pool created in the pre-money valuation. Who bears the dilution from the pool?",
        options: [
          "The new investor only",
          "Nobody, because options are not shares",
          "SARS",
          "The existing shareholders, such as founders and earlier investors",
        ],
        correctIndex: 3,
        explanation:
          "A pre-money pool is counted before the investor's money goes in, so its dilution falls on existing shareholders.",
      },
      {
        id: "fa-q7",
        prompt: "An investor owning 30% invested R6 million with a 1x participating liquidation preference. The company sells for R16 million. How much does the investor receive?",
        options: ["R6 million", "R9 million", "R4.8 million", "R16 million"],
        correctIndex: 1,
        explanation:
          "Participating: the investor first takes R6 million, then 30% of the remaining R10 million (R3 million), for R9 million in total.",
      },
      {
        id: "fa-q8",
        prompt: "Which anti-dilution clause is generally least harsh on founders if a later round is priced lower?",
        options: [
          "Broad-based weighted-average anti-dilution",
          "Full-ratchet anti-dilution",
          "A 3x participating preference",
          "There is no difference between them",
        ],
        correctIndex: 0,
        explanation:
          "Weighted-average methods adjust the investor's price moderately, taking account of how many shares were issued at the lower price. Full ratchet reprices fully to the lowest price, which can heavily dilute founders.",
      },
      {
        id: "fa-q9",
        prompt: "A business owner is negotiating a trade sale. Buyer A offers R12 million: R6 million upfront and R6 million as an earn-out based on profit targets over three years, with the buyer controlling operations. Buyer B offers R10 million in full at completion. What should the owner weigh most carefully?",
        options: [
          "Only the headline price",
          "The risk that the earn-out will not be paid in full, given that the buyer controls the business that determines it",
          "Which buyer has the better logo",
          "Nothing; R12 million is clearly better",
        ],
        correctIndex: 1,
        explanation:
          "Earn-outs shift risk to the seller, who loses control over performance. The certainty of R10 million may outweigh the higher but uncertain R12 million.",
      },
      {
        id: "fa-q10",
        prompt: "An owner aged 60 is selling her 100% shareholding in a small company that has traded for 20 years. Which tax point should she raise with a registered tax practitioner early?",
        options: [
          "Whether she must pay VAT on her salary",
          "Whether the sale can be kept from SARS",
          "Whether the buyer pays her personal income tax",
          "Whether she qualifies for small business capital gains relief and how the deal structure (share or asset sale) affects her tax",
        ],
        correctIndex: 3,
        explanation:
          "Specific CGT relief may be available for individuals selling qualifying small business interests, subject to detailed conditions. The deal structure also affects tax for both sides, so early advice matters.",
      },
      {
        id: "fa-q11",
        prompt: "Which action, taken three years before a planned sale, is most likely to increase the value a buyer will pay?",
        options: [
          "Reducing dependence on the owner by appointing and developing a capable general manager",
          "Running more personal expenses through the business to reduce tax",
          "Avoiding written contracts with customers to stay flexible",
          "Taking on a single very large customer for half of revenue",
        ],
        correctIndex: 0,
        explanation:
          "Reducing owner dependence lowers risk and raises the multiple. The other options increase risk or make earnings harder to verify.",
      },
      {
        id: "fa-q12",
        prompt: "Two equal partners have a shareholders' agreement specifying that, if one leaves, the other may buy her shares at a value set by an independent valuer using an agreed method, paid over 24 months. What is the main benefit?",
        options: [
          "It guarantees the highest possible price for the leaving partner",
          "It avoids the need for any valuation",
          "It provides an agreed, fair process and payment plan, reducing the risk of a costly dispute",
          "It allows the remaining partner to set any price",
        ],
        correctIndex: 2,
        explanation:
          "Agreeing the method and process in advance, before anyone wants to leave, makes partner exits faster, fairer and much less likely to end in conflict.",
      },
    ],
  },
};

export default course;
