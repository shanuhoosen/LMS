import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "accountability-and-follow-through",
  description: `Every organisation runs on promises. "I'll send you the figures by Thursday." "We'll have the quote to the client this week." "Leave it with me." When those promises are kept, work flows, customers trust you and managers stop checking up. When they quietly slip, the cost is enormous: lost deals, duplicated effort, frustrated colleagues and a reputation that takes years to rebuild.

**Accountability & Follow-through** is a practical course on the habits that make you someone people can rely on. You will learn the difference between responsibility and true accountability, how to turn vague intentions into clear commitments, how to say no or renegotiate without damaging relationships, and how to build a simple personal system so nothing falls through the cracks. Then you will turn to working with others: following up on commitments made to you, holding fair accountability conversations and owning your own mistakes in a way that builds trust instead of eroding it.

This course is designed for professionals at any level who want to be known as the person who gets things done. It uses realistic situations from offices, call centres, sales teams and operations floors, with interactive scenarios that test your judgement when priorities collide, deadlines move and colleagues let you down. No slogans, no motivational posters: just the practical skills that separate reliable professionals from well-intentioned ones.`,
  outcomes: [
    "Explain the difference between responsibility and accountability and why it matters commercially",
    "Turn vague requests and intentions into clear commitments with an owner, a deliverable and a date",
    "Decline, negotiate or renegotiate commitments early without damaging trust",
    "Run a simple personal system for capturing and tracking every commitment you make",
    "Hold fair, specific accountability conversations with colleagues and team members",
    "Own mistakes professionally and recover the situation in a way that strengthens relationships",
  ],
  audience: [
    "Professionals early in their careers who want to build a reputation for reliability",
    "Experienced staff who juggle many requests and feel things are slipping",
    "New team leaders who need to hold others accountable without micromanaging",
    "Anyone whose work depends on commitments from colleagues, suppliers or customers",
  ],
  modules: [
    // ───────────────────────── MODULE 1 ─────────────────────────
    {
      id: "what-accountability-means",
      title: "What Accountability Really Means",
      summary:
        "Accountability is often confused with blame. This module defines it as ownership of outcomes, shows the commercial cost of dropped commitments, and explains the common reasons good people fail to follow through.",
      lessons: [
        {
          id: "accountability-versus-responsibility",
          title: "Accountability versus responsibility",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The words *responsibility* and *accountability* are often used as if they mean the same thing. They don't, and the difference explains why so much work falls between the cracks.

**Responsibility** is about tasks. You are responsible for doing something: processing the invoices, updating the client file, running the Monday report.

**Accountability** is about outcomes. You are accountable when you own the result, including the parts you don't directly control. It means you answer for whether the outcome was achieved, and if it wasn't, you explain what happened and what you'll do next.

Consider Bongani, a sales coordinator at a packaging company. He is responsible for sending quotes to customers. One week, a large quote goes out with the wrong freight cost because the logistics team sent him an outdated rate card. A *responsible* Bongani says, "I sent the quote on time; the rate card was wrong." An *accountable* Bongani says, "The quote went out wrong, which could cost us the deal. I've called the customer to correct it, and I've agreed with logistics that rate cards will now be dated so I can check they're current."`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Accountability is not blame",
              md: `In many workplaces, "who is accountable?" really means "who will we blame?". That version of accountability makes people defensive and encourages them to hide problems. Real accountability looks forward: what happened, what we've learned and what we'll do now. Blame looks backward and stops there.`,
            },
            {
              type: "table",
              caption: "Responsible versus accountable behaviour",
              headers: ["Situation", "Responsible only", "Accountable"],
              rows: [
                ["A supplier delivers late", "\"I placed the order on time.\"", "\"I'm chasing the supplier, I've warned the client, and I'm setting up a backup option.\""],
                ["A meeting ends without decisions", "\"I attended and contributed.\"", "\"I'll send a summary of the open questions and propose a decision by Friday.\""],
                ["A report contains an error", "\"The data came from finance.\"", "\"I've corrected it, told the people who received it and added a check before I send it next time.\""],
                ["A project is drifting", "\"My part is done.\"", "\"My part is done, but the handover to testing is stuck. I've raised it with the project lead.\""],
              ],
            },
            {
              type: "text",
              md: `### The commercial cost of dropped balls

Small lapses in follow-through add up to real money. A property management company in Pretoria found that 18% of maintenance requests logged by tenants were never followed up, mostly because each was "someone else's job". Tenant churn among those whose requests were ignored was more than double that of other tenants. With an average rental of R9,500 a month and a typical re-letting cost of about one month's rent plus two months' vacancy, every lost tenant cost about R28,500. Across a portfolio of 1,200 units, the follow-through gap was costing the company over R1 million a year.

Accountability isn't just a personal virtue. It is a driver of revenue, cost and reputation.`,
            },
            {
              type: "scenario",
              title: "The handover gap",
              situation: `You work in customer service at Sunvest Insurance. You took a call from a client, Mrs Pillay, who wants to change the beneficiary on her life policy. Your job is to log the request; a separate admin team processes it. You logged it correctly a week ago. Today Mrs Pillay calls back, upset: nothing has happened, and she is due for surgery next week.`,
              question: "What is the most accountable response?",
              options: [
                {
                  text: "Explain politely that you logged the request correctly and that the admin team is responsible for processing it.",
                  feedback: `Accurate, but not accountable. From Mrs Pillay's point of view, Sunvest has let her down, and you are Sunvest on this call. Explaining internal handovers doesn't solve her problem and is likely to increase her frustration, especially given her surgery.`,
                  quality: "poor",
                },
                {
                  text: "Apologise, tell her you will personally find out what has happened and call her back by a specific time today, then follow it through with the admin team.",
                  feedback: `Best answer. You take ownership of the outcome even though the processing isn't your task. A specific callback time turns a vague reassurance into a commitment she can rely on. Once it's resolved, it's also worth raising why the request stalled, so it doesn't happen to the next client.`,
                  quality: "best",
                },
                {
                  text: "Escalate the request to your team leader and tell Mrs Pillay that someone senior will contact her.",
                  feedback: `Escalation may be needed and shows you care, but it passes the problem on again without a clear owner or time. Mrs Pillay has already experienced one handover that failed. Keep ownership where you can, and escalate as part of your own follow-through, not instead of it.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "aft-responsible-accountable",
              prompt: "Think of a recent situation where something went wrong at work and you were involved. Did you respond as 'responsible only' or as 'accountable'? What would the accountable version have looked like?",
            },
            {
              type: "takeaways",
              items: [
                "Responsibility is about tasks; accountability is about owning the outcome, including parts you don't directly control.",
                "Accountability looks forward to fixing and learning; blame looks backward and stops.",
                "Dropped commitments have measurable costs in lost customers, rework and reputation.",
                "To the customer, you are the organisation. Own their outcome even across internal handovers.",
              ],
            },
          ],
        },
        {
          id: "why-follow-through-fails",
          title: "Why good people fail to follow through",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Very few people set out to let others down. Most dropped commitments come from a handful of predictable causes. Understanding them is the first step to designing them out of your working life.`,
            },
            {
              type: "framework",
              title: "Five causes of the commitment gap",
              intro: "Most broken promises at work can be traced back to one or more of these.",
              steps: [
                { name: "Vague commitments", description: "'I'll look into it' or 'Let's catch up soon' feel like commitments but have no deliverable or date. Both sides remember them differently, if at all." },
                { name: "Over-commitment", description: "Saying yes to more than you can deliver, usually to be helpful or to avoid conflict. The yes feels good now; the failure comes later." },
                { name: "No capture system", description: "Commitments made in corridors, on calls and in chat messages are held only in memory. Memory is unreliable, especially when you are busy." },
                { name: "Hidden dependencies", description: "You commit to something that relies on someone else's input, without checking they can deliver in time." },
                { name: "Silent slippage", description: "When things start to slip, people hope to catch up rather than tell anyone. By the time the miss is visible, there are no options left." },
              ],
            },
            {
              type: "text",
              md: `### Your say-do ratio

A simple way to measure your reliability is the **say-do ratio**: of the commitments you made in a period, how many did you deliver as promised (or renegotiate in advance)?

Lindiwe, an HR business partner, tracked every commitment she made over two weeks. She was surprised by the total: 47. She delivered 33 as promised and renegotiated 4 in advance. Ten slipped without warning. Her say-do ratio was (33 + 4) ÷ 47 = **79%**.

Looking at the ten misses, seven were "small" items she'd agreed to in passing, such as sending a template or checking a policy. None was difficult. All were simply forgotten. To the people waiting for them, though, there was no such thing as a small miss. Each one chipped away at her reputation.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Renegotiating counts",
              md: `Notice that renegotiating in advance counts as keeping your word. Professionals don't always deliver everything on the original date; circumstances change. What reliable people do is tell the other person early, explain why and offer a new date. A renegotiated commitment protects trust. A silent miss destroys it.`,
            },
            {
              type: "scenario",
              title: "The friendly yes",
              situation: `It's Wednesday afternoon. You're a marketing coordinator at a Johannesburg events company with a client proposal due Friday. A colleague from sales, Ruan, catches you in the kitchen: "Could you quickly put together a one-page flyer for my client meeting on Friday morning? Nothing fancy." You estimate it would take about three hours to do properly. Your proposal will take all of Thursday and part of Friday.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Say yes; it's only one page, and Ruan will appreciate the help.",
                  feedback: `A friendly yes that you can't deliver is worse than an honest no. Three hours you don't have means either the flyer is rushed, the proposal suffers or you work late, and if something slips, Ruan finds out on Friday morning with no time to make another plan.`,
                  quality: "poor",
                },
                {
                  text: "Explain that you have a client proposal due Friday, and offer a realistic alternative, such as adapting an existing flyer template in 30 minutes or doing a proper version next week.",
                  feedback: `Best answer. You're honest about your capacity and still helpful. Adapting an existing template may give Ruan most of what he needs at a fraction of the effort, and he can decide whether that's enough. You've made a commitment you can actually keep.`,
                  quality: "best",
                },
                {
                  text: "Say you'll try to fit it in if you have time.",
                  feedback: `This feels like a kind compromise, but it's a vague commitment. Ruan will probably plan around getting the flyer, while you treat it as optional. It's the classic recipe for a Friday-morning disappointment. Be clear about whether you can or can't.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "aft-commitment-causes",
              prompt: "Which of the five causes of the commitment gap affects you most often? Give a recent example.",
            },
            {
              type: "takeaways",
              items: [
                "Most broken commitments come from vagueness, over-commitment, no capture system, hidden dependencies or silent slippage.",
                "Your say-do ratio measures reliability: commitments kept or renegotiated in advance, divided by total commitments.",
                "Small, casual commitments are the ones most often forgotten, and they still damage trust.",
                "An honest no or a realistic alternative is better than a friendly yes you can't deliver.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "aft-m1-q1",
          prompt: "Which statement best shows accountability rather than just responsibility?",
          options: [
            "\"I completed my part of the project on time.\"",
            "\"I followed the procedure exactly as written.\"",
            "\"The delay was caused by the IT department.\"",
            "\"The client didn't get what they needed. I've called them, agreed a fix, and I'm working with IT to stop it happening again.\"",
          ],
          correctIndex: 3,
          explanation: "Accountability means owning the outcome, including the parts outside your direct task. The accountable answer focuses on the client's result and on preventing recurrence.",
        },
        {
          id: "aft-m1-q2",
          prompt: "Over a month, Thabo made 60 commitments. He delivered 45 as promised, renegotiated 6 in advance and missed 9 without warning. What is his say-do ratio?",
          options: ["75%", "85%", "90%", "70%"],
          correctIndex: 1,
          explanation: "Commitments kept or renegotiated in advance: 45 + 6 = 51. 51 ÷ 60 = 85%. Renegotiating early counts as keeping your word; silent misses don't.",
        },
        {
          id: "aft-m1-q3",
          prompt: "What is the main problem with replying \"I'll try to get to it\" when a colleague asks for help?",
          options: [
            "It is a vague commitment, so the colleague may rely on it while you treat it as optional",
            "It sounds unfriendly",
            "It commits you to too much work",
            "It is too formal for internal requests",
          ],
          correctIndex: 0,
          explanation: "Vague commitments create mismatched expectations. Be clear about what you will do and when, or say honestly that you can't.",
        },
        {
          id: "aft-m1-q4",
          prompt: "What distinguishes a healthy accountability culture from a blame culture?",
          options: [
            "Accountability cultures never discuss failures",
            "Blame cultures have more rules",
            "Accountability focuses on understanding what happened, fixing it and learning, while blame focuses on finding someone to punish",
            "Accountability cultures don't hold individuals responsible",
          ],
          correctIndex: 2,
          explanation: "Healthy accountability still holds people to commitments, but it looks forward. Blame makes people hide problems, which makes the organisation slower to learn and fix things.",
        },
      ],
    },
    // ───────────────────────── MODULE 2 ─────────────────────────
    {
      id: "making-clear-commitments",
      title: "Making Clear Commitments",
      summary:
        "Follow-through starts with the commitment itself. This module teaches you to make commitments that are clear and realistic, to clarify what others are really asking for, and to say no or negotiate when you can't deliver.",
      lessons: [
        {
          id: "anatomy-of-a-commitment",
          title: "The anatomy of a clear commitment",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A commitment is only as good as its clarity. If two people walk away from a conversation with different pictures of what was promised, at least one of them will be disappointed, even if everyone works hard.

Compare these two:

- "I'll look into the pricing issue."
- "I'll find out why the Durban branch is quoting 8% below list and send you a one-paragraph summary with a recommendation by 3 pm Thursday."

The first sounds helpful but promises nothing specific. The second can be checked, planned around and delivered. It also forces you to think, at the moment of committing, about whether you can actually do it.`,
            },
            {
              type: "framework",
              title: "The four parts of a clear commitment",
              intro: "Before you say 'leave it with me', make sure you can answer each of these.",
              steps: [
                { name: "Who", description: "Exactly one named person owns the commitment. 'We'll sort it out' means nobody will." },
                { name: "What", description: "The specific deliverable: a document, a decision, a call, a fix. Describe it in a way the other person would recognise." },
                { name: "By when", description: "A date and, where it matters, a time. 'Next week' is a range of five days; 'Tuesday by noon' is a commitment." },
                { name: "Done looks like", description: "How you'll both know it's complete: 'a signed purchase order', 'the client has confirmed receipt', 'the figures reconcile to the general ledger'." },
              ],
            },
            {
              type: "table",
              caption: "Upgrading everyday commitments",
              headers: ["Vague", "Clear"],
              rows: [
                ["\"I'll get back to you.\"", "\"I'll check stock levels with the warehouse and email you by 10 am tomorrow.\""],
                ["\"Let's catch up about the budget.\"", "\"I'll book 30 minutes on Wednesday to agree the Q3 marketing budget split.\""],
                ["\"We'll fix the billing issue.\"", "\"Anele will correct the three affected invoices and send revised copies to the client by Friday.\""],
                ["\"I'll send something through.\"", "\"I'll send the draft contract, with our changes tracked, by end of day Monday.\""],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Close every meeting with commitments",
              md: `In the last five minutes of any meeting, read back each action: who, what, by when. Then send a short written summary within the hour. It feels a little formal at first, but it eliminates the most common source of dropped balls: actions everyone agreed to and nobody owned.`,
            },
            {
              type: "scenario",
              title: "The end of the meeting",
              situation: `You're in a meeting at a Cape Town logistics firm about a key customer, Harbour Foods, who has complained about late deliveries. After 45 minutes of discussion, the operations manager, Michelle, says, "Okay, good discussion. Let's all look into our areas and sort this out." People start packing up.`,
              question: "What should you do?",
              options: [
                {
                  text: "Say nothing; Michelle is senior and has wrapped up the meeting.",
                  feedback: `This is how good discussions turn into no action. 'Let's all look into our areas' has no owner, deliverable or date. In two weeks, Harbour Foods will call again and everyone will believe someone else was handling it.`,
                  quality: "poor",
                },
                {
                  text: "Ask: \"Before we go, can we agree who will do what by when, and who will update Harbour Foods?\" and offer to send the summary.",
                  feedback: `Best answer. You make the gap visible in a helpful, non-confrontational way, and the question about updating the customer ensures someone owns the relationship. Offering to send the summary makes it easy for Michelle to say yes.`,
                  quality: "best",
                },
                {
                  text: "After the meeting, send an email listing the actions you think each person should take.",
                  feedback: `Better than nothing, but assigning actions by email after the fact can feel presumptuous, and people may not accept them. Agreeing commitments while everyone is still in the room is faster and gets real buy-in.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A clear commitment has one owner, a specific deliverable, a date and an agreed definition of done.",
                "Upgrading 'I'll look into it' to a specific promise forces you to check you can deliver.",
                "Close every meeting by reading back who will do what by when, and send a written summary.",
                "Ambiguity at the moment of commitment is the most common cause of later disappointment.",
              ],
            },
          ],
        },
        {
          id: "clarifying-what-is-asked",
          title: "Clarifying what you're being asked for",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Half of follow-through is understanding the request properly in the first place. Many people deliver exactly what they *thought* was asked, on time, only to discover it isn't what the other person needed.

A manager who says "Can you pull together the sales numbers?" might mean a quick total for a phone call in an hour, a detailed regional breakdown for the board pack next week, or a trend analysis to support a hiring decision. Each takes a different amount of time and leads to a different deliverable.`,
            },
            {
              type: "framework",
              title: "Four clarifying questions",
              intro: "Ask these whenever a request is important, unusual or ambiguous. They take two minutes and save hours.",
              steps: [
                { name: "What is it for?", description: "Understanding the purpose ('I'm deciding whether to hire another rep') tells you what really matters in the output." },
                { name: "What does good look like?", description: "Format, level of detail, accuracy. A rough estimate on a napkin, or board-ready figures?" },
                { name: "When do you really need it?", description: "Ask about the underlying deadline: 'When is the meeting where you'll use this?' Often the real deadline is later, or earlier, than first stated." },
                { name: "What's the priority against my other work?", description: "If it competes with something else, ask which comes first. Let the requester help make the trade-off." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Two minutes that saved two days",
              md: `Kagiso, a financial analyst at a mining services company, was asked by his director for "an analysis of our contractor costs". He was about to start a two-day deep dive when he asked what it was for. The director was meeting a contractor the next morning and wanted to know whether the company spent more or less than R5 million a year with them. Kagiso had the answer in 20 minutes from the procurement system. The director was delighted, and Kagiso kept two days for his month-end work.`,
            },
            {
              type: "text",
              md: `### Play it back

After clarifying, **play the request back** in one sentence: "So you need a one-page summary of Q2 sales by region, with comparison to target, by Monday 9 am for the board pack. I'll prioritise it over the supplier review." If the requester corrects anything, you've just avoided a wasted effort. If they agree, you both have a clear, shared commitment.

Clarifying isn't a sign that you're slow or difficult. Done briskly, it signals competence. Senior people generally appreciate someone who asks the right question once, rather than someone who delivers the wrong thing quickly.`,
            },
            {
              type: "scenario",
              title: "The urgent request",
              situation: `Your manager at a medical devices distributor messages you at 4 pm: "Need a summary of our top customer accounts ASAP please." You're halfway through reconciling a supplier statement that's due tomorrow. You're not sure whether 'top customers' means by revenue, margin or growth, or what 'ASAP' means.`,
              question: "What's the best response?",
              options: [
                {
                  text: "Drop the reconciliation and produce a detailed top-20 analysis by revenue, margin and growth, to be safe.",
                  feedback: `Covering every interpretation might seem thorough, but it could take hours, put tomorrow's reconciliation at risk and still miss what your manager needs. Doing more is not the same as doing the right thing.`,
                  quality: "poor",
                },
                {
                  text: "Reply quickly: \"Happy to. Is this for a specific meeting? Top by revenue or margin? I'm on the supplier rec due tomorrow, so which should come first?\"",
                  feedback: `Best answer. One quick message clarifies purpose, definition and priority. Your manager can answer in 30 seconds, and you'll deliver the right thing without accidentally sacrificing tomorrow's deadline.`,
                  quality: "best",
                },
                {
                  text: "Finish the reconciliation first, then do a top-ten list by revenue tomorrow morning.",
                  feedback: `You've protected your deadline, which matters, but you've guessed at both the definition and the urgency. If your manager needs it for a 5 pm call, you've missed the point entirely. A ten-second question would have told you.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Clarify important or ambiguous requests: what it's for, what good looks like, the real deadline and the priority.",
                "Understanding the purpose often reveals a much simpler or more targeted deliverable.",
                "Play the request back in one sentence to confirm a shared commitment.",
                "Asking the right question once signals competence, not difficulty.",
              ],
            },
          ],
        },
        {
          id: "saying-no-and-negotiating",
          title: "Saying no and negotiating commitments",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `If you never say no, your yes means very little. People who accept every request inevitably miss some of them, and nobody can tell in advance which ones. A reliable professional protects their yes by being honest about capacity.

That doesn't mean refusing things casually. It means treating your time as a finite resource and helping others see the trade-off. Most of the time, the answer isn't a flat no but a **negotiated yes**: a different scope, a different date or a different priority.`,
            },
            {
              type: "framework",
              title: "Four ways to respond to a request you can't fully meet",
              steps: [
                { name: "Yes, but later", description: "'I can do this properly by Wednesday. Would that work?' Often the requester's deadline has more flexibility than they first said." },
                { name: "Yes, but less", description: "'I can't do a full analysis by Friday, but I can give you the top three findings.' Offer the part that delivers most of the value." },
                { name: "Yes, if something else moves", description: "'I can do this today if the supplier review moves to next week. Are you happy with that?' Especially useful with your manager." },
                { name: "No, with a pointer", description: "'I'm not the right person for this, but Fatima in procurement handles these and could help.' Decline the task while still helping the person." },
              ],
            },
            {
              type: "text",
              md: `### Saying no to your manager

Saying no to a peer is uncomfortable. Saying it to your manager can feel impossible. The key is to make it about **priorities, not refusal**. Your manager often doesn't know everything that's on your plate. Show them, and ask them to choose:

*"I can definitely take on the customer survey. At the moment I'm working on the Q3 forecast for finance, due Thursday, and the onboarding pack for the new hires, due Monday. If I start the survey now, one of those will slip. Which would you like me to prioritise?"*

This turns you from someone who can't cope into someone who manages their workload deliberately. It also puts the trade-off decision with the person who has the authority to make it.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "The cost of the late no",
              md: `A no on Monday is a minor inconvenience. The same no on Friday, after the requester has relied on you all week, is a crisis. If you are going to decline or renegotiate, do it as early as possible. The value of an honest answer falls quickly with time.`,
            },
            {
              type: "scenario",
              title: "The third priority",
              situation: `You're a project coordinator at a Durban shipping agency. Your manager, Priya, has already given you two urgent tasks this week: a client tender response due Thursday and a compliance audit pack due Friday. On Tuesday morning, she asks you to organise a client site visit for next Monday, which will need about a day of work to arrange transport, permits and catering.`,
              question: "How do you respond?",
              options: [
                {
                  text: "Accept and plan to work late every night this week to fit it all in.",
                  feedback: `Willingness to go the extra mile is valuable occasionally, but a pattern of silently absorbing extra work leads to burnout and mistakes, especially on a tender and a compliance pack, where errors are expensive. Priya also loses the chance to make a sensible trade-off.`,
                  quality: "poor",
                },
                {
                  text: "Tell Priya you're happy to do it, lay out the two existing deadlines and ask whether the audit pack can move or whether someone else could handle part of the site visit.",
                  feedback: `Best answer. You're positive and helpful, but you make the trade-off visible and let Priya choose. She may know the audit pack has slack, or that an assistant can book catering. You've protected the quality of all three commitments.`,
                  quality: "best",
                },
                {
                  text: "Say no; you already have two urgent deadlines this week.",
                  feedback: `Your capacity concern is legitimate, but a flat no to your manager, without options, can come across as unhelpful. Priya may have information that changes the picture. A negotiated yes usually works better than a refusal.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "aft-saying-no",
              prompt: "Is there a commitment on your list right now that you know you can't deliver as promised? Which of the four responses could you use, and when will you have that conversation?",
            },
            {
              type: "takeaways",
              items: [
                "If you never say no, your yes means little. Protect it by being honest about capacity.",
                "Most requests can be met with a negotiated yes: later, less, or if something else moves.",
                "With your manager, frame no as a priority choice and let them decide the trade-off.",
                "Decline or renegotiate early; the cost of a late no is much higher than an early one.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "aft-m2-q1",
          prompt: "Which commitment is clearest?",
          options: [
            "\"We'll sort out the supplier issue soon.\"",
            "\"I'll look into the delivery problem this week.\"",
            "\"Sipho will email the three revised delivery schedules to the client by 2 pm Wednesday, and confirm they've been received.\"",
            "\"Someone from operations will get back to the client.\"",
          ],
          correctIndex: 2,
          explanation: "It has one named owner, a specific deliverable, a date and time, and a definition of done (confirmed receipt). The others are missing at least one of these elements.",
        },
        {
          id: "aft-m2-q2",
          prompt: "Your director asks for 'an analysis of staff overtime'. What's the most useful first question?",
          options: [
            "\"How many pages should it be?\"",
            "\"What decision will you use it for?\"",
            "\"Which software should I use?\"",
            "\"Can I have two weeks?\"",
          ],
          correctIndex: 1,
          explanation: "Knowing the purpose tells you what matters in the analysis and often reveals that a simpler answer is enough. The other details follow from the purpose.",
        },
        {
          id: "aft-m2-q3",
          prompt: "Your manager asks you to take on a new task that would cause one of your two existing deadlines to slip. What is the best response?",
          options: [
            "Accept and work weekends without mentioning it",
            "Decline, explaining that you're too busy",
            "Accept and let one of the existing deadlines slip quietly",
            "Lay out your current commitments and ask your manager which should take priority",
          ],
          correctIndex: 3,
          explanation: "Making the trade-off visible lets your manager, who has the authority and the wider context, decide. It protects the quality of your work and your reputation for reliability.",
        },
        {
          id: "aft-m2-q4",
          prompt: "A colleague needs a full market report by Friday, which you can't deliver. Which response is an example of 'yes, but less'?",
          options: [
            "\"I can't do the full report by Friday, but I can give you the three key findings and the headline numbers.\"",
            "\"I can do the full report by next Wednesday.\"",
            "\"Speak to Nadia; she handles market reports.\"",
            "\"I'll do it if my manager lets me drop the budget review.\"",
          ],
          correctIndex: 0,
          explanation: "'Yes, but less' offers a reduced scope that delivers most of the value within the original deadline. The other options are 'yes, but later', 'no, with a pointer' and 'yes, if something else moves'.",
        },
      ],
    },
    // ───────────────────────── MODULE 3 ─────────────────────────
    {
      id: "following-through",
      title: "Following Through",
      summary:
        "Good intentions don't survive a busy week without a system. This module shows you how to capture and track every commitment, review them weekly, and spot slippage early enough to renegotiate before you let anyone down.",
      lessons: [
        {
          id: "a-system-for-commitments",
          title: "A simple system for tracking commitments",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Memory is a poor place to store commitments. Research on attention consistently finds that people can hold only a handful of items in working memory at once, and that unfinished tasks tend to nag at us without actually getting done. If your commitments live in your head, a scattered inbox and a few sticky notes, some of them will be lost.

The solution isn't complicated software. It's a simple system with three parts: **capture** everything, keep it in **one trusted list** and **review** it regularly.`,
            },
            {
              type: "framework",
              title: "Capture, consolidate, review",
              steps: [
                { name: "Capture immediately", description: "Write down every commitment the moment you make it: in a meeting, on a call, in the corridor. Use whatever is quickest: a notebook, a notes app or an email to yourself." },
                { name: "Consolidate into one list", description: "At least once a day, move everything you've captured into a single master list or task tool. One list, not five. Include who it's for and the date promised." },
                { name: "Track what others owe you", description: "Keep a separate 'waiting for' section listing commitments others have made to you, with dates. This is the foundation for follow-up." },
                { name: "Review weekly", description: "Once a week, go through the whole list. Is everything still accurate? Is anything at risk? What needs renegotiating now, while there's still time?" },
                { name: "Plan daily", description: "Each morning, pick the three to five commitments that matter most today and block time to deliver them." },
              ],
            },
            {
              type: "table",
              caption: "Example: a weekly commitment list",
              headers: ["Commitment", "For", "Due", "Status"],
              rows: [
                ["Send revised price list for Gauteng stores", "Regional manager", "Tue 10 am", "Done"],
                ["Review contract clauses 4 to 7 and mark up concerns", "Legal (Ayesha)", "Wed", "On track"],
                ["Draft Q3 promotions calendar", "Marketing head", "Thu", "At risk: waiting for stock data"],
                ["Call back Kumalo Builders about credit limit", "Customer", "Today 3 pm", "Not started"],
                ["Waiting for: stock data from planning team", "Me (from Tumi)", "Was due Mon", "Overdue: chase today"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "The weekly review is the system",
              md: `Most people who try a task list stop using it within weeks, and the reason is almost always that they skipped the weekly review. Without it, the list goes stale and stops being trusted. Book 30 minutes in your calendar every Friday afternoon or Monday morning and treat it like a meeting with your most important client.`,
            },
            {
              type: "scenario",
              title: "The scattered week",
              situation: `Nomvula is a key account manager at a beverage distributor. On Monday she has client meetings, a team call, four WhatsApp requests and 60 emails. By Wednesday, she has a vague sense that she promised a client, Lekker Liquors, "some information" but can't remember what. She asks you, a colleague, for advice.`,
              question: "What's the most useful advice?",
              options: [
                {
                  text: "Call Lekker Liquors, apologise and ask them to remind her what she promised. Then start capturing every commitment in one list as she makes it, with a weekly review.",
                  feedback: `Best answer. Being honest with the client fixes the immediate problem: it's better to ask than to guess or stay silent. The longer-term fix is the system: capture in the moment, one list, weekly review. Without that, this will keep happening.`,
                  quality: "best",
                },
                {
                  text: "Search her emails and messages until she finds the commitment.",
                  feedback: `This might work, but it could take a long time and may not succeed if the promise was made verbally in a meeting. It also does nothing to stop the same thing happening next week.`,
                  quality: "ok",
                },
                {
                  text: "Wait for the client to follow up; if it was important, they'll ask.",
                  feedback: `This leaves the client waiting and hoping. If they do follow up, Nomvula will look disorganised. If they don't, they may quietly conclude she's unreliable, which is worse for a key account manager whose job depends on trust.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "aft-system-audit",
              prompt: "Where do your commitments currently live? List every place (email, notebook, chat, memory). What would it take to bring them into one trusted list?",
            },
            {
              type: "takeaways",
              items: [
                "Don't rely on memory: capture every commitment the moment you make it.",
                "Consolidate into one trusted list, including what others owe you.",
                "The weekly review keeps the system trustworthy; without it, lists go stale and are abandoned.",
                "Each morning, choose the three to five commitments that matter most and block time for them.",
              ],
            },
          ],
        },
        {
          id: "early-warning-and-renegotiation",
          title: "Early warning and renegotiation",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Even with a good system, some commitments will slip. A supplier is late, a colleague is off sick, a more urgent priority lands on your desk. The question isn't whether things will slip, but **what you do when they start to**.

There is a strong temptation to stay quiet and try to catch up. It feels more professional than admitting a problem. In practice, it's the opposite. Silence removes the other person's options. Early warning gives them time to adjust: to move a meeting, find another resource or set different expectations with their own stakeholders.`,
            },
            {
              type: "framework",
              title: "The early-warning message",
              intro: "When a commitment is at risk, a short message with these four parts protects trust.",
              steps: [
                { name: "State the issue plainly", description: "'The pricing analysis I promised for Thursday is at risk.' No long preamble, no excuses up front." },
                { name: "Give the reason briefly", description: "'Finance's month-end data won't be ready until Wednesday night.' One sentence is enough." },
                { name: "Offer options", description: "'I can give you a draft based on last month's data on Thursday, or the full version on Monday.'" },
                { name: "Ask what works best", description: "'Which is more useful for your meeting?' Let the other person choose based on what they need." },
              ],
            },
            {
              type: "text",
              md: `### When to raise the flag

A useful rule: **raise it as soon as you believe there's a real chance you'll miss**, not when you're certain. If your honest assessment is "maybe 50/50", that's the moment. Waiting for certainty usually means waiting until the deadline is upon you.

### Worked example: the cost of waiting

Siyabonga, a procurement officer at a construction company, knew on Monday that a steel supplier would probably deliver three days late. He hoped they'd catch up and said nothing. On Thursday, the site manager discovered the delay when the delivery didn't arrive. A crew of 12 stood idle for a day and a half at about R4,800 per worker per day, and a crane hire booked for the steel installation had to be rescheduled at a R22,000 cancellation fee.

Total cost: (12 × R4,800 × 1.5) + R22,000 = R86,400 + R22,000 = **R108,400**. If Siyabonga had warned the site manager on Monday, the crew could have been redeployed and the crane rebooked at no charge.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Renegotiation builds trust",
              md: `Counter-intuitively, people who renegotiate early are often seen as *more* reliable, not less. Their colleagues learn that a commitment from them is either delivered or flagged in good time, so they never have to worry. That predictability is what trust is made of.`,
            },
            {
              type: "scenario",
              title: "The slipping report",
              situation: `You promised your regional director a customer churn report by Friday for a board presentation the following Tuesday. It's Wednesday morning, and the data team has just told you the extract you need has errors and won't be fixed until Monday. You could produce a version using last quarter's data, which is about 80% as useful.`,
              question: "What's the best course of action?",
              options: [
                {
                  text: "Keep quiet and hope the data team fixes it sooner; mention it on Friday if it's still a problem.",
                  feedback: `By Friday, the director will have lost two days in which they could have adjusted their board preparation. If the report then arrives late or incomplete on Monday, they're under pressure the day before the board meeting. Silence turns a manageable problem into a crisis.`,
                  quality: "poor",
                },
                {
                  text: "Message the director today: explain the data issue, offer a Friday version on last quarter's data or the full version on Monday, and ask which works better for the board.",
                  feedback: `Best answer. You give early warning while there's still time to plan, offer realistic options and let the director choose based on what the board needs. Either way, they won't be surprised, and you remain someone they can trust.`,
                  quality: "best",
                },
                {
                  text: "Deliver the version based on last quarter's data on Friday without mentioning the issue.",
                  feedback: `You've met the deadline, but the director may present outdated numbers to the board without knowing it. If anyone asks about recent trends, they'll be caught out. Meeting the date isn't the same as meeting the need. Always flag material limitations.`,
                  quality: "poor",
                },
                {
                  text: "Escalate the data team's error to their manager so it gets fixed faster.",
                  feedback: `Pushing for a faster fix may help, but it doesn't replace telling the director. If the escalation doesn't work, you're back to a late surprise. Do both: warn the director now, and see if the fix can be accelerated.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Things will slip; what matters is how early you tell people.",
                "Raise the flag when there's a real chance of missing, not when you're certain.",
                "An early-warning message states the issue, gives a brief reason, offers options and asks what works best.",
                "Meeting a deadline with a weaker deliverable is not the same as meeting the need; always flag material limitations.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "aft-m3-q1",
          prompt: "What is the main purpose of a weekly review of your commitments list?",
          options: [
            "To impress your manager with a long list",
            "To delete tasks you no longer feel like doing",
            "To report your hours to HR",
            "To keep the list accurate and trusted, and spot at-risk commitments while there's time to act",
          ],
          correctIndex: 3,
          explanation: "Without a regular review, lists go stale and people stop trusting them. The review is also when you notice commitments at risk early enough to renegotiate.",
        },
        {
          id: "aft-m3-q2",
          prompt: "A crew of eight is idle for two days because of an unflagged delivery delay, at R5,000 per worker per day. A R15,000 equipment cancellation fee is also charged. What was the cost of the late warning?",
          options: ["R80,000", "R95,000", "R55,000", "R40,000"],
          correctIndex: 1,
          explanation: "8 × R5,000 × 2 = R80,000 in idle labour, plus R15,000 = R95,000. An early warning could have allowed the crew to be redeployed and the equipment rebooked.",
        },
        {
          id: "aft-m3-q3",
          prompt: "When should you warn someone that a commitment is at risk?",
          options: [
            "As soon as there's a real chance you'll miss it",
            "Only once you're certain you'll miss it",
            "On the due date",
            "Only if they ask about progress",
          ],
          correctIndex: 0,
          explanation: "Waiting for certainty usually means waiting until the deadline, when the other person has no options left. Early warning, even when uncertain, gives them time to adjust.",
        },
        {
          id: "aft-m3-q4",
          prompt: "Why should you keep a 'waiting for' section in your commitments list?",
          options: [
            "To record who to blame if things go wrong",
            "To reduce the length of your own task list",
            "To track what others have promised you, so you can follow up before their delay becomes your missed commitment",
            "Because your manager requires it",
          ],
          correctIndex: 2,
          explanation: "Many of your commitments depend on input from others. Tracking those dependencies lets you follow up early and protect your own promises.",
        },
      ],
    },
    // ───────────────────────── MODULE 4 ─────────────────────────
    {
      id: "accountability-with-others",
      title: "Accountability with Others",
      summary:
        "Accountability is a two-way street. This module covers following up on commitments made to you, holding fair and specific accountability conversations, owning your own mistakes, and building habits that make a whole team reliable.",
      lessons: [
        {
          id: "holding-others-accountable",
          title: "Holding others accountable, fairly",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Your follow-through often depends on other people's. A colleague's late input becomes your late report. A supplier's error becomes your customer's complaint. So part of being accountable is being willing to follow up, and when necessary to have a direct conversation about a missed commitment.

Many people avoid this. They worry about seeming pushy or damaging the relationship, so they let things slide, quietly do the work themselves or complain to others instead. All three make the problem worse. The colleague never learns there's an issue, and resentment grows.`,
            },
            {
              type: "text",
              md: `### Follow up before the deadline, not after

The kindest follow-up is a light one **before** the due date: "Just checking you've still got what you need for Thursday's figures?" It's a reminder, an offer of help and an early warning system in one. It feels natural, not accusatory, and it catches most problems before they become misses.

### When a commitment is missed

If a commitment is missed without warning, raise it promptly, privately and specifically. Avoid generalisations ("you're always late") and assumptions about motives ("you obviously don't care about this project"). Stick to what happened and its effect.`,
            },
            {
              type: "framework",
              title: "The accountability conversation",
              intro: "A simple structure for raising a missed commitment respectfully and productively.",
              steps: [
                { name: "Expectation", description: "Recall the commitment neutrally: 'We agreed you'd send the stock figures by Monday midday.'" },
                { name: "Observation", description: "State what happened, factually: 'They arrived Wednesday afternoon, and I didn't hear in advance that they'd be late.'" },
                { name: "Impact", description: "Explain the consequence: 'That meant the regional forecast went to the director two days late, and she had to delay her supplier call.'" },
                { name: "Inquiry", description: "Ask, and genuinely listen: 'What happened?' There may be a reason you don't know about, such as a system issue or a competing priority from their manager." },
                { name: "Agreement", description: "Agree what will happen next time: 'Can we agree that if the figures are at risk, you'll let me know by Friday so I can plan around it?'" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The conversation in practice",
              md: `Yusuf, a finance manager in Cape Town, had a team member, Megan, who had missed two reconciliation deadlines. Instead of a general warning, he used the structure: "We agreed the debtor reconciliation would be done by the third working day. This month and last it was the sixth. That pushed back the management accounts and the CFO raised it with me. What's getting in the way?" Megan explained she was spending her first two days each month fixing coding errors from the branches. Yusuf raised the coding problem with the branch managers, and the deadline was met the following month. The real issue would never have surfaced through a warning.`,
            },
            {
              type: "scenario",
              title: "The repeat offender",
              situation: `You lead a team of six in a call-centre quality department in East London. Kabelo, an experienced and well-liked analyst, has missed his weekly quality report deadline three times in the past month. Each time, other team members quietly covered for him. Two of them have now complained to you privately.`,
              question: "What's your best approach?",
              options: [
                {
                  text: "Send a team-wide email reminding everyone of the importance of meeting deadlines.",
                  feedback: `This avoids an awkward one-to-one conversation, but it's indirect and unfair. Kabelo may not realise it's aimed at him, and the colleagues who've been meeting deadlines feel reprimanded for something they didn't do. Address the specific issue with the specific person.`,
                  quality: "poor",
                },
                {
                  text: "Meet Kabelo privately, set out the expectation, what's happened and its impact on the team, ask what's going on and agree a plan, including what he'll do if a deadline is at risk.",
                  feedback: `Best answer. A private, specific conversation respects Kabelo and gives him a chance to explain. There may be a workload or personal issue you're unaware of. Agreeing an early-warning commitment protects the team from having to cover silently again.`,
                  quality: "best",
                },
                {
                  text: "Reassign the weekly report to someone more reliable.",
                  feedback: `This might solve the immediate problem, but it skips understanding why Kabelo is missing deadlines and gives him no chance to fix it. It also signals to the team that missing deadlines gets you lighter work. Reassignment may be right later, but only after a direct conversation.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Follow up lightly before deadlines; it catches most problems early without seeming accusatory.",
                "When a commitment is missed, raise it promptly, privately and specifically.",
                "Use expectation, observation, impact, inquiry and agreement to keep the conversation fair and productive.",
                "Listen for system causes: missed commitments often point to problems the person can't fix alone.",
              ],
            },
          ],
        },
        {
          id: "owning-mistakes",
          title: "Owning mistakes and recovering well",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Everyone makes mistakes at work. What distinguishes trusted professionals is not a perfect record but how they respond when something goes wrong. A well-handled mistake can actually *increase* trust, because it shows people how you behave under pressure.

The instinct when you've made a mistake is often to minimise it, explain it away or hope nobody notices. Each of these is understandable and each is damaging. Minimising makes people wonder what else you're understating. Excuses sound like blame-shifting. And hoping nobody notices is a gamble that rarely pays off, because when the mistake is discovered by someone else, the cover-up does more harm than the original error.`,
            },
            {
              type: "framework",
              title: "Owning a mistake: the four Rs",
              steps: [
                { name: "Recognise", description: "Acknowledge the mistake quickly and plainly, without minimising: 'I sent the client the wrong version of the proposal, with our internal margin notes.'" },
                { name: "Regret", description: "Apologise sincerely and briefly. Focus on the impact on the other person, not on how bad you feel." },
                { name: "Repair", description: "Say what you've already done or will do to fix the immediate problem: 'I've called the client, explained it was the wrong file and sent the correct version.'" },
                { name: "Reduce recurrence", description: "Explain what you'll change so it doesn't happen again: 'I'm now naming final files clearly and checking the attachment before sending anything to a client.'" },
              ],
            },
            {
              type: "text",
              md: `### Telling your manager

Tell your manager about significant mistakes **before** they hear from someone else, and ideally bring the repair already in motion. Compare these two openings:

- "Um, there might be a bit of an issue with the Kumalo account..."
- "I need to flag a mistake. I approved a credit limit increase for Kumalo Builders to R500,000 instead of R50,000. I spotted it this morning, reversed it, and confirmed with the customer that no orders were placed against it. I've also asked for a second sign-off on limit changes above R100,000."

The second version is uncomfortable to say, but it shows control and judgement. Most managers will respect it. Many will also remember it when they decide whom to trust with more responsibility.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "The non-apology",
              md: `Phrases like "mistakes were made", "I'm sorry if you were upset" or "I apologise, but the system was confusing" undermine the apology. They avoid ownership or shift blame. A real apology is short and owns the action: "I made an error, I'm sorry for the trouble it caused, and here's what I've done about it."`,
            },
            {
              type: "scenario",
              title: "The pricing error",
              situation: `You're a sales administrator at a wholesale stationery supplier in Bloemfontein. You realise you loaded a 15% discount, instead of 5%, for a large school customer at the start of the term. Over three weeks they've placed orders worth R240,000, so the company has given away about R24,000 in extra discount. Nobody else has noticed yet.`,
              question: "What should you do?",
              options: [
                {
                  text: "Quietly correct the discount to 5% from today and say nothing, since the past orders can't easily be changed.",
                  feedback: `This fixes future orders but hides a R24,000 loss and leaves the company exposed if the customer queries the sudden price change. If the error is discovered later in an audit or by the customer, the cover-up will do far more damage to your reputation than the mistake itself.`,
                  quality: "poor",
                },
                {
                  text: "Tell your manager today: what happened, the R24,000 impact, that you've corrected the setting for future orders, and suggest options for the customer conversation and a check to prevent it recurring.",
                  feedback: `Best answer. You own the mistake promptly, quantify it, show the repair already under way and propose prevention. How to handle the customer (absorb the cost, or explain and agree a way forward) is a commercial decision your manager should make with you. This is how trust is built after an error.`,
                  quality: "best",
                },
                {
                  text: "Contact the customer directly to explain the error and ask them to pay the difference.",
                  feedback: `Owning the mistake is good, but contacting a large customer about R24,000 without involving your manager takes a commercial and relationship decision out of the hands of the people who should make it. The company might prefer to absorb the cost to protect the account. Escalate first, then agree the approach together.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "aft-owning-mistake",
              prompt: "Recall a mistake you made at work. How did you handle it? Using the four Rs, how would you handle it now?",
            },
            {
              type: "takeaways",
              items: [
                "How you handle a mistake matters more to trust than the mistake itself.",
                "Use the four Rs: recognise, regret, repair and reduce recurrence.",
                "Tell your manager about significant mistakes before they hear from someone else, with the repair already in motion.",
                "Avoid non-apologies that minimise or shift blame; keep it short and own the action.",
              ],
            },
          ],
        },
        {
          id: "building-an-accountable-team",
          title: "Building an accountable team",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Individual habits matter, but accountability is also shaped by the environment. In some teams, commitments are routinely kept and problems are raised early. In others, deadlines are seen as suggestions and bad news is hidden. The difference usually comes down to a few visible practices and, above all, how the leader reacts when things go wrong.

You don't need to be a manager to influence this. Any team member can model clear commitments, early warnings and a constructive response to mistakes, and others tend to follow.`,
            },
            {
              type: "framework",
              title: "Team practices that build accountability",
              steps: [
                { name: "Visible commitments", description: "Keep team actions in a shared, visible place, such as a simple tracker reviewed in the weekly meeting. What's visible gets done." },
                { name: "A short weekly check-in", description: "Each person briefly covers what they committed to last week, what they delivered and what's at risk. Ten to fifteen minutes is enough." },
                { name: "Celebrate early warnings", description: "Thank people publicly when they flag a risk early. This is the single strongest signal that bad news is welcome." },
                { name: "Separate the problem from the person", description: "When things go wrong, start with 'what happened and how do we fix it?', not 'whose fault is this?'" },
                { name: "Leaders go first", description: "Leaders who openly admit their own missed commitments and mistakes make it safe for everyone else to do the same." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Shoot the messenger, lose the message",
              md: `If someone raises a problem and is criticised for it, everyone on the team learns to stay quiet. The next problem will be discovered later, when it is bigger and more expensive. A leader's reaction to bad news, especially the first time, shapes team behaviour more than any policy.`,
            },
            {
              type: "scenario",
              title: "The first bad news",
              situation: `You've recently been promoted to team leader in the accounts payable team of a retail group in Johannesburg. In your first weekly check-in, a junior clerk, Zanele, says nervously that she has found a batch of 40 supplier invoices, worth about R380,000, that were never captured last month. Some suppliers may charge late-payment interest. The rest of the team is watching your reaction.`,
              question: "How do you respond in the meeting?",
              options: [
                {
                  text: "Thank Zanele for raising it, say you'll work with her straight after the meeting to prioritise the invoices and contact affected suppliers, and look at how they were missed later.",
                  feedback: `Best answer. Your first reaction to bad news as a new leader sets the tone for the team. Thanking Zanele publicly shows that raising problems is welcome. Fixing the immediate issue first, and investigating the cause later without blame, gets the right result and builds the culture you want.`,
                  quality: "best",
                },
                {
                  text: "Ask who was responsible for capturing those invoices last month.",
                  feedback: `Finding the cause matters, but asking 'who?' in front of the team, as your first response, signals that problems lead to blame. Everyone will notice, and the next problem may not be raised at all. Fix first, then look at the process privately.`,
                  quality: "poor",
                },
                {
                  text: "Note it and say you'll discuss it with Zanele privately after the meeting.",
                  feedback: `Taking the details offline is reasonable, but without thanking Zanele or signalling that raising it was the right thing to do, the team may read your reaction as disapproval. A brief public acknowledgement costs nothing and sends an important message.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Team accountability is shaped by visible practices and, above all, by how leaders react to problems.",
                "Make commitments visible and review them in a short weekly check-in.",
                "Thank people for early warnings; punishing messengers teaches everyone to hide problems.",
                "Leaders who admit their own mistakes make it safe for others to do the same.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "aft-m4-q1",
          prompt: "A colleague has missed a deadline for the second time. Which opening line best follows the accountability conversation structure?",
          options: [
            "\"You're always late with this. What's going on?\"",
            "\"I don't think you care about this project.\"",
            "\"We agreed the figures would be ready by Monday. They came on Wednesday, which delayed the forecast. What happened?\"",
            "\"Everyone has been talking about your deadlines.\"",
          ],
          correctIndex: 2,
          explanation: "It recalls the expectation, states the observation factually, explains the impact and asks an open question. The other options generalise, assume motives or bring in third-party gossip.",
        },
        {
          id: "aft-m4-q2",
          prompt: "Which response best owns a mistake?",
          options: [
            "\"Mistakes were made with the client file.\"",
            "\"I'm sorry if the client was upset, but the system is confusing.\"",
            "\"There may be a small issue with the client file.\"",
            "\"I sent the wrong file to the client. I'm sorry. I've sent the correct one, and I now double-check attachments before sending.\"",
          ],
          correctIndex: 3,
          explanation: "This covers all four Rs: it recognises the error, expresses regret, describes the repair and explains how recurrence will be reduced. The others minimise, deflect or avoid ownership.",
        },
        {
          id: "aft-m4-q3",
          prompt: "As a new team leader, what's the most powerful thing you can do to encourage people to raise problems early?",
          options: [
            "Thank people publicly when they raise problems or risks early",
            "Introduce penalties for missed deadlines",
            "Ask for written incident reports for every problem",
            "Hold monthly reviews of everyone's performance",
          ],
          correctIndex: 0,
          explanation: "The leader's reaction to bad news shapes team behaviour more than any policy. Thanking people for early warnings signals that raising problems is safe and valued.",
        },
        {
          id: "aft-m4-q4",
          prompt: "In an accountability conversation, why is the 'inquiry' step important?",
          options: [
            "It gives you time to prepare a warning",
            "It may reveal a system cause, such as a competing priority or a process problem, that the person can't fix alone",
            "It lets you find out who else to blame",
            "It is a legal requirement",
          ],
          correctIndex: 1,
          explanation: "Asking 'what happened?' and genuinely listening often uncovers obstacles you didn't know about. Fixing those removes the cause rather than just the symptom.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "aft-final-q1",
        prompt: "A customer complains that a refund promised two weeks ago hasn't arrived. You logged the request; finance processes refunds. What is the most accountable response?",
        options: [
          "Explain that finance handles refunds and give the customer their number",
          "Apologise, find out the status yourself and call the customer back by a specific time today",
          "Tell the customer refunds can take up to 30 days",
          "Escalate to your manager and close the call",
        ],
        correctIndex: 1,
        explanation: "To the customer, you represent the organisation. Owning the outcome and making a specific, short-term commitment rebuilds trust. Pointing to internal departments doesn't solve their problem.",
      },
      {
        id: "aft-final-q2",
        prompt: "Over two weeks, Ayanda made 40 commitments: 28 delivered as promised, 4 renegotiated in advance and 8 missed without warning. What is her say-do ratio, and what is the most likely way to improve it?",
        options: [
          "70%; work longer hours",
          "80%; capture every commitment in one list and review it weekly",
          "80%; make fewer commitments to customers",
          "90%; it is already excellent",
        ],
        correctIndex: 1,
        explanation: "(28 + 4) ÷ 40 = 80%. Most silent misses come from forgotten or vague commitments, which a capture system and weekly review address directly. Longer hours don't fix forgetting.",
      },
      {
        id: "aft-final-q3",
        prompt: "At the end of a meeting, the chair says, 'Great, everyone knows what to do.' What is the best thing you can do?",
        options: [
          "Trust that everyone does know",
          "Send a summary a week later",
          "Ask the group to confirm who will do what by when before leaving, and offer to circulate it",
          "Take on all the actions yourself to be safe",
        ],
        correctIndex: 2,
        explanation: "Agreeing owners, deliverables and dates while everyone is in the room prevents the most common cause of dropped actions. A prompt written summary reinforces it.",
      },
      {
        id: "aft-final-q4",
        prompt: "Your manager asks for 'a quick update on the Nedwell account'. You're unsure whether she wants a two-line status or a full account review. What should you do?",
        options: [
          "Ask briefly what it's for and when she needs it, then play back what you'll deliver",
          "Prepare the full account review to be safe",
          "Send a two-line status and wait to see if she wants more",
          "Ask a colleague what she usually means",
        ],
        correctIndex: 0,
        explanation: "A brief clarifying question about purpose and timing, followed by a one-sentence playback, ensures you deliver the right thing. Guessing risks wasted effort or a mismatched deliverable.",
      },
      {
        id: "aft-final-q5",
        prompt: "A peer asks you to review a 40-page document by tomorrow. You can't do it properly. Which is the best 'yes, but less' response?",
        options: [
          "\"I'll review it by next Tuesday.\"",
          "\"Ask Lunga; he's better at this.\"",
          "\"I'll try to get to it tonight.\"",
          "\"I can't review all 40 pages by tomorrow, but I can review the executive summary and the financials, which are probably most important. Would that help?\"",
        ],
        correctIndex: 3,
        explanation: "'Yes, but less' offers the highest-value part within the original deadline. 'I'll try' is a vague commitment that sets up disappointment.",
      },
      {
        id: "aft-final-q6",
        prompt: "On Monday, you realise there's about a 50% chance you'll miss Thursday's deadline for a client proposal. When should you tell your manager?",
        options: [
          "Thursday morning, if it's clear by then",
          "Only if you actually miss it",
          "Now, with the reason and options",
          "Wednesday afternoon, after trying to catch up",
        ],
        correctIndex: 2,
        explanation: "Raise the flag when there's a real chance of missing, not when you're certain. Telling your manager on Monday gives them time to adjust, add help or manage the client's expectations.",
      },
      {
        id: "aft-final-q7",
        prompt: "A team member misses deadlines repeatedly. In a private conversation, they explain that their other manager on a shared project keeps pulling them into urgent work. What's the best next step?",
        options: [
          "Issue a formal warning, since deadlines are deadlines",
          "Tell them to say no to the other manager",
          "Reassign their work to someone else",
          "Speak with the other manager to agree priorities, and agree with the team member how they'll flag conflicts early",
        ],
        correctIndex: 3,
        explanation: "The inquiry step has revealed a system cause: conflicting priorities between two managers. That conflict needs to be resolved between the managers, combined with an early-warning agreement.",
      },
      {
        id: "aft-final-q8",
        prompt: "You approve a supplier payment twice by mistake, overpaying R65,000. You notice it before anyone else. What is the best first action?",
        options: [
          "Tell your manager now, explain what happened, what you've done to recover the money and how you'll prevent it recurring",
          "Contact the supplier quietly and ask for a refund without telling anyone",
          "Wait for the month-end reconciliation to pick it up",
          "Adjust next month's payment to the supplier without telling anyone",
        ],
        correctIndex: 0,
        explanation: "Prompt, honest disclosure with repair in motion builds trust. Hidden fixes create audit risks and, if discovered, damage your reputation far more than the original mistake.",
      },
      {
        id: "aft-final-q9",
        prompt: "A key supplier tells you on Tuesday that a delivery due Friday will be late. Your client depends on it. Which message to the client is best?",
        options: [
          "Wait until Friday in case the supplier catches up",
          "\"There may be some delays this week.\"",
          "\"Our supplier has told us Friday's delivery will be late. We can deliver 60% on Friday and the rest Tuesday, or the full order Monday. Which works better for you?\"",
          "\"Unfortunately our supplier has let us down, so the delivery is late.\"",
        ],
        correctIndex: 2,
        explanation: "This states the issue plainly, gives a brief reason, offers options and lets the client choose. Blaming the supplier or being vague doesn't help the client plan.",
      },
      {
        id: "aft-final-q10",
        prompt: "Which of these is the strongest example of a clear commitment?",
        options: [
          "\"Thandi will send the signed lease and deposit confirmation to the landlord by 12 pm Friday and confirm receipt with them.\"",
          "\"We'll get the lease sorted before the end of the month.\"",
          "\"Someone will send the lease over.\"",
          "\"I'll look into the lease issue.\"",
        ],
        correctIndex: 0,
        explanation: "It names one owner, a specific deliverable, a time and a definition of done. The others lack an owner, a date or a concrete deliverable.",
      },
      {
        id: "aft-final-q11",
        prompt: "In a team meeting, a colleague admits they missed a client deadline. The team leader responds, 'How could you let this happen?' What's the most likely long-term effect on the team?",
        options: [
          "Team members will become more reliable out of fear",
          "Team members will be less likely to raise problems early, so issues will surface later and cost more",
          "No effect, since it was only one comment",
          "The colleague will improve and others won't be affected",
        ],
        correctIndex: 1,
        explanation: "How leaders react to bad news shapes team behaviour. Public blame teaches people to hide problems, which means they surface later, when they are bigger and more expensive to fix.",
      },
      {
        id: "aft-final-q12",
        prompt: "You told your director you'd deliver a market analysis by Friday. On Wednesday, data problems mean you can only provide a version based on older data. What is the best approach?",
        options: [
          "Deliver the older-data version on Friday without comment",
          "Say nothing and deliver the full version late",
          "Ask a colleague to finish it for you",
          "Tell the director now, explain the limitation, and offer the older-data version Friday or the full version later, letting them choose",
        ],
        correctIndex: 3,
        explanation: "Meeting the date with a weaker deliverable isn't the same as meeting the need. Early warning, a clear explanation of the limitation and options let the director choose what works best for their purpose.",
      },
    ],
  },
};

export default course;
