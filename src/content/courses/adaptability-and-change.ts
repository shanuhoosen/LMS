import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "adaptability-and-change",
  description: `Restructures, new systems, mergers, shifting strategies, new regulations, a market that moves faster than the annual plan: change is no longer an occasional event at work, it is the operating environment. Yet most professionals are never taught how to handle it. They are expected to absorb uncertainty, keep performing and help their teams do the same, often with incomplete information and their own job on the line.

**Adaptability & Change** gives you practical tools for that reality. You will learn why people (including you) react to change the way they do, how to make good decisions when the picture is unclear, and how to keep learning when the skills that made you successful start to matter less. You will then turn outward: helping a team through a restructure, communicating change honestly, working with resistance rather than against it, and driving change yourself using well-tested steps.

The course is built around realistic scenarios: a merger announced with few details, a team whose roles are being redesigned, a pilot that is not working, a manager asked to sell a decision they disagree with. Each one asks you to make a judgement call and explains the reasoning behind the better options. It is designed for working professionals who want to be the steady, constructive person in the room when things are moving.`,
  outcomes: [
    "Recognise the stages of the change curve in yourself and others and respond to each appropriately",
    "Make sound decisions under ambiguity by separating what is known, unknown and assumed",
    "Manage your own response to change using control, influence and acceptance",
    "Build learning agility by deliberately unlearning outdated habits and acquiring new skills",
    "Lead a team through a restructure or system change with clear, honest communication",
    "Diagnose resistance and respond to its underlying cause rather than its symptoms",
    "Plan and drive a change initiative using practical steps and small experiments",
  ],
  audience: [
    "Professionals working through a restructure, merger, system rollout or strategy shift",
    "Team leaders and managers who need to help their people through change",
    "Project and transformation team members who want to understand the human side of change",
    "Anyone who wants to stay effective and employable as their industry evolves",
  ],
  modules: [
    // MODULE 1
    {
      id: "understanding-change",
      title: "Understanding Change and Ambiguity",
      summary: "Change follows recognisable emotional patterns, and ambiguity can be managed with structured thinking. This module gives you the change curve and a practical approach to deciding when the facts are incomplete.",
      lessons: [
        {
          id: "the-change-curve",
          title: "The change curve in real life",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `When an organisation announces significant change, people do not respond with a single, rational evaluation. They move through a sequence of reactions, often messy and non-linear, that is remarkably consistent across industries and countries. The best-known description of this pattern is the **change curve**, adapted from work on how people respond to loss.

The curve matters because it explains behaviour that otherwise looks irrational: the high performer who suddenly becomes negative, the team that goes quiet, the manager who keeps working on a project that has been cancelled. These are not character flaws. They are predictable stages, and each one calls for a different response.`,
            },
            {
              type: "framework",
              title: "The change curve",
              intro: "People typically move through these stages. Some move fast, some get stuck, and many loop back when new information arrives.",
              steps: [
                { name: "Shock and denial", description: "'This won't really affect us.' Productivity may hold up briefly because people carry on as normal. What helps: clear, repeated facts and time to absorb them." },
                { name: "Frustration and resistance", description: "Anger, blame, cynicism, rumours. Productivity starts to fall. What helps: listening, acknowledging the loss, and being honest about what is decided and what is not." },
                { name: "The low point", description: "Low energy, disengagement, sometimes anxiety about the future. This is where productivity is lowest and the risk of losing good people is highest. What helps: individual conversations, support and small, achievable goals." },
                { name: "Exploration", description: "People begin to test the new way, ask practical questions and find opportunities. What helps: training, permission to experiment, and quick feedback." },
                { name: "Commitment", description: "The new way becomes normal. Performance recovers and often exceeds the old level. What helps: recognising progress and embedding the change in systems and measures." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A restructure through the curve",
              md: `When Ubuntu Mutual, a fictional insurer, merged its Pretoria and Cape Town claims centres, the first two weeks were calm: many staff assumed the plan would be reversed (denial). When the selection process for new roles was published, complaints and sick leave rose (resistance). Around week eight, energy hit a low as people waited for outcomes. Once roles were confirmed and teams began training on the combined process, questions shifted from "why?" to "how?" (exploration). By month six, the combined team was settling a claim two days faster than before.`,
            },
            {
              type: "text",
              md: `Three practical lessons follow from the curve. First, **different people will be at different points at the same time**. The project team that designed the change has usually been through the curve already; the people affected are just starting. Leaders who are already at commitment often get impatient with staff who are still in shock.

Second, **the dip is normal, but its depth and length are not fixed**. Clear communication, fair processes and practical support make the dip shallower and shorter. Silence, spin and rumour make it deeper.

Third, **you are on the curve too**. Recognising your own stage helps you avoid making big decisions, like resigning or confronting a senior leader, from the bottom of the dip.`,
            },
            {
              type: "scenario",
              title: "The negative star performer",
              situation: `Karabo is the top-performing analyst in Megan Fourie's team at a Johannesburg bank. Three weeks after a restructure was announced, in which Karabo's team will be merged with another and reporting lines will change, Karabo has become openly cynical in meetings, saying things like "Nothing we do here matters anyway." Two junior colleagues have started echoing the comments.`,
              question: "What is Megan's best next step?",
              options: [
                { text: "Address the behaviour formally, since the comments are affecting team morale.", quality: "poor", feedback: `Formal action at this stage treats a predictable reaction as misconduct. It is likely to deepen Karabo's resistance and could push a valuable person out of the organisation.` },
                { text: "Have a private conversation: acknowledge that the change is hard, ask what specifically worries Karabo, share what is and isn't decided, and ask for help in making the transition work.", quality: "best", feedback: `This meets Karabo where they are on the curve. Listening often reveals a specific concern (status, a valued manager, career path) that can be addressed. Asking for help gives a strong performer a constructive role.` },
                { text: "Ignore it. Karabo will come around in time.", quality: "ok", feedback: `Many people do move through the curve on their own, but leaving visible cynicism unaddressed lets it spread and may prolong the dip for the whole team.` },
                { text: "Reassure Karabo that the restructure will not affect their role at all.", quality: "poor", feedback: `If Megan cannot guarantee this, a false reassurance will destroy trust when the truth emerges. Honesty about uncertainty is better than comforting promises.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-own-curve",
              prompt: "Think of a significant change you went through at work. Which stages did you move through, how long did each last, and what helped you move forward?",
            },
            {
              type: "takeaways",
              items: [
                "The change curve describes predictable stages: shock, resistance, low point, exploration, commitment.",
                "People are at different stages at the same time; designers of change are usually ahead of those affected.",
                "Honest communication and fair process make the dip shallower and shorter.",
                "Avoid big decisions from the bottom of your own dip.",
              ],
            },
          ],
        },
        {
          id: "working-with-ambiguity",
          title: "Working with ambiguity",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Ambiguity is different from risk. With risk, you know the possible outcomes and can estimate their likelihood. With ambiguity, you are not sure what the outcomes are, what information matters, or even what question you are answering. "Our division may be sold" or "the new strategy will change how we serve customers" are ambiguous statements, and many people respond by either freezing until things are clearer or by filling the gap with worst-case stories.

Neither helps. The adaptable response is to **structure the ambiguity**: separate what you know from what you don't, identify which unknowns actually matter for your next decision, and take steps that keep your options open.`,
            },
            {
              type: "framework",
              title: "Know, Don't Know, Assume",
              intro: "A simple three-column exercise to bring order to an unclear situation. Do it on paper, alone or with your team.",
              steps: [
                { name: "Know", description: "Facts that have been confirmed: what was announced, by whom, with what dates. Keep this list strictly factual." },
                { name: "Don't know", description: "The open questions. Mark the ones that matter for decisions you must make soon, and note who could answer them and when." },
                { name: "Assume", description: "The beliefs you are acting on without confirmation. Write them down so they can be tested rather than spread as rumour." },
                { name: "Next move", description: "Choose the smallest sensible action that is useful whatever happens, and a date to revisit the lists." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "No-regret moves",
              md: `When the future is unclear, look for actions that make sense in most scenarios: documenting critical processes, strengthening key customer relationships, building a skill that is in demand, clearing a backlog. They reduce anxiety because you are doing something useful, and they rarely turn out to be wasted.`,
            },
            {
              type: "table",
              caption: "Unhelpful and helpful responses to ambiguity",
              headers: ["Unhelpful", "Helpful"],
              rows: [
                ["Waiting until everything is certain", "Acting on what is known and revisiting regularly"],
                ["Filling gaps with the worst case", "Writing down assumptions and testing them"],
                ["Asking leaders for guarantees", "Asking what is decided, what is not, and when more will be known"],
                ["Treating every unknown as equally urgent", "Prioritising the unknowns that affect your next decision"],
              ],
            },
            {
              type: "scenario",
              title: "The rumoured sale",
              situation: `Rohan Naidoo leads a team of eight in the logistics division of a consumer-goods group. An industry newsletter reports that the group is "exploring strategic options" for the division, which many read as a possible sale. Leadership has said only that "no decisions have been made". Rohan's team is due to sign a three-year contract with a new transport provider next month, and two team members have asked whether they should start job hunting.`,
              question: "What should Rohan do?",
              options: [
                { text: "Put all decisions, including the contract, on hold until there is clarity.", quality: "ok", feedback: `Caution is understandable, but freezing everything can harm the business and signals panic to the team. Some decisions can proceed; others, like a long contract, may deserve a check.` },
                { text: "Tell the team the rumours are nonsense and carry on as usual.", quality: "poor", feedback: `Rohan does not know this. Dismissing a plausible concern damages his credibility if a sale happens.` },
                { text: "Share what is known and unknown with the team honestly, ask his manager whether the contract should include flexibility given the review, and focus the team on work that is valuable whatever happens.", quality: "best", feedback: `This structures the ambiguity. It respects his people with honesty, tests the one decision most affected by the unknown, and directs energy to no-regret work. He can also say that career choices are personal and that he will share news as soon as he can.` },
                { text: "Advise the two team members to start job hunting quietly, just in case.", quality: "poor", feedback: `Well-meant, but it amplifies uncertainty and may trigger departures that were never necessary. His role is to share facts, not to steer personal decisions on speculation.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-know-dont-know",
              prompt: "Pick an unclear situation you face at work right now. Fill in the Know, Don't Know and Assume columns. Which unknown matters most for your next decision, and who could help answer it?",
            },
            {
              type: "takeaways",
              items: [
                "Ambiguity is uncertainty about what the outcomes or questions even are; structure it rather than freeze.",
                "Separate what you know, don't know and assume, and test assumptions instead of spreading them.",
                "Prioritise the unknowns that affect your next decision.",
                "Look for no-regret moves that make sense in most scenarios.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ac-m1-q1",
          prompt: "A week after a restructure announcement, most staff are carrying on as if nothing will change. Which stage of the change curve does this suggest?",
          options: ["Exploration", "Shock and denial", "Commitment", "The low point"],
          correctIndex: 1,
          explanation: "Carrying on as normal and assuming the change will not really happen is typical of early shock and denial. Clear, repeated facts help people move on.",
        },
        {
          id: "ac-m1-q2",
          prompt: "Why do senior leaders often become impatient with staff during change?",
          options: [
            "Senior leaders are less emotional than staff",
            "Staff are deliberately obstructive",
            "Leaders have usually moved through the curve earlier, while staff are just starting",
            "Change is easier for people with more experience",
          ],
          correctIndex: 2,
          explanation: "Those who design change process it weeks or months before it is announced. Recognising this gap helps leaders give others the time and support they needed themselves.",
        },
        {
          id: "ac-m1-q3",
          prompt: "Which is the best example of a 'no-regret move' when your division may be sold?",
          options: [
            "Documenting critical processes and strengthening key customer relationships",
            "Signing a long, inflexible supplier contract",
            "Stopping all improvement projects",
            "Telling your team that the sale is unlikely",
          ],
          correctIndex: 0,
          explanation: "Documenting processes and strengthening relationships are valuable whatever happens. The other options either lock in risk, waste time or make promises you cannot keep.",
        },
        {
          id: "ac-m1-q4",
          prompt: "In the Know, Don't Know, Assume exercise, what is the main purpose of the 'Assume' column?",
          options: [
            "To record the worst-case outcome",
            "To list what leadership has promised",
            "To capture rumours so they can be shared",
            "To make unconfirmed beliefs visible so they can be tested",
          ],
          correctIndex: 3,
          explanation: "Assumptions drive behaviour whether or not we notice them. Writing them down turns them into questions to test rather than rumours to spread.",
        },
      ],
    },
    // MODULE 2
    {
      id: "adapting-yourself",
      title: "Adapting Yourself",
      summary: "Before you can help others through change, you need tools for your own response. This module covers how to regain a sense of control, how to build learning agility, and how to stay resilient without burning out.",
      lessons: [
        {
          id: "control-influence-accept",
          title: "Control, influence, accept",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Change feels threatening largely because it takes away things people value: certainty about the future, a sense of control, status, relationships with trusted colleagues, and a feeling that things are fair. Research on the brain's threat response suggests that losing any of these can trigger the same defensive reaction as a physical threat. That is why a minor change to reporting lines can provoke a surprisingly strong reaction.

You cannot remove the threat entirely, but you can change your relationship with it. The most practical tool is to sort the situation into three zones.`,
            },
            {
              type: "framework",
              title: "Control, influence, accept",
              steps: [
                { name: "Control", description: "What is entirely up to you: your effort, your attitude in meetings, how you prepare, the skills you build, how you treat colleagues. Put most of your energy here." },
                { name: "Influence", description: "What you cannot decide but can shape: your input into the new process design, feedback to leaders, how your team's role is defined. Invest deliberately, with evidence and good timing." },
                { name: "Accept", description: "What is decided or outside your reach: the merger itself, market conditions, a regulator's ruling. Acknowledge feelings about it, then stop spending energy fighting it." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Acceptance is not agreement",
              md: `Accepting a decision does not mean you think it was right. It means you stop investing energy in reversing something that will not be reversed, so you can focus on what you can still shape. You can say, honestly, "I would have chosen differently, and I'm going to make this work."`,
            },
            {
              type: "text",
              md: `A common trap is to spend most energy in the "accept" zone, replaying the decision, complaining about it, gathering allies against it, while neglecting the "influence" zone where real impact is possible. The opposite trap is passivity: treating things you could influence as if they were fixed.

A good test is to ask: **"Is there a decision still to be made here, and am I someone whose input could reasonably affect it?"** If yes, it is in your influence zone. Make your case clearly, once, with evidence. If no, it is time to accept and move your energy elsewhere.`,
            },
            {
              type: "scenario",
              title: "The system you didn't choose",
              situation: `Precious Mahlangu is a senior procurement officer at a provincial health department. A new e-procurement system has been chosen centrally and will go live in three months. Precious believes the system is clumsy and that the old process was better. She was not consulted. The implementation team has invited each unit to nominate a "super-user" to help configure workflows and train colleagues.`,
              question: "What is Precious's most adaptive response?",
              options: [
                { text: "Write a detailed memo to the head of department arguing that the system should be cancelled.", quality: "poor", feedback: `The choice has been made centrally and is very unlikely to be reversed. This puts her energy in the 'accept' zone and may label her as obstructive.` },
                { text: "Volunteer as super-user, feed her concerns into the workflow configuration, and help colleagues adapt.", quality: "best", feedback: `She moves from the accept zone to the influence zone. As super-user she can shape the configuration so it works better, gain early skill in the new system, and become valuable during the transition.` },
                { text: "Keep using the old process for as long as possible and learn the new system only when forced to.", quality: "poor", feedback: `Delay leaves her and her unit less prepared and gives up her chance to influence the design. When go-live arrives, she will be at a disadvantage.` },
                { text: "Accept the decision quietly and attend the standard training when it is scheduled.", quality: "ok", feedback: `Accepting the decision is healthy, but she misses a genuine opportunity to influence the configuration with her expertise.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-control-zones",
              prompt: "List the parts of a current change at work under control, influence and accept. Where are you spending most of your energy, and what would you shift?",
            },
            {
              type: "takeaways",
              items: [
                "Change threatens certainty, control, status, relationships and fairness, so strong reactions are normal.",
                "Sort situations into what you control, what you can influence and what you must accept.",
                "Acceptance is not agreement; it frees energy for what you can still shape.",
                "Make your case once, clearly, where a decision is still open.",
              ],
            },
          ],
        },
        {
          id: "learning-agility",
          title: "Learning agility: unlearn, relearn, apply",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The skills that made you successful may not be the skills that keep you successful. Automation, new regulation, changing customer behaviour and new business models all change what organisations need. **Learning agility** is the ability to learn quickly from new experiences and apply that learning in unfamiliar situations. It is one of the most reliable predictors of who thrives through change.

The hardest part is often not learning something new; it is **unlearning** something old. Experienced professionals have habits, shortcuts and beliefs that worked well in the old world. When the context changes, those strengths can quietly turn into weaknesses.`,
            },
            {
              type: "table",
              caption: "When strengths become blind spots",
              headers: ["Old strength", "How it can backfire after change", "What to relearn"],
              rows: [
                ["'I know the process inside out'", "Resistance to a redesigned process; workarounds that undermine it", "Understanding why the new process exists and helping improve it"],
                ["'I solve problems myself'", "Not using new shared tools or teams; becoming a bottleneck", "Collaborating and delegating through the new structure"],
                ["'Our customers want personal service'", "Missing that many now prefer self-service channels", "Testing assumptions with current customer data"],
                ["'I deliver detailed, perfect reports'", "Too slow for a faster, more iterative way of working", "Delivering good-enough work early and refining"],
              ],
            },
            {
              type: "framework",
              title: "A personal learning sprint",
              intro: "A four-week approach to building a new capability alongside your day job.",
              steps: [
                { name: "Pick one capability", description: "Choose a skill the change makes more valuable, such as data analysis, a new system, managing remotely or commercial negotiation. Be specific." },
                { name: "Find a real use", description: "Attach the learning to a live piece of work so you practise immediately. Learning without application fades quickly." },
                { name: "Learn from people, not only courses", description: "Identify someone who is already good at it. Ask for 30 minutes, then ask them to review your first attempt." },
                { name: "Reflect and adjust", description: "Each week, note what worked, what didn't and what you will try next. After four weeks, decide whether to deepen the skill or move on." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Say what you are learning",
              md: `Telling your manager and colleagues "I'm building my skills in X" does two things. It explains early mistakes, and it signals adaptability, which is exactly what organisations look for during change.`,
            },
            {
              type: "scenario",
              title: "The expert and the new tool",
              situation: `Marius Venter has been a credit analyst at a commercial bank for 18 years and is widely respected for his judgement. The bank is introducing an automated credit-scoring model that will handle most small-business applications, leaving analysts to focus on complex cases and on reviewing the model's decisions. Marius privately believes the model will make poor decisions and worries that his experience is being devalued.`,
              question: "Which response shows the most learning agility?",
              options: [
                { text: "Learn how the model works, compare its decisions with his own on a sample of cases, and offer his findings to the model team.", quality: "best", feedback: `This uses his experience in a new way. Testing the model with real cases builds new skills, gives the bank valuable feedback and positions him as an expert in the new world rather than a defender of the old one.` },
                { text: "Focus only on complex cases, which the model cannot handle, and leave the model to others.", quality: "ok", feedback: `Sensible in the short term, but he gives up a chance to shape and understand the tool that is changing his profession. Over time, the line between simple and complex cases is likely to move.` },
                { text: "Keep reviewing every case manually as a safety check.", quality: "poor", feedback: `This duplicates work and undermines the change without improving it. His concerns are better addressed through structured testing and feedback.` },
                { text: "Consider early retirement, since his expertise is no longer needed.", quality: "poor", feedback: `This is a decision made from the low point of the change curve, and it rests on an assumption. His judgement is in fact what the bank needs to make the model work well.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-unlearn",
              prompt: "Which of your current strengths could become a blind spot in the changes your organisation faces? What would you need to unlearn, and what one capability will you build in the next month?",
            },
            {
              type: "takeaways",
              items: [
                "Learning agility, the ability to learn fast and apply it in new situations, predicts who thrives through change.",
                "Unlearning outdated habits is often harder and more important than learning new ones.",
                "Use short learning sprints tied to real work, with feedback from people who are already skilled.",
                "Experience becomes more valuable when you apply it to the new way rather than defend the old one.",
              ],
            },
          ],
        },
        {
          id: "resilience-without-burnout",
          title: "Resilience without burnout",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Resilience is often misunderstood as toughness: absorbing more pressure, working longer, never showing strain. In prolonged change, that version of resilience leads to burnout. A more useful definition is **the ability to recover and keep functioning well over time**. Like an athlete, you build it through cycles of effort and recovery, not through constant strain.

Change typically adds an invisible workload: learning new systems, rebuilding relationships, extra meetings, and the mental effort of uncertainty. Many people take this on top of a full job without adjusting anything else, and then wonder why they feel exhausted.`,
            },
            {
              type: "framework",
              title: "Four resilience levers",
              steps: [
                { name: "Energy", description: "Protect sleep, movement and breaks. They are not luxuries during change; they are what make good judgement possible." },
                { name: "Boundaries", description: "Agree with your manager what can slow down or stop while the change is absorbed. Saying 'if I take this on, what should come off?' is a professional question." },
                { name: "Connection", description: "Stay connected to colleagues and people outside work. Isolation magnifies anxiety; shared experience reduces it." },
                { name: "Meaning", description: "Remind yourself why the work matters: customers served, colleagues supported, skills built. Meaning makes effort sustainable." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Know the warning signs",
              md: `Persistent exhaustion, cynicism about work you used to care about, and a sense that nothing you do makes a difference are classic signs of burnout. If you notice them in yourself or others, take them seriously. Speak to your manager, HR or an employee wellness programme if one is available.`,
            },
            {
              type: "scenario",
              title: "Two jobs at once",
              situation: `Amara Okafor, a marketing manager at a beverage company in Lagos with a regional role covering South Africa, has been asked to lead the brand integration after an acquisition, on top of her normal role. Six weeks in, she is working most evenings and weekends, her normal campaigns are slipping, and she has started snapping at her team.`,
              question: "What should Amara do?",
              options: [
                { text: "Push through. The integration only lasts six months and it is a good career opportunity.", quality: "poor", feedback: `Six months of this pattern carries real risk of burnout, poor decisions and damaged relationships. The career opportunity is better served by doing the integration well, which requires sustainable capacity.` },
                { text: "Meet her manager with a clear list of her current commitments, ask which can be delegated, paused or deprioritised during the integration, and propose a temporary acting role for a senior team member.", quality: "best", feedback: `She treats capacity as a business issue, not a personal failing. A clear list makes trade-offs visible, and delegating to a senior team member also develops that person.` },
                { text: "Quietly drop some of her normal campaigns without telling anyone.", quality: "poor", feedback: `Unmanaged slippage damages trust and may hurt the business. Trade-offs should be made openly with the people affected.` },
                { text: "Ask HR for stress-management training.", quality: "ok", feedback: `Personal techniques can help, but they do not fix a structural workload problem. The core issue is having two full-time jobs.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-resilience",
              prompt: "Which of the four resilience levers is weakest for you at the moment? What is one specific change you could make this week?",
            },
            {
              type: "takeaways",
              items: [
                "Resilience is the ability to recover and keep functioning well, not endless endurance.",
                "Change adds invisible workload; adjust other commitments rather than absorbing it silently.",
                "Use the four levers: energy, boundaries, connection and meaning.",
                "Take burnout signs seriously in yourself and others.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ac-m2-q1",
          prompt: "A decision to merge two departments has been made and announced. You disagree with it. Which zone does the merger itself fall into?",
          options: ["Control", "Influence", "Accept", "None; you should escalate"],
          correctIndex: 2,
          explanation: "The decision itself is made. You can still influence how it is implemented, but continuing to fight the decision wastes energy you could use elsewhere.",
        },
        {
          id: "ac-m2-q2",
          prompt: "Which statement best describes 'unlearning'?",
          options: [
            "Forgetting your past experience entirely",
            "Letting go of habits and beliefs that no longer fit the new context",
            "Refusing to learn things you disagree with",
            "Replacing all old processes with new ones",
          ],
          correctIndex: 1,
          explanation: "Unlearning is selective. You keep the judgement and knowledge that still apply and let go of habits that have become blind spots.",
        },
        {
          id: "ac-m2-q3",
          prompt: "You are asked to take on a major change project in addition to your current role. What is the most resilient first step?",
          options: [
            "Work longer hours until the project is over",
            "Decline the project to protect your wellbeing",
            "Ask for stress-management resources",
            "Agree with your manager what will be paused, delegated or deprioritised",
          ],
          correctIndex: 3,
          explanation: "Making trade-offs explicit is a professional response to a capacity problem. Absorbing everything silently is a recipe for burnout and poor performance.",
        },
        {
          id: "ac-m2-q4",
          prompt: "What makes a personal learning sprint most effective?",
          options: [
            "Attaching the learning to a live piece of work and getting feedback from someone skilled",
            "Completing as many online courses as possible",
            "Learning several new skills at once",
            "Waiting until you have spare time",
          ],
          correctIndex: 0,
          explanation: "Applying learning immediately and getting feedback is what makes it stick. Volume of courses without application rarely changes capability.",
        },
      ],
    },
    // MODULE 3
    {
      id: "helping-others-through-change",
      title: "Helping Others Through Change",
      summary: "Whether or not you are a formal manager, people look to you during change. This module covers communicating change honestly, supporting a team through a restructure, and understanding resistance.",
      lessons: [
        {
          id: "communicating-change",
          title: "Communicating change honestly",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `During change, communication is the single biggest factor within a manager's control. Yet most change communication fails in predictable ways: it is too late, too vague, too positive, or delivered once and never repeated. People then fill the gaps with rumour, which is almost always worse than the truth.

Good change communication answers the questions people actually have, in the order they have them. The first question is rarely "What is the strategic rationale?" It is **"What does this mean for me?"**`,
            },
            {
              type: "framework",
              title: "The five questions people need answered",
              intro: "Plan every change message around these, and be honest when you don't yet know an answer.",
              steps: [
                { name: "What is changing?", description: "In plain language, without jargon. 'From 1 March, the Durban and Johannesburg teams will combine under one manager.'" },
                { name: "Why?", description: "The real business reason, stated honestly. 'Demand has fallen by a third since 2022 and two separate teams are no longer viable.'" },
                { name: "What does it mean for me?", description: "Roles, location, reporting lines, pay, job security. If not yet decided, say so and say when it will be." },
                { name: "What stays the same?", description: "People need anchors. Customers, values, colleagues, ways of working that are not changing." },
                { name: "What happens next, and how can I have a say?", description: "Timeline, next communication date, where to ask questions, and what input is genuinely open." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Don't oversell",
              md: `Phrases like "exciting opportunity" and "this is good news for everyone" erode trust when people can see the change will be hard for some. Acknowledge the difficulty: "This will be unsettling, particularly for those whose roles are affected. Here is what we will do to support you."`,
            },
            {
              type: "text",
              md: `Three further principles make a big difference:

- **Repeat more than feels necessary.** People absorb very little of a first announcement, especially if it triggers anxiety. Expect to repeat key messages several times, in different forms.
- **Say what you don't know.** "I don't know yet, and I'll tell you as soon as I do, by the 15th at the latest" builds more trust than a confident guess that later proves wrong.
- **Make it two-way.** Create real channels for questions and genuinely act on some of the input. Consultation that changes nothing is quickly recognised as theatre.

In South Africa, restructures that may lead to retrenchments also involve formal consultation requirements under labour law. Managers should involve HR and follow the formal process; the principles here are about the human communication that sits alongside it.`,
            },
            {
              type: "scenario",
              title: "Selling a decision you disagree with",
              situation: `Kevin Mokoena manages a team of field sales reps at a pharmaceutical distributor. Leadership has decided to move a third of his reps' smaller accounts to a new telesales team. Kevin argued against it in management meetings, believing it will hurt relationships with independent pharmacies, but lost the argument. He must now brief his team tomorrow.`,
              question: "How should Kevin communicate the change?",
              options: [
                { text: "Tell the team he disagrees but that 'head office' has forced it on them.", quality: "poor", feedback: `This may feel honest, but it invites the team to resist and undermines the change before it starts. It also weakens Kevin's standing with leadership.` },
                { text: "Present the change enthusiastically as a great opportunity, without mentioning any downsides.", quality: "poor", feedback: `The team will see the downsides immediately. Overselling costs Kevin credibility when they need to trust him most.` },
                { text: "Explain the change and the business reasoning, acknowledge the concerns about pharmacy relationships, commit to tracking the impact, and focus the team on making the handover work for customers.", quality: "best", feedback: `Kevin is honest without undermining the decision. He can say he raised concerns and that the decision is made, then channel energy into protecting customers and gathering evidence. If the data later shows harm, he will have the facts to revisit it.` },
                { text: "Send the team the leadership email and offer to answer questions individually.", quality: "ok", feedback: `Accurate, but forwarding a corporate email abdicates the manager's role in explaining what it means for this team. Change messages land best face to face.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-five-questions",
              prompt: "Think of a change you need to communicate, or one that was communicated to you. Which of the five questions were answered well, and which were missed?",
            },
            {
              type: "takeaways",
              items: [
                "Answer what people actually ask, starting with 'What does this mean for me?'",
                "Be honest about why, about what is hard and about what you don't yet know.",
                "Repeat key messages and make communication two-way.",
                "You can disagree privately and still lead a decision constructively once it is made.",
              ],
            },
          ],
        },
        {
          id: "leading-a-team-through-restructure",
          title: "Leading a team through a restructure",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A restructure is one of the most demanding situations a manager faces. You may be uncertain about your own role while trying to support your team, keep performance going and implement decisions you did not make. The change curve gives you a map; this lesson turns it into practical actions.

The core idea is simple: **match your support to where people are**. Pushing someone in shock to "get excited about the future" does not work. Neither does endlessly listening to someone who is ready to start learning the new role.`,
            },
            {
              type: "table",
              caption: "Manager actions across the change curve",
              headers: ["Stage", "What you see", "What helps"],
              rows: [
                ["Shock and denial", "Business as usual, few questions, disbelief", "Clear facts, repeated; a team session plus one-to-ones; written summaries"],
                ["Resistance", "Anger, blame, rumours, more sick leave", "Listening without arguing; acknowledging losses; correcting rumours with facts"],
                ["Low point", "Withdrawal, low output, anxiety", "Regular check-ins; short-term goals; flexibility; referral to support services"],
                ["Exploration", "Practical questions, trying new ways", "Training, quick wins, freedom to experiment, fast feedback"],
                ["Commitment", "New way feels normal", "Recognition; updating measures and processes; capturing lessons"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Keep the business running",
              md: `During restructures, customers notice before leaders do. Identify the three or four things that must not fail, such as key customer orders, payroll, compliance deadlines, and assign clear owners. Protecting these gives the team a stable core while everything else moves.`,
            },
            {
              type: "text",
              md: `Pay particular attention to two groups. **Those who are leaving** deserve dignity and practical support: clear information, time for interviews, references, and a proper farewell. How you treat them is watched closely by those who stay. **Those who are staying** may experience "survivor" reactions: guilt, anxiety about the next round, and reluctance to commit. They need a credible picture of the future and visible investment in them.

Finally, look after yourself. You cannot support others from an empty tank, and it is legitimate to seek support from your own manager, HR or peers.`,
            },
            {
              type: "scenario",
              title: "Week six of the restructure",
              situation: `Nadia Hendricks manages a finance shared-services team in Cape Town that is being restructured: two roles will go, three will change significantly and the team will move to a new reporting system. Six weeks in, two people have been told their roles are redundant and are serving notice. Others are quiet and output has dropped by about a fifth. Month-end close is in ten days.`,
              question: "What should Nadia prioritise?",
              options: [
                { text: "Hold a motivational team meeting focused on the exciting future of the new team.", quality: "poor", feedback: `Most of the team is likely at or near the low point. A motivational pitch will feel tone-deaf, especially with two colleagues leaving.` },
                { text: "Set clear owners for the critical month-end tasks, hold short one-to-ones to understand how each person is doing, support the two leavers practically, and set small goals for the week.", quality: "best", feedback: `She protects the critical business outcome, meets people where they are, treats the leavers with dignity (which the others are watching) and uses small goals to rebuild momentum.` },
                { text: "Increase monitoring of output to get performance back on track before month-end.", quality: "ok", feedback: `Month-end does need attention, but increased monitoring alone will feel like pressure at a vulnerable time and may deepen withdrawal. Clear ownership combined with support works better.` },
                { text: "Ask the two departing employees to finish early so the team can move on.", quality: "poor", feedback: `This may feel efficient but sends a harsh message to everyone remaining and risks losing knowledge needed for month-end. It should only happen by mutual agreement and with HR's input.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-restructure-plan",
              prompt: "If your team were restructured next month, what are the three or four things that must not fail, and who would own each?",
            },
            {
              type: "takeaways",
              items: [
                "Match your support to where each person is on the change curve.",
                "Protect a small number of critical business outcomes with clear owners.",
                "Treat those leaving with dignity; those staying are watching.",
                "Survivors need a credible future and visible investment; managers need support too.",
              ],
            },
          ],
        },
        {
          id: "understanding-resistance",
          title: "Understanding resistance",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Resistance is often treated as a problem to overcome. A more useful view is that **resistance is information**. People resist for reasons, and those reasons tell you something: about the change, how it is being implemented, or what people stand to lose. Some resistance even protects the organisation from a poorly designed change.

The mistake is to respond to the symptom (complaints, delays, workarounds) instead of the cause. Pushing harder on someone who resists because they lack the skills simply creates more anxiety. Explaining the strategy again to someone who resists because they will lose status does not touch the real issue.`,
            },
            {
              type: "table",
              caption: "Common causes of resistance and matching responses",
              headers: ["Underlying cause", "What it sounds like", "Response that addresses it"],
              rows: [
                ["Don't understand why", "'This makes no sense'", "Explain the business reason with evidence; invite questions"],
                ["Don't believe it will work", "'We tried this in 2019 and it failed'", "Acknowledge history; explain what is different; involve them in testing"],
                ["Fear of losing something", "'Where does this leave me?'", "Be honest about impact; address status, security or relationships directly"],
                ["Lack of skill or confidence", "'I'm not a tech person'", "Training, coaching, time to practise, a safe place to make mistakes"],
                ["Genuine flaw in the change", "'This will break the month-end process'", "Take it seriously; test the claim; adjust the design if it holds"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Your most vocal critic may be your best tester",
              md: `People who object loudly often care a great deal and know the detail. Inviting them to help find flaws, for example by testing a new process before rollout, channels their energy constructively and improves the change.`,
            },
            {
              type: "text",
              md: `To diagnose the cause, ask rather than assume. Useful questions include: "What worries you most about this?", "What would need to be true for this to work?" and "What would you change about how we're doing it?" Listen for whether the concern is about the **what** (the change itself), the **how** (the way it is being implemented) or the **me** (personal impact). Each points to a different response.

Also remember that resistance is not always loud. Quiet resistance, such as agreeing in meetings but not changing behaviour, slow-walking tasks or reverting to old habits when no one is watching, is common and harder to spot. Usage data, process metrics and informal conversations with frontline staff often reveal it before formal reports do.`,
            },
            {
              type: "scenario",
              title: "The workaround",
              situation: `At a national retailer's distribution centre, a new warehouse management system was introduced two months ago. Shift supervisor Tumi Sebola discovers that one experienced team is still tracking urgent orders on a whiteboard and a shared spreadsheet, alongside the new system. Their accuracy is high, but the system data is incomplete and head office reports are wrong.`,
              question: "What should Tumi do first?",
              options: [
                { text: "Remove the whiteboard and spreadsheet and insist the team uses only the system.", quality: "poor", feedback: `This tackles the symptom. If the workaround exists because the system genuinely cannot handle urgent orders well, removing it could hurt customer service.` },
                { text: "Ask the team what the whiteboard does that the system doesn't, then decide whether it reveals a training gap or a real system gap to escalate.", quality: "best", feedback: `Resistance is information. The answer tells Tumi whether to train, to fix the system configuration, or both. Either way, the team is more likely to let go of the workaround once their concern is addressed.` },
                { text: "Leave it alone, since their accuracy is high.", quality: "ok", feedback: `Respecting what works is sensible, but parallel systems leave head office with wrong data, which can drive poor decisions elsewhere. The issue needs resolving, not ignoring.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-resistance-cause",
              prompt: "Think of a time you resisted a change. Which of the five underlying causes applied? What would have helped you most?",
            },
            {
              type: "takeaways",
              items: [
                "Resistance is information about the change, its implementation or what people stand to lose.",
                "Diagnose the cause before responding: understanding, belief, loss, skill or a genuine flaw.",
                "Respond to the cause, not the symptom.",
                "Vocal critics can become valuable testers.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ac-m3-q1",
          prompt: "What is usually the first question people want answered when a change is announced?",
          options: [
            "What is the strategic rationale?",
            "Who made the decision?",
            "How does this compare to competitors?",
            "What does this mean for me?",
          ],
          correctIndex: 3,
          explanation: "Personal impact comes first. Until people know how they are affected, they struggle to absorb the strategic reasoning.",
        },
        {
          id: "ac-m3-q2",
          prompt: "A manager does not yet know whether roles will be affected. What is the best thing to say?",
          options: [
            "'I don't know yet; I'll update you by the 15th at the latest, and here is what I do know.'",
            "'Don't worry, I'm sure everyone will be fine.'",
            "'I can't comment on that.'",
            "Nothing until the decision is made.",
          ],
          correctIndex: 0,
          explanation: "Honesty about uncertainty, combined with a commitment to update by a specific date, builds trust. False reassurance and silence both feed rumour.",
        },
        {
          id: "ac-m3-q3",
          prompt: "A team member keeps saying 'We tried this in 2019 and it failed.' Which response best addresses the likely cause?",
          options: [
            "Explain the strategy again in more detail",
            "Acknowledge the history, explain what is different this time and involve them in testing",
            "Tell them to stay positive",
            "Escalate their behaviour to HR",
          ],
          correctIndex: 1,
          explanation: "The cause is disbelief that it will work, based on experience. Acknowledging it and inviting them to test the new approach addresses that cause directly.",
        },
        {
          id: "ac-m3-q4",
          prompt: "During a restructure, why does the treatment of departing employees matter so much?",
          options: [
            "It reduces legal risk only",
            "Departing staff often return later",
            "Those who stay watch closely and judge whether the organisation can be trusted",
            "It speeds up the restructure",
          ],
          correctIndex: 2,
          explanation: "Remaining employees read the treatment of leavers as a signal of how they themselves may be treated, which strongly affects trust and commitment.",
        },
      ],
    },
    // MODULE 4
    {
      id: "driving-change",
      title: "Driving Change",
      summary: "Adaptable professionals don't just respond to change; they lead it. This module applies Kotter's change steps to a real initiative and shows how to use small experiments to adapt plans as evidence arrives.",
      lessons: [
        {
          id: "kotter-in-practice",
          title: "Leading a change initiative: Kotter's steps in practice",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Most change initiatives that fail do so for human reasons, not technical ones: nobody felt the need, the sponsor lost interest, people did not understand what was being asked of them, or early momentum faded. Harvard professor John Kotter studied many organisational changes and described a sequence of steps that successful efforts tend to follow. You do not need to apply them rigidly, but they make an excellent checklist for any change you lead, from a company-wide transformation to a new process in your own team.`,
            },
            {
              type: "framework",
              title: "Kotter's eight steps, in plain terms",
              steps: [
                { name: "1. Create urgency", description: "Help people see why the status quo is not an option, using evidence: customer data, competitor moves, cost trends. Urgency is not panic; it is a shared sense that this matters now." },
                { name: "2. Build a guiding coalition", description: "Gather a small group with enough authority, credibility, expertise and relationships to lead the change. Include respected informal leaders, not only managers." },
                { name: "3. Form a clear vision", description: "Describe the future in a way people can picture and explain in under a minute. 'Orders confirmed same day, with no re-keying.'" },
                { name: "4. Communicate the vision", description: "Repeatedly, through every channel, and above all through behaviour. Leaders who say one thing and do another undo months of messages." },
                { name: "5. Remove obstacles", description: "Fix the systems, processes, incentives or people that block the change. If the bonus still rewards the old behaviour, the old behaviour will continue." },
                { name: "6. Generate short-term wins", description: "Plan visible early successes within weeks or months. They prove the change works and silence some critics." },
                { name: "7. Build on the change", description: "Use credibility from early wins to tackle bigger issues. Declaring victory too early is a common failure." },
                { name: "8. Anchor it in culture", description: "Embed the new way in recruitment, promotion, measures and routines so it survives leadership changes." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Applying the steps to a team-level change",
              md: `Sizwe Mthembu, operations manager at an online retailer, wanted to cut order-processing errors, which were costing about R350,000 a month in credits and re-deliveries. **Urgency:** he showed the team the cost and three angry customer emails. **Coalition:** two respected senior packers and a systems analyst. **Vision:** "Every order right first time." **Obstacles:** a confusing screen layout and a productivity target that rewarded speed over accuracy, both changed. **Short-term win:** errors halved on one shift within a month, celebrated publicly. **Anchoring:** accuracy added to the weekly dashboard and to induction training.`,
            },
            {
              type: "scenario",
              title: "The stalled initiative",
              situation: `Olivia Chen, a project manager at a professional services firm in Johannesburg, is leading a move to a new time-recording and billing approach designed to reduce unbilled hours, currently estimated at R4 million a year. The partners approved it six months ago with enthusiasm. Training was delivered, but adoption is patchy, and several senior partners still submit timesheets the old way. Junior staff are watching what the partners do.`,
              question: "Which of Kotter's steps most needs Olivia's attention now?",
              options: [
                { text: "Create urgency, by presenting the R4 million figure again.", quality: "ok", feedback: `Urgency may have faded and is worth refreshing, but the clearest signal here is that powerful people are not modelling the change, and that nothing makes them.` },
                { text: "Communicate the vision and remove obstacles: get a respected partner sponsor to model the new approach visibly and ask partners what is stopping them, including whether incentives still reward the old way.", quality: "best", feedback: `Junior staff take their cues from partner behaviour, so the vision is being undermined by example. Finding and removing the real obstacles, which may be practical or incentive-related, is the key lever.` },
                { text: "Anchor it in culture, by adding it to the performance review system immediately.", quality: "poor", feedback: `Anchoring comes later. Mandating it through reviews while partners themselves ignore it would look hypocritical and breed cynicism.` },
                { text: "Generate short-term wins by publishing adoption statistics.", quality: "ok", feedback: `Visibility can help, but publishing low adoption figures without addressing the partner example could embarrass people without changing behaviour.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-kotter-check",
              prompt: "Think of a change you are leading or involved in. Score each of Kotter's eight steps from 1 to 5. Which weakest step would make the biggest difference if strengthened?",
            },
            {
              type: "takeaways",
              items: [
                "Change usually fails for human reasons; Kotter's eight steps are a practical checklist.",
                "Urgency, a credible coalition and a clear, simple vision come first.",
                "Remove obstacles, especially incentives and leader behaviour that contradict the change.",
                "Plan short-term wins, then keep going and anchor the change in routines and measures.",
              ],
            },
          ],
        },
        {
          id: "experiments-and-pivots",
          title: "Experiments, pivots and adapting the plan",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Traditional change plans assume we know the destination and the route. In fast-moving markets, that is rarely true. Customer behaviour shifts, a competitor launches something unexpected, a new regulation lands, or the pilot results simply don't match the business case. Adaptable professionals treat plans as **best current hypotheses**, not commitments to be defended at all costs.

The practical tool is the **small experiment**: test an idea on a limited scale, with a clear question and measure, before committing large amounts of money or effort. Experiments reduce risk, generate evidence and make it easier to change course without anyone losing face.`,
            },
            {
              type: "framework",
              title: "Designing a useful experiment",
              steps: [
                { name: "Hypothesis", description: "State what you believe: 'If we offer a same-day collection option, at least 15% of online customers in Gauteng will choose it.'" },
                { name: "Smallest test", description: "Choose the cheapest, fastest way to test it: one region, one store, one month, one customer segment." },
                { name: "Measure and threshold", description: "Decide in advance what result would mean 'scale', 'adjust' or 'stop'. This prevents moving the goalposts later." },
                { name: "Review and decide", description: "At the agreed date, look honestly at the evidence and make the call: persevere, pivot or stop." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Watch for sunk-cost thinking",
              md: `"We've already spent R2 million, so we have to finish" is one of the most expensive sentences in business. Money already spent cannot be recovered whatever you decide. The only question is whether the **next** rand spent is worth it.`,
            },
            {
              type: "text",
              md: `Adapting a plan requires psychological safety: people must be able to say "this isn't working" without being blamed. Leaders build that by praising honest reporting, framing stopped experiments as learning, and separating the quality of a decision from the luck of its outcome.

It also requires a sense of proportion. Not every disappointing week is a reason to pivot. Agree review points in advance, and change course based on evidence at those points rather than on the most recent anecdote or the loudest voice.`,
            },
            {
              type: "scenario",
              title: "The pilot that half-worked",
              situation: `Fresh Basket, a fictional grocery chain, piloted a subscription box of weekly essentials in 12 stores in Gauteng. The business case assumed 8% of loyalty-card customers would sign up. After three months, sign-up is 3%, but those subscribers spend 40% more per month than average customers and almost none have cancelled. The project team has spent R3.5 million so far and the national rollout is planned for next quarter.`,
              question: "What is the most adaptive recommendation?",
              options: [
                { text: "Proceed with the national rollout as planned; the money has been spent and subscribers are valuable.", quality: "poor", feedback: `This is sunk-cost thinking combined with ignoring the main assumption that failed. Rolling out a model with less than half the expected uptake could lose money at scale.` },
                { text: "Stop the project; it has missed its key target.", quality: "ok", feedback: `Honest about the miss, but it throws away a valuable finding: a small group of highly loyal, high-spending customers. That finding may justify a different, smaller approach.` },
                { text: "Pause the national rollout, rework the business case around the actual sign-up rate and higher spend, and run a second test targeting the customer profile that subscribed.", quality: "best", feedback: `This treats the pilot as evidence. The original hypothesis failed, but a new one emerged. Re-running the numbers and testing a targeted version is a classic pivot: changing direction based on what was learned.` },
                { text: "Extend the current pilot for another six months to see whether sign-up improves.", quality: "poor", feedback: `Waiting without a new hypothesis or change of approach usually just delays the decision and adds cost. Extensions should test something specific.` },
              ],
            },
            {
              type: "reflection",
              key: "ac-experiment",
              prompt: "Pick one idea or change you would like to try at work. Write a hypothesis, the smallest test, the measure and the thresholds for scale, adjust or stop.",
            },
            {
              type: "takeaways",
              items: [
                "Treat plans as best current hypotheses, not commitments to defend.",
                "Use small experiments with a hypothesis, smallest test, agreed measure and decision thresholds.",
                "Avoid sunk-cost thinking: only the value of the next rand matters.",
                "Pivot based on evidence at agreed review points, in a culture where honest reporting is safe.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ac-m4-q1",
          prompt: "Senior leaders approved a change but continue to work the old way. Which of Kotter's steps is most clearly being undermined?",
          options: [
            "Generating short-term wins",
            "Building a guiding coalition",
            "Anchoring it in culture",
            "Communicating the vision, which happens above all through behaviour",
          ],
          correctIndex: 3,
          explanation: "People watch what leaders do more than what they say. Leaders who keep the old ways send a louder message than any communication plan.",
        },
        {
          id: "ac-m4-q2",
          prompt: "A project has spent R2 million and the latest evidence suggests it will not deliver its benefits. What is the correct way to think about the R2 million?",
          options: [
            "It is a reason to complete the project",
            "It cannot be recovered and should not drive the decision; only the value of future spending matters",
            "It should be recovered by cutting other budgets",
            "It proves the original decision was wrong",
          ],
          correctIndex: 1,
          explanation: "Sunk costs are gone whatever you choose. Good decisions compare future costs with future benefits. A past decision can be reasonable even if the outcome disappoints.",
        },
        {
          id: "ac-m4-q3",
          prompt: "Why should you set 'scale, adjust or stop' thresholds before running an experiment?",
          options: [
            "To prevent people moving the goalposts once results are in",
            "To make the experiment longer",
            "Because finance requires it",
            "To guarantee the experiment succeeds",
          ],
          correctIndex: 0,
          explanation: "Agreeing thresholds in advance protects against bias. Once people are invested, it is tempting to reinterpret disappointing results as success.",
        },
        {
          id: "ac-m4-q4",
          prompt: "Which is the best example of a short-term win in a change initiative?",
          options: [
            "Announcing the change at a staff conference",
            "Completing the project plan",
            "Halving order errors on one shift within a month and sharing the result",
            "Training all staff on the new system",
          ],
          correctIndex: 2,
          explanation: "A short-term win is a visible, real improvement in results that proves the change works. Activities like announcements and training are necessary but are not wins in themselves.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "ac-final-q1",
        prompt: "Two months into a merger, a normally productive team is withdrawn and output is down. Several people are anxious about their futures. What is the most appropriate manager response?",
        options: [
          "A motivational presentation on the merged company's vision",
          "Stricter performance targets to restore output",
          "Waiting for the team to recover on its own",
          "Regular individual check-ins, small short-term goals and clear information about what is decided",
        ],
        correctIndex: 3,
        explanation: "The team appears to be at the low point of the change curve. Individual support, achievable goals and clarity help people move through it; pressure or pep talks tend to deepen it.",
      },
      {
        id: "ac-final-q2",
        prompt: "You hear your business unit may be outsourced, but nothing is confirmed. Which action is most useful?",
        options: [
          "List what you know, don't know and assume, then focus on no-regret moves while seeking clarity on the unknowns that matter most",
          "Stop all improvement work until there is a decision",
          "Tell your team that outsourcing will not happen",
          "Start negotiating with potential outsourcing providers",
        ],
        correctIndex: 0,
        explanation: "Structuring ambiguity and acting on no-regret moves keeps you effective without spreading rumour or overcommitting.",
      },
      {
        id: "ac-final-q3",
        prompt: "A colleague says: 'I accept the new structure, but I still think it's the wrong call.' What does this illustrate?",
        options: [
          "Passive resistance",
          "A lack of commitment that needs managing",
          "Acceptance is not the same as agreement",
          "Being stuck in denial",
        ],
        correctIndex: 2,
        explanation: "Accepting a decision means choosing to stop fighting it and focus on making it work. People can do this while still disagreeing.",
      },
      {
        id: "ac-final-q4",
        prompt: "A team keeps a manual spreadsheet alongside a new system. Asking them why reveals the system cannot flag urgent orders. What is the best response?",
        options: [
          "Ban the spreadsheet",
          "Escalate the system gap to be fixed, and agree a temporary controlled process until it is",
          "Provide more system training",
          "Let them continue indefinitely",
        ],
        correctIndex: 1,
        explanation: "This resistance points to a genuine flaw. Fixing the system addresses the cause; a temporary agreed process protects customers and data in the meantime.",
      },
      {
        id: "ac-final-q5",
        prompt: "A pilot shows lower uptake than planned but much higher customer value. What should guide your recommendation?",
        options: [
          "The money already spent on the pilot",
          "The original business case target",
          "Rework the numbers based on the actual evidence and test a revised hypothesis",
          "The opinion of the project sponsor",
        ],
        correctIndex: 2,
        explanation: "Evidence from the pilot should reshape the plan. Sunk costs and the original target are not reasons on their own to persevere or stop.",
      },
      {
        id: "ac-final-q6",
        prompt: "Your manager asks you to lead a large integration project on top of your role. What is the best response?",
        options: [
          "Agree and work longer hours",
          "Agree, and propose specific items to delegate, pause or deprioritise during the project",
          "Decline because of workload",
          "Agree, then quietly let lower-priority work slip",
        ],
        correctIndex: 1,
        explanation: "Making capacity trade-offs explicit protects both performance and wellbeing. It also shows commercial maturity: every new commitment has a cost.",
      },
      {
        id: "ac-final-q7",
        prompt: "You must brief your team on a decision you argued against. What should you avoid?",
        options: [
          "Explaining the business reasoning",
          "Acknowledging that the change will be difficult",
          "Committing to track the impact",
          "Telling the team that the decision was forced on you by head office and you don't support it",
        ],
        correctIndex: 3,
        explanation: "Distancing yourself publicly invites resistance and undermines your credibility with both your team and leadership. Honest, constructive leadership of the decision is better.",
      },
      {
        id: "ac-final-q8",
        prompt: "An experienced specialist resists a new automated tool, fearing their expertise is devalued. What is the best way to channel this?",
        options: [
          "Invite them to test the tool against their own judgement on real cases and feed back improvements",
          "Reassure them that nothing will change in their role",
          "Exclude them from the rollout",
          "Make use of the tool a performance requirement immediately",
        ],
        correctIndex: 0,
        explanation: "This uses their expertise in the new context, addresses their fear of losing status, and improves the tool.",
      },
      {
        id: "ac-final-q9",
        prompt: "A change initiative had a strong launch and early wins, and leadership now wants to declare success and move on. What risk does Kotter's model highlight?",
        options: [
          "Too much urgency",
          "A weak guiding coalition",
          "Declaring victory too early, before the change is anchored in routines and measures",
          "A vision that is too simple",
        ],
        correctIndex: 2,
        explanation: "Early wins are fragile. Without building on them and embedding the change in systems, culture and measures, old habits tend to return.",
      },
      {
        id: "ac-final-q10",
        prompt: "Which change announcement is most likely to build trust?",
        options: [
          "'This is exciting news for everyone and a great opportunity.'",
          "'Details will follow in due course.'",
          "'Please refer to the attached strategy document.'",
          "'Demand has fallen by a third, so the two teams will combine from March. Some roles will change; we'll confirm by 15 February. Here is what stays the same and how to raise questions.'",
        ],
        correctIndex: 3,
        explanation: "It answers the five questions: what, why, what it means for me, what stays the same and what happens next. It is honest about what is still undecided.",
      },
      {
        id: "ac-final-q11",
        prompt: "Which of these is a sign of burnout rather than ordinary pressure?",
        options: [
          "Persistent exhaustion and cynicism about work you used to care about",
          "Feeling busy during month-end",
          "Being nervous before a big presentation",
          "Wanting a holiday after a project",
        ],
        correctIndex: 0,
        explanation: "Ongoing exhaustion, cynicism and a sense of ineffectiveness are classic burnout signs that deserve attention. The others are normal responses to temporary pressure.",
      },
      {
        id: "ac-final-q12",
        prompt: "A colleague insists on extending a failing pilot 'to give it more time'. What question best tests the proposal?",
        options: [
          "How much have we already spent?",
          "What specific new hypothesis would the extension test, and what result would make us stop?",
          "Who approved the original pilot?",
          "Can we extend it by a year instead?",
        ],
        correctIndex: 1,
        explanation: "Extensions are worthwhile when they test something specific with an agreed stop point. Otherwise they simply postpone a hard decision while adding cost.",
      },
    ],
  },
};

export default course;
