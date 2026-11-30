import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * 1. Suppliers must be registered on National Treasury's Central Supplier Database (CSD)
 *    to do business with government; one registration serves all organs of state.
 *    Source: https://www.gov.za/faq/finance-business/how-do-i-register-central-supplier-database-government
 *    and https://westerncape.gov.za/provincial-treasury/node/58 (VERIFIED, 2026)
 * 2. The CSD verifies supplier details against other government systems, including SARS
 *    (tax compliance), CIPC and Home Affairs.
 *    Source: https://ocpo.treasury.gov.za/Suppliers_Area/Central%20Supplier%20Database/Supplier%20Registration%20Support%20and%20Training.pdf (VERIFIED)
 * 3. B-BBEE generic codes: an Exempted Micro Enterprise (EME) has annual turnover of
 *    R10 million or less and proves its status with a sworn affidavit, valid 12 months;
 *    sector codes can set different thresholds.
 *    Source: https://www.gov.za/sites/default/files/gcis_document/201409/36928gen1019.pdf (VERIFIED)
 * 4. A Qualifying Small Enterprise (QSE) has turnover between R10 million and R50 million;
 *    a QSE that is at least 51% black owned may also use a sworn affidavit; others need a
 *    verification certificate from a SANAS-accredited agency.
 *    Source: as item 3, plus dtic affidavit templates (VERIFIED)
 * 5. National and provincial departments must pay suppliers within 30 days of receiving
 *    an invoice unless a contract says otherwise (PFMA s38(1)(f), Treasury Regulation 8.2.3).
 *    National Treasury publishes regular reports on non-compliance.
 *    Source: https://www.treasury.gov.za/legislation/pfma/Compliance%20on%20Payment%20of%20Suppliers/ (VERIFIED)
 * 6. Public tenders are scored on price plus preference points for specific goals under the
 *    Preferential Procurement Policy Framework Act and its 2022 Regulations. Taught
 *    QUALITATIVELY only: no point splits or thresholds are stated in the course.
 *    Source: https://www.health.gov.za/wp-content/uploads/2026/07/5.-HP01-2027TBI-Annexure_C_Guidance_QSE_EME_31-July-2026-1.pdf (concept VERIFIED)
 * 7. POPIA section 69: direct marketing by unsolicited electronic communication (including
 *    email) needs the recipient's consent unless they are an existing customer buying similar
 *    goods or services. Mentioned only briefly (bought email lists).
 *    Source: https://inforegulator.org.za/knowledge-base/category/popia/chapter-8-rights-of-data-subjects-regarding-direct-marketing-by-means-of-unsolicited-electronic-communications-directories-and-automated-decision-making/ (VERIFIED)
 *
 * Running case: Siyakhula Hygiene Services (Pty) Ltd, a fictional Tshwane office cleaning
 * and hygiene company founded by Lerato Dlamini. All figures are monthly unless stated.
 *   Today: 12 contract clients x average R15 000 = R180 000 revenue per month.
 *   Goal: 6 new clients x R15 000 = R90 000 new monthly revenue in 6 months (to R270 000).
 *   Historic conversion: lead -> discovery 40%; discovery -> proposal 50%; proposal -> won 40%.
 *   Lead -> won = 0.4 x 0.5 x 0.4 = 8%. For 6 wins: 15 proposals, 30 discoveries, 75 leads
 *   (about 13 leads a month).
 *   Pipeline snapshot (monthly contract value, stage probability, weighted):
 *     Lead 20 x R15 000 = R300 000 x 5% = R15 000
 *     Discovery done 8 x R15 000 = R120 000 x 20% = R24 000
 *     Proposal sent 5 deals = R80 000 x 40% = R32 000
 *     Negotiation 2 deals = R36 000 x 70% = R25 200
 *     Weighted total = R96 200
 *   Standard contract R15 000: direct cost 65% = R9 750, gross margin R5 250 (35%).
 *   Discount to R12 000: margin R2 250 (cost unchanged). Same scope at R12 000 earns 57% less.
 *   Three options: Essential R11 800 (3 visits a week), Standard R15 000 (daily),
 *     Premium R18 500 (daily + consumables + quarterly deep clean).
 *   Clinic cluster contract (government): R45 000 a month, direct cost R31 500 (70%),
 *     margin R13 500. Invoice at month end, paid 60 days later: R94 500 of costs funded
 *     (three months) before the first payment arrives.
 *   Corporate: Meridian Property Group (fictional), 9 buildings, R68 000 a month.
 *   Referrals: 5 of the 12 current clients came through referrals.
 */

const course: CourseContent = {
  slug: "selling-for-founders",
  description: `Most founders did not start a business because they love selling. You started because you are good at something: cleaning, coding, catering, consulting, building. Then you discover that nothing happens until somebody buys, and that in a small business the person who has to make that happen is you. Many owners respond by avoiding sales altogether, hoping word of mouth will be enough, or by copying the pushy tactics they hated when they were the customer. Neither works for long.

**Selling for Founders** teaches a calmer, more effective approach: selling as helping a customer decide well. You will learn to define the customers you are best placed to serve, build a simple pipeline you can track in a spreadsheet, find prospects through warm introductions, and run a discovery conversation that uncovers need, budget, authority and timing. Then you will learn to present your offer in the customer's terms, handle objections without dropping your price, write proposals that get signed, and ask for the business with confidence.

We follow a fictional Tshwane company, Siyakhula Hygiene Services, as its founder Lerato Dlamini sets out to grow from 12 to 18 contract clients in six months. You will see her pipeline numbers, her discovery calls, her pricing options and her first attempts at selling to a property group and to government. Along the way you will make the same decisions she faces, and see what each choice costs or earns.`,
  outcomes: [
    "Reframe selling as helping customers decide, and describe the founder's role in it",
    "Define an ideal customer profile and use it to decide who to pursue and who to decline",
    "Build and track a simple sales pipeline with clear stages, follow-ups and a weighted value",
    "Work out how many leads, meetings and proposals you need to hit a revenue goal",
    "Run a discovery conversation that qualifies need, budget, authority and timing",
    "Present solutions in the customer's terms, handle common objections and ask for the business",
    "Prepare to sell to large corporates and government in South Africa, including registration, B-BBEE and payment-cycle realities",
  ],
  audience: [
    "Founders and owners of small and micro businesses who are the main (or only) salesperson",
    "Side-hustlers ready to turn occasional customers into a steady pipeline",
    "Technical experts and professionals planning to start a business who have never sold before",
    "Early staff in a small business who are being asked to help win new customers",
  ],
  modules: [
    // MODULE 1
    {
      id: "m1-founder-as-seller",
      title: "The Founder as Seller",
      summary:
        "Why the founder has to sell, how to think about selling so that it feels like helping rather than pushing, and how to decide which customers are worth your limited time. Introduces the running case, Siyakhula Hygiene Services.",
      lessons: [
        {
          id: "m1-why-founders-sell",
          title: "Why you have to sell, and how to think about it",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `In a large company, selling is a department. In a small business, selling is the founder's job for a long time, often years. That is not a failure of delegation. It is because in the early stage **you are the product's best explanation**. You know why it exists, what it does well, where it falls short and what you are willing to change. No hired salesperson, agency or advert can carry that conviction until you have learned how your customers buy and written it down.

There is a second reason. Every sales conversation is market research you cannot buy. When a prospect says no, asks for something you do not offer, or hesitates at your price, you learn something about your business. Founders who outsource selling too early lose that feedback, and they usually discover the problem only when the numbers fail to move.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Siyakhula Hygiene Services",
              md: `**Lerato Dlamini** started Siyakhula Hygiene Services (Pty) Ltd in Tshwane four years ago after working as a supervisor for a large facilities company. Siyakhula cleans offices, medical practices and small clinics, and services sanitary bins and hygiene dispensers. It employs 22 cleaners and two supervisors.

Today Siyakhula has **12 contract clients** paying an average of **R15 000 a month**, so revenue is about **R180 000 a month**. Almost all of these clients found Lerato, not the other way round. Her goal for the next six months is to win **six new clients**, adding **R90 000 a month** and taking revenue to R270 000. She has never had a sales plan. This course follows her as she builds one.`,
            },
            {
              type: "text",
              md: `### Selling is helping someone decide

Many people dislike selling because they picture the worst version of it: the pushy car salesperson, the cold caller who will not take no, the "limited time offer" that is never limited. That picture is of **pressure selling**, where the seller's goal is the transaction and the buyer's interests come second.

Professional selling, the kind that builds a business, works differently. Your job is to help a buyer answer three questions well:

1. **Do I have a problem worth solving?** Many customers tolerate a problem because they have never costed it.
2. **Is this the right solution for me?** Sometimes it is not, and saying so builds more trust than any pitch.
3. **Is now the right time, and is the price fair for the value?**

If you help a buyer work through those questions honestly, you will win more of the deals you should win and lose fewer of them to inertia. You will also lose some deals you should lose, which is fine. A customer who was never a good fit becomes a complaint, a write-off or a bad review.`,
            },
            {
              type: "table",
              caption: "Pressure selling versus helpful selling",
              headers: ["", "Pressure selling", "Helpful selling"],
              rows: [
                ["Goal of the conversation", "Get a yes today", "Help the buyer make a good decision"],
                ["Who talks most", "The seller", "The buyer"],
                ["Response to an objection", "Overcome it, push past it", "Understand it, then address the real concern"],
                ["When the fit is poor", "Sell anyway", "Say so, and perhaps refer elsewhere"],
                ["Price discussion", "Discount to close", "Link price to value, adjust scope rather than rate"],
                ["Long-term result", "Churn and distrust", "Repeat business and referrals"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "The mindset shift in one sentence",
              md: `If you genuinely believe your offer improves your customer's situation, then *not* telling them about it clearly is the unhelpful choice. Selling is how good work reaches the people who need it.`,
            },
            {
              type: "scenario",
              title: "Lerato's reluctance",
              situation: `Lerato tells a mentor: "I hate selling. I feel like I'm begging. When people need cleaning, they'll find us. Our work speaks for itself." Siyakhula has not added a new client in five months, and two contracts are up for renewal soon.`,
              question: "What is the most useful advice for Lerato?",
              options: [
                {
                  text: "Hire a commission-only salesperson so you can stay focused on operations.",
                  quality: "poor",
                  feedback:
                    "A commission-only hire with no proven sales process to follow usually struggles and leaves within months. Lerato has not yet learned how her customers buy, so she cannot train anyone. She needs to sell first, then delegate.",
                },
                {
                  text: "Treat selling as finding the businesses that are unhappy with their current cleaning and helping them decide whether Siyakhula is a better fit. Block out regular time for it every week.",
                  quality: "best",
                  feedback:
                    "This reframes selling as helping, which removes the feeling of begging, and makes it a scheduled habit rather than something that happens when there is time. Good work only speaks for itself to people who already know about it.",
                },
                {
                  text: "Run a 20% discount promotion on social media to bring in new clients quickly.",
                  quality: "poor",
                  feedback:
                    "Discounting attracts the most price-sensitive customers and cuts a margin that is already thin in cleaning services. It also signals that the normal price is too high. It is a tactic, not a sales approach.",
                },
                {
                  text: "Wait until the two renewals are secure, then think about new business.",
                  quality: "ok",
                  feedback:
                    "Protecting existing clients matters, but new business takes months to land. If Lerato waits, a lost renewal will leave a gap with nothing in the pipeline to fill it. Retention and new sales need to run at the same time.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sff-selling-beliefs",
              prompt: "What do you believe about selling that might be holding you back? Write down one belief and one piece of evidence for and against it.",
            },
            {
              type: "takeaways",
              items: [
                "In a small business the founder is the best salesperson until the sales process is understood and written down.",
                "Every sales conversation is free market research about your offer, price and customer.",
                "Helpful selling means helping a buyer decide well: whether the problem matters, whether your solution fits, and whether the price is fair.",
                "Selling has to be a scheduled weekly habit, not something you do when work dries up.",
              ],
            },
          ],
        },
        {
          id: "m1-ideal-customer",
          title: "Defining your ideal customer",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A founder with limited time cannot sell to everybody. "Anyone with an office" is not a target market, it is a phone book. The first practical step in a sales plan is to define your **ideal customer profile (ICP)**: a short description of the type of organisation or person who gets the most value from what you do, pays reliably and is worth the effort to win.

The best place to start is not your imagination but your existing customers. Look at the ones you would happily clone. What do they have in common?`,
            },
            {
              type: "framework",
              title: "Five questions to build an ideal customer profile",
              intro: "Answer these using your best three to five current customers, then test the answers against your worst ones.",
              steps: [
                { name: "Who are they?", description: "Industry, size (staff, sites, turnover band), location. Be specific enough that you could list ten real examples." },
                { name: "What problem do they have that you solve well?", description: "The pain in their words, not yours. \"Patients complain about the toilets\" is more useful than \"hygiene services\"." },
                { name: "What triggers a purchase?", description: "Events that make them look for a supplier now: a move, an inspection, a complaint, a contract ending, a new manager." },
                { name: "Who decides and who influences?", description: "The person who signs, the person who uses the service, and the person who can block the deal (often finance or procurement)." },
                { name: "What makes them a good account for you?", description: "They pay on time, value quality over the lowest price, are easy to serve logistically, and are likely to stay and refer others." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Siyakhula's ICP",
              md: `Lerato looked at her 12 clients. Her four best (highest margin, longest tenure, on-time payers, two of them referrers) were all **private medical and dental practices or small specialist clinics with 15 to 60 staff, within 25 km of Centurion**. Her two worst were a large call centre that changed contacts every three months and haggled every invoice, and a small office that wanted cleaning once a week for R2 500.

Her ICP became: *"Private medical, dental and specialist practices, and professional offices with 15 to 60 staff in southern Tshwane and Centurion, where hygiene affects patient or client trust. Triggers: a failed inspection or audit, a patient complaint, a move to new premises, or an unhappy relationship with a current cleaner. Decision-maker: practice manager or owner partner. Typical contract: R12 000 to R20 000 a month."*`,
            },
            {
              type: "text",
              md: `Notice what the ICP does. It tells Lerato **where to look** (practices in a defined area), **what to talk about** (patient trust and inspections, not "cleaning"), **when to approach** (trigger events), and **who to speak to** (the practice manager). It also tells her what to decline. A one-visit-a-week office at R2 500 is not wrong, but it is not where her growth will come from.

An ICP is not permanent. Review it every six months. If you start winning a type of customer you did not expect, and they turn out to be good accounts, update it.`,
            },
            {
              type: "table",
              caption: "Scoring a prospect against the ICP (Siyakhula example)",
              headers: ["Criterion", "Weight", "Dental group, Centurion", "Logistics depot, Rosslyn"],
              rows: [
                ["Sector fit (health or professional)", "3", "3 (yes)", "0 (no)"],
                ["Size 15 to 60 staff", "2", "2 (35 staff)", "1 (120 staff, mostly on the floor)"],
                ["Within 25 km of base", "2", "2 (8 km)", "0 (38 km)"],
                ["Hygiene affects their customers", "2", "2 (patients)", "0 (internal only)"],
                ["Known trigger event", "1", "1 (moving premises)", "0"],
                ["Total out of 10", "", "10", "1"],
              ],
            },
            {
              type: "scenario",
              title: "The tempting big fish",
              situation: `A contact offers to introduce Lerato to the facilities manager of a 400-person manufacturing plant in Rosslyn. The plant wants industrial floor cleaning across three shifts. It could be worth R60 000 a month. Siyakhula has no industrial equipment and no night-shift supervisors, and the site is 40 km away.`,
              question: "What should Lerato do?",
              options: [
                {
                  text: "Take the meeting and promise whatever they need. A contract that size would change the business.",
                  quality: "poor",
                  feedback:
                    "Promising capability you do not have is how small businesses lose money and reputation at the same time. Equipment, night supervision and travel would eat the margin, and a failed delivery on a large contract can be fatal.",
                },
                {
                  text: "Politely decline the introduction and thank the contact.",
                  quality: "ok",
                  feedback:
                    "Declining is defensible, but it misses a chance to keep a useful relationship warm and perhaps help both sides. There may also be a smaller, well-fitting piece of work, such as the plant's admin offices and clinic.",
                },
                {
                  text: "Have an honest conversation: explain what Siyakhula does well, ask whether there is a part of the site that fits (offices, ablutions, the staff clinic), and offer to refer the industrial work to a specialist.",
                  quality: "best",
                  feedback:
                    "This stays inside the ICP while respecting the introduction. Referring the part you cannot do well builds credibility with both the plant and the contact, and the part that fits may become a profitable foothold.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sff-icp-draft",
              prompt: "Draft your own ideal customer profile in three to four sentences: who they are, the problem in their words, their trigger events, and who decides.",
            },
            {
              type: "takeaways",
              items: [
                "An ideal customer profile tells you where to look, what to talk about, when to approach and who to speak to.",
                "Build it from your best existing customers, then test it against your worst ones.",
                "Trigger events (moves, inspections, complaints, contracts ending) tell you when a prospect is ready to buy.",
                "A clear ICP also tells you what to decline or refer elsewhere, which protects your margin and reputation.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "A founder of a small accounting practice says she will \"hire a salesperson once things pick up\". She has no written sales process. What is the biggest risk in that plan?",
          options: [
            "Salespeople are expensive in South Africa",
            "Nobody, including her, has yet worked out how her customers buy, so a new hire has nothing proven to follow",
            "Accounting practices cannot legally employ salespeople",
            "Customers prefer dealing with junior staff",
          ],
          correctIndex: 1,
          explanation: "Until the founder has sold enough to understand the buying process, a hired salesperson has no playbook. Founders should sell first, learn what works, document it, then delegate.",
        },
        {
          id: "m1-q2",
          prompt: "During a sales conversation you realise your service is not a good fit for the prospect's problem. What does helpful selling suggest?",
          options: [
            "Offer a discount so the poor fit is less of an issue",
            "Close the deal anyway and fix the fit later",
            "Say so honestly and, if you can, point them to a better option",
            "End the call without explanation",
          ],
          correctIndex: 2,
          explanation: "A poor-fit customer tends to become a complaint or a write-off. Saying so honestly, and referring if possible, builds trust and often produces referrals later.",
        },
        {
          id: "m1-q3",
          prompt: "Which of these is the most useful element of an ideal customer profile for deciding WHEN to approach a prospect?",
          options: [
            "Trigger events such as a move, an inspection or a contract ending",
            "The prospect's company logo and brand colours",
            "Your own preferred working hours",
            "The number of social media followers the prospect has",
          ],
          correctIndex: 0,
          explanation: "Trigger events are what make a prospect start looking for a supplier now. Approaching around a trigger is far more effective than approaching at a random time.",
        },
        {
          id: "m1-q4",
          prompt: "Lerato's ICP scoring gives a prospect 2 out of 10. The prospect is keen and wants a quote. What is the best response?",
          options: [
            "Refuse to speak to them again",
            "Quote at your standard rate without asking any questions",
            "Quote very low to win the work and build volume",
            "Ask questions to understand their needs, and quote only if the work fits and is priced to cover the extra cost of serving them",
          ],
          correctIndex: 3,
          explanation: "A low score is a warning, not a ban. Understand the need first. If you take the work, price it to cover the extra effort (travel, equipment, admin) rather than discounting to win it.",
        },
      ],
    },

    // MODULE 2
    {
      id: "m2-pipeline",
      title: "Building and Filling Your Pipeline",
      summary:
        "How to set up a simple pipeline with clear stages and follow-ups, work out how many leads you need to hit a revenue goal, and find prospects through warm introductions and well-targeted outreach.",
      lessons: [
        {
          id: "m2-simple-pipeline",
          title: "A simple pipeline you will actually use",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A **sales pipeline** is a list of every potential deal you are working on, organised by how far along it is. It answers three questions every owner should be able to answer at any moment: *Who am I talking to? What is the next step with each of them? Roughly how much new business is coming?*

Without a pipeline, selling happens in your head and your inbox. Follow-ups are forgotten, promising conversations go cold, and you have no warning when new business is about to dry up. The pipeline does not need software. A spreadsheet with one row per opportunity works perfectly well for most small businesses with fewer than about 50 live deals.`,
            },
            {
              type: "framework",
              title: "Five pipeline stages for a service business",
              intro: "Each stage has an entry rule: a deal only moves forward when something specific has happened, not when you feel optimistic.",
              steps: [
                { name: "1. Lead", description: "A named person at an organisation that fits your ICP, but you have not yet had a real conversation. Entry rule: you know who to contact and why they might care." },
                { name: "2. Discovery done", description: "You have had a proper conversation about their situation and they agree there is a problem worth exploring. Entry rule: a meeting or call took place and a next step was agreed." },
                { name: "3. Proposal sent", description: "You have sent a written proposal or quote based on what you learned. Entry rule: the proposal is in their hands and you have a date to discuss it." },
                { name: "4. Negotiation", description: "They have responded and you are discussing terms, scope or start date. Entry rule: the buyer has engaged with the proposal, not just acknowledged it." },
                { name: "5. Won or lost", description: "A signed agreement or order, or a clear no. Record the reason either way, because lost reasons are some of the most useful data you will collect." },
              ],
            },
            {
              type: "table",
              caption: "The columns in Lerato's pipeline spreadsheet",
              headers: ["Column", "Example", "Why it matters"],
              rows: [
                ["Organisation and contact", "Waterkloof Dental, Mrs Pillay (practice manager)", "Who you are dealing with"],
                ["Source", "Referral from Dr Naidoo", "Shows which channels produce deals"],
                ["Stage", "Proposal sent", "Where the deal is"],
                ["Monthly value", "R15 000", "Size of the opportunity"],
                ["Next action and date", "Call to discuss proposal, Thu 14th", "The single most important column"],
                ["Last contact date", "Mon 4th", "Spots deals going cold"],
                ["Notes", "Moving premises in March; unhappy with current supplier's reliability", "Context you will forget otherwise"],
                ["Lost reason (if lost)", "Chose cheaper quote", "Patterns to learn from"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "The golden rule: every open deal has a dated next step",
              md: `If an opportunity has no next action with a date, it is not a live deal, it is a hope. Every week, filter your sheet by "next action date is before today" and deal with each one. This single habit does more for small-business sales than any software.`,
            },
            {
              type: "text",
              md: `### Weighted pipeline value

Not every deal in the pipeline will close. To get a realistic view of what is coming, multiply each deal's value by the probability that deals at its stage usually close. Start with sensible estimates and replace them with your own history once you have six months of data.

Here is Lerato's pipeline after her first month of tracking. Values are monthly contract amounts.`,
            },
            {
              type: "table",
              caption: "Siyakhula's weighted pipeline (monthly contract value)",
              headers: ["Stage", "Deals", "Total value", "Probability", "Weighted value"],
              rows: [
                ["Lead", "20", "R300 000", "5%", "R15 000"],
                ["Discovery done", "8", "R120 000", "20%", "R24 000"],
                ["Proposal sent", "5", "R80 000", "40%", "R32 000"],
                ["Negotiation", "2", "R36 000", "70%", "R25 200"],
                ["Total", "35", "R536 000", "", "R96 200"],
              ],
            },
            {
              type: "text",
              md: `The headline number, R536 000 a month of "opportunities", is exciting and meaningless. The weighted figure, about **R96 200**, is a far better estimate of the new monthly revenue that might eventually come from what is in the pipeline today. It is slightly above Lerato's R90 000 goal, which sounds comfortable until you remember that many of these deals will take months to close, and some leads will never get as far as discovery.

The weighted value is a planning tool, not a forecast you bank. Its real use is spotting problems early: if the number drops, or if most of the value sits in the "Lead" stage, you know you need more conversations now.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Spreadsheet or CRM?",
              md: `A **CRM** (customer relationship management system) is software that does what the spreadsheet does, plus reminders, email tracking and reports. Many have free or low-cost tiers for very small teams. Move to one when you have several people selling, more than about 50 live opportunities, or you keep missing follow-ups despite the spreadsheet. Do not buy a CRM hoping it will create the habit; it only stores the habit you already have.`,
            },
            {
              type: "scenario",
              title: "The pipeline review",
              situation: `In week six Lerato reviews her sheet. She has 26 leads, 3 deals at discovery, 1 proposal out and nothing in negotiation. Eleven deals have a "next action" date that has passed, some by three weeks. She has been busy covering for a sick supervisor.`,
              question: "What should she focus on first?",
              options: [
                {
                  text: "Add more leads. The pipeline needs to be bigger.",
                  quality: "ok",
                  feedback:
                    "More leads may eventually be needed, but she already has 26. The immediate problem is that existing opportunities are going cold for lack of follow-up. Adding leads she will not follow up just creates more stale rows.",
                },
                {
                  text: "Work through the eleven overdue next actions this week, then block a fixed weekly time for sales so operations cannot crowd it out.",
                  quality: "best",
                  feedback:
                    "Overdue follow-ups are the cheapest wins available: these people already know her. Fixing the habit (protected weekly sales time) addresses the cause, which is that operations always feels more urgent than selling.",
                },
                {
                  text: "Switch to a CRM so the reminders are automatic.",
                  quality: "poor",
                  feedback:
                    "A CRM would send reminders, but the spreadsheet already shows exactly what is overdue. The problem is time and priority, not tooling. Changing systems now would cost more time she does not have.",
                },
                {
                  text: "Delete the deals that have gone quiet so the sheet looks cleaner.",
                  quality: "poor",
                  feedback:
                    "Deals that go quiet often only need a follow-up. Deleting them throws away warm contacts and hides the real problem. Mark a deal lost only after a clear no or several unanswered follow-ups.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A pipeline lists every live opportunity by stage, with a dated next action for each.",
                "Give each stage a clear entry rule so deals move on evidence, not optimism.",
                "Weighted pipeline value (deal value times stage probability) gives a realistic view of what is coming and shows problems early.",
                "A spreadsheet is enough for most small businesses; a CRM only helps if the follow-up habit already exists.",
              ],
            },
          ],
        },
        {
          id: "m2-prospecting",
          title: "Pipeline maths, prospecting and warm introductions",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Once you know your stages, you can work backwards from a goal to the activity it needs. This is the most sobering and most useful calculation in sales, because it turns "I need more clients" into a weekly number you can act on.

Lerato's records from her first few months of tracking showed:

- 40% of leads she contacted agreed to a proper discovery conversation.
- 50% of discovery conversations led to a proposal.
- 40% of proposals were won.

So out of every 100 leads, 40 reach discovery, 20 receive a proposal and **8 become clients**. Her lead-to-client conversion rate is 0.4 x 0.5 x 0.4 = **8%**.`,
            },
            {
              type: "table",
              caption: "Working backwards from Siyakhula's goal of 6 new clients in 6 months",
              headers: ["Step", "Conversion to next stage", "Number needed in 6 months", "Per month"],
              rows: [
                ["New clients won", "", "6", "1"],
                ["Proposals sent", "40% won", "6 / 0.4 = 15", "2 to 3"],
                ["Discovery conversations", "50% get a proposal", "15 / 0.5 = 30", "5"],
                ["Leads contacted", "40% agree to discovery", "30 / 0.4 = 75", "about 13"],
              ],
            },
            {
              type: "text",
              md: `Thirteen new leads a month, or about three a week, is achievable. Five discovery conversations a month is roughly one a week. Now Lerato has a sales plan she can run alongside operations.

The maths also shows where to improve. If she lifts her proposal win rate from 40% to 50%, she needs only 12 proposals, 24 discoveries and 60 leads. Better selling skills (the subject of the rest of this course) reduce the volume of prospecting you need.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Use your own numbers",
              md: `If you have no history yet, start with cautious guesses and track for three months. Your real conversion rates are one of the most valuable facts about your business, and they feed straight into your cash flow forecast (see Cash Flow Survival) and your budget.`,
            },
            {
              type: "text",
              md: `### Where leads come from

For a small business, leads usually come from five sources. They are listed roughly from warmest (most likely to convert) to coldest.`,
            },
            {
              type: "table",
              caption: "Lead sources, from warm to cold",
              headers: ["Source", "How it works", "Typical conversion", "Effort"],
              rows: [
                ["Existing customers", "More work, new sites, other departments", "High", "Low"],
                ["Referrals and introductions", "A happy customer or contact introduces you", "High", "Low to medium"],
                ["Your network", "Former colleagues, suppliers, industry groups, business chambers", "Medium", "Medium"],
                ["Inbound enquiries", "People find you via your website, listings or social media", "Medium (varies widely)", "Ongoing marketing effort"],
                ["Cold outreach", "Contacting ICP organisations with no prior connection", "Low", "High"],
              ],
            },
            {
              type: "text",
              md: `### Asking for a warm introduction

A warm introduction is the single most effective prospecting tool for a founder. A prospect who hears about you from someone they trust starts the conversation already halfway convinced. Yet most owners never ask, because it feels like imposing. The trick is to make it specific and easy.

A vague request ("Let me know if you hear of anyone who needs cleaning") almost never works. A specific one often does:

> *"Dr Naidoo, you mentioned you're part of a study group with other practice owners in Centurion. Is there one or two of them who've grumbled about their cleaning? I'd really value an introduction. I can send you a two-line note to forward, so it takes you a minute."*

Then write the note for them. People are far more likely to help if you remove the work.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Lerato's cold outreach, done properly",
              md: `For practices with no connection, Lerato uses a short, specific message rather than a brochure:

> *"Good morning Mrs Kruger. I run Siyakhula Hygiene Services in Centurion; we look after six medical and dental practices in the area. I noticed you've recently moved to the Hennops Park building. When practices move, cleaning often gets set up in a rush and isn't quite right for clinical areas. Would a 15-minute call next week be useful, to see whether your current arrangement is working? If it is, I won't take more of your time."*

It names a trigger (the move), shows relevance (other practices nearby), asks for something small (15 minutes) and gives an easy out. She follows up twice, a week apart, then stops.`,
            },
            {
              type: "scenario",
              title: "Finding three leads a week",
              situation: `Lerato needs about 13 new leads a month. She has an hour on Tuesday and Thursday mornings for prospecting. A friend suggests buying a list of 2 000 Gauteng business email addresses for R1 500 and sending a mass email.`,
              question: "Which approach best fits her goals?",
              options: [
                {
                  text: "Buy the list and send the mass email; even a 1% response is 20 leads.",
                  quality: "poor",
                  feedback:
                    "Bought lists are mostly poor-fit organisations, mass emails are widely ignored or marked as spam, and the Protection of Personal Information Act (POPIA) generally requires consent before you send unsolicited electronic direct marketing to people who are not existing customers. The few responses are unlikely to match her ICP.",
                },
                {
                  text: "Ask each of her four best clients for one specific introduction, and use the remaining time to research and personally contact a handful of ICP practices each week, citing a relevant trigger.",
                  quality: "best",
                  feedback:
                    "This targets the warmest sources first and keeps cold outreach small, personal and relevant. Ten well-chosen contacts a week will produce more qualified leads than 2 000 untargeted emails.",
                },
                {
                  text: "Post on social media three times a week about Siyakhula's services.",
                  quality: "ok",
                  feedback:
                    "Regular posting builds visibility and may create inbound enquiries over time, but it is slow and hard to target. It is a useful supplement, not a reliable way to find three ICP leads a week.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sff-pipeline-maths",
              prompt: "Work backwards from your own six-month goal. Using your best estimates of conversion rates, how many leads, conversations and proposals do you need each month?",
            },
            {
              type: "takeaways",
              items: [
                "Work backwards from your goal using stage conversion rates to get a weekly activity number.",
                "Improving your win rate reduces how much prospecting you need to do.",
                "Existing customers and warm introductions are the highest-converting lead sources; ask specifically and write the introduction note for your contact.",
                "Cold outreach works best when it is short, personal, tied to a trigger and asks for something small.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "A founder's pipeline has a deal marked \"Proposal sent\" but the next action column is blank and the last contact was five weeks ago. What is the best interpretation?",
          options: [
            "The deal is safe because the proposal has been sent",
            "The deal should be marked won",
            "It is not a live deal until a dated next step is set; follow up now or mark it lost after further attempts",
            "The proposal price must have been too high",
          ],
          correctIndex: 2,
          explanation: "An opportunity without a dated next step is a hope, not a deal. Follow up immediately; if repeated attempts get no response, record it as lost with the reason.",
        },
        {
          id: "m2-q2",
          prompt: "A catering business converts 30% of leads to tastings, 50% of tastings to quotes and 40% of quotes to bookings. How many leads does it need for 6 bookings?",
          options: ["40", "100", "60", "20"],
          correctIndex: 1,
          explanation: "Lead-to-booking conversion is 0.3 x 0.5 x 0.4 = 6%. Six bookings divided by 0.06 equals 100 leads.",
        },
        {
          id: "m2-q3",
          prompt: "Using Lerato's stage probabilities (Lead 5%, Discovery 20%, Proposal 40%, Negotiation 70%), what is the weighted value of three proposals worth R14 000 a month each?",
          options: ["R16 800", "R42 000", "R29 400", "R8 400"],
          correctIndex: 0,
          explanation: "Three proposals total R42 000. At the proposal stage probability of 40%, the weighted value is R42 000 x 0.4 = R16 800.",
        },
        {
          id: "m2-q4",
          prompt: "Which request for an introduction is most likely to succeed?",
          options: [
            "\"Please share my company profile with everyone you know.\"",
            "\"Let me know if you ever hear of anyone who needs our services.\"",
            "Posting \"Referrals welcome!\" on your social media",
            "\"Are there one or two practice owners in your study group who have had cleaning problems? I can send you a short note to forward.\"",
          ],
          correctIndex: 3,
          explanation: "Specific requests that name a group, a problem and a small effort (with the note written for them) are far more likely to be acted on than vague, open-ended asks.",
        },
      ],
    },

    // MODULE 3
    {
      id: "m3-discovery",
      title: "Discovery: Understanding Before Selling",
      summary:
        "How to run a discovery conversation that uncovers the customer's real situation, and how to qualify an opportunity on need, budget, authority and timing so you spend time on deals that can close.",
      lessons: [
        {
          id: "m3-discovery-conversation",
          title: "Running a discovery conversation",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `**Discovery** is the conversation where you learn about the customer's situation before proposing anything. It is the most important and most skipped step in small-business selling. Founders are proud of what they do and eager to explain it, so they start pitching in the first five minutes. The result is a generic pitch that may not touch the customer's real concern.

A good rule of thumb: in discovery, **the customer should talk for about two-thirds of the time**. Your job is to ask good questions, listen carefully and make notes. You earn the right to propose by showing that you understand.`,
            },
            {
              type: "framework",
              title: "The shape of a discovery conversation",
              intro: "A 30 to 45 minute conversation usually follows this arc.",
              steps: [
                { name: "Open and agree the purpose", description: "Thank them, confirm the time available, and set expectations: \"I'd like to understand how things work now and what you'd like to be different. If it looks like we can help, I'll suggest a next step; if not, I'll say so.\" This lowers their guard." },
                { name: "Explore the current situation", description: "How do things work today? Who does what? What does it cost? Ask open questions and let them describe it." },
                { name: "Find the problem and its impact", description: "What is not working? What happens as a result? Who is affected? What does it cost in money, time, risk or reputation? Impact is what turns a nuisance into a priority." },
                { name: "Understand the desired outcome", description: "What would good look like? How would they know it had improved? What has stopped them fixing it before?" },
                { name: "Qualify", description: "Check budget, decision-making, timing and the process they will follow (covered in the next lesson)." },
                { name: "Agree a next step", description: "Summarise what you heard, confirm you have it right, and agree a specific, dated next step, such as a site visit or proposal review meeting." },
              ],
            },
            {
              type: "table",
              caption: "Weak versus strong discovery questions",
              headers: ["Weak (closed or leading)", "Stronger (open, specific)"],
              rows: [
                ["\"Are you happy with your current cleaner?\"", "\"Talk me through how cleaning works at the practice now. What happens on a typical day?\""],
                ["\"Do you need hygiene services?\"", "\"When a patient mentions the bathrooms or waiting room, what do they usually say?\""],
                ["\"Would you like a cheaper option?\"", "\"What is your current arrangement costing you, including the time your staff spend checking or redoing things?\""],
                ["\"Is cleanliness important to you?\"", "\"If you had an inspection or audit next month, how confident would you feel about the clinical areas, and why?\""],
                ["\"Can I tell you about our services?\"", "\"What would need to be different for you to consider changing supplier?\""],
              ],
            },
            {
              type: "text",
              md: `### Listening, not waiting to talk

Good questions only help if you listen to the answers. Three techniques make a large difference:

- **Follow the thread.** When a customer says something with feeling ("the last company was a nightmare"), ask about it: "What happened?" The emotional comments usually point at the real buying motive.
- **Summarise back.** Every few minutes, play back what you heard: "So the main issue is reliability: cleaners not arriving on Mondays, and you having to apologise to patients. Is that right?" This proves you are listening and lets them correct you.
- **Get comfortable with silence.** After a question, wait. Many customers say the most useful thing after a pause, once they have thought about it.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Lerato's discovery at Waterkloof Dental",
              md: `Mrs Pillay, practice manager at Waterkloof Dental (35 staff, four dentists, two hygienists), started by saying she wanted "a quote for cleaning". Lerato asked how things worked now. Ten minutes later, the picture was clear: the current supplier sent different cleaners every week, sterilisation areas were not always done properly, and a patient had complained online about the toilets. The practice was moving to a larger building in March, and one of the partners had said, "If we're moving, we're not taking the cleaning problem with us."

The real need was not "cleaning". It was **reliability, clinical-area competence and protecting the practice's reputation during a move**. That is what Lerato's proposal would address.`,
            },
            {
              type: "scenario",
              title: "The prospect who wants a price immediately",
              situation: `Five minutes into a call, the office manager of a 25-person architecture firm says: "Look, I'm busy. Just tell me what you charge per month and I'll compare it with the others."`,
              question: "What is the best response?",
              options: [
                {
                  text: "Give a rough number straight away so you do not lose the opportunity.",
                  quality: "ok",
                  feedback:
                    "Giving a range can be fine, but a number with no context invites a pure price comparison, where the cheapest quote wins. You risk quoting for the wrong scope too.",
                },
                {
                  text: "Refuse to discuss price until you have done a full site visit.",
                  quality: "poor",
                  feedback:
                    "Refusing outright comes across as evasive and may end the conversation. Respect the request while explaining why a little more information gets them a better answer.",
                },
                {
                  text: "Give a typical range for firms their size, then ask two or three quick questions so you can give an accurate figure and show what is included.",
                  quality: "best",
                  feedback:
                    "This respects their time and their question, while steering towards the information that makes a fair comparison possible. A range anchors expectations; the questions let you tailor the scope and differentiate on more than price.",
                },
                {
                  text: "Ask them what the other quotes were and offer to beat the lowest one by 10%.",
                  quality: "poor",
                  feedback:
                    "This turns the sale into a price auction before you know anything about their needs, and it commits you to a lower margin on an unknown scope.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Discovery comes before proposing; the customer should do most of the talking.",
                "Move from current situation, to problem, to impact, to desired outcome, then qualify and agree a next step.",
                "Open, specific questions uncover the real buying motive; closed and leading questions hide it.",
                "Follow emotional comments, summarise back often and get comfortable with silence.",
              ],
            },
          ],
        },
        {
          id: "m3-qualifying",
          title: "Qualifying: need, budget, authority and timing",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Founders have limited time. Every hour spent writing a proposal for someone who will never buy is an hour not spent with someone who will. **Qualifying** means checking, early and politely, whether an opportunity can realistically close. It is not about judging the customer; it is about being honest with yourself.

A widely used checklist covers four questions, often remembered as **BANT**: budget, authority, need and timing. We will take them in the order that makes most sense in a conversation: need first.`,
            },
            {
              type: "framework",
              title: "Need, budget, authority, timing",
              steps: [
                { name: "Need", description: "Is there a real problem with real impact, and does your offer address it? Signs of strong need: they can describe the cost of the problem, it affects their customers or their own reputation, and someone senior cares." },
                { name: "Budget", description: "Can they afford a solution at a price that works for you? You do not need an exact budget, but you need to know whether you are in the same range. Ask what they spend now, or offer a range and watch the reaction." },
                { name: "Authority", description: "Who makes the decision, who influences it, and who could block it? Many small-business deals stall because the person you spoke to cannot sign." },
                { name: "Timing", description: "When do they need a solution in place, and what is driving that date? A deadline linked to a trigger (a move, an audit, a contract ending) is strong; \"sometime this year\" is weak." },
              ],
            },
            {
              type: "table",
              caption: "Questions that qualify without sounding like an interrogation",
              headers: ["Area", "Natural question"],
              rows: [
                ["Need", "\"What happens if nothing changes over the next six months?\""],
                ["Budget", "\"Practices your size typically spend R12 000 to R20 000 a month, depending on scope. Is that in the range you were expecting?\""],
                ["Budget", "\"Has a budget been set aside for this, or would it come out of the existing cleaning line?\""],
                ["Authority", "\"Apart from yourself, who else will be involved in choosing a supplier?\""],
                ["Authority", "\"How have decisions like this been made in the past? Who signed the last contract?\""],
                ["Timing", "\"When would you ideally want the new arrangement running, and what's driving that date?\""],
                ["Process", "\"What happens between now and a decision? Do you need three quotes, a board approval, a vendor form?\""],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Qualifying out is a win",
              md: `When you discover a deal will not close, because there is no budget, no real problem or no one with authority, you have saved yourself hours. Mark it lost with the reason, stay friendly, and set a reminder to check back if circumstances may change. The worst outcome is not a "no"; it is a slow "maybe" that eats weeks of effort.`,
            },
            {
              type: "text",
              md: `### Mapping the decision

In small organisations the decision-maker may be one owner. In larger ones there are several people with different interests. For each opportunity, try to identify:

- **The economic buyer:** the person who approves the spend (often an owner, partner or finance head).
- **The user buyer:** the person who lives with the service day to day (the practice manager, office manager or facilities officer).
- **Influencers and blockers:** anyone whose opinion can sway or stop the decision (a partner who is loyal to the current supplier, a procurement officer who needs certain documents).

At Waterkloof Dental, Mrs Pillay was the user buyer and Lerato's champion. The economic buyer was the managing partner, Dr Venter, who had never been part of the conversation. Lerato asked Mrs Pillay: "Would it help if I joined you for ten minutes when you discuss this with Dr Venter, to answer any questions about clinical areas?" That one question moved the deal forward by weeks.`,
            },
            {
              type: "scenario",
              title: "The enthusiastic contact",
              situation: `Thabo, the office administrator at a 50-person engineering consultancy, loves Lerato's ideas and asks for a detailed proposal by Friday. When Lerato asks who else is involved, he says, "Don't worry, I'll handle it. The directors trust me." He is vague about the budget and says the current contract "probably" ends in a few months.`,
              question: "What should Lerato do before spending a day on the proposal?",
              options: [
                {
                  text: "Write the full proposal by Friday as asked; Thabo is clearly keen.",
                  quality: "poor",
                  feedback:
                    "Enthusiasm is not authority. With no budget range, no decision-maker contact and an uncertain timeline, this proposal is likely to sit in a director's inbox. Lerato would be investing a day on very weak qualification.",
                },
                {
                  text: "Politely ask a few qualifying questions: who signs, what they spend now, when the current contract actually ends, and whether she could briefly meet the director who approves it. Send a short outline first if needed.",
                  quality: "best",
                  feedback:
                    "This respects Thabo as a champion while filling the gaps in budget, authority and timing. A short outline keeps momentum, and meeting the decision-maker greatly increases the chance of the full proposal being read and approved.",
                },
                {
                  text: "Tell Thabo she only deals with directors and ask him to arrange a meeting.",
                  quality: "poor",
                  feedback:
                    "Going over a champion's head usually turns him into a blocker. Thabo can be an important ally; the goal is to involve the decision-maker with his help, not around him.",
                },
                {
                  text: "Send a standard price list instead of a proposal.",
                  quality: "ok",
                  feedback:
                    "This saves time, but a price list with no tailoring invites a price comparison and does little to win the deal. It avoids the effort without fixing the qualification gaps.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sff-qualify-deal",
              prompt: "Pick one opportunity you are working on now. What do you actually know about its need, budget, authority and timing? Which is the biggest gap, and what question will you ask to fill it?",
            },
            {
              type: "takeaways",
              items: [
                "Qualify early on need, budget, authority and timing so you invest time in deals that can close.",
                "Use natural questions and ranges rather than interrogating the customer.",
                "Map the economic buyer, the user buyer and any influencers or blockers, and work with your champion to reach the decision-maker.",
                "Qualifying a deal out is a good outcome; a slow \"maybe\" is the expensive one.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "Which question is most likely to uncover the IMPACT of a customer's problem?",
          options: [
            "\"Would you like to see our brochure?\"",
            "\"What happens when the cleaners don't arrive on a Monday? Who deals with it, and what does it cost you?\"",
            "\"Are you happy with your supplier?\"",
            "\"How long have you been in business?\"",
          ],
          correctIndex: 1,
          explanation: "Impact questions ask about consequences: who is affected, what it costs, what risk it creates. Impact is what turns a nuisance into a priority worth paying to fix.",
        },
        {
          id: "m3-q2",
          prompt: "A prospect has a clear problem and budget but says, \"We'll look at it sometime next year.\" Which qualification area is weakest?",
          options: ["Need", "Budget", "Timing", "Authority"],
          correctIndex: 2,
          explanation: "\"Sometime next year\" signals weak timing. Ask what would make it urgent, or whether a trigger (a contract ending, an audit) is coming, and set a reminder rather than investing heavily now.",
        },
        {
          id: "m3-q3",
          prompt: "Your main contact is the office manager, who is keen. The managing director signs all contracts but has never been involved. What is the best move?",
          options: [
            "Ask the office manager whether you could join briefly when the proposal is discussed with the managing director",
            "Phone the managing director directly without telling the office manager",
            "Assume the office manager will persuade the managing director",
            "Lower your price to make approval easier",
          ],
          correctIndex: 0,
          explanation: "Working with your champion to reach the economic buyer keeps the relationship intact and lets you answer the decision-maker's concerns directly. Going around the champion risks turning them into a blocker.",
        },
        {
          id: "m3-q4",
          prompt: "Roughly how should talking time be split in a good discovery conversation?",
          options: [
            "The seller talks most, to explain the offer fully",
            "Exactly half each",
            "The seller should not speak at all",
            "The customer talks for about two-thirds of the time",
          ],
          correctIndex: 3,
          explanation: "In discovery your job is to understand. Asking good questions and listening means the customer does most of the talking; you earn the right to propose later.",
        },
      ],
    },

    // MODULE 4
    {
      id: "m4-propose-and-close",
      title: "Proposing, Handling Objections and Closing",
      summary:
        "How to present your solution in the customer's terms, write proposals and quotes that get signed, respond to objections without dropping your price, and ask for the business clearly.",
      lessons: [
        {
          id: "m4-customer-terms",
          title: "Presenting solutions in the customer's terms",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `After discovery, you know what the customer cares about. Presenting well means connecting your offer directly to those concerns, in their language. Most founders do the opposite: they describe their company, their history and every feature, and leave the customer to work out why any of it matters.

A simple way to translate is **feature, so what, proof**. For every feature you mention, say what it means for this customer, then show evidence.`,
            },
            {
              type: "table",
              caption: "Translating features into the customer's terms (Waterkloof Dental)",
              headers: ["Feature (what we do)", "So what (for this customer)", "Proof"],
              rows: [
                ["Same dedicated cleaner every day, with a trained stand-in", "No more Monday no-shows or explaining routines to strangers", "Average cleaner tenure at Siyakhula is over two years"],
                ["Clinical-area training for all staff", "Sterilisation and treatment rooms done correctly, ready for an audit", "Training checklist and references from two other dental practices"],
                ["Supervisor spot-checks twice a week with a photo report", "Mrs Pillay no longer has to inspect the work herself", "Sample report shared in the meeting"],
                ["Move-in deep clean included in the first month", "The new premises open clean, with no gap in service", "Timeline showing the handover over the moving weekend"],
              ],
            },
            {
              type: "text",
              md: `Notice that the left-hand column is what Lerato is proud of, while the middle column is what Mrs Pillay and Dr Venter will actually care about. In the proposal and the meeting, lead with the middle column.

### Use the customer's words

During discovery you wrote down the customer's own phrases: "Monday no-shows", "the online complaint", "not taking the problem with us". Use them. When a customer reads their own words in your proposal, they feel heard, and the proposal reads as a solution to *their* problem rather than a generic offer.`,
            },
            {
              type: "framework",
              title: "Structure of a one-to-three-page proposal",
              intro: "Small-business proposals should be short. A busy decision-maker should grasp the recommendation in a minute.",
              steps: [
                { name: "Your situation", description: "Two or three sentences summarising what you heard: the problem, its impact, and the deadline. This proves you listened." },
                { name: "What we recommend", description: "The solution, framed as outcomes. What will be different?" },
                { name: "Options and investment", description: "Two or three priced options with clear scope (see below). Include what is not included." },
                { name: "Why us", description: "Short, specific proof: references, relevant experience, guarantees. Not your full company history." },
                { name: "Next steps and terms", description: "Exactly what happens if they say yes: start date, onboarding, payment terms, contract length, notice period, and the date the quote is valid until." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Lerato's three options",
              md: `Rather than one take-it-or-leave-it price, Lerato offered three:

| Option | Scope | Monthly |
|---|---|---|
| Essential | Cleaning three days a week, clinical areas daily by practice staff | R11 800 |
| **Standard (recommended)** | Daily cleaning by a dedicated cleaner, clinical-area training, twice-weekly supervisor checks | **R15 000** |
| Premium | Standard plus all hygiene consumables and a quarterly deep clean | R18 500 |

Three options let the customer choose *how* to work with you rather than *whether* to. Most choose the middle; some choose premium, which lifts your average deal size. If budget is tight, Essential gives a way to say yes without you cutting your rate.`,
            },
            {
              type: "scenario",
              title: "The proposal meeting",
              situation: `Lerato meets Mrs Pillay and Dr Venter to walk through the proposal. Dr Venter has ten minutes and opens by saying, "So tell me about your company."`,
              question: "How should Lerato open?",
              options: [
                {
                  text: "Give a full history of Siyakhula: when it started, how many staff, the services offered.",
                  quality: "poor",
                  feedback:
                    "Dr Venter asked, but with ten minutes he cares most about whether his problem will be solved. A long company history uses up the time before the value is clear.",
                },
                {
                  text: "One sentence on Siyakhula, then summarise the practice's problem in their words and the recommended option, and ask whether that matches his view.",
                  quality: "best",
                  feedback:
                    "This answers his question briefly and moves straight to what matters to him: the problem, the solution and the decision. Checking that it matches his view invites him to raise concerns early.",
                },
                {
                  text: "Hand over the price page first, since that is what decision-makers care about.",
                  quality: "ok",
                  feedback:
                    "Price matters, but presented without the context of the problem and outcomes it invites a comparison with cheaper quotes. Lead with value, then price.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Translate every feature into what it means for this customer, then give proof.",
                "Use the customer's own words from discovery in your proposal and meeting.",
                "Keep proposals short: situation, recommendation, options and investment, why us, next steps and terms.",
                "Offer two or three priced options with different scope so the customer chooses how to work with you, not whether to.",
              ],
            },
          ],
        },
        {
          id: "m4-objections",
          title: "Handling objections without caving",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `An objection is not a rejection. It usually means the customer is seriously considering you and has a concern they need resolved before they can say yes. A prospect who is not interested rarely bothers to object; they simply stop replying.

The mistake founders make is answering the objection they *heard* instead of the concern behind it. "It's too expensive" can mean many different things.`,
            },
            {
              type: "framework",
              title: "A four-step approach to any objection",
              steps: [
                { name: "Acknowledge", description: "Show you have heard it and that it is reasonable: \"That's a fair point to raise.\" Never argue or dismiss." },
                { name: "Explore", description: "Ask a question to find the real concern: \"When you say it's more than you expected, is that compared to another quote, or to the budget you have?\"" },
                { name: "Respond", description: "Address the real concern with information, evidence or an adjusted option. Keep it brief." },
                { name: "Confirm", description: "Check whether the response resolves it: \"Does that address the concern, or is there something else?\"" },
              ],
            },
            {
              type: "table",
              caption: "Common objections and what may be behind them",
              headers: ["What they say", "Possible real concern", "A useful exploring question"],
              rows: [
                ["\"It's too expensive.\"", "Comparing with a cheaper quote; no budget; unsure of the value", "\"Too expensive compared with what you pay now, another quote, or what you'd budgeted?\""],
                ["\"We need to think about it.\"", "An unvoiced concern; someone else must agree; low priority", "\"Of course. What's the main thing you'd want to think through?\""],
                ["\"We're happy with our current supplier.\"", "Switching feels risky or awkward", "\"That's good to hear. If there was one thing you'd improve, what would it be?\""],
                ["\"Send me some information.\"", "A polite brush-off, or genuine interest", "\"Happy to. So I send the right thing, what would be most useful to see?\""],
                ["\"You're a small company. What if you can't cope?\"", "Risk of failure; reputation on the line", "\"That's a fair worry. What would reassure you: references, a trial month, a notice period?\""],
              ],
            },
            {
              type: "text",
              md: `### The price objection and the real cost of a discount

The most common objection is price, and the most common founder reaction is to discount. Before you do, look at what a discount does to your margin.

Siyakhula's Standard contract is R15 000 a month. Direct costs (cleaner wages, supervision, consumables, transport) are about 65%, or **R9 750**, leaving a gross margin of **R5 250** a month. A competitor has quoted R12 000. If Lerato matches it for the same scope, her costs do not change, so her margin falls to **R2 250** a month. She would be doing the same work for **57% less** gross profit.`,
            },
            {
              type: "table",
              caption: "What matching a lower quote does to one contract",
              headers: ["", "Standard price", "Matched competitor price"],
              rows: [
                ["Monthly price", "R15 000", "R12 000"],
                ["Direct costs (unchanged)", "R9 750", "R9 750"],
                ["Gross margin per month", "R5 250", "R2 250"],
                ["Gross margin per year", "R63 000", "R27 000"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Change the scope, not the rate",
              md: `When budget is genuinely the issue, reduce what you deliver rather than what you charge for the same work. Offer the Essential option at R11 800 (three days a week), a longer contract term in exchange for a small saving, or remove items such as consumables. This keeps your rate intact and makes the trade-off visible to the customer. See Pricing for Profit for more on the cost of discounts.`,
            },
            {
              type: "scenario",
              title: "\"Your competitor is R3 000 cheaper\"",
              situation: `Dr Venter says: "We've had another quote at R12 000 for daily cleaning. Yours is R15 000. Can you match it?" Lerato knows the competitor uses rotating staff and does not offer clinical-area training.`,
              question: "What is the best response?",
              options: [
                {
                  text: "\"Yes, we can match R12 000 if you sign today.\"",
                  quality: "poor",
                  feedback:
                    "This gives away R3 000 a month (R36 000 a year) of margin on the same work, more than half her gross profit on the contract. It also teaches the customer that her prices are negotiable on demand.",
                },
                {
                  text: "Acknowledge it, ask what is included in the other quote, then compare like with like (dedicated cleaner, clinical training, supervision) against the problems he described. If budget is the issue, offer the Essential option.",
                  quality: "best",
                  feedback:
                    "This follows acknowledge, explore, respond. It links the price difference to the problems the practice wants solved (no-shows, clinical areas, complaints) and offers a lower-scope option rather than a lower rate.",
                },
                {
                  text: "Explain that the competitor's quality is poor and they will regret choosing them.",
                  quality: "poor",
                  feedback:
                    "Criticising a competitor sounds defensive and can offend a buyer who may have used them. Focus on what you do and the customer's needs, and let them draw the comparison.",
                },
                {
                  text: "Offer to meet halfway at R13 500.",
                  quality: "ok",
                  feedback:
                    "Splitting the difference is better than matching, but it still cuts margin by R1 500 a month for the same scope without exploring why the quotes differ. A scope-based option protects the rate better.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "An objection usually signals serious interest; find the real concern before responding.",
                "Acknowledge, explore, respond, confirm.",
                "Work out what a discount does to your gross margin before offering one; it is usually far larger than it looks.",
                "When budget is the real issue, adjust the scope or terms rather than cutting your rate for the same work.",
              ],
            },
          ],
        },
        {
          id: "m4-closing",
          title: "Closing, asking for the business and quotes that get signed",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Many founders do everything well up to the end and then never actually ask. They send the proposal, hope, and wait. Closing does not mean a trick or a pressure line; it means **clearly asking the customer to make a decision** once you have helped them get there.

If your discovery was thorough and you have dealt with their concerns, asking is the natural next step, and customers often appreciate it. Indecision is uncomfortable for them too.`,
            },
            {
              type: "table",
              caption: "Simple, non-pushy ways to ask for the business",
              headers: ["Approach", "Example", "When to use it"],
              rows: [
                ["Direct ask", "\"Based on what we've discussed, would you like to go ahead with the Standard option?\"", "When concerns have been addressed and the fit is clear"],
                ["Next-step ask", "\"Shall I pencil in the move-in deep clean for the weekend of the 15th, so the new premises are ready?\"", "When there is a natural first step linked to their deadline"],
                ["Choice ask", "\"Which option fits best, Standard or Premium?\"", "When you have offered options and they are engaged"],
                ["Check-in ask", "\"Is there anything stopping us from moving ahead?\"", "When you sense hesitation you have not yet heard"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Avoid false urgency",
              md: `"This price is only valid today" or "We only have one slot left" (when you do not) are pressure tactics that damage trust as soon as the customer sees through them. Real urgency is fine: a quote genuinely valid for 30 days because your costs change, or a start date linked to the customer's own move.`,
            },
            {
              type: "text",
              md: `### Quotes and proposals that get signed

A proposal or quote is also a commercial document. Ambiguity causes disputes later, so make sure it states:

- **Scope:** exactly what is included, how often, and what is excluded.
- **Price:** monthly or per-job amount, and whether VAT applies (if you are VAT-registered, show it clearly).
- **Payment terms:** when invoices are issued and when payment is due, for example monthly in advance or within 30 days.
- **Term and notice:** contract length and how either party can end it.
- **Validity:** how long the quote stands.
- **How to accept:** a signature block, a reply email or a purchase order number.

Then follow up on a date you agreed in the meeting, not "whenever". If you hear nothing, follow up twice more over two weeks with something useful each time (an answer to a question, a reference contact), then ask directly whether it is still a priority.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Lerato asks",
              md: `After addressing the price question, Lerato said: "Dr Venter, Mrs Pillay, it sounds like Standard covers the reliability and clinical-area concerns. Shall we go ahead, so I can schedule the move-in deep clean for the weekend of the 15th?" Dr Venter asked for a three-month notice period instead of six. Lerato agreed, since it cost her nothing and lowered his risk. The contract was signed the following week at R15 000 a month.`,
            },
            {
              type: "scenario",
              title: "The silent proposal",
              situation: `Lerato sent a proposal to an optometry group nine days ago. The practice manager said she would "come back next week". There has been no reply to one follow-up email.`,
              question: "What should Lerato do next?",
              options: [
                {
                  text: "Wait. Following up again will seem desperate.",
                  quality: "poor",
                  feedback:
                    "Silence usually means the proposal has slipped down a busy person's list, not that they are annoyed. Waiting lets the opportunity go cold or lets a competitor in.",
                },
                {
                  text: "Phone, mention something useful (a reference from a similar practice), and ask whether there is anything she needs to make a decision, or whether timing has changed.",
                  quality: "best",
                  feedback:
                    "A call with something of value is helpful rather than pushy, and the direct question surfaces any hidden concern or a change in priorities. Either way Lerato learns where the deal really stands.",
                },
                {
                  text: "Email offering 15% off if they sign this week.",
                  quality: "poor",
                  feedback:
                    "Discounting in response to silence gives away margin without knowing the reason for the delay, and teaches the customer that waiting is rewarded.",
                },
                {
                  text: "Send the same proposal again with \"Just checking you received this\".",
                  quality: "ok",
                  feedback:
                    "It is a follow-up, which is better than nothing, but it adds no value and gives the manager no reason to act now. A call with something useful works better.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Closing means clearly asking for a decision once you have helped the customer get there.",
                "Use direct, next-step or choice asks; avoid false urgency.",
                "Quotes must state scope, price, payment terms, term and notice, validity and how to accept.",
                "Follow up on agreed dates, add something useful each time, and ask directly if the deal has stalled.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "A bakery supplier's direct cost on a R10 000 monthly order is R7 000. A customer asks for 15% off the same order. What happens to the supplier's gross margin?",
          options: [
            "It falls by 15%, from R3 000 to R2 550",
            "It stays the same because volume will grow",
            "It falls by 50%, from R3 000 to R1 500",
            "It rises because the customer will be loyal",
          ],
          correctIndex: 2,
          explanation: "15% off R10 000 is R1 500, so price becomes R8 500. Costs stay at R7 000, so margin drops from R3 000 to R1 500: half the gross profit for the same work.",
        },
        {
          id: "m4-q2",
          prompt: "A prospect says, \"We need to think about it.\" Which response best follows the objection approach in this module?",
          options: [
            "\"Of course. What's the main thing you'd want to think through?\"",
            "\"This offer expires today.\"",
            "\"I'll call you every day until you decide.\"",
            "\"No problem, I'll drop the price.\"",
          ],
          correctIndex: 0,
          explanation: "Acknowledge, then explore. \"Think about it\" often hides an unvoiced concern or another decision-maker; a gentle question brings it out so it can be addressed.",
        },
        {
          id: "m4-q3",
          prompt: "Which proposal opening is most likely to engage a busy decision-maker?",
          options: [
            "A page about the company's founding and values",
            "A full list of all services offered",
            "The price table",
            "A short summary of the customer's problem, its impact and deadline, in their own words",
          ],
          correctIndex: 3,
          explanation: "Opening with the customer's situation proves you listened and frames everything that follows as a solution to their problem.",
        },
        {
          id: "m4-q4",
          prompt: "Why offer two or three priced options rather than one price?",
          options: [
            "To confuse the customer into paying more",
            "So the customer chooses how to work with you rather than whether to, and has a way to say yes on a smaller budget without you cutting your rate",
            "Because the law requires it",
            "So you can discount the most expensive option",
          ],
          correctIndex: 1,
          explanation: "Options shift the decision from yes or no to which one, often lift average deal size, and give budget-constrained customers a lower-scope route that protects your rate.",
        },
      ],
    },

    // MODULE 5
    {
      id: "m5-bigger-buyers-and-referrals",
      title: "Bigger Buyers and Lasting Relationships",
      summary:
        "What changes when you sell to large corporates and government in South Africa, from supplier registration and B-BBEE to long payment cycles, and how follow-up, retention and referrals keep the pipeline full.",
      lessons: [
        {
          id: "m5-corporate-government",
          title: "Selling to large corporates and government in SA",
          minutes: 15,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General guidance, not legal or tax advice",
              md: `This lesson describes procurement, B-BBEE and payment rules in general terms, at the time of writing (2026). Rules change and every tender has its own conditions. Read each tender document carefully and consult a B-BBEE verification professional, attorney or registered tax practitioner about your own situation.`,
            },
            {
              type: "text",
              md: `Large corporates and government departments can transform a small business: bigger contracts, longer terms and strong references. They also buy very differently from a dental practice. Decisions involve more people, follow formal processes and take longer. Payment can take longer too. Founders who go in expecting this do well; founders who treat a corporate like a bigger version of a small client often waste months or run out of cash.`,
            },
            {
              type: "table",
              caption: "How buying changes as customers get bigger",
              headers: ["", "Small business customer", "Large corporate", "Government"],
              rows: [
                ["Who decides", "Owner or manager", "Several stakeholders plus procurement", "A formal committee following prescribed rules"],
                ["How they choose", "Conversation, trust, a quote", "Supplier onboarding, three quotes or a request for proposal", "Quotations or public tenders scored on set criteria"],
                ["Paperwork", "Light", "Supplier forms, tax and bank verification, B-BBEE evidence, insurance", "Central Supplier Database registration, tax compliance, B-BBEE evidence, tender forms"],
                ["Time to decide", "Days to weeks", "Weeks to months", "Months"],
                ["Payment", "Often quick", "Often 30 to 90 days after invoice, by their policy", "Rules require prompt payment, but delays happen"],
              ],
            },
            {
              type: "text",
              md: `### Getting ready to sell to government

To do business with government in South Africa, suppliers must register on National Treasury's **Central Supplier Database (CSD)**, at the time of writing. One registration is used by organs of state, rather than registering separately with each department. The CSD verifies your details against other government systems, including SARS for tax compliance and CIPC for company information, so your tax affairs and company records must be in order. Some provinces and municipalities also run their own additional supplier systems. Check the official CSD and treasury websites for current requirements.

Public tenders are usually scored on **price plus preference points** for specific goals set out in each tender, under the Preferential Procurement Policy Framework Act and its regulations. The tender document explains exactly how points are awarded and what evidence you need. Read it line by line: a missing form or expired certificate can disqualify an otherwise excellent bid.

### B-BBEE expectations

Both government and many large corporates look at a supplier's **B-BBEE status**, because their own scorecards credit spending with empowered suppliers. Under the generic codes at the time of writing:

- An **Exempted Micro Enterprise (EME)**, with annual turnover of R10 million or less, can prove its status with a **sworn affidavit**, renewed annually.
- A **Qualifying Small Enterprise (QSE)**, with turnover between R10 million and R50 million, needs a verification certificate, unless it is at least 51% black owned, in which case it can also use an affidavit.

Sector codes can set different thresholds, so check which code applies to you. Affidavit templates are available from the Department of Trade, Industry and Competition (dtic). See Structuring & Registering Your Business for B-BBEE basics.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Corporates buy risk reduction",
              md: `A procurement officer at a large company is rarely rewarded for choosing an exciting small supplier, but can be blamed if that supplier fails. So reduce perceived risk: have your documents ready before anyone asks, offer references from similar clients, show insurance cover, propose a pilot on one site, and be clear about how you will cope with growth or staff absence.`,
            },
            {
              type: "text",
              md: `### The cash flow reality of big contracts

Big contracts can starve a small business of cash, because you pay staff and suppliers long before the customer pays you. National and provincial departments are required by Treasury Regulations to pay suppliers within **30 days of receiving an invoice**, unless a contract says otherwise, but National Treasury's own reports show that late payment still happens. Corporates set their own payment terms, often 30, 60 or even 90 days, and an invoice can be delayed further if it is missing a purchase order number or does not match the order.

Lerato modelled a contract to clean a cluster of public clinics at **R45 000 a month**. Direct costs (mainly wages, paid monthly) would be about 70%, or **R31 500 a month**, leaving a margin of R13 500. If she invoices at the end of month one and the payment arrives 60 days later, she will have paid three months of costs, **R94 500**, before receiving her first R45 000.`,
            },
            {
              type: "table",
              caption: "Cash out before cash in: clinic contract with payment 60 days after invoice",
              headers: ["Month", "Costs paid", "Payment received", "Cumulative cash position"],
              rows: [
                ["1", "R31 500", "R0", "-R31 500"],
                ["2", "R31 500", "R0", "-R63 000"],
                ["3", "R31 500", "R45 000 (month 1 invoice)", "-R49 500"],
                ["4", "R31 500", "R45 000 (month 2 invoice)", "-R36 000"],
              ],
            },
            {
              type: "text",
              md: `Lerato's lowest point is **R63 000 out of pocket** at the end of month two, and she only gets back above zero in month seven, as each later month recovers R13 500 of margin. She needs that working capital available before she signs. Build this into your cash flow forecast (see Cash Flow Survival and Getting Paid: Working Capital) and get every invoice right first time: correct purchase order number, contract reference, banking details and supporting documents.`,
            },
            {
              type: "scenario",
              title: "The property group opportunity",
              situation: `Meridian Property Group (fictional), which manages nine office buildings, invites Siyakhula to quote for common-area cleaning at about R68 000 a month. The supplier pack asks for company registration documents, a tax compliance status, a B-BBEE affidavit or certificate, public liability insurance and three references. Payment terms are 60 days from invoice. Lerato's largest current contract is R18 500.`,
              question: "What is the wisest way for Lerato to approach this?",
              options: [
                {
                  text: "Submit the lowest possible price to beat the bigger competitors, and sort out the paperwork if she wins.",
                  quality: "poor",
                  feedback:
                    "Incomplete supplier packs are usually rejected before price is even considered. Pricing very low on a contract this size, with 60-day terms, could also leave her doing a lot of work for little margin while funding months of wages.",
                },
                {
                  text: "Decline; it is too big for Siyakhula.",
                  quality: "ok",
                  feedback:
                    "Caution is understandable, but declining outright may waste a valuable relationship. There may be a way to start smaller, and preparing the supplier pack is useful for future corporate work anyway.",
                },
                {
                  text: "Prepare the complete supplier pack, model the cash flow for 60-day terms, and propose starting with two or three buildings as a pilot before taking on all nine.",
                  quality: "best",
                  feedback:
                    "This reduces risk for both sides. Meridian gets a low-risk trial; Lerato proves her capability, limits the working capital she has to find and learns how this customer operates before scaling up.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sff-big-buyer-readiness",
              prompt: "If a large corporate or government buyer asked for your supplier documents tomorrow, what would you be missing? How much working capital would a contract three times your largest current one need?",
            },
            {
              type: "takeaways",
              items: [
                "Large corporates and government buy through formal processes, involve more people and take longer to decide and to pay.",
                "Government suppliers must register on the Central Supplier Database and keep tax and company records in order; read every tender document line by line.",
                "B-BBEE status matters to many big buyers; small enterprises can often use a sworn affidavit, depending on turnover and ownership.",
                "Model the cash you will need before payment arrives, and consider a pilot to reduce risk for both sides.",
              ],
            },
          ],
        },
        {
          id: "m5-follow-up-referrals",
          title: "Follow-up, retention and referrals",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The sale is not the end of selling. For most small businesses, especially those with monthly contracts, **keeping and growing existing customers is the cheapest growth available**. A customer you keep for three years is worth far more than one you win and lose in six months, and a happy customer is your best source of new leads.

Five of Siyakhula's 12 clients came through referrals. Those five have also stayed longer, on average, than clients who came from other sources, because they arrived already trusting Lerato.`,
            },
            {
              type: "framework",
              title: "After the sale: four habits",
              steps: [
                { name: "Onboard deliberately", description: "The first 30 days set the tone. Confirm the scope in writing, introduce the people involved, and check in at the end of week one and week four: \"Is everything as you expected?\"" },
                { name: "Review regularly", description: "Every quarter, have a short conversation with each client about what is working and what could be better. Problems raised early are easy to fix; problems discovered at renewal end contracts." },
                { name: "Look for more ways to help", description: "Ask about other sites, other services or upcoming changes. Growth from existing clients usually needs no proposal battle, only good service and a question." },
                { name: "Ask for referrals at the right moment", description: "Ask when the client has just expressed satisfaction, such as after a positive quarterly review or a compliment. Make it specific and easy, as in Module 2." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Lerato's quarterly review",
              md: `At Waterkloof Dental's first quarterly review, Mrs Pillay said the practice had had no complaints since the move and the partners were delighted. Lerato thanked her, then asked: "You mentioned Dr Venter is involved with the regional dental association. Do you think he'd be comfortable introducing us to one or two practices that might be having the problems you had?" Two introductions followed within a month, and one became a client at R16 500 a month.`,
            },
            {
              type: "text",
              md: `### Following up lost deals

Lost deals are not dead. Record the reason, and set a reminder to check in at a sensible time, for example a month before the competitor's contract is likely to end, or three months after a customer chose a cheaper supplier. A short, friendly message ("How is the new arrangement working?") often finds a customer who is now unhappy and remembers you as the professional one who did not push.

### Keep a simple referral and review routine

- Keep a list of clients who have praised you, and who they might know.
- Thank every referrer personally, whether or not the introduction converts.
- If you offer a referral reward, keep it simple and transparent, and consider whether a thank-you gift is more appropriate than cash for corporate clients, whose staff may be bound by gift policies.
- Ask satisfied clients for a written reference or online review you can share with new prospects.`,
            },
            {
              type: "scenario",
              title: "The renewal surprise",
              situation: `A professional office client that has used Siyakhula for two years emails: "Our contract ends next month. We've decided to go out for three quotes." Lerato has not spoken to the office manager in about eight months, as there were no complaints.`,
              question: "What should Lerato do?",
              options: [
                {
                  text: "Call promptly, ask what has prompted the review and what they would like improved, then submit a strong proposal that addresses it. Afterwards, introduce quarterly reviews for every client.",
                  quality: "best",
                  feedback:
                    "Understanding the trigger gives her the best chance of keeping the client, and the quarterly review habit fixes the cause: no regular contact meant no early warning.",
                },
                {
                  text: "Immediately offer a 10% discount to keep the contract.",
                  quality: "poor",
                  feedback:
                    "She does not know why they are reviewing. It may be a new company policy, a service issue or a new manager, none of which a discount necessarily solves. It gives away margin on a guess.",
                },
                {
                  text: "Submit her standard quote like any other bidder.",
                  quality: "ok",
                  feedback:
                    "She will be in the process, but she is wasting her biggest advantage: an existing relationship and knowledge of the site. A conversation first would let her tailor the proposal.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sff-referral-plan",
              prompt: "Which three current customers are most satisfied with your work? For each, who might they introduce you to, and when will you ask?",
            },
            {
              type: "takeaways",
              items: [
                "Keeping and growing existing customers is the cheapest growth for most small businesses.",
                "Onboard deliberately, review every quarter and look for more ways to help.",
                "Ask for referrals when a client has just expressed satisfaction, and make the ask specific and easy.",
                "Revisit lost deals at sensible times; customers often come back to the supplier who did not push.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5-q1",
          prompt: "A small security company wins a corporate contract at R80 000 a month with direct costs of R60 000 a month, invoiced at month end and paid 60 days later. Roughly how much cash must it fund before the first payment arrives?",
          options: [
            "R20 000",
            "R80 000",
            "R60 000",
            "About R180 000 (three months of costs)",
          ],
          correctIndex: 3,
          explanation: "Invoiced at the end of month one and paid 60 days later means payment arrives around the end of month three, by which time three months of costs (3 x R60 000 = R180 000) have been paid.",
        },
        {
          id: "m5-q2",
          prompt: "A founder wants to tender for government work. Which step must come first, according to this module?",
          options: [
            "Register on the Central Supplier Database and make sure tax and company records are in order",
            "Phone the department head to ask for the contract",
            "Price below all competitors",
            "Hire a large sales team",
          ],
          correctIndex: 0,
          explanation: "Government buyers use suppliers registered on the CSD, which checks details against SARS and CIPC. Without registration and compliant records, a bid cannot succeed.",
        },
        {
          id: "m5-q3",
          prompt: "When is the best moment to ask a client for a referral?",
          options: [
            "When sending an overdue invoice reminder",
            "Straight after the client has expressed satisfaction, such as in a positive quarterly review",
            "On the first day of the contract",
            "Only when your pipeline is empty",
          ],
          correctIndex: 1,
          explanation: "Clients are most willing to help just after they have said they are happy. Linking the ask to that moment, and making it specific, greatly improves the response.",
        },
        {
          id: "m5-q4",
          prompt: "A large corporate's procurement team seems hesitant about using a small supplier. What is the most effective response?",
          options: [
            "Emphasise that your prices are the lowest",
            "Tell them small suppliers are more innovative",
            "Reduce perceived risk: have documents ready, offer references and insurance, and propose a pilot",
            "Ask a senior executive to overrule procurement",
          ],
          correctIndex: 2,
          explanation: "Corporate buyers are judged on avoiding supplier failure. Ready documents, references, insurance and a small pilot all reduce the risk they are worried about.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa-q1",
        prompt: "A web designer wants 4 new clients a quarter. 40% of her leads agree to a discovery call, half of discovery calls lead to a proposal, and she wins 50% of proposals. How many leads does she need per quarter?",
        options: ["40", "16", "8", "80"],
        correctIndex: 0,
        explanation: "Lead-to-client conversion is 0.4 x 0.5 x 0.5 = 10%, so 4 wins need 4 / 0.1 = 40 leads. Working backwards by stage: 8 proposals, 16 discovery calls, 40 leads.",
      },
      {
        id: "fa-q2",
        prompt: "An events company's ICP is corporate clients needing 50 to 200-person conferences in Durban. A couple asks for a 30-guest wedding in the Drakensberg. What is the most sensible approach?",
        options: [
          "Accept and discount, since any revenue helps",
          "Understand the request, and either refer it to a wedding specialist or quote with pricing that covers the extra travel and planning",
          "Ignore the enquiry",
          "Change the ICP to include weddings immediately",
        ],
        correctIndex: 1,
        explanation: "The ICP guides focus but is not a ban. Understand the need; refer if it is a poor fit, or price properly for the extra cost. Change the ICP only if a pattern of good-fit customers emerges.",
      },
      {
        id: "fa-q3",
        prompt: "A pipeline shows R400 000 of monthly opportunities, of which R320 000 sits in the Lead stage (5% probability) and R80 000 in Proposal (40%). What does this tell the founder?",
        options: [
          "New business is secure for the next quarter",
          "The proposals should be discounted to close faster",
          "Weighted value is only about R48 000; most value is early-stage, so she needs more discovery conversations now",
          "Leads should be deleted to focus on proposals",
        ],
        correctIndex: 2,
        explanation: "Weighted value = R320 000 x 5% + R80 000 x 40% = R16 000 + R32 000 = R48 000. With most value at the lead stage, she must move more leads into discovery soon.",
      },
      {
        id: "fa-q4",
        prompt: "Early in a discovery call, a prospect says, \"Honestly, our last supplier was a disaster.\" What is the best next move?",
        options: [
          "Agree and move on to your presentation",
          "Criticise the previous supplier to build rapport",
          "Offer a discount to show you are different",
          "Ask, \"What happened?\" and listen, because it likely points to the real buying motive",
        ],
        correctIndex: 3,
        explanation: "Emotional comments usually reveal what matters most to the buyer. Following the thread uncovers the concerns your proposal must address.",
      },
      {
        id: "fa-q5",
        prompt: "A keen contact cannot say who approves spending and says the budget is \"to be decided\". What should you do before writing a detailed proposal?",
        options: [
          "Ask who else is involved and how similar purchases were approved, offer a price range to test budget, and try to involve the decision-maker",
          "Write the detailed proposal immediately to keep momentum",
          "Send a generic price list",
          "Withdraw from the opportunity",
        ],
        correctIndex: 0,
        explanation: "Authority and budget are unknown. Qualifying questions and a range help you judge whether the deal can close, and involving the decision-maker greatly improves your chances.",
      },
      {
        id: "fa-q6",
        prompt: "Which is the best example of presenting a feature in the customer's terms for a practice that complained about Monday no-shows?",
        options: [
          "\"We have been in business for four years.\"",
          "\"We use the same dedicated cleaner every day with a trained stand-in, so you won't have Monday no-shows or need to explain routines to strangers.\"",
          "\"Our cleaners wear branded uniforms.\"",
          "\"We are the most professional company in Tshwane.\"",
        ],
        correctIndex: 1,
        explanation: "This links a feature directly to the customer's stated problem, in their words. The others describe the seller, not what changes for the customer.",
      },
      {
        id: "fa-q7",
        prompt: "A plumbing contractor charges R20 000 for a job with direct costs of R14 000. A client asks for R3 000 off for the same work. What percentage of gross margin is lost?",
        options: ["15%", "30%", "50%", "21%"],
        correctIndex: 2,
        explanation: "Margin falls from R6 000 (R20 000 minus R14 000) to R3 000 (R17 000 minus R14 000). Losing R3 000 of a R6 000 margin is a 50% fall, even though the price fell only 15%.",
      },
      {
        id: "fa-q8",
        prompt: "A prospect says, \"Your price is higher than we budgeted.\" After exploring, you confirm budget really is the constraint and the fit is otherwise good. What is the best response?",
        options: [
          "Cut your rate for the same scope",
          "End the conversation",
          "Insist the price is fair and wait",
          "Offer a lower-scope option or adjusted terms that fit the budget while keeping your rate",
        ],
        correctIndex: 3,
        explanation: "Adjusting scope or terms protects your rate and makes the trade-off visible. Cutting the rate for the same work erodes margin and sets a precedent.",
      },
      {
        id: "fa-q9",
        prompt: "Which closing line is most consistent with helpful, non-pushy selling?",
        options: [
          "\"Shall I book the installation for the 12th so it's done before your audit?\"",
          "\"This price is only available if you sign in the next hour.\"",
          "\"Everyone else has already signed, so you'll be left behind.\"",
          "\"I won't leave until you decide.\"",
        ],
        correctIndex: 0,
        explanation: "A next-step ask linked to the customer's own deadline is a clear, honest request for a decision. The others rely on false urgency or pressure.",
      },
      {
        id: "fa-q10",
        prompt: "A small company with turnover of R6 million, under the generic B-BBEE codes, wants to show its B-BBEE status to a corporate buyer. What would this module suggest?",
        options: [
          "It cannot participate in B-BBEE at all",
          "It must obtain a full verification certificate costing more than its profit",
          "As an EME (turnover of R10 million or less), it can typically use a sworn affidavit, renewed annually, checking any sector code that applies",
          "It should ask the buyer to ignore B-BBEE",
        ],
        correctIndex: 2,
        explanation: "Under the generic codes at the time of writing, an Exempted Micro Enterprise with turnover of R10 million or less can prove its status with an annual sworn affidavit. Sector codes may differ.",
      },
      {
        id: "fa-q11",
        prompt: "A founder wins a large corporate contract with 90-day payment terms. Which action best protects the business?",
        options: [
          "Hope the client pays early",
          "Hire extra staff immediately and worry about cash later",
          "Discount the contract to get paid faster without asking",
          "Model the working capital needed before the first payment, arrange funding for it, and make sure every invoice matches the purchase order",
        ],
        correctIndex: 3,
        explanation: "Long payment terms mean months of costs before cash arrives. Planning and funding that gap, and avoiding invoice rejections, keeps the business solvent while the contract grows.",
      },
      {
        id: "fa-q12",
        prompt: "A two-year client announces it will go out for three quotes at renewal. The founder has had no contact for eight months. What is the most important lesson for the future?",
        options: [
          "Never let contracts come up for renewal",
          "Hold regular (for example quarterly) reviews with every client so concerns surface early",
          "Always quote lowest at renewal",
          "Avoid clients with procurement policies",
        ],
        correctIndex: 1,
        explanation: "Regular reviews give early warning of problems or changes, and are a natural moment to grow the account and ask for referrals. Silence until renewal leaves the client open to competitors.",
      },
    ],
  },
};

export default course;
