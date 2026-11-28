import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "unit-economics-and-margins",
  description: `Most business decisions come down to a simple question that is surprisingly hard to answer: **when we sell one more, do we make money?** Not on average, not across the whole company, but on that order, that customer, that product. Unit economics is the discipline of answering it honestly, and it is the difference between growth that builds a business and growth that quietly destroys one.

**Unit Economics & Margins** takes you beyond the headline gross margin into contribution margin, break-even and sensitivity analysis, customer acquisition cost and lifetime value, product mix under capacity constraints, and the cost to serve individual customers. Every concept is built from worked rand examples: an online grocer in Cape Town, a craft brewery, a subscription software firm, a freight company and more.

You will learn to build a unit P&L from scratch, test what a price change really requires in extra volume, spot customers and channels that look profitable but are not, and choose the levers that improve the economics most. This is an intermediate course: it assumes you are comfortable with basic financial terms such as revenue, gross profit and fixed versus variable costs. If those are new to you, start with Business Model Fundamentals or Reading the Numbers first.`,
  outcomes: [
    "Choose the right unit of analysis for a business and build a unit P&L from its revenue and variable costs",
    "Calculate contribution margin, break-even volume and margin of safety, and explain how they differ from gross margin",
    "Work out how much extra volume a price cut requires, and how much volume a price rise can afford to lose",
    "Prioritise products using contribution per unit of a constrained resource",
    "Calculate customer acquisition cost, lifetime value and payback period, by channel and segment",
    "Analyse cost to serve and identify customers who look profitable but are not",
    "Select the levers that most improve unit economics in a given situation",
  ],
  audience: [
    "Product, marketing and sales managers who make pricing, promotion and growth decisions",
    "Operations and supply chain professionals who influence variable costs and cost to serve",
    "Analysts and finance business partners who want sharper commercial models",
    "Founders and business-unit leaders responsible for profitable growth",
  ],
  modules: [
    // ───────────────────────── MODULE 1 ─────────────────────────
    {
      id: "m1-thinking-in-units",
      title: "Thinking in Units",
      summary:
        "Company-wide numbers hide what is happening at the level of each sale. This module shows you how to choose the right unit for a business and build a unit P&L that reveals whether each sale actually makes money.",
      lessons: [
        {
          id: "m1-choosing-the-unit",
          title: "Choosing the right unit",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Company-level financial statements answer whether the business as a whole made money. They do not tell you **which parts** of the business make money and which consume it. A retailer can be profitable overall while losing money on its online orders. A hospital group can be healthy while one service line drains it. A software firm can grow revenue while every new customer costs more than they will ever pay back.

Unit economics fixes this by asking: **what are the revenue and costs associated with one unit of the business?** The first, and often hardest, step is choosing the unit.`,
            },
            {
              type: "table",
              caption: "The natural unit varies by business",
              headers: ["Business", "Natural unit", "Why"],
              rows: [
                ["Online grocer", "An order", "Picking, packing and delivery costs are incurred per order, not per item"],
                ["Craft brewery", "A bottle or a batch", "Ingredients scale per bottle; brewing time is consumed per batch"],
                ["Subscription software", "A customer (or account)", "Revenue and costs accrue over the customer's lifetime"],
                ["Consulting firm", "A billable hour or a project", "People's time is the main cost and the main thing sold"],
                ["Freight company", "A load or a kilometre", "Fuel, tolls and driver time scale with distance and trips"],
                ["Private hospital", "A bed-day or a procedure", "Theatre time, nursing and consumables scale with these"],
                ["Bank", "An account or a loan", "Each carries its own income, funding cost, risk and servicing cost"],
              ],
            },
            {
              type: "framework",
              title: "Three tests for a good unit",
              steps: [
                {
                  name: "It drives cost",
                  description: "Most variable costs rise with each unit. If costs are driven by orders rather than items, analysing per item will mislead you.",
                },
                {
                  name: "It drives revenue",
                  description: "Customers pay per unit or per bundle of units, so revenue can be linked to it cleanly.",
                },
                {
                  name: "It drives decisions",
                  description: "Managers can act on it: change the price per order, set a minimum basket, adjust the service per customer.",
                },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Sometimes you need two units",
              md: `Many businesses need more than one lens. A subscription meal-kit company should analyse **each box** (does the box cover its ingredients, packing and delivery?) and **each customer** (does the customer stay long enough to repay the cost of acquiring them?). A box can be profitable while the customer is not, and the reverse.`,
            },
            {
              type: "scenario",
              title: "The wrong unit",
              situation: `You join the commercial team at Fresh Basket, a fictional online grocer in Cape Town. The monthly report shows profit per item sold, which looks healthy at about R6. Leadership is planning a campaign to increase order frequency with smaller "top-up" orders of five to eight items.`,
              question: "What is your most valuable early contribution?",
              options: [
                {
                  text: "Support the campaign; more items sold means more profit at R6 an item.",
                  quality: "poor",
                  feedback:
                    "Per-item profit hides per-order costs. Picking, packing and delivery cost roughly the same whether an order has six items or forty. Small orders can easily lose money even when each item looks profitable.",
                },
                {
                  text: "Point out that delivery and picking costs are incurred per order, and propose analysing profit per order, split by basket size, before the campaign launches.",
                  quality: "best",
                  feedback:
                    "Choosing the right unit changes the answer. If an order costs around R120 to pick, pack and deliver, a small basket may never cover it. Analysing by order and basket size will show whether the campaign creates profit or losses.",
                },
                {
                  text: "Suggest increasing the price of every item by 5% to protect margin during the campaign.",
                  quality: "ok",
                  feedback:
                    "A price increase may help, but it is a guess made without understanding where the losses come from. It may also hurt the large, profitable baskets that subsidise everything else.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Company-level profit hides which sales, products and customers make or lose money.",
                "Choose a unit that drives cost, drives revenue and drives decisions.",
                "Many businesses need two units, such as the order and the customer.",
                "Analysing with the wrong unit can make loss-making activity look profitable.",
              ],
            },
          ],
        },
        {
          id: "m1-unit-pl",
          title: "Building a unit P&L",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A **unit P&L** is an income statement for a single unit. It lists the revenue from one unit and every cost that rises or falls with that unit, leaving the **contribution**: the amount each unit contributes towards fixed costs and, eventually, profit.

Here is Fresh Basket's unit P&L for an average order.`,
            },
            {
              type: "table",
              caption: "Fresh Basket: average order (excluding VAT)",
              headers: ["Line", "R per order", "% of basket"],
              rows: [
                ["Average basket value", "650.00", "100%"],
                ["Cost of the groceries", "(455.00)", "70.0%"],
                ["**Gross profit**", "**195.00**", "**30.0%**"],
                ["Picking and packing labour", "(38.00)", "5.8%"],
                ["Last-mile delivery (driver and vehicle)", "(72.00)", "11.1%"],
                ["Card and payment fees (2%)", "(13.00)", "2.0%"],
                ["Bags, cold packs and packaging", "(12.00)", "1.8%"],
                ["**Contribution per order**", "**60.00**", "**9.2%**"],
              ],
            },
            {
              type: "text",
              md: `Two things jump out.

**Gross margin flatters the business.** A 30% gross margin looks comfortable for a grocer. But after the costs of fulfilling each order, only 9.2% is left. A manager who only tracks gross margin will badly overestimate how much each order earns.

**Contribution has to cover the fixed costs.** Fresh Basket has fixed costs of about **R1.2 million a month**: the dark store (a warehouse not open to the public), technology, management and marketing salaries. At R60 per order, it needs **20 000 orders a month** to break even (R1 200 000 ÷ R60). It currently handles 18 000, so it loses about R120 000 a month (18 000 × R60 = R1 080 000 of contribution, against R1.2 million of fixed cost).

That tells leadership something useful: the business is close to break-even, and either more orders or better contribution per order would tip it into profit. But which is easier?`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Unit P&L of a small top-up order",
              md: `Now look at a **R250 top-up basket**. Groceries cost R175 (70%), picking is a little cheaper at R30, delivery is still R72, payment fees are R5 and packaging R8.

**Contribution = R250 − R175 − R30 − R72 − R5 − R8 = −R40.**

Every small order loses R40. The planned top-up campaign would have increased orders while worsening losses. Delivery, a largely fixed cost per order, is the culprit: it is 11% of a R650 basket but 29% of a R250 basket.`,
            },
            {
              type: "framework",
              title: "Building a unit P&L in five steps",
              steps: [
                { name: "Define the unit", description: "An order, a customer, a bottle, a trip. Use the tests from the previous lesson." },
                { name: "Start with net revenue", description: "Use the price actually received after discounts, rebates and VAT, not the list price." },
                { name: "List every variable cost", description: "Include costs that are easy to forget: payment fees, packaging, commission, returns, breakage and customer support per unit." },
                { name: "Calculate contribution", description: "Net revenue minus variable costs, in rand and as a percentage of revenue." },
                { name: "Compare with fixed costs", description: "Divide fixed costs by contribution per unit to find the break-even volume, and compare with current volume." },
              ],
            },
            {
              type: "scenario",
              title: "Free delivery for everyone?",
              situation: `Fresh Basket's competitor has started offering free delivery on all orders, with no minimum. Fresh Basket also offers free delivery, but its marketing team proposes going further: a R50 voucher for every customer's next order to win share. The CEO asks you which of these options to pursue.`,
              question: "Given the unit economics, what is the best recommendation?",
              options: [
                {
                  text: "Launch the R50 voucher; market share matters most right now.",
                  quality: "poor",
                  feedback:
                    "A R50 voucher on a R60 contribution wipes out almost all of the contribution from that order. Unless it changes long-term behaviour significantly, it buys share at a loss, and the business is already below break-even.",
                },
                {
                  text: "Introduce a minimum basket (for example R400) or a delivery fee for small baskets, and focus marketing on increasing average basket size.",
                  quality: "best",
                  feedback:
                    "This acts on the biggest lever in the unit P&L. Delivery costs about R72 per order regardless of size, so larger baskets spread it further. Raising the average basket from R650 to R750 adds roughly R30 of gross profit per order with almost no extra delivery cost, getting the business much closer to break-even.",
                },
                {
                  text: "Match the competitor exactly and do nothing else.",
                  quality: "ok",
                  feedback:
                    "Fresh Basket already offers free delivery, so matching changes little. But doing nothing misses the chance to fix small-basket losses. Following a competitor's offer without knowing its unit economics can lead you into the same losses it may be making.",
                },
                {
                  text: "Cut the number of drivers to reduce delivery costs.",
                  quality: "poor",
                  feedback:
                    "Fewer drivers might lower cost per order slightly, but it risks late deliveries and lost customers. It is a blunt instrument when the more precise problem is small baskets.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ue-m1-unit-pl",
              prompt:
                "Sketch a unit P&L for one unit of your business. Which variable costs are you least sure about, and who would know?",
            },
            {
              type: "takeaways",
              items: [
                "A unit P&L shows net revenue minus all variable costs per unit, leaving contribution.",
                "Gross margin can flatter a business with significant per-order costs such as picking, delivery and payment fees.",
                "Break-even volume = fixed costs ÷ contribution per unit.",
                "Costs that are fixed per order, like delivery, make small orders disproportionately unprofitable.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "For a private hospital deciding whether to add a second orthopaedic theatre, which unit is most useful?",
          options: ["A patient's total annual spend", "A procedure (or theatre hour)", "A hospital bed", "An employee"],
          correctIndex: 1,
          explanation:
            "The decision is about theatre capacity. Revenue, surgeon fees, consumables and theatre staff costs are linked to procedures and theatre time, so that is the unit that drives cost, revenue and the decision.",
        },
        {
          id: "m1q2",
          prompt: "An order has net revenue of R480, product cost of R312, fulfilment of R45, delivery of R60 and payment fees of R10. What is its contribution?",
          options: ["R168", "R113", "R53", "R43"],
          correctIndex: 2,
          explanation:
            "Contribution = R480 − R312 − R45 − R60 − R10 = R53. R168 is the gross profit (R480 − R312), which ignores the per-order costs of fulfilment, delivery and payment.",
        },
        {
          id: "m1q3",
          prompt: "Fixed costs are R900 000 a month and contribution is R45 per order. The business processes 17 000 orders a month. What is its monthly profit or loss?",
          options: ["Loss of R135 000", "Profit of R135 000", "Loss of R900 000", "Break-even"],
          correctIndex: 0,
          explanation:
            "Contribution = 17 000 × R45 = R765 000. Profit = R765 000 − R900 000 = −R135 000. Break-even would require R900 000 ÷ R45 = 20 000 orders.",
        },
        {
          id: "m1q4",
          prompt: "Why do small orders often lose money in an e-commerce business, even with good product margins?",
          options: [
            "Customers who place small orders are less loyal",
            "Payment fees are higher on small orders",
            "Small orders have lower gross margins",
            "Costs such as delivery and picking are roughly fixed per order, so they consume a far larger share of a small basket",
          ],
          correctIndex: 3,
          explanation:
            "A delivery costing R72 is 11% of a R650 basket but 29% of a R250 basket. Gross margin percentage may be identical, but the per-order costs overwhelm the smaller gross profit. Payment fees are usually a percentage, so they actually fall on small orders.",
        },
      ],
    },
    // ───────────────────────── MODULE 2 ─────────────────────────
    {
      id: "m2-contribution-and-break-even",
      title: "Contribution, Break-even and Sensitivity",
      summary:
        "Contribution margin is the most useful single measure in day-to-day commercial decisions. This module shows how to use it to calculate break-even, test the real cost of price changes and choose the best mix when capacity is limited.",
      lessons: [
        {
          id: "m2-contribution-margin",
          title: "Contribution margin versus gross margin",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `**Contribution margin** is revenue minus all variable costs. It can be expressed per unit (R per bottle) or as a ratio (contribution ÷ revenue).

It differs from gross margin in one important way. Gross margin subtracts only the **cost of sales**, as defined by accounting rules. Contribution subtracts **every cost that varies with volume**, wherever it sits in the income statement: sales commission, distribution, payment fees, royalties, packaging, warranty claims.

| | Gross margin | Contribution margin |
|---|---|---|
| What is subtracted | Cost of sales only | All variable costs |
| Defined by | Accounting standards and company policy | Cost behaviour (does it vary with volume?) |
| Best used for | Comparing reported performance | Pricing, promotions, break-even and short-term decisions |

When people make pricing or volume decisions using gross margin, they usually overestimate how much each extra sale is worth.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Ndlovu Brewing Co.",
              md: `**Ndlovu Brewing Co.** is a fictional craft brewery in Pietermaritzburg. It sells its flagship lager to bottle stores and restaurants at **R22 per bottle** (excluding VAT).`,
            },
            {
              type: "table",
              caption: "Ndlovu lager: per-bottle economics",
              headers: ["Item", "R per bottle", "Included in cost of sales?"],
              rows: [
                ["Selling price to trade", "22.00", ""],
                ["Malt, hops, yeast and water", "(5.50)", "Yes"],
                ["Bottle, cap and label", "(3.50)", "Yes"],
                ["**Gross profit**", "**13.00 (59%)**", ""],
                ["Distribution to customers", "(2.00)", "No (operating expense)"],
                ["Sales commission (about 4.5%)", "(1.00)", "No (operating expense)"],
                ["**Contribution**", "**10.00 (45.5%)**", ""],
              ],
            },
            {
              type: "text",
              md: `Ndlovu's gross margin is 59%, but its contribution margin is 45.5%. If the sales team assumes each extra bottle adds R13 to profit, they will overvalue every deal by 30%.

Ndlovu's **fixed costs** are about **R150 000 a month**: brewery rent, the head brewer's and two assistants' salaries, equipment finance and insurance. That gives:

- **Break-even volume** = R150 000 ÷ R10 = **15 000 bottles a month**
- **Break-even revenue** = fixed costs ÷ contribution ratio = R150 000 ÷ 45.5% ≈ **R330 000 a month** (which is also 15 000 × R22)

At its current 20 000 bottles a month, Ndlovu earns R200 000 of contribution and **R50 000 of profit**.

A useful extra measure is the **margin of safety**: how far sales can fall before the business makes a loss. Ndlovu's is (20 000 − 15 000) ÷ 20 000 = **25%**. A quarter of its volume could disappear before it starts losing money.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Watch for semi-variable costs",
              md: `Some costs are neither fully fixed nor fully variable. Ndlovu's electricity has a fixed monthly charge plus usage that rises with brewing. Its staff costs are fixed up to its current capacity, but a second shift would add a step of cost. For big decisions, ask where the next step change in fixed cost happens, because break-even can jump suddenly when it does.`,
            },
            {
              type: "takeaways",
              items: [
                "Contribution margin subtracts all variable costs; gross margin subtracts only cost of sales.",
                "Use contribution, not gross margin, for pricing, promotions and volume decisions.",
                "Break-even revenue = fixed costs ÷ contribution margin ratio.",
                "Margin of safety shows how far volume can fall before a loss.",
              ],
            },
          ],
        },
        {
          id: "m2-price-volume-sensitivity",
          title: "What a price change really requires",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Price is the most powerful lever in unit economics, and the most misunderstood. Because contribution is what is left after variable costs, **a small change in price creates a large change in contribution**.

Take Ndlovu's lager. A 10% price cut (from R22.00 to R19.80) does not reduce contribution by 10%. Variable costs stay at R12, so contribution falls from R10.00 to R7.80: a **22% fall**. To earn the same total contribution, Ndlovu would need to sell 10 ÷ 7.80 = 1.28 times as many bottles: **28% more volume** just to stand still.`,
            },
            {
              type: "table",
              caption: "Ndlovu lager: volume change needed to keep total contribution the same",
              headers: ["Price change", "New price", "Contribution per bottle", "Volume change needed"],
              rows: [
                ["−10%", "R19.80", "R7.80", "+28.2%"],
                ["−5%", "R20.90", "R8.90", "+12.4%"],
                ["No change", "R22.00", "R10.00", "0%"],
                ["+5%", "R23.10", "R11.10", "−9.9% (can lose up to this much)"],
                ["+10%", "R24.20", "R12.20", "−18.0% (can lose up to this much)"],
              ],
            },
            {
              type: "framework",
              title: "The break-even volume change formula",
              intro: "You can calculate the required volume change for any price change with one formula.",
              steps: [
                {
                  name: "For a price cut",
                  description: "Required volume increase = price cut ÷ (contribution margin % − price cut). For a 10% cut at a 45.5% margin: 10 ÷ (45.5 − 10) = 28.2%.",
                },
                {
                  name: "For a price rise",
                  description: "Maximum volume loss = price rise ÷ (contribution margin % + price rise). For a 10% rise: 10 ÷ (45.5 + 10) = 18.0%.",
                },
                {
                  name: "Then ask the real question",
                  description: "Is it realistic that customers will respond by that much? Use evidence from past promotions, customer research and competitor reactions.",
                },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Lower margins make discounts more dangerous",
              md: `The lower the contribution margin, the more volume a discount needs. At a 20% contribution margin, a 10% price cut requires **100% more volume** (10 ÷ (20 − 10)) to break even. This is why discounting in low-margin businesses such as grocery retail or distribution is so risky, and why a modest price increase in those businesses is often the single most valuable thing management can do.`,
            },
            {
              type: "scenario",
              title: "The summer promotion",
              situation: `Ndlovu's biggest customer, a chain of 14 bottle stores, proposes a summer promotion: Ndlovu cuts its price by 15% for December and January, and the chain will give the lager prominent shelf space. The chain's buyer predicts "at least 30% more sales". Ndlovu has spare brewing capacity.`,
              question: "How should Ndlovu evaluate the offer?",
              options: [
                {
                  text: "Accept: 30% more volume for a 15% price cut is a good trade.",
                  quality: "poor",
                  feedback:
                    "With a 45.5% contribution margin, a 15% price cut requires 15 ÷ (45.5 − 15) = 49% more volume to break even. A 30% increase would leave Ndlovu worse off, even before considering whether customers simply stock up and buy less in February.",
                },
                {
                  text: "Calculate that a 15% cut needs about 49% more volume, compare that with the realistic uplift, and propose a smaller discount or a shared-cost promotion with clear volume commitments.",
                  quality: "best",
                  feedback:
                    "This uses the break-even formula to show the real trade-off and moves the negotiation onto better terms. A 7% cut, for instance, needs only about 18% more volume, which is plausible with better shelf space. Linking the discount to committed volumes shares the risk with the chain.",
                },
                {
                  text: "Decline outright; discounts always destroy value.",
                  quality: "ok",
                  feedback:
                    "Many discounts do destroy value, but not all. With spare capacity and the possibility of winning long-term drinkers, a well-structured promotion could pay off. A flat refusal also risks the relationship with the largest customer.",
                },
                {
                  text: "Accept, but quietly reduce the hops in the recipe to protect margin.",
                  quality: "poor",
                  feedback:
                    "Degrading quality to fund a discount damages the brand that justifies the price in the first place, and customers often notice. It is a short-term fix with lasting cost, and raises questions of integrity.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ue-m2-discount-history",
              prompt:
                "Think of a recent discount or promotion in your organisation. Using the formula, how much extra volume did it need to break even? Did it get that much?",
            },
            {
              type: "takeaways",
              items: [
                "A price cut reduces contribution by much more than the percentage cut, because variable costs do not fall.",
                "Required volume increase = price cut ÷ (contribution margin % − price cut).",
                "Lower-margin businesses need dramatically more volume to justify discounts.",
                "Price increases often need to lose surprisingly little volume to be worthwhile.",
              ],
            },
          ],
        },
        {
          id: "m2-mix-and-constraints",
          title: "Product mix when capacity is limited",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `When a business has spare capacity, the product with the highest contribution per unit is usually the most attractive to sell. But when capacity is limited (machine hours, theatre time, warehouse space, specialist staff), the right question changes to: **which product earns the most contribution per unit of the scarce resource?**

Ndlovu's demand has grown, and its fermentation tanks are now full. Every tank-day used for one beer is a tank-day not available for another. It brews three beers, each in batches of 5 000 bottles.`,
            },
            {
              type: "table",
              caption: "Ndlovu's three beers: contribution per tank-day",
              headers: ["Beer", "Contribution per bottle", "Contribution per batch", "Days in tank per batch", "Contribution per tank-day"],
              rows: [
                ["Lager", "R10", "R50 000", "14", "≈ R3 571"],
                ["IPA", "R14", "R70 000", "21", "≈ R3 333"],
                ["Stout", "R16", "R80 000", "28", "≈ R2 857"],
              ],
            },
            {
              type: "text",
              md: `The stout has the highest contribution per bottle, and a sales manager would naturally push it. But it ties up a tank for twice as long as the lager. Per tank-day, the **lager is the most valuable beer**, earning 25% more than the stout.

So when the tanks are full, shifting capacity from stout towards lager increases total contribution, as long as there is demand for the lager. This is sometimes called the **theory of constraints** in its simplest form: find the bottleneck, and judge everything by how much value it creates per unit of that bottleneck.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Constraints in other industries",
              md: `- A **private hospital** with limited theatre time should compare procedures by contribution per theatre hour, not per procedure.
- A **consulting firm** short of senior partners should compare projects by contribution per partner-hour.
- A **freight company** with limited trucks should compare loads by contribution per truck-day, including the time to return empty.
- A **retailer** with limited shelf space compares products by contribution per metre of shelf per week.`,
            },
            {
              type: "scenario",
              title: "The stout order",
              situation: `Ndlovu's tanks are fully booked for the next quarter, mostly with lager. A restaurant group offers to buy two extra batches of stout (10 000 bottles) for its winter menu at the normal price. Accepting would mean brewing four fewer batches of lager in that period, and lager demand is strong. The sales manager is excited because stout has "the best margin we have".`,
              question: "What should Ndlovu do?",
              options: [
                {
                  text: "Accept; stout earns R16 a bottle versus R10 for lager.",
                  quality: "poor",
                  feedback:
                    "Two stout batches earn R160 000 but use 56 tank-days. Four lager batches would earn R200 000 in the same 56 tank-days. Accepting at the normal price would cost Ndlovu R40 000 in contribution.",
                },
                {
                  text: "Explain that, with tanks full, stout earns less per tank-day; offer the stout at a price that compensates for the displaced lager, or schedule it for a period with spare capacity.",
                  quality: "best",
                  feedback:
                    "This applies the constraint correctly. To match lager's R200 000 over 56 tank-days, the two stout batches would need R40 000 more contribution across 10 000 bottles: R4 more per bottle, or a price of about R26 instead of R22. Alternatively, brewing the stout when capacity frees up keeps the relationship without sacrificing contribution.",
                },
                {
                  text: "Decline; lager is always the better product.",
                  quality: "ok",
                  feedback:
                    "Lager is better per tank-day only while tanks are full. When capacity is spare, stout's higher contribution per bottle makes it more attractive. Declining outright misses the chance to price or schedule the order profitably.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "With spare capacity, compare products by contribution per unit; with a constraint, compare by contribution per unit of the constrained resource.",
                "The product with the best margin per unit can be the worst use of a bottleneck.",
                "Identify the bottleneck in your business: machine time, theatre hours, specialist staff, shelf space.",
                "Price or schedule orders that use scarce capacity so that they at least match the best alternative use.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "A product sells for R200 with variable costs of R140. Fixed costs are R420 000 a month. What is the break-even revenue?",
          options: ["R600 000", "R1 400 000", "R7 000", "R420 000"],
          correctIndex: 1,
          explanation:
            "Contribution margin ratio = (R200 − R140) ÷ R200 = 30%. Break-even revenue = R420 000 ÷ 30% = R1.4 million, or 7 000 units × R200. The R7 000 option is the break-even volume in units, not revenue.",
        },
        {
          id: "m2q2",
          prompt: "A product has a 40% contribution margin. If you cut the price by 10%, roughly how much extra volume do you need to earn the same total contribution?",
          options: ["10%", "25%", "40%", "33%"],
          correctIndex: 3,
          explanation:
            "Required increase = 10 ÷ (40 − 10) = 33%. Contribution per unit falls from 40 to 30 (as a percentage of the old price), so volume must rise by 40 ÷ 30 = 1.33 times.",
        },
        {
          id: "m2q3",
          prompt: "Which cost would be included in contribution margin but usually not in gross margin?",
          options: ["Raw materials", "Factory direct labour", "Sales commission paid per sale", "Head office rent"],
          correctIndex: 2,
          explanation:
            "Sales commission varies with each sale, so it reduces contribution, but it is usually recorded as an operating expense rather than cost of sales. Raw materials and direct labour are typically in both. Head office rent is a fixed cost and appears in neither.",
        },
        {
          id: "m2q4",
          prompt: "A clinic's theatre is fully booked. Procedure A earns R12 000 contribution in 2 hours; Procedure B earns R15 000 in 3 hours. Which should it prioritise, assuming demand for both?",
          options: [
            "Procedure A, because it earns more per theatre hour",
            "Procedure B, because it earns more per procedure",
            "Both equally",
            "Whichever has the higher price",
          ],
          correctIndex: 0,
          explanation:
            "Procedure A earns R6 000 per theatre hour; Procedure B earns R5 000. When theatre time is the constraint, contribution per hour of that constraint determines the best mix.",
        },
      ],
    },
    // ───────────────────────── MODULE 3 ─────────────────────────
    {
      id: "m3-customer-unit-economics",
      title: "Customer Unit Economics",
      summary:
        "When customers stay for months or years, the unit that matters is the customer. This module covers customer acquisition cost, lifetime value and payback, and shows why averages across channels and segments can hide your best and worst customers.",
      lessons: [
        {
          id: "m3-cac-and-ltv",
          title: "Acquisition cost, lifetime value and payback",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `In subscription and repeat-purchase businesses, you pay upfront to win a customer and earn the money back over time. Three numbers tell you whether that trade is a good one.

- **Customer acquisition cost (CAC)**: total sales and marketing spend to win new customers in a period, divided by the number of new customers won.
- **Customer lifetime value (LTV)**: the total contribution a customer generates over the time they stay. Use contribution, not revenue, because revenue overstates what you actually keep.
- **Payback period**: how many months of contribution it takes to recover the CAC.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "LedgerLite",
              md: `**LedgerLite** is a fictional Johannesburg company selling accounting software to small businesses for **R399 a month**. Hosting, support and payment costs are about 20% of revenue, so each customer contributes **R319.20 a month**.

On average, **2.5% of customers cancel each month** (monthly churn). LedgerLite spends **R2.2 million a month** on sales and marketing and wins **600 new customers** a month.`,
            },
            {
              type: "table",
              caption: "LedgerLite's customer economics",
              headers: ["Measure", "Calculation", "Result"],
              rows: [
                ["Monthly contribution per customer", "R399 × 80%", "R319.20"],
                ["Average customer lifetime", "1 ÷ 2.5% monthly churn", "40 months"],
                ["Lifetime value (LTV)", "R319.20 × 40", "R12 768"],
                ["Customer acquisition cost (CAC)", "R2 200 000 ÷ 600", "≈ R3 667"],
                ["LTV : CAC ratio", "R12 768 ÷ R3 667", "≈ 3.5 : 1"],
                ["Payback period", "R3 667 ÷ R319.20", "≈ 11.5 months"],
              ],
            },
            {
              type: "text",
              md: `How do you judge these numbers? Common rules of thumb in subscription businesses are an **LTV:CAC ratio of at least 3:1** and a **payback period under 12 to 18 months**. LedgerLite is in reasonable shape on both. But rules of thumb are not laws. A business with strong cash reserves can tolerate longer payback; a business that is short of cash may need much faster payback regardless of LTV.

Notice how sensitive LTV is to churn. If churn rises from 2.5% to 3.5% a month, average lifetime falls from 40 to about 29 months, and LTV drops from R12 768 to about **R9 120**. The LTV:CAC ratio falls to 2.5:1. A single percentage point of monthly churn has wiped out more than a quarter of each customer's value.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Keep LTV honest",
              md: `LTV is an estimate of the future, and it is easy to flatter. Common mistakes: using revenue instead of contribution; using a churn rate from the best months only; assuming customers will stay ten years when the company is three years old; and ignoring that money received in four years is worth less than money today. Treat LTV as a range, and prefer payback period when cash is tight, because payback relies on fewer assumptions.`,
            },
            {
              type: "scenario",
              title: "The growth plan",
              situation: `LedgerLite's board wants faster growth. The marketing head proposes doubling sales and marketing spend to R4.4 million a month. She expects new customers to rise to 1 000 a month (not 1 200) because the extra spend will go to less efficient channels. LedgerLite has about R30 million in the bank and is not yet profitable.`,
              question: "What is the most important point to raise?",
              options: [
                {
                  text: "Support it; doubling spend will nearly double growth.",
                  quality: "poor",
                  feedback:
                    "Spend doubles, but customers rise by only two-thirds. CAC on the extra customers rises sharply, and the overall effect on cash is not addressed. Growth is not automatically good if each customer becomes much more expensive to win.",
                },
                {
                  text: "Point out that the marginal CAC (the cost of the extra 400 customers) is R2.2 million ÷ 400 = R5 500, giving those customers an LTV:CAC of about 2.3 and payback of over 17 months. Test that against cash runway before committing.",
                  quality: "best",
                  feedback:
                    "This looks at the incremental economics rather than the average. Blended CAC would rise to R4 400, which looks acceptable, but the extra customers cost R5 500 each. With R30 million in the bank and extra spend of R2.2 million a month, it matters how long it takes to recover that cash. A phased increase, with channel-level tracking, would manage the risk.",
                },
                {
                  text: "Reject it; LTV:CAC must always be above 3.",
                  quality: "ok",
                  feedback:
                    "The 3:1 rule is a useful guide, but treating it as absolute ignores context. If the business can fund longer payback and wants to capture market share, a lower ratio on extra customers may be acceptable. The point is to make that trade-off consciously.",
                },
                {
                  text: "Suggest cutting the price to R349 to improve conversion at the same spend.",
                  quality: "poor",
                  feedback:
                    "A lower price reduces contribution per customer and therefore LTV, while the effect on conversion is uncertain. It changes the problem rather than analysing it.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "CAC = sales and marketing spend ÷ new customers; LTV = monthly contribution × average lifetime.",
                "Average lifetime ≈ 1 ÷ monthly churn, so small changes in churn have a big effect on LTV.",
                "A 3:1 LTV:CAC ratio and payback under 12 to 18 months are useful guides, not laws.",
                "Judge growth plans on marginal CAC (the cost of the extra customers), not the blended average.",
              ],
            },
          ],
        },
        {
          id: "m3-channels-and-segments",
          title: "Averages hide the truth: channels and segments",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `LedgerLite's blended LTV:CAC of 3.5 looks healthy. But averages combine very different customers. When the numbers are broken down by acquisition channel, the picture changes completely.`,
            },
            {
              type: "table",
              caption: "LedgerLite's economics by acquisition channel (monthly)",
              headers: ["Channel", "New customers", "Spend", "CAC", "Monthly churn", "Lifetime", "LTV", "LTV : CAC"],
              rows: [
                ["Paid online search", "250", "R1 050 000", "R4 200", "4.0%", "25 months", "R7 980", "1.9"],
                ["Accountant partner referrals", "250", "R400 000", "R1 600", "1.5%", "≈ 67 months", "R21 280", "13.3"],
                ["Outbound sales team", "100", "R750 000", "R7 500", "2.0%", "50 months", "R15 960", "2.1"],
                ["**Total / blended**", "**600**", "**R2 200 000**", "**≈ R3 667**", "**≈ 2.6%**", "", "", ""],
              ],
            },
            {
              type: "text",
              md: `Three insights emerge.

1. **Accountant referrals are extraordinary.** They are cheap to acquire, because partners recommend LedgerLite to clients they already serve, and customers stay much longer, because their accountant expects them to use it. Every rand spent here returns far more than anywhere else.
2. **Paid search customers barely pay back.** They are expensive and they churn fast, perhaps because they were comparing prices and never fully committed. Their LTV:CAC of 1.9 is below the rule-of-thumb threshold.
3. **Outbound sales is borderline.** It wins customers who stay reasonably well, but at a high cost. It might work better if it focused on larger customers paying for higher-tier plans.

The blended average tells LedgerLite it is "doing fine". The channel view tells it **where to move money**. (Weighted by customer numbers, blended churn is about 2.6%; the previous lesson rounded it to 2.5%.)`,
            },
            {
              type: "framework",
              title: "Cutting the data to find the truth",
              intro: "Break your customer economics down along these dimensions.",
              steps: [
                { name: "Acquisition channel", description: "Paid search, referrals, partners, direct sales, events. Channels differ in both CAC and the quality of customers they attract." },
                { name: "Customer segment", description: "Size, industry, region. A 50-person firm and a sole trader can have very different economics." },
                { name: "Product or plan", description: "Entry-level plans may attract price-sensitive customers who churn more; premium plans may retain better." },
                { name: "Cohort", description: "Customers grouped by the month they joined. Comparing cohorts shows whether economics are improving or worsening over time." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Channels have limits",
              md: `The obvious response is to move all spending into accountant referrals. But channels do not scale infinitely. There may be only so many accountants willing to refer, and paying them more per referral may not produce more referrals. The right move is usually to **invest in the best channel until its marginal CAC rises**, while fixing or shrinking the worst.`,
            },
            {
              type: "scenario",
              title: "Rebalancing the budget",
              situation: `You are LedgerLite's head of growth. The CEO wants to keep total spend at R2.2 million a month but improve unit economics. The partner team believes it could roughly double accountant referrals with a dedicated partner manager (R80 000 a month) and better partner tools. The paid search agency warns that cutting search spend sharply will reduce brand visibility.`,
              question: "What is the best plan?",
              options: [
                {
                  text: "Cut paid search to zero and put all of it into the partner channel.",
                  quality: "poor",
                  feedback:
                    "This assumes the partner channel can absorb R1 million more a month at the same CAC, which is unlikely. It also abandons a channel that may become profitable if targeted better. Wholesale moves based on averages often disappoint.",
                },
                {
                  text: "Invest in the partner manager and tools, reduce paid search to its best-performing keywords, and track CAC and churn by channel monthly to guide further shifts.",
                  quality: "best",
                  feedback:
                    "This invests where the economics are strongest, trims the weakest spending rather than abandoning a channel entirely, and builds the measurement needed for the next decision. If even a third of the expected extra referrals arrive, the R80 000 pays for itself many times over.",
                },
                {
                  text: "Keep the current split; the blended ratio of 3.5 is healthy.",
                  quality: "ok",
                  feedback:
                    "The blended figure is acceptable, but leaving the mix unchanged ignores clear evidence that some money could work much harder. It is safe but leaves value on the table.",
                },
                {
                  text: "Ask the paid search agency to propose how to improve its own performance.",
                  quality: "ok",
                  feedback:
                    "Worth doing, but the agency has an incentive to defend its budget. It is a useful input, not a plan.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ue-m3-segment-view",
              prompt:
                "Where in your organisation might an average be hiding very different results: by channel, customer type, region or product? What data would you need to find out?",
            },
            {
              type: "takeaways",
              items: [
                "Blended averages can hide channels or segments that create or destroy value.",
                "Channels differ in both acquisition cost and the quality and loyalty of customers they bring.",
                "Break the data down by channel, segment, plan and cohort.",
                "Shift investment towards the best channels until their marginal costs rise, rather than all at once.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "A business spends R900 000 on sales and marketing in a month and wins 300 customers. Each customer contributes R250 a month. What is the payback period?",
          options: ["3 months", "12 months", "36 months", "Under 1 month"],
          correctIndex: 1,
          explanation:
            "CAC = R900 000 ÷ 300 = R3 000. Payback = R3 000 ÷ R250 = 12 months. It takes a year of contribution to recover the cost of winning each customer.",
        },
        {
          id: "m3q2",
          prompt: "Monthly churn rises from 2% to 4%. What happens to the average customer lifetime?",
          options: [
            "It falls slightly, from 50 to 48 months",
            "It stays the same",
            "It doubles from 25 to 50 months",
            "It halves, from 50 to 25 months",
          ],
          correctIndex: 3,
          explanation:
            "Average lifetime ≈ 1 ÷ monthly churn. At 2%, that is 50 months; at 4%, it is 25 months. Doubling churn halves lifetime and therefore halves LTV, which is why retention is so valuable.",
        },
        {
          id: "m3q3",
          prompt: "Why should LTV be calculated using contribution rather than revenue?",
          options: [
            "Because revenue includes VAT",
            "Because contribution is always higher",
            "Because the business only keeps the contribution; using revenue overstates what each customer is worth",
            "Because accounting rules require it",
          ],
          correctIndex: 2,
          explanation:
            "A customer paying R399 a month whose service costs R80 to provide only contributes R319 towards acquisition and fixed costs. Comparing revenue-based LTV with CAC would overstate the return on acquisition spending.",
        },
        {
          id: "m3q4",
          prompt: "Channel A has a CAC of R2 000 and an LTV of R8 000. Channel B has a CAC of R5 000 and an LTV of R12 000. Which statement is most accurate?",
          options: [
            "Channel A has the better LTV:CAC ratio (4.0 vs 2.4), so extra spend is likely to work harder there, provided it can scale",
            "Channel B is better because its LTV is higher",
            "They are equally good",
            "Channel B is better because it costs more, so customers must be higher quality",
          ],
          correctIndex: 0,
          explanation:
            "Channel A returns R4 of lifetime contribution per R1 of acquisition cost; Channel B returns R2.40. Channel B's customers are worth more individually, but each rand spent there creates less value. The caveat is whether Channel A can absorb more spend without its CAC rising.",
        },
      ],
    },
    // ───────────────────────── MODULE 4 ─────────────────────────
    {
      id: "m4-decisions-with-unit-economics",
      title: "Making Decisions with Unit Economics",
      summary:
        "The final module applies everything to real decisions: finding customers who cost more to serve than they are worth, and choosing which levers to pull to improve the economics of the whole business.",
      lessons: [
        {
          id: "m4-cost-to-serve",
          title: "Cost to serve and customer profitability",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Two customers can buy the same products at the same price and still be worth very different amounts. One orders in full loads, pays on time and rarely calls. The other orders in small, urgent consignments, changes delivery times, disputes invoices and pays in 75 days. Their **gross margin** may be identical. Their **cost to serve** is not.

Cost to serve includes everything it takes to support a customer beyond the product itself: order handling, special delivery requirements, account management, customer service, returns and disputes, credit risk and the financing cost of late payment.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Baobab Freight",
              md: `**Baobab Freight** is a fictional road freight company operating between Johannesburg and Durban. Its finance team allocated cost to serve to its four largest customers by tracking consignment numbers, re-deliveries, account management time, waiting time at customer sites and payment days.`,
            },
            {
              type: "table",
              caption: "Baobab Freight: customer profitability (R million per year)",
              headers: ["Customer", "Revenue", "Gross margin", "Gross profit", "Cost to serve", "Customer profit"],
              rows: [
                ["A: Beverage manufacturer", "6.0", "22%", "1.32", "(0.40)", "**0.92**"],
                ["B: Fashion retailer", "4.5", "25%", "1.13", "(1.30)", "**(0.17)**"],
                ["C: Building materials", "2.0", "18%", "0.36", "(0.12)", "**0.24**"],
                ["D: Electronics importer", "1.5", "30%", "0.45", "(0.62)", "**(0.17)**"],
              ],
            },
            {
              type: "text",
              md: `The results surprise the sales team. **Customer D has the highest gross margin and loses money.** Customer B, the second-largest account, also loses money. Meanwhile Customer C, with the lowest margin, is solidly profitable.

Why? Customer B sends many small consignments to individual stores, demands time-slot deliveries at shopping centres (which often means waiting) and has a high rate of re-deliveries. Customer D requires an account manager almost full time, has frequent invoice disputes and pays in 75 days. Customer A and Customer C send full loads to a few locations and pay promptly.

When you plot cumulative profit against customers ranked from most to least profitable, many businesses find a pattern sometimes called the **whale curve**: the most profitable 20% to 30% of customers generate more than 100% of profit, and the rest give some of it back.`,
            },
            {
              type: "framework",
              title: "Options for an unprofitable customer",
              intro: "Dropping the customer is the last option, not the first.",
              steps: [
                { name: "Understand the drivers", description: "Identify which specific behaviours create the cost: small orders, waiting time, disputes, late payment." },
                { name: "Change the terms", description: "Introduce minimum consignment sizes, charges for re-delivery or waiting time, or early-payment incentives." },
                { name: "Change the service model", description: "Offer a lower-cost standard service and a premium service at a higher price; let the customer choose." },
                { name: "Reprice", description: "Price the account to reflect its true cost to serve, with the analysis to justify it." },
                { name: "Exit gracefully", description: "If none of these work, give notice and help the customer transition, freeing capacity for profitable work." },
              ],
            },
            {
              type: "scenario",
              title: "The fashion retailer renewal",
              situation: `Customer B's contract is up for renewal. The sales director wants to offer a 3% discount to secure the renewal because "they are our second-biggest client and we cannot lose the volume". The cost-to-serve analysis shows Customer B loses Baobab about R170 000 a year. The retailer is expanding to 20 more stores next year.`,
              question: "What is the best approach to the renewal?",
              options: [
                {
                  text: "Offer the 3% discount; volume is important and they are growing.",
                  quality: "poor",
                  feedback:
                    "A 3% discount on R4.5 million costs R135 000, increasing the loss to about R305 000 a year. Growth to 20 more stores with the same delivery pattern would make it worse. Volume that loses money is not worth protecting at any price.",
                },
                {
                  text: "Share the cost drivers with the retailer and propose new terms: consolidated deliveries to regional hubs, charges for waiting and re-delivery, or a premium price for time-slot delivery. Model the expansion under the new terms before committing.",
                  quality: "best",
                  feedback:
                    "This treats the account as fixable. Many customers do not know their own behaviour creates cost and will change it when shown. Consolidated deliveries or fair charges for special service could turn a loss into a profit, and the expansion then becomes an opportunity rather than a bigger problem.",
                },
                {
                  text: "Decline to renew; the account loses money.",
                  quality: "ok",
                  feedback:
                    "This stops the loss, but it gives up the chance to fix the account. Some of the cost allocated to Customer B may be fixed costs that will remain after it leaves, so the true saving could be smaller than R170 000. Exit should come after trying to restructure.",
                },
                {
                  text: "Renew on current terms and focus on winning new customers like A instead.",
                  quality: "ok",
                  feedback:
                    "Winning more customers like A is wise, but renewing B unchanged locks in a known loss, which will grow as the retailer adds stores.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Customers with the same gross margin can have very different cost to serve and profitability.",
                "Cost to serve includes order handling, special service, account management, disputes and payment terms.",
                "A small share of customers often generates more than all of the profit.",
                "Fix unprofitable accounts by changing terms, service model or price before considering an exit.",
              ],
            },
          ],
        },
        {
          id: "m4-improving-unit-economics",
          title: "Choosing the levers that matter",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Once you understand your unit economics, the obvious next question is how to improve them. There are only a handful of levers. The skill is choosing the ones with the biggest effect for the least risk in your particular situation.`,
            },
            {
              type: "framework",
              title: "Seven levers of unit economics",
              steps: [
                { name: "Price", description: "Raise list prices, reduce discounting, or charge for things previously given away. Usually the most powerful lever because the gain falls straight to contribution." },
                { name: "Mix", description: "Sell more of the higher-contribution products, or the products that earn most per unit of a constraint." },
                { name: "Variable cost", description: "Reduce materials, packaging, delivery or payment costs per unit through procurement, design or process changes." },
                { name: "Cost to serve", description: "Change order sizes, service levels, payment terms and support models for customers who cost more than they earn." },
                { name: "Acquisition cost", description: "Shift spend to more efficient channels, improve conversion, and invest in referrals." },
                { name: "Retention", description: "Reduce churn to extend customer lifetime and lift LTV, often the cheapest growth available." },
                { name: "Utilisation of fixed costs", description: "Spread fixed costs over more units by using spare capacity, provided each unit has positive contribution." },
              ],
            },
            {
              type: "text",
              md: `To see why price is usually the strongest lever, compare the effect of a **1% improvement** in each driver for Ndlovu Brewing, which sells 20 000 bottles a month at R22, with variable costs of R12 and fixed costs of R150 000 (monthly profit R50 000).`,
            },
            {
              type: "table",
              caption: "Ndlovu: effect of a 1% improvement on monthly profit",
              headers: ["1% improvement in", "Calculation", "Profit gain", "Profit increase"],
              rows: [
                ["Price (R22 → R22.22)", "20 000 × R0.22", "R4 400", "+8.8%"],
                ["Variable cost (R12 → R11.88)", "20 000 × R0.12", "R2 400", "+4.8%"],
                ["Volume (20 000 → 20 200)", "200 × R10", "R2 000", "+4.0%"],
                ["Fixed cost (R150 000 → R148 500)", "R1 500", "R1 500", "+3.0%"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "\"We will make it up on volume\"",
              md: `If each unit has **negative contribution**, more volume makes losses bigger, not smaller. Scale only helps when each unit contributes something to fixed costs. Many fast-growing businesses, especially in delivery and on-demand services, have discovered this painfully. Before investing in growth, confirm that the unit economics are positive, or that a credible, specific plan will make them so.`,
            },
            {
              type: "scenario",
              title: "The laundry start-up",
              situation: `You are an adviser to Metro Laundry, a fictional pickup-and-delivery laundry service in Johannesburg. Each order averages R220 in revenue, but variable costs (washing, two driver trips, packaging and payment fees) total R232, so each order loses R12. Monthly fixed costs are R380 000. The founders want to raise R10 million to expand to Pretoria and Durban, arguing that "scale will fix the economics".`,
              question: "What is your best advice?",
              options: [
                {
                  text: "Raise the money and expand quickly before competitors do.",
                  quality: "poor",
                  feedback:
                    "With negative contribution, each additional order loses R12, so expansion multiplies losses. Scale may reduce some costs, such as washing through bigger machines, but the founders have not shown which costs will fall or by how much.",
                },
                {
                  text: "Fix unit economics in Johannesburg first: test a minimum order or delivery fee, combine pickup and drop-off into one trip, increase order size with subscription bundles, and only expand once contribution is clearly positive.",
                  quality: "best",
                  feedback:
                    "This targets the specific levers that move contribution: price (fees, minimums), cost to serve (route density, one trip instead of two) and mix (larger bundles). Proving positive contribution in one city makes the expansion case far stronger and protects investors' money.",
                },
                {
                  text: "Cut fixed costs by moving to a cheaper facility.",
                  quality: "ok",
                  feedback:
                    "Lower fixed costs help the bottom line, but they do not change the fact that each order loses money. The core problem is in the unit, not the overhead.",
                },
                {
                  text: "Raise prices by 30% across the board.",
                  quality: "ok",
                  feedback:
                    "A price rise is the right type of lever, but a 30% jump risks losing many customers at once. Targeted changes, such as fees on small orders and better-priced bundles, are more likely to improve contribution without collapsing demand.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ue-m4-levers",
              prompt:
                "Which of the seven levers does your role influence most directly? Estimate what a 1% improvement in it would be worth to your organisation in rand.",
            },
            {
              type: "takeaways",
              items: [
                "There are seven main levers: price, mix, variable cost, cost to serve, acquisition cost, retention and fixed cost utilisation.",
                "Price is usually the most powerful lever because improvements fall straight to contribution.",
                "Volume only helps when each unit has positive contribution.",
                "Prove unit economics on a small scale before investing in growth.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "Customer X has a 28% gross margin and Customer Y has a 19% gross margin. Which conclusion is justified?",
          options: [
            "Customer X is more profitable",
            "Customer Y should be repriced",
            "Customer X should receive priority service",
            "No conclusion about profitability is possible without knowing each customer's cost to serve",
          ],
          correctIndex: 3,
          explanation:
            "Gross margin ignores the costs of serving each customer: delivery patterns, support, disputes and payment terms. As Baobab Freight's analysis showed, the highest-margin customer can be loss-making once those costs are included.",
        },
        {
          id: "m4q2",
          prompt: "A business sells 10 000 units a month at R100, with variable costs of R70 and fixed costs of R200 000. Which 5% improvement increases monthly profit the most?",
          options: [
            "Price rises to R105",
            "Volume rises to 10 500 units",
            "Fixed costs fall to R190 000",
            "Variable costs fall to R66.50",
          ],
          correctIndex: 0,
          explanation:
            "Price: 10 000 × R5 = R50 000 more profit. Variable cost: 10 000 × R3.50 = R35 000. Volume: 500 × R30 = R15 000. Fixed cost: R10 000. Price wins because the full increase drops to contribution.",
        },
        {
          id: "m4q3",
          prompt: "A delivery start-up loses R15 on every order and plans to triple its volume. What happens to its losses, all else equal?",
          options: [
            "They shrink because fixed costs are spread over more orders",
            "They stay the same",
            "They grow, because each additional order adds another R15 loss",
            "They disappear at scale",
          ],
          correctIndex: 2,
          explanation:
            "Spreading fixed costs only helps when each unit makes a positive contribution. With negative contribution, every extra order increases the loss. The business must fix price, cost or service model per order before growth can help.",
        },
        {
          id: "m4q4",
          prompt: "A large customer is unprofitable because it places many small, urgent orders. What is generally the best first step?",
          options: [
            "Terminate the contract immediately",
            "Show the customer the cost drivers and offer options, such as minimum order sizes, consolidated deliveries or a premium price for urgent service",
            "Give them a discount to increase their order sizes",
            "Assign them a more junior account manager",
          ],
          correctIndex: 1,
          explanation:
            "Many customers are unaware their ordering behaviour creates cost, and will change it when given options and fair pricing. Restructuring the terms can turn a loss into a profit while keeping the relationship. Exit is the last resort.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "An online pharmacy's average order is R420 (excluding VAT). Product cost is R290, picking R25, delivery R65, payment fees R8 and packaging R7. What is the contribution per order and the contribution margin?",
        options: ["R130 and 31%", "R25 and 6.0%", "R40 and 9.5%", "R65 and 15.5%"],
        correctIndex: 1,
        explanation:
          "Contribution = R420 − R290 − R25 − R65 − R8 − R7 = R25. Contribution margin = R25 ÷ R420 = 6.0%. R130 and 31% are the gross profit and gross margin, which ignore the per-order costs.",
      },
      {
        id: "fq2",
        prompt: "The pharmacy in the previous question has fixed costs of R750 000 a month. How many orders does it need each month to break even?",
        options: ["5 769", "11 538", "18 750", "30 000"],
        correctIndex: 3,
        explanation:
          "Break-even = R750 000 ÷ R25 = 30 000 orders. Using gross profit instead (R750 000 ÷ R130 ≈ 5 769) would underestimate the volume needed more than fivefold, which shows why contribution is the right measure.",
      },
      {
        id: "fq3",
        prompt: "A distributor has a 25% contribution margin. A sales manager proposes a 5% discount to win volume. What volume increase is needed to keep total contribution unchanged?",
        options: ["5%", "20%", "25%", "16.7%"],
        correctIndex: 2,
        explanation:
          "Required increase = 5 ÷ (25 − 5) = 25%. Contribution per unit falls from 25 to 20 (as a percentage of the original price), so volume must rise by 25 ÷ 20 = 1.25 times.",
      },
      {
        id: "fq4",
        prompt: "A manufacturer with a 40% contribution margin is considering a 6% price increase. What is the maximum volume it can lose and still earn the same total contribution?",
        options: ["About 13%", "6%", "40%", "About 24%"],
        correctIndex: 0,
        explanation:
          "Maximum volume loss = 6 ÷ (40 + 6) = 13%. Contribution per unit rises from 40 to 46, so the business earns the same total even if volume falls to 40 ÷ 46 = 87% of current levels.",
      },
      {
        id: "fq5",
        prompt: "A machine shop's CNC machine is fully booked. Part P earns R900 contribution and takes 3 machine hours. Part Q earns R600 and takes 1.5 hours. Which should it prioritise if demand exists for both?",
        options: [
          "Part P, because it earns more per part",
          "Either; they are equally profitable",
          "Neither until prices rise",
          "Part Q, because it earns R400 per machine hour against R300 for Part P",
        ],
        correctIndex: 3,
        explanation:
          "When the machine is the constraint, contribution per machine hour determines the best mix. Part Q earns R600 ÷ 1.5 = R400 per hour; Part P earns R900 ÷ 3 = R300 per hour.",
      },
      {
        id: "fq6",
        prompt: "A subscription business charges R250 a month with 76% contribution margin and 2% monthly churn. What is the approximate LTV?",
        options: ["R12 500", "R9 500", "R4 750", "R190"],
        correctIndex: 1,
        explanation:
          "Monthly contribution = R250 × 76% = R190. Average lifetime = 1 ÷ 2% = 50 months. LTV = R190 × 50 = R9 500. R12 500 uses revenue instead of contribution, which overstates value.",
      },
      {
        id: "fq7",
        prompt: "Sales and marketing spend rises from R1.0 million to R1.5 million a month, and new customers rise from 400 to 500. What is the marginal CAC of the extra customers?",
        options: ["R2 500", "R3 000", "R5 000", "R3 750"],
        correctIndex: 2,
        explanation:
          "Extra spend = R500 000; extra customers = 100; marginal CAC = R5 000. Blended CAC rises from R2 500 to R3 000, which looks modest, but the additional customers cost twice as much as the original average. Growth decisions should be judged on the marginal figure.",
      },
      {
        id: "fq8",
        prompt: "A company's blended LTV:CAC is 3.2. Which further analysis is most likely to change its marketing decisions?",
        options: [
          "Breaking CAC, churn and LTV down by acquisition channel and customer segment",
          "Recalculating the blended ratio monthly",
          "Comparing the blended ratio with competitors",
          "Increasing the marketing budget to test the ratio",
        ],
        correctIndex: 0,
        explanation:
          "A healthy average can hide channels that destroy value alongside channels that are extraordinary. The channel and segment view shows where to move money, which a blended figure cannot.",
      },
      {
        id: "fq9",
        prompt: "A cleaning services company finds that its highest-gross-margin client is loss-making after cost to serve. Which factor is most likely responsible?",
        options: [
          "The client pays on time and has standard requirements",
          "The client's sites are close to the depot",
          "The client buys a large volume of services",
          "The client requires frequent schedule changes, after-hours callouts and detailed custom reporting",
        ],
        correctIndex: 3,
        explanation:
          "Cost to serve is driven by behaviour: schedule changes, urgent callouts and bespoke reporting consume management time and staff overtime that gross margin does not capture. The other options describe a low cost-to-serve client.",
      },
      {
        id: "fq10",
        prompt: "A business sells 5 000 units a month at R300 with variable costs of R210 and fixed costs of R350 000. What is its margin of safety?",
        options: ["10%", "22%", "30%", "70%"],
        correctIndex: 1,
        explanation:
          "Contribution per unit = R90. Break-even = R350 000 ÷ R90 ≈ 3 889 units. Margin of safety = (5 000 − 3 889) ÷ 5 000 ≈ 22%. Volume could fall about 22% before the business makes a loss.",
      },
      {
        id: "fq11",
        prompt: "A founder says: \"We lose R8 per order now, but at ten times the volume we will be profitable.\" What is the most important question to ask?",
        options: [
          "Which specific variable costs per order will fall with scale, by how much, and when will contribution turn positive?",
          "How quickly can you reach ten times the volume?",
          "How much funding do you need?",
          "Who are your competitors?",
        ],
        correctIndex: 0,
        explanation:
          "Scale only reduces losses if it changes the unit economics. The founder must show which per-order costs fall (for example route density reducing delivery cost) and by how much. Without that, ten times the volume means ten times the per-order loss.",
      },
      {
        id: "fq12",
        prompt: "Which change would most directly increase a subscription business's LTV without changing its price?",
        options: [
          "Increasing advertising spend",
          "Hiring more salespeople",
          "Reducing monthly churn through better onboarding and support",
          "Opening a new acquisition channel",
        ],
        correctIndex: 2,
        explanation:
          "LTV = monthly contribution × lifetime, and lifetime ≈ 1 ÷ churn. Reducing churn extends lifetime directly. The other options affect how many customers are acquired, and at what cost, but not the value of each one.",
      },
    ],
  },
};

export default course;
