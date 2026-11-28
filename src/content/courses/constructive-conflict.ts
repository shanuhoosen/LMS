import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "constructive-conflict",
  description: `Most teams have too little of the right kind of conflict and too much of the wrong kind. Important disagreements about strategy, priorities and risk go unspoken because people fear damaging relationships, so weak decisions get waved through. Meanwhile, small frictions about tone, credit and workload fester into resentment that drains energy and drives good people out. The organisations that make the best decisions are not the ones with the least conflict. They are the ones that have learnt to disagree well.

**Constructive Conflict** is an intermediate course for professionals and managers who want to turn disagreement into better decisions instead of damaged relationships. You will learn to tell productive task conflict from destructive personal conflict, understand your own default conflict style and when to change it, and prepare for difficult conversations by separating facts from the story you've built around them. You will practise opening a tough conversation in the first sixty seconds, challenging a senior colleague's idea without undermining them, and staying composed when the other person gets defensive or angry.

Every module includes realistic scenarios, from a project lead who keeps missing deadlines to a heated budget meeting and a disagreement with your own manager, where you choose what to say and see the likely consequences. You will leave with practical scripts, a preparation template for hard conversations and a clearer sense of when to push, when to yield and when to bring in help.`,
  outcomes: [
    "Distinguish task conflict that improves decisions from relationship conflict that damages them",
    "Identify your default conflict style and choose a more effective one for each situation",
    "Prepare for a difficult conversation by separating facts, interpretations and feelings",
    "Open hard conversations clearly and respectfully using structured feedback",
    "Disagree productively in meetings and challenge senior colleagues without damaging trust",
    "De-escalate emotional conversations and respond well to defensiveness",
    "Reach clear agreements, repair relationships and know when to involve a third party",
  ],
  audience: [
    "Managers and team leads who need to address performance, behaviour or disagreement",
    "Professionals who tend to avoid conflict and want to speak up more effectively",
    "People who are direct by nature and want their challenge to land better",
    "Project leads working in teams where tensions are slowing delivery",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "rethinking-conflict",
      title: "Rethinking conflict",
      summary: "Understand the difference between task and relationship conflict, why avoiding disagreement is so costly for teams and businesses, and how your personal conflict style shapes the way you respond.",
      lessons: [
        {
          id: "task-and-relationship-conflict",
          title: "Good conflict, bad conflict",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Conflict is any situation where people's goals, views or needs appear to be incompatible. In organisations it is unavoidable: resources are limited, priorities compete and smart people see problems differently. The question is not whether you'll have conflict, but **what kind**, and how you handle it.

Researchers commonly distinguish two types:

- **Task conflict** is disagreement about the work itself: which strategy to pursue, how to interpret the data, what the priorities should be, whether a plan is realistic. Handled well, it improves decisions, because more options and risks get examined.
- **Relationship conflict** is friction about people: personalities, perceived disrespect, values, tone. It tends to reduce trust, information-sharing and performance.

The trouble is that the two easily blur. A sharp challenge to someone's proposal ("This plan won't work") can be heard as a personal attack ("You're not competent"). Once task conflict tips into relationship conflict, people stop listening to the content and start defending themselves.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "The cost of artificial harmony",
              md: "Teams that avoid conflict often look healthy on the surface: meetings are polite and decisions are quick. But concerns get voiced in corridors rather than in the room, and weak plans go unchallenged. Many expensive business failures, from product launches nobody believed in to acquisitions that destroyed value, involved people who had doubts but didn't voice them. Silence is not the same as agreement.",
            },
            {
              type: "text",
              md: `### What makes task conflict productive

Task conflict tends to help when:

1. **There is psychological safety.** People believe they won't be punished or humiliated for speaking up. They can disagree with the boss without fearing for their job.
2. **The focus stays on ideas, not people.** "I'm worried the timeline assumes no supplier delays" rather than "You always underestimate timelines."
3. **The goal is shared.** Everyone is trying to make the best decision for the business, not to win.
4. **There's a way to close.** The disagreement ends in a decision, and people commit to it even if they argued against it.

### The business case

Constructive conflict shows up in outcomes: better decisions (risks surfaced before money is spent), faster learning (problems raised early), higher engagement (people feel their views count) and stronger retention (fewer people leaving over unresolved frustrations). Unresolved relationship conflict, by contrast, has direct costs: management time spent on disputes, absenteeism, resignations, and in some cases grievances and legal costs.`,
            },
            {
              type: "table",
              caption: "Task conflict versus relationship conflict",
              headers: ["", "Task conflict", "Relationship conflict"],
              rows: [
                ["Focus", "Ideas, plans, data, priorities", "Personalities, motives, respect"],
                ["Sounds like", "\"What if demand is lower than forecast?\"", "\"You never listen to anyone else.\""],
                ["Effect when handled well", "Better decisions, more options considered", "Rarely positive; at best, resolved"],
                ["Effect when ignored", "Weak decisions, hidden risks", "Resentment, disengagement, turnover"],
                ["Main skill needed", "Structured debate and decision-making", "Direct, respectful conversation and repair"],
              ],
            },
            {
              type: "scenario",
              title: "The polite planning meeting",
              situation: `You've just joined Mopani Engineering as a project manager. In your first planning meeting, the operations director presents a plan to commission a new plant in nine months. Nobody challenges it. Afterwards, three engineers tell you privately that nine months is "fantasy" given equipment lead times. When you ask why they didn't say so, one shrugs: "There's no point. He doesn't like being questioned."`,
              question: "What is the most constructive step you can take?",
              options: [
                {
                  text: "Tell the director that his engineers think his plan is fantasy.",
                  quality: "poor",
                  feedback: "Relaying private comments in those terms breaks the engineers' confidence, embarrasses the director and turns a task concern into a relationship conflict. It is likely to make people even more reluctant to speak.",
                },
                {
                  text: "Ask the director for time to stress-test the timeline with the engineering team, framed as reducing delivery risk, and run a structured session where each risk is raised and assessed.",
                  quality: "best",
                  feedback: "This creates a safe, legitimate process for task conflict. Framing it as risk reduction aligns with the director's goal of delivering on time, and a structured session lets engineers raise concerns about the plan without having to criticise him personally.",
                },
                {
                  text: "Keep quiet for now; you're new and need to build credibility first.",
                  quality: "ok",
                  feedback: "Building credibility matters, but a nine-month plan that the engineers believe is unrealistic is a serious business risk. Waiting until the delay becomes obvious costs far more. You can raise it tactfully without confronting anyone.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Task conflict (about the work) can improve decisions; relationship conflict (about people) usually harms them.",
                "Task conflict easily tips into relationship conflict when challenge feels personal.",
                "Artificial harmony hides risks; silence is not agreement.",
                "Productive conflict needs psychological safety, a focus on ideas, a shared goal and a way to close.",
              ],
            },
          ],
        },
        {
          id: "conflict-styles",
          title: "Your conflict style",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `People have habitual ways of responding to conflict. A widely used model, the **Thomas–Kilmann conflict modes**, describes five styles based on two dimensions:

- **Assertiveness:** how much you try to satisfy your own concerns.
- **Cooperativeness:** how much you try to satisfy the other person's concerns.

No style is right or wrong in itself. Each fits some situations and not others. The problem comes when you use one style by default, regardless of the situation.`,
            },
            {
              type: "framework",
              title: "Five conflict modes",
              steps: [
                { name: "Competing (high assertiveness, low cooperativeness)", description: "Pursuing your own position firmly. Useful in emergencies, for unpopular but necessary decisions, or when ethics or safety are at stake. Overused, it damages relationships and silences others." },
                { name: "Collaborating (high, high)", description: "Working together to find a solution that fully satisfies both sides. Best for important issues where both sets of concerns matter and there's time to explore. Overused, it can make small decisions slow." },
                { name: "Compromising (moderate, moderate)", description: "Each side gives up something to reach a workable middle. Useful under time pressure or when the stakes are moderate. Overused, it produces mediocre solutions that satisfy nobody." },
                { name: "Avoiding (low, low)", description: "Sidestepping or postponing the issue. Useful when the issue is trivial, emotions need to cool, or someone else is better placed to deal with it. Overused, problems grow and resentment builds." },
                { name: "Accommodating (low assertiveness, high cooperativeness)", description: "Yielding to the other person's concerns. Useful when the issue matters more to them, when you're wrong, or to build goodwill. Overused, your views and your team's interests are neglected." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The same manager, five situations",
              md: `Ayesha manages a customer-service team. Notice how a skilled manager varies her style:

- A team member is about to send customers incorrect refund information. **Competing:** "Stop. Don't send it. We'll fix it first."
- Her team and the billing team disagree on how to handle disputed invoices. **Collaborating:** a workshop to design a process that works for both.
- Two team members both want the same week off in December. **Compromising:** each gets part of the week.
- A colleague makes a mildly irritating comment in a meeting. **Avoiding:** she lets it go.
- A peer feels strongly about the wording of a joint email that Ayesha doesn't care about. **Accommodating:** she accepts his wording.`,
            },
            {
              type: "text",
              md: `### Knowing your default

Most people lean towards one or two styles, shaped by personality, upbringing, culture and past experience. Some cultures and organisations prize directness and debate; others prize harmony and deference to seniority. Neither is better, but if your default doesn't match the situation, you'll get poor results.

Ask yourself:

- When someone disagrees with me in a meeting, what's my first instinct: argue, go quiet, look for a middle ground?
- Which style do I find hardest to use?
- What feedback have I had about how I handle disagreement?

People who default to **avoiding or accommodating** often need to practise assertiveness: stating their view clearly and early. People who default to **competing** often need to practise curiosity: asking questions before advocating.`,
            },
            {
              type: "scenario",
              title: "Choosing a style",
              situation: `You lead a small analytics team. A peer, Thabo Mthembu, wants your team to rebuild a sales dashboard his way, using a format your team believes is harder to maintain. It's a fairly important dashboard, used weekly by regional managers. Thabo feels strongly, and you have a good working relationship that you want to protect. There's no urgent deadline.`,
              question: "Which conflict mode is most appropriate here?",
              options: [
                {
                  text: "Accommodating: build it his way to protect the relationship.",
                  quality: "ok",
                  feedback: "Accommodating protects the relationship in the short term, but your team will be stuck maintaining a design you believe is worse, and the regional managers may suffer. The issue matters enough to both sides to try for a better solution.",
                },
                {
                  text: "Collaborating: explore what Thabo needs from the format and what your team needs for maintainability, then design something that serves both.",
                  quality: "best",
                  feedback: "The issue is important to both sides, the relationship matters and there's time to explore. Collaborating is likely to produce a better dashboard and strengthen the relationship.",
                },
                {
                  text: "Competing: explain that your team are the experts and will build it the maintainable way.",
                  quality: "poor",
                  feedback: "Pulling expert rank may win this round but damages a relationship you value, and you may miss legitimate reasons behind Thabo's preferences, such as what regional managers have asked him for.",
                },
                {
                  text: "Compromising: build half the dashboard his way and half yours.",
                  quality: "poor",
                  feedback: "Splitting the design often produces an inconsistent product that serves nobody well. Compromise suits situations under time pressure or with moderate stakes, not this one.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cc-style",
              prompt: "Which conflict mode do you use most often at work? Think of a recent situation where it didn't serve you well. Which mode would have been better, and what would you have said?",
            },
            {
              type: "takeaways",
              items: [
                "The five modes are competing, collaborating, compromising, avoiding and accommodating.",
                "Each mode fits some situations; problems arise when you use one by default.",
                "Choose based on the importance of the issue, the relationship and the time available.",
                "Avoiders and accommodators often need more assertiveness; competitors often need more curiosity.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cc-m1-q1",
          prompt: "Which statement is an example of task conflict rather than relationship conflict?",
          options: [
            "\"You always take credit for the team's work.\"",
            "\"I don't think you respect my experience.\"",
            "\"I'm not convinced the forecast allows for the new competitor entering the market.\"",
            "\"You're being very negative today.\"",
          ],
          correctIndex: 2,
          explanation: "Task conflict concerns the work: data, plans and assumptions. The other statements are about people's behaviour, motives or attitudes, which tends to create relationship conflict.",
        },
        {
          id: "cc-m1-q2",
          prompt: "A team never disagrees in meetings, but people complain about decisions afterwards. What is this most likely a sign of?",
          options: [
            "Strong team cohesion",
            "Artificial harmony and low psychological safety",
            "Effective decision-making",
            "Too much task conflict",
          ],
          correctIndex: 1,
          explanation: "Silence in the room followed by complaints outside it suggests people don't feel safe disagreeing openly. Concerns are being voiced where they can't improve the decision.",
        },
        {
          id: "cc-m1-q3",
          prompt: "A team member is about to share confidential client data with the wrong client. Which conflict mode is most appropriate?",
          options: [
            "Collaborating",
            "Compromising",
            "Accommodating",
            "Competing",
          ],
          correctIndex: 3,
          explanation: "When there is an immediate risk (here, a data breach), a firm, directive response is appropriate. Collaboration can come later, when you review how it happened.",
        },
        {
          id: "cc-m1-q4",
          prompt: "Someone who usually avoids conflict wants to become more effective. What should they practise most?",
          options: [
            "Stating their view clearly and early, while staying respectful",
            "Letting others make the decisions",
            "Compromising more often",
            "Waiting until they are certain before speaking",
          ],
          correctIndex: 0,
          explanation: "Habitual avoiders typically need more assertiveness. Stating a view early gives it a chance to influence the decision. Waiting for certainty usually means speaking too late or not at all.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "hard-conversations",
      title: "Preparing for and opening hard conversations",
      summary: "Separate facts from the story you've built around them, clarify what you actually want from a conversation, and open it in the first sixty seconds in a way that invites dialogue rather than defence.",
      lessons: [
        {
          id: "preparing-the-conversation",
          title: "Preparing: facts, stories and feelings",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Most difficult conversations go wrong before they start. By the time we decide to raise an issue, we've usually built a story about it: what the other person did, why they did it, and what that says about them. We then walk in and deliver the story as though it were fact. The other person, who has a different story, defends themselves, and the conversation becomes an argument about whose version is right.

Good preparation means **separating what you actually observed from what you've concluded**, and getting clear about what you want.`,
            },
            {
              type: "framework",
              title: "The ladder of inference",
              intro: "This model describes how we move, often in seconds, from observable facts to firm conclusions. Climbing down the ladder helps you check your reasoning.",
              steps: [
                { name: "Observable data", description: "What a camera would record: \"Sam's report arrived on Wednesday; the deadline was Monday.\"" },
                { name: "Selected data", description: "What you noticed and focused on, ignoring other facts (such as Sam's report being thorough)." },
                { name: "Interpretation", description: "The meaning you add: \"Sam didn't prioritise my request.\"" },
                { name: "Assumptions and conclusions", description: "\"Sam doesn't respect deadlines. He doesn't take me seriously.\"" },
                { name: "Beliefs and actions", description: "\"Sam is unreliable.\" You stop giving him important work, and he notices." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Ask three questions before you speak",
              md: `1. **What exactly did I see or hear?** (The facts on the bottom rung.)
2. **What else might explain it?** (At least two alternative explanations: perhaps Sam was given a conflicting priority, or misunderstood the deadline.)
3. **What is my contribution?** (Did I make the deadline clear? Did I check in? Did I change the brief?)

You don't need to abandon your view. You need to hold it as a hypothesis rather than a verdict.`,
            },
            {
              type: "text",
              md: `### Get clear on what you want

Before any difficult conversation, ask: **what do I want for myself, for the other person, for the relationship and for the business?** If the honest answer is "I want him to feel bad" or "I want to win", you're not ready.

Useful outcomes are specific and forward-looking: "I want us to agree how deadlines will work on the next three reports," or "I want to understand why she disagrees with the new process, and to explain my concerns."

### Acknowledge the feelings, including your own

Difficult conversations are difficult because feelings are involved: frustration, hurt, anxiety, embarrassment. Pretending they're not there doesn't work; they leak out in tone and body language. It helps to name your own feelings to yourself beforehand ("I'm frustrated because this made me look unprepared in front of the client"), so you can choose how and whether to express them.

### Check the timing and setting

Choose a private setting, a time when neither of you is rushed, and avoid raising something serious just before a big meeting or late on a Friday. For remote colleagues, use video rather than chat or email. Text strips out tone and invites misreading.`,
            },
            {
              type: "scenario",
              title: "The missed handover",
              situation: `Your colleague Kabelo was supposed to hand over a client account to you before going on leave. You discovered on his first day away that two urgent client requests had been sitting unanswered for a week, and the client complained to your director. You're angry, and you've concluded that Kabelo dumped the account on you without caring about the consequences. He's back tomorrow.`,
              question: "How should you prepare for the conversation?",
              options: [
                {
                  text: "Write down exactly what happened, consider other explanations (such as whether he knew about the requests), think about your own part, and decide what you want to agree for future handovers.",
                  quality: "best",
                  feedback: "This climbs down the ladder of inference, tests your story and focuses the conversation on a useful outcome. You may still need to tell Kabelo the impact was serious, but you'll do it from facts, not a verdict about his character.",
                },
                {
                  text: "Prepare a list of every time Kabelo has let the team down, so you have evidence.",
                  quality: "poor",
                  feedback: "Building a case turns one issue into a character trial. Kabelo will defend himself against the whole list and the specific problem won't get solved.",
                },
                {
                  text: "Let it go; he's just back from leave and the client issue is resolved now.",
                  quality: "ok",
                  feedback: "Avoiding it may feel kinder, but the client complaint was serious and the handover process clearly failed. Without a conversation it will probably happen again, and your frustration will leak out in other ways.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Separate what you observed from the story you've built around it.",
                "Use the ladder of inference to test your conclusions, and consider other explanations.",
                "Acknowledge your own contribution and your feelings before you speak.",
                "Get clear on a specific, forward-looking outcome and choose the right time and setting.",
              ],
            },
          ],
        },
        {
          id: "opening-well",
          title: "Opening well: the first sixty seconds",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The opening of a difficult conversation sets its tone. If the other person feels attacked in the first minute, they'll spend the rest of it defending themselves. If they feel respected and understand what the conversation is about, they're much more likely to engage.

Two common mistakes:

- **The ambush:** launching straight into criticism with no context. "Why did you leave those client requests unanswered?"
- **The fog:** being so indirect that the other person doesn't realise there's a problem. "I just wanted to check in about how handovers are going generally… no big deal."

The goal is to be **clear and kind at the same time**.`,
            },
            {
              type: "framework",
              title: "SBI: situation, behaviour, impact",
              intro: "A widely used structure for raising an issue is SBI. It keeps you on the facts and makes the impact clear without labelling the person.",
              steps: [
                { name: "Situation", description: "When and where it happened, specifically: \"On Tuesday, in the client review meeting…\"" },
                { name: "Behaviour", description: "What the person said or did, in observable terms: \"…when I was presenting the budget, you said 'these numbers are made up' in front of the client.\" Not: \"you were rude\" or \"you undermined me\"." },
                { name: "Impact", description: "The effect on you, the team, the client or the business: \"The client asked me afterwards whether our figures were reliable, and I had to spend an hour reassuring them.\"" },
              ],
            },
            {
              type: "text",
              md: `After SBI, **stop and invite their perspective**: "I'd like to understand what was going on from your side." Then listen. This turns a statement into a conversation, and you'll often learn something that changes your view.

### A full opening

Here's how the elements fit together:

1. **Purpose:** "Kabelo, I'd like to talk about the handover of the Zenith account, because I think we can make the next one smoother."
2. **SBI:** "When I picked up the account last Monday, there were two urgent requests from Zenith from the previous week that hadn't been answered. The client escalated to Nomsa, and we had to apologise."
3. **Your interpretation, held lightly:** "I don't know whether you were aware of them."
4. **Invitation:** "Can you tell me how it looked from your side?"

That takes under a minute, is completely clear about the problem, and leaves room for Kabelo to explain.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Words that escalate",
              md: `Certain words reliably trigger defensiveness. Watch for:

- **Absolutes:** "always", "never", "every time". The other person will find the exception and argue about that instead.
- **Labels:** "lazy", "unprofessional", "aggressive". Describe the behaviour instead.
- **Motive attribution:** "You obviously don't care about…" You can't know their intent.
- **"But":** "You did a great job, but…" cancels the first half. Try "and" or simply separate the points.`,
            },
            {
              type: "scenario",
              title: "Opening the conversation",
              situation: `In last week's leadership meeting, your peer Natasha Ivanova repeatedly interrupted you while you were presenting your team's proposal, and twice finished your sentences with a different conclusion. Two other managers have since asked you whether your proposal "has Natasha's support". You've asked for a coffee with her.`,
              question: "Which opening is most effective?",
              options: [
                {
                  text: "\"Natasha, you were really disrespectful in that meeting and it undermined my proposal.\"",
                  quality: "poor",
                  feedback: "This leads with labels (\"disrespectful\") and a conclusion about impact she may not accept. She is likely to defend herself rather than reflect on her behaviour.",
                },
                {
                  text: "\"Natasha, in last week's leadership meeting, while I was presenting, you came in several times and twice finished my point with a different conclusion. Since then, two managers have asked whether you support the proposal. I'd like to understand your view of it, and talk about how we handle disagreements in those meetings.\"",
                  quality: "best",
                  feedback: "This uses SBI, sticks to observable behaviour and a concrete impact, and invites her perspective on both the proposal and the process. She may have real concerns about the proposal that you need to hear.",
                },
                {
                  text: "\"How do you think last week's meeting went?\"",
                  quality: "ok",
                  feedback: "An open question can work, but on its own it's too vague. Natasha may say \"fine\", leaving you to raise the issue anyway, now with an added sense that you were fishing.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cc-sbi",
              prompt: "Think of an issue you've been putting off raising with someone. Write your opening using purpose, SBI and an invitation. What words did you remove to make it less likely to trigger defensiveness?",
            },
            {
              type: "takeaways",
              items: [
                "Avoid both the ambush and the fog: be clear and kind at the same time.",
                "Use SBI: situation, behaviour, impact.",
                "After stating the issue, stop and invite their perspective.",
                "Avoid absolutes, labels, motive attribution and \"but\".",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cc-m2-q1",
          prompt: "Which statement is on the bottom rung of the ladder of inference?",
          options: [
            "\"She doesn't value my team's work.\"",
            "\"She arrived 20 minutes after the meeting started and didn't comment on our report.\"",
            "\"She's not committed to this project.\"",
            "\"She was deliberately sending a message.\"",
          ],
          correctIndex: 1,
          explanation: "The bottom rung is observable data: what a camera would record. The others are interpretations, conclusions or beliefs built on that data.",
        },
        {
          id: "cc-m2-q2",
          prompt: "In SBI feedback, which is the best description of behaviour?",
          options: [
            "\"You were unprofessional with the client.\"",
            "\"You didn't seem to care about the deadline.\"",
            "\"You were aggressive in the meeting.\"",
            "\"You raised your voice and said 'this is a waste of time' when the client asked for changes.\"",
          ],
          correctIndex: 3,
          explanation: "Behaviour in SBI is observable: words, actions, tone. Labels like \"unprofessional\" or \"aggressive\" and guesses about motive invite debate and defensiveness.",
        },
        {
          id: "cc-m2-q3",
          prompt: "What should you do immediately after describing the situation, behaviour and impact?",
          options: [
            "Stop and invite the other person's perspective.",
            "Explain the consequences if it happens again.",
            "Give several more examples to strengthen your point.",
            "Suggest a solution.",
          ],
          correctIndex: 0,
          explanation: "Inviting their perspective turns your statement into a conversation, and you may learn information that changes your understanding. Solutions come later, ideally developed together.",
        },
        {
          id: "cc-m2-q4",
          prompt: "Before a difficult conversation, you realise your main goal is to make your colleague admit he was wrong. What does this suggest?",
          options: [
            "You're well prepared.",
            "You should raise it by email instead.",
            "You should reframe your goal around a specific, forward-looking outcome.",
            "You should involve your manager.",
          ],
          correctIndex: 2,
          explanation: "A goal of winning or making someone feel bad tends to escalate conflict. A forward-looking outcome (such as agreeing how handovers will work) gives the conversation a constructive purpose.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "disagreeing-productively",
      title: "Disagreeing productively in groups and upwards",
      summary: "Make disagreement a normal, useful part of team decisions through structured debate, and learn to challenge senior colleagues and your own manager in ways that are heard rather than resented.",
      lessons: [
        {
          id: "disagreeing-in-meetings",
          title: "Disagreeing well in meetings",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Meetings are where many important business decisions are made, and where disagreement is most likely to be suppressed. People hold back because they don't want to embarrass a colleague in public, contradict the boss, or be seen as negative. The result is decisions that look unanimous but aren't.

Constructive disagreement in groups depends on two things: **individual skill** (how you disagree) and **team process** (how the group invites and handles disagreement).`,
            },
            {
              type: "framework",
              title: "Disagreeing with an idea, not a person",
              steps: [
                { name: "Acknowledge what's right", description: "Start with genuine agreement where you can: \"I agree we need to move into the Western Cape market this year.\" This signals you share the goal." },
                { name: "Ask a question first", description: "\"How have we allowed for the six-month licensing process?\" Questions invite thinking; statements invite defence." },
                { name: "State your concern specifically", description: "\"My concern is that if licensing takes six months, we'll be paying for the warehouse lease for half a year with no revenue, roughly R1.8 million.\"" },
                { name: "Offer an alternative or a test", description: "\"Could we sign a shorter lease with an option to extend, or start licensing before we commit to the lease?\"" },
                { name: "Commit once decided", description: "If the group decides differently, support the decision openly. \"I've made my case; I'll back the plan.\"" },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Steelmanning",
              md: "Before you argue against someone's idea, try to state it in its strongest form: \"As I understand it, the case for moving now is that the competitor is weak in the region and we'd lose first-mover advantage by waiting. Is that right?\" This shows you've genuinely listened, often reveals that you agree on more than you thought, and makes your counter-argument far more credible.",
            },
            {
              type: "text",
              md: `### Building a team habit of good disagreement

If you lead or chair meetings, you can make disagreement safer and more useful:

- **Ask for dissent explicitly.** "What are the strongest arguments against this?" or "What would make this fail?" Then thank people for answering.
- **Speak last if you're the most senior.** Senior people's views anchor everyone else. Hear others first.
- **Run a pre-mortem.** Ask the team to imagine the project has failed a year from now and write down why. This makes it legitimate to raise risks without seeming negative.
- **Assign a challenger.** Rotate the role of devil's advocate so that challenge is expected, not personal.
- **Separate generating options from deciding.** Debate options thoroughly, then decide, then commit. "Disagree and commit" means you can argue hard before the decision and still back it afterwards.`,
            },
            {
              type: "scenario",
              title: "The enthusiastic pitch",
              situation: `In a management meeting at Sunbird Travel, your colleague Marcus Lee presents an exciting plan to launch a premium travel subscription. The CEO is clearly enthusiastic. You've looked at the numbers and believe the plan assumes a customer conversion rate three times higher than anything the company has achieved. The CEO asks, "Any thoughts before we approve this?"`,
              question: "What is the most constructive thing to say?",
              options: [
                {
                  text: "\"I really like the idea of a premium product, and I think the customer insight is strong. Can I ask how we arrived at the 9% conversion rate? Our best campaign so far reached about 3%. If we're closer to that, the payback period roughly triples. Could we test it with a pilot before full launch?\"",
                  quality: "best",
                  feedback: "This acknowledges the idea's merits, asks a genuine question, states the concern specifically with its business impact, and offers a constructive alternative. It challenges the assumption without attacking Marcus.",
                },
                {
                  text: "\"The numbers don't add up. The conversion rate is unrealistic.\"",
                  quality: "ok",
                  feedback: "You've raised a valid concern, which is important. But the bluntness, in front of an enthusiastic CEO, may put Marcus on the defensive and make it harder for the group to engage with the substance. Adding a question and an alternative would help.",
                },
                {
                  text: "Say nothing in the meeting and email Marcus your concerns afterwards.",
                  quality: "poor",
                  feedback: "The CEO is about to approve the plan. Raising your concern only after the decision means the group decides without critical information, a classic case of artificial harmony.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Disagree with ideas, not people: acknowledge, ask, state your concern, offer an alternative, then commit.",
                "Steelman the other view before you argue against it.",
                "Leaders should ask for dissent, speak last, and use pre-mortems or rotating challengers.",
                "\"Disagree and commit\": argue hard before the decision, support it afterwards.",
              ],
            },
          ],
        },
        {
          id: "challenging-upwards",
          title: "Challenging upwards",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Disagreeing with your own manager, or with someone more senior, feels risky. You might be seen as disloyal, difficult or naive. In some cultures and organisations, open disagreement with seniors is rare and may cause real loss of face.

Yet senior people are often the most starved of honest challenge. The more senior someone is, the more people tell them what they want to hear. A manager who hears your concern early can avoid a costly mistake, and will often value you more for raising it, **if you do it well**.`,
            },
            {
              type: "framework",
              title: "Challenging a senior colleague",
              steps: [
                { name: "Choose the setting", description: "Raise significant concerns privately first, especially if the decision is theirs. Public challenge forces them to defend their position." },
                { name: "Frame it around their goals", description: "\"I know hitting the Q3 launch is important to you, and I want to flag a risk to that.\"" },
                { name: "Bring evidence, not just opinion", description: "Data, examples or customer feedback carry more weight than \"I feel\"." },
                { name: "Ask permission and acknowledge their authority", description: "\"Can I share a concern?\" and \"It's your call, and I'll support whatever you decide.\"" },
                { name: "Offer a way forward", description: "Suggest an option, a test or additional information that would reduce the risk." },
                { name: "Know when to escalate", description: "If a decision would break the law, put people at risk or breach policy, you may need to escalate through formal channels, whatever the relationship cost." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Script: disagreeing with your manager",
              md: `"Priya, can I share a concern about the restructure timeline? I know getting the new structure in place before year-end is important for the budget.

I've looked at the consultation requirements, and if we start in November, we'll be running consultation over the December break when many people are away. That could expose us to procedural challenges and would likely hurt morale.

One option would be to announce the plan in November but start formal consultation in mid-January. We'd still hit the new financial year. It's your call, of course, and I'll support whichever way you decide."`,
            },
            {
              type: "text",
              md: `### Cross-cultural and hierarchical considerations

In more hierarchical cultures, a direct challenge to a senior person, especially in public, may be inappropriate even if the content is right. Options include raising the concern privately, framing it as a question ("How should we handle the consultation timing?"), presenting it as additional information rather than disagreement, or asking a trusted intermediary for advice on how to raise it.

If you're the senior person, remember that people from these backgrounds may not challenge you openly even when they have serious concerns. You need to actively invite it, for example by asking specifically, "What risks do you see?", and protect people when they speak up.

### When your challenge isn't accepted

Sometimes you'll make your case well and the answer will still be no. Unless the issue involves ethics, safety or law, the professional response is usually to accept the decision, support it openly, and stay alert for evidence that would justify revisiting it. Grumbling to colleagues afterwards undermines your credibility and the decision.`,
            },
            {
              type: "scenario",
              title: "The client promise",
              situation: `Your director, Graham Okonkwo, has just told a major client that your team will deliver a system upgrade in four weeks. You know from your planning that six weeks is the realistic minimum without cutting testing. He's now asked you to brief your team on the four-week plan this afternoon.`,
              question: "What is the best way to respond?",
              options: [
                {
                  text: "Brief the team on four weeks as instructed and ask them to work weekends.",
                  quality: "poor",
                  feedback: "Complying without raising the risk sets your team up to fail, risks quality problems for the client and may burn people out. Graham needs to know the real picture before the commitment hardens.",
                },
                {
                  text: "Ask Graham for ten minutes before the briefing, show him the plan, explain what four weeks would require (for example cutting testing or reducing scope) and offer options, such as delivering the core features in four weeks and the rest in six.",
                  quality: "best",
                  feedback: "This raises the concern privately and quickly, uses evidence, links it to his goal (a satisfied client) and offers options he can take back to the client. It respects his authority while giving him the information he needs.",
                },
                {
                  text: "Tell the team that four weeks is Graham's promise, not yours, and that you think it's unrealistic.",
                  quality: "poor",
                  feedback: "Distancing yourself from your manager's commitment in front of your team undermines him and creates a 'them and us' culture. Raise your concern with Graham directly.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Senior people are often starved of honest challenge; raising concerns well is a service.",
                "Challenge privately, frame it around their goals, bring evidence and offer a way forward.",
                "Adapt to hierarchical cultures; if you're senior, actively invite challenge.",
                "If your challenge is declined (and no ethical line is crossed), commit to the decision.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cc-m3-q1",
          prompt: "You're chairing a meeting and are the most senior person present. How can you best encourage honest disagreement?",
          options: [
            "Share your view first to set direction.",
            "Ask for the strongest arguments against the proposal, and share your view last.",
            "Ask everyone to agree before moving on.",
            "Avoid controversial topics.",
          ],
          correctIndex: 1,
          explanation: "Senior people's opinions anchor everyone else's. Inviting counter-arguments explicitly, and speaking last, makes it easier for others to disagree.",
        },
        {
          id: "cc-m3-q2",
          prompt: "What is a pre-mortem?",
          options: [
            "A review held after a project fails.",
            "A meeting to assign blame for past mistakes.",
            "A risk register maintained by the project office.",
            "An exercise in which a team imagines a project has failed and identifies why, before it starts.",
          ],
          correctIndex: 3,
          explanation: "A pre-mortem makes it legitimate to raise risks by asking people to explain a hypothetical failure. It surfaces concerns that people might otherwise keep to themselves.",
        },
        {
          id: "cc-m3-q3",
          prompt: "Your manager is about to make a decision you believe is wrong, though it's not unethical or illegal. What is the best first step?",
          options: [
            "Raise your concern privately, framed around their goals, with evidence and an alternative.",
            "Raise your concern in the next team meeting so everyone can discuss it.",
            "Go to your manager's manager.",
            "Implement the decision without comment.",
          ],
          correctIndex: 0,
          explanation: "Private, evidence-based challenge linked to the manager's goals is most likely to be heard. A public challenge may force them to defend their position, and going over their head damages trust.",
        },
        {
          id: "cc-m3-q4",
          prompt: "You argued against a decision, but the team decided to go ahead. What does \"disagree and commit\" mean in practice?",
          options: [
            "Continue to argue your case until the decision is reversed.",
            "Support the decision only if it starts going well.",
            "Support the decision openly, while staying alert to new evidence.",
            "Tell colleagues privately that you disagreed.",
          ],
          correctIndex: 2,
          explanation: "Once a decision is made, committing to it openly helps it succeed. If new evidence emerges, you can raise it through proper channels. Undermining the decision privately damages trust and results.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "heat-and-resolution",
      title: "Handling heat and reaching resolution",
      summary: "Stay composed when conversations get emotional, respond well to defensiveness and anger, reach clear agreements that stick, repair relationships after conflict, and recognise when to involve a third party.",
      lessons: [
        {
          id: "when-emotions-run-high",
          title: "When emotions run high",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Even well-prepared conversations can become heated. The other person gets defensive, raises their voice, cries, or goes silent. Or you feel your own heart rate climb and the urge to hit back.

Under threat, the brain's alarm system kicks in, and our capacity for careful thinking drops. That's why people say things in an argument that they later regret. You can't stop this response completely, but you can **notice it, slow it down and help the other person do the same**.`,
            },
            {
              type: "framework",
              title: "De-escalating a heated conversation",
              steps: [
                { name: "Notice your own state", description: "Physical signs (tight jaw, faster breathing, heat in the face) tell you you're being triggered. Name it to yourself: \"I'm getting defensive.\"" },
                { name: "Slow down", description: "Speak more slowly and quietly than you feel like doing. Breathe out slowly. Lower volume and pace are contagious." },
                { name: "Acknowledge the emotion", description: "\"I can see this is really frustrating.\" Naming the emotion calmly, without judging it, often reduces its intensity." },
                { name: "Listen and summarise", description: "Let them say what they need to say, then reflect it back: \"So the main issue is that you were given the deadline without being consulted.\" Feeling heard is often what lowers the temperature." },
                { name: "Return to shared purpose", description: "\"We both want this project to succeed. Let's work out what would help.\"" },
                { name: "Pause if needed", description: "If things aren't settling, suggest a break: \"I want to get this right. Can we take fifteen minutes and come back to it?\" Agree a time to resume." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "What not to say",
              md: `- **"Calm down."** It almost always has the opposite effect.
- **"You're overreacting."** It judges their feelings and invites argument.
- **"I understand exactly how you feel."** You probably don't, and it can sound dismissive. "I can see this matters a lot to you" is more credible.
- **"With respect…"** Usually signals the opposite.`,
            },
            {
              type: "text",
              md: `### Responding to defensiveness

When you raise an issue, people often respond defensively: denying, justifying, counter-attacking ("Well, you never give clear briefs either") or changing the subject. This is a normal human reaction to feeling criticised, not necessarily a sign of bad faith.

Useful responses:

- **Don't argue with the defence.** Acknowledge it: "That might be fair. I'm open to talking about how I brief work too."
- **Separate the issues.** "Let's talk about the briefs as well. Can we first finish on the client response times, and then come to that?"
- **Restate your intent.** "I'm not raising this to criticise you; I want us to avoid another client escalation."
- **Get curious.** "Help me understand what made it difficult." Curiosity reduces the feeling of being attacked.

### When someone cries or goes silent

Tears or silence usually signal that the person feels overwhelmed. Don't rush to fill the space or end the conversation abruptly. Offer a moment ("Take your time"), a tissue or water, and the option to pause. Then check whether they'd like to continue now or later.`,
            },
            {
              type: "scenario",
              title: "The counter-attack",
              situation: `You're a team lead raising a concern with a team member, Sipho Nkosi, about errors in his last three client reports. You've used SBI calmly. Sipho responds angrily: "That's rich. You change the brief every other day and then blame me when it's wrong. Maybe look at yourself first." His voice is raised, and you feel your own face getting hot.`,
              question: "What is the best response?",
              options: [
                {
                  text: "\"I don't change the brief every other day. Let's stick to the facts.\"",
                  quality: "poor",
                  feedback: "Arguing with his defence escalates the conflict into a debate about who's to blame. Even if his claim is exaggerated, there may be something in it worth hearing.",
                },
                {
                  text: "Take a breath, then say: \"Okay. It sounds like the changing briefs have been really frustrating. I want to hear about that. Can you give me an example? Then let's look at the reports together.\"",
                  quality: "best",
                  feedback: "You manage your own reaction, acknowledge his emotion and treat his point as information rather than an attack. You also signal that the original issue still needs to be addressed. This gives you the best chance of solving both problems.",
                },
                {
                  text: "\"Let's leave it there for today and talk again when you're calmer.\"",
                  quality: "ok",
                  feedback: "A pause can be wise if things are spiralling, but ending immediately after his counter-attack may feel dismissive and leaves his concern hanging. Try acknowledging first, and pause if it doesn't settle.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Under threat, careful thinking drops; notice your own physical signs of being triggered.",
                "Slow down, acknowledge the emotion, listen and summarise, and return to shared purpose.",
                "Avoid \"calm down\" and \"you're overreacting\".",
                "Treat defensiveness as normal: acknowledge it, separate issues, restate your intent and get curious.",
              ],
            },
          ],
        },
        {
          id: "resolution-and-repair",
          title: "Reaching agreement and repairing relationships",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A difficult conversation isn't over when the emotion subsides. It's over when you've **agreed what will happen next**, and when that agreement holds. Many conflicts recur because the conversation ended with vague goodwill ("Let's both try harder") rather than specific commitments.`,
            },
            {
              type: "framework",
              title: "Closing a conflict conversation",
              steps: [
                { name: "Generate options together", description: "\"What could we do differently?\" Encourage the other person to propose solutions first; people commit more to ideas they helped shape." },
                { name: "Agree specific actions", description: "Who will do what, by when. \"From next week, I'll confirm brief changes in writing; you'll do a final check against the brief before sending reports.\"" },
                { name: "Summarise and check", description: "\"So we've agreed… Is that how you see it?\" Make sure you both leave with the same understanding." },
                { name: "Set a review point", description: "\"Let's check in after the next two reports to see how it's working.\"" },
                { name: "Acknowledge the conversation", description: "\"Thanks for talking this through. I know it wasn't easy.\" This helps both of you leave with the relationship intact." },
              ],
            },
            {
              type: "text",
              md: `### Repairing after conflict

Even when conflict is handled well, relationships can feel bruised afterwards. And sometimes it isn't handled well: you said something sharp, or a disagreement was left unresolved. Repair matters, because people remember how a conflict ended more than how it began.

Repair can be simple:

- **Follow up soon.** A brief, friendly interaction after a tense conversation signals that the relationship is fine.
- **Apologise for your part, specifically.** "I'm sorry I raised my voice yesterday. That wasn't fair to you." A specific apology without a "but" is powerful and rare.
- **Keep your commitments visibly.** If you agreed to confirm brief changes in writing, do it from the very next brief.
- **Notice improvement.** When the other person follows through, say so: "The last two reports were spot on, thank you."

### When to involve a third party

Some conflicts can't be resolved directly. Consider bringing in help when:

- You've tried a direct conversation and it hasn't worked.
- The conflict involves allegations of harassment, discrimination, bullying or other misconduct. **These should go through HR or formal channels**, not informal conversations.
- There's a significant power imbalance that makes a direct conversation unsafe or unfair.
- The conflict is affecting the wider team.

Options include a manager acting as a neutral facilitator, an HR business partner, a trained internal or external mediator, or formal grievance procedures. A mediator doesn't decide who is right; they help the parties reach their own agreement.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Write it down, lightly",
              md: "After a significant conversation, send a brief, friendly note summarising what you agreed: \"Thanks for the chat today. Just to confirm, I'll send brief changes by email, and you'll do a final check before sending. Let's catch up after the next two reports.\" Keep it warm and factual. It isn't a legal record; it's a shared reminder.",
            },
            {
              type: "scenario",
              title: "The recurring conflict",
              situation: `For the past three months, two senior analysts in your team, Lindiwe Dube and Oliver Grant, have clashed repeatedly over how work is allocated. You've had separate conversations with each, and they both promised to "be more professional". Last week they argued openly in a team meeting, and two other team members have mentioned that the atmosphere is affecting them.`,
              question: "What should you do next?",
              options: [
                {
                  text: "Facilitate a structured joint conversation focused on how work will be allocated, agree specific commitments with both, and set a review date; if that fails, involve HR or a mediator.",
                  quality: "best",
                  feedback: "Separate conversations haven't worked, and vague promises haven't held. A facilitated joint conversation focused on the underlying issue (work allocation) and ending in specific commitments gives the best chance of resolution, with a clear next step if it doesn't.",
                },
                {
                  text: "Allocate their work yourself so there's nothing left to argue about.",
                  quality: "ok",
                  feedback: "Taking control of allocation may reduce the immediate friction, and clarifying the process may be part of the answer. But it doesn't address the relationship, may make them feel disempowered, and adds to your workload.",
                },
                {
                  text: "Give both a formal warning for unprofessional behaviour.",
                  quality: "poor",
                  feedback: "Jumping to disciplinary action without understanding or addressing the underlying issue is likely to harden positions and damage engagement. Formal steps may be needed later, but they're not the right next step.",
                },
                {
                  text: "Wait and see; adults should be able to sort this out themselves.",
                  quality: "poor",
                  feedback: "The conflict is now affecting the whole team. Leaving it unresolved signals that the behaviour is acceptable and risks losing good people, possibly including Lindiwe or Oliver.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cc-repair",
              prompt: "Is there a relationship at work that still feels bruised after a past conflict? What is one specific step you could take this week to repair it?",
            },
            {
              type: "takeaways",
              items: [
                "End conflict conversations with specific actions, a shared summary and a review point.",
                "Repair matters: follow up, apologise specifically for your part, and keep commitments visibly.",
                "Involve a third party when direct conversation fails, power is unequal or misconduct is alleged.",
                "Misconduct, harassment and discrimination belong in formal channels.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "cc-m4-q1",
          prompt: "During a tense conversation, your colleague raises his voice. Which response is most likely to de-escalate?",
          options: [
            "\"Calm down, there's no need to shout.\"",
            "Raise your voice to match his so you're heard.",
            "End the conversation immediately.",
            "Speak more slowly and quietly, and say \"I can see this is really frustrating for you.\"",
          ],
          correctIndex: 3,
          explanation: "Lower pace and volume are contagious, and calmly naming the emotion often reduces its intensity. Telling someone to calm down tends to escalate, and ending abruptly can feel dismissive.",
        },
        {
          id: "cc-m4-q2",
          prompt: "When you raise a concern, the other person responds, \"Well, you're not perfect either.\" What is the best approach?",
          options: [
            "Acknowledge the point, offer to discuss it, and agree to finish the original issue first.",
            "Point out that you're not the one being discussed.",
            "Drop your concern to avoid conflict.",
            "List examples of your good performance.",
          ],
          correctIndex: 0,
          explanation: "Defensiveness is normal. Acknowledging it and separating the issues keeps the conversation constructive without abandoning your original concern.",
        },
        {
          id: "cc-m4-q3",
          prompt: "Which is the strongest way to close a conflict conversation?",
          options: [
            "\"Let's both try harder from now on.\"",
            "\"I'm glad we cleared the air.\"",
            "\"So you'll send me a draft by Wednesday each week and I'll give feedback by Thursday. Let's review it in a month. Does that match your understanding?\"",
            "\"I'll send you a formal record of this meeting.\"",
          ],
          correctIndex: 2,
          explanation: "Specific actions, a shared summary and a review point make an agreement far more likely to hold. Vague goodwill tends to fade, and a formal record can feel like a threat.",
        },
        {
          id: "cc-m4-q4",
          prompt: "A team member tells you a colleague has been making repeated derogatory comments about her religion. What is the right course of action?",
          options: [
            "Suggest she has a direct conversation with the colleague using SBI.",
            "Treat it as a potential misconduct issue and involve HR in line with company policy.",
            "Arrange a joint meeting to help them resolve it.",
            "Tell her the colleague probably didn't mean any harm.",
          ],
          correctIndex: 1,
          explanation: "Allegations of discrimination or harassment are not interpersonal disagreements to be resolved informally. They must be handled through HR and formal procedures, which protect both the complainant and the fairness of the process.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "cc-final-q1",
        prompt: "Your team approves every proposal in meetings, but projects often hit problems that \"everyone saw coming\". What is the most effective change?",
        options: [
          "Reduce the number of meetings.",
          "Ask the most senior person to make all decisions alone.",
          "Introduce pre-mortems and explicitly ask for the strongest arguments against each proposal.",
          "Require unanimous agreement on every decision.",
        ],
        correctIndex: 2,
        explanation: "The problem is artificial harmony: risks are known but not voiced. Structured techniques such as pre-mortems and explicit requests for dissent make it legitimate to raise concerns before decisions are made.",
      },
      {
        id: "cc-final-q2",
        prompt: "A peer feels strongly about the font on a joint presentation. You have a mild preference for a different one. Which conflict mode fits best?",
        options: [
          "Competing",
          "Collaborating",
          "Compromising",
          "Accommodating",
        ],
        correctIndex: 3,
        explanation: "When an issue matters much more to the other person than to you, accommodating is efficient and builds goodwill. Collaborating on a font would waste time.",
      },
      {
        id: "cc-final-q3",
        prompt: "A colleague's report arrived two days late. You find yourself thinking, \"She doesn't take my work seriously.\" What should you do before raising it?",
        options: [
          "Separate the fact (the report was two days late) from your interpretation, and consider other explanations.",
          "Collect other examples of her lateness.",
          "Raise it immediately while it's fresh.",
          "Mention it to your manager first.",
        ],
        correctIndex: 0,
        explanation: "Climbing down the ladder of inference helps you raise the issue on the basis of facts rather than a conclusion about her character, which she would likely dispute.",
      },
      {
        id: "cc-final-q4",
        prompt: "Which opening best uses SBI?",
        options: [
          "\"You've been really negative in our meetings lately.\"",
          "\"In yesterday's project meeting, when I presented the timeline, you said 'that's never going to work' twice. Afterwards two team members asked me if the project was in trouble.\"",
          "\"I feel like you don't support my ideas.\"",
          "\"Why are you always so critical?\"",
        ],
        correctIndex: 1,
        explanation: "This names a specific situation, observable behaviour (the exact words) and a concrete impact. The others use labels, absolutes or vague feelings that invite defensiveness.",
      },
      {
        id: "cc-final-q5",
        prompt: "Your CEO is enthusiastic about a plan whose key assumption you believe is wrong. She asks for comments before approving it. What should you say?",
        options: [
          "Nothing now; email her afterwards.",
          "\"This won't work.\"",
          "\"I like the direction. Can I ask how we arrived at the growth rate? Our historical best is about half of that, which would extend payback significantly. Could we pilot first?\"",
          "\"I'm sure the team has thought of everything.\"",
        ],
        correctIndex: 2,
        explanation: "This acknowledges the idea, asks a genuine question, states the concern with its business impact and offers an alternative. It challenges the assumption without attacking anyone, at the moment it can still influence the decision.",
      },
      {
        id: "cc-final-q6",
        prompt: "Your manager has committed the team to an unrealistic deadline with a client. You need to raise this. What is the best approach?",
        options: [
          "Ask for a private conversation, show the plan, explain what the deadline would require and offer options.",
          "Raise it in the team meeting so the whole team can support your view.",
          "Email the client to manage their expectations.",
          "Brief the team on the deadline and let the results speak for themselves.",
        ],
        correctIndex: 0,
        explanation: "Private, evidence-based challenge with options gives your manager the information and choices needed to manage the client. The other approaches undermine your manager or set the team up to fail.",
      },
      {
        id: "cc-final-q7",
        prompt: "You work with a colleague from a culture where challenging seniors in public is uncommon. You suspect she has concerns about your plan but hasn't voiced them. What should you do?",
        options: [
          "Assume she agrees, since she hasn't objected.",
          "Ask her in the team meeting to say what she really thinks.",
          "Ask a colleague to find out what she thinks.",
          "Ask her privately what risks she sees, and thank her for any concerns she raises.",
        ],
        correctIndex: 3,
        explanation: "A private, specific invitation makes it easier to raise concerns without loss of face. Silence may not mean agreement, and putting her on the spot publicly may make her even less likely to speak.",
      },
      {
        id: "cc-final-q8",
        prompt: "In a performance conversation, your team member says, \"You never give me clear instructions anyway.\" What is the best reply?",
        options: [
          "\"That's not true. I always explain things clearly.\"",
          "\"That might be fair, and I'd like to hear more about it. Can we first finish talking about the missed deadline, then look at how I brief you?\"",
          "\"Let's not change the subject.\"",
          "\"Okay, let's forget the deadline then.\"",
        ],
        correctIndex: 1,
        explanation: "Acknowledging the defence without arguing, and separating the two issues, keeps the conversation constructive. You may also learn something useful about how you brief work.",
      },
      {
        id: "cc-final-q9",
        prompt: "During a difficult conversation, you notice your heart racing and you want to snap back. What should you do first?",
        options: [
          "Say what you're thinking so you're being authentic.",
          "Leave the room without explanation.",
          "Notice it, slow your breathing and pace of speech, and if needed suggest a short break.",
          "Change the subject.",
        ],
        correctIndex: 2,
        explanation: "Recognising your own triggered state is the first step to managing it. Slowing down, or taking a break with an agreed time to resume, prevents you from saying something you'll regret.",
      },
      {
        id: "cc-final-q10",
        prompt: "After a tense conversation in which you raised your voice, what is the best way to repair the relationship?",
        options: [
          "Avoid the person for a few days until things settle.",
          "Apologise, but explain why they caused you to raise your voice.",
          "Act as if nothing happened.",
          "Follow up soon with a specific apology for raising your voice, without a \"but\", and keep any commitments you made.",
        ],
        correctIndex: 3,
        explanation: "A prompt, specific apology for your own behaviour, with no justification attached, is powerful. Keeping your commitments shows the apology was genuine. Avoidance or a \"but\" undermines repair.",
      },
      {
        id: "cc-final-q11",
        prompt: "Two team members have clashed for months despite separate conversations with each. The conflict is now affecting the team. What is the best next step?",
        options: [
          "Facilitate a structured joint conversation focused on the underlying issue, with specific commitments and a review date.",
          "Move one of them to another team.",
          "Issue formal warnings to both.",
          "Wait for them to resolve it themselves.",
        ],
        correctIndex: 0,
        explanation: "When separate conversations haven't worked, a facilitated joint conversation focused on the underlying issue is the logical next step. If that fails, involving HR or a mediator would follow.",
      },
      {
        id: "cc-final-q12",
        prompt: "You argued against a new pricing approach, but your director decided to go ahead. Three weeks in, early results are mixed. What is the most professional approach?",
        options: [
          "Remind the team that you had warned against it.",
          "Continue to support the approach openly, and share the early data with your director with a suggestion for how to review it.",
          "Quietly revert to the old approach with your own clients.",
          "Wait for it to fail so the decision is reversed.",
        ],
        correctIndex: 1,
        explanation: "\"Disagree and commit\" means supporting the decision while staying alert to evidence. Raising data constructively through the right channel helps the business; undermining or sabotaging the decision does not.",
      },
    ],
  },
};

export default course;
