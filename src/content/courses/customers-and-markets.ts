import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "customers-and-markets",
  description: `Every business decision is ultimately a bet on customers: who they are, what they value, what they will pay, and who else is competing for their attention. Yet in many organisations only a handful of people think about customers and markets in a structured way. Everyone else works from assumptions, anecdotes or the last complaint they heard.

**Customers & Markets** gives you the practical tools to think clearly about the commercial landscape your organisation operates in. You will learn to identify who really makes buying decisions, uncover what customers value (as opposed to what they say in surveys), segment a market so it can be acted on, size an opportunity from the bottom up, analyse the competitive forces that shape profitability, and articulate where your company wins and why.

The course is built around realistic examples from banking, healthcare, industrial services, software, retail and energy, in South Africa and beyond, with interactive scenarios that ask you to make the judgement calls marketers, product managers and commercial leaders make every week. Whatever your role, you will leave able to contribute sharper customer insight to every conversation about growth.`,
  outcomes: [
    "Identify the different roles in a buying decision, including users, payers, deciders and influencers",
    "Uncover what customers value using interviews, behavioural data and observation, not just surveys",
    "Segment a market using needs and behaviour, and test whether segments are actionable",
    "Choose target segments by weighing market attractiveness against your ability to win",
    "Estimate a market's size from the bottom up and challenge inflated top-down figures",
    "Analyse an industry's competitive forces and explain what they mean for profitability",
    "Articulate your organisation's positioning and use win/loss evidence to improve it",
  ],
  audience: [
    "Professionals in sales, marketing, product, customer service and business development",
    "Specialists in operations, finance or technology who want to understand the customer side of the business",
    "New managers who need to contribute to strategy and planning discussions",
    "Entrepreneurs testing whether there is a real market for their idea",
  ],
  modules: [
    // ───────────────────────── MODULE 1 ─────────────────────────
    {
      id: "m1-understanding-customers",
      title: "Understanding Customers",
      summary:
        "Before you can serve customers well, you need to know who they really are and what they really value. This module separates the different people in a buying decision and shows you how to find out what matters to them.",
      lessons: [
        {
          id: "m1-who-is-the-customer",
          title: "Who is the customer, really?",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `"Who is your customer?" sounds like a simple question. In practice, the answer is often several people with different interests.

Consider a child's school uniform. The **user** is the child, who cares about comfort and not looking odd. The **payer** is a parent, who cares about price and durability. The **decider** is often the school, which sets the specification and may choose an approved supplier. The **influencers** include other parents, the school governing body and, increasingly, social media. A uniform supplier that only thinks about one of these will struggle.

In business-to-business (B2B) markets, this group is called the **decision-making unit**, and it can be large.`,
            },
            {
              type: "framework",
              title: "Roles in a buying decision",
              steps: [
                { name: "User", description: "The person who uses the product day to day. Cares about ease of use, reliability and how it affects their work." },
                { name: "Payer or budget holder", description: "Whoever funds the purchase. Cares about cost, return on investment and budget fit." },
                { name: "Decider", description: "Has final authority to say yes. May be the payer, a committee or a senior executive." },
                { name: "Influencer", description: "Shapes the decision without owning it: technical experts, consultants, peers, professional bodies." },
                { name: "Gatekeeper", description: "Controls access to information or decision-makers, such as procurement, personal assistants or IT security." },
                { name: "Blocker", description: "Can stop the purchase even if others want it: legal, compliance, a sceptical department head." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Selling infusion pumps to a hospital group",
              md: `**MedFlow Devices**, a fictional supplier of infusion pumps, is bidding to supply a private hospital group with 900 beds across six hospitals.

- **Users**: ICU and ward nurses, who want pumps that are quick to set up and have clear alarms.
- **Influencers**: the clinical engineering team (maintenance and reliability), and the head of pharmacy (drug libraries and dosing safety).
- **Gatekeeper**: group procurement, which runs a formal tender and controls contact with the evaluators.
- **Payer**: the hospital group's finance function, which cares about total cost over seven years, including consumables.
- **Decider**: a committee chaired by the group's clinical executive.
- **Potential blocker**: IT, if the pumps need to connect to the hospital network and fail its security review.

MedFlow's previous bid lost even though nurses preferred its pumps. Procurement scored it as more expensive because the bid quoted only the device price, while a competitor quoted the seven-year total including consumables, which was lower.`,
            },
            {
              type: "text",
              md: `The lesson from MedFlow is that **every role needs to hear the value in its own terms**. Nurses need to see ease of use and safety. Clinical engineering wants uptime and service response times. Finance needs total cost of ownership. IT needs security documentation early, not after the decision. Missing any one of them can lose the deal, regardless of how good the product is.

This applies inside organisations too. If you are proposing a new internal system, the "customers" include the people who will use it, the manager who funds it, the executive who approves it and the IT or compliance teams who could block it.`,
            },
            {
              type: "scenario",
              title: "The enthusiastic champion",
              situation: `You are an account manager at a software company selling a fleet-tracking system. The operations manager at a large logistics firm loves your demo and says, "I want this. Send me a proposal." You have not met anyone else at the company. Your quarter ends in three weeks.`,
              question: "What is the best next step?",
              options: [
                {
                  text: "Send a proposal immediately while the operations manager is enthusiastic.",
                  quality: "ok",
                  feedback:
                    "Momentum matters, but an enthusiastic user is rarely the only decision-maker for a significant purchase. A proposal sent now may sit with finance or IT, who have not seen the value, and stall.",
                },
                {
                  text: "Ask the operations manager who else will be involved in the decision, what each person will care about, and whether you can help them build the case for finance and IT.",
                  quality: "best",
                  feedback:
                    "This maps the decision-making unit and turns your champion into a partner. You learn who the payer, decider and potential blockers are, and you can tailor the proposal so that each hears the value in their own terms. It may take slightly longer, but it is far more likely to close.",
                },
                {
                  text: "Offer a discount if they sign before quarter-end.",
                  quality: "poor",
                  feedback:
                    "A discount does not help if the operations manager cannot approve the purchase alone. It gives away margin and signals that your price is flexible, without addressing who needs to say yes.",
                },
                {
                  text: "Go over the operations manager's head and contact the CEO directly.",
                  quality: "poor",
                  feedback:
                    "Bypassing your champion risks damaging the relationship and their credibility internally. It also assumes the CEO is the decider, which may not be the case.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cm-m1-decision-unit",
              prompt:
                "Choose an important customer of your organisation (or an internal customer of your team). Who plays each role in their buying decision? Which role do you understand least?",
            },
            {
              type: "takeaways",
              items: [
                "A customer is often several people: users, payers, deciders, influencers, gatekeepers and blockers.",
                "In B2B markets, map the whole decision-making unit before assuming a deal is likely.",
                "Each role needs to hear the value in its own terms: usability, cost, risk, security.",
                "The same thinking applies to internal proposals, where colleagues are your customers.",
              ],
            },
          ],
        },
        {
          id: "m1-what-customers-value",
          title: "What customers value (and how to find out)",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Customers rarely tell you directly what they value most. Not because they are hiding it, but because people are poor at predicting their own behaviour and at explaining their motives. Ask people whether they would pay more for an eco-friendly product and many say yes; watch what they buy and far fewer do.

That does not mean you should ignore what customers say. It means combining what they **say** with what they **do**, and understanding the **context** in which they choose.`,
            },
            {
              type: "table",
              caption: "Ways to learn what customers value",
              headers: ["Method", "What it is good for", "Limitations"],
              rows: [
                ["Surveys", "Measuring how common a view is across many customers", "People answer the question asked, not the one that matters; stated intentions overstate real behaviour"],
                ["In-depth interviews", "Understanding motives, frustrations and the context of decisions", "Small samples; skilled interviewing needed to avoid leading questions"],
                ["Behavioural data", "What customers actually do: purchases, usage, churn, complaints", "Shows what, not why; only covers your existing customers"],
                ["Observation", "Seeing problems customers do not notice or mention", "Time-consuming; may change behaviour if people know they are observed"],
                ["Experiments", "Testing real responses to price, features or messages", "Needs careful design; can annoy customers if poorly handled"],
              ],
            },
            {
              type: "framework",
              title: "Asking better questions in customer interviews",
              steps: [
                { name: "Ask about the past, not the future", description: "\"Tell me about the last time you switched supplier\" yields facts. \"Would you switch for a better price?\" yields guesses." },
                { name: "Follow the frustration", description: "When someone sighs, laughs or complains, ask them to say more. The strongest needs often sit behind minor irritations." },
                { name: "Ask what they did instead", description: "Workarounds (spreadsheets, extra staff, calling a friend) reveal needs that no current product meets." },
                { name: "Avoid pitching", description: "The moment you describe your idea, people become polite. Understand the problem first; test the solution separately." },
                { name: "Ask about money and time", description: "\"What does this problem cost you?\" turns a complaint into a measure of how much a solution is worth." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Ithemba Bank discovers what small businesses value",
              md: `**Ithemba Bank**, a fictional mid-sized South African bank, surveyed small business clients. Their top request was "lower fees". The bank cut fees by 15% on its business account. Six months later, client attrition had not improved.

In-depth interviews told a different story. Owners rarely mentioned fees unprompted. What frustrated them was **how long it took to get credit approved** (often three to four weeks) and having to resubmit the same documents every time. One owner of a catering business said: "When a big order comes in, I need stock money in days, not weeks. I would pay more for that."

The bank introduced a pre-approved revolving credit facility for clients with good transaction history. Uptake was strong and attrition among those clients fell by a third.`,
            },
            {
              type: "scenario",
              title: "The survey result",
              situation: `You work in product at a medical scheme administrator. A survey of 4 000 members shows that 68% "would value" a new app feature letting them compare specialists' prices before booking. The development cost is around R3 million. Your analytics show that only 9% of members currently use the existing app at all.`,
              question: "What is the most sensible next step?",
              options: [
                {
                  text: "Build it; two-thirds of members want it.",
                  quality: "poor",
                  feedback:
                    "\"Would value\" is a stated preference, not a commitment. With only 9% of members using the app, even strong interest may not translate into use. A R3 million build based on a hypothetical survey answer is a costly way to find out.",
                },
                {
                  text: "Interview members who recently booked a specialist about how they chose and what they wished they had known, and test a simple version (such as a price list for a few high-volume specialties) to measure real use.",
                  quality: "best",
                  feedback:
                    "This combines what people say with what they do. Interviews reveal whether price comparison is genuinely important at the moment of booking (or whether referral from their GP dominates). A low-cost test shows real behaviour before committing R3 million.",
                },
                {
                  text: "Drop the idea; app usage is too low to justify any investment.",
                  quality: "ok",
                  feedback:
                    "Low usage is an important signal, but it may be low precisely because the app lacks useful features. Dropping the idea without understanding why usage is low could miss a real need.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cm-m1-say-vs-do",
              prompt:
                "Think of something your organisation believes customers value. Is that belief based on what customers say, what they do, or both? How could you test it?",
            },
            {
              type: "takeaways",
              items: [
                "What customers say they value and what they actually do often differ.",
                "Combine surveys, interviews, behavioural data, observation and experiments.",
                "Ask about past behaviour, follow frustrations and look for workarounds.",
                "Test cheaply with real behaviour before investing heavily on the strength of stated preferences.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "A hospital's IT department rejects a new patient-monitoring system because it does not meet network security requirements, even though clinicians and finance support it. Which role has IT played?",
          options: ["User", "Payer", "Blocker", "Influencer"],
          correctIndex: 2,
          explanation:
            "A blocker can stop a purchase even when others want it. In B2B sales, compliance, legal and IT security often play this role. Engaging them early, with documentation, prevents late surprises.",
        },
        {
          id: "m1q2",
          prompt: "Which interview question is most likely to produce reliable insight?",
          options: [
            "\"Tell me about the last time you changed your banking provider. What prompted it?\"",
            "\"Would you switch banks for lower fees?\"",
            "\"Don't you think our app is easier to use?\"",
            "\"How much would you pay for a better business account?\"",
          ],
          correctIndex: 0,
          explanation:
            "Questions about specific past behaviour produce facts. Questions about hypothetical future behaviour produce guesses, and leading questions produce polite agreement.",
        },
        {
          id: "m1q3",
          prompt: "A survey shows customers' top request is lower prices, but cutting prices does not improve retention. What is the most likely explanation?",
          options: [
            "The price cut was too small",
            "Customers were lying",
            "Retention cannot be improved",
            "Price was an easy answer to a survey question, while the real cause of attrition lay elsewhere",
          ],
          correctIndex: 3,
          explanation:
            "When asked what they want, customers often name price because it is obvious and universal. The actual reasons for leaving, such as slow service or poor fit, are often only discovered through interviews and behavioural data, as in the Ithemba Bank example.",
        },
        {
          id: "m1q4",
          prompt: "MedFlow's bid lost even though nurses preferred its pumps. What was the most important lesson?",
          options: [
            "Nurses' opinions do not matter in hospital purchasing",
            "Each role in the decision needs to see the value in its own terms, such as finance seeing total cost of ownership",
            "MedFlow should have cut its price",
            "Tenders are always won on price",
          ],
          correctIndex: 1,
          explanation:
            "MedFlow addressed the users but not the payer. By quoting only device price, it looked more expensive than a competitor quoting seven-year total cost including consumables. Users matter, but finance and procurement also need the case in their terms.",
        },
      ],
    },
    // ───────────────────────── MODULE 2 ─────────────────────────
    {
      id: "m2-segmentation-and-targeting",
      title: "Segmentation and Targeting",
      summary:
        "No organisation can serve everyone equally well. This module shows how to divide a market into meaningful segments and how to choose which ones to prioritise, using evidence rather than instinct.",
      lessons: [
        {
          id: "m2-segmenting-a-market",
          title: "Segmenting a market",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `**Segmentation** means dividing a market into groups of customers who have similar needs and respond similarly to an offer. It matters because a product, price or message designed for "everyone" usually fits no one particularly well.

The most common mistake is segmenting by easy-to-collect characteristics that do not actually predict behaviour. Two 40-year-old managers in Sandton may have the same age, income and suburb, yet one wants a bank that offers the lowest fees and the other wants a dedicated private banker. Demographics put them in the same box; their needs put them in different ones.`,
            },
            {
              type: "table",
              caption: "Bases for segmentation",
              headers: ["Basis", "Consumer examples", "Business examples", "Strength"],
              rows: [
                ["Demographic or firmographic", "Age, income, location", "Industry, company size, region", "Easy to measure and reach"],
                ["Needs or benefits sought", "Convenience, prestige, lowest price", "Speed, reliability, compliance support", "Best predictor of what will appeal"],
                ["Behavioural", "Purchase frequency, channel used, loyalty", "Order size, payment behaviour, product usage", "Based on what customers actually do"],
                ["Value", "Lifetime value, profitability", "Revenue, margin, growth potential", "Shows where to invest effort"],
              ],
            },
            {
              type: "text",
              md: `The most useful segmentations usually **start with needs or behaviour** and then describe each segment in demographic terms so the business can find and reach those customers.

Here is how Ithemba Bank segmented its small business clients after the research described in Module 1.`,
            },
            {
              type: "table",
              caption: "Ithemba Bank: small business segments",
              headers: ["Segment", "Core need", "Typical profile", "Share of clients", "Share of revenue"],
              rows: [
                ["Cash-flow jugglers", "Fast access to working capital", "Caterers, contractors, wholesalers; 5–50 staff; seasonal or lumpy income", "22%", "41%"],
                ["Digital self-starters", "Low-cost, app-first banking", "Freelancers, online sellers, consultants; 1–3 people", "38%", "14%"],
                ["Established professionals", "Advice and relationship", "Medical, legal and accounting practices; stable income", "15%", "29%"],
                ["Survival traders", "Simple, low-fee transactions", "Spaza shops, informal traders, micro-enterprises", "25%", "16%"],
              ],
            },
            {
              type: "framework",
              title: "Five tests of a useful segment",
              steps: [
                { name: "Distinct", description: "Customers within the segment are similar to each other and different from other segments in ways that matter." },
                { name: "Measurable", description: "You can estimate how many customers are in it and what they are worth." },
                { name: "Substantial", description: "It is big enough, in revenue or strategic value, to justify a tailored approach." },
                { name: "Reachable", description: "You can identify and communicate with its members through channels you can use." },
                { name: "Actionable", description: "You can design an offer, price or service that responds to its needs." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Segmentation changes priorities",
              md: `Before segmenting, Ithemba Bank treated all small business clients similarly and focused its marketing on the largest group by number, the digital self-starters. After segmenting, it saw that **cash-flow jugglers** were only 22% of clients but 41% of revenue, and that their core need (fast credit) was poorly served. That single insight redirected product development, credit processes and relationship-manager time.`,
            },
            {
              type: "scenario",
              title: "The new segmentation",
              situation: `Your marketing team at a furniture retailer has proposed segmenting customers by age group: under 30, 30 to 45, 46 to 60, and over 60. Each segment would get different advertising. Sales data shows that the biggest differences in what customers buy relate to life events (first home, new baby, downsizing), not age.`,
              question: "How should you respond?",
              options: [
                {
                  text: "Accept the age segments; they are easy to target with digital advertising.",
                  quality: "ok",
                  feedback:
                    "Reachability matters, but these segments may fail the \"distinct\" and \"actionable\" tests. A 32-year-old buying a first home and a 32-year-old with a new baby want very different things. Easy targeting of the wrong groups is not efficient.",
                },
                {
                  text: "Suggest segments based on life events, such as first home, growing family and downsizing, and then use age and other data to help find and reach each group.",
                  quality: "best",
                  feedback:
                    "This starts with what drives behaviour (needs triggered by life events) and uses demographics as a tool for reaching the segment. The offers, messages and even store layouts can then respond to real needs.",
                },
                {
                  text: "Avoid segmentation; furniture appeals to everyone.",
                  quality: "poor",
                  feedback:
                    "Everyone needs furniture, but people want very different things depending on circumstances. Without segmentation, marketing messages and product ranges become generic and less effective.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Segmentation groups customers with similar needs who respond similarly to an offer.",
                "Needs-based and behavioural segments predict behaviour better than demographics alone.",
                "Use demographics to describe and reach segments once they are defined by needs.",
                "Test segments: distinct, measurable, substantial, reachable and actionable.",
              ],
            },
          ],
        },
        {
          id: "m2-choosing-where-to-play",
          title: "Choosing where to play",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Once you have segments, you must decide which to prioritise. This is **targeting**, and it means making explicit choices about where to focus resources and, just as importantly, where not to.

A useful way to structure the choice is to score each segment on two dimensions:

- **Attractiveness**: how valuable is this segment? Consider size, growth, profitability, competitive intensity and strategic fit.
- **Ability to win**: how well placed are we to serve it better than alternatives? Consider our products, brand, channels, cost position and capabilities.`,
            },
            {
              type: "table",
              caption: "Ithemba Bank: scoring its segments (1 = low, 5 = high)",
              headers: ["Segment", "Size and growth", "Profitability", "Competition (5 = weak)", "Attractiveness (average)", "Ability to win"],
              rows: [
                ["Cash-flow jugglers", "4", "5", "3", "4.0", "4: strong credit data and relationship managers"],
                ["Digital self-starters", "5", "2", "1", "2.7", "2: digital-only banks have a better app and lower costs"],
                ["Established professionals", "3", "4", "2", "3.0", "3: competes with large banks' private offerings"],
                ["Survival traders", "4", "1", "3", "2.7", "2: few branches in townships; high cost to serve"],
              ],
            },
            {
              type: "text",
              md: `The scoring suggests Ithemba should **prioritise cash-flow jugglers**: attractive and a segment where it has real advantages. It should probably **maintain** established professionals, and think carefully about **digital self-starters**, which are numerous and growing but intensely competitive and low-margin for a bank without a digital cost structure.

Scores like these are judgements, not facts. Their value is in making the reasoning explicit so it can be debated. Two people who disagree about a segment can usually identify exactly which score they disagree about, which is far more productive than arguing about conclusions.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "The appeal of the biggest segment",
              md: `The largest segment is not automatically the best. It often attracts the most competitors, which drives down prices. A smaller segment where you have a clear advantage and customers value what you do can be much more profitable. Many successful companies began by dominating a niche that larger rivals ignored.`,
            },
            {
              type: "scenario",
              title: "The township expansion",
              situation: `Ithemba's executive committee is debating whether to invest R60 million in a network of township service points targeting survival traders. A board member argues that it is a large, underserved market and that serving it fits the bank's purpose. The analysis scores the segment low on profitability and ability to win with the current model.`,
              question: "What is the most useful contribution to the debate?",
              options: [
                {
                  text: "Reject the idea; the scores are low.",
                  quality: "ok",
                  feedback:
                    "The scores are a useful guide, but they reflect the current model. A different model (such as partnering with retailers who already have township footprints, or using mobile agents) might change both cost to serve and ability to win. Rejecting the segment rules that out without examining it.",
                },
                {
                  text: "Support the board member; purpose should outweigh profit.",
                  quality: "ok",
                  feedback:
                    "Purpose is a legitimate consideration, and serving underserved markets can be strategically valuable. But a R60 million investment that does not reach sustainability will not serve customers for long. Purpose and economics need to be reconciled, not traded off blindly.",
                },
                {
                  text: "Ask what would have to be true to win in this segment, such as a lower-cost service model through retail partners, and propose a small pilot to test those assumptions before committing R60 million.",
                  quality: "best",
                  feedback:
                    "This respects both the strategic case and the economics. It reframes the question from \"yes or no\" to \"under what model could we win?\", and uses a pilot to test cost to serve and uptake. It gives the board a way forward that serves the purpose without gambling the full investment.",
                },
                {
                  text: "Recommend targeting all four segments equally to avoid missing out.",
                  quality: "poor",
                  feedback:
                    "Trying to serve every segment equally spreads resources thin and usually means serving none of them well. Targeting is about making choices.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cm-m2-where-to-play",
              prompt:
                "Which customer segments does your organisation prioritise, either explicitly or in practice? Is there a segment it serves out of habit that scores poorly on attractiveness or ability to win?",
            },
            {
              type: "takeaways",
              items: [
                "Targeting means choosing which segments to prioritise, and which not to.",
                "Score segments on attractiveness and on your ability to win.",
                "Make scores explicit so disagreements can be traced to specific assumptions.",
                "The largest segment is not automatically the best; advantage often matters more than size.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "Which segmentation of a gym's customers is most likely to help it design better offers?",
          options: [
            "By age group",
            "By suburb",
            "By gender",
            "By main goal and behaviour: weight loss, sport performance, social fitness, rehabilitation",
          ],
          correctIndex: 3,
          explanation:
            "Needs-based segments predict what will appeal: classes, coaching, equipment, pricing and messages. Age, suburb and gender may help reach each group, but they do not explain what customers want from the gym.",
        },
        {
          id: "m2q2",
          prompt: "A segment is large and growing, but has many aggressive competitors and low margins, and your company has no clear advantage in it. What does the attractiveness and ability-to-win analysis suggest?",
          options: [
            "Make it a lower priority unless you can find a way to build a real advantage",
            "Prioritise it because it is large",
            "Prioritise it because it is growing",
            "Enter it with lower prices than competitors",
          ],
          correctIndex: 0,
          explanation:
            "Size and growth make a segment look appealing, but intense competition and low margins reduce attractiveness, and without an advantage your ability to win is weak. Entering on price alone usually worsens margins further.",
        },
        {
          id: "m2q3",
          prompt: "Which of the five tests does a segment fail if you cannot identify or communicate with its members?",
          options: ["Distinct", "Substantial", "Reachable", "Measurable"],
          correctIndex: 2,
          explanation:
            "A segment may be well defined and valuable, but if you cannot find its members or reach them through your channels, you cannot act on it. Reachability is often where purely needs-based segments need demographic or behavioural markers.",
        },
        {
          id: "m2q4",
          prompt: "Ithemba Bank's cash-flow jugglers are 22% of clients but 41% of revenue. What is the most important implication?",
          options: [
            "Other segments should be dropped",
            "This segment deserves disproportionate attention, particularly because its core need is poorly served",
            "The bank should raise fees for this segment",
            "Revenue share does not matter; client numbers do",
          ],
          correctIndex: 1,
          explanation:
            "A segment generating nearly twice its share of revenue is highly valuable. Combined with an unmet need (fast credit), it is a clear priority for investment. That does not mean dropping others, but resources should reflect value.",
        },
      ],
    },
    // ───────────────────────── MODULE 3 ─────────────────────────
    {
      id: "m3-markets-and-competition",
      title: "Markets and Competition",
      summary:
        "How big is the opportunity, and how hard will it be to capture? This module teaches bottom-up market sizing and shows how the structure of an industry shapes how much profit anyone can make in it.",
      lessons: [
        {
          id: "m3-sizing-a-market",
          title: "Sizing a market from the bottom up",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Market sizes appear in almost every business plan, and most of them are too big. The typical pitch says: "The market is worth R50 billion. If we capture just 1%, that is R500 million." The problem is that the R50 billion often includes customers you cannot reach, products you do not sell and spending that will never switch.

A more honest approach uses three nested measures:

- **Total addressable market (TAM)**: total demand for this kind of product or service, if every possible customer bought it.
- **Serviceable addressable market (SAM)**: the part of the TAM you could realistically serve, given your product, geography and channels.
- **Serviceable obtainable market (SOM)**: the share of the SAM you can realistically win in a given period, given competition and your capacity.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Lumen Solar: sizing from the bottom up",
              md: `**Lumen Solar**, a fictional company, installs rooftop solar systems for small and medium manufacturers in Gauteng. Rather than starting with a national energy statistic, it builds its estimate from customers up. (All figures below are illustrative assumptions for this example.)`,
            },
            {
              type: "table",
              caption: "Lumen Solar: bottom-up market sizing",
              headers: ["Step", "Assumption", "Result"],
              rows: [
                ["Manufacturers in Gauteng with 20–200 employees", "From a business directory and municipal data", "6 000 firms"],
                ["Average system value", "Based on typical roof size and power usage", "R1.5 million"],
                ["**TAM**", "6 000 × R1.5 million", "**R9.0 billion**"],
                ["Own their building or have a lease of 7+ years", "Needed to justify installation; about half", "3 000 firms"],
                ["Suitable roof and daytime power profile", "About 60% of those", "1 800 firms"],
                ["**SAM**", "1 800 × R1.5 million", "**R2.7 billion**"],
                ["Annual demand if adoption spreads over 10 years", "R2.7 billion ÷ 10", "About R270 million a year"],
                ["Lumen's capacity", "3 installation crews × 10 systems each a year", "30 systems a year"],
                ["**SOM**", "30 × R1.5 million", "**R45 million a year** (about 17% of annual SAM)"],
              ],
            },
            {
              type: "text",
              md: `The headline TAM of R9 billion is real in one sense, but the number that matters for Lumen's plans is **R45 million a year**, limited by its installation capacity and its likely share against competitors. That is still an attractive business. It is also a figure that the bank lending Lumen money can test, assumption by assumption.

Bottom-up sizing has two further advantages. First, every assumption can be checked: how many manufacturers are there really? What share own their buildings? Second, it shows **where the constraints are**. For Lumen, the binding constraint is crews, not demand. That tells management that hiring and training installers is the key to growth, not more marketing.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Triangulate",
              md: `Where possible, estimate the market two ways and compare: once from the bottom up (customers × adoption × spend) and once from the top down (industry reports, competitors' revenues). If the two differ by a factor of five, at least one set of assumptions is wrong, and finding out which is valuable.`,
            },
            {
              type: "scenario",
              title: "The pitch deck",
              situation: `A colleague is preparing a proposal for a new service: workplace mental-health support for medium-sized companies. Their deck says: "South African companies spend over R10 billion a year on employee benefits. If we capture 1%, that is R100 million in revenue." The executive committee meets next week.`,
              question: "What advice would most strengthen the proposal?",
              options: [
                {
                  text: "It is fine; 1% is a conservative assumption.",
                  quality: "poor",
                  feedback:
                    "1% sounds modest, but it is 1% of the wrong number. Total employee benefit spending includes retirement funds, medical aid and other categories that this service would never replace. Executives tend to discount \"1% of a huge market\" arguments, because they say nothing about how customers will actually be won.",
                },
                {
                  text: "Rebuild it from the bottom up: the number of medium-sized companies you can reach, the share likely to buy in the first few years, and the realistic price per employee, then compare with what your sales team can deliver.",
                  quality: "best",
                  feedback:
                    "A bottom-up estimate is more credible and more useful. It shows the executive committee how revenue will be generated and which assumptions matter most, such as the conversion rate or price per employee. It may produce a smaller number, but one the committee can believe and test.",
                },
                {
                  text: "Increase the share to 5% to make the opportunity more attractive.",
                  quality: "poor",
                  feedback:
                    "Inflating an already weak assumption makes the proposal less credible. The issue is not the percentage but the starting market.",
                },
                {
                  text: "Find a bigger industry figure, such as total health spending, to make the point more strongly.",
                  quality: "poor",
                  feedback:
                    "A bigger top-down number compounds the problem. The proposal needs to show how the business will be won, not how large a loosely related market is.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "TAM is total possible demand; SAM is what you can serve; SOM is what you can realistically win.",
                "Bottom-up sizing builds from customers, adoption and spend, so every assumption can be tested.",
                "\"1% of a huge market\" arguments are weak because they skip how customers will be won.",
                "Market sizing also reveals constraints, such as capacity, that should shape the plan.",
              ],
            },
          ],
        },
        {
          id: "m3-competitive-forces",
          title: "Competitive forces and industry profitability",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Why are some industries consistently profitable while others struggle, even with capable management? Much of the answer lies in the **structure** of the industry, not in the effort of the companies in it.

Michael Porter's **Five Forces** framework is a well-known way to analyse that structure. The core idea is that profit in an industry is shaped not only by direct rivals, but by four other forces that can capture value or cap prices.`,
            },
            {
              type: "framework",
              title: "The five competitive forces",
              steps: [
                { name: "Rivalry among existing competitors", description: "Many similar competitors, slow growth and high fixed costs tend to produce price wars. Few competitors with differentiated offers tend to compete on other things." },
                { name: "Threat of new entrants", description: "If it is cheap and easy to enter (low capital, no licences, no need for scale), new competitors keep arriving and push prices down." },
                { name: "Bargaining power of buyers", description: "Large, concentrated buyers, or buyers who can easily switch, can demand lower prices and better terms." },
                { name: "Bargaining power of suppliers", description: "If key inputs come from a few suppliers, or are hard to substitute, suppliers can capture a large share of the value." },
                { name: "Threat of substitutes", description: "Products from a different industry that meet the same need, such as video calls instead of business travel, cap what customers will pay." },
              ],
            },
            {
              type: "text",
              md: `Compare two fictional businesses in the same broad sector of facilities services.`,
            },
            {
              type: "table",
              caption: "Two facilities services businesses through the Five Forces",
              headers: ["Force", "Commercial office cleaning (Gauteng)", "Hospital instrument sterilisation services"],
              rows: [
                ["Rivalry", "High: hundreds of small firms offering similar services", "Low: a handful of accredited providers"],
                ["New entrants", "High: little capital needed; easy to start", "Low: expensive equipment, accreditation and clinical audit required"],
                ["Buyer power", "High: corporate procurement runs tenders and switches easily", "Moderate: hospitals switch rarely because changes risk patient safety"],
                ["Supplier power", "Low for chemicals; labour costs set largely by regulation", "Moderate: specialised equipment suppliers"],
                ["Substitutes", "Moderate: companies can employ cleaners in-house", "Low to moderate: in-house sterilisation is costly; disposable instruments for some procedures"],
                ["**Likely profitability**", "**Low and under constant pressure**", "**Healthier and more stable**"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Industry structure is not destiny, but it sets the terms",
              md: `A well-run cleaning company can still earn good returns, for example by specialising in sectors with stricter requirements (food factories, laboratories) where buyer power is lower and rivals are fewer. The Five Forces do not tell you whether to compete; they tell you **where the pressure on profit comes from**, so you can choose positions that reduce it.`,
            },
            {
              type: "text",
              md: `It also helps to think broadly about who your competitors are:

- **Direct competitors** offer a similar product to the same customers.
- **Indirect competitors** meet the same need differently. For a cinema, a streaming service.
- **The status quo**: the customer does nothing, or does it themselves. For many B2B products, "we will keep using spreadsheets" is the most common competitor.

Organisations that only watch direct competitors are often surprised by the other two.`,
            },
            {
              type: "scenario",
              title: "Entering a new market",
              situation: `Your company provides security guarding services to shopping centres and has decent margins. The board is considering entering residential estate security, where demand is growing quickly. Research shows that estates usually have trustees who run competitive tenders each year, that many small local firms bid aggressively, and that some estates are installing camera and access-control systems that reduce the number of guards needed.`,
              question: "What does a Five Forces view most clearly suggest?",
              options: [
                {
                  text: "Enter quickly; strong demand growth will support margins.",
                  quality: "poor",
                  feedback:
                    "Growth alone does not guarantee profit. Annual tenders mean high buyer power, many small firms mean intense rivalry and low entry barriers, and technology is a growing substitute for guards. Those forces will push margins down regardless of growth.",
                },
                {
                  text: "Expect margins to be under pressure from strong buyers, intense rivalry and technological substitutes, and consider entering with a combined guarding and technology offer that addresses the substitute threat and is harder for small firms to match.",
                  quality: "best",
                  feedback:
                    "This uses the analysis to shape the strategy. A combined offer turns the substitute (technology) into part of your proposition, raises the barrier for small rivals and may reduce buyer power by making switching harder. It is a position designed around the forces rather than against them.",
                },
                {
                  text: "Avoid the market entirely; the forces are too strong.",
                  quality: "ok",
                  feedback:
                    "Avoiding unattractive markets can be wise, but this response misses the chance to find a position within the market that reduces the pressure. The analysis should inform how to compete, not only whether to.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cm-m3-five-forces",
              prompt:
                "Which of the five forces puts the most pressure on your organisation's profitability? What has your organisation done, or could it do, to reduce that pressure?",
            },
            {
              type: "takeaways",
              items: [
                "Industry structure, captured by the Five Forces, shapes how much profit is available.",
                "Strong buyers, intense rivalry, easy entry, powerful suppliers and good substitutes all squeeze margins.",
                "Use the analysis to find positions that reduce the pressure, not just to decide whether to compete.",
                "Consider direct competitors, indirect competitors and the status quo.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "A company estimates 4 000 potential business customers, of whom 25% fit its offer, each spending an average of R80 000 a year. What is the serviceable addressable market per year?",
          options: ["R320 million", "R1 000", "R80 million", "R8 million"],
          correctIndex: 2,
          explanation:
            "Serviceable customers = 4 000 × 25% = 1 000. SAM = 1 000 × R80 000 = R80 million a year. R320 million is the TAM (all 4 000 customers).",
        },
        {
          id: "m3q2",
          prompt: "Why are \"1% of a huge market\" arguments usually unconvincing to decision-makers?",
          options: [
            "Because 1% is too small to be worthwhile",
            "Because large markets are always saturated",
            "Because decision-makers dislike percentages",
            "Because they do not explain who the customers are or how they will be won, and the market figure often includes demand the business could never serve",
          ],
          correctIndex: 3,
          explanation:
            "A top-down share of a broad market skips the hard questions: which customers, through which channels, at what price, against which competitors. Bottom-up estimates answer those questions and can be tested.",
        },
        {
          id: "m3q3",
          prompt: "A small number of large retailers buy most of a food manufacturer's output and can easily switch to other suppliers. Which force is strongest?",
          options: ["Threat of substitutes", "Bargaining power of buyers", "Threat of new entrants", "Bargaining power of suppliers"],
          correctIndex: 1,
          explanation:
            "Concentrated buyers with easy switching options can demand low prices, promotional spending and long payment terms. This is a major source of margin pressure for many consumer goods manufacturers.",
        },
        {
          id: "m3q4",
          prompt: "For a company selling project-management software to small businesses, which is often the most common \"competitor\"?",
          options: [
            "Continuing to manage projects with spreadsheets, email and whiteboards",
            "Large enterprise software vendors",
            "Management consultants",
            "Other small software companies only",
          ],
          correctIndex: 0,
          explanation:
            "The status quo is often the biggest competitor. Many potential customers are not choosing between software vendors; they are deciding whether to change at all. Value propositions must overcome the effort and risk of switching from familiar workarounds.",
        },
      ],
    },
    // ───────────────────────── MODULE 4 ─────────────────────────
    {
      id: "m4-where-you-win",
      title: "Where Your Company Wins",
      summary:
        "With customers, segments and competition understood, the final question is how your organisation is positioned to win, and how to know whether it is winning. This module covers positioning, differentiation and the discipline of learning from wins and losses.",
      lessons: [
        {
          id: "m4-positioning",
          title: "Positioning and differentiation",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `**Positioning** is the place your offer occupies in the minds of target customers relative to alternatives. It is not a slogan. It is the answer to the question a customer silently asks: *why should I choose you rather than the other options, including doing nothing?*

Strong positioning is built on **differentiation**: being meaningfully different in a way that the target segment values and is willing to pay for. Being different in ways customers do not care about is just being different.`,
            },
            {
              type: "framework",
              title: "A positioning statement",
              intro: "This internal statement forces clarity. It is not advertising copy.",
              steps: [
                { name: "For [target segment]", description: "Who exactly is this for?" },
                { name: "Who [need or problem]", description: "What job are they trying to get done, or what frustrates them?" },
                { name: "[Our offer] is the [category]", description: "What frame of reference will customers use to compare us?" },
                { name: "That [key benefit]", description: "The single most important reason to choose us." },
                { name: "Unlike [main alternative]", description: "What are customers comparing us with?" },
                { name: "Because [reason to believe]", description: "The evidence that makes the claim credible: capability, track record, guarantee." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Sizwe Security's positioning",
              md: `**Sizwe Security**, a fictional security firm in Durban, competes in a crowded market. After the analysis in Module 3, it defined its position:

*For industrial parks and logistics hubs that cannot afford stock losses or downtime, Sizwe is the integrated security partner that cuts losses through combined guarding, cameras and analytics. Unlike guarding-only firms, we measure and report incidents and losses monthly, because our control room and analysts track every site 24 hours a day, and we offer a loss-reduction guarantee.*

This is narrower than "security for everyone". That is the point. It tells sales whom to target, operations what to be excellent at, and marketing what evidence to publish.`,
            },
            {
              type: "text",
              md: `A **value map** helps you see positioning against competitors. It plots price against the benefits customers perceive. Competitors on a line from low-price/low-benefit to high-price/high-benefit offer "fair value". Below the line is better value; above it is worse.`,
            },
            {
              type: "table",
              caption: "Value map for industrial security in Durban (perceived benefit scored 1–10 by surveyed customers)",
              headers: ["Provider", "Monthly price per site", "Perceived benefit", "Position"],
              rows: [
                ["Budget guarding firms", "R38 000", "4", "Fair value at the low end"],
                ["Large national provider", "R62 000", "6", "Above the line: paying for brand, not results"],
                ["Sizwe Security", "R58 000", "8", "Below the line: better value for the target segment"],
                ["Premium technology specialist", "R85 000", "9", "Fair value at the high end"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Perceived, not actual",
              md: `A value map uses the benefit **customers perceive**, not what your engineers believe. If Sizwe's analytics are excellent but customers do not know it, its perceived benefit is lower and its value position weaker. That is a communication problem, and it is as real as a product problem.`,
            },
            {
              type: "scenario",
              title: "The price-match request",
              situation: `A logistics hub that Sizwe has served for two years has received a quote from a budget guarding firm at R38 000 a month, against Sizwe's R58 000. Sizwe's monthly reports show incidents at the site fell from 11 a month to 3, and stock losses fell by about R90 000 a month since Sizwe took over. The client's procurement manager asks Sizwe to match the price.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Match the budget price to keep the account.",
                  quality: "poor",
                  feedback:
                    "Matching the price would make the account unprofitable (Sizwe's service costs more to deliver) and would undermine the positioning it has built. It also tells the client that the extra value was never worth paying for.",
                },
                {
                  text: "Present the results: the R20 000 monthly difference compares with about R90 000 a month in reduced losses. Offer to review the service mix if budget is the real issue.",
                  quality: "best",
                  feedback:
                    "This reconnects price with value in the client's own terms. Procurement may not have seen the loss data. Offering to adjust the service mix (for example fewer guards with more camera coverage) shows flexibility without abandoning the position.",
                },
                {
                  text: "Explain that Sizwe is the better provider and that budget firms are unreliable.",
                  quality: "ok",
                  feedback:
                    "Defending quality is reasonable, but general claims and criticism of competitors are weak compared with the client's own data. The evidence of reduced losses is far more persuasive.",
                },
                {
                  text: "Offer a 10% discount as a gesture of goodwill.",
                  quality: "poor",
                  feedback:
                    "A discount without a reason erodes margin and still leaves a R14 000 gap. It treats the problem as price when it is really about whether procurement understands the value.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Positioning is the place your offer holds in customers' minds relative to alternatives.",
                "Differentiation only counts if the target segment values it and will pay for it.",
                "A positioning statement forces clarity on target, need, benefit, alternative and proof.",
                "Value maps compare price with perceived benefit; communicating value is as important as creating it.",
              ],
            },
          ],
        },
        {
          id: "m4-learning-from-wins-and-losses",
          title: "Learning from wins and losses",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Every organisation has a theory about why it wins and why it loses. Most of these theories are never tested. Ask a sales team why it lost a deal and the most common answer is "price". Ask the customer, and the answer is often different.

**Win/loss analysis** is the discipline of systematically finding out why customers chose you or chose someone else. It is one of the cheapest and most valuable sources of market insight available.`,
            },
            {
              type: "framework",
              title: "Running a simple win/loss review",
              steps: [
                { name: "Choose the deals", description: "Select a mix of recent wins and losses, ideally 10 to 20, including some lost to the status quo." },
                { name: "Ask the customer, not just the salesperson", description: "A short, neutral conversation, ideally led by someone not involved in the sale, produces more honest answers." },
                { name: "Explore the whole journey", description: "When did they start looking? Who was involved? What alternatives did they consider? What nearly changed their mind?" },
                { name: "Look for patterns", description: "Group the reasons. Are losses concentrated in a segment, a stage of the process, or against one competitor?" },
                { name: "Act and share", description: "Feed the findings into product, pricing, messaging and sales training, and report what changed." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Pathway HR Software",
              md: `**Pathway**, a fictional HR software company in Cape Town, lost 60% of competitive deals in a year. The sales team's view: "We are 15% more expensive than the market leader."

Interviews with 16 lost prospects told a different story. Only 3 cited price as the main reason. Nine said they chose a competitor because Pathway could not show how its system would **integrate with their payroll provider**, and that their IT teams were nervous. Several said they would have paid more for a smoother integration.

Pathway built two standard integrations and created a short technical guide for IT teams. Its win rate in the next two quarters rose from 40% to 55%, with no price change.`,
            },
            {
              type: "text",
              md: `Beyond individual deals, three measures tell you whether your position is getting stronger or weaker:

- **Win rate** in competitive deals, tracked by segment and competitor.
- **Retention and share of wallet**: are existing customers staying, and are they giving you more or less of their total spend in your category?
- **Reasons for choosing you**, in customers' own words. If these drift away from your intended positioning, either the positioning or the delivery needs attention.

You do not have to be in sales or marketing to contribute. Operations staff, service teams and finance colleagues all see evidence of why customers stay or leave. Bringing that evidence into commercial conversations is one of the most practical forms of business acumen.`,
            },
            {
              type: "scenario",
              title: "\"We lose on price\"",
              situation: `You have recently joined a commercial vehicle leasing company as a business analyst. The sales director tells the executive committee that the company is losing deals because it is "too expensive" and requests authority to discount up to 12%. You have access to the CRM, which shows that most lost deals were lost after the customer's fleet manager visited the service centre, and that win rates are much higher in Gauteng than in KwaZulu-Natal.`,
              question: "What is the most valuable thing you can do?",
              options: [
                {
                  text: "Support the discount request; the sales director knows the market best.",
                  quality: "poor",
                  feedback:
                    "The sales director's experience is valuable, but the data you have hints at another cause. Approving a 12% discount without investigating could cut margin heavily while the real problem continues.",
                },
                {
                  text: "Share the CRM patterns and propose a quick win/loss review with recent lost customers, focusing on the service centre visit and the regional difference, before deciding on discounts.",
                  quality: "best",
                  feedback:
                    "This uses evidence to test the price theory constructively. The data suggests the issue may be service quality in one region, which a discount would not fix. A short review can confirm the cause in weeks, and it positions you as someone who helps solve problems rather than challenges people.",
                },
                {
                  text: "Tell the committee that price is not the problem.",
                  quality: "ok",
                  feedback:
                    "You may be right, but asserting it without customer evidence sets up a confrontation with the sales director. Presenting the patterns as questions to investigate is more persuasive and more likely to lead to action.",
                },
              ],
            },
            {
              type: "reflection",
              key: "cm-m4-win-loss",
              prompt:
                "What does your organisation believe is the main reason it wins customers? What is the main reason it loses them? What evidence supports each belief, and how could you get better evidence?",
            },
            {
              type: "takeaways",
              items: [
                "Internal explanations for losses (often \"price\") are frequently wrong or incomplete.",
                "Win/loss analysis asks customers directly and looks for patterns across deals.",
                "Track win rate, retention, share of wallet and customers' own reasons for choosing you.",
                "Anyone in the organisation can contribute evidence about why customers stay or leave.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "On a value map, a competitor charges more than others but customers rate its benefits as only average. Where does it sit?",
          options: [
            "On the fair-value line",
            "Below the line, offering better value",
            "Above the line, offering worse value and vulnerable to losing customers",
            "It cannot be placed without cost data",
          ],
          correctIndex: 2,
          explanation:
            "A higher price for average perceived benefit puts the competitor above the fair-value line. Customers who notice will be tempted by better-value alternatives. Value maps use customer perceptions, not internal costs.",
        },
        {
          id: "m4q2",
          prompt: "Which positioning statement is strongest?",
          options: [
            "We provide high-quality services to all businesses",
            "The best logistics company in South Africa",
            "Innovative solutions for a changing world",
            "For pharmacies that need urgent stock, we are the courier that delivers within 90 minutes, unlike same-day couriers, because of our dedicated pharmacy fleet and live tracking",
          ],
          correctIndex: 3,
          explanation:
            "It names a specific target, need, category, key benefit, alternative and reason to believe. The others are generic claims that could apply to anyone and give no direction to sales, operations or marketing.",
        },
        {
          id: "m4q3",
          prompt: "A client asks you to match a much cheaper competitor. Your service has measurably reduced their costs. What is the best first response?",
          options: [
            "Show the measurable results in the client's terms and compare them with the price difference",
            "Match the price to keep the account",
            "Criticise the competitor's quality",
            "Offer a small discount as goodwill",
          ],
          correctIndex: 0,
          explanation:
            "Reconnecting price with value, using the client's own data, is the strongest argument. It may also reveal that procurement was unaware of the results. Matching or discounting gives away margin without addressing value.",
        },
        {
          id: "m4q4",
          prompt: "Pathway's sales team blamed price for lost deals, but customer interviews revealed integration concerns. What is the broader lesson?",
          options: [
            "Sales teams cannot be trusted",
            "Internal explanations should be tested against evidence from customers before decisions such as discounting are made",
            "Price never matters in B2B markets",
            "Integration is always the main reason for lost software deals",
          ],
          correctIndex: 1,
          explanation:
            "Sales teams are not dishonest; price is simply the most visible and convenient explanation. Systematic win/loss analysis often uncovers causes that are fixable without discounting, as Pathway found.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "A school-management software vendor finds that teachers love its product, but schools rarely buy it. Which is the most likely explanation?",
        options: [
          "Teachers are not representative users",
          "The product is too cheap",
          "The users (teachers) are not the payers or deciders; principals, governing bodies or provincial departments need to see value in their own terms",
          "Schools do not need software",
        ],
        correctIndex: 2,
        explanation:
          "Enthusiastic users are important, but in a school the budget holders and deciders are often the principal, the governing body or a provincial department. Each needs a case built on their priorities, such as cost, administration time, compliance or learner outcomes.",
      },
      {
        id: "fq2",
        prompt: "You want to understand why customers cancel a meal-kit subscription. Which approach is likely to give the most useful insight?",
        options: [
          "Ask current customers whether they plan to cancel",
          "Combine cancellation data (when, after how many boxes) with interviews of recent cancellers about the moment they decided to stop",
          "Survey all customers about which new recipes they would like",
          "Benchmark against competitors' cancellation rates",
        ],
        correctIndex: 1,
        explanation:
          "Behavioural data shows when and how often cancellations happen; interviews with recent cancellers explain why. Asking about intentions or new recipes produces guesses, and benchmarking shows the size of the problem but not its cause.",
      },
      {
        id: "fq3",
        prompt: "A bank segments small business customers by annual turnover bands only. What is the main risk?",
        options: [
          "The segments may not be measurable",
          "The segments may be too small",
          "Turnover is confidential",
          "Businesses with similar turnover can have very different needs, so offers designed for each band may not fit",
        ],
        correctIndex: 3,
        explanation:
          "A R5 million caterer with lumpy cash flow and a R5 million medical practice with stable income need very different things. Turnover is useful for describing and reaching segments, but needs and behaviour are better at defining them.",
      },
      {
        id: "fq4",
        prompt: "An engineering services firm estimates 1 200 mines and quarries in its region; 40% are large enough to need its service, and each would spend about R250 000 a year. It can handle 60 clients with its current team. What are its SAM and realistic SOM per year?",
        options: [
          "SAM R120 million; SOM R15 million",
          "SAM R300 million; SOM R15 million",
          "SAM R120 million; SOM R120 million",
          "SAM R300 million; SOM R60 million",
        ],
        correctIndex: 0,
        explanation:
          "SAM = 1 200 × 40% × R250 000 = R120 million. SOM is limited by capacity: 60 × R250 000 = R15 million. R300 million would be the TAM (all 1 200 sites). The capacity constraint tells the firm that growth depends on building its team.",
      },
      {
        id: "fq5",
        prompt: "In which industry would you expect the weakest profitability, based on the Five Forces?",
        options: [
          "One with few competitors, high barriers to entry and fragmented buyers",
          "One with a patented product and no substitutes",
          "One with many similar competitors, low entry barriers, concentrated buyers and close substitutes",
          "One with strong brands and high switching costs",
        ],
        correctIndex: 2,
        explanation:
          "Every force is working against profitability: rivals compete on price, new firms keep entering, buyers can demand concessions and substitutes cap prices. The other options describe structures that protect margins.",
      },
      {
        id: "fq6",
        prompt: "A cinema chain monitors only other cinema chains as competitors. What is it most likely missing?",
        options: [
          "Suppliers' bargaining power",
          "Indirect competitors and substitutes, such as streaming services and other leisure activities",
          "Its own cost structure",
          "Regulatory changes",
        ],
        correctIndex: 1,
        explanation:
          "The cinema's customers want entertainment and a night out. Streaming, live events, restaurants and gaming compete for the same time and money. Watching only direct rivals leaves the business blind to the biggest threats.",
      },
      {
        id: "fq7",
        prompt: "A segment scores 4.5 out of 5 on attractiveness but 1.5 on your ability to win. What is the most sensible response?",
        options: [
          "Ask what would need to be true to win there, and whether building that capability or a partnership is realistic, before committing significant resources",
          "Prioritise it immediately because it is highly attractive",
          "Ignore it permanently",
          "Enter with the lowest price in the market",
        ],
        correctIndex: 0,
        explanation:
          "Attractive segments where you cannot win tend to consume resources without returns. But ability to win can sometimes be built through acquisitions, partnerships or new capabilities. The right response is to examine that explicitly rather than to rush in or rule it out.",
      },
      {
        id: "fq8",
        prompt: "A healthcare staffing agency says: \"Healthcare spending in South Africa is enormous. We only need a tiny share.\" How should you strengthen this argument?",
        options: [
          "Find a more precise figure for total healthcare spending",
          "Increase the share assumption",
          "Remove market size from the proposal",
          "Build a bottom-up estimate: the number of hospitals and clinics it can serve, how many use agency staff, their typical annual spend on agency nurses, and the agency's capacity to supply",
        ],
        correctIndex: 3,
        explanation:
          "Bottom-up sizing shows how revenue will actually be generated and identifies the assumptions that matter, such as how many facilities use agencies and the agency's capacity. A more precise top-down figure is still the wrong starting point.",
      },
      {
        id: "fq9",
        prompt: "On a value map, your company sits on the fair-value line, but your engineers believe your product is far better than competitors'. What is the most likely issue?",
        options: [
          "The engineers are wrong",
          "Your price is too low",
          "Customers do not perceive the extra benefits, so the value is not being communicated or demonstrated effectively",
          "The value map is inaccurate",
        ],
        correctIndex: 2,
        explanation:
          "Value maps use customers' perceptions. If real advantages are not perceived, they do not affect choice. That calls for evidence, demonstrations, case studies and clearer messaging, which can be as important as product improvements.",
      },
      {
        id: "fq10",
        prompt: "A sales team insists it loses deals on price. Win/loss interviews show most losses came after a poor implementation proposal. What should the company do first?",
        options: [
          "Approve the discount the sales team requested",
          "Improve the implementation proposal and the evidence behind it, then track whether the win rate changes",
          "Replace the sales team",
          "Stop competing for those deals",
        ],
        correctIndex: 1,
        explanation:
          "Fix the cause the evidence points to. Discounting would cut margin without addressing the real reason customers chose competitors. Tracking the win rate afterwards tests whether the diagnosis was right.",
      },
      {
        id: "fq11",
        prompt: "Which measure would best show whether an established B2B supplier's position with existing customers is weakening?",
        options: [
          "Total number of customers",
          "Revenue growth from new customers",
          "Website traffic",
          "Share of wallet: the proportion of each customer's total category spend that comes to you",
        ],
        correctIndex: 3,
        explanation:
          "Customers often spread spending to competitors before they leave entirely. Declining share of wallet is an early warning that total customer numbers and new-customer revenue can hide.",
      },
      {
        id: "fq12",
        prompt: "A regional pharmacy chain wants to differentiate against large national chains. Which approach is most likely to create meaningful differentiation?",
        options: [
          "Focus on a segment, such as chronic-medication patients, with services they value highly, like medication reminders, home delivery and pharmacist consultations, and measure results",
          "Match national chains' prices on every product",
          "Advertise that it is \"the best pharmacy in the region\"",
          "Stock more products than national chains",
        ],
        correctIndex: 0,
        explanation:
          "Meaningful differentiation is valued by a specific segment and hard for larger rivals to match quickly. Chronic patients are high-value and loyal when well served. Matching prices plays to the national chains' scale advantage, and generic claims do not differentiate.",
      },
    ],
  },
};

export default course;
