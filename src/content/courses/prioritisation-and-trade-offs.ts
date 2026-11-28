import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "prioritisation-and-trade-offs",
  description: `Most professionals don't suffer from a lack of things to do. They suffer from too many: competing requests from managers, customers and colleagues, projects that never quite finish, and a to-do list that grows faster than it shrinks. The usual responses (working longer, multitasking harder, saying yes to keep people happy) make the problem worse. The real skill is **choosing what not to do**, and being able to explain that choice in terms of value.

This course gives you a practical, numbers-based approach to prioritisation. You'll see why doing fewer things at once gets more done, using simple capacity maths. You'll learn and apply the most useful prioritisation tools (the Eisenhower matrix, value-versus-effort, RICE scoring, cost of delay and MoSCoW) and, just as importantly, when each one helps and when it misleads. Then you'll practise the hard part: making trade-offs between scope, time and quality, between short-term and long-term, and between competing stakeholders, and saying no without damaging relationships.

Every lesson uses worked examples in rand from real-world settings (software teams, banks, ISPs, manufacturers, marketing departments and hospitals) and interactive scenarios where you make the call and see the reasoning. You'll finish with a toolkit you can use on Monday morning, for your team's work and your own calendar.`,
  outcomes: [
    "Explain how limiting work in progress shortens delivery times and increases the value delivered",
    "Distinguish urgent from important and valuable work, and connect priorities to clear objectives",
    "Prioritise a backlog using value-versus-effort, RICE scoring and cost of delay",
    "Choose the right prioritisation tool for the situation and avoid false precision",
    "Make explicit trade-offs between scope, time, cost and quality, and between short- and long-term value",
    "Say no, or \"not now\", to requests in ways that preserve relationships and credibility",
    "Stop low-value work in flight and protect your own time for what matters most",
  ],
  audience: [
    "Team leaders and managers juggling competing demands on a limited team",
    "Project, product and programme managers who own a backlog or portfolio",
    "Specialists who receive more requests than they can handle and need to push back constructively",
    "Anyone who feels busy all the time but unsure whether they're working on the right things",
  ],
  modules: [
    {
      id: "the-case-for-choosing",
      title: "The Case for Choosing",
      summary: "Why trying to do everything delivers less, how to tell urgent work from important and valuable work, and how to anchor priorities in clear objectives.",
      lessons: [
        {
          id: "the-cost-of-doing-everything",
          title: "The hidden cost of doing everything at once",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `When a team has more work than capacity, the instinctive response is to start everything and make progress on all of it. It feels fair and responsive. Everyone's request is "in progress". In practice, it is one of the most expensive ways to work.

Two forces explain why.

**1. Context switching.** Every time a person switches between tasks, they lose time reloading the details: where was I, what was decided, what's next? Estimates vary, but people juggling several projects commonly lose a fifth or more of their productive time to switching.

**2. Delayed value.** Work only creates value when it is finished. A project that is 90% done delivers nothing. Spreading effort across many projects means all of them finish late.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Three projects: parallel versus sequential",
              md: `A digital team at **Kestrel Insurance** has three projects, each needing one month of the whole team's effort. Each will save **R100 000 a month** once delivered.

- **In parallel:** the team works on all three at once. With switching overhead of about 20%, all three finish at around month **3.6**.
- **In sequence:** Project A finishes at month 1, B at month 2, C at month 3.`,
            },
            {
              type: "table",
              caption: "Value delivered in the first four months",
              headers: ["", "Parallel", "Sequential"],
              rows: [
                ["Project A live from", "Month 3.6", "Month 1"],
                ["Project B live from", "Month 3.6", "Month 2"],
                ["Project C live from", "Month 3.6", "Month 3"],
                ["Months of savings by end of month 4", "0.4 + 0.4 + 0.4 = 1.2", "3 + 2 + 1 = 6"],
                ["Value delivered by end of month 4", "R120 000", "R600 000"],
              ],
            },
            {
              type: "text",
              md: `Same team, same projects, same effort. Working in sequence delivers **five times as much value** in the first four months, simply by finishing things before starting new ones.

### Little's Law: the maths of work in progress

A simple relationship from operations management, known as Little's Law, makes this concrete:

> Average lead time = Work in progress ÷ Throughput

If a team finishes **3 projects a month** and has **18 in progress**, each project takes **6 months** on average from start to finish. Cut work in progress to 6, and the average lead time drops to **2 months**, with no extra people. In practice, throughput usually rises too, because there's less switching.

The lesson: **stop starting, start finishing.**`,
            },
            {
              type: "scenario",
              title: "Everyone's project is \"in progress\"",
              situation: `You've just taken over as manager of the six-person business intelligence team at **Umhlanga Health Group**, a private hospital group. The team has **14 reports and dashboards in progress** for different departments. Each analyst is working on two or three at once. Most have been "almost done" for weeks. Department heads complain that nothing ever arrives.

The team finishes about four pieces of work a month.`,
              question: "What is your first move?",
              options: [
                {
                  text: "Agree a work-in-progress limit (say six items, one per analyst), finish the items closest to completion first, and tell requesters honestly when their work will start.",
                  quality: "best",
                  feedback: "This applies Little's Law directly. At 14 items and four completions a month, lead time is three and a half months; with six in progress, it falls towards six weeks, and throughput should rise as switching drops. Finishing near-complete items first releases value fastest. Honest start dates are better than permanent \"in progress\" status.",
                },
                {
                  text: "Ask the team to work overtime for a month to clear the backlog.",
                  quality: "poor",
                  feedback: "Overtime treats the symptom, not the cause. Even if the team clears some items, the same pattern of starting everything will rebuild the backlog, and tired analysts make more errors. The problem is the system, not effort.",
                },
                {
                  text: "Ask for two more analysts, given the demand.",
                  quality: "ok",
                  feedback: "The team may need more capacity eventually, but adding people to an overloaded, multitasking system takes months to pay off, as new analysts need training and add coordination load. Fix the flow first; then you'll have the data to make a credible case for more headcount.",
                },
                {
                  text: "Rank all 14 items by department seniority, and work on the top ones first.",
                  quality: "ok",
                  feedback: "Choosing an order is progress, but seniority isn't the same as value. A small report for a junior unit might save more money than a vanity dashboard for an executive. Combine a work-in-progress limit with a value-based order.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Starting everything at once delays all value and wastes time through context switching.",
                "Work only creates value when finished; finishing in sequence delivers value earlier.",
                "Little's Law: lead time = work in progress ÷ throughput. Less WIP means faster delivery.",
                "Stop starting, start finishing.",
              ],
            },
          ],
        },
        {
          id: "urgent-important-valuable",
          title: "Urgent, important and valuable",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Urgent things shout; important things wait quietly. Left unchecked, urgent work crowds out important work every time.

The **Eisenhower matrix** is a well-known way to separate the two. It sorts tasks on two questions: *is it urgent* (does it need attention now?) and *is it important* (does it contribute to what matters most?).`,
            },
            {
              type: "framework",
              title: "The Eisenhower matrix",
              steps: [
                { name: "Urgent and important: do", description: "Genuine crises and deadlines with real consequences: a system outage, a regulatory deadline, a key client escalation. Handle them now, then ask why they became crises." },
                { name: "Important, not urgent: schedule", description: "Planning, improving processes, developing people, building relationships, preventing problems. This is where the most value is created, and it is the first thing to be dropped." },
                { name: "Urgent, not important: delegate or minimise", description: "Many interruptions, some meetings and other people's priorities. They feel pressing but contribute little to your goals." },
                { name: "Neither: drop", description: "Habitual low-value activity: reports nobody reads, unnecessary meetings, polishing beyond what's needed." },
              ],
            },
            {
              type: "text",
              md: `### The limits of the matrix

The matrix is a good thinking aid, but it has two weaknesses in a business setting.

First, **\"important\" is vague.** Important to whom? Everyone believes their request is important. You need an objective test, which usually means asking how much value the work creates against the organisation's goals.

Second, **urgency is often manufactured.** A request labelled \"urgent\" may simply reflect someone else's poor planning. Before accepting urgency, ask: *what happens if this is done next week instead?* If the honest answer is \"nothing much\", it isn't urgent.

So add a third lens: **value**. Of the important work, which creates the most value per hour of effort? We'll build tools for that in Module 2.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Most crises are unscheduled important work",
              md: "A server that crashes was once a \"not urgent\" maintenance task. A client who escalates was once a \"not urgent\" relationship check-in. Time spent in the important-not-urgent quadrant is what reduces the number of future crises.",
            },
            {
              type: "scenario",
              title: "Monday morning inbox",
              situation: `You're a marketing manager at **Baobab Brands**, a beverages company. On Monday morning you have five items:

1. The CEO's assistant asks for "a few slides on Q3 campaign results" by 14:00 for an informal leadership catch-up.
2. A supplier's promotional material for a major retailer contains a pricing error and goes to print tomorrow.
3. Your half-finished plan for next year's brand strategy, due to the MD in three weeks, is key to your budget.
4. A colleague asks you to review their newsletter draft "when you get a chance".
5. A recurring weekly status meeting (90 minutes) that rarely changes any decisions.`,
              question: "What is the best way to order your day?",
              options: [
                {
                  text: "Fix the pricing error first, block two hours for the brand strategy, send the CEO's assistant a short summary or existing slides, ask whether you could send written input to the status meeting instead, and review the newsletter at the end of the day if time allows.",
                  quality: "best",
                  feedback: "This handles the genuinely urgent and important item (a print error with real financial and retailer-relationship consequences) first, protects time for the most valuable non-urgent work, meets the CEO request proportionately (it's informal, so existing material will do), and challenges a low-value meeting. The newsletter is neither urgent nor important to your goals, so it waits.",
                },
                {
                  text: "Prepare the CEO slides first. Requests from the top always come first.",
                  quality: "poor",
                  feedback: "Seniority creates the feeling of urgency, but the print error goes to a retailer tomorrow, and a pricing mistake there could cost real money and goodwill. An informal catch-up doesn't need polished slides. Prioritise by consequence, not by who asked.",
                },
                {
                  text: "Work through the items in the order they arrived, so you're fair to everyone.",
                  quality: "poor",
                  feedback: "Order of arrival has nothing to do with value or consequence. This approach guarantees the important-but-not-urgent strategy work gets squeezed out, and might leave the print error until too late.",
                },
                {
                  text: "Fix the pricing error, then spend the rest of the day on the strategy, ignoring everything else.",
                  quality: "ok",
                  feedback: "The priorities are broadly right, but ignoring the CEO's request entirely is unwise, and it takes ten minutes to send existing material. Prioritising doesn't mean ignoring; it means responding proportionately.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Urgent work crowds out important work unless you protect time for it deliberately.",
                "Use the Eisenhower matrix to separate urgent from important, but define \"important\" in terms of value.",
                "Test urgency: what actually happens if this is done next week?",
                "Respond proportionately; not every request needs your best, most polished effort.",
              ],
            },
          ],
        },
        {
          id: "anchoring-on-objectives",
          title: "Anchoring priorities on objectives",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `You can't prioritise without knowing what you're prioritising **for**. Many teams struggle with priorities not because they lack tools, but because their objectives are vague, too numerous, or conflicting.

An objective worth prioritising against has three features:

- **It describes an outcome, not an activity.** "Reduce customer churn from 2.5% to 1.8% a month" rather than "launch a retention campaign".
- **It is measurable**, so you can tell whether work moves it.
- **There are few of them.** Three is often the practical maximum for a team.

With clear objectives, every request can be tested with one question: **which objective does this move, and by how much?**`,
            },
            {
              type: "callout",
              variant: "example",
              title: "From activity list to objectives",
              md: `The operations team at **Imvelo Packaging**, a corrugated-box manufacturer in Pietermaritzburg, had a list of 22 "priorities", from new uniforms to a warehouse management system.

The plant manager reframed the year around three outcomes:

1. **On-time delivery** from 82% to 95% (late deliveries are costing an estimated R2.4 million a year in penalties and lost orders).
2. **Waste** from 7% to 4.5% of board used (each percentage point is worth about R1.1 million a year).
3. **Zero lost-time injuries.**

Of the 22 items, 9 clearly moved one of these. Those got resources. Seven were deferred, and six were dropped. The team felt less busy and delivered more.`,
            },
            {
              type: "framework",
              title: "The objective test for any request",
              intro: "Run new requests and existing work through four questions.",
              steps: [
                { name: "Which objective does it serve?", description: "If none, it needs a very strong reason to proceed, such as a legal requirement." },
                { name: "How much will it move the measure?", description: "A rough estimate in units of the objective (percentage points, rand, days) is enough to compare options." },
                { name: "How confident are we?", description: "A proven fix and an untested idea with the same estimate shouldn't be treated equally." },
                { name: "What does it cost in capacity?", description: "People's time is usually the binding constraint. Value per unit of capacity is what matters." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Don't forget the non-negotiables",
              md: "Some work doesn't move an objective but must be done anyway: legal compliance, safety, audit requirements, critical maintenance. Ring-fence capacity for it explicitly (for example, 15% of the team's time), rather than letting it compete with discretionary work or squeezing it in unofficially.",
            },
            {
              type: "reflection",
              key: "prioritise-objectives",
              prompt: "Write down your team's top three objectives as measurable outcomes. Then list your five biggest current pieces of work. Which objective does each serve? Is anything serving none?",
            },
            {
              type: "takeaways",
              items: [
                "Priorities need clear objectives: outcomes, measurable, and few.",
                "Test every request: which objective does it move, by how much, how confidently, and at what capacity cost?",
                "Deferring and dropping work that serves no objective frees capacity for what matters.",
                "Ring-fence capacity for non-negotiables like compliance and safety.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "A team completes 5 pieces of work a month and has 25 in progress. Using Little's Law, what is the average lead time, and what happens if work in progress drops to 10 (throughput unchanged)?",
          options: [
            "5 months, falling to 2 months",
            "5 months, unchanged",
            "2.5 months, falling to 1 month",
            "10 months, falling to 5 months",
          ],
          correctIndex: 0,
          explanation: "Lead time = WIP ÷ throughput = 25 ÷ 5 = 5 months. With 10 in progress: 10 ÷ 5 = 2 months. Each item moves through the system faster, so value arrives sooner, with no additional resources.",
        },
        {
          id: "m1q2",
          prompt: "Which of these is the best example of important but not urgent work?",
          options: [
            "Responding to a customer complaint on social media",
            "Attending a routine status meeting",
            "Fixing a payment system that has stopped working",
            "Redesigning the onboarding process that causes 30% of new hires to leave within six months",
          ],
          correctIndex: 3,
          explanation: "Redesigning onboarding has large long-term value but no immediate deadline, so it's the kind of work that keeps being postponed. A broken payment system is urgent and important; a complaint may be urgent; a routine meeting is often neither.",
        },
        {
          id: "m1q3",
          prompt: "Two projects each need two months of a team's full effort and will each save R50 000 a month once live. How much more value does doing them in sequence deliver by the end of month 4, compared with doing them in parallel (both finishing at month 4)?",
          options: ["R50 000", "R100 000", "R200 000", "Nothing; the value is the same"],
          correctIndex: 1,
          explanation: "In sequence, the first project goes live at month 2 and saves R50 000 × 2 months = R100 000 by month 4; the second goes live at month 4 and has saved nothing yet. In parallel, both go live at month 4 and have saved nothing. Sequencing delivers R100 000 more, even before counting switching overhead.",
        },
        {
          id: "m1q4",
          prompt: "A colleague sends you a request marked \"URGENT\" to update a presentation for a meeting in three weeks. What is the most useful question to ask first?",
          options: [
            "\"Who is the meeting with?\"",
            "\"How many slides are there?\"",
            "\"What would happen if this were done next week instead of today?\"",
            "\"Can you send it to someone else?\"",
          ],
          correctIndex: 2,
          explanation: "Testing urgency by asking about the consequence of delay separates real urgency from manufactured urgency. With three weeks to go, there's probably no reason to drop more valuable work today.",
        },
      ],
    },
    {
      id: "prioritisation-tools",
      title: "Prioritisation Tools That Work",
      summary: "Practical tools for ordering a backlog: value-versus-effort, RICE scoring, cost of delay, and MoSCoW, with worked examples and guidance on which tool to use when.",
      lessons: [
        {
          id: "value-versus-effort",
          title: "Value versus effort",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `The simplest useful prioritisation tool plots each option on two axes: **how much value it creates** and **how much effort it takes**. It produces four groups.`,
            },
            {
              type: "framework",
              title: "The value-effort matrix",
              steps: [
                { name: "Quick wins (high value, low effort)", description: "Do these first. They release value fast and build momentum." },
                { name: "Big bets (high value, high effort)", description: "Choose a few deliberately, plan them properly, and don't start too many at once." },
                { name: "Fill-ins (low value, low effort)", description: "Do them when there's spare capacity, or batch them. Don't let them crowd out big bets." },
                { name: "Money pits (low value, high effort)", description: "Avoid or stop. These often survive because someone senior likes them or because of sunk costs." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A sales operations backlog",
              md: "The sales operations team at **Amandla Office Supplies** has eight requests. The team lead estimates the annual value of each (in extra margin or cost saved) and the effort in person-weeks.",
            },
            {
              type: "table",
              caption: "Estimating value and effort",
              headers: ["Request", "Annual value", "Effort (person-weeks)", "Value per person-week", "Group"],
              rows: [
                ["Automate quote approvals", "R420 000", "3", "R140 000", "Quick win"],
                ["Clean up duplicate customer records", "R180 000", "2", "R90 000", "Quick win"],
                ["New CRM integration with the warehouse", "R900 000", "16", "R56 250", "Big bet"],
                ["Commission calculator rebuild", "R150 000", "10", "R15 000", "Money pit"],
                ["Redesign monthly sales report", "R30 000", "1", "R30 000", "Fill-in"],
                ["Territory remapping", "R600 000", "8", "R75 000", "Big bet"],
                ["Custom dashboard for one regional manager", "R20 000", "5", "R4 000", "Money pit"],
                ["Update price-list template", "R15 000", "0.5", "R30 000", "Fill-in"],
              ],
            },
            {
              type: "text",
              md: `Value per person-week gives a quick ordering: the two quick wins first, then territory remapping, then the CRM integration. The commission calculator and the custom dashboard need serious questioning.

### Caveats

- **Estimates are rough.** That's fine; the point is relative ordering. If two items are close, don't agonise.
- **Effort is usually underestimated**, especially for big bets. Adding a buffer to large items helps.
- **Dependencies matter.** If the CRM integration needs clean customer records, the clean-up comes first anyway.
- **Not all value is in rand.** Risk reduction and compliance may not have a neat rand figure. Estimate where you can, and flag the rest.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "The trap of only doing quick wins",
              md: "A team that only does quick wins will feel productive but never tackle the big bets that change performance. Once the obvious quick wins are done, the remaining ones get smaller. Deliberately reserve capacity for one or two big bets at a time.",
            },
            {
              type: "takeaways",
              items: [
                "Plot options by value and effort: quick wins, big bets, fill-ins and money pits.",
                "Value per unit of effort gives a quick, defensible ordering.",
                "Treat estimates as relative; add buffers to big items and respect dependencies.",
                "Do quick wins first, but always keep capacity for one or two big bets.",
              ],
            },
          ],
        },
        {
          id: "rice-and-cost-of-delay",
          title: "RICE scoring and cost of delay",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `When the value of options is harder to express directly in rand, or when you need a more structured comparison, two tools are widely used: **RICE**, common in product teams, and **cost of delay**, which is especially useful when timing matters.

### RICE

RICE scores each option on four factors:

- **Reach:** how many people (customers, users, staff) will it affect in a given period?
- **Impact:** how much will it affect each one? Often scored on a scale such as 0.25 (minimal), 0.5 (low), 1 (medium), 2 (high), 3 (massive).
- **Confidence:** how sure are you of the estimates? 100% (high), 80% (medium), 50% (low).
- **Effort:** how much work is it, in person-months?

> RICE score = (Reach × Impact × Confidence) ÷ Effort`,
            },
            {
              type: "table",
              caption: "RICE scoring at Ikhaya Internet, a fictional fibre provider (reach per quarter)",
              headers: ["Initiative", "Reach", "Impact", "Confidence", "Effort", "RICE score"],
              rows: [
                ["WhatsApp outage alerts", "15 000", "1", "80%", "3", "4 000"],
                ["Self-service router reset", "8 000", "1", "80%", "2", "3 200"],
                ["Redesigned billing page", "20 000", "0.5", "100%", "4", "2 500"],
                ["Loyalty rewards programme", "5 000", "2", "50%", "6", "833"],
              ],
            },
            {
              type: "text",
              md: `The loyalty programme has the highest impact per customer, but low confidence and high effort pull it to the bottom. That doesn't mean it's a bad idea; it may mean **the next step is a cheap experiment to raise confidence**, rather than a six-month build.

The **confidence** factor is RICE's best feature. It penalises exciting but unproven ideas, and it rewards teams for gathering evidence.

### Cost of delay

Some work loses value the longer you wait: a seasonal campaign, a compliance deadline, a feature a big customer is waiting for. **Cost of delay** asks: *how much value do we lose for each week this isn't done?*

When you have several items competing for the same team, a powerful rule is to order them by **cost of delay divided by duration** (sometimes called CD3, and closely related to "weighted shortest job first"). It favours items that are both valuable to have early and quick to deliver.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Three features, one team",
              md: `A product team at **Fundiswa Fintech** has three features, which can only be built one at a time.

- **A:** R40 000 a week cost of delay, 4 weeks to build → CD3 = R10 000
- **B:** R30 000 a week, 1 week → CD3 = R30 000
- **C:** R72 000 a week, 6 weeks → CD3 = R12 000

CD3 order: **B, C, A.** But what if the team simply did the most valuable item (C) first, or the quickest first?`,
            },
            {
              type: "table",
              caption: "Total cost of delay under three orderings (each item's cost of delay × week it finishes)",
              headers: ["Order", "Calculation", "Total cost of delay"],
              rows: [
                ["Highest cost of delay first (C, A, B)", "C: 6 × R72k = R432k; A: 10 × R40k = R400k; B: 11 × R30k = R330k", "R1 162 000"],
                ["Quickest first (B, A, C)", "B: 1 × R30k = R30k; A: 5 × R40k = R200k; C: 11 × R72k = R792k", "R1 022 000"],
                ["CD3 order (B, C, A)", "B: 1 × R30k = R30k; C: 7 × R72k = R504k; A: 11 × R40k = R440k", "R974 000"],
              ],
            },
            {
              type: "text",
              md: `Ordering by CD3 saves **R188 000** compared with the intuitive \"most valuable first\" approach, with the same team, the same features and the same total effort. The difference comes purely from sequencing.

Cost of delay estimates are rough, but even rough figures force a useful conversation about **why** something is urgent and how much waiting really costs.`,
            },
            {
              type: "takeaways",
              items: [
                "RICE = (reach × impact × confidence) ÷ effort; it rewards evidence and penalises unproven ideas.",
                "A low-confidence, high-impact idea often deserves a cheap experiment rather than a full build.",
                "Cost of delay asks how much value is lost each week an item isn't done.",
                "Ordering by cost of delay ÷ duration (CD3) minimises total delay cost when items compete for one team.",
              ],
            },
          ],
        },
        {
          id: "choosing-the-right-tool",
          title: "Choosing the right tool, and its limits",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `No prioritisation tool is universally best. Each fits a different kind of decision. Using the wrong one, or treating any of them as an oracle, leads to poor choices dressed up in numbers.

### MoSCoW for scope

**MoSCoW** is useful when you're deciding what goes into a *fixed* scope, such as a release, a project phase or an event. Each requirement is classed as:

- **Must have:** without it, the delivery fails or is illegal or unsafe.
- **Should have:** important, but there's a workaround.
- **Could have:** nice to have if time allows.
- **Won't have (this time):** explicitly out of scope.

A good rule is that Must-haves should take no more than about 60% of the available effort, leaving room for the unexpected. If everything is a Must, nothing is.`,
            },
            {
              type: "table",
              caption: "Which tool for which situation?",
              headers: ["Situation", "Best-fit tool", "Why"],
              rows: [
                ["Daily or weekly personal task triage", "Eisenhower matrix", "Fast; separates urgent from important"],
                ["A backlog of ideas with rough rand values", "Value versus effort", "Simple, visual, defensible"],
                ["Product features affecting many users", "RICE", "Accounts for reach and confidence"],
                ["Items where timing drives value", "Cost of delay / CD3", "Optimises sequence, not just selection"],
                ["Fixed deadline, flexible scope", "MoSCoW", "Protects the essentials and makes cuts explicit"],
                ["Strategic choices with several criteria", "Weighted scoring", "Makes trade-offs between criteria explicit"],
              ],
            },
            {
              type: "text",
              md: `### Three pitfalls

**False precision.** A RICE score of 3 247 versus 3 198 is not a real difference. Treat scores within about 20% of each other as a tie, and use judgement.

**Gaming.** Once people know how items are scored, estimates drift upwards for favoured projects. Counter this by asking for the evidence behind each estimate, and by comparing past estimates with actual results.

**Ignoring what the numbers miss.** Strategic fit, team morale, dependencies and risk are hard to score. Tools should inform a decision, not make it.`,
            },
            {
              type: "scenario",
              title: "The suspiciously high scores",
              situation: `Your team at **Lebombo Logistics** introduced RICE scoring three months ago. You notice that items requested by the commercial director now consistently score highest on Impact (3, "massive") and Confidence (100%). Last quarter, two of those items were delivered, and the measured impact was modest.

Other teams are starting to complain that the process is "rigged".`,
              question: "What should you do?",
              options: [
                {
                  text: "Drop RICE and return to prioritising by discussion, since the scores are being manipulated.",
                  quality: "ok",
                  feedback: "The frustration is understandable, but discussion-based prioritisation is even easier to dominate by senior voices. The problem isn't the tool; it's the lack of evidence behind the inputs. Fix that before abandoning structure.",
                },
                {
                  text: "Keep the process, but require a one-line evidence note for every Impact and Confidence score, and publish a quarterly comparison of estimated versus actual impact for delivered items.",
                  quality: "best",
                  feedback: "This addresses gaming at its source. Evidence notes make inflated scores visible, and comparing estimates with actuals creates accountability for everyone, the commercial director included, without making it personal. Over time, it improves everyone's estimating.",
                },
                {
                  text: "Privately downgrade the commercial director's scores before each prioritisation meeting.",
                  quality: "poor",
                  feedback: "Secretly adjusting scores replaces one bias with another and destroys trust in the process if discovered. Problems with a shared process need to be fixed openly.",
                },
                {
                  text: "Raise the issue with the commercial director's manager.",
                  quality: "poor",
                  feedback: "Escalating straight away turns a process problem into a personal conflict. The director may not even realise the scores are inflated. A process fix that applies to everyone is more effective and less confrontational.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Match the tool to the decision: Eisenhower for triage, value-effort for backlogs, RICE for reach, CD3 for timing, MoSCoW for fixed scope.",
                "Keep Must-haves to about 60% of capacity; if everything is a Must, nothing is.",
                "Avoid false precision; treat close scores as ties.",
                "Counter gaming with evidence notes and by comparing estimates with actual results.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "Initiative X reaches 4 000 users with impact 2, confidence 50% and effort 2 person-months. Initiative Y reaches 10 000 users with impact 0.5, confidence 80% and effort 1 person-month. What are their RICE scores?",
          options: [
            "X: 8 000; Y: 5 000",
            "X: 4 000; Y: 2 000",
            "X: 2 000; Y: 4 000",
            "X: 2 000; Y: 2 500",
          ],
          correctIndex: 2,
          explanation: "X = (4 000 × 2 × 0.5) ÷ 2 = 2 000. Y = (10 000 × 0.5 × 0.8) ÷ 1 = 4 000. Y scores higher despite lower impact per user, thanks to greater reach, higher confidence and lower effort.",
        },
        {
          id: "m2q2",
          prompt: "Two items compete for one team. Item P has a cost of delay of R20 000 a week and takes 2 weeks. Item Q has a cost of delay of R50 000 a week and takes 10 weeks. Which should be done first, using CD3?",
          options: [
            "Q, because it has the higher cost of delay",
            "P, because its CD3 (R10 000) is higher than Q's (R5 000)",
            "Q, because larger items should start first",
            "It makes no difference to the total",
          ],
          correctIndex: 1,
          explanation: "P's CD3 = R20 000 ÷ 2 = R10 000; Q's = R50 000 ÷ 10 = R5 000. Doing P first: P finishes week 2 (2 × R20k = R40k), Q week 12 (12 × R50k = R600k), total R640k. Doing Q first: Q week 10 (R500k), P week 12 (R240k), total R740k. P first saves R100 000.",
        },
        {
          id: "m2q3",
          prompt: "A project team has a fixed launch date and has labelled 34 of 40 requirements as \"Must have\". What is the main problem?",
          options: [
            "There are too many requirements in total",
            "\"Should have\" items should be removed entirely",
            "The deadline is too ambitious",
            "With 85% of items as Musts, there is no room to absorb surprises, and the classification isn't distinguishing real essentials",
          ],
          correctIndex: 3,
          explanation: "MoSCoW only works if Must-haves are genuinely essential and leave headroom, roughly 60% of capacity at most. When almost everything is a Must, the team has no flexibility, and real priorities are hidden.",
        },
        {
          id: "m2q4",
          prompt: "An initiative scores highest on impact but has a confidence of 50% and requires six months of effort. What is often the best next step?",
          options: [
            "Run a small, cheap experiment to test the key assumption and raise confidence before committing to the full build",
            "Build it immediately because impact is what matters most",
            "Drop it because confidence is low",
            "Increase the confidence score after discussion with the sponsor",
          ],
          correctIndex: 0,
          explanation: "Low confidence on a potentially high-impact idea is a signal to buy information cheaply. A small experiment can raise (or lower) confidence for a fraction of the cost of a six-month build. Raising the score through discussion alone is gaming the tool.",
        },
      ],
    },
    {
      id: "making-trade-offs",
      title: "Making Trade-offs Explicit",
      summary: "Prioritisation always involves giving something up. Learn to make trade-offs between scope, time, cost and quality, between today and the future, and between competing stakeholders, openly and on the basis of value.",
      lessons: [
        {
          id: "scope-time-cost-quality",
          title: "Scope, time, cost and quality",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Every piece of work involves a trade-off between four things: **scope** (what's delivered), **time** (when), **cost** (people and money) and **quality** (how well). The classic "iron triangle" says you can fix some of these, but not all. If the deadline and the budget are both fixed and scope grows, something has to give, and without an explicit decision, it's usually quality.

The skill isn't avoiding trade-offs. It is **deciding them deliberately** before they're made for you by default.`,
            },
            {
              type: "framework",
              title: "Fix, flex and protect",
              intro: "At the start of any significant piece of work, agree with your stakeholders which dimension is which.",
              steps: [
                { name: "Fix one", description: "Usually the hardest constraint: a regulatory deadline, a fixed budget, or a contractual scope." },
                { name: "Flex one", description: "The dimension that will adjust if things go wrong. Most often scope: deliver the most valuable parts on time, and the rest later." },
                { name: "Protect quality explicitly", description: "Agree the minimum standard (accuracy, safety, reliability) that will not be compromised. Silent quality cuts create rework and risk that cost more later." },
                { name: "Agree the escalation rule", description: "Decide in advance: if we slip by more than X, we will meet to reset the trade-off, rather than quietly working longer or cutting corners." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A payroll system deadline",
              md: `**Kwena Mining** is moving 3 000 employees onto a new payroll system. The tax year-end is a fixed deadline. Halfway through, the project is three weeks behind.

The team had agreed: **time is fixed, scope flexes, accuracy is protected.** So instead of quietly cutting testing, they move two non-essential features (a self-service leave dashboard and custom management reports) to a second phase. Core payroll goes live on time, with full parallel testing. The deferred features follow six weeks later.

Without the agreement, the likely outcome would have been an on-time launch with reduced testing, risking payroll errors for 3 000 people.`,
            },
            {
              type: "text",
              md: `### The cost of hidden quality cuts

Quality shortcuts often look free at the time, but their cost arrives later as rework, errors, customer complaints and risk. A common rule of thumb in software and manufacturing is that defects found late cost many times more to fix than those caught early. Making quality an explicit, protected dimension prevents a deadline from turning into a long tail of fixes.`,
            },
            {
              type: "scenario",
              title: "The client wants more, by the same date",
              situation: `You're the account lead at **Sable Creative**, a design agency. A retail client signed a **R480 000** contract for a new website, launching in eight weeks for a major sale. Four weeks in, the client asks for an online store-locator and a gift registry, adding about three weeks of work. They say: "It's the same launch date, of course. The sale is fixed."`,
              question: "How do you respond?",
              options: [
                {
                  text: "Agree to everything; the team will work weekends to deliver on time.",
                  quality: "poor",
                  feedback: "This silently sacrifices quality and your team's wellbeing. Three extra weeks of work in four is unlikely to be done well, and the client has made no trade-off at all. Rushed work on a launch tied to a major sale is a serious risk to the client too.",
                },
                {
                  text: "Explain the trade-off openly: with a fixed date, adding scope means something else moves. Offer options, such as launching on time with the store-locator and adding the gift registry two weeks after, or adding both for an extra fee with additional designers, and let the client choose.",
                  quality: "best",
                  feedback: "This respects the fixed constraint (the sale date), makes the trade-off visible and gives the client real choices with clear consequences. It protects quality and keeps the relationship collaborative. Clients generally value honesty about trade-offs more than an optimistic yes that later fails.",
                },
                {
                  text: "Refuse, as the change is outside the agreed scope.",
                  quality: "ok",
                  feedback: "You're within your rights, and scope control matters. But a flat refusal misses the chance to meet the client's needs in a way that works for both of you, and may damage the relationship. Offering options is better than a contractual no.",
                },
                {
                  text: "Agree, but quietly reduce testing on the existing pages to make time.",
                  quality: "poor",
                  feedback: "This is the hidden quality cut that causes the worst outcomes: bugs discovered during a major sale, when they are most costly to the client and most damaging to your reputation.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Scope, time, cost and quality trade off against each other; you can't fix them all.",
                "Agree upfront which to fix, which to flex, and the quality standard you'll protect.",
                "Usually scope is the best dimension to flex: deliver the most valuable parts first.",
                "Hidden quality cuts look free but cost far more later.",
              ],
            },
          ],
        },
        {
          id: "short-term-versus-long-term",
          title: "Today's results versus tomorrow's capability",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The hardest trade-offs are often between **delivering results now** and **building capability for later**: fixing an ageing system, training people, improving a process, maintaining equipment. The long-term work rarely has a deadline, so it loses to the short-term work almost every time, until the neglect becomes a crisis.

Owners and good managers treat long-term work as an investment that competes on its merits, not as something to do "when things calm down". Things rarely calm down.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "The cost of technical debt",
              md: `The eight-person development team at **Marula Retail** spends about **30%** of its time on workarounds and fixes for an ageing order-management system. At a fully loaded cost of R80 000 per developer per month, that is:

8 × R80 000 × 30% = **R192 000 a month** spent on keeping the old system running.

A proposal to modernise the system's worst parts would take **four developers three months** (4 × 3 × R80 000 = **R960 000**) and is expected to cut workaround time to **10%**.`,
            },
            {
              type: "table",
              caption: "Is paying down the debt worth it?",
              headers: ["", "Value"],
              rows: [
                ["Workaround cost now", "R192 000 a month"],
                ["Workaround cost after (10%)", "8 × R80 000 × 10% = R64 000 a month"],
                ["Monthly saving", "R128 000"],
                ["Investment", "R960 000"],
                ["Payback", "R960 000 ÷ R128 000 = 7.5 months"],
                ["Capacity freed", "About 1.6 developers' worth of time, every month, permanently"],
              ],
            },
            {
              type: "text",
              md: `A 7.5-month payback on an investment that permanently frees capacity is excellent. Yet proposals like this are often rejected because "we can't spare four developers for three months", which is really a statement that short-term work always wins.

### Allocating capacity deliberately

A practical approach is to **reserve a fixed share of capacity** for long-term work, so that it doesn't have to win a fight against every urgent request. Many teams use proportions such as:

- **70%** on current priorities and delivery
- **20%** on improvement: technical debt, process fixes, maintenance
- **10%** on exploration and learning

The exact numbers matter less than having an explicit allocation that is protected and reviewed.`,
            },
            {
              type: "scenario",
              title: "The maintenance shutdown",
              situation: `You manage production at **Sedibeng Steel Fabricators**. Your main laser cutter is due a two-day preventive maintenance shutdown, costing **R85 000** in lost output plus R40 000 in parts and labour. The sales team has a large rush order this week and asks you to postpone maintenance for a month.

The manufacturer's data suggests that skipping scheduled maintenance raises the chance of a major breakdown in the next three months from about 5% to 20%. A major breakdown typically means **10 days of downtime** (around R425 000 in lost output) plus R150 000 in repairs.`,
              question: "What do you decide?",
              options: [
                {
                  text: "Postpone maintenance. The rush order is certain revenue; the breakdown is only a possibility.",
                  quality: "poor",
                  feedback: "Compare the expected costs. A major breakdown costs about R575 000. Raising its probability by 15 percentage points adds an expected cost of about R86 000, roughly equal to the output you'd lose by doing maintenance now, but with a much worse worst case: 10 days down, probably in the middle of other orders. The certainty of the rush order is being overweighted.",
                },
                {
                  text: "Keep the maintenance but reschedule it within the next few days, working with sales to fit it around the rush order, for example over a weekend or between batches, and confirm with the customer what delivery date really matters.",
                  quality: "best",
                  feedback: "This protects the long-term capability without being rigid. Moving the shutdown a few days, or to a weekend, may cost a little extra in overtime but avoids a 15-point jump in breakdown risk. Checking the customer's real deadline often reveals more flexibility than \"rush\" suggests.",
                },
                {
                  text: "Do the maintenance as scheduled and tell sales the rush order will have to wait.",
                  quality: "ok",
                  feedback: "Protecting maintenance is the right instinct, but being inflexible may cost a customer relationship unnecessarily. There's usually room to shift a two-day shutdown by a few days or into a weekend. Look for the option that protects both.",
                },
                {
                  text: "Postpone maintenance, but ask operators to watch the machine closely for signs of trouble.",
                  quality: "poor",
                  feedback: "Extra vigilance doesn't change the underlying wear that maintenance addresses. It may catch some problems earlier, but it doesn't reduce the breakdown risk meaningfully. It's a way of feeling better about the risk rather than managing it.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Long-term work loses to short-term work by default; treat it as an investment with a business case.",
                "Quantify the ongoing cost of neglect, such as workaround time or breakdown risk, in rand.",
                "Reserve a fixed share of capacity for improvement and maintenance so it isn't always the loser.",
                "Look for options that protect long-term capability while meeting short-term needs.",
              ],
            },
          ],
        },
        {
          id: "competing-stakeholders",
          title: "Trade-offs between competing stakeholders",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Shared teams (IT, finance, HR, marketing, data, legal) serve many internal customers, each convinced their request is the most important. Without a clear process, the loudest voice or the most senior requester wins, and everyone else feels ignored.

The solution is to **move the conflict from people to criteria**. When everyone agrees how priorities will be decided, individual decisions become far less contentious.`,
            },
            {
              type: "framework",
              title: "A fair process for shared teams",
              steps: [
                { name: "Publish the criteria", description: "Agree with senior stakeholders how requests will be prioritised, such as contribution to company objectives, cost of delay, and compliance. Make the criteria visible to everyone." },
                { name: "Use one intake channel", description: "All requests come through one route with the same basic information: the problem, the value, the deadline and its consequence. No side-door requests." },
                { name: "Make the queue visible", description: "Share the prioritised list so that requesters can see where they stand and why." },
                { name: "Review on a regular cadence", description: "Re-prioritise monthly or fortnightly with stakeholder representatives in the room, so that trade-offs are made together." },
                { name: "Escalate the trade-off, not the request", description: "When two senior stakeholders conflict, take the choice to their common manager framed as a trade-off: \"We can do A or B this month. Here's the value and cost of delay of each.\"" },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Turn \"can you also\" into \"instead of what?\"",
              md: "When a senior stakeholder adds a request to a full queue, show them the queue and ask which item they would move down to make room. Most people, faced with the actual trade-off, either withdraw the request or make a sensible choice. Either way, the decision is now theirs and visible.",
            },
            {
              type: "scenario",
              title: "Two directors, one data team",
              situation: `You lead the four-person data team at **Kopano Bank**. This month, the retail director wants a customer-churn model (estimated value: R3 million a year in retained deposits, 6 weeks of work). The risk director needs a regulatory report due to the central bank in five weeks (non-compliance would mean penalties and reputational damage; 4 weeks of work). Your team can only do one at a time. Both directors say their request is the top priority.`,
              question: "How do you handle it?",
              options: [
                {
                  text: "Split the team, two people on each, so both directors see progress.",
                  quality: "poor",
                  feedback: "Splitting the team roughly doubles the time for each: the regulatory report would take about eight weeks and miss the five-week deadline. This is the parallel-work trap from Module 1, with a compliance penalty attached.",
                },
                {
                  text: "Do the regulatory report first, as it has a hard deadline with serious consequences, then start the churn model. Tell both directors the plan and reasoning, and show the retail director when the model will be ready.",
                  quality: "best",
                  feedback: "This applies clear criteria: a non-negotiable compliance deadline with severe consequences comes first, and the four weeks of work fit within the five available. The churn model starts in week five rather than now, costing roughly R250 000 in delayed value (one month of R3 million a year), which is much less than the regulatory risk. Explaining the reasoning keeps both directors informed and the decision transparent.",
                },
                {
                  text: "Start the churn model, as it creates R3 million of value, and ask the risk director for an extension.",
                  quality: "poor",
                  feedback: "Regulatory deadlines are rarely negotiable, and asking for an extension because of an internal analytics project would damage the bank's credibility with its regulator. The financial value of the churn model doesn't outweigh compliance risk.",
                },
                {
                  text: "Ask the two directors to agree between themselves which comes first.",
                  quality: "ok",
                  feedback: "Involving them is good, but simply handing over the conflict without analysis invites a battle of seniority. You have the information to make a clear recommendation. Propose the order with reasoning, then escalate only if they disagree.",
                },
              ],
            },
            {
              type: "reflection",
              key: "prioritise-stakeholders",
              prompt: "Which stakeholders compete most for your team's time? Write down two or three criteria you could agree with them to decide between their requests.",
            },
            {
              type: "takeaways",
              items: [
                "Move prioritisation conflicts from people to agreed, published criteria.",
                "Use one intake channel, a visible queue and a regular review with stakeholders.",
                "Turn \"can you also\" into \"instead of what?\" to make trade-offs visible.",
                "Escalate trade-offs with value and cost-of-delay information, not just requests.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "A project has a fixed deadline and a fixed budget. Halfway through, it's clear the full scope won't fit. What is generally the best response?",
          options: [
            "Reduce testing to save time",
            "Ask the team to work overtime until the deadline",
            "Extend the deadline without telling stakeholders",
            "Agree with stakeholders to move the lowest-value scope to a later phase, while protecting quality",
          ],
          correctIndex: 3,
          explanation: "With time and cost fixed, scope is the right dimension to flex. Deliver the most valuable parts on time and move the rest. Hidden quality cuts and unsustainable overtime create bigger problems later.",
        },
        {
          id: "m3q2",
          prompt: "A team of 10 people at R60 000 a month each spends 25% of its time on manual workarounds. An automation project costing R600 000 would cut that to 5%. What is the payback period?",
          options: ["5 months", "4 months", "10 months", "2.5 months"],
          correctIndex: 0,
          explanation: "Current cost: 10 × R60 000 × 25% = R150 000 a month. After: 10 × R60 000 × 5% = R30 000. Saving: R120 000 a month. Payback = R600 000 ÷ R120 000 = 5 months.",
        },
        {
          id: "m3q3",
          prompt: "A senior manager asks your fully booked team to take on a new request. What is the most effective response?",
          options: [
            "Accept it and hope to fit it in",
            "Decline because the team is full",
            "Show the current prioritised queue and ask which item should move down to make room",
            "Accept it but tell the team to work faster",
          ],
          correctIndex: 2,
          explanation: "Showing the queue turns \"can you also\" into \"instead of what?\" The manager makes an informed trade-off, and the decision becomes visible and theirs, rather than an unspoken overload on your team.",
        },
        {
          id: "m3q4",
          prompt: "Why do many teams reserve a fixed share of capacity (for example 20%) for improvement and maintenance work?",
          options: [
            "Because improvement work is always more valuable than delivery work",
            "Because otherwise long-term work almost always loses to urgent short-term requests, until neglect becomes a crisis",
            "Because it makes the team look more strategic",
            "Because maintenance can't be estimated",
          ],
          correctIndex: 1,
          explanation: "Long-term work rarely has a deadline, so in a fight with urgent requests it nearly always loses. A protected allocation ensures it gets done without having to win every individual battle.",
        },
      ],
    },
    {
      id: "saying-no-and-staying-focused",
      title: "Saying No and Staying Focused",
      summary: "The behaviours that make prioritisation stick: saying no or \"not now\" constructively, stopping low-value work already under way, and protecting your own time.",
      lessons: [
        {
          id: "saying-no-constructively",
          title: "Saying no without burning bridges",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Prioritisation is easy on paper. It gets hard when a real person, often a senior one, asks you to do something you've decided not to do. Most people say yes because no feels confrontational, risky or unhelpful.

But every yes to low-value work is a silent no to higher-value work. Saying no well is a skill that protects both your team's impact and your credibility. **The goal isn't to refuse; it's to make the trade-off visible and help the requester get what they really need.**`,
            },
            {
              type: "framework",
              title: "Five constructive alternatives to a flat no",
              steps: [
                { name: "\"Not now, but…\"", description: "Give a realistic date. \"We can start this in the first week of March, once the audit work is done.\"" },
                { name: "\"Yes, if…\"", description: "Name the trade-off. \"Yes, if we move the reporting upgrade to next month. Shall I do that?\"" },
                { name: "\"Here's a smaller version\"", description: "Offer the 20% that delivers 80% of the value. \"We can't build the full dashboard, but I can send you the three key numbers every Monday.\"" },
                { name: "\"Here's who can help\"", description: "Redirect to a better-placed person, tool or resource." },
                { name: "\"Help me understand the goal\"", description: "Ask what problem they're solving. Often the request is one solution among several, and a cheaper one exists." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Saying no in practice",
              md: `A finance manager asks the HR business partner at **Tsitsikamma Timber** for a full analysis of overtime trends across all 14 sites by Friday.

Instead of saying yes and dropping a planned retention project, the HR partner asks: "What decision is this for?" The answer: whether to approve extra staff at two sites. She replies: "I can give you a detailed overtime analysis for those two sites by Thursday, plus a one-page view of the other twelve next month. Would that work for the decision?" It does, and takes a fifth of the time.`,
            },
            {
              type: "text",
              md: `### Principles that make no easier to hear

- **Be prompt.** A quick, clear "not now" is better than a slow, vague maybe. Requests left hanging feel like broken promises.
- **Explain the principle, not just the decision.** "We're focused on the three objectives agreed with the exco" is easier to accept than "We're too busy."
- **Be consistent.** If you make exceptions for senior people, everyone learns that the criteria don't really matter.
- **Follow through.** When you say "March", start in March. Credibility built on kept promises makes future no's easier to accept.`,
            },
            {
              type: "scenario",
              title: "The boss's pet project",
              situation: `You're a programme manager at **Gondwana Freight**. Your team's capacity is committed to three agreed priorities for the quarter. Your manager returns from a conference enthusiastic about a new customer-portal idea and asks you to "get the team started on it this week".

The idea is reasonable but unscoped, and it serves none of the quarter's agreed objectives.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Say yes and quietly try to fit it in alongside the existing priorities.",
                  quality: "poor",
                  feedback: "This hides the trade-off. Something will slip, probably one of the agreed priorities, and your manager will be surprised when it does. Starting unscoped work alongside committed work is exactly how work in progress balloons.",
                },
                {
                  text: "Say no firmly, because it isn't one of the agreed priorities.",
                  quality: "ok",
                  feedback: "You're right that it doesn't fit, but a flat no to your manager's enthusiasm can feel dismissive and doesn't help them move the idea forward. A constructive alternative keeps the relationship and the idea alive.",
                },
                {
                  text: "Show enthusiasm for the idea, explain the current commitments, and offer two options: a one-week scoping exercise by one person next month to size the value and effort, or swapping it for one of the current priorities now if your manager believes it's more valuable.",
                  quality: "best",
                  feedback: "This takes the idea seriously, makes the trade-off visible and gives your manager real choices. The scoping option is a cheap way to raise confidence before committing a team. If the manager wants it now, they're making an explicit decision to deprioritise something else, which is their call to make.",
                },
                {
                  text: "Agree to start it, but raise your concerns at the next quarterly review.",
                  quality: "poor",
                  feedback: "By the quarterly review, the damage to the agreed priorities will already be done. Concerns about trade-offs need to be raised when the trade-off is being made.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Every yes to low-value work is a silent no to higher-value work.",
                "Use constructive alternatives: not now, yes if, a smaller version, a redirect, or ask about the goal.",
                "Be prompt, explain the principle, be consistent and follow through.",
                "With senior requesters, make the trade-off visible and let them choose.",
              ],
            },
          ],
        },
        {
          id: "stopping-work-in-flight",
          title: "Stopping work that's already started",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Saying no to new work is hard. Stopping work that has already started is harder. Projects build momentum, teams become attached to them, and the money already spent creates pressure to continue.

Many organisations carry a long tail of **zombie projects**: initiatives that aren't officially dead but aren't delivering either. They consume capacity, attention and budget, and they make it harder to do the work that matters.`,
            },
            {
              type: "framework",
              title: "A regular portfolio review",
              intro: "Once a quarter, review every active initiative with these questions.",
              steps: [
                { name: "Would we start this today?", description: "Knowing what we know now, would we approve it? If not, why are we continuing? Money already spent is sunk and should not decide this." },
                { name: "Is it still moving an objective?", description: "Objectives change. Something that made sense in January may be irrelevant by June." },
                { name: "Is it on track to deliver its value?", description: "Compare progress and results with the original case. A large and persistent gap needs explaining." },
                { name: "What is the remaining cost versus remaining value?", description: "Only future costs and future benefits matter. A project that is 80% spent but has a small remaining cost and a large remaining value should continue; one with large remaining cost and shrinking value should stop." },
                { name: "Continue, change or stop?", description: "Make an explicit decision for each. \"Continue as is\" should be an active choice, not a default." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A portfolio review in numbers",
              md: "The transformation office at **Zambezi Insurance Group** reviews four in-flight projects.",
            },
            {
              type: "table",
              caption: "Comparing remaining cost with remaining value",
              headers: ["Project", "Spent so far", "Remaining cost", "Remaining value (3 years)", "Decision"],
              rows: [
                ["Claims automation", "R4.0m", "R0.8m", "R6.5m", "Continue: high remaining value for little extra cost"],
                ["Broker portal redesign", "R1.2m", "R2.5m", "R1.4m", "Stop: remaining cost exceeds remaining value"],
                ["Data warehouse migration", "R3.1m", "R1.9m", "R2.8m, but highly uncertain", "Change: reduce scope to the core reporting needs"],
                ["Customer app refresh", "R0.3m", "R1.6m", "R3.2m", "Continue"],
              ],
            },
            {
              type: "text",
              md: `Notice that the broker portal is stopped even though R1.2 million has been spent, while claims automation continues although R4 million has been spent. **What's spent doesn't matter; what's left does.** Stopping the portal frees R2.5 million and its team for higher-value work.

### Making stopping safe

People won't recommend stopping their own projects if it feels like admitting failure. Leaders can help by:

- **Praising good stopping decisions** publicly, as evidence of discipline.
- **Separating the project from the person.** A project stopped because circumstances changed is not a personal failure.
- **Redeploying people quickly** to valuable work, so stopping doesn't feel like a threat to their role.`,
            },
            {
              type: "scenario",
              title: "Your own project",
              situation: `You championed an initiative at **Mopane Foods** to build a direct-to-consumer online shop. After nine months and **R1.6 million**, it has 900 customers against a forecast of 5 000. Finishing the planned features would cost **R1.1 million** more. Meanwhile, sales through retail partners' own online stores have grown fast, at no cost to Mopane.

You're preparing for the quarterly portfolio review.`,
              question: "What do you recommend?",
              options: [
                {
                  text: "Recommend continuing. The shop just needs the remaining features, and stopping would waste R1.6 million.",
                  quality: "poor",
                  feedback: "This is the sunk cost trap, made harder because it's your own project. The R1.6 million is spent either way. With 18% of forecast customers after nine months, and partners' online stores growing at no cost, there's little evidence the extra R1.1 million would pay off.",
                },
                {
                  text: "Recommend stopping new development, keeping the shop running at minimal cost for existing customers for now, and redirecting effort to supporting retail partners' online channels, with the evidence laid out clearly.",
                  quality: "best",
                  feedback: "This is a disciplined, honest recommendation. It stops the investment that the evidence no longer supports, avoids abruptly abandoning existing customers, and moves capacity towards the channel that's working. Recommending a stop on your own project earns significant credibility with leaders.",
                },
                {
                  text: "Recommend a further six months to see whether customer numbers improve, without spending on new features.",
                  quality: "ok",
                  feedback: "Pausing new spending is sensible, but six more months without a clear trigger is a recipe for a zombie project. If you want more time, set a specific threshold (for example, 2 500 customers in three months) and a commitment to stop if it isn't met.",
                },
                {
                  text: "Recommend shutting the shop down immediately and refunding outstanding orders.",
                  quality: "ok",
                  feedback: "Stopping the investment is right, but an abrupt shutdown may damage the brand with 900 customers and wastes the option of a low-cost wind-down or keeping the shop as a minor channel. Stop the spending, then decide carefully how to treat existing customers.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Zombie projects consume capacity and attention; review every active initiative regularly.",
                "Ask: would we start this today? Compare remaining cost with remaining value only.",
                "Decide continue, change or stop explicitly for each initiative.",
                "Make stopping safe by praising good stop decisions and redeploying people quickly.",
              ],
            },
          ],
        },
        {
          id: "prioritising-your-own-time",
          title: "Prioritising your own time",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Everything in this course applies to your own calendar. Your time is the most limited resource you control, and it is constantly under pressure from meetings, messages and other people's priorities.

Most professionals overestimate how much of their week goes to their most important work. A simple **time audit** is usually an eye-opener.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "A manager's time audit",
              md: `Lerato, an operations manager, tracked her 45-hour week in 30-minute blocks. She found:

- **Meetings:** 19 hours (42%), of which she judged 7 hours essential
- **Email and messages:** 11 hours (24%)
- **Firefighting and interruptions:** 8 hours (18%)
- **Her top objective** (a process redesign worth an estimated R1.5 million a year): **3 hours (7%)**
- **Coaching her team:** 2 hours
- **Other:** 2 hours

Her most valuable work was getting less than a tenth of her time.`,
            },
            {
              type: "framework",
              title: "A weekly prioritisation routine",
              intro: "Thirty minutes at the end of each week to set up the next.",
              steps: [
                { name: "Review the objectives", description: "Remind yourself of your top two or three outcomes. What moved this week, and what didn't?" },
                { name: "Choose the week's big rocks", description: "Pick the two or three most valuable pieces of work for next week, ideally important-but-not-urgent work." },
                { name: "Block time first", description: "Put focused blocks in your calendar for the big rocks before other things fill it. Treat them as meetings with yourself." },
                { name: "Prune the calendar", description: "For each recurring meeting, ask: would I accept this if it were a new invitation? Decline, delegate, shorten or attend only part of the ones that fail." },
                { name: "Batch the shallow work", description: "Handle email and messages in set windows rather than continuously, to reduce switching costs." },
              ],
            },
            {
              type: "text",
              md: `After a month of applying this routine, Lerato had cut her meetings to 12 hours by declining or shortening low-value ones, checked email in three set windows a day, and protected two four-hour blocks a week for the process redesign. Her time on her top objective went from 3 to 9 hours a week, and the project, stalled for months, delivered its first phase eight weeks later.

### Protecting focus without becoming unavailable

Focus time doesn't mean disappearing. Let your team know when you're in a focus block and how to reach you for something genuinely urgent. Being reliably available at set times is often more helpful to others than being constantly half-available.`,
            },
            {
              type: "scenario",
              title: "The overflowing calendar",
              situation: `You're a senior analyst at **Silverleaf Asset Management**. Your calendar for next week has 24 hours of meetings, eight of them recurring meetings you were added to months ago. You also have a client investment report due in ten days that needs about 15 hours of focused work, and you haven't started it.`,
              question: "What's the best approach for next week?",
              options: [
                {
                  text: "Attend all the meetings and write the report in the evenings.",
                  quality: "poor",
                  feedback: "This trades your evenings for meetings that may add little value, and the client report, which matters most, gets your most tired hours. It also teaches everyone that your calendar is always available.",
                },
                {
                  text: "Block three four-hour focus sessions for the report first. Then review the recurring meetings: decline those where you're not needed, ask for notes instead, or attend only the relevant part, explaining that you're focused on the client deadline.",
                  quality: "best",
                  feedback: "This puts the most valuable work in the calendar first and actively prunes low-value commitments, with a clear reason that colleagues will understand. Twelve focused hours, plus a few shorter sessions, comfortably covers the report, without sacrificing your evenings.",
                },
                {
                  text: "Decline every meeting next week to make room for the report.",
                  quality: "ok",
                  feedback: "It frees time but is a blunt instrument. Some of the meetings may be important or require your input. Prioritising means distinguishing between them, not treating all of them the same.",
                },
                {
                  text: "Ask your manager for a deadline extension on the report.",
                  quality: "poor",
                  feedback: "The deadline is achievable if you protect your time. Asking for an extension to accommodate meetings of uncertain value puts the less important work ahead of the more important, and with a client report, may affect the firm's reputation.",
                },
              ],
            },
            {
              type: "reflection",
              key: "prioritise-own-time",
              prompt: "Look at your calendar for the past week. Roughly what percentage of your time went to your single most valuable objective? What is one recurring commitment you could decline, shorten or delegate?",
            },
            {
              type: "takeaways",
              items: [
                "Audit your time; most people spend far less on their top objective than they think.",
                "Block time for your most valuable work before the calendar fills up.",
                "Prune recurring meetings by asking whether you'd accept them as new invitations.",
                "Batch shallow work like email, and be reliably available at set times rather than constantly half-available.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "A colleague asks for a detailed 30-page analysis by Friday. You suspect a shorter answer would meet their need. What should you ask first?",
          options: [
            "\"Can you give me until next week?\"",
            "\"What decision will this analysis support?\"",
            "\"Can someone else do it?\"",
            "\"Why do you need it by Friday?\"",
          ],
          correctIndex: 1,
          explanation: "Understanding the decision behind the request often reveals that a smaller, faster answer will do. It's the most constructive way to avoid unnecessary work while still meeting the real need.",
        },
        {
          id: "m4q2",
          prompt: "Project K has spent R3 million and needs R500 000 more to deliver R2 million of value. Project L has spent R400 000 and needs R2 million more to deliver R1.5 million of value. Based only on these figures, what should happen?",
          options: [
            "Stop K because it has spent more",
            "Continue both, since money has already been invested",
            "Continue K and stop L",
            "Stop both and start again",
          ],
          correctIndex: 2,
          explanation: "Only remaining cost and remaining value matter. K: R500 000 to deliver R2 million, clearly worthwhile. L: R2 million to deliver R1.5 million, a net loss from here. The amounts already spent are sunk.",
        },
        {
          id: "m4q3",
          prompt: "Which of these is the best \"yes, if\" response to a request that would overload your team?",
          options: [
            "\"Yes, if we push the supplier review to next month. Shall I do that?\"",
            "\"Yes, if I can find the time.\"",
            "\"Yes, if you really need it.\"",
            "\"Yes, if nobody else asks for anything.\"",
          ],
          correctIndex: 0,
          explanation: "A good \"yes, if\" names the specific trade-off and asks the requester to make the choice. The others are vague conditions that leave the trade-off hidden and usually end in overload.",
        },
        {
          id: "m4q4",
          prompt: "A manager's time audit shows 40% of her week in recurring meetings, and 5% on her top objective. What is the most effective first step?",
          options: [
            "Work longer hours to fit in the objective",
            "Ask her team to attend all meetings on her behalf",
            "Stop attending all recurring meetings",
            "Block focus time for the top objective first, then review each recurring meeting and decline, shorten or delegate those she wouldn't accept as new invitations",
          ],
          correctIndex: 3,
          explanation: "Putting the most valuable work into the calendar first, then pruning meetings selectively, shifts time towards what matters without the bluntness of abandoning all meetings or the cost of working longer.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "A team finishes 6 pieces of work a month and has 30 in progress. The manager cuts work in progress to 12. Assuming throughput stays the same, what happens to the average lead time?",
        options: [
          "It stays at 5 months",
          "It falls from 6 months to 2 months",
          "It falls from 5 months to 2 months",
          "It rises because fewer items are in progress",
        ],
        correctIndex: 2,
        explanation: "Lead time = WIP ÷ throughput. Before: 30 ÷ 6 = 5 months. After: 12 ÷ 6 = 2 months. Each item now flows through in less than half the time, with no extra people. In practice, throughput often rises too, because there's less context switching.",
      },
      {
        id: "fq2",
        prompt: "Four projects each need one month of a team's full effort and will each save R80 000 a month once live. Compared with working on all four in parallel (all finishing at month 4), how much more value does finishing them one at a time deliver by the end of month 4?",
        options: ["R480 000", "R320 000", "R240 000", "R640 000"],
        correctIndex: 0,
        explanation: "In sequence, projects go live at months 1, 2, 3 and 4, saving for 3, 2, 1 and 0 months: 6 project-months × R80 000 = R480 000. In parallel, all go live at month 4 and have saved nothing. And that's before counting the switching overhead of parallel work.",
      },
      {
        id: "fq3",
        prompt: "Which request is best classed as urgent but not important for a regional sales manager whose objectives are revenue growth and team development?",
        options: [
          "Coaching a struggling new sales rep",
          "A colleague's request to review an internal newsletter before it goes out this afternoon",
          "Preparing a proposal for the region's largest prospect, due in three weeks",
          "Responding to the top client's complaint about a failed delivery",
        ],
        correctIndex: 1,
        explanation: "The newsletter has a deadline (urgent) but contributes little to the manager's objectives. Coaching and the proposal are important but not urgent; the top client's complaint is both urgent and important.",
      },
      {
        id: "fq4",
        prompt: "Using RICE: Option M reaches 6 000 people, impact 1, confidence 50%, effort 1.5 person-months. Option N reaches 3 000 people, impact 2, confidence 80%, effort 2 person-months. Which scores higher?",
        options: [
          "M, with 4 000 against N's 2 400",
          "They tie",
          "M, with 2 000 against N's 1 200",
          "N, with 2 400 against M's 2 000",
        ],
        correctIndex: 3,
        explanation: "M = (6 000 × 1 × 0.5) ÷ 1.5 = 2 000. N = (3 000 × 2 × 0.8) ÷ 2 = 2 400. N wins, mainly because of higher confidence. The scores are close enough (within about 20%) that judgement and other factors should also be considered.",
      },
      {
        id: "fq5",
        prompt: "Three items compete for one team. X: cost of delay R20 000 a week, 2 weeks. Y: R60 000 a week, 5 weeks. Z: R15 000 a week, 1 week. In what order should they be done to minimise total cost of delay?",
        options: ["Y, X, Z", "X, Y, Z", "Z, Y, X", "Z, X, Y"],
        correctIndex: 2,
        explanation: "CD3 = cost of delay ÷ duration: Z = R15 000, Y = R12 000, X = R10 000, so the order is Z, Y, X. Total cost of delay: Z finishes in week 1 (1 × R15k), Y in week 6 (6 × R60k), X in week 8 (8 × R20k) = R535 000. Z, X, Y gives R15k + R60k + R480k = R555 000, and starting with the most valuable item (Y, X, Z) gives R300k + R140k + R120k = R560 000.",
      },
      {
        id: "fq6",
        prompt: "A conference must happen on a fixed date with a fixed budget. Three weeks out, the venue requires extra safety staff costing R40 000. Applying fix-flex-protect, what is the best response?",
        options: [
          "Skip the extra safety staff to stay on budget",
          "Protect safety, and flex scope: cut lower-value items, such as premium gifts, to fund the extra staff",
          "Postpone the conference",
          "Ask the team to act as safety marshals",
        ],
        correctIndex: 1,
        explanation: "Date and budget are fixed, and safety is a quality standard to protect. So scope flexes: remove lower-value extras to fund it. Cutting safety, or using untrained staff, is the hidden quality cut that creates serious risk.",
      },
      {
        id: "fq7",
        prompt: "Twelve engineers at R70 000 a month each spend 20% of their time on manual testing. An automation investment of R840 000 would cut this to 5%. What is the payback period?",
        options: ["6.7 months", "10 months", "5 months", "8.3 months"],
        correctIndex: 0,
        explanation: "Current cost: 12 × R70 000 × 20% = R168 000 a month. After: 12 × R70 000 × 5% = R42 000. Monthly saving: R126 000. Payback = R840 000 ÷ R126 000 ≈ 6.7 months. 5 months would assume the testing time disappears entirely.",
      },
      {
        id: "fq8",
        prompt: "A shared IT team keeps being pulled between departments, with the most senior requester usually winning. What change would most improve prioritisation?",
        options: [
          "Agree published prioritisation criteria with senior stakeholders, use one intake route and a visible queue, and review priorities together regularly",
          "Ask department heads to lobby harder",
          "Work on requests in the order received",
          "Let the IT team choose based on what they find interesting",
        ],
        correctIndex: 0,
        explanation: "Moving the conflict from people to agreed criteria, with a visible queue and a shared review, makes decisions transparent and less political. The other options either reward lobbying or ignore value.",
      },
      {
        id: "fq9",
        prompt: "Your manager asks you to start a new initiative this week. Your team is fully committed to the quarter's agreed priorities. Which response is most constructive?",
        options: [
          "\"No, it isn't one of our priorities.\"",
          "\"I like the idea. We could scope it next month with one person, or swap it for one of the current priorities now. Which would you prefer?\"",
          "\"Of course, we'll fit it in.\"",
          "\"Let's discuss it at the quarterly review.\"",
        ],
        correctIndex: 1,
        explanation: "This takes the idea seriously, makes the trade-off visible and gives the manager a real choice. A flat no is dismissive, a silent yes overloads the team, and deferring to the quarterly review lets the trade-off happen by default.",
      },
      {
        id: "fq10",
        prompt: "A portfolio review shows: Project A spent R2m, needs R0.4m more, will deliver R1.5m. Project B spent R0.2m, needs R1.8m more, will deliver R1.2m. Project C spent R1m, needs R1m more, will deliver R2.5m. Which should be stopped?",
        options: ["A", "C", "A and B", "B"],
        correctIndex: 3,
        explanation: "Compare remaining cost with remaining value. A: R0.4m for R1.5m, continue. B: R1.8m for R1.2m, stop. C: R1m for R2.5m, continue. A has the largest sunk cost, but that's irrelevant.",
      },
      {
        id: "fq11",
        prompt: "A release has 50 requirements and a fixed date. The team estimates the Must-haves alone will take 95% of the available effort. What is the main risk, and what should happen?",
        options: [
          "Any surprise will cause the release to miss its date or lose quality; challenge the Must-have list to bring it down to roughly 60% of capacity",
          "There is no risk as long as the Must-haves are delivered",
          "The Should-haves will be late; ask for more budget",
          "The team is estimating too conservatively; reduce the estimates",
        ],
        correctIndex: 0,
        explanation: "With Must-haves at 95% of capacity, there's no room for surprises, which always happen. Challenging the classification so that Musts take about 60% of effort creates the headroom that protects the date and quality.",
      },
      {
        id: "fq12",
        prompt: "A preventive maintenance shutdown costs R100 000. Skipping it raises the chance of a major breakdown over the next quarter from 5% to 25%. A breakdown would cost R700 000. What is the expected additional cost of skipping, and what does it suggest?",
        options: [
          "R35 000, so skipping is cheaper",
          "R175 000, so skipping is clearly sensible",
          "R140 000, more than the shutdown cost, so maintenance should go ahead (ideally scheduled to minimise disruption)",
          "R700 000, so maintenance must happen immediately",
        ],
        correctIndex: 2,
        explanation: "The extra probability is 20 percentage points: 20% × R700 000 = R140 000 of additional expected cost, which is more than the R100 000 shutdown cost. Add the disruption of an unplanned breakdown, and maintenance is clearly worthwhile. Look for timing that minimises its impact on operations.",
      },
    ],
  },
};

export default course;
