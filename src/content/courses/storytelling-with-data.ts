import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "storytelling-with-data",
  description: `Most organisations are drowning in data and starving for insight. Every month, someone produces a 30-slide pack of charts, and every month the leadership team flips through it without changing a single decision. The problem isn't a lack of numbers. It's that numbers on their own don't tell anyone what to think or do. Someone has to find the point, choose the evidence that proves it, show it clearly and explain why it matters.

**Storytelling with Data** teaches you to be that person. You'll learn to move from data to insight by asking "so what?", to frame one big idea for a specific audience, and to give numbers the context that makes them meaningful (targets, trends, comparisons and per-unit measures). You'll learn the most common ways numbers mislead, so you can avoid them in your own work and spot them in others'. Then you'll learn to choose the right chart for the message, strip out clutter, use colour and titles to direct attention, and structure a data narrative that builds to a clear recommendation.

The course uses realistic before-and-after examples from retail, banking, healthcare, logistics and the public sector, with rand-based figures throughout. No specialist software or statistics background is required. If you can use a spreadsheet and you want your analysis to change decisions rather than decorate meetings, this course is for you.`,
  outcomes: [
    "Distinguish data, information and insight, and turn analysis into a single clear message for a specific audience",
    "Give numbers meaning through comparisons, trends, targets, per-unit measures and sensible rounding",
    "Recognise and avoid common ways numbers mislead, including misleading averages, small bases, truncated axes and confusing correlation with causation",
    "Choose the right chart for the message you need to convey",
    "Declutter charts and use colour, labels and action titles to direct attention to what matters",
    "Structure a data narrative that leads an audience from context to insight to recommendation",
    "Present data confidently in meetings and written reports, anticipating the questions it will raise",
  ],
  audience: [
    "Analysts and specialists who produce reports, dashboards or data packs for decision-makers",
    "Managers who present performance data to leadership teams, boards or clients",
    "Professionals in finance, marketing, operations, HR and the public sector who need their numbers to drive action",
    "Anyone who has watched a room of executives glaze over at a chart",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "why-data-needs-a-story",
      title: "Why Data Needs a Story",
      summary:
        "Data doesn't speak for itself. This module explains the difference between data, information and insight, why 'data dumps' fail, and how to define a single big idea for a specific audience before you build a single chart.",
      lessons: [
        {
          id: "from-data-dump-to-insight",
          title: "From Data Dump to Insight",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Picture a monthly operations review at a regional retailer. The analyst presents 24 slides: sales by region, sales by category, footfall, basket size, stock availability, staff hours, shrinkage. Every chart is accurate. At the end, the managing director asks, "So what should we do?" There's an awkward silence.

This is the **data dump**: presenting everything you have in the hope that the audience will find the meaning themselves. It feels thorough and safe. You can't be accused of leaving anything out. But it pushes the hardest work, interpretation, onto the people with the least time to do it.

The alternative is to do the interpretation yourself and present it as a clear argument, with the data as evidence. That's what we mean by storytelling with data. It isn't about adding drama or anecdotes. It's about **making a point with numbers**.`,
            },
            {
              type: "framework",
              title: "Data, information, insight, action",
              intro: "Each level adds meaning. Decision-makers need the top two.",
              steps: [
                { name: "Data", description: "Raw facts and figures. 'Store 14 sold R2.1m in March.'" },
                { name: "Information", description: "Data organised with context, so it can be compared. 'Store 14's March sales were 18% below the same month last year, while the region was up 4%.'" },
                { name: "Insight", description: "An explanation of what is happening and why it matters. 'Store 14's decline began when the new competitor opened 800 metres away. We're losing mainly in fresh produce, where they're 12% cheaper.'" },
                { name: "Action", description: "What should be done about it. 'Match prices on the top 30 fresh lines at Store 14 for three months and measure whether we recover share.'" },
              ],
            },
            {
              type: "text",
              md: `The bridge from information to insight is the question **"so what?"** Ask it of every chart. If you can't answer it in one sentence, the chart probably isn't ready for a decision-maker, or doesn't belong in the presentation at all.

Getting to insight usually needs more than looking at the numbers. It often requires talking to people who know the context (store managers, salespeople, operators), checking alternative explanations, and being willing to say "I think this is what's going on" with appropriate confidence. That's uncomfortable for many analysts, who prefer to let the data "speak for itself". But data never speaks for itself. Someone always interprets it, and if you don't, your audience will, perhaps wrongly.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Before and after: one slide",
              md: `**Before:** Slide title "Customer complaints by category, Jan–Jun". A bar chart with 11 categories, all the same colour, and a legend.

**After:** Slide title "**Delivery complaints have tripled since we changed courier in March; every other category is flat.**" The same chart, but with delivery highlighted in a strong colour and the other ten categories in grey, plus a small annotation at March: "Courier switch".

The data hasn't changed. The second version tells the audience what to see and why it matters in under five seconds.`,
            },
            {
              type: "scenario",
              title: "The monthly pack",
              situation: `Nkosinathi, a business intelligence analyst at a short-term insurer in Johannesburg, produces a 30-slide monthly claims pack for the executive committee. His new manager says the exco "doesn't really use it". Nkosinathi is proud of how comprehensive it is and worries that cutting it down will mean leaving out something important.`,
              question: "What's the best way for him to improve the pack?",
              options: [
                {
                  text: "Keep all 30 slides but add more colour and modern chart styles to make them more engaging.",
                  feedback: `Better design can help readability, but it doesn't solve the core problem: the pack shows information without insight. A prettier data dump is still a data dump.`,
                  quality: "poor",
                },
                {
                  text: "Cut the pack to ten slides by removing the charts that are least often discussed.",
                  feedback: `A shorter pack is easier to read, but if the remaining ten slides still lack insight, the exco won't use it any more than before. Cutting helps; interpreting helps more.`,
                  quality: "ok",
                },
                {
                  text: "Open with one page of the three or four most important insights and their implications, each linked to supporting charts, and move the rest to an appendix.",
                  feedback: `This is the most effective change. The exco gets the "so what" immediately, while nothing is lost: the full detail is still available for anyone who wants it. It also forces Nkosinathi to interpret the data, which is where his real value lies.`,
                  quality: "best",
                },
                {
                  text: "Ask the exco members which charts they want and only include those.",
                  feedback: `Consulting the audience is valuable, but executives often don't know which charts they need until they see an insight. This approach makes Nkosinathi an order-taker rather than an analyst who brings perspective.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "swd-so-what",
              prompt:
                "Look at a chart or report you've produced recently. Can you state its 'so what' in one sentence? If not, what additional context or investigation would you need?",
            },
            {
              type: "takeaways",
              items: [
                "A data dump pushes interpretation onto the people with least time to do it.",
                "Storytelling with data means making a point with numbers, using data as evidence for an argument.",
                "Data → information → insight → action. Decision-makers need insight and action.",
                "Ask 'so what?' of every chart. If you can't answer in one sentence, it isn't ready.",
                "Data never speaks for itself. If you don't interpret it, your audience will.",
              ],
            },
          ],
        },
        {
          id: "audience-and-big-idea",
          title: "Your Audience and Your Big Idea",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Before you open a charting tool, you need answers to two questions: **who is this for**, and **what do I want them to know or do?** Skipping this step is the main reason data presentations wander.

It also helps to separate two very different activities. **Exploratory analysis** is what you do to find the insight: slicing data a dozen ways, making many rough charts, following hunches. **Explanatory communication** is what you do to share the insight with others. Most of your exploratory charts should never be shown. Presenting the explorer's journey ("first I looked at this, then I noticed that…") is one of the most common causes of the data dump.`,
            },
            {
              type: "framework",
              title: "The big idea",
              intro: "Before building anything, write your big idea: one complete sentence that would stand alone if it were the only thing your audience remembered.",
              steps: [
                { name: "It states your point of view", description: "Not a topic ('Q3 churn analysis') but a claim ('Q3 churn rose because of the price increase, not service problems')." },
                { name: "It conveys what's at stake", description: "Why should the audience care? 'If we don't address it, we'll lose about R14m of annual revenue.'" },
                { name: "It is one sentence", description: "If you need two sentences, you may have two ideas. Choose the one that matters most for this audience." },
                { name: "It points to action", description: "Where appropriate, the big idea implies a decision: 'We should offer existing customers a 12-month price lock.'" },
              ],
            },
            {
              type: "table",
              caption: "Topic versus big idea",
              headers: ["Topic (not enough)", "Big idea (what to aim for)"],
              rows: [
                ["Staff turnover in the call centre", "Call-centre turnover has doubled among agents on the night shift, and fixing their transport allowance would cost less than one month of recruiting."],
                ["Clinic waiting times", "Waiting times at our three busiest clinics could fall by a third if we moved routine prescription collections to a separate fast lane."],
                ["Digital channel performance", "Mobile app users spend 40% more than branch-only customers, so moving another 50,000 customers onto the app is worth about R30m a year."],
                ["Fleet fuel costs", "Fuel costs rose 22%, but only 8 points were the price; the rest came from routes that grew longer after the depot move."],
              ],
            },
            {
              type: "text",
              md: `**Tailor the big idea to the audience.** The same analysis can support different big ideas for different people. For a CFO, the churn story might focus on revenue at risk; for the head of customer service, on which customer segments are leaving; for the product team, on which features lapsed customers used least. Ask yourself: what decision does this person make, and what do they need to know to make it well?

**Test it on someone.** Say your big idea out loud to a colleague who doesn't know the analysis. If they respond "so what?" or "what do you mean?", sharpen it. If they say "really? why?", you've probably got it: you've made a claim interesting enough that they want the evidence.`,
            },
            {
              type: "scenario",
              title: "Choosing the big idea",
              situation: `Fatima, an analyst at a regional hospital group, has analysed six months of emergency department data. She found: (1) average waiting time has risen from 2.1 to 3.4 hours; (2) most of the increase is between 6 p.m. and midnight; (3) evening staffing hasn't changed in three years while evening arrivals are up 30%; and (4) patient satisfaction has fallen. She's presenting to the hospital's general manager, who controls staffing budgets.`,
              question: "Which big idea is best for this audience?",
              options: [
                {
                  text: "'Evening waiting times have soared because arrivals are up 30% while evening staffing hasn't changed in three years. Adding staff to the 6 p.m.–midnight shift would address most of the problem.'",
                  feedback: `This is the strongest big idea for this audience. It names the cause, implies the stakes and points to a specific decision within the general manager's control: evening staffing. All four findings can now support it as evidence.`,
                  quality: "best",
                },
                {
                  text: "'Emergency department performance has deteriorated across several measures over the past six months.'",
                  feedback: `This is a topic summary, not a big idea. It states no cause, no stakes and no action. The general manager will want to know why, and what to do.`,
                  quality: "poor",
                },
                {
                  text: "'Patient satisfaction in the emergency department has fallen significantly.'",
                  feedback: `This is a real finding, but it's an outcome rather than the actionable insight. It doesn't tell the general manager what's driving the problem or what lever to pull.`,
                  quality: "poor",
                },
                {
                  text: "'Average emergency waiting time has risen 62% in six months.'",
                  feedback: `A striking, specific number that will get attention, which is a good start. But it stops at information rather than insight: the general manager still doesn't know why or what to do.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Before building anything, decide who the audience is and what you want them to know or do.",
                "Separate exploratory analysis (finding the insight) from explanatory communication (sharing it).",
                "Write a one-sentence big idea that states a point of view, conveys what's at stake and points to action.",
                "Tailor the big idea to the decision your audience makes, and test it on a colleague.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "swd-m1-q1",
          prompt:
            "'Branch 7's loan approvals fell 25% in Q2, while all other branches were flat.' At which level of the data–information–insight–action framework is this?",
          options: ["Data", "Information", "Insight", "Action"],
          correctIndex: 1,
          explanation:
            "It organises data with context (a comparison with other branches), which makes it information. Insight would explain why it happened and why it matters; action would say what to do.",
        },
        {
          id: "swd-m1-q2",
          prompt: "Which of these is the best 'big idea' for a presentation?",
          options: [
            "'Analysis of Q3 customer churn'",
            "'Churn is a complex issue with many contributing factors'",
            "'Customer churn by region and product, Q1–Q3'",
            "'Churn rose in Q3 because customers on our oldest handset contracts left when their contracts ended; offering them an upgrade at month 22 could retain most of them'",
          ],
          correctIndex: 3,
          explanation:
            "A big idea states a point of view, conveys the stakes and points to action in one sentence. The others are topics or truisms.",
        },
        {
          id: "swd-m1-q3",
          prompt:
            "What is the main difference between exploratory and explanatory work with data?",
          options: [
            "Exploratory analysis finds the insight; explanatory communication shares it with others, usually with far fewer charts",
            "Exploratory work uses tables; explanatory work uses charts",
            "Exploratory work is for technical audiences; explanatory work is for non-technical ones",
            "There is no meaningful difference",
          ],
          correctIndex: 0,
          explanation:
            "Exploration involves many charts and dead ends. Explanation presents only what's needed to make the point. Showing the exploration journey is a common cause of data dumps.",
        },
        {
          id: "swd-m1-q4",
          prompt: "Why is it risky to 'let the data speak for itself'?",
          options: [
            "Because data is usually inaccurate",
            "Because executives don't understand charts",
            "Because someone will always interpret the data, and if you don't, your audience may interpret it wrongly or not at all",
            "Because it takes too long to present",
          ],
          correctIndex: 2,
          explanation:
            "Data needs interpretation to become insight. Leaving that to busy audiences means they may draw the wrong conclusion, or simply move on without acting.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "choosing-the-right-numbers",
      title: "Choosing the Right Numbers",
      summary:
        "A number on its own means almost nothing. This module shows how comparisons, trends, targets, per-unit measures and sensible rounding turn raw figures into meaning, and how to avoid the most common ways numbers mislead.",
      lessons: [
        {
          id: "context-makes-numbers-meaningful",
          title: "Context Makes Numbers Meaningful",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `"We had 412 customer complaints last month." Is that good or bad? There's no way to tell. It might be half of last year's figure, or four times the industry norm. It might be tiny for a business with two million customers or alarming for one with two thousand.

A number becomes meaningful only when it's **compared with something**. Choosing the right comparison is one of the most important decisions in data storytelling, because the comparison you pick shapes the conclusion your audience draws.`,
            },
            {
              type: "framework",
              title: "Five ways to give a number context",
              steps: [
                { name: "Against target or budget", description: "'Revenue was R48m against a budget of R52m, 8% short.' Tells the audience whether you're on plan." },
                { name: "Against the past (trend)", description: "'Up from R41m in the same quarter last year.' Shows direction and momentum. Use same-period comparisons when there's seasonality." },
                { name: "Against peers or benchmarks", description: "'Our 6% churn compares with an industry average of about 9%.' Shows relative performance. Be careful that the benchmark is genuinely comparable." },
                { name: "Per unit (normalising)", description: "'Complaints per 1,000 orders fell from 4.8 to 3.1.' Removes the effect of size or volume so you can compare fairly." },
                { name: "As a share of a whole", description: "'Gauteng accounts for 46% of revenue but 71% of bad debt.' Reveals concentration and imbalance." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "How the comparison changes the story",
              md: `A logistics company had 412 failed deliveries in October.

- **Against last October (310):** "Failed deliveries are up a third." → Sounds like a problem.
- **Per 1,000 deliveries (October volume up 60%):** "The failure rate fell from 2.6 to 2.2 per 1,000." → Actually an improvement.
- **Against target (1.5 per 1,000):** "Still 40% above target." → Improving, but not there yet.

All three are true. The per-unit and target comparisons together give the most honest and useful picture. Choosing only the first would have sent management chasing a problem that was actually getting better.`,
            },
            {
              type: "text",
              md: `**Absolute versus relative.** "Sales rose 150%" sounds impressive, unless it's from R20,000 to R50,000 in a business turning over R200m. "Costs rose R3m" sounds alarming, unless it's a 0.5% increase on a R600m base. Give both where it matters: "Online sales rose 150%, from R20,000 to R50,000, still under 0.1% of total revenue."

**Round for the audience.** Precision signals rigour in an appendix; in a headline it signals that you haven't thought about what matters. "R47,836,214" should usually be "R47.8m" or "about R48m". Percentages rarely need decimals: 23.4% versus 23% won't change any decision. Keep full precision available, but present the level of detail the decision needs.

**Use familiar units.** For a large number, translate it into something tangible: "R4.2m a year is about R11,500 a day" or "enough to fund 14 additional nurses". This helps non-specialists grasp scale.`,
            },
            {
              type: "scenario",
              title: "The headline number",
              situation: `Jabu, an analyst for a provincial health department, is reporting that the number of patients treated at community clinics rose from 1.8 million to 2.1 million over a year. Over the same period, the number of clinics rose from 140 to 175, and the province's population grew by about 2%. His director wants a headline for a ministerial briefing.`,
              question: "Which headline gives the most honest and useful picture?",
              options: [
                {
                  text: "'Clinic visits rose 17% to 2.1 million, driven by 35 new clinics. Visits per clinic actually fell slightly, from about 12,900 to 12,000.'",
                  feedback: `This is the most honest and useful framing. It gives the headline growth, explains its cause, and normalises per clinic to reveal that the new clinics are less busy, or existing ones are losing patients. That's a genuine insight the minister would want to probe.`,
                  quality: "best",
                },
                {
                  text: "'Clinic visits rose by 300,000, a 17% increase, the largest in five years.'",
                  feedback: `Accurate and attention-grabbing, but it may mislead. With 25% more clinics, more visits are expected. The minister could reasonably conclude that clinics became more productive, which isn't what the data shows.`,
                  quality: "poor",
                },
                {
                  text: "'Clinic visits rose well ahead of population growth (17% vs 2%).'",
                  feedback: `Comparing with population growth is a reasonable step toward context, but it ignores the most important driver, the 25% increase in clinics. It's partial context that could still mislead.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "swd-comparison-choice",
              prompt:
                "Choose a key metric you report regularly. Which of the five types of context do you usually give it? Which other comparison might change the story, and should you add it?",
            },
            {
              type: "takeaways",
              items: [
                "A number becomes meaningful only when compared with something. The comparison shapes the conclusion.",
                "Five types of context: target, trend, benchmark, per unit and share of a whole.",
                "Give both absolute and relative figures when either alone could mislead.",
                "Round to the precision the decision needs, and translate large numbers into tangible terms.",
              ],
            },
          ],
        },
        {
          id: "honest-numbers",
          title: "Honest Numbers: How Data Misleads",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most misleading data presentations aren't deliberate. They come from rushing, from wanting a clear story, or from not knowing the traps. But the effect is the same: decisions made on a false picture, and a loss of credibility when someone notices. Knowing the common traps protects you on both fronts, in your own work and when you're evaluating others'.`,
            },
            {
              type: "table",
              caption: "Seven common ways numbers mislead",
              headers: ["Trap", "Example", "Honest alternative"],
              rows: [
                ["Misleading average", "'Average customer spend is R3,200.' But a few corporate accounts spending R80,000 pull it up; most customers spend under R1,000.", "Report the median as well, or segment: 'Typical customer spends R850; 40 corporate accounts average R80,000.'"],
                ["Small base", "'Complaints in the Northern Cape up 200%!' (From 2 to 6.)", "Show the absolute numbers, or don't highlight changes on tiny bases."],
                ["Cherry-picked period", "Starting a trend chart at last year's lowest month to make growth look stronger.", "Use a consistent, justified period (e.g. the last 24 months) and note seasonality."],
                ["Truncated axis", "A bar chart whose y-axis starts at 90%, making 92% vs 94% look like a huge gap.", "Start bar charts at zero. If small differences matter, use a line or dot chart, or show the numbers directly."],
                ["Correlation as causation", "'Stores with more staff training have higher sales, so training drives sales.' (Bigger stores do more training and also have higher sales.)", "Say 'is associated with' unless you've controlled for other factors or run a test."],
                ["Survivorship bias", "'Our longest-serving clients rate us 9/10', ignoring the dissatisfied ones who already left.", "Include lost customers or note who is excluded."],
                ["Percentage confusion", "'Margin rose 5%' (from 20% to 21%: up 1 percentage point, or 5% relatively).", "Use 'percentage points' for changes in rates: 'margin rose 1 percentage point to 21%'."],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Averages hide the story",
              md: `Averages are useful but often conceal what matters most. An average delivery time of 2.5 days might combine 90% of orders arriving in 2 days and 10% taking 7. Customers in that 10% are the ones complaining, but the average looks fine. When you see an average, ask: what's the spread? Are there distinct groups? Would the median or a breakdown tell a different story?`,
            },
            {
              type: "text",
              md: `**Correlation and causation deserve special care** because they're at the heart of most business recommendations. If you recommend investing in staff training because trained stores sell more, you're making a causal claim. Before you do, ask:

1. **Could something else explain both?** (Store size, location, manager quality.)
2. **Could the causation run the other way?** (Do busy, profitable stores simply have more budget for training?)
3. **Is there a natural experiment or comparison?** (Stores that started training this year versus similar stores that didn't.)
4. **Could we test it?** (Train ten randomly chosen stores and compare with ten that wait.)

You don't need to be a statistician. You need to be honest about how strong your evidence is: "Trained stores sell 12% more. Some of that is likely because they're larger, but a pilot in ten comparable stores would tell us how much is due to training."`,
            },
            {
              type: "scenario",
              title: "The irresistible correlation",
              situation: `Thandeka, an HR analyst at a financial services firm, finds that employees who attended the voluntary leadership programme were promoted at twice the rate of those who didn't. The head of HR wants to present this to the executive committee as proof the programme works and to request a R3m budget increase.`,
              question: "What should Thandeka advise?",
              options: [
                {
                  text: "Present it as is. A 2× promotion rate is compelling evidence and will help secure the budget.",
                  feedback: `This ignores an obvious alternative explanation: ambitious, high-performing employees are more likely both to volunteer for a leadership programme and to be promoted. If an executive points that out, the case collapses and HR's credibility suffers.`,
                  quality: "poor",
                },
                {
                  text: "Don't present it, because correlation doesn't prove causation.",
                  feedback: `Too cautious. The finding is genuinely interesting and relevant; it just needs honest framing. Withholding useful evidence because it isn't perfect leaves the executive committee less informed.`,
                  quality: "ok",
                },
                {
                  text: "Present the finding honestly as an association, acknowledge that self-selection may explain part of it, and add any stronger evidence available, such as comparing attendees with colleagues of similar prior performance ratings.",
                  feedback: `This is the best advice. It keeps the striking finding but frames it honestly and strengthens it with a fairer comparison. If attendees still out-perform similar colleagues, the case is far more robust. Proposing a structured evaluation for the expanded programme would strengthen it further.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Most misleading data isn't deliberate, but the damage to decisions and credibility is the same.",
                "Watch for misleading averages, small bases, cherry-picked periods, truncated axes, survivorship bias and percentage confusion.",
                "When you see an average, ask about the spread, the median and distinct groups.",
                "Treat correlation with care: look for alternative explanations, reverse causation and fair comparisons.",
                "Be explicit about how strong your evidence is. Honest framing makes recommendations more credible.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "swd-m2-q1",
          prompt:
            "A company's gross margin rises from 30% to 33%. Which statement is most precise?",
          options: [
            "'Margin rose 3%.'",
            "'Margin rose 10%.'",
            "'Margin rose 3 percentage points, to 33%.'",
            "'Margin rose significantly.'",
          ],
          correctIndex: 2,
          explanation:
            "For changes in a rate, 'percentage points' avoids confusion. A rise from 30% to 33% is 3 percentage points, or a 10% relative increase. Saying 'rose 3%' is ambiguous.",
        },
        {
          id: "swd-m2-q2",
          prompt:
            "Monthly returns rose from 520 to 640, but orders rose from 26,000 to 40,000. What is the most useful way to report this?",
          options: [
            "'Returns per 1,000 orders fell from 20 to 16, even though total returns rose.'",
            "'Returns are up 23%.'",
            "'Returns increased by 120.'",
            "'Returns are stable.'",
          ],
          correctIndex: 0,
          explanation:
            "Normalising per 1,000 orders (520/26 = 20; 640/40 = 16) removes the effect of volume growth and shows the return rate actually improved. Reporting only the absolute rise would mislead.",
        },
        {
          id: "swd-m2-q3",
          prompt:
            "A report says average customer lifetime value is R12,000. You suspect a few very large customers are distorting it. What should you ask for?",
          options: [
            "A longer time period",
            "A bar chart instead of a table",
            "The industry average",
            "The median and a breakdown by customer segment",
          ],
          correctIndex: 3,
          explanation:
            "A few large values can pull an average far above what's typical. The median and a segment breakdown reveal whether there are distinct groups the average is hiding.",
        },
        {
          id: "swd-m2-q4",
          prompt:
            "Branches that adopted a new sales app have 15% higher sales. Which is the strongest next step before recommending a national rollout?",
          options: [
            "Present the 15% as proof that the app drives sales",
            "Compare adopting branches with similar non-adopting branches, or run a controlled pilot, to test whether the app is the cause",
            "Survey branch managers on whether they like the app",
            "Report only the branches with the highest increase",
          ],
          correctIndex: 1,
          explanation:
            "Branches that chose to adopt the app may differ in other ways, for example in management quality. A fair comparison or a pilot tests whether the app itself drives the difference.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "visualising-to-make-a-point",
      title: "Visualising to Make a Point",
      summary:
        "The right chart makes the point obvious; the wrong one hides it. This module covers matching chart types to messages, stripping out clutter, and using colour, labels and action titles to direct your audience's attention.",
      lessons: [
        {
          id: "choosing-the-right-chart",
          title: "Choosing the Right Chart",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Charts are not decoration. Each type is good at showing a particular kind of relationship and bad at others. The question to ask isn't "which chart looks best?" but **"what comparison do I want my audience to see?"** Once you know your message, the chart type usually follows.

You don't need dozens of chart types. A handful cover the vast majority of business messages, and audiences read familiar charts faster than novel ones.`,
            },
            {
              type: "table",
              caption: "Matching the chart to the message",
              headers: ["If your message is about…", "Use", "Example message"],
              rows: [
                ["Change over time", "Line chart (or columns for a few periods)", "'Online sales have grown every month since the app launch.'"],
                ["Comparing categories", "Horizontal bar chart, sorted", "'Three of our 12 regions account for most of the bad debt.'"],
                ["Part of a whole", "Stacked bar or a simple table; a pie only for two or three slices", "'Gauteng is 46% of revenue but 71% of bad debt.'"],
                ["Relationship between two measures", "Scatter plot", "'Stores with longer opening hours don't sell more per hour.'"],
                ["Distribution / spread", "Histogram or dot plot", "'Most deliveries arrive in two days, but a long tail takes over a week.'"],
                ["Bridging from one value to another", "Waterfall chart", "'Profit fell R6m: price cuts cost R9m, volume added R5m, costs rose R2m.'"],
                ["A single key number", "Large number with context, no chart", "'R14m of revenue at risk, up from R9m last quarter.'"],
                ["Precise lookup of many values", "Table", "Branch-by-branch results for managers to find their own figures."],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Charts to use with caution",
              md: `**Pie charts** with more than three slices are hard to read, because people judge angles poorly. A sorted bar chart almost always works better.

**3D charts** distort proportions and add nothing. Avoid them.

**Dual-axis charts** (two different scales on the left and right) can make any two lines appear related, depending on how the axes are set. Use them only with great care, or show two separate charts.

**Stacked bars with many segments** make it nearly impossible to compare anything except the bottom segment and the total.`,
            },
            {
              type: "text",
              md: `**Sort your bars.** A bar chart in alphabetical or random order makes the audience do the work of ranking. Sorted from largest to smallest, the pattern is instantly visible. The exception is when categories have a natural order (age bands, months, satisfaction scores).

**Horizontal bars for long labels.** If your category names are long (product names, branch names, survey questions), horizontal bars give the labels room and are easier to read than angled text under vertical columns.

**Sometimes a number beats a chart.** If your message is a single figure ("R14m at risk"), showing it large with one line of context is more powerful than any chart. Similarly, a small, well-formatted table is often clearer than a chart when the audience needs exact values.`,
            },
            {
              type: "scenario",
              title: "The profit bridge",
              situation: `Charlotte, a financial planning analyst at a beverage company with operations in South Africa and Kenya, needs to explain to the board why operating profit fell from R84m to R78m year on year. The main drivers were: a price increase (+R12m), lower volumes (−R9m), higher sugar and packaging costs (−R11m), and savings from a logistics project (+R2m). She's deciding how to visualise it.`,
              question: "Which chart will communicate this best?",
              options: [
                {
                  text: "A pie chart showing the share of each driver in the total change.",
                  feedback: `A pie can't show positive and negative drivers together, and it loses the sense of moving from R84m to R78m. It's the wrong tool for this message.`,
                  quality: "poor",
                },
                {
                  text: "Two bars side by side: last year's profit and this year's profit.",
                  feedback: `This shows that profit fell, but not why. The board's real question is about the drivers, which this chart can't answer.`,
                  quality: "poor",
                },
                {
                  text: "A table listing each driver and its impact, with a total.",
                  feedback: `A clear table would work and is better than the pie or two bars. But the waterfall makes the story visible and memorable in a way a table doesn't.`,
                  quality: "ok",
                },
                {
                  text: "A waterfall chart starting at R84m, with bars stepping up or down for each driver, ending at R78m.",
                  feedback: `This is the ideal chart. A waterfall shows exactly how you get from one value to another, with positive and negative contributions clearly distinguished. The board can see at a glance that cost increases more than wiped out the benefit of the price rise.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Choose the chart by asking what comparison you want the audience to see.",
                "A few chart types (line, sorted bar, scatter, waterfall, table, big number) cover most business messages.",
                "Avoid 3D, many-slice pies and careless dual-axis charts.",
                "Sort bars unless categories have a natural order; use horizontal bars for long labels.",
                "Sometimes a single large number or a simple table is clearer than any chart.",
              ],
            },
          ],
        },
        {
          id: "decluttering-and-focus",
          title: "Decluttering and Directing Attention",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Even the right chart type can fail if it's cluttered. Default chart settings in most software add gridlines, borders, legends, shading and labels that compete for attention with your data. Every element that doesn't help the audience understand your point makes it harder for them to see it.

The goal is a chart where the audience's eye goes **immediately to the most important thing**. That takes two steps: remove what doesn't help, then emphasise what does.`,
            },
            {
              type: "framework",
              title: "Declutter, then focus",
              steps: [
                { name: "Remove chart junk", description: "Delete borders, background shading, heavy gridlines (or lighten them to pale grey), 3D effects and unnecessary tick marks. Ask of each element: would anyone miss it?" },
                { name: "Label directly", description: "Put labels next to lines or bars instead of in a separate legend. The audience shouldn't have to look back and forth to work out which colour is which." },
                { name: "Use grey as the default", description: "Make most of the chart grey, then use one strong colour for the data point or series that matters. Colour becomes a pointer, not decoration." },
                { name: "Write an action title", description: "Replace topic titles ('Sales by region') with a sentence that states the insight ('Western Cape is the only region below last year')." },
                { name: "Annotate the key moment", description: "Add a short note at the point that matters: 'New competitor opens', 'Price increase', 'System outage'." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Before and after: a line chart",
              md: `**Before:** Title "Monthly churn rate by segment". Five coloured lines (Prepaid, Contract, Business, Fibre, Bundles), a legend at the bottom, heavy gridlines, data labels on every point, and a y-axis from 0 to 10%.

**After:** Title "**Fibre churn has doubled since the price increase in May; other segments are stable.**" Four lines in light grey, the Fibre line in bold blue and labelled directly at its right-hand end. Gridlines removed except faint ones at 2% intervals. A single annotation at May: "Price +12%". Data labels only on the Fibre line's start and end points (2.1% and 4.3%).

The audience gets the message in about three seconds, without reading the legend.`,
            },
            {
              type: "text",
              md: `**Colour with purpose.** Use colour consistently across a presentation: if blue means "us" on slide 2, it shouldn't mean "competitor" on slide 7. Avoid relying on red and green alone to distinguish good from bad, because a significant share of people (more often men) have some form of colour-vision deficiency. Use labels or shapes as well. And be wary of corporate palettes with eight equally bright colours, which turn every chart into a rainbow.

**Action titles do the heavy lifting.** Many people read only the title of a slide or chart. If it says "Revenue by quarter", they've learned nothing. If it says "Revenue has fallen for three quarters, mainly in the corporate segment", they've got the message even if they never look at the chart. Writing action titles also forces you to decide what each chart is for. If you can't write one, the chart may not belong.

**Less data can be more.** You don't have to show every series, category or month. If your message is about one region, consider showing that region against the national average rather than all twelve regions. Put the full detail in an appendix.`,
            },
            {
              type: "scenario",
              title: "The cluttered dashboard slide",
              situation: `Gareth, a sales operations manager at a Pretoria-based software distributor, shows the leadership team a slide with a bar chart of sales by product line for 14 product lines. Each bar is a different colour, there's a legend on the right, gridlines throughout, and the title "Product sales YTD". His point is that two product lines, which together make up 60% of sales, are declining while everything else is growing.`,
              question: "What's the single most effective change?",
              options: [
                {
                  text: "Switch to a 3D chart so it looks more professional.",
                  feedback: `3D effects distort bar lengths and add clutter. This would make the chart harder, not easier, to read.`,
                  quality: "poor",
                },
                {
                  text: "Change the title to 'Our two biggest product lines (60% of sales) are declining; all others are growing', and colour those two bars strongly with the rest in grey.",
                  feedback: `This is the most effective change. The action title delivers the message even to those who only skim, and the colour contrast points the eye straight to the two lines that matter. Removing the legend and gridlines would help further.`,
                  quality: "best",
                },
                {
                  text: "Add data labels to every bar so the exact values are visible.",
                  feedback: `Labels can help, but on 14 bars they add even more clutter, and they don't tell the audience what the point is. Labelling only the key bars would be more useful.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "swd-chart-makeover",
              prompt:
                "Take one chart you've used recently. Rewrite its title as an action title. Then list which elements you would remove and what you would highlight with colour.",
            },
            {
              type: "takeaways",
              items: [
                "Clutter competes with your message. Remove anything the audience wouldn't miss.",
                "Label directly instead of using legends wherever possible.",
                "Make most of the chart grey and use one strong colour to point to what matters.",
                "Use action titles that state the insight. Many people read only the title.",
                "Use colour consistently, don't rely on red and green alone, and show less data when it sharpens the point.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "swd-m3-q1",
          prompt:
            "You want to show that three of your 15 suppliers account for most late deliveries. Which chart is best?",
          options: [
            "A sorted horizontal bar chart of late deliveries by supplier, with the top three highlighted",
            "A pie chart with 15 slices",
            "A line chart of late deliveries over time",
            "A 3D column chart",
          ],
          correctIndex: 0,
          explanation:
            "Comparing categories calls for a sorted bar chart, and highlighting the top three directs attention to the point. A 15-slice pie is hard to read; a line chart shows time, not categories.",
        },
        {
          id: "swd-m3-q2",
          prompt: "Which is the best action title for a chart?",
          options: [
            "'Customer satisfaction scores, 2023–2025'",
            "'NPS trend analysis'",
            "'Satisfaction has recovered to pre-outage levels everywhere except KwaZulu-Natal'",
            "'Figure 4'",
          ],
          correctIndex: 2,
          explanation:
            "An action title states the insight in a sentence. The others describe the topic, so the reader still has to work out the point.",
        },
        {
          id: "swd-m3-q3",
          prompt: "What is the main purpose of making most of a chart grey?",
          options: [
            "To meet corporate brand guidelines",
            "So that a single strong colour can direct the audience's attention to what matters",
            "To make the chart print better in black and white",
            "To reduce file size",
          ],
          correctIndex: 1,
          explanation:
            "Grey recedes and colour stands out. Using colour sparingly turns it into a pointer to your key message instead of decoration.",
        },
        {
          id: "swd-m3-q4",
          prompt:
            "You need to explain how net profit moved from R40m to R32m through five positive and negative drivers. Which chart fits best?",
          options: [
            "A pie chart",
            "A scatter plot",
            "A stacked column chart",
            "A waterfall chart",
          ],
          correctIndex: 3,
          explanation:
            "Waterfall charts are designed to show how a starting value becomes an ending value through positive and negative contributions.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "building-the-narrative",
      title: "Building the Narrative",
      summary:
        "Individual charts make points; a narrative makes a case. This module shows how to structure a data story from context to insight to recommendation, how to present data live and in writing, and how to transform a typical monthly report into something that drives decisions.",
      lessons: [
        {
          id: "narrative-structure",
          title: "Structuring a Data Narrative",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A presentation of data is more than a sequence of good charts. It needs a **structure** that leads the audience from where they are now to where you want them to be: understanding the issue, accepting your insight, and ready to act. Without structure, even excellent charts feel like a random walk through a spreadsheet.

The simplest effective structure has three parts, echoing almost every story ever told: a beginning that sets the scene, a middle that introduces tension, and an end that resolves it.`,
            },
            {
              type: "framework",
              title: "The three-act data story",
              steps: [
                { name: "Act 1: Context", description: "Where are we? Establish the baseline the audience accepts: 'Sales have grown steadily for three years, ahead of the market.' Keep it short; one chart or even one sentence." },
                { name: "Act 2: Tension", description: "What's changed or wrong? Introduce the insight that disrupts the baseline: 'But since March, growth has stalled in our largest region, and the cause is a shift in how customers buy.' This is where most of your evidence goes." },
                { name: "Act 3: Resolution", description: "What should we do? Present the recommendation, its expected impact and what you need: 'Shift R4m of marketing spend to online channels in Gauteng and track weekly.' Close with the decision required." },
              ],
            },
            {
              type: "text",
              md: `You'll notice this mirrors SCQA (situation, complication, question, answer), which you may have met in other courses. Both work because they create a reason to care before delivering the answer.

**For senior audiences, consider stating the resolution first.** Executives often want to know where you're going before they follow the story. A useful pattern is to open with a one-slide summary of the big idea and recommendation, then tell the three-act story as the supporting evidence. This combines the clarity of bottom-line-first with the persuasive power of narrative.

**Each chart should do one job.** In a well-structured data story, every chart has a clear role: establishing context, revealing a piece of the tension, or showing the expected effect of the recommendation. If a chart doesn't fit any of those roles, cut it or move it to the appendix.`,
            },
            {
              type: "table",
              caption: "Example: a data story for a bank's branch network review",
              headers: ["Act", "Slide action title", "Evidence"],
              rows: [
                ["Summary", "Converting 18 low-traffic branches to self-service kiosks would save R27m a year with minimal customer impact", "Big idea and recommendation"],
                ["1: Context", "Branch visits have fallen 40% in five years as customers moved to the app", "Line chart of visits versus app logins"],
                ["2: Tension", "But our branch costs have only fallen 8%, because the network is the same size", "Two-line chart: visits vs cost"],
                ["2: Tension", "Eighteen branches now serve fewer than 60 customers a day, and most of those visits are cash withdrawals", "Sorted bar chart of daily visits, with the 18 highlighted; breakdown of visit reasons"],
                ["3: Resolution", "Kiosks can handle 85% of transactions at these branches, at a quarter of the cost", "Table comparing cost per transaction"],
                ["3: Resolution", "We recommend a pilot in six branches from February, with full rollout decided in June", "Timeline and decision required"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "The headline test",
              md: `Read only your slide titles in order, as if they were a short essay. Do they tell the whole story logically? If you can follow the argument from titles alone, your structure is sound. If the titles read like a table of contents ("Background", "Data", "Analysis", "Next steps"), you've organised by topic rather than by argument.`,
            },
            {
              type: "scenario",
              title: "Too many charts, no story",
              situation: `Ayanda, a marketing analyst at a Johannesburg fashion retailer, has 18 charts showing the performance of a loyalty programme: sign-ups, active members, spend by tier, redemption rates, app usage, and more. Her big idea is that the programme's top tier is unprofitable because the rewards cost more than the extra spend they generate. She has 15 minutes with the commercial director.`,
              question: "How should she structure her presentation?",
              options: [
                {
                  text: "Open with her big idea and recommendation, then use four or five charts: context (the programme overall is healthy), tension (top-tier rewards cost more than the extra spend), and resolution (the effect of redesigning the tier). Put the rest in an appendix.",
                  feedback: `This is the strongest structure. The commercial director knows the point immediately, the three-act story builds the evidence efficiently, and the appendix keeps the detail available. Each chart has one clear job.`,
                  quality: "best",
                },
                {
                  text: "Present all 18 charts in order of the programme's customer journey, from sign-up to redemption, and draw conclusions at the end.",
                  feedback: `This is a topic-ordered tour, not a story. The commercial director will have to wait 15 minutes for the point and may disengage long before then.`,
                  quality: "poor",
                },
                {
                  text: "Show the two charts that best prove the top tier is unprofitable and skip everything else.",
                  feedback: `Focusing on the key evidence is good, but skipping context entirely may leave the commercial director wondering whether the whole programme is failing. A brief context chart makes the insight more credible and precise.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A data presentation needs a narrative structure, not just a sequence of good charts.",
                "Use three acts: context, tension and resolution.",
                "For senior audiences, open with the big idea and recommendation, then tell the story as evidence.",
                "Give every chart one clear job, and cut or move any chart that doesn't have one.",
                "Read your slide titles in order. They should tell the whole story.",
              ],
            },
          ],
        },
        {
          id: "presenting-data",
          title: "Presenting Data Live and in Writing",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A well-structured data story can still fall flat if it's delivered badly. Live presentations and written reports each have their own challenges. In a live setting, the audience can't control the pace and can easily get lost in a chart. In writing, there's no presenter to explain what to look at, so the page has to do all the work.`,
            },
            {
              type: "framework",
              title: "Walking an audience through a chart",
              intro: "When you put a chart on screen, use this sequence so nobody gets lost.",
              steps: [
                { name: "Say the point first", description: "State the insight before the audience starts studying the chart: 'This shows that fibre churn has doubled since May.'" },
                { name: "Orient them", description: "Briefly explain what they're looking at: 'Each line is a customer segment; the vertical axis is monthly churn.'" },
                { name: "Point to the evidence", description: "Direct attention to the key feature: 'Look at the blue line. It was steady at about 2% until May, then climbed to over 4%.'" },
                { name: "Say what it means", description: "Connect to the implication: 'That's about 3,000 extra customers lost a month, roughly R1.6m of monthly revenue.'" },
                { name: "Pause", description: "Give the audience a moment to absorb before moving on or inviting questions." },
              ],
            },
            {
              type: "text",
              md: `**Anticipate the questions your data will raise.** Every chart provokes questions: "Is that statistically significant?" "What about the Eastern Cape?" "Is that adjusted for seasonality?" "Where does this data come from?" Before you present, list the five questions you'd ask if you were a sceptical executive, and prepare short answers, with backup slides where needed. Being able to say "Good question, here's the regional breakdown" builds enormous credibility.

**Be ready to say what the data doesn't show.** If your data has gaps or limitations, such as a short time period, a missing region or a change in how something was measured, mention it briefly and honestly. Audiences trust presenters who are clear about limitations far more than those who seem to oversell.

**In written reports, make the page self-explanatory.** Use action titles on every chart. Add a sentence or two of text beneath each chart saying what to notice and why it matters. Put the summary and recommendations at the front. Include a short note on data sources and definitions. Assume the reader will skim, and make sure skimming gives them the right message.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Don't read the numbers aloud",
              md: `One of the most common presentation mistakes is reading out every number on a slide: "In January we had 4,212, in February 4,380, in March 4,105…" The audience can read faster than you can speak. Instead, say what the numbers mean: "Volumes were flat through the first quarter, then jumped 30% in April when the promotion started."`,
            },
            {
              type: "scenario",
              title: "The awkward question",
              situation: `Kwame, an operations analyst at a pan-African logistics company, is presenting to the regional director. His key chart shows that on-time delivery in Lagos improved from 71% to 88% after a new routing system went live. The regional director asks: "Did anything else change at the same time? I heard we also added 20 drivers in Lagos in that quarter."`,
              question: "What is the best response?",
              options: [
                {
                  text: "'The routing system was the main change, so I'm confident it drove the improvement.'",
                  feedback: `This dismisses a legitimate alternative explanation. If the regional director knows about the extra drivers and Kwame doesn't address it, his credibility on the whole analysis suffers.`,
                  quality: "poor",
                },
                {
                  text: "'I wasn't aware of that. I'll look into it and get back to you.'",
                  feedback: `Honest and better than bluffing. But if Kwame has any comparison data, as in other regions, he could give a partial answer now. He should also have anticipated this question.`,
                  quality: "ok",
                },
                {
                  text: "'Yes, that's right. The extra drivers will have contributed. In Accra, where we introduced the routing system without adding drivers, on-time delivery rose from 74% to 83%, so the system seems to account for a good share of the gain. I can do a fuller breakdown for Lagos if useful.'",
                  feedback: `Excellent. Kwame acknowledges the confounding factor honestly, uses a comparison where only one change happened to estimate the system's effect, and offers further analysis. This is exactly how to handle an awkward question about causation.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "swd-sceptic-questions",
              prompt:
                "For your next data presentation, write the five questions a sceptical executive is most likely to ask. Which ones can you already answer, and which need more work?",
            },
            {
              type: "takeaways",
              items: [
                "When showing a chart, say the point, orient the audience, point to the evidence, say what it means and pause.",
                "Anticipate the five questions a sceptic would ask, and prepare answers and backup slides.",
                "Be clear and brief about what your data doesn't show. It builds trust.",
                "In written reports, use action titles and short explanatory text so skimming gives the right message.",
                "Don't read numbers aloud. Say what they mean.",
              ],
            },
          ],
        },
        {
          id: "transforming-a-report",
          title: "Before and After: Transforming a Monthly Report",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Let's bring everything together with a complete transformation. **Ubuntu Pharmacies** is a fictional chain of 85 pharmacies across Gauteng, KwaZulu-Natal and the Eastern Cape. Each month, its head of analytics, **Sanele Dube**, produces an operations report for the executive team. For months, the team has acknowledged it and moved on. Sanele decides to rebuild it.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Before: the original report",
              md: `**Title:** "Monthly Operations Report – August"

**Page 1:** Table of 22 KPIs for all 85 stores, with conditional formatting in red, amber and green.

**Pages 2–9:** One chart per KPI: sales, script volumes, basket size, footfall, stock availability, staff hours, shrinkage, customer complaints. All with topic titles ("Sales by region", "Stock availability by month").

**Page 10:** "Commentary": a paragraph per region describing the numbers in words ("Sales in KZN were R41.2m, up 3.1% on last year…").

**Result:** No decisions taken. Two executives admitted they only looked at the red cells on page 1.`,
            },
            {
              type: "text",
              md: `Sanele starts by asking "so what?" of the data. Working through the KPIs and talking to three regional managers, she finds one insight that matters more than anything else: **stock availability of chronic medication has fallen from 96% to 89% in the Eastern Cape since a distribution-centre change in June, and those stores' script volumes have dropped 7% as patients transfer prescriptions to competitors.** Chronic patients are among the chain's most valuable customers, typically filling prescriptions monthly for years.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "After: the rebuilt report",
              md: `**Title:** "Operations – August: Eastern Cape chronic-medication stock-outs are costing us patients"

**Page 1, summary (five lines):**
- **Headline:** Since the June distribution change, chronic-medication availability in the Eastern Cape has fallen from 96% to 89%, and script volumes are down 7% as patients move to competitors.
- **Impact:** About 1,900 chronic patients lost so far, worth roughly R6.8m a year in revenue.
- **Recommendation:** Restore direct supply for the top 150 chronic lines to the 22 Eastern Cape stores while the distribution issue is fixed (cost about R180,000 a month).
- **Decision needed:** Approval today, so supply resumes within two weeks.
- **Elsewhere:** All other regions are on track; full KPI table in the appendix.

**Page 2:** Line chart. Action title: "Eastern Cape availability dropped sharply after the June change; other regions are steady." Eastern Cape in strong orange, others grey, annotation at June.

**Page 3:** Bar chart. Action title: "Stores with the worst availability lost the most scripts." The 22 Eastern Cape stores sorted by script decline, colour-coded by availability.

**Page 4:** Table: cost of the recommendation versus revenue at risk.

**Appendix:** The full 22-KPI table and all regional charts.`,
            },
            {
              type: "text",
              md: `What changed?

1. **A big idea** in the title and first line, rather than a topic.
2. **One insight prioritised** over 22 KPIs given equal weight. The other regions get one reassuring line.
3. **Context and honest comparison:** availability before and after the change, versus other regions.
4. **Business impact in rand**, with a clear recommendation and decision.
5. **Focused charts** with action titles, grey for context and one colour for the issue.
6. **Nothing lost:** the full data is still in the appendix for anyone who wants it.

The executive team approved the recommendation in the meeting. Sanele's report became the template for future months, and she was asked to join the operations committee.`,
            },
            {
              type: "scenario",
              title: "When there's no big story",
              situation: `The following month, Sanele analyses the data and finds no major issues. All regions are on or close to target, and the Eastern Cape is recovering. She wonders what to put at the top of the report.`,
              question: "What should she do?",
              options: [
                {
                  text: "Find something to highlight anyway, so the report doesn't look empty.",
                  feedback: `Manufacturing a problem to fill space wastes executive attention and, over time, erodes trust. If every report has a crisis, the real crises lose their impact.`,
                  quality: "poor",
                },
                {
                  text: "Say so clearly: 'All regions on track. Eastern Cape availability back to 94% and scripts recovering. No decisions needed this month.' Then note one or two emerging trends worth watching.",
                  feedback: `This is the best approach. "No action needed" is valuable information, and saying it in one line respects the executives' time. Flagging emerging trends shows she's still thinking ahead.`,
                  quality: "best",
                },
                {
                  text: "Go back to the original 22-KPI format, since there's no particular story this month.",
                  feedback: `This throws away the improved format and returns to the data dump. Even in a quiet month, a short summary and action-titled charts are more useful than an undifferentiated table.`,
                  quality: "poor",
                },
                {
                  text: "Skip the report this month and send a short email instead.",
                  feedback: `A short email may be perfectly adequate in a quiet month, but skipping the report entirely breaks the rhythm executives rely on and may raise questions. A brief report with the same structure is better.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Transforming a report starts with asking 'so what?' and talking to people who know the context.",
                "Prioritise the one insight that matters most, rather than giving every KPI equal weight.",
                "Lead with the big idea, its impact in rand and the decision needed, then the focused evidence.",
                "Keep the full data in an appendix so nothing is lost.",
                "When there's no big story, say so clearly. 'No action needed' is valuable information.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "swd-m4-q1",
          prompt: "In the three-act data story, what belongs in Act 2?",
          options: [
            "The background and baseline the audience accepts",
            "The recommendation and decision required",
            "A summary of the data sources",
            "The insight that disrupts the baseline, supported by most of your evidence",
          ],
          correctIndex: 3,
          explanation:
            "Act 2 introduces the tension: what has changed or gone wrong. It's where most of the evidence sits, building towards the resolution in Act 3.",
        },
        {
          id: "swd-m4-q2",
          prompt:
            "You put a complex chart on screen. What should you say first?",
          options: [
            "A detailed explanation of how the data was collected",
            "The point the chart makes, before the audience starts studying it",
            "Each data point in turn",
            "An apology for the complexity",
          ],
          correctIndex: 1,
          explanation:
            "Stating the point first tells the audience what to look for. Then orient them, point to the evidence and explain the implication.",
        },
        {
          id: "swd-m4-q3",
          prompt:
            "You read only your slide titles in order: 'Background', 'Methodology', 'Results', 'Discussion', 'Next steps'. What does this tell you?",
          options: [
            "The structure is clear and logical",
            "The presentation is the right length",
            "You've organised by topic rather than by argument, so the titles don't tell the story",
            "You need more slides",
          ],
          correctIndex: 2,
          explanation:
            "Topic titles read like a table of contents. Action titles, read in order, should tell the whole story on their own.",
        },
        {
          id: "swd-m4-q4",
          prompt:
            "Your monthly analysis finds no significant issues. What should the top of your report say?",
          options: [
            "A clear statement that all areas are on track and no decisions are needed, plus any emerging trends worth watching",
            "The most dramatic number you can find",
            "Nothing; let the KPI table speak for itself",
            "An explanation of why the report is shorter than usual",
          ],
          correctIndex: 0,
          explanation:
            "'No action needed' is valuable and saves executive time. Manufacturing drama erodes trust; reverting to a data dump loses the benefits of the improved format.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "swd-final-q1",
        prompt:
          "An analyst's slide is titled 'Call-centre metrics, Q1–Q3' and shows six lines in different colours. Her finding is that average handling time has risen 40% since a new system was introduced in July. What is the best improvement?",
        options: [
          "Add data labels to every point on every line",
          "Convert it to a 3D chart for visual impact",
          "Retitle it 'Handling time is up 40% since the July system change', highlight that line in a strong colour and grey out the rest, and annotate July",
          "Split it into six separate charts, one per metric",
        ],
        correctIndex: 2,
        explanation:
          "An action title states the insight; colour and an annotation direct attention to the evidence. More labels or 3D effects add clutter; six charts dilute the message.",
      },
      {
        id: "swd-final-q2",
        prompt:
          "A regional manager reports that crime incidents at his stores rose from 3 to 9, 'a 200% increase'. His region has 40 stores and the company has 600. What is the best way to present this?",
        options: [
          "Report the absolute numbers (from 3 to 9 incidents across 40 stores) and compare the rate per store with other regions, rather than headlining a percentage on a tiny base",
          "Headline the 200% increase to make sure it gets attention",
          "Leave it out because the numbers are small",
          "Combine it with other regions so the increase disappears",
        ],
        correctIndex: 0,
        explanation:
          "Percentage changes on small bases exaggerate. Absolute numbers and a per-store comparison with other regions give an honest picture of whether there's a real problem.",
      },
      {
        id: "swd-final-q3",
        prompt:
          "A sales director says, 'Our customers who attend our product webinars spend 35% more, so webinars clearly drive spend. Let's double the webinar budget.' What is the most important question to ask?",
        options: [
          "'How many webinars did we run?'",
          "'Which webinar platform do we use?'",
          "'What was the webinar satisfaction score?'",
          "'Could our most engaged, highest-spending customers simply be the ones who choose to attend webinars?'",
        ],
        correctIndex: 3,
        explanation:
          "This is a classic self-selection problem. Engaged customers are likely both to attend webinars and to spend more. A fair comparison or test is needed before concluding that webinars cause the extra spend.",
      },
      {
        id: "swd-final-q4",
        prompt:
          "Average delivery time is 2.4 days, which meets the 3-day target. But complaints about late delivery are rising. What should you investigate first?",
        options: [
          "Whether the target should be lowered to 2 days",
          "The distribution of delivery times, for example what share of orders take more than 5 days and where",
          "The average delivery time last year",
          "Whether customers understand the 3-day target",
        ],
        correctIndex: 1,
        explanation:
          "Averages can hide a long tail. A minority of very late deliveries can generate many complaints while the average still looks fine.",
      },
      {
        id: "swd-final-q5",
        prompt:
          "Which statement gives a number the most useful context for an executive audience?",
        options: [
          "'We processed 48,312 claims in Q3.'",
          "'Claims processing was busy in Q3.'",
          "'We processed 48,312 claims in Q3, compared with 41,000 in Q2.'",
          "'We processed about 48,000 claims in Q3, 18% more than Q2, and cost per claim fell from R92 to R81 against a target of R85.'",
        ],
        correctIndex: 3,
        explanation:
          "The best statement rounds sensibly and combines trend, a per-unit measure and a target comparison, giving executives a clear sense of both volume and efficiency.",
      },
      {
        id: "swd-final-q6",
        prompt:
          "You want to show the board that 4 of your 20 product lines generate 70% of profit. Which visual is most effective?",
        options: [
          "A pie chart with 20 slices",
          "A sorted horizontal bar chart of profit by product line, with the top four in a strong colour and the rest in grey",
          "A line chart of profit by product line",
          "A table of all 20 product lines in alphabetical order",
        ],
        correctIndex: 1,
        explanation:
          "A sorted bar chart makes the concentration obvious, and highlighting the top four directs attention to the point. A 20-slice pie or an alphabetical table hides the pattern.",
      },
      {
        id: "swd-final-q7",
        prompt:
          "A colleague's bar chart comparing two branches' customer satisfaction (91% and 94%) has a y-axis starting at 90%, making one bar look three times taller. What should you suggest?",
        options: [
          "Start the axis at zero, or show the two numbers directly if the small gap matters",
          "Keep it, because it makes the difference visible",
          "Use a 3D chart to add depth",
          "Change it to a pie chart",
        ],
        correctIndex: 0,
        explanation:
          "Truncated axes on bar charts exaggerate differences, because bar length implies size. If a 3-point gap matters, say so directly or use a dot chart, rather than distorting the bars.",
      },
      {
        id: "swd-final-q8",
        prompt:
          "You're presenting a 12-slide data story to the CEO, who is known to be impatient. What should your first slide contain?",
        options: [
          "The background and history of the issue",
          "An agenda listing the 12 slides",
          "Your big idea, the recommendation and the decision you need",
          "The methodology and data sources",
        ],
        correctIndex: 2,
        explanation:
          "For senior, time-poor audiences, open with the big idea and recommendation, then use the three-act story as supporting evidence.",
      },
      {
        id: "swd-final-q9",
        prompt:
          "Which is the best 'big idea' for a presentation to a CFO about IT support costs?",
        options: [
          "'IT support costs: analysis and findings'",
          "'Half our IT support tickets are password resets, costing about R1.4m a year; a self-service reset tool costing R200,000 would remove most of them'",
          "'IT support is an important function that needs investment'",
          "'Ticket volumes have increased over the past year'",
        ],
        correctIndex: 1,
        explanation:
          "A big idea states a point of view, quantifies the stakes in the audience's terms and points to action. The others are topics, platitudes or information without insight.",
      },
      {
        id: "swd-final-q10",
        prompt:
          "During your presentation, an executive points out that your sales improvement coincided with a competitor's store closure. You hadn't considered this. What is the best response?",
        options: [
          "Insist the improvement was due to your initiative",
          "Ignore the point and move to the next slide",
          "Agree that the improvement was probably entirely due to the competitor",
          "Acknowledge it could have contributed, share any comparison data you have (such as stores not near the closed competitor), and offer to follow up with a fuller analysis",
        ],
        correctIndex: 3,
        explanation:
          "Acknowledging a valid alternative explanation honestly, using whatever comparison evidence you have and offering follow-up preserves credibility. Insisting, ignoring or conceding entirely are all weaker.",
      },
      {
        id: "swd-final-q11",
        prompt:
          "A written report will be emailed to regional managers, who will read it on their phones between store visits. Which approach is best?",
        options: [
          "A summary of key findings and actions at the top, action titles on every chart, and one or two lines of explanation under each chart",
          "A detailed narrative with charts at the end",
          "Only a large KPI table so managers can find their own numbers",
          "A link to the full dashboard with no summary",
        ],
        correctIndex: 0,
        explanation:
          "Written reports must explain themselves. A summary first, action titles and brief explanations mean skimming on a phone still delivers the message.",
      },
      {
        id: "swd-final-q12",
        prompt:
          "Gross margin rose from 24% to 26%. A draft headline reads 'Margin up 2%'. What is the most accurate rewrite?",
        options: [
          "'Margin up 8%'",
          "'Margin improved slightly'",
          "'Margin up 2 percentage points to 26%, adding about R5m of gross profit on R250m of revenue'",
          "'Margin up 2%, a strong result'",
        ],
        correctIndex: 2,
        explanation:
          "Changes in a rate should be described in percentage points to avoid ambiguity, and translating the change into rand (2% × R250m = R5m) makes it meaningful. 'Up 8%' is the relative change, which is easily misread.",
      },
    ],
  },
};

export default course;
