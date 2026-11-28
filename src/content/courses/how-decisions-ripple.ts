import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "how-decisions-ripple",
  description: `Most decisions at work look sensible from where they are made. Procurement finds a cheaper supplier. Sales wins a big order with a tight deadline. Finance tightens credit terms. Operations trims the maintenance budget. Each one hits its own target. Then, weeks or months later, the costs appear somewhere else: in overtime, returns, lost customers, stretched teams and missed numbers that nobody connects back to the original choice.

**How Decisions Ripple** teaches you to see those knock-on effects before they happen. You will learn to trace first-, second- and third-order consequences, recognise feedback loops and delays, and map how a decision in one function lands on sales, operations, finance, people and the customer. Then you will learn to put rough rand values on those ripples, weigh them honestly, involve the right people, and monitor decisions so you can adjust early when reality differs from the plan.

This is an intermediate course built on realistic, interlocking cases from retail, manufacturing, telecoms, healthcare and distribution. Its interactive scenarios put you in the position of the manager who has to make the call, with incomplete information and colleagues who see things differently. If you have ever watched a "saving" turn into a cost, this course is for you.`,
  outcomes: [
    "Trace the first-, second- and third-order effects of a business decision",
    "Recognise reinforcing and balancing feedback loops, and the delays that hide consequences",
    "Anticipate how decisions in sales, procurement, operations, finance and HR affect other functions and the customer",
    "Build a ripple map that identifies affected stakeholders, effects, timing, measures and owners",
    "Estimate the rand value of knock-on effects, including uncertain ones, and compare them with the headline benefit",
    "Involve affected colleagues and use techniques such as the pre-mortem to improve decisions",
    "Set leading indicators and review points so decisions can be adjusted early",
  ],
  audience: [
    "Managers and team leaders whose decisions affect other departments",
    "Specialists in procurement, finance, operations, sales and HR who want to make more joined-up recommendations",
    "Project and programme managers who need to anticipate unintended consequences",
    "Aspiring general managers building a cross-functional view of the business",
  ],
  modules: [
    // ───────────────────────── MODULE 1 ─────────────────────────
    {
      id: "m1-thinking-in-systems",
      title: "Thinking in Systems",
      summary:
        "An organisation is a connected system, so a change in one place moves things elsewhere. This module introduces orders of effect, feedback loops and delays: the three ideas that explain why so many sensible decisions produce surprising results.",
      lessons: [
        {
          id: "m1-orders-of-effect",
          title: "First, second and third-order effects",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Every decision has an intended effect: the reason it was made. That is the **first-order effect**. But the first-order effect then causes other changes, which cause further changes. These are **second- and third-order effects**, and they are where most surprises live.

The difficulty is that first-order effects are usually **immediate, visible and owned** by the person who made the decision. Second- and third-order effects are often **delayed, spread across other teams and hard to trace back**. A manager can therefore hit their own target while making the organisation worse off, without anyone noticing for months.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Jacaranda Home & Living cuts store hours",
              md: `**Jacaranda Home & Living**, a fictional homeware chain with 48 stores and annual store sales of about **R600 million**, faces pressure to cut costs. It reduces store staff hours by 15%, saving **R4.8 million a year**. The store operations budget is met. Six months later, store sales are down, and nobody is sure why.`,
            },
            {
              type: "table",
              caption: "Jacaranda: tracing the effects",
              headers: ["Order", "Effect", "Who notices", "When"],
              rows: [
                ["First", "Payroll falls by R4.8 million a year", "Store operations, finance", "Immediately"],
                ["Second", "Fewer staff on the floor; longer till queues; shelves restocked less often", "Customers, store managers", "Within weeks"],
                ["Second", "Fewer staff to help customers choose larger items (sofas, beds)", "Customers", "Within weeks"],
                ["Third", "Conversion (share of visitors who buy) falls from 22% to 21%", "Commercial team, if it is measured", "After two to three months"],
                ["Third", "Stock losses rise because fewer staff are watching the floor", "Loss prevention, finance", "After the next stock count"],
                ["Third", "Staff feel stretched; turnover rises; recruitment and training costs follow", "HR, store managers", "Over six to twelve months"],
              ],
            },
            {
              type: "text",
              md: `Now put rough numbers on the biggest ripple. A fall in conversion from 22% to 21% means about **4.5% fewer transactions** (1 ÷ 22), if footfall and average spend stay the same. On R600 million of sales, that is about **R27 million** less revenue. At Jacaranda's gross margin of 40%, it is about **R10.9 million** of lost gross profit.

The R4.8 million saving has cost more than twice as much in gross profit, before counting stock losses and staff turnover. Yet the store operations manager met their budget, and the sales shortfall appeared in a different report, months later, with many possible causes.`,
            },
            {
              type: "framework",
              title: "The \"and then what?\" habit",
              intro: "A simple discipline for tracing effects beyond the first order.",
              steps: [
                { name: "State the intended effect", description: "What is this decision supposed to achieve, in measurable terms?" },
                { name: "Ask \"and then what?\"", description: "For each effect, ask what it will cause next. Repeat at least twice." },
                { name: "Ask \"for whom?\"", description: "Which team, customer group or partner will feel each effect? They may not be in the room." },
                { name: "Ask \"when?\"", description: "Which effects are immediate and which are delayed? Delayed effects are the ones most often missed." },
                { name: "Ask \"how big?\"", description: "Roughly how large is each effect compared with the intended benefit?" },
              ],
            },
            {
              type: "scenario",
              title: "The overtime ban",
              situation: `You are the operations manager at a regional distribution centre for a grocery wholesaler. To meet a cost target, the regional director proposes banning overtime for three months, saving about R650 000. Overtime is currently used mainly on Mondays and Fridays, when order volumes peak, to make sure stores receive deliveries before trading starts.`,
              question: "What is the most useful response?",
              options: [
                {
                  text: "Implement the ban; it meets the target and is only for three months.",
                  quality: "poor",
                  feedback:
                    "The first-order saving is clear, but late deliveries to stores on peak days will cause stock-outs, lost sales for the stores and penalties or complaints from them. These effects could easily exceed R650 000 and damage customer relationships beyond the three months.",
                },
                {
                  text: "Trace the effects on peak days (late deliveries, store stock-outs, possible penalties) and propose alternatives that save a similar amount, such as shifting start times or using part-time staff on peak days.",
                  quality: "best",
                  feedback:
                    "This applies the \"and then what?\" habit and still takes the cost target seriously. Rescheduling shifts to match peaks may save much of the overtime cost without hurting deliveries, and gives the director a better option rather than just a warning.",
                },
                {
                  text: "Refuse; overtime is essential for service.",
                  quality: "ok",
                  feedback:
                    "You may be right about the service risk, but a flat refusal does not help the director meet a legitimate cost target. Offering alternatives is more constructive and more likely to protect service.",
                },
                {
                  text: "Implement the ban on Tuesdays to Thursdays only.",
                  quality: "ok",
                  feedback:
                    "This protects the peak days, which is sensible, but overtime is already used mainly on Mondays and Fridays, so the saving would be small. It avoids the ripple without really addressing the cost target.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "First-order effects are immediate and visible; second- and third-order effects are delayed and spread across teams.",
                "A manager can hit their own target while making the organisation worse off.",
                "Ask \"and then what?\", \"for whom?\", \"when?\" and \"how big?\" for every important decision.",
                "Rough numbers on the biggest ripples often change the decision.",
              ],
            },
          ],
        },
        {
          id: "m1-loops-and-delays",
          title: "Feedback loops and delays",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Effects do not only travel in straight lines. Often they loop back and amplify or dampen the original change. Recognising these **feedback loops** helps explain why some problems spiral and others correct themselves.

- A **reinforcing loop** amplifies change: more leads to more, or less leads to less. Word-of-mouth growth is a reinforcing loop. So is a service spiral, where poor service creates more work, which makes service worse.
- A **balancing loop** pushes back towards a level: when stock runs low, you reorder; when prices rise, demand falls. Balancing loops make systems stable, but they can also resist change you want.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "The Fibrelink call centre spiral",
              md: `**Fibrelink**, a fictional home internet provider, cut its call centre team to save costs. Waiting times rose. Rushed agents resolved fewer problems on the first call: first-contact resolution fell from **75% to 60%**.

Here is the loop. For 10 000 customer problems a week, at 75% first-contact resolution, the centre handles about **13 300 calls** (10 000 ÷ 0.75). At 60%, it handles about **16 700 calls** (10 000 ÷ 0.60). **Call volume rose by a quarter without a single extra customer or fault.** Longer queues made agents rush even more, and resolution fell further. The cost saving created the workload that made it unsustainable.`,
            },
            {
              type: "framework",
              title: "Spotting the loop",
              steps: [
                { name: "Look for work that creates more work", description: "Rework, repeat calls, returns, complaints, re-deliveries and corrections all feed back into the system that caused them." },
                { name: "Look for pressure that changes behaviour", description: "Stretched staff cut corners; anxious customers call more; discounted customers wait for the next discount." },
                { name: "Look for thresholds", description: "Loops often stay quiet until a tipping point: a queue length, a staff turnover rate, a stock-out level." },
                { name: "Break the loop at its cheapest point", description: "Fibrelink's cheapest fix was not more agents; it was improving first-contact resolution with better tools and training." },
              ],
            },
            {
              type: "text",
              md: `**Delays** make loops much harder to manage. If the effect of a decision arrives months later, people either do not connect it to the cause, or they overreact once it arrives.

Common delays in organisations include:

- **Hiring and training**: it can take three to six months to recruit and train a replacement, so turnover hits service long after the people left.
- **Customer churn**: customers often tolerate poor service for a while, then leave at renewal, sometimes a year later.
- **Reputation**: online reviews and word of mouth accumulate slowly but are slow to reverse.
- **Asset wear**: deferred maintenance shows up as breakdowns months or years later.

A useful rule: **the longer the delay, the more important it is to watch a leading indicator** that moves sooner. Fibrelink's leading indicator was first-contact resolution; churn was the lagging one.`,
            },
            {
              type: "scenario",
              title: "The discount habit",
              situation: `You are a category manager at an online electronics retailer. For the past year, the team has run a 20% sale every month-end to hit sales targets. Sales in the last week of each month are now very strong, but the first three weeks are getting weaker, and average margin has fallen four points. The commercial director asks whether to keep the month-end sales.`,
              question: "What is the best analysis?",
              options: [
                {
                  text: "Keep them; the month-end weeks are the strongest of the month.",
                  quality: "poor",
                  feedback:
                    "The strength of month-end is partly borrowed from the other three weeks. Customers have learned to wait for the discount, so the sales create the demand pattern that makes them seem necessary.",
                },
                {
                  text: "Explain the reinforcing loop: regular discounts teach customers to wait, which weakens full-price weeks, which creates pressure for more discounts. Propose phasing them out with less predictable, targeted promotions while tracking full-price sales.",
                  quality: "best",
                  feedback:
                    "This names the loop and breaks it gradually. Unpredictable, targeted promotions (for example on specific overstocked lines) reduce the incentive to wait. Tracking full-price weeks as a leading indicator shows whether customer behaviour is changing back.",
                },
                {
                  text: "Stop all promotions immediately to restore margin.",
                  quality: "ok",
                  feedback:
                    "The diagnosis is right, but a sudden stop could produce a sharp drop in sales before customers adjust, and the delay before full-price weeks recover may create panic. A phased approach manages the transition better.",
                },
              ],
            },
            {
              type: "reflection",
              key: "dr-m1-loop",
              prompt:
                "Describe a reinforcing loop you have seen at work, good or bad. What started it, what kept it going, and where could it have been broken most cheaply?",
            },
            {
              type: "takeaways",
              items: [
                "Reinforcing loops amplify change; balancing loops push systems back towards a level.",
                "Work that creates more work, such as repeat calls and rework, is a common source of spirals.",
                "Delays hide consequences and lead to late overreaction.",
                "Watch leading indicators that move before the lagging outcomes you ultimately care about.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "A store's conversion rate falls from 25% to 24%, with footfall and average spend unchanged. By roughly how much do transactions fall?",
          options: ["1%", "24%", "4%", "25%"],
          correctIndex: 2,
          explanation:
            "Transactions fall by 1 ÷ 25 = 4%. A one-point drop in conversion sounds small, but it is a 4% relative fall in sales, which can be large in rand terms.",
        },
        {
          id: "m1q2",
          prompt: "First-contact resolution in a call centre falls from 80% to 64%. With 8 000 customer problems a week, roughly how many calls does the centre now handle?",
          options: ["12 500", "10 000", "8 000", "6 400"],
          correctIndex: 0,
          explanation:
            "Calls ≈ problems ÷ first-contact resolution. Before: 8 000 ÷ 0.80 = 10 000 calls. After: 8 000 ÷ 0.64 = 12 500 calls, a 25% increase with no extra customers or faults.",
        },
        {
          id: "m1q3",
          prompt: "Which is an example of a balancing loop?",
          options: [
            "Satisfied customers recommend a business, bringing more customers",
            "When stock falls below a set level, an automatic reorder brings it back up",
            "Staff turnover increases workload, causing more turnover",
            "Discounts teach customers to wait for the next discount",
          ],
          correctIndex: 1,
          explanation:
            "A balancing loop pushes a system back towards a target level. Automatic reordering keeps stock within a range. The other options are reinforcing loops, where change amplifies itself.",
        },
        {
          id: "m1q4",
          prompt: "Why are delayed effects especially dangerous in decision-making?",
          options: [
            "They are always small",
            "They only affect finance",
            "They can be ignored until the next financial year",
            "They are hard to link to their cause, so people either miss them or overreact when they appear",
          ],
          correctIndex: 3,
          explanation:
            "When consequences appear months later, they are often blamed on something else, or they arrive in a rush that triggers panicked responses. Leading indicators help by revealing the trend early.",
        },
      ],
    },
    // ───────────────────────── MODULE 2 ─────────────────────────
    {
      id: "m2-ripples-across-functions",
      title: "Ripples Across Functions",
      summary:
        "Decisions made in one function routinely land on others. This module follows decisions from sales, procurement, operations, finance and HR as they move through the organisation to the customer, with worked numbers.",
      lessons: [
        {
          id: "m2-when-sales-says-yes",
          title: "When sales says yes",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Sales decisions are among the most common sources of ripples, because sales teams are rewarded for winning business and the costs of serving that business often land elsewhere. That is not a criticism of salespeople; it is a feature of how most organisations are designed. Understanding it helps everyone make better calls.

Typical sales commitments that ripple are: **shorter lead times, customised products, special packaging or labelling, extended payment terms, price concessions and service promises**.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Protea Packaging's rush order",
              md: `**Protea Packaging**, a fictional corrugated box manufacturer in Gqeberha, has a standard lead time of 12 working days. A citrus exporter offers a **R6 million order** for the peak export season, but needs delivery in **5 days**. The order has a normal contribution margin of **25%**, or R1.5 million. The sales manager accepts, delighted with the largest single order of the year.`,
            },
            {
              type: "table",
              caption: "Protea: following the ripples",
              headers: ["Where it lands", "Effect", "Estimated cost"],
              rows: [
                ["Production", "Weekend shifts and overtime to fit the order in", "R180 000"],
                ["Procurement", "Emergency paper and board purchases at an 8% premium (on R3 million of materials)", "R240 000"],
                ["Other customers", "Three orders delayed; one customer applies its late-delivery penalty", "R90 000"],
                ["Other customers", "A food manufacturer, frustrated by repeated delays, moves its business to a competitor (R1.5 million revenue a year at 25% contribution)", "R375 000 a year in lost contribution"],
                ["Finance", "The exporter pays in 90 days, not the standard 30, adding to the overdraft", "Interest on R6 million for an extra 60 days, about R115 000"],
                ["**Total ripple cost (first year)**", "", "**About R1.0 million**"],
              ],
            },
            {
              type: "text",
              md: `The order still makes money: about R1.5 million of headline contribution less about R1.0 million of ripple costs leaves roughly **R0.5 million**, about a third of what the sales manager reported. And the lost food manufacturer is not a one-year cost; that contribution is gone every year until the customer is won back.

The lesson is not "never accept rush orders". It is that **the price and terms should reflect the full cost of saying yes**. A rush premium of 10% (R600 000) and standard payment terms would have covered most of the ripple. Alternatively, Protea could have accepted a 5-day lead time for part of the order and 12 days for the rest, protecting other customers.`,
            },
            {
              type: "framework",
              title: "Questions before saying yes",
              steps: [
                { name: "Capacity", description: "Does this displace other work? Whose orders will move, and how will those customers react?" },
                { name: "Cost", description: "What extra costs (overtime, expediting, special materials) does this create, and are they in the price?" },
                { name: "Cash", description: "When will we be paid, and what does that do to working capital?" },
                { name: "Precedent", description: "Will other customers expect the same terms? Will this customer expect it every time?" },
                { name: "Promise", description: "Can operations actually deliver it reliably? A failed promise often costs more than a declined one." },
              ],
            },
            {
              type: "scenario",
              title: "The next rush order",
              situation: `A month later, a second exporter asks Protea for a R4 million order in 6 days. You are now the commercial manager. Production says it can only do it by delaying two regular customers' orders by about a week. The exporter is a potential long-term client.`,
              question: "What is the best approach?",
              options: [
                {
                  text: "Accept at the normal price; the long-term relationship is worth it.",
                  quality: "poor",
                  feedback:
                    "This repeats the first order's mistake. The ripple costs are similar, regular customers have already been let down once, and accepting at the normal price teaches the exporter that rush delivery is free.",
                },
                {
                  text: "Offer the order with a rush premium and standard payment terms, or a split delivery (part in 6 days, the balance in 12), and consult the two regular customers before moving their orders.",
                  quality: "best",
                  feedback:
                    "This prices the ripple, protects cash, and treats regular customers as partners rather than collateral damage. Some regular customers may accept a short delay if asked in advance, perhaps in exchange for priority on their next order. The exporter learns that fast delivery has value, which supports future pricing.",
                },
                {
                  text: "Decline; the last rush order cost us a customer.",
                  quality: "ok",
                  feedback:
                    "Learning from the last order is good, but declining outright may lose a valuable long-term client. The problem with the first order was the terms, not the fact of accepting it.",
                },
                {
                  text: "Accept and tell production to find a way without delaying anyone.",
                  quality: "poor",
                  feedback:
                    "Production has already said this is not possible without delays. Overriding that judgement sets up a failed promise to someone, and erodes trust between sales and operations.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Sales commitments on lead time, customisation, terms and price often create costs in other functions.",
                "Trace the effects on production, procurement, other customers and cash before agreeing.",
                "The right response is usually to price and structure the commitment to cover its full cost, not to refuse.",
                "Ask about capacity, cost, cash, precedent and the reliability of the promise.",
              ],
            },
          ],
        },
        {
          id: "m2-savings-that-cost",
          title: "Savings that cost: procurement, operations, finance and HR",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Cost-saving decisions are especially prone to ripples, because the saving is usually precise and immediate, while the costs are vague and delayed. That asymmetry means savings tend to be overestimated and their side effects underestimated.

The table below lists common decisions in support and operational functions, the ripple they often cause, and where it lands.`,
            },
            {
              type: "table",
              caption: "Common decisions and their ripples",
              headers: ["Decision", "Intended effect", "Common ripple", "Where it lands"],
              rows: [
                ["Procurement switches to a cheaper supplier", "Lower unit cost", "More defects, late deliveries, line stoppages", "Production, quality, customers"],
                ["Finance tightens credit terms from 60 to 30 days", "Faster cash collection", "Some customers buy elsewhere; sales targets missed", "Sales, revenue"],
                ["Operations cuts preventive maintenance", "Lower maintenance spend", "Breakdowns, emergency repairs, overtime", "Production, delivery, finance (later)"],
                ["HR freezes hiring", "Lower payroll", "Overtime, burnout, turnover, slower service", "Teams, customers, HR (recruitment costs later)"],
                ["Marketing runs a large promotion", "Higher sales", "Stock-outs, delivery delays, complaints", "Supply chain, customer service"],
                ["IT postpones a system upgrade", "Lower capital spend", "Workarounds, security risk, slower processes", "All users, risk and compliance"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Kasi Foods and the cheaper film",
              md: `**Kasi Foods**, a fictional snack manufacturer in Johannesburg, produces about **40 million packs a year**. Procurement is offered a packaging film that would save **R1.4 million a year**. In factory trials, the seal failure rate on the high-speed line rose from **0.3% to 0.8%**.

That is an extra 0.5% of 40 million packs, or **200 000 failed packs a year**. Most are caught on the line, but each costs about R2.50 in product and rework, about **R500 000**. Some escape into stores, where retailers charge back for damaged stock and customers complain. The quality manager is uneasy; the procurement manager points to the R1.4 million saving.`,
            },
            {
              type: "text",
              md: `Notice the pattern. The saving is a single, confident number. The costs are several smaller, less certain numbers spread across quality, production, sales and customer relationships. In most organisations, the confident number wins the meeting.

Three questions help rebalance the discussion:

1. **Who else is affected, and have they been asked?** The quality manager and the key account managers for the retailers should be part of the decision.
2. **What is the worst plausible outcome, not just the expected one?** If a major retailer delists a product because of repeated quality problems, the cost could be far larger than the saving.
3. **Is there a way to get most of the saving with less of the risk?** For example, using the new film only on slower lines where seal failure did not rise, or requiring the supplier to guarantee seal performance.

We will put numbers on the Kasi Foods case in Module 3.`,
            },
            {
              type: "scenario",
              title: "Tightening credit terms",
              situation: `You are the financial manager at an industrial equipment distributor. Debtor days have crept up to 68, and the overdraft is near its limit. You plan to cut standard credit terms from 60 to 30 days for all customers. Your largest 20 customers, who account for 55% of sales, mostly pay on time at 60 days; the late payers are mainly smaller accounts.`,
              question: "What is the best way to proceed?",
              options: [
                {
                  text: "Apply 30 days to everyone; consistency is fairer and simpler.",
                  quality: "poor",
                  feedback:
                    "Consistency sounds fair, but it imposes the change on the large customers who are not causing the problem and who have the most bargaining power. Some may move to competitors, and the sales team will face a revenue problem that finance created.",
                },
                {
                  text: "Target the problem: enforce existing terms firmly with late-paying accounts, consider shorter terms for new or high-risk customers, and agree any changes with the sales team before telling customers.",
                  quality: "best",
                  feedback:
                    "This addresses the cause (late payers) rather than penalising good customers, and involves sales, who will feel the ripple. Enforcing existing terms may bring debtor days well below 68 without changing them for anyone.",
                },
                {
                  text: "Offer a 2% discount to anyone who pays within 10 days.",
                  quality: "ok",
                  feedback:
                    "Early-payment discounts can work, but they are expensive: 2% for paying 50 days early is equivalent to an annual rate of roughly 15%. They also mostly attract customers who already pay on time. It may help cash but at a high cost.",
                },
                {
                  text: "Ask sales to collect overdue payments as part of their targets.",
                  quality: "ok",
                  feedback:
                    "Involving sales in collections can help, since they have the relationships. But on its own, it does not address the policy question and may strain customer relationships if handled clumsily.",
                },
              ],
            },
            {
              type: "reflection",
              key: "dr-m2-saving-ripple",
              prompt:
                "Think of a cost-saving decision in your organisation that created costs elsewhere. Who made it, who felt the effects, and were the two groups ever in the same conversation?",
            },
            {
              type: "takeaways",
              items: [
                "Savings tend to be precise and immediate; their costs tend to be vague, delayed and spread across teams.",
                "Ask who else is affected, what the worst plausible outcome is, and whether most of the saving can be achieved with less risk.",
                "Target the actual cause of a problem rather than imposing broad changes on everyone.",
                "Involve the functions that will feel the ripple before the decision is made.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "A sales rep wins a R2 million order with a 30% contribution margin. Fulfilling it requires R150 000 of overtime and R90 000 of expedited freight, and delays another customer who applies a R60 000 penalty. What is the order's contribution after these ripple costs?",
          options: ["R600 000", "R300 000", "R1 700 000", "R240 000"],
          correctIndex: 1,
          explanation:
            "Headline contribution = 30% × R2 million = R600 000. Ripple costs = R150 000 + R90 000 + R60 000 = R300 000. Net contribution = R300 000, half the headline figure.",
        },
        {
          id: "m2q2",
          prompt: "Why are cost-saving decisions particularly prone to underestimating ripples?",
          options: [
            "The saving is usually precise and immediate, while knock-on costs are uncertain, delayed and fall on other teams",
            "Savings are always smaller than they appear",
            "Finance teams do not check savings",
            "Ripple costs only affect customers",
          ],
          correctIndex: 0,
          explanation:
            "A confident, immediate number tends to dominate a discussion of uncertain, delayed costs spread across teams. Recognising that asymmetry is the first step to weighing the two fairly.",
        },
        {
          id: "m2q3",
          prompt: "An operations manager halves the preventive maintenance budget. Which ripple is most likely?",
          options: [
            "Immediate improvement in product quality",
            "Higher sales",
            "Lower overtime",
            "More breakdowns and emergency repairs months later, with production delays and overtime",
          ],
          correctIndex: 3,
          explanation:
            "Deferred maintenance is a classic delayed ripple. The saving is immediate, but equipment wears and fails later, causing unplanned downtime, emergency repair costs and overtime to catch up. These costs often exceed the saving.",
        },
        {
          id: "m2q4",
          prompt: "A rush order would displace two regular customers' orders. Which approach best manages the ripple?",
          options: [
            "Accept at the normal price and move the regular orders without telling those customers",
            "Decline all rush orders as a matter of policy",
            "Price the rush to reflect its full cost, and consult the affected customers before moving their orders",
            "Ask production to absorb it without delays",
          ],
          correctIndex: 2,
          explanation:
            "Pricing the rush covers its costs, and consulting regular customers turns a potential grievance into a negotiated arrangement. Moving orders silently damages trust; blanket refusals forgo good business; and overriding production sets up a failed promise.",
        },
      ],
    },
    // ───────────────────────── MODULE 3 ─────────────────────────
    {
      id: "m3-mapping-and-quantifying",
      title: "Mapping and Quantifying Ripples",
      summary:
        "Seeing ripples is the first step; making them concrete enough to influence a decision is the second. This module gives you a practical ripple map and shows how to put rough rand values on uncertain effects.",
      lessons: [
        {
          id: "m3-ripple-mapping",
          title: "Building a ripple map",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A **ripple map** is a simple, structured way of capturing the likely effects of a decision before it is made. It turns the \"and then what?\" habit into something you can share, discuss and improve with colleagues.

It does not need special software. A table on one page is usually enough. What matters is that it forces you to consider every affected group, the timing of effects and how you will know whether they are happening.`,
            },
            {
              type: "framework",
              title: "The ripple map in six columns",
              steps: [
                { name: "Stakeholder", description: "Who is affected: a function, team, customer group, supplier or regulator." },
                { name: "Effect", description: "What changes for them, positive or negative. Include second- and third-order effects." },
                { name: "Timing", description: "When the effect is likely to appear: immediately, within weeks, within months or longer." },
                { name: "Size", description: "A rough estimate in rand, hours, percentage points or customers, even if uncertain." },
                { name: "Signal", description: "The measure that will show whether the effect is happening, ideally a leading indicator." },
                { name: "Owner", description: "Who will watch the signal and raise the alarm if needed." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Riverside Private Hospital reduces agency nursing",
              md: `**Riverside Private Hospital**, a fictional 220-bed hospital, spends about R20 million a year on agency nurses to cover vacancies and peaks. The hospital manager proposes cutting agency use by 30%, saving about **R6 million**, by relying more on permanent staff and a small internal relief pool. Before deciding, the management team builds a ripple map.`,
            },
            {
              type: "table",
              caption: "Riverside: ripple map for cutting agency nursing by 30%",
              headers: ["Stakeholder", "Effect", "Timing", "Size (rough)", "Signal", "Owner"],
              rows: [
                ["Finance", "Agency spend falls", "Immediate", "−R6.0m a year", "Monthly agency spend", "Financial manager"],
                ["Permanent nurses", "More overtime and extra shifts", "Within weeks", "+R1.5m overtime; fatigue risk", "Overtime hours per nurse", "Nursing manager"],
                ["Permanent nurses", "Burnout and resignations if overtime persists", "Three to nine months", "Each resignation costs about R120 000 to replace", "Resignations; sick leave", "HR manager"],
                ["Theatre and surgeons", "Lists cancelled when theatre nurses are short", "Within weeks", "Each cancelled list loses about R150 000 revenue", "Cancelled or shortened lists", "Theatre manager"],
                ["Surgeons", "Some move lists to a competing hospital", "Three to twelve months", "Potentially several million rand a year", "Theatre bookings per surgeon", "Hospital manager"],
                ["Patients", "Longer response times; lower satisfaction", "Within weeks", "Hard to price; affects reputation", "Patient experience scores; call-bell response", "Quality manager"],
                ["Regulators and funders", "Risk of breaching staffing norms", "Any time", "Serious; potential sanctions", "Nurse-to-patient ratios per shift", "Clinical executive"],
              ],
            },
            {
              type: "text",
              md: `The map changes the conversation. The headline saving is R6 million, but the second-order costs include about R1.5 million in overtime, plus significant risks to theatre revenue and surgeon loyalty that could dwarf the saving. A single cancelled theatre list costs about R150 000 in revenue; **40 cancelled lists a year would wipe out the saving**.

The team does not abandon the idea. Instead, it decides to cut agency use in **wards** by 30% (where the relief pool can cover) while protecting **theatre** staffing, and to review overtime and resignations monthly. The expected saving falls to about R4 million, but most of the risk is removed.`,
            },
            {
              type: "scenario",
              title: "Who is missing from the map?",
              situation: `You are part of a project team at a national retailer planning to close 12 small stores and move those customers online with free delivery. The ripple map covers finance (rent savings), store staff (redundancies), the e-commerce team (more orders) and customers (convenience). The project lead says the map is complete.`,
              question: "Which addition would most improve the map?",
              options: [
                {
                  text: "Add the logistics and distribution team, who will handle many more small home deliveries, and customers who cannot or will not shop online.",
                  quality: "best",
                  feedback:
                    "Home delivery is far more expensive per order than store replenishment, so logistics costs could absorb much of the rent saving. Some customers, often older or in areas with poor connectivity, may simply switch to competitors. Both are significant second-order effects missing from the map.",
                },
                {
                  text: "Add the marketing team, who will need to promote the online store.",
                  quality: "ok",
                  feedback:
                    "Marketing is a reasonable addition, but its effect is smaller and more manageable than the logistics cost and customer-loss effects, which could determine whether the plan works financially.",
                },
                {
                  text: "Add the board, who will want to approve the closures.",
                  quality: "poor",
                  feedback:
                    "The board is a decision-maker, not a stakeholder affected by ripples in the operational sense. Adding it does not reveal new effects.",
                },
                {
                  text: "The map is complete; move to implementation.",
                  quality: "poor",
                  feedback:
                    "The map misses the teams and customers most likely to determine whether the plan succeeds. Moving to implementation now risks discovering these effects after the stores have closed, when the decision is hard to reverse.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A ripple map captures stakeholder, effect, timing, size, signal and owner for each likely effect.",
                "It makes second-order costs and risks visible alongside the headline benefit.",
                "Often the outcome is not to abandon a decision but to reshape it, keeping most of the benefit with less risk.",
                "Always ask which affected teams or customer groups are missing from the map.",
              ],
            },
          ],
        },
        {
          id: "m3-putting-numbers-on-ripples",
          title: "Putting numbers on uncertain effects",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Ripples are easy to dismiss when they are described in words ("there may be quality issues") and the benefit is described in rand ("we save R1.4 million"). To compete fairly in a decision, ripples need numbers too, even rough ones.

You do not need precision. You need **order of magnitude**: is this ripple worth R10 000, R100 000 or R1 million? That is usually enough to change or confirm a decision.`,
            },
            {
              type: "framework",
              title: "Three ways to estimate a ripple",
              steps: [
                {
                  name: "Volume × unit cost",
                  description: "For effects that are fairly certain: number of extra defects, calls, hours or deliveries multiplied by the cost of each.",
                },
                {
                  name: "Probability × impact (expected value)",
                  description: "For effects that may or may not happen: estimate the chance and the cost if it does. A 10% chance of losing a R3 million contract has an expected cost of R300 000.",
                },
                {
                  name: "Range, not a point",
                  description: "Give a low, likely and high estimate. If the decision is right across the whole range, you can proceed confidently. If it flips within the range, you need better information.",
                },
              ],
            },
            {
              type: "text",
              md: `Return to **Kasi Foods** and its cheaper packaging film, saving R1.4 million a year. The team estimates the ripples.`,
            },
            {
              type: "table",
              caption: "Kasi Foods: estimating the ripples of the cheaper film (per year)",
              headers: ["Effect", "Method", "Low", "Likely", "High"],
              rows: [
                ["Seal failures caught on the line (200 000 packs × R2.50)", "Volume × unit cost", "R400 000", "R500 000", "R650 000"],
                ["Retailer chargebacks for damaged packs reaching stores", "Volume × unit cost", "R80 000", "R150 000", "R300 000"],
                ["Line slowed by 3% to reduce failures (lost output)", "Volume × contribution", "R0", "R200 000", "R350 000"],
                ["Major retailer delists two products (contract worth R3m contribution)", "Probability × impact (5%, 10%, 25%)", "R150 000", "R300 000", "R750 000"],
                ["**Total ripple cost**", "", "**R630 000**", "**R1 150 000**", "**R2 050 000**"],
                ["**Net benefit (R1.4m saving minus ripples)**", "", "**R770 000**", "**R250 000**", "**−R650 000**"],
              ],
            },
            {
              type: "text",
              md: `The picture is now clear enough to decide. In the likely case, the switch is worth only about **R250 000**, a fraction of the headline saving. In the high case, it **loses R650 000** and risks a major retailer relationship. The decision flips within the range, so it is not a safe bet as proposed.

The team looks for a better option. The supplier agrees to a **seal-performance guarantee** with credits if failures exceed 0.4%, and Kasi uses the new film only on its two slower lines, where trials showed no increase in failures. The saving falls to about R900 000, but the ripple costs nearly disappear. Net benefit: about **R850 000, with far less risk**.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Name your assumptions",
              md: `Rough estimates are persuasive only when the assumptions are visible. Write them down ("10% chance of delisting, based on the retailer's quality policy and two previous warnings"). This invites colleagues to improve the estimate rather than dismiss it, and it shows decision-makers you have done the work honestly.`,
            },
            {
              type: "scenario",
              title: "Presenting the numbers",
              situation: `You have completed the Kasi Foods analysis. In the meeting, the procurement manager says: "These ripple numbers are guesses. My R1.4 million saving is a signed quote." The operations director looks to you for a response.`,
              question: "What is the most effective reply?",
              options: [
                {
                  text: "Agree that the estimates are uncertain, and withdraw them so the decision can be based on firm numbers.",
                  quality: "poor",
                  feedback:
                    "Withdrawing the estimates treats an uncertain cost as zero, which is the least accurate number of all. The real choice is between a rough estimate and ignoring the effect completely.",
                },
                {
                  text: "Acknowledge the uncertainty, show that the estimates are based on trial data and the retailer's policy, point out that the decision flips within a plausible range, and present the alternative that keeps most of the saving with much less risk.",
                  quality: "best",
                  feedback:
                    "This respects the procurement manager's point while explaining why uncertain costs still matter. Showing the range and offering a better option moves the discussion from \"your number versus mine\" to \"which option is best for the business\", which is easier for everyone to support.",
                },
                {
                  text: "Insist that the ripple costs are more important than the saving.",
                  quality: "ok",
                  feedback:
                    "In the high case they are, but in the low case they are not. Insisting turns it into a contest. Presenting the range and the alternative is more persuasive and more accurate.",
                },
              ],
            },
            {
              type: "reflection",
              key: "dr-m3-estimate",
              prompt:
                "Pick a ripple from a current decision in your area. Estimate it using one of the three methods, with a low, likely and high value. Does the decision hold across the range?",
            },
            {
              type: "takeaways",
              items: [
                "Ripples described only in words lose to benefits described in rand; give them numbers.",
                "Use volume × unit cost, probability × impact, and ranges to estimate uncertain effects.",
                "If a decision flips within the plausible range, look for a better option or better information.",
                "Make assumptions visible so colleagues can improve the estimates rather than dismiss them.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "There is an estimated 15% chance that a decision causes the loss of a contract worth R2 million in annual contribution. What is the expected annual cost of that risk?",
          options: ["R2 million", "R150 000", "R15 000", "R300 000"],
          correctIndex: 3,
          explanation:
            "Expected value = probability × impact = 15% × R2 million = R300 000. This allows a risk that may or may not happen to be weighed alongside more certain costs and benefits.",
        },
        {
          id: "m3q2",
          prompt: "Which column of a ripple map helps you detect an effect early, before the final outcome appears?",
          options: ["Stakeholder", "Size", "Signal", "Timing"],
          correctIndex: 2,
          explanation:
            "The signal is the measure that shows whether the effect is happening, ideally a leading indicator. For Riverside, overtime hours per nurse was a signal of future resignations.",
        },
        {
          id: "m3q3",
          prompt: "A decision's net benefit is +R900 000 in the low-ripple case, +R200 000 in the likely case and −R400 000 in the high case. What should you conclude?",
          options: [
            "The decision is not robust; look for a modified option or better information before committing",
            "Proceed, since the likely case is positive",
            "Reject it, since the high case is negative",
            "Average the three cases and proceed if positive",
          ],
          correctIndex: 0,
          explanation:
            "When the outcome flips from positive to negative within the plausible range, the decision depends heavily on uncertain assumptions. Seeking a variant that reduces the downside, or information that narrows the range, is wiser than proceeding or rejecting outright.",
        },
        {
          id: "m3q4",
          prompt: "At Riverside, each cancelled theatre list loses about R150 000 of revenue. How many cancellations a year would offset the R6 million agency saving?",
          options: ["4", "40", "400", "150"],
          correctIndex: 1,
          explanation:
            "R6 000 000 ÷ R150 000 = 40 lists. Framing a ripple as a break-even number (\"40 cancelled lists cancels the saving\") makes the risk tangible and gives the team a clear threshold to monitor.",
        },
      ],
    },
    // ───────────────────────── MODULE 4 ─────────────────────────
    {
      id: "m4-better-decisions",
      title: "Making and Steering Better Decisions",
      summary:
        "Seeing and quantifying ripples is only useful if it shapes how decisions are made and managed. This module covers involving affected colleagues, testing decisions before committing, and monitoring them so you can adjust early.",
      lessons: [
        {
          id: "m4-involving-the-ripple-owners",
          title: "Involving the people who feel the ripple",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The people best placed to predict a ripple are usually the people who will feel it. The warehouse supervisor knows what a rush order does to the picking schedule. The credit controller knows which customers will leave if terms tighten. The ward sister knows what a staffing cut means at 3 a.m.

Yet these people are often not in the room when the decision is made. Involving them is not about consensus or slowing decisions down; it is about **getting better information before committing**.`,
            },
            {
              type: "framework",
              title: "Three questions for every ripple owner",
              intro: "Ask each affected function these questions before an important decision.",
              steps: [
                { name: "What changes for you?", description: "How will this decision affect your work, costs, customers or targets?" },
                { name: "What would worry you?", description: "What could go wrong that the people proposing it might not see?" },
                { name: "What would make it work?", description: "What change to the decision, timing or support would reduce the risk?" },
              ],
            },
            {
              type: "text",
              md: `The third question is the most valuable. It turns potential objectors into contributors. At Protea Packaging, asking production \"what would make a 5-day lead time work?\" might have produced the split-delivery idea before the order was accepted.

A second powerful technique is the **pre-mortem**. Before committing, gather the people involved and say: *imagine it is six months from now and this decision has failed badly. What went wrong?* Each person writes down reasons independently, then the group shares them. Because the failure is assumed, people feel freer to raise concerns they might otherwise keep to themselves, especially those who are junior or who fear being seen as negative.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "A pre-mortem at Riverside",
              md: `When Riverside's management team ran a pre-mortem on the agency nursing cut, the theatre manager wrote: "Two senior surgeons moved their lists to the competitor after three cancellations in one month." The HR manager wrote: "Four experienced ICU nurses resigned in the same quarter because of overtime." Neither had raised these points in the earlier meeting. Both led directly to the decision to protect theatre and ICU staffing.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Consultation is not abdication",
              md: `Involving ripple owners does not mean every function gets a veto. Someone still has to decide, and some ripples are worth accepting. The aim is to make the trade-off **knowingly**, with the people affected understanding why, rather than discovering it later.`,
            },
            {
              type: "scenario",
              title: "Sales versus operations",
              situation: `You are general manager of a regional office furniture manufacturer. The sales director wants to offer a 15-colour range of chair fabrics (currently 5) to win corporate contracts from a competitor. The operations manager says it will triple fabric inventory, increase changeovers and lengthen lead times. They have been arguing by email for a week and both have copied you.`,
              question: "What is your best move?",
              options: [
                {
                  text: "Side with sales; winning new contracts is the priority.",
                  quality: "poor",
                  feedback:
                    "This ignores real operational costs and signals that operations' concerns do not count. If lead times lengthen, existing customers may suffer, and the new contracts may be won on promises that cannot be kept.",
                },
                {
                  text: "Side with operations; complexity is expensive.",
                  quality: "poor",
                  feedback:
                    "Complexity is costly, but so is losing contracts to a competitor. Deciding for one side without exploring the trade-off misses a potential solution and leaves the sales director feeling unheard.",
                },
                {
                  text: "Bring them together, ask sales to quantify the contracts at stake and operations to quantify the extra inventory and lead-time impact, and explore options such as a core range in stock with additional colours made to order at a longer lead time.",
                  quality: "best",
                  feedback:
                    "This moves the argument from positions to numbers and options. A core-plus-made-to-order range may capture most of the sales benefit with a fraction of the inventory cost. Both directors contribute to the solution, which makes it far more likely to work.",
                },
                {
                  text: "Ask them to sort it out between themselves.",
                  quality: "ok",
                  feedback:
                    "Encouraging peers to resolve issues directly is healthy, but they have already tried for a week. They need a structure (numbers and options) and possibly a decision from you.",
                },
              ],
            },
            {
              type: "reflection",
              key: "dr-m4-ripple-owners",
              prompt:
                "For a decision you are currently involved in, who are the ripple owners? Have they been asked the three questions? If not, when could you ask them?",
            },
            {
              type: "takeaways",
              items: [
                "The people who feel a ripple are usually best placed to predict it.",
                "Ask each ripple owner what changes, what worries them and what would make it work.",
                "A pre-mortem surfaces concerns people might otherwise keep to themselves.",
                "Consultation improves the decision; it does not replace the need for someone to decide.",
              ],
            },
          ],
        },
        {
          id: "m4-monitoring-and-adjusting",
          title: "Monitoring decisions and adjusting early",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Even well-analysed decisions will surprise you. Markets shift, customers react unexpectedly and estimates prove wrong. The goal is not to predict every ripple perfectly; it is to **notice early and adjust** before small problems become large ones.

That requires deciding, before you start, **what you will watch, when you will review and what would make you change course**.`,
            },
            {
              type: "framework",
              title: "Setting up a decision to be steered",
              steps: [
                { name: "Choose leading indicators", description: "Pick two or three measures from your ripple map that move early: overtime hours, first-contact resolution, conversion rate, defect rate, full-price sales." },
                { name: "Set thresholds", description: "Define in advance what level would trigger a review: \"if conversion falls below 21.5% for four consecutive weeks\"." },
                { name: "Schedule review points", description: "Put dates in the diary (for example 30, 60 and 90 days) when the decision will be formally reviewed against its indicators." },
                { name: "Agree the options", description: "Decide in advance what you might do if the threshold is breached: pause, modify, reverse or accept." },
                { name: "Assign owners", description: "Make one person responsible for each indicator and for raising the alarm." },
              ],
            },
            {
              type: "text",
              md: `Not all decisions need the same care. A useful distinction is between **reversible** and **hard-to-reverse** decisions.

- **Reversible decisions**, such as changing a promotion, trialling a new supplier on one line, or adjusting a roster, can be made quickly and corrected if they go wrong. Over-analysing them wastes time.
- **Hard-to-reverse decisions**, such as closing stores, retrenching staff, signing long contracts or entering a new market, deserve full ripple mapping, consultation and a careful test before commitment, because mistakes are costly to undo.

Where possible, turn a hard-to-reverse decision into a reversible one: pilot it in one region, start with a short contract, or phase it in. Riverside did this by cutting agency use in wards first, before considering theatres.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Sunk costs and pride",
              md: `The hardest part of adjusting a decision is often emotional. Having argued for it, people feel that changing course is an admission of failure, and they keep going in the hope that things will improve. Agreeing thresholds and options **before** you start makes it much easier to change course later, because the trigger was agreed when nobody's reputation was at stake.`,
            },
            {
              type: "scenario",
              title: "Three months in",
              situation: `Back at Jacaranda Home & Living, the 15% cut in store hours has been in place for three months. Conversion has fallen from 22% to 21.2% and is still drifting down. Staff turnover in stores is up. The CFO argues that the saving is locked in and that conversion will recover "once staff adjust". You lead the commercial team.`,
              question: "What is the best course of action?",
              options: [
                {
                  text: "Accept the CFO's view and wait another quarter.",
                  quality: "poor",
                  feedback:
                    "A 0.8-point fall in conversion is already costing about R22 million in annual sales (0.8 ÷ 22 × R600 million), or about R8.7 million in gross profit, far more than the R4.8 million saving. Waiting another quarter compounds the loss and the staff turnover loop.",
                },
                {
                  text: "Present the conversion and turnover data with their rand impact, and propose restoring hours at peak trading times (weekends, month-end) while keeping cuts in quiet periods, with a 60-day review.",
                  quality: "best",
                  feedback:
                    "This uses the leading indicators to make the case, quantifies it in terms the CFO uses, and offers a modified decision rather than a full reversal. Targeting hours to when customers are in store may recover most of the conversion loss while retaining part of the saving.",
                },
                {
                  text: "Reverse the cut completely and immediately.",
                  quality: "ok",
                  feedback:
                    "Reversing may be justified by the numbers, but a full reversal gives up the possibility of a smarter version that keeps some saving. It may also feel like a defeat to the CFO, making collaboration harder.",
                },
                {
                  text: "Ask store managers to work harder to improve conversion with the current hours.",
                  quality: "poor",
                  feedback:
                    "The problem is structural (too few people at the busiest times), not a lack of effort. Asking stretched staff to do more is likely to feed the turnover loop.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Decide in advance which leading indicators to watch, what thresholds trigger a review and what options you will consider.",
                "Move quickly on reversible decisions; map, consult and test carefully for hard-to-reverse ones.",
                "Where possible, turn hard-to-reverse decisions into reversible ones with pilots and phasing.",
                "Agreeing triggers upfront makes it easier to change course without loss of face.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "Which decision most deserves a full ripple map, consultation and pilot before commitment?",
          options: [
            "Changing the wording of an email campaign",
            "Signing a five-year outsourcing contract for all warehouse operations",
            "Trialling a new supplier on one product line for a month",
            "Adjusting next week's staff roster",
          ],
          correctIndex: 1,
          explanation:
            "A five-year outsourcing contract is hard to reverse, affects many functions and customers, and is costly to get wrong. The other options are easily reversible and can be corrected quickly.",
        },
        {
          id: "m4q2",
          prompt: "What is the main purpose of a pre-mortem?",
          options: [
            "To assign blame in advance",
            "To delay decisions until everyone agrees",
            "To calculate the expected value of a decision",
            "To surface risks people might not otherwise raise, by imagining the decision has already failed",
          ],
          correctIndex: 3,
          explanation:
            "By assuming failure, a pre-mortem makes it safe to voice concerns, particularly for people who are junior or worried about seeming negative. It improves the decision before commitment.",
        },
        {
          id: "m4q3",
          prompt: "Why is it helpful to agree thresholds and options before implementing a decision?",
          options: [
            "It makes it easier to change course later, because the triggers were agreed before anyone's reputation was at stake",
            "It guarantees the decision will succeed",
            "It removes the need for monitoring",
            "It satisfies audit requirements",
          ],
          correctIndex: 0,
          explanation:
            "Once people have argued for a decision, sunk costs and pride make it hard to change course. Pre-agreed triggers turn a difficult conversation into a planned review.",
        },
        {
          id: "m4q4",
          prompt: "Store conversion falls from 22% to 21.2% on annual sales of R600 million with a 40% gross margin. Roughly how much annual gross profit is being lost?",
          options: ["R4.8 million", "R22 million", "R8.7 million", "R0.8 million"],
          correctIndex: 2,
          explanation:
            "Transactions fall by 0.8 ÷ 22 ≈ 3.6%. Lost sales ≈ 3.6% × R600 million ≈ R21.8 million. Lost gross profit ≈ 40% × R21.8 million ≈ R8.7 million. R22 million is the lost revenue, not gross profit.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "A bank reduces branch opening hours to save R3 million a year. Which is a likely second-order effect?",
        options: [
          "Lower branch rental costs",
          "Lower staff costs",
          "More pressure on the call centre and digital channels, longer queues during remaining hours, and some customers moving to competitors",
          "Improved customer satisfaction",
        ],
        correctIndex: 2,
        explanation:
          "Lower staff costs are the first-order effect. Customers who still need help will crowd into the remaining hours or turn to other channels, increasing their load; some will leave. These are the second-order effects to anticipate and quantify.",
      },
      {
        id: "fq2",
        prompt: "A software company's support team is cut by 20%. Bugs take longer to fix, customers raise more tickets chasing progress, and agents have less time to fix bugs. What kind of dynamic is this?",
        options: [
          "A balancing loop",
          "A reinforcing loop",
          "A first-order effect only",
          "A sunk cost",
        ],
        correctIndex: 1,
        explanation:
          "Slower fixes create follow-up tickets, which consume time and slow fixes further: work creating more work. Reinforcing loops like this can spiral quickly once a threshold is passed.",
      },
      {
        id: "fq3",
        prompt: "A sales rep wins an R8 million order at a 22% contribution margin. Ripple costs are estimated at R700 000 for overtime and expediting, plus R400 000 in contribution lost from a delayed customer who leaves. What is the net contribution in year one?",
        options: ["R1.76 million", "R1.06 million", "R6.9 million", "R660 000"],
        correctIndex: 3,
        explanation:
          "Headline contribution = 22% × R8 million = R1.76 million. Ripple costs = R700 000 + R400 000 = R1.1 million. Net = R660 000. And the lost customer's contribution may continue to be lost in future years.",
      },
      {
        id: "fq4",
        prompt: "Finance wants to shorten payment terms for all customers from 60 to 30 days. Most late payment comes from small accounts. Which approach best manages the ripple?",
        options: [
          "Enforce existing terms firmly with late payers, consider shorter terms for new or higher-risk customers, and agree any change with sales first",
          "Apply 30 days to everyone for consistency",
          "Offer large early-payment discounts to all customers",
          "Leave terms unchanged and extend the overdraft",
        ],
        correctIndex: 0,
        explanation:
          "Targeting the cause avoids penalising good, large customers who may react by moving to competitors. Involving sales ensures the function that will feel the ripple helps shape the change.",
      },
      {
        id: "fq5",
        prompt: "A risk has a 20% chance of occurring and would cost R1.5 million if it did. A second risk has a 60% chance and would cost R400 000. Which has the higher expected cost?",
        options: [
          "The second, at R240 000",
          "They are equal",
          "It cannot be determined",
          "The first, at R300 000",
        ],
        correctIndex: 3,
        explanation:
          "First: 20% × R1.5m = R300 000. Second: 60% × R400 000 = R240 000. Expected value helps compare risks of different likelihood and size, though you should also consider whether a large but unlikely loss would be survivable.",
      },
      {
        id: "fq6",
        prompt: "A ripple map for closing a factory shift includes finance, production and HR. Which stakeholder is most important to add?",
        options: [
          "The company's auditors",
          "Customers whose orders depend on that shift's output, and the sales team that serves them",
          "The marketing team",
          "Shareholders",
        ],
        correctIndex: 1,
        explanation:
          "Losing a shift reduces capacity, which may lengthen lead times or cause missed deliveries for specific customers. Those customers, and the sales team managing them, will feel the most significant commercial ripple.",
      },
      {
        id: "fq7",
        prompt: "Which is the best leading indicator for future staff resignations in a stretched team?",
        options: [
          "Annual staff turnover rate",
          "Exit interview results",
          "Overtime hours per person and sick leave trends",
          "Recruitment cost per hire",
        ],
        correctIndex: 2,
        explanation:
          "Rising overtime and sick leave typically appear before resignations, giving time to act. Turnover, exit interviews and recruitment costs are lagging indicators that only show up after people have already left.",
      },
      {
        id: "fq8",
        prompt: "A cost-saving proposal shows a net benefit of +R1.2 million (low ripple), +R600 000 (likely) and +R150 000 (high ripple). What is the most reasonable conclusion?",
        options: [
          "The decision is robust across the range and can proceed, with monitoring of the key ripples",
          "Reject it because the high case is much lower",
          "Delay it until the estimates are precise",
          "Proceed without monitoring because all cases are positive",
        ],
        correctIndex: 0,
        explanation:
          "The decision stays positive across the plausible range, so it is robust. Monitoring the main ripples is still wise, because estimates may be wrong, but there is no need to delay or reject it.",
      },
      {
        id: "fq9",
        prompt: "Two directors are deadlocked over a proposal that helps sales but burdens operations. As their manager, what is the most effective next step?",
        options: [
          "Decide in favour of whoever is more senior",
          "Escalate to the CEO",
          "Ask both to quantify the benefits and costs and to develop options together that capture most of the benefit with less of the burden",
          "Postpone the decision until the next planning cycle",
        ],
        correctIndex: 2,
        explanation:
          "Moving from positions to numbers and options often reveals a solution neither side had considered, such as a phased or partial approach. Seniority and escalation do not improve the quality of the decision, and postponement may lose the opportunity.",
      },
      {
        id: "fq10",
        prompt: "A retailer runs a large promotion that doubles demand for one week. Which ripple is most likely, if supply has not been planned for it?",
        options: [
          "Lower delivery costs",
          "Stock-outs, delivery delays and customer complaints, followed by higher customer service workload",
          "Higher full-price sales the following week",
          "Reduced warehouse activity",
        ],
        correctIndex: 1,
        explanation:
          "Without supply planning, a demand spike leads to stock-outs and delays, which generate complaints and service contacts. Promotions often also reduce sales in the following weeks, as customers have bought ahead.",
      },
      {
        id: "fq11",
        prompt: "A manager wants to retrench 40 staff and outsource their function under a three-year contract. How could the decision be made more reversible?",
        options: [
          "Announce it quickly to avoid uncertainty",
          "Outsource everything at once to maximise savings",
          "Sign a longer contract for a lower price",
          "Pilot outsourcing with one part of the function, with a shorter initial contract and clear performance indicators, before committing fully",
        ],
        correctIndex: 3,
        explanation:
          "A pilot with a short initial contract turns a hard-to-reverse decision into a testable one. If service quality or costs disappoint, the organisation can adjust before losing in-house skills permanently.",
      },
      {
        id: "fq12",
        prompt: "Three months after a decision, a leading indicator crosses the threshold agreed in advance. The executive who sponsored the decision wants to wait. What is the best response?",
        options: [
          "Convene the planned review, present the indicator with its rand impact, and discuss the pre-agreed options: modify, pause, reverse or consciously accept",
          "Wait, out of respect for the sponsor",
          "Reverse the decision without discussion",
          "Ignore the threshold since it was only an estimate",
        ],
        correctIndex: 0,
        explanation:
          "The value of a pre-agreed threshold is that it triggers a structured review rather than a debate about whether to have one. Presenting the impact and the options keeps the conversation factual and gives the sponsor a constructive way forward.",
      },
    ],
  },
};

export default course;
