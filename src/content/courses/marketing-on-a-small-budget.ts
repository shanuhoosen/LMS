import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS
 * 1. POPIA section 69(1): direct marketing by electronic communication (including automatic
 *    calling machines, fax, SMS and email) is prohibited unless the person has consented or is
 *    an existing customer (subject to s69(3)).
 *    Source: Information Regulator, Guidance Note on Direct Marketing (3 December 2024), quoting s69:
 *    https://inforegulator.org.za/wp-content/uploads/2020/07/GUIDANCE-NOTE-ON-DIRECT-MARKETING-IN-TERMS-OF-THE-PROTECTION-OF-PERSONAL-INFORMATION-ACT-4-OF-2013-POPIA.pdf
 *    (landing page: https://inforegulator.org.za/?p=7427). VERIFIED.
 * 2. POPIA s69(2): a person whose consent is required, and who has not previously withheld it,
 *    may be approached only once to ask for consent. Same source. VERIFIED.
 * 3. POPIA s69(3): existing-customer route: contact details obtained in the context of a sale,
 *    used for marketing your own similar products or services, with a reasonable opportunity to
 *    object at collection and on each communication. Same source (s69(3)(c) wording quoted;
 *    (a) and (b) as commonly summarised). VERIFIED (substance).
 * 4. POPIA s69(4): each direct marketing communication must identify the sender and give contact
 *    details for requesting that communications stop. Same source. VERIFIED.
 * 5. The Regulator's guidance note lists telephone calls among electronic direct marketing, and
 *    says written consent should use prescribed Form 4 or a substantially similar form.
 *    Same source (section 4.1.2 and 7.2.3). VERIFIED. Note: the guidance note is advisory and the
 *    telephone interpretation is contested by some commentators; the course says "the Regulator's
 *    guidance treats" rather than stating it as settled law.
 * 6. Treating WhatsApp marketing messages like SMS/email for consent purposes: presented as
 *    practical, cautious advice, not as a stated legal rule. NOT A LEGAL CLAIM.
 * 7. Platform features (WhatsApp Business catalogue, quick replies, labels, greeting/away messages;
 *    Google Business Profile reviews, photos, posts, hours) are described generally.
 *    UNVERIFIED in detail; deliberately kept general, learners told features change.
 * No advertising prices, platform fees or market statistics are stated as fact. All rand
 * figures are fictional case numbers.
 *
 * Running case: Fynbos Pet Grooming, a one-van mobile dog grooming business in Cape Town's
 * southern suburbs, owned by Ayanda Petersen, with one assistant, Lwazi.
 *
 * Key reconciled figures (all fictional):
 *   Average groom R450; direct costs R180 (products R40 + fuel R50 + assistant share R90);
 *     contribution R270 (60%).
 *   Regular customer: a groom every 8 weeks = about 6 a year; stays about 2 years = 12 grooms.
 *     Lifetime revenue 12 x R450 = R5 400; lifetime contribution 12 x R270 = R3 240.
 *   Capacity: 6 grooms a day x 22 days = 132 a month. Currently 80. Empty slots 52.
 *     Contribution forgone 52 x R270 = R14 040 a month.
 *     Regulars needed to fill 52 slots: each regular = 0.5 grooms a month, so 104 more regulars.
 *   Old monthly spend R4 500 (Facebook boosts R1 500 + influencer R1 000 + flyers R1 200 +
 *     directory listing R800), untracked.
 *   Tracking month (spend R4 500): boosts 25 enquiries -> 3 customers (CPL R60, CAC R500);
 *     flyers 4 -> 2 (CPL R300, CAC R600); influencer 6 -> 0; directory 2 -> 1 (CPL R400, CAC R800).
 *     Paid total: 37 enquiries, 6 customers, CAC R750. Free: Google Business Profile 14 -> 6;
 *     referrals 5 -> 5. Total new customers 17.
 *   New plan month (spend R5 750): search ads R3 000 -> 40 leads -> 12 customers (CPL R75, CAC R250);
 *     referral rewards 10 referred customers x R200 (R100 off for each side) = R2 000 (CAC R200);
 *     vet partnership cards and a thank-you groom R750 -> 6 customers (CAC R125);
 *     Google Business Profile (free) 9 customers. Total new customers 37 for R5 750,
 *     blended CAC R5 750 / 37 = R155.
 *   LTV:CAC for search ads = R3 240 / R250 = about 13:1; first groom (R270) already exceeds CAC.
 */

const course: CourseContent = {
  slug: "marketing-on-a-small-budget",
  description: `Most small business owners do not have a marketing problem; they have a focus problem. They spread a small budget and very little time across too many channels, boost a few posts, print some flyers, try an influencer, and then cannot tell which of it worked. Money disappears, and the conclusion is often "marketing doesn't work for a business like mine". It does, when it is done deliberately.

**Marketing on a Small Budget** gives you a practical system. You will define a specific customer and a clear message, choose one or two channels and do them well, and build word of mouth and referrals on purpose. You will learn the basics of the low-cost tools most South African small businesses rely on: WhatsApp Business, Google Business Profile, social media, simple content and search visibility, and local partnerships and events. You will learn how to run a small paid campaign as a test, and how to measure cost per lead, cost per customer and customer lifetime value so that you know what each rand is doing.

We follow Ayanda Petersen, owner of Fynbos Pet Grooming, a one-van mobile grooming business in Cape Town, as she moves from scattered, untracked spending to a focused plan that wins more than twice as many new customers for a modestly larger budget. We also cover the basics of getting consent before you market to people electronically under POPIA, and finish by building a simple monthly marketing routine you can keep up while running the business.`,
  outcomes: [
    "Write a positioning statement and a clear message for a specific, defined customer",
    "Choose one or two marketing channels that fit your customer, budget and skills, and explain why",
    "Design a simple referral approach that turns happy customers into a reliable source of new ones",
    "Use low-cost channels such as WhatsApp Business, Google Business Profile, social media, content and local partnerships effectively",
    "Plan and evaluate a small paid campaign as a test, with a fixed budget and a clear success measure",
    "Calculate cost per lead, cost per customer and customer lifetime value, and use them to decide where to spend",
    "Follow a simple monthly marketing routine and get proper consent before marketing to people electronically",
  ],
  audience: [
    "Owners of small and micro businesses who do their own marketing with a limited budget",
    "Side-hustlers growing into a full business who need a steady flow of customers",
    "New founders who have validated an idea and now need to win customers consistently",
    "Staff in small businesses who have been handed responsibility for marketing",
  ],
  modules: [
    // MODULE 1
    {
      id: "m1-positioning-and-message",
      title: "Positioning and a Clear Message",
      summary:
        "Cheap marketing starts with clarity. If you know exactly who you serve and why they should choose you, every rand works harder. This module covers choosing a defined customer, positioning against the alternatives and writing a message people understand in seconds.",
      lessons: [
        {
          id: "m1-who-exactly",
          title: "Who exactly are you for?",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The most expensive marketing mistake a small business can make is trying to appeal to everyone. A message for everyone is bland, so it persuades no one. A budget spread across everyone is too thin to be noticed. Big companies can afford to talk to everyone; you cannot.

**Positioning** is the decision about who you are for, what you offer them and why they should choose you over the alternatives. It is a choice, and every real choice means giving something up. Saying "we are for anxious and older dogs" means you will not appeal as strongly to someone who wants the cheapest possible wash for a young, calm dog. That is fine. You want to be the obvious first choice for some people, not a vague second choice for everyone.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Fynbos Pet Grooming",
              md: `**Ayanda Petersen** runs **Fynbos Pet Grooming**, a mobile dog grooming van serving Cape Town's southern suburbs. She and her assistant, **Lwazi**, can do **6 grooms a day**, 22 days a month: **132 grooms** of capacity. Last month they did **80**. That leaves **52 empty slots**, and with each groom contributing **R270** after direct costs (an average price of R450, less R180 for products, fuel and Lwazi's share), the empty slots cost her about **R14 040 a month** in lost contribution.

Ayanda spends about **R4 500 a month** on marketing: R1 500 on boosted social media posts, R1 000 on a local pet influencer, R1 200 on flyers and R800 on an online directory listing. She has no idea which of it works. Her message, everywhere, is: "Professional pet grooming. All breeds. Book now!"`,
            },
            {
              type: "framework",
              title: "Finding your best customers",
              intro: "Look at the customers you already have before imagining new ones.",
              steps: [
                { name: "List your best customers", description: "Who pays without fuss, comes back, refers others and is a pleasure to serve? Write down ten names." },
                { name: "Find what they share", description: "Location, life stage, type of need, the problem that made them first look for you, how they found you." },
                { name: "Ask them why", description: "Call or message three to five of them: why did you choose us? What nearly stopped you? What would you tell a friend about us? Write down their exact words." },
                { name: "Describe the segment", description: "Turn the pattern into a short description of a customer group you could find more of." },
              ],
            },
            {
              type: "text",
              md: `When Ayanda listed her ten best customers, a pattern appeared immediately. Seven of them had **older, nervous or reactive dogs**: dogs that had been stressed by busy grooming salons, had been sedated for grooming in the past or could not cope with car trips. All ten lived within a few kilometres of each other in the southern suburbs. Several were older owners themselves who found it hard to lift a large dog into a car.

When she asked why they chose her, the same words came up again and again: "calm", "one-on-one", "no cages", "no car trip", "she's so patient with him". Nobody mentioned "professional" or "all breeds", the words on all her marketing.`,
            },
            {
              type: "scenario",
              title: "Narrow or broad?",
              situation: `Ayanda shares her finding with a friend who runs a marketing agency. The friend says: "Don't narrow down to anxious dogs. You'll lose all the other customers. Keep it broad so that everyone feels welcome."`,
              question: "What is the best response?",
              options: [
                {
                  text: "Agree: a broad message keeps every possible customer in play.",
                  quality: "poor",
                  feedback: "A broad message is exactly what she has now, and it is not filling the van. When everyone is welcome but no one is specifically spoken to, nobody feels it is for them. Small budgets need sharp messages.",
                },
                {
                  text: "Lead with anxious and older dogs in her main message, while still accepting other dogs that fit the van and the schedule.",
                  quality: "best",
                  feedback: "Positioning shapes your message and focus; it does not mean turning people away. Leading with the segment where she is strongest makes her the obvious choice for those owners. Calm, one-on-one grooming will appeal to many other owners too.",
                },
                {
                  text: "Only accept anxious and older dogs from now on, and refuse everyone else.",
                  quality: "ok",
                  feedback: "Focus is good, but refusing work she can do well while 52 slots sit empty is unnecessary. Positioning is about who she speaks to first and builds the business around, not about refusing every other customer.",
                },
              ],
            },
            {
              type: "reflection",
              key: "msb-best-customers",
              prompt: "List your ten best current customers. What do they have in common? Message three of them this week and ask why they chose you and what they would tell a friend. Write down their exact words.",
            },
            {
              type: "takeaways",
              items: [
                "A message for everyone persuades no one, and a small budget spread across everyone is invisible.",
                "Positioning is a choice about who you are for, what you offer and why you are better for them.",
                "Start with your best existing customers: what they share tells you who to find more of.",
                "Use your customers' own words; they are usually better than your marketing copy.",
                "Focusing your message does not mean refusing other customers.",
              ],
            },
          ],
        },
        {
          id: "m1-clear-message",
          title: "Writing a message people get in five seconds",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `People decide in a few seconds whether something is for them. On a phone screen, a flyer or a van door, your message must answer three questions almost instantly: **What is it? Who is it for? Why should I care?** If someone has to work it out, they will scroll past.

A **positioning statement** is an internal tool that clarifies your thinking. Your customer never sees it in this form, but every piece of marketing grows from it.`,
            },
            {
              type: "framework",
              title: "A simple positioning statement",
              intro: "Fill in each part, then test it on a few customers.",
              steps: [
                { name: "For (customer)", description: "The specific group you serve, described so you can picture them." },
                { name: "Who (need or problem)", description: "The problem or job they care about, in their words." },
                { name: "We offer (what)", description: "What you provide, described simply." },
                { name: "Unlike (the alternative)", description: "What they would otherwise do: a competitor, a workaround or nothing." },
                { name: "Because (proof)", description: "Why they should believe you: evidence, a guarantee, credentials, reviews, how you work." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Fynbos Pet Grooming's positioning",
              md: `**For** dog owners in the southern suburbs **whose** older or anxious dogs find salons and car trips stressful, **we offer** calm, one-on-one grooming in a quiet van parked at your door, **unlike** busy salons with cages, noise and waiting, **because** every dog gets a single groomer, no cages and as long as it needs, and our reviews come mostly from owners of nervous dogs.

From this she wrote a short customer-facing message: **"Calm grooming at your door for anxious and older dogs. One dog, one groomer, no cages, no car trip."**`,
            },
            {
              type: "table",
              caption: "Weak and strong messages",
              headers: ["Weak", "Problem", "Stronger"],
              rows: [
                ["Professional pet grooming. All breeds.", "Could be anyone; says nothing about why", "Calm grooming at your door for anxious and older dogs."],
                ["Quality plumbing solutions for all your needs", "Vague, generic words", "Burst geyser? We are at your door in Bellville within two hours, or the call-out is free."],
                ["Affordable, delicious catering", "Every caterer says this", "Office lunches for 10 to 50 people in Durban CBD, delivered hot by 12:30, from R85 a head."],
                ["We help businesses grow", "Could mean anything", "Bookkeeping for Gqeberha restaurants: your books done by the 7th of every month."],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Test your message cheaply",
              md: `Show two or three versions of your message to five people in your target group and ask: "What do you think this business does, and who is it for?" If their answer does not match what you intended, rewrite it. You can also test versions in a small paid campaign later (Module 4) and keep the one that gets more enquiries.`,
            },
            {
              type: "scenario",
              title: "The clever slogan",
              situation: `Ayanda's nephew suggests a new slogan for the van: "Fynbos: where tails find their bliss." He thinks it is memorable and fun. Ayanda's draft is: "Calm grooming at your door for anxious and older dogs."`,
              question: "Which should go on the van?",
              options: [
                {
                  text: "The nephew's slogan: it is more creative and memorable.",
                  quality: "ok",
                  feedback: "It is charming, but a passer-by cannot tell from it what Fynbos does, who it is for or why it is different. Clever slogans can work for big brands with big budgets; small businesses usually get more from clarity.",
                },
                {
                  text: "Ayanda's draft: someone glancing at the van instantly knows what it is, who it is for and why it is different.",
                  quality: "best",
                  feedback: "A van is seen for a few seconds at a time. A clear message turns every parked visit into an advert for exactly the owners she wants. She could use the playful line elsewhere, such as on social media, where people have more time.",
                },
                {
                  text: "Neither: put the full list of services and prices on the van instead.",
                  quality: "poor",
                  feedback: "A list of services and prices is too much to read in a few seconds and buries the main reason to choose her. Lead with the message; detail can live on her Google Business Profile, WhatsApp catalogue or website.",
                },
              ],
            },
            {
              type: "reflection",
              key: "msb-positioning",
              prompt: "Write your positioning statement (for, who, we offer, unlike, because). Then write a one-line customer-facing message from it. Show it to five people in your target group and record what they think you do.",
            },
            {
              type: "takeaways",
              items: [
                "Your message must answer what it is, who it is for and why it matters, in a few seconds.",
                "A positioning statement clarifies your thinking; customers see the short message built from it.",
                "Replace generic words (quality, professional, affordable) with specific claims and proof.",
                "Clarity usually beats cleverness for a small business.",
                "Test messages by asking target customers what they think you do.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "Which message is most likely to work for a small electrician in Pretoria North?",
          options: [
            "Quality electrical solutions for all your needs",
            "Certificate of compliance for home sales in Pretoria North, done within 3 working days",
            "Your trusted partner in power",
            "Electrical, plumbing, building and painting: we do it all",
          ],
          correctIndex: 1,
          explanation: "The certificate of compliance message names a specific need, a specific customer (people selling homes) and a specific promise. The others are generic, vague or too broad to stand out.",
        },
        {
          id: "m1q2",
          prompt: "A bakery owner wants to find out who her ideal customers are. What is the best first step?",
          options: [
            "Buy a report on the national bakery market",
            "Copy the target customer of the largest bakery chain",
            "List her best existing customers and ask several of them why they buy from her",
            "Target everyone who eats bread",
          ],
          correctIndex: 2,
          explanation: "Her best customers already chose her. What they share, and their own words about why, reveal a segment she can find more of. Market reports and copying big competitors tell her little about her own strengths.",
        },
        {
          id: "m1q3",
          prompt: "Why does positioning matter more for a small business than for a large one?",
          options: [
            "A small budget spread across everyone is too thin to be noticed, so focus makes each rand work harder.",
            "Large businesses are not allowed to position themselves.",
            "Small businesses must legally choose one customer type.",
            "Positioning matters equally, so there is no difference.",
          ],
          correctIndex: 0,
          explanation: "Large companies can afford to reach everyone repeatedly. Small businesses cannot, so a sharp focus on a defined customer makes limited money and time far more effective.",
        },
        {
          id: "m1q4",
          prompt: "In a positioning statement, what does the \"unlike\" part describe?",
          options: [
            "Customers you will refuse to serve",
            "Your prices compared with the market average",
            "Features you do not offer",
            "What the customer would otherwise do: a competitor, a workaround or nothing",
          ],
          correctIndex: 3,
          explanation: "The \"unlike\" part names the alternative the customer would use if you did not exist. It sharpens why you are different and better for them.",
        },
      ],
    },

    // MODULE 2
    {
      id: "m2-channels-and-referrals",
      title: "Choosing Channels and Building Word of Mouth",
      summary:
        "With a clear message, the next decision is where to put it. This module shows you how to choose one or two channels and do them well, and how to turn word of mouth from luck into a system.",
      lessons: [
        {
          id: "m2-one-or-two-channels",
          title: "One or two channels, done well",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A **channel** is a way of reaching potential customers: a Google search, a WhatsApp group, a vet's waiting room, a market stall, a referral from a friend. There are dozens of channels, and every one of them has someone telling you it is essential.

On a small budget, doing many channels badly is worse than doing one or two well. Each channel has a learning curve. A social media account posted to twice and abandoned, a website nobody updates, a flyer drop with no follow-up: these cost time and money and teach you nothing. A single channel worked consistently for three months will usually teach you more and earn more.`,
            },
            {
              type: "framework",
              title: "Choosing your channels",
              intro: "Score each candidate channel on these four questions.",
              steps: [
                { name: "Where are your customers already looking?", description: "When your customer has the problem, what do they do? Search on Google? Ask in a community WhatsApp group? Ask their vet, pharmacist or hairdresser? Walk past your shop? Start where the need is already being expressed." },
                { name: "Does it fit how they decide?", description: "Urgent needs (a burst pipe, a sick pet) are found through search and maps. Trust-heavy decisions (a childminder, a groomer for a nervous dog) lean on referrals and reviews. Impulse buys suit social media and markets." },
                { name: "Can you afford to do it well?", description: "Consider both money and time. Video content can be free in rand but expensive in hours." },
                { name: "Can you measure it?", description: "If you cannot tell whether a channel brings customers, you cannot improve it or decide to stop it." },
              ],
            },
            {
              type: "text",
              md: `Ayanda's first step was simply to start **asking every new enquiry "How did you hear about us?"** and noting the answer in a spreadsheet for one month. She kept her spending the same so that she could compare.`,
            },
            {
              type: "table",
              caption: "Fynbos Pet Grooming: one month of tracking",
              headers: ["Source", "Spend", "Enquiries", "New customers"],
              rows: [
                ["Boosted social media posts", "R1 500", "25", "3"],
                ["Flyers", "R1 200", "4", "2"],
                ["Pet influencer post", "R1 000", "6", "0"],
                ["Online directory listing", "R800", "2", "1"],
                ["**Paid subtotal**", "**R4 500**", "**37**", "**6**"],
                ["Google Business Profile (free)", "R0", "14", "6"],
                ["Referrals from customers (no programme)", "R0", "5", "5"],
                ["**Total**", "**R4 500**", "**56**", "**17**"],
              ],
            },
            {
              type: "text",
              md: `The result surprised her. Her R4 500 of paid marketing produced 6 customers. Two free sources, her Google Business Profile and customer referrals, produced 11. The boosted posts generated plenty of enquiries, but most were from people far outside her area or asking about cats. The influencer's followers were spread across the country.

Her customers' behaviour explained it. When an owner of a nervous dog needs a groomer, they either **search** ("mobile dog groomer near me") or **ask someone they trust**. Ayanda decided to concentrate on two channels that matched that behaviour: **local search** (her Google Business Profile, plus a paid search test later) and **referrals** (from customers and vets). She stopped the influencer and directory spend immediately.`,
            },
            {
              type: "scenario",
              title: "The new platform",
              situation: `A month into her new plan, Ayanda reads that a new short-video platform is "the future of small business marketing". A friend says she must open an account immediately and post daily or she will be left behind.`,
              question: "What should she do?",
              options: [
                {
                  text: "Open the account and post daily alongside everything else, so that she does not miss out.",
                  quality: "poor",
                  feedback: "Adding a demanding channel on top of her current two, without evidence that her customers use it to find groomers, will spread her time thinly and risk doing all three badly. Fear of missing out is not a channel strategy.",
                },
                {
                  text: "Stick with her two channels for now, note the idea, and revisit it at her quarterly review once search and referrals are working well.",
                  quality: "best",
                  feedback: "Focus is a deliberate choice. Her current channels match how her customers find groomers and she can measure them. She can test a new channel later, with a small budget and clear measure, once the first two are running smoothly.",
                },
                {
                  text: "Reserve her business name on the platform so it is available later, but do not post yet.",
                  quality: "ok",
                  feedback: "Reserving a name takes a few minutes and is harmless. The important point is not to let it pull her focus from the channels that are working. As long as it stays a placeholder, this is reasonable.",
                },
              ],
            },
            {
              type: "reflection",
              key: "msb-channel-choice",
              prompt: "When your customers have the problem you solve, what do they actually do: search, ask someone, walk past, scroll? Based on that, which one or two channels will you focus on for the next three months, and which will you stop?",
            },
            {
              type: "takeaways",
              items: [
                "Doing one or two channels well beats doing many badly.",
                "Choose channels based on where customers already look and how they decide.",
                "Start tracking with one question: \"How did you hear about us?\"",
                "Free channels such as search listings and referrals often outperform paid ones for local businesses.",
                "Note new channel ideas, but test them later and deliberately, not out of fear of missing out.",
              ],
            },
          ],
        },
        {
          id: "m2-word-of-mouth",
          title: "Word of mouth and referrals, on purpose",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `For most small businesses, word of mouth is the best channel there is. Referred customers arrive already trusting you, usually decide faster, often haggle less and tend to stay longer. The problem is that most owners treat word of mouth as luck: something that happens or does not. It can be built deliberately.

Word of mouth rests on two things: **something worth talking about**, and **making it easy and natural to talk about it**. The first is about your service. The second is about systems.`,
            },
            {
              type: "framework",
              title: "The referral engine",
              steps: [
                { name: "Give them a story", description: "People share experiences, not services. A small, memorable touch gives customers something to tell. Ayanda started sending each owner a before-and-after photo and a short note about how their dog behaved: \"Max was nervous at first but settled after ten minutes.\" Owners forwarded these to friends constantly." },
                { name: "Ask at the right moment", description: "The best time to ask is when the customer is happiest: just after a good result, a thank-you message or a compliment. \"I'm so glad Max was calm. If you know anyone else with a nervous dog, I'd love to help them too.\"" },
                { name: "Make it easy", description: "Give them something to forward: a short WhatsApp message with your number and one line about what you do. Make it effortless to pass on." },
                { name: "Reward and thank", description: "A simple reward for both sides works well, such as R100 off the next groom for the referrer and R100 off the first groom for the new customer. Always thank the referrer personally, whether or not you offer a reward." },
                { name: "Track it", description: "Record who referred whom. It shows you which customers are your champions and whether the programme is working." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Referral rewards are a marketing cost",
              md: `A reward of R100 for each side costs R200 per referred customer in reduced revenue. Treat it exactly like advertising spend: it is the cost of acquiring that customer. For Ayanda, R200 to win a customer worth R3 240 in contribution over their lifetime (see Module 4) is excellent value, and far better than the R750 per customer her old paid mix was costing.`,
            },
            {
              type: "text",
              md: `Ayanda also identified a second referral source: **vets**. Owners of anxious dogs often ask their vet for advice about grooming. She visited two vet practices near her base, explained her calm, one-on-one approach, groomed a vet nurse's anxious dog free so that the practice could see the result, and left a small stack of printed cards. Her total cost, including the cards and the value of the thank-you groom, was **R750**. In the following month, the two practices referred **6** new customers.

Partners like these, who serve your customers before or after you, are some of the most powerful and cheapest channels a small business can build. Lesson 3 of Module 3 covers them in more detail.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Never pay for fake reviews or referrals",
              md: `Buying reviews, posting fake ones or rewarding customers only for positive reviews damages trust and can breach platform rules and consumer protection principles. Ask every customer for an honest review, and respond professionally to negative ones. A few honest, detailed reviews are worth more than dozens of suspicious five-star ratings.`,
            },
            {
              type: "scenario",
              title: "The referral that went wrong",
              situation: `A loyal customer refers her neighbour. The neighbour books, but Ayanda is running late and arrives 90 minutes after the agreed time without messaging ahead. The neighbour cancels angrily. The next day the loyal customer messages Ayanda: "I felt quite embarrassed."`,
              question: "What is the best response?",
              options: [
                {
                  text: "Apologise to both, explain without making excuses, offer the neighbour a discounted groom at a time that suits her, and thank the loyal customer for trusting you with a referral.",
                  quality: "best",
                  feedback: "A referral puts the referrer's reputation on the line. Repairing it quickly, personally and generously protects both relationships and shows the referrer it is still safe to recommend you. Then fix the cause: message customers whenever you are running late.",
                },
                {
                  text: "Ignore it: the neighbour was never really a customer.",
                  quality: "poor",
                  feedback: "This risks losing the loyal customer as well, and she will almost certainly stop referring. In a close local market, word of a poor experience spreads as fast as word of a good one.",
                },
                {
                  text: "Apologise to the loyal customer only and give her a free groom.",
                  quality: "ok",
                  feedback: "Looking after the loyal customer is important, but the neighbour, who had the bad experience, is left with a negative story to tell. Repairing both relationships is better.",
                },
              ],
            },
            {
              type: "reflection",
              key: "msb-referral-engine",
              prompt: "What could you give customers to talk about? When is your customer happiest, and how will you ask for a referral at that moment? What reward, if any, will you offer, and what will it cost per new customer?",
            },
            {
              type: "takeaways",
              items: [
                "Referred customers trust you sooner, decide faster and often stay longer.",
                "Give customers a story worth sharing and ask for referrals when they are happiest.",
                "Make referring effortless with a ready-to-forward message.",
                "Treat referral rewards as a customer acquisition cost and measure them like advertising.",
                "Partners who serve your customers before or after you can be powerful referral sources.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "A locksmith's customers usually need help urgently, often late at night. Which channel should he prioritise?",
          options: [
            "A monthly printed newsletter",
            "A brand-awareness video series on social media",
            "Sponsoring a local sports team",
            "Local search and maps listings, with clear reviews and a phone number that is answered",
          ],
          correctIndex: 3,
          explanation: "Urgent needs are met through search and maps: people in trouble look for someone nearby who is available now. Newsletters, awareness videos and sponsorships build familiarity slowly and do not match how urgent buyers decide.",
        },
        {
          id: "m2q2",
          prompt: "A business offers R150 off for both the referrer and the new customer. What is the acquisition cost of each referred customer?",
          options: [
            "R0, because no money is spent on advertising",
            "R150",
            "R300",
            "It cannot be calculated",
          ],
          correctIndex: 2,
          explanation: "Both discounts reduce revenue, so each referred customer costs R150 + R150 = R300 to acquire. Referral rewards are a marketing cost and should be measured like any other.",
        },
        {
          id: "m2q3",
          prompt: "A salon owner is active on five social platforms, runs a website, sends flyers and attends markets, but cannot say which brings customers. What is the best first step?",
          options: [
            "Ask every new customer how they heard about the salon and record it for a month",
            "Add two more platforms to increase reach",
            "Stop all marketing immediately",
            "Hire an agency to manage all channels",
          ],
          correctIndex: 0,
          explanation: "Before cutting or adding anything, she needs to know which channels work. Asking every new customer and recording the answer is free, quick and gives her the evidence to focus.",
        },
        {
          id: "m2q4",
          prompt: "When is usually the best moment to ask a customer for a referral?",
          options: [
            "When sending an overdue invoice reminder",
            "Just after they have expressed happiness with a good result",
            "Before you have delivered the service",
            "Once a year in a general newsletter",
          ],
          correctIndex: 1,
          explanation: "Customers are most willing to recommend you when they have just experienced a good result and said so. Asking then feels natural and gets the best response.",
        },
      ],
    },

    // MODULE 3
    {
      id: "m3-low-cost-channels",
      title: "Low-cost Channels That Work",
      summary:
        "Most South African small businesses can win customers with tools that cost little or nothing in rand but need time and consistency. This module covers WhatsApp Business and Google Business Profile, social media, content and search basics, and local partnerships and events.",
      lessons: [
        {
          id: "m3-whatsapp-and-google",
          title: "WhatsApp Business and Google Business Profile",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `For many South African small businesses, two free tools do more work than any paid advert: **WhatsApp Business**, because it is where customers already talk, and **Google Business Profile**, because it is what people see when they search for a local business or look at a map.

Both platforms change their features regularly, so this lesson focuses on principles that last. Check each platform's own help pages for current features and settings.`,
            },
            {
              type: "framework",
              title: "Using WhatsApp Business well",
              steps: [
                { name: "Set up a complete business profile", description: "Business name, a short description using your message, area served, hours, and a link to your website or profile if you have one. Use a clear logo or photo." },
                { name: "Make it easy to buy", description: "Use catalogue or product features, if available, to show your main services and prices, so customers do not have to ask the same questions." },
                { name: "Respond quickly and consistently", description: "Speed matters, especially for urgent needs. Use saved quick replies for common questions (prices, area, availability) and an automatic greeting or away message so that nobody is left wondering." },
                { name: "Organise conversations", description: "Use labels or a simple system to mark new enquiries, booked customers, follow-ups and payment due, so that no lead is forgotten." },
                { name: "Respect people's inboxes", description: "Only send marketing messages to people who have agreed to receive them, keep them occasional and useful, and always make it easy to opt out. Module 5 covers consent." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Speed of reply is marketing",
              md: `Ayanda noticed that enquiries she answered within ten minutes booked far more often than those she answered the next day. Many people message two or three providers and book whoever replies first with a clear answer. She now sets aside a few minutes between grooms to clear new messages, and Lwazi handles WhatsApp while she works on a dog.`,
            },
            {
              type: "framework",
              title: "Getting the most from Google Business Profile",
              steps: [
                { name: "Claim and complete it", description: "Correct name, category, service area, phone number, hours and a description using your positioning. Incomplete profiles look less trustworthy and tend to appear less prominently." },
                { name: "Add real photos regularly", description: "Your work, your premises or vehicle, your team. Real photos build trust far more than stock images." },
                { name: "Ask every happy customer for a review", description: "Send a direct link to leave a review just after a good experience. Reviews that mention specifics (\"my nervous rescue dog was calm\") help others with the same need find and trust you." },
                { name: "Reply to every review", description: "Thank people for positive reviews. Respond calmly and helpfully to negative ones; future customers read your replies to judge how you handle problems." },
                { name: "Keep it current", description: "Update hours for public holidays, add new services and post occasional updates or offers." },
              ],
            },
            {
              type: "text",
              md: `Ayanda's profile was half-finished when she started: the wrong category, no photos and only four reviews. She spent one evening completing it, chose the most accurate grooming category, rewrote the description around anxious and older dogs, and added 20 before-and-after photos. Then she began sending a review link with every after-groom photo. Over the next two months her reviews grew from 4 to 31, many mentioning nervous dogs, and her profile enquiries rose. In her new-plan month, the profile brought in **9** new customers, up from 6, at no cost in rand.`,
            },
            {
              type: "scenario",
              title: "The one-star review",
              situation: `A customer leaves Ayanda a one-star review: "Way too expensive for a dog wash. Rip-off." Ayanda had quoted R450 upfront for a large dog, the customer agreed, and the groom went well. Ayanda is upset and wants to reply: "You agreed to the price. If you want cheap, go elsewhere."`,
              question: "What is the best way to respond?",
              options: [
                {
                  text: "Reply as drafted: the customer was unfair and others should know.",
                  quality: "poor",
                  feedback: "Future customers judge the business by how it handles criticism. A defensive, sarcastic reply makes the business look difficult, even if the complaint was unfair.",
                },
                {
                  text: "Ignore it: one bad review among many good ones does not matter.",
                  quality: "ok",
                  feedback: "One review will not sink her, but an unanswered complaint is a missed chance to show professionalism. A short, calm reply turns a negative into evidence of good service.",
                },
                {
                  text: "Reply calmly and briefly: thank them, explain that prices are quoted upfront and reflect one-on-one grooming at home, and invite them to message her directly.",
                  quality: "best",
                  feedback: "A calm, factual reply reassures future customers, restates the value of her service and shows she handles problems maturely. It also reinforces her positioning for anyone reading.",
                },
                {
                  text: "Ask friends to post several five-star reviews to bury the bad one.",
                  quality: "poor",
                  feedback: "Fake or solicited friend reviews are dishonest, can breach platform rules and, if noticed, destroy trust. Earn more honest reviews from real customers instead.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "WhatsApp Business and Google Business Profile are free and often outperform paid advertising locally.",
                "Complete your profiles fully, using your positioning and real photos.",
                "Fast, clear replies on WhatsApp win bookings; quick replies and labels help.",
                "Ask every happy customer for a review, and reply to every review calmly.",
                "Platform features change; focus on lasting principles and check current help pages.",
              ],
            },
          ],
        },
        {
          id: "m3-social-content-search",
          title: "Social media, content and search basics",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Social media is free to join and expensive in time. It works best for businesses whose product is visual, whose customers enjoy following them, or whose service is built on trust that can be shown. It works poorly as a place to shout "Book now!" into the void.

The rule that matters most is **useful or interesting first, selling second**. People follow accounts that help them, entertain them or show them something real. If most of your posts are adverts, most people will scroll past.`,
            },
            {
              type: "framework",
              title: "A simple content mix",
              intro: "For every handful of posts, aim for a mix along these lines.",
              steps: [
                { name: "Help", description: "Practical tips your customer values. For Ayanda: how to brush a nervous dog between grooms, signs of matted fur, how to prepare an older dog for grooming." },
                { name: "Show", description: "Real work and real people: before-and-after photos, short clips of a calm groom, Lwazi with a happy dog. This builds trust and shows your positioning in action." },
                { name: "Prove", description: "Reviews, customer stories and thank-you messages (with permission)." },
                { name: "Ask", description: "Occasional direct offers and a clear way to book: \"Two slots left in Plumstead on Thursday. Message us on WhatsApp.\"" },
              ],
            },
            {
              type: "text",
              md: `**Search and content basics.** When people search online for what you do, you want to be found. For most local businesses, being found starts with the Google Business Profile covered in the previous lesson. Beyond that, a simple website or page helps when it:

- states clearly what you do, for whom and where, using the words customers actually search for ("mobile dog grooming Southern Suburbs Cape Town", not just "Fynbos");
- has a separate short section or page for each main service and area;
- loads quickly on a phone and does not use heavy video or large images, which also respects customers' data;
- shows your phone number and WhatsApp link prominently;
- answers common questions honestly (prices, areas, what to expect).

Useful content, such as a short guide to grooming anxious dogs, can attract searches over months or years. It is a slow channel, but the work compounds. Do not expect quick results, and do not let it crowd out the channels that bring customers now.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Batch your content",
              md: `Creating content daily is exhausting while running a business. Instead, set aside one or two hours a week. Take photos as you work (with owners' permission), then write and schedule several posts in one sitting. Reuse your best material: a helpful tip can become a post, a WhatsApp status update, a website question and an answer for a customer.`,
            },
            {
              type: "scenario",
              title: "The follower count",
              situation: `Ayanda's niece offers to grow Fynbos's social media following from 600 to 5 000 in a month by running giveaway competitions open to anyone in South Africa ("Like, share and tag three friends to win a pet hamper").`,
              question: "Should Ayanda run the giveaways?",
              options: [
                {
                  text: "Yes: more followers means more customers.",
                  quality: "poor",
                  feedback: "Followers from across the country who joined for a free hamper are mostly not in her service area and have no anxious dog in need of mobile grooming. A larger audience that cannot buy is a vanity number.",
                },
                {
                  text: "Only if entry is limited to her service area and the prize fits her positioning, such as a free calm groom, and she measures enquiries, not followers.",
                  quality: "best",
                  feedback: "A local, relevant giveaway can attract the right people and generate referrals. The key is to target her real customers and judge success by enquiries and bookings, not by follower count.",
                },
                {
                  text: "No: giveaways never work for any small business.",
                  quality: "ok",
                  feedback: "Untargeted giveaways often fail, but well-designed local ones can work. Rejecting the whole idea misses a possible low-cost tactic. The design and measurement matter.",
                },
              ],
            },
            {
              type: "reflection",
              key: "msb-content-plan",
              prompt: "List three helpful tips, three pieces of real work you could show, and one customer story you could share (with permission). When each week will you spend an hour creating and scheduling content?",
            },
            {
              type: "takeaways",
              items: [
                "Social media is free to join but costly in time; it works best when it is useful or interesting first.",
                "Use a mix: help, show, prove and occasionally ask.",
                "For search, describe what you do, for whom and where, in the words customers use.",
                "Keep web pages light and fast on phones, with contact and WhatsApp links obvious.",
                "Judge social media by enquiries and bookings, not followers.",
              ],
            },
          ],
        },
        {
          id: "m3-partnerships-events",
          title: "Local partnerships and events",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Some of the best customers a small business can win come through other businesses and organisations that already serve them. A **partnership** works when you serve the same customer, you do not compete and each side gets something valuable: a better service for their customers, referrals in return, or simply a good relationship.

Look for businesses your customer uses **just before or just after** they need you. For a dog groomer: vets, pet shops, dog trainers, dog walkers, kennels. For a wedding photographer: venues, florists, caterers. For a bookkeeper: business bankers, attorneys, local business chambers. For a tutor: schools, after-care centres, libraries.`,
            },
            {
              type: "framework",
              title: "Building a local partnership",
              steps: [
                { name: "Pick two or three targets", description: "Choose partners whose customers match yours closely and whose reputation you respect." },
                { name: "Lead with value for them", description: "Explain how you make their customers' lives better, and how that reflects well on them. Offer to let them experience your work." },
                { name: "Make referring easy", description: "Printed cards, a short WhatsApp message they can forward, or a simple referral code." },
                { name: "Return the favour", description: "Refer customers back, recommend them publicly and thank them. Partnerships that only flow one way fade." },
                { name: "Track and nurture", description: "Record referrals from each partner, share results with them and keep in touch regularly, not only when you want something." },
              ],
            },
            {
              type: "text",
              md: `**Events** can work well when they put you in front of many of your target customers at once: a stall at a community market, a talk at a local club, a pop-up at a partner's premises. Ayanda ran a free "nail trim and meet" morning at one of her partner vet practices on a Saturday. Owners of nervous dogs could meet her, see the van and get a quick nail trim. It cost her a morning and some fuel. Eleven owners collected her details, and four booked full grooms within a month.

To make events pay off, prepare: know who will be there, have a simple offer and a way to capture contact details (with consent), and follow up within a few days.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Partnerships beyond pets",
              md: `- A home-based bakery in Soweto supplies a nearby coffee shop that lacks baking facilities, gaining daily orders and a showcase for birthday cakes.
- A plumber in Polokwane partners with two estate agents, who need compliance certificates and urgent repairs before property transfers.
- A mobile hairdresser in Durban sets up a monthly pop-up at a retirement village, with the management's blessing.
- A bookkeeper in Bloemfontein runs a free tax-season workshop at a local business chamber and gains several new monthly clients.`,
            },
            {
              type: "scenario",
              title: "The pet shop offer",
              situation: `A pet shop owner in Ayanda's area offers to recommend Fynbos to her customers if Ayanda pays her 20% of every groom from referred customers, for as long as they remain customers.`,
              question: "What should Ayanda do?",
              options: [
                {
                  text: "Accept immediately: any referral source is good.",
                  quality: "ok",
                  feedback: "The partnership may be valuable, but 20% of every future groom is R90 on a R450 groom, cutting her R270 contribution to R180 for the lifetime of each referred customer. She should do the maths before agreeing.",
                },
                {
                  text: "Work out the cost per referred customer, then propose a fixed fee for each new customer's first groom, or a reciprocal arrangement, and track results.",
                  quality: "best",
                  feedback: "Over a 12-groom lifetime, 20% would cost about R1 080 per referred customer, far more than her other channels. A one-off fee (for example R100 per new customer) or mutual referrals keeps the cost predictable and in line with her other acquisition costs.",
                },
                {
                  text: "Refuse: partnerships should never involve money.",
                  quality: "poor",
                  feedback: "Paid referral arrangements can be perfectly sensible if the cost is reasonable and transparent. Refusing outright closes off a potentially strong local channel. Negotiate terms that work for both sides.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Partner with businesses that serve your customer just before or just after you, and do not compete.",
                "Lead with value for the partner, make referring easy and return the favour.",
                "Events work when they gather your target customers and you capture details and follow up.",
                "Work out the lifetime cost of any commission before agreeing to it.",
                "Track referrals by partner and nurture the relationship over time.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "A tutor in Pietermaritzburg wants to build local partnerships. Which partner fits best?",
          options: [
            "A national car dealership",
            "An after-care centre near two primary schools",
            "A competing tutoring company in the same suburb",
            "A wholesale food supplier",
          ],
          correctIndex: 1,
          explanation: "The after-care centre serves the same customers (parents of school children), does not compete and could benefit from offering families extra support. The others either serve different customers or compete directly.",
        },
        {
          id: "m3q2",
          prompt: "A restaurant gets an unfair negative review. What response will best protect its reputation?",
          options: [
            "A detailed public argument proving the reviewer wrong",
            "No response, ever",
            "Asking staff to post positive reviews",
            "A short, calm reply that thanks the reviewer, states the facts politely and invites them to make direct contact",
          ],
          correctIndex: 3,
          explanation: "Future customers read replies to see how a business handles problems. A calm, factual and courteous reply shows professionalism. Arguing looks defensive, silence misses an opportunity and fake reviews are dishonest.",
        },
        {
          id: "m3q3",
          prompt: "Which website change is most likely to help a local electrician be found and contacted by phone users?",
          options: [
            "Clear pages naming the services and suburbs served, a fast-loading layout and an obvious call or WhatsApp button",
            "A large autoplay video on the home page",
            "A clever brand slogan with no mention of services or area",
            "A long company history page",
          ],
          correctIndex: 0,
          explanation: "People search using services and places, and on phones they want quick loading and an easy way to make contact. Heavy video slows the page and costs visitors data, and slogans or history pages do not help people find or contact the business.",
        },
        {
          id: "m3q4",
          prompt: "A partner asks for 15% of every sale from referred customers, for life. A referred customer typically spends R6 000 over their lifetime. What is the lifetime referral cost per customer?",
          options: [
            "R150",
            "R600",
            "R900",
            "R6 000",
          ],
          correctIndex: 2,
          explanation: "15% of R6 000 = R900 per referred customer. Comparing this with the cost per customer from other channels shows whether the arrangement is good value.",
        },
      ],
    },

    // MODULE 4
    {
      id: "m4-paid-and-measurement",
      title: "Small Paid Campaigns and Measuring What Works",
      summary:
        "Paid advertising can grow a small business quickly or burn its cash. This module shows you how to run a paid campaign as a small, controlled test, and how to measure cost per lead, cost per customer and customer lifetime value so that you know where every rand should go.",
      lessons: [
        {
          id: "m4-small-paid-tests",
          title: "Running a small paid campaign as a test",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Search adverts, social media adverts and boosted posts let a small business reach exactly the people it wants, in a specific area, for a budget it controls. They can also eat money silently if you "boost and hope". The difference is treating every paid campaign as a **test**: a fixed budget, a fixed period, a specific audience, one clear message and a measure of success decided in advance.`,
            },
            {
              type: "framework",
              title: "The paid test plan",
              steps: [
                { name: "Goal", description: "What action do you want? An enquiry on WhatsApp, a call, a booking, a purchase. Not \"awareness\"." },
                { name: "Audience", description: "Who, and where? Use location, and where possible, the search terms or interests that match your positioning." },
                { name: "Message and offer", description: "Your clear message, a reason to act now, and an easy next step." },
                { name: "Budget and period", description: "An amount you can afford to lose entirely, over a period long enough to learn from, often three to four weeks." },
                { name: "Success measure", description: "The cost per customer you can afford, decided before you start (see the next lesson for how to work it out)." },
                { name: "Tracking", description: "How you will know which customers came from the campaign: a specific WhatsApp greeting, a code, a dedicated page or simply asking." },
              ],
            },
            {
              type: "text",
              md: `Ayanda's earlier boosted posts had failed partly because they reached people who were scrolling for entertainment, not looking for a groomer, and partly because they reached people far outside her area. For her test, she chose **search adverts**, which show when people actively search for terms like "mobile dog grooming" in her service area.

Her plan: a budget of **R3 000** over **four weeks**, targeted at her southern suburbs service area, with adverts using her message ("Calm grooming at your door for anxious and older dogs") and a button that opened WhatsApp with a pre-written message: "Hi, I found you on Google." Her success measure: a cost per new customer of **no more than R400**, which she would still recover on the first groom plus part of the second.`,
            },
            {
              type: "table",
              caption: "Fynbos Pet Grooming: four-week search advert test",
              headers: ["Measure", "Result"],
              rows: [
                ["Budget spent", "R3 000"],
                ["WhatsApp enquiries (leads)", "40"],
                ["Booked and completed a first groom (new customers)", "12"],
                ["Lead-to-customer conversion", "30% (12 ÷ 40)"],
                ["Cost per lead", "R75 (R3 000 ÷ 40)"],
                ["Cost per new customer", "R250 (R3 000 ÷ 12)"],
                ["Success threshold", "R400 per new customer: passed"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Start small, then scale what works",
              md: `Never start with your full budget. Run a small test, measure, improve the message or targeting, and only then increase spend on what works. Also remember that results can weaken as you spend more, because the most interested people respond first. Increase in steps and keep measuring.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Know the platform before you spend",
              md: `Advertising platforms change their tools, settings and pricing often. Before you spend, read the platform's current help pages, set a daily or total budget cap, check the location targeting carefully and watch the first few days closely. Some platforms default to broad settings that can spend your budget on audiences you did not intend.`,
            },
            {
              type: "scenario",
              title: "Week one panic",
              situation: `After the first week of her test, Ayanda has spent R750 and received 6 enquiries but only 1 booking. She is worried and wants to stop the campaign immediately.`,
              question: "What should she do?",
              options: [
                {
                  text: "Stop now: one booking for R750 is far above her R400 threshold.",
                  quality: "ok",
                  feedback: "Stopping protects her budget, but one week and six enquiries is a very small sample. Some enquiries may still book; grooms are often planned a week or two ahead. She risks killing a good channel on too little data.",
                },
                {
                  text: "Check the basics (search terms, location and how quickly she replied), make any obvious fixes and continue to the end of the planned test before judging.",
                  quality: "best",
                  feedback: "A planned test should run long enough to produce meaningful results, unless something is clearly broken. Checking for obvious problems, such as irrelevant search terms or slow replies, improves the test without abandoning it.",
                },
                {
                  text: "Double the budget to get more data faster.",
                  quality: "poor",
                  feedback: "Increasing spend before she knows whether the campaign works risks wasting more money. Scale only after a test shows good results.",
                },
              ],
            },
            {
              type: "reflection",
              key: "msb-paid-test",
              prompt: "Design a small paid test for your business: goal, audience, message and offer, budget you can afford to lose, period, success measure and how you will track results.",
            },
            {
              type: "takeaways",
              items: [
                "Treat every paid campaign as a test with a fixed budget, period and success measure.",
                "Aim for a specific action, such as an enquiry or booking, not general \"awareness\".",
                "Search adverts reach people actively looking; social adverts reach people by interest and location.",
                "Run tests long enough to learn, but check and fix obvious problems early.",
                "Start small, then scale what works in steps, measuring as you go.",
              ],
            },
          ],
        },
        {
          id: "m4-cpl-cac-ltv",
          title: "Cost per lead, cost per customer and lifetime value",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Three numbers tell you most of what you need to know about your marketing:

- **Cost per lead (CPL):** marketing spend ÷ number of leads (enquiries). It tells you how cheaply a channel produces interest.
- **Cost per customer**, often called **customer acquisition cost (CAC):** marketing spend ÷ number of new paying customers. It tells you what it actually costs to win a customer.
- **Customer lifetime value (LTV):** how much a typical customer is worth to you over the whole relationship. For decisions, use **contribution** (revenue minus direct costs), not just revenue.

CPL alone can mislead. A channel with cheap leads that never buy is worse than one with expensive leads that usually do. Ayanda's boosted posts had the cheapest leads (R60 each) but cost R500 per customer, while her search adverts cost R75 per lead but only R250 per customer.`,
            },
            {
              type: "table",
              caption: "Fynbos Pet Grooming: comparing channels (tracking month and new-plan month)",
              headers: ["Channel", "Spend", "Leads", "Customers", "Cost per lead", "Cost per customer"],
              rows: [
                ["Boosted posts (old)", "R1 500", "25", "3", "R60", "R500"],
                ["Flyers (old)", "R1 200", "4", "2", "R300", "R600"],
                ["Influencer (old)", "R1 000", "6", "0", "R167", "No customers"],
                ["Directory (old)", "R800", "2", "1", "R400", "R800"],
                ["Search adverts (new)", "R3 000", "40", "12", "R75", "R250"],
                ["Referral rewards (new)", "R2 000", "10", "10", "R200", "R200"],
                ["Vet partnerships (new)", "R750", "6", "6", "R125", "R125"],
              ],
            },
            {
              type: "text",
              md: `**Working out lifetime value.** Ayanda's regular customers book a groom about every eight weeks, roughly **6 times a year**, and typically stay for about **two years**: around **12 grooms**. At R270 contribution per groom:

**LTV (contribution) = 12 grooms × R270 = R3 240.**

In revenue terms that is 12 × R450 = R5 400, but contribution is the number that matters, because it is what is left to pay for marketing, fixed costs and profit.

**Comparing LTV with CAC.** A common rule of thumb is that lifetime contribution should be at least about **three times** the cost of acquiring the customer, to leave room for fixed costs, profit and customers who leave early. For the search adverts, R3 240 ÷ R250 is about **13 to 1**. Even better, the very first groom's R270 contribution already exceeds the R250 acquisition cost, so the campaign pays for itself on day one. Her old paid mix, at R750 per customer, took nearly three grooms to pay back.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Payback period matters as much as the ratio",
              md: `A great LTV-to-CAC ratio does not help if it takes two years to earn back what you spent and you run out of cash first. Small businesses should also check the **payback period**: how long it takes for a new customer's contribution to cover what it cost to acquire them. The shorter, the safer. For more on cash timing, see **Cash Flow Survival**.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Ayanda's new plan in total",
              md: `In her new-plan month, Ayanda spent **R5 750**: R3 000 on search adverts, R2 000 in referral rewards and R750 on the vet partnerships. Together with **9** customers from her free Google Business Profile, she won **37 new customers**, compared with 17 in her tracking month. Her blended cost per customer fell from R4 500 ÷ 17 = **R265** (or R750 counting only paid channels) to R5 750 ÷ 37 = **R155**.

Each regular adds about half a groom a month (one every eight weeks), so filling her **52** empty slots needs about **104** more regular customers. At this pace, and allowing for some new customers who do not return, she can expect to fill the van within about four months, and then must decide whether to add a second van.`,
            },
            {
              type: "scenario",
              title: "Which channel to grow?",
              situation: `Ayanda has R2 000 extra to spend next month. Her options: (A) more search adverts, currently R250 per customer; (B) bring back boosted posts, which produced many cheap leads at R60 each; (C) a radio spot on a community station that a salesperson promises "reaches 100 000 listeners", for exactly R2 000.`,
              question: "Where should the R2 000 go?",
              options: [
                {
                  text: "Boosted posts: they have the cheapest cost per lead.",
                  quality: "poor",
                  feedback: "Cheap leads are not the goal; customers are. Boosted posts cost R500 per customer, twice the cost of search adverts. CPL alone is misleading.",
                },
                {
                  text: "The radio spot: it reaches far more people than any other option.",
                  quality: "ok",
                  feedback: "Reach is not the same as customers. Most listeners will not have an anxious dog in her area, and results are hard to track. If she wanted to try it, it should be a small, tracked test, not her entire extra budget.",
                },
                {
                  text: "Search adverts, increased in steps, watching whether the cost per customer stays well below her R400 threshold.",
                  quality: "best",
                  feedback: "Search adverts have proven results at R250 per customer, well within her threshold and recovered on the first groom. Scaling in steps lets her check that results hold as spend grows.",
                },
              ],
            },
            {
              type: "reflection",
              key: "msb-ltv-cac",
              prompt: "Estimate your customer lifetime value in contribution: purchases per year × years as a customer × contribution per purchase. What is the most you could afford to pay to win a customer? Which of your channels is above or below that number?",
            },
            {
              type: "takeaways",
              items: [
                "Cost per lead = spend ÷ leads; cost per customer (CAC) = spend ÷ new customers.",
                "Judge channels by cost per customer, not cost per lead.",
                "Lifetime value should use contribution: purchases × years × contribution per purchase.",
                "A common rule of thumb is lifetime contribution of at least about three times CAC.",
                "Check payback period too: how quickly a new customer's contribution repays their acquisition cost.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "A campaign costs R4 000 and generates 50 leads, of which 8 become customers. What is the cost per customer?",
          options: [
            "R80",
            "R400",
            "R500",
            "R800",
          ],
          correctIndex: 2,
          explanation: "Cost per customer = R4 000 ÷ 8 = R500. R80 is the cost per lead (R4 000 ÷ 50), a common confusion.",
        },
        {
          id: "m4q2",
          prompt: "A gym member pays R400 a month, the gym's direct cost per member is R100 a month, and members stay 18 months on average. What is lifetime value in contribution?",
          options: [
            "R5 400",
            "R7 200",
            "R1 800",
            "R300",
          ],
          correctIndex: 0,
          explanation: "Contribution per month = R400 - R100 = R300. Over 18 months: R300 × 18 = R5 400. R7 200 is lifetime revenue, which overstates what is available to pay for marketing and fixed costs.",
        },
        {
          id: "m4q3",
          prompt: "Channel A costs R40 per lead and R800 per customer. Channel B costs R120 per lead and R300 per customer. Which is more efficient at winning customers?",
          options: [
            "Channel A, because its leads are cheaper",
            "Channel B, because each customer costs less to win",
            "They are equal",
            "It cannot be judged without the number of followers",
          ],
          correctIndex: 1,
          explanation: "The goal is paying customers. Channel B wins each customer for R300 versus R800. Cheap leads that rarely convert make Channel A more expensive per customer.",
        },
        {
          id: "m4q4",
          prompt: "Which is the best success measure to set before a small paid campaign?",
          options: [
            "As many impressions as possible",
            "Gaining at least 1 000 new followers",
            "Getting the advert approved by the platform",
            "A maximum acceptable cost per new customer, based on contribution and lifetime value",
          ],
          correctIndex: 3,
          explanation: "A maximum cost per customer ties the campaign directly to profitability. Impressions and followers are activity measures that may not lead to paying customers.",
        },
      ],
    },

    // MODULE 5
    {
      id: "m5-consent-and-routine",
      title: "Permission and a Monthly Marketing Routine",
      summary:
        "Marketing works best as a steady habit, built on the trust of the people you contact. This module covers the basics of getting consent before marketing to people electronically under POPIA, and builds a simple monthly routine you can keep up.",
      lessons: [
        {
          id: "m5-popia-consent",
          title: "Consent for marketing lists (POPIA basics)",
          minutes: 11,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General education, not legal advice",
              md: `This lesson gives a brief, general overview to help you market responsibly. It is not legal advice. The rules have detail and exceptions that may apply to your situation. Consult an attorney or a data protection specialist for advice on your business, and read the Information Regulator's current guidance at inforegulator.org.za. For a fuller treatment, see **Legal Essentials for Owners**.`,
            },
            {
              type: "text",
              md: `South Africa's **Protection of Personal Information Act (POPIA)** governs how businesses collect and use personal information, including for marketing. Section 69 deals specifically with **direct marketing by electronic communication**, such as email, SMS and automated calls, and the Information Regulator's guidance (at the time of writing, 2026) treats telephone calls as included too.

In broad terms, at the time of writing:

- You may send electronic direct marketing to a person only if they have **given consent**, or they are an **existing customer** and certain conditions are met.
- If you need someone's consent and they have not previously refused it, you may **approach them only once** to ask for it.
- For **existing customers**, the broad conditions are that you obtained their contact details in the context of a sale, you market only **your own similar products or services**, and you gave them a chance to **object** when you collected their details and in **every** marketing message.
- **Every** direct marketing message must identify **who it is from** and give a way to **ask for the messages to stop**.

The Regulator's guidance also describes how written consent should be obtained, using a prescribed form or one substantially similar to it. Check the current guidance for details.`,
            },
            {
              type: "framework",
              title: "Practical habits for a small business",
              intro: "These habits keep you on the right side of the principles and build trust with customers.",
              steps: [
                { name: "Ask clearly and keep a record", description: "When you collect contact details, ask plainly whether the person wants to receive offers and updates, and record their answer and the date. A tick box on a form, or a clear WhatsApp question with their reply saved, is better than assuming." },
                { name: "Never buy or borrow lists", description: "Do not buy contact lists, add people from community groups to your broadcasts, or use numbers collected for another purpose. Apart from the legal risk, unwanted messages damage your reputation." },
                { name: "Identify yourself and offer an easy opt-out", description: "Every marketing message should say who it is from and how to stop receiving messages, for example \"Reply STOP to opt out.\"" },
                { name: "Honour opt-outs immediately", description: "Keep a simple list of people who have opted out, and remove them from all marketing straight away." },
                { name: "Treat WhatsApp like SMS and email", description: "As a cautious habit, apply the same consent and opt-out approach to WhatsApp marketing messages. People are especially sensitive about unwanted WhatsApp messages." },
              ],
            },
            {
              type: "text",
              md: `Ayanda updated her booking process. When a new customer books, Lwazi asks: "Would you like us to send you occasional grooming reminders and offers on WhatsApp? You can stop them anytime." The answer is recorded in her customer spreadsheet. Every reminder now ends with: "From Fynbos Pet Grooming. Reply STOP to opt out." Two customers replied STOP in the first month; Lwazi removed them the same day. The rest kept booking.

Notice the difference between a **service message** (confirming tomorrow's booking time) and a **marketing message** (a special offer on teeth cleaning). Customers generally expect service messages. Marketing messages are where consent and opt-out rules apply most clearly.`,
            },
            {
              type: "scenario",
              title: "The community group shortcut",
              situation: `Ayanda belongs to a southern suburbs residents' WhatsApp group with 900 members. She is tempted to copy all the numbers into a broadcast list and send everyone a special offer. Lwazi says, "Everyone in the group can see our numbers anyway, so it's fine."`,
              question: "What should she do?",
              options: [
                {
                  text: "Go ahead: the numbers are visible in the group, so there is no problem.",
                  quality: "poor",
                  feedback: "Being visible in a community group is not consent to receive marketing. Messaging hundreds of people who did not ask risks breaching POPIA's direct marketing rules and irritating the community she depends on.",
                },
                {
                  text: "Not copy the numbers. Instead, if the group rules allow, post one helpful message in the group inviting interested owners to message her, and add only those who opt in.",
                  quality: "best",
                  feedback: "This respects people's choice and the group's rules. Owners who reply have expressed interest, and she can then ask for consent before sending marketing. The list will be smaller but far more valuable.",
                },
                {
                  text: "Send the offer to each person individually instead of as a broadcast.",
                  quality: "poor",
                  feedback: "Sending one by one does not change the fact that these people have not consented to marketing. It is the same problem, just slower.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "POPIA restricts electronic direct marketing; the general rule is consent, with an existing-customer route under conditions.",
                "Every marketing message must identify the sender and offer a way to opt out.",
                "Record consent, honour opt-outs immediately and never buy or scrape contact lists.",
                "Visible numbers in a group are not consent to marketing.",
                "This is general education; check the Information Regulator's current guidance and get legal advice for your situation.",
              ],
            },
          ],
        },
        {
          id: "m5-monthly-routine",
          title: "Building a simple monthly marketing routine",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most small business marketing fails not because of bad ideas but because of inconsistency. Owners market hard when work is slow, stop when they are busy, and then hit another quiet patch a few weeks later. A short, regular routine smooths this out. It keeps enquiries flowing, builds habits that compound, such as reviews and referrals, and ensures you measure and adjust rather than guess.`,
            },
            {
              type: "framework",
              title: "A monthly marketing routine",
              intro: "Adapt the timing to your business. The point is that each task has a regular slot.",
              steps: [
                { name: "Daily (10 to 20 minutes)", description: "Reply to every enquiry quickly. Record the source of each new lead and customer. Send review requests after good jobs." },
                { name: "Weekly (1 to 2 hours)", description: "Create and schedule content in one batch. Follow up on enquiries that did not book. Check paid campaigns for obvious problems. Thank referrers and partners." },
                { name: "Monthly (2 hours)", description: "Review the numbers: leads, customers, spend, cost per customer by channel and capacity filled. Decide what to stop, keep and increase. Plan next month's offer, content themes and any test." },
                { name: "Quarterly (half a day)", description: "Revisit your positioning and message. Ask a few customers for feedback. Consider one new channel or test, and retire anything that has not worked." },
              ],
            },
            {
              type: "table",
              caption: "Ayanda's one-page monthly marketing dashboard",
              headers: ["Measure", "Tracking month", "New-plan month", "Target"],
              rows: [
                ["Grooms completed (capacity 132)", "80", "Rising towards capacity", "132"],
                ["New customers", "17", "37", "25+"],
                ["Marketing spend", "R4 500", "R5 750", "Up to R6 000"],
                ["Blended cost per customer", "R265", "R155", "Under R250"],
                ["Reviews (total on profile)", "4 at start", "31 after two months", "50"],
                ["Referred customers", "5", "16 (10 from customers, 6 from vets)", "15+"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Market when you are busy",
              md: `The best time to keep marketing is when you are busy, because the results arrive in a few weeks, exactly when the current rush may end. If you are truly full, switch from finding new customers to deepening existing relationships: ask for reviews, build your waiting list, nurture partners and raise your prices thoughtfully. See **Pricing for Profit**.`,
            },
            {
              type: "scenario",
              title: "The full diary",
              situation: `Four months later, Ayanda's van is fully booked for the next three weeks. She is tired and decides to pause all marketing, including review requests and partner visits, "until things calm down".`,
              question: "What is the best approach?",
              options: [
                {
                  text: "Pause everything: she has no capacity for new customers anyway.",
                  quality: "ok",
                  feedback: "Pausing paid adverts while fully booked is sensible, but stopping everything risks a quiet patch in a month's time. Low-effort habits such as review requests and partner contact keep the pipeline healthy at little cost.",
                },
                {
                  text: "Increase advertising spend to build an even bigger pipeline.",
                  quality: "poor",
                  feedback: "Spending to win customers she cannot serve wastes money and risks disappointing people. When capacity is full, paid acquisition should usually be reduced, not increased.",
                },
                {
                  text: "Pause paid adverts, keep the low-effort habits (reviews, referral thanks, partner contact), start a waiting list, and use the monthly review to consider a price increase or a second van.",
                  quality: "best",
                  feedback: "This matches marketing effort to capacity while protecting future demand. Full capacity is also a signal to review pricing and whether to expand, both strategic decisions her monthly and quarterly routine are designed for.",
                },
              ],
            },
            {
              type: "scenario",
              title: "The number that slipped",
              situation: `At her monthly review, Ayanda notices that the cost per customer from search adverts has risen from R250 to R380 over three months, while she has steadily increased spend. Her threshold is R400.`,
              question: "What does the trend most likely suggest, and what should she do?",
              options: [
                {
                  text: "The campaign is broken; stop it immediately.",
                  quality: "poor",
                  feedback: "R380 is still below her R400 threshold and is still recovered within the first two grooms. Stopping a profitable channel abruptly would lose customers. The trend is a warning to investigate, not a reason to panic.",
                },
                {
                  text: "Ignore it, since it is still below the threshold.",
                  quality: "ok",
                  feedback: "The channel is still profitable, but a steady rise is worth understanding before it crosses the line. Monthly reviews exist precisely to spot trends like this early.",
                },
                {
                  text: "As spend rose she has probably reached less-interested searchers. She should review search terms and the message, consider bringing spend back to the level where results were strongest, and keep watching.",
                  quality: "best",
                  feedback: "Rising cost as spend grows is a common pattern: the most interested people respond first. Refining targeting and finding the most efficient spend level keeps the channel profitable. This is exactly what a monthly review is for.",
                },
              ],
            },
            {
              type: "reflection",
              key: "msb-monthly-routine",
              prompt: "Draft your own routine: what will you do daily, weekly, monthly and quarterly? Which five numbers will go on your one-page monthly dashboard? Put your monthly review in your calendar now.",
            },
            {
              type: "takeaways",
              items: [
                "Consistency beats intensity: a short regular routine outperforms bursts of effort.",
                "Daily: reply fast and record sources. Weekly: batch content and follow up. Monthly: review numbers and decide.",
                "Keep a one-page dashboard of the few numbers that matter.",
                "Keep low-effort habits going when busy, and match paid spend to capacity.",
                "Watch trends in cost per customer and act before they cross your threshold.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5q1",
          prompt: "A business wants to send SMS offers to people who have never bought from it and have not given consent. What do POPIA's direct marketing rules broadly allow?",
          options: [
            "Unlimited messages, as long as each includes an opt-out",
            "Messages to anyone whose number is publicly available",
            "Approaching each person once to request consent, provided they have not previously refused",
            "Messages only on weekdays",
          ],
          correctIndex: 2,
          explanation: "Under section 69, a person whose consent is required, and who has not previously withheld it, may be approached once to ask for consent. Public availability of a number is not consent. This is general information, not legal advice.",
        },
        {
          id: "m5q2",
          prompt: "Which of these should every direct marketing message include?",
          options: [
            "The sender's identity and a way to request that messages stop",
            "A discount code",
            "The recipient's full name and address",
            "A link to a social media page",
          ],
          correctIndex: 0,
          explanation: "POPIA requires electronic direct marketing to identify the sender and give contact details for opting out. Discounts and social links are optional marketing choices.",
        },
        {
          id: "m5q3",
          prompt: "A small business is fully booked for the next month. Which marketing approach is most sensible?",
          options: [
            "Double paid advertising to build a bigger pipeline",
            "Stop every marketing activity until bookings drop",
            "Cancel existing bookings to make room for new customers",
            "Reduce paid acquisition, keep low-effort habits such as review requests, build a waiting list and review pricing",
          ],
          correctIndex: 3,
          explanation: "Matching paid spend to capacity avoids waste, while low-effort habits protect future demand. Full capacity is also a signal to consider pricing and expansion.",
        },
        {
          id: "m5q4",
          prompt: "At a monthly review, which set of numbers is most useful to a small service business?",
          options: [
            "Followers, likes and impressions",
            "New customers, spend and cost per customer by channel, and capacity used",
            "Competitors' follower counts",
            "Website visits only",
          ],
          correctIndex: 1,
          explanation: "New customers, spend and cost per customer by channel, together with capacity used, show what is working, what to change and whether marketing is filling the business. Followers and visits are activity measures that may not lead to sales.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa1",
        prompt: "A mobile car-wash business in Midrand uses the message \"Quality car care for everyone\". What would most improve it?",
        options: [
          "Adding more adjectives such as \"premium\" and \"excellent\"",
          "Focusing on a defined customer and promise, such as \"We wash your car in your office parking while you work\"",
          "Listing every service with prices in the main message",
          "Changing the font and colours",
        ],
        correctIndex: 1,
        explanation: "A specific customer and a concrete promise make the message instantly clear and different. More adjectives, long lists and design changes do not fix a message that says nothing specific.",
      },
      {
        id: "fa2",
        prompt: "A caterer has R2 000 a month for marketing and is currently on six platforms, posting irregularly on all of them. What is the best advice?",
        options: [
          "Add more platforms to increase reach",
          "Stop all marketing until she has a bigger budget",
          "Choose the one or two channels that match how her customers find caterers, and do them consistently",
          "Spend the whole R2 000 on one large print advert",
        ],
        correctIndex: 2,
        explanation: "On a small budget, doing one or two well-chosen channels consistently beats doing many badly. Channels should match where customers already look when they need a caterer.",
      },
      {
        id: "fa3",
        prompt: "A business spends R6 000 on adverts that produce 120 leads and 15 customers. What are the cost per lead and cost per customer?",
        options: [
          "R50 per lead; R400 per customer",
          "R400 per lead; R50 per customer",
          "R50 per lead; R50 per customer",
          "R120 per lead; R15 per customer",
        ],
        correctIndex: 0,
        explanation: "Cost per lead = R6 000 ÷ 120 = R50. Cost per customer = R6 000 ÷ 15 = R400.",
      },
      {
        id: "fa4",
        prompt: "A hairdresser's typical client visits 8 times a year for 3 years, and each visit contributes R200 after direct costs. What is the client's lifetime value in contribution?",
        options: [
          "R1 600",
          "R600",
          "R2 400",
          "R4 800",
        ],
        correctIndex: 3,
        explanation: "8 visits × 3 years = 24 visits. 24 × R200 = R4 800 in lifetime contribution.",
      },
      {
        id: "fa5",
        prompt: "Using the hairdresser's R4 800 lifetime contribution, which acquisition cost would be clearly sustainable under the common three-to-one rule of thumb?",
        options: [
          "R3 000 per client",
          "R2 400 per client",
          "R4 800 per client",
          "R900 per client",
        ],
        correctIndex: 3,
        explanation: "R4 800 ÷ 3 = R1 600, so an acquisition cost at or below about R1 600 meets the rule of thumb. R900 is comfortably within it; the others leave too little room for fixed costs, profit and clients who leave early.",
      },
      {
        id: "fa6",
        prompt: "A plumber wants more referrals. Which approach is most likely to work?",
        options: [
          "Wait for customers to recommend him on their own",
          "Ask for referrals just after a job customers are happy with, and send a short message they can forward",
          "Ask friends to post reviews pretending to be customers",
          "Offer a referral reward only to people who leave five-star reviews",
        ],
        correctIndex: 1,
        explanation: "Asking at the moment of satisfaction and making referral effortless turns word of mouth into a system. Fake reviews are dishonest, and rewarding only positive reviews undermines trust.",
      },
      {
        id: "fa7",
        prompt: "A florist in Stellenbosch wants a local partnership. Which partner is the best fit?",
        options: [
          "A wedding venue that hosts events but does not supply flowers",
          "Another florist in the same street",
          "A national bank's head office",
          "A car parts supplier",
        ],
        correctIndex: 0,
        explanation: "The wedding venue serves the same customers at the same moment, does not compete and benefits from recommending a reliable florist. The others either compete or serve unrelated customers.",
      },
      {
        id: "fa8",
        prompt: "After the first week of a planned four-week advert test, results look poor on a handful of leads. What is the best action?",
        options: [
          "Stop the campaign at once and never use paid advertising again",
          "Triple the budget to get more data quickly",
          "Check for obvious problems such as wrong targeting or slow replies, fix them, and complete the test before judging",
          "Change every element of the campaign daily",
        ],
        correctIndex: 2,
        explanation: "One week on a few leads is too little to judge. Fixing clear problems while letting the test run gives a fair result. Tripling spend or changing everything daily makes it impossible to learn what works.",
      },
      {
        id: "fa9",
        prompt: "A business owner wants to add 400 members of a neighbourhood Facebook group to her email newsletter because their names are visible. What is the best advice?",
        options: [
          "It is fine because the names are public",
          "It is fine if she adds an opt-out link",
          "Do not add them. Invite interested people to sign up, record their consent, and give an opt-out in every message",
          "It is fine if she only emails them once a month",
        ],
        correctIndex: 2,
        explanation: "Visibility in a group is not consent to receive marketing. Under POPIA's direct marketing rules, consent (or the existing-customer route) is needed, and every message must identify the sender and offer an opt-out. This is general information, not legal advice.",
      },
      {
        id: "fa10",
        prompt: "Channel A brings customers at R180 each; Channel B at R450 each. Lifetime contribution per customer is R1 500 for both. With an extra R1 800, what is the sensible starting point?",
        options: [
          "Put it all into Channel B, because it is more expensive and therefore better quality",
          "Increase Channel A in steps and check that its cost per customer stays well below the affordable limit",
          "Split it equally regardless of results",
          "Spend it on a new, untested channel instead",
        ],
        correctIndex: 1,
        explanation: "Channel A wins customers at less than half the cost, and both are within the affordable limit. Scaling the proven, efficient channel in steps, while watching whether costs rise, is the evidence-based choice.",
      },
      {
        id: "fa11",
        prompt: "Why should a business keep some marketing going even when it is fully booked?",
        options: [
          "Because platforms penalise inactive accounts with fines",
          "Because it must spend its full budget every month",
          "Because new customers can always be fitted in somehow",
          "Because marketing results arrive with a delay, and stopping completely can create a quiet patch once current work ends",
        ],
        correctIndex: 3,
        explanation: "Marketing has a lag. Low-effort habits such as review requests, partner contact and a waiting list keep future demand healthy, while paid acquisition can be reduced to match capacity.",
      },
      {
        id: "fa12",
        prompt: "A coffee shop owner's monthly review shows: social posts got 4 000 likes and 6 new customers; a partnership with a nearby office park got 30 likes and 25 new regular customers. What should she conclude?",
        options: [
          "The partnership is the more valuable channel because it produced far more customers",
          "Social media is more valuable because it got more likes",
          "Both are equally valuable",
          "Neither can be judged without follower counts",
        ],
        correctIndex: 0,
        explanation: "Customers, not likes, are the measure that matters. The office park partnership produced four times as many new customers, and regulars at that, so it deserves more of her time and attention.",
      },
    ],
  },
};

export default course;
