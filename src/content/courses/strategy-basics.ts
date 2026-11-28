import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "strategy-basics",
  description: `"Strategy" is one of the most used and least understood words in business. Ask ten managers what their organisation's strategy is and you will hear a vision statement, a revenue target, a list of projects or a shrug. Yet strategy is not mysterious. It is a set of clear choices about **where to compete, how to win there, and what not to do**, and every professional who understands those choices makes better decisions in their own role.

This course gives you a practical, jargon-free grounding in how strategy works. You will learn to read a competitive environment using tools such as Porter's Five Forces and PESTLE, understand where competitive advantage really comes from and why some advantages last while others are copied in months, evaluate where to play and how to grow using scoring matrices and expected value, and turn a strategy into priorities that a team can act on. Every concept is taught through worked examples from South African and international businesses (retailers, couriers, software firms, hotels, gyms and manufacturers) and interactive scenarios where you make the call and see the reasoning.

By the end, you will be able to explain your organisation's strategy in plain words, spot the difference between a real strategy and a wish list, contribute sharper thinking to planning sessions, and make day-to-day choices in your team that pull in the same direction as the business.`,
  outcomes: [
    "Distinguish a real strategy (clear choices and trade-offs) from goals, plans and wish lists",
    "Analyse an industry's attractiveness using the five competitive forces and PESTLE",
    "Explain the main sources of competitive advantage and test whether an advantage will last",
    "Evaluate where-to-play options with a weighted scoring matrix and growth options with expected value",
    "Use SWOT properly, turning it into concrete strategic options rather than a list",
    "Translate a strategy into a small set of priorities, measures and resource choices",
    "Apply strategic thinking to decisions in your own team and recognise when a strategy needs to change",
  ],
  audience: [
    "Managers and team leaders who are asked to contribute to planning or to \"align with strategy\"",
    "Specialists (in finance, marketing, operations, HR or IT) preparing for broader leadership roles",
    "Founders and small business owners who want a structured way to think about competition and growth",
    "Anyone who has sat in a strategy session and wanted to understand what was really being decided",
  ],
  modules: [
    {
      id: "what-strategy-is",
      title: "What Strategy Really Is",
      summary: "Strategy is a set of choices, not a set of hopes. Learn the difference between strategy, goals and operational improvement, the cascade of choices every strategy contains, and how to tell good strategy from bad.",
      lessons: [
        {
          id: "strategy-is-choice",
          title: "Strategy is choice",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Many documents labelled "strategy" contain no strategy at all. They contain **goals** ("grow revenue 15%"), **aspirations** ("be the customer's first choice"), or **lists of projects** ("launch app, upgrade ERP, open two branches"). None of these tells you what the organisation will do differently from its competitors, or what it has decided *not* to do.

A useful working definition: **strategy is an integrated set of choices that positions an organisation to win in a chosen area.** Three choices sit at its core:

1. **Where to play:** which customers, markets, products and channels you will focus on.
2. **How to win:** why those customers will choose you over the alternatives.
3. **What not to do:** the opportunities you will deliberately pass up so that you can do the first two well.

If a statement doesn't constrain anyone's choices, it isn't strategy.`,
            },
            {
              type: "table",
              caption: "Strategy or not?",
              headers: ["Statement", "Strategy?", "Why"],
              rows: [
                ["\"We will grow revenue to R500 million by 2028.\"", "No", "A goal. It says what you want, not how you'll get it or what you'll give up."],
                ["\"We aim to be the best bank in Africa.\"", "No", "An aspiration. Everyone could say it; it rules nothing out."],
                ["\"We will serve owner-managed businesses with 5 to 50 staff in Gauteng and the Western Cape, winning through a dedicated relationship banker for every client. We won't serve large corporates or compete on price for retail accounts.\"", "Yes", "Clear where to play, how to win and what not to do. Choices that a competitor could reasonably make differently."],
                ["\"We will cut processing costs by 10% through automation.\"", "Not on its own", "Operational improvement. Valuable, but competitors can do the same, so it rarely creates lasting advantage."],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Operational effectiveness is not strategy",
              md: "Doing the same things better than rivals (faster, cheaper, with fewer errors) matters, and every business needs it. But best practices spread quickly, so improvements tend to be copied and competed away. Strategy is about doing *different* things, or doing things differently, in a way that is hard to imitate.",
            },
            {
              type: "text",
              md: `### The test of a real choice

A simple way to check whether something is a genuine strategic choice: **would a sensible competitor choose the opposite?** "We will deliver excellent service" fails the test, since no-one chooses poor service. "We will offer a narrow range at the lowest price, with minimal service" passes, because a sensible competitor might choose a wide range with expert advice at premium prices. Both can succeed; they simply can't be the same business.`,
            },
            {
              type: "scenario",
              title: "The strategy offsite slide",
              situation: `You've just joined **Kloof Outdoor Gear**, a Durban-based retailer of hiking and camping equipment with six stores and a growing online shop. At your first leadership offsite, the CEO presents "Our Strategy 2027" as a single slide listing twelve priorities: grow online sales, open three stores, launch a private label, improve customer service, enter corporate team-building, reduce stock losses, expand into fishing gear, and five more.

The CEO asks for reactions. Others nod; it looks comprehensive.`,
              question: "What is the most useful contribution you could make?",
              options: [
                {
                  text: "Praise the slide's ambition and offer to lead one of the twelve priorities.",
                  quality: "poor",
                  feedback: "Supportive, but it adds nothing. Twelve unranked priorities across stores, online, new categories and new markets means Kloof will spread money and management attention thinly across all of them. Nobody can use that slide to decide what to do on Monday.",
                },
                {
                  text: "Ask: \"If we could only do three of these well, which three would make customers choose us over the competition? And what would we stop or delay to fund them?\"",
                  quality: "best",
                  feedback: "This turns a list into a strategy conversation. It forces a discussion about how Kloof wins and what it gives up. You haven't dismissed anyone's idea; you've asked the question that makes the list usable. Asking it respectfully, early, is how newcomers add real value in strategy discussions.",
                },
                {
                  text: "Suggest adding a thirteenth priority on sustainability, since customers care increasingly about it.",
                  quality: "poor",
                  feedback: "It may be a good idea, but adding to an already overloaded list makes the core problem worse. The issue isn't a missing priority; it's the absence of choice.",
                },
                {
                  text: "Recommend the team rank the priorities by expected revenue and work down the list as budget allows.",
                  quality: "ok",
                  feedback: "Ranking is a step forward from an unranked list. But revenue alone ignores how each priority fits with the others and with how Kloof intends to win. Opening stores, entering fishing gear and launching corporate team-building might each add revenue while pulling the business in three directions.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Strategy is a set of choices: where to play, how to win, and what not to do.",
                "Goals, aspirations and project lists are not strategy on their own.",
                "Operational effectiveness matters but is easily copied; strategy involves doing things differently.",
                "Test a choice by asking whether a sensible competitor might choose the opposite.",
              ],
            },
          ],
        },
        {
          id: "the-cascade-of-choices",
          title: "The cascade of strategic choices",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Strategy isn't one decision. It is a set of linked decisions, each of which shapes the next. A widely used way to picture this is as a **cascade**: choices at the top constrain those below, and each level must support the one above. If the levels don't fit together, the strategy falls apart in execution.`,
            },
            {
              type: "framework",
              title: "The strategy cascade",
              intro: "Five linked questions. Work down them in order, then check back up that they fit.",
              steps: [
                { name: "What are we aiming for?", description: "The purpose and the definition of winning. Make it concrete: winning with whom, measured how?" },
                { name: "Where will we play?", description: "The customer segments, geographies, products and channels you will focus on, and those you won't." },
                { name: "How will we win there?", description: "Your value proposition and the source of your advantage: lower cost, a distinctive offer, or both in a narrow niche." },
                { name: "What capabilities must we have?", description: "The few things you must be genuinely excellent at for the \"how to win\" to work." },
                { name: "What systems and measures do we need?", description: "The processes, structures, incentives and metrics that build and sustain those capabilities." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A cascade in practice: Lekker Lodges",
              md: `Lekker Lodges is a fictional chain of 14 budget hotels along South Africa's main highways.

- **Aim:** be the first choice for road-trippers and travelling sales reps who need a clean, safe overnight stop, with occupancy above 75%.
- **Where to play:** highway towns between major cities; business and family road travellers; no city-centre hotels, no conference market.
- **How to win:** reliably clean, secure rooms with fast check-in and free parking at a price about 20% below the nearest branded competitor.
- **Capabilities:** low-cost standardised building and operations; strong safety and cleanliness routines; dynamic pricing.
- **Systems and measures:** identical room designs, self-check-in kiosks, a central housekeeping audit, a revenue-management tool, and manager bonuses linked to occupancy and cleanliness scores.`,
            },
            {
              type: "text",
              md: `Notice how each choice constrains the next. Because Lekker Lodges serves overnight road travellers, it doesn't need restaurants, spas or conference rooms, which keeps costs down, which supports its price advantage. Now imagine a new regional manager decides to add a conference centre to boost revenue. It might earn money on its own, but it pulls against the cascade: it needs different staff, different marketing and a different cost base. **Inconsistent choices are the most common way a clear strategy erodes.**

### Using the cascade in your role

You don't need to be the CEO to use the cascade. If you understand your organisation's where-to-play and how-to-win, you can ask whether your team's work builds the capabilities that matter. A team that is brilliant at something the strategy doesn't need is a cost, not an asset.`,
            },
            {
              type: "reflection",
              key: "strategy-cascade-own",
              prompt: "Try to fill in the cascade for your own organisation in one line per level. Which level was hardest to answer? What does that tell you?",
            },
            {
              type: "takeaways",
              items: [
                "A strategy is a cascade of linked choices: aim, where to play, how to win, capabilities, and systems.",
                "Each level must support the one above; inconsistency is how strategies quietly fail.",
                "Choosing what not to offer is often what makes the cost or quality advantage possible.",
                "Use the cascade to check whether your own team's work builds the capabilities the strategy needs.",
              ],
            },
          ],
        },
        {
          id: "good-and-bad-strategy",
          title: "Telling good strategy from bad",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Good strategy usually has three parts, an idea popularised by strategy scholar Richard Rumelt:

1. **A diagnosis:** an honest explanation of the challenge you face. What is really going on?
2. **A guiding policy:** an overall approach for dealing with that challenge, which rules some options in and others out.
3. **Coherent actions:** a set of steps that work together to carry out the policy.

Bad strategy skips the diagnosis, confuses goals with strategy, or lists actions that don't reinforce each other.`,
            },
            {
              type: "table",
              caption: "Signs of bad strategy",
              headers: ["Warning sign", "What it sounds like", "What's missing"],
              rows: [
                ["Fluff", "\"Leveraging synergies to deliver customer-centric excellence\"", "Plain words about what will actually change"],
                ["No diagnosis", "\"Our strategy is to grow 20% a year\"", "Why growth has been slow and what is holding it back"],
                ["Goals posing as strategy", "\"Achieve market leadership in every region\"", "How, and what will be given up to get there"],
                ["Everything is a priority", "Fifteen \"strategic pillars\"", "Focus and trade-offs"],
                ["Incoherent actions", "Cut costs and invest in premium service at the same time, in the same business", "A guiding policy that makes the actions fit together"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A good strategy in miniature",
              md: `**Siyaphila Family Clinics** (fictional) runs eight GP clinics in Gauteng. Patient numbers are flat.

- **Diagnosis:** Our clinics are full on weekday mornings and nearly empty in the afternoons. Working patients can't come in during the morning and are going to after-hours competitors. We are losing the fastest-growing segment because of our opening hours, not our quality.
- **Guiding policy:** Become the most convenient quality GP option for working adults, rather than competing on price.
- **Coherent actions:** Shift doctor rosters to cover 11:00 to 20:00 at four clinics; add online booking with guaranteed 15-minute waiting times; partner with three large nearby employers for workplace referrals; stop opening at 07:00 where morning demand is low.

Each action follows from the diagnosis and reinforces the others.`,
            },
            {
              type: "scenario",
              title: "The strategy without a diagnosis",
              situation: `You manage the regional sales team at **Vuka Agri Supplies**, which sells seed, fertiliser and equipment to farmers in the Free State and North West. Sales have fallen 8% two years in a row. The new strategy from head office is: "Grow sales by 15% through a renewed focus on customer excellence and an aggressive new incentive scheme for sales reps."

From your conversations with farmers, you believe the real issue is that larger farms now buy directly from manufacturers online, while your reps still spend most of their time on those large accounts.`,
              question: "How do you respond to the head office strategy?",
              options: [
                {
                  text: "Roll it out as instructed. Head office has a broader view, and the incentive scheme should motivate the team.",
                  quality: "ok",
                  feedback: "Loyal execution has its place, but you hold information head office may not have. Incentivising reps to push harder at large farms who are moving to direct buying could waste effort and money. You can implement it while still sharing your view, and you should.",
                },
                {
                  text: "Share your diagnosis with head office, with evidence (account-level sales trends, farmer feedback), and suggest a focus on mid-sized farms that still value advice and credit terms.",
                  quality: "best",
                  feedback: "The head office strategy has a goal and actions, but no diagnosis. Your field evidence supplies the missing piece and points to a guiding policy: focus where your advice and relationships are valued. Bringing data rather than opinion makes it easy for leadership to take seriously.",
                },
                {
                  text: "Quietly redirect your team towards smaller farms without telling head office, since you know the market better.",
                  quality: "poor",
                  feedback: "Your instinct may be right, but acting alone undermines trust and means the rest of the business doesn't benefit from your insight. It also risks your team being judged against targets designed for a different approach. Strategy needs to be shared to work.",
                },
                {
                  text: "Ask for the incentive scheme to be made more generous, so the 15% target is achievable.",
                  quality: "poor",
                  feedback: "This treats the symptom. If the underlying cause is a shift in how large farms buy, bigger incentives will increase cost without fixing the problem.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Good strategy has three parts: a diagnosis, a guiding policy, and coherent actions.",
                "Start with the diagnosis. If you can't explain the real challenge, the strategy is guesswork.",
                "Watch for fluff, goals posing as strategy, endless priorities and actions that pull against each other.",
                "People close to customers often hold the missing diagnosis. Share it with evidence.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "Which of these is the clearest example of a strategic choice?",
          options: [
            "\"We will provide excellent customer service in every interaction.\"",
            "\"We will achieve a 20% return on equity by 2027.\"",
            "\"We will serve only independent pharmacies, not chains, and win through next-day delivery and flexible credit.\"",
            "\"We will become a more agile, digital-first organisation.\"",
          ],
          correctIndex: 2,
          explanation: "A strategic choice says where to play and how to win, and rules things out. A sensible competitor could choose to serve chains instead. The others are aspirations or goals that rule nothing out.",
        },
        {
          id: "m1q2",
          prompt: "A budget hotel chain with a clear low-cost, no-frills strategy is considering adding a full-service restaurant to each hotel to increase revenue. What is the main strategic concern?",
          options: [
            "It is inconsistent with the cascade: it adds cost and complexity that undermine the low-price advantage",
            "Restaurants are generally unprofitable",
            "The chain should first conduct a customer satisfaction survey",
            "It would require hiring more staff",
          ],
          correctIndex: 0,
          explanation: "The concern is fit. The chain's how-to-win depends on a lean cost base. A restaurant may earn revenue on its own but erodes the cost advantage that makes the whole model work. Staffing is a detail; fit is the strategic issue.",
        },
        {
          id: "m1q3",
          prompt: "A company's strategy document says: \"Our strategy is to grow revenue by 25% and become the market leader.\" Which element of good strategy is most clearly missing?",
          options: [
            "A financial target",
            "A vision statement",
            "A timeline",
            "A diagnosis of the challenge and a guiding policy for meeting it",
          ],
          correctIndex: 3,
          explanation: "The statement contains goals only. Good strategy starts with a diagnosis (why aren't we growing or leading now?) and a guiding policy that shapes the actions. Without them, the goals are just wishes.",
        },
        {
          id: "m1q4",
          prompt: "A logistics company invests in route-optimisation software that cuts fuel costs by 7%. Within two years, most competitors have bought similar software. What does this illustrate?",
          options: [
            "The company chose the wrong software",
            "Operational improvements are valuable but easily copied, so they rarely create lasting advantage on their own",
            "Fuel costs are not strategically important",
            "The company should have patented the software",
          ],
          correctIndex: 1,
          explanation: "This is operational effectiveness: necessary to keep up, but quickly matched. Lasting advantage usually comes from a distinctive combination of choices that is hard to copy, not from a single improvement anyone can buy.",
        },
      ],
    },
    {
      id: "reading-the-environment",
      title: "Reading the Competitive Environment",
      summary: "Before choosing how to compete, understand the arena: the forces that determine an industry's profitability, the external trends reshaping it, and what customers and competitors are really doing.",
      lessons: [
        {
          id: "five-forces",
          title: "Why some industries are more profitable than others",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Some industries consistently earn healthy profits; others struggle no matter how well-run the companies are. Michael Porter's **Five Forces** model explains why. Profitability in an industry depends not only on rivalry between competitors but on four other pressures that determine who captures the value created.

The model is a way of asking: *who has the power to squeeze our profits?*`,
            },
            {
              type: "framework",
              title: "The five competitive forces",
              steps: [
                { name: "Rivalry among existing competitors", description: "Many similar competitors, slow growth, high fixed costs or products that are hard to tell apart lead to price wars." },
                { name: "Threat of new entrants", description: "If it's easy and cheap to enter (low capital, no licences, easy access to customers), newcomers keep prices down." },
                { name: "Bargaining power of buyers", description: "Large or concentrated customers who can easily switch can demand lower prices or better terms." },
                { name: "Bargaining power of suppliers", description: "If key inputs come from a few suppliers with no good alternatives, they can raise prices and capture margin." },
                { name: "Threat of substitutes", description: "Different products that meet the same need (video calls instead of business travel, for example) cap the price you can charge." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Swift Parcel Co: last-mile delivery in Gauteng",
              md: "Swift Parcel Co (fictional) delivers parcels for online retailers across Gauteng. Its founder wants to know why margins are so thin despite booming e-commerce volumes. Here is her five forces assessment.",
            },
            {
              type: "table",
              caption: "Five forces for last-mile delivery in Gauteng",
              headers: ["Force", "Strength", "Evidence"],
              rows: [
                ["Rivalry", "High", "Dozens of courier firms, similar service, price-based tendering"],
                ["New entrants", "High", "A few bakkies and an app are enough to start; owner-driver networks are growing"],
                ["Buyer power", "High", "Three large online retailers make up 60% of Swift's volume and re-tender every year"],
                ["Supplier power", "Medium", "Fuel prices are set externally; drivers are in reasonable supply; vehicle finance is available"],
                ["Substitutes", "Medium", "Large retailers building their own fleets; pick-up lockers and collection points"],
              ],
            },
            {
              type: "text",
              md: `The diagnosis is clear: growing demand doesn't help much when buyers are powerful, entry is easy and rivals compete on price. Volume grows, but the value goes to the retailers and their customers.

That analysis points to strategic responses. Swift could **reduce buyer power** by winning many smaller merchants rather than relying on three giants. It could **raise barriers** by specialising in something harder, such as temperature-controlled pharmacy deliveries that need certification and equipment. Or it could **reduce rivalry** by building a reputation for something rivals struggle to match, like guaranteed two-hour delivery windows.

### Using the five forces well

- **Define the industry precisely.** "Delivery" is too broad; "same-day parcel delivery for online retailers in Gauteng" is useful.
- **Focus on the forces that matter most.** Usually one or two dominate.
- **Look for change.** The most valuable insights come from forces that are shifting.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Don't confuse growth with attractiveness",
              md: "A fast-growing market can still be a poor place to make money if the forces are against you. Many businesses enter booming sectors and discover that the growth has attracted so many rivals that nobody earns a decent return.",
            },
            {
              type: "reflection",
              key: "strategy-five-forces",
              prompt: "Which of the five forces puts the most pressure on your organisation's profits? What evidence do you see of it in your day-to-day work?",
            },
            {
              type: "takeaways",
              items: [
                "Industry profitability depends on five forces: rivalry, new entrants, buyer power, supplier power and substitutes.",
                "Define the industry precisely, and focus on the one or two forces that dominate.",
                "Growth does not equal attractiveness; strong forces can capture all the value growth creates.",
                "The analysis is only useful if it points to responses: reducing buyer power, raising barriers, or differentiating.",
              ],
            },
          ],
        },
        {
          id: "external-trends",
          title: "Scanning the wider environment",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `The five forces look at the industry. **PESTLE** widens the lens to the broader environment that affects every industry: **P**olitical, **E**conomic, **S**ocial, **T**echnological, **L**egal and **E**nvironmental factors.

The value of PESTLE is not in filling in six boxes. It is in spotting the two or three trends that will genuinely change your business, early enough to act.`,
            },
            {
              type: "table",
              caption: "PESTLE examples relevant to many South African businesses",
              headers: ["Factor", "Example trend", "Possible business implication"],
              rows: [
                ["Political", "Changes to public procurement and empowerment requirements", "Eligibility for tenders; partnership structures"],
                ["Economic", "Rand exchange-rate volatility; interest rate cycles", "Imported input costs; customers' borrowing capacity"],
                ["Social", "Urbanisation; younger, mobile-first consumers", "Channel choices; demand for convenience and digital service"],
                ["Technological", "Cheaper solar and battery storage; AI tools", "Energy costs and resilience; new ways to serve customers at lower cost"],
                ["Legal", "Data protection rules such as POPIA", "How customer data is collected, stored and used in marketing"],
                ["Environmental", "Water scarcity; customer and investor pressure on emissions", "Operating risk; packaging and supply-chain choices"],
              ],
            },
            {
              type: "framework",
              title: "From trend to action",
              intro: "Use these steps to turn environmental scanning into something useful.",
              steps: [
                { name: "List the trends", description: "Brainstorm broadly across all six categories." },
                { name: "Rate impact and certainty", description: "For each trend, how much would it affect us, and how sure are we it will happen?" },
                { name: "Focus on high-impact trends", description: "High impact and high certainty: plan for it now. High impact but uncertain: monitor it and prepare options." },
                { name: "Ask \"so what?\"", description: "For each priority trend, write the specific implication for your customers, costs or capabilities, and one action." },
              ],
            },
            {
              type: "scenario",
              title: "The cold-chain energy decision",
              situation: `You are operations manager at **Cape Chill Logistics**, a cold-storage and distribution business near Cape Town. Grid power interruptions have cost you an estimated **R1.4 million** over the past two years in diesel for generators and spoiled stock. Electricity tariffs have risen faster than inflation.

A supplier proposes a **R6.5 million** solar and battery installation that would cover about 60% of your daytime needs and provide four hours of backup. Your finance director says: "Power supply might stabilise. Why invest now?"`,
              question: "What's the most strategic way to frame your recommendation?",
              options: [
                {
                  text: "Recommend doing nothing until the grid situation is clearer. A large investment in uncertain conditions is risky.",
                  quality: "ok",
                  feedback: "Caution is reasonable, but waiting is also a bet. Even if interruptions ease, rising tariffs are a high-certainty trend that affects you either way. Doing nothing leaves you exposed to the trend you are most sure about.",
                },
                {
                  text: "Frame it around two trends: tariff increases (high certainty, high impact) justify the solar on cost savings alone, while reduced interruption risk is a bonus. Show the payback both with and without supply problems, and consider a phased installation.",
                  quality: "best",
                  feedback: "This is strategic environmental thinking. You separate a certain trend from an uncertain one, test whether the investment stands up under both, and reduce risk with phasing. The finance director's concern is answered directly: the case doesn't depend on the grid staying unreliable.",
                },
                {
                  text: "Push hard for the full installation now, emphasising the R1.4 million already lost to interruptions.",
                  quality: "poor",
                  feedback: "Past losses help illustrate the problem, but basing the case on them alone makes it vulnerable to exactly the objection the finance director raised. If interruptions ease, the case collapses. A strong case shows value across different futures.",
                },
                {
                  text: "Recommend buying larger diesel generators instead, since they are cheaper upfront.",
                  quality: "poor",
                  feedback: "Generators address interruptions but do nothing about rising tariffs and add fuel cost and price volatility. It solves yesterday's problem while ignoring the bigger long-term trend.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "PESTLE scans political, economic, social, technological, legal and environmental trends.",
                "Rate trends by impact and certainty; plan for the certain ones and prepare options for the uncertain ones.",
                "Always ask \"so what?\": translate each trend into an implication and an action.",
                "Strong strategic cases hold up across more than one possible future.",
              ],
            },
          ],
        },
        {
          id: "customers-and-competitors",
          title: "Understanding customers and competitors",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Industry analysis tells you about the arena. To make choices, you also need a clear view of the people you serve and the rivals you face.

### Customers: segments and jobs

Customers are not one group. **Segmentation** divides them by needs that lead to different buying behaviour, not just by demographics. A useful lens is the **job to be done**: what is the customer really trying to achieve?

A commuter buying coffee at a station at 06:45 is hiring it for a different job (fast, reliable caffeine on the way to work) from a freelancer buying coffee at 11:00 (a comfortable place to work for two hours). The same product, but different jobs mean different things to compete on.`,
            },
            {
              type: "table",
              caption: "Segmenting by job: a co-working space in Johannesburg",
              headers: ["Segment", "Job to be done", "What they value", "Price sensitivity"],
              rows: [
                ["Freelancers", "A productive place to work away from home", "Reliable Wi-Fi, quiet, backup power", "High"],
                ["Start-up teams", "A professional base without a long lease", "Flexibility, meeting rooms, community", "Medium"],
                ["Corporate satellite teams", "A convenient office near staff homes", "Security, compliance, invoicing simplicity", "Low"],
              ],
            },
            {
              type: "text",
              md: `### Competitors: who are you really up against?

People often list only direct competitors. Customers compare you with anything that does the same job. The co-working space competes with other co-working spaces, but also with coffee shops, home offices and corporate offices.

For your main competitors, map:

- **Their strategy:** where do they play and how do they try to win?
- **Their strengths and weaknesses** as customers see them, not as you'd like them to be.
- **Their likely next moves.** What are they investing in? Who are they hiring?

The aim is not to copy competitors but to find where you can be **meaningfully different** in ways customers value.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Talk to lost customers",
              md: "The richest competitive intelligence often comes from customers who left or chose a rival. Ask three questions: what were you trying to achieve, what made you choose them, and what would have made you stay? Ten such conversations usually reveal more than a market report.",
            },
            {
              type: "scenario",
              title: "Responding to a new competitor",
              situation: `You run marketing for **Tafelberg Fitness**, a chain of five mid-priced gyms in the Western Cape (R650 a month). A new low-cost competitor has opened near two of your gyms, charging **R299 a month** for a basic, app-based, unstaffed 24-hour gym. Over three months, you've lost about 9% of members at those two sites.

Your exit surveys show that leavers are mainly younger members who trained alone and rarely used classes. Members who attend classes or use personal trainers are staying.`,
              question: "What should Tafelberg Fitness do?",
              options: [
                {
                  text: "Cut prices at all five gyms to R399 to stop the losses.",
                  quality: "poor",
                  feedback: "A chain-wide cut gives away about R250 a month on every member, including the loyal class users who aren't leaving, to protect a segment that is price-driven. That would cut revenue far more than the 9% loss at two sites. Tafelberg would also be fighting on the rival's chosen ground, where a low-cost model has the advantage.",
                },
                {
                  text: "Strengthen what loyal members value (classes, coaching, community) and consider a cheaper off-peak or gym-floor-only membership at the two affected sites to compete for price-sensitive members where it matters.",
                  quality: "best",
                  feedback: "This uses the segmentation evidence. Tafelberg doubles down on its strength with members who value more than equipment, and responds to the price threat in a targeted way that limits revenue loss. A narrow, cheaper tier at only two sites tests demand without repricing the whole business.",
                },
                {
                  text: "Ignore the competitor. Low-cost gyms attract a different customer, and the loss will settle.",
                  quality: "ok",
                  feedback: "Partly right: the rival is attracting a different segment, and Tafelberg shouldn't panic. But a 9% loss in three months is significant, and doing nothing means you learn nothing. A measured, targeted response is better than passive hope.",
                },
                {
                  text: "Launch a campaign highlighting that Tafelberg has more equipment and better facilities.",
                  quality: "ok",
                  feedback: "Facilities matter, but your evidence says leavers trained alone and chose on price. Telling them about equipment they didn't value doesn't address why they left. Messaging should be built on what segments actually value.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Segment customers by needs and the job they're trying to get done, not just demographics.",
                "You compete with anything that does the same job for the customer, not only direct rivals.",
                "Map competitors' strategies and likely moves, then look for where you can be meaningfully different.",
                "Respond to competitive threats in a targeted way, based on evidence about which customers are at risk.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "A company sells packaging to supermarkets. Four supermarket groups buy 85% of its output and run annual tenders. Which force is most likely squeezing its margins?",
          options: ["Threat of substitutes", "Bargaining power of buyers", "Bargaining power of suppliers", "Threat of new entrants"],
          correctIndex: 1,
          explanation: "When a few large customers account for most of your sales and can re-tender each year, they have strong bargaining power to push prices down. Strategic responses include diversifying the customer base or offering something harder to switch away from.",
        },
        {
          id: "m2q2",
          prompt: "Using impact and certainty, how should a business treat a trend that would have a large impact but is highly uncertain?",
          options: [
            "Ignore it until it becomes certain",
            "Commit fully to it now",
            "Treat it the same as a high-certainty trend",
            "Monitor it closely and prepare options that can be activated if it develops",
          ],
          correctIndex: 3,
          explanation: "High-impact, uncertain trends call for watching and preparing: identify early signals, develop options, and keep the cost of those options low until the picture clarifies. Committing fully is a gamble; ignoring it risks being caught out.",
        },
        {
          id: "m2q3",
          prompt: "A business-class airline route is losing passengers. Which of these is a substitute rather than a direct competitor?",
          options: [
            "High-quality video-conferencing replacing in-person meetings",
            "Another airline offering the same route",
            "A low-cost airline adding the route",
            "A new airline entering the market",
          ],
          correctIndex: 0,
          explanation: "A substitute meets the same underlying need in a different way. Video-conferencing replaces the need to travel for meetings. The other options are rivals or new entrants in the same industry.",
        },
        {
          id: "m2q4",
          prompt: "A bakery-café finds that morning customers want speed and evening customers want a place to relax. What is the most useful strategic implication?",
          options: [
            "Charge the same prices at all times to keep things simple",
            "Focus only on the larger segment",
            "Design the offer and operations differently for the two jobs, such as a fast takeaway line in the morning and table service in the evening",
            "Close in the evenings because the jobs conflict",
          ],
          correctIndex: 2,
          explanation: "Different jobs to be done mean different things to compete on. Recognising the two segments lets the café serve both well rather than serving both poorly. Whether to focus on one is a valid question, but nothing here suggests the jobs can't coexist.",
        },
      ],
    },
    {
      id: "competitive-advantage",
      title: "Where Competitive Advantage Comes From",
      summary: "Why customers choose one business over another, and why some advantages last for decades while others vanish in months. Covers cost and differentiation strategies, durable advantages, and the power of activities that fit together.",
      lessons: [
        {
          id: "cost-or-differentiation",
          title: "Lower cost or a distinctive offer",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A business has a competitive advantage when it can earn better returns than its rivals over time. Broadly, there are two ways to do that:

- **Cost advantage:** deliver a comparable product at a lower cost than rivals, and either charge less to win share or match prices and earn more.
- **Differentiation:** offer something customers value enough to pay a premium for, whether quality, convenience, expertise, design or reliability.

Either can be pursued broadly across a market or with a **focus** on a narrow niche. Porter's well-known insight was that businesses that try to be a bit cheaper and a bit better, without committing to either, risk being **stuck in the middle**: not cheap enough for price-driven customers, not special enough for those who'll pay more.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Three grocers in one town",
              md: "Consider three fictional grocers competing in the same mid-sized town. ValuBasket Discount runs a no-frills, limited-range model. Harbour Deli Market offers fresh, local and specialty food with knowledgeable staff. Midway Stores tries to offer a bit of both.",
            },
            {
              type: "table",
              caption: "Economics per average customer basket",
              headers: ["", "ValuBasket Discount (cost)", "Harbour Deli (differentiated)", "Midway Stores (in the middle)"],
              rows: [
                ["Average basket", "R300", "R420", "R340"],
                ["Gross margin %", "18%", "32%", "22%"],
                ["Gross profit per basket", "R54.00", "R134.40", "R74.80"],
                ["Operating cost per basket", "R42.00", "R110.00", "R72.00"],
                ["Operating profit per basket", "R12.00 (4.0%)", "R24.40 (5.8%)", "R2.80 (0.8%)"],
              ],
            },
            {
              type: "text",
              md: `ValuBasket makes a thin margin per basket but keeps costs very low and serves high volumes. Harbour Deli has high operating costs (skilled staff, fresh produce wastage, attractive stores) but customers pay for it. Midway has costs almost as high as a differentiated store without the prices to match, and prices higher than ValuBasket without the volume.

Midway's problem isn't poor management. It is **lack of a clear choice.** Every decision (range, staffing, store design, pricing) is a compromise that serves no-one particularly well.

### Making the choice real

Each route requires different, consistent choices throughout the business:`,
            },
            {
              type: "table",
              headers: ["Decision area", "Cost leader", "Differentiator"],
              rows: [
                ["Range", "Narrow, fast-moving lines", "Wide or specialist, including slow lines"],
                ["Staff", "Lean, efficient, standardised", "Knowledgeable, empowered, better paid"],
                ["Locations", "Lower-rent, high-traffic", "Premium, convenient for target customers"],
                ["Marketing", "Price-led", "Experience and quality-led"],
                ["Key measures", "Cost per unit, stock turn", "Customer satisfaction, average spend, loyalty"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Don't confuse low price with cost advantage",
              md: "Charging low prices without having lower costs is not a strategy; it is a slow way to go out of business. A true cost leader can match a rival's price and still make more money because its costs are structurally lower.",
            },
            {
              type: "reflection",
              key: "strategy-cost-or-diff",
              prompt: "Does your organisation compete mainly on cost, on differentiation, or is it at risk of being stuck in the middle? Name one decision that reflects the choice, or one that contradicts it.",
            },
            {
              type: "takeaways",
              items: [
                "Advantage comes from a structurally lower cost, or from an offer customers will pay more for.",
                "Either can be pursued broadly or with a focus on a narrow niche.",
                "Being stuck in the middle means compromises that serve no customer group particularly well.",
                "The choice must show up consistently in range, staffing, locations, marketing and measures.",
              ],
            },
          ],
        },
        {
          id: "advantages-that-last",
          title: "Advantages that last",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `An advantage that rivals can copy in six months isn't worth much. The strategic question is: **what makes this hard to imitate?** Durable advantages, sometimes called "moats", tend to come from a handful of sources.`,
            },
            {
              type: "framework",
              title: "Common sources of durable advantage",
              steps: [
                { name: "Scale", description: "Fixed costs spread over a larger volume give lower unit costs. A distributor serving 3 000 stores can afford a far better logistics network than one serving 300." },
                { name: "Network effects", description: "The product becomes more valuable as more people use it, as with marketplaces or payment networks. Newcomers struggle to offer the same value." },
                { name: "Switching costs", description: "It is costly, risky or time-consuming for customers to move. Core banking or payroll software, embedded in daily processes, is a classic example." },
                { name: "Brand and reputation", description: "Trust built over years reduces customers' perceived risk, especially where quality is hard to judge beforehand, as in healthcare, finance or education." },
                { name: "Unique assets or know-how", description: "Prime locations, licences, patents, proprietary data or deep specialist expertise that others can't easily acquire." },
              ],
            },
            {
              type: "text",
              md: `### Testing an advantage

A practical test, often called **VRIO**, asks four questions about any resource or capability you think gives you an edge:

- **Valuable:** does it help you serve customers better or at lower cost?
- **Rare:** do few competitors have it?
- **Inimitable:** is it hard or expensive to copy?
- **Organised:** are you set up to exploit it?

Only something that passes all four gives a lasting advantage. Something valuable but common is simply the price of being in the game.`,
            },
            {
              type: "table",
              caption: "VRIO test for a fictional payroll software firm, PayRoot",
              headers: ["Capability", "Valuable", "Rare", "Hard to copy", "Organised to use", "Verdict"],
              rows: [
                ["Modern cloud interface", "Yes", "No", "No", "Yes", "Competitive parity"],
                ["Automatic updates for SA tax and labour rules, built over 12 years", "Yes", "Yes", "Yes", "Yes", "Lasting advantage"],
                ["Integration with 40 accounting packages", "Yes", "Somewhat", "Somewhat", "Partly: poorly marketed", "Untapped potential"],
                ["Low price", "Yes", "No", "No", "Yes", "Temporary at best"],
              ],
            },
            {
              type: "scenario",
              title: "Where to invest the R5 million",
              situation: `You're on the leadership team at **PayRoot**, the payroll software firm above, serving 2 000 South African businesses. You have **R5 million** to invest this year. Three proposals are on the table:

1. A redesign of the user interface to match a slick new competitor.
2. Expanding the compliance engine to cover two neighbouring countries, where several clients have operations.
3. A price cut of 15% to win share from the new competitor.`,
              question: "Which is the strongest strategic choice?",
              options: [
                {
                  text: "The redesign, because the new competitor's interface is winning attention.",
                  quality: "ok",
                  feedback: "A poor interface can lose deals, so some investment may be needed to stay at parity. But a redesign can be copied by anyone and won't create lasting advantage. Fund enough to remove a weakness, not as the main bet.",
                },
                {
                  text: "Expanding the compliance engine, because it builds on PayRoot's hardest-to-copy capability and serves existing clients' growing needs.",
                  quality: "best",
                  feedback: "This strengthens the one capability that passes the VRIO test. Clients with cross-border operations will value it, it raises switching costs, and a new competitor would need years to match it. Investing in your moat is usually the best long-term use of scarce funds.",
                },
                {
                  text: "The price cut, because winning share now will build scale.",
                  quality: "poor",
                  feedback: "Price cuts are the easiest move to copy and the hardest to reverse. With 2 000 clients, a 15% cut would cost revenue on every existing account to chase a competitor that may simply match it. Low price fails every VRIO test.",
                },
                {
                  text: "Split the money evenly across all three, to address every concern.",
                  quality: "poor",
                  feedback: "Splitting feels balanced but dilutes the one investment that builds advantage and still funds a price cut that harms margins. Strategy means concentrating resources where they create the most lasting value.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Lasting advantage comes from things that are hard to copy: scale, network effects, switching costs, brand, and unique assets or know-how.",
                "Use VRIO (valuable, rare, inimitable, organised) to test whether a capability gives a real edge.",
                "Things that are valuable but common are the price of entry, not an advantage.",
                "Invest preferentially in strengthening your moat; fund parity items only as much as needed.",
              ],
            },
          ],
        },
        {
          id: "activities-that-fit",
          title: "When the pieces fit together",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `The most durable advantages often don't come from any single asset but from **how a business's activities fit together**. A competitor might copy one practice, but copying a whole system of mutually reinforcing choices is much harder, especially if doing so would conflict with what they already do.

This is why trade-offs matter so much. A business that has chosen not to do certain things can build a system optimised for what it does do. A rival trying to serve everyone can't match it without giving something up.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Fit at Lekker Lodges",
              md: `Remember the budget highway hotels from Module 1. Look at how their choices reinforce each other:

- **No restaurants** → smaller buildings and fewer staff → lower costs.
- **Standardised room design** → faster, cheaper construction and housekeeping → lower costs and consistent quality.
- **Self-check-in kiosks** → fewer night staff → lower cost, and faster arrival for road-trippers who arrive late.
- **Highway locations** → cheaper land and the right customers → lower cost and high occupancy.
- **Dynamic pricing** → high occupancy → fixed costs spread over more guests.

A full-service hotel group couldn't copy this without dismantling what its own customers pay for.`,
            },
            {
              type: "framework",
              title: "Mapping your activity system",
              intro: "Use this exercise to see how well a strategy holds together.",
              steps: [
                { name: "Name the core value proposition", description: "In one sentence: what do target customers get from you that they can't easily get elsewhere?" },
                { name: "List the key activities", description: "The six to ten things you do that most directly deliver that value." },
                { name: "Draw the links", description: "For each pair, does one make the other cheaper or more effective? Strong strategies have many links." },
                { name: "Spot the misfits", description: "Which activities contradict the proposition or each other? These are prime candidates to change or stop." },
              ],
            },
            {
              type: "scenario",
              title: "A tempting new service",
              situation: `**Bright Minds Tutoring** runs online maths and science tutoring for Grade 10 to 12 learners across South Africa. Its model works because tutors teach small groups of four learners via a standard curriculum platform, keeping prices around 40% below one-on-one tutors while results stay strong.

Parents are asking for one-on-one sessions and in-person tutoring at home. Your head of sales estimates this could add **R3 million** in revenue next year at higher prices.`,
              question: "How should Bright Minds respond?",
              options: [
                {
                  text: "Launch both services quickly. Parents are asking, and the revenue is significant.",
                  quality: "poor",
                  feedback: "In-person tutoring needs different logistics, tutor recruitment, safety vetting and scheduling, and one-on-one undermines the small-group model's cost advantage. Bright Minds would add complexity and might lead families to see group sessions as second-best. Revenue isn't the same as profit or advantage.",
                },
                {
                  text: "Decline both. Any deviation from the core model is a risk.",
                  quality: "ok",
                  feedback: "Protecting fit is wise, but a blanket no may miss a variant that does fit. You also haven't understood why parents are asking, which could reveal a weakness in the current offer worth fixing.",
                },
                {
                  text: "Explore why parents want one-on-one (for example, exam crises or specific gaps), and test an online, short-term \"exam boost\" add-on that uses the same platform and tutors, while declining in-person tutoring.",
                  quality: "best",
                  feedback: "This meets the underlying need in a way that reinforces the activity system: same platform, same tutors, online delivery, premium pricing for a short intense service. In-person tutoring is declined because it would require a completely different operation. Fit is protected, and real demand is served.",
                },
                {
                  text: "Set up in-person tutoring as a separate brand with its own team, so it doesn't affect the core business.",
                  quality: "ok",
                  feedback: "Separating a misfit business can work, and sometimes it is the right answer. But it adds management load and spreads attention for an untested opportunity. It's worth considering only once you've understood the demand and ruled out options that fit the existing system.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The strongest advantages come from activities that reinforce each other, not from a single feature.",
                "Systems of fit are hard to copy, especially for rivals whose own choices conflict with them.",
                "Trade-offs (what you choose not to do) make fit possible.",
                "Before adding an offering, ask whether it strengthens or weakens the activity system.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "A mid-priced restaurant chain has costs nearly as high as premium competitors but prices only slightly above budget chains. What does this suggest?",
          options: [
            "It is at risk of being stuck in the middle, lacking a clear cost or differentiation advantage",
            "It has found a profitable sweet spot between segments",
            "It should increase marketing spend",
            "It has a cost advantage",
          ],
          correctIndex: 0,
          explanation: "High costs without premium prices, and higher prices than discounters without their cost base, is the classic stuck-in-the-middle position. The fix is to choose: lower costs structurally, or build an offer worth a premium.",
        },
        {
          id: "m3q2",
          prompt: "Which of these is most likely to give a lasting competitive advantage?",
          options: [
            "A 10% lower price than competitors",
            "A newly redesigned website",
            "A distribution network built over 20 years that reaches remote towns no rival serves",
            "A popular social media campaign",
          ],
          correctIndex: 2,
          explanation: "A network built over decades is valuable, rare and very hard to copy, so it passes the VRIO test. Prices, websites and campaigns can all be matched quickly.",
        },
        {
          id: "m3q3",
          prompt: "A business-software firm's clients typically take nine months and significant staff training to switch to a new provider. Which source of advantage is this?",
          options: ["Network effects", "Switching costs", "Economies of scale", "Brand reputation"],
          correctIndex: 1,
          explanation: "When it is costly, risky or slow for customers to move, the incumbent enjoys switching costs. The firm still has to serve clients well; switching costs buy time, not permanent loyalty.",
        },
        {
          id: "m3q4",
          prompt: "A competitor copies one of your most visible practices but sees little improvement in its results. What is the most likely explanation?",
          options: [
            "The competitor implemented it poorly",
            "The practice was never valuable",
            "Results take time to appear",
            "Your advantage comes from how that practice fits with your other activities, which the competitor hasn't copied",
          ],
          correctIndex: 3,
          explanation: "Individual practices rarely work in isolation. Your advantage comes from a system of activities that reinforce each other. Copying one piece without the rest often delivers little, which is why fit is so hard to imitate.",
        },
      ],
    },
    {
      id: "positioning-and-growth",
      title: "Positioning and Growth Choices",
      summary: "How to decide where to play using a weighted scoring matrix, compare growth options using risk and expected value, and practise the hardest strategic skill of all: saying no.",
      lessons: [
        {
          id: "choosing-where-to-play",
          title: "Choosing where to play",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Deciding where to compete is one of the most consequential strategic choices, and one of the most frequently made by instinct. A structured approach looks at two questions together:

1. **How attractive is this segment?** Size, growth, likely margins, and the five forces.
2. **How well can we win there?** Fit with our capabilities, brand and existing customers, and the strength of competitors.

An attractive segment you can't win in is a trap. A segment you could dominate but where nobody makes money is a waste of effort. You want both.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Kloof Outdoor Gear chooses a new segment",
              md: "Returning to Kloof Outdoor Gear, the Durban retailer from Module 1, leadership has narrowed its options to three new segments: trail-running gear, school camp and outdoor-education suppliers (selling to schools in bulk), and corporate team-building equipment hire. They score each from 1 (poor) to 5 (excellent) on weighted criteria.",
            },
            {
              type: "table",
              caption: "Weighted scoring matrix (scores 1–5; weighted score = weight × score)",
              headers: ["Criterion", "Weight", "Trail running", "School camps", "Corporate hire"],
              rows: [
                ["Segment size and growth", "20%", "4", "3", "3"],
                ["Expected margins", "20%", "4", "2", "4"],
                ["Competitive intensity (5 = low)", "15%", "2", "4", "3"],
                ["Fit with our capabilities and brand", "30%", "5", "3", "2"],
                ["Investment required (5 = low)", "15%", "4", "3", "1"],
                ["Weighted total", "100%", "4.00", "2.95", "2.60"],
              ],
            },
            {
              type: "text",
              md: `Trail running scores 0.2×4 + 0.2×4 + 0.15×2 + 0.3×5 + 0.15×4 = **4.00**. It is competitive, but it fits Kloof's brand, stores and expertise almost perfectly and needs little investment. Corporate hire has good margins but needs a new operation (logistics, maintenance, event staff), which shows up in both fit and investment.

### Using a scoring matrix well

- **Agree the weights before scoring.** Otherwise people adjust weights to make their favourite win.
- **Score with evidence.** Each score should have a one-line justification.
- **Test the sensitivity.** If changing one weight by 10 points flips the result, the choice is close and deserves more thought.
- **Treat it as a structured conversation, not an oracle.** The value lies in surfacing disagreements about what matters.`,
            },
            {
              type: "scenario",
              title: "The CEO's favourite",
              situation: `In Kloof's scoring session, the CEO is enthusiastic about corporate team-building hire; a friend runs a successful events business. After the scores come out, he suggests: "Fit with capabilities is weighted too heavily. We can always build capabilities. Let's make it 15% and move the rest to margins."

With that change, corporate hire would score 2.90 against trail running's 3.85: still second, but closer.`,
              question: "How do you respond?",
              options: [
                {
                  text: "Agree to the change. It's the CEO's call, and trail running still wins.",
                  quality: "ok",
                  feedback: "The outcome may not change, but agreeing silently sets a precedent that weights can be adjusted after scoring to favour a preferred option. That undermines the tool's purpose next time, when the result might flip.",
                },
                {
                  text: "Point out that the weights were agreed beforehand to avoid this, then show that trail running wins under both weightings. Suggest that if the CEO sees a strong case for corporate hire, it deserves a separate, small pilot proposal with its own numbers.",
                  quality: "best",
                  feedback: "This protects the integrity of the process respectfully, uses sensitivity testing to show the conclusion is robust, and gives the CEO's idea a fair route rather than dismissing it. Leaders generally respect people who keep a process honest without making it personal.",
                },
                {
                  text: "Argue that the CEO's personal connection is biasing his judgement.",
                  quality: "poor",
                  feedback: "Even if true, saying it this way makes the conversation personal and defensive. You can protect the process and address the bias implicitly by sticking to agreed weights and evidence.",
                },
                {
                  text: "Suggest adding a new criterion, \"leadership enthusiasm\", to capture the CEO's view.",
                  quality: "poor",
                  feedback: "This builds bias into the tool. Enthusiasm matters for execution, but it's not a measure of segment attractiveness or ability to win.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Good where-to-play choices combine segment attractiveness with your ability to win.",
                "A weighted scoring matrix structures the conversation; agree weights before scoring.",
                "Justify each score with evidence, and test whether the result is sensitive to the weights.",
                "Protect the process from post-hoc adjustments while giving new ideas a fair route.",
              ],
            },
          ],
        },
        {
          id: "growth-options",
          title: "Growth options and their risks",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Most organisations want to grow. The question is how. A classic way to map growth options is the **Ansoff matrix**, which considers whether you are selling existing or new products to existing or new markets.`,
            },
            {
              type: "framework",
              title: "The four growth routes",
              intro: "Risk generally rises as you move further from what you already know.",
              steps: [
                { name: "Market penetration", description: "Sell more of your existing products to your existing market: win share, increase usage. Lowest risk." },
                { name: "Product development", description: "Develop new products for customers you already understand. Moderate risk: you know the customer but not the product." },
                { name: "Market development", description: "Take existing products to new markets, such as new regions, countries or customer types. Moderate to high risk: you know the product but not the customer." },
                { name: "Diversification", description: "New products in new markets. Highest risk: you know neither, and your existing capabilities may not help." },
              ],
            },
            {
              type: "text",
              md: `### Comparing options with expected value

When outcomes are uncertain, **expected value** combines the size of the prize with the likelihood of winning it:

> Expected value = Probability of success × Payoff if successful

Probabilities are judgements, not facts, but making them explicit forces honest discussion. Here is **LedgerLite**, a fictional South African accounting-software firm, comparing four growth options over three years.`,
            },
            {
              type: "table",
              caption: "LedgerLite's growth options (three-year view)",
              headers: ["Option", "Route", "Investment", "Profit if successful", "Probability", "Expected profit", "Expected net"],
              rows: [
                ["Win more SA small businesses", "Penetration", "R3m", "R8m", "70%", "R5.6m", "+R2.6m"],
                ["Add a payroll module", "Product development", "R4m", "R12m", "50%", "R6.0m", "+R2.0m"],
                ["Launch in Kenya", "Market development", "R5m", "R15m", "35%", "R5.25m", "+R0.25m"],
                ["Offer business loans", "Diversification", "R10m", "R40m", "25%", "R10.0m", "R0"],
              ],
            },
            {
              type: "text",
              md: `The diversification option has the biggest prize but an expected net of zero, and if it fails, LedgerLite loses R10 million, possibly more if loans go bad. Penetration has the smallest prize but the best risk-adjusted return.

Expected value isn't the whole story:

- **Downside matters.** An option with decent expected value but a chance of catastrophic loss may be unacceptable.
- **Options can be staged.** LedgerLite could test Kenya with a small partner-led pilot for R800 000 before committing R5 million.
- **Capabilities compound.** The payroll module may make penetration easier, by raising switching costs and the value of the offer.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Build, buy or partner?",
              md: "For any growth route, ask how you'll get there. **Build** (develop it yourself) gives control but takes time. **Buy** (acquire a business) is fast but expensive and risky to integrate. **Partner** (alliances, licensing, distribution deals) is cheaper and faster, with less control. Partnerships are often the best way to test unfamiliar markets.",
            },
            {
              type: "scenario",
              title: "The board wants a bold move",
              situation: `You're the strategy lead at LedgerLite. The board, impressed by a competitor's recent expansion announcement, pushes for "something bold" and favours the business-loans option. The CFO is nervous: the company's total cash reserves are R14 million.`,
              question: "What do you recommend?",
              options: [
                {
                  text: "Back the loans option. The board wants boldness, and it has the biggest upside.",
                  quality: "poor",
                  feedback: "It has the biggest prize but zero expected net value, and it would commit over 70% of cash reserves to the riskiest route, in an area (credit risk) where LedgerLite has no capabilities. Following a competitor's headline isn't a reason. Boldness should be measured against the downside.",
                },
                {
                  text: "Recommend penetration plus the payroll module as the core plan, and propose a small partnership pilot (with an established lender) to test demand for loans without taking credit risk.",
                  quality: "best",
                  feedback: "This combines the two best risk-adjusted options, which reinforce each other, and gives the board a credible, low-cost way to explore the bold idea. Partnering with a lender tests whether clients want loans through LedgerLite without putting R10 million and the balance sheet at risk.",
                },
                {
                  text: "Recommend only the penetration option, since it has the highest expected net value.",
                  quality: "ok",
                  feedback: "It's the safest single choice, but relying on one route can leave growth potential on the table and ignores the board's legitimate appetite to explore. Pairing it with the complementary payroll module, and a cheap way to test bolder ideas, is stronger.",
                },
                {
                  text: "Recommend Kenya, as a middle ground between safe and bold.",
                  quality: "ok",
                  feedback: "Kenya is a real option, but its expected net is barely positive at full scale. Picking it as a compromise between board and CFO, rather than on its merits, risks a half-hearted expansion. A staged pilot would be a better way to explore it.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The Ansoff matrix maps growth routes; risk rises as you move away from familiar products and markets.",
                "Expected value = probability × payoff; it makes judgements about risk explicit.",
                "Consider the downside, stage uncertain options with pilots, and look for options that reinforce each other.",
                "Choose how to pursue growth: build, buy or partner.",
              ],
            },
          ],
        },
        {
          id: "the-art-of-saying-no",
          title: "The art of saying no",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Everyone agrees, in principle, that strategy requires trade-offs. In practice, saying no is painful. Every opportunity has a champion, every customer request comes with revenue attached, and turning things down can feel like a lack of ambition.

Yet organisations that try to pursue everything end up with too many initiatives, each under-resourced, and a workforce pulled in all directions. **The ability to say no to good opportunities is what makes room for great ones.**`,
            },
            {
              type: "framework",
              title: "A strategic filter for new opportunities",
              intro: "Before saying yes to a new initiative, product or customer, run it through these four questions.",
              steps: [
                { name: "Does it fit where we play?", description: "Is it in our chosen customer segments, regions and channels? If not, it needs a much stronger case." },
                { name: "Does it strengthen how we win?", description: "Does it reinforce our cost or differentiation advantage, or dilute it?" },
                { name: "What would we stop to make room?", description: "Every yes consumes capacity. Name what it displaces." },
                { name: "Is it worth more than the best thing it displaces?", description: "Compare it with the opportunity cost, not with doing nothing." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Saying no well",
              md: `A specialist engineering consultancy focused on water infrastructure is invited to tender for a large road project worth R12 million. It's tempting: revenue is revenue.

They run the filter. Roads are outside their chosen field. Winning would require hiring transport specialists they don't have. The project would tie up two senior engineers for nine months, displacing water bids they are well placed to win. They decline, explaining to the client that they're focused on water, and refer a trusted partner. Six months later, the same client awards them a water project, partly because of the honest referral.`,
            },
            {
              type: "text",
              md: `### How to say no without burning bridges

- **Explain the principle, not just the decision.** "We focus on X so that we can be excellent at it" is easier to accept than "No."
- **Offer an alternative where possible:** a referral, a later date, or a narrower version that fits.
- **Make stopping visible and celebrated.** When a team stops a project to free capacity, recognise it publicly.
- **Keep a \"not now\" list.** Ideas you decline today can be revisited when circumstances change, which reduces the sense of loss.`,
            },
            {
              type: "scenario",
              title: "The lucrative off-strategy client",
              situation: `You lead a team at **Masakhane Digital**, a Cape Town agency whose strategy is to be the leading digital-marketing partner for South African not-for-profits and education organisations. A large mining-services firm offers a **R2.4 million**, 12-month contract to rebuild its corporate website. Your team is at about 85% capacity.

Your managing director asks for your view.`,
              question: "What do you advise?",
              options: [
                {
                  text: "Take it. R2.4 million is significant, and it would fund investment in the core business.",
                  quality: "ok",
                  feedback: "There can be a case for taking off-strategy work to fund the core, especially when cash is tight. But at 85% capacity, this would crowd out not-for-profit work, may require hiring for a single client, and blurs your positioning. If you take it, do so deliberately, with ring-fenced capacity and a clear end date.",
                },
                {
                  text: "Decline, explaining your focus, and refer them to a trusted corporate agency. Use the conversation to reinforce internally why the focus matters.",
                  quality: "best",
                  feedback: "This keeps capacity and reputation focused on the segment where Masakhane is building advantage. The referral preserves goodwill, and explaining the decision internally strengthens the strategy. Saying no to R2.4 million is hard, which is exactly why it signals a real strategy.",
                },
                {
                  text: "Accept, but staff it with junior team members so senior people stay on core clients.",
                  quality: "poor",
                  feedback: "This risks poor delivery on a high-profile project, damaging your reputation with a client who will talk to others. It also still consumes management attention. Half-committing to off-strategy work often gives the worst of both worlds.",
                },
                {
                  text: "Accept, and reposition the agency to target corporates as well, since the demand is clearly there.",
                  quality: "poor",
                  feedback: "One inbound offer isn't evidence that a new segment is a better strategy. Repositioning based on a single opportunity would dilute the focus that differentiates Masakhane, competing against larger corporate agencies on their home ground.",
                },
              ],
            },
            {
              type: "reflection",
              key: "strategy-saying-no",
              prompt: "What is one thing your team is currently doing that doesn't fit your organisation's strategy? What would it take to stop, and what could the freed capacity be used for?",
            },
            {
              type: "takeaways",
              items: [
                "Saying no to good opportunities makes room for great ones; it is the clearest sign of a real strategy.",
                "Filter new opportunities on fit with where you play, how you win, and what they would displace.",
                "Explain the principle, offer alternatives, and keep a \"not now\" list.",
                "If you take off-strategy work, do it deliberately and with clear limits.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "In a weighted scoring matrix, Segment A scores 4 on attractiveness (weight 40%) and 3 on ability to win (weight 60%). Segment B scores 3 on attractiveness and 4 on ability to win. Which scores higher, and by how much?",
          options: ["A, by 0.2", "They tie at 3.5", "A, by 0.4", "B, by 0.2"],
          correctIndex: 3,
          explanation: "A = 0.4 × 4 + 0.6 × 3 = 1.6 + 1.8 = 3.4. B = 0.4 × 3 + 0.6 × 4 = 1.2 + 2.4 = 3.6. B wins by 0.2 because ability to win carries more weight.",
        },
        {
          id: "m4q2",
          prompt: "A growth option has a 30% chance of producing R20 million profit and a 70% chance of producing nothing. It costs R5 million. What is its expected net value?",
          options: ["R15 million", "R1 million", "R6 million", "−R5 million"],
          correctIndex: 1,
          explanation: "Expected profit = 0.3 × R20 million = R6 million. Subtract the R5 million investment for an expected net value of R1 million. Note that in 70% of cases you lose R5 million, so the downside matters as much as the average.",
        },
        {
          id: "m4q3",
          prompt: "A South African bakery chain plans to sell its existing products in Botswana. Which Ansoff route is this?",
          options: ["Market penetration", "Product development", "Market development", "Diversification"],
          correctIndex: 2,
          explanation: "Existing products in a new market is market development. Risk lies in understanding new customers, regulations and distribution, while the product itself is familiar.",
        },
        {
          id: "m4q4",
          prompt: "Which question is most important when deciding whether to accept an attractive opportunity that falls outside your strategy?",
          options: [
            "What would it displace, and is it worth more than that?",
            "Will it generate revenue?",
            "Has a competitor done something similar?",
            "Does the client have a good reputation?",
          ],
          correctIndex: 0,
          explanation: "Almost every opportunity generates some revenue. The strategic question is whether it is worth more than the best use of the capacity it would consume. That is opportunity cost applied to strategy.",
        },
      ],
    },
    {
      id: "strategy-in-action",
      title: "Strategy in Action",
      summary: "Bring it together: use SWOT properly to generate options, translate strategy into a handful of priorities and measures, and apply strategic thinking in your own role, including knowing when a strategy needs to change.",
      lessons: [
        {
          id: "swot-done-properly",
          title: "SWOT done properly",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `SWOT (Strengths, Weaknesses, Opportunities, Threats) is probably the most used strategy tool and the most misused. Too often, teams produce four long lists, put them on a slide and move on. A list is not a strategy.

Used well, SWOT is a bridge between analysis and choice. Strengths and weaknesses are **internal** (things you control). Opportunities and threats are **external** (from the five forces, PESTLE and customer analysis). The value comes from **connecting** them.`,
            },
            {
              type: "framework",
              title: "From SWOT to strategic options (the TOWS approach)",
              intro: "Cross the internal and external factors to generate options.",
              steps: [
                { name: "Strengths × Opportunities", description: "How can we use our strengths to capture opportunities? These are usually your strongest growth options." },
                { name: "Strengths × Threats", description: "How can our strengths protect us against threats?" },
                { name: "Weaknesses × Opportunities", description: "Which weaknesses stop us from capturing opportunities, and are they worth fixing?" },
                { name: "Weaknesses × Threats", description: "Where are we most exposed? What must we defend, fix or exit?" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Tafelberg Fitness revisited",
              md: `**Strengths:** strong group-class programme; loyal members aged 30–55; experienced trainers.
**Weaknesses:** dated equipment at two sites; weak app; high fixed costs.
**Opportunities:** growing corporate wellness budgets; demand for small-group and rehab-focused training.
**Threats:** low-cost 24-hour gyms; rising electricity costs.`,
            },
            {
              type: "table",
              caption: "Turning Tafelberg's SWOT into options",
              headers: ["Combination", "Strategic option"],
              rows: [
                ["S × O", "Package trainer-led classes into corporate wellness contracts with nearby employers"],
                ["S × T", "Differentiate from low-cost gyms on coaching and community, not equipment or price"],
                ["W × O", "Fix the app enough to support corporate booking and reporting, which contracts will require"],
                ["W × T", "Review the two sites with dated equipment: refurbish, reposition as class-only studios, or close"],
              ],
            },
            {
              type: "text",
              md: `### Rules for a useful SWOT

- **Be specific and evidence-based.** "Good people" is not a strength; "trainers with an average of eight years' experience and 90% member satisfaction" is.
- **Strengths are relative.** Something is only a strength if it's better than competitors' or valued by customers.
- **Keep it short.** Three to five items per box forces prioritisation.
- **Always finish with options and choices.** If your SWOT doesn't lead to decisions, it wasn't worth doing.`,
            },
            {
              type: "reflection",
              key: "strategy-swot",
              prompt: "Write one specific strength and one specific opportunity for your team or organisation. What option emerges when you combine them?",
            },
            {
              type: "takeaways",
              items: [
                "SWOT is only useful when it leads to options and choices, not lists.",
                "Strengths and weaknesses are internal; opportunities and threats are external.",
                "Cross the boxes (S×O, S×T, W×O, W×T) to generate strategic options.",
                "Be specific, evidence-based and brief; strengths only count relative to competitors.",
              ],
            },
          ],
        },
        {
          id: "from-strategy-to-priorities",
          title: "From strategy to priorities",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A strategy that lives only in a board pack achieves nothing. It has to be translated into a small number of priorities, backed by resources and measured in a way that shows whether it's working.

The most common failure here is **too many priorities**. When a leadership team agrees on fifteen, managers further down have to choose for themselves, and they choose differently. A good rule: **three to five strategic priorities** for the whole organisation, each with a clear owner.`,
            },
            {
              type: "framework",
              title: "A strategy on a page",
              intro: "If your strategy can't fit on one page, people won't remember it, and if they can't remember it, they can't use it.",
              steps: [
                { name: "Aim", description: "One sentence on what winning looks like, and by when." },
                { name: "Where we play and how we win", description: "Two or three sentences describing the core choices." },
                { name: "Three to five priorities", description: "The few things that must go right this year, each written as an outcome, not an activity." },
                { name: "Measures", description: "One or two measures per priority, mixing leading indicators (early signals) and lagging results." },
                { name: "What we will stop or not do", description: "Explicit trade-offs, so that everyone knows what's out." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Siyaphila Family Clinics' strategy on a page",
              md: `**Aim:** The most convenient quality GP option for working adults in our areas, growing patient visits 20% by end of next year.

**Where we play and how we win:** Working adults within 5 km of our clinics; we win on convenience (extended hours, guaranteed short waits) with consistent clinical quality.

**Priorities:**
1. Extended hours running profitably at four clinics.
2. Online booking used for at least 50% of appointments.
3. Three employer referral partnerships live.

**Measures:** Afternoon and evening utilisation; average wait time; share of online bookings; referrals per partner.

**What we won't do:** compete on price; open specialist services; open before 08:00 at low-demand sites.`,
            },
            {
              type: "text",
              md: `### Follow the money

The real test of whether a strategy is being executed is the budget. If the priorities are extended hours and online booking but most of the capital budget goes to refurbishing reception areas, the strategy is not being implemented, whatever the slides say.

When you review a budget, ask: **what percentage of discretionary spending goes to the strategic priorities?** In many organisations, the honest answer is uncomfortably low.`,
            },
            {
              type: "scenario",
              title: "The departmental wish lists",
              situation: `You're helping the COO of **Thandeka Pharmacies**, a 22-store chain in KwaZulu-Natal, prepare next year's capital budget of **R9 million**. The agreed strategy focuses on two priorities: growing clinic services (vaccinations, health screening) inside stores, and building the online repeat-prescription service.

Requests received: store refits (R5.5 million), clinic rooms in eight stores (R2.4 million), a prescription-app upgrade (R1.8 million), a new head-office HR system (R1.2 million) and new delivery scooters (R0.9 million). Total: R11.8 million.`,
              question: "What approach should you recommend?",
              options: [
                {
                  text: "Cut every request by about 24% so the total fits R9 million.",
                  quality: "poor",
                  feedback: "Across-the-board cuts feel fair but ignore strategy. They would underfund the two priorities while still funding non-priority work. Strategy should determine where money goes.",
                },
                {
                  text: "Fund clinic rooms (R2.4m), the app (R1.8m) and the scooters (R0.9m), which support the two priorities, first. Then allocate the remaining R3.9 million to the refits that matter most (for example, stores getting clinic rooms) and defer the HR system unless it is essential.",
                  quality: "best",
                  feedback: "This puts the strategy first: R5.1 million of R9 million goes directly to the priorities, and the scooters support prescription delivery. Refits are prioritised by how much they support the strategy, and the HR system must make its case. The budget now tells the same story as the strategy.",
                },
                {
                  text: "Fund the refits first, since stores generate all the revenue, and fit in the other items with whatever is left.",
                  quality: "poor",
                  feedback: "Store refits might be needed, but funding them first leaves just R3.5 million for everything else, which can't cover the clinic rooms and the app together. The budget would contradict the agreed strategy.",
                },
                {
                  text: "Ask each department to re-submit with stronger business cases, then fund the highest ROI items.",
                  quality: "ok",
                  feedback: "Better business cases help, and ROI matters. But ranking purely by ROI can still underfund strategic priorities whose payoff is longer-term, and it pushes the decision back without guidance. Start from the strategy, then use ROI to choose among the options that support it.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Translate strategy into three to five priorities, each with an owner and clear measures.",
                "A strategy on a page covers aim, core choices, priorities, measures and explicit trade-offs.",
                "Follow the money: the budget reveals whether a strategy is really being executed.",
                "Allocate resources by strategic priority first, then use ROI to choose among supporting options.",
              ],
            },
          ],
        },
        {
          id: "strategy-in-your-role",
          title: "Strategy in your role, and when to change course",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Strategy isn't only for executives. Every day, people throughout an organisation make choices that either reinforce or undermine its strategy: which customer request to prioritise, which supplier to use, which project to staff first, which metric to chase.

Three habits help you apply strategic thinking in any role.`,
            },
            {
              type: "framework",
              title: "Three strategic habits for any role",
              steps: [
                { name: "Translate the strategy for your team", description: "Explain in plain words what the organisation's where-to-play and how-to-win mean for your team's work. \"Because we win on reliability, our job is to get delivery-time variance down, not to be the cheapest.\"" },
                { name: "Test decisions against the strategy", description: "Before committing time or money, ask: does this strengthen how we win, or is it merely urgent or popular?" },
                { name: "Feed insight back up", description: "You see customers, competitors and operational realities that leaders may not. Share evidence about what's working and what isn't." },
              ],
            },
            {
              type: "text",
              md: `### When should a strategy change?

Strategies should be stable enough to build capabilities, which takes years, but not so rigid that they ignore a changed world. Changing direction every quarter is as damaging as never changing.

Signals that a strategy may need revisiting:

- **The diagnosis has changed.** A core assumption about customers, technology or regulation no longer holds.
- **Leading indicators are consistently off**, despite good execution. If the plan is being executed well and still isn't working, the plan may be wrong.
- **A competitor has changed the basis of competition.** For example, a new business model makes your advantage irrelevant.
- **Your best customers are behaving differently.** Changes among your most valuable customers matter more than complaints from marginal ones.

The key distinction is between **an execution problem** (the strategy is right, but we're not delivering it) and **a strategy problem** (we're delivering it well, but it's not working). The responses are very different.`,
            },
            {
              type: "table",
              caption: "Execution problem or strategy problem?",
              headers: ["Symptom", "Likely execution problem if…", "Likely strategy problem if…"],
              rows: [
                ["Sales below target", "Sites that follow the plan hit target; others don't", "Even the best-executing sites miss target"],
                ["Customers leaving", "Leavers cite service failures we can fix", "Leavers cite a new alternative that better meets their need"],
                ["Margins falling", "Costs have crept up through poor control", "Prices are falling across the industry because of a structural change"],
              ],
            },
            {
              type: "scenario",
              title: "Fix the execution or change the strategy?",
              situation: `You're a regional manager at **Bean & Brick**, now a chain of 30 coffee kiosks in office parks. The strategy is to be the fastest quality coffee for office workers. For six months, sales in your region have been 12% below target.

You check: speed and quality scores are the best in the company, and staff follow every process. But footfall in office parks is down about 25% since several large tenants moved to hybrid working with staff in the office three days a week. Kiosks in mixed-use areas near homes and gyms are growing.`,
              question: "What do you conclude and recommend?",
              options: [
                {
                  text: "It's an execution problem. Push the team harder with new promotions and loyalty offers to win back sales.",
                  quality: "poor",
                  feedback: "The evidence says execution is excellent. The best speed and quality in the company, with sales still falling, points to a changed environment. Promotions might boost sales briefly but won't fix a 25% fall in footfall.",
                },
                {
                  text: "It's likely a strategy problem: a core assumption (office workers present five days a week) has changed. Share the evidence with leadership and suggest testing kiosks in mixed-use locations while reviewing the office-park portfolio.",
                  quality: "best",
                  feedback: "You've correctly separated execution from strategy. The diagnosis behind where-to-play has shifted. Recommending a test rather than an immediate overhaul is sensible: the how-to-win (speed and quality) may still be right, but where to play needs revisiting. Feeding evidence upwards is exactly the role managers play in strategy.",
                },
                {
                  text: "Wait another six months. Hybrid working may reverse, and changing strategy too quickly is risky.",
                  quality: "ok",
                  feedback: "Avoiding knee-jerk changes is wise, and the trend could partly reverse. But waiting passively wastes six months of learning. You can keep the current strategy while testing alternatives cheaply, preparing options without abandoning the core.",
                },
                {
                  text: "Propose closing your region's office-park kiosks immediately.",
                  quality: "poor",
                  feedback: "Footfall is down 25%, not to zero, and some kiosks may still be profitable. Closing everything immediately overreacts before testing alternatives or analysing which sites still work.",
                },
              ],
            },
            {
              type: "reflection",
              key: "strategy-role-habit",
              prompt: "Which of the three strategic habits (translate, test, feed back) could you practise more in your current role? Describe one specific situation in the next month where you could apply it.",
            },
            {
              type: "takeaways",
              items: [
                "Strategy is lived in everyday choices; translate it for your team and test decisions against it.",
                "Feed evidence from customers and operations back to leaders.",
                "Revisit strategy when the diagnosis changes or good execution still fails, not every quarter.",
                "Distinguish execution problems from strategy problems; they need different responses.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5q1",
          prompt: "Which of these is a well-written strength in a SWOT analysis?",
          options: [
            "\"Our people are our greatest asset\"",
            "\"We have a strong brand\"",
            "\"Average delivery time of 1.8 days against an industry average of 3.5 days, cited by 60% of customers as their reason for choosing us\"",
            "\"We are committed to excellence\"",
          ],
          correctIndex: 2,
          explanation: "A useful strength is specific, evidence-based and relative to competitors, and customers value it. The others are generic statements that any organisation could claim.",
        },
        {
          id: "m5q2",
          prompt: "A company's strategy emphasises digital self-service, but 80% of this year's discretionary budget goes to expanding call-centre capacity. What does this most likely indicate?",
          options: [
            "The strategy is being implemented through a phased approach",
            "Call centres are part of digital strategy",
            "The budget is too small",
            "The budget contradicts the stated strategy, so the strategy is not really being executed",
          ],
          correctIndex: 3,
          explanation: "Follow the money: resource allocation shows the strategy actually being pursued. If the budget heavily favours the opposite of the stated priority, the strategy exists on paper only, unless there is a clear, temporary reason that has been explained.",
        },
        {
          id: "m5q3",
          prompt: "A retailer is consistently missing targets in all regions, even at stores rated best for execution. What is the most likely conclusion?",
          options: [
            "There may be a strategy problem: the plan is being delivered well but isn't working",
            "Store managers need more training",
            "Targets were set too low",
            "It is an execution problem that requires closer monitoring",
          ],
          correctIndex: 0,
          explanation: "When even excellent execution fails to deliver results, the issue is more likely the strategy (a wrong assumption about customers, competitors or the market) than how it is being carried out.",
        },
        {
          id: "m5q4",
          prompt: "Using the TOWS approach, a firm combines its strength (an excellent engineering team) with a threat (cheaper imported products). Which option fits that combination?",
          options: [
            "Expand into a new country where demand is growing",
            "Use the engineering team to offer customised products and fast technical support that imports can't match",
            "Hire more engineers to fix weaknesses in product quality",
            "Exit the market before imports take over",
          ],
          correctIndex: 1,
          explanation: "Strength × threat options use what you're good at to defend against an external threat. Customisation and support play to the engineering strength in ways that low-cost imports struggle to copy. Option A is an S×O idea, C addresses a weakness, and D is a W×T retreat.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "A regional insurer's new strategy says: \"We will be the customer's first choice, delivering innovative solutions and operational excellence.\" What is the most important improvement you would suggest?",
        options: [
          "Add a revenue target so progress can be measured",
          "Make explicit choices: which customers and products to focus on, how to win with them, and what not to do",
          "Add more detail on the innovation programme",
          "Shorten it so it is easier to remember",
        ],
        correctIndex: 1,
        explanation: "The statement contains aspirations that rule nothing out. Without where-to-play, how-to-win and what-not-to-do choices, it cannot guide decisions. A target alone would still leave it without a strategy.",
      },
      {
        id: "fq2",
        prompt: "A medical-supplies distributor finds that three hospital groups make up 70% of its revenue, products are similar across competitors, and new online distributors are entering. Which strategic response best addresses the most powerful forces?",
        options: [
          "Diversify the customer base towards independent clinics and add services (such as stock management) that raise switching costs",
          "Cut prices to defend share with the three groups",
          "Increase advertising to build brand awareness",
          "Wait to see whether the new entrants succeed",
        ],
        correctIndex: 0,
        explanation: "Buyer power is the dominant force, with rivalry and entry adding pressure. Reducing dependence on a few powerful buyers and adding services that raise switching costs tackles the root causes. Cutting prices feeds the buyers' power.",
      },
      {
        id: "fq3",
        prompt: "Shop A (a discounter) has a basket of R250 at 16% gross margin and operating costs of R30 per basket. Shop B has a basket of R380 at 30% gross margin and operating costs of R95 per basket. What is each shop's operating profit per basket?",
        options: [
          "A: R40; B: R114",
          "A: R30; B: R95",
          "A: R10; B: R29",
          "A: R10; B: R19",
        ],
        correctIndex: 3,
        explanation: "A: R250 × 16% = R40 gross profit − R30 = R10. B: R380 × 30% = R114 − R95 = R19. Both can be viable with very different models, provided each keeps its choices consistent. R40 and R114 are gross profit before operating costs.",
      },
      {
        id: "fq4",
        prompt: "A boutique hotel competes on personalised service and local character. Head office proposes centralising guest communication in an automated contact centre to cut costs by R400 000 a year. What is the main strategic risk?",
        options: [
          "The saving might be smaller than forecast",
          "Staff may resist the change",
          "It undermines the differentiation the hotel's customers pay a premium for",
          "Technology projects often run late",
        ],
        correctIndex: 2,
        explanation: "The hotel wins on personal service. A cost saving that erodes that advantage may reduce the premium guests are willing to pay by far more than R400 000. The other risks are real but operational; the strategic risk is undermining how the hotel wins.",
      },
      {
        id: "fq5",
        prompt: "Which capability is most likely to pass all four VRIO tests for a fictional South African insurance broker?",
        options: [
          "Exclusive, long-standing relationships and a claims-support team that 400 farming co-operatives rely on, built over 25 years",
          "A modern website with online quotes",
          "Competitive commission rates",
          "A recently launched social-media campaign",
        ],
        correctIndex: 0,
        explanation: "Deep relationships and specialised support built over decades are valuable, rare, hard to copy and embedded in how the firm operates. Websites, rates and campaigns are easily matched by rivals.",
      },
      {
        id: "fq6",
        prompt: "Using weights of 30% for attractiveness and 70% for ability to win, Segment X scores 5 and 2, Segment Y scores 3 and 4. Which should be preferred on this matrix, and what does it suggest?",
        options: [
          "X (2.9), because it is the more attractive segment",
          "They are tied, so either is acceptable",
          "Y (3.7), because the organisation is much better placed to win there",
          "X (2.9), because high attractiveness compensates for weaker capabilities",
        ],
        correctIndex: 2,
        explanation: "X = 0.3 × 5 + 0.7 × 2 = 1.5 + 1.4 = 2.9. Y = 0.3 × 3 + 0.7 × 4 = 0.9 + 2.8 = 3.7. Y wins clearly. An attractive segment you can't win in is a trap.",
      },
      {
        id: "fq7",
        prompt: "Option P costs R2 million, with a 60% chance of R6 million profit. Option Q costs R2 million, with a 20% chance of R16 million profit. Otherwise both yield nothing. Which statement is correct?",
        options: [
          "Q is better because its payoff is much larger",
          "They have equal expected value",
          "P is better because its probability is above 50%",
          "P has an expected net of R1.6 million and Q of R1.2 million, and Q also loses money 80% of the time",
        ],
        correctIndex: 3,
        explanation: "P: 0.6 × R6m = R3.6m − R2m = R1.6m. Q: 0.2 × R16m = R3.2m − R2m = R1.2m. P has the higher expected net value and a much lower chance of losing the investment. Probability above 50% isn't the reason on its own; it's the full calculation.",
      },
      {
        id: "fq8",
        prompt: "A mid-sized packaging manufacturer is considering four growth moves. Which carries the highest risk under the Ansoff logic?",
        options: [
          "Selling more existing packaging to current food clients",
          "Launching a new compostable packaging line for current food clients",
          "Selling existing packaging to cosmetics companies",
          "Starting a logistics business serving retailers",
        ],
        correctIndex: 3,
        explanation: "A logistics business is a new product for a new market: diversification, with the least connection to existing capabilities and customers. The others are penetration, product development and market development respectively.",
      },
      {
        id: "fq9",
        prompt: "Your firm's strategy focuses on mid-sized manufacturers. A large retailer offers a contract worth 15% of annual revenue, needing a dedicated team for two years. Your team has no spare capacity. Which response best reflects strategic discipline?",
        options: [
          "Accept, because 15% revenue growth is too good to miss",
          "Accept and staff it with whoever is available",
          "Run the opportunity through the strategic filter: what it displaces, whether it builds or dilutes advantage, and whether it beats the best use of the capacity. Decline or accept deliberately with clear limits",
          "Decline automatically, because it is outside the strategy",
        ],
        correctIndex: 2,
        explanation: "Strategic discipline isn't automatic refusal; it is a deliberate assessment of fit and opportunity cost. Sometimes off-strategy work is worth taking (for example, to fund the core), but only as a conscious choice with limits. Taking it by default or staffing it with whoever is available is how focus erodes.",
      },
      {
        id: "fq10",
        prompt: "A SWOT for a regional bus operator lists: strength, reliable on-time record; opportunity, municipalities seeking contracted school transport. Which is the strongest S×O option?",
        options: [
          "Cut fares to compete with taxis",
          "Bid for school transport contracts using the on-time record as the core selling point",
          "Upgrade the ticketing system",
          "Reduce routes in low-demand areas",
        ],
        correctIndex: 1,
        explanation: "S×O options use a strength to capture an opportunity. Reliability matters enormously to parents and municipalities for school transport, so it's a natural advantage in those bids. The other options don't connect the specific strength and opportunity.",
      },
      {
        id: "fq11",
        prompt: "A chain's strategy has three priorities. In the budget, 65% of discretionary capital goes to projects unrelated to any of them. As a manager asked for input, what is the most useful point to make?",
        options: [
          "Resource allocation should reflect the priorities. Either the budget should shift, or the priorities don't reflect what the business really intends",
          "The budget is fine as long as the total is within limits",
          "Priorities are long-term, so spending can follow later",
          "Each department should cut its requests equally",
        ],
        correctIndex: 0,
        explanation: "Follow the money. When most discretionary spending goes elsewhere, the stated strategy isn't being executed. Raising this constructively forces a useful choice: realign the budget, or be honest about the real priorities.",
      },
      {
        id: "fq12",
        prompt: "A courier firm's strategy is to win on next-day reliability. On-time performance is the best in the industry, yet it is losing business customers. Exit interviews show they are moving to rivals offering same-day delivery at a similar price. What is the best diagnosis?",
        options: [
          "An execution problem: reliability needs to improve further",
          "A pricing problem: cut prices to win back customers",
          "A strategy problem: a competitor has changed the basis of competition, so how-to-win needs revisiting",
          "A marketing problem: customers don't know about the firm's reliability",
        ],
        correctIndex: 2,
        explanation: "Execution is excellent, and customers are leaving for a different offer, not over failures. A rival has moved the basis of competition from next-day reliability to same-day speed. That calls for revisiting the strategy (perhaps adding same-day in key areas or focusing on segments that value next-day reliability), not working harder at the current one.",
      },
    ],
  },
};

export default course;
