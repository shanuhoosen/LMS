import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "managing-projects-for-results",
  description: `Projects are where strategy turns into reality, and where a great deal of money quietly disappears. A new system that arrives six months late, a store refurbishment that overruns by 30%, a product launch that ships on time but delivers none of the promised revenue: these are not unusual events. They are what happens when projects are managed as lists of tasks instead of as business investments.

**Managing Projects for Results** teaches you to run projects with the business goal in sight. You will learn to define success in terms of benefits, not just deliverables; build a work breakdown structure and a realistic schedule; set and control a budget using variance analysis and simple earned value; manage risks, issues and stakeholders with a RAID log and honest status reporting; and handle the change requests that threaten every scope. Finally, you will learn to close a project properly and track whether the benefits actually arrive.

This is not a certification cram course or a tour of software tools. It is practical, commercially grounded project management for professionals who lead projects as part of their day job: the operations manager running a warehouse move, the marketing lead launching a campaign, the finance analyst implementing a new reporting system. Interactive scenarios, worked budgets and variance tables from South African and international settings help you build the judgement to make the right trade-off when scope, time and cost pull in different directions.`,
  outcomes: [
    "Frame a project as a business investment with clear objectives, benefits and success measures",
    "Build a work breakdown structure, produce three-point estimates and identify the critical path",
    "Make deliberate trade-offs between scope, time, cost and quality using the project triangle",
    "Build a project budget with contingency and track performance using variance analysis and earned value",
    "Run a RAID log, report status honestly and control scope through a formal change process",
    "Lead a project team through delivery with clear roles and close the project with a benefits review",
  ],
  audience: [
    "Managers and specialists who lead projects alongside their main job, without a formal project title",
    "New or aspiring project managers who want commercial grounding, not just methodology",
    "Team leaders who regularly see projects overrun and want to understand why",
    "Professionals who sponsor or fund projects and need to ask sharper questions",
  ],
  modules: [
    // ───────────────────────── MODULE 1 ─────────────────────────
    {
      id: "projects-as-investments",
      title: "Projects as Business Investments",
      summary:
        "A project exists to create business value. This module shows you how to connect a project to the benefits it should deliver, distinguish outputs from outcomes, and define success and scope in a charter that the sponsor and team agree on.",
      lessons: [
        {
          id: "why-projects-exist",
          title: "Why projects exist: outputs, outcomes and benefits",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A **project** is a temporary piece of work with a defined start and end, undertaken to create something new: a system, a product, a building, a process or a change. That distinguishes it from **operations**, the ongoing work of running the business.

But that definition leaves out the most important part. Organisations don't run projects because they enjoy them. They run projects because they expect a **return**: more revenue, lower cost, reduced risk, compliance with a regulation, or a capability they need for the future. Every project is an investment of money and people's time, and it should be managed like one.

The most common failure in project management isn't a missed deadline. It is delivering exactly what was specified, on time and on budget, and finding that it makes no difference to the business.`,
            },
            {
              type: "framework",
              title: "The value chain of a project",
              intro: "Four links that connect project work to business results. If any link is weak, the project may succeed on paper and fail in practice.",
              steps: [
                { name: "Outputs", description: "What the project produces: the new CRM system, the refurbished store, the training programme. Outputs are within the project team's control." },
                { name: "Capabilities", description: "What the organisation can now do differently: sales reps can see the full customer history; the store can display 30% more fresh produce." },
                { name: "Outcomes", description: "The change in behaviour or performance that results: reps follow up leads faster; shoppers buy more fresh produce." },
                { name: "Benefits", description: "The measurable business gain: conversion rises from 18% to 23%, adding R4 million in annual revenue. Benefits are what justify the investment." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "On time, on budget, no benefit",
              md: `Coastline Insurance spent R2.8 million implementing a self-service claims portal. It went live on schedule and within budget, and the project team celebrated. A year later, only 6% of claims came through the portal, against a business case assumption of 40%. Nobody had planned how customers would be told about it, and brokers, who earned goodwill by handling claims for clients, actively discouraged its use. The output was delivered. The benefit wasn't.`,
            },
            {
              type: "text",
              md: `### Worked example: the business case behind a project

Before any project begins, someone should be able to state what it costs and what it will return. Consider Amandla Retail's proposal to install self-checkout tills in 20 stores.

- Capital cost: 20 stores × R220,000 = **R4.4 million**
- Annual saving in till-operator hours: about **R1.6 million**
- Additional annual maintenance and support: **R300,000**
- Net annual benefit: R1.6m − R0.3m = **R1.3 million**
- Simple payback: R4.4m ÷ R1.3m ≈ **3.4 years**

The project manager needs to know these numbers. If the rollout slips by six months, that's roughly R650,000 of benefit lost. If the scope grows to include an additional loyalty integration costing R800,000, payback stretches to about 4 years. Knowing the business case turns abstract trade-offs into rand decisions.`,
            },
            {
              type: "scenario",
              title: "The launch-date pressure",
              situation: `You are leading the rollout of a new online ordering system for Bushveld Hardware, a chain of 12 stores. The business case relies on 25% of trade customers (builders and contractors) ordering online within six months. Two weeks before go-live, the system is technically ready, but the training for store staff, who will need to promote it to trade customers, has been cut to a 20-minute video because the budget is tight. The sponsor asks whether you're ready to launch.`,
              question: "What do you tell the sponsor?",
              options: [
                {
                  text: "Yes. The system has passed all tests, and that is what the project was set up to deliver.",
                  feedback: `Technically true, but it ignores the benefit the project exists to deliver. If store staff can't confidently promote the system, trade customers won't adopt it, and the 25% target and the business case will fail. A project manager who manages only outputs is setting the sponsor up for disappointment.`,
                  quality: "poor",
                },
                {
                  text: "The system is ready, but adoption is at risk. Recommend launching on time while reallocating a small budget to proper store-staff training and a trade-customer onboarding plan in the first month.",
                  feedback: `Best answer. You give the sponsor an honest view that connects the project to its benefit. Launching on time keeps momentum, and a targeted investment in adoption protects the business case. Framing it in terms of the 25% target makes it a business decision, not a project-team complaint.`,
                  quality: "best",
                },
                {
                  text: "Recommend delaying go-live by two months to run full classroom training in every store.",
                  feedback: `You correctly see the adoption risk, but a two-month delay forfeits benefits and may be more than is needed. There are faster ways to support adoption, such as store champions or on-site coaching in the first weeks. Consider proportionate options before recommending a delay.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "mpfr-value-chain",
              prompt: "Think of a project you are part of or have recently seen. Write its main output, the capability it creates, the outcome it should drive and the measurable benefit. Which link in the chain is weakest?",
            },
            {
              type: "takeaways",
              items: [
                "Projects are investments; they exist to create measurable business benefits, not just deliverables.",
                "Outputs lead to capabilities, which drive outcomes, which produce benefits. Any weak link puts the return at risk.",
                "Know the business case numbers so you can translate delays and scope changes into rand.",
                "Adoption by users and customers is often the biggest risk to benefits, and it is frequently under-planned.",
              ],
            },
          ],
        },
        {
          id: "defining-success-and-scope",
          title: "Defining success and scope: the project charter",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `Many projects fail before they start, because the sponsor, the team and the stakeholders each carry a different picture of what the project is for and what it includes. The **project charter** is a short document, often two pages, that makes that picture explicit and gets it signed off.

A charter isn't bureaucracy. It is the reference point you will return to every time someone asks "can we just add...?" or "why isn't it doing X?". Without one, the project's scope will be decided by whoever argues loudest.`,
            },
            {
              type: "table",
              caption: "Contents of a practical project charter",
              headers: ["Section", "What it answers", "Example (warehouse relocation)"],
              rows: [
                ["Purpose and benefits", "Why are we doing this, and what is it worth?", "Consolidate two Johannesburg warehouses into one, saving R3.1m a year in rent and transport"],
                ["Objectives", "What specific, measurable results define success?", "Move all stock by 30 June with no more than two days of reduced dispatch capacity"],
                ["Scope in", "What is included?", "Stock, racking, scanners, staff transfer, WMS reconfiguration"],
                ["Scope out", "What is explicitly excluded?", "New WMS software, fleet changes, head-office moves"],
                ["Key deliverables", "What will the project hand over?", "Operational warehouse, updated procedures, decommissioned old sites"],
                ["Budget and timeline", "What resources and dates are approved?", "R5.2m including 10% contingency; 1 February to 31 July"],
                ["Roles", "Who sponsors, who manages, who decides?", "Sponsor: COO. PM: logistics manager. Steering group: COO, CFO, HR"],
                ["Assumptions and constraints", "What are we relying on, and what limits us?", "Lease signed by 15 Feb; no moves during the December peak"],
              ],
            },
            {
              type: "text",
              md: `### Write objectives that can be tested

A good project objective is **specific**, **measurable** and **time-bound**, and it is linked to a benefit. "Improve the onboarding experience" can't be tested. "Reduce the time from contract signature to first invoice for new business clients from 21 to 10 working days by 31 October" can be.

Distinguish between **project objectives** (things the project directly controls, such as delivering the new process by October) and **benefit targets** (things the business will measure afterwards, such as a R1.2 million increase in early-year revenue). Both belong in the charter, but they have different owners. The project manager owns the objectives; the sponsor and business owner usually own the benefits.

### Prioritise scope with MoSCoW

Not all requirements are equal. The **MoSCoW** method sorts them into four groups: **Must have** (the project fails without it), **Should have** (important but there is a workaround), **Could have** (nice if time and money allow) and **Won't have this time** (explicitly deferred). Agreeing these categories early gives you room to manoeuvre when time or money runs short.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "The 'won't have' list is your friend",
              md: `Stakeholders often fear that anything not included now is gone forever. A visible "won't have this time" list reassures them their idea has been heard and parked deliberately, which makes them much more willing to accept a tight scope. It also gives you a ready-made backlog for phase two.`,
            },
            {
              type: "scenario",
              title: "Charter disagreement",
              situation: `You are drafting the charter for a new customer-feedback system at Lowveld Medical Supplies. The sales director wants it to include a full loyalty-points module. The customer service manager says that would delay launch by four months and add R600,000, and that the original business problem was slow complaint resolution. The sponsor, the COO, has asked you to "make it work for everyone".`,
              question: "How do you resolve the scope question?",
              options: [
                {
                  text: "Include the loyalty module to keep the sales director on board, and look for savings elsewhere in the plan.",
                  feedback: `This avoids conflict now but stores up trouble. Adding a four-month, R600,000 module to a project meant to fix complaint resolution delays the core benefit and dilutes focus. 'Savings elsewhere' rarely materialise on that scale.`,
                  quality: "poor",
                },
                {
                  text: "Take both views to the COO with the cost, delay and benefit of each, recommending loyalty as a 'won't have this time' item for a possible phase two.",
                  feedback: `Best answer. Scope decisions with significant cost and benefit implications belong to the sponsor, not the project manager. By setting out the trade-off clearly and recommending a phased approach, you protect the original benefit while keeping the sales director's idea alive. The decision will stick better because the COO made it.`,
                  quality: "best",
                },
                {
                  text: "Exclude the loyalty module yourself, since it's clearly outside the original problem.",
                  feedback: `Your reasoning is sound, but deciding alone on a matter the sponsor asked you to resolve across two senior stakeholders may backfire. The sales director may escalate and reopen the scope later. Your job is to frame the decision well and recommend, then let the sponsor decide.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A project charter aligns sponsor, team and stakeholders on purpose, objectives, scope, budget, timeline and roles.",
                "State what is out of scope as clearly as what is in scope.",
                "Separate project objectives (owned by the PM) from benefit targets (owned by the business).",
                "Use MoSCoW to prioritise requirements, and keep a visible 'won't have this time' list.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "mpfr-m1-q1",
          prompt: "A new HR system goes live on time and on budget, but managers keep using spreadsheets and the expected R900,000 in admin savings doesn't appear. Which link in the project value chain failed?",
          options: [
            "Outputs: the system wasn't built properly",
            "Outcomes: the system wasn't adopted, so behaviour and performance didn't change",
            "Budget: the project should have spent more",
            "Scope: too many features were included",
          ],
          correctIndex: 1,
          explanation: "The output (the system) was delivered, but the outcome (managers using it instead of spreadsheets) didn't happen, so the benefit never materialised. Adoption needs to be planned and managed as part of the project.",
        },
        {
          id: "mpfr-m1-q2",
          prompt: "A project costs R3 million and delivers net benefits of R750,000 a year. If go-live slips by four months, approximately how much benefit is lost?",
          options: ["R75,000", "R187,500", "R250,000", "R750,000"],
          correctIndex: 2,
          explanation: "R750,000 a year is about R62,500 a month. Four months × R62,500 = R250,000. Translating delays into lost benefit helps sponsors judge whether spending extra to stay on schedule is worthwhile.",
        },
        {
          id: "mpfr-m1-q3",
          prompt: "Which is the best-written project objective?",
          options: [
            "Improve the customer experience in our branches",
            "Deliver a world-class onboarding process",
            "Make the finance team more efficient",
            "Reduce average loan approval time from 8 to 3 working days for applications under R500,000 by 30 September",
          ],
          correctIndex: 3,
          explanation: "It is specific (loan approval time for a defined segment), measurable (8 to 3 days) and time-bound (30 September). The others can't be tested, so nobody can say whether the project succeeded.",
        },
        {
          id: "mpfr-m1-q4",
          prompt: "Under MoSCoW, how should you classify a feature that stakeholders want but that is explicitly deferred to a later phase?",
          options: ["Won't have this time", "Could have", "Should have", "Must have"],
          correctIndex: 0,
          explanation: "'Won't have this time' records items that have been deliberately deferred. Making them visible reassures stakeholders and prevents the item from creeping back into scope unannounced.",
        },
      ],
    },
    // ───────────────────────── MODULE 2 ─────────────────────────
    {
      id: "planning-time-and-work",
      title: "Planning the Work and the Schedule",
      summary:
        "A plan you can trust starts with a clear breakdown of the work. This module covers building a work breakdown structure, estimating realistically with three-point estimates, finding the critical path, and making deliberate trade-offs with the project triangle.",
      lessons: [
        {
          id: "work-breakdown-structure",
          title: "The work breakdown structure",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `You can't estimate, schedule or cost a project you haven't broken down. The **work breakdown structure (WBS)** divides the total scope into smaller and smaller pieces of work until each piece is small enough to estimate confidently, assign to one owner and track.

A WBS is organised around **deliverables**, not activities. You start with the final deliverable at the top, split it into major components, then split each component into work packages. Activities (the tasks needed to produce each work package) come afterwards, when you build the schedule.

The **100% rule** is the WBS equivalent of MECE: the children of every element must add up to exactly 100% of that element's scope, no more and no less. If work isn't in the WBS, it isn't in the project, and it won't be budgeted or scheduled.`,
            },
            {
              type: "text",
              md: `### Worked example: launching a new branch

Kopano Financial Services is opening a new branch in Rustenburg. A simplified WBS might look like this:

1. **Premises**
   - 1.1 Lease and legal
   - 1.2 Fit-out and furniture
   - 1.3 Security and alarm installation
2. **People**
   - 2.1 Recruitment of branch manager and four consultants
   - 2.2 Induction and product training
3. **Technology**
   - 3.1 Network and connectivity (with backup power)
   - 3.2 Workstations and systems access
4. **Market launch**
   - 4.1 Local marketing campaign
   - 4.2 Opening event
5. **Project management**
   - 5.1 Planning, reporting and steering meetings
   - 5.2 Handover to operations

Notice item 5. Project management itself takes time and costs money and should appear in the WBS. So should handover, testing and training, the deliverables most often forgotten.`,
            },
            {
              type: "framework",
              title: "Building a WBS that works",
              steps: [
                { name: "Start from the charter", description: "Use the scope-in list and key deliverables as your top level. Anything not traceable to the charter is a scope question." },
                { name: "Decompose by deliverable", description: "Break each deliverable into components, then into work packages. Use nouns ('trained staff') rather than verbs ('train staff') at this stage." },
                { name: "Stop at the right level", description: "A work package should be estimable, ownable by one person and typically between a few days and a few weeks of work. Going smaller creates admin; staying larger hides risk." },
                { name: "Apply the 100% rule", description: "Check that each level adds up to its parent. Ask the team 'what work is missing?' and explicitly look for testing, training, handover, approvals and project management." },
                { name: "Assign an owner to each package", description: "One named person, not a team, should be accountable for each work package." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "The invisible work",
              md: `In post-project reviews, the same items show up as unplanned work again and again: data migration and clean-up, user acceptance testing, regulatory approvals, stakeholder communication, training materials and support after go-live. Together, these can add 20% to 40% to a project's effort. Build them into the WBS from the start.`,
            },
            {
              type: "scenario",
              title: "The missing work package",
              situation: `You are reviewing a WBS prepared by Johan, a capable systems analyst, for a new payroll system at a 600-employee manufacturer in Pietermaritzburg. It covers software configuration, integration with the time-and-attendance system and report design. The budget is R1.4 million and the sponsor wants go-live before the new tax year. You notice there's nothing for data migration, parallel payroll runs or training payroll clerks.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Approve the WBS; Johan is the expert and those items will be handled as they come up.",
                  feedback: `Items 'handled as they come up' are unbudgeted and unscheduled, so they will cause overruns. In a payroll project, skipping parallel runs is also a serious risk: errors in employees' pay damage trust and may breach legal obligations. Expertise in configuration doesn't guarantee a complete view of the project.`,
                  quality: "poor",
                },
                {
                  text: "Sit with Johan, walk through the 100% rule together and add data migration, parallel runs, training and post-go-live support, then re-estimate the budget and timeline.",
                  feedback: `Best answer. Working through it together respects Johan's expertise while closing the gaps. Parallel payroll runs are essential risk control for a system that pays 600 people. Re-estimating now gives the sponsor an honest view before commitments are made, which is far better than a surprise overrun near the tax year deadline.`,
                  quality: "best",
                },
                {
                  text: "Add a 30% contingency to the budget to cover anything that's been missed.",
                  feedback: `Contingency is meant for uncertainty in known work, not for work you already know is missing. You can see the gaps, so plan them explicitly. A blanket buffer also hides the real cost of these items from the sponsor and makes the plan harder to manage.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The WBS breaks total scope into deliverable-based work packages you can estimate, assign and track.",
                "Apply the 100% rule: if work isn't in the WBS, it won't be budgeted or scheduled.",
                "Include the 'invisible work': testing, data migration, training, approvals, handover and project management.",
                "Every work package should have one named owner.",
              ],
            },
          ],
        },
        {
          id: "estimating-and-scheduling",
          title: "Estimating and finding the critical path",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `Estimates are where optimism does the most damage. People tend to estimate the time a task takes when everything goes well, forgetting interruptions, waiting for approvals and the occasional mistake. This tendency is so common it has a name: the **planning fallacy**.

A simple defence is the **three-point estimate**. For each work package, ask for three numbers: the **optimistic** duration (O), the **most likely** (M) and the **pessimistic** (P). A commonly used weighted average is:

**Estimate = (O + 4M + P) ÷ 6**

For example, configuring a new reporting module: O = 4 days, M = 6 days, P = 14 days. Estimate = (4 + 24 + 14) ÷ 6 = **7 days**. The pessimistic case pulls the estimate above the most-likely figure, which reflects the fact that tasks overrun more often, and by more, than they finish early.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Ask the people who will do the work",
              md: `Estimates from the people who will do the work are more accurate and more committed than estimates imposed from above. Ask them for all three points, and ask what would cause the pessimistic case. Those answers are your first list of risks.`,
            },
            {
              type: "text",
              md: `### Dependencies and the critical path

Once you know durations, you need to know the order. Some tasks can only start when others finish (you can't train staff on a system that isn't configured). These **dependencies** link tasks into paths through the project.

The **critical path** is the longest path through the project from start to finish. It determines the shortest possible project duration. Any delay to a task on the critical path delays the whole project. Tasks not on the critical path have **float** (also called slack): they can slip by a certain amount without affecting the end date.`,
            },
            {
              type: "table",
              caption: "Worked example: Rustenburg branch opening (simplified)",
              headers: ["Task", "Duration (weeks)", "Depends on"],
              rows: [
                ["A. Sign lease", "2", "-"],
                ["B. Fit-out premises", "8", "A"],
                ["C. Recruit staff", "6", "A"],
                ["D. Train staff", "3", "C"],
                ["E. Install IT", "2", "B"],
                ["F. Open branch", "1", "D, E"],
              ],
            },
            {
              type: "text",
              md: `There are two paths to opening:

- **A → B → E → F**: 2 + 8 + 2 + 1 = **13 weeks**
- **A → C → D → F**: 2 + 6 + 3 + 1 = **12 weeks**

The critical path is A-B-E-F at 13 weeks. Recruitment and training have **1 week of float**: they can slip by a week without delaying opening. But if the fit-out slips by two weeks, opening slips by two weeks. That tells the project manager where to focus attention: on the fit-out contractor, not on recruitment.

Note that critical paths can change. If recruitment slips by three weeks, path A-C-D-F becomes 15 weeks and is now the critical one.`,
            },
            {
              type: "scenario",
              title: "Where to spend the money",
              situation: `Using the Rustenburg plan above, the regional director wants the branch open one week earlier to catch a local mining payday. Two options are on the table: pay a recruitment agency R45,000 to cut recruitment from six weeks to four, or pay the fit-out contractor R60,000 to add a second crew and cut fit-out from eight weeks to seven.`,
              question: "Which option should you recommend?",
              options: [
                {
                  text: "The recruitment agency, because it's cheaper and saves two weeks instead of one.",
                  feedback: `Recruitment isn't on the critical path. Cutting it by two weeks makes path A-C-D-F 10 weeks, but the project is still governed by A-B-E-F at 13 weeks. You would spend R45,000 and open no earlier. Speeding up non-critical tasks doesn't shorten the project.`,
                  quality: "poor",
                },
                {
                  text: "The fit-out crew, because fit-out is on the critical path; this cuts the project to 12 weeks, matching the other path.",
                  feedback: `Correct. Fit-out is on the critical path, so cutting it by a week brings A-B-E-F down to 12 weeks. Both paths are now 12 weeks long, so the project has no float left anywhere, which means any slip on either path will delay opening. Mention that risk to the director when you recommend it.`,
                  quality: "best",
                },
                {
                  text: "Both, to be safe.",
                  feedback: `Doing both costs R105,000 but still only achieves 12 weeks, because the critical path can only be shortened by one week through fit-out. The recruitment spend buys float on the other path, which may have some risk value, but it doesn't make the branch open sooner. Only spend it if you judge recruitment to be a real risk.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Counter the planning fallacy with three-point estimates: (O + 4M + P) ÷ 6.",
                "Get estimates from the people doing the work and treat their pessimistic reasons as risks.",
                "The critical path is the longest path and sets the project's duration; tasks off it have float.",
                "Spending to speed up non-critical tasks doesn't shorten the project.",
              ],
            },
          ],
        },
        {
          id: "the-project-triangle",
          title: "The project triangle: making trade-offs deliberately",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Every project is constrained by three related factors: **scope** (what you deliver), **time** (when) and **cost** (how much). These form the **project triangle**, sometimes called the triple constraint. Quality is often shown in the middle, because it suffers when one corner is squeezed without adjusting the others.

The core insight is simple: **you can't change one corner without affecting at least one other**. If the sponsor wants the same scope in less time, it will usually cost more (extra people, overtime, a faster supplier). If the budget is cut, either scope shrinks or the timeline stretches. If none of the corners can move and the pressure continues, the unspoken result is lower quality, and quality problems usually surface after go-live, when they are most expensive.`,
            },
            {
              type: "framework",
              title: "Making a trade-off decision",
              steps: [
                { name: "Identify the fixed constraint", description: "Ask the sponsor which corner matters most. A regulatory deadline fixes time; a hard budget cap fixes cost; a safety requirement fixes scope and quality." },
                { name: "Lay out the options", description: "For each flexible corner, describe what it would take: 'To hold the date, we either drop the reporting module or add R250,000 for a contractor.'" },
                { name: "Translate into business impact", description: "Use the business case: what does a month's delay cost in lost benefit? What does dropping a feature do to adoption or revenue?" },
                { name: "Let the sponsor decide, then record it", description: "Trade-offs of this size are business decisions. Document the choice and the reasoning in the change log so nobody revisits it later without good cause." },
              ],
            },
            {
              type: "table",
              caption: "Trade-off options for a delayed loyalty app launch",
              headers: ["Option", "Scope", "Time", "Cost", "Business impact"],
              rows: [
                ["A. Launch on date with fewer features", "Drop personalised offers", "On time", "No change", "Earlier revenue, but weaker engagement in first quarter"],
                ["B. Add developers", "Full", "On time", "+R380,000", "Full launch; extra cost and onboarding risk for new developers"],
                ["C. Delay six weeks", "Full", "+6 weeks", "+R90,000 team cost", "Misses the festive season, losing an estimated R1.1m of incremental sales"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Adding people late can make it later",
              md: `Adding people to a late project often slows it down at first. New team members need onboarding, existing members spend time explaining, and communication overhead grows with team size. Extra people help most when the work can be cleanly divided and the newcomers are already familiar with it. Don't assume more hands means faster delivery.`,
            },
            {
              type: "scenario",
              title: "The silent squeeze",
              situation: `You are three weeks from launching a new e-commerce site for Fynbos Botanicals, a Stellenbosch skincare brand. The developer tells you privately that to hit the date, she will have to skip most of the planned load testing. The marketing team has already booked a R200,000 influencer campaign for launch day. Your sponsor, the managing director, has said, "The date is not negotiable."`,
              question: "What do you do?",
              options: [
                {
                  text: "Accept the developer's approach quietly. The MD has been clear, and testing can happen after launch.",
                  feedback: `This is the silent quality squeeze. If the site crashes under launch-day traffic driven by a R200,000 campaign, the brand loses the sales, the campaign spend and customer trust in one go. The MD said the date was fixed, but she hasn't been told the cost of holding it.`,
                  quality: "poor",
                },
                {
                  text: "Tell the MD that holding the date means skipping load testing, explain the risk of a crash on campaign day, and offer options: reduce scope, add a testing contractor, or shift the campaign by a week.",
                  feedback: `Best answer. 'Not negotiable' is often said before the full trade-off is visible. Your job is to make the hidden quality cut visible, explain the business risk in terms the MD cares about (lost sales and wasted campaign spend), and offer workable alternatives. She can then make an informed decision.`,
                  quality: "best",
                },
                {
                  text: "Ask the developer to work weekends to fit in the load testing.",
                  feedback: `This might work for a short burst and shows commitment to quality, but it puts the cost on one person, increases the risk of errors from fatigue and doesn't address the underlying trade-off. The sponsor should be aware of the pressure and have the chance to choose a better option.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "mpfr-triangle",
              prompt: "On your current or most recent project, which corner of the triangle is truly fixed? Has anyone said so explicitly? Where is quality being squeezed without anyone deciding it?",
            },
            {
              type: "takeaways",
              items: [
                "Scope, time and cost are linked; changing one affects at least one other.",
                "If no corner is allowed to move, quality silently absorbs the pressure, and the cost shows up later.",
                "Identify the fixed constraint with the sponsor, lay out options and translate them into business impact.",
                "Adding people late doesn't automatically speed a project up.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "mpfr-m2-q1",
          prompt: "A task has an optimistic estimate of 3 days, a most-likely estimate of 5 days and a pessimistic estimate of 13 days. What is the three-point estimate?",
          options: ["5 days", "7 days", "6 days", "8 days"],
          correctIndex: 2,
          explanation: "(3 + 4 × 5 + 13) ÷ 6 = (3 + 20 + 13) ÷ 6 = 36 ÷ 6 = 6 days. The long pessimistic tail pulls the estimate above the most-likely figure.",
        },
        {
          id: "mpfr-m2-q2",
          prompt: "Path 1 is 14 weeks long and Path 2 is 11 weeks long. A task on Path 2 slips by 2 weeks. What happens to the project end date?",
          options: [
            "It slips by 2 weeks",
            "It slips by 1 week",
            "It moves 2 weeks earlier",
            "It doesn't change; Path 2 had 3 weeks of float",
          ],
          correctIndex: 3,
          explanation: "Path 2 had 14 − 11 = 3 weeks of float. A 2-week slip uses up two weeks of that float, so the project still finishes at 14 weeks. A slip of more than 3 weeks would start to delay the end date.",
        },
        {
          id: "mpfr-m2-q3",
          prompt: "Which of the following best reflects the 100% rule for a work breakdown structure?",
          options: [
            "The child elements under each item must together represent all of that item's scope, with nothing extra",
            "Every task must be 100% complete before the next one starts",
            "The project must deliver 100% of requested features",
            "Every team member must be 100% allocated to the project",
          ],
          correctIndex: 0,
          explanation: "The 100% rule ensures the WBS captures all the work and nothing outside scope. Work missing from the WBS will be missing from the budget and schedule.",
        },
        {
          id: "mpfr-m2-q4",
          prompt: "A sponsor insists the go-live date and full scope are fixed and refuses any extra budget. What is the most likely result if nothing else changes?",
          options: [
            "The team will find efficiencies and deliver as planned",
            "Quality will be squeezed, for example through reduced testing, with problems appearing after go-live",
            "The project will automatically be cancelled",
            "The scope will expand to fill the time available",
          ],
          correctIndex: 1,
          explanation: "When scope, time and cost are all fixed under pressure, quality becomes the hidden variable. The project manager's job is to make that trade-off visible so the sponsor can decide deliberately.",
        },
      ],
    },
    // ───────────────────────── MODULE 3 ─────────────────────────
    {
      id: "budgets-and-cost-control",
      title: "Budgets and Cost Control",
      summary:
        "Money is how the business measures a project. This module shows you how to build a credible budget with appropriate contingency, track spending with variance analysis, and use earned value to see early whether the project is on track.",
      lessons: [
        {
          id: "building-a-project-budget",
          title: "Building a project budget",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A project budget is built from the bottom up: you estimate the cost of each work package in the WBS, then add them together. This is more accurate than top-down guesses ("projects like this usually cost about R2 million") and it gives you a baseline to track against.

Costs typically fall into a few categories:

- **Internal labour**: staff time, often costed at a loaded hourly rate that includes benefits.
- **External labour**: contractors, consultants and agencies.
- **Materials and equipment**: hardware, furniture, stock, tools.
- **Software and licences**: often with ongoing costs that continue after the project.
- **Other**: travel, venue hire, training, legal fees, permits.

Then you add **contingency** for uncertainty, and you agree with finance how and when the money will be spent, because cash flow matters as much as the total.`,
            },
            {
              type: "table",
              caption: "Kopano Financial Services: Rustenburg branch budget",
              headers: ["WBS item", "Basis of estimate", "Cost (R)"],
              rows: [
                ["1.1 Lease and legal", "Attorney quote + deposit", "85,000"],
                ["1.2 Fit-out and furniture", "Contractor quote, 180 m² at R3,200/m²", "576,000"],
                ["1.3 Security and alarm", "Supplier quote", "64,000"],
                ["2.1 Recruitment", "Agency fee 15% of R1.6m annual salaries", "240,000"],
                ["2.2 Induction and training", "5 staff × 3 weeks, trainer + travel", "72,000"],
                ["3.1 Network and backup power", "Quote incl. inverter and battery", "118,000"],
                ["3.2 Workstations and access", "6 × R14,500", "87,000"],
                ["4.1 + 4.2 Marketing and opening", "Local radio, print, event", "95,000"],
                ["5 Project management", "PM 30% time for 4 months, loaded rate", "108,000"],
                ["Subtotal", "", "1,445,000"],
                ["Contingency (10%)", "Based on risk assessment", "144,500"],
                ["Total budget", "", "1,589,500"],
              ],
            },
            {
              type: "text",
              md: `### Contingency versus management reserve

**Contingency** covers *known unknowns*: risks you have identified, such as the fit-out quote rising if the landlord's electrical board needs upgrading. It is usually sized based on the project's risk profile, often 5% to 15% for familiar projects and more for novel ones. The project manager typically controls it within agreed limits.

**Management reserve** covers *unknown unknowns*: things nobody could foresee. It is usually held by the sponsor or finance, outside the project budget, and released only with their approval.

Two rules keep contingency honest. First, **link it to risks**: you should be able to explain what it is for. Second, **track its use**: report how much contingency has been drawn and why, so that the sponsor can see whether the project is consuming its buffer too early.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Hidden contingency",
              md: `Some project managers pad every estimate quietly instead of showing contingency openly. It feels safe, but it backfires. Padded tasks tend to expand to fill the time and money available, the sponsor loses trust when they discover it, and you lose the ability to see where risk actually sits. Keep estimates honest and contingency visible.`,
            },
            {
              type: "scenario",
              title: "The budget cut",
              situation: `The Kopano CFO reviews your R1.59 million budget and says: "Remove the contingency. If something goes wrong, come back to me. Projects always spend their contingency, so it's just waste." The fit-out contractor has already flagged a possible R70,000 electrical upgrade, and the agency fee depends on whether candidates can be found locally.`,
              question: "How do you respond?",
              options: [
                {
                  text: "Accept the cut; the CFO has authority, and you can come back later if needed.",
                  feedback: `You can accept the CFO's decision, but you shouldn't do so without making the risk visible. Without contingency, every small overrun becomes an escalation, which slows decisions and erodes confidence in the project. At minimum, the CFO should understand what the contingency was covering.`,
                  quality: "ok",
                },
                {
                  text: "Show the CFO the specific risks the contingency covers, with probability and impact, and propose holding it as a ring-fenced line that is only drawn with documented reasons and reported monthly.",
                  feedback: `Best answer. The CFO's concern, that contingency gets spent regardless, is legitimate. Linking it to specific risks (the R70,000 electrical upgrade, recruitment uncertainty) and offering tight controls addresses that concern directly. You are showing that contingency is risk management, not padding.`,
                  quality: "best",
                },
                {
                  text: "Quietly add 10% to the fit-out and recruitment estimates so the total stays the same.",
                  feedback: `This hides contingency inside line items, which is exactly what destroys trust between project managers and finance. If the CFO discovers it, your credibility on this and future projects is damaged. Make the case openly instead.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Build budgets bottom-up from the WBS, recording the basis of each estimate.",
                "Contingency covers identified risks and should be linked to them; management reserve covers the unforeseeable.",
                "Keep contingency visible and track its use; hidden padding erodes trust and control.",
                "Remember ongoing costs, such as licences and support, that continue after the project ends.",
              ],
            },
          ],
        },
        {
          id: "tracking-variance-and-earned-value",
          title: "Tracking variance and earned value",
          minutes: 16,
          blocks: [
            {
              type: "text",
              md: `Once the project starts, you need to know whether it is on track. The simplest approach is **budget variance**: compare what you planned to spend by now with what you have actually spent.

But simple budget variance can mislead. Suppose you planned to spend R800,000 by the end of month four and have spent R700,000. That looks like R100,000 under budget. But what if only half the planned work is done? Then you are actually behind schedule *and* over budget for the work completed. You need a way to compare spending against **progress**, not just against time.`,
            },
            {
              type: "framework",
              title: "Earned value basics",
              intro: "Three numbers and four simple ratios tell you whether a project is on schedule and on budget.",
              steps: [
                { name: "Planned Value (PV)", description: "The budgeted cost of the work you planned to complete by now. 'By month six, we planned to have done R1.2m worth of work.'" },
                { name: "Earned Value (EV)", description: "The budgeted cost of the work you have actually completed. 'We have finished work that was budgeted at R1.0m.'" },
                { name: "Actual Cost (AC)", description: "What you have actually spent to complete that work. 'We have spent R1.15m.'" },
                { name: "Variances", description: "Schedule variance SV = EV − PV. Cost variance CV = EV − AC. Negative means behind schedule or over budget." },
                { name: "Performance indices", description: "Schedule Performance Index SPI = EV ÷ PV. Cost Performance Index CPI = EV ÷ AC. Below 1.0 is unfavourable." },
              ],
            },
            {
              type: "text",
              md: `### Worked example: a 12-month systems project

Mzansi Logistics is implementing a fleet management system with a total budget (Budget at Completion, BAC) of **R2.4 million** over 12 months. At the end of month six:

- PV = R1,200,000 (half the work was planned to be done)
- EV = R1,000,000 (work completed is worth R1.0m of the budget)
- AC = R1,150,000 (actual spend)

Calculations:

- SV = 1,000,000 − 1,200,000 = **−R200,000** (behind schedule)
- CV = 1,000,000 − 1,150,000 = **−R150,000** (over budget for work done)
- SPI = 1.0 ÷ 1.2 = **0.83** (progressing at 83% of the planned rate)
- CPI = 1.0 ÷ 1.15 = **0.87** (getting 87c of value for each R1 spent)

A simple forecast of final cost, assuming current cost performance continues, is the **Estimate at Completion**: EAC = BAC ÷ CPI = 2,400,000 ÷ 0.87 ≈ **R2.76 million**. That is a forecast overrun of about R360,000, visible at the halfway point, when there is still time to act.`,
            },
            {
              type: "table",
              caption: "Reading the indices",
              headers: ["SPI", "CPI", "What it means", "Typical response"],
              rows: [
                ["Above 1.0", "Above 1.0", "Ahead of schedule and under budget", "Check the plan wasn't too conservative; consider releasing contingency"],
                ["Below 1.0", "Above 1.0", "Behind schedule but spending efficiently", "Often a resource shortage; consider adding capacity"],
                ["Above 1.0", "Below 1.0", "Ahead of schedule but overspending", "May be paying for speed; check whether it's needed"],
                ["Below 1.0", "Below 1.0", "Behind and over budget", "Investigate root causes urgently; re-plan and escalate"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Measuring progress honestly",
              md: `Earned value is only as good as your measure of 'work completed'. Avoid asking people for a percentage complete, which is notoriously optimistic (tasks are often '90% done' for weeks). A more reliable approach is the 0/50/100 rule: a work package earns 0% until it starts, 50% when it starts and 100% only when it is finished and accepted.`,
            },
            {
              type: "scenario",
              title: "The reassuring spend report",
              situation: `You sponsor a website rebuild for a tourism company in the Garden Route. The project manager's monthly report says: "Spend to date R420,000 against a planned R480,000. We are R60,000 under budget." You ask for the earned value. The completed work is budgeted at R350,000.`,
              question: "What is the correct interpretation?",
              options: [
                {
                  text: "The project is in good shape, R60,000 under budget.",
                  feedback: `This compares spend against time, not against progress. EV is R350,000 and PV is R480,000, so the project is R130,000 behind schedule. And EV of R350,000 against AC of R420,000 means it is R70,000 over budget for the work completed. The 'under budget' figure is a timing illusion.`,
                  quality: "poor",
                },
                {
                  text: "The project is behind schedule (SPI ≈ 0.73) and over budget for the work done (CPI ≈ 0.83); ask the PM for root causes and a revised forecast.",
                  feedback: `Correct. SPI = 350 ÷ 480 ≈ 0.73 and CPI = 350 ÷ 420 ≈ 0.83. Both are well below 1.0. At this rate, a forecast final cost would be about 20% above budget. The right response is to understand why and agree a recovery plan, not to celebrate the underspend.`,
                  quality: "best",
                },
                {
                  text: "The project is behind schedule, but cost is fine because spend is below plan.",
                  feedback: `You've spotted the schedule problem, which is good. But spending below plan doesn't mean cost is under control. For the work actually completed (R350,000 of value), the project spent R420,000. Cost performance is poor as well.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "mpfr-earned-value",
              prompt: "How is progress measured on projects in your organisation: spend against time, percentage complete, or something more objective? What would you need to calculate earned value for one of your projects?",
            },
            {
              type: "takeaways",
              items: [
                "Simple budget variance compares spend with time and can hide problems.",
                "Earned value compares planned value, earned value and actual cost to show both schedule and cost performance.",
                "SPI and CPI below 1.0 are unfavourable; EAC = BAC ÷ CPI gives an early forecast of final cost.",
                "Measure progress objectively, for example with the 0/50/100 rule, not optimistic percentages.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "mpfr-m3-q1",
          prompt: "A project has PV = R600,000, EV = R540,000 and AC = R450,000. Which statement is correct?",
          options: [
            "Behind schedule and over budget",
            "Ahead of schedule and over budget",
            "On schedule and on budget",
            "Behind schedule but under budget for the work done",
          ],
          correctIndex: 3,
          explanation: "SV = EV − PV = −R60,000 (behind schedule; SPI 0.9). CV = EV − AC = +R90,000 (under budget for work done; CPI 1.2). This pattern often signals a resource shortage: the team is efficient but too small.",
        },
        {
          id: "mpfr-m3-q2",
          prompt: "A project's budget at completion is R5 million and its CPI is 0.8. Assuming current performance continues, what is the estimate at completion?",
          options: ["R4.0 million", "R5.8 million", "R6.25 million", "R5.0 million"],
          correctIndex: 2,
          explanation: "EAC = BAC ÷ CPI = R5m ÷ 0.8 = R6.25 million. A CPI of 0.8 means each rand buys only 80c of planned work, so the total cost rises proportionally.",
        },
        {
          id: "mpfr-m3-q3",
          prompt: "What is the main difference between contingency and management reserve?",
          options: [
            "Contingency covers identified risks and sits in the project budget; management reserve covers unforeseeable events and is held by the sponsor",
            "Contingency is for staff costs; management reserve is for equipment",
            "Contingency is only used in construction; management reserve in IT",
            "There is no difference; the terms are interchangeable",
          ],
          correctIndex: 0,
          explanation: "Contingency is linked to known risks and usually managed by the PM within limits. Management reserve covers unknown unknowns and is released by the sponsor or finance, which keeps control of the biggest buffers at the right level.",
        },
        {
          id: "mpfr-m3-q4",
          prompt: "Why is asking team members for 'percentage complete' a weak way to measure earned value?",
          options: [
            "It is too precise",
            "Estimates tend to be optimistic, so tasks can sit at '90% complete' for long periods",
            "It only works for software projects",
            "It requires expensive tools",
          ],
          correctIndex: 1,
          explanation: "Subjective percentages overstate progress, especially near the end of a task. Objective rules like 0/50/100, or measurable milestones, give earned value a reliable foundation.",
        },
      ],
    },
    // ───────────────────────── MODULE 4 ─────────────────────────
    {
      id: "risks-stakeholders-and-change",
      title: "Risks, Stakeholders and Change Control",
      summary:
        "Projects rarely fail for technical reasons alone. This module covers managing risks and issues with a RAID log, keeping stakeholders informed with honest status reporting, and controlling scope through a disciplined change process.",
      lessons: [
        {
          id: "raid-logs-and-risk",
          title: "RAID logs and managing risk",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `A **RAID log** is a single, living register of four things that can derail a project:

- **Risks**: things that *might* happen and would affect the project. "The landlord may not complete the electrical upgrade before fit-out starts."
- **Assumptions**: things you are treating as true without proof. "Local candidates will be available for consultant roles."
- **Issues**: things that *have* happened and need action now. "The network provider has delayed installation by three weeks."
- **Dependencies**: things the project relies on from outside the team. "Head-office IT must provision user accounts before training."

Keeping all four in one place matters because they move between categories. An assumption that proves false becomes an issue. A risk that materialises becomes an issue. A dependency on another team is itself a risk.`,
            },
            {
              type: "framework",
              title: "Assessing and responding to risk",
              steps: [
                { name: "Describe the risk precisely", description: "Use cause-event-effect: 'Because the supplier is sole-sourced (cause), a delivery delay (event) could push go-live past the tax year deadline (effect).'" },
                { name: "Score probability and impact", description: "Rate each on a 1-5 scale and multiply for a priority score out of 25. Where you can, also estimate the rand impact." },
                { name: "Choose a response", description: "Avoid (change the plan so the risk can't occur), reduce (lower probability or impact), transfer (insurance, contract terms) or accept (with a contingency plan)." },
                { name: "Assign an owner and a trigger", description: "Each significant risk needs a named owner and an early warning sign that tells you it's starting to happen." },
                { name: "Review regularly", description: "Review the top risks at every project meeting. Close risks that have passed and add new ones as the project changes." },
              ],
            },
            {
              type: "table",
              caption: "Extract from a RAID log: warehouse relocation",
              headers: ["Type", "Description", "P", "I", "Score", "Response and owner"],
              rows: [
                ["Risk", "New racking delivery delayed by import shipping backlog, delaying stock move", "3", "5", "15", "Reduce: order 6 weeks early, identify local backup supplier (Procurement lead)"],
                ["Risk", "Key pickers resign rather than travel to new site", "2", "4", "8", "Reduce: early consultation, transport allowance for 6 months (HR manager)"],
                ["Assumption", "Municipal occupancy certificate issued by 1 May", "-", "-", "-", "Validate with municipality monthly; becomes high risk if not confirmed by 1 April (PM)"],
                ["Issue", "WMS vendor consultant unavailable for two weeks in March", "-", "-", "-", "Escalated to vendor account manager; replacement requested by Friday (IT lead)"],
                ["Dependency", "Finance to close old-site lease by 31 July", "-", "-", "-", "Confirmed in steering meeting; date in finance plan (CFO)"],
              ],
            },
            {
              type: "text",
              md: `### Putting a rand value on risk

For the most significant risks, estimate the **expected value**: probability × financial impact. If there is a 30% chance that the racking delay will cost R800,000 in extra rent and overtime, its expected value is R240,000. If a backup supplier arrangement costs R60,000, it is worth paying for. This calculation also helps you size contingency: the sum of expected values of your key risks is a reasonable starting point.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "The log nobody reads",
              md: `A RAID log with 140 entries that is updated once a month is a compliance exercise, not a management tool. Keep it focused: review the top five to ten risks and all open issues at every team meeting, and make sure every entry has an owner and a date. If a risk has no action, ask why it is on the list.`,
            },
            {
              type: "scenario",
              title: "The assumption that wobbled",
              situation: `Your RAID log for a new branch opening includes the assumption: "Fibre connectivity will be installed within four weeks of order." Six weeks before opening, the network provider says installation is "likely" in five to seven weeks, citing a backlog. Without connectivity, the branch can't process transactions.`,
              question: "How should you handle this?",
              options: [
                {
                  text: "Keep monitoring; 'likely' still means it will probably arrive in time.",
                  feedback: `Five to seven weeks against a six-week deadline is roughly a coin toss, and the impact of failure is that the branch can't trade. Waiting turns a manageable risk into an issue with no options left. This is exactly when a RAID log should trigger action.`,
                  quality: "poor",
                },
                {
                  text: "Reclassify the assumption as a high risk, assign an owner, escalate with the provider and arrange a fallback such as LTE routers, and tell the sponsor.",
                  feedback: `Best answer. The assumption has been weakened by new information, so it becomes a scored risk with an owner and response. A fallback like LTE routers costs relatively little compared with a delayed opening. Telling the sponsor early shows control and avoids surprises.`,
                  quality: "best",
                },
                {
                  text: "Move the opening date back by two weeks to be safe.",
                  feedback: `This removes the risk but at the cost of lost benefit and possibly a wasted marketing launch. Before changing the date, explore cheaper responses such as escalation with the provider or temporary connectivity. Delay is one option, not the only one.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A RAID log tracks risks, assumptions, issues and dependencies in one place, because they move between categories.",
                "Describe risks as cause-event-effect, score probability and impact, and assign an owner and trigger.",
                "Use expected value (probability × rand impact) to decide whether a response is worth paying for.",
                "Keep the log short and alive; review top risks and open issues at every team meeting.",
              ],
            },
          ],
        },
        {
          id: "stakeholders-and-status-reporting",
          title: "Stakeholders and honest status reporting",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Stakeholders are the people who are affected by the project, can influence it or both. They include the sponsor, the steering group, end users, other departments, suppliers and sometimes customers. Projects often fail not because the work was wrong but because a key stakeholder wasn't consulted, felt surprised or quietly withdrew support.

A useful first step is a **power-interest grid**. Plot each stakeholder by how much **power** they have over the project and how much **interest** they have in it:

- **High power, high interest**: manage closely. Involve them in key decisions.
- **High power, low interest**: keep satisfied. Brief concisely and avoid surprising them.
- **Low power, high interest**: keep informed. They are often the users who will make or break adoption.
- **Low power, low interest**: monitor with minimal effort.`,
            },
            {
              type: "text",
              md: `### Status reporting that people trust

Most organisations use **RAG status** (red, amber, green) to summarise project health. It is a useful shorthand, but it is widely abused. Projects report green for months and then turn red overnight, a pattern sometimes called the **watermelon project**: green on the outside, red on the inside.

This happens because people fear that reporting amber or red will be seen as failure. But a project manager who reports amber early, with a recovery plan, is giving the sponsor the most valuable thing they can: time to act.

Define your RAG criteria in advance, ideally in the charter:

- **Green**: on track against schedule, budget and scope; risks under control.
- **Amber**: at risk; a deviation exists or is likely, but the team has a credible recovery plan within its authority.
- **Red**: off track; recovery requires a decision or support from the sponsor or steering group.`,
            },
            {
              type: "table",
              caption: "A one-page status report",
              headers: ["Section", "What to include"],
              rows: [
                ["Overall RAG and headline", "One sentence: 'Amber. Fit-out is 1 week behind due to an electrical upgrade; recovery plan below.'"],
                ["Progress", "Milestones achieved since last report and next milestones with dates"],
                ["Schedule and cost", "SPI, CPI or plan-versus-actual; forecast end date and cost"],
                ["Top risks and issues", "The three to five that matter most, with owners and actions"],
                ["Decisions needed", "Specific, with options and a recommendation and a date by which you need an answer"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "No surprises",
              md: `The single most important rule in stakeholder management is that senior stakeholders should never learn bad news about your project from someone else, or in a meeting in front of their peers. Call them first, briefly, before the report goes out. Most sponsors forgive problems. Few forgive surprises.`,
            },
            {
              type: "scenario",
              title: "The colour of the report",
              situation: `You are managing an ERP upgrade for a mid-sized manufacturer in Ekurhuleni. Testing has found serious defects in the stock module. The vendor says fixes will take three weeks, which would push go-live past the agreed 1 March date. Your manager suggests: "Report amber, not red. The steering committee meets next week and we don't want to panic them. We might still catch up."`,
              question: "How do you report status?",
              options: [
                {
                  text: "Report amber as suggested, and keep working on catching up.",
                  feedback: `Recovering three weeks without a decision from the steering committee is unlikely, so this is red under most sensible definitions. Reporting amber delays the moment when the steering committee can act (for example, approving extra vendor resources or re-sequencing the go-live). If the date then slips, trust in your reporting is damaged.`,
                  quality: "poor",
                },
                {
                  text: "Report red, with a clear headline, the cause, options (extra vendor resource, phased go-live, or a new date) and your recommendation, and brief the sponsor before the meeting.",
                  feedback: `Best answer. Red is accurate because recovery requires steering committee decisions. By pairing it with options and a recommendation, you turn bad news into a decision. Briefing the sponsor beforehand honours the 'no surprises' rule and usually makes the meeting constructive rather than tense.`,
                  quality: "best",
                },
                {
                  text: "Report amber but add a detailed note about the defects so the committee can draw its own conclusions.",
                  feedback: `This is more honest than a plain amber, but it sends a mixed signal. Busy committee members read the colour first; many won't read the detail. If the facts say red, report red. Clarity is a form of respect.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Map stakeholders on a power-interest grid and tailor how closely you engage each group.",
                "Define RAG criteria in advance: red means recovery needs a sponsor-level decision.",
                "Report bad news early, with options and a recommendation; avoid the 'watermelon project'.",
                "Never let senior stakeholders be surprised. Brief them before the report goes out.",
              ],
            },
          ],
        },
        {
          id: "managing-change-requests",
          title: "Managing change requests and scope creep",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `**Scope creep** is the gradual expansion of a project through small, unapproved additions. Each one seems reasonable: an extra report, one more integration, a "quick" change to the layout. Together, they can add months and hundreds of thousands of rand to a project, usually without anyone deciding that the extra value was worth the extra cost.

Change itself isn't the enemy. Requirements legitimately change as the business learns. The problem is **uncontrolled** change. A good change control process doesn't say no to change; it makes sure every change is assessed and decided deliberately.`,
            },
            {
              type: "framework",
              title: "A lightweight change control process",
              steps: [
                { name: "Log the request", description: "Record every request in writing: what, who asked and why. Even small ones. Verbal 'quick favours' are where creep begins." },
                { name: "Assess the impact", description: "Estimate the effect on scope, time, cost, quality and risk, and on the business case. Include knock-on effects on other work." },
                { name: "Decide at the right level", description: "Agree thresholds in the charter. For example, the PM approves changes under R20,000 and three days; the sponsor approves larger ones; the steering group approves anything that affects go-live or exceeds contingency." },
                { name: "Update the baseline", description: "If approved, update the plan, budget and RAID log. Tell the team and affected stakeholders." },
                { name: "Track cumulatively", description: "Report the total effect of approved changes over time. Ten small changes can add up to one large one." },
              ],
            },
            {
              type: "text",
              md: `### Worked example: the cumulative effect

On a CRM rollout for Summit Property Group, the PM approved six small changes over three months, each under the R20,000 threshold: two extra dashboards, a field for referral source, an integration with the email tool, a revised lead-scoring rule and an additional user role. Individually they cost R8,000 to R19,000. Together they cost **R86,000 and 11 days**, which pushed the project past its contingency and its go-live date.

None of the changes was unreasonable. But nobody had stepped back to ask whether, together, they were worth an 11-day delay. A cumulative change summary in each status report would have triggered that conversation after the third or fourth change.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Swap, don't stack",
              md: `When a stakeholder requests a new feature late in the project, ask: "What would you like to swap it for?" Offering to exchange it for a lower-priority 'should have' or 'could have' item keeps the triangle in balance and turns the conversation into a priority discussion rather than a yes/no negotiation.`,
            },
            {
              type: "scenario",
              title: "The favour from the director",
              situation: `Four weeks before launch of a new staff intranet at a Cape Town engineering consultancy, the operations director stops you in the corridor: "Can your team add a room-booking feature? It's simple, and everyone wants it." Your developer estimates eight days. The project has five days of float left and R25,000 of contingency.`,
              question: "What is your best response?",
              options: [
                {
                  text: "Agree; the director is senior, and it's a popular feature.",
                  feedback: `Eight days of work against five days of float means the launch will slip by at least three days, and you haven't checked whether the sponsor would accept that. Agreeing informally also bypasses change control, which invites the next request.`,
                  quality: "poor",
                },
                {
                  text: "Thank the director, log the request, and come back within two days with the impact and options: add it after launch, swap it for a lower-priority feature, or accept a delay.",
                  feedback: `Best answer. You respond positively and quickly, which maintains the relationship, while routing the request through the change process. Offering post-launch delivery or a swap gives the director a realistic path to getting the feature without derailing the launch.`,
                  quality: "best",
                },
                {
                  text: "Explain that scope is frozen and no new features can be considered before launch.",
                  feedback: `Protecting the launch is right, but a flat refusal to a senior stakeholder can damage goodwill and may prompt them to go over your head. Change control is about deciding deliberately, not refusing automatically. Offering options achieves the same protection with a better relationship.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "mpfr-change-control",
              prompt: "Think about the last few 'small' changes on a project you know. Roughly what did they add up to in time and money? Who decided they were worth it?",
            },
            {
              type: "takeaways",
              items: [
                "Scope creep is uncontrolled change; change control makes every change a deliberate decision.",
                "Log every request, assess its impact and decide at the level set out in the charter.",
                "Report the cumulative effect of approved changes; many small changes can equal one large one.",
                "Offer swaps and phasing so stakeholders can get what they need without breaking the triangle.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "mpfr-m4-q1",
          prompt: "A risk has a 25% chance of occurring and would cost R600,000 if it did. A mitigation costing R100,000 would eliminate it. Based on expected value, is the mitigation worth it?",
          options: [
            "No, because the risk is unlikely to occur",
            "No, because R100,000 is a significant cost",
            "Only if the sponsor is risk-averse",
            "Yes, because the expected value of the risk (R150,000) exceeds the mitigation cost",
          ],
          correctIndex: 3,
          explanation: "Expected value = 25% × R600,000 = R150,000. Spending R100,000 to remove an expected loss of R150,000 is good value. Risk appetite may also matter, but the numbers support the mitigation.",
        },
        {
          id: "mpfr-m4-q2",
          prompt: "An item in your RAID log reads: 'The client will provide test data by 10 March.' On 8 March the client says it will be late. What should happen to the item?",
          options: [
            "It should be deleted, as it is no longer accurate",
            "The assumption has failed, so it becomes an issue requiring action and an owner",
            "It should stay as an assumption until the date passes",
            "It should be moved to the dependencies section with no other change",
          ],
          correctIndex: 1,
          explanation: "When an assumption proves false, it becomes an issue: something that has happened and needs action now. Keeping risks, assumptions, issues and dependencies in one log makes these transitions visible.",
        },
        {
          id: "mpfr-m4-q3",
          prompt: "Using typical RAG definitions, a project is two weeks late and the team can recover the time within its own authority by re-sequencing work. What status is appropriate?",
          options: ["Green", "Red", "Amber", "No status until the delay is resolved"],
          correctIndex: 2,
          explanation: "Amber signals a deviation with a credible recovery plan within the team's authority. Red is for situations where recovery needs a decision or support from the sponsor or steering group.",
        },
        {
          id: "mpfr-m4-q4",
          prompt: "Five change requests have each been approved below the PM's R15,000 threshold, totalling R68,000 and nine days of delay. What is the most important action?",
          options: [
            "Report the cumulative impact to the sponsor and agree whether further changes need higher-level approval",
            "Continue approving changes as each is within the threshold",
            "Reject all future change requests",
            "Reduce testing to recover the nine days",
          ],
          correctIndex: 0,
          explanation: "Thresholds apply to individual changes, but their cumulative effect can be large. Reporting it lets the sponsor decide whether the combined value justifies the cost and delay, and whether tighter control is needed.",
        },
      ],
    },
    // ───────────────────────── MODULE 5 ─────────────────────────
    {
      id: "delivering-and-realising-benefits",
      title: "Delivering and Realising Benefits",
      summary:
        "The final module covers leading the project team through delivery with clear roles and accountability, handling slippage, and closing the project properly: handover, lessons learned and tracking whether the promised benefits actually arrive.",
      lessons: [
        {
          id: "leading-the-team-through-delivery",
          title: "Leading the team through delivery",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Most people who manage projects don't have formal authority over the team. Team members report to their own line managers, have day jobs and juggle several priorities. Your influence comes from clarity, credibility and a delivery rhythm that makes progress visible.

Three things matter most: **clear roles**, a **steady cadence** of planning and review, and **early handling of slippage** before small delays compound.`,
            },
            {
              type: "framework",
              title: "RACI: clarifying roles",
              intro: "For each key deliverable or decision, assign each person one of four roles.",
              steps: [
                { name: "Responsible", description: "Does the work. There may be several people responsible for a task." },
                { name: "Accountable", description: "Owns the outcome and signs off. There must be exactly one accountable person per deliverable." },
                { name: "Consulted", description: "Provides input before the work is done or the decision made. Two-way communication." },
                { name: "Informed", description: "Kept up to date on progress or decisions. One-way communication." },
              ],
            },
            {
              type: "table",
              caption: "RACI extract: payroll system implementation",
              headers: ["Deliverable", "Payroll manager", "Systems analyst", "HR director", "Finance director", "Vendor"],
              rows: [
                ["System configuration", "C", "A", "I", "I", "R"],
                ["Data migration and validation", "A", "R", "I", "C", "R"],
                ["Parallel payroll runs", "A/R", "R", "I", "C", "C"],
                ["Go-live decision", "C", "C", "C", "A", "I"],
              ],
            },
            {
              type: "text",
              md: `### A delivery rhythm

A simple, predictable cadence keeps everyone aligned:

- **Weekly team check-in** (30 minutes): what was finished, what's next, what's blocking. Review the top risks and open issues.
- **Fortnightly or monthly sponsor update**: the one-page status report, decisions needed.
- **Monthly or milestone steering meeting**: for larger projects, review status, approve major changes and confirm go/no-go decisions.

### Handling slippage early

When a work package starts to slip, act while the delay is small. Ask the owner: *What's causing it? What do you need? What is your new realistic date?* Then check the effect on the critical path. A three-day slip on a task with ten days of float is a note in the log. A three-day slip on the critical path is a conversation with the sponsor.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Two accountable people means none",
              md: `If two people are both 'accountable' for data migration, each will assume the other is checking the details. When something goes wrong, each will believe the other was responsible. Exactly one A per deliverable is the most important rule in RACI.`,
            },
            {
              type: "scenario",
              title: "The overcommitted specialist",
              situation: `You are managing a store systems upgrade for Ubuntu Pharmacies. Naledi, the only database specialist, is critical to three work packages on the critical path. She also supports the live systems in her day job. Two of her tasks have slipped by a week, and she tells you she is constantly pulled into production incidents by her line manager, the IT operations manager.`,
              question: "What is your best course of action?",
              options: [
                {
                  text: "Ask Naledi to work longer hours until the project tasks are back on track.",
                  feedback: `This puts the burden on Naledi without solving the competing-priorities problem. She will still be interrupted, fatigue will increase the risk of errors on critical database work, and the slippage will likely continue.`,
                  quality: "poor",
                },
                {
                  text: "Meet the IT operations manager with Naledi, show the critical-path impact in rand, and agree protected project time or a backup for production incidents, escalating to the sponsor if you can't agree.",
                  feedback: `Best answer. The root cause is a resource conflict between two managers, which only they can resolve. Showing the cost of delay makes it a business conversation, and protected time or a backup person addresses the cause. Escalating if needed is appropriate because the critical path is at stake.`,
                  quality: "best",
                },
                {
                  text: "Hire a contract database specialist to take over Naledi's project tasks.",
                  feedback: `A contractor could help, but onboarding takes time and Naledi's knowledge of the live systems may be hard to replace. It may be part of the solution, but try to resolve the priority conflict first, and consider a contractor to backfill her production work rather than her project work.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Use RACI to clarify roles; there must be exactly one accountable person per deliverable.",
                "A predictable cadence of team check-ins, sponsor updates and steering meetings keeps delivery visible.",
                "Handle slippage early and judge its significance by its effect on the critical path.",
                "Resource conflicts between managers need to be resolved by those managers, with the cost of delay made visible.",
              ],
            },
          ],
        },
        {
          id: "closing-and-benefits-realisation",
          title: "Closing well and realising benefits",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `Many projects don't end; they fade. The team drifts to other work, loose ends linger for months, the budget stays open and nobody checks whether the promised benefits arrived. A deliberate close protects the investment and captures learning for the next project.

A good close has four parts: **handover** to the people who will run what you built, **administrative closure** (contracts, budget and documents), a **lessons-learned review** and a **benefits realisation plan** that continues after the project team has gone.`,
            },
            {
              type: "framework",
              title: "Project close checklist",
              steps: [
                { name: "Handover to operations", description: "Confirm that the business owner accepts the deliverables. Hand over documentation, support arrangements, training materials and open issues, with named owners." },
                { name: "Administrative closure", description: "Close supplier contracts, confirm final costs, release unused contingency and close project cost codes so no further charges accrue." },
                { name: "Lessons learned", description: "Hold a review with the team and key stakeholders: what worked, what didn't, what would we do differently? Record specific, actionable lessons, not generalities." },
                { name: "Benefits handover", description: "Agree who will measure each benefit, how and when. Schedule post-implementation reviews at, say, three, six and twelve months." },
                { name: "Recognise the team", description: "Thank people specifically, including their line managers. It costs nothing and makes them keen to work on your next project." },
              ],
            },
            {
              type: "text",
              md: `### Worked example: a benefits review

Twelve months after the Amandla Retail self-checkout rollout from Module 1, the finance team runs a post-implementation review against the business case:

| Measure | Business case | Actual | Variance |
|---|---|---|---|
| Capital cost | R4.4m | R4.7m | R0.3m over |
| Annual till-labour saving | R1.6m | R1.2m | R0.4m short |
| Annual maintenance | R0.3m | R0.35m | R0.05m over |
| Net annual benefit | R1.3m | R0.85m | R0.45m short |
| Simple payback | 3.4 years | 5.5 years | 2.1 years longer |

Digging deeper, the review finds the labour saving fell short because stores kept extra staff near the self-checkouts to help customers and deter theft. That insight leads to two actions: a targeted customer-education campaign at the six stores with the lowest usage, and a revised staffing model. It also improves the next business case, which will now include realistic assumptions about assisted self-checkout.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Lessons learned versus lessons applied",
              md: `Most organisations record lessons learned. Few apply them. Make lessons specific ("Order racking eight weeks before installation, not four") and feed them into templates, checklists and estimating guides that the next project will actually use. A lesson that only lives in a closed project folder hasn't been learned.`,
            },
            {
              type: "scenario",
              title: "The tempting early close",
              situation: `The new Mzansi Logistics fleet management system has been live for two weeks. The team is exhausted and three members are wanted urgently on a new project. Drivers are still raising about 40 support queries a day, two reports don't yet match the old system, and the benefit target (a 12% reduction in fuel costs) hasn't been measured yet. The sponsor asks if you can close the project this week.`,
              question: "What is your recommendation?",
              options: [
                {
                  text: "Close it this week; the system is live and the team is needed elsewhere.",
                  feedback: `Closing now leaves operations with a high volume of support queries, unresolved reporting problems and no one accountable for the fuel saving. These loose ends often undermine adoption, and with it the benefit. The project would be closed on paper but not finished.`,
                  quality: "poor",
                },
                {
                  text: "Agree a short, defined stabilisation period with clear exit criteria (support queries below a threshold, reports reconciled), release some team members now, and hand benefit measurement to a named business owner.",
                  feedback: `Best answer. This balances the business's need for people with the need to finish properly. Clear exit criteria prevent the project from dragging on indefinitely, releasing part of the team helps the new project, and a named owner for the fuel-saving measure keeps the benefit in view after you leave.`,
                  quality: "best",
                },
                {
                  text: "Keep the full team on until the 12% fuel saving has been confirmed.",
                  feedback: `Confirming benefits matters, but fuel savings may take months to show reliably, and the project team isn't needed for that. Holding everyone for that long wastes scarce people. Benefits are usually tracked by the business owner after the project closes.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "mpfr-benefits-review",
              prompt: "For a project you were involved in that has finished, was anyone accountable for checking the benefits afterwards? If you ran a review today, what do you think it would find?",
            },
            {
              type: "takeaways",
              items: [
                "Close projects deliberately: handover, administrative closure, lessons learned and benefits handover.",
                "Use stabilisation periods with clear exit criteria rather than closing too early or dragging on.",
                "Track benefits after the project with a named business owner and scheduled post-implementation reviews.",
                "Turn specific lessons into templates and checklists so the next project actually applies them.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "mpfr-m5-q1",
          prompt: "In a RACI chart, two managers are both marked 'A' for user acceptance testing. What is the main risk?",
          options: [
            "Too many people will be informed",
            "Testing will take twice as long",
            "Each may assume the other owns the outcome, so nobody does",
            "The vendor will be confused about who to bill",
          ],
          correctIndex: 2,
          explanation: "There must be exactly one accountable person per deliverable. Shared accountability usually means diluted accountability, and gaps open up between the two people.",
        },
        {
          id: "mpfr-m5-q2",
          prompt: "A task slips by four days. It has six days of float. What is the most appropriate response?",
          options: [
            "Note it in the log, check the cause and monitor; the end date isn't affected yet",
            "Immediately escalate to the steering group",
            "Re-baseline the whole schedule",
            "Add another team member to the task",
          ],
          correctIndex: 0,
          explanation: "With six days of float, a four-day slip doesn't affect the end date, though it uses up most of the buffer. Understand the cause and monitor closely; escalation is for slippage that affects the critical path or needs sponsor decisions.",
        },
        {
          id: "mpfr-m5-q3",
          prompt: "A business case projected net annual benefits of R2 million on a R6 million investment. The post-implementation review finds actual net benefits of R1.5 million a year. What is the new simple payback period?",
          options: ["3 years", "4 years", "4.5 years", "2 years"],
          correctIndex: 1,
          explanation: "R6 million ÷ R1.5 million a year = 4 years, against the 3 years in the business case. Reviews like this reveal whether investments deliver and improve the assumptions in future business cases.",
        },
        {
          id: "mpfr-m5-q4",
          prompt: "Which lessons-learned entry is most useful for future projects?",
          options: [
            "Communication could have been better",
            "We should plan more carefully next time",
            "The team worked hard and should be proud",
            "Book the vendor's data-migration consultant at contract signature; on this project the six-week lead time delayed testing by three weeks",
          ],
          correctIndex: 3,
          explanation: "Specific, actionable lessons with a cause and effect can be built into checklists and templates. Vague lessons can't be applied, so they are rarely remembered.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "mpfr-final-q1",
        prompt: "A R2.4 million training programme is delivered on time to all 800 staff. Six months later, error rates, the reason for the programme, are unchanged. What should the post-implementation review focus on first?",
        options: [
          "Whether the training budget was spent correctly",
          "Why the capability delivered didn't change behaviour on the job, for example lack of reinforcement, tools or incentives",
          "Whether the training could have been delivered more cheaply",
          "Whether all 800 staff attended",
        ],
        correctIndex: 1,
        explanation: "The output was delivered but the outcome didn't follow. The review should examine the links between capability and behaviour, which is where the benefit was lost.",
      },
      {
        id: "mpfr-final-q2",
        prompt: "Path A is 20 weeks, Path B is 17 weeks, Path C is 15 weeks. You can spend R80,000 to cut 3 weeks from a task on Path B. How much earlier will the project finish?",
        options: ["3 weeks", "0 weeks", "2 weeks", "1 week"],
        correctIndex: 1,
        explanation: "Path A at 20 weeks is the critical path. Shortening Path B doesn't change the end date at all. The R80,000 would buy float on Path B, not an earlier finish.",
      },
      {
        id: "mpfr-final-q3",
        prompt: "A project's BAC is R3 million. At month five, PV = R1.5 million, EV = R1.2 million and AC = R1.6 million. What is the CPI, and what does it suggest?",
        options: [
          "1.33; the project is under budget",
          "0.80; the project is behind schedule",
          "0.75; the project is getting 75c of value per rand and is forecast to cost about R4 million",
          "1.25; the project is ahead of schedule",
        ],
        correctIndex: 2,
        explanation: "CPI = EV ÷ AC = 1.2 ÷ 1.6 = 0.75. EAC = BAC ÷ CPI = R3m ÷ 0.75 = R4 million, a forecast overrun of R1 million. (SPI = 1.2 ÷ 1.5 = 0.80, so it's also behind schedule.)",
      },
      {
        id: "mpfr-final-q4",
        prompt: "A regulator's deadline for a compliance system cannot move, and budget is capped. Late in the project, the team is falling behind. What is the most appropriate lever?",
        options: [
          "Reduce scope to the features the regulation requires, deferring 'should' and 'could' items",
          "Request a deadline extension from the regulator",
          "Reduce testing to save time",
          "Add the remaining features after the deadline without telling the sponsor",
        ],
        correctIndex: 0,
        explanation: "When time and cost are fixed, scope is the corner that must flex. MoSCoW prioritisation lets you protect the 'must haves' that the regulation requires. Cutting testing squeezes quality, which is especially dangerous for compliance.",
      },
      {
        id: "mpfr-final-q5",
        prompt: "A task's estimates are: optimistic 10 days, most likely 12 days, pessimistic 26 days. What is the three-point estimate?",
        options: ["12 days", "16 days", "14 days", "18 days"],
        correctIndex: 2,
        explanation: "(10 + 4 × 12 + 26) ÷ 6 = (10 + 48 + 26) ÷ 6 = 84 ÷ 6 = 14 days. The long pessimistic tail adds two days to the most-likely figure.",
      },
      {
        id: "mpfr-final-q6",
        prompt: "The CFO wants to remove a 10% contingency from a R2 million project budget. Which argument is most likely to persuade them to keep it?",
        options: [
          "All projects need contingency as standard practice",
          "The project manager needs flexibility",
          "Contingency improves team morale",
          "It is linked to three identified risks with a combined expected value of about R190,000, and drawdowns will be documented and reported monthly",
        ],
        correctIndex: 3,
        explanation: "Linking contingency to quantified risks, and offering transparency on its use, addresses a finance leader's legitimate concern that contingency is padding. 'Standard practice' arguments rarely persuade sceptical CFOs.",
      },
      {
        id: "mpfr-final-q7",
        prompt: "Which RAID entry is written most usefully?",
        options: [
          "Risk: supplier problems",
          "Risk: because our only cable supplier is in a flood-prone area, a delivery failure could delay installation by four weeks, costing R350,000 in penalties",
          "Issue: things are behind",
          "Risk: the project might fail",
        ],
        correctIndex: 1,
        explanation: "A cause-event-effect description with a rand impact makes the risk specific enough to score, own and respond to. Vague entries can't be managed.",
      },
      {
        id: "mpfr-final-q8",
        prompt: "Your project is three weeks late, and recovering requires the sponsor to approve R150,000 for extra contractors. Your manager suggests reporting amber to 'avoid alarm'. What is correct?",
        options: [
          "Amber, because there is a recovery plan",
          "Green, until the sponsor decides",
          "Red, because recovery requires a sponsor-level decision; present options and a recommendation",
          "No status until the contractor cost is confirmed",
        ],
        correctIndex: 2,
        explanation: "Under standard definitions, red means recovery needs a decision or support from above. Reporting red with options gives the sponsor time to act; under-reporting creates a 'watermelon project' and damages trust.",
      },
      {
        id: "mpfr-final-q9",
        prompt: "A senior stakeholder asks for a new feature two weeks before launch. It would take six days; the project has two days of float. What is the best first response?",
        options: [
          "Log the request and offer options: deliver it after launch, swap it for a lower-priority item, or accept a four-day delay with sponsor approval",
          "Agree, since the stakeholder is senior",
          "Refuse, since scope is frozen",
          "Ask the team to work weekends to fit it in",
        ],
        correctIndex: 0,
        explanation: "Change control is about deliberate decisions. Offering options keeps the relationship positive and the triangle balanced, and routes any delay decision to the sponsor.",
      },
      {
        id: "mpfr-final-q10",
        prompt: "A project to cut call-centre costs is expected to save R900,000 a year from go-live. A two-month delay can be avoided by spending R120,000 on extra testers. On benefit alone, is it worth it?",
        options: [
          "No, because R120,000 is unbudgeted",
          "No, because delays don't affect benefits",
          "Only if the testers are internal staff",
          "Yes; two months of benefit is about R150,000, more than the R120,000 cost",
        ],
        correctIndex: 3,
        explanation: "R900,000 ÷ 12 = R75,000 a month, so two months is about R150,000 of lost benefit. Spending R120,000 to avoid it is worthwhile, assuming the extra testers genuinely prevent the delay.",
      },
      {
        id: "mpfr-final-q11",
        prompt: "Two weeks after go-live, support queries remain high and the team is needed elsewhere. What is the best approach to closure?",
        options: [
          "Close immediately and pass all issues to operations",
          "Keep the full team until all benefits are proven",
          "Agree a stabilisation period with clear exit criteria, release some people now and assign a business owner for benefits",
          "Leave the project open indefinitely until queries stop",
        ],
        correctIndex: 2,
        explanation: "A defined stabilisation period with exit criteria balances finishing properly with releasing people. A named business owner tracks benefits after the project team has gone.",
      },
      {
        id: "mpfr-final-q12",
        prompt: "In which situation is adding people to a late project most likely to help?",
        options: [
          "When the remaining work can be cleanly divided and the new people already know the system and domain",
          "When the project is very late and the work is highly interdependent",
          "When the team is already large and communication is difficult",
          "When the newcomers need several weeks of onboarding",
        ],
        correctIndex: 0,
        explanation: "Extra people help when they can be productive quickly on separable work. Otherwise onboarding time and communication overhead can slow the project further.",
      },
    ],
  },
};

export default course;
