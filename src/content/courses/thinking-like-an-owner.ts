import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "thinking-like-an-owner",
  description: `Every week you make decisions that spend your organisation's money, time and attention: which request to say yes to, which supplier to use, which project to push, which problem to fix first. Most people make those calls by asking "Is it in my budget?" or "Will anyone object?". Owners ask a different question: **"Is this the best use of this rand, compared with everything else we could do with it?"**

This course teaches you to think that way, without needing a finance degree. You will learn how your business actually makes money, why the cheapest option is often not the best one, how to spot opportunity cost and sunk cost traps, and how to work out return on investment, payback and the time value of money with simple, honest numbers. Every concept is taught through worked examples in rand and realistic workplace dilemmas from warehouses, call centres, software teams, hotels and bakeries.

By the end, you will be the person in the room who can say "Here's what this really costs, here's what we get back, and here's how we'll know if it's working." That is the habit that gets people trusted with bigger budgets, bigger decisions and bigger roles.`,
  outcomes: [
    "Explain how your organisation turns revenue into profit and cash, and which levers move profit most",
    "Identify the opportunity cost of a decision, including the hidden cost of time and team capacity",
    "Recognise sunk cost thinking and make decisions based only on future costs and benefits",
    "Calculate ROI, payback period and a simple net present value for a proposed investment",
    "Stress-test a business case with best, base and worst cases before you commit",
    "Present a spending request the way an owner would want to see it",
    "Track the results of your decisions and report problems early and constructively",
  ],
  audience: [
    "Team leaders, supervisors and specialists who manage a budget or influence spending decisions",
    "Professionals moving into their first management role who want to be taken seriously by finance and leadership",
    "Anyone who has been told to \"think more commercially\" and wants to know what that means in practice",
    "Small business owners and founders who want a structured way to compare investments",
  ],
  modules: [
    {
      id: "the-owner-mindset",
      title: "The Owner's Mindset",
      summary: "What changes when you look at a decision as if the money were your own: the whole-business lens, the profit levers that matter most, and the everyday spending habits that quietly add up.",
      lessons: [
        {
          id: "what-owners-see",
          title: "What owners see that others miss",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Picture two people reading the same purchase request for R60 000. The first asks: *Is there budget for this? Has it been approved before? Will I get into trouble if I say yes?* The second asks: *What will we get for this R60 000? What else could we do with it? What happens if we don't spend it at all?*

Both are reasonable people. Only the second is thinking like an owner.

Owner thinking is not about being stingy, and it is not about pretending you hold shares. It is a set of habits that people who run businesses develop because the consequences of every decision land on them personally. When you adopt those habits as an employee, three shifts happen:

1. **From budget to value.** A budget is permission to spend, not a reason to spend. The question is always what the spending achieves.
2. **From my area to the whole business.** A decision that makes your department look good can make the organisation worse off.
3. **From this month to the long run.** Owners care about whether the business is healthier in three years, not just whether this quarter's numbers look tidy.`,
            },
            {
              type: "framework",
              title: "The Owner's Three Questions",
              intro: "Run any meaningful decision through these three questions before you commit. They take two minutes and catch most bad calls.",
              steps: [
                { name: "What does it really cost?", description: "Not just the invoice. Include people's time, ongoing running costs, cash tied up, and the next-best thing you give up by choosing this." },
                { name: "What do we get back, and when?", description: "Be specific about the benefit in rand or in a measurable outcome, and be honest about the timing. A benefit in three years is worth less than the same benefit next month." },
                { name: "What could go wrong, and can we undo it?", description: "Name the main risk. Decisions that are cheap to reverse can be made quickly; decisions that lock you in deserve more care." },
              ],
            },
            {
              type: "text",
              md: `### The whole-business lens

The most common failure of non-owner thinking is **local optimisation**: improving one number in one area while making the overall business worse. It rarely comes from bad intent. People are measured on their own targets, so they naturally protect them.

Look at the examples below. In each case, the person did exactly what their scorecard rewarded.`,
            },
            {
              type: "table",
              caption: "Local wins that become business losses",
              headers: ["Decision", "Local result", "Whole-business result"],
              rows: [
                ["Procurement switches to cheaper packaging, saving 8% (R240 000 a year)", "Procurement beats its savings target", "Breakage in transit rises by 2%, costing R410 000 in replacements and refunds"],
                ["Sales offers 60-day payment terms to close deals faster", "Sales hits quarterly revenue target", "Cash collection slows; the business uses its overdraft at prime plus 3%"],
                ["Call centre cuts average call time from 6 to 4 minutes", "Efficiency metric improves", "Repeat calls rise by 30% because problems aren't fully solved"],
                ["IT delays a server upgrade to stay under budget", "IT budget looks healthy", "A two-day outage halts online orders worth R1.1 million"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Owners connect the dots",
              md: "When you propose something, mention what it does to the areas next to yours. \"This saves us R240 000 in packaging, and I've checked with logistics that breakage won't rise\" is far more convincing than the saving alone. It shows you have thought beyond your own patch.",
            },
            {
              type: "scenario",
              title: "The year-end budget surplus",
              situation: `You are Themba, warehouse supervisor at **Karoo Fresh Produce**, a fruit and vegetable distributor in Bloemfontein. It is early February and your financial year ends in March. You have **R60 000 unspent** in your operating budget.

A colleague warns you: "If you don't spend it, finance will cut your budget next year." Your team has a wish list: new shelving (R35 000), a second pallet jack (R18 000) and upgraded staff-room furniture (R12 000). The existing pallet jack is unreliable and broke down twice last month, each time delaying dispatch by about two hours.`,
              question: "What do you do with the surplus?",
              options: [
                {
                  text: "Spend it on the shelving and furniture so the budget isn't cut. The team deserves it and you'd only have to fight for it later.",
                  quality: "poor",
                  feedback: "This protects your budget, not the business. Spending to avoid a cut teaches finance that budgets are padded, which usually leads to blanket cuts for everyone. The shelving might be useful, but you haven't asked whether it creates any value now. An owner would never spend R47 000 just to keep the right to spend it again.",
                },
                {
                  text: "Buy the second pallet jack now, because breakdowns are already delaying dispatch. Return the remaining R42 000 to finance with a short note explaining your actual needs for next year.",
                  quality: "best",
                  feedback: "This is owner thinking. The pallet jack has a clear, immediate return: two-hour dispatch delays on perishable stock cost real money in spoilage and late deliveries. Returning the rest with an explanation builds credibility with finance and makes next year's budget conversation about evidence rather than history. People who do this tend to get trusted with bigger budgets, not smaller ones.",
                },
                {
                  text: "Return the full R60 000 to finance without comment. Unspent budget is a saving for the company.",
                  quality: "ok",
                  feedback: "Honest and well-intentioned, but it misses two things. First, there is a genuine operational problem (the unreliable pallet jack) that is costing money now. Not spending on a good investment is also a cost. Second, returning money without context wastes the chance to show finance that you manage your budget deliberately.",
                },
                {
                  text: "Ask finance whether you can carry the R60 000 over into next year's budget.",
                  quality: "ok",
                  feedback: "It is worth asking, and some organisations allow it. But it postpones the real question: is any of this spending worth doing at all? It also leaves the pallet jack problem unsolved for another two months. Carry-over is a budgeting tactic; owners focus on whether the spending creates value.",
                },
              ],
            },
            {
              type: "reflection",
              key: "owner-local-optimisation",
              prompt: "Think of one target or KPI you are measured on. Describe a situation where hitting it could make the wider business worse off. How would you spot that early?",
            },
            {
              type: "takeaways",
              items: [
                "Owner thinking means judging decisions by the value they create, not by whether budget is available.",
                "Use the three questions: what does it really cost, what do we get back and when, and what could go wrong.",
                "Beware local optimisation: winning your own metric while costing the business more elsewhere.",
                "Spending to protect a budget is one of the clearest signals of non-owner thinking.",
              ],
            },
          ],
        },
        {
          id: "how-the-business-makes-money",
          title: "How the business actually makes money",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `You cannot think like an owner without knowing how the money flows. The good news is that every business, from a spaza shop to a listed bank, runs on the same basic equation:

**Profit = Revenue − Costs**

The useful detail is in splitting costs into two kinds:

- **Variable costs** rise and fall with each sale: ingredients, packaging, transaction fees, sales commission.
- **Fixed costs** stay roughly the same whatever you sell: rent, salaries, insurance, software licences.

What is left from each sale after its variable costs is called **contribution**. Contribution is what pays the fixed costs. Once fixed costs are covered, contribution becomes profit.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Bean & Brick, a coffee kiosk in Durban",
              md: `Bean & Brick sells coffee at **R38** a cup. Beans, milk, cup and lid cost **R14**, so each cup contributes **R24**.

Monthly fixed costs are **R96 000** (rent R30 000, wages R54 000, other R12 000).

- Break-even volume = R96 000 ÷ R24 = **4 000 cups a month**
- The kiosk actually sells **5 000 cups**, so profit = (5 000 × R24) − R96 000 = **R24 000 a month**

Notice how thin that profit is: R24 000 on revenue of R190 000, or about 13%.`,
            },
            {
              type: "text",
              md: `### The four profit levers

Because profit is a thin slice of revenue, small changes in the drivers create big changes in profit. Owners know which levers matter most in their business. Here is what happens at Bean & Brick if the owner pulls each lever on its own, holding everything else constant.`,
            },
            {
              type: "table",
              caption: "Bean & Brick: effect of each lever on monthly profit (starting profit R24 000)",
              headers: ["Lever", "Change", "New profit", "Profit change"],
              rows: [
                ["Price", "+R2 a cup (+5%)", "5 000 × R26 − R96 000 = R34 000", "+42%"],
                ["Volume", "+500 cups (+10%)", "5 500 × R24 − R96 000 = R36 000", "+50%"],
                ["Variable cost", "−R1 a cup (−7%)", "5 000 × R25 − R96 000 = R29 000", "+21%"],
                ["Fixed cost", "−R5 000 a month (−5%)", "5 000 × R24 − R91 000 = R29 000", "+21%"],
              ],
            },
            {
              type: "text",
              md: `Two lessons jump out. First, a 5% price increase lifts profit by 42%, provided customers keep buying. That is why owners guard pricing carefully and resist casual discounting: a 5% discount would cut profit by the same 42%. Second, every lever is worth more than it looks when you measure it against profit rather than against revenue.

### Profit is not cash

The second thing owners watch is **cash**. A business can be profitable on paper and still run out of money, because profit is recorded when a sale is made, while cash arrives when the customer pays.

If Bean & Brick started supplying an office park on 60-day payment terms, it would buy beans and pay staff today but only receive cash two months later. Growth on those terms consumes cash. This is why so many growing small businesses fail while their order books are full.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Discounts are expensive",
              md: "When someone says \"It's only 10% off\", translate it into profit. At Bean & Brick a 10% discount (R3.80 a cup) would cut contribution from R24 to R20.20. To earn the same R24 000 profit, the kiosk would need to sell about 5 941 cups, nearly 19% more. Ask whether the discount will really bring in that much extra volume.",
            },
            {
              type: "reflection",
              key: "owner-profit-levers",
              prompt: "Which of the four levers (price, volume, variable cost, fixed cost) does your role influence most directly? Write down one realistic action you could take this quarter to move it.",
            },
            {
              type: "takeaways",
              items: [
                "Profit = revenue − costs. Contribution (price minus variable cost) pays the fixed costs first.",
                "Break-even volume = fixed costs ÷ contribution per unit.",
                "Because profit is a thin slice of revenue, small changes in price or volume create large swings in profit.",
                "Discounts cost far more profit than their percentage suggests.",
                "Profit and cash are different. Payment terms and timing can starve a profitable business of cash.",
              ],
            },
          ],
        },
        {
          id: "spending-as-if-its-yours",
          title: "Spending as if it were your own money",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Most of an organisation's money is not spent in big board decisions. It leaks out through thousands of small ones: a subscription nobody cancels, an express courier because someone forgot to order in time, a meeting of twelve people that could have been an email.

The **own-money test** is simple: *Would I make this choice if the money came out of my own account?* It does not mean always choosing the cheapest option. You would happily pay more for a reliable plumber or a car that doesn't break down. It means making a conscious trade-off instead of an automatic one.`,
            },
            {
              type: "framework",
              title: "Multiply before you decide",
              intro: "Small costs feel trivial because we see them one at a time. Owners multiply them out.",
              steps: [
                { name: "Frequency", description: "How often does this happen? Once, monthly, every order?" },
                { name: "Duration", description: "How long will it continue? A R1 200 monthly licence over three years is R43 200." },
                { name: "Scale", description: "How many people or sites will copy the choice? A habit in one team often becomes the norm across the company." },
                { name: "Alternative", description: "What would it cost to do it differently, and what does that alternative give up in quality, speed or goodwill?" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The courier habit",
              md: `A distribution team regularly uses overnight courier at **R450** per parcel instead of standard delivery at **R120**, usually because stock was requested late. They do this about **40 times a month**.

Extra cost = 40 × (R450 − R120) = **R13 200 a month**, or **R158 400 a year**.

Fixing the ordering process that causes the late requests is worth far more than negotiating a better courier rate.`,
            },
            {
              type: "text",
              md: `### Owners spend generously where it pays

The other half of the own-money test is that owners spend without hesitation when the return is clear. A business owner will pay extra to keep a loyal, high-value customer, because they know what that customer is worth over time. The skill is telling the difference between cost that creates value and cost that simply leaks.`,
            },
            {
              type: "scenario",
              title: "The delayed order",
              situation: `You work in customer service at **Fynbos Living**, an online homeware store in Cape Town. A customer's R600 order of cushion covers was sent to the wrong address because of a warehouse labelling error. She is upset; the covers were for a family event this weekend.

Her account shows she has spent **R18 000** with you over the past two years and has referred two friends. Your gross margin is about 45%. Options available to you: standard re-shipping (R120, arrives in 4 days), overnight courier (R450, arrives tomorrow), or a full refund.`,
              question: "What is the best owner-minded response?",
              options: [
                {
                  text: "Re-ship by standard delivery and apologise. It is a R600 order and overnight courier would wipe out most of the profit on it.",
                  quality: "poor",
                  feedback: "You are judging the cost against the order, not against the customer. She generates roughly R4 000 of gross profit a year (R9 000 annual spend × 45%), plus referrals. Saving R330 on courier while risking that relationship is a bad trade. And the covers would arrive after the event, so the order fails anyway.",
                },
                {
                  text: "Offer a full refund and let her keep the covers when they eventually arrive.",
                  quality: "ok",
                  feedback: "Generous, and it may preserve goodwill, but it costs more than necessary and still doesn't give her what she wanted: covers for the weekend. Owners look for the response that solves the customer's actual problem at a sensible cost, rather than simply giving money away.",
                },
                {
                  text: "Send a replacement by overnight courier, apologise clearly, and log the labelling error with the warehouse so the root cause is fixed.",
                  quality: "best",
                  feedback: "This spends R450 where it clearly pays: it solves her real problem, protects a customer worth thousands a year, and costs far less than a refund. Logging the root cause is the part many people forget. One courier fee is a cost; a recurring labelling error is a leak. Owners fix both.",
                },
                {
                  text: "Escalate to your team leader so they can decide what to offer.",
                  quality: "ok",
                  feedback: "Sometimes escalation is right, but here the options are within normal service limits and the clock matters: every hour of delay reduces the chance of overnight delivery working. Owners are comfortable making sensible calls within their authority and explaining their reasoning afterwards.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Apply the own-money test: would I make this choice if it were my money?",
                "Multiply small costs by frequency, duration and scale before deciding they are trivial.",
                "Fix the process that causes repeated waste; it is usually worth more than negotiating the price.",
                "Owner thinking is not stinginess. Spend confidently where the return, such as customer lifetime value, is clear.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "A product sells for R80 with variable costs of R50. Monthly fixed costs are R45 000. How many units must be sold each month to break even?",
          options: ["900 units", "1 500 units", "563 units", "2 250 units"],
          correctIndex: 1,
          explanation: "Contribution per unit is R80 − R50 = R30. Break-even = fixed costs ÷ contribution = R45 000 ÷ R30 = 1 500 units. Dividing by the price (R80) gives 563, which ignores variable costs; dividing by the variable cost gives 900, which mixes up the two.",
        },
        {
          id: "m1q2",
          prompt: "Your sales team wants to offer a 5% discount to all customers. Current price is R200, variable cost R120, and you sell 1 000 units a month. Roughly how much extra volume do you need just to keep the same total contribution?",
          options: ["About 5% more units", "About 8% more units", "About 10% more units", "About 14% more units"],
          correctIndex: 3,
          explanation: "Current contribution is R80 a unit × 1 000 = R80 000. After a R10 discount, contribution is R70 a unit. R80 000 ÷ R70 ≈ 1 143 units, about 14% more. Because the discount comes straight off a thin contribution, the volume needed is much bigger than the discount percentage.",
        },
        {
          id: "m1q3",
          prompt: "Which of these is the clearest example of local optimisation?",
          options: [
            "The finance team negotiates longer payment terms with suppliers, and production schedules are unaffected",
            "The marketing team cancels an underperforming campaign and reallocates the budget",
            "A support team reduces its call-handling time, and repeat calls from unresolved issues rise sharply",
            "Operations replaces a machine that has become unreliable",
          ],
          correctIndex: 2,
          explanation: "Local optimisation means improving your own metric at the expense of the wider business. Shorter calls look efficient, but if customers have to call back, total cost and frustration rise. The other options improve one area without an obvious cost elsewhere.",
        },
        {
          id: "m1q4",
          prompt: "A team pays for a project-management tool at R850 per user per month for 14 users. Half the users haven't logged in for three months. What is the annual cost of the unused licences?",
          options: ["R71 400", "R5 950", "R142 800", "R35 700"],
          correctIndex: 0,
          explanation: "Seven unused licences × R850 × 12 months = R71 400. Monthly figures look small; multiplying by frequency and duration shows what is really leaking. R142 800 is the cost of all 14 licences.",
        },
      ],
    },
    {
      id: "trade-offs-and-opportunity-cost",
      title: "Trade-offs and Opportunity Cost",
      summary: "Every yes is a no to something else. Learn to see the hidden cost of what you give up, ignore money that is already spent, and compare options on a fair basis.",
      lessons: [
        {
          id: "there-is-no-free-choice",
          title: "There is no free choice",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Opportunity cost is the value of the next-best thing you give up when you make a choice. It is the most important idea in this course, and the one most often ignored, because it never shows up on an invoice.

When **Highveld Logistics** has R400 000 to invest, the operations manager might choose between:

- **Option A:** route-planning software that saves R160 000 a year in fuel
- **Option B:** refurbishing four trucks, saving R220 000 a year in breakdowns and hired vehicles

If she chooses A, the cost is not only R400 000. It is also the R220 000 a year she could have saved with B. A looks like a decent investment on its own. Next to B, it is the weaker choice.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Evaluate options against each other, not in isolation",
              md: "Almost every proposal looks good on its own, because the person presenting it picked it. The owner's question is not \"Is this worthwhile?\" but \"Is this the *most* worthwhile use of these resources?\" Always ask: what else could we do with this money, time or team?",
            },
            {
              type: "text",
              md: `### Time is the most overlooked cost

Money is at least visible. Time and attention are not, which is why they are wasted so freely. Suppose three analysts spend two weeks building a detailed market report:

3 people × 80 hours × R350 an hour (salary plus overheads) = **R84 000**

If nobody uses the report to make a decision, the company has spent R84 000 and, just as importantly, those analysts did not spend those two weeks on something that mattered.`,
            },
            {
              type: "framework",
              title: "Five hidden costs to check",
              intro: "Before you say yes, check what the decision consumes beyond the price tag.",
              steps: [
                { name: "Money", description: "The direct cost, plus ongoing running costs." },
                { name: "Time", description: "Hours of people's work, valued at their full cost to the business, not just their salary." },
                { name: "Capacity", description: "Scarce specialists, machines or slots that cannot be used for anything else while they are busy with this." },
                { name: "Attention", description: "Leadership focus. Organisations can only drive a handful of big changes at once." },
                { name: "Options", description: "Future choices you close off. Signing a five-year contract removes the option to switch when something better comes along." },
              ],
            },
            {
              type: "scenario",
              title: "The big client's special request",
              situation: `You lead product at **Nimbus Payroll**, a Johannesburg software company with 300 business clients. Your largest client, worth **R1.2 million a year**, asks for a custom reporting feature that only they need. It would take your four developers **six weeks**.

Those same six weeks were planned for an automated tax-table update that would cut support tickets by an estimated 40% across all clients and is a common reason prospects cite for choosing you. The client hasn't threatened to leave, but their account manager says they are "a bit frustrated".`,
              question: "What should you do?",
              options: [
                {
                  text: "Build the custom feature immediately. R1.2 million is about 8% of revenue, and keeping the biggest client happy comes first.",
                  quality: "poor",
                  feedback: "This ignores the opportunity cost. Six weeks of the whole team is your scarcest resource, and the alternative benefits all 300 clients and your sales pipeline. Building one-off features for one client also creates long-term maintenance cost. The client hasn't threatened to leave, so you are paying a large price for a risk you haven't measured.",
                },
                {
                  text: "Decline the request politely. Custom work for one client is never worth it.",
                  quality: "poor",
                  feedback: "Never is too strong. Owners don't apply rigid rules; they compare. You haven't understood what the client actually needs. There may be a cheap way to meet it, and losing an R1.2 million client would be serious. A flat no ignores real risk.",
                },
                {
                  text: "Meet the client to understand the underlying need, then look for a smaller solution (such as a data export or a configurable report) that could serve other clients too, while keeping the tax update on track.",
                  quality: "best",
                  feedback: "This is the owner's move: understand the problem before spending your scarcest resource on it. Often a one-week solution meets 80% of the need. If the feature can be generalised, it creates value for many clients rather than one. You protect the relationship and the higher-value roadmap work.",
                },
                {
                  text: "Split the team: two developers on the custom feature and two on the tax update, so both get done in about twelve weeks.",
                  quality: "ok",
                  feedback: "It feels like a fair compromise, but it delays both pieces of work and still commits half your capacity to an unexamined request. Splitting effort often looks balanced while doubling the time to any benefit. It's better than the extremes, but you should first find out what the client truly needs.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Opportunity cost is the value of the best alternative you give up. It is real even though it never appears on an invoice.",
                "Judge options against each other, not one at a time.",
                "Value people's time at their full cost to the business; it is often the largest hidden cost.",
                "Check money, time, capacity, attention and future options before you say yes.",
              ],
            },
          ],
        },
        {
          id: "sunk-costs-and-the-next-rand",
          title: "Sunk costs and the next rand",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A **sunk cost** is money (or time, or effort) that has already been spent and cannot be recovered, whatever you decide next. Because it cannot change, it should not influence the decision. Yet it almost always does.

You have probably heard, or said, things like:

- "We've already spent R2 million on this system; we can't stop now."
- "We've been working with this supplier for eight years."
- "I've put six months into this project. Scrapping it would waste all that work."

Each statement looks backwards. Owners look forwards and ask only: **from here, which option gives the best result for the next rand we spend?**`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Coastline Hotels' booking system",
              md: `Coastline Hotels, a group of six coastal hotels, has spent **R2.1 million** building a custom booking system. It is about 70% complete. The developers say finishing it will cost another **R1.4 million**.

Meanwhile, an off-the-shelf system that meets 90% of their needs is available for **R600 000**, plus about **R150 000** to migrate data and train staff.`,
            },
            {
              type: "table",
              caption: "Comparing only the future costs",
              headers: ["", "Finish custom system", "Switch to off-the-shelf"],
              rows: [
                ["Already spent (sunk)", "R2.1 million", "R2.1 million"],
                ["Further cost from today", "R1.4 million", "R750 000"],
                ["Meets requirements", "100% (if delivered as promised)", "About 90%"],
                ["Delivery risk", "Higher: already behind schedule", "Lower: proven product"],
              ],
            },
            {
              type: "text",
              md: `The R2.1 million appears in both columns because it is gone either way. It is irrelevant to the choice. The real question is: **is the extra 10% of functionality worth R650 000 more, plus higher delivery risk?**

It might be. If the missing 10% includes something that drives significant revenue, finishing could be right. But that is a decision about the future, made on future numbers. "We've already spent R2.1 million" is not a reason.

### Why sunk costs are so sticky

Sunk cost thinking is human. Stopping feels like admitting a mistake, and people fear being blamed. In organisations, it is made worse when the person who started the project is the one deciding whether to continue. Good owners separate the two: they reward people for stopping things that no longer make sense.`,
            },
            {
              type: "scenario",
              title: "The half-finished marketing platform",
              situation: `You sponsor a project at **Siyakhula Insurance Brokers** to build a customer marketing platform. Eight months and **R900 000** in, the vendor says it needs four more months and **R500 000** more. Your team now believes the platform will generate about **R200 000 a year** in extra sales, half of what was originally forecast. A simpler email tool that would deliver about **R150 000 a year** costs **R60 000** to set up.

Your manager, who championed the original project, says: "We can't walk away from R900 000."`,
              question: "How do you respond?",
              options: [
                {
                  text: "Agree to continue. Stopping now would mean the R900 000 was wasted, and your manager's credibility is on the line.",
                  quality: "poor",
                  feedback: "This is the sunk cost trap. The R900 000 is spent whichever way you go. From today, continuing costs R500 000 for about R200 000 a year; the alternative costs R60 000 for about R150 000 a year. The extra R50 000 a year doesn't justify an extra R440 000 and four more months of risk. Protecting credibility by spending more usually damages it later.",
                },
                {
                  text: "Present a forward-looking comparison of the two options from today, with the sunk cost shown separately, and recommend switching unless the platform's unique features can be shown to add significantly more value.",
                  quality: "best",
                  feedback: "This reframes the conversation around the next rand, not the last one, and gives your manager a respectable way to change course: \"we've learned something and we're responding to it.\" Leaving room for evidence that the platform is worth more is fair and keeps the decision honest.",
                },
                {
                  text: "Recommend pausing the project for three months to see whether the forecast improves.",
                  quality: "ok",
                  feedback: "Pausing can be sensible when new information is genuinely coming. But here nothing specific is expected to change, and pausing has its own costs: the vendor team disperses, and the business goes without any tool. Unless you can name what you are waiting to learn, a pause is often just a delayed decision.",
                },
                {
                  text: "Negotiate the vendor down to R350 000 and continue.",
                  quality: "ok",
                  feedback: "A good negotiation helps, but it doesn't change the logic much. R350 000 for R200 000 a year versus R60 000 for R150 000 a year still favours the simpler tool, unless the platform offers more than the forecast shows. Negotiating price is useful once you know you're on the right option.",
                },
              ],
            },
            {
              type: "reflection",
              key: "owner-sunk-cost",
              prompt: "Is there a project, supplier, process or habit in your work that continues mainly because of what has already been invested in it? What would you decide if you were starting from scratch today?",
            },
            {
              type: "takeaways",
              items: [
                "Sunk costs are spent whatever you decide next, so they should not influence the decision.",
                "Compare options using only future costs and future benefits from today.",
                "Ask: if we were starting fresh today, would we choose this?",
                "Make it safe to stop things. Rewarding people for good stopping decisions saves organisations a fortune.",
              ],
            },
          ],
        },
        {
          id: "comparing-options-fairly",
          title: "Comparing options fairly",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Many bad decisions come not from bad options but from unfair comparisons: one option's full cost against another's purchase price, five years of one against three of another, or a shiny new idea against a status quo nobody bothered to cost.

Owners insist on comparing like with like. The most useful tool for this is **total cost of ownership (TCO)**: everything an option will cost over its useful life, minus anything you get back at the end.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Sunrise Bakeries: buy or lease a delivery van?",
              md: `Sunrise Bakeries in Gqeberha needs a new delivery van for four years.

- **Buy:** R480 000 upfront, about R30 000 a year in maintenance, and a resale value of roughly R160 000 after four years.
- **Lease:** R9 500 a month, including maintenance, for 48 months.`,
            },
            {
              type: "table",
              caption: "Four-year comparison",
              headers: ["", "Buy", "Lease"],
              rows: [
                ["Upfront cost", "R480 000", "R0"],
                ["Maintenance (4 years)", "R120 000", "Included"],
                ["Lease payments", "None", "R456 000"],
                ["Less: resale value", "−R160 000", "None"],
                ["Total cost of ownership", "R440 000", "R456 000"],
                ["Cash tied up at the start", "R480 000", "R0"],
              ],
            },
            {
              type: "text",
              md: `On TCO alone, buying looks R16 000 cheaper. But buying ties up R480 000 of cash on day one. If Sunrise Bakeries could otherwise use that cash to pay down an overdraft costing 11% a year, or to buy a second oven that earns more, the opportunity cost of that cash easily exceeds R16 000. As a rough check, about R320 000 is tied up on average over the four years; at 11% that is roughly R35 000 a year.

So the "cheaper" option may be the more expensive one. The answer depends on how scarce cash is and what else it could do, which is exactly the kind of judgement owners make.`,
            },
            {
              type: "framework",
              title: "The fair comparison checklist",
              intro: "Before choosing between options, check that the comparison is fair.",
              steps: [
                { name: "Include doing nothing", description: "Cost the status quo honestly. Sometimes it is the best option; sometimes it is quietly very expensive." },
                { name: "Use the same time horizon", description: "Compare every option over the same period, ideally its realistic useful life." },
                { name: "Count all the costs", description: "Purchase, set-up, training, running costs, maintenance, staff time and exit costs, minus any resale value." },
                { name: "Consider cash timing", description: "Money paid upfront has a higher real cost than the same amount spread over time, because the cash could be used elsewhere." },
                { name: "Note risk and reversibility", description: "Which option is easier to get out of if circumstances change? Flexibility has value even when it is hard to price." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Always cost the status quo",
              md: "\"Do nothing\" is never free. An old machine may cost R8 000 a month in repairs and downtime. A manual process may consume 60 staff hours a month. When you put the status quo in the comparison with real numbers, weak proposals fall away and strong ones become obvious.",
            },
            {
              type: "reflection",
              key: "owner-fair-comparison",
              prompt: "Think of the last time you compared two options at work (suppliers, tools, approaches). Which item on the fair comparison checklist was missing? Would it have changed the outcome?",
            },
            {
              type: "takeaways",
              items: [
                "Compare options on total cost of ownership over the same time horizon.",
                "Always include doing nothing as an option, with its real costs.",
                "Cash tied up upfront has an opportunity cost that a simple total ignores.",
                "Flexibility and reversibility have value. Note them even when you can't price them precisely.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "A manager can fund one of three projects with a R500 000 budget. Project X returns R180 000 a year, Project Y R240 000 a year, Project Z R150 000 a year. She chooses X. What is the annual opportunity cost of her choice?",
          options: ["R180 000", "R150 000", "R240 000", "R390 000"],
          correctIndex: 2,
          explanation: "Opportunity cost is the value of the best alternative you give up, not all the alternatives added together. The best alternative to X is Y at R240 000 a year. Choosing X means giving up R60 000 a year more than if she had chosen Y.",
        },
        {
          id: "m2q2",
          prompt: "A company has spent R3 million on a factory extension. Finishing it will cost R2 million and is expected to produce benefits worth R1.5 million in total. Leasing equivalent space would cost R800 000 and deliver the same benefits. What should the company do, considering only these figures?",
          options: [
            "Lease the space, because from today it delivers the same benefit for R1.2 million less",
            "Finish the extension, because stopping would waste the R3 million already spent",
            "Finish the extension, because the total investment of R5 million is still less than the long-term value",
            "Do neither, because the project has already lost money",
          ],
          correctIndex: 0,
          explanation: "The R3 million is sunk and is the same in every option. From today, leasing costs R800 000 and finishing costs R2 million for the same benefit, so leasing is R1.2 million better. Leasing also beats doing nothing, since R1.5 million of benefit exceeds R800 000 of cost.",
        },
        {
          id: "m2q3",
          prompt: "Five managers attend a weekly 90-minute status meeting. Their average fully loaded cost is R600 an hour. What does the meeting cost the business over a year of 46 working weeks?",
          options: ["R20 700", "R41 400", "R138 000", "R207 000"],
          correctIndex: 3,
          explanation: "5 people × 1.5 hours × R600 = R4 500 a week. Over 46 weeks, that is R207 000. The question owners then ask is whether the meeting produces decisions worth more than that, or whether a shorter format would do.",
        },
        {
          id: "m2q4",
          prompt: "You are comparing buying versus leasing equipment. Buying has a lower total cost of ownership by R20 000 over five years but requires R600 000 upfront. Your business is using an overdraft at 12% a year. What is the most owner-minded conclusion?",
          options: [
            "Buy, because it has the lower total cost",
            "Leasing is likely better, because the interest cost of tying up R600 000 of cash far exceeds the R20 000 saving",
            "Lease, because leasing is always better for cash flow",
            "It makes no difference, because both options deliver the same equipment",
          ],
          correctIndex: 1,
          explanation: "Simple TCO ignores the cost of the cash itself. Funding R600 000 from an overdraft at 12% costs tens of thousands of rand a year, which swamps a R20 000 saving over five years. \"Always\" in the third option is the giveaway: with spare cash and no better use for it, buying could win.",
        },
      ],
    },
    {
      id: "return-on-investment",
      title: "Return on Investment",
      summary: "The core numbers owners use to judge whether something is worth doing: ROI, payback period, the time value of money, and stress-testing your assumptions before you commit.",
      lessons: [
        {
          id: "roi-and-payback",
          title: "ROI and payback in plain numbers",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Two simple measures answer most of the questions owners ask about an investment.

**Return on investment (ROI)** tells you how much you gain relative to what you put in:

> ROI = (Total benefit − Cost) ÷ Cost × 100%

**Payback period** tells you how long it takes to get your money back:

> Payback = Upfront cost ÷ Net benefit per year

ROI answers "Is it worth it?". Payback answers "How long is our money at risk?". Owners want both.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Ubuntu Print & Pack's folding machine",
              md: `Ubuntu Print & Pack in Durban is considering an automatic folding machine costing **R250 000**.

- It replaces one operator shift: saving **R14 000 a month**, or R168 000 a year.
- Maintenance and consumables add **R18 000 a year**.
- Net benefit = R168 000 − R18 000 = **R150 000 a year**.
- Payback = R250 000 ÷ R150 000 = **1.67 years**, about 20 months.
- Over three years, total benefit = R450 000. ROI = (R450 000 − R250 000) ÷ R250 000 = **80%**.`,
            },
            {
              type: "text",
              md: `### ROI without a time frame is meaningless

"This has a 200% ROI" tells you nothing until you know *over what period*. 200% over two years is excellent. 200% over twenty years is poor. Always state the period, and compare investments over the same one.

### Percentages hide scale

Now imagine Ubuntu has a second option: a **R60 000** software tool that automates job scheduling and saves **R36 000 a year**.`,
            },
            {
              type: "table",
              caption: "Same ROI, very different value (three-year view)",
              headers: ["", "Folding machine", "Scheduling software"],
              rows: [
                ["Cost", "R250 000", "R60 000"],
                ["Net benefit per year", "R150 000", "R36 000"],
                ["Payback", "1.67 years", "1.67 years"],
                ["3-year ROI", "80%", "80%"],
                ["3-year net gain in rand", "R200 000", "R48 000"],
              ],
            },
            {
              type: "text",
              md: `Both have identical ROI and payback. But the machine creates **R152 000 more** value. If Ubuntu can afford both, it should probably do both. If it can only afford one, the rand value matters as much as the percentage. Owners look at ROI, payback **and** the absolute gain together.`,
            },
            {
              type: "framework",
              title: "Building an honest benefit estimate",
              intro: "The cost side of a business case is usually solid. The benefit side is where optimism creeps in.",
              steps: [
                { name: "Be specific", description: "\"Saves time\" is not a benefit. \"Saves 120 staff hours a month, which lets us avoid hiring a temp at R14 000 a month\" is." },
                { name: "Ask whether the saving is real", description: "Saving two hours a week for 30 people only becomes money if you reduce cost or use the freed time for something valuable. Otherwise it is a soft benefit." },
                { name: "Net off the new costs", description: "Licences, maintenance, training and support all reduce the benefit." },
                { name: "Allow for ramp-up", description: "Few investments deliver full benefit from day one. Assume a slower first year." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Hard versus soft benefits",
              md: "Hard benefits show up in the accounts: lower costs, higher revenue, less cash tied up. Soft benefits (better morale, smoother processes, \"strategic value\") may be real but are hard to verify. A strong case stands on its hard benefits and lists the soft ones as a bonus.",
            },
            {
              type: "takeaways",
              items: [
                "ROI = (benefit − cost) ÷ cost. Always state the time period.",
                "Payback = upfront cost ÷ annual net benefit. It shows how long your money is at risk.",
                "ROI percentages hide scale; check the rand value of the gain too.",
                "Make benefits specific, net off new running costs, and separate hard benefits from soft ones.",
              ],
            },
          ],
        },
        {
          id: "the-time-value-of-money",
          title: "Why a rand today beats a rand tomorrow",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Would you rather have R100 000 today or R100 000 in three years? Today, obviously. You could invest it, pay off debt, or use it to grow the business. And money in the future is less certain than money in your hand.

This is the **time value of money**, and it means simple ROI can mislead when benefits arrive at different times. Owners correct for it by **discounting** future cash back to today's value.`,
            },
            {
              type: "text",
              md: `### How discounting works

Businesses use a **discount rate**, often their cost of capital (the return their investors and lenders expect). Many South African companies use somewhere between 10% and 15%. At a 12% discount rate:

- R1 received in one year is worth R1 ÷ 1.12 = **R0.893** today
- R1 in two years is worth R1 ÷ 1.12² = **R0.797** today
- R1 in three years is worth R1 ÷ 1.12³ = **R0.712** today

Add up the discounted benefits, subtract the upfront cost, and you get the **net present value (NPV)**. A positive NPV means the investment earns more than the discount rate; a negative one means it doesn't.`,
            },
            {
              type: "table",
              caption: "Ubuntu's folding machine at a 12% discount rate",
              headers: ["Year", "Net benefit", "Discount factor", "Value today"],
              rows: [
                ["0", "−R250 000", "1.000", "−R250 000"],
                ["1", "R150 000", "0.893", "R133 950"],
                ["2", "R150 000", "0.797", "R119 550"],
                ["3", "R150 000", "0.712", "R106 800"],
                ["NPV", "", "", "R110 300"],
              ],
            },
            {
              type: "text",
              md: `The simple three-year gain was R200 000. After allowing for timing, it is worth about R110 000 in today's money. Still clearly worthwhile, but less impressive.

### Where timing really matters

Discounting matters most when two options have similar totals but different timing. Consider two projects, each costing **R220 000** and each returning **R300 000** in total.`,
            },
            {
              type: "table",
              caption: "Same totals, different timing (12% discount rate)",
              headers: ["", "Project A: early benefit", "Project B: late benefit"],
              rows: [
                ["Benefit year 1", "R300 000", "R0"],
                ["Benefit year 3", "R0", "R300 000"],
                ["Simple gain", "R80 000", "R80 000"],
                ["Value of benefit today", "R300 000 × 0.893 = R267 900", "R300 000 × 0.712 = R213 600"],
                ["NPV", "+R47 900", "−R6 400"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Late benefits carry two penalties",
              md: "Project B is not just worth less because of discounting. Benefits three years out are also more uncertain: markets shift, technology changes, the sponsor leaves. Owners are rightly sceptical of business cases where most of the value arrives in the final years.",
            },
            {
              type: "callout",
              variant: "tip",
              title: "You don't need to be a finance expert",
              md: "Your finance team will have a standard discount rate and probably a template. What matters is that you understand the idea: earlier benefits are worth more, and a case that only works if you ignore timing is a weak case. Ask finance which rate to use, and use a spreadsheet's NPV function to do the arithmetic.",
            },
            {
              type: "reflection",
              key: "owner-timing",
              prompt: "Think of an initiative in your organisation whose benefits are promised \"in a few years\". What would need to be true for those benefits to arrive? How confident are you that they will?",
            },
            {
              type: "takeaways",
              items: [
                "A rand today is worth more than a rand in the future, because it can be used now and is more certain.",
                "Discounting converts future cash into today's value; NPV = discounted benefits − upfront cost.",
                "Positive NPV means the investment beats the discount rate.",
                "Timing matters most when options have similar totals. Prefer earlier, more certain benefits.",
              ],
            },
          ],
        },
        {
          id: "stress-testing-the-numbers",
          title: "Stress-testing the numbers",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Every business case is a forecast, and every forecast is wrong in some way. The question is whether it is wrong in a way that matters. Owners don't trust a single number; they ask, *"What if we're wrong?"*

The simplest tool is **scenario analysis**: work out a base case (your honest best guess), a worst case (things go noticeably badly but not catastrophically) and a best case.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Mzansi Meals opens in Pretoria",
              md: "Mzansi Meals, a Johannesburg meal-kit company, is considering expanding to Pretoria. The set-up cost (cold storage, a delivery van, local marketing) is **R900 000**. The key uncertainty is how many customers they win.",
            },
            {
              type: "table",
              caption: "Three scenarios for the Pretoria expansion",
              headers: ["", "Worst case", "Base case", "Best case"],
              rows: [
                ["Active customers after year 1", "400", "900", "1 300"],
                ["Annual contribution per customer", "R450", "R467", "R462"],
                ["Annual contribution", "R180 000", "R420 000", "R600 000"],
                ["Payback", "5 years", "2.1 years", "1.5 years"],
              ],
            },
            {
              type: "text",
              md: `The base case looks good. But in the worst case, payback stretches to five years, which for a small business is a long time to have R900 000 at risk. That doesn't mean "don't do it". It means the owner should ask:

- **How likely is the worst case?** What evidence do we have about demand in Pretoria?
- **Can we reduce the downside?** For example, rent cold storage instead of buying it, or test demand with a smaller pilot before committing the full amount.
- **What is the one assumption that matters most?** Here it is customer numbers. Price and cost per customer barely move between scenarios.

That last question is **sensitivity analysis**: change one assumption at a time and see which moves the result most. Then put your effort into checking *that* assumption.`,
            },
            {
              type: "framework",
              title: "A quick stress test",
              steps: [
                { name: "Identify the three biggest assumptions", description: "Usually volume, price and the size of the saving." },
                { name: "Flex each one", description: "Ask what happens if each is 20% worse than expected. Which one breaks the case?" },
                { name: "Build a worst case", description: "Combine plausible bad outcomes. Can the business survive it?" },
                { name: "Look for ways to reduce the downside", description: "Pilots, phased spending, leasing instead of buying, or contracts with exit clauses." },
              ],
            },
            {
              type: "scenario",
              title: "The vendor's ROI calculator",
              situation: `You manage a 40-person call centre at **Jacaranda Health Insurance**. A software vendor presents a workforce-scheduling tool costing **R380 000** in year one. Their ROI calculator, using your headcount, shows a **"312% ROI in year one"**, mostly from assuming that agent idle time falls by 25% and that every saved hour converts into a reduction in overtime.

Your overtime bill last year was R420 000. The vendor's calculation assumes savings of R1.56 million.`,
              question: "What is the best next step?",
              options: [
                {
                  text: "Reject the proposal. Vendor ROI claims are always exaggerated.",
                  quality: "poor",
                  feedback: "Vendors are optimistic, but the tool might still be worthwhile. Rejecting it without analysis is as lazy as accepting it without analysis. Owners check the numbers rather than relying on cynicism.",
                },
                {
                  text: "Rebuild the case yourself: cap the overtime saving at what you actually spend, apply a realistic idle-time reduction, include training and ramp-up, and ask the vendor for two reference clients with similar call centres.",
                  quality: "best",
                  feedback: "This is exactly right. The claimed saving of R1.56 million is nearly four times your total overtime bill, so it cannot be true as stated. Rebuilding the case with your own data might show, say, R150 000 to R250 000 a year of genuine savings: perhaps still worthwhile over three years, perhaps not. Reference clients test whether the assumptions hold in practice.",
                },
                {
                  text: "Accept a more conservative version: halve the vendor's figures to a 156% ROI and proceed.",
                  quality: "ok",
                  feedback: "Applying a discount to optimistic figures is a step in the right direction, but halving an impossible number still leaves an impossible number. You can't save R780 000 on an R420 000 overtime bill. A haircut is no substitute for checking the logic of the assumptions against your own data.",
                },
                {
                  text: "Ask finance to review the vendor's calculation.",
                  quality: "ok",
                  feedback: "Finance can help, but you know the operation. Only you can judge whether a 25% idle-time reduction is realistic and whether saved hours would really reduce overtime. Owners do the first pass themselves and bring finance a sharper question.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Every forecast is uncertain. Build worst, base and best cases.",
                "Sensitivity analysis shows which assumption matters most; spend your checking effort there.",
                "A worrying worst case is a reason to reduce the downside (pilots, phasing, leasing), not necessarily to say no.",
                "Test claimed savings against real figures: you can't save more than you currently spend.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "An investment costs R120 000 and produces a net benefit of R48 000 a year. What is its payback period?",
          options: ["1.5 years", "2 years", "4 years", "2.5 years"],
          correctIndex: 3,
          explanation: "Payback = upfront cost ÷ annual net benefit = R120 000 ÷ R48 000 = 2.5 years. Payback tells you how long the money is at risk before you have recovered it.",
        },
        {
          id: "m3q2",
          prompt: "Using the same investment (cost R120 000, net benefit R48 000 a year), what is the simple ROI over four years?",
          options: ["40%", "60%", "160%", "192%"],
          correctIndex: 1,
          explanation: "Total benefit over four years = 4 × R48 000 = R192 000. ROI = (R192 000 − R120 000) ÷ R120 000 = 60%. 160% is the benefit divided by the cost without first subtracting the cost.",
        },
        {
          id: "m3q3",
          prompt: "Two projects each cost R500 000 and return R700 000 in total. Project P returns most of its benefit in year one; Project Q returns most in year four. Which statement is correct?",
          options: [
            "They are equally attractive because the total return is the same",
            "Q is more attractive because it delivers value for longer",
            "P is more attractive because earlier benefits are worth more today and are more certain",
            "You can't compare them without knowing their ROI",
          ],
          correctIndex: 2,
          explanation: "With the same cost and total benefit, their simple ROI is identical. But discounting makes P's earlier benefits worth more in today's money, and benefits four years away carry more uncertainty. P has the higher NPV.",
        },
        {
          id: "m3q4",
          prompt: "A business case for a new system relies on three assumptions. When each is made 20% worse, profit changes as follows: user adoption −R310 000, licence cost −R40 000, implementation time −R65 000. Where should you focus your checking?",
          options: [
            "User adoption, because it moves the result far more than the others",
            "Licence cost, because it is the easiest to verify",
            "Implementation time, because projects are always late",
            "All three equally, to be thorough",
          ],
          correctIndex: 0,
          explanation: "This is sensitivity analysis. User adoption moves the outcome about five times as much as anything else, so evidence about adoption (pilots, user research, reference sites) is where your effort pays off. Checking the easy assumptions first feels productive but changes little.",
        },
      ],
    },
    {
      id: "acting-like-an-owner",
      title: "Acting Like an Owner",
      summary: "Turn owner thinking into owner behaviour: present spending requests the way decision-makers want to see them, and take ownership of results after the decision is made.",
      lessons: [
        {
          id: "making-the-case-like-an-owner",
          title: "Making the case like an owner",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `You now have the tools: opportunity cost, fair comparisons, ROI, payback and stress-testing. The next step is presenting a request in a way that a busy owner or executive can approve with confidence.

Most requests fail not because the idea is bad, but because they make the decision-maker do the thinking. "We need a new system because the old one is slow" forces them to ask a dozen questions. An owner-minded request answers those questions before they are asked.`,
            },
            {
              type: "framework",
              title: "The one-page owner's case",
              intro: "Six short sections, in this order. If you can't fill one in, you're not ready to ask.",
              steps: [
                { name: "The ask", description: "One sentence: what you want, how much it costs, and by when. Put it first." },
                { name: "The problem in rand", description: "What the current situation costs: money, hours, lost sales, risk. Use real figures." },
                { name: "The options", description: "At least two, including doing nothing, compared fairly." },
                { name: "The recommendation and the numbers", description: "Your choice with its cost, benefit, payback and ROI, plus the main assumptions." },
                { name: "The risks", description: "What could go wrong, what the worst case looks like, and how you'll limit it." },
                { name: "How we'll know", description: "Two or three measures you'll track, and when you'll report back." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A one-page case in practice",
              md: `**The ask:** Approve R185 000 for a shared customer-history tool for our 12-person service desk, live by 1 June.

**The problem:** Agents spend about 4 minutes per call searching three systems. At 9 000 calls a month, that is 600 hours, or roughly R108 000 a month at R180 an hour. Slow answers also drive 15% of our complaints.

**Options:** (1) Do nothing: R108 000 a month continues. (2) Build integrations in-house: R420 000, ready in 9 months. (3) Licensed tool: R185 000 year one, R60 000 a year after.

**Recommendation:** Option 3. If search time halves, we free 300 hours a month. We won't cut staff, but we expect to absorb 20% call growth next year without the two hires planned (saving R54 000 a month). Payback about 4 months on the avoided hires.

**Risks:** Adoption. We will pilot with four agents for one month before full roll-out, with a cancellation clause.

**How we'll know:** Average handling time, hires avoided, complaint volume. Report at 3 and 6 months.`,
            },
            {
              type: "text",
              md: `Notice what makes this persuasive. The ask comes first. The problem is in rand. "Doing nothing" is costed. The benefit is honest: the freed hours only count because they avoid real hiring costs. The main risk is named, with a way to limit it. And the requester volunteers to be held to account.`,
            },
            {
              type: "scenario",
              title: "\"Just give me the number\"",
              situation: `You've prepared a careful case for a R250 000 equipment upgrade at **Tswelopele Foods**, a food manufacturer in Polokwane. You get five minutes with the managing director between meetings. She says: "I've got five minutes. Is it worth it or not?"`,
              question: "How do you use your five minutes?",
              options: [
                {
                  text: "Walk her through your analysis from the start, beginning with the background to the problem, so she understands how you reached your conclusion.",
                  quality: "poor",
                  feedback: "She has told you exactly what she needs: a conclusion. Starting with background means you may run out of time before you reach the point. Owners want the bottom line first and the detail on request.",
                },
                {
                  text: "Say: \"Yes. R250 000, pays back in about 18 months from lower downtime and scrap. The main risk is installation disrupting production for a week; we'll schedule it over the December shutdown. I'd like your approval today, and I'll send the one-page summary.\"",
                  quality: "best",
                  feedback: "This gives her everything an owner needs in thirty seconds: the answer, the cost, the payback and its source, the main risk with its mitigation, and a clear ask. It leaves time for her questions, and the written summary lets her check the detail later.",
                },
                {
                  text: "Ask if you can book a proper hour next week, because the decision deserves more time.",
                  quality: "ok",
                  feedback: "Some decisions genuinely need more time, but she is offering to decide now. Delaying wastes the opportunity and may signal that you can't summarise your own case. Give the headline now; if she wants more, she'll ask for the hour.",
                },
                {
                  text: "Tell her it has a strong ROI and that the team really needs it, and leave the document on her desk.",
                  quality: "ok",
                  feedback: "Leading with a conclusion is right, but \"strong ROI\" and \"the team needs it\" are vague. Without a number, a payback period or a named risk, she has nothing concrete to approve. Owners trust specifics.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Lead with the ask: what, how much, by when.",
                "Express the problem in rand, and always cost doing nothing.",
                "Only count benefits that will really show up, and say how.",
                "Name the main risk and how you'll limit it; volunteer how you'll be measured.",
                "When time is short, give the bottom line first and the detail on request.",
              ],
            },
          ],
        },
        {
          id: "owning-the-outcome",
          title: "Owning the outcome",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Getting approval is the halfway point. Owners don't stop caring once the money is spent; that is when it matters most. Yet in many organisations, nobody checks whether investments delivered what was promised. The business case is filed, and the next one is written with the same optimism.

People who think like owners close the loop. They track results, report honestly, and change course when the evidence says so. This is what earns trust with larger budgets.`,
            },
            {
              type: "framework",
              title: "Closing the loop",
              steps: [
                { name: "Set leading indicators", description: "Final results (profit, savings) take months to show. Pick early signals that predict them, such as adoption rates, cycle times or pilot conversion rates, and watch those weekly." },
                { name: "Agree check-in points", description: "Decide upfront when you will review progress, for example at 30, 90 and 180 days." },
                { name: "Define kill or pivot criteria", description: "Before you start, write down what result would make you stop or change course. It's far easier to agree this before emotions and sunk costs set in." },
                { name: "Report early and plainly", description: "Share progress, good or bad, in the same format each time: what we expected, what happened, why, and what we propose." },
                { name: "Run a short review at the end", description: "What did we get right, what did we miss, and what would we do differently? Use it to make the next business case better." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Bad news gets more expensive with age",
              md: "A problem flagged at month two can usually be fixed with a modest change. The same problem hidden until month eight has used up budget, time and credibility. Leaders consistently say they would rather hear bad news early, with a plan, than late with an excuse.",
            },
            {
              type: "scenario",
              title: "Three months in, the numbers are behind",
              situation: `Six months ago you got approval for a **R320 000** route-optimisation system at **Bushveld Beverages**, a drinks distributor. You promised fuel and overtime savings of **R40 000 a month** from month three.

It is month three, and savings are running at **R15 000 a month**. Investigating, you find that only half the drivers use the system consistently; those who do are achieving the full saving. Your quarterly report to the operations director is due next week.`,
              question: "What do you put in the report?",
              options: [
                {
                  text: "Report the R15 000 and explain that savings are still ramping up, which is normal for a new system. You expect to hit target by month six.",
                  quality: "ok",
                  feedback: "It's honest about the number, but vague about the cause and the plan. \"Ramping up\" hides the real finding: adoption is the problem, and you know how to fix it. Without a specific plan, the director has no reason to believe month six will be different.",
                },
                {
                  text: "Emphasise the soft benefits, such as better delivery tracking and customer visibility, and present the R15 000 as an early win.",
                  quality: "poor",
                  feedback: "Shifting the goalposts to soft benefits is how people lose credibility. The director approved R320 000 for R40 000 a month in savings. Reframing will be noticed, if not now then later, and it makes every future case you present less trusted.",
                },
                {
                  text: "Report plainly: expected R40 000, actual R15 000. Explain the cause: drivers using the system consistently achieve the full saving, but only half do. Propose specific actions (driver coaching, adding route compliance to depot managers' weekly review) and a revised date to reach target, with the measure you'll track.",
                  quality: "best",
                  feedback: "This is what ownership looks like. You're open about the gap, you've found the cause, and the evidence (compliant drivers achieve the full saving) shows the investment works. You've turned a shortfall into a clear, solvable adoption problem with a plan and a measure. This builds more trust than hitting target would have.",
                },
                {
                  text: "Recommend switching off the system and recovering what you can, since it hasn't delivered.",
                  quality: "poor",
                  feedback: "The evidence says the system works when used, so the problem is adoption, not the investment. Stopping now would throw away a working solution and is its own kind of overreaction. Kill criteria should be based on evidence that the core idea fails, not on a fixable shortfall.",
                },
              ],
            },
            {
              type: "reflection",
              key: "owner-closing-loop",
              prompt: "Pick a decision or project you were involved in over the past year. Did anyone check whether it delivered what was promised? If you were to review it now, what leading indicator would you look at first?",
            },
            {
              type: "takeaways",
              items: [
                "Approval is the halfway point. Owners track whether investments deliver.",
                "Agree leading indicators, check-in points and kill criteria before you start.",
                "Report gaps early and plainly: expected, actual, cause, proposed action.",
                "Never move the goalposts to soft benefits; it destroys trust in your future cases.",
                "Use each review to make the next decision better.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "Which opening line is best for a spending request to a busy executive?",
          options: [
            "\"I'm requesting R140 000 for a stock-tracking tool, live by August, to cut write-offs that are costing us about R35 000 a month.\"",
            "\"As you know, our stock management has been a challenge for a while, and the team has been exploring options.\"",
            "\"We've done extensive research into five stock-tracking vendors and want to share our findings.\"",
            "\"The team is under real pressure, and we urgently need better tools to cope.\"",
          ],
          correctIndex: 0,
          explanation: "An owner-minded request leads with the ask: what, how much, by when, and why in rand. The other openings make the executive wait for the point or rely on effort and emotion rather than value.",
        },
        {
          id: "m4q2",
          prompt: "A proposal claims a new tool will \"save 10 hours a week across the team\". What is the most important follow-up question an owner would ask?",
          options: [
            "Which vendor provides the tool?",
            "How many people are in the team?",
            "What will those 10 hours be used for, and will that reduce costs or increase revenue?",
            "Has the team been trained on similar tools before?",
          ],
          correctIndex: 2,
          explanation: "Saved time only becomes a hard benefit if it reduces cost (fewer overtime hours, avoided hires) or is redirected to something that earns money. Otherwise it is a soft benefit. The other questions are reasonable but don't test whether the benefit is real.",
        },
        {
          id: "m4q3",
          prompt: "When is the best time to agree the criteria for stopping a project?",
          options: [
            "When results first fall below target",
            "Before the project starts",
            "At the halfway review",
            "Only if the sponsor requests it",
          ],
          correctIndex: 1,
          explanation: "Kill criteria are most objective when agreed before any money is spent, before sunk costs and personal investment make stopping feel like failure. Setting them later invites people to move the line.",
        },
        {
          id: "m4q4",
          prompt: "Four months into a project, you realise the savings will be 30% lower than forecast because a supplier price rose. What is the most owner-minded action?",
          options: [
            "Wait until the year-end review, when you'll have the full picture",
            "Find other benefits to add to the case so the total looks unchanged",
            "Quietly reduce the target in your tracking spreadsheet",
            "Tell the sponsor now, with revised numbers, whether the investment is still worthwhile, and any options to recover the gap",
          ],
          correctIndex: 3,
          explanation: "Bad news gets more expensive with age. Reporting early with revised numbers and options lets the sponsor make an informed decision while there is still time to act. Waiting, padding the benefits or quietly moving the target all damage trust when discovered.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "A restaurant sells a meal for R150 with variable costs of R60. Fixed costs are R180 000 a month, and it sells 2 400 meals a month. What is its monthly profit?",
        options: ["R36 000", "R360 000", "R180 000", "R54 000"],
        correctIndex: 0,
        explanation: "Contribution per meal = R150 − R60 = R90. Total contribution = 2 400 × R90 = R216 000. Profit = R216 000 − R180 000 = R36 000. R360 000 is revenue minus fixed costs, which forgets the variable costs.",
      },
      {
        id: "fq2",
        prompt: "The same restaurant (R150 price, R60 variable cost, R180 000 fixed costs, 2 400 meals, R36 000 profit) is considering a 10% price cut to attract more diners. How many meals would it need to sell to keep profit at R36 000?",
        options: ["2 640 meals", "2 880 meals", "3 000 meals", "2 520 meals"],
        correctIndex: 1,
        explanation: "New price R135, so contribution falls to R75. Required contribution = R180 000 + R36 000 = R216 000. Meals needed = R216 000 ÷ R75 = 2 880, a 20% increase in volume to make up for a 10% price cut.",
      },
      {
        id: "fq3",
        prompt: "Your team has budget for one improvement. Option A saves R90 000 a year, Option B saves R130 000 a year and Option C saves R110 000 a year; all cost the same. Your manager prefers C because it's her idea. What is the annual opportunity cost of choosing C?",
        options: ["R110 000", "R90 000", "R20 000", "R130 000"],
        correctIndex: 3,
        explanation: "Opportunity cost is the value of the best alternative given up, which is B at R130 000 a year. Choosing C means accepting R20 000 a year less than the best option. Being able to state that figure plainly helps you have the conversation with your manager on the numbers.",
      },
      {
        id: "fq4",
        prompt: "A logistics firm has spent R1.8 million developing a tracking app. Completing it will cost R700 000 and deliver benefits of R400 000 a year. A licensed product would cost R300 000 to implement and deliver R350 000 a year. Over three years, which option is better from today, and by how much?",
        options: [
          "Finish the app, because it earns R50 000 a year more",
          "Finish the app, because the R1.8 million would otherwise be wasted",
          "The licensed product, by R250 000 over three years",
          "The licensed product, by R400 000 over three years",
        ],
        correctIndex: 2,
        explanation: "Ignore the sunk R1.8 million. Finishing: R1.2 million benefit − R700 000 = R500 000 net. Licensed: R1.05 million − R300 000 = R750 000 net. The licensed product is R250 000 better over three years, even though the custom app has higher annual benefits.",
      },
      {
        id: "fq5",
        prompt: "A training programme costs R80 000 and is expected to reduce errors that currently cost R6 000 a month by half. What are the payback period and the simple two-year ROI?",
        options: [
          "Payback 13.3 months; ROI 80%",
          "Payback 26.7 months; ROI −10%",
          "Payback 13.3 months; ROI 180%",
          "Payback 26.7 months; ROI 80%",
        ],
        correctIndex: 1,
        explanation: "Halving R6 000 saves R3 000 a month, or R36 000 a year. Payback = R80 000 ÷ R3 000 ≈ 26.7 months. Two-year benefit = R72 000, so ROI = (R72 000 − R80 000) ÷ R80 000 = −10%. Over two years it doesn't pay for itself; if you used the full R6 000 a month as the saving, you'd get the misleading 13.3-month figure.",
      },
      {
        id: "fq6",
        prompt: "A vendor claims their energy-management system will save your factory R900 000 a year. Your total electricity bill is R1.1 million a year. What is the most sensible response?",
        options: [
          "Accept the figure, since vendors know their product best",
          "Ask finance to apply a 50% haircut and proceed if it still pays back",
          "Reject the vendor, because the claim is clearly dishonest",
          "Test the claim against your actual bill: an 82% saving is implausible, so ask how it was calculated and request reference sites with similar operations",
        ],
        correctIndex: 3,
        explanation: "A claimed saving of 82% of the total bill is an immediate red flag. Owners test claims against real figures and ask for evidence. A blanket haircut doesn't fix faulty logic, and outright rejection may discard a tool that would still save a meaningful amount.",
      },
      {
        id: "fq7",
        prompt: "At a 12% discount rate, R1 in one year is worth R0.893 today and R1 in two years is worth R0.797. A project costs R150 000 and returns R90 000 at the end of each of the next two years. What is its NPV, approximately?",
        options: ["+R2 100", "+R30 000", "−R6 600", "+R14 300"],
        correctIndex: 0,
        explanation: "Value today = R90 000 × 0.893 + R90 000 × 0.797 = R80 370 + R71 730 = R152 100. NPV = R152 100 − R150 000 ≈ +R2 100. The simple gain looks like R30 000, but after allowing for timing the project barely beats the discount rate. Small changes in assumptions could make it negative.",
      },
      {
        id: "fq8",
        prompt: "Your company needs a forklift for five years. Buying costs R350 000 with R100 000 resale and R15 000 a year maintenance. Leasing costs R5 800 a month all-inclusive. The company has spare cash that earns 7% a year in the bank. Which statement is most accurate?",
        options: [
          "Leasing is better, because leasing never requires upfront cash",
          "Buying is better: its total cost is R325 000 against R348 000 for leasing",
          "Buying is R23 000 cheaper on total cost, but the interest given up on the cash tied up (roughly R225 000 on average at 7%, about R79 000 over five years) outweighs that, so leasing is likely better overall",
          "Buying is better, because owning an asset is always cheaper in the long run",
        ],
        correctIndex: 2,
        explanation: "Buy: R350 000 − R100 000 resale + R75 000 maintenance = R325 000. Lease: R5 800 × 60 = R348 000. On TCO alone, buying wins by R23 000. But the cash is not free: on average about R225 000 is tied up over five years, which at 7% is roughly R79 000 of interest forgone. Allowing for that, leasing comes out ahead. Options A and D rely on rules of thumb; option B ignores the cost of cash.",
      },
      {
        id: "fq9",
        prompt: "A colleague's proposal says a new CRM will deliver \"improved collaboration, better customer insight and strategic alignment\", with a cost of R450 000. What is the biggest weakness?",
        options: [
          "It doesn't name a vendor",
          "The cost is too high for a CRM",
          "It doesn't mention training",
          "All the benefits are soft and unmeasured, so there's no way to judge whether R450 000 is worth it",
        ],
        correctIndex: 3,
        explanation: "Soft benefits may be real, but a case resting only on them can't be evaluated or checked afterwards. A strong case would translate at least some of them into hard outcomes, such as higher retention, more cross-sales or hours saved that avoid hiring.",
      },
      {
        id: "fq10",
        prompt: "Purchasing saves R180 000 a year by switching to a cheaper cleaning-chemicals supplier. Six months later, a production line has had to stop twice for equipment damage linked to the new chemicals, costing R95 000 each time. What does this illustrate, and what is the annualised net result?",
        options: [
          "Sunk cost; net saving of R85 000",
          "Local optimisation; net loss of about R200 000 a year",
          "Opportunity cost; net saving of R180 000",
          "Local optimisation; net saving of R85 000 a year",
        ],
        correctIndex: 1,
        explanation: "Purchasing won its own metric but cost the business more elsewhere, which is local optimisation. Two stoppages in six months is about four a year: 4 × R95 000 = R380 000. R180 000 saving − R380 000 = a net loss of about R200 000 a year. Option D uses only six months of damage against a full year of saving.",
      },
      {
        id: "fq11",
        prompt: "In the base case, a new store pays back in 2 years. In the worst case (sales 35% lower), it pays back in 6 years. What is the most owner-minded next step?",
        options: [
          "Look for ways to reduce the downside, such as a shorter lease with an option to extend, and gather evidence on how likely the worst case is",
          "Proceed, because the base case is the most likely outcome",
          "Cancel, because a six-year payback is unacceptable",
          "Average the cases and proceed if the average pays back within four years",
        ],
        correctIndex: 0,
        explanation: "A worrying worst case calls for two things: evidence about how likely it is, and ways to limit the damage if it happens. Proceeding on the base case ignores the risk; cancelling ignores the upside; averaging scenarios hides the risk you most need to understand.",
      },
      {
        id: "fq12",
        prompt: "Three months after launch, a cost-saving initiative you championed is delivering 40% of its target. You've found that one depot is failing to follow the new process; the other three are on target. Which report best reflects owner behaviour?",
        options: [
          "\"Savings are building and we expect to reach target by year-end.\"",
          "\"We are at 40% of target. Three depots are on target; one isn't following the process. Here's the plan to fix that depot, and the date I'll report again.\"",
          "\"We're seeing strong engagement and good qualitative feedback across the depots.\"",
          "\"Results are behind target; I recommend we stop the initiative.\"",
        ],
        correctIndex: 1,
        explanation: "Owner-minded reporting is plain about the gap, specific about the cause, and comes with a plan and a review date. The evidence (three depots on target) shows the idea works, so stopping would be an overreaction. Vague optimism and switching to soft benefits both erode trust.",
      },
    ],
  },
};

export default course;
