import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "speaking-the-language-of-business",
  description: `You do good work. But when you explain it to senior people, their eyes drift to their phones. The project is "on track", the system is "more stable", the campaign "performed well", and none of it lands. The problem is rarely the work. It is the language. Executives make decisions in a small number of currencies: revenue, cost, cash, risk and time. If your update is not expressed in those currencies, someone else has to translate it, and most of the time nobody does.

**Speaking the Language of Business** teaches you to make that translation yourself. You will learn the core vocabulary that finance and leadership use every day (margin, cash flow, working capital, opportunity cost, payback) in plain English, without needing a finance degree. Then you will practise turning features and activities into outcomes and value, putting honest numbers on benefits even when the data is imperfect, and framing risks so they get attention instead of eye-rolls.

The course is built around realistic workplace scenarios set in South African and international organisations: an IT lead asking for budget, an HR manager defending a programme, a sales coordinator explaining a discount. By the end, you will write updates and requests that decision-makers understand at first reading, and you will ask the kind of commercial questions that get you invited into bigger conversations.`,
  outcomes: [
    "Explain the five business currencies (revenue, cost, cash, risk and time) and identify which one your audience cares about most",
    "Use core financial vocabulary such as gross margin, operating profit, cash flow and working capital accurately in conversation",
    "Translate features and activities into measurable outcomes and rand value using the value ladder",
    "Estimate the value of your work with transparent, defensible assumptions when precise data is unavailable",
    "Frame risks in terms of likelihood, impact and cost of inaction so that decision-makers act on them",
    "Rewrite status updates and requests so that the business impact comes first",
    "Ask commercial questions that reveal what really matters to a stakeholder",
  ],
  audience: [
    "Specialists and technical professionals (IT, engineering, HR, marketing, operations) who need senior people to understand and back their work",
    "New and aspiring managers who are starting to present to leadership or manage a budget",
    "Graduates and early-career professionals who want to sound credible in commercial conversations",
    "Anyone who has been told their updates are 'too detailed' or 'too technical'",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "why-business-language-matters",
      title: "Why Business Language Matters",
      summary:
        "Decision-makers think in a handful of currencies: revenue, cost, cash, risk and time. Work that is described in functional jargon forces them to translate, and most of the time they don't. This module shows you the translation gap and gives you the five currencies as a lens for everything that follows.",
      lessons: [
        {
          id: "the-translation-gap",
          title: "The Translation Gap",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Every function in an organisation has its own dialect. Engineers talk about uptime, latency and technical debt. HR talks about engagement scores and attrition. Marketing talks about impressions, click-through rates and brand lift. Operations talks about throughput and OEE. Each dialect is precise and useful inside the function. The trouble starts when you take it to the people who allocate money and attention.

A chief financial officer, a managing director or a board member is not ignoring you when they look blank at "we reduced P1 incidents by 40%". They are trying to work out whether that matters, how much, and compared with what. You have handed them a puzzle, and they have ten other puzzles on the agenda. The simplest response for them is to nod, say "good work" and move on, which means your work gets no further investment.

This is the **translation gap**: the distance between what you did and why it matters to the business. Closing it is your job, not theirs. The people who close it consistently are the ones who get budget, get promoted, and get asked for their opinion on decisions beyond their own patch.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Same work, two descriptions",
              md: `**Before:** "We've migrated the billing service to the new cluster and reduced P1 incidents from 10 a month to 6. Mean time to recovery is down to 22 minutes."

**After:** "Billing outages have dropped from ten a month to six. Each outage was costing us roughly R85,000 in delayed collections and call-centre overtime, so that is about R340,000 a month we are no longer losing. It also removes a risk the auditors flagged last year."

The facts are identical. The second version tells a decision-maker what it is worth and why they should care.`,
            },
            {
              type: "text",
              md: `Notice what changed. The technical detail did not disappear; it moved into the background, available if anyone asks. The front of the message now carries three things: a **business outcome** (fewer billing outages), a **value** (about R340,000 a month), and a **link to something leadership already cares about** (an audit finding).

You do not need to become an accountant to do this. You need three habits, which this course builds step by step:

1. **Know the currencies** decision-makers use, and which one your audience cares about most.
2. **Climb from activity to value**: describe what changed for the business, not only what you did.
3. **Put a number on it**, even a rough one, and show how you got there.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Translation is not spin",
              md: `Translating into business language does not mean inflating your results. If a benefit is uncertain, say so. If the number is an estimate, show the assumptions. Senior people are very good at spotting exaggeration, and one inflated claim can cost you credibility that takes years to rebuild. The goal is clarity, not salesmanship.`,
            },
            {
              type: "scenario",
              title: "The quarterly review slot",
              situation: `Thandiwe is a learning and development specialist at a mid-sized insurer in Johannesburg. She has five minutes at the quarterly executive review to report on a new onboarding programme for call-centre agents. She has a lot of data: satisfaction scores of 4.6/5, 92% completion, a new e-learning platform, and the fact that new agents now reach target call-handling time in 6 weeks instead of 10.`,
              question: "What should Thandiwe lead with?",
              options: [
                {
                  text: "The 4.6/5 satisfaction score and 92% completion rate, because they show the programme is well received.",
                  feedback: `These are activity and reaction measures. They show people liked the programme and finished it, but not that the business is better off. Executives will politely note them and move on. Keep them as supporting evidence, not the headline.`,
                  quality: "poor",
                },
                {
                  text: "A short demo of the new e-learning platform, so the executives can see the quality of what was built.",
                  feedback: `Showing the platform is concrete and may be interesting, but it is a feature, not an outcome. Five minutes is very little time, and a demo invites questions about the tool rather than about the business result.`,
                  quality: "poor",
                },
                {
                  text: "New agents now reach full productivity four weeks sooner, and she estimates what those four weeks are worth across this year's intake.",
                  feedback: `This is the strongest opening. "Four weeks sooner to full productivity" is an outcome the business feels, and attaching a rand estimate (for example, 120 new agents × 4 weeks × the cost of an under-productive agent) turns it into value. The satisfaction and completion data can follow as supporting evidence.`,
                  quality: "best",
                },
                {
                  text: "Time to full productivity has dropped from 10 weeks to 6, without a rand figure because she isn't from finance.",
                  feedback: `This is a big improvement over leading with satisfaction scores, because it is an outcome. But it still leaves the executives to work out what four weeks is worth. A rough, clearly-labelled estimate would make it far more persuasive, and you will learn how to build one in Module 3.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "slb-recent-update",
              prompt:
                "Think of the last update you gave to someone senior. Which parts were in your function's dialect? Rewrite one sentence so it describes a business outcome instead.",
            },
            {
              type: "takeaways",
              items: [
                "The translation gap is the distance between what you did and why it matters to the business. Closing it is your responsibility.",
                "Decision-makers who receive functional jargon will usually nod and move on, so the work gets no further support.",
                "Strong business messages lead with an outcome, a value and a link to an existing priority, with technical detail held in reserve.",
                "Translation is about clarity, not inflation. Show your assumptions and flag uncertainty.",
              ],
            },
          ],
        },
        {
          id: "the-five-currencies",
          title: "The Five Currencies of Business",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `If you listen carefully in any executive meeting, almost every argument comes back to a small set of concerns. We will call them the **five currencies**. Any piece of work, however technical, can be described in terms of its effect on one or more of them.`,
            },
            {
              type: "framework",
              title: "The Five Currencies",
              intro: "Ask of any piece of work: which of these does it move, in which direction, and by how much?",
              steps: [
                { name: "Revenue", description: "Money coming in from customers. Work affects revenue by winning new customers, keeping existing ones, selling more to them, or allowing higher prices. Examples: shorter sales cycles, lower churn, better conversion." },
                { name: "Cost", description: "Money going out to run the business. Work affects cost by reducing waste, effort, rework, overtime, supplier spend or errors. Examples: automation, fewer returns, lower call volumes." },
                { name: "Cash", description: "The timing of money. A profitable business can still run out of cash. Work affects cash by speeding up collections, reducing stock, or delaying payments. Examples: faster invoicing, lower inventory, shorter project lead times." },
                { name: "Risk", description: "The chance that something bad happens, and how bad it would be. Work affects risk by reducing the likelihood or impact of outages, fines, safety incidents, fraud, reputational damage or key-person dependency." },
                { name: "Time and capacity", description: "How quickly the organisation can act, and how much it can do with the people and assets it has. Work affects this by freeing up skilled hours, reducing time to market, or allowing growth without extra headcount." },
              ],
            },
            {
              type: "text",
              md: `Different people weigh the currencies differently, and knowing who cares about what is half the skill.

A **sales director** lives in revenue. A **CFO** watches cost and especially cash. A **chief risk officer** or company secretary thinks first about risk and compliance. An **operations director** is obsessed with capacity: can we deliver what sales has promised? A **founder or owner-manager** often cares about all five, but cash tends to keep them awake at night.

This does not mean you change the facts for each audience. It means you choose which consequence to lead with. The same improvement to a warehouse system might be a revenue story for sales (orders ship same day, so fewer cancellations), a cash story for finance (R2.1m less stock on hand), and a capacity story for operations (handle festive-season peaks without hiring 15 temps).`,
            },
            {
              type: "table",
              caption: "One project, five currencies: a new self-service portal for a logistics company",
              headers: ["Currency", "How the portal affects it", "Who cares most"],
              rows: [
                ["Revenue", "Customers can book collections at 10 p.m., so fewer bookings go to competitors after hours", "Sales director"],
                ["Cost", "About 1,800 fewer calls a month to the contact centre", "Operations / finance"],
                ["Cash", "Customers pay by card at booking, so debtors' days fall from 45 to 30 for small accounts", "CFO"],
                ["Risk", "Fewer manual address captures, so fewer failed deliveries and complaints", "Customer experience / risk"],
                ["Time and capacity", "Contact-centre agents freed up to handle complex corporate accounts", "Operations director"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Cash and profit are not the same currency",
              md: `New managers often treat cash and profit as interchangeable. They are not. A business can be profitable on paper and still fail to pay salaries because customers are paying late or money is tied up in stock. That is why we treat cash as its own currency. You will learn more about it in Module 2.`,
            },
            {
              type: "scenario",
              title: "Pitching to the right currency",
              situation: `Rajesh manages the maintenance team at a food-processing plant in Durban. He wants approval to switch from fixing machines when they break to a scheduled preventive maintenance programme. It will cost R600,000 a year more in planned labour and parts. He is presenting to the plant's general manager, who has said repeatedly this year that "we cannot miss another Shoprite delivery window; we've had two penalties already".`,
              question: "Which framing is most likely to win support?",
              options: [
                {
                  text: "Lead with risk and revenue: unplanned breakdowns caused both missed delivery windows, and this programme cuts the chance of another penalty and of losing the contract.",
                  feedback: `Exactly right. The GM has told everyone which currency matters to them right now: the risk of missing deliveries to a major customer. Rajesh should tie his proposal directly to it, quantify the penalties and the revenue at stake, and then show the cost of the programme as the price of protecting that revenue.`,
                  quality: "best",
                },
                {
                  text: "Lead with cost: preventive maintenance is cheaper in the long run than emergency repairs.",
                  feedback: `This may be true, but it is a slow-burn argument, and the programme actually increases visible cost in year one. It does not connect to the GM's stated concern. It is a reasonable supporting point, not the lead.`,
                  quality: "ok",
                },
                {
                  text: "Lead with industry best practice: most world-class plants use preventive maintenance.",
                  feedback: `"Best practice" is an appeal to what other people do, not to what this business needs. It invites the response, "We're not other plants, and we don't have the budget." Always connect to the specific currency your decision-maker is worried about.`,
                  quality: "poor",
                },
                {
                  text: "Lead with the team's morale: technicians are exhausted from constant call-outs.",
                  feedback: `Team wellbeing matters and can be a supporting point, especially if fatigue is creating safety risk. But as the lead argument to a GM focused on delivery penalties, it will sound like a request for the team's convenience rather than a business decision.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "slb-currency-map",
              prompt:
                "List two or three senior people you regularly deal with. For each, which currency do they seem to care about most right now? What have they said or done that tells you so?",
            },
            {
              type: "takeaways",
              items: [
                "Almost every business argument comes back to five currencies: revenue, cost, cash, risk, and time and capacity.",
                "Any piece of work can be described by which currencies it moves, in which direction, and by how much.",
                "Different decision-makers weigh the currencies differently. Lead with the one your audience cares about most.",
                "Cash is a separate currency from profit. Timing of money matters as much as the amount.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "slb-m1-q1",
          prompt: "Which statement best describes the 'translation gap'?",
          options: [
            "The difference between what you planned to deliver and what you actually delivered",
            "The distance between what you did and why it matters to the business",
            "The gap between your team's budget and what it actually needs",
            "The time delay between finishing work and reporting it",
          ],
          correctIndex: 1,
          explanation:
            "The translation gap is about meaning, not delivery or budget. It is the work of connecting your activity to a business outcome and value, which is your responsibility rather than your audience's.",
        },
        {
          id: "slb-m1-q2",
          prompt:
            "A project reduces the stock a distributor needs to hold by R3 million without affecting sales. Which currency does this most directly improve?",
          options: ["Revenue", "Risk", "Cash", "Time and capacity"],
          correctIndex: 2,
          explanation:
            "Less stock on hand means less money tied up in inventory, which frees cash. It may have small cost benefits too (storage, obsolescence), but the primary effect is on cash.",
        },
        {
          id: "slb-m1-q3",
          prompt:
            "Your CFO has spent the last three meetings talking about the company's overdraft and slow-paying customers. You are proposing a new invoicing tool. What should you lead with?",
          options: [
            "How it will speed up collections and reduce the money customers owe at any time",
            "Its modern interface and positive user reviews",
            "How much time it will save the finance clerks",
            "That competitors have already adopted similar tools",
          ],
          correctIndex: 0,
          explanation:
            "The CFO has signalled that cash is the pressing currency. Leading with faster collections ties your proposal directly to their concern. Time savings are a useful secondary point; the interface and competitor moves are weak leads.",
        },
        {
          id: "slb-m1-q4",
          prompt: "Which of these is a fair criticism of 'translating' your results into business language?",
          options: [
            "It is only relevant to people in finance roles",
            "It requires removing all technical detail from your reports",
            "It means you should always choose the biggest possible number",
            "It can tip into exaggeration if you don't show your assumptions",
          ],
          correctIndex: 3,
          explanation:
            "Translation is valuable for everyone, and technical detail can stay in reserve. The real danger is overclaiming. Showing assumptions and flagging uncertainty keeps your translation credible.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "the-vocabulary-of-value",
      title: "The Vocabulary of Value",
      summary:
        "To speak the language of business you need its core words. This module covers revenue, gross margin, operating profit, cash flow, working capital, capex versus opex, and opportunity cost in plain English, with worked rand examples and the common mistakes that undermine credibility.",
      lessons: [
        {
          id: "revenue-margin-profit",
          title: "Revenue, Margin and Profit",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Three words get mixed up more than any others in business conversation: revenue, margin and profit. Using them correctly is one of the fastest ways to sound credible to a finance audience. Using them loosely is one of the fastest ways to lose that audience.

**Revenue** (also called turnover or sales) is the total value of what you sold before anything is deducted. If a coffee shop sells 10,000 cups at R40, revenue is R400,000.

**Gross profit** is revenue minus the direct cost of producing what you sold (often called cost of sales or cost of goods sold). For the coffee shop, that is beans, milk, cups and perhaps barista wages. If those come to R160,000, gross profit is R240,000.

**Gross margin** is gross profit as a percentage of revenue: R240,000 ÷ R400,000 = 60%. Margin tells you how much of every rand of sales is left to pay for everything else.

**Operating profit** (sometimes called EBIT, earnings before interest and tax) is what is left after you also deduct overheads: rent, management salaries, marketing, software, insurance. If those are R180,000, operating profit is R60,000, an operating margin of 15%.`,
            },
            {
              type: "table",
              caption: "A simple income statement for the coffee shop (one month)",
              headers: ["Line", "Amount", "% of revenue"],
              rows: [
                ["Revenue (10,000 cups × R40)", "R400,000", "100%"],
                ["Cost of sales (beans, milk, cups, barista time)", "(R160,000)", "40%"],
                ["Gross profit", "R240,000", "60% gross margin"],
                ["Overheads (rent, manager, marketing, systems)", "(R180,000)", "45%"],
                ["Operating profit", "R60,000", "15% operating margin"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Margin and mark-up are different",
              md: `If something costs R60 and you sell it for R100, the **mark-up** is 67% (R40 profit on R60 cost) but the **margin** is 40% (R40 profit on R100 price). Sales teams often think in mark-up; finance thinks in margin. Confusing the two in a pricing discussion can make a deal look far more profitable than it is.`,
            },
            {
              type: "text",
              md: `Why does this matter for someone outside finance? Because many decisions affect these lines differently, and the conversation goes better when you can say which.

A 5% discount sounds small in revenue terms. But for the coffee shop, a 5% discount on every cup cuts revenue by R20,000 while cost of sales stays the same. Gross profit drops from R240,000 to R220,000, and operating profit drops from R60,000 to R40,000. **A 5% price cut wipes out a third of the profit.** Anyone who understands margin will see this instantly; anyone who doesn't will happily approve the discount.

The same logic works in your favour. If your project trims cost of sales by just 2% of revenue, that R8,000 a month flows straight to operating profit, a 13% increase. Small changes to cost or price have an outsized effect on profit, which is exactly why senior people pay attention when you frame your work this way.`,
            },
            {
              type: "scenario",
              title: "The 'small' discount",
              situation: `Lerato, a key account manager at a packaging manufacturer in Gqeberha, is negotiating with a large retail customer. The customer wants a 4% price reduction on a R12 million annual contract in exchange for a two-year commitment. The product has a gross margin of 22%. Lerato's manager asks her to summarise the trade-off in one line for the commercial director.`,
              question: "Which summary is most useful to the commercial director?",
              options: [
                {
                  text: "'A 4% discount costs us R480,000 a year in gross profit, about 18% of the R2.64m this contract earns us. In return we secure two years of volume. The question is whether the risk of losing the account is worth more than that.'",
                  feedback: `This is the best summary. It converts the discount into gross profit terms (R12m × 22% = R2.64m; R480,000 is about 18% of that) and frames the real decision: the value of security versus the cost in profit. The director can now make an informed call.`,
                  quality: "best",
                },
                {
                  text: "'The customer wants 4% off, which is R480,000 a year. I think it's worth it to lock in two years.'",
                  feedback: `This gives the revenue impact, which is better than nothing, but it hides the real cost. On a 22% margin, R480,000 of lost revenue comes straight out of gross profit, which is the number the director will care about.`,
                  quality: "ok",
                },
                {
                  text: "'It's only 4%, which is well within the normal range for a customer of this size.'",
                  feedback: `"Only 4%" frames the discount in revenue terms, which badly understates its impact. On a 22% margin, the discount eats nearly a fifth of the contract's gross profit. This is exactly the mistake that erodes profitability one deal at a time.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "slb-margin-lever",
              prompt:
                "Where does your team's work show up on an income statement? Does it mainly affect revenue, cost of sales or overheads? Write one sentence describing your impact in those terms.",
            },
            {
              type: "takeaways",
              items: [
                "Revenue is total sales; gross profit deducts direct costs; operating profit also deducts overheads.",
                "Margin is profit as a percentage of the selling price. Mark-up is profit as a percentage of cost. They are not interchangeable.",
                "Small changes to price or direct cost have an outsized effect on profit, especially in low-margin businesses.",
                "Saying which line your work affects, and by how much, makes you instantly more credible with finance.",
              ],
            },
          ],
        },
        {
          id: "cash-and-working-capital",
          title: "Cash, Working Capital and Timing",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `There is an old saying in business: **revenue is vanity, profit is sanity, cash is reality.** Profit is an accounting measure: it records a sale when it happens, even if the customer hasn't paid yet. Cash is what is actually in the bank. Businesses rarely fail because they are unprofitable for a single month. They fail because they run out of cash.

Consider Mandla, who runs a small IT hardware reseller in Pretoria. He wins a R2 million order from a provincial department. He buys the equipment from his supplier for R1.6 million, payable in 30 days. The department pays on 90-day terms, and in practice often takes 120. On paper, Mandla has made R400,000 gross profit. In reality, for two or three months he is R1.6 million out of pocket. If he can't fund that gap, the most profitable deal of his year could sink the business.`,
            },
            {
              type: "framework",
              title: "The working capital cycle",
              intro: "Working capital is the money tied up in running day-to-day operations. Three items drive it:",
              steps: [
                { name: "Inventory (stock)", description: "Money spent on goods or materials that haven't been sold yet. More stock, or slower-moving stock, ties up more cash." },
                { name: "Debtors (accounts receivable)", description: "Money customers owe you for sales already made. Measured in debtors' days: how long, on average, customers take to pay. Longer = more cash tied up." },
                { name: "Creditors (accounts payable)", description: "Money you owe suppliers. Paying later keeps cash in your business longer, though stretching suppliers too far damages relationships and can cost you discounts." },
                { name: "The cash gap", description: "Days of inventory + debtors' days − creditors' days. This is roughly how long each rand is tied up before it comes back. Shrinking the gap releases cash." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Putting a number on faster collections",
              md: `A business with R60 million annual revenue collects, on average, in 60 days. That means about R60m × 60 ÷ 365 ≈ **R9.9 million** is owed by customers at any moment.

If a new invoicing process cuts debtors' days to 45, the amount owed falls to about R7.4 million, releasing roughly **R2.5 million of cash**, once. If the company pays 11% on its overdraft, that is also about R270,000 a year in interest saved.

Notice the two different benefits: a one-off cash release and an ongoing cost saving. Finance people will appreciate you separating them.`,
            },
            {
              type: "text",
              md: `Why should a non-finance professional care? Because a surprising amount of everyday work affects cash timing:

- **Sales and account managers** agree payment terms. Accepting 90 days instead of 30 can matter as much as the price.
- **Project managers** control when milestones are invoiced. Finishing the billable milestone a month earlier brings cash forward.
- **Procurement** negotiates supplier terms and order sizes. Bulk buying for a discount ties up cash in stock.
- **Operations and supply chain** set stock levels. Every extra week of safety stock is cash sitting on a shelf.
- **Customer service and billing teams** affect how quickly invoices are correct and accepted. A disputed invoice is a delayed payment.

When you can say "this change brings R1.2 million of cash forward" you are speaking directly to the CFO's biggest worry.`,
            },
            {
              type: "scenario",
              title: "The bulk-buy bargain",
              situation: `Fatima, a procurement officer at a regional pharmacy group, is offered an 8% discount by a supplier if she buys six months of a popular product line upfront instead of monthly. The purchase would be R4.8 million instead of R800,000 a month. The finance team mentioned last week that the group is close to its overdraft limit.`,
              question: "What is the best way for Fatima to approach this?",
              options: [
                {
                  text: "Accept immediately. An 8% saving on R4.8 million is R384,000, which is excellent.",
                  feedback: `The saving is real, but this ignores cash. Paying R4.8 million upfront when the group is near its overdraft limit could create a far bigger problem than R384,000 solves. Discounts are not free if they consume scarce cash.`,
                  quality: "poor",
                },
                {
                  text: "Decline. The finance team said cash is tight, so no bulk purchases.",
                  feedback: `This protects cash but may leave real value on the table. It also avoids the conversation rather than informing it. The best response is to put the trade-off to finance in their language and let them weigh it.`,
                  quality: "ok",
                },
                {
                  text: "Take the trade-off to finance: R384,000 saving versus an extra R4 million of cash tied up for an average of about three months, and ask whether there is a middle option such as a three-month commitment or better payment terms.",
                  feedback: `This is the commercially mature response. Fatima frames the decision in profit and cash terms, recognises the constraint, and suggests alternatives that might capture part of the discount without straining the overdraft. She also shows finance she understands their priorities.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "slb-cash-touchpoints",
              prompt:
                "Which of your decisions or processes affect the timing of cash: payment terms, invoicing, stock levels, milestones? Note one change that could bring cash in sooner or send it out later.",
            },
            {
              type: "takeaways",
              items: [
                "Profit records a sale when it happens; cash records when money actually moves. A profitable business can still run out of cash.",
                "Working capital is driven by inventory, debtors and creditors. The cash gap is how long each rand is tied up.",
                "Faster collections or lower stock release a one-off amount of cash and usually save ongoing interest. Separate the two.",
                "Many non-finance roles influence cash timing. Saying so in rand terms gets the CFO's attention.",
              ],
            },
          ],
        },
        {
          id: "investment-and-opportunity-cost",
          title: "Investment, Opex and Opportunity Cost",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `When you ask for money, finance will immediately want to classify it. Is this **capex** or **opex**? And they will silently ask a second question: **what else could we do with this money?** Knowing both ideas lets you anticipate the conversation instead of being caught off guard.

**Capital expenditure (capex)** is spending on assets that last more than a year: machinery, vehicles, buildings, sometimes software development. It goes on the balance sheet and is spread across the asset's useful life through depreciation. A R1.2 million machine expected to last six years might show as R200,000 a year of depreciation expense.

**Operating expenditure (opex)** is the ongoing cost of running the business: salaries, rent, subscriptions, maintenance, consumables. It hits the income statement in the year it is spent.

The distinction matters because organisations often manage them through different budgets and approval processes. A software-as-a-service subscription (opex) and a purchased licence with installation (capex) might cost the same over five years but land very differently in this year's numbers.`,
            },
            {
              type: "table",
              caption: "Capex versus opex at a glance",
              headers: ["", "Capex", "Opex"],
              rows: [
                ["Typical examples", "Equipment, vehicles, building upgrades, capitalised system builds", "Salaries, rent, cloud subscriptions, repairs, travel"],
                ["Where it shows", "Balance sheet, then depreciation over useful life", "Income statement in the year spent"],
                ["Effect on this year's profit", "Only the depreciation portion", "The full amount"],
                ["Effect on this year's cash", "Often the full amount upfront", "Spread as you pay"],
                ["Usual approval", "Capital committee or annual capex plan", "Departmental operating budget"],
              ],
            },
            {
              type: "text",
              md: `**Opportunity cost** is the value of the best alternative you give up when you choose something. It is the most important idea in business decision-making and the one most often ignored by people asking for resources.

When you ask for R500,000 for your project, the real question in the room is not "is this project good?" It is "is this project better than the other things we could do with R500,000, or with these three people for six months?" Your proposal is competing, whether you see the competitors or not.

This has two practical implications. First, showing that your project has a positive return is necessary but not enough; you need to show it compares well. Second, **time and people have opportunity costs too.** A "free" internal project that ties up two senior analysts for a quarter is not free. Those analysts could have been doing something else.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Name the alternative before they do",
              md: `A powerful move in any request: acknowledge the opportunity cost yourself. "I know this competes with the CRM upgrade for the same budget. Here's why I think it should go first: it pays back in eight months rather than two years, and it doesn't depend on the data clean-up being finished." You look like someone who thinks about the whole business, not just your corner.`,
            },
            {
              type: "scenario",
              title: "The free pilot",
              situation: `Daniel, a data analyst at a Cape Town fintech, proposes an internal pilot to build a churn-prediction model. He tells the head of product it "won't cost anything" because it uses existing tools and his own time plus one colleague's, for about three months. The head of product frowns.`,
              question: "What is the most likely reason for her hesitation, and how should Daniel respond?",
              options: [
                {
                  text: "She is worried about software costs. Daniel should confirm that all licences are already paid for.",
                  feedback: `Licences may be a minor concern, but Daniel has already covered that. The bigger issue is what the two analysts would otherwise be doing for three months.`,
                  quality: "poor",
                },
                {
                  text: "She sees the opportunity cost of two analysts for a quarter. Daniel should acknowledge it, name what would be deprioritised, and estimate the value of reducing churn so she can compare the options.",
                  feedback: `Exactly. Nothing that uses skilled people's time is free. By naming what gets deprioritised and estimating the upside (for example, the revenue retained if churn falls by one percentage point), Daniel turns a vague request into a real comparison the head of product can decide on.`,
                  quality: "best",
                },
                {
                  text: "She doubts the model will work. Daniel should offer to shorten the pilot to six weeks.",
                  feedback: `Shortening the pilot reduces the opportunity cost and may help, but it doesn't address the underlying issue: Daniel has framed the pilot as free when it isn't. Without a comparison of value, a shorter pilot is still a request without a reason.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Capex buys long-lived assets and is spread over time through depreciation; opex is the cost of running the business this year.",
                "Capex and opex often have different budgets and approval routes, so know which you are asking for.",
                "Opportunity cost is the value of the best alternative you give up. Every request competes with other uses of money and people.",
                "Skilled people's time is never free. Acknowledge the alternatives yourself before others raise them.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "slb-m2-q1",
          prompt:
            "A product sells for R250 and its direct cost is R175. What is its gross margin?",
          options: ["43%", "30%", "70%", "75%"],
          correctIndex: 1,
          explanation:
            "Gross profit is R250 − R175 = R75. Margin is profit as a percentage of the selling price: R75 ÷ R250 = 30%. The 43% option is the mark-up (R75 ÷ R175), a common confusion.",
        },
        {
          id: "slb-m2-q2",
          prompt:
            "A company reports a strong profit for the year but struggles to pay suppliers on time. Which is the most likely explanation?",
          options: [
            "Its gross margin is too low",
            "It has classified too much spending as capex",
            "Cash is tied up in debtors or stock, so profit has not yet turned into cash",
            "Its revenue is overstated",
          ],
          correctIndex: 2,
          explanation:
            "Profit and cash diverge when customers pay slowly or money sits in inventory. This is a working capital problem, and it is one of the most common reasons otherwise healthy businesses get into trouble.",
        },
        {
          id: "slb-m2-q3",
          prompt:
            "Your team wants to spend R900,000 on new equipment that will last about six years. Which statement is most accurate?",
          options: [
            "It is opex, so the full R900,000 reduces this year's profit",
            "It is capex, so it has no effect on profit at all",
            "It is capex, so it has no effect on cash",
            "It is likely capex, so profit is affected through depreciation of about R150,000 a year, while the cash may go out upfront",
          ],
          correctIndex: 3,
          explanation:
            "Long-lived equipment is normally capitalised. Profit is affected gradually through depreciation (R900,000 ÷ 6 years = R150,000 a year), but the cash usually leaves the business when you pay for it.",
        },
        {
          id: "slb-m2-q4",
          prompt:
            "A manager says, 'This project only uses our existing team, so there's no cost.' What concept is being overlooked?",
          options: ["Opportunity cost", "Depreciation", "Gross margin", "Debtors' days"],
          correctIndex: 0,
          explanation:
            "The team's time could be spent on other valuable work. That forgone value is the opportunity cost, and it is real even when no new money is spent.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "translating-work-into-value",
      title: "Translating Your Work into Value",
      summary:
        "With the vocabulary in place, this module teaches the core skill: climbing from what you did to what it is worth. You will use the value ladder to move from features to outcomes, build honest rand estimates with clear assumptions, and frame risks so decision-makers act on them.",
      lessons: [
        {
          id: "the-value-ladder",
          title: "The Value Ladder: From Features to Outcomes",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most people describe their work from the bottom up. They start with what they built or did, because that is what they spent their time on. Decision-makers listen from the top down. They want to know what changed for the business, and only then, perhaps, how.

The **value ladder** is a simple tool for climbing from one to the other. You take any piece of work and keep asking "so what?" until you reach something a senior leader would put in a board report.`,
            },
            {
              type: "framework",
              title: "The Value Ladder",
              intro: "Start at the bottom rung and keep asking 'so what?' until you reach business value.",
              steps: [
                { name: "1. Activity or feature", description: "What you did or built. 'We implemented automated stock alerts in the warehouse system.'" },
                { name: "2. Output", description: "The immediate, observable result. 'Buyers now get an alert when any fast-moving line falls below seven days of cover.'" },
                { name: "3. Outcome", description: "The change in behaviour or performance. 'Stock-outs on our top 200 lines fell from 4.1% to 1.6% of trading days.'" },
                { name: "4. Business value", description: "The effect in one of the five currencies, ideally in rand. 'That recovers roughly R1.1m a month in sales we used to lose to empty shelves.'" },
                { name: "5. Strategic link", description: "The connection to an existing priority. 'It directly supports this year's target of growing like-for-like sales by 6%.'" },
              ],
            },
            {
              type: "text",
              md: `You don't always need to say all five rungs. In a short update, rungs 3 and 4 do most of the work. But you should **know** all five, because senior people will ask about the ones you skip.

The most common failure is stopping at rung 2. "We've launched the new dashboard" or "we've trained 300 managers" are outputs. They are evidence that work happened, not evidence that it mattered. The second most common failure is jumping straight to rung 5 with nothing in between: "This supports our digital transformation strategy." It sounds impressive and says nothing.`,
            },
            {
              type: "table",
              caption: "Climbing the ladder in different functions",
              headers: ["Function", "Rung 1–2 (what most people say)", "Rung 3–4 (what leaders want to hear)"],
              rows: [
                ["HR", "We rolled out a new performance review process to 1,200 staff.", "Regretted resignations among top performers fell from 14% to 9%, saving about R3.2m in replacement costs."],
                ["Marketing", "Our campaign got 2.3 million impressions and a 3.8% click-through rate.", "The campaign generated 1,400 qualified leads at R310 each, against R520 for our usual channels."],
                ["IT", "We upgraded the core network switches at all 14 branches.", "Branch downtime dropped from 9 hours a month to under 1, so tellers can serve about 2,000 more customers a month."],
                ["Finance", "We moved month-end close to a new reconciliation tool.", "Close now takes 5 days instead of 9, so managers get numbers in time to act on them before the next month is half over."],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "When you can't reach rung 4",
              md: `Sometimes you genuinely don't know the business value yet, perhaps because the project is new. Say so honestly and say how you will find out: "Too early to measure the effect on churn. We'll have three months of data by June and I'll report back then." That is far better than inflating rung 2 into something it isn't.`,
            },
            {
              type: "scenario",
              title: "The project close-out email",
              situation: `Kofi is a project manager at an engineering consultancy in Accra that also has offices in Johannesburg. His team has just finished rolling out a shared document management system across both offices. The managing partner has asked for a two-line summary for the partners' meeting.`,
              question: "Which summary should Kofi send?",
              options: [
                {
                  text: "'The new document management system is live in both offices, on time and 4% under budget. All 160 staff have been trained.'",
                  feedback: `This is a clear, honest rung-2 summary, and the on-time, under-budget point shows good delivery. But it tells the partners nothing about whether the firm is better off. It reads as a project report rather than a business update.`,
                  quality: "ok",
                },
                {
                  text: "'The system positions us as a digitally mature firm and supports our strategy of operational excellence.'",
                  feedback: `This jumps straight to rung 5 with nothing underneath it. It sounds strategic but contains no evidence. Partners will either ignore it or ask "meaning what?"`,
                  quality: "poor",
                },
                {
                  text: "'The system uses cloud storage with version control, single sign-on and full-text search across both offices.'",
                  feedback: `These are features (rung 1). They describe how the system works, not what it achieves. Partners rarely care about how unless they are worried something has gone wrong.`,
                  quality: "poor",
                },
                {
                  text: "'Document management is live in both offices. Engineers now find drawings in seconds rather than the 25 minutes a day they told us they used to spend searching, which frees up roughly 1,300 billable hours a month across the firm.'",
                  feedback: `This climbs to rung 3 and 4. It describes a change in behaviour (finding drawings faster) and translates it into capacity that partners immediately understand: billable hours. Kofi should be ready to explain the assumption (160 staff × 25 min × ~20 days ≈ 1,330 hours) if asked.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "slb-value-ladder",
              prompt:
                "Take one recent piece of your own work and write out all five rungs of the value ladder. Which rung was hardest to fill in, and what would you need to find out to complete it?",
            },
            {
              type: "takeaways",
              items: [
                "People describe work from the bottom up; leaders listen from the top down. The value ladder bridges the two.",
                "The five rungs are activity, output, outcome, business value and strategic link. Keep asking 'so what?'",
                "The most common mistake is stopping at outputs. The second is jumping to strategy with no evidence beneath it.",
                "If you can't yet reach business value, say so and explain how and when you will measure it.",
              ],
            },
          ],
        },
        {
          id: "putting-a-number-on-it",
          title: "Putting a Number on It",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The moment you attach a rand figure to an outcome, people pay attention. The moment that figure turns out to be unsupported, they stop trusting you. The skill is to produce numbers that are **useful, honest and defensible**, even when your data is imperfect.

You don't need precision. You need a reasonable estimate built from assumptions that a sceptical listener would accept, and you need to show those assumptions. A number with visible workings invites a constructive conversation ("I think the hourly cost is higher than that"). A number pulled from the air invites suspicion.`,
            },
            {
              type: "framework",
              title: "The Estimate Builder",
              intro: "A five-step method for putting an honest value on almost anything.",
              steps: [
                { name: "1. Define the unit of change", description: "What exactly changes, per instance? Minutes saved per transaction, errors avoided per batch, customers retained per month." },
                { name: "2. Count the volume", description: "How many instances per month or year? Use system data where you have it; use a conservative sample where you don't." },
                { name: "3. Value each unit", description: "What is one unit worth? Cost per hour of the people involved, average order value, cost of one error, average customer margin." },
                { name: "4. Multiply, then haircut", description: "Multiply the three. Then apply a realism adjustment, for example only counting 50% of time saved as genuinely redeployable." },
                { name: "5. Show your workings and range", description: "Present the figure with its assumptions and a low/high range. Invite challenge on the inputs, not the conclusion." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Worked example: a reconciliation tool",
              md: `Ayesha, a finance team lead in a retail group, wants to justify an automated bank reconciliation tool.

1. **Unit:** each store reconciliation takes 40 minutes manually; with the tool, about 5 minutes. **35 minutes saved** each.
2. **Volume:** 180 stores × 22 trading days = **3,960 reconciliations a month**.
3. **Value:** fully loaded cost of a finance clerk is about **R280 an hour**.
4. **Multiply:** 3,960 × 35/60 hours × R280 ≈ **R647,000 a month**. Not all saved time becomes real savings, so she counts only 50%: about **R320,000 a month, or R3.9m a year**.
5. **Range:** "Between R2.5m and R4.5m a year depending on how much time we redeploy. Even at the low end, the R1.8m tool pays back within a year."

Every number can be checked. That is what makes it persuasive.`,
            },
            {
              type: "text",
              md: `**Hard versus soft value.** Finance teams distinguish between benefits that show up as real money (lower supplier spend, fewer temps, avoided penalties) and benefits that free up capacity but don't automatically reduce cost (hours saved by salaried staff). Both are valuable, but they are not the same. If you claim R3.9m of "savings" from time freed up, a sharp CFO will ask: "Are we reducing headcount? If not, where's the R3.9m?" Pre-empt this by labelling capacity benefits honestly and saying what the freed time will be used for.

**Useful sources for your inputs:** HR or finance for the fully loaded cost of a role (salary plus benefits, typically 1.2 to 1.4 times base salary); your own systems for volumes; sales or finance for average order value and margin; incident logs for frequency and duration of problems. Where you have to guess, ask two or three people who do the work and use the middle answer.`,
            },
            {
              type: "scenario",
              title: "The suspiciously big number",
              situation: `Sipho, a customer service manager, is preparing a slide for the operations director. He has calculated that a new chatbot could save "R14.6 million a year" by deflecting calls. His calculation assumes every one of the 52,000 calls a month that the chatbot might handle would otherwise cost R23 each. The chatbot vendor's case study claims 60% deflection in similar businesses.`,
              question: "What should Sipho do before presenting?",
              options: [
                {
                  text: "Rebuild the estimate: apply a realistic deflection rate (perhaps 25–40% rather than the vendor's 60%), treat agent time saved as capacity unless headcount will change, and present a range with the assumptions visible.",
                  feedback: `This is the right move. Vendor figures are best-case. A conservative deflection rate and an honest split between hard savings and capacity produce a smaller but defensible number. If it still makes the case, Sipho is in a strong position; if it doesn't, he has learned something important before the meeting.`,
                  quality: "best",
                },
                {
                  text: "Present R14.6 million. It is based on real call volumes and the vendor's evidence, and a big number will get attention.",
                  feedback: `The number uses real volumes but stacks optimistic assumptions: that every potential call is deflected, and that saved call costs disappear. It will collapse under the first question. A figure that is cut by 70% in the meeting damages your credibility far more than a modest one would.`,
                  quality: "poor",
                },
                {
                  text: "Drop the number entirely and focus on qualitative benefits like customer convenience.",
                  feedback: `Removing the number avoids the risk of being challenged but also throws away the most persuasive part of the case. A modest, defensible figure is far better than none.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A rough number with visible assumptions beats a precise-looking number with none, and beats no number at all.",
                "Build estimates from unit of change × volume × value per unit, then apply a realism haircut and show a range.",
                "Separate hard savings (real money) from capacity benefits (freed time). Say what freed time will be used for.",
                "Treat vendor claims and best-case figures with caution. Overclaiming once costs more than underclaiming.",
              ],
            },
          ],
        },
        {
          id: "speaking-about-risk",
          title: "Speaking About Risk",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Some of the most important work in any organisation is about preventing things from going wrong: security patches, compliance training, safety audits, backup systems, succession planning. This work is notoriously hard to get support for, because success looks like nothing happening.

The language problem is usually that risks are described in alarming but vague terms: "We're very exposed", "This could be catastrophic", "We're one incident away from disaster." Senior people hear warnings like this constantly, and they discount them. To be taken seriously, translate risk into the same concrete terms as any other business currency.`,
            },
            {
              type: "framework",
              title: "Four questions for any risk",
              intro: "Answer these, in plain language and with numbers where possible.",
              steps: [
                { name: "What could happen?", description: "A specific event, not a category. Not 'cyber risk' but 'ransomware encrypts the branch point-of-sale systems'." },
                { name: "How likely is it?", description: "Use evidence: how often it has happened here, to peers, or in the industry. 'Two similar retailers in the region were hit in the past 18 months.'" },
                { name: "What would it cost?", description: "Impact in the five currencies: lost revenue per day, recovery costs, fines, contract penalties, reputational damage. Give a range." },
                { name: "What does it cost to reduce, and by how much?", description: "The mitigation, its cost, and how much it cuts likelihood or impact. Compare it with the cost of doing nothing." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Before and after: a backup proposal",
              md: `**Before:** "Our backups are seriously inadequate and if anything happens we could lose everything. We urgently need to invest in a proper disaster recovery solution."

**After:** "If our main server failed today, restoring from the current backups would take three to five days. During that time we couldn't process orders, which average R1.4m a day. A cloud recovery service costing R180,000 a year would bring restore time down to about four hours. We had two server failures in the last three years, so this isn't hypothetical."

The second version is calmer, and far more alarming, because it is concrete.`,
            },
            {
              type: "text",
              md: `Two further tips. First, **be honest about likelihood**. If the event is rare, say so. Decision-makers can rationally choose to accept a rare risk, and that is their call to make. Your job is to make sure they are choosing knowingly. Second, **offer options, not ultimatums**. "We can accept the risk, reduce it with option A for R180,000, or reduce it further with option B for R420,000" respects the decision-maker's authority and makes it far more likely they choose one of the active options.`,
            },
            {
              type: "scenario",
              title: "The key-person risk",
              situation: `Naledi leads a small data engineering team at a medical-aid administrator in Centurion. One senior engineer, Pieter, is the only person who understands the claims-processing integration that handles R300 million of claims a month. He has mentioned he may emigrate next year. Naledi wants budget to document the system and train a second engineer, about R250,000 of time and external support.`,
              question: "How should Naledi frame this to her executive?",
              options: [
                {
                  text: "'Pieter might leave and then we'd be in serious trouble. We need to act now before it's too late.'",
                  feedback: `This is urgent but vague, and it sounds like a staffing complaint. The executive can't tell how serious "serious trouble" is, and it also puts Pieter's private plans at the centre of the request, which may not be appropriate.`,
                  quality: "poor",
                },
                {
                  text: "Ask for a salary increase for Pieter to persuade him to stay, since that solves the immediate problem.",
                  feedback: `Retaining Pieter may be worthwhile, but it doesn't remove the underlying risk. Any single point of failure remains one illness, resignation or holiday away from a problem. It might be part of the answer, not the whole answer.`,
                  quality: "ok",
                },
                {
                  text: "'Only one person can maintain the claims integration. If it failed while he was unavailable, claims processing could stop for days, delaying around R10m of claims a day and risking regulatory breaches. R250,000 to document it and cross-train a second engineer removes most of that exposure.'",
                  feedback: `This is the strongest framing. It describes the specific event, its impact in concrete terms (R300m ÷ ~30 days ≈ R10m a day), the regulatory angle and the cost of reducing it. It frames the issue as a structural single point of failure, which it would be even if Pieter weren't thinking of leaving.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "slb-risk-framing",
              prompt:
                "Identify one risk in your area that you think is under-appreciated. Answer the four questions: what could happen, how likely, what would it cost, and what would it cost to reduce?",
            },
            {
              type: "takeaways",
              items: [
                "Vague warnings get discounted. Concrete descriptions of event, likelihood and impact get action.",
                "Use the four questions: what could happen, how likely, what would it cost, what does it cost to reduce?",
                "Be honest about likelihood. Leaders can rationally accept rare risks; your job is to make the choice informed.",
                "Offer options with costs, not ultimatums. It respects authority and makes action more likely.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "slb-m3-q1",
          prompt:
            "'We trained 450 supervisors in safety leadership this year.' Which rung of the value ladder is this?",
          options: ["Business value", "Outcome", "Strategic link", "Activity or output"],
          correctIndex: 3,
          explanation:
            "Training 450 supervisors is evidence that work happened (activity/output). An outcome would be a change in behaviour or results, such as fewer lost-time injuries; business value would put a rand figure on that.",
        },
        {
          id: "slb-m3-q2",
          prompt:
            "You estimate that a new tool saves 20 minutes per order for 6,000 orders a month, with staff costing R300 an hour. No staff will be reduced. How should you present the benefit?",
          options: [
            "As R600,000 a month of cost savings",
            "As about 2,000 hours a month of freed capacity (worth roughly R600,000 at staff cost), stating what the time will be used for",
            "As R7.2m a year of profit improvement",
            "As unquantifiable, since nobody will be let go",
          ],
          correctIndex: 1,
          explanation:
            "6,000 × 20 min = 2,000 hours, worth about R600,000 at R300/hour. Because headcount isn't changing, this is a capacity benefit, not a hard saving. Presenting it honestly, with what the time will be used for, is far more credible.",
        },
        {
          id: "slb-m3-q3",
          prompt: "Which risk statement is most likely to prompt a sound decision?",
          options: [
            "'We have serious exposure on data protection and it could be catastrophic.'",
            "'Industry best practice says we should have encryption on all laptops.'",
            "'Sales laptops hold unencrypted client data. Twelve were lost or stolen last year. A breach could mean regulatory penalties and notifying affected clients. Encryption for all 220 laptops costs about R90,000.'",
            "'Our IT team is very worried about this and recommends immediate action.'",
          ],
          correctIndex: 2,
          explanation:
            "The third option names a specific event, gives evidence of likelihood (twelve lost laptops), describes the impact and states the cost of mitigation. The others rely on alarm, authority or best practice without concrete information.",
        },
        {
          id: "slb-m3-q4",
          prompt:
            "A colleague's proposal claims a chatbot will save R20m a year, based on the vendor's best-case deflection rate. What is the most useful advice?",
          options: [
            "Rebuild the figure with conservative assumptions and a range, and separate hard savings from freed capacity",
            "Keep the figure, because executives respond to big numbers",
            "Remove all numbers and focus on customer experience",
            "Double-check the arithmetic but keep the vendor's assumptions",
          ],
          correctIndex: 0,
          explanation:
            "The arithmetic may be fine; the assumptions are the problem. Vendor figures are best-case. A conservative, transparent range protects credibility, and if the case still works, it is much stronger.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "business-language-every-day",
      title: "Using Business Language Every Day",
      summary:
        "This module puts everything into daily practice: rewriting updates and requests so the impact comes first, adapting the same message for different senior audiences, and asking commercial questions that show you think like a business owner.",
      lessons: [
        {
          id: "updates-and-requests",
          title: "Rewriting Updates and Requests",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most professional communication is either an **update** (here's where things stand) or a **request** (here's what I need). Both are where business language pays off most, because both are read by busy people deciding where to spend their attention.

The pattern is the same for both: **lead with the business consequence, then give the evidence, then the detail.** It's the opposite of how most of us write, which is chronologically: what we did, what happened, and finally (if the reader is still there) what it means.`,
            },
            {
              type: "framework",
              title: "The Impact-First Message",
              intro: "Use this structure for any update or request to a senior audience.",
              steps: [
                { name: "Headline", description: "One sentence stating the business consequence or the decision needed. 'We can recover R2m of lost margin on the Western Cape routes by changing our fuel surcharge.'" },
                { name: "Evidence", description: "Two or three facts that support the headline, ideally quantified. What changed, by how much, compared with what." },
                { name: "Implication or ask", description: "What you need: a decision, resources, awareness, or nothing at all. Be specific about who, what and by when." },
                { name: "Detail on request", description: "Method, background and technical specifics go last, in an appendix, or are held back for questions." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Before and after: a weekly update",
              md: `**Before:** "This week the team completed the data migration for the Gauteng region. We encountered some issues with legacy customer IDs which took two days to resolve with the vendor. Testing is now underway and we expect to finish by the 15th. Next week we start on KwaZulu-Natal. One thing to note is that the vendor has said their support hours are changing, which may affect our timeline."

**After:** "**Gauteng migration done; KZN at risk of a two-week slip unless we extend vendor support (R45,000).** Gauteng's 38,000 customers are migrated and in final testing, on track for the 15th. The vendor is reducing support hours from next month, which would push KZN from 30 June to mid-July and delay the R600,000 a month in licence savings from switching off the old system. I'd like approval to extend their support by four weeks. Details of the ID issue we resolved are below if useful."

The reader now knows in one sentence what is done, what is at risk, what it costs and what they need to decide.`,
            },
            {
              type: "text",
              md: `**Requests deserve special care.** A request in business language includes four elements: what you need, what it costs (in money, time or people), what it achieves in one or more currencies, and what happens if the answer is no. That last element is often forgotten, but it is what gives the decision-maker a real choice.

Compare "Can I get approval for two contractors for three months?" with "I need two contractors for three months (about R420,000) to finish the claims automation by September. That lets us switch off the outsourced processing contract a quarter earlier, saving R750,000. Without them, we finish in December and keep paying the outsourcer." The second version practically approves itself, or at least makes any objection specific.`,
            },
            {
              type: "scenario",
              title: "The overdue project update",
              situation: `Ana, a programme manager at a Mozambican-South African mining services company, must update the COO on a safety-system upgrade that is three weeks behind schedule. The delay is because a supplier's sensors failed certification. The COO is known for disliking long emails.`,
              question: "Which opening line is best?",
              options: [
                {
                  text: "'As you know, the safety-system upgrade kicked off in March with a planned go-live of 1 August. In June our supplier informed us that...'",
                  feedback: `This is chronological. The COO has to read several sentences to discover there is a delay, and even longer to find out whether they need to do anything. For a reader who dislikes long emails, the key message may never land.`,
                  quality: "poor",
                },
                {
                  text: "'Safety-system go-live will slip three weeks to 22 August because the supplier's sensors failed certification. The site stays compliant under the current system in the meantime, and no decision is needed from you yet.'",
                  feedback: `This is excellent. In two sentences the COO learns the headline, the reason, the business implication (still compliant, so no regulatory exposure) and that no action is needed. Detail can follow for those who want it.`,
                  quality: "best",
                },
                {
                  text: "'Unfortunately we have hit some challenges with the safety-system upgrade, mainly due to supplier issues outside our control.'",
                  feedback: `This leads with the problem, which is better than burying it, but it is vague and defensive. "Some challenges" doesn't tell the COO how big the delay is or whether there's any exposure, and "outside our control" sounds like blame-shifting.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "slb-rewrite-update",
              prompt:
                "Find an update or request you sent recently. Rewrite its first two sentences using the impact-first structure. What did you have to cut or move to make it work?",
            },
            {
              type: "takeaways",
              items: [
                "Lead with the business consequence, then the evidence, then the ask, then the detail.",
                "Chronological writing buries the point. Busy readers may never reach it.",
                "A strong request states what you need, what it costs, what it achieves and what happens if the answer is no.",
                "Say clearly whether a decision is needed. 'No action needed' is useful information too.",
              ],
            },
          ],
        },
        {
          id: "tailoring-for-your-audience",
          title: "Tailoring for Your Audience",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `You learned in Module 1 that different decision-makers weigh the five currencies differently. In practice, this means adapting your **emphasis**, **level of detail** and **vocabulary** for each audience, while keeping the facts identical. Tailoring is not telling different people different stories. It is helping each person see the part of the story that matters to their decisions.`,
            },
            {
              type: "table",
              caption: "What different senior audiences typically want",
              headers: ["Audience", "Leads with", "Wants to see", "Common turn-off"],
              rows: [
                ["CFO / finance", "Cash, cost, return", "Numbers with assumptions, payback, sensitivity to key inputs", "Benefits with no workings; confusing revenue with profit"],
                ["CEO / MD", "Strategy, growth, risk to the business", "How this moves a strategic priority; the big trade-offs", "Operational detail; anything that takes five minutes to get to the point"],
                ["Sales / commercial", "Revenue, customers, competitors", "Effect on win rates, pipeline, customer retention, pricing", "Internal process talk with no customer angle"],
                ["Operations", "Capacity, reliability, cost to serve", "Effect on throughput, service levels, staffing, disruption during change", "Big promises that ignore implementation"],
                ["Risk / legal / compliance", "Exposure, regulation, controls", "Likelihood and impact, regulatory requirements, audit trail", "Hand-waving about 'low risk' without evidence"],
              ],
            },
            {
              type: "text",
              md: `Use this table as a starting point, not a stereotype. Individuals differ. A CFO who was previously a COO may care deeply about implementation. A founder-CEO may want every number. The best way to find out is to listen: what questions do they ask in meetings? What do they push back on? What metrics appear in their own reports?

**A practical technique: the one-line test.** Before any important conversation, write one sentence that completes this: "For [person], the most important thing about this is ___ because ___." If you can't fill it in, you're not ready.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "One message, three audiences",
              md: `Zanele, an HR business partner, is proposing flexible working for the customer-support team.

**To the CFO:** "Flexible shifts would cut our overtime bill by about R1.1m a year, because we'd match staffing to call peaks instead of paying time-and-a-half after 5 p.m."

**To the head of sales:** "We'd answer evening calls 40% faster, which is when most of our small-business customers phone. That's where our churn complaints come from."

**To the head of operations:** "We'd cover the 5–8 p.m. peak with existing staff on staggered shifts. There's a six-week transition and I'd like your input on the roster design."

Same proposal, same facts, three different emphases.`,
            },
            {
              type: "scenario",
              title: "The CFO's first question",
              situation: `Michael, a marketing manager at a Nairobi-based consumer goods company expanding into South Africa, presents a proposal to the CFO for a R2.4 million digital campaign. He opens with the creative concept and the expected 18 million impressions. Two minutes in, the CFO interrupts: "What does this do for us?"`,
              question: "What is the best response?",
              options: [
                {
                  text: "Jump to the numbers: 'Based on our Kenyan results, we expect about 6,000 new retail accounts at R420 acquisition cost, against R700 for trade promotions. Payback is around seven months on their first-year margin.' Then offer to go back to the creative if useful.",
                  feedback: `This is the right recovery. Michael responds to the CFO's actual question in the CFO's currency: acquisition cost, comparison with the alternative and payback. Grounding the estimate in a comparable market's results adds credibility. Offering the creative detail afterwards respects the CFO's time.`,
                  quality: "best",
                },
                {
                  text: "Explain the concept in more detail, emphasising how the creative will build brand awareness in the new market.",
                  feedback: `The CFO has just signalled that the current framing isn't working. More detail on the concept doubles down on what has already lost them. Awareness matters, but the CFO needs it connected to money.`,
                  quality: "poor",
                },
                {
                  text: "Say that brand campaigns are hard to measure directly, but that the marketing team is confident they will deliver.",
                  feedback: `Honest about measurement difficulty, which is fair, but "we're confident" is not evidence. The CFO will hear "we don't know". Michael should offer at least a proxy measure, a comparison or a range.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Tailoring changes emphasis, detail and vocabulary, never the facts.",
                "Different senior roles tend to lead with different currencies, but listen for what each individual actually asks about.",
                "Use the one-line test: 'For this person, the most important thing about this is ___ because ___.'",
                "If you are interrupted with 'what does this do for us?', switch immediately to outcomes and value.",
              ],
            },
          ],
        },
        {
          id: "asking-commercial-questions",
          title: "Asking Commercial Questions",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Speaking the language of business is not only about what you say. It is also about what you ask. People who ask good commercial questions quickly get a reputation for business acumen, often before they have mastered any of the vocabulary. Questions show you are thinking about the organisation as a whole, and they give you the information you need to frame your own work well.

Good commercial questions share three features: they are **about outcomes rather than activities**, they **seek to understand trade-offs**, and they are **genuinely curious rather than point-scoring**.`,
            },
            {
              type: "table",
              caption: "Commercial questions for everyday situations",
              headers: ["Situation", "Questions worth asking"],
              rows: [
                ["Starting a new project", "What business problem is this solving? How will we know it worked? What's the cost of not doing it?"],
                ["Receiving a target", "Which currency does this target protect or grow? What's driving it this year? What would make it harder to hit?"],
                ["Meeting a senior stakeholder", "What's your biggest priority this quarter? What keeps you up at night? What does a good year look like for your area?"],
                ["Reviewing a proposal", "What are we giving up to do this? What's the payback? What has to be true for this to work?"],
                ["Learning the business", "Where do we make most of our margin? Which customers are most profitable? What's our biggest cost line?"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "The most useful question you can ask your manager",
              md: `"If I could only get one thing right this quarter, what should it be, and why does it matter to the business?" The answer tells you your manager's priority, which currency they are under pressure on, and how to frame your work for them. Many people never ask.`,
            },
            {
              type: "text",
              md: `**Tone matters.** "What's the ROI on this?" can sound like genuine curiosity or like an attack, depending on how and when it is asked. In a meeting where a colleague is presenting, asking "What has to be true for this to pay back?" invites them to share their thinking. Asking "Has anyone actually done the numbers?" puts them on the defensive. Ask commercial questions to understand, not to win.

**Build your own knowledge base.** Each answer you collect is raw material for speaking the language of business. Over a few months you'll know your organisation's margins, cost drivers, strategic priorities and the pet concerns of each executive. That is what business acumen actually is: not a qualification, but accumulated understanding.`,
            },
            {
              type: "scenario",
              title: "The new graduate in the strategy meeting",
              situation: `Kgomotso has just joined a Johannesburg property-management company as a graduate analyst. In her first strategy meeting, the team discusses a proposal to launch a new maintenance service for tenants. Everyone seems enthusiastic. She has a question but is nervous about speaking up.`,
              question: "Which question would best demonstrate business acumen without overstepping?",
              options: [
                {
                  text: "'Has anyone considered whether this is actually a good idea?'",
                  feedback: `This might reflect healthy scepticism, but it sounds like a challenge to everyone in the room and gives nobody anything specific to respond to. It is likely to make Kgomotso look negative rather than insightful.`,
                  quality: "poor",
                },
                {
                  text: "Stay quiet and ask her manager privately afterwards.",
                  feedback: `This is a reasonable, low-risk option for a first meeting, and asking privately can be a good way to learn. But a well-framed commercial question in the meeting would add value now and build her credibility. It's acceptable, not ideal.`,
                  quality: "ok",
                },
                {
                  text: "'What would we need to charge per job for this to make a decent margin, and how does that compare with what tenants pay local contractors now?'",
                  feedback: `This is an excellent commercial question. It is specific, focuses on margin and competitive pricing, and is clearly curious rather than critical. It also helps the team test a crucial assumption. Asking it respectfully marks Kgomotso as someone who thinks like an owner.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "slb-commercial-question",
              prompt:
                "Choose one senior person you'll interact with in the next two weeks. Write the one commercial question you most want to ask them, and how you'll phrase it so it comes across as curious rather than challenging.",
            },
            {
              type: "takeaways",
              items: [
                "Good commercial questions focus on outcomes, explore trade-offs and come from genuine curiosity.",
                "Questions are a shortcut to a reputation for business acumen, even before you master the vocabulary.",
                "Phrase questions to understand, not to win. 'What has to be true for this to work?' invites; 'Has anyone done the numbers?' attacks.",
                "Every answer you collect builds the knowledge base that lets you speak the language of business fluently.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "slb-m4-q1",
          prompt: "Which opening line best follows the impact-first structure?",
          options: [
            "'Over the past month, the team has been working hard on the supplier review.'",
            "'I wanted to give you a quick update on a few things.'",
            "'Following our discussion on the 3rd, I've looked into several options.'",
            "'Switching to two regional suppliers would cut our freight costs by about R800,000 a year. I need your approval by Friday to start negotiations.'",
          ],
          correctIndex: 3,
          explanation:
            "The last option leads with the business consequence and the decision needed. The others are chronological or generic openers that make the reader search for the point.",
        },
        {
          id: "slb-m4-q2",
          prompt:
            "Which element is most often missing from requests, even good ones?",
          options: [
            "What happens if the answer is no",
            "What the request costs",
            "Who is asking",
            "The deadline",
          ],
          correctIndex: 0,
          explanation:
            "Stating what happens if the request is declined gives the decision-maker a real comparison. Without it, saying no looks cost-free, which makes 'no' the easy answer.",
        },
        {
          id: "slb-m4-q3",
          prompt:
            "You are presenting the same supply-chain improvement to the CFO and the sales director. What should differ between the two conversations?",
          options: [
            "The facts and figures, to suit each audience",
            "Nothing; consistency matters most",
            "The emphasis: cash and cost for the CFO, customer service and revenue for the sales director",
            "Only the length of the presentation",
          ],
          correctIndex: 2,
          explanation:
            "Tailoring changes which consequence you lead with and how much detail you give, never the underlying facts. Telling different people different facts destroys trust.",
        },
        {
          id: "slb-m4-q4",
          prompt:
            "A colleague is presenting a proposal you have doubts about. Which question best shows business acumen?",
          options: [
            "'Has anyone actually checked these numbers?'",
            "'What would need to be true for this to pay back within the year?'",
            "'Why are we doing this instead of fixing our existing problems?'",
            "'Isn't this going to be really expensive?'",
          ],
          correctIndex: 1,
          explanation:
            "Asking what must be true invites the presenter to share their assumptions, which surfaces any weaknesses without attacking them. The others are likely to put them on the defensive and produce more heat than light.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "slb-final-q1",
        prompt:
          "An IT manager writes: 'We've upgraded the firewall and implemented multi-factor authentication for all 600 users.' Which rewrite best climbs the value ladder?",
        options: [
          "'We've deployed best-in-class security tools across the organisation.'",
          "'All 600 users now have multi-factor authentication, which blocks the type of password attack behind most breaches in our sector. A single breach would likely cost us R2–5m in recovery and penalties.'",
          "'This supports our strategy of becoming a trusted digital partner.'",
          "'We've upgraded to a next-generation firewall with intrusion prevention, plus MFA via authenticator app.'",
        ],
        correctIndex: 1,
        explanation:
          "The second option moves from output (MFA deployed) to outcome (blocks the most common attack) and business value (avoided breach cost). The others stay at features, use empty superlatives or jump to strategy without evidence.",
      },
      {
        id: "slb-final-q2",
        prompt:
          "A distributor sells R50m a year at a 20% gross margin. Sales proposes a 3% across-the-board price cut to win volume. Roughly how much would sales volume need to rise just to keep gross profit the same?",
        options: [
          "About 3%",
          "About 10%",
          "About 18%",
          "Not at all; the margin is unchanged",
        ],
        correctIndex: 2,
        explanation:
          "Before the cut, every R100 of sales earns R20 of gross profit. After a 3% cut, the same goods sell for R97 but still cost R80, so they earn only R17. To keep earning R20 you need 20 ÷ 17 ≈ 1.18 times the volume, about 18% more. Price cuts in low-margin businesses need large volume increases just to stand still.",
      },
      {
        id: "slb-final-q3",
        prompt:
          "A business with R73m annual revenue reduces debtors' days from 50 to 40. Approximately how much cash is released?",
        options: ["R730,000", "R7.3m", "R20m", "R2m"],
        correctIndex: 3,
        explanation:
          "Daily revenue is about R73m ÷ 365 = R200,000. Ten fewer debtors' days releases about 10 × R200,000 = R2m of cash, as a one-off. There may also be an ongoing interest saving on top.",
      },
      {
        id: "slb-final-q4",
        prompt:
          "Your proposal saves about 3,000 staff hours a year, but no roles will be removed. A sceptical CFO asks, 'Where's the money?' What is the best answer?",
        options: [
          "'The hours are worth about R900,000 at staff cost, but they're freed capacity, not a cash saving. We'd use them to absorb next year's 15% volume growth without the two extra hires in the budget.'",
          "'It's R900,000 of savings, based on hourly staff cost.'",
          "'It's hard to put a number on it, but the team will be much less stressed.'",
          "'We could remove roles if you'd like the saving to be real.'",
        ],
        correctIndex: 0,
        explanation:
          "The best answer is honest about the type of benefit and then connects freed capacity to a real financial consequence (avoided hires). Claiming hard savings will lose credibility; offering redundancies impulsively is a big decision made for the wrong reason.",
      },
      {
        id: "slb-final-q5",
        prompt:
          "The operations director at your company has said repeatedly that 'we can't afford another month like March', when three production lines went down. You want approval for an equipment-monitoring system. What should you lead with?",
        options: [
          "The monitoring system's technical features and dashboard",
          "How the system detects early warning signs of failure, with an estimate of the downtime and lost output it could have prevented in March",
          "That leading manufacturers use similar systems",
          "The positive reviews from other plants in the group",
        ],
        correctIndex: 1,
        explanation:
          "The operations director has told you which currency matters right now: capacity and reliability. Tying your proposal to the specific pain of March, with a quantified estimate, speaks directly to that concern.",
      },
      {
        id: "slb-final-q6",
        prompt:
          "Which of these is the strongest risk statement for a request to fund a second supplier for a critical component?",
        options: [
          "'Relying on one supplier is extremely risky and could be catastrophic.'",
          "'Our procurement policy recommends dual sourcing for critical items.'",
          "'Our sole supplier had two stoppages last year, each lasting about a week. Each week without the component stops roughly R3m of output. Qualifying a second supplier costs about R400,000 and would cut that exposure substantially.'",
          "'Several team members are concerned about the supplier situation.'",
        ],
        correctIndex: 2,
        explanation:
          "The strongest statement names the event, gives evidence of likelihood (two stoppages), quantifies impact (R3m a week) and states the cost of mitigation. Vague alarm, policy and concern are easy to discount.",
      },
      {
        id: "slb-final-q7",
        prompt:
          "A procurement lead can get a 6% discount by prepaying a year's supply of a consumable worth R3.6m. The company is close to its borrowing limit. What is the most commercially sound next step?",
        options: [
          "Accept, because R216,000 is a significant saving",
          "Decline, because the company is short of cash",
          "Accept, and ask finance to find the cash later",
          "Present finance with the trade-off of R216,000 saved against about R3.3m extra cash tied up, and explore a partial prepayment or better terms",
        ],
        correctIndex: 3,
        explanation:
          "The decision is a trade-off between profit and cash, and finance is best placed to weigh it given the borrowing limit. Framing it clearly and suggesting alternatives is the commercially mature response.",
      },
      {
        id: "slb-final-q8",
        prompt:
          "A manager says a new initiative is 'free' because it uses the existing team. What is the best reply?",
        options: [
          "'Agreed, as long as no new money is needed.'",
          "'What would the team stop doing to make room for it, and is this more valuable than that?'",
          "'We should still put it through the capex process.'",
          "'Free initiatives never deliver value.'",
        ],
        correctIndex: 1,
        explanation:
          "This surfaces the opportunity cost in a constructive way. The team's time has value; the question is whether this initiative is a better use of it than the current work.",
      },
      {
        id: "slb-final-q9",
        prompt:
          "Which weekly update opening is the best example of impact-first writing?",
        options: [
          "'Card-payment failures at our online store dropped from 6% to 2% after Tuesday's fix, recovering about R140,000 of sales a week. No action needed; full root-cause report attached.'",
          "'On Monday we started investigating the payment errors. By Tuesday we had narrowed it down to a gateway timeout setting.'",
          "'This was a busy week for the e-commerce team with lots of progress across several areas.'",
          "'Thanks to the hard work of the team, we have resolved the issue with the payment gateway.'",
        ],
        correctIndex: 0,
        explanation:
          "The first option gives the outcome, its value and whether action is needed in two sentences. The others are chronological, generic or focus on effort rather than impact.",
      },
      {
        id: "slb-final-q10",
        prompt:
          "You calculate that a process change could save between R1.2m and R2.8m a year depending on adoption. How should you present this?",
        options: [
          "As R2.8m, to make the strongest case",
          "As R2m, the midpoint, without mentioning the range",
          "As a range of R1.2m to R2.8m, explaining that adoption is the key variable and what you'll do to drive it",
          "Without a number, because the uncertainty is too high",
        ],
        correctIndex: 2,
        explanation:
          "Presenting the range with its key driver is honest and useful: decision-makers can judge the risk, and you've shown you understand what makes the benefit real. Even the low end may justify the change.",
      },
      {
        id: "slb-final-q11",
        prompt:
          "Your marketing campaign produced 4 million impressions and 1,200 leads, of which 180 became customers with an average first-year gross profit of R9,000. The campaign cost R600,000. What is the most useful headline for the commercial director?",
        options: [
          "'Our campaign reached 4 million people.'",
          "'We generated 1,200 leads at R500 each.'",
          "'The campaign was well received and boosted brand awareness.'",
          "'The campaign won 180 customers who will generate about R1.6m of gross profit in year one, against R600,000 spent.'",
        ],
        correctIndex: 3,
        explanation:
          "180 × R9,000 = R1.62m of gross profit against R600,000 of cost is business value, the top of the value ladder. Impressions and leads are useful supporting evidence but not the headline for a commercial director.",
      },
      {
        id: "slb-final-q12",
        prompt:
          "You're meeting a new senior stakeholder for the first time to understand how your team can support them. Which question is likely to be most valuable?",
        options: [
          "'What's your biggest priority this year, and what would make it hard to achieve?'",
          "'Do you have any feedback on my team?'",
          "'What systems does your department use?'",
          "'Would you like a presentation on what my team does?'",
        ],
        correctIndex: 0,
        explanation:
          "Asking about their priority and its obstacles reveals which currency they care about and where your work could matter most. It's curious, outcome-focused and gives you the material to frame everything you say to them afterwards.",
      },
    ],
  },
};

export default course;
