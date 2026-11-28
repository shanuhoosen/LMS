import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "stakeholder-management",
  description: `Projects rarely fail because the plan was wrong. They fail because a senior sponsor lost interest, a department head quietly withheld resources, or a regulator, union or key client was brought in too late. The work was sound; the people side was not. Stakeholder management is the skill of seeing those people early, understanding what each of them needs, and keeping them with you from kick-off to delivery.

**Stakeholder Management** is an intermediate course for professionals who already deliver work through others and want to do it with less friction and fewer surprises. You will map your stakeholders by power and interest, build a profile of what each one actually cares about (their pressures, targets and fears, not just their job title), read the informal politics of your organisation, and design an engagement plan that gives each person the right information at the right time.

The course is built around realistic South African and international cases: a bank's system migration, a mining community consultation, a retail rollout with a sceptical regional manager. You will practise what to say when a sponsor changes the scope, when you need to deliver bad news upwards, and when two powerful stakeholders want opposite things. You will finish with a living stakeholder map and engagement plan for your own work.`,
  outcomes: [
    "Identify the full set of stakeholders for a project or decision, including the less obvious ones",
    "Map stakeholders by power and interest and choose an engagement approach for each",
    "Build stakeholder profiles that capture each person's interests, pressures and likely concerns",
    "Read informal influence and organisational politics without becoming political yourself",
    "Diagnose the sources of resistance and respond to each appropriately",
    "Design an engagement and communication plan, including clear decision roles",
    "Manage expectations, deliver bad news early and maintain trust over the life of a project",
  ],
  audience: [
    "Project and programme managers who need buy-in from people they don't manage",
    "Team leads and managers driving change across departments",
    "Specialists (finance, HR, IT, legal) whose work depends on senior decision-makers",
    "Professionals stepping into roles with more senior or external exposure",
  ],
  modules: [
    // ───────────────────────────── MODULE 1
    {
      id: "stakeholder-landscape",
      title: "Seeing the stakeholder landscape",
      summary: "Who your stakeholders are, why neglecting them is so costly, and how to map them systematically by power and interest so you can focus your time where it matters.",
      lessons: [
        {
          id: "why-stakeholders-matter",
          title: "Why stakeholders make or break delivery",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A **stakeholder** is anyone who can affect your work, or who will be affected by it. That includes the obvious people (your sponsor, your manager, your client) and many less obvious ones: the payroll team that must process a new allowance, the union representative who hears about a restructure second-hand, the compliance officer who can stop a launch the week before go-live.

Stakeholder management is the deliberate practice of **identifying these people, understanding what they need and engaging them in a way that keeps your work on track**. It is not about pleasing everyone. It is about avoiding the predictable surprises that derail projects, and about winning the support that makes delivery faster.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "The R12 million surprise",
              md: `A retail group in Gauteng spent nine months building a new stock-management system. The project team worked closely with head-office buyers and IT. Two weeks before rollout, store managers saw the system for the first time and pointed out that it required stocktakes during trading hours, which would mean closing tills or paying overtime across 140 stores.

Redesign cost three months and around R12 million in delays and rework. Nothing about the technology was wrong. The store managers, a group with modest formal power but enormous influence over whether the system would actually be used, had simply been left off the map.`,
            },
            {
              type: "text",
              md: `### The business case for doing this well

Good stakeholder management shows up directly in business results:

- **Speed.** Decisions are made faster when the people who must approve them already understand and support the proposal.
- **Cost.** Rework is cheaper when concerns are raised at the design stage rather than after launch.
- **Adoption.** A system, process or policy only delivers value if people use it. Involvement drives adoption.
- **Reputation.** Delivering without nasty surprises builds the credibility you will need for your next, bigger piece of work.

### Common reasons people neglect stakeholders

- **"I'm too busy delivering."** Stakeholder work feels like a distraction from the real job, until it becomes the real job.
- **"They'll be fine once they see it."** People rarely support what they had no hand in shaping.
- **"That's politics, and I don't do politics."** Understanding what people care about is not manipulative. Ignoring it is just naive.`,
            },
            {
              type: "framework",
              title: "Identifying stakeholders: the five questions",
              intro: "Run through these questions at the start of any significant piece of work. Aim for a long list before you prioritise.",
              steps: [
                { name: "Who decides?", description: "Sponsors, budget holders, approval committees, boards, regulators." },
                { name: "Who delivers?", description: "Teams and individuals whose time, skills or systems you need." },
                { name: "Who is affected?", description: "Users, customers, staff whose roles change, communities, suppliers." },
                { name: "Who can block?", description: "Legal, compliance, risk, unions, procurement, IT security, influential sceptics." },
                { name: "Who influences the above?", description: "Trusted advisers, informal leaders, long-serving experts whose opinion others follow." },
              ],
            },
            {
              type: "scenario",
              title: "The overlooked group",
              situation: `You are leading a project to introduce a new expense-claims app at Masakhane Insurance, a firm with 2 000 staff. Your steering committee includes the CFO, the head of IT and the head of HR. Two weeks into the project, a colleague mentions that the regional office administrators currently capture most claims manually on behalf of field staff, and that some of them are worried about their jobs.`,
              question: "What is the best next step?",
              options: [
                {
                  text: "Add the regional administrators to your stakeholder map, meet a few of them to understand their concerns, and raise the job-impact question with HR and the sponsor.",
                  quality: "best",
                  feedback: "The administrators are directly affected, hold practical knowledge of how claims really work, and could slow adoption if they feel threatened. Engaging them early, and making sure HR and the sponsor address the job-impact question openly, reduces risk and may improve the design.",
                },
                {
                  text: "Ask HR to send an email reassuring administrators that no jobs will be lost.",
                  quality: "poor",
                  feedback: "You don't yet know whether roles will change, so a blanket reassurance could prove false and destroy trust. It also treats the administrators as a communication problem rather than a source of insight.",
                },
                {
                  text: "Keep the project focused on the steering committee for now; you'll involve end users during testing.",
                  quality: "ok",
                  feedback: "Involving users at testing is better than not at all, but by then the design is largely fixed and their concerns (and job fears) will have had weeks to grow. Earlier involvement is cheaper and builds more support.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Stakeholders are anyone who can affect your work or is affected by it.",
                "Neglecting stakeholders costs time, money and adoption, even when the technical work is sound.",
                "Use five questions to identify stakeholders: who decides, delivers, is affected, can block and influences.",
                "Start with a long list; prioritise afterwards.",
              ],
            },
          ],
        },
        {
          id: "mapping-power-and-interest",
          title: "Mapping power and interest",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Once you have a long list, you need to decide where to invest your limited time. The most widely used tool is the **power–interest grid**. It places each stakeholder on two dimensions:

- **Power:** how much they can affect your work, through formal authority, control of resources, expertise or informal influence.
- **Interest:** how much they care about, or are affected by, your work.

The grid creates four broad groups, each suggesting a different engagement strategy.`,
            },
            {
              type: "table",
              caption: "The power–interest grid",
              headers: ["Quadrant", "Who is typically here", "Engagement approach"],
              rows: [
                ["High power, high interest: **Manage closely**", "Sponsor, key client, budget holder", "Involve in key decisions, consult regularly, no surprises"],
                ["High power, low interest: **Keep satisfied**", "Executives in other areas, regulators, group finance", "Brief concisely, meet their requirements, escalate only what matters to them"],
                ["Low power, high interest: **Keep informed**", "End users, affected staff, community groups", "Communicate regularly, gather feedback, make them feel heard"],
                ["Low power, low interest: **Monitor**", "Peripheral teams, distant departments", "Light-touch updates; watch for changes in power or interest"],
              ],
            },
            {
              type: "text",
              md: `### Using the grid well

The grid is simple, which is both its strength and its weakness. A few habits make it far more useful:

1. **Map individuals, not departments.** "Finance" is not a stakeholder; the CFO, the financial controller and the procurement manager are, and they may sit in different quadrants.
2. **Count informal power.** A long-serving engineer whom everyone consults may have more practical power over adoption than a newly appointed manager.
3. **Add a third dimension: attitude.** Mark each person as a supporter, neutral or sceptic. A high-power sceptic needs a very different plan from a high-power champion.
4. **Expect movement.** A regulator with low interest today can move to high interest overnight after an incident. Revisit your map at every major milestone.
5. **Keep it private.** A grid that labels a senior colleague "low power" or "blocker" can cause real offence if it is forwarded. Store it sensibly and use neutral language.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Move people deliberately",
              md: "The grid is not only for describing stakeholders; it helps you decide where you want them to be. You may want to **raise the interest** of a powerful executive whose sponsorship you need (by connecting your work to their goals), or **build the influence** of a supportive user group by giving them a formal role in testing. Mapping where people are, and where you need them, turns the grid into a plan.",
            },
            {
              type: "scenario",
              title: "Where does the regulator sit?",
              situation: `You are a product manager at a fintech start-up in Cape Town launching a new micro-lending feature. The financial regulator has not been in contact and seems unaware of your plans. Your CEO says, "Let's not poke the bear. We'll launch and deal with any questions afterwards."`,
              question: "How should you treat the regulator in your stakeholder plan?",
              options: [
                {
                  text: "Low interest, low power: monitor only, as the CEO suggests.",
                  quality: "poor",
                  feedback: "The regulator's current interest is low, but its power over a lending product is very high, and its interest will rise sharply if something goes wrong. Treating it as peripheral risks fines, forced withdrawal of the product and lasting reputational damage.",
                },
                {
                  text: "High power, currently low interest: keep satisfied. Confirm compliance requirements early, consider a proactive engagement through your compliance lead, and document how the product meets the rules.",
                  quality: "best",
                  feedback: "This recognises the regulator's power while respecting that it doesn't need to be involved in every detail. Proactive, well-documented compliance protects the launch and the business. It is also a good way to address the CEO's concern with evidence rather than avoidance.",
                },
                {
                  text: "High power, high interest: manage closely with regular meetings.",
                  quality: "ok",
                  feedback: "This takes the regulator's power seriously, but frequent meetings may be disproportionate and could draw unnecessary scrutiny. \"Keep satisfied\" is a better fit while interest is low, with a plan to step up if it rises.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sm-grid",
              prompt: "Pick a current project or decision. Place five to eight stakeholders on a power–interest grid and mark each as supporter, neutral or sceptic. Who is in the wrong place for what you need?",
            },
            {
              type: "takeaways",
              items: [
                "The power–interest grid helps you decide where to invest engagement effort.",
                "Map individuals, include informal power and add attitude (supporter, neutral, sceptic).",
                "Revisit the map at milestones; power and interest change.",
                "Use the grid to plan where you need people to be, not just where they are.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "sm-m1-q1",
          prompt: "Which group is most often overlooked in stakeholder identification, with costly consequences?",
          options: [
            "The project sponsor",
            "The budget holder",
            "People who must use or operate the result day to day",
            "The project team",
          ],
          correctIndex: 2,
          explanation: "End users and operational staff often have modest formal power but decisive influence on adoption. They also hold practical knowledge that can prevent expensive redesigns, as the stock-management example showed.",
        },
        {
          id: "sm-m1-q2",
          prompt: "A group executive has significant authority over your budget but shows little interest in your project. Which approach fits best?",
          options: [
            "Keep satisfied: brief concisely and meet their requirements.",
            "Manage closely: weekly meetings and involvement in all decisions.",
            "Keep informed: regular detailed updates.",
            "Monitor: no active engagement needed.",
          ],
          correctIndex: 0,
          explanation: "High power, low interest stakeholders should be kept satisfied. Overloading them with detail can irritate them, while ignoring them risks a sudden intervention when something catches their attention.",
        },
        {
          id: "sm-m1-q3",
          prompt: "Why should you map individuals rather than departments?",
          options: [
            "Because departments don't have opinions.",
            "Because individuals in the same department can have very different power, interest and attitudes.",
            "Because it makes the grid look more detailed.",
            "Because it is required by most project methodologies.",
          ],
          correctIndex: 1,
          explanation: "The CFO and a financial controller may sit in different quadrants and hold different views. Mapping at department level hides those differences, and with them the specific people you need to engage.",
        },
        {
          id: "sm-m1-q4",
          prompt: "Which is the best example of informal power?",
          options: [
            "A manager who signs off budgets up to R500 000",
            "A board committee that approves major investments",
            "A regulator that issues licences",
            "A long-serving technician whose opinion of new tools is followed by the whole shop floor",
          ],
          correctIndex: 3,
          explanation: "Informal power comes from expertise, relationships and credibility rather than position. The technician has no formal authority over your project, but can strongly influence whether others adopt it.",
        },
      ],
    },
    // ───────────────────────────── MODULE 2
    {
      id: "understanding-stakeholders",
      title: "Understanding what each person cares about",
      summary: "Go beneath job titles to understand each stakeholder's interests, pressures and fears; read informal influence and politics; and diagnose why people resist so you can respond to the real cause.",
      lessons: [
        {
          id: "stakeholder-profiles",
          title: "Building stakeholder profiles",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A grid tells you *who* matters. A profile tells you *what* matters to them. Without it, you end up sending the same update to everyone and wondering why some people stay unconvinced.

The core insight is simple: **people support work that helps them achieve their goals and reduces their risks.** Everyone you deal with is managing their own pressures: targets, budgets, a demanding boss, a reorganisation, a reputation they want to protect. If you can connect your work to those pressures, you gain an ally. If your work makes their life harder and you haven't noticed, you gain a sceptic.`,
            },
            {
              type: "framework",
              title: "The stakeholder profile",
              intro: "For each key stakeholder, try to answer these questions. Leave gaps where you don't know and treat them as questions to ask.",
              steps: [
                { name: "Goals and measures", description: "What are they measured on? What does success look like for them this year? Look at their KPIs, scorecard or public statements." },
                { name: "Pressures and constraints", description: "What is keeping them up at night? Budget cuts, a new boss, a regulatory deadline, staff shortages?" },
                { name: "Impact of your work", description: "How does your project help or hurt them? What will they gain, lose or have to do differently?" },
                { name: "Concerns and fears", description: "What could go wrong from their point of view? Loss of control, extra workload, blame, looking bad in front of peers?" },
                { name: "Preferences", description: "How do they like to receive information: data or stories, detail or headlines, email or face to face? How do they make decisions?" },
                { name: "Relationships", description: "Who do they trust and listen to? Who do they compete with? Who influences them?" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "A profile in practice",
              md: `**Stakeholder:** Mpho Sithole, Regional Operations Manager, Northern Region
**Project:** New centralised scheduling system

- **Goals:** On-time service delivery above 95%; overtime costs down 10% this year.
- **Pressures:** Two experienced schedulers retiring; region behind target for two quarters.
- **Impact:** Central scheduling could reduce his control over local priorities; could also cut overtime.
- **Concerns:** Losing flexibility for urgent jobs; head office not understanding local conditions.
- **Preferences:** Wants numbers, dislikes long meetings, trusts his senior supervisor, Rina.
- **Approach:** Lead with the overtime savings; offer a regional override for urgent jobs; involve Rina in design.`,
            },
            {
              type: "text",
              md: `### How to find out what you don't know

You will rarely have complete profiles at the start. Fill the gaps by:

- **Asking directly.** "What would make this project a success from your point of view?" and "What worries you about it?" are among the most useful questions you can ask a stakeholder.
- **Reading what they read.** Their division's strategy, their scorecard, recent board papers, minutes of meetings they chair.
- **Talking to people who know them.** Their team members, their peers, their EA. Ask about their priorities and preferences, not gossip.
- **Watching how they behave.** What do they ask about in meetings? What do they push back on? What gets them animated?`,
            },
            {
              type: "scenario",
              title: "The lukewarm sponsor",
              situation: `You are leading a customer-data project at Indlovu Bank. Your sponsor, Divisional Executive Charlotte Naidoo, approved it six months ago but has missed the last two steering committee meetings. You've heard that her division has just been given an aggressive new target to cut customer complaints by 30%.`,
              question: "What is your best move?",
              options: [
                {
                  text: "Email Charlotte a detailed progress report so she is fully up to date.",
                  quality: "poor",
                  feedback: "More detail won't re-engage a busy executive whose priorities have shifted. It asks her to do the work of seeing why your project matters to her new target.",
                },
                {
                  text: "Ask for 20 minutes with Charlotte and show how the project's data will help identify and reduce the main sources of complaints, then ask what she most needs from it.",
                  quality: "best",
                  feedback: "This connects your work directly to her new pressure and invites her to shape it. A sponsor who sees the project as a tool for her own target is far more likely to show up and clear obstacles.",
                },
                {
                  text: "Ask her deputy to chair the steering committee in her place.",
                  quality: "ok",
                  feedback: "A delegate may keep meetings running, but you'll lose the authority and visibility that only the sponsor can provide. Use a delegate only once you've tried to reconnect the sponsor to the work.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "People support work that helps them reach their goals and reduces their risks.",
                "Profile each key stakeholder: goals, pressures, impact, concerns, preferences and relationships.",
                "Fill gaps by asking directly, reading their documents and observing behaviour.",
                "Connect your work explicitly to each stakeholder's own priorities.",
              ],
            },
          ],
        },
        {
          id: "reading-the-politics",
          title: "Reading informal influence and politics",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Every organisation has two structures. The **formal** structure is the organogram: who reports to whom and who signs what. The **informal** structure is how things actually get done: who people go to for advice, whose opinion carries weight, which alliances and rivalries shape decisions.

Organisational politics is simply the informal structure in action: people pursuing their interests through influence, relationships and negotiation. It is not inherently bad. Ignoring it, however, is a reliable way to be surprised.`,
            },
            {
              type: "table",
              caption: "Signals of informal influence",
              headers: ["Signal", "What it may tell you"],
              rows: [
                ["People wait for one person's view before speaking in meetings", "That person is an informal opinion-leader"],
                ["A decision is always \"taken offline\"", "The real decision-making happens in a smaller group or one-to-one"],
                ["Certain people are copied on everything", "They are trusted advisers or gatekeepers to a senior figure"],
                ["Two executives rarely agree in public", "A rivalry that may affect support for your work if it is seen as one side's project"],
                ["A project is called \"so-and-so's baby\"", "Strong personal ownership; changes may be taken personally"],
              ],
            },
            {
              type: "text",
              md: `### Navigating politics with integrity

Being politically aware is different from being political in the negative sense. A useful test is whether your actions would be comfortable if everyone could see them. Practical principles:

1. **Seek to understand before acting.** Ask trusted colleagues how decisions really get made: "Who should I speak to before I take this to the exco?"
2. **Pre-wire important decisions.** Before a key meeting, brief the people whose support you need one-to-one. Nobody likes being surprised in public, and pre-wiring lets you hear objections privately and adjust.
3. **Build coalitions around shared interests.** Find stakeholders whose goals align with your work and help them see the connection.
4. **Avoid being captured by one faction.** If two executives are rivals, make sure your project is seen as serving the organisation, not one of them. Brief both.
5. **Never trade in gossip.** You need information about priorities and processes, not personal rumours. Being known as discreet is a powerful asset.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Pre-wiring in different cultures",
              md: "In many organisations, including many in South Africa, Japan and parts of West Africa, important decisions are effectively agreed before the formal meeting, which then serves to confirm and legitimise them. If you bring a new proposal to a committee cold, the polite response may be to defer it. Ask, \"Who should I talk to before this goes to the committee?\"",
            },
            {
              type: "scenario",
              title: "Caught between two executives",
              situation: `You are implementing a shared-services finance model at Horizon Group. The CFO, Tomás Silva, is the sponsor and a strong champion. The COO, Busisiwe Mahlangu, controls the operating divisions that must adopt the new model. You hear that she and Tomás clashed over the restructure last year, and that she sees this as "Tomás's empire-building".`,
              question: "What is the best approach?",
              options: [
                {
                  text: "Rely on Tomás's authority; he is the sponsor and can direct the divisions through the exco.",
                  quality: "poor",
                  feedback: "Forcing adoption over the COO's objections reinforces the perception that this is Tomás's project, and risks passive resistance in the divisions she controls. Formal authority rarely overcomes active opposition from a peer executive.",
                },
                {
                  text: "Meet Busisiwe separately, ask what she needs from finance support for her divisions, and shape parts of the design around her priorities, while keeping Tomás informed.",
                  quality: "best",
                  feedback: "This treats the COO as a key stakeholder in her own right, gives her influence over the design and helps position the project as serving the operating divisions. Keeping Tomás informed avoids any sense of going behind his back.",
                },
                {
                  text: "Ask Tomás to resolve his differences with Busisiwe before you continue.",
                  quality: "ok",
                  feedback: "Raising the tension with your sponsor is reasonable, but making the project wait on two executives' relationship may stall it indefinitely. You can do more yourself by engaging the COO directly and respectfully.",
                },
                {
                  text: "Avoid Busisiwe and focus on winning over her divisional heads directly.",
                  quality: "poor",
                  feedback: "Going around a senior stakeholder to her team is likely to be seen as undermining her, and will harden her opposition when she finds out. It also puts her team in an awkward position.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Every organisation has a formal and an informal structure; you need to understand both.",
                "Watch for signals of informal influence: opinion-leaders, gatekeepers, rivalries.",
                "Pre-wire important decisions with key stakeholders one-to-one.",
                "Stay politically aware without becoming political: no gossip, no factions.",
              ],
            },
          ],
        },
        {
          id: "diagnosing-resistance",
          title: "Diagnosing resistance",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `When a stakeholder resists, the instinct is to push harder: more evidence, more escalation, more meetings. That works only if you have correctly diagnosed *why* they are resisting. Different causes need different responses.

A practical way to diagnose resistance is to ask whether the person **doesn't understand**, **doesn't agree** or **doesn't trust**. Each has a distinct remedy.`,
            },
            {
              type: "framework",
              title: "Three levels of resistance",
              steps: [
                { name: "\"I don't get it\" (understanding)", description: "They lack information or haven't understood the case. Response: explain clearly, tailored to their perspective, with examples and data. Check understanding by asking them to describe the impact in their own words." },
                { name: "\"I don't like it\" (interests)", description: "They understand, but the change hurts their interests: workload, status, budget, control. Response: acknowledge the cost honestly, explore ways to reduce it, negotiate trade-offs, or involve them in finding solutions." },
                { name: "\"I don't like you\" (trust)", description: "They doubt you, your team or the sponsor, often because of past experience. Response: build credibility through small promises kept, involve people they trust, and be transparent about risks and mistakes." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "The most common mistake",
              md: "Treating level-two or level-three resistance as level one. If a department head is worried about losing two posts, a better PowerPoint won't help. If a team was burnt by the last \"transformation\", more data from the same project office will be viewed with suspicion. Diagnose before you respond.",
            },
            {
              type: "text",
              md: `### Listen for the real objection

People often express resistance indirectly. "The timing isn't right" may mean "I'm worried we'll miss our year-end targets". "We need more analysis" may mean "I'm not convinced, but I don't want to say no to the CEO's project". Useful questions:

- "If we could solve the timing issue, would you be comfortable going ahead?"
- "What would you need to see to feel confident about this?"
- "What's the biggest risk from your side?"

The first question is especially useful: if the answer is "no", you've learned that the stated objection isn't the real one.

### Resistance as information

Not all resistance is wrong. Sceptics often see risks the project team has missed. Treat a well-informed sceptic as a free quality-assurance review. Sometimes the right response to resistance is to change your plan.`,
            },
            {
              type: "scenario",
              title: "\"We need more analysis\"",
              situation: `You are proposing to consolidate three regional call centres into one in Durban. The Gauteng centre manager, Kagiso Molefe, has asked for a further three months of analysis at every meeting. The business case is solid and has been reviewed by finance. Kagiso has 14 years at the company and his team is fiercely loyal to him.`,
              question: "What should you do?",
              options: [
                {
                  text: "Agree to the extra analysis to keep him on side.",
                  quality: "poor",
                  feedback: "More analysis is unlikely to change his view if the real concern isn't analytical, and the three-month delay has real costs. You'd be treating an interest or trust concern as a lack of understanding.",
                },
                {
                  text: "Ask Kagiso privately: \"If the analysis confirmed the case, would you be comfortable going ahead? What concerns you most?\"",
                  quality: "best",
                  feedback: "This tests whether the stated objection is the real one and invites him to share the underlying concern, which is probably his team's future and his own role. Once you know that, you can address it directly with HR and the sponsor.",
                },
                {
                  text: "Escalate to the sponsor, explaining that Kagiso is delaying the project.",
                  quality: "ok",
                  feedback: "The sponsor may need to know, but escalating before you've tried to understand Kagiso's concern risks hardening his resistance, and that of his loyal team, during the transition.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sm-resistance",
              prompt: "Think of someone currently resisting work you're involved in. Is their resistance mainly about understanding, interests or trust? What evidence do you have, and what response would fit?",
            },
            {
              type: "takeaways",
              items: [
                "Diagnose resistance before responding: understanding, interests or trust.",
                "More data only helps with understanding; interests need negotiation and trust needs time.",
                "Test stated objections with \"If we solved X, would you be comfortable?\"",
                "Treat informed sceptics as a source of risk insight.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "sm-m2-q1",
          prompt: "A department head understands your proposal but opposes it because it will move two posts out of her team. What level of resistance is this?",
          options: [
            "Understanding: she needs more information.",
            "Trust: she doubts the project team.",
            "Process: she wasn't consulted.",
            "Interests: the change hurts her team's position.",
          ],
          correctIndex: 3,
          explanation: "She understands the proposal; the issue is its effect on her interests. Better explanations won't help. Acknowledging the cost and exploring ways to reduce or offset it will.",
        },
        {
          id: "sm-m2-q2",
          prompt: "Which is the most useful first question to build a profile of a new senior stakeholder?",
          options: [
            "\"What would make this project a success from your point of view?\"",
            "\"Are you happy with the project plan?\"",
            "\"Can I count on your support?\"",
            "\"Did you read the business case?\"",
          ],
          correctIndex: 0,
          explanation: "An open question about their definition of success reveals their goals and priorities. The others are closed questions that invite a polite yes and reveal little.",
        },
        {
          id: "sm-m2-q3",
          prompt: "Why is pre-wiring important decisions often effective?",
          options: [
            "It allows you to avoid formal meetings entirely.",
            "It lets you hear objections privately, adjust your proposal and avoid surprising people in public.",
            "It ensures that only your supporters attend the meeting.",
            "It is a way to bypass people who disagree with you.",
          ],
          correctIndex: 1,
          explanation: "One-to-one briefings let stakeholders raise concerns without losing face and let you refine the proposal. In many organisations, decisions are effectively shaped before the formal meeting.",
        },
        {
          id: "sm-m2-q4",
          prompt: "A stakeholder keeps saying \"the timing isn't right\". Which question best tests whether this is the real objection?",
          options: [
            "\"When would the timing be right?\"",
            "\"Who else thinks the timing is wrong?\"",
            "\"If we could solve the timing issue, would you be comfortable going ahead?\"",
            "\"Why do you always raise timing?\"",
          ],
          correctIndex: 2,
          explanation: "If they say no, you know timing is a cover for another concern, and you can explore what that is. The other questions accept the stated objection at face value or sound confrontational.",
        },
      ],
    },
    // ───────────────────────────── MODULE 3
    {
      id: "engaging-stakeholders",
      title: "Engaging and communicating",
      summary: "Turn your map and profiles into a practical engagement plan, clarify decision roles so nobody is surprised, and handle the hard conversations: pushing back on senior people and saying no without damaging the relationship.",
      lessons: [
        {
          id: "engagement-plan",
          title: "Designing an engagement plan",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `An engagement plan answers a simple question for each key stakeholder: **what do they need from us, in what form, how often, and from whom?** Without a plan, engagement becomes reactive: you communicate when something goes wrong or when you need a decision, which is exactly when trust matters most and is hardest to build.`,
            },
            {
              type: "table",
              caption: "Extract from an engagement plan: branch network redesign at Coastal Mutual",
              headers: ["Stakeholder", "What they need", "Channel and frequency", "Owner"],
              rows: [
                ["CEO (sponsor)", "Progress against benefits; decisions needed; top three risks", "30-minute one-to-one, fortnightly; one-page dashboard", "Programme director"],
                ["Regional managers", "Impact on their branches; timeline; how staff will be supported", "Monthly workshop; weekly email summary", "Change lead"],
                ["Branch staff", "What's changing for them, when, and why; where to ask questions", "Team briefings by their own manager; FAQ page; Q&A sessions", "Regional managers, supported by change lead"],
                ["Union representatives", "Consultation on role changes as required by labour law and agreements", "Formal consultation meetings per agreed schedule; minutes", "HR business partner"],
                ["Group risk", "Assurance that controls remain effective", "Quarterly review; sign-off at design gate", "Project risk officer"],
              ],
            },
            {
              type: "text",
              md: `### Principles for effective engagement

- **Tailor the message.** The CEO wants benefits and decisions; staff want to know what changes for them. Same project, different stories.
- **Use the right messenger.** People generally prefer to hear about changes to their work from their own manager. Equip line managers to brief their teams rather than relying on head-office emails.
- **Make it two-way.** Engagement is not just broadcasting. Build in ways to hear concerns, such as Q&A sessions, pulse surveys and a named contact.
- **Be consistent.** Agree core messages so that different people don't give different answers. Contradictions breed rumours.
- **Close the loop.** When stakeholders give feedback, tell them what you did with it, even if the answer is "we considered it and here's why we went another way".`,
            },
            {
              type: "framework",
              title: "Clarifying decision roles with RACI",
              intro: "Many stakeholder conflicts come from confusion about who decides what. A RACI chart assigns four roles for each key decision or deliverable.",
              steps: [
                { name: "Responsible", description: "The person or people who do the work. There can be several." },
                { name: "Accountable", description: "The single person who owns the outcome and makes the final call. There should be only one per decision." },
                { name: "Consulted", description: "People whose input is sought before the decision. Two-way communication." },
                { name: "Informed", description: "People told about the decision after it is made. One-way communication." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "RACI conversations matter more than RACI charts",
              md: "The value of RACI is in the conversation it forces: \"Who has the final say on the go-live date?\" Agreeing this upfront, with the people concerned, prevents painful arguments later. Watch especially for decisions with no 'A', or with two people who each believe they are the 'A'.",
            },
            {
              type: "scenario",
              title: "Two people think they decide",
              situation: `You are leading a website relaunch for Jacaranda Hotels. The marketing director, Simone Fourie, and the head of digital, Ayanda Zulu, both behave as if they have final approval on the design. Each has given your agency contradictory feedback this week, and the agency is asking which version to follow.`,
              question: "What should you do?",
              options: [
                {
                  text: "Tell the agency to follow Simone's feedback because she is more senior.",
                  quality: "ok",
                  feedback: "Seniority may well be the deciding factor, but resolving it quietly through the agency leaves Ayanda feeling overruled without being told, and the same conflict will recur on the next decision.",
                },
                {
                  text: "Bring Simone and Ayanda together to agree who is accountable for which design decisions and how the other will be consulted, then confirm it in writing.",
                  quality: "best",
                  feedback: "This addresses the root cause: unclear decision roles. A short conversation using RACI language clarifies who decides, who is consulted and how disagreements are resolved, saving time and rework on every future decision.",
                },
                {
                  text: "Ask the agency to merge the two sets of feedback into a compromise design.",
                  quality: "poor",
                  feedback: "Merging contradictory feedback usually produces a design neither stakeholder likes, wastes agency time and leaves the underlying confusion unresolved.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "An engagement plan sets out what each stakeholder needs, how often, through which channel and from whom.",
                "Tailor messages, use the right messenger, make engagement two-way and close the loop.",
                "Use RACI to clarify who is responsible, accountable, consulted and informed for key decisions.",
                "Every decision needs exactly one accountable person.",
              ],
            },
          ],
        },
        {
          id: "pushing-back",
          title: "Pushing back and saying no",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Sooner or later a powerful stakeholder will ask for something that would harm the project, the business or your team: extra scope with no extra time, a deadline that cannot be met, a shortcut on a control. Saying yes keeps the peace today and creates a much bigger problem later. Saying no badly damages a relationship you depend on.

The skill is to **say no to the request while saying yes to the person's underlying goal**.`,
            },
            {
              type: "framework",
              title: "The constructive pushback",
              steps: [
                { name: "Acknowledge the goal", description: "Show that you understand why they're asking: \"I understand the board wants to see the new feature before the strategy session.\"" },
                { name: "State the impact clearly", description: "Be specific and factual about the consequences: \"Adding it now would push go-live back by five weeks and add about R650 000 in cost.\"" },
                { name: "Offer options", description: "Give them choices rather than a flat refusal: \"We could demo a prototype at the session, or include it in phase two in March, or drop the reporting module to make room.\"" },
                { name: "Ask them to decide", description: "If the decision is theirs, make it explicit: \"Which of these works best for you?\" Then confirm the trade-off in writing." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Script: pushing back on a senior sponsor",
              md: `**Sponsor:** "I need this live by the end of the month. The exco has been promised."

**You:** "I understand. Exco visibility matters, and I want to help you deliver on that. I need to be straight with you about where we are: going live at month-end means skipping user testing on the payments module. If there's a fault, it would affect customer transactions, and that's a risk I don't think either of us wants in front of exco.

There are two options I can see. We go live at month-end with everything except payments, which follows two weeks later. Or we go live with the full system on the 14th. Which would you prefer to take to exco?"`,
            },
            {
              type: "text",
              md: `### Making pushback land

- **Bring numbers.** "That will cause problems" is easy to dismiss. "That will delay go-live by five weeks and add R650 000" is not.
- **Choose your moment and setting.** Push back on senior people privately where possible. Public challenges force them to defend their position.
- **Separate facts from feelings.** Your frustration may be justified, but it doesn't help you here. Stay calm and factual.
- **Put trade-offs in writing.** A short email ("As agreed, we'll go live on the 14th with the full system, rather than at month-end without payments") protects both of you if memories differ later.
- **Know when to escalate.** If a request would breach law, policy or safety, the answer is no, regardless of seniority, and you may need to raise it formally.`,
            },
            {
              type: "scenario",
              title: "The last-minute addition",
              situation: `Three weeks before launch of a new loyalty programme at Baobab Pharmacies, the commercial director, Riaan Joubert, stops you in the corridor: "I've promised one of our suppliers they can be featured in the launch campaign. Can you just add them in? Shouldn't be a big deal." Adding the supplier would require new artwork, legal review of the supplier agreement and changes to the app.`,
              question: "What is the best response?",
              options: [
                {
                  text: "\"Of course, Riaan, leave it with me.\"",
                  quality: "poor",
                  feedback: "Agreeing on the spot commits you to work you haven't scoped, which may put the launch at risk. Riaan will assume it is easy, and you'll be the one explaining the delay later.",
                },
                {
                  text: "\"I'd like to help make that work. Can I take ten minutes this afternoon to check the impact on artwork, legal and the app, and come back with options?\"",
                  quality: "best",
                  feedback: "You acknowledge his goal, avoid committing without information and set a quick turnaround. When you return with the impact and options (for example, feature the supplier in week two of the campaign), Riaan can make an informed choice.",
                },
                {
                  text: "\"I'm afraid that's not possible this close to launch.\"",
                  quality: "ok",
                  feedback: "You may well be right, but a flat no with no explanation or options feels dismissive to a senior stakeholder who has made a promise. He may go around you, which is worse for everyone.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Say no to the request while saying yes to the underlying goal.",
                "Acknowledge, state the impact in specific terms, offer options and ask them to decide.",
                "Push back privately, calmly and with numbers.",
                "Confirm agreed trade-offs in writing.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "sm-m3-q1",
          prompt: "Your plan includes informing 400 branch staff about changes to their roles. Who is usually the most effective messenger?",
          options: [
            "The CEO, by all-staff email",
            "Their own line managers, equipped with clear messages and FAQs",
            "The project team, through a dedicated website",
            "HR, through formal letters",
          ],
          correctIndex: 1,
          explanation: "Most people prefer to hear about changes to their own work from their direct manager, who can answer questions and explain local impact. Central channels play a supporting role.",
        },
        {
          id: "sm-m3-q2",
          prompt: "In a RACI chart, which statement is correct?",
          options: [
            "Several people can be accountable for the same decision.",
            "'Consulted' and 'Informed' mean the same thing.",
            "Each decision should have exactly one accountable person.",
            "The responsible person always makes the final decision.",
          ],
          correctIndex: 2,
          explanation: "A single accountable person owns the outcome and has the final say. Multiple 'A's cause confusion and conflict, as in the website relaunch scenario.",
        },
        {
          id: "sm-m3-q3",
          prompt: "A senior stakeholder asks for extra scope that would delay delivery by four weeks. Which response best follows the constructive pushback model?",
          options: [
            "\"I understand why this matters. Adding it now would delay go-live by four weeks. We could add it in phase two, or drop another feature to make room. Which would you prefer?\"",
            "\"That's not possible. The scope is locked.\"",
            "\"Fine, we'll find a way.\"",
            "\"You'll have to talk to the steering committee.\"",
          ],
          correctIndex: 0,
          explanation: "This acknowledges the goal, states the impact specifically, offers options and asks the stakeholder to decide. The others either refuse without options, agree without assessing impact or pass the problem on.",
        },
        {
          id: "sm-m3-q4",
          prompt: "Why should agreed trade-offs be confirmed in writing?",
          options: [
            "Because verbal agreements are not valid in most organisations.",
            "Because it allows you to blame the stakeholder later if things go wrong.",
            "Because it replaces the need for future conversations.",
            "Because memories differ, and a short written summary protects everyone and keeps expectations aligned.",
          ],
          correctIndex: 3,
          explanation: "A brief written confirmation creates a shared record of what was agreed and why. Its purpose is clarity and alignment, not building a case for blame.",
        },
      ],
    },
    // ───────────────────────────── MODULE 4
    {
      id: "sustaining-trust",
      title: "Sustaining trust over time",
      summary: "Keep stakeholders with you over the full life of the work: manage expectations, deliver bad news early and well, handle competing demands from powerful stakeholders, and build the trust that makes your next project easier.",
      lessons: [
        {
          id: "expectations-and-bad-news",
          title: "Managing expectations and delivering bad news",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Stakeholder satisfaction depends less on what you deliver than on **what you deliver compared with what they expected**. A project that delivers 90% of the scope on time can be seen as a success or a failure depending on what was promised and how changes were communicated along the way.

Managing expectations starts at the beginning. Be realistic in what you commit to, be explicit about assumptions and risks, and resist the temptation to over-promise to win approval. An optimistic plan that slips is far more damaging than a realistic plan that is met.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Bad news doesn't improve with age",
              md: "The most common mistake in stakeholder management is delaying bad news in the hope that the problem can be fixed before anyone notices. Sometimes it can. Often it can't, and the stakeholder then learns two things: the project has a problem, and you didn't tell them. The second does far more damage than the first.",
            },
            {
              type: "framework",
              title: "Delivering bad news well",
              steps: [
                { name: "Tell them early", description: "As soon as you are reasonably sure there is a problem, not once you have a perfect solution. Early warning gives them options." },
                { name: "Lead with the headline", description: "Don't bury the news in a long preamble. \"I need to let you know that go-live will slip by three weeks.\"" },
                { name: "Explain the cause briefly and honestly", description: "Take responsibility for your part. Avoid blaming others, even if they contributed." },
                { name: "Set out the impact", description: "What does this mean for cost, scope, benefits and their own commitments?" },
                { name: "Offer a plan and options", description: "What you're doing about it, and any decisions they need to make." },
                { name: "Agree next steps", description: "When will they hear from you next? What do they need to tell their own stakeholders?" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Script: the delay conversation",
              md: `"Zanele, I need to flag a problem early. Go-live is likely to slip from 1 March to around 22 March.

The cause is that data migration has taken longer than planned: the legacy data had more duplicates than our sample suggested. I should have pushed for a larger sample at the start, and that's a lesson for us.

The impact is about R180 000 in extra contractor cost, which we can cover from contingency, and the regional launch event will need to move.

We've added two data specialists and we're tracking progress daily. I'd like your view on whether to keep the launch event date and demo the system, or move it to April.

I'll send you a written update on Friday with a firmer date."`,
            },
            {
              type: "scenario",
              title: "The budget overrun",
              situation: `You manage a branch refurbishment programme with a budget of R8.5 million. At the halfway point, rising material costs mean you are now forecasting R9.4 million. Your sponsor, Sibusiso Ntuli, is presenting to the exco next week and is expecting good news. Your team suggests waiting a month: "Prices might come down, and we can find savings elsewhere."`,
              question: "What should you do?",
              options: [
                {
                  text: "Wait a month as the team suggests, while looking hard for savings.",
                  quality: "poor",
                  feedback: "If Sibusiso tells exco the programme is on budget and then has to correct it a month later, his credibility suffers, and he will remember that you knew. Looking for savings is good; withholding the forecast is not.",
                },
                {
                  text: "Tell Sibusiso before his exco presentation, with the revised forecast, the cause, the savings you're pursuing and options such as re-phasing two branches.",
                  quality: "best",
                  feedback: "Early, honest news with a plan lets Sibusiso present a credible picture to exco and choose how to respond. It protects his reputation and yours.",
                },
                {
                  text: "Tell Sibusiso, but describe the overrun as a \"potential risk\" rather than a forecast.",
                  quality: "ok",
                  feedback: "It is better than silence, but softening a forecast you believe is likely misleads your sponsor about the size of the problem. Be clear about your confidence level instead.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Satisfaction depends on delivery compared with expectations; set realistic expectations from the start.",
                "Deliver bad news early, with a headline, honest cause, impact, plan and next steps.",
                "Take responsibility for your part without blaming others.",
                "Help sponsors manage their own stakeholders by giving them time and a credible story.",
              ],
            },
          ],
        },
        {
          id: "competing-demands-and-trust",
          title: "Competing demands and building lasting trust",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Sometimes two powerful stakeholders want opposite things. The sales director wants a product launched quickly with a promotional discount; the finance director wants to protect margin and wait until costs are confirmed. You can't satisfy both fully, and you shouldn't try to secretly please one at the expense of the other.

The key is to **make the conflict visible and help the right person decide**, rather than absorbing it yourself.`,
            },
            {
              type: "framework",
              title: "Resolving competing demands",
              steps: [
                { name: "Clarify each position and interest", description: "Meet each stakeholder to understand what they want and why. Often the underlying interests (growth, margin protection) are less opposed than the positions." },
                { name: "Look for options that serve both", description: "A limited-time discount for a specific customer segment, a phased launch, or a margin floor may satisfy both interests." },
                { name: "Frame the trade-off neutrally", description: "If no option serves both, set out the choices and their consequences in a balanced way, without advocating for one side." },
                { name: "Identify the decision-maker", description: "Agree who has the authority to resolve the conflict: often a shared manager or the sponsor. Take the choice to them, ideally with both stakeholders present." },
                { name: "Communicate the outcome", description: "Make sure both stakeholders hear the decision and its rationale directly, so neither feels ambushed." },
              ],
            },
            {
              type: "text",
              md: `### The foundations of trust

Over time, your most valuable asset is a reputation for being trustworthy. A useful way to think about trust is that it rests on four elements:

- **Credibility:** you know what you're talking about. Your numbers are right; your judgements are sound.
- **Reliability:** you do what you say you'll do. Small promises kept ("I'll send it by Thursday") matter as much as big ones.
- **Openness:** people feel safe sharing concerns with you. You listen, you're discreet, and you don't punish bad news.
- **Low self-interest:** people believe you're acting for the work and the organisation, not just for your own advancement.

The last element is often underestimated. A highly competent, reliable person who is seen as self-serving struggles to build trust. Showing that you care about other people's goals, giving credit generously and admitting mistakes all reduce perceived self-interest.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Relationship capital",
              md: "Think of trust as a bank account. Every promise kept, every early warning and every favour returned is a deposit. Every surprise, missed commitment or credit taken is a withdrawal. You need a healthy balance before the crisis, because a crisis is when you'll need to make a large withdrawal: asking a stakeholder to accept a delay, fund a fix or back you publicly.",
            },
            {
              type: "scenario",
              title: "Sales versus finance",
              situation: `You are launching a new service at Kopano Telecom. The sales director, Andile Cele, wants to launch in four weeks with a 30% introductory discount to hit his quarterly target. The finance director, Maria Costa, wants to delay two months until supplier costs are confirmed and opposes any discount. Both are senior to you, and both have asked you to "make it happen".`,
              question: "What is the most effective approach?",
              options: [
                {
                  text: "Side with Andile; revenue is the priority, and sales targets drive the business.",
                  quality: "poor",
                  feedback: "Choosing a side yourself oversteps your authority, ignores a legitimate margin risk and damages your relationship with Maria. The conflict will resurface later, probably at a worse moment.",
                },
                {
                  text: "Try to quietly find a middle path (a three-week delay and a 15% discount) and present it as the plan.",
                  quality: "ok",
                  feedback: "A compromise might work, but deciding it on your own leaves both stakeholders feeling that their concerns were traded away without discussion. It is better to explore options with them.",
                },
                {
                  text: "Meet each to understand their interests, develop options such as a targeted launch with a margin floor, and if needed take a neutral summary of the trade-offs to the shared decision-maker with both present.",
                  quality: "best",
                  feedback: "This surfaces interests (quarterly revenue, margin protection), looks for options that serve both, and escalates transparently if needed. You keep the trust of both stakeholders and the decision sits with the right person.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sm-trust",
              prompt: "Which of the four elements of trust (credibility, reliability, openness, low self-interest) is your strongest with your key stakeholders? Which is weakest, and what is one action that would strengthen it this month?",
            },
            {
              type: "takeaways",
              items: [
                "When powerful stakeholders conflict, make the trade-off visible and help the right person decide.",
                "Explore interests and options before escalating; escalate neutrally and transparently.",
                "Trust rests on credibility, reliability, openness and low self-interest.",
                "Build relationship capital before you need it.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "sm-m4-q1",
          prompt: "You learn that your project is likely to miss a key milestone by two weeks. When should you tell your sponsor?",
          options: [
            "Once you have a complete recovery plan, however long that takes.",
            "At the next scheduled steering committee, so it can be minuted.",
            "Only if the delay can't be recovered before the milestone date.",
            "As soon as you are reasonably sure, with what you know about the cause, impact and next steps.",
          ],
          correctIndex: 3,
          explanation: "Early warning gives the sponsor options and protects their credibility with their own stakeholders. Waiting for a perfect plan or the next meeting means they hear later, and possibly from someone else.",
        },
        {
          id: "sm-m4-q2",
          prompt: "Two senior stakeholders give you conflicting instructions. What is your primary role?",
          options: [
            "Decide which instruction is better for the business and follow it.",
            "Make the conflict visible, explore options, and take a neutral summary to the person with authority to decide.",
            "Follow the instruction of whoever is more senior.",
            "Satisfy each partially without telling them.",
          ],
          correctIndex: 1,
          explanation: "Absorbing or secretly resolving a conflict between senior stakeholders oversteps your role and damages trust. Making it visible and taking it to the right decision-maker keeps both relationships intact.",
        },
        {
          id: "sm-m4-q3",
          prompt: "A highly competent colleague with a strong delivery record struggles to win stakeholders' trust. People say she \"is always angling for the next promotion\". Which element of trust is weakest?",
          options: [
            "Low self-interest",
            "Credibility",
            "Reliability",
            "Technical skill",
          ],
          correctIndex: 0,
          explanation: "Her competence and reliability are strong, but she is perceived as self-serving. That perception undermines trust more than many people realise. Giving credit, supporting others' goals and admitting mistakes help.",
        },
        {
          id: "sm-m4-q4",
          prompt: "Which approach to bad news best protects your long-term relationship with a sponsor?",
          options: [
            "Describe the problem as a minor risk until you are certain.",
            "Wait until you've found a way to fix the problem before mentioning it.",
            "Lead with the headline, explain the cause honestly, set out the impact and offer options.",
            "Let the project team tell the sponsor so you don't seem defensive.",
          ],
          correctIndex: 2,
          explanation: "Clear, honest and early communication, with a plan, builds credibility. Softening, delaying or delegating bad news tends to backfire when the full picture emerges.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "sm-final-q1",
        prompt: "You're starting a project to change how field technicians log their work. Which group should you engage first that is most likely to be overlooked?",
        options: [
          "The executive sponsor",
          "The finance team",
          "The technicians and their supervisors who will use the new process",
          "The project management office",
        ],
        correctIndex: 2,
        explanation: "The people who must use a new process have the practical knowledge to make it work and the influence to make or break adoption. They are often left until testing, when changes are expensive.",
      },
      {
        id: "sm-final-q2",
        prompt: "A powerful regional director currently shows no interest in your project, but it will change how her region bills customers next year. How should you treat her?",
        options: [
          "Monitor only, until she shows interest.",
          "Keep satisfied now, and plan to raise her interest by connecting the project to her region's goals before the billing change.",
          "Manage closely with weekly meetings.",
          "Keep informed with the same updates sent to all staff.",
        ],
        correctIndex: 1,
        explanation: "She has high power and low current interest, so keep her satisfied. Because the project will affect her directly, it is wise to engage her deliberately before the impact arrives rather than waiting for her interest to spike.",
      },
      {
        id: "sm-final-q3",
        prompt: "Your sponsor has stopped attending meetings since her division received a new cost-reduction target. What is the most effective response?",
        options: [
          "Send her more detailed progress reports.",
          "Ask her to nominate a permanent replacement.",
          "Escalate her absence to her manager.",
          "Request a short meeting to show how the project supports her new cost target and ask what she needs from it.",
        ],
        correctIndex: 3,
        explanation: "Connecting your project to her new pressure gives her a reason to re-engage. More information or escalation doesn't address why her attention has shifted.",
      },
      {
        id: "sm-final-q4",
        prompt: "An operations manager says he supports your change but keeps finding reasons to delay his team's training. Which question best uncovers the real issue?",
        options: [
          "\"What would need to be true for your team to start training next week?\"",
          "\"Why do you keep delaying?\"",
          "\"Can I tell the sponsor you've agreed to start next week?\"",
          "\"Do you understand the business case?\"",
        ],
        correctIndex: 0,
        explanation: "An open, forward-looking question invites him to name the obstacle (workload, staffing, scepticism) without feeling accused. The others are confrontational, coercive or assume the problem is understanding.",
      },
      {
        id: "sm-final-q5",
        prompt: "A team was badly affected by a failed restructure two years ago and now distrusts any change led by head office. What response is most appropriate?",
        options: [
          "Present more data on why this change is different.",
          "Involve people they trust, make and keep small commitments, and be open about risks.",
          "Ask the CEO to send a message of support.",
          "Proceed anyway; trust will follow results.",
        ],
        correctIndex: 1,
        explanation: "This is trust-level resistance. Data from the same source that lost their trust won't help. Credible messengers, kept promises and transparency rebuild trust over time.",
      },
      {
        id: "sm-final-q6",
        prompt: "You need exco approval for a proposal next Tuesday. Two exco members are sceptical. What is the best preparation?",
        options: [
          "Send the full proposal to all members on Monday evening.",
          "Ask your sponsor to push it through.",
          "Meet each sceptic one-to-one beforehand to hear their concerns and adjust the proposal where sensible.",
          "Avoid mentioning the contentious points in the presentation.",
        ],
        correctIndex: 2,
        explanation: "Pre-wiring lets sceptics raise concerns privately, gives you time to address them and avoids public opposition. Hiding contentious points or relying on the sponsor's authority risks a worse outcome in the room.",
      },
      {
        id: "sm-final-q7",
        prompt: "Two managers each believe they have final approval over a supplier contract, and the supplier is confused. What is the best fix?",
        options: [
          "Let the supplier decide whose instructions to follow.",
          "Follow whichever manager is more senior without discussion.",
          "Ask both to sign every document.",
          "Facilitate a conversation to agree who is accountable and who is consulted, and confirm it in writing.",
        ],
        correctIndex: 3,
        explanation: "The root cause is unclear decision roles. Agreeing a single accountable person and a consultation process resolves this decision and prevents the same conflict on future ones.",
      },
      {
        id: "sm-final-q8",
        prompt: "Your COO asks you to cut user testing to meet an earlier date she has promised the board. Which response is best?",
        options: [
          "\"I understand the board commitment. Cutting testing creates a risk of payment errors for customers. We could go live on time without the payments module, or go live fully two weeks later. Which would you prefer?\"",
          "\"No, testing can't be cut.\"",
          "\"Okay, we'll make it work.\"",
          "\"I'll need to escalate this to the steering committee.\"",
        ],
        correctIndex: 0,
        explanation: "This acknowledges her goal, states the specific risk and offers options so she can make an informed decision. A flat no, an unconsidered yes or an immediate escalation all damage the relationship or the project.",
      },
      {
        id: "sm-final-q9",
        prompt: "Your project budget is forecast to overrun by 8%. Your sponsor presents to the board in three days. Your team wants to wait for possible savings. What should you do?",
        options: [
          "Wait, since the overrun might disappear.",
          "Tell the sponsor only if asked directly.",
          "Brief the sponsor now with the forecast, cause, savings being pursued and options.",
          "Present the overrun as a minor risk to avoid alarm.",
        ],
        correctIndex: 2,
        explanation: "Your sponsor needs accurate information before facing the board. Telling them early, with a plan, protects their credibility and yours. Withholding or softening the forecast damages trust when it emerges.",
      },
      {
        id: "sm-final-q10",
        prompt: "The marketing head wants an aggressive launch discount; the finance head wants no discount. Both ask you to \"sort it out\". What is your best first step?",
        options: [
          "Choose the option that best fits company strategy and implement it.",
          "Understand each person's underlying interest and explore options that could serve both before escalating.",
          "Split the difference on the discount.",
          "Ask the CEO to decide immediately.",
        ],
        correctIndex: 1,
        explanation: "Interests (growth, margin) are often less opposed than positions (big discount, no discount). Exploring options first may resolve the conflict; if not, you can take a neutral summary to the right decision-maker.",
      },
      {
        id: "sm-final-q11",
        prompt: "In a cross-cultural team, a senior partner from a consensus-oriented organisation politely defers your proposal at a formal meeting. What is the most likely lesson?",
        options: [
          "The proposal should be dropped.",
          "You should push for a vote at the next meeting.",
          "The partner is acting in bad faith.",
          "The proposal probably needed to be discussed with key people informally before the meeting.",
        ],
        correctIndex: 3,
        explanation: "In many organisations, decisions are shaped through informal consultation before formal meetings. A deferral often signals that people haven't had the chance to consider and discuss it, not outright rejection.",
      },
      {
        id: "sm-final-q12",
        prompt: "Which behaviour most increases your stakeholders' trust over time?",
        options: [
          "Consistently keeping small commitments, flagging problems early and giving others credit.",
          "Always agreeing to stakeholder requests.",
          "Presenting only positive progress to maintain confidence.",
          "Escalating every issue so that seniors are always aware.",
        ],
        correctIndex: 0,
        explanation: "Trust grows from reliability, openness and low self-interest. Always agreeing or only sharing good news undermines credibility, and escalating everything signals that you can't handle issues yourself.",
      },
    ],
  },
};

export default course;
