import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "emotional-intelligence-at-work",
  description: `Technical skill gets you hired. How you handle pressure, read a room and respond to other people's emotions decides how far you go, and how much others want to work with you. We have all seen a brilliant analyst derail a client meeting with one irritated remark, or a quietly composed manager steady a team through a crisis. That difference is emotional intelligence: the ability to notice, understand and manage emotions in yourself and others, and to use that awareness to make better decisions and build stronger working relationships.

**Emotional Intelligence at Work** is a practical foundation course that treats emotional intelligence as a set of learnable skills rather than a personality trait. Using a widely recognised four-domain model (self-awareness, self-management, social awareness and relationship management), you will learn to spot your own triggers before they hijack you, see yourself as others see you, stay composed when a deal goes wrong or a meeting turns hostile, and respond to colleagues' frustration, anxiety or disappointment in a way that builds trust.

The course is grounded in everyday South African and international workplaces: a call-centre team after a tough restructure, a project lead facing an angry client, a high performer whose impatience is costing her promotions. Interactive scenarios let you choose how to respond and see why some reactions calm a situation and others inflame it. You will leave with simple, repeatable techniques you can use in your next difficult moment.`,
  outcomes: [
    "Explain the four domains of emotional intelligence and how each affects business results",
    "Recognise your own emotional triggers and the early physical signs of being triggered",
    "Seek and use feedback to close the gap between your intent and your impact",
    "Use practical techniques to stay composed and think clearly under pressure",
    "Read other people's emotions accurately, including across cultures, and respond with empathy",
    "Handle emotionally charged conversations, such as delivering bad news or supporting a struggling colleague",
  ],
  audience: [
    "Professionals who want to handle pressure and difficult people more calmly",
    "New and aspiring managers who need to understand and support their teams",
    "Client-facing staff who deal with frustrated or demanding customers",
    "Technically strong people who have been told to work on their 'soft skills'",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "ei-foundations",
      title: "What emotional intelligence is and why it matters",
      summary: "A clear, practical model of emotional intelligence, the common myths about it, and how emotions shape judgement, decisions and business outcomes at work.",
      lessons: [
        {
          id: "the-four-domains",
          title: "The four domains of emotional intelligence",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `**Emotional intelligence** (EI) is the ability to recognise, understand and manage emotions, both your own and other people's, and to use that understanding to guide how you think and act.

The idea was popularised by psychologist Daniel Goleman, whose model groups EI into four broad domains. The first two are about **you**; the second two are about **other people**.`,
            },
            {
              type: "framework",
              title: "Four domains of emotional intelligence",
              steps: [
                { name: "Self-awareness", description: "Recognising your own emotions as they happen, understanding what triggers them, and knowing your strengths, limits and effect on others." },
                { name: "Self-management", description: "Managing your emotional reactions so they don't drive unhelpful behaviour: staying composed, adapting to change, keeping commitments and maintaining a constructive outlook under pressure." },
                { name: "Social awareness", description: "Reading other people's emotions, needs and concerns accurately, including what isn't said, and understanding the emotional currents in a team or organisation." },
                { name: "Relationship management", description: "Using awareness of your own and others' emotions to communicate clearly, influence, handle conflict, support others and build trust." },
              ],
            },
            {
              type: "text",
              md: `The domains build on each other. It's hard to manage emotions you haven't noticed (self-awareness before self-management). It's hard to read others accurately if you're consumed by your own reaction (self-management before social awareness). And relationship skills depend on all three.

### Clearing up some myths

- **"EI means being nice."** Not at all. Emotionally intelligent people can be very direct. They simply choose when and how to be direct, based on an accurate read of the situation.
- **"EI means hiding your emotions."** Suppressing emotions is tiring and often backfires; they leak out in tone and body language. EI is about understanding emotions and choosing how to express them, not pretending they don't exist.
- **"You either have it or you don't."** EI involves habits and skills that can be developed with practice and feedback, like any other professional capability.
- **"It's a soft skill, separate from business results."** Emotions affect how people make decisions, how teams perform, and whether clients stay. That makes EI a business skill.`,
            },
            {
              type: "table",
              caption: "Where EI shows up in business results",
              headers: ["Situation", "Low-EI response", "High-EI response", "Business effect"],
              rows: [
                ["Client complains angrily", "Becomes defensive, argues the facts", "Acknowledges frustration, listens, then addresses the facts", "Client retained; issue resolved faster"],
                ["Project slips", "Hides it, then blames others when exposed", "Notices own anxiety, raises it early with a plan", "Sponsor trust maintained; earlier fix is cheaper"],
                ["Team morale drops after restructure", "Pushes for productivity, ignores mood", "Names the uncertainty, listens, explains what's known", "Lower turnover; faster recovery in performance"],
                ["Negotiation turns tense", "Reacts to provocation, concedes or escalates", "Pauses, stays composed, redirects to interests", "Better deal; relationship intact"],
              ],
            },
            {
              type: "scenario",
              title: "The brilliant but difficult analyst",
              situation: `Riya is the strongest financial analyst at Acacia Capital. Her models are excellent. But she sighs audibly when colleagues ask basic questions, interrupts in meetings, and once told a client, "That's not how finance works." She's been passed over for a team-lead role twice, and she's frustrated: "I'm the best analyst here. Why does it matter if I'm a bit blunt?"`,
              question: "Which response from her manager would be most helpful?",
              options: [
                {
                  text: "\"Your technical work is outstanding. A team-lead role depends on people wanting to come to you with problems, and right now some colleagues and clients avoid you. Can we look at specific moments where that happens and what you might do differently?\"",
                  quality: "best",
                  feedback: "This affirms her strengths, links EI directly to the business requirement of the role, and moves to specific, observable behaviour she can change. It treats EI as a skill to develop, not a personality flaw.",
                },
                {
                  text: "\"You just need to be nicer to people.\"",
                  quality: "poor",
                  feedback: "This is vague and reinforces the myth that EI is about niceness. Riya has no idea what to do differently, and may dismiss the feedback as being about style rather than substance.",
                },
                {
                  text: "\"Don't worry about it. Your technical skills will get you there eventually.\"",
                  quality: "poor",
                  feedback: "This is kind but untrue, given she's been passed over twice. It denies her the feedback she needs and leaves the business with an expert who limits the performance of those around her.",
                },
                {
                  text: "\"I'd suggest you do an emotional intelligence course.\"",
                  quality: "ok",
                  feedback: "Training can help, but on its own the suggestion doesn't explain the link to the promotion or give specific examples. Riya needs to understand what impact her behaviour is having before a course will mean much.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Emotional intelligence is recognising, understanding and managing emotions in yourself and others.",
                "Four domains: self-awareness, self-management, social awareness and relationship management.",
                "EI is not about being nice or hiding emotions; it's about accurate awareness and deliberate choices.",
                "EI is a learnable business skill with direct effects on clients, teams and decisions.",
              ],
            },
          ],
        },
        {
          id: "emotions-as-data",
          title: "Emotions as data",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Many workplaces treat emotions as unprofessional: something to leave at the door. But emotions don't stay at the door. They influence what we notice, how we interpret information and what we decide. Pretending they're absent doesn't remove their influence; it just makes it invisible.

A more useful approach is to treat emotions as **data**. An emotion is a signal that something matters to you. Anxiety before a presentation signals that you care about the outcome. Irritation at a colleague may signal that one of your values (fairness, reliability, respect) feels threatened. The emotion isn't the problem. Acting on it without thinking can be.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "The emotional hijack",
              md: "When we feel threatened, the brain's fast alarm system can trigger a fight-or-flight response before the slower, reasoning parts of the brain have caught up. Heart rate rises, attention narrows and we're primed to react, not reflect. This was useful for escaping predators, and it is far less useful in a budget meeting. Many of the EI techniques in this course are about buying the few seconds you need for your thinking brain to catch up.",
            },
            {
              type: "text",
              md: `### Name it to tame it

One of the simplest and most effective EI skills is **labelling emotions precisely**. Research on emotion suggests that putting feelings into words can reduce their intensity and help you think more clearly.

Most people use a very limited emotional vocabulary at work: "fine", "stressed", "annoyed". Being more precise helps you understand what's going on and what to do about it. "Stressed" could mean:

- **Overwhelmed:** too much to do. Response: prioritise, delegate, renegotiate deadlines.
- **Anxious:** worried about a specific outcome. Response: identify the risk and plan for it.
- **Frustrated:** blocked from achieving something. Response: find the obstacle and address it.
- **Undervalued:** effort not recognised. Response: a conversation about expectations or recognition.

Each of these calls for a different action. "Stressed" calls for nothing in particular.`,
            },
            {
              type: "table",
              caption: "Building emotional vocabulary",
              headers: ["Instead of…", "Consider whether you're feeling…"],
              rows: [
                ["Angry", "Irritated, frustrated, resentful, indignant, betrayed"],
                ["Stressed", "Overwhelmed, anxious, pressured, stretched, uncertain"],
                ["Upset", "Disappointed, hurt, embarrassed, discouraged"],
                ["Fine", "Content, calm, relieved, focused, flat, numb"],
                ["Excited", "Energised, optimistic, eager, proud, curious"],
              ],
            },
            {
              type: "scenario",
              title: "The email that made you furious",
              situation: `It's 5:30pm. You've just received an email from a client, Mr Botha, copied to your director, saying your team's report was "careless and late" and that he is "reconsidering the relationship". The report was a day late because his own team sent the data three days late. You feel a surge of anger and start typing a reply.`,
              question: "What is the most emotionally intelligent next step?",
              options: [
                {
                  text: "Send a reply now, setting out the facts about the late data, so your director sees your side immediately.",
                  quality: "poor",
                  feedback: "A reply written in anger is likely to sound defensive or accusatory, especially copied to your director. Even if the facts are on your side, the tone could damage a valuable client relationship.",
                },
                {
                  text: "Name the emotion to yourself (\"I'm angry, and I feel unfairly blamed\"), step away, and reply in the morning, acknowledging his concern before calmly setting out the timeline and proposing a call.",
                  quality: "best",
                  feedback: "Labelling the emotion and pausing lets your reasoning catch up. Acknowledging his frustration first makes him more receptive to the facts. A call is often better than email for repairing a relationship.",
                },
                {
                  text: "Forward it to your director with a note saying the client is being unreasonable.",
                  quality: "ok",
                  feedback: "Keeping your director informed is sensible, but labelling the client \"unreasonable\" while you're angry may look unprofessional. It's better to let your director know you're aware and will respond thoughtfully.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ei-vocabulary",
              prompt: "Think of the last time you said you were \"stressed\" or \"annoyed\" at work. Using a more precise word, what were you actually feeling? What did that emotion tell you about what mattered to you?",
            },
            {
              type: "takeaways",
              items: [
                "Emotions influence judgement whether we acknowledge them or not.",
                "Treat emotions as data: signals that something matters to you.",
                "Under threat, the brain's alarm system can hijack careful thinking; EI is about buying time.",
                "Label emotions precisely; different emotions call for different actions.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ei-m1-q1",
          prompt: "Which statement best describes emotional intelligence?",
          options: [
            "Being positive and agreeable at all times",
            "Keeping your emotions hidden at work",
            "Recognising, understanding and managing emotions in yourself and others, and using that to guide behaviour",
            "A fixed personality trait that some people are born with",
          ],
          correctIndex: 2,
          explanation: "EI is about accurate awareness and deliberate choices regarding emotions, in yourself and others. It is not niceness, suppression or a fixed trait; it can be developed.",
        },
        {
          id: "ei-m1-q2",
          prompt: "Why is self-awareness considered a foundation for the other EI domains?",
          options: [
            "Because it's the easiest to develop.",
            "Because it's the most important for promotions.",
            "Because it replaces the need for empathy.",
            "Because it's hard to manage emotions or read others well if you don't notice your own emotions first.",
          ],
          correctIndex: 3,
          explanation: "Each domain builds on the previous. You need to notice an emotion before you can manage it, and your own unmanaged reactions get in the way of reading others accurately.",
        },
        {
          id: "ei-m1-q3",
          prompt: "A colleague says she's \"stressed\". On reflection, she realises she feels overwhelmed by the number of tasks she has. What is the most useful action?",
          options: [
            "Prioritise her tasks and renegotiate some deadlines or delegate.",
            "Take a day off to relax.",
            "Work longer hours until it passes.",
            "Ignore the feeling and focus on work.",
          ],
          correctIndex: 0,
          explanation: "Labelling the emotion precisely points to the right response. Overwhelm is about volume, so prioritising, renegotiating or delegating addresses the cause. Rest helps, but doesn't change the workload.",
        },
        {
          id: "ei-m1-q4",
          prompt: "Why might writing an angry email reply immediately be a poor decision, even if your facts are correct?",
          options: [
            "Because emails should always be short.",
            "Because the emotional hijack narrows thinking, and the tone may damage the relationship more than the facts help.",
            "Because clients are always right.",
            "Because you should never disagree with a client in writing.",
          ],
          correctIndex: 1,
          explanation: "In a triggered state, our reasoning is impaired and our tone is likely to be defensive or aggressive. Pausing allows you to respond in a way that protects the relationship while still stating the facts.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "self-awareness",
      title: "Self-awareness: triggers and blind spots",
      summary: "Identify the situations that reliably trigger you, recognise the early physical and mental warning signs, and use feedback to see the gap between your intentions and your impact on others.",
      lessons: [
        {
          id: "knowing-your-triggers",
          title: "Knowing your triggers",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A **trigger** is a situation, behaviour or comment that reliably provokes a strong emotional reaction in you, often stronger than the situation seems to warrant. Everyone has them. Common workplace triggers include being interrupted, feeling micromanaged, being criticised in public, unfairness, people missing commitments, and being kept in the dark.

Triggers usually connect to something you value deeply. If fairness matters a lot to you, seeing a colleague take credit for someone else's work may provoke anger quickly. If competence is central to your identity, a question about your figures may feel like an attack. Knowing your triggers lets you **anticipate** them, rather than being surprised by your own reactions.`,
            },
            {
              type: "framework",
              title: "Mapping your triggers",
              intro: "Over the next two weeks, note any moment at work where you had a strong emotional reaction. For each, capture these five things.",
              steps: [
                { name: "Situation", description: "What happened, and who was involved? \"In the weekly ops meeting, my manager asked why my numbers were down, in front of the team.\"" },
                { name: "Emotion", description: "Name it precisely: embarrassed, defensive, angry, anxious." },
                { name: "Body signals", description: "What did you notice physically? Heat in the face, tight chest, clenched jaw, shallow breathing, a knot in the stomach." },
                { name: "Thought", description: "What went through your mind? \"He's trying to make me look bad.\" \"Everyone thinks I'm failing.\"" },
                { name: "Behaviour", description: "What did you do? Did you argue, go silent, over-explain, make a joke? How did it work out?" },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Your body knows first",
              md: "Physical signs often appear before you consciously register an emotion. Learning your personal early-warning signals (perhaps your shoulders rise, your voice speeds up or you start tapping your pen) gives you a chance to intervene before you react. When you notice the signal, that's your cue to pause.",
            },
            {
              type: "text",
              md: `### Spotting patterns

After a couple of weeks, look back at your notes. Most people find a few clear patterns:

- **Recurring situations:** public challenges, last-minute changes, being kept waiting.
- **Recurring people:** often those who remind you of someone, or whose style is very different from yours.
- **Recurring thoughts:** "I'm being disrespected", "This is unfair", "I'm going to fail".
- **Recurring behaviours:** perhaps you always go quiet and then stew, or always fight back immediately.

You may also notice that you're more easily triggered when you're **tired, hungry, overloaded or worried about something outside work**. Your capacity for composure isn't constant; it depends on your state. That's useful to know: an important conversation scheduled at 4pm after a day of back-to-back meetings is more likely to go badly.`,
            },
            {
              type: "scenario",
              title: "The public question",
              situation: `In a regional sales meeting at Tsela Beverages, your manager, Andrew Mokoena, asks in front of twelve colleagues: "Zodwa, why is the Eastern Cape 18% below target? That's the third month running." You feel your face burn and your mind races. You know the reason (a key distributor went into business rescue), but you also feel humiliated by the public question.`,
              question: "What is the best way to respond in the moment?",
              options: [
                {
                  text: "\"With respect, Andrew, I don't think this is the right forum for that.\"",
                  quality: "ok",
                  feedback: "You may have a point about the forum, but saying so publicly while triggered is likely to come across as defensive and may escalate the tension. It also doesn't answer a reasonable business question.",
                },
                {
                  text: "Explain at length every factor affecting the region, including the distributor, the weather and pricing.",
                  quality: "poor",
                  feedback: "Over-explaining is a common triggered response. It can sound like excuse-making and keep everyone's attention on the problem longer than necessary.",
                },
                {
                  text: "Notice the heat in your face, take a breath, and answer briefly: \"The main driver is our largest distributor going into business rescue. I've got a recovery plan I'd like to walk you through. Could we take that offline after the meeting?\"",
                  quality: "best",
                  feedback: "You recognise your trigger, give a concise factual answer, show you're on top of it, and move the detailed discussion to a more appropriate setting. You might later share privately with Andrew that public questions are harder to answer well.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Triggers are situations that reliably provoke strong reactions, often linked to deeply held values.",
                "Map your triggers: situation, emotion, body signals, thought and behaviour.",
                "Learn your physical early-warning signs; they're your cue to pause.",
                "Your composure depends on your state; tiredness and overload make triggers stronger.",
              ],
            },
          ],
        },
        {
          id: "intent-and-impact",
          title: "Seeing yourself as others do",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Self-awareness has two sides: understanding your inner world (emotions, triggers, values) and understanding how you **come across** to others. The second is harder, because we judge ourselves by our intentions, while others judge us by our behaviour.

You might intend to be efficient; others may experience you as abrupt. You might intend to be thorough; others may experience you as controlling. You might intend to be relaxed and approachable; others may experience you as unprepared. The gap between **intent** and **impact** is where many working relationships go wrong.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Intent versus impact",
              md: `Johan, an IT manager in Pretoria, prided himself on being responsive. He replied to every message within minutes, often with a one-word answer such as "No" or "Fine". He was puzzled when his team's engagement survey showed people felt he was dismissive.

When he asked a trusted team member, she explained: "We know you're busy, but a one-word 'No' with no explanation feels like you haven't really considered what we asked." Johan's *intent* was responsiveness. His *impact* was that people felt brushed off. A two-line reply with a reason changed the perception within weeks.`,
            },
            {
              type: "text",
              md: `### Blind spots are normal

Everyone has blind spots: aspects of their behaviour that others see clearly but they don't. Blind spots aren't a sign of poor character; they're a natural consequence of seeing the world from inside your own head. The only reliable way to discover them is **feedback**.

### Asking for feedback that's actually useful

General questions get general answers. "Any feedback for me?" usually gets "No, all good." Better questions are specific, focus on one behaviour, and make it easy and safe to be honest:

- "What's one thing I could do differently in our team meetings that would make them more useful for you?"
- "When I push back on ideas, how does it come across?"
- "On a scale of one to ten, how approachable am I when you bring me a problem? What would make it a ten?"
- "What's one thing I do that gets in the way of working with me?"

Ask several people, including some who don't share your style. Patterns across different people are more reliable than any single view.`,
            },
            {
              type: "framework",
              title: "Receiving feedback well",
              steps: [
                { name: "Thank them", description: "Whatever you think of it, thank the person for being honest. If you react badly, they won't tell you again." },
                { name: "Listen without defending", description: "Resist the urge to explain your intent. You can share it later; first, understand their experience." },
                { name: "Ask for an example", description: "\"Could you give me an example of when that happened?\" Specifics make feedback actionable." },
                { name: "Reflect before deciding", description: "You don't have to accept all feedback. Take time to consider it, and look for patterns across sources." },
                { name: "Act and follow up", description: "If you change something, tell people, and ask later whether they've noticed a difference." },
              ],
            },
            {
              type: "scenario",
              title: "The surprising feedback",
              situation: `You're a team leader and you've asked your team for feedback. One team member, Musa, says, "Honestly, in meetings you sometimes seem impatient. You look at your phone or finish people's sentences, and some of us have stopped raising ideas." You're surprised and a bit hurt. You see yourself as supportive and open to ideas.`,
              question: "What is the best response?",
              options: [
                {
                  text: "\"I don't think that's fair. I'm always open to ideas; I'm just busy.\"",
                  quality: "poor",
                  feedback: "Defending your intent invalidates Musa's experience and signals that honest feedback isn't welcome. He and others are unlikely to give you feedback again.",
                },
                {
                  text: "\"Thank you for telling me. That's not how I want to come across. Can you think of a recent example? I'd like to understand what it looks like from your side.\"",
                  quality: "best",
                  feedback: "You thank him, acknowledge the gap between intent and impact, and ask for specifics. This makes the feedback actionable and shows the team it's safe to be honest with you.",
                },
                {
                  text: "\"Thanks. I'll think about it.\"",
                  quality: "ok",
                  feedback: "This is polite and avoids defensiveness, but it misses the opportunity to understand the feedback better. Asking for an example would make it far easier to change.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ei-intent-impact",
              prompt: "Think of one way you intend to come across at work (for example, efficient, thorough, friendly). How might someone experience that differently? Who could you ask for honest feedback on it this month, and what specific question will you ask?",
            },
            {
              type: "takeaways",
              items: [
                "We judge ourselves by intent; others judge us by impact.",
                "Blind spots are normal; feedback is the only reliable way to find them.",
                "Ask specific, safe questions about one behaviour, and ask several people.",
                "Receive feedback by thanking, listening, asking for examples, reflecting and following up.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ei-m2-q1",
          prompt: "Why is it useful to learn your physical early-warning signs of being triggered?",
          options: [
            "So you can hide them from others.",
            "Because physical signs are always more accurate than thoughts.",
            "Because physical signs often appear before you consciously register the emotion, giving you a chance to pause.",
            "So you can avoid all stressful situations.",
          ],
          correctIndex: 2,
          explanation: "The body often reacts before we consciously label an emotion. Noticing early signals (heat, tension, faster breathing) gives you a moment to choose your response rather than react automatically.",
        },
        {
          id: "ei-m2-q2",
          prompt: "Which feedback question is most likely to produce useful, specific feedback?",
          options: [
            "\"What's one thing I could do differently in team meetings to make them more useful for you?\"",
            "\"Any feedback for me?\"",
            "\"Do you think I'm a good manager?\"",
            "\"Am I doing okay?\"",
          ],
          correctIndex: 0,
          explanation: "Specific questions about one behaviour make it easier and safer for people to give honest, actionable answers. General questions usually produce \"all good\".",
        },
        {
          id: "ei-m2-q3",
          prompt: "A manager intends to be efficient but his team experiences him as dismissive. What does this illustrate?",
          options: [
            "Poor technical skill",
            "A lack of self-management",
            "Low social awareness in the team",
            "The gap between intent and impact",
          ],
          correctIndex: 3,
          explanation: "We judge ourselves by our intentions; others judge us by our behaviour. Closing the gap requires feedback and small changes in behaviour, such as adding a reason to a short reply.",
        },
        {
          id: "ei-m2-q4",
          prompt: "You notice you get triggered much more easily in late-afternoon meetings. What is the most emotionally intelligent response?",
          options: [
            "Accept that you'll be irritable late in the day.",
            "Schedule important or difficult conversations earlier, when your capacity for composure is higher.",
            "Avoid all meetings after 2pm.",
            "Ask others to be more careful with you in the afternoon.",
          ],
          correctIndex: 1,
          explanation: "Your capacity for composure depends on your state. Planning important conversations for times when you're more rested is a practical application of self-awareness.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "self-management",
      title: "Self-management: composure under pressure",
      summary: "Practical techniques for staying composed and thinking clearly in the moment, reframing stressful situations, and protecting your energy and resilience over the longer term.",
      lessons: [
        {
          id: "composure-in-the-moment",
          title: "Staying composed in the moment",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Self-management is not about never feeling angry, anxious or frustrated. It's about **creating a gap between what you feel and what you do**, so that your response is a choice rather than a reflex.

The gap doesn't need to be long. A few seconds is often enough for the reasoning part of your brain to catch up with the alarm. The techniques below are all ways of creating that gap.`,
            },
            {
              type: "framework",
              title: "STOP: a four-step pause",
              intro: "A simple technique you can use in a meeting, on a call or before replying to a message.",
              steps: [
                { name: "Stop", description: "Pause whatever you're about to do or say. Even a silent count to three helps." },
                { name: "Take a breath", description: "One slow breath, with a longer out-breath than in-breath, helps calm the body's alarm response." },
                { name: "Observe", description: "Notice what you're feeling and thinking. Name it to yourself: \"I'm feeling defensive. I'm thinking she's blaming me.\"" },
                { name: "Proceed", description: "Choose your response deliberately. What outcome do you want? What would help you get there?" },
              ],
            },
            {
              type: "text",
              md: `### Reframing: changing the story

The way we interpret a situation shapes the emotion we feel. If a colleague doesn't reply to your message, you might think "She's ignoring me" (irritation), "I've upset her" (anxiety), or "She's probably swamped this week" (neutral). The situation is the same; the emotion depends on the story.

**Reframing** means deliberately considering a different interpretation. It isn't about pretending everything is fine. It's about checking whether your first interpretation is the only one, or even the most likely. Useful reframing questions:

- "What else might explain this?"
- "How will this look in a month?"
- "What would I advise a friend in this situation?"
- "Is there anything useful I can learn or do here?"

Research on emotion regulation suggests that reframing (sometimes called reappraisal) tends to work better over time than simply suppressing feelings, which can leave you tense and less able to think and connect with others.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Buying time with grace",
              md: `You don't have to respond instantly. Some phrases that create a gap without seeming evasive:

- "That's an important point. Let me think about it for a moment."
- "I want to give you a proper answer. Can I come back to you by end of day?"
- "Let me make sure I understand. Are you saying…?" (Summarising buys time *and* shows you're listening.)
- "Can we take five minutes? I'd like to get some water and come back to this fresh."`,
            },
            {
              type: "scenario",
              title: "The client who loses his temper",
              situation: `You're a project manager at Karoo Digital, presenting progress to a client, Mr Nair, on a video call. Halfway through, he interrupts loudly: "This is a disaster. You promised us this would be live last week. I'm paying R250 000 a month for excuses!" Two of his colleagues are on the call, and so is your junior team member, Thandi. You feel your chest tighten.`,
              question: "What is your best response?",
              options: [
                {
                  text: "\"Mr Nair, if you'd let me finish, I'd explain that the delay was caused by your team's late approvals.\"",
                  quality: "poor",
                  feedback: "Even if it's true, responding in kind and blaming his team in front of his colleagues will escalate the situation and embarrass him. He's more likely to dig in than listen.",
                },
                {
                  text: "Pause and breathe, then: \"I can hear how frustrating this delay is, especially at that cost. You deserve a clear answer. The go-live has moved to the 18th, and I'll explain why and what we're doing to protect that date.\"",
                  quality: "best",
                  feedback: "You manage your own reaction, acknowledge his frustration and its legitimacy, and move straight to what he needs: a clear date and a plan. Facts about causes can follow once he's calmer. You also model composure for Thandi.",
                },
                {
                  text: "Apologise repeatedly and promise to have it live by the end of the week.",
                  quality: "poor",
                  feedback: "Over-apologising and making a promise under pressure that you may not be able to keep will create a worse problem next week. Composure means not committing to things in a triggered state.",
                },
                {
                  text: "Stay silent until he finishes, then continue the presentation as planned.",
                  quality: "ok",
                  feedback: "Letting him finish is wise, but continuing as though nothing happened ignores his frustration. He's likely to interrupt again. Acknowledge it first, then address his core concern.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Self-management is creating a gap between what you feel and what you do.",
                "Use STOP: stop, take a breath, observe, proceed.",
                "Reframe by asking what else might explain the situation; reappraisal works better than suppression.",
                "Use graceful phrases to buy time rather than responding instantly.",
              ],
            },
          ],
        },
        {
          id: "resilience-and-energy",
          title: "Resilience and energy over time",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Composure in the moment depends heavily on your overall state. When you're exhausted, overloaded or anxious about something outside work, your capacity to stay calm shrinks. That's why self-management isn't only about in-the-moment techniques; it's also about **managing your energy and building resilience over time**.

Resilience is the ability to recover from setbacks and keep functioning under sustained pressure. It's not about being tough or never struggling. Resilient people struggle too; they simply have habits and support that help them recover.`,
            },
            {
              type: "framework",
              title: "Four sources of resilience",
              steps: [
                { name: "Physical recovery", description: "Sleep, movement, food and breaks. These sound basic, but sleep deprivation in particular sharply reduces emotional control. Short breaks between meetings help more than people expect." },
                { name: "Boundaries", description: "Clear limits on availability (for example, not checking email after 8pm) and the ability to say no or renegotiate when overloaded. Without boundaries, stress has no off-switch." },
                { name: "Perspective", description: "A realistic, constructive outlook: seeing setbacks as specific and temporary rather than permanent and pervasive, and focusing energy on what you can influence." },
                { name: "Connection", description: "Relationships with colleagues, friends and family who offer support, perspective and, sometimes, a reality check. Isolation makes stress worse." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Circle of control",
              md: "Under pressure, it helps to sort concerns into three groups: what you **control** (your preparation, your responses, your effort), what you can **influence** (your manager's priorities, a client's perception), and what you **can't influence** (the exchange rate, a competitor's pricing, load-shedding schedules). Energy spent worrying about the third group is energy you don't have for the first two.",
            },
            {
              type: "text",
              md: `### Recognising when stress is becoming something more

Short-term stress is a normal part of working life and can even help performance. Prolonged, unmanaged stress is different. Warning signs include persistent exhaustion, cynicism about work you used to care about, difficulty concentrating, irritability, poor sleep and withdrawal from colleagues.

If you notice these signs in yourself, it's a signal to act: talk to your manager about workload, use your organisation's employee wellness programme if there is one, and speak to a healthcare professional. Seeking help is an act of self-management, not a failure of it.

### Resilience for teams

Resilience isn't only individual. Managers shape the conditions in which people work. Realistic deadlines, clear priorities, recognition of effort and a culture where people can say "I'm struggling" without stigma all make teams more resilient, and reduce costly absenteeism and turnover.`,
            },
            {
              type: "scenario",
              title: "The always-on manager",
              situation: `Nadia, a finance manager in Cape Town, has been working until 10pm most nights for two months during a system migration. She's snapping at her team, sleeping badly and has started to dread Monday mornings. She tells you, a trusted peer, "It's fine. It's just a busy patch. I'll rest when the project's done." The project has another four months to run.`,
              question: "What is the most helpful thing to say?",
              options: [
                {
                  text: "\"You're right. Just push through. It'll be worth it at the end.\"",
                  quality: "poor",
                  feedback: "Four more months at this pace with these warning signs (irritability, poor sleep, dread) risks burnout, mistakes and damage to her team relationships. Encouraging her to push through ignores the evidence.",
                },
                {
                  text: "\"I've noticed you seem really stretched, and four more months is a long time at this pace. Would it help to talk through what could come off your plate, or how to raise the workload with your manager?\"",
                  quality: "best",
                  feedback: "You name what you've noticed with care, gently challenge the \"I'll rest later\" story, and offer practical help focused on what she can control and influence. This is social awareness and relationship management in action.",
                },
                {
                  text: "\"You should really see a doctor about your stress.\"",
                  quality: "ok",
                  feedback: "Professional support may well be appropriate, and it's good to mention it. But leading with this can feel abrupt and may make her defensive. Start with empathy and practical options, and suggest professional help as part of that.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ei-resilience",
              prompt: "Which of the four sources of resilience (physical recovery, boundaries, perspective, connection) is weakest for you right now? What is one small, specific change you could make in the next two weeks?",
            },
            {
              type: "takeaways",
              items: [
                "Composure depends on your overall state; manage energy, not just moments.",
                "Resilience draws on physical recovery, boundaries, perspective and connection.",
                "Focus energy on what you control and can influence.",
                "Recognise signs of prolonged stress early, and treat seeking help as good self-management.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ei-m3-q1",
          prompt: "What is the main purpose of the STOP technique?",
          options: [
            "To create a short gap between feeling and reacting, so your response is a choice",
            "To end difficult conversations quickly",
            "To suppress emotions so others can't see them",
            "To signal to others that you're upset",
          ],
          correctIndex: 0,
          explanation: "STOP (stop, take a breath, observe, proceed) buys a few seconds for your reasoning to catch up with your emotional alarm, so you can respond deliberately.",
        },
        {
          id: "ei-m3-q2",
          prompt: "A colleague hasn't replied to your urgent message all day, and you're starting to feel irritated. Which is the best example of reframing?",
          options: [
            "\"She's obviously ignoring me.\"",
            "\"I'll just stop relying on her.\"",
            "\"She might be in back-to-back meetings or dealing with something urgent. I'll call her.\"",
            "\"I'm not bothered at all.\"",
          ],
          correctIndex: 2,
          explanation: "Reframing means considering other plausible interpretations, which changes the emotion and opens up a constructive action. Pretending you're not bothered is suppression, not reframing.",
        },
        {
          id: "ei-m3-q3",
          prompt: "According to the circle-of-control idea, where should you focus most energy during a stressful period?",
          options: [
            "On things you can't influence, so you're prepared for the worst",
            "Equally across all concerns",
            "On other people's responses",
            "On what you control and what you can influence",
          ],
          correctIndex: 3,
          explanation: "Worrying about things beyond your influence drains energy without changing outcomes. Focusing on your own actions and the areas you can influence is both more effective and less stressful.",
        },
        {
          id: "ei-m3-q4",
          prompt: "An angry client interrupts your presentation. Which response best shows self-management?",
          options: [
            "Immediately correcting his facts so the record is straight",
            "Pausing, acknowledging his frustration, and moving to what he needs most, such as a clear date and plan",
            "Promising to fix everything by tomorrow to calm him down",
            "Continuing the presentation without comment",
          ],
          correctIndex: 1,
          explanation: "Composure means managing your own reaction, acknowledging his emotion and focusing on a constructive outcome. Correcting him or making rash promises are both triggered responses.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "empathy-and-relationships",
      title: "Social awareness and relationships",
      summary: "Read other people's emotions accurately, including across cultures, practise empathy that is useful rather than draining, and handle emotionally charged moments such as delivering bad news or supporting a colleague who is struggling.",
      lessons: [
        {
          id: "empathy-in-practice",
          title: "Empathy in practice",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `**Empathy** is the ability to understand what another person is feeling and why. It's the core of social awareness, and it's useful in almost every business interaction: understanding what a client is really worried about, sensing that a team member is struggling, or noticing that a meeting has lost energy.

It helps to distinguish three kinds of empathy:

- **Cognitive empathy:** understanding someone's perspective and what they might be thinking. ("She's worried this change will make her role redundant.")
- **Emotional empathy:** feeling something of what they feel. (You sense her anxiety.)
- **Compassionate empathy:** being moved to help, appropriately. (You make time to talk to her about it.)

All three matter. Cognitive empathy without care can feel manipulative. Emotional empathy without boundaries can be exhausting, particularly in roles with constant exposure to other people's distress. Compassionate empathy combines understanding with useful action.`,
            },
            {
              type: "framework",
              title: "Reading emotions accurately",
              steps: [
                { name: "Watch for cues", description: "Tone of voice, pace, facial expression, posture, what's emphasised and what's avoided. On video calls, notice cameras going off, short answers or long pauses." },
                { name: "Notice changes", description: "A shift from someone's normal behaviour is often more informative than the behaviour itself. A usually talkative colleague who goes quiet may be signalling something." },
                { name: "Hold your read as a hypothesis", description: "You might be wrong. Cues are ambiguous, and people's expressions vary with personality and culture." },
                { name: "Check gently", description: "\"You seem a bit quiet today. Is everything okay?\" or \"I sense you've got some reservations about this. Am I reading that right?\"" },
                { name: "Listen to the answer", description: "Accept what they tell you, and don't push if they don't want to share. Offering the opening is often enough." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Empathy across cultures",
              md: `Emotional expression varies across cultures, families and individuals. In some contexts, people express frustration openly; in others, they show it through politeness, formality or silence. Eye contact may signal confidence in one culture and disrespect in another. A smile can mean happiness, embarrassment or discomfort.

In South Africa's diverse workplaces, and in global teams, it's especially important not to assume that your reading of a cue is correct. The philosophy of **ubuntu**, often summarised as "I am because we are", is a useful reminder that understanding others requires genuine curiosity about their experience, not projection of your own.`,
            },
            {
              type: "text",
              md: `### Listening with empathy

Empathetic listening is less about saying the right thing and more about making the other person feel understood. A few practical habits:

- **Give full attention.** Phone face down, laptop closed, eyes on the person.
- **Reflect feelings as well as facts.** "So the deadline moved again, and it sounds like you're feeling pretty demoralised about it."
- **Resist fixing too quickly.** Many people want to be heard before they want solutions. Ask: "Would it help to talk through options, or do you mainly want to vent for a minute?"
- **Avoid making it about you.** "I know exactly how you feel; when that happened to me…" can shift the focus away from them.`,
            },
            {
              type: "scenario",
              title: "The quiet team member",
              situation: `You manage a call-centre team at Lethabo Insurance that went through a restructure three months ago. Precious, normally one of the most energetic people in the team, has been quiet in meetings for two weeks, has her camera off on team calls and has taken two sick days. Her call-quality scores are still good.`,
              question: "What is the best approach?",
              options: [
                {
                  text: "Leave it; her scores are fine, and she may not want to be asked.",
                  quality: "poor",
                  feedback: "Her performance is fine for now, but the change in behaviour is a clear signal. Ignoring it risks missing a problem (burnout, personal difficulty, concerns about the restructure) until it's much harder to address.",
                },
                {
                  text: "Raise it in the next team meeting so everyone can support her.",
                  quality: "poor",
                  feedback: "Drawing attention to her in front of the team could embarrass her and make her less likely to share. Concerns about someone's wellbeing should be raised privately.",
                },
                {
                  text: "Find a private moment and say: \"I've noticed you've been a bit quieter lately, and I wanted to check in. How are things going for you?\" Then listen, and respect what she chooses to share.",
                  quality: "best",
                  feedback: "This names the change without judging it, opens a door gently and leaves her in control of what to share. If she does raise something, you can offer support, including the employee wellness programme if appropriate.",
                },
                {
                  text: "Ask HR to contact her about the sick days.",
                  quality: "ok",
                  feedback: "HR may have a role if absences continue, but as her manager you're best placed to make a personal, low-key check-in first. Starting with HR may feel formal and worrying.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Empathy has three forms: cognitive, emotional and compassionate; aim for compassionate.",
                "Read cues and changes in behaviour, hold your read as a hypothesis, and check gently.",
                "Emotional expression varies across cultures; stay curious rather than assuming.",
                "Listen to understand: reflect feelings, resist fixing too fast and keep the focus on them.",
              ],
            },
          ],
        },
        {
          id: "emotionally-charged-moments",
          title: "Handling emotionally charged moments",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Relationship management brings all the EI domains together. It's the ability to use what you know about your own and others' emotions to communicate, influence and maintain trust, especially when emotions are running high.

Some of the most demanding moments at work are predictable: delivering bad news, responding to someone's anger or distress, leading a team through uncertainty. Preparing for them with EI in mind makes a big difference to how they land.`,
            },
            {
              type: "framework",
              title: "Delivering difficult news with empathy",
              steps: [
                { name: "Prepare yourself", description: "Notice your own feelings (guilt, anxiety, dread) and manage them so they don't distort the message. Know the facts and what support is available." },
                { name: "Be clear early", description: "Deliver the core message within the first minute. Long preambles increase anxiety and can feel evasive." },
                { name: "Pause and allow a reaction", description: "Stop talking. Give the person space to absorb the news and react, whether with silence, questions, anger or tears." },
                { name: "Acknowledge the emotion", description: "\"I can see this is a real shock.\" Don't rush to fix it or argue with how they feel." },
                { name: "Offer support and next steps", description: "Explain what happens next, what support is available and when you'll speak again." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Script: telling a team member a promotion has gone elsewhere",
              md: `"Kwame, thanks for making time. I wanted to tell you in person: the senior consultant role has been offered to another candidate.

*(Pause.)*

I know how much you wanted this, and I can see it's disappointing.

The panel was impressed by your client work. The deciding factor was experience leading larger teams. I'd really like to help you build that over the next year, if you're open to it.

You don't need to respond now. Shall we find time later this week to talk about what's next?"`,
            },
            {
              type: "text",
              md: `### Leading a team's mood

Emotions are contagious. In groups, people take emotional cues from each other, and especially from leaders. A manager who walks into a meeting visibly anxious spreads anxiety; one who stays calm and clear during a crisis helps the team think.

This doesn't mean faking cheerfulness. During uncertainty, such as a restructure, a lost client or a difficult quarter, the emotionally intelligent approach is to:

- **Acknowledge the reality.** "This has been an unsettling few weeks, and it's normal to feel uncertain."
- **Share what you know, and what you don't.** Gaps get filled by rumour; honesty about uncertainty builds trust.
- **Focus on what the team can control.** Clear priorities and small wins restore a sense of agency.
- **Be available.** Make time for people to ask questions or raise concerns privately.
- **Look after yourself.** Leaders under sustained pressure need their own support to keep giving it to others.`,
            },
            {
              type: "scenario",
              title: "The lost contract",
              situation: `You lead a 12-person account team at Marula Media. You've just learnt that your biggest client, worth R9 million a year, is moving to a competitor at the end of next month. Leadership has said there will be "no immediate job losses" but is reviewing the team's structure. You have to tell your team this afternoon. You feel anxious yourself.`,
              question: "How should you approach the team meeting?",
              options: [
                {
                  text: "Tell them the news clearly, acknowledge that it's unsettling, share honestly what you know and don't know about the structure review, outline immediate priorities and offer one-to-ones.",
                  quality: "best",
                  feedback: "This is clear, honest and empathetic. Acknowledging the emotion and being transparent about uncertainty builds trust; immediate priorities give people a sense of agency; one-to-ones let individuals raise concerns privately.",
                },
                {
                  text: "Keep it upbeat: emphasise that there are no job losses and that this is an opportunity to win new clients.",
                  quality: "ok",
                  feedback: "Looking forward is useful, but presenting only the positives when a structure review is under way may feel like spin. If changes come later, people will remember that you weren't straight with them.",
                },
                {
                  text: "Wait until the structure review is finished, so you can give them complete information.",
                  quality: "poor",
                  feedback: "News like this spreads quickly. If the team hears it informally first, they'll fill the gaps with rumour and lose trust in you. Early, honest communication is better, even with uncertainty.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ei-charged-moment",
              prompt: "Think of an emotionally charged conversation you're likely to have in the next month. Which EI domain will be most important for you in it, and what specifically will you do to prepare?",
            },
            {
              type: "takeaways",
              items: [
                "Relationship management brings all four EI domains together in demanding moments.",
                "Deliver difficult news clearly and early, pause, acknowledge the emotion and offer next steps.",
                "Emotions are contagious; leaders set the tone, especially during uncertainty.",
                "Acknowledge reality, share what you know and don't, focus on what the team can control and be available.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ei-m4-q1",
          prompt: "Which best describes compassionate empathy?",
          options: [
            "Understanding someone's perspective intellectually",
            "Feeling exactly what another person feels",
            "Agreeing with how someone feels",
            "Understanding someone's feelings and being moved to help in an appropriate way",
          ],
          correctIndex: 3,
          explanation: "Compassionate empathy combines understanding with useful action. Cognitive empathy alone can lack care, and emotional empathy alone can be draining without leading to help.",
        },
        {
          id: "ei-m4-q2",
          prompt: "A normally outgoing colleague has been withdrawn for two weeks. What is the most appropriate first step?",
          options: [
            "Ask the team whether they know what's wrong.",
            "Check in privately and gently, naming what you've noticed, and respect what they choose to share.",
            "Wait for them to raise it if it's important.",
            "Assume it's personal and avoid the topic.",
          ],
          correctIndex: 1,
          explanation: "A private, non-judgemental check-in opens the door without pressure. Asking others can feel like gossip, and waiting may mean a problem grows unnoticed.",
        },
        {
          id: "ei-m4-q3",
          prompt: "When delivering difficult news, why should you state the core message early?",
          options: [
            "Long preambles increase anxiety and can feel evasive.",
            "It keeps the meeting short.",
            "It avoids having to deal with the person's reaction.",
            "It's legally required.",
          ],
          correctIndex: 0,
          explanation: "People usually sense that bad news is coming. Delaying it raises anxiety and undermines trust. Being clear early, then pausing for a reaction, is more respectful.",
        },
        {
          id: "ei-m4-q4",
          prompt: "During a period of uncertainty, which leadership approach is most emotionally intelligent?",
          options: [
            "Stay positive and avoid discussing concerns to protect morale.",
            "Share only confirmed information, even if that means saying nothing for weeks.",
            "Acknowledge the uncertainty, share what you know and don't know, and focus the team on what it can control.",
            "Let the team know you're as worried as they are.",
          ],
          correctIndex: 2,
          explanation: "Honest acknowledgement builds trust, transparency about gaps reduces rumour, and focusing on what's controllable restores agency. Forced positivity or silence erodes trust; amplifying your own anxiety spreads it.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "ei-final-q1",
        prompt: "A technically outstanding team member is repeatedly passed over for promotion because colleagues find her dismissive. Which EI domain is the best starting point for her development?",
        options: [
          "Self-awareness: understanding how her behaviour comes across to others",
          "Social awareness: reading the mood of the organisation",
          "Relationship management: learning to influence senior leaders",
          "Self-management: controlling her stress levels",
        ],
        correctIndex: 0,
        explanation: "She can't change behaviour she isn't aware of. Seeking feedback to understand the gap between her intent and her impact is the foundation for change in the other domains.",
      },
      {
        id: "ei-final-q2",
        prompt: "You feel \"stressed\" about a project. On reflection, you realise you're anxious that a key supplier will miss a deadline. What is the most useful next step?",
        options: [
          "Take a break to relax.",
          "Work longer hours to compensate.",
          "Identify the supplier risk specifically and agree a contingency plan.",
          "Tell your manager you're stressed.",
        ],
        correctIndex: 2,
        explanation: "Labelling the emotion precisely (anxiety about a specific risk) points to the right response: plan for the risk. A general response to \"stress\" wouldn't address the cause.",
      },
      {
        id: "ei-final-q3",
        prompt: "A client sends a hostile email at 6pm, copied to your director, blaming your team unfairly. What is the most emotionally intelligent response?",
        options: [
          "Reply immediately with the facts so your director sees your side.",
          "Ignore it until the client calms down.",
          "Forward it to your director, saying the client is being unreasonable.",
          "Name your emotion, pause, and reply in the morning acknowledging the client's concern, setting out the facts calmly and proposing a call.",
        ],
        correctIndex: 3,
        explanation: "Pausing prevents a triggered reply. Acknowledging the client's concern first makes them more receptive, and a call is better for repairing a relationship than an email exchange.",
      },
      {
        id: "ei-final-q4",
        prompt: "You notice that you often become defensive when your figures are questioned, especially in public. What does this tell you?",
        options: [
          "Colleagues are deliberately undermining you.",
          "Public questioning of your figures is a trigger, probably linked to how much you value being seen as competent.",
          "You should stop presenting figures in meetings.",
          "Your figures are probably wrong.",
        ],
        correctIndex: 1,
        explanation: "Recognising a recurring trigger, and the value behind it, lets you anticipate it and prepare. That might include having backup data ready and using a pause technique when it happens.",
      },
      {
        id: "ei-final-q5",
        prompt: "A team member tells you that you often check your phone while people are speaking in meetings. You feel defensive. What is the best response?",
        options: [
          "\"Thanks for telling me. Can you give me an example, so I understand how it comes across?\"",
          "\"I'm just very busy. It doesn't mean I'm not listening.\"",
          "\"Other managers do it too.\"",
          "\"I'll stop bringing my phone to meetings.\"",
        ],
        correctIndex: 0,
        explanation: "Thanking them and asking for an example keeps feedback flowing and makes it actionable. Defending your intent tells people honest feedback isn't welcome.",
      },
      {
        id: "ei-final-q6",
        prompt: "In a tense negotiation, the other party makes a provocative personal comment. You feel your jaw tighten. What should you do first?",
        options: [
          "Respond firmly so they know you won't be pushed around.",
          "Leave the meeting.",
          "Use a brief pause: breathe, notice what you're feeling, then choose a response focused on the outcome you want.",
          "Laugh it off.",
        ],
        correctIndex: 2,
        explanation: "The tightening jaw is an early warning. A short pause (STOP) gives your reasoning time to catch up so you can respond to serve your goal rather than react to the provocation.",
      },
      {
        id: "ei-final-q7",
        prompt: "Your manager hasn't replied to an important proposal for a week. You start thinking, \"She clearly doesn't rate my work.\" Which response best applies reframing?",
        options: [
          "Accept that your work isn't valued and stop putting forward proposals.",
          "Escalate to her manager.",
          "Send a reminder that sounds frustrated.",
          "Consider other explanations, such as month-end pressure, and send a friendly note asking when would suit her to discuss it.",
        ],
        correctIndex: 3,
        explanation: "Reframing tests whether your first interpretation is the only one. Considering other explanations reduces unnecessary distress and leads to a constructive action.",
      },
      {
        id: "ei-final-q8",
        prompt: "After months of long hours, a colleague is irritable, sleeping badly and dreads work, but insists, \"I'll rest when the project is done.\" The project has five months left. What is the most helpful response?",
        options: [
          "Encourage her to push through.",
          "Gently share what you've noticed, question whether five more months at this pace is sustainable, and offer to help her think through workload options.",
          "Tell her manager without speaking to her first.",
          "Say nothing; it's her business.",
        ],
        correctIndex: 1,
        explanation: "The warning signs suggest prolonged stress. A caring, honest observation and practical support (and, where appropriate, a suggestion of professional help) is more useful than encouragement to push on or silence.",
      },
      {
        id: "ei-final-q9",
        prompt: "On a video call with a team spread across Johannesburg, Nairobi and Singapore, one colleague nods but says little and keeps her camera off. What is the best interpretation?",
        options: [
          "Treat your read as a hypothesis; her behaviour may reflect cultural norms, connectivity or other factors. Check in privately if you're concerned.",
          "She disagrees but won't say so.",
          "She isn't engaged and should be challenged.",
          "She has no opinion on the topic.",
        ],
        correctIndex: 0,
        explanation: "Emotional cues are ambiguous, especially across cultures and on video. Holding your interpretation lightly and checking privately avoids misjudging her.",
      },
      {
        id: "ei-final-q10",
        prompt: "You must tell a team member that his role is being changed significantly. How should you open the conversation?",
        options: [
          "Start with ten minutes of positive feedback to soften the news.",
          "Send him an email first so he can process it privately.",
          "Let HR tell him.",
          "Thank him for his time, then state the core news clearly within the first minute and pause for his reaction.",
        ],
        correctIndex: 3,
        explanation: "Long preambles increase anxiety and can seem evasive. Being clear early, then giving space for a reaction, is more respectful. A face-to-face (or video) conversation is better than email for significant news.",
      },
      {
        id: "ei-final-q11",
        prompt: "Your team has just lost a major client and jobs may be affected. You feel anxious. What is the most emotionally intelligent way to lead the team meeting?",
        options: [
          "Share your own anxiety openly so the team knows you're in it together.",
          "Focus only on the positives to keep morale up.",
          "Manage your own anxiety beforehand, then acknowledge the uncertainty, share what you know and don't know, set immediate priorities and offer one-to-ones.",
          "Postpone the meeting until you have full information.",
        ],
        correctIndex: 2,
        explanation: "Leaders' emotions are contagious. Managing your own state first, then being honest and focusing the team on what it can control, builds trust and helps people cope.",
      },
      {
        id: "ei-final-q12",
        prompt: "An upset colleague comes to you about a conflict with another team. You immediately start suggesting solutions, and she seems more frustrated. What is the most likely reason?",
        options: [
          "Your solutions were wrong.",
          "She wanted to feel heard before moving to solutions.",
          "She doesn't want the problem solved.",
          "She expected you to escalate it for her.",
        ],
        correctIndex: 1,
        explanation: "Many people need to feel understood before they're ready for solutions. Reflecting her feelings and asking whether she wants options or simply to talk through it would have helped.",
      },
    ],
  },
};

export default course;
