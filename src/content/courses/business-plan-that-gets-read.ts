import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * - SARS Tax Compliance Status (TCS) and PIN: a taxpayer requests a TCS on eFiling (or the SARS
 *   Online Query System), receives a PIN and can give it to a third party, who verifies current
 *   compliance status online. Some organisations may still ask for a printed status.
 *   Source: https://www.sars.gov.za/individuals/manage-your-tax-compliance-status/how-to-verify-tax-compliance-status/
 *   and https://www.sars.gov.za/guide-to-the-tax-compliance-status-functionality-on-efiling/
 * - No grant programmes, funder criteria, interest rates, CIPC fees or B-BBEE thresholds are stated.
 *   Funder requirements are taught qualitatively, with learners told to check each funder's own site.
 * - The lean canvas (Ash Maurya) as an adaptation of the Business Model Canvas: attribution only,
 *   not volatile.
 * - The bank repayment of about R14 800 a month on R650 000 over five years is a fictional
 *   indicative quote in the case (it corresponds to roughly 13% a year), not a market rate.
 *
 * RUNNING CASE: Khanya Solar Installations (Pty) Ltd, a fictional Tshwane business founded by
 * Palesa Mahlangu, installing solar and backup power systems for small businesses and homes.
 *   Last financial year: 80 installations x R40 000 average = R3.2 million revenue.
 *   Gross margin 32% (materials and installer wages in cost of sales) = R1 024 000 gross profit.
 *   Overheads R784 000. Operating profit R240 000.
 *   Team: Palesa + one installation team of 3 + 1 admin and sales coordinator (5 people).
 *   One team can complete about 80 installations a year.
 * The ask: R1.2 million = R650 000 vehicle, tools and safety equipment for a second team
 *   + R400 000 stock and working capital + R150 000 training and certification for 3 new installers.
 * Plan year (first full year with two teams): 150 installations x R40 000 = R6.0 million revenue
 *   (capacity 160, 94% utilised). Gross profit 32% = R1 920 000. Overheads R1 380 000
 *   (R784 000 + salesperson R216 000 + vehicle running and insurance R180 000
 *   + depreciation and finance costs R120 000 + marketing R80 000). Operating profit R540 000.
 *   New jobs: 3 installers + 1 sales and quotations person = 4.
 * Funding mix finally used: R650 000 bank asset finance + R400 000 extended supplier credit
 *   from a wholesaler partner + R150 000 enterprise development grant for training.
 */

const course: CourseContent = {
  slug: "business-plan-that-gets-read",
  description: `Most business plans are never read past the first page. They are written once, for a funder, padded with generic market statistics and confident adjectives, then filed and forgotten. That is a waste, because the thinking behind a good plan is one of the most valuable things an owner can do: it forces you to be clear about who you serve, how you win, what it costs and what could go wrong.

**A Business Plan That Gets Read** shows you how to plan in two layers. First, a one-page plan that you keep on your wall and update every month. Second, a funder-ready document, built from the same thinking, that answers the questions banks, grant funders, investors and partners actually ask. We follow a fictional Tshwane solar installation business, Khanya Solar, as its founder turns a scrappy pitch into a plan that wins a mix of funding, and then uses it to run the business.

You will learn the sections every serious plan needs, how to write an executive summary that earns a second page, how to replace adjectives with evidence, and how to tailor one plan for very different readers. The course links closely to Building a Financial Model (for the numbers behind the plan) and Funding Your Business in SA (for the funding landscape). No prior planning experience is needed, but you should have a business or a well-formed idea to apply it to.`,
  outcomes: [
    "Explain why most business plans go unread and what makes funders keep reading",
    "Build and maintain a one-page plan or lean canvas as a living management tool",
    "Write each section of a funder-ready plan, from problem and market to financials, the ask and risks",
    "Write an executive summary that states the opportunity, the evidence and the ask on one page",
    "Replace unsupported claims with evidence that funders find credible",
    "Tailor the same plan for banks, grant funders, investors and partners",
    "Use the plan to set priorities, track progress and make decisions after the funding conversation",
  ],
  audience: [
    "Founders preparing to approach a bank, grant funder, investor or strategic partner",
    "Owners of small businesses who have never written a plan, or whose plan sits in a drawer",
    "Professionals planning to start a business who want to test their thinking on paper first",
    "Business support practitioners and mentors who help entrepreneurs prepare plans",
  ],
  modules: [
    // ------------------------- MODULE 1 -------------------------
    {
      id: "m1-plans-that-work",
      title: "Plans That Get Read, and Plans That Get Used",
      summary:
        "Why most business plans fail their readers, and how a one-page plan or lean canvas gives you a living tool to think with before you write a single funder-ready page.",
      lessons: [
        {
          id: "m1-why-plans-go-unread",
          title: "Why most business plans aren't read",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Picture the person on the other side of the desk. A bank's business banker, a development finance officer or an angel investor may see dozens of plans a month. They are not reading for pleasure. They are looking for reasons to say yes, and, just as quickly, reasons to say no. Most plans give them the second.

Plans go unread for predictable reasons, and none of them is about the quality of the business. They are about the quality of the communication: the plan does not tell the reader what they need to know, in the order they need it, with evidence they can trust.`,
            },
            {
              type: "framework",
              title: "Five reasons plans get put down",
              steps: [
                {
                  name: "The point is buried",
                  description:
                    "Page one is company history and a mission statement. The reader has to dig to page 14 to find out how much money is wanted and what for. Many will not dig.",
                },
                {
                  name: "It is written for nobody in particular",
                  description:
                    "The same document goes to a bank, a grant programme and an investor. Each wants different things, so the plan satisfies none of them.",
                },
                {
                  name: "Adjectives instead of evidence",
                  description:
                    "'Innovative', 'world-class', 'huge demand', 'no competition'. Every plan says this, so it carries no weight. What the reader wants is proof: customers, orders, numbers.",
                },
                {
                  name: "The numbers do not connect",
                  description:
                    "Revenue jumps fivefold with no new staff. The funding requested does not match the spending plan. A reader who finds one inconsistency stops trusting the rest.",
                },
                {
                  name: "Template filler",
                  description:
                    "Pages of national statistics, generic SWOT lists and paragraphs copied from a template. Length signals effort to the writer and padding to the reader.",
                },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Khanya Solar",
              md: `Throughout this course we follow **Khanya Solar Installations (Pty) Ltd**, a fictional business in Tshwane founded by **Palesa Mahlangu**, a qualified electrician. Khanya installs solar and backup power systems for small businesses (clinics, salons, butcheries, small offices) and homes.

Last financial year Khanya completed **80 installations** at an average of **R40 000** each: **R3.2 million** of revenue, a gross margin of 32% and an operating profit of **R240 000**. It has one installation team of three, an admin and sales coordinator, and Palesa. Demand is strong: Palesa turned away or delayed about 40 jobs last year because the single team was fully booked.

Palesa wants **R1.2 million** to set up a second team. Her first attempt at a plan was 38 pages long, opened with the history of solar energy and mentioned the amount she needed on page 31. The bank did not respond.`,
            },
            {
              type: "text",
              md: `**What makes a reader keep going?** The opposite of the five failures: the point up front, a document written for this reader, evidence on every page, numbers that hang together and nothing that does not earn its place. A good plan is usually *shorter* than a bad one. For most small businesses seeking funding, 10 to 20 pages plus appendices is plenty, and many funders now prefer a short plan and a conversation.

There is a second, quieter reason plans go unread: **the owner never reads them again either.** A plan written only to get funding stops being useful the day the funding decision is made. The rest of this module gives you a tool that avoids that trap.`,
            },
            {
              type: "scenario",
              title: "The long plan",
              situation: `Bongani is applying to a development finance institution for a R600 000 loan for his commercial laundry in Gqeberha. A business support consultant has produced a 52-page plan for him, including 11 pages on the South African textile industry and a 4-page SWOT analysis. The funder's application guide asks for a business plan "with clear financial projections and a motivation for the funding".`,
              question: "What should Bongani do before submitting?",
              options: [
                {
                  text: "Submit it as is. A longer plan shows he has done his homework.",
                  quality: "poor",
                  feedback:
                    "Length is not evidence. Eleven pages on the textile industry do not tell the funder whether his laundry can repay R600 000. The reader may skim, miss the key points or conclude that Bongani does not know what matters.",
                },
                {
                  text: "Cut it to a focused plan that leads with the funding motivation, shows his customers, capacity and financial projections, and moves useful background to an appendix.",
                  quality: "best",
                  feedback:
                    "This answers what the funder actually asked for, in the order it matters. Background that genuinely helps can sit in an appendix for anyone who wants it. A shorter, sharper plan respects the reader's time and makes the case easier to approve.",
                },
                {
                  text: "Add a one-page summary to the front but leave the rest unchanged.",
                  quality: "ok",
                  feedback:
                    "A good summary is a big improvement, because many readers will only read that. But the padding remains, and a reader who goes further will still have to dig for the projections and motivation. It is worth doing the full edit.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Funders read quickly, looking for reasons to say yes and reasons to say no.",
                "Plans fail when the point is buried, the audience is unclear, claims lack evidence, numbers do not connect or pages are padded.",
                "Shorter and sharper usually beats longer; 10 to 20 pages plus appendices is enough for most small businesses.",
                "A plan written only for funding stops being useful; you also need a version you will use.",
              ],
            },
          ],
        },
        {
          id: "m1-one-page-plan",
          title: "The one-page plan as a living tool",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Before you write a long plan, write a short one. A **one-page plan** captures the essential logic of the business on a single sheet: who the customer is, what problem you solve, how you reach customers, how you make money, what it costs and how you will know it is working. Because it is short, you can change it in minutes. Because it is on one page, you can see whether the pieces fit together.

One popular format is the **lean canvas**, adapted by Ash Maurya from the Business Model Canvas for early-stage businesses. You do not need to use any particular template. What matters is that every box is filled with specific, testable statements rather than slogans. If you have done From Idea to Validated Business, you will recognise many of these boxes.`,
            },
            {
              type: "framework",
              title: "A one-page plan in nine boxes",
              steps: [
                { name: "Customer segments", description: "Who exactly? Not 'everyone who needs power', but 'small businesses in Tshwane with R5 000 to R20 000 monthly electricity bills that lose trade during outages'." },
                { name: "Problem", description: "The top two or three problems those customers have, in their words, and how they cope today (generators, closing early, losing stock)." },
                { name: "Solution", description: "What you offer that solves the problem. Keep it short and concrete." },
                { name: "Unique value proposition", description: "One sentence on why a customer should choose you over the alternatives, including doing nothing." },
                { name: "Channels", description: "How customers find you and buy: referrals, a wholesaler's installer list, local business associations, a website, sales visits." },
                { name: "Revenue streams", description: "What you charge, how and when: once-off installation, maintenance contracts, financing partners." },
                { name: "Cost structure", description: "Your main costs: materials, installer wages, vehicles, insurance, marketing, your own salary." },
                { name: "Key metrics", description: "The few numbers that tell you whether it is working: quotes issued, conversion rate, installations a month, gross margin, callbacks." },
                { name: "Unfair advantage", description: "Something that is hard to copy: certifications, a supplier relationship, a reputation in a community, exclusive access. Often blank at first, and that is honest." },
              ],
            },
            {
              type: "table",
              caption: "Khanya Solar: one-page plan (extract)",
              headers: ["Box", "Palesa's first draft", "Revised version"],
              rows: [
                ["Customer segments", "Homes and businesses", "Small businesses in Tshwane with R5 000 to R20 000 monthly bills; secondary: middle-income homes"],
                ["Problem", "Load-shedding and high costs", "Lost trading hours and spoiled stock during outages; rising tariffs; noisy, costly generators"],
                ["Unique value proposition", "Best quality solar at the best price", "Installed in two days by a certified team, with a 12-month workmanship guarantee and a 48-hour callback promise"],
                ["Channels", "Social media", "Referrals (55% of last year's jobs), a wholesaler's installer referral list, two business associations"],
                ["Key metrics", "Revenue", "Quotes a month, quote-to-order conversion, installations a month, gross margin per job, callbacks per 10 jobs"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Specific beats impressive",
              md: `Palesa's first draft sounded bigger, but her revised version is far more useful. "Homes and businesses" gives her no guidance on where to spend marketing money. "Small businesses with R5 000 to R20 000 monthly bills" tells her which associations to join, what the typical system size is and what price point to quote. Specific statements can also be **tested**: if her conversion rate is low among homes and high among clinics, she knows where to focus.`,
            },
            {
              type: "text",
              md: `**Keep it alive.** The point of a one-page plan is that it changes. Put it where you will see it. Once a month, spend 30 minutes with it alongside your management accounts and ask three questions:

1. **What have we learnt?** Which assumptions turned out right or wrong this month?
2. **What has changed?** New competitors, a supplier price increase, a customer segment that is growing faster than expected.
3. **What will we do differently?** One or two concrete changes to priorities or spending.

Date each version. Over a year, the sequence of one-page plans becomes a record of how your thinking matured, which is surprisingly persuasive to a funder who asks "how has the business evolved?".`,
            },
            {
              type: "scenario",
              title: "Canvas or full plan first?",
              situation: `Naledi wants to start a mobile physiotherapy service for elderly patients in Bloemfontein. A friend tells her she must write a full 25-page business plan before she does anything else. She has not yet spoken to any care homes or medical aid administrators.`,
              question: "What is the best first step?",
              options: [
                {
                  text: "Write the 25-page plan first, so all her thinking is captured in one place.",
                  quality: "poor",
                  feedback:
                    "A long plan built on untested assumptions takes weeks and will need rewriting once she learns how care homes and medical aids actually work. It also gives a false sense of progress.",
                },
                {
                  text: "Skip planning entirely and start seeing patients to learn as she goes.",
                  quality: "ok",
                  feedback:
                    "Learning by doing is valuable, but starting without any plan risks missing basics such as how she will be paid, what it costs per visit and which segment to target. A one-page plan takes an evening and focuses that learning.",
                },
                {
                  text: "Draft a one-page plan, mark her riskiest assumptions, test them with care homes and administrators, then write a fuller plan when she needs funding.",
                  quality: "best",
                  feedback:
                    "This uses the one-page plan as a thinking tool and directs her effort at what she most needs to learn, such as whether care homes will pay and how quickly. The full plan, when it comes, will be built on evidence rather than guesses.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bp-one-page-draft",
              prompt: "Fill in the nine boxes for your business in one sentence each. Circle the two boxes you are least sure about. What would you need to learn to be confident in them?",
            },
            {
              type: "takeaways",
              items: [
                "Write a one-page plan before a long one; it shows whether the logic fits together.",
                "Fill every box with specific, testable statements rather than slogans.",
                "Review it monthly with your management accounts: what we learnt, what changed, what we will do differently.",
                "Dated versions show a funder how your thinking has matured.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "A funder reads the first page of a plan and still does not know how much money is wanted or what it is for. What is the most likely result?",
          options: [
            "The reader loses interest or forms a poor impression before reaching the key information",
            "The reader will read the whole plan carefully to find it",
            "It does not matter, as long as the financial projections are attached",
            "The funder will assume a standard amount",
          ],
          correctIndex: 0,
          explanation:
            "Busy funders read quickly. Burying the ask makes them work harder and signals that the founder does not know what matters. Put the opportunity, evidence and ask up front.",
        },
        {
          id: "m1q2",
          prompt: "Which customer segment statement is most useful in a one-page plan?",
          options: [
            "Anyone who wants to save money",
            "Homes and businesses in South Africa",
            "Independent pharmacies in Johannesburg's northern suburbs with two to five staff",
            "The mass market",
          ],
          correctIndex: 2,
          explanation:
            "A specific segment tells you where to find customers, what they need and how to price. It can also be tested. Broad statements give no direction.",
        },
        {
          id: "m1q3",
          prompt: "Palesa reviews her one-page plan each month. In March she finds that clinics convert at 60% of quotes and homes at 15%. What is the best use of this finding?",
          options: [
            "Ignore it; the plan is only for funders",
            "Rewrite the full plan immediately and resubmit to every funder",
            "Drop homes completely from the business",
            "Update the customer segment and channel boxes to focus marketing on clinics and test why homes convert poorly",
          ],
          correctIndex: 3,
          explanation:
            "This is the living plan at work: evidence changes priorities. Dropping homes outright may be premature, but shifting focus toward the stronger segment and investigating the weaker one is the sensible next step.",
        },
        {
          id: "m1q4",
          prompt: "Why is the 'unfair advantage' box often left blank in an early one-page plan, and is that a problem?",
          options: [
            "It means the business has failed and should stop",
            "Genuine, hard-to-copy advantages often take time to build; leaving it blank is more honest than inventing one",
            "It should always say 'first mover advantage'",
            "Funders do not care about competitive advantage",
          ],
          correctIndex: 1,
          explanation:
            "Many young businesses do not yet have a defensible advantage. Writing a weak claim like 'passion' or 'first mover' adds nothing. Leaving it blank flags something to build, such as certifications, supplier relationships or a reputation.",
        },
      ],
    },
    // ------------------------- MODULE 2 -------------------------
    {
      id: "m2-funder-ready-sections",
      title: "The Sections of a Funder-Ready Plan",
      summary:
        "What goes in each section of a serious plan, from the problem and the market to the team, the financials, the ask and the risks, and what funders look for in each.",
      lessons: [
        {
          id: "m2-problem-solution-market",
          title: "Problem, solution, market and competition",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A funder-ready plan expands your one-page plan into a document someone else can evaluate without you in the room. The section names vary from template to template, and many funders publish their own. When they do, **use their structure**. When they do not, the sequence below covers what almost every funder wants to know.`,
            },
            {
              type: "table",
              caption: "The sections of a funder-ready plan",
              headers: ["Section", "The question it answers", "Typical length"],
              rows: [
                ["Executive summary", "Why should I keep reading, and what are you asking for?", "1 page"],
                ["Problem", "What pain do customers have, and how do you know?", "Half a page"],
                ["Solution", "What do you offer, and why does it work?", "Half a page to 1 page"],
                ["Market", "How many customers can you realistically reach?", "1 page"],
                ["Competition", "What else can customers do, and why will they choose you?", "1 page"],
                ["Business model", "How do you make money on each sale?", "1 page"],
                ["Go-to-market", "How will customers find you and buy?", "1 page"],
                ["Team", "Why are you the people to do this?", "1 page"],
                ["Operations", "How does the work get done, and can it scale?", "1 page"],
                ["Financials", "What are the numbers, and do they hang together?", "2 to 3 pages plus appendix"],
                ["The ask and use of funds", "How much, for what, and what does the funder get?", "1 page"],
                ["Risks", "What could go wrong, and what will you do about it?", "1 page"],
              ],
            },
            {
              type: "text",
              md: `**Problem.** Describe the customer's pain in concrete terms, ideally in their words, and show how they deal with it today. Palesa writes: "A butchery in Soshanguve we surveyed loses an estimated R4 000 to R6 000 of stock in a bad outage month and runs a petrol generator costing about R3 500 a month in fuel. Of the 24 small business owners we interviewed, 19 said outages cost them trade." That is a problem a reader can feel and check.

**Solution.** Explain what you offer and how it solves the problem, in plain language. Avoid technical detail the reader does not need; put specifications in an appendix. Show any proof that it works: installations completed, customer results, testimonials with permission.

**Market.** Funders want to know the opportunity is big enough to support your plan, and that you understand it realistically. Work from the bottom up: how many customers of your type exist in the area you can serve, how many you can reach, and how many you plan to win. National statistics about the size of an entire industry rarely help; a credible estimate of your reachable market does.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Khanya Solar's market, bottom up",
              md: `Palesa does not quote the national renewable energy market. Instead she estimates her reachable market: small businesses within roughly a 40 km radius of her base that fit her customer profile. She uses business association membership lists, a count of clinics and pharmacies in the area and her own pipeline data. She concludes there are several thousand potential business customers within reach, of whom her plan needs only **150 installations a year**. The reader can see that the plan does not depend on capturing a large share of anything; it depends on Khanya's ability to deliver.`,
            },
            {
              type: "text",
              md: `**Competition.** Never write "we have no competition". Customers always have alternatives: other installers, large national providers, buying a generator, buying a kit and having a cousin install it, or doing nothing. Funders read "no competition" as "the founder has not looked" or "there is no market". Instead, name the categories of alternative (you do not need to name competitors), describe honestly where each is stronger than you, and explain where you win. A simple comparison table is often clearest.`,
            },
            {
              type: "table",
              caption: "Khanya Solar: how customers compare the alternatives",
              headers: ["Alternative", "Where it is stronger", "Where Khanya wins"],
              rows: [
                ["Large national installers", "Brand recognition, financing options", "Faster scheduling for small jobs; owner-led service; local callbacks within 48 hours"],
                ["Informal installers", "Lower price", "Certified electricians, compliance certificates, workmanship guarantee, insurance"],
                ["Petrol or diesel generator", "Low upfront cost", "Lower running costs, no noise or fumes, no fuel runs"],
                ["Do nothing", "No spending", "Customers keep trading during outages; stock losses avoided"],
              ],
            },
            {
              type: "scenario",
              title: "No competition?",
              situation: `Lindiwe is writing a plan for a subscription service that delivers fresh, prepared school lunches to families in Umhlanga. Her draft competition section says: "There is no direct competitor offering this service in our area, so we have a clear first-mover advantage."`,
              question: "How should she improve the section?",
              options: [
                {
                  text: "Keep the claim but add that the market is large enough for others to enter later.",
                  quality: "poor",
                  feedback:
                    "The core claim is still the problem. Families currently solve the lunch problem somehow: parents pack lunches, children buy from the tuck shop, or other caterers serve schools. Ignoring these alternatives suggests she does not understand her customers.",
                },
                {
                  text: "Describe what families do today (pack lunches, tuck shops, other caterers), where each is stronger, and why some families will pay for her service.",
                  quality: "best",
                  feedback:
                    "This shows she understands the real choice customers make. Being honest about where alternatives win (packing a lunch is cheap) makes her claims about where she wins (time saved, nutrition, convenience) more credible.",
                },
                {
                  text: "Remove the competition section, since there is nothing to say.",
                  quality: "ok",
                  feedback:
                    "Removing a weak claim is better than keeping it, but funders expect a competition section and will notice its absence. The alternatives customers use today are the competition, and they deserve a clear analysis.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Use the funder's own structure when they publish one; otherwise follow the standard sequence.",
                "Describe the problem concretely, with evidence from real customers.",
                "Size the market bottom up from the customers you can actually reach.",
                "Never claim 'no competition'; analyse the alternatives honestly and show where you win.",
              ],
            },
          ],
        },
        {
          id: "m2-model-gtm-team-ops",
          title: "Business model, go-to-market, team and operations",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The next four sections explain how the business works day to day. Funders use them to judge whether the numbers in your financials are achievable.

**Business model.** Show how you make money on each sale and what drives profit. For Khanya: average installation of R40 000, gross margin of 32% after materials and installer wages, so about **R12 800 of gross profit per job**. Explain your pricing logic and any recurring revenue (maintenance contracts, for example). If you have studied Unit Economics & Margins or Pricing for Profit, this is where that thinking shows.`,
            },
            {
              type: "text",
              md: `**Go-to-market.** Explain how customers will hear about you, how they buy and what it costs to win them. Be specific about channels and give numbers where you have them. Palesa writes that 55% of last year's jobs came from referrals, 25% from a wholesaler's list of recommended installers and 20% from business association events. She converts about one in three quotes. To reach 150 installations she needs roughly 450 quotes a year, about 38 a month, which is why the plan includes a dedicated sales and quotations person. See Marketing on a Small Budget and Selling for Founders for building this out.

**Team.** Funders often say they back people as much as ideas. Show why your team can execute this plan: relevant experience, qualifications, track record and what each person is responsible for. Be honest about gaps and how you will fill them (a hire, an adviser, a mentor). A small business does not need an impressive board; it needs evidence that the people doing the work can do it.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Khanya Solar's team section (extract)",
              md: `**Palesa Mahlangu, founder and MD.** Qualified electrician with eight years in commercial electrical installation before founding Khanya. Leads sales to business customers and signs off every system design.

**Thabo Khoza, installation team lead.** Six years' installation experience, has led 140 installations for Khanya. Will train and supervise the second team for its first three months.

**Gap:** financial management. Khanya uses an external bookkeeper monthly and has engaged an accountant to review the financial projections in this plan. Palesa is completing a short course in financial modelling.`,
            },
            {
              type: "text",
              md: `**Operations.** Explain how the work gets done: suppliers, premises, equipment, processes, quality control and capacity. The most important question here is **can it scale?** Show what limits your output today and how the plan addresses it.

For Khanya, the bottleneck is clear: one team completes about 80 installations a year, and it is fully booked. A second team takes capacity to about **160 a year**. The plan targets 150, about 94% of capacity, which is ambitious but leaves a small buffer for weather, callbacks and training. Palesa also explains her quality process (a compliance checklist on every job, photos, a customer sign-off) and her supplier relationship with a wholesaler that holds stock for her.`,
            },
            {
              type: "scenario",
              title: "The team gap",
              situation: `Sipho is seeking investment for a software platform that helps small transport operators manage bookings. He is a strong developer with no sales experience. His draft team section lists only his own technical qualifications and describes him as "a visionary leader with a passion for transport".`,
              question: "What is the best way to strengthen the team section?",
              options: [
                {
                  text: "Name the sales gap honestly and show how it will be filled: a planned hire funded by the raise, an adviser from the transport industry and his own sales results so far.",
                  quality: "best",
                  feedback:
                    "Investors know no founder has every skill. Naming the gap and showing a credible plan to fill it builds trust, and any early sales he has made himself are strong evidence. Replacing the adjectives with facts makes the section far stronger.",
                },
                {
                  text: "Add a list of well-known business people he has met at events as 'advisers'.",
                  quality: "poor",
                  feedback:
                    "Listing people who have not agreed to advise him is misleading, and investors often check. If discovered, it destroys credibility across the whole plan.",
                },
                {
                  text: "Strengthen the language: 'dynamic, results-driven founder with deep industry insight'.",
                  quality: "ok",
                  feedback:
                    "Stronger adjectives do not address the gap the reader will spot immediately: who will sell? Evidence and a clear plan are what persuade, not description.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The business model section shows how each sale makes money; give gross profit per sale.",
                "Go-to-market should link channels, conversion rates and the activity needed to hit your sales targets.",
                "Show why your team can execute, name the gaps honestly and explain how you will fill them.",
                "Operations must answer 'can it scale?': show the bottleneck and how the plan addresses it.",
              ],
            },
          ],
        },
        {
          id: "m2-financials-ask-risks",
          title: "Financials, the ask and risks",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `These three sections are where funders spend the most time, and where they look hardest for inconsistencies. The financials must agree with everything you have said in the rest of the plan; the ask must agree with the financials; and the risks section shows whether you have thought about what happens if the financials turn out wrong.

**Financials.** Include historical results (at least the last full year, if you have trading history), forecasts for two to three years, and the key assumptions behind them. Show the income statement, cash flow and balance sheet, monthly for the first year if possible. Put the detail in an appendix and summarise the headline figures in the body. The numbers should come from a proper driver-based model; the course Building a Financial Model shows how to build one.`,
            },
            {
              type: "table",
              caption: "Khanya Solar: headline financials",
              headers: ["Measure", "Last year (actual)", "Plan year (forecast)", "Basis"],
              rows: [
                ["Installation teams", "1", "2", "Second team from month 1, funded by the ask"],
                ["Installations", "80", "150", "Capacity about 80 per team; 94% utilisation"],
                ["Average value per installation", "R40 000", "R40 000", "Held flat; no price increase assumed"],
                ["Revenue", "R3 200 000", "R6 000 000", "Installations x average value"],
                ["Gross profit (32%)", "R1 024 000", "R1 920 000", "Materials and installer wages in cost of sales"],
                ["Overheads", "(R784 000)", "(R1 380 000)", "Adds salesperson, vehicle costs, depreciation and finance costs, marketing"],
                ["Operating profit", "R240 000", "R540 000", ""],
                ["People employed", "5", "9", "3 installers and 1 sales and quotations person added"],
              ],
            },
            {
              type: "text",
              md: `Notice how the financials tie back to earlier sections. The 150 installations come from the capacity in the operations section. The extra overheads match the hires in the go-to-market section. The 32% margin matches the business model section. A reader can follow the logic from start to finish, which is exactly what builds confidence.

**The ask and use of funds.** State exactly how much you need, what it will be spent on, when, and what the funder gets in return. Make sure the total adds up and matches the cash flow forecast.`,
            },
            {
              type: "table",
              caption: "Khanya Solar: use of funds",
              headers: ["Item", "Amount", "Timing", "Why"],
              rows: [
                ["Vehicle, tools and safety equipment for second team", "R650 000", "Month 1", "Capacity: doubles installation output"],
                ["Stock and working capital", "R400 000", "Months 1 to 3", "Customers pay a deposit, materials are bought up front, balance paid on completion"],
                ["Training and certification for 3 new installers", "R150 000", "Months 1 to 3", "Safety and compliance; supervised by the team lead"],
                ["**Total**", "**R1 200 000**", "", ""],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Your plan is a representation to the funder",
              md: `This course is general education, not legal or tax advice. Funders rely on what you tell them, and many loan and grant agreements include warranties that the information you provided is true and complete. Never overstate customers, orders, team members, advisers or results. Funders will usually ask for supporting documents, which commonly include company registration documents, recent financial statements, bank statements, proof of tax compliance (for example, a SARS Tax Compliance Status PIN, which lets a third party check your current status online) and identity documents. Requirements differ by funder, so check each funder's own checklist, and ask an accountant or attorney if you are unsure what you are committing to.`,
            },
            {
              type: "text",
              md: `**Risks.** Every business has risks, and funders know it. A plan that lists no risks is not believed. A plan that lists risks with practical mitigations shows a founder who thinks ahead. Focus on the few risks that could seriously affect the plan, not a generic list.`,
            },
            {
              type: "table",
              caption: "Khanya Solar: key risks and mitigations",
              headers: ["Risk", "Effect on the plan", "Mitigation"],
              rows: [
                ["Demand falls if outages ease", "Fewer quotes and installations", "Shift messaging to tariff savings; grow maintenance contracts; second team can be paused before the vehicle is fully used"],
                ["Second team underperforms", "Fewer installations, more callbacks", "Team lead supervises first three months; installations per team tracked weekly"],
                ["Panel and battery prices rise", "Lower margin on quoted jobs", "Quotes valid for 14 days; supplier price updates reviewed weekly"],
                ["Late payment by business customers", "Cash squeeze", "50% deposit before installation; balance due on sign-off"],
                ["Key person dependency on Palesa", "Sales and design bottleneck", "Sales and quotations hire; system design templates for standard jobs"],
              ],
            },
            {
              type: "scenario",
              title: "The numbers don't match",
              situation: `Reviewing her draft, Palesa notices that her ask is R1.2 million, but her cash flow forecast only shows R900 000 of spending on the second team, because she forgot to include the working capital. Her plan is due at the bank on Monday.`,
              question: "What should she do?",
              options: [
                {
                  text: "Submit as is; the bank will probably not notice a R300 000 difference.",
                  quality: "poor",
                  feedback:
                    "Banks check exactly this. An ask that does not match the cash flow suggests either careless preparation or an attempt to borrow more than is needed. Either way, it damages trust.",
                },
                {
                  text: "Reduce the ask to R900 000 to match the forecast.",
                  quality: "ok",
                  feedback:
                    "This makes the numbers consistent, but it would leave Khanya short of the working capital it genuinely needs, because materials are bought before the balance is paid. Under-raising is a common cause of cash crises after funding.",
                },
                {
                  text: "Update the cash flow forecast to include the R400 000 of stock and working capital, check that the total now reconciles to R1.2 million, and only then submit.",
                  quality: "best",
                  feedback:
                    "The working capital need is real, so the right fix is to model it properly. A consistent plan, even if submitted a day later, is far more likely to succeed than one with an obvious mismatch.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Financials must agree with every other section; funders look hard for inconsistencies.",
                "Show history, forecasts and key assumptions, with detail in an appendix and headlines in the body.",
                "The ask states how much, for what, when and what the funder gets; it must reconcile to the cash flow.",
                "List the few risks that really matter, each with a practical mitigation; never overstate anything.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "Which market sizing approach is most credible for a small catering business in Mbombela?",
          options: [
            "The total value of the South African food services industry",
            "The total population of Mpumalanga",
            "A percentage share of the global catering market",
            "The number of offices, schools and event venues within its delivery area, the share it can reach and the number it plans to win",
          ],
          correctIndex: 3,
          explanation:
            "Bottom-up sizing based on customers the business can actually reach is far more credible than large top-down figures, which say nothing about the business's ability to win customers.",
        },
        {
          id: "m2q2",
          prompt: "A plan's operations section says one team can complete 80 jobs a year. The financials forecast 220 jobs with two teams. What should a funder conclude?",
          options: [
            "The plan is ambitious, which is a good sign",
            "The financials are inconsistent with the operations section; capacity of about 160 jobs cannot deliver 220",
            "The operations section is probably out of date",
            "Capacity does not matter if demand is strong",
          ],
          correctIndex: 1,
          explanation:
            "Two teams at about 80 jobs each gives roughly 160. Forecasting 220 without more capacity is an inconsistency that undermines trust in the whole plan.",
        },
        {
          id: "m2q3",
          prompt: "Which risk section is most likely to build a funder's confidence?",
          options: [
            "The four or five risks that could seriously affect the plan, each with a practical mitigation",
            "A statement that the business has no significant risks",
            "A generic list of 25 risks copied from a template",
            "Risks described only in the appendix",
          ],
          correctIndex: 0,
          explanation:
            "Funders know every business has risks. A focused list with real mitigations shows the founder understands the business and has a plan. 'No risks' is not believed, and generic lists show little thought.",
        },
        {
          id: "m2q4",
          prompt: "Khanya earns R40 000 per installation at a 32% gross margin. What gross profit does each installation contribute?",
          options: ["R27 200", "R32 000", "R12 800", "R8 000"],
          correctIndex: 2,
          explanation:
            "R40 000 x 32% = R12 800. The remaining R27 200 covers materials and installer wages. Showing gross profit per sale is a core part of the business model section.",
        },
      ],
    },
    // ------------------------- MODULE 3 -------------------------
    {
      id: "m3-writing-to-be-read",
      title: "Writing It So It Gets Read",
      summary:
        "How to write an executive summary that earns a second page, and how to replace adjectives with evidence throughout the plan.",
      lessons: [
        {
          id: "m3-executive-summary",
          title: "Writing the executive summary",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The executive summary is the most important page in your plan. Many funders read it first and decide on the strength of it whether to read anything else. Some never read anything else. It is not an introduction; it is the **whole plan in miniature**, written so that someone who reads only this page understands the opportunity, believes it and knows what you are asking for.

**Write it last.** You cannot summarise a plan you have not finished thinking through. But put it first, and give it more editing time than any other page.`,
            },
            {
              type: "framework",
              title: "A one-page executive summary in seven parts",
              steps: [
                { name: "The headline", description: "One or two sentences: what the business does, for whom, and what you are asking for. The reader should know the ask in the first paragraph." },
                { name: "The problem and the opportunity", description: "The customer pain, with one strong piece of evidence." },
                { name: "The solution and why you win", description: "What you offer and your main advantage over the alternatives." },
                { name: "Traction", description: "Proof that it works: customers, revenue, growth, repeat business, orders in hand. This is often the most persuasive paragraph." },
                { name: "The plan", description: "What you will do with the funding and what it will achieve, in numbers." },
                { name: "The team", description: "One or two sentences on why you are the people to do it." },
                { name: "The ask", description: "Amount, use of funds, and what the funder gets: repayment terms sought, equity offered, or outcomes delivered." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Khanya Solar: executive summary (opening paragraphs)",
              md: `**Khanya Solar Installations installs solar and backup power systems for small businesses in Tshwane. We are seeking R1.2 million to set up a second installation team, which will take annual revenue from R3.2 million to a forecast R6.0 million and create four new jobs.**

Small businesses lose trading hours and spoiled stock during power outages and face rising electricity costs. Of 24 small business owners we interviewed, 19 said outages cost them trade. Our certified team installs a system in two days, with a 12-month workmanship guarantee and a 48-hour callback promise.

Last year we completed 80 installations for R3.2 million of revenue and R240 000 of operating profit. 55% of our work came from referrals. Our single team is fully booked, and we delayed or turned away about 40 jobs. We hold signed quotes worth R1.1 million for the next quarter.`,
            },
            {
              type: "text",
              md: `Look at what that opening does. In three short paragraphs, the reader knows what the business is, how much it wants, what the money will achieve, why customers buy, that the business already works and that demand exceeds supply. There is not a single adjective doing work that a fact could do instead.

**Common executive summary mistakes:**

- **Starting with history or mission.** "Founded in 2019 with a passion for clean energy..." delays the point. Put history in the company background, if anywhere.
- **Leaving out the ask.** The single most common omission. Say the amount in the first paragraph.
- **Teasing.** "Read on to discover our unique approach" is marketing copy, not a summary. Summaries reveal; they do not tease.
- **Different numbers.** If the summary says R6.0 million and the financials say R5.8 million, the reader stops trusting both.
- **Two pages long.** Keep it to one. If it does not fit, you have not decided what matters most.`,
            },
            {
              type: "scenario",
              title: "Which opening line?",
              situation: `Ayesha runs a small food manufacturing business in Cape Town producing frozen samoosas and pies for corner shops and caterers. She is applying to a bank for an R800 000 loan for a blast freezer and packaging machine. She has three draft opening lines for her executive summary.`,
              question: "Which opening is best?",
              options: [
                {
                  text: "\"Our family has been making traditional food for three generations, and our passion for quality is at the heart of everything we do.\"",
                  quality: "poor",
                  feedback:
                    "Warm and genuine, but it tells the bank nothing it needs: what the business sells, to whom, how much it wants or why. Heritage can feature later as part of the story.",
                },
                {
                  text: "\"Ayesha's Kitchen supplies frozen savouries to 64 corner shops and caterers in Cape Town. We are seeking an R800 000 loan for a blast freezer and packaging machine that will double our production capacity, which is currently fully used.\"",
                  quality: "best",
                  feedback:
                    "In two sentences the bank knows what the business does, that it has real customers, how much is wanted, what for, and why: demand exceeds capacity. Everything that follows can support these points.",
                },
                {
                  text: "\"South Africa's frozen food market is growing rapidly, presenting an exciting opportunity for innovative producers.\"",
                  quality: "ok",
                  feedback:
                    "Market context is relevant, but it is generic and says nothing about Ayesha's business specifically. It could open any frozen food plan. A bank needs to know about this business and this loan first.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bp-headline",
              prompt: "Write the first two sentences of your executive summary: what you do, for whom, how much you are asking for and what it will achieve. Can a stranger understand your business from those two sentences alone?",
            },
            {
              type: "takeaways",
              items: [
                "The executive summary is the whole plan in miniature; many funders read only this page.",
                "Write it last, put it first, keep it to one page.",
                "State the ask in the first paragraph and lead with traction wherever you have it.",
                "Avoid history-first openings, teasers and numbers that differ from the body of the plan.",
              ],
            },
          ],
        },
        {
          id: "m3-evidence-over-adjectives",
          title: "Evidence over adjectives",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Every plan claims to be innovative, customer-focused and run by a passionate team. Because every plan says it, the words carry no information. What separates a credible plan is **evidence**: facts the reader can check, numbers that show scale and examples that make a claim concrete.

A useful test for any sentence in your plan: *could a competitor write exactly the same sentence about their business?* If yes, it is not doing any work. Replace it with something only you can say.`,
            },
            {
              type: "table",
              caption: "Turning claims into evidence",
              headers: ["Adjective claim", "Evidence version"],
              rows: [
                ["We offer excellent customer service", "We return 94% of callback requests within 48 hours, and 55% of last year's jobs came from referrals"],
                ["There is huge demand for our product", "We delayed or turned away about 40 jobs last year and hold R1.1 million of signed quotes for next quarter"],
                ["We have an experienced team", "Our team lead has completed 140 installations; our founder spent eight years in commercial electrical work"],
                ["Our prices are competitive", "Our average system costs R40 000; three recent comparable quotes our customers shared ranged from R38 000 to R46 000"],
                ["We are growing fast", "Installations rose from 52 to 80 in a year, while our team stayed the same size"],
              ],
            },
            {
              type: "framework",
              title: "The evidence ladder",
              intro: "Not all evidence is equal. Climb as high as you can, and say honestly where you are.",
              steps: [
                { name: "Paying customers and repeat orders", description: "The strongest evidence: people have paid, and keep paying. Revenue history, customer counts, retention." },
                { name: "Signed commitments", description: "Signed orders, contracts, deposits, letters of intent from named customers or partners." },
                { name: "Pilots and trials", description: "Results from a small test: conversion rates, customer feedback, usage data." },
                { name: "Structured customer research", description: "Interviews or surveys with your target customers, with the questions and numbers reported honestly." },
                { name: "Third-party data", description: "Industry reports, official statistics, trade association data. Useful for context, weak as proof of your own demand." },
                { name: "Opinion and belief", description: "'We believe', 'we expect'. Fine for clearly labelled assumptions; never a substitute for the levels above." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Cite sources and use real numbers carefully",
              md: `When you use third-party figures, name the source and date in a footnote or appendix so a funder can check them, and prefer official or industry sources over unsourced articles. When you quote customer research, give the sample size: "19 of 24 owners" is credible; "most customers" is not. Round sensibly, and never invent precision: "about 40 jobs" is honest if you did not keep exact records.`,
            },
            {
              type: "text",
              md: `**Evidence also includes honesty.** If you have no revenue yet, say so, and show the best evidence you have instead: pilot results, signed letters of intent, a waiting list. A funder who discovers that a "growing customer base" is three friends will not read anything else charitably. A plan that says "we have run a three-month pilot with 12 paying customers, 10 of whom renewed" is modest and persuasive.

**Use visuals sparingly and well.** A simple chart of monthly installations, a photo of a completed job or a one-line table of key metrics can say more than a page of text. Avoid decorative graphics, stock photos and complex charts that need explaining. See Storytelling with Data for presenting numbers clearly.`,
            },
            {
              type: "scenario",
              title: "Proving demand without revenue",
              situation: `Karabo is launching a refurbished laptop subscription for university students in Makhanda. He has no revenue yet. His plan says "There is massive demand from students, who are desperate for affordable laptops." A grant funder has asked for evidence of demand.`,
              question: "Which evidence would most strengthen his plan?",
              options: [
                {
                  text: "National statistics on the number of university students in South Africa.",
                  quality: "ok",
                  feedback:
                    "This provides context for the market's size but says nothing about whether students in Makhanda will pay for his service. It sits low on the evidence ladder.",
                },
                {
                  text: "A stronger statement: 'Students overwhelmingly want this service.'",
                  quality: "poor",
                  feedback:
                    "Changing the adjectives does not change the evidence. The funder has specifically asked for proof, and a stronger claim without support will weaken his credibility.",
                },
                {
                  text: "Results of a two-week pre-sale: 85 students paid a R200 refundable deposit, plus interview findings from 30 students with the questions he asked.",
                  quality: "best",
                  feedback:
                    "A refundable deposit is a real commitment, high on the evidence ladder, and the interviews add context. This shows real demand at a real price, which is exactly what the funder asked for.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "If a competitor could write the same sentence, it is not doing any work; replace it with evidence.",
                "Climb the evidence ladder: paying customers, signed commitments, pilots, research, third-party data, opinion.",
                "Cite sources, give sample sizes and never invent precision or overstate.",
                "Honest, modest evidence is more persuasive than confident claims.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "When should you write the executive summary, and where should it go?",
          options: [
            "Write it first and put it last",
            "Write it first and put it first",
            "Write it last, once the plan is complete, and put it first",
            "It is optional for small businesses",
          ],
          correctIndex: 2,
          explanation:
            "You can only summarise a plan whose thinking is finished, so write it last. Put it first because many funders read it first, and some read only that page.",
        },
        {
          id: "m3q2",
          prompt: "Which sentence is the strongest evidence of demand?",
          options: [
            "We hold R450 000 of signed orders from 12 named customers for delivery next quarter",
            "Our product is unique and customers love it",
            "Industry reports show strong growth in our sector",
            "We believe demand will be very high",
          ],
          correctIndex: 0,
          explanation:
            "Signed orders from named customers are high on the evidence ladder: real commitments that a funder can verify. Industry growth is context; belief and adjectives are not evidence.",
        },
        {
          id: "m3q3",
          prompt: "An executive summary states forecast revenue of R6.0 million, while the financial section shows R5.4 million. What is the main risk?",
          options: [
            "The funder will use the higher figure",
            "The funder will stop trusting both figures and question the care taken over the rest of the plan",
            "None, as long as the summary is shorter than one page",
            "The funder will average the two",
          ],
          correctIndex: 1,
          explanation:
            "Inconsistencies are one of the fastest ways to lose a reader's confidence. Every number in the summary must match the body of the plan exactly.",
        },
        {
          id: "m3q4",
          prompt: "Apply the 'could a competitor write this?' test. Which sentence passes?",
          options: [
            "We are committed to excellence in everything we do",
            "We put the customer first",
            "Our passionate team delivers innovative solutions",
            "Our average delivery time in Durban fell from five days to two after we opened our Pinetown depot in March",
          ],
          correctIndex: 3,
          explanation:
            "Only the last sentence is specific to this business and could be checked. The others could appear in any plan and carry no information.",
        },
      ],
    },
    // ------------------------- MODULE 4 -------------------------
    {
      id: "m4-tailoring-and-using",
      title: "Tailoring the Plan and Using It",
      summary:
        "How to adapt one plan for banks, grant funders, investors and partners, how to use the plan to run the business after the funding decision, and the mistakes to avoid.",
      lessons: [
        {
          id: "m4-tailoring-for-readers",
          title: "Tailoring for banks, grant funders, investors and partners",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Different funders ask different questions because they get paid back in different ways. A bank is repaid from your cash flow, with interest. A grant funder is not repaid at all; it wants a purpose achieved. An investor is repaid from the growth in value of its shares. A partner, such as a supplier or a large customer, wants a commercial relationship that works for it. **The facts of your business stay the same; the emphasis, order and detail change.** For more on each type of funding and how it works in South Africa, see Funding Your Business in SA.`,
            },
            {
              type: "table",
              caption: "What each reader cares about most",
              headers: ["Reader", "Core question", "Lead with", "Watch out for"],
              rows: [
                ["Bank or lender", "Can you repay, even if things go wrong?", "Trading history, cash flow forecast, repayment affordability, security", "Optimistic forecasts with no worst case; thin trading history"],
                ["Grant or development funder", "Will this money achieve our purpose, and will the business last?", "Fit with the funder's mandate, outcomes (jobs, skills, inclusion), sustainability after the grant", "Ignoring the funder's criteria; plans that need permanent subsidy"],
                ["Equity investor", "Can this grow big enough to give us a strong return?", "Size of opportunity, traction, unit economics, team, growth plan, exit thinking", "Small, stable lifestyle businesses pitched as high-growth ventures"],
                ["Strategic partner", "What is in it for us, and can you deliver?", "Mutual benefit, volumes, reliability, references, how you will work together", "One-sided proposals; overpromising on volumes"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Khanya Solar tailors one plan for three readers",
              md: `After the bank's first silence, Palesa splits her R1.2 million need into three parts and approaches each with a tailored version of the same plan.

- **Bank: R650 000 asset finance** for the vehicle and equipment. She leads with three years of trading history, the cash flow forecast and affordability: the bank's indicative quote works out at about R14 800 a month (about R178 000 a year) over five years. Her forecast shows cash from operations before finance costs of about R660 000 at 150 installations, and still about R276 000, roughly 1.5 times the annual repayments, if installations fall to 120. The vehicle itself is security.
- **Wholesaler partner: R400 000 of extended supplier credit**, so she can buy stock for both teams. She leads with her purchase history with the wholesaler, the volume increase it will gain (purchases roughly doubling) and her payment record.
- **Enterprise development grant: R150 000** for training three young installers. She leads with the fit to the programme's purpose: four new jobs, three of them for young people, and accredited training. She shows how the jobs are sustained by the business's own revenue after the grant.

The core plan is identical. The executive summary, the order of sections and the level of detail differ for each.`,
            },
            {
              type: "framework",
              title: "Tailoring without rewriting",
              steps: [
                { name: "Keep a master plan", description: "One complete, consistent plan with all sections, the full financials and appendices. This is the single source of truth." },
                { name: "Rewrite the executive summary for each reader", description: "Lead with what that reader cares about most, and state the specific ask to them." },
                { name: "Reorder and resize sections", description: "Move the reader's priority sections forward and expand them; shorten others. A bank version expands the cash flow; an investor version expands the market and growth plan." },
                { name: "Follow the funder's template and criteria", description: "If a funder publishes a template, a checklist or scoring criteria, use them exactly. Address every criterion explicitly, in its order and language." },
                { name: "Keep the numbers identical", description: "Different emphasis, same facts. If a funder could compare two versions and find different numbers, you have a credibility problem." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Check each funder's current criteria yourself",
              md: `Grant programmes, development finance products and bank lending criteria change regularly, and they open and close. Before you apply, read the funder's own website and application guide for current eligibility, required documents and deadlines. Be cautious of anyone who charges an upfront fee to "guarantee" funding.`,
            },
            {
              type: "scenario",
              title: "One plan, one investor",
              situation: `Mandla owns a profitable, stable plumbing business in Polokwane with six staff and steady 8% annual growth. He wants R500 000 to open a second branch. A friend suggests sending his plan to an angel investor network that backs high-growth businesses.`,
              question: "What is the best advice?",
              options: [
                {
                  text: "Pitch the business as a future national franchise with a 100-branch target to attract the investors.",
                  quality: "poor",
                  feedback:
                    "Inflating ambition to fit a funder is misleading and usually transparent to experienced investors. If he takes the money, he would be committed to a strategy he does not believe in.",
                },
                {
                  text: "Send the plan to the angel network as it is; investors will see it is a good business.",
                  quality: "ok",
                  feedback:
                    "It is a good business, but angel investors typically need high growth to justify the risk of equity. A stable, steady business is often a better fit for debt, which also lets Mandla keep full ownership. The plan may simply not fit this audience.",
                },
                {
                  text: "Recognise that a stable, profitable business is usually a better fit for a bank or asset finance, and tailor the plan to show repayment ability from the existing branch's cash flow.",
                  quality: "best",
                  feedback:
                    "Matching the business to the right funder is the first step in tailoring. Mandla's strengths, trading history and steady profit, are exactly what lenders want. He keeps his shares and presents his business honestly.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Banks want repayment ability, grant funders want purpose and sustainability, investors want growth and return, partners want mutual benefit.",
                "Keep one master plan; tailor the executive summary, section order and detail for each reader.",
                "Follow each funder's template and criteria exactly, and check them on the funder's own site.",
                "Match the business to the right kind of funder rather than reshaping the business to fit the funder.",
              ],
            },
          ],
        },
        {
          id: "m4-running-the-business",
          title: "Using the plan to run the business",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The funding decision is not the end of the plan's life; it is the start of its most useful phase. A plan describes what you intend to do, what it will cost and what you expect to happen. That makes it a **yardstick**: every month you can compare what actually happened with what you said would happen, and decide what to change.

Funders increasingly expect this too. Lenders and grant funders often require regular progress reports, and investors expect monthly or quarterly updates. A founder who already runs the business against the plan finds reporting easy.`,
            },
            {
              type: "framework",
              title: "Turning the plan into a management rhythm",
              steps: [
                { name: "Pick five to eight key metrics", description: "From your one-page plan and financials: for Khanya, quotes issued, conversion rate, installations per team, gross margin per job, callbacks per 10 jobs, cash balance." },
                { name: "Set monthly targets from the plan", description: "Break annual targets into months, allowing for seasonality and ramp-up. A new team will not be at full speed in month one." },
                { name: "Review actual versus plan monthly", description: "Spend an hour with your management accounts and metrics. Note the biggest variances and their causes." },
                { name: "Decide and act", description: "Each variance leads to a decision: carry on, adjust, or change the plan. Record what you decided." },
                { name: "Update the one-page plan quarterly", description: "Reflect what you have learnt. Update the forecast if the assumptions have changed materially." },
              ],
            },
            {
              type: "table",
              caption: "Khanya Solar: plan versus actual, first quarter with two teams",
              headers: ["Metric", "Plan (Q1)", "Actual (Q1)", "Palesa's decision"],
              rows: [
                ["Quotes issued", "114", "126", "On track; keep sales effort"],
                ["Conversion rate", "33%", "26%", "Investigate: new salesperson quoting homes outside the target segment"],
                ["Installations", "34", "33", "Second team ramping up as expected"],
                ["Gross margin", "32%", "29%", "Battery prices up; reprice quotes, shorten quote validity"],
                ["Callbacks per 10 jobs", "0.5", "1.2", "Team lead to spend two more weeks with second team"],
              ],
            },
            {
              type: "text",
              md: `Look at what this simple table does. Installations are almost on plan, so a quick glance at revenue would suggest all is well. But conversion and margin are both slipping, and callbacks are high. Each has a clear cause and a clear action. Without the plan as a yardstick, Palesa might not have noticed until the cash ran short.

**Tell your funders early.** If results are running behind plan, tell your bank, grant officer or investors before they find out, with your explanation and your response. Funders are far more forgiving of a founder who reports problems promptly with a plan than of one who goes quiet. For a deeper treatment of monthly reviews, see Budgeting & Planning.`,
            },
            {
              type: "scenario",
              title: "Behind plan in month four",
              situation: `Four months after receiving the bank finance and grant, Khanya's installations are 15% behind plan because one installer from the new team resigned. Cash is still positive, but the grant agreement requires a quarterly progress report next week, including jobs created.`,
              question: "What should Palesa do?",
              options: [
                {
                  text: "Report honestly: the position, the cause, the replacement hire under way and the revised timing, and offer to discuss it with the grant officer.",
                  quality: "best",
                  feedback:
                    "Prompt, honest reporting with a clear response preserves trust, which matters for this grant and for any future funding. Grant officers deal with setbacks all the time; what concerns them is surprises and silence.",
                },
                {
                  text: "Report the jobs as created, since she intends to fill the vacancy soon.",
                  quality: "poor",
                  feedback:
                    "Reporting a job that does not currently exist is a misrepresentation and may breach the grant agreement. If discovered, it could lead to repayment demands and damage her reputation with other funders.",
                },
                {
                  text: "Submit the report with minimal detail and hope the next quarter catches up.",
                  quality: "ok",
                  feedback:
                    "This avoids an outright misstatement, but vague reporting invites questions and erodes trust. Being specific about the problem and the fix is more professional and usually better received.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "After funding, the plan becomes a yardstick for monthly reviews of actual against plan.",
                "Track five to eight key metrics with monthly targets that allow for ramp-up.",
                "Turn every significant variance into a decision, and record it.",
                "Report problems to funders early and honestly, with your response.",
              ],
            },
          ],
        },
        {
          id: "m4-common-mistakes",
          title: "Common mistakes and a final check",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Most weak plans fail in the same handful of ways. Running through this list before you submit will catch the problems funders spot most often.`,
            },
            {
              type: "table",
              caption: "Common business plan mistakes",
              headers: ["Mistake", "Why it hurts", "The fix"],
              rows: [
                ["Burying the ask", "The reader does not know what you want", "State the amount and use in the first paragraph of the summary"],
                ["One plan for every funder", "It satisfies none of them", "Master plan plus tailored summary and emphasis"],
                ["Hockey-stick forecasts", "Growth with no matching capacity or costs is not believed", "Build forecasts from drivers; show capacity and hiring"],
                ["Founder's salary left out", "The business looks viable only because the owner works for free", "Include a market-related salary"],
                ["Asking for too little", "Funding runs out before the plan delivers; you must go back for more", "Include working capital and a buffer; check with the cash flow"],
                ["Copied templates and filler", "Signals low effort and hides the real content", "Cut anything a competitor could also have written"],
                ["Inconsistent numbers", "One mismatch undermines trust in everything", "Every number in the text must come from the model"],
                ["No risks, or generic risks", "Looks naive or careless", "The few real risks, each with a mitigation"],
                ["Overstating facts", "Can breach funding agreements and destroys credibility", "Report only what you can support with documents"],
              ],
            },
            {
              type: "framework",
              title: "The final check before you submit",
              steps: [
                { name: "The two-minute test", description: "Give the executive summary to someone who does not know the business. After two minutes, can they say what you do, for whom, how much you want and why it will work?" },
                { name: "The numbers test", description: "Tick every number in the text against the financial model. Check that the ask equals the use of funds and appears in the cash flow." },
                { name: "The criteria test", description: "For a funder with published criteria, check that every criterion is addressed explicitly and every required document is attached." },
                { name: "The evidence test", description: "Highlight every claim. Is each one backed by a number, a source or an example? Delete or support the rest." },
                { name: "The read-aloud test", description: "Read it aloud. Cut jargon, long sentences and anything you would not say to the funder's face. See Business Writing & Email for plain writing techniques." },
              ],
            },
            {
              type: "scenario",
              title: "The final review",
              situation: `Palesa's mentor reads the bank version of her plan the night before submission and says: "It's good, but your risks section has twelve generic risks like 'economic downturn' and 'competition', and nothing about what happens if your second team underperforms, which is the main thing the bank is funding."`,
              question: "What is the best response?",
              options: [
                {
                  text: "Leave it; a longer risk list shows she has been thorough.",
                  quality: "poor",
                  feedback:
                    "A long generic list suggests a template, not thought. The bank is funding a second team, so the risk that matters most to it is missing. That is exactly what a credit analyst will notice.",
                },
                {
                  text: "Replace the generic list with the four or five risks that truly affect the plan, starting with second-team performance, each with a specific mitigation.",
                  quality: "best",
                  feedback:
                    "This focuses the bank on the real risks and shows Palesa has already thought about how to manage them, including supervision by the team lead and weekly tracking. It strengthens the case for the loan.",
                },
                {
                  text: "Add second-team performance as the thirteenth risk.",
                  quality: "ok",
                  feedback:
                    "Adding the missing risk is an improvement, but burying it at the end of a generic list hides the most important point. Fewer, more relevant risks, with the key one first, read far better.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bp-next-steps",
              prompt: "Which two mistakes from the list are most likely to appear in your own plan? What specific change will you make to avoid each one?",
            },
            {
              type: "takeaways",
              items: [
                "Most weak plans fail in the same ways: buried asks, one-size-fits-all, hockey sticks, inconsistencies, filler and overstatement.",
                "Run the two-minute, numbers, criteria, evidence and read-aloud tests before submitting.",
                "Ask someone who does not know the business to review the summary.",
                "A plan that gets read is short, specific, consistent, evidenced and written for its reader.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "A business seeks a bank loan for new equipment. Which part of the plan should be expanded and moved forward?",
          options: [
            "The size of the global market",
            "Trading history, the cash flow forecast and the ability to make repayments, including in a worse case",
            "The exit strategy for shareholders",
            "The founder's long-term vision",
          ],
          correctIndex: 1,
          explanation:
            "Banks are repaid from cash flow, so they focus on trading history, affordability and resilience. Exit strategy matters to investors, not lenders.",
        },
        {
          id: "m4q2",
          prompt: "A founder sends a bank version and an investor version of her plan to a funder who does both lending and investing. The two show different revenue forecasts. What is the problem?",
          options: [
            "There is no problem; each version is tailored",
            "The investor version should always show lower numbers",
            "The bank version should always show higher numbers",
            "Tailoring should change emphasis and order, not facts; different numbers undermine credibility",
          ],
          correctIndex: 3,
          explanation:
            "Tailoring adjusts the summary, section order and detail. The underlying facts and numbers must be identical in every version.",
        },
        {
          id: "m4q3",
          prompt: "In Khanya's first quarter, installations are on plan but conversion has fallen from 33% to 26%. What is the main value of tracking this metric?",
          options: [
            "It proves the plan was wrong and should be abandoned",
            "It has no value as long as installations are on plan",
            "It gives early warning of a problem that revenue alone would not yet show, so Palesa can act",
            "It only matters to the bank",
          ],
          correctIndex: 2,
          explanation:
            "Lower conversion means more quotes are needed for the same jobs, and future installations will suffer if the cause is not fixed. Leading indicators like conversion warn earlier than revenue.",
        },
        {
          id: "m4q4",
          prompt: "A founder asks for exactly the cost of new equipment, with nothing for stock or working capital, to keep the ask small. What is the main risk?",
          options: [
            "Running short of cash after funding, because the extra activity needs working capital before customers pay",
            "The funder will reject the application for being too small",
            "There is no risk; a smaller ask is always better",
            "The equipment will cost less than expected",
          ],
          correctIndex: 0,
          explanation:
            "Growth usually ties up cash in stock and debtors. Under-raising is a common cause of post-funding cash crises and forces an awkward return to the funder. The cash flow forecast shows the true need.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "A founder's plan opens with three pages of company history and states the funding amount on page 22. What is the most important single change?",
        options: [
          "Add more history to show experience",
          "Add a table of contents",
          "Move the history to the appendix and leave the rest unchanged",
          "Write a one-page executive summary that states the business, the evidence and the ask in the first paragraph",
        ],
        correctIndex: 3,
        explanation:
          "Many funders read only the executive summary. Putting the ask and the key evidence at the very start gives the plan a chance of being read further.",
      },
      {
        id: "fq2",
        prompt: "A founder's one-page plan lists the customer segment as 'everyone'. Why is this a problem?",
        options: [
          "Funders prefer small markets",
          "It gives no direction for marketing, pricing or product decisions, and cannot be tested",
          "It is too long for the box",
          "It suggests the founder is too modest",
        ],
        correctIndex: 1,
        explanation:
          "A specific segment tells you where to find customers and what they need, and lets you measure whether you are winning them. 'Everyone' does none of that.",
      },
      {
        id: "fq3",
        prompt: "Which statement in a competition section is most credible?",
        options: [
          "Customers can use informal providers, which are cheaper, or larger firms with stronger brands; we win on speed, certification and our callback guarantee",
          "We have no competition",
          "Our competitors are all poor quality",
          "Competition is not relevant because our product is unique",
        ],
        correctIndex: 0,
        explanation:
          "An honest description of alternatives, where they are stronger and where you win, shows you understand the customer's real choice. Dismissive claims are not believed.",
      },
      {
        id: "fq4",
        prompt: "A plan forecasts that a café with 30 seats will serve 900 customers a day. What should a reviewer check first?",
        options: [
          "The café's colour scheme",
          "Whether the tax rate is correct",
          "Whether the forecast is consistent with capacity in the operations section: seats, opening hours and table turns",
          "The founder's qualifications",
        ],
        correctIndex: 2,
        explanation:
          "900 customers a day with 30 seats implies 30 table turns a day, which is implausible for most cafés. Revenue must be consistent with operational capacity.",
      },
      {
        id: "fq5",
        prompt: "Which of the following is the strongest evidence of demand for a new product?",
        options: [
          "A national industry report forecasting sector growth",
          "The founder's belief that the product will sell well",
          "Positive comments from friends and family",
          "Fifty customers paying a deposit in a two-week pre-sale",
        ],
        correctIndex: 3,
        explanation:
          "Customers paying money, even a deposit, sits high on the evidence ladder. Industry reports are context; belief and friendly comments are not evidence of real demand.",
      },
      {
        id: "fq6",
        prompt: "A grant funder's mandate is to create jobs for young people in townships. Which version of the plan best fits?",
        options: [
          "One that leads with how the funding creates specific youth jobs and shows how the business sustains them after the grant",
          "One that leads with the exit strategy and expected valuation",
          "The same version sent to the bank",
          "One that leads with the security available for a loan",
        ],
        correctIndex: 0,
        explanation:
          "Grant funders want their purpose achieved and the result to last. Tailoring means leading with fit to the mandate and sustainability, while keeping the facts identical.",
      },
      {
        id: "fq7",
        prompt: "An owner of a steady, profitable business with modest growth wants R400 000 for new equipment and to keep full ownership. Which funder is usually the best fit?",
        options: [
          "A venture capital fund backing high-growth start-ups",
          "An angel investor seeking a large return on exit",
          "A bank or asset finance provider, using trading history and cash flow to show repayment ability",
          "Selling a 30% stake to a competitor",
        ],
        correctIndex: 2,
        explanation:
          "Steady profit and trading history are what lenders look for, and debt lets the owner keep full ownership. Equity investors typically need high growth to justify the risk.",
      },
      {
        id: "fq8",
        prompt: "In a plan, the use of funds totals R1.2 million but the cash flow forecast shows only R950 000 of related spending. What should the founder do?",
        options: [
          "Submit; small differences are normal",
          "Find and fix the missing items so the use of funds and cash flow reconcile before submitting",
          "Reduce the ask to R950 000 without checking why",
          "Remove the cash flow forecast",
        ],
        correctIndex: 1,
        explanation:
          "The ask must reconcile to the cash flow. The gap may be a genuine need (such as working capital) left out of the forecast, so the right step is to find and fix it, not to cut the ask blindly.",
      },
      {
        id: "fq9",
        prompt: "Which risk section would most reassure a lender funding a second delivery vehicle?",
        options: [
          "A focused list led by the risk that the extra vehicle does not generate enough work, with mitigations such as signed contracts and the option to sell the vehicle",
          "A statement that the business is low risk",
          "Fifteen generic risks from a template",
          "No risk section, to keep the plan short",
        ],
        correctIndex: 0,
        explanation:
          "The lender's main concern is whether the vehicle pays for itself. Addressing that risk first, with concrete mitigations, shows the founder understands what the lender is funding.",
      },
      {
        id: "fq10",
        prompt: "Six months after funding, a founder's sales are 20% behind plan. What is the best approach to the funder?",
        options: [
          "Wait until results recover before reporting",
          "Report the jobs and sales as planned, to avoid worrying the funder",
          "Report promptly and honestly, with the cause and the corrective actions, and offer to discuss",
          "Stop sending reports",
        ],
        correctIndex: 2,
        explanation:
          "Funders are much more forgiving of prompt, honest reporting with a plan than of silence or surprises. Misreporting can breach the funding agreement.",
      },
      {
        id: "fq11",
        prompt: "A founder writes: 'Our team is passionate, dynamic and highly experienced.' Which rewrite is most effective?",
        options: [
          "Our team is extremely passionate and very dynamic",
          "Our operations lead ran a 40-person distribution centre for six years; our founder has sold to 120 retail customers",
          "We have a world-class team",
          "Our team's experience speaks for itself",
        ],
        correctIndex: 1,
        explanation:
          "Specific, checkable facts about experience replace adjectives that any plan could contain. They pass the 'could a competitor write this?' test.",
      },
      {
        id: "fq12",
        prompt: "After funding, how should a founder use the one-page plan and the full plan?",
        options: [
          "File them; their job is done",
          "Rewrite the full plan monthly",
          "Only use them when applying for more funding",
          "Track key metrics against plan targets monthly, act on variances and update the one-page plan as she learns",
        ],
        correctIndex: 3,
        explanation:
          "The plan becomes a yardstick for running the business. Monthly reviews of actual against plan turn variances into decisions, and the one-page plan evolves as assumptions are tested.",
      },
    ],
  },
};

export default course;
