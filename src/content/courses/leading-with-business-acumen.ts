import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "leading-with-business-acumen",
  description: `Most managers are promoted because they were good at the work. Then they discover that the job has changed: they are now expected to deliver business results through other people, explain strategy they did not write, defend budgets, choose between competing priorities and keep a team motivated while the targets move. Personal business acumen is no longer enough. The question becomes whether **your team** understands how its work connects to results, and whether it makes good commercial decisions when you are not in the room.

**Leading with Business Acumen** is an advanced course for leaders who want to close that gap. You will learn to understand and explain your team's economics, cascade company goals into team objectives and KPIs that drive the right behaviour, build commercial understanding in your people through open-book habits and coaching, and run a monthly team business review that turns numbers into decisions. The final module covers trade-offs, representing your team to senior leadership and sustaining a commercially minded culture.

The course draws on well-known tools such as OKRs, the balanced scorecard, leading and lagging indicators and decision rights, explained in practical terms and applied to realistic situations in South African and international organisations. Each module includes demanding scenarios, worked examples in rand and templates you can use with your own team the following week. It assumes you already have a working grasp of basic financial concepts such as revenue, margin and budget; it focuses on what you do with them as a leader.`,
  outcomes: [
    "Explain your team's economics: what it costs, what value it creates and which levers move results",
    "Cascade organisational goals into clear team objectives and individual priorities",
    "Design a balanced set of leading and lagging KPIs that drive the right behaviour and resist gaming",
    "Build commercial understanding in your team through open-book habits, line of sight and coaching",
    "Delegate commercial decisions with clear decision rights and guardrails",
    "Run a monthly team business review that turns performance data into decisions and actions",
    "Make and communicate trade-offs, and represent your team's case to senior leadership in commercial terms",
  ],
  audience: [
    "Managers and team leaders who want their teams to connect day-to-day work to business results",
    "Experienced specialists stepping into leadership who need to lead commercially, not just technically",
    "Heads of department preparing budgets, business plans and performance reviews",
    "High-potential professionals preparing for broader leadership roles",
  ],
  modules: [
    // MODULE 1
    {
      id: "the-commercial-leader",
      title: "The Commercial Leader",
      summary: "Leading with business acumen means translating strategy into team action and understanding your team's own economics. This module defines the role and helps you build a clear picture of the value your team creates and what it costs.",
      lessons: [
        {
          id: "from-managing-work-to-leading-results",
          title: "From managing work to leading results",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A team leader who manages work asks: "Is everything getting done?" A commercial leader asks: "Is what we are doing creating the most value for the business, and does my team know why?" The difference sounds subtle, but it changes almost everything about how you spend your time.

Commercial leaders play three roles at once. They are **translators**, turning company strategy and financial targets into goals and decisions that make sense at team level. They are **teachers**, building the commercial understanding of their people so that good decisions happen without constant escalation. And they are **advocates**, representing their team's contribution, needs and trade-offs to senior leadership in language that leadership understands.`,
            },
            {
              type: "table",
              caption: "Managing work versus leading results",
              headers: ["Area", "Managing work", "Leading results"],
              rows: [
                ["Goals", "Passes on targets from above", "Explains why targets matter and how the team affects them"],
                ["Information", "Shares on a need-to-know basis", "Shares the numbers that matter and helps people interpret them"],
                ["Decisions", "Makes most decisions personally", "Delegates decisions with clear guardrails and builds judgement"],
                ["Meetings", "Status updates on tasks", "Reviews results, causes and actions"],
                ["Upward", "Asks for more resources", "Makes a commercial case and offers trade-offs"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Line of sight",
              md: `Research on employee engagement consistently finds that people perform better when they can see how their own work contributes to organisational goals. This 'line of sight' does not happen automatically. It is created, or not, by the immediate manager.`,
            },
            {
              type: "text",
              md: `The shift also changes how you measure your own success. Your output is no longer your personal work; it is **the results of your team and the capability you build in it**. A useful test is to imagine you are away for a month. Would your team still make sensible commercial decisions: prioritise the right customers, control costs, escalate the right issues? If not, your leadership work is unfinished.

This course follows the three roles. Module 2 covers translation (goals and KPIs). Module 3 covers teaching (building commercial understanding). Module 4 covers the team business review, where all three roles come together. Module 5 covers advocacy and trade-offs.`,
            },
            {
              type: "scenario",
              title: "The new head of customer service",
              situation: `Rania Haddad has just been promoted to head of customer service at Siyaya Telecom, a fictional fibre provider, leading 45 agents and four team leaders. She was the best team leader in the department. In her first month, she spends most of her time personally resolving escalated complaints and reviewing call recordings. The COO asks her to present a plan to reduce customer churn, which has risen from 1.4% to 1.9% a month.`,
              question: "What should Rania prioritise?",
              options: [
                { text: "Keep handling escalations personally so customers get the best service while she settles in.", quality: "poor", feedback: `Her personal skill is valuable, but at this level it does not scale. She is spending her time as a super-agent while the business problem, rising churn, goes unanalysed.` },
                { text: "Understand the churn economics with finance and the data team, share the picture with her team leaders, and agree with them which drivers the service team can influence and how they will track them.", quality: "best", feedback: `She steps into the translator and teacher roles. Understanding the economics (each 0.1% of monthly churn may be worth millions in annual revenue), then building her team leaders' understanding, creates a plan that the whole department can act on.` },
                { text: "Commission a consultant to analyse churn and recommend a plan.", quality: "ok", feedback: `External help can be useful, but outsourcing the thinking means she and her team will not build the understanding needed to sustain improvements.` },
                { text: "Set every agent a target to reduce churn on their calls by 25%.", quality: "poor", feedback: `A target with no understanding of the drivers, and no way for individual agents to measure their own churn impact, is likely to be ignored or gamed.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-three-roles",
              prompt: "Rate yourself from 1 to 5 as a translator, teacher and advocate. Which role gets least of your time today, and what would change if you invested more in it?",
            },
            {
              type: "takeaways",
              items: [
                "Commercial leaders are translators, teachers and advocates.",
                "Your success is your team's results and the capability you build, not your personal output.",
                "Line of sight between daily work and organisational goals is created by the immediate manager.",
                "Test: would your team make sound commercial decisions if you were away for a month?",
              ],
            },
          ],
        },
        {
          id: "your-teams-economics",
          title: "Understanding your team's economics",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `Every team has economics, whether or not it has its own profit and loss statement. It consumes resources (salaries, systems, space, management attention) and it creates value (revenue, margin, cost savings, risk reduction, capacity for other teams). Commercial leaders can explain both sides in rand terms, even approximately.

This matters for three reasons. It helps you **prioritise** the work that creates most value. It helps you **defend** your team in budget discussions, because you can describe its contribution rather than its activity. And it helps you **teach** your team, because people can only connect their work to results if someone has drawn the connection.`,
            },
            {
              type: "framework",
              title: "The team economics canvas",
              intro: "Complete these five boxes with your best estimates. Ask finance to help with the figures you are unsure of.",
              steps: [
                { name: "Fully loaded cost", description: "Salaries plus benefits, employer contributions, systems, space and overheads allocated to the team. Fully loaded cost is often 1.3 to 1.6 times basic salaries." },
                { name: "Primary value", description: "The main way the team creates value: revenue won, margin protected, cost avoided, risk reduced, or capacity created for others. Express it in rand where possible." },
                { name: "Value drivers", description: "The three or four operational factors that most influence that value: conversion rate, first-time resolution, cycle time, error rate, utilisation." },
                { name: "Unit economics", description: "The cost and value per unit of work: per order processed, per claim handled, per hire made, per project delivered." },
                { name: "Leverage points", description: "Where a small improvement would create disproportionate value, for example a 1% improvement in a high-volume process." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Worked example: an accounts receivable team",
              md: `Pieter Joubert leads a nine-person accounts receivable team at a building-materials distributor with R2.4 billion annual revenue. **Fully loaded cost:** about R6.3 million a year. **Primary value:** cash collection. Debtors' days are 52; the company borrows at about 11% a year. **Value driver:** each day of debtors equals roughly R6.6 million of revenue tied up (R2.4 billion divided by 365). **Leverage point:** reducing debtors' days from 52 to 47 releases about R33 million in cash, saving roughly R3.6 million a year in interest, more than half the team's annual cost. Pieter now talks about his team as a cash engine, not a back office.`,
            },
            {
              type: "text",
              md: `Notice what the example does. It does not need perfect numbers. It needs a clear link between something the team controls (how fast invoices are collected) and something the business cares about (cash and interest cost). Once that link is drawn, priorities become clearer: chasing the twenty largest overdue accounts first matters more than clearing the smallest queries.

Support functions such as HR, IT, legal and compliance can do the same. Their value is often in **risk avoided** or **capacity created**: a recruitment team that cuts time-to-hire from 60 to 40 days creates 20 extra productive days per hire; a compliance team that prevents one regulatory penalty may justify its cost for years.`,
            },
            {
              type: "scenario",
              title: "The budget challenge",
              situation: `Sanele Cele leads a five-person learning and development team at a national insurance company. The CFO has asked every support function to justify its budget, with a target of 15% savings. Sanele's team costs about R4.8 million a year fully loaded, plus R3 million in external training spend. Her annual report to date has focused on activity: courses run, attendance and satisfaction scores.`,
              question: "How should Sanele prepare her case?",
              options: [
                { text: "Present the strong satisfaction scores and attendance figures as evidence of value.", quality: "poor", feedback: `Activity and satisfaction measures show the team is busy and liked, not that it creates value. A CFO looking for 15% savings will not find them persuasive.` },
                { text: "Identify the two or three programmes linked to business results, such as onboarding for call-centre agents and its effect on early attrition and time to competence, estimate their value in rand, and propose cutting lower-value spend.", quality: "best", feedback: `She reframes the team in economic terms and offers a trade-off. For example, if better onboarding reduces first-year attrition from 35% to 25% among 200 new agents, and each replacement costs about R60,000, that is R1.2 million a year. Proposing her own cuts to low-value spend builds credibility.` },
                { text: "Argue that training is a long-term investment that cannot be measured in the short term.", quality: "poor", feedback: `Some benefits are hard to measure, but this argument sounds like an excuse and leaves her budget exposed. Many training outcomes can be at least approximately linked to results.` },
                { text: "Offer the full 15% saving by cutting external training spend across the board.", quality: "ok", feedback: `Cooperative, but an across-the-board cut may remove her highest-value programmes along with the lowest. A targeted proposal protects what matters.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-team-canvas",
              prompt: "Complete the team economics canvas for your team. What is your best estimate of the team's fully loaded cost and its primary value in rand? Which leverage point stands out?",
            },
            {
              type: "takeaways",
              items: [
                "Every team has economics: fully loaded cost on one side and value created on the other.",
                "Map the value drivers and unit economics that connect your team's work to business results.",
                "Approximate numbers with a clear causal link are far more useful than precise activity statistics.",
                "Support teams create value through risk avoided and capacity created; express it in rand.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "lba-m1-q1",
          prompt: "Which of these best describes the 'translator' role of a commercial leader?",
          options: [
            "Representing the team's needs to senior leadership",
            "Teaching the team to read financial statements",
            "Turning company strategy and targets into goals and decisions that make sense at team level",
            "Translating documents for international colleagues",
          ],
          correctIndex: 2,
          explanation: "Translators bridge strategy and daily work. Without this bridge, targets feel arbitrary and people cannot see how their work contributes.",
        },
        {
          id: "lba-m1-q2",
          prompt: "A team's basic salaries total R4 million. Which is the most realistic estimate of fully loaded cost?",
          options: ["R5.2 million to R6.4 million", "R4 million", "R3.5 million", "R12 million"],
          correctIndex: 0,
          explanation: "Fully loaded cost typically adds benefits, employer contributions, systems, space and overheads, often 1.3 to 1.6 times basic salaries.",
        },
        {
          id: "lba-m1-q3",
          prompt: "A company has R1.8 billion in annual revenue. Roughly how much cash is released by reducing debtors' days by 4?",
          options: ["About R4.9 million", "About R72 million", "About R1.8 million", "About R20 million"],
          correctIndex: 3,
          explanation: "One day of revenue is about R1.8 billion divided by 365, roughly R4.9 million. Four days is about R20 million in cash released.",
        },
        {
          id: "lba-m1-q4",
          prompt: "Which statement is the strongest evidence of a support team's value in a budget discussion?",
          options: [
            "The team ran 120 workshops with 95% satisfaction",
            "Improved onboarding reduced first-year attrition by 10 points, saving about R1.2 million in replacement costs",
            "The team works long hours and is always busy",
            "Other companies have larger teams",
          ],
          correctIndex: 1,
          explanation: "It links the team's work to a business result and expresses it in rand. Activity and effort measures do not show value.",
        },
      ],
    },
    // MODULE 2
    {
      id: "cascading-goals-and-kpis",
      title: "Cascading Goals into Team KPIs",
      summary: "Company goals only drive performance when they are translated into clear team objectives and balanced measures. This module covers cascading goals, OKRs, leading and lagging indicators, and designing KPIs that resist gaming.",
      lessons: [
        {
          id: "from-strategy-to-team-goals",
          title: "From strategy to team goals",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `Strategy documents tend to speak in broad terms: "grow market share in the mid-market segment", "improve operational efficiency", "become the most trusted brand in our category". These statements are necessary, but no one can act on them directly. Somewhere between the boardroom and the front line, they must become specific goals that a team can own.

That translation is called **cascading**. Done badly, it becomes a process of copying the company's targets down the hierarchy and dividing them up, which leaves teams with numbers they cannot influence. Done well, it is a conversation about **how each team contributes** to the company's goals, given what it actually controls.`,
            },
            {
              type: "framework",
              title: "A four-step goal cascade",
              steps: [
                { name: "1. Understand the company goal", description: "Know the goal, the reason behind it and how it will be measured. Ask: what problem is leadership solving? What would success look like in a year?" },
                { name: "2. Identify your team's contribution", description: "Ask: which parts of this goal can my team genuinely influence? Through what drivers? A logistics team cannot set prices, but it can influence delivery reliability, which affects retention." },
                { name: "3. Set team objectives", description: "Write two to four objectives that express that contribution. Each needs a clear owner, a measure and a target. Fewer objectives get more focus." },
                { name: "4. Connect to individuals", description: "Agree with each person how their work supports the team objectives. Not everyone needs a separate metric, but everyone should be able to explain the link." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Cascading a growth goal",
              md: `**Company goal (Amandla Foods, a fictional FMCG business):** grow revenue in the convenience channel by 20% to R900 million. **Sales team:** add 400 new convenience stores and increase average order value by 8%. **Supply chain team:** achieve 98% on-time, in-full delivery to convenience customers, since small stores have little storage and switch suppliers after stock-outs. **Marketing team:** launch two convenience-sized pack formats by Q2. **Finance team:** set up credit terms for new small-store customers within 48 hours. Each team owns a different contribution to the same goal.`,
            },
            {
              type: "text",
              md: `**OKRs** (objectives and key results) are a popular format for cascaded goals, used by companies of all sizes. An **objective** is a qualitative statement of what you want to achieve: "Make delivery a reason convenience stores choose us." **Key results** are two to four measurable outcomes that show whether you got there: "On-time, in-full rate rises from 91% to 98%", "Stock-out complaints fall by half", "Store satisfaction with delivery reaches 8 out of 10".

Good OKRs describe outcomes, not activities. "Run three training sessions" is an activity. "Reduce picking errors from 2% to 0.5%" is a result. Many organisations also separate committed OKRs, which must be met, from aspirational ones, where achieving 70% is a good outcome. Be clear which kind you are setting.`,
            },
            {
              type: "scenario",
              title: "The cascaded number",
              situation: `Kgomotso Phiri manages the procurement team at a hospital group. The executive committee has set a company-wide goal to reduce operating costs by R120 million over two years. Her director has simply allocated her team a target of "R18 million in procurement savings" without further discussion. Kgomotso suspects about R10 million is realistic through supplier negotiations, and that the bigger opportunity lies in reducing waste in how wards order and use consumables, which procurement does not control.`,
              question: "What is the best approach?",
              options: [
                { text: "Accept the R18 million target and push suppliers as hard as possible.", quality: "poor", feedback: `Accepting a target she believes is unachievable through her own levers sets the team up for failure and may damage supplier relationships, which in healthcare can affect quality and supply security.` },
                { text: "Refuse the target as unrealistic.", quality: "poor", feedback: `Refusing without an alternative positions her as obstructive. Her director has a real cost goal to meet and needs a constructive response.` },
                { text: "Propose a revised cascade: a procurement-owned target of about R10 million from negotiations, plus a joint target with nursing and ward managers for consumables waste, with procurement providing data and standardised products.", quality: "best", feedback: `This follows the cascade logic: identify the contribution her team can genuinely influence, and connect it to other teams where the bigger lever lies. It shows commercial thinking and is more likely to deliver the full saving.` },
                { text: "Accept the target publicly but privately plan to deliver R10 million.", quality: "ok", feedback: `Realistic in private, but it sets up a predictable surprise for her director. Transparency now is better than a missed number later.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-cascade",
              prompt: "Pick one of your organisation's top goals for this year. Through which drivers can your team genuinely influence it? Draft one team objective with two or three key results.",
            },
            {
              type: "takeaways",
              items: [
                "Cascading means agreeing how each team contributes, not just dividing up the company's numbers.",
                "Follow four steps: understand the goal, identify your contribution, set team objectives, connect to individuals.",
                "OKRs pair a qualitative objective with measurable key results that describe outcomes, not activities.",
                "When a cascaded target does not match your levers, propose a better cascade rather than accepting or refusing.",
              ],
            },
          ],
        },
        {
          id: "leading-and-lagging-indicators",
          title: "Leading and lagging indicators",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Most business targets are **lagging indicators**: revenue, profit, customer churn, staff turnover, safety incidents. They tell you what has already happened. They are essential for accountability, but by the time they move, it is often too late to change the outcome for that period.

**Leading indicators** measure the activities and conditions that predict future results: qualified sales pipeline, first-call resolution, on-time delivery, training completion, near-miss reports. They are less certain but far more actionable. A team that only tracks lagging indicators is driving by looking in the rear-view mirror.`,
            },
            {
              type: "table",
              caption: "Leading and lagging pairs",
              headers: ["Team", "Lagging indicator (result)", "Leading indicator (predictor)"],
              rows: [
                ["Sales", "Revenue against target", "Value of qualified pipeline; proposals issued per week"],
                ["Customer service", "Monthly customer churn", "First-contact resolution rate; complaint response time"],
                ["Operations", "Cost per unit", "Machine downtime; first-pass yield"],
                ["HR", "Staff turnover", "Engagement scores; time to fill critical vacancies"],
                ["Credit control", "Debtors' days", "Value of invoices more than 30 days past due; promises-to-pay kept"],
                ["Safety", "Lost-time injuries", "Near-miss reports; safety observations completed"],
              ],
            },
            {
              type: "framework",
              title: "Finding the right leading indicators",
              steps: [
                { name: "Start from the result", description: "Choose the lagging indicator that matters most for your team's objective." },
                { name: "Ask what predicts it", description: "Which activities or conditions, if they improved this month, would most likely improve the result in the next one to three months?" },
                { name: "Check influence", description: "Can the team actually move this indicator through its own actions? If not, it may be interesting but is not a team KPI." },
                { name: "Test the link", description: "Look at past data. When the leading indicator moved, did the result follow? Refine over time; the first choice is rarely perfect." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Keep the dashboard small",
              md: `A team dashboard with two or three lagging results and three or four leading indicators is usually enough. More than about eight measures and people stop paying attention to any of them.`,
            },
            {
              type: "scenario",
              title: "The missed quarter",
              situation: `Ahmed Khan leads a business-banking sales team in Johannesburg. His team missed its new-lending target by 22% last quarter. His dashboard tracks only lending volumes and revenue, both reported monthly. In the review, he discovers that the number of client meetings fell by a third in the first month of the quarter, during a systems migration, and the pipeline never recovered.`,
              question: "What change would most improve Ahmed's ability to manage performance?",
              options: [
                { text: "Add weekly leading indicators, such as client meetings held and value of qualified applications, alongside the monthly lending results.", quality: "best", feedback: `Tracking meetings and pipeline weekly would have shown the drop in month one, when there was still time to respond. Leading indicators turn surprises into early warnings.` },
                { text: "Increase the lending target next quarter to make up the shortfall.", quality: "poor", feedback: `Raising the target without changing what is measured or managed does not address the cause and is likely to demotivate the team.` },
                { text: "Report lending volumes weekly instead of monthly.", quality: "ok", feedback: `More frequent lagging data helps a little, but loans approved this week reflect activity weeks ago. It still would not have shown the drop in client meetings early enough.` },
                { text: "Ask each banker to explain their individual shortfall.", quality: "poor", feedback: `Individual accountability has a place, but the cause was a team-wide disruption. Blame-focused reviews rarely improve future performance.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-leading-lagging",
              prompt: "List your team's current measures and label each as leading or lagging. Which important result has no leading indicator? Propose one.",
            },
            {
              type: "takeaways",
              items: [
                "Lagging indicators measure results; leading indicators predict them.",
                "Pair each key result with one or two leading indicators the team can influence.",
                "Test whether the leading indicator really predicts the result, and refine it.",
                "Keep the dashboard small: around six to eight measures in total.",
              ],
            },
          ],
        },
        {
          id: "kpis-that-drive-the-right-behaviour",
          title: "KPIs that drive the right behaviour",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Measures change behaviour. That is why we use them, and it is also why they are dangerous. When a single number becomes the target, people find ways to hit the number that do not improve, and sometimes damage, the result it was meant to represent. Economists describe this as **Goodhart's law**: when a measure becomes a target, it ceases to be a good measure.

Examples are everywhere. A call-centre target on average handling time leads agents to rush customers off the phone, increasing repeat calls. A sales target on revenue alone leads to heavy discounting and poor-quality customers. A recruitment target on time-to-hire leads to weaker candidates. In each case, the team hits the KPI while the business suffers.`,
            },
            {
              type: "framework",
              title: "The balanced scorecard, applied to a team",
              intro: "The balanced scorecard, developed in the 1990s by Robert Kaplan and David Norton, balances financial measures with other perspectives. It works well at team level too.",
              steps: [
                { name: "Financial", description: "How does the team affect revenue, cost, margin or cash? Example: cost per order processed." },
                { name: "Customer", description: "How do internal or external customers experience the team's work? Example: on-time delivery or internal customer satisfaction." },
                { name: "Internal process", description: "How efficient and reliable are the team's processes? Example: error rate, cycle time, rework." },
                { name: "Learning and growth", description: "Is the team building the capability for the future? Example: skills coverage, staff retention, improvement ideas implemented." },
              ],
            },
            {
              type: "table",
              caption: "Pairing measures to prevent gaming",
              headers: ["Primary KPI", "Risk if used alone", "Counter-balancing measure"],
              rows: [
                ["Average handling time", "Rushed calls, unresolved issues", "First-contact resolution; repeat-call rate"],
                ["Revenue growth", "Discounting, poor-quality deals", "Gross margin; bad-debt rate"],
                ["Time to hire", "Weaker hires", "Hiring-manager satisfaction; 6-month retention of new hires"],
                ["Cost per unit", "Quality cuts, deferred maintenance", "Defect rate; planned maintenance completed"],
                ["Tickets closed", "Closing without solving", "Reopened-ticket rate; customer rating"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Incentives amplify everything",
              md: `When a KPI is linked to bonuses or commission, both its benefits and its distortions grow. Before attaching money to a measure, ask: "What is the cheapest, laziest or most harmful way someone could hit this?" If the answer is worrying, add a counter-balancing measure or a quality gate.`,
            },
            {
              type: "scenario",
              title: "The productivity bonus",
              situation: `Dimakatso Moloi runs a claims-processing team of 30 at a short-term insurer. To clear a backlog, she introduced a bonus for claims processed per day. Output rose by 25% in two months and the backlog has nearly gone. However, quality checks show the error rate has risen from 3% to 7%, and customer complaints about incorrect settlements are increasing. The bonus is popular with staff.`,
              question: "What should Dimakatso do?",
              options: [
                { text: "Keep the bonus as it is; the backlog is nearly cleared, which was the goal.", quality: "poor", feedback: `Incorrect settlements cost money, damage customer trust and create rework. The KPI has been hit but the business result is deteriorating.` },
                { text: "Remove the bonus immediately.", quality: "ok", feedback: `This stops the distortion, but abruptly removing a popular incentive will hurt morale and may cause output to collapse. Redesigning it is better than scrapping it.` },
                { text: "Increase quality checks to catch more errors.", quality: "ok", feedback: `More checking reduces the harm but adds cost and does not fix the incentive that is causing the errors in the first place.` },
                { text: "Redesign the bonus with the team so it rewards accurate claims processed, with a quality threshold, and explain the cost of errors to customers and the business.", quality: "best", feedback: `Balancing quantity with quality addresses Goodhart's law directly. Involving the team and explaining the economics of errors builds understanding, so people care about accuracy rather than just tolerating a new rule.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-gaming",
              prompt: "For your team's most important KPI, what is the cheapest or most harmful way someone could hit it? What counter-balancing measure would prevent that?",
            },
            {
              type: "takeaways",
              items: [
                "When a measure becomes a target, people may hit the number while damaging the result (Goodhart's law).",
                "Use a balanced set: financial, customer, internal process, and learning and growth.",
                "Pair each primary KPI with a counter-balancing measure.",
                "Before linking money to a measure, ask how it could be gamed.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "lba-m2-q1",
          prompt: "Which is the best example of a well-written key result?",
          options: [
            "Run three training sessions on the new system",
            "Reduce picking errors from 2% to 0.5% by the end of Q3",
            "Improve quality",
            "Work hard to support the sales team",
          ],
          correctIndex: 1,
          explanation: "Good key results describe measurable outcomes with a baseline, target and timeframe. Activities and vague aspirations do not show whether the objective was achieved.",
        },
        {
          id: "lba-m2-q2",
          prompt: "Which of the following is a leading indicator for customer churn?",
          options: [
            "Monthly churn rate",
            "Annual revenue",
            "Number of customers lost last quarter",
            "First-contact resolution rate",
          ],
          correctIndex: 3,
          explanation: "First-contact resolution predicts customer satisfaction and retention. The others are lagging measures of what has already happened.",
        },
        {
          id: "lba-m2-q3",
          prompt: "A call centre targets average handling time and agents start rushing customers off the phone. Which counter-balancing measure best addresses this?",
          options: [
            "First-contact resolution or repeat-call rate",
            "Number of calls answered",
            "Agent attendance",
            "Average handling time by team",
          ],
          correctIndex: 0,
          explanation: "Resolution and repeat-call measures reveal whether faster calls are actually solving customer problems. Without them, speed can be bought at the cost of quality.",
        },
        {
          id: "lba-m2-q4",
          prompt: "Your team is allocated a cost-saving target that is larger than the levers it controls. What is the most commercially sound response?",
          options: [
            "Accept the target and hope for the best",
            "Refuse the target",
            "Propose a revised cascade: a target for what your team controls plus a joint target with the teams that hold the other levers",
            "Accept publicly and plan privately for a lower number",
          ],
          correctIndex: 2,
          explanation: "Cascading should reflect genuine influence. Proposing a joint target shows you understand the full picture and increases the chance the company goal is met.",
        },
      ],
    },
    // MODULE 3
    {
      id: "building-commercial-understanding",
      title: "Building Commercial Understanding in Your Team",
      summary: "Teams make better decisions when they understand the numbers and have clear authority to act. This module covers open-book habits, teaching line of sight, and coaching and delegating commercial judgement.",
      lessons: [
        {
          id: "teaching-the-numbers",
          title: "Teaching the numbers: open-book habits",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Many teams know very little about the economics of the business they work in. They may not know whether the company made a profit last year, what their product's margin is, or what a late delivery actually costs. Managers often assume this information is too complex, too sensitive or simply not interesting to their people.

In practice, most people find it engaging when it is explained well and connected to their work. **Open-book management**, an approach in which managers share key financial and operational information with employees, teach them to understand it and give them a stake in improving it, has been used successfully in companies from small manufacturers to large service firms. You do not need to adopt it wholesale to benefit from its habits.`,
            },
            {
              type: "framework",
              title: "Three open-book habits",
              steps: [
                { name: "Share the critical numbers", description: "Identify the two or three numbers that most reflect your team's contribution, such as cost per order, on-time delivery or gross margin on your product line, and share them regularly and visibly." },
                { name: "Teach the connections", description: "Explain how those numbers are calculated and how the team's actions move them. Use real examples: 'This month's 14 re-deliveries cost us about R42,000. That's roughly the margin on R300,000 of sales.'" },
                { name: "Involve people in improving them", description: "Ask the team for ideas, let them own experiments, and celebrate improvements in the numbers, not just activity." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The R100 sale",
              md: `A useful exercise: ask your team, "If a customer pays us R100, how much is left after we've paid for everything?" Most people guess R30 to R50. In many businesses the real net margin is R5 to R10. Showing the actual breakdown (materials, people, rent, transport, interest, tax) is often a turning point in how a team thinks about waste, discounts and errors. A R500 credit note suddenly looks like R5,000 to R10,000 of sales.`,
            },
            {
              type: "text",
              md: `Be thoughtful about what you share. In listed companies, some information is price-sensitive until published and must not be shared early. Salaries and personal information are confidential. Within those limits, you can usually share more than you think: published results, budget versus actual for your area, unit costs and customer metrics.

Teaching the numbers is not a one-off workshop. It is a rhythm: a few minutes in every team meeting on what moved and why, a short explanation whenever a new metric appears, and patient repetition until the language becomes natural.`,
            },
            {
              type: "scenario",
              title: "Margin and the discount culture",
              situation: `Zodwa Ntuli manages twelve sales consultants at a fictional office-furniture supplier, Office Workspace SA. Gross margin on her team's sales has fallen from 34% to 28% in a year. Analysis shows consultants are routinely giving 10% to 15% discounts to close deals, often when customers have not asked for them. Consultants are paid commission on revenue. Most of them have never seen a margin figure.`,
              question: "What should Zodwa do first?",
              options: [
                { text: "Ban discounts above 5% without her approval.", quality: "ok", feedback: `A control may be needed, but on its own it treats the symptom. Consultants who don't understand margin will see it as bureaucracy and look for workarounds.` },
                { text: "Run a session showing the team how margin works using real deals, for example how a 10% discount on a 34% margin deal cuts the profit by nearly a third, and ask them to help design a better discount approach.", quality: "best", feedback: `Teaching the connection between discounts and profit changes how consultants think. Involving them in redesigning the approach builds ownership. Zodwa may also need to raise the commission structure with leadership, since paying on revenue alone encourages discounting.` },
                { text: "Lower commission rates to compensate for the lost margin.", quality: "poor", feedback: `This punishes the team without explaining the problem and is likely to hurt morale and retention. It also does not stop the discounting.` },
                { text: "Report the margin decline to her director and ask for guidance.", quality: "poor", feedback: `Her director should know, but this is squarely within Zodwa's leadership role. Arriving with a diagnosis and a plan is far better than escalating the problem alone.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-critical-numbers",
              prompt: "What are the two or three critical numbers for your team? Does every team member know them and understand how their work moves them? How will you start teaching them this month?",
            },
            {
              type: "takeaways",
              items: [
                "Most people find business numbers engaging when they are explained well and linked to their work.",
                "Share the critical numbers, teach the connections and involve people in improving them.",
                "Respect price-sensitive and personal information, but share more than you think within those limits.",
                "Teaching the numbers is a regular rhythm, not a one-off session.",
              ],
            },
          ],
        },
        {
          id: "coaching-commercial-judgement",
          title: "Coaching and delegating commercial judgement",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `Understanding the numbers is the foundation. The goal is **judgement**: the ability to make sound commercial decisions in situations no policy anticipated. A customer asks for a special arrangement. A supplier offers a deal with strings attached. A project overruns and someone must decide whether to cut scope or ask for more budget. If every one of these decisions comes to you, your team will never grow and you will become the bottleneck.

Judgement grows through practice with feedback. Your role is to create safe opportunities to practise, through clear decision rights, and to coach people through decisions rather than make them yourself.`,
            },
            {
              type: "framework",
              title: "Decision rights with guardrails",
              intro: "Agree with your team which decisions sit at which level. Review and widen the boundaries as judgement develops.",
              steps: [
                { name: "Decide and act", description: "Within clear guardrails, the person decides without consulting you. Example: approve customer credits up to R5,000 where the error was ours." },
                { name: "Decide and inform", description: "The person decides, then tells you. Example: discounts up to 7% on orders above R100,000, logged with a reason." },
                { name: "Recommend and agree", description: "The person analyses and recommends; you agree before action. Example: changes to a key customer's contract terms." },
                { name: "Escalate", description: "The decision sits above you or involves significant risk. Example: anything affecting regulatory compliance or more than R1 million." },
              ],
            },
            {
              type: "table",
              caption: "Coaching questions that build commercial judgement",
              headers: ["Purpose", "Question"],
              rows: [
                ["Clarify the goal", "What are we trying to achieve for the customer and for the business?"],
                ["Size the stakes", "What is this worth, and what does it cost us, roughly in rand?"],
                ["Widen options", "What are two other ways we could handle this?"],
                ["Test consequences", "If we do this for this customer, what precedent does it set?"],
                ["Check risk", "What could go wrong, and how would we know early?"],
                ["Build ownership", "What would you recommend, and why?"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Resist the urge to answer",
              md: `When someone brings you a decision, ask "What do you recommend?" before offering your view. Even if you would have decided differently, let them proceed when the risk is acceptable and the difference is a matter of judgement. Review afterwards what happened and what they learned.`,
            },
            {
              type: "scenario",
              title: "The bottleneck manager",
              situation: `Tom Henderson is operations manager at a fictional logistics company, TransKaroo, in Gqeberha. His six shift supervisors bring almost every non-routine decision to him: whether to approve overtime, how to handle a damaged consignment, whether to accept a late booking from a key customer. Tom is working 60-hour weeks and decisions wait when he is in meetings. The supervisors are experienced but say they "don't want to get it wrong".`,
              question: "What is the most effective way for Tom to change this?",
              options: [
                { text: "Tell supervisors to make their own decisions from now on.", quality: "poor", feedback: `Without clear guardrails, supervisors who are already worried about getting it wrong will either keep escalating or make inconsistent decisions. The fear needs to be addressed, not dismissed.` },
                { text: "Agree written decision rights with the supervisors for the most common decisions, with rand limits and simple criteria, coach them through the first few, and review outcomes together monthly.", quality: "best", feedback: `Clear boundaries reduce the fear of getting it wrong, coaching builds judgement, and regular reviews allow boundaries to widen as trust grows. This frees Tom and speeds up decisions.` },
                { text: "Hire an assistant manager to handle the decisions.", quality: "ok", feedback: `It may relieve Tom's workload, but it moves the bottleneck rather than removing it, adds cost, and does not develop the supervisors' judgement.` },
                { text: "Create a detailed policy manual covering every possible decision.", quality: "ok", feedback: `Some written guidance helps, but no manual covers every situation. Over-detailed rules can reduce judgement further, because people stop thinking and look for the rule.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-decision-rights",
              prompt: "List five decisions your team regularly brings to you. For each, which decision-rights level should it sit at, and what guardrails would make you comfortable delegating it?",
            },
            {
              type: "takeaways",
              items: [
                "The goal is commercial judgement, which grows through practice with feedback.",
                "Agree decision rights at four levels: decide and act, decide and inform, recommend and agree, escalate.",
                "Use coaching questions about goals, stakes, options, precedent, risk and recommendations.",
                "Ask for a recommendation before giving your view, and widen boundaries as trust grows.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "lba-m3-q1",
          prompt: "A business has a net margin of about 8%. A team member issues a R2,000 credit note for an avoidable error. Roughly how much additional revenue is needed to replace that profit?",
          options: ["R2,000", "R16,000", "R8,000", "R25,000"],
          correctIndex: 3,
          explanation: "At 8% net margin, each R1 of profit needs about R12.50 of revenue. R2,000 of lost profit therefore needs about R25,000 of sales to replace.",
        },
        {
          id: "lba-m3-q2",
          prompt: "Which is an appropriate limit on sharing numbers with your team?",
          options: [
            "Never share any financial information",
            "Share only after the annual results are published",
            "Do not share price-sensitive information before publication, or confidential personal information such as salaries",
            "Share everything, including individual salaries, for full transparency",
          ],
          correctIndex: 2,
          explanation: "Open-book habits work within sensible limits. Price-sensitive and personal information must be protected; most operational and budget information can be shared.",
        },
        {
          id: "lba-m3-q3",
          prompt: "Under a 'decide and inform' decision right, what does the team member do?",
          options: [
            "Make a recommendation and wait for approval",
            "Make the decision, then tell the manager",
            "Escalate the decision to senior leadership",
            "Make the decision without telling anyone",
          ],
          correctIndex: 1,
          explanation: "'Decide and inform' gives the team member authority while keeping the manager aware, which supports both speed and oversight.",
        },
        {
          id: "lba-m3-q4",
          prompt: "A team member asks whether to give a customer a special payment arrangement. What is the best coaching response?",
          options: [
            "'What do you recommend, and what would it be worth and cost us?'",
            "'No, we don't do that.'",
            "'Yes, whatever keeps the customer happy.'",
            "'Let me think about it and get back to you.'",
          ],
          correctIndex: 0,
          explanation: "Asking for a recommendation and the commercial stakes builds the team member's judgement and ownership, rather than making them dependent on you.",
        },
      ],
    },
    // MODULE 4
    {
      id: "the-team-business-review",
      title: "Running the Team Business Review",
      summary: "A monthly team business review is where translation, teaching and accountability come together. This module shows how to design the review and how to facilitate it so it produces decisions and actions, not just updates.",
      lessons: [
        {
          id: "designing-the-review",
          title: "Designing a team business review",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Most team meetings are status updates: each person describes what they have been doing, the manager asks a few questions and everyone returns to work. Useful information is exchanged, but very little is decided, and the connection to business results is rarely made.

A **team business review** is different. It is a regular, structured meeting, usually monthly, in which the team looks at its results against its objectives, understands the reasons behind them, and agrees what to do next. It is one of the most powerful habits a commercial leader can build, because it makes the link between work and results visible every month and trains the team to think commercially.`,
            },
            {
              type: "framework",
              title: "A 60-minute team business review agenda",
              steps: [
                { name: "1. Context (5 min)", description: "What is happening in the business and market that affects us? One or two points from company results, customers or competitors." },
                { name: "2. Scorecard (15 min)", description: "Review the team's key results and leading indicators against target, using a one-page dashboard. Focus on trends, not single data points." },
                { name: "3. Deep dive (20 min)", description: "Pick one or two measures that are off track or improving unexpectedly, and explore why. A team member who owns the area leads this section." },
                { name: "4. Decisions and actions (15 min)", description: "Agree specific actions, owners and dates. Decide what to stop, start or change. Escalate what needs support from outside the team." },
                { name: "5. Check-out (5 min)", description: "Review the actions agreed, and note what to bring to next month's review." },
              ],
            },
            {
              type: "table",
              caption: "Example one-page scorecard: a regional distribution team",
              headers: ["Measure", "Type", "Target", "This month", "3-month trend"],
              rows: [
                ["Cost per delivery", "Lagging", "R185", "R192", "Worsening"],
                ["On-time, in-full delivery", "Lagging", "97%", "95.2%", "Stable"],
                ["Vehicle availability", "Leading", "94%", "89%", "Worsening"],
                ["Route plan adherence", "Leading", "90%", "92%", "Improving"],
                ["Safety observations completed", "Leading", "40", "44", "Stable"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Read the scorecard as a story",
              md: `In the example, vehicle availability is falling, which probably explains both rising cost per delivery (hired vehicles, overtime) and slipping on-time performance. One leading indicator explains two lagging results. That is where the deep dive should go.`,
            },
            {
              type: "text",
              md: `A few design choices make a big difference. **Prepare the data in advance** and circulate it a day before, so the meeting is spent on discussion rather than reading. **Rotate ownership** of the deep dive so that team members build analytical and presentation skills. **Keep an action log** and start each review by checking last month's actions; accountability depends on follow-through. And **protect the time**: a review that is regularly cancelled tells the team it does not matter.`,
            },
            {
              type: "scenario",
              title: "The update meeting",
              situation: `Priya Reddy leads a 14-person digital marketing team at a fictional e-commerce retailer, ShopKasi. Her monthly team meeting lasts 90 minutes, during which each person presents a slide on their campaigns and activities. The team's main objective is to increase online revenue from new customers by 30%, but this figure is rarely discussed. Several team members say the meeting is a waste of time.`,
              question: "Which redesign would most improve the meeting?",
              options: [
                { text: "Shorten the meeting to 45 minutes with the same format.", quality: "ok", feedback: `Shorter is better than longer, but the format still focuses on activity, not results. It does not connect the team's work to the revenue objective.` },
                { text: "Replace individual updates with a review of a one-page scorecard on new-customer revenue and its leading indicators, a deep dive into one channel, and agreed actions with owners.", quality: "best", feedback: `This turns an activity update into a business review. The team sees the results that matter, learns to analyse them, and leaves with decisions. Activity updates can move to a shared document.` },
                { text: "Cancel the meeting and replace it with written updates.", quality: "poor", feedback: `Written updates save time, but the team loses the chance to discuss results, learn together and make collective decisions.` },
                { text: "Invite a senior executive to each meeting to increase engagement.", quality: "poor", feedback: `An executive presence may make people prepare more carefully, but it does not fix the format and may make honest discussion of problems harder.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-review-design",
              prompt: "Sketch a one-page scorecard for your team: two or three lagging results and three or four leading indicators, with targets. What would you put on the agenda for the first review?",
            },
            {
              type: "takeaways",
              items: [
                "A team business review looks at results, reasons and decisions, not just activity.",
                "Use a simple agenda: context, scorecard, deep dive, decisions and actions, check-out.",
                "Read the scorecard as a story; leading indicators often explain lagging results.",
                "Circulate data in advance, rotate deep-dive ownership, track actions and protect the time.",
              ],
            },
          ],
        },
        {
          id: "facilitating-for-action",
          title: "Facilitating a review that drives action",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The design of the review matters, but its success depends on how it is facilitated. The biggest risk is that the review becomes either a **blame session**, where people defend their numbers and hide problems, or a **comfort session**, where poor results are noted politely and nothing changes. Both waste the opportunity.

The aim is a meeting where people bring bad news early, explore causes honestly and leave committed to specific actions. That requires a leader who is curious about problems, rigorous about follow-through, and consistent in how they respond.`,
            },
            {
              type: "framework",
              title: "The 'what, so what, now what' discussion",
              intro: "Use this sequence for every measure that is off track.",
              steps: [
                { name: "What happened?", description: "The facts: the number, the trend, how it compares with target and last year. Separate the data from interpretations." },
                { name: "So what?", description: "Why it matters: the impact on customers, cost, revenue or other teams, sized in rand where possible. And the likely causes, tested with evidence, not assumed." },
                { name: "Now what?", description: "The response: specific actions with owners and dates, what support is needed, and how we will know whether it is working." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Respond to bad news with curiosity",
              md: `The first time someone brings a red number to the review, your reaction will be remembered. "Thanks for flagging this early. Walk us through what you think is driving it" signals that honesty is valued. Irritation signals that the safest strategy is to hide problems until they can no longer be hidden.`,
            },
            {
              type: "table",
              caption: "Common facilitation problems and responses",
              headers: ["Problem", "Response"],
              rows: [
                ["Discussion drifts into detail", "'Let's take that offline. What's the decision we need today?'"],
                ["Someone blames another team", "'What part of this can we influence? What do we need from them?'"],
                ["Actions are vague ('look into it')", "'What exactly will you do, by when, and what will you bring back?'"],
                ["The same issue appears every month", "'This is the third month. What's different about our approach this time, or do we need to escalate?'"],
                ["Only the manager speaks", "Ask the deep-dive owner to lead, and ask quieter members for their view first"],
              ],
            },
            {
              type: "scenario",
              title: "Third month in the red",
              situation: `Busi Radebe leads a regional operations team at a fictional quick-service restaurant chain, Shisa Grill. For the third month in a row, food waste is above target: 6.8% of food cost against a target of 4%, costing about R140,000 a month across her 22 stores. Each month, the store-support manager, Johan Steyn, explains that it is due to inaccurate sales forecasts from head office, and promises to "keep an eye on it". Other team members have started to roll their eyes.`,
              question: "How should Busi handle the item this month?",
              options: [
                { text: "Accept Johan's explanation; the forecasts are head office's responsibility.", quality: "poor", feedback: `Accepting the same explanation for a third month signals that missing target is fine as long as you can point elsewhere. The team is already noticing.` },
                { text: "Criticise Johan in the meeting for failing to fix the problem.", quality: "poor", feedback: `Public criticism will make Johan, and others, more defensive and less likely to raise problems honestly in future. Raise concerns about his ownership privately.` },
                { text: "Escalate the forecasting issue to head office immediately and remove the item from the review until it is fixed.", quality: "ok", feedback: `Escalation may be needed, but removing the item lets the team off the hook for the parts it controls, such as prep practices and portion control.` },
                { text: "Use 'what, so what, now what': test how much of the waste is explained by forecasts versus store practices, agree specific actions on the controllable part with dates, and escalate the forecast issue with evidence.", quality: "best", feedback: `This separates what the team controls from what it does not, insists on specific actions and gives the escalation a stronger case. It holds Johan accountable without humiliating him.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-facilitation",
              prompt: "Think about how you respond when someone brings you a red number. What would your team say your typical reaction is? What one change would make it easier for them to raise problems early?",
            },
            {
              type: "takeaways",
              items: [
                "Avoid both blame sessions and comfort sessions; aim for honest diagnosis and committed action.",
                "Use 'what, so what, now what' for every measure that is off track.",
                "Respond to bad news with curiosity, especially the first time.",
                "Insist on specific actions, separate what the team controls from what it does not, and escalate with evidence.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "lba-m4-q1",
          prompt: "What most distinguishes a team business review from a status update meeting?",
          options: [
            "It focuses on results against objectives, the reasons behind them and decisions on what to do next",
            "It is longer",
            "It involves senior executives",
            "Each person presents their activities",
          ],
          correctIndex: 0,
          explanation: "A business review connects work to results and produces decisions. Status updates exchange information about activity but rarely change anything.",
        },
        {
          id: "lba-m4-q2",
          prompt: "On a scorecard, vehicle availability is falling while cost per delivery and late deliveries are rising. Where should the deep dive focus?",
          options: [
            "Cost per delivery, because it is a financial measure",
            "Vehicle availability, because it likely explains both lagging results",
            "Late deliveries, because customers notice them",
            "All three equally",
          ],
          correctIndex: 1,
          explanation: "Reading the scorecard as a story shows that one leading indicator probably drives both lagging results. Fixing the cause addresses both.",
        },
        {
          id: "lba-m4-q3",
          prompt: "A team member agrees to 'look into' a problem. What is the best facilitation response?",
          options: [
            "Thank them and move on",
            "Assign the action to someone else",
            "Ask what exactly they will do, by when, and what they will bring back",
            "Note it in the minutes",
          ],
          correctIndex: 2,
          explanation: "Vague actions rarely get done. Specific actions with dates and deliverables make follow-through, and next month's review, meaningful.",
        },
        {
          id: "lba-m4-q4",
          prompt: "The same issue appears in the review for the third month running, with the same explanation. What is the best approach?",
          options: [
            "Accept the explanation again",
            "Remove the issue from the agenda",
            "Criticise the owner publicly",
            "Separate the controllable from the uncontrollable parts, agree specific actions and escalate with evidence if needed",
          ],
          correctIndex: 3,
          explanation: "Repeated issues need a different approach. Distinguishing what the team can influence and escalating the rest with evidence breaks the cycle without blame.",
        },
      ],
    },
    // MODULE 5
    {
      id: "trade-offs-and-advocacy",
      title: "Trade-offs, Advocacy and a Commercial Culture",
      summary: "Commercial leaders make trade-offs visible, represent their team's case to senior leadership in commercial terms and build a culture that lasts. This final module brings the course together.",
      lessons: [
        {
          id: "making-trade-offs-visible",
          title: "Making trade-offs visible",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Every team has more demands than capacity. Requests arrive from customers, senior leaders, other departments and your own improvement ideas. Weak leaders try to do everything, spreading effort thinly and delivering little well. Or they say yes to whoever shouts loudest. Commercial leaders **make trade-offs visible**: they show the options, their value and their cost, and they agree priorities explicitly.

This protects the team from overload, improves results by concentrating effort, and builds trust with stakeholders, who may not like every decision but can see how it was made.`,
            },
            {
              type: "framework",
              title: "The value-effort-risk prioritisation",
              intro: "Score each significant piece of work or request quickly, then discuss the results with your team and stakeholders.",
              steps: [
                { name: "Value", description: "What is the commercial benefit, in rand or in strategic terms? Revenue, cost saving, cash, risk reduced, customer impact. High, medium or low." },
                { name: "Effort", description: "How much team capacity does it take, including hidden effort such as coordination and change management? Express it in person-weeks if possible." },
                { name: "Risk and urgency", description: "What happens if we delay it? Is there a regulatory deadline, a customer commitment, or a risk that grows over time?" },
                { name: "Fit", description: "How directly does it support our team objectives and company goals? Work that scores well but does not fit should be questioned." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A visible trade-off",
              md: `Lindiwe Mokoena, head of IT applications at a mid-sized insurer, receives five project requests for Q3 but has capacity for three. She builds a one-page table showing value, effort, risk and fit for each and presents it to the executive committee: "We can do A, B and C, which together are worth about R9 million in annual savings and meet the regulatory deadline in November. D and E would wait until Q4. If D is more important to you than B, we can swap them, but not add it." The committee swaps one project and agrees the plan in 15 minutes.`,
            },
            {
              type: "text",
              md: `A practical phrase for saying no without refusing is: **"Yes, and here is what it would replace."** It shifts the conversation from whether your team should do something to what the organisation values most. Most senior leaders appreciate this, because it gives them the information they need to decide.

Two warnings. First, revisit priorities regularly; a trade-off made in January may be wrong by April. Second, protect a small amount of capacity, perhaps 10% to 15%, for urgent, unplanned work. Without it, every surprise becomes a crisis.`,
            },
            {
              type: "scenario",
              title: "The CEO's pet project",
              situation: `Mandla Ngcobo leads a six-person data analytics team at a fictional retail group, Ubuntu Retail. His team is fully committed to two projects: a stock-optimisation model expected to release about R25 million of working capital, and a regulatory reporting upgrade due in two months. The CEO's office now asks the team to build a customer-sentiment dashboard for the CEO's upcoming investor presentation in five weeks.`,
              question: "What should Mandla do?",
              options: [
                { text: "Agree immediately; it is a request from the CEO's office.", quality: "poor", feedback: `Saying yes without showing the impact risks delaying a R25 million benefit or a regulatory deadline. The CEO's office may not know what it is displacing.` },
                { text: "Decline, explaining that the team is at capacity.", quality: "poor", feedback: `A flat refusal to the CEO's office damages relationships and ignores the possibility that the dashboard really is the higher priority.` },
                { text: "Show the CEO's office the trade-off: what the dashboard would require, what it would delay and the cost of that delay, and offer options such as a simpler version, a later date or a short-term external resource.", quality: "best", feedback: `This makes the trade-off visible and lets the people with authority decide. Offering options, including a lighter version that could meet the presentation need, shows commercial maturity and willingness to help.` },
                { text: "Agree and ask the team to work overtime to deliver everything.", quality: "ok", feedback: `It may work for a short burst, but it risks quality on the regulatory work and burnout in a small team. It also hides the real cost from decision-makers.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-trade-offs",
              prompt: "List your team's current major commitments and requests. Score each for value, effort, risk and fit. If you had to drop one, which would it be, and who needs to agree?",
            },
            {
              type: "takeaways",
              items: [
                "Make trade-offs visible rather than trying to do everything or saying yes to the loudest voice.",
                "Score work for value, effort, risk and urgency, and fit with objectives.",
                "'Yes, and here is what it would replace' turns refusal into a priority discussion.",
                "Revisit priorities regularly and keep some capacity for the unexpected.",
              ],
            },
          ],
        },
        {
          id: "advocating-for-your-team",
          title: "Advocating for your team in commercial terms",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Senior leaders decide where to invest people and money. They weigh many competing requests, usually with limited time and imperfect information. Teams whose leaders speak the language of business results tend to get a fair hearing. Teams whose leaders describe activity, effort and need tend to be seen as costs.

Advocacy is not lobbying for more. It is representing your team's contribution, needs and risks accurately, so that senior leaders can make good decisions. Sometimes that means asking for investment. Sometimes it means proposing savings or flagging a risk before it becomes a problem.`,
            },
            {
              type: "framework",
              title: "The commercial ask",
              intro: "A structure for any request to senior leadership, from a new hire to a system investment.",
              steps: [
                { name: "Business problem or opportunity", description: "Start with what leadership cares about: 'Customer churn in our premium segment has risen to 2.1% a month, costing about R3 million a year in lost revenue.'" },
                { name: "Proposed action", description: "What you want to do, in one or two sentences." },
                { name: "Cost and benefit", description: "The investment required and the expected return, with key assumptions stated. Include a range rather than a single optimistic figure." },
                { name: "Risks and alternatives", description: "What could go wrong, what else you considered, and what happens if nothing is done." },
                { name: "The decision needed", description: "Exactly what you need from them, by when. 'I'm asking for approval for two additional retention specialists from 1 April.'" },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Don't oversell",
              md: `Inflated benefit estimates may win approval once, but they damage your credibility when the results come in below forecast. Senior leaders remember who delivers what they promised. Conservative estimates you exceed build far more trust than optimistic ones you miss.`,
            },
            {
              type: "text",
              md: `Advocacy also runs in the other direction. Leaders must explain decisions from above to their team, including decisions they argued against. Doing this well, explaining the business reasoning honestly while acknowledging the team's concerns, keeps your credibility with both your team and leadership.

Finally, build relationships before you need them. Share your team's results with your senior stakeholders regularly, not only when you want something. A short monthly note with your scorecard and one insight from your business review keeps your team's contribution visible.`,
            },
            {
              type: "scenario",
              title: "The headcount request",
              situation: `Joanne Kariuki, head of customer onboarding at a fintech company in Cape Town, wants two more staff. Her team takes an average of nine days to activate new business clients, and sales data shows about 15% of signed clients cancel before activation, each worth on average R48,000 in first-year revenue. The company signs about 120 clients a month. Two new staff would cost about R1.1 million a year fully loaded. The CFO has said there is "no headcount budget this year".`,
              question: "Which approach is most likely to succeed?",
              options: [
                { text: "Explain that her team is overworked and morale is suffering.", quality: "poor", feedback: `Workload and morale matter, but they do not tell the CFO why this investment beats other uses of the money. With no headcount budget, a needs-based argument will almost certainly fail.` },
                { text: "Wait until next year's budget cycle.", quality: "ok", feedback: `Realistic given the CFO's statement, but she would leave a significant revenue opportunity untouched for months. A strong commercial case may justify an exception.` },
                { text: "Present the commercial ask: about 18 clients a month (roughly R860,000 of first-year revenue) cancel before activation; if two staff cut activation to five days and halve cancellations, the gain is about R5 million a year against R1.1 million in cost, with a three-month trial and a clear measure.", quality: "best", feedback: `This frames the request as an investment with a return, states the assumptions, and reduces the CFO's risk with a trial. Even with conservative assumptions, the case is strong, which is what makes exceptions possible.` },
                { text: "Ask the sales director to lobby the CFO on her behalf.", quality: "ok", feedback: `An ally can help, but without a clear commercial case, lobbying is unlikely to overcome a budget constraint. The case should come first; allies can then support it.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-commercial-ask",
              prompt: "Think of a request you need to make to senior leadership. Draft it using the five parts of the commercial ask. Which part is weakest, and what data would strengthen it?",
            },
            {
              type: "takeaways",
              items: [
                "Advocacy means representing your team's contribution, needs and risks accurately in commercial terms.",
                "Structure requests as a commercial ask: problem, action, cost and benefit, risks and alternatives, decision needed.",
                "Conservative estimates you exceed build more credibility than optimistic ones you miss.",
                "Keep your team's results visible to senior stakeholders before you need something.",
              ],
            },
          ],
        },
        {
          id: "sustaining-a-commercial-culture",
          title: "Sustaining a commercially minded culture",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The tools in this course, team economics, cascaded goals, balanced KPIs, open-book habits, decision rights and the business review, are powerful individually. Their real value comes when they combine into a **culture**: a shared way of thinking in which people routinely ask what things cost, what they are worth and how they affect customers and results.

Culture is built through repetition and consistency. It grows when the same questions are asked in every meeting, when good commercial decisions are recognised, and when the leader's own behaviour matches what they ask of others.`,
            },
            {
              type: "framework",
              title: "Five signs of a commercially minded team",
              steps: [
                { name: "People know the critical numbers", description: "Any team member can name the team's key results and explain how their work affects them." },
                { name: "Decisions are made at the right level", description: "Routine commercial decisions are made confidently within guardrails, and escalations are well prepared." },
                { name: "Bad news travels fast", description: "Problems are raised early in the business review, without fear." },
                { name: "Ideas come with numbers", description: "Improvement suggestions include an estimate of value and cost, however rough." },
                { name: "Commercial and ethical go together", description: "People understand that results achieved the wrong way are not results. Targets never justify cutting corners on customers, safety or integrity." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Recognise the behaviour, not just the result",
              md: `Thank people publicly when they flag a risk early, question a costly assumption or decline a bad deal, not only when they hit a target. What you recognise tells the team what you really value.`,
            },
            {
              type: "text",
              md: `It is also worth planning for your own succession. A commercially minded culture that depends entirely on you will fade when you move on. Develop at least one team member who can run the business review, explain the team economics and represent the team to senior stakeholders. This is good for them, good for the organisation, and good for your own next career step, since leaders who build capability are the ones trusted with larger roles.

Start small. Choose one habit from this course, introduce it consistently for three months, then add the next. Sustained small changes build culture far more effectively than a burst of initiatives.`,
            },
            {
              type: "scenario",
              title: "Results the wrong way",
              situation: `Khaya Mthethwa leads a regional sales team at a fictional building-supplies company, BuildRight. His team has become far more commercially minded over the past year: they track margin, run a strong business review and beat target by 12%. He then learns that one of his best-performing reps has been winning deals by implying that a competitor's product is unsafe, which is untrue. Customers have been switching as a result.`,
              question: "How should Khaya respond?",
              options: [
                { text: "Quietly ask the rep to stop, without making a fuss, to protect team morale and results.", quality: "ok", feedback: `Stopping the behaviour is essential, but handling it quietly misses the chance to reinforce that results must be achieved the right way. It also may not address the legal and reputational risk already created.` },
                { text: "Ignore it; competitors make claims about BuildRight too.", quality: "poor", feedback: `Making false claims about a competitor's safety is dishonest, can create legal liability and damages customer trust when discovered. 'They do it too' is a rationalisation.` },
                { text: "Stop the behaviour immediately, involve HR and legal on any consequences and remedy, and use the situation, without naming individuals, to reinforce with the team that results achieved dishonestly don't count.", quality: "best", feedback: `This protects customers and the company, follows proper process for the individual, and reinforces the culture Khaya wants. A commercially minded culture must also be an ethical one, or it will eventually fail.` },
                { text: "Remove the rep's deals from the team's results so the target figures are accurate.", quality: "poor", feedback: `Adjusting reported results may be needed later, but on its own it doesn't stop the behaviour, address the risk to customers or deal with the individual.` },
              ],
            },
            {
              type: "reflection",
              key: "lba-culture-plan",
              prompt: "Which of the five signs of a commercially minded team is strongest in your team, and which is weakest? Choose one habit from this course to introduce over the next three months, and describe how you will start.",
            },
            {
              type: "takeaways",
              items: [
                "The course's tools combine into a culture through repetition and consistency.",
                "Look for five signs: known numbers, right-level decisions, fast bad news, ideas with numbers, and commercial plus ethical.",
                "Recognise good commercial behaviour, not just results.",
                "Develop a successor and introduce one habit at a time.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "lba-m5-q1",
          prompt: "A senior leader asks your fully committed team to take on an urgent request. What is the best response?",
          options: [
            "Agree and absorb it with overtime",
            "Refuse because the team is at capacity",
            "Show what it would require and what it would displace, and offer options",
            "Agree, then deliver it late",
          ],
          correctIndex: 2,
          explanation: "Making the trade-off visible lets the person with authority decide what matters most, and offering options shows a willingness to help.",
        },
        {
          id: "lba-m5-q2",
          prompt: "In a commercial ask to senior leadership, what should you open with?",
          options: [
            "Your team's workload",
            "The cost of your proposal",
            "A history of the team",
            "The business problem or opportunity that leadership cares about",
          ],
          correctIndex: 3,
          explanation: "Starting with what matters to leadership frames your request as a business decision rather than a departmental need.",
        },
        {
          id: "lba-m5-q3",
          prompt: "Why are conservative benefit estimates often better for your long-term influence?",
          options: [
            "Delivering more than you promised builds credibility for future requests",
            "Senior leaders prefer small numbers",
            "They are easier to calculate",
            "They reduce the amount of analysis required",
          ],
          correctIndex: 0,
          explanation: "Leaders remember whether past promises were kept. Overselling may win one approval but makes future requests harder.",
        },
        {
          id: "lba-m5-q4",
          prompt: "Which is a sign of a commercially minded team culture?",
          options: [
            "Every decision is escalated to the manager for approval",
            "Improvement ideas come with an estimate of value and cost",
            "Problems are only raised once they are resolved",
            "Targets are met by whatever means necessary",
          ],
          correctIndex: 1,
          explanation: "When people routinely attach rough value and cost to ideas, commercial thinking has become habit. The other options describe dependency, hidden problems or an unethical culture.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "lba-final-q1",
        prompt: "A newly promoted manager spends most of her time personally solving her team's hardest problems, while a strategic objective goes unaddressed. What is the core issue?",
        options: [
          "She lacks technical skill",
          "She is operating as a top individual contributor rather than translating, teaching and advocating",
          "Her team is under-resourced",
          "She needs better time-management tools",
        ],
        correctIndex: 1,
        explanation: "At leadership level, personal output does not scale. Her value now lies in building the team's understanding and capability and directing effort at business results.",
      },
      {
        id: "lba-final-q2",
        prompt: "A procurement team is asked to show its value. Which statement best expresses its economics?",
        options: [
          "We processed 4,200 purchase orders this year",
          "We are a team of eight with high engagement",
          "We introduced a new procurement system",
          "Our negotiations saved R14 million against previous prices, about three times our fully loaded cost",
        ],
        correctIndex: 3,
        explanation: "Expressing value in rand and comparing it with the team's cost gives senior leaders a clear picture of contribution. Activity and process facts do not.",
      },
      {
        id: "lba-final-q3",
        prompt: "The company goal is to improve customer retention. You lead the billing team. Which team objective best reflects a good cascade?",
        options: [
          "Reduce billing errors and billing-related complaints, which are a known driver of cancellations",
          "Increase customer retention by 10%",
          "Process all invoices on time",
          "Support the company's retention strategy",
        ],
        correctIndex: 0,
        explanation: "A good cascade identifies the specific driver the team can influence. Copying the company goal or stating vague support does not give the team something to act on.",
      },
      {
        id: "lba-final-q4",
        prompt: "A recruitment team is measured only on time-to-hire. What counter-balancing measure would best prevent gaming?",
        options: [
          "Number of interviews held",
          "Cost per advert",
          "Six-month retention and hiring-manager satisfaction with new hires",
          "Number of CVs received",
        ],
        correctIndex: 2,
        explanation: "Time-to-hire alone can lead to rushed, weaker hires. Retention and satisfaction measures show whether speed is being achieved without sacrificing quality.",
      },
      {
        id: "lba-final-q5",
        prompt: "A sales team missed its quarterly target by 20%. Which addition to its dashboard would most help prevent a repeat surprise?",
        options: [
          "Revenue reported weekly",
          "Annual revenue trend",
          "Weekly qualified pipeline value and number of client meetings",
          "Individual commission earned",
        ],
        correctIndex: 2,
        explanation: "Leading indicators such as pipeline and meetings give early warning while there is still time to act. Lagging measures, even reported more often, arrive too late.",
      },
      {
        id: "lba-final-q6",
        prompt: "Your consultants give large discounts to close deals and margin is falling. They are paid commission on revenue and have never seen margin figures. What should you do first?",
        options: [
          "Teach them how discounts affect margin using real deals, and involve them in redesigning the discount approach",
          "Cut commission rates",
          "Ban all discounts",
          "Ask finance to report margin monthly to senior management",
        ],
        correctIndex: 0,
        explanation: "Understanding changes behaviour more durably than controls alone. Raising the commission design with leadership may also be needed, since revenue-only commission encourages discounting.",
      },
      {
        id: "lba-final-q7",
        prompt: "Supervisors escalate nearly every non-routine decision because they fear getting it wrong. What is the most effective response?",
        options: [
          "Tell them to decide for themselves",
          "Write a policy covering every situation",
          "Hire another manager",
          "Agree clear decision rights with rand limits and criteria, coach the first decisions and review outcomes regularly",
        ],
        correctIndex: 3,
        explanation: "Clear guardrails address the fear, coaching builds judgement, and regular review allows boundaries to widen as trust grows.",
      },
      {
        id: "lba-final-q8",
        prompt: "In a team business review, cost per unit is rising, defect rates are rising and machine downtime has doubled. What should the deep dive focus on?",
        options: [
          "Cost per unit, as it is the financial measure",
          "Machine downtime, since it likely drives both cost and defects",
          "Defect rates, since customers see them",
          "Comparing the team with other plants",
        ],
        correctIndex: 1,
        explanation: "Reading the scorecard as a story points to the leading indicator that explains the lagging results. Fixing downtime is likely to improve both cost and quality.",
      },
      {
        id: "lba-final-q9",
        prompt: "A team member brings an unexpected red number to the review for the first time. Which response best builds a healthy review culture?",
        options: [
          "'Thanks for flagging it early. Walk us through what you think is driving it.'",
          "'How did this happen?'",
          "'We'll discuss this privately later.'",
          "'This needs to be green by next month.'",
        ],
        correctIndex: 0,
        explanation: "The first reaction to bad news shapes whether people raise problems early in future. Curiosity and thanks encourage honesty; blame encourages hiding problems.",
      },
      {
        id: "lba-final-q10",
        prompt: "You need approval for a R2 million system investment. Which opening is strongest?",
        options: [
          "'My team really needs a new system.'",
          "'The current system is old and slow.'",
          "'Manual reconciliation errors cost us about R3.5 million last year in write-offs and rework. A R2 million system would cut them by at least half.'",
          "'Our competitors have better systems.'",
        ],
        correctIndex: 2,
        explanation: "Opening with the business problem, sized in rand, and a credible benefit frames the request as an investment decision.",
      },
      {
        id: "lba-final-q11",
        prompt: "Your team has capacity for three of five requested projects. The CEO's office asks you to add a sixth. What phrase best captures the right approach?",
        options: [
          "'We'll find a way.'",
          "'Yes, and here is what it would replace.'",
          "'That's not possible.'",
          "'Please speak to my director.'",
        ],
        correctIndex: 1,
        explanation: "It turns a capacity problem into a priority decision for the people with authority, rather than either overloading the team or refusing outright.",
      },
      {
        id: "lba-final-q12",
        prompt: "A high-performing rep is exceeding target by making false claims about a competitor's product. What does this situation most clearly show about a commercially minded culture?",
        options: [
          "Results should be protected while the issue is managed quietly",
          "Competitive pressure justifies some exaggeration",
          "The rep should be rewarded for initiative",
          "Commercial and ethical go together; results achieved dishonestly are not real results",
        ],
        correctIndex: 3,
        explanation: "Dishonest results create legal, reputational and customer risk. A commercially minded culture must reinforce that how results are achieved matters as much as the results themselves.",
      },
    ],
  },
};

export default course;
