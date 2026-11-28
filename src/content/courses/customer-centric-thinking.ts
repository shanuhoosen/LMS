import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "customer-centric-thinking",
  description: `Almost every organisation says it puts the customer first. Far fewer actually do. Look closely and you'll find processes designed for internal convenience, products built around what the company can make rather than what customers need, and decisions made on spreadsheets that never mention the customer at all. The gap between the slogan and the reality is where customers leave, quietly, for competitors who make their lives easier.

**Customer-centric Thinking** teaches you to see your work through your customers' eyes and to make better business decisions as a result. You'll start with the economics: why keeping a customer is usually worth far more than winning a new one, and how to estimate customer lifetime value. Then you'll learn practical tools for understanding what customers really need, including jobs-to-be-done thinking, better customer conversations, segmentation and customer journey mapping. Finally, you'll learn to measure customer health with NPS, satisfaction, effort and churn, and to weigh customer needs against commercial realities when the two pull in different directions.

This course is for everyone, not just people in sales or service. Whether you work in finance, operations, IT or HR, your decisions shape what customers experience, and many of you also serve internal customers every day. Through realistic scenarios from banks, retailers, software firms, clinics and logistics companies, you'll practise the judgement that turns "customer first" from a poster on the wall into a way of working.`,
  outcomes: [
    "Calculate customer lifetime value and explain why retention drives profitability",
    "Recognise inside-out thinking and reframe decisions from the customer's point of view",
    "Use jobs-to-be-done thinking and better questioning to uncover what customers really need",
    "Map a customer journey, identify pain points and prioritise the moments that matter most",
    "Interpret NPS, satisfaction, effort and churn data and turn it into action",
    "Make balanced decisions that serve customers while protecting the business's commercial health",
  ],
  audience: [
    "Professionals in any function whose decisions affect customers, directly or indirectly",
    "Front-line staff and team leaders in sales, service and operations",
    "Support-function staff (finance, IT, HR, procurement) who serve internal customers",
    "New managers who want a practical foundation in customer-focused decision-making",
  ],
  modules: [
    // ───────────────────────── MODULE 1 ─────────────────────────
    {
      id: "why-customers-matter",
      title: "Why Customers Matter Commercially",
      summary:
        "Customer focus isn't just good manners; it's good economics. This module explains customer lifetime value, the cost of churn and the trap of inside-out thinking that leads organisations to design around themselves rather than their customers.",
      lessons: [
        {
          id: "the-economics-of-customers",
          title: "The economics of customers",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Every business depends on customers choosing to buy, and then choosing to buy again. That second choice is where much of the value lies. A customer who stays for five years is worth far more than one who buys once and leaves, yet many organisations focus most of their energy on winning new customers and much less on keeping the ones they have.

To think commercially about customers, you need one core idea: **customer lifetime value (CLV)**. It is an estimate of the total profit a customer will generate over their entire relationship with you. A simple version is:

**CLV = average revenue per period × gross margin % × expected number of periods the customer stays**`,
            },
            {
              type: "text",
              md: `### Worked example: a gym membership

FitZone runs 12 gyms in Gauteng. The average member pays **R550 a month**, and after the direct costs of serving them (staff, equipment wear, utilities per member), the gross margin is about **60%**. Each month, about **4%** of members cancel.

- Monthly gross profit per member: R550 × 60% = **R330**
- Expected lifetime: if 4% leave each month, the average member stays about 1 ÷ 0.04 = **25 months**
- CLV: R330 × 25 = **R8,250**

Now suppose FitZone improves its onboarding so that monthly churn drops from 4% to 3%. Average lifetime becomes 1 ÷ 0.03 ≈ **33.3 months**, and CLV rises to R330 × 33.3 ≈ **R11,000**. A one-point change in churn adds about R2,750 of profit per member. Across 15,000 members, that is worth roughly **R41 million** in lifetime profit.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Acquisition versus retention",
              md: `If it costs FitZone R1,800 in marketing and sales commission to win a new member, that cost is only recovered after nearly six months of membership (R1,800 ÷ R330). Members who leave in the first few months are loss-making. This is why the early experience, the first 90 days, often matters more to profitability than any advertising campaign.`,
            },
            {
              type: "table",
              caption: "How churn affects lifetime value (R330 monthly gross profit)",
              headers: ["Monthly churn", "Average lifetime", "CLV", "Change versus 4%"],
              rows: [
                ["6%", "about 17 months", "R5,500", "−R2,750"],
                ["5%", "20 months", "R6,600", "−R1,650"],
                ["4%", "25 months", "R8,250", "-"],
                ["3%", "about 33 months", "R11,000", "+R2,750"],
                ["2%", "50 months", "R16,500", "+R8,250"],
              ],
            },
            {
              type: "text",
              md: `Notice that the relationship isn't linear. Each improvement in churn is worth more than the last. Moving from 3% to 2% adds more value than moving from 4% to 3%. That is why the most customer-focused businesses obsess about small improvements in retention.

Customers who stay also tend to buy more over time, cost less to serve (they know how things work) and refer others. Customers who leave unhappy often tell others about it. The commercial case for customer focus is not about being nice; it's about the long-term health of revenue.`,
            },
            {
              type: "scenario",
              title: "Where to invest R500,000",
              situation: `You work in the commercial team at LinkFibre, a home internet provider in the Western Cape with 20,000 subscribers paying an average of R700 a month at a 50% gross margin. Monthly churn is 2.5%. The marketing team proposes spending R500,000 on a campaign expected to bring in 300 new subscribers. The customer service team proposes spending the same amount on faster fault repair, which they estimate would cut churn to 2.2%.`,
              question: "Which proposal looks stronger on the numbers?",
              options: [
                {
                  text: "The marketing campaign, because growth comes from new customers.",
                  feedback: `New customers matter, but compare the value. Each subscriber's CLV at 2.5% churn is R350 × 40 months = R14,000, so 300 new subscribers add about R4.2 million of lifetime profit (before acquisition costs). The repair proposal affects all 20,000 subscribers, and its value is much larger, as the best option shows.`,
                  quality: "ok",
                },
                {
                  text: "The faster repair proposal, because a small churn reduction across 20,000 subscribers is worth far more than 300 new ones.",
                  feedback: `Correct. At 2.2% churn, average lifetime rises from 40 to about 45.5 months (1 ÷ 0.022), adding roughly 5.5 months × R350 ≈ R1,900 of profit per subscriber. Across 20,000 subscribers, that's about R38 million in lifetime profit, compared with about R4.2 million from 300 new subscribers. The estimate needs testing, but retention wins clearly on these numbers.`,
                  quality: "best",
                },
                {
                  text: "Neither; the company should save the money until it knows more.",
                  feedback: `Testing the estimates is wise, but doing nothing has a cost too. Every month, 2.5% of subscribers (500 households) leave. A small pilot of the repair improvement in one area would be a better way to learn than holding back entirely.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "cct-clv-estimate",
              prompt: "Estimate the lifetime value of a typical customer for your organisation or team. What do they spend, what is the rough margin and how long do they stay? What would a small improvement in retention be worth?",
            },
            {
              type: "takeaways",
              items: [
                "Customer lifetime value = revenue per period × gross margin × expected lifetime.",
                "Expected lifetime is roughly 1 ÷ churn rate per period.",
                "Small improvements in churn produce large increases in lifetime value, and each improvement is worth more than the last.",
                "Customers who leave early may never repay the cost of acquiring them, so the early experience is critical.",
              ],
            },
          ],
        },
        {
          id: "inside-out-versus-outside-in",
          title: "Inside-out versus outside-in thinking",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most organisations don't set out to ignore their customers. They drift there. Over time, processes are designed around internal departments, systems and policies, and decisions are judged by how they affect the business, not how they affect the people it serves. This is **inside-out thinking**.

**Outside-in thinking** reverses the view. It starts with the customer's situation, needs and experience, and works backwards to what the organisation should do. The two perspectives often lead to strikingly different decisions.`,
            },
            {
              type: "table",
              caption: "Inside-out versus outside-in",
              headers: ["Situation", "Inside-out view", "Outside-in view"],
              rows: [
                ["Opening hours", "\"Our staff work 8 to 4.\"", "\"Our customers are at work 8 to 4; when can they actually reach us?\""],
                ["Application form", "\"We need this information for our systems.\"", "\"What is the minimum we need to ask, and what can we already find?\""],
                ["Product range", "\"What can our factory produce efficiently?\"", "\"What problems are customers trying to solve?\""],
                ["Complaints", "\"How do we reduce the number of complaints logged?\"", "\"How do we reduce the number of problems customers experience?\""],
                ["Department metrics", "\"Did our team hit its target?\"", "\"Did the customer get what they needed, end to end?\""],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The four-department account opening",
              md: `A mid-sized bank required small-business customers to visit a branch to open an account, then submit documents to a separate compliance team, wait for a credit check from another department and finally collect a card from the branch again. Each department met its own turnaround target of three days. But the customer experienced a process of more than two weeks with four separate contacts. Applications were abandoned at a rate of 35%. Nobody owned the end-to-end experience, so nobody saw the problem.`,
            },
            {
              type: "text",
              md: `### Signs of inside-out thinking

Listen for these phrases in meetings. They are not always wrong, but they are signals to stop and look from the customer's side:

- "That's how the system works."
- "That's not our department."
- "Customers need to understand that..."
- "Our policy is..."
- "We hit our target."

### Simple outside-in habits

- **Walk the journey yourself**: phone your own call centre, apply for your own product, try to cancel your own subscription.
- **Bring the customer into the room**: start meetings with a real customer story, complaint or quote.
- **Ask "what would the customer say?"** before finalising any decision that affects them.
- **Measure end to end**: track the full customer experience, not just each department's piece.`,
            },
            {
              type: "scenario",
              title: "The new payment policy",
              situation: `You're in the finance team at Zenith Medical Clinics, a group of six private clinics in KwaZulu-Natal. To reduce bad debt, your manager proposes that all patients pay a R500 deposit before any consultation, including those with medical aid. Bad debt is currently about R180,000 a month, mostly from a small group of patients without medical aid. The clinics see about 9,000 patients a month, 80% of whom have medical aid.`,
              question: "What's the best contribution you can make to the decision?",
              options: [
                {
                  text: "Support the proposal; it will reduce bad debt and finance's job is to protect cash.",
                  feedback: `This is inside-out thinking. A R500 deposit for all 9,000 patients would inconvenience the 80% with medical aid, who rarely cause bad debt, and may push some of them to competitors. Losing even a small share of insured patients could cost more than the bad debt you are trying to reduce.`,
                  quality: "poor",
                },
                {
                  text: "Suggest analysing where the bad debt actually comes from and proposing a targeted policy, such as deposits only for patients without medical aid or with previous unpaid accounts.",
                  feedback: `Best answer. You keep finance's goal of reducing bad debt but look at it from the patient's side. A targeted approach addresses the actual source of the problem without penalising the majority of patients, who generate most of the revenue.`,
                  quality: "best",
                },
                {
                  text: "Oppose the proposal on the grounds that it's bad for patients.",
                  feedback: `You're right to think about patients, but opposing the idea without an alternative ignores a real R180,000-a-month problem. Customer-centric thinking isn't about ignoring commercial issues; it's about solving them in ways that work for customers too.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Inside-out thinking designs around the organisation's departments, systems and policies; outside-in starts from the customer.",
                "Each department can hit its targets while the customer's end-to-end experience is poor.",
                "Listen for phrases like 'that's how the system works' as signals to check the customer's view.",
                "Customer-centric thinking solves business problems in ways that work for customers, rather than ignoring the business problem.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cct-m1-q1",
          prompt: "A customer spends R400 a month at a 50% gross margin. Monthly churn is 5%. What is the approximate customer lifetime value?",
          options: ["R2,000", "R8,000", "R4,000", "R10,000"],
          correctIndex: 2,
          explanation: "Monthly gross profit = R400 × 50% = R200. Expected lifetime = 1 ÷ 0.05 = 20 months. CLV = R200 × 20 = R4,000.",
        },
        {
          id: "cct-m1-q2",
          prompt: "It costs R1,200 to acquire a customer who generates R150 of gross profit a month. How long must the customer stay before the acquisition cost is recovered?",
          options: ["4 months", "6 months", "12 months", "8 months"],
          correctIndex: 3,
          explanation: "R1,200 ÷ R150 = 8 months. Customers who leave before then are loss-making, which is why the early experience matters so much.",
        },
        {
          id: "cct-m1-q3",
          prompt: "Which statement best reflects outside-in thinking?",
          options: [
            "\"How can we reduce the number of complaints our team logs?\"",
            "\"What would make it easier for customers to get their problem solved first time?\"",
            "\"Our system requires this field, so customers must complete it.\"",
            "\"Our department hit all its turnaround targets this month.\"",
          ],
          correctIndex: 1,
          explanation: "Outside-in thinking starts from the customer's experience. The other statements focus on internal metrics, systems or department performance.",
        },
        {
          id: "cct-m1-q4",
          prompt: "Three departments each meet their three-day turnaround target for a loan application, but customers wait more than two weeks overall. What does this most likely indicate?",
          options: [
            "Nobody owns or measures the end-to-end customer experience, so handoffs and waiting time between departments are invisible",
            "The targets are too strict",
            "Customers are submitting incomplete applications",
            "The departments are under-staffed",
          ],
          correctIndex: 0,
          explanation: "Department-level metrics can all be green while the customer's experience is poor. Handoffs, queues between teams and repeated requests only show up when you measure end to end.",
        },
      ],
    },
    // ───────────────────────── MODULE 2 ─────────────────────────
    {
      id: "understanding-customer-needs",
      title: "Understanding What Customers Need",
      summary:
        "Customers often can't tell you directly what they need. This module introduces jobs-to-be-done thinking, shows you how to have conversations that reveal real needs, and explains why different customer segments need different things.",
      lessons: [
        {
          id: "jobs-to-be-done",
          title: "Jobs to be done",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Customers don't buy products for their own sake. They buy them to get something done in their lives or businesses. **Jobs-to-be-done** thinking asks: what progress is the customer trying to make, in what situation, and what are they "hiring" your product or service to do?

A small-business owner doesn't want accounting software. She wants to know whether she can afford to pay her staff at the end of the month, to submit her VAT return without stress and to spend her evenings with her family instead of on spreadsheets. The software is just one way of getting those jobs done. A part-time bookkeeper, a spreadsheet or her brother-in-law are competing ways of doing the same job.`,
            },
            {
              type: "framework",
              title: "Three dimensions of a job",
              intro: "Every customer job has more than one dimension. Products that only address the first often lose to those that address all three.",
              steps: [
                { name: "Functional", description: "The practical task: 'Get my delivery to the customer by tomorrow.' 'Pay my suppliers on time.' This is what most product teams focus on." },
                { name: "Emotional", description: "How the customer wants to feel, or avoid feeling: 'confident I won't be caught out by SARS', 'not anxious about whether the parcel will arrive'." },
                { name: "Social", description: "How the customer wants to be seen by others: 'look professional to my clients', 'be seen by my boss as someone who chose a reliable supplier'." },
              ],
            },
            {
              type: "text",
              md: `### Worked example: the courier customer

Swift Parcel, a courier company in Gauteng, was losing small online retailers to a competitor that charged 15% more. Exit interviews revealed why. The functional job (deliver parcels) was done equally well by both. But the competitor sent automatic tracking updates to the retailer's customers, with the retailer's own branding. That addressed an **emotional** job (fewer anxious "where is my parcel?" queries) and a **social** job (looking like a professional online store).

Swift Parcel had been competing on price, which is only one part of the job. Once it added branded tracking notifications, churn among small retailers fell by more than a third, without any price cut.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Ask about the situation, not the product",
              md: `To discover the job, ask about the moment when the customer decided they needed a solution: "What was happening when you started looking for this?" "What were you using before?" "What made you switch?" These questions reveal the real job and the real competition, which is often not who you think it is.`,
            },
            {
              type: "scenario",
              title: "The banking app feature",
              situation: `You're a product analyst at a South African bank. Usage data shows many small-business customers log into the app on the 24th and 25th of each month, check their balance repeatedly, then log out without making a transaction. The product team proposes adding more detailed transaction history.`,
              question: "What's the most useful next step?",
              options: [
                {
                  text: "Build the detailed transaction history; customers are clearly interested in their account information.",
                  feedback: `This responds to the behaviour without understanding the job. Repeated balance checks around month-end suggest the customer is trying to answer a specific question, probably 'can I afford payroll?'. More history may not help with that at all.`,
                  quality: "poor",
                },
                {
                  text: "Interview a sample of these customers about what they're trying to work out on those days, and what they do next.",
                  feedback: `Best answer. The pattern strongly hints at a job, such as checking whether expected payments have arrived before paying staff, but you need to confirm it. Conversations will reveal the functional job (cash-flow visibility) and the emotional one (anxiety about payroll), which could lead to a much more valuable feature, such as an expected-income view or payday alerts.`,
                  quality: "best",
                },
                {
                  text: "Send a survey asking customers to rate how much they'd like a range of new features.",
                  feedback: `Surveys have their place, but asking people to rate features you've already thought of limits answers to your own ideas. It won't reveal the underlying job. Start with open conversations, then use a survey to test what you've learned at scale.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "cct-job-to-be-done",
              prompt: "Pick one of your organisation's products or services. What is the functional job a customer hires it to do? What emotional and social jobs might also be involved?",
            },
            {
              type: "takeaways",
              items: [
                "Customers 'hire' products and services to make progress in a specific situation.",
                "Every job has functional, emotional and social dimensions; competing on the functional one alone is often not enough.",
                "Your real competition includes any other way of getting the job done, including doing nothing.",
                "Ask about the situation and the decision to switch, not just about the product.",
              ],
            },
          ],
        },
        {
          id: "listening-to-customers",
          title: "Listening to customers properly",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Customer conversations are one of the most powerful sources of insight available to any business, and one of the most poorly used. Common mistakes include asking leading questions, pitching instead of listening, and trusting what customers say they *would* do over what they *actually* did.

People are poor predictors of their own future behaviour. If you ask, "Would you use a feature that lets you book appointments online?", most people will say yes. It costs them nothing and they want to be helpful. But that tells you very little about whether they will actually use it. A much better question is about the past: "The last time you needed an appointment, how did you book it? What was frustrating about that?"`,
            },
            {
              type: "table",
              caption: "Better customer questions",
              headers: ["Weak question", "Why it's weak", "Better question"],
              rows: [
                ["\"Would you pay R99 a month for this?\"", "Hypothetical; people overestimate", "\"What do you currently spend to solve this problem?\""],
                ["\"Don't you think our new layout is easier?\"", "Leading; invites agreement", "\"Talk me through the last time you used the site.\""],
                ["\"Are you satisfied with our service?\"", "Closed; gives a yes or no", "\"What's the most frustrating part of dealing with us?\""],
                ["\"What features would you like?\"", "Customers design solutions poorly", "\"What were you trying to do when you got stuck?\""],
              ],
            },
            {
              type: "framework",
              title: "A good customer conversation",
              steps: [
                { name: "Set the frame", description: "Explain that you want to learn, not sell, and that there are no wrong answers. Ask permission to take notes." },
                { name: "Ask about real past events", description: "'Tell me about the last time you...' Specific stories reveal behaviour, context and emotion far better than opinions." },
                { name: "Dig with follow-ups", description: "'Why was that?' 'What did you do then?' 'How did that make you feel?' The second and third answers are usually more revealing than the first." },
                { name: "Listen more than you talk", description: "Aim for the customer to speak at least 80% of the time. Resist the urge to explain or defend." },
                { name: "Summarise and check", description: "'So the main frustration was having to repeat your details to three different people. Is that right?'" },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Beware the loudest customer",
              md: `A single large or vocal customer can dominate a company's view of 'what customers want'. Their needs may be very different from those of the majority. Talk to a range of customers, including smaller ones, new ones and, especially, those who have left. Lost customers are often the most honest source of insight you have.`,
            },
            {
              type: "scenario",
              title: "The customer interview",
              situation: `You're interviewing Mr Dlamini, the owner of a small chain of three hardware stores, about your company's B2B ordering portal. Ten minutes in, he says: "Honestly, the portal is fine. But your reps are hard to get hold of." You were planning to ask him about five new portal features your team has designed.`,
              question: "What should you do next?",
              options: [
                {
                  text: "Thank him and move on to the five portal features, since that's what the interview is for.",
                  feedback: `You'd be missing the most valuable thing he's said. He's telling you the portal isn't his main problem. If you stick rigidly to your script, you'll collect opinions on features he doesn't care much about and miss the real issue.`,
                  quality: "poor",
                },
                {
                  text: "Follow his lead: ask about the last time he needed a rep, what he was trying to do and what happened.",
                  feedback: `Best answer. He's pointed to something that matters to him. A specific story will reveal what job he needs the rep for (urgent stock? pricing? a problem order?) and whether the portal could actually do that job, or whether it's really a service-model issue.`,
                  quality: "best",
                },
                {
                  text: "Reassure him that you'll pass the comment on to the sales team, then continue with your questions.",
                  feedback: `Passing it on is courteous, but without understanding what he needs reps for, the comment won't be actionable. Spend a few minutes exploring it before moving on. It might change how you think about the portal features too.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Ask about real past behaviour, not hypothetical future intentions.",
                "Avoid leading and closed questions; ask open questions and follow up with 'why' and 'what happened next'.",
                "Let customers talk at least 80% of the time, and follow their lead when they raise something important.",
                "Talk to a range of customers, including lost customers, not just the largest or loudest.",
              ],
            },
          ],
        },
        {
          id: "segments-and-different-needs",
          title: "Different customers, different needs",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Not all customers want the same thing. Treating them as one group produces an average experience that suits nobody particularly well. **Segmentation** divides customers into groups with similar needs, so you can serve each group appropriately and focus effort where it creates the most value.

Traditional segmentation uses demographics or firmographics: age, income, region, company size, industry. These are easy to measure but don't always predict behaviour. Two 40-year-old professionals in Sandton may have completely different needs from a bank. Needs-based segmentation, grouping customers by the job they are trying to do or the outcome they value most, is often more useful for designing products and services.`,
            },
            {
              type: "table",
              caption: "Example: needs-based segments for a business software provider",
              headers: ["Segment", "Main need", "What they value", "Share of revenue"],
              rows: [
                ["Solo operators", "Get invoices out quickly and simply", "Ease of use, low price, mobile app", "15%"],
                ["Growing SMEs", "Manage cash flow as they hire", "Reporting, integrations, local support", "45%"],
                ["Established firms", "Compliance and control across teams", "Permissions, audit trails, account manager", "40%"],
              ],
            },
            {
              type: "text",
              md: `### Not every customer is equally valuable

Segmentation also reveals that customers differ greatly in value. Often a minority of customers generates a majority of profit, while some customers cost more to serve than they bring in. This doesn't mean you should treat smaller customers badly. It means you should design **appropriate** service for each segment: perhaps self-service and digital tools for solo operators, and a named account manager for established firms.

A useful question when designing any service is: **"Which customers is this for, and what do they value most?"** A feature that delights one segment may be irrelevant, or even annoying, to another.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "One service model doesn't fit all",
              md: `Karoo Agri Supplies gave every customer a field rep visit each month. Analysis showed that small-holding farmers, about 60% of accounts but 12% of revenue, mostly wanted to order quickly by WhatsApp, and found monthly visits time-consuming. Large commercial farms wanted more agronomic advice, not less. Moving small-holders to a WhatsApp ordering service and redeploying rep time to large farms increased satisfaction in both segments and cut cost-to-serve by about R2.3 million a year.`,
            },
            {
              type: "scenario",
              title: "The premium service request",
              situation: `At a payroll software company, your largest client, a 3,000-employee retailer, asks for a dedicated support line answered within 30 seconds. They pay R85,000 a month. Your current support line serves all 1,400 clients with an average wait of four minutes. Most clients are small businesses paying under R2,000 a month.`,
              question: "What's the most customer-centric and commercially sound response?",
              options: [
                {
                  text: "Refuse, because all customers should be treated equally.",
                  feedback: `Equal treatment sounds fair, but customers have different needs and different value. A large employer's payroll issue may affect 3,000 people's pay. Refusing a reasonable premium request could put a R1 million-a-year account at risk for no benefit to anyone else.`,
                  quality: "poor",
                },
                {
                  text: "Offer a premium support tier with a dedicated line and response targets, priced to cover the cost, available to any client who needs it.",
                  feedback: `Best answer. You meet a real need for a high-value segment, cover the cost and make it available to other clients with similar needs. Smaller clients keep the standard service that suits them. This is segmentation in practice: appropriate service for different needs.`,
                  quality: "best",
                },
                {
                  text: "Agree and set up the dedicated line at no extra charge to keep them happy.",
                  feedback: `Keeping a valuable client happy matters, but giving away a costly service without charge erodes margin and sets a precedent other large clients will expect. It also means smaller clients effectively subsidise the service. A priced tier is more sustainable.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Segmentation groups customers with similar needs so you can serve each group appropriately.",
                "Needs-based segments often predict behaviour better than demographics alone.",
                "Customers differ in value and cost-to-serve; design appropriate service for each segment rather than one average model.",
                "Always ask: which customers is this for, and what do they value most?",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cct-m2-q1",
          prompt: "A parent buys a meal-kit subscription. Which of these is an emotional job the product might be doing?",
          options: [
            "Delivering ingredients to the door",
            "Providing recipes with step-by-step instructions",
            "Feeling confident that the family is eating healthily on busy weeknights",
            "Reducing the number of trips to the supermarket",
          ],
          correctIndex: 2,
          explanation: "Emotional jobs are about how the customer wants to feel. The other options are functional jobs: practical tasks the product performs.",
        },
        {
          id: "cct-m2-q2",
          prompt: "Which question is most likely to give you reliable insight in a customer interview?",
          options: [
            "\"Tell me about the last time you had to submit a claim. What happened?\"",
            "\"Would you use an app to submit claims?\"",
            "\"Don't you think our claims process is quicker than competitors'?\"",
            "\"How much would you pay for faster claims?\"",
          ],
          correctIndex: 0,
          explanation: "Asking about a real past event reveals actual behaviour and frustrations. Hypothetical, leading and pricing questions tend to produce unreliable answers.",
        },
        {
          id: "cct-m2-q3",
          prompt: "Why are customers who have left often the most valuable people to interview?",
          options: [
            "They are easier to reach",
            "They can be persuaded to return during the interview",
            "They usually have the most money",
            "They have experienced your shortcomings directly and often have less reason to be polite",
          ],
          correctIndex: 3,
          explanation: "Lost customers have decided your offer didn't do the job well enough. Their stories reveal problems that current customers may tolerate or not mention.",
        },
        {
          id: "cct-m2-q4",
          prompt: "A company provides the same monthly rep visit to every customer. What is the main risk of this approach?",
          options: [
            "Reps will become too familiar with customers",
            "Some customers receive service they don't value while others get less than they need, and costs are higher than necessary",
            "Customers will expect visits to be more frequent",
            "It makes reporting more complicated",
          ],
          correctIndex: 1,
          explanation: "One service model for all ignores differences in needs and value. Segmenting service lets you match effort to what each group values, often improving satisfaction and lowering cost.",
        },
      ],
    },
    // ───────────────────────── MODULE 3 ─────────────────────────
    {
      id: "mapping-the-experience",
      title: "Mapping and Improving the Experience",
      summary:
        "Customers experience your organisation as a journey, not a series of departments. This module shows you how to map a customer journey, find the pain points and moments that matter most, and recover well when things go wrong.",
      lessons: [
        {
          id: "customer-journey-mapping",
          title: "Customer journey mapping",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A **customer journey map** is a visual picture of the steps a customer goes through to achieve their goal with your organisation, from the moment they become aware of a need to long after they've bought. It captures what they do, think and feel at each step, and where things go well or badly.

Journey maps are powerful because they cut across departments. Marketing, sales, operations, billing and support each own a piece of the journey, but only the customer experiences all of it. Mapping makes the whole visible, including the gaps and handoffs between teams where customers most often get lost.`,
            },
            {
              type: "framework",
              title: "Building a journey map",
              steps: [
                { name: "Choose a customer and a goal", description: "Be specific: 'A small-business owner opening a business account', not 'customers'. Different segments have different journeys." },
                { name: "List the stages", description: "Typical stages: become aware, research, decide, buy or sign up, get started, use, get help, renew or leave. Adapt them to your context." },
                { name: "Capture actions and touchpoints", description: "At each stage, what does the customer do, and where do they interact with you: website, call centre, branch, email, invoice?" },
                { name: "Add thoughts and feelings", description: "What is the customer thinking and feeling? Where are they confident, confused, frustrated or delighted? Use real quotes from research where you can." },
                { name: "Identify pain points and opportunities", description: "Mark the moments of friction, delay and anxiety. These are your improvement opportunities, and some will matter far more than others." },
              ],
            },
            {
              type: "table",
              caption: "Extract: journey map for a new home-loan customer at a regional bank",
              headers: ["Stage", "Customer actions", "Feeling", "Pain point"],
              rows: [
                ["Research", "Compares rates online; uses an affordability calculator", "Hopeful but uncertain", "Calculator doesn't explain what's included in costs"],
                ["Apply", "Completes online form; uploads payslips and bank statements", "Anxious", "Upload fails on phone; has to restart on a laptop"],
                ["Wait for approval", "Waits; phones call centre twice for an update", "Very anxious", "No status updates; agents can't see application progress"],
                ["Approval and offer", "Receives a 14-page offer document", "Relieved, then confused", "Jargon; unclear which costs are once-off"],
                ["Registration", "Liaises with conveyancer; waits for transfer", "Frustrated", "Bank and conveyancer give conflicting timelines"],
                ["First months", "Receives first statement", "Surprised", "First instalment higher than expected due to pro-rata interest"],
              ],
            },
            {
              type: "text",
              md: `### Reading the map

This extract shows a clear pattern: the customer's anxiety peaks during the wait for approval and registration, exactly where they get the least information. That insight suggests improvements that may be cheap relative to their impact: proactive SMS updates at each stage, giving call-centre agents visibility of application status and a one-page summary of the offer in plain language.

Notice too that the 'surprise' in the first months is a result of poor communication earlier in the journey. Journey maps often reveal that a problem in one stage is caused by something in another.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Map the real journey, not the designed one",
              md: `Internal teams tend to map the journey as it is *supposed* to work. Customers live the journey as it actually works, with workarounds, repeat calls and dead ends. Build the map from customer interviews, complaints data, call recordings and your own mystery-shopping, not from process documents.`,
            },
            {
              type: "scenario",
              title: "Where to start",
              situation: `Your cross-functional team at Coastal Car Rentals has mapped the rental journey and found 14 pain points. Budget allows you to fix three this quarter. Three candidates stand out: a long queue at airport collection (complained about by 40% of customers), a confusing damage-inspection form at return (complained about by 12%), and unclear fuel-charge rules that lead to disputes on 8% of rentals and drive most of the formal complaints and negative online reviews.`,
              question: "How should you prioritise?",
              options: [
                {
                  text: "Fix the three that are cheapest and quickest, to show results fast.",
                  feedback: `Quick wins have value, but choosing purely on cost and speed may mean ignoring the pain points that hurt customers and the business most. Prioritise by impact first, then consider cost and speed.`,
                  quality: "ok",
                },
                {
                  text: "Prioritise using both frequency and severity: the airport queue affects the most people, and the fuel-charge disputes, though less frequent, drive formal complaints and public reviews.",
                  feedback: `Best answer. Frequency matters, but so does severity: how strongly the pain point affects loyalty, reviews and cost. Disputes over money create intense frustration and public complaints, which affect future bookings. Weighing both gives a better priority list than either alone.`,
                  quality: "best",
                },
                {
                  text: "Fix the airport queue only, since it affects the most customers.",
                  feedback: `The queue is clearly a priority, but frequency is only one dimension. A pain point that affects fewer customers but causes disputes and public reviews may have a bigger effect on revenue and reputation. Using frequency alone may lead you to miss your most damaging problems.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "cct-journey-pain",
              prompt: "Think of a customer journey your work touches. Where do you suspect the biggest pain point is? How could you find out what the customer actually experiences there?",
            },
            {
              type: "takeaways",
              items: [
                "A journey map shows what the customer does, thinks and feels at each stage, across all departments.",
                "Build maps from real customer evidence, not from process documents.",
                "Look for patterns: anxiety often peaks where customers get the least information.",
                "Prioritise pain points by both frequency and severity, then consider cost and speed.",
              ],
            },
          ],
        },
        {
          id: "moments-that-matter-and-recovery",
          title: "Moments that matter and service recovery",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Not every interaction carries equal weight. Customers tend to remember a few **moments that matter**: the points of highest emotion, and how the experience ended. A smooth checkout is quickly forgotten; a lost booking on the day of a family holiday is remembered for years.

Moments that matter usually share some features: the stakes are high for the customer, they are uncertain or anxious, or something has gone wrong. These are the moments where it's worth investing disproportionately, because they shape loyalty far more than routine interactions.`,
            },
            {
              type: "text",
              md: `### The opportunity in failure

When something goes wrong, customers watch closely to see how you respond. A problem that is handled quickly, fairly and warmly can leave a customer more loyal than if nothing had gone wrong at all. A problem handled badly, with delays, scripts and passing the customer from one person to another, often ends the relationship.

The financial logic is straightforward. Consider a software company where a client paying R4,500 a month experiences a serious outage. Offering a sincere apology, a fast fix and a one-month credit costs R4,500. Losing the client, with an expected remaining lifetime of 30 months, costs R135,000 in revenue. Good recovery is one of the highest-return investments a business can make.`,
            },
            {
              type: "framework",
              title: "Service recovery in five steps",
              steps: [
                { name: "Acknowledge quickly", description: "Respond fast and show you understand the impact on the customer. Delay signals that they don't matter." },
                { name: "Apologise sincerely", description: "Own the problem on behalf of the organisation. Avoid excuses or blaming other departments or suppliers." },
                { name: "Fix the problem", description: "Resolve the immediate issue, ideally at the first point of contact. Empower front-line staff to act without lengthy approvals." },
                { name: "Make it right", description: "Where appropriate, offer something proportionate to the inconvenience: a credit, an upgrade, a personal follow-up. Fairness matters more than size." },
                { name: "Follow up and fix the cause", description: "Check the customer is satisfied, then feed the issue back so the root cause is fixed and it doesn't happen to the next customer." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Empower the front line",
              md: `Recovery fails most often because the person talking to the customer can't do anything without approval. Organisations that give front-line staff clear authority, for example to waive a fee or issue a credit up to a set limit, resolve problems faster and usually at lower overall cost than those that escalate everything.`,
            },
            {
              type: "scenario",
              title: "The ruined delivery",
              situation: `You're a customer service team leader at an online furniture retailer in Johannesburg. A customer, Mrs Naidoo, ordered a R14,000 dining table for a family celebration this Saturday. It arrived on Thursday with a cracked leg. The next delivery slot is in ten days. She's on the phone, upset. You have authority to offer up to R1,500 in credit without approval.`,
              question: "What's the best response?",
              options: [
                {
                  text: "Apologise, log a replacement for the next available slot in ten days, and explain the returns policy.",
                  feedback: `Technically correct, but it ignores what matters to her: Saturday's celebration. Following standard procedure here turns a fixable moment into a lasting grievance and probably a negative review. This is a moment that matters, and it needs more than the standard process.`,
                  quality: "poor",
                },
                {
                  text: "Apologise sincerely, then try to solve the real problem: check for a same-model table in the warehouse or showroom for a special delivery before Saturday, offer a credit for the inconvenience, and follow up personally.",
                  feedback: `Best answer. You focus on her real need, a table for Saturday, rather than the process. Even if it costs extra for a special delivery, that's likely to be far less than the lifetime value of a customer who buys furniture and tells friends. A credit and personal follow-up complete the recovery.`,
                  quality: "best",
                },
                {
                  text: "Apologise and immediately offer the full R1,500 credit, with replacement in ten days.",
                  feedback: `A generous credit shows goodwill, but it doesn't solve her problem: she still has no table for Saturday. Compensation works best alongside a real fix, not instead of one. Explore whether you can get her a table in time first.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Customers remember a few moments that matter: high-stakes, high-emotion moments and how the experience ended.",
                "A problem handled well can increase loyalty; one handled badly often ends the relationship.",
                "Good recovery is cheap relative to the lifetime value of the customer it saves.",
                "Empower front-line staff to fix problems at the first contact, and always feed the root cause back.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cct-m3-q1",
          prompt: "What is the main advantage of a customer journey map over a set of departmental process maps?",
          options: [
            "It is quicker to produce",
            "It shows the experience end to end from the customer's perspective, including handoffs between departments",
            "It replaces the need for customer research",
            "It focuses on internal efficiency",
          ],
          correctIndex: 1,
          explanation: "Customers experience the whole journey, not each department's piece. Journey maps reveal the gaps, delays and handoffs that departmental maps hide.",
        },
        {
          id: "cct-m3-q2",
          prompt: "A client paying R6,000 a month, expected to stay another 24 months, suffers a service failure. A sincere apology, quick fix and one-month credit would very likely retain them. Roughly how much is at stake versus the cost of recovery?",
          options: [
            "R6,000 at stake versus R6,000 cost",
            "R24,000 at stake versus R6,000 cost",
            "R72,000 at stake versus R12,000 cost",
            "R144,000 at stake versus R6,000 cost",
          ],
          correctIndex: 3,
          explanation: "Remaining revenue is R6,000 × 24 = R144,000. A one-month credit costs R6,000. Good recovery is one of the highest-return investments a business can make.",
        },
        {
          id: "cct-m3-q3",
          prompt: "How should you prioritise pain points from a journey map?",
          options: [
            "By both frequency and severity, then consider cost and speed of fixing",
            "By how many people complain, only",
            "By which department owns them",
            "By whichever is cheapest to fix",
          ],
          correctIndex: 0,
          explanation: "A pain point affecting few customers severely (such as billing disputes) may matter more than a mild one affecting many. Weigh frequency and severity first, then factor in cost and speed.",
        },
        {
          id: "cct-m3-q4",
          prompt: "Why do service recoveries most often fail?",
          options: [
            "Customers expect too much compensation",
            "Companies apologise too often",
            "Front-line staff lack the authority to fix problems without lengthy approvals",
            "Problems are usually too complicated to solve",
          ],
          correctIndex: 2,
          explanation: "When staff must escalate everything, recovery is slow and the customer is passed around. Clear authority within limits lets the first contact resolve the problem quickly.",
        },
      ],
    },
    // ───────────────────────── MODULE 4 ─────────────────────────
    {
      id: "measuring-and-deciding",
      title: "Measuring and Deciding with the Customer in Mind",
      summary:
        "This module shows you how to measure customer health with NPS, satisfaction, effort and churn, how to weigh customer needs against commercial realities, and how to apply customer-centric thinking to the internal customers you serve every day.",
      lessons: [
        {
          id: "measuring-customer-health",
          title: "Measuring customer health",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `What gets measured gets attention. But customer metrics are easy to misread, and each one tells you something different. The four most common are:

- **Net Promoter Score (NPS)**: asks "How likely are you to recommend us to a friend or colleague?" on a 0 to 10 scale. Respondents scoring 9 or 10 are **promoters**, 7 or 8 are **passives** and 0 to 6 are **detractors**. NPS = % promoters − % detractors, giving a score between −100 and +100.
- **Customer satisfaction (CSAT)**: asks how satisfied the customer was with a specific interaction, usually on a 1 to 5 scale, and reports the percentage who chose 4 or 5.
- **Customer effort score (CES)**: asks how easy it was to get what they needed. High effort is a strong predictor of customers leaving.
- **Churn or retention rate**: the percentage of customers who leave (or stay) in a period. This is behaviour, not opinion, and it ties directly to revenue.`,
            },
            {
              type: "text",
              md: `### Worked example: calculating NPS

Blue Crane Insurance surveys 800 customers after a claim:

- 344 score 9 or 10 (promoters): 344 ÷ 800 = **43%**
- 256 score 7 or 8 (passives): **32%**
- 200 score 0 to 6 (detractors): 200 ÷ 800 = **25%**

NPS = 43 − 25 = **+18**.

Notice that passives don't count in the calculation, and that an NPS of +18 hides a quarter of customers who would not recommend the company. The score alone tells you little. The value lies in the follow-up question, "What is the main reason for your score?", and in comparing scores across segments, journeys and over time.`,
            },
            {
              type: "table",
              caption: "Choosing the right measure",
              headers: ["Metric", "Best for", "Watch out for"],
              rows: [
                ["NPS", "Overall relationship health and comparison over time", "Small samples swing widely; the score without reasons isn't actionable"],
                ["CSAT", "Quality of a specific interaction (a call, a delivery)", "Can be high for each interaction even when the overall journey is poor"],
                ["CES", "Finding friction in processes and self-service", "Needs to be asked straight after the task to be accurate"],
                ["Churn / retention", "The commercial outcome that matters most", "It's a lagging measure; by the time it moves, customers have already left"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Gaming the score",
              md: `When staff are rewarded on survey scores, some will find ways to improve the score without improving the experience: asking customers to "give me a 10", surveying only happy customers or timing surveys to avoid problem cases. Use scores to learn, not just to judge, and always look at behaviour (repeat purchases, churn) alongside opinion.`,
            },
            {
              type: "scenario",
              title: "The rising NPS",
              situation: `At Tshwane Telecom, the customer experience manager reports that NPS rose from +12 to +21 this quarter and proposes celebrating with the call-centre team. You notice that monthly churn rose from 1.8% to 2.3% over the same period, and that the survey is now sent only to customers whose calls were marked 'resolved'.`,
              question: "What should you point out?",
              options: [
                {
                  text: "Congratulate the team; NPS is the industry-standard measure of loyalty.",
                  feedback: `The NPS rise may be a sampling effect. Surveying only resolved calls excludes the customers most likely to be unhappy, and the churn increase (real behaviour) points the other way. Celebrating a misleading measure could hide a growing problem.`,
                  quality: "poor",
                },
                {
                  text: "Point out that the survey change may explain the NPS rise, and that rising churn suggests the underlying experience may be worse. Suggest restoring the full sample and investigating the churn.",
                  feedback: `Best answer. You've spotted both a measurement problem (a biased sample) and a contradictory behavioural signal (churn). Churn ties directly to revenue: an extra 0.5% of customers leaving each month is a significant loss. Fixing the sample and investigating why customers are leaving is the right priority.`,
                  quality: "best",
                },
                {
                  text: "Suggest replacing NPS with CSAT, which is more reliable.",
                  feedback: `CSAT has its own limitations and would be affected by the same sampling change. The issue isn't the choice of metric; it's who is surveyed, and whether opinion data matches behaviour. Fix the sample first.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "NPS = % promoters (9 to 10) − % detractors (0 to 6); passives are excluded.",
                "CSAT measures specific interactions, CES measures ease, and churn measures actual behaviour.",
                "The reasons behind scores, and comparisons across segments and time, matter more than the headline number.",
                "Check opinion metrics against behaviour, and watch for sampling changes or gaming.",
              ],
            },
          ],
        },
        {
          id: "balanced-customer-decisions",
          title: "Balancing customer needs and commercial reality",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Customer-centric doesn't mean "the customer is always right" or "give customers whatever they ask for". A business that gives everything away doesn't survive, and then it can serve nobody. The real skill is finding decisions that create value for customers **and** for the business, and being honest when a trade-off has to be made.

Most customer decisions involve some tension: a refund policy that's generous to customers costs money; a cheaper supplier might reduce quality; a new fee might fund better service but annoy customers. Customer-centric thinkers make these trade-offs deliberately, with both sides of the ledger in view.`,
            },
            {
              type: "framework",
              title: "Four questions for a balanced customer decision",
              steps: [
                { name: "What does the customer gain or lose?", description: "Be specific about the effect on the customer's job, experience and costs. Consider different segments separately." },
                { name: "What does the business gain or lose?", description: "Revenue, cost, margin and risk, both now and over the customer lifetime. Include second-order effects like churn, reviews and referrals." },
                { name: "Is there an option that serves both better?", description: "Look for alternatives that reduce the trade-off: a targeted policy rather than a blanket one, a premium tier, a self-service option, a phased change." },
                { name: "Can we explain it honestly to customers?", description: "If you'd be uncomfortable explaining the decision openly to a customer, that's a warning sign. Decisions that rely on customers not noticing tend to backfire." },
              ],
            },
            {
              type: "text",
              md: `### Worked example: the delivery fee

Mzansi Pantry, an online grocery business, loses about R18 on every order under R400 because of delivery costs. Management considers three options:

1. **Add a R45 delivery fee to all orders.** Simple, but it penalises large-basket customers who are already profitable and might push them to competitors.
2. **Set a R400 minimum order.** Eliminates loss-making orders but excludes customers who only need a few items, many of them elderly or single-person households.
3. **Free delivery above R400, R35 below, with free delivery for subscription members.** Covers most of the loss on small orders, keeps the offer attractive for large baskets and creates a reason to join the subscription, which also improves retention.

Option 3 isn't perfect for everyone, but it's honest, targeted and aligned with what different segments value. It can also be explained clearly on the website without embarrassment.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Short-term wins, long-term losses",
              md: `Some decisions boost revenue this quarter at the expense of customer trust: hidden fees, hard-to-cancel subscriptions, automatic renewals at higher prices without clear notice. They often show up in the numbers as gains at first, while the cost appears later as churn, complaints, regulatory attention and reputation damage. In South Africa, consumer protection laws also limit many of these practices. Always ask what the decision looks like over the full customer lifetime.`,
            },
            {
              type: "scenario",
              title: "The cancellation process",
              situation: `You're on the digital team at StreamBox, a video-streaming service with 200,000 subscribers paying R129 a month. Online cancellation is currently possible in two clicks. A manager proposes requiring subscribers to phone a call centre to cancel, arguing that agents could save about 20% of cancellations with retention offers.`,
              question: "What's the most balanced response?",
              options: [
                {
                  text: "Support it; saving 20% of cancellations would add significant revenue.",
                  feedback: `This focuses only on short-term revenue. Making cancellation deliberately difficult frustrates customers, generates complaints and negative reviews, increases call-centre costs and may conflict with consumer protection rules. Customers who feel trapped rarely become loyal.`,
                  quality: "poor",
                },
                {
                  text: "Keep online cancellation easy, but add a short, optional step offering a relevant alternative (pause, cheaper plan) and asking why they're leaving, then use the reasons to tackle churn.",
                  feedback: `Best answer. You keep the customer in control, while still offering alternatives that some will genuinely prefer. Collecting cancellation reasons turns a loss into insight you can use to reduce churn at its source. It's a decision you could explain openly to any customer.`,
                  quality: "best",
                },
                {
                  text: "Reject any change; customers should be able to leave without being asked anything.",
                  feedback: `Respecting customers' freedom to leave is right, but a brief, optional offer of a pause or cheaper plan can genuinely help customers whose situation has changed. And without asking why people leave, you lose valuable insight. A light-touch approach serves both sides better.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "cct-balanced-decision",
              prompt: "Think of a recent decision in your organisation that affected customers. Run it through the four questions. Was there an option that would have served both the customer and the business better?",
            },
            {
              type: "takeaways",
              items: [
                "Customer-centric doesn't mean the customer is always right; it means making trade-offs deliberately with both sides in view.",
                "Look for targeted options that serve different segments appropriately rather than blanket policies.",
                "If you'd be uncomfortable explaining a decision openly to customers, treat that as a warning sign.",
                "Decisions that win revenue by eroding trust usually cost more over the customer lifetime.",
              ],
            },
          ],
        },
        {
          id: "internal-customers",
          title: "Everyone serves a customer",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Not everyone deals directly with external customers. Finance, IT, HR, procurement, legal and many operational teams serve **internal customers**: colleagues who depend on their work to serve the external customer. The same principles apply.

An IT helpdesk that takes three days to fix a sales rep's laptop costs the business deals. A payroll error affects employees' trust and morale. A procurement process that takes six weeks to approve a supplier delays a product launch. Internal service quality ultimately shows up in the external customer's experience.`,
            },
            {
              type: "framework",
              title: "Applying customer thinking internally",
              steps: [
                { name: "Know your customers", description: "List the teams and people who depend on your work. What do they use your outputs for?" },
                { name: "Understand their job", description: "What are they trying to achieve? A finance report isn't the goal; the sales manager's decision about pricing is." },
                { name: "Map their experience", description: "How easy is it to request something from your team, track it and get it? Where do they get frustrated?" },
                { name: "Ask for feedback", description: "Run a short, regular check-in or survey. 'What's one thing we could do to make your job easier?'" },
                { name: "Connect to the external customer", description: "Understand how your service affects the final customer, and use that to prioritise." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The procurement turnaround",
              md: `The procurement team at a Durban food manufacturer was seen as a bottleneck. New supplier approvals took an average of 34 days. When the team mapped the experience from the requesting department's view, they found that 60% of the time was spent waiting for missing information that requesters didn't know was needed. A simple checklist at the start, and a status tracker requesters could see, cut approvals to 12 days. The marketing team launched a new product line five weeks earlier than planned as a result.`,
            },
            {
              type: "scenario",
              title: "The month-end report",
              situation: `You're a management accountant. Every month you produce a 40-page financial pack for the regional sales managers, and it takes you three days. In a casual conversation, one manager admits she only looks at page 3, the sales-versus-target table, and usually needs it by the second working day to plan her team's month. The pack is currently ready on day six.`,
              question: "What's the most customer-centric response?",
              options: [
                {
                  text: "Continue as before; the full pack is the standard format and other managers may use more of it.",
                  feedback: `You may be right that others use more of it, but you've just learned that at least one customer gets little value from the current format and timing. Ignoring that is inside-out thinking. A quick check with the other managers could reveal a much better way to serve them.`,
                  quality: "poor",
                },
                {
                  text: "Ask all the regional managers what they use and when they need it, then consider sending the key table early and a slimmer pack later.",
                  feedback: `Best answer. You've spotted a clear signal and checked whether it applies more widely before changing things. Delivering the most-used information on day two could help managers act sooner, and trimming unused pages may free up a day or more of your time for more valuable analysis.`,
                  quality: "best",
                },
                {
                  text: "Send her page 3 early each month as a personal favour.",
                  feedback: `This helps one manager and shows good customer instinct, but it's a workaround rather than an improvement. Other managers may have the same need. Asking them all turns a favour into a better service for everyone.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Every team serves customers, internal or external, and internal service quality shows up in the external customer's experience.",
                "Understand what internal customers use your work for and when they need it.",
                "Map and measure the internal customer's experience just as you would an external one.",
                "Small changes in format and timing can create big gains for internal customers and free up your own time.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cct-m4-q1",
          prompt: "Of 500 survey respondents, 230 score 9 or 10, 170 score 7 or 8 and 100 score 0 to 6. What is the NPS?",
          options: ["+26", "+46", "+34", "+66"],
          correctIndex: 0,
          explanation: "Promoters: 230 ÷ 500 = 46%. Detractors: 100 ÷ 500 = 20%. NPS = 46 − 20 = +26. Passives (34%) are excluded from the calculation.",
        },
        {
          id: "cct-m4-q2",
          prompt: "CSAT scores for individual call-centre calls are consistently above 90%, but churn is rising. What is the most likely explanation?",
          options: [
            "Customers are lying in surveys",
            "Churn is not related to customer experience",
            "The survey uses the wrong scale",
            "Each interaction may be pleasant, but the overall journey, such as needing to call repeatedly, is still poor",
          ],
          correctIndex: 3,
          explanation: "CSAT measures single interactions. Customers can be happy with each agent and still frustrated that they had to call four times. End-to-end measures and effort scores help reveal this.",
        },
        {
          id: "cct-m4-q3",
          prompt: "Which decision best reflects balanced customer-centric thinking?",
          options: [
            "Charging a fee to every customer to cover losses on a small group of loss-making orders",
            "Giving every customer whatever they request, regardless of cost",
            "A targeted policy that addresses the loss-making segment while keeping the offer attractive to profitable customers",
            "Making cancellation harder to reduce churn",
          ],
          correctIndex: 2,
          explanation: "Targeted policies solve the commercial problem without penalising customers who aren't causing it. Blanket fees, unlimited giveaways and hard-to-cancel tactics each sacrifice one side of the balance.",
        },
        {
          id: "cct-m4-q4",
          prompt: "An HR team wants to apply customer-centric thinking to its recruitment service for line managers. What's the best first step?",
          options: [
            "Introduce a new applicant tracking system",
            "Ask line managers what they need from recruitment, and map their experience of requesting and filling a role",
            "Publish a policy on recruitment turnaround times",
            "Benchmark recruitment costs against other companies",
          ],
          correctIndex: 1,
          explanation: "Understanding internal customers' needs and experience comes first. Systems, policies and benchmarks may follow, but they should be shaped by what managers actually need.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "cct-final-q1",
        prompt: "A customer spends R800 a month at a 40% gross margin. Monthly churn is 4%. What is the approximate customer lifetime value?",
        options: ["R8,000", "R12,800", "R20,000", "R3,200"],
        correctIndex: 0,
        explanation: "Monthly gross profit = R800 × 40% = R320. Expected lifetime = 1 ÷ 0.04 = 25 months. CLV = R320 × 25 = R8,000.",
      },
      {
        id: "cct-final-q2",
        prompt: "In the same business, a retention programme cuts monthly churn from 4% to 2.5%. By how much does the CLV of each customer rise?",
        options: ["R2,400", "R4,800", "R12,800", "R1,500"],
        correctIndex: 1,
        explanation: "At 2.5% churn, lifetime = 1 ÷ 0.025 = 40 months. CLV = R320 × 40 = R12,800. The increase is R12,800 − R8,000 = R4,800 per customer.",
      },
      {
        id: "cct-final-q3",
        prompt: "A municipality's licensing office opens from 8 am to 3 pm on weekdays. Most residents work similar hours. Which response reflects outside-in thinking?",
        options: [
          "Publish the opening hours more clearly",
          "Ask residents to take leave to visit the office",
          "Explore options such as online renewals, a late-closing day or Saturday mornings, based on when residents can actually come",
          "Add more staff during existing hours",
        ],
        correctIndex: 2,
        explanation: "Outside-in thinking starts from the customer's situation. If customers can't come during opening hours, the service should adapt to when and how they can access it.",
      },
      {
        id: "cct-final-q4",
        prompt: "A small accounting firm loses clients to a competitor with similar fees. Exit interviews reveal clients felt anxious at tax time because they rarely heard from the firm until deadlines. Which job was the firm failing to do?",
        options: [
          "The functional job of submitting tax returns",
          "The social job of making clients look good to SARS",
          "The job of offering the lowest price",
          "The emotional job of making clients feel confident and in control",
        ],
        correctIndex: 3,
        explanation: "The returns were submitted (functional job done), but clients felt anxious. Proactive updates would address the emotional job, which is what drove them to switch.",
      },
      {
        id: "cct-final-q5",
        prompt: "You're testing a new service idea. Which approach gives the most reliable evidence of demand?",
        options: [
          "Asking customers whether they would use it",
          "Learning how customers currently solve the problem and what they spend on it, then testing a simple version to see whether they actually use it",
          "Asking your largest customer for their opinion",
          "Running an internal workshop to vote on the idea",
        ],
        correctIndex: 1,
        explanation: "Past behaviour and actual usage are far better predictors than stated intentions. Testing with a simple version shows what customers do, not just what they say.",
      },
      {
        id: "cct-final-q6",
        prompt: "A journey map for a clinic shows patients feel most anxious while waiting for test results, a stage in which they receive no communication. Which improvement is likely to have the highest impact for the cost?",
        options: [
          "Redecorating the waiting room",
          "Adding more doctors",
          "Proactive messages telling patients when to expect results and how they'll receive them",
          "A loyalty card for repeat patients",
        ],
        correctIndex: 2,
        explanation: "The map points to a specific pain point: anxiety caused by lack of information. Proactive communication addresses it directly and cheaply.",
      },
      {
        id: "cct-final-q7",
        prompt: "A client paying R12,000 a month, expected to stay another 20 months, receives a badly handled delivery. Recovery would cost about R8,000 in rush shipping and credit. What does a commercial view suggest?",
        options: [
          "Invest in the recovery; about R240,000 of future revenue is at stake",
          "Don't invest; R8,000 is too much for one client",
          "Offer only an apology to keep costs down",
          "Wait to see if the client complains formally",
        ],
        correctIndex: 0,
        explanation: "Remaining revenue is R12,000 × 20 = R240,000. Spending R8,000 to protect it is a very good return, before even counting referrals and reputation.",
      },
      {
        id: "cct-final-q8",
        prompt: "1,000 customers respond to an NPS survey: 380 promoters, 400 passives and 220 detractors. What is the NPS, and what is the most useful next step?",
        options: [
          "+38; celebrate the result",
          "+60; compare with competitors",
          "+18; set a target to increase promoters",
          "+16; analyse the reasons given by detractors and passives, by segment",
        ],
        correctIndex: 3,
        explanation: "NPS = 38% − 22% = +16. The headline number is less useful than the reasons behind it, especially from detractors and passives, analysed by segment and journey stage.",
      },
      {
        id: "cct-final-q9",
        prompt: "An online retailer considers auto-renewing annual subscriptions at a higher price without clear notice. Which is the strongest reason not to?",
        options: [
          "It would be technically difficult",
          "It may boost short-term revenue but damages trust, increases churn and complaints, and may breach consumer protection rules",
          "Competitors don't do it",
          "It would reduce the number of subscriptions",
        ],
        correctIndex: 1,
        explanation: "Decisions that rely on customers not noticing tend to backfire over the customer lifetime and can create legal risk. Customer-centric decisions are ones you could explain openly.",
      },
      {
        id: "cct-final-q10",
        prompt: "A bank provides every small-business client with a relationship manager. Analysis shows 70% of clients rarely use them and prefer digital self-service, while larger clients want more contact. What's the best change?",
        options: [
          "Remove relationship managers for all clients",
          "Keep the current model to treat everyone equally",
          "Increase relationship managers for everyone",
          "Design service by segment: strong digital service for most small clients and more relationship-manager time for larger ones",
        ],
        correctIndex: 3,
        explanation: "Segmenting service matches effort to what each group values. It usually improves satisfaction for both groups and lowers overall cost-to-serve.",
      },
      {
        id: "cct-final-q11",
        prompt: "An IT team's tickets are all closed within target, but sales staff say IT is 'impossible to deal with'. What should the IT team do first?",
        options: [
          "Ask sales staff about their experience of requesting help and map it end to end, including waiting and repeat requests",
          "Tighten the ticket targets",
          "Explain to sales that IT is meeting its targets",
          "Reduce the number of ticket categories",
        ],
        correctIndex: 0,
        explanation: "Meeting internal targets doesn't guarantee a good customer experience. Mapping the internal customer's end-to-end journey reveals the friction that ticket metrics miss.",
      },
      {
        id: "cct-final-q12",
        prompt: "A customer service manager is rewarded on NPS and starts asking customers at the end of calls to 'please give us a 10'. What is the main problem?",
        options: [
          "It makes calls slightly longer",
          "Customers may feel pressured, which is impolite",
          "It inflates the score without improving the experience, so the metric stops reflecting reality and real problems are hidden",
          "NPS should only be measured once a year",
        ],
        correctIndex: 2,
        explanation: "Gaming a metric destroys its value as a learning tool. Use scores to learn, check them against behaviour such as churn, and avoid incentives that encourage manipulation.",
      },
    ],
  },
};

export default course;
