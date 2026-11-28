import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "building-a-business-case",
  description: `Good ideas die in organisations every day, not because they are wrong but because they are argued badly. A proposal that starts with the solution, lists features, guesses at benefits and ignores risk gives a decision-maker every reason to say "not now". A well-built business case does the opposite: it frames a problem the business already cares about, compares real options honestly, puts defensible numbers on costs and benefits, and makes saying yes feel like the safe, sensible choice.

**Building a Business Case** takes you through the whole process using one realistic running example, a fresh-produce distributor deciding whether to invest in a warehouse management system, alongside cases from HR, IT, operations and marketing. You will learn how to define the problem and the cost of doing nothing, generate and compare options (including "do minimum"), build a full cost picture, quantify benefits without overclaiming, and calculate payback, ROI and net present value in a way a finance team will respect. Then you will stress-test your case with sensitivity analysis, set out risks and assumptions, and structure it so the recommendation is clear on page one.

This is not a finance course, and you do not need a spreadsheet wizard's skills. It is a practical course in thinking and arguing like the person who signs off the money. Whether you are asking for R200,000 or R20 million, you will finish with a repeatable method and the judgement to know which parts matter most for your audience.`,
  outcomes: [
    "Define a business problem with a clear baseline and a quantified cost of doing nothing",
    "Generate and compare genuine options, including do-nothing and do-minimum, using transparent criteria",
    "Build a complete cost picture covering one-off, recurring, internal and transition costs",
    "Quantify benefits honestly, distinguishing cash-releasing benefits from capacity and strategic benefits",
    "Calculate and explain payback, ROI and net present value, and test how sensitive they are to key assumptions",
    "Set out risks, assumptions and dependencies in a way that builds rather than undermines confidence",
    "Structure a business case with a one-page summary and steer it through the approval process",
  ],
  audience: [
    "Managers and specialists who need to secure budget or resources for projects, systems, hires or initiatives",
    "Project and programme managers who write or review business cases",
    "Professionals moving into roles with budget responsibility who want to work confidently with finance",
    "Founders and owner-managers preparing investment proposals for partners, boards or funders",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "foundations-of-a-business-case",
      title: "Foundations: Problem, Purpose and Audience",
      summary:
        "A business case is a decision tool, not a sales brochure. This module explains why most cases fail, how to start with a well-defined problem and the cost of doing nothing, and how to understand who decides and what criteria they will apply.",
      lessons: [
        {
          id: "why-business-cases-fail",
          title: "Why Business Cases Fail",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A business case has one job: to help someone with authority make a good decision about committing resources. It is not a marketing document for your idea, and it is not a box-ticking exercise to satisfy the governance process. When people forget this, their cases tend to fail in predictable ways.

Ask experienced approvers (finance directors, investment committees, executive teams) why proposals get rejected or sent back, and you hear the same reasons again and again:

- **Solution looking for a problem.** The case opens with "we need a new CRM" rather than with a business problem that leadership already recognises.
- **No real alternatives.** Only one option is presented, so the approver can't tell whether it is the best use of the money.
- **Incomplete costs.** Licence fees are included, but internal staff time, data migration, training and ongoing support are missing.
- **Inflated benefits.** Every possible benefit is counted at full value from day one, often using vendor figures.
- **Risks hidden or ignored.** The case reads as if nothing could go wrong, which makes experienced readers assume the author hasn't thought about it.
- **The point is buried.** The recommendation and the ask appear on page fourteen.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Approvers are managing their own risk",
              md: `The person signing off your case is putting their own judgement on the line. If the project fails, they will be asked why they approved it. A good business case gives them the evidence and reasoning to defend their decision later. When you write, imagine the approver explaining their decision to the board a year from now. What would they need to be able to say?`,
            },
            {
              type: "framework",
              title: "The five questions every business case must answer",
              intro: "Everything in this course maps onto one of these questions.",
              steps: [
                { name: "Why act?", description: "What is the problem or opportunity, how big is it, and what happens if we do nothing? (The strategic case.)" },
                { name: "What are the options?", description: "What realistic choices do we have, and why is the recommended one best? (The options case.)" },
                { name: "Is it worth it?", description: "What does it cost, what does it return, and when? (The financial case.)" },
                { name: "Can we deliver it?", description: "What are the risks, assumptions, dependencies and the plan to manage them? (The delivery case.)" },
                { name: "What exactly are you asking for?", description: "The specific decision, amount, timing and conditions. (The ask.)" },
              ],
            },
            {
              type: "text",
              md: `Many public-sector and large-company templates are based on a similar structure, sometimes called the five-case model (strategic, economic, commercial, financial and management). You don't need to follow any particular template slavishly. You do need to answer all five questions, in proportion to the size of the decision. A R150,000 software subscription might need one page. A R40 million plant expansion might need forty, plus appendices.

**Proportionality** is itself a sign of good judgement. A twenty-page case for a small request wastes the approver's time and suggests you can't tell what matters. A two-paragraph email for a major investment suggests you haven't done the work.`,
            },
            {
              type: "scenario",
              title: "The CRM request",
              situation: `Busisiwe, the sales operations manager at a Johannesburg industrial supplies company, has been asked to "put together a business case" for a new CRM system. The sales director is keen. Busisiwe's first draft opens with three pages comparing CRM vendors' features, followed by a cost table and a recommendation for the premium option. Her manager reviews it before it goes to the CFO.`,
              question: "What is the most important feedback her manager should give?",
              options: [
                {
                  text: "Add more detail on the features, so the CFO understands why the premium option is worth the extra cost.",
                  feedback: `More features will make the problem worse. The CFO isn't trying to choose a CRM; they are trying to decide whether this investment solves a business problem better than other uses of the money.`,
                  quality: "poor",
                },
                {
                  text: "Add a section on risks, because the CFO will ask about them.",
                  feedback: `Risks do need to be covered, and the manager is right to flag it. But adding a risk section to a case that still starts with features fixes a secondary problem while leaving the main one in place.`,
                  quality: "ok",
                },
                {
                  text: "Restructure it to open with the business problem (for example, lost leads, poor forecast accuracy or time wasted on manual reporting), quantify it, and only then show options, including a cheaper one and doing nothing.",
                  feedback: `This is the critical fix. The case currently answers "which CRM?" before establishing "why act?". Leading with a quantified business problem gives the CFO a reason to care, and presenting genuine options (including do-nothing) shows the recommendation has been tested.`,
                  quality: "best",
                },
                {
                  text: "Shorten it to one page; the CFO doesn't have time for detail.",
                  feedback: `Concision is good, but a one-page summary of a feature comparison is still a feature comparison. The structure and logic need to change, not just the length.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "bbc-failed-case",
              prompt:
                "Think of a proposal (yours or someone else's) that was rejected or stalled. Which of the six failure reasons applied? What would you do differently?",
            },
            {
              type: "takeaways",
              items: [
                "A business case is a decision tool that helps an approver commit resources wisely, not a sales document.",
                "Common failures: solution-first framing, no alternatives, missing costs, inflated benefits, hidden risks and a buried ask.",
                "Every case must answer five questions: why act, what are the options, is it worth it, can we deliver it, and what exactly is the ask.",
                "Match the depth of the case to the size and risk of the decision.",
              ],
            },
          ],
        },
        {
          id: "defining-the-problem",
          title: "Start with the Problem, Not the Solution",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Throughout this course we'll follow one running example. **Karoo Fresh** is a fictional fresh-produce distributor based in Epping, Cape Town, supplying 340 restaurants, hotels and independent grocers across the Western Cape. Its operations manager, **Yusuf Petersen**, is convinced the business needs a warehouse management system (WMS). The warehouse still runs on paper pick-lists and a spreadsheet.

Yusuf's first instinct is to write "Karoo Fresh needs a WMS." That's a solution. Before anyone will consider it, he has to establish the problem in a way the managing director, **Lindiwe Mokoena**, and the financial director, **Graham Fortuin**, will recognise and care about.`,
            },
            {
              type: "framework",
              title: "A strong problem statement",
              intro: "A good problem statement has four parts, and none of them mention the solution.",
              steps: [
                { name: "Symptom", description: "What is observably going wrong, in business terms. 'Customers are receiving the wrong products or quantities on about 1 in 25 orders.'" },
                { name: "Scale", description: "How big it is, measured against a baseline. 'That's around 850 incorrect orders a month, each generating a credit note averaging R1,050.'" },
                { name: "Cause", description: "What you believe drives it, with evidence. 'Manual picking from paper lists, with no scanning or real-time stock visibility.'" },
                { name: "Cost of inaction", description: "What happens if nothing changes, ideally quantified and projected forward. 'At our planned 15% growth, errors and write-offs will cost over R3m next year, and two of our top 20 customers have raised accuracy formally.'" },
              ],
            },
            {
              type: "text",
              md: `**The baseline is your most important number.** It is today's performance, measured as reliably as you can. Without it, nobody can judge how much improvement is possible or later check whether the project delivered. Yusuf spends two weeks gathering data before he writes a word of the case.`,
            },
            {
              type: "table",
              caption: "Karoo Fresh: baseline problem data (current year)",
              headers: ["Issue", "Measure", "Annual cost"],
              rows: [
                ["Picking errors", "~850 wrong orders/month × R1,050 average credit note", "R10.7m in credits, of which about R1.3m is unrecovered margin and handling"],
                ["Stock write-offs", "Produce expired before sale due to poor rotation (first-expiry-first-out not enforced)", "R2.1m"],
                ["Overtime", "Pickers working an average of 9 extra hours/week each across 24 pickers to meet dispatch cut-offs", "R1.4m"],
                ["Customer risk", "Two of the top 20 accounts (combined R14m revenue) have formally complained about accuracy", "Not costed, flagged as strategic risk"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Don't double count, and be clear what a cost really is",
              md: `Yusuf's first draft listed R10.7m of credit notes as the cost of picking errors. Graham, the FD, pointed out that most credited stock is either re-delivered to the right customer or returned and resold. The real cost is the lost margin, the re-delivery and the handling: about R1.3m. Using R10.7m would have destroyed the case's credibility in the first meeting. Always ask: if this problem disappeared tomorrow, how much money would actually stay in the business?`,
            },
            {
              type: "text",
              md: `**Link the problem to something leadership already cares about.** Lindiwe's strategy for the year has two pillars: grow hotel and restaurant volume by 15%, and protect the top 20 accounts. Yusuf's problem statement connects to both: errors put key accounts at risk, and the current warehouse can't absorb 15% growth without even more overtime. That is far more powerful than "the warehouse is inefficient."

Notice that a well-defined problem may point to solutions other than the one you started with. That's a feature, not a bug. If a cheaper fix would solve 80% of the problem, you want to know before the FD tells you.`,
            },
            {
              type: "scenario",
              title: "Choosing the headline problem",
              situation: `Yusuf has room for one sentence at the top of his case to frame the problem. He has three drafts.`,
              question: "Which is the strongest opening?",
              options: [
                {
                  text: "'Order errors, stock write-offs and overtime in the warehouse cost us about R4.8m a year and are putting two key accounts worth R14m at risk. Without change, the warehouse cannot absorb this year's planned 15% growth.'",
                  feedback: `This is the strongest. It quantifies the problem (R1.3m + R2.1m + R1.4m ≈ R4.8m), names the strategic risk to key accounts and connects to the growth target. Leadership will immediately see why this deserves attention.`,
                  quality: "best",
                },
                {
                  text: "'Karoo Fresh's warehouse operates on outdated paper-based processes that are no longer fit for a modern distribution business.'",
                  feedback: `This describes a cause, not a business problem, and "outdated" and "modern" are opinions. Lindiwe and Graham may agree, but nothing here tells them how much it matters or why now.`,
                  quality: "poor",
                },
                {
                  text: "'We are losing R10.7m a year to picking errors.'",
                  feedback: `Punchy, but the number is wrong in an important way: it uses credit-note value rather than actual cost. The FD will spot it immediately, and the whole case will be read with suspicion afterwards.`,
                  quality: "poor",
                },
                {
                  text: "'Two of our top 20 customers have complained formally about order accuracy, which puts R14m of revenue at risk.'",
                  feedback: `This is concrete and connects to a strategic priority, which is good. But it leaves out the ongoing operational costs, so it understates the problem and may suggest a customer-relationship fix rather than an operational one.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "bbc-problem-statement",
              prompt:
                "For a proposal you are considering, write a four-part problem statement (symptom, scale, cause, cost of inaction) without mentioning your preferred solution. What data would you need to make the scale credible?",
            },
            {
              type: "takeaways",
              items: [
                "Start with a business problem leadership recognises, not with your solution.",
                "A strong problem statement covers symptom, scale, cause and cost of inaction.",
                "The baseline is your most important number. Measure it before you write.",
                "Count only the cost that would genuinely disappear if the problem were solved. Avoid double counting.",
                "Link the problem to existing strategic priorities to show why it matters now.",
              ],
            },
          ],
        },
        {
          id: "knowing-your-decision-makers",
          title: "Know Who Decides and How",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A business case is written for specific people making a decision through a specific process. Before you invest days in analysis, find out three things: **who** decides, **how** they decide, and **what** would make them say no.

**Who decides** is often not one person. There may be a budget holder, a financial approver, a technical or risk reviewer, and an executive sponsor whose support carries weight even if they don't formally sign. In larger organisations there may be an investment committee with delegated authority limits. In owner-managed businesses, the real decision may be made over coffee with the founder.`,
            },
            {
              type: "table",
              caption: "The people around a typical decision",
              headers: ["Role", "What they want from the case", "At Karoo Fresh"],
              rows: [
                ["Sponsor", "A clear link to their priorities and confidence it will deliver", "Lindiwe Mokoena, MD"],
                ["Financial approver", "Robust costs, credible benefits, sound return, affordable cash flow", "Graham Fortuin, FD"],
                ["Technical / risk reviewer", "Feasibility, integration, security, implementation risk", "External IT consultant used for systems decisions"],
                ["Affected stakeholders", "Understanding how it changes their work; no nasty surprises", "Warehouse supervisors, sales team, key customers"],
                ["Gatekeepers", "Process compliance: templates, thresholds, timing", "Board approval needed for capex above R2.5m"],
              ],
            },
            {
              type: "text",
              md: `**How they decide** includes the formal and informal criteria. Formal criteria might be a minimum return (a *hurdle rate*, such as "projects must deliver an NPV above zero at 12%" or "pay back within three years"), a budget cycle, or a requirement for board approval above a threshold. Informal criteria are what the approvers personally worry about. Graham, for example, is known to be sceptical of IT projects after a previous accounting-system implementation ran 60% over budget.

**What would make them say no** is the most valuable question of all. Ask it directly: "If this came to you tomorrow, what would make you hesitate?" The answers tell you where to focus your evidence.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Talk to the FD early",
              md: `Many people treat finance as the final hurdle and only approach them with a finished case. That is backwards. A 30-minute conversation with your finance business partner at the start will tell you the discount rate to use, how the business treats internal staff costs, which benefit types finance accepts, what the budget cycle looks like and what killed previous proposals. It also turns a potential critic into a co-author.`,
            },
            {
              type: "scenario",
              title: "The sceptical FD",
              situation: `Yusuf learns that Graham, the FD, was burned by a previous IT project that ran 60% over budget and delivered late. Graham has said in a leadership meeting that he'd "need a very good reason" to approve another major system.`,
              question: "How should Yusuf respond to this in his approach?",
              options: [
                {
                  text: "Avoid mentioning the previous project and keep the case focused on the positive benefits.",
                  feedback: `Graham will be thinking about the previous project whether Yusuf mentions it or not. Ignoring it means the case doesn't address his biggest concern, and it may look naïve.`,
                  quality: "poor",
                },
                {
                  text: "Ask Lindiwe, as MD, to approve it directly to avoid Graham's objections.",
                  feedback: `Going around the FD might work once, but it damages a key relationship, and Lindiwe may well ask Graham's view anyway. Approvers who feel bypassed tend to scrutinise the project harshly when problems arise.`,
                  quality: "poor",
                },
                {
                  text: "Add a large contingency, say 50%, to show the budget won't overrun.",
                  feedback: `Acknowledging overrun risk is sensible, but an arbitrary 50% contingency inflates costs and may sink the return. Contingency should be based on identified risks. It's a partial answer to a real concern.`,
                  quality: "ok",
                },
                {
                  text: "Meet Graham early, ask what went wrong last time, and build the answers into the case: a realistic contingency, a phased rollout with a go/no-go point, and named accountability for benefits.",
                  feedback: `This is the best approach. It treats Graham's scepticism as useful information, and shapes the case around the specific risks he cares about. A phased approach with a decision point lets him limit his exposure, which makes saying yes much easier.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "bbc-decision-map",
              prompt:
                "For your next proposal, list who decides, who influences, and any formal thresholds or hurdle rates. What would make your main approver say no, and how will you find out for sure?",
            },
            {
              type: "takeaways",
              items: [
                "Find out who decides, how they decide and what would make them say no, before doing detailed analysis.",
                "Decisions usually involve a sponsor, a financial approver, reviewers, affected stakeholders and gatekeepers.",
                "Learn the formal criteria (hurdle rates, payback limits, approval thresholds) and the informal worries.",
                "Engage finance early. They can tell you the rules and become an ally rather than a final hurdle.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bbc-m1-q1",
          prompt: "What is the primary purpose of a business case?",
          options: [
            "To persuade leadership to adopt your preferred solution",
            "To satisfy the organisation's governance requirements",
            "To help someone with authority make a sound decision about committing resources",
            "To document project requirements for the delivery team",
          ],
          correctIndex: 2,
          explanation:
            "A business case is a decision tool. Persuasion and governance compliance happen along the way, but the core job is to give the approver what they need to decide well and defend that decision later.",
        },
        {
          id: "bbc-m1-q2",
          prompt:
            "A company issues R8m of credit notes a year for delivery errors, but most goods are re-delivered or resold. What should the business case use as the cost of the problem?",
          options: [
            "The lost margin, re-delivery and handling costs that would genuinely disappear if the errors stopped",
            "The full R8m, because that is the recorded figure",
            "Nothing, because the goods are recovered",
            "R8m plus an estimate of reputational damage",
          ],
          correctIndex: 0,
          explanation:
            "Only count the cost that would actually stay in the business if the problem were solved. Using the gross credit-note figure overstates the problem and will damage credibility with finance.",
        },
        {
          id: "bbc-m1-q3",
          prompt: "Which of these is a problem statement rather than a solution statement?",
          options: [
            "'We need to implement an applicant tracking system.'",
            "'Our recruitment process should be digitised.'",
            "'Recruitment needs a dedicated coordinator.'",
            "'It takes us 68 days on average to fill a technical role, against a market average of about 40, and unfilled roles are delaying two client projects worth R6m.'",
          ],
          correctIndex: 3,
          explanation:
            "The last option describes the symptom, scale and business consequence without presupposing a solution. The others jump straight to an answer.",
        },
        {
          id: "bbc-m1-q4",
          prompt:
            "When is the best time to involve your finance business partner in a business case?",
          options: [
            "Only when the case is complete, so they can review the final numbers",
            "At the start, to learn the rules, discount rate and concerns, and to make them a co-author",
            "After the sponsor has approved it, as a formality",
            "Only if the investment exceeds the board threshold",
          ],
          correctIndex: 1,
          explanation:
            "Early engagement tells you how finance treats costs and benefits, which hurdle rates apply and what has sunk previous proposals. It also turns a potential critic into an ally.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "options-and-recommendation",
      title: "Options and the Recommended Solution",
      summary:
        "Approvers can only judge your recommendation if they can see what it was compared with. This module covers how to generate genuine options, including do-nothing and do-minimum, and how to compare them transparently using clear criteria.",
      lessons: [
        {
          id: "generating-real-options",
          title: "Generating Real Options",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A business case with only one option isn't a case; it's a request. Approvers know that almost every problem has several possible responses, and if you show them only one, they will either wonder what you're hiding or invent alternatives themselves, often in the meeting.

The goal is not to pad the case with obviously bad options so your favourite looks good. Experienced readers see through "straw-man" options instantly. The goal is to genuinely explore the range of responses and show why your recommendation is the best balance of cost, benefit and risk.`,
            },
            {
              type: "framework",
              title: "The options spectrum",
              intro: "Most business cases should consider options across this range.",
              steps: [
                { name: "Do nothing (the baseline)", description: "Continue as today. This is always an option, and it is the comparison point for everything else. Show what it costs over time, including deterioration, growth pressure and risk." },
                { name: "Do minimum", description: "The smallest change that addresses the most pressing part of the problem. Often surprisingly effective, and a natural fallback if budget is tight." },
                { name: "Intermediate options", description: "Different approaches or scales: buy versus build, outsource versus in-house, phased versus big-bang, one site versus all sites." },
                { name: "Do maximum", description: "The comprehensive solution. It may have the highest benefit but also the highest cost and risk." },
              ],
            },
            {
              type: "text",
              md: `**Do-nothing is rarely free.** One of the most persuasive parts of any business case is showing that the status quo has a cost that grows over time. At Karoo Fresh, doing nothing means R4.8m a year of avoidable costs today, rising as volumes grow, plus increasing risk to key accounts. If Yusuf presents do-nothing as "R0 cost", he has given away his strongest argument.

**Do-minimum keeps you honest.** It forces you to ask whether a cheaper fix captures most of the value. If it does, recommend it. Your credibility is worth more than any single project. If it doesn't, explaining why makes your recommendation far stronger.`,
            },
            {
              type: "table",
              caption: "Karoo Fresh: options considered",
              headers: ["Option", "Description", "Indicative one-off cost", "Main limitation"],
              rows: [
                ["A. Do nothing", "Continue with paper pick-lists and spreadsheet stock control", "R0", "R4.8m/year avoidable cost, growing with volume; key-account risk"],
                ["B. Do minimum", "Handheld barcode scanners linked to the existing accounting system; enforce expiry-date rotation by process", "R0.6m", "Fixes much of the picking-error problem, but no real-time stock location or labour planning, so overtime and write-offs only partly improve"],
                ["C. Cloud WMS (recommended)", "Subscription WMS with scanning, location management, expiry tracking and labour planning", "R3.0m", "Larger change programme; depends on clean product data"],
                ["D. Custom-built system", "Bespoke system developed by an external software house", "R7.5m", "Highest cost and delivery risk; long build time; ongoing reliance on one developer"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Where good options come from",
              md: `Talk to the people who do the work (pickers and supervisors often know the cheapest fixes); look at what peers or competitors have done; ask suppliers for alternatives and phased approaches; and challenge scope: could you do one site, one product line or one region first? Some of the best options are combinations, such as doing the minimum now while preparing for a bigger change next year.`,
            },
            {
              type: "scenario",
              title: "The do-minimum dilemma",
              situation: `While gathering data, Yusuf realises Option B (barcode scanners for R0.6m) would eliminate about half of picking errors and, with stricter rotation rules, trim write-offs slightly: roughly R0.85m a year of benefit against R0.15m a year of running costs. That's a payback of about ten months, much faster than the WMS. But it does little for write-offs or overtime, and it wouldn't support the growth plan. He worries that showing Option B will tempt Graham to approve the cheap fix and stop there.`,
              question: "What should Yusuf do?",
              options: [
                {
                  text: "Leave Option B out. The WMS is the right long-term answer and including B will only confuse the decision.",
                  feedback: `This is tempting but risky. Graham may well think of scanners himself, and discovering that a cheaper option was omitted would badly damage Yusuf's credibility. It also denies the approvers a legitimate choice.`,
                  quality: "poor",
                },
                {
                  text: "Include Option B honestly, show its strong payback, and explain clearly what it doesn't solve: write-offs, overtime and capacity for growth. Let the comparison make the case.",
                  feedback: `This is the right call. Presenting B fairly shows integrity and rigour. If the WMS really is better, the comparison will show it, particularly on total value over five years and on supporting growth. And if leadership chooses B, that may genuinely be the right decision for the business.`,
                  quality: "best",
                },
                {
                  text: "Include Option B but understate its benefits so the WMS looks stronger.",
                  feedback: `Manipulating an option is worse than omitting it. If anyone checks the numbers, which the FD is likely to do, the whole case loses credibility.`,
                  quality: "poor",
                },
                {
                  text: "Recommend a phased approach: scanners now, WMS later, without analysing whether the WMS is worth it.",
                  feedback: `Phasing can be a smart option and might end up being the recommendation. But proposing it to avoid the harder analysis just postpones the decision. It's worth considering as Option E, with its own costs and benefits.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A case with one option is a request, not a case. Approvers need to see what your recommendation was compared with.",
                "Always include do-nothing as the baseline, and show its true and growing cost.",
                "Include a genuine do-minimum. It keeps you honest and often reveals a strong fallback.",
                "Never include straw-man options or manipulate an option to favour your preference.",
              ],
            },
          ],
        },
        {
          id: "comparing-options",
          title: "Comparing Options Transparently",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Once you have a set of options, you need a way to compare them that approvers can follow and challenge. The financial comparison (costs, benefits, NPV) is central and is covered in Module 4. But many decisions also turn on factors that are hard to price: strategic fit, delivery risk, flexibility, impact on customers and staff.

A common, practical method is a **weighted scoring matrix**. You agree a small number of criteria, give each a weight reflecting its importance, score each option against each criterion, and multiply. It isn't scientific. Its value is that it makes your reasoning visible.`,
            },
            {
              type: "framework",
              title: "Building a weighted scoring matrix",
              steps: [
                { name: "Agree criteria with stakeholders", description: "Four to six criteria that reflect what the decision-makers care about, for example financial return, strategic fit, delivery risk, time to benefit and scalability. Agree them before you score, so nobody can accuse you of choosing criteria to suit your answer." },
                { name: "Set weights", description: "Distribute 100% across the criteria. This is where values and priorities show up, so discuss it with the sponsor." },
                { name: "Score each option", description: "Use a simple scale (1–5) with a short definition of what each score means. Note the evidence behind each score." },
                { name: "Calculate and sense-check", description: "Multiply scores by weights and sum. Then ask: does the result feel right? If not, either a score or a weight is probably wrong, or you have learned something." },
                { name: "Test the weights", description: "Check whether the winner changes if you shift the weights a little. If it does, the decision is close and the case should say so." },
              ],
            },
            {
              type: "table",
              caption: "Karoo Fresh: weighted comparison (scores 1–5, higher is better)",
              headers: ["Criterion (weight)", "A. Do nothing", "B. Scanners", "C. Cloud WMS", "D. Custom build"],
              rows: [
                ["Financial return, 5-year NPV (30%)", "1", "3", "4", "2"],
                ["Supports 15% growth (25%)", "1", "2", "5", "5"],
                ["Delivery risk, higher = lower risk (20%)", "5", "5", "3", "1"],
                ["Time to benefit (15%)", "1", "5", "3", "1"],
                ["Protects key accounts (10%)", "1", "3", "5", "5"],
                ["**Weighted score**", "**1.8**", "**3.5**", "**4.0**", "**2.7**"],
              ],
            },
            {
              type: "text",
              md: `Reading the matrix, the cloud WMS wins, but not by a mile. Option B scores well because it is fast and low-risk. That's useful information: it suggests a fallback if the board won't approve the full investment, and it shows where the WMS case is weakest (delivery risk and time to benefit), which is exactly where Yusuf needs strong mitigation.

**A warning about false precision.** Scoring matrices can create an illusion of objectivity. A 4.0 versus a 3.5 doesn't mean the WMS is "14% better". Present the matrix as a structured summary of judgement, show the evidence behind key scores, and never let it replace the financial analysis.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "A one-line comparison summary",
              md: `"Option C (cloud WMS) offers the best overall balance: it has the strongest five-year return, is the only affordable option that supports our growth target, and protects key accounts. Its main weaknesses, higher delivery risk and a six-month wait for full benefits, are addressed through the phased plan in Section 5. Option B is a credible fallback if capital is constrained, but delivers only about a third of the annual benefits."`,
            },
            {
              type: "scenario",
              title: "When the matrix disagrees with you",
              situation: `Precious, an HR manager at a Durban logistics company, builds a scoring matrix for three options to reduce driver turnover: a retention bonus, a new driver training academy, and better scheduling software. She expected the academy to win, but the scheduling software scores highest after her stakeholders agree the weights.`,
              question: "What should Precious do?",
              options: [
                {
                  text: "Examine why the software scored highest. If the evidence holds, recommend it, perhaps noting the academy as a future option. If she finds a genuine scoring error, correct it transparently.",
                  feedback: `This is the right response. The matrix may have revealed something she missed, perhaps that drivers leave mainly because of unpredictable shifts. Being willing to follow the evidence is a mark of a trustworthy case writer. If she finds an error, correcting it openly is fine.`,
                  quality: "best",
                },
                {
                  text: "Adjust the weights until the academy wins, since she knows it is the right long-term answer.",
                  feedback: `This defeats the purpose of the exercise and is a form of manipulation. If stakeholders later compare the weights they agreed with those in the final case, her credibility is gone.`,
                  quality: "poor",
                },
                {
                  text: "Present the matrix but recommend the academy anyway, explaining her professional judgement.",
                  feedback: `Recommending against your own analysis is sometimes legitimate if there's a factor the matrix doesn't capture, but it needs a clear, specific reason. "Professional judgement" alone will look like she ignored the evidence.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "bbc-options-criteria",
              prompt:
                "For a decision you're working on, list four or five criteria your approvers would care about and propose weights. Who would you need to agree those weights with before scoring?",
            },
            {
              type: "takeaways",
              items: [
                "A weighted scoring matrix makes your reasoning visible and open to challenge. That is its main value.",
                "Agree criteria and weights with stakeholders before scoring.",
                "Test whether the winner changes when weights shift. If it does, say the decision is close.",
                "Don't let the matrix create false precision or replace the financial analysis. And follow the evidence, even when it surprises you.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bbc-m2-q1",
          prompt: "Why should 'do nothing' always be included as an option?",
          options: [
            "Because approvers are required to reject it",
            "Because it is the baseline against which all other options are measured, and it usually has real and growing costs",
            "Because it is usually the cheapest option",
            "Because governance templates require exactly four options",
          ],
          correctIndex: 1,
          explanation:
            "Do-nothing is the comparison point. Showing its true cost, often rising over time, is one of the most persuasive parts of a case. It is rarely free.",
        },
        {
          id: "bbc-m2-q2",
          prompt:
            "You discover a do-minimum option that captures about 60% of the benefit for 20% of the cost of your preferred solution. What should you do?",
          options: [
            "Leave it out to avoid confusing the decision",
            "Include it but describe it as high-risk",
            "Recommend it automatically because it has the best return ratio",
            "Include it honestly and explain clearly what it does and doesn't address, so approvers can make an informed choice",
          ],
          correctIndex: 3,
          explanation:
            "Including a genuine do-minimum shows rigour and integrity. It may even be the right answer. Omitting or misrepresenting it risks your credibility if anyone else spots it.",
        },
        {
          id: "bbc-m2-q3",
          prompt:
            "When building a weighted scoring matrix, when should criteria and weights be agreed?",
          options: [
            "Before scoring the options, ideally with key stakeholders",
            "After scoring, so they reflect what turned out to matter",
            "Only by the project team, to keep it objective",
            "They don't need to be agreed; the author's judgement is enough",
          ],
          correctIndex: 0,
          explanation:
            "Agreeing criteria and weights before scoring prevents the suspicion, or the reality, that they were chosen to produce a desired answer.",
        },
        {
          id: "bbc-m2-q4",
          prompt:
            "Your preferred option scores 3.9 and the runner-up 3.7. When you shift one weight by 10 percentage points, the runner-up wins. What should the business case say?",
          options: [
            "That your option is clearly superior, citing the 3.9 score",
            "Nothing about the weights; just present the final scores",
            "That the options are closely matched, which factors tip the balance, and why you still recommend your option",
            "That the matrix is unreliable and should be ignored",
          ],
          correctIndex: 2,
          explanation:
            "A close result is useful information for the approver. Being transparent about it, and explaining the deciding factors, builds trust and focuses discussion on what really matters.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "costs-and-benefits",
      title: "Costs and Benefits",
      summary:
        "The financial case is only as good as its inputs. This module shows how to build a complete cost picture, including the costs people forget, and how to identify, quantify and phase benefits honestly, with clear owners and categories finance will accept.",
      lessons: [
        {
          id: "the-full-cost-picture",
          title: "Building the Full Cost Picture",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Underestimated costs are the most common reason projects disappoint and the most common reason finance teams distrust business cases. The fix isn't to inflate everything; it's to be **complete**. Most cost overruns come not from line items that were priced wrongly, but from line items that weren't there at all.

The idea to hold onto is **total cost of ownership (TCO)**: everything the organisation will spend because of this decision, over the period you're evaluating (often three to five years for systems, longer for physical assets).`,
            },
            {
              type: "framework",
              title: "The cost checklist",
              intro: "Work through each category for every option. Many will be zero for some options. That's fine, but say so.",
              steps: [
                { name: "One-off external costs", description: "Purchase price, implementation fees, consultants, hardware, installation, data migration, integration with other systems." },
                { name: "One-off internal costs", description: "Staff time on the project: project manager, subject experts, testers, backfill for people taken away from their day jobs. Ask finance whether to include these; many organisations do." },
                { name: "Transition costs", description: "Training, temporary productivity dips, running old and new systems in parallel, change management and communications." },
                { name: "Recurring costs", description: "Licences and subscriptions, support and maintenance, hosting, extra staff, consumables. Include expected price escalation, for example annual CPI-linked increases." },
                { name: "End-of-life and exit costs", description: "Decommissioning, contract exit fees, data extraction. Often ignored, sometimes significant." },
                { name: "Contingency", description: "An allowance for identified risks, not a round-number buffer. Typically 10–20% of one-off costs for well-understood projects, more for novel ones." },
              ],
            },
            {
              type: "table",
              caption: "Karoo Fresh: Option C (cloud WMS) costs",
              headers: ["Cost item", "Type", "Amount"],
              rows: [
                ["WMS implementation and configuration", "One-off external", "R1,450,000"],
                ["Handheld scanners, printers and Wi-Fi upgrade", "One-off external", "R620,000"],
                ["Integration with accounting and ordering system", "One-off external", "R330,000"],
                ["Internal project team (supervisor backfill, IT, data clean-up)", "One-off internal", "R400,000"],
                ["Training and two weeks of parallel running", "Transition", "R200,000"],
                ["**Total one-off (Year 0)**", "", "**R3,000,000**"],
                ["WMS subscription", "Recurring", "R600,000 a year"],
                ["Support, hardware maintenance and replacement", "Recurring", "R100,000 a year"],
                ["**Total recurring**", "", "**R700,000 a year**"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "The internal time trap",
              md: `Internal staff time is the cost most often left out, because it doesn't appear on an invoice. But it is real: while supervisors are configuring the new system, someone else is covering their shifts, or their normal work isn't getting done. Leaving it out makes your case look better and your delivery plan less realistic. Ask finance how they want it treated, include it, and you'll have one less awkward question in the approval meeting.`,
            },
            {
              type: "text",
              md: `Notice that the contingency isn't shown as a separate line in Yusuf's table. After talking with Graham, he built it into the implementation figure (R1.3m quoted plus about 12% for data clean-up risk). Some organisations prefer contingency shown separately so it can be tracked and released. Follow your organisation's convention, but **always make it visible somewhere** and explain what risks it covers.

**Get quotes, not guesses.** For major external costs, obtain at least indicative quotes. For internal costs, estimate days by role and multiply by a fully loaded day rate from HR or finance. Record the source of every number in an appendix. When Graham asks "where does R330,000 for integration come from?", Yusuf can point to a vendor quote dated last month.`,
            },
            {
              type: "scenario",
              title: "The missing line",
              situation: `Andile, an IT manager at a Bloemfontein agricultural co-operative, is reviewing a colleague's business case for a new member-management platform. The cost section includes the vendor's licence fee (R450,000 a year) and implementation (R800,000). The case shows payback in 14 months.`,
              question: "Which missing cost should Andile challenge first?",
              options: [
                {
                  text: "The cost of the office space the project team will use.",
                  feedback: `Office space is usually an overhead that doesn't change because of the project. It's rarely relevant, and challenging it first would focus attention on a trivial point.`,
                  quality: "poor",
                },
                {
                  text: "An annual escalation on the licence fee.",
                  feedback: `A fair point. Many contracts include CPI-linked or fixed annual increases, and over five years that adds up. But it's a smaller issue than entire missing cost categories, so it isn't the first challenge to make.`,
                  quality: "ok",
                },
                {
                  text: "Data migration from the old system, internal staff time, training, and any period of running both systems in parallel.",
                  feedback: `These are the classic forgotten costs and can easily add 30–50% to the one-off total for a system replacement. They also matter for planning: if migration and training aren't budgeted, they probably aren't scheduled either.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Most overruns come from missing cost lines, not mispriced ones. Aim for completeness over the full evaluation period.",
                "Cover one-off external, one-off internal, transition, recurring, exit costs and contingency.",
                "Include internal staff time. It is real, and leaving it out undermines both the case and the plan.",
                "Base contingency on identified risks, make it visible, and record the source of every number.",
              ],
            },
          ],
        },
        {
          id: "quantifying-benefits",
          title: "Identifying and Quantifying Benefits",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `If underestimated costs are the most common weakness in business cases, overstated benefits are the most dangerous. Finance teams know that benefits are where optimism lives. A credible case treats benefits with the same discipline as costs: each one is specific, measured from a baseline, timed realistically and owned by a named person.`,
            },
            {
              type: "framework",
              title: "Three categories of benefit",
              intro: "Most organisations distinguish benefits by how directly they turn into money. Label each benefit clearly.",
              steps: [
                { name: "Cash-releasing (hard) benefits", description: "Money that genuinely stops being spent or starts coming in: lower overtime, reduced write-offs, avoided contract penalties, new revenue. These carry the most weight with finance." },
                { name: "Non-cash-releasing (capacity) benefits", description: "Time or resources freed up that don't automatically reduce cost, such as salaried staff hours saved. Valuable, but only if the freed capacity is put to use. Say how." },
                { name: "Strategic or qualitative benefits", description: "Important but hard to price: customer satisfaction, risk reduction, staff morale, a platform for future growth. Describe them with evidence and, where possible, a proxy measure, but don't force a rand figure." },
              ],
            },
            {
              type: "table",
              caption: "Karoo Fresh: Option C benefits (full annual run-rate)",
              headers: ["Benefit", "Category", "Calculation", "Annual value", "Owner"],
              rows: [
                ["Fewer picking errors", "Cash-releasing", "Errors fall ~70% (scanner-verified picking); 70% × R1.3m lost margin and handling", "R0.9m", "Warehouse manager"],
                ["Lower stock write-offs", "Cash-releasing", "Enforced expiry rotation cuts write-offs from R2.1m to ~R1.3m", "R0.8m", "Procurement manager"],
                ["Reduced overtime", "Cash-releasing", "Overtime halved through labour planning and faster picking", "R0.7m", "Warehouse manager"],
                ["Growth without extra pickers", "Capacity", "Absorb 15% volume growth with current 24 pickers rather than hiring 3–4", "Not counted in NPV; noted as upside", "Operations manager"],
                ["Key-account retention", "Strategic", "Accuracy above 99.5%, the level both complaining accounts have asked for", "Not counted; R14m revenue protected", "Sales director"],
                ["**Total counted**", "", "", "**R2.4m a year**", ""],
              ],
            },
            {
              type: "text",
              md: `Three features of this table are worth copying:

1. **Conservative inclusion.** Yusuf counts only the cash-releasing benefits in his financial analysis. The capacity and strategic benefits are real and are discussed in the case, but if the investment only stacks up when you include them, it's a much weaker case. Showing that hard benefits alone justify it is very persuasive.
2. **Calculations visible.** Every figure can be traced to the baseline from Module 1.
3. **Named owners.** Each benefit has someone accountable for delivering it. This is the single best test of whether a benefit is real. If nobody will put their name to it, it probably won't happen.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Benefits ramp up; costs arrive on day one",
              md: `Costs usually hit immediately. Benefits take time: the system needs to go live, people need to learn it, processes need to settle. Yusuf assumes Karoo Fresh achieves **50% of benefits in Year 1** (go-live in month four, then a learning curve) and full benefits from Year 2. Showing a realistic ramp-up is one of the clearest signs of a mature case. It also matters a lot for payback and NPV, as you'll see in Module 4.`,
            },
            {
              type: "scenario",
              title: "The capacity question",
              situation: `Nomvula, a finance manager at a Pretoria engineering firm, is building a case for automating accounts-payable processing. She calculates it will save 2,600 hours a year of clerk time, worth R780,000 at a fully loaded R300 an hour. The firm has no plans to reduce staff. Her draft shows R780,000 a year as a cost saving, giving a payback of 18 months.`,
              question: "How should Nomvula treat this benefit?",
              options: [
                {
                  text: "Keep it as a R780,000 cost saving. The time is genuinely saved, and it is valued at real staff cost.",
                  feedback: `The time is saved, but the money isn't, unless something changes. The CFO will ask where the R780,000 shows up in the accounts, and the honest answer is that it doesn't. Presenting it as a cost saving will undermine trust in the rest of the case.`,
                  quality: "poor",
                },
                {
                  text: "Remove the benefit entirely, since no money is saved.",
                  feedback: `This undersells the case. Freed capacity has real value if it's put to use. Removing it is overly cautious; reclassifying it and linking it to a concrete use is better.`,
                  quality: "ok",
                },
                {
                  text: "Reclassify it as a capacity benefit and specify what the freed time will be used for, such as absorbing the 20% growth in invoice volumes expected next year without hiring a planned additional clerk (about R380,000 a year).",
                  feedback: `This is the strongest approach. It is honest about the nature of the benefit and then links freed capacity to a real financial consequence: an avoided hire. The R380,000 avoided cost is a legitimate cash benefit; the rest of the capacity can be described qualitatively.`,
                  quality: "best",
                },
                {
                  text: "Recommend reducing the team by one or two clerks so the saving becomes real.",
                  feedback: `This might make the numbers work, but recommending redundancies purely to make a business case look better is a significant decision with human and legal consequences. It shouldn't be slipped in to fix a benefits calculation.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "bbc-benefit-owners",
              prompt:
                "List the benefits of a proposal you're working on. Classify each as cash-releasing, capacity or strategic. For each cash-releasing benefit, who would put their name to it as owner?",
            },
            {
              type: "takeaways",
              items: [
                "Treat benefits with the same discipline as costs: specific, measured from a baseline, realistically timed and owned.",
                "Classify benefits as cash-releasing, capacity or strategic. Finance weighs them very differently.",
                "If hard benefits alone justify the investment, your case is strong. Treat capacity and strategic benefits as upside.",
                "Benefits ramp up while costs arrive on day one. Model the ramp-up honestly.",
                "A benefit without a named owner probably won't be realised.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bbc-m3-q1",
          prompt: "Which cost is most commonly left out of business cases for new systems?",
          options: [
            "Internal staff time spent on the project",
            "The vendor's licence fee",
            "The implementation partner's fee",
            "Hardware purchases",
          ],
          correctIndex: 0,
          explanation:
            "Internal time doesn't arrive on an invoice, so it is easily forgotten. But it is real, both financially and in terms of what doesn't get done while people work on the project.",
        },
        {
          id: "bbc-m3-q2",
          prompt:
            "A proposal shows a positive return only when you include the value of staff time freed up and 'improved morale'. What does this suggest?",
          options: [
            "The case is strong because it captures all benefits",
            "The case should add more strategic benefits to strengthen it",
            "The case is relatively weak, because it depends on benefits that don't directly release cash",
            "The case should be rejected automatically",
          ],
          correctIndex: 2,
          explanation:
            "Capacity and strategic benefits are real, but if the investment only works when they are counted, the financial case rests on its softest foundations. Approvers may still proceed, but they should do so knowingly.",
        },
        {
          id: "bbc-m3-q3",
          prompt: "What is the best test of whether a projected benefit is likely to be realised?",
          options: [
            "Whether the vendor has documented it in a case study",
            "Whether a named manager will take ownership of delivering it",
            "Whether it can be expressed as a percentage",
            "Whether it appears in the organisation's strategy",
          ],
          correctIndex: 1,
          explanation:
            "Ownership is a powerful reality check. If no-one with the authority to make it happen will commit to a benefit, it is unlikely to materialise.",
        },
        {
          id: "bbc-m3-q4",
          prompt:
            "A system goes live in month five of Year 1. Your benefits are R1.2m a year at full run-rate. Which assumption for Year 1 benefits is most defensible?",
          options: [
            "R1.2m, since the full benefit will be achieved eventually",
            "R0, to be conservative",
            "R1.0m, since go-live is in month five",
            "Somewhere around R0.4–0.5m, reflecting go-live after four months plus a learning curve",
          ],
          correctIndex: 3,
          explanation:
            "Benefits start only after go-live and usually take time to reach full run-rate. Seven months of operation, ramping up, might plausibly deliver around 35–40% of a full year. Full benefits in Year 1 overstate the case; zero ignores real value.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "the-financial-case",
      title: "The Financial Case",
      summary:
        "This module turns costs and benefits into the measures approvers use: payback, ROI and net present value. You will learn why timing matters, how to read a simple discounted cash flow, and how to stress-test your case with sensitivity analysis and scenarios.",
      lessons: [
        {
          id: "payback-and-roi",
          title: "Cash Flows, Payback and ROI",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `With costs and benefits in hand, the next step is to lay them out year by year as **net cash flows**: benefits minus costs in each period. This simple table is the backbone of the financial case. Every measure in this module is calculated from it.

For Karoo Fresh's cloud WMS (Option C), Yusuf uses the figures from Module 3: R3.0m one-off in Year 0, R0.7m a year recurring costs, and R2.4m a year of cash-releasing benefits at full run-rate, with 50% in Year 1.`,
            },
            {
              type: "table",
              caption: "Karoo Fresh, Option C: net cash flows (R millions)",
              headers: ["", "Year 0", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5"],
              rows: [
                ["Benefits", "0.0", "1.2", "2.4", "2.4", "2.4", "2.4"],
                ["One-off costs", "(3.0)", "0.0", "0.0", "0.0", "0.0", "0.0"],
                ["Recurring costs", "0.0", "(0.7)", "(0.7)", "(0.7)", "(0.7)", "(0.7)"],
                ["**Net cash flow**", "**(3.0)**", "**0.5**", "**1.7**", "**1.7**", "**1.7**", "**1.7**"],
                ["Cumulative", "(3.0)", "(2.5)", "(0.8)", "0.9", "2.6", "4.3"],
              ],
            },
            {
              type: "text",
              md: `**Payback period** is how long it takes for cumulative net cash flow to turn positive: in other words, how long until you've earned back what you spent. Reading the cumulative row, Karoo Fresh is R0.8m short at the end of Year 2 and earns R1.7m in Year 3. So payback happens about 0.8 ÷ 1.7 ≈ 0.5 of the way through Year 3: **roughly 2.5 years, or about 30 months.**

Payback is popular because it is intuitive and speaks to risk: the faster you get your money back, the less exposed you are. Many owner-managed businesses and cash-constrained organisations use a simple payback rule, such as "under three years". Its weakness is that it ignores everything after the payback point. A project that pays back in two years and then stops delivering looks better than one that pays back in three and delivers for ten.

**Return on investment (ROI)** compares the total net gain to the investment. Over five years, Karoo Fresh's net cash flows after Year 0 total R7.3m (0.5 + 1.7 × 4). Subtract the R3.0m investment and the net gain is R4.3m. ROI = R4.3m ÷ R3.0m ≈ **143% over five years.**`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "ROI means different things to different people",
              md: `There's no single standard definition of ROI. Some people divide by the one-off cost, others by total cost; some quote it per year, others over the whole period; some use profit rather than cash. Always state your definition and the period: "ROI of 143% over five years, calculated as total net cash benefit divided by the initial investment." If your organisation has a standard definition, use it.`,
            },
            {
              type: "framework",
              title: "Choosing which measures to lead with",
              steps: [
                { name: "Cash-constrained or risk-averse approver", description: "Lead with payback. It answers 'how soon do we get our money back?'" },
                { name: "Finance team or investment committee", description: "Lead with NPV (next lesson), supported by payback. NPV is the measure most finance professionals regard as the soundest." },
                { name: "Non-financial executive audience", description: "Lead with a simple statement of total net benefit and payback, with NPV in the appendix." },
                { name: "Comparing options of very different sizes", description: "Show NPV and a ratio (such as ROI or benefit-cost ratio) together, because a small project can have a great ratio but a small absolute return." },
              ],
            },
            {
              type: "scenario",
              title: "The fast-payback trap",
              situation: `Comparing his options, Yusuf notes that Option B (scanners, R0.6m) pays back in about 10 months, while Option C (cloud WMS) pays back in about 30. Graham, the FD, is a fan of payback and says, "Then B is obviously better, surely?"`,
              question: "How should Yusuf respond?",
              options: [
                {
                  text: "Acknowledge B's faster payback, then show the five-year picture: C generates more total value and supports growth, while B leaves most write-off and overtime costs in place. Offer a phased path if Graham wants to limit early exposure.",
                  feedback: `This is the best response. It respects Graham's preferred measure, then adds the information payback hides: total value over time and strategic fit. Offering phasing acknowledges his concern about risk constructively.`,
                  quality: "best",
                },
                {
                  text: "Agree. Faster payback means lower risk, so Option B is the better investment.",
                  feedback: `Faster payback does mean less exposure, but it ignores the size of the total benefit. Option B delivers about R1.5m a year less benefit than the WMS and doesn't support growth, so over five years it creates less value and leaves the growth problem unsolved.`,
                  quality: "poor",
                },
                {
                  text: "Explain that payback is an outdated measure and that NPV is what really matters.",
                  feedback: `NPV is a more complete measure, but dismissing the FD's preferred metric as outdated is a poor way to win his support. Payback captures real concerns about risk and cash.`,
                  quality: "poor",
                },
                {
                  text: "Suggest doing Option B now and revisiting the WMS in a year.",
                  feedback: `This could be a sensible compromise and is worth discussing. But Yusuf should first make sure Graham sees the full comparison; otherwise the decision is being made on incomplete information.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Lay out benefits and costs year by year as net cash flows. Every financial measure comes from this table.",
                "Payback is when cumulative cash turns positive. Intuitive and risk-focused, but blind to what happens afterwards.",
                "ROI compares total net gain to investment. Always state your definition and period.",
                "Choose which measures to lead with based on your approver, and don't dismiss the measures they prefer.",
              ],
            },
          ],
        },
        {
          id: "npv-and-time-value",
          title: "Time Value of Money and NPV",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Would you rather have R1,000 today or R1,000 in three years' time? Today, obviously. You could invest it, pay off debt, or simply avoid the risk that the future payment never arrives. Money in the future is worth less than money now. This is the **time value of money**, and it is why serious financial analysis doesn't simply add up cash flows across years.

**Discounting** converts future cash flows into today's value. The rate you use, the **discount rate**, reflects what the organisation could earn elsewhere or what its capital costs, plus an allowance for risk. Many South African companies use rates somewhere between 10% and 16%; your finance team will tell you what to use. Karoo Fresh uses **12%**.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "How discounting works",
              md: `At 12%, R1 received in one year is worth R1 ÷ 1.12 ≈ **R0.89** today. R1 received in two years is worth R1 ÷ 1.12² ≈ **R0.80**. In five years, about **R0.57**.

These multipliers are called **discount factors**. You multiply each year's net cash flow by its factor to get its **present value (PV)**. Spreadsheets do this with a single function, but understanding the logic means you can explain it, and spot when it's being misused.`,
            },
            {
              type: "table",
              caption: "Karoo Fresh, Option C: discounted cash flow at 12% (R millions)",
              headers: ["", "Year 0", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "Total"],
              rows: [
                ["Net cash flow", "(3.00)", "0.50", "1.70", "1.70", "1.70", "1.70", "4.30"],
                ["Discount factor (12%)", "1.000", "0.893", "0.797", "0.712", "0.636", "0.567", ""],
                ["Present value", "(3.00)", "0.45", "1.36", "1.21", "1.08", "0.96", "**NPV ≈ 2.06**"],
              ],
            },
            {
              type: "text",
              md: `**Net present value (NPV)** is the sum of all present values, including the upfront investment. For Karoo Fresh it is about **R2.1m**. In plain English: after accounting for the fact that future rand are worth less than today's, and after recovering the full R3.0m investment, the WMS creates about R2.1m of value over five years compared with doing nothing.

The decision rule is simple: **a positive NPV means the investment earns more than the discount rate**, so it creates value. A negative NPV means the money would be better used elsewhere at that rate. When comparing options, the one with the highest NPV creates the most value, provided the risks are comparable.

Notice the difference between the undiscounted total (R4.3m) and the NPV (R2.1m). Discounting roughly halved the apparent value, because most benefits arrive in later years. This is why finance teams prefer NPV: it doesn't let distant benefits look as good as near ones.`,
            },
            {
              type: "framework",
              title: "Explaining NPV to a non-financial audience",
              intro: "A simple script you can adapt.",
              steps: [
                { name: "What it means", description: "'NPV is the value the project creates, in today's money, after paying back the investment and allowing for the return we could get elsewhere.'" },
                { name: "The number", description: "'At our standard 12% rate, the WMS creates about R2.1 million of value over five years.'" },
                { name: "The comparison", description: "'That compares with about R1.9 million for the scanners-only option and a negative value for the custom build.'" },
                { name: "The caveat", description: "'Like any forecast, it depends on our assumptions, especially the benefits, which is why the next section tests what happens if they're lower.'" },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "IRR in one paragraph",
              md: `You may also hear about the **internal rate of return (IRR)**: the discount rate at which NPV would be exactly zero. For Karoo Fresh it's roughly 33%, well above the 12% hurdle. IRR is useful as a headline ("this project returns about a third a year"), but it can mislead when comparing projects of different sizes or with unusual cash-flow patterns. Use it alongside NPV, not instead of it.`,
            },
            {
              type: "scenario",
              title: "The discount rate debate",
              situation: `Reviewing the case, the external IT consultant suggests that Yusuf use an 8% discount rate "because interest rates have come down", which would increase the NPV. Graham's finance team uses 12% as the company standard for all investment decisions.`,
              question: "What should Yusuf do?",
              options: [
                {
                  text: "Switch to 8%. A higher NPV will make the case more attractive.",
                  feedback: `Choosing a discount rate to improve the result is a red flag that any FD will spot. It also makes the WMS impossible to compare fairly with other investments evaluated at 12%.`,
                  quality: "poor",
                },
                {
                  text: "Use the company's 12% standard. If the consultant's point is valid, raise it with Graham as a general question, not as a change for this case only.",
                  feedback: `Exactly right. Consistency across all investment decisions is the whole point of a standard rate. The question of whether the company rate should change is a legitimate one for finance to consider, separately and for all projects.`,
                  quality: "best",
                },
                {
                  text: "Show results at both 8% and 12% and let the board decide which to believe.",
                  feedback: `Showing sensitivity to the discount rate can be useful, but presenting two headline NPVs invites confusion and looks like an attempt to anchor on the higher number. Use the standard rate as the headline and mention others only as a sensitivity.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Money today is worth more than money later. Discounting converts future cash flows into today's value.",
                "Use your organisation's standard discount rate. Never choose a rate to flatter the result.",
                "NPV is the sum of discounted cash flows including the investment. Positive NPV means the project creates value at that rate.",
                "Discounting reduces the weight of distant benefits, which is why NPV is usually much smaller than the undiscounted total.",
                "Be ready to explain NPV in one plain-English sentence.",
              ],
            },
          ],
        },
        {
          id: "sensitivity-and-scenarios",
          title: "Stress-testing: Sensitivity and Scenarios",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Every number in a business case is a forecast, and forecasts are wrong. The question approvers really want answered is not "what is the NPV?" but **"how wrong could you be before this becomes a bad decision?"** Sensitivity analysis answers that question directly, and it is the single most effective way to build confidence with a sceptical finance audience.`,
            },
            {
              type: "framework",
              title: "Three ways to stress-test a case",
              steps: [
                { name: "One-variable sensitivity", description: "Change one key assumption at a time (benefits, costs, timing) and show the effect on NPV and payback. This shows which assumptions matter most." },
                { name: "Break-even analysis", description: "Find how far a key assumption can move before NPV hits zero. 'Benefits can fall 27% before the investment stops paying for itself' is a powerful sentence." },
                { name: "Scenarios", description: "Combine several assumptions into coherent stories: a pessimistic case (late go-live, lower benefits, cost overrun), a base case and an optimistic case. Explain what would have to happen for each." },
              ],
            },
            {
              type: "table",
              caption: "Karoo Fresh, Option C: sensitivity of NPV at 12% (R millions)",
              headers: ["Change from base case", "NPV", "Payback", "Still worth doing?"],
              rows: [
                ["Base case", "2.1", "~2.5 years", "Yes"],
                ["One-off costs 20% higher (R3.6m)", "1.5", "~2.8 years", "Yes"],
                ["Go-live delayed: no benefits in Year 1", "1.0", "~3.2 years", "Yes, marginally"],
                ["Benefits 20% lower throughout", "0.5", "~3.3 years", "Yes, but thin"],
                ["Benefits 30% lower throughout", "(0.2)", "~3.9 years", "No, at 12%"],
                ["Break-even point", "0", "", "Benefits can fall about 27% before NPV is negative"],
              ],
            },
            {
              type: "text",
              md: `This table tells Graham something far more useful than a single NPV. **The case is resilient to cost overruns but sensitive to benefits.** A 20% cost overrun still leaves a healthy NPV; a 27% shortfall in benefits wipes it out. That tells everyone where to focus: Yusuf needs strong evidence for the benefits, and the implementation plan needs to protect benefit delivery (training, data quality, adoption) even more than budget.

Sensitivity also exposes **the most important assumption**. For Karoo Fresh, it's the R0.8m reduction in write-offs. If Graham doubts that figure, Yusuf can show it's based on three months of expiry data and a peer distributor's results, and he can propose measuring it monthly from go-live.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Turn sensitivity into a control mechanism",
              md: `The variables your case is most sensitive to should become the metrics you track after approval. Yusuf proposes a review at month six after go-live: if picking accuracy and write-offs aren't on track, the project team presents a recovery plan. Approvers love this, because it shows you've connected the analysis to how the project will be run.`,
            },
            {
              type: "scenario",
              title: "Presenting the downside",
              situation: `Yusuf's sensitivity analysis shows that if benefits come in 30% lower than forecast, the NPV turns slightly negative. A colleague advises him to leave the downside scenarios out of the board pack: "It just gives them a reason to say no."`,
              question: "What should Yusuf do?",
              options: [
                {
                  text: "Include the sensitivity table, highlight the break-even point (benefits can fall about 27%), and explain the evidence behind the benefits and how they will be tracked.",
                  feedback: `This is the right approach. Showing the downside with a clear break-even, evidence and a tracking plan demonstrates rigour and gives approvers the confidence to say yes. It turns a potential weakness into a sign of a well-managed project.`,
                  quality: "best",
                },
                {
                  text: "Take the advice and show only the base case, since it is his best estimate.",
                  feedback: `Hiding the downside makes the case look more certain than it is. Experienced approvers will ask about it anyway, and discovering it wasn't shown damages trust. If benefits do fall short later, Yusuf will have no cover.`,
                  quality: "poor",
                },
                {
                  text: "Include the downside but cut the benefits forecast to make the base case more conservative.",
                  feedback: `Building in conservatism is fine if it's done transparently, but adjusting the base case to avoid an uncomfortable sensitivity result muddles the analysis. Present the honest base case and its sensitivities; let the approvers see both.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "bbc-key-assumption",
              prompt:
                "For a proposal you're working on, which single assumption would most change the answer if it were wrong? What evidence do you have for it, and how could you track it after approval?",
            },
            {
              type: "takeaways",
              items: [
                "Approvers want to know how wrong you could be before the decision turns bad. Sensitivity analysis answers that.",
                "Use one-variable sensitivity, break-even analysis and coherent scenarios.",
                "Identify the assumption your case is most sensitive to, and put your best evidence behind it.",
                "Show the downside. Hiding it damages trust; presenting it with a plan builds confidence.",
                "Turn the most sensitive variables into post-approval tracking metrics.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bbc-m4-q1",
          prompt:
            "A project costs R1.0m upfront and generates net cash flows of R0.3m in Year 1, R0.4m in Year 2 and R0.5m in Year 3. What is the approximate payback period?",
          options: ["About 1.5 years", "About 3 years", "About 2 years", "About 2.6 years"],
          correctIndex: 3,
          explanation:
            "Cumulative cash: −1.0, −0.7 (Y1), −0.3 (Y2), +0.2 (Y3). In Year 3 you need R0.3m of R0.5m, so payback is 2 + 0.3/0.5 = 2.6 years.",
        },
        {
          id: "bbc-m4-q2",
          prompt: "What does a positive NPV tell an approver?",
          options: [
            "That the project will definitely make a profit",
            "That, on the forecast cash flows, the project earns more than the discount rate and so creates value",
            "That the project pays back within the evaluation period",
            "That the project has a higher ROI than other options",
          ],
          correctIndex: 1,
          explanation:
            "Positive NPV means that, if the forecasts are right, the investment beats the return required by the discount rate. It says nothing certain about the future, and it isn't the same as payback or ROI.",
        },
        {
          id: "bbc-m4-q3",
          prompt:
            "Why is a project's NPV usually smaller than the simple sum of its net cash flows?",
          options: [
            "Because NPV excludes the initial investment",
            "Because NPV only counts the first three years",
            "Because future cash flows are discounted to reflect the time value of money",
            "Because NPV deducts tax",
          ],
          correctIndex: 2,
          explanation:
            "Discounting reduces the value of each future cash flow, and the reduction is larger the further away it is. Projects with benefits concentrated in later years see the biggest difference.",
        },
        {
          id: "bbc-m4-q4",
          prompt:
            "Sensitivity analysis shows your case still has a positive NPV with a 25% cost overrun, but turns negative if benefits fall by 15%. What is the most useful conclusion?",
          options: [
            "The case depends heavily on benefits, so the evidence for them and the plan to deliver them deserve the most attention",
            "The case is very robust and needs no further work",
            "The cost estimates are too conservative and should be reduced",
            "The case should be rejected because benefits are uncertain",
          ],
          correctIndex: 0,
          explanation:
            "Sensitivity analysis shows where the risk lies. Here, benefits are the critical variable, so that's where to strengthen the evidence and focus implementation and tracking.",
        },
      ],
    },
    // ───────────────────────────── MODULE 5
    {
      id: "risk-structure-and-approval",
      title: "Risk, Structure and Getting to Yes",
      summary:
        "The final module covers the delivery case and the human side of approval: setting out risks, assumptions and dependencies honestly, structuring the document so the recommendation is clear on page one, and steering the case through stakeholders and the approval meeting.",
      lessons: [
        {
          id: "risks-assumptions-dependencies",
          title: "Risks, Assumptions and Dependencies",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Experienced approvers have seen many projects go wrong. When a case presents no risks, they don't conclude the project is safe; they conclude the author hasn't thought about it. A clear, honest risk section is one of the strongest signals of a credible case.

It helps to separate three related ideas:

- **Risks** are uncertain events that could harm the project if they happen: a vendor goes out of business, key staff leave during implementation, data migration takes twice as long.
- **Assumptions** are things you are treating as true for planning purposes but haven't proven: benefits ramp up to 50% in Year 1, the existing ordering system can integrate with the WMS, current volumes grow at 15%.
- **Dependencies** are things outside the project's control that it needs: the IT team finishing a network upgrade, a supplier delivering hardware, another project cleaning the product master data.`,
            },
            {
              type: "table",
              caption: "Karoo Fresh: top risks (extract from the risk register)",
              headers: ["Risk", "Likelihood", "Impact", "Mitigation", "Owner"],
              rows: [
                ["Poor product master data delays go-live", "High", "Medium: 1–2 month delay; NPV falls ~R0.2m per month of delay", "Data clean-up starts now, before contract signature; included in internal cost", "Procurement manager"],
                ["Low adoption by pickers: workarounds continue", "Medium", "High: benefits shortfall; NPV negative if benefits fall over 27%", "Supervisors involved in design; super-users on every shift; accuracy tracked daily", "Warehouse manager"],
                ["Integration with ordering system harder than quoted", "Medium", "Medium: cost overrun up to R250,000", "Fixed-price integration clause; technical proof-of-concept in month one", "IT consultant"],
                ["Go-live disrupts festive-season peak", "Low if planned", "High: missed deliveries to key accounts", "Contractual go-live no later than end of August; no go-live after September", "Operations manager"],
              ],
            },
            {
              type: "framework",
              title: "Writing a useful risk entry",
              steps: [
                { name: "Be specific", description: "'Pickers revert to paper lists when scanners are slow' rather than 'change management risk'." },
                { name: "Rate likelihood and impact honestly", description: "Use your organisation's scale. Link impact to the financial case where possible." },
                { name: "Give a real mitigation", description: "An action that reduces likelihood or impact, with a cost if it has one. 'Monitor closely' is not a mitigation." },
                { name: "Name an owner", description: "One person responsible for watching and acting on the risk." },
                { name: "Connect to the decision", description: "Explain whether residual risks are acceptable, and what would trigger a pause or rethink." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Stage gates reduce the approver's risk",
              md: `One of the best ways to handle uncertainty is to structure the approval in stages. Yusuf proposes that the board approves the full budget, but releases only R0.6m initially for data clean-up and an integration proof-of-concept. If the proof-of-concept fails, Karoo Fresh can stop with limited loss, or fall back to Option B. Stage gates turn a big, scary yes into a series of smaller, safer ones.`,
            },
            {
              type: "scenario",
              title: "The unwelcome risk",
              situation: `Two weeks before the board meeting, Yusuf learns that the WMS vendor's only South African implementation partner has recently lost two senior consultants. This could slow the project. The vendor assures him it won't be a problem. Including it means rewriting part of the risk section and possibly alarming the board.`,
              question: "What should Yusuf do?",
              options: [
                {
                  text: "Leave it out. The vendor has given assurances, and it may not turn out to matter.",
                  feedback: `If the risk materialises and the board learns Yusuf knew about it, his credibility and the project's support will suffer badly. Vendor assurances are not a mitigation.`,
                  quality: "poor",
                },
                {
                  text: "Delay the board submission until the partner has rebuilt its team.",
                  feedback: `This might be appropriate if the risk were severe, but it postpones benefits and the festive-season window. It's an option to consider, not the default response to a manageable risk.`,
                  quality: "ok",
                },
                {
                  text: "Add it to the risk register with a specific mitigation, such as requiring named consultants in the contract and a penalty or exit clause if milestones slip, and mention it briefly in the summary.",
                  feedback: `This is the right approach. It is honest, specific and pairs the risk with concrete contractual protection. Raising it proactively shows the board that Yusuf is managing the project, not just promoting it.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A case with no risks looks naïve, not safe. Honest risk sections build credibility.",
                "Distinguish risks (uncertain events), assumptions (things treated as true) and dependencies (things outside your control).",
                "Good risk entries are specific, honestly rated, linked to the financial case, mitigated with real actions and owned.",
                "Stage gates let approvers commit in smaller, safer steps.",
                "Raise new risks proactively, with a mitigation. Never hide what you know.",
              ],
            },
          ],
        },
        {
          id: "structuring-the-document",
          title: "Structuring the Document",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `You can have excellent analysis and still lose the decision if the document is hard to follow. Approvers often read only the first page closely, skim the rest, and dip into appendices when something worries them. Structure your case for that reader.

The guiding principle is **answer first**. State the recommendation and the ask at the very start, then provide the reasoning in a logical order. This is sometimes called the Pyramid Principle: lead with the conclusion, then group the supporting arguments beneath it, then put the evidence beneath those.`,
            },
            {
              type: "framework",
              title: "A business case structure that works",
              steps: [
                { name: "1. Executive summary (one page)", description: "The problem, the recommendation, the key numbers (cost, NPV, payback), the main risks and the specific decision requested. Someone who reads only this page should be able to decide." },
                { name: "2. The case for change", description: "Problem statement, baseline, cost of inaction and strategic link." },
                { name: "3. Options and recommendation", description: "Options considered, comparison and why the recommendation is best." },
                { name: "4. Financial case", description: "Costs, benefits, cash flows, payback, NPV and sensitivity." },
                { name: "5. Delivery case", description: "Plan, timeline, governance, risks, assumptions, dependencies and benefits tracking." },
                { name: "6. The ask and next steps", description: "Exactly what is being approved, any conditions or stage gates, and what happens next." },
                { name: "Appendices", description: "Detailed calculations, quotes, data sources, full risk register. Everything needed to check the work, kept out of the main flow." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Karoo Fresh executive summary (abridged)",
              md: `**Recommendation:** Approve R3.0m capital and R0.7m a year operating budget to implement a cloud warehouse management system, with R0.6m released immediately for data preparation and an integration proof-of-concept, and the balance released on successful completion (target: end of month two).

**Why:** Picking errors, stock write-offs and overtime cost about R4.8m a year and threaten two key accounts worth R14m. The warehouse cannot absorb planned 15% growth on current processes.

**Value:** Cash-releasing benefits of R2.4m a year at full run-rate. NPV of R2.1m at 12% over five years; payback about 30 months. Growth capacity and key-account protection are additional, uncounted benefits.

**Options:** Barcode scanners alone (R0.6m) pay back faster and have an NPV of about R1.9m, but deliver about R1.5m a year less benefit and don't support growth. A custom build costs 2.5 times as much with higher risk.

**Key risks:** Data quality, picker adoption and partner capacity, each with a named owner and mitigation. Benefits can fall 27% before NPV turns negative; we will track accuracy and write-offs monthly and report at month six.`,
            },
            {
              type: "text",
              md: `**SCQA for the opening.** If you need to open with a short narrative, for example in a presentation, the Situation–Complication–Question–Answer pattern works well. *Situation:* Karoo Fresh is growing and serves 340 customers from one warehouse. *Complication:* paper-based processes cause costly errors and can't scale. *Question:* how do we fix accuracy and support growth affordably? *Answer:* a cloud WMS, implemented in stages.

**Writing tips.** Use headings that state conclusions ("The WMS is the only affordable option that supports growth") rather than topics ("Options analysis"). Put numbers in tables, not paragraphs. Keep the main body as short as the decision allows. Define any acronym the first time. And have someone outside the project read the executive summary cold: if they can't tell you what you're asking for, rewrite it.`,
            },
            {
              type: "scenario",
              title: "The forty-page draft",
              situation: `Thabo, a programme manager at a Johannesburg bank, has written a 40-page business case for a branch-network refresh. It opens with eight pages of background on the history of the branch network and the bank's digital strategy. The recommendation and R45m request appear on page 31. The executive committee meeting is in five days.`,
              question: "What is the most valuable change Thabo can make in the time available?",
              options: [
                {
                  text: "Cut the document to 20 pages by shortening every section.",
                  feedback: `A shorter document helps, but if the recommendation is still on page 15 the core problem remains. Restructuring matters more than trimming, and cutting evenly may remove important evidence.`,
                  quality: "ok",
                },
                {
                  text: "Write a one-page executive summary that leads with the recommendation, ask, key numbers and risks, and place it at the front. Move the background to an appendix.",
                  feedback: `This is the highest-value change. Executives will read the first page; if it gives them the recommendation, rationale and numbers, the rest becomes supporting evidence they can consult as needed. Moving background out of the main flow makes the document far easier to navigate.`,
                  quality: "best",
                },
                {
                  text: "Keep the structure, but add a bold note on page 1 directing readers to page 31.",
                  feedback: `This acknowledges the problem without fixing it. Readers still have to hunt for the reasoning, and it signals that the author knows the document is badly organised.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Structure for the busy reader: answer first, then reasoning, then evidence.",
                "The one-page executive summary should let someone decide without reading further.",
                "Use SCQA for a short narrative opening, and headings that state conclusions.",
                "Put detail in appendices so it's available for checking but doesn't obscure the argument.",
              ],
            },
          ],
        },
        {
          id: "getting-to-yes",
          title: "Pre-wiring and the Approval Meeting",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `In most organisations, important decisions are effectively made before the formal meeting. If the first time key approvers see your case is in the boardroom, you are taking an unnecessary risk. Surprises in meetings tend to produce defensive questions, deferrals and "let's take this offline".

**Pre-wiring** means walking each key stakeholder through the case individually before the meeting: hearing their concerns, answering questions and, where sensible, adjusting the case. By the time the meeting happens, there should be no surprises, and ideally the sponsor and financial approver will speak in support.`,
            },
            {
              type: "framework",
              title: "A pre-wiring plan",
              steps: [
                { name: "Map the decision-makers", description: "Use the roles from Module 1: sponsor, financial approver, reviewers, affected stakeholders. Note each person's likely position and main concern." },
                { name: "Sequence the conversations", description: "Usually sponsor first (to confirm direction), then finance (to test numbers), then reviewers and affected stakeholders. Adapt to your organisation's politics." },
                { name: "Listen more than you present", description: "Share the summary and ask: 'What would you need to see to support this? What concerns you?' Note objections precisely." },
                { name: "Adjust and close the loop", description: "Change the case where feedback improves it, and tell people what you changed. Where you can't accommodate a concern, explain why before the meeting." },
                { name: "Agree roles in the meeting", description: "Ask your sponsor to introduce the item and your finance partner to confirm they've reviewed the numbers. A finance nod is worth ten slides." },
              ],
            },
            {
              type: "text",
              md: `**In the meeting itself**, assume you have less time than scheduled. Prepare a three-minute version: the problem, the recommendation, the numbers, the main risk and the ask. Then stop talking and invite questions. The discussion is where approvers build confidence, so treat questions as good news.

When you are asked something you don't know, say so and commit to a time for the answer: "I don't have the exact figure for that; I'll confirm by Thursday." Guessing under pressure is one of the fastest ways to lose a room. When challenged on an assumption, point to the evidence and the sensitivity analysis: "If write-off reduction is half what we've assumed, NPV is still positive at about R0.8m."

**Have a fallback ready.** If approvers hesitate, offer a smaller yes: approve the first stage only, approve subject to a condition, or approve the do-minimum option now with a review in six months. A partial yes keeps momentum; a flat no often ends the conversation for a year.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "After approval: the case becomes a contract",
              md: `Once approved, your business case is the yardstick the project will be measured against. Keep the benefits owners, tracking metrics and stage gates alive. Report against them honestly. Nothing builds your credibility for the next business case like having delivered what you promised on the last one, or having flagged early and clearly when it wasn't going to plan.`,
            },
            {
              type: "scenario",
              title: "The objection in the room",
              situation: `At the Karoo Fresh board meeting, a non-executive director, Mrs Naidoo, who wasn't available for pre-wiring, says: "I'm worried about putting R3 million into a system when our biggest customer is reviewing all its suppliers. Shouldn't we wait until we know whether we keep them?"`,
              question: "How should Yusuf respond?",
              options: [
                {
                  text: "Explain that the analysis already shows a positive NPV, so the decision is clear.",
                  feedback: `This dismisses a legitimate strategic concern with a financial answer. Mrs Naidoo is asking about a risk the NPV doesn't capture. She is likely to feel unheard and to vote against or ask for deferral.`,
                  quality: "poor",
                },
                {
                  text: "Agree to defer the decision until the customer review is complete.",
                  feedback: `Deferral might sometimes be right, but agreeing immediately concedes the point without testing it. The WMS may actually help retain the customer, and delay pushes go-live into the festive season.`,
                  quality: "poor",
                },
                {
                  text: "Say he will investigate the question and come back to the next board meeting with an analysis.",
                  feedback: `Honest if he truly hasn't considered it, and better than guessing. But it costs a month, and he probably has enough information to give a partial answer now while offering to follow up on details.`,
                  quality: "ok",
                },
                {
                  text: "Acknowledge the concern, point out that order accuracy is one of the issues the customer has raised so the WMS strengthens the retention case, and show that the investment still pays back without that customer's volume. Offer the staged approach as a way to limit exposure.",
                  feedback: `This is the strongest response. It takes the concern seriously, reframes the WMS as part of the answer to the customer risk, provides evidence of resilience and offers a way to limit exposure. If Yusuf hasn't run the without-this-customer scenario, he should say so and offer to provide it quickly.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "bbc-prewiring-plan",
              prompt:
                "For your next significant proposal, list the three or four people you most need to pre-wire, in what order, and the one question you most want to ask each of them.",
            },
            {
              type: "takeaways",
              items: [
                "Important decisions are often made before the meeting. Pre-wire key stakeholders individually.",
                "Listen for concerns, adjust where it improves the case, and close the loop before the meeting.",
                "Prepare a three-minute version, welcome questions, and never guess when you don't know.",
                "Have a fallback, such as a first-stage approval or a conditional yes, to keep momentum.",
                "After approval, the business case is the yardstick. Track and report against it honestly.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "bbc-m5-q1",
          prompt:
            "'The project assumes the existing ordering system can connect to the new WMS through its standard interface.' What is this?",
          options: ["A risk", "A dependency", "An assumption", "A mitigation"],
          correctIndex: 2,
          explanation:
            "It's something being treated as true for planning that hasn't been proven: an assumption. Testing it early (for example with a proof-of-concept) would reduce the associated risk.",
        },
        {
          id: "bbc-m5-q2",
          prompt: "Which risk mitigation is most useful?",
          options: [
            "'Require named senior consultants in the implementation contract, with a fee reduction if agreed milestones slip.'",
            "'Monitor the vendor closely throughout the project.'",
            "'The vendor has assured us this won't be an issue.'",
            "'Escalate to the steering committee if problems arise.'",
          ],
          correctIndex: 0,
          explanation:
            "A real mitigation is a specific action that reduces likelihood or impact. Monitoring and escalation are responses after the fact, and vendor assurances aren't mitigation at all.",
        },
        {
          id: "bbc-m5-q3",
          prompt:
            "What should someone who reads only the executive summary of your business case be able to do?",
          options: [
            "Understand the history of the problem in detail",
            "Check all of your calculations",
            "See the full risk register",
            "Make the decision: they should know the problem, recommendation, key numbers, main risks and the exact ask",
          ],
          correctIndex: 3,
          explanation:
            "The executive summary must stand alone as a basis for decision. Detail and evidence belong in the body and appendices for readers who want to check.",
        },
        {
          id: "bbc-m5-q4",
          prompt:
            "In the approval meeting, a director asks a detailed question about maintenance costs that you can't answer precisely. What should you do?",
          options: [
            "Give your best guess confidently to avoid looking unprepared",
            "Say you don't have the exact figure, give any range you're confident in, and commit to confirming by a specific date",
            "Redirect to a different topic where you have stronger data",
            "Explain that maintenance costs are immaterial to the decision",
          ],
          correctIndex: 1,
          explanation:
            "Honesty plus a commitment preserves credibility. Guessing under pressure risks being wrong in front of the people whose trust you need; deflecting or dismissing the question looks evasive.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "bbc-final-q1",
        prompt:
          "A marketing manager's business case begins: 'We recommend purchasing a marketing automation platform with AI-driven segmentation, multichannel journeys and real-time dashboards.' What is the most important improvement?",
        options: [
          "Add more detail about the AI capabilities",
          "Open with the business problem and its cost, for example low lead conversion and its effect on revenue, before introducing any solution",
          "Include vendor testimonials",
          "Add a glossary of technical terms",
        ],
        correctIndex: 1,
        explanation:
          "The case starts with features of a solution. Approvers first need a reason to act: a quantified business problem linked to their priorities.",
      },
      {
        id: "bbc-final-q2",
        prompt:
          "A hospital group is considering a R12m investment in a new patient-scheduling system. Which option set is most appropriate for the business case?",
        options: [
          "The recommended system only, with a detailed implementation plan",
          "The recommended system and two more expensive alternatives",
          "Three vendors of essentially the same system",
          "Do nothing, a do-minimum fix to the current system, the recommended system, and a phased rollout of it",
        ],
        correctIndex: 3,
        explanation:
          "A good option set spans the range of genuine choices, including the baseline and a do-minimum. Comparing only similar vendors or more expensive alternatives doesn't test whether the investment itself is justified.",
      },
      {
        id: "bbc-final-q3",
        prompt:
          "A case includes vendor fees and licences but not data migration, staff training or the time of internal subject experts. What is the most likely consequence if it is approved as written?",
        options: [
          "The project will overrun its budget and the plan will probably lack time for those activities",
          "Nothing, because these are normal operating costs",
          "The benefits will be higher than expected",
          "Finance will automatically add these costs later",
        ],
        correctIndex: 0,
        explanation:
          "Missing cost lines are the main source of overruns. If they aren't budgeted, they usually aren't planned for either, which also threatens the timeline and benefits.",
      },
      {
        id: "bbc-final-q4",
        prompt:
          "An automation project will free 1,500 hours a year of salaried staff time (worth R450,000). No roles will change, but the team expects 25% more volume next year that would otherwise need one extra hire costing R320,000. How should benefits be presented?",
        options: [
          "R450,000 cash-releasing benefit",
          "R770,000: the time saved plus the avoided hire",
          "R320,000 cash-releasing (avoided hire), with the remaining freed capacity described as a non-cash benefit",
          "No benefit, since nobody is leaving",
        ],
        correctIndex: 2,
        explanation:
          "The avoided hire is real money that won't be spent. The freed hours are capacity, not cash, unless they're used to avoid cost. Adding both double counts the same hours.",
      },
      {
        id: "bbc-final-q5",
        prompt:
          "Project A costs R2m and has an NPV of R1.5m and payback of 3 years. Project B costs R0.5m with an NPV of R0.6m and payback of 1.5 years. The company can afford both. What is the best advice?",
        options: [
          "Do only B, because it pays back faster",
          "Do only A, because it has the higher NPV",
          "Do neither until a cheaper option is found",
          "Both have positive NPV and are affordable, so both create value; prioritise based on capacity to deliver and risk",
        ],
        correctIndex: 3,
        explanation:
          "If capital isn't constrained and both have positive NPV, both create value. The choice is about delivery capacity and risk, not choosing one on a single metric.",
      },
      {
        id: "bbc-final-q6",
        prompt:
          "A colleague suggests using a 7% discount rate instead of the company standard of 13% because 'it's a low-risk project'. What is the best response?",
        options: [
          "Agree, since lower-risk projects deserve lower rates",
          "Use the standard 13% for the headline; if the risk argument has merit, raise it with finance as a policy question",
          "Use 7% but mention 13% in a footnote",
          "Avoid NPV and use payback instead",
        ],
        correctIndex: 1,
        explanation:
          "Consistency lets all investments be compared fairly. Adjusting the rate for one case invites suspicion. If there's a genuine case for risk-adjusted rates, it belongs in a policy discussion with finance.",
      },
      {
        id: "bbc-final-q7",
        prompt:
          "Your sensitivity analysis shows the project's NPV turns negative if one-off costs rise by 10%. Your contingency is 5%. What should you do?",
        options: [
          "Recognise the case is fragile on costs: firm up estimates (for example with fixed-price quotes), revisit contingency, and say clearly in the case that cost control is critical",
          "Increase the benefits forecast to restore headroom",
          "Remove the sensitivity table from the case",
          "Proceed; 10% is unlikely",
        ],
        correctIndex: 0,
        explanation:
          "Sensitivity analysis has revealed a vulnerability. The right response is to reduce cost uncertainty and be transparent, not to adjust benefits or hide the result.",
      },
      {
        id: "bbc-final-q8",
        prompt: "Which is the best example of a headline for the options section of a business case?",
        options: [
          "'Options analysis'",
          "'Four options were evaluated'",
          "'A phased cloud rollout is the only option that fits the budget and supports next year's expansion'",
          "'Options, criteria and scoring methodology'",
        ],
        correctIndex: 2,
        explanation:
          "Headings that state conclusions let a skimming reader follow the argument. Topic headings force them to read the section to learn what it says.",
      },
      {
        id: "bbc-final-q9",
        prompt:
          "One month before the board meeting, the financial director tells you privately that she thinks your benefits are too optimistic. What is the best next step?",
        options: [
          "Ask the MD to support the case so the FD's concerns carry less weight",
          "Keep the numbers and prepare to defend them in the meeting",
          "Cut the benefits by 30% across the board to satisfy her",
          "Ask which benefits concern her and why, review the evidence together, and adjust or strengthen the case accordingly",
        ],
        correctIndex: 3,
        explanation:
          "Pre-wiring is exactly for this. Understanding the specific concern lets you either strengthen the evidence or revise the numbers, and turns the FD into a co-owner of the forecast.",
      },
      {
        id: "bbc-final-q10",
        prompt:
          "A board is hesitant about approving R18m for a new production line because demand forecasts are uncertain. Which proposal is most likely to secure a sound decision?",
        options: [
          "Insist on full approval now to avoid losing the supplier's price",
          "Withdraw and resubmit next year",
          "Propose staged approval: R3m now for design and long-lead equipment, with the balance released if orders reach an agreed threshold by a set date",
          "Reduce the forecast and resubmit immediately",
        ],
        correctIndex: 2,
        explanation:
          "A stage gate lets the board commit a smaller amount while the key uncertainty (demand) is tested, with a clear trigger for the rest. It reduces the approver's risk without losing momentum.",
      },
      {
        id: "bbc-final-q11",
        prompt:
          "Which risk entry is most useful in a business case?",
        options: [
          "'Change management: medium risk. Mitigation: strong communication.'",
          "'Branch staff may keep using the old manual process if the tablet app is slow on low-bandwidth connections (likelihood medium; impact: up to 40% of efficiency benefits lost). Mitigation: offline mode tested at three rural branches before rollout. Owner: regional operations manager.'",
          "'There are various risks associated with this project, all of which will be managed.'",
          "'Technology risk: high.'",
        ],
        correctIndex: 1,
        explanation:
          "The useful entry is specific, rates likelihood and impact in terms linked to the financial case, gives a concrete mitigation and names an owner.",
      },
      {
        id: "bbc-final-q12",
        prompt:
          "Six months after go-live, your project's benefits are tracking at 60% of the business case. What should you do?",
        options: [
          "Report it promptly with the reasons and a recovery plan, and revise the forecast if needed",
          "Wait until the end of the year, in case it catches up",
          "Report only the benefits that are on track",
          "Explain that business cases are always optimistic",
        ],
        correctIndex: 0,
        explanation:
          "Once approved, the business case is the yardstick. Early, honest reporting with a recovery plan protects your credibility and gives leadership a chance to act, and it is what earns trust for the next case.",
      },
    ],
  },
};

export default course;
