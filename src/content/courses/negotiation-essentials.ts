import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "negotiation-essentials",
  description: `Most professionals negotiate every week without calling it that: a delivery date with a client, a budget line with finance, a scope change with a supplier, a salary conversation with a manager. Few have ever been taught how to do it well, so they fall back on two bad habits. Either they give ground too early to protect the relationship, or they dig in on a number and leave value on the table. Both cost money, and both quietly damage trust.

**Negotiation Essentials** gives you a practical, repeatable method built on the ideas that experienced dealmakers rely on: understanding interests rather than positions, knowing your alternatives (your BATNA), mapping the zone of possible agreement in rands and cents, and trading across issues so both sides walk away better off. You will learn what to prepare, what to say in the first five minutes, how to make and ask for concessions, and how to stay calm when the other side plays hardball.

Every module includes realistic workplace scenarios, from a Johannesburg procurement deal to a cross-border software contract, where you choose what to say and see why it works or backfires. By the end you will have a one-page preparation plan you can use on your next real negotiation, and the confidence to create value rather than simply split the difference.`,
  outcomes: [
    "Distinguish positions from interests and use questions to uncover what the other side actually needs",
    "Calculate your BATNA, walk-away point and target, and estimate the zone of possible agreement (ZOPA) for a real deal",
    "Open a negotiation with a well-reasoned anchor and respond calmly to an aggressive first offer",
    "Plan and pace concessions so every give is traded for a get",
    "Create value by trading across issues, building packages and using contingent agreements",
    "Recognise common hardball tactics and neutralise them without damaging the relationship",
    "Close a deal clearly and set it up for successful implementation",
  ],
  audience: [
    "Professionals who negotiate with clients, suppliers or partners but have never had formal training",
    "Managers who negotiate budgets, resources and deadlines inside their organisation",
    "Sales, procurement and project staff who want to protect margin without damaging relationships",
    "Anyone preparing for a salary, contract or promotion conversation",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "negotiation-foundations",
      title: "What negotiation really is",
      summary: "Negotiation is joint problem-solving between parties who need each other but want different things. This module reframes negotiation away from haggling, introduces the difference between positions and interests, and shows how value can be both created and claimed.",
      lessons: [
        {
          id: "positions-and-interests",
          title: "Positions versus interests",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A **negotiation** is any conversation where two or more parties need each other's agreement to get what they want, and where they do not start out wanting exactly the same thing. That definition covers far more than formal deals. Agreeing a deadline with a colleague, asking finance for extra budget or settling a dispute with a supplier all qualify.

The single most useful idea in negotiation is the difference between a **position** and an **interest**.

- A **position** is what someone says they want: "We need a 15% discount." "The report must be done by Friday."
- An **interest** is *why* they want it: the pressure, need, fear or goal sitting behind the position. "My CFO has cut my budget and I must show savings this quarter." "The board pack goes out on Monday and I need a weekend to review it."

Positions are usually incompatible. Interests often are not. When two people argue about positions, one wins and one loses, or they split the difference and both feel short-changed. When they talk about interests, they can find options neither had thought of.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "The orange that was not really about the orange",
              md: `A classic teaching story: two siblings fight over one orange and finally cut it in half. One squeezes her half for juice and throws away the peel. The other grates his half's peel for a cake and throws away the fruit. Had they asked *why* each wanted the orange, both could have had 100% of what they needed.

Workplace version: a client demands a lower price, and you assume it is about money. You ask, and learn the real problem is cash flow at quarter end. You offer the same price on 60-day payment terms. The client is happy and your margin is intact.`,
            },
            {
              type: "text",
              md: `### How to surface interests

People rarely announce their interests. You have to draw them out, and the main tool is the question. Useful questions are open, curious and non-threatening:

- "Help me understand what's driving the Friday deadline."
- "What would a good outcome look like for you and your team?"
- "If we solved this, what would it make possible for you?"
- "What concerns you most about our proposal?"

Notice that none of these asks "Why?" on its own. A bare "why" can sound like a challenge. Framing it as "help me understand" invites explanation rather than defence.

Interests also come in types. **Substantive** interests are about the deal itself: price, timing, quality. **Relationship** interests are about how the parties will work together in future. **Process** interests are about how the negotiation is conducted: whether it feels fair, whether people are consulted. A deal that satisfies substance but tramples process often unravels later.`,
            },
            {
              type: "table",
              caption: "Translating positions into possible interests",
              headers: ["Position you hear", "Possible interests behind it", "Question to test it"],
              rows: [
                ["\"We need a 15% discount.\"", "Budget cut; must show savings; competitor quoted lower; testing you", "\"What's behind the 15% figure?\""],
                ["\"Delivery by 1 March or no deal.\"", "Product launch; seasonal peak; promise made to their own client", "\"What happens on your side on 1 March?\""],
                ["\"We only sign 12-month contracts.\"", "Risk of being locked in; uncertainty about your performance", "\"What would make a longer commitment feel safe?\""],
                ["\"I want a 20% raise.\"", "Market rate; recognition; a competing offer; household costs", "\"What would make you feel fairly valued here?\""],
              ],
            },
            {
              type: "scenario",
              title: "The discount demand",
              situation: `You are an account manager at Kestrel Logistics. Your biggest client, a retailer, calls. Their procurement lead, Thandiwe Mokoena, says: "Our board has told us to cut logistics spend. We need 12% off your rates from next month or we go to tender." Your margin on the account is about 18%, so a 12% cut would wipe out most of your profit.`,
              question: "What is your best first response?",
              options: [
                {
                  text: "\"Thandiwe, I understand the pressure. Before we talk numbers, can you help me understand what the board is looking for? Is it a lower rate, a lower total bill, or something else?\"",
                  quality: "best",
                  feedback: "This separates the position (12% off rates) from the interest (the board wants reduced logistics spend). Total spend can fall through consolidated loads, fewer urgent deliveries or route changes, without touching your rate card. You keep the conversation open and gather the information you need before conceding anything.",
                },
                {
                  text: "\"We can't do 12%, but we could probably do 5% if you commit to another year.\"",
                  quality: "ok",
                  feedback: "Trading a concession for a commitment is a sound instinct, but you have conceded 5% before learning anything about what the client really needs. You may be solving the wrong problem, and you have signalled that your rates have slack in them.",
                },
                {
                  text: "\"Our rates are already the best in the market. Going to tender would cost you more in switching costs.\"",
                  quality: "poor",
                  feedback: "This defends your position and implicitly threatens the client. It may even be true, but Thandiwe still has to go back to her board with something. You have given her no help, which makes a tender more likely, not less.",
                },
                {
                  text: "\"Let me check with my manager and come back to you.\"",
                  quality: "poor",
                  feedback: "Buying time is sometimes wise, but here you have learnt nothing to take to your manager. You will come back with a number rather than an understanding of the problem. Ask questions first, then take time if you need it.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ne-position-interest",
              prompt: "Think of a recent disagreement at work where you and the other person were stuck on positions. What might their underlying interest have been? What might yours have been?",
            },
            {
              type: "takeaways",
              items: [
                "A position is what someone asks for; an interest is why they ask for it.",
                "Positions often clash while interests can be compatible, which is where creative deals come from.",
                "Surface interests with open, curious questions such as \"Help me understand what's driving…\"",
                "Pay attention to substantive, relationship and process interests, not just price.",
              ],
            },
          ],
        },
        {
          id: "creating-and-claiming-value",
          title: "Creating and claiming value",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Every negotiation involves two activities that pull in different directions.

**Claiming value** is about dividing what is on the table: who gets more of the price, the budget or the timeline. If I pay R10 000 more, you receive R10 000 more. This is sometimes called *distributive* negotiation.

**Creating value** is about making the table bigger before you divide it: finding trades, options and arrangements that leave both parties better off than a simple split. This is sometimes called *integrative* or *interest-based* negotiation.

Inexperienced negotiators tend to do one or the other. The "nice" negotiator focuses on creating value and the relationship, shares everything, and gets taken advantage of when it is time to divide the gains. The "tough" negotiator focuses on claiming, reveals nothing, and never discovers the trades that would have made both sides richer. Skilled negotiators do both: they create value generously and claim it firmly.`,
            },
            {
              type: "framework",
              title: "The negotiator's tension",
              intro: "Skilled negotiators manage four activities across a single conversation.",
              steps: [
                { name: "Explore", description: "Ask questions, share selected information and learn each side's interests and priorities. Value is invisible until you explore." },
                { name: "Expand", description: "Generate options that serve both sides' interests: adding issues, changing timing, bundling services, sharing risk." },
                { name: "Divide", description: "Agree how the value is shared, using objective criteria and well-reasoned offers rather than pressure." },
                { name: "Secure", description: "Confirm the deal in clear terms, check that both parties can deliver, and protect the relationship for next time." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why single-issue deals feel like a fight",
              md: "When only one thing is being negotiated, usually price, every gain for you is a loss for the other side. The more issues you put on the table (payment terms, volume, delivery, warranty, exclusivity, timing), the more chances there are to trade things you value little for things you value a lot. If a negotiation feels like trench warfare, look for issues you have not yet named.",
            },
            {
              type: "text",
              md: `### A worked example

Lerato runs a small events company in Durban and is negotiating with a hotel for a three-day conference. Her first instinct is to fight on the room rate. Instead she lists every issue that matters to either side: room rate, number of rooms guaranteed, catering cost per head, AV equipment, cancellation terms, deposit size and dates.

In conversation she learns that the hotel's main worry is **occupancy in a quiet week** and that it has unused AV equipment. Lerato's main worries are **cash flow** (she does not want a big deposit) and **attrition risk** if delegates cancel.

The deal they reach: Lerato guarantees a slightly higher room block (valuable to the hotel, low risk for her because the conference is popular), and in return the hotel includes AV at no charge, cuts the deposit from 50% to 20% and allows a 10% attrition margin. The room rate barely moves. Both sides are clearly better off than if they had haggled over the rate alone.`,
            },
            {
              type: "scenario",
              title: "The internal budget negotiation",
              situation: `You lead a customer-support team and need R400 000 for a new ticketing system. The finance manager, Pieter van Wyk, says the budget is frozen: "I can give you R150 000 this year, take it or leave it." You know that the system pays for itself within 14 months by cutting overtime.`,
              question: "Which approach is most likely to create value for both of you?",
              options: [
                {
                  text: "Accept the R150 000 and try to make it work with a cheaper system.",
                  quality: "poor",
                  feedback: "You have settled on a single issue (this year's amount) without exploring. A cheaper system may not deliver the overtime savings, which is bad for the business and for Pieter's numbers too.",
                },
                {
                  text: "Ask Pieter what constraint he is managing, then explore options such as phasing the payment across two financial years or funding part of it from the overtime budget you expect to save.",
                  quality: "best",
                  feedback: "This explores Pieter's interest (probably this year's cash or budget target) and expands the options by adding timing and funding source as issues. Phasing or self-funding can give him the budget discipline he needs and you the system you need.",
                },
                {
                  text: "Escalate to your director, explaining that finance is blocking a project with a clear payback.",
                  quality: "ok",
                  feedback: "Escalation may sometimes be necessary, but doing it first damages your relationship with Pieter and skips the step where you could have solved it together. Use it as a fallback, not an opening.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Every negotiation involves creating value (growing the pie) and claiming value (dividing it).",
                "Good negotiators do both: generous in exploring, firm in dividing.",
                "Add issues to the table; single-issue negotiations are almost always zero-sum.",
                "Follow the cycle: explore, expand, divide, secure.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ne-m1-q1",
          prompt: "A supplier says, \"We can't deliver before the 20th.\" Which response is most likely to uncover their interest?",
          options: [
            "\"Our contract says the 15th, so we expect the 15th.\"",
            "\"What's making the 20th the earliest date for you?\"",
            "\"Can you do the 17th if we pay a rush fee?\"",
            "\"Other suppliers can do the 15th.\"",
          ],
          correctIndex: 1,
          explanation: "An open, curious question about what drives their date invites them to share the constraint (capacity, a raw material delay, a holiday). The other options either restate your position, jump to a concession or apply pressure before you understand the problem.",
        },
        {
          id: "ne-m1-q2",
          prompt: "Which statement best describes the difference between creating and claiming value?",
          options: [
            "Creating value is about the relationship; claiming value is about money.",
            "Creating value is what nice negotiators do; claiming value is what tough negotiators do.",
            "Creating value increases what is available to share; claiming value decides how it is shared.",
            "Creating value happens after the deal is signed; claiming value happens during the negotiation.",
          ],
          correctIndex: 2,
          explanation: "Creating value enlarges the total gains available (through trades, options and timing); claiming value divides those gains. Skilled negotiators do both in the same conversation, rather than treating them as personality types.",
        },
        {
          id: "ne-m1-q3",
          prompt: "Your negotiation with a client keeps stalling on price alone. What is the most useful next move?",
          options: [
            "Introduce other issues such as payment terms, volume, duration or service levels.",
            "Split the difference to keep the relationship intact.",
            "Hold firm; the side that blinks first loses.",
            "Ask your manager to take over the negotiation.",
          ],
          correctIndex: 0,
          explanation: "Single-issue negotiations are zero-sum. Adding issues creates room to trade things one side values more than the other, which often unlocks a deal without anyone simply giving in on price.",
        },
        {
          id: "ne-m1-q4",
          prompt: "A colleague agreed to your proposed timeline but later complains to others that she was \"steamrolled\" in the meeting. Which type of interest was most likely neglected?",
          options: [
            "Substantive interest",
            "Financial interest",
            "Positional interest",
            "Process interest",
          ],
          correctIndex: 3,
          explanation: "Process interests concern how a negotiation is conducted: whether people feel heard, consulted and fairly treated. The outcome may have been acceptable, but the way it was reached was not, and that undermines commitment.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "preparation",
      title: "Preparation: BATNA, walk-away and ZOPA",
      summary: "Most negotiations are won or lost before anyone speaks. This module teaches you to identify your best alternative, set a walk-away point and a target, estimate the other side's numbers, and map the zone of possible agreement in rand terms.",
      lessons: [
        {
          id: "batna-and-walk-away",
          title: "Your BATNA and walk-away point",
          minutes: 15,
          blocks: [
            {
              type: "text",
              md: `Your **BATNA** is your **B**est **A**lternative **T**o a **N**egotiated **A**greement: what you will actually do if this negotiation fails. It is the most important source of power you have, because it determines when you can afford to say no.

A BATNA is a concrete course of action, not a wish. "Find another supplier" is not a BATNA. "Sign with Umoya Packaging, who quoted R1.92 million for the same volume with a three-week longer lead time" is a BATNA.

Your **walk-away point** (also called your *reservation price*) is the worst deal you would accept in this negotiation. It is derived from your BATNA. If your best alternative is a R1.92 million contract with a slower lead time, and you value the faster lead time at about R80 000, then you should be willing to pay up to roughly R2.0 million in the current negotiation, and no more.`,
            },
            {
              type: "framework",
              title: "Building your BATNA in four steps",
              steps: [
                { name: "List alternatives", description: "Write down every realistic thing you could do if no deal is reached: another supplier, doing it in-house, delaying, a different client, staying in your current job." },
                { name: "Develop the best ones", description: "Turn vague options into firm ones. Get the competing quote, check the in-house capacity, speak to the recruiter. A BATNA you have tested is worth far more than one you have imagined." },
                { name: "Choose the best", description: "Pick the single most attractive alternative, taking account of price, risk, time and relationship costs. That is your BATNA." },
                { name: "Convert to a walk-away", description: "Work out the point at which this deal becomes worse than your BATNA. That number (or combination of terms) is your walk-away. Write it down before you go in." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "The two BATNA traps",
              md: `**Overestimating your BATNA.** People routinely assume their alternatives are better than they are ("we'll easily find another client"). Test yours with real data.

**Forgetting to improve it.** The best time to strengthen your BATNA is before and during the negotiation. A sales director with three qualified prospects negotiates very differently from one with a single hopeful deal.`,
            },
            {
              type: "text",
              md: `### The other side's BATNA matters just as much

Your power in a negotiation comes from the *relative* strength of the two BATNAs. Ask: **what will they do if they don't deal with us?** If a client has two credible competitors ready to step in, your leverage is limited. If you are the only supplier who can meet their regulatory requirements before a deadline, your leverage is significant, even if you are the smaller company.

You will rarely know the other side's BATNA for sure, but you can estimate it from market research, industry contacts, their public statements, and the questions you ask during the negotiation. "What other options are you considering?" is a perfectly reasonable question to ask.

### Should you reveal your BATNA?

If your BATNA is strong, mentioning it calmly can anchor the other side's expectations: "We have a competitive proposal, but we'd prefer to work with you because of your quality record." If your BATNA is weak, do not reveal it, and do not lie about it either. Bluffing about alternatives you do not have is risky; if you are called, you lose credibility for the rest of the deal.`,
            },
            {
              type: "scenario",
              title: "The salary offer",
              situation: `Aisha has been offered a role as operations manager at Brightwater Foods at R780 000 a year. She currently earns R690 000 at a company she quite likes, and her manager has hinted at a promotion "next year". A recruiter has mentioned another opportunity, but there is no interview yet. Brightwater's HR partner asks, "Are you talking to anyone else?"`,
              question: "What should Aisha say?",
              options: [
                {
                  text: "\"Yes, I have another offer at a higher figure, so you'll need to improve this.\"",
                  quality: "poor",
                  feedback: "This is a bluff. If HR asks for details or simply says \"we can't move\", Aisha is exposed. Lying about a BATNA damages trust in a relationship she may be entering for years.",
                },
                {
                  text: "\"I'm happy where I am, and there's a possible promotion on the horizon, so I'm being selective. This role really interests me, and I'd like to make the package work.\"",
                  quality: "best",
                  feedback: "This is honest and signals a real alternative (staying put with a prospect of promotion) without overstating it. It also shows genuine interest, which keeps the conversation collaborative. Aisha's real BATNA is her current job, and she should treat R690 000 plus the promotion prospect as her baseline.",
                },
                {
                  text: "\"No, this is the only role I'm looking at.\"",
                  quality: "ok",
                  feedback: "It is honest, but it understates her position. She does have an alternative, which is staying in a role she likes. Sharing that is truthful and gives her more room to negotiate.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ne-batna",
              prompt: "Think of a negotiation you have coming up. What is your BATNA right now? What could you do in the next week to make it stronger?",
            },
            {
              type: "takeaways",
              items: [
                "Your BATNA is what you will actually do if there is no deal; it must be concrete and tested.",
                "Your walk-away point is derived from your BATNA and should be written down before you begin.",
                "Power comes from the relative strength of both sides' BATNAs.",
                "Improve your BATNA before and during a negotiation; never bluff about one you do not have.",
              ],
            },
          ],
        },
        {
          id: "mapping-the-zopa",
          title: "Mapping the ZOPA in rands",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The **ZOPA** (zone of possible agreement) is the range between the two sides' walk-away points. If the buyer will pay up to R2.0 million and the seller will accept anything above R1.7 million, the ZOPA runs from R1.7 million to R2.0 million. Any deal in that range is better for both sides than walking away. The negotiation is about where in that range the deal lands.

If the buyer's maximum is *below* the seller's minimum, there is no ZOPA on that issue. You either need to add issues, change the structure of the deal, or accept that walking away is the right outcome.`,
            },
            {
              type: "table",
              caption: "Worked example: Ndlovu Engineering buying a maintenance contract",
              headers: ["Item", "Buyer (Ndlovu Engineering)", "Seller (Coastline Services)"],
              rows: [
                ["BATNA", "Competing quote of R1.95m, slightly weaker service levels", "Use idle technicians on lower-margin ad hoc work worth about R1.6m"],
                ["Walk-away point", "R2.05m (BATNA plus about R100 000 for better service)", "R1.70m (cost plus minimum margin)"],
                ["Target", "R1.80m", "R2.10m"],
                ["Opening offer", "R1.72m", "R2.25m"],
                ["ZOPA", "R1.70m to R2.05m", "R1.70m to R2.05m"],
              ],
            },
            {
              type: "text",
              md: `Notice a few things in the example.

1. **The targets are ambitious but inside reason.** The buyer's target (R1.80m) sits in the lower part of the ZOPA; the seller's target (R2.10m) is actually above the buyer's walk-away, which the seller does not know. Targets are aspirations, not guarantees.
2. **Neither side knows the ZOPA for certain.** Each knows its own walk-away and estimates the other's. Good questions during the negotiation narrow that uncertainty.
3. **Opening offers sit outside the targets.** Openings leave room to move, but they must be justifiable, as you will see in the next module.

### Setting a good target

Research consistently shows that negotiators with specific, ambitious targets achieve better results than those who aim to "do their best". Your target should be the best outcome you can **justify with objective criteria**: market rates, benchmarks, comparable deals, cost data, or the value you deliver. If you cannot explain why your target is fair, it is probably too high to defend.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Write three numbers on a card",
              md: "Before any significant negotiation, write down your **target**, your **walk-away** and your **opening** on a card or in your notes. It sounds simple, but under pressure people forget their walk-away and concede past it, or they are so focused on the walk-away that they forget to aim high. Three numbers keep you honest.",
            },
            {
              type: "scenario",
              title: "No ZOPA on price",
              situation: `You are selling a training programme to a mining company. Your walk-away price is R420 000 for the full programme. Their training manager, Sipho Dlamini, has been clear that his approved budget is R350 000 and he cannot go above it this financial year. You believe him: you have seen the budget approval process.`,
              question: "What is the best way forward?",
              options: [
                {
                  text: "Drop to R350 000 to win the logo and plan to recover the margin on future work.",
                  quality: "poor",
                  feedback: "Going below your walk-away \"for the logo\" is how companies end up with unprofitable clients. There is no guarantee of future work, and you have just reset their expectation of your price.",
                },
                {
                  text: "Change the structure: offer a scaled-down programme for R350 000 this year, with the remaining modules scheduled and priced for the next financial year.",
                  quality: "best",
                  feedback: "When there is no ZOPA on a single issue, changing the structure (scope and timing) can create one. Sipho stays within this year's budget, and you protect your price per module and secure future work.",
                },
                {
                  text: "Thank Sipho and walk away; there's no deal to be had.",
                  quality: "ok",
                  feedback: "Walking away is better than accepting a deal below your walk-away, and it is a legitimate result. But you have not yet tried restructuring the deal, so you may be leaving a good outcome on the table.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The ZOPA is the range between the two walk-away points; any deal inside it beats both BATNAs.",
                "If there is no ZOPA on one issue, change the structure: add issues, change scope or shift timing.",
                "Set a specific, ambitious target you can justify with objective criteria.",
                "Write down your target, walk-away and opening before you start.",
              ],
            },
          ],
        },
        {
          id: "one-page-plan",
          title: "Your one-page preparation plan",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Preparation does not need to be a week-long exercise. For most workplace negotiations, thirty focused minutes on one page will put you ahead of a counterpart who has thought only about their opening number. The plan below pulls together everything from this course so far.`,
            },
            {
              type: "framework",
              title: "The one-page negotiation plan",
              steps: [
                { name: "Issues", description: "List every issue that could be on the table: price, volume, timing, payment terms, scope, service levels, risk, exclusivity, people, publicity." },
                { name: "Interests and priorities", description: "For each side, note the interests behind the likely positions and rank the issues by importance. Where your priorities differ, you have something to trade." },
                { name: "BATNAs", description: "Write down your BATNA and your best estimate of theirs. Note one thing you can do to strengthen yours." },
                { name: "Numbers", description: "Set your opening, target and walk-away for the main issues, each backed by an objective criterion you can explain." },
                { name: "Questions", description: "List five questions you need answered to test your assumptions about their interests and constraints." },
                { name: "Process", description: "Decide who attends, where and when you will meet, how long you have, who has authority to sign, and what you will say in the first two minutes." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A plan in practice",
              md: `Marco, a project manager at a Cape Town software house, must renegotiate a client's change request. His plan fits on one page:

- **Issues:** extra fee, delivery date, which features move to phase 2, who supplies test data.
- **Their interests:** launch before a regulatory deadline; stay within approved budget. **Ours:** protect margin; avoid team burnout over the December break.
- **BATNAs:** ours, decline the change and deliver original scope; theirs, find another vendor (unlikely given the deadline).
- **Numbers:** open at R310 000 for the change; target R260 000; walk-away R210 000 *or* a date shift of three weeks.
- **Questions:** Which features are essential for the regulatory deadline? Who signs off budget? Is the date fixed or preferred?

When the client pushes back on price, Marco is ready with a trade (move two features to phase 2) instead of a discount.`,
            },
            {
              type: "text",
              md: `### Prepare for the people, not just the numbers

Two further questions are worth adding to your plan.

**Who is really deciding?** The person across the table may not be the person with authority. If a procurement officer must get sign-off from a CFO, find out what the CFO cares about and help the procurement officer sell the deal internally.

**What is the relationship worth?** A one-off purchase from a stranger can be negotiated more competitively than a deal with a long-term partner or an internal colleague you will work with for years. The more the future matters, the more you should weight process and relationship interests.`,
            },
            {
              type: "scenario",
              title: "Ten minutes before the meeting",
              situation: `You are about to meet a supplier, Hamid Al-Rashid, to renew a facilities contract. Your colleague says, "Don't overthink it. Just tell him we want 10% off and see what he says." You have done no preparation beyond knowing the current contract value of R1.2 million.`,
              question: "With ten minutes to go, what is the most valuable thing to do?",
              options: [
                {
                  text: "Write down your walk-away and BATNA, list three issues other than price, and prepare two questions about his priorities.",
                  quality: "best",
                  feedback: "Even rushed preparation pays off. Knowing your walk-away stops you conceding too far; extra issues give you something to trade; and questions help you learn. Ten minutes is enough for a mini-plan.",
                },
                {
                  text: "Follow your colleague's advice. Opening with a firm number shows strength.",
                  quality: "poor",
                  feedback: "A number with no justification, BATNA or fallback is a weak anchor. If Hamid says \"I can do 3%\", you have no basis to judge whether that is good, and no other issues to trade.",
                },
                {
                  text: "Postpone the meeting until you can prepare properly.",
                  quality: "ok",
                  feedback: "Postponing can be wise for a high-stakes deal, but it has costs: the relationship, the renewal timeline and your credibility. A quick mini-plan is usually better than cancelling at the last minute.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Thirty minutes of structured preparation beats hours of improvisation at the table.",
                "Cover issues, interests, BATNAs, numbers, questions and process on a single page.",
                "Identify who really decides, and help your counterpart sell the deal internally.",
                "Weight relationship and process interests more heavily when the future matters.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ne-m2-q1",
          prompt: "Which of the following is the best example of a BATNA?",
          options: [
            "\"We'll look for another supplier if this doesn't work out.\"",
            "\"We want the lowest price possible.\"",
            "\"We'll accept nothing above R500 000.\"",
            "\"We'll award the contract to Sable Print, who quoted R540 000 with a two-week longer lead time.\"",
          ],
          correctIndex: 3,
          explanation: "A BATNA is a specific, realistic alternative course of action. The first option is too vague, the second is a goal, and the third is a walk-away point (which should be derived from the BATNA, not confused with it).",
        },
        {
          id: "ne-m2-q2",
          prompt: "A buyer's walk-away is R900 000 and the seller's walk-away is R760 000. What is the ZOPA?",
          options: [
            "R760 000 to R900 000",
            "There is no ZOPA",
            "R830 000, the midpoint",
            "Anything above R900 000",
          ],
          correctIndex: 0,
          explanation: "The ZOPA is the range between the seller's minimum and the buyer's maximum. Any agreement between R760 000 and R900 000 is better for both sides than no deal. The midpoint is not special; where the deal lands depends on how well each side negotiates.",
        },
        {
          id: "ne-m2-q3",
          prompt: "Your walk-away on price is above the client's maximum budget. What should you try first?",
          options: [
            "Lower your walk-away so that a deal becomes possible.",
            "Restructure the deal, for example by changing scope, phasing or payment timing.",
            "Insist that the client finds more budget.",
            "End the negotiation immediately.",
          ],
          correctIndex: 1,
          explanation: "When there is no ZOPA on one issue, changing the structure often creates one. Lowering your walk-away on the spot defeats the purpose of having one. Walking away is legitimate, but only after you have explored restructuring.",
        },
        {
          id: "ne-m2-q4",
          prompt: "Why should your negotiation target be backed by objective criteria?",
          options: [
            "Because the other side is legally entitled to see your reasoning.",
            "Because targets without criteria are always too low.",
            "Because a target you can justify is easier to defend and more persuasive to the other side.",
            "Because objective criteria guarantee you will reach your target.",
          ],
          correctIndex: 2,
          explanation: "Criteria such as market rates, benchmarks and cost data make your target credible. They give the other side a reason to accept it other than your insistence, and they help you hold firm under pressure. They do not guarantee the outcome.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "at-the-table",
      title: "At the table: anchors, questions and concessions",
      summary: "This module covers the live conversation: who should open and how, how to respond to an extreme anchor, how to listen and question so you learn more than you give away, and how to plan concessions so each one is traded rather than given.",
      lessons: [
        {
          id: "opening-and-anchoring",
          title: "Opening offers and anchoring",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The first number put on the table has a powerful effect on where the deal ends up. This is called **anchoring**: people adjust from a starting point, but usually not far enough. A seller who opens at R2.25 million pulls the final price upwards; a buyer who opens at R1.72 million pulls it down.

This leads to a simple rule: **if you have good information about the ZOPA, consider making the first offer.** You get to set the anchor. If you have very little information, it can be wiser to let the other side open, so you do not accidentally anchor against yourself (for example, asking for R300 000 when they would happily have paid R450 000).`,
            },
            {
              type: "framework",
              title: "A strong opening offer",
              steps: [
                { name: "Ambitious", description: "Set it beyond your target, so you have room to make concessions and still reach a good outcome." },
                { name: "Justified", description: "Attach a reason. \"Based on the three comparable projects we delivered this year, our fee is R2.25m\" is far stronger than \"We're thinking R2.25m\"." },
                { name: "Specific", description: "Precise numbers (R2 240 000) signal that you have done the calculation. Round numbers (R2 million) invite rounder counter-offers." },
                { name: "Delivered calmly", description: "State the offer, give the reason, then stop talking. Do not apologise, qualify or fill the silence with hints that you will move." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "What it sounds like",
              md: `**Weak:** "So, um, we were thinking somewhere around two million, but obviously we're flexible, depending on what you had in mind."

**Strong:** "For the full scope, including on-site support for twelve months, our price is R2 240 000. That's based on the effort and results of three comparable sites we've delivered this year. I'm happy to walk you through how it breaks down."

The strong version is still friendly. It simply stops negotiating against itself.`,
            },
            {
              type: "text",
              md: `### When they anchor first, and aggressively

Sometimes the other side opens with a number so extreme it threatens to drag the whole negotiation. The worst response is to counter-offer immediately, because a counter-offer treats their anchor as a legitimate starting point. Instead:

1. **Do not engage with the number.** Acknowledge it and move on: "That's a long way from what we'd expected."
2. **Re-anchor with criteria.** "Let me share how we've been thinking about the value here," and then set out your reasoning and your own numbers.
3. **Ask how they got there.** "Help me understand how you arrived at that figure." A number with no basis often softens when its owner has to explain it.
4. **Take a break if needed.** Stepping out lets the anchor lose its grip before you respond.`,
            },
            {
              type: "scenario",
              title: "The lowball anchor",
              situation: `You are selling your consulting firm's services to Ridgeback Mining. Your target fee is R1.4 million and your walk-away is R1.1 million. Their procurement director, Grace Okafor, opens: "We've done our homework. This is worth R600 000 to us, and that's being generous."`,
              question: "What do you say next?",
              options: [
                {
                  text: "\"R600 000 is quite far off. Could we meet in the middle at R1 million?\"",
                  quality: "poor",
                  feedback: "Meeting in the middle treats her extreme anchor as legitimate and puts you below your own walk-away in a single move. Splitting the difference rewards whoever opened most aggressively.",
                },
                {
                  text: "\"That's a long way from where we are. I'd like to understand how you got there, and then share how we've priced this, based on the savings we delivered on two similar sites.\"",
                  quality: "best",
                  feedback: "You avoid counter-offering against her anchor, ask her to justify it, and signal that you will re-anchor with objective criteria. This shifts the conversation from her number to the value of the work.",
                },
                {
                  text: "\"With respect, that's insulting. Our fee is R1.4 million.\"",
                  quality: "ok",
                  feedback: "You re-anchor firmly, which is good, but calling it \"insulting\" makes it personal and may push Grace into defending her number for the sake of face. Firm on substance, soft on people works better.",
                },
                {
                  text: "Say nothing and wait for her to improve the offer.",
                  quality: "ok",
                  feedback: "Strategic silence can work, and some negotiators will fill it by softening. But if Grace is experienced, she will simply wait too, and her anchor sits unchallenged. Pair silence with a question or re-anchor.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "First numbers anchor the negotiation; open first when you have good information about the ZOPA.",
                "Make openings ambitious, justified, specific and calmly delivered.",
                "Never counter an extreme anchor directly: acknowledge, question and re-anchor with criteria.",
                "Splitting the difference rewards whoever opened most aggressively.",
              ],
            },
          ],
        },
        {
          id: "questions-and-listening",
          title: "Questioning and listening to learn",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The negotiator who learns the most usually does best. Every question that reveals the other side's priorities, constraints or deadlines is information you can use to design a better deal, and to claim a fair share of it.

Yet under pressure most people talk more and listen less. They pitch, justify and argue. A useful rule of thumb is to aim to **spend more time asking and listening than telling**, especially in the first half of the conversation.`,
            },
            {
              type: "table",
              caption: "Question types and when to use them",
              headers: ["Type", "Example", "Use it to"],
              rows: [
                ["Open", "\"What matters most to you in this renewal?\"", "Explore interests and priorities early on"],
                ["Diagnostic", "\"What happens if the system isn't live by June?\"", "Uncover the cost of no deal for them (their BATNA)"],
                ["Priority", "\"If you had to choose between a lower price and faster delivery, which matters more?\"", "Find tradeable differences in what each side values"],
                ["Hypothetical", "\"Suppose we could guarantee the date. What would that make possible on price?\"", "Test options without committing to them"],
                ["Clarifying", "\"When you say 'flexible', what kind of flexibility do you mean?\"", "Avoid misunderstandings and vague commitments"],
              ],
            },
            {
              type: "text",
              md: `### Listening that changes the conversation

Active listening is not nodding while you wait to speak. It is a set of visible behaviours that show you have understood, which in turn makes the other side more willing to share.

- **Summarise.** "So if I've understood correctly, the price matters, but the bigger issue is that your last supplier missed two deadlines and you took the heat for it."
- **Label emotions.** "It sounds like there's real frustration about how that went." Naming the emotion calmly tends to lower its intensity.
- **Let silence work.** After a question, wait. People often add the most revealing detail in the pause after their first answer.

### What to share, and what not to

Information sharing builds trust and enables value creation, but it can also expose you. A practical approach is to **share information about your interests and priorities** (what matters to you and why), while being **careful with your walk-away and BATNA weaknesses**. Share in small steps and watch whether the other side reciprocates. If you share and they don't, slow down.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Cross-cultural note on directness",
              md: "In some cultures and organisations, people state their needs explicitly; in others, important information arrives indirectly, through stories, hints or a third party. If you are negotiating with someone whose communication style differs from yours, ask more open questions, listen for what is *not* said, and check understanding by summarising. Silence may signal reflection rather than disagreement.",
            },
            {
              type: "scenario",
              title: "The quiet counterpart",
              situation: `You are negotiating a distribution partnership with Kenji Watanabe, a regional manager from a Japanese electronics firm visiting Johannesburg. You have presented your proposal. Kenji says, "Thank you. This is very interesting. We will need to consider it carefully," and then says little else. Your colleague whispers, "He's not keen. Let's drop the price."`,
              question: "What is the best next move?",
              options: [
                {
                  text: "Drop the price by 5% to show goodwill and keep the momentum going.",
                  quality: "poor",
                  feedback: "You are conceding against yourself on the basis of an assumption. Kenji's reserve may reflect a consultative decision process or a cultural preference for reflection, not rejection. You have given value away for nothing.",
                },
                {
                  text: "Ask open questions about how his organisation will evaluate the proposal and which aspects matter most, and offer to provide information that would help.",
                  quality: "best",
                  feedback: "This respects his process, invites him to share priorities, and helps you understand who else is involved in the decision. It gathers information rather than guessing.",
                },
                {
                  text: "Ask directly: \"Is the price a problem for you?\"",
                  quality: "ok",
                  feedback: "Directness is honest, but a closed question about price may put him on the spot and narrow the conversation to a single issue. An open question would probably reveal more.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The negotiator who learns the most usually designs, and claims, the best deal.",
                "Use open, diagnostic, priority, hypothetical and clarifying questions deliberately.",
                "Summarise and label emotions to show understanding and lower tension.",
                "Share your interests freely, but protect your walk-away and BATNA weaknesses.",
              ],
            },
          ],
        },
        {
          id: "planning-concessions",
          title: "Planning concessions",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Almost every negotiation involves movement. The question is not whether you concede, but **how**. Badly managed concessions teach the other side that pushing works. Well-managed concessions signal that you are near your limit and that every movement must be earned.`,
            },
            {
              type: "framework",
              title: "Four rules for concessions",
              steps: [
                { name: "Trade, don't give", description: "Use the conditional formula: \"If you can…, then we could…\". Every concession should be linked to something you receive, even if small." },
                { name: "Shrink the steps", description: "Make each concession smaller than the last. Movements of R100 000, then R50 000, then R20 000 signal that you are approaching your limit. Equal or growing steps signal plenty of room." },
                { name: "Concede on low-cost, high-value items first", description: "Give things that cost you little but matter to them: payment timing, a training day, a named account manager, flexible delivery windows." },
                { name: "Label what you give", description: "Make the value of your concession visible: \"Moving the payment terms to 60 days costs us about R45 000 in working capital, but I know cash flow matters to you this year.\"" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Script: the conditional trade",
              md: `**Client:** "We need you to bring the price down to R1.85 million."

**You:** "Getting to R1.85 million would be difficult on the current terms. *If* you could commit to a three-year agreement and pay quarterly in advance, *then* I think I could get approval for R1.92 million. Would that structure work for you?"

Notice that the condition comes first. If you say "We could do R1.92 million if you commit to three years", the client often hears only the number.`,
            },
            {
              type: "text",
              md: `### Watch for the "nibble"

A nibble is a small extra request just as the deal is about to close: "And you'll include the installation, won't you?" Because the deal feels nearly done, people often say yes to avoid friction. Treat nibbles like any other concession: "Installation is normally R18 000. Happy to include it if we can sign today and confirm the order volume."

### Know when to stop

Concessions should stop well before your walk-away, not at it. If you find yourself making a large concession late in the process, pause. Ask what has changed. Often the answer is that you are tired, under time pressure or worried about the relationship, none of which are good reasons to give away value.`,
            },
            {
              type: "scenario",
              title: "The third concession",
              situation: `You are selling an annual software licence. You opened at R480 000. After discussion you came down to R450 000, and then to R430 000. The client, Naledi Khumalo, now says: "We're nearly there. Just get to R400 000 and I'll sign today." Your walk-away is R390 000.`,
              question: "What is the strongest response?",
              options: [
                {
                  text: "\"R400 000 it is. Let's get this signed.\"",
                  quality: "poor",
                  feedback: "Your steps would have gone R30 000, R20 000, then R30 000. A larger step late in the process signals there was more room all along, and you have taken nothing in return. Naledi may even nibble for more.",
                },
                {
                  text: "\"I can't get to R400 000 on these terms. If you can commit to a two-year term, I could get approval for R420 000.\"",
                  quality: "best",
                  feedback: "This keeps your steps shrinking (R30 000, R20 000, R10 000), signals that you are approaching your limit, and trades the concession for something of value to you. It is firm without closing the door.",
                },
                {
                  text: "\"Let's split the difference at R415 000.\"",
                  quality: "ok",
                  feedback: "The step is reasonably small, which is good, but splitting the difference is a give, not a trade. You could have asked for something in return for the same R15 000.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ne-concessions",
              prompt: "Recall a negotiation where you conceded more than you intended. What happened in the moment? Which of the four concession rules would have helped most?",
            },
            {
              type: "takeaways",
              items: [
                "Trade every concession using \"If you…, then we…\".",
                "Make your concession steps shrink to signal you are approaching your limit.",
                "Give low-cost, high-value items first and label their value.",
                "Treat late \"nibbles\" as concessions that need a trade.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ne-m3-q1",
          prompt: "You have very little information about what the other side is willing to pay. What is generally the wisest approach to the first offer?",
          options: [
            "Always make the first offer to set the anchor.",
            "Make a deliberately low first offer to test their reaction.",
            "Refuse to discuss numbers until they make an offer, however long it takes.",
            "Consider letting them open, while asking questions to learn more about the ZOPA.",
          ],
          correctIndex: 3,
          explanation: "Anchoring first is powerful when you know enough to set an ambitious but credible number. With little information, you risk anchoring against yourself. Letting them open while you gather information is often wiser, though refusing indefinitely can stall the process.",
        },
        {
          id: "ne-m3-q2",
          prompt: "Which concession pattern best signals that you are approaching your limit?",
          options: [
            "R50 000, then R50 000, then R50 000",
            "R20 000, then R50 000, then R80 000",
            "R80 000, then R40 000, then R15 000",
            "One large concession of R150 000 at the end",
          ],
          correctIndex: 2,
          explanation: "Shrinking steps communicate that room is running out. Equal steps suggest there is plenty more to come, and growing steps teach the other side that holding out pays.",
        },
        {
          id: "ne-m3-q3",
          prompt: "Just as you are about to sign, the client asks, \"You'll throw in the extra user licences, won't you?\" What is the best response?",
          options: [
            "\"Those are normally R25 000. I'm happy to include them if we can confirm the order today.\"",
            "\"Of course. Consider it done.\"",
            "\"No, the deal is the deal.\"",
            "\"Let me think about it and get back to you next week.\"",
          ],
          correctIndex: 0,
          explanation: "A late nibble is still a concession. Labelling its value and trading it for something (here, speed of closing) keeps the deal moving without teaching the client that last-minute asks are free. A flat refusal may be fine but can create friction unnecessarily.",
        },
        {
          id: "ne-m3-q4",
          prompt: "A buyer opens with an extreme lowball offer. Why is an immediate counter-offer usually a mistake?",
          options: [
            "Because counter-offers are considered rude in most cultures.",
            "Because it treats their extreme number as a legitimate starting point for the negotiation.",
            "Because you should always wait for at least two offers before responding.",
            "Because it reveals your BATNA.",
          ],
          correctIndex: 1,
          explanation: "Countering an extreme anchor implicitly accepts it as the reference point, and any midpoint will be skewed in their favour. Instead, acknowledge it, ask how they reached it, and re-anchor with your own criteria.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "creating-value",
      title: "Creating value: trades, packages and options",
      summary: "Here you move beyond splitting the difference. You will learn to find differences in priorities and forecasts that can be traded, to make multiple package offers at once, and to use contingent agreements when the two sides disagree about the future.",
      lessons: [
        {
          id: "trading-on-differences",
          title: "Trading on differences",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `People often assume that agreement comes from finding common ground. In negotiation, value more often comes from **differences**: differences in what each side cares about, how they see the future, how much risk they can bear and when they need things.

If you value fast delivery more than the supplier minds providing it, and the supplier values early payment more than you mind making it, then trading early payment for fast delivery makes both of you better off. Neither of you had to give up anything you cared about much.`,
            },
            {
              type: "table",
              caption: "Five differences that create value",
              headers: ["Difference", "Example", "Possible trade"],
              rows: [
                ["Priorities", "Buyer cares most about delivery date; seller cares most about volume", "Seller guarantees the date in return for a higher committed volume"],
                ["Timing", "One side needs cash now; the other has budget next year", "Lower upfront payment with a larger second instalment"],
                ["Risk appetite", "A start-up can't absorb a cost overrun; a large firm can", "Fixed price for the start-up in return for a higher margin for the large firm"],
                ["Forecasts", "Seller believes sales will be high; buyer is sceptical", "Lower base price plus a bonus if sales targets are hit"],
                ["Capabilities and costs", "Client has in-house testers; vendor's testing is expensive", "Client provides testing; vendor reduces its fee"],
              ],
            },
            {
              type: "framework",
              title: "Finding trades with a priority map",
              intro: "Use this quick exercise in preparation and refine it as you learn during the negotiation.",
              steps: [
                { name: "List the issues", description: "Write down every negotiable issue, ideally five or more." },
                { name: "Score your priorities", description: "Allocate 100 points across the issues according to how much each matters to you." },
                { name: "Estimate theirs", description: "Do the same for the other side, based on what you know. Then test your estimates with priority questions at the table." },
                { name: "Spot the trades", description: "Where you score an issue low and they score it high, it is a candidate to give. Where you score high and they score low, it is a candidate to ask for." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Priority map in action",
              md: `Fatima is negotiating a fit-out contract for her company's new Pretoria office.

| Issue | Fatima's points | Contractor's (estimated) |
|---|---|---|
| Price | 30 | 35 |
| Completion date | 40 | 10 |
| Payment schedule | 10 | 35 |
| Materials spec | 15 | 10 |
| Warranty period | 5 | 10 |

The obvious trade is **completion date for payment schedule**: Fatima offers larger, earlier stage payments in exchange for a guaranteed completion date with penalties. The contractor gets cash flow; Fatima gets certainty. Price barely needs to move.`,
            },
            {
              type: "scenario",
              title: "The agency retainer",
              situation: `You are a marketing manager negotiating a retainer with a creative agency run by Daniel Mensah. Your budget is tight: R85 000 a month is your limit. Daniel wants R110 000. In conversation you learn that his agency is trying to win awards to attract bigger clients, and that his team has spare capacity in the first quarter of each year.`,
              question: "Which proposal best uses differences to create value?",
              options: [
                {
                  text: "Offer R85 000 a month, plus permission to enter your campaigns into industry awards and feature them in case studies, and shift some project work into the first quarter.",
                  quality: "best",
                  feedback: "You are trading things that cost you little (award entries, scheduling flexibility) for things Daniel values highly (profile, utilisation of spare capacity). This can close a R25 000 gap without your budget moving.",
                },
                {
                  text: "Propose meeting in the middle at R97 500 a month.",
                  quality: "poor",
                  feedback: "Splitting the difference ignores the information you have just learned and takes you above your budget limit. It is a claim-only move in a situation rich with value-creating options.",
                },
                {
                  text: "Ask Daniel to reduce the scope so that the work fits R85 000.",
                  quality: "ok",
                  feedback: "Adjusting scope is a legitimate way to restructure a deal, but it reduces value for you rather than finding trades that add value for both. Try the trades first; cut scope if needed.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Value often comes from differences in priorities, timing, risk, forecasts and capabilities.",
                "Give what costs you little and they value highly; ask for what they value little and you value highly.",
                "A 100-point priority map makes trades visible before and during a negotiation.",
                "Test your assumptions about their priorities with priority questions at the table.",
              ],
            },
          ],
        },
        {
          id: "packages-and-contingencies",
          title: "Packages, multiple offers and contingent deals",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Negotiating issues one at a time is a common mistake. If you settle price first, then delivery, then payment terms, you lose the ability to trade between them. Each issue becomes its own little zero-sum battle. Experienced negotiators keep issues linked and make offers as **packages**.

A useful phrase: **"Nothing is agreed until everything is agreed."** It lets you discuss individual issues freely while keeping the right to trade across them at the end.`,
            },
            {
              type: "framework",
              title: "Multiple equivalent offers",
              intro: "A powerful technique is to present two or three different packages at the same time, each of which is equally acceptable to you.",
              steps: [
                { name: "Build the packages", description: "Create two or three combinations of terms that are each worth roughly the same to you, for example: lower price with longer contract, or higher price with flexible exit." },
                { name: "Present them together", description: "\"We've put together three options that would all work for us. Which is closest to what you need?\"" },
                { name: "Listen to the reaction", description: "Which package they prefer, and what they want to change, reveals their priorities far more reliably than asking directly." },
                { name: "Refine", description: "Use what you learn to build a final package that gives them more of what they value at little extra cost to you." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Three packages for a cleaning contract",
              md: `Onyx Facilities presents three options to a hospital group:

- **Option A:** R312 000 a month, 36-month contract, 30-day payment.
- **Option B:** R328 000 a month, 24-month contract, 30-day payment.
- **Option C:** R319 000 a month, 36-month contract, 60-day payment, quarterly performance review.

The hospital's procurement head says, "C is interesting, but we can't do 36 months." That tells Onyx two things: payment terms matter to the client, and contract length is a hard constraint. The next offer can be built around those facts.`,
            },
            {
              type: "text",
              md: `### Contingent agreements: betting on the future

Sometimes negotiations stall because the two sides **disagree about what will happen**. The seller of a business insists it will grow 20% next year; the buyer doubts it. Rather than arguing about the forecast, you can build the disagreement into the deal.

A **contingent agreement** makes part of the deal depend on a future outcome that both sides can measure. Examples:

- **Earn-outs:** the buyer pays R8 million now and up to R3 million more if revenue targets are met over two years.
- **Performance bonuses:** a supplier receives a bonus for on-time delivery above 98%, and pays a penalty below 92%.
- **Volume tiers:** the price per unit drops automatically if the client's orders exceed agreed thresholds.

Contingent deals work well when the outcome is measurable, both sides can see the data, and the party who is more confident has some control over the result. They also test claims: a supplier who refuses a penalty for late delivery may not be as confident as they say.`,
            },
            {
              type: "scenario",
              title: "The sceptical client",
              situation: `Your firm sells a predictive-maintenance system to factories. You are confident it will cut a client's unplanned downtime by at least 30%, worth about R2.5 million a year to them. The client's operations director, Ruth Abrahams, likes the idea but says: "Every vendor promises big savings. I can't justify R1.8 million on a promise."`,
              question: "What is the best way to move the negotiation forward?",
              options: [
                {
                  text: "Offer a 20% discount to reduce her risk.",
                  quality: "poor",
                  feedback: "A discount reduces her risk only slightly and costs you a lot. It also does nothing to address her real concern, which is whether the savings are real.",
                },
                {
                  text: "Share detailed case studies and references from other factories.",
                  quality: "ok",
                  feedback: "Evidence helps and you should provide it, but Ruth has already said she discounts vendor claims. Case studies alone may not overcome that scepticism.",
                },
                {
                  text: "Propose a lower upfront fee plus a performance payment that is due only if measured downtime falls by an agreed amount over twelve months.",
                  quality: "best",
                  feedback: "A contingent agreement turns your confidence into something Ruth can rely on. If you are right, you may earn more than R1.8 million in total; if you are wrong, she is protected. It also signals that your claims are credible.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Negotiate issues as packages: nothing is agreed until everything is agreed.",
                "Present two or three equally acceptable packages and learn from which one they prefer.",
                "When sides disagree about the future, use contingent agreements rather than arguing about forecasts.",
                "Contingent terms work best when outcomes are measurable and data is shared.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ne-m4-q1",
          prompt: "You value fast delivery highly and care little about payment timing. The supplier needs cash flow but has spare delivery capacity. Which trade creates the most value?",
          options: [
            "Ask for a lower price in return for a longer contract.",
            "Offer earlier payment in return for guaranteed fast delivery.",
            "Split the difference on price.",
            "Offer a longer warranty in return for a lower price.",
          ],
          correctIndex: 1,
          explanation: "The trade gives the supplier what it values (cash flow) at low cost to you, and gives you what you value (speed) at low cost to them. That is value creation from differences in priorities.",
        },
        {
          id: "ne-m4-q2",
          prompt: "Why is \"nothing is agreed until everything is agreed\" a useful principle?",
          options: [
            "It prevents the other side from changing their mind later.",
            "It is legally required for most commercial contracts.",
            "It keeps issues linked so you can still trade across them before finalising.",
            "It speeds up the negotiation by avoiding detailed discussion.",
          ],
          correctIndex: 2,
          explanation: "Settling issues one by one removes the ability to trade between them. Keeping everything provisional until the end preserves the chance to build a package that serves both sides.",
        },
        {
          id: "ne-m4-q3",
          prompt: "You present three packages and the client says, \"Option B's price is fine, but we really need Option A's delivery schedule.\" What have you mainly learned?",
          options: [
            "The client is not serious about the deal.",
            "You should withdraw Option A.",
            "The client's walk-away price.",
            "The delivery schedule is a high priority for the client, and price may be less sensitive than assumed.",
          ],
          correctIndex: 3,
          explanation: "Reactions to multiple offers reveal priorities. Here the client is signalling that delivery matters a lot, and that they can live with Option B's price, which tells you where to focus your next package.",
        },
        {
          id: "ne-m4-q4",
          prompt: "A business owner insists her company will double revenue next year; the buyer doesn't believe it. Which structure best resolves the impasse?",
          options: [
            "An earn-out: a base price now plus additional payments if agreed revenue targets are met.",
            "The buyer pays the full price the owner wants, on trust.",
            "The parties split the difference between their valuations.",
            "The buyer hires a consultant to prove the forecast wrong.",
          ],
          correctIndex: 0,
          explanation: "A contingent agreement lets each side act on its own forecast. If the owner is right, she earns the higher value; if not, the buyer is protected. It turns a disagreement about the future into a deal.",
        },
      ],
    },
    // ───────────────────────────── MODULE 5
    {
      id: "hard-moments-and-closing",
      title: "Hard moments, culture and closing",
      summary: "The final module prepares you for difficult counterparts, deadlock and cross-cultural dynamics, and shows you how to close a deal clearly and set it up to succeed after signature.",
      lessons: [
        {
          id: "handling-hardball",
          title: "Handling hardball tactics",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Not every counterpart negotiates in good faith, and even reasonable people use pressure tactics when they are stressed or have been trained to. The aim is not to out-tough them. It is to **recognise the tactic, name it if useful, and bring the conversation back to interests and criteria**.

The most important principle is to separate the **people** from the **problem**: be warm and respectful towards the person, and firm and principled about the substance.`,
            },
            {
              type: "table",
              caption: "Common tactics and calm responses",
              headers: ["Tactic", "What it looks like", "Calm response"],
              rows: [
                ["Extreme anchor", "An outrageous first offer", "\"That's a long way from what the market supports. How did you arrive at it?\" Then re-anchor with criteria."],
                ["Artificial deadline", "\"This offer expires at 5pm today.\"", "\"I understand you'd like to move quickly. What happens at 5pm?\" Test whether it is real; don't let it rush your walk-away."],
                ["Good cop, bad cop", "One person is aggressive; the other is 'on your side'", "Treat both as one team. \"I appreciate both perspectives. What do you need as a team to agree?\""],
                ["Limited authority", "\"I'd love to, but my boss won't allow it.\"", "\"Let's work out a proposal you can take to them. What will they need to see?\" Or ask to involve the decision-maker."],
                ["Take it or leave it", "\"This is our final offer.\"", "Don't challenge it head-on. \"Let's set the price aside for a moment and look at the other terms.\""],
                ["Personal attacks", "Questioning your competence or integrity", "Stay calm, don't retaliate. \"Let's keep focused on finding something that works.\" Take a break if needed."],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Go to the balcony",
              md: "When you feel provoked, imagine stepping out onto a balcony overlooking the negotiation. From there you can see the tactic for what it is rather than reacting to it. In practice, this means pausing, taking notes, asking a question or calling a short break. \"Let me think about that and come back to you in ten minutes\" is one of the most powerful sentences in negotiation.",
            },
            {
              type: "text",
              md: `### Breaking a deadlock

When talks stall, try one of these before giving up:

- **Change the format.** Move from a formal meeting to a walk, a meal or a one-to-one between the two most senior people.
- **Go back to interests.** "Let's step back. Can we each restate what we most need from this?"
- **Use an objective standard.** Agree on an independent benchmark, valuation or expert opinion.
- **Make a small, conditional step.** "If we could solve the warranty issue, would that unlock the rest?"
- **Revisit BATNAs honestly.** Sometimes a clear-eyed look at what each side faces without a deal restores the motivation to agree.`,
            },
            {
              type: "scenario",
              title: "The exploding offer",
              situation: `You are buying a used fleet of delivery vehicles for your company. The seller's representative, Johan Pretorius, says: "There's another buyer interested. If you don't confirm R3.4 million by 4pm, I'm selling to them." It is now 1pm. Your walk-away is R3.3 million, and you were planning to inspect two of the vehicles tomorrow.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Confirm R3.4 million now so you don't lose the deal.",
                  quality: "poor",
                  feedback: "You are breaking your own walk-away and skipping due diligence because of a deadline you have not tested. If the other buyer is real, losing this deal may be better than overpaying for vehicles you have not inspected.",
                },
                {
                  text: "\"I appreciate the time pressure. I can't commit above R3.3 million without the inspection, but I can bring it forward to this afternoon and give you a decision by 6pm. Would that work?\"",
                  quality: "best",
                  feedback: "This tests the deadline, holds your walk-away and offers something constructive: speed. If the deadline is genuine, Johan has a reason to accept a short delay; if it is a tactic, it loses its power.",
                },
                {
                  text: "\"I don't respond to pressure tactics. We'll inspect tomorrow as planned.\"",
                  quality: "ok",
                  feedback: "Holding your ground protects your interests, but labelling the move as a tactic in an accusatory way may damage the relationship and cost you the deal if the other buyer is real. Offering a faster alternative is more constructive.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Recognise hardball tactics, and respond with questions and criteria, not counter-aggression.",
                "Be soft on the people and firm on the problem.",
                "\"Go to the balcony\": pause, take notes, or call a break before reacting.",
                "Break deadlocks by changing format, returning to interests or using objective standards.",
              ],
            },
          ],
        },
        {
          id: "negotiating-across-cultures",
          title: "Negotiating across cultures",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `South African professionals negotiate across cultures all the time: with colleagues from different language and cultural backgrounds, with clients across the continent, and with partners in Europe, Asia and the Americas. Cultural differences can create misunderstandings, but they also create opportunities if you are curious rather than judgemental.

A word of caution first. **Culture is a tendency, not a rule.** Individuals vary enormously within any culture, and organisational culture, industry and personality often matter as much as national background. Use cultural awareness to form questions, not conclusions.`,
            },
            {
              type: "table",
              caption: "Dimensions that commonly differ",
              headers: ["Dimension", "One end", "Other end", "What to do"],
              rows: [
                ["Communication", "Direct and explicit: say what you mean", "Indirect and contextual: meaning in tone and what is left unsaid", "Summarise often; listen for hints; avoid forcing a public 'no'"],
                ["Relationship vs task", "Get to business quickly; trust follows results", "Build the relationship first; business follows trust", "Invest in time together; don't rush to the term sheet"],
                ["Decision-making", "Individual with authority", "Consensus or hierarchy-based, often slower", "Ask who is involved and what process they follow"],
                ["Time", "Deadlines are fixed; punctuality is respect", "Time is flexible; relationships take priority", "Clarify what each deadline means in practice"],
                ["Disagreement", "Open debate is healthy", "Open disagreement causes loss of face", "Raise sensitive issues privately or through trusted intermediaries"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A cross-border renewal",
              md: `Nomvula, a commercial manager in Johannesburg, is renewing a software contract with a German vendor and, separately, a services partnership with a firm in Lagos.

With the German team, she sends a detailed agenda in advance, comes with data, and expects a direct discussion of the numbers in the first meeting. Small talk is brief.

With the Lagos partner, the first meeting is mainly about the relationship: how the last year went, what both firms hope for, and the people involved. The commercial terms are agreed later, partly over dinner. Pushing for numbers in the first hour would have signalled that she valued the deal more than the partnership.

In both cases she asks, early on: "How do you usually like to work through a renewal like this?"`,
            },
            {
              type: "text",
              md: `### Practical habits for cross-cultural negotiation

1. **Ask about process.** "How are decisions like this usually made on your side?" is respectful and very informative.
2. **Slow down.** Allow extra time for relationship-building and internal consultation.
3. **Check understanding in writing.** Follow meetings with a short summary to confirm what was agreed.
4. **Be careful with humour and idioms.** They often don't translate. "Let's not beat around the bush" can confuse someone working in a second language.
5. **Watch your own assumptions.** If someone seems evasive, ask yourself whether you are seeing indirectness rather than dishonesty.`,
            },
            {
              type: "scenario",
              title: "The polite 'yes'",
              situation: `You are negotiating timelines with a supplier team in another country, led by Priya Raman. Every time you propose a date, Priya says "Yes, we will try our best," but the last two milestones were missed. Your manager wants you to "lay down the law" in the next video call.`,
              question: "What is the best approach?",
              options: [
                {
                  text: "In the group call, firmly state that missed deadlines are unacceptable and demand a commitment.",
                  quality: "poor",
                  feedback: "A public confrontation may cause loss of face and lead to more polite agreement with no change in delivery. It also does not address why the dates are being missed.",
                },
                {
                  text: "Speak to Priya privately, ask what makes the dates difficult, and agree milestones her team believes are realistic, confirmed in writing.",
                  quality: "best",
                  feedback: "\"We will try our best\" may be a polite way of signalling concern. A private, curious conversation lets Priya raise problems without losing face, and written confirmation reduces ambiguity.",
                },
                {
                  text: "Add a financial penalty for late delivery to the contract.",
                  quality: "ok",
                  feedback: "Penalties can be appropriate, but imposing one without understanding the root cause may damage the relationship and still not fix delivery. Use incentives after you understand the problem.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Culture is a tendency, not a rule; use it to form questions, not conclusions.",
                "Common differences include directness, relationship focus, decision-making, time and disagreement.",
                "Ask how the other side likes to work and make decisions.",
                "Confirm understanding in writing, especially across languages.",
              ],
            },
          ],
        },
        {
          id: "closing-and-implementation",
          title: "Closing well and making it stick",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A deal is not a success when it is signed. It is a success when it is **delivered** and both sides would do business again. Many negotiations that look good on paper fail in implementation because terms were vague, key people were not consulted, or one side felt squeezed and quietly withdrew effort.

Closing well means making sure the agreement is **clear, complete, doable and owned** by the people who must deliver it.`,
            },
            {
              type: "framework",
              title: "The closing checklist",
              steps: [
                { name: "Summarise the whole package", description: "Before you shake hands, restate every agreed term out loud: \"So we're agreed on R1.92 million, a 36-month term, 60-day payment, quarterly reviews, and go-live on 1 April.\"" },
                { name: "Test for ambiguity", description: "Ask \"What could go wrong with this?\" and \"How will we measure that?\" Vague phrases like 'reasonable efforts' and 'as soon as possible' cause disputes later." },
                { name: "Check authority and feasibility", description: "Confirm who must approve the deal on each side, and whether the delivery team can actually meet the terms." },
                { name: "Agree next steps", description: "Who will draft the contract, by when, and who are the contacts for implementation?" },
                { name: "Protect the relationship", description: "Acknowledge the other side's effort, and make sure they can present the deal as a success internally." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Beware the winner's curse",
              md: "If the other side accepts your first offer instantly, don't celebrate too early. It may mean your offer was more generous than it needed to be, or that they know something you don't. Pause and check the details before you commit, and use the lesson to calibrate future openings.",
            },
            {
              type: "text",
              md: `### Post-settlement: one last look for value

Once you have a deal both sides can live with, it is worth asking: "Now that we have an agreement, is there any way we could make it better for both of us?" With the pressure off, people often spot small improvements, such as a different delivery schedule or a combined order, that neither noticed during the main negotiation. If neither side finds anything, the original deal stands.

### Review your own performance

After every significant negotiation, spend ten minutes on a short review:

- How did the outcome compare with my target and walk-away?
- What did I learn about their interests that I didn't know beforehand?
- Which concessions did I trade well, and which did I give away?
- What will I do differently next time?

Over a year, these short reviews compound into real skill.`,
            },
            {
              type: "scenario",
              title: "The handshake moment",
              situation: `After a long session, you and a client, Olumide Adeyemi, have agreed a R2.6 million implementation project. He stands up, shakes your hand and says, "Great, let's just get started. My team will sort out the details with yours." Several items, including the go-live date and who provides the data migration, were discussed but never clearly settled.`,
              question: "What should you do?",
              options: [
                {
                  text: "Thank him warmly and leave the details to the teams, as he suggests.",
                  quality: "poor",
                  feedback: "Unsettled terms tend to turn into disputes, often at the worst moment. Data migration alone could be a large cost. The teams will each assume the version that suits them.",
                },
                {
                  text: "\"Thanks, Olumide. Before we wrap up, can I quickly summarise what we've agreed so our teams start from the same page? I want to check two items: the go-live date and data migration.\"",
                  quality: "best",
                  feedback: "A friendly summary confirms the agreement and surfaces the gaps while both decision-makers are present. Following up in writing the same day locks it in.",
                },
                {
                  text: "Send a detailed email later that afternoon setting out your understanding of the open items.",
                  quality: "ok",
                  feedback: "Writing it down is important, but sending your version of unresolved items by email can feel like a unilateral move and invite pushback. Settle them in the room, then confirm in writing.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ne-review",
              prompt: "Choose one negotiation you will have in the next month. Using the one-page plan from this course, what are your target, walk-away and BATNA, and what is one trade you could offer?",
            },
            {
              type: "takeaways",
              items: [
                "A deal succeeds when it is delivered, not when it is signed.",
                "Summarise the full package, test for ambiguity and confirm authority before you close.",
                "Look for post-settlement improvements once the pressure is off.",
                "Review every significant negotiation briefly to build skill over time.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ne-m5-q1",
          prompt: "The other side says, \"This is our final offer, take it or leave it.\" What is usually the most productive response?",
          options: [
            "\"Then we'll leave it.\"",
            "\"Everyone says that. What's your real final offer?\"",
            "Accept it, since further pushing may damage the relationship.",
            "\"Let's set price aside for a moment. Could we look at the delivery and payment terms?\"",
          ],
          correctIndex: 3,
          explanation: "Challenging a public commitment directly forces the other side to defend it to save face. Shifting attention to other issues lets them move without appearing to back down, and may reveal trades that make the price acceptable.",
        },
        {
          id: "ne-m5-q2",
          prompt: "A counterpart from a consensus-based culture says they need to consult colleagues before agreeing. What is the best response?",
          options: [
            "Ask about their decision process and offer information that would help their colleagues evaluate the proposal.",
            "Set a firm deadline to prevent delay.",
            "Assume they are stalling and improve your offer.",
            "Insist on speaking to the most senior person directly.",
          ],
          correctIndex: 0,
          explanation: "Respecting and understanding their process builds trust and helps you support their internal decision. Pressure or assumptions risk damaging the relationship or causing you to concede unnecessarily.",
        },
        {
          id: "ne-m5-q3",
          prompt: "The client accepts your first offer immediately. What should you do?",
          options: [
            "Raise your price, since they clearly would have paid more.",
            "Pause, check all the details carefully and use the experience to calibrate future openings.",
            "Celebrate; you clearly negotiated well.",
            "Withdraw the offer to test their commitment.",
          ],
          correctIndex: 1,
          explanation: "Instant acceptance may signal that your offer was generous or that they know something you don't. Reneging would destroy trust, but checking the details and learning from it is wise.",
        },
        {
          id: "ne-m5-q4",
          prompt: "Which phrase in a final agreement is most likely to cause a dispute later?",
          options: [
            "\"Payment within 30 days of invoice.\"",
            "\"Go-live on 1 April 2027.\"",
            "\"The supplier will use reasonable efforts to respond promptly.\"",
            "\"A penalty of R10 000 per day of delay beyond the go-live date.\"",
          ],
          correctIndex: 2,
          explanation: "Vague terms such as \"reasonable efforts\" and \"promptly\" can be interpreted very differently by each side. Specific, measurable terms (dates, amounts, response times) reduce the risk of conflict during implementation.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "ne-final-q1",
        prompt: "A key client tells you: \"We need a 10% price cut or we'll look elsewhere.\" Your margin is 14%. What should you do first?",
        options: [
          "Offer 5% as a compromise.",
          "Ask what's driving the request and what a good outcome looks like for them.",
          "Explain that your prices are already competitive.",
          "Refuse and wait for them to back down.",
        ],
        correctIndex: 1,
        explanation: "Before conceding or defending, explore the interest behind the position. The client may need lower total spend, better cash flow or a figure to show their boss, and each of those can be met in ways that protect your margin.",
      },
      {
        id: "ne-final-q2",
        prompt: "You are buying a service. Your BATNA is a competitor quote of R720 000 with weaker service levels, which you value at about R60 000. What is a sensible walk-away price in this negotiation?",
        options: [
          "R660 000",
          "R720 000",
          "About R780 000",
          "There is no way to estimate it",
        ],
        correctIndex: 2,
        explanation: "Your walk-away is the point at which this deal becomes worse than your BATNA. If the current supplier's better service is worth about R60 000 to you, you should be willing to pay up to roughly R780 000, and no more.",
      },
      {
        id: "ne-final-q3",
        prompt: "The seller's walk-away is R1.5 million and the buyer's walk-away is R1.35 million on price. Both are firm. What does this tell you?",
        options: [
          "There is no ZOPA on price alone, so the deal must be restructured or abandoned.",
          "The deal will close at R1.425 million.",
          "The buyer has the stronger BATNA.",
          "The seller should open lower.",
        ],
        correctIndex: 0,
        explanation: "When the buyer's maximum is below the seller's minimum, there is no ZOPA on that issue. Adding issues, changing scope or shifting timing may create one; otherwise walking away is the right outcome.",
      },
      {
        id: "ne-final-q4",
        prompt: "You know the market well and are confident about a fair price range. Which opening is strongest?",
        options: [
          "\"We're thinking somewhere around R500 000, but we're flexible.\"",
          "\"What's your budget?\"",
          "\"R500 000, but we could probably do better.\"",
          "\"Our fee is R486 000, based on the scope and three comparable projects. Happy to walk you through it.\"",
        ],
        correctIndex: 3,
        explanation: "A strong opening is ambitious, specific, justified and delivered without hedging. Phrases like \"flexible\" or \"we could do better\" invite immediate concessions before the other side has even responded.",
      },
      {
        id: "ne-final-q5",
        prompt: "A buyer asks you to drop from R640 000 to R600 000. Which response best follows good concession practice?",
        options: [
          "\"If you can commit to a two-year agreement, I can get approval for R620 000.\"",
          "\"R600 000 is fine.\"",
          "\"Let's meet at R620 000.\"",
          "\"I'll see what I can do and let you know.\"",
        ],
        correctIndex: 0,
        explanation: "The conditional formula (\"if you…, then we…\") trades the concession for something of value and puts the condition first, so the other side hears what they must give. The other options give value away or delay without purpose.",
      },
      {
        id: "ne-final-q6",
        prompt: "In a negotiation you score delivery date as your top priority, while the supplier seems most concerned about payment schedule. What does this suggest?",
        options: [
          "You should conceal your priorities completely.",
          "Trading faster payment for a guaranteed delivery date may create value for both sides.",
          "The negotiation is purely distributive.",
          "You should focus the discussion on price.",
        ],
        correctIndex: 1,
        explanation: "Differences in priorities are the main source of value creation. Giving what you value less in exchange for what you value more leaves both sides better off than a split on any single issue.",
      },
      {
        id: "ne-final-q7",
        prompt: "A potential client doubts your claim that your software will cut their processing time by 40%. What is the best way to address this in the deal?",
        options: [
          "Lower the price until they feel comfortable.",
          "Insist that your track record speaks for itself.",
          "Build a contingent term: part of the fee depends on measured improvement in processing time.",
          "Offer a longer free trial with no commitment.",
        ],
        correctIndex: 2,
        explanation: "A contingent agreement lets each side act on its own belief about the future. It reassures the sceptical client and allows you to earn more if you are right, without you simply discounting.",
      },
      {
        id: "ne-final-q8",
        prompt: "A counterpart says, \"I'd agree, but my director will never approve it.\" What is the most constructive response?",
        options: [
          "\"Then I need to speak to your director.\"",
          "\"Can you not just push it through?\"",
          "\"In that case, I'll lower the price.\"",
          "\"What will your director need to see? Let's build a proposal you can take to them.\"",
        ],
        correctIndex: 3,
        explanation: "Limited authority may be real or tactical. Helping your counterpart sell the deal internally respects their role and tests the claim. Demanding the director immediately can embarrass them; lowering the price concedes without trading.",
      },
      {
        id: "ne-final-q9",
        prompt: "During a tense meeting, the other side's lead questions your competence in front of your team. What should you do first?",
        options: [
          "Pause, stay calm, and redirect: \"Let's focus on what we need to agree today.\" Call a short break if needed.",
          "Respond in kind to show you won't be bullied.",
          "Apologise and make a concession to restore goodwill.",
          "End the negotiation immediately.",
        ],
        correctIndex: 0,
        explanation: "Personal attacks are designed to provoke. Pausing (\"going to the balcony\") and steering back to the problem protects your judgement and the relationship. Retaliating escalates; conceding rewards the tactic.",
      },
      {
        id: "ne-final-q10",
        prompt: "You present three packages to a client. They say, \"Package A's price, but with Package C's contract length.\" What is the best interpretation?",
        options: [
          "They are trying to cherry-pick and should be refused.",
          "Price and contract length are both important to them, so your next offer can trade on other issues.",
          "You should drop all three packages and start again.",
          "They have revealed their walk-away price.",
        ],
        correctIndex: 1,
        explanation: "Multiple equivalent offers reveal priorities. Their reaction tells you what they care about most. You don't need to give them both; you can build a package that delivers more on those two issues while asking for something in return elsewhere.",
      },
      {
        id: "ne-final-q11",
        prompt: "A supplier from a culture where open disagreement is uncommon keeps saying \"yes\" to deadlines that are then missed. What is the best next step?",
        options: [
          "Escalate to their senior management immediately.",
          "Accept the delays as a cultural difference.",
          "Have a private conversation to understand the obstacles, then agree realistic dates and confirm in writing.",
          "Insist on a public commitment in the next team meeting.",
        ],
        correctIndex: 2,
        explanation: "A polite \"yes\" may hide concerns that feel difficult to raise openly. A private, curious conversation allows problems to surface without loss of face, and written confirmation reduces ambiguity. Accepting the delays ignores a real business problem.",
      },
      {
        id: "ne-final-q12",
        prompt: "You and a client have just agreed a deal verbally. Several terms were discussed but not clearly settled. What should you do before the meeting ends?",
        options: [
          "Leave the details to the delivery teams.",
          "Email your version of the open terms afterwards.",
          "Agree to finalise everything at a later meeting.",
          "Summarise the full package aloud, raise the unsettled items and agree them while both decision-makers are present.",
        ],
        correctIndex: 3,
        explanation: "Ambiguity at close becomes conflict during implementation. Summarising and resolving gaps in the room, then confirming in writing, makes the deal clear, complete and owned by both sides.",
      },
    ],
  },
};

export default course;
