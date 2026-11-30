import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (checked 30 November 2026; every figure is for the 2026/27 tax year unless noted)
 * Main sources:
 *   [BTG]  SARS Budget 2026 Tax Guide: https://www.sars.gov.za/wp-content/uploads/Docs/Budget/Budget2026/Budget-tax-guide-2026-web-version.pdf
 *   [BFAQ] SARS Budget 2026 FAQs: https://www.sars.gov.za/about/sars-tax-and-customs-system/budget/budget-2026-frequently-asked-questions/
 *   [LEAF] SARS Small Business Essential Tax Guide (updated 2 April 2026): https://www.sars.gov.za/wp-content/uploads/Docs/SmallBusiness/Small-business-leaflet-English-2026_updated-2-April-2026.pdf
 *
 * Income tax
 * - Individual tax tables 1 Mar 2026 to 28 Feb 2027 (18% to 45%; brackets as quoted in M1L2): [BTG] VERIFIED
 * - Primary rebate R17 820; tax threshold below 65 = R99 000: [BTG] VERIFIED
 * - Company rate 27% (years of assessment ending 1 Apr 2026 to 31 Mar 2027), unchanged by Budget 2026: [BTG] [BFAQ] VERIFIED
 *   (NOTE: the SARS small business leaflet [LEAF] still says 28%; this is out of date. The Budget guide is used.)
 * - SBC table, same years of assessment: 0% to R99 000; 7% to R365 000; R18 620 + 21% to R550 000; R57 470 + 27% above: [BTG] VERIFIED
 * - SBC requirements: all shareholders natural persons at all times; no shares in other companies (limited exceptions);
 *   gross income not more than R20 million; not more than 20% investment income plus personal service income;
 *   personal service company excluded unless 3+ full-time unconnected employees:
 *   SARS Interpretation Note 9: https://www.sars.gov.za/wp-content/uploads/Legal/Notes/LAPD-IntR-IN-2012-09-Small-Business-Corporations.pdf ; [BFAQ] VERIFIED
 * - SBC accelerated write-offs (described qualitatively only): IN 9 above. VERIFIED (no rates stated)
 * - SBC rates applied automatically via ITR14, no application: [LEAF] VERIFIED
 *
 * Turnover tax
 * - Qualifying turnover up to R2.3 million from 1 April 2026 (was R1 million): [BFAQ] https://www.sars.gov.za/types-of-tax/turnover-tax/ VERIFIED
 * - Table: 0% to R600 000; 1% above R600 000 to R950 000; R3 500 + 2% to R1 400 000; R12 500 + 3% above: [BTG] VERIFIED
 * - Replaces income tax, provisional tax, CGT and dividends tax; VAT optional (may elect to stay in VAT): https://www.sars.gov.za/types-of-tax/turnover-tax/ ; [LEAF] VERIFIED
 * - Exclusions: professional services over 20% of receipts, personal service providers, labour brokers without exemption:
 *   https://www.sars.gov.za/faq/faq-who-does-not-qualify-to-be-registered-for-turnover-tax/ VERIFIED
 * - Register before the year starts (1 March) or within two months of starting business; TT02 payments last business day
 *   of August and February; TT03 annual return: SMME Connect Issue 15 (Aug 2026): https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/smme-connect-issue-15-august-2026/ VERIFIED
 *
 * Provisional tax
 * - Companies automatically provisional taxpayers; individuals with non-salary income; first payment within six months of
 *   start of year (31 Aug for Feb year end); second by last business day of the year; voluntary third payment
 *   (end Sept for Feb year end, else within six months of year end): https://www.sars.gov.za/types-of-tax/provisional-tax/ ; [BFAQ] VERIFIED
 * - Individuals exempt if no business and taxable income below threshold, or interest/dividends/rental below R30 000: [BTG] VERIFIED
 * - Underestimation penalty 20%: 80% test where taxable income above R1 million; 90%/basic amount test at R1 million or less:
 *   SARS Guide for Provisional Tax https://www.sars.gov.za/wp-content/uploads/Ops/Guides/GEN-PT-01-G01-Guide-for-Provisional-Tax-External-Guide.pdf ; [BFAQ] VERIFIED
 * - PROPOSED: draft Tax Administration Laws Amendment Bill 2026 (30 July 2026) would raise the R1 million line to R1.8 million; not law at time of writing:
 *   https://www.sars.gov.za/wp-content/uploads/Legal/Drafts/Legal-LPrep-Draft-2026-32-Draft-Tax-Administration-Laws-Amendment-Bill-2026-30-July-2026.pdf VERIFIED (status: draft)
 * - Late payment penalty 10% (provisional tax, PAYE, VAT): [BFAQ]; SARS IN 1 https://www.sars.gov.za/wp-content/uploads/Legal/Notes/LAPD-IntR-IN-2012-01-Provisional-Tax-Estimates.pdf ;
 *   VAT 404 Guide https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT404-VAT-404-Guide-for-Vendors.pdf VERIFIED
 *
 * Annual returns
 * - ITR14 within 12 months of company year end: https://www.sars.gov.za/latest-news/companies-can-file-their-itr14-tax-returns/ ; [LEAF] VERIFIED
 * - Filing season 2026: auto-assessment 1 to 12 July 2026; non-provisional individuals deadline 23 Oct 2026;
 *   provisional taxpayers deadline 22 January 2027: https://www.sars.gov.za/latest-news/changes-for-filing-season-2026/ ; SMME Connect 15 VERIFIED
 * - Administrative non-compliance penalties for late returns R250 to R16 000 per month: SMME Connect #10
 *   https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/smme-connect-10-february-2025-edition/ VERIFIED
 *
 * VAT
 * - Standard rate 15% (2025 proposed increase to 15.5% withdrawn): [BTG]; https://www.sars.gov.za/media-release/sars-welcomes-court-order-relating-to-the-vat-rate-originally-announced-to-come-into-effect-on-1-may-2025/ VERIFIED
 * - Compulsory registration R2.3 million taxable supplies in any 12 months (or written contract), from 1 April 2026 (was R1 million);
 *   voluntary R120 000 (was R50 000). SARS notes amendments not yet promulgated but administers the new thresholds:
 *   [BFAQ]; https://www.sars.gov.za/types-of-tax/value-added-tax/register-for-vat/ VERIFIED
 * - Apply within 21 business days of exceeding (or expecting to exceed) the threshold: register-for-vat page above VERIFIED
 * - Tax periods: Category A/B two-monthly; Category C monthly if taxable supplies exceed R30 million; returns and payment by the
 *   25th, or last business day of the month on eFiling: https://www.sars.gov.za/types-of-tax/value-added-tax/tax-periods-for-vat-vendors/ VERIFIED
 * - Tax invoice within 21 days; full tax invoice at R5 000 and above; abridged R50 to under R5 000; none needed below R50: VAT 404 Guide (above) VERIFIED
 *
 * Employer taxes
 * - Register as employer within 21 business days of becoming an employer (unless no employee is liable for tax); PAYE registrants
 *   also register for UIF and SDL: [LEAF]; https://www.sars.gov.za/types-of-tax/pay-as-you-earn/ VERIFIED
 * - EMP201 and payment within 7 days after month end (last business day before if weekend/holiday): PAYE page above VERIFIED
 * - EMP501 interim (opens 21 Sept, closes 31 Oct 2026) and annual (1 April to 31 May 2027, subject to confirmation);
 *   late EMP501 penalty 1% of annual PAYE per month up to 10%: PAYE page above VERIFIED
 * - UIF 1% employee + 1% employer, ceiling R17 712 per month (since 1 June 2021), max R177.12 each:
 *   https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/ VERIFIED
 * - UIF excludes employees working under 24 hours a month: same page VERIFIED
 * - SDL 1% of total remuneration; exempt if annual remuneration under R500 000: [BTG] VERIFIED
 * - Owner-director UIF position: deliberately NOT stated (rules specific; referred to practitioner). UNVERIFIED, omitted
 * - ETI: mentioned by name only, no criteria: [LEAF] VERIFIED (name only)
 *
 * Dividends tax
 * - 20%, final tax, withheld by the paying company, paid with return by end of the month following payment: [BTG];
 *   https://www.sars.gov.za/wp-content/uploads/Ops/Guides/DT-GEN-01-G03-A-Quick-Guide-to-Dividends-Tax-External-Guide.pdf VERIFIED
 * - Loans to shareholders can have dividends tax / fringe benefit consequences: stated qualitatively only. VERIFIED (no figures)
 *
 * Compliance and practitioners
 * - Records kept five years from date of submission of the return (longer if under audit): [LEAF]; SMME Connect 15 VERIFIED
 * - Owner remains responsible even when using a practitioner: [LEAF] VERIFIED
 * - Tax practitioners must belong to a Recognised Controlling Body and register with SARS (s240 TAA):
 *   https://www.sars.gov.za/tax-practitioners/register-as-a-tax-practitioner/ ; https://www.sars.gov.za/tax-practitioners/controlling-bodies-for-tax-practitioners/ VERIFIED
 * - SARS never asks for passwords/OTPs/banking PINs by email, SMS or phone: SMME Connect 15 VERIFIED
 * - Companies registered with CIPC get an income tax reference automatically: [LEAF] VERIFIED
 *
 * RUNNING CASE (fictional): Khumalo Print & Signage (Pty) Ltd, Pinetown, KwaZulu-Natal. Owner and sole shareholder
 * Lindiwe Khumalo traded as a sole proprietor from 2023, incorporated and began trading as a company on 1 March 2026.
 * Financial year ends end of February. FY2027 = 1 March 2026 to 28 February 2027 (SBC rates for YoA ending 1 Apr 2026 to 31 Mar 2027 apply).
 *   Revenue excl VAT: Mar to Aug 6 x R120 000 = R720 000; Sep to Feb 6 x R230 000 = R1 380 000; total R2 100 000
 *   Costs excl Lindiwe's salary R1 380 000 -> profit before owner pay R720 000
 *   Lindiwe salary R25 000 x 12 = R300 000 -> taxable income R420 000
 *   SBC tax: 18 620 + 21% x 55 000 = R30 170; after-tax profit R389 830
 *   Dividend R150 000; dividends tax 20% = R30 000; Lindiwe receives R120 000; retained R239 830
 *   Lindiwe's tax on R300 000 salary: 44 118 + 26% x 54 900 = 58 392 - 17 820 = R40 572 (R3 381 a month)
 *   Total tax: 30 170 + 40 572 + 30 000 = R100 742
 *   If all after-tax profit paid as dividend: DT 77 966; total 148 708. Sole proprietor on R720 000: 194 653 - 17 820 = R176 833
 *   Provisional tax: estimate R420 000 -> R30 170; R15 085 by 31 Aug 2026, R15 085 by 26 Feb 2027 (28 Feb 2027 is a Sunday)
 *   VAT: contract signed Tue 1 Sep 2026, R110 000 a month; expected 12-month supplies 12 x R230 000 = R2 760 000 > R2.3m.
 *        Registered from 1 Oct 2026, Category A. Oct to Nov 2026: sales R460 000 -> output R69 000; purchases R200 000 -> input R30 000; pay R39 000
 *   Staff from 1 Sep 2026: Ayanda R22 000, Sizwe R14 000, Precious R9 000 a month
 *        UIF: 177.12 + 140 + 90 = 407.12 each side -> R814.24 a month
 *        PAYE (annualised, no deductions): Ayanda 264 000 -> 49 032 - 17 820 = 31 212 = R2 601; Sizwe 168 000 -> 30 240 - 17 820 = 12 420 = R1 035;
 *        Precious 108 000 -> 19 440 - 17 820 = 1 620 = R135; Lindiwe R3 381. Total PAYE R7 152
 *        SDL 1% x (25 000 + 45 000) = R700. September EMP201 total 7 152 + 814.24 + 700 = R8 666.24
 * Other examples: Sipho (micro business) turnover R900 000 -> turnover tax R3 000; normal tax on R450 000 profit = 100 737 - 17 820 = R82 917.
 *   Low-margin example: turnover R2 200 000 -> TT 12 500 + 24 000 = R36 500; normal tax on R150 000 = 27 000 - 17 820 = R9 180.
 */

const course: CourseContent = {
  slug: "sa-tax-for-small-business",
  description: `Tax is the part of running a business that keeps many South African owners awake at night. Not because the rules are impossible, but because nobody explained them in plain language before the first SARS letter arrived. Which taxes apply to you? When are they due? What happens if you get the estimate wrong? Should you register for VAT now or wait? How do you pay yourself from a company without paying tax twice?

**SA Tax for Small Business** answers those questions for owners of small and micro businesses. We follow one fictional business, Khumalo Print & Signage in Pinetown, through a full financial year: the move from sole proprietor to company, provisional tax payments, the contract that forces VAT registration, the first three employees and the owner's first dividend. Every figure is calculated with the 2026/27 rates and thresholds published by SARS, including the big Budget 2026 changes to the VAT and turnover tax thresholds.

This is not a course that turns you into a tax practitioner. It makes you an informed owner: someone who knows which obligations apply, sets money aside before it is due, keeps the records SARS expects, files on time and asks a practitioner the right questions. That alone saves most small businesses thousands of rands a year in penalties, interest and missed opportunities.`,
  outcomes: [
    "Identify which South African taxes apply to your business and how sole proprietors and companies are taxed differently",
    "Decide whether turnover tax or the small business corporation rates could suit your business, and what to ask a practitioner",
    "Estimate and schedule provisional tax payments, and avoid underestimation and late payment penalties",
    "Explain how VAT works, when registration is compulsory or worth doing voluntarily, and what a valid tax invoice needs",
    "Calculate monthly PAYE, UIF and SDL in principle and meet your EMP201 and EMP501 obligations",
    "Weigh salary against dividends when paying yourself from a company, including dividends tax",
    "Build a compliance calendar and record-keeping routine, and work effectively with a registered tax practitioner",
  ],
  audience: [
    "Owners of small and micro businesses who want to understand their tax obligations instead of fearing them",
    "Side-hustlers whose income is growing to the point where SARS obligations start to apply",
    "Professionals planning to start a business who want to choose a structure with tax in mind",
    "Founders who use an accountant but want to check the work and ask better questions",
  ],
  modules: [
    // ---------------- MODULE 1 ----------------
    {
      id: "m1-how-your-business-is-taxed",
      title: "How Your Business Is Taxed",
      summary:
        "The map of South African business taxes, how your structure changes the income tax you pay, and the two special regimes for small businesses: the small business corporation rates and turnover tax.",
      lessons: [
        {
          id: "m1-the-tax-map",
          title: "The tax map: what applies to you",
          minutes: 11,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General education, not tax advice",
              md: `This course explains how South African tax works for small businesses in general. It is not tax advice for your situation. Tax law changes every year and the right answer often depends on details this course cannot see. Before you act on anything here, especially registering, changing structure or paying yourself differently, speak to a **registered tax practitioner**. All figures are stated as they apply at the time of writing (2026, for the 2026/27 tax year). Always check the current figure on **sars.gov.za**.`,
            },
            {
              type: "text",
              md: `Most owners meet SARS one obligation at a time, usually when something goes wrong. A far better approach is to see the whole map once, then decide which parts apply to you. South African small businesses deal with five main groups of tax:

- **Income tax** on the profit of the business. Who pays it depends on your structure: you personally (sole proprietor or partner) or the company.
- **Provisional tax**, which is not a separate tax but a way of paying income tax in advance, twice a year, during the year you earn the profit.
- **Value-added tax (VAT)**, which registered businesses charge on their sales and pay over to SARS after deducting VAT they paid on purchases.
- **Employer taxes**: PAYE (employees' income tax that you deduct and pay over), UIF contributions and the Skills Development Levy.
- **Dividends tax**, when a company pays profits out to its shareholders.

On top of these sit the **special regimes** for small businesses: turnover tax for micro businesses and reduced income tax rates for small business corporations. They do not add tax; they replace or reduce it if you qualify.`,
            },
            {
              type: "table",
              caption: "Which taxes may apply, by situation (2026/27)",
              headers: ["Tax", "Sole proprietor", "Company", "Trigger"],
              rows: [
                ["Income tax", "Yes, on your personal return (ITR12)", "Yes, on the company return (ITR14)", "Taxable profit"],
                ["Provisional tax", "Yes, if you earn business income", "Yes, automatically", "Income not taxed through payroll"],
                ["VAT", "If you register", "If you register", "Compulsory above R2.3 million taxable supplies in 12 months"],
                ["PAYE, UIF, SDL", "If you employ people", "If you employ people (including paying yourself a salary)", "Becoming an employer"],
                ["Dividends tax", "No", "Yes, withheld when dividends are paid", "Paying a dividend"],
                ["Turnover tax (optional)", "If eligible", "If eligible", "Turnover up to R2.3 million"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Khumalo Print & Signage",
              md: `Throughout this course we follow **Lindiwe Khumalo**, who runs a print and signage business in Pinetown, KwaZulu-Natal. She prints banners, vehicle branding, shopfront signs and corporate stationery. She started in 2023 as a sole proprietor working from a rented unit with one large-format printer.

On **1 March 2026** she began trading through a new company, **Khumalo Print & Signage (Pty) Ltd**, of which she is the only shareholder and director. Its financial year ends at the end of February, so its first year (we call it **FY2027**) runs from 1 March 2026 to 28 February 2027. During that year she will sign a big contract, register for VAT, hire three people and pay herself a dividend for the first time. Each step brings a new tax obligation.`,
            },
            {
              type: "text",
              md: `Two principles run through everything that follows.

**First, you are responsible even when someone else does the work.** SARS states plainly that the business owner is ultimately responsible for filing and paying accurately and on time, whether or not a tax practitioner handles the work. If your bookkeeper misses a deadline, the penalty lands on you.

**Second, a lot of the money you collect is not yours.** VAT you charge customers, PAYE you deduct from staff and dividends tax you withhold all belong to SARS from the moment you collect them. Businesses that treat this money as working capital are the ones that end up with debt they cannot pay. A separate tax savings account, topped up every time money comes in, is the single most useful habit in this course.`,
            },
            {
              type: "scenario",
              title: "The first SARS letter",
              situation: `A friend of Lindiwe's, Bongani, has run a mobile car-wash business for two years as a side hustle. It now brings in about R25 000 a month. He has never registered anything with SARS beyond his personal tax number from his old job. He has just received a letter from SARS asking him to explain deposits into his bank account. He asks Lindiwe what to do.`,
              question: "What is the best advice for Bongani?",
              options: [
                {
                  text: "Ignore it. SARS sends these letters to everyone, and small businesses are not really on their radar.",
                  quality: "poor",
                  feedback:
                    "SARS increasingly uses bank and third-party data to find undeclared income. Ignoring correspondence leads to estimated assessments, penalties and interest, and makes any later conversation much harder.",
                },
                {
                  text: "Close the bank account and start taking payment in cash so the problem goes away.",
                  quality: "poor",
                  feedback:
                    "This does not remove the tax owed on income already earned, and deliberately hiding income moves the problem from penalties towards possible criminal liability. It also makes it harder to borrow or win larger clients later.",
                },
                {
                  text: "Gather his records of income and expenses, see a registered tax practitioner quickly, and respond to SARS on time with an accurate picture, declaring the business income.",
                  quality: "best",
                  feedback:
                    "This is the right path. Business income must be declared, and expenses incurred to earn it can reduce the taxable amount. Responding on time, with records and professional help, limits penalties and often opens the door to a payment arrangement if he cannot pay at once.",
                },
                {
                  text: "Respond himself, explaining that the deposits are just a hobby and not real business income.",
                  quality: "poor",
                  feedback:
                    "R25 000 a month from washing cars for paying customers is business income. Telling SARS it is a hobby would be a false statement, which turns a routine query into a much bigger problem, with penalties and possible criminal exposure. Responding on time is right; responding with an inaccurate story is not. He needs to declare the income properly, ideally with a practitioner's help.",
                },
              ],
            },
            {
              type: "reflection",
              key: "tax-map-self-check",
              prompt: "Go through the tax map table. Which of these taxes apply to your business today, which will apply in the next year as you grow, and which ones are you unsure about?",
            },
            {
              type: "takeaways",
              items: [
                "The main business taxes are income tax, provisional tax, VAT, employer taxes (PAYE, UIF, SDL) and dividends tax.",
                "Turnover tax and the small business corporation rates are special regimes that can reduce tax if you qualify.",
                "You remain responsible for compliance even when a practitioner does the work.",
                "VAT, PAYE and withheld dividends tax belong to SARS from the moment you collect them: keep them in a separate account.",
              ],
            },
          ],
        },
        {
          id: "m1-sole-proprietor-vs-company",
          title: "Sole proprietor or company: how each is taxed",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The structure you trade through decides **who** pays income tax on the profit, and at **what rates**.

A **sole proprietor** is not separate from the owner for tax purposes. The business profit is added to any other income you have (a salary, rental income, interest) and taxed on your personal income tax return, the ITR12, at the individual rates. Rates rise as your income rises, from 18% up to 45% on the top slice.

A **company** (a private company, "(Pty) Ltd") is a separate taxpayer. It pays tax on its own taxable income on the ITR14. The standard company rate is a flat **27%**. Qualifying small companies pay lower rates on the first part of their income under the **small business corporation (SBC)** rules. When the owner later takes money out of the company, as salary or dividends, that creates a second layer of tax, which we cover in Module 4.

Partnerships are taxed like sole proprietors: each partner declares their share of the profit on their own return.`,
            },
            {
              type: "table",
              caption: "Individual income tax rates, 1 March 2026 to 28 February 2027 (source: SARS Budget 2026 Tax Guide)",
              headers: ["Taxable income (R)", "Tax"],
              rows: [
                ["1 to 245 100", "18% of taxable income"],
                ["245 101 to 383 100", "R44 118 + 26% of the amount above R245 100"],
                ["383 101 to 530 200", "R79 998 + 31% of the amount above R383 100"],
                ["530 201 to 695 800", "R125 599 + 36% of the amount above R530 200"],
                ["695 801 to 887 000", "R185 215 + 39% of the amount above R695 800"],
                ["887 001 to 1 878 600", "R259 783 + 41% of the amount above R887 000"],
                ["1 878 601 and above", "R666 339 + 45% of the amount above R1 878 600"],
              ],
            },
            {
              type: "text",
              md: `From the tax calculated with the table, every individual deducts the **primary rebate** of **R17 820** (with extra rebates from age 65 and 75). The effect is that a person under 65 pays no income tax on taxable income up to **R99 000** for 2026/27.

The small business corporation table, for company years of assessment ending between 1 April 2026 and 31 March 2027, looks like this:`,
            },
            {
              type: "table",
              caption: "Small business corporation rates (years of assessment ending 1 April 2026 to 31 March 2027)",
              headers: ["Taxable income (R)", "Tax"],
              rows: [
                ["1 to 99 000", "0%"],
                ["99 001 to 365 000", "7% of the amount above R99 000"],
                ["365 001 to 550 000", "R18 620 + 21% of the amount above R365 000"],
                ["550 001 and above", "R57 470 + 27% of the amount above R550 000"],
              ],
            },
            {
              type: "framework",
              title: "Does the company qualify as a small business corporation?",
              intro: "SARS applies the SBC rates automatically when you indicate on the ITR14 that the company is a small business and it meets every requirement for the whole year. The main tests are:",
              steps: [
                { name: "Shareholders are individuals", description: "Every shareholder must be a natural person **at all times** during the year. One day with a company or trust as a shareholder disqualifies the year." },
                { name: "No shares in other companies", description: "Shareholders generally may not hold shares in other private companies, with limited exceptions (such as listed shares and certain collective investments). Owners with several companies often fail this test." },
                { name: "Gross income not above R20 million", description: "The company's gross income for the year may not exceed **R20 million**." },
                { name: "Limited investment and personal service income", description: "Not more than 20% of receipts may come from investment income plus income from \"personal services\" (for example consulting, accounting, legal or similar professional work performed by the owner)." },
                { name: "Not a personal service provider", description: "A business that mainly sells the owner's professional services generally only qualifies if it employs at least three full-time employees who are not shareholders or connected to them, throughout the year." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Lindiwe's numbers, two ways",
              md: `In FY2027 Khumalo Print & Signage expects **revenue of R2 100 000** (excluding VAT) and costs of **R1 380 000** before paying Lindiwe anything. Profit before owner pay is **R720 000**.

**If she had stayed a sole proprietor**, all R720 000 would be taxed in her hands:
R185 215 + 39% × (R720 000 - R695 800) = R185 215 + R9 438 = R194 653, less the R17 820 rebate = **R176 833**.

**Through the company**, she pays herself a salary of R25 000 a month (R300 000 for the year). The salary is a deductible expense, so the company's taxable income is R720 000 - R300 000 = **R420 000**. Printing is not a personal service and she is the only shareholder, so the company qualifies as an SBC:
R18 620 + 21% × (R420 000 - R365 000) = R18 620 + R11 550 = **R30 170** company tax.

Her personal tax on the R300 000 salary is R44 118 + 26% × R54 900 = R58 392, less R17 820 = **R40 572**. So far the total is R70 742, but R389 830 of profit still sits in the company. When it is paid out as dividends, a further 20% dividends tax applies (Module 4).`,
            },
            {
              type: "text",
              md: `Notice what the comparison does and does not show. The company route is cheaper here **because the company qualifies for the SBC rates** and because a salary splits the profit across two sets of lower brackets. It would look very different for a consultant who fails the personal service test and pays 27% from the first rand, or for an owner with a trust as shareholder.

Tax is also only one factor. A company costs more to run (accounting fees, CIPC annual returns, separate bank accounts) but separates business debts from your personal assets, makes it easier to bring in partners or investors, and often reassures larger clients. The course *Structuring & Registering Your Business* covers those non-tax factors. The decision deserves a practitioner's model with your real numbers.`,
            },
            {
              type: "scenario",
              title: "The consultant's company",
              situation: `Lerato is an HR consultant working alone. She earns about R900 000 a year in fees and has almost no expenses. A friend tells her to "open a (Pty) Ltd because small companies pay 0% on the first R99 000 and only 7% after that." She has no employees and plans to do all the client work herself.`,
              question: "What should Lerato understand before she incorporates?",
              options: [
                {
                  text: "Her friend is right: any small company gets the SBC rates, so she will save a lot of tax.",
                  quality: "poor",
                  feedback:
                    "The SBC rates have strict requirements. A one-person consulting company where the owner performs the services is likely to fall foul of the personal service rules and would then pay the standard company rate, with extra rules possibly applying to personal service providers.",
                },
                {
                  text: "Because she performs professional services herself with no employees, her company may not qualify for SBC rates. She should ask a practitioner to model the company and sole proprietor routes before deciding.",
                  quality: "best",
                  feedback:
                    "Exactly. The personal service test (and the three full-time employee rule) is the crux. A practitioner can show her the after-tax result of each route, including dividends tax and running costs, and flag any special rules that apply to personal service providers.",
                },
                {
                  text: "She should incorporate and simply describe her work as \"training\" rather than consulting so the rules do not apply.",
                  quality: "poor",
                  feedback:
                    "Relabelling the same activity does not change its tax character and risks penalties for misrepresentation. The test looks at the substance of what the company does.",
                },
                {
                  text: "Companies always pay 27%, so she should never incorporate.",
                  quality: "ok",
                  feedback:
                    "This overcorrects. Many small companies do qualify for the SBC rates, and there are non-tax reasons to incorporate. The right answer comes from checking her facts against the rules, not from a blanket rule either way.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Sole proprietors and partners pay income tax on business profit at individual rates (18% to 45%) on their ITR12.",
                "Companies pay 27% on taxable income, or the lower SBC rates if they meet every SBC requirement for the whole year.",
                "The SBC tests (natural-person shareholders, no other shareholdings, gross income up to R20 million, limited personal service income) decide a lot.",
                "Compare structures on total tax, including the tax when profits leave the company, and include running costs.",
              ],
            },
          ],
        },
        {
          id: "m1-turnover-tax",
          title: "Turnover tax for micro businesses",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `**Turnover tax** is a simplified tax for micro businesses. Instead of calculating profit (income less deductible expenses), you pay a small percentage of your **turnover**. One tax replaces several: SARS says turnover tax replaces income tax, provisional tax, capital gains tax and dividends tax for the business, and replaces VAT unless you choose to stay registered for VAT as well. Employer obligations (PAYE, UIF, SDL) still apply if you employ people.

Budget 2026 made turnover tax far more relevant. From **1 April 2026** the qualifying turnover limit rose from R1 million to **R2.3 million**, and the band taxed at 0% widened to **R600 000**.`,
            },
            {
              type: "table",
              caption: "Turnover tax rates for 2026/27 (individuals: 1 March 2026 to 28 February 2027; companies: years ending 1 April 2026 to 31 March 2027)",
              headers: ["Taxable turnover (R)", "Tax"],
              rows: [
                ["1 to 600 000", "0%"],
                ["600 001 to 950 000", "1% of turnover above R600 000"],
                ["950 001 to 1 400 000", "R3 500 + 2% of turnover above R950 000"],
                ["1 400 001 and above (up to R2.3 million)", "R12 500 + 3% of turnover above R1 400 000"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "When turnover tax shines, and when it hurts",
              md: `**Sipho** runs a small IT repair business from home as a sole proprietor. His turnover is **R900 000** a year and his costs are low, so his profit is about **R450 000**.

- Turnover tax: 1% × (R900 000 - R600 000) = **R3 000**.
- Normal income tax on R450 000 profit: R79 998 + 31% × (R450 000 - R383 100) = R100 737, less R17 820 = **R82 917**.

For a high-margin micro business, the difference is enormous.

Now take **Nomsa**, who resells building materials. Her turnover is **R2 200 000** but margins are thin and her profit is only **R150 000**.

- Turnover tax: R12 500 + 3% × (R2 200 000 - R1 400 000) = **R36 500**.
- Normal income tax on R150 000: 18% × R150 000 = R27 000, less R17 820 = **R9 180**.

Because turnover tax ignores expenses, it punishes low-margin businesses. The rule of thumb: the higher your margin, the more attractive turnover tax becomes.`,
            },
            {
              type: "framework",
              title: "Turnover tax checklist",
              intro: "Before you raise turnover tax with your practitioner, check these points:",
              steps: [
                { name: "Turnover", description: "Is your qualifying turnover expected to stay at or below **R2.3 million** for the year? If you grow past it, you leave the system." },
                { name: "Type of income", description: "Businesses where more than 20% of receipts come from professional services (and, for companies, investment income) do not qualify. Personal service providers and labour brokers without an exemption certificate are also excluded." },
                { name: "Ownership", description: "There are rules about the owners' interests in other companies. Your practitioner should confirm these against the current SARS guide for micro businesses." },
                { name: "Margin", description: "Compare turnover tax with normal income tax on your expected profit, as Sipho and Nomsa did." },
                { name: "VAT", description: "Your customers may need you to be VAT-registered (see Module 3). You can stay in VAT while on turnover tax, but that means running two systems." },
                { name: "Timing", description: "Register before the start of the tax year (1 March) or within two months of starting to trade. Payments (TT02) are due by the last business day of August and February, with an annual TT03 return." },
              ],
            },
            {
              type: "text",
              md: `Why did Lindiwe not choose turnover tax for her company? Her FY2027 turnover of R2.1 million would have been under the limit. But her practitioner pointed out two problems. First, her new contract takes her **annual run-rate to about R2.76 million**, above the R2.3 million ceiling, so she would soon have to leave the system. Second, her clients are almost all VAT-registered companies, and she must register for VAT anyway. For her, the SBC rates are a better long-term fit. For a high-margin business that will stay small, turnover tax can be the simplest and cheapest option available.`,
            },
            {
              type: "scenario",
              title: "The hairdresser's choice",
              situation: `Zanele owns a hair salon in Soweto as a sole proprietor. Her turnover is R1 100 000 a year. Rent, products and her two stylists' wages leave her a profit of R260 000. A friend says turnover tax is "always cheaper for small businesses".`,
              question: "What should Zanele do?",
              options: [
                {
                  text: "Register for turnover tax immediately; it is always cheaper below R2.3 million.",
                  quality: "poor",
                  feedback:
                    "Not always. Turnover tax on R1 100 000 is R3 500 + 2% × R150 000 = R6 500. Normal tax on R260 000 profit is R44 118 + 26% × R14 900 = R47 992, less R17 820 = R30 172, so here turnover tax would indeed be cheaper. But she should check eligibility and timing first rather than act on a slogan.",
                },
                {
                  text: "Work out both numbers, check eligibility with a practitioner, and if it still makes sense, register before the next tax year starts on 1 March.",
                  quality: "best",
                  feedback:
                    "Right. On these numbers turnover tax looks far cheaper (about R6 500 against about R30 172), and a salon is not a professional service. She still needs to confirm eligibility, remember that PAYE and UIF for her stylists continue, and register in time for the year she wants it to apply.",
                },
                {
                  text: "Avoid turnover tax because she has employees, and employers cannot use it.",
                  quality: "poor",
                  feedback:
                    "Having employees does not exclude a business from turnover tax. She simply continues to meet her employer obligations (PAYE, UIF and, if payroll is large enough, SDL) alongside it.",
                },
                {
                  text: "Stay on normal income tax; turnover tax is only for informal traders.",
                  quality: "ok",
                  feedback:
                    "Staying put is safe but probably expensive here. Turnover tax is open to sole proprietors, partnerships, close corporations, companies and co-operatives that qualify, not only informal traders.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "From 1 April 2026, turnover tax is available to qualifying micro businesses with turnover up to R2.3 million, and the first R600 000 is taxed at 0%.",
                "It replaces income tax, provisional tax, CGT and dividends tax for the business; VAT registration is optional alongside it.",
                "It ignores expenses, so it suits high-margin businesses and can cost low-margin businesses more.",
                "Professional service businesses, personal service providers and some labour brokers are excluded; check eligibility and register in time.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "Thabo is a sole proprietor plumber who also earns R60 000 a year in rental income. How is his plumbing profit taxed?",
          options: [
            "It is added to his rental income and taxed at individual rates on his personal return",
            "The business pays a flat 27% on the plumbing profit",
            "Only the rental income is taxed because sole proprietors are exempt below R2.3 million",
            "It is taxed separately at the small business corporation rates",
          ],
          correctIndex: 0,
          explanation:
            "A sole proprietor is not a separate taxpayer. Business profit is added to other income and taxed at the individual rates on the ITR12. The 27% and SBC rates apply to companies.",
        },
        {
          id: "m1-q2",
          prompt: "A (Pty) Ltd has two shareholders: the founder and a family trust. Its gross income is R4 million. What is the most likely position on the SBC rates?",
          options: [
            "It qualifies because its gross income is far below R20 million",
            "It qualifies for half the year only",
            "It does not qualify, because every shareholder must be a natural person at all times during the year",
            "It qualifies if the trust's share is below 50%",
          ],
          correctIndex: 2,
          explanation:
            "A trust is not a natural person. The SBC rules require all shareholders to be natural persons throughout the year, so the company pays the standard 27% rate regardless of its size.",
        },
        {
          id: "m1-q3",
          prompt: "A micro business has turnover of R1 800 000 and profit of R120 000. Using 2026/27 figures, which is true?",
          options: [
            "Turnover tax is cheaper because it is a simplified regime",
            "Both regimes give exactly the same result",
            "The business is too large for turnover tax",
            "Normal income tax is likely cheaper because turnover tax (R24 500) ignores expenses on a thin margin",
          ],
          correctIndex: 3,
          explanation:
            "Turnover tax = R12 500 + 3% × R400 000 = R24 500. Normal tax on R120 000 for an individual under 65 = 18% × R120 000 = R21 600 less R17 820 = R3 780. With thin margins, a tax on turnover costs more.",
        },
        {
          id: "m1-q4",
          prompt: "A one-person engineering consultancy company with no employees earns R1.2 million a year from the founder's own consulting work. What should the founder expect?",
          options: [
            "Automatic SBC rates, because gross income is under R20 million",
            "The personal service rules are likely to exclude it from SBC rates, so it should plan for the standard company rate unless it meets the employee requirement",
            "Turnover tax, because its turnover is under R2.3 million",
            "No company tax, because the founder pays personal tax",
          ],
          correctIndex: 1,
          explanation:
            "Income from personal services performed by the owner counts against the SBC 20% test, and a personal service business generally needs three or more full-time unconnected employees to qualify. Professional services also exclude it from turnover tax.",
        },
      ],
    },
    // ---------------- MODULE 2 ----------------
    {
      id: "m2-provisional-tax-annual-cycle",
      title: "Provisional Tax and the Annual Cycle",
      summary:
        "How provisional tax works, who must pay it, how to estimate and schedule the payments, and how to avoid the penalties and interest that catch many owners. Also: the annual returns and deadlines that close each year.",
      lessons: [
        {
          id: "m2-provisional-tax-basics",
          title: "Provisional tax: who, when and how much",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Employees pay tax every month through PAYE. Business owners and companies have no employer deducting tax for them, so SARS collects it in advance through **provisional tax**. It is not an extra tax. It is a series of advance payments towards your final income tax for the year, based on your own estimate of taxable income.

**Who is a provisional taxpayer?**
- **Every company** is automatically a provisional taxpayer once it is registered for income tax.
- **Individuals** who earn income other than a salary, such as business profits, rental income or consulting fees, generally must register as provisional taxpayers.
- An individual is excused if they carry on no business and their taxable income will not exceed the tax threshold, or if their only non-salary income (interest, dividends, rental and similar) is **R30 000 or less** for the year.

A sole proprietor with any real business income should therefore expect to be a provisional taxpayer.`,
            },
            {
              type: "table",
              caption: "Provisional tax payments for a February year end (individuals and most small companies)",
              headers: ["Payment", "Due", "What you pay"],
              rows: [
                ["First (IRP6)", "Within six months of the start of the year: 31 August (or the last business day before it)", "About half of your estimated tax for the year"],
                ["Second (IRP6)", "By the last business day of the year of assessment: the end of February", "The balance of your estimated tax for the year, less the first payment"],
                ["Third (voluntary top-up)", "Last business day of September for February year ends (other year ends: within six months of year end)", "Any shortfall, to reduce or avoid interest once your final figures are known"],
              ],
            },
            {
              type: "text",
              md: `Companies with year ends other than February follow the same pattern relative to their own year: first payment six months in, second at year end. You submit an **IRP6** return on eFiling for each payment, showing your estimate and the tax due. Businesses registered for turnover tax do not submit IRP6s; they make TT02 payments instead.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Lindiwe's provisional tax for FY2027",
              md: `In August 2026, Lindiwe and her practitioner prepare the company's first estimate. They expect taxable income of **R420 000** for the year (R720 000 profit before her salary, less her R300 000 salary), giving SBC tax of **R30 170**.

- **First payment:** half of R30 170 = **R15 085**, submitted and paid by **Monday 31 August 2026**.
- **Second payment:** by the last business day of February 2027. Because 28 February 2027 is a Sunday, that is **Friday 26 February 2027**. In February they update the estimate with real figures. If it is still R420 000, the second payment is R30 170 - R15 085 = **R15 085**.

Lindiwe's salary is taxed through payroll every month (Module 4), so she is not paying personal provisional tax on it. If she also earned rental income or consulting fees personally, she would need her own provisional tax as an individual.`,
            },
            {
              type: "framework",
              title: "Estimating without guessing",
              intro: "A good estimate is a short, repeatable process, not a number pulled from the air the night before.",
              steps: [
                { name: "Start from actuals", description: "Take the management accounts for the months that have passed (six months for the first payment, eleven or so for the second)." },
                { name: "Project the rest", description: "Add a realistic projection for the remaining months, including known contracts, seasonal patterns and planned expenses." },
                { name: "Adjust for tax", description: "Remove non-deductible items (such as fines) and include tax allowances your practitioner identifies, to move from accounting profit to estimated taxable income." },
                { name: "Apply the right table", description: "Use the company, SBC or individual tables for the year, and deduct rebates for individuals." },
                { name: "Keep the working", description: "File the spreadsheet with the IRP6. If SARS ever questions the estimate, your working shows it was made seriously." },
              ],
            },
            {
              type: "scenario",
              title: "A slow first half",
              situation: `It is the end of August. Mpho runs an events company whose busiest months are November and December. His first six months show a small loss. Last year's taxable income was R680 000, and bookings for the festive season look strong. His bookkeeper suggests submitting a nil estimate because "you made a loss so far".`,
              question: "What is the best approach to Mpho's first provisional payment?",
              options: [
                {
                  text: "Submit nil; the first payment only reflects the first six months.",
                  quality: "poor",
                  feedback:
                    "Provisional tax is based on an estimate of taxable income for the whole year, not on year-to-date results. A nil estimate when strong trading is expected sets him up for a large second payment, possible interest and a weak position if SARS questions the estimate.",
                },
                {
                  text: "Estimate the full year realistically, including the expected festive season, and pay about half the resulting tax now.",
                  quality: "best",
                  feedback:
                    "That is how provisional tax is meant to work. His estimate should reflect the full year, seasonality included. If the season disappoints, the second estimate in February can be lowered.",
                },
                {
                  text: "Pay exactly half of last year's tax, without looking at this year at all.",
                  quality: "ok",
                  feedback:
                    "Using last year as an anchor is not unreasonable for a first estimate, and it links to how SARS's \"basic amount\" works. But a genuine estimate of this year is better, especially when the business has changed.",
                },
                {
                  text: "Skip the first payment and pay everything with the second payment in February.",
                  quality: "poor",
                  feedback:
                    "Missing or underpaying the first payment can attract a 10% late payment penalty on the amount not paid, plus interest. Cash flow pressure is a reason to talk to SARS, not to skip the payment.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Provisional tax is advance payment of income tax, based on your estimate of taxable income for the whole year.",
                "Companies are provisional taxpayers automatically; individuals with business or other non-salary income usually are too.",
                "For a February year end: first payment by 31 August, second by the last business day of February, optional top-up by the end of September.",
                "Build each estimate from actuals plus a realistic projection, and keep the working.",
              ],
            },
          ],
        },
        {
          id: "m2-penalties-and-annual-returns",
          title: "Penalties, interest and the annual returns",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Provisional tax has two kinds of sting: **late payment** and **underestimation**. Both are avoidable.

**Late payment.** If a provisional payment is late or short, a penalty of **10%** of the amount not paid on time can be added, plus interest at SARS's prescribed rate. The same 10% late payment penalty applies to other taxes such as VAT and PAYE. Interest rates change with the prime rate, so check the current rate on SARS's interest rate tables.

**Underestimation.** SARS wants your second estimate (the one in February) to be reasonably close to your final taxable income. The test depends on the size of your final taxable income:`,
            },
            {
              type: "table",
              caption: "The underestimation penalty tests (at the time of writing)",
              headers: ["Final taxable income", "Your second estimate must be at least", "Penalty if not"],
              rows: [
                ["More than R1 million", "80% of the final taxable income", "20% of the shortfall in tax (tax on 80% of final income, less provisional tax and other credits paid)"],
                ["R1 million or less", "The lesser of 90% of final taxable income and the \"basic amount\" (broadly, your last assessed taxable income)", "20% of the shortfall in tax, calculated on the lower of those two amounts"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "A proposed change to watch",
              md: `The draft **Tax Administration Laws Amendment Bill, 2026**, published for comment on 30 July 2026, proposes raising the R1 million dividing line to **R1.8 million**. At the time of writing this is **only a proposal** and the R1 million line still applies. Ask your practitioner whether it has been enacted and from when.`,
            },
            {
              type: "text",
              md: `In practice, the safest habits are simple: update your second estimate with near-final figures in February, pay on time, and if your final numbers come in higher, make the **voluntary third payment** (end of September for February year ends) to limit interest.

The annual cycle then closes with the **income tax return**:

- **Companies** submit the **ITR14** within **12 months** of their financial year end. For Khumalo Print & Signage, FY2027 ends on 28 February 2027, so the ITR14 is due by the end of February 2028. SARS stresses this applies to every registered company, including dormant ones.
- **Individuals**, including sole proprietors, submit the **ITR12** during SARS's annual filing season. In the 2026 filing season, the deadline for provisional taxpayers is **22 January 2027** (non-provisional taxpayers had until 23 October 2026). SARS announces the dates every year.
- **Turnover tax** businesses submit the annual **TT03** return.

Late returns attract **administrative non-compliance penalties**, a fixed monthly amount that SARS says ranges from **R250 to at least R16 000 per month**, depending on your taxable income, for as long as the return is outstanding.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "What if Lindiwe gets it wrong?",
              md: `Suppose a big signage job lands in February and the company's final taxable income for FY2027 turns out to be **R500 000** instead of R420 000. The final tax is R18 620 + 21% × R135 000 = **R46 970**, against R30 170 paid in provisional tax.

Because final taxable income is below R1 million, the test compares her R420 000 estimate with the lesser of 90% of R500 000 (R450 000) and the company's basic amount. Her estimate is below R450 000, so whether a penalty applies depends on the basic amount. This is the company's first year and it has no previous assessment, so her practitioner checks how the rules treat that before advising her. Either way, she owes the R16 800 balance, and interest may run on it, so the practitioner suggests paying it as a voluntary third payment by the end of September 2027.

The better fix would have been in February: a large job that was already likely should have gone into the second estimate. The lesson: update the February estimate carefully, and keep cash aside for surprises.`,
            },
            {
              type: "scenario",
              title: "The February estimate",
              situation: `It is late February. Ruth's company has had a strong year. Her management accounts show taxable income of about R1 400 000. Her accountant has not yet finalised the year and suggests submitting the second estimate at last year's figure of R900 000 "to keep cash in the business for now".`,
              question: "What is the best response?",
              options: [
                {
                  text: "Go with R900 000; any balance can be paid with the ITR14 later without consequence.",
                  quality: "poor",
                  feedback:
                    "With final taxable income above R1 million, the estimate must be at least 80% of the final figure. R900 000 is about 64% of R1 400 000, so a 20% underestimation penalty on the shortfall is likely, plus interest.",
                },
                {
                  text: "Estimate close to R1 400 000 based on the management accounts and pay the resulting balance, using an overdraft if needed.",
                  quality: "best",
                  feedback:
                    "This matches the estimate to the best available information and protects her from the underestimation penalty. If cash is genuinely short, borrowing briefly is usually cheaper than a 20% penalty plus interest.",
                },
                {
                  text: "Estimate R1 120 000, exactly 80% of the expected figure, to keep as much cash as possible.",
                  quality: "ok",
                  feedback:
                    "This might just avoid the penalty if the final number is exactly R1 400 000, but there is no margin for error. If final income comes in higher, she falls below 80%. She will also pay interest on the shortfall.",
                },
                {
                  text: "Skip the second estimate and wait for the final figures.",
                  quality: "poor",
                  feedback:
                    "Missing the second return and payment exposes her to late payment penalties, interest and the underestimation penalty. SARS can also estimate on her behalf.",
                },
              ],
            },
            {
              type: "reflection",
              key: "provisional-tax-habit",
              prompt: "What percentage of each month's profit would you need to set aside to cover your provisional tax comfortably? Where will that money sit until it is due?",
            },
            {
              type: "takeaways",
              items: [
                "Late provisional tax payments can attract a 10% penalty on the amount not paid, plus interest.",
                "Underestimation penalties are 20% of the tax shortfall: the 80% test applies above R1 million taxable income; the 90% or basic amount test applies at or below it.",
                "A draft 2026 bill proposes moving the R1 million line to R1.8 million; it is not law until enacted.",
                "Companies file the ITR14 within 12 months of year end; individuals file the ITR12 in SARS's filing season; late returns attract monthly penalties.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "A sole proprietor with a February tax year expects business taxable income of R380 000 for the year. When should the first provisional payment be made?",
          options: [
            "When the ITR12 is submitted in filing season",
            "By the last business day of February",
            "By 31 August (or the last business day before it)",
            "Only if SARS sends a letter requesting it",
          ],
          correctIndex: 2,
          explanation:
            "The first provisional payment is due within six months of the start of the year of assessment, which is 31 August for a year starting 1 March. The second is due at the end of February.",
        },
        {
          id: "m2-q2",
          prompt: "A company's final taxable income is R2 million. Which second estimate is the lowest that passes the underestimation test?",
          options: [
            "R1 600 000",
            "R1 000 000",
            "Last year's taxable income, whatever it was",
            "R1 800 000",
          ],
          correctIndex: 0,
          explanation:
            "Above R1 million, the second estimate must be at least 80% of final taxable income: 80% × R2 million = R1 600 000. R1 800 000 also passes, but it is not the lowest.",
        },
        {
          id: "m2-q3",
          prompt: "A company's year ends on 30 June. When is its ITR14 due?",
          options: [
            "By 31 August of the same year",
            "Within 12 months of 30 June, so by the following 30 June",
            "By the provisional taxpayer filing season deadline in January",
            "Within six months of 30 June",
          ],
          correctIndex: 1,
          explanation:
            "Companies must submit the ITR14 within 12 months after their financial year end, whatever that year end is. The January filing deadline applies to individuals who are provisional taxpayers.",
        },
        {
          id: "m2-q4",
          prompt: "After finalising her accounts in August, a sole proprietor finds her February provisional estimate was too low and she owes R22 000 more. What is the sensible step?",
          options: [
            "Wait for the assessment; interest only starts once SARS issues it",
            "Amend the February estimate upward on eFiling now",
            "Pay nothing until SARS asks, because the estimate was made in good faith",
            "Make a voluntary third payment by the end of September to limit interest",
          ],
          correctIndex: 3,
          explanation:
            "The voluntary third (top-up) payment exists for exactly this situation. For February year ends it is due by the last business day of September and reduces or avoids interest on the shortfall.",
        },
      ],
    },
    // ---------------- MODULE 3 ----------------
    {
      id: "m3-vat",
      title: "VAT Without the Panic",
      summary:
        "How VAT works for a vendor, when registration becomes compulsory and when voluntary registration is worth it, what a valid tax invoice needs, and how VAT periods and returns run.",
      lessons: [
        {
          id: "m3-how-vat-works",
          title: "How VAT works: output, input and the money in between",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `VAT is a tax on consumption, collected in stages by businesses. At the time of writing the standard rate is **15%**. (A planned increase announced in 2025 was withdrawn, and the Budget 2026 tax guide confirms 15%.)

A VAT-registered business, called a **vendor**, does three things:

1. It charges **output VAT** of 15% on its taxable sales.
2. It claims back **input VAT** it paid on business purchases, provided it holds valid tax invoices.
3. It pays SARS the difference (output minus input) for each VAT period. If input exceeds output, SARS owes the vendor a refund.

The end consumer, who cannot claim anything back, bears the tax. Each business in the chain only pays VAT on the value it added, which is where the name comes from.`,
            },
            {
              type: "table",
              caption: "Three kinds of supply",
              headers: ["Type", "VAT charged", "Can the supplier claim input VAT?", "Examples"],
              rows: [
                ["Standard-rated", "15%", "Yes", "Most goods and services: signage, consulting, building work, retail goods"],
                ["Zero-rated", "0%", "Yes", "Certain basic foodstuffs, exports of goods (with proof), some fuel"],
                ["Exempt", "None", "No", "Certain financial services, residential rental, public transport by road"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Zero-rated is not the same as exempt",
              md: `Zero-rated and exempt supplies both mean the customer pays no VAT. The difference is on the supplier's side. A vendor making **zero-rated** supplies can still claim input VAT on its costs, which often leads to refunds. A business making only **exempt** supplies cannot register for VAT on them and cannot claim input VAT, so VAT on its costs becomes a real cost. The detailed lists are in SARS's VAT 404 Guide for Vendors.`,
            },
            {
              type: "text",
              md: `Two practical consequences matter for owners.

**VAT is not your income.** If Lindiwe invoices a client R23 000 including VAT, R3 000 belongs to SARS. Her revenue is R20 000. Businesses that budget on VAT-inclusive receipts overstate their income by 15% and are shocked by every VAT payment. Keep your books, prices and management reports **excluding VAT** wherever you can.

**VAT changes your cash flow.** You may pay SARS VAT on an invoice your customer has not yet paid (most small vendors account on the invoice basis). Equally, a big equipment purchase can create a refund. Plan VAT payments into your cash flow forecast, as the course *Cash Flow Survival* shows.`,
            },
            {
              type: "scenario",
              title: "The VAT-inclusive budget",
              situation: `A newly registered vendor, Kagiso, runs a joinery business. In his first VAT period he banks R345 000 from customers, all VAT-inclusive. He spends R230 000 (including VAT) on timber, hardware and a sanding machine, all with valid tax invoices. He believes his "profit" for the period is R115 000 and spends most of it on a new bakkie deposit.`,
              question: "What has Kagiso missed?",
              options: [
                {
                  text: "Nothing. Profit is cash in minus cash out.",
                  quality: "poor",
                  feedback:
                    "Part of what he banked is SARS's money. Output VAT on R345 000 inclusive is R45 000 (R345 000 × 15/115), and input VAT on R230 000 is R30 000. He owes SARS R15 000, which he has partly spent.",
                },
                {
                  text: "He owes SARS about R15 000 in net VAT, and his real figures should be measured excluding VAT: R300 000 sales and R200 000 costs.",
                  quality: "best",
                  feedback:
                    "Right. Output VAT R45 000 less input VAT R30 000 = R15 000 payable. Excluding VAT, sales are R300 000 and costs R200 000, a difference of R100 000 (before treating the sanding machine as an asset rather than an expense). The VAT should have gone into a separate account.",
                },
                {
                  text: "He owes SARS 15% of the R345 000 he banked, about R51 750.",
                  quality: "poor",
                  feedback:
                    "Two errors: VAT in an inclusive amount is 15/115 of it (R45 000), not 15%; and he can deduct input VAT on his purchases. His net liability is R15 000.",
                },
                {
                  text: "He only needs to worry about VAT once a customer asks for a tax invoice.",
                  quality: "poor",
                  feedback:
                    "Once registered, a vendor must account for output VAT on all taxable supplies, whether or not the customer wants a tax invoice.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "VAT is charged at 15% on standard-rated supplies; zero-rated supplies carry 0% but allow input claims; exempt supplies carry no VAT and no input claims.",
                "Vendors pay SARS output VAT less input VAT for each period, or receive a refund.",
                "To find the VAT inside an inclusive amount, multiply by 15/115.",
                "Run your books and decisions on VAT-exclusive figures, and keep VAT in a separate account.",
              ],
            },
          ],
        },
        {
          id: "m3-registering-for-vat",
          title: "When to register: compulsory and voluntary",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Budget 2026 changed the VAT registration thresholds for the first time in many years. From **1 April 2026**:

- **Compulsory registration:** you must register if the value of your taxable supplies in any consecutive **12-month period** has exceeded, or is likely to exceed, **R2.3 million** (previously R1 million). You must also register if you have a **written contract** under which your taxable supplies in the next 12 months will exceed R2.3 million.
- **Voluntary registration:** you may register if your taxable supplies have exceeded **R120 000** in the past 12 months, or are likely to (previously R50 000), subject to SARS's conditions.

SARS notes that the legal amendments were still being finalised at the time of writing but that it is already processing registrations on the new thresholds. Check the current position on SARS's VAT registration page.

When registration becomes compulsory, you must apply within **21 business days** of the date the threshold is, or will be, exceeded. Registration is done on eFiling.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Lindiwe's contract triggers VAT",
              md: `Until August 2026, Khumalo Print & Signage invoices about **R120 000 a month**, an annual run-rate of R1 440 000, comfortably below R2.3 million.

On **Tuesday 1 September 2026**, Lindiwe signs a two-year written contract with a regional chain of hardware stores to supply in-store signage and promotional printing worth about **R110 000 a month**. Her monthly taxable supplies are now expected to be R230 000, or **R2 760 000** over the next 12 months.

Because a written contract makes it clear she will exceed R2.3 million in the next 12 months, registration is compulsory from the date of signing. She has **21 business days** to apply. She applies in the second week of September and is registered with effect from **1 October 2026**.

From that date she must charge 15% VAT on her taxable supplies. Her hardware chain client is VAT-registered, so it can claim the VAT back; for it, her price is effectively unchanged.`,
            },
            {
              type: "framework",
              title: "Should you register voluntarily?",
              intro: "Many businesses between R120 000 and R2.3 million register voluntarily. Weigh these questions:",
              steps: [
                { name: "Who are your customers?", description: "If they are mostly **VAT-registered businesses**, your VAT costs them nothing (they claim it back), and some prefer or insist on VAT-registered suppliers. If they are mostly **consumers**, adding 15% makes you more expensive or squeezes your margin." },
                { name: "How much VAT do you pay on costs?", description: "If you buy a lot of standard-rated inputs (stock, equipment, rent from a registered landlord), registration lets you claim input VAT, which lowers your costs." },
                { name: "Do you make zero-rated supplies?", description: "Exporters and others making zero-rated supplies can often get regular refunds once registered." },
                { name: "Can you handle the admin?", description: "Registration means proper tax invoices, VAT returns every one or two months, clean records and possible SARS verification. Budget for bookkeeping time or fees." },
                { name: "Will you cross R2.3 million soon anyway?", description: "Registering early lets you set up systems calmly instead of rushing within 21 business days." },
              ],
            },
            {
              type: "text",
              md: `The new R2.3 million threshold means many businesses that were forced to register under the old R1 million line could now be below the compulsory level. Whether to stay registered is a commercial decision with tax consequences (including possible VAT on assets you keep if you deregister), so do not deregister without advice.`,
            },
            {
              type: "scenario",
              title: "The bakery's dilemma",
              situation: `Precious runs a home bakery in Polokwane selling cakes to the public, about R60 000 a month. Most of her ingredients are basic foodstuffs bought from a wholesaler. A supplier rep tells her she should register for VAT voluntarily "because then you can claim VAT back on everything".`,
              question: "What should Precious consider most carefully?",
              options: [
                {
                  text: "Register: claiming input VAT always makes a business more profitable.",
                  quality: "poor",
                  feedback:
                    "Input claims only help if they outweigh the output VAT you charge. Her customers are consumers who cannot claim VAT, so registering means she must either raise prices by 15% or absorb the VAT. Some of her inputs may also carry little VAT to claim.",
                },
                {
                  text: "She is too small to register at all.",
                  quality: "poor",
                  feedback:
                    "At about R720 000 a year she is above the R120 000 voluntary threshold, so she could register if she meets SARS's conditions. The question is whether she should.",
                },
                {
                  text: "Compare the output VAT she would have to charge consumers with the input VAT she could claim, and consider the admin; for a consumer-facing business with modest VAT on inputs, staying unregistered below R2.3 million may be better.",
                  quality: "best",
                  feedback:
                    "This is the right analysis. Consumer-facing businesses with modest input VAT often do better unregistered below the compulsory threshold. She should monitor her 12-month turnover so she registers in time if she approaches R2.3 million.",
                },
                {
                  text: "Register now and quietly not charge VAT on cash sales to keep prices competitive.",
                  quality: "poor",
                  feedback:
                    "Once registered, a vendor owes output VAT on all taxable supplies, cash or not. Not declaring it is tax evasion.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "From 1 April 2026, VAT registration is compulsory above R2.3 million of taxable supplies in any 12 months, or under a written contract expected to exceed that.",
                "Voluntary registration is possible above R120 000, subject to SARS's conditions.",
                "Apply within 21 business days of the date the threshold is, or will be, exceeded.",
                "Voluntary registration usually suits businesses selling to VAT-registered customers or with large input VAT, and suits consumer-facing businesses less.",
              ],
            },
          ],
        },
        {
          id: "m3-invoices-periods-returns",
          title: "Tax invoices, VAT periods and the VAT201",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Two documents sit at the heart of VAT: the **tax invoice** you issue (which supports your output VAT and your customer's input claim) and the **VAT201 return** you submit for each period.

A vendor must issue a tax invoice within **21 days** of making a taxable supply where the amount exceeds R50, whether or not the customer asks for one. The level of detail depends on the value:`,
            },
            {
              type: "table",
              caption: "Tax invoice requirements (per SARS VAT 404 Guide for Vendors)",
              headers: ["Value of supply (incl VAT)", "Document required", "Key contents"],
              rows: [
                ["R5 000 or more", "Full tax invoice", "The words \"Tax Invoice\"; your name, address and VAT number; the customer's name, address and VAT number; serial number and date; description of the goods or services; quantity or volume; value, VAT charged and total"],
                ["More than R50 but less than R5 000", "Abridged tax invoice", "As above, but the customer's details and the quantity or volume may be left out"],
                ["R50 or less", "No tax invoice needed", "A till slip or similar document is still useful as a record"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "No valid tax invoice, no input claim",
              md: `To claim input VAT, you need a valid tax invoice from your supplier (with a few exceptions). Missing VAT numbers, wrong company names or "pro forma" invoices are among the most common reasons SARS disallows input claims during a verification. Check supplier invoices when they arrive, not when SARS asks. A full tax invoice is also required for zero-rated supplies, whatever their value.`,
            },
            {
              type: "text",
              md: `**VAT periods.** SARS allocates your tax period when you register:

- **Category A**: two-monthly periods ending January, March, May, July, September and November.
- **Category B**: two-monthly periods ending February, April, June, August, October and December.
- **Category C**: monthly, compulsory where taxable supplies exceed **R30 million** in 12 months (and available on request or imposed for repeated non-compliance).

**Due dates.** The VAT201 and payment are generally due by the **25th** of the month after the period ends. If you file and pay electronically on eFiling, the deadline is the **last business day of that month**. Late payment can attract the 10% penalty plus interest.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Lindiwe's first VAT return",
              md: `Khumalo Print & Signage is placed in **Category A**. Its first full period is **October to November 2026**.

| | Excl VAT | VAT at 15% |
|---|---|---|
| Sales (2 × R230 000) | R460 000 | **R69 000** output |
| Standard-rated purchases with valid tax invoices (vinyl, inks, substrates, rent) | R200 000 | **R30 000** input |
| **Payable to SARS** | | **R39 000** |

She files on eFiling, so the return and payment are due by the **last business day of December 2026**. Because she moved R39 000 into her tax account as invoices were paid, the payment does not hurt. Some costs carry no claimable VAT at all, for example salaries, purchases from unregistered suppliers and zero-rated items such as fuel, so they do not appear in the input line.`,
            },
            {
              type: "scenario",
              title: "The missing VAT number",
              situation: `During a VAT verification, SARS asks Lindiwe for supporting documents for her October to November input claim. Her bookkeeper finds that a supplier's R46 000 (including VAT) invoice for a new laminating machine shows the supplier's VAT number but not Khumalo Print & Signage's details. The bookkeeper suggests "just editing the PDF to add our details".`,
              question: "What should Lindiwe do?",
              options: [
                {
                  text: "Edit the PDF; the purchase was genuine, so it does not matter who added the details.",
                  quality: "poor",
                  feedback:
                    "Altering a supplier's document is falsification, however genuine the purchase. It turns a fixable documentation problem into a serious offence.",
                },
                {
                  text: "Ask the supplier to issue a corrected full tax invoice with her company's name, address and VAT number, and give SARS that with proof of payment.",
                  quality: "best",
                  feedback:
                    "Right. A purchase of R5 000 or more needs a full tax invoice including the recipient's details. The supplier can issue a corrected invoice. Combined with proof of payment, this supports the R6 000 input claim (R46 000 × 15/115).",
                },
                {
                  text: "Withdraw the R6 000 input claim permanently; once SARS has asked, it cannot be fixed.",
                  quality: "ok",
                  feedback:
                    "Being cautious is understandable, but the claim can usually be supported with a valid corrected invoice. Giving up a legitimate R6 000 claim is unnecessary.",
                },
                {
                  text: "Tell SARS the invoice was lost.",
                  quality: "poor",
                  feedback:
                    "That is untrue and leaves her with no support for the claim. Honesty plus a corrected invoice is both easier and safer.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Issue a tax invoice within 21 days for supplies over R50: full tax invoice from R5 000, abridged below that.",
                "You need valid tax invoices to claim input VAT; check supplier invoices when they arrive.",
                "Most small vendors file two-monthly (Category A or B); monthly filing is compulsory above R30 million.",
                "The VAT201 is due by the 25th after the period, or the last business day of the month on eFiling.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "A consultant has a written contract signed on 3 May 2026 that will bring in R2.6 million of standard-rated fees over the next 12 months. Her past 12 months' supplies were R800 000. What applies?",
          options: [
            "She need not register until her actual 12-month supplies exceed R2.3 million",
            "She may register voluntarily but is not obliged to",
            "Registration is compulsory only from the start of the next tax year",
            "Registration is compulsory because the written contract will take her above R2.3 million; she must apply within 21 business days",
          ],
          correctIndex: 3,
          explanation:
            "A written contractual obligation under which taxable supplies in the next 12 months will exceed R2.3 million triggers compulsory registration, and she must apply within 21 business days.",
        },
        {
          id: "m3-q2",
          prompt: "A vendor buys equipment for R11 500 including VAT. The supplier gives an invoice without the vendor's name, address or VAT number. What is the problem?",
          options: [
            "None: abridged invoices are fine for any amount",
            "At R5 000 or more, a full tax invoice with the recipient's details is needed to support the R1 500 input claim",
            "Equipment never qualifies for input VAT",
            "The supplier must charge 0% on equipment",
          ],
          correctIndex: 1,
          explanation:
            "Supplies of R5 000 or more need a full tax invoice, which includes the recipient's name, address and VAT number. The input VAT is R11 500 × 15/115 = R1 500.",
        },
        {
          id: "m3-q3",
          prompt: "For a two-month period, a vendor has standard-rated sales of R300 000 excluding VAT and qualifying purchases of R340 000 excluding VAT. What is the VAT position?",
          options: [
            "A refund of R6 000 is due from SARS",
            "R45 000 is payable to SARS",
            "R6 000 is payable to SARS",
            "Nothing, because purchases exceeded sales",
          ],
          correctIndex: 0,
          explanation:
            "Output VAT is R45 000 (15% × R300 000); input VAT is R51 000 (15% × R340 000). Input exceeds output by R6 000, so the vendor is due a refund.",
        },
        {
          id: "m3-q4",
          prompt: "A business sells handmade toys to the public, turnover R500 000 a year, with little VAT on its inputs. Which statement is most accurate?",
          options: [
            "It must register because it exceeds R120 000",
            "It cannot register at all below R2.3 million",
            "It may register voluntarily, but as its customers cannot claim VAT back, registering would probably raise prices or cut margin",
            "Registering would let it charge customers 0% VAT",
          ],
          correctIndex: 2,
          explanation:
            "Below R2.3 million registration is voluntary (above R120 000, subject to SARS's conditions). For a consumer-facing business with little input VAT, registering usually costs more than it saves.",
        },
      ],
    },
    // ---------------- MODULE 4 ----------------
    {
      id: "m4-employer-taxes-paying-yourself",
      title: "Employer Taxes and Paying Yourself",
      summary:
        "What changes when you hire: registering as an employer, PAYE, UIF and SDL, the monthly EMP201 and the EMP501 reconciliations. Then the owner's own question: how to take money out of a company, and what dividends tax means.",
      lessons: [
        {
          id: "m4-paye-uif-sdl",
          title: "PAYE, UIF and SDL: the monthly payroll taxes",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The moment you employ someone, you become a tax collector for SARS. Three obligations arrive together:

- **PAYE (Pay-As-You-Earn)**: the employee's income tax, which you calculate using SARS's tables, deduct from their salary and pay over.
- **UIF (Unemployment Insurance Fund) contributions**: **1%** of the employee's remuneration deducted from them, plus **1%** contributed by you as employer, on remuneration up to a ceiling of **R17 712 a month** (unchanged since 1 June 2021). The maximum is therefore R177.12 each per month. Employees working fewer than 24 hours a month for you are excluded.
- **SDL (Skills Development Levy)**: **1%** of total remuneration, paid by the employer only. Employers whose total annual remuneration is **less than R500 000** are exempt.

**Registration.** You must register with SARS as an employer within **21 business days** of becoming an employer, unless none of your employees earns enough to be liable for income tax. An employer registered (or required to register) for PAYE or SDL must also register for UIF through SARS. If you are not registered with SARS for PAYE or SDL, UIF is paid to the Unemployment Insurance Commissioner instead. If you pay yourself a salary from your company, the company is your employer and these rules apply to it.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Lindiwe hires three people",
              md: `To deliver the new contract, Khumalo Print & Signage hires three people from **1 September 2026**: **Ayanda**, a production manager (R22 000 a month), **Sizwe**, a print technician (R14 000 a month), and **Precious**, an installer (R9 000 a month). Lindiwe already draws a salary of R25 000 a month through payroll, so the company registered as an employer in March.

**UIF for September**

| Employee | Salary | Employee 1% | Employer 1% |
|---|---|---|---|
| Ayanda | R22 000 (capped at R17 712) | R177.12 | R177.12 |
| Sizwe | R14 000 | R140.00 | R140.00 |
| Precious | R9 000 | R90.00 | R90.00 |
| **Total** | | **R407.12** | **R407.12** |

Total UIF paid over: **R814.24**. (Whether UIF applies to Lindiwe's own salary as an owner-director depends on specific rules; her practitioner handles that, and we leave it out here.)

**SDL.** Total remuneration is now R70 000 a month (R25 000 + R45 000), well above an annual rate of R500 000, so SDL applies: 1% × R70 000 = **R700**.`,
            },
            {
              type: "text",
              md: `**PAYE** is calculated using the SARS tables, normally by payroll software. The idea is to annualise the monthly salary, calculate the tax for a year, deduct rebates and divide by 12. Using the 2026/27 tables, and ignoring retirement fund contributions and other deductions, the approximate monthly PAYE is:

- **Ayanda** (R264 000 a year): R44 118 + 26% × R18 900 = R49 032, less R17 820 = R31 212, so about **R2 601** a month.
- **Sizwe** (R168 000 a year): 18% × R168 000 = R30 240, less R17 820 = R12 420, so about **R1 035** a month.
- **Precious** (R108 000 a year): 18% × R108 000 = R19 440, less R17 820 = R1 620, so about **R135** a month.
- **Lindiwe** (R300 000 a year): R40 572 for the year, so about **R3 381** a month.

Total PAYE for September is about **R7 152**. Real payslips will differ slightly because of deductions, medical credits and the exact SARS tax deduction tables, which is one reason to use reputable payroll software.`,
            },
            {
              type: "table",
              caption: "Khumalo Print & Signage: September 2026 EMP201",
              headers: ["Item", "Amount"],
              rows: [
                ["PAYE (all four employees)", "R7 152.00"],
                ["UIF (employee and employer shares)", "R814.24"],
                ["SDL", "R700.00"],
                ["Total payable", "R8 666.24"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Hiring young people? Ask about ETI",
              md: `SARS also runs the **Employment Tax Incentive (ETI)**, which can reduce the PAYE a qualifying employer pays over when it employs qualifying young workers. The criteria and amounts are detailed and change from time to time, so ask your practitioner or payroll provider whether any of your employees qualify before you finalise each EMP201.`,
            },
            {
              type: "scenario",
              title: "Paying the staff in cash",
              situation: `Andile, who runs a landscaping business, has four casual workers he pays in cash each Friday, roughly R6 000 a month each. Each works about 20 days a month. He has never registered as an employer because "they are casuals, and none of them earns enough to pay tax".`,
              question: "What is the most accurate assessment of Andile's position?",
              options: [
                {
                  text: "He is fine: casual workers never count as employees for tax purposes.",
                  quality: "poor",
                  feedback:
                    "Calling someone a casual does not change their status. Workers who come regularly, work under his direction and are paid by him are very likely employees.",
                },
                {
                  text: "PAYE registration may not be needed if none of them is liable for income tax, but they almost certainly must be registered for UIF, because they work more than 24 hours a month.",
                  quality: "best",
                  feedback:
                    "Correct. At R72 000 a year each, they are below the R99 000 tax threshold, so no PAYE is due and SARS PAYE registration may not be required. But UIF applies to employees working 24 hours or more a month, so he must register and contribute (with the Unemployment Insurance Commissioner if he is not registered with SARS for PAYE or SDL). Proper records also protect him in any labour dispute.",
                },
                {
                  text: "He must pay SDL on their wages.",
                  quality: "poor",
                  feedback:
                    "SDL only applies once total annual remuneration reaches R500 000. His payroll is about R288 000 a year, so SDL does not apply yet. UIF is the obligation he has missed.",
                },
                {
                  text: "He should register them all as independent contractors so nothing applies.",
                  quality: "poor",
                  feedback:
                    "The label in a contract does not override the reality of the working relationship. SARS and the labour authorities look at substance: hours, control and dependence.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Register as an employer within 21 business days of becoming one, unless no employee is liable for income tax; UIF registration follows PAYE or SDL registration.",
                "UIF is 1% from the employee plus 1% from the employer, on remuneration up to R17 712 a month.",
                "SDL is 1% of total remuneration once annual payroll reaches R500 000.",
                "PAYE is calculated from SARS's tables; use reliable payroll software and check any ETI eligibility.",
              ],
            },
          ],
        },
        {
          id: "m4-emp201-emp501",
          title: "EMP201, EMP501 and IRP5s: the employer calendar",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Payroll taxes run on a fixed rhythm. Missing it is one of the fastest ways for a small business to build up SARS debt, because penalties apply even to small amounts.

**Monthly: the EMP201.** Each month you submit an EMP201 declaration showing PAYE, UIF and SDL (and any ETI claimed), and pay the total. Both are due **within seven days after the end of the month** in which the salaries were paid. If the 7th falls on a weekend or public holiday, pay by the last business day before it. Lindiwe's September 2026 EMP201 of R8 666.24 is due by **7 October 2026**. Late payment can attract the 10% penalty plus interest.

**Twice a year: the EMP501 reconciliation.** The EMP501 reconciles what you declared on your EMP201s with what you actually paid and with the tax certificates for each employee.`,
            },
            {
              type: "table",
              caption: "EMP501 reconciliation periods (as published by SARS)",
              headers: ["Reconciliation", "Covers", "Submission window"],
              rows: [
                ["Interim", "1 March to 31 August 2026", "21 September to 31 October 2026"],
                ["Annual", "1 March 2026 to 28 February 2027", "1 April to 31 May 2027 (SARS notes the dates are subject to confirmation)"],
              ],
            },
            {
              type: "text",
              md: `**IRP5 / IT3(a) certificates.** With the annual reconciliation you issue each employee a tax certificate (IRP5 if tax was deducted, IT3(a) if not) showing their income and deductions. Employees need these, and SARS uses them for auto-assessment. When an employee leaves, you must give them a certificate within **14 days** of the employment ending.

**Penalties.** SARS may charge a penalty for a late EMP501 of **1% of the year's PAYE for each month it is late, up to 10%**. Mismatches between EMP201s, payments and certificates are a classic cause of SARS letters, so reconcile monthly rather than once a year.`,
            },
            {
              type: "framework",
              title: "A monthly payroll routine for a small business",
              steps: [
                { name: "Before payday", description: "Update the payroll for new hires, leavers, overtime and leave. Check each new employee's tax number and ID." },
                { name: "Payday", description: "Pay net salaries. Immediately move the PAYE, UIF (both shares) and SDL into your tax account." },
                { name: "By the 7th", description: "Submit the EMP201 on eFiling and pay using the correct payment reference number." },
                { name: "Monthly check", description: "Match the EMP201 to the payroll report and the bank payment. Fix differences now, not at reconciliation time." },
                { name: "September/October and April/May", description: "Run the EMP501 interim and annual reconciliations; issue IRP5s and IT3(a)s at year end." },
              ],
            },
            {
              type: "scenario",
              title: "The tight month",
              situation: `It is 5 November. A large client has paid Lindiwe late and the company's bank balance is low. The October EMP201 of about R8 700 is due on the 7th. Her bookkeeper suggests submitting the EMP201 but delaying payment by a month, "since SARS is slow anyway", and using the money for supplier payments.`,
              question: "What should Lindiwe do?",
              options: [
                {
                  text: "Submit and pay the EMP201 on time from the tax account, and deal with the supplier by agreeing a short delay.",
                  quality: "best",
                  feedback:
                    "PAYE and UIF deducted from employees are held in trust for SARS. Paying late attracts a 10% penalty plus interest, and directors can be held personally liable for unpaid employees' tax in some circumstances. A supplier is usually far more flexible than SARS.",
                },
                {
                  text: "Submit the return now and pay next month, as the bookkeeper suggests.",
                  quality: "poor",
                  feedback:
                    "Submitting without paying still triggers a late payment penalty of 10% and interest. More importantly, it uses money deducted from employees' salaries to fund the business, which SARS treats very seriously.",
                },
                {
                  text: "Skip the EMP201 this month and submit two next month.",
                  quality: "poor",
                  feedback:
                    "Non-submission adds compliance problems on top of the late payment penalty, and your tax compliance status will show as non-compliant, which can cost you tenders and contracts.",
                },
                {
                  text: "Pay only the UIF portion now, and the PAYE later.",
                  quality: "poor",
                  feedback:
                    "This is the bookkeeper's plan in a smaller form. PAYE is tax already deducted from employees' salaries and held in trust for SARS, so knowingly holding it back to fund the business attracts the 10% penalty and interest and can expose directors personally. Pay the full EMP201 and renegotiate with the supplier instead.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Submit the EMP201 and pay PAYE, UIF and SDL within seven days after the end of each month.",
                "Reconcile on the EMP501 twice a year: interim (around October) and annual (around May), and issue IRP5/IT3(a) certificates.",
                "Give leavers their tax certificate within 14 days; late EMP501s can cost 1% of annual PAYE per month, up to 10%.",
                "Never fund the business with PAYE and UIF deducted from employees.",
              ],
            },
          ],
        },
        {
          id: "m4-paying-yourself",
          title: "Paying yourself from a company: salary, dividends and loans",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A sole proprietor simply takes money out of the business; the profit is already taxed in their hands. In a company it is different. The company's money is **not your money**, even if you own all the shares. You can take it out in three main ways, each with different tax consequences:

- **Salary** (or director's remuneration): a deductible expense for the company, taxed in your hands through PAYE at individual rates.
- **Dividends**: paid from after-tax profits, not deductible for the company, and subject to **dividends tax of 20%**, which the company withholds and pays to SARS.
- **Loans** from the company: money borrowed that must be repaid. Loans to shareholders can have tax consequences (for example being treated as a dividend or a taxable benefit, depending on the terms), so never "borrow" from your company without advice.`,
            },
            {
              type: "text",
              md: `**How dividends tax works.** Dividends paid by a South African company to an individual are exempt from income tax, but **dividends tax** of **20%** applies as a final tax. The company declaring the dividend withholds the tax, pays the net amount to the shareholder, and pays the tax to SARS with a dividends tax return by the **end of the month following the month in which the dividend was paid**. (Dividends paid to another South African company are generally exempt from dividends tax.)`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Lindiwe's first dividend",
              md: `After the FY2027 year end, Khumalo Print & Signage has taxable income of R420 000 and SBC tax of R30 170, leaving after-tax profit of **R389 830**. Lindiwe decides to keep most of it in the company to fund a second printer, and declares a dividend of **R150 000** in March 2027.

- Dividends tax withheld: 20% × R150 000 = **R30 000**, paid to SARS by the end of April 2027.
- Lindiwe receives **R120 000**.
- Profit retained in the company: R389 830 - R150 000 = **R239 830**.

**Total tax on FY2027:** company tax R30 170 + PAYE on her salary R40 572 + dividends tax R30 000 = **R100 742**.

If she paid out all R389 830 as dividends, dividends tax would be R77 966 and total tax **R148 708**. As a sole proprietor on R720 000 she would have paid **R176 833**. So the company structure saves her about R28 000 a year on these numbers, before the extra accounting and compliance costs of running a company, which eat into that saving.`,
            },
            {
              type: "framework",
              title: "Choosing a salary and dividend mix",
              intro: "There is no single right answer. Work through these points with your practitioner each year:",
              steps: [
                { name: "Your personal needs", description: "A regular salary gives you predictable income, a payslip for bond and vehicle finance applications, and spreads your tax through the year." },
                { name: "The marginal rates", description: "Compare the tax on an extra R10 000 of salary (your personal marginal rate) with the tax on R10 000 of profit taken as a dividend (company tax plus 20% dividends tax). The best mix changes with your income level and the company's tax rate." },
                { name: "The company's cash", description: "A dividend needs cash and a solvency and liquidity test under company law. Do not strip out cash the business needs for VAT, PAYE or provisional tax." },
                { name: "Retained profit", description: "Profit kept in the company to fund growth has borne company tax only. Dividends tax applies only when it is paid out." },
                { name: "Paperwork", description: "Pay salaries through payroll with PAYE; declare dividends by directors' resolution and file the dividends tax return. Avoid informal transfers you later have to classify." },
              ],
            },
            {
              type: "scenario",
              title: "The owner's \"loan\"",
              situation: `Sanele owns 100% of a small engineering company. Instead of a salary, he transfers money from the company account to his personal account whenever he needs it, about R40 000 a month, and his bookkeeper records it all as "loan to director". After two years the loan account stands at R960 000 and he has no plan to repay it.`,
              question: "What is the main problem?",
              options: [
                {
                  text: "None: as the only shareholder, it is his money to move as he likes.",
                  quality: "poor",
                  feedback:
                    "The company is a separate legal person. Taking its money without a proper basis creates a debt to the company, and loans to shareholders on favourable terms can trigger dividends tax or fringe benefit consequences.",
                },
                {
                  text: "The only issue is that he should have paid it as a dividend, which would have been tax-free.",
                  quality: "poor",
                  feedback:
                    "Dividends are not tax-free: dividends tax of 20% applies. Dividends also require the company to pass the solvency and liquidity test.",
                },
                {
                  text: "An unplanned, interest-free loan of this size is likely to have tax consequences and leaves the company with a large asset it may never recover; he needs a practitioner to regularise it and to set up a proper salary or dividend arrangement.",
                  quality: "best",
                  feedback:
                    "Right. Large shareholder loans can be treated as dividends or taxable benefits, they distort the company's balance sheet, and they become a problem if the company runs into trouble. Regularising it now limits the damage.",
                },
                {
                  text: "He should simply record the amounts as business expenses so the company gets a deduction.",
                  quality: "poor",
                  feedback:
                    "Personal drawings are not business expenses. Recording them as such would understate the company's taxable income and expose him to penalties.",
                },
              ],
            },
            {
              type: "reflection",
              key: "paying-yourself-plan",
              prompt: "How do you take money out of your business today? Is it documented as salary, dividends or loans, and what would you change after this lesson?",
            },
            {
              type: "takeaways",
              items: [
                "A company's money is not the owner's money; take it out as salary, dividends or a properly documented loan.",
                "Salary is deductible for the company and taxed through PAYE; dividends come from after-tax profit and carry 20% dividends tax.",
                "The company withholds dividends tax and pays it with a return by the end of the month after the dividend is paid.",
                "Informal \"loans\" to shareholders can have tax consequences; agree a salary and dividend plan with your practitioner each year.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "An employee earns R30 000 a month. What are the UIF contributions?",
          options: [
            "R300 from the employee and R300 from the employer",
            "R177.12 from the employee and R177.12 from the employer",
            "R600 from the employer only",
            "Nothing, because UIF only applies below R17 712",
          ],
          correctIndex: 1,
          explanation:
            "UIF is 1% each from employee and employer, but only on remuneration up to the R17 712 monthly ceiling. 1% × R17 712 = R177.12 each.",
        },
        {
          id: "m4-q2",
          prompt: "A business's total payroll is R420 000 a year. Which statement about SDL is correct?",
          options: [
            "SDL of 1% applies to all payroll",
            "SDL applies only to employees earning above the tax threshold",
            "SDL is paid by employees",
            "The employer is exempt from SDL because annual remuneration is below R500 000",
          ],
          correctIndex: 3,
          explanation:
            "Employers whose total annual remuneration is less than R500 000 are exempt from SDL. Above that, SDL is 1% of total remuneration, paid by the employer.",
        },
        {
          id: "m4-q3",
          prompt: "A company pays its sole shareholder a cash dividend of R80 000 on 15 June. What happens?",
          options: [
            "The company withholds R16 000 dividends tax, pays the shareholder R64 000 and pays SARS by 31 July",
            "The shareholder adds R80 000 to taxable income on the ITR12",
            "No tax applies, because dividends are exempt for individuals",
            "The company deducts the dividend as an expense",
          ],
          correctIndex: 0,
          explanation:
            "Dividends tax of 20% (R16 000) is withheld by the company and paid with a return by the end of the month after the dividend was paid. Dividends are exempt from income tax, but not from dividends tax, and are not deductible for the company.",
        },
        {
          id: "m4-q4",
          prompt: "An employer's salaries for March are paid on 25 March. When are the EMP201 and payment due?",
          options: [
            "By 25 April",
            "With the interim EMP501 in October",
            "By 7 April (or the last business day before it if it falls on a weekend or public holiday)",
            "Within 21 business days of payday",
          ],
          correctIndex: 2,
          explanation:
            "The EMP201 and payment are due within seven days after the end of the month in which the deductions were made, so by 7 April.",
        },
      ],
    },
    // ---------------- MODULE 5 ----------------
    {
      id: "m5-staying-compliant",
      title: "Staying Compliant",
      summary:
        "The systems that keep you out of trouble: eFiling, a compliance calendar, tax compliance status and record-keeping. And how to choose and work with a registered tax practitioner.",
      lessons: [
        {
          id: "m5-calendar-records-efiling",
          title: "eFiling, your compliance calendar and record-keeping",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Most SARS problems in small businesses are not about complicated tax law. They are about missed dates, lost documents and money that was spent before it was due. A few simple systems prevent almost all of them.

**eFiling.** Nearly all your interaction with SARS happens on **SARS eFiling** (and, for individuals, the SARS MobiApp). Registration, returns, payments, correspondence and your tax compliance status are all there. When you register a company with CIPC, SARS automatically creates an income tax reference number for it; a company representative (public officer) then registers it on eFiling. Keep your banking and contact details current, and protect your login like a bank login.

**Scams.** SARS says it never asks for passwords, one-time PINs, banking PINs or login details by email, SMS, social media or phone. Never click payment links in messages claiming to be from SARS; log in to eFiling directly.`,
            },
            {
              type: "table",
              caption: "Khumalo Print & Signage compliance calendar (February year end, VAT Category A)",
              headers: ["When", "What", "Form"],
              rows: [
                ["7th of every month", "PAYE, UIF and SDL declaration and payment", "EMP201"],
                ["Last business day of Dec, Feb, Apr, Jun, Aug, Oct (eFiling)", "VAT return and payment for the two months just ended", "VAT201"],
                ["31 August", "First provisional tax payment", "IRP6"],
                ["Last business day of February", "Second provisional tax payment", "IRP6"],
                ["Last business day of September", "Optional third provisional payment", "IRP6"],
                ["September to October", "Interim employer reconciliation", "EMP501"],
                ["April to May", "Annual employer reconciliation and IRP5s", "EMP501"],
                ["End of the month after any dividend", "Dividends tax return and payment", "Dividends tax return"],
                ["Within 12 months of year end", "Company income tax return", "ITR14"],
                ["Filing season (Lindiwe personally)", "Personal income tax return", "ITR12"],
              ],
            },
            {
              type: "text",
              md: `**Tax compliance status (TCS).** Many clients, government departments and funders ask for proof that you are tax compliant before awarding contracts. SARS shows your status on eFiling and issues a **TCS PIN** that third parties can use to verify it. You are compliant when all returns are submitted, you have no outstanding debt (or have an arrangement), and your registration details are up to date. One missed return can turn your status red and cost you a tender.

**Record-keeping.** SARS requires you to keep records for at least **five years from the date you submitted the return** they support, and longer if you are being audited or are in dispute. Records include invoices issued and received, bank statements, payroll records, contracts, asset registers and the workings behind your estimates. They can be kept electronically if they remain complete, readable and retrievable.`,
            },
            {
              type: "framework",
              title: "The tax-ready business: five habits",
              steps: [
                { name: "One business bank account", description: "Keep business and personal money apart. A company must have its own account; a sole proprietor should too." },
                { name: "A tax account", description: "Every time you are paid, move the VAT portion, and a percentage for income tax, into a separate savings account. Move PAYE, UIF and SDL there on payday." },
                { name: "Monthly bookkeeping", description: "Capture and reconcile the bank monthly using accounting software. See the course *Bookkeeping for Owners*." },
                { name: "Digital document capture", description: "Photograph or forward every supplier invoice the day you receive it; check it is a valid tax invoice addressed to your business." },
                { name: "A shared calendar", description: "Put every deadline in a calendar with reminders a week before, shared with your bookkeeper or practitioner." },
              ],
            },
            {
              type: "scenario",
              title: "The tender requirement",
              situation: `A municipality invites Lindiwe to quote on a large signage tender. One requirement is a valid tax compliance status PIN. When she checks eFiling, her status shows non-compliant: her personal ITR12 for the year before she incorporated was never submitted because she thought her bookkeeper had done it. The tender closes in ten days.`,
              question: "What should Lindiwe do first?",
              options: [
                {
                  text: "Submit the quote without the PIN and explain later.",
                  quality: "poor",
                  feedback:
                    "Incomplete submissions are usually disqualified, and explaining later rarely works in a formal tender process.",
                },
                {
                  text: "Ask her practitioner to prepare and submit the outstanding ITR12 immediately, pay or arrange any amount due, and then request a new TCS PIN.",
                  quality: "best",
                  feedback:
                    "Fixing the root cause is the fastest route to a compliant status. Once the return is filed and any debt is paid or covered by an arrangement, the status can update and a PIN can be issued. She should also add her personal return to the shared calendar.",
                },
                {
                  text: "Use the company's tax number, because the company itself is compliant.",
                  quality: "ok",
                  feedback:
                    "If the tender is in the company's name, the company's status is what matters, so this may work. But some processes also check directors, and the outstanding personal return still needs fixing and will attract penalties the longer it is left.",
                },
                {
                  text: "Blame the bookkeeper and ask SARS to waive the requirement.",
                  quality: "poor",
                  feedback:
                    "The owner is responsible for her own returns, even when someone else prepares them. SARS cannot waive a tender requirement set by the municipality.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Manage registration, returns, payments and correspondence on eFiling, and never share login details or OTPs.",
                "Build a written compliance calendar covering EMP201, VAT201, IRP6, EMP501, dividends tax and annual returns.",
                "Your tax compliance status affects tenders and contracts; one missed return can make you non-compliant.",
                "Keep records for at least five years from the date the related return was submitted, longer if under audit.",
              ],
            },
          ],
        },
        {
          id: "m5-working-with-a-practitioner",
          title: "Working with a registered tax practitioner",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Very few owners should do their business tax entirely alone. The question is how to choose a practitioner well and get value from the relationship.

**Check registration.** In South Africa, anyone who gives tax advice or completes tax returns for others for reward must be a **registered tax practitioner**: a member of a **Recognised Controlling Body** (such as SAICA, SAIPA, SAIT or the Legal Practice Council, among others SARS lists) **and** registered with SARS. Ask for both registration numbers and confirm membership with the controlling body. An unregistered "tax consultant" offers you no professional standards, no disciplinary body and no insurance.

**Remember the rule from Lesson 1.** SARS is clear that you remain responsible for accurate, on-time filing and payment even when a practitioner does the work. A good practitioner reduces your risk; they do not take it over.`,
            },
            {
              type: "framework",
              title: "Getting value from your practitioner",
              steps: [
                { name: "Agree the scope in writing", description: "Which returns (ITR14, ITR12, VAT201, EMP201, EMP501, IRP6, dividends tax), which bookkeeping, and what advice is included in the fee." },
                { name: "Give clean inputs on time", description: "Reconciled books, invoices and payroll reports by an agreed date each month. Messy records cost you fees and accuracy." },
                { name: "Ask for an annual planning meeting", description: "Before the year end: structure, salary and dividend mix, provisional tax estimates, VAT position, any new rules from the Budget." },
                { name: "See every return before it goes", description: "Review the figures and ask what drives any change. You sign off; you are responsible." },
                { name: "Keep your own eFiling access", description: "The practitioner can have access through their own profile, but you should always be able to log in and see your status and correspondence." },
              ],
            },
            {
              type: "table",
              caption: "Questions worth asking your practitioner this year",
              headers: ["Topic", "Question"],
              rows: [
                ["Structure", "Do we qualify for the SBC rates or turnover tax, and will that still be true next year?"],
                ["Provisional tax", "What is our estimate, what is the basic amount, and has the proposed R1.8 million change been enacted?"],
                ["VAT", "With the threshold now R2.3 million, should we be registered, and are all our input claims supported by valid invoices?"],
                ["Payroll", "Are our PAYE, UIF and SDL calculations right, do any employees qualify for ETI, and how is my own salary treated?"],
                ["Paying myself", "What salary and dividend mix makes sense this year, and is there anything on my loan account to fix?"],
                ["Compliance", "Is our tax compliance status green, and is anything outstanding for the company or for me personally?"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Red flags",
              md: `Be wary of anyone who promises refunds before seeing your records, suggests "creative" expense claims or invoices from friends, asks you to move SARS payments through their own bank account, or will not give you their registration numbers. If you are told that a scheme is "what everyone does", get a second opinion. Penalties for understatements caused by false or reckless claims fall on you, not the adviser.`,
            },
            {
              type: "scenario",
              title: "The cheaper bookkeeper",
              situation: `Lindiwe gets a quote from a new bookkeeper who offers to "do all your SARS stuff" for half her current practitioner's fee. He is not a member of any professional body and says registration "is just red tape". He also says he can get her VAT refunds by claiming input VAT on her personal car and family groceries "because SARS never checks small businesses".`,
              question: "What should Lindiwe conclude?",
              options: [
                {
                  text: "Switch: the savings are significant and SARS rarely audits small businesses.",
                  quality: "poor",
                  feedback:
                    "Claiming personal expenses as business inputs is not a saving, it is an understatement that SARS can detect and penalise heavily, and she bears the liability. An unregistered person doing returns for reward also falls outside the rules.",
                },
                {
                  text: "Use him only for bookkeeping capture, under her registered practitioner's review, and reject the VAT suggestion outright.",
                  quality: "ok",
                  feedback:
                    "Using cheaper help for data capture can make sense if a registered practitioner reviews the work. But his advice on VAT shows judgement she should not rely on at all, so she may prefer someone else even for capture.",
                },
                {
                  text: "Decline: he is not a registered tax practitioner, and his VAT suggestion would expose her to penalties. She should stay with a registered practitioner and, if fees are a concern, negotiate the scope.",
                  quality: "best",
                  feedback:
                    "Right. Registration with a Recognised Controlling Body and SARS is a legal requirement for people who prepare returns or give tax advice for reward, and it provides standards and accountability. Negotiating scope (for example doing more of the capture herself) is a better way to save money.",
                },
                {
                  text: "Switch, but only use him for VAT, as that is less risky than income tax.",
                  quality: "poor",
                  feedback:
                    "VAT is where his proposed false claims would be made. VAT verifications are common, and false input claims carry penalties and interest.",
                },
              ],
            },
            {
              type: "reflection",
              key: "practitioner-questions",
              prompt: "Which three questions from the table will you take to your practitioner (or a prospective one) this month, and what records will you bring?",
            },
            {
              type: "takeaways",
              items: [
                "Use a registered tax practitioner: a member of a Recognised Controlling Body and registered with SARS. Ask for both numbers.",
                "You remain responsible for your returns and payments; review and approve everything filed in your name.",
                "Agree the scope in writing, give clean records on time and hold an annual tax planning meeting.",
                "Walk away from anyone who promises refunds without records or suggests false claims.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5-q1",
          prompt: "A company submitted its ITR14 for the year ended February 2027 on 15 October 2027. For SARS purposes under the Tax Administration Act, until when should it keep the supporting records for that return, at minimum?",
          options: [
            "Until 28 February 2028",
            "Until the next ITR14 is submitted",
            "Until 15 October 2032, five years from the date the return was submitted",
            "Indefinitely, for every document",
          ],
          correctIndex: 2,
          explanation:
            "For SARS, records must be kept for at least five years from the date the return was submitted, and longer if an audit or dispute is under way. A company's accounting records are also subject to the Companies Act, which generally requires them to be kept for seven years, so in practice a company keeps them for the longer period.",
        },
        {
          id: "m5-q2",
          prompt: "An owner's practitioner submits the VAT201 two weeks late because of illness at the practice. Who bears the penalty?",
          options: [
            "The practitioner, automatically",
            "The business, because the owner remains responsible for filing and paying on time",
            "Nobody, because it was beyond the owner's control",
            "SARS waives all penalties when a practitioner is used",
          ],
          correctIndex: 1,
          explanation:
            "SARS holds the business owner responsible for accurate and timely filing and payment, regardless of who does the work. Remission may be requested in some circumstances, and the engagement letter may address the practitioner's liability, but the penalty is raised against the business.",
        },
        {
          id: "m5-q3",
          prompt: "Which is the strongest evidence that someone may lawfully prepare your tax returns for a fee?",
          options: [
            "Membership of a Recognised Controlling Body and registration with SARS as a tax practitioner",
            "Many positive online reviews",
            "Years of experience at a bank",
            "An eFiling profile",
          ],
          correctIndex: 0,
          explanation:
            "Section 240 of the Tax Administration Act requires people who complete returns or give tax advice for reward to belong to a Recognised Controlling Body and register with SARS.",
        },
        {
          id: "m5-q4",
          prompt: "A client asks for your tax compliance status PIN. Your company returns are up to date but a VAT payment from last month is outstanding with no arrangement. What is most likely?",
          options: [
            "Your status is compliant because all returns are filed",
            "SARS will issue a PIN but flag it amber",
            "Only income tax counts for compliance status",
            "Your status is likely to show non-compliant until the debt is paid or an arrangement is in place",
          ],
          correctIndex: 3,
          explanation:
            "Compliance requires submitted returns and no outstanding debt (or an agreed arrangement), with registration details up to date. An unpaid VAT debt is enough to make the status non-compliant.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa-q1",
        prompt: "A sole proprietor's business profit is R500 000 and she has no other income. Using 2026/27 rates and the primary rebate, approximately how much income tax is due?",
        options: [
            "About R90 000",
            "About R135 000",
            "R0, because sole proprietors pay turnover tax automatically",
            "About R98 000",
        ],
        correctIndex: 3,
        explanation:
          "R79 998 + 31% × (R500 000 - R383 100) = R79 998 + R36 239 = R116 237, less the R17 820 primary rebate = R98 417, so about R98 000.",
      },
      {
        id: "fa-q2",
        prompt: "A small business corporation has taxable income of R300 000 for a year of assessment ending 28 February 2027. What is its tax?",
        options: [
          "R81 000",
          "R14 070",
          "R21 000",
          "R0",
        ],
        correctIndex: 1,
        explanation:
          "SBC rates: 7% of the amount above R99 000 = 7% × R201 000 = R14 070. The standard 27% rate would give R81 000.",
      },
      {
        id: "fa-q3",
        prompt: "A graphic designer working alone earns R1.5 million a year from design work for clients, with low costs. She wants the simplest, cheapest regime. What is the key point?",
        options: [
          "Turnover tax will apply, as she is below R2.3 million",
          "She must register for VAT voluntarily before choosing a regime",
          "If her work counts as a professional service, it may exclude her from turnover tax and, in a company, from SBC rates; she needs advice on her specific activity",
          "Companies always pay less tax than individuals",
        ],
        correctIndex: 2,
        explanation:
          "Both turnover tax and the SBC regime limit income from professional or personal services. Whether design work falls inside those definitions needs a practitioner's view. At R1.5 million she is also below the compulsory VAT threshold.",
      },
      {
        id: "fa-q4",
        prompt: "An individual's final taxable income is R600 000. Her second provisional estimate was R400 000 and her basic amount was R560 000. Is an underestimation penalty likely?",
        options: [
          "No, because she is below R1 million and no test applies",
          "No, because she paid both provisional payments on time",
          "Yes, because R400 000 is below 80% of R600 000, the only test",
          "Yes, because her estimate was below both 90% of final income (R540 000) and her basic amount (R560 000)",
        ],
        correctIndex: 3,
        explanation:
          "At or below R1 million, a penalty can apply if the estimate is below the lesser of 90% of final taxable income (R540 000) and the basic amount (R560 000). The lesser is R540 000, and R400 000 is below it.",
      },
      {
        id: "fa-q5",
        prompt: "A business invoices a VAT-registered customer R46 000 including VAT. What is its revenue for the income statement?",
        options: [
          "R40 000",
          "R46 000",
          "R39 100",
          "R52 900",
        ],
        correctIndex: 0,
        explanation:
          "VAT in an inclusive amount is 15/115: R46 000 × 15/115 = R6 000, which belongs to SARS. Revenue is R40 000.",
      },
      {
        id: "fa-q6",
        prompt: "A contractor's taxable supplies over the past 12 months were R2 400 000, and she is not registered for VAT. What applies?",
        options: [
          "Nothing, as the threshold is assessed per tax year starting 1 March",
          "She should have registered already: supplies in a 12-month period exceeded R2.3 million, so she must apply within 21 business days of exceeding it",
          "She may choose to register voluntarily",
          "She only needs to register once she reaches R30 million",
        ],
        correctIndex: 1,
        explanation:
          "Registration is compulsory once taxable supplies in any consecutive 12-month period exceed R2.3 million, with application due within 21 business days. R30 million is the line for monthly VAT periods.",
      },
      {
        id: "fa-q7",
        prompt: "A shop sells a customer goods for R3 450 including VAT. Which document meets the minimum tax invoice requirement?",
        options: [
          "A full tax invoice is required, including the customer's VAT number",
          "No tax invoice is required",
          "Only a quotation is needed",
          "An abridged tax invoice, which need not show the customer's details or the quantity",
        ],
        correctIndex: 3,
        explanation:
          "For supplies over R50 and under R5 000, an abridged tax invoice is sufficient (unless the supply is zero-rated). A full tax invoice is required from R5 000.",
      },
      {
        id: "fa-q8",
        prompt: "A business employs two people earning R12 000 and R16 000 a month. What is its total monthly UIF payment (both shares)?",
        options: [
          "R560",
          "R280",
          "R594.24",
          "R1 120",
        ],
        correctIndex: 0,
        explanation:
          "Both salaries are below the R17 712 ceiling. 1% each: (R120 + R160) from employees plus (R120 + R160) from the employer = R560.",
      },
      {
        id: "fa-q9",
        prompt: "An owner-managed company has R500 000 of after-tax profit. The owner wants R200 000 in her personal bank account this year. Which option is likely to be fully compliant?",
        options: [
          "Transfer R200 000 and record it as a business expense",
          "Transfer R200 000 informally and decide later whether it was a loan",
          "Declare a dividend of R250 000 by resolution after the solvency and liquidity test; the company withholds R50 000 dividends tax and pays her R200 000",
          "Pay R200 000 to a family member's account to avoid dividends tax",
        ],
        correctIndex: 2,
        explanation:
          "A properly declared dividend, with 20% dividends tax withheld and paid to SARS, delivers R200 000 net from a R250 000 dividend. The other options misstate expenses, create problem loans or attempt evasion.",
      },
      {
        id: "fa-q10",
        prompt: "It is the 4th of the month and cash is tight. Which payment should a small business protect above the others?",
        options: [
          "A supplier invoice due on the 15th",
          "The owner's dividend",
          "The EMP201 payment of PAYE, UIF and SDL due on the 7th",
          "A marketing campaign deposit",
        ],
        correctIndex: 2,
        explanation:
          "PAYE and UIF are deducted from employees and held for SARS. Late payment attracts a 10% penalty plus interest and can lead to personal liability; suppliers are usually more flexible.",
      },
      {
        id: "fa-q11",
        prompt: "A company with a 30 June year end wants to plan its provisional tax. When is its first payment due?",
        options: [
          "31 August",
          "By 31 December, six months after the start of its year on 1 July",
          "By 30 June, the end of its year",
          "Within 12 months of year end",
        ],
        correctIndex: 1,
        explanation:
          "The first payment is due within six months of the start of the year of assessment. For a year starting 1 July, that is 31 December. The 31 August date applies to February year ends.",
      },
      {
        id: "fa-q12",
        prompt: "A potential adviser offers to file your returns for a low fee, is not a member of any Recognised Controlling Body and suggests claiming VAT on household purchases. What is the best response?",
        options: [
          "Decline and use a registered tax practitioner; you would carry the penalties for false claims",
          "Accept, but check the VAT returns yourself",
          "Accept for income tax only",
          "Accept, because SARS rarely verifies small vendors",
        ],
        correctIndex: 0,
        explanation:
          "People who prepare returns for reward must be registered tax practitioners. Claiming personal purchases as business inputs is a false claim, and penalties fall on the taxpayer.",
      },
    ],
  },
};

export default course;
