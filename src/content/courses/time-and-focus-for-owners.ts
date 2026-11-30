import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * - The WhatsApp Business app offers automated away messages, greeting messages and saved quick
 *   replies. Source: https://www.whatsappbusiness.com/products/business-app-features/ (checked 2026-11-30).
 *   Stated generically, without menu paths or limits, because menus change. VERIFIED (feature exists).
 * - No tax rates, thresholds, fees, dates or legislation are stated in this course.
 *
 * Running case: Coastline Print & Signage (Pty) Ltd, a fictional Durban print, branding and signage
 * business owned by Ayesha Patel. Nine staff. Ayesha is the best designer and the main salesperson.
 * Two-week time audit, average week = 55 hours:
 *   Production work (design, artwork, overseeing jobs) 14
 *   Quoting and customer queries 11
 *   WhatsApp, email and phone 9
 *   Admin and invoicing 7
 *   Supplier runs and errands 5
 *   Fixing staff problems and interruptions 6
 *   Sales and marketing (new customers) 2
 *   Planning and strategy 1
 *   Total: 14 + 11 + 9 + 7 + 5 + 6 + 2 + 1 = 55
 *   "On the business" = sales and marketing 2 + planning 1 = 3 hours (about 5%).
 * Target week after one quarter, capped at 50 hours:
 *   Production 12, Quoting 8, Comms 7 (batched), Admin 5, Errands 2, Interruptions 4,
 *   Sales and marketing 8, Planning and weekly review 4.
 *   Total: 12 + 8 + 7 + 5 + 2 + 4 + 8 + 4 = 50. "On the business" = 8 + 4 = 12 hours (24%).
 * Quarterly goals: (1) win five new corporate accounts; (2) train Sipho to quote standard jobs;
 *   (3) invoices out within two working days of job completion.
 * Errand delegation: a driver at R150 an hour for 3 of the 5 hours of supplier runs = R450 a week.
 */

const course: CourseContent = {
  slug: "time-and-focus-for-owners",
  description: `Most owners start a business to gain control over their time. A few years in, many find the opposite: days swallowed by customer queries, WhatsApp messages, staff questions, quotes and admin, with the important work (finding new customers, improving the business, planning ahead) squeezed into late nights or never done at all. You are working hard, but mostly *in* the business, keeping today running, rather than *on* it, building what comes next.

**Time & Focus for Owners** is about building your personal operating system as an owner. We follow Ayesha Patel, the fictional owner of a Durban print and signage business, as she audits where her 55-hour week actually goes, discovers she spends only three hours on growing the business, and rebuilds her week around a few quarterly goals. You will learn to run a time audit, set quarterly goals and turn them into a weekly plan, block time for deep work, tame interruptions, WhatsApp and email, say no to the wrong things, manage your energy rather than just your hours, and close each week with a short review that keeps the whole system honest.

This course is deliberately personal and practical. It complements Prioritisation & Trade-offs, which covers prioritisation frameworks for teams and organisations, and Systems & Delegation, which covers handing work to others in depth. Here the focus is on you: your calendar, your phone, your energy and your week.`,
  outcomes: [
    "Run a two-week time audit and identify where your working hours actually go",
    "Distinguish work in the business from work on the business, and set a target for each",
    "Set no more than three quarterly goals and translate them into a realistic weekly plan",
    "Use time blocking to protect deep work and batch shallow work",
    "Reduce interruptions from staff, WhatsApp, email and calls without damaging customer service",
    "Say no, or not now, to requests that do not serve your goals, and manage your energy across the day and week",
    "Run a 30-minute weekly review that keeps your plan, goals and calendar aligned",
  ],
  audience: [
    "Owners of small businesses who feel permanently busy but not productive",
    "Founders who are the bottleneck for decisions, quotes or customer service",
    "Side-hustlers fitting a growing business around a job and family",
    "Professionals planning to start a business who want good habits from the start",
  ],
  modules: [
    // MODULE 1
    {
      id: "m1-where-time-goes",
      title: "Where Your Time Actually Goes",
      summary:
        "You cannot manage time you cannot see. This module shows you how to run a simple time audit, read the results honestly and separate the work that keeps the business running today from the work that builds its future.",
      lessons: [
        {
          id: "m1-time-audit",
          title: "Running a time audit",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Ask most owners where their time goes and they will give you a confident answer. Ask them to track it for two weeks and the answer almost always changes. Memory is a poor guide to time: we remember the big tasks and forget the dozens of small interruptions, messages and errands that fill the gaps. We also tend to overestimate time spent on important work and underestimate time lost to reactive work.

A **time audit** replaces impressions with evidence. It is simple, slightly tedious and one of the most useful things you can do as an owner.`,
            },
            {
              type: "framework",
              title: "How to run a two-week time audit",
              steps: [
                { name: "Choose two ordinary weeks", description: "Avoid weeks with public holidays, leave or unusual events. Two weeks gives a more reliable picture than one, because businesses have weekly rhythms (month-end admin, Monday rushes)." },
                { name: "Record in 30-minute blocks", description: "Use a notebook, a spreadsheet or a free time-tracking app. Every 30 minutes, or whenever you switch tasks, note what you did. Rough is fine; honest is essential. Include evenings and weekends if you work then." },
                { name: "Use a few simple categories", description: "Group activities into seven or eight categories that fit your business, for example: production or delivery, customer queries and quoting, messages (WhatsApp, email, calls), admin and finance, errands, staff issues and interruptions, sales and marketing, and planning." },
                { name: "Mark how each block started", description: "Put a small mark next to blocks that were reactive (someone else's request, an interruption) rather than planned. The ratio of reactive to planned time is often the most revealing number." },
                { name: "Total and reflect", description: "At the end, add up the hours per category and per week. Then ask the questions in the next part of this lesson." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Ayesha and Coastline Print & Signage",
              md: `**Ayesha Patel** owns **Coastline Print & Signage (Pty) Ltd** in Durban: vehicle branding, banners, shopfront signage and corporate print. She has nine staff, she is the best designer in the business and she is also its main salesperson. She works about 55 hours a week and feels she never gets to the work that would grow the business: following up corporate leads, improving her pricing and developing her team.

When her accountant suggested a time audit, Ayesha was sceptical. \"I know where my time goes. I'm doing the work.\" She tracked two ordinary weeks anyway.`,
            },
            {
              type: "table",
              caption: "Ayesha's time audit: average week over two weeks",
              headers: ["Category", "Hours per week", "Share"],
              rows: [
                ["Production work (design, artwork, overseeing jobs)", "14", "25%"],
                ["Quoting and customer queries", "11", "20%"],
                ["WhatsApp, email and phone", "9", "16%"],
                ["Admin and invoicing", "7", "13%"],
                ["Fixing staff problems and interruptions", "6", "11%"],
                ["Supplier runs and errands", "5", "9%"],
                ["Sales and marketing (new customers)", "2", "4%"],
                ["Planning and strategy", "1", "2%"],
                ["**Total**", "**55**", "**100%**"],
              ],
            },
            {
              type: "text",
              md: `Ayesha was surprised by three things. First, only **3 hours a week (about 5%)** went on sales, marketing and planning, the work she believed mattered most for the business's future. Second, **9 hours** went on messages and another **6** on interruptions, much of it in fragments of two to ten minutes. Third, she marked almost 60% of her blocks as reactive: she was spending most of her week responding to other people's priorities.

**Questions to ask of your own audit:**

1. Which categories took more time than I expected? Which took less?
2. What share of my time was planned, and what share was reactive?
3. What am I doing that someone else could do, perhaps better or more cheaply?
4. What am I doing that does not need to be done at all?
5. Which work, if I did more of it, would make the biggest difference to the business in a year?

The answers form the raw material for the rest of this course.`,
            },
            {
              type: "scenario",
              title: "Too busy to track",
              situation: `Ayesha's friend Bongani, who runs a small plumbing business, hears about her audit and says: \"I'm too busy to track my time. I'd be wasting time measuring how I waste time. I already know the problem is that I need more staff.\"`,
              question: "What is the most helpful response?",
              options: [
                {
                  text: "Agree: if he already knows the answer is more staff, he should start hiring.",
                  quality: "poor",
                  feedback:
                    "He may need staff, but without evidence he doesn't know which work to hand over, how many hours it involves or whether the problem is really volume rather than interruptions and inefficiency. Hiring is expensive; a two-week audit is nearly free.",
                },
                {
                  text: "Suggest he tracks just two weeks in rough 30-minute blocks, which takes a few minutes a day, so that if he does hire, he knows exactly what work to give the new person.",
                  quality: "best",
                  feedback:
                    "This addresses his real objection (time) and links the audit to his own goal. A few minutes a day is a small cost compared with the price of a wrong hire. The audit may confirm he needs staff, or reveal that better scheduling and fewer interruptions free enough time.",
                },
                {
                  text: "Tell him he clearly has a time-management problem and should do a course on it.",
                  quality: "ok",
                  feedback:
                    "There may be truth in it, but the framing is likely to put him on the defensive. A specific, light-touch suggestion that serves his own goal is more persuasive.",
                },
              ],
            },
            {
              type: "reflection",
              key: "tf-m1-guess",
              prompt: "Before you track anything, guess how many hours a week you spend in each of your main categories. Write the guesses down so you can compare them with your actual audit.",
            },
            {
              type: "takeaways",
              items: [
                "Memory is a poor guide to time; a two-week audit replaces impressions with evidence.",
                "Track in rough 30-minute blocks, using seven or eight categories that fit your business.",
                "Mark reactive blocks; the share of reactive time is often the most revealing number.",
                "Use the results to ask what you should do more of, hand over or stop.",
              ],
            },
          ],
        },
        {
          id: "m1-on-versus-in",
          title: "Working on the business versus in it",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A useful way to read any time audit is to split work into two kinds.

**Working in the business** is the work that delivers today: serving customers, producing the product, answering queries, doing the admin, fixing today's problems. It is essential. Without it there is no business.

**Working on the business** is the work that builds tomorrow: finding new customers and markets, improving pricing and processes, developing your team, planning, reviewing the numbers, building systems so the business depends less on you. It is rarely urgent, which is exactly why it gets crowded out.

Both matter. The problem is not that owners work in the business; it is that many work *only* in it. When almost all your time goes on today, the business can only grow as far as your personal capacity allows, and it stays fragile, because everything depends on you being there.`,
            },
            {
              type: "table",
              caption: "Examples of in versus on work",
              headers: ["Working in the business", "Working on the business"],
              rows: [
                ["Designing a banner for a customer", "Creating design templates so staff can produce standard banners"],
                ["Answering a pricing query", "Reviewing your price list against costs and competitors"],
                ["Chasing an overdue invoice", "Changing payment terms and invoicing routines so fewer invoices go overdue"],
                ["Fixing a mistake on a job", "Running a learning review and changing the process so it does not recur"],
                ["Responding to an enquiry", "Building a referral programme or contacting target corporate clients"],
                ["Covering for an absent staff member", "Cross-training staff and documenting key tasks"],
              ],
            },
            {
              type: "text",
              md: `Notice that much "on" work is about **reducing future "in" work**. Templates, documented processes, better payment terms and trained staff all cut the time the business needs from you. This is how owners escape the trap: a few hours a week of "on" work, done consistently, gradually frees more time for more "on" work.

**How much is enough?** There is no universal figure, and it depends on the stage and size of your business. A solo service provider will spend most of their time delivering. An owner with a team of nine, like Ayesha, should be spending a meaningful share of each week on the business. A practical starting target for many owners is **at least one full day a week, or about 20% of working hours**, protected for "on" work, built up gradually if you are starting from near zero.

Ayesha set herself a target: within one quarter, at least **10 hours a week** on sales, marketing and planning, up from 3, without working more than 50 hours in total. That meant finding at least 12 hours a week to remove or hand over from her current "in" work. The rest of this course shows how she did it.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "The owner as bottleneck",
              md: `If staff regularly wait for you to approve, quote, check or decide before work can move, you are a bottleneck. Every hour you spend on work only you can do (because you have never handed it over) is an hour the business cannot grow beyond. A good test: list the five things that stop when you are away for a day. Each one is a candidate for a process, a rule or a trained stand-in.`,
            },
            {
              type: "scenario",
              title: "The urgent design job",
              situation: `It is Wednesday morning, the slot Ayesha had blocked to call five corporate leads. A long-standing customer phones: he needs a vehicle wrap design by Friday and wants Ayesha personally because \"nobody else gets it right\". Her designer, Thandi, is capable but less experienced on vehicle wraps.`,
              question: "What should Ayesha do?",
              options: [
                {
                  text: "Cancel the lead calls and do the design herself. Keeping existing customers happy comes first.",
                  quality: "ok",
                  feedback:
                    "Looking after a good customer matters, and occasionally this is the right call. But if every urgent customer request displaces her \"on\" time, the leads never get called and Thandi never develops. It confirms the pattern she is trying to break.",
                },
                {
                  text: "Brief Thandi on the job, keep the lead calls, review Thandi's draft on Thursday morning and tell the customer she will personally sign off the design.",
                  quality: "best",
                  feedback:
                    "This protects the customer's quality, the \"on\" time and Thandi's development at the same time. Ayesha's review keeps standards high while building the capability that will free her from this kind of work in future.",
                },
                {
                  text: "Tell the customer she is too busy this week and he will have to wait until next week.",
                  quality: "poor",
                  feedback:
                    "This protects her time but risks a long-standing customer, when there is an option that serves both. Saying no is sometimes right, but not when a well-briefed team member can do the work with a quality check.",
                },
              ],
            },
            {
              type: "reflection",
              key: "tf-m1-on-target",
              prompt: "Roughly how many hours a week do you spend working on the business now? What target would be realistic within one quarter, and which in-business work would need to move to make room?",
            },
            {
              type: "takeaways",
              items: [
                "Working in the business delivers today; working on it builds tomorrow. Both matter.",
                "Owners who work only in the business cap its growth at their own capacity and keep it fragile.",
                "Much on-the-business work reduces future in-the-business work, creating a virtuous cycle.",
                "A practical starting target for many owners is around one day a week on the business, built up gradually.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "tf-q1-1",
          prompt: "An owner believes he spends most of his time on sales. Why is a two-week time audit useful before he changes anything?",
          options: [
            "Memory tends to overestimate important work and miss small interruptions; the audit shows where time actually goes",
            "It is required by SARS for owner-managed businesses",
            "It proves he should hire more staff",
            "It replaces the need for a weekly plan",
          ],
          correctIndex: 0,
          explanation:
            "Our memory of time is unreliable, especially for fragmented, reactive work. An audit gives evidence to base changes on. It does not automatically justify hiring or replace planning.",
        },
        {
          id: "tf-q1-2",
          prompt: "Which of these is an example of working ON the business?",
          options: [
            "Delivering a customer order personally",
            "Writing a simple checklist so staff can handle standard quotes without you",
            "Answering a customer's WhatsApp about delivery times",
            "Fixing a printer jam during a rush job",
          ],
          correctIndex: 1,
          explanation:
            "A checklist that lets staff quote standard jobs improves the business's capacity and reduces future demands on the owner. The other options are necessary, but they deliver today's work.",
        },
        {
          id: "tf-q1-3",
          prompt: "An owner's audit shows 70% of her time blocks were reactive. What does this most likely tell her?",
          options: [
            "She is very responsive, which is always good",
            "Her business is too small to plan",
            "Most of her week is driven by other people's requests rather than her own priorities",
            "She should stop answering customers",
          ],
          correctIndex: 2,
          explanation:
            "A high reactive share means her week is shaped by incoming demands. Some responsiveness is necessary, but at 70% there is little room for planned, important work. The answer is to reduce and batch reactive work, not to ignore customers.",
        },
        {
          id: "tf-q1-4",
          prompt: "Staff at a small bakery cannot finalise any custom cake order until the owner approves it, and orders pile up when she is busy. What is the best description of the problem?",
          options: [
            "The staff are not working hard enough",
            "The bakery has too many customers",
            "Custom cakes are not profitable",
            "The owner is a bottleneck; clear guidelines and delegated approval would let work flow without her",
          ],
          correctIndex: 3,
          explanation:
            "When work waits for the owner, the owner limits the business's capacity. Guidelines (for example, standard designs and price bands) and delegated approval within limits let orders move while she focuses on exceptions.",
        },
      ],
    },
    // MODULE 2
    {
      id: "m2-priorities-and-weekly-plan",
      title: "Priorities That Drive the Week",
      summary:
        "Without clear goals, every request looks equally important. This module shows you how to set no more than three quarterly goals, turn them into a realistic weekly plan, and keep the system on track with a short weekly review.",
      lessons: [
        {
          id: "m2-quarterly-goals",
          title: "Setting quarterly goals",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `To decide what deserves your limited "on" time, you need to know what you are trying to achieve. Annual goals are often too distant to drive weekly action, and weekly to-do lists are too short-term to build anything significant. A **quarter (about 13 weeks)** is a useful middle ground: long enough to make real progress on something meaningful, short enough to stay focused and adjust.

The most common mistake is setting too many goals. Owners write a list of eight or ten priorities, make a little progress on each and finish the quarter with nothing completed. **Three goals is a practical maximum** for most owners, alongside running the business. One or two is often better.`,
            },
            {
              type: "framework",
              title: "What makes a good quarterly goal",
              steps: [
                { name: "It matters", description: "Achieving it will make a real difference to the business: more customers, better margins, less dependence on you, healthier cash flow. Ask: if I achieve only this in the next 13 weeks, will I be glad?" },
                { name: "It is specific and measurable", description: "You will know without argument whether you achieved it. \"Grow corporate sales\" is vague; \"win five new corporate accounts\" is clear." },
                { name: "It is within your influence", description: "Focus on what you and your team can make happen. You cannot control whether a customer signs, but you can control how many qualified proposals you send." },
                { name: "It has a first step", description: "If you cannot name the first action you will take this week, the goal is not yet clear enough." },
                { name: "It fits your capacity", description: "Be honest about the time available after running the business. A goal that needs 20 hours a week when you have 10 is a wish." },
              ],
            },
            {
              type: "text",
              md: `**Break each goal into milestones.** Thirteen weeks is long enough to drift. Break each goal into three or four milestones, roughly one a month, so you can see early whether you are on track.

Ayesha's audit pointed clearly to three problems: almost no time on finding new customers, too much time on quoting, and slow invoicing that hurt cash flow. She turned them into three quarterly goals:`,
            },
            {
              type: "table",
              caption: "Ayesha's quarterly goals and milestones",
              headers: ["Goal", "Month 1 milestone", "Month 2 milestone", "Month 3 milestone"],
              rows: [
                ["1. Win five new corporate accounts", "List of 30 target companies; 15 contacted", "All 30 contacted; 8 proposals sent", "Follow-ups complete; 5 accounts signed"],
                ["2. Train Sipho to quote standard jobs", "Quote checklist and price guide written", "Sipho quotes with Ayesha checking every quote", "Sipho quotes standard jobs alone; Ayesha checks a weekly sample"],
                ["3. Invoices out within two working days of job completion", "Job-completion checklist includes invoice step", "Admin assistant invoices daily; Ayesha approves weekly", "95% of invoices within two days for the month"],
              ],
            },
            {
              type: "text",
              md: `Notice that two of the three goals are partly about **freeing Ayesha's time**. Training Sipho to quote reduces her 11 hours on quoting. Moving invoicing to a daily routine run by the admin assistant reduces her admin. That freed time pays for the first goal: winning corporate accounts.

Note what is *not* on the list: a new website, a second branch, new equipment, a social media overhaul. Some of those may be good ideas. They can wait for a future quarter. Writing them on a "later" list stops them nagging at you without diluting your focus now. For deeper tools on choosing between competing options, see Prioritisation & Trade-offs.`,
            },
            {
              type: "scenario",
              title: "Nine goals for the quarter",
              situation: `Ayesha's first draft of her quarterly goals had nine items: win corporate accounts, train Sipho, fix invoicing, new website, start an Instagram page, buy a new large-format printer, write an employee handbook, find a cheaper vinyl supplier and get the shop repainted.`,
              question: "What should she do with the list?",
              options: [
                {
                  text: "Keep all nine. Ambitious goals push the business forward, and she can work extra hours if needed.",
                  quality: "poor",
                  feedback:
                    "Nine goals alongside running a busy business almost always means a little progress on everything and completion of nothing. Working extra hours also contradicts her aim of a 50-hour week.",
                },
                {
                  text: "Choose the three that will make the biggest difference and free up her time, put the rest on a \"later\" list, and review that list next quarter.",
                  quality: "best",
                  feedback:
                    "This concentrates her limited time where it matters most, while the later list captures good ideas without letting them distract her. Choosing goals that free time also makes the next quarter's goals easier to achieve.",
                },
                {
                  text: "Pick the three easiest goals so she can be sure of completing them and build momentum.",
                  quality: "ok",
                  feedback:
                    "Quick wins can build momentum, but choosing goals by ease rather than impact risks spending the quarter on things that matter little, like repainting, while the real problems persist.",
                },
              ],
            },
            {
              type: "reflection",
              key: "tf-m2-goals",
              prompt: "Draft up to three goals for your next quarter. For each, write how you will measure it and the first step you will take this week.",
            },
            {
              type: "takeaways",
              items: [
                "A quarter is long enough to achieve something meaningful and short enough to stay focused.",
                "Set three goals at most; one or two is often better.",
                "Good goals matter, are measurable, are within your influence, have a first step and fit your capacity.",
                "Break each goal into monthly milestones, and keep a later list for good ideas that must wait.",
                "Prefer goals that free your time; they make every future quarter easier.",
              ],
            },
          ],
        },
        {
          id: "m2-weekly-plan",
          title: "From goals to a weekly plan",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Quarterly goals only work if they show up in your calendar every week. Most owners do not fail at goal setting; they fail at the step between the goal and Tuesday morning. The **weekly plan** closes that gap.

A weekly plan is not a long to-do list. It is a short set of decisions about what this week is for, made before the week starts and the requests pile in. Spending 20 to 30 minutes on it, ideally on Friday afternoon or Sunday evening (see the weekly review in the next lesson), can shape the whole week.`,
            },
            {
              type: "framework",
              title: "A one-page weekly plan",
              steps: [
                { name: "Fixed commitments", description: "Start with what is already set: client meetings, deliveries, staff meetings, school runs, exercise. These are the boundaries of your week." },
                { name: "Goal actions (big rocks)", description: "Choose one to three specific actions that move each quarterly goal forward this week. \"Call eight target companies.\" \"Write the quote checklist.\" Put each in the calendar as a time block, not just on a list." },
                { name: "Operational must-dos", description: "The in-the-business tasks that must happen this week: payroll, a VAT return if you are registered, key deliveries, a difficult customer conversation. List them and estimate their time." },
                { name: "Buffer", description: "Leave unplanned time, typically 20 to 30% of the week for owners, for the interruptions and surprises that will certainly come. A plan with no buffer collapses on Monday." },
                { name: "Not this week", description: "Write down what you are deliberately not doing this week. It is easier to ignore a task once you have consciously decided to." },
              ],
            },
            {
              type: "text",
              md: `**Schedule the big rocks first.** The well-known image is a jar: if you fill it with sand (small tasks) first, the big rocks (important goal work) will not fit. Put the rocks in first and the sand fills the gaps. In practice, that means blocking your goal actions in the calendar before the week fills with meetings and requests, and choosing your best hours for them (more on energy in Module 4).

**Plan for what is realistic.** If your audit showed 9 hours a week of messages and 6 of interruptions, do not plan a week that assumes neither will happen. Plan for them, then work in the next module on reducing them.

Here is the skeleton of Ayesha's plan for week 3 of the quarter:`,
            },
            {
              type: "table",
              caption: "Ayesha's weekly plan, week 3 (extract)",
              headers: ["Element", "This week"],
              rows: [
                ["Fixed commitments", "Monday 8:00 team huddle; Wednesday 14:00 site visit for shopfront; Thursday 6:00 gym; Friday 15:00 weekly review"],
                ["Goal 1 actions", "Tuesday and Thursday 8:30 to 10:30: call 8 target companies, send 2 proposals"],
                ["Goal 2 actions", "Monday 14:00 to 16:00: finish quote checklist with Sipho"],
                ["Goal 3 actions", "Wednesday 10:00 to 10:30: agree daily invoicing routine with admin assistant"],
                ["Operational must-dos", "Payroll on Thursday; artwork for two vehicle wraps; supplier meeting on vinyl pricing"],
                ["Buffer", "About 12 hours unallocated across the week"],
                ["Not this week", "Website ideas, Instagram, printer quotes (on the later list)"],
              ],
            },
            {
              type: "scenario",
              title: "The plan is gone by Tuesday",
              situation: `By Tuesday afternoon of her first planned week, Ayesha's plan has fallen apart. A rush order, two staff questions that turned into an hour each and a supplier delivery problem used up her Tuesday morning call block. She is tempted to give up on weekly planning: \"My business is too unpredictable for plans.\"`,
              question: "What is the most useful conclusion?",
              options: [
                {
                  text: "Planning doesn't work in a reactive business like hers. She should go back to dealing with things as they come.",
                  quality: "poor",
                  feedback:
                    "Unpredictable businesses need planning more, not less; otherwise reactive work takes everything. One disrupted day is information about how to plan, not proof that planning fails.",
                },
                {
                  text: "Keep planning, but adjust: move the missed calls to the next goal block or buffer, add more buffer to future weeks and protect goal blocks earlier in the day before interruptions build up.",
                  quality: "best",
                  feedback:
                    "This treats the plan as a tool to adapt rather than a promise to keep perfectly. Rescheduling the big rock (rather than dropping it), adding buffer and moving goal work to protected early slots make the plan more resilient next week.",
                },
                {
                  text: "Start working evenings so the goal work gets done after the reactive work is finished.",
                  quality: "ok",
                  feedback:
                    "This may rescue the calls this week, but it builds a habit of pushing important work into tired evening hours and breaks her 50-hour target. Fixing the plan's design is more sustainable.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Quarterly goals only work if they become specific actions in your calendar each week.",
                "A weekly plan covers fixed commitments, goal actions, operational must-dos, buffer and a not-this-week list.",
                "Schedule goal actions first, in your best hours, before the week fills up.",
                "Build in 20 to 30% buffer for the interruptions that will come.",
                "When the plan breaks, reschedule the important work and adjust the design; don't abandon planning.",
              ],
            },
          ],
        },
        {
          id: "m2-weekly-review",
          title: "The weekly review",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `The weekly review is the habit that holds the whole system together. Without it, goals drift, the to-do list grows unchecked and the plan for next week is made in a rush on Monday morning. With it, you get a short, regular moment to step back, see what is working and set up the coming week deliberately.

Thirty minutes is enough. Many owners do it on Friday afternoon, so they can switch off for the weekend knowing next week is planned; others prefer Sunday evening or early Monday. The time matters less than the consistency. Put it in your calendar as a recurring appointment with yourself.`,
            },
            {
              type: "framework",
              title: "A 30-minute weekly review",
              steps: [
                { name: "Clear (5 minutes)", description: "Gather loose ends: notes, voice memos, half-read messages, scraps of paper, ideas captured during the week. Put each into your task list, your calendar or the bin." },
                { name: "Look back (10 minutes)", description: "What did I achieve this week? Which goal actions got done, and which did not? What took more time than expected, and why? What interrupted me most? A quick check of how you are doing, as covered in Founder Resilience, fits well here too." },
                { name: "Check goals (5 minutes)", description: "Look at your quarterly goals and milestones. Am I on track for this month's milestone? If not, what needs to change: more time, a different approach or an honest adjustment of the goal?" },
                { name: "Plan ahead (10 minutes)", description: "Build next week's one-page plan: fixed commitments, goal actions blocked in the calendar, operational must-dos, buffer and not-this-week items." },
              ],
            },
            {
              type: "text",
              md: `**Keep a simple scorecard.** A few numbers tracked weekly make the review faster and more honest. Ayesha tracked four: hours on the business, target companies contacted, quotes done by Sipho without her, and invoices sent within two days. After four weeks she could see that her "on" hours had risen from 3 to 7, Sipho was handling about a third of standard quotes and corporate outreach was on track, while invoicing had barely improved because her admin assistant had been on leave for a week. She adjusted: the assistant's invoicing routine became a written checklist that the receptionist could follow too.

**Watch the trend, not the single week.** Some weeks will go badly: a big job, a sick child, a crisis. The review is not about perfection. It is about noticing patterns early and adjusting, so that over a quarter the important work steadily gets done.`,
            },
            {
              type: "scenario",
              title: "Skipping the review",
              situation: `It is Friday at 15:00, Ayesha's review time. A customer has just arrived to collect banners and wants to chat, and two staff are waiting with questions. She is tempted to skip the review this week; she can \"wing it\" on Monday.`,
              question: "What is the best approach?",
              options: [
                {
                  text: "Deal with the customer and staff briefly, then do a shortened 15-minute review focusing on next week's goal blocks, and move the full review to her first slot on Monday.",
                  quality: "best",
                  feedback:
                    "This responds to genuine demands while protecting the most important part of the review: setting up next week's goal actions. A shorter review keeps the habit alive; skipping entirely makes it easier to skip again.",
                },
                {
                  text: "Skip it. One missed week won't matter.",
                  quality: "ok",
                  feedback:
                    "One missed week rarely matters by itself, but habits erode through \"just this once\". If she does skip, it is worth doing at least the planning part early on Monday before the week takes over.",
                },
                {
                  text: "Ask the customer and staff to wait until she has finished her full 30-minute review.",
                  quality: "poor",
                  feedback:
                    "Protecting the review matters, but making a customer wait 30 minutes at the counter is poor service and staff questions may be genuinely blocking work. Flexibility in the moment, with the review shortened rather than dropped, is better.",
                },
              ],
            },
            {
              type: "reflection",
              key: "tf-m2-review-slot",
              prompt: "When will you hold your weekly review, and which three or four numbers will you track on your scorecard?",
            },
            {
              type: "takeaways",
              items: [
                "The weekly review holds the system together: clear, look back, check goals, plan ahead.",
                "Thirty minutes at a consistent time is enough; put it in your calendar as a recurring appointment.",
                "A simple scorecard of three or four numbers makes the review faster and more honest.",
                "Look for trends over weeks, not perfection in any single week.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "tf-q2-1",
          prompt: "Which is the best-formed quarterly goal for an owner of a small cleaning company?",
          options: [
            "Sign three new office-cleaning contracts of at least 12 months each by the end of the quarter",
            "Grow the business",
            "Be more strategic",
            "Do better marketing",
          ],
          correctIndex: 0,
          explanation:
            "It is specific, measurable and time-bound, and it clearly matters to the business. The other options are too vague to drive weekly action or to tell whether they have been achieved.",
        },
        {
          id: "tf-q2-2",
          prompt: "An owner has ten important projects for the quarter. What is the best advice?",
          options: [
            "Work on all ten a little each week so nothing is neglected",
            "Choose the two or three with the biggest impact, put the rest on a later list and review it next quarter",
            "Delegate all ten to staff",
            "Do the easiest ones first to clear the list",
          ],
          correctIndex: 1,
          explanation:
            "Spreading limited time across ten projects usually leaves all of them unfinished. Concentrating on the few that matter most, with a later list for the rest, gets real results.",
        },
        {
          id: "tf-q2-3",
          prompt: "Why should an owner build 20 to 30% buffer into a weekly plan?",
          options: [
            "To have time to relax at work",
            "Because staff need supervision",
            "Because interruptions and surprises will come, and a plan with no slack collapses as soon as they do",
            "Because planning more than 70% of the week is not allowed",
          ],
          correctIndex: 2,
          explanation:
            "Owners face constant unplanned demands. Buffer absorbs them so that planned goal work survives. A plan that assumes nothing will go wrong breaks on the first day.",
        },
        {
          id: "tf-q2-4",
          prompt: "In her weekly review, an owner sees she has missed her goal actions three weeks running because Monday mornings are always chaotic. What is the most useful adjustment?",
          options: [
            "Drop the goal, since it clearly isn't working",
            "Work late on Monday nights to catch up",
            "Plan the same blocks again and try harder",
            "Move goal blocks to a time that is reliably calmer, such as Tuesday and Thursday mornings, and protect them",
          ],
          correctIndex: 3,
          explanation:
            "The review has revealed a pattern: Monday mornings are unsuitable for focused work. Moving the blocks to calmer times addresses the cause. Trying harder at the same time, or working late, ignores what the evidence shows.",
        },
      ],
    },
    // MODULE 3
    {
      id: "m3-protecting-focus",
      title: "Protecting Your Focus",
      summary:
        "A plan is only as good as your ability to protect it. This module covers time blocking and deep work, practical ways to tame interruptions from staff, WhatsApp, email and calls, and how to say no or not now as an owner without damaging relationships.",
      lessons: [
        {
          id: "m3-time-blocking-deep-work",
          title: "Time blocking and deep work",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Some work needs sustained, uninterrupted concentration: writing a proposal, designing a pricing structure, thinking through a hiring decision, building a forecast. This is sometimes called **deep work**. Other work can be done in short bursts with half your attention: replying to routine messages, approving small purchases, filing. This is **shallow work**.

Deep work is where most "on the business" value is created, and it is the first thing destroyed by interruptions. Research on task switching consistently finds that moving between tasks has a cost: it takes time to refocus after each interruption, and fragmented work tends to be slower and more error-prone. An owner who tries to write a proposal while answering WhatsApps every five minutes may spend three hours on something that would take one hour of focused work.

**Time blocking** is the simplest defence. Instead of working from a to-do list and fitting tasks in wherever possible, you assign specific blocks of time in your calendar to specific kinds of work, and treat those blocks like appointments.`,
            },
            {
              type: "framework",
              title: "Building a time-blocked week",
              steps: [
                { name: "Deep work blocks", description: "Schedule 60 to 120 minute blocks for focused goal work, two to four times a week to start. Put them in your best hours (often mornings for many people). During these blocks, close email, silence the phone or put it out of reach, and tell staff you are unavailable except for genuine emergencies." },
                { name: "Shallow work batches", description: "Group similar small tasks into set slots: messages at set times, admin and approvals in one or two daily blocks, calls returned in a single slot. Batching reduces switching." },
                { name: "Open door time", description: "Schedule times when staff know they can reach you freely, such as a morning huddle and a set afternoon slot. Staff interrupt less when they know when they can get you." },
                { name: "Theme days (optional)", description: "Some owners give days a theme: Monday for team and operations, Tuesday and Thursday mornings for sales, Friday afternoon for finance and the weekly review. Themes reduce daily decisions about what to work on." },
                { name: "Recovery and personal blocks", description: "Block exercise, lunch and family time too. If it is not in the calendar, the business will take it." },
              ],
            },
            {
              type: "table",
              caption: "Ayesha's time-blocked template week (main blocks)",
              headers: ["Day", "Morning", "Afternoon"],
              rows: [
                ["Monday", "8:00 team huddle; 8:30 to 12:00 production and artwork", "Quotes and admin batch; 15:30 open door"],
                ["Tuesday", "8:30 to 10:30 deep work: corporate sales calls and proposals; messages at 11:00", "Production; messages at 16:00"],
                ["Wednesday", "Production and site visits", "Sipho quote coaching; supplier calls batch"],
                ["Thursday", "6:00 gym; 8:30 to 10:30 deep work: sales and planning", "Payroll and finance; messages at 16:00"],
                ["Friday", "Production and quality checks", "14:00 to 15:00 admin; 15:00 to 15:30 weekly review; leave by 17:00"],
              ],
            },
            {
              type: "text",
              md: `**Making blocks stick.** Time blocks fail when they are treated as optional. A few habits help:

- **Protect them like a client meeting.** If a customer asked to meet during your deep work block, you would usually offer another time. Treat your own block the same way.
- **Move, don't delete.** When a genuine emergency displaces a block, reschedule it the same week rather than dropping it.
- **Start small.** Two 90-minute blocks a week that you actually keep are worth more than ten that you constantly abandon.
- **Make it visible.** A closed door, a sign, headphones or a status message tells staff you are in focus time. Agree with them what counts as an emergency.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Know your best hours",
              md: `Most people have a time of day when they think most clearly and a slump when they are better suited to routine work. Many are sharpest in the morning, but not everyone. Use your time audit and the energy check in Module 4 to find yours, then guard those hours for deep work. Spending your best two hours on email is one of the most expensive habits an owner can have.`,
            },
            {
              type: "scenario",
              title: "The deep work block and the walk-in",
              situation: `It is 9:00 on Tuesday, in the middle of Ayesha's sales block. Her receptionist knocks: a walk-in customer wants to discuss a large shopfront signage job and asks for the owner.`,
              question: "What should Ayesha do?",
              options: [
                {
                  text: "Ask the receptionist to say she is unavailable and that the customer should come back another day.",
                  quality: "poor",
                  feedback:
                    "Turning away a potentially large new job is an expensive way to protect a sales block, especially since the block exists to win new business. Time blocks should bend for genuine high-value opportunities.",
                },
                {
                  text: "Leave the block immediately and spend as long as needed with the customer, then answer messages since her focus is broken anyway.",
                  quality: "ok",
                  feedback:
                    "Seeing the customer is reasonable, but abandoning the rest of the block afterwards turns one interruption into a lost morning. She should return to the block or reschedule it.",
                },
                {
                  text: "Meet the customer briefly, arrange a proper site visit or have Sipho take the initial details, then return to the block and add any lost time to her buffer later in the week.",
                  quality: "best",
                  feedback:
                    "This treats a large new job as the high-value interruption it is, while keeping it short and protecting the rest of the block. Over time, training Sipho or the receptionist to capture initial details reduces how often such walk-ins need Ayesha immediately.",
                },
              ],
            },
            {
              type: "reflection",
              key: "tf-m3-deep-blocks",
              prompt: "When are your best hours for focused work? Where in next week's calendar will you put two 90-minute deep work blocks, and what will you do to protect them?",
            },
            {
              type: "takeaways",
              items: [
                "Deep work creates most on-the-business value and is the first casualty of interruptions.",
                "Switching between tasks has a real cost; fragmented work is slower and more error-prone.",
                "Time blocking assigns specific work to specific times: deep blocks, shallow batches, open door time and recovery.",
                "Protect blocks like client meetings, move them rather than delete them, and start small.",
              ],
            },
          ],
        },
        {
          id: "m3-interruptions-whatsapp-email",
          title: "Taming interruptions, WhatsApp and email",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `In Ayesha's audit, messages and interruptions together took **15 hours a week**, more than a quarter of her time. For many South African owners the single biggest source is WhatsApp: customers, staff, suppliers, family and community groups all in one app, all expecting fast replies. Email, calls and people at the door add to it.

The goal is not to become unreachable. Responsiveness is a genuine strength for a small business and customers value it. The goal is to move from **constantly available** to **reliably responsive**: answering promptly within known times, rather than instantly at the cost of everything else.`,
            },
            {
              type: "framework",
              title: "Five ways to reduce message overload",
              steps: [
                { name: "Separate the channels", description: "Use the WhatsApp Business app or a separate number for business, so work and personal chats don't mix. Mute or leave groups that are not essential. Fewer channels mean fewer places to check." },
                { name: "Batch your responses", description: "Check and respond to messages at set times, for example 8:00, 11:00, 14:00 and 16:00, rather than every time the phone buzzes. Turn off notifications outside those times, or for all but a few critical contacts." },
                { name: "Set expectations", description: "Tell customers your response times and business hours. The WhatsApp Business app offers greeting and away messages that can do this automatically. A note on quotes and invoices (\"We respond to messages within two hours during business hours\") sets the norm." },
                { name: "Use saved replies and templates", description: "Many messages are the same questions: prices, turnaround times, artwork specifications, banking details, opening hours. Saved quick replies in WhatsApp Business, email templates or a simple FAQ document answer them in seconds." },
                { name: "Route messages to the right person", description: "If every customer messages you personally, every message lands on you. A shared business number answered by a staff member, or clear contacts for quotes, orders and accounts, moves routine queries away from the owner." },
              ],
            },
            {
              type: "text",
              md: `**Staff interruptions** need a slightly different approach, because staff questions are often legitimate and blocking their work is costly. The aim is fewer, better interruptions:

- **Hold a short daily huddle** (10 to 15 minutes) where the team raises questions and you agree the day's priorities. Many interruptions disappear once there is a known time to raise them.
- **Ask staff to batch non-urgent questions** for the huddle or your open door time, and to bring a suggested answer: "Can we use the other supplier? I think yes because the price is the same and they can deliver today."
- **Answer the question behind the question.** When the same question comes up repeatedly, create a rule, a checklist or delegated authority so it never needs you again. (Founder Resilience covers this as a way to reduce decision fatigue; Systems & Delegation covers documenting processes.)
- **Define a real emergency**: a safety issue, a major customer problem, something that will cost serious money if not handled within the hour. Everything else can wait for the next batch slot.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Ayesha's message reset",
              md: `Ayesha moved Coastline's customer enquiries to a shared WhatsApp Business number managed by the receptionist, with saved quick replies for the ten most common questions and an away message outside business hours. Her personal number went only to key corporate clients and staff. She checked messages at four set times a day and held a 10-minute huddle at 8:00. After six weeks her messages had dropped from 9 to 7 hours a week, and interruptions from 6 to 4. Those 4 hours, with time freed from quoting, errands and admin, went into her sales and planning blocks.`,
            },
            {
              type: "scenario",
              title: "The customer who expects instant replies",
              situation: `One of Coastline's regular customers, a car dealership marketing manager, messages Ayesha directly several times a day and phones if she has not replied within 15 minutes. Ayesha has started dreading his messages, but his account is worth about R25 000 a month.`,
              question: "What is the best way forward?",
              options: [
                {
                  text: "Keep replying instantly. An account that size justifies whatever it takes.",
                  quality: "poor",
                  feedback:
                    "The account is valuable, but constant instant replies are costing her focus every day and the pattern will only grow. There is likely a way to give him excellent service without the 15-minute expectation.",
                },
                {
                  text: "Call him, explain she wants to give his account the best attention, agree on a routine (a dedicated contact at Coastline for day-to-day queries, a twice-daily update and her direct line for genuine urgencies) and stick to it.",
                  quality: "best",
                  feedback:
                    "This reframes the change as better service, gives him a reliable routine and a named contact, and keeps a route to Ayesha for real urgencies. Most customers value predictability more than instant replies from the owner, especially once they see the routine working.",
                },
                {
                  text: "Mute his chat and reply only at the end of the day, without telling him.",
                  quality: "ok",
                  feedback:
                    "Batching is right, but changing his experience without explanation is likely to frustrate him and could damage a valuable relationship. Setting expectations openly is what makes batching work.",
                },
              ],
            },
            {
              type: "scenario",
              title: "The family group at work",
              situation: `Ayesha notices she checks her phone about every ten minutes. When she looks at what she checks, a lot of it is two busy family and community WhatsApp groups and social media, not business at all.`,
              question: "What is the most effective change?",
              options: [
                {
                  text: "Mute the personal groups and social media notifications during working hours and check them at lunch and in the evening.",
                  quality: "best",
                  feedback:
                    "This removes a large source of distraction without cutting her off from family or community. The messages are still there when she chooses to look. Small changes to notification settings often have an outsized effect on focus.",
                },
                {
                  text: "Leave the family groups permanently.",
                  quality: "poor",
                  feedback:
                    "This solves the focus problem at the cost of relationships that matter to her. Muting and checking at chosen times gets almost all the benefit with none of the cost.",
                },
                {
                  text: "Try to use more willpower to resist checking.",
                  quality: "ok",
                  feedback:
                    "Willpower alone is unreliable, especially when notifications are designed to attract attention. Changing the environment (muting, moving the phone, scheduled checking) works far better than relying on self-control.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Aim to be reliably responsive within known times, not constantly available.",
                "Separate business and personal channels, batch responses and turn off non-essential notifications.",
                "Set customer expectations; use away messages, saved replies and templates for common questions.",
                "Route routine queries to the right staff member rather than to you.",
                "Reduce staff interruptions with a daily huddle, batched questions, rules for repeat questions and a clear definition of an emergency.",
              ],
            },
          ],
        },
        {
          id: "m3-saying-no",
          title: "Saying no as an owner",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Every yes is a no to something else. When an owner says yes to a small, unprofitable job, a favour for a friend, a committee seat, a "quick coffee to pick your brain" or one more customer revision, the time comes from somewhere, usually from the goal blocks or from home.

Prioritisation & Trade-offs covers saying no inside organisations. Owners face a few particular versions of the problem:

- **Customers** asking for work outside your focus, rush jobs at standard prices or endless changes.
- **Opportunities** that look exciting but don't fit your quarterly goals: a new product line, a partnership, a market stall.
- **Community and family** requests: sponsoring an event, helping a relative's business, serving on a school committee.
- **Your own ideas.** For many founders, the hardest no is to themselves.`,
            },
            {
              type: "framework",
              title: "A quick filter for any new request",
              intro: "Before saying yes, run the request through four questions.",
              steps: [
                { name: "Does it serve a current goal?", description: "If it moves a quarterly goal forward, it deserves serious consideration. If not, the bar should be high." },
                { name: "What will it displace?", description: "Name what you would not do instead. \"If I take this, I lose Thursday's sales block.\" Making the trade-off explicit often makes the answer obvious." },
                { name: "Is it worth it financially?", description: "For customer work: does the price cover the cost and the disruption? A rush job at a standard price can cost more than it earns." },
                { name: "Can someone else do it, or can it wait?", description: "Many requests are fine, just not for you or not now. Delegate it, or schedule it for a later quarter." },
              ],
            },
            {
              type: "text",
              md: `**Ways to say no well.** A clear, polite no protects relationships better than a reluctant yes followed by poor delivery, or a vague maybe that leaves people waiting.

- **No, with a reason:** "Thank you for thinking of us. We focus on signage and vehicle branding, so we're not the right fit for embroidered uniforms."
- **Not now:** "I'd love to help with the school fete. This term is fully committed, but please ask me again for the next one."
- **Yes, if:** "We can do it by Friday, with a 25% rush fee to cover overtime." A condition turns a costly yes into a fair one.
- **Redirect:** "I can't take this on, but my colleague Sipho can help you with the quote." Or refer them to someone better suited.
- **Offer a smaller yes:** "I can't do a coffee this month, but send me your two main questions and I'll reply by email."

A useful habit is to **delay the yes**: "Let me check my commitments and come back to you tomorrow." It gives you time to run the filter instead of agreeing on impulse.`,
            },
            {
              type: "scenario",
              title: "The friend's market stall",
              situation: `A friend invites Ayesha to share a stall at a monthly weekend craft market, selling small printed products: mugs, tote bags and canvas prints. He says it would be fun and \"great exposure\". It would take one Saturday a month plus preparation. None of her quarterly goals involve retail products.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Say yes. Exposure is always good and it would be fun.",
                  quality: "poor",
                  feedback:
                    "It may be fun, but it does not serve any of her goals, it eats into her weekends and \"exposure\" to market shoppers is unlikely to win corporate signage accounts. It is a classic attractive distraction.",
                },
                {
                  text: "Thank him warmly, explain that this quarter she is focused on corporate clients and protecting her weekends, and offer to print his stall banner at a friend's rate instead.",
                  quality: "best",
                  feedback:
                    "This is a clear, kind no with a reason, plus a smaller yes that genuinely helps her friend and fits her business. She can add retail products to her later list if the idea still appeals next quarter.",
                },
                {
                  text: "Say maybe, and see how busy she is closer to the time.",
                  quality: "ok",
                  feedback:
                    "A vague maybe avoids an awkward moment but leaves her friend unable to plan and leaves the decision hanging over her. Since the request clearly doesn't fit her goals, a clear answer now is kinder to both of them.",
                },
              ],
            },
            {
              type: "scenario",
              title: "The rush job at a standard price",
              situation: `A regular customer asks for 40 event banners by tomorrow afternoon at the normal price. Doing it would mean two staff working overtime tonight and Ayesha cancelling her Thursday sales block to oversee production.`,
              question: "What is the most sensible response?",
              options: [
                {
                  text: "Accept at the normal price. Good customers deserve flexibility.",
                  quality: "poor",
                  feedback:
                    "Flexibility has a cost: overtime pay and a lost sales block. Absorbing it every time teaches customers that rush jobs are free and erodes both margin and her goal time.",
                },
                {
                  text: "Decline. Rush jobs disrupt everything and she has a policy of not doing them.",
                  quality: "ok",
                  feedback:
                    "Protecting the business is right, but a blanket refusal may lose a regular customer and profitable work. A rush fee lets her say yes on fair terms.",
                },
                {
                  text: "Offer two options: the banners by tomorrow afternoon with a rush fee that covers overtime, or by Friday at the normal price, and let the customer choose.",
                  quality: "best",
                  feedback:
                    "A \"yes, if\" turns a costly favour into fair, profitable work and respects the customer's choice. Many customers pick the standard option once the cost of urgency is visible, and those who pay the fee cover the disruption. She can also delegate oversight to her production lead and keep her sales block.",
                },
              ],
            },
            {
              type: "reflection",
              key: "tf-m3-say-no",
              prompt: "What is one commitment, request or self-generated idea you should say no or not now to this quarter? Draft the words you will use.",
            },
            {
              type: "takeaways",
              items: [
                "Every yes is a no to something else, often your goal time or your family time.",
                "Filter requests: does it serve a goal, what does it displace, is it worth it, can someone else do it or can it wait?",
                "Say no clearly and kindly: no with a reason, not now, yes if, redirect or a smaller yes.",
                "Delay the yes so you can decide deliberately rather than on impulse.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "tf-q3-1",
          prompt: "An owner writes proposals in 10-minute fragments between WhatsApp replies and finds each takes most of a day. What is the most likely explanation?",
          options: [
            "Switching between tasks has a cost, so fragmented work takes much longer than focused work",
            "Proposals always take a full day",
            "She is a slow writer and should hire a copywriter",
            "WhatsApp is faster than email",
          ],
          correctIndex: 0,
          explanation:
            "Each switch costs refocusing time, and fragmented work tends to be slower and more error-prone. A protected deep work block would likely cut the time sharply.",
        },
        {
          id: "tf-q3-2",
          prompt: "A furniture maker's staff interrupt him about 30 times a day with questions. Which change would most reduce this while keeping work flowing?",
          options: [
            "Locking his office door all day",
            "A short daily huddle, a set open-door slot, staff bringing a suggested answer, and rules for frequently repeated questions",
            "Asking staff to email all questions instead",
            "Answering faster so interruptions are shorter",
          ],
          correctIndex: 1,
          explanation:
            "Known times to raise questions, staff proposing answers and rules for repeat questions reduce interruptions at the source. Locking the door blocks legitimate work, and switching channels or answering faster does not reduce the volume.",
        },
        {
          id: "tf-q3-3",
          prompt: "A customer asks a print shop owner for a large job by tomorrow at the normal price, which would require overtime. Which response is a good example of \"yes, if\"?",
          options: [
            "\"Sorry, we never do rush jobs.\"",
            "\"Of course, no problem at all.\"",
            "\"We can deliver by tomorrow with a rush fee that covers overtime, or by Friday at the normal price.\"",
            "\"Maybe, I'll let you know.\"",
          ],
          correctIndex: 2,
          explanation:
            "A conditional yes makes the cost of urgency visible and lets the customer choose, protecting margin and the relationship.",
        },
        {
          id: "tf-q3-4",
          prompt: "Which approach to WhatsApp best balances customer service and an owner's focus?",
          options: [
            "Replying to every message within a minute, at any hour",
            "Deleting WhatsApp Business and using only email",
            "Checking messages only once a week",
            "A business number handled by staff, saved replies for common questions, an away message after hours and owner checks at set times",
          ],
          correctIndex: 3,
          explanation:
            "Customers get reliable, prompt answers within known times, routine questions are handled by staff and templates, and the owner's attention is protected. Extremes either way harm either focus or service.",
        },
      ],
    },
    // MODULE 4
    {
      id: "m4-energy-and-leverage",
      title: "Energy and Leverage",
      summary:
        "Time is only half the equation: what you can achieve in an hour depends on your energy, and how many hours you need depends on what you hand to others. This module covers managing your energy across the day and week, and using delegation as a practical time tool.",
      lessons: [
        {
          id: "m4-energy-management",
          title: "Managing energy, not just time",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Two hours of focused work when you are fresh can achieve more than five exhausted hours at night. Yet most time management advice treats every hour as equal. For owners, who often work long days with heavy mental and emotional demands, **energy** is at least as important as time.

Energy has several sources, and each can be drained or restored:

- **Physical energy:** sleep, food, movement and rest. The foundation for everything else.
- **Mental energy:** the capacity to concentrate and make decisions. Depleted by long stretches of focus, constant switching and many small decisions.
- **Emotional energy:** your patience, optimism and resilience. Drained by conflict, worry and difficult conversations; restored by connection, progress and things you enjoy.

Founder Resilience covers the health side of this in depth: sleep, recovery and avoiding burnout. Here the focus is practical: how to arrange your day and week so that your best energy goes to your most important work.`,
            },
            {
              type: "framework",
              title: "Four energy habits for owners",
              steps: [
                { name: "Match tasks to energy", description: "Track your energy for a week alongside your time audit, noting high, medium and low periods. Put deep work in high-energy periods, routine and admin in medium periods and light tasks (filing, simple replies, tidying) in low periods." },
                { name: "Work in focused sprints with breaks", description: "Many people find they concentrate best in focused periods of roughly 60 to 90 minutes followed by a short break. Stand up, step outside, get water. Breaks are not wasted time; they restore attention for the next block." },
                { name: "Notice energy drains", description: "Some tasks and people drain you far more than the time involved. A difficult customer, a task you dread, a disorganised supplier. Identify your biggest drains and decide: can I delegate it, change it, schedule it for when I'm strong, or follow it with something restorative?" },
                { name: "Protect the edges of the day", description: "How you start and end the day affects everything between. Starting with messages hands your morning to others; ending with work messages in bed disrupts sleep. A short planning routine at the start and a shutdown routine at the end (review tomorrow's plan, close the laptop) create clear boundaries." },
              ],
            },
            {
              type: "text",
              md: `**Long hours have diminishing returns.** Many owners equate commitment with hours. But beyond a certain point, extra hours produce less and less: more mistakes, slower thinking, worse decisions and more strain on health and relationships. The exact point varies, but most people cannot sustain focused, high-quality work for 70 or 80 hours a week over months. That is one reason Ayesha set a 50-hour ceiling: a sustainable week, with more of it spent on high-value work, beats a punishing week spent mostly reacting.

Ayesha's energy tracking showed her sharpest time was from 8:00 to 11:00, with a strong slump after lunch. She had been spending her mornings on messages and quotes and trying to do sales calls in the afternoon. Swapping them, with sales and planning blocks in the morning and quotes, admin and production checks in the afternoon, was one of the simplest and most effective changes she made.`,
            },
            {
              type: "scenario",
              title: "The draining Monday",
              situation: `Ayesha notices that Mondays leave her exhausted. Her Monday includes the team huddle, a weekly call with a difficult customer who constantly disputes invoices, payroll queries and a stack of quotes, followed by evening admin.`,
              question: "Which change is likely to help most?",
              options: [
                {
                  text: "Drink more coffee on Mondays and push through.",
                  quality: "poor",
                  feedback:
                    "Caffeine might mask tiredness briefly, but it does nothing about the structure of the day and can disrupt sleep. The pattern will continue.",
                },
                {
                  text: "Spread the draining tasks across the week, move the difficult customer call to a time when she is fresh and follow it with something restorative, and look at whether payroll queries can go to her admin assistant first.",
                  quality: "best",
                  feedback:
                    "This addresses the cause: too many energy drains stacked on one day. Spreading drains, scheduling the hardest conversation for a strong period, adding recovery and routing queries elsewhere all reduce the load.",
                },
                {
                  text: "Cancel the team huddle on Mondays to save time.",
                  quality: "ok",
                  feedback:
                    "It would save a little time, but the huddle is probably one of the things reducing interruptions during the week. The bigger drains are the difficult customer and the stacking of tasks.",
                },
              ],
            },
            {
              type: "reflection",
              key: "tf-m4-energy",
              prompt: "When during the day is your energy highest and lowest? What is your biggest energy drain, and what is one way to delegate it, change it or reschedule it?",
            },
            {
              type: "takeaways",
              items: [
                "What you achieve in an hour depends on your energy; manage energy as well as time.",
                "Put deep work in high-energy periods and routine work in low-energy periods.",
                "Work in focused sprints with short breaks; breaks restore attention.",
                "Identify energy drains and delegate, change or reschedule them.",
                "Long hours have diminishing returns; a sustainable week with more high-value work beats a punishing one.",
              ],
            },
          ],
        },
        {
          id: "m4-delegation-time-tool",
          title: "Delegation as a time tool",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Every technique in this course so far helps you use your own hours better. But an owner has only so many hours. The biggest step change in your time comes from **leverage**: other people, systems and tools doing work that currently lands on you. Delegation is the most important form of it.

This lesson is a short introduction to delegation as a time tool. The course **Systems & Delegation** covers documenting processes, building systems and developing people in much more depth.`,
            },
            {
              type: "framework",
              title: "Choosing what to delegate",
              intro: "Go back to your time audit and sort your recurring tasks into four groups.",
              steps: [
                { name: "Stop", description: "Tasks that don't need to be done at all, or not as often: reports nobody reads, meetings that could be a message, gold-plating work that is already good enough." },
                { name: "Automate or simplify", description: "Tasks a tool, template or standard process can handle: recurring invoices, payment reminders, saved replies, online booking, standard quote templates." },
                { name: "Delegate", description: "Tasks someone else can do, perhaps with training, at a lower cost than your time: errands, routine admin, standard quotes, first-line customer queries, some production." },
                { name: "Keep", description: "Tasks that genuinely need you: strategic decisions, key relationships, major sales, hiring, leading the team, and your quarterly goal work." },
              ],
            },
            {
              type: "text",
              md: `**What is your time worth?** A simple test helps when you hesitate to delegate. Ayesha spent 5 hours a week on supplier runs and errands. She arranged for a part-time driver at **R150 an hour** to handle 3 of those hours, a cost of **R450 a week**. Those 3 hours went into her corporate sales blocks. If those blocks win even one modest corporate account over the quarter, the return dwarfs the cost. Most owners undervalue their own time because they don't see a bill for it.

**Common reasons owners don't delegate, and the answer to each:**

- *"It's quicker to do it myself."* True the first time, false the twentieth. Training takes hours once; doing it yourself takes hours every week, forever.
- *"Nobody does it as well as I do."* Perhaps not yet. Aim for "good enough to the customer's standard" rather than "exactly how I would do it", and use checklists and reviews to close the gap.
- *"I can't afford staff."* Start with what is cheapest to hand over: errands, a few hours of admin, a part-time assistant, or redistributing tasks among existing staff.
- *"If I hand it over, I lose control."* Delegate with clear outcomes, limits and check-ins, not by dumping and disappearing.`,
            },
            {
              type: "framework",
              title: "A five-part delegation brief",
              steps: [
                { name: "Outcome", description: "What does done look like? \"Accurate quotes for standard banners and signage sent within one working day.\"" },
                { name: "Standards and resources", description: "The checklist, price guide, templates and examples to use." },
                { name: "Authority and limits", description: "What the person can decide alone and what needs your input. \"Quote standard jobs up to R20 000; anything above, or anything unusual, comes to me.\"" },
                { name: "Check-ins", description: "How you will review progress, reducing as confidence grows. \"I'll check every quote for two weeks, then a weekly sample.\"" },
                { name: "Support", description: "Who to ask when stuck, and an invitation to suggest improvements." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Ayesha's quarter in numbers",
              md: `By the end of the quarter, Ayesha's average week looked like this: production 12 hours, quoting 8 (Sipho now quotes standard jobs), messages 7, admin 5 (daily invoicing by her assistant), errands 2 (the driver handles the rest), interruptions 4, sales and marketing 8, and planning and weekly review 4. That is **50 hours in total, with 12 hours (24%) on the business**, up from 3 hours out of 55. She signed four of her five target corporate accounts, and over 90% of invoices went out within two working days. Not a perfect quarter, but a transformed one, and her next quarter's goals started from a far stronger base.`,
            },
            {
              type: "scenario",
              title: "Delegating the quotes",
              situation: `Ayesha is about to hand standard quoting to Sipho. Her first instinct is to say: \"From Monday, you're doing the quotes. Shout if you have questions.\"`,
              question: "Which approach is most likely to succeed?",
              options: [
                {
                  text: "Keep her plan. Sipho is capable and will figure it out.",
                  quality: "poor",
                  feedback:
                    "This is dumping, not delegating. Without a clear outcome, price guide, limits and check-ins, Sipho is likely to make costly mistakes or keep coming back with questions, and Ayesha will conclude that delegation doesn't work.",
                },
                {
                  text: "Brief him on the outcome, give him the checklist and price guide, set a limit of R20 000 for standard jobs, check every quote for two weeks and then a weekly sample, and invite him to suggest improvements.",
                  quality: "best",
                  feedback:
                    "This is a full delegation brief. Sipho knows what good looks like, has the tools, knows his limits and gets support while he builds confidence. Ayesha keeps control through check-ins that reduce as trust grows.",
                },
                {
                  text: "Have Sipho prepare quotes but insist on approving every quote herself indefinitely.",
                  quality: "ok",
                  feedback:
                    "Checking every quote is sensible at first, but doing it indefinitely means she saves little time and Sipho never takes full ownership. Check-ins should reduce as competence is shown.",
                },
              ],
            },
            {
              type: "scenario",
              title: "Taking it back",
              situation: `Three weeks into the handover, Sipho makes a pricing error on a quote, undercharging a customer by about R2 000. Ayesha's first reaction is: \"This is why I do the quotes myself.\"`,
              question: "What should Ayesha do?",
              options: [
                {
                  text: "Take quoting back. The risk is too high.",
                  quality: "poor",
                  feedback:
                    "One error in three weeks is a normal part of learning, and taking the task back returns 11 hours a week to her desk. The better response is to find out what caused the error and fix it.",
                },
                {
                  text: "Review the error with Sipho without blame, find the cause (for example, an unclear line in the price guide), update the guide, and keep checking quotes above a certain value for a while longer.",
                  quality: "best",
                  feedback:
                    "This treats the mistake as a learning opportunity and improves the system, so the same error is less likely for anyone. Adjusting the level of checking temporarily manages the risk without reversing the delegation.",
                },
                {
                  text: "Let it go without mentioning it, to avoid discouraging him.",
                  quality: "ok",
                  feedback:
                    "Avoiding blame is good, but saying nothing means the cause isn't fixed and the error may recur. A short, constructive review is both supportive and effective.",
                },
              ],
            },
            {
              type: "reflection",
              key: "tf-m4-delegate",
              prompt: "From your time audit, list one task to stop, one to automate or simplify and one to delegate. For the task to delegate, write the outcome and the authority limit you will set.",
            },
            {
              type: "takeaways",
              items: [
                "The biggest step change in an owner's time comes from leverage: delegation, systems and tools.",
                "Sort recurring tasks into stop, automate or simplify, delegate and keep.",
                "Compare the cost of delegating with the value of the owner hours it frees.",
                "Delegate with a brief: outcome, standards and resources, authority and limits, check-ins and support.",
                "Treat early mistakes as learning, fix the system and reduce checking as trust grows. See Systems & Delegation for more.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "tf-q4-1",
          prompt: "An owner is sharpest from 7:00 to 10:00 but spends that time on email, leaving strategic work for 20:00. What is the best change?",
          options: [
            "Work later at night to get more done",
            "Do strategic work earlier in the evening",
            "Give up on strategic work until the business is bigger",
            "Move deep, strategic work into the 7:00 to 10:00 window and batch email later in the day",
          ],
          correctIndex: 3,
          explanation:
            "Matching the most demanding work to peak energy gets far more out of the same hours. Email and routine tasks suit lower-energy periods.",
        },
        {
          id: "tf-q4-2",
          prompt: "An owner spends 4 hours a week on deliveries. A driver would cost R140 an hour. What question best helps her decide whether to delegate?",
          options: [
            "Whether the driver drives as well as she does",
            "What she could achieve with those 4 hours on high-value work, compared with the R560 weekly cost",
            "Whether customers will notice the difference",
            "Whether other owners do their own deliveries",
          ],
          correctIndex: 1,
          explanation:
            "Delegation decisions turn on the value of the owner hours freed versus the cost. 4 hours × R140 = R560 a week; if those hours generate more than that in value, delegation pays.",
        },
        {
          id: "tf-q4-3",
          prompt: "Which delegation instruction is most complete?",
          options: [
            "\"Handle the stock ordering from now on.\"",
            "\"Do the stock ordering exactly like I do it.\"",
            "\"Keep stock of our top 20 items above the minimum levels on this list, order from these suppliers, approve up to R8 000 per order yourself, and we'll review weekly for the first month.\"",
            "\"Let me know if you'd like to try the ordering sometime.\"",
          ],
          correctIndex: 2,
          explanation:
            "It defines the outcome, resources, authority limit and check-ins. The others leave the person guessing or keep the task with the owner.",
        },
        {
          id: "tf-q4-4",
          prompt: "An owner's Monday includes three difficult conversations back to back and leaves her drained for the rest of the week. What is the best adjustment?",
          options: [
            "Spread draining tasks across the week, schedule them in higher-energy periods and follow them with something restorative",
            "Avoid difficult conversations entirely",
            "Hold all difficult conversations late on Friday instead",
            "Accept that owners are always drained",
          ],
          correctIndex: 0,
          explanation:
            "Stacking energy drains magnifies their effect. Spreading them, timing them for strong periods and building in recovery reduces the impact without avoiding necessary conversations.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "tf-final-1",
        prompt: "A bakery owner's two-week audit shows 52 hours a week, of which 2 are on anything that grows the business. What is the most useful next step?",
        options: [
          "Set a target for on-the-business time and identify which in-the-business tasks to stop, simplify or delegate to make room",
          "Work an extra 10 hours a week on growth",
          "Accept that small businesses cannot spend time on growth",
          "Repeat the audit until the numbers improve",
        ],
        correctIndex: 0,
        explanation:
          "The audit reveals the problem; the solution is a target plus specific changes that free time. Adding hours is unsustainable, and repeating the audit changes nothing by itself.",
      },
      {
        id: "tf-final-2",
        prompt: "Which activity is working ON the business for the owner of a car wash?",
        options: [
          "Washing cars during a busy Saturday",
          "Creating a loyalty card scheme and training a supervisor to run Saturdays",
          "Buying soap at the wholesaler",
          "Handling a customer complaint about a scratch",
        ],
        correctIndex: 1,
        explanation:
          "A loyalty scheme and a trained supervisor build future revenue and reduce dependence on the owner. The other activities keep today running.",
      },
      {
        id: "tf-final-3",
        prompt: "An owner sets these quarterly goals: increase sales, improve marketing, fix admin, hire staff, open a second branch, launch a website and get fit. What is the main problem?",
        options: [
          "The goals are too ambitious for a quarter",
          "The goals are all about the business",
          "There are too many, and most are too vague to measure or act on",
          "Getting fit should not be a goal",
        ],
        correctIndex: 2,
        explanation:
          "Seven vague goals spread effort too thinly and give no clear measure of success. Two or three specific, measurable goals with first steps would drive real progress.",
      },
      {
        id: "tf-final-4",
        prompt: "An owner's weekly plan fills every hour with meetings and tasks. By Monday lunchtime, two interruptions have derailed it. What design change would help most?",
        options: [
          "Plan in more detail, down to 15-minute slots",
          "Stop planning, since the week is unpredictable",
          "Plan only for the next day instead",
          "Leave 20 to 30% of the week unallocated as buffer and schedule goal blocks first",
        ],
        correctIndex: 3,
        explanation:
          "A plan with no buffer breaks at the first surprise. Buffer absorbs interruptions so that the goal blocks, scheduled first, survive the week.",
      },
      {
        id: "tf-final-5",
        prompt: "What is the main purpose of a weekly review?",
        options: [
          "To step back, check progress against goals, learn from the week and plan the next one deliberately",
          "To report to staff on what the owner did",
          "To complete the week's bookkeeping",
          "To list every task the business has ever had",
        ],
        correctIndex: 0,
        explanation:
          "The weekly review connects quarterly goals to weekly action: clear loose ends, look back, check goals and plan ahead.",
      },
      {
        id: "tf-final-6",
        prompt: "An accountant in practice needs to prepare a complex tax planning proposal. Which approach will likely produce the best work in the least time?",
        options: [
          "Working on it between client calls throughout the week",
          "Two 90-minute blocks in her sharpest hours with email closed and her phone silenced",
          "Working on it late at night when the office is quiet",
          "Asking a junior to write it without guidance",
        ],
        correctIndex: 1,
        explanation:
          "Complex work benefits from uninterrupted deep work in peak energy hours. Fragmented work carries switching costs, and late-night work uses depleted energy.",
      },
      {
        id: "tf-final-7",
        prompt: "A guesthouse owner gets 60 WhatsApps a day, mostly about rates, availability, directions and check-in times. Which change will reduce her load most?",
        options: [
          "Reply faster to clear them sooner",
          "Stop using WhatsApp for business",
          "Saved replies for common questions, an online booking link, an away message after hours and checking at set times",
          "Ask guests to phone instead",
        ],
        correctIndex: 2,
        explanation:
          "Most of these are repeat questions that templates and a booking link answer instantly. Set checking times and an away message protect her focus while keeping guests well served.",
      },
      {
        id: "tf-final-8",
        prompt: "A staff member keeps interrupting the owner with the same question about which supplier to use when stock runs low. What is the best long-term fix?",
        options: [
          "Ask the staff member to email the question instead",
          "Answer quickly each time",
          "Tell the staff member to stop asking",
          "Create a rule: an approved supplier list with a spending limit the staff member can use without asking",
        ],
        correctIndex: 3,
        explanation:
          "Repeated questions signal a missing rule or delegated authority. Answering the question behind the question removes the interruption permanently.",
      },
      {
        id: "tf-final-9",
        prompt: "A web designer is asked to join the board of a local sports club, which would take about 6 hours a month. None of her quarterly goals relate to it. Which response best reflects the course's approach?",
        options: [
          "Name what it would displace, and if it doesn't serve her goals, decline kindly with a reason or offer a smaller contribution",
          "Accept, since community involvement is always good for business",
          "Accept and work evenings to fit it in",
          "Ignore the request until they stop asking",
        ],
        correctIndex: 0,
        explanation:
          "Running the request through the filter (goals, displacement, value) makes the trade-off explicit. A clear no with a reason, or a smaller yes, protects both her time and the relationship.",
      },
      {
        id: "tf-final-10",
        prompt: "An owner notices she is sharpest from 8:00 to 11:00 and slumps after lunch. Currently she does admin in the morning and sales calls after lunch. What should she change?",
        options: [
          "Nothing; energy levels don't affect results",
          "Swap them: sales calls and planning in the morning, admin and routine tasks after lunch",
          "Do both in the morning and rest all afternoon",
          "Drink coffee after lunch to fix the slump",
        ],
        correctIndex: 1,
        explanation:
          "Matching demanding, high-value work to peak energy and routine work to low-energy periods gets more from the same hours.",
      },
      {
        id: "tf-final-11",
        prompt: "An owner earns far more per hour from sales than from errands. She spends 6 hours a week on errands that a runner could do for R120 an hour. What is the weekly cost of delegating, and what is the key question?",
        options: [
          "R120; whether the runner is reliable",
          "R600; whether customers will mind",
          "R720; whether she will use the freed 6 hours on higher-value work such as sales",
          "R7 200; whether the business can afford a full-time employee",
        ],
        correctIndex: 2,
        explanation:
          "6 hours × R120 = R720 a week. Delegating pays off only if the freed hours go to higher-value work rather than being absorbed by more low-value tasks.",
      },
      {
        id: "tf-final-12",
        prompt: "Two weeks after handing invoicing to an assistant, an invoice goes out with the wrong amount. What is the best response?",
        options: [
          "Take invoicing back permanently",
          "Ignore it to avoid discouraging the assistant",
          "Hand invoicing to a different staff member",
          "Review the error without blame, fix the cause in the process or checklist, and keep checking for a little longer before reducing oversight",
        ],
        correctIndex: 3,
        explanation:
          "Early mistakes are part of delegation. Fixing the cause improves the system for everyone, and temporary extra checks manage the risk without reversing the delegation.",
      },
    ],
  },
};

export default course;
