import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "executive-presence",
  description: `You know your subject. You've done the work. But in the executive meeting, the conversation moves on before you reach your point, or someone senior asks, "So what are you actually recommending?" Executive presence is often described as something mysterious: charisma, gravitas, "that certain something". In practice, most of what senior people read as presence comes down to learnable habits: getting to the point, structuring your thinking so others can follow it, staying composed under questioning, and saying clearly what you think and what you need.

**Executive Presence & Concise Communication** is a practical course in those habits. You'll learn to lead with the bottom line using BLUF and the Pyramid Principle, frame issues with SCQA, and cut emails and updates down to what a busy leader needs. You'll practise spoken structures for the 60-second update, techniques for handling tough questions without rambling or getting defensive, and the vocal and physical basics that make you sound as confident as you are, whether in a boardroom in Sandton or on a video call with a regional team.

The final module tackles the moments that test presence most: delivering bad news upward, disagreeing with someone more senior, and speaking up in a room where you're the most junior person. Every lesson includes before-and-after rewrites and realistic scenarios, so you build judgement, not just knowledge. Presence here isn't about being the loudest voice or adopting one cultural style. It's about being clear, credible and calm in your own way.`,
  outcomes: [
    "Explain what senior leaders actually read as executive presence, and identify the habits that undermine it",
    "Restructure any update, email or recommendation so the bottom line comes first, using BLUF and the Pyramid Principle",
    "Frame complex issues concisely with Situation–Complication–Question–Answer",
    "Deliver a clear 60-second spoken update and answer tough questions directly without rambling or defensiveness",
    "Use voice, pace, pauses and body language to project composure in person and on video",
    "Deliver bad news upward and disagree with senior colleagues in a way that builds rather than erodes trust",
  ],
  audience: [
    "Managers and specialists who are starting to present to executives, boards or senior clients",
    "Professionals who have been told they need 'more presence' or to 'get to the point faster'",
    "High-potential employees preparing for leadership roles",
    "Technical experts whose insight gets lost in detail when they communicate upward",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "what-presence-really-is",
      title: "What Executive Presence Really Is",
      summary:
        "Executive presence is less about charisma than about how people experience your judgement. This module breaks presence into observable components, busts some unhelpful myths, and explains how senior leaders listen, so you can communicate for the way they actually process information.",
      lessons: [
        {
          id: "presence-demystified",
          title: "Presence Demystified",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Ask ten senior leaders to define executive presence and you'll get ten answers. But ask them to describe someone who has it, and the descriptions converge quickly: *"She gets to the point." "He stays calm when things go wrong." "When she speaks, you know she's thought it through." "He tells you what he thinks, not what he thinks you want to hear."*

Notice what is missing from those descriptions: height, a deep voice, an expensive suit, a particular accent, an extroverted personality. Those can influence first impressions, and it would be naïve to pretend bias doesn't exist. But over time, the people who are trusted with bigger decisions are the ones whose **communication makes their judgement visible**.

That is the working definition for this course: **executive presence is the degree to which others trust your judgement, based on how you communicate it.**`,
            },
            {
              type: "framework",
              title: "The four components of presence",
              intro: "Each component is observable, which means each one can be practised.",
              steps: [
                { name: "Clarity", description: "You get to the point, structure your thinking so others can follow it, and say what you recommend. Listeners never have to work out what you mean." },
                { name: "Conviction", description: "You take a position and own it, while being honest about uncertainty. You don't hedge everything or hide behind 'it depends'." },
                { name: "Composure", description: "You stay steady under pressure, challenge and bad news. Your pace, tone and body language say 'I've got this' even when the situation is difficult." },
                { name: "Connection", description: "You understand what your audience cares about, listen properly and adapt. Presence is not a performance; it's a relationship." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Presence is not one cultural style",
              md: `In multicultural workplaces, including most South African organisations, people bring very different norms about directness, deference to seniority, eye contact and how much to say in meetings. Presence does not mean adopting the most assertive style in the room. Some of the most respected leaders are quiet and economical with words. What matters is that your contributions are clear, considered and confidently delivered *in your own voice*. This course gives you structures that work across styles.`,
            },
            {
              type: "text",
              md: `**The habits that erode presence** are usually small and repeated, which is good news, because small habits can be changed:

- **Burying the point.** Starting with background and working slowly towards a conclusion.
- **Over-qualifying.** "I might be wrong, but I just wondered whether possibly..." Every hedge tells the listener you don't trust your own view.
- **Over-explaining.** Answering a yes/no question with five minutes of context.
- **Visible anxiety.** Rushing, apologising repeatedly, reading slides word for word.
- **Defensiveness.** Treating every question as an attack and justifying rather than answering.
- **Not making an ask.** Ending with "so that's where we are" instead of "so I need a decision on X by Friday."`,
            },
            {
              type: "scenario",
              title: "Feedback from the MD",
              situation: `Siyabonga is a senior engineer at a Gauteng renewable-energy developer. He is technically outstanding and has just been promoted to project director. After his first presentation to the executive committee, the managing director tells his manager, "He clearly knows his stuff, but I came out not knowing what he wanted from us." Siyabonga's manager asks him what he plans to work on.`,
              question: "Which development focus will make the biggest difference?",
              options: [
                {
                  text: "Presentation skills training to become a more dynamic, energetic speaker.",
                  feedback: `Energy might help a little, but the MD's feedback isn't about delivery style. It's about clarity: the committee didn't know what Siyabonga wanted. A more dynamic version of an unclear message is still unclear.`,
                  quality: "poor",
                },
                {
                  text: "Adding more data to his slides so the committee can see the full basis for his thinking.",
                  feedback: `This is likely to make the problem worse. The committee already trusts his expertise; more data makes it even harder to find the point.`,
                  quality: "poor",
                },
                {
                  text: "Structuring his messages to lead with the recommendation and the specific ask, with the technical detail available behind it.",
                  feedback: `This addresses the actual feedback. Siyabonga's credibility on content is already strong; what's missing is clarity and an explicit ask. Restructuring his communication bottom-line-first is the highest-leverage change, and it's what the next module teaches.`,
                  quality: "best",
                },
                {
                  text: "Asking his manager to present to the committee on his behalf for the next few months.",
                  feedback: `This avoids the immediate risk, but it delays Siyabonga's development and may signal he isn't ready for the role. It's a short-term workaround, not a development plan.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "ep-presence-self-audit",
              prompt:
                "Which of the six presence-eroding habits do you recognise in yourself? Think of a recent meeting: where exactly did it show up, and what effect did it have?",
            },
            {
              type: "takeaways",
              items: [
                "Executive presence is the degree to which others trust your judgement, based on how you communicate it.",
                "Its four observable components are clarity, conviction, composure and connection.",
                "Presence is not one cultural or personality style. Quiet, economical communicators can have great presence.",
                "Presence is mostly eroded by small, repeated habits: burying the point, hedging, over-explaining, visible anxiety, defensiveness and no clear ask.",
              ],
            },
          ],
        },
        {
          id: "how-executives-listen",
          title: "How Executives Listen",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `To communicate concisely with senior people, it helps to understand the conditions they are listening under. These aren't excuses for impatience; they're simply the reality of senior roles.

**They are time-poor and context-switching.** A typical executive might move through eight or ten unrelated topics in a day: a customer escalation, a budget review, a hiring decision, a regulatory issue. Each time they arrive at your topic, they are carrying the last one in their head. The first thirty seconds of what you say decides whether they engage.

**They listen for decisions and implications.** Their core question is "what does this mean for me, and what do I need to do?" They're scanning for whether a decision is needed, whether there's a risk they should know about, and whether they can trust the person in front of them to handle it.

**They interrupt.** Not always out of rudeness: often because they've heard enough to decide, or because they need to steer you to what matters to them. If your point is at the end, an interruption means it never gets heard.`,
            },
            {
              type: "table",
              caption: "What you think they want versus what they actually need",
              headers: ["You might assume they want…", "What they usually need"],
              rows: [
                ["The full story, so they understand the effort involved", "The conclusion and its implications; effort is assumed"],
                ["Every option you considered", "Your recommendation and why, with alternatives available if asked"],
                ["Reassurance that everything is under control", "An honest picture of what's at risk and what you need"],
                ["Detailed data to prove your point", "The two or three numbers that matter, with the rest in reserve"],
                ["A polished, uninterrupted presentation", "A conversation that gets quickly to the decision"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "The 'elevator test'",
              md: `Before any senior interaction, ask: if I met this person in the lift and had 30 seconds, what would I say? That sentence is your opening. If you can't produce it, you're not yet clear enough in your own thinking, and no amount of slide design will fix that.`,
            },
            {
              type: "text",
              md: `**Listening mode varies.** Some senior leaders are "headline" listeners who want the bottom line and will ask for detail; others are "process" listeners who need to see your reasoning before they trust a conclusion. Engineers, actuaries and finance leaders sometimes fall into the second group. The solution isn't to abandon bottom-line-first. It's to lead with the conclusion and then offer the reasoning in a clear, structured way: "My recommendation is X. Let me walk you through the three reasons." That works for both types.`,
            },
            {
              type: "scenario",
              title: "The interrupted update",
              situation: `Mei Ling, a regional operations manager for a logistics company with depots in Johannesburg, Gaborone and Windhoek, is two minutes into updating the COO on a depot consolidation study. She's covering the methodology. The COO interrupts: "Sorry, I've got ten minutes. Where are you landing?"`,
              question: "What should Mei Ling do?",
              options: [
                {
                  text: "State the conclusion immediately: 'We should close the Gaborone depot and serve Botswana from Johannesburg. It saves about R6m a year with no drop in service levels. The decision I need is approval to start consultation with staff.' Then offer the reasoning if wanted.",
                  feedback: `This is exactly right. Mei Ling responds to the cue, gives the conclusion, the value and the ask in three sentences, and lets the COO pull the detail they want. It's a strong recovery, and next time she can open this way.`,
                  quality: "best",
                },
                {
                  text: "Apologise and quickly finish the methodology section so the conclusion makes sense.",
                  feedback: `The COO has explicitly asked for the conclusion. Continuing with methodology ignores the request and burns the limited time. The COO can ask about methodology if the conclusion surprises them.`,
                  quality: "poor",
                },
                {
                  text: "Say that the conclusion depends on the methodology and ask for a longer meeting next week.",
                  feedback: `This may feel thorough, but it reads as being unable to summarise one's own work. The COO will likely lose confidence and the decision will be delayed.`,
                  quality: "poor",
                },
                {
                  text: "Give the headline recommendation, then go back and finish the methodology before discussing the ask.",
                  feedback: `Giving the recommendation is the right instinct. But returning to methodology before the ask risks running out of time again. After the headline, go to the ask, then let the COO steer.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Executives are time-poor and context-switching. The first 30 seconds decide whether they engage.",
                "They listen for decisions, implications and whether they can trust you to handle the issue.",
                "Interruptions are often a request to get to the point. If your point is at the end, it may never be heard.",
                "Lead with the conclusion, then offer structured reasoning. This works for both headline and process listeners.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ep-m1-q1",
          prompt: "Which definition of executive presence does this course use?",
          options: [
            "The degree to which others trust your judgement, based on how you communicate it",
            "The ability to command a room through charisma and confidence",
            "A polished personal image, including dress and posture",
            "Seniority combined with strong technical expertise",
          ],
          correctIndex: 0,
          explanation:
            "The course treats presence as visible judgement: something others infer from your clarity, conviction, composure and connection. Image and charisma can influence first impressions, but trust is built on how you communicate your thinking.",
        },
        {
          id: "ep-m1-q2",
          prompt:
            "A team leader begins most contributions with 'This may be a silly point, but…' Which presence component does this most undermine?",
          options: ["Connection", "Composure", "Conviction", "Clarity"],
          correctIndex: 2,
          explanation:
            "Habitual hedging and self-deprecation signal that you don't trust your own view, which undermines conviction. If you're unsure, say specifically what you're unsure about instead.",
        },
        {
          id: "ep-m1-q3",
          prompt:
            "Why does an executive interrupting your update matter so much if you've structured it chronologically?",
          options: [
            "Because interruptions are always a sign of disrespect",
            "Because it shows the executive doesn't understand the topic",
            "Because you'll need to restart from the beginning",
            "Because your conclusion is at the end, so an interruption may mean it's never heard",
          ],
          correctIndex: 3,
          explanation:
            "With a chronological structure, the most important content comes last. Interruptions, which are common in senior settings, can cut it off entirely. Putting the conclusion first makes your message interruption-proof.",
        },
        {
          id: "ep-m1-q4",
          prompt:
            "Your CFO likes to understand the reasoning before accepting a conclusion. How should you structure your update?",
          options: [
            "Walk through the analysis step by step and reveal the recommendation at the end",
            "State your recommendation first, then say 'Let me walk you through the three reasons' and go through them clearly",
            "Send the full analysis in advance and skip the recommendation in the meeting",
            "Give only the recommendation, since detail wastes executive time",
          ],
          correctIndex: 1,
          explanation:
            "Leading with the conclusion and then giving structured reasoning serves both headline and process listeners. The CFO knows where you're going, so the reasoning is easier to follow and evaluate.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "bottom-line-first",
      title: "Bottom Line First",
      summary:
        "This module teaches the core structures of concise communication: BLUF and the Pyramid Principle for organising any message conclusion-first, SCQA for framing an issue in a few sentences, and the editing habits that cut emails and updates to what a busy reader needs.",
      lessons: [
        {
          id: "bluf-and-the-pyramid",
          title: "BLUF and the Pyramid Principle",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most of us were taught to communicate like a school essay or a detective story: introduction, background, evidence, and finally the conclusion. It feels logical because it mirrors how we *discovered* the answer. But it's the opposite of how a busy reader wants to *receive* it.

**BLUF**, short for *bottom line up front*, is a convention that started in military communication and is now common in business. The rule is simple: the first sentence or two should tell the reader the conclusion and what, if anything, they need to do. Everything else is support.

The **Pyramid Principle**, a well-known approach developed in management consulting, extends this into a full structure. Your main point sits at the top. Beneath it are a small number of supporting points (ideally three) that together justify it. Beneath each of those is the evidence. Readers can stop at any level and still have a coherent message.`,
            },
            {
              type: "framework",
              title: "Building a message pyramid",
              steps: [
                { name: "The governing thought", description: "One sentence that states your conclusion, recommendation or key message. If the reader remembers only this, what should it be?" },
                { name: "Key supporting points", description: "Two to four reasons, arguments or components that together justify the governing thought. Each should be a full sentence that makes a claim, not a topic label." },
                { name: "Evidence", description: "Data, examples and analysis beneath each supporting point. This is where detail lives, and where much of it can be held in reserve." },
                { name: "Check the logic", description: "Read upwards: does each group of evidence prove its point? Do the points together prove the governing thought? Is anything missing or overlapping?" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Before and after: a rambling update",
              md: `**Before:**
"Hi Priya, as you know we started looking at the call-centre staffing model in January after the complaints spike. We pulled six months of call data and found that volumes peak between 8 and 10 a.m. and again from 4 to 6 p.m., but our shift pattern is a flat 8-to-5. We also spoke to team leaders, who said absenteeism is highest on Mondays. Looking at a few options, including hiring, outsourcing overflow and changing shifts, it seems the shift change is the cheapest. So I think we should probably look at moving to staggered shifts, if you agree?"

**After:**
"Hi Priya, **I recommend moving the call centre to staggered shifts from 1 April. It should cut wait times at peak by about half with no extra headcount. I need your approval by the 15th to start consulting the team.**

Three reasons:
1. **Our staffing doesn't match demand.** Calls peak 8–10 a.m. and 4–6 p.m.; our shifts are a flat 8-to-5.
2. **Staggered shifts are the cheapest fix.** Hiring would cost about R1.2m a year; outsourcing overflow about R800,000. Re-rostering costs almost nothing.
3. **Team leaders support it,** and it lets us address Monday absenteeism with extra cover.

Full data attached."`,
            },
            {
              type: "text",
              md: `Look at what changed. The facts are identical, but the "after" version:

- States the **recommendation, benefit and ask** in the first two sentences.
- Turns vague hedges ("it seems", "probably", "if you agree?") into a **clear position**.
- Groups the evidence under **three claim-style points**, each in bold so Priya can skim.
- Moves the detailed data to an attachment.

Priya can now approve it from her phone between meetings. That is the practical test of a well-structured message.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "BLUF is not bluntness",
              md: `Leading with the conclusion doesn't mean dropping courtesy or context. A brief, warm greeting is fine. And for sensitive messages, such as bad news for the reader or feedback on their work, a sentence of framing before the bottom line can be appropriate. We'll cover that in Module 4. The principle is that the reader shouldn't have to *hunt* for the point.`,
            },
            {
              type: "scenario",
              title: "Choosing the governing thought",
              situation: `Olumide, a category manager at a national retailer, has analysed why sales of the private-label snack range have fallen 12% this year. He found three causes: a competitor's price cuts, poor shelf placement in 40% of stores after a layout change, and two product lines that were discontinued without replacement. He believes the shelf placement is the biggest and most fixable issue. He's writing to the trading director.`,
              question: "Which is the best governing thought for his message?",
              options: [
                {
                  text: "'We can recover most of the 12% decline in private-label snacks by fixing shelf placement in the 40% of stores where the new layout moved them out of sight. I'd like approval to issue revised planograms next week.'",
                  feedback: `This is the strongest governing thought. It leads with the most actionable insight, implies the value, and makes a specific ask. The three causes can sit beneath it as supporting points, with competitor pricing and discontinued lines flagged as secondary issues.`,
                  quality: "best",
                },
                {
                  text: "'I've completed my analysis of the private-label snack range and wanted to share the findings.'",
                  feedback: `This announces that a message exists but contains no content. The trading director still doesn't know what Olumide found or what he wants.`,
                  quality: "poor",
                },
                {
                  text: "'Private-label snack sales are down 12% for three reasons: competitor pricing, shelf placement and discontinued lines.'",
                  feedback: `This summarises the findings, which is much better than an announcement. But it doesn't tell the director what to do or which cause matters most. It's a good supporting point, not the governing thought.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "ep-pyramid-practice",
              prompt:
                "Pick an email or update you need to send this week. Write the governing thought in one sentence, then two to four claim-style supporting points beneath it.",
            },
            {
              type: "takeaways",
              items: [
                "BLUF: the first sentence or two should state the conclusion and what the reader needs to do.",
                "The Pyramid Principle: one governing thought, a few supporting points that make claims, evidence beneath each.",
                "Supporting points should be full sentences that assert something, not topic labels.",
                "Test: could the reader act on your message from their phone between meetings?",
                "BLUF isn't bluntness. Keep courtesy; just don't make the reader hunt for the point.",
              ],
            },
          ],
        },
        {
          id: "framing-with-scqa",
          title: "Framing Issues with SCQA",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `BLUF tells you to put the answer first. But sometimes your audience needs a few sentences of context before the answer makes sense. They may be new to the topic, or the answer may be surprising. **SCQA** (Situation, Complication, Question, Answer) is a compact way to provide that context without rambling. It's often used to open presentations, executive summaries and proposals.`,
            },
            {
              type: "framework",
              title: "SCQA",
              intro: "Each element is usually one or two sentences. The whole thing should take under a minute to say.",
              steps: [
                { name: "Situation", description: "The stable, agreed background: something the audience already knows and accepts. 'We've grown our online sales by 30% a year for three years.'" },
                { name: "Complication", description: "What has changed, gone wrong or created tension. 'But delivery costs have grown faster, and online orders now lose us R18 each on average.'" },
                { name: "Question", description: "The question the complication raises, often implicit. 'How do we keep growing online without losing more money?'" },
                { name: "Answer", description: "Your recommendation or key message: the governing thought of your pyramid. 'Introduce a R500 minimum for free delivery and shift lower-value orders to click-and-collect.'" },
              ],
            },
            {
              type: "text",
              md: `The power of SCQA is that it creates a small moment of tension (the complication) that makes the audience *want* the answer. It also forces you to identify the real problem, which is often the hardest part.

**SCQA and BLUF work together.** In an email to someone who already knows the background, go straight to the answer (BLUF). In a presentation to a mixed audience, or a proposal that introduces a new issue, use SCQA as a 30-second opening, and then deliver the answer and pyramid as usual. You can also reorder it: **ASC** (Answer, then Situation and Complication as the "why") is a good hybrid when you want the answer first but still need context.`,
            },
            {
              type: "table",
              caption: "SCQA in different settings",
              headers: ["Setting", "Situation", "Complication", "Answer"],
              rows: [
                ["IT proposal", "Our branch staff all use the same shared laptops.", "Three were stolen this year with unencrypted client data, and the regulator now expects breach notification.", "Encrypt all 180 devices this quarter at a cost of about R70,000."],
                ["HR update", "We hired 60 graduates last year, our largest intake.", "Twenty-one have already left, mostly citing lack of structured development.", "Launch a 12-month rotation and mentoring programme for this year's intake."],
                ["Client pitch", "Your stores have consistent footfall across Gauteng.", "Conversion in your Pretoria stores is 30% below the rest.", "A targeted staffing and layout pilot in three Pretoria stores to close the gap."],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Common SCQA mistakes",
              md: `**A situation that isn't agreed.** If the audience disputes your situation, you've lost them in the first sentence. Keep it factual and uncontroversial.

**A complication that's too weak.** "Things could be better" creates no tension. Make it concrete and, ideally, quantified.

**Too long.** SCQA is an opener, not the whole presentation. If your situation takes three slides, you're telling history.`,
            },
            {
              type: "scenario",
              title: "Opening the board presentation",
              situation: `Kerry-Anne, the head of customer experience at a medical-aid scheme in Cape Town, has five minutes with the board to propose a R4m investment in a new member app. The board is mostly non-executive directors who don't follow operational details closely. She drafts four possible openings.`,
              question: "Which opening is best?",
              options: [
                {
                  text: "'I'd like to talk you through our digital roadmap, which has four phases over the next three years, starting with…'",
                  feedback: `This opens with a plan rather than a reason. The board doesn't yet know why they should care about a roadmap, and five minutes will disappear on phase descriptions.`,
                  quality: "poor",
                },
                {
                  text: "'I'm asking for R4m for a new member app that will cut call-centre volumes by a third.'",
                  feedback: `Admirably BLUF, and it would work well for an audience that already understands the problem. For non-executives who don't follow operational detail, a single sentence of context would help the number land.`,
                  quality: "ok",
                },
                {
                  text: "'Before I start, I want to thank the board for its continued support of the digital agenda, and acknowledge the hard work of my team.'",
                  feedback: `Thanking people is gracious, but it uses precious seconds and delays the substance. A brief thanks at the end, or none at all, is better in a five-minute slot.`,
                  quality: "poor",
                },
                {
                  text: "'Members contact us 1.2 million times a year, mostly by phone. Calls now cost R65 each, and our satisfaction scores have dropped two years running because of wait times. The question is how to serve members better while controlling cost. I'm proposing a R4m member app that we expect to cut calls by a third and pay back within two years.'",
                  feedback: `This is a well-executed SCQA. In about 30 seconds it gives an agreed situation, a concrete complication, the implicit question and a clear answer with value. Non-executives now have the context to engage with the proposal.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "SCQA (Situation, Complication, Question, Answer) frames an issue in under a minute.",
                "The complication creates tension that makes the audience want your answer.",
                "Use BLUF when the audience knows the background; use SCQA when they need brief context. ASC is a useful hybrid.",
                "Keep the situation uncontroversial, the complication concrete, and the whole thing short.",
              ],
            },
          ],
        },
        {
          id: "cutting-ruthlessly",
          title: "Cutting Ruthlessly: Concise Writing",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Structure gets your point to the top. Editing removes everything that slows the reader down on the way. Most first drafts can lose a third of their words with no loss of meaning, and they usually gain clarity in the process. Concise writing isn't about being curt. It's about respecting the reader's time.`,
            },
            {
              type: "framework",
              title: "The five-cut edit",
              intro: "Run every important message through these five passes before sending.",
              steps: [
                { name: "Cut the warm-up", description: "Delete opening lines that don't carry content: 'I hope you're well', 'I just wanted to reach out to', 'As per my previous email'. One brief courtesy is fine; three is a preamble." },
                { name: "Cut the hedges", description: "Remove 'just', 'quite', 'I think maybe', 'sort of', 'it seems that'. Where uncertainty is real, state it specifically: 'Our estimate is R2m, give or take 20%.'" },
                { name: "Cut the history", description: "Remove narrative about how you got here unless the reader needs it to act. Put it in an attachment or leave it out." },
                { name: "Replace long phrases", description: "'In order to' → 'to'. 'At this point in time' → 'now'. 'Due to the fact that' → 'because'. 'Make a decision' → 'decide'." },
                { name: "Make the ask unmissable", description: "State what you need, from whom and by when, near the top and, if helpful, again at the end." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Before and after: a request email",
              md: `**Subject:** Quick question

**Before (118 words):** "Hi Johan, I hope you had a good weekend. I just wanted to reach out regarding the supplier contract for the Polokwane site, which I know you've been quite busy with. As you may recall, we discussed this briefly a couple of weeks ago and I think we agreed that it would probably make sense to look at extending it, although I wasn't completely sure whether you wanted to wait for the new tender process. Anyway, the current contract actually expires at the end of the month, so I think we may need to make a decision fairly soon in order to avoid any gaps in service. Would you be able to let me know your thoughts when you get a chance? Thanks so much!"

**Subject:** Decision needed by Friday: extend Polokwane supplier contract?

**After (52 words):** "Hi Johan, the Polokwane supplier contract expires on the 31st. I recommend a three-month extension on current terms, so there's no gap in service while the new tender runs. Can you confirm by Friday? If you'd rather not extend, we'll need to arrange interim cover this week. Thanks."`,
            },
            {
              type: "text",
              md: `**Subject lines and first lines do most of the work.** Many senior people triage email from the preview pane. A subject like "Quick question" or "Update" tells them nothing; "Decision needed by Friday: extend Polokwane contract?" tells them the topic, the action and the deadline before they open it.

**Formatting helps skimmers.** Use short paragraphs, bold for key points, numbered lists for options or steps, and tables for comparisons. Avoid walls of text. On a phone screen, a 200-word paragraph is a wall.

**Know when not to email.** If a topic is sensitive, complicated or likely to need back-and-forth, a short call or meeting followed by a brief written summary is usually more concise overall than a long email thread.`,
            },
            {
              type: "scenario",
              title: "The hedged recommendation",
              situation: `Aisha, a senior analyst at an investment firm in Johannesburg, writes in a memo to the investment committee: "Based on our analysis, it would seem that there may potentially be grounds to consider possibly reducing our exposure to the sector, although of course there are a number of factors to take into account and the picture is not entirely clear."`,
              question: "What is the best rewrite?",
              options: [
                {
                  text: "'We should exit the sector immediately.'",
                  feedback: `Concise and confident, but it overshoots. Aisha's original recommendation was to reduce exposure, not exit, and there is genuine uncertainty. Removing all nuance trades one problem for another.`,
                  quality: "ok",
                },
                {
                  text: "'There are arguments on both sides regarding sector exposure, which the committee may wish to discuss.'",
                  feedback: `This removes the hedging words but also the recommendation. The committee asked for analysis precisely so that someone would take a view. Handing the question back is not concise; it's evasive.`,
                  quality: "poor",
                },
                {
                  text: "'We recommend reducing our sector exposure from 12% to 7% of the portfolio over the next quarter. The main risk to this view is a faster-than-expected recovery in commodity prices, which we'll monitor monthly.'",
                  feedback: `This is the best rewrite. It's specific (from 12% to 7%, over a quarter), takes a clear position and handles uncertainty precisely by naming the main risk and how it will be tracked. That is conviction without false certainty.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "ep-five-cut-edit",
              prompt:
                "Take the last long email you sent. Run it through the five-cut edit. How many words could you remove, and what was the most common type of cut?",
            },
            {
              type: "takeaways",
              items: [
                "Most first drafts can lose a third of their words and become clearer.",
                "Use the five-cut edit: warm-up, hedges, history, long phrases, and make the ask unmissable.",
                "Handle real uncertainty precisely ('give or take 20%', 'the main risk is…') rather than with vague hedges.",
                "Subject lines and first lines do most of the work. Make them say topic, action and deadline.",
                "Format for skimmers and phone screens, and know when a short call beats a long email.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ep-m2-q1",
          prompt: "Which of these is the best 'governing thought' at the top of a message pyramid?",
          options: [
            "'Update on the warehouse review'",
            "'There are several issues with the warehouse that we need to discuss'",
            "'I've finished reviewing the warehouse and have some findings'",
            "'We should move to a two-shift warehouse operation from July, which will clear the order backlog within six weeks without new hires'",
          ],
          correctIndex: 3,
          explanation:
            "A governing thought is a single sentence stating your conclusion or recommendation. The others are topic labels or announcements that tell the reader nothing about what you think.",
        },
        {
          id: "ep-m2-q2",
          prompt:
            "In the SCQA framework, what is the purpose of the 'Complication'?",
          options: [
            "To list all the risks of your recommendation",
            "To introduce the change or tension that makes the audience want an answer",
            "To show that the issue is too complicated for a simple answer",
            "To acknowledge objections before they are raised",
          ],
          correctIndex: 1,
          explanation:
            "The complication is what has changed or gone wrong. It turns a stable situation into a problem worth solving and makes the audience receptive to your answer.",
        },
        {
          id: "ep-m2-q3",
          prompt: "Which subject line is most effective for a senior reader?",
          options: [
            "'Approval needed by Thursday: R250k for festive-season temp staff'",
            "'Festive season'",
            "'Following up'",
            "'Quick question about the festive season if you have a moment'",
          ],
          correctIndex: 0,
          explanation:
            "The best subject line conveys topic, action and deadline before the email is opened. Senior readers often triage from the preview pane.",
        },
        {
          id: "ep-m2-q4",
          prompt:
            "Your forecast is genuinely uncertain. Which sentence handles the uncertainty best?",
          options: [
            "'It's hard to say, but revenue might possibly be somewhere around R40m.'",
            "'Revenue will be R40m.'",
            "'We expect revenue of about R40m, with a range of R36m to R44m depending mainly on the timing of the Mabena contract.'",
            "'Revenue is uncertain at this stage, so we'll confirm next quarter.'",
          ],
          correctIndex: 2,
          explanation:
            "Precise uncertainty (a central estimate, a range and the main driver) shows conviction and honesty together. Vague hedges undermine confidence; false certainty undermines credibility.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "speaking-with-presence",
      title: "Speaking with Presence",
      summary:
        "Spoken communication adds pressure: no editing, live questions and visible nerves. This module gives you a structure for the 60-second update, techniques for answering tough questions directly, and the vocal and physical basics of composure in person and on video.",
      lessons: [
        {
          id: "the-sixty-second-update",
          title: "The 60-Second Update",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Much of your visibility with senior people happens in short spoken moments: a round-the-table update in a leadership meeting, a corridor conversation, the first minute of a call before someone more senior takes over. These moments shape how you're perceived more than the occasional big presentation.

The challenge is that speaking off the cuff tends to produce the chronological ramble we've been working to avoid. The fix is to have a **default spoken structure** you can reach for automatically.`,
            },
            {
              type: "framework",
              title: "Headline – Three – Ask",
              intro: "A simple spoken structure for any update of 30 to 90 seconds.",
              steps: [
                { name: "Headline", description: "One sentence: the most important thing the listener needs to know. 'The Durban launch is on track for 1 March, but we have a supplier risk I need your help with.'" },
                { name: "Three points", description: "Up to three short points that support or explain the headline. Signpost them: 'Three things: first… second… third…' Listeners can hold three; beyond that, they lose track." },
                { name: "Ask or close", description: "What you need, or a clear close if nothing is needed. 'I'd like you to call their MD this week.' or 'No action needed; I'll update you on the 15th.'" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Before and after: the round-the-table update",
              md: `**Before:** "So, um, on the Durban side, we've had quite a busy month. We had the site visit, which went well, and then there were some discussions with the landlord about the fit-out, and we're still waiting on the signage. Oh, and the main packaging supplier said they might have some delays, which we're looking into. But overall I think we're in a good place."

**After:** "Durban is on track for 1 March, with one risk I need help on. Three points. First, the fit-out is agreed with the landlord and starts Monday. Second, signage is ordered and arrives mid-February. Third, our main packaging supplier has warned of a three-week delay, which would push launch to late March. My ask: Thabo, could you call their MD this week? A call from you will carry more weight than one from me."

**Time:** about 40 seconds. The meeting now knows the status, the risk and who needs to do what.`,
            },
            {
              type: "text",
              md: `**Prepare even for informal moments.** Before any meeting where you might be asked for an update, spend two minutes writing your headline and three points on a note. You won't read it out, but having rehearsed the structure means you'll produce it under pressure. Over a few months, this becomes automatic.

**Signposting is your friend.** In writing, readers can see the structure. In speech, they can't, so you have to announce it. "Three things." "First." "The second point is." "So, my ask." These small phrases make you sound organised and help the listener follow, even if they're also reading their phone.

**Stop when you've finished.** One of the most presence-eroding habits in spoken updates is not knowing how to end, adding "so yeah, that's basically it, I think, unless anyone has questions…" Say your ask or close and then stop. Silence after a clear point is confident, not awkward.`,
            },
            {
              type: "scenario",
              title: "The surprise question",
              situation: `Tumi, a product manager at a Johannesburg fintech, is attending an executive meeting to present a different item. The CEO suddenly turns to her: "Tumi, while you're here, where are we on the merchant onboarding problem?" She knows the details well but hasn't prepared an update.`,
              question: "What's the best way for Tumi to respond?",
              options: [
                {
                  text: "Say she'd rather not give an off-the-cuff update and offer to send a written summary later.",
                  feedback: `Offering a written follow-up is fine as an addition, but declining to answer at all misses a valuable visibility moment and may suggest she doesn't have a grip on her own area.`,
                  quality: "poor",
                },
                {
                  text: "Take a breath and give a headline-three-ask answer: 'We've halved the onboarding time from ten days to five. Three things: the new ID verification is live, the backlog has cleared, and we're targeting three days by June. No decision needed today.'",
                  feedback: `This is ideal. A brief pause to gather her thoughts is perfectly acceptable, and the structure means she sounds prepared even though she wasn't. The CEO gets the status, the evidence and clarity on whether action is needed.`,
                  quality: "best",
                },
                {
                  text: "Walk through the history of the problem from the beginning so the CEO has full context.",
                  feedback: `The CEO asked "where are we?", which is a status question. Starting from the history risks a long, unfocused answer and an interruption before she reaches the current state.`,
                  quality: "poor",
                },
                {
                  text: "Give a quick headline ('Much better, about half the time it was') and offer details afterwards.",
                  feedback: `Leading with a headline is right, and offering detail later is sensible. But the answer is a little thin. Adding two or three specific supporting points would make it far more convincing.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "ep-sixty-second",
              prompt:
                "Write a headline, three points and an ask for an update on your most important current piece of work. Say it out loud and time it. Could you get it under 60 seconds?",
            },
            {
              type: "takeaways",
              items: [
                "Short spoken moments shape senior perceptions more than occasional big presentations.",
                "Use Headline – Three – Ask as your default spoken structure.",
                "Signpost out loud ('Three things… first…'), because listeners can't see your structure.",
                "Prepare even for informal moments: two minutes on a note is enough.",
                "Stop cleanly after your ask. Confident silence beats a trailing ending.",
              ],
            },
          ],
        },
        {
          id: "handling-tough-questions",
          title: "Handling Tough Questions",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Questions are where presence is really tested. Anyone can deliver a rehearsed update; how you respond to a challenge reveals whether you understand your material and can stay composed. Senior people often ask tough questions not to catch you out, but to test whether they can trust your judgement. Treat questions as an opportunity, not a threat.`,
            },
            {
              type: "framework",
              title: "The PAUSE method for tough questions",
              steps: [
                { name: "Pause", description: "Take a breath before answering. A two-second pause looks thoughtful, not unprepared. It also stops you blurting out a defensive reaction." },
                { name: "Answer the actual question", description: "Start with a direct answer: yes, no, a number, or your view. Then explain. Don't start with context and make the listener wait." },
                { name: "Use evidence briefly", description: "Support your answer with one or two facts, not your entire analysis." },
                { name: "State limits honestly", description: "If you don't know, say so and commit to finding out. If there's uncertainty, name it specifically." },
                { name: "End and check", description: "Stop talking. If helpful, check: 'Does that answer your question?' Don't keep adding." },
              ],
            },
            {
              type: "table",
              caption: "Common tough questions and how to handle them",
              headers: ["Question type", "Example", "What works"],
              rows: [
                ["The challenge to a number", "'Where does R4m come from? That looks high.'", "Give the key assumption directly: 'It's 2,000 accounts at R2,000 each. The account number is the main assumption; it's based on last year's conversion.'"],
                ["The 'why didn't you' question", "'Why didn't you consider outsourcing?'", "If you did: 'We did. It cost about 40% more and we'd lose control of quality.' If you didn't: 'We didn't look at it in detail. I can do so by Friday.'"],
                ["The hostile framing", "'Isn't this just another IT project that'll go over budget?'", "Acknowledge the concern, then address it: 'That's a fair worry given past projects. Here's what's different: a fixed-price contract and a go/no-go gate in month two.'"],
                ["The question you can't answer", "'What's the impact on our BEE scorecard?'", "'I don't know yet. I'll check with procurement and come back to you by Wednesday.'"],
                ["The off-topic question", "A detailed question unrelated to the decision", "Answer briefly if you can, then offer to follow up: 'Short answer is X; happy to go into detail separately so we can get to the decision.'"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Never bluff",
              md: `Guessing confidently and being wrong in front of senior people is far more damaging than saying "I don't know". Executives remember who gave them bad information. "I don't know, I'll find out by Thursday" is a perfectly professional answer, as long as you don't use it for things you clearly should know, and as long as you follow up when promised.`,
            },
            {
              type: "text",
              md: `**Defensiveness is the biggest trap.** When challenged, it's natural to justify yourself: to explain how hard you worked, how complicated it was, or why it wasn't your fault. Listeners hear this as insecurity. Compare "Well, we had a lot of constraints, and the data wasn't available, and the timeline was very tight…" with "Fair challenge. The data on regional costs was incomplete, so we used national averages. If regional costs are 10% higher, the saving drops to R3.5m. Still worth doing, in my view." The second answer concedes the weakness, quantifies it and holds a position. That is composure.

**Bridging** is a technique for steering back to your key message after answering. Answer the question properly first, then link: "…and that's exactly why I'm recommending the phased approach." Use it sparingly. If you bridge without answering, it looks like evasion, which damages trust.`,
            },
            {
              type: "scenario",
              title: "The challenge from the CFO",
              situation: `Ravi, a marketing director at a consumer electronics retailer, is presenting results from a festive-season campaign. The CFO interrupts: "You've told us sales were up 18%. But we cut prices by 15% across the board at the same time. How do you know the campaign did anything?" Ravi had expected this question but feels his face getting hot.`,
              question: "Which response shows the most presence?",
              options: [
                {
                  text: "'Well, the campaign was carefully designed with our agency, and the creative tested really well with focus groups, so we're confident it had a big impact.'",
                  feedback: `This doesn't answer the question. Creative quality and focus-group results aren't evidence of incremental sales. The CFO will hear it as a non-answer and trust the campaign results less.`,
                  quality: "poor",
                },
                {
                  text: "'Honestly, it's very hard to know. Marketing attribution is notoriously difficult.'",
                  feedback: `Honest, but it concedes too much. If Ravi has any comparison data, he should use it. Saying "it's hard to know" without offering any evidence makes the whole campaign look unjustified.`,
                  quality: "ok",
                },
                {
                  text: "'That's a fair question. We can't fully separate the two, but stores that received the campaign saw sales up 18%, against 9% in comparable stores with the same price cuts but no campaign. So we estimate the campaign added about half the growth.'",
                  feedback: `Excellent. Ravi acknowledges the challenge, concedes the limitation honestly, and then gives specific evidence from a comparison group that directly addresses the CFO's question. It's calm, direct and credible.`,
                  quality: "best",
                },
                {
                  text: "'With respect, I think the campaign's impact is fairly obvious from the results.'",
                  feedback: `This is defensive and dismissive of a legitimate question. The CFO is right that the price cut is a confounding factor. Brushing it aside will erode Ravi's credibility with the whole room.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Tough questions test whether you can be trusted. Treat them as opportunities.",
                "Use PAUSE: pause, answer the actual question first, brief evidence, state limits honestly, end and check.",
                "Never bluff. 'I don't know; I'll confirm by Thursday' is professional, if you follow through.",
                "Avoid defensiveness: concede genuine weaknesses, quantify them and hold your position if it still stands.",
                "Bridge back to your message only after answering properly.",
              ],
            },
          ],
        },
        {
          id: "voice-body-composure",
          title: "Voice, Body and Composure",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Structure and content are the foundation of presence, but how you sound and look while delivering them matters too. Under pressure, most people's delivery changes in predictable ways: they speed up, their pitch rises, they fill silences with "um" and "so", their posture closes, and they stop making eye contact. Audiences read these signals as nervousness, even when the content is excellent.

The goal isn't to become a polished performer. It's to remove the signals that distract from your message, so your content can do its work.`,
            },
            {
              type: "framework",
              title: "Five delivery basics",
              steps: [
                { name: "Pace", description: "Slow down, especially at the start and when you state your key point. Nerves speed you up, so aim to feel slightly too slow; to the audience it will sound measured." },
                { name: "Pauses", description: "Pause after your headline and before your ask. Pauses signal confidence and give listeners time to absorb. They also replace filler words." },
                { name: "Pitch and volume", description: "Let statements end on a downward note. A rising pitch at the end turns statements into questions and sounds uncertain. Speak loudly enough for the back of the room or a weak microphone." },
                { name: "Posture and stillness", description: "Sit or stand grounded, with both feet planted and hands visible and still between gestures. Constant fidgeting, swaying or touching your face reads as anxiety." },
                { name: "Eye contact", description: "In person, look at individuals for a full thought rather than scanning. On video, look at the camera when making your key points. Be aware that norms around eye contact vary between cultures; aim for steady and engaged, not intense." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Presence on video calls",
              md: `Much senior communication now happens on screen, where presence is harder to project. A few practical basics make a big difference:

- **Camera at eye level**, face well lit from the front, plain background.
- **Look at the lens** for your headline and ask, not at the faces on screen.
- **Unmute and pause briefly** before speaking, to avoid being cut off by audio lag.
- **Lean in slightly** and keep gestures within the frame.
- **Have your headline-three-ask written on a sticky note** beside the camera.
- If load-shedding or connectivity is a risk, have a backup: phone hotspot, a dial-in number, or a colleague who can share your slides.`,
            },
            {
              type: "text",
              md: `**Managing nerves.** Almost everyone gets nervous before high-stakes conversations, including very senior people. The aim isn't to eliminate nerves but to stop them leaking into your delivery. Practical techniques that help:

- **Prepare the first 30 seconds word-perfectly.** Nerves are worst at the start. A confident opening settles you for the rest.
- **Slow your breathing** before you begin: a slow exhale longer than the inhale, repeated a few times.
- **Reframe the adrenaline.** The physical sensations of nerves and excitement are very similar. Telling yourself "I'm ready" rather than "I'm nervous" can help.
- **Focus outward.** Concentrate on the audience and what they need, rather than on how you're coming across.
- **Record yourself** rehearsing an update on your phone. It's uncomfortable, but it's the fastest way to spot filler words and rushing.`,
            },
            {
              type: "scenario",
              title: "The fast talker",
              situation: `Precious is a talented compliance manager at a Johannesburg bank. Colleagues say she speaks so fast in meetings that executives struggle to keep up, and she often ends sentences on a rising tone. She's about to present a new policy to the risk committee and wants to improve quickly.`,
              question: "What is the most effective preparation?",
              options: [
                {
                  text: "Write out her whole presentation and read it word for word, so she can control her pace.",
                  feedback: `Reading a script usually makes delivery flatter and reduces eye contact, which undermines presence in a different way. Scripting the opening is helpful; scripting everything isn't.`,
                  quality: "poor",
                },
                {
                  text: "Record a rehearsal on her phone, listen for pace and rising endings, then practise her opening and key point with deliberate pauses and a downward finish.",
                  feedback: `This is the most effective approach. Recording gives her objective feedback, and focusing practice on the opening and key point, where impact and nerves are highest, gives the biggest return in limited time.`,
                  quality: "best",
                },
                {
                  text: "Ask a colleague to signal her during the meeting if she's going too fast.",
                  feedback: `This could help as a backup, but it may also distract her mid-presentation. It addresses the symptom in the moment rather than building the habit beforehand.`,
                  quality: "ok",
                },
              ],
            },
            {
              type: "reflection",
              key: "ep-delivery-habit",
              prompt:
                "Record yourself giving a 60-second update. Watch or listen back once. Which one delivery habit (pace, pauses, rising pitch, filler words, fidgeting, eye contact) would make the biggest difference if you changed it?",
            },
            {
              type: "takeaways",
              items: [
                "Under pressure, delivery tends to speed up, rise in pitch and fill with filler words. Audiences read this as nerves.",
                "Focus on five basics: pace, pauses, downward pitch at the end of statements, grounded posture and steady eye contact.",
                "On video, look at the lens for key points, light your face, pause after unmuting and have a connectivity backup.",
                "Prepare your first 30 seconds word-perfectly, breathe slowly and focus outward on the audience.",
                "Record yourself. It's the fastest route to improvement.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ep-m3-q1",
          prompt: "In the Headline – Three – Ask structure, what should you do after making your ask?",
          options: [
            "Summarise all three points again",
            "Stop talking and let the listener respond",
            "Add any extra details you forgot",
            "Ask whether everyone agrees with each point",
          ],
          correctIndex: 1,
          explanation:
            "Ending cleanly after your ask is a strong presence signal. Trailing endings ('so yeah, I think that's basically it…') undermine an otherwise clear update.",
        },
        {
          id: "ep-m3-q2",
          prompt:
            "An executive asks, 'Will this be finished by June?' Which answer best follows the PAUSE method?",
          options: [
            "'Well, there are a lot of moving parts, and the vendor has been a bit slow, but we're working hard on it, so hopefully…'",
            "'Absolutely, no problem at all.'",
            "'It depends on several factors.'",
            "'Probably not. We're tracking to mid-July because data migration is running three weeks behind. If we add a second tester, we could recover two of those weeks.'",
          ],
          correctIndex: 3,
          explanation:
            "PAUSE means answering the actual question first ('Probably not'), then giving brief evidence and a constructive option. The other answers are evasive, overconfident or non-committal.",
        },
        {
          id: "ep-m3-q3",
          prompt:
            "A board member asks about the effect of your proposal on a regulatory ratio you're not familiar with. What should you do?",
          options: [
            "Give an estimate based on your general understanding",
            "Redirect to the parts of the proposal you know best",
            "Say you don't know, and commit to finding out from the right person by a specific date",
            "Say the question isn't relevant to the decision",
          ],
          correctIndex: 2,
          explanation:
            "Never bluff. A clear admission plus a specific commitment preserves credibility. Guessing risks giving the board wrong information; deflecting or dismissing looks evasive.",
        },
        {
          id: "ep-m3-q4",
          prompt: "Which delivery change most directly makes statements sound more confident?",
          options: [
            "Ending statements on a downward rather than rising pitch",
            "Speaking faster to show energy",
            "Adding 'I think' before each point",
            "Making constant hand gestures",
          ],
          correctIndex: 0,
          explanation:
            "A rising pitch at the end turns statements into questions and signals uncertainty. A downward finish sounds settled and confident. Speed, hedges and constant gestures all tend to signal nerves.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "presence-in-high-stakes-moments",
      title: "Presence in High-Stakes Moments",
      summary:
        "Presence is tested most when the stakes are high. This module covers delivering bad news upward, disagreeing with someone more senior, and speaking up when you're the most junior person in the room, using everything you've learned so far.",
      lessons: [
        {
          id: "delivering-bad-news-upward",
          title: "Delivering Bad News Upward",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Nothing tests presence like having to tell a senior person that something has gone wrong: a project will be late, a forecast will be missed, a client is unhappy, a mistake has been made. The natural instincts are to delay, soften the message until it's unclear, or bury it in context and explanation. All three make things worse.

Senior leaders consistently say the same thing: **they would rather hear bad news early and clearly than late and dressed up.** Early news gives them options; late news gives them only damage control. And the way you deliver bad news is one of the strongest signals of whether you can be trusted with bigger responsibilities.`,
            },
            {
              type: "framework",
              title: "The bad-news structure",
              intro: "This adapts BLUF for difficult messages.",
              steps: [
                { name: "Signal and state", description: "A brief signal that this is serious, then the bad news itself, clearly and early. 'I need to flag a problem. We won't hit the Q3 delivery date for the Mokoena Holdings contract.'" },
                { name: "Size it", description: "The impact in business terms: how late, how much, who is affected. 'We're about five weeks behind, which puts R2.3m of Q3 revenue into Q4.'" },
                { name: "Cause, briefly", description: "What happened, in one or two sentences, without blame or excessive self-justification. Take ownership where it's yours." },
                { name: "Options and recommendation", description: "What can be done, with your recommendation. Never arrive with only a problem if you can bring at least a partial solution." },
                { name: "Ask", description: "What you need: a decision, support, a call to the client, or simply awareness." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Before and after: a missed forecast",
              md: `**Before:** "Hi Karen, I wanted to give you some context on the quarter. As you know, the market's been tough, and we've had some challenges with a couple of big deals. The Vusi Logistics deal has been pushed by procurement, and there were some issues with the Cape Coastal renewal, but the team has been working incredibly hard and pipeline for next quarter is looking strong. So overall we may come in slightly under target."

**After:** "Hi Karen, **I need to flag that we'll miss Q2 sales by about R3.1m, landing at R18.9m against R22m.** Two deals account for most of it: Vusi Logistics (R1.8m) has moved to July after their procurement review, and Cape Coastal (R1.1m) renewed at a lower volume because they've brought some work in-house. I should have flagged the Cape Coastal risk sooner. I recommend we bring forward two Q3 deals that are ready to close, which could recover about R1.2m. I'd like 15 minutes tomorrow to agree how we present this to the exco."`,
            },
            {
              type: "text",
              md: `Notice three things about the "after" version. First, the size of the miss is in the **first sentence**, not hidden as "slightly under". Second, the cause is **specific and brief**, with a clear piece of ownership ("I should have flagged the Cape Coastal risk sooner") but no grovelling. Third, it arrives with a **recommendation and an ask**, which turns a problem into a plan.

**Timing matters as much as wording.** As soon as you know there's a meaningful risk, flag it, even if you don't have the full picture: "Early warning: there's a risk we'll miss Q2 by up to R3m. I'll know more by Thursday." Leaders hate surprises far more than they hate bad news.`,
            },
            {
              type: "scenario",
              title: "The mistake in the board pack",
              situation: `Lwazi, a financial analyst at a Durban manufacturing group, realises the evening before a board meeting that a formula error in the board pack he prepared overstates the gross margin for one division by three percentage points. The CFO, Mrs Pillay, has already sent the pack to directors. Lwazi is junior, and he's worried about the consequences of admitting the mistake.`,
              question: "What should Lwazi do?",
              options: [
                {
                  text: "Call or message Mrs Pillay tonight: 'I've found an error in the board pack: Division B's gross margin is overstated by three points, 24% not 27%. It's a formula error on my part. I've prepared a corrected page. Would you like me to send it to you now so you can decide how to handle it with the board?'",
                  feedback: `This is exactly right. Lwazi tells her immediately, states the error and its size clearly, owns it without excessive apology, and brings a solution while leaving the decision about the board to her. Mrs Pillay may be frustrated, but she will trust him more, not less.`,
                  quality: "best",
                },
                {
                  text: "Wait until after the board meeting, then correct it in the minutes if anyone notices.",
                  feedback: `This risks the board making decisions on wrong information, and if a director spots the error during the meeting, the CFO will be embarrassed in front of the board. Discovering later that Lwazi knew would seriously damage trust.`,
                  quality: "poor",
                },
                {
                  text: "Email Mrs Pillay a long explanation of how the error happened and how busy he was that week.",
                  feedback: `Flagging the error is the right instinct, but leading with justification buries the key information (the size of the error and the correction) and makes the message about him rather than about what she needs to do.`,
                  quality: "ok",
                },
                {
                  text: "Quietly send the corrected page directly to the board members.",
                  feedback: `This bypasses the CFO, who owns the board pack and the relationship with the board. It will likely cause confusion and put Mrs Pillay in an awkward position. The decision about how to handle it belongs to her.`,
                  quality: "poor",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Leaders want bad news early and clearly. Late or dressed-up bad news removes their options.",
                "Structure: signal and state, size it, cause briefly, options and recommendation, ask.",
                "Put the size of the problem in the first sentence. Avoid euphemisms like 'slightly under'.",
                "Own your part briefly and specifically, without grovelling or excessive justification.",
                "Flag risks as soon as you see them, even before you have the full picture.",
              ],
            },
          ],
        },
        {
          id: "disagreeing-with-seniors",
          title: "Disagreeing Upward and Speaking Up",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `At some point you will think a senior person is wrong: a strategy is flawed, a deadline is unrealistic, a decision ignores a risk. How you handle that moment has a big effect on your presence. Staying silent protects you in the short term but signals that you have nothing to add. Disagreeing clumsily can make you look disloyal, naïve or difficult.

The skill is to **disagree in a way that makes the senior person's decision better**, not in a way that challenges their authority. Most good leaders welcome this. Many have been surrounded by people who tell them what they want to hear, and they value someone who will tell them the truth respectfully.`,
            },
            {
              type: "framework",
              title: "Constructive disagreement",
              steps: [
                { name: "Choose the moment", description: "Major disagreements are usually best raised privately first. In a group meeting, a well-framed question can open the issue without putting anyone on the spot." },
                { name: "Start with shared goals", description: "Anchor on what you both want. 'We both want to hit the launch date with a product customers trust.'" },
                { name: "Be specific about the concern", description: "State the specific risk or issue, with evidence. 'Testing currently covers 60% of payment scenarios. Our last two launches had incidents in exactly the untested areas.'" },
                { name: "Offer an alternative", description: "Propose a way forward, not just an objection. 'If we launch to 10% of users first, we can catch issues before full release and still hit the date publicly.'" },
                { name: "Respect the decision", description: "Make it clear the call is theirs. If they decide against you, commit to making their decision work, unless it's an ethical or legal issue, which is different." },
              ],
            },
            {
              type: "table",
              caption: "Disagreement phrasing: what to avoid and what to try",
              headers: ["Avoid", "Try instead"],
              rows: [
                ["'That won't work.'", "'I see a risk with that approach. Can I share it?'"],
                ["'With respect, you're wrong about the numbers.'", "'My figures show something different. Can we check we're using the same data?'"],
                ["'I told you this would happen.'", "'Given what we've learned, I'd suggest we adjust the plan like this.'"],
                ["Silence, then complaining afterwards", "'Before we finalise, can I raise one concern?'"],
                ["'Everyone on my team thinks this is a mistake.'", "'My team has raised a specific concern about the timeline, which I share.'"],
              ],
            },
            {
              type: "text",
              md: `**Speaking up when you're the most junior person in the room.** Many professionals, especially early in their careers or in hierarchical cultures, find it hard to contribute in senior meetings. Some practical techniques:

- **Prepare one contribution in advance.** Read the papers and decide on one specific, valuable point or question.
- **Speak early.** The longer you wait, the harder it gets, and the more likely someone else makes your point.
- **Build on others.** "Building on what Sizwe said, the data from our Eastern Cape stores supports that, and suggests…" connects you to the conversation.
- **Ask a sharp question.** "What would have to be true for this to work?" adds value without requiring you to assert a position.
- **Keep it short.** A brief, clear contribution from a junior person is noticed far more positively than a long one.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Disagree and commit, with limits",
              md: `Once a legitimate decision has been made after hearing your view, the professional response is usually to commit to making it work, even if you disagreed. Reopening the debate repeatedly erodes trust. The exception is when you believe something is unethical, unsafe or unlawful. Then you have a responsibility to escalate through appropriate channels, whatever your seniority.`,
            },
            {
              type: "scenario",
              title: "The unrealistic deadline",
              situation: `In a leadership meeting, the CEO of a Cape Town e-commerce company announces that the new mobile app will launch in six weeks, in time for Black Friday. Hannah, the head of engineering, knows the payment integration hasn't been fully tested and believes eight to ten weeks is realistic. Everyone else nods. The CEO asks, "Any concerns?"`,
              question: "What should Hannah do?",
              options: [
                {
                  text: "Stay silent in the meeting to avoid embarrassing the CEO, and raise it privately afterwards.",
                  feedback: `Raising concerns privately is often wise, but the CEO has explicitly asked for concerns, and the decision may be communicated widely straight after the meeting. A brief, respectful flag now, with an offer to discuss details privately, is better than silence.`,
                  quality: "ok",
                },
                {
                  text: "'Honestly, six weeks is completely unrealistic. My team can't do it.'",
                  feedback: `Hannah may be right, but this framing sounds like a refusal rather than a contribution. It offers no evidence, no business consequence and no alternative, and it puts the CEO on the defensive in front of peers.`,
                  quality: "poor",
                },
                {
                  text: "Agree to the date and plan to work the team extra hours to make it happen.",
                  feedback: `This avoids conflict but leaves a serious business risk unspoken. If payments fail on Black Friday, the cost to the company, and to Hannah's credibility, will be much higher than an uncomfortable moment in the meeting.`,
                  quality: "poor",
                },
                {
                  text: "'Yes, one concern. Payment testing isn't complete, and a payment failure on Black Friday would cost us far more than a delayed launch. Could we launch to a small group of customers in six weeks and go to everyone once testing is done? I can take you through the details after this.'",
                  feedback: `This is constructive disagreement at its best. Hannah answers the CEO's question, names a specific risk in business terms, offers an alternative that preserves much of the CEO's goal, and suggests taking the detail offline. The CEO can now make an informed decision.`,
                  quality: "best",
                },
              ],
            },
            {
              type: "reflection",
              key: "ep-disagreement-plan",
              prompt:
                "Think of a current decision you disagree with, or a meeting where you tend to stay quiet. Write the specific sentence you could use to raise your concern or make a contribution, using the constructive disagreement steps.",
            },
            {
              type: "takeaways",
              items: [
                "Disagree to improve the decision, not to challenge authority. Most good leaders value it.",
                "Choose the moment, start with shared goals, be specific, offer an alternative and respect the decision.",
                "If you're the most junior person, prepare one contribution, speak early, build on others and keep it short.",
                "Once a legitimate decision is made, commit to it, unless the issue is ethical, unsafe or unlawful.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ep-m4-q1",
          prompt: "Which opening line best delivers bad news upward?",
          options: [
            "'I wanted to give you some context on how the project's been going.'",
            "'There have been some challenges, but the team has worked very hard.'",
            "'I need to flag a problem: the system go-live will slip four weeks to 15 November, which delays R900,000 of licence savings.'",
            "'Unfortunately, things haven't gone entirely to plan.'",
          ],
          correctIndex: 2,
          explanation:
            "The best opening states the bad news and its size immediately. The others delay the message with context, effort or vague euphemisms, which senior readers find frustrating.",
        },
        {
          id: "ep-m4-q2",
          prompt:
            "You realise there's a meaningful risk that your project will miss its deadline, but you won't know for sure until next week. What should you do?",
          options: [
            "Flag it now as an early warning, with what you know and when you'll know more",
            "Wait until next week so you can give a complete picture",
            "Work extra hours to try to avoid the delay without telling anyone",
            "Mention it only if your manager asks",
          ],
          correctIndex: 0,
          explanation:
            "Leaders hate surprises more than bad news. An early warning gives them options. Waiting for certainty often means the news arrives too late to act on.",
        },
        {
          id: "ep-m4-q3",
          prompt: "Which phrasing is most constructive when disagreeing with a senior colleague?",
          options: [
            "'That approach won't work.'",
            "'I see a specific risk with that timeline. Can I share it and suggest an alternative?'",
            "'My whole team disagrees with this.'",
            "'I'll go along with it, but I don't think it's a good idea.'",
          ],
          correctIndex: 1,
          explanation:
            "Constructive disagreement signals a specific concern, asks permission to share it and comes with an alternative. The other phrasings are blunt, rally others against the leader or voice passive resistance.",
        },
        {
          id: "ep-m4-q4",
          prompt:
            "After hearing your objections, your director decides to go ahead with a plan you disagree with. The issue is commercial, not ethical. What is the most professional response?",
          options: [
            "Raise the objection again at the next meeting",
            "Comply formally but tell your team you think it's a mistake",
            "Escalate to the director's manager",
            "Commit to making the decision work, while tracking the risks you raised so they can be acted on if they materialise",
          ],
          correctIndex: 3,
          explanation:
            "'Disagree and commit' is the professional norm for legitimate commercial decisions. Tracking the risks you raised is responsible, not obstructive. Escalation is appropriate for ethical, safety or legal concerns, not ordinary disagreements.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "ep-final-q1",
        prompt:
          "A project manager's update to the COO begins: 'Following the kick-off in March, the team conducted stakeholder interviews and a current-state assessment, which identified a number of themes…' The COO has two minutes. What is the best rewrite of the opening?",
        options: [
          "'Following the March kick-off, we've made good progress, which I'll take you through.'",
          "'Thank you for your time. I know you're busy, so I'll be quick.'",
          "'The team has worked very hard on the assessment.'",
          "'We recommend consolidating the three regional help desks into one by October, saving about R2.5m a year. I need your go-ahead to start consulting staff.'",
        ],
        correctIndex: 3,
        explanation:
          "The best opening states the recommendation, value and ask immediately (BLUF). The others delay the point with process, pleasantries or effort.",
      },
      {
        id: "ep-final-q2",
        prompt:
          "Which set of supporting points is best for a pyramid whose governing thought is 'We should move our payroll to an outsourced provider from January'?",
        options: [
          "'It's about R600,000 a year cheaper than running it in-house; it removes our dependence on one payroll specialist who is retiring; and the provider handles tax-table updates, cutting our compliance risk.'",
          "'Costs; people; compliance.'",
          "'Background; analysis; recommendation.'",
          "'We looked at several options; we met three providers; we analysed costs.'",
        ],
        correctIndex: 0,
        explanation:
          "Supporting points should be claims that together justify the governing thought. Topic labels and process descriptions don't tell the reader why the recommendation is right.",
      },
      {
        id: "ep-final-q3",
        prompt:
          "You're presenting to a board unfamiliar with your area. Which opening uses SCQA well?",
        options: [
          "'I'd like to request R1.5m for a new safety programme.'",
          "'Our mines have been in operation for over 40 years and have a long and proud history, which I'd like to briefly outline.'",
          "'Our lost-time injury rate was stable for five years. In the past 12 months it has doubled, mostly among contractors in their first month on site. The question is how to reverse that quickly. I recommend a R1.5m contractor induction and supervision programme.'",
          "'Safety is our number one priority, and we must always strive to do better.'",
        ],
        correctIndex: 2,
        explanation:
          "This gives an agreed situation, a concrete complication, the implicit question and a clear answer. The first option is BLUF without the context a non-specialist board needs; the others are history or platitude.",
      },
      {
        id: "ep-final-q4",
        prompt: "Which rewrite of this sentence is most concise without losing meaning? 'At this point in time, I just wanted to reach out to let you know that, due to the fact that the supplier is delayed, we may possibly need to push back the date.'",
        options: [
          "'Supplier issues.'",
          "'Because the supplier is delayed, we may need to move the launch date. I'll confirm by Wednesday.'",
          "'I wanted to let you know that, because of the supplier, the date may possibly move.'",
          "'Just a quick heads-up that there might be some supplier-related timing issues.'",
        ],
        correctIndex: 1,
        explanation:
          "The best rewrite removes the warm-up and filler phrases while keeping the meaning, and it adds a useful commitment. 'Supplier issues' loses meaning; the others keep hedges and vagueness.",
      },
      {
        id: "ep-final-q5",
        prompt:
          "In a leadership meeting, the CEO asks you unexpectedly for an update on your area. What should your answer sound like?",
        options: [
          "A chronological account of the past month's activities",
          "A request to send a written update later instead",
          "A headline, up to three supporting points and a clear ask or close, delivered after a brief pause",
          "A detailed walkthrough of all current risks",
        ],
        correctIndex: 2,
        explanation:
          "Headline – Three – Ask is a reliable default for unprepared spoken updates. A short pause to gather your thoughts is perfectly acceptable and looks considered.",
      },
      {
        id: "ep-final-q6",
        prompt:
          "A director challenges your cost estimate: 'R2m seems very low for a project like this.' Which response shows the most composure?",
        options: [
          "'Fair challenge. It's based on two fixed-price quotes, which cover about 80% of the cost. The remaining 20% is our internal estimate; if that's 50% higher, the total rises to about R2.2m.'",
          "'We spent a lot of time on these estimates and I'm confident they're accurate.'",
          "'I'm not sure, to be honest. It might be higher.'",
          "'Other projects have been much more expensive because they weren't managed properly.'",
        ],
        correctIndex: 0,
        explanation:
          "The best response acknowledges the challenge, gives the evidence behind the number and quantifies the uncertainty. The others rely on effort, concede without evidence or deflect blame.",
      },
      {
        id: "ep-final-q7",
        prompt:
          "During a presentation, you're asked a question you can't answer about a regulatory deadline. What should you do?",
        options: [
          "Give the date you think is most likely",
          "Change the subject to an area where you're more confident",
          "Ask a colleague in the room to answer even though they're not expecting it",
          "Say you don't have the exact date, and commit to confirming it by a specific time",
        ],
        correctIndex: 3,
        explanation:
          "Never bluff on facts. A clear 'I don't know' plus a specific commitment preserves your credibility, provided you follow through.",
      },
      {
        id: "ep-final-q8",
        prompt:
          "Your colleague finishes a strong update with: 'So, yeah, that's kind of where we are, I think, unless there are any questions or anything…' What is the best coaching advice?",
        options: [
          "Add a summary of all the points at the end",
          "End on the ask or a clear close, such as 'No decision needed; I'll update you on the 20th', and then stop",
          "Ask for questions more enthusiastically",
          "Apologise for any lack of clarity",
        ],
        correctIndex: 1,
        explanation:
          "A trailing ending undermines an otherwise strong update. A clean close on the ask, followed by silence, signals confidence and clarity.",
      },
      {
        id: "ep-final-q9",
        prompt:
          "You discover you've given your manager a wrong figure that she has already used in a client proposal. What is the best first message?",
        options: [
          "'I need to flag an error: the delivery cost I gave you was R340 per unit, not R290. The proposal currently understates our cost by about R150,000. I've prepared a corrected figure. Can we talk today about how to handle it with the client?'",
          "'Sorry, I've been under a lot of pressure lately and I think I may have made a small mistake somewhere.'",
          "'Just checking which delivery cost figure you used in the proposal?'",
          "Nothing. Correct the figure in your own records and hope the client doesn't notice.",
        ],
        correctIndex: 0,
        explanation:
          "State the error and its size clearly, own it briefly, bring the correction and ask to agree next steps. Vague apologies, fishing questions and silence all make the situation worse.",
      },
      {
        id: "ep-final-q10",
        prompt:
          "In a meeting, your executive proposes cutting the training budget entirely for the year. You believe this will damage a regulatory compliance programme. Which response is best?",
        options: [
          "Say nothing and raise it with HR later",
          "'Cutting training would be a huge mistake.'",
          "'I support finding savings. One concern: about R400,000 of the training budget funds mandatory compliance training. Could we protect that portion and cut the rest?'",
          "'Everyone in my department disagrees with this.'",
        ],
        correctIndex: 2,
        explanation:
          "The best response anchors on the shared goal (savings), names a specific risk and offers an alternative. It improves the decision without challenging authority.",
      },
      {
        id: "ep-final-q11",
        prompt:
          "You're about to join an important video call with a regional executive team. Which preparation will most improve your presence?",
        options: [
          "Prepare a detailed slide deck to share for the whole call",
          "Set your camera at eye level with good front lighting, have your headline-three-ask on a note beside the camera, and arrange a backup connection",
          "Keep your camera off so you can read your notes",
          "Join the call early and chat until everyone arrives",
        ],
        correctIndex: 1,
        explanation:
          "On video, presence depends on being clearly seen and heard, looking at the lens for key points and having your structure ready. A backup connection protects against outages.",
      },
      {
        id: "ep-final-q12",
        prompt:
          "A quiet, thoughtful team member worries that she 'lacks executive presence' because she isn't outgoing like her peers. What is the most accurate advice?",
        options: [
          "She should practise being more extroverted in meetings",
          "Presence is mostly innate, so she should focus on technical work instead",
          "She should speak more often in every meeting to raise her profile",
          "Presence comes mainly from clarity, conviction, composure and connection. Brief, well-structured contributions delivered calmly can carry great presence",
        ],
        correctIndex: 3,
        explanation:
          "Presence isn't a personality type. Economical, clear and well-judged contributions often carry more weight than frequent ones. The habits in this course work for every style.",
      },
    ],
  },
};

export default course;
