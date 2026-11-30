import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * - SADAG (South African Depression and Anxiety Group) Suicide Crisis Helpline 0800 567 567,
 *   listed as a 24-hour toll-free helpline. Source: https://www.sadag.org (checked 2026-11-30). VERIFIED.
 * - SADAG office line 011 234 4837, 8am to 8pm. Source: https://www.sadag.org (checked 2026-11-30). VERIFIED.
 * - WHO describes burnout (ICD-11) as an occupational phenomenon resulting from chronic workplace
 *   stress that has not been successfully managed, with three dimensions (exhaustion, mental distance
 *   or cynicism, reduced professional efficacy); not classified as a medical condition.
 *   Source: https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases
 *   VERIFIED (stable definition, not a rate).
 * - "Most adults need at least seven hours of sleep a night" is general public-health guidance.
 *   Source: https://www.cdc.gov/sleep/about/index.html. Stated qualitatively as general guidance.
 * - No tax rates, thresholds, fees or legislation are stated in this course.
 *
 * Running case: Kasi Fresh Catering (Pty) Ltd, a fictional Tshwane corporate and event caterer
 * founded four years ago by Karabo Molefe. Six permanent staff plus casuals for events.
 * Key figures (all reconcile):
 *   Average monthly revenue R180 000; lost corporate contract worth R45 000 a month = 25% of revenue.
 *   Karabo's essential personal costs R28 000 a month:
 *     bond R9 500 + car R4 800 + school fees R3 200 + groceries and household R6 500
 *     + medical aid R2 600 + insurance and other R1 400 = R28 000
 *   Personal savings at the start: R56 000 = 2 months of personal runway.
 *   New fixed salary from the business: R32 000 = R28 000 essentials + R4 000 savings.
 *   Saving R4 000 a month takes the runway from R56 000 (2 months) to R84 000 (3 months) in 7 months.
 */

const course: CourseContent = {
  slug: "founder-resilience",
  description: `Running your own business is one of the most rewarding things you can do, and one of the most demanding. Nobody hands you a salary, a manager to share the load or a guarantee that next month will look like this one. Cash flow keeps you awake, a lost client can feel like a personal failure, and the business can slowly take over your evenings, weekends and identity. Many owners carry all of this quietly, assuming everyone else is coping better.

**Founder Resilience** is a practical course about sustaining yourself while you build something. We follow Karabo Molefe, the fictional founder of a Tshwane catering business, through a difficult year: a major contract lost, a stressful quarter, money worries at home and the slow realisation that she was running on empty. You will learn to recognise stress and the early signs of burnout, recover from setbacks with honest learning reviews rather than blame, cut the number of decisions that drain you, build a real support system, protect your sleep and time off, and take the sting out of money stress by separating personal and business finances and building a personal runway.

This is not a motivational course and it makes no clinical claims. It draws on well-established guidance about stress, recovery and decision-making, and turns it into habits a busy owner can actually keep. It also helps you recognise when self-help is not enough and talking to a professional is the strong, sensible move.`,
  outcomes: [
    "Describe the emotional pressures of business ownership and why they affect even capable, experienced founders",
    "Recognise your own early warning signs of chronic stress and burnout, and act on them before they escalate",
    "Run a blame-free learning review after a setback and turn it into concrete changes",
    "Reduce decision fatigue by using defaults, rules and decision windows for routine choices",
    "Build a support system of peers, mentors, advisors and family, with sensible boundaries",
    "Separate personal and business finances, pay yourself predictably and calculate your personal runway",
    "Know when and where to seek professional help, including South African mental health resources",
  ],
  audience: [
    "Owners of small and micro businesses who feel stretched, isolated or constantly on call",
    "Side-hustlers growing a venture alongside a job, family and other commitments",
    "Professionals planning to start a business who want to build sustainable habits from day one",
    "Partners and co-founders who want a shared language for pressure, setbacks and support",
  ],
  modules: [
    // MODULE 1
    {
      id: "m1-reality-of-ownership",
      title: "The Reality of Ownership",
      summary:
        "Ownership brings freedom and a particular kind of pressure: isolation, uncertainty, money worries and an identity tangled up with the business. This module names those pressures honestly and teaches you to spot the difference between healthy pressure, chronic stress and the early signs of burnout.",
      lessons: [
        {
          id: "m1-emotional-load",
          title: "The emotional load nobody mentions",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most advice for founders is about the business: customers, cash, marketing, systems. Far less is said about the person running it. Yet the owner is the one resource a small business cannot replace. If you are exhausted, anxious or burnt out, your decisions get worse, your relationships suffer and the business feels it.

Ownership puts a specific kind of load on people. It is worth naming the four most common parts of it, because pressure you can name is pressure you can manage.

- **Isolation.** In a job, you have colleagues to complain to, a manager to escalate to and peers facing the same problems. As an owner, you often cannot share your worries with staff (it may unsettle them), with clients (it may worry them) or even with family (they may not understand, or you may not want to frighten them). Many owners spend their days surrounded by people and still feel alone with the important decisions.
- **Uncertainty.** Income is not fixed. A good month can be followed by a poor one for reasons outside your control: a client delays payment, a supplier raises prices, load-shedding or a water outage disrupts a week. Humans tend to find uncertainty more stressful than a known bad outcome, and owners live with it constantly.
- **Financial pressure.** The money is personal. Salaries, rent and supplier accounts land on your desk, and in many small businesses the owner's household finances are tied to the business through personal surety, a bond or savings poured into the venture. A bad month in the business can mean a bad month at home.
- **Identity.** Many founders come to feel that they *are* the business. Its successes feel like personal worth and its setbacks feel like personal failure. That fuels commitment, but it also means a lost client can feel like a verdict on you as a person.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Karabo and Kasi Fresh Catering",
              md: `Throughout this course we follow **Karabo Molefe**, who founded **Kasi Fresh Catering (Pty) Ltd** in Tshwane four years ago. The business caters corporate lunches, conferences and private events. It has six permanent staff and brings in casual staff for big events, and its revenue averages about **R180 000 a month**.

On paper, Karabo is doing well. In practice she works most evenings, answers client WhatsApps late at night, has not taken more than two days off in a row for over a year and pays herself whatever is left at the end of the month. Then, in March, her largest corporate client gives notice: its new procurement policy moves catering to a national supplier. That contract was worth **R45 000 a month, a quarter of Kasi Fresh's revenue**. Karabo's year is about to get harder, and how she handles it is the story of this course.`,
            },
            {
              type: "text",
              md: `It helps to recognise that these pressures are features of the role, not signs that you are unsuited to it. Experienced, highly capable owners feel them too. What separates owners who last from those who burn out is rarely toughness. It is usually that they notice the pressure earlier, have people to talk to, and have built structures (a salary, a buffer, time off, decision rules) that stop every problem landing on them at full force.

A useful reframe is to treat yourself as a key asset of the business, in the same way you would treat an expensive piece of equipment. You would not run an industrial oven at full heat around the clock without servicing it and expect it to last. Your attention, health and judgement need the same maintenance.`,
            },
            {
              type: "table",
              caption: "Four pressures of ownership and what helps",
              headers: ["Pressure", "How it often shows up", "What tends to help"],
              rows: [
                ["Isolation", "Carrying decisions alone, no one to think aloud with, feeling nobody understands", "Peer groups, a mentor, a trusted advisor, honest conversations at home"],
                ["Uncertainty", "Constant scanning for threats, difficulty switching off, catastrophising about the next month", "A cash forecast, a buffer, scenario plans so the worst case is known rather than imagined"],
                ["Financial pressure", "Personal and business money mixed, irregular pay, guilt about spending", "Separate accounts, a fixed owner salary, a personal runway"],
                ["Identity", "Setbacks felt as personal failure, nothing else to talk about, guilt when resting", "Interests and relationships outside the business, learning reviews that separate the event from the person"],
              ],
            },
            {
              type: "scenario",
              title: "The news Karabo doesn't want to share",
              situation: `The day Karabo receives the termination letter, she has dinner with her husband, Tumelo. He asks how her day was. She has not slept well for a week, the letter is sitting in her inbox and she is already running numbers in her head. She does not want to worry him, especially since part of their savings went into the business two years ago.`,
              question: "What is the healthiest approach for Karabo?",
              options: [
                {
                  text: "Say the day was fine and deal with the contract on her own until she has a plan, so she doesn't worry him.",
                  quality: "poor",
                  feedback:
                    "This is a very common instinct and it usually backfires. Carrying the news alone increases isolation and stress, and Tumelo will likely notice something is wrong anyway. Because household money is linked to the business, he also has a legitimate stake in knowing. Protecting him from all information tends to erode trust over time.",
                },
                {
                  text: "Tell him calmly what happened, what it means in rough numbers and that she is working on a plan, and agree on a time later in the week to talk about the household side properly.",
                  quality: "best",
                  feedback:
                    "This shares the load without dumping raw panic on him. Being honest about the facts, giving a rough sense of scale and setting a time for a fuller conversation lets Tumelo support her and prepares the household for possible belt-tightening. It also reduces the isolation that makes stress harder to carry.",
                },
                {
                  text: "Tell him everything immediately, including every worst-case scenario she has been imagining, so he understands how serious it is.",
                  quality: "ok",
                  feedback:
                    "Honesty is right, but pouring out every worst case before she has looked at the numbers may frighten him unnecessarily and leave both of them anxious. Sharing the facts and a rough sense of impact first, then working through scenarios together once she has done the sums, is usually more useful.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fr-m1-pressures",
              prompt: "Which of the four pressures (isolation, uncertainty, financial pressure, identity) weighs on you most at the moment? What does it look like in your week?",
            },
            {
              type: "takeaways",
              items: [
                "Ownership carries a specific emotional load: isolation, uncertainty, financial pressure and an identity tied to the business.",
                "These pressures are features of the role, not evidence that you are unsuited to it; capable owners feel them too.",
                "Owners who last usually notice pressure early, have people to talk to and have structures that absorb shocks.",
                "Treat yourself as a key asset of the business that needs regular maintenance, not as an unlimited resource.",
              ],
            },
          ],
        },
        {
          id: "m1-stress-and-burnout-signs",
          title: "Stress, pressure and burnout: knowing the signs",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Not all pressure is bad. A tight deadline or a big pitch can sharpen your focus and bring out your best work. The problem is not pressure itself but pressure that never lets up. Short bursts followed by recovery are healthy. Months of pressure with no recovery are what wear people down.

It helps to think of three zones:

- **Healthy pressure:** you feel stretched but capable, you sleep reasonably well and you recover over a weekend.
- **Chronic stress:** the pressure is constant, recovery is not happening, and you start to see changes in your sleep, mood, health and behaviour.
- **Burnout:** a state of exhaustion that develops after a long period of unmanaged stress. The World Health Organization describes burnout as an occupational phenomenon (not a medical condition in itself) with three dimensions: feelings of energy depletion or exhaustion; increased mental distance from your work, or feelings of negativity or cynicism about it; and a reduced sense of effectiveness.

You will notice that burnout is not just "being very tired". The cynicism and the sense that nothing you do makes a difference are just as important. An owner who used to love their customers and now finds them irritating, or who used to enjoy solving problems and now feels nothing but dread, may be further along than they realise.`,
            },
            {
              type: "framework",
              title: "Early warning signs to watch for",
              intro: "Signs of chronic stress usually appear gradually and in several areas at once. One sign on its own may mean little; a cluster that lasts for weeks deserves attention.",
              steps: [
                { name: "Body", description: "Poor or broken sleep, waking at 3am thinking about work, frequent headaches, tension in the neck and shoulders, getting sick more often, relying on caffeine to start and something else to wind down." },
                { name: "Mind", description: "Difficulty concentrating, forgetfulness, rereading the same email several times, putting off decisions you would normally make quickly, constant worry or a sense of dread on Sunday evenings." },
                { name: "Emotions", description: "Irritability, a shorter fuse with staff or family, feeling flat or numb, losing enjoyment in things you used to like, feeling trapped or hopeless about the business." },
                { name: "Behaviour", description: "Working longer hours but achieving less, cancelling exercise and social plans, withdrawing from people, checking your phone compulsively, drinking or eating more to cope." },
              ],
            },
            {
              type: "text",
              md: `A practical way to keep watch is a simple **traffic-light check** once a week, ideally as part of your weekly planning. Ask yourself three questions and answer honestly:

1. How have I been sleeping this week?
2. How much have I enjoyed my work and my time off?
3. How have I been treating the people around me?

If the answers are mostly fine, you are in **green**. If one or two areas have slipped for a week or two, you are in **amber**: time to act deliberately, for example by protecting a full day off, cutting non-essential commitments or talking to someone. If several areas have slipped for weeks, or you are struggling to function, you are in **red**: that is the point to get support from a professional, which Module 4 covers in detail.

The value of the check is that it catches the slide early. Burnout rarely arrives overnight. It creeps in over months, and the person experiencing it is often the last to notice because the changes are gradual and "busy" has become normal.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "This course is education, not treatment",
              md: `This course offers general, evidence-informed guidance on stress and wellbeing for business owners. It is not medical or psychological advice and cannot diagnose anything. If you are feeling persistently low, anxious, hopeless or unable to cope, please speak to your doctor, a psychologist or a counsellor.

In South Africa, the **South African Depression and Anxiety Group (SADAG)** offers free support. At the time of writing (2026), SADAG lists a **24-hour Suicide Crisis Helpline on 0800 567 567** and an office line on **011 234 4837** (8am to 8pm). Check **sadag.org** for its current numbers and other helplines. If you or someone else is in immediate danger, contact emergency services.`,
            },
            {
              type: "scenario",
              title: "Karabo's six weeks after the letter",
              situation: `Six weeks after losing the contract, Karabo is working until 11pm most nights chasing new business. She wakes at 3am going over numbers, has snapped at her head chef twice this week over small things and has stopped going to her Saturday morning walking group. When a friend asks how she is, she says, "Just busy. It'll calm down once I replace that contract."`,
              question: "How should Karabo interpret what is happening?",
              options: [
                {
                  text: "This is normal for a founder in a tough patch. She should push through until the contract is replaced and then rest.",
                  quality: "poor",
                  feedback:
                    "Pushing through is the most common response and the most risky. Karabo is showing signs across body (broken sleep), emotions (irritability) and behaviour (withdrawing from exercise and friends). Replacing a quarter of revenue can take months, and running in this state for that long increases the chance of burnout and of poor decisions along the way.",
                },
                {
                  text: "She is in amber: several warning signs have appeared together. She should act now, for example by restoring her walk, setting a cut-off time for work and talking to someone she trusts, while still working on new business.",
                  quality: "best",
                  feedback:
                    "This reads the cluster of signs correctly and responds early. Karabo does not need to stop chasing business; she needs to protect her recovery while she does it. Small, deliberate actions now are far easier than recovering from burnout later. If the signs persist or worsen despite these changes, the next step is professional support.",
                },
                {
                  text: "She is clearly burnt out and should close the business for a month to recover.",
                  quality: "ok",
                  feedback:
                    "Taking her stress seriously is right, but this overreacts and could create a much bigger crisis for her staff, clients and household. Six weeks of clustered warning signs call for decisive changes and possibly professional support, not necessarily shutting down. If she were unable to function, a longer break with a plan to cover the business would be appropriate.",
                },
              ],
            },
            {
              type: "scenario",
              title: "The proud owner who says he is fine",
              situation: `You meet Sipho, who runs a panel-beating workshop in Ekurhuleni, at a local business owners' breakfast. Over coffee he mentions that he hasn't had a weekend off in two years, that he no longer enjoys the work and that "honestly, some days I don't see the point of any of it." He laughs it off and changes the subject.`,
              question: "What is the most helpful thing you can do as a peer?",
              options: [
                {
                  text: "Gently come back to what he said, tell him it sounds heavy, ask how he is really doing and mention that talking to a professional or a helpline like SADAG can help.",
                  quality: "best",
                  feedback:
                    "Comments like \"I don't see the point\" deserve a gentle follow-up, not a change of subject. You do not need to be an expert: listening, taking him seriously and pointing to professional support are what a good peer does. If he says anything suggesting he might harm himself, encourage him to contact a crisis line or emergency services straight away.",
                },
                {
                  text: "Share some tips on time management, since it sounds like he is just overworked.",
                  quality: "ok",
                  feedback:
                    "Practical tips may help later, but jumping straight to solutions can feel dismissive. His comment about not seeing the point suggests something more than a scheduling problem. Listening first and pointing to proper support is more important.",
                },
                {
                  text: "Follow his lead and change the subject. It's not your place to pry, and he clearly doesn't want to talk about it.",
                  quality: "poor",
                  feedback:
                    "Respecting boundaries matters, but laughing off a comment like this is often a test of whether anyone will notice. A gentle, private follow-up is rarely intrusive and can make a real difference. Many people in distress say afterwards that they wished someone had asked.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fr-m1-traffic-light",
              prompt: "Do the traffic-light check now. Which zone are you in (green, amber or red), and what are the specific signs that tell you so?",
            },
            {
              type: "takeaways",
              items: [
                "Pressure followed by recovery is healthy; months of pressure without recovery is what wears people down.",
                "The WHO describes burnout as an occupational phenomenon with three dimensions: exhaustion, mental distance or cynicism, and reduced effectiveness.",
                "Watch for clusters of warning signs across body, mind, emotions and behaviour that last for weeks.",
                "A weekly traffic-light check (sleep, enjoyment, how you treat people) catches the slide early.",
                "Persistent low mood, hopelessness or inability to cope call for professional support; SADAG is one free South African resource.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "fr-q1-1",
          prompt: "An owner says: \"I'm fine, I just haven't slept properly for a month, I've dropped gym and I keep losing my temper with staff.\" What is the best interpretation?",
          options: [
            "A cluster of warning signs across several areas that calls for deliberate action now",
            "Normal founder tiredness that will pass on its own",
            "Proof of clinical depression that needs medication",
            "A time-management problem that a better calendar will fix",
          ],
          correctIndex: 0,
          explanation:
            "Sleep, behaviour and emotional changes together, lasting weeks, form a cluster of chronic stress signs. They call for deliberate action (and professional support if they persist). A course cannot diagnose a clinical condition, and a calendar alone will not address it.",
        },
        {
          id: "fr-q1-2",
          prompt: "Which feature distinguishes burnout from ordinary tiredness, according to the WHO description?",
          options: [
            "Burnout only affects people who work more than 60 hours a week",
            "Burnout includes growing cynicism or mental distance from work and a reduced sense of effectiveness, not just exhaustion",
            "Burnout is a medical diagnosis that requires hospital treatment",
            "Burnout goes away after one good weekend of rest",
          ],
          correctIndex: 1,
          explanation:
            "The WHO describes three dimensions: exhaustion, mental distance or cynicism, and reduced professional efficacy. It frames burnout as an occupational phenomenon rather than a medical condition, and it does not resolve with one weekend off.",
        },
        {
          id: "fr-q1-3",
          prompt: "A founder feels that every lost sale is a judgement on her worth as a person. Which pressure of ownership is this mainly about?",
          options: [
            "Uncertainty",
            "Financial pressure",
            "Identity tied to the business",
            "Isolation",
          ],
          correctIndex: 2,
          explanation:
            "When business setbacks feel like personal failure, the owner's identity has become fused with the business. Interests outside the business and reviews that separate the event from the person help loosen that link.",
        },
        {
          id: "fr-q1-4",
          prompt: "Why is a weekly traffic-light check useful for owners?",
          options: [
            "It replaces the need ever to speak to a professional",
            "It measures business performance against budget",
            "It guarantees you will never become stressed",
            "It catches a gradual slide early, before busy becomes burnout",
          ],
          correctIndex: 3,
          explanation:
            "Burnout usually creeps in over months and the person is often the last to notice. A short, regular check makes gradual changes visible early, when small actions still work. It does not replace professional help when the answers are in the red.",
        },
      ],
    },
    // MODULE 2
    {
      id: "m2-setbacks-and-recovery",
      title: "Setbacks and Recovery",
      summary:
        "Every business has setbacks: lost clients, failed launches, bad hires, costly mistakes. This module shows you how to steady yourself in the first days, run a learning review that improves the business without blaming anyone (including yourself), and rebuild momentum and confidence afterwards.",
      lessons: [
        {
          id: "m2-first-72-hours",
          title: "When things go wrong: the first 72 hours",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `When a serious setback hits, the first few days matter. This is when people are most likely to make decisions they regret: firing someone in anger, slashing prices in panic, sending an emotional email to a client, or deciding to give up entirely. The adrenaline that helps in a physical emergency is less helpful when the problem is a cash flow gap or a lost contract.

A simple principle helps: **stabilise first, analyse second, decide third.** In the first 72 hours your job is not to solve the whole problem. It is to stop things getting worse, get the facts and look after yourself well enough to think clearly.`,
            },
            {
              type: "framework",
              title: "Stabilise, analyse, decide",
              intro: "A three-step routine for the days after a major setback.",
              steps: [
                { name: "Stabilise (day 1)", description: "Deal only with what is genuinely urgent: protect cash, honour commitments to staff and clients this week, and communicate the minimum needed. Avoid big, irreversible decisions. Eat, sleep as best you can and tell at least one trusted person what has happened." },
                { name: "Analyse (days 1 to 3)", description: "Gather the facts. What exactly happened? What is the real financial impact, in rand, over the next three months? What options do you have? Write it down, because problems held only in your head tend to feel bigger than they are." },
                { name: "Decide (from day 3)", description: "With facts in front of you and some sleep behind you, choose a response. Separate decisions that must be made now from those that can wait for more information. Talk the main options through with an advisor or peer before committing." },
              ],
            },
            {
              type: "text",
              md: `Karabo's first instinct when the letter arrived was to cut two staff immediately "to be safe". Instead, she followed the routine. On day one she told her husband and her bookkeeper, and confirmed that the contract had a 60-day notice period, so the revenue would continue for two more months. On day two she sat down with her bookkeeper and worked out the real impact: losing R45 000 of monthly revenue, with food and casual labour costs that would fall with it, meant a gap of roughly R18 000 a month in contribution to fixed costs once the notice period ended.

That number was serious but not fatal. The business had about two months of fixed costs in reserve and a 60-day window to find new work. Cutting two experienced staff on day one would have saved money but damaged her capacity to win and deliver new business. The decision she made on day four was very different: freeze non-essential spending, push hard on three warm leads and review staffing in six weeks if the gap was not closing.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Put the worst case on paper",
              md: `Anxiety feeds on vague worst cases. Writing the realistic worst case down, with numbers, usually shrinks it. Ask: if nothing improves, what happens in one month, three months and six months? What would I do at each point? Most owners find that even the worst case has options, and that seeing it clearly is less frightening than imagining it. Cash Flow Survival covers the forecasting side of this in depth.`,
            },
            {
              type: "scenario",
              title: "The angry email at midnight",
              situation: `A supplier delivered spoilt produce on the morning of a 200-person conference. Karabo's team scrambled, sourced replacements at retail prices and got through the event, but the client complained about a late lunch. At midnight Karabo is drafting an email to the supplier that starts: "After three years of loyalty, this is how you treat us?" She is also thinking about posting a review warning other caterers.`,
              question: "What should Karabo do?",
              options: [
                {
                  text: "Send the email now while the details are fresh, and post the review so others are warned.",
                  quality: "poor",
                  feedback:
                    "Messages sent at midnight in anger rarely achieve what we want. The supplier may become defensive, the relationship may be damaged beyond repair and a public review could create legal and reputational risk. The facts will still be fresh in the morning.",
                },
                {
                  text: "Save the draft, sleep, and in the morning write a factual message stating what happened, the cost incurred and what she needs from the supplier, then decide about the relationship once she has their response.",
                  quality: "best",
                  feedback:
                    "This follows stabilise, analyse, decide. A factual message with the costs attached is far more likely to get a credit note and a fix. Deciding about the relationship after hearing the supplier's side protects her from acting on emotion and keeps options open.",
                },
                {
                  text: "Say nothing to the supplier and quietly start looking for a new one.",
                  quality: "ok",
                  feedback:
                    "Avoiding a heated exchange is sensible, but staying silent means she may not recover her costs or learn whether this was a one-off. A calm, factual conversation is usually better than either an angry email or no communication at all.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fr-m2-past-setback",
              prompt: "Think of a past setback. Did you make any decisions in the first few days that you would make differently now? What would stabilise, analyse, decide have changed?",
            },
            {
              type: "takeaways",
              items: [
                "The first days after a setback are when regrettable, irreversible decisions are most likely.",
                "Stabilise first, analyse second, decide third.",
                "Calculate the real impact in rand over the next few months; the actual number is usually smaller than the feared one.",
                "Never send important messages in anger; draft, sleep and send a factual version.",
              ],
            },
          ],
        },
        {
          id: "m2-learning-reviews",
          title: "Learning reviews, not blame",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Once the immediate crisis has passed, there is a choice. You can move on and try to forget it, you can find someone to blame (a staff member, a client, the economy or yourself), or you can learn from it. Only the last one makes the business stronger.

Blame feels satisfying but teaches little. When the focus is on who got it wrong, people hide mistakes, information dries up and the same problem returns. Self-blame is just as unhelpful: owners who replay every mistake as proof of their inadequacy become anxious, cautious and slow, which damages the business further.

A **learning review** (sometimes called an after-action review or a blameless post-mortem) is a short, structured conversation that asks what happened and what to change, rather than whose fault it was. It is used in fields as different as aviation, healthcare and software, because it surfaces problems that a blame culture keeps hidden.`,
            },
            {
              type: "framework",
              title: "A five-question learning review",
              intro: "Run it within a week or two of the event, in 30 to 60 minutes. Write the answers down.",
              steps: [
                { name: "What did we expect to happen?", description: "State the plan or assumption. \"We expected the corporate contract to renew automatically, as it had for three years.\"" },
                { name: "What actually happened?", description: "Stick to facts and timeline, not interpretations. \"The client changed procurement policy in January. We heard nothing until the termination letter in March.\"" },
                { name: "Why was there a difference?", description: "Look for causes in systems, information and decisions, not personalities. Ask \"why?\" more than once. \"We had one contact person there and no regular review meetings. We were 25% dependent on one client.\"" },
                { name: "What went well that we should keep?", description: "Setbacks also reveal strengths. \"The team delivered every event perfectly through the notice period. Three past clients said they would refer us.\"" },
                { name: "What will we do differently, and who owns it?", description: "Turn insight into two or three specific actions with an owner and a date. \"Quarterly review meetings with every client over R15 000 a month, starting May. No single client above 15% of revenue by year end.\"" },
              ],
            },
            {
              type: "text",
              md: `Notice how the questions separate the **event** from the **person**. "We had no regular review meetings" is a system gap that can be fixed. "Karabo should have seen it coming" is a judgement that helps nobody.

This does not mean nobody is ever accountable. If someone ignored a clear procedure or acted carelessly, that needs addressing, separately and privately. But most failures in small businesses come from gaps in systems, information and assumptions: a single point of contact, no early warning, no documented process. A learning review finds those gaps.

It also helps to distinguish between a **bad decision** and a **bad outcome**. A decision can be sound, based on reasonable information at the time, and still turn out badly because of luck or events outside your control. Judging decisions only by their outcomes leads owners to either beat themselves up over reasonable calls or congratulate themselves for lucky ones. Ask instead: given what I knew, and could reasonably have found out, was this a sensible decision?`,
            },
            {
              type: "table",
              caption: "Blame language versus learning language",
              headers: ["Blame question", "Learning question"],
              rows: [
                ["Who messed this up?", "What made this mistake easy to make?"],
                ["Why didn't you check?", "What would have helped us catch this earlier?"],
                ["How could I be so stupid?", "What did I know at the time, and what would I need to know next time?"],
                ["Whose fault is it that we lost the client?", "What signals did we miss, and how will we spot them in future?"],
              ],
            },
            {
              type: "scenario",
              title: "The wrong dietary order",
              situation: `At a wedding, 12 guests who had requested halaal meals were served from a batch that had not been prepared to halaal requirements. The family was upset and Kasi Fresh refunded part of the fee. Karabo's operations lead, Lindiwe, took the order over the phone; the kitchen worked from a printed menu that did not flag the special meals clearly. Karabo is calling a team meeting.`,
              question: "How should Karabo run the meeting?",
              options: [
                {
                  text: "Make it clear that Lindiwe is responsible and give her a written warning in front of the team so everyone takes it seriously.",
                  quality: "poor",
                  feedback:
                    "Public blame teaches the team to hide mistakes and does nothing about the system gap: special meals were not clearly flagged on the kitchen sheet. The same thing could happen with any staff member. Any performance conversation, if needed, belongs in private and separate from the review.",
                },
                {
                  text: "Run a learning review: map how the order moved from phone call to plate, find where the information got lost and agree on a fix, such as a standard order form with a mandatory dietary section and a separate prep and labelling process for special meals.",
                  quality: "best",
                  feedback:
                    "This treats a serious mistake seriously and targets the cause. Phone orders and an unflagged menu made the error easy to make. A standard form, separate preparation and labelling are system fixes that protect every future event. The team is also more likely to raise problems early in future.",
                },
                {
                  text: "Skip the meeting, apologise to the family herself and handle all special-meal orders personally from now on.",
                  quality: "ok",
                  feedback:
                    "Apologising personally is good, but taking every special order herself adds to Karabo's load and creates a new single point of failure. It also misses the chance for the team to learn and improve the process together.",
                },
              ],
            },
            {
              type: "scenario",
              title: "Karabo's own review",
              situation: `When Karabo runs the learning review on the lost contract, her first draft of \"why was there a difference?\" reads: \"I got complacent and lazy. A real business owner would have seen this coming.\"`,
              question: "What would improve her review?",
              options: [
                {
                  text: "Leave it. Being hard on herself will make sure it never happens again.",
                  quality: "poor",
                  feedback:
                    "Harsh self-judgement tends to increase anxiety and make people more cautious and slower, not more effective. It also hides the real, fixable causes behind a vague verdict about character.",
                },
                {
                  text: "Delete the section. Focusing on why it happened will only upset her.",
                  quality: "ok",
                  feedback:
                    "Avoiding the painful part means missing the learning. The causes need to be named; they just need to be named as specific, fixable gaps rather than character flaws.",
                },
                {
                  text: "Rewrite it in factual terms: one contact at the client, no regular reviews, no visibility of their procurement changes and 25% of revenue concentrated in one client, then turn each into an action.",
                  quality: "best",
                  feedback:
                    "This keeps the honesty and removes the self-attack. Each specific cause points to a specific change: more relationships at each client, quarterly reviews, monitoring of client changes and a concentration limit. That is how a setback becomes a stronger business.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Blame, of others or yourself, feels satisfying but hides problems and teaches little.",
                "A learning review asks what we expected, what happened, why, what went well and what we will change.",
                "Look for causes in systems, information and assumptions rather than personalities.",
                "Judge decisions by the information available at the time, not only by how they turned out.",
                "Handle genuine individual performance issues privately and separately from the learning review.",
              ],
            },
          ],
        },
        {
          id: "m2-rebuilding-momentum",
          title: "Rebuilding confidence and momentum",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `After a significant setback, many owners find their confidence dented in ways that linger. They hesitate over decisions, avoid sales calls and second-guess everything. That is a normal response. Confidence is rebuilt mainly through action and evidence, not through waiting to feel ready.

Three practices help:

**1. Shrink the next step.** When the big goal ("replace R45 000 of monthly revenue") feels overwhelming, break it into actions small enough to start today: send three emails to past clients, ask two happy clients for referrals, update the corporate menu. Each completed step is evidence that you can still move things forward.

**2. Keep a record of what is working.** Stress narrows attention towards threats. A short weekly note of what went well (a new enquiry, a good event, a thank-you message from a client) is not about forced positivity. It corrects the natural bias to see only problems and gives you an accurate picture.

**3. Talk about it.** Setbacks feel more shameful in private than they are. Most experienced owners have lost big clients, made bad hires or had a product flop. Hearing how others recovered, in a peer group or with a mentor, puts your own experience in proportion.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Karabo's recovery, three months on",
              md: `By June, Kasi Fresh had replaced about R30 000 of the lost R45 000 a month through two new corporate clients and a regular Friday lunch contract with a law firm, all from referrals and past clients she contacted in her \"three emails a day\" routine. Karabo also noticed something she had not expected: with no client above 15% of revenue, she felt less anxious about any single relationship. The gap was not fully closed, but the business was healthier and so was she.`,
            },
            {
              type: "text",
              md: `It is also worth recognising that some setbacks are signals, not just bumps. If the same problem keeps recurring, if the market has fundamentally changed or if you have lost the desire to run the business, the resilient choice may be to change direction: a new model, a new market, selling, or closing in an orderly way. Resilience is not the same as refusing to stop. Closing a business that is no longer viable, carefully and honestly, is a legitimate and often wise decision, and many successful owners have done it before building something better.`,
            },
            {
              type: "scenario",
              title: "Freezing after the fall",
              situation: `Two months after the lost contract, Karabo notices she has been avoiding calling a large hospital group that a friend introduced. Each time she picks up the phone, she thinks: \"What if they ask about our corporate references and the big client we lost?\"`,
              question: "What is the most useful way forward?",
              options: [
                {
                  text: "Wait until she has replaced the lost revenue and feels more confident before approaching big organisations.",
                  quality: "poor",
                  feedback:
                    "Waiting to feel confident usually means waiting indefinitely, because confidence comes from action. Meanwhile the warm introduction goes cold.",
                },
                {
                  text: "Prepare a short, honest answer about the lost client (a procurement policy change, not a quality issue, with a reference from that client if possible), then make the call this week.",
                  quality: "best",
                  feedback:
                    "Preparing for the feared question shrinks it. The truth is reassuring: the contract ended because of policy, not performance. Asking the former client for a reference turns the setback into evidence of quality. Then the call is just a small step she can take.",
                },
                {
                  text: "Ask her operations lead to make the call instead so that she doesn't have to face the question.",
                  quality: "ok",
                  feedback:
                    "Delegating sales calls can be a good idea in general, but here the introduction was made to Karabo, and avoiding it reinforces her fear. Facing it with a prepared answer is more likely to rebuild her confidence.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fr-m2-next-step",
              prompt: "Is there a task you have been avoiding since a setback? What is the smallest possible next step you could take on it this week?",
            },
            {
              type: "takeaways",
              items: [
                "Confidence is rebuilt through action and evidence, not by waiting to feel ready.",
                "Break big recovery goals into steps small enough to start today.",
                "Keep a weekly record of what is working to counter the stress-driven focus on threats.",
                "Sometimes resilience means changing direction or closing well, not refusing to stop.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "fr-q2-1",
          prompt: "A key supplier collapses on Monday morning. By lunchtime, the owner is considering retrenching three staff and raising all prices by 20%. What does the stabilise, analyse, decide approach suggest?",
          options: [
            "Make both decisions now, because speed is everything in a crisis",
            "Secure supply for this week's commitments, work out the real impact over the next few months, and make big decisions once the facts are clear",
            "Do nothing for a month until emotions have settled",
            "Ask staff to vote on which option to take",
          ],
          correctIndex: 1,
          explanation:
            "Stabilise what is urgent (this week's supply), analyse the real impact, then decide. Irreversible decisions made in the first hours are often regretted, but doing nothing for a month ignores genuine urgency.",
        },
        {
          id: "fr-q2-2",
          prompt: "In a learning review after a missed delivery, which question is most useful?",
          options: [
            "Who was responsible for the delivery schedule?",
            "Why did the driver not try harder?",
            "What made it easy for this delay to go unnoticed until it was too late?",
            "How much should we deduct from the team's bonus?",
          ],
          correctIndex: 2,
          explanation:
            "Learning reviews look for system and information causes, which reveal fixes that protect every future delivery. Questions about who to blame or punish encourage people to hide problems.",
        },
        {
          id: "fr-q2-3",
          prompt: "An owner chose a reputable supplier after checking references, but the supplier went out of business and the order was lost. How should the owner judge the decision?",
          options: [
            "It was a bad decision because the outcome was bad",
            "It was a good decision because suppliers are never the owner's responsibility",
            "It cannot be judged at all",
            "By whether it was reasonable given what was known or could reasonably have been found out at the time",
          ],
          correctIndex: 3,
          explanation:
            "Good decisions can have bad outcomes. Judging only by outcome leads to unfair self-blame or false confidence. The right test is whether the decision was sound given the information reasonably available, which may still reveal lessons (for example, about having a backup supplier).",
        },
        {
          id: "fr-q2-4",
          prompt: "After a failed product launch, a founder has stopped making sales calls. Which approach best rebuilds momentum?",
          options: [
            "Set a small, specific daily action, such as contacting two past customers, and track what comes of it",
            "Take a long break from sales until the feeling passes",
            "Redesign the entire brand before speaking to anyone",
            "Wait for customers to come back on their own",
          ],
          correctIndex: 0,
          explanation:
            "Confidence returns through action and evidence. Small, specific steps are easy to start and produce results that rebuild belief. Waiting or overhauling everything first delays the evidence that would restore confidence.",
        },
      ],
    },
    // MODULE 3
    {
      id: "m3-decisions-and-energy",
      title: "Decisions, Health and Recovery",
      summary:
        "Owners make an enormous number of decisions, and judgement suffers when you are tired, overloaded and never off duty. This module shows you how to make fewer, better decisions and how to protect the sleep, health and time off that keep your thinking clear.",
      lessons: [
        {
          id: "m3-decision-fatigue",
          title: "Decision fatigue: fewer, better decisions",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Count the decisions an owner makes in a normal day: which supplier, what to quote, whether to approve a staff member's leave, how to respond to a complaint, whether to take a call, what to post on social media, whether to chase an invoice today or tomorrow. In a small business, almost every question eventually lands on the owner's desk.

Many people notice that the quality of their choices drops after a long day of decisions. They become more likely to put things off, go with the default, say yes to make a problem go away or make impulsive calls. Researchers have debated exactly how strong and universal this "decision fatigue" effect is, so treat it as a useful observation rather than a law. But the practical lesson holds: **important decisions deserve your best hours, and routine decisions should not need you at all.**

There are three ways to reduce the load: make fewer decisions, make routine ones automatic, and schedule the big ones.`,
            },
            {
              type: "framework",
              title: "Four tools to cut the decision load",
              steps: [
                { name: "Defaults", description: "Decide once, then repeat. A standard menu package for corporate lunches, standard payment terms, a fixed day for paying suppliers, the same breakfast every weekday. Each default removes dozens of future decisions." },
                { name: "Rules", description: "Write a simple rule for recurring choices so that you (or your team) can apply it without deliberating. \"Discounts above 10% need my approval; anything below, the sales lead decides.\" \"We don't take events under 30 guests on Saturdays.\"" },
                { name: "Delegated authority", description: "Give staff the authority to decide within clear limits. \"Lindiwe can approve refunds up to R1 500 and replacement stock up to R3 000 without asking me.\" Every limit you set is a category of decision you no longer make." },
                { name: "Decision windows", description: "Batch decisions that are not urgent into set times, for example a Tuesday and Thursday slot for approvals, rather than handling each one the moment it appears. Make big strategic decisions in the morning or after rest, not at 10pm." },
              ],
            },
            {
              type: "text",
              md: `A useful exercise is to log every decision you make for two or three working days. Then sort the list into three groups:

- **Only I should make this:** strategic direction, major hires, big contracts, pricing strategy.
- **Someone else could decide with a clear rule or limit:** routine purchases, small refunds, scheduling, standard quotes.
- **Should be a default:** things that are decided the same way every time anyway.

Most owners find that a large share of their daily decisions fall into the second and third groups. Moving them out is one of the most effective ways to protect your energy for the decisions that matter. The course Systems & Delegation covers how to document processes and hand over authority in detail, and Time & Focus for Owners covers how to protect time for the decisions that stay with you.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Late-night decisions",
              md: `Notice when you make your biggest decisions. Many owners only get time to think at night, after the day's demands have passed, which is exactly when they are most tired. A simple rule helps: unless it is genuinely urgent, no significant decision (hiring, firing, major spending, ending a relationship with a client or partner) is finalised after 9pm. Write it down, sleep on it and confirm it in the morning.`,
            },
            {
              type: "scenario",
              title: "Forty WhatsApps before lunch",
              situation: `Karabo logs her decisions for three days. On a typical day she answers around 40 staff questions, most on WhatsApp: \"Can we use the other supplier for tomatoes?\", \"The client wants to add five guests, is that OK?\", \"Can I swap my shift with Thabo?\" By evening she is too drained to work on her plan to win new corporate clients.`,
              question: "What change would reduce her decision load most effectively?",
              options: [
                {
                  text: "Answer faster so the questions are cleared sooner.",
                  quality: "poor",
                  feedback:
                    "Answering faster keeps every decision on her plate and trains the team to ask even more. The volume is the problem, not her speed.",
                },
                {
                  text: "Ask staff to stop messaging her during the day and save questions for a weekly meeting.",
                  quality: "ok",
                  feedback:
                    "Batching helps, but some of these questions are genuinely time-sensitive, and making staff wait a week will cause problems on events. Without rules or authority, the decisions still all end up with her.",
                },
                {
                  text: "Turn the most common questions into rules and delegated limits, for example approved backup suppliers, guest changes up to 10% approved by the operations lead, shift swaps agreed between staff and logged, and keep only exceptions for herself.",
                  quality: "best",
                  feedback:
                    "This removes whole categories of decision permanently. Staff get faster answers, Karabo's day frees up for the work only she can do, and the team grows in capability. She can review the rules after a month and adjust the limits.",
                },
              ],
            },
            {
              type: "scenario",
              title: "The 10pm partnership offer",
              situation: `At 10pm on a Thursday, after a 14-hour event day, Karabo gets a call from a venue owner offering an exclusive catering partnership. It would mean committing to a minimum of eight events a month at a fixed price per head. He wants an answer by Friday lunchtime because \"another caterer is interested\".`,
              question: "What is the wisest response?",
              options: [
                {
                  text: "Accept on the spot. Exclusive deals don't come often and she needs the revenue.",
                  quality: "poor",
                  feedback:
                    "A significant long-term commitment, decided while exhausted and under artificial time pressure, is a recipe for regret. The fixed price per head might not cover her costs, and eight events a month could overwhelm her team.",
                },
                {
                  text: "Thank him, say she is very interested, and tell him she will review the numbers in the morning and come back to him by noon with an answer or questions.",
                  quality: "best",
                  feedback:
                    "This respects his deadline while giving Karabo a few rested hours to check the price per head against her costs and capacity. If he will not allow a night's sleep for a commitment this size, that is useful information about the partnership.",
                },
                {
                  text: "Decline, because she has a rule about not making decisions after 9pm.",
                  quality: "ok",
                  feedback:
                    "The rule is about not finalising decisions late at night, not about refusing opportunities. Declining outright may lose a good deal. The point is to defer the decision to the morning, not to say no.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Owners face a huge volume of decisions, and judgement tends to suffer when you are tired and overloaded.",
                "Cut the load with defaults, rules, delegated authority and decision windows.",
                "Log your decisions for a few days; most can be delegated or turned into defaults.",
                "Avoid finalising significant decisions late at night or under artificial time pressure.",
              ],
            },
          ],
        },
        {
          id: "m3-health-sleep-time-off",
          title: "Protecting health, sleep and time off",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Owners tend to treat sleep, exercise and time off as rewards to be earned once the work is done. The trouble is that in a small business the work is never done. If rest only happens when everything is finished, it never happens.

A better way to see it: recovery is part of the job. Professional athletes schedule rest days because performance depends on recovery. Your "performance" (judgement, patience, creativity, the ability to handle a difficult client) depends on it too.

Three foundations matter most, and none of them require expensive gym memberships or wellness retreats.`,
            },
            {
              type: "framework",
              title: "Three foundations of recovery",
              steps: [
                { name: "Sleep", description: "Public-health guidance is that most adults need at least seven hours of sleep a night. Regular sleep and wake times, a wind-down period without screens, and keeping work messages out of the bedroom all help. If you regularly wake at 3am with your mind racing, keeping a notebook by the bed to write down worries can help you let them go until morning. Persistent sleep problems are worth discussing with a doctor." },
                { name: "Movement", description: "Regular physical activity is one of the best-supported ways to manage stress and improve mood and sleep. It does not need to be elaborate: a daily walk, a weekly game of soccer, a short morning routine. Schedule it like a client meeting, because if it is optional it will be the first thing dropped." },
                { name: "Real time off", description: "At least one day a week fully away from the business, and longer breaks a few times a year. Time off only works if you actually disconnect: checking emails from the beach is not a holiday. That requires preparation, which is covered below." },
              ],
            },
            {
              type: "text",
              md: `**Why owners struggle to take time off.** The usual reasons are practical: nobody else knows how to handle things, clients expect the owner, and something always seems to go wrong the moment you leave. These are real, but they are also symptoms of a business that depends too heavily on one person, which is a business risk in itself. If you were in hospital for two weeks, what would happen? Preparing for time off is really preparing for that.

**Preparing to be away:**

1. **Choose the dates early** and put them in the diary as firmly as a client booking. Tell clients and staff well in advance.
2. **Write a short handover:** what is coming up, who decides what and what to do if a common problem occurs.
3. **Give someone authority** to make decisions within clear limits while you are away (see delegated authority in the previous lesson).
4. **Define a true emergency.** Agree on what justifies contacting you (a serious safety incident, a client threatening to cancel a major contract) and what can wait.
5. **Set an out-of-office message** on email and an away message on WhatsApp Business, pointing people to your stand-in.

Start small if necessary. A fully disconnected Sunday is a good first step. Then a long weekend. Each successful break builds trust that the business can survive without you, and shows you where the gaps are.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Boundaries on the phone",
              md: `For many South African owners, WhatsApp is the business. That makes it hard to switch off. Some practical boundaries: use a separate number or the WhatsApp Business app for work so that personal and business chats are not mixed; set an away message outside business hours; turn off notifications for work chats in the evening; and tell regular clients your response hours. Most clients accept clear hours far more readily than owners expect.`,
            },
            {
              type: "scenario",
              title: "The holiday that keeps getting postponed",
              situation: `Karabo has promised her family a week at the coast in December for two years running and cancelled both times because of year-end functions. This year Tumelo says: \"If it doesn't happen this time, I'm going with the kids without you.\" December is Kasi Fresh's busiest month.`,
              question: "What is the best plan?",
              options: [
                {
                  text: "Go in December and take her laptop so she can manage events remotely every evening.",
                  quality: "poor",
                  feedback:
                    "Managing a peak month remotely from the beach means she gets neither a real break nor proper control of the business. Her family gets a distracted parent and the team gets a part-time manager. It is the worst of both options.",
                },
                {
                  text: "Book a week in the first half of January, the quiet period, tell her family and clients now, and prepare her operations lead to run the business with clear authority and an agreed emergency rule.",
                  quality: "best",
                  feedback:
                    "This makes the break real and realistic. January is quiet, so the risk is low; booking now makes it firm; and the handover and authority give her a genuine chance to disconnect. It also develops Lindiwe and tests the business's ability to run without Karabo.",
                },
                {
                  text: "Explain to her family that the business needs her this year and promise next year will be different.",
                  quality: "ok",
                  feedback:
                    "The business pressure is real, but this is the third postponement and her family's patience is wearing thin. Without a firm, alternative date and a plan, \"next year\" is likely to repeat the pattern.",
                },
              ],
            },
            {
              type: "scenario",
              title: "Exercise or the proposal?",
              situation: `It is 6am. Karabo has a tender proposal due at 5pm and has blocked 6am to 7am for her walking group, which she restarted last month. She is tempted to skip it and get an extra hour on the proposal.`,
              question: "What should she do?",
              options: [
                {
                  text: "Skip the walk this time. The tender matters more and she can walk next week.",
                  quality: "ok",
                  feedback:
                    "Occasionally skipping is not a disaster, and if the proposal genuinely needs the hour it may be justified. The risk is that \"just this time\" becomes the norm, which is how exercise disappears for most owners. If she skips, she should be honest about why and protect the next session.",
                },
                {
                  text: "Go for the walk, then work on the proposal with a clearer head, and look at whether other tasks today can move instead.",
                  quality: "best",
                  feedback:
                    "One hour of exercise usually costs less than it seems: she is likely to work more effectively afterwards. Moving lower-value tasks today protects both the proposal and the habit she is rebuilding.",
                },
                {
                  text: "Cancel the walking group permanently. With a business to run, she can't afford to commit to it.",
                  quality: "poor",
                  feedback:
                    "This treats recovery as optional, which is exactly the pattern that led to her warning signs earlier in the year. Regular movement is one of the best-supported ways to manage stress.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fr-m3-recovery",
              prompt: "Which of the three foundations (sleep, movement, real time off) is weakest for you right now? What is one specific change you will make in the next two weeks?",
            },
            {
              type: "takeaways",
              items: [
                "Recovery is part of the job, not a reward for finishing the work.",
                "Most adults need at least seven hours of sleep; regular routines and keeping work out of the bedroom help.",
                "Regular movement is one of the best-supported ways to manage stress; schedule it like a meeting.",
                "Plan time off early, hand over with clear authority and define what counts as an emergency.",
                "A business that cannot run without you for a week is a risk; preparing for time off reduces it.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "fr-q3-1",
          prompt: "A bakery owner is asked about 25 times a day whether staff can give a free item to a regular customer. What is the best way to reduce this decision load?",
          options: [
            "Ban all free items so the question never comes up",
            "Answer every request personally to stay in control",
            "Set a rule and a limit, for example staff may give one free item per regular customer per week up to R30, and log it",
            "Ask staff to save the questions for the end of the day",
          ],
          correctIndex: 2,
          explanation:
            "A clear rule with a limit removes a recurring decision while keeping control through the log. Banning the practice may harm customer goodwill, and batching to the end of the day doesn't work for decisions needed on the spot.",
        },
        {
          id: "fr-q3-2",
          prompt: "Why is it unwise to finalise a major commitment at 11pm after a long working day?",
          options: [
            "Contracts signed at night are not legally valid",
            "Tiredness tends to reduce judgement, making regrettable or impulsive decisions more likely",
            "Clients prefer to receive answers during office hours",
            "It is never wise to make decisions quickly",
          ],
          correctIndex: 1,
          explanation:
            "Fatigue tends to make people more impulsive or more likely to accept defaults. Sleeping on major decisions is a simple safeguard. Quick decisions are fine for routine matters; the issue is big decisions made while depleted.",
        },
        {
          id: "fr-q3-3",
          prompt: "An owner says he can't take a week's leave because nobody else knows how to run things. What does this most clearly indicate?",
          options: [
            "He should never take leave until he retires",
            "His staff are not capable",
            "Leave is unnecessary for owners who enjoy their work",
            "The business depends too heavily on one person, which is a risk to address with handovers, documented processes and delegated authority",
          ],
          correctIndex: 3,
          explanation:
            "If the business cannot run for a week without the owner, it is vulnerable to illness or emergency too. Preparing for leave, through handovers and authority limits, reduces that risk and makes real rest possible.",
        },
        {
          id: "fr-q3-4",
          prompt: "Which approach to time off is most likely to give an owner genuine recovery?",
          options: [
            "Booking dates well ahead, handing over with clear authority to a stand-in and agreeing what counts as an emergency",
            "Taking leave at short notice when things feel quiet and checking messages each evening",
            "Taking leave only when sick",
            "Working remotely from a holiday destination",
          ],
          correctIndex: 0,
          explanation:
            "Recovery requires real disconnection, which depends on preparation: firm dates, a handover, delegated authority and an emergency rule. Checking in every evening or working remotely keeps the mind on the business.",
        },
      ],
    },
    // MODULE 4
    {
      id: "m4-support-and-money",
      title: "Support, Money and Getting Help",
      summary:
        "Nobody should carry a business alone. This module helps you build a support system of peers, mentors, advisors and family with sensible boundaries, take the edge off money stress by separating personal and business finances and building a personal runway, and recognise when it is time to speak to a professional.",
      lessons: [
        {
          id: "m4-support-system",
          title: "Building your support system",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Isolation is one of the biggest pressures owners face, and one of the most fixable. A good support system does not happen by accident; it is built deliberately, the same way you would build a customer base. It also needs variety, because different people help with different things.`,
            },
            {
              type: "framework",
              title: "Four layers of support",
              intro: "Aim to have at least one person in each layer.",
              steps: [
                { name: "Peers", description: "Other owners at a similar stage, who understand the pressures because they face them too. Local business chambers, industry associations, enterprise development programmes and informal owner groups (even a monthly breakfast with three other owners) all work. Peers are best for normalising your experience and sharing practical solutions." },
                { name: "Mentors", description: "Someone further along, who has built a business or worked in your industry, and who can offer perspective and challenge your thinking. A mentor relationship can be formal or simply a coffee every couple of months with someone you respect. Be specific about what you want help with." },
                { name: "Professional advisors", description: "Your accountant or bookkeeper, an attorney, a banker, perhaps a business coach. Advisors bring expertise you do not have and, importantly, an objective view of the numbers and risks. Many owners use their accountant only at year end, missing the value of a quarterly conversation." },
                { name: "Family and friends", description: "The people who care about you rather than the business. They provide emotional support and a life outside work. They are not a replacement for advisors, and they need boundaries to protect the relationship from being swallowed by the business." },
              ],
            },
            {
              type: "text",
              md: `**Family boundaries.** In many small businesses, family is closely involved: a spouse who helps with the books, a sibling who works in the business, parents who lent start-up money, a household that relies on the business's income. That involvement is often a great strength, but without boundaries the business can consume every family conversation and relationship.

Some practical boundaries that owners find helpful:

- **A "business talk" window.** Agree on a regular time, say Sunday evening for 30 minutes, to talk about the business and its effect on the household. Outside that window, the default is not to discuss it unless something urgent comes up.
- **Phone-free family times**, such as meals or the school run.
- **Clear roles** for family members who work in the business, written down as you would for any employee, so that disagreements at work don't become arguments at home and vice versa.
- **Written terms for family money.** If family members have lent or invested money, agree in writing whether it is a loan or equity, when and how it will be repaid, and what happens if the business struggles. Ambiguity about family money is a common source of long-term conflict.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Ask for specific help",
              md: `People are often willing to help but don't know how. \"Can you mentor me?\" is a big, vague ask. \"I'm deciding whether to take on a second premises; could I buy you coffee and get your view for half an hour?\" is specific, time-limited and easy to say yes to. Many good mentor relationships start with one specific question.`,
            },
            {
              type: "scenario",
              title: "Karabo's support map",
              situation: `When Karabo maps her support system, she finds: family (husband, sister) strong; professional advisors limited to a bookkeeper who captures transactions monthly; no mentor; no other owners she talks to regularly. Her sister, who runs a hair salon, has been hearing about the business crisis almost every evening.`,
              question: "Where should Karabo focus first?",
              options: [
                {
                  text: "Rely more on her sister, since she is also a business owner and understands.",
                  quality: "ok",
                  feedback:
                    "Her sister is a valuable peer and family support, but leaning on one person for everything risks straining the relationship and gives Karabo only one perspective. She needs to spread the load across more people.",
                },
                {
                  text: "Join a local owners' group or chamber for peer support, and ask her bookkeeper or an accountant for a quarterly review of the numbers, so the support is spread across layers.",
                  quality: "best",
                  feedback:
                    "This fills the two most obvious gaps (peers and professional advice) and eases the load on her family. Peers help normalise the experience, and a regular review of the numbers with an advisor gives objectivity on the hardest money questions.",
                },
                {
                  text: "Hire an expensive business coach to cover everything at once.",
                  quality: "poor",
                  feedback:
                    "A coach can be valuable, but one paid relationship does not replace peers, financial advice and family support, and a large new expense in a cash-tight year adds to money stress. Low-cost options like peer groups and better use of her existing bookkeeper come first.",
                },
              ],
            },
            {
              type: "scenario",
              title: "The family loan nobody wrote down",
              situation: `Three years ago Karabo's uncle lent her R60 000 to buy catering equipment. Nothing was written down. At a family gathering he remarks loudly that \"some people forget who helped them\" and asks when he will be repaid. Karabo had understood it as a flexible loan to be repaid \"when the business is doing well\".`,
              question: "What is the best way to handle this?",
              options: [
                {
                  text: "Arrange a private conversation, acknowledge the loan and her gratitude, propose a realistic written repayment plan based on what the business can afford, and agree on it together.",
                  quality: "best",
                  feedback:
                    "This addresses the real issue (unclear terms) calmly and privately, honours the relationship and replaces ambiguity with a written agreement. A realistic plan also protects the business's cash flow, which in turn protects the repayments.",
                },
                {
                  text: "Repay the full R60 000 immediately from the business account to end the tension, even though cash is tight.",
                  quality: "poor",
                  feedback:
                    "Ending the tension at the cost of a cash crisis could put the business, the staff and her household at risk. A realistic, agreed plan resolves the issue without creating a new one.",
                },
                {
                  text: "Respond at the gathering that it was always understood to be flexible and she will pay when she can.",
                  quality: "ok",
                  feedback:
                    "Her understanding may well be fair, but a public exchange at a family event is likely to escalate things. The conversation needs to happen privately and end with written terms.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Build support deliberately across four layers: peers, mentors, professional advisors and family.",
                "Peers normalise your experience; mentors give perspective; advisors give objectivity; family gives care.",
                "Set boundaries so the business does not consume family life: business-talk windows, phone-free times, clear roles.",
                "Put family loans and investments in writing to prevent long-term conflict.",
              ],
            },
          ],
        },
        {
          id: "m4-money-stress",
          title: "Managing money stress",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Money is one of the biggest drivers of stress for owners, and much of that stress comes not from how much money there is but from **not knowing**. When personal and business money are mixed, when the owner takes whatever is left over and when there is no buffer, every bad week in the business feels like a threat to the household. Three structural changes reduce that stress significantly.

**1. Separate personal and business finances.** Use a separate business bank account for all business income and expenses, and pay yourself from it into your personal account. If you trade through a company, this separation is also important legally and for tax, because the company is a separate person from you. Even a sole proprietor benefits enormously from clean separation: you can see what the business actually earns, your bookkeeping becomes far simpler and you stop wondering whether you can afford groceries this week.

**2. Pay yourself predictably.** Instead of taking whatever is left at month end, set a fixed amount you pay yourself on a fixed date, at a level the business can sustain in an ordinary month. In a good month, the surplus stays in the business as a buffer (or is paid out as a bonus once the buffer is healthy). In a poor month, the buffer covers your salary. A predictable income is one of the most effective ways to calm household money stress.

**3. Build a personal runway.** Your personal runway is the number of months your household could cover its essential costs if the business paid you nothing. It is a measure of how much financial shock you can absorb.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "General education, not financial or tax advice",
              md: `This lesson gives general guidance on organising personal and business money. It is not financial, tax or legal advice. How you pay yourself (salary, director's fees, dividends or drawings), and the tax consequences, depend on your business structure and circumstances. Speak to a registered tax practitioner or accountant before changing how you draw money from your business. SA Tax for Small Business and Bookkeeping for Owners cover these topics in more depth.`,
            },
            {
              type: "text",
              md: `**Calculating your personal runway.** Add up your essential monthly household costs, the things you would still pay if you cut back hard: housing, transport, school fees, food, medical aid, insurance and debt repayments. Leave out discretionary spending such as eating out and holidays. Then divide your accessible savings (cash you could actually use, not retirement funds) by that monthly figure.

**Personal runway (months) = accessible personal savings ÷ essential monthly household costs**

Karabo's numbers looked like this:`,
            },
            {
              type: "table",
              caption: "Karabo's essential monthly household costs",
              headers: ["Item", "Monthly amount"],
              rows: [
                ["Bond repayment", "R9 500"],
                ["Car repayment and fuel", "R4 800"],
                ["School fees", "R3 200"],
                ["Groceries and household", "R6 500"],
                ["Medical aid", "R2 600"],
                ["Insurance and other essentials", "R1 400"],
                ["**Total essentials**", "**R28 000**"],
              ],
            },
            {
              type: "text",
              md: `Karabo had **R56 000** in accessible savings, so her personal runway was **R56 000 ÷ R28 000 = 2 months**. Until she did this calculation, her money worry was a vague dread. Afterwards it was a specific, manageable problem: two months is thin, and she wanted at least three, ideally six.

She also realised she had been paying herself irregularly: some months R40 000, some months R15 000, depending on what was left. Working with her bookkeeper, she looked at the business's ordinary months and set a **fixed monthly salary of R32 000**: R28 000 to cover essentials and **R4 000 a month into savings**. At that rate, her savings would grow from R56 000 to **R84 000, three months of runway, in seven months** (R28 000 ÷ R4 000 = 7). Any surplus in good months stays in the business account as a buffer that protects her salary in poor months.

Nothing about the business changed that day, but Karabo said she slept better that week than she had in months. She knew exactly where she stood and what she was working towards.`,
            },
            {
              type: "framework",
              title: "Five steps to calmer money",
              steps: [
                { name: "Separate", description: "One business account for business money, one personal account for personal money. No paying personal bills from the business account or vice versa." },
                { name: "Measure", description: "List your essential monthly household costs and calculate your personal runway." },
                { name: "Set a salary", description: "Choose a fixed amount the business can sustain in an ordinary month, paid on a fixed date. Take advice on the most appropriate way to pay yourself for your structure." },
                { name: "Build buffers", description: "Build both a personal runway (start with three months, work towards six) and a business cash buffer, so neither has to rescue the other in a bad month." },
                { name: "Review monthly", description: "A 20-minute monthly look at both sets of numbers keeps vague worry from returning. Talk to your partner if household finances are shared." },
              ],
            },
            {
              type: "scenario",
              title: "A good month",
              situation: `In October, thanks to two big year-end functions, Kasi Fresh has R70 000 more in the bank than in an ordinary month. Karabo's personal runway is still only about two and a half months. She is tempted to pay herself an extra R50 000 to book a family holiday and replace the old car.`,
              question: "What is the most sensible approach?",
              options: [
                {
                  text: "Take the R50 000. She has worked hard all year and deserves it.",
                  quality: "poor",
                  feedback:
                    "She has certainly earned a reward, but spending most of a one-off surplus leaves both the business and her household thin. October is followed by a quiet January, and one good month is not a trend.",
                },
                {
                  text: "Leave most of the surplus in the business as a buffer, check with her bookkeeper what an appropriate, tax-sensible bonus would be, and put most of any bonus into her personal savings, keeping a modest amount for a family treat.",
                  quality: "best",
                  feedback:
                    "This balances reward with resilience. It strengthens both buffers, takes advice on how to pay herself properly and still recognises the good month with something for the family. Next time a bad month comes, both the business and the household will be better placed.",
                },
                {
                  text: "Leave every cent in the business. Owners should never take extra money out.",
                  quality: "ok",
                  feedback:
                    "Building the business buffer is wise, but her personal runway also matters to her stress and her household's security. A planned, modest bonus into savings can be a sensible use of a genuine surplus once the business buffer is adequate.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fr-m4-runway",
              prompt: "Calculate your own personal runway: essential monthly costs and accessible savings. How many months do you have, and what monthly amount would get you to three months within a year?",
            },
            {
              type: "takeaways",
              items: [
                "Much money stress comes from not knowing; clear structures reduce it.",
                "Separate personal and business finances completely.",
                "Pay yourself a fixed amount on a fixed date at a level the business can sustain, and take advice on how to do it for your structure.",
                "Personal runway = accessible savings ÷ essential monthly household costs; aim for at least three months, ideally six.",
                "Leave good-month surpluses mostly in buffers rather than spending them.",
              ],
            },
          ],
        },
        {
          id: "m4-professional-help",
          title: "Knowing when to get professional help",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Everything in this course so far is self-management: noticing the signs, reducing the load, building support and structures. These habits make a real difference, but they have limits. Some situations need professional help, and recognising that is a sign of good judgement, not weakness. You would not try to fix a serious legal dispute or a tax audit alone; your mental health deserves the same seriousness.

Consider speaking to a doctor, psychologist, counsellor or social worker if:

- Low mood, anxiety, irritability or hopelessness has lasted for more than a couple of weeks and is not lifting despite changes you have made.
- You are struggling to function: getting out of bed, concentrating, making decisions or looking after yourself.
- Your sleep, appetite or energy have changed significantly for weeks.
- You are using alcohol, other substances, gambling or other behaviours to cope, and finding it hard to stop.
- People close to you are telling you they are worried about you.
- You have any thoughts of harming yourself, or that others would be better off without you. **This needs help today.**`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Where to get help in South Africa",
              md: `- **Your GP or a clinic** is a good first step: they can assess you and refer you to a psychologist or psychiatrist if needed.
- **Medical aid:** many schemes include some mental health benefits or helplines; check your plan.
- **The South African Depression and Anxiety Group (SADAG)** offers free telephone support and referrals. At the time of writing (2026), SADAG lists a **24-hour Suicide Crisis Helpline on 0800 567 567** and an office line on **011 234 4837** (8am to 8pm). Check **sadag.org** for current numbers and its other helplines.
- **If you or someone else is in immediate danger**, contact emergency services or go to the nearest hospital emergency unit.

This course does not provide medical or psychological advice.`,
            },
            {
              type: "text",
              md: `**Common barriers, and why they shouldn't stop you.**

- *"I can't afford it."* Free helplines exist, some medical aids cover consultations, and many psychologists and community organisations offer reduced rates. A burnt-out owner also costs the business far more than a few sessions.
- *"I don't have time."* Many practitioners offer online or telephone sessions and early or late appointments. Compare an hour a week with the hours lost to poor sleep, rumination and slow decisions.
- *"Owners are supposed to be strong."* The most resilient owners are usually the ones who get help early. Talking to a professional is a practical step, like seeing a physiotherapist for an injury.
- *"People will think less of me."* What you discuss with a health professional is confidential. You decide who else, if anyone, needs to know.

**Supporting staff, too.** As an employer, the same applies to your team. You do not need to become their counsellor, but noticing when someone is struggling, asking how they are and pointing them towards help (and being flexible where you can) builds loyalty and protects the business. Keep anything a staff member tells you about their health confidential.`,
            },
            {
              type: "scenario",
              title: "Lindiwe is not herself",
              situation: `Karabo notices that Lindiwe, her usually upbeat operations lead, has been withdrawn for a month, has made several uncharacteristic mistakes and recently burst into tears over a minor scheduling issue. Lindiwe mentions in passing that she is \"not sleeping at all\" since a family bereavement.`,
              question: "What is the best response from Karabo as her employer?",
              options: [
                {
                  text: "Address the mistakes formally so standards don't slip, and leave her personal life out of it.",
                  quality: "poor",
                  feedback:
                    "The mistakes are clearly linked to what Lindiwe is going through. A formal warning now is likely to deepen her distress and damage trust, and does nothing to address the cause. Performance can be discussed later, with compassion and support in place.",
                },
                {
                  text: "Have a private, kind conversation: say what she has noticed without judgement, ask how Lindiwe is doing, offer practical flexibility such as adjusted duties or time off where possible, and encourage her to speak to her doctor or a support service like SADAG.",
                  quality: "best",
                  feedback:
                    "This is caring and practical. Karabo does not need to counsel her; she needs to notice, listen, offer reasonable flexibility and point to professional help. Keeping the conversation confidential protects Lindiwe's dignity and their working relationship.",
                },
                {
                  text: "Offer to be Lindiwe's counsellor and talk through her grief with her every day after work.",
                  quality: "ok",
                  feedback:
                    "Karabo's care is genuine, but becoming an employee's counsellor blurs boundaries and is not a substitute for professional support. It would also add to Karabo's own load. Listening, flexibility and a referral are more appropriate.",
                },
              ],
            },
            {
              type: "reflection",
              key: "fr-m4-commitment",
              prompt: "Write down two commitments you will make after this course: one change to protect your wellbeing and one person or service you will contact for support. When will you do each?",
            },
            {
              type: "takeaways",
              items: [
                "Self-management helps, but some situations need professional support; recognising that is good judgement.",
                "Seek help if low mood or anxiety persists for weeks, you struggle to function, or you have any thoughts of self-harm (which need help today).",
                "Start with a GP or clinic; check medical aid benefits; SADAG offers free South African helplines.",
                "As an employer, notice, listen, offer reasonable flexibility and point staff to help, while keeping it confidential.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "fr-q4-1",
          prompt: "An owner's essential monthly household costs are R24 000 and her accessible savings are R60 000. What is her personal runway?",
          options: [
            "2 months",
            "2.5 months",
            "4 months",
            "6 months",
          ],
          correctIndex: 1,
          explanation:
            "Personal runway = accessible savings ÷ essential monthly costs = R60 000 ÷ R24 000 = 2.5 months.",
        },
        {
          id: "fr-q4-2",
          prompt: "A plumber pays his personal bills straight from the business account and takes whatever is left at month end. What is the most valuable first change?",
          options: [
            "Open a second business account for savings",
            "Stop paying himself until the business is bigger",
            "Separate business and personal accounts and pay himself a fixed, sustainable amount on a fixed date",
            "Ask his customers to pay in cash",
          ],
          correctIndex: 2,
          explanation:
            "Separation and a predictable salary give clarity on what the business really earns and what the household can rely on, which is the foundation of calmer money. The method of paying himself should be confirmed with a tax practitioner.",
        },
        {
          id: "fr-q4-3",
          prompt: "Which support layer is best placed to give an owner an objective view of whether the business can afford a second branch?",
          options: [
            "A close friend who is very supportive",
            "A family member who works in the business",
            "Other owners in a social chat group",
            "A professional advisor such as an accountant who knows the numbers",
          ],
          correctIndex: 3,
          explanation:
            "Family and friends give care and peers share experience, but a professional advisor brings expertise and objectivity on financial decisions. A good support system uses each layer for what it does best.",
        },
        {
          id: "fr-q4-4",
          prompt: "An owner tells a peer that for weeks he has felt hopeless and that his family \"would be better off without me\". What should happen?",
          options: [
            "He should get help today, for example from a crisis helpline such as SADAG's, his doctor or emergency services, and the peer should encourage and support that",
            "He should take a long weekend and see how he feels",
            "He should try the decision-fatigue tools in this course first",
            "The peer should keep the conversation private and not raise it again",
          ],
          correctIndex: 0,
          explanation:
            "Thoughts that others would be better off without you are a sign that someone needs help urgently, not self-help tools or a rest. Encouraging contact with a crisis line, doctor or emergency services the same day is the right response.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fr-final-1",
        prompt: "A founder used to love her clients and now finds them irritating, feels her work makes no difference and is exhausted all the time. Which description fits best?",
        options: [
          "The three dimensions of burnout described by the WHO: exhaustion, cynicism or mental distance, and reduced effectiveness",
          "Normal pressure that will improve after one weekend off",
          "A sign she chose the wrong industry",
          "Decision fatigue only",
        ],
        correctIndex: 0,
        explanation:
          "Exhaustion, growing cynicism about work and a sense of reduced effectiveness together match the WHO's description of burnout. It calls for real changes and, if it persists, professional support.",
      },
      {
        id: "fr-final-2",
        prompt: "On the day a big contract is cancelled, an owner wants to retrench half the staff \"to be safe\". The contract has a 60-day notice period. What is the best first step?",
        options: [
          "Retrench immediately, because delay only makes it worse",
          "Stabilise and analyse: confirm the notice period, calculate the real monthly impact and options, then decide",
          "Ignore the cancellation until the 60 days are up",
          "Cut prices across the board to win new clients quickly",
        ],
        correctIndex: 1,
        explanation:
          "Stabilise, analyse, decide. The notice period gives time to understand the real impact and find new work. Retrenching on day one may destroy capacity the business needs to recover, while ignoring the problem wastes the window.",
      },
      {
        id: "fr-final-3",
        prompt: "In a learning review after a client was double-booked, which finding is most useful?",
        options: [
          "Our admin assistant is careless",
          "We were unlucky this time",
          "Bookings were taken in two places (a paper diary and a WhatsApp group) with no single calendar",
          "The client should have confirmed the date again",
        ],
        correctIndex: 2,
        explanation:
          "A specific system cause (two booking channels with no single source of truth) points directly to a fix that prevents recurrence. Blame and bad luck explanations teach nothing.",
      },
      {
        id: "fr-final-4",
        prompt: "An owner checked a client's references and payment history before granting 30-day credit. The client later went into business rescue and didn't pay. How should the owner view the decision?",
        options: [
          "As a foolish mistake that proves he is bad at business",
          "As irrelevant, because bad debts are unavoidable",
          "As a decision nobody can learn from",
          "As a reasonable decision with a bad outcome, while still asking what could be learned, such as credit limits or deposits on large orders",
        ],
        correctIndex: 3,
        explanation:
          "Judging decisions by outcome alone leads to unfair self-blame. The decision was reasonable given the information, and a learning review can still produce improvements like credit limits.",
      },
      {
        id: "fr-final-5",
        prompt: "A guesthouse owner gets constant calls from staff asking whether they can upgrade a guest's room for free. Which approach best reduces her decision load while keeping control?",
        options: [
          "A written rule: staff may upgrade when the better room is empty that night and the guest is a returning guest, and must log each upgrade",
          "Requiring staff to call her for every upgrade so she stays informed",
          "Banning upgrades entirely",
          "Letting staff decide with no guidelines at all",
        ],
        correctIndex: 0,
        explanation:
          "A clear rule plus a log delegates a recurring decision with control. Calling for every case keeps the load on her; a ban may lose goodwill; no guidelines at all risks inconsistent decisions.",
      },
      {
        id: "fr-final-6",
        prompt: "Which pattern is most likely to protect an owner's judgement on major decisions?",
        options: [
          "Making big decisions late at night when the business is quiet",
          "Making big decisions in rested hours, sleeping on significant commitments and batching routine approvals into set windows",
          "Deciding everything immediately to avoid a backlog",
          "Letting staff vote on strategic decisions",
        ],
        correctIndex: 1,
        explanation:
          "Judgement tends to be better when rested. Scheduling big decisions for good hours, sleeping on major commitments and batching routine approvals all help.",
      },
      {
        id: "fr-final-7",
        prompt: "An owner wants to take a week's leave for the first time in three years. Which preparation matters most for a genuine break?",
        options: [
          "Taking a laptop to stay on top of email each evening",
          "Telling staff to phone with any question, however small",
          "Booking ahead, writing a handover, giving a stand-in clear decision authority and agreeing what counts as an emergency",
          "Leaving without telling clients to avoid worrying them",
        ],
        correctIndex: 2,
        explanation:
          "Genuine recovery needs real disconnection, which depends on preparation: firm dates, a handover, delegated authority and an emergency rule. Telling clients in advance also prevents problems.",
      },
      {
        id: "fr-final-8",
        prompt: "An owner's essential household costs are R30 000 a month and she has R45 000 in accessible savings. She can save R5 000 a month. How long until she reaches three months of personal runway?",
        options: [
          "3 months",
          "6 months",
          "12 months",
          "9 months",
        ],
        correctIndex: 3,
        explanation:
          "Three months of runway = 3 × R30 000 = R90 000. She needs R90 000 minus R45 000 = R45 000 more. At R5 000 a month, that takes R45 000 ÷ R5 000 = 9 months.",
      },
      {
        id: "fr-final-9",
        prompt: "A founder's partner says the business is \"all we ever talk about\". Which boundary is most likely to help?",
        options: [
          "Agreeing a regular, time-limited slot to discuss the business and its impact on the household, with phone-free family times",
          "Never discussing the business at home at all",
          "Asking the partner to join the business so they understand",
          "Working longer hours so the business needs less discussion",
        ],
        correctIndex: 0,
        explanation:
          "A set business-talk window keeps the partner informed (important when household money is linked) without letting the business take over every conversation. Total silence increases isolation and erodes trust.",
      },
      {
        id: "fr-final-10",
        prompt: "An owner's support consists only of his wife and a bookkeeper who captures transactions. What is the most useful addition first?",
        options: [
          "A second bookkeeper",
          "A peer group of other owners and a regular review of the numbers with an accountant or advisor",
          "More time on social media for business inspiration",
          "Nothing; family and a bookkeeper are enough",
        ],
        correctIndex: 1,
        explanation:
          "He is missing peers (who normalise the experience and share solutions) and real professional advice (objective insight into the numbers). Adding both spreads the load and reduces isolation.",
      },
      {
        id: "fr-final-11",
        prompt: "After a record month, which use of the surplus best supports long-term resilience for an owner with a thin personal runway?",
        options: [
          "Spend it on a new vehicle, since the business is clearly doing well",
          "Raise the owner's fixed salary permanently to match the record month",
          "Keep most in the business buffer and, after taking advice on how to pay it, put most of a modest bonus into personal savings",
          "Pay all staff a large once-off bonus and keep nothing",
        ],
        correctIndex: 2,
        explanation:
          "One good month is not a trend. Strengthening both the business buffer and the personal runway, with advice on the right way to pay yourself, protects against the next bad month. A permanent salary increase based on one peak month is risky.",
      },
      {
        id: "fr-final-12",
        prompt: "An owner has tried protecting time off and delegating more, but for six weeks has felt persistently low, struggles to get out of bed and has lost interest in everything. What is the right next step?",
        options: [
          "Try harder with the same techniques for another few months",
          "Take on a new project to rebuild motivation",
          "Keep it to himself so staff don't lose confidence",
          "Speak to a doctor, psychologist or counsellor, or a free service such as SADAG, for professional support",
        ],
        correctIndex: 3,
        explanation:
          "Persistent low mood and difficulty functioning despite self-help are clear signs to seek professional support. That is good judgement, not weakness, and what is discussed with a professional is confidential.",
      },
    ],
  },
};

export default course;
