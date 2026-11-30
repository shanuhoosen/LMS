import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (checked November 2026; the lead should have these professionally reviewed)
 * 1. CIPC private company registration fee: R125 without a reserved name, R175 including a
 *    R50 electronic name reservation. Name reservation fees are non-refundable.
 *    Source: https://www.cipc.co.za (fees page: "Each name reservation application costs R50",
 *    "R125 for a private company"); https://www.bizportal.gov.za/files/company_reg_guide.pdf
 *    NOTE: a Government Gazette fee notice (gov.za GN 1296 of 2018) shows columns of R50/R52,
 *    so a small increase may apply. Verified (CIPC site), confirm current figure.
 * 2. Name reservation valid for six months. Source: BizPortal guide (above) and secondary
 *    guides. Verified (secondary).
 * 3. Company with no reserved name: registration number becomes its name. Source: secondary
 *    guides citing CIPC. Verified (secondary).
 * 4. Annual return due within 30 business days after the anniversary of incorporation. Fee for
 *    turnover R1 million to under R10 million: R450 on time, R600 late; under R1 million: R100 on
 *    time. Source: CIPC fee table as reproduced by https://www.clearcomply.co.za/blog/cipc-annual-return-fees-south-africa-2026
 *    and https://elyforma.com/blog/company-annual-returns-guide-2026 . Verified (secondary
 *    reproductions of the CIPC table), confirm on cipc.co.za.
 * 5. Deregistration process starts when two or more successive annual returns are outstanding.
 *    Source: CIPC presentation at https://www.sars.gov.za/smme-webinar-deregistration_cipc_06032025
 *    Verified.
 * 6. Beneficial ownership: individuals who directly or indirectly own or control 5% or more must
 *    be disclosed; filed with/before the annual return; new companies (incorporated after
 *    24 May 2023) within 10 business days of incorporation; since 1 July 2024 an annual return
 *    cannot be filed without the securities register and BO information. Source:
 *    https://www.cliffedekkerhofmeyr.com (BO alerts Feb and June 2024); https://taxnews.ey.com/news/2023-1255
 *    Verified (law firm summaries of CIPC notices).
 * 7. Minimum directors: private company 1, non-profit company 3 (Companies Act 71 of 2008
 *    s66(2)). Source: Moore SA Directors Guide 2023. Verified (secondary).
 * 8. Directors' duties: s76 (good faith, proper purpose, best interests, care skill and diligence,
 *    business judgement protection in s76(4)); s77 personal liability; s22 reckless trading.
 *    Source: https://www.acts.co.za/Companies_Act_2008/76_standards_of_directors_conduct and
 *    CDH Directors Guide. s76 and s77 verified; s22 content UNVERIFIED (stated qualitatively only).
 * 9. Company income tax 27% (years of assessment ending on or after 31 March 2023, unchanged in
 *    Budget 2026); dividends tax 20%. Source: https://www.sars.gov.za/tax-rates/income-tax/companies-trusts-and-small-business-corporations-sbc/
 *    and https://www.sars.gov.za/tax-rates/income-tax/interest-and-dividends/ . Verified.
 * 10. B-BBEE generic codes: EME annual turnover R10 million or less; QSE R10 million to R50 million;
 *    above R50 million = generic enterprise needing a SANAS-accredited verification. Sector codes
 *    can set different thresholds. EME 100% black owned = Level 1 (135%), at least 51% = Level 2
 *    (125%), otherwise Level 4; QSEs at least 51% black owned may use a sworn affidavit; others need
 *    verification. Affidavit templates free on the dtic site; misrepresentation is a criminal offence.
 *    Source: https://www.gov.za/sites/default/files/gcis_document/201905/42496gen306.pdf (2019
 *    amendment); https://www.gov.za/sites/default/files/gcis_document/201409/36928gen1019.pdf ;
 *    https://www.rsm.global/southafrica/insights/legal-insights/determining-validity-sworn-affidavit-b-bbee-compliance
 *    Verified.
 * 11. SARS auto-generates an income tax reference number for CIPC-registered companies; compulsory VAT
 *    registration threshold R2.3 million from 1 April 2026 (up from R1 million, subject to Parliament).
 *    Source: https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/ and
 *    https://www.sars.gov.za/faq/what-is-the-new-threshold-for-vat-registration/ . Verified.
 * 12. B-BBEE affidavits renewed annually (QSE affidavit "on an annual basis", gazette 36928). Verified.
 * 13. Not stated deliberately (could not verify): personal income tax brackets, turnover tax and SBC
 *    rates, municipal business licence fees, sector licence fees, CIPC MOI filing fees for
 *    non-standard MOIs. Taught qualitatively and referred to official sites.
 *
 * Running case: Mzansi Lunchbox, a fictional Pretoria corporate lunch delivery business.
 *   Founder Nomsa Khumalo traded as a sole proprietor: year to 28 Feb 2026 revenue R380 000,
 *   profit R95 000. Co-founder Thabo Molefe joins on operations and lends R60 000 (shareholder loan).
 *   Mzansi Lunchbox (Pty) Ltd: registration R175 (R125 + R50 name reservation).
 *   1 000 shares: Nomsa 640, Thabo 360. Thabo's 360 vest 10 per month over 36 months with a
 *   12-month cliff (120 at the cliff). If he leaves at month 20: 200 vested, 160 unvested.
 *   Year 1 plan: revenue R1.44 million (R120 000 a month); profit before tax R300 000;
 *   company tax 27% = R81 000; after-tax R219 000; if all paid as dividends, dividends tax 20%
 *   = R43 800; shareholders receive R175 200. Nomsa's 64% = R112 128, Thabo's 36% = R63 072.
 *   Annual return band: R1 million to under R10 million (R450 on time).
 *   B-BBEE: turnover under R10 million = EME; 100% black owned = Level 1 via sworn affidavit.
 *   Key client: Highridge Financial Services (fictional), R30 000 a month contract.
 */

const course: CourseContent = {
  slug: "structuring-and-registering",
  description: `The structure you choose for your business decides who is liable when something goes wrong, how your profits are taxed, how much admin you carry, and whether banks, funders and corporate customers take you seriously. Most founders make this choice in a hurry, often by copying a friend or accepting whatever an online agent suggests. Some get away with it. Others discover years later that a missing shareholder agreement, a forgotten annual return or a careless equity split has cost them far more than the time it would have taken to get it right.

**Structuring & Registering Your Business** walks you through the decisions in the order you will meet them. You will compare a sole proprietorship, a partnership, a private company and a non-profit company on liability, tax, admin, credibility and funding. You will see how a company is registered with CIPC, what a Memorandum of Incorporation does, and which filings keep the company alive. You will learn what being a director actually requires of you, what belongs in a shareholder agreement, how to split equity with a co-founder fairly, and what B-BBEE means for a small business whose customers ask for a certificate.

We follow one fictional business throughout: Mzansi Lunchbox, a Pretoria corporate lunch delivery business that grows from a side hustle into a two-founder company. Every figure in the case reconciles, from the registration fees to the share split. This is general education, not legal or tax advice, but by the end you will know which questions to ask, which decisions are yours to make, and when to bring in an attorney or tax practitioner.`,
  outcomes: [
    "Compare a sole proprietorship, partnership, private company and non-profit company on liability, tax, admin, credibility and funding, and choose the right one for your stage",
    "Register a private company with CIPC, including name reservation, and explain what the Memorandum of Incorporation does",
    "Keep a company compliant with annual returns and beneficial ownership filings, and avoid deregistration",
    "Explain directors' duties under the Companies Act in plain terms and recognise when you could become personally liable",
    "Draft the key terms of a shareholder agreement, including vesting, deadlock and exit clauses, and agree a fair co-founder equity split",
    "List the registrations a new business needs after CIPC: bank account, SARS, municipal and sector licences",
    "Explain B-BBEE basics for small businesses, including EME and QSE thresholds and sworn affidavits",
  ],
  audience: [
    "Side-hustlers who are starting to earn real money and wonder whether it is time to register a company",
    "First-time founders about to start a business, alone or with co-founders",
    "Owners of an existing company who registered quickly and want to check that their paperwork and agreements are sound",
    "Professionals planning to leave employment to start a business in the next year or two",
  ],
  modules: [
    //  MODULE 1 
    {
      id: "m1-choosing-a-structure",
      title: "Choosing Your Structure",
      summary:
        "The four main ways to run a business in South Africa, compared honestly on liability, tax, admin, credibility and funding, and how to choose the one that fits where you are now.",
      lessons: [
        {
          id: "m1-four-structures",
          title: "The four main structures",
          minutes: 12,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General education, not legal or tax advice",
              md: `This course explains how business structures, registration and B-BBEE generally work in South Africa. It is not legal or tax advice, and the rules, fees and thresholds change. Before you make a decision that matters for your business, consult a registered tax practitioner, an attorney or an accountant who can look at your specific situation. Where we quote a fee, rate or threshold, we say it was correct at the time of writing (2026) and tell you where to check the current figure.`,
            },
            {
              type: "text",
              md: `When you start trading, you are already using a structure, whether you chose it or not. If you sell cupcakes to colleagues, design logos on weekends or fix laptops for neighbours, you are a **sole proprietor** the moment you take money for it. Nothing needs to be registered for that to be true. The question is not whether you have a structure, but whether the one you have still fits.

South African small businesses mostly use four structures:

- **Sole proprietorship.** You and the business are the same legal person. You earn the income, you own the assets, you owe the debts. There is no separate registration with CIPC, although you still have tax obligations.
- **Partnership.** Two or more people (up to a limit) carry on business together for profit, sharing the profits. Like a sole proprietorship, a partnership is not a separate legal person from its partners for most purposes. Each partner can be liable for the partnership's debts.
- **Private company, (Pty) Ltd.** A separate legal person registered with the Companies and Intellectual Property Commission (CIPC) under the Companies Act 71 of 2008. The company owns its assets, signs its contracts and owes its debts. You own shares in it and may be a director of it, but you are not it.
- **Non-profit company (NPC).** Also registered with CIPC, but formed for a public benefit or another non-profit object. It has no shareholders who can receive profits; any surplus must go back into its objects.

You may also hear about close corporations (CCs). New CCs can no longer be registered under the current Companies Act, although existing ones can continue. If you are starting today, a CC is not an option.`,
            },
            {
              type: "table",
              caption: "The four structures at a glance",
              headers: ["Structure", "Separate legal person?", "Registered with CIPC?", "Who carries the debts?"],
              rows: [
                ["Sole proprietorship", "No", "No", "You, personally"],
                ["Partnership", "No (for most purposes)", "No", "The partners, personally and often jointly"],
                ["Private company (Pty) Ltd", "Yes", "Yes", "The company (with exceptions covered in Module 3)"],
                ["Non-profit company (NPC)", "Yes", "Yes", "The company"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Mzansi Lunchbox",
              md: `Throughout this course we follow **Nomsa Khumalo**, a former office manager in Pretoria. In 2024 she started delivering healthy lunches to two office parks near her home. By the year to **28 February 2026**, her side hustle had brought in **R380 000** in revenue and about **R95 000** in profit, all as a sole proprietor trading as "Mzansi Lunchbox".

Now three things are happening at once. A large corporate client, **Highridge Financial Services**, wants a **R30 000 a month** contract but asks for a company registration number and a B-BBEE certificate. Nomsa's friend **Thabo Molefe**, who runs logistics for a courier firm, wants to join her full time and is willing to lend the business **R60 000** for a second delivery vehicle deposit. And Nomsa has started to worry about what would happen if a customer got food poisoning. Over the next four modules she will make each decision you are about to make.`,
            },
            {
              type: "scenario",
              title: "What is Nomsa right now?",
              situation: `Nomsa has never filled in a form at CIPC. She invoices customers in the name "Mzansi Lunchbox", has a separate personal bank account she uses only for the business, and declares the profit on her personal tax return. A friend tells her: "You're not really a business until you register a company."`,
              question: "Which statement best describes Nomsa's legal position?",
              options: [
                {
                  text: "She is not legally running a business, because nothing has been registered with CIPC.",
                  quality: "poor",
                  feedback: "Registration with CIPC creates a company, but you do not need a company to run a business. Nomsa has been carrying on a business as a sole proprietor since she first sold a lunch for profit, and she has tax obligations on that income.",
                },
                {
                  text: "She is a sole proprietor: she and the business are the same legal person, so the contracts, income and debts are all hers personally.",
                  quality: "best",
                  feedback: "Correct. A trading name and a dedicated bank account are good habits, but they do not create a separate legal person. Every contract Nomsa signs as Mzansi Lunchbox is a contract with Nomsa herself, and every debt is hers.",
                },
                {
                  text: "She is effectively a company already, because she uses a business name and a separate bank account.",
                  quality: "poor",
                  feedback: "A business name and a separate account do not make a company. Only registration with CIPC creates a company, which is a separate legal person. Until then, Nomsa personally carries all the business's obligations.",
                },
                {
                  text: "She is in a partnership with her customers, because they share in the business.",
                  quality: "poor",
                  feedback: "A partnership requires two or more people carrying on business together and sharing profits. Customers buy from Nomsa; they do not share her profits, so there is no partnership.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "You become a sole proprietor the moment you trade for profit; no registration is needed for that.",
                "Sole proprietorships and partnerships are not separate legal persons; companies and NPCs are.",
                "A private company (Pty) Ltd is the usual choice for a business that wants to grow, raise money or work with corporates.",
                "New close corporations can no longer be registered, so they are not an option for a new business.",
              ],
            },
          ],
        },
        {
          id: "m1-trade-offs",
          title: "Liability, tax, admin, credibility and funding",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Each structure is a bundle of trade-offs. No structure is best in general; each is best for a particular stage and purpose. Five factors matter most to a small business.

**1. Liability.** In a sole proprietorship or partnership, the business's debts are your debts. If a supplier sues or a customer wins a damages claim, your house, car and savings are within reach. A company is a separate legal person, so its creditors can generally claim only against the company's assets. This "limited liability" is the main reason founders incorporate. It is not absolute: directors can be held personally liable for reckless trading or breaching their duties, and banks often ask founders to sign personal suretyships for company loans, which puts you back on the hook for that debt.

**2. Tax.** A sole proprietor's profit is added to their other income and taxed at personal income tax rates, which rise as income rises. A company pays company income tax on its taxable profit, at a flat **27%** at the time of writing (2026). When a company pays out profits to shareholders as dividends, **dividends tax of 20%** is generally withheld. Owners can also draw a salary from the company, which is a deductible expense for the company and taxed in the owner's hands through PAYE. Special regimes, such as the small business corporation rates and turnover tax, may apply to qualifying small businesses. Check the current rates on sars.gov.za, and see the course SA Tax for Small Business for detail.

**3. Admin and cost.** A sole proprietorship has the least admin. A company must be registered, must file an annual return every year, must keep a securities register and beneficial ownership records, must keep proper accounting records and minutes, and must register for tax separately from you. Expect to pay an accountant for annual financial statements and the company tax return.

**4. Credibility.** Many corporates, government departments and larger customers will only contract with a registered entity. Highridge Financial Services is typical: its procurement system needs a company registration number. A "(Pty) Ltd" after your name signals permanence.

**5. Funding.** Investors buy shares, so they need a company. Many grant and development funders require a registered entity. Banks will lend to sole proprietors, but usually against your personal credit record and assets.`,
            },
            {
              type: "table",
              caption: "Trade-offs compared",
              headers: ["Factor", "Sole proprietor", "Partnership", "Private company", "Non-profit company"],
              rows: [
                ["Liability", "Unlimited, personal", "Unlimited, personal, often for partners' acts too", "Limited to the company, with exceptions", "Limited to the company"],
                ["Tax on profit", "Personal income tax rates", "Each partner taxed on their share at personal rates", "Company tax (27% in 2026), then dividends tax (20%) on distributions", "May qualify for tax exemption if approved by SARS as a public benefit organisation"],
                ["Setup and admin", "Minimal", "Low, but needs a written partnership agreement", "Moderate: CIPC registration, annual returns, records, separate tax registration", "Moderate to high: at least three directors, governance and reporting"],
                ["Credibility with corporates", "Low to moderate", "Low to moderate", "High", "High for donors and public-benefit work"],
                ["Raising equity investment", "Not possible", "Not practical", "Yes, by issuing shares", "No shareholders, so no equity investors"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Mzansi Lunchbox: what the company tax numbers look like",
              md: `Nomsa's year 1 plan as a company is **R1.44 million** revenue (R120 000 a month) and **R300 000** profit before tax. Here is how the profit would flow if the company paid it all out as dividends:

| Step | Amount |
|---|---|
| Profit before tax | R300 000 |
| Company tax at 27% | (R81 000) |
| Profit after tax | R219 000 |
| Dividends tax at 20% if all distributed | (R43 800) |
| Paid to shareholders | R175 200 |

That is an effective combined rate of about 41.6% on profit paid out as dividends. In practice, owners usually take part of their return as a salary, which reduces company profit and is taxed at personal rates instead. The right mix depends on your personal income, so this is exactly the calculation to do with a registered tax practitioner rather than on your own.`,
            },
            {
              type: "scenario",
              title: "The food poisoning question",
              situation: `Nomsa reads about a caterer who was sued for **R150 000** after guests at a wedding fell ill. She owns a small townhouse with a bond and has R70 000 in savings. She asks: "If that happened to me tomorrow, as a sole proprietor, what would be at risk?"`,
              question: "What is the most accurate answer?",
              options: [
                {
                  text: "Only the business assets, such as her cooler boxes and delivery bags, because the claim relates to the business.",
                  quality: "poor",
                  feedback: "As a sole proprietor, there is no separate business estate. A judgment against Mzansi Lunchbox is a judgment against Nomsa, and her savings and her equity in the townhouse could be used to satisfy it.",
                },
                {
                  text: "Her personal assets, including her savings and her equity in the townhouse, because she and the business are the same person. A company and proper insurance would both reduce that exposure.",
                  quality: "best",
                  feedback: "Correct. Incorporating moves future business liabilities into the company, and public liability or product liability insurance covers claims of this type in the first place. Many owners need both: the company limits who is liable, and the insurance pays the claim.",
                },
                {
                  text: "Nothing, because food safety claims are covered by the municipality that inspects food businesses.",
                  quality: "poor",
                  feedback: "Municipal health inspections and certificates are a compliance requirement, not insurance. The municipality does not pay claims made against a food business.",
                },
                {
                  text: "Nothing yet, because she can register a company after the claim arrives and move the liability into it.",
                  quality: "poor",
                  feedback: "A company only takes on liabilities that arise after it exists and from contracts it enters. A claim from something Nomsa did as a sole proprietor stays with her personally. Moving assets around to avoid an existing claim could also be set aside by a court.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sr-m1-tradeoffs",
              prompt: "Rank the five factors (liability, tax, admin, credibility, funding) in order of importance for your business over the next two years. What does that ranking suggest about the structure you need?",
            },
            {
              type: "takeaways",
              items: [
                "Limited liability is the main reason to incorporate, but personal suretyships and director liability can still reach you.",
                "Companies pay company tax (27% at the time of writing) and dividends are subject to dividends tax (20%); check current rates on sars.gov.za.",
                "A company carries more admin and cost than a sole proprietorship: annual returns, records, separate tax registration and accounting fees.",
                "Corporates, funders and investors usually need a registered company.",
                "Insurance and structure solve different problems; most food, construction and service businesses need both.",
              ],
            },
          ],
        },
        {
          id: "m1-choosing-for-your-stage",
          title: "Choosing for your stage",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `The right structure changes as your business changes. A sensible path for many founders looks like this:

1. **Testing an idea.** Trade as a sole proprietor while you find out whether anyone will pay. Keep a separate bank account, keep records, and declare the income. Do not spend money on a company you may close in three months. The course From Idea to Validated Business covers this stage.
2. **Real revenue, real risk.** Once you have regular customers, meaningful contracts, staff, or products that could hurt someone, register a private company and move the business into it.
3. **Bringing in others.** As soon as a second founder or an investor is involved, you need a company with clear share ownership and a shareholder agreement. Informal partnerships between friends are one of the most common sources of disputes in small business.
4. **A public-benefit mission.** If your purpose is social and you intend to raise donor funding rather than investment, consider a non-profit company. If you want to make a profit and also have social impact, a private company is usually more flexible.

There is no rule that says you must incorporate at a certain turnover. The triggers are risk, people and customers.`,
            },
            {
              type: "framework",
              title: "Five questions that decide your structure",
              intro: "Answer these honestly. Two or more \"yes\" answers to questions 1 to 4 usually point towards a private company.",
              steps: [
                { name: "Could the business cause you a serious claim?", description: "Food, transport, construction, health, advice and anything that touches customers' money or safety carries liability risk. The bigger the potential claim, the stronger the case for a company and insurance." },
                { name: "Will anyone else own part of it?", description: "A co-founder, investor or key employee who will receive equity needs shares to hold. Shares only exist in a company." },
                { name: "Do your target customers or funders require a registered entity?", description: "Check procurement requirements before you need them. Corporates and government often require a company registration number, tax clearance and B-BBEE evidence." },
                { name: "Do you plan to grow beyond yourself?", description: "If you plan to employ people, sign leases and enter larger contracts, a company keeps those obligations separate from your personal life." },
                { name: "Is the purpose profit or public benefit?", description: "If profits will never go to owners and you will rely on donors, explore a non-profit company with an attorney. Otherwise, choose a private company." },
              ],
            },
            {
              type: "scenario",
              title: "Thabo's suggestion",
              situation: `Thabo wants to start immediately. "Let's keep it simple," he says. "We shake hands, split everything 50/50 as partners, and register a company next year when we're bigger. That saves us the hassle." Highridge's contract would start in six weeks, and Thabo would be signing a vehicle finance agreement for the second van.`,
              question: "What should Nomsa do?",
              options: [
                {
                  text: "Agree; partnerships are easier, and they can sort out ownership later when the business is bigger.",
                  quality: "poor",
                  feedback: "An informal partnership leaves ownership, decision-making and exit undefined at exactly the moment money and liabilities are growing. Each partner may also be liable for the other's business debts, including the van finance. \"Later\" is when disputes start.",
                },
                {
                  text: "Register a private company now, agree the share split and sign a shareholder agreement before Thabo starts and before the Highridge contract.",
                  quality: "best",
                  feedback: "This is the strongest option. Highridge needs a registration number anyway, a co-founder needs shares, and the van finance and the food liability should sit in the company. Registering takes days, not months, and agreeing terms before money arrives is far easier than after.",
                },
                {
                  text: "Stay a sole proprietor and employ Thabo on a salary, with a verbal promise of shares later.",
                  quality: "ok",
                  feedback: "Employing Thabo keeps ownership clear, and it may suit a cautious founder. But a verbal promise of shares is a dispute waiting to happen, and it does not solve Highridge's requirement for a company. If equity is coming, put it in writing now.",
                },
                {
                  text: "Register a non-profit company, because it has more credibility with corporate clients.",
                  quality: "poor",
                  feedback: "A non-profit company cannot distribute profits to its members or directors as owners, so it does not fit a business that Nomsa and Thabo want to profit from. Corporates contract with private companies every day.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Start as a sole proprietor while testing; incorporate when risk, people or customers demand it.",
                "Any co-ownership calls for a company with a written share split and shareholder agreement.",
                "A non-profit company suits public-benefit work funded by donors, not a business meant to profit its owners.",
                "Check your target customers' procurement requirements before you need them.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "Lindiwe runs a mobile car-wash business as a sole proprietor. A customer's car is damaged and she is ordered to pay R80 000. Her business bank account holds R15 000. What happens next?",
          options: [
            "The customer can only recover the R15 000 in the business account",
            "The customer can recover the balance from Lindiwe's personal assets, because she and the business are the same person",
            "The claim lapses because sole proprietors are not separately liable",
            "The claim is transferred to CIPC as the business regulator",
          ],
          correctIndex: 1,
          explanation: "A sole proprietor has unlimited personal liability. There is no separate business estate, so the customer can pursue Lindiwe's personal assets for the full R80 000.",
        },
        {
          id: "m1-q2",
          prompt: "Two friends want to start a consulting business, and an angel investor has offered R500 000 for a 20% stake. Which structure makes this possible?",
          options: [
            "A sole proprietorship in one friend's name",
            "A partnership between the two friends and the investor",
            "A non-profit company",
            "A private company (Pty) Ltd that issues shares to the investor",
          ],
          correctIndex: 3,
          explanation: "An equity investor buys shares, and only a company has shares. A private company can issue new shares to the investor. A non-profit company has no shareholders who can receive profits.",
        },
        {
          id: "m1-q3",
          prompt: "A company makes R200 000 profit before tax and pays out all its after-tax profit as dividends. Using the 2026 rates taught in this module (27% company tax, 20% dividends tax), how much reaches the shareholders?",
          options: ["R116 800", "R146 000", "R160 000", "R100 000"],
          correctIndex: 0,
          explanation: "Company tax: R200 000 x 27% = R54 000, leaving R146 000. Dividends tax: R146 000 x 20% = R29 200. Shareholders receive R146 000 minus R29 200 = R116 800.",
        },
        {
          id: "m1-q4",
          prompt: "Which situation is the weakest reason, on its own, to register a company right now?",
          options: [
            "A co-founder is about to join and expects equity",
            "A government department requires a company registration number before awarding a contract",
            "You have had two paying customers for a weekend hobby you are still testing",
            "Your new product could injure customers if it fails",
          ],
          correctIndex: 2,
          explanation: "While you are still testing an idea with a couple of customers, trading as a sole proprietor is usually sensible. Co-founders, customer requirements and liability risk are all strong triggers to incorporate.",
        },
      ],
    },
    //  MODULE 2 
    {
      id: "m2-registering-with-cipc",
      title: "Registering With CIPC",
      summary:
        "How a private company is registered, what the Memorandum of Incorporation does, and the annual filings that keep your company alive and off the deregistration list.",
      lessons: [
        {
          id: "m2-name-and-registration",
          title: "Name reservation and registration",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Companies are registered with the **Companies and Intellectual Property Commission (CIPC)**. You can register online through CIPC's own e-services or through the BizPortal platform (bizportal.gov.za), which combines several registrations in one place. Some banks also offer company registration as part of opening a business account. You can do it yourself; you do not need an agent, although many people use one.

The process, in outline:

1. **Register as a customer** on the CIPC or BizPortal system, using your ID and contact details, and load funds to your customer account.
2. **Reserve a name (optional).** You can propose up to four names in order of preference. CIPC checks them against existing companies and names that are offensive, misleading or too similar to others. At the time of writing (2026), a name reservation costs **R50** electronically and, once approved, is valid for **six months**. The fee is non-refundable, even if every name is rejected.
3. **Register the company.** You provide the directors' details, the registered office address, the financial year end and the number of authorised shares, and you choose a Memorandum of Incorporation (covered in the next lesson). At the time of writing, registering a private company with the standard MOI costs **R125** without a reserved name, or **R175** in total if you include a R50 name reservation.
4. **Receive your registration certificate** (often called the CoR 14.3), showing the company's name and registration number in the format 2026/123456/07. The "07" indicates a private company.

You can also register a company without a name. The registration number then becomes the company's name, and you can change it later by filing a name change. Founders sometimes do this when they need the company quickly and are still arguing about the name.

Fees change. Check the current CIPC fee schedule on cipc.co.za before you start.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Choosing a name that survives",
              md: `- **Search first.** Check CIPC's name search, the trade mark register and a web search. A name that CIPC accepts can still infringe someone's registered trade mark. The course Legal Essentials for Owners covers trade marks.
- **Think beyond the company name.** Check that the domain name and social media handles are available.
- **Avoid restricted words.** Words like "bank", "insurance" or anything suggesting a government link usually need special approval.
- **A registered company name is not a trade mark.** CIPC accepting your company name does not give you exclusive rights to use it as a brand.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Mzansi Lunchbox registers",
              md: `Nomsa and Thabo agree to register before Highridge's contract starts. They submit three names. "Mzansi Lunchbox" is approved; the other two are rejected as too similar to existing companies. They then register **Mzansi Lunchbox (Pty) Ltd** with the standard MOI, two directors (Nomsa and Thabo), a financial year end of **28 February**, and 1 000 authorised shares.

Total CIPC cost: **R50** name reservation plus **R125** registration = **R175**. Two working days later, they have their registration certificate. The bigger costs come next: an attorney to review their shareholder agreement and an accountant for the first year's books.`,
            },
            {
              type: "scenario",
              title: "The agent's offer",
              situation: `Before registering, Thabo finds an online agent advertising "Company registration plus BEE certificate plus tax number plus bank account: R2 999, done in 24 hours". Nomsa has read that CIPC charges R175 for what they need.`,
              question: "How should they think about this?",
              options: [
                {
                  text: "Use the agent; R2 999 is a small price for convenience, and agents are the only people allowed to register companies.",
                  quality: "poor",
                  feedback: "Anyone can register a company with CIPC or through BizPortal. Agents can save time, but they are not required. Paying a premium is a choice, not a legal necessity.",
                },
                {
                  text: "Do it themselves through BizPortal, then decide separately which professional help is worth paying for, such as an attorney for the shareholder agreement.",
                  quality: "best",
                  feedback: "Registration itself is straightforward and cheap. Their money is better spent on the parts that need judgement: the shareholder agreement, tax advice and accounting. Note too that an EME's B-BBEE status is usually shown with a sworn affidavit, not a purchased certificate, as Module 4 explains.",
                },
                {
                  text: "Use the agent, but only if it uses its own address as the registered office, so they get less post.",
                  quality: "poor",
                  feedback: "The registered office is where official notices and legal documents are served. If it belongs to someone you lose contact with, you may miss important notices. Use an address you control or a trusted professional's address.",
                },
                {
                  text: "Use the agent, as long as it is cheaper than R175, since the fee is the main thing to compare.",
                  quality: "ok",
                  feedback: "Price matters, but it is not the main thing. What matters is that the company is registered correctly, with the right directors and an address you control, and that you understand the MOI you have adopted. Doing it yourself gives you that control.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Companies are registered with CIPC, directly or through BizPortal; you do not need an agent.",
                "At the time of writing, a name reservation costs R50 and lasts six months; registration of a standard private company costs R125, or R175 with a name reservation. Check cipc.co.za for current fees.",
                "A company can be registered without a name, using its registration number until a name is approved.",
                "A registered company name does not give you trade mark rights.",
              ],
            },
          ],
        },
        {
          id: "m2-moi-and-company-records",
          title: "The MOI and your company records",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `The **Memorandum of Incorporation (MOI)** is the company's founding document. It sets out the rights and duties of the shareholders and directors, and the rules for how the company is governed. It must be consistent with the Companies Act, and it binds the company, its shareholders and its directors.

When you register, you choose between:

- **The standard MOI** (CIPC's short-form template). It relies mostly on the default rules in the Companies Act. It is quick and cheap and suits many small companies at the start.
- **A customised MOI**, drafted to suit your company. You might want special rules, for example different classes of shares, a minimum number of directors, restrictions on issuing new shares without unanimous shareholder approval, or specific quorum rules.

The MOI is a public document filed with CIPC. A **shareholder agreement** is a private contract between the shareholders. Many small companies keep the standard MOI and put their detailed arrangements in a shareholder agreement. Where the two conflict, the MOI and the Act win, so your attorney needs to make sure the shareholder agreement is consistent with the MOI. We cover shareholder agreements in Module 3.`,
            },
            {
              type: "table",
              caption: "Records every private company should keep",
              headers: ["Record", "What it is", "Why it matters"],
              rows: [
                ["Registration certificate and MOI", "Proof the company exists and its rules", "Banks, customers and funders ask for them"],
                ["Securities register", "Who holds which shares, and every issue and transfer", "Proves ownership; must be filed with CIPC along with beneficial ownership information"],
                ["Beneficial ownership register", "The individuals who ultimately own or control 5% or more", "Required by CIPC; blocks annual returns if missing"],
                ["Directors' register", "Current and past directors", "Shows who has authority and duties"],
                ["Minutes and resolutions", "Board and shareholder decisions, signed", "Proves decisions were properly made, e.g. issuing shares or taking a loan"],
                ["Accounting records and annual financial statements", "Books, invoices, bank records and yearly statements", "Required by law, by SARS and by any lender"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Issuing shares is a decision, not an assumption",
              md: `Registering a company with 1 000 **authorised** shares does not mean anyone owns them. Shares must be **issued** by a board resolution, for adequate consideration (for example, a small cash amount or the transfer of business assets), and recorded in the securities register. Many founders assume they own shares because their name is on the registration documents as a director. A director is not automatically a shareholder. After registering, Nomsa and Thabo's first board resolution issues **640 shares to Nomsa** and **360 to Thabo**, each paying a nominal amount, and records them in the securities register.`,
            },
            {
              type: "scenario",
              title: "Moving the side hustle into the company",
              situation: `Mzansi Lunchbox (Pty) Ltd now exists, but Nomsa's existing customers, recipes, cooler boxes and delivery bags are still hers as a sole proprietor. Her existing customer contracts are in her personal name. She asks what she needs to do.`,
              question: "What is the best approach?",
              options: [
                {
                  text: "Nothing; registering the company automatically moves the sole proprietorship's assets and contracts into it.",
                  quality: "poor",
                  feedback: "A new company starts empty. Assets, contracts and goodwill only move if they are transferred. Until then, the old contracts remain with Nomsa personally, and so does the liability.",
                },
                {
                  text: "Transfer the business assets and goodwill to the company in a written agreement (for example, in exchange for her shares or a loan account), and move customer contracts across with each customer's agreement.",
                  quality: "best",
                  feedback: "This is the clean way to do it. A written sale or contribution agreement shows what the company received and what Nomsa got in return. Contracts generally need the other party's consent to transfer, so she should ask customers to sign new agreements with the company. Get tax advice on the transfer itself.",
                },
                {
                  text: "Keep running the old customers as a sole proprietor and put only new customers in the company, without telling anyone.",
                  quality: "poor",
                  feedback: "A short, openly agreed transition can be fine, but doing this without telling anyone is the problem. Thabo's shares were agreed on the basis that Nomsa's existing business and customers would be part of the company, so quietly keeping them outside it misleads her co-shareholder. Customers and SARS would also be unclear which business they are dealing with. Be explicit and move across deliberately.",
                },
                {
                  text: "Change the name on her old invoices to the company's name; that is enough to transfer the contracts.",
                  quality: "poor",
                  feedback: "Putting a company name on an invoice does not transfer a contract. The customer agreed to deal with Nomsa, so a transfer needs their agreement. Changing invoices without that could cause disputes about who is owed the money.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The MOI is the company's public rulebook; the standard MOI suits many small companies, and a customised MOI allows special rules.",
                "A shareholder agreement is a private contract and must be consistent with the MOI and the Companies Act.",
                "Authorised shares are not owned until they are issued by resolution and recorded in the securities register.",
                "A new company starts empty: transfer assets, goodwill and contracts deliberately, in writing, with tax advice.",
              ],
            },
          ],
        },
        {
          id: "m2-annual-returns-and-beneficial-ownership",
          title: "Annual returns and beneficial ownership",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Registering is a one-off event. Staying registered is an annual job, and it is where many small companies slip.

**Annual returns.** Every company must file an annual return with CIPC each year, starting from the first anniversary of its incorporation. At the time of writing (2026), the return is due within **30 business days after the anniversary of the incorporation date** (not your financial year end). The fee depends on the company's annual turnover. For example, at the time of writing, a company with turnover under R1 million pays **R100** if it files on time, and a company with turnover from R1 million to under R10 million pays **R450** on time, or **R600** if late. Larger companies pay more. Check the current fee table on cipc.co.za.

**Deregistration risk.** If a company fails to file annual returns, CIPC can start deregistering it. CIPC's process starts when two or more successive annual returns are outstanding. A deregistered company loses its legal existence: its assets can pass to the state, its bank account may be frozen, and contracts can be disrupted. Getting reinstated is possible but slow and expensive. This is one of the most common avoidable disasters in small business.

**Beneficial ownership.** Since amendments to the Companies Act took effect in 2023, companies must keep and file information about their **beneficial owners**: the individuals who, directly or indirectly, ultimately own or effectively control the company. At the time of writing, the disclosure threshold is **5%**: any individual with a beneficial interest of 5% or more must be disclosed. Companies must also file a copy of their securities register. New companies incorporated after 24 May 2023 must file this information shortly after incorporation (commentary on CIPC's rules puts this at 10 business days), and every company must confirm or update it each year with the annual return. Since July 2024, CIPC has not accepted an annual return unless the beneficial ownership and securities register filings are up to date.

Why does this exist? Beneficial ownership disclosure helps the authorities fight money laundering and corruption by making it hard to hide behind nominee shareholders and chains of companies.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Mzansi Lunchbox's compliance calendar",
              md: `Mzansi Lunchbox was incorporated on 10 March 2026. Nomsa sets up her calendar:

- **Straight after registration:** file the securities register and beneficial ownership information (Nomsa 64%, Thabo 36%; both above 5%).
- **Every year, after 10 March:** file the annual return within 30 business days. With planned turnover of R1.44 million, Mzansi Lunchbox falls in the R1 million to under R10 million band: **R450** if filed on time at current fees.
- **Whenever shares change hands:** update the securities register and the beneficial ownership filing.
- **Every year after 28 February:** annual financial statements and the company tax return (see SA Tax for Small Business).

She puts two reminders in her calendar, one in February and one in March, and asks her accountant to confirm each filing in writing.`,
            },
            {
              type: "scenario",
              title: "The forgotten filings",
              situation: `A year later, Nomsa meets **Johan**, who runs a small printing company. He registered his company four years ago through an agent and has never filed an annual return. He has just been told by his bank that his company appears as "in deregistration" on CIPC's records and that a large customer's payment cannot be processed.`,
              question: "What is the best advice for Johan?",
              options: [
                {
                  text: "Ignore it; deregistration only happens to companies that have stopped trading.",
                  quality: "poor",
                  feedback: "CIPC deregisters companies for failing to file annual returns, whether or not they are trading. Ignoring it risks the company ceasing to exist, with its assets and contracts in limbo.",
                },
                {
                  text: "Register a new company and move the customer across.",
                  quality: "ok",
                  feedback: "This might keep the customer, but it abandons the old company's assets, contracts, bank account and history, and it does not deal with the old company's obligations. It is usually better to fix the old company first and decide later.",
                },
                {
                  text: "File all outstanding annual returns and the beneficial ownership information immediately, pay the fees and penalties, and set up a calendar so it never happens again.",
                  quality: "best",
                  feedback: "Correct. Filing the outstanding returns is generally what stops the deregistration process, and because annual returns cannot be filed without beneficial ownership information, he must do that first. Paying a fee without filing the returns does not count. If the company has already been finally deregistered, he will need specialist help to reinstate it.",
                },
                {
                  text: "Ask the bank to release the payment into his personal account in the meantime.",
                  quality: "poor",
                  feedback: "Diverting company money to a personal account mixes the company's affairs with his own, creates tax problems and does not fix the underlying issue.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sr-m2-calendar",
              prompt: "If you have a company, when is its incorporation anniversary, and when was its last annual return filed? If you are about to register, who will be responsible for the annual filings and how will you check they were done?",
            },
            {
              type: "takeaways",
              items: [
                "Annual returns are due every year after the anniversary of incorporation; at the time of writing, within 30 business days.",
                "Annual return fees depend on turnover; check the current table on cipc.co.za.",
                "Two or more missed annual returns can trigger deregistration, which can freeze your bank account and cost you your assets.",
                "Beneficial owners with 5% or more must be disclosed; annual returns cannot be filed until beneficial ownership and securities register filings are up to date.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "A founder registered a company on 15 June 2025 with a financial year end of 28 February. When does the annual return fall due?",
          options: [
            "Within 30 business days after 28 February each year",
            "Only when the company becomes profitable",
            "Within 30 business days after 15 June each year, at the rules current in 2026",
            "Only when CIPC sends a reminder",
          ],
          correctIndex: 2,
          explanation: "The annual return is linked to the anniversary of incorporation, not the financial year end. Missing it because you are waiting for a reminder or for profits is a common way companies end up in deregistration.",
        },
        {
          id: "m2-q2",
          prompt: "Two founders register a company with 1 000 authorised shares and list themselves as directors. Six months later, an investor asks for proof of who owns the company. What do they most likely need to produce?",
          options: [
            "A board resolution issuing the shares, and the securities register recording who holds them",
            "The registration certificate showing them as directors",
            "Their personal tax returns",
            "The name reservation certificate",
          ],
          correctIndex: 0,
          explanation: "Being a director does not make you a shareholder. Ownership comes from shares being issued (by resolution) and recorded in the securities register. If that never happened, the founders need to fix it before any investment.",
        },
        {
          id: "m2-q3",
          prompt: "Which of these would CIPC require a company to disclose as a beneficial owner under the rules current in 2026?",
          options: [
            "A customer who buys more than 5% of the company's output",
            "A bank that has lent the company money",
            "A supplier who provides more than 5% of the company's stock",
            "An individual who holds 8% of the shares through a family trust",
          ],
          correctIndex: 3,
          explanation: "Beneficial ownership is about individuals who ultimately own or control the company, directly or indirectly. An 8% holding through a trust is above the 5% threshold. Customers, suppliers and lenders are not owners.",
        },
        {
          id: "m2-q4",
          prompt: "A founder wants the rule that no new shares may be issued without every shareholder agreeing to be binding on the company itself and visible to anyone checking its founding rules. Where should it go?",
          options: [
            "Only in an email between the shareholders",
            "In a customised Memorandum of Incorporation, consistent with the Companies Act (and mirrored in the shareholder agreement)",
            "In the name reservation application",
            "In the company's bank mandate",
          ],
          correctIndex: 1,
          explanation: "The MOI is the company's binding, public rulebook. A rule about issuing shares that must bind the company belongs there, and the shareholder agreement should be consistent with it.",
        },
      ],
    },
    //  MODULE 3 
    {
      id: "m3-directors-and-shareholders",
      title: "Directors, Shareholders and Equity",
      summary:
        "What the Companies Act expects of directors, what goes in a shareholder agreement, and how to split equity with a co-founder in a way that stays fair when things change.",
      lessons: [
        {
          id: "m3-directors-duties",
          title: "Directors' duties in plain terms",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `In a small company, the same people are usually shareholders, directors and employees. Those are three different roles with different rights and duties. **Shareholders** own the company. **Directors** manage it, as the board. **Employees** work for it. Nomsa is all three. When she signs a supplier contract, she acts as a director; when she votes on a new shareholder, she acts as a shareholder; when she cooks on a Monday morning, she works for the company.

A private company must have at least **one director**; a non-profit company must have at least **three** (Companies Act, section 66). The MOI can require more.

Section 76 of the Companies Act sets out the standards of conduct for directors. In plain terms, when you act as a director you must:

- **Act in good faith and for a proper purpose.** Use your powers for the reasons they were given, not to benefit yourself or punish a co-founder.
- **Act in the best interests of the company.** The company is a separate person. Its interests are not the same as yours, and not the same as one shareholder's.
- **Act with care, skill and diligence.** The standard is what can reasonably be expected of a person doing your job, with your general knowledge, skill and experience.
- **Avoid and disclose conflicts of interest.** If you have a personal financial interest in a matter (for example, the company wants to rent your cousin's kitchen, or buy a van from you), you must disclose it and generally not take part in the decision.
- **Not misuse company information or position** for your own advantage.

The Act also gives directors some protection, often called the **business judgement rule**. A director who took reasonable steps to be informed, had no undisclosed personal interest, and reasonably believed the decision was in the company's best interests will generally be treated as having met the care, skill and diligence standard, even if the decision turns out badly. You are expected to take reasonable business risks; you are not expected to be right every time.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "When the protective veil slips",
              md: `Limited liability protects shareholders, but directors can be held **personally liable** to the company for loss caused by breaching their duties (section 77 of the Companies Act). Directors who knowingly allow the company to trade recklessly, with gross negligence, or with intent to defraud creditors can face serious personal consequences. A court can also disregard the company's separate personality where it is abused, for example to hide assets or dodge debts.

The practical rules for a small company director: keep proper books, know the company's cash position, do not take on new debts when you know the company cannot pay them, keep company money separate from your own, and record important decisions in signed minutes. If the company is in serious financial trouble, get advice from an attorney or business rescue practitioner early.`,
            },
            {
              type: "scenario",
              title: "Thabo's van",
              situation: `Thabo owns a second-hand panel van he no longer needs. He proposes that Mzansi Lunchbox buy it from him for **R95 000**, and he wants to approve the purchase at a quick board meeting with Nomsa. Similar vans are advertised for between R75 000 and R90 000.`,
              question: "What should happen?",
              options: [
                {
                  text: "Thabo and Nomsa approve it together; as directors they can buy whatever the company needs.",
                  quality: "poor",
                  feedback: "Thabo has a personal financial interest in this decision. If he votes on it without disclosure, and the price is above market, he is putting his interests ahead of the company's, which is exactly what the conflict rules prevent.",
                },
                {
                  text: "Thabo discloses his interest, leaves the decision to Nomsa, and she decides on the evidence (market prices and the company's needs). The decision and disclosure are minuted.",
                  quality: "best",
                  feedback: "This is how conflicts should be handled. The transaction may still be a good one for the company, but the disclosure, the independent decision and the minutes protect both the company and Thabo. Nomsa should negotiate on the market evidence, which suggests a lower price.",
                },
                {
                  text: "Buy the van but keep it off the books to avoid awkward questions.",
                  quality: "poor",
                  feedback: "Hiding a related-party transaction is the opposite of good governance. It creates tax, accounting and trust problems, and it could expose both directors to personal liability.",
                },
                {
                  text: "Refuse to deal with Thabo at all; directors may never sell anything to their own company.",
                  quality: "ok",
                  feedback: "Avoiding the transaction is safe, but the law does not ban related-party transactions. It requires disclosure and a proper, independent decision. If Thabo's van is suitable at a fair price, the company might lose a good deal by refusing outright.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Shareholder, director and employee are different roles, even when one person holds all three.",
                "A private company needs at least one director; a non-profit company needs at least three.",
                "Directors must act in good faith, for a proper purpose, in the company's best interests, and with reasonable care, skill and diligence.",
                "Disclose personal interests and step out of those decisions; minute it.",
                "Directors can become personally liable for breaching their duties or trading recklessly; keep books, know your cash and get advice early.",
              ],
            },
          ],
        },
        {
          id: "m3-shareholder-agreements",
          title: "Shareholder agreements: what goes in one",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `A shareholder agreement is a private contract between the shareholders (and usually the company) that deals with the questions the MOI does not answer in enough detail. Its real job is to settle the hard conversations while everyone still likes each other. The best time to sign one is before anyone has invested money or time. The worst time is when a dispute has already started.

Most disputes between co-founders come from a handful of predictable situations: one founder stops contributing, the founders disagree on a major decision, one wants to sell, one dies or becomes ill, or an investor arrives and changes the balance. A good shareholder agreement answers each of these in advance.`,
            },
            {
              type: "framework",
              title: "The core clauses of a small-company shareholder agreement",
              steps: [
                { name: "Roles and commitments", description: "Who does what, how much time each founder commits, and whether founders may run other businesses. Vague commitments are a common source of resentment." },
                { name: "Vesting", description: "Founders earn their shares over time. If a founder leaves early, the company or other shareholders can buy back unvested shares at a nominal or low price. Covered in detail in the next lesson." },
                { name: "Reserved matters", description: "A list of major decisions that need unanimous or a high majority of shareholder approval: issuing new shares, taking on large debt, selling the business, changing the business focus, appointing or removing directors, and related-party transactions." },
                { name: "Deadlock", description: "What happens when 50/50 founders, or the board, cannot agree on a reserved matter: escalation to a mediator, a casting vote for a named person on certain issues, or as a last resort a buy-sell mechanism where one founder buys the other out." },
                { name: "Transfers and pre-emption", description: "Shareholders must first offer shares to the existing shareholders before selling to an outsider (a right of first refusal). Also, existing shareholders get the first right to take up new shares, so they are not diluted without choice." },
                { name: "Exit: good leaver and bad leaver", description: "What happens to a founder's shares when they leave. A \"good leaver\" (for example, through illness or by agreement) might be paid fair value for vested shares; a \"bad leaver\" (for example, dismissed for dishonesty or leaving to compete) might be paid a much lower price." },
                { name: "Drag-along and tag-along", description: "Drag-along lets a majority who accept an offer for the whole company require the minority to sell on the same terms. Tag-along lets the minority join a sale by the majority on the same terms, so they are not left behind." },
                { name: "Restraint and confidentiality", description: "Founders agree not to compete with the company or poach its customers and staff for a reasonable period after leaving, and to keep its information confidential. Restraints must be reasonable to be enforceable." },
                { name: "Death, disability and funding", description: "What happens to shares if a founder dies or is permanently disabled (often a buy-out funded by buy-and-sell insurance), and how future funding needs are met." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why 50/50 is risky without a deadlock clause",
              md: `Equal splits feel fair, but they give each founder a veto over everything. If two 50% shareholders disagree on whether to take a loan, hire a manager or accept an offer, neither can move. Without a deadlock clause, the only route may be court, which is slow, expensive and usually destroys the business. If you choose 50/50, invest the most time in your deadlock clause.`,
            },
            {
              type: "scenario",
              title: "Thabo's R60 000",
              situation: `Thabo is putting **R60 000** into Mzansi Lunchbox for a second van deposit. He says, "Since I'm putting in cash, that should count towards my shares." Nomsa has already agreed with him on 640/360 shares, based on her existing business and customers and his full-time operations role.`,
              question: "What is the clearest way to treat the R60 000?",
              options: [
                {
                  text: "Treat it as a documented shareholder loan to the company, with agreed repayment terms, separate from the share split.",
                  quality: "best",
                  feedback: "Keeping cash contributions separate from founder equity avoids reopening the split every time someone puts money in. A written loan agreement (amount, interest if any, when and how it will be repaid, and what happens on exit) makes the R60 000 clear to everyone, including future investors. This is what Nomsa and Thabo agree.",
                },
                {
                  text: "Increase Thabo's shares by a few percent to recognise the cash, without changing anything else in writing.",
                  quality: "ok",
                  feedback: "Converting cash into extra equity is possible, but it needs a proper valuation, a resolution and an updated securities register. Doing it informally reopens the split and leaves no record of what was agreed.",
                },
                {
                  text: "Don't record it; they are friends and will sort it out if the business does well.",
                  quality: "poor",
                  feedback: "Unrecorded money is a common cause of co-founder disputes. If the business struggles, Thabo will want to know whether he gets his R60 000 back; if it succeeds, he may claim it was a capital contribution worth far more.",
                },
                {
                  text: "Pay the R60 000 straight into Nomsa's personal account, since she is the majority shareholder.",
                  quality: "poor",
                  feedback: "Money for the business must go into the company's bank account. Paying it to a shareholder personally confuses who owes what to whom and creates tax and accounting problems.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sr-m3-agreement",
              prompt: "Think of a co-founder, partner or potential co-owner. Which of the core clauses would be hardest to discuss with them, and why? What is the cost of not discussing it now?",
            },
            {
              type: "takeaways",
              items: [
                "Sign a shareholder agreement before money or significant time is invested, while everyone still agrees.",
                "Core clauses: roles, vesting, reserved matters, deadlock, transfers and pre-emption, leaver terms, drag-along and tag-along, restraint, death and disability.",
                "50/50 splits need a strong deadlock clause.",
                "Treat cash contributions as documented shareholder loans or properly valued share subscriptions, never informally.",
                "Have an attorney draft or review the agreement and check it is consistent with the MOI.",
              ],
            },
          ],
        },
        {
          id: "m3-co-founder-equity",
          title: "Splitting equity with a co-founder",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Equity splits are where friendships are tested. The common mistakes are splitting by default (equal shares because it feels polite), splitting by the past only (whoever had the idea gets most), or splitting by money only (whoever put in cash gets most). A better approach looks forward: **who will create the value from here?**

Useful factors to weigh:

- **What already exists.** Customers, revenue, a product, a brand, intellectual property. Nomsa brings a business with R380 000 in revenue and a contract offer from Highridge.
- **Future contribution.** Time commitment, role, how hard that person is to replace. Thabo commits full time to operations and logistics.
- **Risk taken.** Who is giving up a salary, who is signing personal suretyships.
- **Cash.** Usually better handled as a loan or a separately priced share subscription, as we saw with Thabo's R60 000.

Discuss the factors openly, agree a split, and write down the reasoning. Then protect the split with **vesting**.`,
            },
            {
              type: "text",
              md: `**Vesting** means a founder earns their shares over time. Typically, founders' shares vest monthly over three or four years, with a **cliff**: nothing vests until a minimum period (often 12 months) has passed, at which point a year's worth vests at once. If a founder leaves, the company or the other shareholders can buy back the **unvested** shares at a nominal or agreed price. Vesting protects the founders who stay from a co-founder who leaves early but keeps a large stake.

In South Africa, vesting is usually implemented through the shareholder agreement (often with a buy-back or call option over unvested shares) rather than by issuing shares gradually. Your attorney should structure it, and your tax practitioner should check the tax position.`,
            },
            {
              type: "table",
              caption: "Mzansi Lunchbox: Thabo's 360 shares vest 10 per month over 36 months, with a 12-month cliff",
              headers: ["If Thabo leaves at", "Vested shares", "Unvested (bought back)", "Thabo's stake of 1 000 shares"],
              rows: [
                ["Month 8", "0 (before the cliff)", "360", "0%"],
                ["Month 12", "120", "240", "12%"],
                ["Month 20", "200", "160", "20%"],
                ["Month 36 or later", "360", "0", "36%"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "How the split plays out in the dividend example",
              md: `If Mzansi Lunchbox paid out the R175 200 from Module 1 as dividends with the full 640/360 split in place, **Nomsa would receive R112 128 (64%)** and **Thabo R63 072 (36%)**. Dividends follow the shares a person holds, whether or not those shares have vested under the shareholder agreement, unless the agreement says otherwise. That is one reason to agree in writing what rights unvested shares carry.`,
            },
            {
              type: "scenario",
              title: "Thabo gets an offer",
              situation: `Twenty months in, Thabo is offered a senior role at a large logistics company. He leaves on good terms and asks to keep all 360 shares. "I built the delivery operation," he says. Their shareholder agreement has the vesting schedule above and treats a resignation on good terms as a good leaver.`,
              question: "What is the fair outcome under their agreement?",
              options: [
                {
                  text: "Thabo keeps all 360 shares, because he helped build the business.",
                  quality: "poor",
                  feedback: "That ignores the agreement they both signed. Under the schedule, only 200 shares have vested at month 20. Keeping 360 would give him equity for 16 months of work he will not do.",
                },
                {
                  text: "Thabo loses all his shares, because he chose to leave.",
                  quality: "poor",
                  feedback: "Vesting exists precisely so that a departing founder keeps what they have earned. At month 20 he has earned 200 shares, and as a good leaver he keeps them (or is paid fair value, if the agreement provides for that).",
                },
                {
                  text: "Thabo keeps his 200 vested shares (20%); the company or Nomsa buys back the 160 unvested shares at the agreed price. His shareholder loan is repaid on its agreed terms.",
                  quality: "best",
                  feedback: "This is exactly what vesting is for. Thabo is rewarded for the 20 months he contributed, the 160 unvested shares are available to attract a replacement operations lead, and the loan is treated separately as agreed. Clear rules turn a potential fight into an administrative step.",
                },
                {
                  text: "They split the difference: he keeps 280 shares.",
                  quality: "ok",
                  feedback: "Founders can always agree to vary their agreement, and goodwill matters. But splitting the difference without a reason weakens the agreement and leaves less equity to attract a replacement. Start from the agreement, then negotiate only for a good reason.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Split equity by future value creation, not by default, the past only, or cash only.",
                "Vesting with a cliff protects the founders who stay; unvested shares can be bought back when someone leaves.",
                "Agree what rights unvested shares carry, including dividends and votes.",
                "Write down the reasoning behind the split; it helps when you revisit it.",
                "Use an attorney to implement vesting and a tax practitioner to check the tax consequences.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "A director's spouse owns the building the company wants to lease as a new kitchen. What should the director do?",
          options: [
            "Approve the lease quickly, since family businesses are trusted",
            "Keep quiet, as the spouse, not the director, owns the building",
            "Resign as a director before the lease is signed",
            "Disclose the personal interest, not take part in the decision, and have it minuted",
          ],
          correctIndex: 3,
          explanation: "A related person's financial interest is a conflict that must be disclosed. The director should step out of the decision and the disclosure should be recorded. Resignation is unnecessary if the conflict is properly managed.",
        },
        {
          id: "m3-q2",
          prompt: "Two founders each own 50%. They have no shareholder agreement and cannot agree whether to take a R400 000 loan. What is the main problem?",
          options: [
            "The bank will automatically choose for them",
            "There is no deadlock mechanism, so neither can move and the dispute may end up in court",
            "CIPC will cast the deciding vote",
            "The company must be converted to a partnership",
          ],
          correctIndex: 1,
          explanation: "Equal shareholders each have an effective veto. Without a deadlock clause (mediation, a casting vote on certain issues, or a buy-sell mechanism), the stalemate can paralyse the business.",
        },
        {
          id: "m3-q3",
          prompt: "A founder's 480 shares vest monthly over 48 months, with a 12-month cliff. She leaves after 30 months as a good leaver. How many shares has she vested?",
          options: ["120", "240", "300", "480"],
          correctIndex: 2,
          explanation: "480 shares over 48 months is 10 shares a month. After 30 months, past the cliff, 30 x 10 = 300 shares have vested. The other 180 can be bought back under the agreement.",
        },
        {
          id: "m3-q4",
          prompt: "A director took advice, considered the numbers and had no personal interest when approving a new branch that later failed. Under the business judgement protection in the Companies Act, how is this likely to be treated?",
          options: [
            "As meeting the duty of care, skill and diligence, because the decision was informed, conflict-free and reasonably believed to be in the company's best interests",
            "As automatically reckless, because the branch failed",
            "As a criminal offence",
            "As a breach that makes the director liable for the full loss",
          ],
          correctIndex: 0,
          explanation: "The business judgement protection exists because directors must take reasonable risks. An informed, conflict-free decision made in good faith is generally protected even when the outcome is bad.",
        },
      ],
    },
    //  MODULE 4 
    {
      id: "m4-operational-and-bbbee",
      title: "Getting Operational and B-BBEE Basics",
      summary:
        "The registrations a new company needs after CIPC, and what B-BBEE means for small businesses: EME and QSE thresholds, sworn affidavits, and why customers ask.",
      lessons: [
        {
          id: "m4-bank-sars-licences",
          title: "Bank account, SARS and licences",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A registration certificate does not mean you are ready to trade. A new company typically needs several more registrations, in roughly this order:

**1. A business bank account in the company's name.** Banks will ask for the registration certificate, the MOI, proof of the registered address, the directors' IDs and proof of address, and the beneficial ownership details. All company income goes into this account and all company expenses come out of it. Never run company money through your personal account.

**2. SARS registration.** SARS automatically generates an income tax reference number for a company registered with CIPC, but you must activate eFiling, check that SARS has the correct details and appoint a public officer (the person responsible for the company's tax matters). Other registrations depend on your circumstances:

- **Employer registration** for PAYE, and in most cases UIF and the Skills Development Levy, when you start employing people. UIF also involves the Department of Employment and Labour. The course Hiring Your First People covers this.
- **VAT registration** becomes compulsory once taxable turnover passes the compulsory threshold, and you can register voluntarily below it in some cases. Check the current threshold on sars.gov.za and see the course SA Tax for Small Business.
- **Tax compliance status (TCS).** Many corporate and government customers ask for a tax compliance status PIN before paying you. You can request one through SARS eFiling once your affairs are up to date.

**3. Municipal requirements.** Depending on your business and municipality, you may need a business licence (for example, for selling food or certain goods), zoning approval if you operate from home, a certificate of acceptability for food premises, and fire and building compliance. Rules vary by municipality, so check with yours directly.

**4. Sector licences and registrations.** Some industries need permission to operate at all. Examples include financial services (FSCA licensing), security services (PSIRA registration), construction (CIDB grading for public contracts), electrical work (registered electricians), transport (operating licences), and health professions. Find out early; some take months.

**5. Insurance and agreements.** Public liability cover, vehicle insurance, a lease in the company's name, and contracts with customers and suppliers. The course Legal Essentials for Owners covers contracts.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Mzansi Lunchbox's launch checklist",
              md: `| Item | Status |
|---|---|
| Company bank account | Opened in week 1 with registration certificate, MOI, IDs and beneficial ownership details |
| SARS income tax and public officer | Checked on eFiling; Nomsa appointed public officer |
| Employer registration (PAYE, UIF) | Done before their first two kitchen assistants start |
| VAT | Not yet compulsory: R1.44 million planned turnover is below the R2.3 million compulsory threshold SARS announced from 1 April 2026; accountant to review quarterly |
| Tax compliance status PIN | Requested for Highridge's supplier onboarding |
| Certificate of acceptability for food premises | Applied for with the municipality for the new rented kitchen |
| Public liability insurance | Quoted and in place before the Highridge contract starts |
| Shareholder loan agreement for Thabo's R60 000 | Signed and filed with the minutes |`,
            },
            {
              type: "scenario",
              title: "Highridge's supplier form",
              situation: `Highridge's procurement team sends Nomsa a supplier onboarding form. It asks for the company registration certificate, a bank confirmation letter in the company's name, a SARS tax compliance status PIN, a B-BBEE certificate or affidavit, and proof of public liability insurance. Nomsa has the registration certificate and insurance, but the bank account is still being opened.`,
              question: "What should she do?",
              options: [
                {
                  text: "Give Highridge her personal bank details for now and switch later.",
                  quality: "poor",
                  feedback: "Highridge's contract is with the company, so payments must go to the company's account. Using a personal account mixes company and personal money, creates tax confusion and may breach Highridge's own procurement rules.",
                },
                {
                  text: "Tell Highridge honestly which documents are ready, complete the bank account and tax compliance status this week, then submit a complete pack.",
                  quality: "best",
                  feedback: "Procurement teams prefer a complete, correct pack to a rushed one. Being clear about the timing builds trust, and every item on the list is achievable within days. The B-BBEE affidavit is covered in the next lesson.",
                },
                {
                  text: "Skip the form and start delivering; procurement paperwork is just a formality.",
                  quality: "poor",
                  feedback: "If Nomsa is not onboarded as a supplier, Highridge's system may not be able to pay her. Delivering before the paperwork is done risks working for weeks without payment.",
                },
                {
                  text: "Ask an agent to supply a ready-made B-BBEE certificate to speed things up.",
                  quality: "poor",
                  feedback: "Mzansi Lunchbox is an Exempted Micro-Enterprise and can confirm its status with a free sworn affidavit. Buying a certificate is unnecessary, and false B-BBEE claims are a criminal offence.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Open a bank account in the company's name and keep all company money in it.",
                "Check the company's SARS registration, appoint a public officer, and register as an employer before you employ anyone.",
                "VAT registration depends on turnover; check the current threshold on sars.gov.za.",
                "Municipal and sector licences vary by business and place; find out early, because some take months.",
                "Corporate customers usually want a complete supplier pack: registration, bank letter, tax compliance status, B-BBEE evidence and insurance.",
              ],
            },
          ],
        },
        {
          id: "m4-bbbee-basics",
          title: "B-BBEE basics for small businesses",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `**Broad-Based Black Economic Empowerment (B-BBEE)** is government policy to increase the economic participation of black South Africans. It is governed by the B-BBEE Act and the **Codes of Good Practice** issued by the Department of Trade, Industry and Competition (the dtic). Some industries have **sector codes** that apply instead of the generic codes.

Businesses receive a **B-BBEE level** from Level 1 (the highest) to Level 8, or are non-compliant. Larger businesses are measured on a scorecard covering ownership, management control, skills development, enterprise and supplier development, and socio-economic development.

**Why customers ask.** Your B-BBEE level matters to your customers because of their own scorecards. Larger companies earn points for buying from suppliers with good B-BBEE levels, as part of the preferential procurement element of their scorecards. Government and state entities also use B-BBEE status as part of preferential procurement when they award contracts. So when Highridge asks for your B-BBEE evidence, it is partly about its own score: buying from Mzansi Lunchbox can improve it.

**Size categories.** Under the generic codes, at the time of writing (2026):

- An **Exempted Micro-Enterprise (EME)** has annual turnover of **R10 million or less**.
- A **Qualifying Small Enterprise (QSE)** has annual turnover of more than **R10 million and up to R50 million**.
- Above **R50 million**, a business is a generic enterprise measured on the full scorecard.

Some sector codes set different thresholds, so check whether your industry has its own code.`,
            },
            {
              type: "table",
              caption: "How small businesses show their status (generic codes, at the time of writing)",
              headers: ["Category", "Black ownership", "B-BBEE level", "Evidence"],
              rows: [
                ["EME (turnover R10 million or less)", "100% black owned", "Level 1", "Sworn affidavit"],
                ["EME", "At least 51% black owned", "Level 2", "Sworn affidavit"],
                ["EME", "Less than 51% black owned", "Level 4", "Sworn affidavit"],
                ["QSE (more than R10 million to R50 million)", "At least 51% black owned", "Level 1 (100%) or Level 2 (51% or more)", "Sworn affidavit"],
                ["QSE", "Less than 51% black owned", "Measured on the QSE scorecard", "Verification by a SANAS-accredited agency"],
                ["Generic (above R50 million)", "Any", "Measured on the full scorecard", "Verification by a SANAS-accredited agency"],
              ],
            },
            {
              type: "text",
              md: `**Sworn affidavits.** An EME, or a QSE that is at least 51% black owned, can confirm its turnover and black ownership in a **sworn affidavit** using the template published by the dtic, signed in front of a commissioner of oaths (for example, at a police station). The affidavit templates are available free from the dtic's website. Many sector codes have their own affidavit templates. The codes expect a new affidavit each year, so diarise its renewal.

Note that black ownership must generally be held directly, or through a qualifying flow-through structure; the codes do not allow a 51% black-owned shareholder to be treated as 100% black owned for these EME and QSE levels.

**Be honest.** Misrepresenting your B-BBEE status, for example by overstating black ownership in an affidavit or using a "front" shareholder who does not really own or control the business, is a criminal offence under the B-BBEE Act. Fronting also exposes your customers. If someone offers to "fix" your B-BBEE level for a fee, walk away.

**Ownership changes your level.** Your B-BBEE level is not just paperwork; it follows real ownership. Bringing in a co-founder or investor, or selling shares, can change your level, and your customers may notice. Consider this as part of any equity decision, alongside the shareholder agreement.`,
            },
            {
              type: "scenario",
              title: "Highridge's B-BBEE request",
              situation: `Mzansi Lunchbox's planned turnover is **R1.44 million**. Nomsa and Thabo are both black South Africans and own 100% of the shares between them (640 and 360). Highridge asks for "your B-BBEE certificate". An agent emails Nomsa offering a "verified Level 1 certificate" for R3 500.`,
              question: "What should Nomsa provide?",
              options: [
                {
                  text: "Buy the agent's certificate, since Highridge asked for a certificate specifically.",
                  quality: "poor",
                  feedback: "Mzansi Lunchbox is an EME, and the codes allow an EME to confirm its status with a sworn affidavit. Paying for a \"certificate\" is unnecessary. Corporate procurement teams are used to accepting EME affidavits.",
                },
                {
                  text: "A dtic EME sworn affidavit confirming turnover under R10 million and 100% black ownership, which gives Level 1 status; signed before a commissioner of oaths and renewed annually.",
                  quality: "best",
                  feedback: "Correct. This is free, quick and the standard evidence for an EME. Nomsa should check whether a sector code applies to food services, use the right template, keep a copy and diarise the renewal.",
                },
                {
                  text: "Nothing; B-BBEE does not apply to small businesses.",
                  quality: "poor",
                  feedback: "EMEs are exempt from the full scorecard, not from B-BBEE altogether. They still have a B-BBEE level, and customers need evidence of it for their own scorecards.",
                },
                {
                  text: "Write a letter on the company letterhead stating that it is Level 1.",
                  quality: "ok",
                  feedback: "The idea is right, but a letter is not the recognised evidence. Use the dtic sworn affidavit template, signed before a commissioner of oaths, so that Highridge can rely on it in its own verification.",
                },
              ],
            },
            {
              type: "scenario",
              title: "An investor and the B-BBEE level",
              situation: `Two years on, Mzansi Lunchbox is growing. A non-black investor offers R1.2 million for 30% of the company, which would leave Nomsa and Thabo with 70% between them. Turnover is still under R10 million. Several corporate clients value Mzansi Lunchbox's Level 1 status.`,
              question: "How should Nomsa think about the B-BBEE effect?",
              options: [
                {
                  text: "Ignore it; B-BBEE levels never change once you have an affidavit.",
                  quality: "poor",
                  feedback: "The level follows ownership. A new affidavit after the investment would have to reflect the new ownership, and signing an affidavit that does not would be a misrepresentation.",
                },
                {
                  text: "Reject the investment, because Level 1 is worth more than any amount of capital.",
                  quality: "ok",
                  feedback: "B-BBEE status matters to her clients, but it is one factor. Rejecting R1.2 million of growth capital outright may cost more than a change in level. Weigh the full picture first.",
                },
                {
                  text: "Recognise that at 70% black ownership the company would move from Level 1 to Level 2 as an EME, discuss this with key clients, and weigh it against the value of the investment.",
                  quality: "best",
                  feedback: "Correct reasoning. At 70% black ownership, an EME qualifies for Level 2 rather than Level 1 under the generic codes. Nomsa can talk to key clients, assess whether the change affects their buying decisions, and decide with full information. It is a commercial trade-off, not a reason to panic.",
                },
                {
                  text: "Accept the investment but list the investor's shares in a relative's name to keep Level 1.",
                  quality: "poor",
                  feedback: "This is fronting: misrepresenting who really owns the company. It is a criminal offence and could destroy the company's relationships with every client who relied on its status.",
                },
              ],
            },
            {
              type: "reflection",
              key: "sr-m4-bbbee",
              prompt: "Which of your current or target customers care about B-BBEE, and why? Does your planned ownership over the next three years change your level?",
            },
            {
              type: "takeaways",
              items: [
                "Customers ask about your B-BBEE level because buying from you affects their own scorecards and procurement.",
                "Under the generic codes at the time of writing, an EME has turnover of R10 million or less and a QSE more than R10 million up to R50 million; sector codes can differ.",
                "EMEs and QSEs that are at least 51% black owned can use the dtic sworn affidavit, free, signed before a commissioner of oaths.",
                "An EME that is 100% black owned is Level 1, at least 51% black owned is Level 2, otherwise Level 4.",
                "Misrepresentation and fronting are criminal offences; your level follows real ownership.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "A 60% black-owned events company has annual turnover of R6 million. Under the generic codes current at the time of writing, what is its category, level and usual evidence?",
          options: [
            "EME, Level 2, sworn affidavit",
            "QSE, Level 1, verification certificate",
            "Generic enterprise, measured on the full scorecard",
            "EME, Level 1, sworn affidavit",
          ],
          correctIndex: 0,
          explanation: "Turnover under R10 million makes it an EME. At least 51% but less than 100% black ownership gives Level 2. An EME confirms its status with a sworn affidavit.",
        },
        {
          id: "m4-q2",
          prompt: "A new company's first customer wants to pay its first invoice tomorrow. The company bank account will only be open next week. What is the best course?",
          options: [
            "Ask the customer to pay a director's personal account",
            "Ask the customer to pay in cash and keep the cash at home",
            "Explain the timing and ask the customer to pay into the company account once it is open, invoicing in the company's name",
            "Cancel the order until the bank account is open",
          ],
          correctIndex: 2,
          explanation: "Company income belongs in the company's account. A short delay is far better than mixing company and personal money, which creates tax and governance problems. Cancelling the order is unnecessary.",
        },
        {
          id: "m4-q3",
          prompt: "Why does a large corporate customer care about a small supplier's B-BBEE level?",
          options: [
            "Because CIPC will deregister the customer if its suppliers are non-compliant",
            "Because buying from suppliers with good B-BBEE levels contributes to the customer's own B-BBEE scorecard",
            "Because suppliers with a B-BBEE level pay less VAT",
            "Because the supplier's level decides the customer's company tax rate",
          ],
          correctIndex: 1,
          explanation: "Preferential procurement is part of the larger company's scorecard. Spending with well-rated suppliers improves the customer's own level, which matters for its own customers and government contracts.",
        },
        {
          id: "m4-q4",
          prompt: "A founder planning a security guarding business asks which step is most likely to delay trading if left late. What is the best answer?",
          options: [
            "Reserving the company name",
            "Choosing the financial year end",
            "Opening a bank account",
            "Obtaining the sector registration the industry requires (for security services, PSIRA registration)",
          ],
          correctIndex: 3,
          explanation: "Some industries cannot trade legally without a sector registration or licence, and these can take much longer than company registration or a bank account. Find out early.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "final-q1",
        prompt: "Kagiso designs websites as a sole proprietor and earns well. A client threatens a R250 000 claim for a site that went down. He asks whether registering a company today will protect him from this claim. What is the right answer?",
        options: [
          "Yes, because the company will take over all his past liabilities automatically",
          "Yes, as long as he transfers his house into the company",
          "No; the claim arose while he was a sole proprietor, so it stays with him. A company and professional indemnity insurance can protect him for future work",
          "No, because companies cannot do website design",
        ],
        correctIndex: 2,
        explanation: "A company only carries liabilities that arise from its own activities after it exists. Past claims stay with the sole proprietor. Moving assets to avoid an existing claim can also be set aside.",
      },
      {
        id: "final-q2",
        prompt: "A company has profit before tax of R500 000 and pays out its whole after-tax profit as dividends. Using 27% company tax and 20% dividends tax, what is the total tax paid (company tax plus dividends tax)?",
        options: ["R208 000", "R135 000", "R235 000", "R100 000"],
        correctIndex: 0,
        explanation: "Company tax: R500 000 x 27% = R135 000, leaving R365 000. Dividends tax: R365 000 x 20% = R73 000. Total: R135 000 + R73 000 = R208 000 (41.6%).",
      },
      {
        id: "final-q3",
        prompt: "Three friends want to run a youth coding programme funded by donors, with any surplus going back into the programme and no profits to the founders. Which structure fits best?",
        options: [
          "A sole proprietorship in one friend's name",
          "A private company with three equal shareholders",
          "An informal partnership",
          "A non-profit company with at least three directors",
        ],
        correctIndex: 3,
        explanation: "A public-benefit purpose funded by donors, with no profit distribution, fits a non-profit company. It needs at least three directors and may be able to apply to SARS for tax-exempt status.",
      },
      {
        id: "final-q4",
        prompt: "A founder registered her company without a name because she needed it quickly. What is its name until she changes it?",
        options: [
          "Her own name",
          "Its registration number",
          "The trading name on her invoices",
          "It has no legal name and cannot trade",
        ],
        correctIndex: 1,
        explanation: "A company registered without a name uses its registration number as its name. She can file a name change once a name is approved.",
      },
      {
        id: "final-q5",
        prompt: "A company was incorporated four years ago and has never filed an annual return. What is the most urgent risk and fix?",
        options: [
          "No risk; annual returns only matter for listed companies",
          "Deregistration; it should file the beneficial ownership information and all outstanding annual returns immediately",
          "A higher VAT rate; it should register for VAT",
          "Loss of its trade mark; it should register a new name",
        ],
        correctIndex: 1,
        explanation: "Two or more outstanding annual returns can trigger deregistration. Because CIPC will not accept annual returns until beneficial ownership and securities register filings are up to date, those must be filed too.",
      },
      {
        id: "final-q6",
        prompt: "Two co-founders hold 50% each. Which clause most directly prevents a disagreement from paralysing the company?",
        options: [
          "A confidentiality clause",
          "A restraint of trade clause",
          "A tag-along clause",
          "A deadlock clause with escalation steps and a buy-sell mechanism as a last resort",
        ],
        correctIndex: 3,
        explanation: "Equal shareholders each have a veto. A deadlock clause sets out what happens when they cannot agree, so the business does not freeze or end up in court.",
      },
      {
        id: "final-q7",
        prompt: "A majority shareholder (70%) accepts an offer to buy the whole company. The minority shareholder (30%) refuses to sell, and the buyer wants 100%. Which clause would let the majority require the minority to sell on the same terms?",
        options: ["Drag-along", "Tag-along", "Pre-emption on new shares", "Good leaver"],
        correctIndex: 0,
        explanation: "Drag-along lets a majority that accepts an offer for the whole company require the minority to sell on the same terms. Tag-along is the opposite protection: it lets the minority join a sale by the majority.",
      },
      {
        id: "final-q8",
        prompt: "A co-founder puts R100 000 cash into the company six months after the equity split was agreed. What is the cleanest way to record it?",
        options: [
          "Pay it into the other founder's personal account",
          "Leave it unrecorded until the business is profitable",
          "As a written shareholder loan with agreed terms, or as a properly valued share subscription approved by resolution",
          "Add a few percent to her shareholding without paperwork",
        ],
        correctIndex: 2,
        explanation: "Cash contributions should be documented, either as a loan with repayment terms or as a share subscription at an agreed value, recorded by resolution and in the securities register. Informal arrangements cause disputes later.",
      },
      {
        id: "final-q9",
        prompt: "A founder's 600 shares vest monthly over 36 months with a 12-month cliff. Which statement is correct?",
        options: [
          "If she leaves at month 10 she keeps 166 shares",
          "If she leaves at month 24 she keeps 600 shares",
          "If she leaves at month 6 she keeps 100 shares",
          "If she leaves at month 18 she keeps 300 shares",
        ],
        correctIndex: 3,
        explanation: "600 over 36 months is about 16.7 shares a month. Before the 12-month cliff nothing vests, so months 6 and 10 give zero. At month 18: 18 x 16.67 = 300 shares. At month 24 she would have 400, not 600.",
      },
      {
        id: "final-q10",
        prompt: "A director of a struggling company knows it cannot pay its existing suppliers but places a large new order on credit, hoping a big contract will come through. What is the main risk to the director personally?",
        options: [
          "None; limited liability means only the company is ever responsible",
          "A higher B-BBEE level",
          "Possible personal liability for reckless trading or breach of directors' duties",
          "Automatic removal of the company's VAT registration",
        ],
        correctIndex: 2,
        explanation: "Limited liability protects shareholders, but directors who knowingly let the company take on debts it cannot pay can be held personally liable. The director should get advice early rather than trade on hope.",
      },
      {
        id: "final-q11",
        prompt: "An 80% black-owned engineering firm has turnover of R32 million. Under the generic codes current at the time of writing, how can it show its B-BBEE status?",
        options: [
          "It must be verified by a SANAS-accredited agency because it is a generic enterprise",
          "As a QSE that is at least 51% black owned, it can use a sworn affidavit (Level 2)",
          "As an EME, with a sworn affidavit (Level 1)",
          "It does not need any B-BBEE evidence",
        ],
        correctIndex: 1,
        explanation: "R32 million falls in the QSE band (more than R10 million up to R50 million). A QSE that is at least 51% black owned can use a sworn affidavit; at 80% (less than 100%) it is Level 2.",
      },
      {
        id: "final-q12",
        prompt: "A founder is offered a cheap \"B-BBEE solution\": a relative will be listed as a 51% shareholder on paper but will have no real ownership rights or role. What is the correct view?",
        options: [
          "This is fronting, a misrepresentation of B-BBEE status, which is a criminal offence and exposes customers too",
          "It is acceptable as long as the relative signs the affidavit",
          "It is acceptable for EMEs because they are exempt from B-BBEE",
          "It is acceptable if the arrangement is kept out of the MOI",
        ],
        correctIndex: 0,
        explanation: "Listing someone as an owner who has no real ownership or control is fronting. EMEs are exempt from the full scorecard, not from the law against misrepresentation. Walk away from anyone selling this.",
      },
    ],
  },
};

export default course;
