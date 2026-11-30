import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS
 * - None. This course states no tax rates, thresholds, fees, filing dates, grant programmes or
 *   legal rules. Valuation multiples used in Module 5 (2x and 3.5x profit) are explicitly labelled
 *   ILLUSTRATIVE in the course text, not market data. Tools are described generically; no products
 *   or prices are named.
 *
 * RUNNING CASE: Zulu Cooling Solutions (Pty) Ltd, a fictional air-conditioning installation and
 * servicing business in Edenvale, Johannesburg East. Owner: Thabo Zulu.
 * Team: 6 technicians in 3 two-person teams (team leaders Mandla, Pieter and Kagiso), 1 office
 * administrator (Lerato). Revenue R6.0 million a year (R500 000 a month), about 120 jobs a month
 * (average R4 167 a job), gross margin 45%. Net profit R900 000 a year after paying Thabo a salary
 * of R40 000 a month.
 * Thabo's 70-hour week (before): quoting 14, site visits and firefighting 16, purchasing 8,
 *   admin and invoicing 10, customer calls 12, technical rescues 6, selling and key accounts 4,
 *   planning 0. Total 70.
 * Callbacks (before): 10 of 120 jobs = 8.3%, at about R1 200 each = R12 000 a month (R144 000 a year).
 *   After installation checklist: 4 of 120 = 3.3%, R4 800 a month; saving R7 200 a month (R86 400 a year).
 * Quotes: 80 a month. Before: Thabo quotes, 4-day turnaround, 30% win rate = 24 jobs.
 *   After: Lerato quotes from price book and survey checklist, next-day turnaround, 38% = about 30 jobs.
 *   Extra 6 jobs x R4 167 = about R25 000 a month revenue; at 45% = about R11 250 gross profit.
 * Thabo's week (after 12 months): 50 hours: selling and key accounts 14, planning and numbers 8,
 *   coaching team leaders and one-to-ones 8, pricing and quote approvals above limit 4, hiring and
 *   people 4, quality spot checks 4, customer escalations 4, admin 4. Total 50.
 * Valuation (ILLUSTRATIVE): R900 000 profit x 2 = R1.8 million (owner-dependent) vs x 3.5 = R3.15 million
 *   (systemised).
 */

const course: CourseContent = {
  slug: "systems-and-delegation",
  description: `If your business stops when you stop, you do not own a business: you own a job, and a demanding one. Every quote, every purchase, every complaint and every decision waits for you. You cannot take leave without your phone ringing, you cannot grow beyond your own hours, and the business is worth far less to a buyer, a funder or your family than it could be.

**Systems & Delegation** shows you how to build a business that runs well without you in every conversation. We follow Thabo Zulu, the owner of a fictional air-conditioning business in Johannesburg East, who works 70 hours a week and is the bottleneck for almost everything. Over a year, he identifies the work only he should do, documents his key processes as simple checklists, learns to delegate outcomes rather than tasks, sets up a weekly operating rhythm with a one-page scorecard, and builds quality control into the work itself.

The course is practical. You will audit your own time, write your first standard operating procedure, choose the right level of delegation for different decisions, design a weekly meeting rhythm and plan the steps to make your business less dependent on you. You will also see why that independence is one of the biggest drivers of what a business is worth.`,
  outcomes: [
    "Diagnose where you are the bottleneck in your business and what it is costing you",
    "Identify the work only you should do and plan to hand over the rest",
    "Document key processes as simple, usable SOPs and checklists",
    "Delegate outcomes using clear levels of authority, a proper handover and check-ins that avoid micromanagement",
    "Run a weekly operating rhythm of short meetings and a one-page scorecard",
    "Build quality control into everyday processes and choose simple tools to support them",
    "Plan how to make the business less dependent on you, and explain why this increases its value",
  ],
  audience: [
    "Owner-managers of businesses with roughly 3 to 30 people who feel everything depends on them",
    "Founders who have hired staff but still do most of the important work themselves",
    "Owners thinking about growth, funding or an eventual sale who need the business to run without them",
    "Managers and second-in-command staff who are taking over responsibilities from an owner",
  ],
  modules: [
    // ===== MODULE 1 =====
    {
      id: "m1-owner-bottleneck",
      title: "The Owner Bottleneck",
      summary:
        "Most small businesses hit a ceiling set by the owner's own hours and attention. This module helps you see the bottleneck clearly, measure what it costs, and sort your work into what only you should do and what others can own.",
      lessons: [
        {
          id: "m1-bottleneck-problem",
          title: "When everything runs through you",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `In the early days, doing everything yourself is a strength. You know every customer, you control quality and you keep costs down. But as the business grows, the same habit becomes the main thing holding it back. Work queues up waiting for your decision. Staff stop thinking for themselves because you always have the final word. Customers get slower answers. And you are exhausted.

This is the **owner bottleneck**: the business can only move as fast as the owner can make decisions and do the work that has not been handed over.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Zulu Cooling Solutions",
              md: `**Thabo Zulu** started **Zulu Cooling Solutions (Pty) Ltd** in Edenvale eight years ago as a one-man air-conditioning installer. Today the business has **six technicians** working in three two-person teams, led by **Mandla, Pieter and Kagiso**, and an office administrator, **Lerato**. It completes about **120 jobs a month**, installations and services for homes, offices and a few small factories, for revenue of about **R6.0 million a year** (R500 000 a month) at a **45% gross margin**. After paying Thabo a salary of R40 000 a month, the business makes about **R900 000** of profit a year.

Thabo works about **70 hours a week**. He does every quote, approves every purchase, takes most customer calls and drives out whenever a team gets stuck on site. He has not taken more than three days off in two years.`,
            },
            {
              type: "framework",
              title: "Five symptoms of the owner bottleneck",
              steps: [
                { name: "Queues form around you", description: "Quotes, approvals, purchases and answers wait until you have time. At Zulu Cooling, quotes took an average of four days to go out." },
                { name: "Staff ask instead of decide", description: "Your team phones you with questions they could answer themselves, because the last time they decided, you changed it." },
                { name: "Quality depends on your presence", description: "Work is done well when you are there and less well when you are not, because the standard lives in your head." },
                { name: "Growth stalls at your capacity", description: "Sales plateau because you have no time to sell, or new work arrives and the business cannot absorb it." },
                { name: "You cannot switch off", description: "Leave, illness or a family emergency puts the business at risk." },
              ],
            },
            {
              type: "text",
              md: `**What does the bottleneck cost?** It is worth putting numbers to it, because the cost is usually hidden. For Thabo, three costs stood out:

- **Lost sales.** Zulu Cooling sent out about 80 quotes a month and won about 30% of them, roughly 24 jobs. Customers comparing quotes often chose whoever replied first. A four-day turnaround was losing work.
- **Rework.** About 10 jobs a month (8.3%) needed a callback to fix something: a drain line that leaked, a unit not levelled, a remote not paired. Each callback cost about R1 200 in technician time, travel and parts: **R12 000 a month**, or R144 000 a year.
- **The owner's time.** Thabo spent almost no time selling to the larger commercial customers who could transform the business, because his week was full of work others could do.

Thabo's problem was not effort. It was that the business had been designed, without anyone deciding it, to need him for everything.`,
            },
            {
              type: "scenario",
              title: "The holiday that never happens",
              situation: `Thabo's wife has booked a week at the coast for the family in December. Thabo says he will go, but plans to take his laptop, keep his phone on and "just handle the urgent stuff". Mandla, his most senior team leader, offers to "keep an eye on things", but Thabo has never told him what that would mean.`,
              question: "What is the most useful step Thabo can take before the holiday?",
              options: [
                { text: "Go, but stay fully available by phone and laptop so nothing goes wrong.", quality: "poor", feedback: "This keeps the bottleneck in place, simply at the coast. The team will keep calling, Thabo will not rest, and nobody will learn to handle anything without him." },
                { text: "Cancel the holiday; December is too busy.", quality: "poor", feedback: "This treats the symptom as unavoidable. If the business can never spare him for a week, that is a serious risk to the business, not just to his family life." },
                { text: "Agree with Mandla and Lerato exactly which decisions they can make while he is away, write down how to handle the most common situations, and set one short daily check-in.", quality: "best", feedback: "This uses the holiday as a deliberate test of delegation. Clear decision rights, a few written procedures and a single check-in let the team handle most things and show Thabo where the gaps are." },
                { text: "Ask Mandla to keep an eye on things and trust him to work it out.", quality: "ok", feedback: "Trusting Mandla is a good instinct, but without clarity on what he may decide, spend or promise, he is likely either to phone Thabo constantly or to make decisions Thabo later reverses." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The owner bottleneck sets a ceiling on the business: it can only move as fast as you can decide and do.",
                "Common symptoms are queues around you, staff who ask instead of decide, and quality that depends on your presence.",
                "Put rand values on the bottleneck: lost sales from slow responses, rework and the value of the work you have no time for.",
                "The cause is usually design, not effort: the business has grown up needing you for everything.",
              ],
            },
          ],
        },
        {
          id: "m1-what-only-you-should-do",
          title: "What only you should do",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The way out of the bottleneck starts with a simple question: **of everything I do, what genuinely needs me?** Most owners overestimate this. They confuse "I am best at it" or "I have always done it" with "only I can do it."

Start with a time audit. For one or two normal weeks, record what you do in blocks of 30 minutes. Then total the hours by category. Thabo's audit looked like this:`,
            },
            {
              type: "table",
              caption: "Zulu Cooling Solutions: Thabo's week before the change (hours)",
              headers: ["Activity", "Hours", "Could someone else do it with training and a system?"],
              rows: [
                ["Site visits and firefighting", "16", "Mostly: team leaders could solve most problems with checklists and authority"],
                ["Quoting", "14", "Mostly: standard jobs, using a price book and survey checklist"],
                ["Customer calls", "12", "Mostly: Lerato for bookings, queries and updates"],
                ["Admin and invoicing", "10", "Yes: Lerato and the bookkeeper"],
                ["Purchasing", "8", "Mostly: within an agreed budget and supplier list"],
                ["Technical rescues", "6", "Partly: Mandla for most; Thabo for the rare complex case"],
                ["Selling and key accounts", "4", "Thabo's job: relationships with larger customers"],
                ["Planning", "0", "Thabo's job"],
                ["**Total**", "**70**", ""],
              ],
            },
            {
              type: "framework",
              title: "Four questions to sort your work",
              intro: "Put each activity through these questions. Anything that fails all four is a candidate to hand over.",
              steps: [
                { name: "Does it shape the future of the business?", description: "Strategy, major pricing decisions, key partnerships, the annual plan. These stay with you." },
                { name: "Does it depend on a relationship only you hold?", description: "Your largest customers, your bank, key suppliers, funders. Keep these, but plan to introduce others over time." },
                { name: "Is it a high-stakes people decision?", description: "Hiring senior people, serious disciplinary matters, team leader development. These stay with you for now." },
                { name: "Is it something you uniquely do well and that creates exceptional value?", description: "Perhaps complex technical design or major sales pitches. Be honest: is it unique, or just familiar?" },
              ],
            },
            {
              type: "text",
              md: `By this test, only about 10 of Thabo's 70 hours (selling, a little planning and the rare complex technical case) truly needed him. The other 60 hours were work that could be done by others **if** there were clear processes, trained people and agreed authority.

That "if" is the work of the rest of this course. You cannot simply announce that you will no longer quote or approve purchases. You first need the process written down, the person trained and the decision rules agreed. Otherwise the work will either come straight back to you or be done badly.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Your hourly value is higher than you think",
              md: `If Thabo spent 10 more hours a week selling to commercial customers and won even one additional office maintenance contract worth R15 000 a month, that is R180 000 a year of revenue from a few hours' work. Compare that with the cost of training Lerato to do the quoting he currently does. Owners who stay in low-value work are not saving money: they are paying with the growth they never get to.`,
            },
            {
              type: "scenario",
              title: "The work he loves",
              situation: `When Thabo reviews his audit, he resists handing over technical rescues. "I'm the best technician in this business," he says. "If a team gets stuck, it's faster if I go. And honestly, it's the part of the job I enjoy most."`,
              question: "What is the best way for Thabo to think about this?",
              options: [
                { text: "Keep doing all technical rescues; the owner should do what he enjoys.", quality: "ok", feedback: "Enjoyment matters, and owners can keep some work they love. But if every rescue needs Thabo, the teams never build the skill, and six hours a week stay locked away from selling and planning." },
                { text: "Hand over all technical work immediately so he can focus on strategy.", quality: "poor", feedback: "An abrupt handover without training risks failed jobs and unhappy customers. Mandla and the other team leaders need coaching and a clear escalation path first." },
                { text: "Coach Mandla to handle most rescues, keep the rare complex cases himself, and turn each rescue into a lesson or checklist so it happens less often.", quality: "best", feedback: "This keeps Thabo's expertise available for the cases that truly need it while building the team's capability. Turning rescues into checklists also tackles the root cause." },
                { text: "Stop doing rescues and tell teams to work it out themselves.", quality: "poor", feedback: "Leaving teams without support or training will lead to poor work and frustrated staff. Delegation needs capability and a clear escalation route." },
              ],
            },
            {
              type: "reflection",
              key: "systems-time-audit",
              prompt: "Record your own week in categories. How many hours truly need you, using the four questions? Which category would free the most time if handed over?",
            },
            {
              type: "takeaways",
              items: [
                "Audit your time for one or two normal weeks before deciding what to hand over.",
                "Keep work that shapes the future, depends on relationships only you hold, involves high-stakes people decisions or is genuinely unique.",
                "Most owners find that only a small share of their week truly needs them.",
                "Handing over requires a process, a trained person and agreed authority, which the rest of this course builds.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "A business sends 60 quotes a month, wins 25% and averages R5 000 a job. Faster turnaround lifts the win rate to 30%. Roughly how much extra monthly revenue does this create?",
          options: ["R15 000", "R3 000", "R75 000", "R30 000"],
          correctIndex: 0,
          explanation: "At 25%, 60 quotes produce 15 jobs; at 30%, 18 jobs. Three extra jobs at R5 000 is R15 000 a month of extra revenue.",
        },
        {
          id: "m1-q2",
          prompt: "Which of these is the clearest symptom of an owner bottleneck?",
          options: [
            "The business has a written annual budget",
            "Staff routinely phone the owner for decisions they could make themselves, and work waits for the owner's approval",
            "The owner reviews the monthly numbers",
            "Customers sometimes compare prices",
          ],
          correctIndex: 1,
          explanation: "When staff ask instead of decide, and work queues for the owner's approval, the business is limited by the owner's capacity. The other options are normal and healthy.",
        },
        {
          id: "m1-q3",
          prompt: "An owner says: 'Only I can do the invoicing because I've always done it.' What is the best response using the four sorting questions?",
          options: [
            "Agree: anything the owner has always done should stay with the owner",
            "Invoicing shapes the future of the business, so it must stay with the owner",
            "Invoicing does not shape strategy, depend on a unique relationship or involve high-stakes people decisions, so it is a strong candidate to hand over with a clear process",
            "Invoicing should be stopped altogether",
          ],
          correctIndex: 2,
          explanation: "Familiarity is not the same as necessity. Invoicing is important but routine, so it can be handed over once there is a clear process and a trained person.",
        },
        {
          id: "m1-q4",
          prompt: "Why does a time audit come before delegation?",
          options: [
            "Because SARS requires owners to record their hours",
            "Because it proves the owner is working hard",
            "Because it replaces the need for processes",
            "Because it shows where the owner's hours actually go, which reveals what to hand over first and what only the owner should keep",
          ],
          correctIndex: 3,
          explanation: "Owners usually misjudge how they spend their time. An audit gives facts on which to base decisions about what to hand over first.",
        },
      ],
    },
    // ===== MODULE 2 =====
    {
      id: "m2-documenting-processes",
      title: "Documenting Processes and Building In Quality",
      summary:
        "You cannot hand over work that only exists in your head. This module shows how to choose which processes to document first, how to write simple SOPs and checklists that people actually use, and how to build quality control into the work itself.",
      lessons: [
        {
          id: "m2-which-processes-first",
          title: "Which processes to document first",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A process is simply the way a piece of work gets done, from trigger to result. Every business has processes, even if nobody has written them down. The problem with unwritten processes is that they live in one person's head, they vary each time, and they cannot be handed over or improved.

You do not need a thick operations manual. You need a handful of short, clear documents for the processes that matter most. Start with the ones that will free your time or protect quality and cash.`,
            },
            {
              type: "framework",
              title: "Choosing your first processes",
              intro: "Score each process from 1 to 3 on these four factors. Start with the highest totals.",
              steps: [
                { name: "Frequency", description: "How often does it happen? A task done 20 times a week repays documentation far faster than one done twice a year." },
                { name: "Owner time", description: "How much of your time does it currently take? This is where the bottleneck sits." },
                { name: "Impact of errors", description: "What happens when it goes wrong? Safety, customer complaints, rework and cash losses score high." },
                { name: "Ease of standardising", description: "Can most cases be handled the same way? Standard jobs are easier to document than one-off judgement calls." },
              ],
            },
            {
              type: "table",
              caption: "Zulu Cooling Solutions: process priority scores",
              headers: ["Process", "Frequency", "Owner time", "Impact of errors", "Ease", "Total"],
              rows: [
                ["Standard installation (split unit)", "3", "2", "3", "3", "11"],
                ["Quoting a standard job", "3", "3", "2", "3", "11"],
                ["Booking and confirming jobs", "3", "2", "2", "3", "10"],
                ["Purchasing parts and units", "3", "2", "2", "2", "9"],
                ["Invoicing and follow-up", "3", "2", "3", "3", "11"],
                ["Handling a complaint", "2", "2", "3", "2", "9"],
                ["Commercial maintenance tender", "1", "3", "3", "1", "8"],
              ],
            },
            {
              type: "text",
              md: `Thabo started with three processes that scored 11: **standard installation**, **quoting a standard job** and **invoicing and follow-up**. The commercial tender scored lowest on ease: it involved judgement and relationships, and it stayed with Thabo.

A useful rule is to document the process **as it is done well today**, not as you wish it were. Watch your best person do it, or record yourself, and write down the steps. You can improve it later, once everyone is following the same version.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Map the process before you write it",
              md: `On a single page, write the **trigger** (what starts the process), the **result** (what done looks like), the **steps** in between, and **who** does each step. For quoting at Zulu Cooling: trigger is a customer enquiry; result is a quote sent and logged; steps are qualify the enquiry, book a site survey or collect photos, complete the survey checklist, price from the price book, check margin, send, and follow up after two days.`,
            },
            {
              type: "scenario",
              title: "Where to start",
              situation: `Thabo is enthusiastic and wants to document "everything" over a long weekend: all 30 or so processes he can think of, from installations to how to clean the office kitchen. Lerato suggests starting smaller.`,
              question: "Which approach is most likely to succeed?",
              options: [
                { text: "Write all 30 over the weekend while he is motivated.", quality: "poor", feedback: "A weekend of writing usually produces long, rushed documents that nobody reads, and Thabo will be tempted to write how things should work rather than how they are done. Momentum fades when the documents are not used." },
                { text: "Pick the three highest-scoring processes, write short versions with the people who do the work, test them for a few weeks, then move to the next three.", quality: "best", feedback: "Starting with the highest-value processes gives quick wins, involves the team, and allows testing and improvement before scaling up. A few used documents beat many unused ones." },
                { text: "Hire a consultant to produce a full operations manual.", quality: "ok", feedback: "Outside help can be useful, but a manual written by someone who does not do the work often misses how it is really done. The team needs to own the documents for them to be used." },
                { text: "Wait until the business is less busy.", quality: "poor", feedback: "The business is busy precisely because everything depends on Thabo. Waiting keeps the bottleneck in place. Start small, now." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Score processes by frequency, owner time, impact of errors and ease of standardising.",
                "Start with two or three high-scoring processes, not everything at once.",
                "Document the process as it is done well today; improve it once everyone follows one version.",
                "Map trigger, result, steps and responsibilities on one page before writing the detail.",
              ],
            },
          ],
        },
        {
          id: "m2-simple-sops-and-checklists",
          title: "Writing SOPs and checklists people actually use",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A **standard operating procedure (SOP)** describes how a process is done. A **checklist** is the short list of critical steps someone ticks off while doing it. In a small business, the best format is usually a one or two-page SOP with a checklist attached, plus photos or short videos where they help.

The test of a good SOP is simple: **could a competent new person follow it and get the right result, without phoning you?**`,
            },
            {
              type: "framework",
              title: "The parts of a one-page SOP",
              steps: [
                { name: "Title, owner and date", description: "What the process is, who owns it (keeps it up to date) and when it was last reviewed." },
                { name: "Purpose and result", description: "Why the process matters and what done looks like, in one or two sentences." },
                { name: "Trigger and inputs", description: "What starts the process and what you need before you begin: information, tools, materials, approvals." },
                { name: "Steps", description: "Numbered, short, action-first steps ('Check the wall can carry the unit's weight'). Five to fifteen steps is typical." },
                { name: "Standards and decision rules", description: "The quality standard for key steps, and what to do when something is outside the normal case ('If the pipe run is over 5 metres, call the team leader before quoting')." },
                { name: "Checklist", description: "The critical steps that must never be missed, in a form that can be ticked on paper or on a phone." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Extract: Zulu Cooling standard split-unit installation checklist",
              md: `**Before leaving the workshop:** job card and quote checked; unit model matches quote; brackets, pipe, cable, drain hose and consumables loaded.

**On site:** customer greeted and position confirmed; wall checked for strength and hidden pipes or cables; indoor unit level (spirit level photo taken); drain line has a fall to the outside and is tested with water; vacuum held for the specified time; gas and electrical connections checked; unit run for 15 minutes on cooling and heating.

**Before leaving site:** remote paired and customer shown how to use it and clean the filter; area cleaned; photos of indoor unit, outdoor unit and drain outlet uploaded to the job; customer signs the completion form.`,
            },
            {
              type: "text",
              md: `**Write with the people who do the work.** Thabo asked Mandla to draft the installation checklist with his team, based on the last ten callbacks. Each callback reason became a checklist item: the leaking drain line became "drain tested with water", the unpaired remote became "remote paired and shown to customer". The technicians knew exactly why each line was there, so they used it.

**Keep it short and visual.** A checklist should cover the steps that are easy to miss and costly to get wrong, not every action a trained technician already does automatically. Photos of what good looks like often say more than a paragraph.

**Make it easy to find.** A shared folder on everyone's phone, a laminated card in each van, or a checklist inside your job management tool. If people have to search for it, they will not use it.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Record first, write second",
              md: `If writing feels slow, record a short phone video while you or your best person does the task, talking through each step. Then turn the video into a written checklist. Many teams keep both: the video for training and the checklist for daily use.`,
            },
            {
              type: "scenario",
              title: "The 12-page procedure",
              situation: `Lerato drafts the quoting SOP. It is 12 pages long, covers every possible type of job, and includes a history of the business's pricing. Thabo is impressed by the effort, but after two weeks nobody has opened it.`,
              question: "What is the best way to fix this?",
              options: [
                { text: "Insist that everyone reads it in full and signs to confirm.", quality: "poor", feedback: "A signature does not make a long document usable. People will sign without reading, and the procedure will still not guide the work." },
                { text: "Cut it to a one-page SOP and checklist for standard jobs, move the price list into a separate price book, and add a simple rule for when to escalate non-standard jobs.", quality: "best", feedback: "This keeps the document focused on the common case, separates reference information from the steps, and gives a clear route for the exceptions. Short, usable documents get used." },
                { text: "Abandon written procedures; they do not work in a small business.", quality: "poor", feedback: "The problem is the format, not the idea. Short, practical procedures work well in small businesses." },
                { text: "Keep the long document but add a table of contents.", quality: "ok", feedback: "Navigation helps a little, but the document is still too long for daily use. The bigger fix is to separate the everyday steps from reference material." },
              ],
            },
            {
              type: "reflection",
              key: "systems-first-sop",
              prompt: "Choose one high-priority process in your business. Write its trigger, result and the five to ten steps that matter most. Which steps are most often missed?",
            },
            {
              type: "takeaways",
              items: [
                "A good SOP lets a competent new person get the right result without phoning you.",
                "Keep it to one or two pages: purpose, trigger, steps, standards, decision rules and a checklist.",
                "Write it with the people who do the work, and turn past mistakes into checklist items.",
                "Make procedures short, visual and easy to find, or they will not be used.",
              ],
            },
          ],
        },
        {
          id: "m2-quality-control",
          title: "Building quality control into the work",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `In many small businesses, quality control means the owner checking everything. That works until the owner becomes the bottleneck, or is not there. A better approach is to build quality into the process, so that most errors are prevented or caught by the person doing the work, and the owner's checks become occasional spot checks.

Think of quality control in three layers.`,
            },
            {
              type: "framework",
              title: "Three layers of quality control",
              steps: [
                { name: "Prevent", description: "Design the process so errors are hard to make: checklists, standard parts kits, templates, a price book, clear decision rules. At Zulu Cooling, a pre-packed installation kit for each standard unit size meant teams stopped arriving on site without the right brackets." },
                { name: "Detect", description: "Build checks into the work before it reaches the customer: the drain water test, the 15-minute run test, photos uploaded before leaving site, a second person checking any quote over a set value." },
                { name: "Learn", description: "Track errors and complaints, find the root cause and update the process. Each callback at Zulu Cooling is logged with a reason, and the team reviews them monthly." },
              ],
            },
            {
              type: "text",
              md: `**Measure the few things that matter.** Choose one or two quality measures for each key process. For installations, Thabo chose the **callback rate** (callbacks as a share of jobs completed). For quotes, he chose **quote accuracy** (how often the final invoice differed from the quote by more than 10%).

Before the installation checklist, Zulu Cooling had about **10 callbacks a month on 120 jobs, or 8.3%**, costing about R12 000 a month. Six months after the checklist and the photo rule were introduced, callbacks were down to **4 a month, or 3.3%**. At R1 200 each, that is R4 800 a month instead of R12 000, a **saving of R7 200 a month or R86 400 a year**, plus happier customers and fewer evenings for Thabo spent on angry phone calls.`,
            },
            {
              type: "table",
              caption: "Zulu Cooling Solutions: callback reasons before and after the checklist (monthly average)",
              headers: ["Reason", "Before", "After"],
              rows: [
                ["Drain line leaking", "4", "1"],
                ["Unit not cooling properly (gas or vacuum)", "2", "1"],
                ["Remote not paired or customer unsure how to use", "2", "0"],
                ["Unit not level or noisy", "1", "1"],
                ["Other", "1", "1"],
                ["**Total callbacks**", "**10**", "**4**"],
                ["Callback rate (of 120 jobs)", "8.3%", "3.3%"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Spot checks, not inspections",
              md: `Thabo now visits two completed jobs a week at random and reviews the photos on five more. He is not checking every job; he is checking that the system works. When he finds a problem, the question is not "who messed up?" but "what in the process allowed this, and how do we change it?"`,
            },
            {
              type: "scenario",
              title: "The repeat mistake",
              situation: `A customer complains that their new unit is dripping water onto the patio. It is the third drain-line callback this month, all from Pieter's team. Thabo's first instinct is to give Pieter a formal warning.`,
              question: "What is the best first response?",
              options: [
                { text: "Give Pieter a formal warning so the team knows mistakes have consequences.", quality: "poor", feedback: "Jumping to discipline before understanding the cause may be unfair and will not fix the problem if the cause is in the process, equipment or training. It also encourages teams to hide mistakes." },
                { text: "Sit down with Pieter's team, look at the job photos and checklists, find out why the drain test is being missed or failing, and fix the cause, whether that is training, time pressure or the checklist itself.", quality: "best", feedback: "This treats the repeat error as information. The cause may be a skills gap, a rushed schedule or a step that is unclear. Fixing the cause prevents the next callback; individual accountability still follows if the checklist is being ignored." },
                { text: "Start personally inspecting every job Pieter's team does.", quality: "poor", feedback: "This puts Thabo straight back into the bottleneck and signals distrust, without addressing why the errors are happening." },
                { text: "Ignore it; three callbacks is within normal limits.", quality: "ok", feedback: "Three in a month from one team, all with the same cause, is a pattern worth investigating. Ignoring it means the cost and the customer frustration will continue." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Build quality into the process in three layers: prevent, detect and learn.",
                "Choose one or two quality measures for each key process, such as callback rate or quote accuracy.",
                "Track errors by cause and update the process; Zulu Cooling cut callbacks from 8.3% to 3.3% and saved R86 400 a year.",
                "Use spot checks to test the system, and ask what in the process allowed an error before asking who made it.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "Which process should a small business usually document first?",
          options: [
            "A task done once a year that involves complex judgement",
            "How to clean the office kitchen",
            "A task done many times a week that takes a lot of the owner's time and causes costly errors when done wrong",
            "The history of the business",
          ],
          correctIndex: 2,
          explanation: "High frequency, high owner time and high impact of errors make a process the best candidate to document first. Rare judgement-heavy tasks are hardest to standardise.",
        },
        {
          id: "m2-q2",
          prompt: "A business completes 200 jobs a month and has 12 callbacks. A new checklist reduces callbacks to 5. If each callback costs R900, what is the monthly saving?",
          options: ["R6 300", "R4 500", "R10 800", "R1 800"],
          correctIndex: 0,
          explanation: "Seven fewer callbacks (12 minus 5) at R900 each saves R6 300 a month. The callback rate falls from 6% to 2.5%.",
        },
        {
          id: "m2-q3",
          prompt: "What is the best test of whether an SOP is good enough?",
          options: [
            "It is at least ten pages long",
            "The owner has signed it",
            "It covers every possible exception in detail",
            "A competent new person could follow it and get the right result without phoning the owner",
          ],
          correctIndex: 3,
          explanation: "An SOP exists so that work can be done consistently without the owner. Length and signatures do not make it usable.",
        },
        {
          id: "m2-q4",
          prompt: "Which is an example of the 'prevent' layer of quality control?",
          options: [
            "A monthly review of complaints",
            "Pre-packed parts kits for each standard job, so teams always have the right components",
            "The owner inspecting every completed job",
            "A customer satisfaction survey after the job",
          ],
          correctIndex: 1,
          explanation: "Prevention designs errors out of the process before they happen. Reviews and surveys are part of learning, and inspecting every job is detection that keeps the owner in the bottleneck.",
        },
      ],
    },
    // ===== MODULE 3 =====
    {
      id: "m3-delegating-outcomes",
      title: "Delegating Outcomes, Not Tasks",
      summary:
        "Delegation is more than passing on a task. This module shows how to delegate a result with the right level of authority, how to hand over properly and how to stay informed without micromanaging.",
      lessons: [
        {
          id: "m3-levels-of-delegation",
          title: "Outcomes and levels of delegation",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `There is a big difference between "Please phone the supplier and order 10 units" and "You are responsible for making sure every team has the units and parts it needs for the week, within the monthly purchasing budget." The first is a **task**: it gets one thing done and the next decision comes straight back to you. The second is an **outcome**: it hands over responsibility for a result, and the many small decisions that go with it.

Delegating tasks keeps you in the middle of everything. Delegating outcomes is what actually removes the bottleneck.`,
            },
            {
              type: "text",
              md: `But you cannot hand over every outcome with full authority on day one. People need to build skill and you need to build trust. That is why it helps to be explicit about the **level of delegation**: how much decision-making authority the person has for a particular area.`,
            },
            {
              type: "framework",
              title: "Five levels of delegation",
              intro: "Agree the level for each area of work, and move it up as skill and trust grow.",
              steps: [
                { name: "Level 1: Do exactly this", description: "Follow the instructions; check with me before anything changes. Suits a new person or a high-risk task." },
                { name: "Level 2: Look into it and recommend", description: "Gather the facts, give me options and a recommendation; I decide." },
                { name: "Level 3: Decide, but check with me before acting", description: "You make the call and tell me what you plan to do; go ahead unless I object." },
                { name: "Level 4: Decide, act and tell me afterwards", description: "You handle it and let me know what you did, for example in our weekly check-in." },
                { name: "Level 5: Full ownership", description: "It is yours. Report on results through the scorecard; I only need to know if something is outside our agreed limits." },
              ],
            },
            {
              type: "table",
              caption: "Zulu Cooling Solutions: delegation levels agreed at the start and after six months",
              headers: ["Area", "Owner of the outcome", "Level at start", "Level after six months"],
              rows: [
                ["Standard quotes up to R25 000", "Lerato", "2 (prepares, Thabo approves)", "4 (sends, Thabo reviews weekly)"],
                ["Quotes over R25 000 or non-standard", "Lerato prepares", "2", "2 (Thabo approves)"],
                ["Weekly purchasing within budget", "Mandla", "3", "5"],
                ["Scheduling of teams", "Lerato", "3", "5"],
                ["On-site technical problems", "Team leaders", "3 (call Thabo)", "4 (call Mandla, tell Thabo after)"],
                ["Customer complaints under R2 000 to resolve", "Lerato", "3", "4"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Limits make delegation safe",
              md: `Clear limits let you delegate with confidence: a rand value ("purchases up to R15 000 a week"), a type of decision ("standard split units only"), or a condition ("as long as the margin on the quote is at least 40%"). Anything outside the limit comes back to you. Limits protect the person too: they know exactly where their authority ends.`,
            },
            {
              type: "scenario",
              title: "The supplier decision",
              situation: `Mandla has been handling weekly purchasing at Level 3 for two months without a problem. A supplier offers him a 6% discount if Zulu Cooling commits to buying all its standard units from them for six months. It is a significant decision. Mandla phones Thabo to ask what to do.`,
              question: "What is the best response from Thabo?",
              options: [
                { text: "Tell Mandla to accept; he trusts his judgement.", quality: "ok", feedback: "Showing trust is good, but a six-month exclusive commitment is outside normal weekly purchasing and has longer-term implications for pricing, supply and other supplier relationships. It deserves a proper look." },
                { text: "Take the decision over completely and negotiate with the supplier himself.", quality: "poor", feedback: "This undermines Mandla and pulls Thabo back into purchasing. The decision is bigger than usual, but Mandla can still do much of the work." },
                { text: "Treat it as a Level 2 decision: ask Mandla to compare the offer with current prices and supply risks, recommend what to do, and decide together.", quality: "best", feedback: "This recognises that the decision falls outside Mandla's normal limits, keeps him involved and builds his judgement. Next time, with experience, the level can rise." },
                { text: "Tell Mandla not to bother him with purchasing questions any more.", quality: "poor", feedback: "Mandla did the right thing by escalating a decision outside his normal limits. Discouraging that would make him less likely to raise important issues in future." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Delegate outcomes (responsibility for a result), not just tasks, to remove yourself from the middle.",
                "Agree a level of delegation for each area, from 'do exactly this' to full ownership.",
                "Set clear limits by value, type or condition; anything outside comes back to you.",
                "Raise the level as skill and trust grow, and treat escalations outside the limits as the system working.",
              ],
            },
          ],
        },
        {
          id: "m3-handover-and-check-ins",
          title: "Handing over well and checking in without micromanaging",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most delegation fails at the handover. The owner says "you handle quoting from now on", gives a quick demonstration and then either disappears (abdication) or hovers over every step (micromanagement). Neither works. A proper handover takes a few weeks and follows a deliberate pattern.`,
            },
            {
              type: "framework",
              title: "A four-stage handover",
              steps: [
                { name: "I do, you watch", description: "The person watches you do the work and asks questions. You explain your reasoning, not only the steps. Use the SOP as your guide." },
                { name: "You do, I watch", description: "The person does the work with you alongside. You coach, but let them make the decisions you would accept." },
                { name: "You do, I check", description: "The person works alone; you review the output before it goes out, then less often as quality is consistent." },
                { name: "You own it", description: "The person owns the outcome at the agreed delegation level. You stay informed through the scorecard and check-ins." },
              ],
            },
            {
              type: "text",
              md: `Thabo used this pattern to hand quoting to Lerato over six weeks. In the first fortnight, she sat in on his site surveys and watched him price jobs from the new price book. In weeks three and four, she priced every standard quote while he watched and corrected. In weeks five and six, she sent quotes under R25 000 after he had glanced at them. From week seven, she sent standard quotes herself and they reviewed a sample each Friday.

The results showed in the numbers. Quote turnaround dropped from **four days to next day**, and the win rate rose from **30% to 38%**. On 80 quotes a month, that is about **30 jobs instead of 24**. Six extra jobs at an average of R4 167 add about **R25 000 a month** in revenue, or about **R11 250 a month** in gross profit at 45%. And Thabo had 14 hours back each week.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Micromanagement versus staying informed",
              md: `Micromanagement is controlling **how** someone does the work they have been given. Staying informed is knowing **whether** the outcome is being achieved. You stay informed through agreed measures (turnaround, win rate, callbacks) and a regular check-in. If the results are on track, you do not need to know every step. If they slip, you ask questions and coach.`,
            },
            {
              type: "text",
              md: `**Agree the check-in rhythm upfront.** Early in a handover, check in daily for a few minutes. As confidence grows, move to two or three times a week, then weekly. Make the check-in about results and obstacles: "How many quotes went out? Anything you were unsure about? Anything you need from me?"

**Resist the urge to take it back.** When someone does a delegated task differently from you, ask whether the result is worse or simply different. If it is just different, let it go. If you keep stepping in, people stop taking ownership and the work drifts back to you.

**Expect some mistakes.** People learn by making small, recoverable errors. Your job is to set limits so mistakes stay small, and to treat them as lessons rather than proof that "it's quicker to do it myself".`,
            },
            {
              type: "scenario",
              title: "The different approach",
              situation: `Three weeks after Lerato takes over scheduling, Thabo sees that she has grouped jobs by area so each team does all its Bedfordview jobs on Tuesday and all its Kempton Park jobs on Wednesday. Thabo always scheduled jobs in the order customers booked them. A long-standing customer had to wait an extra two days and mentioned it to Thabo.`,
              question: "What should Thabo do?",
              options: [
                { text: "Go back to scheduling himself; his way kept customers happier.", quality: "poor", feedback: "One customer comment does not prove the new approach is worse overall. Taking scheduling back would undo the delegation and put him back in the bottleneck." },
                { text: "Look at the results (travel time, jobs per day, waiting times), discuss them with Lerato, and agree how to handle priority customers within her approach.", quality: "best", feedback: "This judges the approach on outcomes, not on whether it matches his habits. Grouping by area probably saves travel time and fits more jobs in. A simple rule for priority customers solves the issue without taking ownership away." },
                { text: "Tell her to schedule exactly as he did.", quality: "poor", feedback: "This is micromanagement: it controls the method rather than the result, and it discards a possibly better way of working." },
                { text: "Say nothing and let her work it out.", quality: "ok", feedback: "Respecting her ownership is good, but the customer feedback is useful information she should hear. A short conversation about results and priority customers helps her improve." },
              ],
            },
            {
              type: "reflection",
              key: "systems-handover-plan",
              prompt: "Pick one outcome you want to hand over. Who will own it, what level of delegation will they start at, and what will each stage of the handover look like?",
            },
            {
              type: "takeaways",
              items: [
                "Hand over in four stages: I do you watch, you do I watch, you do I check, you own it.",
                "Stay informed through results and regular check-ins rather than controlling every step.",
                "Judge a different approach by its results, not by whether it matches yours.",
                "Set limits so mistakes stay small, and treat them as learning, not as a reason to take the work back.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "Which instruction delegates an outcome rather than a task?",
          options: [
            "Please send this quote to Mrs Naidoo today.",
            "Please phone the supplier and order six units.",
            "You are responsible for making sure every quote goes out by the next working day and is followed up within two days.",
            "Please print the job cards for tomorrow.",
          ],
          correctIndex: 2,
          explanation: "Responsibility for a result over time, including the many decisions it involves, is an outcome. The other options are single tasks that leave the next decision with the owner.",
        },
        {
          id: "m3-q2",
          prompt: "A team leader may 'decide, act and tell the owner afterwards' on technical problems on site. Which level of delegation is this?",
          options: ["Level 1", "Level 2", "Level 3", "Level 4"],
          correctIndex: 3,
          explanation: "Level 4 is decide, act and report afterwards. Level 3 requires checking before acting; Level 2 is recommend only.",
        },
        {
          id: "m3-q3",
          prompt: "What is the main difference between micromanagement and staying informed?",
          options: [
            "Micromanagement controls how the work is done; staying informed tracks whether the outcome is being achieved",
            "There is no difference; both involve checking on staff",
            "Staying informed means checking every piece of work before it goes out, forever",
            "Micromanagement only happens in large organisations",
          ],
          correctIndex: 0,
          explanation: "Staying informed through results and regular check-ins lets the person own the method. Micromanagement controls the method itself, which undermines ownership.",
        },
        {
          id: "m3-q4",
          prompt: "An owner hands over invoicing by saying 'you do it now' and then stops checking entirely. Two months later, several invoices have not been sent. What went wrong?",
          options: [
            "The owner should never delegate invoicing",
            "The handover skipped the staged approach and agreed check-ins, so problems were not spotted early",
            "The employee should have been given a formal warning on day one",
            "Invoicing should be done only once a quarter",
          ],
          correctIndex: 1,
          explanation: "Handing over with no training stages and no check-ins is abdication, not delegation. A staged handover and regular check-ins on results catch issues early.",
        },
      ],
    },
    // ===== MODULE 4 =====
    {
      id: "m4-operating-rhythm",
      title: "The Weekly Operating Rhythm and Simple Tools",
      summary:
        "Systems and delegation need a heartbeat: a regular rhythm of short meetings and a small set of numbers that show whether the business is on track. This module covers the weekly operating rhythm, a one-page scorecard and how to choose simple tools.",
      lessons: [
        {
          id: "m4-meeting-rhythm",
          title: "Meetings that run the business",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `When everything runs through the owner, the business does not need meetings: the owner simply tells everyone what to do. Once you delegate, you need a different way to keep everyone aligned, solve problems and stay informed. That is the job of a regular **operating rhythm**: a small number of short, predictable meetings with a clear purpose.

Most owners hate meetings because the ones they have known were long, unfocused and repetitive. The answer is not fewer meetings at random, but the right meetings, kept short and run to a standard agenda.`,
            },
            {
              type: "table",
              caption: "Zulu Cooling Solutions: the operating rhythm",
              headers: ["Meeting", "When and how long", "Who", "Purpose"],
              rows: [
                ["Daily team huddle", "07:15, 10 minutes, standing", "All technicians and Lerato", "Today's jobs, safety, parts, any blockers"],
                ["Weekly leadership meeting", "Monday 08:00, 45 minutes", "Thabo, team leaders, Lerato", "Scorecard review, issues, priorities for the week"],
                ["Weekly one-to-ones", "15 minutes each, Thursday", "Thabo with each team leader and Lerato", "Progress on their outcomes, coaching, obstacles"],
                ["Monthly numbers review", "First Tuesday, 90 minutes", "Thabo and bookkeeper; Lerato for debtors", "Income statement, cash, debtors, margins against budget"],
                ["Quarterly planning", "Half a day", "Thabo and team leaders", "Review the quarter, choose three to five priorities for the next"],
              ],
            },
            {
              type: "framework",
              title: "A 45-minute weekly leadership meeting agenda",
              steps: [
                { name: "Good news (5 minutes)", description: "One win from each person: a happy customer, a problem solved, a team member who did well." },
                { name: "Scorecard (10 minutes)", description: "Each measure owner reports green or red against target. No discussion yet: just note the reds." },
                { name: "Priorities check (5 minutes)", description: "Are the quarter's priorities on track or off track?" },
                { name: "Issues (20 minutes)", description: "Take the most important reds and problems one at a time: identify the real cause, discuss briefly, decide an action with an owner and a date." },
                { name: "Wrap-up (5 minutes)", description: "Read back the actions agreed and who owns each. Rate the meeting from 1 to 10 and note how to improve it." },
              ],
            },
            {
              type: "text",
              md: `The **issues** section is where the value lies. Rather than long updates, the team spends most of the time solving the two or three problems that matter most this week. Each discussion ends with a clear action, an owner and a date, recorded on a simple action list that is checked at the start of the next meeting.

At first Thabo dominated the meetings, answering every issue himself. Over a few months, he learnt to ask "What do you suggest?" first, and to stay quiet long enough for his team leaders to answer. That shift, more than any document, is what built their confidence to decide without him.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Protect the rhythm",
              md: `Hold the meetings at the same time every week, start on time and end on time, even when you are busy. A predictable rhythm means people save non-urgent questions for the meeting instead of phoning you all day. That alone can give you back several hours a week.`,
            },
            {
              type: "scenario",
              title: "The meeting that runs over",
              situation: `Zulu Cooling's Monday meeting has crept up to two hours. Each team leader gives a long update on every job from the previous week, and the important problems are discussed in a rush at the end, if at all. Pieter suggests cancelling the meeting because "it's a waste of time".`,
              question: "What is the best fix?",
              options: [
                { text: "Cancel the meeting and go back to Thabo phoning each person individually.", quality: "poor", feedback: "This returns Thabo to the centre of every communication and removes the one place where the team solves problems together. The problem is how the meeting is run, not that it exists." },
                { text: "Keep the meeting but limit each update to ten minutes.", quality: "ok", feedback: "Shorter updates help, but the meeting would still be built around reporting rather than solving problems. The structure needs to change." },
                { text: "Switch to a fixed 45-minute agenda: quick scorecard check, then spend most of the time on the two or three most important issues, each ending in an action, owner and date.", quality: "best", feedback: "This changes the meeting from status reporting to problem-solving. The scorecard replaces long updates, and the issues section focuses attention where it matters." },
                { text: "Move the meeting to Friday afternoon so it feels less disruptive.", quality: "poor", feedback: "Changing the time does not fix a poorly structured meeting. A Friday slot may also make it harder to act on decisions in the week ahead." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Once you delegate, a regular operating rhythm replaces the owner telling everyone what to do.",
                "Use a few short meetings with clear purposes: daily huddle, weekly leadership meeting, one-to-ones, monthly numbers and quarterly planning.",
                "Spend most of the weekly meeting solving the top issues, each ending with an action, owner and date.",
                "Ask your team for solutions first; this builds their confidence to decide without you.",
              ],
            },
          ],
        },
        {
          id: "m4-scorecard",
          title: "The one-page scorecard",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A **scorecard** is a short list of the weekly numbers that tell you whether the business is on track. It lets you know how things are going without being in every conversation. If the numbers are green, you can trust the system. If one turns red, you know exactly where to look.

The monthly financial statements are essential, but they arrive weeks after the events they describe. A weekly scorecard tracks the **leading indicators**: the activities and results that drive the financial numbers before they show up in the accounts. See **Budgeting & Planning** for the monthly side.`,
            },
            {
              type: "framework",
              title: "Building a scorecard",
              steps: [
                { name: "Choose 5 to 12 measures", description: "Cover the whole flow of the business: sales activity, delivery, quality, cash. Fewer is better if they are the right ones." },
                { name: "Give each one an owner", description: "One named person reports each number and is responsible for it. The owner is not always the person who does all the work." },
                { name: "Set a weekly target", description: "A clear goal for each measure so the number reads as green or red." },
                { name: "Track 13 weeks at a time", description: "A rolling quarter on one page shows trends, not just this week." },
                { name: "Review it weekly, briefly", description: "In the leadership meeting, note the reds and take the most important into the issues discussion." },
              ],
            },
            {
              type: "table",
              caption: "Zulu Cooling Solutions: weekly scorecard (example week)",
              headers: ["Measure", "Owner", "Weekly target", "This week", "Status"],
              rows: [
                ["New enquiries", "Lerato", "25", "27", "Green"],
                ["Quotes sent", "Lerato", "20", "19", "Red"],
                ["Quotes sent within one working day", "Lerato", "90%", "95%", "Green"],
                ["Quote win rate (rolling 4 weeks)", "Lerato", "35%", "38%", "Green"],
                ["Jobs completed", "Mandla", "30", "31", "Green"],
                ["Callbacks", "Mandla", "1 or fewer", "1", "Green"],
                ["Invoices sent same day as job completion", "Lerato", "95%", "88%", "Red"],
                ["Debtors over 30 days", "Lerato", "Under R40 000", "R36 500", "Green"],
                ["Cash in bank", "Thabo", "Over R250 000", "R312 000", "Green"],
              ],
            },
            {
              type: "text",
              md: `Notice that the scorecard covers the whole flow: enquiries become quotes, quotes become jobs, jobs become invoices and invoices become cash. When a number goes red, the team can see where in the flow the problem sits. That week, invoices sent on the day of completion fell to 88%. In the issues discussion, the cause turned out to be two job cards that were not handed in from a site in Benoni. The fix was a rule that team leaders photograph completed job cards before leaving site.

The scorecard also changed Thabo's evenings. Instead of phoning each person to ask how things were going, he looked at one page on Monday morning.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Measures change behaviour, so choose carefully",
              md: `People focus on what is measured. If you measure only jobs completed, quality may slip as teams rush. Pair speed measures with quality measures (jobs completed and callbacks; quotes sent and win rate) so that improving one does not quietly damage another.`,
            },
            {
              type: "scenario",
              title: "The perfect numbers",
              situation: `For six weeks, every number on the scorecard has been green. Thabo feels relieved, but he also hears from two customers that technicians arrived late. Neither lateness nor punctuality is on the scorecard.`,
              question: "What should Thabo do?",
              options: [
                { text: "Ignore the comments: the scorecard is green, so the business is fine.", quality: "poor", feedback: "A scorecard is only as good as its measures. Customer comments are a signal that something important may not be tracked." },
                { text: "Add 'jobs started within the booked time window' to the scorecard for a few months, with an owner and target, and raise the issue at the next leadership meeting.", quality: "best", feedback: "This treats the scorecard as a living tool. Adding a measure for a newly visible issue makes it visible every week, and discussing it brings the team into the fix." },
                { text: "Replace the scorecard with daily phone calls to each technician.", quality: "poor", feedback: "This abandons a system that is mostly working and puts Thabo back in the middle of everything. A small adjustment is enough." },
                { text: "Add twenty new measures to be safe.", quality: "ok", feedback: "Adding the right measure is good, but adding twenty makes the scorecard unwieldy and dilutes attention. Keep it to the few numbers that matter." },
              ],
            },
            {
              type: "reflection",
              key: "systems-scorecard",
              prompt: "List five to eight weekly measures that would tell you whether your business is on track. Who would own each one, and what would the target be?",
            },
            {
              type: "takeaways",
              items: [
                "A weekly scorecard of 5 to 12 measures tells you whether the business is on track without being in every conversation.",
                "Cover the whole flow: enquiries, quotes, jobs, quality, invoices and cash.",
                "Give each measure one owner and a target, and track a rolling 13 weeks.",
                "Pair speed measures with quality measures, and update the scorecard when new issues emerge.",
              ],
            },
          ],
        },
        {
          id: "m4-simple-tools",
          title: "Choosing simple tools",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Tools can support your systems, but they cannot replace them. A common mistake is to buy an expensive software package in the hope that it will organise the business. If the process is unclear, the software simply automates the confusion.

Start with the process, then choose the simplest tool that supports it. For most small businesses, a small set of general tools does the job.`,
            },
            {
              type: "table",
              caption: "Types of tools and what they are for",
              headers: ["Type of tool", "Typical use", "Start simple with"],
              rows: [
                ["Shared documents and folders", "SOPs, checklists, price book, templates", "A shared cloud folder everyone can reach on their phone"],
                ["Task and project lists", "Action lists from meetings, project steps, who is doing what", "A shared task list or a simple board with columns"],
                ["Shared calendar and scheduling", "Job bookings, team schedules, leave", "A shared calendar with one colour per team"],
                ["Spreadsheet", "Weekly scorecard, price book, callback log", "One spreadsheet with a tab for each"],
                ["Messaging", "Quick updates, photos from site", "A team group, with rules about what belongs there"],
                ["Accounting software", "Invoicing, debtors, bank reconciliation", "Cloud accounting set up with your bookkeeper"],
                ["Job or field-service management (later)", "Job cards, scheduling, photos, invoicing in one place", "Only once your processes are stable and the simpler tools are straining"],
              ],
            },
            {
              type: "framework",
              title: "Questions to ask before adopting a tool",
              steps: [
                { name: "What process does it support?", description: "If you cannot name the process and the problem, you are not ready to choose a tool." },
                { name: "Will the team actually use it?", description: "Does it work on the phones your team already has, in the places they work, with the data they can afford?" },
                { name: "What does it cost in total?", description: "Monthly fees per user, setup, training time and the cost of switching later." },
                { name: "Where does the data live and who can access it?", description: "Customer information must be stored securely and only shared with people who need it. Remove access when someone leaves." },
                { name: "Can we start small?", description: "Prefer tools you can trial with one process or one team before rolling out." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Zulu Cooling's tool stack",
              md: `Thabo kept it deliberately simple: a shared cloud folder for SOPs, checklists and the price book; a shared calendar for scheduling; a spreadsheet for the scorecard and the callback log; the cloud accounting system his bookkeeper already used for invoicing; and a team messaging group for site photos. After a year, when jobs and teams were growing, he began to trial a field-service app with one team, because by then he knew exactly which process he wanted it to support.`,
            },
            {
              type: "scenario",
              title: "The shiny software",
              situation: `A salesperson demonstrates an all-in-one business management system to Thabo. It does scheduling, quoting, inventory, HR, payroll and customer marketing, at a monthly cost per user that would come to more than R6 000 a month for his team. The demo is impressive. Thabo's SOPs are only two months old and the team is still getting used to them.`,
              question: "What is the wisest decision?",
              options: [
                { text: "Sign up now: the system will force the business to become organised.", quality: "poor", feedback: "Software rarely creates discipline on its own. Introducing a complex system while processes are still settling usually leads to poor adoption, wasted fees and frustration." },
                { text: "Decline for now, keep using simple tools until the processes are stable, then evaluate options against the specific processes that are straining.", quality: "best", feedback: "This puts process before tools. Once Thabo knows which processes the simple tools cannot support, he can compare systems against real needs, and trial one with a single team." },
                { text: "Buy it but only use the scheduling feature.", quality: "ok", feedback: "This limits the disruption, but he would pay for a large system to use a small part of it. A simpler, cheaper tool might do the same job." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Tools support systems; they do not replace them. Define the process first.",
                "Start with simple, general tools: shared folders, a calendar, a task list, a spreadsheet and accounting software.",
                "Before adopting a tool, ask what process it supports, whether the team will use it, the total cost and how data is protected.",
                "Move to specialised software only when stable processes have outgrown the simple tools.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "In a well-run 45-minute weekly leadership meeting, where should most of the time go?",
          options: [
            "Detailed updates from each person on every job",
            "The owner explaining decisions already made",
            "General discussion of industry news",
            "Solving the two or three most important issues, each ending with an action, owner and date",
          ],
          correctIndex: 3,
          explanation: "Status can be covered quickly by the scorecard. The value of the meeting lies in solving the most important problems and leaving with clear actions.",
        },
        {
          id: "m4-q2",
          prompt: "A business measures only 'jobs completed per week'. What is the main risk?",
          options: [
            "Teams may rush and quality may fall, because nothing measures quality",
            "The measure is too difficult to calculate",
            "SARS requires more measures",
            "There is no risk; one measure is enough",
          ],
          correctIndex: 0,
          explanation: "People focus on what is measured. Pairing a speed measure with a quality measure, such as callbacks, prevents one improving at the expense of the other.",
        },
        {
          id: "m4-q3",
          prompt: "Why does a weekly scorecard focus on leading indicators such as quotes sent and win rate?",
          options: [
            "Because financial statements are no longer needed",
            "Because leading indicators are required by law",
            "Because they show problems in the flow of work weeks before they appear in the monthly financial results",
            "Because they are easier to manipulate",
          ],
          correctIndex: 2,
          explanation: "Leading indicators move before revenue, profit and cash do, so a weekly scorecard gives early warning and time to act. Monthly financials remain essential alongside it.",
        },
        {
          id: "m4-q4",
          prompt: "An owner wants to buy job management software because 'the business is disorganised'. Processes are not yet documented. What is the best advice?",
          options: [
            "Buy the most comprehensive system available",
            "Define and stabilise the key processes first using simple tools, then choose software that supports the processes that are straining",
            "Avoid all software permanently",
            "Let each employee choose their own app",
          ],
          correctIndex: 1,
          explanation: "Software automates whatever process exists, including a confused one. Stabilise processes first, then choose tools that solve specific, known problems.",
        },
      ],
    },
    // ===== MODULE 5 =====
    {
      id: "m5-business-without-you",
      title: "A Business That Runs Without You",
      summary:
        "The end goal is a business that serves customers well, grows and keeps its value whether or not you are there every day. This module looks at how to reduce dependence on yourself, why that makes the business more valuable, and how to plan the next twelve months.",
      lessons: [
        {
          id: "m5-dependence-and-value",
          title: "Why less dependence means more value",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Ask yourself: if you were unable to work for three months, what would happen to the business? For many owners the honest answer is that sales would stop, customers would drift away and the team would not know what to do. That is a risk to your income, your staff and your family. It is also a major reason why small businesses are often worth less than their owners expect.

Anyone who might put money into your business, whether a buyer, an investor, a funder or a lender, asks the same question: **will this business keep producing profit without the current owner doing everything?** The more the answer is yes, the lower the risk they see, and the more the business is worth to them.`,
            },
            {
              type: "framework",
              title: "Five areas where businesses depend on the owner",
              steps: [
                { name: "Customer relationships", description: "Do key customers buy because of you personally? Introduce team members, share account management and record customer history in a shared system." },
                { name: "Know-how", description: "Is critical knowledge only in your head? Document processes, pricing logic and technical know-how, and train others." },
                { name: "Decisions", description: "Does every decision need you? Agree delegation levels and limits so the team can act." },
                { name: "Supplier and banking relationships", description: "Are you the only contact? Add a second signatory or contact where appropriate, and introduce key staff." },
                { name: "Leadership", description: "Is there anyone who could run the day-to-day operation? Develop a second-in-command over time." },
              ],
            },
            {
              type: "text",
              md: `**How dependence affects value: an illustration.** Small businesses are often valued as a multiple of their sustainable annual profit. The multiple depends on many factors, including industry, growth, customer concentration and risk, so the numbers below are **purely illustrative**, not market data.

Zulu Cooling makes about **R900 000** a year in profit after paying Thabo a market salary. Imagine two versions of the business:

- **Owner-dependent:** Thabo does all the quoting, holds every key relationship and is the only person who can solve complex problems. A buyer sees a high risk that profit will fall once Thabo leaves, and might offer, say, **2 times profit: R1.8 million**.
- **Systemised:** documented processes, team leaders who run operations, a scorecard, Lerato handling quotes, and commercial customers who deal with several people. A buyer sees much lower risk and might offer, say, **3.5 times profit: R3.15 million**.

Same revenue, same profit, a difference of over **R1.3 million** in value, driven largely by how dependent the business is on its owner. See **Valuation & Exit Basics** for more on how businesses are valued.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "You benefit even if you never sell",
              md: `A business that runs without you gives you choices: to take leave, to focus on growth, to step back in later life, to recover from illness, or to pass the business on. It is also more attractive to funders and less stressful to run. Building it is worthwhile whether or not you ever plan to sell.`,
            },
            {
              type: "scenario",
              title: "The key account",
              situation: `Zulu Cooling's largest customer, a property management company, provides about 15% of revenue through maintenance contracts on 12 office buildings. The facilities manager calls Thabo directly for everything and has never spoken to anyone else at Zulu Cooling. Thabo is proud of the relationship.`,
              question: "What is the best way to reduce the business's dependence on Thabo here?",
              options: [
                { text: "Leave it alone: the relationship works and the customer is happy.", quality: "ok", feedback: "The relationship is valuable, but if Thabo is unavailable, a key 15% of revenue is at risk, and a buyer or funder would see it as a weakness. Some careful broadening is worth it." },
                { text: "Introduce Mandla as the day-to-day contact for technical matters and Lerato for scheduling and invoices, while Thabo keeps the senior relationship and quarterly reviews.", quality: "best", feedback: "This keeps the relationship strong while spreading it across the team. The customer gets faster service from the right person, and the business is no longer exposed if Thabo is away." },
                { text: "Hand the whole account to Mandla immediately and stop speaking to the customer.", quality: "poor", feedback: "An abrupt handover could unsettle a key customer who values Thabo's involvement. Broaden the relationship gradually rather than withdrawing." },
                { text: "Ask the customer to sign a longer contract so the relationship cannot be lost.", quality: "poor", feedback: "A longer contract might help with revenue security, but it does nothing about the dependence on Thabo for day-to-day service, which is the actual risk." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A business that depends on its owner is riskier and usually worth less to buyers, investors and funders.",
                "Reduce dependence across customer relationships, know-how, decisions, supplier and banking relationships, and leadership.",
                "In the illustration, the same R900 000 profit was worth R1.8 million owner-dependent and R3.15 million systemised.",
                "Independence gives you choices whether or not you ever sell.",
              ],
            },
          ],
        },
        {
          id: "m5-twelve-month-plan",
          title: "Your twelve-month plan to step back",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Becoming less central to your business does not happen in a weekend. It takes about a year of steady work: documenting, handing over, building the rhythm and developing people. The key is to make it a deliberate plan with quarterly milestones, rather than something you hope to get to when things are quieter.

Here is how Thabo's year unfolded.`,
            },
            {
              type: "table",
              caption: "Zulu Cooling Solutions: Thabo's twelve-month plan",
              headers: ["Quarter", "Focus", "Key results by quarter end"],
              rows: [
                ["Q1", "Diagnose and document", "Time audit done; installation, quoting and invoicing SOPs in use; callback log started; weekly scorecard live"],
                ["Q2", "Hand over core processes", "Lerato owns standard quotes and scheduling; Mandla owns purchasing; weekly leadership meeting and one-to-ones running; callbacks below 5%"],
                ["Q3", "Build leadership", "Team leaders solve most site problems; Mandla is acting operations lead; delegation levels raised; Thabo takes a week's leave with only a daily check-in"],
                ["Q4", "Grow and protect", "Thabo spends 14 hours a week selling to commercial customers; key accounts have a second contact; quarterly planning embedded; Thabo takes two weeks' leave"],
              ],
            },
            {
              type: "text",
              md: `By the end of the year, Thabo's week had changed shape. He worked **50 hours instead of 70**, and how he spent them had changed even more:`,
            },
            {
              type: "table",
              caption: "Thabo's week after twelve months (hours)",
              headers: ["Activity", "Before", "After"],
              rows: [
                ["Selling and key accounts", "4", "14"],
                ["Planning and reviewing the numbers", "0", "8"],
                ["Coaching team leaders and one-to-ones", "0", "8"],
                ["Pricing decisions and quote approvals above limit", "14 (all quoting)", "4"],
                ["Hiring and people", "0", "4"],
                ["Quality spot checks", "0", "4"],
                ["Customer escalations", "12 (all calls)", "4"],
                ["Admin", "10", "4"],
                ["Site visits, firefighting, technical rescues and purchasing", "30", "0"],
                ["**Total**", "**70**", "**50**"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The results after a year",
              md: `Callbacks fell from 8.3% to 3.3%, saving about R86 400 a year. Faster quoting lifted the win rate from 30% to 38%, adding about R25 000 a month in revenue. Thabo's extra selling time won two new commercial maintenance contracts. And for the first time in years, he took two weeks' leave in December, with one ten-minute call a day with Mandla.`,
            },
            {
              type: "framework",
              title: "Principles for stepping back",
              steps: [
                { name: "Plan by quarter", description: "Set three to five milestones a quarter and review them in quarterly planning." },
                { name: "Replace yourself in layers", description: "Start with routine processes, then decisions within limits, then team leadership. Do not hand over everything at once." },
                { name: "Invest in a second-in-command", description: "Identify and develop the person who could run day-to-day operations. Give them growing responsibility and, as they take it on, recognition and reward." },
                { name: "Test with absence", description: "Use planned leave as a test. Every phone call you receive while away shows a gap in the system to fix." },
                { name: "Redirect your time deliberately", description: "Decide in advance what you will do with freed-up hours: selling, planning, coaching. Otherwise they fill up with low-value work again." },
              ],
            },
            {
              type: "scenario",
              title: "The freed-up hours",
              situation: `Four months into the plan, Thabo has freed about 15 hours a week. Without noticing, he has started filling them by re-checking Lerato's quotes, joining site visits "just to see how things are going" and redesigning the company's letterhead.`,
              question: "What should Thabo do?",
              options: [
                { text: "Nothing: he has earned some time to do things he enjoys.", quality: "ok", feedback: "Some breathing space is healthy, but re-checking delegated work and dropping in on site visits undermines the handover. The freed hours are most valuable when used deliberately." },
                { text: "Block specific time in his calendar for selling, planning and coaching, and agree with himself to rely on the scorecard rather than re-checking delegated work.", quality: "best", feedback: "This redirects his time to the work only he should do, and protects the delegation he has worked hard to build. The scorecard tells him whether delegated outcomes are on track." },
                { text: "Take back quoting, since he clearly has the time now.", quality: "poor", feedback: "This reverses the progress made and returns the bottleneck. Having time available is the point of the plan, not a reason to take work back." },
                { text: "Cut his working hours to 30 a week immediately.", quality: "poor", feedback: "Reducing hours may be a goal eventually, but at this stage the business needs Thabo's time on selling, planning and developing his team leaders." },
              ],
            },
            {
              type: "reflection",
              key: "systems-twelve-month-plan",
              prompt: "Draft your own twelve-month plan: what three to five milestones would you set for each quarter? What will you do with the time you free up?",
            },
            {
              type: "takeaways",
              items: [
                "Stepping back takes about a year of deliberate work, planned in quarterly milestones.",
                "Replace yourself in layers: routine processes, then decisions within limits, then team leadership.",
                "Develop a second-in-command and use planned leave to test the system.",
                "Decide in advance how you will use freed-up time, or it will fill with low-value work again.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5-q1",
          prompt: "Two businesses each make R1.2 million profit. One depends heavily on its owner; the other has documented processes and a capable management team. Why would a buyer usually pay more for the second?",
          options: [
            "Because it has more staff",
            "Because buyers prefer businesses with newer software",
            "Because its profit is more likely to continue after the owner leaves, so the buyer sees lower risk",
            "Because owner-dependent businesses cannot legally be sold",
          ],
          correctIndex: 2,
          explanation: "Value reflects how confident a buyer is that profit will continue. Lower dependence on the owner means lower risk and usually a higher multiple.",
        },
        {
          id: "m5-q2",
          prompt: "An owner takes a week's leave and receives eight calls from staff. What is the most useful way to treat this?",
          options: [
            "As proof that delegation does not work",
            "As a reason never to take leave",
            "As a sign that staff are not committed",
            "As a list of gaps in processes, decision rights or training to fix",
          ],
          correctIndex: 3,
          explanation: "Each call shows something the system does not yet cover. Planned absence is a useful test of where more documentation, authority or training is needed.",
        },
        {
          id: "m5-q3",
          prompt: "Which action best reduces a business's dependence on the owner for a key customer relationship?",
          options: [
            "Introducing team members as day-to-day contacts while the owner keeps a senior role in the relationship",
            "Asking the customer to deal only with the owner",
            "Ending the relationship to reduce concentration risk",
            "Offering the customer a large discount",
          ],
          correctIndex: 0,
          explanation: "Broadening the relationship gradually keeps the customer happy and means the business is no longer exposed if the owner is unavailable.",
        },
        {
          id: "m5-q4",
          prompt: "Why should an owner decide in advance how to use time freed by delegation?",
          options: [
            "Because SARS requires owners to work a minimum number of hours",
            "Because freed time tends to fill with low-value work or re-checking delegated tasks unless it is deliberately redirected",
            "Because staff need to approve the owner's calendar",
            "Because delegation only works if the owner works fewer hours",
          ],
          correctIndex: 1,
          explanation: "Without a plan, freed hours drift back into low-value work or micromanagement. Blocking time for selling, planning and coaching captures the value of delegation.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa-q1",
        prompt: "An owner's time audit shows 15 hours a week spent on quoting standard jobs, 10 on admin and 3 on selling to key customers. Which should be the first priority to hand over?",
        options: [
          "Quoting standard jobs, supported by a price book, an SOP and a staged handover",
          "Selling to key customers",
          "Nothing; the owner should simply work faster",
          "Strategy and annual planning",
        ],
        correctIndex: 0,
        explanation: "Standard quoting is frequent, takes a lot of owner time and can be standardised, so it is a strong candidate. Selling to key customers and strategy are the kind of work the owner should keep and spend more time on.",
      },
      {
        id: "fa-q2",
        prompt: "A cleaning company completes 300 jobs a month with 18 complaints needing a return visit. After introducing a checklist, return visits fall to 6. Each return visit costs R500. What is the annual saving?",
        options: ["R6 000", "R72 000", "R108 000", "R36 000"],
        correctIndex: 1,
        explanation: "Twelve fewer return visits a month × R500 = R6 000 a month, or R72 000 a year. The complaint rate falls from 6% to 2%.",
      },
      {
        id: "fa-q3",
        prompt: "Which instruction gives a staff member the greatest authority while keeping the owner informed afterwards?",
        options: [
          "Find out the options and recommend one to me.",
          "Do exactly what I have written here.",
          "Decide what to do, go ahead, and tell me what you did at our weekly check-in.",
          "Tell me what you plan to do before you do it.",
        ],
        correctIndex: 2,
        explanation: "Deciding, acting and reporting afterwards is Level 4. Recommending is Level 2, following instructions is Level 1, and checking before acting is Level 3.",
      },
      {
        id: "fa-q4",
        prompt: "An owner writes a 20-page procedure for invoicing. Nobody uses it. What is the most likely fix?",
        options: [
          "Make staff sign that they have read it",
          "Add more detail about unusual cases",
          "Abandon written procedures altogether",
          "Rewrite it as a one-page SOP with a checklist, written with the person who does the invoicing, and put it where they will see it",
        ],
        correctIndex: 3,
        explanation: "Short, practical, co-written procedures that are easy to find get used. Long documents and signatures do not change daily behaviour.",
      },
      {
        id: "fa-q5",
        prompt: "A team leader has been given purchasing at 'decide, act and tell me afterwards' within a R20 000 weekly limit. A supplier offers a 12-month exclusive deal worth R400 000. What should happen?",
        options: [
          "The team leader should treat it as outside the agreed limits, analyse the offer and recommend a decision to the owner",
          "The team leader should sign it, as purchasing is delegated",
          "The owner should remove purchasing from the team leader",
          "The deal should be ignored",
        ],
        correctIndex: 0,
        explanation: "The deal is far outside the agreed limits, so it comes back to the owner, ideally with the team leader's analysis and recommendation. Escalating it shows the system working.",
      },
      {
        id: "fa-q6",
        prompt: "An owner hands quoting to an administrator and keeps rewriting her quotes in a different style, even when the prices and terms are correct. What is the main risk?",
        options: [
          "The quotes will be legally invalid",
          "The administrator will stop taking ownership and the work will drift back to the owner",
          "Customers will receive too many quotes",
          "There is no risk; this is good quality control",
        ],
        correctIndex: 1,
        explanation: "Rewriting work that is correct but different is micromanagement. It undermines ownership and pulls the owner back into the bottleneck. Judge results, not style.",
      },
      {
        id: "fa-q7",
        prompt: "Which weekly scorecard is best balanced?",
        options: [
          "Jobs completed, jobs completed by team, jobs completed by area",
          "Revenue and profit only",
          "Enquiries, quotes sent, win rate, jobs completed, callbacks, invoices sent on time, debtors over 30 days and cash in bank",
          "Number of meetings held and emails sent",
        ],
        correctIndex: 2,
        explanation: "A balanced scorecard covers the whole flow, from enquiry to cash, and pairs speed with quality. Monthly profit is essential but too late to steer the week.",
      },
      {
        id: "fa-q8",
        prompt: "A weekly meeting regularly runs two hours, mostly on individual updates. Which change will most improve it?",
        options: [
          "Cancel it and rely on WhatsApp messages",
          "Hold it less often but keep the format",
          "Invite more people",
          "Use a fixed agenda with a quick scorecard review and most of the time spent solving the top issues, each ending with an action, owner and date",
        ],
        correctIndex: 3,
        explanation: "Replacing long updates with a scorecard and focusing on solving issues turns the meeting into a tool for running the business.",
      },
      {
        id: "fa-q9",
        prompt: "A technician makes the same installation error three times in a month. What is the best first response?",
        options: [
          "Investigate the cause with the technician, looking at the process, training, tools and time pressure, then fix it and update the checklist if needed",
          "Issue a final written warning",
          "Have the owner inspect every job personally from now on",
          "Ignore it unless a customer complains formally",
        ],
        correctIndex: 0,
        explanation: "A repeated error is information about the system. Finding and fixing the cause prevents recurrence; individual accountability follows if the agreed process is being ignored.",
      },
      {
        id: "fa-q10",
        prompt: "An owner wants to buy an expensive all-in-one system before any processes are documented. What is the best advice?",
        options: [
          "Buy it, since it will organise the business automatically",
          "Document and stabilise the key processes using simple tools first, then choose software for the processes that are straining",
          "Ask each employee to choose their own tools",
          "Avoid technology entirely",
        ],
        correctIndex: 1,
        explanation: "Software automates whatever process exists. Clear, stable processes first make it possible to choose the right tool and get the team to use it.",
      },
      {
        id: "fa-q11",
        prompt: "Using an illustrative multiple, a business making R800 000 profit might be valued at 2 times profit if it depends heavily on the owner, or 3 times if it runs without the owner. What is the difference in value?",
        options: ["R400 000", "R1.6 million", "R800 000", "R2.4 million"],
        correctIndex: 2,
        explanation: "2 × R800 000 = R1.6 million; 3 × R800 000 = R2.4 million. The difference is R800 000, driven by lower dependence on the owner.",
      },
      {
        id: "fa-q12",
        prompt: "Six months into stepping back, an owner has freed 12 hours a week but fills them by joining site visits and re-checking delegated work. What should the owner do?",
        options: [
          "Take back the delegated work, since there is now time",
          "Reduce working hours to 20 a week immediately",
          "Continue, because checking is always good",
          "Block time for selling, planning and coaching, and rely on the scorecard to monitor delegated outcomes",
        ],
        correctIndex: 3,
        explanation: "Freed time is valuable only if it is redirected to work that only the owner should do. The scorecard keeps the owner informed without undoing the delegation.",
      },
    ],
  },
};

export default course;
