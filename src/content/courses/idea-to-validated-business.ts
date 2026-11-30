import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS
 * None. This course deliberately states no tax rates, thresholds, fees, grant programmes,
 * filing dates or legal rules. Data costs, informal-market conditions and price sensitivity
 * are taught qualitatively. All rand figures below are fictional case numbers, not market data.
 *
 * Running case: Nomvula Khumalo, a procurement officer in Pretoria, wants to start a laundry
 * business. She begins with an idea for a laundry-booking app ("FreshFold") and ends with a
 * validated WhatsApp-based wash, dry and fold collection service for sectional-title complexes
 * in Pretoria East, plus a guesthouse linen line. Washing is done at a Mamelodi laundromat
 * owned by Mr Sithole, who has spare machine capacity.
 *
 * Key reconciled figures (all fictional):
 *   Interviews: 24 in total = 15 Mamelodi households + 9 Pretoria East complex residents
 *     (plus 4 guesthouse owners in a second round = 28 conversations overall).
 *   App development quote she did NOT spend: R85 000.
 *   Validation spend: ads R600 + flyers R350 + laundry bags R900 + interview transport R400 = R2 250.
 *   Landing page test: 820 visits -> 74 WhatsApp sign-ups (9.0%) -> 31 prepaid first orders
 *     (42% of sign-ups, 3.8% of visits).
 *   Unit economics per 5 kg bag: price R150; wash partner R55 + transport R25 + packaging R5 = R85;
 *     contribution R65 (43%).
 *   Four-week pilot: 31 first orders + 61 repeat bags = 92 bags; 19 of 31 customers reordered (61%).
 *     Pilot contribution 92 x R65 = R5 980.
 *   Fixed costs per month once running: helper R6 500 + phone and data R800 + marketing R2 000 = R9 300.
 *     Break-even = R9 300 / R65 = 143.1, so 144 bags per month.
 *   Bottom-up size: 40 complexes x 120 units = 4 800 units; 5% regular = 240 households;
 *     x 3 bags a month = 720 bags; x R65 = R46 800 contribution a month (the optimistic ceiling).
 *     Realistic year-one goal: 60 households x 3 bags = 180 bags a month (above break-even).
 *   Guesthouses: 4 owners interviewed, 3 signed letters of intent, 1 paid a R2 000 deposit.
 */

const course: CourseContent = {
  slug: "idea-to-validated-business",
  description: `Most new businesses do not fail because the founder could not work hard enough. They fail because the founder spent months and savings building something that not enough people wanted to pay for. The good news is that you can find this out early and cheaply, long before you sign a lease, buy stock, register a fleet of vehicles or pay a developer.

**From Idea to Validated Business** shows you how to test real demand before you spend real money. You will learn to fall in love with a problem rather than your solution, to identify the specific customer and the job they need done, and to run customer discovery conversations that reveal what people actually do rather than what they politely say. You will learn to tell real demand signals, such as deposits, pre-orders and signed letters of intent, from friendly encouragement, and to design cheap tests: simple landing pages, manual "concierge" versions of your service and small paid pilots.

We follow one fictional founder, Nomvula Khumalo, from a laundry app idea in Pretoria to a tested, profitable-looking service with paying customers, all for R2 250 instead of an R85 000 app build. Along the way we deal with South African realities: informal and township markets, the importance of trust, price-sensitive customers and the cost of data. By the end you will have a validation plan for your own idea and a clear way to decide whether to persevere, pivot or stop.`,
  outcomes: [
    "Describe the problem your idea solves, for whom, and the job the customer is trying to get done, separately from your solution",
    "Plan and run customer discovery interviews that ask about past behaviour and avoid leading questions",
    "Distinguish strong demand signals (payments, deposits, letters of intent) from weak ones (compliments, likes, 'I would buy that')",
    "Design a minimum viable product and a cheap test, such as a landing page, a concierge service or a pilot, with a clear success threshold",
    "Size an opportunity from the bottom up and check it against basic unit economics and break-even",
    "Decide, using evidence, whether to persevere, pivot or stop",
    "Adapt validation methods to South African conditions, including informal markets, trust, price sensitivity and data costs",
  ],
  audience: [
    "Professionals planning to start a business who want to test the idea before resigning or investing savings",
    "Side-hustlers deciding whether their side business can become a real one",
    "Early-stage founders who have launched but are not sure the market truly wants what they sell",
    "Owners of existing small businesses testing a new product, service or customer segment",
  ],
  modules: [
    // MODULE 1
    {
      id: "m1-start-with-the-problem",
      title: "Start with the Problem, Not the Solution",
      summary:
        "Strong businesses start with a painful, frequent problem experienced by a specific group of people. This module shows you how to separate your idea from the problem it solves, and how to describe your customer and the job they need done.",
      lessons: [
        {
          id: "m1-love-the-problem",
          title: "Fall in love with the problem",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Almost every founder starts with a solution. "An app for booking laundry." "A healthy food truck." "A tutoring platform." The solution is exciting: you can picture it, name it and design a logo for it. The trouble is that a solution is a guess about how to solve a problem, and if the problem is not real, painful or common enough, no amount of work on the solution will save the business.

Experienced founders flip the order. They fall in love with a **problem** and stay flexible about the solution. If you are attached to the problem, a failed first solution is just information: you try another. If you are attached to the solution, a failed test feels like a personal rejection, and you are tempted to explain the evidence away.

A useful test is to describe your idea without mentioning your product at all. Who is struggling, with what, how often, and what does it cost them? If you cannot answer that clearly, you do not yet have a business idea; you have a product idea looking for a reason to exist.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Nomvula and FreshFold",
              md: `**Nomvula Khumalo** is a procurement officer in Pretoria. She grew up in Mamelodi and now lives in a sectional-title complex in Pretoria East. Like many of her neighbours, she has no space to dry washing, her complex has rules against hanging laundry on balconies, and water outages regularly ruin her weekend plans.

Her idea: **FreshFold**, an app where people book a laundry collection, track it and pay by card. A developer quoted her **R85 000** for a first version. She was about to withdraw the money from her savings when a friend asked a simple question: "How do you know people will use it?" She did not know. This course follows what she did next.`,
            },
            {
              type: "framework",
              title: "The problem statement",
              intro: "Before you test anything, write one sentence in this shape. If any part is vague, that is what you need to learn first.",
              steps: [
                { name: "Who", description: "A specific group of people, narrow enough that you could find twenty of them this week. \"Working couples in Pretoria East complexes\" is specific; \"busy people\" is not." },
                { name: "Struggle", description: "What they are trying to do and what gets in the way, described in their words, not yours." },
                { name: "Frequency", description: "How often the struggle happens. Weekly problems create habits and repeat purchases; once-a-decade problems need a very different business model." },
                { name: "Cost of the problem", description: "What it costs them today in money, time, stress or lost opportunity. A problem with no cost rarely creates a willingness to pay." },
                { name: "Current workaround", description: "What they do about it now. Every real problem has a workaround, even if it is \"put up with it\". The workaround is your true competitor." },
              ],
            },
            {
              type: "text",
              md: `Nomvula's first attempt read: "People hate doing laundry and want an easy app to book collections." Every part of that sentence is a guess, and it describes her solution, not a problem.

Her second attempt, before any research, was more honest: "I *think* residents of Pretoria East complexes struggle to wash and dry laundry because of drying restrictions, small units and water outages, that this happens weekly, that it costs them a weekend morning and some frustration, and that they currently use their own machines, a tumble dryer, a laundromat or a domestic worker."

Notice the words "I think". At this stage, every part is a **hypothesis**. The rest of this course is about turning hypotheses into evidence as cheaply as possible.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Hair on fire, or mildly annoying?",
              md: `Problems sit on a spectrum. At one end are "hair on fire" problems that people urgently want solved and will pay to fix: a burst geyser, a missing invoice payment, a child failing maths in matric year. At the other end are mild annoyances people grumble about but will not pay to remove. Many ideas target mild annoyances. They can still work, but they need a very low price, very low effort to buy, or a large number of customers. Be honest about where your problem sits.`,
            },
            {
              type: "scenario",
              title: "The enthusiastic family",
              situation: `Nomvula describes the FreshFold app at a family lunch. Her aunt says it is a brilliant idea. Her cousin says, "I would definitely use that." Her brother offers to help design the logo. She leaves the lunch feeling confident and is tempted to pay the developer's deposit the next morning.`,
              question: "What should Nomvula conclude from the lunch?",
              options: [
                {
                  text: "The idea is validated: several people independently said they would use it.",
                  quality: "poor",
                  feedback: "Family and friends love you and want you to succeed. Their encouragement is valuable emotionally, but it is not evidence of demand. None of them committed time, money or reputation, and most of them are not in the target customer group.",
                },
                {
                  text: "She has learnt very little about demand, but she can ask her cousin, who lives in a complex, about the last time she did laundry and what it involved.",
                  quality: "best",
                  feedback: "Exactly. Opinions about a future product are weak evidence. Her cousin's actual laundry routine, problems and spending are useful, and the cousin can introduce her to neighbours. Turning a compliment into a conversation about past behaviour is a core skill.",
                },
                {
                  text: "She should ignore family completely and only ever talk to strangers.",
                  quality: "ok",
                  feedback: "Strangers give more honest signals, but family members who match the customer profile can still teach you about the problem, and they are often your best route to introductions. The issue is not who you talk to, but what you ask and how you interpret the answers.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ivb-problem-statement",
              prompt: "Write your own problem statement using the five parts: who, struggle, frequency, cost of the problem, and current workaround. Mark each part as known (you have evidence) or guessed.",
            },
            {
              type: "takeaways",
              items: [
                "A solution is a guess about how to solve a problem; test the problem first.",
                "Describe your idea without naming your product: who struggles, with what, how often, at what cost.",
                "Every real problem has a workaround. The workaround is your true competition.",
                "Encouragement from people who love you is not evidence of demand.",
                "Treat every part of your problem statement as a hypothesis until you have evidence.",
              ],
            },
          ],
        },
        {
          id: "m1-customer-and-job",
          title: "Your customer and the job they need done",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `"Everyone needs clean clothes" is true and useless. You cannot find, reach or sell to "everyone". Early on, you need a **beachhead customer**: a narrow group with the problem at its most painful, who you can reach cheaply, and who will tell others like them. Once you have won them, you can expand.

A helpful way to understand customers is the **job to be done**. People do not buy products; they "hire" them to get a job done in their lives. Someone buying a drill does not want a drill; they want a hole, and behind that, a shelf, and behind that, a tidy home they feel proud of. When you understand the job, you understand what you really compete with, and what "better" means to the customer.`,
            },
            {
              type: "framework",
              title: "Three layers of the job",
              intro: "Every job has more than one layer. Customers often only mention the first.",
              steps: [
                { name: "Functional", description: "The practical task. \"Get a week's washing clean, dry and folded.\"" },
                { name: "Emotional", description: "How the customer wants to feel. \"Stop dreading Saturday mornings; feel in control of my week.\"" },
                { name: "Social", description: "How they want to be seen. \"Not be the neighbour with washing on the balcony; look put-together at work.\"" },
              ],
            },
            {
              type: "text",
              md: `When Nomvula began asking people about laundry (you will learn how in Module 2), she found three very different customer groups, each "hiring" laundry help for different jobs.`,
            },
            {
              type: "table",
              caption: "Nomvula's three possible customer groups",
              headers: ["Group", "Main job", "Current workaround", "Early read on pain"],
              rows: [
                ["Mamelodi households", "Wash for a large family on a tight budget", "Wash by hand or at home, dry outside, help from family", "Low: time-consuming, but cheap and under control"],
                ["Pretoria East complex residents (working couples, young professionals)", "Get laundry done without losing the weekend or breaking complex rules", "Own machine plus tumble dryer, laundromat trips, domestic worker one day a week", "High: frequent complaints about drying space, outages and time"],
                ["Small guesthouses and short-stay hosts", "Have clean linen ready for every turnaround, reliably", "Wash on site with domestic machines, or a commercial laundry with slow turnaround", "High: late linen means lost bookings and bad reviews"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Who pays, who uses, who decides",
              md: `In many businesses these are different people. A school uniform is used by the child, chosen by the school and paid for by the parent. A guesthouse laundry service is used by the cleaner, paid for by the owner and judged by the guest. Map all three roles. The person who feels the pain is not always the person with the budget.`,
            },
            {
              type: "text",
              md: `Nomvula's original instinct was to start in Mamelodi, the community she knows best. Her early conversations suggested that households there had the problem under control at very low cost, and that price was the dominant concern. That does not mean there is no opportunity in Mamelodi; as you will see, her best partner turned out to be a Mamelodi business. It means Mamelodi households were not the right beachhead *customer* for a collection service at the price she needed to charge.

The complex residents and guesthouses looked more promising: higher pain, higher frequency and an existing habit of paying for help. She chose complex residents as her beachhead because she lived among them and could reach them cheaply through complex WhatsApp groups and body corporate notice boards, and kept guesthouses as a second segment to test.`,
            },
            {
              type: "scenario",
              title: "Choosing a beachhead",
              situation: `Thabo wants to start a business selling affordable solar backup kits. He has identified four possible customer groups: (1) all households in Gauteng, (2) small spaza shops and hair salons in Soweto that lose trade during load-shedding and outages, (3) large corporate offices, and (4) farmers in Limpopo. He has R15 000, a bakkie and contacts among Soweto small-business owners.`,
              question: "Which beachhead should he test first?",
              options: [
                {
                  text: "All Gauteng households: it is the biggest market, so the opportunity is largest.",
                  quality: "poor",
                  feedback: "A big market is not a beachhead. \"All households\" cannot be reached cheaply or sold to with one message, and Thabo's R15 000 would disappear in general advertising. Start narrow and expand.",
                },
                {
                  text: "Spaza shops and salons in Soweto: they lose income when the power goes, he can reach them directly, and owners talk to each other.",
                  quality: "best",
                  feedback: "This group has a costly, frequent problem (lost trade), a clear job (keep trading through outages), and Thabo can reach them in person with his existing network and bakkie. Word of mouth among neighbouring traders can spread quickly. It is a strong beachhead.",
                },
                {
                  text: "Large corporate offices: they have the biggest budgets.",
                  quality: "ok",
                  feedback: "Big budgets are attractive, but corporates usually have long procurement processes, existing suppliers and needs well beyond affordable kits. With R15 000 and no contacts there, the sales cycle could outlast his savings.",
                },
                {
                  text: "Farmers in Limpopo: they often have unreliable power.",
                  quality: "ok",
                  feedback: "The pain may be real, but Thabo has no network there and the distance makes testing, delivery and support expensive. It may be a good later segment once the product is proven.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ivb-beachhead",
              prompt: "List two or three possible customer groups for your idea. For each, describe the main job, the current workaround and how cheaply you could reach twenty of them. Which looks like your best beachhead, and why?",
            },
            {
              type: "takeaways",
              items: [
                "Start with a narrow beachhead customer who feels the problem most and can be reached cheaply.",
                "People hire products to get a job done: functional, emotional and social.",
                "Map who uses, who pays and who decides; they are often different people.",
                "The community you know best is not automatically your best first customer group.",
                "A big market is not a strategy. Win a small group first, then expand.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "Which of these is the strongest problem statement for a new business idea?",
          options: [
            "We will build an app that makes ordering takeaways easier for everyone.",
            "Nurses on night shift at two Durban hospitals struggle to get a hot, affordable meal after 22:00; this happens most shifts, and they currently bring cold food or skip meals.",
            "People want healthier food and our menu is healthier than competitors'.",
            "The food delivery market in South Africa is growing quickly.",
          ],
          correctIndex: 1,
          explanation: "The nurses statement names a specific group, a concrete struggle, its frequency and the current workaround. The others describe a solution, a claimed advantage or a market trend, none of which tells you who has which problem.",
        },
        {
          id: "m1q2",
          prompt: "A founder says, \"There is no competition for my idea, nobody does this.\" What is the best response?",
          options: [
            "Excellent: a market with no competitors is the ideal opportunity.",
            "Register a trademark quickly before someone copies the idea.",
            "Ask what customers currently do about the problem; their workaround, even doing nothing, is the competition.",
            "Assume there is no real demand and drop the idea immediately.",
          ],
          correctIndex: 2,
          explanation: "If the problem is real, people are already dealing with it somehow: a workaround, a substitute or simply putting up with it. Understanding that workaround tells you what you must beat. \"No competition\" may also be a warning that the problem is not painful enough to act on, but that needs testing, not an instant decision.",
        },
        {
          id: "m1q3",
          prompt: "A company sells after-school maths tutoring. The child attends, the parent pays and the school recommends tutors. Who must the business understand?",
          options: [
            "Only the parent, because they pay.",
            "Only the child, because they use the service.",
            "Only the school, because it controls referrals.",
            "All three: the user, the payer and the influencer each judge the service differently.",
          ],
          correctIndex: 3,
          explanation: "When the user, payer and influencer are different people, each has their own job to be done. The parent wants results and value, the child wants to feel capable and not bored, and the school wants its learners to improve. Ignoring any one of them weakens the business.",
        },
        {
          id: "m1q4",
          prompt: "Lindiwe wants to sell handmade leather laptop bags. Which is the best beachhead customer to test first?",
          options: [
            "Young professionals in her Johannesburg co-working space who already spend on quality work accessories",
            "Everyone in South Africa who owns a laptop",
            "International buyers through a global marketplace",
            "Large corporates looking for bulk corporate gifts",
          ],
          correctIndex: 0,
          explanation: "The co-working professionals are narrow, reachable in person this week, already spend on similar items and will show the bags to colleagues. The other options are either far too broad or involve long sales cycles and costs she cannot yet justify.",
        },
      ],
    },

    // MODULE 2
    {
      id: "m2-customer-discovery",
      title: "Customer Discovery Conversations",
      summary:
        "The cheapest validation tool is a well-run conversation with a potential customer. This module teaches you to ask about past behaviour instead of opinions, to avoid leading questions, and to turn a batch of interviews into clear findings.",
      lessons: [
        {
          id: "m2-past-not-opinions",
          title: "Ask about the past, not opinions about the future",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `People are poor predictors of their own future behaviour, and they are kind. Ask "Would you use a laundry collection service?" and most people will say yes, because it costs them nothing and it is polite. Ask "Tell me about the last time you did laundry" and you get facts: what they did, how long it took, what went wrong and what they spent.

The principle is simple: **ask about specific past behaviour, not opinions or hypothetical futures.** Past behaviour is evidence. Opinions are noise, however sincere.`,
            },
            {
              type: "table",
              caption: "Rewriting weak questions",
              headers: ["Weak question (opinion or leading)", "Why it fails", "Better question (past behaviour)"],
              rows: [
                ["Would you use a laundry collection app?", "Hypothetical; invites a polite yes", "Talk me through the last time you did a full load of washing. What happened?"],
                ["Don't you hate wasting your weekend on laundry?", "Leading; tells them the answer you want", "What did you do last Saturday morning?"],
                ["How much would you pay for this?", "People guess low or high to please you", "What have you spent on laundry or help with laundry in the past month?"],
                ["Do you think this is a good idea?", "Asks for a compliment, not information", "What have you already tried to make laundry easier? Why did you stop?"],
                ["Would you recommend it to friends?", "Future, hypothetical, cost-free", "Who else do you know who struggles with this? Could you introduce me?"],
              ],
            },
            {
              type: "framework",
              title: "A simple discovery interview structure",
              intro: "Aim for 20 to 30 minutes. You should be talking for less than a quarter of that time.",
              steps: [
                { name: "Set the scene", description: "Explain you are researching a problem, not selling anything. Ask permission to take notes. Promise to keep it short." },
                { name: "Context", description: "Learn about their situation: household, work, routine. This helps you interpret everything else." },
                { name: "The last time", description: "Ask them to walk you through the most recent time the problem occurred, step by step. Probe: what happened next? How long did that take? What was the hardest part?" },
                { name: "Workarounds and spending", description: "What have they tried? What do they spend now, in money and time? What did they stop using, and why?" },
                { name: "Importance", description: "Where does this rank among their frustrations? What would happen if it never got solved?" },
                { name: "Close", description: "Thank them. Ask who else they know with the problem. Ask if you can come back when you have something to show them." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Do not pitch during discovery",
              md: `The moment you describe your solution, the conversation changes. People start reacting to your idea and being polite about it, and you stop learning about their life. Keep your solution out of the conversation until the end, if at all. If they ask what you are building, say you are still working that out and want to understand the problem first.`,
            },
            {
              type: "text",
              md: `Nomvula's first interview went badly. She met a neighbour, explained the FreshFold app in detail, and asked whether she would use it. The neighbour said "definitely" and Nomvula wrote down "strong interest". Afterwards she realised she had learnt nothing about the neighbour's actual routine.

Her second interview used the structure above. She learnt that the neighbour and her partner did laundry on Saturday mornings, that their tumble dryer had broken three months earlier and not been replaced because it used too much electricity, that they had twice taken washing to a laundromat in a nearby shopping centre at R95 a load for wash and dry, and that the biggest frustration was not the washing but the waiting and the trip. That single conversation told her more than ten opinions would have.`,
            },
            {
              type: "scenario",
              title: "The tempting question",
              situation: `Midway through an interview, a Pretoria East resident tells Nomvula that laundry is "a nightmare" in her complex. Nomvula is excited. She has a list of follow-up questions and only five minutes left.`,
              question: "Which follow-up will teach her the most?",
              options: [
                {
                  text: "\"So if there was a service that collected and delivered your washing, you'd use it, right?\"",
                  quality: "poor",
                  feedback: "This is both leading and hypothetical. It will almost certainly get a yes and teach her nothing. Worse, it signals the answer she wants, which colours the rest of the conversation.",
                },
                {
                  text: "\"Tell me about the last time it was a nightmare. What happened?\"",
                  quality: "best",
                  feedback: "This turns a general complaint into a specific story with facts: what went wrong, how often, what it cost, what she did about it. Specific stories reveal how painful the problem really is and what a solution must do.",
                },
                {
                  text: "\"On a scale of one to ten, how much of a nightmare is it?\"",
                  quality: "ok",
                  feedback: "A rating can be a useful quick gauge, especially across many interviews, but it is still an opinion. Without the story behind it, a \"nine\" from one person and a \"nine\" from another may mean very different things.",
                },
                {
                  text: "\"How much would you pay to never deal with it again?\"",
                  quality: "ok",
                  feedback: "Willingness-to-pay questions produce unreliable numbers. Far better to ask what she has actually spent on laundromats, dryers or help. Her past spending is the evidence; her guess is not.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ivb-interview-questions",
              prompt: "Write five interview questions for your own idea. Check each one: is it about specific past behaviour? Does it avoid suggesting the answer? Does it avoid describing your solution?",
            },
            {
              type: "takeaways",
              items: [
                "People are poor predictors of their future behaviour and kind to your face; ask about the past.",
                "\"Tell me about the last time\" is the most useful question in customer discovery.",
                "Ask what people have actually spent, not what they would pay.",
                "Avoid leading questions that signal the answer you want.",
                "Do not pitch your solution during discovery; it turns research into politeness.",
              ],
            },
          ],
        },
        {
          id: "m2-running-interviews",
          title: "Finding people, running interviews and making sense of them",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Founders often delay discovery because they do not know where to find people to talk to. In practice, your first twenty conversations usually come from three places: people you already know who fit the customer profile, introductions from those people, and places where your customers already gather, physically or online.

Nomvula found her interviewees through her own complex WhatsApp group, a body corporate trustee she knew, two colleagues who lived in nearby complexes, a church friend in Mamelodi and introductions from each person she spoke to. She spent about **R400 on transport** to meet people in person in Mamelodi and at a few complexes. Within three weeks she had held **24 conversations: 15 with Mamelodi households and 9 with Pretoria East complex residents.**`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "How many interviews?",
              md: `There is no magic number, but a useful rule is to keep going until you stop hearing new things. For a single, narrow customer group, patterns often appear after 10 to 15 conversations. If after 15 conversations every story is different, your customer group is probably too broad, or the problem is not shared.`,
            },
            {
              type: "text",
              md: `**Write notes immediately.** Within an hour of each conversation, capture direct quotes, the specific story, what they spend, and any surprises. Separate what they *did* (facts) from what they *said they think* (opinions). Afterwards, put all interviews into a simple grid so that you can compare them.`,
            },
            {
              type: "table",
              caption: "Nomvula's interview summary grid (extract)",
              headers: ["Theme", "Mamelodi households (15)", "Pretoria East complex residents (9)"],
              rows: [
                ["Did laundry in the past week", "15 of 15", "9 of 9"],
                ["Described it as a major weekly frustration", "3 of 15", "7 of 9"],
                ["Paid for any laundry help in past three months", "2 of 15", "6 of 9 (laundromat, domestic worker, dry-cleaning)"],
                ["Main obstacle mentioned", "Cost of electricity and water; time", "Drying space and complex rules, outages, time, trips"],
                ["Mentioned paying by card in an app", "0 of 15", "1 of 9"],
                ["Mentioned WhatsApp as how they arrange services", "11 of 15", "8 of 9"],
              ],
            },
            {
              type: "text",
              md: `Three findings jumped out:

1. **The pain was concentrated.** Complex residents had a frequent, costly problem and already paid for help. Most Mamelodi households did not see laundry as a problem worth paying to solve.
2. **Nobody asked for an app.** Almost everyone arranged services such as domestic workers, gardeners and hairdressers by WhatsApp. An app would add a download, a sign-up and data costs for no clear benefit.
3. **A surprise supplier.** One Mamelodi interviewee mentioned that her neighbour, **Mr Sithole**, ran a small laundromat with six commercial machines that stood idle most weekdays. That idle capacity would become important.

Nomvula's R85 000 app was now looking like an expensive answer to a question nobody had asked. The problem, however, looked real for one specific group.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Watch for confirmation bias",
              md: `Once you want an idea to work, your brain highlights the evidence that supports it and quietly discards the rest. Counter it deliberately: before you start interviews, write down what you would need to hear to conclude the idea is *wrong*. Then look for it. Share your raw notes with someone sceptical and ask what they see.`,
            },
            {
              type: "scenario",
              title: "One loud voice",
              situation: `In her ninth complex interview, a resident spends twenty minutes describing how desperate she is for a laundry service, says she would pay "anything" and has five friends who feel the same. Nomvula's other eight complex interviews were positive but much more measured. She is tempted to base her pricing and launch plan on this one interview.`,
              question: "How should she treat this interview?",
              options: [
                {
                  text: "As her most important data point: this is clearly her ideal customer.",
                  quality: "poor",
                  feedback: "One enthusiastic person is an anecdote, not a pattern. Building a price and plan on a single outlier is risky. \"I would pay anything\" is also an opinion, not a payment.",
                },
                {
                  text: "As a useful lead: ask for introductions to the five friends and see whether their past behaviour matches hers.",
                  quality: "best",
                  feedback: "Enthusiasts are valuable as early adopters and connectors. Turn the enthusiasm into evidence by interviewing her friends, and later by asking her for a commitment such as a prepaid first order. That tests whether the excitement is real and shared.",
                },
                {
                  text: "As noise to be excluded: outliers distort the data.",
                  quality: "ok",
                  feedback: "Do not ignore her: early adopters with intense pain are exactly who you want first. Just do not treat her as typical. Note her as a possible early customer and keep weighing the overall pattern.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ivb-disconfirm",
              prompt: "Before your next interviews, write down what you would need to hear to conclude your idea is wrong. Who is the most sceptical person you know that you could share your interview notes with?",
            },
            {
              type: "takeaways",
              items: [
                "Find your first interviewees through people you know, their introductions and places your customers already gather.",
                "Keep interviewing one customer group until you stop hearing new things.",
                "Write notes within an hour; separate facts (what they did) from opinions (what they think).",
                "Summarise interviews in a grid to see patterns, surprises and contradictions.",
                "Decide in advance what evidence would prove you wrong, then look for it.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "Which interview question is most likely to produce reliable evidence?",
          options: [
            "Would you buy a monthly meal-prep subscription if it cost R1 200?",
            "Don't you think home-cooked meals are much healthier than takeaways?",
            "How often do you think you would use a meal-prep service?",
            "What did you eat for supper on each of the last three weeknights, and how did you get it?",
          ],
          correctIndex: 3,
          explanation: "Asking about specific recent behaviour produces facts: what they actually ate, cooked or bought and spent. The other questions are hypothetical, leading or ask for predictions, all of which tend to produce polite and unreliable answers.",
        },
        {
          id: "m2q2",
          prompt: "After 15 interviews with \"small business owners\", every story is different and no common problem emerges. What is the most likely explanation?",
          options: [
            "The customer group is too broad; narrow it to a specific type of business and situation.",
            "She has interviewed too few people and needs 100 more of the same mix.",
            "The interviews prove there is no problem worth solving in any business.",
            "She should start pitching her solution to see who responds.",
          ],
          correctIndex: 0,
          explanation: "\"Small business owners\" includes plumbers, salons, accountants and spaza shops, who have very different problems. When there is no pattern after 15 conversations, the usual cause is a group that is too broad. Narrow the segment and try again.",
        },
        {
          id: "m2q3",
          prompt: "An interviewee says, \"I'd definitely pay R200 a month for that.\" How should you record this?",
          options: [
            "As a confirmed sale at R200 a month",
            "As an opinion about the future, to be tested later with a real commitment",
            "As proof that your price should be at least R200",
            "As irrelevant, because price should never be discussed",
          ],
          correctIndex: 1,
          explanation: "A stated willingness to pay is an opinion, not a payment. It is worth noting, but it needs to be tested with a real commitment such as a deposit or prepaid order. What the person currently spends on workarounds is stronger evidence.",
        },
        {
          id: "m2q4",
          prompt: "What is the main risk of describing your solution in detail early in a discovery interview?",
          options: [
            "Someone might steal the idea.",
            "The interview will take too long.",
            "The conversation shifts to polite reactions to your idea instead of facts about the person's life.",
            "The person may ask for a discount later.",
          ],
          correctIndex: 2,
          explanation: "Once you pitch, people start being kind about your idea and you stop learning about their real behaviour and problems. Idea theft is rarely the real risk at this stage; learning too little is.",
        },
      ],
    },

    // MODULE 3
    {
      id: "m3-real-demand",
      title: "Real Demand and Cheap Tests",
      summary:
        "Interviews tell you whether a problem is real. Tests tell you whether people will act. This module shows you how to rank demand signals by strength and how to design a minimum viable product that tests demand for a fraction of the cost of building the real thing.",
      lessons: [
        {
          id: "m3-demand-signals",
          title: "Real demand versus polite interest",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The most important question in validation is not "Do people like it?" but "**Will people give something up to get it?**" Money is the clearest signal, but time, reputation and effort count too. A person who introduces you to their boss, signs a letter of intent or joins a waiting list with their phone number has given something. A person who says "cool idea" has given nothing.

Think of demand signals as a ladder. The higher the rung, the more the customer has committed, and the more you can trust the signal.`,
            },
            {
              type: "table",
              caption: "The demand signal ladder (strongest at the top)",
              headers: ["Signal", "What the customer gives up", "Strength"],
              rows: [
                ["Repeat purchase", "Money, a second time, after experiencing the product", "Very strong"],
                ["Paid order or pre-order (full price)", "Money before or on delivery", "Very strong"],
                ["Deposit", "Some money, with a commitment to pay the rest", "Strong"],
                ["Signed letter of intent (LOI) or pilot agreement", "Reputation and a written commitment, usually from a business", "Moderate to strong"],
                ["Introduction to a decision-maker or other customers", "Social capital and time", "Moderate"],
                ["Sign-up with contact details, waiting list", "Some privacy and attention", "Weak to moderate"],
                ["Likes, follows, survey answers, compliments", "Almost nothing", "Weak"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why letters of intent are useful, and limited",
              md: `For business customers, a **letter of intent** is a short document in which a potential customer states that it intends to buy, on broadly described terms, if you deliver what you describe. It is usually not legally binding, but it costs the signer reputation, and funders and partners take it more seriously than a verbal promise. Treat LOIs as moderate evidence. Ask for a deposit or a paid pilot when you can, because those convert intention into commitment.`,
            },
            {
              type: "text",
              md: `Signals also need to be read in context. Fifty sign-ups from a targeted advert seen by a few hundred people in your exact customer group is impressive. Fifty sign-ups from a post shared by your friends across the country is weak. Always ask: *who* gave this signal, and were they in my target group?

It is also worth setting your **success threshold before you test**. If you decide afterwards what counts as success, you will almost always find a reason to call the result good. Write down, for example: "If at least 25 complex residents prepay for a first bag within three weeks, I will run a pilot. If fewer than 10 do, I will rethink the segment or the offer."`,
            },
            {
              type: "scenario",
              title: "Which signal is stronger?",
              situation: `Nomvula is comparing two results. Option A: a post in a national "Side Hustle SA" group gets 340 likes, 85 comments saying "I need this!" and 60 people sending her their email addresses. Option B: in her own complex group of about 200 units, 9 residents pay R150 each upfront for a first laundry bag to be collected next Saturday.`,
              question: "Which result is stronger evidence of demand for her business?",
              options: [
                {
                  text: "Option A: far more people responded, so demand is clearly higher.",
                  quality: "poor",
                  feedback: "Volume of reaction is not demand. Most of those people are not in Pretoria East, may not live in complexes, and gave up nothing. Likes and comments cost nothing to give.",
                },
                {
                  text: "Option B: nine targeted customers paid real money in advance.",
                  quality: "best",
                  feedback: "Nine paying customers in her exact target group, from a small population, is far stronger than hundreds of reactions. They gave up money before receiving anything, which is near the top of the demand ladder. It also tests her price and logistics for real.",
                },
                {
                  text: "They are equally strong: A shows breadth and B shows depth.",
                  quality: "ok",
                  feedback: "There is something to learn from A (the problem resonates widely, and some people may be future customers elsewhere), but the two are not equal. Payment from target customers is a much stronger signal than reactions from a broad, untargeted group.",
                },
              ],
            },
            {
              type: "scenario",
              title: "The guesthouse letters",
              situation: `Nomvula interviews four small guesthouse owners in Pretoria East and Hatfield. Three say late or poorly washed linen is a regular problem. She drafts a one-page letter of intent describing a twice-weekly linen collection, 24-hour turnaround and an indicative price per kilogram. Three owners sign. One owner, Mrs Venter, says, "I'll do better than that. Here is R2 000 as a deposit against the first month."`,
              question: "How should Nomvula weigh this evidence?",
              options: [
                {
                  text: "Three LOIs and a deposit are promising evidence; she should now run a small paid pilot with at least the depositing guesthouse to test turnaround, quality and price.",
                  quality: "best",
                  feedback: "This reads the evidence correctly. The LOIs show intent, the deposit shows real commitment, and the next step is a paid pilot to test whether she can deliver reliably at that price. Guesthouses are judged on reliability, so delivery is as important to test as demand.",
                },
                {
                  text: "The guesthouse market is proven; she should buy a commercial washing machine for the linen work.",
                  quality: "poor",
                  feedback: "Four conversations, three non-binding letters and one deposit do not justify buying equipment. She can test with Mr Sithole's idle machines first. Commit capital only after a pilot shows she can deliver profitably and customers keep paying.",
                },
                {
                  text: "LOIs are not binding, so the result means nothing.",
                  quality: "ok",
                  feedback: "Being non-binding does not make LOIs worthless. A signature costs reputation and is stronger than a verbal \"sounds good\". The deposit is stronger still. The right move is to build on the evidence with a paid pilot, not dismiss it.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The key test of demand is whether people give something up: money, time or reputation.",
                "Payments and repeat purchases sit at the top of the demand ladder; likes and compliments at the bottom.",
                "Letters of intent are moderate evidence; deposits and paid pilots convert intent into commitment.",
                "Always ask who gave the signal and whether they are in your target group.",
                "Set your success threshold before you run a test.",
              ],
            },
          ],
        },
        {
          id: "m3-mvp-cheap-tests",
          title: "The minimum viable product and cheap tests",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A **minimum viable product (MVP)** is the smallest, cheapest thing you can put in front of real customers to test your riskiest assumption. It is not a worse version of your final product. It is an experiment. The question is always: *what is the cheapest way to learn whether this assumption is true?*

Most ideas rest on several assumptions. Rank them by risk: which, if wrong, would kill the business? Test that one first. For Nomvula, the riskiest assumptions were not technical. They were: "complex residents will pay R150 for a 5 kg bag" and "they will reorder". An app would test neither faster than a phone and a WhatsApp number.`,
            },
            {
              type: "framework",
              title: "Common cheap tests",
              intro: "Each tests a different assumption. Combine them in sequence.",
              steps: [
                { name: "Landing page", description: "A single web page describing the offer, price and a call to action (\"Join on WhatsApp\", \"Pay a deposit\", \"Book a first collection\"). Tests whether a clear offer attracts the target customer. Free or low-cost page builders make this possible in an afternoon." },
                { name: "Concierge MVP", description: "You deliver the service manually, personally, to a handful of customers, with no technology beyond your phone. Tests whether customers value the outcome and will pay, and teaches you the real workflow." },
                { name: "Wizard of Oz", description: "The customer sees what looks like a finished service, but you do the work by hand behind the scenes. Useful for testing an automated product before building the automation." },
                { name: "Pre-sale or deposit", description: "Customers pay before the product exists in full. Tests willingness to pay most directly. Be clear about what they are buying and when, and refund promptly if you do not proceed." },
                { name: "Paid pilot", description: "A small, time-limited version of the full offer for a few customers, usually businesses, at a real or discounted price. Tests delivery, quality, retention and unit economics." },
              ],
            },
            {
              type: "text",
              md: `Nomvula designed a three-step test sequence with a clear threshold for each step:

1. **Landing page and adverts (two weeks).** A free single-page site with photos, a price of R150 per 5 kg bag (wash, dry, fold, collected and returned within 48 hours), and a "Join on WhatsApp" button. She spent **R600 on targeted social media adverts** shown to people living near 40 complexes and **R350 on flyers** for body corporate notice boards. *Threshold: at least 5% of visitors join on WhatsApp.*
2. **Prepaid first order.** Everyone who joined received a message offering a first collection, paid upfront by EFT or a payment link. *Threshold: at least 25 prepaid orders.*
3. **Concierge pilot (four weeks).** She collected bags in her own car on weekday evenings, delivered them to Mr Sithole's Mamelodi laundromat, paid him **R55 per bag** to wash, dry and fold using his idle weekday capacity, and returned them. She bought branded reusable bags for **R900**. *Threshold: at least half of first-time customers reorder within four weeks.*`,
            },
            {
              type: "table",
              caption: "Nomvula's test results",
              headers: ["Step", "Result", "Threshold", "Outcome"],
              rows: [
                ["Landing page visits", "820", "n/a", ""],
                ["Joined on WhatsApp", "74 (9.0% of visits)", "5% of visits", "Passed"],
                ["Prepaid first order", "31 (42% of sign-ups, 3.8% of visits)", "25 orders", "Passed"],
                ["Customers who reordered within four weeks", "19 of 31 (61%)", "50%", "Passed"],
                ["Total bags in pilot", "92 (31 first orders + 61 repeat bags)", "n/a", ""],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "R2 250 versus R85 000",
              md: `Nomvula's total validation spend was **R2 250**: R600 adverts, R350 flyers, R900 bags and R400 interview transport. For that, she learnt that her beachhead customers would pay, that most would come back, that WhatsApp was the right channel, and that a local partner could do the washing without her buying a single machine. The R85 000 app would have answered none of those questions, and the interviews suggested it might have put customers off.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Be honest in your tests",
              md: `Cheap tests must still be honest. Do not take money for something you cannot deliver, invent fake reviews or claim capabilities you do not have. If a test involves a pre-sale, state clearly what the customer is paying for and when they will receive it, and refund promptly if you do not go ahead. Your reputation is a long-term asset, especially in close-knit communities where word travels fast.`,
            },
            {
              type: "scenario",
              title: "Build or test?",
              situation: `Sizwe wants to launch a platform matching Cape Town homeowners with vetted, local handymen. He has quotes of R120 000 for a matching app with ratings and payments. His riskiest assumption is that homeowners will trust and pay for a vetted handyman booked through a third party rather than asking neighbours for a referral.`,
              question: "What is the best first test?",
              options: [
                {
                  text: "Build the app, because people will not take a platform seriously without it.",
                  quality: "poor",
                  feedback: "This spends R120 000 before testing the riskiest assumption, which is about trust and willingness to pay, not technology. If homeowners prefer neighbour referrals, the app will not change that.",
                },
                {
                  text: "Recruit five handymen he has personally vetted, advertise a WhatsApp booking number in two suburbs, match jobs by hand and take a booking fee.",
                  quality: "best",
                  feedback: "This is a concierge MVP that directly tests trust and payment with real customers, for very little money. He will also learn what homeowners worry about, what jobs are common and what handymen need. If it works, he will know exactly what to build.",
                },
                {
                  text: "Send a survey to 500 people asking whether they would use such a platform.",
                  quality: "ok",
                  feedback: "A survey is cheap and may surface useful themes, but it collects opinions about a hypothetical service. It cannot tell him whether people will actually trust and pay for a third-party booking, which is his riskiest assumption.",
                },
                {
                  text: "Spend six months researching every competitor in the world before doing anything.",
                  quality: "poor",
                  feedback: "Some competitor research is useful, but it cannot replace learning from local customers. Six months of desk research delays real evidence and does not test trust or willingness to pay in Cape Town.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ivb-riskiest-assumption",
              prompt: "List the three assumptions your idea depends on most. Which one, if wrong, would kill the business? Describe the cheapest test you could run in the next two weeks to check it, and write down your success threshold.",
            },
            {
              type: "takeaways",
              items: [
                "An MVP is an experiment to test your riskiest assumption, not a cheap version of the final product.",
                "Rank assumptions by risk and test the one that would kill the business first.",
                "Landing pages, concierge services, pre-sales and paid pilots each test different assumptions.",
                "Doing things manually first teaches you the real workflow before you automate it.",
                "Cheap tests must still be honest: deliver what you take money for, or refund it.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "Rank these signals from strongest to weakest: (A) a signed letter of intent, (B) a repeat purchase, (C) 200 Instagram likes, (D) a paid deposit.",
          options: [
            "C, A, D, B",
            "B, D, A, C",
            "A, B, C, D",
            "D, C, B, A",
          ],
          correctIndex: 1,
          explanation: "A repeat purchase is strongest: the customer paid again after experiencing the product. A deposit commits real money. A letter of intent commits reputation but usually not money. Likes cost almost nothing.",
        },
        {
          id: "m3q2",
          prompt: "A founder runs a landing page test and then decides that the 2% sign-up rate she achieved is \"a good result\". What is the main flaw in her approach?",
          options: [
            "2% is always a poor result for any landing page.",
            "Landing pages can never test demand.",
            "She should have used a survey instead.",
            "She did not set a success threshold before the test, so she can interpret any result as success.",
          ],
          correctIndex: 3,
          explanation: "Setting the threshold in advance protects you from confirmation bias. Whether 2% is good depends on the traffic, the target group and the ask, which is exactly why you decide what counts as success before you see the result.",
        },
        {
          id: "m3q3",
          prompt: "Which test best fits a founder whose riskiest assumption is \"office managers will pay monthly for weekly plant care in their offices\"?",
          options: [
            "Commission a custom booking app with plant-care reminders",
            "Run a poll on social media asking whether offices need plants",
            "Offer a paid one-month pilot to five office managers and deliver the service personally",
            "Register a company and design a logo",
          ],
          correctIndex: 2,
          explanation: "A paid pilot delivered by hand tests exactly the risky assumption: will office managers pay, and keep paying, for the service? The app and the company registration do not test demand, and a poll only collects opinions.",
        },
        {
          id: "m3q4",
          prompt: "In Nomvula's test, 820 people visited the page, 74 joined on WhatsApp and 31 prepaid. What percentage of sign-ups prepaid, to the nearest whole number?",
          options: [
            "42%",
            "9%",
            "4%",
            "61%",
          ],
          correctIndex: 0,
          explanation: "31 ÷ 74 = 0.419, or about 42%. The 9% is sign-ups as a share of visits (74 ÷ 820), about 4% is prepaid orders as a share of visits (31 ÷ 820 = 3.8%), and 61% is the pilot reorder rate.",
        },
      ],
    },

    // MODULE 4
    {
      id: "m4-sizing-and-economics",
      title: "Sizing the Opportunity Realistically",
      summary:
        "Demand from a few customers is not yet a business. This module shows you how to size your market from the bottom up, avoid the classic 'one per cent of a huge market' trap, and check that each sale makes enough money to cover your costs.",
      lessons: [
        {
          id: "m4-bottom-up-sizing",
          title: "Bottom-up market sizing",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Many business plans contain a sentence like this: "The South African laundry market is worth billions. If we capture just 1%, we will be a large business." This is the **top-down trap**. It sounds modest, but it tells you nothing about how you will win that 1%, who those customers are or what it will cost to reach them. Funders and experienced business people discount it immediately.

**Bottom-up sizing** starts from what you can see and count: specific customers you can reach, how many of them might buy, how often and at what price. It is less impressive on a slide and much more useful for decisions.`,
            },
            {
              type: "framework",
              title: "A bottom-up sizing calculation",
              intro: "Build the number from countable parts, and write down where each part comes from.",
              steps: [
                { name: "Reachable customers", description: "How many potential customers in your beachhead can you actually reach with your channels and capacity? Count them: complexes, schools, salons, farms." },
                { name: "Realistic take-up", description: "What share might become regular customers? Use your test results as a guide, and be conservative. Early conversion from enthusiasts is usually higher than later conversion." },
                { name: "Frequency", description: "How often does each customer buy? Use evidence from interviews and pilots, not hopes." },
                { name: "Contribution per sale", description: "What each sale leaves after its direct costs. This turns customer numbers into money that can pay for fixed costs." },
                { name: "Sense check", description: "Compare the result with your capacity, your competitors' visible size and your fixed costs. Does it make sense?" },
              ],
            },
            {
              type: "text",
              md: `Nomvula counted **40 sectional-title complexes** within about 8 km of her home, with an average of roughly **120 units** each: **4 800 units**. Her test reached people in these complexes and converted 31 into paying customers in a few weeks, mostly enthusiastic early adopters. She assumed that, over a year or two, about **5%** of units might become regular customers.

From the pilot, regular customers used about **3 bags a month**.`,
            },
            {
              type: "table",
              caption: "Nomvula's bottom-up sizing (the optimistic ceiling)",
              headers: ["Item", "Calculation", "Result"],
              rows: [
                ["Reachable units", "40 complexes × 120 units", "4 800 units"],
                ["Regular customers at 5%", "4 800 × 5%", "240 households"],
                ["Bags per month", "240 × 3 bags", "720 bags"],
                ["Contribution per month", "720 × R65", "R46 800"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Ceiling, not forecast",
              md: `This R46 800 a month is a **ceiling** for one area, not a forecast. Reaching 240 regular households would take time, effort and probably a second vehicle and helper. Nomvula's realistic year-one goal was **60 households**, or about **180 bags a month**. Present both numbers, and explain the assumptions behind each.`,
            },
            {
              type: "text",
              md: `Bottom-up sizing also shows you how to grow: more complexes, a neighbouring suburb, a second segment such as guesthouses, or a higher-value service like ironing and duvets. Each of those is a new hypothesis to test, not an automatic addition to your forecast.

For a deeper treatment of how to build revenue drivers and scenarios into a full forecast, see **Building a Financial Model**. For how to present the opportunity to a funder, see **A Business Plan That Gets Read**.`,
            },
            {
              type: "scenario",
              title: "The investor slide",
              situation: `Kagiso is pitching a mobile car-wash business to a small angel investor in Johannesburg. His slide reads: "There are over 7 million cars in South Africa. We only need 0.1% to wash monthly at R150 to make over R1 million a month." The investor frowns.`,
              question: "What would most improve Kagiso's case?",
              options: [
                {
                  text: "Increase the share to 1% to show a bigger opportunity.",
                  quality: "poor",
                  feedback: "This makes the top-down trap worse. The problem is not the size of the percentage; it is that the number is not connected to any evidence about who will buy or how Kagiso will reach them.",
                },
                {
                  text: "Replace it with a bottom-up estimate: the office parks he can serve, the number of employees with cars, the share who bought in his pilot, how often they washed and his margin per wash.",
                  quality: "best",
                  feedback: "A bottom-up estimate based on countable customers and real pilot results is far more credible. It shows the investor how the business will actually grow, and it exposes the assumptions they can test.",
                },
                {
                  text: "Add a quote from an industry report saying the car-care market is growing.",
                  quality: "ok",
                  feedback: "Market growth is useful context, but it does not show how Kagiso will win customers. Investors want to see evidence of demand for his specific offer, not just a growing market.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "\"1% of a huge market\" is a top-down trap; it says nothing about how you will win customers.",
                "Size bottom-up from countable, reachable customers, realistic take-up, frequency and contribution.",
                "Use your test results to inform take-up, but adjust for early-adopter enthusiasm.",
                "Present the result as a ceiling and a realistic goal, with assumptions stated.",
                "Each route to growth is a new hypothesis to test, not an automatic forecast.",
              ],
            },
          ],
        },
        {
          id: "m4-does-each-sale-pay",
          title: "Does each sale pay? Unit economics and break-even",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Demand is necessary but not sufficient. Plenty of businesses find customers who love them and still fail because each sale loses money, or makes too little to cover the fixed costs. Before you scale, check two numbers: **contribution per sale** and **break-even volume**.

**Contribution** is the price minus the direct costs of delivering that one sale. It is what each sale "contributes" towards fixed costs and, eventually, profit. **Break-even** is the number of sales needed each month for total contribution to cover fixed costs.`,
            },
            {
              type: "table",
              caption: "FreshFold unit economics per 5 kg bag",
              headers: ["Item", "Rand per bag"],
              rows: [
                ["Price charged", "R150"],
                ["Washing, drying and folding (paid to Mr Sithole)", "R55"],
                ["Transport (fuel and wear, batched collections)", "R25"],
                ["Packaging (tags, tissue, share of bag cost)", "R5"],
                ["Total direct costs", "R85"],
                ["**Contribution per bag**", "**R65 (43% of price)**"],
              ],
            },
            {
              type: "text",
              md: `During the four-week pilot, Nomvula handled **92 bags**, producing contribution of 92 × R65 = **R5 980**. That was encouraging, but in the pilot she did all the collections herself and paid nobody a salary.

To run the business properly while keeping her job at first, she would need some **fixed costs** each month: a part-time helper for collections at **R6 500**, phone and data at **R800** and a marketing budget of **R2 000**, a total of **R9 300**.

Break-even = fixed costs ÷ contribution per bag = R9 300 ÷ R65 = 143.1, so she needs **144 bags a month** (always round up). Her realistic year-one goal of 180 bags a month sits comfortably above break-even, leaving about 36 × R65 = R2 340 a month towards her own pay and growth. That is not yet a salary, which is an important finding in itself: she should not resign yet.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Test the economics, not just the demand",
              md: `Your first pilot often hides costs: you work for free, use your own car, skip packaging or get favours from friends. List every cost that will exist once you stop doing everything yourself, and recalculate. Many "profitable" pilots become loss-making when the founder's time is paid for. For more on contribution margins, see **Unit Economics & Margins**, and for pricing decisions, see **Pricing for Profit**.`,
            },
            {
              type: "scenario",
              title: "The tempting discount",
              situation: `A body corporate chairperson offers Nomvula a deal: if she gives every resident in his 180-unit complex a 30% discount (R105 a bag instead of R150), he will promote FreshFold in the complex newsletter and WhatsApp group. He expects at least 20 households to sign up.`,
              question: "What should Nomvula consider first?",
              options: [
                {
                  text: "Accept: 20 new households is a big jump in customers.",
                  quality: "poor",
                  feedback: "At R105, her contribution falls from R65 to R20 a bag (R105 minus R85). She would need 465 bags a month (R9 300 ÷ R20) just to break even. More customers at that price would make her busier, not more profitable.",
                },
                {
                  text: "Work out the contribution at R105, then propose a smaller, time-limited introductory offer, such as the first bag at R105 and normal prices after that.",
                  quality: "best",
                  feedback: "At R105 the contribution is only R20 a bag, so a permanent 30% discount would badly damage the economics. A first-bag discount still gives the chairperson something to promote, lets residents try the service, and keeps the ongoing price at R150.",
                },
                {
                  text: "Decline any partnership with body corporates, as they will always want discounts.",
                  quality: "ok",
                  feedback: "Protecting the price is sensible, but body corporate endorsement is a valuable, low-cost channel into her exact target customers. Rejecting it outright gives up a good opportunity. Negotiate a deal that works for both sides instead.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ivb-unit-economics",
              prompt: "Estimate your price, direct cost per sale and contribution per sale. List the fixed costs you would have once you stop doing everything yourself. What is your monthly break-even volume, and does your test evidence suggest you can reach it?",
            },
            {
              type: "takeaways",
              items: [
                "Customers who love you do not guarantee a business; each sale must contribute enough.",
                "Contribution per sale = price minus direct costs of that sale.",
                "Break-even volume = monthly fixed costs ÷ contribution per sale, rounded up.",
                "Pilots often hide costs such as your own time and vehicle; include them before deciding.",
                "Check what discounts do to contribution before agreeing to them.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "Which market-sizing statement would be most credible to a funder?",
          options: [
            "The global pet market is worth billions, and we only need a tiny share.",
            "Everyone with a pet is a potential customer.",
            "Pet ownership is growing worldwide, so demand will follow.",
            "We can reach 3 600 pet-owning households through six vet practices; 4% of those approached in our pilot booked and rebooked every six weeks.",
          ],
          correctIndex: 3,
          explanation: "The vet-practice statement is bottom-up: countable reachable customers, a take-up rate from real evidence and a purchase frequency. The others are top-down statements or general trends that say nothing about how the business will win customers.",
        },
        {
          id: "m4q2",
          prompt: "A product sells for R80. Direct costs are R50 per unit. Monthly fixed costs are R12 000. What is the monthly break-even volume?",
          options: [
            "150 units",
            "240 units",
            "400 units",
            "600 units",
          ],
          correctIndex: 2,
          explanation: "Contribution per unit = R80 - R50 = R30. Break-even = R12 000 ÷ R30 = 400 units a month. Dividing by the price instead of the contribution (giving 150) is a common mistake.",
        },
        {
          id: "m4q3",
          prompt: "A founder's pilot shows a healthy profit, but she did every delivery herself in her own car and paid herself nothing. What should she do before deciding to scale?",
          options: [
            "Recalculate the economics including the cost of a driver, vehicle costs and a fair amount for her own time.",
            "Scale immediately, because the pilot was profitable.",
            "Raise prices by 50% to be safe, without further analysis.",
            "Ignore costs until revenue reaches R1 million a month.",
          ],
          correctIndex: 0,
          explanation: "Pilots often hide costs that will appear once the founder stops doing everything personally. Including them shows whether the business really works at scale, before she commits money and time.",
        },
        {
          id: "m4q4",
          prompt: "Using Nomvula's figures (contribution R65 a bag, fixed costs R9 300 a month), what happens to break-even if she raises the price from R150 to R160 and direct costs stay at R85?",
          options: [
            "Break-even rises to about 200 bags",
            "Break-even falls to 124 bags",
            "Break-even stays at 144 bags",
            "Break-even falls to 60 bags",
          ],
          correctIndex: 1,
          explanation: "Contribution rises to R160 - R85 = R75. Break-even = R9 300 ÷ R75 = 124 bags exactly. A 7% price rise cuts break-even by about 14%, because the whole increase goes to contribution. That is why small price changes deserve careful thought.",
        },
      ],
    },

    // MODULE 5
    {
      id: "m5-decide-in-sa",
      title: "South African Realities and the Decision",
      summary:
        "Validation in South Africa has its own conditions: informal and township markets, the central role of trust, price sensitivity and the cost of data. This module adapts your methods to those realities and then helps you make the hard call: persevere, pivot or stop.",
      lessons: [
        {
          id: "m5-sa-realities",
          title: "Validating in South African conditions",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Most validation advice comes from places where nearly every customer has cheap data, a bank card and an online habit. South Africa is different, and the differences affect how you test, not just what you sell. Ignore them and you will get misleading results: a landing page that fails not because people do not want the product, but because they did not open a data-heavy page; or interviews that sound positive because nobody wants to embarrass a visitor.`,
            },
            {
              type: "framework",
              title: "Four South African realities to design for",
              steps: [
                { name: "Informal and township markets", description: "A large share of trade happens through spaza shops, street vendors, taxi ranks, stokvels, hair salons and home businesses. Formal market data often misses this activity entirely. Go and observe: count customers at a stall, ask traders what sells, notice what people already buy and how." },
                { name: "Trust", description: "Many customers have been burnt by scams, unreliable services or businesses that disappeared. Trust is earned through people they know, a visible local presence, consistent delivery and small first purchases. Endorsements from respected people (a church leader, a body corporate trustee, a well-known trader) can matter more than any advert." },
                { name: "Price sensitivity", description: "Many households manage tight budgets, often paid weekly or monthly with little buffer. Small pack sizes, pay-as-you-go options and paying per use often beat subscriptions. Test price points directly with real purchases rather than relying on stated willingness to pay." },
                { name: "Data costs and devices", description: "Mobile data is a real cost for many people, and some use entry-level phones or share devices. Heavy websites, video-first content and app downloads add friction. WhatsApp, SMS, voice notes and light web pages often outperform apps for early testing and selling." },
              ],
            },
            {
              type: "text",
              md: `Nomvula saw several of these realities in her own test. Almost nobody wanted an app; everyone already used WhatsApp. Her landing page was a single, light page with three photos, and she kept the WhatsApp button at the top so visitors could act without scrolling. Several complex residents only paid after a trustee they knew had used the service first. In Mamelodi, the households she interviewed were careful with every rand, which told her the collection service was the wrong product for them at that price.

At the same time, the township economy gave her the most important piece of her business model: **Mr Sithole's laundromat**. His idle weekday machines meant she needed no equipment, and he earned R55 a bag on capacity he was not using. It was a partnership built on a mutual contact, a handshake and a small first trial, then written up in a simple agreement once both were happy.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Testing in informal markets",
              md: `- **Observe before you ask.** Spend a morning at a taxi rank, market or busy spaza and count. Behaviour beats opinion.
- **Use small, real transactions.** Sell a small batch from a table, a car boot or through an existing trader on consignment.
- **Work through trusted intermediaries.** Traders, stokvel leaders and community organisations can introduce you and vouch for you.
- **Respect time and language.** Interview in the language people are most comfortable in, keep it short, and never interrupt trade.
- **Make paying easy.** Cash, instant EFT, payment links and cash-send options each suit different customers. Test what yours prefer.`,
            },
            {
              type: "scenario",
              title: "The silent landing page",
              situation: `Ayanda runs a test for affordable, nutritious school lunch packs aimed at working parents in Soshanguve. She builds a landing page with a promotional video and an online card payment form, and shares it in local community groups. After two weeks: 400 visits, 3 orders. She concludes there is no demand.`,
              question: "What is the best interpretation?",
              options: [
                {
                  text: "The test failed, so the idea is not viable. She should stop.",
                  quality: "poor",
                  feedback: "The result may reflect the test design, not the demand. A video-heavy page and card-only payment create friction for many customers. Concluding \"no demand\" from a test that may have blocked buyers is a costly error.",
                },
                {
                  text: "The test design may have created friction: data-heavy video and card-only payment. She should rerun it with a light page or WhatsApp ordering, cash or EFT options, and some in-person selling at school gates.",
                  quality: "best",
                  feedback: "This recognises that the test, not the idea, may have failed. Redesigning around local realities (data costs, payment preferences and trust through face-to-face contact) gives the idea a fair test. If demand is still weak after that, the evidence is much more meaningful.",
                },
                {
                  text: "Three orders proves demand; she should launch at full scale.",
                  quality: "poor",
                  feedback: "Three orders from 400 visits is a weak result and does not justify a full launch. The right step is to understand why conversion was low and test again.",
                },
                {
                  text: "She should boost the video with a larger advertising budget to get more visits.",
                  quality: "ok",
                  feedback: "More traffic might produce a few more orders, but if the page itself creates friction, a bigger budget mostly buys more of the same low conversion. Fix the test design first, then decide whether to spend more.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ivb-sa-realities",
              prompt: "Which of the four South African realities (informal markets, trust, price sensitivity, data costs) matter most for your customers? How will you adjust your interviews and tests to account for them?",
            },
            {
              type: "takeaways",
              items: [
                "Design tests for local realities, or you may mistake a bad test for a bad idea.",
                "Much South African trade is informal; observe and transact directly rather than relying on formal data.",
                "Trust is built through known people, visible presence, consistent delivery and small first purchases.",
                "Price-sensitive customers often prefer small, pay-per-use options to subscriptions.",
                "Data costs favour WhatsApp, SMS and light web pages over apps and video-heavy pages.",
              ],
            },
          ],
        },
        {
          id: "m5-pivot-persevere-stop",
          title: "Persevere, pivot or stop",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Validation is only useful if it leads to a decision. After each round of tests, you face three broad choices:

- **Persevere:** the evidence supports your hypotheses. Keep going, and test the next riskiest assumption.
- **Pivot:** part of the idea works but part does not. Change one major element, such as the customer segment, the problem, the solution, the channel or the revenue model, while keeping what you have learnt.
- **Stop:** the evidence says the problem is not painful enough, customers will not pay enough, or you cannot deliver profitably, and no reasonable pivot looks promising.

Stopping is not failure. Stopping an idea after spending R2 000 and six weeks is a far better outcome than stopping after spending R200 000 and two years. The skill is making the call on evidence, not on hope, pride or the money you have already spent.`,
            },
            {
              type: "table",
              caption: "Types of pivot",
              headers: ["Pivot", "What changes", "Example"],
              rows: [
                ["Customer segment", "Same solution, different customer", "From Mamelodi households to Pretoria East complex residents"],
                ["Channel", "Same offer, different way to reach and sell", "From an app to WhatsApp ordering"],
                ["Solution", "Same problem, different way to solve it", "From buying machines to partnering with an existing laundromat"],
                ["Revenue model", "Same value, different way to charge", "From per bag to a monthly bundle for regulars"],
                ["Zoom in", "One feature becomes the whole product", "From full laundry to linen only for guesthouses"],
              ],
            },
            {
              type: "framework",
              title: "A decision review",
              intro: "Hold this review at the end of each test cycle, ideally with a sceptical friend or mentor.",
              steps: [
                { name: "Revisit the hypotheses", description: "List each hypothesis you tested and the threshold you set in advance." },
                { name: "Score the evidence", description: "For each, did the evidence pass, fail or remain unclear? Use the demand ladder: how strong was the evidence?" },
                { name: "Check the economics", description: "Does the contribution per sale and break-even look achievable with realistic volumes and all costs included?" },
                { name: "Ignore sunk costs", description: "Money and time already spent are gone either way. Decide only on what the future looks like from here." },
                { name: "Decide and set the next test", description: "Persevere, pivot or stop. If you continue, name the next riskiest assumption, the test and its threshold, and set a date for the next review." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Nomvula's decision",
              md: `At her review, Nomvula listed what she now knew:

- **Customer:** pivot from Mamelodi households to Pretoria East complex residents (passed: 31 prepaid orders against a threshold of 25).
- **Channel:** pivot from an app to WhatsApp ordering and EFT or payment links (strong evidence: 74 WhatsApp sign-ups, nobody asked for an app).
- **Solution:** partner with Mr Sithole's laundromat instead of buying machines (worked well in the pilot).
- **Retention:** 19 of 31 customers reordered (61% against a threshold of 50%).
- **Economics:** R65 contribution a bag; break-even at 144 bags a month; realistic year-one goal of 180 bags.
- **Guesthouses:** 3 letters of intent and a R2 000 deposit, promising but untested on delivery.

Her decision: **stop** the app, **persevere** with the WhatsApp concierge service for complex residents, run a **paid one-month linen pilot** with Mrs Venter's guesthouse, and **keep her job** until the business reliably covers break-even plus a modest salary. Her next riskiest assumption: "a hired helper can run collections reliably without me." She set a review date eight weeks out.`,
            },
            {
              type: "scenario",
              title: "Eight months in",
              situation: `Pieter has spent eight months and R140 000 of savings developing a premium home-made dog food brand in Bloemfontein. Sales are flat at about 15 regular customers. In interviews, many dog owners tell him they love the idea but buy supermarket brands because of price. However, three local vets ask whether he could make a special diet food for dogs with kidney problems, and two have already referred clients who paid full price.`,
              question: "What should Pieter do?",
              options: [
                {
                  text: "Persevere with the premium brand: he has invested too much to change now.",
                  quality: "poor",
                  feedback: "This is the sunk-cost trap. The R140 000 is spent whatever he decides. The evidence (flat sales, price objections) says the current offer is not working. Continuing because of past spending risks losing even more.",
                },
                {
                  text: "Stop immediately and write off the business.",
                  quality: "ok",
                  feedback: "Stopping may eventually be right, but there is a promising signal he would be ignoring: vets asking for a specialised product, with referred clients already paying full price. That is worth testing cheaply before he decides to stop.",
                },
                {
                  text: "Pivot: zoom in on vet-recommended special diets, interview the three vets and their clients, and run a small paid test before investing further.",
                  quality: "best",
                  feedback: "This keeps what he has built (recipes, production skills and customers) and targets a segment with a more painful problem, a trusted referral channel and less price sensitivity. Testing cheaply first avoids repeating the original mistake.",
                },
              ],
            },
            {
              type: "scenario",
              title: "Resigning too soon",
              situation: `Two weeks after her successful pilot, Nomvula's manager offers her a promotion that will require longer hours. Her friends say, "Your pilot worked. Resign and go all in on FreshFold!"`,
              question: "Based on the evidence so far, what is the soundest choice?",
              options: [
                {
                  text: "Resign now, because momentum matters and the pilot proved the business.",
                  quality: "poor",
                  feedback: "The pilot showed strong demand, but at her realistic goal of 180 bags a month the business would contribute only about R2 340 a month above fixed costs. That is nowhere near a salary. Resigning now would put her personal finances at risk.",
                },
                {
                  text: "Decline the promotion if the hours would prevent her from running the business, keep her current role, and set a clear evidence-based milestone for resigning, such as several months above break-even plus a set amount towards her salary.",
                  quality: "best",
                  feedback: "This applies the same evidence-based thinking to her own career. A clear milestone, based on contribution, customer numbers and her personal budget, turns a scary leap into a planned decision, and protects her savings while the business grows.",
                },
                {
                  text: "Accept the promotion and pause FreshFold for a year.",
                  quality: "ok",
                  feedback: "This protects her income, but pausing would lose her paying customers, her partner's goodwill and her momentum. If she truly cannot do both, it is a legitimate choice, but she should first explore ways to keep the business going with her helper.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ivb-decision-review",
              prompt: "Imagine your first test cycle is complete. What evidence would make you persevere, what would make you pivot, and what would make you stop? Write these down now, before you see any results. Who will you ask to challenge your decision?",
            },
            {
              type: "takeaways",
              items: [
                "Every test cycle should end in a decision: persevere, pivot or stop.",
                "A pivot changes one major element (segment, channel, solution, revenue model) and keeps what you have learnt.",
                "Stopping early and cheaply is a good outcome, not a failure.",
                "Ignore sunk costs: decide based on the future, not what you have already spent.",
                "Apply the same evidence-based thinking to big personal decisions, such as when to resign.",
              ],
            },
          ],
        },
        {
          id: "m5-validation-plan",
          title: "Your validation plan",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `You now have the full toolkit: a problem statement, a beachhead customer, discovery interviews, a demand ladder, cheap tests, bottom-up sizing, unit economics and a decision review. The final step is to put them into a plan you can start on Monday.

A good validation plan is short. It fits on one page, has dates, sets thresholds in advance and has a small budget. The aim is to learn as much as possible in the next six to eight weeks for as little money as possible.`,
            },
            {
              type: "table",
              caption: "A one-page validation plan template (with Nomvula's first version)",
              headers: ["Section", "What to write", "Nomvula's example"],
              rows: [
                ["Problem statement", "Who, struggle, frequency, cost, workaround", "Pretoria East complex residents lose weekend time to laundry because of drying rules, outages and trips; weekly; currently laundromats, dryers or domestic workers"],
                ["Beachhead customer", "Narrow, reachable group", "Working residents of 40 complexes within 8 km"],
                ["Riskiest assumptions", "Ranked, top three", "1. Will pay R150 a bag; 2. Will reorder; 3. Washing can be outsourced reliably"],
                ["Discovery", "Number of interviews, sources, dates", "20+ interviews in three weeks via complex groups and introductions"],
                ["Tests and thresholds", "Test, threshold, date", "Landing page (5% join); prepaid orders (25); four-week pilot (50% reorder)"],
                ["Budget", "Maximum spend", "R2 500"],
                ["Economics check", "Contribution, fixed costs, break-even", "R65 a bag; R9 300; 144 bags a month"],
                ["Decision date", "When you will review", "Eight weeks from start"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "What comes next",
              md: `Once your idea passes validation, the next questions are practical: how to structure and register the business, what legal basics apply, how to manage cash and how to plan. See **Structuring & Registering Your Business**, **Legal Essentials for Owners**, **Cash Flow Survival** and **A Business Plan That Gets Read**. When you are ready to win customers at scale, **Marketing on a Small Budget** and **Selling for Founders** pick up where this course ends.`,
            },
            {
              type: "scenario",
              title: "Where to start on Monday",
              situation: `Fatima has an idea for a mobile tailoring and alterations service for corporate staff in Sandton office parks. She has read this course and has a free week. She is unsure what to do first.`,
              question: "Which first week will move her furthest?",
              options: [
                {
                  text: "Design a logo, register a company and open a business bank account so the business feels real.",
                  quality: "poor",
                  feedback: "These may be needed later, but they cost money and time and test nothing about demand. Do them once the idea has passed its first tests.",
                },
                {
                  text: "Write a problem statement, list her riskiest assumptions, and book ten discovery conversations with office workers and office managers in two Sandton office parks.",
                  quality: "best",
                  feedback: "This starts learning immediately and cheaply. Discovery conversations will tell her whether the problem is real, who feels it most and what they currently do. She can design a cheap test, such as a pop-up day at one office park, from what she learns.",
                },
                {
                  text: "Buy an industrial sewing machine and a van so she is ready for demand.",
                  quality: "poor",
                  feedback: "Buying equipment before any evidence of demand is exactly the risk this course teaches you to avoid. She could test with her existing machine and a pop-up table first.",
                },
                {
                  text: "Write a detailed 40-page business plan with five-year forecasts.",
                  quality: "ok",
                  feedback: "Planning has value, but a detailed plan built on untested assumptions mostly records guesses. A one-page validation plan plus real conversations will make any later business plan far stronger.",
                },
              ],
            },
            {
              type: "reflection",
              key: "ivb-validation-plan",
              prompt: "Complete the one-page validation plan for your own idea: problem statement, beachhead customer, top three riskiest assumptions, discovery plan, tests with thresholds, maximum budget, economics check and decision date.",
            },
            {
              type: "takeaways",
              items: [
                "A validation plan fits on one page, has dates, thresholds and a small budget.",
                "Start with conversations and cheap tests, not logos, registration or equipment.",
                "Aim to learn as much as possible in six to eight weeks for as little money as possible.",
                "Validation is a cycle: test, decide, and test the next riskiest assumption.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5q1",
          prompt: "A founder testing a product for township households gets very few orders from a video-heavy landing page with card-only payment. What should she do first?",
          options: [
            "Conclude there is no demand and stop.",
            "Redesign the test to reduce friction (light page or WhatsApp, cash or EFT options, in-person selling) and run it again.",
            "Double the advertising budget for the same page.",
            "Launch the full product anyway, since the page got some visits.",
          ],
          correctIndex: 1,
          explanation: "The test itself may have blocked buyers through data costs and payment friction. Redesigning it around local realities gives the idea a fair test. Only then is a weak result meaningful evidence.",
        },
        {
          id: "m5q2",
          prompt: "A founder has spent R90 000 on a product that is not selling. New evidence suggests a different customer segment would pay more. Which reasoning is sound?",
          options: [
            "Keep going with the current product because R90 000 has already been spent.",
            "Stop immediately without testing the new segment.",
            "Treat the R90 000 as spent either way, and decide based on whether a cheap test of the new segment shows promise.",
            "Spend another R90 000 to improve the current product.",
          ],
          correctIndex: 2,
          explanation: "Sunk costs should not drive future decisions. The R90 000 is gone whatever happens. The right question is which future path looks best, and a cheap test of the new segment answers that.",
        },
        {
          id: "m5q3",
          prompt: "Changing from selling to individual households to selling to small guesthouses, with the same service, is an example of which kind of pivot?",
          options: [
            "Customer segment pivot",
            "Channel pivot",
            "Revenue model pivot",
            "Technology pivot",
          ],
          correctIndex: 0,
          explanation: "The service stays the same but the customer changes, so it is a customer segment pivot. A channel pivot would change how customers are reached; a revenue model pivot would change how they are charged.",
        },
        {
          id: "m5q4",
          prompt: "Which approach is most likely to build trust when testing a new service in a community where people have been let down by previous businesses?",
          options: [
            "A large billboard with professional photography",
            "A requirement that customers sign a long contract upfront",
            "Offering the service only through a downloadable app",
            "Small first purchases, a respected local person who has used the service, and consistently reliable delivery",
          ],
          correctIndex: 3,
          explanation: "Trust grows through people customers know, low-risk first purchases and consistent delivery. Long contracts and app-only access add risk and friction, and a billboard does little to show you are reliable.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa1",
        prompt: "Bongani is excited about a subscription box of local snacks. Before testing anything, what should he write down first?",
        options: [
          "A list of suppliers and their prices",
          "A problem statement: who struggles, with what, how often, at what cost, and their current workaround",
          "A five-year revenue forecast",
          "A name and logo for the brand",
        ],
        correctIndex: 1,
        explanation: "Starting with the problem statement exposes what he actually knows versus what he is guessing. Suppliers, forecasts and branding all depend on a problem and customer that are still untested.",
      },
      {
        id: "fa2",
        prompt: "During an interview, a salon owner in Tembisa says she would \"definitely\" buy your booking tool. Which follow-up will produce the best evidence?",
        options: [
          "\"Great, so I can count you in?\"",
          "\"Would your friends buy it too?\"",
          "\"How do clients book with you now, and what happened the last time a booking went wrong?\"",
          "\"What price would you pay?\"",
        ],
        correctIndex: 2,
        explanation: "Asking about current behaviour and a specific recent problem produces facts: how bookings work now, how often they fail and what it costs her. The other questions invite polite agreement, speculation or unreliable price guesses.",
      },
      {
        id: "fa3",
        prompt: "Which of these is the strongest evidence of demand for a new catering service for small offices?",
        options: [
          "Two office managers each pay a 50% deposit for a Friday lunch next month",
          "A survey in which 80% of respondents say they like the menu",
          "300 people follow the business on social media",
          "A friend who works in an office says it is a great idea",
        ],
        correctIndex: 0,
        explanation: "Deposits from target customers are money committed in advance, high on the demand ladder. Survey answers, follows and friendly encouragement cost the giver nothing.",
      },
      {
        id: "fa4",
        prompt: "A founder plans to spend R150 000 on a delivery app for a bakery. Her riskiest assumption is that offices will order baked goods weekly. What is the best MVP?",
        options: [
          "Build the app, but with fewer features",
          "Hire a marketing agency to build awareness first",
          "Commission a national market research report",
          "Take weekly orders from a few offices by WhatsApp and deliver them herself for a month",
        ],
        correctIndex: 3,
        explanation: "A concierge MVP tests the riskiest assumption, weekly ordering, directly and cheaply. A smaller app still spends heavily before learning whether offices will order regularly.",
      },
      {
        id: "fa5",
        prompt: "Why should you set the success threshold for a test before you run it?",
        options: [
          "Because funders require it in writing",
          "To protect yourself from interpreting any result as success after the fact",
          "Because thresholds make tests cheaper",
          "So that the test can be shorter",
        ],
        correctIndex: 1,
        explanation: "Once you want an idea to work, you tend to find reasons why any result is good enough. Deciding in advance what counts as success is a simple guard against that confirmation bias.",
      },
      {
        id: "fa6",
        prompt: "A cleaning service charges R400 per visit. Direct costs per visit are R250. Monthly fixed costs are R18 000. How many visits a month are needed to break even?",
        options: [
          "45 visits",
          "72 visits",
          "120 visits",
          "180 visits",
        ],
        correctIndex: 2,
        explanation: "Contribution per visit = R400 - R250 = R150. Break-even = R18 000 ÷ R150 = 120 visits a month. Dividing by price gives 45, and dividing by direct cost gives 72, both common errors.",
      },
      {
        id: "fa7",
        prompt: "Which market-size statement is a bottom-up estimate?",
        options: [
          "South Africa's beauty industry is worth billions; we need 0.5%.",
          "The market is growing fast, according to industry reports.",
          "Everyone who has hair is a potential customer.",
          "There are 180 salons within our delivery area; 12% of those we approached in our pilot became monthly buyers, spending about R1 500 each.",
        ],
        correctIndex: 3,
        explanation: "The salon estimate builds from countable, reachable customers, a take-up rate from real evidence and actual spend. The others are top-down claims or general trends.",
      },
      {
        id: "fa8",
        prompt: "A founder's test shows strong interest, but customers in her area mostly pay cash and rarely use cards online. Her test asked for card payments only. What is the main risk?",
        options: [
          "She may underestimate real demand because the payment method blocked buyers.",
          "She may overestimate demand because card payments are too easy.",
          "There is no risk; payment method has no effect on results.",
          "Card payments make results legally invalid.",
        ],
        correctIndex: 0,
        explanation: "If the test only offers a payment method many customers do not use, it measures payment friction as much as demand. Offering cash, EFT or payment links that match customer habits gives a truer picture.",
      },
      {
        id: "fa9",
        prompt: "Siphiwe's pilot shows high demand for his car-detailing service, but every customer is paying a launch price that leaves almost no contribution after costs. What should he test next?",
        options: [
          "Whether he can win more customers at the launch price",
          "Whether customers keep buying at a price that covers direct costs and contributes to fixed costs",
          "Whether he can afford a bigger advertising budget",
          "Whether competitors charge less than he does",
        ],
        correctIndex: 1,
        explanation: "Demand at a price that does not cover costs does not prove a business. His next riskiest assumption is whether customers will pay a sustainable price. More customers at a loss-making price only makes him busier.",
      },
      {
        id: "fa10",
        prompt: "Three guesthouse owners sign non-binding letters of intent for a laundry service. What is the best next step?",
        options: [
          "Buy commercial equipment to meet the expected demand",
          "Ignore the letters, because they are not binding",
          "Offer a small paid pilot to test delivery, quality and price with at least one of them",
          "Ask them to sign a three-year contract immediately",
        ],
        correctIndex: 2,
        explanation: "LOIs are moderate evidence of intent. A paid pilot turns intent into commitment and tests whether the founder can deliver reliably and profitably, before any capital is spent.",
      },
      {
        id: "fa11",
        prompt: "Which of these is a channel pivot?",
        options: [
          "Moving from selling meal kits through an app to taking orders through WhatsApp and community pick-up points",
          "Moving from selling to students to selling to retirees",
          "Moving from a once-off price to a monthly subscription",
          "Moving from meal kits to ready-made meals",
        ],
        correctIndex: 0,
        explanation: "The offer stays the same, but the way customers find and buy it changes, which is a channel pivot. The other options change the customer segment, the revenue model or the solution.",
      },
      {
        id: "fa12",
        prompt: "After two test cycles, a founder's evidence is weak on every hypothesis, unit economics do not work at realistic prices, and no promising pivot has emerged. She has spent R6 000. What is the soundest decision?",
        options: [
          "Persevere, because giving up is a sign of weakness",
          "Spend more on advertising to see if results improve",
          "Borrow money to build the full product, since the tests may have been too small",
          "Stop this idea, keep what she has learnt, and apply it to the next opportunity",
        ],
        correctIndex: 3,
        explanation: "When evidence is weak across the board, the economics fail and no pivot looks promising, stopping is the sound choice. Learning this for R6 000 is a good outcome compared with discovering it after a large investment.",
      },
    ],
  },
};

export default course;
