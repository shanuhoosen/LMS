import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "cross-functional-collaboration",
  description: `Almost everything valuable in a business crosses a boundary. A customer order touches sales, credit control, the warehouse, logistics and finance before the cash arrives. A product launch needs marketing, product, legal, IT and operations to move together. Yet each of those teams has its own targets, its own vocabulary and its own sense of what "urgent" means. The result is familiar: handoffs that drop, meetings that go in circles, and colleagues who each believe the other team is the problem.

**Cross-functional Collaboration** is a practical foundation course for anyone who needs other teams to get their work done. You will learn why smart people in different functions see the same problem so differently, how to build a shared goal that each team can sign up to, and how to design clean handoffs and decision rules so work doesn't fall between the cracks. You will practise translating your request into the language of the team you need, asking for help when you have no authority, and escalating constructively when two teams are genuinely stuck.

The course uses realistic cases from South African and global organisations, from a delayed product launch to a stand-off between sales and the warehouse, with interactive scenarios that let you choose what to say and see the consequences. You will leave with simple tools you can use on Monday: a one-page team charter, a handoff checklist and a script for a joint escalation.`,
  outcomes: [
    "Explain how different functions' goals, measures and time horizons shape their behaviour",
    "Build a shared goal and a simple team charter for a cross-functional piece of work",
    "Design clear roles, interfaces and handoffs so work doesn't fall between teams",
    "Frame requests in the language and priorities of other functions",
    "Run cross-functional meetings and decisions that stick, including in hybrid and remote teams",
    "Diagnose and resolve tension between teams, and escalate jointly when needed",
  ],
  audience: [
    "Early- and mid-career professionals who depend on other teams to deliver",
    "Team members joining their first cross-functional project or working group",
    "Specialists (in IT, finance, HR, operations or marketing) who want to be better partners to the business",
    "New team leads who must coordinate with peer teams",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "why-it-is-hard",
      title: "Why working across teams is hard",
      summary: "Understand why capable people in different functions see the same situation differently, and what silos really cost the business in time, money and customers.",
      lessons: [
        {
          id: "different-lenses",
          title: "Different goals, different lenses",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `When two teams clash, it is tempting to conclude that the other team is difficult, slow or doesn't care. Occasionally that's true. Far more often, both teams are behaving rationally given **what they are measured on, what they're responsible for and what they can see**.

Every function is designed to optimise something. Sales is rewarded for winning revenue, so it wants flexibility, speed and saying yes to customers. Finance is responsible for controls and cash, so it wants predictability and evidence. Operations must deliver reliably at the lowest cost, so it wants stable plans and fewer exceptions. Legal and compliance must protect the organisation from risk, so they want time to review. Each of these is a legitimate and necessary goal. The tension between them is built into how organisations work.`,
            },
            {
              type: "table",
              caption: "How functions tend to see the world",
              headers: ["Function", "Typically measured on", "Time horizon", "What 'good' looks like", "Common frustration with others"],
              rows: [
                ["Sales", "Revenue, new clients, quota", "This month or quarter", "Deal closed, customer happy", "\"Operations always says no.\""],
                ["Operations", "Cost per unit, on-time delivery, safety", "This week, this shift", "Stable, efficient, no surprises", "\"Sales promises the impossible.\""],
                ["Finance", "Budget accuracy, cash, controls", "Month-end, year-end", "Numbers reconcile, no audit findings", "\"Nobody sends us what we need on time.\""],
                ["Marketing", "Leads, brand awareness, campaign results", "Campaign cycle", "Launch on time, message consistent", "\"Product changes things at the last minute.\""],
                ["IT", "Uptime, security, delivery against roadmap", "Release cycles, multi-year architecture", "Stable systems, no breaches", "\"Everyone wants it yesterday, and nobody wants to test.\""],
                ["HR", "Hiring time, retention, compliance", "Annual cycles, legal timelines", "Fair, consistent, compliant", "\"Managers only call us when it's a crisis.\""],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Fundamental attribution error",
              md: "Psychologists have long observed that we tend to explain other people's behaviour by their character (\"she's obstructive\") and our own by our circumstances (\"I was under pressure\"). In cross-functional work this bias is everywhere. Before you decide another team is the problem, ask: *what situation would make a reasonable person act this way?*",
            },
            {
              type: "text",
              md: `### Language and culture differ too

Teams also develop their own language. To a finance analyst, "revenue" may mean recognised revenue under accounting rules; to a salesperson it may mean the value of signed contracts. "Done" means something different to a developer ("code merged"), a tester ("passed testing") and a product owner ("customers can use it"). Many cross-functional arguments are really definitional misunderstandings.

Functional cultures differ in style as well. Engineers may value precision and debate; sales teams may value energy and relationships; legal may value caution and written records. None is wrong. But if you approach every team in your own style, you will create friction without meaning to.`,
            },
            {
              type: "scenario",
              title: "The credit-check delay",
              situation: `You are a sales manager at Umoya Industrial Supplies. A new customer wants to place a R1.6 million order this week. Credit control, led by Farida Hassan, says it needs five working days and two years of audited financials before approving credit. Your sales rep says, "Credit control is killing this deal. They don't care about sales."`,
              question: "What is the most useful way to see the situation?",
              options: [
                {
                  text: "Credit control is being bureaucratic; ask your director to override them.",
                  quality: "poor",
                  feedback: "This assumes bad intent and goes over Farida's head. Credit control exists to prevent bad debt, which on a R1.6 million order could wipe out the profit on many other deals. An override damages the relationship and may expose the company to real risk.",
                },
                {
                  text: "Farida is managing bad-debt risk, which she's measured on. Ask her what would let her assess the risk faster, for example a smaller first order, a deposit or a credit-bureau report.",
                  quality: "best",
                  feedback: "This recognises credit control's legitimate goal and looks for options that serve both teams: you protect the deal, she protects the company from bad debt. It also builds a relationship you'll need for future deals.",
                },
                {
                  text: "Accept the five days and tell the customer there's nothing you can do.",
                  quality: "ok",
                  feedback: "It respects the process, but you haven't explored whether there are faster ways to manage the same risk. You may lose a deal that could have been structured safely.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Functions behave differently because they are measured on and responsible for different things.",
                "Tension between functions is built into organisations and is often healthy.",
                "Watch for the attribution error: ask what situation would make a reasonable person act this way.",
                "Check definitions; many arguments are about different meanings of the same word.",
              ],
            },
          ],
        },
        {
          id: "cost-of-silos",
          title: "What silos really cost",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A **silo** is a team that optimises its own performance at the expense of the whole. Silos are rarely created deliberately. They emerge when teams are measured separately, sit separately and rarely talk until something goes wrong.

The cost of silos doesn't show up neatly on any one team's report, which is exactly why it persists. It shows up in the gaps between teams: in delays, rework, duplicated effort and frustrated customers.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Following an order through the business",
              md: `At a mid-sized furniture manufacturer in KwaZulu-Natal, an analyst traced a typical customer order from quote to cash:

- Sales took **2 days** to issue the quote.
- The order then waited **4 days** for credit approval because sales hadn't sent the customer's details.
- Production planning received the order **3 days** later, because it sat in a shared inbox.
- Manufacturing took **6 days**.
- Delivery waited **5 days** for a full truckload.
- Invoicing happened **7 days** after delivery because proof-of-delivery documents came back slowly.

Total: 27 days from quote to invoice. Only **8 days** were actual work. The other 19 days were waiting at handoffs between teams. Every team was performing reasonably on its own measures. The customer and the cash flow were not.`,
            },
            {
              type: "text",
              md: `### Where the costs appear

- **Speed:** work waits in queues between teams. In many processes, waiting time is far greater than working time.
- **Cash:** slow handoffs delay invoicing and collection. At a company with R200 million in annual revenue, collecting cash ten days faster frees up roughly R5.5 million in working capital.
- **Quality:** information is lost or distorted at each handoff, leading to errors and rework.
- **Customer experience:** customers experience the whole process, not individual teams. They don't care whose fault the delay is.
- **Engagement:** people become frustrated when they can't get things done, and good staff leave.

### Collaboration is not the same as more meetings

The answer to silos is not to involve everyone in everything. Too much collaboration is also costly: endless meetings, slow decisions and diluted accountability. The goal is **the right collaboration at the right points**: clear shared goals, clean handoffs and quick ways to resolve issues. The rest of this course is about how to do that.`,
            },
            {
              type: "framework",
              title: "Spotting silo symptoms",
              steps: [
                { name: "Ping-pong", description: "Work or queries bounce between teams, each saying it's the other's responsibility." },
                { name: "Shadow systems", description: "Teams keep their own spreadsheets or trackers because they don't trust the shared system or the other team's data." },
                { name: "Escalation by default", description: "Issues between peers routinely go up to managers rather than being solved directly." },
                { name: "Blame language", description: "Meetings focus on whose fault a problem is rather than how to fix it." },
                { name: "Surprise at launch", description: "A team learns about a change that affects it only when it goes live." },
              ],
            },
            {
              type: "scenario",
              title: "The shared inbox",
              situation: `You work in production planning. You notice that orders from sales often sit in a shared inbox for two or three days before anyone in your team picks them up, because each planner assumes someone else is handling them. Sales has started phoning planners directly, which disrupts everyone's work.`,
              question: "What is the best first step?",
              options: [
                {
                  text: "Ask sales to stop phoning and use the inbox properly.",
                  quality: "poor",
                  feedback: "Sales is phoning because the inbox isn't working. Asking them to rely on it without fixing the underlying problem will increase frustration on both sides.",
                },
                {
                  text: "Suggest to your manager a simple rule, such as a daily owner for the inbox and a same-day acknowledgement, and share it with sales so they know what to expect.",
                  quality: "best",
                  feedback: "This fixes the root cause (no clear ownership of the handoff) with a small, practical change and sets a clear expectation for the other team. It also reduces the phone calls without asking sales to trust a broken process.",
                },
                {
                  text: "Start checking the inbox yourself several times a day.",
                  quality: "ok",
                  feedback: "Personally stepping in helps in the short term and shows good intent, but it relies on you and doesn't fix the team's process. When you're on leave or busy, the problem returns.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cfc-silos",
              prompt: "Think of a process you're part of that crosses at least two teams. Where does work wait the longest? Which silo symptoms do you recognise?",
            },
            {
              type: "takeaways",
              items: [
                "Silos form when teams optimise their own measures at the expense of the whole.",
                "The cost of silos appears in the gaps between teams: delays, rework, cash and customer experience.",
                "In many processes, waiting time at handoffs exceeds actual working time.",
                "Aim for the right collaboration at the right points, not more meetings.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cfc-m1-q1",
          prompt: "The warehouse repeatedly refuses rush orders from sales. What is the most likely explanation?",
          options: [
            "Warehouse staff don't care about customers.",
            "The warehouse is measured on cost and reliability, and rush orders disrupt both.",
            "Sales and the warehouse report to different directors.",
            "Rush orders are against company policy.",
          ],
          correctIndex: 1,
          explanation: "Teams generally act rationally given their measures and responsibilities. Rush orders cost the warehouse overtime and disrupt planned work. Understanding this opens the way to solutions such as a limited daily rush capacity.",
        },
        {
          id: "cfc-m1-q2",
          prompt: "A developer says a feature is \"done\", but the product owner says it isn't. What is the most likely issue?",
          options: [
            "The developer is being dishonest.",
            "The product owner is moving the goalposts.",
            "The two teams have different definitions of \"done\".",
            "The feature has a bug.",
          ],
          correctIndex: 2,
          explanation: "Many cross-functional disagreements are definitional. Agreeing a shared definition of done (for example, tested and usable by customers) prevents this kind of conflict.",
        },
        {
          id: "cfc-m1-q3",
          prompt: "Which is the best sign that a process is suffering from silos?",
          options: [
            "Work spends far more time waiting between teams than being worked on.",
            "Teams have different managers.",
            "Each team has its own KPIs.",
            "Meetings include people from several departments.",
          ],
          correctIndex: 0,
          explanation: "Long waits at handoffs are a classic silo symptom: each team performs well on its own measures, but the end-to-end process is slow. Different managers and KPIs are normal and not problems in themselves.",
        },
        {
          id: "cfc-m1-q4",
          prompt: "What is the main risk of responding to silos by involving everyone in every decision?",
          options: [
            "It violates confidentiality.",
            "It reduces the number of handoffs too much.",
            "It increases functional expertise.",
            "It slows decisions and blurs accountability.",
          ],
          correctIndex: 3,
          explanation: "Over-collaboration has real costs: long meetings, slow decisions and diluted ownership. The aim is targeted collaboration at key points, with clear goals and handoffs.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "shared-purpose",
      title: "Building shared goals and clear roles",
      summary: "Create a shared goal that each function can commit to, capture it in a simple team charter, and design roles and handoffs so that work flows between teams instead of falling between them.",
      lessons: [
        {
          id: "shared-goals-and-charter",
          title: "Shared goals and the team charter",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Cross-functional teams often start with a task ("launch the new app", "reduce returns") but no shared understanding of what success means. Each function quietly brings its own definition. Marketing thinks success is a big launch; IT thinks it's a stable system; finance thinks it's staying within budget. These differences surface later, as conflict.

A **shared goal** is an outcome that every team involved can see as important, that requires them to work together, and that is measured at the level of the whole rather than any one team.`,
            },
            {
              type: "table",
              caption: "From functional to shared goals",
              headers: ["Functional goal", "Shared goal"],
              rows: [
                ["Marketing: launch campaign on 1 June", "20 000 active customers using the app by 31 August, with a rating of 4+ stars"],
                ["Warehouse: pick accuracy above 99%", "95% of orders delivered complete and on time"],
                ["Sales: R50 million new business", "R50 million new business at a gross margin of at least 32%, invoiced within five days of delivery"],
                ["IT: system live by year-end", "All branches processing claims on the new system by March, with processing time down 30%"],
              ],
            },
            {
              type: "text",
              md: `Notice that shared goals tend to be about **customer or business outcomes** rather than activities. They also often combine two dimensions that pull functions in different directions (revenue *and* margin, speed *and* accuracy), which forces the teams to manage the tension together rather than throw it over the wall.`,
            },
            {
              type: "framework",
              title: "A one-page team charter",
              intro: "Spend an hour at the start of any cross-functional effort agreeing these six things. Revisit them when the team changes or gets stuck.",
              steps: [
                { name: "Purpose", description: "Why this work matters to the business and to customers, in one or two sentences." },
                { name: "Shared goal and measures", description: "The outcome you're aiming for and how you'll know you've achieved it." },
                { name: "Scope", description: "What is in and, just as important, what is out." },
                { name: "Members and roles", description: "Who represents each function, what they bring and what they're accountable for." },
                { name: "Ways of working", description: "How often you'll meet, how you'll share updates, how decisions are made and how disagreements are escalated." },
                { name: "Function commitments", description: "What each team commits in time and resources, signed off by their manager so the commitment is real." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Get the managers to sign",
              md: "The most common reason cross-functional work stalls is that team members are pulled back into their 'day jobs'. If each member's line manager explicitly agrees to their time commitment in the charter, you have something to point to when priorities clash, and the manager has accepted the trade-off in advance.",
            },
            {
              type: "scenario",
              title: "The launch with five definitions of success",
              situation: `You've been asked to coordinate the launch of a new online ordering service at Fynbos Fresh, a grocery chain. At the first meeting, marketing talks about the launch campaign, IT about the platform go-live date, operations about store picking capacity, and finance about the R4 million budget. Everyone seems committed, but they're each describing a different project.`,
              question: "What should you do next?",
              options: [
                {
                  text: "Let each team work towards its own goal; you'll integrate the pieces later.",
                  quality: "poor",
                  feedback: "Separate goals almost guarantee conflict later, for example when marketing drives demand that store picking can't handle. The time to align is now, before plans are fixed.",
                },
                {
                  text: "Facilitate a session to agree a shared goal, such as a number of weekly orders fulfilled on time at a target cost per order, and build a one-page charter around it.",
                  quality: "best",
                  feedback: "A shared, outcome-based goal gives every function a reason to coordinate. Combining volume, service and cost makes the trade-offs visible and helps each team see how its work contributes.",
                },
                {
                  text: "Ask the sponsor to decide which team's goal is the priority.",
                  quality: "ok",
                  feedback: "The sponsor's input is valuable, but picking one function's goal as \"the priority\" tends to make the others feel secondary. A shared goal that includes several dimensions works better, ideally agreed with the sponsor.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Shared goals are about customer or business outcomes, not functional activities.",
                "Good shared goals often combine tensions (speed and accuracy, revenue and margin).",
                "A one-page charter covers purpose, goal, scope, roles, ways of working and commitments.",
                "Get line managers to sign off members' time commitments.",
              ],
            },
          ],
        },
        {
          id: "roles-and-handoffs",
          title: "Roles, interfaces and handoffs",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Even with a shared goal, cross-functional work fails at the **interfaces**: the points where work, information or decisions pass from one team to another. A handoff is like a relay baton change. The runners can be fast, but if the change is clumsy, the race is lost.

Most handoff failures come from one of three gaps: **unclear ownership** (who is responsible for this step?), **unclear inputs** (what exactly do I need from you, in what form?) or **unclear timing** (when will I get it, and what happens if it's late?).`,
            },
            {
              type: "framework",
              title: "The handoff checklist",
              intro: "For each important handoff between teams, agree answers to these questions together.",
              steps: [
                { name: "What is handed over?", description: "Define the deliverable precisely: \"a signed order form with customer VAT number, delivery address and credit reference\", not \"the order details\"." },
                { name: "What does 'ready' mean?", description: "Agree the quality standard the receiving team needs. Incomplete handoffs create rework and delays." },
                { name: "Who gives and who receives?", description: "Name the roles (and backups) on each side. A shared inbox without a named owner is not a handoff." },
                { name: "When and how?", description: "Agree timing, channel and system. \"Orders received by 2pm are processed the same day\" is a clear rule." },
                { name: "How is it confirmed?", description: "The receiver acknowledges receipt, so the giver knows the baton has passed." },
                { name: "What happens when something goes wrong?", description: "Agree how exceptions and urgent items are handled, and who to call." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Fixing the quote-to-cash handoffs",
              md: `Back at the furniture manufacturer, the cross-functional team applied the checklist to each handoff:

- Sales now submits a **standard order form** with all credit details; credit control commits to a decision within **one working day**.
- Production planning has a **named daily owner** for incoming orders and acknowledges each by 4pm.
- Logistics agrees to dispatch **part-loads** for orders over R250 000 rather than wait for a full truck.
- Drivers photograph signed delivery notes in an app, so invoicing can happen the **same day**.

Quote-to-invoice time fell from 27 days to 13. No team worked harder; the work simply stopped waiting.`,
            },
            {
              type: "text",
              md: `### Clarifying roles in cross-functional teams

Within a cross-functional team, people sometimes wear two hats: they represent their function's interests and contribute to the shared goal. It helps to make both explicit:

- "Lindiwe represents finance. She'll bring finance's requirements to the team **and** take decisions back to finance."
- "Raj leads the technical design. He is **accountable** for the architecture decision; marketing and operations are **consulted**."

Where decisions are contentious, a simple RACI (responsible, accountable, consulted, informed) for the five to ten most important decisions prevents most role confusion.`,
            },
            {
              type: "scenario",
              title: "The incomplete brief",
              situation: `You're in marketing at Ubuntu Mobile. You send the design team briefs for campaign materials, and they keep coming back with questions or missing the brand guidelines, adding a week to every job. The design lead, Chen Wei, tells you, "Half the briefs we get are missing basics like sizes, channels and deadlines."`,
              question: "What is the most effective way to fix this?",
              options: [
                {
                  text: "Work with Chen to agree a short brief template that defines what 'ready' looks like, and commit to sending only complete briefs.",
                  quality: "best",
                  feedback: "This fixes the handoff at its source by agreeing a clear definition of what is handed over. It reduces back-and-forth, speeds delivery and shows respect for the design team's time.",
                },
                {
                  text: "Ask the design team to phone you whenever anything is unclear.",
                  quality: "ok",
                  feedback: "Faster communication helps, but it treats the symptom rather than the cause. Every job still involves extra questions, and the knowledge stays in your head instead of in the process.",
                },
                {
                  text: "Escalate to your manager that design is too slow.",
                  quality: "poor",
                  feedback: "The delay is largely caused by incomplete briefs, so escalating would be unfair and damage the relationship. Chen has told you exactly what the problem is.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Cross-functional work most often fails at handoffs between teams.",
                "Handoff gaps are usually about unclear ownership, inputs or timing.",
                "Agree what is handed over, what 'ready' means, who gives and receives, when and how, and how exceptions are handled.",
                "Make members' dual roles (function representative and team contributor) explicit.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cfc-m2-q1",
          prompt: "Which is the best example of a shared cross-functional goal?",
          options: [
            "Marketing launches the campaign on 1 March.",
            "IT delivers the platform by 15 February.",
            "Finance keeps the project within R2 million.",
            "15 000 customers ordering online each week by June, with 97% of orders delivered complete and on time.",
          ],
          correctIndex: 3,
          explanation: "A shared goal describes a business or customer outcome that requires all functions to work together. The other options are single-function activities.",
        },
        {
          id: "cfc-m2-q2",
          prompt: "Why should line managers sign off their team members' commitments in a cross-functional team charter?",
          options: [
            "It makes the time commitment real and pre-agrees the trade-off with day-job priorities.",
            "It is legally required.",
            "It allows managers to control the project.",
            "It replaces the need for a project sponsor.",
          ],
          correctIndex: 0,
          explanation: "Members are often pulled back into their day jobs. A manager's explicit agreement gives the team something to refer to when priorities clash.",
        },
        {
          id: "cfc-m2-q3",
          prompt: "Orders often arrive at credit control without the information needed to assess them. Which part of the handoff checklist addresses this most directly?",
          options: [
            "Who gives and who receives",
            "What happens when something goes wrong",
            "What is handed over, and what 'ready' means",
            "How receipt is confirmed",
          ],
          correctIndex: 2,
          explanation: "The problem is the content and quality of the handoff. Defining exactly what must be provided, and the standard it must meet, prevents incomplete handoffs.",
        },
        {
          id: "cfc-m2-q4",
          prompt: "A shared inbox receives requests from three teams, but nobody is specifically responsible for it. What is the main handoff gap?",
          options: [
            "Unclear timing",
            "Unclear ownership",
            "Unclear quality standard",
            "Too many systems",
          ],
          correctIndex: 1,
          explanation: "Without a named owner, each person assumes someone else is handling the request. A daily owner or rota with an acknowledgement rule closes this gap.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "working-across-boundaries",
      title: "Working across boundaries day to day",
      summary: "The everyday skills of collaboration: translating your needs into other teams' priorities, asking for help without authority, and running meetings and decisions that work for cross-functional and hybrid teams.",
      lessons: [
        {
          id: "speaking-their-language",
          title: "Speaking the other team's language",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `When you need something from another team, your natural instinct is to explain why it matters to *you*: "I need this report by Thursday because my client meeting is on Friday." That's honest, but it gives the other person little reason to reorder their own priorities.

A more effective approach is to **frame your request in terms of what the other team cares about**: their goals, their risks, their measures. This isn't manipulation; it's making it easy for them to see why helping you also helps them or the organisation.`,
            },
            {
              type: "table",
              caption: "Reframing a request",
              headers: ["To this team", "Instead of…", "Try…"],
              rows: [
                ["Finance", "\"I need you to approve this spend quickly.\"", "\"This R120 000 spend avoids an estimated R400 000 in penalties if we miss the contract date. Here's the breakdown and the budget line.\""],
                ["IT", "\"Can you just add this field to the system?\"", "\"Adding this field would let us retire a manual spreadsheet that's caused two data errors this quarter. Happy to work out the testing with you.\""],
                ["Legal", "\"Can you sign this off by tomorrow?\"", "\"The client has accepted our standard terms except clause 9. Could you look at that clause specifically? It would let us sign by Friday.\""],
                ["Operations", "\"The client needs this urgently.\"", "\"This client is worth R3 million a year. Could we use one of the rush slots this week? I'll bring a forecast of their next three orders so you can plan.\""],
              ],
            },
            {
              type: "framework",
              title: "The cross-functional request",
              steps: [
                { name: "Context", description: "Briefly explain the business situation: the customer, deadline or problem." },
                { name: "Specific ask", description: "State exactly what you need, by when, and in what form. Vague asks get vague responses." },
                { name: "Why it matters to them", description: "Connect it to their goals, measures or risks, or to a shared goal." },
                { name: "Make it easy", description: "Do the preparatory work: supply the data, the draft, the template. Reduce their effort." },
                { name: "Invite constraints", description: "Ask what would make this difficult and what they need from you. Be open to a different solution." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Script: asking IT for help",
              md: `"Hi Sizwe. I've got a request and I'd like to make it as easy as possible for your team.

We're onboarding a new corporate client, Tshwane Medical Group, in three weeks. They need their staff to be able to log in using their own company accounts.

Could your team set that up for their 600 users before 15 March?

It's one of our biggest contracts this year, and doing it now avoids 600 password-reset calls to your service desk later.

I've attached their IT contact details and the technical requirements they sent. What would make this difficult on your side, and is there anything else you need from me?"`,
            },
            {
              type: "scenario",
              title: "The data request",
              situation: `You're a product manager preparing a pricing proposal for the executive team. You need three years of sales data broken down by region and customer type from the business intelligence team, led by Grace Mutasa. Her team is stretched, and their queue is three weeks long. Your proposal is due in eight days.`,
              question: "Which request is most likely to succeed?",
              options: [
                {
                  text: "\"Grace, this is for the exco, so I need it to jump the queue.\"",
                  quality: "poor",
                  feedback: "Pulling rank on behalf of senior people breeds resentment and doesn't help Grace manage her other commitments. If everything for exco jumps the queue, her team can never plan.",
                },
                {
                  text: "Send a ticket through the normal process and hope it's done in time.",
                  quality: "ok",
                  feedback: "Respecting the process is good, but you know the queue is longer than your deadline. Without a conversation, you're likely to miss the deadline or end up escalating at the last minute.",
                },
                {
                  text: "\"Grace, I'm preparing a pricing proposal for exco on the 14th. Could we talk about what's realistic? I could narrow it to the top three regions and two customer types, and I've drafted the exact fields I need.\"",
                  quality: "best",
                  feedback: "You explain the context, make the ask specific and easier to deliver, and invite Grace to tell you what's realistic. Narrowing the scope respects her constraints and makes a yes far more likely.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Frame requests in terms of the other team's goals, risks and measures.",
                "Be specific: what you need, by when, and in what form.",
                "Do the preparatory work to make it easy for them to say yes.",
                "Invite constraints, and be open to a different solution.",
              ],
            },
          ],
        },
        {
          id: "influence-without-authority",
          title: "Asking for help when you have no authority",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `In cross-functional work you usually depend on people who don't report to you. You can't instruct them, and escalating every time you need something will quickly wear out your manager's patience and your reputation.

What you *can* do is build the kind of relationships in which people want to help you. Three things make the biggest difference: **reciprocity**, **reliability** and **recognition**.`,
            },
            {
              type: "framework",
              title: "The three Rs of cross-functional influence",
              steps: [
                { name: "Reciprocity", description: "People help those who help them. Look for ways to be useful to other teams before you need something: share information, give early warning of changes that will affect them, help with their requests promptly." },
                { name: "Reliability", description: "Deliver what you say, when you say. If you commit to sending a complete brief by 10am, send it by 10am. Reliability is the reason other teams prioritise your requests." },
                { name: "Recognition", description: "Credit other teams publicly and specifically when they help. A short email to someone's manager (\"Grace's team turned around the data in four days and it shaped our pricing decision\") costs you nothing and builds enormous goodwill." },
              ],
            },
            {
              type: "text",
              md: `### Build the network before you need it

The worst time to meet someone in another team is when you urgently need their help. Invest in cross-functional relationships while things are calm:

- Spend a morning with a team whose work affects yours, such as the call centre, the warehouse or the finance close team. Ask what makes their job harder.
- Invite a counterpart for coffee or a virtual chat with no agenda except to understand their priorities.
- When you join a new role, make a list of the five teams you depend on most and meet someone in each within your first month.

### Make it easy to say yes, and safe to say no

Pressuring people often produces a reluctant yes that turns into a missed commitment. It's better to make your request clear, give a real option to decline or renegotiate, and then hold both of you to what's agreed. "If Thursday isn't possible, tell me and we'll work out a plan B" invites honesty.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Cross-cultural note",
              md: "In some cultures and organisations, it is uncomfortable to refuse a request openly, especially from someone more senior or from another department. A 'yes' may mean 'I hear you' rather than 'I commit'. If you're working across cultures, make it explicitly safe to raise constraints (\"What might get in the way?\") and confirm commitments in writing.",
            },
            {
              type: "scenario",
              title: "The colleague who always says yes",
              situation: `You're coordinating a project with the procurement team in your company's Nairobi office. Your counterpart, Wanjiru Kamau, agrees to every request in your weekly calls but has missed three of the last four deadlines. Your manager suggests copying Wanjiru's boss on your next email "to apply some pressure".`,
              question: "What is the best approach?",
              options: [
                {
                  text: "Copy Wanjiru's boss as your manager suggests.",
                  quality: "poor",
                  feedback: "Escalating publicly before understanding the problem may embarrass Wanjiru and damage the relationship. If her workload or unclear priorities are the cause, pressure won't fix it.",
                },
                {
                  text: "Have a one-to-one call, ask what's making the deadlines hard, and agree realistic dates together, confirmed in writing.",
                  quality: "best",
                  feedback: "Her pattern suggests she may be finding it difficult to say no or flag constraints. A private, curious conversation makes it safe to be honest. Agreeing realistic dates in writing improves reliability for both of you.",
                },
                {
                  text: "Build extra buffer into your plan and stop relying on her deadlines.",
                  quality: "ok",
                  feedback: "Planning for risk is sensible, but it works around the problem rather than addressing it. The relationship and the process stay unreliable.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cfc-network",
              prompt: "List the three teams outside your own that you depend on most. For each, what is one thing you could do this month to be more useful to them before you next need their help?",
            },
            {
              type: "takeaways",
              items: [
                "Without authority, influence comes from reciprocity, reliability and recognition.",
                "Build cross-functional relationships before you need them.",
                "Make it easy to say yes and safe to say no; a reluctant yes often becomes a missed commitment.",
                "Across cultures, explicitly invite constraints and confirm commitments in writing.",
              ],
            },
          ],
        },
        {
          id: "meetings-and-decisions",
          title: "Meetings and decisions that stick",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Cross-functional meetings have a bad reputation, often deservedly. They tend to be too long, have too many people, and end without clear decisions. The cost is real: ten people in a one-hour meeting that achieves nothing represents a day and a half of salaried time.

Good cross-functional meetings are **purposeful, well-prepared and end with clear decisions and actions**. Many updates don't need a meeting at all.`,
            },
            {
              type: "table",
              caption: "Choosing the right format",
              headers: ["Purpose", "Best format", "Why"],
              rows: [
                ["Share status updates", "Written update or shared tracker", "People can read in two minutes what takes 20 minutes to say"],
                ["Make a decision", "Short meeting with decision-makers and key contributors only", "Discussion and trade-offs need live conversation"],
                ["Solve a complex problem", "Workshop with the people closest to the problem", "Diverse perspectives generate better solutions"],
                ["Resolve a conflict between two teams", "Small meeting with the two leads, possibly a facilitator", "Easier to be candid in a small group"],
                ["Build relationships", "Informal session, site visit, shared lunch", "Trust is built through interaction, not agendas"],
              ],
            },
            {
              type: "framework",
              title: "Making decisions stick",
              steps: [
                { name: "Agree how you'll decide", description: "Before discussing, agree the decision rule: does one person decide after consulting, does the group need consensus, or is it a vote? Ambiguity here causes most post-meeting disputes." },
                { name: "Get the right people", description: "Make sure whoever is accountable is present, along with those whose input is essential. If key functions are missing, the decision will be reopened." },
                { name: "Surface disagreement in the room", description: "Ask explicitly: \"What concerns haven't we heard yet?\" Silent disagreement in the meeting becomes active resistance afterwards." },
                { name: "Confirm the decision and actions", description: "End by stating the decision, who does what by when, and who will communicate it to whom." },
                { name: "Record and share", description: "Send a short written summary within 24 hours. Decisions without records get remembered differently." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Hybrid and remote teams",
              md: `Cross-functional teams are often spread across offices, cities and time zones. A few habits help:

- **Remote-first meetings:** if one person is remote, run the meeting as though everyone is; this means each person on their own screen, with shared documents.
- **Rotate inconvenient times** across time zones rather than always disadvantaging the same team.
- **Default to written:** shared trackers and short written updates help people in different locations and those working in a second language.
- **Load-shedding plan:** in South Africa, agree a back-up for when someone loses power or connectivity: a dial-in number, a shared doc they can update later, a nominated note-taker.`,
            },
            {
              type: "scenario",
              title: "The decision that won't stay made",
              situation: `For the third time in a month, your cross-functional team has "agreed" on the go-live date for a new HR system, only for the payroll manager, Jacques Botha, to reopen it at the next meeting. He usually says little in meetings and raises concerns by email afterwards.`,
              question: "What is the best way to prevent this happening again?",
              options: [
                {
                  text: "Ask the sponsor to instruct Jacques to accept the team's decisions.",
                  quality: "poor",
                  feedback: "Jacques may have legitimate payroll concerns (payroll errors affect every employee). Silencing him risks a bad decision and won't build his commitment.",
                },
                {
                  text: "Before the next meeting, speak with Jacques to understand his concerns, and in the meeting explicitly invite unresolved concerns before confirming the decision rule and the date.",
                  quality: "best",
                  feedback: "Jacques may be uncomfortable raising concerns in a group. Speaking first one-to-one, then making it explicit in the meeting that now is the time to raise concerns, surfaces disagreement before the decision rather than after.",
                },
                {
                  text: "Stop discussing the date in meetings and decide it by email.",
                  quality: "ok",
                  feedback: "Email may suit Jacques's style, but it can make trade-offs harder to work through and may exclude others. The underlying issue is that concerns aren't surfacing at the right time.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Use written updates for status; reserve meetings for decisions, problem-solving and relationships.",
                "Agree the decision rule before discussing the decision.",
                "Explicitly surface disagreement in the room, and follow up one-to-one with quieter members.",
                "Confirm decisions and actions in writing within 24 hours.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cfc-m3-q1",
          prompt: "You need legal to review a contract quickly. Which request is most effective?",
          options: [
            "\"Please review the attached contract urgently.\"",
            "\"The client wants to sign by Friday. Could you sign off on the contract by Thursday?\"",
            "\"The client has accepted our standard terms except clause 9. Could you review just that clause by Thursday so we can sign Friday?\"",
            "\"My director has asked for this to be prioritised.\"",
          ],
          correctIndex: 2,
          explanation: "This gives context, makes a specific and narrow request, and reduces legal's effort by pointing to exactly what needs review. The others are vague, increase effort or rely on pulling rank.",
        },
        {
          id: "cfc-m3-q2",
          prompt: "Which action best builds influence with a team you depend on but don't manage?",
          options: [
            "Publicly thanking them, with specifics, when they help you, including to their manager.",
            "Copying their manager on all requests.",
            "Setting tight deadlines to show urgency.",
            "Only contacting them when you have a request.",
          ],
          correctIndex: 0,
          explanation: "Specific, public recognition builds goodwill and makes people more willing to help again. The other options create pressure or treat the relationship as purely transactional.",
        },
        {
          id: "cfc-m3-q3",
          prompt: "Your cross-functional team spends 40 minutes each week going round the table with status updates. What is the best improvement?",
          options: [
            "Shorten the meeting to 20 minutes.",
            "Ask only managers to attend.",
            "Cancel the meeting entirely.",
            "Move status updates to a shared tracker and use the meeting for decisions and problems.",
          ],
          correctIndex: 3,
          explanation: "Status updates are faster to read than to hear. Using live time for decisions and issues makes the meeting valuable. Cancelling entirely may lose the chance to resolve issues together.",
        },
        {
          id: "cfc-m3-q4",
          prompt: "A team agrees a decision in a meeting, but it is repeatedly reopened afterwards. What is the most likely root cause?",
          options: [
            "The meeting was too short.",
            "Disagreements were not surfaced in the meeting, or the decision rule was unclear.",
            "The decision was wrong.",
            "Too many people attended.",
          ],
          correctIndex: 1,
          explanation: "Decisions are reopened when people don't voice concerns at the time or don't accept how the decision was made. Agreeing the decision rule and explicitly inviting concerns prevents this.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "when-collaboration-breaks-down",
      title: "When collaboration breaks down",
      summary: "Diagnose the real causes of tension between teams, resolve them peer-to-peer where possible, escalate jointly and constructively when needed, and build habits that keep collaboration healthy.",
      lessons: [
        {
          id: "tension-between-teams",
          title: "Diagnosing and resolving tension between teams",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Some tension between functions is healthy: it is how organisations balance growth and control, speed and quality. But when tension turns into a stand-off, with teams blaming each other, withholding information or refusing to cooperate, the business suffers.

As with any conflict, the first step is to **diagnose the cause**. Tension between teams usually comes from one or more of four sources.`,
            },
            {
              type: "framework",
              title: "Four sources of cross-team tension",
              steps: [
                { name: "Goals", description: "The teams are measured on conflicting things (sales on volume, credit on bad debt). Fix: find or create a shared goal; ask leaders to align measures." },
                { name: "Resources", description: "The teams compete for the same scarce people, budget or capacity. Fix: make the trade-off visible and get a clear prioritisation from the right level." },
                { name: "Process", description: "Handoffs, roles or decision rights are unclear. Fix: apply the handoff checklist; clarify who decides." },
                { name: "Relationships", description: "History, perceived disrespect or personality clashes. Fix: direct conversation, rebuilding trust through small commitments, sometimes a facilitator." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Don't mistake structure for personality",
              md: "Relationship problems are the most visible, but they are often a *symptom* of goal, resource or process problems. Two managers who \"can't stand each other\" may simply be in an impossible structural position. Fix the structure, and the relationship often improves.",
            },
            {
              type: "text",
              md: `### Resolve it peer-to-peer first

Most cross-team tension can be resolved by the people closest to it, if they talk directly. A useful structure for that conversation:

1. **Start with the shared goal.** "We both want these orders delivered on time and paid for."
2. **Describe the problem as a joint one.** "Orders are taking 12 days to clear credit, and we're both getting complaints."
3. **Understand their side first.** "What's making it hard from your end?"
4. **Share your constraints.** "On our side, customers are threatening to go to a competitor."
5. **Generate options together.** "What if we agreed a fast track for existing customers with a good payment record?"
6. **Agree and review.** "Let's try it for a month and look at the numbers together."`,
            },
            {
              type: "scenario",
              title: "Sales versus the warehouse",
              situation: `At Kalahari Distributors, the sales team and the warehouse are at war. Sales says the warehouse is slow and inflexible; the warehouse says sales sends rush orders every day, with incomplete details, and then complains when they're late. The two managers, Lebo Phiri (sales) and Ricardo Fernandes (warehouse), now communicate mainly through angry emails copied to the regional director. You are a sales team lead.`,
              question: "What is the most constructive action you can take?",
              options: [
                {
                  text: "Gather data on late orders to prove that the warehouse is the bottleneck.",
                  quality: "ok",
                  feedback: "Data helps, but if it is gathered to win an argument it will be seen as an attack and countered with the warehouse's own data. Gathering data *jointly* would be far more powerful.",
                },
                {
                  text: "Suggest that you and a warehouse supervisor jointly track ten recent orders end to end, then share what you learn with Lebo and Ricardo.",
                  quality: "best",
                  feedback: "Working on facts together shifts the conversation from blame to process. The exercise will likely reveal problems on both sides (rush orders, incomplete details, capacity) and gives both managers a shared picture to act on.",
                },
                {
                  text: "Stay out of it; it's between the managers.",
                  quality: "poor",
                  feedback: "Conflict at manager level affects everyone and the customers most of all. As a team lead you have relationships and access that can help. Doing nothing lets the stand-off continue.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Cross-team tension comes from goals, resources, process or relationships.",
                "Relationship problems are often symptoms of structural problems.",
                "Resolve peer-to-peer first: start with the shared goal and treat the problem as joint.",
                "Gather facts together rather than to win an argument.",
              ],
            },
          ],
        },
        {
          id: "escalating-and-sustaining",
          title: "Escalating well and sustaining collaboration",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Sometimes peers can't resolve a conflict themselves, because it involves a genuine trade-off between functional goals or resources that only a more senior person can make. In those cases, escalation is not a failure; it's the right thing to do.

The difference between good and bad escalation lies in **how** it's done. Bad escalation is unilateral, one-sided and emotional: "Their team is blocking us again." Good escalation is **joint**: both parties go to the decision-maker together, with a shared description of the problem and the options.`,
            },
            {
              type: "framework",
              title: "The joint escalation",
              steps: [
                { name: "Agree to escalate together", description: "\"We've tried, and we can't resolve this between us. Shall we take it to Nomsa together?\"" },
                { name: "Agree a shared description", description: "Write a short, neutral summary of the issue that both of you accept." },
                { name: "Set out the options and trade-offs", description: "Include each team's preferred option and its consequences, plus any compromise options." },
                { name: "Present it together", description: "Both parties attend. Each explains their perspective briefly and respectfully." },
                { name: "Accept and communicate the decision", description: "Both commit to the decision and explain it to their own teams consistently." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Script: proposing a joint escalation",
              md: `"Ricardo, I think we've both tried hard on this, and we're stuck because it's really a trade-off between service levels and warehouse costs. That's above both of us.

How about we write up the two options together, your proposal for a 2pm cut-off and our proposal for a daily rush slot, with the cost and service impact of each, and take it to Nomsa next week? I'd rather we go in together than send her separate emails."`,
            },
            {
              type: "text",
              md: `### Keeping collaboration healthy

Once things are working, a few habits stop teams sliding back into silos:

- **Short retrospectives.** At the end of a project or every few months, ask the cross-functional team: What's working? What isn't? What will we change? Keep it blame-free.
- **Shared visibility.** A simple shared dashboard showing the end-to-end measure (for example, order-to-cash days) keeps everyone focused on the whole.
- **Celebrate jointly.** When a shared goal is achieved, celebrate it as a cross-functional success, naming each team's contribution.
- **Rotate and connect.** Job shadowing, secondments and joint training help people understand other functions from the inside.
- **Onboard new members.** When people join, explain the charter and introduce them to their counterparts in other teams.`,
            },
            {
              type: "scenario",
              title: "The unilateral escalation",
              situation: `You and your counterpart in IT, Nadia Petersen, have been unable to agree whether your marketing team's new customer survey tool meets the company's data-security standards. Nadia says it needs a full security review (six weeks); you think a lighter review (one week) is enough. Your campaign launches in three weeks.`,
              question: "What is the best way to escalate?",
              options: [
                {
                  text: "Email your director explaining that IT is blocking the campaign, and ask her to intervene.",
                  quality: "poor",
                  feedback: "A unilateral escalation that frames IT as the blocker will damage your relationship with Nadia and may provoke a defensive response from IT leadership. It also ignores a legitimate security concern.",
                },
                {
                  text: "Propose to Nadia that you jointly summarise the two options, including the security risks and the campaign impact, and take it together to the person who can decide the risk trade-off.",
                  quality: "best",
                  feedback: "A joint escalation presents a balanced picture and lets the right person decide the trade-off between security risk and campaign timing. It preserves your relationship with Nadia and makes the decision more likely to stick.",
                },
                {
                  text: "Accept the six-week review and delay the campaign.",
                  quality: "ok",
                  feedback: "Respecting a security process is sensible, but this may be a trade-off a senior person should make with full information. Delaying without exploring options or escalating appropriately may cost the business unnecessarily.",
                },
                {
                  text: "Launch with the tool anyway and complete the review later.",
                  quality: "poor",
                  feedback: "Bypassing a security review exposes the company and its customers to risk, potentially including breaches of data-protection law such as POPIA. It also destroys trust with IT.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cfc-escalation",
              prompt: "Recall the last time you escalated an issue with another team. Was it joint or unilateral? How might a joint escalation have changed the outcome or the relationship?",
            },
            {
              type: "takeaways",
              items: [
                "Escalation is appropriate when a trade-off is above the level of the people involved.",
                "Escalate jointly with a shared description of the issue and the options.",
                "Both parties should accept and communicate the decision consistently.",
                "Sustain collaboration with retrospectives, shared visibility, joint celebration and onboarding.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cfc-m4-q1",
          prompt: "Two team leads constantly clash. On investigation, one is measured on sales volume and the other on bad debt. What is the most likely root source of the tension?",
          options: [
            "Personality differences",
            "Poor communication skills",
            "Conflicting goals",
            "Lack of resources",
          ],
          correctIndex: 2,
          explanation: "Their measures pull in opposite directions. Relationship friction is likely a symptom. Aligning around a shared goal, such as profitable revenue collected on time, addresses the root cause.",
        },
        {
          id: "cfc-m4-q2",
          prompt: "Which is the best first step in a peer-to-peer conversation to resolve cross-team tension?",
          options: [
            "Present data showing where the other team is failing.",
            "Explain your team's constraints in detail.",
            "Propose your preferred solution.",
            "Start with the goal you share and describe the problem as a joint one.",
          ],
          correctIndex: 3,
          explanation: "Starting with the shared goal and treating the problem as joint reduces defensiveness and sets up a collaborative conversation. Leading with blame or your own solution invites resistance.",
        },
        {
          id: "cfc-m4-q3",
          prompt: "What most distinguishes a good escalation from a bad one?",
          options: [
            "It is done jointly, with a shared, neutral description of the issue and options.",
            "It happens as early as possible.",
            "It includes as much detail as possible.",
            "It goes to the most senior person available.",
          ],
          correctIndex: 0,
          explanation: "Joint escalation gives the decision-maker a balanced picture and preserves the relationship between the parties. Unilateral escalation tends to be one-sided and damages trust.",
        },
        {
          id: "cfc-m4-q4",
          prompt: "Which habit best helps a cross-functional team avoid sliding back into silos after a successful project?",
          options: [
            "Reducing contact between teams to avoid conflict",
            "Regular blame-free retrospectives and a shared end-to-end measure",
            "Asking each team to report its own KPIs separately",
            "Escalating any disagreement immediately",
          ],
          correctIndex: 1,
          explanation: "Retrospectives keep learning and improvement going, and a shared measure keeps everyone focused on the whole process rather than their own part of it.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "cfc-final-q1",
        prompt: "Finance keeps rejecting your team's expense claims for minor errors. Your colleague says, \"They just enjoy saying no.\" What is the most useful way to think about this?",
        options: [
          "Finance has a culture problem that should be escalated.",
          "Finance is accountable for controls and audit findings; errors create risk for them. Find out what a correct claim needs.",
          "Your colleague is probably right.",
          "Ignore it; it's not your problem.",
        ],
        correctIndex: 1,
        explanation: "Teams act rationally given their responsibilities. Understanding finance's goal (clean, compliant records) leads to a practical fix, such as a checklist, rather than blame.",
      },
      {
        id: "cfc-final-q2",
        prompt: "In a new cross-functional project, marketing, IT and operations each describe success differently. What should you do first?",
        options: [
          "Let each team pursue its own definition and integrate later.",
          "Adopt the definition of the most senior team member.",
          "Agree a shared, outcome-based goal and capture it in a simple charter.",
          "Ask each team to write a separate project plan.",
        ],
        correctIndex: 2,
        explanation: "A shared outcome goal gives every team a reason to coordinate and surfaces trade-offs early. Without it, conflicting definitions of success will clash later.",
      },
      {
        id: "cfc-final-q3",
        prompt: "An analysis shows that customer orders take 20 days from quote to delivery, but only 6 days of that is actual work. Where should you focus first?",
        options: [
          "The handoffs between teams, where work is waiting.",
          "The team with the longest working time.",
          "Hiring more staff in the slowest team.",
          "Setting stricter targets for each team.",
        ],
        correctIndex: 0,
        explanation: "Fourteen days of waiting time points to handoff problems: unclear ownership, incomplete inputs or batching. Fixing handoffs usually yields faster gains than speeding up the work itself.",
      },
      {
        id: "cfc-final-q4",
        prompt: "Your requests to the design team keep generating follow-up questions. The design lead says your briefs are missing basic details. What is the best response?",
        options: [
          "Ask design to phone you when they have questions.",
          "Escalate design's slow turnaround.",
          "Send briefs earlier so there's more time for questions.",
          "Agree a brief template with design that defines what a complete brief contains.",
        ],
        correctIndex: 3,
        explanation: "Defining what is handed over, and what 'ready' looks like, fixes the handoff at its source. The other options treat the symptom or unfairly blame the receiving team.",
      },
      {
        id: "cfc-final-q5",
        prompt: "You need IT to set up access for a new client's 300 users in two weeks. Which opening is most likely to get a yes?",
        options: [
          "\"This is urgent. The client is very important.\"",
          "\"My director has asked me to get this done.\"",
          "\"We're onboarding a key client on the 15th. Could you set up access for 300 users before then? It avoids a wave of reset calls to your service desk. I've attached their technical requirements.\"",
          "\"Can you do this as a favour?\"",
        ],
        correctIndex: 2,
        explanation: "This gives context, makes a specific ask, links it to IT's interests (fewer service-desk calls) and reduces their effort by providing the requirements.",
      },
      {
        id: "cfc-final-q6",
        prompt: "A colleague in another office agrees to every deadline but often misses them. What is the best first step?",
        options: [
          "Have a private conversation to understand the obstacles, agree realistic dates and confirm them in writing.",
          "Copy her manager on future requests.",
          "Stop relying on her and do the work yourself.",
          "Set earlier deadlines to build in a buffer without telling her.",
        ],
        correctIndex: 0,
        explanation: "Repeated agreement followed by missed deadlines often means the person finds it hard to raise constraints. Making it safe to be honest, then agreeing realistic commitments, improves reliability.",
      },
      {
        id: "cfc-final-q7",
        prompt: "Your team needs a decision on a launch date involving four functions. Before discussing the date, what is the most important thing to agree?",
        options: [
          "Who will take the minutes",
          "How the decision will be made and who is accountable",
          "The meeting length",
          "Which function should present first",
        ],
        correctIndex: 1,
        explanation: "Unclear decision rules are the most common reason decisions are reopened. Agreeing upfront whether one person decides after consultation, or the group needs consensus, prevents later disputes.",
      },
      {
        id: "cfc-final-q8",
        prompt: "A quiet team member never objects in meetings but often emails concerns afterwards, reopening decisions. What would most help?",
        options: [
          "Ask the sponsor to tell him to stop.",
          "Exclude him from future decisions.",
          "Take all decisions by email.",
          "Talk to him before key meetings and explicitly invite unresolved concerns before confirming decisions.",
        ],
        correctIndex: 3,
        explanation: "Some people find it hard to raise concerns in groups. Pre-meeting conversations and explicitly creating space for concerns surface disagreement at the right time, while respecting his input.",
      },
      {
        id: "cfc-final-q9",
        prompt: "Two managers who are measured on opposing goals have a stand-off. They each blame the other's personality. What is the best interpretation?",
        options: [
          "The relationship problem is probably a symptom of a structural conflict in goals.",
          "One of them should be moved to another team.",
          "They need communication skills training.",
          "The conflict will resolve itself over time.",
        ],
        correctIndex: 0,
        explanation: "When goals conflict, even well-intentioned people clash. Addressing the structural cause, for example by creating a shared goal, often resolves the relationship problem as well.",
      },
      {
        id: "cfc-final-q10",
        prompt: "You and a peer in risk can't agree whether a product feature needs a full compliance review. The trade-off is between risk and launch timing. What should you do?",
        options: [
          "Launch anyway and complete the review afterwards.",
          "Escalate to your manager that risk is blocking the launch.",
          "Agree with your peer to jointly present the options and their consequences to the person who can make the trade-off.",
          "Accept the full review without discussion.",
        ],
        correctIndex: 2,
        explanation: "This is a genuine trade-off above both of your levels. A joint escalation gives the decision-maker a balanced picture and preserves your working relationship.",
      },
      {
        id: "cfc-final-q11",
        prompt: "Your cross-functional team includes members in Johannesburg, Lagos and London, and some meetings are disrupted by load-shedding. Which practice helps most?",
        options: [
          "Always meet at a time convenient for head office.",
          "Default to written updates and shared documents, rotate meeting times and agree a back-up plan for outages.",
          "Hold meetings only when everyone can attend in person.",
          "Cancel meetings whenever someone loses connectivity.",
        ],
        correctIndex: 1,
        explanation: "Written updates and shared documents work across time zones, languages and outages. Rotating inconvenient times is fairer, and a back-up plan keeps meetings productive when someone drops off.",
      },
      {
        id: "cfc-final-q12",
        prompt: "A cross-functional project has just achieved its goal. Which action best sustains collaboration for future work?",
        options: [
          "Each team reports its own results to its own director.",
          "The project lead receives recognition for the result.",
          "The team disbands without review to save time.",
          "Hold a blame-free retrospective and celebrate the result jointly, naming each team's contribution.",
        ],
        correctIndex: 3,
        explanation: "Joint recognition reinforces shared ownership, and a retrospective captures lessons for next time. Separate reporting or individual credit encourages teams to slip back into silos.",
      },
    ],
  },
};

export default course;
