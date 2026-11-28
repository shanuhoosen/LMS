import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "ethics-and-judgement",
  description: `Most ethical failures in business do not start with villains. They start with capable, decent people under pressure: a quarter-end target, a valued client asking for a favour, a manager who says "just this once", a data set that would make a campaign so much better. Each step seems small and defensible. Added together, they end careers and damage organisations, sometimes for years.

**Ethics & Judgement in Business** is about the grey areas where most real decisions sit. It is not a compliance lecture and it will not hand you a rule for every situation. Instead, it gives you a practical understanding of why good people make bad calls, a set of quick decision tests and a structured approach for harder dilemmas. You will work through the situations professionals actually face: gifts and hospitality, conflicts of interest, customer data and privacy, pressure to shade the numbers, and the hard question of when and how to speak up.

Every module is built around realistic scenarios set in South African and international workplaces, where the right answer is rarely obvious and the feedback explains the reasoning. You will also learn, in plain language, the governance ideas behind ethical leadership, how personal-information principles apply to everyday work, and what protections exist for people who raise concerns. The aim is simple: to help you make decisions you would be comfortable explaining to anyone, and to lead teams where integrity holds up under commercial pressure.`,
  outcomes: [
    "Explain how pressure, opportunity and rationalisation lead decent people into poor decisions",
    "Recognise common ethical blind spots in yourself and your team before they cause harm",
    "Apply quick ethical tests and a structured decision process to genuine grey-area dilemmas",
    "Handle gifts, hospitality and conflicts of interest with sound judgement and transparency",
    "Use customer and employee personal information responsibly, in line with privacy principles",
    "Raise concerns effectively and respond well when others raise them with you",
    "Lead in a way that makes integrity the normal way of working under commercial pressure",
  ],
  audience: [
    "Professionals who face commercial pressure and want to handle grey areas with confidence",
    "Managers responsible for targets, incentives and team culture",
    "Sales, procurement, finance, marketing and data professionals who regularly meet ethical dilemmas",
    "Anyone who has wondered 'Is this OK?' at work and wanted a better way to decide",
  ],
  modules: [
    // MODULE 1
    {
      id: "why-good-people-slip",
      title: "Why Good People Make Bad Calls",
      summary: "Ethical failures usually grow from ordinary pressure and small rationalisations rather than bad character. This module explains the mechanics and the blind spots that make them hard to see from the inside.",
      lessons: [
        {
          id: "pressure-opportunity-rationalisation",
          title: "Pressure, opportunity and rationalisation",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `When an ethical scandal breaks, the public question is usually "How could they?" The more useful question is "How would I?" Studies of workplace misconduct, including decades of fraud investigations, show a consistent pattern. Most people involved were not career criminals. They were under pressure, saw an opportunity, and found a way to tell themselves it was acceptable.

These three elements are often described as the **fraud triangle**, a model developed by criminologists studying why trusted employees break that trust. It applies well beyond fraud. It explains the sales manager who books an order early, the engineer who signs off a test that wasn't quite complete, and the recruiter who quietly drops a candidate for reasons they wouldn't say out loud.`,
            },
            {
              type: "framework",
              title: "The pressure-opportunity-rationalisation triangle",
              intro: "When all three are present, the risk of misconduct rises sharply. Removing any one of them reduces it.",
              steps: [
                { name: "Pressure", description: "A target, a deadline, a personal financial strain, fear of letting the team down, a demanding boss or client. Pressure is often legitimate; the danger is when it feels impossible to meet honestly." },
                { name: "Opportunity", description: "Weak controls, little oversight, trust that is never checked, a process where one person can both approve and execute. Opportunity makes the shortcut possible." },
                { name: "Rationalisation", description: "The story that makes it feel acceptable: 'Everyone does it', 'It's only temporary', 'No one is really harmed', 'I'm owed this', 'I'm doing it for the team'." },
              ],
            },
            {
              type: "table",
              caption: "Common rationalisations and the questions that expose them",
              headers: ["Rationalisation", "What it sounds like", "Question to ask"],
              rows: [
                ["Denial of harm", "'No one is really hurt by this'", "Who would be affected if everyone did this?"],
                ["Temporary", "'We'll fix it next month'", "What happens if next month is worse?"],
                ["Everyone does it", "'It's standard in this industry'", "Would I be comfortable if the practice were published?"],
                ["Greater good", "'It saves jobs'", "Is there an honest way to achieve the same goal?"],
                ["Entitlement", "'I've earned it after all those unpaid hours'", "Would I make this claim openly to my manager?"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "The slippery slope is real",
              md: `Small compromises change what feels normal. Booking R50,000 of revenue a few days early makes R500,000 feel less shocking next quarter. That is why the first step matters most: it is the easiest one to refuse.`,
            },
            {
              type: "scenario",
              title: "Quarter-end at Lwazi Software",
              situation: `Bongani Zwane is a regional sales manager at Lwazi Software, a fictional SaaS company. With three days left in the quarter, his team is R600,000 short of target, which will cost them their quarterly bonus. A long-standing client says they will "definitely" sign a R700,000 renewal, but their procurement team cannot issue the purchase order until the following week. A colleague suggests asking the client to sign a backdated order form, "just so the timing works. Everyone knows the deal is real."`,
              question: "What should Bongani do?",
              options: [
                { text: "Ask the client to sign the backdated form; the deal is genuine and only the timing is different.", quality: "poor", feedback: `Backdating creates a false record of when the agreement was made. It misstates the company's results and involves the client in the misstatement. 'The deal is real' is a classic temporary rationalisation.` },
                { text: "Accept the miss, record the deal correctly next quarter, and explain the timing to his manager with evidence that the renewal is secure.", quality: "best", feedback: `It costs the team this quarter's bonus, which is painful, but the records stay accurate and Bongani's credibility grows. A good manager will recognise the honest forecast, and the deal still counts next quarter.` },
                { text: "Offer the client a discount to sign a proper agreement before quarter-end.", quality: "ok", feedback: `This is legitimate if within discount policy and approved, but it gives away margin to solve a timing problem. Bongani should weigh whether the discount is in the company's interest or only his team's.` },
                { text: "Ask finance whether the deal can be 'pulled forward' and leave the decision to them.", quality: "ok", feedback: `Involving finance is sensible, and they will likely say no. But framing it as 'can we pull it forward' invites a grey answer. Bongani should be clear that the order is not yet signed.` },
              ],
            },
            {
              type: "reflection",
              key: "ej-rationalisations",
              prompt: "Which rationalisation from the table do you hear most often in your workplace? When have you caught yourself using one?",
            },
            {
              type: "takeaways",
              items: [
                "Misconduct usually involves pressure, opportunity and rationalisation together.",
                "Pressure is often legitimate; the danger is when it can only be met dishonestly.",
                "Learn to recognise rationalisations, in yourself first.",
                "Small compromises shift what feels normal, so the first step is the one to refuse.",
              ],
            },
          ],
        },
        {
          id: "ethical-blind-spots",
          title: "Ethical blind spots",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most of us believe we are more ethical than average. That belief is itself a blind spot. Research in behavioural ethics shows that our judgement is systematically affected by context: the language we use, the people around us, how a decision is framed and what we stand to gain. These effects are strongest precisely when we are busy, tired or under pressure.

The goal of this lesson is not to make you suspicious of yourself all the time. It is to help you recognise the situations where your judgement is most likely to be compromised, so you can slow down at the right moments.`,
            },
            {
              type: "table",
              caption: "Five common blind spots",
              headers: ["Blind spot", "How it works", "Example"],
              rows: [
                ["Framing as a business decision", "When a choice is framed purely as commercial, the ethical dimension can disappear from view", "Discussing 'optimising headcount costs' without considering how the process treats people"],
                ["Euphemism", "Softer words make harmful actions feel acceptable", "'Aggressive accounting', 'creative pricing', 'managing the auditors'"],
                ["Authority", "People defer to instructions from senior figures even when uncomfortable", "Signing off a report because 'the director said it's fine'"],
                ["Conflict of interest", "We genuinely believe we are objective when we stand to gain", "Rating a supplier more favourably after they hosted you at a game"],
                ["Incrementalism", "Gradual change in standards goes unnoticed", "Expense claims that grow a little each month"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "The 'just this once' instruction",
              md: `Ji-woo Park, a junior analyst at a property fund in Johannesburg, is asked by her manager to "use the optimistic vacancy assumption" in a valuation, because "the investment committee wants to see the deal work". She does it, telling herself the manager is more experienced. Six months later the deal underperforms and the assumption is questioned. Her name is on the model.`,
            },
            {
              type: "framework",
              title: "Three habits that reduce blind spots",
              steps: [
                { name: "Name the ethical question", description: "Ask explicitly, 'Is there an ethical dimension here?' in meetings about pricing, people, data and reporting. Naming it brings it into view." },
                { name: "Translate the euphemism", description: "Restate the proposal in plain words. 'Managing the auditors' becomes 'not telling the auditors something'. If the plain version sounds wrong, it probably is." },
                { name: "Get an outside view", description: "Ask someone with no stake in the outcome how it looks to them. People outside the pressure see it more clearly." },
              ],
            },
            {
              type: "scenario",
              title: "The flattering supplier score",
              situation: `Farah Hassan sits on a panel evaluating three IT support suppliers for a hospital group. One of them, CloudServe, took the panel to a hospitality suite at a cricket test match two months ago, which was declared and approved under the gifts policy. Farah notices that she instinctively scores CloudServe's slightly vague proposal more generously than she scores a competitor's more detailed one.`,
              question: "What is the best way for Farah to handle this?",
              options: [
                { text: "Continue as normal; the hospitality was declared and approved, so there is no issue.", quality: "ok", feedback: `Declaring was correct, but approval does not remove the bias Farah has noticed in herself. Policy compliance and objective judgement are not the same thing.` },
                { text: "Re-score all three proposals against the written criteria, citing specific evidence for each score, and mention to the panel chair that she noticed her own bias.", quality: "best", feedback: `This tackles the blind spot directly. Evidence-based scoring reduces bias, and being transparent helps the panel decide whether to rebalance, for example by asking another member to review her scores.` },
                { text: "Lower CloudServe's score to compensate for the hospitality.", quality: "poor", feedback: `Over-correcting creates a different unfairness. The goal is objective scoring, not punishing a supplier for an approved and declared gesture.` },
                { text: "Withdraw from the panel immediately.", quality: "ok", feedback: `Withdrawal is sometimes right, but here there is no personal financial interest, and a more measured step (evidence-based re-scoring and disclosure) may be enough. She can offer to withdraw if the chair prefers.` },
              ],
            },
            {
              type: "reflection",
              key: "ej-blind-spots",
              prompt: "Which of the five blind spots are you most susceptible to? Describe a situation at work where it could affect your judgement.",
            },
            {
              type: "takeaways",
              items: [
                "Everyone has ethical blind spots, and they are strongest under pressure.",
                "Watch for business framing, euphemism, authority, conflicts of interest and incrementalism.",
                "Name the ethical question, translate euphemisms and seek an outside view.",
                "Following policy does not guarantee objective judgement.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ej-m1-q1",
          prompt: "A finance clerk can approve and pay invoices without anyone else checking. In the pressure-opportunity-rationalisation model, what does this represent?",
          options: ["Pressure", "Rationalisation", "Opportunity", "Incrementalism"],
          correctIndex: 2,
          explanation: "A lack of separation of duties creates opportunity. Organisations reduce misconduct risk by removing opportunities through controls, even when people are trusted.",
        },
        {
          id: "ej-m1-q2",
          prompt: "'We'll make it right next quarter' is an example of which kind of rationalisation?",
          options: ["Temporary", "Entitlement", "Denial of harm", "Greater good"],
          correctIndex: 0,
          explanation: "Treating a compromise as a short-term fix is one of the most common rationalisations. The trouble is that next quarter often brings the same pressure, and the gap grows.",
        },
        {
          id: "ej-m1-q3",
          prompt: "Why is the 'translate the euphemism' habit useful?",
          options: [
            "It makes communication more formal",
            "It ensures compliance with policy",
            "It shortens meetings",
            "Restating a proposal in plain words can reveal an ethical problem that softer language hides",
          ],
          correctIndex: 3,
          explanation: "Euphemisms such as 'creative' or 'aggressive' accounting make problematic actions feel routine. Plain language exposes what is really being proposed.",
        },
        {
          id: "ej-m1-q4",
          prompt: "You declared and received approval for supplier hospitality. Later, you evaluate that supplier's bid. What is the key risk?",
          options: [
            "There is no risk because it was declared",
            "You may still be unconsciously biased, so evidence-based scoring and transparency matter",
            "You will be accused of fraud",
            "The supplier will expect to win",
          ],
          correctIndex: 1,
          explanation: "Declaration manages the appearance and the policy, but bias can remain. Structured, evidence-based evaluation and openness about potential bias protect the decision.",
        },
      ],
    },
    // MODULE 2
    {
      id: "making-the-call",
      title: "Making the Call",
      summary: "Grey areas need a process, not just good intentions. This module gives you quick ethical tests for everyday decisions and a structured approach for harder dilemmas where values conflict.",
      lessons: [
        {
          id: "quick-ethical-tests",
          title: "Quick ethical tests",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most ethical decisions at work have to be made quickly, in the middle of other tasks. You do not have time for a philosophy seminar. What you need is a small set of tests that you can apply in a minute or two, each of which looks at the decision from a different angle. If a decision fails one or more of them, that is a signal to slow down, get advice or choose differently.

The tests are not infallible. A decision can pass them and still be wrong, and occasionally a right decision will feel uncomfortable. But together they catch the large majority of problems that people later regret.`,
            },
            {
              type: "framework",
              title: "Five quick tests",
              steps: [
                { name: "The front-page test", description: "Would I be comfortable if this decision, and my reasoning, were reported accurately on the front page of a newspaper or shared widely on social media?" },
                { name: "The mentor test", description: "What would the person whose integrity I most respect do? Would I be comfortable explaining this to them?" },
                { name: "The reversibility test", description: "If I were on the receiving end (the customer, the employee, the supplier), would I think this was fair?" },
                { name: "The rule test", description: "Does this comply with the law, our policies and any professional code that applies? Legal is the minimum, not the goal." },
                { name: "The 'everyone' test", description: "What would happen if everyone in my position did this? Would the system still work and would trust survive?" },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Legal is not the same as right",
              md: `Many damaging decisions are perfectly legal: pricing that exploits vulnerable customers, technically accurate marketing that misleads, layoffs handled without dignity. The rule test is necessary but not sufficient. The other tests catch what the law does not.`,
            },
            {
              type: "text",
              md: `Notice also the **feeling** that often comes before conscious reasoning. A sense of discomfort, a reluctance to put something in writing, or a wish that a particular person won't find out are all useful signals. They do not always mean something is wrong, but they are worth examining rather than suppressing.

A useful question is: **"Would I be comfortable if this conversation were recorded?"** If the honest answer is no, ask yourself why.`,
            },
            {
              type: "scenario",
              title: "The technically true advert",
              situation: `Zanele Mbatha is a marketing manager at a fictional mobile network, Kaya Mobile. Her team is preparing an advert claiming "Up to 50% faster data speeds." The claim is technically accurate: speeds were 50% faster in one test, in one suburb of Sandton at 3 a.m. Average improvements across the network are closer to 12%. The product manager says "everyone in the industry uses 'up to' claims".`,
              question: "Which response best reflects sound ethical judgement?",
              options: [
                { text: "Approve it. It is technically true and consistent with industry practice.", quality: "poor", feedback: `It passes a narrow rule test but fails the reversibility and front-page tests. Most customers would read it as a typical improvement, so it is likely to mislead, and advertising standards bodies take misleading impressions seriously.` },
                { text: "Use a claim based on the typical improvement, such as 'average speeds up 12% across our network', and keep the 'up to' figure only with clear context.", quality: "best", feedback: `This keeps the commercial message (speeds have improved) while giving customers an honest picture. It builds trust and reduces regulatory and reputational risk.` },
                { text: "Approve it, but add small print explaining the test conditions.", quality: "ok", feedback: `Better than nothing, but small print that contradicts the headline impression rarely fixes a misleading claim. The overall message is what customers take away.` },
                { text: "Drop the speed claim entirely.", quality: "ok", feedback: `Safe, but unnecessary. A genuine 12% improvement is worth communicating honestly. Ethical judgement is not about avoiding all commercial claims.` },
              ],
            },
            {
              type: "reflection",
              key: "ej-quick-tests",
              prompt: "Think of a recent decision at work that felt slightly uncomfortable. Apply the five quick tests. Which did it pass and which did it fail?",
            },
            {
              type: "takeaways",
              items: [
                "Use five quick tests: front page, mentor, reversibility, rule and 'everyone'.",
                "Failing any test is a signal to slow down and seek advice.",
                "Legal is the minimum standard, not the definition of right.",
                "Discomfort and reluctance to put things in writing are signals worth examining.",
              ],
            },
          ],
        },
        {
          id: "structured-approach-to-grey-areas",
          title: "A structured approach to grey areas",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Some dilemmas cannot be resolved with a quick test because they involve a genuine conflict between legitimate values: loyalty to a colleague versus honesty with a customer, protecting jobs versus disclosing a risk, keeping a promise versus responding to new information. These are the hardest calls, and they deserve a more deliberate process.

The aim of a structured approach is not to produce a perfect answer. It is to ensure you have considered the facts, the people affected and the realistic options, and that you could explain your reasoning to anyone. That is what good judgement looks like in practice.`,
            },
            {
              type: "framework",
              title: "The PAUSE process",
              intro: "Use this for decisions where values genuinely conflict or the stakes are high.",
              steps: [
                { name: "P: Pinpoint the issue", description: "State the dilemma in one sentence. What exactly is the conflict? 'I can protect the deal or tell the client about the delay, but not both.'" },
                { name: "A: Assemble the facts", description: "Separate what you know from what you assume. Check the relevant policy, contract or law. Missing facts often dissolve apparent dilemmas." },
                { name: "U: Understand who is affected", description: "List the stakeholders: customers, colleagues, shareholders, suppliers, the community, yourself. How would each be affected by each option?" },
                { name: "S: Search for options", description: "Look beyond the obvious two. Creative options often meet more of the competing values: delay, disclose partially, escalate, seek consent, change the deal." },
                { name: "E: Evaluate and explain", description: "Apply the quick tests to the best options, choose, and write down your reasoning. Ask: could I explain this to the person most negatively affected?" },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Look for the third option",
              md: `Dilemmas are often presented as a choice between two bad options: "Either we hide the problem or we lose the client." Most of the time, there is a third path, such as telling the client early with a recovery plan. Searching deliberately for it is one of the most valuable habits in ethical decision-making.`,
            },
            {
              type: "text",
              md: `Two further points matter. **Write it down.** A short note of the facts, options and reasoning protects you if the decision is later questioned, and the act of writing improves your thinking. **Involve others appropriately.** Your manager, a compliance or legal colleague, or an ethics line can provide perspective and share accountability. Seeking advice is not weakness; in many organisations, it is expected for exactly these situations.`,
            },
            {
              type: "scenario",
              title: "The delayed project and the loyal client",
              situation: `Emeka Obi is a project director at an engineering consultancy. His team is building a design for a municipal water treatment upgrade. A junior engineer has found that one of the firm's earlier calculations, already shared with the client, underestimated peak demand. Correcting it will add about six weeks and R1.8 million to the project. Emeka's partner suggests quietly correcting the design in the next phase "without making a fuss", since the final design will be right anyway.`,
              question: "Applying the PAUSE process, what is the best course of action?",
              options: [
                { text: "Correct the design quietly as the partner suggests; the final outcome will be safe.", quality: "poor", feedback: `The client is making decisions (budgets, timelines, possibly procurement) based on the flawed figure. Hiding the error fails the reversibility and front-page tests and risks the firm's professional standing if it emerges later.` },
                { text: "Inform the client promptly, explain the error and its impact, and present a recovery plan including options to reduce the delay and how the cost will be handled.", quality: "best", feedback: `This is the 'third option' between hiding the problem and losing the client. Early, honest disclosure with a plan usually preserves trust, and in professional engineering it is also what professional duties require.` },
                { text: "Escalate to the firm's managing partner and wait for instructions.", quality: "ok", feedback: `Escalation is appropriate for a decision with this level of risk, but Emeka should escalate with a clear recommendation to disclose, not simply hand the dilemma upward.` },
                { text: "Tell the junior engineer to double-check the calculation over the next month before deciding.", quality: "poor", feedback: `Checking is wise, but a month's delay while the client continues to rely on the wrong figure increases harm. A quick verification is reasonable; an extended delay is not.` },
              ],
            },
            {
              type: "reflection",
              key: "ej-pause",
              prompt: "Recall a genuine grey-area decision you faced. Work through the PAUSE steps. Was there a third option you didn't consider at the time?",
            },
            {
              type: "takeaways",
              items: [
                "Hard dilemmas involve conflicts between legitimate values and need a deliberate process.",
                "PAUSE: pinpoint, assemble facts, understand who is affected, search for options, evaluate and explain.",
                "Look actively for the third option beyond two bad choices.",
                "Write down your reasoning and involve the right people.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ej-m2-q1",
          prompt: "Which test asks: 'If I were on the receiving end, would I think this was fair?'",
          options: ["The front-page test", "The rule test", "The 'everyone' test", "The reversibility test"],
          correctIndex: 3,
          explanation: "The reversibility test puts you in the position of the person affected. It is especially useful for decisions about customers, employees and suppliers.",
        },
        {
          id: "ej-m2-q2",
          prompt: "An advert claim is legally defensible but likely to give customers a misleading impression. What does this illustrate?",
          options: [
            "Legal compliance is the minimum, not the full standard for an ethical decision",
            "Advertising is exempt from ethical standards",
            "The rule test is the most important test",
            "Small print solves the problem",
          ],
          correctIndex: 0,
          explanation: "Many harmful decisions are legal. The other tests, especially reversibility and front-page, help identify problems that the law alone does not catch.",
        },
        {
          id: "ej-m2-q3",
          prompt: "In the PAUSE process, why is 'Assemble the facts' so important?",
          options: [
            "It delays the decision so pressure reduces",
            "It creates a paper trail for legal purposes only",
            "Missing or assumed facts often create apparent dilemmas, and checking them can change the decision",
            "It is required by most policies",
          ],
          correctIndex: 2,
          explanation: "Many dilemmas rest on assumptions, for example that a client will leave if told the truth. Checking facts, policy and contract terms often clarifies the right course.",
        },
        {
          id: "ej-m2-q4",
          prompt: "A colleague frames a decision as 'either we hide the defect or we lose the client'. What is the most useful response?",
          options: [
            "Choose the option with the least financial impact",
            "Look for a third option, such as early disclosure with a recovery plan",
            "Escalate without a recommendation",
            "Choose hiding the defect, since the client may never notice",
          ],
          correctIndex: 1,
          explanation: "Binary framing hides better options. Searching deliberately for a third path often finds one that protects both integrity and the relationship.",
        },
      ],
    },
    // MODULE 3
    {
      id: "common-grey-zones",
      title: "Common Grey Zones",
      summary: "Gifts and hospitality, conflicts of interest, personal data, and pressure on numbers are where most workplace ethical dilemmas arise. This module works through each with practical guidance and realistic cases.",
      lessons: [
        {
          id: "gifts-and-conflicts",
          title: "Gifts, hospitality and conflicts of interest",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Gifts and hospitality are a normal part of business relationships in most cultures, including South Africa's. A shared meal, a branded diary, a ticket to a conference: these build relationships and are rarely a problem. The difficulty is that the same gesture can be harmless in one situation and seriously compromising in another. What matters is **value, timing, frequency, transparency and intent**.

A **conflict of interest** arises when your personal interests, or those of people close to you, could influence, or appear to influence, your professional judgement. Having a conflict is not wrongdoing; most people have some at some point. The wrongdoing is failing to declare and manage it.`,
            },
            {
              type: "framework",
              title: "The VITAL check for gifts and hospitality",
              steps: [
                { name: "Value", description: "Is it modest, or would a reasonable person see it as lavish? Check your organisation's threshold; many set a rand limit for declaring or refusing." },
                { name: "Intent and timing", description: "Is it offered during a tender, a contract renewal or a dispute? Timing can turn a courtesy into an inducement." },
                { name: "Transparency", description: "Would you be comfortable declaring it and having colleagues know about it? Is it offered openly, to your organisation, or privately, to you?" },
                { name: "Accumulation", description: "Is this part of a pattern? Several small gifts from the same supplier can add up to influence." },
                { name: "Leverage", description: "Does the giver expect something in return, even implicitly? Would accepting make it harder to say no later?" },
              ],
            },
            {
              type: "table",
              caption: "Typical approaches (always check your own policy)",
              headers: ["Situation", "Typical approach"],
              rows: [
                ["Branded pen, diary or calendar", "Accept; usually no declaration needed"],
                ["Business lunch with an existing supplier", "Usually acceptable; declare if above the threshold or frequent"],
                ["Tickets to a major sporting event", "Declare and seek approval; decline during a tender or negotiation"],
                ["Cash, vouchers or gift cards", "Decline, regardless of value"],
                ["Travel or accommodation paid by a supplier", "Normally decline unless approved for a genuine business purpose"],
                ["Gift to a family member from a supplier", "Treat as a gift to you; declare and usually decline"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Bribery and corruption",
              md: `Offering or accepting anything of value to improperly influence a business decision can be a criminal offence in South Africa and many other jurisdictions, and some countries' laws apply to conduct abroad. When in doubt about a gift to or from a government official, treat it as high-risk and seek advice before acting.`,
            },
            {
              type: "scenario",
              title: "The brother-in-law's tender",
              situation: `Sibusiso Mahlaba is a facilities manager at a university in KwaZulu-Natal. The university has issued a tender for cleaning services. One of the five bidders is a company in which Sibusiso's brother-in-law is a director. Sibusiso is not on the evaluation panel, but he wrote the technical specification and will manage the winning contractor. He is confident he can be objective.`,
              question: "What should Sibusiso do?",
              options: [
                { text: "Nothing; he is not on the evaluation panel and has no direct financial interest.", quality: "poor", feedback: `He shaped the specification and will manage the contract, and a close family member stands to benefit. Even if he is objective, the appearance of a conflict could undermine the tender and expose the university and him to serious criticism.` },
                { text: "Declare the relationship in writing to procurement and his manager now, and ask how it should be managed, including whether someone else should oversee the contract if his brother-in-law's company wins.", quality: "best", feedback: `Prompt, written disclosure lets the organisation manage the conflict transparently. It protects the tender, the university and Sibusiso. The decision on mitigation then sits with the right people.` },
                { text: "Ask his brother-in-law to withdraw the bid.", quality: "ok", feedback: `Well-intentioned, but it is not his decision to make, and it could unfairly disadvantage a legitimate bidder. Declaring the conflict is the necessary first step; the organisation can decide what else is needed.` },
                { text: "Mention it informally to a colleague on the evaluation panel.", quality: "poor", feedback: `Informal mentions do not count as declaration and could even look like an attempt to influence the panel. Disclosure must be formal and to the right people.` },
              ],
            },
            {
              type: "reflection",
              key: "ej-conflicts",
              prompt: "What gifts, hospitality or personal relationships in your work could create a real or perceived conflict of interest? Do you know your organisation's declaration process and thresholds?",
            },
            {
              type: "takeaways",
              items: [
                "Gifts and hospitality are normal; value, timing, transparency, accumulation and leverage decide whether they are a problem.",
                "Cash and vouchers should be declined; sensitive timing, such as during a tender, calls for extra caution.",
                "Having a conflict of interest is not wrongdoing; failing to declare it is.",
                "Declare in writing, early, to the right people, and let them decide how to manage it.",
              ],
            },
          ],
        },
        {
          id: "data-privacy-and-trust",
          title: "Data, privacy and customer trust",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Almost every role now handles personal information: customer contact details, employee records, health data, purchase histories, CVs, call recordings. This data is enormously valuable, and that value creates constant temptation to use it in ways people did not expect or agree to.

In South Africa, the **Protection of Personal Information Act (POPIA)** sets out conditions for processing personal information lawfully. Many other countries have similar laws, such as the GDPR in Europe. You do not need to be a lawyer, but every professional should understand the core principles, because most privacy breaches are caused by ordinary employees making everyday decisions, not by hackers.`,
            },
            {
              type: "framework",
              title: "Core privacy principles in plain language",
              intro: "A simplified summary of ideas common to POPIA and similar laws. Your organisation's information officer or privacy team can advise on specifics.",
              steps: [
                { name: "Have a legitimate purpose", description: "Collect personal information for a specific, explicitly defined and lawful purpose, and tell people what it is." },
                { name: "Collect only what you need", description: "Take the minimum information necessary for that purpose. 'Nice to have' data is a liability." },
                { name: "Don't repurpose without thinking", description: "Using data for a new purpose must be compatible with the original one; otherwise you may need consent or another lawful basis." },
                { name: "Keep it accurate and secure", description: "Protect information with appropriate safeguards, limit who can access it and report breaches promptly." },
                { name: "Respect people's rights", description: "People can generally ask what you hold about them, request corrections and object to certain uses, such as direct marketing." },
                { name: "Don't keep it forever", description: "Retain personal information only as long as needed for the purpose or as required by law." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Everyday privacy risks",
              md: `Emailing a spreadsheet of customer ID numbers to a personal address to work on at home. Uploading employee performance notes to a free AI tool to "tidy up the wording". Sharing a WhatsApp screenshot that includes a customer's account details. Forwarding CVs to a friend who is hiring. Each feels minor; each can be a breach.`,
            },
            {
              type: "scenario",
              title: "The loyalty data opportunity",
              situation: `Thabo Molefe is a data analyst at Sunrise Pharmacies, a fictional chain. Marketing wants to use loyalty-card purchase data to identify customers who regularly buy pregnancy tests, fertility supplements or diabetes products, and send them targeted promotions for related products. The loyalty programme terms say data will be used "to provide personalised offers". Marketing argues this is covered.`,
              question: "What is the most appropriate response from Thabo?",
              options: [
                { text: "Proceed; the terms cover personalised offers and the campaign could genuinely help customers.", quality: "poor", feedback: `Purchase patterns like these can reveal health information, which privacy laws such as POPIA treat as special personal information with stricter rules. Generic 'personalised offers' wording is unlikely to be enough, and customers may feel their privacy has been badly invaded.` },
                { text: "Raise the concern with marketing and the information officer: health-related purchase data is sensitive, likely needs specific consent and careful handling, and could badly damage trust. Suggest an alternative, such as an opt-in health programme.", quality: "best", feedback: `Thabo identifies the legal and trust risk, involves the right person, and offers a constructive alternative that could achieve the commercial goal with customers' explicit agreement.` },
                { text: "Run the analysis but remove names, so the data is anonymous.", quality: "ok", feedback: `Reducing identifiability is good practice for analysis, but the campaign itself requires contacting identified customers. Anonymising the analysis does not solve the problem of targeting individuals based on health-related purchases.` },
                { text: "Refuse to work on the project without explaining why.", quality: "poor", feedback: `His concern is valid, but a silent refusal does not help the organisation understand the risk or find a better approach, and it damages his working relationships.` },
              ],
            },
            {
              type: "scenario",
              title: "The handy AI tool",
              situation: `Melissa Abrahams, an HR officer in Cape Town, has 40 exit-interview transcripts to summarise for a board report due tomorrow. A colleague suggests pasting them into a free online AI chatbot to produce the summary in minutes. The transcripts include names, managers' names and some health and family details. The company has not approved any AI tools.`,
              question: "What should Melissa do?",
              options: [
                { text: "Use the tool; it is faster and she will check the output.", quality: "poor", feedback: `Pasting identifiable, sensitive personal information into an unapproved external tool may expose it to a third party and breach both company policy and privacy law. Checking the output does nothing to protect the input.` },
                { text: "Remove names and sensitive details first, then use the tool.", quality: "ok", feedback: `Better, but thorough de-identification of 40 transcripts is harder than it looks, and the company has not approved the tool. She should check with IT or the information officer before using any external service.` },
                { text: "Summarise the themes manually, and raise with her manager and IT the value of an approved, secure AI tool for future work like this.", quality: "best", feedback: `She protects the data and meets the deadline, if with more effort. Raising the need for an approved tool turns a risky shortcut into a constructive improvement.` },
              ],
            },
            {
              type: "reflection",
              key: "ej-data-audit",
              prompt: "List the types of personal information you handle in a typical week. For each, where is it stored, who can see it and is there any use that the person it belongs to might not expect?",
            },
            {
              type: "takeaways",
              items: [
                "Most privacy breaches come from everyday decisions by ordinary employees.",
                "Use data for a clear purpose, collect only what you need and think before repurposing it.",
                "Health and other sensitive information need extra care and usually specific consent.",
                "Never put personal information into unapproved tools; involve your information officer when unsure.",
              ],
            },
          ],
        },
        {
          id: "honesty-with-numbers",
          title: "Honesty with numbers and customers",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Numbers carry authority. A forecast, a report, a sales pitch or an expense claim is trusted because people assume it is honest. That trust is easy to exploit and hard to rebuild. Pressure to "shade" numbers is common: a slightly rosier forecast to protect a budget, a test result rounded up, a project status reported as green when it is really amber, an expense claim that includes a personal dinner.

These rarely feel like lies at the time. They feel like optimism, loyalty or harmless rounding. But organisations make decisions on these numbers: where to invest, whom to hire, what to promise customers and investors.`,
            },
            {
              type: "table",
              caption: "Where shading happens and the honest alternative",
              headers: ["Shading", "Honest alternative"],
              rows: [
                ["Reporting a project as 'on track' when key milestones are slipping", "Report amber with a recovery plan and what support is needed"],
                ["Using the most optimistic assumption in a forecast to win approval", "Show a base case and a range, and state the key assumptions"],
                ["Promising a customer a delivery date you know is unlikely", "Give a realistic date, or a range with the main risk explained"],
                ["Holding back costs to the next period to meet this month's budget", "Record costs when they occur and explain the variance"],
                ["Claiming a personal meal as client entertainment", "Claim only genuine business expenses, with accurate details"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Watermelon reporting",
              md: `A 'watermelon' project is green on the outside and red on the inside. It happens when reporting bad news feels punished. Leaders who react to amber reports with interest rather than anger get honest information much earlier, when problems are cheaper to fix.`,
            },
            {
              type: "text",
              md: `Honesty with customers works the same way. Overselling a product's capabilities, glossing over limitations or staying silent about a known problem can win a sale, but it creates a customer who feels misled, and in many cases it creates legal risk under consumer protection law. The commercial case for honesty is strong: customers who are told the truth, including the bad news, tend to trust you more and stay longer.

A good test for any number or claim you produce: **would I be comfortable if the person relying on it knew everything I know?**`,
            },
            {
              type: "scenario",
              title: "The forecast that protects the team",
              situation: `Leilani Kahale, a finance business partner at a hotel group, is preparing the next-year forecast for the Durban property. The general manager asks her to forecast 78% occupancy, arguing that a lower figure will trigger head-office cost cuts and possibly retrenchments. Leilani's analysis, based on bookings and market trends, points to 70%. "It's a forecast," he says, "nobody knows the future."`,
              question: "What should Leilani do?",
              options: [
                { text: "Use 78%; forecasts are uncertain and the GM knows the property best.", quality: "poor", feedback: `Using a figure she believes is unrealistic in order to influence head-office decisions misleads the organisation. If occupancy comes in at 70%, the shortfall will be larger and more damaging.` },
                { text: "Use 70% without discussing it further with the GM.", quality: "ok", feedback: `The number is honest, but ignoring the GM's concern damages the relationship and misses his local knowledge. He may have information she lacks.` },
                { text: "Discuss the gap with the GM, test whether he has evidence for a higher figure, and present a base case of 70% with an upside scenario and the actions that would drive it.", quality: "best", feedback: `This respects both honesty and the GM's knowledge. A transparent range with clear assumptions gives head office a fair picture and gives the property a case for investment in the upside, rather than a hidden gap.` },
                { text: "Use a compromise figure of 74% to keep everyone happy.", quality: "poor", feedback: `Splitting the difference is not an analytical method. Unless there is evidence for 74%, it is still a shaded number, just less obviously.` },
              ],
            },
            {
              type: "reflection",
              key: "ej-shading",
              prompt: "Where in your work is there pressure to shade numbers or status reports? What would make it easier for you and your colleagues to report honestly?",
            },
            {
              type: "takeaways",
              items: [
                "Shaded numbers feel like optimism or loyalty but lead to poor decisions.",
                "Use ranges, stated assumptions and amber reporting with recovery plans.",
                "Leaders get honest information when bad news is met with interest, not anger.",
                "Ask: would I be comfortable if the person relying on this knew everything I know?",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ej-m3-q1",
          prompt: "A supplier offers you R1,500 in shopping vouchers as a 'thank you' for a smooth year. What is the most appropriate response?",
          options: [
            "Accept, since it is a thank you rather than an inducement",
            "Decline politely; cash and vouchers should be declined regardless of value",
            "Accept and share them with your team",
            "Accept if it is below the declaration threshold",
          ],
          correctIndex: 1,
          explanation: "Cash and cash equivalents are generally declined because they are easy to conceal and hard to distinguish from a bribe. Sharing them does not change the nature of the gift.",
        },
        {
          id: "ej-m3-q2",
          prompt: "Which statement about conflicts of interest is most accurate?",
          options: [
            "Having a conflict of interest is a form of misconduct",
            "Conflicts only matter if you have a direct financial interest",
            "Having a conflict is not wrongdoing; failing to declare and manage it is",
            "Informal disclosure to a colleague is usually sufficient",
          ],
          correctIndex: 2,
          explanation: "Conflicts are common and manageable. The key obligation is prompt, formal disclosure so the organisation can decide how to manage it.",
        },
        {
          id: "ej-m3-q3",
          prompt: "Your team wants to use customer data collected for deliveries to run a new marketing campaign. Which privacy principle is most directly relevant?",
          options: [
            "Using data for a new purpose must be compatible with the original purpose, or you may need consent",
            "Data must be kept forever",
            "Customers cannot ask what data you hold",
            "Anonymous data is always required",
          ],
          correctIndex: 0,
          explanation: "Repurposing personal information requires care. Marketing is a different purpose from delivery, and people also have a right to object to direct marketing.",
        },
        {
          id: "ej-m3-q4",
          prompt: "A project manager reports 'green' status while privately knowing key milestones are slipping. What is the main organisational risk?",
          options: [
            "The project will be cancelled",
            "The manager will be promoted",
            "There is no risk if the project eventually delivers",
            "Leaders lose the chance to act early, when problems are cheaper to fix",
          ],
          correctIndex: 3,
          explanation: "Watermelon reporting hides problems until they are expensive. Honest amber reporting with a recovery plan gives decision-makers time to help.",
        },
      ],
    },
    // MODULE 4
    {
      id: "speaking-up-and-leading",
      title: "Speaking Up and Leading Ethically",
      summary: "Integrity is tested most when you see something wrong, or when someone brings a concern to you. This module covers how to raise concerns effectively, the protections that exist, and how leaders build cultures where integrity holds up under pressure.",
      lessons: [
        {
          id: "raising-concerns",
          title: "Raising concerns and whistle-blowing",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Seeing something that looks wrong at work puts you in a difficult position. You may not be sure you are right. You may fear damaging a relationship, being seen as disloyal, or suffering consequences for your career. Many people stay silent for these reasons, and in many corporate failures, investigators later find that several people had concerns but nobody spoke up effectively.

Speaking up is not one action but a range of options, from a quiet question to a colleague through to a formal protected disclosure. Choosing the right channel depends on how serious the issue is, how sure you are, and whether normal channels are working.`,
            },
            {
              type: "framework",
              title: "The speaking-up ladder",
              intro: "Start at the lowest rung that is appropriate for the seriousness of the issue, and move up if it is not addressed.",
              steps: [
                { name: "Ask a question", description: "'Help me understand how this works.' Often there is an explanation you didn't know, and asking early costs little." },
                { name: "Raise it with the person or your manager", description: "State what you observed, why it concerns you and what you would like to happen. Keep a short note of the conversation." },
                { name: "Use internal specialists", description: "Compliance, legal, internal audit, HR or the information officer, especially if your manager is involved or does not act." },
                { name: "Use the ethics or whistle-blowing line", description: "Many organisations offer an independent, often anonymous hotline for serious concerns or when you fear retaliation." },
                { name: "External disclosure", description: "To a regulator or other prescribed body when internal channels have failed or are inappropriate. Get advice first, as the law sets conditions for protection." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Protections in general terms",
              md: `In South Africa, laws such as the Protected Disclosures Act and provisions in the Companies Act are designed to protect employees who disclose information about suspected wrongdoing through proper channels from being victimised for it, for example through dismissal, demotion or harassment. Protection generally depends on making the disclosure to an appropriate person or body and following the procedures the law sets out. Many other countries have similar protections. If you are considering a significant disclosure, read your organisation's policy and consider independent advice.`,
            },
            {
              type: "text",
              md: `When you raise a concern, focus on **facts rather than accusations**. "I noticed that the last three invoices from this supplier were approved by the same person who requested them" is much easier to act on, and much safer for you, than "I think Sam is committing fraud." You do not need proof to raise a concern; you need a reasonable basis and an honest account of what you saw.

Also be realistic about your own role. You are not an investigator. Gathering evidence beyond what you came across in your normal work, accessing systems you are not authorised to use or confronting suspected wrongdoers can create legal problems for you and compromise a proper investigation.`,
            },
            {
              type: "scenario",
              title: "The supplier invoices",
              situation: `Nosipho Gumede is a procurement officer at a manufacturing company in Pietermaritzburg. While reconciling accounts, she notices that a newly appointed maintenance supplier has been paid R2.3 million in four months, far above budget. The supplier's registered address matches the residential address of a senior operations manager, Hennie de Bruyn, who approved most of the invoices. Hennie is well liked and influential.`,
              question: "What should Nosipho do?",
              options: [
                { text: "Ask Hennie directly about the address match to give him a chance to explain.", quality: "poor", feedback: `Confronting a suspected wrongdoer risks evidence being destroyed or altered and could expose Nosipho to retaliation. When a senior person may be directly involved, the concern should go to an independent channel.` },
                { text: "Report the facts she observed to internal audit, compliance or the ethics hotline, without accusing anyone, and keep her own notes.", quality: "best", feedback: `These are serious red flags involving a senior person, so normal line management may not be safe or appropriate. Reporting facts to an independent internal channel lets trained people investigate and gives her the protections that come with using proper channels.` },
                { text: "Investigate further by searching company records and the supplier's other clients before reporting.", quality: "poor", feedback: `Going beyond her normal duties could compromise an investigation and expose her to legal risk. She already has enough for a reasonable concern.` },
                { text: "Mention her concern to her own manager and leave it with them.", quality: "ok", feedback: `Raising it with a manager is often right, but given the seniority and influence of the person involved, an independent channel is safer and more likely to lead to a proper investigation. Her manager could reasonably be informed as well, if she trusts them.` },
              ],
            },
            {
              type: "reflection",
              key: "ej-speaking-up",
              prompt: "Do you know your organisation's channels for raising a concern, including any ethics or whistle-blowing line? What would make you hesitate to use them?",
            },
            {
              type: "takeaways",
              items: [
                "Speaking up ranges from asking a question to a formal protected disclosure; choose the right rung.",
                "Focus on facts, not accusations; you need a reasonable basis, not proof.",
                "Do not investigate or confront suspected wrongdoers yourself.",
                "Legal protections generally depend on using proper channels; know your policy and seek advice for serious disclosures.",
              ],
            },
          ],
        },
        {
          id: "leading-an-ethical-team",
          title: "Leading an ethical team",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `People learn what is really acceptable in an organisation not from the code of conduct but from what their manager does, rewards and tolerates. A manager who hits target by cutting corners, or who ignores a top performer's shortcuts, teaches the team more about ethics than any training course.

South Africa's King IV Report on corporate governance places ethical leadership at the heart of good governance. In plain terms, it describes ethical leaders as people who act with integrity, are competent, take responsibility for the consequences of their decisions, are accountable, treat stakeholders fairly and are transparent. Although King IV is written for boards, these qualities apply to leaders at every level.`,
            },
            {
              type: "framework",
              title: "Four levers of an ethical team culture",
              steps: [
                { name: "Model it", description: "Your behaviour sets the standard. Declare your own gifts, admit your own mistakes, and refuse shortcuts visibly, especially under pressure." },
                { name: "Design for it", description: "Look at targets and incentives. If the only way to hit a target is to cut corners, the target is part of the problem. Balance outcome measures with quality and conduct measures." },
                { name: "Talk about it", description: "Discuss grey areas openly in team meetings: 'What would you do if a client asked for this?' Normalising the conversation makes it easier to raise real concerns." },
                { name: "Respond well", description: "When someone raises a concern, thank them, take it seriously, protect them from retaliation and tell them what happened as far as you can. One bad response can silence a team for years." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Beware the 'whatever it takes' message",
              md: `Phrases like "I don't care how, just get it done" or "make the numbers work" may be meant as motivation, but they can be heard as permission. Be explicit: "I want us to hit this target, and I want us to do it the right way. If those two conflict, come and talk to me."`,
            },
            {
              type: "text",
              md: `How a leader responds to a concern matters even more than how they respond to success. When someone brings you bad news, your first reaction will be remembered. Defensiveness, irritation or questioning the person's motives sends a clear signal that speaking up is risky.

A practical script for receiving a concern: **"Thank you for raising this. I know it isn't easy. Tell me what you've seen. Here is what I'll do next, and I'll come back to you by [date]."** Then follow through, even if the outcome is that there was no wrongdoing.`,
            },
            {
              type: "scenario",
              title: "The star performer's shortcut",
              situation: `Charlotte Dube manages a team of financial advisers at a wealth-management firm in Johannesburg. Her top performer, Andile Shabalala, brings in a third of the team's new business. A junior adviser tells Charlotte privately that Andile regularly skips parts of the required client risk-profiling process to close deals faster, and that clients are sometimes placed in products riskier than their profiles suggest.`,
              question: "What should Charlotte do?",
              options: [
                { text: "Have an informal word with Andile and ask him to be more careful, without involving anyone else.", quality: "poor", feedback: `Skipping required risk profiling could harm clients and breach regulatory obligations. An informal word does not check the scale of the problem or protect affected clients, and it may expose the junior adviser.` },
                { text: "Thank the junior adviser, review a sample of Andile's client files against the required process, involve compliance, and address the findings consistently regardless of his performance.", quality: "best", feedback: `Charlotte takes the concern seriously, verifies the facts, involves the right specialists, protects clients and treats her star by the same rules as everyone else. The rest of the team will notice.` },
                { text: "Wait until the next routine compliance review to see whether anything is found.", quality: "ok", feedback: `Routine reviews may catch it, but she now has specific information about possible client harm. Waiting means more clients may be affected, and the junior adviser learns that speaking up achieves nothing.` },
                { text: "Ask the junior adviser for written evidence before taking any action.", quality: "poor", feedback: `Placing the burden of proof on the person who raised the concern discourages speaking up. Charlotte has the access and authority to check the files herself.` },
              ],
            },
            {
              type: "reflection",
              key: "ej-team-culture",
              prompt: "If your team were asked anonymously whether they could raise an ethical concern with you safely, what do you think they would say? What is one thing you could do to make the answer more confidently 'yes'?",
            },
            {
              type: "takeaways",
              items: [
                "Teams learn ethics from what their leader does, rewards and tolerates.",
                "Ethical leadership, as King IV describes it, combines integrity, competence, responsibility, accountability, fairness and transparency.",
                "Model it, design targets for it, talk about it and respond well to concerns.",
                "Apply the same standards to star performers; everyone is watching.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "ej-m4-q1",
          prompt: "You suspect a senior manager is involved in irregular payments. What is the most appropriate channel?",
          options: [
            "An independent internal channel, such as internal audit, compliance or the ethics line",
            "A direct conversation with the senior manager",
            "A post on social media",
            "Your own investigation using company records",
          ],
          correctIndex: 0,
          explanation: "When a senior person may be involved, independent channels protect both the investigation and you. Confronting or investigating yourself can compromise the process.",
        },
        {
          id: "ej-m4-q2",
          prompt: "Which approach to raising a concern is most effective and safe?",
          options: [
            "Waiting until you have conclusive proof",
            "Describing the facts you observed without making accusations",
            "Naming the person you believe is guilty",
            "Sharing your concern with colleagues first to see if they agree",
          ],
          correctIndex: 1,
          explanation: "Factual reports are easier to investigate and protect you if your suspicion turns out to be wrong. You do not need proof, only a reasonable basis.",
        },
        {
          id: "ej-m4-q3",
          prompt: "A manager tells the team: 'I don't care how, just hit the target.' What is the main risk?",
          options: [
            "The team will hit the target too early",
            "The target will be too low",
            "There is no risk; it is just motivation",
            "The team may hear it as permission to cut corners",
          ],
          correctIndex: 3,
          explanation: "Leaders' words are interpreted under pressure. Being explicit that results must be achieved the right way reduces the risk of misconduct.",
        },
        {
          id: "ej-m4-q4",
          prompt: "A team member raises a concern about a top performer. What should the manager do first?",
          options: [
            "Ask the team member to provide written proof",
            "Protect the top performer's reputation",
            "Thank them, take it seriously and check the facts with appropriate support",
            "Tell the top performer who raised the concern",
          ],
          correctIndex: 2,
          explanation: "The response to the first concern shapes whether anyone speaks up again. Thanking, verifying and protecting the person who raised it are essential.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "ej-final-q1",
        prompt: "Two days before quarter-end, a client verbally confirms a large order but cannot sign until next week. Your manager suggests booking it now 'since it's certain'. What is the best response?",
        options: [
          "Book it now; the order is certain",
          "Book half of it as a compromise",
          "Record it when the agreement is actually signed, and explain the timing with evidence that the deal is secure",
          "Ask the client to sign a backdated form",
        ],
        correctIndex: 2,
        explanation: "Revenue and orders must be recorded when they actually occur. Explaining the timing protects the forecast's credibility without misstating results.",
      },
      {
        id: "ej-final-q2",
        prompt: "A supplier currently bidding for a contract you are evaluating invites you to a weekend golf day at a luxury resort. What should you do?",
        options: [
          "Accept, since golf days are common networking events",
          "Accept and declare it afterwards",
          "Accept but pay for your own accommodation",
          "Decline, because the timing during a tender makes it an inducement risk",
        ],
        correctIndex: 3,
        explanation: "Timing is critical. Hospitality offered during a live tender to someone evaluating it creates a serious conflict, whatever the intent.",
      },
      {
        id: "ej-final-q3",
        prompt: "A colleague says: 'Everyone in the industry does it, so it can't be that bad.' Which tool best tests this reasoning?",
        options: [
          "The front-page test: would you be comfortable if the practice were reported publicly?",
          "The rule test only",
          "Asking your colleague to justify it in writing",
          "Checking what competitors do",
        ],
        correctIndex: 0,
        explanation: "'Everyone does it' is a common rationalisation. The front-page test asks whether the practice would survive public scrutiny, which common practices often do not.",
      },
      {
        id: "ej-final-q4",
        prompt: "Your marketing team wants to use customer purchase data to target people buying health-related products. What is the most important consideration?",
        options: [
          "Whether the campaign will increase sales",
          "Whether competitors already do this",
          "Health-related information is sensitive and usually requires specific consent and careful handling",
          "Whether the data is stored in the cloud",
        ],
        correctIndex: 2,
        explanation: "Privacy laws such as POPIA give special protection to sensitive information, including health. Generic marketing consent is unlikely to be sufficient, and trust is at stake.",
      },
      {
        id: "ej-final-q5",
        prompt: "You discover that a calculation your firm already shared with a client was wrong and will add cost and delay. What is the best course of action?",
        options: [
          "Correct it quietly in the next phase",
          "Inform the client promptly with an explanation and a recovery plan",
          "Wait until the client notices",
          "Ask a junior colleague to recheck it over the next month",
        ],
        correctIndex: 1,
        explanation: "The client is relying on the incorrect figure. Early disclosure with a plan is the 'third option' that preserves integrity and usually the relationship.",
      },
      {
        id: "ej-final-q6",
        prompt: "Your cousin applies for a role in your team. You are on the interview panel. What should you do?",
        options: [
          "Declare the relationship and step back from the selection process",
          "Interview them but score objectively",
          "Say nothing, since you will be fair",
          "Ask HR to reject the application",
        ],
        correctIndex: 0,
        explanation: "A close family relationship is a clear conflict of interest. Declaring it and stepping back protects the process, the candidate and you. Rejecting the application outright would be unfair.",
      },
      {
        id: "ej-final-q7",
        prompt: "A general manager asks you to use an optimistic forecast to avoid head-office cost cuts. Your analysis supports a lower figure. What is the best approach?",
        options: [
          "Use the GM's figure, since they know the business",
          "Split the difference",
          "Refuse to discuss it",
          "Present an evidence-based base case with a clearly labelled upside scenario and its assumptions",
        ],
        correctIndex: 3,
        explanation: "A transparent range respects both honesty and local knowledge. Shaded figures, including compromises without evidence, mislead decision-makers.",
      },
      {
        id: "ej-final-q8",
        prompt: "You notice that a colleague's expense claims have gradually increased and now regularly include weekend meals. Which blind spot might explain how this developed?",
        options: [
          "Authority",
          "Incrementalism",
          "Euphemism",
          "Framing as a business decision",
        ],
        correctIndex: 1,
        explanation: "Small increases over time shift what feels normal, so the colleague may not notice that standards have changed. This is why the first step matters.",
      },
      {
        id: "ej-final-q9",
        prompt: "You want to summarise confidential employee survey comments quickly. A free online AI tool is available but not approved by your company. What should you do?",
        options: [
          "Use it, since you will check the output",
          "Use it after removing obvious names",
          "Summarise using approved tools or manually, and raise the need for an approved tool",
          "Ask a friend outside the company to summarise them",
        ],
        correctIndex: 2,
        explanation: "Putting personal information into unapproved external tools risks exposing it. Using approved methods protects the data, and raising the need helps the organisation adopt tools safely.",
      },
      {
        id: "ej-final-q10",
        prompt: "A junior colleague tells you, as their manager, about a possible regulatory breach by a senior colleague. Which response best supports a speaking-up culture?",
        options: [
          "Ask them to keep it quiet until you have spoken to the senior colleague",
          "Ask them for written proof before acting",
          "Tell them they may have misunderstood",
          "Thank them, take it seriously, involve the appropriate specialists and update them on progress where possible",
        ],
        correctIndex: 3,
        explanation: "How a manager handles a concern determines whether anyone speaks up again. Gratitude, seriousness, proper process and follow-up all matter.",
      },
      {
        id: "ej-final-q11",
        prompt: "An advert says 'Save up to 70%', but only one product has that discount; most are 10–15% off. What is the main ethical problem?",
        options: [
          "It creates a misleading overall impression, even if technically accurate",
          "It is illegal in all circumstances",
          "Discounts should never be advertised",
          "The percentages are too specific",
        ],
        correctIndex: 0,
        explanation: "Technically true claims can still mislead. The reversibility test asks how a reasonable customer would understand it; most would expect substantial savings across the range.",
      },
      {
        id: "ej-final-q12",
        prompt: "Which action by a leader most strongly builds an ethical team culture?",
        options: [
          "Circulating the code of conduct annually",
          "Visibly declining a shortcut under pressure and explaining why",
          "Rewarding results regardless of how they were achieved",
          "Avoiding discussion of ethical dilemmas to keep meetings focused",
        ],
        correctIndex: 1,
        explanation: "Teams learn from what leaders do, especially under pressure. Visible modelling teaches far more than documents or slogans.",
      },
    ],
  },
};

export default course;
