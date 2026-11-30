import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (checked 30 November 2026)
 * - VAT standard rate 15% (2026/27): SARS Budget 2026 Tax Guide
 *   https://www.sars.gov.za/wp-content/uploads/Docs/Budget/Budget2026/Budget-tax-guide-2026-web-version.pdf VERIFIED
 * - Compulsory VAT registration threshold R2.3 million from 1 April 2026 (mentioned once):
 *   https://www.sars.gov.za/types-of-tax/value-added-tax/register-for-vat/ VERIFIED
 * - Section 65 VAT Act: vendors' advertised and quoted prices must include VAT (or show excl price, VAT and incl price);
 *   a vendor's quote without a VAT statement is deemed to include VAT: SARS VAT 404 Guide for Vendors
 *   https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT404-VAT-404-Guide-for-Vendors.pdf ;
 *   SARS VAT 409 Guide https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT03-VAT-409-Guide-for-Fixed-Property-and-Construction.pdf VERIFIED
 * - Consumer Protection Act 68 of 2008: retailer must display a price (s23(3)); may not charge more than the displayed price (s23(6)(a));
 *   no false, misleading or deceptive representations (s41). Stated in general terms only, no section numbers in learner text:
 *   https://www.gov.za/sites/default/files/32186_467.pdf ; https://thencc.org.za/tribunal-finds-restaurant-10-service-charge-contravenes-the-cpa/ VERIFIED
 * No other volatile figures are stated. All prices and costs in the case are fictional.
 *
 * RUNNING CASE (fictional): Karoo Ridge Coffee Roasters (Pty) Ltd, Gqeberha. Owner Thabo Nkosi. VAT-registered.
 * All figures per month, EXCLUDING VAT unless stated.
 *   Wholesale to cafes: 1 000 kg at R380/kg; variable cost R225/kg (green beans R190, packaging R20, roasting energy R15);
 *       contribution R155/kg = R155 000; CM ratio 40.8%
 *   Retail online 250 g bags: 1 600 at R115 incl VAT = R100 excl; variable R63.50 (beans 47.50, bag and label 9.00,
 *       energy 3.75, payment fees 3.25); contribution R36.50 = R58 400
 *   Barista training: 24 learners at R1 800; variable R250; contribution R1 550 = R37 200
 *   Revenue R583 200; total contribution R250 600; CM ratio 42.97%
 *   Fixed costs excl owner R144 600 (rent 28 000, salaries 72 000, roaster lease 18 000, marketing 10 000, insurance/software/other 16 600)
 *   Owner market-rate salary R45 000 (Thabo draws R35 000) -> fixed costs R189 600
 *   Profit R61 000 (R71 000 on Thabo's actual drawings)
 *   Break-even revenue 189 600 / 0.4297 = R441 240; margin of safety 24.3%
 *   Wholesale-only break-even 189 600 / 155 = 1 223 kg
 *   10% wholesale discount: R342, contribution R117; volume needed 155 000 / 117 = 1 325 kg (+32.5%) ; formula d / (CM - d) = 0.10 / 0.3079
 *   20% retail promo: R80 excl, contribution R16.50; volume needed x2.21 (+121%)
 *   5% wholesale increase: R399, contribution R174; can lose 10.9% of volume and keep contribution (1 - 155/174)
 *   Retail R115 -> R129 incl VAT = R112.17 excl; contribution R48.67; can lose 25% of volume (1 - 36.50/48.67)
 *   Maintenance service: technician salary 22 000 + van and tools 6 000 + overhead share 4 000 = 32 000 / 110 billable h = R291/h
 *       Hourly R650 -> R359/h contribution. Retainer R1 950/month, expected 2.5 h = R727.50 cost -> R1 222.50 margin;
 *       heavy user 5 h = R1 455 cost -> R495 margin
 *   Cafe value: 1 kg = about 55 double shots (18 g) at R38 = R2 090 drinks revenue; coffee cost per drink R380/55 = R6.91
 */

const course: CourseContent = {
  slug: "pricing-for-profit",
  description: `Price is the most powerful number in your business. A small change in price moves your profit far more than the same change in volume or costs, yet most owners set prices once, copy a competitor or add a markup they inherited, and then leave them alone for years. Worse, when sales slow down, the first instinct is to discount, often without knowing how many extra sales that discount needs just to stand still.

**Pricing for Profit** is about the owner's pricing decision. We follow Thabo Nkosi and his business, Karoo Ridge Coffee Roasters in Gqeberha, as he works out what his products and services really cost, including his own time, finds his break-even point, and rethinks how he prices wholesale coffee, retail bags, barista training and a new machine maintenance service. You will see the arithmetic of discounts and price increases, how to price services by the hour, the project or on retainer, and how to package your offer into tiers.

You will also learn to raise prices without losing your best customers, to use pricing psychology in ways that are honest and lawful, and to quote VAT-inclusive prices correctly to consumers. If you want the deeper mechanics of unit economics, the course *Unit Economics & Margins* complements this one. Here the focus is practical: setting, defending and changing the prices on your own price list.`,
  outcomes: [
    "Calculate the full cost of what you sell, including overheads and a fair cost for your own time",
    "Work out contribution margin, break-even revenue and margin of safety for your business",
    "Choose between cost-plus, competitor-based and value-based pricing, and combine them sensibly",
    "Price services by the hour, the project or on retainer, and know when each fits",
    "Calculate how much extra volume a discount requires, and how much volume a price increase can afford to lose",
    "Plan and communicate a price increase, and design packages and tiers that lift average order value",
    "Apply pricing psychology ethically and quote VAT-inclusive prices correctly to consumers",
  ],
  audience: [
    "Owners of small businesses who have never formally reviewed their prices",
    "Service providers and freelancers deciding between hourly, project and retainer pricing",
    "Founders under pressure to discount who want to know what it really costs",
    "Managers in small firms who set or approve prices and quotes",
  ],
  modules: [
    // ---------------- MODULE 1 ----------------
    {
      id: "m1-know-your-real-costs",
      title: "Know Your Real Costs",
      summary:
        "You cannot price for profit until you know what you are really spending. This module builds a full picture of costs, including the owner's own time, and turns it into contribution margin, break-even and margin of safety.",
      lessons: [
        {
          id: "m1-full-costs",
          title: "Direct costs, overheads and your own time",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Ask a small business owner what a product costs and you usually hear the price of the main ingredient or the stock. That is only the start. To price properly you need three layers of cost:

- **Direct (variable) costs**: costs that rise and fall with each unit you sell. Raw materials, packaging, card fees, delivery you pay for, sales commissions.
- **Overheads (fixed costs)**: costs you pay each month whether you sell a lot or a little. Rent, salaries, insurance, software, equipment leases, accounting fees, marketing retainers.
- **Your own time**: the cost most owners leave out. If you work in the business, a fair salary for the role you perform is a real cost, whether or not you pay it to yourself every month.

All figures in this course **exclude VAT** unless we say otherwise. If you are VAT-registered, the VAT you charge is not your revenue and the VAT you pay on costs is claimed back, so neither belongs in your pricing calculations until you set the final consumer price (Module 4).`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Karoo Ridge Coffee Roasters",
              md: `**Thabo Nkosi** founded **Karoo Ridge Coffee Roasters (Pty) Ltd** in Gqeberha five years ago. He buys green coffee beans, roasts them in a leased roaster and sells in three ways:

- **Wholesale** to about 40 independent cafés: around **1 000 kg a month** at **R380 per kg**.
- **Retail** 250 g bags through his website: around **1 600 bags a month** at **R115 including VAT** (R100 excluding VAT).
- **Barista training**: one-day courses, about **24 learners a month** at **R1 800** each.

The business is VAT-registered and has three employees. Thabo set his wholesale price years ago with a simple rule: "twice what the beans cost". Sales are growing, but he feels he is working harder every year for the same money. He wants to know whether his prices are the problem.`,
            },
            {
              type: "table",
              caption: "Karoo Ridge: direct cost per unit (excl VAT)",
              headers: ["Line", "Price", "Direct cost items", "Direct cost per unit"],
              rows: [
                ["Wholesale, per kg", "R380", "Green beans after roast loss R190, packaging R20, roasting energy R15", "R225"],
                ["Retail, per 250 g bag", "R100", "Beans R47.50, bag and label R9.00, energy R3.75, payment fees R3.25", "R63.50"],
                ["Training, per learner", "R1 800", "Coffee, milk, printed materials, lunch", "R250"],
              ],
            },
            {
              type: "text",
              md: `Thabo's monthly **overheads** come to **R144 600**: rent R28 000, three salaries R72 000, the roaster lease R18 000, marketing R10 000, and insurance, software and other costs R16 600.

Then there is Thabo himself. He draws **R35 000** a month. But if he had to hire a general manager to do what he does (buying, roasting, selling, managing staff), it would cost about **R45 000**. For pricing purposes, that **R45 000 is the true cost of his role**. Using the lower figure flatters the business: it makes profits look better than they are and hides the fact that the owner is subsidising the prices with cheap labour.

So the full monthly fixed cost Thabo should cover with his prices is R144 600 + R45 000 = **R189 600**.`,
            },
            {
              type: "framework",
              title: "Building your full cost picture",
              steps: [
                { name: "List direct costs per unit", description: "For each product or service, every cost that would not exist if you did not make that sale. Include payment fees, packaging and delivery you pay for." },
                { name: "Total your monthly overheads", description: "Take the last three to six months of bank statements or management accounts and average them. Include annual costs (insurance, licences) divided by 12." },
                { name: "Put a price on your time", description: "Use what it would cost to employ someone to do your job, not what you happen to draw." },
                { name: "Exclude VAT", description: "Work with VAT-exclusive figures throughout if you are registered; if you are not registered, VAT you pay is part of your cost." },
                { name: "Review twice a year", description: "Supplier prices, rent and wages change. A cost picture from two years ago is a guess." },
              ],
            },
            {
              type: "scenario",
              title: "The owner who works for free",
              situation: `Busisiwe runs a small upholstery business in Pietermaritzburg. Her prices cover materials, her one assistant's wages, rent and electricity, and leave about R8 000 a month, which she takes home. She works six days a week. A friend says her prices are "fine because the business is profitable".`,
              question: "What is the most useful way for Busisiwe to look at her numbers?",
              options: [
                {
                  text: "Her friend is right: any profit means the prices are adequate.",
                  quality: "poor",
                  feedback:
                    "A business that pays its owner R8 000 a month for six days a week is not really profitable. The \"profit\" is mostly an underpaid owner's wage.",
                },
                {
                  text: "Add a fair salary for her role (what it would cost to employ a skilled upholsterer-manager) to her costs, and see whether her prices still cover everything.",
                  quality: "best",
                  feedback:
                    "Right. Once her own time is costed at a fair rate, she will probably find the business is loss-making at current prices. That tells her prices need to rise, or the business model needs to change.",
                },
                {
                  text: "Cut her assistant's hours to increase her own take-home pay.",
                  quality: "ok",
                  feedback:
                    "Cost control matters, but it may reduce capacity and revenue. The first question is whether her prices reflect the full cost of delivering the work, including her own time.",
                },
                {
                  text: "Keep prices low to win more customers; volume will eventually fix it.",
                  quality: "poor",
                  feedback:
                    "If each job does not cover its full cost, more volume means more work for the same or worse result. Volume only helps when each sale makes a real contribution.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Price from three layers of cost: direct costs per unit, monthly overheads and a fair cost for your own time.",
                "Cost your role at what it would cost to employ someone to do it, not at what you draw.",
                "Work with VAT-exclusive figures if you are VAT-registered.",
                "Refresh your cost picture at least twice a year.",
              ],
            },
          ],
        },
        {
          id: "m1-contribution-break-even",
          title: "Contribution margin, break-even and margin of safety",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `**Contribution** is what each sale leaves over after its direct costs, to contribute towards your overheads and then profit:

**Contribution per unit = price - direct cost per unit**

**Contribution margin (CM) ratio = contribution ÷ price**

Contribution is the right lens for pricing decisions because overheads do not change with each extra sale. When you decide whether to accept a lower price, run a promotion or raise prices, contribution tells you what each sale is really worth.`,
            },
            {
              type: "table",
              caption: "Karoo Ridge: monthly contribution (excl VAT)",
              headers: ["Line", "Price", "Direct cost", "Contribution per unit", "CM ratio", "Units", "Total contribution"],
              rows: [
                ["Wholesale (kg)", "R380", "R225", "R155", "40.8%", "1 000", "R155 000"],
                ["Retail (bag)", "R100", "R63.50", "R36.50", "36.5%", "1 600", "R58 400"],
                ["Training (learner)", "R1 800", "R250", "R1 550", "86.1%", "24", "R37 200"],
                ["Total", "", "", "", "43.0%", "", "R250 600"],
              ],
            },
            {
              type: "text",
              md: `Revenue is R380 000 + R160 000 + R43 200 = **R583 200** a month. Total contribution is **R250 600**, a blended CM ratio of **43.0%**. After fixed costs of R189 600 (including Thabo's market-rate salary), monthly profit is **R61 000**.

**Break-even** is the level of sales at which contribution exactly covers fixed costs:

**Break-even revenue = fixed costs ÷ CM ratio** = R189 600 ÷ 0.4297 = about **R441 240** a month.

If Thabo sold only wholesale coffee, he would need R189 600 ÷ R155 = about **1 223 kg** a month to break even.

**Margin of safety** tells you how far sales can fall before you make a loss:

**Margin of safety = (actual revenue - break-even revenue) ÷ actual revenue** = (R583 200 - R441 240) ÷ R583 200 = about **24%**.

In plain language: if Thabo's sales fell by about a quarter with the same mix, he would stop making money. That is a useful number to know before deciding whether a discount is affordable.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why training matters more than it looks",
              md: `Training is only 7% of Karoo Ridge's revenue but 15% of its contribution, because its CM ratio is 86%. Retail looks healthy at R160 000 a month, but at a 36.5% CM ratio it contributes less per rand of sales than any other line. Contribution margin often reorders your view of which products deserve your attention and which prices need work.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Break-even assumes the mix stays the same",
              md: `The R441 240 break-even uses the current blend of wholesale, retail and training. If the mix shifts towards lower-margin retail, break-even rises. Recalculate when the mix changes significantly, and treat break-even as a guide, not a precise line. For a deeper treatment of semi-variable costs and product mix, see *Unit Economics & Margins*.`,
            },
            {
              type: "scenario",
              title: "The big café order",
              situation: `A new café group offers Karoo Ridge an order of 200 kg a month, but only at R300 per kg. Thabo has spare roasting capacity and would not need extra staff. His sales manager says, "R300 is below our full cost per kg once overheads are spread over the volume, so we would lose money."`,
              question: "How should Thabo think about this offer?",
              options: [
                {
                  text: "Reject it: anything below full cost loses money.",
                  quality: "ok",
                  feedback:
                    "Full cost matters for long-run pricing, but overheads do not rise with this order. At R300 the order still contributes R75 per kg. The real question is the effect on existing customers and capacity.",
                },
                {
                  text: "Accept it: it contributes R75 per kg (R15 000 a month) towards fixed costs. But check that existing cafés will not hear about it and demand the same price, and that it does not block better-priced sales.",
                  quality: "best",
                  feedback:
                    "Right. Contribution of (R300 - R225) × 200 = R15 000 a month is real money while capacity is spare. The risks are price leakage to existing customers paying R380, and using capacity he might later need for full-price sales. Terms such as a fixed period or a different blend can limit both.",
                },
                {
                  text: "Accept it and drop all wholesale prices to R300 to stay consistent.",
                  quality: "poor",
                  feedback:
                    "Cutting the price for 1 000 kg of existing sales by R80 per kg would cost R80 000 a month in contribution to gain R15 000. This is the hidden danger of a single low-price deal.",
                },
                {
                  text: "Counter at R380, because that is the list price.",
                  quality: "ok",
                  feedback:
                    "Holding the list price protects consistency, and negotiation is reasonable. But refusing to move at all may lose a profitable order. A middle price or a modified offer (different blend, longer commitment) may work better.",
                },
              ],
            },
            {
              type: "reflection",
              key: "my-break-even",
              prompt: "Estimate your own monthly fixed costs (including a fair salary for yourself) and your blended contribution margin. What is your break-even revenue, and what is your margin of safety today?",
            },
            {
              type: "takeaways",
              items: [
                "Contribution per unit = price minus direct cost; the CM ratio is contribution divided by price.",
                "Break-even revenue = fixed costs divided by the CM ratio; recalculate when your mix changes.",
                "Margin of safety shows how far sales can fall before you make a loss.",
                "Use contribution, not full cost, for short-term decisions about extra orders, but protect your price list.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "A caterer charges R180 per meal. Food and packaging cost R95, delivery costs R15 per meal, and rent is R12 000 a month. What is the contribution per meal?",
          options: [
            "R85",
            "R180",
            "R70",
            "It cannot be calculated without knowing monthly volume",
          ],
          correctIndex: 2,
          explanation:
            "Contribution = price minus direct costs = R180 - R95 - R15 = R70. Rent is a fixed cost and does not enter contribution per unit.",
        },
        {
          id: "m1-q2",
          prompt: "A business has fixed costs of R120 000 a month and a CM ratio of 40%. What is its break-even revenue?",
          options: [
            "R300 000",
            "R48 000",
            "R168 000",
            "R200 000",
          ],
          correctIndex: 0,
          explanation:
            "Break-even revenue = fixed costs ÷ CM ratio = R120 000 ÷ 0.40 = R300 000.",
        },
        {
          id: "m1-q3",
          prompt: "An owner draws R15 000 a month but would need to pay R40 000 to hire someone to do her job. Her business shows a monthly profit of R20 000 after her drawings. What is its profit at a market-rate salary?",
          options: [
            "R20 000",
            "R35 000",
            "R5 000",
            "A loss of R5 000",
          ],
          correctIndex: 3,
          explanation:
            "Replacing R15 000 drawings with a R40 000 market salary adds R25 000 of cost: R20 000 - R25 000 = a loss of R5 000. Her prices are being subsidised by underpaying herself.",
        },
        {
          id: "m1-q4",
          prompt: "Actual revenue is R800 000 and break-even revenue is R600 000. What is the margin of safety?",
          options: [
            "33%",
            "25%",
            "75%",
            "R600 000",
          ],
          correctIndex: 1,
          explanation:
            "Margin of safety = (R800 000 - R600 000) ÷ R800 000 = 25%. Sales can fall by a quarter before the business makes a loss.",
        },
      ],
    },
    // ---------------- MODULE 2 ----------------
    {
      id: "m2-choosing-a-pricing-method",
      title: "Choosing a Pricing Method",
      summary:
        "The three ways businesses set prices (cost-plus, competitor-based and value-based), how to combine them, and how to price services by the hour, the project or on retainer.",
      lessons: [
        {
          id: "m2-cost-plus-and-competitor",
          title: "Cost-plus and competitor-based pricing",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Most small businesses set prices in one of two ways.

**Cost-plus pricing** adds a markup to cost. It is simple, feels fair and guarantees that each sale covers its direct cost. Its weaknesses are serious, though:

- It ignores what customers are willing to pay. You may be leaving money on the table, or pricing yourself out of the market.
- If the "cost" includes overheads spread per unit, the price depends on a volume guess. When volume falls, the cost per unit rises, the formula tells you to raise prices, and you lose more volume.
- It confuses **markup** (profit as a percentage of cost) with **margin** (profit as a percentage of price). A 100% markup is a 50% margin, not a 100% margin.

**Competitor-based pricing** sets your price relative to similar offers: matching, slightly below or slightly above. It keeps you in touch with the market, but it assumes your competitors know their costs and that your offer is the same as theirs. Often neither is true.`,
            },
            {
              type: "table",
              caption: "Markup versus margin",
              headers: ["Markup on cost", "Resulting margin on price"],
              rows: [
                ["25%", "20%"],
                ["50%", "33%"],
                ["69%", "41% (Karoo Ridge wholesale: R225 cost, R380 price)"],
                ["100%", "50%"],
                ["150%", "60%"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Thabo's \"twice the beans\" rule",
              md: `Thabo set his wholesale price at **twice the cost of the green beans**: R190 × 2 = R380 per kg. It felt like a healthy 100% markup. But beans are only part of his direct cost. Add packaging and roasting energy and his direct cost is R225, so his real markup is 69% and his **contribution margin is 40.8%**, not 50%.

When he checks the market, independent roasters in his region sell comparable café blends for **roughly R340 to R420 per kg**, depending on origin, service and consistency. His R380 sits in the middle. Neither method has told him whether R380 is the *right* price, only that it is not unreasonable.`,
            },
            {
              type: "framework",
              title: "Using cost and competitors as guard rails",
              intro: "Cost and competitor prices are useful as limits, not as the answer.",
              steps: [
                { name: "Floor: direct cost", description: "Never price below direct cost per unit except as a deliberate, time-limited decision. Below it, every sale loses money." },
                { name: "Target: full cost plus profit", description: "Over time, your prices must cover direct costs, overheads, your salary and a profit. This tells you whether your current price list can sustain the business." },
                { name: "Context: competitor range", description: "Know where competitors sit and why. Being cheaper or dearer is a choice that needs a reason customers understand." },
                { name: "Ceiling: customer value", description: "The highest price a customer will pay depends on the value they get. That is the subject of the next lesson." },
              ],
            },
            {
              type: "scenario",
              title: "The new competitor",
              situation: `A new roaster opens in Gqeberha and offers cafés coffee at R330 per kg. Three of Thabo's café customers mention it. His wholesale direct cost is R225 per kg and his price is R380. His sales manager wants to match at R330 "before we lose everyone".`,
              question: "What is Thabo's best first move?",
              options: [
                {
                  text: "Match R330 immediately for all café customers.",
                  quality: "poor",
                  feedback:
                    "Matching on 1 000 kg would cut contribution by R50 000 a month (from R155 to R105 per kg). He would need about 48% more volume just to stand still, and he does not know yet whether customers will actually leave.",
                },
                {
                  text: "Find out what the new roaster actually offers (quality, consistency, service, minimum orders), talk to the three cafés about what they value, and decide whether to defend on value or adjust selectively.",
                  quality: "best",
                  feedback:
                    "Right. A competitor's price is only meaningful alongside what it includes. Many cafés stay for consistency, training and support. Understanding that lets Thabo protect his price where his value is clear and respond selectively where it is not.",
                },
                {
                  text: "Ignore it: his customers are loyal.",
                  quality: "ok",
                  feedback:
                    "Many customers are loyal, but ignoring a credible competitor is risky. He should at least understand the threat and make sure his value is visible to customers.",
                },
                {
                  text: "Raise his price to signal premium quality.",
                  quality: "poor",
                  feedback:
                    "A price increase can work when value is clear, but doing it as a reflex, while customers are actively comparing, is likely to push the undecided ones away.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Cost-plus pricing is simple but ignores customer value and can spiral when volumes fall.",
                "Markup (on cost) and margin (on price) are different: a 100% markup is a 50% margin.",
                "Competitor prices give context, not answers; compare what the offer includes, not just the number.",
                "Use direct cost as a floor, full cost plus profit as a target, and customer value as the ceiling.",
              ],
            },
          ],
        },
        {
          id: "m2-value-based-pricing",
          title: "Value-based pricing: what is it worth to the customer?",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `**Value-based pricing** starts at the other end: what is this worth to the customer, compared with their next best alternative? Your price then sits somewhere between your cost (the floor) and that value (the ceiling). The gap between them is where profit comes from, and how much of it you capture depends on how well you understand and communicate the value.

Value is not only the product. It includes reliability, convenience, speed, the risk you remove, the results you help the customer achieve and the hassle you save them. Business customers think about value in rands: more revenue, lower costs, less downtime, less waste. Consumers think about it in terms of quality, experience, status, convenience and trust.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "What Thabo's coffee is worth to a café",
              md: `One kilogram of coffee makes about **55 double-shot drinks** (at 18 g each). At a typical café price of **R38** a drink, that kilogram generates about **R2 090** of drinks revenue for the café. Karoo Ridge's coffee costs the café about **R6.91 per drink** (R380 ÷ 55).

If Thabo raised his price by R20 per kg, the café's coffee cost per drink would rise by about **36 cents**. What the café really cares about is that every cup tastes the same, that the machine works on a Saturday morning and that new baristas know how to dial in the grinder. A day without espresso costs a busy café several thousand rand in lost sales. Seen through the café's eyes, consistency, training and support are worth far more than a few rand per kilogram.`,
            },
            {
              type: "framework",
              title: "Finding the value: four questions",
              steps: [
                { name: "What is the customer's next best alternative?", description: "Another supplier, doing it themselves, or doing nothing. Your value is the difference between your offer and that alternative." },
                { name: "Which outcomes matter to them?", description: "For businesses: revenue, cost, time, risk. For consumers: quality, convenience, experience, confidence. Ask them directly." },
                { name: "Can you put a rand figure on it?", description: "Lost sales from downtime, hours saved, waste avoided. Even a rough number changes the conversation." },
                { name: "How will you show it?", description: "Case examples, testimonials, guarantees and clear descriptions of what is included. Value the customer cannot see is value you cannot charge for." },
              ],
            },
            {
              type: "text",
              md: `Value-based pricing does not mean charging every customer the maximum. It means **pricing with the customer's value in view**, so you stop underpricing the things that matter most to them and stop bundling expensive extras that they do not care about. It also points to **segmentation**: different customers value different things, which leads to the packages and tiers in Module 4.

It requires conversations. Ask customers why they chose you, what would make them leave, what problems they still have and what those problems cost them. Five honest customer conversations often reveal more about pricing than a year of watching competitors.`,
            },
            {
              type: "scenario",
              title: "Pricing the training",
              situation: `Thabo's barista training costs R1 800 per learner. Two café owners have told him that new baristas trained by him waste far less milk and coffee in their first month, and that the course paid for itself within weeks. A competitor's online barista course costs R650. Thabo wonders whether to cut his price to compete.`,
              question: "What does a value-based view suggest?",
              options: [
                {
                  text: "Cut to about R700 so that he is close to the online course.",
                  quality: "poor",
                  feedback:
                    "The online course is not the same alternative: it does not offer hands-on practice on a real machine. Cutting to R700 would sacrifice most of an 86% margin on a product customers already say pays for itself.",
                },
                {
                  text: "Keep or test a higher price, and make the value visible: describe the hands-on format and share café owners' results on reduced waste and faster onboarding.",
                  quality: "best",
                  feedback:
                    "Right. The customer evidence points to value well above the price. Communicating that value, and perhaps testing a modest increase, is likely to grow profit without hurting demand from cafés that understand the benefit.",
                },
                {
                  text: "Keep R1 800 and say nothing about the competitor.",
                  quality: "ok",
                  feedback:
                    "Holding the price is reasonable, but it misses the opportunity to communicate value and to test whether customers would pay more.",
                },
                {
                  text: "Double the price immediately, since value is so high.",
                  quality: "poor",
                  feedback:
                    "Value is high for some cafés, but a sudden doubling ignores price sensitivity among smaller customers. Test a change and segment where possible, rather than making a large untested jump.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Value-based pricing sets price between your cost and the value to the customer compared with their next best alternative.",
                "Value includes reliability, support, convenience and risk reduction, not just the product.",
                "Put a rand figure on the customer's outcomes where you can, and make the value visible.",
                "Talk to customers: their reasons for buying are your best pricing data.",
              ],
            },
          ],
        },
        {
          id: "m2-pricing-services",
          title: "Pricing services: hourly, project or retainer",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Services add a twist: what you sell is time and expertise, and time cannot be stored. An unsold hour today is gone forever. Before choosing a pricing model, you need one number: the **full cost of a billable hour**.

**Full cost per billable hour = (salary of the person delivering + their direct costs + their share of overheads) ÷ billable hours per month**

Billable hours are always far fewer than working hours. Travel, admin, quoting, training and quiet days all eat into them. Many service businesses find that 60% to 75% of working time is genuinely billable, but you should measure your own.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Karoo Ridge launches machine maintenance",
              md: `Cafés keep asking Thabo to help when their espresso machines play up, so he plans to employ a technician. The technician's salary would be **R22 000** a month, a van and tools about **R6 000**, and a share of office overheads about **R4 000**: **R32 000** a month in total. Of roughly 170 working hours a month, Thabo estimates **110** will be billable once travel and admin are taken out.

Full cost per billable hour = R32 000 ÷ 110 = about **R291**.`,
            },
            {
              type: "table",
              caption: "Three ways to price the maintenance service",
              headers: ["Model", "How it works", "Good for", "Watch out for"],
              rows: [
                ["Hourly (R650 per hour, parts extra)", "Customer pays for time used", "Unpredictable, one-off work; scope impossible to define", "Penalises efficiency; customers hesitate to call; revenue swings with demand"],
                ["Project (fixed price)", "Fixed price for a defined job, e.g. an annual deep service", "Well-defined, repeatable work", "Underquoting when scope creeps; needs clear inclusions and exclusions"],
                ["Retainer (R1 950 per month)", "Monthly fee for a defined level of service: one preventative visit plus priority callouts up to 2 hours", "Ongoing needs where reliability matters to the customer", "Heavy users; must define limits and what happens beyond them"],
              ],
            },
            {
              type: "text",
              md: `**The hourly maths.** At R650 an hour, each billable hour contributes R650 - R291 = **R359**. But revenue only arrives when cafés call, and the technician's cost is the same whether he is busy or not.

**The retainer maths.** Thabo expects an average retainer café to use about **2.5 hours** a month (a 1.5-hour preventative visit and an hour of callouts). Cost: 2.5 × R291 = R727.50, leaving **R1 222.50** of margin on R1 950. Even a heavy user who uses the full 5 hours (visit plus maximum callouts plus some overrun) costs about R1 455, still leaving R495. Twenty retainer cafés would bring R39 000 a month of predictable revenue, more than covering the technician's R32 000.

For the café, the retainer turns an unpredictable cost into a fixed monthly one, and it buys priority: the thing they value most when the machine fails on a Saturday. For Karoo Ridge, it smooths revenue and deepens the relationship that keeps them buying coffee.`,
            },
            {
              type: "framework",
              title: "Choosing a service pricing model",
              steps: [
                { name: "Can you define the scope?", description: "If yes, a project price rewards your efficiency. If no, hourly or a retainer with clear limits is safer." },
                { name: "Is the need ongoing?", description: "Recurring needs suit retainers, which give the customer predictability and you steady revenue." },
                { name: "Who carries the risk?", description: "Hourly puts the risk of overruns on the customer; fixed price puts it on you. Price the risk you take on." },
                { name: "Does the model reward the right behaviour?", description: "Hourly can reward slowness. Retainers reward prevention. Choose the model that aligns your incentive with the customer's outcome." },
                { name: "Write it down", description: "Every model needs written inclusions, exclusions, response times and what happens beyond the limits." },
              ],
            },
            {
              type: "scenario",
              title: "The website designer's quote",
              situation: `Kamogelo, a freelance web designer, usually charges R550 an hour. A client asks for a quote for a five-page website. Kamogelo estimates 30 hours, but past projects have often run to 45 hours because clients keep requesting changes. The client says they want "a fixed price, no surprises".`,
              question: "Which approach best balances Kamogelo's risk and the client's wishes?",
              options: [
                {
                  text: "Quote 30 hours × R550 = R16 500 fixed, and absorb any overruns to keep the client happy.",
                  quality: "poor",
                  feedback:
                    "On past experience she would deliver 45 hours for R16 500, an effective rate of about R367 an hour. Fixed pricing without scope control transfers all the risk to her.",
                },
                {
                  text: "Quote a fixed project price that reflects the value and realistic effort, with a written scope including two rounds of revisions, and a stated rate for extra changes.",
                  quality: "best",
                  feedback:
                    "Right. The client gets certainty for the defined scope; Kamogelo is protected against scope creep and rewarded for working efficiently. The written change rate makes extra requests a conscious choice rather than an argument.",
                },
                {
                  text: "Refuse a fixed price and insist on hourly billing.",
                  quality: "ok",
                  feedback:
                    "Hourly billing protects her, but the client has said certainty matters. She may lose the job, or start the relationship with tension. A well-scoped fixed price usually serves both sides better.",
                },
                {
                  text: "Quote 45 hours × R550 = R24 750 fixed with no scope limits.",
                  quality: "ok",
                  feedback:
                    "This prices in the historical overrun, which is sensible, but without a written scope the project can still grow beyond 45 hours. Scope and change terms matter as much as the number.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Know your full cost per billable hour, based on realistic billable hours, not total working hours.",
                "Hourly suits undefined work; project pricing suits defined work; retainers suit ongoing needs where reliability matters.",
                "Every model needs written inclusions, exclusions and terms for extra work.",
                "Choose the model whose incentives match the outcome the customer wants.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "A product costs R60 and sells for R100. What are the markup and the margin?",
          options: [
            "Markup 40%, margin 67%",
            "Markup 67%, margin 40%",
            "Both 40%",
            "Markup 60%, margin 40%",
          ],
          correctIndex: 1,
          explanation:
            "Markup = profit ÷ cost = R40 ÷ R60 = 67%. Margin = profit ÷ price = R40 ÷ R100 = 40%.",
        },
        {
          id: "m2-q2",
          prompt: "A bookkeeping firm's staff member costs R28 000 a month including her share of overheads and has 100 billable hours. Which hourly rate covers her full cost and leaves a margin of about 40% of the price?",
          options: [
            "R280",
            "R392",
            "R700",
            "R467",
          ],
          correctIndex: 3,
          explanation:
            "Full cost per billable hour = R28 000 ÷ 100 = R280. For a 40% margin on price, price = cost ÷ (1 - 0.40) = R280 ÷ 0.60 = about R467. (R392 is a 40% markup, which gives only a 29% margin.)",
        },
        {
          id: "m2-q3",
          prompt: "A plumbing business offers office parks a monthly fee covering a preventative inspection and priority callouts up to three hours. Which pricing model is this, and what is its main risk?",
          options: [
            "A retainer; the main risk is heavy users, so the limits and the charges beyond them must be clearly defined",
            "Hourly pricing; the main risk is clients calling too rarely",
            "Cost-plus pricing; the main risk is competitor undercutting",
            "Project pricing; the main risk is unclear invoices",
          ],
          correctIndex: 0,
          explanation:
            "A fixed monthly fee for a defined level of ongoing service is a retainer. Its main risk is customers who use far more than average, so limits and overage terms matter.",
        },
        {
          id: "m2-q4",
          prompt: "A security installer finds that one alarm upgrade saves a client roughly R30 000 a year in insurance premiums and losses. His cost to install is R6 000 and competitors charge about R9 000. What does value-based pricing suggest?",
          options: [
            "Price at R6 600, cost plus 10%",
            "Price at R30 000, the full annual value",
            "Price somewhere above the competitor range if he can show the savings, while leaving the client a clear net benefit",
            "Price below R9 000 to win on price",
          ],
          correctIndex: 2,
          explanation:
            "Value-based pricing sits between cost and the customer's value. If he can demonstrate the savings, a price above competitors can still leave the client well ahead. Capturing the full R30 000 would leave the client no reason to buy.",
        },
      ],
    },
    // ---------------- MODULE 3 ----------------
    {
      id: "m3-discounts-and-increases",
      title: "Discounts and Price Increases",
      summary:
        "The arithmetic every owner should know before discounting: how much extra volume a discount needs. Then the opposite move: how much volume a price increase can afford to lose, and how to communicate one.",
      lessons: [
        {
          id: "m3-real-cost-of-a-discount",
          title: "The real cost of a discount",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A discount comes straight out of contribution. Your direct costs do not fall when you cut the price, so every rand of discount is a rand less towards overheads and profit. That is why a modest-sounding discount can need a surprisingly large increase in volume just to keep you where you were.

The formula:

**Volume increase needed to keep the same contribution = discount ÷ (CM ratio - discount)**

where the discount and the CM ratio are both expressed as percentages of the original price.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "A café group asks for 10% off",
              md: `A group that buys a large share of Thabo's wholesale coffee asks for **10% off** across the board. Wholesale contribution is R155 on a R380 price, a CM ratio of **40.8%**.

- New price: R380 × 0.90 = **R342**. New contribution: R342 - R225 = **R117** per kg.
- To earn the same R155 000 a month on wholesale, Thabo would need R155 000 ÷ R117 = **1 325 kg**, up from 1 000 kg.
- That is a volume increase of **32.5%**. The formula agrees: 10% ÷ (40.8% - 10%) = 32.5%.

A 10% discount needs almost a third more volume just to stand still.`,
            },
            {
              type: "table",
              caption: "Extra volume needed to keep the same contribution",
              headers: ["Discount", "CM ratio 30%", "CM ratio 40%", "CM ratio 50%", "CM ratio 60%"],
              rows: [
                ["5%", "+20%", "+14%", "+11%", "+9%"],
                ["10%", "+50%", "+33%", "+25%", "+20%"],
                ["15%", "+100%", "+60%", "+43%", "+33%"],
                ["20%", "+200%", "+100%", "+67%", "+50%"],
                ["25%", "+500%", "+167%", "+100%", "+71%"],
              ],
            },
            {
              type: "text",
              md: `Read across the table and the pattern is clear: **the lower your margin, the more dangerous discounts become.** A 20% discount on a 30% margin product needs three times the volume.

Thabo's online retail line shows the risk. Its CM ratio is **36.5%** (R36.50 on R100 excluding VAT). His marketing agency suggests a **20% off** weekend promotion. At R80 excluding VAT, contribution falls to **R16.50** a bag. To make the same contribution, he would need to sell R36.50 ÷ R16.50 = **2.2 times** as many bags, an increase of **121%**. Most promotions do not more than double sales, and part of what they do sell is to customers who would have bought anyway at full price.`,
            },
            {
              type: "framework",
              title: "Before you discount: five checks",
              steps: [
                { name: "Do the maths", description: "Calculate the volume increase needed with the formula. Write it down before you agree." },
                { name: "Who gets it?", description: "Discounts to customers who would have bought anyway are pure cost. Target new customers, slow periods or specific volume commitments." },
                { name: "What do you get in return?", description: "Trade a discount for something of value: a longer contract, a larger minimum order, faster payment, a case study or a referral." },
                { name: "Will it become the new price?", description: "Customers anchor on discounted prices. Frequent promotions train them to wait." },
                { name: "Is there a better alternative?", description: "Adding value (a free training session, faster delivery, a bonus item with high perceived value and low cost) often protects margin better than cutting price." },
              ],
            },
            {
              type: "scenario",
              title: "The 10% request",
              situation: `The café group buys 300 kg a month from Karoo Ridge and asks for 10% off "or we will look at other options". Thabo values the account but knows that 300 kg at R342 instead of R380 costs him R11 400 a month in contribution.`,
              question: "What is the best way for Thabo to respond?",
              options: [
                {
                  text: "Agree immediately: losing 300 kg would be worse than the discount.",
                  quality: "ok",
                  feedback:
                    "Losing the account entirely would cost R46 500 a month in contribution (300 × R155), so keeping it matters. But agreeing at once gives away R11 400 a month without testing whether the threat is real or getting anything in return.",
                },
                {
                  text: "Offer a smaller discount in exchange for something valuable, such as a 12-month commitment to a higher minimum volume and faster payment terms, or added value like a quarterly training session.",
                  quality: "best",
                  feedback:
                    "Right. Trading concessions protects margin and strengthens the relationship. For example, a 5% discount (R5 700 a month) tied to a 400 kg minimum would actually increase contribution, because 400 kg at R136 = R54 400 against R46 500 today.",
                },
                {
                  text: "Refuse outright and tell them the price is the price.",
                  quality: "ok",
                  feedback:
                    "Holding firm can work if his value is clear, but an outright refusal without exploring their needs risks losing a large account. A trade-based response is usually stronger.",
                },
                {
                  text: "Agree to 10%, and quietly reduce quality to recover the margin.",
                  quality: "poor",
                  feedback:
                    "Secretly reducing quality destroys the consistency cafés value most and damages trust when they notice. It can also amount to misrepresentation.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Discounts come straight out of contribution; direct costs do not fall when the price does.",
                "Volume needed to stand still = discount ÷ (CM ratio - discount).",
                "The lower your margin, the more dangerous discounts become.",
                "Trade any discount for something of value: commitment, volume, payment terms or a referral.",
              ],
            },
          ],
        },
        {
          id: "m3-raising-prices",
          title: "Raising prices and communicating it",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The discount arithmetic works in reverse, and in your favour. A price increase adds straight to contribution, so you can **lose some volume and still be better off**.

**Maximum volume you can lose and keep the same contribution = increase ÷ (CM ratio + increase)**

Take Thabo's wholesale coffee. A **5% increase** takes the price from R380 to **R399** and contribution from R155 to **R174** per kg. To earn the same R155 000, he would need only R155 000 ÷ R174 = 891 kg. He could lose up to **10.9%** of his volume and be no worse off. In practice, a modest, well-explained increase rarely loses anything like that.

Many small businesses go years without raising prices while their own costs rise every year. Each year without an increase is, in effect, a discount.`,
            },
            {
              type: "framework",
              title: "Planning a price increase",
              steps: [
                { name: "Know the numbers", description: "Calculate the volume you can afford to lose. It usually gives you more courage than you expect." },
                { name: "Segment your customers", description: "Customers who value you most and use you most may accept increases readily. Unprofitable small accounts may need larger increases or minimums." },
                { name: "Give notice", description: "Business customers need time to adjust their own prices and budgets. Thirty to sixty days is common; check your contracts for required notice periods." },
                { name: "Explain, briefly and honestly", description: "Rising input costs, improved service, investment in quality. Do not apologise excessively or over-justify." },
                { name: "Make it regular", description: "Small annual increases are easier to accept than rare large ones. Put an annual review in your calendar." },
                { name: "Equip your team", description: "Whoever speaks to customers should know the reason, the date and what flexibility, if any, they have." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Thabo's notice to cafés",
              md: `Thabo writes to his café customers on 1 February, giving 60 days' notice of a 5% increase from 1 April:

> *"From 1 April our wholesale price for the House Blend will move from R380 to R399 per kg, excluding VAT. Green coffee prices and our roasting costs have risen over the past year, and we have chosen to keep investing in consistency and in the free dialling-in support you rely on. This is our first increase in eighteen months. If you would like to talk about your volumes or about our new maintenance retainer, I am happy to visit."*

The message is short, gives the new price and date, explains the reason in one sentence, reminds them of the value and opens a conversation. It does not apologise, and it does not invite a negotiation on the increase itself.`,
            },
            {
              type: "scenario",
              title: "The nervous increase",
              situation: `Fatima runs a small accounting practice serving 60 small businesses on monthly fees. She has not raised fees in three years, while salaries and software costs have risen by about 20%. Her CM ratio has fallen to 35%. She is afraid that any increase will make clients leave.`,
              question: "What is the best approach for Fatima?",
              options: [
                {
                  text: "Keep fees unchanged; losing even one client would hurt.",
                  quality: "poor",
                  feedback:
                    "Her costs have risen 20% while fees stayed flat: she has been giving an effective discount every year. With a 35% CM ratio, a 10% increase lets her lose up to 22% of fee volume (0.10 ÷ 0.45) and still earn the same contribution.",
                },
                {
                  text: "Raise fees by 25% in one step to catch up, without notice.",
                  quality: "poor",
                  feedback:
                    "A sudden large increase without notice damages trust and is most likely to trigger departures. If she must catch up, a clear notice period and perhaps two steps are safer.",
                },
                {
                  text: "Do the arithmetic, then give clients 60 days' written notice of a meaningful increase (for example 10%), with a brief reason, and commit to an annual review from now on.",
                  quality: "best",
                  feedback:
                    "Right. The numbers show she can afford to lose some clients, notice gives clients time to adjust, and a regular annual review prevents the gap from opening again. She might also review her smallest, most demanding clients separately.",
                },
                {
                  text: "Keep fees the same but quietly reduce the service level.",
                  quality: "poor",
                  feedback:
                    "Reducing scope can be a legitimate way to restore margin if it is agreed openly, but doing it quietly means clients keep paying for service they no longer receive. That misleads them, can breach the engagement terms and destroys trust when they notice. It is the same mistake as quietly cutting quality. Transparent pricing is better.",
                },
              ],
            },
            {
              type: "reflection",
              key: "price-increase-plan",
              prompt: "When did you last raise your prices? Calculate how much volume you could lose after a 5% increase on your main product, and draft the first two sentences of your notice to customers.",
            },
            {
              type: "takeaways",
              items: [
                "A price increase adds straight to contribution: you can lose some volume and still earn more.",
                "Maximum volume you can lose = increase ÷ (CM ratio + increase).",
                "Give notice, explain briefly and honestly, and remind customers of the value.",
                "Small regular increases beat rare large ones; not raising prices while costs rise is a hidden discount.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "A product has a CM ratio of 50%. By how much must volume rise to keep the same contribution after a 10% discount?",
          options: [
            "10%",
            "20%",
            "25%",
            "50%",
          ],
          correctIndex: 2,
          explanation:
            "Volume increase = discount ÷ (CM ratio - discount) = 10% ÷ (50% - 10%) = 25%.",
        },
        {
          id: "m3-q2",
          prompt: "A retailer with a 25% CM ratio runs a 20% off sale. What happens to contribution per unit?",
          options: [
            "It falls by 80%, from 25% of the original price to 5%",
            "It falls by 20%",
            "It stays the same because volume rises",
            "It falls by 45%",
          ],
          correctIndex: 0,
          explanation:
            "Contribution falls from 25% of the original price to 5% (25% - 20%), an 80% drop. Volume would need to rise fivefold (to 25 ÷ 5 = 5 times) to keep the same total contribution.",
        },
        {
          id: "m3-q3",
          prompt: "A business with a 40% CM ratio raises prices by 8%. What is the most volume it can lose and still earn the same total contribution?",
          options: [
            "8%",
            "20%",
            "40%",
            "About 16.7%",
          ],
          correctIndex: 3,
          explanation:
            "Maximum volume loss = increase ÷ (CM ratio + increase) = 8% ÷ 48% = about 16.7%.",
        },
        {
          id: "m3-q4",
          prompt: "A large customer asks for a 7% discount. Which response best protects the business's profit?",
          options: [
            "Agree, because large customers always deserve discounts",
            "Offer a smaller discount in exchange for a longer commitment, higher minimum order or faster payment",
            "Refuse and end the conversation",
            "Agree and recover the margin by delivering later",
          ],
          correctIndex: 1,
          explanation:
            "Trading a concession for something valuable (commitment, volume, payment terms) protects contribution and strengthens the relationship. Unconditional discounts are pure cost.",
        },
      ],
    },
    // ---------------- MODULE 4 ----------------
    {
      id: "m4-packaging-psychology-vat",
      title: "Packaging, Psychology and the Price Tag",
      summary:
        "How tiers and packages help different customers choose, how to use pricing psychology honestly, and how to show VAT-inclusive prices correctly to consumers and quote clearly to businesses.",
      lessons: [
        {
          id: "m4-packaging-and-tiers",
          title: "Packaging and tiers",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Not every customer values the same things. A single price for a single offer forces you to choose between pricing for the customers who value you most (and losing the rest) or pricing for the most price-sensitive (and undercharging the rest). **Packages and tiers** solve this by letting customers choose the level of value they want.

The classic structure is **good, better, best**:

- **Good**: the core offer at an accessible price. It wins price-sensitive customers and sets a floor.
- **Better**: the core plus the extras most customers value. Designed to be the most popular choice.
- **Best**: everything, for customers who want the most value, priority or convenience. It also makes "Better" look reasonable by comparison.`,
            },
            {
              type: "table",
              caption: "Karoo Ridge café partner tiers (excl VAT)",
              headers: ["Tier", "What is included", "Price"],
              rows: [
                ["Essential", "House Blend coffee, standard delivery", "R399 per kg"],
                ["Partner", "Coffee, plus one free barista training place per quarter and free dialling-in visits; minimum 40 kg a month", "R415 per kg"],
                ["Premium", "Partner benefits, plus the maintenance retainer, a seasonal single-origin and priority delivery; minimum 80 kg a month", "R440 per kg"],
              ],
            },
            {
              type: "text",
              md: `Look at what the tiers do for Thabo. The Partner tier adds **R16 per kg**; at 40 kg that is R640 a month, for a training place that costs him R250 in direct costs once a quarter (about R83 a month) and support visits he was largely giving away free already. The Premium tier adds R41 per kg; at 80 kg that is R3 280 a month, which covers the R1 950 retainer value plus priority delivery and a seasonal coffee. The minimums encourage cafés to consolidate their buying with him.

Just as important, tiers change the customer's question from "Should I buy from Karoo Ridge?" to "Which Karoo Ridge option suits me?"`,
            },
            {
              type: "framework",
              title: "Designing tiers that work",
              steps: [
                { name: "Start from customer segments", description: "Group customers by what they value (price, support, convenience, status), not by what you find easy to package." },
                { name: "Keep it to three", description: "Three options are easy to compare. More creates confusion and slows decisions." },
                { name: "Make the differences meaningful", description: "Each step up must add something customers genuinely want, preferably with high perceived value and low cost to you." },
                { name: "Check the margin on every tier", description: "Calculate contribution for each tier. The most popular tier should also be one of your most profitable." },
                { name: "Watch what people choose", description: "If nearly everyone picks the cheapest tier, the upper tiers are not adding enough value, or the gaps are too large." },
              ],
            },
            {
              type: "scenario",
              title: "The cleaning company's packages",
              situation: `Nandi's office-cleaning business charges a flat R4 500 a month per office. Some clients want only basic cleaning and complain the price is high; others keep asking for extras (window cleaning, sanitising, weekend call-outs) and expect them included. Her margins are shrinking.`,
              question: "What would help Nandi most?",
              options: [
                {
                  text: "Cut the flat fee to R3 900 to stop the complaints.",
                  quality: "poor",
                  feedback:
                    "This reduces revenue from every client, including those who happily pay R4 500 and want more. It fixes nothing about the clients who expect free extras.",
                },
                {
                  text: "Create three clear packages, for example basic, standard (with sanitising) and premium (with windows and weekend call-outs), and price each to protect her margin.",
                  quality: "best",
                  feedback:
                    "Right. Price-sensitive clients can choose basic, those who want more pay for it, and extras stop being given away. She should check the contribution of each package and make sure the middle option is attractive and profitable.",
                },
                {
                  text: "Keep the flat fee but start charging for every small extra request.",
                  quality: "ok",
                  feedback:
                    "Charging for extras protects margin, but without a clear structure it can feel petty to clients and creates constant small negotiations. Packages make the choices explicit upfront.",
                },
                {
                  text: "Offer ten different packages so every client gets exactly what they want.",
                  quality: "poor",
                  feedback:
                    "Too many options confuse clients and complicate operations. Three well-designed tiers usually cover most needs.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Tiers let different customers choose the value they want, instead of forcing one price on everyone.",
                "Good, better, best: an accessible core, a popular middle and a full-value top tier.",
                "Each step up should add genuine value at low cost to you; check the contribution of every tier.",
                "Watch which tiers customers choose and adjust.",
              ],
            },
          ],
        },
        {
          id: "m4-pricing-psychology",
          title: "Pricing psychology, used ethically",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `People do not judge prices in isolation. They compare them with reference points, read meaning into how they are presented and react to framing. Used honestly, these effects help customers understand and choose. Used dishonestly, they mislead, damage trust and can break the law.

A few effects are worth knowing:

- **Anchoring**: the first price a customer sees shapes how they judge the rest. Showing the Premium tier first makes Partner look reasonable.
- **Charm pricing**: prices just below a round number (R129 rather than R130) are often perceived as noticeably lower. It is widely used in retail; in premium or professional services, round numbers can feel more confident.
- **Bundling**: combining items into one price makes the value easier to judge and reduces item-by-item comparison.
- **Framing**: "R13 a day" may feel easier than "R390 a month", and "save R200" may motivate more than "10% off", depending on the amounts.
- **Defaults and the middle option**: many buyers choose the middle of three options, which is why the middle tier should be the one you most want to sell.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Thabo's retail price review",
              md: `Thabo's 250 g retail bag sells for **R115 including VAT** (R100 excluding VAT). Competing speciality roasters charge R120 to R150. He tests **R129 including VAT** for a month, with a clearer product page explaining roast dates, origin and free brewing guides.

At R129, the price excluding VAT is **R112.17** and contribution rises from R36.50 to **R48.67** a bag. He could lose up to 25% of bag sales and still earn the same contribution (1 - R36.50 ÷ R48.67). In the test month, bag sales fall by about 6%, so total retail contribution rises. He keeps the new price.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Where psychology becomes deception",
              md: `South African consumer protection law prohibits false, misleading or deceptive representations to consumers, requires retailers to display prices, and generally prevents you charging more than the displayed price. In pricing, that rules out:

- **Fake "was" prices**: showing a higher previous price that was never genuinely charged, to make a "sale" look bigger.
- **False scarcity or urgency**: "only 2 left" or countdown timers that are not true.
- **Drip pricing**: adding compulsory fees at checkout that were not included in the displayed price.
- **Hidden conditions**: "from" prices that almost nobody can actually get.

The test is simple: would the customer feel misled if they knew the full facts? If yes, do not do it. See *Legal Essentials for Owners* for the wider consumer law picture.`,
            },
            {
              type: "scenario",
              title: "The Black Friday banner",
              situation: `Thabo's marketing agency proposes a Black Friday campaign: show retail bags as "Was R169, now R129, 24 hours only". The bags have never sold at R169; R129 is the normal price. The agency says "everyone does it".`,
              question: "What should Thabo do?",
              options: [
                {
                  text: "Run it: it is standard practice and customers know it is marketing.",
                  quality: "poor",
                  feedback:
                    "Stating a previous price that was never charged is a false representation to consumers. It risks action under consumer protection law and, if customers notice, lasting damage to trust.",
                },
                {
                  text: "Run it but change \"24 hours only\" to \"limited time\".",
                  quality: "poor",
                  feedback:
                    "The core problem is the fake \"was\" price, not the time limit. Softening the wording does not fix a false reference price.",
                },
                {
                  text: "Reject the fake reference price; if he wants a promotion, offer a genuine benefit, such as a real discount he has calculated, or a free brewing guide or bonus sample with each order.",
                  quality: "best",
                  feedback:
                    "Right. Honest promotions can still be attractive. A genuine time-limited offer, with the discount maths done first, or a value-add with low cost to him keeps trust intact and stays within the law.",
                },
                {
                  text: "Skip Black Friday completely; all promotions are risky.",
                  quality: "ok",
                  feedback:
                    "Not discounting is a legitimate choice, especially for a premium brand, but honest promotions are not inherently risky. He can take part without misleading anyone if he chooses to.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Anchoring, charm prices, bundling, framing and the middle option all shape how customers judge prices.",
                "Use these effects to make value clear and choices easier, never to mislead.",
                "Fake \"was\" prices, false urgency, drip pricing and hidden conditions are deceptive and can breach consumer protection law.",
                "Test price changes, measure the result, and keep what works.",
              ],
            },
          ],
        },
        {
          id: "m4-vat-inclusive-pricing",
          title: "VAT-inclusive pricing and clear quotes",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `If your business is VAT-registered, the price you show consumers must include VAT. The VAT Act requires vendors' advertised and quoted prices for taxable supplies to include VAT, or to show the price excluding VAT, the VAT and the total. At the time of writing the standard VAT rate is **15%**. SARS's guidance also says that if a vendor's quote does not state whether VAT is included, the price is **deemed to include VAT**, so an unclear quote can cost you 15% of the price.

The two calculations every owner should know:

- **From excluding to including VAT**: multiply by 1.15. R100 excl VAT becomes R115 incl VAT.
- **From including to excluding VAT**: divide by 1.15. R129 incl VAT is R112.17 excl VAT. The VAT inside an inclusive price is 15/115 of it.`,
            },
            {
              type: "table",
              caption: "Who sees which price",
              headers: ["Customer", "What to show", "Why"],
              rows: [
                ["Consumers (Thabo's online shop, training for individuals)", "The VAT-inclusive price as the main price", "Consumers cannot claim VAT back; the law requires vendors to show VAT-inclusive prices"],
                ["VAT-registered businesses (cafés)", "Prices clearly marked \"excl VAT\", with VAT and the total shown on quotes and invoices", "They claim the VAT back, so they compare excluding-VAT prices; clear labelling prevents disputes"],
                ["Mixed customers", "Both figures, clearly labelled", "Avoids confusion and protects you from the \"deemed inclusive\" rule"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Setting consumer prices the right way round",
              md: `When Thabo sets the retail price, he starts with the VAT-inclusive figure customers see (R129, a price point that fits his market) and works back to the excluding-VAT figure (R112.17) to check his contribution. Setting the excluding-VAT price first (say R112) and adding 15% would give R128.80, an awkward price that customers notice.

For barista training sold to individuals, the R1 800 excluding-VAT price becomes **R2 070** including VAT. Thabo decides to show it to individuals as R2 070, and to cafés as R1 800 excl VAT, both clearly labelled.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "If you are not VAT-registered",
              md: `Businesses below the compulsory VAT registration threshold (R2.3 million of taxable supplies in 12 months from 1 April 2026) that have not registered voluntarily do not charge VAT. Do not add VAT to your prices or show it on invoices. Remember, though, that VAT you pay to suppliers is then a real cost and belongs in your cost calculations. If you expect to register soon, plan how your consumer prices will change. *SA Tax for Small Business* covers VAT registration in detail.`,
            },
            {
              type: "scenario",
              title: "The unclear quote",
              situation: `Thabo's sales manager quotes a corporate client R18 000 for a barista training day for its staff canteen team. The quote does not mention VAT. Thabo intended R18 000 excluding VAT. The client accepts and, when the invoice arrives at R20 700 including VAT, refuses to pay more than R18 000.`,
              question: "What is the position, and what should Thabo learn?",
              options: [
                {
                  text: "The client must pay R20 700, because VAT is always added on top.",
                  quality: "poor",
                  feedback:
                    "SARS's guidance is the opposite: a vendor's quote that does not say whether VAT is included is deemed to include it. Thabo is likely to receive R18 000 in total, of which R2 347.83 is VAT he must pay to SARS.",
                },
                {
                  text: "The quote is probably deemed to include VAT, so Thabo should accept R18 000 (R15 652.17 excluding VAT) and make sure every future quote states clearly whether prices include or exclude VAT.",
                  quality: "best",
                  feedback:
                    "Right. R18 000 ÷ 1.15 = R15 652.17, so the unclear quote costs him R2 347.83 of revenue. The fix is a standard quote template that shows the price excluding VAT, the VAT and the total.",
                },
                {
                  text: "Thabo can simply not declare the VAT on this job to make up the difference.",
                  quality: "poor",
                  feedback:
                    "As a vendor, he must account for output VAT on all taxable supplies. Not declaring it would be tax evasion.",
                },
                {
                  text: "Cancel the booking and requote.",
                  quality: "ok",
                  feedback:
                    "He might try to renegotiate politely, but the client has accepted a quote and cancelling may damage the relationship and his reputation. Learning the lesson and fixing the template is usually the better outcome.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "VAT-registered businesses must show VAT-inclusive prices to consumers (or show excl price, VAT and total).",
                "A vendor's quote that does not state the VAT position is deemed to include VAT: always label quotes clearly.",
                "Multiply by 1.15 to add VAT; divide by 1.15 to remove it.",
                "Set consumer prices at a sensible VAT-inclusive price point, then check contribution on the VAT-exclusive figure.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "A VAT-registered gift shop wants a shelf price of R249 including VAT. What is the price excluding VAT, to the nearest rand?",
          options: [
            "R212",
            "R234",
            "R286",
            "R217",
          ],
          correctIndex: 3,
          explanation:
            "R249 ÷ 1.15 = R216.52, about R217. Subtracting 15% of R249 (giving R212) is a common mistake.",
        },
        {
          id: "m4-q2",
          prompt: "A furniture store shows a couch as \"Was R12 999, now R8 999\" although it has only ever been sold at R8 999. What is the main problem?",
          options: [
            "Charm pricing is not allowed for furniture",
            "The reference price is false, which is a misleading representation to consumers",
            "The price should be shown excluding VAT",
            "The discount is too large to be profitable",
          ],
          correctIndex: 1,
          explanation:
            "A \"was\" price that was never genuinely charged misleads consumers about the size of the saving, which consumer protection law prohibits.",
        },
        {
          id: "m4-q3",
          prompt: "A design agency introduces three packages. After six months, 85% of clients choose the cheapest one. What does this most likely suggest?",
          options: [
            "The upper tiers do not add enough perceived value, or the price gaps are too large",
            "The agency should drop the cheapest package immediately",
            "Tiered pricing does not work for services",
            "All prices should be cut",
          ],
          correctIndex: 0,
          explanation:
            "When nearly everyone chooses the entry tier, the step-ups are not compelling enough. The agency should review what the higher tiers include and how the gaps are priced.",
        },
        {
          id: "m4-q4",
          prompt: "A VAT-registered plumber quotes a homeowner R5 750 without mentioning VAT and invoices R6 612.50. Based on SARS guidance, what is the likely position?",
          options: [
            "VAT is always added on top of a quote",
            "The plumber need not charge VAT to homeowners",
            "The quote is likely deemed to include VAT, so the homeowner owes R5 750 in total",
            "The homeowner owes R6 612.50 because the plumber is registered",
          ],
          correctIndex: 2,
          explanation:
            "A vendor's quote that does not state the VAT position is deemed to include VAT. The plumber receives R5 750, of which R750 is VAT.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa-q1",
        prompt: "A bakery sells a cake for R300 excluding VAT. Ingredients and box cost R120, card fees R6 and delivery R24. Rent is R15 000 a month. What is the CM ratio?",
        options: [
          "60%",
          "40%",
          "50%",
          "45%",
        ],
        correctIndex: 2,
        explanation:
          "Contribution = R300 - R120 - R6 - R24 = R150. CM ratio = R150 ÷ R300 = 50%. Rent is fixed and excluded.",
      },
      {
        id: "fa-q2",
        prompt: "A business has monthly fixed costs of R90 000 (including a market-rate salary for the owner) and a blended CM ratio of 36%. What monthly revenue does it need to break even?",
        options: [
          "R250 000",
          "R122 400",
          "R324 000",
          "R140 625",
        ],
        correctIndex: 0,
        explanation:
          "Break-even revenue = R90 000 ÷ 0.36 = R250 000.",
      },
      {
        id: "fa-q3",
        prompt: "An owner prices her products at cost plus 50% and believes she makes a 50% margin. What is her actual margin on price?",
        options: [
          "50%",
          "25%",
          "150%",
          "About 33%",
        ],
        correctIndex: 3,
        explanation:
          "A 50% markup on R100 cost gives a R150 price. Margin = R50 ÷ R150 = 33%.",
      },
      {
        id: "fa-q4",
        prompt: "A garden service has a CM ratio of 45%. A body corporate asks for 15% off. How much more work must the business do to keep the same contribution?",
        options: [
          "15%",
          "50%",
          "33%",
          "60%",
        ],
        correctIndex: 1,
        explanation:
          "Volume increase = 15% ÷ (45% - 15%) = 15 ÷ 30 = 50%.",
      },
      {
        id: "fa-q5",
        prompt: "A product with a CM ratio of 30% has its price raised by 6%. What is the most volume it can lose and still make the same contribution?",
        options: [
          "About 16.7%",
          "6%",
          "20%",
          "36%",
        ],
        correctIndex: 0,
        explanation:
          "Maximum volume loss = 6% ÷ (30% + 6%) = 6 ÷ 36 = about 16.7%.",
      },
      {
        id: "fa-q6",
        prompt: "An IT support business has a technician costing R36 000 a month in total and expects 120 billable hours. Clients' needs are ongoing and they value fast response. Which pricing approach fits best?",
        options: [
          "Hourly billing at R300, which covers the cost per hour",
          "A retainer with a defined level of service and response time, priced well above the R300 cost per expected hour, with clear terms for extra hours",
          "A fixed project price for each callout, regardless of size",
          "Cost-plus 10% on each invoice",
        ],
        correctIndex: 1,
        explanation:
          "Ongoing needs where reliability matters suit a retainer. The full cost is R300 per billable hour; the retainer must be priced above expected usage at that cost, with limits and overage terms.",
      },
      {
        id: "fa-q7",
        prompt: "A competitor opens nearby with prices 15% below yours. What should you do first?",
        options: [
          "Match their price immediately",
          "Raise your prices to signal quality",
          "Find out what their offer includes and what your customers value, then decide where to defend on value and where to adjust",
          "Ignore them completely",
        ],
        correctIndex: 2,
        explanation:
          "A competitor's price only means something alongside what it includes. Understanding their offer and your customers' priorities lets you respond selectively instead of cutting margin across the board.",
      },
      {
        id: "fa-q8",
        prompt: "An owner wants to grow sales without cutting prices. Which is generally the best alternative to an across-the-board discount?",
        options: [
          "Offer a small discount to all existing customers",
          "Lower quality to reduce costs and then lower prices",
          "Run frequent 30% off weekends",
          "Add value with high perceived worth and low cost, or offer a concession only in exchange for commitment or volume",
        ],
        correctIndex: 3,
        explanation:
          "Adding value or trading concessions for commitment protects contribution, while blanket discounts give margin away to customers who would have bought anyway.",
      },
      {
        id: "fa-q9",
        prompt: "A VAT-registered business sells to consumers. It wants its price excluding VAT to be about R500. Which shelf price is most sensible?",
        options: [
          "R575 including VAT, or a nearby price point such as R579, checked back to the excluding-VAT figure",
          "R500, with VAT added at the till",
          "R425, after removing VAT",
          "R500 excluding VAT, with no VAT shown",
        ],
        correctIndex: 0,
        explanation:
          "Consumer prices must include VAT. R500 × 1.15 = R575; choosing a sensible VAT-inclusive price point and checking the excluding-VAT result is the right order.",
      },
      {
        id: "fa-q10",
        prompt: "A consultant's quote to a client says only \"Fee: R46 000\". She is VAT-registered and meant R46 000 excluding VAT. Based on SARS guidance, what will she most likely receive excluding VAT?",
        options: [
          "R46 000",
          "R52 900",
          "R40 000",
          "R39 100",
        ],
        correctIndex: 2,
        explanation:
          "An unqualified vendor quote is deemed to include VAT: R46 000 ÷ 1.15 = R40 000 excluding VAT, with R6 000 VAT payable to SARS.",
      },
      {
        id: "fa-q11",
        prompt: "An online shop shows a countdown timer that resets every time a visitor reloads the page, saying \"Offer ends in 10 minutes\". What is the issue?",
        options: [
          "None: timers increase conversion",
          "It is fine as long as the discount is real",
          "It only matters if the shop is VAT-registered",
          "It creates false urgency, which misleads consumers and erodes trust",
        ],
        correctIndex: 3,
        explanation:
          "A fake deadline is a false representation. Even when the discount is genuine, untrue urgency is deceptive and can breach consumer protection law.",
      },
      {
        id: "fa-q12",
        prompt: "A photographer charges R4 000 per shoot with a 70% CM ratio. She is considering three packages at R3 000, R4 500 and R7 000. What should she check first?",
        options: [
          "That the R3 000 package is the most popular",
          "The contribution of each package, and that the middle option is attractive and among the most profitable",
          "That every package includes the same items",
          "That her prices end in 99",
        ],
        correctIndex: 1,
        explanation:
          "Tiers should be designed around customer value with the contribution of each checked; the middle option should be both appealing and profitable, as many buyers choose it.",
      },
    ],
  },
};

export default course;
