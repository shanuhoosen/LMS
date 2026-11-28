import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "commercial-curiosity",
  description: `Most professionals know their own job extremely well and the rest of the business only vaguely. They can tell you exactly how their team works, but not how the organisation makes money, why the margin dropped last quarter, or what the sales team is worried about. That gap quietly limits careers. People who close it get pulled into bigger conversations, make better calls and are trusted with more.

**Commercial Curiosity** teaches the habit that closes the gap: asking good questions and learning how the business really works. You will learn to map how value and cash move through your organisation, ask finance, sales and operations colleagues the questions that unlock their world, read an annual report and a results presentation without getting lost, and spot the market signals that matter for your role.

This is a practical, foundation-level course. There is no jargon for its own sake and no theory you cannot use on Monday. Each lesson includes realistic workplace scenarios set in South African and international companies, short reflections that build your own "how my business works" map, and a final assessment that tests judgement rather than memory.`,
  outcomes: [
    "Explain how your organisation creates value, earns revenue and turns profit into cash",
    "Ask open, probing and so-what questions that uncover how other functions think",
    "Hold productive learning conversations with finance, sales and operations colleagues",
    "Read an annual report and a results presentation to find the few numbers and messages that matter",
    "Track customer, competitor and market signals that affect your team's work",
    "Turn what you learn into well-framed insights and improvement ideas that leaders act on",
  ],
  audience: [
    "Early- and mid-career professionals who want to understand the bigger business picture",
    "Specialists (engineers, HR, marketing, legal, IT, operations) who want more commercial credibility",
    "New managers who need to connect their team's work to business results",
    "Anyone who has sat in a meeting about margins or market share and quietly felt lost",
  ],
  modules: [
    // MODULE 1
    {
      id: "why-curiosity-pays",
      title: "Why Curiosity Is a Commercial Skill",
      summary: "Commercial curiosity is the disciplined habit of asking how your work connects to customers, revenue, cost and cash. This module shows why it matters for your career and gives you a simple map of how any organisation makes money.",
      lessons: [
        {
          id: "the-curious-professional",
          title: "The curious professional",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Ask a hundred people in a company what they do and most will describe tasks: "I run the payroll", "I manage the Durban warehouse", "I build the mobile app". Ask a smaller group and you will hear something different: "I make sure 4,000 people are paid correctly so we don't lose staff or face penalties", "I keep stock turning so we tie up less cash". The second group is not more senior. They are more **commercially curious**.

Commercial curiosity is not general nosiness and it is not a personality trait you either have or don't. It is a **habit of asking how things connect to results**: who the customer is, what they pay for, what it costs us to deliver, and what that means for profit and cash. It is learnable, and it compounds. Every good question you ask makes the next one sharper.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why it matters for your career",
              md: `Leaders spend most of their time on trade-offs: which customers to prioritise, where to cut costs, what to invest in. People who understand those trade-offs get invited into the room. People who only understand their own task get handed the outcome afterwards.`,
            },
            {
              type: "table",
              caption: "Task thinking versus commercial thinking",
              headers: ["Situation", "Task thinking", "Commercial thinking"],
              rows: [
                ["A customer complains about late delivery", "Apologise and expedite this order", "Ask how often this happens, what it costs us in credits and lost repeat orders, and where the delay starts"],
                ["Your budget is cut by 10%", "Decide what to stop doing", "Ask what problem leadership is solving: margin pressure, cash flow, or a shift in priorities"],
                ["A new system is rolled out", "Learn the new screens", "Ask what business result it is meant to improve and how that will be measured"],
                ["Sales asks for a rush job", "Comply or push back on workload", "Ask how big the deal is, what margin it carries and whether it opens a new customer segment"],
              ],
            },
            {
              type: "text",
              md: `Notice that commercial thinking does not mean saying no, or doing more work. It means **understanding the stakes** so that your yes or no is better informed, and so you can suggest options other people have not considered.

Three questions sit underneath almost every commercially curious conversation:

1. **Who benefits, and would they pay for it?** (value)
2. **What does it cost us to do this, in money, time and attention?** (cost)
3. **What changes if we do it, or don't?** (consequence)`,
            },
            {
              type: "scenario",
              title: "The overtime request",
              situation: `Thandiwe is a team leader in the customer service centre of Kgosi Home Insurance in Johannesburg. Her manager tells her that weekend overtime is being frozen "for cost reasons" from next month. Her team handles claims calls, and Saturday is their second-busiest day. Thandiwe's instinct is that this will hurt service, but she does not know much about how the decision was made.`,
              question: "What is the most commercially curious response?",
              options: [
                { text: "Accept the decision. Finance must have their reasons and it is not her place to question it.", quality: "poor", feedback: `Respecting decisions is fine, but silent acceptance wastes Thandiwe's unique knowledge of Saturday demand. Leaders often freeze costs broadly because they lack exactly the operational detail she has.` },
                { text: "Ask her manager what the savings target is and what is driving it, then come back with Saturday call volumes, claims at risk and a cheaper alternative such as shifting two staff to a Saturday roster.", quality: "best", feedback: `This is commercial curiosity in action. She first understands the goal (how much, and why), then brings data on the consequence, then offers an option that may meet the goal at lower risk. She is helping solve the business problem, not just defending her team.` },
                { text: "Email the operations director explaining that freezing overtime will damage customer service and should be reversed.", quality: "poor", feedback: `Escalating before understanding the reason damages trust with her manager and frames the issue as service versus cost. Without numbers she is also easy to dismiss.` },
                { text: "Tell her team the freeze is happening and ask them to work faster on weekdays to compensate.", quality: "ok", feedback: `Practical and loyal, but she has skipped the most valuable step: understanding the goal and testing whether there is a better way to meet it. She may also be setting her team up to fail.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-task-to-commercial",
              prompt: "Describe your role in one sentence as a task. Now rewrite it as a commercial contribution: who benefits, what it is worth, and what would happen if it were done badly.",
            },
            {
              type: "takeaways",
              items: [
                "Commercial curiosity is a learnable habit of connecting work to customers, revenue, cost and cash.",
                "It changes the quality of your decisions and the conversations you are invited into.",
                "Three anchor questions: who benefits and would they pay, what does it cost, and what changes if we do or don't.",
                "Understand the goal behind a decision before you defend, accept or challenge it.",
              ],
            },
          ],
        },
        {
          id: "how-the-money-moves",
          title: "How the money moves: a one-page business map",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `You cannot ask smart questions about a business you cannot picture. Before going deeper, build a simple **one-page map** of how your organisation makes money. It does not need to be accurate to the rand. It needs to show the flow.

Every organisation, from a spaza shop to a listed bank, follows the same basic loop: it **spends money** to create something, **sells** it to customers, **collects** the cash, and uses what is left to pay its people, its lenders and its owners, and to invest in the future. Public-sector and non-profit organisations follow a similar loop, except that the "customer" who pays may be a funder or the taxpayer rather than the person served.`,
            },
            {
              type: "framework",
              title: "The Money Map",
              intro: "Answer these five questions for your organisation. Leave blanks where you don't know yet; the blanks become your question list.",
              steps: [
                { name: "Customers", description: "Who pays us, and for what? List the two or three biggest customer groups and what they buy." },
                { name: "Revenue model", description: "How do they pay: once-off sales, subscriptions, fees, commissions, interest, contracts, grants? Which is growing and which is shrinking?" },
                { name: "Cost engine", description: "What are the biggest costs of delivering? Typically people, materials or stock, property, technology and distribution." },
                { name: "Margin", description: "Roughly what is left after direct costs? Is the business high-margin and low-volume, or thin-margin and high-volume?" },
                { name: "Cash cycle", description: "How long between spending money and collecting it? Who pays us late, and whom do we pay early?" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A worked example: Mzansi Fresh",
              md: `Mzansi Fresh is a fictional fresh-produce distributor in Gauteng. **Customers:** independent grocers and restaurants. **Revenue model:** per-order sales on 30-day account. **Cost engine:** buying produce (about 70% of revenue), refrigerated trucks and fuel, warehouse staff. **Margin:** gross margin around 22%, so a R100,000 order leaves about R22,000 to cover overheads and profit. **Cash cycle:** pays farmers within 7 days, collects from customers in 30 to 45. That cash gap explains why the finance team obsesses over overdue accounts, and why a "great" big new customer on 60-day terms might actually be a problem.`,
            },
            {
              type: "text",
              md: `Once the map is drawn, the behaviour of other departments starts to make sense. The credit controller who chases a R40,000 invoice is protecting the cash cycle. The buyer who argues with farmers over 50 cents a crate is protecting a thin margin. The sales rep who wants faster delivery is protecting a customer relationship worth far more than one order.

The map also shows **where your team sits**. Do you generate revenue, protect margin, speed up cash, reduce risk, or enable others to do these things? Every role does at least one. Knowing which one gives you a language for explaining your value.`,
            },
            {
              type: "scenario",
              title: "The big new customer",
              situation: `At Mzansi Fresh, sales manager Pieter Botha has landed a restaurant group that would add R1.2 million in monthly orders, about 15% growth. The group wants 60-day payment terms. Operations coordinator Lerato Mokoena is asked to plan delivery routes and is excited by the volume. She hears the finance manager is "not convinced".`,
              question: "What should Lerato understand about finance's hesitation?",
              options: [
                { text: "Finance is being overly cautious; growth is always good for a distributor.", quality: "poor", feedback: `Growth that you have to fund for two months can strain a thin-margin business. Dismissing finance's concern shows a gap in understanding the cash cycle.` },
                { text: "The concern is probably about margin: a large customer will demand discounts.", quality: "ok", feedback: `Margin pressure is a fair guess and worth checking, but the stated issue is 60-day terms. Mzansi pays farmers within 7 days, so the bigger risk is the cash it must find to fund about two months of orders.` },
                { text: "The concern is likely cash: Mzansi would pay farmers in 7 days but wait 60 for payment, needing roughly R2 million or more in extra working capital before the first rand arrives.", quality: "best", feedback: `Exactly. Profitable growth can still drain cash. Understanding this lets Lerato ask useful questions, such as whether a 30-day compromise or a deposit could make the deal work, rather than just taking sides.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-money-map",
              prompt: "Draft your own Money Map using the five questions. Mark each answer as 'know', 'guess' or 'don't know'. Which three blanks matter most for your role?",
            },
            {
              type: "takeaways",
              items: [
                "Every organisation follows the loop: spend, create, sell, collect, reinvest.",
                "The Money Map covers customers, revenue model, cost engine, margin and cash cycle.",
                "Profitable growth can still strain cash if customers pay slower than suppliers are paid.",
                "Knowing where your team sits on the map gives you a language for your value.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cc-m1-q1",
          prompt: "Which statement best describes commercial curiosity?",
          options: [
            "A personality trait that some people are born with",
            "A habit of asking how work connects to customers, revenue, cost and cash",
            "Knowing financial accounting terminology",
            "Questioning every management decision",
          ],
          correctIndex: 1,
          explanation: "Commercial curiosity is a learnable habit focused on connections to results. It does not require accounting expertise, and it is about understanding, not reflexive challenge.",
        },
        {
          id: "cc-m1-q2",
          prompt: "Your budget is cut by 10%. What is the most commercially curious first step?",
          options: [
            "Immediately list the activities you will stop",
            "Argue that your team is already under-resourced",
            "Wait to see whether the cut is reversed",
            "Find out what problem the cut is solving, such as margin pressure or cash flow",
          ],
          correctIndex: 3,
          explanation: "Understanding the underlying goal lets you respond intelligently. A cash problem might be solved by timing spend differently; a margin problem might require permanent change.",
        },
        {
          id: "cc-m1-q3",
          prompt: "A distributor pays suppliers in 7 days and collects from customers in 45 days. What does this mean for rapid growth?",
          options: [
            "Growth will need extra cash to fund the gap, even if it is profitable",
            "Growth will automatically improve cash flow",
            "Payment terms have no effect on growth",
            "It only matters if gross margin is negative",
          ],
          correctIndex: 0,
          explanation: "The business must pay out before it collects. The more it sells, the bigger that gap becomes, so profitable growth can still create a cash squeeze.",
        },
        {
          id: "cc-m1-q4",
          prompt: "Which part of the Money Map describes whether a business is high-margin and low-volume or thin-margin and high-volume?",
          options: ["Customers", "Cash cycle", "Margin", "Revenue model"],
          correctIndex: 2,
          explanation: "Margin is what is left after direct costs. Understanding whether it is thick or thin explains a lot about how departments behave, for example how hard buyers negotiate.",
        },
      ],
    },
    // MODULE 2
    {
      id: "asking-better-questions",
      title: "Asking Better Questions",
      summary: "Good questions are specific, open and respectful of the other person's expertise. This module gives you a toolkit of question types and shows how to use them with finance, sales and operations colleagues.",
      lessons: [
        {
          id: "questions-that-open-doors",
          title: "Questions that open doors",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most people ask too few questions at work, and the ones they ask are often closed ("Is the report ready?") or vague ("How are things going?"). Neither unlocks much. The questions that teach you how a business works are **open, specific and anchored in the other person's world**.

There is also a social side. Asking questions can feel like admitting ignorance, especially for experienced people. In practice, a well-framed question signals the opposite: that you care enough to understand. The key is preparation. "I've looked at our quarterly results and noticed gross margin fell two points. What's behind that?" earns a far richer answer than "Can you explain the finances?"`,
            },
            {
              type: "framework",
              title: "The Question Ladder",
              intro: "Climb from understanding facts to understanding consequences. Each rung builds on the one below.",
              steps: [
                { name: "Orient", description: "Open, broad questions to understand the landscape. 'What does a good month look like for your team?'" },
                { name: "Probe", description: "Follow-ups that go one level deeper. 'What usually drives the difference between a good and a bad month?'" },
                { name: "Quantify", description: "Ask for scale. 'Roughly how big is that effect? Are we talking thousands or millions?'" },
                { name: "Connect", description: "Link to other parts of the business. 'How does that show up for operations or for customers?'" },
                { name: "So what", description: "Ask about implications and decisions. 'If that continues, what would you change? What would you want from teams like mine?'" },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Swap 'why' for 'what' and 'how'",
              md: `"Why did you do it that way?" can sound like criticism. "What led to that approach?" or "How did you decide between the options?" asks the same thing without putting people on the defensive.`,
            },
            {
              type: "table",
              caption: "Weak questions and stronger alternatives",
              headers: ["Weak", "Stronger", "Why it works"],
              rows: [
                ["Are sales good?", "Which product lines are ahead of target and which are behind?", "Specific, invites detail"],
                ["Is this project worth it?", "What would we need to believe for this project to pay back within two years?", "Surfaces assumptions"],
                ["Why are costs so high?", "What are the two or three costs that move most when volume goes up?", "Non-defensive, focuses on drivers"],
                ["Any problems?", "What keeps you up at night at the moment?", "Invites honest priorities"],
              ],
            },
            {
              type: "scenario",
              title: "Coffee with the CFO",
              situation: `Ayesha Patel, an HR business partner at a listed logistics group, unexpectedly gets 15 minutes with the chief financial officer at a leadership offsite. She wants to understand the business better and build a relationship. She has read the latest results announcement on the train.`,
              question: "Which opening question will make the best use of the time?",
              options: [
                { text: "Could you explain how the finance function works?", quality: "poor", feedback: `Too broad and about the CFO's department rather than the business. It invites a generic answer and does not show she has done any homework.` },
                { text: "The results mentioned that fuel and labour costs grew faster than revenue. Which of those worries you more for next year, and where could people practices help?", quality: "best", feedback: `Specific, shows preparation, and connects the CFO's concerns to Ayesha's own function. It invites a strategic conversation and gives her something to act on.` },
                { text: "Do you think the share price will recover this year?", quality: "poor", feedback: `Executives at listed companies cannot speculate on share prices, and the question puts the CFO in an awkward position. It also says little about how the business works.` },
                { text: "What are the company's main priorities this year?", quality: "ok", feedback: `A reasonable orienting question, but she could find the answer in the results announcement she already read. A sharper question would build on that reading.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-question-ladder",
              prompt: "Pick one colleague in another function. Write one question for each rung of the Question Ladder that you could ask them this month.",
            },
            {
              type: "takeaways",
              items: [
                "Good questions are open, specific and anchored in the other person's world.",
                "Preparation turns a question from a sign of ignorance into a sign of interest.",
                "Use the Question Ladder: orient, probe, quantify, connect, so what.",
                "Prefer 'what' and 'how' to 'why' to avoid sounding critical.",
              ],
            },
          ],
        },
        {
          id: "learning-from-finance",
          title: "Learning from finance",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Finance colleagues are often the best-informed people in an organisation, and often the most under-asked. They see every rand that comes in and goes out, so they know which customers are profitable, which costs are rising and where cash is getting stuck. Many are delighted when a non-finance colleague shows genuine interest.

To get the most from them, understand what they care about. Finance teams are typically accountable for **accuracy** (the numbers are right), **control** (money is spent as approved), **forecasting** (no surprises) and **cash** (the business can always pay its bills). Questions that respect these concerns get better answers.`,
            },
            {
              type: "table",
              caption: "Questions to ask finance colleagues",
              headers: ["You want to understand", "Ask"],
              rows: [
                ["What drives profit", "Which three lines on our income statement move the bottom line most?"],
                ["Customer profitability", "Do we know which customers or products are most and least profitable after all costs?"],
                ["Cost behaviour", "Which of our costs are fixed and which rise with volume?"],
                ["Cash", "Where does cash get stuck: debtors, stock, or capital projects?"],
                ["Your team's impact", "How does my team's budget or activity show up in the numbers you report?"],
                ["Forecast risk", "What assumption in this year's forecast are you least comfortable with?"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Respect confidentiality",
              md: `Finance teams handle information that may be price-sensitive (in a listed company) or personal (salaries). If someone says they cannot share a figure, accept it gracefully and ask about direction or drivers instead: "Without the numbers, is that trend improving or getting worse?"`,
            },
            {
              type: "text",
              md: `A good habit is to **bring something** to the conversation. Finance often lacks operational context: why a cost spiked, what customers are saying, what a delay really means. When you share that context, you become a useful source, and the relationship becomes two-way.

After a conversation, write down one thing you learned and one question it raised. Over a few months, this turns into a genuine understanding of the economics of your organisation.`,
            },
            {
              type: "scenario",
              title: "The variance email",
              situation: `Sipho Ndlovu manages the facilities team at a private hospital group in Cape Town. He receives an email from the management accountant, Chantal van Wyk: "Your maintenance spend is R380,000 over budget year-to-date. Please explain by Friday." Sipho knows the overspend is mainly emergency repairs to an ageing chiller plant.`,
              question: "How should Sipho respond?",
              options: [
                { text: "Reply briefly that the overspend was unavoidable emergency repairs.", quality: "ok", feedback: `Accurate but thin. Chantal still does not know whether this will recur, how big the risk is, or what decision might be needed. It is a missed chance to build understanding on both sides.` },
                { text: "Ask for a short meeting, explain the chiller repairs and their recurrence risk, show the cost of replacement versus continued repairs, and ask how finance would want a capital request framed.", quality: "best", feedback: `This turns a compliance email into a commercial conversation. Sipho provides the operational context finance lacks, quantifies the trade-off, and learns how to make the case in finance's language.` },
                { text: "Point out that the budget was unrealistic in the first place and should be revised.", quality: "poor", feedback: `It may be true, but leading with blame sounds defensive. Chantal is doing her job by flagging the variance, and the issue becomes a fight rather than a decision.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-finance-question",
              prompt: "Which finance colleague could you build a relationship with? Write the first two questions you would ask and one piece of operational context you could offer in return.",
            },
            {
              type: "takeaways",
              items: [
                "Finance cares about accuracy, control, forecasting and cash; frame questions accordingly.",
                "Ask about drivers, customer profitability, cost behaviour and where cash gets stuck.",
                "Bring operational context so the relationship is two-way.",
                "Treat a variance query as the start of a conversation, not an accusation.",
              ],
            },
          ],
        },
        {
          id: "learning-from-sales-and-operations",
          title: "Learning from sales and operations",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `If finance shows you the scoreboard, **sales** and **operations** show you the game. Sales knows what customers want, what competitors are offering and why deals are won or lost. Operations knows what it really takes to deliver: where the bottlenecks are, what quality problems recur and what promises are hard to keep.

These two groups often see the same customer very differently. Sales may see a demanding but valuable account; operations may see constant rush orders and special requests that wreck the schedule. Both are right, and a commercially curious person learns to hold both views.`,
            },
            {
              type: "framework",
              title: "Three lenses on a customer",
              intro: "When you hear about an important customer or product, ask about all three lenses before forming a view.",
              steps: [
                { name: "Value lens (sales)", description: "What does this customer buy, how much, and why do they choose us over competitors? What is the relationship worth over several years?" },
                { name: "Effort lens (operations)", description: "What does it take to serve them? Special packaging, rush orders, custom reports, frequent returns?" },
                { name: "Economics lens (finance)", description: "After all that effort, how profitable is the customer? Do they pay on time?" },
              ],
            },
            {
              type: "table",
              caption: "Good questions for sales and operations",
              headers: ["Sales colleagues", "Operations colleagues"],
              rows: [
                ["Why did we lose the last deal we really wanted?", "Where does work pile up or wait longest?"],
                ["What are customers asking for that we don't offer?", "Which customer requests cause the most disruption?"],
                ["Which competitor comes up most, and why?", "What quality problem keeps coming back?"],
                ["What makes a customer easy or hard to keep?", "If you had R500,000 to fix one thing, what would it be?"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Go and see",
              md: `Ask to sit in on a sales call, shadow a delivery, or spend an hour on the factory floor or in the call centre. Twenty minutes of observation often teaches more than a month of reports, and people notice and appreciate the effort.`,
            },
            {
              type: "scenario",
              title: "The customer everyone argues about",
              situation: `At Coastal Packaging in Durban, key account manager Naledi Zulu calls a large retailer "our most important customer". Production manager Ravi Govender calls the same retailer "a nightmare", citing last-minute changes that cause overtime and waste. Marketing analyst Jason Pillay is asked to prepare a customer review for the executive team.`,
              question: "What should Jason do first?",
              options: [
                { text: "Side with sales, because revenue matters most.", quality: "poor", feedback: `Revenue alone does not show whether the customer is profitable once overtime, waste and special handling are included. Jason would be presenting half the picture.` },
                { text: "Gather the value, effort and economics views: revenue and growth from Naledi, the cost of changes from Ravi, and profitability and payment history from finance.", quality: "best", feedback: `All three lenses together give the executive team a real basis for decision. The answer may be to keep the customer but renegotiate change lead times or charge for rush orders.` },
                { text: "Present both opinions side by side and let the executives decide.", quality: "ok", feedback: `Fair to both sides, but it leaves the hard work undone. Opinions without numbers tend to be settled by whoever is more senior or persuasive.` },
                { text: "Recommend dropping the customer to protect production efficiency.", quality: "poor", feedback: `Far too early. Losing a large retailer could leave fixed costs uncovered and hurt the whole plant's economics.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-three-lenses",
              prompt: "Think of one important customer, product or service in your organisation. What do you know through each of the three lenses, and which lens is weakest for you?",
            },
            {
              type: "takeaways",
              items: [
                "Sales shows you customers and competitors; operations shows you what delivery really takes.",
                "Hold the value, effort and economics lenses before forming a view on a customer.",
                "Ask concrete questions about lost deals, bottlenecks and recurring problems.",
                "Go and see the work. Observation builds understanding and goodwill.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cc-m2-q1",
          prompt: "Which question is likely to produce the most useful answer from a sales colleague?",
          options: [
            "Are sales going well?",
            "Why are we always missing targets?",
            "Why did we lose the last deal we really wanted, and what did the customer choose instead?",
            "Can you send me the sales report?",
          ],
          correctIndex: 2,
          explanation: "It is open, specific and invites a story about customers and competitors. The others are closed, defensive or simply request data without insight.",
        },
        {
          id: "cc-m2-q2",
          prompt: "On the Question Ladder, 'Roughly how big is that effect? Thousands or millions?' is an example of which rung?",
          options: ["Quantify", "Orient", "Connect", "So what"],
          correctIndex: 0,
          explanation: "Quantifying gives scale, which tells you whether an issue deserves attention. Many conversations stay qualitative and never reveal whether a problem is trivial or critical.",
        },
        {
          id: "cc-m2-q3",
          prompt: "A finance colleague says they cannot share a specific customer's margin. What is the best follow-up?",
          options: [
            "Ask someone else in finance who may be less strict",
            "Drop the subject entirely",
            "Explain that you need it for your work and insist",
            "Ask about direction and drivers instead, such as whether the margin is improving and what affects it",
          ],
          correctIndex: 3,
          explanation: "Respecting confidentiality protects trust. You can usually learn what you need about trends and drivers without the exact figure.",
        },
        {
          id: "cc-m2-q4",
          prompt: "Sales calls a customer 'vital' and operations calls them 'a nightmare'. What does the three-lens approach suggest?",
          options: [
            "Sales is right because it owns the relationship",
            "Combine value, effort and economics views to judge the customer's real contribution",
            "Operations is right because it bears the cost",
            "The executive team should decide based on seniority",
          ],
          correctIndex: 1,
          explanation: "Both views are partial. Only when revenue, cost-to-serve and profitability are combined can you see whether to keep, reprice or reshape the relationship.",
        },
      ],
    },
    // MODULE 3
    {
      id: "reading-the-signals",
      title: "Reading the Signals",
      summary: "Annual reports, results presentations and market news tell you what leaders are worried about and proud of. This module teaches you to extract the essentials quickly and to watch the signals in your own market.",
      lessons: [
        {
          id: "annual-report-in-an-hour",
          title: "Reading an annual report in an hour",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `An annual report, or integrated report as many South African companies call it, can run to 200 pages. You do not need to read it all. You need to know **where to look** and **what to look for**. Even if you work for a private company or public body, your organisation will produce something similar: a board pack, an annual plan, or a set of management accounts.

Think of the report as having two halves. The **narrative** (chair's letter, CEO review, strategy, risks) tells you what leadership wants you to believe. The **numbers** (financial statements and notes) tell you what actually happened. The insight comes from comparing the two.`,
            },
            {
              type: "framework",
              title: "The 60-minute report read",
              intro: "A practical order for reading any annual or integrated report.",
              steps: [
                { name: "Highlights page (5 min)", description: "Note revenue, profit, cash and any headline metrics, and whether each went up or down. Note which numbers leaders chose to highlight." },
                { name: "CEO or chair's review (10 min)", description: "Underline the three or four themes that recur. Note the words used to describe challenges: 'headwinds', 'difficult trading', 'one-off'." },
                { name: "Strategy and business model (10 min)", description: "Find how the company says it creates value and what its priorities are. Compare with your own Money Map." },
                { name: "Principal risks (10 min)", description: "Read the top five risks. They tell you what keeps the board awake: currency, load-shedding, regulation, cyber, key customers." },
                { name: "Segment results (15 min)", description: "Find the breakdown by division, region or product. Which part grows, which shrinks, which earns the margin?" },
                { name: "Cash flow statement (10 min)", description: "Compare cash from operations with profit. If profit is rising but operating cash is falling, ask why." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Read what is not said",
              md: `If last year's report trumpeted a new product and this year's does not mention it, that silence is a signal. Compare two years side by side; changes in emphasis often tell you more than the words themselves.`,
            },
            {
              type: "table",
              caption: "Common phrases and what to ask",
              headers: ["Phrase in the report", "Question to ask"],
              rows: [
                ["'Normalised' or 'adjusted' earnings", "What was excluded, and is it really a one-off?"],
                ["'Challenging trading environment'", "Did competitors do better or worse in the same environment?"],
                ["'Investing for growth'", "Where is the money going and when should it pay back?"],
                ["'Continued focus on cost discipline'", "Which costs, and is headcount part of it?"],
              ],
            },
            {
              type: "scenario",
              title: "Profit up, cash down",
              situation: `Kabelo Sithole works in marketing at Highveld Appliances, a listed retailer. Reading the integrated report, he sees headline earnings up 12%, which the CEO celebrates. But cash generated from operations fell by a third, and inventory on the balance sheet rose sharply. Kabelo's team is about to launch a big promotion for a new range of air fryers.`,
              question: "What is the most useful conclusion for Kabelo to draw?",
              options: [
                { text: "The results are strong, so the business can afford a generous promotion.", quality: "poor", feedback: `This ignores the cash signal. Rising stock and falling cash suggest goods are not selling as fast as bought, which changes the priorities for marketing.` },
                { text: "Cash flow is a finance issue and does not affect marketing.", quality: "poor", feedback: `Marketing directly affects how fast stock sells. Missing this connection is exactly the gap commercial curiosity closes.` },
                { text: "The rising inventory may mean slow-moving stock is tying up cash. He should ask whether the promotion could also help clear older stock, and check priorities with his manager and merchandise colleagues.", quality: "best", feedback: `Kabelo links the numbers to his own work and asks a constructive question rather than drawing firm conclusions. Clearing aged stock may be a higher priority than pushing a new range.` },
                { text: "The company is probably in serious trouble and he should start looking for another job.", quality: "ok", feedback: `Noticing the warning sign is good, but jumping to a dramatic conclusion is premature. Inventory build-ups are often deliberate (for example, before a peak season) and need context.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-report-read",
              prompt: "Find your organisation's most recent annual report, integrated report or management summary. What are the top three risks listed, and how does each one touch your team?",
            },
            {
              type: "takeaways",
              items: [
                "Read the narrative and the numbers, then compare the two.",
                "Highlights, leadership review, strategy, risks, segments and cash flow cover most of what matters.",
                "Adjusted earnings, phrases like 'challenging environment' and changes in emphasis deserve questions.",
                "Profit rising while cash falls is a signal worth understanding.",
              ],
            },
          ],
        },
        {
          id: "listening-to-results",
          title: "Listening to a results presentation or earnings call",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Listed companies present their results to investors and analysts, usually twice a year in South Africa and quarterly in markets like the United States. The recording and slides are normally free on the company's investor relations page. Even if your own employer is not listed, listening to the results of a competitor, customer or supplier is one of the best free business educations available.

The presentation part is scripted. The real value is in the **question-and-answer session**, where analysts probe what management would rather not dwell on.`,
            },
            {
              type: "framework",
              title: "Listen for the four Ps",
              steps: [
                { name: "Priorities", description: "What does management say it is focusing on next? These shape budgets and projects throughout the organisation." },
                { name: "Pressures", description: "What costs, competitors or conditions are squeezing results? Listen for currency, input costs, interest rates, energy and demand." },
                { name: "Proof points", description: "What evidence does management offer that the strategy is working: customer numbers, margin trends, market share?" },
                { name: "Pushback", description: "Which analyst questions get vague or defensive answers? That is often where the uncertainty lies." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Turning a call into a team conversation",
              md: `Fatima Ebrahim, a procurement lead at a food manufacturer, listens to a major customer's results call and hears the CEO say they are "consolidating suppliers to reduce complexity". She shares a three-line summary with her sales and supply chain colleagues and suggests they prepare for a supplier review. Two months later the review happens, and her company is ready.`,
            },
            {
              type: "text",
              md: `A practical way to start: pick one company that matters to your work and listen to just the first 20 minutes of the presentation plus the Q&A. Keep a single page with the four Ps as headings and jot down one or two points under each. Then write one sentence starting "For us, this means..."

Watch the language as well as the content. Words like "disciplined", "selective" or "rationalise" usually signal cost cutting or exiting some customers. "Investing ahead of demand" means costs will rise before revenue does. "Normalising" conditions can mean a tailwind from last year has gone. None of these phrases is sinister on its own, but each is a prompt for a question about how it might affect you as a customer, supplier, competitor or employee.`,
            },
            {
              type: "scenario",
              title: "The vague answer",
              situation: `Daniel Mensah, a product manager at a software firm in Nairobi, listens to the results call of his company's largest partner. An analyst asks about rising customer churn in their small-business segment. The CFO answers: "We're comfortable with the trends and have initiatives in place." Daniel's product integrates heavily with that segment.`,
              question: "What should Daniel take away?",
              options: [
                { text: "The CFO is comfortable, so there is nothing to worry about.", quality: "poor", feedback: `A vague answer to a specific question is a signal in itself. Taking it at face value misses the point of listening to the Q&A.` },
                { text: "Flag it as a possible risk: ask his account team what they are seeing in the partner's small-business customers and whether usage of the integration is changing.", quality: "best", feedback: `He treats the signal as a prompt to investigate with his own data and colleagues, without overreacting. Early warning lets his company adapt before revenue is hit.` },
                { text: "Contact the partner's CFO directly to ask for more detail.", quality: "poor", feedback: `Inappropriate and unlikely to work. Listed companies must share price-sensitive information equally with all investors, and a product manager is not the right channel.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-four-ps",
              prompt: "Choose one listed customer, supplier or competitor that matters to your work. Listen to their latest results presentation and note one point for each of the four Ps. What does it mean for your team?",
            },
            {
              type: "takeaways",
              items: [
                "Results presentations of your company, customers, suppliers and competitors are free business education.",
                "The Q&A often reveals more than the scripted presentation.",
                "Listen for priorities, pressures, proof points and pushback.",
                "Turn what you hear into a short note and a question for your own colleagues.",
              ],
            },
          ],
        },
        {
          id: "watching-your-market",
          title: "Watching your market",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Annual reports are backward-looking. To stay ahead, you also need a light, regular habit of watching your market: customers, competitors, suppliers, regulation and the wider economy. The goal is not to become an economist. It is to notice the handful of signals that will affect your team before they show up as a surprise in a meeting.

Start by asking: **what are the three or four external factors that most affect our results?** For a retailer it might be consumer spending, interest rates and electricity supply. For a bank, credit defaults and regulation. For a mining supplier, commodity prices and the exchange rate.`,
            },
            {
              type: "text",
              md: `Two cautions. First, beware of **confirmation bias**: we notice signals that support what we already believe and skip past those that challenge it. Deliberately look for one piece of evidence each month that contradicts your team's assumptions. Second, separate **noise from trend**. One angry customer review is noise; the same complaint appearing in ten reviews over six weeks is a trend. A simple tally in your log helps you tell the difference.

Your own organisation is also a source. Complaints logs, sales call notes, returns data and help-desk tickets are full of market signals that rarely reach decision-makers in a usable form. Someone who regularly turns them into a short, clear summary quickly becomes valuable.`,
            },
            {
              type: "table",
              caption: "A simple signal radar",
              headers: ["Signal area", "Example sources", "Question to ask yourself"],
              rows: [
                ["Customers", "Complaints, reviews, sales notes, surveys", "What are customers asking for or complaining about more than before?"],
                ["Competitors", "Websites, adverts, job postings, results", "What is a competitor investing in or hiring for?"],
                ["Suppliers", "Price notices, lead times, procurement", "Are costs or lead times moving?"],
                ["Regulation", "Industry bodies, legal updates", "What new rule could change how we work or sell?"],
                ["Economy", "Reserve Bank statements, inflation and fuel price news", "How might interest rates or prices change customer behaviour?"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Fifteen minutes a week",
              md: `Block a recurring 15-minute slot. Scan two or three sources, note anything relevant in a simple log with the date and "so what for us", and share one item a fortnight with your team. Consistency beats intensity.`,
            },
            {
              type: "scenario",
              title: "The competitor's job adverts",
              situation: `Busisiwe Khumalo works in business development for a regional courier in KwaZulu-Natal. She notices that a national competitor has posted twelve job adverts in the last month for drivers and depot staff in Pietermaritzburg and Richards Bay, two towns where her company is currently the strongest player.`,
              question: "What should she do with this signal?",
              options: [
                { text: "Ignore it. Job adverts are not reliable information.", quality: "poor", feedback: `Hiring patterns are one of the clearest public signals of where a competitor is investing. Ignoring them throws away early warning.` },
                { text: "Note it, check for other signs such as new depot leases or local advertising, and share a short summary with her manager along with which key customers might be targeted.", quality: "best", feedback: `She treats it as a hypothesis, looks for corroborating evidence, and links it to commercial impact. This is exactly the kind of insight managers value.` },
                { text: "Immediately propose price cuts in both towns to protect market share.", quality: "ok", feedback: `Shows commercial awareness, but jumping to price cuts before confirming the threat could cost margin unnecessarily. Strengthening key relationships may be a better first response.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-signal-radar",
              prompt: "List the three or four external factors that most affect your organisation's results. For each, name one source you could check regularly.",
            },
            {
              type: "takeaways",
              items: [
                "Identify the few external factors that most affect your results.",
                "Watch customers, competitors, suppliers, regulation and the economy.",
                "Treat signals as hypotheses to check, not conclusions.",
                "A short weekly habit and a simple log beat occasional deep dives.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cc-m3-q1",
          prompt: "In an annual report, which section most directly tells you what the board is worried about?",
          options: ["The highlights page", "The chair's letter", "The share register", "The principal risks section"],
          correctIndex: 3,
          explanation: "The principal risks section is where the board sets out the threats it considers most serious. Highlights and letters tend to emphasise the positives.",
        },
        {
          id: "cc-m3-q2",
          prompt: "Profit rose 15% but cash from operations fell sharply. Which is the best first question?",
          options: [
            "Which accounting rule caused the profit figure?",
            "Is cash tied up in growing stock or slower-paying customers?",
            "Why did the share price not rise more?",
            "Should dividends be cut?",
          ],
          correctIndex: 1,
          explanation: "The most common reasons for profit and cash diverging are rising inventory and debtors. Understanding which one helps you see what the business needs from teams like yours.",
        },
        {
          id: "cc-m3-q3",
          prompt: "During a results call, where are you most likely to learn about management's real uncertainties?",
          options: [
            "The opening slides",
            "The press release headline",
            "The analyst question-and-answer session",
            "The company's logo and tagline",
          ],
          correctIndex: 2,
          explanation: "Analysts ask probing questions, and vague or defensive answers often reveal where management is least certain.",
        },
        {
          id: "cc-m3-q4",
          prompt: "A competitor is advertising many jobs in your strongest region. What is the best way to treat this signal?",
          options: [
            "As a hypothesis to check with other evidence and link to commercial impact",
            "As proof of an imminent price war",
            "As irrelevant because job adverts are routine",
            "As a reason to cut prices immediately",
          ],
          correctIndex: 0,
          explanation: "Signals are useful when treated as hypotheses. Corroborate them, then think about which customers or results are at risk before deciding how to respond.",
        },
      ],
    },
    // MODULE 4
    {
      id: "curiosity-into-contribution",
      title: "Turning Curiosity into Contribution",
      summary: "Curiosity only pays when it changes what you do. This module helps you build a sustainable learning habit and turn what you learn into insights and proposals that leaders take seriously.",
      lessons: [
        {
          id: "building-the-habit",
          title: "Building a curiosity habit",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Everyone intends to learn more about the business. Few do, because urgent work always wins. Curiosity has to be **designed into your week**, the same way exercise has to be scheduled to happen.

The good news is that it does not take much. People who build strong commercial understanding usually rely on three simple routines: regular learning conversations with colleagues outside their team, a light habit of reading signals, and a place to capture what they learn so it accumulates instead of evaporating.`,
            },
            {
              type: "framework",
              title: "The 3C curiosity routine",
              steps: [
                { name: "Conversations", description: "One 30-minute learning conversation a fortnight with someone outside your team: finance, sales, operations, a customer-facing role. Prepare two questions in advance." },
                { name: "Coverage", description: "Fifteen minutes a week scanning your signal radar: results, industry news, customer feedback, competitor activity." },
                { name: "Capture", description: "A single running document or notebook: date, what you learned, so what for us, open questions. Review it monthly to spot patterns." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Make it easy to say yes",
              md: `When asking for a learning conversation, be specific and brief: "I'm trying to understand how pricing decisions are made. Could I buy you a coffee for 30 minutes next week? I have two specific questions." People rarely refuse a clear, time-boxed request.`,
            },
            {
              type: "text",
              md: `Curiosity also needs the right **attitude to not knowing**. Many professionals, especially those with technical expertise, worry that asking basic questions will undermine their credibility. In practice, the most respected people in organisations ask basic questions all the time. They just ask them well, and they follow up.

A useful phrase is: "Help me understand..." It signals genuine interest, takes the pressure off the other person, and gives you permission to ask follow-ups.`,
            },
            {
              type: "scenario",
              title: "The busy engineer",
              situation: `Nomvula Dlamini is a senior software engineer at a fintech in Johannesburg. Her manager suggests she builds more commercial understanding before she applies for a team lead role. Nomvula is already working long hours on a major release and feels she has no time.`,
              question: "Which plan is most likely to work?",
              options: [
                { text: "Wait until after the release, then take a short online finance course.", quality: "ok", feedback: `A course can help, but postponing means the habit never starts, and generic finance knowledge is less useful than understanding her own company's economics.` },
                { text: "Book one 30-minute conversation every two weeks, starting with the product manager and a finance analyst, keep a simple capture log, and read the company's monthly management update.", quality: "best", feedback: `Small, specific and sustainable. It fits around her workload and builds knowledge that is directly relevant to her company and the role she wants.` },
                { text: "Read business books in the evenings to catch up quickly.", quality: "ok", feedback: `Books build general understanding, but without conversations and real company context, the learning stays abstract. It also adds to an already long day.` },
                { text: "Tell her manager that she will learn on the job once she is promoted.", quality: "poor", feedback: `This misses the point of her manager's feedback. Commercial understanding is part of what earns the promotion.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-habit-plan",
              prompt: "Name the first three people you will ask for a learning conversation, the question you most want to ask each, and when you will send the requests.",
            },
            {
              type: "takeaways",
              items: [
                "Curiosity must be scheduled or urgent work will crowd it out.",
                "The 3C routine: conversations, coverage and capture.",
                "Make requests specific and time-boxed so they are easy to accept.",
                "'Help me understand...' signals interest and invites follow-up.",
              ],
            },
          ],
        },
        {
          id: "from-insight-to-action",
          title: "From insight to action",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The final step is where curiosity becomes contribution. You have noticed something: a cost that seems out of line, a customer trend, a process that wastes time. How do you share it in a way that gets taken seriously, without sounding like you are criticising others or overstepping your role?

The difference between an insight that changes something and an observation that is politely ignored is usually **framing**. Leaders are busy and get many ideas. They respond to ideas that are clearly linked to something they already care about, sized so they know whether it matters, and accompanied by a sensible next step.`,
            },
            {
              type: "framework",
              title: "The OSIN insight note",
              intro: "Use this four-part structure for a short email, a slide or a two-minute verbal update.",
              steps: [
                { name: "Observation", description: "What did you notice, stated factually? 'Over the last three months, returns on our premium range have doubled to 8%.'" },
                { name: "Significance", description: "Why does it matter, in commercial terms? 'At current volumes that is about R150,000 a month in refunds and handling.'" },
                { name: "Interpretation", description: "What might explain it, clearly labelled as a hypothesis? 'Customer reviews mention sizing; the new supplier may cut smaller.'" },
                { name: "Next step", description: "A proportionate suggestion. 'Could we pull 20 returned items to check sizing against the old supplier? I can do it this week.'" },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Avoid the 'gotcha'",
              md: `If your insight touches another team's area, speak to them first. Presenting someone else's problem in a senior meeting without warning turns an insight into an ambush, and you lose an ally. A quick "I noticed this, am I reading it right?" often improves the insight too.`,
            },
            {
              type: "text",
              md: `Proportion matters. Not every observation deserves a proposal. A useful rule of thumb: **the bigger the claimed impact, the more evidence you need and the more people you should involve before going wide**. A R5,000 process fix can go straight to your manager. A suggestion that a key product line is unprofitable needs finance's input before it goes anywhere.

Finally, close the loop. If your idea is adopted, share the result. If it is not, ask what you missed. Either way you learn, and you build a reputation as someone whose curiosity produces value.`,
            },
            {
              type: "scenario",
              title: "The subscription that nobody uses",
              situation: `Liam O'Connor, a project coordinator at an engineering consultancy in Cape Town, notices while booking licences that the firm pays for 120 seats of a design software package at about R1,900 per seat per month. From the admin console, only 64 users have logged in during the past 90 days. The contract is managed by the IT department and renews in four months.`,
              question: "How should Liam raise this?",
              options: [
                { text: "Mention it in the monthly all-staff meeting as an example of waste.", quality: "poor", feedback: `Publicly exposing another team's oversight creates defensiveness and embarrassment. The insight may well be ignored out of resentment.` },
                { text: "Send a short note to the IT manager: the usage figures, the potential saving of about R100,000 a month, a caveat that some users may need occasional access, and an offer to help check with project leads before renewal.", quality: "best", feedback: `Factual, sized, respectful of IT's ownership and timed before renewal. The caveat shows good judgement, and the offer to help makes it easy to act on.` },
                { text: "Do nothing. Licences are IT's responsibility.", quality: "poor", feedback: `Staying in your lane is sometimes wise, but here a quiet, respectful note could save more than R1 million a year. Commercially curious people notice and share.` },
                { text: "Email the finance director directly, since it is a cost issue.", quality: "ok", feedback: `The saving is real and finance would care, but bypassing IT risks damaging the relationship and acting on incomplete information. Talk to the owner first.` },
              ],
            },
            {
              type: "reflection",
              key: "cc-insight-note",
              prompt: "Write an OSIN note about one thing you have noticed at work recently. Who is the right first person to share it with?",
            },
            {
              type: "takeaways",
              items: [
                "Framing decides whether an insight changes anything.",
                "Use OSIN: observation, significance, interpretation, next step.",
                "Talk to the owning team first; avoid public 'gotchas'.",
                "Match evidence and involvement to the size of the claim, and close the loop afterwards.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cc-m4-q1",
          prompt: "Which routine best reflects the 3C curiosity habit?",
          options: [
            "A fortnightly learning conversation, a weekly signal scan and a running capture log",
            "An annual training course and a performance review discussion",
            "Reading the annual report once a year",
            "Attending every meeting you are invited to",
          ],
          correctIndex: 0,
          explanation: "Conversations, coverage and capture are small, regular habits that build understanding over time. One-off events rarely change how you think.",
        },
        {
          id: "cc-m4-q2",
          prompt: "In an OSIN note, what is the purpose of the 'Significance' step?",
          options: [
            "To explain who is to blame",
            "To list all possible causes",
            "To show why it matters in commercial terms, ideally sized in rand or customers",
            "To describe the background of the project",
          ],
          correctIndex: 2,
          explanation: "Sizing tells busy leaders whether an issue deserves attention. Without it, even good observations get lost.",
        },
        {
          id: "cc-m4-q3",
          prompt: "You notice a possible problem in another team's area. What should you usually do first?",
          options: [
            "Raise it with their senior manager",
            "Speak to the team directly and check whether you are reading it correctly",
            "Present it at the next leadership meeting",
            "Keep quiet to avoid conflict",
          ],
          correctIndex: 1,
          explanation: "Going to the owner first respects their accountability, often improves the insight, and turns a potential conflict into collaboration.",
        },
        {
          id: "cc-m4-q4",
          prompt: "Which principle should guide how widely you share a commercial insight?",
          options: [
            "Share everything widely to show initiative",
            "Only share insights that have been approved by your manager",
            "Share only if you are certain",
            "The bigger the claimed impact, the more evidence and involvement you need before going wide",
          ],
          correctIndex: 3,
          explanation: "Proportionality protects your credibility. Small fixes can move quickly; big claims need evidence and input from the people who own the numbers.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "cc-final-q1",
        prompt: "Grace, a payroll officer, is told that the company is moving to fortnightly pay runs. Which question shows the most commercial curiosity?",
        options: [
          "Will I need to work extra hours?",
          "Which software will we use?",
          "What business problem is the change solving, and how will we know if it works?",
          "Who decided this?",
        ],
        correctIndex: 2,
        explanation: "Understanding the purpose and the success measure links her work to results. The others are reasonable practical questions but stay at task level.",
      },
      {
        id: "cc-final-q2",
        prompt: "A fast-growing distributor has rising profit but keeps running short of cash. What is the most likely cause?",
        options: [
          "Customers are paying more slowly than suppliers must be paid, and stock is growing",
          "Its gross margin is too high",
          "It has too few customers",
          "Its tax rate has fallen",
        ],
        correctIndex: 0,
        explanation: "Growth increases the cash tied up in debtors and stock. If the business pays out before it collects, profit and cash can move in opposite directions.",
      },
      {
        id: "cc-final-q3",
        prompt: "You have 10 minutes with your company's sales director. Which question is best?",
        options: [
          "How is the sales team structured?",
          "Are we going to hit target this year?",
          "Can you send me the latest sales dashboard?",
          "Which customer segment is hardest to win at the moment, and what would make it easier from teams like mine?",
        ],
        correctIndex: 3,
        explanation: "It is specific, focused on the director's real challenges and connects them to your own contribution. The others are either closed or could be answered by a report.",
      },
      {
        id: "cc-final-q4",
        prompt: "An integrated report highlights 'normalised earnings growth of 18%'. What should you check?",
        options: [
          "The company's logo has not changed",
          "What items were excluded to produce the 'normalised' figure and whether they are truly one-off",
          "Whether the chair signed the report",
          "The number of pages compared with last year",
        ],
        correctIndex: 1,
        explanation: "Adjusted or normalised figures exclude certain items. Sometimes that is sensible, but if 'one-off' costs recur every year, the headline flatters performance.",
      },
      {
        id: "cc-final-q5",
        prompt: "Operations says a client causes constant disruption; sales says the client is strategic. As an analyst asked to advise, what do you need most?",
        options: [
          "A decision from the most senior person involved",
          "A survey of staff opinions",
          "Revenue, cost-to-serve and profitability data combined into one picture",
          "The client's annual report",
        ],
        correctIndex: 2,
        explanation: "The value, effort and economics lenses together reveal the real contribution of the client and suggest options such as repricing or changing terms.",
      },
      {
        id: "cc-final-q6",
        prompt: "A finance manager queries your team's overspend. What response best builds the relationship?",
        options: [
          "Explain that the budget was set without consulting you",
          "Provide a one-line explanation by the deadline",
          "Ask your manager to deal with it",
          "Explain the cause, whether it will recur and what decision might be needed, and ask how finance would like it framed",
        ],
        correctIndex: 3,
        explanation: "Context, forward-looking impact and a willingness to speak finance's language turn a compliance query into a useful conversation.",
      },
      {
        id: "cc-final-q7",
        prompt: "On a supplier's results call, the CEO says they will 'prioritise higher-margin customers'. You buy low-volume, highly customised products from them. What is the best action?",
        options: [
          "Note the risk and talk to procurement about how your account looks from the supplier's side and what alternatives exist",
          "Ignore it; the comment was aimed at investors",
          "Switch suppliers immediately",
          "Ask the supplier's CEO whether your account is affected",
        ],
        correctIndex: 0,
        explanation: "The comment signals a strategic shift that could affect service or price. Preparing early with procurement is proportionate; switching immediately is premature.",
      },
      {
        id: "cc-final-q8",
        prompt: "Which version of an insight is most likely to get a busy leader's attention?",
        options: [
          "Our process is inefficient and needs to be reviewed.",
          "Approvals for orders over R50,000 take nine days on average versus two for smaller orders; this delays about R4 million of sales a month. Could we test a faster route for repeat customers?",
          "I think we should look at approvals at some point.",
          "Other companies have faster approval processes.",
        ],
        correctIndex: 1,
        explanation: "It follows the OSIN pattern: a factual observation, a sized significance and a proportionate next step.",
      },
      {
        id: "cc-final-q9",
        prompt: "A colleague in finance says a product's margin figure is confidential. What is the most effective follow-up?",
        options: [
          "Ask a friend in finance for the number informally",
          "Escalate to your manager",
          "Accept it and ask whether the margin is trending up or down and what drives it",
          "Estimate it yourself and share your estimate widely",
        ],
        correctIndex: 2,
        explanation: "You can usually learn what you need from direction and drivers. Working around confidentiality or circulating guesses damages trust.",
      },
      {
        id: "cc-final-q10",
        prompt: "Which external factor would typically deserve the most attention on a South African retailer's signal radar?",
        options: [
          "Global shipping-container colour standards",
          "Its competitors' office locations",
          "The chair's biography",
          "Consumer spending pressures, such as interest rates and fuel prices",
        ],
        correctIndex: 3,
        explanation: "Retail demand is closely tied to household disposable income, which interest rates and fuel prices directly affect.",
      },
      {
        id: "cc-final-q11",
        prompt: "You discover that a contract managed by another department appears to be costing far more than needed. What should you do first?",
        options: [
          "Share the finding with the department that owns the contract, with your data and an offer to help",
          "Report it to internal audit",
          "Raise it at the next executive meeting",
          "Leave it; it is not your responsibility",
        ],
        correctIndex: 0,
        explanation: "Going to the owner first is respectful, often reveals context you lacked, and makes it more likely the issue is fixed.",
      },
      {
        id: "cc-final-q12",
        prompt: "Which statement about learning conversations is most accurate?",
        options: [
          "They are only worthwhile with senior executives",
          "Specific, prepared, time-boxed requests with colleagues in other functions make them easy to accept and useful",
          "They should be avoided because they take people away from their work",
          "They work best without any preparation so the conversation is natural",
        ],
        correctIndex: 1,
        explanation: "Preparation and clear, brief requests respect people's time and produce richer conversations. Peers in other functions are often the most valuable sources.",
      },
    ],
  },
};

export default course;
