import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "influencing-without-authority",
  description: `The most important work in modern organisations rarely sits neatly inside one reporting line. You need procurement to change a process, IT to prioritise your project, a peer in another business unit to share data, or an executive you don't report to to back your idea. You can't instruct any of them. And yet your results, and increasingly your career, depend on getting them to act.

**Influencing Without Authority** is an advanced, practical course in how that actually happens. You'll start with the real sources of influence: expertise, relationships, information, reputation and trust. Then you'll learn to map stakeholders not just by power and interest but by stance and informal networks, and to uncover the interests and "currencies" that sit behind people's stated positions. From there you'll work through ethical persuasion (including well-researched principles such as reciprocity, consistency and social proof), framing proposals in other people's terms, building coalitions and sequencing your conversations so that decisions are effectively made before the meeting.

The final module tackles the hard cases: resistance that is political or emotional rather than logical, influencing senior leaders and peers with competing priorities, escalating without burning bridges, and staying on the right side of the line between influence and manipulation. A running case follows a sustainability lead at a Gauteng manufacturer trying to change supplier standards with no formal authority over anyone involved, alongside scenarios from banking, healthcare, retail, technology and the public sector. The scenarios are deliberately nuanced: in influence, the obvious move is often the wrong one.`,
  outcomes: [
    "Identify and build the sources of influence available to you when you have no formal authority",
    "Strengthen trust with key stakeholders by managing credibility, reliability, rapport and self-orientation",
    "Map stakeholders by power, interest, stance and informal influence, and choose an engagement strategy for each",
    "Uncover the interests and currencies behind people's positions, and design proposals that give them something they value",
    "Apply well-established persuasion principles ethically, and frame proposals in terms of other people's goals",
    "Build coalitions and sequence conversations so that decisions are aligned before formal meetings",
    "Diagnose and respond to technical, political and emotional resistance, including escalating without damaging relationships",
  ],
  audience: [
    "Project, programme and change leads who must deliver through people they don't manage",
    "Specialists in functions such as HR, finance, IT, risk, sustainability and strategy who need business units to adopt their recommendations",
    "Middle and senior managers working across matrix structures, regions or business units",
    "Experienced professionals who have mastered their technical field and now need to drive change across the organisation",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "foundations-of-influence",
      title: "The Foundations of Influence",
      summary:
        "Influence without authority rests on sources of power that anyone can build: expertise, information, relationships, reputation and trust. This module introduces the running case, maps those sources of power, and looks closely at trust as the currency that makes all influence possible.",
      lessons: [
        {
          id: "influence-when-you-cant-instruct",
          title: "Influence When You Can't Instruct",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Meet **Nandi Khumalo**. She has just been appointed sustainability lead at **Ridgeline Engineering**, a fictional Gauteng manufacturer of mining and materials-handling equipment with 1,400 employees and plants in Germiston and Rustenburg. Two of Ridgeline's largest customers, international mining groups, have told the company that from next year they will require their suppliers to demonstrate responsible sourcing: traceable steel, audited labour practices among sub-suppliers, and a plan to reduce emissions.

Nandi's job is to make that happen. But she manages a team of two. Procurement reports to the CFO. The plants report to the operations director. Sales owns the customer relationships. Finance controls any budget she'd need. Nobody has to do what she says. Her situation is extremely common. More and more work in organisations is cross-functional, and the people responsible for outcomes often have little formal control over the resources needed to deliver them.`,
            },
            {
              type: "framework",
              title: "Sources of influence beyond position",
              intro: "Formal authority is only one source of power, and often not the most effective one. These sources are available at any level.",
              steps: [
                { name: "Expertise", description: "Knowledge and skill others need. Nandi understands the customers' new standards better than anyone at Ridgeline. Expertise is powerful only when others recognise it and see it as relevant to their problems." },
                { name: "Information", description: "Access to facts, insights or early warnings that others don't have. Nandi has direct contact with the customers' sustainability teams and knows their timelines." },
                { name: "Relationships and network", description: "Trust and goodwill with people across the organisation, and connections to those who hold influence. This takes time to build and is usually the deciding factor." },
                { name: "Reputation", description: "A track record of delivering, being fair and keeping your word. Reputation travels ahead of you into rooms you haven't entered yet." },
                { name: "Resources and reciprocity", description: "Things you can offer in exchange: your time, your team's help, visibility, credit, access to senior people. Influence often works through exchange." },
                { name: "Legitimacy of the cause", description: "A clear connection to something the organisation has already committed to, such as a strategy, a customer requirement or a regulation. It makes it easier for others to say yes." },
              ],
            },
            {
              type: "text",
              md: `**Influence isn't a single event; it's a system.** People often think of influence as a persuasive conversation or a brilliant presentation. In practice, those moments only work because of what's been built beforehand: credibility, relationships, an understanding of what each person cares about, and a reputation for being worth listening to. This course treats influence as an ongoing practice, not a technique you pull out when you need something.

**Influence is not manipulation.** Throughout this course, we'll draw a clear line. Influence helps people make decisions that serve their own interests and the organisation's, with full information. Manipulation gets people to act against their interests, or with information withheld or distorted. Manipulation might work once. It destroys the trust that all future influence depends on.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why formal authority is weaker than it looks",
              md: `Even managers with direct authority find that instruction alone produces compliance, not commitment. People do the minimum, raise no problems early and stop volunteering ideas. The skills in this course are therefore not just for people without authority. They are how the most effective senior leaders get things done too.`,
            },
            {
              type: "scenario",
              title: "Nandi's first move",
              situation: `In her first week, Nandi is invited to the monthly operations meeting to "say a few words" about the new customer requirements. The operations director, procurement head and plant managers will be there. She has a detailed 25-slide presentation on the requirements and a draft policy requiring all suppliers to complete a sustainability questionnaire within 90 days.`,
              question: "What is the most effective use of this first appearance?",
              options: [
                {
                  text: "Present the full requirements and the draft policy, and ask the meeting to endorse the 90-day timeline.",
                  feedback: `This treats a first appearance as a decision meeting. Without relationships or an understanding of each function's constraints, a 90-day policy for other people to implement is likely to trigger resistance. Plant managers and procurement may see it as more work dropped on them by someone new.`,
                  quality: "poor",
                },
                {
                  text: "Ask the operations director to announce the new policy, since it will carry more weight coming from him.",
                  feedback: `Borrowing authority can be useful later, but using it in week one, before she understands the issues, risks positioning Nandi as someone who needs others to push her agenda. It also commits the operations director to a policy he hasn't shaped.`,
                  quality: "ok",
                },
                {
                  text: "Briefly explain what the customers require and by when, quantify what's at stake for Ridgeline, and say she'd like to meet each of them individually in the next two weeks to understand how it affects their area before proposing anything.",
                  feedback: `This is the strongest opening. It establishes the legitimacy of the cause (customer requirements and revenue at stake), positions Nandi as a source of information rather than a new source of demands, and starts building relationships by listening first. It also gives her the intelligence she needs to design a plan people will support.`,
                  quality: "best",
                },
                {
                  text: "Decline the invitation until she has a fully worked-out plan.",
                  feedback: `Avoiding the meeting loses a valuable early chance to set the frame and meet key people. A brief, listening-oriented appearance is better than waiting for a perfect plan that has been designed without their input.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "iwa-sources-of-power",
              prompt:
                "Think of a goal you need to achieve through people you don't manage. Which of the six sources of influence do you currently have? Which one could you build most quickly in the next month?",
            },
            {
              type: "takeaways",
              items: [
                "Much important work requires influencing people you can't instruct.",
                "Sources of influence beyond position include expertise, information, relationships, reputation, reciprocity and the legitimacy of the cause.",
                "Influence is a system built over time, not a single persuasive moment.",
                "Influence helps people decide with full information; manipulation works against their interests. Only influence is sustainable.",
                "Even leaders with authority get commitment, not just compliance, through influence.",
              ],
            },
          ],
        },
        {
          id: "trust-as-currency",
          title: "Trust as the Currency of Influence",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Every source of influence depends on one thing: **trust**. If people don't trust your expertise, it carries no weight. If they don't trust your intentions, your information looks like spin. If they don't trust you to deliver, reciprocity breaks down. Trust is the currency you spend whenever you ask someone to take a risk on your idea.

A widely used model from professional services describes trust as having four components. Three of them build trust; one undermines it. We'll describe it in our own terms.`,
            },
            {
              type: "framework",
              title: "The four components of trust",
              intro: "Trust rises with the first three and falls as the fourth increases.",
              steps: [
                { name: "Credibility", description: "Do you know what you're talking about? Built through expertise, accuracy and honesty about the limits of your knowledge. Undermined by overclaiming or getting facts wrong." },
                { name: "Reliability", description: "Do you do what you say? Built through consistency over time: meeting deadlines, following up, being predictable. Small promises kept build it fastest." },
                { name: "Rapport", description: "Do people feel comfortable sharing concerns with you? Built through listening, discretion, and showing genuine interest in their situation. Sometimes called intimacy." },
                { name: "Self-orientation", description: "Are you mainly focused on yourself or on them? The more people sense you are pursuing your own agenda, credit or career, the less they trust you, however credible, reliable and likeable you are." },
              ],
            },
            {
              type: "text",
              md: `The power of this model is that it tells you **which lever to pull**. A brilliant but self-promoting expert has high credibility and low trust because of self-orientation. A friendly colleague who rarely follows through has rapport but weak reliability. Diagnosing which component is weak tells you what to work on.

**Self-orientation is the hidden killer.** It's the component people most underestimate in themselves. Signs that others may perceive high self-orientation: you talk mostly about your project and its importance; you push for decisions before understanding others' constraints; you take credit visibly; you show little interest in their priorities unless they connect to yours. Reducing self-orientation, by genuinely focusing on the other person's goals, is often the fastest way to build trust.`,
            },
            {
              type: "table",
              caption: "Building each component deliberately",
              headers: ["Component", "Quick wins", "Longer-term investments"],
              rows: [
                ["Credibility", "Bring one precise, useful fact to each conversation; say 'I don't know' when you don't", "Develop deep expertise in what others need; publish or share insights that help them"],
                ["Reliability", "Make small, specific promises and keep them ('I'll send that by Thursday')", "Build a track record of delivering on bigger commitments and flagging problems early"],
                ["Rapport", "Ask about their priorities and pressures before raising yours; keep confidences", "Invest time in relationships when you don't need anything"],
                ["Self-orientation", "Give credit publicly; ask 'what would make this work for you?'", "Help others achieve their goals even when there's no immediate payback"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Nandi's trust audit",
              md: `After her one-to-one meetings, Nandi reflects honestly. With **procurement head Johan van Wyk**, her credibility is low: he sees sustainability as "a compliance fad" and doubts she understands supplier markets. With **operations director Kagiso Molefe**, rapport is good, but he's wary she'll create work for his plant managers (self-orientation risk). With **CFO Ravi Naidoo**, she has no relationship at all.

Her plan: build credibility with Johan by learning his supplier base and bringing him customer information he doesn't have; reduce perceived self-orientation with Kagiso by asking what would make this easiest for his plants; and request 20 minutes with Ravi to understand how he evaluates new spending.`,
            },
            {
              type: "scenario",
              title: "The credit question",
              situation: `Two months in, Nandi's work with procurement has produced a quick win: by consolidating steel purchasing with two certified suppliers, Johan's team has secured traceable steel and a 3% price reduction. The managing director congratulates Nandi in an all-staff email for "driving the responsible sourcing programme". Johan is copied in but not mentioned.`,
              question: "What should Nandi do?",
              options: [
                {
                  text: "Thank the MD, credit Johan's team specifically in her reply and at the next leadership meeting, and tell Johan directly that she made sure his team's role was recognised.",
                  feedback: `This is the best approach. It redirects credit to where it belongs, in public, without embarrassing anyone. Telling Johan directly turns a potential trust breach into a trust-building moment, sharply reducing his perception of her self-orientation.`,
                  quality: "best",
                },
                {
                  text: "Nothing. The MD's email is good for the programme's visibility, and correcting it might look awkward.",
                  feedback: `This protects short-term comfort at a long-term cost. Johan, whose trust Nandi has worked hard to build, will notice that she accepted credit for his team's work. That signals high self-orientation and could undo months of progress.`,
                  quality: "poor",
                },
                {
                  text: "Reply-all to correct the MD publicly, explaining that Johan's team did all the work.",
                  feedback: `Crediting Johan is right, but a reply-all correction may embarrass the MD and draw more attention to the oversight than to Johan's achievement. There are more graceful ways to give credit publicly.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "iwa-trust-audit",
              prompt:
                "Choose a stakeholder whose support you need. Rate yourself honestly on credibility, reliability, rapport and self-orientation from their point of view. Which one component, if improved, would make the most difference?",
            },
            {
              type: "takeaways",
              items: [
                "Trust is the currency of influence. Every request spends some of it.",
                "Trust has four components: credibility, reliability and rapport build it; self-orientation undermines it.",
                "Diagnose which component is weak with each stakeholder, and work on that lever.",
                "Self-orientation is the most underestimated. Focusing genuinely on others' goals builds trust fastest.",
                "Give credit generously and publicly. It is one of the cheapest and most powerful trust-building moves.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "iwa-m1-q1",
          prompt:
            "A project lead with no formal authority wants a business unit to adopt a new process. Which source of influence is usually the deciding factor over time?",
          options: [
            "Having the most detailed presentation",
            "Being the most senior person involved",
            "Escalating early to the executive sponsor",
            "Relationships and trust built with the people involved",
          ],
          correctIndex: 3,
          explanation:
            "Expertise and information matter, but relationships and trust determine whether people act on them. Escalation and seniority may force compliance but rarely build commitment.",
        },
        {
          id: "iwa-m1-q2",
          prompt:
            "A technically brilliant colleague is widely respected but rarely trusted with cross-functional work, because people feel she uses every project to raise her own profile. Which component of trust is the problem?",
          options: ["Credibility", "Self-orientation", "Reliability", "Rapport"],
          correctIndex: 1,
          explanation:
            "Her credibility is high, but the perception that she is focused on herself (self-orientation) undermines trust, regardless of her expertise.",
        },
        {
          id: "iwa-m1-q3",
          prompt: "What best distinguishes influence from manipulation?",
          options: [
            "Influence helps people decide with full, accurate information in a way that serves their interests; manipulation works against their interests or distorts information",
            "Influence is used by senior people; manipulation by junior people",
            "Influence is always open; manipulation always happens in private",
            "Influence relies on logic; manipulation relies on emotion",
          ],
          correctIndex: 0,
          explanation:
            "The line is about honesty and interests, not seniority, setting or whether emotion is involved. Ethical influence can engage emotions; manipulation deceives or exploits.",
        },
        {
          id: "iwa-m1-q4",
          prompt: "Which action builds reliability fastest with a new stakeholder?",
          options: [
            "Presenting your expertise in detail",
            "Socialising with them outside work",
            "Making small, specific promises and keeping them",
            "Copying their manager on your emails",
          ],
          correctIndex: 2,
          explanation:
            "Reliability is built through a track record. Small, specific commitments kept consistently create that record quickly.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "mapping-and-understanding-stakeholders",
      title: "Mapping and Understanding Stakeholders",
      summary:
        "You can't influence people you don't understand. This module goes beyond the basic power–interest grid to map stance and informal influence, and then teaches you to uncover the interests and currencies behind each stakeholder's position.",
      lessons: [
        {
          id: "mapping-the-landscape",
          title: "Mapping the Landscape",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most professionals have seen a stakeholder map: a two-by-two grid of power against interest. It's a useful start, but on its own it misses two things that matter enormously when you're influencing without authority: **where each person stands** on your proposal, and **who influences whom** informally.

An advanced stakeholder map adds both layers, giving you a picture not just of who matters but of how to move the system.`,
            },
            {
              type: "framework",
              title: "Three-layer stakeholder mapping",
              steps: [
                { name: "Layer 1: Power and interest", description: "How much can this person affect the outcome (through budget, decision rights, expertise, veto or influence over others)? How much does the outcome affect them? High power and high interest: manage closely. High power, low interest: keep satisfied and involve at key points. Low power, high interest: keep informed and use as allies. Low on both: monitor." },
                { name: "Layer 2: Current stance", description: "Where is each person now: champion, supporter, neutral, sceptic or blocker? Be honest, and distinguish what they say in meetings from what they say in private. Then note where you need them to be. Not everyone needs to be a champion; some just need to not block." },
                { name: "Layer 3: Informal influence", description: "Who listens to whom? Whose opinion does the CFO seek before deciding? Which plant manager do the others follow? These informal links often matter more than the organisation chart, and they reveal indirect routes to hard-to-reach stakeholders." },
              ],
            },
            {
              type: "table",
              caption: "Nandi's stakeholder map (extract)",
              headers: ["Stakeholder", "Power / interest", "Current → needed stance", "Key informal links"],
              rows: [
                ["Ravi Naidoo, CFO", "High / low", "Neutral → supporter", "Trusts Johan's judgement on supplier costs; close to the MD"],
                ["Johan van Wyk, Head of Procurement", "High / high", "Sceptic → supporter", "Respected by plant managers; sceptical of 'head office initiatives'"],
                ["Kagiso Molefe, Operations Director", "High / medium", "Supporter → champion", "Strong relationship with Rustenburg plant manager"],
                ["Lerato Sithole, Key Account Director", "Medium / high", "Supporter → champion", "Owns the relationship with both demanding customers; MD listens to her on customer issues"],
                ["Thomas Dlamini, Rustenburg Plant Manager", "Medium / medium", "Neutral → not blocking", "Influential with other plant managers"],
              ],
            },
            {
              type: "text",
              md: `Look at what the map reveals. Ravi, the CFO, has high power but low interest, and Nandi has no relationship with him. But Ravi trusts Johan on supplier costs. That makes **Johan the key**: if Johan becomes a supporter, he becomes Nandi's most credible route to Ravi. Similarly, Lerato in sales has the MD's ear on customer issues and is naturally aligned, because she's the one who will lose revenue if Ridgeline fails the customers' standards.

This is the real value of mapping: it turns a list of people into a **strategy**. Nandi now knows where to start (Johan and Lerato), what she needs from each person, and which indirect routes to use.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Keep the map private, and keep it updated",
              md: `A stakeholder map contains candid judgements about people's stances and motivations. Treat it as a private working tool, not a document to circulate. And revisit it regularly: stances shift after every significant conversation, reorganisation or setback. A map from three months ago can be dangerously misleading.`,
            },
            {
              type: "scenario",
              title: "The hidden influencer",
              situation: `Raymond, a digital transformation lead at a Cape Town insurer, needs the claims department to adopt a new triage tool. The head of claims, Mrs Adams, has formal authority and says she's "open to it". But in three meetings nothing has moved. Raymond notices that whenever he presents, Mrs Adams glances at her longest-serving team leader, Gerald, who says little but looks sceptical.`,
              question: "What should Raymond do next?",
              options: [
                {
                  text: "Ask Gerald for a one-to-one meeting to understand his experience of claims triage and his concerns about the tool, and involve him in shaping how it would be rolled out.",
                  feedback: `This is the best move. Raymond has spotted an informal influencer whose scepticism is likely shaping Mrs Adams' hesitation. Engaging Gerald directly, listening to his concerns and giving him a role in the design can turn a silent blocker into a credible advocate.`,
                  quality: "best",
                },
                {
                  text: "Escalate to Mrs Adams' manager to get a firm decision, since three meetings without progress is too slow.",
                  feedback: `Escalating now, when Mrs Adams says she's open, would damage the relationship and probably harden resistance. Raymond hasn't yet addressed the real dynamic in the room.`,
                  quality: "poor",
                },
                {
                  text: "Present a stronger business case to Mrs Adams with more data on the tool's benefits.",
                  feedback: `More data may help eventually, but the problem doesn't appear to be a lack of logic. Mrs Adams is looking to Gerald for a signal. Without addressing his view, a better business case is unlikely to unlock the decision.`,
                  quality: "ok",
                },
                {
                  text: "Ask Mrs Adams to exclude Gerald from future meetings so he can't influence the decision.",
                  feedback: `This would likely offend both Mrs Adams and Gerald, and Gerald's influence would continue outside the meetings anyway. Trying to remove an influencer rather than engage them almost always backfires.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "reflection",
              key: "iwa-three-layer-map",
              prompt:
                "Draw a three-layer map for your current influence goal. Who has the most power over the outcome? Where does each person stand, and where do you need them? Which informal links could give you an indirect route to a key person?",
            },
            {
              type: "takeaways",
              items: [
                "The power–interest grid is a start; add current versus needed stance, and informal influence.",
                "Not everyone needs to be a champion. Some stakeholders only need to not block.",
                "Informal links often matter more than the organisation chart and reveal indirect routes to key people.",
                "A good map turns a list of names into a strategy: who to start with, what you need and which routes to use.",
                "Keep your map private and update it after every significant change.",
              ],
            },
          ],
        },
        {
          id: "interests-and-currencies",
          title: "Interests, Positions and Currencies",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `When Johan, the procurement head, says "We can't ask suppliers to fill in another questionnaire," he is stating a **position**. Behind it are **interests**: the underlying needs, worries and goals that make that position make sense to him. Perhaps he's worried about supplier relationships he spent years building. Perhaps his team is already stretched, or he's measured on cost savings and sees this as a distraction. Perhaps he's been burned by a previous head-office initiative that created work and then disappeared.

Arguing against positions gets you nowhere. Understanding interests opens up options. This idea, made famous in negotiation research, is just as important in everyday influence.`,
            },
            {
              type: "framework",
              title: "Uncovering interests",
              intro: "Questions that help you move from what people say to what they need.",
              steps: [
                { name: "Ask about their goals", description: "'What are you most focused on delivering this year?' 'What does success look like for your team?'" },
                { name: "Ask about their pressures", description: "'What's making your job hardest right now?' 'What are you being measured on?'" },
                { name: "Ask about the concern behind the objection", description: "'What worries you most about this?' 'What would need to be true for this to work for you?'" },
                { name: "Listen for history", description: "'Have you seen something like this tried before? What happened?' Past experiences often explain present resistance." },
                { name: "Check your understanding", description: "'So if I've understood, the main issue isn't the questionnaire itself; it's that your team doesn't have capacity to chase 200 suppliers. Is that right?'" },
              ],
            },
            {
              type: "text",
              md: `**Currencies of exchange.** A useful way to think about influence without authority is as a form of exchange: you offer something the other person values in return for their support. Well-known research on organisational influence describes these as "currencies". The key insight is that **different people value different currencies**, and the ones they value may not be the ones you would value.`,
            },
            {
              type: "table",
              caption: "Common currencies in organisations",
              headers: ["Currency type", "Examples", "Who often values it"],
              rows: [
                ["Task-related", "Resources, budget, help with their work, information, faster approvals, solving a problem for them", "Stretched managers, operational leaders"],
                ["Position-related", "Visibility with senior leaders, recognition, credit, being seen as innovative, a seat at a strategic table", "Ambitious managers, people building their reputation"],
                ["Relationship-related", "Being listened to, inclusion, support, friendship, being consulted early", "People who feel overlooked or bypassed"],
                ["Personal", "Doing work that aligns with their values, learning, a sense of contributing to something worthwhile", "Purpose-driven professionals, experts"],
                ["Risk reduction", "Protection from blame, avoiding surprises, a pilot rather than a full commitment, a clear exit route", "Risk-averse stakeholders, those who've been burned before"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "What Nandi learned about Johan",
              md: `In her one-to-one with Johan, Nandi asked what he was measured on and what was making his job hardest. She learned that his bonus depends on cost savings, that his team of six is already managing 340 active suppliers, and that a previous "supplier code of conduct" project from head office had generated a lot of paperwork and then been abandoned.

His **interests**: protecting his savings target, not overloading his team, avoiding another pointless exercise. His **currencies**: task-related help (someone else doing the legwork), risk reduction (a pilot, not a big bang), and position (recognition for savings).

So Nandi proposed: start with only the 25 suppliers that make up 70% of spend; her team does the outreach and data collection; and they look for consolidation opportunities that could produce savings. That proposal produced the steel deal you saw in Module 1.`,
            },
            {
              type: "scenario",
              title: "The IT priority clash",
              situation: `Shanthi, a product manager at a Johannesburg bank, needs the IT infrastructure team to prioritise a server upgrade so her new mobile feature can launch in Q2. The infrastructure lead, Pieter, says his team is "fully booked until Q4". Shanthi has learned that Pieter's team was criticised in the last audit for slow patching of security vulnerabilities, and that his performance review this year is focused on reducing audit findings.`,
              question: "Which approach is most likely to gain Pieter's support?",
              options: [
                {
                  text: "Explain how important the mobile feature is to the bank's digital strategy and ask him to reprioritise.",
                  feedback: `This argues from Shanthi's priorities, not Pieter's. "Important to the strategy" is a currency Pieter isn't short of; everyone tells him their project is strategic. It's unlikely to move him.`,
                  quality: "poor",
                },
                {
                  text: "Ask her executive sponsor to instruct the IT director to reprioritise.",
                  feedback: `Escalation might get the upgrade done, but it would make Pieter's team feel overridden and could damage the relationship for future projects. It's a last resort, not a first move.`,
                  quality: "poor",
                },
                {
                  text: "Ask Pieter what would need to happen for the upgrade to fit in sooner, and listen.",
                  feedback: `A good, open question that respects Pieter's constraints and may reveal options. It's a strong opening, but it doesn't yet use what Shanthi already knows about his interests. Combining this question with a concrete offer linked to the audit findings would be more powerful.`,
                  quality: "ok",
                },
                {
                  text: "Ask whether the upgrade could be designed to also close some of the open audit findings, and offer her team's testing support to reduce the load on his team.",
                  feedback: `This is the strongest approach. It connects her request to Pieter's most pressing interest (audit findings), turning it from a cost to his team into a contribution to his own goals. Offering task-related help reduces the burden further.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Positions are what people say; interests are the needs and worries behind them. Work with interests.",
                "Ask about goals, pressures, concerns and history, then check your understanding.",
                "Influence often works as an exchange of currencies: task, position, relationship, personal and risk reduction.",
                "Different people value different currencies. Offer what they value, not what you would value.",
                "The most powerful proposals connect your request to the other person's most pressing interest.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "iwa-m2-q1",
          prompt:
            "A stakeholder has high power over your project but little interest in it. What is usually the right engagement strategy?",
          options: [
            "Keep them satisfied with concise updates and involve them at key decision points",
            "Ignore them until they show more interest",
            "Involve them in every detail to increase their interest",
            "Ask them to become the project champion",
          ],
          correctIndex: 0,
          explanation:
            "High-power, low-interest stakeholders can block or enable at key moments but don't want detail. Keeping them satisfied and involving them at the right points respects their time while protecting your project.",
        },
        {
          id: "iwa-m2-q2",
          prompt:
            "A plant manager says, 'We don't have time for this new reporting.' Which response best explores the interest behind the position?",
          options: [
            "'The MD has made this a priority, so we all need to find time.'",
            "'It will only take 30 minutes a week.'",
            "'What's taking up most of your team's time at the moment, and what would make this easier to fit in?'",
            "'Other plants have managed it without any problems.'",
          ],
          correctIndex: 2,
          explanation:
            "An open question about pressures and what would help moves the conversation from the position ('no time') to the underlying interests, which may reveal practical solutions.",
        },
        {
          id: "iwa-m2-q3",
          prompt:
            "Why is the informal influence layer of a stakeholder map often so important?",
          options: [
            "It shows who has the most formal authority",
            "It replaces the need to understand power and interest",
            "It's the easiest layer to complete accurately",
            "It reveals who listens to whom, which can provide indirect routes to key decision-makers",
          ],
          correctIndex: 3,
          explanation:
            "Decision-makers often rely on trusted advisers. Knowing those links lets you reach hard-to-access stakeholders through people they already trust.",
        },
        {
          id: "iwa-m2-q4",
          prompt:
            "A risk-averse finance manager was embarrassed when a previous initiative she supported failed. Which currency is she most likely to value?",
          options: [
            "Visibility with senior leaders",
            "Risk reduction, such as a small pilot with clear success criteria and an exit route",
            "Additional budget",
            "Being seen as innovative",
          ],
          correctIndex: 1,
          explanation:
            "Past experience shapes current interests. Someone burned by a failure will value proposals that limit her exposure and make it safe to say yes.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "building-alignment-and-persuasion",
      title: "Building Alignment and Persuasion",
      summary:
        "With trust and understanding in place, this module turns to the active work of persuasion: using well-researched principles ethically, framing proposals in other people's terms, and building coalitions and sequencing conversations so decisions are aligned before the formal meeting.",
      lessons: [
        {
          id: "principles-of-persuasion",
          title: "Principles of Persuasion, Used Ethically",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Decades of research in social psychology have identified a small number of principles that reliably influence how people respond to requests. The best-known summary comes from the psychologist Robert Cialdini, who described principles including reciprocity, commitment and consistency, social proof, authority, liking, scarcity and unity. We'll explain each in our own words, with an emphasis on how to use them **ethically** in organisations.

These principles work because they are mental shortcuts people use to make decisions efficiently. That's exactly why they must be used honestly. Used to highlight genuine reasons to say yes, they help people decide well. Used to create false impressions, they become manipulation and, in organisations where people talk to each other, are quickly discovered.`,
            },
            {
              type: "table",
              caption: "Persuasion principles in organisational life",
              headers: ["Principle", "What it means", "Ethical use", "Where it becomes manipulation"],
              rows: [
                ["Reciprocity", "People feel obliged to return favours", "Help others genuinely and early, before you need anything", "Giving small favours to create obligation for a big, unrelated ask"],
                ["Commitment and consistency", "People like to act in line with what they've said or done", "Build on goals they've already stated: 'You said reducing audit findings was your top priority…'", "Trapping people with a small commitment they didn't understand"],
                ["Social proof", "People look to what similar others do", "Share genuine examples of peers who have adopted the approach", "Implying 'everyone is doing it' when they aren't"],
                ["Authority", "People defer to credible expertise", "Make your relevant expertise or evidence visible; cite credible sources", "Overstating credentials or hiding contrary evidence"],
                ["Liking", "People say yes to people they like and feel similar to", "Find genuine common ground; show real interest in the other person", "Flattery or false familiarity"],
                ["Scarcity", "People value what's rare or about to be lost", "Be clear about genuine deadlines and what will be lost by delay", "Inventing deadlines or exaggerating scarcity"],
                ["Unity", "People are more open to those they see as part of their group", "Emphasise genuine shared identity: 'As people who run this plant…'", "Using in-group language to exclude or pressure others"],
              ],
            },
            {
              type: "text",
              md: `**Loss framing deserves special mention.** Research on decision-making consistently shows that people tend to weigh potential losses more heavily than equivalent gains. "We'll lose R40m of revenue if we fail the customer audit" usually motivates more strongly than "We'll protect R40m of revenue if we pass." That's useful, but it's also easy to abuse. Use loss framing only when the loss is real and you can quantify it honestly.

**Combine principles naturally.** In practice, persuasive conversations use several principles at once without labelling them. When Nandi approaches Thomas, the sceptical Rustenburg plant manager, she mentions that Germiston has already started (social proof from a similar group), reminds him that he told her customer audits were his biggest worry (consistency), explains that the customer deadline is fixed for March (genuine scarcity), and offers her team to handle the paperwork (reciprocity). None of it is a trick; all of it is true and relevant.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "The transparency test",
              md: `Before using any persuasion technique, ask: **would I be comfortable if the other person knew exactly what I was doing and why?** If you'd happily say "I mentioned Germiston because I thought you'd want to know how peers are handling it," you're on safe ground. If you'd be embarrassed to explain your tactic, it's probably manipulation.`,
            },
            {
              type: "scenario",
              title: "The tempting deadline",
              situation: `Nandi needs the CFO to approve R1.2m for supplier audits. The customers' formal deadline is next March, ten months away. A colleague suggests telling Ravi that "the customers need our audit plan by the end of this month", which isn't true, to create urgency, because "finance never moves unless there's a fire".`,
              question: "What should Nandi do?",
              options: [
                {
                  text: "Use the false deadline. The cause is legitimate and the customers' requirement is real, so a little exaggeration is justified.",
                  feedback: `This fails the transparency test. If Ravi later discovers the deadline was invented, which is likely given how closely he works with sales, Nandi's credibility with him will be destroyed, and with it her ability to influence him on anything else.`,
                  quality: "poor",
                },
                {
                  text: "Ask Lerato in sales to request the budget, since the CFO will respond to customer pressure from her.",
                  feedback: `Involving Lerato could be valuable, because she brings customer authority and legitimacy. But Nandi should still give Ravi an honest timeline. Using Lerato as a messenger for a vague sense of urgency only delays the real conversation.`,
                  quality: "ok",
                },
                {
                  text: "Explain the real timeline honestly, and show why approval now matters: audits take six to eight months to complete, so waiting even two months puts the March deadline and about R40m of revenue at risk.",
                  feedback: `This is the best approach. It uses genuine scarcity and honest loss framing, based on the real lead time of the work. Ravi gets an accurate picture and a real reason to act now, and Nandi's credibility grows rather than shrinks.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Well-researched principles (reciprocity, consistency, social proof, authority, liking, scarcity, unity) shape how people respond to requests.",
                "Use them to highlight genuine reasons to say yes, never to create false impressions.",
                "Loss framing is powerful. Use it only for real, honestly quantified losses.",
                "In practice, persuasive conversations combine several principles naturally and truthfully.",
                "Apply the transparency test: would you be comfortable if they knew exactly what you were doing and why?",
              ],
            },
          ],
        },
        {
          id: "framing-in-their-terms",
          title: "Framing Proposals in Their Terms",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The same proposal can be framed in many ways, and the frame often decides the response more than the content does. The most common framing mistake is to present a proposal in terms of **your** goals, **your** project and **your** reasons. To influence without authority, frame it in terms of **their** goals, **their** problems and **their** currencies.

This isn't spin. You're not changing the facts. You're choosing which true consequences to emphasise for each person, as you would when explaining the same news to a colleague, a customer and a family member.`,
            },
            {
              type: "framework",
              title: "Building a 'yes-able' proposal",
              intro: "A proposal people can say yes to has five qualities.",
              steps: [
                { name: "Framed in their goals", description: "It opens with something they want or a problem they have, not with your project. 'You mentioned plant downtime is your biggest headache…'" },
                { name: "Specific and concrete", description: "It's clear exactly what you're asking for: who does what, by when, at what cost. Vague asks get vague responses." },
                { name: "Proportionate", description: "The size of the ask matches the trust you have. A first ask should be small enough to say yes to easily. Bigger asks come later." },
                { name: "Low risk to say yes", description: "It includes ways to limit their exposure: a pilot, a review point, an exit route, someone else carrying the workload." },
                { name: "Easy to act on", description: "You've done the work to make yes simple: a draft they can edit, a meeting already booked, a decision with two clear options." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "One proposal, three frames",
              md: `Nandi's proposal: a supplier audit programme for the 25 biggest suppliers.

**For Ravi (CFO):** "We have about R40m of annual revenue from two customers who will require audited suppliers from March. The audit programme costs R1.2m, and the steel consolidation we did as part of it already saves about R900,000 a year. I'm asking for approval of the R1.2m, released in two tranches."

**For Kagiso (Operations):** "This will reduce the risk of the customer audits finding problems at our plants, and we'll schedule supplier visits around your production calendar. I need one person from each plant for half a day a month."

**For Johan (Procurement):** "We'll focus only on the top 25 suppliers, and my team does the legwork. The audits will also give you better data for your next round of negotiations."`,
            },
            {
              type: "text",
              md: `**Gain versus loss framing.** For some stakeholders and situations, framing what's at risk is more powerful than framing what's to be gained. For a risk-averse CFO, "R40m at risk" may move faster than "R40m protected". For an ambitious sales director, "first supplier in the region to be certified, a selling point with every mining group" may motivate more. Choose the frame that fits the person and the facts.

**Make the first ask small.** When trust is low, a big ask triggers defensiveness. A small, easy first step (a 30-minute conversation, data on five suppliers, a two-week pilot) lets the person experience working with you safely. Once they've said yes and seen it work, the next step is far easier. This also draws on the consistency principle: people who have taken a small step often see themselves as supporters.`,
            },
            {
              type: "scenario",
              title: "Framing for the sceptic",
              situation: `Faith, a learning and development manager at a Durban hospital group, wants ward managers to release nurses for four hours a month of clinical-skills training. The ward managers' main pressure is staff shortages: they're struggling to fill rosters. Faith's draft email begins: "As part of our commitment to becoming a learning organisation, L&D is launching an exciting new clinical skills programme."`,
              question: "Which opening is most likely to get ward managers to engage?",
              options: [
                {
                  text: "'As part of our commitment to becoming a learning organisation, L&D is launching an exciting new clinical skills programme.'",
                  feedback: `This frames the proposal around L&D's goals and corporate language. To ward managers struggling to fill rosters, it reads as another demand on their staff's time, and "exciting" may even sound tone-deaf.`,
                  quality: "poor",
                },
                {
                  text: "'Several of you have told me that agency nurses and newly qualified staff often need extra support on the wards. We've designed four-hour sessions, scheduled around your quietest shifts, to build exactly those skills. Could we pilot it on two wards next month?'",
                  feedback: `This is the strongest opening. It starts from a problem ward managers have raised, shows the programme was designed around their constraints (scheduling around quiet shifts), and makes a small, low-risk first ask (a pilot on two wards).`,
                  quality: "best",
                },
                {
                  text: "'Mandatory clinical skills training will be rolled out from 1 March, as approved by the executive committee.'",
                  feedback: `If the executive has genuinely mandated it, ward managers will comply, but grudgingly and minimally. Leading with authority sacrifices commitment and doesn't address their staffing concerns.`,
                  quality: "poor",
                },
                {
                  text: "'Better clinical skills reduce adverse incidents, which are costly for the hospital and harmful to patients.'",
                  feedback: `This connects to a genuine shared value (patient safety) and is a reasonable frame. But it's general and doesn't address the ward managers' immediate pressure, staffing, so it may be agreed with in principle and ignored in practice.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "iwa-reframe-proposal",
              prompt:
                "Take a proposal you're working on. Write the opening sentence three times, once for each of your three most important stakeholders, framed in their goals. What is the smallest first ask you could make of the most sceptical one?",
            },
            {
              type: "takeaways",
              items: [
                "Frame proposals in terms of their goals, problems and currencies, not yours.",
                "Reframing isn't spin; it's choosing which true consequences matter most to each person.",
                "Yes-able proposals are framed in their goals, specific, proportionate, low risk and easy to act on.",
                "Choose gain or loss framing to fit the person and the facts.",
                "When trust is low, make the first ask small. Early yeses make later ones easier.",
              ],
            },
          ],
        },
        {
          id: "coalitions-and-sequencing",
          title: "Coalitions and Sequencing",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Influence rarely happens one person at a time in isolation. Organisations are networks, and decisions are shaped by how people see others responding. A proposal that arrives with visible support from respected colleagues is received very differently from one that arrives alone. That's why skilled influencers think carefully about **coalitions** (who supports the idea together) and **sequencing** (in what order to approach people).`,
            },
            {
              type: "framework",
              title: "Building a coalition",
              steps: [
                { name: "Start with natural allies", description: "Who already shares the goal or benefits most? Approach them first, involve them in shaping the proposal and let them co-own it. Nandi starts with Lerato in sales, whose customers are driving the requirement." },
                { name: "Win a credible sceptic", description: "A respected person known to be cautious carries more weight as a supporter than ten enthusiasts. Converting Johan in procurement matters more than adding another champion." },
                { name: "Use influencers to reach the powerful", description: "Use the informal links from your map. Johan's support becomes Nandi's route to the CFO." },
                { name: "Engage potential blockers early and privately", description: "Approach likely opponents before positions harden. Listen, adapt where you can, and aim at least for 'not opposing'." },
                { name: "Make it collective", description: "Once you have support, shift language from 'my proposal' to 'our proposal'. Let coalition members present parts of it. Shared ownership signals breadth of support." },
              ],
            },
            {
              type: "text",
              md: `**Sequencing matters because each conversation changes the next one.** If Nandi had approached the CFO first, she'd have arrived with no customer data from Lerato, no supplier cost analysis from Johan and no operational plan from Kagiso. Ravi would have asked, "What do procurement and operations think?", and she'd have had no answer. By sequencing allies, then sceptics, then the decision-maker, each conversation strengthens her position for the next.

**Pre-wiring the decision meeting.** By the time Nandi's proposal reaches the executive committee, every key member should have seen it, raised their concerns and seen those concerns addressed. The meeting itself then becomes a confirmation, not a debate. Surprises in senior meetings tend to produce defensive questions and deferrals; pre-wired meetings produce decisions.`,
            },
            {
              type: "table",
              caption: "Nandi's sequencing plan",
              headers: ["Order", "Who", "Purpose of conversation", "What she brings to the next step"],
              rows: [
                ["1", "Lerato (Sales)", "Confirm customer requirements, revenue at risk, co-own the case", "Customer letters; R40m revenue figure"],
                ["2", "Johan (Procurement)", "Address concerns; design scope; find savings", "Top-25 supplier scope; steel saving"],
                ["3", "Kagiso (Operations)", "Agree plant involvement and scheduling", "Operational plan with plant buy-in"],
                ["4", "Thomas (Rustenburg)", "Pre-empt plant-level resistance", "Rustenburg's agreement to pilot"],
                ["5", "Ravi (CFO)", "Approval of R1.2m, with Johan's endorsement", "Finance approval in principle"],
                ["6", "Executive committee", "Formal decision; Lerato and Johan present parts", "Approved programme"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Coalitions can look like cliques",
              md: `Coalition-building is legitimate when it's open about its purpose and invites challenge. It becomes political in the bad sense when it excludes people deliberately, creates an "us and them" dynamic, or is used to ambush someone in a meeting. Keep your coalition inclusive, and make sure people who disagree have had a fair hearing before the decision.`,
            },
            {
              type: "scenario",
              title: "Who to approach first",
              situation: `Kwabena, a strategy manager at a pan-African retail group headquartered in Johannesburg, wants to propose a shared regional distribution centre that would serve stores in Botswana, Namibia and Zambia. Each country MD currently controls their own logistics and budget. The group COO must approve. The Botswana MD is enthusiastic. The Zambia MD is known to be fiercely protective of her autonomy and respected by the other MDs. The Namibia MD is neutral.`,
              question: "What is the best sequence?",
              options: [
                {
                  text: "Go straight to the COO with the Botswana MD's support, since the COO has the authority to approve it.",
                  feedback: `This skips the stakeholders who will have to make it work. If the COO approves over the heads of the Zambia and Namibia MDs, Kwabena may get a decision but face resistance in implementation, and the COO may simply ask, "What do the other MDs think?"`,
                  quality: "poor",
                },
                {
                  text: "Present the proposal to all three MDs together in a workshop so everyone hears the same message.",
                  feedback: `Transparency is good, and a joint workshop may be useful later. But presenting first in a group puts the Zambia MD in a position where she may feel she has to defend her autonomy publicly. Positions taken in public are hard to change.`,
                  quality: "ok",
                },
                {
                  text: "Shape the proposal with the Botswana MD, then meet the Zambia MD privately to understand her concerns and adapt the design (for example, preserving local control over stock decisions), then the Namibia MD, then the COO with all three consulted.",
                  feedback: `This is the strongest sequence. It starts with a natural ally to strengthen the proposal, then engages the most influential potential blocker early and privately, when her concerns can still shape the design. If she becomes a supporter, or even neutral, her influence with the other MDs works in Kwabena's favour.`,
                  quality: "best",
                },
                {
                  text: "Approach the Namibia MD first, since a neutral stakeholder is easiest to win over.",
                  feedback: `Winning over a neutral party is useful, but the Namibia MD has less influence than the Zambia MD, and leaving the most powerful sceptic until later risks her hearing about the plan second-hand and hardening against it.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Decisions are shaped by visible support. Build coalitions deliberately.",
                "Start with natural allies, win a credible sceptic, use influencers to reach the powerful and engage blockers early and privately.",
                "Sequence conversations so each one strengthens your position for the next.",
                "Pre-wire decision meetings so they confirm rather than debate.",
                "Keep coalitions open and fair. Exclusion and ambushes destroy trust.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "iwa-m3-q1",
          prompt:
            "Which use of social proof is ethical?",
          options: [
            "Telling a sceptical manager that 'everyone else has already agreed' when two of five haven't",
            "Implying that the CEO personally supports your idea when you haven't asked",
            "Sharing that two comparable branches piloted the process and cut queue times by 20%, and offering an introduction to their managers",
            "Listing well-known companies that use the same software without checking whether they do",
          ],
          correctIndex: 2,
          explanation:
            "Ethical social proof uses genuine, relevant examples that the other person can verify. The other options create false impressions, which fail the transparency test.",
        },
        {
          id: "iwa-m3-q2",
          prompt:
            "Trust with a key stakeholder is low. What size of first request is most likely to succeed?",
          options: [
            "A small, low-risk step, such as a short pilot or a single data request, that lets them experience working with you safely",
            "The full proposal, so they understand the whole picture",
            "A request through their manager, to ensure they take it seriously",
            "A request accompanied by a firm deadline",
          ],
          correctIndex: 0,
          explanation:
            "When trust is low, big asks trigger defensiveness. Small, safe first steps build a track record, and people who've said yes once are more likely to say yes again.",
        },
        {
          id: "iwa-m3-q3",
          prompt:
            "You need approval from a CFO who relies heavily on the procurement head's view of supplier issues. When should you approach the CFO?",
          options: [
            "First, because the CFO has the final authority",
            "After winning the procurement head's support, so that the CFO hears a trusted endorsement",
            "Only in the formal decision meeting",
            "Never; let the procurement head handle it entirely",
          ],
          correctIndex: 1,
          explanation:
            "Sequencing through trusted influencers strengthens your position. Arriving with the procurement head's endorsement answers the CFO's most likely first question.",
        },
        {
          id: "iwa-m3-q4",
          prompt: "What is the 'transparency test' for persuasion?",
          options: [
            "Whether your proposal includes all the data",
            "Whether you've copied all stakeholders on your emails",
            "Whether the proposal has been approved by compliance",
            "Whether you'd be comfortable if the other person knew exactly what you were doing and why",
          ],
          correctIndex: 3,
          explanation:
            "If you'd be embarrassed for the other person to know your tactic, it's probably manipulation. Ethical persuasion can be explained openly.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "influence-in-difficult-situations",
      title: "Influence in Difficult Situations",
      summary:
        "The hardest influence challenges involve resistance that isn't about logic, senior stakeholders with competing priorities, and moments when escalation seems the only option. This module equips you to diagnose resistance, influence upward and across silos, escalate without burning bridges and protect your long-term reputation.",
      lessons: [
        {
          id: "handling-resistance",
          title: "Diagnosing and Handling Resistance",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `When people resist a proposal, the instinctive response is to argue harder: more data, more logic, a better presentation. Sometimes that works. Often it makes things worse, because **the resistance wasn't about logic in the first place**. Effective influencers diagnose the type of resistance before responding to it.`,
            },
            {
              type: "framework",
              title: "Three types of resistance",
              intro: "Most resistance falls into one or more of these categories. Each needs a different response.",
              steps: [
                { name: "Technical: 'I don't think it will work'", description: "Genuine doubts about the logic, data or feasibility. Response: take the concern seriously, provide evidence, test assumptions together, and adapt the proposal if they're right. Technical resisters often become your best critics and improvers." },
                { name: "Political: 'It will cost me something'", description: "The proposal threatens their resources, status, autonomy, targets or relationships. Response: understand what they'd lose, look for ways to protect or compensate it, and find what they could gain. More data won't help; a different deal might." },
                { name: "Emotional or cultural: 'It doesn't feel right'", description: "Anxiety about change, loss of identity, fatigue from previous initiatives, distrust of you or your function. Response: listen, acknowledge feelings without dismissing them, build trust, involve them in shaping the change and move at a pace they can manage." },
              ],
            },
            {
              type: "text",
              md: `**People rarely state political or emotional resistance directly.** It usually appears dressed as technical objections, because those are more acceptable to voice in professional settings. A manager worried about losing headcount might say, "I'm not sure the data supports this." If you respond with more data, the objection simply moves to a new technical point. The clue is when objections keep shifting, or when your answers satisfy the logic but nothing changes.

When you suspect hidden resistance, try an open, safe question in private: "I've tried to address the data questions. I get the sense there might be something else that concerns you about this. What would make this difficult for you?" Asked genuinely, this often surfaces the real issue.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Thomas's shifting objections",
              md: `When Nandi asked Thomas, the Rustenburg plant manager, to host supplier audits at his site, his objections kept changing: first the audit schedule clashed with maintenance, then the auditors would need safety inductions, then his site lacked a suitable meeting room. Each time Nandi solved one, another appeared.

In a private conversation, she asked what really concerned him. Thomas eventually said that the last head-office initiative had produced an audit report that criticised his plant in front of the executive committee, and he'd been blamed for issues that were really caused by procurement decisions. His resistance was **political and emotional**, not logistical.

Nandi agreed that plant-specific findings would go to Thomas first, with time to respond before anything went to the executive. His objections disappeared.`,
            },
            {
              type: "text",
              md: `**Some resistance is right.** Not every objection is an obstacle to overcome. Sometimes the resister has spotted a genuine flaw, a risk you've missed or a better approach. Influencers who treat all resistance as something to defeat lose valuable information and gain a reputation for steamrolling. Ask yourself honestly: if they're right, what would change?`,
            },
            {
              type: "scenario",
              title: "The objection that keeps moving",
              situation: `Andiswa, a finance business partner at a Pretoria engineering consultancy, is proposing that project managers submit weekly cost forecasts through a new system. Senior project manager Hendrik has raised four different objections over three meetings: the system is slow, the categories don't fit engineering projects, weekly is too frequent, and the forecasts won't be accurate anyway. Andiswa has addressed each. Other project managers are watching Hendrik.`,
              question: "What should Andiswa do next?",
              options: [
                {
                  text: "Meet Hendrik privately and ask openly whether there's something else about the change that concerns him, then listen without defending the system.",
                  feedback: `This is the best next step. The pattern of shifting objections suggests political or emotional resistance. Perhaps Hendrik fears weekly forecasts will expose overruns, or feels his autonomy is being questioned. A private, genuine question gives him space to raise the real concern, which she can then address directly.`,
                  quality: "best",
                },
                {
                  text: "Prepare a comprehensive response document addressing all four objections in detail, and circulate it to all project managers.",
                  feedback: `This treats the resistance as purely technical, which the shifting objections suggest it isn't. Circulating a rebuttal to everyone may also embarrass Hendrik publicly and harden his opposition.`,
                  quality: "poor",
                },
                {
                  text: "Proceed without Hendrik and focus on the other project managers, who seem more open.",
                  feedback: `Moving ahead with willing adopters can sometimes work, but Hendrik is senior and others are watching him. Bypassing him risks creating a visible holdout who undermines adoption, and she still won't know what the real concern is.`,
                  quality: "ok",
                },
                {
                  text: "Ask the finance director to make the weekly forecasts mandatory.",
                  feedback: `This may force compliance, but it signals that Andiswa couldn't win the argument and may produce low-quality forecasts submitted grudgingly. It also leaves the underlying concern unaddressed.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Diagnose resistance before responding: technical, political or emotional, or a mix.",
                "Technical concerns need evidence and adaptation; political ones need a different deal; emotional ones need listening, trust and involvement.",
                "Political and emotional resistance often appears disguised as technical objections. Shifting objections are the clue.",
                "Surface hidden concerns with a private, genuine question, and listen without defending.",
                "Some resistance is right. Ask what would change if they were correct.",
              ],
            },
          ],
        },
        {
          id: "upward-across-and-escalation",
          title: "Influencing Upward, Across and Escalating Well",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Two influence situations deserve special attention. **Influencing upward** means getting senior leaders, who have more power than you and many demands on their attention, to support, decide or change course. **Influencing across** means working with peers in other functions whose priorities compete with yours, where neither of you can instruct the other. Both sometimes lead to a third: deciding whether and how to **escalate**.`,
            },
            {
              type: "table",
              caption: "Influencing upward: what senior leaders need from you",
              headers: ["They need", "So you should"],
              rows: [
                ["Clarity, quickly", "Lead with the point, the decision needed and the stakes in business terms"],
                ["Confidence you've done the work", "Show that you've consulted the relevant people and considered alternatives"],
                ["No surprises", "Pre-wire them before meetings; flag risks early"],
                ["Options, not just problems", "Bring a recommendation and at least one alternative"],
                ["To protect their own credibility", "Make it safe to back you: pilots, review points, honest risks"],
                ["Their priorities respected", "Connect your request to what they've said matters most this year"],
              ],
            },
            {
              type: "text",
              md: `**Influencing across: competing priorities.** Peer conflicts are usually not about personalities; they're about different goals set by different bosses. Sales wants speed; risk wants control. Operations wants stability; product wants change. The most effective approach is to **make the trade-off explicit and shared**: "Your team is measured on approval speed; mine is measured on bad-debt levels. Can we find a credit rule that keeps approvals under 48 hours and bad debt under 3%?" This shifts the conversation from "you versus me" to "us versus the problem".

When peers genuinely can't reconcile priorities, that is often a sign that the organisation hasn't decided which matters more. That's not a failure of influence. It's a decision that needs to be made at a higher level, which brings us to escalation.`,
            },
            {
              type: "framework",
              title: "Escalating without burning bridges",
              intro: "Escalation is legitimate when a decision genuinely sits above both of you. Done well, it strengthens relationships rather than damaging them.",
              steps: [
                { name: "Exhaust direct options first", description: "Have you genuinely tried to understand their interests and find a solution together? Escalating too early signals that you can't handle conflict." },
                { name: "Tell them before you escalate", description: "Never go over someone's head without telling them. 'I don't think we can resolve this between us. Shall we take it to Kagiso and Ravi together?'" },
                { name: "Escalate jointly where possible", description: "A joint escalation ('we need a decision on which priority comes first') is far better than a complaint ('they won't cooperate')." },
                { name: "Frame it as a decision, not a dispute", description: "Present both positions fairly, the trade-off and the options. Let the senior person decide on the merits." },
                { name: "Accept and commit", description: "Once the decision is made, support it fully, especially if it went against you. How you handle losing builds your reputation as much as how you handle winning." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Managing up when your manager isn't the decision-maker",
              md: `Often you need your own manager's support to influence someone senior elsewhere. Keep your manager informed early, ask for their advice on approach (they may know the senior person better than you do), and agree when and how they'll use their own influence. Managers who are surprised by their team's activities tend to withdraw support just when you need it most.`,
            },
            {
              type: "scenario",
              title: "The peer stalemate",
              situation: `Six months into the programme, Nandi has a problem. Lerato in sales has promised a customer that Ridgeline will have audited all 25 key suppliers by January, two months ahead of the plan. Johan in procurement says his team cannot support that timeline without missing their cost-saving targets for the year. Both have asked Nandi to "sort it out". She has talked to each of them twice, and neither will move.`,
              question: "What should Nandi do?",
              options: [
                {
                  text: "Side with Lerato, because customer commitments must come first, and ask Johan to find a way.",
                  feedback: `Taking sides undermines Nandi's role as a neutral coordinator and damages her relationship with Johan, whose support she worked hard to win. It also isn't her decision to make: the trade-off between a customer promise and procurement targets sits above all three of them.`,
                  quality: "poor",
                },
                {
                  text: "Escalate to the MD herself, explaining that Lerato and Johan can't agree.",
                  feedback: `Escalation is needed, but going alone and framing it as "they can't agree" makes it look like a complaint about two senior colleagues. Both will feel blindsided. A joint, decision-framed escalation achieves the same outcome without the relational damage.`,
                  quality: "poor",
                },
                {
                  text: "Run a joint problem-solving session with Lerato and Johan to look for creative options before escalating.",
                  feedback: `A joint session is valuable and may well find a compromise, such as partial audits by January. If Nandi hasn't yet had both in the same room, it's worth trying. But having already talked to each twice without movement, she should be ready to escalate jointly if the session doesn't resolve it.`,
                  quality: "ok",
                },
                {
                  text: "Propose to both of them that they jointly take the decision to Kagiso and Ravi, with a one-page summary of the trade-off and options (for example, audit the 12 most critical suppliers by January and the rest by March, or fund temporary support for procurement), and tell them she'll draft it for their review.",
                  feedback: `This is the best approach. The conflict is a genuine priority clash that requires a decision above all three. A joint escalation, framed as a decision with options, preserves both relationships, and Nandi drafting it keeps her as a helpful neutral party who makes the decision easy.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "iwa-escalation-plan",
              prompt:
                "Think of a current or recent cross-functional conflict. Is it really a personality clash, or a genuine priority clash that needs a decision from above? If escalation were needed, how would you frame it jointly as a decision rather than a dispute?",
            },
            {
              type: "takeaways",
              items: [
                "Senior leaders need clarity, evidence of consultation, no surprises, options and a safe way to back you.",
                "Peer conflicts usually reflect different goals, not personalities. Make the trade-off explicit and shared.",
                "Unresolvable priority clashes are a signal that a higher-level decision is needed. That's a legitimate escalation.",
                "Escalate well: exhaust direct options, tell them first, escalate jointly, frame as a decision and commit afterwards.",
                "Keep your own manager informed and involved when influencing senior people elsewhere.",
              ],
            },
          ],
        },
        {
          id: "ethics-and-long-term-reputation",
          title: "Ethics and Long-term Reputation",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Influence without authority is a long game. You'll work with the same people for years, often in different roles: today's peer becomes tomorrow's boss, client or board member. Every influence attempt either adds to or subtracts from your reputation, and reputation is what gets you a hearing in rooms you haven't entered yet.

That's why the ethics of influence aren't a soft extra. They're the practical foundation of long-term effectiveness. Tactics that win today at the expense of trust are expensive loans against your future influence.`,
            },
            {
              type: "framework",
              title: "Five tests for ethical influence",
              intro: "When you're unsure whether an influence tactic crosses a line, run it through these tests.",
              steps: [
                { name: "Transparency", description: "Would I be comfortable if they knew exactly what I was doing and why?" },
                { name: "Information", description: "Am I giving them accurate and complete information, including the downsides, or am I hiding something that would change their decision?" },
                { name: "Interest", description: "Does this serve their legitimate interests and the organisation's, or only mine?" },
                { name: "Reciprocity", description: "Would I feel this was fair if someone used the same approach on me?" },
                { name: "Headline", description: "How would this look if it were described accurately in an internal email that everyone could read?" },
              ],
            },
            {
              type: "table",
              caption: "Grey areas in everyday influence",
              headers: ["Situation", "Over the line", "Ethical alternative"],
              rows: [
                ["Sharing information selectively", "Presenting only the evidence that supports your case to someone who doesn't know there's more", "Lead with your strongest evidence, but disclose material counter-evidence and risks"],
                ["Pre-meeting alignment", "Lining up votes to ambush someone who hasn't been consulted", "Pre-wiring everyone, including those likely to disagree, so they have a fair hearing"],
                ["Using a senior sponsor", "Implying a senior person supports something they haven't endorsed", "Asking the sponsor to state their view themselves, or quoting them accurately"],
                ["Creating urgency", "Inventing deadlines or exaggerating consequences", "Explaining genuine time constraints and the real cost of delay"],
                ["Building relationships", "Being friendly only with people when you need something from them", "Investing in relationships consistently, including when there's nothing to gain"],
              ],
            },
            {
              type: "text",
              md: `**Integrity under pressure.** Sometimes the people you're trying to influence, or your own leaders, will push you towards tactics that cross the line: "Just tell the customer it's certified," "Don't mention the audit finding until after the board approves the budget." These are the moments that define your reputation. The influence skills in this course give you options: reframing the request, finding an honest way to meet the underlying need, or escalating appropriately. They also make it easier to say no without damaging relationships, because you have built enough trust to be heard.

**Influence compounds.** The most influential people in organisations rarely rely on clever tactics. They have a long track record of being credible, reliable, fair and genuinely helpful, and of giving credit generously. When they ask for something, people say yes partly because of what they're asking, and partly because of who's asking. That reputation is built one conversation at a time.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "A year later at Ridgeline",
              md: `Twelve months after starting, Nandi's programme has audited all 25 key suppliers, both customers have confirmed Ridgeline as a compliant supplier, and consolidation has saved more than the programme cost. But the outcome Nandi values most is different: when the MD asked who should lead a new cross-functional cost-reduction initiative, Johan, once her biggest sceptic, suggested her name.`,
            },
            {
              type: "scenario",
              title: "The withheld finding",
              situation: `Nandi's team discovers that one of Ridgeline's 25 key suppliers, a small Ekurhuleni foundry, has serious health-and-safety problems that would fail a customer audit. The supplier is cheap and reliable, and replacing it would add about R600,000 a year to costs. The operations director, Kagiso, a strong supporter of Nandi's work, asks her to "keep this between us for now" until after next month's customer visit, so the visit goes smoothly.`,
              question: "What should Nandi do?",
              options: [
                {
                  text: "Agree. Kagiso is a key ally, the visit is only a month away, and she can raise it afterwards.",
                  feedback: `This protects a relationship at the cost of integrity, and potentially of workers' safety. If the customer later discovers the issue was known and concealed during their visit, Ridgeline could lose the contract and Nandi's credibility would be destroyed. It fails the information and headline tests.`,
                  quality: "poor",
                },
                {
                  text: "Tell Kagiso she can't conceal it, but offer to help him handle it well: brief the customer proactively with a remediation plan, work with the foundry on immediate safety fixes and identify a backup supplier. Explain that being open is likely to strengthen the customer's trust.",
                  feedback: `This is the best response. Nandi holds the ethical line while respecting Kagiso's underlying interest, a smooth customer relationship, and offering a better route to it. Customers generally trust suppliers who find and fix problems more than those who appear to have none. It preserves both her integrity and the relationship.`,
                  quality: "best",
                },
                {
                  text: "Report Kagiso's request to the MD immediately.",
                  feedback: `Escalation may become necessary if Kagiso insists on concealment, and safety issues may also need to be reported through formal channels. But going to the MD first, before giving Kagiso the chance to choose the right course, damages a valuable relationship unnecessarily. Start by influencing Kagiso directly, and escalate if he won't move.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "iwa-reputation",
              prompt:
                "How would the people you work with across the organisation describe the way you influence? What one habit would you most like them to associate with you a year from now?",
            },
            {
              type: "takeaways",
              items: [
                "Influence is a long game. Reputation determines whether you get a hearing in future.",
                "Use five tests for ethical influence: transparency, information, interest, reciprocity and headline.",
                "Grey areas such as selective information, ambushes, borrowed authority and false urgency have ethical alternatives.",
                "Under pressure to cross the line, use influence skills to meet the underlying need honestly, and escalate if needed.",
                "The most influential people are trusted because of a long record of credibility, reliability, fairness and generosity.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "iwa-m4-q1",
          prompt:
            "A manager raises a new technical objection every time you resolve the last one. What does this most likely indicate?",
          options: [
            "Your proposal has serious technical flaws",
            "There may be political or emotional resistance behind the technical objections",
            "The manager is simply very thorough",
            "You need to provide more data",
          ],
          correctIndex: 1,
          explanation:
            "Shifting objections are a classic sign that the real concern hasn't been voiced. A private, open question is more likely to surface it than another round of data.",
        },
        {
          id: "iwa-m4-q2",
          prompt:
            "You and a peer in another function can't agree because your teams' targets conflict. What is the best escalation approach?",
          options: [
            "Escalate to your own manager and ask them to overrule the peer",
            "Keep trying to persuade the peer indefinitely",
            "Send a detailed complaint to the peer's manager",
            "Propose a joint escalation, framed as a decision about priorities, with the trade-off and options set out fairly",
          ],
          correctIndex: 3,
          explanation:
            "Joint, decision-framed escalation treats the conflict as a legitimate priority question for senior leaders, preserving the relationship. Unilateral complaints or overrides damage trust.",
        },
        {
          id: "iwa-m4-q3",
          prompt:
            "A proposal threatens a department head's budget and headcount. What type of resistance should you expect, and what response is most likely to help?",
          options: [
            "Political resistance; understand what they would lose and look for ways to protect it or offer something they'd gain",
            "Technical resistance; provide more evidence",
            "Emotional resistance; acknowledge their feelings and move on",
            "No resistance if the business case is strong",
          ],
          correctIndex: 0,
          explanation:
            "Threats to resources and status produce political resistance. More data rarely helps; a different deal that protects or compensates what they'd lose often does.",
        },
        {
          id: "iwa-m4-q4",
          prompt:
            "Which pre-meeting practice is ethical?",
          options: [
            "Lining up supporters privately so that a sceptic is outvoted without warning",
            "Telling each attendee that the others have already agreed",
            "Briefing every key attendee beforehand, including those likely to disagree, and addressing their concerns where you can",
            "Asking the chair to limit discussion time so objections can't be raised",
          ],
          correctIndex: 2,
          explanation:
            "Pre-wiring is ethical when it's inclusive and gives everyone a fair hearing. Ambushes, false claims of consensus and stifling debate all cross the line.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "iwa-final-q1",
        prompt:
          "You've just joined a new organisation as a change lead and need several department heads to adopt a new process. What should your first priority be?",
        options: [
          "Meet each department head individually to understand their goals, pressures and concerns before proposing a detailed plan",
          "Present the full process to all department heads together and ask for their commitment",
          "Ask the CEO to announce the change so it has authority behind it",
          "Pilot the process in your own team and wait for others to notice",
        ],
        correctIndex: 0,
        explanation:
          "Early listening builds rapport, reduces perceived self-orientation and gives you the understanding to design a proposal people will support. Announcing or borrowing authority first tends to trigger resistance.",
      },
      {
        id: "iwa-final-q2",
        prompt:
          "A colleague is widely liked and always responsive, but stakeholders often ignore his recommendations because he's been wrong on the facts several times. Which component of trust should he work on?",
        options: ["Rapport", "Reliability", "Credibility", "Self-orientation"],
        correctIndex: 2,
        explanation:
          "His rapport and reliability are strong; it's his credibility (accuracy and expertise) that's weak. Bringing precise, verified facts and admitting the limits of his knowledge would help most.",
      },
      {
        id: "iwa-final-q3",
        prompt:
          "Your stakeholder map shows that the head of operations, who must approve your proposal, consistently follows the advice of a senior plant manager you barely know. What should you do?",
        options: [
          "Focus only on the head of operations, since they make the decision",
          "Build a relationship with the plant manager, understand their view and involve them in shaping the proposal",
          "Ask the head of operations to stop consulting the plant manager",
          "Present to the plant manager and head of operations together for efficiency",
        ],
        correctIndex: 1,
        explanation:
          "Informal influencers often shape decisions more than the formal decision-maker. Engaging the plant manager directly gives you a trusted route to the decision.",
      },
      {
        id: "iwa-final-q4",
        prompt:
          "A regional manager says, 'We can't implement the new customer-feedback system this year.' Which response best uncovers the interest behind this position?",
        options: [
          "'The executive committee has made it a priority for all regions.'",
          "'The other regions have already agreed.'",
          "'It's only a small change to your team's routine.'",
          "'What would make this difficult this year? What are your team's biggest pressures right now?'",
        ],
        correctIndex: 3,
        explanation:
          "Open questions about difficulties and pressures move beyond the position to the underlying interests, which may point to a workable solution such as timing or support.",
      },
      {
        id: "iwa-final-q5",
        prompt:
          "You need an IT manager to prioritise your project. You know she is under pressure to reduce the number of legacy systems her team supports. Which proposal is most likely to succeed?",
        options: [
          "Explain that your project is a strategic priority for the business",
          "Ask your director to instruct her manager to reprioritise",
          "Show how your project would allow two legacy systems to be retired, and offer your team's help with user testing",
          "Offer to take her to lunch to discuss it",
        ],
        correctIndex: 2,
        explanation:
          "Connecting your request to her most pressing interest (retiring legacy systems) and offering task-related help gives her a reason to want to say yes.",
      },
      {
        id: "iwa-final-q6",
        prompt:
          "Which statement uses scarcity ethically?",
        options: [
          "'Supplier onboarding takes about four months, so we need a decision by the end of June to meet the October launch.'",
          "'We have to decide today or we'll lose the opportunity.' (There is no deadline.)",
          "'Only a few departments will get this funding, so you'd better sign up now.' (Funding is not limited.)",
          "'Everyone else is about to commit, so this is your last chance.'",
        ],
        correctIndex: 0,
        explanation:
          "Ethical scarcity explains genuine time constraints and their real basis. The others invent or exaggerate scarcity, which fails the transparency test.",
      },
      {
        id: "iwa-final-q7",
        prompt:
          "Your proposal needs support from a sceptical finance director who was embarrassed by a failed project last year. How should you frame your first ask?",
        options: [
          "As the full programme with a three-year budget, to show ambition",
          "As a strategic imperative that cannot be delayed",
          "Through the CEO, so the finance director feels obliged to support it",
          "As a small, time-limited pilot with clear success criteria and a decision point before any further spending",
        ],
        correctIndex: 3,
        explanation:
          "A risk-averse stakeholder values risk reduction. A small, well-bounded first step makes it safe to say yes and builds the track record for bigger asks.",
      },
      {
        id: "iwa-final-q8",
        prompt:
          "You're building support for a proposal that requires agreement from three business-unit heads and approval from the COO. One business-unit head is influential and likely to oppose it. Which sequence is best?",
        options: [
          "COO first, then the business-unit heads",
          "Natural ally first, then the influential sceptic privately (adapting the proposal to address their concerns), then the third head, then the COO",
          "All three heads together in a workshop, then the COO",
          "The two easiest heads first, and the sceptic last so they face a majority",
        ],
        correctIndex: 1,
        explanation:
          "Starting with an ally strengthens the proposal, and engaging the influential sceptic early and privately lets their concerns shape the design before positions harden. Saving them for last risks an ambush dynamic.",
      },
      {
        id: "iwa-final-q9",
        prompt:
          "A senior colleague keeps raising new objections to your proposal in meetings, even after each is answered. Others are starting to follow his lead. What is the most effective next step?",
        options: [
          "Ask for a private conversation and ask openly whether there's something else about the proposal that concerns him",
          "Circulate a document rebutting each of his objections",
          "Ask the meeting chair to limit his speaking time",
          "Proceed without him, since the others will eventually come round",
        ],
        correctIndex: 0,
        explanation:
          "Shifting objections suggest hidden political or emotional resistance. A private, genuine question is the best way to surface and address it, and his influence over others makes it important to do so.",
      },
      {
        id: "iwa-final-q10",
        prompt:
          "You and the head of a peer function have tried twice to resolve a conflict between your teams' targets, without success. What should you do?",
        options: [
          "Escalate to your own manager without telling your peer",
          "Concede, since peer relationships matter more than targets",
          "Keep meeting until one of you gives in",
          "Suggest you jointly take the decision to your managers, presenting the trade-off and options fairly",
        ],
        correctIndex: 3,
        explanation:
          "When peers can't reconcile priorities set from above, a joint, decision-framed escalation is legitimate and preserves the relationship. Unilateral escalation or endless stalemate both cause harm.",
      },
      {
        id: "iwa-final-q11",
        prompt:
          "Your executive sponsor suggests telling the board that 'all regional heads support the proposal'. In fact, one has reservations she hasn't resolved. What should you do?",
        options: [
          "Go along with it, since the one regional head's reservations are minor",
          "Propose describing support accurately, for example 'four of five regional heads support it; the fifth has concerns about timing, which we're addressing', and explain why accuracy protects the sponsor",
          "Remove the regional head's name from the list of consulted stakeholders",
          "Ask the reluctant regional head to stay quiet at the board meeting",
        ],
        correctIndex: 1,
        explanation:
          "Overstating support fails the information and headline tests and puts the sponsor at risk if the board discovers the truth. Accurate framing with a plan to address concerns is both ethical and more credible.",
      },
      {
        id: "iwa-final-q12",
        prompt:
          "A peer's team did most of the analysis behind a recommendation that your sponsor praises you for in a leadership meeting. What is the best response?",
        options: [
          "Accept the praise and mention the peer privately later",
          "Say nothing, since correcting a senior person in a meeting is awkward",
          "Thank the sponsor and credit the peer's team specifically there and then, and tell the peer afterwards",
          "Correct the sponsor firmly, explaining you did very little",
        ],
        correctIndex: 2,
        explanation:
          "Giving specific credit publicly, at the moment it matters, reduces perceived self-orientation and builds trust with the peer, which is a foundation for future influence. It can be done graciously without embarrassing anyone.",
      },
    ],
  },
};

export default course;
