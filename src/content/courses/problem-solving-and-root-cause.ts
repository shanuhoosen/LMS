import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "problem-solving-and-root-cause",
  description: `Most organisations are not short of solutions. They are short of correctly defined problems. Teams launch training programmes, buy software and restructure departments to fix issues they never properly diagnosed, and then wonder why the same complaints come back six months later. The cost is real: wasted budget, tired people and a quiet loss of credibility for whoever championed the fix.

**Problem Solving & Root-Cause Thinking** gives you a structured, repeatable way to move from "something is wrong" to "here is what we will do, and why it will work". You will learn to separate symptoms from causes, write a problem statement that a sceptical executive will accept, break messy issues into clean MECE issue trees, and run 5 Whys and fishbone analyses that reach real causes instead of convenient scapegoats. Then you will test those causes with data, weigh solutions against each other and design countermeasures that stop the problem recurring.

Every lesson is built around realistic workplace cases, from a Durban logistics depot with rising late deliveries to a Cape Town software firm losing trial customers. Interactive scenarios put you in the analyst's chair and show you the business consequences of each choice. You will finish with a toolkit you can use on Monday morning, and the judgement to know which tool fits which problem.`,
  outcomes: [
    "Distinguish symptoms from underlying problems and write a precise, measurable problem statement",
    "Break a complex business problem into a MECE issue tree and prioritise which branches to investigate",
    "Run a disciplined 5 Whys and fishbone analysis that reaches process-level root causes rather than blame",
    "Test candidate causes with data using Pareto analysis and is/is-not comparisons",
    "Evaluate alternative solutions with a weighted decision matrix and a clear view of cost and risk",
    "Design pilots and countermeasures that prevent recurrence and present a recommendation leaders can act on",
  ],
  audience: [
    "Team leaders and supervisors who are tired of fixing the same problems repeatedly",
    "Analysts, project and operations staff who are asked to 'look into' issues and recommend action",
    "Professionals moving into roles where they must justify recommendations to senior management",
    "Anyone who wants a structured, evidence-based alternative to firefighting",
  ],
  modules: [
    // ───────────────────────── MODULE 1 ─────────────────────────
    {
      id: "define-the-problem",
      title: "Define the Problem Before You Solve It",
      summary:
        "Most failed solutions trace back to a poorly defined problem. This module teaches you to separate symptoms from problems, write a problem statement that quantifies the gap, and scope the problem so the effort matches the value at stake.",
      lessons: [
        {
          id: "symptoms-versus-problems",
          title: "Symptoms versus problems",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `When something goes wrong at work, the first thing anyone notices is a **symptom**: a complaint, a missed target, a red number on a dashboard. Symptoms are real and often urgent, but they are not the problem itself. A symptom tells you *that* something is wrong. A problem statement tells you *what* is wrong, *where*, *how much* and *since when*.

Consider "Customers are complaining about our call centre." That is a symptom. It could be caused by long wait times, unhelpful agents, a confusing phone menu, a billing error that has triggered a surge of calls, or all four. If the team jumps straight to "we need more agents", they may spend R1.2 million a year on headcount when the real issue is a billing system bug that generates 3,000 unnecessary calls a week.

The discipline of good problem solving is to **pause between noticing and fixing**. That pause feels uncomfortable, especially when a senior manager wants action today. But a day spent defining the problem often saves months spent solving the wrong one.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "The solution disguised as a problem",
              md: `Watch for problem statements that already contain a solution. "We don't have a CRM system" is not a problem; it is a solution looking for a problem. The underlying problem might be "Sales reps lose track of 20% of qualified leads within two weeks of first contact." Once framed that way, a CRM is one option, but so are a shared pipeline spreadsheet, a weekly lead review or a change in how leads are allocated.`,
            },
            {
              type: "text",
              md: `### Three tests for "is this the real problem?"

1. **The so-what test.** Ask "so what?" about the issue. If the answer is a business consequence (lost revenue, higher cost, risk, customer churn), you are close to the real problem. If the answer is "so we need X", you have a solution in disguise.
2. **The measurement test.** Can you put a number on it? "Morale is low" fails. "Voluntary resignations in the warehouse rose from 8% to 19% annualised over two quarters" passes.
3. **The ownership test.** Could two reasonable people read the statement and agree on what success looks like? If not, it is still too vague.`,
            },
            {
              type: "scenario",
              title: "The overtime spike at Mthembu Logistics",
              situation: `You are an operations analyst at Mthembu Logistics, a regional distribution company in Durban. The depot manager, Sizwe, calls you in: "Overtime costs are up 40% this quarter. Head office wants a plan by Friday. I think we need to hire three more pickers." You have quick access to timesheets, order volumes and the shift roster. Order volumes are up 6% over the same period.`,
              question: "What is your best first move?",
              options: [
                {
                  text: "Draft a business case for three new pickers, since overtime is clearly a capacity issue and head office wants a plan quickly.",
                  feedback: `This accepts Sizwe's solution before testing the problem. A 6% rise in volume does not obviously explain a 40% rise in overtime, so something else is probably going on. If you hire and the real cause is, say, a scheduling gap or a slow new scanner system, you add permanent fixed cost and the overtime may not fall.`,
                  quality: "poor",
                },
                {
                  text: "Reframe the problem first: compare overtime hours by shift, day and activity against volume, then agree a precise problem statement with Sizwe before proposing anything.",
                  feedback: `Strong choice. The mismatch between a 6% volume rise and a 40% overtime rise is the most important clue you have. Breaking overtime down by shift, day and task will quickly show whether it is spread evenly (suggesting capacity) or concentrated (suggesting a specific cause, such as a late inbound truck or a shift handover gap). You can still meet Friday's deadline with a sharper, more defensible plan.`,
                  quality: "best",
                },
                {
                  text: "Ask head office for an extension to Friday's deadline so you can do a full month-long study of depot productivity.",
                  feedback: `The instinct to investigate is right, but a month-long study is out of proportion to the decision and will frustrate both Sizwe and head office. You have the data to form a strong view within a day or two. Good problem solvers match analysis effort to the value and urgency of the decision.`,
                  quality: "ok",
                },
                {
                  text: "Recommend an immediate overtime freeze to bring costs under control while the team works out what happened.",
                  feedback: `This treats the symptom aggressively without understanding it. If the overtime is covering real work, a freeze could mean missed deliveries and penalties from key customers, which may cost far more than the overtime. Containment actions are sometimes needed, but they should be chosen with the likely consequences in view.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Containment versus cure",
              md: `Sometimes you must stop the bleeding before you diagnose. A food manufacturer that finds contamination must quarantine stock today. That is **containment**: a temporary action that limits damage. It is not the **cure**. Label containment actions clearly so nobody mistakes them for the solution and stops investigating.`,
            },
            {
              type: "reflection",
              key: "psrc-symptom-example",
              prompt: "Think of a recurring issue in your team. Write down how people usually describe it. Is that description a symptom, a problem, or a solution in disguise? Rewrite it so it passes the so-what and measurement tests.",
            },
            {
              type: "takeaways",
              items: [
                "A symptom tells you something is wrong; a problem statement tells you what, where, how much and since when.",
                "Be suspicious of problem statements that already contain a solution, such as 'we need more staff' or 'we need new software'.",
                "Use the so-what, measurement and ownership tests to check you have the real problem.",
                "Containment actions limit damage but are not cures; label them clearly and keep investigating.",
              ],
            },
          ],
        },
        {
          id: "writing-the-problem-statement",
          title: "Writing a problem statement that holds up",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A strong problem statement is the single most valuable page in any problem-solving effort. It aligns the team, focuses the analysis and gives decision-makers a clear picture of what is at stake. It is also surprisingly hard to write well, because it forces you to commit to specifics.

A useful structure captures five elements: **what** is happening, **where** and **for whom**, **how big** the gap is between current and expected performance, **since when**, and **what it costs** the business. Notice what is missing: any mention of cause or solution. Those come later.`,
            },
            {
              type: "framework",
              title: "The Gap Statement",
              intro: "Use these five elements to turn a vague complaint into a problem the whole team can work on.",
              steps: [
                { name: "What", description: "Describe the observable issue in neutral, factual language. 'Orders are dispatched late', not 'the warehouse team is slow'." },
                { name: "Where and who", description: "Locate it: which product, region, channel, customer segment or process step. Precision here halves the search space for causes." },
                { name: "Gap", description: "State current performance against the standard or target: 'On-time dispatch is 81% against a 95% target.'" },
                { name: "When", description: "Say when it started or how it has trended. 'Since the February system upgrade' or 'declining steadily over three quarters' point to very different causes." },
                { name: "Impact", description: "Quantify the business consequence in rand, customers, risk or time. This tells leaders how much effort the problem deserves." },
              ],
            },
            {
              type: "table",
              caption: "From weak to strong problem statements",
              headers: ["Weak version", "Strong version"],
              rows: [
                ["Our website is not working well.", "Online checkout conversion fell from 3.1% to 2.2% for mobile users since the 14 March redesign, costing an estimated R340,000 in monthly revenue."],
                ["Staff turnover is a problem.", "Annualised turnover among first-year call centre agents in our Johannesburg site is 48% versus 22% in Cape Town; each replacement costs about R38,000 to recruit and train."],
                ["Suppliers are unreliable.", "Three of our five packaging suppliers delivered late on more than 15% of orders in Q2, causing 11 line stoppages and R620,000 in lost production."],
              ],
            },
            {
              type: "text",
              md: `### Worked example: quantifying impact

Lerato manages a chain of 14 pharmacies in Gauteng. Her complaint is "We keep running out of stock." She pulls the numbers. Over the past 90 days, stores recorded 1,260 out-of-stock events on chronic medication. Sampling shows about 30% of those customers went elsewhere, and the average chronic script is worth R420 a month, with customers typically staying for about 18 months.

- Lost customers: 1,260 × 30% = **378**
- Value of each customer over their lifetime: R420 × 18 = **R7,560**
- Revenue at risk: 378 × R7,560 ≈ **R2.86 million**

Her problem statement now reads: *"Over the last 90 days, our 14 Gauteng stores recorded 1,260 chronic-medication stock-outs, driving an estimated 378 customers to competitors and putting about R2.9 million of future revenue at risk."* That sentence gets a meeting with the regional director. "We keep running out of stock" does not.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Don't smuggle blame into the statement",
              md: `"Branch managers are not ordering properly" names a culprit before you have evidence. It also makes branch managers defensive, which shuts down the very people who know most about the problem. Describe the outcome, not the suspected offender.`,
            },
            {
              type: "scenario",
              title: "Choosing the right statement",
              situation: `At Karoo Craft Breweries, sales of the flagship lager in the Western Cape fell 12% year on year, while the national market for craft lager grew 4%. The marketing manager wants to frame the problem for the executive committee.`,
              question: "Which problem statement is most useful?",
              options: [
                {
                  text: "\"Our marketing in the Western Cape has become ineffective and needs a refresh.\"",
                  feedback: `This assumes the cause is marketing and the solution is a refresh. The decline could equally be distribution, pricing, a competitor launch or a quality issue. Framing it this way narrows the analysis too early and invites a costly campaign that may not address the cause.`,
                  quality: "poor",
                },
                {
                  text: "\"Flagship lager volume in the Western Cape fell 12% year on year against 4% market growth, a 16-point share swing worth about R4.5 million in annual revenue.\"",
                  feedback: `This is the strongest statement. It is specific about product and region, compares performance against the market (which removes 'the whole market is down' as an excuse), and quantifies the impact. It says nothing about cause, leaving the team free to investigate properly.`,
                  quality: "best",
                },
                {
                  text: "\"Western Cape sales of our flagship lager are down 12%, and we need to understand why.\"",
                  feedback: `Accurate and neutral, which is good. But it misses the market comparison, which is the most telling fact, and it does not quantify the business impact. Without impact, the executive committee cannot judge how much attention this deserves compared with other issues.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A strong problem statement covers what, where and who, the gap, when it started and the business impact.",
                "Keep causes and solutions out of the statement; they come later and should be tested.",
                "Quantifying impact in rand tells decision-makers how much effort and budget the problem deserves.",
                "Comparing against a benchmark (target, other sites, the market) often reveals the most important clue.",
              ],
            },
          ],
        },
        {
          id: "scoping-the-problem",
          title: "Scoping: how big a hammer?",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Once you have a problem statement, you must decide how much effort it deserves. Over-analysing a small problem is as wasteful as under-analysing a large one. Scoping is where problem solving meets business acumen: you weigh the value at stake, the urgency and the reversibility of the decision.

A simple rule of thumb: **the effort you invest in diagnosis should be proportionate to the cost of getting the answer wrong.** A R50,000 decision that can be reversed next month needs a quick, reasonable analysis. A R5 million decision that locks you into a three-year contract deserves weeks of rigorous work.`,
            },
            {
              type: "table",
              caption: "Matching analysis effort to the problem",
              headers: ["Problem profile", "Typical approach", "Time box"],
              rows: [
                ["Low value, easily reversed", "Quick conversation, best judgement, try a fix and watch", "Hours"],
                ["Moderate value, recurring", "Problem statement, 5 Whys, simple data check", "A few days"],
                ["High value or hard to reverse", "Full issue tree, data analysis, fishbone, pilot before rollout", "Weeks"],
                ["Safety, legal or reputational risk", "Immediate containment, then rigorous root-cause analysis", "Contain now, analyse fully"],
              ],
            },
            {
              type: "text",
              md: `### Set boundaries explicitly

Good scoping also defines what is **in** and **out** of scope. If you are investigating late deliveries in the Northern Cape, say whether you are including supplier delays or only your own fleet. If you are investigating customer churn, say whether you include customers who downgrade or only those who cancel. Unstated boundaries are the main cause of scope creep and of stakeholders feeling their concern was ignored.

Write down three things before you start: the **question** you are answering, the **decision** your answer will inform, and the **deadline** by which that decision must be made. If you cannot name the decision, ask whether the analysis is needed at all.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "The one-page charter",
              md: `For anything beyond a quick fix, write a one-page charter: problem statement, scope in and out, the decision to be made, the decision-maker, key stakeholders, deadline and the team. Share it with the sponsor and get explicit agreement. Ten minutes of alignment now prevents a week of rework later.`,
            },
            {
              type: "scenario",
              title: "The printer complaint",
              situation: `You lead a team of 12 at an insurance broker in Sandton. Three people have complained this week that the shared printer jams. Separately, your regional manager has asked you to investigate why policy renewals in your region dropped from 88% to 79% last quarter, worth about R1.8 million in commission. You have limited time this week.`,
              question: "How should you allocate your problem-solving effort?",
              options: [
                {
                  text: "Spend the first day sorting out the printer because it affects the whole team daily, then turn to renewals.",
                  feedback: `The printer is irritating but low value and easily handled with a service call. Spending a full day on it while a R1.8 million problem waits is a poor allocation. Visible, noisy problems often crowd out quieter, more valuable ones.`,
                  quality: "poor",
                },
                {
                  text: "Log a service call for the printer in five minutes, then charter the renewals investigation and spend most of the week on it.",
                  feedback: `Exactly right. The printer gets a proportionate response: a quick fix with no analysis. The renewals drop is high value and recurring, so it deserves a proper charter, problem statement and data work. This is what scoping is for.`,
                  quality: "best",
                },
                {
                  text: "Treat both with the same structured approach so the team sees you take every problem seriously.",
                  feedback: `Consistency sounds fair, but applying the same rigour to a printer jam and a R1.8 million revenue decline wastes time and signals poor judgement about priorities. Taking problems seriously means matching effort to value.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "psrc-scope-charter",
              prompt: "Pick one problem currently on your plate. Write the question, the decision it informs, the decision-maker and the deadline. Then decide: hours, days or weeks of analysis?",
            },
            {
              type: "takeaways",
              items: [
                "Match diagnosis effort to the cost of getting the answer wrong and how easily the decision can be reversed.",
                "Define what is in and out of scope explicitly to prevent scope creep and misaligned expectations.",
                "Before starting, name the question, the decision it informs and the deadline.",
                "A one-page charter agreed with the sponsor prevents rework and disappointment.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "psrc-m1-q1",
          prompt: "A manager says: \"The problem is that we don't have a proper onboarding programme.\" What is the main weakness of this statement?",
          options: [
            "It is too long to be useful",
            "It contains a solution rather than describing the underlying problem",
            "It fails to name the person responsible",
            "It focuses on people rather than processes",
          ],
          correctIndex: 1,
          explanation: "\"We don't have X\" frames the solution, not the problem. The real problem might be high early turnover or slow ramp-up of new hires. Defining that outcome first opens up a wider range of possible fixes, of which an onboarding programme is only one.",
        },
        {
          id: "psrc-m1-q2",
          prompt: "Which element is most important to add to this statement? \"Return rates on our winter jacket range rose to 14% this season.\"",
          options: [
            "A suggested cause, such as poor sizing",
            "The name of the buyer who chose the range",
            "A comparison to the normal return rate and the rand impact",
            "A recommended solution",
          ],
          correctIndex: 2,
          explanation: "Without a benchmark (say, a usual 6% return rate) and an impact figure, decision-makers cannot judge how serious the gap is. Causes and solutions should stay out of a problem statement until they have been tested.",
        },
        {
          id: "psrc-m1-q3",
          prompt: "A pharmacy group loses 200 customers a quarter to stock-outs. Each customer spends R350 a month and typically stays 20 months. What revenue is at risk each quarter?",
          options: ["R70,000", "R1.4 million", "R700,000", "R14 million"],
          correctIndex: 1,
          explanation: "Lifetime value per customer is R350 × 20 = R7,000. Multiply by 200 lost customers: R1.4 million. Quantifying impact like this turns a vague operational complaint into a business priority.",
        },
        {
          id: "psrc-m1-q4",
          prompt: "Which situation most justifies weeks of rigorous root-cause analysis before acting?",
          options: [
            "A team member regularly arrives ten minutes late",
            "A meeting room booking system double-books once a month",
            "A coffee machine on the third floor keeps breaking",
            "A decision on whether to sign a five-year, R6 million outsourcing contract to fix service failures",
          ],
          correctIndex: 3,
          explanation: "Analysis effort should be proportionate to the value at stake and how hard the decision is to reverse. A five-year, R6 million contract is both high value and difficult to undo, so it warrants thorough diagnosis.",
        },
      ],
    },
    // ───────────────────────── MODULE 2 ─────────────────────────
    {
      id: "structure-the-problem",
      title: "Structure the Problem",
      summary:
        "Complex problems become manageable when you break them into logical parts. This module teaches you to build MECE issue trees, use hypotheses to focus your effort, and prioritise the branches that matter most.",
      lessons: [
        {
          id: "issue-trees-and-mece",
          title: "Issue trees and the MECE principle",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `An **issue tree** breaks a big question into smaller questions, each of which is easier to answer. At the top sits your problem ("Why has profit at our Pretoria branch fallen by R2 million?"). The next level splits it into components, and each component splits again until you reach questions you can answer with data or a conversation.

The quality of an issue tree depends on one principle: **MECE**, which stands for *mutually exclusive, collectively exhaustive*.

- **Mutually exclusive** means the branches don't overlap. Each possible cause sits in only one branch, so you don't double-count or argue about where something belongs.
- **Collectively exhaustive** means the branches together cover every possibility. Nothing can hide in a gap between them.

MECE is not about elegance. It is about making sure you neither miss the real cause nor waste time investigating the same thing twice.`,
            },
            {
              type: "text",
              md: `### Worked example: Pretoria branch profit

Profit is revenue minus costs, so that gives a clean first split. Revenue is volume × price. Costs split into variable and fixed. Every possible reason for the profit fall must sit somewhere in this tree.

- **Why has profit fallen by R2m?**
  - Has revenue fallen?
    - Has volume fallen? (Fewer customers? Fewer purchases per customer?)
    - Has average price fallen? (More discounting? Shift to cheaper products?)
  - Have costs risen?
    - Have variable costs risen? (Input prices? Wastage? Delivery costs?)
    - Have fixed costs risen? (Rent? Salaries? Systems?)

When the branch manager, Pieter, checks the numbers, revenue is flat but variable costs are up R1.7 million, mostly from wastage in the fresh-produce section. In one afternoon the tree has narrowed a vague concern into a specific question: "Why has fresh-produce wastage risen?"`,
            },
            {
              type: "framework",
              title: "Building a MECE issue tree",
              intro: "Four steps that work for almost any business problem.",
              steps: [
                { name: "Start with a sharp question", description: "Use your problem statement to write the top-level question. 'Why has X happened?' for diagnosis, or 'How can we achieve Y?' for solution trees." },
                { name: "Choose a logical split", description: "Use structures that are MECE by definition: a formula (profit = revenue − cost), a process sequence (order, pick, pack, dispatch, deliver), or segments (by region, product, customer type)." },
                { name: "Go two or three levels deep", description: "Keep splitting until each branch is a question you could answer with a specific piece of data or a short conversation." },
                { name: "Test for gaps and overlaps", description: "Ask 'could the answer be somewhere not on this tree?' and 'could one cause appear in two branches?' Fix either before you start the analysis." },
              ],
            },
            {
              type: "table",
              caption: "Common MECE splits and where they fail",
              headers: ["Split", "Why it is MECE", "Common trap"],
              rows: [
                ["Revenue = volume × price", "It is a mathematical identity", "Forgetting mix effects inside 'price'"],
                ["Internal versus external factors", "Every cause is either inside or outside the organisation", "Too broad to be useful on its own"],
                ["Process steps in sequence", "Every unit passes through each step once", "Skipping informal steps such as rework loops"],
                ["Customer segments", "Each customer is in exactly one segment", "Overlapping segments such as 'large' and 'Gauteng'"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "The overlapping list",
              md: `A team investigating poor sales listed causes as: "pricing, competition, marketing, the economy, our sales team". Competition affects pricing, marketing is partly about the competition and the economy affects everything. The list overlaps everywhere and has obvious gaps (product quality, distribution). Brainstormed lists are useful raw material, but organise them into a MECE structure before you start the analysis.`,
            },
            {
              type: "scenario",
              title: "Structuring a churn problem",
              situation: `Thandeka is a product analyst at CloudLedger, a Cape Town accounting software company. Monthly subscriber churn has risen from 2.1% to 3.4%. Her manager asks her to structure the investigation. She drafts three possible first-level splits.`,
              question: "Which first-level split gives the best foundation?",
              options: [
                {
                  text: "Product problems, pricing problems, customer service problems and competitor activity.",
                  feedback: `This is a reasonable brainstorm, but it is not MECE. A customer may leave because a competitor offers a better price, which sits in two branches. And it is not exhaustive: customers who go out of business, or churn involuntarily because a card payment fails, fall through the gaps.`,
                  quality: "ok",
                },
                {
                  text: "Voluntary churn (customer chose to leave) versus involuntary churn (payment failed or business closed), then split voluntary churn by customer tenure.",
                  feedback: `This is the strongest option. Voluntary and involuntary churn are mutually exclusive and together cover every cancellation. Involuntary churn often has a quick, cheap fix (better card retry logic), and splitting voluntary churn by tenure separates onboarding problems from long-term value problems. Each branch points to different data and different solutions.`,
                  quality: "best",
                },
                {
                  text: "Churn caused by things we control versus things we don't control.",
                  feedback: `This is technically MECE, but it doesn't help much. Almost every cause is partly controllable, so the team will argue about classification instead of analysing. A good split is MECE *and* useful: it points to specific data and actions.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "An issue tree breaks a big question into smaller, answerable questions.",
                "MECE branches don't overlap and leave no gaps, so you neither miss causes nor double-count them.",
                "Formulas, process sequences and clean segments are reliable MECE splits.",
                "A split must be MECE and useful: each branch should point to specific data and actions.",
              ],
            },
          ],
        },
        {
          id: "hypothesis-driven-analysis",
          title: "Hypothesis-driven analysis",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A complete issue tree can have 20 or 30 branches. Investigating every one with equal care would take months. Experienced problem solvers use **hypotheses** to decide where to look first.

A hypothesis is a specific, testable guess about the answer: "Late deliveries are rising mainly because the new route-planning software assigns too many drops to the Pinetown routes." It is not a conclusion. It is a bet that tells you which data to pull first, and what result would prove you wrong.

Working from hypotheses is faster because you start with the most likely branches. It is also more honest, because you write down in advance what evidence would disprove your idea, which protects you from seeing only what you want to see.`,
            },
            {
              type: "framework",
              title: "The hypothesis loop",
              steps: [
                { name: "State the hypothesis", description: "Write a specific, falsifiable statement linked to a branch of your issue tree. Vague hypotheses ('it's a people issue') cannot be tested." },
                { name: "Define the test", description: "Decide what data or observation would confirm or reject it, and what result would change your mind. Do this before you look." },
                { name: "Run the quickest valid test", description: "Prefer a two-hour data pull or five interviews over a month-long study. Aim for enough evidence to decide, not perfect proof." },
                { name: "Update and move on", description: "If the evidence rejects the hypothesis, prune that branch and move to the next most likely one. If it confirms, dig one level deeper." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Pruning the tree at Ndlovu Fresh",
              md: `Ndlovu Fresh, a fruit exporter in Limpopo, saw rejection rates at the European port rise from 2% to 7%. The team's first hypothesis was that the new packing contractor was bruising fruit. The test: compare rejection rates for pallets packed by the contractor versus the in-house team. Both showed 7%, so the hypothesis was rejected within a day. The second hypothesis, cold-chain breaks during a change of shipping line, was confirmed by temperature logger data showing four-hour gaps at transhipment. Without hypotheses, the team might have spent weeks retraining packers.`,
            },
            {
              type: "text",
              md: `### Prioritising branches

When choosing which hypotheses to test first, score each branch on two things: **likelihood** (how probable is it, based on what you already know?) and **impact** (if it is true, how much of the gap does it explain?). Test high-likelihood, high-impact branches first. Also consider **ease of testing**: a branch you can confirm or eliminate in an hour is worth checking early even if it is only moderately likely.

### The danger: falling in love with your hypothesis

The biggest risk of hypothesis-driven work is **confirmation bias**, the tendency to notice evidence that supports your idea and explain away evidence that doesn't. Three habits help:

- Write down the disconfirming result *before* you look at the data.
- Ask a colleague to argue for the strongest alternative hypothesis.
- Treat "the hypothesis was wrong" as progress, not failure. You have pruned a branch.`,
            },
            {
              type: "scenario",
              title: "The stubborn hypothesis",
              situation: `You are helping Ravi, a regional sales manager at a building-supplies distributor, investigate why sales to independent hardware stores in KwaZulu-Natal fell 15%. Ravi is convinced a competitor's new loyalty scheme is responsible. You pull the data: the decline is concentrated in stores served by two specific reps, and stores served by other reps, even those near the competitor, are flat.`,
              question: "How do you handle this with Ravi?",
              options: [
                {
                  text: "Present the data neutrally, point out that the competitor hypothesis doesn't explain why only two reps' stores are affected, and propose testing a rep-related hypothesis next.",
                  feedback: `Best approach. You respect Ravi's hypothesis by testing it properly, and you let the data do the arguing. The pattern (decline concentrated by rep, not by proximity to the competitor) is strong evidence against his theory. Proposing the next test keeps the work moving and avoids making it personal.`,
                  quality: "best",
                },
                {
                  text: "Go along with Ravi's view because he knows the market better than you and it is his region.",
                  feedback: `Deferring to experience feels respectful, but it means ignoring clear evidence. If the company responds with an expensive counter-loyalty scheme and the real issue is two underperforming reps or their territories, the money is wasted and the decline continues.`,
                  quality: "poor",
                },
                {
                  text: "Tell Ravi bluntly that his theory is wrong and the problem is clearly the two reps.",
                  feedback: `You are right that the evidence points away from the competitor, but you are jumping to a new conclusion just as quickly. The rep pattern could be explained by the reps, by their territories, by a change in account allocation or by a delivery route problem. And bluntness may make Ravi defensive. Test the new hypothesis before you declare it.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "psrc-hypothesis",
              prompt: "For the problem you scoped in Module 1, write your leading hypothesis. Then write what evidence would prove it wrong. How quickly could you get that evidence?",
            },
            {
              type: "takeaways",
              items: [
                "A hypothesis is a specific, testable bet that tells you which data to look at first.",
                "Prioritise branches by likelihood, impact and ease of testing.",
                "Define what would disprove the hypothesis before you look at the data.",
                "Rejecting a hypothesis is progress: it prunes the tree and focuses effort.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "psrc-m2-q1",
          prompt: "Which first-level split for 'Why have our delivery costs risen?' is MECE?",
          options: [
            "Fuel, drivers, traffic and customers",
            "Cost per delivery has risen, or the number of deliveries has risen, or both",
            "Problems with our fleet versus problems with the economy",
            "Expensive routes versus inefficient drivers",
          ],
          correctIndex: 1,
          explanation: "Total delivery cost = number of deliveries × cost per delivery, so this split is a mathematical identity: no overlaps and no gaps. The other lists overlap (traffic affects fuel and drivers) or leave gaps.",
        },
        {
          id: "psrc-m2-q2",
          prompt: "Which is the best-formed hypothesis?",
          options: [
            "Something in the onboarding process is causing problems",
            "Customer satisfaction is probably a factor",
            "We need to look at the whole sales funnel",
            "Most first-month cancellations come from customers who never complete the data import step",
          ],
          correctIndex: 3,
          explanation: "A good hypothesis is specific and falsifiable. You could check import completion rates for customers who cancelled versus those who stayed, and the result would clearly confirm or reject the idea.",
        },
        {
          id: "psrc-m2-q3",
          prompt: "You have four hypotheses. Which should you normally test first?",
          options: [
            "Low likelihood, high impact, takes three weeks to test",
            "High likelihood, low impact, takes one hour to test",
            "High likelihood, high impact, takes one day to test",
            "Medium likelihood, medium impact, takes two weeks to test",
          ],
          correctIndex: 2,
          explanation: "Start with branches that are likely and would explain much of the gap, especially when they can be tested quickly. Quick, low-impact checks are worth doing early too, but the high-likelihood, high-impact, quick test gives the most value per hour of effort.",
        },
        {
          id: "psrc-m2-q4",
          prompt: "Which habit best protects against confirmation bias in hypothesis-driven work?",
          options: [
            "Writing down, before looking at the data, what result would disprove the hypothesis",
            "Only testing hypotheses suggested by senior managers",
            "Gathering as much data as possible before forming any view",
            "Testing several hypotheses at once so no one idea dominates",
          ],
          correctIndex: 0,
          explanation: "Committing in advance to what would prove you wrong makes it much harder to explain away inconvenient evidence later. Collecting data without any hypothesis is slow, and seniority is not evidence.",
        },
      ],
    },
    // ───────────────────────── MODULE 3 ─────────────────────────
    {
      id: "find-the-root-cause",
      title: "Find the Root Cause",
      summary:
        "This module gives you three complementary tools for reaching true causes: a disciplined 5 Whys, the fishbone diagram for problems with several contributing causes, and data techniques (Pareto and is/is-not) for testing which causes really matter.",
      lessons: [
        {
          id: "five-whys-done-properly",
          title: "The 5 Whys, done properly",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The **5 Whys** is the simplest root-cause tool there is: state the problem, ask why it happened, then ask why that happened, and keep going until you reach a cause you can act on that would prevent recurrence. Five is a guide, not a rule. Sometimes three whys get you there; sometimes you need seven.

Its simplicity is also its weakness. Done carelessly, the 5 Whys ends in blame ("because Johan made a mistake"), follows a single chain when several causes are at work, or stops at a cause nobody can do anything about ("because the economy is weak"). Done well, it is one of the most powerful habits a team can build.`,
            },
            {
              type: "text",
              md: `### Worked example: the wrong invoice

**Problem:** A key customer, Bayside Hotels, was invoiced R186,000 instead of R18,600 last month and has threatened to move its account.

1. **Why was the invoice wrong?** The unit price was captured as R1,240 instead of R124.
2. **Why was it captured wrongly?** The billing clerk typed it manually from an emailed price list.
3. **Why was it typed manually?** New contract prices are not loaded into the billing system; clerks copy them from email.
4. **Why aren't contract prices loaded into the system?** When the new system went live, nobody was assigned responsibility for maintaining the contract price table.
5. **Why was nobody assigned?** The implementation plan covered data migration but not ongoing data ownership.

The root cause is a **process gap**: no owner for contract price data. If the team had stopped at "the clerk made a typing error", they would have issued a warning and the same thing would have happened again, probably to a different clerk. The fix is to assign ownership, load the prices into the system and add a check that flags invoices more than 50% above the customer's average.`,
            },
            {
              type: "framework",
              title: "Rules for a useful 5 Whys",
              steps: [
                { name: "Start from a precise problem statement", description: "A vague start ('billing is a mess') produces vague answers. Use the gap statement from Module 1." },
                { name: "Base each answer on fact", description: "Each 'because' should be something you have verified or can verify, not an assumption. Mark guesses clearly and check them." },
                { name: "Ask about the process, not the person", description: "If an answer names a person, ask 'why did the process allow that to happen?' People make mistakes; systems should catch them." },
                { name: "Stop at an actionable, preventive cause", description: "Stop when you reach a cause that, if fixed, would stop the problem recurring and that is within the organisation's influence." },
                { name: "Check the chain backwards", description: "Read it in reverse using 'therefore': 'No owner was assigned, therefore prices weren't loaded, therefore...' If any link sounds weak, investigate it." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "When the answer is a person's name",
              md: `"Because Johan made a mistake" is almost never a root cause. Ask why the process relied on Johan not making mistakes. Was he trained? Was there a check? Was he doing two jobs? Blame-ending analyses fix nothing and teach people to hide problems, which makes the next investigation harder.`,
            },
            {
              type: "scenario",
              title: "The forklift incident",
              situation: `At a Johannesburg distribution centre, a forklift clipped a racking upright, causing R95,000 of damage and a near-miss for a picker. The shift supervisor's initial report reads: "Why? Driver was reversing too fast. Why? Driver was careless. Action: final written warning." You are asked to review the investigation. You learn the incident happened at 21:40, near the end of a shift on which two drivers were absent, and that the aisle had been narrowed last month to fit an extra row of racking.`,
              question: "What is the best way to take this analysis forward?",
              options: [
                {
                  text: "Accept the report. The driver was reversing too fast, and a warning sends a strong safety message.",
                  feedback: `This stops at blame. The facts you uncovered (end of shift, two drivers absent, a recently narrowed aisle) suggest system-level causes such as fatigue, time pressure and reduced clearance. A warning may make drivers more cautious for a while, but if the aisle is now too narrow for safe reversing, the next incident is a matter of time, and the next one may injure someone.`,
                  quality: "poor",
                },
                {
                  text: "Redo the 5 Whys asking why reversing fast happened: explore workload pressure from the absences and whether the narrowed aisle still meets safe clearance standards.",
                  feedback: `This is the right direction. You keep the driver's speed as a fact, but ask what in the system made it more likely and more dangerous. The aisle change is especially important: if it reduced clearance below the safe standard, that is a root cause no warning will fix. Interviewing the driver without threat of discipline will also give you better information.`,
                  quality: "best",
                },
                {
                  text: "Recommend retraining all forklift drivers on safe reversing.",
                  feedback: `Retraining is better than a single warning and may help, but it is a solution chosen before the root cause is understood. If the real issue is the narrowed aisle or understaffed shifts, retraining treats the symptom and costs time and money. Diagnose first, then decide whether training is part of the fix.`,
                  quality: "ok",
                },
                {
                  text: "Escalate to head office for an independent safety audit of the whole site.",
                  feedback: `An audit may eventually be warranted, but escalating immediately delays the local learning and takes ownership away from the people closest to the problem. A disciplined 5 Whys on this incident, done in a day or two, will tell you whether a wider audit is needed.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The 5 Whys works when each answer is factual and the chain ends at a preventive, actionable cause.",
                "If an answer names a person, ask why the process allowed the error.",
                "Check the chain backwards with 'therefore' to find weak links.",
                "Stopping at blame fixes nothing and makes people hide future problems.",
              ],
            },
          ],
        },
        {
          id: "fishbone-and-multiple-causes",
          title: "Fishbone diagrams for multiple causes",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The 5 Whys follows one chain of cause and effect. Many real problems have **several contributing causes** that combine. Late project delivery might involve unclear requirements, a key person on leave *and* a supplier delay. Following only one chain risks fixing a third of the problem.

The **fishbone diagram** (also called an Ishikawa or cause-and-effect diagram) helps you map many possible causes at once. The problem sits at the "head" of the fish. Major cause categories form the "bones", and specific causes branch off each bone. It is a brainstorming structure that makes sure the team looks in every relevant direction before narrowing down.`,
            },
            {
              type: "framework",
              title: "Fishbone categories for service and office work",
              intro: "Manufacturing teams traditionally use Machines, Methods, Materials, Measurement, Manpower and Environment. For service and knowledge work, these categories usually fit better.",
              steps: [
                { name: "People", description: "Skills, training, staffing levels, workload, incentives, handovers between teams." },
                { name: "Process", description: "Procedures, approvals, missing steps, unclear ownership, rework loops." },
                { name: "Technology", description: "Systems, tools, integrations, data quality, outages, usability." },
                { name: "Policies", description: "Rules, targets, contracts, pricing policies and incentives that drive behaviour." },
                { name: "Partners and suppliers", description: "Third parties whose performance affects yours: couriers, contractors, outsourced services." },
                { name: "Environment", description: "Factors outside the team: regulation, seasonality, load shedding, the customer's own context." },
              ],
            },
            {
              type: "text",
              md: `### Worked example: slow claims payments

At Umhlali Mutual, a short-term insurer, average time to pay a motor claim has risen from 9 to 17 working days. A cross-functional workshop produces this fishbone (abridged):

- **People:** two experienced assessors resigned; new assessors need sign-off on claims above R30,000.
- **Process:** claims bounce between assessment and finance for missing documents; no checklist at first notification.
- **Technology:** document upload portal fails for files over 5MB, so customers email photos instead, which are then captured manually.
- **Policies:** sign-off threshold was lowered from R50,000 to R30,000 after an audit finding.
- **Partners:** two panel repairers take over a week to submit quotes.
- **Environment:** hail season doubled claim volumes in November.

The fishbone doesn't tell you which causes matter most. It gives you a complete map. The next step is to test which causes explain most of the delay, which is the subject of the next lesson.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Run a better fishbone workshop",
              md: `Invite people from every stage of the process, including front-line staff who see the problem daily. Have everyone write causes on sticky notes silently for five minutes before discussing, so the loudest voice doesn't dominate. Then place each note on a bone, merge duplicates and circle the causes people believe matter most. Those circled causes become hypotheses to test.`,
            },
            {
              type: "scenario",
              title: "Facilitating the fishbone",
              situation: `You are facilitating a fishbone session at a Port Elizabeth (Gqeberha) car-parts manufacturer on rising customer complaints about damaged parts. Twenty minutes in, the production manager says firmly: "Let's not waste time. It's obviously the courier. They throw boxes around." Several people nod and the energy drops on other bones.`,
              question: "What do you do?",
              options: [
                {
                  text: "Agree to focus on the courier, since the production manager is senior and knows the operation.",
                  feedback: `This collapses the workshop into one hypothesis before the map is complete. The courier may well contribute, but packaging design, packing method, storage or a change in materials could also cause damage. Senior opinion is a hypothesis, not evidence.`,
                  quality: "poor",
                },
                {
                  text: "Add 'courier handling' to the Partners bone, thank the manager, and ask the group to spend ten more minutes on the other bones before anyone prioritises.",
                  feedback: `Well handled. You capture the idea, so the manager feels heard, but you protect the purpose of the fishbone, which is to map all plausible causes before narrowing. You might also note a quick test: are damage rates similar for parts shipped through other couriers or collected by customers?`,
                  quality: "best",
                },
                {
                  text: "Point out that the manager is showing confirmation bias and remind the group that no single cause should be assumed.",
                  feedback: `The principle is correct but the delivery will likely embarrass a senior participant and shut down the session. Facilitation is about protecting the process without making it personal. Capture the idea and redirect.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Use a fishbone when several causes may combine; the 5 Whys follows only one chain.",
                "Adapt the categories to your context: People, Process, Technology, Policies, Partners and Environment work well for service work.",
                "Brainstorm silently first, include front-line staff and capture senior opinions as hypotheses, not conclusions.",
                "A fishbone maps possible causes; data then tells you which ones matter most.",
              ],
            },
          ],
        },
        {
          id: "testing-causes-with-data",
          title: "Testing causes with data",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A fishbone or issue tree gives you a list of candidate causes. Now you need to know which ones actually drive the problem, and by how much. Two practical techniques do most of the work: **Pareto analysis** and **is/is-not comparison**.

### Pareto analysis

In many business problems, a small number of causes account for most of the effect. This pattern is often called the 80/20 rule, though the actual split varies. A **Pareto analysis** counts how often each cause occurs (or how much each costs), ranks them from largest to smallest and calculates the cumulative percentage. It tells you where to focus first.`,
            },
            {
              type: "table",
              caption: "Umhlali Mutual: causes of delay on 200 sampled slow claims",
              headers: ["Cause", "Claims affected", "% of total", "Cumulative %"],
              rows: [
                ["Missing documents at first notification", "74", "37%", "37%"],
                ["Portal upload failure, manual capture", "48", "24%", "61%"],
                ["Repairer quote delays", "36", "18%", "79%"],
                ["Sign-off queue for claims above R30,000", "22", "11%", "90%"],
                ["Assessor capacity", "14", "7%", "97%"],
                ["Other", "6", "3%", "100%"],
              ],
            },
            {
              type: "text",
              md: `The first two causes explain 61% of slow claims, and both are cheap to fix: a document checklist at first notification and a fix to the upload limit. The team had been planning to recruit two assessors at about R1.1 million a year. The data suggests that would address only 7% of the problem. This is the commercial value of root-cause analysis: it redirects money towards the causes that matter.

### Is/is-not comparison

When a problem appears in some places but not others, the contrast is your best clue. Ask: where **is** the problem, and where could it be but **is not**? When did it start, and when was it not happening? What is different between the two?

For example, a Cape Town contact centre found that customer satisfaction scores dropped only on the afternoon shift, only on weekdays and only for billing queries. What was different? The afternoon billing team was the only one using a new knowledge base, which had incomplete articles on the latest tariff change. The is/is-not contrast pointed directly at the cause.`,
            },
            {
              type: "framework",
              title: "Is / is-not analysis",
              steps: [
                { name: "What", description: "Which product, service or defect has the problem, and which similar ones do not?" },
                { name: "Where", description: "Which sites, regions, channels or process steps show it, and which do not?" },
                { name: "When", description: "When did it start, at what times does it occur, and when does it not occur?" },
                { name: "How much", description: "Is it getting worse, stable or improving? How many units, customers or rand are affected?" },
                { name: "What is different?", description: "List what distinguishes the 'is' from the 'is not'. Changes in those differences are prime suspects." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Correlation is not causation",
              md: `A data pattern suggests a cause; it does not prove it. Sales may rise in stores that got new signage, but those stores may also have been the ones with new managers. Before you act on a correlation, ask what else changed at the same time, and if the stakes are high, test the cause with a controlled pilot.`,
            },
            {
              type: "scenario",
              title: "Reading the Pareto",
              situation: `You are a quality lead at a Midrand electronics assembler. A Pareto of 1,000 returned units shows: loose connectors 42%, cracked casings 21%, software faults 18%, cosmetic scratches 12%, other 7%. Fixing loose connectors requires a R400,000 jig redesign. Software faults can be fixed with a firmware update costing about R30,000. Each return costs R1,500 to process and replace.`,
              question: "What is the best recommendation?",
              options: [
                {
                  text: "Fix loose connectors first; it's the biggest bar on the Pareto chart.",
                  feedback: `Connectors are the largest cause (420 returns × R1,500 = R630,000 per 1,000 returns), so they deserve action. But ignoring the cheap software fix means leaving easy value on the table. Pareto tells you where impact is concentrated; it doesn't override cost and speed.`,
                  quality: "ok",
                },
                {
                  text: "Do the firmware update immediately and start the jig redesign in parallel; together they address 60% of returns.",
                  feedback: `Best answer. The firmware update costs R30,000 and removes about 180 returns per 1,000 (worth roughly R270,000), so it pays for itself almost at once. The jig redesign costs more but addresses R630,000 of return cost per 1,000 units, so it also pays back quickly. Doing both, quick win first, combines Pareto thinking with commercial sense.`,
                  quality: "best",
                },
                {
                  text: "Address all five causes at the same time so no category is neglected.",
                  feedback: `Spreading effort evenly ignores the main lesson of Pareto: impact is concentrated. The 'other' and cosmetic categories together are less than 20% of returns. Tackling everything at once dilutes resources and slows progress on the causes that matter.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "psrc-pareto",
              prompt: "What data could you use to build a Pareto chart for a problem in your area? Where could you find it, and what do you suspect the top two causes are?",
            },
            {
              type: "takeaways",
              items: [
                "Pareto analysis ranks causes by frequency or cost so you can focus on the vital few.",
                "Combine Pareto with cost and speed of fix: a cheap, quick fix to a mid-sized cause may come first.",
                "Is/is-not comparison uses contrasts in what, where and when to point to the cause.",
                "Correlation suggests a cause but doesn't prove it; check what else changed, and pilot when the stakes are high.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "psrc-m3-q1",
          prompt: "A 5 Whys analysis ends: \"Why was the order wrong? Because Nomsa misread the order form.\" What should the investigator do next?",
          options: [
            "Ask why the process allowed a misread to go uncaught, such as form design or lack of a check",
            "Close the analysis and arrange coaching for Nomsa",
            "Restart the analysis with a different team",
            "Record it as human error, which cannot be prevented",
          ],
          correctIndex: 0,
          explanation: "A person's mistake is rarely the root cause. Asking why the process relied on no-one misreading (a confusing form, no verification step, time pressure) leads to fixes that prevent recurrence for everyone.",
        },
        {
          id: "psrc-m3-q2",
          prompt: "When is a fishbone diagram more appropriate than a 5 Whys?",
          options: [
            "When the problem has a single, obvious cause",
            "When you need an answer within ten minutes",
            "When several contributing causes across different areas may combine to produce the problem",
            "When there is no data available at all",
          ],
          correctIndex: 2,
          explanation: "The 5 Whys follows one causal chain. A fishbone maps many possible causes across categories, which suits problems where several factors contribute. Often teams use the fishbone to map causes, then 5 Whys on the most important ones.",
        },
        {
          id: "psrc-m3-q3",
          prompt: "A Pareto of 500 customer complaints shows: delivery delays 210, wrong item 120, damaged goods 90, rude staff 50, other 30. What percentage do the top two causes account for?",
          options: ["42%", "54%", "66%", "72%"],
          correctIndex: 2,
          explanation: "Delivery delays (210) plus wrong item (120) = 330. 330 ÷ 500 = 66%. Focusing on these two first addresses two-thirds of complaints.",
        },
        {
          id: "psrc-m3-q4",
          prompt: "Errors in payroll appear only for employees at the Polokwane branch, only since March, and only for those paid weekly. What is the most useful next question?",
          options: [
            "Which payroll clerk is responsible for Polokwane?",
            "Should we replace the payroll system?",
            "How do payroll errors compare with industry averages?",
            "What changed in March that affects weekly-paid staff at Polokwane but not elsewhere?",
          ],
          correctIndex: 3,
          explanation: "This is classic is/is-not thinking. The contrast (Polokwane versus other branches, weekly versus monthly, after March versus before) points to a specific change, such as a new shift allowance or a local system setting.",
        },
      ],
    },
    // ───────────────────────── MODULE 4 ─────────────────────────
    {
      id: "from-analysis-to-action",
      title: "From Analysis to Action",
      summary:
        "Analysis creates value only when it leads to action. This module covers generating and choosing solutions with a weighted decision matrix, designing pilots and countermeasures that stop recurrence, and presenting your recommendation so leaders can decide quickly.",
      lessons: [
        {
          id: "generating-and-choosing-solutions",
          title: "Generating and choosing solutions",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Once you know the root cause, the temptation is to grab the first fix that comes to mind. Resist it. The first idea is usually the most obvious, not the best, and teams that generate several options before choosing make better decisions.

Aim for at least three genuinely different options for each important root cause. A useful prompt is to think across the range: a **quick, cheap fix**, a **process change** and a **structural or technology change**. For the Bayside Hotels invoice error in the previous module, that might be: add a manual second check on large invoices (quick), assign an owner for contract price data and load all prices into the system (process), or automate contract price updates from the CRM (technology).`,
            },
            {
              type: "framework",
              title: "The weighted decision matrix",
              intro: "A simple way to compare options transparently against what matters to the business.",
              steps: [
                { name: "Agree the criteria", description: "Typical criteria: impact on the root cause, cost, time to implement, risk, and ease of adoption. Agree them with stakeholders before scoring." },
                { name: "Weight the criteria", description: "Give each a weight that sums to 100%. If speed matters most this quarter, weight it more heavily. Weights make trade-offs explicit." },
                { name: "Score each option", description: "Score each option from 1 (poor) to 5 (excellent) on each criterion. Use evidence where possible and note assumptions." },
                { name: "Calculate and challenge", description: "Multiply scores by weights and add them up. Then ask whether the result feels right. If not, examine which weight or score is driving it, and whether that reflects reality." },
              ],
            },
            {
              type: "table",
              caption: "Umhlali Mutual: options to reduce claim delays (weights in brackets)",
              headers: ["Option", "Impact (40%)", "Cost (25%)", "Speed (20%)", "Risk (15%)", "Weighted score"],
              rows: [
                ["A. Document checklist + fix upload limit", "4", "5", "5", "4", "4.45"],
                ["B. Hire two more assessors", "2", "2", "2", "4", "2.30"],
                ["C. New end-to-end claims platform", "5", "1", "1", "2", "2.75"],
              ],
            },
            {
              type: "text",
              md: `To check option A: (4 × 0.40) + (5 × 0.25) + (5 × 0.20) + (4 × 0.15) = 1.60 + 1.25 + 1.00 + 0.60 = **4.45**.

Option C has the highest impact score, but it is costly, slow and risky. Option A wins clearly because it addresses the two biggest causes from the Pareto at low cost. The matrix doesn't make the decision for you; it makes the reasoning visible so stakeholders can challenge the weights and scores instead of arguing about conclusions.

### Watch the second-order effects

Before you finalise, ask: **what else will this change affect?** Lowering a sign-off threshold speeds claims but may increase fraud risk. Adding a check on invoices reduces errors but slows billing. Write down the likely side effects of your preferred option and how you will monitor them.`,
            },
            {
              type: "scenario",
              title: "The CEO's favourite",
              situation: `You have completed a root-cause analysis for Kalahari Foods showing that 70% of late orders come from inaccurate stock data in the warehouse system. Your decision matrix favours a R180,000 cycle-counting programme with a scanner upgrade. The CEO, Mrs Botha, recently attended a conference and is keen on a R3.2 million AI demand-forecasting tool, which she believes will "solve late orders for good".`,
              question: "How do you handle the recommendation?",
              options: [
                {
                  text: "Present your recommendation and show how the AI tool scores against the same criteria, noting that forecasting relies on accurate stock data, so the cycle-counting fix is needed first either way.",
                  feedback: `Best approach. You treat the CEO's idea seriously by scoring it on the same criteria, which keeps the discussion on evidence. And the sequencing point is powerful: an AI forecasting tool fed by inaccurate stock data will produce inaccurate forecasts. You are not saying no to her idea; you are showing the right order of investment.`,
                  quality: "best",
                },
                {
                  text: "Change your recommendation to the AI tool, since the CEO is clearly committed and you need her support.",
                  feedback: `This abandons your analysis to please a senior stakeholder. If the AI tool is implemented on bad stock data, late orders continue, R3.2 million is spent, and your credibility suffers when the results disappoint. Part of your job is to give leaders an evidence-based view, even when it is not the one they hoped for.`,
                  quality: "poor",
                },
                {
                  text: "Present only your recommendation and leave the AI tool out to avoid a debate.",
                  feedback: `This avoids conflict but ignores what is on the CEO's mind. She will raise it anyway, and you will look unprepared or dismissive. Addressing her preferred option directly and fairly is more persuasive than pretending it doesn't exist.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Generate at least three different options: a quick fix, a process change and a structural change.",
                "A weighted decision matrix makes trade-offs explicit and moves debate to criteria and evidence.",
                "Always check second-order effects of your preferred option and plan how to monitor them.",
                "Evaluate senior stakeholders' favourite solutions on the same criteria rather than ignoring or simply accepting them.",
              ],
            },
          ],
        },
        {
          id: "pilots-and-preventing-recurrence",
          title: "Pilots, countermeasures and the recommendation",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A solution that looks good on paper can fail in practice for reasons nobody anticipated. A **pilot**, a small-scale, time-limited test, lets you learn cheaply before committing fully. Pilot when the solution is expensive, hard to reverse, or relies on people changing their behaviour.

A good pilot has a clear **success measure** defined in advance, a **comparison group** where possible (pilot sites versus similar non-pilot sites), a **fixed duration** and a **decision rule**: "If on-time dispatch at the two pilot depots reaches 93% within six weeks, we roll out to all eight depots."`,
            },
            {
              type: "framework",
              title: "Plan-Do-Check-Act (PDCA)",
              intro: "A widely used cycle for testing improvements and making them stick.",
              steps: [
                { name: "Plan", description: "Define the change, the expected result, the success measure and how you will collect data." },
                { name: "Do", description: "Run the change on a small scale, such as one shift, one branch or one product line." },
                { name: "Check", description: "Compare results against the expected result and the comparison group. Look for side effects as well as the main measure." },
                { name: "Act", description: "If it worked, standardise it: update procedures, training and systems. If not, learn why and start a new cycle with an adjusted plan." },
              ],
            },
            {
              type: "text",
              md: `### Countermeasures that prevent recurrence

Not all fixes are equally durable. Think of a hierarchy, from weakest to strongest:

1. **Reminders and warnings**: "Please double-check unit prices." Weak, because they rely on memory and fade quickly.
2. **Training**: better, but still relies on individuals and is lost when people leave.
3. **Checklists and standard procedures**: stronger, because they build the right step into the work.
4. **System checks and alerts**: the system flags invoices more than 50% above the customer's norm.
5. **Error-proofing**: design the process so the error cannot happen, such as prices pulled automatically from the contract record and not typed at all.

Aim as high up this hierarchy as cost allows. Then **assign an owner** and a **measure** for each countermeasure, and check the measure after 30, 60 and 90 days. Problems that were "solved" often return quietly because nobody was watching.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Lead with the answer",
              md: `When you present your recommendation, start with the conclusion, then give the supporting reasons, then the evidence. Senior people are busy and want to know what you propose before they hear how you got there. A useful one-line opener: "I recommend we do X, which will reduce Y by Z at a cost of R, and here are the three reasons."`,
            },
            {
              type: "table",
              caption: "A one-page recommendation structure",
              headers: ["Section", "What it contains"],
              rows: [
                ["Recommendation", "What you propose, the expected result and the cost, in two sentences."],
                ["The problem", "Your gap statement: what, where, how much, since when, impact."],
                ["Root causes", "The top causes and the evidence (for example the Pareto) that they drive most of the gap."],
                ["Options considered", "The decision matrix summary, including options you rejected and why."],
                ["Plan and risks", "Pilot design, owners, timeline, key risks and how you will monitor side effects."],
                ["Decision needed", "Exactly what you need from the audience today: approval, budget, resources."],
              ],
            },
            {
              type: "scenario",
              title: "The pilot results",
              situation: `Your team piloted a new document checklist at two of Umhlali Mutual's six claims hubs for six weeks. Average payment time at the pilot hubs fell from 17 to 11 days. At the four non-pilot hubs it fell from 17 to 14 days over the same period, as hail-season volumes eased. The success target was 12 days. Your manager wants to announce "a 35% improvement" to the executive committee.`,
              question: "How should you report the result?",
              options: [
                {
                  text: "Report the 35% improvement as your manager suggests; the pilot met its target.",
                  feedback: `The pilot did meet its 12-day target, but claiming the full 35% ignores that non-pilot hubs also improved by 3 days, probably due to lower volumes. If you overstate the effect, the executive committee will expect a 35% gain at the other hubs and be disappointed. Your credibility, and the next recommendation's, depends on honest numbers.`,
                  quality: "poor",
                },
                {
                  text: "Report that the pilot met its target and that, compared with non-pilot hubs, the checklist accounted for about 3 of the 6 days' improvement, then recommend rollout.",
                  feedback: `Best answer. Comparing against the control group isolates the checklist's real effect: pilot hubs fell 6 days, non-pilot hubs 3 days, so the checklist added roughly 3 days of improvement. That is still worth rolling out, and the executive committee can set realistic expectations. This is why pilots need comparison groups.`,
                  quality: "best",
                },
                {
                  text: "Recommend extending the pilot for another three months before drawing any conclusion.",
                  feedback: `Caution can be wise, but the evidence is already reasonably clear and the solution is cheap and low risk. Extending the pilot delays benefits at four hubs for little additional learning. Match the evidence threshold to the cost and risk of the decision.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "psrc-countermeasure",
              prompt: "Think of a problem your team 'solved' that came back. Where on the countermeasure hierarchy was the fix? What stronger countermeasure could have prevented recurrence?",
            },
            {
              type: "takeaways",
              items: [
                "Pilot solutions that are costly, hard to reverse or depend on behaviour change; define success and a decision rule in advance.",
                "Use comparison groups to separate the effect of your change from background trends.",
                "Prefer countermeasures high on the hierarchy: system checks and error-proofing beat reminders and training.",
                "Assign an owner and a measure to each countermeasure, and check at 30, 60 and 90 days.",
                "Present recommendations answer-first, with a clear statement of the decision you need.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "psrc-m4-q1",
          prompt: "An option scores Impact 3, Cost 4, Speed 5 with weights of 50%, 30% and 20%. What is its weighted score?",
          options: ["3.70", "4.00", "3.50", "4.20"],
          correctIndex: 0,
          explanation: "(3 × 0.5) + (4 × 0.3) + (5 × 0.2) = 1.5 + 1.2 + 1.0 = 3.70. Weighting makes it explicit that impact matters most, so a mediocre impact score pulls the total down despite strong speed.",
        },
        {
          id: "psrc-m4-q2",
          prompt: "Which countermeasure is strongest at preventing a recurring data-entry error?",
          options: [
            "An email reminding staff to be careful",
            "A refresher training session every quarter",
            "Redesigning the process so the data is pulled automatically and never typed",
            "Adding the error to the team's monthly performance review",
          ],
          correctIndex: 2,
          explanation: "Error-proofing, designing the process so the mistake cannot occur, sits at the top of the countermeasure hierarchy. Reminders, training and performance reviews all rely on people remembering and fade over time.",
        },
        {
          id: "psrc-m4-q3",
          prompt: "Pilot stores' sales rose 12% during a promotion trial. Similar non-pilot stores rose 8% in the same period. What is the best estimate of the promotion's effect?",
          options: ["12%", "20%", "8%", "About 4 percentage points"],
          correctIndex: 3,
          explanation: "The comparison group shows that sales would have risen about 8% anyway. The promotion's own effect is the difference: roughly 4 percentage points. Ignoring the control group would overstate the result threefold.",
        },
        {
          id: "psrc-m4-q4",
          prompt: "How should you open a recommendation to an executive committee?",
          options: [
            "With the recommendation, its expected result and cost, followed by the reasons",
            "With a detailed account of the methodology so they trust the analysis",
            "With the history of the problem going back several years",
            "With a list of all the options considered, in the order you evaluated them",
          ],
          correctIndex: 0,
          explanation: "Leading with the answer respects executives' time and lets them engage with the substance immediately. Methodology and history support the recommendation but should come after it.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "psrc-final-q1",
        prompt: "A retail manager says: \"Sales are down because the new store layout is confusing.\" Sales at that store fell 9% after the refit, while sales at the chain's other stores fell 8% over the same period. What is the best conclusion?",
        options: [
          "The layout explains the 9% fall and should be reversed",
          "The layout has no effect at all on sales",
          "Most of the fall is likely due to factors affecting all stores; the layout may explain only about 1 percentage point",
          "Customers dislike change and will adjust in time",
        ],
        correctIndex: 2,
        explanation: "Comparing against other stores shows that most of the decline is chain-wide. The layout's own effect, if any, is about 1 point. Reversing the refit would cost money and address very little of the real problem.",
      },
      {
        id: "psrc-final-q2",
        prompt: "Which problem statement is strongest?",
        options: [
          "Our IT helpdesk is terrible and needs more staff",
          "Since the July Office upgrade, average helpdesk resolution time rose from 6 to 19 hours for laptop users, costing an estimated 1,200 lost staff hours a month",
          "Staff are unhappy with IT support",
          "The helpdesk team isn't following procedure",
        ],
        correctIndex: 1,
        explanation: "It names what, who, the gap, when it started and the impact, without assuming a cause or solution. The other options contain solutions, blame or vague feelings.",
      },
      {
        id: "psrc-final-q3",
        prompt: "You are investigating why gross margin fell at a restaurant group. Which first-level split is MECE?",
        options: [
          "Revenue per cover has fallen, or food and beverage cost per cover has risen, or both",
          "Chef issues, supplier issues, menu issues and customer issues",
          "Front-of-house problems versus economic problems",
          "Waste, theft, pricing and competition",
        ],
        correctIndex: 0,
        explanation: "Gross margin depends on revenue and cost of sales, so splitting by revenue per cover and cost per cover covers every possibility without overlap. The other lists overlap or leave gaps.",
      },
      {
        id: "psrc-final-q4",
        prompt: "A 5 Whys ends at: \"Because the economy is weak.\" What is the main problem with stopping here?",
        options: [
          "The analysis needed exactly five whys",
          "Economic factors can never contribute to business problems",
          "It is too specific to be a root cause",
          "It is not a cause the organisation can act on to prevent recurrence; the analysis should look for controllable factors",
        ],
        correctIndex: 3,
        explanation: "A useful root cause is one you can act on. The economy may be part of the context, but the question becomes 'why are we more affected than competitors?' or 'what in our model makes us vulnerable?', which leads to actionable causes.",
      },
      {
        id: "psrc-final-q5",
        prompt: "A Pareto analysis of R2 million in annual scrap shows: material defects R900,000, machine set-up R600,000, operator handling R300,000, other R200,000. Fixing set-up costs R150,000 and is expected to eliminate 80% of set-up scrap. What is the first-year net saving?",
        options: ["R330,000", "R450,000", "R480,000", "R600,000"],
        correctIndex: 0,
        explanation: "80% of R600,000 = R480,000 saved. Subtract the R150,000 cost: R330,000 net saving in the first year, with the full R480,000 in later years. Calculations like this help you rank fixes by value, not just by the size of the Pareto bar.",
      },
      {
        id: "psrc-final-q6",
        prompt: "In a fishbone workshop, the finance director insists the problem is 'obviously' the new supplier. What is the best facilitation response?",
        options: [
          "End the workshop since the answer is known",
          "Capture the supplier as a cause on the relevant bone and continue mapping other categories before prioritising",
          "Tell the director that senior opinions bias the process",
          "Remove the supplier from consideration to avoid bias",
        ],
        correctIndex: 1,
        explanation: "Capturing the idea respects the director and keeps it as a hypothesis to test. Completing the map first prevents the group from fixating on one cause before others are considered.",
      },
      {
        id: "psrc-final-q7",
        prompt: "Billing errors appear only for customers on the new 'Flex' tariff, only since the 1 June price change, and only when bills are generated in the first three days of the month. What should you investigate first?",
        options: [
          "Retraining the billing team",
          "Whether customers understand the Flex tariff",
          "How the June price change was configured for Flex in the billing system, especially for bills run early in the month",
          "Replacing the billing system",
        ],
        correctIndex: 2,
        explanation: "The is/is-not pattern points to a specific change (June pricing) affecting a specific tariff under specific timing conditions. That strongly suggests a configuration issue, perhaps an effective-date rule, rather than people or the whole system.",
      },
      {
        id: "psrc-final-q8",
        prompt: "Option X scores Impact 5, Cost 2, Speed 2. Option Y scores Impact 3, Cost 5, Speed 5. Weights are Impact 40%, Cost 30%, Speed 30%. Which is preferred and by how much?",
        options: [
          "X, by 0.6",
          "They are tied",
          "X, by 0.2",
          "Y, by 1.0",
        ],
        correctIndex: 3,
        explanation: "X = (5 × 0.4) + (2 × 0.3) + (2 × 0.3) = 2.0 + 0.6 + 0.6 = 3.2. Y = (3 × 0.4) + (5 × 0.3) + (5 × 0.3) = 1.2 + 1.5 + 1.5 = 4.2. Y is preferred by 1.0. If leaders feel X should win, the conversation should be about whether impact deserves a higher weight.",
      },
      {
        id: "psrc-final-q9",
        prompt: "A customer data breach occurred because a contractor emailed an unencrypted spreadsheet. What is the right sequence of actions?",
        options: [
          "Contain the breach and meet legal notification duties now, then conduct a full root-cause analysis",
          "Conduct a full root-cause analysis before taking any action, to avoid acting on assumptions",
          "Terminate the contractor and close the matter",
          "Send a reminder to all staff about email security and monitor",
        ],
        correctIndex: 0,
        explanation: "Problems with legal, safety or reputational risk need immediate containment and compliance with obligations (such as POPIA notification in South Africa). Root-cause analysis follows to find why the process allowed unencrypted data to leave, which is a process question, not just a contractor question.",
      },
      {
        id: "psrc-final-q10",
        prompt: "Your analysis suggests that complaints fell after a new script was introduced. Over the same weeks, a major product fault was also fixed. What is the most appropriate conclusion?",
        options: [
          "The script caused the drop in complaints",
          "The product fix caused the drop in complaints",
          "Neither change had any effect",
          "The effects are confounded; you need a comparison (for example, complaints about unrelated products) or a controlled test to separate them",
        ],
        correctIndex: 3,
        explanation: "When two changes happen at once, a before-and-after comparison cannot tell you which one worked. Looking at complaint types unaffected by the product fix, or rolling the script out to some teams first, would isolate its effect.",
      },
      {
        id: "psrc-final-q11",
        prompt: "Your team fixed a recurring stock-count error by retraining staff. Three months later the error is back. What does this most likely indicate?",
        options: [
          "Staff are deliberately ignoring the training",
          "The countermeasure was low on the hierarchy; a checklist, system control or error-proofing step is needed, with an owner monitoring the measure",
          "Stock-count errors cannot be prevented",
          "The training was too short and should be repeated",
        ],
        correctIndex: 1,
        explanation: "Training relies on memory and fades, especially with staff turnover. Durable fixes build the right behaviour into the process or system, and someone owns the measure so drift is noticed early.",
      },
      {
        id: "psrc-final-q12",
        prompt: "A manager wants a three-month study before deciding whether to replace a R40/month software subscription used by a team of five, which they could cancel at any time. What is the best advice?",
        options: [
          "Agree, because all decisions deserve rigorous analysis",
          "Hand the decision to the IT department",
          "Make a quick, reasonable decision and review it in a month; the cost is low and the decision is easily reversed",
          "Commission a decision matrix with at least six criteria",
        ],
        correctIndex: 2,
        explanation: "Analysis effort should match the cost of being wrong. A low-cost, easily reversed decision warrants a quick judgement and a review, not a lengthy study. Over-analysis has its own cost in time and delay.",
      },
    ],
  },
};

export default course;
