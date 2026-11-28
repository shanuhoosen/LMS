import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "business-model-fundamentals",
  description: `Every organisation you will ever work for runs on a business model: a set of choices about who it serves, what it offers, how it delivers, and how it turns all of that into money. Most professionals only see their own corner of that machine. They do excellent work, yet struggle to explain why a project was cancelled, why a price changed, or why leadership cares so much about a number that seems abstract from where they sit.

**Business Model Fundamentals** gives you the whole picture. In plain English and with worked rand examples, you will learn how companies create, deliver and capture value; how revenue models and cost structures shape what a business can and cannot do; and why two companies selling the same product can have completely different economics. You will practise on realistic dilemmas drawn from retail, logistics, software, financial services, healthcare and manufacturing.

By the end, you will be able to sketch any organisation's model on one page, see where your own role creates or protects value, and spot the early signs that a model is under pressure. It is the foundation for every other course in the business track, and the fastest way to start thinking, and talking, like someone who understands how the business really works.`,
  outcomes: [
    "Explain how any organisation creates, delivers and captures value, using one clear page",
    "Describe a business using the nine building blocks of the Business Model Canvas",
    "Compare revenue models such as subscription, transaction, usage and commission, and recognise when each fits",
    "Distinguish fixed from variable costs and explain how cost structure changes risk and break-even",
    "Recognise common business model patterns and the economics that come with each",
    "Map your own role to the drivers of value in your organisation and argue for your work in those terms",
    "Spot early warning signs that a business model is under pressure",
  ],
  audience: [
    "Professionals in specialist roles (HR, IT, operations, marketing, engineering) who want to understand the bigger commercial picture",
    "New and aspiring managers who need to connect their team's work to how the organisation makes money",
    "Graduates and career changers building business acumen early",
    "Small business owners and founders who want a structured way to think about their model",
  ],
  modules: [
    // ───────────────────────── MODULE 1 ─────────────────────────
    {
      id: "m1-what-a-business-model-is",
      title: "What a Business Model Really Is",
      summary:
        "A business model is the logic of how an organisation creates value for someone, delivers it to them, and captures enough of that value to keep going. This module gives you that three-part lens and shows why the value proposition sits at the centre of everything.",
      lessons: [
        {
          id: "m1-create-deliver-capture",
          title: "Create, deliver, capture",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `People often use "business model" to mean "how a company makes money". That is part of it, but it skips the two questions that come first. A business only earns money because it does something valuable for someone, and because it has a way of getting that value into their hands.

A more useful definition is this: **a business model is the logic by which an organisation creates value for a specific customer, delivers that value, and captures part of it as revenue and profit.**

- **Create**: what problem do you solve or what desire do you meet, and for whom?
- **Deliver**: through which channels, processes, people and partners does the value reach the customer?
- **Capture**: how do you get paid, how much, when, and what does it cost you to do all of this?

If any one of the three is weak, the model fails. A brilliant product with no way to reach customers is a hobby. A great distribution network with nothing valuable to sell is an expensive warehouse. And a valuable, well-delivered offer that does not capture enough money is a charity, whether or not anyone intended it to be.`,
            },
            {
              type: "framework",
              title: "The Create–Deliver–Capture lens",
              intro: "Use these three questions to describe any organisation in under a minute.",
              steps: [
                {
                  name: "Create value",
                  description:
                    "Name the customer and the job they need done. Be specific: \"busy parents in Durban who want healthy school lunches without morning prep\" is useful; \"families\" is not.",
                },
                {
                  name: "Deliver value",
                  description:
                    "Describe how the offer physically or digitally reaches the customer and what has to happen inside the organisation to make that possible: production, logistics, service, technology, partners.",
                },
                {
                  name: "Capture value",
                  description:
                    "Explain who pays, how (once-off, monthly, per use, commission), when the cash arrives relative to when costs are paid, and what margin is left over.",
                },
              ],
            },
            {
              type: "text",
              md: `The power of the lens shows up when you compare businesses that seem identical. Consider two coffee businesses in Cape Town, both selling freshly roasted beans.`,
            },
            {
              type: "table",
              caption: "Same product, different business models",
              headers: ["", "Karoo Roastery Café", "BeanBox Subscriptions"],
              rows: [
                ["Customer", "Walk-in customers near its Woodstock café", "Home-office workers across South Africa"],
                ["Value created", "A great cup and a place to meet", "Never running out of good coffee; discovering new roasts"],
                ["Delivery", "Baristas, café premises, foot traffic", "Online store, courier partner, packaging line"],
                ["Capture", "Pay per cup, about R38; cash on the day", "R420 per month, debit order, billed in advance"],
                ["Main costs", "Rent, staff on every shift, milk and cups", "Courier fees, packaging, online marketing"],
                ["What drives profit", "Seats filled per hour, average spend", "Subscriber retention, cost to acquire each subscriber"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "The model, not the product, decides what matters",
              md: `The café manager obsesses about queue times and shift rosters. The subscription manager obsesses about cancellations and courier costs. Same beans, completely different priorities. When you join a new organisation, working out its model tells you what leadership will care about before anyone says it.`,
            },
            {
              type: "scenario",
              title: "The expansion pitch",
              situation: `You work in strategy at Karoo Roastery Café. Sales have flattened. A colleague proposes launching a subscription service "because BeanBox is growing fast and we already roast the beans". The CEO asks for your view in tomorrow's meeting.`,
              question: "What is the most useful contribution you can make?",
              options: [
                {
                  text: "Support it: we already have the product, so a subscription is a low-risk extra revenue stream.",
                  quality: "poor",
                  feedback:
                    "Having the product covers only the \"create\" part. Delivery (packaging, couriers, a web store) and capture (debit orders, retention marketing) would be new capabilities with new costs. Calling it low-risk because the beans exist ignores two-thirds of the model.",
                },
                {
                  text: "Oppose it: we are a café, and subscriptions are a different business.",
                  quality: "ok",
                  feedback:
                    "You are right that it is a different model, but rejecting it outright closes off a possible growth path. A stronger answer explains what would have to be true for it to work and how to test it cheaply.",
                },
                {
                  text: "Lay out what would change across create, deliver and capture, and propose a small test with existing loyal customers before committing.",
                  quality: "best",
                  feedback:
                    "This reframes the debate around the model rather than the product. A pilot with regulars (who already trust the brand) tests demand, courier costs and retention with little capital. It also gives the CEO a decision path rather than a yes or no.",
                },
                {
                  text: "Recommend copying BeanBox's price of R420 a month to stay competitive.",
                  quality: "poor",
                  feedback:
                    "Price is one output of a model, not a starting point. Karoo's costs, brand and customer base differ from BeanBox's. Copying a competitor's price without understanding your own economics is a common way to grow revenue and lose money.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bmf-m1-own-org-lens",
              prompt:
                "Describe your organisation using the Create–Deliver–Capture lens in three sentences. Which of the three was hardest to write, and what does that tell you about what you do not yet know?",
            },
            {
              type: "takeaways",
              items: [
                "A business model is how an organisation creates, delivers and captures value, not just how it makes money.",
                "All three parts must work; a weakness in any one breaks the model.",
                "Businesses selling the same product can have very different models, costs and priorities.",
                "Understanding the model tells you what leadership will care about before anyone says it.",
              ],
            },
          ],
        },
        {
          id: "m1-value-proposition",
          title: "The value proposition at the centre",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The **value proposition** is the promise at the heart of the model: the specific benefit a specific customer gets from choosing you over the alternatives. Everything else in the model exists to deliver that promise profitably.

A useful way to think about it is that customers **"hire" a product to do a job**. Someone does not want a drill; they want a shelf on the wall. A small business owner does not want payroll software; they want staff paid correctly, on time, without a weekend lost to spreadsheets and without trouble from SARS.

When you frame value as a job, three things come into focus:

1. **The functional job**: the practical task (pay 14 staff accurately every month).
2. **The emotional and social job**: how the customer wants to feel or be seen (confident, not anxious; professional in front of staff).
3. **The pains and gains**: what frustrates them about current options (manual tax tables, errors, late payslips) and what would delight them (one-click filing, payslips on staff phones).`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Ubuntu Payroll: one promise, sharpened",
              md: `Ubuntu Payroll, a fictional Johannesburg software company, started with the proposition "affordable cloud payroll". Sales were slow. Interviews showed small business owners did not wake up wanting cloud anything. They were afraid of getting statutory deductions wrong.

The team rewrote the promise as **"Payroll your accountant would sign off on, done in 20 minutes a month."** They added automatic updates to tax tables and a monthly compliance check. Trial-to-paid conversion rose from 9% to 17%, with no change in price.`,
            },
            {
              type: "framework",
              title: "Testing a value proposition",
              intro: "A strong value proposition passes four tests.",
              steps: [
                { name: "Specific customer", description: "Can you name who it is for, and just as importantly, who it is not for?" },
                { name: "Important job", description: "Does it address a job the customer cares about enough to pay for, not a nice-to-have?" },
                { name: "Clear advantage", description: "Is it noticeably better than the customer's real alternative, which is often \"do nothing\" or \"use a spreadsheet\", not just your named competitors?" },
                { name: "Believable proof", description: "Can you back it up with evidence the customer trusts: results, guarantees, references, a free trial?" },
              ],
            },
            {
              type: "text",
              md: `Notice that the third test refers to the customer's **real alternative**. In many markets your biggest competitor is inertia. A hospital procurement team might keep using paper requisitions because changing systems feels risky, even if your product is objectively better. Your value proposition has to be strong enough to overcome the cost and discomfort of switching, not just strong enough to beat a rival's brochure.

Value propositions also differ by customer within the same organisation. A bank's business account might promise a sole trader "get paid faster with instant card payments", while the same bank promises a corporate treasurer "full visibility of cash across 40 subsidiaries". Same institution, different customers, different jobs.`,
            },
            {
              type: "scenario",
              title: "The feature request",
              situation: `You are a product manager at Ubuntu Payroll. Your largest customer, a 250-employee manufacturer, asks for a complex shift-scheduling module and hints they may leave without it. Building it would take your small team four months. Most of your 3 000 customers employ fewer than 20 people.`,
              question: "How should you approach this?",
              options: [
                {
                  text: "Build it. Losing your biggest customer would hurt revenue and your reputation.",
                  quality: "poor",
                  feedback:
                    "This lets one customer redefine your value proposition. Four months of work for a feature that most of your target customers will never use delays improvements that serve the core promise, and may pull the product towards a segment you are not built to serve.",
                },
                {
                  text: "Explore the job behind the request, check how many other customers share it, and consider a partner integration before committing to build.",
                  quality: "best",
                  feedback:
                    "The manufacturer's real job may be \"pay shift workers correctly\", which an integration with an existing scheduling tool could solve in weeks. Checking demand across the base keeps the decision anchored to your proposition, and you may keep the customer without changing who you are for.",
                },
                {
                  text: "Politely decline. They are outside your target market.",
                  quality: "ok",
                  feedback:
                    "Clarity about who you serve is healthy, but declining without understanding the underlying need may lose a valuable account unnecessarily. There may be a cheap way to meet the job that does not distort your focus.",
                },
                {
                  text: "Offer a discount to keep them happy while you think about it.",
                  quality: "poor",
                  feedback:
                    "A discount does not address the job they are trying to do, and it reduces the value you capture. It also teaches large customers that threatening to leave earns a price cut.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bmf-m1-customer-job",
              prompt:
                "Think of your organisation's most important customer group. Write down the functional, emotional and social job they hire you for. What is their real alternative if you did not exist?",
            },
            {
              type: "takeaways",
              items: [
                "The value proposition is the specific promise to a specific customer; the rest of the model exists to deliver it profitably.",
                "Customers hire products to do jobs, which can be functional, emotional and social.",
                "Your real competitor is often inertia or a workaround, not a rival company.",
                "Sharpening the proposition can lift results without changing price or product.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "A start-up has a product customers love in tests, but no affordable way to get it to them. Which part of the business model is weakest?",
          options: ["Creating value", "Delivering value", "Capturing value", "The value proposition"],
          correctIndex: 1,
          explanation:
            "Customers love the product, so value creation and the proposition are working. The gap is delivery: the channels, logistics and processes that get the offer into customers' hands. Without them, the value never reaches anyone and nothing can be captured.",
        },
        {
          id: "m1q2",
          prompt: "Karoo Roastery Café and BeanBox both sell roasted coffee. Which statement best explains why their managers focus on different numbers?",
          options: [
            "BeanBox sells a higher-quality product",
            "The café has a stronger brand",
            "Subscriptions are always more profitable",
            "Their delivery and capture models differ, so different things drive profit",
          ],
          correctIndex: 3,
          explanation:
            "The product is similar; the model is not. The café makes money from filled seats and spend per visit, so it tracks footfall and staffing. BeanBox makes money from retained subscribers, so it tracks cancellations and acquisition cost. The model determines which numbers matter.",
        },
        {
          id: "m1q3",
          prompt: "Which of these is the strongest value proposition for a medical practice-management system?",
          options: [
            "Reduce rejected medical-aid claims for small GP practices, with claims checked before submission",
            "Cloud-based software for healthcare",
            "The most feature-rich system on the market",
            "Affordable software for everyone in healthcare",
          ],
          correctIndex: 0,
          explanation:
            "It names a specific customer (small GP practices), an important job (getting paid by medical aids) and a clear mechanism (pre-submission checks). The other options are vague about the customer, describe features rather than outcomes, or try to serve everyone.",
        },
        {
          id: "m1q4",
          prompt: "A hospital keeps using paper requisitions even though your system is cheaper and faster. What is the most likely explanation?",
          options: [
            "Your price is too low to be credible",
            "Hospitals do not care about efficiency",
            "Your advantage is not yet big enough to outweigh the perceived risk and effort of switching",
            "You need more features",
          ],
          correctIndex: 2,
          explanation:
            "The real alternative is the status quo. Switching carries cost, training effort and risk of disruption. A value proposition must beat the status quo by enough, with enough proof, to justify that switch. More features or a different price rarely fix a trust and risk problem on their own.",
        },
      ],
    },
    // ───────────────────────── MODULE 2 ─────────────────────────
    {
      id: "m2-building-blocks",
      title: "The Building Blocks",
      summary:
        "This module breaks a business model into its components using the Business Model Canvas, then goes deeper on the two blocks that decide whether a model is financially viable: how revenue is earned and how costs behave.",
      lessons: [
        {
          id: "m2-the-canvas",
          title: "The Business Model Canvas, block by block",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The **Business Model Canvas**, popularised by Alexander Osterwalder and Yves Pigneur, is a one-page template that breaks a model into nine connected blocks. Its value is not the template itself but the discipline it forces: you cannot fill one block honestly without checking it against the others.

The right-hand side of the canvas is about the customer and value (the "create" and "capture" of revenue). The left-hand side is about the internal engine and its costs (the "deliver"). The value proposition sits in the middle, connecting the two.`,
            },
            {
              type: "framework",
              title: "The nine building blocks",
              intro: "In plain language, with the question each block answers.",
              steps: [
                { name: "Customer segments", description: "Who are we creating value for? Which groups have distinct needs, behaviours or willingness to pay?" },
                { name: "Value propositions", description: "What bundle of benefits do we offer each segment, and which job does it do for them?" },
                { name: "Channels", description: "How do we reach customers to make them aware, sell, deliver and support?" },
                { name: "Customer relationships", description: "What kind of relationship does each segment expect: self-service, personal account manager, community?" },
                { name: "Revenue streams", description: "What are customers willing to pay for, how do they pay, and how much does each stream contribute?" },
                { name: "Key resources", description: "Which assets are essential: people, brand, data, licences, vehicles, intellectual property?" },
                { name: "Key activities", description: "What must we do exceptionally well to deliver the proposition?" },
                { name: "Key partners", description: "Who do we rely on outside the organisation, and what do they do for us?" },
                { name: "Cost structure", description: "What are the most important costs of running this model, and which are fixed or variable?" },
              ],
            },
            {
              type: "text",
              md: `Let us apply it to **Swift Couriers**, a fictional same-day delivery company serving online retailers in Gauteng.`,
            },
            {
              type: "table",
              caption: "Swift Couriers on one page",
              headers: ["Block", "Swift Couriers"],
              rows: [
                ["Customer segments", "Small and medium online retailers in Johannesburg and Pretoria; a second segment of pharmacies needing urgent deliveries"],
                ["Value proposition", "Order by 11:00, delivered by 18:00, with live tracking for the end customer"],
                ["Channels", "Direct sales team, plug-ins for popular e-commerce platforms, word of mouth"],
                ["Customer relationships", "Self-service booking for small retailers; a named account manager for pharmacies"],
                ["Revenue streams", "Per-parcel fee (R85 average); monthly minimum for contract clients; surcharge for after-hours"],
                ["Key resources", "Routing software, a fleet of 60 leased bikes and vans, trained drivers, two depots"],
                ["Key activities", "Route optimisation, driver management, depot sorting, customer support"],
                ["Key partners", "Vehicle leasing company, fuel card provider, e-commerce platforms, insurance broker"],
                ["Cost structure", "Driver wages and fuel (rise with volume); depot rent, software and leases (largely fixed)"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Read the canvas across, not just down",
              md: `The insight lives in the connections. Swift's promise of 18:00 delivery (value proposition) depends on routing software (resource), route optimisation (activity) and enough drivers (cost). If a sales rep signs a big client in a new area like Polokwane, the proposition may break because the resources and activities do not reach there. One block changed; four others are affected.`,
            },
            {
              type: "scenario",
              title: "The pharmacy opportunity",
              situation: `Swift's pharmacy segment is growing fast. A pharmacy chain offers a two-year contract worth R3.6 million a year, but needs deliveries within 90 minutes, temperature-controlled bags and proof of delivery signed by the patient. Your current proposition is same-day, not 90 minutes.`,
              question: "Using canvas thinking, what is the best first step?",
              options: [
                {
                  text: "Sign quickly before a competitor does; the operations team will work out the details.",
                  quality: "poor",
                  feedback:
                    "A 90-minute promise is a different value proposition. It needs different routing, more drivers on standby, new equipment and possibly different insurance. Signing first and planning later risks penalty clauses and damage to the existing same-day service.",
                },
                {
                  text: "Work through each canvas block to see what would change, then estimate the extra cost before negotiating.",
                  quality: "best",
                  feedback:
                    "This treats the contract as a potential new segment with its own model. Mapping changes to resources, activities, partners and cost gives you a realistic price and a clear sense of whether the R3.6 million is attractive once the extra costs are counted.",
                },
                {
                  text: "Decline; it does not fit the current value proposition.",
                  quality: "ok",
                  feedback:
                    "Protecting focus is reasonable, but the pharmacy segment is already growing and this could be a valuable extension. Rejecting it without analysis may leave money and strategic position on the table.",
                },
                {
                  text: "Accept, but quote a 20% premium on your standard rate to cover the extra effort.",
                  quality: "poor",
                  feedback:
                    "A premium sounds prudent, but 20% is a guess. Standby drivers and temperature-controlled equipment could cost far more, or less. Price should follow from understanding the model changes, not precede it.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The Business Model Canvas breaks a model into nine connected blocks on a single page.",
                "The right side covers customers and revenue; the left side covers the internal engine and costs.",
                "The real insight comes from the connections: changing one block usually changes several others.",
                "Use the canvas to evaluate new opportunities before agreeing to them.",
              ],
            },
          ],
        },
        {
          id: "m2-revenue-models",
          title: "How value is captured: revenue models",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Two businesses can offer identical value and still capture it in very different ways. The **revenue model** is the mechanism: who pays, for what, how often and on what terms. It shapes cash flow, customer behaviour and even what the organisation needs to be good at.

The main patterns are below. Most organisations combine several.`,
            },
            {
              type: "table",
              caption: "Common revenue models",
              headers: ["Model", "How it works", "Strengths", "Watch out for"],
              rows: [
                ["Transaction (once-off sale)", "Customer pays per purchase", "Simple; cash immediately", "Must keep winning every sale; revenue is lumpy"],
                ["Subscription", "Fixed recurring fee for ongoing access", "Predictable revenue; long customer relationships", "Cancellations (churn) quietly erode the base"],
                ["Usage-based", "Pay per unit consumed (data, kWh, API calls)", "Grows with the customer; low barrier to start", "Revenue swings with customer activity"],
                ["Commission or take rate", "Percentage of transactions between others", "Scales without owning inventory", "Must attract both buyers and sellers"],
                ["Licensing", "Fee for the right to use intellectual property", "High margin once IP exists", "Depends on IP staying valuable and protected"],
                ["Advertising", "Third parties pay to reach your audience", "Users get the service free", "Users are not the paying customer; incentives can clash"],
                ["Freemium", "Basic version free; pay for premium features", "Fast adoption", "Only a small share may ever pay"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Same gym, three revenue models",
              md: `**FitHub**, a fictional gym chain in Pretoria, could charge:

- **R650 per month** on a 12-month contract (subscription): stable revenue, but cancellations spike every March when New Year resolutions fade.
- **R90 per visit** (transaction): attractive to occasional users, but revenue drops in winter.
- **A corporate wellness deal** where an employer pays R180 per employee per month for access (business-to-business subscription): fewer, larger customers; one lost contract hurts.

Each option attracts different customers and requires different capabilities, from retention campaigns to corporate sales.`,
            },
            {
              type: "text",
              md: `**Pricing is not the same as the revenue model**, but the two interact. A subscription model with a price that is too low can attract many customers and still lose money if each one costs more to serve than they pay. Equally, a usage model can be very profitable when customers grow, as cloud providers and electricity utilities know well.

When you evaluate a revenue model, ask four questions:

1. **Who pays?** Is the user the same as the payer? In medical schemes, employers and members share the cost while doctors deliver the service.
2. **When does cash arrive?** In advance (subscriptions, deposits), on delivery, or 30 to 90 days later (typical business-to-business invoicing)?
3. **How predictable is it?** Can you forecast next quarter with confidence?
4. **What behaviour does it reward?** Per-hour billing rewards spending more time; fixed-fee billing rewards efficiency.`,
            },
            {
              type: "scenario",
              title: "Changing how the consultancy bills",
              situation: `You manage client accounts at Meridian Advisory, a 40-person consulting firm in Durban that bills by the hour at R1 400. Clients increasingly complain about unpredictable invoices. A partner proposes moving to fixed project fees. Your team's last ten projects show actual hours ranged from 15% under estimate to 40% over.`,
              question: "What is your best recommendation?",
              options: [
                {
                  text: "Move all projects to fixed fees immediately; clients are asking for it.",
                  quality: "poor",
                  feedback:
                    "With overruns of up to 40%, fixed fees would transfer that risk from clients to Meridian. Unless estimating improves, the firm could absorb large losses on its worst-scoped projects. Client demand matters, but so does the ability to deliver profitably.",
                },
                {
                  text: "Keep hourly billing; it protects the firm from overruns.",
                  quality: "ok",
                  feedback:
                    "It is safe in the short term, but it ignores a clear customer pain. Competitors who offer predictable pricing may win the clients who value certainty. Safety today can become a weakness tomorrow.",
                },
                {
                  text: "Pilot fixed fees on well-understood project types, with clear scope and change-request terms, while improving estimation on the rest.",
                  quality: "best",
                  feedback:
                    "This responds to the customer job (predictability) while managing risk. Projects the firm knows well have tighter estimates, and clear scope rules stop fixed fees becoming open-ended. Over time, better estimating lets the model expand. Fixed fees also reward efficiency, which can lift margins.",
                },
                {
                  text: "Raise the hourly rate to R1 600 to build in a buffer for future fixed-fee work.",
                  quality: "poor",
                  feedback:
                    "This increases cost without solving the predictability problem, and clients who already complain about invoices are likely to react badly. It addresses Meridian's anxiety rather than the customer's job.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bmf-m2-revenue-behaviour",
              prompt:
                "What revenue model(s) does your organisation use? What behaviour does that model reward, in customers and in your own colleagues?",
            },
            {
              type: "takeaways",
              items: [
                "The revenue model is the mechanism for capturing value: who pays, for what, when and how often.",
                "Each model has trade-offs between predictability, cash timing, growth and risk.",
                "Revenue models reward particular behaviours, internally and among customers.",
                "Changing a revenue model shifts risk between you and the customer, so test before switching wholesale.",
              ],
            },
          ],
        },
        {
          id: "m2-cost-structures",
          title: "Cost structures and why they change risk",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `If the revenue model decides how money comes in, the **cost structure** decides how much of it is left over and how exposed the business is when things change.

The most important distinction is between:

- **Fixed costs**, which stay roughly the same regardless of how much you sell in a period: rent, permanent salaries, software licences, insurance, equipment leases.
- **Variable costs**, which rise and fall with each unit sold: raw materials, packaging, delivery fees, card transaction fees, sales commission.

The mix between them changes the risk profile of the whole business. A model with high fixed costs and low variable costs is very profitable once it passes break-even, and very painful below it. This is called **operating leverage**.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Tshwane Print Studio: two ways to run the same business",
              md: `Tshwane Print Studio charges an average of **R150 per print job**. The owner is choosing between two models:

- **Model A, in-house**: buy and run its own large-format printers. Fixed costs of R180 000 a month (premises, staff, equipment finance). Variable cost of R60 per job (ink, paper, power).
- **Model B, outsourced**: send jobs to a partner print house and focus on design and sales. Fixed costs of R60 000 a month. Variable cost of R110 per job (the partner's fee plus materials).`,
            },
            {
              type: "table",
              caption: "Monthly profit at different volumes (R)",
              headers: ["", "Model A (in-house)", "Model B (outsourced)"],
              rows: [
                ["Contribution per job (R150 − variable cost)", "R90", "R40"],
                ["Fixed costs per month", "R180 000", "R60 000"],
                ["Break-even volume (fixed ÷ contribution)", "2 000 jobs", "1 500 jobs"],
                ["Profit at 1 800 jobs", "−R18 000", "R12 000"],
                ["Profit at 3 000 jobs", "R90 000", "R60 000"],
                ["Profit at 4 000 jobs", "R180 000", "R100 000"],
              ],
            },
            {
              type: "text",
              md: `Look at what happens. At 1 800 jobs, Model A loses money while Model B makes a modest profit. At 4 000 jobs, Model A earns R80 000 more per month. Model A has higher operating leverage: each extra job adds R90 to profit, but it needs 500 more jobs every month just to break even.

Neither is "better". The right choice depends on **how confident you are in volume** and **how volatile demand is**. A new business with uncertain demand often prefers Model B; an established one with steady, high volume may prefer Model A. This is why airlines, hospitals and factories (high fixed costs) fight so hard to keep utilisation up, and why many start-ups rent capacity rather than buy it.

Cost structure also distinguishes two broad strategic stances:

- **Cost-driven models** aim to be the lowest-cost provider: no-frills airlines, discount retailers, high-volume generic pharmaceutical makers.
- **Value-driven models** focus on premium value and accept higher costs: private hospitals with specialist teams, boutique hotels, bespoke engineering.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "\"Fixed\" is a matter of time horizon",
              md: `Almost every cost becomes variable over a long enough period: leases end, staff numbers change, equipment is sold. Fixed means "does not change with volume in the short term". When colleagues say a cost is fixed, it is worth asking: fixed for how long, and what would it take to change it?`,
            },
            {
              type: "scenario",
              title: "The warehouse decision",
              situation: `You are operations manager at Kalahari Outdoor, an online camping-gear retailer. Volumes have doubled in two years. Your third-party logistics partner charges R38 per order. Owning your own warehouse would cost about R420 000 a month in fixed costs but cut the variable cost to R12 per order. You currently ship around 14 000 orders a month, but 45% of annual sales happen between October and January.`,
              question: "What is the most important consideration before recommending a move?",
              options: [
                {
                  text: "At 14 000 orders, the savings are R364 000 a month, so the warehouse almost pays for itself. Recommend it.",
                  quality: "poor",
                  feedback:
                    "The saving per order is R26, so 14 000 orders saves R364 000, which is still below the R420 000 fixed cost. Break-even is about 16 150 orders a month (R420 000 ÷ R26). The average also hides seasonality: quiet months will fall well short.",
                },
                {
                  text: "Calculate break-even (about 16 150 orders a month) and test it against month-by-month volume, not the average, including the seasonal swing.",
                  quality: "best",
                  feedback:
                    "This is the operating leverage question done properly. With strong seasonality, the warehouse may lose money for eight months and earn it back in peak season, or not. You may also find a hybrid works better: own a smaller base capacity and use the partner for peak overflow.",
                },
                {
                  text: "Stay with the partner indefinitely; fixed costs are always riskier.",
                  quality: "ok",
                  feedback:
                    "Fixed costs do increase risk, but rejecting them in principle ignores the scenario in which growth continues. At 25 000 orders a month the warehouse would save a lot. The decision should rest on numbers and confidence in volume, not a rule of thumb.",
                },
                {
                  text: "Ask the partner for a discount first, then decide.",
                  quality: "ok",
                  feedback:
                    "Negotiating is sensible and may change the maths, but it does not answer the underlying structural question. You still need to understand break-even and seasonality to know what a good deal looks like.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Fixed costs stay constant with volume in the short term; variable costs move with each unit sold.",
                "Contribution per unit = price − variable cost; break-even volume = fixed costs ÷ contribution per unit.",
                "High fixed, low variable costs create operating leverage: big profits above break-even, big losses below it.",
                "The right cost structure depends on how confident and stable your volumes are.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "A sales rep at Swift Couriers signs a large client in a city where Swift has no depot. Which canvas blocks are most directly affected beyond customer segments?",
          options: [
            "Only revenue streams",
            "Only channels",
            "Key resources, key activities and cost structure",
            "Customer relationships only",
          ],
          correctIndex: 2,
          explanation:
            "Serving a new area requires resources (vehicles, depot, drivers), activities (routing and sorting there) and costs. The canvas reminds you that a sales decision on the right-hand side has consequences on the left-hand side.",
        },
        {
          id: "m2q2",
          prompt: "Tshwane Print Studio charges R150 per job. Its variable cost is R60 per job and fixed costs are R180 000 per month. How many jobs per month does it need to break even?",
          options: ["2 000", "1 200", "3 000", "1 500"],
          correctIndex: 0,
          explanation:
            "Contribution per job is R150 − R60 = R90. Break-even volume = fixed costs ÷ contribution = R180 000 ÷ R90 = 2 000 jobs. The option of 1 200 comes from dividing by the full price (R150), a common error that ignores variable costs.",
        },
        {
          id: "m2q3",
          prompt: "Meridian Advisory switches from hourly billing to fixed project fees. What is the main shift this creates?",
          options: [
            "Revenue becomes less predictable for clients",
            "The firm no longer needs to estimate hours",
            "The firm captures more value on every project automatically",
            "The risk of overruns moves from the client to the firm, and efficiency becomes more rewarding",
          ],
          correctIndex: 3,
          explanation:
            "With fixed fees, the client knows the price, and the firm absorbs any overrun. Estimation becomes more important, not less. The upside is that efficient delivery now increases the firm's margin, whereas hourly billing rewarded time spent.",
        },
        {
          id: "m2q4",
          prompt: "Business X has high fixed costs and low variable costs. Business Y has low fixed costs and high variable costs. Demand suddenly falls 30%. What is most likely?",
          options: [
            "Both see the same percentage fall in profit",
            "Business X's profit falls much more sharply than Business Y's",
            "Business Y's profit falls more, because its costs are higher per unit",
            "Neither is affected, because costs adjust automatically",
          ],
          correctIndex: 1,
          explanation:
            "Business X has high operating leverage. When volume falls, its fixed costs stay the same while each lost unit removes a large contribution. Business Y loses less contribution per unit and has less fixed cost to cover, so its profit is more resilient.",
        },
      ],
    },
    // ───────────────────────── MODULE 3 ─────────────────────────
    {
      id: "m3-models-in-the-wild",
      title: "Business Model Patterns in the Wild",
      summary:
        "Most business models are variations on a handful of recurring patterns. This module helps you recognise them, understand the economics each brings, and see why companies with the same revenue can look nothing alike underneath.",
      lessons: [
        {
          id: "m3-common-patterns",
          title: "Recognising common patterns",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `You do not need to invent a vocabulary for every business you meet. Most organisations use one or more of a few well-known **patterns**. Recognising them gives you a shortcut to the likely economics, risks and priorities.`,
            },
            {
              type: "framework",
              title: "Six recurring business model patterns",
              steps: [
                {
                  name: "Product maker",
                  description:
                    "Designs and produces physical goods, then sells them through channels. Profit depends on production cost, pricing power and inventory management. Example: a Gqeberha auto-parts manufacturer supplying assembly plants.",
                },
                {
                  name: "Service provider",
                  description:
                    "Sells expertise or labour, often by time or by project. Growth usually requires hiring, so people utilisation is the critical number. Example: an engineering consultancy, a cleaning company, a law firm.",
                },
                {
                  name: "Platform or marketplace",
                  description:
                    "Connects two or more groups (buyers and sellers, drivers and riders) and takes a fee. It must attract both sides; once it does, each side attracts more of the other (network effects).",
                },
                {
                  name: "Razor and blades",
                  description:
                    "Sells a base product cheaply or at cost, then earns on consumables or refills. Examples: coffee capsule machines, printers and ink, some medical devices with disposables.",
                },
                {
                  name: "Subscription or membership",
                  description:
                    "Recurring access to a product, service or community. Success hinges on keeping members longer than it took to win them. Examples: streaming, gyms, software, medical schemes.",
                },
                {
                  name: "Franchise",
                  description:
                    "The brand owner licenses its format to independent operators for upfront fees and ongoing royalties. The franchisor grows with others' capital but depends on consistent standards.",
                },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Most organisations are hybrids",
              md: `A bank is part service provider (advice), part subscription (monthly account fees), part usage (transaction fees) and part spread business (earning more on loans than it pays on deposits). A large retailer may run stores (product reseller), a loyalty programme (data and partnerships) and a franchise arm in other countries. Identify the **dominant** pattern first, because that is usually where the profit and the risk sit.`,
            },
            {
              type: "text",
              md: `Each pattern carries its own **critical metric**, the one number that tells you whether the model is healthy:

| Pattern | Critical metric | Why |
|---|---|---|
| Product maker | Gross margin and inventory turns | Shows pricing power and how long cash is tied up in stock |
| Service provider | Utilisation (billable hours ÷ available hours) | Unused staff time is pure cost |
| Marketplace | Transaction volume and take rate | Revenue is a cut of activity between others |
| Razor and blades | Consumable attach rate | The profit is in the refills, not the device |
| Subscription | Churn and customer lifetime value | Losing members silently drains the base |
| Franchise | Franchisee profitability | Unprofitable franchisees eventually close or stop paying royalties |

Notice the last row. A franchisor that focuses only on its own royalty income, while franchisees struggle, is undermining its model. Patterns reveal these dependencies.`,
            },
            {
              type: "scenario",
              title: "The cheap machine",
              situation: `You are commercial manager at PureFlow, a fictional company selling water purifiers to offices across Southern Africa. You currently sell units for R6 500 with optional filter replacements at R480 every six months. Only 35% of customers buy replacement filters from you; the rest buy cheaper generic filters or none at all. Marketing proposes dropping the unit price to R2 500 to "win the market".`,
              question: "What should you raise before agreeing?",
              options: [
                {
                  text: "Agree; a lower price will drive volume, and volume always improves profit.",
                  quality: "poor",
                  feedback:
                    "Volume improves profit only if each unit contributes. At R2 500 the unit may be sold at or below cost. That works in a razor-and-blades model only if customers reliably buy the refills, and right now 65% do not.",
                },
                {
                  text: "Point out that a razor-and-blades approach only works if filter attach rates rise sharply, and propose ways to secure them, such as service contracts that bundle filters.",
                  quality: "best",
                  feedback:
                    "You have identified the pattern and its critical metric. A bundled subscription (for example R2 500 upfront plus R95 a month including filters and servicing) can lock in the recurring revenue the pattern depends on. Without that, a price cut simply gives away margin.",
                },
                {
                  text: "Reject the idea and focus on promoting the premium brand at R6 500.",
                  quality: "ok",
                  feedback:
                    "This protects unit margin, but ignores that the market may be shifting and that recurring filter revenue is under-exploited. There may be a better model available, and your current one leaves 65% of the follow-on revenue to others.",
                },
                {
                  text: "Ask for a market survey on price sensitivity first.",
                  quality: "ok",
                  feedback:
                    "Understanding price sensitivity is useful, but it misses the bigger structural point: the profitability of a cheap unit depends on what happens after the sale. Even perfect survey data would not answer the attach-rate question.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Most businesses are built from a handful of recurring patterns, often combined.",
                "Each pattern has a critical metric: utilisation, churn, attach rate, take rate, inventory turns.",
                "Identify the dominant pattern first, because that is where most profit and risk sit.",
                "Moving to a new pattern (like razor and blades) only works if you secure its critical metric.",
              ],
            },
          ],
        },
        {
          id: "m3-same-revenue-different-economics",
          title: "Same revenue, different economics",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Revenue is the number people quote first, yet on its own it tells you surprisingly little. Two organisations with identical revenue can differ enormously in **profit, cash needs and what it takes to grow**. The model explains why.

Consider three fictional South African companies, each with **R10 million in annual revenue**.`,
            },
            {
              type: "table",
              caption: "Three businesses, each with R10 million revenue",
              headers: ["", "Mzansi Furniture Makers", "BrightPath Tutors", "Stokvel Market (online marketplace)"],
              rows: [
                ["Pattern", "Product maker", "Service provider", "Marketplace"],
                ["How revenue is earned", "Sells furniture to retailers", "Charges R350 per tutoring hour", "Takes 12.5% of R80 million in sales between buyers and sellers"],
                ["Gross margin", "35%", "45%", "80%"],
                ["Gross profit", "R3.5 million", "R4.5 million", "R8 million"],
                ["When cash arrives", "60 days after delivery to retailers", "Upfront for monthly packages", "At the moment of each sale"],
                ["Cash tied up", "Timber, fabric and finished stock", "Very little", "Very little, but heavy upfront tech and marketing"],
                ["To double revenue they need", "More machines, materials and working capital", "Twice as many tutors", "More buyers and sellers; little extra cost per sale"],
              ],
            },
            {
              type: "text",
              md: `Three observations:

**1. Gross margin varies with the model.** The marketplace keeps 80 cents of every rand of revenue after direct costs, because it does not buy stock or employ the sellers. The furniture maker keeps 35 cents, because it pays for materials and factory labour. Comparing their margins without understanding the model would be meaningless.

**2. Cash timing can matter more than margin.** Mzansi Furniture pays its suppliers and staff long before retailers pay it. If it grows fast, it needs more cash to fund stock and debtors, even while it is profitable. Fast growth can push a profitable product business into a cash crisis. BrightPath, by contrast, collects upfront.

**3. Scalability differs.** BrightPath grows roughly in a straight line with headcount. The marketplace can serve twice the transactions with modest extra cost, which is why investors value marketplaces so highly once they reach scale. But it first has to solve the hard problem of attracting buyers and sellers at the same time, which often means years of losses.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Gross versus net, revenue versus value",
              md: `Marketplace businesses sometimes announce the total value of transactions on their platform (R80 million here). That is not their revenue; their revenue is the 12.5% they keep. When comparing companies, always check which number is being quoted. You will meet these terms again in the Reading the Numbers course.`,
            },
            {
              type: "scenario",
              title: "Choosing an acquisition",
              situation: `Your company, a diversified investment group, has R25 million to invest and is considering buying either Mzansi Furniture Makers or BrightPath Tutors. Both are profitable. The board wants a business that can grow quickly over five years without needing large additional injections of cash.`,
              question: "What is the most insightful point to make in your briefing note?",
              options: [
                {
                  text: "BrightPath has a higher gross margin (45% vs 35%), so it is the better buy.",
                  quality: "ok",
                  feedback:
                    "The margin is relevant, but it is not the board's question. The board cares about growth without big cash injections. BrightPath does collect upfront, which helps, but it can only grow by recruiting and keeping tutors, which may limit speed. Margin alone does not settle it.",
                },
                {
                  text: "Mzansi Furniture's growth would need significant working capital for stock and 60-day debtors, while BrightPath's growth is constrained by hiring rather than cash. Frame the choice around which constraint the group is better placed to manage.",
                  quality: "best",
                  feedback:
                    "This connects each model's economics to the board's actual objective. It shows that both businesses have a growth constraint, just different ones (cash versus people), and invites a decision about which the group can handle better.",
                },
                {
                  text: "Both have R10 million revenue, so they are roughly equally valuable.",
                  quality: "poor",
                  feedback:
                    "Equal revenue says little about value. Profit, cash needs and growth potential differ substantially between the two models, as the table shows.",
                },
                {
                  text: "Recommend neither and suggest a marketplace business instead because they scale better.",
                  quality: "poor",
                  feedback:
                    "Marketplaces scale well once established, but building one often needs years of losses and heavy marketing to attract both sides. That conflicts directly with the board's wish to avoid large cash injections.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bmf-m3-growth-constraint",
              prompt:
                "If your organisation had to double revenue in three years, what would constrain it most: cash, people, capacity, customers, or something else? How does your answer link to its business model pattern?",
            },
            {
              type: "takeaways",
              items: [
                "Revenue alone says little; profit, cash timing and scalability depend on the model.",
                "Gross margins differ by pattern, so compare margins only between similar models.",
                "Fast growth in a product business can create a cash squeeze even when it is profitable.",
                "Every model has a growth constraint; knowing which one helps you judge plans and investments.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "A company sells coffee machines at close to cost and earns most of its profit on capsules. Which metric matters most to its model?",
          options: ["Number of machines sold", "Machine gross margin", "Website traffic", "The share of machine owners who keep buying its capsules"],
          correctIndex: 3,
          explanation:
            "In a razor-and-blades model, the device is a way to create a stream of consumable purchases. If owners buy generic capsules instead, the company has sold cheap machines and earned little. Attach rate is the critical metric.",
        },
        {
          id: "m3q2",
          prompt: "An online marketplace reports R80 million in transactions and takes 12.5% commission. What is its revenue?",
          options: ["R80 million", "R10 million", "R70 million", "R12.5 million"],
          correctIndex: 1,
          explanation:
            "Revenue is the share the marketplace keeps: 12.5% × R80 million = R10 million. The R80 million is the value of transactions between buyers and sellers (often called gross merchandise value), most of which belongs to the sellers.",
        },
        {
          id: "m3q3",
          prompt: "Why might a fast-growing, profitable furniture manufacturer run short of cash?",
          options: [
            "Profitable businesses never run short of cash",
            "Its gross margin is too high",
            "It pays for materials and labour well before retailers pay it, so growth ties up more cash in stock and debtors",
            "Furniture is a declining industry",
          ],
          correctIndex: 2,
          explanation:
            "Profit and cash are different. When costs are paid upfront and customers pay 60 days later, every extra rand of sales requires cash to fund the gap. The faster it grows, the bigger the gap. This is why working capital matters so much in product businesses.",
        },
        {
          id: "m3q4",
          prompt: "A franchisor's royalty income is rising, but a growing number of franchisees are barely breaking even. What is the main risk?",
          options: [
            "Struggling franchisees will eventually close, stop investing or stop paying, undermining the franchisor's model",
            "There is no risk because royalty income is rising",
            "The franchisor's brand will become too popular",
            "Franchisees will open too many new stores",
          ],
          correctIndex: 0,
          explanation:
            "A franchise model depends on franchisees being profitable. Rising royalties can mask a weakening network. When franchisees struggle, standards slip, stores close and recruitment of new franchisees gets harder, all of which hit the franchisor later.",
        },
      ],
    },
    // ───────────────────────── MODULE 4 ─────────────────────────
    {
      id: "m4-model-thinking-in-your-role",
      title: "Business Model Thinking in Your Role",
      summary:
        "Understanding business models is only useful if it changes how you work. This module shows you how to connect your role to the drivers of value, and how to notice when the model itself is under pressure.",
      lessons: [
        {
          id: "m4-where-your-role-fits",
          title: "Where your role fits in the model",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Every role in an organisation exists because it supports some part of the business model. Some roles sit close to revenue (sales, account management). Others protect value (compliance, risk, IT security), enable delivery (operations, logistics, HR) or reduce cost (procurement, process improvement). Problems start when people cannot explain that link, because then their work looks like cost rather than contribution.

Being able to say **"my work affects this block of the model, which affects this number"** is one of the most practical forms of business acumen.`,
            },
            {
              type: "framework",
              title: "Mapping your role to value",
              intro: "Work through these four steps for your own role or team.",
              steps: [
                { name: "Locate", description: "Which blocks of the business model does your work touch most directly: value proposition, channels, key activities, key resources, cost structure?" },
                { name: "Link", description: "Which business number moves when your work goes well or badly: revenue, gross margin, churn, utilisation, cash collection, risk exposure?" },
                { name: "Quantify", description: "Estimate the size of that effect, even roughly. A rough rand figure is more persuasive than a precise activity count." },
                { name: "Translate", description: "Describe your priorities and requests in those terms when you speak to decision-makers." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "An HR team reframes its work",
              md: `At **Kestrel Logistics**, a fictional freight company in Durban, the HR team wanted budget for a driver onboarding programme. Their first proposal talked about "improved engagement". It was deferred.

They redid it using the model. Drivers are a key resource; driver turnover was 38% a year. Each replacement cost about R28 000 in recruitment, training and lost productivity, and new drivers had twice as many incidents in their first three months. With 400 drivers, turnover was costing roughly **R4.3 million a year** (152 leavers × R28 000) before counting incidents. A programme costing R900 000 that cut turnover by a quarter would save about R1 million a year. It was approved within a month.`,
            },
            {
              type: "text",
              md: `Notice what changed. The programme itself did not change. What changed was that HR connected it to a key resource, a measurable driver (turnover), a rand impact and the customer promise (reliable delivery). That is business model thinking applied to a support function.

The same approach works anywhere:

- **IT** reducing system downtime protects the channel through which customers buy.
- **Procurement** renegotiating packaging affects variable cost and therefore contribution per unit.
- **Customer service** reducing response times can lower churn in a subscription model.
- **Finance** shortening the time it takes to invoice brings cash in sooner.`,
            },
            {
              type: "scenario",
              title: "Defending the budget",
              situation: `You lead a five-person data team at Masakhane Bank's small business division. Finance wants to cut your budget by 30%, calling it "overhead". Your team builds the credit-scoring models used to approve small business loans. Last year you improved the model, and default rates on new loans fell from 6.1% to 4.8% on a loan book of about R900 million.`,
              question: "How should you make your case?",
              options: [
                {
                  text: "Explain the technical improvements and how many models you shipped last year.",
                  quality: "poor",
                  feedback:
                    "Activity counts do not speak to finance's concern. Without a link to the bank's model and a rand value, your work will still look like overhead.",
                },
                {
                  text: "Show that the lower default rate avoided roughly R11.7 million in losses (1.3 percentage points × R900 million) and explain that credit risk assessment is a key activity of the lending model.",
                  quality: "best",
                  feedback:
                    "This locates your team in the model (risk assessment is central to lending), links it to a number (default rate), quantifies it, and translates it into terms finance uses. The avoided losses are many times the team's cost. You might also note any trade-off, such as whether stricter scoring declined good customers.",
                },
                {
                  text: "Agree to the cut to show you are a team player, and then try to restore the budget next year.",
                  quality: "poor",
                  feedback:
                    "Accepting a cut that may weaken a core risk activity is not good stewardship. It could increase defaults by far more than the saving. Being commercially minded means making the case, not just complying.",
                },
                {
                  text: "Ask your manager to argue the case on your behalf.",
                  quality: "ok",
                  feedback:
                    "Involving your manager is sensible, but you are best placed to supply the evidence. Give them the quantified case to carry, rather than handing over the problem.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bmf-m4-role-mapping",
              prompt:
                "Apply the Locate–Link–Quantify–Translate steps to your own role. Write one sentence you could use to explain your value to a senior leader, including a rough rand figure.",
            },
            {
              type: "takeaways",
              items: [
                "Every role supports some part of the business model, whether revenue, delivery, cost or protection of value.",
                "Locate your work in the model, link it to a business number, quantify it and translate it.",
                "Support functions are seen as contributors, not just costs, when they make this link explicit.",
                "A rough rand estimate is usually more persuasive than a precise list of activities.",
              ],
            },
          ],
        },
        {
          id: "m4-models-under-pressure",
          title: "Spotting a model under pressure",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Business models do not last forever. Customer needs shift, technology lowers barriers, regulations change and competitors find cheaper ways to deliver the same value. The organisations that adapt are rarely the ones caught by surprise; they are the ones where people across the business noticed the early signals and said something.

You are often closer to those signals than senior leadership. Front-line staff hear customer complaints first. Operations teams see costs creep up. Sales teams notice when a new competitor appears in every deal.`,
            },
            {
              type: "framework",
              title: "Five early warning signs",
              steps: [
                { name: "Customers achieve the job another way", description: "Customers still have the need, but increasingly meet it through a different kind of solution, such as mobile apps replacing branch visits, or solar replacing grid reliance." },
                { name: "Margins erode despite stable volumes", description: "You sell as much as before but keep less, because of discounting, rising input costs or more expensive customer acquisition." },
                { name: "A new competitor has a different cost structure", description: "Not just a cheaper price, but a fundamentally different model, such as no branches, no inventory or no salespeople." },
                { name: "Your key resource becomes less scarce", description: "What made you hard to copy (a licence, a location, specialist knowledge, data) becomes easier for others to obtain." },
                { name: "Retention weakens among your best customers", description: "Your most valuable customers start to leave, or to spread their spending across several providers." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Imbali Insurance: the slow squeeze",
              md: `**Imbali Insurance**, a fictional short-term insurer, built its model on a network of 85 branches and brokers. Its key resource was local relationships. Over five years, several signals appeared: younger customers bought cover online in minutes; a digital-only competitor priced car insurance 15% lower because it had no branches; and Imbali's customer acquisition cost through brokers rose by a third. Volumes held steady for a while, which made the problem easy to dismiss. Margins did not.`,
            },
            {
              type: "text",
              md: `When you spot a signal, the useful response is neither panic nor dismissal. It is to **test the assumption** the model depends on. Every model rests on a few beliefs: customers value face-to-face advice; our scale gives us the lowest cost; regulation keeps new entrants out. Ask:

1. **Which assumption does this signal challenge?**
2. **What evidence would show it is genuinely changing, rather than a blip?**
3. **What small, affordable experiment could we run to learn more?**
4. **Who needs to hear this, and in what terms?**

Imbali's leadership, for example, could test the assumption "our customers value branch advice" by launching a simple online product for one segment and measuring take-up and claims experience, rather than either closing branches or ignoring the trend.`,
            },
            {
              type: "scenario",
              title: "The signal from the front line",
              situation: `You are a regional sales manager at Imbali Insurance. Over the past six months, your team has lost 14 renewals to the digital competitor, mostly customers under 35. Your national head says the numbers are "within normal fluctuation" and that branch relationships remain Imbali's advantage. You have a quarterly review with the executive team next week.`,
              question: "What is the most constructive way to raise this?",
              options: [
                {
                  text: "Present the 14 lost renewals as proof the branch model is finished and recommend a digital pivot.",
                  quality: "poor",
                  feedback:
                    "Fourteen renewals in one region is a signal, not proof. Overstating it invites dismissal and damages your credibility. Leaders respond better to well-framed evidence with a proposed test.",
                },
                {
                  text: "Stay quiet; your national head has already given a view.",
                  quality: "poor",
                  feedback:
                    "Front-line signals are exactly what leadership needs and often lacks. Staying silent protects short-term harmony at the expense of the organisation's ability to adapt.",
                },
                {
                  text: "Frame it as a possible challenge to one assumption (that young customers value branch advice), show the pattern by age, ask other regions if they see the same, and suggest a small online pilot for one segment.",
                  quality: "best",
                  feedback:
                    "This names the assumption, adds evidence from beyond your region, and proposes a low-cost way to learn. It respects your national head's view while putting the signal on the table in a form executives can act on.",
                },
                {
                  text: "Ask for a bigger discount budget to win back customers under 35.",
                  quality: "ok",
                  feedback:
                    "This might recover some renewals, but it treats a possible model problem as a pricing problem. If the competitor's advantage is a lower cost structure, matching its price erodes your margin without fixing the cause.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bmf-m4-assumption-test",
              prompt:
                "Write down one core assumption your organisation's business model depends on. What signal would tell you it is changing, and who would you tell?",
            },
            {
              type: "takeaways",
              items: [
                "Business models come under pressure from changing customer behaviour, technology, regulation and new competitors.",
                "Watch for five signals: new ways to do the job, eroding margins, competitors with different cost structures, key resources becoming less scarce, and weakening retention among best customers.",
                "Respond by identifying the assumption at risk and proposing a small test, not by panicking or dismissing.",
                "People closest to customers and operations often see the signals first, so raising them well is a valuable skill.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "Kestrel Logistics has 400 drivers, 38% annual turnover and a replacement cost of R28 000 per driver. What is the approximate annual cost of turnover?",
          options: ["About R4.3 million", "About R11.2 million", "About R1.1 million", "About R10.6 million"],
          correctIndex: 0,
          explanation:
            "38% of 400 drivers is 152 leavers. 152 × R28 000 = R4 256 000, or about R4.3 million. R11.2 million would result from multiplying all 400 drivers by R28 000, which ignores that only some leave.",
        },
        {
          id: "m4q2",
          prompt: "Which is the strongest way for an IT team to justify investment in system reliability at an online retailer?",
          options: [
            "We will reduce the number of open tickets by 40%",
            "Modern infrastructure is best practice",
            "Each hour of checkout downtime costs about R180 000 in lost sales, and we had 22 hours last year",
            "Our team is overstretched",
          ],
          correctIndex: 2,
          explanation:
            "This links IT's work to a block of the model (the online channel), a business number (lost sales) and a rand estimate (about R4 million a year). The other options describe activities or needs rather than value to the business.",
        },
        {
          id: "m4q3",
          prompt: "A digital-only insurer prices 15% below you because it has no branches. Which warning sign does this most directly represent?",
          options: [
            "Retention weakening among your best customers",
            "A new competitor with a fundamentally different cost structure",
            "A key resource becoming less scarce",
            "Margins eroding despite stable volumes",
          ],
          correctIndex: 1,
          explanation:
            "The competitor's advantage comes from a different model (no branch network), not just a promotional discount. That is harder to respond to, because matching the price without changing your cost structure squeezes your margin.",
        },
        {
          id: "m4q4",
          prompt: "You notice a pattern that may challenge one of your organisation's core assumptions. What is the best next step?",
          options: [
            "Wait until the evidence is conclusive before mentioning it",
            "Recommend an immediate change of strategy",
            "Raise it only with your direct team",
            "Name the assumption, gather evidence from beyond your own area, and propose a small test",
          ],
          correctIndex: 3,
          explanation:
            "Waiting for conclusive evidence often means waiting until it is too late; recommending an immediate overhaul overreacts. Framing the signal around a specific assumption, widening the evidence and proposing a cheap test gives decision-makers something constructive to act on.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "A meal-kit company has excellent recipes and loyal customers, but loses money on every box because refrigerated delivery is so expensive. Using the Create–Deliver–Capture lens, where is the core problem?",
        options: [
          "Creating value: the recipes need to improve",
          "Delivering and capturing value: delivery costs exceed what the price captures",
          "The customer segment is wrong",
          "There is no problem as long as customers are loyal",
        ],
        correctIndex: 1,
        explanation:
          "Customers value the product, so creation works. The issue is that delivery is too expensive relative to the price captured. Solutions might include denser delivery routes, collection points, a higher price, or larger boxes, all of which address delivery and capture rather than recipes.",
      },
      {
        id: "fq2",
        prompt: "A clinic charges R550 per consultation. Variable costs (consumables, card fees, sessional doctor fee) are R330 per consultation. Monthly fixed costs are R154 000. How many consultations per month does it need to break even?",
        options: ["280", "467", "1 000", "700"],
        correctIndex: 3,
        explanation:
          "Contribution per consultation = R550 − R330 = R220. Break-even = R154 000 ÷ R220 = 700 consultations. Dividing by the full price (R550) gives 280, which ignores variable costs; dividing by the variable cost gives about 467, which has no meaning.",
      },
      {
        id: "fq3",
        prompt: "Which statement about a subscription software company is most accurate?",
        options: [
          "Its main risk is customers cancelling, so retention and the cost of winning each customer are critical",
          "Its revenue is unpredictable by nature",
          "It does not need to keep improving the product once customers have signed up",
          "It is always more profitable than a transaction business",
        ],
        correctIndex: 0,
        explanation:
          "Subscriptions provide predictable revenue only while customers stay. Churn quietly erodes the base, and if the cost to acquire each customer exceeds what they pay over their lifetime, growth destroys value. That is why retention and acquisition cost are the critical numbers.",
      },
      {
        id: "fq4",
        prompt: "A bakery chain plans to buy its own delivery vans instead of paying a courier per delivery. What happens to its cost structure?",
        options: [
          "Both fixed and variable costs rise",
          "Nothing changes; delivery is delivery",
          "Fixed costs rise and variable costs per delivery fall, increasing operating leverage",
          "Variable costs rise and fixed costs fall",
        ],
        correctIndex: 2,
        explanation:
          "Owning vans adds fixed costs (finance, insurance, drivers' salaries) while reducing the cost per delivery. That increases operating leverage: profitable at high, steady volumes, riskier if volumes fall.",
      },
      {
        id: "fq5",
        prompt: "A business-to-business software firm switches from annual licences paid upfront to monthly billing. Total revenue per customer stays the same. What is the most immediate effect?",
        options: [
          "Customers will definitely stay longer",
          "Cash arrives more slowly, so the firm may need more working capital, while the barrier to signing up falls",
          "Profit margins rise",
          "Revenue becomes less predictable in the long term",
        ],
        correctIndex: 1,
        explanation:
          "Annual upfront billing gives cash before the service is delivered. Monthly billing spreads it out, so the firm loses that cash advantage. On the positive side, a smaller monthly commitment can make it easier for customers to start. Margins and long-term predictability are not automatically affected.",
      },
      {
        id: "fq6",
        prompt: "Two companies each report R50 million in revenue. Company A is a construction contractor; Company B is an online marketplace for building materials. Which conclusion is most reasonable?",
        options: [
          "They are probably worth about the same",
          "Company A will have the higher gross margin",
          "Revenue alone does not tell you much; margins, cash needs and scalability are likely to differ greatly",
          "Company B is certainly more profitable today",
        ],
        correctIndex: 2,
        explanation:
          "A contractor carries materials and labour costs, so gross margins are typically lower and cash is tied up in projects. A marketplace usually has higher gross margins and scales more easily, but may be loss-making while it builds both sides. Revenue alone cannot settle value or profitability.",
      },
      {
        id: "fq7",
        prompt: "A printer manufacturer cuts printer prices by 40%, but most customers buy third-party ink. What is the most likely outcome?",
        options: [
          "Higher profit, because more printers are sold",
          "Higher ink sales automatically",
          "No change in profit",
          "Lower profit, because the model depends on ink revenue that the company is not capturing",
        ],
        correctIndex: 3,
        explanation:
          "In a razor-and-blades model, the cheap device is only worthwhile if customers buy the consumables. With low attach rates, the price cut simply sacrifices printer margin. The company should secure ink revenue (for example through subscriptions or warranties tied to genuine cartridges) before cutting the device price.",
      },
      {
        id: "fq8",
        prompt: "You manage procurement at a juice manufacturer selling 2 million bottles a year. You negotiate a bottle price R0.40 lower. Which is the best way to describe your impact to the executive team?",
        options: [
          "Reduced variable cost per unit by R0.40, adding about R800 000 a year to contribution at current volumes",
          "Completed a successful supplier negotiation",
          "Saved 8% on bottle costs",
          "Improved supplier relations",
        ],
        correctIndex: 0,
        explanation:
          "R0.40 × 2 million bottles = R800 000 a year of extra contribution. This links your work to the cost structure and a rand figure. A percentage on its own is less meaningful because it does not show scale, and the other options describe activity, not impact.",
      },
      {
        id: "fq9",
        prompt: "A consulting firm's utilisation (billable hours ÷ available hours) drops from 75% to 62% while headcount stays the same. Why is this a concern?",
        options: [
          "It is not a concern if staff are happy",
          "It only affects the HR department",
          "Salaries are largely fixed, so fewer billable hours means less revenue to cover the same cost",
          "Lower utilisation always means higher quality work",
        ],
        correctIndex: 2,
        explanation:
          "In a service model, people are the main cost and largely fixed in the short term. Utilisation is the critical metric because unbilled hours are cost without revenue. A 13-point drop can wipe out much of a firm's profit.",
      },
      {
        id: "fq10",
        prompt: "A regional pharmacy group's best customers, chronic medication patients, are increasingly splitting their purchases with an online pharmacy that delivers. Volumes are still stable overall. What is the best interpretation?",
        options: [
          "Nothing to worry about while volumes are stable",
          "An early warning sign: weakening loyalty among the most valuable customers, which may signal a challenge to the model's assumptions",
          "A temporary trend that will reverse",
          "A pricing problem that a discount will fix",
        ],
        correctIndex: 1,
        explanation:
          "Stable total volume can hide a shift among the most valuable customers. Chronic patients are high-value and predictable, so any drift matters. It challenges the assumption that convenience means proximity to a physical store, and deserves investigation and a test, such as a delivery service for chronic scripts.",
      },
      {
        id: "fq11",
        prompt: "A large client asks a small software firm to build a feature only it needs, threatening to leave otherwise. What is the most business-model-aware response?",
        options: [
          "Build it immediately to protect revenue",
          "Decline immediately because it does not fit the roadmap",
          "Offer a permanent discount instead",
          "Understand the job behind the request, check demand across the customer base, and look for options (such as integrations) that meet the need without distorting the proposition",
        ],
        correctIndex: 3,
        explanation:
          "This balances the value of the client against the firm's focus. Building custom features for one client can pull the whole model away from its target segment, while declining without exploring the underlying job may lose a client needlessly. Discounts address neither issue.",
      },
      {
        id: "fq12",
        prompt: "An online retailer ships 18 000 orders a month through a partner at R38 per order. Running its own warehouse would cost R420 000 a month in fixed costs plus R12 per order. Ignoring seasonality, what is the monthly saving at 18 000 orders?",
        options: ["R48 000", "R468 000", "R264 000", "No saving; it would cost more"],
        correctIndex: 0,
        explanation:
          "Partner cost: 18 000 × R38 = R684 000. Own warehouse: R420 000 + (18 000 × R12) = R420 000 + R216 000 = R636 000. Saving = R48 000. Equivalently, the R26 saving per order × 18 000 = R468 000, minus R420 000 fixed = R48 000. A thin margin like this means seasonality and volume risk would decide the case.",
      },
    ],
  },
};

export default course;
