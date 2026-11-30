import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (checked November 2026; for professional review)
 * - UIF: employer 1% + employee 1% of remuneration; ceiling R17 712 a month (R212 544 a year) since
 *   1 June 2021; max R177.12 each a month; employees working under 24 hours a month excluded.
 *   Source: https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/ (VERIFIED)
 * - SDL: 1% of total remuneration once the employer expects total remuneration over the next 12 months
 *   to exceed R500 000; must register. Source: https://www.sars.gov.za/types-of-tax/skills-development-levy/
 *   (VERIFIED via SARS pages; inclusion of a director's own salary in the test stated generally and
 *   learners told to confirm with their tax practitioner)
 * - PAYE registration: within 21 business days of becoming an employer, unless no employee is liable
 *   for normal tax. Source: https://www.sars.gov.za/types-of-tax/pay-as-you-earn/registering/ (VERIFIED)
 * - COIDA: employers with one or more employees must register with the Compensation Fund, submit an
 *   annual Return of Earnings and pay an assessment based on earnings and industry risk. Source:
 *   https://www.gov.za/af/labour-urges-employers-submit-return-earnings-time and Compensation Fund
 *   gazette notices on gov.za (VERIFIED in principle; filing window varies by year, so NO date stated;
 *   the R1 200 a year COIDA figure in the case is ILLUSTRATIVE ONLY, not a rate)
 * - National minimum wage R30.23 per ordinary hour from 1 March 2026 (up from R28.79). Source:
 *   https://www.sanews.gov.za/south-africa/national-minimum-wage-rise-r3023-hour-march (VERIFIED, SAnews)
 * - BCEA annual leave: at least 21 consecutive days on full pay per annual leave cycle (or by agreement
 *   1 day per 17 days worked). Sick leave: paid days equal to six weeks of normal working days per
 *   36-month cycle. Family responsibility leave: 3 days a year for employees employed over 4 months and
 *   working at least 4 days a week. Source: BCEA 75 of 1997, https://www.gov.za/documents/basic-conditions-employment-act
 *   and https://www.westerncape.gov.za/basic-conditions-employment-act (VERIFIED)
 * - BCEA: maximum 45 ordinary hours a week (s9); written particulars of employment on commencement (s29);
 *   notice periods 1 week (first 6 months), 2 weeks (6 months to 1 year), 4 weeks (over 1 year) (s37).
 *   Source: BCEA text on gov.za (VERIFIED, long-standing statute)
 * - Maternity and parental leave: deliberately NOT quantified (rules changed after 2025 court ruling);
 *   learners told to check labour.gov.za. UNVERIFIED by design.
 * - LRA s200A / BCEA s83A: rebuttable presumption of employment for people earning below the BCEA
 *   earnings threshold where any listed factor is present (e.g. hours controlled, works for one person).
 *   Source: https://www.acts.co.za/labour/200a__presumption_as_to_who_is_employee (VERIFIED; the
 *   threshold amount is NOT stated because it changes annually)
 * - Code of Good Practice: Dismissal (2025) replaced Schedule 8 from 4 September 2025; probation
 *   employees must be given guidance, evaluation and a chance to make representations; misuse of
 *   probation can be unfair. Source: law firm summaries (Cliffe Dekker Hofmeyr, DLA Piper, Fasken) of
 *   Government Gazette 53294 (VERIFIED via secondary sources; primary gazette text not read)
 * - Employment Equity Act: unfair discrimination prohibited, including against job applicants
 *   (long-standing; https://www.labour.gov.za) (VERIFIED in principle)
 *
 * RUNNING CASE: Mahlangu Signs & Print (Pty) Ltd, a fictional signage and printing business in
 * Pretoria East. Owner: Khanyisile (Khanyi) Mahlangu. Revenue R2.4 million a year (R200 000 a month),
 * gross margin 50%. Khanyi pays herself R25 000 a month.
 * First hire: production assistant (Sipho Nkosi), R9 500 a month gross.
 *   Monthly true cost: salary 9 500 + UIF employer 95 + COIDA (illustrative) 100 + equipment and PPE
 *   R3 000 spread over 12 months 250 = R9 945, rounded to about R10 000 (R120 000 a year).
 *   Hourly check: 9 500 / (45 x 4.33 = 195 hours) = about R48.75 an hour, above the R30.23 minimum.
 *   Employee UIF deduction R95.
 *   Break-even extra sales at 50% gross margin: R10 000 / 0.5 = R20 000 a month.
 * Second hire (month 9): sales and admin coordinator (Lindiwe Mokoena), R14 000 a month; UIF employer R140.
 * SDL test: before second hire, payroll 25 000 + 9 500 = 34 500 x 12 = R414 000 (below R500 000).
 *   After: 34 500 + 14 000 = 48 500 x 12 = R582 000 (above), so SDL at 1% = R485 a month.
 */

const course: CourseContent = {
  slug: "hiring-your-first-people",
  description: `Your first hire is one of the biggest decisions you will make as an owner. Hire well and you get your evenings back, serve more customers and build something bigger than yourself. Hire badly and you lose money, time and confidence, and you may find yourself at the CCMA explaining a contract you copied from the internet.

**Hiring Your First People** walks you through the whole process for a small South African business, from deciding whether you can afford to hire at all, to keeping good people when you cannot match corporate salaries. We follow Khanyi Mahlangu, the owner of a fictional Pretoria signage and printing business, as she makes her first two hires. You will see the true monthly cost of an employee worked out line by line, the difference between an employee and a contractor, and how to run a fair, structured interview that predicts performance far better than a gut feel.

You will also learn how to make an offer, what belongs in a written contract, how to use probation properly, how to plan the first 90 days and how to hold the feedback and performance conversations most owners avoid. The legal content is kept at owner level and checked against official sources, but it is general education: for your own situation, speak to a labour law specialist or attorney.`,
  outcomes: [
    "Recognise the signals that you need to hire and calculate the true monthly cost of an employee, including UIF, SDL where it applies, COIDA, leave and equipment",
    "Choose between an employee, a contractor and a freelancer for a piece of work, and explain the risk of treating an employee as a contractor",
    "Write a role scorecard and a job advert that attract the right candidates and put off the wrong ones",
    "Run a fair, structured interview and useful reference checks",
    "Make a clear offer and put the essential terms of employment in writing",
    "Plan probation and the first 90 days so a new person becomes productive quickly",
    "Set expectations, give regular feedback and keep good people without corporate-level salaries",
  ],
  audience: [
    "Owner-managers about to make their first or second hire",
    "Side-hustlers whose business has outgrown what they can do alone",
    "Founders who have hired before and want a more reliable, fairer process",
    "Professionals planning a business who want to understand the cost and obligations of employing people",
  ],
  modules: [
    // ===== MODULE 1 =====
    {
      id: "m1-when-to-hire",
      title: "When to Hire and What It Really Costs",
      summary:
        "Most owners hire either too late, after months of exhaustion, or too early, on the strength of one good month. This module helps you read the signals and work out the full monthly cost of an employee, so the decision rests on numbers rather than hope.",
      lessons: [
        {
          id: "m1-signals-you-need-help",
          title: "The signals that you need help",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Almost every owner reaches a point where the business is limited by their own hours. Orders wait because you are on site. Quotes go out late because you are doing the books at midnight. You turn down work, or worse, you accept it and deliver it badly.

Hiring is the obvious answer, but it is not always the right one. Sometimes the real problem is a broken process, poor pricing or work you should not be doing at all. Before you hire, separate the signals that point to a genuine capacity problem from those that point elsewhere.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Mahlangu Signs & Print",
              md: `**Khanyisile (Khanyi) Mahlangu** runs **Mahlangu Signs & Print (Pty) Ltd** from a small unit in Pretoria East. She designs and produces vehicle branding, shopfront signage, banners and printed stationery for local businesses, schools and churches.

The business turns over about **R2.4 million a year** (around R200 000 a month) at a **gross margin of 50%**. Khanyi pays herself R25 000 a month. A part-time student helps on Saturdays. Khanyi does everything else: selling, quoting, design, printing, cutting vinyl, installing and chasing payments.

She works about 65 hours a week. Last month she turned away two vehicle-branding jobs worth R38 000 because she could not fit in the installation. She is wondering whether it is time to hire.`,
            },
            {
              type: "framework",
              title: "Five signals that point to a real hiring need",
              intro: "If three or more of these have been true for at least three months, you probably have a genuine capacity problem rather than a bad week.",
              steps: [
                { name: "You are turning away or delaying profitable work", description: "Lost or late jobs are the clearest signal. Put a rand value on them: Khanyi lost R38 000 of sales in one month, which at 50% margin is R19 000 of gross profit." },
                { name: "Repeatable tasks fill your week", description: "If a large share of your time goes on work that could be taught in a few weeks (production, packing, data capture, basic admin), someone else can probably do it at a lower hourly cost than yours." },
                { name: "Quality or service is slipping", description: "Missed deadlines, errors, complaints and slower replies to enquiries are often a capacity problem showing up in the customer's experience." },
                { name: "The demand is steady, not a spike", description: "One big order is not a reason to hire permanently. Three to six months of consistent demand, or a signed contract, is." },
                { name: "You can name the work the new person would do", description: "If you cannot describe the role in a few sentences and list its outcomes, you are not ready to hire. You may be ready to fix your processes first." },
              ],
            },
            {
              type: "text",
              md: `It also helps to look at what *you* should stop doing. Write down how you spent last week in hours. Khanyi's list looked like this: 22 hours on production and installation, 12 on design, 10 on quoting and customer calls, 8 on admin and payments, 6 on supplier runs and 7 on everything else. Only design and selling truly needed her. Production and installation were teachable, and they took a third of her week.

That told her the first hire was not a designer or a salesperson but a **production assistant**: someone to print, cut, laminate and help with installations, freeing her to quote faster and sell more.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Fix before you hire",
              md: `Before advertising, ask whether the pressure would ease if you: raised prices on underpriced work, dropped a customer who costs more than they pay, used a template for quotes, or outsourced a one-off task. A hire should solve a capacity problem, not hide a pricing or process problem. See **Pricing for Profit** and **Systems & Delegation** for those fixes.`,
            },
            {
              type: "scenario",
              title: "The big order",
              situation: `A school asks Khanyi to quote for R120 000 of signage for a new campus, to be delivered over the next two months. It is the biggest order she has ever had. Her friend says: "This is your sign. Hire two people now, you'll need them anyway." Apart from this order, her monthly sales have been flat for a year.`,
              question: "What is the wisest way to handle the extra capacity?",
              options: [
                { text: "Hire two permanent staff now so she can deliver the order and grow afterwards.", quality: "poor", feedback: "One order is a spike, not steady demand. After two months she would carry two salaries with no work to cover them, and reducing permanent staff later is slow, costly and legally risky. Hire permanently for steady demand, not for a single job." },
                { text: "Cover the order with a fixed-term contract worker or an outsourced installer, and track whether demand stays higher afterwards.", quality: "best", feedback: "This matches the type of help to the type of demand. A genuine fixed-term arrangement or outsourced capacity covers the spike. If sales stay higher for three months or more, she will have evidence for a permanent hire, and she will know far more about the role." },
                { text: "Turn the order down; growing too fast is dangerous.", quality: "ok", feedback: "Caution is understandable, but turning down a profitable order she can deliver with temporary help leaves money on the table and may cost her the school as a long-term customer. There are ways to take the order without taking on permanent cost." },
                { text: "Take the order and simply work longer hours herself.", quality: "poor", feedback: "She already works 65 hours a week. Adding a large order on top risks quality, deadlines and her health, which puts the customer relationship at risk too. Working harder is not a capacity plan." },
              ],
            },
            {
              type: "reflection",
              key: "hiring-time-audit",
              prompt: "List how you spent last week, in hours. Which tasks truly need you, and which could someone else learn within a month?",
            },
            {
              type: "takeaways",
              items: [
                "Hire for steady, proven demand, not for a single big order or a good month.",
                "Put a rand value on lost or delayed work: it tells you what the capacity problem is costing you.",
                "A time audit shows which teachable tasks are consuming your week, and therefore what role to hire for.",
                "Fix pricing and process problems first; a hire should solve a capacity problem, not hide another one.",
              ],
            },
          ],
        },
        {
          id: "m1-true-cost",
          title: "The true cost of an employee",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The salary is only the start. When you employ someone in South Africa, you take on statutory contributions, paid leave, equipment and your own time spent recruiting and training. Owners who budget only for the salary are often caught short in the first three months.

Here are the main cost lines for a small employer. Rates and thresholds change, so treat the figures below as correct at the time of writing (2026) and check the current position on **sars.gov.za** and **labour.gov.za** before you budget.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "General education, not legal or tax advice",
              md: `This course explains employment and tax rules in general terms to help you plan. It is not legal or tax advice. Rules change and your situation may differ. For your own business, consult a registered tax practitioner for payroll taxes, and a labour law specialist or attorney for contracts, disputes and dismissals.`,
            },
            {
              type: "table",
              caption: "Statutory and hidden costs of an employee (at the time of writing, 2026)",
              headers: ["Cost", "How it works", "Where to check"],
              rows: [
                ["UIF", "Employer pays 1% of the employee's pay and deducts another 1% from the employee. Contributions are capped at a monthly ceiling of R17 712 (so a maximum of R177.12 each). People working under 24 hours a month for you are excluded.", "sars.gov.za (UIF)"],
                ["SDL (Skills Development Levy)", "1% of your total payroll, but only once you expect total remuneration over the next 12 months to exceed R500 000.", "sars.gov.za (SDL)"],
                ["COIDA", "Annual assessment paid to the Compensation Fund, based on your employees' earnings and the risk class of your industry. You must register and file a Return of Earnings every year.", "labour.gov.za (Compensation Fund)"],
                ["PAYE", "Income tax you deduct from the employee's pay and pay over to SARS. It is the employee's tax, but you must register, calculate and pay it monthly.", "sars.gov.za (PAYE)"],
                ["Paid leave", "At least 21 consecutive days' annual leave a year, plus sick and family responsibility leave. If someone must cover, that is an extra cost.", "labour.gov.za (BCEA)"],
                ["Equipment and PPE", "Tools, uniform, safety gear, a phone or laptop, software licences.", "Your own quotes"],
                ["Recruitment and training", "Adverts, your time interviewing and training, and lower productivity in the first weeks.", "Your own estimate"],
              ],
            },
            {
              type: "text",
              md: `Now let us cost Khanyi's production assistant. She plans to pay **R9 500 a month** for a 45-hour week. First, a legal check: R9 500 over about 195 hours a month (45 hours × 4.33 weeks) is roughly **R48.75 an hour**, comfortably above the national minimum wage of R30.23 an hour that applies from 1 March 2026. Some sectors have higher minimums set by sectoral determinations or bargaining councils, so check whether one covers your industry.`,
            },
            {
              type: "table",
              caption: "Mahlangu Signs & Print: monthly true cost of the production assistant",
              headers: ["Item", "Monthly (R)", "Notes"],
              rows: [
                ["Gross salary", "9 500", "Agreed pay"],
                ["UIF (employer 1%)", "95", "Another R95 is deducted from the employee's pay"],
                ["COIDA (illustrative)", "100", "About R1 200 a year; her actual assessment depends on her industry class and earnings"],
                ["Equipment and PPE", "250", "R3 000 of boots, overalls, safety glasses and hand tools, spread over 12 months"],
                ["SDL", "0", "Payroll including Khanyi's own salary is R414 000 a year, below R500 000"],
                ["**Total**", "**9 945**", "About R10 000 a month, or R120 000 a year"],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Watch the SDL threshold as you grow",
              md: `With Khanyi's R25 000 salary and the assistant's R9 500, total payroll is R34 500 a month, or **R414 000** a year. When she later adds a coordinator at R14 000, payroll becomes R48 500 a month, or **R582 000** a year. Once she expects to pass R500 000 over the next 12 months, she must register for SDL and pay 1% of total payroll: about **R485 a month**. Ask your tax practitioner which payments count as remuneration for this test.`,
            },
            {
              type: "text",
              md: `**Can the business afford it?** The cleanest test is to ask how much *extra* gross profit the hire must create. At a 50% gross margin, every R1 of extra sales gives Khanyi 50c to cover costs. To pay for a R10 000 a month employee, she needs about **R20 000 a month of extra sales** (R10 000 ÷ 0.50), or the equivalent in time saved on work she would otherwise pay someone else to do.

Khanyi lost R38 000 of installation work last month alone. Freeing 22 hours a week from production gives her time to quote faster and follow up leads. The numbers look reasonable, but she also plans for the first three months, when the assistant is learning and her own output may dip. She keeps **three months of the true cost (about R30 000)** aside in cash before advertising. See **Cash Flow Survival** for how to build that buffer.`,
            },
            {
              type: "scenario",
              title: "The tight budget",
              situation: `A friend who runs a small bakery tells Khanyi: "I budgeted R8 000 for my first employee and it's been fine." When Khanyi asks, the friend admits she has not registered for UIF or COIDA, does not pay for leave because "she's only been here eight months", and has not set anything aside for equipment.`,
              question: "What should Khanyi take from this?",
              options: [
                { text: "The friend has found a sensible way to keep costs down; Khanyi could do the same in her first year.", quality: "poor", feedback: "Skipping registrations and leave is not cost control, it is non-compliance. It exposes the employer to arrears, penalties and claims, and leaves an injured worker without COIDA cover. Budget for the full cost from day one." },
                { text: "Her friend's budget understates the true cost, and the gaps are legal obligations, not optional extras. Khanyi should budget for the full cost and suggest her friend speak to an adviser.", quality: "best", feedback: "Correct. UIF, COIDA and leave apply from the start of employment. A realistic budget includes them, and a friend who has fallen behind is better off fixing it early with professional help." },
                { text: "Leave only applies after a year, so the friend is fine on that point.", quality: "poor", feedback: "Annual leave accrues as the employee works, and sick leave entitlement applies from early in employment. Leave is not something that starts after a year." },
                { text: "Khanyi should avoid employing anyone until she can afford a full HR department.", quality: "ok", feedback: "Being careful is good, but small businesses employ people compliantly all the time with good payroll software and an accountant. She does not need an HR department, she needs an accurate budget." },
              ],
            },
            {
              type: "reflection",
              key: "hiring-true-cost-calc",
              prompt: "Estimate the monthly true cost of your next hire. How much extra sales, at your gross margin, would the hire need to create to pay for itself?",
            },
            {
              type: "takeaways",
              items: [
                "The true cost of an employee includes UIF, COIDA, SDL once payroll passes R500 000 a year, leave, equipment and your time.",
                "Always check the hourly rate against the national minimum wage and any sectoral minimum for your industry.",
                "Divide the monthly true cost by your gross margin to see how much extra sales the hire must generate.",
                "Keep about three months of the true cost in cash before you hire, to carry the learning period.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "A business has a 40% gross margin. The owner wants to hire someone whose true cost is R12 000 a month. Roughly how much extra monthly sales must the hire help generate to cover their cost?",
          options: ["R30 000", "R12 000", "R16 800", "R4 800"],
          correctIndex: 0,
          explanation: "Each R1 of sales contributes 40c of gross profit, so R12 000 ÷ 0.40 = R30 000 of extra sales is needed to cover the cost. R4 800 is 40% of the cost, which gets the calculation backwards.",
        },
        {
          id: "m1-q2",
          prompt: "Which situation is the strongest signal that a permanent hire is justified?",
          options: [
            "A single large order that will take two months to deliver",
            "Six months of steady demand with regular lost jobs and slipping turnaround times",
            "A competitor has just hired two people",
            "The owner feels tired after a busy month-end",
          ],
          correctIndex: 1,
          explanation: "Permanent hires should follow steady, proven demand. A single order is a spike best covered by temporary help, and a competitor's hiring or one tiring month says nothing about your own capacity needs.",
        },
        {
          id: "m1-q3",
          prompt: "An owner pays herself R20 000 a month and plans to hire one person at R12 000 a month. At the time of writing, what is the SDL position?",
          options: [
            "SDL applies immediately to every employer at 1%",
            "SDL is a deduction from the employee's salary",
            "Total payroll is R384 000 a year, below the R500 000 threshold, so SDL does not yet apply",
            "SDL only applies to companies listed on the JSE",
          ],
          correctIndex: 2,
          explanation: "R32 000 a month × 12 = R384 000, which is below the R500 000 threshold. SDL is an employer cost of 1% of payroll once total remuneration is expected to exceed R500 000 in the next 12 months.",
        },
        {
          id: "m1-q4",
          prompt: "Why should an owner keep a cash buffer of several months' employee cost before hiring?",
          options: [
            "Because the law requires a deposit with the Department of Employment and Labour",
            "Because SARS charges the first three months of PAYE in advance",
            "Because UIF must be prepaid for a year",
            "Because the new person will take time to become productive while their full cost is paid from day one",
          ],
          correctIndex: 3,
          explanation: "A new employee costs the full amount from the first month but usually takes weeks or months to reach full productivity. A buffer carries the business through that gap. None of the other options is a legal requirement.",
        },
      ],
    },
    // ===== MODULE 2 =====
    {
      id: "m2-employee-or-contractor",
      title: "Employee, Contractor or Freelancer?",
      summary:
        "Not every piece of work needs a permanent employee. This module compares employees, fixed-term staff, contractors and freelancers, explains why calling an employee a contractor does not make them one, and lists the registrations you need once you do employ someone.",
      lessons: [
        {
          id: "m2-choosing-the-right-arrangement",
          title: "Choosing the right arrangement",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `When you need help, you have more options than a permanent job. Each one suits a different kind of work, and each comes with a different level of cost, control and commitment.

- **Permanent employee:** works for you on an ongoing basis, under your direction, usually at your premises and on your hours. You carry the statutory costs and the protections of labour law apply in full.
- **Fixed-term employee:** an employee for a defined period or project, such as covering a big order or a maternity absence. Still an employee, with the same basic protections, and the reason for the fixed term must be genuine.
- **Independent contractor:** runs their own business and delivers a defined result, using their own methods, tools and hours, usually for several clients. They invoice you and handle their own tax.
- **Freelancer:** in practice, a contractor who sells skills such as design, writing, bookkeeping or web development, often remotely and for many clients.
- **Outsourced service:** a business that provides a whole function (payroll, cleaning, deliveries, IT support) under a service agreement.`,
            },
            {
              type: "table",
              caption: "Comparing your options",
              headers: ["", "Employee", "Contractor or freelancer", "Outsourced service"],
              rows: [
                ["You control how and when the work is done", "Yes", "No, you agree the result", "No, you agree service levels"],
                ["Statutory costs (UIF, COIDA, SDL, PAYE)", "Yes", "No (if genuinely independent)", "No, built into their price"],
                ["Paid leave", "Yes", "No", "No"],
                ["Labour law protections (fair dismissal etc.)", "Yes", "No (if genuinely independent)", "No"],
                ["Builds skills and loyalty inside your business", "High", "Low to medium", "Low"],
                ["Cost per hour", "Usually lowest for steady work", "Higher, but only for hours used", "Varies; often good value for specialist functions"],
                ["Best for", "Core, ongoing, daily work", "Specialist or occasional work with a clear deliverable", "Whole functions that are not your core"],
              ],
            },
            {
              type: "text",
              md: `Khanyi looked at all her needs this way. Production and installation were daily, core work that needed training in her methods and equipment: that is an **employee**. Her accounts and payroll were specialist and periodic: an **outsourced bookkeeper**. A new website was a one-off project with a clear deliverable: a **freelance web designer**. Occasional large installations on tall buildings needed specialist equipment and safety certification: an **outsourced installation contractor**.

Only one of these needed to be an employee. Thinking in terms of the work, not the person, saved her from hiring someone to do four very different jobs.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "A quick test for each piece of work",
              md: `Ask three questions. **Is it ongoing and part of the daily core?** **Do I need to direct how it is done?** **Will it build know-how I want to keep inside the business?** Three yeses point to an employee. Mostly noes point to a contractor, freelancer or outsourced service.`,
            },
            {
              type: "scenario",
              title: "The social media question",
              situation: `Khanyi wants to post regularly on social media to win more school and church clients. A young designer offers to "join the team" for R6 000 a month, working from home, managing posts for Khanyi and three other small businesses, using her own laptop and software, and setting her own hours. She will invoice monthly.`,
              question: "Which arrangement fits best?",
              options: [
                { text: "Employ her part-time, so she becomes part of the team.", quality: "ok", feedback: "This could work, but the facts (her own tools, her own hours, several clients, a defined deliverable) describe someone running their own business. Employing her adds statutory costs and obligations without giving Khanyi anything the work requires." },
                { text: "Engage her as a freelancer on a written service agreement with clear deliverables, such as a set number of posts and a monthly report.", quality: "best", feedback: "The arrangement matches the reality: she controls her methods and hours, serves several clients and delivers a defined result. A written agreement with deliverables protects both sides, and Khanyi pays for outcomes." },
                { text: "Ask her to work at the unit from 8 to 5 every day but keep calling her a freelancer to save on UIF.", quality: "poor", feedback: "Controlling her hours and workplace while labelling her a freelancer is classic misclassification. The label would not protect Khanyi; the reality of the relationship decides whether someone is an employee." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Match the arrangement to the work: employees for core, ongoing, directed work; contractors, freelancers or outsourcing for specialist or occasional work.",
                "Fixed-term employees are still employees, and the reason for the fixed term must be genuine.",
                "Think about the work first, then the person: one owner's needs may call for several different arrangements.",
              ],
            },
          ],
        },
        {
          id: "m2-misclassification-and-registration",
          title: "Misclassification risk and getting registered",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `It is tempting to call everyone a contractor. No UIF, no COIDA, no leave, no dismissal procedures. Unfortunately, the label on the agreement does not decide the matter. If the relationship looks and works like employment, the law treats it as employment.

South African labour law includes a **rebuttable presumption of employment** (section 200A of the Labour Relations Act and section 83A of the Basic Conditions of Employment Act). For people earning below the earnings threshold set under the BCEA, a person is presumed to be an employee if any one of a list of factors is present, unless the business can prove otherwise. Factors include that the person's hours or manner of work are controlled by you, that they form part of your organisation, that they work only for you, that they depend on you economically, and that you provide their tools. The threshold is updated regularly, so check the current figure on labour.gov.za.`,
            },
            {
              type: "framework",
              title: "Signs that a 'contractor' is really an employee",
              steps: [
                { name: "Control", description: "You set their hours, tell them how to do the work and supervise them closely." },
                { name: "Integration", description: "They wear your uniform, sit at your premises, appear on your team list and do your core work day to day." },
                { name: "Dependence", description: "You are their only or main client, and they rely on you for their income." },
                { name: "Tools", description: "You supply the equipment, materials, vehicle or software they work with." },
                { name: "Continuity", description: "They have worked for you on a regular basis for months, with no defined end or deliverable." },
              ],
            },
            {
              type: "text",
              md: `**What happens if you get it wrong?** A misclassified worker can claim the rights of an employee. That may mean protection against unfair dismissal, back pay for leave, and arrears of UIF and COIDA contributions with penalties and interest. SARS may also treat payments as remuneration subject to PAYE. A worker injured on the job without COIDA cover can leave you facing serious liability. The savings rarely justify the risk.

The fix is simple: if the work is core, ongoing and directed by you, employ the person properly. If someone is genuinely independent, write a service agreement that describes deliverables rather than hours, and make sure the day-to-day reality matches the paperwork.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Not legal advice",
              md: `Whether a particular person is an employee depends on all the facts. If you are unsure, or a worker disputes their status, get advice from a labour law specialist before acting. The detail of contracts, POPIA and consumer law sits in **Legal Essentials for Owners**; this course focuses on the hiring process.`,
            },
            {
              type: "text",
              md: `**The registrations you need when you employ someone.** Once Khanyi decides to employ Sipho, the production assistant, she works through a short checklist with her bookkeeper:

1. **SARS employer registration (PAYE).** You must register within 21 business days of becoming an employer, unless none of your employees is liable for normal tax. Registration is done on eFiling, and SDL and UIF can be linked to the same registration.
2. **UIF.** Register with the Unemployment Insurance Fund through the Department of Employment and Labour, declare employees and pay contributions monthly.
3. **COIDA.** Register with the Compensation Fund, keep earnings records and submit the annual Return of Earnings when the Fund opens its filing window.
4. **SDL.** Register when you expect total payroll over the next 12 months to exceed R500 000.
5. **Payroll records.** Keep payslips, time records and leave records. Simple payroll software does most of this for you.

Procedures and online systems change, so check the current steps on sars.gov.za and labour.gov.za when you register.`,
            },
            {
              type: "scenario",
              title: "The 'contractor' installer",
              situation: `For the past seven months, Khanyi has used Bongani to help with installations. She calls him a contractor and pays him R450 a day, three or four days a week, on her schedule. He uses her ladders, drill and van, wears a Mahlangu Signs shirt and does no work for anyone else. There is no written agreement. Bongani asks whether he can have paid leave in December.`,
              question: "What should Khanyi do?",
              options: [
                { text: "Tell him contractors do not get leave and carry on as before.", quality: "poor", feedback: "On these facts, Bongani looks like an employee: she controls his hours, supplies his tools, he wears her uniform and depends on her alone. Refusing leave and carrying on increases her risk of claims for back pay, UIF and COIDA arrears and unfair dismissal." },
                { text: "Stop using Bongani immediately so the problem goes away.", quality: "poor", feedback: "Ending the relationship abruptly because he asked about his rights could itself be treated as an unfair dismissal if he is in fact an employee. It also loses her a trusted worker." },
                { text: "Take advice, then put the relationship on a proper footing: most likely a written employment contract, registration for UIF and COIDA, and leave going forward.", quality: "best", feedback: "This addresses the real risk. The facts point strongly to employment, so formalising it protects both of them. An adviser can help her deal with the past seven months properly." },
                { text: "Draw up a contractor agreement now so there is paperwork showing he is independent.", quality: "poor", feedback: "Paperwork helps only if it reflects reality. On these facts Bongani is very likely an employee, so a new agreement calling him independent would misdescribe the relationship. It would not change the fact that she controls his work and supplies his tools, and drawn up just after he asked about leave it looks like an attempt to disguise employment, which strengthens rather than weakens a claim." },
              ],
            },
            {
              type: "reflection",
              key: "hiring-contractor-check",
              prompt: "Think of anyone who works regularly for your business but is not on payroll. Using the five signs, are they genuinely independent?",
            },
            {
              type: "takeaways",
              items: [
                "The label on an agreement does not decide whether someone is an employee; the reality of the relationship does.",
                "For lower earners, the law presumes employment if factors such as control, integration, dependence or tools are present.",
                "Misclassification can lead to back pay, contribution arrears, penalties and unfair dismissal claims.",
                "Register with SARS within 21 business days of becoming an employer (unless no employee is liable for tax), and register for UIF and COIDA.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "A plumber works only for one property company, on hours it sets, using its van and tools, and has done so for a year. His agreement calls him an independent contractor. What is the most likely legal position?",
          options: [
            "He is an independent contractor because the agreement says so",
            "He is a freelancer because he is paid per job",
            "He is self-employed because he is a qualified artisan",
            "He is likely to be treated as an employee because the relationship shows control, dependence and the company's tools",
          ],
          correctIndex: 3,
          explanation: "The reality of the relationship decides. Control of hours, use of the employer's tools and economic dependence on a single client point strongly to employment, whatever the agreement is called.",
        },
        {
          id: "m2-q2",
          prompt: "Which piece of work is best suited to a freelancer?",
          options: [
            "Designing a new company logo and brand guide with a fixed deliverable and deadline",
            "Opening the shop every morning and serving customers",
            "Daily production on the business's own machines under the owner's direction",
            "Answering the business phone during office hours",
          ],
          correctIndex: 0,
          explanation: "A logo and brand guide is a specialist, one-off project with a defined deliverable, which suits a freelancer. The other tasks are core, ongoing and directed by the owner, which points to employment.",
        },
        {
          id: "m2-q3",
          prompt: "An owner hires her first employee, who will earn enough to pay income tax. What must she do with SARS?",
          options: [
            "Nothing, because small businesses are exempt from PAYE",
            "Wait until the end of the tax year and file one return",
            "Register as an employer within 21 business days and deduct and pay PAYE monthly",
            "Ask the employee to register for provisional tax instead",
          ],
          correctIndex: 2,
          explanation: "SARS requires registration as an employer within 21 business days of becoming an employer (unless no employee is liable for normal tax). The employer then deducts PAYE and pays it over monthly.",
        },
        {
          id: "m2-q4",
          prompt: "What is the main reason a business would choose a genuine fixed-term contract rather than a permanent appointment?",
          options: [
            "Fixed-term employees have no labour law protections",
            "The work has a genuine defined end, such as a project or covering a temporary absence",
            "Fixed-term employees do not have to be registered for UIF",
            "It allows the business to avoid paying leave",
          ],
          correctIndex: 1,
          explanation: "Fixed-term contracts suit work with a real end date. Fixed-term staff are still employees, with UIF, leave and other protections, and using fixed terms to avoid permanence without a genuine reason is risky.",
        },
      ],
    },
    // ===== MODULE 3 =====
    {
      id: "m3-finding-the-right-person",
      title: "Finding and Choosing the Right Person",
      summary:
        "Good hiring starts with being clear about what the role must achieve. This module covers the role scorecard, writing a job advert that filters for fit, running a fair, structured interview and checking references in a way that gives you real information.",
      lessons: [
        {
          id: "m3-scorecard-and-advert",
          title: "The role scorecard and job advert",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Most small-business job adverts are a list of duties and a wish list of qualifications: "Must have matric, driver's licence, five years' experience, be hardworking and a team player." They attract hundreds of applications and tell you nothing about who will actually do the job well.

Start instead with a **role scorecard**: a one-page description of what success in the role looks like after six to twelve months. It becomes the basis for your advert, your interview questions, your probation review and your first performance conversation.`,
            },
            {
              type: "framework",
              title: "The four parts of a role scorecard",
              steps: [
                { name: "Mission", description: "One or two sentences on why the role exists. For Khanyi's assistant: 'Produce and install signage to Mahlangu quality standards, on time, so that Khanyi can spend her time on design and sales.'" },
                { name: "Outcomes", description: "Three to five measurable results expected within six to twelve months, for example 'All jobs printed, finished and packed by the promised date, with fewer than 2% reprints.'" },
                { name: "Competencies", description: "The skills and behaviours needed to achieve the outcomes: attention to detail, reliability, working safely at height, learning new equipment, courtesy on customer sites." },
                { name: "Must-haves", description: "Only the true non-negotiables: legally required items (for example a valid driver's licence if driving is essential) and the basics without which the job cannot be done. Keep this list short." },
              ],
            },
            {
              type: "table",
              caption: "Mahlangu Signs & Print: production assistant scorecard (outcomes)",
              headers: ["Outcome", "Measure", "By when"],
              rows: [
                ["Jobs produced on time", "95% of jobs finished and packed by the promised date", "Month 4"],
                ["Quality", "Reprints under 2% of jobs, measured monthly", "Month 6"],
                ["Installations", "Leads small installations alone; assists safely on large ones", "Month 6"],
                ["Workshop and stock", "Workshop tidy daily; vinyl and ink reorder alerts raised before stock runs out", "Month 3"],
              ],
            },
            {
              type: "text",
              md: `**Writing the advert.** An advert is a sales document: you are selling the role to the right people and helping the wrong people rule themselves out. A good small-business advert includes:

- **A short, honest picture of the business** and why the role matters.
- **What the person will do** and the outcomes they will be measured on, taken from the scorecard.
- **The must-haves,** clearly separated from nice-to-haves.
- **Practical facts:** location, hours, whether Saturday work is required, the salary or a salary range, and the start date.
- **What makes the job attractive:** learning a trade, variety, a small team, a clear path to more responsibility.
- **A simple application step that tests fit,** for example "In your message, tell us about a time you had to finish a job to a tight deadline."

Including the salary saves everyone time, and in a small business it is one of the best filters you have.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Keep adverts and selection fair",
              md: `The Employment Equity Act prohibits unfair discrimination against employees **and job applicants** on grounds such as race, gender, pregnancy, marital status, age, disability, religion, HIV status and others. Do not ask for "young", "male" or "no children" in an advert or interview. Requirements must relate to the inherent needs of the job. Also handle CVs and ID documents carefully: collect only what you need and keep it secure, in line with POPIA.`,
            },
            {
              type: "scenario",
              title: "The advert draft",
              situation: `Khanyi's first draft reads: "Wanted: young energetic male for signage company. Must have matric, own transport and 5 years' experience in printing. Send CV to Khanyi." A friend points out that she got only a handful of suitable applicants last time she used a similar advert.`,
              question: "What is the most important change to make?",
              options: [
                { text: "Add more requirements so fewer people apply.", quality: "poor", feedback: "More arbitrary requirements shrink the pool without improving quality, and may exclude strong candidates who could learn the role quickly. The problem is that the advert describes the wrong things." },
                { text: "Remove the discriminatory wording, base the advert on the scorecard outcomes and real must-haves, include the salary and add a short application question.", quality: "best", feedback: "This fixes both the fairness problem and the effectiveness problem. 'Young' and 'male' are discriminatory and unrelated to the job. Outcomes, a salary and a fit question attract people who can do the work and filter out those who cannot." },
                { text: "Keep the wording but post it on more websites.", quality: "poor", feedback: "Wider distribution would spread a discriminatory advert further and attract more unsuitable applicants. The content needs to change first." },
                { text: "Drop the five years' experience requirement but keep everything else.", quality: "ok", feedback: "Questioning the experience requirement is sensible, as the role can be taught. But the discriminatory wording remains and the advert still says nothing about outcomes, salary or what makes the job attractive." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Write a role scorecard (mission, outcomes, competencies, must-haves) before you write the advert.",
                "Keep must-haves to genuine requirements of the job; many skills can be taught.",
                "A good advert sells the role honestly, includes the salary and asks a short question that tests fit.",
                "Never use discriminatory criteria; the Employment Equity Act protects job applicants as well as employees.",
              ],
            },
          ],
        },
        {
          id: "m3-structured-interviews",
          title: "Fair, structured interviews",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The typical small-business interview is a friendly chat. The owner talks about the business, asks a few general questions ("Tell me about yourself", "What are your strengths?") and decides based on whether they liked the person. The trouble is that likeability and confidence are poor predictors of performance, and unstructured interviews open the door to bias.

A **structured interview** asks every candidate the same questions, linked to the scorecard, and scores the answers against a simple guide. It is fairer, easier to defend and much better at predicting who will actually deliver.`,
            },
            {
              type: "framework",
              title: "A simple structured interview process",
              steps: [
                { name: "Short phone screen (10 to 15 minutes)", description: "Confirm the must-haves, salary expectations, availability and travel. This removes clear mismatches before anyone invests an hour." },
                { name: "Structured interview (45 to 60 minutes)", description: "Five to seven questions tied to the scorecard competencies, the same for every candidate, each scored on a 1 to 4 scale with notes." },
                { name: "Work sample or practical test", description: "A short, paid or reasonable unpaid task that mirrors the real work: weeding a vinyl decal, checking a print proof for errors, or planning a day's jobs." },
                { name: "Score independently, then compare", description: "If two people interview, each scores before discussing. Compare evidence, not impressions." },
                { name: "Reference checks on the top one or two", description: "Covered in the next lesson." },
              ],
            },
            {
              type: "text",
              md: `**Ask about past behaviour, not hypotheticals.** "What would you do if a customer complained?" invites a textbook answer. "Tell me about a time a customer was unhappy with your work. What happened, what did you do and how did it end?" asks for evidence. Probe for detail: what exactly did *you* do, what did you say, what was the result?

Khanyi built her question set from the scorecard competencies:`,
            },
            {
              type: "table",
              caption: "Structured interview questions and scoring guide (extract)",
              headers: ["Competency", "Question", "A strong answer (score 4)", "A weak answer (score 1)"],
              rows: [
                ["Reliability", "Tell me about a time you had to finish work to a deadline that was hard to meet.", "Specific example, describes planning, extra effort and communicating early about risks", "Vague, blames others, or no example"],
                ["Attention to detail", "Describe a mistake you made at work. How did you find it and what did you change?", "Owns the mistake, explains the fix and a change in habit", "Claims never to make mistakes, or cannot give an example"],
                ["Safety", "Tell me about working with tools, ladders or machinery. How did you keep yourself and others safe?", "Concrete practices: checks equipment, follows procedures, speaks up", "Treats safety as unimportant or a nuisance"],
                ["Learning", "Tell me about something practical you taught yourself. How did you go about it?", "Clear method, persistence, evidence of result", "Nothing comes to mind, or passive learning only"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Questions to avoid",
              md: `Avoid questions about age, marital status, pregnancy or plans for children, religion, health (beyond whether the person can perform the inherent requirements of the job, with reasonable accommodation), union membership or where someone's family comes from. These are not relevant to performance and can amount to unfair discrimination.`,
            },
            {
              type: "text",
              md: `Khanyi received 46 applications. Her application question ("tell us about a time you finished a job to a tight deadline") quickly showed who had read the advert: 19 people answered it. She phone-screened 9, interviewed 4, and gave each a 30-minute practical test of weeding and applying a small vinyl decal. Sipho Nkosi scored highest on both the interview (3.4 average) and the practical test, even though another candidate had more printing experience and was more confident in conversation.`,
            },
            {
              type: "scenario",
              title: "The charming candidate",
              situation: `Khanyi's two finalists are Sipho and Themba. Themba was relaxed and funny in the interview, and Khanyi immediately liked him. But his answers were general, his structured-interview score averaged 2.3, and his practical test had several bubbles and a crooked edge. Sipho was quieter, but scored 3.4 and produced a clean decal. Khanyi says: "Themba would be more fun to work with."`,
              question: "How should she decide?",
              options: [
                { text: "Choose Themba: in a small business, getting on well matters most.", quality: "poor", feedback: "Getting on matters, but likeability in a one-hour interview is a poor predictor of performance. The evidence she collected on the actual competencies points the other way. This is exactly the bias structured interviews exist to counter." },
                { text: "Choose Sipho, because the evidence from the structured questions and the work sample is stronger on the outcomes the role needs.", quality: "best", feedback: "This uses the process as intended. Sipho showed stronger evidence on reliability, detail and practical skill. Being quieter in an interview is not a weakness in a production role." },
                { text: "Interview both again informally over coffee and see who she feels better about.", quality: "poor", feedback: "Another informal chat would add more of the same unreliable information and favour the more sociable candidate. She already has better evidence." },
                { text: "Hire both and see who works out.", quality: "poor", feedback: "This doubles the cost she has budgeted for and creates a poor experience for whoever is let go. It avoids the decision rather than making it." },
              ],
            },
            {
              type: "reflection",
              key: "hiring-interview-questions",
              prompt: "Write two past-behaviour interview questions for a role you might hire for. What would a strong and a weak answer sound like?",
            },
            {
              type: "takeaways",
              items: [
                "Ask every candidate the same scorecard-based questions and score answers against a simple guide.",
                "Past-behaviour questions ('Tell me about a time...') give evidence; hypotheticals give textbook answers.",
                "A short practical test that mirrors the real work is one of the best predictors you have.",
                "Be wary of liking someone: confidence and charm are not the same as competence.",
              ],
            },
          ],
        },
        {
          id: "m3-references-and-decision",
          title: "Reference checks and making the decision",
          minutes: 10,
          blocks: [
            {
              type: "text",
              md: `Many owners skip reference checks, or ask "Was she a good worker?" and accept "Yes" as an answer. A well-run reference check takes 15 minutes and can confirm, or seriously challenge, what you saw in the interview.

**Ask the candidate first.** Get permission to contact referees, and ask for at least one previous direct supervisor, not only a friend or a pastor. Telling candidates early that you will check references often prompts honesty about the past. Background checks such as criminal record or credit checks need the candidate's informed consent and must be relevant to the role; for most first hires they are unnecessary.`,
            },
            {
              type: "framework",
              title: "Five reference questions that produce real information",
              steps: [
                { name: "Context", description: "'How did you work with [name], and for how long?' This confirms the relationship and the dates on the CV." },
                { name: "Strengths", description: "'What was [name] best at?' Listen for whether the answers match your scorecard competencies." },
                { name: "Development areas", description: "'Where did [name] need the most support or improvement?' Everyone has some; a referee who can name none is either not close to the person or not being frank." },
                { name: "Reliability", description: "'How would you describe [name]'s reliability: timekeeping, attendance and meeting deadlines?'" },
                { name: "The re-hire question", description: "'If you had a suitable role, would you hire [name] again?' Pay close attention to hesitation or a qualified answer." },
              ],
            },
            {
              type: "text",
              md: `**Making the decision.** Lay out the evidence for each finalist against the scorecard: interview scores, practical test, references. Ask yourself two questions. *If this person performed exactly as the evidence suggests, would I be happy in six months?* And: *am I choosing this person because of the evidence, or despite it?*

If no candidate meets the bar, do not hire the least bad one. A poor hire costs far more than a few extra weeks of searching. Re-advertise, adjust where you are looking, or reconsider whether the salary is competitive for the role.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Close the loop with unsuccessful candidates",
              md: `Send a short, polite message to everyone you interviewed who was not successful. It takes ten minutes, it is respectful, and in a small community it protects your reputation. Your next customer or your next great hire may be the cousin of someone you turned down.`,
            },
            {
              type: "scenario",
              title: "The hesitant referee",
              situation: `Sipho's former supervisor at a print shop is positive about his skill and attitude. When Khanyi asks whether she would hire him again, there is a pause before she says: "Yes, probably. He had a patch where his timekeeping slipped, but he sorted it out after we talked."`,
              question: "What should Khanyi do with this information?",
              options: [
                { text: "Withdraw the offer; any timekeeping problem is a red flag.", quality: "poor", feedback: "That overreacts to a single past issue that was resolved after feedback. It would throw away a strong candidate on the basis of one honest comment." },
                { text: "Ignore it; the rest of the reference was good.", quality: "ok", feedback: "The overall picture is positive, but the comment is useful information. Ignoring it misses the chance to set clear expectations from the start." },
                { text: "Ask a follow-up question, then discuss timekeeping openly with Sipho and make punctuality an explicit expectation in his offer and probation plan.", quality: "best", feedback: "This uses the reference as intended. She learns more, raises the issue respectfully and builds it into clear expectations. A person who responded well to feedback before is likely to do so again." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Get permission and speak to at least one previous direct supervisor.",
                "Ask about context, strengths, development areas, reliability and whether they would re-hire.",
                "Decide on the evidence against the scorecard, and do not hire the least bad candidate if none meets the bar.",
                "Use concerns from references to set clear expectations, not only to reject.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "Which interview question is most likely to produce useful evidence about a candidate's reliability?",
          options: [
            "Are you a reliable person?",
            "What would you do if you were going to miss a deadline?",
            "Tell me about a time you were at risk of missing a deadline. What did you do and what happened?",
            "Where do you see yourself in five years?",
          ],
          correctIndex: 2,
          explanation: "Past-behaviour questions ask for a real example and the person's own actions, which is far better evidence than a self-description or a hypothetical answer.",
        },
        {
          id: "m3-q2",
          prompt: "An owner wants to hire a delivery driver. Which requirement is a legitimate must-have?",
          options: [
            "A valid driver's licence for the type of vehicle used",
            "Being under 35",
            "Being unmarried, so they can work late",
            "Belonging to the same church as the owner",
          ],
          correctIndex: 0,
          explanation: "A valid licence is an inherent requirement of a driving role. Age, marital status and religion are not related to the job and requiring them would amount to unfair discrimination.",
        },
        {
          id: "m3-q3",
          prompt: "What is the main purpose of a role scorecard?",
          options: [
            "To list every task the person might ever be asked to do",
            "To define the outcomes and competencies that success requires, so that the advert, interview and probation review all measure the same things",
            "To satisfy a legal requirement to publish job descriptions",
            "To set the salary using market data",
          ],
          correctIndex: 1,
          explanation: "The scorecard defines what success looks like. It then drives the advert, the interview questions, the practical test and the probation review, which keeps the whole process consistent.",
        },
        {
          id: "m3-q4",
          prompt: "After interviews, none of the three finalists meets the bar on the scorecard. What is the best course of action?",
          options: [
            "Hire the strongest of the three, since searching costs time",
            "Hire all three on a trial and keep the best",
            "Lower the scorecard so one of them passes",
            "Re-advertise or adjust the search, and check whether the salary and advert are attracting the right people",
          ],
          correctIndex: 3,
          explanation: "Hiring someone who does not meet the bar usually costs more than a longer search. It is better to re-advertise and review why the right people are not applying.",
        },
      ],
    },
    // ===== MODULE 4 =====
    {
      id: "m4-offer-contract-onboarding",
      title: "Offer, Contract, Probation and the First 90 Days",
      summary:
        "Once you have chosen someone, the way you make the offer, write it down and bring them on board decides how quickly they become productive and whether they stay. This module covers the offer and written particulars, using probation properly, and a practical 90-day onboarding plan.",
      lessons: [
        {
          id: "m4-offer-and-contract",
          title: "Making the offer and putting it in writing",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Make the offer by phone or in person first. Say why you chose the person, confirm the key terms and give them a reasonable time to accept. Then follow up promptly in writing. A verbal "you're hired, start Monday" leaves both sides guessing about pay, hours, leave and expectations, and guessing is where disputes start.

The **Basic Conditions of Employment Act (BCEA)** requires an employer to give a new employee **written particulars of employment** when they start. In practice, most small businesses do this through a written employment contract that covers those particulars and a few more.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Owner-level overview only",
              md: `This lesson describes what a contract typically covers so you know what to ask for. It is not legal advice. Have your template contract drawn up or reviewed by a labour law specialist or attorney, and check current requirements on labour.gov.za. **Legal Essentials for Owners** covers contracts more broadly.`,
            },
            {
              type: "table",
              caption: "What a small-business employment contract typically covers",
              headers: ["Item", "What to include", "Why it matters"],
              rows: [
                ["Parties and start date", "Employer's full name and address, employee's name, start date, place of work", "Basic written particulars required by the BCEA"],
                ["Job title and description", "Title, brief description and reference to the scorecard", "Clarity about the role; basis for performance management"],
                ["Hours of work", "Ordinary hours and days (the BCEA sets a maximum of 45 ordinary hours a week), meal intervals, overtime arrangements", "Avoids disputes about hours and overtime pay"],
                ["Pay", "Salary or wage rate, how it is calculated, pay day, deductions, any allowances or benefits", "Pay must at least meet the national minimum wage or any sectoral minimum"],
                ["Leave", "Annual leave (at least 21 consecutive days a cycle), sick leave and family responsibility leave in line with the BCEA, and how to apply for leave", "Prevents confusion about entitlements"],
                ["Probation", "Length of probation and how performance will be assessed", "Covered in the next lesson"],
                ["Notice period", "At least the BCEA minimum: 1 week in the first 6 months, 2 weeks from 6 months to a year, 4 weeks after a year", "Both sides know how to end the relationship properly"],
                ["Policies and confidentiality", "Reference to workplace rules, disciplinary code, confidentiality, use of company property", "Sets the rules everyone works by"],
              ],
            },
            {
              type: "text",
              md: `Leave rules deserve care. Beyond annual leave, the BCEA provides paid sick leave (over each 36-month cycle, equal to the number of days the employee would normally work in six weeks) and three days of family responsibility leave a year for employees who have worked for you for more than four months and work at least four days a week. Maternity and parental leave rules have been changing following court decisions, so check the current position on labour.gov.za before you write your policy.

Khanyi's offer to Sipho confirmed: R9 500 a month paid on the 25th, Monday to Friday 7:30 to 16:30 with an hour for lunch, occasional Saturday installations paid as overtime or by agreed time off, a three-month probation period with reviews at weeks 4, 8 and 12, and his first day. She attached the contract and asked him to read it, ask questions and sign before starting.`,
            },
            {
              type: "scenario",
              title: "The handshake deal",
              situation: `Sipho says: "I trust you, Khanyi. We don't need all this paperwork. Let's just shake hands." Khanyi likes the gesture, and the contract feels very formal for a business of two.`,
              question: "What should she do?",
              options: [
                { text: "Agree to the handshake; trust is more important than paper in a small team.", quality: "poor", feedback: "Trust matters, but a written record of the terms is a legal requirement and protects both of them. Without it, a misunderstanding about pay, hours or leave can turn into a dispute that damages the very trust she values." },
                { text: "Thank him, explain that the written contract protects both of them and is required, walk him through it in plain language and invite questions.", quality: "best", feedback: "This honours the relationship and meets the requirement. Explaining the contract builds trust: it shows she is serious about treating him fairly and clearly." },
                { text: "Give him the contract but tell him not to worry about reading it.", quality: "poor", feedback: "Encouraging him not to read the terms undermines the point of having them. If a dispute arises later, he may say he never understood what he signed." },
                { text: "Use a short note listing only salary and start date.", quality: "ok", feedback: "Something is better than nothing, but a note with two terms leaves out hours, leave, probation and notice, which are exactly the areas where disagreements tend to arise." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Make the offer personally, then confirm it promptly in writing.",
                "The BCEA requires written particulars of employment; a proper contract covers them and more.",
                "Cover role, hours, pay, leave, probation, notice and key policies, and have your template reviewed by a specialist.",
                "Walk the new employee through the contract in plain language; clarity builds trust.",
              ],
            },
          ],
        },
        {
          id: "m4-probation-done-properly",
          title: "Probation done properly",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Many owners believe probation means "I can let them go for any reason in the first three months." That is a costly misunderstanding. Probation is a period to **assess whether the person is suitable** for the role, and to help them get there. A probationary employee is still an employee and still protected against unfair dismissal.

The **Code of Good Practice: Dismissal**, which took effect in September 2025 and replaced the previous code, sets out guidelines on probation. In broad terms: the purpose and length of probation should be made known in advance and be reasonable for the role; the employer should give the employee guidance, training and evaluation during probation; and before dismissing someone for poor performance, or extending probation, the employer should tell them what is wrong and give them a chance to respond and improve. Using probation to keep people in permanent insecurity can be unfair. Smaller employers are given some flexibility in how formal their procedures are, but the principles still apply.`,
            },
            {
              type: "framework",
              title: "A simple probation process for a small business",
              steps: [
                { name: "Set expectations on day one", description: "Share the scorecard outcomes for the probation period, how they will be measured and when reviews will happen." },
                { name: "Train and support", description: "Plan the training needed for each outcome and make time for it. You cannot fairly judge someone you have not shown how to do the job." },
                { name: "Review regularly and record it", description: "Short reviews at, say, weeks 4, 8 and 12. Note what is going well, what needs to improve and what help you will give. Both sign the note." },
                { name: "Raise problems early", description: "If performance is below standard, say so clearly at the first review, not in week 12. Agree specific improvements and a timeframe." },
                { name: "Decide fairly", description: "At the end: confirm the appointment, or, if standards are still not met despite guidance, consider extending for a defined period or ending employment, after hearing the employee's side. Take advice before dismissing." },
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Take advice before ending probation",
              md: `Dismissals, including during probation, can be challenged at the CCMA. If you are thinking of ending someone's employment, speak to a labour law specialist first and follow a fair procedure. This lesson is general guidance only.`,
            },
            {
              type: "text",
              md: `At Sipho's week-4 review, Khanyi noted that his production quality was excellent and that he had learnt the large-format printer faster than expected. Two things needed work: he had been late three times, and he was not yet confident checking proofs against job cards. They agreed he would arrive by 7:30 every day, Khanyi would spend 30 minutes a day for two weeks checking proofs with him, and they would look at both again at week 8. Both signed a half-page note.

By week 8 his timekeeping was perfect and his proof-checking errors had dropped to zero for the fortnight. At week 12 Khanyi confirmed his appointment in writing.`,
            },
            {
              type: "scenario",
              title: "The week-11 surprise",
              situation: `A friend of Khanyi's, who runs a small accounting practice, hired an admin assistant on three months' probation. She never held a review, but she has been unhappy with the assistant's errors for weeks. In week 11 she tells Khanyi: "I'll just tell her on Friday that probation hasn't worked out. That's what probation is for."`,
              question: "What is the best advice Khanyi can give?",
              options: [
                { text: "Go ahead: during probation you can end employment without a process.", quality: "poor", feedback: "This is the common misunderstanding. A probationary employee is protected against unfair dismissal, and the Code expects guidance, evaluation and a chance to respond. Ending employment with no warning or review is risky." },
                { text: "Tell the assistant now what the problems are, agree specific improvements and support, and consider a short, defined extension of probation after hearing her side. Take advice before any dismissal.", quality: "best", feedback: "This repairs the missing process. The assistant gets a fair chance to improve, the owner gets better evidence, and any later decision rests on a fair procedure." },
                { text: "Keep quiet and quietly confirm her appointment to avoid conflict.", quality: "ok", feedback: "It avoids a risky dismissal, but it also locks in performance problems without ever telling the assistant about them. She deserves the feedback, and the business needs the improvement." },
                { text: "Reduce her hours until she resigns.", quality: "poor", feedback: "Making a job intolerable to force a resignation can amount to constructive dismissal. It is unfair and exposes the employer to a claim." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Probation is for assessing suitability and helping the person succeed; probationary employees are protected against unfair dismissal.",
                "Make the length and purpose of probation clear in advance, and give guidance, training and regular evaluation.",
                "Raise problems at the first review, agree improvements in writing and let the employee respond.",
                "Take advice before ending employment during or at the end of probation.",
              ],
            },
          ],
        },
        {
          id: "m4-first-90-days",
          title: "Onboarding: the first 90 days",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `In a big company, onboarding is a programme with a welcome pack and an induction day. In a small business, it is often "here's the machine, shout if you need anything." The new person spends weeks guessing, the owner gets frustrated at how slowly they pick things up, and both start to wonder whether they made a mistake.

A simple 90-day plan changes that. It does not need to be elaborate: a page that sets out what the person will learn and achieve in each month, and how you will support them.`,
            },
            {
              type: "table",
              caption: "Mahlangu Signs & Print: Sipho's 90-day plan (summary)",
              headers: ["Period", "Learn", "Achieve", "Support from Khanyi"],
              rows: [
                ["Before day 1", "", "Contract signed; PPE and tools ready; payroll and UIF set up", "Workspace prepared; first-week plan shared"],
                ["Week 1", "Workshop safety; job card system; printer and laminator basics", "Prints and finishes simple banners with supervision", "Daily 15-minute check-in; works alongside him"],
                ["Days 8 to 30", "Vinyl cutting and weeding; proof checking; stock reorder levels", "Produces standard jobs alone; raises stock alerts", "Check-ins three times a week; week-4 review"],
                ["Days 31 to 60", "Vehicle wrap preparation; safe installation on site", "Assists on all installations; leads small ones by day 60", "Joins him on installs; week-8 review"],
                ["Days 61 to 90", "Quality checks before dispatch; customer handover", "95% of jobs on time; under 2% reprints", "Weekly check-in; week-12 review and confirmation"],
              ],
            },
            {
              type: "framework",
              title: "Four elements of good onboarding",
              steps: [
                { name: "Ready before they arrive", description: "Contract, payroll, tools, PPE, a place to work and a plan for the first day. Nothing says 'we weren't expecting you' like a new employee waiting around while you find overalls." },
                { name: "Connection", description: "Introduce them to suppliers, regular customers and anyone else they will work with. Explain the business: who the customers are, what matters to them and how the business makes money." },
                { name: "Clarity", description: "Share the scorecard and the 90-day plan. Show where written procedures and checklists live (see Systems & Delegation)." },
                { name: "Early wins and regular check-ins", description: "Give them something real to complete in the first week. Check in often at first, then less as confidence grows." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Write it down as you teach it",
              md: `Every time you explain a task to a new person, capture it as a short checklist or a two-minute phone video. Khanyi asked Sipho to help write the checklists as he learnt each task. By day 90 the business had 14 simple procedures, and the next hire's onboarding took half the time.`,
            },
            {
              type: "scenario",
              title: "The busy first week",
              situation: `Sipho's start date falls in the same week as a large school order. Khanyi considers asking him to start the following week instead, or letting him "just watch" while she rushes the order herself.`,
              question: "What is the best approach?",
              options: [
                { text: "Push his start date back a week so she can give him proper attention.", quality: "ok", feedback: "This can be sensible if agreed early, but last-minute changes are unsettling for someone who may have resigned elsewhere. And there will rarely be a quiet week in a growing business." },
                { text: "Have him start as planned, with a short safety induction and clear, simple tasks on the school order that she can check, plus a brief daily check-in.", quality: "best", feedback: "Real work in the first week is one of the best ways to learn and to feel useful, as long as it is safe, clearly explained and checked. The order benefits too." },
                { text: "Let him watch for the week; she will train him properly once things calm down.", quality: "poor", feedback: "A week of watching wastes his time and her money, and sends the message that he is not needed. Things rarely calm down on their own." },
                { text: "Give him the most complex part of the job so he learns quickly under pressure.", quality: "poor", feedback: "Throwing a new person into complex work without training risks mistakes, rework and a knock to their confidence, on the business's biggest order." },
              ],
            },
            {
              type: "reflection",
              key: "hiring-90-day-plan",
              prompt: "Sketch a 90-day plan for your next hire: what must they learn and achieve by day 30, 60 and 90?",
            },
            {
              type: "takeaways",
              items: [
                "Prepare everything before day one: contract, payroll, tools, PPE and a first-week plan.",
                "Use a one-page 90-day plan that links learning, results and your support to each month.",
                "Give real, safe, checkable work in the first week and frequent check-ins early on.",
                "Capture each task as a checklist while you teach it; it speeds up the next hire.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "An employee has worked for a small business for eight months. Under the BCEA, what is the minimum notice period either side must give?",
          options: ["No notice", "One week", "Two weeks", "Four weeks"],
          correctIndex: 2,
          explanation: "The BCEA minimum is one week in the first six months, two weeks from six months to a year, and four weeks after a year. At eight months, two weeks applies.",
        },
        {
          id: "m4-q2",
          prompt: "Which statement about probation is correct?",
          options: [
            "Probation is a period to assess suitability, during which the employer should give guidance and evaluation and hear the employee before ending employment",
            "During probation an employer can end employment for any reason without a process",
            "Probation can be extended indefinitely if the employer is unsure",
            "Probationary employees are not covered by the BCEA",
          ],
          correctIndex: 0,
          explanation: "Probationary employees are protected against unfair dismissal. The Code of Good Practice expects guidance, evaluation and an opportunity to respond, and misusing probation to deny permanence can be unfair.",
        },
        {
          id: "m4-q3",
          prompt: "What is the main benefit of a written 90-day onboarding plan for a small business?",
          options: [
            "It is required by the Compensation Fund",
            "It replaces the need for an employment contract",
            "It allows the owner to avoid check-ins",
            "It gives the new person clear learning goals, early results and planned support, so they become productive faster",
          ],
          correctIndex: 3,
          explanation: "A 90-day plan makes expectations and support explicit, which shortens the time to productivity and gives both sides a basis for probation reviews. It does not replace a contract.",
        },
        {
          id: "m4-q4",
          prompt: "An owner discovers at week 4 that a new hire is making repeated errors. What should she do first?",
          options: [
            "Wait until the end of probation and decide then",
            "Raise it now, explain the standard, agree specific improvements and support, and record the discussion",
            "Reduce the employee's pay until the errors stop",
            "Give the work to someone else without telling the employee",
          ],
          correctIndex: 1,
          explanation: "Problems should be raised early with clear standards, support and a timeframe, and recorded. This gives the employee a fair chance and gives the owner a basis for any later decision.",
        },
      ],
    },
    // ===== MODULE 5 =====
    {
      id: "m5-managing-and-keeping",
      title: "Managing and Keeping Good People",
      summary:
        "Hiring is the start, not the end. This module covers setting expectations, giving regular feedback and holding performance conversations, then looks at building a healthy culture in a small team and keeping good people when you cannot match corporate salaries.",
      lessons: [
        {
          id: "m5-expectations-and-feedback",
          title: "Expectations, feedback and performance conversations",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Most performance problems in small businesses are not about lazy or incapable people. They come from unclear expectations, feedback that never happens, and owners who stay silent for months and then explode. When you hire, you become a manager, and managing is a skill you can learn.

**Expectations come first.** People cannot meet standards they do not know. The scorecard from Module 3 is your foundation: it states what good looks like. Add to it the everyday standards that matter to you: how to answer the phone, what to do when a job will be late, when to call you and when to use their own judgement.`,
            },
            {
              type: "framework",
              title: "A simple feedback rhythm",
              intro: "Regular, small conversations prevent big, difficult ones.",
              steps: [
                { name: "In the moment", description: "Short, specific comments as things happen: 'That edge on the Mokoena Motors decal is perfect, thank you.' or 'This proof had the wrong phone number. Let's look at how it slipped through.'" },
                { name: "Weekly check-in (15 minutes)", description: "What went well, what got in the way, what is coming up, what help is needed. Same day and time each week." },
                { name: "Quarterly review (45 minutes)", description: "Progress against scorecard outcomes, development goals for the next quarter, and an open question: 'What should I do differently as your manager?'" },
              ],
            },
            {
              type: "text",
              md: `**Giving useful feedback.** Feedback works best when it is specific, timely and about behaviour, not personality. A simple structure is **situation, behaviour, impact, next step**: "On Tuesday's school installation (situation), you left before the customer had signed the handover form (behaviour). That meant we couldn't invoice until Friday (impact). In future, please get the form signed before you leave site, and call me if the customer isn't available (next step)."

Positive feedback deserves the same specificity. "Good job" is pleasant; "Your stock alert on the black vinyl saved us from missing the church banner deadline" teaches the person what to repeat.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "When performance stays below standard",
              md: `If an issue persists after clear feedback and support, move to a more formal conversation: state the gap against the agreed standard, ask for the employee's view, agree an improvement plan with specific measures, support and a review date, and write it down. If misconduct is involved, follow your disciplinary code. Both poor performance and misconduct have procedural requirements under the Code of Good Practice: Dismissal, so take advice before any formal action that could lead to dismissal.`,
            },
            {
              type: "text",
              md: `Nine months in, Khanyi made her second hire: **Lindiwe Mokoena**, a sales and admin coordinator at **R14 000 a month** (true cost about R14 500 with UIF of R140, a laptop and software). With two staff, Khanyi set up a Monday 30-minute team meeting and a 15-minute one-to-one with each person every week. She found that most problems surfaced early, while they were still easy to fix.`,
            },
            {
              type: "scenario",
              title: "The slipping quotes",
              situation: `Three months after Lindiwe starts, Khanyi notices that quotes are going out two or three days after enquiries instead of the same day, which was a key outcome on Lindiwe's scorecard. Khanyi has said nothing, but she is getting irritated and has started redoing some quotes herself late at night.`,
              question: "What should Khanyi do?",
              options: [
                { text: "Keep redoing the quotes herself; it's quicker than having an awkward conversation.", quality: "poor", feedback: "This hides the problem, teaches Lindiwe nothing, puts Khanyi back in the bottleneck and builds resentment. Avoiding the conversation makes it harder later." },
                { text: "Raise it in the next one-to-one: describe the gap against the agreed outcome, ask what is getting in the way, and agree specific changes and a check-in date.", quality: "best", feedback: "Specific, early, two-way feedback is the right first step. There may be a reason Khanyi does not know about, such as missing price information or too many admin tasks. Asking first, then agreeing a plan, solves the real problem." },
                { text: "Send a strongly worded WhatsApp message so there is a written record.", quality: "poor", feedback: "A written record matters later in a formal process, but opening with a sharp message damages trust and closes down the conversation. Talk first, then record what was agreed." },
                { text: "Start a formal disciplinary process to show she is serious.", quality: "poor", feedback: "Jumping straight to formal action for a performance issue that has never been discussed is disproportionate and procedurally unfair. Start with clear feedback and support." },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Most performance problems start with unclear expectations or missing feedback.",
                "Use a rhythm of in-the-moment feedback, weekly check-ins and quarterly reviews.",
                "Structure feedback as situation, behaviour, impact and next step, for praise as well as correction.",
                "Raise problems early and in conversation; take advice before formal action that could lead to dismissal.",
              ],
            },
          ],
        },
        {
          id: "m5-culture-and-retention",
          title: "Culture and keeping people without corporate salaries",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `In a team of three, culture is not a poster on the wall. It is how you behave when a job goes wrong, whether people are paid correctly and on time, whether you keep your promises and how you speak to staff in front of customers. Your team watches what you do far more closely than they listen to what you say.

Three habits shape culture in a small team more than anything else:

- **Reliability:** pay on time, every time, correctly. Keep the commitments you make about leave, hours and reviews.
- **Respect:** praise in public, correct in private. Never shout at staff in front of customers.
- **Openness:** share how the business is doing, including the hard months, so people understand decisions and can help.`,
            },
            {
              type: "text",
              md: `**Keeping good people when you cannot match corporate pay.** Small businesses usually cannot win a pure salary contest with large companies. You can still be a better place to work for the right person. Research on motivation consistently points to a mix of fair pay, meaningful work, growth, autonomy, flexibility and good relationships. Many of these cost little or nothing.`,
            },
            {
              type: "table",
              caption: "Retention levers a small business can offer",
              headers: ["Lever", "What it looks like", "Rough cost"],
              rows: [
                ["Fair, transparent pay", "Pay at or above the local market for the role, explain how increases are decided, review annually", "Moderate; plan for it in your budget"],
                ["Growth and skills", "Teach new skills, pay for a short course, give more responsibility as people prove themselves", "Low to moderate"],
                ["Flexibility", "Some control over hours where the work allows, time off for family needs without drama", "Low"],
                ["Autonomy and trust", "Let people own outcomes and decide how to reach them", "None"],
                ["Recognition", "Specific thanks, sharing customer praise, celebrating milestones", "None to low"],
                ["Sharing success", "A simple bonus linked to clear business results, such as quarterly gross profit above a target", "Linked to results, so affordable"],
                ["Being a good manager", "Regular check-ins, clear expectations, fair treatment, keeping promises", "Your time"],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Khanyi's retention plan",
              md: `At the end of her first year as an employer, Khanyi set aside a pool of 10% of the quarter's gross profit above R330 000, shared between Sipho and Lindiwe. In a strong quarter with R360 000 of gross profit, the pool was R3 000. She paid for Sipho to attend a two-day vehicle-wrap course and gave Lindiwe ownership of the school and church customer list, with authority to approve small discounts within set limits. She also agreed that Lindiwe could leave at 15:00 on Fridays to fetch her child, making up the time earlier in the week. None of these cost much. All of them were specific to what each person valued.`,
            },
            {
              type: "text",
              md: `**Find out what each person values.** Ask in one-to-ones: "What do you enjoy most here? What would make you think about leaving? Where would you like to be in two years?" The answers differ from person to person. One wants to learn a trade, another needs flexible hours, a third wants a path to supervising others.

**Have the 'stay' conversation before the 'exit' conversation.** If a good employee resigns, it is usually too late. Asking regularly what would make the job better gives you the chance to act while it still matters.`,
            },
            {
              type: "scenario",
              title: "The corporate offer",
              situation: `Sipho tells Khanyi that a large print company has offered him R12 500 a month, R3 000 more than he earns now. He says he enjoys working at Mahlangu and is learning a lot, but the money would make a real difference to his family. The business could afford a modest increase, but not R3 000 a month right now.`,
              question: "What is the best response?",
              options: [
                { text: "Wish him well; she cannot compete with big companies on pay.", quality: "poor", feedback: "Giving up without a conversation may lose a valuable, trained employee whose replacement would cost far more in recruitment, training and lost productivity. There may be a workable middle ground." },
                { text: "Match R12 500 immediately, even though the budget does not support it.", quality: "ok", feedback: "Keeping Sipho is valuable, but committing to a salary the business cannot sustain creates a bigger problem later. Any increase should be one she can afford over time." },
                { text: "Thank him for his honesty, explain what she can afford now and over the next year, and put together an offer that combines a fair increase with things he values, such as training, a clear path to installation lead, and a share in the quarterly bonus.", quality: "best", feedback: "This is honest and constructive. It respects his needs, stays within what the business can afford, and highlights advantages a large company may not offer. Whether he stays or not, the relationship stays strong." },
                { text: "Tell him he owes her loyalty because she trained him.", quality: "poor", feedback: "Guilt is not a retention strategy. It damages trust and makes it more likely he will leave, and less likely he will speak well of the business afterwards." },
              ],
            },
            {
              type: "reflection",
              key: "hiring-retention-levers",
              prompt: "For each person in your team (or your first hire), what do you think they value most? How could you find out, and which low-cost levers could you offer?",
            },
            {
              type: "takeaways",
              items: [
                "In a small team, culture is your daily behaviour: reliability, respect and openness.",
                "You can compete on growth, flexibility, autonomy, recognition and good management, not only on salary.",
                "Link any bonus to clear, affordable business results.",
                "Ask regularly what each person values and what would make them leave, before they resign.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5-q1",
          prompt: "Which piece of feedback best follows the situation, behaviour, impact and next step structure?",
          options: [
            "You need to be more careful.",
            "Great work this week, keep it up.",
            "At yesterday's delivery, the invoice wasn't left with the customer, so payment will be delayed. Please hand it over at every delivery and call me if no one is there to receive it.",
            "Your attitude has been poor lately.",
          ],
          correctIndex: 2,
          explanation: "This option names the situation, the specific behaviour, its impact on the business and the next step. The others are vague or comment on personality rather than behaviour.",
        },
        {
          id: "m5-q2",
          prompt: "A small business cannot match a competitor's salaries. Which approach is most likely to help it keep good staff?",
          options: [
            "Combine fair pay with growth opportunities, flexibility, recognition and a results-linked bonus, tailored to what each person values",
            "Ask staff to sign long restraint agreements",
            "Avoid discussing pay so staff do not compare offers",
            "Hire only people with no other options",
          ],
          correctIndex: 0,
          explanation: "Small businesses retain people through a combination of fair pay and the things large companies often cannot offer as easily: growth, flexibility, autonomy and close, fair management.",
        },
        {
          id: "m5-q3",
          prompt: "An owner has never raised a performance issue with an employee, and now wants to dismiss her. What is the main problem?",
          options: [
            "There is no problem; the owner can decide who to employ",
            "The employee must first be given a salary increase",
            "Dismissal is never allowed in small businesses",
            "The employee was never told about the problem or given a chance to improve, so a dismissal is likely to be procedurally unfair",
          ],
          correctIndex: 3,
          explanation: "Fair procedure for poor performance requires the employee to know the standard, receive feedback and support, and have an opportunity to improve and respond. Skipping this exposes the employer to an unfair dismissal claim.",
        },
        {
          id: "m5-q4",
          prompt: "What is a 'stay' conversation?",
          options: [
            "An exit interview held after someone resigns",
            "A regular conversation asking employees what they value and what would make them consider leaving, so the owner can act early",
            "A request that staff sign a commitment to stay for a fixed period",
            "A disciplinary meeting about absenteeism",
          ],
          correctIndex: 1,
          explanation: "A stay conversation happens while the person is still engaged. It uncovers what matters to them and gives the owner time to act before a resignation.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa-q1",
        prompt: "A bakery owner has a 60% gross margin and wants to hire a baker whose true cost is R11 400 a month. Roughly how much extra monthly sales must the hire help create to cover the cost?",
        options: ["R19 000", "R11 400", "R6 840", "R27 360"],
        correctIndex: 0,
        explanation: "R11 400 ÷ 0.60 = R19 000. Each R1 of sales contributes 60c of gross profit, so R19 000 of extra sales covers the cost.",
      },
      {
        id: "fa-q2",
        prompt: "An owner pays a new employee R8 000 a month. At the time of writing, how much UIF is payable in total each month for this employee?",
        options: ["R80, paid by the employer only", "R160: R80 from the employer and R80 deducted from the employee", "R177.12 from each side regardless of salary", "Nothing, because the salary is below the UIF ceiling"],
        correctIndex: 1,
        explanation: "UIF is 1% from the employer and 1% from the employee: R80 each, R160 in total. The R177.12 maximum applies only when earnings reach the R17 712 ceiling.",
      },
      {
        id: "fa-q3",
        prompt: "A guesthouse owner wants someone to clean rooms every morning on a roster she sets, using her equipment and uniform. To save costs she plans to call the person a contractor. What is the main risk?",
        options: [
          "None, as long as the person signs a contractor agreement",
          "The person may charge VAT",
          "The relationship has the features of employment, so the person is likely to be treated as an employee, with back pay, contribution arrears and dismissal protections",
          "The person will not be able to work for anyone else",
        ],
        correctIndex: 2,
        explanation: "Control of hours, the owner's equipment and uniform, and daily core work all point to employment. The label does not change that, and misclassification creates significant liabilities.",
      },
      {
        id: "fa-q4",
        prompt: "Which job advert line is both lawful and useful?",
        options: [
          "Looking for a young, energetic lady to join our team",
          "Must be single and available at all hours",
          "Christians preferred",
          "Salary R10 000 a month. You will be measured on getting 95% of orders out on the same day. Tell us about a time you met a tight deadline.",
        ],
        correctIndex: 3,
        explanation: "The last option gives the salary, a real outcome and a fit question. The others use age, gender, marital status or religion, which are unfair grounds for discrimination against applicants.",
      },
      {
        id: "fa-q5",
        prompt: "During interviews, one candidate is very confident and likeable but scores poorly on the structured questions and practical test. Another is quieter but scores strongly. What should the owner do?",
        options: [
          "Choose the stronger scorer, because the structured evidence predicts performance better than likeability",
          "Choose the likeable candidate, because fit matters most in a small team",
          "Interview both again informally to decide",
          "Ask a friend to choose",
        ],
        correctIndex: 0,
        explanation: "Structured questions and work samples are designed to counter the bias towards confident, likeable candidates. The evidence should drive the decision.",
      },
      {
        id: "fa-q6",
        prompt: "A referee says a candidate was 'mostly reliable' and hesitates when asked whether she would re-hire. What is the best next step?",
        options: [
          "Reject the candidate immediately",
          "Ask follow-up questions to understand the concern, and if you proceed, set explicit expectations on that point in the offer and probation plan",
          "Ignore the comment because the interview went well",
          "Ask the candidate to provide a different referee who is more positive",
        ],
        correctIndex: 1,
        explanation: "A hesitant reference is useful information. Probing it, and building any remaining concern into clear expectations, is better than either ignoring it or overreacting.",
      },
      {
        id: "fa-q7",
        prompt: "Which item is NOT typically required in written particulars of employment?",
        options: ["Ordinary hours of work", "Pay and how it is calculated", "The employee's religion", "Leave entitlements"],
        correctIndex: 2,
        explanation: "Hours, pay and leave are standard written particulars. An employee's religion is irrelevant to the contract and should not be asked for.",
      },
      {
        id: "fa-q8",
        prompt: "A new employee is on three months' probation. At week 10 the owner realises she has never given feedback, and she is unhappy with the person's work. What is the best course of action?",
        options: [
          "End employment at the end of probation without a meeting",
          "Confirm the appointment and hope things improve",
          "Cut the employee's hours",
          "Explain the concerns now, agree improvements and support, hear the employee's side and, if needed, extend probation for a defined period, taking advice before any dismissal",
        ],
        correctIndex: 3,
        explanation: "Probationary employees are entitled to guidance, evaluation and a chance to respond. Fixing the missing process now is fair and reduces risk.",
      },
      {
        id: "fa-q9",
        prompt: "What makes a good first week for a new employee in a small business?",
        options: [
          "A safety induction, real and checkable tasks, introductions to key people and short daily check-ins",
          "Watching the owner work for the whole week",
          "Being given the most complex job so they learn fast",
          "Reading the company policies alone for five days",
        ],
        correctIndex: 0,
        explanation: "Real, safe, checkable work with support builds skill and confidence quickly. Passive watching or being thrown in at the deep end both slow learning.",
      },
      {
        id: "fa-q10",
        prompt: "An owner pays herself R30 000 a month and employs two people at R12 000 each. At the time of writing, does SDL apply?",
        options: [
          "No, SDL applies only once there are ten employees",
          "Yes, total payroll is R648 000 a year, above the R500 000 threshold, so SDL of 1% applies",
          "No, owners' salaries never count",
          "Yes, SDL is 2% of each employee's salary",
        ],
        correctIndex: 1,
        explanation: "R54 000 a month × 12 = R648 000, above R500 000, so the employer must register and pay 1% of payroll. The owner should confirm with a tax practitioner which payments count as remuneration.",
      },
      {
        id: "fa-q11",
        prompt: "An employee's work quality has dropped over the past month. What should the owner do first?",
        options: [
          "Issue a final written warning",
          "Say nothing and fix the work personally",
          "Raise it in a one-to-one, describe the specific gap, ask what is getting in the way and agree next steps",
          "Mention it to the rest of the team so they can help",
        ],
        correctIndex: 2,
        explanation: "Early, private, specific conversation that seeks the cause is the right first step. Formal action comes later if the issue persists after feedback and support.",
      },
      {
        id: "fa-q12",
        prompt: "A valued employee receives a higher-paid offer elsewhere. The business cannot match it in full. Which response is most likely to keep the employee and the business healthy?",
        options: [
          "Tell the employee they owe the business loyalty",
          "Match the offer even though it is unaffordable",
          "Do nothing and start advertising",
          "Have an honest conversation and offer an affordable package combining a fair increase with growth, flexibility or a results-linked bonus that the employee values",
        ],
        correctIndex: 3,
        explanation: "An honest, tailored response within what the business can afford gives the best chance of keeping the person without creating an unsustainable cost.",
      },
    ],
  },
};

export default course;
